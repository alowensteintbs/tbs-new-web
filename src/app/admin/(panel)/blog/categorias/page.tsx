import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth/dal";
import { TablaCategorias } from "./_components/tabla-categorias";

export const metadata: Metadata = { title: "Categorías del blog" };

export default async function CategoriasBlogPage() {
  await requireSession();
  // Son pocas (≈25): se listan todas, sin paginar.
  const categorias = await db.blogCategory.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, slug: true, _count: { select: { posts: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/blog" className="text-sm text-gray-500 hover:text-gray-900">← Blog</Link>
          <h2 className="mt-1 text-xl font-bold text-gray-900">Categorías del blog</h2>
          <p className="mt-1 text-sm text-gray-500">{categorias.length} categoría(s). Las que no tienen entradas publicadas no aparecen en el blog.</p>
        </div>
        <Link href="/admin/blog/categorias/nueva" className="rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1D4ED8]">
          Nueva categoría
        </Link>
      </div>
      <TablaCategorias filas={categorias.map((c) => ({ id: c.id, nombre: c.name, slug: c.slug, entradas: c._count.posts }))} />
    </div>
  );
}
