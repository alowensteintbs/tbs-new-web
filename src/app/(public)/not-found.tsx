import "@/components/home/home.css";
import { HomeButton } from "@/components/home/home-button";
import { SectionBadge } from "@/components/home/section-badge";
import { SiteHeader } from "@/components/layout/site-header";

export default function PublicNotFound() {
  return (
    <main className="min-w-0 overflow-clip bg-[#0d0d0f]">
      <SiteHeader />
      <section className="flex min-h-screen flex-col items-start justify-center px-4 pb-20 pt-40 xl:px-10">
        <div className="mx-auto w-full max-w-[1200px]">
          <SectionBadge>Error 404</SectionBadge>
          <h1 className="mt-[18px] font-space text-5xl font-bold leading-[0.98] tracking-[-1px] text-[#f7f7f7] xl:text-[64px] xl:leading-[64px] xl:tracking-[-1.6px]">
            Página no encontrada
          </h1>
          <p className="mt-6 max-w-xl font-raleway text-base leading-6 text-zinc-400 xl:text-lg xl:leading-7">
            El contenido que buscas no existe o fue movido.
          </p>
          <HomeButton href="/" variant="magenta" className="mt-10 h-12 px-7 text-base font-bold">
            Volver al inicio
          </HomeButton>
        </div>
      </section>
    </main>
  );
}
