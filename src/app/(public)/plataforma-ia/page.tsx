import "@/components/home/home.css";
import Image from "next/image";
import type { Metadata } from "next";
import { AppFooterSection } from "@/components/home/app-footer-section";
import { EcosystemSection } from "@/components/home/ecosystem-section";
import { MentorsSection } from "@/components/home/mentors-section-server";
import { SectionBadge } from "@/components/home/section-badge";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Plataforma IA y aula virtual 360",
  description:
    "Descubre el aula virtual y el asistente de inteligencia artificial de Traders Business School.",
};

function HeroPlataforma() {
  return (
    <section aria-labelledby="titulo-plataforma" className="w-full overflow-hidden rounded-b-[20px] bg-[#0d0d0f] text-white">
      <div className="px-5 pb-6 pt-[145px] text-center md:px-6 xl:pb-9 xl:pt-[200px]">
        <SectionBadge>Formación personalizada</SectionBadge>
        <h1 id="titulo-plataforma" className="mx-auto mt-6 font-space text-[clamp(40px,10.8vw,64px)] font-bold leading-[.9] tracking-[-0.04em] md:text-[72px] xl:text-[82px] xl:leading-[72px]">
          Experiencia<br />formativa TBS
        </h1>
        <p className="mx-auto mt-6 max-w-[360px] font-raleway text-[15px] leading-5 text-zinc-400 md:max-w-[524px] md:text-lg md:leading-[22px]">
          Hemos transformado nuestro ecosistema educativo para que vivas una inmersión total hacia la independencia financiera.
        </p>
      </div>
      <Image src="/plataforma-ia/portatil.png" width={1440} height={780} preload sizes="(min-width: 1440px) 1440px, 115vw"
        alt="Aula virtual de Traders Business School en un portátil"
        className="mx-auto mt-8 -ml-[7.5%] block h-auto w-[115%] max-w-none md:mx-auto md:w-full md:max-w-[1440px]" />
    </section>
  );
}

const funcionesAula = [
  { title: "Imágenes interactivas", description: "Marca, dibuja y responde directamente sobre las imágenes para resolver ejercicios y aplicar los conceptos.", imagen: "imagen-interactiva" },
  { title: "Vídeos interactivos", description: "Cada vídeo combina contenido con preguntas y ejercicios para comprobar que estás entendiendo la clase.", imagen: "video-interactivo" },
];

const tarjeta = "rounded-2xl border border-tbs-ink/10 bg-white p-3";
const tituloSeccion = "mt-[18px] font-space text-5xl font-bold leading-[0.98] tracking-[-1px] xl:text-[64px] xl:leading-[64px] xl:tracking-[-1.6px]";
const descripcion = "mt-5 max-w-[640px] font-raleway text-base leading-6 text-zinc-600 md:text-xl md:leading-7";

function AulaVirtualSection() {
  return (
    <section aria-labelledby="aula-virtual" className="bg-[#f4f4f5] px-4 pt-20 text-tbs-ink xl:px-10 xl:pt-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <SectionBadge>Optimización</SectionBadge>
        <h2 id="aula-virtual" className={tituloSeccion}>Aula virtual 360</h2>
        <p className={descripcion}>Encuentra tus clases, actividades, progreso y recursos fácilmente desde un mismo lugar.</p>
        <div className="mt-12 grid gap-2 md:grid-cols-2">
          {funcionesAula.map((item) => (
            <article className={tarjeta} key={item.title}>
              <Image src={`/plataforma-ia/${item.imagen}.png`} width={558} height={320} alt={item.title} className="block h-auto w-full rounded-xl" sizes="(max-width: 767px) 90vw, 558px" />
              <h3 className="mt-4 px-1 font-space text-2xl font-bold leading-6 tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-3 px-1 pb-2 font-raleway text-[15px] leading-[22px] text-zinc-600">{item.description}</p>
            </article>
          ))}
        </div>
        <article className={`${tarjeta} mt-2 flex flex-col items-start justify-between gap-4 p-5 md:flex-row md:items-center`}>
          <div>
            <h3 className="font-space text-2xl font-bold leading-6 tracking-[-0.02em]">Sistema de logros para ver tus avances</h3>
            <p className="mt-3 max-w-[620px] font-raleway text-[15px] leading-[22px] text-zinc-600">Cada actividad completada suma a tu progreso: alcanza nuevas metas y desbloquea niveles a medida que avanzas en tu formación.</p>
          </div>
          <Image src="/plataforma-ia/logros.png" width={347} height={72} alt="Insignias de progreso, actividades, formación, resultados y objetivos" className="h-auto w-[min(100%,363px)] shrink-0" />
        </article>
      </div>
    </section>
  );
}

