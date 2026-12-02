import type { Metadata } from "next";
import Link from "next/link";
import { getActiveCurrency } from "@/lib/currency-resolver";
import { getVisibleProducts, getVisibleCategories } from "@/lib/catalog";
import { getPagination, getTotalPages } from "@/lib/pagination";
import { SectionBadge } from "@/components/home/section-badge";
import { ProductCard } from "@/components/catalog/product-card";
import { Pagination } from "@/app/admin/_components/pagination";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Productos",
  description: "Catálogo de productos de Traders Business School.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const categorySlug = params.category?.trim() ?? "";
  const { page, skip, take } = getPagination(params);

  // Active currency reads the country cookie (dynamic) but resolves against the
  // cached currency list; product data below is served from cache per currency.
  const currency = await getActiveCurrency();

  const [{ products, total }, categories] = await Promise.all([
    getVisibleProducts({
      currencyId: currency?.id ?? null,
      q,
      categorySlug,
      skip,
      take,
    }),
    getVisibleCategories(),
  ]);

  const totalPages = getTotalPages(total);

  return (
    <main className="min-h-screen bg-zinc-100 px-4 py-20 text-tbs-ink xl:px-10 xl:py-[120px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-3">
          <SectionBadge className="self-start">Catálogo</SectionBadge>
          <h1 className="font-space text-5xl font-bold leading-[0.98] tracking-[-1px] xl:text-[64px] xl:leading-[64px] xl:tracking-[-1.6px]">
            Productos
          </h1>
          <p className="max-w-2xl font-raleway text-base leading-6 text-zinc-600">
            Explora los cursos y programas de Traders Business School para potenciar tu operativa en
            los mercados.
          </p>
        </div>

        {categories.length > 0 && (
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Categorías">
            <CategoryChip href="/products" active={!categorySlug} label="Todos" />
            {categories.map((c) => (
              <CategoryChip
                key={c.slug}
                href={`/products?category=${c.slug}`}
                active={categorySlug === c.slug}
                label={c.name}
              />
            ))}
          </nav>
        )}

        {products.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-tbs-ink/10 bg-white px-6 py-20 text-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-12 w-12 text-zinc-400"
              aria-hidden="true"
            >
              <path d="M6 7h12l1 13.5a1 1 0 0 1-1 1.5H6a1 1 0 0 1-1-1.5L6 7Z" />
              <path d="M9 10V6a3 3 0 0 1 6 0v4" />
            </svg>
            <p className="mt-4 font-space text-base font-bold">No hay productos disponibles</p>
            <p className="mt-1 max-w-sm font-raleway text-[15px] leading-[22px] text-zinc-600">
              Todavía no cargamos productos en esta categoría. Vuelve a intentarlo más tarde o
              prueba con otra categoría.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard
                key={p.landingSlug}
                product={{
                  landingSlug: p.landingSlug,
                  name: p.name,
                  imageUrl: p.imageUrl,
                  amount: p.amount,
                  currencyCode: currency?.code ?? null,
                }}
              />
            ))}
          </div>
        )}

        <div className="mt-12">
          <Pagination page={page} totalPages={totalPages} searchParams={params} />
        </div>
      </div>
    </main>
  );
}

function CategoryChip({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-full border px-4 py-1.5 font-space text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tbs-magenta",
        active
          ? "border-tbs-ink bg-tbs-ink text-white"
          : "border-tbs-ink/10 bg-white text-zinc-600 hover:border-tbs-ink hover:text-tbs-ink",
      )}
    >
      {label}
    </Link>
  );
}
