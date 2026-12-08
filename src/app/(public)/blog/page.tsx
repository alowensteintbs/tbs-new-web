import "@/components/home/home.css";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { AppFooterSection } from "@/components/home/app-footer-section";
import { FreeCoursesSection } from "@/components/home/free-courses-section";
import { LlamadaSection } from "@/app/(public)/products/pack-premium/_components/inscripcion-section";
import { BLOG_PAGE_SIZE, getArticulosBlog, getCategoriasBlog } from "@/lib/blog";
import { getPagination, getTotalPages } from "@/lib/pagination";
import { TarjetaArticulo } from "./_components/tarjeta-articulo";
import { PaginacionBlog } from "./_components/paginacion";
import styles from "./_components/blog.module.css";

export const metadata: Metadata = {
  title: "Blog de inversión, economía y finanzas",
  description: "Inversión, economía, actualidad y finanzas explicadas para que entiendas qué está pasando y por qué puede importarte.",
  // Mientras el WordPress siga publicado, el contenido estaría duplicado: activar al migrar el dominio.
  robots: { index: false, follow: false },
};

export default async function BlogPage({ searchParams }: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const { page, skip, take } = getPagination(params, BLOG_PAGE_SIZE);
  const categorias = await getCategoriasBlog();
  const categoria = categorias.find(({ slug }) => slug === params.categoria);

  const [{ articulos, total }, { articulos: destacados }] = await Promise.all([
    getArticulosBlog({ categoria: categoria?.slug, skip, take }),
    getArticulosBlog({ skip: 0, take: 3 }),
  ]);
  const totalPaginas = getTotalPages(total, BLOG_PAGE_SIZE);
  const fechaInicial = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Madrid" });
  const enlacesCategorias = categorias.map(({ slug, name }) => (
    <Link key={slug} href={`/blog?categoria=${slug}#articulos`} aria-current={categoria?.slug === slug ? "page" : undefined}>{name}</Link>
  ));

  return (
    <div className={`min-h-screen overflow-clip font-raleway text-white ${styles.blog}`}>
      <SiteHeader />
      <main>
        <section className={styles.hero} aria-labelledby="titulo-blog">
          <div className={styles.contenedor}>
            <span className={styles.etiqueta}>Blog TBS</span>
            <h1 id="titulo-blog">Hablemos<br />de <em>actualidad</em></h1>
            <p className={styles.descripcion}>Inversión, economía, actualidad y finanzas explicadas para que entiendas qué está pasando y por qué puede importarte.</p>
            {destacados.length > 0 && <div className={styles.destacados} aria-label="Artículos destacados" tabIndex={0}>
              {destacados.map((articulo) => <TarjetaArticulo key={articulo.slug} articulo={articulo} destacada />)}
            </div>}
          </div>
        </section>
        <section id="articulos" className={styles.catalogo} aria-label="Artículos del blog">
          <div className={styles.contenedor}>
            <div className={styles.barra}>
              <nav aria-label="Categorías del blog" className={`${styles.filtros} ${styles.filtrosEscritorio}`}>
                {enlacesCategorias}
              </nav>
              <details className={styles.filtrosMoviles}>
                <summary>Filtrar</summary>
                <nav aria-label="Categorías del blog" className={styles.filtros}>{enlacesCategorias}</nav>
              </details>
              <div className={styles.migas}><Link href="/blog#articulos" aria-current={categoria ? undefined : "page"}>Todo</Link><span aria-hidden="true">›</span><span>{categoria?.name ?? "Blog TBS"}</span></div>
            </div>
            {articulos.length ? <div className={styles.grilla}>
              {articulos.map((articulo) => <TarjetaArticulo key={articulo.slug} articulo={articulo} />)}
            </div> : <p className={styles.vacio}>Próximamente encontrarás artículos en esta categoría.</p>}
            <PaginacionBlog pagina={page} totalPaginas={totalPaginas} categoria={categoria?.slug} />
          </div>
        </section>
        <FreeCoursesSection light className="!h-auto bg-[#f4f4f5] pb-20 xl:!pt-[120px] xl:pb-[120px]" showIntro={false} />
        <LlamadaSection landingSlug="blog" fechaInicial={fechaInicial} producto="Blog" ocultarDatosContacto />
      </main>
      <AppFooterSection showAppPromo={false} />
    </div>
  );
}
