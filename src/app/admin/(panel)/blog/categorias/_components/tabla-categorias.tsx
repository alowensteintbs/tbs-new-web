"use client";

import Link from "next/link";
import { useTransition } from "react";
import { eliminarCategoriaBlog } from "../../actions";

export type FilaCategoria = { id: string; nombre: string; slug: string; entradas: number };

export function TablaCategorias({ filas }: { filas: FilaCategoria[] }) {
  if (filas.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
        <p className="text-sm text-gray-500">No hay categorías.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-3 font-medium">Nombre</th>
            <th className="px-5 py-3 font-medium">Slug</th>
            <th className="px-5 py-3 font-medium">Entradas</th>
            <th className="px-5 py-3 text-right font-medium">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {filas.map((fila) => <Fila key={fila.id} fila={fila} />)}
        </tbody>
      </table>
    </div>
  );
}

function Fila({ fila }: { fila: FilaCategoria }) {
  const [isPending, startTransition] = useTransition();

  function eliminar() {
    const aviso = fila.entradas
      ? `¿Eliminar "${fila.nombre}"? Sus ${fila.entradas} entradas no se borran, solo dejan de tener esta categoría.`
      : `¿Eliminar "${fila.nombre}"?`;
    if (confirm(aviso)) startTransition(() => eliminarCategoriaBlog(fila.id));
  }

  return (
    <tr className="text-gray-900">
      <td className="px-5 py-3 font-medium">{fila.nombre}</td>
      <td className="px-5 py-3 text-gray-600">{fila.slug}</td>
      <td className="px-5 py-3 text-gray-600">{fila.entradas}</td>
      <td className="px-5 py-3">
        <div className="flex items-center justify-end gap-3">
          <Link href={`/admin/blog/categorias/${fila.id}`} className="text-sm font-medium text-[#2563EB] hover:underline">Editar</Link>
          <button onClick={eliminar} disabled={isPending} className="text-sm font-medium text-red-600 hover:underline disabled:opacity-50">
            Eliminar
          </button>
        </div>
      </td>
    </tr>
  );
}
