import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentProps } from "react";

type HomeButtonVariant = "magenta" | "navigation" | "outline";

const variants: Record<HomeButtonVariant, string> = {
  magenta: "bg-tbs-magenta text-white transition-colors hover:bg-tbs-magenta-600",
  navigation: "",
  outline: "border-2 border-[#f7f7f7] text-[#f7f7f7]",
};

type HomeButtonProps = {
  variant: HomeButtonVariant;
} & (
  | ({ href: string } & Omit<ComponentProps<typeof Link>, "href">)
  | ({ href?: never } & ComponentProps<"button">)
);

export function HomeButton({ variant, className, ...props }: HomeButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-raleway font-semibold disabled:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current",
    variants[variant],
    className,
  );

  if (props.href !== undefined) {
    return <Link {...props} className={classes} />;
  }

  return <button type="button" {...props} className={classes} />;
}
