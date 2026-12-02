import Image from "next/image";
import { SectionBadge } from "@/components/home/section-badge";
import { SocialProof } from "@/components/home/social-proof";
import { EcosystemSection } from "@/components/home/ecosystem-section";
import { PartnersStrip } from "@/components/home/video-showcase";
import { SiteHeader } from "@/components/layout/site-header";
import { type ClaseGratis } from "./contenido";
import { FormularioRegistro } from "./formulario-registro";

function HeroClase({ clase, cierre = false }: { clase: ClaseGratis; cierre?: boolean }) {
  const Heading = cierre ? "h2" : "h1";
  return (
    <section className={`bg-[#0d0d0f] px-4 pb-[42px] ${cierre ? "pt-20 xl:pt-[120px]" : "pt-[150px] xl:pt-[200px]"} xl:px-10`}>
      <div className="mx-auto max-w-[1200px]">
        <div className="grid items-end gap-8 xl:grid-cols-[580px_520px] xl:justify-between xl:gap-10">
          <div>
            <SectionBadge>Plazas disponibles</SectionBadge>
            <Heading className="mt-[18px] text-balance font-space text-[44px] font-bold leading-none tracking-[-.02em] text-[#f7f7f7] md:text-[62px] xl:text-[72px]">
              {clase.titulo}
            </Heading>
            <div className="mt-[34px] grid grid-cols-2 gap-2 font-raleway text-sm font-bold text-tbs-magenta xl:flex xl:gap-2">
              {[
                ["/products/pack-premium/informacion/online.svg", "Online en directo"],
                ["/products/pack-premium/informacion/calendario.svg", "Este miércoles"],
                ["/products/pack-premium/informacion/plazas.svg", "19:00hs"],
                ["/clases-gratis/cronometro.svg", "1h sesión"],
              ].map(([icono, texto], index) => (
                <span key={texto} className={`flex min-h-12 items-center gap-2 whitespace-nowrap rounded-xl bg-tbs-magenta/10 px-3 xl:order-none xl:gap-1.5 xl:px-2.5 ${["order-1", "order-4", "order-3", "order-2"][index]}`}>
                  <Image src={icono} alt="" width={24} height={24} className="size-6 object-contain [filter:brightness(0)_saturate(100%)_invert(20%)_sepia(99%)_saturate(5239%)_hue-rotate(335deg)_brightness(103%)_contrast(103%)]" />
                  {texto}
                </span>
              ))}
            </div>
            <div className="mt-[34px]"><SocialProof light /></div>
          </div>
          <FormularioRegistro clase={clase} ubicacion={cierre ? "final" : "inicio"} />
        </div>
        <div className="mt-[60px] xl:mt-[120px]"><PartnersStrip light /></div>
      </div>
    </section>
  );
}

function IconoMaterial({ descarga = false }: { descarga?: boolean }) {
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-tbs-magenta text-white" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {descarga ? <><path d="M12 3v12m-6-6 6 6 6-6" /><path d="M3 16v5h18v-5" /></> : <path d="m9 5 10 7-10 7Z" fill="currentColor" stroke="none" />}
      </svg>
    </span>
  );
}

const iconosLeccion = ["/products/acciones/programa/target.svg", "/clases-gratis/lightbulb.svg", "/clases-gratis/wrench.svg"];
const detallesLeccion = [
  "Veremos cómo analizar oportunidades, actuar con criterio y evitar las decisiones impulsivas.",
  "Veremos qué opciones y alternativas existen para hacer trading e invertir sin necesitar mucho capital.",
  "Veremos qué herramientas, conceptos y pasos necesitas para empezar con una base sólida.",
];

