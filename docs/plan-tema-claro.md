# Plan: tema claro para luxcars.pe (rama local `tema-claro`)

Fecha: 2026-11-28. Estado: en implementación local, NO publicar ni mergear.

## Idea

El sitio está construido casi al 100 % sobre tokens semánticos de Tailwind v4
(`bg-bg`, `bg-surface`, `text-ink`, `border-line`, `text-silver`...). Un tema
claro NO se hace reescribiendo 135 componentes: se hace **re-mapeando los
tokens en `src/app/globals.css`** y arreglando las ~50 piezas que tienen el
tema oscuro "quemado" (clases `white/XX`, `black/XX`, `-void`, hex en
`panel-lux`/`icon-lux`/`Button`, logo blanco, color-scheme, theme-color).

Dirección: "showroom de día". Blanco cálido muy ligero, grafito como tinta,
plata/cromo como acento (igual que ahora, pero el cromo va sobre claro), un
solo CTA cromado por pantalla, WhatsApp en su verde oficial. Las fotos de
portada (hero, bandas con foto) se quedan con velo OSCURO y texto claro: una
foto de auto con velo blanco se ve lavada. Para eso existe la utilidad
`on-dark` (ver abajo).

Minimalismo: NO añadir sombras pesadas ni bordes gruesos. En claro, la
jerarquía la dan el fondo (`bg` vs `surface`) y los filetes `line`.

## 1. Tokens (`src/app/globals.css`, bloque `@theme`)

Sustituir los valores (mismos nombres; nada se renombra):

| Token | Oscuro (actual) | Claro (nuevo) | Uso |
|---|---|---|---|
| `--color-void` | #050505 | `#ffffff` | fondo de las secciones "void", footer, navbar scrolleado |
| `--color-bg` | #0a0a0b | `#f7f7f8` | fondo base del body |
| `--color-surface` | #121214 | `#ffffff` | tarjetas, bandas elevadas |
| `--color-surface-2` | #1a1a1d | `#f1f1f3` | campos, hover de nav, celdas |
| `--color-surface-3` | #232327 | `#e9e9ec` | focus de campos |
| `--color-line` | #2c2c31 | `#e4e4e8` | filetes |
| `--color-line-strong` | #6d6d72 | `#b4b4bb` | bordes de campos |
| `--color-ink` | #ffffff | `#111114` | texto principal |
| `--color-ink-2` | #b8b8be | `#45454c` | texto secundario |
| `--color-ink-3` | #9e9ea6 | `#5c5c64` | texto terciario (AA sobre surface-3: ≥ 4.5) |
| `--color-ink-4` | #898991 | `#6f6f78` | texto apagado (AA sobre bg) |
| `--color-silver` | #c0c0c0 | `#6b6b74` | acento plata (eyebrows, iconos) — en claro la plata pura no se lee; es un gris medio frío |
| `--color-silver-bright` | #e8e8ec | `#2a2a30` | el "brillo": en claro es el tono más oscuro del acento |
| `--color-silver-dim` | #8a8a92 | `#9a9aa3` | filetes de eyebrow, viñetas |
| `--color-ok` | #4ade80 | `#15803d` | AA sobre claro |
| `--color-warn` | #fbbf24 | `#b45309` | |
| `--color-danger` | #f87171 | `#b91c1c` | |
| `--color-info` | #7dd3fc | `#0369a1` | |
| `--color-whatsapp` | #25d366 | `#25d366` (sin cambio) | el botón lleva texto `text-void`; cambiar a texto blanco (ver Button) |
| oro (`gold*`) | sin cambio | sin cambio | no se usa |

Además en `globals.css`:

- `html { color-scheme: light; }`
- Sombras `:root`: `--lux-shadow-sm: 0 1px 2px rgba(17,17,20,.06)`, `--lux-shadow: 0 10px 30px rgba(17,17,20,.08)`, `--lux-shadow-lg: 0 30px 80px rgba(17,17,20,.12)`.
- `::selection { background: var(--color-ink); color: var(--color-void); }`
- `:focus-visible` outline → `var(--color-ink)`.
- Flecha del `<select>` (data URI): `stroke='%23C0C0C0'` → `stroke='%236B6B74'`.
- `panel-lux`: borde `1px solid var(--color-line)`, fondo `linear-gradient(180deg, #ffffff 0%, #fafafb 100%)`, `box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 1px 2px rgba(17,17,20,.04)`.
- `icon-lux`: borde `var(--color-line)`, fondo `linear-gradient(180deg, #ffffff 0%, #ececef 100%)`, `box-shadow: inset 0 1px 0 #fff, 0 1px 2px rgba(17,17,20,.06)`, color `var(--color-silver-bright)`.
- `display-accent`: color `var(--color-silver-bright)` ya cambia solo (queda grafito oscuro). Bien.
- `lux-glow-top`: `rgba(17,17,20,0.04)` en vez de la plata al 7 %.
- `glow-lux`: radial `rgba(17,17,20,0.05)` + `linear-gradient(180deg, var(--color-surface), var(--color-bg))`.
- `lux-grid-bg`: líneas `rgba(17,17,20,0.05)`.
- `field-lux`: ya es por tokens; solo revisar que `:focus` use `background: var(--color-surface)` (blanco) y no `surface-3`.
- `papel-doc` (vista previa de documentos del portal): usa `--color-ink` como PAPEL y `--color-void` como TINTA, invertidos a propósito. Con los tokens nuevos se invertiría mal (papel negro). **Cambiar a literales**: `background: #ffffff; color: #111114;` y en las reglas internas `var(--color-void)` → `#111114`, `var(--color-silver-bright)` (cabecera de tabla) → `#f1f1f3`. Comentario breve explicando.

