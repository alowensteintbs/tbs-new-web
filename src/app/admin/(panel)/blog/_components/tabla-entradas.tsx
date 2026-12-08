"use client";

import Link from "next/link";
import { useTransition } from "react";
import { cambiarPublicacion, eliminarEntrada } from "../actions";

export type FilaEntrada = {
  id: string;
  titulo: string;
  slug: string;
  publicada: boolean;
  fecha: string;
  categorias: string[];
};

const formatoFecha = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "Europe/Madrid" });

export function TablaEntradas({ filas }: { filas: FilaEntrada[] }) {
  if (filas.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
        <p className="text-sm text-gray-500">No hay entradas.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-3 font-medium">Título</th>
            <th className="px-5 py-3 font-medium">Categorías</th>
            <th className="px-5 py-3 font-medium">Fecha</th>
            <th className="px-5 py-3 font-medium">Estado</th>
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

function Fila({ fila }: { fila: FilaEntrada }) {
  const [isPending, startTransition] = useTransition();

  function eliminar() {
    if (!confirm(`¿Eliminar la entrada "${fila.titulo}"? No se puede deshacer.`)) return;
    startTransition(() => eliminarEntrada(fila.id));
  }

  return (
    <tr className="text-gray-900">
      <td className="max-w-md px-5 py-3">
        <Link href={`/admin/blog/${fila.id}`} className="font-medium hover:text-[#2563EB]">{fila.titulo}</Link>
        <p className="truncate text-xs text-gray-500">/blog/{fila.slug}</p>
      </td>
      <td className="max-w-xs px-5 py-3 text-xs text-gray-600">{fila.categorias.join(", ") || "—"}</td>
      <td className="whitespace-nowrap px-5 py-3 text-gray-600">{formatoFecha.format(new Date(fila.fecha))}</td>
      <td className="px-5 py-3">
        <button
          onClick={() => startTransition(() => cambiarPublicacion(fila.id, !fila.publicada))}
          disabled={isPending}
          title={fila.publicada ? "Pasar a borrador" : "Publicar"}
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition disabled:opacity-50 ${
            fila.publicada ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          {fila.publicada ? "Publicada" : "Borrador"}
        </button>
      </td>
      <td className="px-5 py-3">
        <div className="flex items-center justify-end gap-3 whitespace-nowrap">
          <Link href={`/admin/blog/${fila.id}`} className="text-sm font-medium text-[#2563EB] hover:underline">Editar</Link>
          {fila.publicada && (
            <a href={`/blog/${fila.slug}`} target="_blank" rel="noopener" className="text-sm font-medium text-gray-600 hover:underline">Ver</a>
          )}
          <button onClick={eliminar} disabled={isPending} className="text-sm font-medium text-red-600 hover:underline disabled:opacity-50">
            Eliminar
          </button>
        </div>
      </td>
    </tr>
  );
}
