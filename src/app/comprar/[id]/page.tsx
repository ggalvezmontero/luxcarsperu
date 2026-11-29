import type { Metadata } from "next";
import Image from "next/image";
import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { VehicleCard, VehiclePlaceholder } from "@/components/VehicleCard";
import { BarraCompraMovil } from "@/components/comprar/BarraCompraMovil";
import { GaleriaFicha, type FotoFicha } from "@/components/comprar/GaleriaFicha";
import { Badge } from "@/components/ui/Badge";
import { Icon, WhatsAppIcon, type IconName } from "@/components/ui/Icon";
import { LOGO_MODE_CLASS_CLARO, findBrandLogo } from "@/lib/brandLogos";
import { LUXCARS_CONFIG } from "@/lib/config";
import { OG_DEFAULTS, OG_IMAGE, twitterCard } from "@/lib/seo";
import { CATEGORY_LABEL, STATUS_LABEL, getStock, getStockUnitForIsr, type StockVehicle } from "@/lib/stock";
import { CONSIGNMENT_LABEL, isConsignment, nombreMarca } from "@/lib/stockLabels";
import { breadcrumbSchema, vehicleSchema } from "@/lib/structuredData";
import { formatCurrency, formatNumber } from "@/lib/utils";

type Params = { params: Promise<{ id: string }> };

/**
 * Lectura de la unidad, compartida por `generateMetadata` y la página (una sola
 * consulta por render). Usa la variante que LANZA ante un error de la base:
 * así un corte pasajero de Neon da 5xx y no un 404 para un auto que existe, y
 * no se cachea una ficha rota (ver lib/stock.ts). `null` = no existe.
 */
const leerUnidad = cache((id: string) => getStockUnitForIsr(id));

/** Ruta canónica de la ficha: la misma que usa el sitemap. */
function rutaFicha(v: StockVehicle) {
  return `/comprar/${v.slug ?? v.id}`;
}

/** Fotos tal como las pinta la galería (la portada si no hay galería). */
function fotosDeFicha(v: StockVehicle) {
  return v.photos.length ? v.photos : v.coverPhoto?.url ? [{ id: "cover", url: v.coverPhoto.url, alt: v.coverPhoto.alt }] : [];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const v = await leerUnidad(id);
  if (!v) return { title: "Vehículo no encontrado" };

  const title = `${v.title} · Stock en Lima`;
  const description =
    v.description ??
    `${nombreMarca(v.brand)} ${v.model} ${v.year}, ${formatNumber(v.mileageKm)} km. ${isConsignment(v) ? "En consignación, disponible en Lima." : "Disponible en San Isidro, Lima."}`;
  // Open Graph y Twitter repiten el <title> completo (con la plantilla del
  // layout) y la misma descripción. La imagen es la foto principal del auto;
  // sin foto, la imagen genérica del sitio.
  const ogTitle = `${title} | ${LUXCARS_CONFIG.brandName}`;
  const portada = fotosDeFicha(v)[0];
  const imagen = portada?.url
    ? { url: portada.url, alt: portada.alt || v.title }
    : OG_IMAGE;

  return {
    title,
    description,
    // Las unidades de demostración son ficticias: Google ya llegó a indexar
    // fichas demo (comprar/demo-01…06) y un cliente puede aterrizar en un auto
    // que no existe. Con la base configurada no se sirven, pero en cualquier
    // entorno sin base quedan fuera del índice.
    ...(v.isDemo ? { robots: { index: false, follow: false } } : {}),
    alternates: { canonical: rutaFicha(v) },
    openGraph: {
      ...OG_DEFAULTS,
      type: "website",
      url: `${LUXCARS_CONFIG.contact.website}${rutaFicha(v)}`,
      title: ogTitle,
      description,
      images: [imagen],
    },
    twitter: twitterCard(ogTitle, description, [imagen.url]),
  };
}

const STATUS_TONE = { disponible: "ok", reservado: "warn", en_transito: "info", vendido: "neutral" } as const;