### Utilidad `on-dark` (nueva)

Secciones que deben seguir oscuras porque hay foto detrás (hero, bandas con
foto, galería de la ficha, menú móvil si se quiere). Re-declara los tokens
en el ámbito del elemento; como Tailwind v4 compila `text-ink` a
`color: var(--color-ink)`, todo lo de dentro se pinta oscuro sin tocar las
clases:

```css
@utility on-dark {
  color-scheme: dark;
  --color-void: #050505;
  --color-bg: #0a0a0b;
  --color-surface: #121214;
  --color-surface-2: #1a1a1d;
  --color-surface-3: #232327;
  --color-line: #2c2c31;
  --color-line-strong: #6d6d72;
  --color-ink: #ffffff;
  --color-ink-2: #b8b8be;
  --color-ink-3: #9e9ea6;
  --color-ink-4: #898991;
  --color-silver: #c0c0c0;
  --color-silver-bright: #e8e8ec;
  --color-silver-dim: #8a8a92;
  --color-ok: #4ade80;
  --color-warn: #fbbf24;
  --color-danger: #f87171;
  --color-info: #7dd3fc;
  color: var(--color-ink);
}
```

OJO: `panel-lux` e `icon-lux` llevan hex, así que dentro de `on-dark` hay
que añadir variantes: `.on-dark .panel-lux { ... valores oscuros actuales }`
y `.on-dark .icon-lux { ... }` (ponerlas como reglas normales, no `@utility`).

## 2. Piezas con el oscuro quemado (cambiar clase por clase)

Regla general de sustitución (válida en TODOS los archivos de la lista):

- `border-white/[0.06]`, `border-white/10`, `border-white/15` → `border-line`
- `border-white/30` → `border-line-strong`
- `bg-white/[0.03]`, `bg-white/[0.07]`, `bg-white/10` → `bg-surface-2` / `bg-surface-3`
- `ring-white/60`, `ring-white/70` → `ring-line`
- `bg-black/80`, `bg-black/95` → `bg-void/80`, `bg-void/95` (y si está sobre foto, la sección lleva `on-dark`)
- `text-void` sobre fondos claros (p. ej. texto de botones cromados) → `text-ink`.
- `bg-void/70` etc. como velo sobre FOTOS: se mantienen, pero el contenedor de la foto lleva `on-dark` para que el texto encima siga blanco.

Archivos y qué hacer en cada uno:

### `src/components/Button.tsx`
- `primary`: fondo `bg-ink text-void` (grafito con texto blanco) con `hover:bg-silver-bright`. Quitar el degradado blanco y el ring blanco. Sombra `shadow-[0_8px_24px_rgba(17,17,20,0.12)]`.
- `accent` (cromado, CTA principal): mantener el degradado plateado `linear-gradient(180deg,#FFFFFF_0%,#E3E3E8_45%,#C4C4CC_100%)`, texto `text-ink`, `ring-1 ring-line-strong ring-inset`, sombra `shadow-[0_10px_30px_rgba(17,17,20,0.10)]`.
- `secondary`: `border border-line-strong bg-surface text-ink hover:border-ink hover:bg-surface-2`.
- `ghost`: sin cambio (tokens).
- `whatsapp`: `bg-whatsapp text-white` (antes `text-void`, que ahora sería blanco igual, pero explícito), sombra verde al 0.18.
- Dentro de `on-dark` (hero) `primary` saldría grafito sobre foto oscura: añadir en globals.css `.on-dark .btn-primary { background: #fff; color: #050505 }`. Para eso el botón `primary` añade la clase `btn-primary` en su string. Lo mismo NO hace falta para `accent` (cromo se ve en ambos).

### `src/components/Navbar.tsx`
- Logo: `/brand/logo-blanco.svg` → `/brand/logo-negro.svg` en la barra. PERO cuando la barra está transparente sobre el hero (no scrolleada) el logo tiene que ser blanco. Solución: renderizar los dos `<Image>` y alternar con `hidden`/`block` según `scrolled || open`. Mantener tamaño `h-12 sm:h-14` y `priority` solo en el que se ve primero (el blanco).
- Barra scrolleada: `border-b border-line bg-void/85 backdrop-blur-xl` (void ahora es blanco). Enlaces: ya por tokens. Hay que decidir el color de los enlaces cuando la barra está transparente sobre el hero: envolver la `<header>` con la clase `on-dark` SOLO cuando `!scrolled && !open` (así los enlaces y el botón WhatsApp salen blancos sobre la foto). En páginas sin hero con foto (p. ej. /calculadora), comprobar que la primera sección sigue siendo oscura o que la página pasa `heroClaro`; si una página empieza con fondo claro, el Navbar debe arrancar en modo claro. Para esto: prop `tonoInicial?: "oscuro" | "claro"` en Navbar (por defecto `"oscuro"`), y las páginas sin foto de portada pasan `"claro"`. Revisar las páginas: `/calculadora`, `/faq`, `/cuenta`, `/terminos`, `/privacidad`, `/cookies`, `/libro-de-reclamaciones`, `/guias`, `/importar/ruta`, `/c/[code]`, `/comprar` (ver si tiene foto), `/vender`, `/escaneo`, `/como-funciona`, `/importar`, `/importar/[modelo]`. Si abre con una `Section tone="void"` + foto → oscuro; si no → claro.
- Menú móvil: `bg-void/95` ya queda blanco; bien.

### `src/components/Footer.tsx`
- El footer queda claro: `border-t border-line bg-surface` y logo `/brand/logo-negro.svg`. Quitar `lux-glow-top` o dejarlo (ya es gris suave).

