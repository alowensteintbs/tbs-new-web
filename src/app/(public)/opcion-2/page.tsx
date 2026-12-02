import "@/components/home/home.css";
import type { Metadata } from "next";
import { AppFooterSection } from "@/components/home/app-footer-section";
import { FreeCoursesSection } from "@/components/home/free-courses-section";
import { MentorsSection } from "@/components/home/mentors-section-server";
import {
  Catalogo,
  HeroFoto,
  Opiniones,
  Plataforma,
  PreguntasYOrientacion,
  Respaldo,
  SeccionObjetivo,
  Socios,
} from "@/components/home/rediseno/secciones";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = { title: "Home · opción 2", robots: { index: false, follow: false } };

/* Propuesta 2 (clara, inspirada en Founderz): hero con foto y cifras, buscador
   por objetivo, catálogo con fotos, respaldo, plataforma, opiniones y FAQ. */
export default function HomeOpcion2() {
  return (
    <main className="min-w-0 overflow-clip bg-white">
      <SiteHeader />
      <HeroFoto />
      <Socios />
      <SeccionObjetivo />
      <Catalogo />
      <Respaldo />
      <Plataforma />
      <Opiniones />
      <MentorsSection />
      <FreeCoursesSection light className="!h-auto bg-[#f4f4f5] pb-20 xl:!pt-[120px] xl:pb-[120px]" />
      <PreguntasYOrientacion />
      <div className="tbs-grid-dark overflow-hidden rounded-t-[32px]">
        <AppFooterSection />
      </div>
    </main>
  );
}
