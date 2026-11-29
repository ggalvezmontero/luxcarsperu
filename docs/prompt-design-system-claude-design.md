# Prompt para Claude Design: sistema de diseño de luxcars.pe

Copia desde la línea "---" hasta el final y pégalo en Claude Design. Si puedes
adjuntar archivos, adjunta `public/brand/logo-negro.svg`,
`public/brand/logo-blanco.svg` y dos o tres fotos reales del stock
(`public/images/...`). Lo que devuelva se guarda en el repo como
`DESIGN.md` en la raíz y `src/app/design-tokens.css`; así cualquier otra
sesión de Claude Code puede leerlo y aplicarlo con `/map-design` o a mano.

---

Eres director de diseño de una marca automotriz premium. Vas a crear el sistema
de diseño de **luxcars.pe**, un broker boutique de autos de lujo en Lima, Perú:
stock propio en San Isidro, importación a pedido desde Estados Unidos, venta en
consignación, escaneo pre-compra y una calculadora pública de impuestos de
importación. El cliente compra autos de USD 30,000 a USD 400,000 y juzga la
confianza por la sobriedad: nada de superlativos ni efectos.

## Referencias y tono

- Referencias obligatorias: **porsche.com**, **bmw.com** y **mercedes-benz.com**
  en su versión actual. Lo que queremos copiar de ellas: la fotografía manda,
  tipografía grande con pocos pesos, mucho aire, pocos bloques por página, una
  acción por pantalla, geometría sobria, nada de tarjetas con icono en círculo.
- Lo que NO queremos (son las señales de "hecho con IA" que hoy tiene el
  sitio): etiqueta con filete + titular + párrafo + rejilla de tres tarjetas
  iguales repetida en cada sección; numeritos "01 02 03"; esquinas de 22–28 px
  en todo; iconos de línea por doquier; degradados cromados; un botón en cada
  bloque; fotos genéricas de stock.
- Palabras de marca: sobrio, exacto, de día, premium sin ostentación. La marca
  se escribe **Luxcars** (no LuxCars); el dominio, **luxcars.pe** en minúsculas.

## Restricciones duras

- Tema **claro**. Fondo base blanco roto, texto grafito, un gris de apoyo para
  bandas alternas. Se admite una banda oscura por página como contraste.
- **Sin dorado** y sin acentos de color de marca: el único color saturado es
  el verde oficial de WhatsApp (#25D366) para ese canal, y los semánticos
  (ok / aviso / error / info) con contraste AA sobre claro.
- Tipografía ya elegida y no negociable: **Geist** (sans, variable) para todo;
  **Instrument Serif** cursiva solo como acento de UNA palabra en titulares de
  portada. No propongas otras fuentes.
- El logo es un SVG fijo (adjunto): nunca lo recompongas con texto.
- Todo el contraste de texto debe cumplir WCAG AA (4.5:1 en texto normal).
- Radios: define como máximo tres valores y justifícalos; los botones pueden
  ser píldora, las tarjetas no deben superar 16 px.
- Sombras: una escala de tres niveles, tintadas al fondo, nunca negro puro.
- Breakpoints: móvil 390 px, tablet 768 px, escritorio 1280 px y 1536 px.

## Qué tiene que salir (formato de entrega)

Devuélveme TRES artefactos, en este orden, cada uno completo y listo para pegar.

### 1. `DESIGN.md`

Un documento en Markdown que otra IA pueda leer para implementar sin verte.
Secciones, en este orden y con estos títulos exactos:

1. **Lectura de diseño** (una línea: tipo de página · público · vibra ·
   familia estética).
2. **Principios** (cinco como máximo, cada uno con un "haz / no hagas").
3. **Color**: tabla con nombre semántico, hex, uso, y ratio de contraste
   contra el fondo en el que se usa. Nombres obligatorios (puedes añadir):
   `bg`, `surface`, `surface-2`, `line`, `line-strong`, `ink`, `ink-2`,
   `ink-3`, `ink-4`, `accent` (grafito), `whatsapp`, `ok`, `warn`, `danger`,
   `info`, y el bloque `dark/*` para la banda oscura.
4. **Tipografía**: escala con nombre, tamaño/interlineado por breakpoint
   (390 y 1280), peso y uso. Incluye `display-xl`, `display`, `h1`, `h2`,
   `h3`, `lead`, `body`, `small`, `caption`, `eyebrow`. Regla para el acento
   serif.
5. **Espaciado y retícula**: escala de 4 px, anchos de contenedor, columnas,
   ritmo vertical entre secciones (dos tamaños: normal y compacto) y la regla
   de proximidad (dentro de un grupo vs. entre grupos).
6. **Radios, bordes y elevación**: los tres radios, los dos grosores de borde
   y los tres niveles de sombra con sus valores exactos.
7. **Componentes**: para cada uno, anatomía, variantes, estados (reposo,
   hover, foco, activo, deshabilitado, cargando) y reglas de uso:
   `Button` (primary, secondary, ghost, whatsapp), `NavBar` (sobre foto y
   sobre fondo claro; versión móvil), `Hero` (foto a sangre con texto; y
   variante sin foto), `VehicleCard` (foto 4:3, marca, modelo, año, km,
   motor, precio, estado), `PriceBreakdown` (tabla de desglose de costos con
   total), `Stat` (cifra + etiqueta), `SectionHeader`, `Accordion` (FAQ),
   `Field` (input, select, teléfono con prefijo), `Badge`, `Table`,
   `CtaBand`, `Footer`.
8. **Patrones de página**: estructura recomendada, sección por sección, para
   la portada, la lista de stock, la ficha de vehículo, la página de
   importación y la calculadora. Máximo cinco secciones por página. Indica
   qué sección puede ir en banda oscura.
9. **Fotografía**: encuadres, proporciones, tratamiento (sin velos de color,
   velo oscuro solo para legibilidad de texto, máximo 40 %), qué fotografiar
   del stock real.
10. **Movimiento**: duraciones y curvas para hover, apertura de acordeón,
    aparición al hacer scroll; respeto a `prefers-reduced-motion`.
11. **Accesibilidad**: contraste, foco visible, tamaños de toque, orden de
    encabezados.
12. **Haz / No hagas**: una lista de veinte líneas, concretas.

### 2. `design-tokens.css`

Un bloque `@theme { ... }` de **Tailwind CSS v4** con TODOS los tokens de
color, radio y sombra del documento, con estos prefijos: `--color-*`,
`--radius-*`, `--shadow-*`, `--font-*` (deja `--font-sans` y
`--font-display` como `var(--font-geist-sans)` y
`var(--font-instrument-serif)`), y un bloque `.dark-band { ... }` que
redefine los `--color-*` para la banda oscura. Sin comentarios largos; un
comentario de una línea por grupo.

### 3. `tokens.json`

El mismo contenido en formato W3C Design Tokens (`$type`, `$value`), para
importarlo en Figma.

## Cómo responder

- Primero muestra la "Lectura de diseño" y la paleta, y para ahí: pregúntame
  si voy bien antes de desarrollar el resto. Cuando te diga "sigue", entrega
  los tres artefactos completos.
- Si una restricción choca con una referencia (por ejemplo, Porsche usa un
  rojo de acento y nosotros no tenemos color), respeta la restricción y
  explica en una línea cómo compensas.
- No inventes datos del negocio (precios, plazos, nombres de clientes). Usa
  los que te doy o deja un marcador `{{dato}}`.
- Español de Perú, sin anglicismos innecesarios; nombres de tokens en inglés.
