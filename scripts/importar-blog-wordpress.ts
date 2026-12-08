/**
 * Importa el blog desde un archivo de exportación de WordPress (WXR) a la base de datos.
 * En WordPress: Herramientas → Exportar → Entradas → Descargar archivo de exportación.
 *
 *   npm run blog:importar                         usa .import/wordpress-export.xml
 *   npm run blog:importar -- --archivo=otro.xml   usa otro archivo
 *   npm run blog:importar -- --prueba             procesa y cuenta, sin tocar BD ni descargar
 *   npm run blog:importar -- --limite=5           solo los 5 artículos más recientes
 *   npm run blog:importar -- --sin-imagenes       no descarga imágenes (deja las URL de WP)
 *
 * Es idempotente: los artículos se identifican por su id de WordPress (`wpId`) y
 * las categorías por su slug, así que volver a ejecutarlo actualiza sin duplicar.
 * Las imágenes de wp-content/uploads se guardan en `public/blog-media/` con la
 * misma ruta, y las que ya existen en disco no se vuelven a descargar.
 */
import "../prisma/load-env"; // primero: carga .env/.env.local
import { mkdir, writeFile, access, readFile } from "node:fs/promises";
import path from "node:path";
import sanitizeHtml from "sanitize-html";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client";

const ORIGEN = "https://www.tradersbusinessschool.com";
const CARPETA_MEDIA = path.join(process.cwd(), "public", "blog-media");
const URL_MEDIA = "/blog-media";
const CONCURRENCIA = 4;

const argumentos = process.argv.slice(2);
const opcion = (nombre: string) => argumentos.find((a) => a.startsWith(`--${nombre}=`))?.split("=").slice(1).join("=");
const PRUEBA = argumentos.includes("--prueba");
const SIN_IMAGENES = argumentos.includes("--sin-imagenes");
const LIMITE = Number(opcion("limite")) || Infinity;
const ARCHIVO = path.resolve(opcion("archivo") ?? path.join(".import", "wordpress-export.xml"));

// ------------------------------------------------------------------ lectura del XML

/** Contenido de la primera etiqueta `nombre` dentro de `xml`, sin CDATA. */
function etiqueta(xml: string, nombre: string): string {
  const inicio = xml.indexOf(`<${nombre}`);
  if (inicio < 0) return "";
  const apertura = xml.indexOf(">", inicio);
  if (xml[apertura - 1] === "/") return ""; // <etiqueta/>
  const cierre = xml.indexOf(`</${nombre}>`, apertura);
  return cierre < 0 ? "" : textoXml(xml.slice(apertura + 1, cierre));
}

/** Une las secciones CDATA (WordPress parte "]]>" en dos) o decodifica entidades XML. */
function textoXml(crudo: string): string {
  if (crudo.includes("<![CDATA[")) {
    return [...crudo.matchAll(/<!\[CDATA\[([\s\S]*?)\]\]>/g)].map((m) => m[1]).join("");
  }
  return crudo.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&").trim();
}

type ItemWxr = {
  id: number;
  tipo: string;
  estado: string;
  slug: string;
  enlace: string;
  titulo: string;
  contenido: string;
  extracto: string;
  fechaGmt: string;
  fecha: string;
  urlAdjunto: string;
  categorias: { slug: string; nombre: string }[];
  meta: Map<string, string>;
};

function leerItems(xml: string): ItemWxr[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => ({
    id: Number(etiqueta(item, "wp:post_id")),
    tipo: etiqueta(item, "wp:post_type"),
    estado: etiqueta(item, "wp:status"),
    slug: decodificarUri(etiqueta(item, "wp:post_name")),
    enlace: etiqueta(item, "link"),
    titulo: etiqueta(item, "title"),
    contenido: etiqueta(item, "content:encoded"),
    extracto: etiqueta(item, "excerpt:encoded"),
    fechaGmt: etiqueta(item, "wp:post_date_gmt"),
    fecha: etiqueta(item, "wp:post_date"),
    urlAdjunto: etiqueta(item, "wp:attachment_url"),
    categorias: [...item.matchAll(/<category domain="category" nicename="([^"]*)">([\s\S]*?)<\/category>/g)].map((m) => ({
      slug: decodificarUri(m[1]),
      nombre: decodificar(textoXml(m[2])),
    })),
    meta: new Map(
      [...item.matchAll(/<wp:postmeta>([\s\S]*?)<\/wp:postmeta>/g)].map(([, m]) => [etiqueta(m, "wp:meta_key"), etiqueta(m, "wp:meta_value")]),
    ),
  }));
}

