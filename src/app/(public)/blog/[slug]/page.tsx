import "@/components/home/home.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { AppFooterSection } from "@/components/home/app-footer-section";
import { JsonLd } from "@/components/seo/json-ld";
import { getArticuloBlog, getArticulosRelacionados } from "@/lib/blog";
import { getSiteUrl } from "@/lib/env";
import { TarjetaArticulo } from "../_components/tarjeta-articulo";
import styles from "../_components/blog.module.css";
import articuloStyles from "../_components/articulo.module.css";

const formatoFecha = new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeZone: "Europe/Madrid" });

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const articulo = await getArticuloBlog(slug);
  if (!articulo) return {};
  const descripcion = articulo.seoDescripcion ?? articulo.extracto;
  return {
    title: articulo.seoTitulo ?? articulo.titulo,
    description: descripcion,
    alternates: { canonical: `/blog/${articulo.slug}` },
    openGraph: {
      type: "article",
      title: articulo.titulo,
      description: descripcion,
      publishedTime: articulo.publicadoEn,
      modifiedTime: articulo.actualizadoEn,
      ...(articulo.portada && { images: [{ url: articulo.portada, alt: articulo.portadaAlt ?? "" }] }),
    },
    // Igual que /blog: no indexar mientras el WordPress siga publicado con el mismo contenido.
    robots: { index: false, follow: false },
  };
}

export default async function ArticuloPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  // WordPress paginaba el blog como /blog/2/: se redirige al listado nuevo.
  if (/^\d+$/.test(slug)) permanentRedirect(Number(slug) > 1 ? `/blog?page=${slug}` : "/blog");

  const articulo = await getArticuloBlog(slug);
  if (!articulo) notFound();

  const categoria = articulo.categorias[0];
  const relacionados = await getArticulosRelacionados({ excluir: articulo.slug, categoria: categoria?.slug, take: 3 });
  const palabras = articulo.contenido.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  const minutos = Math.max(1, Math.round(palabras / 220));
  const base = getSiteUrl();

  return (
    <div className={`min-h-screen overflow-clip font-raleway text-white ${styles.blog}`}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: articulo.titulo,
        description: articulo.seoDescripcion ?? articulo.extracto,
        datePublished: articulo.publicadoEn,
        dateModified: articulo.actualizadoEn,
        mainEntityOfPage: `${base}/blog/${articulo.slug}`,
        ...(articulo.portada && { image: articulo.portada.startsWith("/") ? `${base}${articulo.portada}` : articulo.portada }),
        publisher: { "@type": "Organization", name: "Traders Business School", url: base },
      }} />
      <SiteHeader />
      <main>
        <article>
          <header className={articuloStyles.cabecera}>
            <div className={articuloStyles.columna}>
              <nav className={articuloStyles.migas} aria-label="Ruta">
                <Link href="/blog">Blog TBS</Link>
                {categoria && <><span aria-hidden="true">›</span><Link href={`/blog?categoria=${categoria.slug}#articulos`}>{categoria.name}</Link></>}
              </nav>
              <h1>{articulo.titulo}</h1>
              <p className={articuloStyles.meta}>
                <time dateTime={articulo.publicadoEn}>{formatoFecha.format(new Date(articulo.publicadoEn))}</time>
                <span aria-hidden="true">·</span>
                <span>{minutos} min de lectura</span>
              </p>
            </div>
            {articulo.portada && (
              <div className={articuloStyles.portada}>
                {/* Las portadas que no se pudieron copiar siguen en WordPress: sin optimizar para no exigir remotePatterns. */}
                <Image src={articulo.portada} alt={articulo.portadaAlt ?? ""} fill priority unoptimized={!articulo.portada.startsWith("/")} sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
              </div>
            )}
          </header>
          <div className={articuloStyles.cuerpo}>
            {/* HTML saneado durante la importación (scripts/importar-blog-wordpress.ts). */}
            <div className={`${articuloStyles.columna} ${articuloStyles.contenido}`} dangerouslySetInnerHTML={{ __html: articulo.contenido }} />
          </div>
        </article>
        {relacionados.length > 0 && (
          <section className={articuloStyles.relacionados} aria-labelledby="titulo-relacionados">
            <div className={styles.contenedor}>
              <span className={styles.etiqueta}>Sigue leyendo</span>
              <h2 id="titulo-relacionados" className={articuloStyles.tituloRelacionados}>Artículos relacionados</h2>
              <div className={styles.grilla}>
                {relacionados.map((relacionado) => <TarjetaArticulo key={relacionado.slug} articulo={relacionado} />)}
              </div>
            </div>
          </section>
        )}
      </main>
      <AppFooterSection showAppPromo={false} />
    </div>
  );
}
