import { SectionBadge } from "./section-badge";
import { SimulatorCard } from "./simulator-card";

const options = [
  "Mejorar mis finanzas personales",
  "Crear un sistema de ahorro",
  "Aprender a invertir desde cero",
  "Optimizar mis inversiones actuales",
  "Certificarme como asesor financiero",
];

export function SimulatorSection() {
  return (
    <section id="formacion" className="tbs-grid-dark relative flex min-h-[714px] w-full justify-center overflow-hidden px-4 py-[120px] xl:min-h-[844px] xl:px-10 xl:py-40">

      <div className="relative z-10 flex w-full max-w-[361px] flex-col gap-7 xl:max-w-[726px]">
        <div className="flex flex-col items-start gap-[18px]">
          <div>
            <SectionBadge>Formación personalizada</SectionBadge>
            <h2 className="mt-[18px] whitespace-nowrap font-space text-[clamp(32px,10.18vw,40px)] font-bold leading-10 tracking-[-0.8px] text-[#f7f7f7] xl:text-[64px] xl:leading-[64px] xl:tracking-[-1.6px]">
              Tu situación actual
            </h2>
          </div>
          <p className="font-raleway text-base leading-6 text-white">
            Vamos a establecer tu situación
          </p>
        </div>

        <SimulatorCard
          title="Objetivo principal"
          options={options}
          step={1}
          totalSteps={4}
        />

        <p className="font-raleway text-xs font-semibold leading-3 text-[#a1a1aa]">
          * Datos de rentabilidad basados en históricos
        </p>
      </div>
    </section>
  );
}
