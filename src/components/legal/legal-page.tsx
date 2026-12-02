import Link from "next/link";
import { AppFooterSection } from "@/components/home/app-footer-section";
import { SectionBadge } from "@/components/home/section-badge";
import { SiteHeader } from "@/components/layout/site-header";
import styles from "./legal-page.module.css";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  children: React.ReactNode;
};

const legalLinks = [
  { href: "/aviso-legal", label: "Aviso legal" },
  { href: "/terminos-y-condiciones", label: "Términos y condiciones" },
  { href: "/politica-de-privacidad", label: "Privacidad" },
  { href: "/politica-de-cookies", label: "Cookies" },
];

export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  children,
}: LegalPageProps) {
  return (
    <main className="min-w-0 overflow-clip bg-[#f4f4f5]">
      <SiteHeader />

      <section className="bg-[#0d0d0f] px-4 pb-16 pt-40 xl:px-10 xl:pb-24 xl:pt-52">
        <div className="mx-auto max-w-[1200px]">
          <SectionBadge>{eyebrow}</SectionBadge>
          <div className="mt-7 grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-end">
            <div>
              <h1 className="max-w-4xl font-space text-[42px] font-bold leading-[.94] tracking-[-1.6px] text-[#f7f7f7] sm:text-6xl xl:text-[76px] xl:tracking-[-3px]">
                {title}
              </h1>
              <p className="mt-6 max-w-2xl font-raleway text-base font-medium leading-6 text-zinc-400 xl:text-lg xl:leading-7">
                {description}
              </p>
            </div>
            <p className="rounded-2xl border border-white/10 bg-tbs-ink px-5 py-4 font-raleway text-sm font-semibold leading-5 text-zinc-300">
              {updated}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 xl:px-10 xl:py-[100px]">
        <div className="mx-auto max-w-[900px]">
          <nav aria-label="Documentos legales" className="mb-10 flex flex-wrap gap-2">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-tbs-ink/10 bg-white px-4 py-2 font-raleway text-xs font-bold text-tbs-ink transition-colors hover:border-tbs-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tbs-magenta"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <article className={styles.article}>{children}</article>
        </div>
      </section>

      <div className="bg-[#0d0d0f]">
        <AppFooterSection showAppPromo={false} />
      </div>
    </main>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={styles.section}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