export default async function VehiculoPage({ params }: Params) {
  const { id } = await params;
  const v = await leerUnidad(id);
  if (!v) notFound();

  const related = (await getStock(4)).filter((r) => r.id !== v.id).slice(0, 3);
  const photos = fotosDeFicha(v);
  // Solo fotos con URL llegan a la galería; sin ninguna, el marcador de marca.
  const fotosGaleria: FotoFicha[] = photos.flatMap((p) => (p.url ? [{ id: p.id, url: p.url, alt: p.alt ?? "" }] : []));
  const logo = findBrandLogo(v.brand);
  const sold = v.status === "vendido";
  const consigned = isConsignment(v);

  const wa = `https://wa.me/${LUXCARS_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    [
      consigned
        ? `Hola Luxcars, me interesa el ${nombreMarca(v.brand)} ${v.model} ${v.year} que tienen en consignación.`
        : `Hola Luxcars, me interesa el ${nombreMarca(v.brand)} ${v.model} ${v.year} de su stock.`,
      `Referencia: ${(v.slug ?? v.id).toUpperCase()}`,
      "Quisiera coordinar una visita y conocer el precio final.",
    ].join("\n"),
  )}`;

  const specs: { icon: IconName; label: string; value: string }[] = [
    { icon: "calendar", label: "Año", value: String(v.year) },
    { icon: "gauge", label: "Kilometraje", value: `${formatNumber(v.mileageKm)} km` },
    { icon: "fuel", label: "Motor", value: CATEGORY_LABEL[v.category] },
    { icon: "gear", label: "Transmisión", value: v.transmission ?? "—" },
    { icon: "steering", label: "Tracción", value: v.drivetrain ?? "—" },
    { icon: "car", label: "Carrocería", value: v.bodyStyle ?? "—" },
    { icon: "sparkles", label: "Color", value: v.exteriorColor ?? "—" },
    { icon: "mapPin", label: "Ubicación", value: v.location ?? "Lima" },
  ];

  // Datos estructurados: las migas replican las visibles (Stock › Marca
  // Modelo). La ficha `Car` no se emite para unidades de demostración: son
  // ficticias y no deben llegar a Google ni como dato.
  const ruta = rutaFicha(v);
  const jsonLd = [
    ...(v.isDemo
      ? []
      : [vehicleSchema({ vehicle: v, path: ruta, images: photos.flatMap((p) => (p.url ? [p.url] : [])) })]),
    breadcrumbSchema([
      { nombre: "Stock", ruta: "/comprar" },
      { nombre: `${nombreMarca(v.brand)} ${v.model}`, ruta },
    ]),
  ];

  return (
    <div className="flex min-h-screen flex-col">
      {/* `<` escapado: la descripción viene del portal y un "</script>" en ella
          cerraría la etiqueta. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar tonoInicial="claro" />
      <main id="contenido" className="w-full flex-1 pt-[var(--lux-nav-h)] pb-24 lg:pb-0">
        <div className="container-lux py-6 sm:py-8">
          <nav aria-label="Migas de pan" className="flex items-center gap-2 text-sm text-ink-4">
            <Link href="/comprar" className="hover:text-ink">Stock</Link>
            <Icon name="chevronRight" size={14} />
            <span className="text-ink-2">{nombreMarca(v.brand)} {v.model}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Galería */}
            <div className="lg:col-span-7">
              {fotosGaleria.length ? (
                <GaleriaFicha fotos={fotosGaleria} titulo={v.title}>
                  {/* Sobre la foto todas llevan fondo oscuro: el verde del estado
                      se perdía contra una foto clara (visto con el Bronco). */}
                  <Badge tone={STATUS_TONE[v.status]} dot onPhoto>{STATUS_LABEL[v.status]}</Badge>
                                    {v.isDemo ? <Badge tone="warn" onPhoto>Demostración</Badge> : null}
                </GaleriaFicha>
              ) : (
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <VehiclePlaceholder brand={v.brand} logo={logo} large />
                  <div className="absolute left-4 right-4 top-4 flex flex-wrap gap-2">
                    <Badge tone={STATUS_TONE[v.status]} dot onPhoto>{STATUS_LABEL[v.status]}</Badge>
                                        {v.isDemo ? <Badge tone="warn" onPhoto>Demostración</Badge> : null}
                  </div>
                </div>
              )}
            </div>

            {/* Ficha de compra (sticky en desktop) */}
            <aside className="lg:col-span-5 lg:row-span-2">
              <div className="panel-lux p-6 sm:p-7 lg:sticky lg:top-[calc(var(--lux-nav-h)+1.5rem)]">
                <div className="flex items-center gap-3">
                  {logo ? (
                    <span className="flex h-8 w-8 items-center justify-center overflow-hidden">
                      <Image src={logo.src} alt="" width={28} height={28} className={`h-7 w-7 object-contain ${LOGO_MODE_CLASS_CLARO[logo.mode]}`} />
                    </span>
                  ) : null}
                  <p className="text-sm font-medium text-ink-3">{nombreMarca(v.brand)}</p>
                </div>
                <h1 className="mt-3 text-3xl font-medium leading-tight tracking-[-0.02em] text-ink">
                  {v.model}{v.trim ? <span className="text-ink-3"> {v.trim}</span> : null}
                </h1>
                <p className="mt-1 text-sm text-ink-3">{v.year} · {formatNumber(v.mileageKm)} km · {CATEGORY_LABEL[v.category]}</p>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-ink-4">Precio</p>
                  <p className="mt-1 text-4xl font-semibold tabular-nums tracking-tight text-ink">
                    {v.price !== null ? formatCurrency(v.price, "en-US", v.currency) : "A consultar"}
                  </p>
                  {v.priceNegotiable ? <p className="mt-1 text-xs text-ink-4">Precio negociable</p> : null}
                </div>

                <div id="cta-ficha" className="mt-6 grid gap-3">
                  {sold ? (
                    <Button variant="secondary" size="lg" disabled className="w-full">Unidad vendida</Button>
                  ) : (
                    <Button href={wa} variant="whatsapp" size="lg" className="w-full" data-ga-cta="vehiculo_whatsapp">
                      <WhatsAppIcon size={20} />
                      {v.status === "reservado" ? "Avisarme si se libera" : "Coordinar visita"}
                    </Button>
                  )}
                  <Button href="/vender#tasacion" variant="secondary" size="lg" className="w-full" data-ga-cta="vehiculo_parte_de_pago">
                    Entregar mi auto como parte de pago
                  </Button>
                </div>

                {consigned ? (
                  <div className="mt-6 rounded-2xl border border-line bg-surface-2 p-4">
                    <p className="flex items-center gap-2 text-sm font-medium text-ink">
                      <Icon name="handshake" size={15} />
                      {CONSIGNMENT_LABEL}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                      Este auto es de un cliente que nos lo confió para venderlo. Luxcars verifica historial y documentos, coordina la visita con el dueño y acompaña la transferencia hasta la tarjeta de propiedad.
                    </p>
                  </div>
                ) : null}

                <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm text-ink-3">
                  <li className="flex items-center gap-2"><Icon name="fileCheck" size={16} className="text-silver" />{consigned ? "Con placa y transferencia acompañada por Luxcars" : "Nacionalizado, con placa y transferencia incluida"}</li>
                  <li className="flex items-center gap-2"><Icon name="eye" size={16} className="text-silver" />{consigned ? "Se ve y se maneja en Lima, con cita coordinada" : "Se ve y se maneja en San Isidro"}</li>
                  <li className="flex items-center gap-2"><Icon name="shield" size={16} className="text-silver" />Historial y documentos a la vista antes de la visita</li>
                </ul>
                <p className="mt-5 text-xs leading-relaxed text-ink-4">
                  Precio referencial sujeto a verificación presencial. Ref. {(v.slug ?? v.id).toUpperCase()}.
                </p>
              </div>
            </aside>
            <div className="lg:col-span-7">
              {/* Especificaciones */}
              <h2 className="mt-10 text-xl font-semibold text-ink">Especificaciones</h2>
              <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
                {specs.map((s) => (
                  <div key={s.label} className="bg-surface p-4">
                    <dt className="flex items-center gap-1.5 text-xs text-ink-4">
                      <Icon name={s.icon} size={14} />
                      {s.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>

              {v.highlights.length ? (
                <>
                  <h2 className="mt-10 text-xl font-semibold text-ink">Destacados</h2>
                  <ul className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                    {v.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-3 bg-surface px-4 py-3.5 text-sm text-ink-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ok/15 text-ok">
                          <Icon name="check" size={13} strokeWidth={2.5} />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              {v.description ? (
                <>
                  <h2 className="mt-10 text-xl font-semibold text-ink">Descripción</h2>
                  <div className="mt-3 max-w-2xl space-y-3 text-pretty text-base leading-relaxed text-ink-2">
                    {limpiarDescripcion(v.description).map((parrafo, i) => (
                      <p key={i}>{parrafo}</p>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>

        {related.length ? (
          <section className="w-full border-t border-line bg-white py-20 lg:py-28">
            <div className="container-lux">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">También en stock</h2>
                <Button href="/comprar" variant="secondary" size="sm">Ver todo</Button>
              </div>
              <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => <VehicleCard key={r.id} vehicle={r} />)}
              </div>
            </div>
          </section>
        ) : null}
        {!sold ? (
          <BarraCompraMovil
            precio={v.price !== null ? formatCurrency(v.price, "en-US", v.currency) : "Precio a consultar"}
            detalle={`${nombreMarca(v.brand)} ${v.model} ${v.year} · ${formatNumber(v.mileageKm)} km`}
            href={wa}
            etiqueta={v.status === "reservado" ? "Avisarme" : "WhatsApp"}
            objetivoId="cta-ficha"
          />
        ) : null}
      </main>
      <Footer />
    </div>
  );
}

/**
 * Las descripciones se pegan desde WhatsApp y traen emojis (✅ 📍) como
 * viñetas. En la ficha se muestran sin ellos; el texto original se conserva
 * en la base para el portal.
 */
function limpiarDescripcion(texto: string): string[] {
  return texto
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, " ")
    .split(/\n+/)
    .map((linea) => linea.replace(/\s{2,}/g, " ").trim())
    .filter(Boolean);
}
