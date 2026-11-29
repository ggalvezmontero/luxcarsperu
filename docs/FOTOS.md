# Fotos del catálogo — procedencia, licencia y atribución

Respaldo documental de **todas** las fotos que se publican en la sección "Los autos
más buscados" (`src/components/MostSoughtVehiclesSection.tsx`, datos en
`src/data/trendingVehicles.json`).

Si alguna vez llega un reclamo por una foto, este archivo es la defensa: dice de
dónde salió cada imagen, bajo qué licencia, quién la tomó y qué se le modificó.

**Última verificación: 15 de septiembre de 2026.**

---

## Por qué existe este archivo

El catálogo anterior usaba fotos genéricas de Unsplash que **no correspondían al
vehículo**: un 4x4 cualquiera etiquetado "Ford Bronco Raptor", un pickup cualquiera
etiquetado "Tesla Cybertruck". A un cliente que va a gastar USD 100,000 eso le
destruye la credibilidad del negocio.

Se quitaron todas y se reemplazaron solo por fotos que pasan **tres pruebas**,
verificadas una por una:

1. **Es el vehículo correcto.** Modelo y generación confirmados *mirando la
   imagen* y los rasgos que distinguen la versión (emblemas, parrilla, rines,
   suspensión), no confiando en el nombre del archivo ni en la categoría de
   origen. Ese es justamente el error que se está corrigiendo.
2. **La licencia permite uso comercial.** CC0 o CC BY. Se descartaron las salas
   de prensa de los fabricantes y todo lo que dijera "editorial use only".
3. **La URL funciona y el archivo es el que dice ser.** Descarga real con `curl`
   verificando tamaño y dimensiones, no un `HEAD` asumido.

Un vehículo que no pasa las tres se queda **sin foto** (`imageSrc: null`) y la UI
muestra el placeholder "Foto pendiente". Nunca se rellena con una foto genérica.

---

## Tabla maestra

