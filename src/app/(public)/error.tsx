"use client";

import { HomeButton } from "@/components/home/home-button";

export default function PublicError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen min-w-0 flex-col justify-center bg-[#0d0d0f] px-4 py-20 xl:px-10">
      <div className="mx-auto w-full max-w-[1200px]">
        <h1 className="font-space text-5xl font-bold leading-[0.98] tracking-[-1px] text-[#f7f7f7] xl:text-[64px] xl:leading-[64px] xl:tracking-[-1.6px]">
          Algo salió mal
        </h1>
        <p className="mt-6 max-w-xl font-raleway text-base leading-6 text-zinc-400 xl:text-lg xl:leading-7">
          Ocurrió un error al cargar esta página. Inténtalo de nuevo.
        </p>
        <HomeButton onClick={reset} variant="magenta" className="mt-10 h-12 px-7 text-base font-bold">
          Reintentar
        </HomeButton>
      </div>
    </main>
  );
}
