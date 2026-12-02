# Sistema visual de la tienda pública

La home rediseñada (`src/app/(public)/page.tsx`, commit `3af11a1`) es la referencia. Toda página pública nueva o migrada sigue estas reglas. Si una página necesita salirse de ellas, se documenta aquí el motivo.

La referencia más clara del estilo es `src/components/home/catalog-section.tsx`.

## Paleta

Solo tinta, blanco y magenta. **No se usan azul, verde, lima ni amarillo** como colores de marca ni de interfaz.

| Uso | Valor | Tailwind |
| --- | --- | --- |
| Fondo oscuro de sección | `#0d0d0f` / `#121214` | `bg-[#0d0d0f]`, `bg-tbs-black` |
| Tarjeta sobre fondo oscuro | `#1f1e23` / `#29282e` | `bg-tbs-ink`, `bg-tbs-surface` |
| Texto principal sobre claro | `#1f1e23` | `text-tbs-ink` |
| Fondo claro de sección | `#f4f4f5` | `bg-zinc-100` |
| Tarjeta sobre fondo claro | `#ffffff` | `bg-white` |
| Texto sobre oscuro | `#f7f7f7` / `#f4f4f5` | `text-[#f7f7f7]`, `text-zinc-100` |
| Texto secundario | escala zinc | `text-zinc-400` (oscuro), `text-zinc-600` (claro) |
| Acento, CTA y etiquetas | `#ff0a54` | `bg-tbs-magenta`, `text-tbs-magenta` |
| Hover del acento | `#e0003f` | `hover:bg-tbs-magenta-600` |

Excepciones: el verde de Trustpilot (`#00b67a`) en sus estrellas, los logos de terceros con sus colores originales y los mensajes de estado (error o éxito) de formularios y del checkout.

Los grises son siempre de la escala `zinc` de Tailwind. No se escriben grises sueltos en hexadecimal.

En CSS Modules, los colores se declaran como propiedades personalizadas al inicio de la clase raíz de la página (`--pack-rosa`, etc.) con estos mismos valores. No se repiten los hexadecimales por el archivo.

## Tipografía

- Títulos: Space Grotesk (`font-space`), negrita, tracking negativo (`tracking-[-0.02em]` en títulos medianos, `-1px` o más en grandes).
- Énfasis dentro de un título: Playfair Display en cursiva (`font-playfair italic font-normal`), una o dos palabras como máximo.
- Texto corrido: Raleway (`font-raleway`), 15–20 px, `leading` holgado.
- Etiqueta de sección: texto en mayúsculas, sin píldora ni borde. Usar `SectionBadge` (`font-space font-bold uppercase tracking-[0.16em] text-tbs-magenta`, 12 px).

## Formas y superficies

- Fondos **lisos**. Sin retículas, damero, degradados decorativos ni patrones.
- Radios: `rounded-2xl` (16 px) en tarjetas y bloques, `rounded-xl` (12 px) en elementos internos, `rounded-full` en botones. Una sección entera puede llevar hasta `rounded-[20px]`. No se usan radios de 28–36 px.
- Bordes de 1 px y discretos: `border-tbs-ink/10` sobre claro y `border-white/10` sobre oscuro. En hover, el borde pasa a `border-tbs-ink`.
- Sombras mínimas (`shadow-[0_2px_10px_rgba(18,18,20,0.25)]` como mucho). Sin brillos (`glow`) ni sombras de color.
- Se alternan secciones oscuras y claras. Dentro de una sección, las tarjetas se separan con `gap-2`.

## Maquetación

- Contenido con ancho máximo de 1200 px: `mx-auto max-w-[1200px]`, con `px-4 xl:px-10` en la sección.
- Espacio vertical de sección: `py-20 xl:py-[120px]`.
- Cabecera de sección: etiqueta, título (`text-5xl xl:text-[64px]`) y, si hace falta, un enlace secundario alineado a la derecha en escritorio.

## Componentes

- CTA principal: botón magenta en píldora, `h-12` o `h-14`, `font-raleway font-bold`, con hover `tbs-magenta-600`. Usar `HomeButton variant="magenta"`.
- Acción secundaria: enlace de texto `font-space font-bold` subrayado en magenta (`underline decoration-tbs-magenta decoration-2 underline-offset-[6px]`), o botón con borde.
- Tarjeta enlazada: toda la tarjeta es el enlace, con un pie «Ver …  →» y la flecha desplazándose en hover (`group-hover:translate-x-1`).
- Foco visible en todo lo interactivo: `focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tbs-magenta` (o `outline-current` sobre fondos de color).
- Cabecera y pie compartidos: `SiteHeader` y `AppFooterSection`.

## Buenas prácticas

- Componentes de servidor por defecto. `"use client"` solo donde haya estado o eventos, en el componente más pequeño posible.
- `next/image` con `sizes` correcto. Nada de `unoptimized` salvo SVG o animaciones necesarias.
- HTML semántico: un solo `h1` por página, jerarquía de títulos sin saltos, `section` con `aria-labelledby` cuando tenga título, `alt=""` en imágenes decorativas.
- Animaciones cortas y siempre con `motion-reduce:` o `@media (prefers-reduced-motion: reduce)`.
- Contraste AA como mínimo. El magenta sobre blanco solo se usa en texto de 14 px en negrita o mayor, o en etiquetas.
- No se añaden dependencias para resolver estilos.
- Al migrar una página, se borra en el mismo cambio todo lo que quede sin uso: clases de CSS Modules, variantes de componentes, assets de `public/` y tokens de `globals.css`.