// ------------------------------------------------------------------ utilidades

async function pedir(url: string, intentos = 3): Promise<Response> {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url);
      if (res.ok || (res.status < 500 && res.status !== 429)) return res;
      throw new Error(`HTTP ${res.status}`);
    } catch (error) {
      if (i >= intentos) throw new Error(`${url}: ${(error as Error).message}`);
      await new Promise((r) => setTimeout(r, 1000 * i));
    }
  }
}

const ENTIDADES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—",
  laquo: "«", raquo: "»", ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", euro: "€", iexcl: "¡", iquest: "¿",
};
const DIACRITICOS: Record<string, string> = { acute: "́", grave: "̀", tilde: "̃", uml: "̈", circ: "̂" };

function decodificar(texto: string): string {
  return texto.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entera, codigo: string) => {
    if (codigo[0] === "#") {
      const n = codigo[1].toLowerCase() === "x" ? parseInt(codigo.slice(2), 16) : parseInt(codigo.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : entera;
    }
    const acento = codigo.match(/^([a-z])(acute|grave|tilde|uml|circ)$/i); // &oacute; &Ntilde; …
    if (acento) return (acento[1] + DIACRITICOS[acento[2].toLowerCase()]).normalize("NFC");
    return ENTIDADES[codigo.toLowerCase()] ?? entera;
  });
}

function textoPlano(html: string): string {
  return decodificar(html.replace(/<!--[\s\S]*?-->/g, " ").replace(/<[^>]*>/g, " "))
    .replace(/\[…\]|\[\.\.\.\]/g, "…")
    .replace(/\s+/g, " ")
    .trim();
}

/** Extracto de ~30 palabras, a partir de los primeros párrafos, si no hay uno escrito. */
function resumir(html: string, palabras = 30): string {
  const parrafos = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => textoPlano(m[1])).filter(Boolean);
  const texto = parrafos.join(" ") || textoPlano(html);
  const trozos = texto.split(" ");
  return trozos.length <= palabras ? texto : `${trozos.slice(0, palabras).join(" ").replace(/[,.;:]$/, "")}…`;
}

function decodificarUri(valor: string): string {
  try { return decodeURIComponent(valor); } catch { return valor; }
}

const DOMINIO_TBS = /(^|\.)tradersbusinessschool\.com$/i;

/** Ruta normalizada de una URL de cualquier dominio de TBS (www, prueba…), o null si es externa. */
function rutaInterna(href: string): string | null {
  try {
    const url = new URL(href, ORIGEN);
    if (!DOMINIO_TBS.test(url.hostname)) return null;
    return decodificarUri(url.pathname).replace(/\/+$/, "") || "/";
  } catch {
    return null;
  }
}

/** Cambia los hosts de entornos antiguos (prueba., tbs.) por www; respeta landing. y demás. */
function alDominioPrincipal(href: string): string {
  try {
    const url = new URL(href, ORIGEN);
    if (!/^(prueba|tbs)\./i.test(url.hostname)) return href;
    url.hostname = new URL(ORIGEN).hostname;
    return url.href;
  } catch {
    return href;
  }
}

// --------------------------------------------------------------------- imágenes

/** Imágenes por descargar: URL original → ruta pública local. */
const imagenes = new Map<string, string>();

/** Si la URL es de wp-content/uploads de TBS, devuelve su ruta local y la encola. */
function localizarImagen(src: string | undefined): string | undefined {
  if (!src || SIN_IMAGENES) return src;
  let url: URL;
  try { url = new URL(src, ORIGEN); } catch { return src; }
  if (!DOMINIO_TBS.test(url.hostname)) return src;
  const coincidencia = url.pathname.match(/\/wp-content\/uploads\/(.+)$/);
  if (!coincidencia) return src;
  const relativa = decodificarUri(coincidencia[1]).replace(/[^A-Za-z0-9._/-]+/g, "-");
  const local = `${URL_MEDIA}/${relativa}`;
  imagenes.set(`${url.origin}${url.pathname}`, local);
  return local;
}

async function existe(ruta: string) {
  try { await access(ruta); return true; } catch { return false; }
}

