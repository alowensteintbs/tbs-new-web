import Image from "next/image";
import { LlamadaSection } from "@/app/(public)/products/pack-premium/_components/inscripcion-section";
import { EcosystemSection } from "@/components/home/ecosystem-section";
import { FreeCoursesSection } from "@/components/home/free-courses-section";
import { HomeButton } from "@/components/home/home-button";
import { SocialProof } from "@/components/home/social-proof";
import { PartnersStrip } from "@/components/home/video-showcase";
import { SiteHeader } from "@/components/layout/site-header";
import { ProfesorMiguel } from "./landing-clase";

export function IndiceClasesGratis() {
  const fechaInicial = new Date().toLocaleDateString("en-CA", {
    timeZone: "Europe/Madrid",
  });

  return (
    <div className="min-h-screen bg-[#0d0d0f]">
      <SiteHeader />
      <main>
        <section className="relative z-10 rounded-b-[20px] bg-white px-4 pb-[72px] pt-[132px] text-tbs-ink xl:px-10 xl:pt-[200px]">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 xl:grid-cols-[1.05fr_.95fr] xl:gap-[72px]">
            <div>
              <h1 className="max-w-[650px] font-space text-[48px] font-bold leading-[.91] tracking-[-0.04em] md:text-[54px] xl:text-[44px]">
                <span className="block">Empieza a invertir de cero</span>
                <span className="block font-playfair font-normal italic">con nuestras clases gratis</span>
              </h1>
              <p className="mt-7 font-space text-lg font-bold">Gracias a ellas podrás:</p>
              <ul className="mt-3 space-y-2 font-raleway text-base md:text-lg">
                {[
                  "Tener control real de tu dinero",
                  "Construir seguridad financiera a largo plazo",
                  "Entender de verdad qué significa invertir",
                  "Empezar con una base clara y sin improvisar",
                ].map((beneficio) => (
                  <li key={beneficio} className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-tbs-magenta" aria-hidden="true" />
                    {beneficio}
                  </li>
                ))}
              </ul>
              <div className="mt-7"><SocialProof /></div>
              <HomeButton href="#clases-gratis" variant="magenta" className="mt-7 h-12 px-7 text-base font-bold">
                Ver clases gratuitas
              </HomeButton>
            </div>

            <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-tbs-black md:min-h-[455px]">
              <Image
                src="/home/video-portada.png"
                alt="Clase de Traders Business School"
                fill
                preload
                sizes="(min-width: 1280px) 540px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="mx-auto mt-[72px] max-w-[1200px]">
            <PartnersStrip />
          </div>
        </section>

        <FreeCoursesSection
          className="!h-auto pb-20 xl:!pt-[120px] xl:pb-[120px]"
          showIntro={false}
          title="Elige una de nuestras clases"
        />

        <ProfesorMiguel />
        <EcosystemSection />

        <div className="text-white">
          <LlamadaSection landingSlug="clases-gratis" fechaInicial={fechaInicial} producto="Clases gratuitas" />
        </div>
      </main>
    </div>
  );
}
