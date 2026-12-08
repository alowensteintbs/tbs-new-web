"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { Prisma } from "@/generated/prisma/client";
import { requireSession } from "@/lib/auth/dal";
import { BLOG_TAG } from "@/lib/blog";
import { extractoAutomatico, sanearHtmlBlog } from "@/lib/blog-html";
import { slugify } from "./_lib/slug";

/** El blog público lee con caché: al guardar se expira ya, sin esperar a otra visita. */
function revalidarBlog() {
  revalidateTag(BLOG_TAG, { expire: 0 });
  revalidatePath("/admin/blog");
}

const textoOpcional = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : v))
  .nullable();

const entradaSchema = z.object({
  title: z.string().trim().min(1, "El título es requerido").max(300),
  slug: z.string().trim().max(200).regex(/^[a-z0-9-]*$/, "Solo minúsculas, números y guiones"),
  excerpt: z.string().trim().max(1000),
  content: z.string().trim().min(1, "El contenido está vacío"),
  coverImage: textoOpcional.pipe(z.string().max(500).nullable()),
  coverAlt: textoOpcional.pipe(z.string().max(300).nullable()),
  seoTitle: textoOpcional.pipe(z.string().max(300).nullable()),
  seoDescription: textoOpcional.pipe(z.string().max(500).nullable()),
  publishedAt: z.iso.datetime({ message: "Fecha inválida" }).transform((v) => new Date(v)),
  published: z.boolean(),
  categoryIds: z.array(z.string()),
});