/** Descarga una imagen; si el host antiguo (prueba., tbs.) ya no responde, la busca en www. */
async function descargar(origen: string): Promise<ArrayBuffer> {
  const candidatas = [origen];
  const url = new URL(origen);
  if (url.hostname !== new URL(ORIGEN).hostname) candidatas.push(`${ORIGEN}${url.pathname}`);
  let ultimoError = "";
  for (const candidata of candidatas) {
    try {
      const res = await pedir(candidata, 2);
      const tipo = res.headers.get("content-type") ?? "";
      if (res.ok && tipo.startsWith("image/")) return res.arrayBuffer();
      ultimoError = `HTTP ${res.status} ${tipo}`;
    } catch (error) {
      ultimoError = (error as Error).message;
    }
  }
  throw new Error(ultimoError);
}

async function descargarImagenes(): Promise<Set<string>> {
  const fallidas = new Set<string>();
  const pendientes = [...imagenes.entries()];
  let hechas = 0;
  async function trabajador() {
    for (let siguiente = pendientes.shift(); siguiente; siguiente = pendientes.shift()) {
      const [origen, local] = siguiente;
      const destino = path.join(CARPETA_MEDIA, local.slice(URL_MEDIA.length + 1));
      try {
        if (!(await existe(destino))) {
          const datos = await descargar(origen);
          await mkdir(path.dirname(destino), { recursive: true });
          await writeFile(destino, Buffer.from(datos));
        }
      } catch (error) {
        fallidas.add(origen);
        console.warn(`  ✗ ${origen}: ${(error as Error).message}`);
      }
      if (++hechas % 50 === 0) console.log(`  … ${hechas}/${imagenes.size} imágenes`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCIA }, trabajador));
  return fallidas;
}

// ------------------------------------------------------------- limpieza de HTML

function idYoutube(texto: string): string | null {
  // Elementor guarda la URL en JSON con las barras escapadas (https:\/\/…).
  return texto.replace(/\\\//g, "/").match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/)?.[1] ?? null;
}

const atributosYoutube = (id: string) => ({
  src: `https://www.youtube-nocookie.com/embed/${id}`,
  title: "Vídeo de YouTube",
  allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture",
  allowfullscreen: "",
  loading: "lazy",
});

const iframeYoutube = (id: string) => `<iframe src="https://www.youtube-nocookie.com/embed/${id}"></iframe>`;

/**
 * Lo que WordPress resolvía al mostrar la entrada y el XML trae en crudo:
 * bloques de vídeo (comentario `wp:embed` o URL suelta, que WP convertía con
 * oEmbed) y shortcodes que no tienen sentido fuera de WordPress.
 */
function resolverWordpress(html: string): string {
  const videos = new Set<string>();
  html = html.replace(/<!--\s*wp:embed\s*(\{[\s\S]*?\})\s*\/?-->/g, (_, json: string) => {
    const id = idYoutube(json);
    if (!id || videos.has(id)) return "";
    videos.add(id);
    return iframeYoutube(id);
  });
  // URL de YouTube sola dentro de un elemento (no como texto de un enlace).
  html = html.replace(/>(\s*)(https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\/[^\s<"]+)(?:\s|&nbsp;)*(?=<)/g, (entera, _espacio, url: string, posicion: number) => {
    const etiquetaPrevia = html.slice(html.lastIndexOf("<", posicion), posicion + 1);
    if (/^<a[\s>]/i.test(etiquetaPrevia)) return entera;
    const id = idYoutube(url);
    if (!id) return entera;
    if (videos.has(id)) return ">";
    videos.add(id);
    return `>${iframeYoutube(id)}`;
  });
  return html
    .replace(/\[elementor-template[^\]]*\]/g, "")
    .replace(/\[\/?(caption|embed)[^\]]*\]/g, "");
}

/**
 * HTML semántico y seguro: sin clases, estilos ni scripts; vídeos como iframe de
 * YouTube; imágenes a la copia local; enlaces a otros artículos a /blog/<slug>.
 */