function ContenidoClase({ clase }: { clase: ClaseGratis }) {
  const materiales = [
    { titulo: "Vídeo exclusivo", texto: "Cómo seguir la economía sin ser un experto.", imagen: "/clases-gratis/video-exclusivo-figma.png", alt: "Vista previa del vídeo exclusivo", icono: <IconoMaterial />, aspecto: "aspect-[313/308] md:aspect-[548/312]" },
    { titulo: "Presentación descargable", texto: "Documento completo de nuestra clase en directo.", imagen: "/clases-gratis/presentacion-figma.png", alt: "Presentación de la clase de Trading", icono: <IconoMaterial descarga />, aspecto: "aspect-[548/312]" },
  ];

  return (
    <section aria-labelledby="que-veras" className="bg-[#f4f4f5] px-4 py-20 text-tbs-ink xl:px-10 xl:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <SectionBadge>Primer paso para invertir y construir</SectionBadge>
        <h2 id="que-veras" className="mt-[18px] font-space text-5xl font-bold leading-[0.98] tracking-[-1px] xl:text-[64px] xl:leading-[64px] xl:tracking-[-1.6px]">
          ¿Qué verás en la clase?
        </h2>

        <div className="mt-12 grid gap-2 md:grid-cols-3">
          {clase.lecciones.map((leccion, index) => (
            <article key={leccion} className="min-h-[244px] rounded-2xl border border-tbs-ink/10 bg-white p-6">
              <span className="grid size-14 place-items-center rounded-xl bg-[#f4f4f5]">
                <Image src={iconosLeccion[index]} alt="" width={32} height={32} className="size-8 brightness-0" />
              </span>
              <h3 className="mt-10 font-space text-2xl font-bold leading-7 tracking-[-0.02em]">{leccion}</h3>
              <p className="mt-3 max-w-[315px] font-raleway text-[15px] leading-[22px] text-zinc-600">{detallesLeccion[index]}</p>
            </article>
          ))}
        </div>

        <p className="mt-12 font-space text-[28px] font-bold leading-8 tracking-[-0.02em]">Y además, algo exclusivo para los que asistan en directo...</p>
        <div className="mt-6 grid gap-2 md:grid-cols-2">
          {materiales.map((material) => (
            <article key={material.titulo} className="overflow-hidden rounded-2xl border border-tbs-ink/10 bg-white p-4">
              <Image src={material.imagen} alt={material.alt} width={835} height={476} sizes="(min-width: 1280px) 548px, (min-width: 768px) 45vw, 100vw" className={`w-full rounded-xl object-cover ${material.aspecto}`} />
              <div className="mt-5">
                <h3 className="flex items-center gap-3 font-space text-2xl font-bold leading-7 tracking-[-0.02em]">{material.icono}{material.titulo}</h3>
                <p className="mt-3 font-raleway text-[15px] leading-[22px] text-zinc-600">{material.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function IconoProfesor({ src }: { src: string }) {
  return <Image src={src} alt="" width={24} height={24} className="size-6 shrink-0 brightness-0 invert" />;
}

export function ProfesorMiguel() {
  return (
    <section aria-labelledby="profesor" className="bg-[#0d0d0f] px-4 py-20 xl:px-10 xl:py-[120px]">
      <div className="mx-auto grid max-w-[1200px] gap-6 overflow-hidden rounded-2xl border border-white/10 bg-tbs-ink p-4 md:grid-cols-2 xl:p-6">
        <div className="relative order-2 aspect-[558/446] overflow-hidden rounded-xl md:order-1 md:aspect-auto md:min-h-[446px]">
          <Image src="/clases-gratis/miguel-figma.png" alt="Miguel Hernández" fill sizes="(min-width: 1280px) 558px, (min-width: 768px) 45vw, 100vw" className="object-cover object-top" />
        </div>
        <div className="order-1 flex flex-col justify-center text-white md:order-2">
          <SectionBadge className="self-start">El profesor que hay detrás</SectionBadge>
          <h2 id="profesor" className="mt-4 font-space text-[38px] font-bold leading-none tracking-[-1px] text-[#f7f7f7] md:text-[48px]">Miguel Hernández</h2>
          <p className="mt-2 font-space text-2xl font-bold leading-6">Co-Fundador y Mentor</p>
          <p className="mt-1 font-raleway text-lg leading-5 text-zinc-400">+12 años invirtiendo en activo.</p>
          <h3 className="mt-6 font-space text-base font-bold leading-5">Activos en los que invierte</h3>
          <div className="mt-3 grid gap-2 font-raleway text-sm md:grid-cols-3">
            {[
              ["/products/acciones/programa/trending-up.svg", "Criptomonedas, acciones y derivados"],
              ["/products/acciones/programa/chart-no-axes-column.svg", "Fondos indexados, ETFs y dividendos"],
              ["/products/pack-premium/programa/shield.svg", "Derivados para conservar y crecer capital"],
            ].map(([icono, texto]) => <div key={texto} className="flex gap-2 rounded-xl bg-tbs-surface p-3 md:min-h-[100px] md:flex-col"><IconoProfesor src={icono} /><p className="leading-[14px]">{texto}</p></div>)}
          </div>
          <h3 className="mt-6 font-space text-base font-bold leading-5">Titulaciones</h3>
          <div className="mt-3 grid gap-2 font-raleway text-xs md:grid-cols-3">
            {[
              ["/products/acciones/programa/graduation-cap.svg", "Grado en Economía – Univ. Sevilla"],
              ["/clases-gratis/award.svg", "Máster Finanzas y Banca – UPO"],
              ["/products/finanzas-personales/programa/cpu.svg", "Máster Blockchain y Fintech – IEB"],
              ["/products/trading-algoritmico/programa/book-open.svg", "Doctorando en Economía"],
              ["/products/acciones/programa/circle-check.svg", "Acreditación CNMV"],
            ].map(([icono, titulo]) => <p key={titulo} className="flex min-h-10 items-center gap-3 rounded-xl bg-tbs-surface px-2 py-1 leading-3"><IconoProfesor src={icono} />{titulo}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingClase({ clase }: { clase: ClaseGratis }) {
  return (
    <div className="min-h-screen bg-[#0d0d0f]">
      <SiteHeader />
      <main>
        <HeroClase clase={clase} />
        <ContenidoClase clase={clase} />
        <ProfesorMiguel />
        <EcosystemSection />
        <HeroClase clase={clase} cierre />
      </main>
    </div>
  );
}
