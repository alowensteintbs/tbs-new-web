import sanitizeHtml from "sanitize-html";

/**
 * Reglas comunes del HTML de los artículos del blog. Las usan el importador de
 * WordPress (scripts/importar-blog-wordpress.ts) y el admin al guardar, así el
 * contenido que llega a `dangerouslySetInnerHTML` siempre pasa por el mismo filtro.
 * Sin "server-only": el script de importación lo importa desde Node.
 */
export const OPCIONES_HTML_BLOG = {
  allowedTags: [
    "div", "h2", "h3", "h4", "h5", "h6", "p", "br", "hr", "a", "strong", "b", "em", "i", "u", "s", "sup", "sub",
    "ul", "ol", "li", "blockquote", "figure", "figcaption", "img", "iframe", "code", "pre",
    "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption",
  ],
  allowedAttributes: {
    a: ["href", "target", "rel"],
    img: ["src", "alt", "width", "height", "loading", "decoding"],
    iframe: ["src", "title", "allow", "allowfullscreen", "loading"],
    th: ["colspan", "rowspan", "scope"],
    td: ["colspan", "rowspan"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedIframeHostnames: ["www.youtube-nocookie.com", "www.youtube.com", "player.vimeo.com"],
  // <noscript> repite imágenes del lazy-load; los SVG solo traen iconos.
  nonTextTags: ["script", "style", "textarea", "option", "noscript", "svg"],
} satisfies sanitizeHtml.IOptions;

export function idYoutube(texto: string): string | null {
  // Elementor guarda la URL en JSON con las barras escapadas (https:\/\/…).
  return texto.replace(/\\\//g, "/").match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/)?.[1] ?? null;
}

export const atributosYoutube = (id: string) => ({
  src: `https://www.youtube-nocookie.com/embed/${id}`,
  title: "Vídeo de YouTube",
  allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture",
  allowfullscreen: "",
  loading: "lazy",
});

/** Enlaces externos en pestaña nueva y con rel seguro; conserva nofollow/sponsored. */
export function atributosEnlace(href: string, attribs: sanitizeHtml.Attributes, esInterno: (href: string) => boolean) {
  const externo = /^https?:/i.test(href) && !esInterno(href);
  const nuevaPestana = attribs.target === "_blank" || attribs.target === "_new" || externo;
  const rel = new Set((attribs.rel ?? "").split(/\s+/).filter(Boolean));
  if (nuevaPestana) rel.add("noopener").add("noreferrer");
  return {
    href,
    ...(nuevaPestana ? { target: "_blank" } : {}),
    ...(rel.size ? { rel: [...rel].join(" ") } : {}),
  };
}

/** Quita contenedores y párrafos vacíos (los editores dejan muchos). `frame.tag` es la etiqueta original. */
export function esNodoVacio(frame: sanitizeHtml.IFrame): boolean {
  return (
    (frame.tag === "img" && !frame.attribs.src) ||
    (frame.tag === "iframe" && !frame.attribs.src) ||
    (!frame.attribs.src &&
      ["div", "p", "a", "strong", "b", "em", "li", "figure", "h2", "h3", "h4"].includes(frame.tag) &&
      !frame.text.trim() &&
      !frame.mediaChildren.length)
  );
}

const DOMINIO_TBS = /(^|\.)tradersbusinessschool\.com$/i;

function esEnlaceInterno(href: string): boolean {
  if (href.startsWith("/") || href.startsWith("#")) return true;
  try { return DOMINIO_TBS.test(new URL(href).hostname); } catch { return false; }
}

/** Sanea el HTML que se guarda desde el editor del admin. */
export function sanearHtmlBlog(html: string): string {
  return sanitizeHtml(html, {
    ...OPCIONES_HTML_BLOG,
    transformTags: {
      h1: "h2",
      iframe: (tagName, attribs) => {
        const id = idYoutube(attribs.src ?? "");
        return { tagName, attribs: id ? atributosYoutube(id) : attribs };
      },
      img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, alt: attribs.alt ?? "", loading: "lazy", decoding: "async" } }),
      a: (tagName, attribs) => ({ tagName, attribs: atributosEnlace(attribs.href ?? "", attribs, esEnlaceInterno) }),
    },
    exclusiveFilter: esNodoVacio,
  })
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Texto plano del HTML (para extractos y tiempo de lectura). */
export function textoDeHtml(html: string): string {
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {}, nonTextTags: OPCIONES_HTML_BLOG.nonTextTags })
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

/** Extracto automático de ~30 palabras. */
export function extractoAutomatico(html: string, palabras = 30): string {
  const trozos = textoDeHtml(html.replace(/<\/(p|h[2-6]|li)>/g, "</$1> ")).split(" ").filter(Boolean);
  return trozos.length <= palabras ? trozos.join(" ") : `${trozos.slice(0, palabras).join(" ").replace(/[,.;:]$/, "")}…`;
}
