import Image from "next/image";
import Link from "next/link";
import { clasesGratis, type ClaseGratisSlug } from "@/lib/clases-gratis";

const courses: { title: string; image: string; href: string; slug: ClaseGratisSlug }[] = [
  { title: "Trading desde cero", image: "trading-symbol.png", href: "/clases-gratis/trading", slug: "trading" },
  { title: "Cripto desde cero", image: "crypto-symbol.png", href: "/clases-gratis/criptomonedas", slug: "criptomonedas" },
  { title: "Trading con IA", image: "ai-symbol.png", href: "/clases-gratis/trading-algoritmico", slug: "trading-algoritmico" },
  { title: "Acciones y Bolsa", image: "stocks-symbol.png", href: "/clases-gratis/acciones", slug: "acciones" },
];

export function FreeCoursesSection({
  className = "",
  showIntro = true,
  title = "¿Quieres ver cómo enseñamos?",
  light = false,
}: {
  /** Encabezado en tinta para usar la sección sobre fondo claro. */
  light?: boolean;
  className?: string;
  showIntro?: boolean;
  title?: string;
}) {
  return (
    <section id="clases-gratis" className={`px-4 pt-20 xl:h-[812px] xl:px-10 xl:pt-[160px] ${className}`}>
      <div className="mx-auto max-w-[1200px]">
        <span className="inline-flex font-space text-xs font-bold uppercase tracking-[0.16em] text-tbs-magenta">Clases gratuitas</span>
        <h2 className={`mt-3 font-raleway text-4xl font-extrabold leading-none tracking-[-1px] xl:text-[46px] ${light ? "text-tbs-ink" : "text-[#f4f4f5]"}`}>{title}</h2>
        {showIntro && <p className={`mt-3 font-raleway text-xl leading-7 ${light ? "text-tbs-ink" : "text-white"}`}>Empieza con una clase gratis.</p>}
        <div className="tbs-course-track mt-[42px] flex flex-col gap-2 xl:flex-row xl:overflow-x-auto xl:pb-3 xl:snap-x xl:snap-mandatory">
          {courses.map((course) => (
            <Link
              key={course.title}
              href={course.href}
              className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-[16px] border border-white/10 p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tbs-magenta xl:h-[462px] xl:w-[294px] xl:snap-start"
              style={{
                backgroundImage: "linear-gradient(180deg, rgb(41 40 46 / 0) 40%, #17161a 100%)", backgroundColor: "#29282e",
              }}
            >
              <Image
                src={`/home/courses/${course.image}`}
                alt=""
                width={294}
                height={230}
                className="absolute -right-[6px] -top-[6px] h-[141px] opacity-80 brightness-0 invert w-[180px] max-w-none xl:-left-[6px] xl:right-auto xl:h-[230px] xl:w-[294px]"
              />
              <div className="absolute inset-x-[6px] bottom-[6px]">
                <span className="inline-flex h-7 items-center rounded-full border border-tbs-magenta bg-tbs-magenta/10 px-[14px] font-space text-sm font-bold leading-4 uppercase text-tbs-magenta">Gratis</span>
                <h3 className="mt-4 font-space text-[28px] font-bold leading-6 tracking-[-.5px] text-[#f4f4f5]">{course.title}</h3>
                <p className="mt-3 min-h-[51px] font-raleway text-[13px] leading-[17px] text-[#d4d4d8]">{clasesGratis[course.slug].metadata.description}</p>
                <div className="mt-4 flex h-8 items-center justify-center rounded-full bg-[#f7f7f7] font-raleway text-base font-bold text-[#1f1e23]">Asistir al curso</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
