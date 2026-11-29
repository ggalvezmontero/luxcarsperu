# Prompt para una sesión remota (Claude Code en la nube) sobre la rama `tema-claro`

Cómo usarlo: entra a claude.ai/code → **New session** → elige el repositorio
`ggalvezmontero/luxcarsperu` y la rama **`tema-claro`** (si el repositorio no
aparece, conecta la app de GitHub de Claude al repositorio). Pega el texto que
va debajo de la línea. La sesión corre en la nube: esta laptop puede estar
apagada. Cada `git push` a la rama genera un **preview de Vercel** (proyecto
`luxcarspe`) con su propia URL; producción (luxcars.pe) solo cambia cuando
algo llega a `master`.

---

Trabajas en el repositorio `luxcarsperu` (Next.js 16, App Router, Tailwind v4,
React 19), en la rama `tema-claro`. Es el rediseño a tema claro de luxcars.pe,
dirección "showroom boutique". Está completo y verificado; tu trabajo es
continuar afinándolo según lo que te pida, sin tocar producción.

Antes de cambiar nada, lee en este orden:

1. `AGENTS.md` y, como pide, la guía de Next en `node_modules/next/dist/docs/`
   antes de escribir código (esta versión de Next tiene cambios respecto a tu
   entrenamiento).
2. `.claude/skills/luxcars-diseno/SKILL.md`: el sistema visual y las
   decisiones cerradas del dueño. No se vuelven a discutir. Las más
   importantes: portadas con foto a sangre y velo oscuro; marquesina de
   marcas en movimiento y a color; **los iconos se quedan** (nunca quitar un
   icono existente); /importar con rejilla de 21 tarjetas con foto; logo
   siempre el SVG, nunca "LUX CARS" tipeado; la marca se escribe "Luxcars";
   nada de dorado; en la calculadora los pasos van apilados y los
   placeholders no llevan cifras de ejemplo.
3. `docs/plan-tema-claro.md`: historia del rediseño, qué se hizo en cada
   ronda y por qué. Las secciones 8, 8.1, 8.2 y 8.3 describen el estado
   actual.

Reglas de trabajo:

- Trabaja SOLO en la rama `tema-claro` (o en ramas creadas desde ella).
  Nunca hagas merge a `master`, nunca hagas push a `master`, nunca abras un
  PR hacia `master` salvo que yo lo pida de forma explícita en esa sesión.
- Haz commits pequeños con mensajes en español que digan qué cambia para el
  usuario, y haz `git push` a `tema-claro` cuando un cambio esté verificado.
  Cada push publica un preview en Vercel; dime la URL del preview al terminar
  (aparece en el check de GitHub "Vercel" del commit, o en el panel de
  Vercel del proyecto `luxcarspe`).
- Antes de cada push: `npx tsc --noEmit` y `npx eslint src` limpios (hay dos
  avisos heredados de master en `Navbar.tsx` y `lib/whatsapp.ts`; no son
  tuyos). Si puedes, también `npm run build`. Si el entorno no tiene
  `DATABASE_URL`, las páginas con stock usan el respaldo del repositorio: no
  es un error.
- No instales dependencias nuevas ni cambies `next.config`, `package.json`
  o variables de entorno sin decírmelo antes.
- Texto en español peruano, tono directo. Los H1 y los textos marcados como
  SEO no se cambian sin motivo.
- Cuando no puedas ver el resultado en un navegador, descríbeme con precisión
  qué cambió y en qué página, y deja la verificación visual al preview de
  Vercel. Si el entorno sí permite correr `npm run dev` y capturar, revisa
  siempre escritorio (1280 px) y móvil (390 px).
- Si algo que te pido contradice una decisión cerrada de la skill, dímelo en
  una línea y espera mi respuesta antes de hacerlo.

Estado de partida: tipos y lint limpios; rastreo técnico de 88 vistas sin
errores; portada, /comprar, ficha, /importar, /calculadora, /vender,
/escaneo, /como-funciona, guías, FAQ, legales y /cuenta ya en el tema claro.
Pendientes del dueño (no de código): fotos propias de los autos de ejemplo y
resubir las fotos del stock sin el rótulo "EN VENTA".

Empieza confirmándome que leíste los tres documentos y resume en cinco líneas
qué NO vas a tocar. Luego espera mi primer pedido.
