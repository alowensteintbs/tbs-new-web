"use client";

import { useRef, useState } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Youtube from "@tiptap/extension-youtube";
import { TableKit } from "@tiptap/extension-table";
import { cn } from "@/lib/utils";
import { subirImagenBlog, TIPOS_IMAGEN } from "./subir-imagen";
import styles from "./editor.module.css";

// Los artículos importados traen <iframe> sueltos; Tiptap solo reconoce los que envuelve en un div.
const VideoYoutube = Youtube.extend({
  parseHTML() {
    return [{ tag: "div[data-youtube-video] iframe" }, { tag: 'iframe[src*="youtube"]' }];
  },
});

/**
 * Editor del contenido de una entrada: modo visual (Tiptap) y modo HTML.
 * El valor viaja en un input oculto `name`; el servidor lo sanea al guardar.
 * Mientras no se edite en modo visual se envía el HTML original sin pasar por
 * Tiptap, para no simplificar el marcado de los artículos importados.
 */
export function EditorContenido({ name, valorInicial, errores }: {
  name: string;
  valorInicial: string;
  errores?: string[];
}) {
  const [modo, setModo] = useState<"visual" | "html">("visual");
  const [html, setHtml] = useState(valorInicial);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      Image,
      VideoYoutube.configure({ nocookie: true, width: 640, height: 360 }),
      TableKit.configure({ table: { resizable: false } }),
    ],
    content: valorInicial,
    immediatelyRender: false,
    onUpdate: ({ editor: actual }) => setHtml(actual.getHTML()),
    editorProps: { attributes: { class: styles.zona, "aria-label": "Contenido del artículo" } },
  });

  function cambiarModo(nuevo: "visual" | "html") {
    if (nuevo === modo) return;
    // Al volver al visual se carga lo escrito en HTML; lo que Tiptap no soporte se simplifica.
    if (nuevo === "visual") editor?.commands.setContent(html, { emitUpdate: false });
    setModo(nuevo);
  }

  return (
    <div>
      <input type="hidden" name={name} value={html} />
      <div className="overflow-hidden rounded-lg border border-gray-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
        <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-gray-50 px-2 py-1.5">
          {modo === "visual" && editor ? <BarraHerramientas editor={editor} /> : (
            <span className="px-2 text-xs text-gray-500">Editando el HTML directamente</span>
          )}
          <div className="ml-auto flex rounded-md border border-gray-200 bg-white p-0.5 text-xs font-medium">
            {(["visual", "html"] as const).map((opcion) => (
              <button
                key={opcion}
                type="button"
                onClick={() => cambiarModo(opcion)}
                aria-pressed={modo === opcion}
                className={cn("rounded px-2.5 py-1", modo === opcion ? "bg-gray-900 text-white" : "text-gray-600 hover:text-gray-900")}
              >
                {opcion === "visual" ? "Visual" : "HTML"}
              </button>
            ))}
          </div>
        </div>
        {modo === "visual" ? (
          <EditorContent editor={editor} />
        ) : (
          <textarea
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            rows={24}
            spellCheck={false}
            aria-label="HTML del artículo"
            className="block w-full resize-y border-0 p-4 font-mono text-xs leading-5 text-gray-900 focus:outline-none"
          />
        )}
      </div>
      {errores?.length ? <p className="mt-1 text-sm text-red-600">{errores[0]}</p> : null}
    </div>
  );
}

