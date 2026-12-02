import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { RotatingWord } from "../rotating-word";
import { PartnersStrip } from "../video-showcase";
import { YoutubeVideoEmbed } from "../youtube-video-embed";
import { Buscador } from "./buscador";
import { certificaciones, cifras, cursos, metodo, opiniones, pack, preguntas } from "./datos";

/* Piezas de las propuestas de rediseño de la home. Inspiración: Founderz
   (hero con foto y cifras, buscador por objetivo, catálogo con fotos,
   respaldo, plataforma, FAQ + orientación) y ThePower (hero a sangre,
   banda de cifras, bloques oscuros). Colores y tipografías de TBS. */

const foco = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tbs-magenta";
const contenedor = "mx-auto w-full max-w-[1240px]";
const seccion = "px-4 py-20 xl:px-10 xl:py-[120px]";

type Tono = { oscuro?: boolean };

export function Encabezado({
  antetitulo,
  titulo,
  texto,
  oscuro = false,
  centrado = false,
  accion,
}: {
  antetitulo: string;
  titulo: ReactNode;
  texto?: string;
  oscuro?: boolean;
  centrado?: boolean;
  accion?: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between", centrado && "items-center text-center xl:flex-col xl:items-center")}>
      <div className={cn("max-w-[720px]", centrado && "flex flex-col items-center")}>
        <span className={cn("inline-flex h-7 items-center rounded-full border px-3 font-raleway text-[13px] font-semibold", oscuro ? "border-white/15 text-white/80" : "border-tbs-ink/10 text-[#52525b]")}>
          {antetitulo}
        </span>
        <h2 className={cn("mt-5 font-space text-[38px] font-bold leading-[1.02] tracking-[-0.035em] xl:text-[56px]", oscuro ? "text-white" : "text-tbs-ink")}>
          {titulo}
        </h2>
        {texto && <p className={cn("mt-4 max-w-[600px] font-raleway text-lg leading-7", oscuro ? "text-white/70" : "text-[#52525b]")}>{texto}</p>}
      </div>
      {accion}
    </div>
  );
}

function Estrellas({ size = 18 }: { size?: number }) {
  return (
    <span className="flex gap-px" role="img" aria-label="Valoración en Trustpilot">
      {[0, 1, 2, 3, 4].map((estrella) => (
        <span
          key={estrella}
          aria-hidden="true"
          style={{ width: size, height: size, fontSize: size * 0.68 }}
          className={cn("grid place-items-center leading-none text-white", estrella === 4 ? "bg-[linear-gradient(90deg,#00b67a_40%,#d4d4d8_40%)]" : "bg-[#00b67a]")}
        >
          ★
        </span>
      ))}
    </span>
  );
}

function BotonPrincipal({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("inline-flex h-14 items-center justify-center rounded-full bg-tbs-magenta px-8 font-raleway text-[17px] font-bold text-white transition-colors hover:bg-tbs-magenta-600", foco, className)}>
      {children}
    </Link>
  );
}

function BotonSecundario({ href, children, oscuro = false }: { href: string; children: ReactNode; oscuro?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-14 items-center justify-center rounded-full border px-8 font-raleway text-[17px] font-bold transition-colors",
        oscuro ? "border-white/30 text-white hover:bg-white hover:text-tbs-ink" : "border-tbs-ink/15 text-tbs-ink hover:border-tbs-ink",
        foco,
      )}
    >
      {children}
    </Link>
  );
}

