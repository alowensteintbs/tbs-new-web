"use client";

import { useActionState, useState } from "react";
import { Field, inputCls } from "@/app/admin/_components/form-field";
import { actualizarCategoriaBlog, crearCategoriaBlog, type CategoriaFormState } from "../../actions";
import { slugify } from "../../_lib/slug";

type Valores = { id: string; name: string; slug: string; description: string | null };

export function FormularioCategoria({ valores }: { valores?: Valores }) {
  const editando = !!valores;
  const [state, formAction, isPending] = useActionState<CategoriaFormState, FormData>(
    editando ? actualizarCategoriaBlog : crearCategoriaBlog,
    {},
  );
  const [nombre, setNombre] = useState(valores?.name ?? "");
  const [slug, setSlug] = useState(valores?.slug ?? "");
  const [slugEditado, setSlugEditado] = useState(editando);

  return (
    <form action={formAction} className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      {editando && <input type="hidden" name="id" value={valores.id} />}
      <Field
        label="Nombre"
        name="name"
        value={nombre}
        onChange={(e) => {
          setNombre(e.target.value);
          if (!slugEditado) setSlug(slugify(e.target.value));
        }}
        placeholder="Análisis técnico"
        errors={state.fieldErrors?.name}
        required
      />
      <Field
        label="Slug"
        name="slug"
        value={slug}
        onChange={(e) => {
          setSlug(e.target.value);
          setSlugEditado(true);
        }}
        placeholder="analisis-tecnico"
        errors={state.fieldErrors?.slug}
      />
      {editando && slug !== valores.slug && (
        <p className="-mt-3 text-xs text-amber-700">Cambia la URL del filtro: /blog?categoria={slug || "…"}</p>
      )}
      <Field label="Descripción" name="description" errors={state.fieldErrors?.description}>
        <textarea name="description" defaultValue={valores?.description ?? ""} rows={3} className={inputCls} placeholder="Opcional" />
      </Field>
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1D4ED8] disabled:opacity-50"
      >
        {isPending ? "Guardando…" : editando ? "Guardar cambios" : "Crear categoría"}
      </button>
    </form>
  );
}
