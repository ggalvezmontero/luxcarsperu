---
name: luxcars-diseno
description: Sistema visual de luxcars.pe ("showroom boutique", tema claro, 2026-11-28). Úsalo antes de tocar cualquier página o componente público: tokens, tipografía serif de exhibición, ritmo de bandas, tarjetas de auto, botones, fotos y las decisiones que el dueño ya tomó y no se vuelven a discutir.
---

# Sistema visual de luxcars.pe

Dirección: **showroom boutique de día**. Blanco de base, bandas grises y negras
que alternan, fotografía grande, serif de exhibición en los titulares, Geist en
todo lo demás. Rico y con contraste, no minimalista: cada vez que el sitio se
hizo más "limpio" (sin tarjetas, sin bandas, sin color), el dueño lo rechazó.

## Decisiones cerradas por el dueño (no volver a proponer lo contrario)

- Portadas con **foto a sangre y velo oscuro**, texto encima. NO hero partido
  con la foto en tarjeta.
- Marquesina de marcas **en movimiento y a color**.
- Botones **conservan los iconos con significado** (WhatsApp, calculadora,
  PDF); solo se quitan las flechas dentro de botones rellenos.
- /importar muestra los 21 modelos en **rejilla de tarjetas con foto**, no en
  lista.
- /importar conserva la foto de contenedores en su portada.
- Nada de dorado. El acento es grafito; WhatsApp va en su verde oficial.
- Logo siempre el SVG (`public/brand/logo-negro.svg` sobre claro,
  `logo-blanco.svg` sobre foto). Nunca "LUX CARS" tipeado.
- La marca se escribe "Luxcars"; el dominio, "luxcars.pe".

## Tokens (`src/app/globals.css`, `@theme`)

- Fondos: `void` #ffffff · `bg` #f4f4f5 (banda gris) · `surface` #ffffff ·
  `surface-2` #efeff1 (campos) · `surface-3` #e6e6e9.
- Filetes: `line` #e3e3e6 · `line-strong` #9d9da6.
- Texto: `ink` #111114 · `ink-2` #45454c · `ink-3` #4f4f57 · `ink-4` #66666f.
- Ámbito oscuro: utilidad `on-dark` re-declara todos los tokens; dentro de ella
  `text-ink` es blanco, `panel-lux` e `icon-lux` recuperan su versión cromada y
  `.btn-accent` pasa a blanco sólido.
- Radios: 12 px (`rounded-xl`) fotos y campos; 16 px (`rounded-2xl`) tarjetas;
  píldora en botones y chips.

## Tipografía

- Titulares H1/H2: utilidad `display-serif` (Instrument Serif 400,
  tracking -0.015em). H1 `text-5xl sm:text-6xl lg:text-[5.25rem]`; H2 vía
  `SectionHeader` (`text-4xl sm:text-5xl lg:text-[3.5rem]`).
- `display-accent`: la MISMA serif en cursiva para UNA palabra del H1 de la
  portada. No en H2.
- Etiqueta (`eyebrow`): 11 px, 600, tracking 0.18em, mayúsculas, `ink-4`,
  sin filete. Va encima de los H1 y de los H2 de sección.
- Cuerpo 17 px / 1.65 `ink-2`; apoyo 15 px `ink-3`; meta 13 px `ink-4`.
- Nada de texto en mayúsculas con tracking fuera de etiquetas, cabeceras de
  tabla y rótulos de dato (PRECIO, PUESTO EN LIMA).

## Ritmo de bandas (`Section` en `src/components/ui/Section.tsx`)

Tonos: `void` blanco · `bg` gris · `surface` blanco con filetes · `dark`
negro con brillo (`on-dark`). Las secciones vecinas **alternan de tono**; el
contraste separa, no los bordes. Cada página lleva al menos una banda `dark`
en el medio (la sección con más datos o con foto) además del cierre `CtaBand`
y el pie. Padding normal `py-20 lg:py-28`.