function BarraHerramientas({ editor }: { editor: Editor }) {
  const archivo = useRef<HTMLInputElement>(null);
  const [subiendo, setSubiendo] = useState(false);
  const activo = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      h4: e.isActive("heading", { level: 4 }),
      negrita: e.isActive("bold"),
      cursiva: e.isActive("italic"),
      subrayado: e.isActive("underline"),
      lista: e.isActive("bulletList"),
      numerada: e.isActive("orderedList"),
      cita: e.isActive("blockquote"),
      enlace: e.isActive("link"),
      tabla: e.isActive("table"),
      deshacer: e.can().undo(),
      rehacer: e.can().redo(),
    }),
  });

  function enlace() {
    const actual = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("URL del enlace (vacío para quitarlo)", actual ?? "https://");
    if (url === null) return;
    if (!url.trim() || url.trim() === "https://") editor.chain().focus().extendMarkRange("link").unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  }

  function video() {
    const url = window.prompt("URL del vídeo de YouTube");
    if (url?.trim() && !editor.chain().focus().setYoutubeVideo({ src: url.trim() }).run()) {
      window.alert("Esa URL no es un vídeo de YouTube válido.");
    }
  }

  async function imagen(lista: FileList | null) {
    const elegido = lista?.[0];
    if (!elegido) return;
    setSubiendo(true);
    try {
      const src = await subirImagenBlog(elegido);
      const alt = window.prompt("Texto alternativo de la imagen (describe qué se ve)") ?? "";
      editor.chain().focus().setImage({ src, alt }).run();
    } catch (error) {
      window.alert((error as Error).message);
    } finally {
      setSubiendo(false);
      if (archivo.current) archivo.current.value = "";
    }
  }

  const c = () => editor.chain().focus();
  return (
    <>
      <Boton titulo="Título 2" activo={activo.h2} onClick={() => c().toggleHeading({ level: 2 }).run()}>H2</Boton>
      <Boton titulo="Título 3" activo={activo.h3} onClick={() => c().toggleHeading({ level: 3 }).run()}>H3</Boton>
      <Boton titulo="Título 4" activo={activo.h4} onClick={() => c().toggleHeading({ level: 4 }).run()}>H4</Boton>
      <Separador />
      <Boton titulo="Negrita" activo={activo.negrita} onClick={() => c().toggleBold().run()}><b>B</b></Boton>
      <Boton titulo="Cursiva" activo={activo.cursiva} onClick={() => c().toggleItalic().run()}><i>I</i></Boton>
      <Boton titulo="Subrayado" activo={activo.subrayado} onClick={() => c().toggleUnderline().run()}><u>U</u></Boton>
      <Boton titulo="Enlace" activo={activo.enlace} onClick={enlace}>🔗</Boton>
      <Separador />
      <Boton titulo="Lista" activo={activo.lista} onClick={() => c().toggleBulletList().run()}>• Lista</Boton>
      <Boton titulo="Lista numerada" activo={activo.numerada} onClick={() => c().toggleOrderedList().run()}>1. Lista</Boton>
      <Boton titulo="Cita" activo={activo.cita} onClick={() => c().toggleBlockquote().run()}>“ Cita</Boton>
      <Separador />
      <Boton titulo="Insertar imagen" onClick={() => archivo.current?.click()} deshabilitado={subiendo}>
        {subiendo ? "Subiendo…" : "Imagen"}
      </Boton>
      <input ref={archivo} type="file" accept={TIPOS_IMAGEN} className="hidden" onChange={(e) => imagen(e.target.files)} />
      <Boton titulo="Insertar vídeo de YouTube" onClick={video}>Vídeo</Boton>
      {activo.tabla ? (
        <>
          <Boton titulo="Añadir fila" onClick={() => c().addRowAfter().run()}>+ Fila</Boton>
          <Boton titulo="Añadir columna" onClick={() => c().addColumnAfter().run()}>+ Col.</Boton>
          <Boton titulo="Borrar fila" onClick={() => c().deleteRow().run()}>− Fila</Boton>
          <Boton titulo="Borrar columna" onClick={() => c().deleteColumn().run()}>− Col.</Boton>
          <Boton titulo="Borrar tabla" onClick={() => c().deleteTable().run()}>Quitar tabla</Boton>
        </>
      ) : (
        <Boton titulo="Insertar tabla" onClick={() => c().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>Tabla</Boton>
      )}
      <Separador />
      <Boton titulo="Deshacer" onClick={() => c().undo().run()} deshabilitado={!activo.deshacer}>↶</Boton>
      <Boton titulo="Rehacer" onClick={() => c().redo().run()} deshabilitado={!activo.rehacer}>↷</Boton>
    </>
  );
}

function Boton({ titulo, activo = false, deshabilitado = false, onClick, children }: {
  titulo: string;
  activo?: boolean;
  deshabilitado?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={titulo}
      aria-label={titulo}
      aria-pressed={activo}
      disabled={deshabilitado}
      onClick={onClick}
      className={cn(
        "min-w-8 rounded px-2 py-1 text-sm text-gray-700 transition hover:bg-gray-200 disabled:opacity-40",
        activo && "bg-gray-900 text-white hover:bg-gray-800",
      )}
    >
      {children}
    </button>
  );
}

function Separador() {
  return <span className="mx-1 h-5 w-px bg-gray-300" aria-hidden="true" />;
}
