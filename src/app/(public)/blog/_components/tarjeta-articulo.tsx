import Image from "next/image";
import Link from "next/link";
import type { ArticuloResumen } from "@/lib/blog";
import styles from "./blog.module.css";

export function TarjetaArticulo({ articulo, destacada = false }: {
  articulo: ArticuloResumen;
  destacada?: boolean;
}) {
  return (
    <article className={destacada ? styles.destacada : styles.tarjeta}>
      <Link href={`/blog/${articulo.slug}`} className={styles.enlace}>
        <div className={styles.imagen} aria-hidden="true">
          {articulo.portada && <Image src={articulo.portada} alt="" fill unoptimized={!articulo.portada.startsWith("/")} sizes="(min-width: 1280px) 580px, (min-width: 768px) 50vw, 100vw" className="object-cover" />}
        </div>
        <div className={styles.textoTarjeta}>
          <h3>{articulo.titulo}</h3>
          {!destacada && <p>{articulo.extracto}</p>}
          <span className={styles.leer} aria-hidden="true">Leer <span>→</span></span>
        </div>
      </Link>
    </article>
  );
}
