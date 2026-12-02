import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { formatPrice } from "@/lib/currency-resolver";
import { readGatewayConfig } from "@/lib/payments/checkout";
import "@/components/home/home.css";
import { SiteHeader } from "@/components/layout/site-header";
import { PendingPoller } from "./pending-poller";

export const metadata: Metadata = { title: "Tu pedido" };

// Order state changes after payment, so never cache this page.
export const dynamic = "force-dynamic";

const STATUS_COPY: Record<
  string,
  { label: string; tone: string; note: string }
> = {
  PENDING: {
    label: "Pendiente de pago",
    tone: "bg-zinc-200 text-tbs-ink",
    note: "Estamos esperando la confirmación de tu pago.",
  },
  PAID: {
    label: "Pago confirmado",
    tone: "bg-green-100 text-green-800",
    note: "¡Gracias! Tu pago fue recibido.",
  },
  FULFILLED: {
    label: "Completado",
    tone: "bg-green-100 text-green-800",
    note: "Tu pedido fue entregado.",
  },
  CANCELLED: {
    label: "Cancelado",
    tone: "bg-zinc-200 text-zinc-600",
    note: "Este pedido fue cancelado.",
  },
  REFUNDED: {
    label: "Reembolsado",
    tone: "bg-zinc-200 text-zinc-600",
    note: "Este pedido fue reembolsado.",
  },
  FAILED: {
    label: "Pago fallido",
    tone: "bg-red-100 text-red-700",
    note: "El pago no pudo completarse. Prueba de nuevo o contáctanos.",
  },
};

export default async function OrderStatusPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ paid?: string }>;
}) {
  const { id } = await params;
  const { paid } = await searchParams;
  const order = await db.order.findFirst({
    where: { id, deletedAt: null },
    select: {
      number: true,
      subtotal: true,
      discountAmount: true,
      couponCode: true,
      total: true,
      status: true,
      currency: { select: { code: true } },
      items: { select: { productName: true, quantity: true } },
      gateway: { select: { provider: true, config: true } },
    },
  });
  if (!order) notFound();

  const status = STATUS_COPY[order.status] ?? STATUS_COPY.PENDING!;

  // The buyer just came back from a redirect provider: the confirming webhook
  // may still be in flight. Poll (and show a distinct "confirming" copy) while
  // the order is PENDING, except for manual transfer (no webhook to wait for).
  const awaitingConfirmation =
    order.status === "PENDING" && order.gateway?.provider !== "manual";
  const justReturned = paid === "1";

  // For a pending manual transfer, surface the payment instructions.
  const manualInstructions =
    order.status === "PENDING" && order.gateway?.provider === "manual"
      ? readGatewayConfig(order.gateway.config).instructions
      : undefined;

  return (
    <main className="min-h-screen min-w-0 bg-zinc-100 px-4 pb-20 pt-36 text-tbs-ink xl:px-10 xl:pb-[120px] xl:pt-48">
      <SiteHeader />
      <div className="mx-auto max-w-lg space-y-6">
        <div className="space-y-2 text-center">
          <span
            className={`inline-block rounded-full px-3 py-1 font-raleway text-xs font-bold ${status.tone}`}
          >
            {status.label}
          </span>
          <h1 className="font-space text-4xl font-bold tracking-[-0.02em] text-tbs-ink">Pedido {order.number}</h1>
          {awaitingConfirmation && justReturned ? (
            <p className="flex items-center justify-center gap-2 font-raleway text-sm text-zinc-600">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-zinc-300 border-t-tbs-ink" />
              Estamos confirmando tu pago, esto puede tardar unos segundos…
            </p>
          ) : (
            <p className="font-raleway text-sm text-zinc-600">{status.note}</p>
          )}
        </div>

        {awaitingConfirmation && <PendingPoller active />}

        <div className="rounded-2xl border border-tbs-ink/10 bg-white p-5">
          <ul className="space-y-2 font-raleway text-sm text-zinc-700">
            {order.items.map((it, i) => (
              <li key={i} className="flex justify-between">
                <span>
                  {it.productName}
                  {it.quantity > 1 && ` × ${it.quantity}`}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1 border-t border-tbs-ink/10 pt-4">
            {Number(order.discountAmount) > 0 && (
              <>
                <div className="flex justify-between font-raleway text-sm text-zinc-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(Number(order.subtotal), order.currency.code)}</span>
                </div>
                <div className="flex justify-between font-raleway text-sm text-tbs-ink">
                  <span>
                    Descuento{order.couponCode ? ` (${order.couponCode})` : ""}
                  </span>
                  <span>
                    −{formatPrice(Number(order.discountAmount), order.currency.code)}
                  </span>
                </div>
              </>
            )}
            <div className="flex justify-between font-space text-base font-bold text-tbs-ink">
              <span>Total</span>
              <span>{formatPrice(Number(order.total), order.currency.code)}</span>
            </div>
          </div>
        </div>

        {manualInstructions && (
          <div className="rounded-2xl border border-tbs-ink/10 bg-white p-5">
            <h2 className="mb-2 font-space text-sm font-bold text-tbs-ink">
              Instrucciones de pago
            </h2>
            <p className="whitespace-pre-line font-raleway text-sm text-zinc-600">
              {manualInstructions}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