### `src/components/home/HeroShowroom.tsx`
- Añadir `on-dark` a la `<section>`. Nada más: los velos `from-void` deben seguir NEGROS, así que dentro de `on-dark` `--color-void` vuelve a #050505. ✔
- El selector de caminos (`border-white/10 bg-white/10`) se deja (está sobre foto oscura).

### Bandas con foto en la portada: `ImportBand.tsx`, `ConsignmentBand.tsx`, `ScanBand.tsx`, `CalculatorTeaser.tsx`, `BusquedaCard.tsx`
- Leer cada una. Si la foto cubre toda la sección con velo oscuro y texto encima → `on-dark` en la sección. Si la foto es una tarjeta lateral y el texto está en fondo liso → dejar en claro y, si hay `border-white/..`, aplicar la regla general.

### `src/components/ui/Section.tsx`
- `TONES.void`: `bg-void lux-glow-top` (queda blanco con brillo gris). `surface`: `bg-surface border-y border-line`. Sin cambios de código salvo comentario.

### `src/components/ui/Badge.tsx`
- `onPhoto`: `bg-void/70` → `bg-[#050505]/70 text-white` NO: mejor `bg-black/70` con los tonos: como el texto del tono es `text-ok` etc. (ahora oscuros) no se leerían sobre negro. Hacer que `onPhoto` fuerce `on-dark bg-black/70 backdrop-blur` (la utilidad `on-dark` re-declara los tonos a los claros). Como `on-dark` también pone `color`, va bien.

### `src/components/VehicleCard.tsx`
- Contador de fotos `bg-void/70 text-silver-bright` sobre la foto → `on-dark bg-black/70`.
- Hover: `hover:border-line-strong hover:shadow-[var(--lux-shadow)]` ya va por variables. ✔

### `src/components/BrandsMarquee.tsx`
- Fondo `bg-void` → `bg-surface`. Los logos usan `LOGO_MODE_CLASS` que los deja BLANCOS. En claro hacen falta oscuros: añadir en `src/lib/brandLogos.ts` un segundo mapa `LOGO_MODE_CLASS_CLARO`: `invert: ""` (ya son oscuros), `none: "brightness-0"` (los blancos → negros), `flip: "grayscale"`, `gray: "grayscale"`. BrandsMarquee y `comprar/[id]/page.tsx` y `VehicleCard` (placeholder) usan el mapa claro. Dejar el mapa oscuro para quien siga en `on-dark` (si el placeholder de la tarjeta queda sobre fondo claro, usa el claro).

### `src/components/comprar/GaleriaFicha.tsx`, `BarraCompraMovil.tsx`, `src/app/comprar/[id]/page.tsx`
- Visor `<dialog>` de la galería: queda oscuro → `on-dark` en el dialog, y `bg-black/95` se mantiene.
- Barra de compra móvil: `bg-void/90 border-t border-line` → ya queda blanco; `text-void` en botones → regla de Button.
- Ficha: badges `onPhoto` ya resueltos por Badge. Logo de marca junto al título → mapa claro.

### `src/components/CookieBanner.tsx`, `src/components/legal/PaginaLegal.tsx`, `src/components/CalculatorSection.tsx`, `src/app/calculadora/page.tsx`
- Regla general de sustitución. `/calculadora` tiene "tono void con acento serif": en claro es blanco con grafito. Comprobar que la "tira de confianza" no tenga `border-white/..`.

### `src/components/cuenta/*`, `src/components/auth/VerificarCorreo.tsx`, `src/components/guias/FiltroRetorno.tsx`, `src/app/c/[code]/page.tsx`, `src/app/cuenta/importaciones/[codigo]/ImportacionScreen.tsx`, `src/app/vender/page.tsx`, `src/app/escaneo/page.tsx`, `src/app/como-funciona/page.tsx`, `src/app/importar/**`, `src/app/comprar/page.tsx`, `src/app/comprar/StockExplorer.tsx`, `src/app/cookies/page.tsx`
- Regla general de sustitución. Donde haya una portada con foto y texto encima → `on-dark` en esa sección.

### Portal y admin (`src/app/portal/**`, `src/components/portal/**`, `src/app/admin/**`)
- Cambian solos con los tokens. Aplicar SOLO la regla general de sustitución en los archivos listados (`SubNav`, `PasoCliente`, `LeadsTable`, `SolicitudesScreen`, `Vehiculos*`, `EditarVehiculo`, `VehiculoForm`, `ConsignmentsTable`, `PortalLoginForm`, `PortalRecoveryForm`, `PortalShell`, `SubidorFotos`, `expedientes/Formulario`). No rediseñar nada del portal.

### `src/lib/config.ts`
- `BRAND_THEME_COLOR = "#ffffff"` (barra del navegador móvil).

### `src/lib/brandPalette.ts`
- Esta paleta la usan la imagen social (next/og) y los PDF. **NO tocar**: los PDF y la imagen OG siguen oscuros a propósito (identidad de marca en documentos). Actualizar el comentario: "la UI pasó a tema claro el 2026-11-28; esta paleta describe la IDENTIDAD (oscura) para OG y PDF, no la interfaz". Comprobar que `scripts/verificar-paleta.mjs` no rompa el build: si compara contra globals.css, actualizar el script para que compare contra `on-dark` o desactivar la comparación con un comentario.

## 3. Fuera de alcance

- No cambiar textos, SEO, metadatos (salvo `themeColor`), estructura ni rutas.
- No tocar `src/core`, `src/lib/db`, tests, ni la generación de PDF/OG.
- No publicar: todo queda en la rama local `tema-claro`, SIN commit salvo que el dueño lo pida.