function limpiarContenido(html: string, rutasArticulos: Map<string, string>): string {
  return sanitizeHtml(resolverWordpress(html), {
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
    transformTags: {
      h1: "h2",
      div: (tagName, attribs) => {
        // Widget de vídeo de Elementor: la URL va en data-settings y el iframe lo crea JS.
        const id = attribs["data-widget_type"]?.startsWith("video") ? idYoutube(attribs["data-settings"] ?? "") : null;
        return id ? { tagName: "iframe", attribs: atributosYoutube(id) } : { tagName, attribs };
      },
      iframe: (tagName, attribs) => {
        const id = idYoutube(attribs.src ?? attribs["data-src"] ?? "");
        return {
          tagName,
          attribs: id ? atributosYoutube(id) : { ...attribs, src: attribs.src ?? attribs["data-src"] ?? "" },
        };
      },
      img: (tagName, attribs) => ({
        tagName,
        attribs: {
          ...attribs,
          src: localizarImagen(attribs["data-lazy-src"] || attribs["data-src"] || attribs.src) ?? "",
          alt: attribs.alt ?? "",
          loading: "lazy",
          decoding: "async",
        },
      }),
      a: (tagName, attribs) => {
        let href = attribs.href ?? "";
        const ruta = rutaInterna(href);
        const slug = ruta ? rutasArticulos.get(ruta) : undefined;
        if (slug || ruta === "/blog") {
          const ancla = href.includes("#") ? href.slice(href.indexOf("#")) : "";
          href = `${slug ? `/blog/${slug}` : "/blog"}${ancla}`;
        } else if (ruta?.startsWith("/wp-content/uploads/")) {
          href = localizarImagen(href) ?? href; // enlaces a la imagen a tamaño completo
        } else if (ruta) {
          href = alDominioPrincipal(href); // prueba./tbs. eran entornos de WordPress, no la web pública
        }
        const externo = /^https?:/i.test(href) && !rutaInterna(href);
        const nuevaPestana = attribs.target === "_blank" || attribs.target === "_new" || externo;
        const rel = new Set((attribs.rel ?? "").split(/\s+/).filter(Boolean));
        if (nuevaPestana) rel.add("noopener").add("noreferrer");
        return {
          tagName,
          attribs: {
            href,
            ...(nuevaPestana ? { target: "_blank" } : {}),
            ...(rel.size ? { rel: [...rel].join(" ") } : {}),
          },
        };
      },
    },
    // `frame.tag` es la etiqueta original: un widget de vídeo llega como "div" con src.
    // Fuera contenedores/párrafos vacíos (WordPress deja muchos) e imágenes sin src.
    exclusiveFilter: (frame) =>
      (frame.tag === "img" && !frame.attribs.src) ||
      (frame.tag === "iframe" && !frame.attribs.src) ||
      (!frame.attribs.src &&
        ["div", "p", "a", "strong", "b", "em", "li", "figure", "h2", "h3", "h4"].includes(frame.tag) &&
        !frame.text.trim() &&
        !frame.mediaChildren.length),
    // <noscript> repite las imágenes del lazy-load; los SVG solo traen iconos.
    nonTextTags: ["script", "style", "textarea", "option", "noscript", "svg"],
  })
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// -------------------------------------------------------------------- SEO

/** Resuelve las variables de Rank Math y quita el sufijo de marca (el layout añade "| TBS"). */
function tituloSeo(plantilla: string | undefined, titulo: string): string | undefined {
  if (!plantilla?.trim()) return undefined;
  const resuelto = plantilla
    .replace(/%title%/g, titulo)
    .replace(/%sep%/g, "|")
    .replace(/%sitename%/g, "TBS")
    .replace(/%[a-z_]+%/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*[|\-–]\s*(TBS|Traders ?Business ?School)\s*$/i, "")
    .trim();
  return resuelto && resuelto !== titulo ? resuelto : undefined;
}

// --------------------------------------------------------------------- main

function crearCliente() {
  const url = new URL(process.env.DATABASE_URL!);
  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port) || 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, "")),
    connectTimeout: 10_000,
    allowPublicKeyRetrieval: true,
  });
  return new PrismaClient({ adapter });
}

function fechaPublicacion(item: ItemWxr): Date {
  const valida = (f: string) => f && !f.startsWith("0000");
  if (valida(item.fechaGmt)) return new Date(`${item.fechaGmt.replace(" ", "T")}Z`);
  return new Date(`${item.fecha.replace(" ", "T")}+01:00`); // hora de Madrid aproximada
}

