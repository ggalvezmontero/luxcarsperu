import { currentYearInLima } from "@/core/pricing/pricingConfig";
import { cotizarEjemplo, rutaCalculadora, rutaModelo, tienePaginaPropia } from "@/lib/importExamples/modelo";
import { getImportExamplesForIsr } from "@/lib/importExamples/servidor";
import { formatCurrency } from "@/lib/utils";
import { LOGO_MODE_CLASS_CLARO, findBrandLogo } from "@/lib/brandLogos";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./Button";
import { CreditoFoto } from "./CreditoFoto";
import { Icon } from "./ui/Icon";
import { Section, SectionHeader } from "./ui/Section";

function priceLabel(min: number, max: number) {
  return min === max
    ? formatCurrency(min, "en-US")
    : `${formatCurrency(min, "en-US")} – ${formatCurrency(max, "en-US")}`;
}

type Props = {
  limite?: number;
  verTodosHref?: string;
  eyebrow?: string;
  titulo?: string;
  descripcion?: string;
  id?: string;
  tone?: "bg" | "void" | "surface";
  /**
   * A dónde lleva una tarjeta.
   * - `calculadora` (por defecto): abre la calculadora de la portada con los
   *   datos del modelo. Es lo que toca en la home, donde la calculadora está
   *   justo debajo. Debajo de las tarjetas va una línea de enlaces de texto a
   *   la página de cada modelo, para que Google las alcance desde la portada.
   * - `pagina`: lleva a la página del modelo (`/importar/<id>`), con el número
   *   ya calculado. Es lo que toca en /importar, que no tiene calculadora.
   */
  destino?: "calculadora" | "pagina";
  /**
   * `tarjetas` (por defecto): tarjetas con foto. `lista`: lista con filetes,
   * una fila por modelo (nombre, categoría, precio en EE.UU. y puesto en
   * Lima), sin fotos. Es lo que toca en /importar, donde son los 21 modelos.
   */
  formato?: "tarjetas" | "lista";
};

/**
 * Catálogo de referencia: modelos que más nos piden importar, con precio
 * referencial de EE.UU. Al tocar una tarjeta se abre la calculadora con los
 * datos cargados o la página del modelo, según `destino`.
 *
 * Los autos salen de la base (se editan en /portal/ejemplos) con la lista del
 * repositorio como respaldo: ver `lib/importExamples/servidor.ts`. Lo que NO
 * sale de la base, a propósito, es todo lo demás: los títulos de la sección,
 * los enlaces y el marcado de la tarjeta se quedan acá, iguales para cualquier
 * fuente, porque este bloque posiciona en Google.
 */
