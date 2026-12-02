import Image from "next/image";
import type { ReactNode } from "react";
import { HomeButton } from "@/components/home/home-button";
import { SectionBadge } from "@/components/home/section-badge";
import { cn } from "@/lib/utils";
import styles from "./pack-premium.module.css";

export function Etiqueta({ children }: { children: ReactNode }) {
  return <SectionBadge>{children}</SectionBadge>;
}

export function TituloPack({ principal = false }: { principal?: boolean }) {
  const Tag = principal ? "h1" : "h2";
  return (
    <Tag className={cn(styles.tituloPack, principal && styles.tituloPrincipal)}>
      Pack de
      <br />
      inversión
      <br />
      <em>premium</em>
    </Tag>
  );
}

export function BotonPack({
  children,
  href,
  tono = "magenta",
  className,
}: {
  children: ReactNode;
  href: string;
  tono?: "magenta" | "borde";
  className?: string;
}) {
  return (
    <HomeButton
      href={href}
      variant={tono === "borde" ? "outline" : "magenta"}
      className={cn(styles.boton, tono === "borde" && styles.boton_borde, className)}
    >
      {children}
    </HomeButton>
  );
}

export function FormatoCurso({ claro = false }: { claro?: boolean }) {
  return (
    <div className={cn(styles.formato, claro && styles.formatoClaro)}>
      <span>
        <Image
          src="/home/learning/icon-live.svg"
          width={26}
          height={26}
          alt=""
        />
        Hazlo a tu ritmo
      </span>
      <span>
        <Image src="/globe.svg" width={26} height={26} alt="" />
        Formato online
      </span>
    </div>
  );
}