export type EntradaFormState = {
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

function leerEntrada(formData: FormData) {
  return entradaSchema.safeParse({
    title: formData.get("title") ?? "",
    slug: formData.get("slug") ?? "",
    excerpt: formData.get("excerpt") ?? "",
    content: formData.get("content") ?? "",
    coverImage: formData.get("coverImage") ?? "",
    coverAlt: formData.get("coverAlt") ?? "",
    seoTitle: formData.get("seoTitle") ?? "",
    seoDescription: formData.get("seoDescription") ?? "",
    publishedAt: formData.get("publishedAt") ?? "",
    published: formData.get("published") === "on",
    categoryIds: formData.getAll("categoryIds").map(String),
  });
}

/** Valida, sanea el HTML y completa slug y extracto si vienen vacíos. */
function prepararDatos(datos: z.infer<typeof entradaSchema>) {
  const content = sanearHtmlBlog(datos.content);
  return {
    title: datos.title,
    slug: datos.slug || slugify(datos.title),
    excerpt: datos.excerpt || extractoAutomatico(content),
    content,
    coverImage: datos.coverImage,
    coverAlt: datos.coverAlt,
    seoTitle: datos.seoTitle,
    seoDescription: datos.seoDescription,
    publishedAt: datos.publishedAt,
    published: datos.published,
  };
}

function errorSlug(slug: string): EntradaFormState {
  return { fieldErrors: { slug: [`Ya existe otra entrada con el slug "${slug}".`] } };
}

export async function crearEntrada(_prev: EntradaFormState, formData: FormData): Promise<EntradaFormState> {
  await requireSession();
  const parsed = leerEntrada(formData);
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  const data = prepararDatos(parsed.data);
  if (!data.content) return { fieldErrors: { content: ["El contenido está vacío"] } };
  if (!data.slug) return { fieldErrors: { slug: ["No se pudo generar el slug: escríbelo a mano."] } };

  try {
    await db.blogPost.create({
      data: { ...data, categories: { connect: parsed.data.categoryIds.map((id) => ({ id })) } },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return errorSlug(data.slug);
    throw error;
  }

  revalidarBlog();
  redirect("/admin/blog");
}

export async function actualizarEntrada(_prev: EntradaFormState, formData: FormData): Promise<EntradaFormState> {
  await requireSession();
  const id = formData.get("id");
  if (typeof id !== "string" || !id) return { error: "Entrada inválida." };

  const parsed = leerEntrada(formData);
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  const data = prepararDatos(parsed.data);
  if (!data.content) return { fieldErrors: { content: ["El contenido está vacío"] } };
  if (!data.slug) return { fieldErrors: { slug: ["No se pudo generar el slug: escríbelo a mano."] } };

  const anterior = await db.blogPost.findUnique({ where: { id }, select: { slug: true, published: true } });
  if (!anterior) return { error: "La entrada ya no existe." };

  try {
    await db.$transaction(async (tx) => {
      await tx.blogPost.update({
        where: { id },
        data: { ...data, categories: { set: parsed.data.categoryIds.map((categoryId) => ({ id: categoryId })) } },
      });
      // Cambiar el slug de una entrada publicada rompería enlaces y SEO: la URL antigua redirige a la nueva.
      if (anterior.slug !== data.slug && anterior.published) {
        const desde = `/blog/${anterior.slug}`;
        const hasta = `/blog/${data.slug}`;
        await tx.redirect.upsert({
          where: { from: desde },
          update: { to: hasta, statusCode: 301, enabled: true },
          create: { from: desde, to: hasta, statusCode: 301 },
        });
        // Si la nueva URL era el origen de una redirección anterior, ya no debe redirigir.
        await tx.redirect.deleteMany({ where: { from: hasta } });
      }
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return errorSlug(data.slug);
    throw error;
  }

  revalidarBlog();
  revalidatePath(`/admin/blog/${id}`);
  revalidatePath("/admin/redirects");
  redirect("/admin/blog");
}

export async function cambiarPublicacion(id: string, published: boolean): Promise<void> {
  await requireSession();
  await db.blogPost.update({ where: { id }, data: { published } });
  revalidarBlog();
}

export async function eliminarEntrada(id: string): Promise<void> {
  await requireSession();
  await db.blogPost.delete({ where: { id } });
  revalidarBlog();
}

// ------------------------------------------------------------------ categorías

const categoriaSchema = z.object({
  name: z.string().trim().min(1, "El nombre es requerido").max(150),
  slug: z.string().trim().max(150).regex(/^[a-z0-9-]*$/, "Solo minúsculas, números y guiones"),
  description: textoOpcional,
});

export type CategoriaFormState = EntradaFormState;

function leerCategoria(formData: FormData) {
  return categoriaSchema.safeParse({
    name: formData.get("name") ?? "",
    slug: formData.get("slug") ?? "",
    description: formData.get("description") ?? "",
  });
}

async function guardarCategoria(id: string | null, formData: FormData): Promise<CategoriaFormState> {
  const parsed = leerCategoria(formData);
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  const data = { ...parsed.data, slug: parsed.data.slug || slugify(parsed.data.name) };
  if (!data.slug) return { fieldErrors: { slug: ["No se pudo generar el slug: escríbelo a mano."] } };

  try {
    if (id) await db.blogCategory.update({ where: { id }, data });
    else await db.blogCategory.create({ data });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { fieldErrors: { slug: [`Ya existe otra categoría con el slug "${data.slug}".`] } };
    }
    throw error;
  }
  revalidarBlog();
  revalidatePath("/admin/blog/categorias");
  redirect("/admin/blog/categorias");
}

export async function crearCategoriaBlog(_prev: CategoriaFormState, formData: FormData): Promise<CategoriaFormState> {
  await requireSession();
  return guardarCategoria(null, formData);
}

export async function actualizarCategoriaBlog(_prev: CategoriaFormState, formData: FormData): Promise<CategoriaFormState> {
  await requireSession();
  const id = formData.get("id");
  if (typeof id !== "string" || !id) return { error: "Categoría inválida." };
  return guardarCategoria(id, formData);
}

/** Las entradas no se borran: solo pierden esta categoría. */
export async function eliminarCategoriaBlog(id: string): Promise<void> {
  await requireSession();
  await db.blogCategory.delete({ where: { id } });
  revalidarBlog();
  revalidatePath("/admin/blog/categorias");
}