export async function MostSoughtVehiclesSection({
  limite,
  verTodosHref,
  eyebrow = "Los más pedidos",
  titulo = "Ejemplos con precio real de referencia",
  descripcion,
  id = "mas-buscados",
  tone = "bg",
  destino = "calculadora",
  formato = "tarjetas",
}: Props = {}) {
  const { vehiculos: todos } = await getImportExamplesForIsr();
  // Primero los que tienen foto: una tarjeta gris con el logo de la marca no
  // puede ser lo primero que se ve del catálogo, ni en la portada ni en
  // /importar. Entre los que tienen foto se conserva el orden de la base.
  const ordenados = [...todos].sort((a, b) => Number(Boolean(b.imageSrc)) - Number(Boolean(a.imageSrc)));
  const vehiculos = limite ? ordenados.slice(0, limite) : ordenados;
  const aPagina = destino === "pagina";
  const anioActual = currentYearInLima();
  const textoDescripcion =
    descripcion ??
    (aPagina
      ? "Toca un modelo para ver su precio en Estados Unidos, los tributos y el costo final puesto en Lima."
      : "Toca un modelo y la calculadora se abre con sus datos para ver el costo puesto en Lima.");

  return (
    <Section id={id} tone={tone} className="border-t border-line">
      <SectionHeader
        eyebrow={eyebrow}
        title={titulo}
        description={textoDescripcion}
        action={
          verTodosHref ? (
            <Button href={verTodosHref} variant="secondary">
              Ver los {todos.length} modelos
            </Button>
          ) : undefined
        }
      />

      {formato === "lista" ? (
        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
          <li
            aria-hidden
            className="hidden grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)_auto] gap-6 bg-surface-2 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-4 lg:grid"
          >
            <span>Modelo</span>
            <span>Categoría y motor</span>
            <span className="text-right">Precio EE.UU. (ref.)</span>
            <span className="text-right">Puesto en Lima</span>
            <span className="w-[18px]" />
          </li>
          {vehiculos.map((v) => {
            const vaAPagina = aPagina && tienePaginaPropia(v);
            const cotizado = tienePaginaPropia(v) ? cotizarEjemplo(v, anioActual) : null;
            const enLima = cotizado?.kind === "ready" ? formatCurrency(cotizado.estimate.finalEstimate, "en-US") : null;
            return (
              <li key={v.id} className="bg-surface">
                <Link
                  href={vaAPagina ? rutaModelo(v.id) : rutaCalculadora(v.id)}
                  scroll={vaAPagina ? undefined : false}
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-5 py-4 transition-colors hover:bg-surface-2 sm:px-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:gap-6"
                >
                  <span className="min-w-0">
                    <span className="block text-base font-semibold leading-snug text-ink">{v.name}</span>
                    <span className="mt-0.5 block text-sm text-ink-3 lg:hidden">{v.segment}</span>
                  </span>
                  <Icon name="arrowRight" size={18} className="shrink-0 text-silver transition-transform group-hover:translate-x-1 lg:order-last" />
                  <span className="hidden text-sm text-ink-3 lg:block">{v.segment}</span>
                  <span className="col-span-2 grid grid-cols-2 gap-4 lg:contents">
                    <span className="block lg:text-right">
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-ink-4 lg:hidden">
                        {v.priceBasis === "lista-peru" ? "Precio lista Perú" : "Precio EE.UU. (ref.)"}
                      </span>
                      <span className="block text-sm font-semibold tabular-nums text-ink-2">{priceLabel(v.priceMinUsd, v.priceMaxUsd)}</span>
                    </span>
                    <span className="block lg:text-right">
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-ink-4 lg:hidden">Puesto en Lima</span>
                      <span className="block text-sm font-semibold tabular-nums text-ink">{enLima ?? "—"}</span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        // En móvil, una fila deslizable (nueve tarjetas apiladas eran 4,000 px);
        // desde sm, la rejilla de siempre.
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {vehiculos.map((v) => {
            const noConviene = v.importViability === "no-conviene-importar";
            const advertencia = v.importViability === "importable-con-advertencia";
            // Un ejemplo que no se puede cotizar no tiene página propia: se
            // queda con el enlace de siempre.
            const vaAPagina = aPagina && tienePaginaPropia(v);
            const cotizado = tienePaginaPropia(v) ? cotizarEjemplo(v, anioActual) : null;
            const enLima = cotizado?.kind === "ready" ? formatCurrency(cotizado.estimate.finalEstimate, "en-US") : null;
            return (
              <div key={v.id} className="flex w-[82%] shrink-0 snap-start flex-col sm:w-auto sm:shrink">
                <Link
                  href={vaAPagina ? rutaModelo(v.id) : rutaCalculadora(v.id)}
                  scroll={vaAPagina ? undefined : false}
                  className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgba(17,17,20,0.28)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                    {v.imageSrc ? (
                      <Image
                        src={v.imageSrc}
                        alt={v.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-surface-2">
                        {/* Sin foto: el logo de la marca en gris, sin texto. El
                            marcador "Foto por WhatsApp" era una señal de borrador. */}
                        {(() => {
                          const marca = v.calculator?.brand ?? v.name.split(" ")[0];
                          const logo = findBrandLogo(marca);
                          return logo ? (
                            <Image src={logo.src} alt="" width={120} height={60} unoptimized className={`h-10 w-auto max-w-[50%] object-contain opacity-40 ${LOGO_MODE_CLASS_CLARO[logo.mode]}`} />
                          ) : (
                            <span className="text-sm font-medium text-ink-4">{marca}</span>
                          );
                        })()}
                      </div>
                    )}
                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      {noConviene ? <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#111114]">No conviene</span> : null}
                      {advertencia ? <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#111114]">Con aviso</span> : null}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-medium leading-snug tracking-[-0.01em] text-ink">{v.name}</h3>
                    <p className="mt-1 text-sm text-ink-3">{v.segment}</p>
                    <p className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line pt-4 text-base [margin-top:1.25rem]">
                      <span className="font-semibold tabular-nums text-ink">
                        {v.priceBasis === "lista-peru"
                          ? `${priceLabel(v.priceMinUsd, v.priceMaxUsd)} lista Perú`
                          : `desde ${formatCurrency(v.priceMinUsd, "en-US")} en EE.UU.`}
                      </span>
                      {enLima ? (
                        <span className="text-sm font-medium tabular-nums text-ink">{enLima} en Lima</span>
                      ) : null}
                    </p>
                  </div>
                </Link>
                <CreditoFoto
                  credito={v.imageCredit}
                  licencia={v.imageLicense}
                  fuenteUrl={v.imageSourceUrl}
                  className="mt-2 px-1"
                />
              </div>
            );
          })}
        </div>
      )}
    </Section>
  );
}