function AsistenteSection() {
  return (
    <section aria-labelledby="asistente-ia" className="overflow-hidden bg-[#f4f4f5] px-4 pb-20 pt-20 text-tbs-ink xl:px-10 xl:pb-[120px] xl:pt-[100px]">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 md:grid-cols-[1fr_1.2fr] xl:grid-cols-[1fr_610px]">
        <div>
          <SectionBadge>Acompañamiento</SectionBadge>
          <h2 id="asistente-ia" className={tituloSeccion}>Asistente de<br />IA integrado en<br />tu formación</h2>
          <p className={descripcion}>Pregunta lo que necesites y en cualquier momento. Sube tus actividades, tareas, teoría y resuelve todas tus dudas.</p>
        </div>
        <Image src="/plataforma-ia/asistente.png" width={610} height={506} alt="Conversación con el asistente de inversión de inteligencia artificial" className="block h-auto w-full" sizes="(max-width: 767px) 90vw, 610px" />
      </div>
    </section>
  );
}

const fundamentos = [
  {
    title: "Aprende durante el proceso",
    description: "Lo que aprendes no se queda solo en una clase. Lo llevas a aplicación, prácticas y situaciones donde tienes que aplicarlo por ti mismo.",
  },
  {
    title: "Sin límite de tiempo",
    description: "Accede a tu ritmo y siempre que quieras a la formación a través del aula virtual.",
  },
];

const acompanamiento = [
  { title: "Sesiones en directo", subtitle: "Aplicas la teoría", points: ["Analizamos casos en condiciones óptimas", "Aplicamos la metodología en gráficos reales", "Hacemos ejercicios prácticos en directo", "Enseñamos razonamiento aplicado"] },
  { title: "Tutorías individuales", subtitle: "Entrenas tu operativa", points: ["Aclarar conceptos que generan dificultad", "Revisar casos particulares en operativa", "Ganar perspectiva de decisiones aplicadas", "Adaptar operativa a tu perfil y objetivo"] },
  { title: "Revisión de prácticas", subtitle: "Resuelves tus dudas", points: ["Los alumnos presentan sus prácticas", "Corrección en directo con la mejor decisión", "Errores habituales y cómo corregirlos", "Materiales del proceso paso a paso"] },
];

function MetodoPlataformaSection() {
  return (
    <section aria-labelledby="metodo" className="bg-[#0d0d0f] px-4 py-20 text-[#f7f7f7] xl:px-10 xl:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <SectionBadge>El objetivo es construir un método</SectionBadge>
        <h2 id="metodo" className="mt-[18px] max-w-[1000px] font-space text-5xl font-bold leading-[0.98] tracking-[-1px] xl:text-[64px] xl:leading-[64px] xl:tracking-[-1.6px]">Nuestra forma de enseñar<br />marca la diferencia.</h2>
        <div className="mt-12 grid gap-2 md:grid-cols-2">
          {fundamentos.map((item) => <article key={item.title} className="min-h-[210px] rounded-2xl border border-white/10 bg-tbs-ink p-6"><span className="grid size-14 place-items-center rounded-xl bg-tbs-surface"><Image src="/home/learning/icon-practice.svg" width={29} height={29} alt="" className="brightness-0 invert" /></span><h3 className="mt-8 font-space text-2xl font-bold tracking-[-0.02em]">{item.title}</h3><p className="mt-3 max-w-[520px] font-raleway text-[15px] leading-[22px] text-zinc-400">{item.description}</p></article>)}
        </div>
        <div className="mt-2 grid gap-2 md:grid-cols-3">
          {acompanamiento.map((item) => <article key={item.title} className="min-h-[220px] rounded-2xl border border-white/10 bg-tbs-ink p-6"><h3 className="font-space text-2xl font-bold tracking-[-0.02em]">{item.title}</h3><p className="mt-1 font-space text-base font-bold text-tbs-magenta">{item.subtitle}</p><ul className="mt-5 space-y-2">{item.points.map((point) => <li key={point} className="flex gap-2 font-raleway text-sm leading-5 text-zinc-300"><span aria-hidden="true" className="text-tbs-magenta">•</span>{point}</li>)}</ul></article>)}
        </div>
      </div>
    </section>
  );
}

export default function PlataformaIAPage() {
  return (
    <main className="min-w-0 overflow-clip bg-[#0d0d0f] xl:[&_[data-ecosystem-card=tall]]:h-[496px] xl:[&_[data-ecosystem-card=wide]]:h-[160px]">
      <SiteHeader />
      <HeroPlataforma />
      <AulaVirtualSection />
      <AsistenteSection />
      <EcosystemSection variant="platform" />
      <MetodoPlataformaSection />
      <MentorsSection />
      <div className="overflow-hidden rounded-t-[20px] bg-[#0d0d0f]">
        <AppFooterSection showAppPromo={false} />
      </div>
    </main>
  );
}
