import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth/dal";
import { FormularioCategoria } from "../_components/formulario-categoria";

export const metadata: Metadata = { title: "Editar categoría del blog" };

export default async function EditarCategoriaBlogPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSession();
  const { id } = await params;
  const categoria = await db.blogCategory.findUnique({
    where: { id },
    select: { id: true, name: true, slug: true, description: true },
  });
  if (!categoria) notFound();

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <Link href="/admin/blog/categorias" className="text-sm text-gray-500 hover:text-gray-900">← Categorías del blog</Link>
        <h2 className="mt-1 text-xl font-bold text-gray-900">Editar categoría</h2>
      </div>
      <FormularioCategoria valores={categoria} />
    </div>
  );
}
