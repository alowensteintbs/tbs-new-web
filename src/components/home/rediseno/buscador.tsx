"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { objetivos } from "./datos";

const foco = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tbs-magenta";

/* "¿Qué quieres conseguir?": eliges un objetivo y te recomienda una formación. */
export function Buscador({ oscuro = false }: { oscuro?: boolean }) {
  const [activo, setActivo] = useState(0);
  const { formacion } = objetivos[activo];

  return (
    <div className={cn("grid gap-3 rounded-[28px] p-3 xl:grid-cols-[360px_minmax(0,1fr)]", oscuro ? "bg-white/[0.06]" : "bg-[#f4f4f5]")}>
      <ul className="flex gap-2 overflow-x-auto pb-1 xl:flex-col xl:gap-1 xl:overflow-visible xl:p-3 xl:pb-3" aria-label="Objetivos">
        {objetivos.map(({ objetivo }, i) => (
          <li key={objetivo} className="shrink-0">
            <button
              type="button"
              aria-pressed={i === activo}
              onClick={() => setActivo(i)}
              className={cn(
                "flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-4 text-left font-raleway text-[15px] font-semibold transition-colors",
                foco,
                i === activo
                  ? oscuro
                    ? "bg-white text-tbs-ink"
                    : "bg-white text-tbs-ink shadow-[0_1px_2px_rgb(0_0_0/0.06),0_4px_12px_rgb(0_0_0/0.05)]"
                  : oscuro
                    ? "text-white/70 hover:bg-white/10 hover:text-white"
                    : "text-[#52525b] hover:bg-white/60 hover:text-tbs-ink",
              )}
            >
              <span className="whitespace-nowrap xl:whitespace-normal">{objetivo}</span>
              <span aria-hidden="true" className={cn("hidden size-2 shrink-0 rounded-full xl:block", i === activo ? "bg-tbs-magenta" : "bg-transparent")} />
            </button>
          </li>
        ))}
      </ul>

      <div
        key={formacion.slug}
        aria-live="polite"
        className="tbs-aparecer grid overflow-hidden rounded-[20px] bg-white text-tbs-ink md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
      >
        <div className="relative min-h-[260px] md:min-h-[420px]">
          <Image src={formacion.foto} alt="" fill sizes="(min-width: 1280px) 400px, 100vw" className="object-cover object-[50%_25%]" />
        </div>
        <div className="flex flex-col p-6 xl:p-10">
          <span className="font-raleway text-sm font-semibold text-tbs-magenta">Te recomendamos</span>
          <p className="mt-1 font-raleway text-sm text-[#71717a]">{formacion.area}</p>
          <h3 className="mt-3 font-space text-[32px] font-bold leading-[1.05] tracking-[-0.03em] xl:text-[40px]">{formacion.nombre}</h3>
          <p className="mt-4 max-w-[440px] font-raleway text-[17px] leading-7 text-[#52525b]">{formacion.descripcion}</p>
          <ul className="mt-6 flex flex-wrap gap-2 font-raleway text-[13px] font-semibold text-[#3f3f46]">
            {["Online y a tu ritmo", "Clases en directo", "Tutorías individuales"].map((chip) => (
              <li key={chip} className="rounded-full border border-tbs-ink/10 px-3 py-1.5">{chip}</li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
            <Link href={formacion.href} className={cn("inline-flex h-12 items-center rounded-full bg-tbs-ink px-6 font-raleway text-[15px] font-bold text-white transition-colors hover:bg-tbs-magenta", foco)}>
              Ver la formación
            </Link>
            <Link href="/clases-gratis" className={cn("font-raleway text-[15px] font-semibold underline decoration-tbs-ink/30 underline-offset-4 hover:decoration-tbs-magenta", foco)}>
              o empieza con una clase gratis
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