| Vehículo (id) | Fuente | Autor | Licencia | ¿Atribución exigida? | URL de origen |
|---|---|---|---|---|---|
| Ford Bronco Raptor 2026<br>`ford-bronco-raptor` | Wikimedia Commons — `24 Ford Bronco Raptor.jpg` | HJUdall (obra propia) | **CC0 1.0** | No | [File:24 Ford Bronco Raptor.jpg](https://commons.wikimedia.org/wiki/File:24_Ford_Bronco_Raptor.jpg) |
| Toyota Tacoma TRD 2026<br>`toyota-tacoma-trd` | Wikimedia Commons — `24 Toyota Tacoma TRD Pro HV.jpg` | HJUdall (obra propia) | **CC0 1.0** | No | [File:24 Toyota Tacoma TRD Pro HV.jpg](https://commons.wikimedia.org/wiki/File:24_Toyota_Tacoma_TRD_Pro_HV.jpg) |
| Ford F-250 Super Duty 2026<br>`ford-f250-super-duty` | Wikimedia Commons — `24 Ford F-250 Super Duty XLT.jpg` | HJUdall (obra propia) | **CC0 1.0** | No | [File:24 Ford F-250 Super Duty XLT.jpg](https://commons.wikimedia.org/wiki/File:24_Ford_F-250_Super_Duty_XLT.jpg) |
| RAM 3500 Limited 2026<br>`ram-3500-limited` | Wikimedia Commons (originada en Flickr) — `Ram 3500 Limited Longhorn Crew Cab 4x4 Long Box (2026) (55213412374).jpg` | Charles, Port Chester NY (Flickr); subida a Commons por usf1fan2 | **CC0 1.0** | No | [File:Ram 3500 Limited Longhorn…](https://commons.wikimedia.org/wiki/File:Ram_3500_Limited_Longhorn_Crew_Cab_4x4_Long_Box_(2026)_(55213412374).jpg) |
| Toyota Tundra TRD 2026<br>`toyota-tundra-trd` | Wikimedia Commons — `24 Toyota Tundra TRD Pro HV.jpg` | HJUdall (obra propia) | **CC0 1.0** | No | [File:24 Toyota Tundra TRD Pro HV.jpg](https://commons.wikimedia.org/wiki/File:24_Toyota_Tundra_TRD_Pro_HV.jpg) |
| Chevrolet Corvette Z06 Coupé 2026<br>`chevrolet-corvette-z06` | Wikimedia Commons — `25 Chevrolet Corvette Z06.jpg` | HJUdall (obra propia) | **CC0 1.0** | No | [File:25 Chevrolet Corvette Z06.jpg](https://commons.wikimedia.org/wiki/File:25_Chevrolet_Corvette_Z06.jpg) |
| Chevrolet Corvette Stingray C8 2026<br>`chevrolet-corvette-c8-stingray` | Unsplash — `chevrolet-corvette-stingray-coupe-blanco.webp` (desde el 2026-11-06; ese mismo día pasó por una toma azul de un convertible, y antes era una CC BY 4.0 de Commons) | Bennett (@bennett29429) | **Licencia Unsplash** | No | [unsplash.com/photos/…K9PgOhWUzaw](https://unsplash.com/photos/white-sports-car-on-highway-K9PgOhWUzaw) |
| Tesla Cybertruck 2026<br>`tesla-cybertruck` | Wikimedia Commons — `2024 Tesla Cybertruck, front left, 07-27-2024.jpg` | Cutlass (obra propia) | **CC0 1.0** | No | [File:2024 Tesla Cybertruck, front left…](https://commons.wikimedia.org/wiki/File:2024_Tesla_Cybertruck,_front_left,_07-27-2024.jpg) |
| Geely Coolray 2026<br>`geely-coolray-2026` | Wikimedia Commons — `Geely Binyue L 001.jpg` | JustAnotherCarDesigner (obra propia) | **CC0 1.0** | No | [File:Geely Binyue L 001.jpg](https://commons.wikimedia.org/wiki/File:Geely_Binyue_L_001.jpg) |
| Toyota GR Supra MkV Final Edition 2026<br>`toyota-gr-supra-final-edition` | — **SIN FOTO** | — | — | — | — |
| Changan CS55 Plus Híbrido<br>`changan-cs55-plus-hev` | — **SIN FOTO** | — | — | — | — |

---

## Ninguna foto del catálogo obliga a dar crédito

Hasta el 6 de noviembre de 2026 el Corvette Stingray usaba una foto CC BY 4.0
(OWS Photography, Commons), que obligaba a publicar el crédito bajo la tarjeta.
El dueño pidió quitar las líneas de crédito, y la única forma de hacerlo sin
infringir la licencia era cambiar la foto: ahora es una de Unsplash, cuya
licencia permite usarla sin nombrar al autor. Las demás son CC0.

`src/components/CreditoFoto.tsx` sigue ahí: se pinta solo cuando `imageLicense`
lo exige (familia CC BY). Si se vuelve a cargar una foto así, el crédito
reaparece solo. Para que no aparezca, usar CC0, Licencia Unsplash o foto propia.

`buildTrendingVehicles()` en `src/data/trendingVehicles.ts` revienta el build si
una foto con licencia que exige atribución se queda sin `imageCredit` o sin
`imageSourceUrl`. No se puede publicar sin crédito por descuido.

---

## Modificaciones aplicadas a todas las fotos

Todas las licencias usadas (CC0 y CC BY, ninguna con ShareAlike) permiten
modificar y permiten quemar overlays de precio o badges sobre el pixel sin
contagiar la licencia al sitio.

- Recorte a 16:10, el aspecto exacto de la tarjeta.
- Redimensión a 1600 px de ancho máximo.
- Conversión a WebP (todas por debajo de 300 KB; el techo fijado era 400 KB).
- **Eliminación de metadatos EXIF, incluidas coordenadas GPS** de los archivos
  originales. Se verificó que los WebP publicados no llevan EXIF ni ICC.
- Autohospedadas en `public/images/vehiculos/<id>.webp`. **No se hotlinkea a
  `upload.wikimedia.org`**, tal como pide la Wikimedia Foundation.

Solo en la foto del Geely, además:

- Difuminado del portaplacas delantero, que llevaba el nombre chino del modelo
  (缤越 L). En una tarjeta peruana ese texto se lee como otro modelo.
- Difuminado de los rostros de tres personas del público que aparecen al fondo
  del salón. No hay obligación legal (Commons no marca *personality rights*),
  pero es lo correcto en privacidad y no cuesta nada.

Nada se agregó ni se fabricó: solo se recortó y se difuminó.

---

## Salvedades por vehículo (decirlas antes de publicar)

Ninguna de estas invalida la foto — el modelo y la generación son correctos en
todos los casos — pero el dueño debe conocerlas. Por eso **todos** los `imageAlt`
terminan en *"Imagen referencial del modelo, no de la unidad en venta"*: LUX CARS
es broker y no tiene la unidad en patio.

| Vehículo | Salvedad |
|---|---|
| Ford Bronco Raptor | La unidad es **MY2024**. El Bronco Raptor 2026 es el mismo U725 sin cambios de carrocería: el rediseño se pospuso al MY2027 y para 2026 Ford solo sumó colores. En negro y en este ángulo son indistinguibles. |
| Toyota Tacoma TRD | Unidad **MY2024, acabado TRD Pro, color Terra**. Terra era el color exclusivo del TRD Pro 2024; el exclusivo de 2026 es Wave Maker. Generación N400 sin rediseño: chapa, parrilla, rines y suspensión son los del 2026. |
| Ford F-250 Super Duty | Unidad **MY2024, acabado XLT con paquete FX4**. Generación P708 (2023-2026) sin rediseño — verificado contra ford.com, descartando blogs de concesionario que anunciaban una fascia nueva para 2026. El rango de precio de la tarjeta llega hasta Platinum/King Ranch; el XLT está dentro del rango, no en el tope. |
| RAM 3500 Limited | Dos: (a) el acabado real es **Limited Longhorn**, que en la gama RAM es distinto del "Limited" a secas; (b) la unidad es **Cummins turbodiésel**, y la propia tarjeta advierte que el diésel usado no entra a Perú. A tamaño de tarjeta el badge no es legible, pero un cliente que amplíe la foto podría señalarlo. |
| Toyota Tundra TRD | Unidad **MY2024**, acabado TRD Pro. Generación XK70 idéntica al 2026: se comparó contra una foto genuinamente MY2026 y solo cambia el color de pintura. |
| Chevrolet Corvette Z06 | Unidad **MY2025**. El Z06 C8 no tuvo cambio visual entre 2025 y 2026. |
| Chevrolet Corvette Stingray C8 | Tres: (a) es **coupé**, como dice la tarjeta: de perfil se ven el vidrio lateral trasero triangular y la caída continua del portón de vidrio hasta el alerón; el convertible lleva ahí dos jorobas de carrocería y una luneta vertical pequeña. La foto anterior (azul, de Dragon White Munthe) era un convertible con el techo cerrado y se cambió por eso. (b) Carrocería estrecha, parachoques delantero del Stingray y alerón bajo: no es Z06 ni E-Ray. (c) Recorte 16:10 (1 600 × 1 000) de una toma en barrido de 4 800 px; no se ve la placa y el conductor queda como silueta tras el vidrio. Unidad MY2020-2025; el refresh de 2026 fue de interior. |
| Tesla Cybertruck | Unidad **MY2024**. El Cybertruck tiene una sola generación desde su lanzamiento, sin facelift. No se puede distinguir AWD de Cyberbeast en la foto. **Marcas**: CC0 cubre el copyright de la foto, no las marcas "Tesla" y "Cybertruck". El uso es nominativo (ilustrar un vehículo que se intermedia); la tarjeta no debe sugerir patrocinio ni afiliación de Tesla. |
| Geely Coolray | La foto es del **Geely Binyue L**, el modelo donante chino del New Coolray que Geely vende en Perú desde diciembre de 2025. Es el mismo vehículo: coinciden largo (4,380 mm), emblema Geely plateado, parrilla de listones horizontales con marco plateado, faros LED partidos y el color Purple Grey tornasolado de la paleta de lanzamiento peruana. Se descartaron a propósito todos los archivos de `Category:Geely Coolray`, que son el SX11 anterior (parrilla de malla, filete rojo, emblema negro): publicar uno de esos habría repetido el error de Unsplash en versión sutil. |

---

## Vehículos sin foto (y por qué siguen sin foto)

### Toyota GR Supra MkV Final Edition 2026 — candidata **RECHAZADA**

Existía un archivo CC0 en Commons titulado como "Final Edition", con URL y licencia
correctas, y aun así se rechazó:

- El auto de la foto es **rojo mate**, y el Final Edition **nunca se ofreció en rojo
  mate**. La paleta oficial es Absolute Zero, Nocturnal y Renaissance Red 2.0 en
  brillante, más Burnout (blanco mate) y Undercover (negro mate).
- Lleva los *wheel arch flaps* del **GT4 Style Pack**, que solo se ofrece sobre
  Burnout o Undercover. Rojo mate + flaps es una combinación que Toyota nunca
  fabricó.
- El alerón *ducktail* de carbono, el rasgo firma del Final Edition, no es visible.
- La etiqueta "Final Edition" venía del **nombre del archivo**, puesto por un
  concesionario Chrysler-Dodge-Jeep-Ram que recibió el auto en parte de pago.

Lectura más probable: un GR Supra A90 normal con vinilo rojo satinado y piezas de
posventa. Publicarlo bajo "Final Edition" en una tarjeta con precio sería
exactamente el error que se está corrigiendo, y en un catálogo de broker puede
leerse como declaración comercial sobre la versión del vehículo.

**Si se quiere llenar este slot** hay dos caminos honestos: (a) usar esa misma foto
etiquetada solo como "Toyota GR Supra MkV (A90)", sin la palabra *Final Edition* —
la licencia CC0 está limpia y la generación sí está verificada; o (b) buscar una
foto donde se vea el ducktail de carbono y el color sea uno real de la versión.

### Changan CS55 Plus Híbrido — sin candidata

No se encontró ninguna foto con licencia de uso comercial que sea verificablemente
un CS55 Plus híbrido. Se queda en `null`.

---

## Fuentes descartadas (y por qué)

### Prohibidas por contrato

**MarketCheck, Auto.dev, eBay, Autotrader, CarGurus, Cars.com, TrueCar,
AutoTempest y Facebook Marketplace.** Sus términos prohíben textualmente
*"cache, store, index or otherwise persist"* su contenido. Ninguna foto del
catálogo sale de un listado de esas plataformas. Ver la cabecera de
`src/data/trendingVehicles.ts`.

### Salas de prensa de los fabricantes

| Fuente | Por qué no sirve |
|---|---|
| Ford — *From the Road* | "Editorial use only": prohíbe uso comercial sin permiso escrito de Ford. |
| Stellantis North America | "Personal, commercial or any other use of the materials provided from this site is prohibited." Solo periodistas acreditados y solo uso editorial. |
| Chevrolet Pressroom (GM) | Licencia **CC BY-NC 4.0**. El componente *NonCommercial* impide usarla en la web de un broker que cobra por intermediar. |
| Toyota Pressroom | Uso editorial. |
| Tesla | Exige ser *"a member of the news media"* y prohíbe el uso *"for advertising, promotion or otherwise for commercial purposes"*. |
| IMAGIN.studio (renders) | Su licencia prohíbe descargar y cachear en servidor; además la clave de demo entrega marca de agua. |

### Descartes puntuales dentro de Wikimedia Commons

- **Bronco Raptor**: los archivos del "Bronco Raptor 4600" del Salón de Nueva York
  (es el *trophy truck* de carrera, con jaula y calcomanías, no el auto que se
  importa) y dos de Washington DC en CC BY 4.0 con matrícula legible y conductor
  identificable.
- **Corvette Z06**: la categoría `Chevrolet Corvette Z06 C8` de Commons está
  contaminada con Stingray mal clasificados, así que el emblema Z06 se verificó a
  ojo sobre el archivo original en vez de confiar en la categoría.
- **Corvette Stingray**: se descartaron varias CC0 de alta resolución por mostrar
  gente identificable, puertas abiertas en un *car show*, matrícula legible o el
  panel targa quitado (se lee como descapotable).
- **Cybertruck**: se prefirió una CC0 antes que las CC BY-SA 4.0 de mayor
  resolución, porque ShareAlike complica los overlays.
- **RAM 3500**: existe una alternativa CC0 MY2026 en acabado Limited Night Edition,
  descartada por menor resolución y procedencia menos trazable.
- **Geely**: descartado todo `Category:Geely Coolray` por ser la generación
  anterior (SX11), como se explica en la tabla de salvedades.

---

## Cómo agregar una foto nueva sin romper nada

1. Verificar las tres pruebas de arriba. **Mirar la imagen**, no el nombre del archivo.
2. Descargar el original y procesarlo: recorte 16:10, 1600 px de ancho, WebP,
   sin EXIF, por debajo de 400 KB.
3. Guardarlo en `public/images/vehiculos/<id>.webp` — el nombre debe ser el `id`
   exacto del vehículo en `src/data/trendingVehicles.json`.
4. En ese JSON, llenar `imageSrc`, `imageAlt` (descripción real: modelo,
   generación, ángulo, color; nunca un texto genérico), `imageCredit`,
   `imageLicense` e `imageSourceUrl`.
5. Agregar la fila a la tabla maestra de este archivo.
6. `npx tsc --noEmit`. Si la licencia exige atribución y falta el crédito, el
   build revienta a propósito.


---

## Logos de marcas (`public/images/brands/`) — actualizado 2026-09-16

Vectores de Wikimedia Commons, versiones vigentes de cada marca. Son marcas
registradas: se usan solo para identificar a la marca (uso nominativo), nunca
como si Luxcars fuera concesionario oficial. Commons los aloja como dominio
público o CC0 por no alcanzar el umbral de originalidad (texto y formas simples).

| Archivo | Archivo en Commons | Licencia | Fuente |
|---|---|---|---|
| `astonmartin.svg` | Aston Martin wordmark.svg | Public domain | https://commons.wikimedia.org/wiki/File:Aston_Martin_wordmark.svg |
| `audi.svg` | Audi-Logo 2016.svg | Public domain | https://commons.wikimedia.org/wiki/File:Audi-Logo_2016.svg |
| `bentley.svg` | Bentley.svg | CC0 | https://commons.wikimedia.org/wiki/File:Bentley.svg |
| `bmw.svg` | BMW logo (white).svg | Public domain | https://commons.wikimedia.org/wiki/File:BMW_logo_(white).svg |
| `cadillac.svg` | Cadillac Logo 2021.svg | Public domain | https://commons.wikimedia.org/wiki/File:Cadillac_Logo_2021.svg |
| `chevrolet.svg` | Chevrolet-logo.svg | Public domain | https://commons.wikimedia.org/wiki/File:Chevrolet-logo.svg |
| `chrysler.svg` | Chrysler brand logo 2026.svg | Public domain | https://commons.wikimedia.org/wiki/File:Chrysler_brand_logo_2026.svg |
| `dodge.svg` | Dodge 2022 logo.svg | Public domain | https://commons.wikimedia.org/wiki/File:Dodge_2022_logo.svg |
| `ferrari.svg` | Ferrari wordmark vector HQ.svg | Public domain | https://commons.wikimedia.org/wiki/File:Ferrari_wordmark_vector_HQ.svg |
| `ford.svg` | Ford-Logo-Vector.svg | Public domain | https://commons.wikimedia.org/wiki/File:Ford-Logo-Vector.svg |
| `jeep.svg` | Jeep.svg | Public domain | https://commons.wikimedia.org/wiki/File:Jeep.svg |
| `lamborghini.svg` | Lamborghini - logo wordmark (italy, 1963-).svg | Public domain | https://commons.wikimedia.org/wiki/File:Lamborghini_-_logo_wordmark_(italy,_1963-).svg |
| `lexus.svg` | Lexus.svg | Public domain | https://commons.wikimedia.org/wiki/File:Lexus.svg |
| `mclaren.svg` | McLaren Automotive logo.svg | Public domain | https://commons.wikimedia.org/wiki/File:McLaren_Automotive_logo.svg |
| `mercedes.svg` | Mercedes-Benz (2025).svg | Public domain | https://commons.wikimedia.org/wiki/File:Mercedes-Benz_(2025).svg |
| `porsche.svg` | Porsche Wordmark Logo Black.svg | Public domain | https://commons.wikimedia.org/wiki/File:Porsche_Wordmark_Logo_Black.svg |
| `ram.svg` | Ram Trucks 2009 wordmark.svg | Public domain | https://commons.wikimedia.org/wiki/File:Ram_Trucks_2009_wordmark.svg |
| `rangerover.svg` | Range Rover.svg | Public domain | https://commons.wikimedia.org/wiki/File:Range_Rover.svg |
| `rollsroyce.svg` | Rolls royce motorcars logo.svg | Public domain | https://commons.wikimedia.org/wiki/File:Rolls_royce_motorcars_logo.svg |
| `tesla.svg` | Tesla Motors Logo - White.svg | Public domain | https://commons.wikimedia.org/wiki/File:Tesla_Motors_Logo_-_White.svg |
| `toyota.svg` | Toyota Logo.svg | Public domain | https://commons.wikimedia.org/wiki/File:Toyota_Logo.svg |

## Fotos de ambiente

| Archivo | Fuente | Autor | Licencia | Crédito |
|---|---|---|---|---|
| `images/lima/costa-verde-noche.webp` | [unsplash.com/photos/…5YW0c-q4fvM](https://unsplash.com/photos/coastal-city-at-night-with-luminous-car-trails-and-ocean-5YW0c-q4fvM) | paolo candelo (@paolocandelo) | **Licencia Unsplash** | No exigido. Portada de /comprar desde el 2026-11-06: la Costa Verde de noche con el muelle de La Rosa Náutica. Reemplazó a `miraflores-atardecer.jpg` (CC BY 2.0, geezaweezer), que obligaba a publicar el crédito. |

---

## Fotos de los pasos del proceso y de la portada de `/escaneo`

Agregadas el 6 de noviembre de 2026. Viven en `public/images/how/` y se usan
desde `src/lib/fotosProceso.ts` (home, `/como-funciona` y `/escaneo`). Todas se
recortaron a 16:10 (1600 × 1000) y se convirtieron a WebP.

Salen de **Unsplash** bajo la [Licencia Unsplash](https://unsplash.com/license):
uso comercial permitido y **sin atribución obligatoria**, por eso no llevan
crédito en pantalla. Se eligieron solo fotos del catálogo gratuito (no
Unsplash+) y se abrió cada archivo para verificar lo que muestra.

Reemplazan a tres fotos de banco genéricas que se borraron del repositorio
(`purchase.jpg`, un apretón de manos; `customs.jpg`, una firma sobre un
escritorio; `delivery.jpg`, una RAV4 cualquiera) y llenan los dos pasos que no
tenían imagen (Búsqueda e Inspección).

| Archivo | Paso | Qué muestra | Autor | Página de origen |
|---|---|---|---|---|
| `busqueda-patio-suv.webp` | Búsqueda | Fila de SUV Lincoln negras en un patio, al atardecer | Obi | [unsplash.com/photos/JplHTAFLGDQ](https://unsplash.com/photos/black-lincoln-suvs-on-parking-lot-JplHTAFLGDQ) |
| `inspeccion-taller.webp` | Inspección | Mecánico revisando el motor de un Mercedes-Benz en un taller | Dextar Studio | [unsplash.com/photos/XP8o9_Arwqg](https://unsplash.com/photos/mechanic-working-on-a-car-engine-in-a-workshop-XP8o9_Arwqg) |
| `compra-showroom.webp` | Compra | Audi RS en un showroom | Robert Solcan | [unsplash.com/photos/kWeFLzcbafg](https://unsplash.com/photos/audi-rs-5-in-car-dealership-kWeFLzcbafg) |
| `embarque-buque.webp` | Embarque | Buque portacontenedores en mar abierto | Haydn | [unsplash.com/photos/ZT3i-6XW8J8](https://unsplash.com/photos/a-large-cargo-ship-with-lots-of-containers-on-its-back-ZT3i-6XW8J8) |
| `aduanas-puerto-autos.webp` | Aduanas | Vehículos nuevos estacionados en un puerto | PortCalls Asia | [unsplash.com/photos/e_xq6P6NeHE](https://unsplash.com/photos/cars-parked-at-a-port-with-ships-in-the-background-e_xq6P6NeHE) |
| `entrega-llave-auto.webp` | Entrega | Mano con la llave de un Audi frente al auto | Swansway Motor Group | [unsplash.com/photos/tgUdTefRlSw](https://unsplash.com/photos/a-person-holding-a-car-key-in-front-of-a-silver-car-tgUdTefRlSw) |
| `portadas/escaneo-laptop-diagnostico.webp` | Portada de `/escaneo` | Técnico con una laptop de diagnóstico dentro de un auto | Mehmet Talha Onuk | [unsplash.com/photos/dSosKR6g-W8](https://unsplash.com/photos/a-man-sitting-in-a-car-using-a-laptop-computer-dSosKR6g-W8) |

### Portadas a pantalla completa (`public/images/portadas/`)

Desde el 6 de noviembre de 2026 las portadas que ocupan todo el ancho viven en
`public/images/portadas/`, a **2 400 px de ancho**. Una portada se estira
al ancho del monitor: con menos de ~1 900 px se ve pixelada en pantallas grandes
(pasó con `how/shipping.jpg`, de 800 × 600, en `/importar`).

| Archivo | Dónde | Qué muestra | Autor | Licencia | Fuente |
|---|---|---|---|---|---|
| `importar-terminal-contenedores.webp` | Portada de `/importar` | Vista aérea de un terminal de contenedores con grúas. Es la MISMA foto que tenía la portada desde 2025 (`how/shipping.jpg`), ahora a 2 400 px. El dueño rechazó el reemplazo por un camión con Corvette enfundados ("no es representativa"): quería esta, pero nítida. | CHUTTERSNAP | Licencia Unsplash | [unsplash.com/photos/eqwFWHfQipg](https://unsplash.com/photos/intermodal-containers-on-dock-eqwFWHfQipg) |
| `vender-range-rover-casa.webp` | Portada de `/vender` y banda de consignación de la home | Range Rover Sport negra frente al garaje de una casa | Luke Miller | Licencia Unsplash | [unsplash.com/photos/2l4JGCzzP2Q](https://unsplash.com/photos/a-black-range-rover-parked-in-front-of-a-house-2l4JGCzzP2Q) |
| `escaneo-laptop-diagnostico.webp` | Portada de `/escaneo` | La misma foto de antes, a 2 400 px | Mehmet Talha Onuk | Licencia Unsplash | (ver tabla de arriba) |
| `como-funciona-auto-carretera-costera.webp` | Portada de `/como-funciona` | Audi TT negro con los faros encendidos avanzando por una carretera costera al atardecer. Recorte 16:9 (2 400 × 1 350) de la toma original 4:3 bajada a 3 200 px: se cortó el borde derecho para que el auto quede a la derecha del título y no debajo; sin placa visible | Filip Fischer | Licencia Unsplash | [unsplash.com/photos/83yrOkdDnN4](https://unsplash.com/photos/dark-car-driving-on-a-coastal-road-at-dusk-83yrOkdDnN4) |
| `home-porsche-costa.webp` | Portada de la home (desde el 28 de noviembre de 2026; antes `hero/main.jpg`, el Audi R8 en montaña) | Porsche Panamera negro en una carretera costera al atardecer, Malibú. La toma original es vertical (2 400 × 3 600); se recortó una franja 16:9 de 2 000 × 1 125 (desde y = 1 200) que deja la franja naranja del cielo arriba y el auto en el tercio derecho. Se descartó una segunda candidata (sedán de noche) por tener la placa legible | Chris Saran | Licencia Unsplash | [unsplash.com/photos/vvfe4sxHfGA](https://unsplash.com/photos/a-black-porsche-drives-on-a-coastal-road-at-sunset-vvfe4sxHfGA) |

Se retiraron `how/shipping.jpg` (la copia de 800 × 600 de la portada de
`/importar`) y
`timeline/journey.jpg` (Mercedes-AMG GT amarillo, 1 200 × 1 500, sin relación
con vender un auto). Las otras portadas no cambiaron: `hero/main.jpg` (home) y
`lima/costa-verde-noche.webp` (`/comprar`) miden 1 920 px. La de
`/como-funciona` reutilizaba `vehiculos/ford-bronco-raptor.webp` (1 600 px) bajo
un velo del 85 % que casi la tapaba: esa portada es una franja ancha y baja, y
el Bronco, encuadrado para una tarjeta, quedaba cortado por la mitad. Se cambió
por la toma panorámica de la tabla y el velo bajó al 75 %.

**Son ilustrativas del paso, no operaciones de Luxcars.** En cuanto existan
fotos propias (el Corvette en el patio del Callao, una entrega real con permiso
del cliente, un escaneo propio), reemplazan a estas: ver la lista de tomas en
`docs/IMAGENES.md`, sección 4.