## Componentes

- **Tarjeta de vehículo** (`VehicleCard`, ejemplos de importación): tarjeta
  blanca `rounded-2xl border border-line`, hover que la eleva con sombra
  `0 28px 56px -28px`; foto 4:3 con `scale-[1.12]` (recorta el logo y el
  rótulo "EN VENTA" impresos en las fotos verticales del stock) y zoom suave
  al pasar el cursor; `Badge onPhoto` con el estado; cuerpo `p-5`: nombre
  `text-lg font-medium`, línea de datos `text-sm ink-3`, filete, precio
  `text-xl font-semibold tabular-nums` + "Ver ficha →".
- **Hero**: `min-h-[90svh]`, foto a sangre, velos `from-black/80 via-black/30`
  abajo y `from-black/60` a la izquierda, eyebrow blanco/70, H1 serif blanco,
  un `accent` + un enlace de texto; en la portada el selector de cuatro caminos
  es un panel de cristal (`bg-white/15 backdrop-blur border-white/15`, celdas
  `bg-black/50`, `icon-lux`).
- **Botones** (`Button`): `accent` grafito sólido (CTA principal, uno por
  pantalla); `primary` contorno; `secondary` enlace de texto con flecha
  automática; `whatsapp` verde. Sobre foto (`on-dark`) `accent` es blanco.
- **Paneles de datos** (`panel-lux`): blanco, filete, sombra suave. Solo para
  datos: calculadora, desglose, formularios, informe, tablas. El resultado de la
  calculadora va en panel **oscuro** (`on-dark bg-[#0a0a0b]`).
- **Iconos**: el dueño los quiere y lo dijo dos veces (28 nov): NUNCA quitar un
  icono que ya existe. Van en `icon-lux` delante de cada ítem de las listas de
  beneficios, pasos, reglas y contacto; en los datos de la tarjeta de auto
  (calendario, odómetro, motor, contador de fotos); en los botones con
  significado (WhatsApp, calculadora, PDF, reiniciar) y en la tira de confianza
  de la calculadora. Dentro de `on-dark`, `icon-lux` sale cromado.
- **Marquesina**: `BrandsMarquee`, 21 logos a color, animación CSS.
- **Cookies**: barra inferior de una línea.

## Fotos

- Portadas en `public/images/portadas/` a 2 400 px, documentadas en
  `docs/FOTOS.md` con autor y licencia (Unsplash o CC0; nunca CC BY).
- Unsplash bloquea `curl`: la URL directa del CDN se saca abriendo la página en
  el navegador integrado y leyendo `og:image` / la primera `<img>`.
- Las fotos del stock son posts verticales 1080×1350 con rótulos; la tarjeta
  los recorta con el zoom. En la galería de la ficha se ven completas.

## Verificación

`npx tsc --noEmit` y `npx eslint src` (no `npm run lint`, se cuelga con los
worktrees). Capturas con Puppeteer desde el scratchpad
(`node shot.mjs <url> <prefijo> 1280 900` y `390 844`); Chrome `--screenshot`
no sirve por el `svh` del hero. Tras cambiar `globals.css` o clases nuevas,
tocar el archivo CSS y esperar la recompilación antes de capturar: Turbopack
sirvió CSS viejo más de una vez.

## Páginas-herramienta (calculadora)

Cabecera de una línea: H1 serif a 2.5 rem, subtítulo corto y la tira de
confianza (con iconos) a la derecha; sin etiqueta. Formulario y resultado
entran en la primera pantalla (formulario desde ~200 px en escritorio). Los
pasos van APILADOS, uno debajo de otro: el dueño rechazó poner "¿Nuevo o
usado?" y "Motor" en la misma fila. Los placeholders no llevan cifras de
ejemplo (el dueño las leyó como datos ya escritos); `::placeholder` va al 60 %.
