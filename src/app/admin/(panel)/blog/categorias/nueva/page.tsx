import type { Metadata } from "next";
import Link from "next/link";
import { requireSession } from "@/lib/auth/dal";
import { FormularioCategoria } from "../_components/formulario-categoria";

export const metadata: Metadata = { title: "Nueva categoría del blog" };

export default async function NuevaCategoriaBlogPage() {
  await requireSession();
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <Link href="/admin/blog/categorias" className="text-sm text-gray-500 hover:text-gray-900">← Categorías del blog</Link>
        <h2 className="mt-1 text-xl font-bold text-gray-900">Nueva categoría</h2>
      </div>
      <FormularioCategoria />
    </div>
  );
}
