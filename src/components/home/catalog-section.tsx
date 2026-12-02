import Link from "next/link";
import { productLandingPath } from "@/lib/product-landings";
import { SectionBadge } from "./section-badge";

type Curso = { area: string; nombre: string; descripcion: string; slug: string };

/* Descripciones tomadas de la ficha de cada producto. */
const cursos: Curso[] = [
  {
    area: "Trading",
    nombre: "Trading avanzado",
    descripcion: "Un método práctico, con tutorías, operativa en directo y acompañamiento de profesionales en activo.",
    slug: "trading",
  },
  {
    area: "Trading",
    nombre: "Trading algorítmico con IA",
    descripcion: "Trading, inteligencia artificial y automatización para diseñar, probar y supervisar tus propios sistemas.",
    slug: "trading-algoritmico",
  },
  {
    area: "Acciones",
    nombre: "Acciones avanzado",
    descripcion: "Aprende a analizar empresas, valorar acciones y construir una cartera con método.",
    slug: "acciones",
  },
  {
    area: "Criptomonedas",
    nombre: "Criptomonedas avanzado",
    descripcion: "Blockchain, exchanges, wallets, estrategias, análisis y gestión del riesgo.",
    slug: "cripto",
  },
  {
    area: "Inversión y finanzas",
    nombre: "Inversor Inteligente",
    descripcion: "Analiza alternativas, construye una cartera y crea un plan de inversión adaptado a tus objetivos.",
    slug: "inversor-inteligente",
  },
  {
    area: "Inversión y finanzas",
    nombre: "Finanzas personales",
    descripcion: "Ordena tus finanzas, crea un presupuesto sostenible y aprende a ahorrar e invertir con un plan.",
    slug: "finanzas-personales",
  },
];

const certificaciones = [
  { sigla: "EFA", nombre: "European Financial Advisor", slug: "efa" },
  { sigla: "EIP", nombre: "European Investment Practitioner", slug: "eip" },
  { sigla: "EIA", nombre: "European Investment Assistant", slug: "eia" },
];

const foco = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tbs-magenta";

export function CatalogSection() {
  return (
    <section id="cursos" className="scroll-mt-24 bg-[#f4f4f5] px-4 py-20 text-tbs-ink xl:px-10 xl:py-[120px]">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <SectionBadge>Nuestros cursos</SectionBadge>
            <h2 className="mt-[18px] font-space text-5xl font-bold leading-[0.98] tracking-[-1px] xl:text-[64px] xl:leading-[64px] xl:tracking-[-1.6px]">
              Elige tu formación.
            </h2>
          </div>
          <Link
            href="/products"
            className={`w-fit font-space text-base font-bold underline decoration-tbs-magenta decoration-2 underline-offset-[6px] hover:text-tbs-magenta ${foco}`}
          >
            Ver todos los cursos
          </Link>
        </div>

        <Link
          href={productLandingPath("pack-premium")}
          className={`group mt-12 flex flex-col gap-6 rounded-2xl bg-tbs-black p-6 text-[#f7f7f7] xl:flex-row xl:items-center xl:justify-between xl:p-8 ${foco}`}
        >
          <div className="max-w-[680px]">
            <p className="font-raleway text-sm text-[#a1a1aa]">Pack · Trading, Criptomonedas, Acciones y Trading con IA</p>
            <h3 className="mt-1 font-space text-[28px] font-bold leading-8 tracking-[-0.02em] xl:text-[34px] xl:leading-10">
              Pack de Inversión Premium
            </h3>
            <p className="mt-2 font-raleway text-base leading-6 text-[#d4d4d8]">
              Cuatro formas de invertir en una formación completa, con acompañamiento, tutorías y certificación
              universitaria.
            </p>
          </div>
          <span className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-tbs-magenta px-7 font-raleway text-base font-bold text-white transition-colors group-hover:bg-tbs-magenta-600">
            Ver el pack
          </span>
        </Link>

        <div className="mt-2 grid gap-2 md:grid-cols-2 xl:grid-cols-3">
          {cursos.map((curso) => (
            <Link
              key={curso.slug}
              href={productLandingPath(curso.slug)}
              className={`group flex min-h-[210px] flex-col rounded-2xl border border-tbs-ink/10 bg-white p-6 transition-colors hover:border-tbs-ink ${foco}`}
            >
              <span className="font-raleway text-sm text-[#71717a]">{curso.area}</span>
              <h3 className="mt-1 font-space text-2xl font-bold leading-7 tracking-[-0.02em]">{curso.nombre}</h3>
              <p className="mt-3 font-raleway text-[15px] leading-[22px] text-[#52525b]">{curso.descripcion}</p>
              <span className="mt-auto flex items-center justify-between pt-6 font-space text-sm font-bold">
                Ver curso
                <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-2 rounded-2xl border border-tbs-ink/10 bg-white p-6">
          <div className="flex flex-col gap-1 xl:flex-row xl:items-baseline xl:gap-4">
            <h3 className="font-space text-2xl font-bold tracking-[-0.02em]">Certificaciones EFPA</h3>
            <p className="font-raleway text-[15px] text-[#52525b]">Preparación para las certificaciones EFA, EIP y EIA.</p>
          </div>
          <ul className="mt-5 grid gap-2 md:grid-cols-3">
            {certificaciones.map((certificacion) => (
              <li key={certificacion.slug}>
                <Link
                  href={productLandingPath(certificacion.slug)}
                  className={`group flex min-h-[68px] items-center justify-between gap-4 rounded-xl bg-[#f4f4f5] px-5 py-3 transition-colors hover:bg-tbs-ink hover:text-white ${foco}`}
                >
                  <span>
                    <strong className="block font-space text-lg font-bold">{certificacion.sigla}</strong>
                    <span className="font-raleway text-sm opacity-70">{certificacion.nombre}</span>
                  </span>
                  <span aria-hidden="true" className="text-lg">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
