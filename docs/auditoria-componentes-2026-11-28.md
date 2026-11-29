# Auditoría componente por componente: qué delata "MVP / hecho con IA"

Fecha: 2026-11-28. Rama `tema-claro`. Criterio: las señales de "diseño generado"
del `design-review` (plantilla repetida, tarjetas iguales, iconos en círculo,
numeritos, texturas, fotos de stock) frente a la referencia Porsche / BMW
(fotografía propia, tipografía, aire, pocos elementos). Severidad: P1 cambia la
percepción de toda la web; P2 se nota en varias páginas; P3 detalle.

| # | Componente (archivo) | Qué delata MVP | Severidad | Cambio propuesto |
|---|---|---|---|---|
| 1 | Fotografía (hero y bandas) | Fotos de Unsplash: Audi R8 en montaña, terminal de contenedores, Range Rover frente a casa. Ninguna es un auto de Luxcars. | **P1** | Sesión de fotos propia en San Isidro con 3 autos del stock (3/4 frontal, lateral, detalle), mismo encuadre y luz. Hasta entonces, usar las fotos reales que ya hay en el stock (CX-5, Expedition, Cupra) en portada y bandas. Es tarea del dueño; lo demás se puede hacer hoy. |
| 2 | `SectionHeader` + `eyebrow` (`ui/Section.tsx`, `globals.css`) | Etiqueta en mayúsculas con filete + titular + párrafo, idéntico en cada bloque. Es el molde de "tesis". | **P1** | Quitar el filete del eyebrow en todo el sitio; eyebrow solo cuando aporta (una por página como mucho). Titulares más grandes (`text-4xl lg:text-5xl`), párrafo de apoyo en `text-lg text-ink-2 max-w-xl`. |
| 3 | `icon-lux` (círculo grafito con icono) | Aparece en promesas, pasos, listas, contacto, selector del hero: el "icono en círculo" es la señal más citada de diseño generado. | **P1** | Fuera de listas de texto. Se queda solo en el selector de caminos del hero. Las listas pasan a texto con filete y, si hace falta marca, un número pequeño en tabular. |
| 4 | `panel-lux` como contenedor universal | Todo va en tarjeta con sombra: promesas, pasos, FAQ, contacto, pagos. | **P1** | Reservar la tarjeta para datos (precio, desglose, formulario, ficha). Contenido editorial sin tarjeta: filetes finos y aire. Máximo dos tipos de contenedor por página. |
| 5 | `display-accent` (serif cursiva) | Se usa en casi todos los titulares: "a Perú", "en cascada", "hoy en Lima", "paso a paso". Repetido deja de ser acento. | P2 | Solo en el h1 de cada portada. Quitarlo de h2 y de la calculadora. |
| 6 | `lux-glow-top`, `glow-lux`, `lux-grid-bg` | Resplandor radial en cada banda y rejilla de líneas en el `CtaBand`: texturas de plantilla. | P2 | Eliminar las tres utilidades. Fondos planos; el contraste lo dan blanco / gris / negro. |
| 7 | `CtaBand` | Banda negra con rejilla, dos botones centrados y titular genérico. Aparece al final de todas las páginas. | P2 | Una sola banda de cierre con foto propia a sangre y una frase; un botón. O quitarla en páginas que ya tienen contacto. |
| 8 | `BrandsMarquee` | Marquesina infinita de logos. Porsche o BMW no la usan; grita "landing de plantilla". | P2 | Fila estática de 8 logos en gris sobre blanco, sin animación, solo en portada. |
| 9 | `ImportBand` / pasos con "01, 02, 03" | Numeritos en píldora sobre las fotos y en tarjetas. | P2 | Quitar las píldoras. Si hace falta orden, el número va en el titular ("1. Compra verificada"). |
| 10 | `MostSoughtVehiclesSection` (tarjetas) | Marcador "Foto por WhatsApp" con icono de cámara en gris en la mitad de las tarjetas. | P2 | No mostrar en la portada modelos sin foto; en /importar ya es lista. Donde no haya foto, fondo liso con el logo de la marca, sin texto. |
| 11 | `HeroShowroom` (portada) | Eyebrow con pin, dos botones iguales de peso, selector de 4 celdas con icono, tira de 4 "promesas" con iconos. Cuatro capas de elementos sobre la foto. | P2 | Un titular, una frase, un botón grafito y un enlace de texto. Selector sin iconos (texto + flecha). Tira de promesas fuera del hero. |
| 12 | Cabecera de guía (`GuiaLayout`) | La "respuesta corta" en tarjeta negra parece un aviso del sistema; el título flota sin estructura. | P2 | Sin tarjeta: la respuesta como entradilla editorial de `text-xl` bajo el título, con un filete a la izquierda y las cifras en negrita. El índice lateral se queda. |
| 13 | `CookieBanner` | Tarjeta grande abajo a la izquierda que tapa contenido en todas las capturas. | P2 | Barra inferior de una línea a todo el ancho, 56 px, texto + dos enlaces de texto, sin tarjeta. |
| 14 | `Button` | Píldoras en todo; `secondary` con borde fino gris apenas se ve; tres botones juntos en /vender. | P3 | Un `accent` por pantalla; `secondary` con borde `ink`; nunca más de dos botones juntos. Radio 999 se queda (es coherente). |
| 15 | `Badge` ("DISPONIBLE", "EN CONSIGNACIÓN", "CON AVISO") | Dos o tres píldoras apiladas sobre cada foto. | P3 | Una sola etiqueta por foto (estado); "consignación" pasa a la ficha. |
| 16 | `FAQSection` / acordeón | Icono "+" en círculo con borde. | P3 | "+" sin círculo, alineado a la derecha; filetes entre preguntas, sin tarjeta exterior. |
| 17 | `ContactSection` | Tres tarjetas con icono en círculo (WhatsApp, correo, oficina) junto al formulario. | P3 | Lista de texto con filetes: etiqueta pequeña + dato grande. Formulario como única tarjeta. |
| 18 | `Footer` | Correcto. Iconos sociales en círculo con borde. | P3 | Iconos sin círculo. |
| 19 | `ScrollAnimation` | Entrada con desplazamiento en nueve bloques de la portada. | P3 | Solo opacidad, 200 ms, o quitarla. |
| 20 | `VehicleCard` | Bien resuelta. Única señal: sello "EN VENTA" diminuto sobre la foto (parece incrustado en la imagen). | P3 | Comprobar si el sello está en el archivo de la foto; si es del componente, quitarlo. |
| 21 | Tipografía general | Todo en Geist 400/600 a tamaños parecidos; falta jerarquía fuerte. | P2 | Escala con saltos claros: h1 56–72, h2 36–44, cuerpo 17, pie 13. Peso 500 para titulares de tarjeta, 600 solo en h1/h2. |
| 22 | Radios | 22–28 px en tarjetas, 18 px en listas, 999 en botones y chips. | P3 | Dos radios: 12 px (contenedores) y 999 (botones y chips). |

## Orden propuesto (un bloque, captura, tu visto bueno, luego el resto)

1. **Sistema** (afecta a todo): #2 eyebrow y titulares, #3 iconos fuera de listas, #4 tarjetas solo para datos, #6 quitar texturas, #22 radios. Se prueba en **/importar** y se te enseña antes de replicar.
2. **Portada**: #11 hero, #8 marquesina, #9 numeritos, #10 placeholders, #7 cierre.
3. **Guías**: #12 cabecera.
4. **Detalles**: #13 cookies, #14–#19.
5. **Fotos propias** (#1): lo que más cambia la percepción y depende de ti.
