import "@/components/home/home.css";
import type { Metadata } from "next";
import Image from "next/image";
import { LlamadaSection } from "@/app/(public)/products/pack-premium/_components/inscripcion-section";
import { AppFooterSection } from "@/components/home/app-footer-section";
import { FreeCoursesSection } from "@/components/home/free-courses-section";
import { SectionBadge } from "@/components/home/section-badge";
import { PartnersStrip } from "@/components/home/video-showcase";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Guías gratis de inversión y finanzas",
  description:
    "Descarga gratis guías prácticas para empezar a invertir, entender los mercados y mejorar tus finanzas.",
};

const beneficios = [
  ["Dar tus primeros", "en el mundo de la inversión."],
  ["Entender las bases", "para empezar a mover tu dinero."],
  ["Ganar conocimiento", "que puedas aplicar."],
  ["Construir un futuro", "financiero mucho más estable."],
] as const;

const guias = Array.from({ length: 6 }, (_, indice) => ({
  id: indice,
  tema: "Tema del documento",
  titulo: "Guía de Productividad",
  descripcion:
    "Aprende a gestionar tu tiempo, evitar distracciones y optimizar tus hábitos diarios de inversión.",
}));

function IlustracionGuias() {
  return (
    <div className="relative mx-auto h-[240px] w-[211px] xl:mx-0 xl:h-[271px] xl:w-[238px]" aria-hidden="true">
      <Image
        src="/guias-gratis/carpeta-recursos.png"
        alt=""
        width={520}
        height={592}
        className="h-full w-full object-contain"
        preload
      />
    </div>
  );
}

function HeroGuias() {
  return (
    <section aria-labelledby="titulo-guias" className="bg-[#0d0d0f] px-4 pb-20 pt-[150px] xl:px-10 xl:pb-[60px] xl:pt-[180px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid items-center gap-5 xl:grid-cols-[820px_238px] xl:gap-[42px]">
          <div>
            <SectionBadge>Guías gratuitas</SectionBadge>
            <h1 id="titulo-guias" className="mt-[18px] max-w-[820px] font-space text-[50px] font-bold leading-[.9] tracking-[-0.04em] text-[#f7f7f7] md:text-[72px] xl:text-[100px] xl:leading-[90px]">
              Descargar<br /><span className="whitespace-nowrap">recursos <em className="font-playfair font-normal italic">gratuitos</em></span>
            </h1>
            <p className="mt-8 font-space text-lg leading-none text-zinc-400 xl:text-[26px]">
              Este sitio está pensado para que puedas:
            </p>
          </div>
          <div className="xl:-translate-y-10"><IlustracionGuias /></div>
        </div>

        <div className="mt-8 grid gap-2 md:grid-cols-2 xl:grid-cols-4">
          {beneficios.map(([titulo, descripcion]) => (
            <article key={titulo} className="relative min-h-[140px] rounded-2xl border border-white/10 bg-tbs-ink p-4 text-white">
              <span className="absolute right-4 top-3 font-space text-[26px] leading-none text-tbs-magenta" aria-hidden="true">↗</span>
              <div className="absolute inset-x-4 bottom-4">
                <h2 className="font-space text-[26px] font-bold leading-8 tracking-[-.02em]">{titulo}</h2>
                <p className="font-raleway text-sm leading-[18px] text-zinc-400">{descripcion}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-[60px]"><PartnersStrip light /></div>
      </div>
    </section>
  );
}

function IconoDescarga() {
  return (
    <span className="relative block size-3" aria-hidden="true">
      <span className="absolute left-[5px] top-0 h-[7px] w-0.5 rounded-full bg-current" />
      <span className="absolute left-[3px] top-[4px] size-[5px] rotate-45 border-b-2 border-r-2 border-current" />
      <span className="absolute inset-x-px bottom-0 h-[3px] rounded-b-sm border-b-2 border-l-2 border-r-2 border-current" />
    </span>
  );
}

function TarjetaGuia({ guia }: { guia: (typeof guias)[number] }) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-tbs-ink/10 bg-[#f4f4f5] p-4 text-tbs-ink">
      <div className="relative h-[280px] shrink-0 overflow-hidden rounded-xl bg-zinc-200">
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 font-space text-[10px] font-bold uppercase tracking-[0.08em] text-tbs-ink">
          {guia.tema}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3 font-space text-[11px] font-bold uppercase tracking-[0.04em]">
          <span className="inline-flex h-[22px] items-center rounded-full border border-tbs-magenta bg-tbs-magenta/10 px-[10px] text-tbs-magenta">Gratis</span>
          <span className="text-zinc-600">PDF · 2.4 MB</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <h3 className="font-space text-[22px] font-bold leading-6 tracking-[-0.02em]">{guia.titulo}</h3>
          <p className="font-raleway text-sm leading-5 text-zinc-600">{guia.descripcion}</p>
        </div>
      </div>
      <button type="button" className="mt-3 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-tbs-magenta font-raleway text-base font-bold text-white transition-colors hover:bg-tbs-magenta-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tbs-magenta">
        <IconoDescarga /> Descargar
      </button>
    </article>
  );
}

function CatalogoGuias() {
  return (
    <section aria-labelledby="descarga-documentos" className="relative z-10 rounded-[20px] bg-white px-4 py-20 text-tbs-ink xl:px-10 xl:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <h2 id="descarga-documentos" className="font-space text-5xl font-bold leading-[0.98] tracking-[-1px] xl:text-[64px] xl:leading-[64px] xl:tracking-[-1.6px]">
          Descarga<br />tus documentos
        </h2>
        <div className="mt-12 grid gap-2 md:grid-cols-2 xl:grid-cols-3">
          {guias.map((guia) => <TarjetaGuia key={guia.id} guia={guia} />)}
        </div>
      </div>
    </section>
  );
}

export default function GuiasGratisPage() {
  const fechaInicial = new Date().toLocaleDateString("en-CA", {
    timeZone: "Europe/Madrid",
  });

  return (
    <div className="min-h-screen overflow-clip bg-[#0d0d0f] font-raleway text-white">
      <SiteHeader />
      <main>
        <HeroGuias />
        <CatalogoGuias />
        <FreeCoursesSection light className="!h-auto bg-[#f4f4f5] pb-20 xl:!pt-[120px] xl:pb-[120px]" showIntro={false} />
        <LlamadaSection landingSlug="guias-gratis" fechaInicial={fechaInicial} producto="Guías gratuitas" ocultarDatosContacto />
      </main>
      <AppFooterSection showAppPromo={false} />
    </div>
  );
}
