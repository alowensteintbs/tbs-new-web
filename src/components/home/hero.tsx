import { HomeButton } from "./home-button";
import { RotatingWord } from "./rotating-word";
import { SectionBadge } from "./section-badge";
import { SocialProof } from "./social-proof";

function HeroTitle() {
  return (
    <h1 className="font-space font-bold text-tbs-ink">
      <span className="flex flex-col items-start text-left text-[clamp(68px,21.88vw,86px)] leading-[0.84] tracking-[-0.04em] xl:hidden">
        <span>Invertir</span>
        <span>para</span>
        <span>construir</span>
        <span className="font-playfair font-normal italic tracking-[-0.06em]"><RotatingWord /></span>
      </span>

      <span className="hidden flex-col items-center text-center text-[112px] tracking-[-4.5px] xl:flex">
        <span className="leading-[104px]">Invertir para</span>
        <span className="flex items-baseline gap-6 leading-[116px]">
          construir
          <span className="font-playfair font-normal italic tracking-[-5px]"><RotatingWord /></span>
        </span>
      </span>
    </h1>
  );
}

export function Hero() {
  return (
    <section className="mx-auto flex min-h-[620px] w-full shrink-0 flex-col items-start px-4 pb-3 pt-[110px] xl:max-w-[1440px] xl:items-center xl:px-10 xl:pb-4 xl:pt-[140px]">
      <SectionBadge className="self-center">Escuela de inversión más elegida de España</SectionBadge>

      <div className="mt-8 flex w-full max-w-[361px] flex-col items-start gap-5 xl:mt-12 xl:max-w-none xl:items-center xl:gap-9">
        <HeroTitle />

        <p className="font-space text-[22px] leading-7 text-tbs-ink">
          Aquí aprendes cómo hacerlo.
        </p>

        <SocialProof />

        <HomeButton
          href="#formacion"
          variant="magenta"
          className="h-14 w-full px-8 text-xl font-bold leading-5 xl:w-auto xl:px-10"
        >
          Quiero aprender a invertir
        </HomeButton>
      </div>
    </section>
  );
}