## 4. Verificación

1. `npx tsc --noEmit` y `npm run lint` sin errores nuevos.
2. `npm run build` NO es necesario; basta `next dev`.
3. En el navegador (puerto del dev server), revisar en 1280 px y 390 px: `/`, `/comprar`, `/comprar/<primer slug>`, `/importar`, `/calculadora`, `/vender`, `/escaneo`, `/como-funciona`, `/faq`, `/cuenta`, `/terminos`, `/libro-de-reclamaciones`, `/portal/login`.
4. Buscar restos: `grep -rnE "white/|black/" src --include=*.tsx` debería devolver solo los casos dentro de contenedores `on-dark` o sobre foto.
5. Contraste: `ink-3` (#5c5c64) sobre `surface-3` (#e9e9ec) = 5.4:1; `ink-4` (#6f6f78) sobre `bg` (#f7f7f8) = 4.9:1. Ambos AA.

## 5. Portadas claras (ronda 3, 2026-11-28)

El dueño: "todas las pantallas que empiezan con ese layout se ven raras". El hero con velo negro y texto sobre el auto choca con el sitio claro y deja la foto turbia. Nuevo patrón, el mismo en las seis páginas con foto (/, /comprar, /importar, /vender, /escaneo, /como-funciona):

- La `<section>` de portada deja de ser `on-dark` y de llevar la foto a sangre con velos. Pasa a fondo `bg-bg` (gris claro), `pt-[calc(var(--lux-nav-h)+2.5rem)] pb-12 sm:pt-[calc(var(--lux-nav-h)+4rem) sm:pb-16 lg:pb-20`, `lux-glow-top`.
- Dentro, `container-lux` con `grid items-center gap-10 lg:grid-cols-12 lg:gap-12`:
  - Columna de texto `lg:col-span-6` (en / `lg:col-span-6`, en /escaneo `lg:col-span-7` porque ya tiene su `InformeDeEjemplo` a la derecha): se conserva TODO el contenido actual (h1 con eyebrow + titular + `display-accent`, párrafo, botones, nota de "Actualizada el…"). El eyebrow, titular y párrafo heredan los tokens claros sin tocar clases.
  - Columna de foto `lg:col-span-6` (`lg:col-span-5` en /escaneo, donde la foto se quita del todo: el informe de ejemplo ocupa ese lugar y la foto no cabe): `<div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-line bg-surface-2 shadow-[var(--lux-shadow)] lg:aspect-[5/4]">` con la MISMA `<Image fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover …">` (mismo `object-position` que hoy). Sin velos. En móvil la foto va ARRIBA del texto (`order-first lg:order-none`).
- Bloques auxiliares de cada portada (selector de caminos en /, PROMESAS en /comprar, cifras 30–60/USD 30k/150 en /importar, tira de confianza en /): se quedan debajo de la rejilla, dentro de la misma sección, en versión clara: panel `grid gap-px overflow-hidden rounded-[22px] border border-line bg-line` con celdas `bg-surface`, `icon-lux` (grafito) donde haya icono; sin `bg-void/60`, `border-white/10`, `backdrop-blur` ni `bg-white/10`.
- `/vender`: las PROMESAS ya están en una `Section tone="bg" padding="tight"` debajo; se quedan, pero la portada pasa a `bg-void` (blanco) para que no salgan dos grises seguidos.
- `Navbar`: todas las páginas pasan a arrancar claras. Cambia el valor por defecto de `tonoInicial` a `"claro"`, deja la prop (sigue funcionando `"oscuro"` por si vuelve una portada con foto a sangre) y quita los `tonoInicial="claro"` explícitos que ya no hacen falta (opcional; no es error dejarlos).
- `HeroShowroom` (/): quitar `min-h-[92svh]` e `items-end`; la portada mide lo que mide el contenido. El selector de 4 caminos va debajo de la rejilla, a todo el ancho del contenedor, 2 columnas en móvil y 4 en `lg`. La tira TRUST debajo, `text-ink-3` con iconos `text-ink`.
- Botones dentro de la portada: `accent` (grafito) para la acción principal, `secondary` para la segunda; en / el primero "Ver stock disponible" pasa a `accent` y "Calcular importación" a `secondary` (una sola acción fuerte por pantalla).
- Comprobar en el navegador a 1280 y 390: la foto se ve entera y nítida, nada de texto sobre foto, sin franjas negras, la barra con logo negro desde el primer píxel.

## 6. Ritmo de secciones: fuera el "documento de Word" (ronda 4, 2026-11-28)

Diagnóstico: las páginas largas son una pila de bloques con la misma anatomía
(etiqueta + titular + párrafo + rejilla o tabla), cada uno en su banda. En
/calculadora son 9 bloques (8.000 px); en /importar, 12 (11.000 px, uno de
ellos con 21 tarjetas iguales). Eso se lee como un informe, no como una web de
marca.

Reglas (valen para todas las páginas públicas):

1. **Tope de 6 bloques** entre la portada y el pie (el cierre `CtaBand` cuenta).
2. **Nunca dos bloques seguidos con la misma forma.** Las formas disponibles:
   portada con foto · tarjetas con foto · dos columnas (texto fijo a la
   izquierda + paneles a la derecha) · panel con pestañas · lista con filetes ·
   acordeón · banda de cierre. Si dos bloques vecinos coinciden, se fusionan.
3. **Dos columnas con texto fijo**: para bloques explicativos largos, el
   titular y el párrafo van en `lg:col-span-4` con `lg:sticky lg:top-24`, y el
   contenido (tablas, pasos, paneles) en `lg:col-span-8`. Así el ojo tiene
   anclaje y no hay cabeceras repetidas.
4. **Pestañas para tablas de referencia** (tributos, comisión, ISC): un único
   `panel-lux` con `role="tablist"`; lo que antes eran tres bandas es un solo
   bloque. Componente nuevo `src/components/ui/Tabs.tsx` (cliente, flechas de
   teclado, `aria-selected`, `aria-controls`, el contenido de cada pestaña se
   recibe ya renderizado desde el servidor como `{ id, label, content }[]`).
5. **Listas con filetes en vez de rejillas de tarjetas** cuando hay más de 6
   ítems: `grid gap-px overflow-hidden rounded-[22px] border border-line
   bg-line` con filas `bg-surface` (en `on-dark`/`tone="dark"`: `bg-white/10`
   y filas `bg-[#121214]`). Una fila = nombre · dato · dato · flecha.
6. **Listas de enlaces largas se recortan**: nunca más de 12 enlaces visibles;
   el resto detrás de un "Ver todos".

### Por página

**/calculadora** (9 → 5)
1. Portada + calculadora: sin cambios.
2. "Cómo se calcula" → `Section tone="dark"`, dos columnas. Izquierda fija:
   eyebrow "Cómo se calcula", titular "Los impuestos van en cascada, no en un
   porcentaje plano" y los tres párrafos actuales. Derecha: `Tabs` con tres
   pestañas: "Cascada de tributos" (el desglose de 6 pasos actual, con el
   total), "Comisión por tramos" (la tabla de tramos + los tres párrafos de
   la antigua sección "Servicio Luxcars") e "ISC por motor" (la tabla de ISC +
   su nota). Las secciones "Servicio Luxcars" e "ISC por tipo de motor"
   desaparecen como bloques propios. Pestaña inicial: la cascada.
3. "Modelos ya calculados y guías" → `Section tone="bg"`, dos columnas:
   izquierda `lg:col-span-8` la lista de modelos como lista con filetes
   (fila: nombre · tipo y motor · flecha), máximo 12 filas y debajo un enlace
   "Ver los 21 modelos" a `/importar#mas-buscados`; derecha `lg:col-span-4`
   las guías como lista vertical con filetes (`GuiasDestacadas` recibe una
   prop `variante="lista"` que devuelve solo el `<ul>` sin `Section`). Las
   secciones "Ya calculados" y "Guías" como bandas propias desaparecen.
4. FAQ (`void`): sin cambios.
5. Cierre `CtaBand` (`bg`, tight): sin cambios.

**/importar** (12 → 8)
1. Portada: sin cambios. 2. `EjemploReal`: sin cambios.
3. `MostSoughtVehiclesSection destino="pagina"`: pasa a formato lista
   (prop nueva `formato="lista"`): lista con filetes de los 21 modelos (fila:
   nombre · categoría y motor · precio EE.UU. · puesto en Lima · flecha), sin
   fotos ni marcadores "Foto por WhatsApp". En la portada (limite=3) sigue
   siendo tarjetas con foto, pero SIN la lista de enlaces "Costo de
   importación por modelo": solo el botón "Ver los 21 modelos".
4. `ImportBand` (4 pasos con foto): sin cambios.
5. "Lo que permite la ley" + "Desde dónde importamos" → UNA `Section
   tone="dark"` con cabecera "Lo que permite la ley y desde dónde traemos" y
   dos columnas: izquierda `lg:col-span-7` las cuatro reglas como lista con
   filetes (icono · título · texto); derecha `lg:col-span-5` los tres orígenes
   como lista con filetes (icono · título · texto). El `description` de la
   cabecera es el actual de "Lo que permite la ley".
6. Transparencia (foto): sin cambios.
7. FAQ: sin cambios.
8. "Recursos" → `Section tone="bg"` que fusiona "Por marca" y `GuiasDestacadas`:
   izquierda `lg:col-span-8` eyebrow "Por marca" + los chips de marcas
   actuales; derecha `lg:col-span-4` eyebrow "Guías" + `GuiasDestacadas
   variante="lista"`. Luego el cierre `CtaBand`.

**/escaneo** (8 → 5)
1. Portada: sin cambios.
2. "Qué revisamos y cómo funciona" → UNA `Section tone="dark"`, dos columnas:
   izquierda `lg:col-span-5` eyebrow "Qué revisamos" + titular actual + los
   ítems de "incluye" como lista con filetes (check · texto); derecha
   `lg:col-span-7` eyebrow "Cómo funciona" + los 4 pasos como lista vertical
   numerada con filetes (número · título · texto). Los `id="incluye"` se
   conservan en la sección fusionada (los enlaces internos apuntan ahí).
3. Precio (`bg`): sin cambios, pero "Lo que el escaneo no es" deja de ser
   banda propia y pasa a ser una nota al pie de esta sección: `<div
   className="mt-8 flex gap-4 rounded-[22px] border border-line bg-surface
   p-5">` con su icono y texto actuales.
4. FAQ (`id="preguntas"`): sin cambios.
5. Cierre: sin cambios.

**/** (10 → 8)
- `MostSoughtVehiclesSection` en la portada: sin la lista de enlaces por
  modelo (ver /importar punto 3).
- `ScanBand` deja de ser banda propia en la portada: `ConsignmentBand`
  renderiza debajo de su tarjeta el mismo enlace de escaneo (`ScanBand`
  acepta `embebida` y devuelve solo el `<Link>` con `mt-6`). En /comprar
  `ScanBand` sigue como banda propia.

**/importar/ruta** (6 → 5)
- "Dos momentos de firma" y "Tu cuenta en luxcars.pe" se fusionan en una
  `Section tone="void"` de dos columnas (firma izquierda `lg:col-span-5`,
  cuenta derecha `lg:col-span-7`), cada columna con su eyebrow y titular
  actuales como `h2` de `text-2xl`.

**/importar/marca/[marca]** (8 → 6) y **/importar/[modelo]** (6): aplicar las
reglas generales: si dos bloques seguidos son "cabecera + tabla/rejilla",
fusionarlos en dos columnas con texto fijo. No tocar textos.

Verificación: cada página debe quedar con ≤ 6 bloques entre portada y pie (en
/importar se admiten 8 por la cantidad de contenido), sin dos bloques
vecinos de la misma forma, y con `npx tsc --noEmit` y `npx eslint src`
limpios. Capturas a 1280 y 390 de /calculadora, /importar, /escaneo y /.

## 7. Dirección de diseño v2 (2026-11-28, noche): de "plantilla" a marca

Tras seis rondas el dueño seguía sin aprobar el resultado y pidió un análisis de
UX/UI de toda la página, no retoques sueltos. Diagnóstico de director de arte
sobre la captura completa de la portada:

- **Franjas cebra**: blanco / gris / negro / gris / blanco en cada sección. Las
  webs de marca (Porsche, BMW, Mercedes) son blancas, con una banda oscura y
  fotografía; separan por aire y filetes, no por color de fondo.
- **Misma cabecera en cada bloque** (etiqueta + H2 de 48 px + párrafo) y luego
  una rejilla. Diez veces en la portada.
- **Tarjetas de auto sobrecargadas**: etiqueta sobre la foto, marca en
  mayúsculas, modelo en dos tonos, tres iconos de datos, filete, etiqueta
  "PRECIO", precio y un botón redondo. Un buscador de Porsche muestra foto,
  nombre y precio.
- **Tipografía toda en 600** y del mismo tamaño: sin jerarquía, sin elegancia.
- **Iconos en botones** y píldoras con icono; eyebrows en mayúsculas en todos
  los bloques.
- **Velos negros al 70–85 %** sobre las fotos: la foto se ve turbia.

Reglas v2 (se aplican a TODO el sitio público; el portal no se toca):

### 7.1 Color y fondos
- `--color-bg` → `#ffffff`. La base es blanca. `--color-surface-2` → `#f4f4f5`
  (campos, celdas), `--color-surface-3` → `#ebebed`. `--color-line` → `#e3e3e6`.
- `Section`: tonos `void` y `bg` = blanco sin borde; `surface` = `#f6f6f7` con
  `border-y` (solo para contacto, marcas y alguna banda de apoyo); `dark` se
  queda. **Una sola banda oscura por página** (más el pie). Nada de alternar
  tonos entre secciones vecinas: se separan con `py` y, si hace falta, un
  `border-t border-line` en la sección.
- Sombra: solo en tarjetas de datos (calculadora, desglose, formulario). Las
  fotos y las tarjetas de auto no llevan sombra ni borde.

### 7.2 Tipografía
- Titulares `font-medium` (500) con `tracking-[-0.02em]`, nunca 600 salvo
  cifras y precios. H1: `text-5xl sm:text-6xl lg:text-7xl`; H2:
  `text-3xl sm:text-4xl lg:text-5xl leading-[1.05]`; H3: `text-xl sm:text-2xl`.
- Cuerpo 17/1.65 `text-ink-2`; apoyo 15/1.6 `text-ink-3`; meta 13 `text-ink-4`.
- `display-accent` (serif) solo en el H1 de la portada; fuera del resto.
- Eyebrow solo en los H1 de portada (lo exige el SEO). `SectionHeader` deja
  de renderizar eyebrow aunque se lo pasen; las páginas pueden seguir pasando la
  prop sin tocarlas.
- Nada de texto en mayúsculas con tracking salvo etiquetas de dato (PRECIO,
  PUESTO EN LIMA) dentro de tarjetas de datos y las cabeceras de tabla.

### 7.3 Geometría
- Radios: `rounded-xl` (12 px) para fotos y campos, `rounded-2xl` (16 px) para
  paneles de datos, `rounded-full` para botones y chips. Reemplazar en todo
  `src/` los `rounded-[22px]`, `rounded-[28px]`, `rounded-lux-lg` por
  `rounded-2xl`, y `rounded-[18px]` por `rounded-xl`. `--radius-lux-lg` = 16px,
  `--radius-lux-xl` = 20px.
- Contenedor 1280 px se queda. Ritmo entre secciones: `py-20 lg:py-28`.

### 7.4 Botones
- `accent`: grafito, texto blanco, sin icono; `primary`: contorno grafito;
  `secondary`: enlace de texto con flecha (`inline-flex gap-2 font-medium
  text-ink underline-offset-4 hover:underline`), sin borde ni fondo. `whatsapp`
  conserva su icono. Quitar los iconos de TODOS los demás botones (calculadora,
  flechas dentro del botón, etc.); la flecha solo va en el enlace de texto.
- Máximo dos acciones juntas: un `accent` y un enlace de texto.

### 7.5 Portada (HeroShowroom)
- Velo: solo `bg-gradient-to-t from-black/70 via-black/25 to-transparent` y
  un segundo `bg-gradient-to-r from-black/55 to-transparent` limitado a la
  mitad izquierda. Fuera el velo superior de 48 px (la barra ya es legible).
- Foto nueva: `/images/portadas/home-porsche-costa.webp`,
  `object-[60%_center]`.
- Texto: eyebrow pequeño sin icono, H1 `font-medium`, párrafo `max-w-lg`, un
  `accent` "Ver stock disponible" + enlace de texto "Calcular importación".
- El selector de cuatro caminos SALE del hero y pasa a una franja blanca justo
  debajo: `border-b border-line`, cuatro celdas `divide-x divide-line`, cada
  una un enlace con `py-5`, título `font-medium text-ink` y detalle
  `text-sm text-ink-3`, flecha a la derecha; sin iconos. La tira de confianza
  desaparece de la portada (ya está en el pie y en cada servicio).

### 7.6 Tarjetas de vehículo (`VehicleCard`, `MostSoughtVehiclesSection`,
"También en stock")
- Sin borde, sin sombra, sin `panel-lux`. Foto `rounded-xl aspect-[4/3]`.
  Debajo, `pt-4`: línea 1 `text-lg font-medium text-ink` con "Marca Modelo
  Versión" en un solo tono; línea 2 `text-sm text-ink-3` "2026 · 6,000 km ·
  Gasolina" sin iconos; línea 3 `mt-2 text-lg font-semibold tabular-nums
  text-ink` con el precio (y "En consignación" al final de la línea 2 si
  aplica). Sin etiqueta "PRECIO", sin filete, sin botón redondo: toda la
  tarjeta es el enlace y el hover aclara la foto (`group-hover:opacity-90`).
- Etiqueta sobre la foto solo cuando el estado NO es disponible ("Reservado",
  "Vendido", "En tránsito"), en esquina superior izquierda, píldora blanca con
  texto grafito. "Con aviso" en los ejemplos de importación se queda igual.
- Ejemplos de importación: línea 2 = "Pickup · gasolina", línea 3 = "desde USD
  79,995 en EE.UU." y a la derecha de la línea 3 "USD 143,671 en Lima" en
  `text-ink` (si hay cálculo). Sin "Ver costo →".

### 7.7 Bloques de servicio (portada y páginas)
- `ImportBand` (4 pasos): fuera las tarjetas. Rejilla de 4 columnas: foto
  `rounded-xl aspect-[4/3]` y debajo número pequeño + título `font-medium` +
  texto. Igual en los 6 pasos de /como-funciona.
- `ConsignmentBand`: deja de ser una tarjeta con borde. Sección de dos columnas
  a sangre dentro del contenedor: foto `rounded-xl` a la izquierda (7/12) y
  texto a la derecha (5/12) centrado verticalmente, con las tres ventajas como
  lista de filetes y un `accent` + enlace de texto.
- `CalculatorTeaser` (dark): se queda, pero el botón "Importación de autos a
  pedido" pasa a enlace de texto.
- `ScanBand`: fila de texto con filete superior e inferior, como está.
- Promesas de hero (/comprar, /vender, /importar cifras): el patrón de banda
  blanca con celdas altas y `divide-x` que ya tiene /vender (tras el hero,
  fuera de la foto). En /importar las tres cifras van en esa banda, no sobre
  la foto.
- `EjemploReal` (/importar): la tarjeta de desglose se queda (dato); la foto
  del Bronco sin borde ni panel.

### 7.8 Fotos
- Nuevas: portada `home-porsche-costa.webp`; /como-funciona
  `como-funciona-sedan-noche.webp`; /importar `importar-puerto-aereo.webp`.
  /vender conserva la Range Rover. Registrar las tres en `docs/FOTOS.md` con
  autor y enlace, como las demás.
- Velos en todas las portadas: máximo `from-black/70` abajo y `/25` en medio;
  nunca `bg-void/85` plano.

### 7.9 Cierre y pie
- `CtaBand`: titular `font-medium`, un `whatsapp` y un enlace de texto; sin
  segundo botón relleno. Se mantiene una sola vez por página.
- Pie: iconos sociales sin círculo; el resto igual.

### 7.10 Verificación
Capturas a 1280 y 390 de /, /comprar, ficha, /importar, /calculadora,
/vender, /escaneo, /como-funciona, /guias y una guía. `npx tsc --noEmit` y
`npx eslint src` limpios. Ninguna página con dos secciones vecinas de tono
distinto salvo la banda oscura; ninguna tarjeta de auto con borde; ningún botón
con icono salvo WhatsApp.

## 8. Dirección final: "showroom boutique" (2026-11-28, madrugada)

Tras la v2 el dueño siguió viendo el sitio "como plantilla de IA". Diagnóstico
honesto: todas las rondas anteriores QUITARON cosas (serif, etiquetas, bandas
oscuras, tarjetas, color, movimiento) y cada vez el dueño lo vio más plano. El
molde "titular sans gigante centrado sobre blanco" es precisamente la señal de
plantilla. La dirección correcta es rica, con contraste y carácter:

- Serif de exhibición (Instrument Serif) en todos los H1/H2 (`display-serif`).
- Etiquetas de sección de vuelta (sin filete).
- Bandas que alternan blanco / gris real (#f4f4f5) / negro con brillo; al menos
  una banda oscura intermedia por página.
- Tarjetas de vehículo con borde, elevación al pasar el cursor, estado sobre la
  foto y zoom que recorta los rótulos impresos en las fotos del stock.
- Selector de caminos como panel de cristal dentro de la portada (con iconos).
- Resultado de la calculadora en panel oscuro.
- Marquesina de marcas en movimiento y a color.
- Emojis eliminados de las descripciones de la ficha al renderizar.

El sistema completo queda documentado como skill del repo en
`.claude/skills/luxcars-diseno/SKILL.md`.

### 8.1 Afinado tras la revisión móvil y de escritorio (28 nov, tarde)

Revisión página por página a 390 px (13 pantallas, capturas `m5-*`/`m6-*`/
`m7-*`) y a 1280 px (`v6-*`/`v7-*`). Lo corregido:

- Ficha: la descripción conserva sus párrafos (`limpiarDescripcion` devuelve
  un párrafo por línea del texto original, sin emojis). La marca sale
  capitalizada (`nombreMarca`: MAZDA → Mazda) en tarjeta, migas, etiqueta,
  barra móvil, descripción SEO y mensaje de WhatsApp.
- /importar: logotipos legibles en la lista de marcas (`h-7 w-14`, alineados a
  la izquierda) y nombre en versalitas cuando no hay SVG (GMC, Land Rover); el
  logo de respaldo en los ejemplos sin foto se limita al 50 % de la tarjeta.
- Ejemplos de importación: los que tienen foto van primero también en
  /importar (antes solo en la portada), para que la rejilla no abra con una
  tarjeta gris.
- /guias: la flecha huérfana pasa a "Leer la guía →" (en escritorio queda solo
  la flecha a la derecha).
- Tablas de las guías (`GuiaLayout`): desplazamiento lateral solo con cuatro
  columnas o más; con menos, el texto envuelve y las cifras (`esCifra`) se
  mantienen en una línea.
- Marquesina de marcas: hueco y logos más compactos en móvil.
- Portadas de subpágina (/comprar, /vender, /importar, /escaneo,
  /como-funciona): velo superior `h-48 from-black/60` para la barra y la
  etiqueta, y etiqueta en `!text-white/75` como en la portada principal.
- /calculadora: la lista de modelos lleva etiqueta y H2 serif como el resto de
  secciones; la columna lateral queda como título sans `text-xl`.

Verificación: `npx tsc --noEmit` limpio; `npx eslint src` sin errores (dos
avisos que ya existen en master: `Navbar` `setOpen` y `services` en
`lib/whatsapp.ts`); rastreo técnico `audit.mjs` sobre 88 vistas: 0 con
problemas (sin errores de consola, sin imágenes rotas, sin desbordes
horizontales, un H1 por página). `/cuenta/registro` de la lista del rastreo
no existe como ruta (tampoco en master): el registro vive en la pestaña
"Crear cuenta" de /cuenta/login.

### 8.2 /calculadora: la herramienta en la primera pantalla (28 nov, noche)

El dueño vio que el formulario empezaba a ~640 px del borde superior en
escritorio ("demasiado espacio, la pantalla inicia muy abajo"). Cambios:

- `SectionHeader` admite `size="section"`: un H1 con el tamaño de los H2 de
  sección (3.5 rem), para páginas-herramienta.
- La cabecera de `CalculatorSection` pasa de centrada a la izquierda, con la
  tira de confianza (gratis, tasas vigentes, desglose, PDF) como lista de dos
  columnas con check a la derecha; en teléfono la tira se oculta.
- `Section padding="tight"` y rejilla `mt-8 lg:mt-10` sin `max-w-6xl`, para
  que cabecera y formulario compartan el borde izquierdo del contenedor.

Resultado medido: el formulario y el panel de resultado empiezan a 411 px en
escritorio (1209 × 1147) y a ~385 px en un teléfono de 375 × 812; el H1 ocupa
dos líneas en ambos.

Segunda pasada ("menos espacio", misma noche):

- Formulario: pasos a `mt-6`, tarjetas de opción de 56 px (`min-h-[3.5rem]`,
  `rounded-xl`), panel `p-6`; la nota "¿Todavía no tienes el auto…?" sale del
  panel y queda como línea pequeña debajo. El panel termina en el paso 4.
- Cabecera: `pt-12` en escritorio en vez de `py-16`, rejilla a `mt-8`.
- Resultado vacío: enlace "Cargar el Ford Bronco Raptor 2026" que precarga el
  ejemplo (`?simular=ford-bronco-raptor`), para que la herramienta se entienda
  sin rellenar nada. `CalculatorSection.basePath` queda tipado como
  `"/" | "/calculadora"`.
- Placeholders: el dueño leyó "65,000" como un dato ya escrito. Regla global
  en `field-lux`: `::placeholder` al 60 % de opacidad; los numéricos llevan
  "Ej." (calculadora, tasación, precio de venta).
- Foto de la Costa Verde solo en la portada de /comprar: se quitó de la banda
  "Transparencia" de /importar (el dueño la vio "duplicada").

Medido: en escritorio (1209 × 1147) el formulario va de 387 a 1015 px, los
cuatro pasos y el resultado entran en la primera pantalla; en teléfono
(375 × 812) empieza a 377 px.

### 8.3 Iconos de vuelta y calculadora definitiva (28 nov, noche)

El dueño pidió reponer TODOS los iconos quitados en la rama ("me gustan los
iconos"). Se compararon los `<Icon>` de master con los de la rama y se
repusieron en 16 archivos: promesas de /comprar y /vender, pasos de /vender y
/escaneo, lista "Lo que el escáner ve", "Lo que el escaneo no es", lista
"Incluido" de /como-funciona, reglas y orígenes de /importar, origen/arancel y
avisos de la página de modelo, botones "Ajustar en la calculadora" / "Ajustar el
cálculo" / "Calcular mi importación", tira de confianza de /calculadora,
"Reiniciar", pin de la portada, consignación con checks, banda de escaneo,
contacto (WhatsApp, correo, oficina) y páginas legales, y los datos de la
tarjeta de auto (año, km, motor, contador de fotos). Regla desde ahora en la
skill: no quitar iconos.

Calculadora: los pasos 1 y 2 vuelven apilados (el dueño no quiso compartir la
fila); cabecera de una línea (H1 2.5 rem), sin etiqueta; placeholders sin
cifras; enlace de ejemplo en el resultado vacío.
