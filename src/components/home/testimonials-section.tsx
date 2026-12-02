import Image from "next/image";

function TrustpilotRating() {
  return (
    <div className="flex flex-wrap items-center gap-3 font-raleway text-sm font-semibold text-white xl:text-base">
      <span>Excelente</span>
      <span className="flex gap-px" aria-label="Cinco estrellas en Trustpilot">
        {[0, 1, 2, 3, 4].map((star) => (
          <span key={star} className={`grid size-5 place-items-center text-[13px] leading-none text-white ${star === 4 ? "bg-[linear-gradient(90deg,#00b67a_40%,#d9d9d9_40%)]" : "bg-[#00b67a]"}`}>★</span>
        ))}
      </span>
      <span>4.4 de 5</span>
      <span className="h-6 w-px bg-white/70" />
      <span className="text-lg">Trustpilot</span>
    </div>
  );
}

function SocialIcon({ type }: { type: "instagram" | "tiktok" | "youtube" }) {
  const isYoutube = type === "youtube";
  return <Image src={`/home/social-${type}.svg`} alt="" width={isYoutube ? 20 : 16} height={16} className={isYoutube ? "h-4 w-5 object-contain" : "size-4 object-contain"} aria-hidden="true" />;
}

/* Opiniones publicadas en Trustpilot, las mismas que muestra la landing de
   oferta. El reproductor de audio anterior se retiró: recuperarlo del
   historial de git cuando haya grabaciones reales de alumnos. */
const opiniones = [
  {
    titulo: "Era un mundo totalmente desconocido…",
    texto: "…cada día aprendo algo nuevo que me aporta mucho valor.",
    autor: "Cheryl Morgado",
    fecha: "Octubre 2026",
  },
  {
    titulo: "Excelente tutor",
    texto: "…con tutores como Sergio Gaitán, estás en el camino correcto, seguro.",
    autor: "Tamara",
    fecha: "Julio 2026",
  },
  {
    titulo: "Todo muy bien explicado y a tu ritmo.",
    texto: "",
    autor: "German Lobato",
    fecha: "Julio 2026",
  },
];

function Estrellas() {
  return (
    <span className="flex gap-px" role="img" aria-label="Cinco estrellas en Trustpilot">
      {[0, 1, 2, 3, 4].map((estrella) => (
        <span key={estrella} aria-hidden="true" className="grid size-[18px] place-items-center bg-[#00b67a] text-[12px] leading-none text-white">★</span>
      ))}
    </span>
  );
}

export function TestimonialsSection() {
  return (
    <section className="tbs-grid-dark px-4 py-20 xl:px-10 xl:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-10 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <span className="inline-flex w-fit font-space text-xs font-bold uppercase tracking-[0.16em] text-tbs-magenta">
              Para conocernos, léelos a ellos
            </span>
            <div className="mt-8">
              <TrustpilotRating />
              <h2 className="mt-3 font-space text-[46px] font-bold leading-none tracking-[-1px] text-[#f4f4f5] xl:text-[50px]">+7.000 alumnos</h2>
              <p className="mt-3 max-w-[530px] font-raleway text-lg leading-7 text-white xl:text-xl xl:leading-8">
                Conocen nuestra forma de enseñar. Han pasado por nuestras clases y aprendido con nuestros profesores.
              </p>
            </div>
          </div>
          <div className="flex h-8 items-center divide-x divide-white/70 font-space text-base font-bold text-white">
            <span className="flex items-center gap-2 pr-4"><SocialIcon type="instagram" />+54.000</span>
            <span className="flex items-center gap-2 px-4"><SocialIcon type="tiktok" />+38.000</span>
            <span className="flex items-center gap-2 pl-4"><SocialIcon type="youtube" />+23.000</span>
          </div>
        </div>

        <ul className="mt-12 grid gap-2 md:grid-cols-3">
          {opiniones.map((opinion) => (
            <li key={opinion.autor} className="flex min-h-[220px] flex-col rounded-2xl border border-white/10 bg-tbs-surface p-6">
              <Estrellas />
              <blockquote className="mt-5">
                <p className="font-space text-xl font-bold leading-6 text-[#f7f7f7]">{opinion.titulo}</p>
                {opinion.texto && <p className="mt-2 font-raleway text-base leading-6 text-[#c4c4cc]">{opinion.texto}</p>}
              </blockquote>
              <p className="mt-auto pt-6 font-raleway text-sm text-[#a1a1aa]">
                <strong className="font-bold text-[#f7f7f7]">{opinion.autor}</strong> · {opinion.fecha}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