async function main() {
  if (!PRUEBA && !process.env.DATABASE_URL) throw new Error("DATABASE_URL no está definida (.env.local)");
  if (!(await existe(ARCHIVO))) throw new Error(`No encuentro el archivo de exportación: ${ARCHIVO}`);

  console.log(`→ Leyendo ${path.relative(process.cwd(), ARCHIVO)}…`);
  const items = leerItems(await readFile(ARCHIVO, "utf8"));
  const adjuntos = new Map(
    items.filter((i) => i.tipo === "attachment").map((i) => [i.id, { url: i.urlAdjunto, alt: i.meta.get("_wp_attachment_image_alt") }]),
  );
  const posts = items
    .filter((i) => i.tipo === "post" && i.estado === "publish" && i.slug)
    .sort((a, b) => fechaPublicacion(b).getTime() - fechaPublicacion(a).getTime())
    .slice(0, LIMITE);
  console.log(`  ${posts.length} artículos publicados, ${adjuntos.size} imágenes adjuntas`);

  // Rutas antiguas (/blog/<slug> y /<slug>, en cualquier dominio de TBS) → slug nuevo.
  const rutasArticulos = new Map<string, string>();
  for (const post of posts) {
    rutasArticulos.set(`/${post.slug}`, post.slug);
    rutasArticulos.set(`/blog/${post.slug}`, post.slug);
    const ruta = rutaInterna(post.enlace);
    if (ruta) rutasArticulos.set(ruta, post.slug);
  }

  const categorias = new Map<string, string>();
  const preparados = posts.map((post) => {
    for (const c of post.categorias) categorias.set(c.slug, c.nombre);
    const contenido = limpiarContenido(post.contenido, rutasArticulos);
    const destacada = adjuntos.get(Number(post.meta.get("_thumbnail_id")));
    // Sin imagen destacada: la primera del artículo, como hacía la plantilla de WP.
    const portada = destacada?.url ? localizarImagen(destacada.url) : contenido.match(/<img[^>]+src="([^"]+)"/)?.[1];
    const titulo = decodificar(post.titulo).trim();
    const extracto = textoPlano(post.extracto) || resumir(contenido);
    return {
      wpId: post.id,
      slug: post.slug,
      titulo,
      extracto,
      contenido,
      portada,
      portadaAlt: destacada?.alt || null,
      seoTitulo: tituloSeo(post.meta.get("rank_math_title"), titulo),
      seoDescripcion: post.meta.get("rank_math_description")?.trim() || null,
      publicadoEn: fechaPublicacion(post),
      categorias: post.categorias.map((c) => c.slug),
    };
  });

  const videos = preparados.reduce((n, p) => n + (p.contenido.match(/<iframe/g)?.length ?? 0), 0);
  console.log(`  ${categorias.size} categorías, ${imagenes.size} imágenes de TBS por copiar, ${videos} vídeos`);

  if (PRUEBA) {
    const salida = path.join(".import", "prueba.json");
    await mkdir(path.dirname(salida), { recursive: true });
    await writeFile(salida, JSON.stringify({ categorias: [...categorias], articulos: preparados }, null, 2));
    console.log(`\nPrueba: no se ha escrito en la base de datos. Resultado completo en ${salida}`);
    return;
  }

  console.log(`→ Descargando ${imagenes.size} imágenes a public/blog-media…`);
  const fallidas = await descargarImagenes();
  // Las que fallaron siguen apuntando a WordPress para no dejar huecos.
  const restaurarFallidas = (html: string) => {
    for (const origen of fallidas) html = html.split(imagenes.get(origen)!).join(origen);
    return html;
  };

  const db = crearCliente();
  try {
    console.log("→ Guardando categorías…");
    const idsCategoria = new Map<string, string>();
    for (const [slug, name] of categorias) {
      const fila = await db.blogCategory.upsert({ where: { slug }, update: { name }, create: { slug, name } });
      idsCategoria.set(slug, fila.id);
    }

    console.log("→ Guardando artículos…");
    let guardados = 0;
    const errores: string[] = [];
    for (const p of preparados) {
      const conexiones = p.categorias.map((slug) => ({ id: idsCategoria.get(slug)! }));
      const datos = {
        slug: p.slug,
        title: p.titulo,
        excerpt: p.extracto,
        content: restaurarFallidas(p.contenido),
        coverImage: p.portada ? restaurarFallidas(p.portada) : null,
        coverAlt: p.portadaAlt,
        seoTitle: p.seoTitulo ?? null,
        seoDescription: p.seoDescripcion,
        published: true,
        publishedAt: p.publicadoEn,
      };
      try {
        await db.blogPost.upsert({
          where: { wpId: p.wpId },
          update: { ...datos, categories: { set: conexiones } },
          create: { wpId: p.wpId, ...datos, categories: { connect: conexiones } },
        });
        guardados++;
      } catch (error) {
        errores.push(`${p.slug}: ${(error as Error).message.split("\n").pop()}`);
      }
    }

    console.log(`\n✓ ${guardados}/${preparados.length} artículos y ${categorias.size} categorías importados.`);
    console.log(`  Imágenes: ${imagenes.size - fallidas.size} copiadas a public/blog-media, ${fallidas.size} fallidas (siguen enlazando a WordPress).`);
    if (errores.length) console.log(`  Artículos con error:\n  - ${errores.join("\n  - ")}`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
