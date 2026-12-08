"use client";

import { startTransition, useActionState, useRef, useState, useSyncExternalStore } from "react";
import { Field, FieldError, inputCls } from "@/app/admin/_components/form-field";
import { actualizarEntrada, crearEntrada, type EntradaFormState } from "../actions";
import { slugify } from "../_lib/slug";
import { EditorContenido } from "./editor-contenido";
import { subirImagenBlog, TIPOS_IMAGEN } from "./subir-imagen";

export type OpcionCategoria = { id: string; name: string };

export type ValoresEntrada = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  coverAlt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  publishedAt: string; // ISO
  published: boolean;
  categoryIds: string[];
};

const sinSuscripcion = () => () => {};

/** ISO → valor de <input type="datetime-local"> en la zona horaria del navegador. */
function isoALocal(iso: string): string {
  const fecha = new Date(iso);
  const dos = (n: number) => String(n).padStart(2, "0");
  return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}T${dos(fecha.getHours())}:${dos(fecha.getMinutes())}`;
}

export function FormularioEntrada({ categorias, valores }: {
  categorias: OpcionCategoria[];
  valores?: ValoresEntrada;
}) {
  const editando = !!valores;
  const [state, formAction, isPending] = useActionState<EntradaFormState, FormData>(
    editando ? actualizarEntrada : crearEntrada,
    {},
  );
  const [titulo, setTitulo] = useState(valores?.title ?? "");
  const [slug, setSlug] = useState(valores?.slug ?? "");
  const [slugEditado, setSlugEditado] = useState(editando);
  const [fecha, setFecha] = useState(() => valores?.publishedAt ?? new Date().toISOString());
  const [seoTitulo, setSeoTitulo] = useState(valores?.seoTitle ?? "");
  const [seoDescripcion, setSeoDescripcion] = useState(valores?.seoDescription ?? "");
  // La fecha se muestra en la hora local del navegador: solo se calcula en el cliente.
  const enCliente = useSyncExternalStore(sinSuscripcion, () => true, () => false);
  const errores = state.fieldErrors ?? {};

  return (
    <form
      // Envío manual: con `action={...}` React vacía los campos no controlados al
      // terminar, y si hay un error de validación se perdería lo escrito.
      onSubmit={(e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        startTransition(() => formAction(datos));
      }}
      className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]"
    >
      {editando && <input type="hidden" name="id" value={valores.id} />}

      <div className="min-w-0 space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <Field
          label="Título"
          name="title"
          value={titulo}
          onChange={(e) => {
            setTitulo(e.target.value);
            if (!slugEditado) setSlug(slugify(e.target.value));
          }}
          placeholder="Cómo leer un gráfico de velas"
          errors={errores.title}
          required
        />

        <Field label="Slug (URL)" name="slug" errors={errores.slug}>
          <div className="flex items-center rounded-lg border border-gray-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
            <span className="select-none pl-4 text-sm text-gray-400">/blog/</span>
            <input
              name="slug"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugEditado(true);
              }}
              placeholder="se-genera-del-titulo"
              className="w-full rounded-lg py-3 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
            />
          </div>
          {editando && valores.published && slug !== valores.slug && (
            <p className="mt-1 text-xs text-amber-700">La URL antigua redirigirá automáticamente a la nueva.</p>
          )}
        </Field>

        <div>
          <span className="mb-1.5 block text-sm font-medium text-gray-700">Contenido</span>
          <EditorContenido name="content" valorInicial={valores?.content ?? ""} errores={errores.content} />
        </div>

        <Field label="Extracto" name="excerpt" errors={errores.excerpt}>
          <textarea
            name="excerpt"
            defaultValue={valores?.excerpt}
            rows={3}
            maxLength={1000}
            placeholder="Resumen que aparece en las tarjetas del blog. Si lo dejas vacío se genera del contenido."
            className={inputCls}
          />
        </Field>
      </div>

      <div className="space-y-5">
        <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-900">Publicación</h3>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              name="published"
              type="checkbox"
              defaultChecked={valores?.published ?? false}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            Publicada (visible en el blog)
          </label>
          <div>
            <label htmlFor="fecha-publicacion" className="mb-1.5 block text-sm font-medium text-gray-700">Fecha de publicación</label>
            <input type="hidden" name="publishedAt" value={fecha} />
            <input
              id="fecha-publicacion"
              type="datetime-local"
              value={enCliente ? isoALocal(fecha) : ""}
              onChange={(e) => {
                const nueva = new Date(e.target.value);
                if (e.target.value && !Number.isNaN(nueva.getTime())) setFecha(nueva.toISOString());
              }}
              className={inputCls}
            />
            <FieldError errors={errores.publishedAt} />
          </div>
          {state.error && <p className="text-sm text-red-600">{state.error}</p>}
          {Object.keys(errores).length > 0 && <p className="text-sm text-red-600">Revisa los campos marcados.</p>}
          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1D4ED8] disabled:opacity-50"
          >
            {isPending ? "Guardando…" : editando ? "Guardar cambios" : "Crear entrada"}
          </button>
        </section>

        <section className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-900">Imagen de portada</h3>
          <Portada valorInicial={valores?.coverImage ?? null} altInicial={valores?.coverAlt ?? ""} />
        </section>

        <section className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-900">Categorías</h3>
          {categorias.length === 0 ? (
            <p className="text-sm text-gray-500">Aún no hay categorías del blog.</p>
          ) : (
            <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
              {categorias.map((categoria) => (
                <label key={categoria.id} className="flex items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    name="categoryIds"
                    value={categoria.id}
                    defaultChecked={valores?.categoryIds.includes(categoria.id)}
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  {categoria.name}
                </label>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-900">SEO</h3>
          <Field label="Título SEO" name="seoTitle" errors={errores.seoTitle}>
            <input
              name="seoTitle"
              value={seoTitulo}
              onChange={(e) => setSeoTitulo(e.target.value)}
              maxLength={300}
              placeholder={titulo || "Por defecto, el título"}
              className={inputCls}
            />
            <Contador valor={seoTitulo.length} recomendado={60} />
          </Field>
          <Field label="Descripción SEO" name="seoDescription" errors={errores.seoDescription}>
            <textarea
              name="seoDescription"
              value={seoDescripcion}
              onChange={(e) => setSeoDescripcion(e.target.value)}
              rows={3}
              maxLength={500}
              placeholder="Por defecto, el extracto"
              className={inputCls}
            />
            <Contador valor={seoDescripcion.length} recomendado={160} />
          </Field>
        </section>
      </div>
    </form>
  );
}

function Contador({ valor, recomendado }: { valor: number; recomendado: number }) {
  return (
    <p className={`mt-1 text-right text-xs ${valor > recomendado ? "text-amber-700" : "text-gray-400"}`}>
      {valor}/{recomendado} recomendado
    </p>
  );
}

function Portada({ valorInicial, altInicial }: { valorInicial: string | null; altInicial: string }) {
  const [url, setUrl] = useState(valorInicial);
  const [subiendo, setSubiendo] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const archivo = useRef<HTMLInputElement>(null);

  async function subir(lista: FileList | null) {
    const elegido = lista?.[0];
    if (!elegido) return;
    setSubiendo(true);
    setError(null);
    try {
      setUrl(await subirImagenBlog(elegido));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubiendo(false);
      if (archivo.current) archivo.current.value = "";
    }
  }

  return (
    <div className="space-y-3">
      <input type="hidden" name="coverImage" value={url ?? ""} />
      {url && (
        <div className="relative overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
          {/* eslint-disable-next-line @next/next/no-img-element -- puede ser una URL externa antigua de WordPress */}
          <img src={url} alt="" className="aspect-video w-full object-cover" />
          <button
            type="button"
            onClick={() => setUrl(null)}
            className="absolute right-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-red-600 shadow hover:bg-white"
          >
            Quitar
          </button>
        </div>
      )}
      <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-gray-300 px-4 py-2.5 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600">
        <input ref={archivo} type="file" accept={TIPOS_IMAGEN} className="hidden" disabled={subiendo} onChange={(e) => subir(e.target.files)} />
        {subiendo ? "Subiendo…" : url ? "Cambiar imagen" : "Subir imagen"}
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Field label="Texto alternativo" name="coverAlt" defaultValue={altInicial} placeholder="Describe la imagen" maxLength={300} />
    </div>
  );
}
