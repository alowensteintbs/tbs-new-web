import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth/dal";
import { FormularioEntrada } from "../_components/formulario-entrada";
import { getOpcionesCategoria } from "../_lib/consultas";

export const metadata: Metadata = { title: "Editar entrada" };

export default async function EditarEntradaPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSession();
  const { id } = await params;
  const [entrada, categorias] = await Promise.all([
    db.blogPost.findUnique({ where: { id }, include: { categories: { select: { id: true } } } }),
    getOpcionesCategoria(),
  ]);
  if (!entrada) notFound();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link href="/admin/blog" className="text-sm text-gray-500 hover:text-gray-900">← Blog</Link>
          <h2 className="mt-1 text-xl font-bold text-gray-900">Editar entrada</h2>
        </div>
        {entrada.published && (
          <a href={`/blog/${entrada.slug}`} target="_blank" rel="noopener" className="text-sm font-medium text-[#2563EB] hover:underline">
            Ver en la web ↗
          </a>
        )}
      </div>
      <FormularioEntrada
        categorias={categorias}
        valores={{
          id: entrada.id,
          title: entrada.title,
          slug: entrada.slug,
          excerpt: entrada.excerpt,
          content: entrada.content,
          coverImage: entrada.coverImage,
          coverAlt: entrada.coverAlt,
          seoTitle: entrada.seoTitle,
          seoDescription: entrada.seoDescription,
          publishedAt: entrada.publishedAt.toISOString(),
          published: entrada.published,
          categoryIds: entrada.categories.map((c) => c.id),
        }}
      />
    </div>
  );
}
