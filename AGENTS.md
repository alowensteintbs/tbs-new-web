<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# TBS E-commerce — guía del proyecto

TBS (Traders Business School) está construyendo un e-commerce propio en Next.js para reemplazar WordPress + WooCommerce. Vende cursos de trading por links de venta directa: **flujo de un solo producto, sin carrito**. El dominio y el código están en **español** — respetalo.

## Stack

- **Next.js 16.2.7** (App Router, React Compiler activo) · **React 19** · **TypeScript strict**
- **Tailwind v4** (import en `src/app/globals.css`, sin `tailwind.config`; theme vía `@theme inline`)
- **Prisma v7** con driver adapter **`@prisma/adapter-mariadb`** sobre **MySQL/MariaDB**
- **zod** (validación) · **jose** (JWT de sesión) · **bcryptjs** (hash) · **Stripe**

## Convenciones que rompen con tu training data (CRÍTICO)

- **`middleware.ts` está deprecado → usá `src/proxy.ts`** con `export function proxy(request)`. Protege `/admin/*` salvo `/admin/login`.
- **Prisma v7 requiere adapter** — no hay constructor por URL plano. Patrón: `new PrismaClient({ adapter: new PrismaMariaDb({ ... }) })` (ver `src/lib/db.ts`).
- **Cliente Prisma generado en `src/generated/prisma/client`** — importá desde `/client`, no desde la carpeta. No hay `index.ts`.
- **Route groups**: `(public)` para la tienda, `admin/(auth)` para login (sin layout de admin), `admin/(panel)` para el panel autenticado.
- Ante cualquier duda de API de Next 16, **leé `node_modules/next/dist/docs/` antes de escribir**.

## Mapa del código

- `src/app/(public)/` — tienda: home, landings de producto (`products/<landing>`), `clases-gratis`, `guias-gratis`, `plataforma-ia`, `descuento-*`, páginas legales, `checkout/[productId]`, `orders/[id]`.
- `src/app/admin/(panel)/` — panel: `dashboard`, `products`, `categories`, `currencies`, `gateways`, `orders`, `order-bumps`, `descuentos`, `reportes`, `redirects`, entre otros.
- `src/app/admin/api/upload` (subida de imágenes) · `src/app/api/` (`payments`, `hubspot`, `calendly`, `redirects`).
- `src/lib/` — `db.ts`, `auth/` (`session.ts`, `dal.ts`), `payments/` (registry + adapters), `catalog.ts`, `crypto.ts` (AES-256-GCM), `product-landings.ts`, `currency-resolver.ts`, `settings.ts`, `storage.ts` (uploads a disco local), `email/`.
- `src/components/` — `home/`, `layout/` (`SiteHeader`), `descuento/`, `legal/`, `ui/`, `catalog/`, `seo/`. `src/app/admin/_components/` — chrome del panel.
- `prisma/schema.prisma` · migraciones en `prisma/migrations/` · seed en `prisma/seed.ts`.

## Sistema visual de la tienda

Las páginas públicas se maquetan a mano en componentes React. La home rediseñada es la referencia visual: paleta tinta + magenta, fondos lisos, radios contenidos y etiquetas de sección en mayúsculas. Las reglas están en **`docs/sistema-visual.md`**: leelo antes de tocar cualquier página pública. Las landings de producto comparten la base de `products/pack-premium/_components/` (`pack-premium.module.css` y sus secciones).

## Pagos (registry, sin migración por proveedor)

Selección de gateway automática por moneda (`Currency.countryCodes`). Proveedores declarados en `src/lib/payments/providers.ts`; agregar uno = entrada nueva + adapter en `src/lib/payments/adapters/`, **sin migración**. `config` del gateway está **cifrado en reposo** (AES-256-GCM, `src/lib/crypto.ts`, clave derivada de `SESSION_SECRET`). Los campos secretos nunca se envían al cliente; blank-on-edit conserva el valor guardado. Manual/transferencia ya funciona de punta a punta.

## Rendimiento

- Priorizar velocidad y bajo consumo de recursos en cada cambio.
- Paginar y filtrar en el servidor; seleccionar solo los campos necesarios.
- Reutilizar el cliente Prisma y su pool por proceso; ejecutar lecturas independientes en paralelo cuando corresponda.
- Evitar dependencias y JavaScript de cliente innecesarios. Medir antes de afirmar mejoras de latencia y mantener actualizados los datos operativos.

## Comandos

- `npm run dev` · `npm run build` · `npm run lint` (eslint)
- `npx prisma migrate dev --name <nombre>` · `npm run db:seed`
- Conexión DB y `SESSION_SECRET` en `.env.local`.

## Agentes del proyecto

Este repo define tres subagentes en `.claude/agents/`:
- **`tbs-pm`** — descompone features, define criterios de aceptación, evalúa impacto. No escribe código de producción.
- **`tbs-designer`** — frontend/UI de la tienda pública, componentes, Tailwind y el sistema visual (`docs/sistema-visual.md`).
- **`tbs-dev`** — backend/full-stack: Prisma, server actions, API routes, auth, pagos, catálogo/pedidos.
