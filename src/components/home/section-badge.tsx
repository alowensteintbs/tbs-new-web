import { cn } from "@/lib/utils";

/** Etiqueta de sección: texto en mayúsculas magenta, sin píldora (docs/sistema-visual.md). */
export function SectionBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center justify-center text-center font-space text-[clamp(9px,3.05vw,12px)] font-bold uppercase leading-[14px] tracking-[0.16em] text-tbs-magenta",
        className
      )}
    >
      {children}
    </span>
  );
}
