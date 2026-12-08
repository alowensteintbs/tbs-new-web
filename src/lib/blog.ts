import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";

/**
 * Lecturas del blog cacheadas con la etiqueta "blog". Tras importar o editar
 * artículos, `revalidateTag(BLOG_TAG)` (o un nuevo deploy) refresca la caché.
 * Las fechas se devuelven como ISO string: `unstable_cache` serializa a JSON.
 */
export const BLOG_TAG = "blog";

/** Múltiplo de 8: la grilla repite un patrón de 3 + 2 + 3 tarjetas. */
export const BLOG_PAGE_SIZE = 16;

export type ArticuloResumen = {
  slug: string;
  titulo: string;
  extracto: string;
  portada: string | null;
  portadaAlt: string | null;
  publicadoEn: string;
};

const seleccionResumen = {
  slug: true,
  title: true,
  excerpt: true,
  coverImage: true,
  coverAlt: true,
  publishedAt: true,
} as const;

function aResumen(post: {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string | null;
  coverAlt: string | null;
  publishedAt: Date;
}): ArticuloResumen {
  return {
    slug: post.slug,
    titulo: post.title,
    extracto: post.excerpt,
    portada: post.coverImage,
    portadaAlt: post.coverAlt,
    publicadoEn: post.publishedAt.toISOString(),
  };
}

/** Categorías con al menos un artículo publicado, de más a menos artículos. */
export const getCategoriasBlog = unstable_cache(
  async () =>
    db.blogCategory.findMany({
      where: { posts: { some: { published: true } } },
      orderBy: { posts: { _count: "desc" } },
      select: { name: true, slug: true },
    }),
  ["blog-categorias"],
  { tags: [BLOG_TAG] },
);

/** Página de artículos publicados, opcionalmente filtrada por categoría. */
export const getArticulosBlog = unstable_cache(
  async (opts: { categoria?: string; skip: number; take: number }) => {
    const where = {
      published: true,
      ...(opts.categoria && { categories: { some: { slug: opts.categoria } } }),
    };
    const [filas, total] = await db.$transaction([
      db.blogPost.findMany({
        where,
        orderBy: { publishedAt: "desc" },
        select: seleccionResumen,
        skip: opts.skip,
        take: opts.take,
      }),
      db.blogPost.count({ where }),
    ]);
    return { articulos: filas.map(aResumen), total };
  },
  ["blog-articulos"],
  { tags: [BLOG_TAG] },
);

/** Artículo completo por slug, o null si no existe o no está publicado. */
export const getArticuloBlog = unstable_cache(
  async (slug: string) => {
    const post = await db.blogPost.findFirst({
      where: { slug, published: true },
      select: {
        ...seleccionResumen,
        content: true,
        seoTitle: true,
        seoDescription: true,
        updatedAt: true,
        categories: { select: { name: true, slug: true }, orderBy: { name: "asc" } },
      },
    });
    if (!post) return null;
    return {
      ...aResumen(post),
      contenido: post.content,
      seoTitulo: post.seoTitle,
      seoDescripcion: post.seoDescription,
      actualizadoEn: post.updatedAt.toISOString(),
      categorias: post.categories,
    };
  },
  ["blog-articulo"],
  { tags: [BLOG_TAG] },
);

/** Últimos artículos de una categoría (o del blog), excluyendo uno. */
export const getArticulosRelacionados = unstable_cache(
  async (opts: { excluir: string; categoria?: string; take: number }) => {
    const filas = await db.blogPost.findMany({
      where: {
        published: true,
        slug: { not: opts.excluir },
        ...(opts.categoria && { categories: { some: { slug: opts.categoria } } }),
      },
      orderBy: { publishedAt: "desc" },
      select: seleccionResumen,
      take: opts.take,
    });
    return filas.map(aResumen);
  },
  ["blog-relacionados"],
  { tags: [BLOG_TAG] },
);
