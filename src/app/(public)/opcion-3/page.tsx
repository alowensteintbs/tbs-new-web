import "@/components/home/home.css";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { AppFooterSection } from "@/components/home/app-footer-section";
import { FreeCoursesSection } from "@/components/home/free-courses-section";
import { MentorsSection } from "@/components/home/mentors-section-server";
import {
  Catalogo,
  HeroSangre,
  Opiniones,
  Plataforma,
  PreguntasYOrientacion,
  Respaldo,
  SeccionObjetivo,
  Socios,
} from "@/components/home/rediseno/secciones";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = { title: "Home · opción 3", robots: { index: false, follow: false } };

const tonos = { "--tbs-oscuro": "#0d0d0f" } as CSSProperties;

/* Propuesta 3 (oscura, inspirada en ThePower): foto a sangre, banda de logos,
   y el mismo recorrido que la opción 2 sobre fondo oscuro. */
export default function HomeOpcion3() {
  return (
    <main style={tonos} className="min-w-0 overflow-clip bg-[#0d0d0f]">
      <SiteHeader />
      <HeroSangre />
      <Socios oscuro />
      <SeccionObjetivo oscuro />
      <Catalogo oscuro />
      <Plataforma />
      <Opiniones oscuro />
      <MentorsSection />
      <FreeCoursesSection className="!h-auto pb-20 xl:!pt-[120px] xl:pb-[120px]" />
      <Respaldo oscuro />
      <PreguntasYOrientacion oscuro />
      <div className="tbs-grid-dark border-t border-white/10">
        <AppFooterSection />
      </div>
    </main>
  );
}
