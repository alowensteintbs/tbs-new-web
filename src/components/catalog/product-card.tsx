import Image from "next/image";
import Link from "next/link";
import { PriceTag } from "./price-tag";

export type ProductCardData = {
  landingSlug: string;
  name: string;
  imageUrl: string | null;
  amount: number | null;
  currencyCode: string | null;
};

export function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <Link
      href={`/products/${product.landingSlug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-tbs-ink/10 bg-white transition-colors hover:border-tbs-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tbs-magenta"
    >
      <div className="relative aspect-square overflow-hidden bg-zinc-100">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-zinc-400">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-10 w-10"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
            <span className="text-xs font-medium text-zinc-600">Sin imagen</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 font-space text-base font-bold tracking-[-0.02em] text-tbs-ink sm:text-lg">
          {product.name}
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-tbs-ink/10 pt-3">
          <PriceTag
            amount={product.amount}
            currencyCode={product.currencyCode}
            className="font-space text-base font-bold text-tbs-ink sm:text-lg"
          />
          <span
            aria-hidden="true"
            className="text-lg transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
