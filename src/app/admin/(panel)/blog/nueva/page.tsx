import type { Metadata } from "next";
import Link from "next/link";
import { requireSession } from "@/lib/auth/dal";
import { FormularioEntrada } from "../_components/formulario-entrada";
import { getOpcionesCategoria } from "../_lib/consultas";

export const metadata: Metadata = { title: "Nueva entrada" };

export default async function NuevaEntradaPage() {
  await requireSession();
  const categorias = await getOpcionesCategoria();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <Link href="/admin/blog" className="text-sm text-gray-500 hover:text-gray-900">← Blog</Link>
        <h2 className="mt-1 text-xl font-bold text-gray-900">Nueva entrada</h2>
        <p className="mt-1 text-sm text-gray-500">Se guarda como borrador hasta que marques «Publicada».</p>
      </div>
      <FormularioEntrada categorias={categorias} />
    </div>
  );
}
