import Link from "next/link";
import styles from "./blog.module.css";

/** Paginación del listado: conserva la categoría y vuelve al ancla de artículos. */
export function PaginacionBlog({ pagina, totalPaginas, categoria }: {
  pagina: number;
  totalPaginas: number;
  categoria?: string;
}) {
  if (totalPaginas <= 1) return null;

  const href = (destino: number) => {
    const params = new URLSearchParams();
    if (categoria) params.set("categoria", categoria);
    if (destino > 1) params.set("page", String(destino));
    const query = params.toString();
    return `/blog${query ? `?${query}` : ""}#articulos`;
  };

  return (
    <nav className={styles.paginacion} aria-label="Paginación del blog">
      {pagina > 1 ? <Link href={href(pagina - 1)} rel="prev">← Anteriores</Link> : <span aria-hidden="true" />}
      <span>Página {pagina} de {totalPaginas}</span>
      {pagina < totalPaginas ? <Link href={href(pagina + 1)} rel="next">Siguientes →</Link> : <span aria-hidden="true" />}
    </nav>
  );
}