function Cifras({ oscuro = false, className }: Tono & { className?: string }) {
  return (
    <dl className={cn("grid grid-cols-3 gap-4", className)}>
      {cifras.map(({ valor, texto }) => (
        <div key={texto}>
          <dt className="sr-only">{texto}</dt>
          <dd className={cn("font-space text-[30px] font-bold leading-none tracking-[-0.04em] xl:text-[40px]", oscuro ? "text-white" : "text-tbs-ink")}>{valor}</dd>
          <dd className={cn("mt-2 font-raleway text-sm", oscuro ? "text-white/65" : "text-[#71717a]")}>{texto}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- Hero opción 2: claro, con foto y tarjetas flotantes (Founderz) ---------- */

export function HeroFoto() {
  return (
    <section className="px-4 pb-16 pt-[120px] xl:px-10 xl:pb-24 xl:pt-[160px]">
      <div className={cn(contenedor, "grid items-center gap-14 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:gap-16")}>
        <div>
          <span className="inline-flex h-8 items-center gap-2 rounded-full border border-tbs-ink/10 px-3.5 font-raleway text-[13px] font-semibold text-[#3f3f46]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-tbs-magenta" />
            Escuela de inversión más elegida de España
          </span>
          <h1 className="mt-7 font-space text-[56px] font-bold leading-[0.95] tracking-[-0.045em] text-tbs-ink xl:text-[84px]">
            Invertir para construir
            <span className="block min-h-[1em] font-playfair font-normal italic tracking-[-0.04em] text-tbs-magenta">
              <RotatingWord />
            </span>
          </h1>
          <p className="mt-7 max-w-[520px] font-raleway text-lg leading-8 text-[#52525b] xl:text-xl">
            Aprende trading, acciones, criptomonedas e inversión con profesores que invierten en activo. Con clases en directo, tutorías y un método práctico.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <BotonPrincipal href="#objetivo">Quiero aprender a invertir</BotonPrincipal>
            <BotonSecundario href="#cursos">Ver los cursos</BotonSecundario>
          </div>
          <Cifras className="mt-14 max-w-[560px] border-t border-tbs-ink/10 pt-7" />
        </div>

        <div className="relative mx-auto w-full max-w-[540px] xl:mr-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#e4e4e7]">
            <Image src="/home/mentors/sergio.png" alt="Sergio Gaitán, profesor de Traders Business School" fill priority sizes="(min-width: 1280px) 540px, 100vw" className="object-cover object-[50%_20%]" />
          </div>
          <div className="absolute -left-4 bottom-8 w-[290px] rounded-2xl bg-white p-4 shadow-[0_2px_4px_rgb(0_0_0/0.04),0_12px_32px_rgb(0_0_0/0.12)] xl:-left-14">
            <Estrellas size={16} />
            <p className="mt-3 font-space text-[15px] font-bold leading-5 text-tbs-ink">“Excelente tutor”</p>
            <p className="mt-1 font-raleway text-[13px] leading-5 text-[#52525b]">…con tutores como Sergio Gaitán, estás en el camino correcto, seguro.</p>
            <p className="mt-2 font-raleway text-xs text-[#71717a]">Tamara · Trustpilot</p>
          </div>
          <div className="absolute -right-3 top-8 flex items-center gap-2 rounded-full bg-tbs-ink px-4 py-2.5 font-raleway text-[13px] font-semibold text-white shadow-lg xl:-right-6">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-tbs-magenta opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-tbs-magenta" />
            </span>
            Operativa en directo
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Hero opción 3: foto a sangre (ThePower) ---------- */

export function HeroSangre() {
  return (
    <section className="relative isolate flex min-h-[760px] items-end overflow-hidden px-4 pb-16 pt-[160px] xl:min-h-[860px] xl:px-10 xl:pb-20">
      <Image src="/products/pack-premium/presentacion.png" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[62%_30%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(13_13_15/0.92)_0%,rgb(13_13_15/0.7)_45%,rgb(13_13_15/0.1)_100%),linear-gradient(0deg,rgb(13_13_15/0.9)_0%,transparent_45%)]" />
      <div className={contenedor}>
        <span className="inline-flex h-8 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 font-raleway text-[13px] font-semibold text-white/85 backdrop-blur">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-tbs-magenta" />
          Escuela de inversión más elegida de España
        </span>
        <h1 className="mt-7 max-w-[820px] font-space text-[56px] font-bold leading-[0.95] tracking-[-0.045em] text-white xl:text-[96px]">
          Invertir para construir{" "}
          <span className="font-playfair font-normal italic tracking-[-0.04em] text-tbs-magenta">
            <RotatingWord />
          </span>
        </h1>
        <p className="mt-7 max-w-[520px] font-raleway text-lg leading-8 text-white/75 xl:text-xl">
          Aprende con profesores que invierten en activo. Clases en directo, tutorías y un método práctico.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <BotonPrincipal href="#objetivo">Quiero aprender a invertir</BotonPrincipal>
          <BotonSecundario href="#cursos" oscuro>Ver los cursos</BotonSecundario>
        </div>
        <Cifras oscuro className="mt-16 max-w-[720px] border-t border-white/15 pt-7" />
      </div>
    </section>
  );
}

export function Socios({ oscuro = false }: Tono) {
  return (
    <section className={cn("px-4 py-10 xl:px-10", oscuro ? "border-y border-white/10" : "")}>
      <div className={cn(contenedor, "flex flex-col gap-5 xl:flex-row xl:items-center xl:gap-10")}>
        <p className={cn("shrink-0 font-raleway text-sm font-semibold", oscuro ? "text-white/60" : "text-[#71717a]")}>Colaboramos con</p>
        <div className="min-w-0 flex-1 opacity-80 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <PartnersStrip light={oscuro} />
        </div>
      </div>
    </section>
  );
}

export function SeccionObjetivo({ oscuro = false }: Tono) {
  return (
    <section id="objetivo" className={cn(seccion, "scroll-mt-24")}>
      <div className={contenedor}>
        <Encabezado
          oscuro={oscuro}
          antetitulo="Encuentra tu formación"
          titulo="¿Qué quieres conseguir?"
          texto="Elige tu objetivo y te decimos por dónde empezar."
        />
        <div className="mt-12">
          <Buscador oscuro={oscuro} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Catálogo con fotos ---------- */

function TarjetaCurso({ curso }: { curso: (typeof cursos)[number] }) {
  return (
    <Link href={curso.href} className={cn("group relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[24px] bg-tbs-ink p-6 text-white", foco)}>
      <Image src={curso.foto} alt="" fill sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className="-z-20 object-cover object-[50%_22%] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_30%,rgb(13_13_15/0.92)_78%)]" />
      <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 font-raleway text-[13px] font-semibold backdrop-blur-md">{curso.area}</span>
      <h3 className="font-space text-[26px] font-bold leading-[1.1] tracking-[-0.02em]">{curso.nombre}</h3>
      <p className="mt-2 line-clamp-2 font-raleway text-[15px] leading-[22px] text-white/75">{curso.descripcion}</p>
      <span className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 font-raleway text-[15px] font-bold">
        Ver curso
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-white text-tbs-ink transition-colors group-hover:bg-tbs-magenta group-hover:text-white">→</span>
      </span>
    </Link>
  );
}

export function Catalogo({ oscuro = false }: Tono) {
  const subtitulo = cn("font-space text-2xl font-bold tracking-[-0.02em]", oscuro ? "text-white" : "text-tbs-ink");
  return (
    <section id="cursos" className={cn(seccion, "scroll-mt-24", oscuro ? "" : "bg-[#f4f4f5]")}>
      <div className={contenedor}>
        <Encabezado
          oscuro={oscuro}
          antetitulo="Catálogo"
          titulo={<>Cursos, pack y <span className="font-playfair font-normal italic">certificaciones.</span></>}
          texto="Formaciones online con clases en directo, tutorías y profesores que invierten en activo."
          accion={
            <Link href="/products" className={cn("w-fit font-raleway text-[15px] font-bold underline decoration-tbs-magenta decoration-2 underline-offset-[6px]", oscuro ? "text-white" : "text-tbs-ink", foco)}>
              Ver todo el catálogo
            </Link>
          }
        />

        <Link href={pack.href} className={cn("group mt-12 grid overflow-hidden rounded-[28px] bg-tbs-ink text-white md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]", foco)}>
          <div className="flex flex-col p-7 xl:p-12">
            <span className="w-fit rounded-full bg-tbs-magenta px-3 py-1 font-raleway text-[13px] font-bold">El más elegido</span>
            <h3 className="mt-6 font-space text-[36px] font-bold leading-[1.02] tracking-[-0.035em] xl:text-[52px]">{pack.nombre}</h3>
            <p className="mt-4 max-w-[480px] font-raleway text-[17px] leading-7 text-white/75">{pack.descripcion}</p>
            <ul className="mt-6 flex flex-wrap gap-2 font-raleway text-[13px] font-semibold">
              {["Trading", "Criptomonedas", "Acciones", "Trading con IA"].map((area) => (
                <li key={area} className="rounded-full border border-white/20 px-3 py-1.5">{area}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-6 pt-10">
              <span className="inline-flex h-12 items-center rounded-full bg-white px-6 font-raleway text-[15px] font-bold text-tbs-ink transition-colors group-hover:bg-tbs-magenta group-hover:text-white">Ver el pack</span>
              <span className="flex items-center gap-3 font-raleway text-[13px] text-white/70">
                Certificación universitaria
                <Image src="/home/ecosystem/utamed.svg" alt="UTAMED" width={88} height={20} className="brightness-0 invert" />
              </span>
            </div>
          </div>
          <div className="relative min-h-[320px]">
            <Image src={pack.foto} alt="" fill sizes="(min-width: 1280px) 560px, 100vw" className="object-cover object-[50%_25%] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
          </div>
        </Link>

        <h3 className={cn(subtitulo, "mt-16")}>Cursos avanzados</h3>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {cursos.map((curso) => (
            <TarjetaCurso key={curso.slug} curso={curso} />
          ))}
        </div>

        <h3 className={cn(subtitulo, "mt-16")}>Certificaciones EFPA</h3>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {certificaciones.map((c) => (
            <li key={c.sigla}>
              <Link
                href={c.href}
                className={cn(
                  "group flex items-center justify-between gap-4 rounded-[20px] border p-6 transition-colors",
                  oscuro ? "border-white/10 bg-white/[0.04] text-white hover:bg-white/10" : "border-tbs-ink/10 bg-white text-tbs-ink hover:border-tbs-ink",
                  foco,
                )}
              >
                <span>
                  <strong className="block font-space text-[28px] font-bold leading-none tracking-[-0.03em]">{c.sigla}</strong>
                  <span className={cn("mt-2 block font-raleway text-sm", oscuro ? "text-white/65" : "text-[#71717a]")}>{c.nombre}</span>
                </span>
                <span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Respaldo ---------- */

export function Respaldo({ oscuro = false }: Tono) {
  const tarjeta = cn("rounded-[24px] p-7 xl:p-9", oscuro ? "bg-white/[0.05]" : "bg-[#f4f4f5]");
  const texto = cn("font-raleway text-[15px] leading-6", oscuro ? "text-white/70" : "text-[#52525b]");
  const titulo = cn("font-space text-xl font-bold tracking-[-0.02em]", oscuro ? "text-white" : "text-tbs-ink");
  const logo = oscuro ? "brightness-0 invert" : "";

  return (
    <section className={seccion}>
      <div className={contenedor}>
        <Encabezado oscuro={oscuro} antetitulo="Por qué TBS" titulo="Lo que nos respalda." />
        <div className="mt-12 grid gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="grid gap-3">
            <div className={tarjeta}>
              <Image src="/home/ecosystem/utamed.svg" alt="UTAMED" width={120} height={28} className={logo} />
              <h3 className={cn(titulo, "mt-6")}>Certificación universitaria</h3>
              <p className={cn(texto, "mt-2")}>Algunas formaciones cuentan con el respaldo universitario de UTAMED.</p>
            </div>
            <div className={tarjeta}>
              <h3 className={titulo}>Preparación oficial EFPA</h3>
              <p className={cn(texto, "mt-2")}>Preparamos las certificaciones EFA, EIP y EIA con mentores especializados.</p>
            </div>
            <div className={tarjeta}>
              <h3 className={titulo}>Colaboradores del sector</h3>
              <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-4">
                {["renta4", "tradingview", "taxdown", "zumitow"].map((marca) => (
                  <Image key={marca} src={`/home/ecosystem/${marca}.svg`} alt={marca} width={110} height={24} className={cn("h-6 w-auto", logo)} />
                ))}
              </div>
            </div>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-[24px] bg-black xl:min-h-0">
            <YoutubeVideoEmbed poster="https://i.ytimg.com/vi/4nfPF4XUc7M/sddefault.jpg" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Plataforma ---------- */

export function Plataforma() {
  return (
    <section className="px-2 xl:px-4">
      <div className="rounded-[32px] bg-tbs-ink px-4 py-20 text-white xl:px-10 xl:py-[120px]">
        <div className={contenedor}>
          <Encabezado
            oscuro
            antetitulo="Cómo aprendes"
            titulo={<>De la teoría <span className="font-playfair font-normal italic">a tu cartera.</span></>}
            texto="Aprendes con un método práctico y con profesionales que te acompañan durante toda la formación."
          />
          <div className="mt-14 grid items-center gap-12 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <ul className="grid gap-3 sm:grid-cols-2">
              {metodo.map((m) => (
                <li key={m.titulo} className="rounded-[20px] bg-white/[0.06] p-6">
                  <span className="grid size-11 place-items-center rounded-full bg-white/10">
                    <Image src={m.icono} alt="" width={22} height={22} />
                  </span>
                  <h3 className="mt-5 font-space text-lg font-bold">{m.titulo}</h3>
                  <p className="mt-1.5 font-raleway text-[15px] leading-6 text-white/65">{m.texto}</p>
                </li>
              ))}
            </ul>
            <div className="relative">
              <Image src="/plataforma-ia/portatil.png" alt="Aula virtual de Traders Business School" width={1440} height={780} className="h-auto w-full" />
              <Image src="/plataforma-ia/asistente.png" alt="Asistente de inversión con IA" width={1294} height={1105} className="absolute -bottom-10 right-0 h-auto w-[44%] rounded-2xl shadow-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Opiniones ---------- */

export function Opiniones({ oscuro = false }: Tono) {
  return (
    <section className={seccion}>
      <div className={contenedor}>
        <Encabezado
          oscuro={oscuro}
          antetitulo="Opiniones"
          titulo="Lo que dicen los alumnos."
          accion={
            <div className={cn("flex items-center gap-3 font-raleway text-sm font-semibold", oscuro ? "text-white" : "text-tbs-ink")}>
              Excelente <Estrellas /> 4,4 de 5 en Trustpilot
            </div>
          }
        />
        <ul className="mt-12 grid gap-3 md:grid-cols-3">
          {opiniones.map((o) => (
            <li key={o.autor} className={cn("flex min-h-[240px] flex-col rounded-[24px] border p-7", oscuro ? "border-white/10 bg-white/[0.04]" : "border-tbs-ink/10 bg-white")}>
              <Estrellas size={16} />
              <blockquote className="mt-5">
                <p className={cn("font-space text-xl font-bold leading-7 tracking-[-0.01em]", oscuro ? "text-white" : "text-tbs-ink")}>“{o.titulo}”</p>
                {o.texto && <p className={cn("mt-2 font-raleway text-[15px] leading-6", oscuro ? "text-white/70" : "text-[#52525b]")}>{o.texto}</p>}
              </blockquote>
              <p className={cn("mt-auto pt-6 font-raleway text-sm", oscuro ? "text-white/60" : "text-[#71717a]")}>
                <strong className={oscuro ? "text-white" : "text-tbs-ink"}>{o.autor}</strong> · {o.fecha}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- FAQ + orientación ---------- */

export function PreguntasYOrientacion({ oscuro = false }: Tono) {
  return (
    <section className={seccion}>
      <div className={cn(contenedor, "grid gap-10 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-16")}>
        <div>
          <Encabezado oscuro={oscuro} antetitulo="Dudas antes de empezar" titulo="Preguntas frecuentes." />
          <div className={cn("mt-10 border-t", oscuro ? "border-white/15" : "border-tbs-ink/10")}>
            {preguntas.map(({ pregunta, respuesta }) => (
              <details key={pregunta} className={cn("group border-b", oscuro ? "border-white/15" : "border-tbs-ink/10")}>
                <summary className={cn("flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-space text-lg font-bold [&::-webkit-details-marker]:hidden", oscuro ? "text-white" : "text-tbs-ink", foco)}>
                  {pregunta}
                  <span aria-hidden="true" className={cn("grid size-8 shrink-0 place-items-center rounded-full border text-lg font-normal transition-transform group-open:rotate-45 motion-reduce:transition-none", oscuro ? "border-white/20" : "border-tbs-ink/15")}>+</span>
                </summary>
                <p className={cn("max-w-[680px] pb-6 font-raleway text-base leading-7", oscuro ? "text-white/70" : "text-[#52525b]")}>{respuesta}</p>
              </details>
            ))}
          </div>
        </div>

        <aside className="h-fit rounded-[28px] bg-tbs-magenta p-8 text-white xl:sticky xl:top-28 xl:p-10">
          <h2 className="font-space text-[32px] font-bold leading-[1.05] tracking-[-0.03em]">Antes de decidir, pruébalo.</h2>
          <p className="mt-4 font-raleway text-[17px] leading-7 text-white/90">
            Asiste gratis a una clase con nuestros profesores y descubre cómo enseñamos antes de elegir tu formación.
          </p>
          <Link href="/clases-gratis" className={cn("mt-8 inline-flex h-12 w-full items-center justify-center rounded-full bg-white font-raleway text-[15px] font-bold text-tbs-magenta transition-colors hover:bg-tbs-ink hover:text-white", foco)}>
            Ver clases gratis
          </Link>
          <Link href="#objetivo" className={cn("mt-3 inline-flex h-12 w-full items-center justify-center rounded-full border border-white/40 font-raleway text-[15px] font-bold transition-colors hover:bg-white/10", foco)}>
            Encontrar mi formación
          </Link>
        </aside>
      </div>
    </section>
  );
}
