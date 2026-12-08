import type { Metadata } from "next";
import Link from "next/link";
import type { Prisma } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth/dal";
import { TableSearch } from "@/app/admin/_components/table-search";
import { StatusFilter } from "@/app/admin/_components/status-filter";
import { Pagination } from "@/app/admin/_components/pagination";
import { getPagination, getTotalPages } from "@/lib/pagination";
import { TablaEntradas } from "./_components/tabla-entradas";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogAdminPage({ searchParams }: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireSession();
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const where: Prisma.BlogPostWhereInput = {
    ...(q && { OR: [{ title: { contains: q } }, { slug: { contains: q } }] }),
    ...(params.estado === "publicadas" && { published: true }),
    ...(params.estado === "borradores" && { published: false }),
  };
  const { page, skip, take } = getPagination(params);

  const [entradas, total] = await db.$transaction([
    db.blogPost.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        published: true,
        publishedAt: true,
        categories: { select: { name: true }, orderBy: { name: "asc" } },
      },
      skip,
      take,
    }),
    db.blogPost.count({ where }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Blog</h2>
          <p className="mt-1 text-sm text-gray-500">{total} entrada(s)</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/blog/categorias" className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50">
            Categorías
          </Link>
          <Link href="/admin/blog/nueva" className="rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1D4ED8]">
            Nueva entrada
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <TableSearch placeholder="Buscar por título o slug…" />
        <StatusFilter
          param="estado"
          options={[
            { value: "", label: "Todas" },
            { value: "publicadas", label: "Publicadas" },
            { value: "borradores", label: "Borradores" },
          ]}
        />
      </div>

      <TablaEntradas
        filas={entradas.map((e) => ({
          id: e.id,
          titulo: e.title,
          slug: e.slug,
          publicada: e.published,
          fecha: e.publishedAt.toISOString(),
          categorias: e.categories.map((c) => c.name),
        }))}
      />

      <Pagination page={page} totalPages={getTotalPages(total)} searchParams={params} />
    </div>
  );
}
