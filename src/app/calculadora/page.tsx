/**
 * Calculadora de importación en su propia página (/calculadora).
 *
 * POR QUÉ EXISTE: la calculadora es el activo del sitio y solo vivía como un
 * ancla de la portada (`/#calculator`). Un ancla no es una URL: la búsqueda
 * "calculadora importación de autos Perú" no tenía página que la respondiera,
 * y en Google esa búsqueda la ocupan simuladores de otros países porque no hay
 * ninguna peruana (estudio del 2026-11-10, docs/marketing).
 *
 * Es la MISMA calculadora de la portada (`CalculatorSection`), no una copia:
 * mismo motor, mismos presets, mismo estimado compartido. La portada la
 * conserva; esta página le suma lo que una búsqueda necesita: un H1 con la
 * búsqueda, qué calcula, con qué tasas y un ejemplo resuelto.
 *
 * Ningún número se escribe a mano: las tasas salen de `src/core/pricing` y el
 * ejemplo se recalcula con el motor cada vez que la página se regenera.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorSection } from "@/components/CalculatorSection";
import { CtaBand } from "@/components/CtaBand";
import { GuiasDestacadas } from "@/components/guias/GuiasDestacadas";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/Button";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Tabs, type Pestaña } from "@/components/ui/Tabs";
import { BrokerModule } from "@/core/modules/BrokerModule";
import { PRICING_CONFIG, currentYearInLima, oldestImportableModelYear } from "@/core/pricing/pricingConfig";
import {
  USED_ISC_RATE,
  VEHICLE_CATEGORIES,
  gasolineNewIscRate,
} from "@/core/pricing/vehicleCategories";
import { simulationPresets } from "@/data/trendingVehicles";
import { LUXCARS_CONFIG } from "@/lib/config";
import { cotizarEjemplo, rutaModelo, tienePaginaPropia } from "@/lib/importExamples/modelo";
import { getImportExamplesForIsr } from "@/lib/importExamples/servidor";
import { OG_DEFAULTS, twitterCard } from "@/lib/seo";
import { ORGANIZATION_ID, breadcrumbSchema } from "@/lib/structuredData";
import { formatCurrency, formatPercentage, formatRate } from "@/lib/utils";

const { contact, brandName } = LUXCARS_CONFIG;

const RUTA = "/calculadora";
const TITLE = "Calculadora de importación de autos a Perú";
/* SEO (2026-11-10): variantes "simulador de importación", "calcular impuestos
   SUNAT", "cuánto cuesta importar un carro de USA a Perú" en la descripción. */
const DESCRIPTION =
  "Simulador gratis: calcula cuánto cuesta importar y nacionalizar un auto o carro de Estados Unidos a Perú con los impuestos SUNAT (ad valorem, ISC, IGV), flete, seguro y servicio. Resultado al instante, sin dejar tu correo.";
const OG_TITLE = `${TITLE} | ${brandName}`;

/** Igual que /importar: el portal pide regenerar al guardar un ejemplo. */
export const revalidate = 86400;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: RUTA },
  openGraph: {
    ...OG_DEFAULTS,
    type: "website",
    url: `${contact.website}${RUTA}`,
    title: OG_TITLE,
    description: DESCRIPTION,
  },
  twitter: twitterCard(OG_TITLE, DESCRIPTION),
};

export default async function CalculadoraPage() {
  const { vehiculos } = await getImportExamplesForIsr();
  const cotizables = vehiculos.filter(tienePaginaPropia);
  const anioActual = currentYearInLima();
  const { igvRate, ipmRate, percepcionRates, adValoremByOrigin, usedMaxAgeYears } = PRICING_CONFIG;
  const variacion = formatPercentage(LUXCARS_CONFIG.services.finalRangeVariance, "es-PE", 1);

  // Ejemplo resuelto: el primer ejemplo cotizable de la lista del dueño.
  const ejemplo = cotizables
    .map((v) => ({ v, r: cotizarEjemplo(v, anioActual) }))
    .flatMap(({ v, r }) => (r.kind === "ready" ? [{ v, e: r.estimate }] : []))[0];

  const pasos = ejemplo
    ? [
        {
          n: "1",
          titulo: "Valor CIF",
          formula: "Precio + flete + seguro",
          monto: ejemplo.e.cif,
          nota: `${formatCurrency(ejemplo.e.input.priceMiami)} + ${formatCurrency(ejemplo.e.freight)} + ${formatCurrency(ejemplo.e.insurance)}. Es la base de todos los tributos.`,
        },
        {
          n: "2",
          titulo: `Ad valorem ${formatPercentage(ejemplo.e.adValoremRate)}`,
          formula: "Sobre el CIF",
          monto: ejemplo.e.adValorem,
          nota: "0% solo si el vehículo es nuevo, originario de Estados Unidos y llega con certificado de origen. En cualquier otro caso, 6%.",
        },
        {
          n: "3",
          titulo: `ISC ${formatPercentage(ejemplo.e.iscRate)}`,
          formula: "Sobre CIF + ad valorem",
          monto: ejemplo.e.isc,
          nota: "Depende del motor y de si el vehículo es nuevo o usado. La tabla está más abajo.",
        },
        {
          n: "4",
          titulo: `IGV ${formatRate(igvRate)} + IPM ${formatRate(ipmRate)}`,
          formula: "Sobre CIF + ad valorem + ISC",
          monto: ejemplo.e.igv + ejemplo.e.ipm,
          nota: "El 18% de siempre, con su composición legal vigente.",
        },
        {
          n: "5",
          titulo: "Costos de aduana",
          formula: "Monto fijo por vehículo",
          monto: ejemplo.e.customsFee,
          nota: "El despacho en el Callao. No entra en la base de ningún tributo.",
        },
        {
          n: "6",
          titulo: "Servicio Luxcars",
          formula: `Comisión de ${formatRate(ejemplo.e.brokerFeeRate)} sobre el costo puesto en Lima`,
          monto: ejemplo.e.brokerFee + ejemplo.e.documentHandlingFee,
          nota: `Inspección, compra, logística y trámite. La tasa depende del tramo en que cae el costo (la tabla está más abajo)${ejemplo.e.documentHandlingFee > 0 ? `, más el cargo fijo de Fast Track de ${formatCurrency(ejemplo.e.documentHandlingFee)}` : ""}. Incluye el IGV de nuestros honorarios. Ya está dentro del estimado: no aparece como cargo nuevo al final.`,
        },
      ]
    : [];

  /* La escala de la comisión, tramo por tramo, leída de la configuración. */
  const tramos = BrokerModule.tiers();
  const filasComision = tramos.map((t, i) => ({
    tramo:
      t.upTo === null
        ? `Por encima de ${formatCurrency(t.from)}`
        : i === 0
          ? `Hasta ${formatCurrency(t.upTo)}`
          : `De ${formatCurrency(t.from)} a ${formatCurrency(t.upTo)}`,
    tasa: formatRate(t.rate),
  }));
  const comisionMinima = formatCurrency(PRICING_CONFIG.brokerFeeMinimum);
  const primerTramo = tramos[0];
  const ultimoTramo = tramos[tramos.length - 1];

  const filasIsc = VEHICLE_CATEGORIES.map((c) => ({
    motor: c.label,
    nuevo:
      c.newIscRate !== null
        ? formatRate(c.newIscRate)
        : `${formatRate(gasolineNewIscRate(1400))} hasta 1,400 cc · ${formatRate(gasolineNewIscRate(1500))} hasta 1,500 cc · ${formatRate(gasolineNewIscRate(2000))} por encima`,
    usado: c.usedImportAllowed ? formatRate(USED_ISC_RATE) : "Importación prohibida",
  }));

  const preguntas: { pregunta: string; respuesta: string }[] = [
    {
      pregunta: "¿Cuánto cuesta nacionalizar un auto en Perú?",
      respuesta: `Depende de tres cosas: el precio del vehículo, dónde se ensambló y qué motor tiene. Un vehículo nuevo paga ad valorem de 0% o ${formatRate(adValoremByOrigin.otro)}, ISC de 0% a 20% según el motor, y ${formatRate(igvRate + ipmRate)} entre IGV e IPM, cada uno sobre la base que dejó el anterior. La calculadora aplica esa cascada con tus datos y te da la cifra exacta.`,
    },
    {
      pregunta: "¿La calculadora es gratis? ¿Tengo que dejar mis datos?",
      respuesta:
        "Es gratis y no pide correo ni teléfono. El resultado completo, con el desglose línea por línea, sale en pantalla. Puedes descargarlo en PDF o compartirlo con un enlace.",
    },
    {
      pregunta: "¿Qué tan exacto es el resultado?",
      respuesta: `El rango final se mueve ±${variacion}. Los tributos son tasas fijas y no cambian. Lo que varía es el tipo de cambio del día, el flete del mes y el valor que SUNAT acepte como base imponible.`,
    },
    {
      pregunta: "¿Sirve para carros usados?",
      respuesta: `Sí. Marca "Usado" y la calculadora aplica ISC de ${formatRate(USED_ISC_RATE)} y ad valorem de ${formatRate(adValoremByOrigin.otro)}. También te avisa si el vehículo no puede entrar: un usado no puede tener más de ${usedMaxAgeYears} años desde su año modelo (en ${anioActual}, del ${oldestImportableModelYear(anioActual)} en adelante) y el diésel usado está prohibido.`,
    },
    {
      pregunta: "¿Qué es la percepción del IGV y por qué sale aparte?",
      respuesta: `Es un adelanto del IGV que SUNAT cobra al importar y que luego se recupera como crédito fiscal. No es un costo, pero sí es efectivo que hay que tener el día del despacho: ${formatRate(percepcionRates.recurrenteNuevo)} para un importador recurrente con vehículo nuevo, ${formatRate(percepcionRates.usado)} en usados y ${formatRate(percepcionRates.primeraImportacion)} en una primera importación. Por eso la calculadora muestra dos cifras: el costo real y el efectivo necesario.`,
    },
    {
      pregunta: "¿Cuánto cobra Luxcars por el servicio?",
      respuesta: `Una comisión por tramos sobre el costo del auto puesto en Lima (CIF, tributos y aduana): ${formatRate(primerTramo.rate)} si el costo llega hasta ${formatCurrency(primerTramo.upTo ?? 0)}, y tasas menores en cada tramo siguiente, hasta ${formatRate(ultimoTramo.rate)} por encima de ${formatCurrency(ultimoTramo.from)}. La tasa del tramo se aplica sobre todo el costo: cuanto más caro el auto, menor el porcentaje. El mínimo es ${comisionMinima}, porque la inspección, la compra, el embarque y el trámite cuestan lo mismo para cualquier auto. La comisión incluye la inspección previa y el IGV de nuestros honorarios, y ya está dentro del resultado de la calculadora.`,
    },
    {
      pregunta: "¿El resultado incluye placas?",
      respuesta:
        "Sí. La cifra es el vehículo puesto en Lima: comprado, inspeccionado, embarcado, nacionalizado y con placas.",
    },
    {
      pregunta: "¿Desde qué precio importan?",
      respuesta: `Desde ${formatCurrency(LUXCARS_CONFIG.services.minimumVehiclePrice)} de precio en Estados Unidos. Por debajo de ese monto los costos fijos del proceso pesan demasiado sobre el valor del vehículo y la calculadora lo indica.`,
    },
  ];

  const pestañas: Pestaña[] = [
    ...(ejemplo
      ? [
          {
            id: "cascada",
            label: "Cascada de tributos",
            content: (
              <>
                <ol className="divide-y divide-line">
                  {pasos.map((p) => (
                    <li key={p.n} className="flex gap-4 p-5 sm:p-6">
                      <span className="w-6 shrink-0 pt-0.5 text-base font-semibold tabular-nums text-ink-4">
                        {p.n}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h3 className="text-base font-semibold text-ink">{p.titulo}</h3>
                          <p className="text-base font-semibold tabular-nums text-ink">{formatCurrency(p.monto)}</p>
                        </div>
                        <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-ink-4">{p.formula}</p>
                        <p className="mt-2 text-sm leading-relaxed text-ink-3">{p.nota}</p>
                      </div>
                    </li>
                  ))}
                  <li className="flex flex-wrap items-center justify-between gap-4 bg-surface-2 p-5 sm:p-6">
                    <p className="text-base font-semibold text-ink">Costo final puesto en Lima, con placas</p>
                    <p className="text-2xl font-semibold tabular-nums tracking-tight text-ink">{formatCurrency(ejemplo.e.finalEstimate)}</p>
                  </li>
                </ol>
                <p className="border-t border-line px-5 py-4 text-xs leading-relaxed text-ink-4 sm:px-6">
                  Aparte, la percepción del IGV ({formatRate(ejemplo.e.percepcionRate)}, {formatCurrency(ejemplo.e.percepcion)}): un adelanto recuperable que se paga el día del despacho.
                </p>
              </>
            ),
          },
        ]
      : []),
    {
      id: "comision",
      label: "Comisión por tramos",
      content: (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[20rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-[11px] uppercase tracking-[0.12em] text-ink-4">
                  <th scope="col" className="px-5 py-4 font-semibold sm:px-6">Tramo del costo puesto en Lima</th>
                  <th scope="col" className="px-5 py-4 text-right font-semibold sm:px-6">Tasa del tramo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filasComision.map((f) => (
                  <tr key={f.tramo}>
                    <th scope="row" className="px-5 py-4 font-medium text-ink sm:px-6">{f.tramo}</th>
                    <td className="px-5 py-4 text-right tabular-nums text-ink-2 sm:px-6">{f.tasa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-4 border-t border-line p-5 text-pretty text-sm leading-relaxed text-ink-3 sm:p-6">
            <p>
              El costo puesto en Lima es el valor CIF más los tributos y los costos de aduana, antes de la comisión. El cargo de Fast Track va aparte y no entra en la base.
            </p>
            <p>
              Comisión mínima: {comisionMinima}. La inspección, la compra, el embarque y el trámite cuestan lo mismo para cualquier auto, y el mínimo cubre ese trabajo en los vehículos de menor valor. Todas las cifras de la comisión incluyen IGV: no se suma nada al final.
            </p>
            {ejemplo ? (
              <p>
                En el ejemplo de arriba, el {ejemplo.v.name} tiene un costo puesto en Lima de {formatCurrency(ejemplo.e.brokerFeeBase)}, así que paga {formatRate(ejemplo.e.brokerFeeRate)}: {formatCurrency(ejemplo.e.brokerFee)} de comisión.
              </p>
            ) : null}
          </div>
        </>
      ),
    },
    {
      id: "isc",
      label: "ISC por motor",
      content: (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-[11px] uppercase tracking-[0.12em] text-ink-4">
                  <th scope="col" className="px-5 py-4 font-semibold sm:px-6">Motor</th>
                  <th scope="col" className="px-5 py-4 font-semibold">ISC si es nuevo</th>
                  <th scope="col" className="px-5 py-4 font-semibold sm:px-6">ISC si es usado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filasIsc.map((f) => (
                  <tr key={f.motor}>
                    <th scope="row" className="px-5 py-4 font-medium text-ink sm:px-6">{f.motor}</th>
                    <td className="px-5 py-4 tabular-nums text-ink-2">{f.nuevo}</td>
                    <td className="px-5 py-4 tabular-nums text-ink-2 sm:px-6">{f.usado}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="border-t border-line p-5 text-sm leading-relaxed text-ink-3 sm:p-6">
            Un híbrido suave de 48 V no cuenta como híbrido para el ISC: tributa como gasolina. Antes de comprar confirmamos la versión exacta con el VIN de la unidad.
          </p>
        </>
      ),
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": `${contact.website}${RUTA}#calculadora`,
      name: TITLE,
      url: `${contact.website}${RUTA}`,
      description: DESCRIPTION,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      inLanguage: "es-PE",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      provider: { "@id": ORGANIZATION_ID },
    },
    breadcrumbSchema([
      { nombre: "Inicio", ruta: "/" },
      { nombre: "Calculadora de importación", ruta: RUTA },
    ]),
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar tonoInicial="claro" />
      <main id="contenido" className="w-full flex-1 pt-[var(--lux-nav-h)]">
        <CalculatorSection
          presets={simulationPresets(vehiculos)}
          basePath={RUTA}
          // Mismo texto que TITLE: el <span> solo cambia la tipografía.
          titulo={
            <>
              Calculadora de importación de autos a Perú
            </>
          }
          tituloComo="h1"
          // En teléfono la descripción ya dice lo esencial; la tira de confianza
          // solo desde sm, para que el formulario entre en la primera pantalla.
          bajoTitulo={
            <ul key="garantias" className="hidden shrink-0 grid-cols-2 gap-x-6 gap-y-1.5 text-[13px] text-ink-3 lg:grid">
              {[
                { icon: "check" as const, texto: "Gratis y sin registro" },
                { icon: "fileCheck" as const, texto: "Tasas SUNAT vigentes" },
                { icon: "calculator" as const, texto: "Desglose línea por línea" },
                { icon: "share" as const, texto: "PDF y enlace para compartir" },
              ].map((g) => (
                <li key={g.texto} className="flex items-center gap-2">
                  <Icon name={g.icon} size={15} className="shrink-0 text-ink-3" />
                  {g.texto}
                </li>
              ))}
            </ul>
          }
        />

        <Section tone="dark">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="self-start lg:sticky lg:top-24 lg:col-span-4">
              <SectionHeader
                eyebrow="Cómo se calcula"
                title={
                  <>
                    Los impuestos van en cascada, no en un porcentaje plano
                  </>
                }
              />
              <div className="mt-6 space-y-4 text-pretty text-base leading-relaxed text-ink-2">
                <p>
                  Importar un auto a Perú no cuesta un porcentaje fijo sobre el precio. Cada tributo se calcula sobre el valor en aduana más los tributos anteriores, así que el orden importa y el resultado cambia mucho de un vehículo a otro.
                </p>
                <p>
                  La calculadora aplica esa cascada tal como la liquida un agente de aduana, con las tasas vigentes de SUNAT. Es la misma herramienta con la que cotizamos internamente.
                </p>
                {ejemplo ? (
                  <p>
                    Aquí tienes el cálculo resuelto para{" "}
                    <Link href={rutaModelo(ejemplo.v.id)} className="font-semibold text-ink underline underline-offset-4">
                      {ejemplo.v.name}
                    </Link>
                    , con un precio de compra de {formatCurrency(ejemplo.e.input.priceMiami)}.
                  </p>
                ) : null}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-8">
              <Tabs className="panel-lux overflow-hidden" pestañas={pestañas} inicial={ejemplo ? "cascada" : "comision"} />
            </div>
          </div>
        </Section>

        <Section tone="void">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <p className="eyebrow mb-4">Los más pedidos</p>
              <h2 className="display-serif text-4xl leading-[1.04] text-ink sm:text-5xl lg:text-[3.5rem]">
                Cuánto cuesta importar los modelos más pedidos
              </h2>
              <p className="mt-4 max-w-2xl text-pretty text-[17px] leading-[1.65] text-ink-2">
                Cada uno con su precio en Estados Unidos, sus tributos y el costo final puesto en Lima.
              </p>
              {cotizables.length > 0 ? (
                <>
                  <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
                    {cotizables.slice(0, 12).map((o) => (
                      <li key={o.id} className="bg-surface">
                        <Link
                          href={rutaModelo(o.id)}
                          className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2 sm:px-6"
                        >
                          <span className="min-w-0 flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
                            <span className="block text-base font-semibold leading-snug text-ink">{o.name}</span>
                            <span className="mt-0.5 block text-sm text-ink-3 sm:mt-0 sm:text-right">{o.segment}</span>
                          </span>
                          <Icon name="arrowRight" size={18} className="shrink-0 text-silver transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/importar#mas-buscados"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4"
                  >
                    Ver los 21 modelos
                    <Icon name="arrowRight" size={16} />
                  </Link>
                </>
              ) : null}
            </div>
            <div className="lg:col-span-4">
              <h2 className="text-xl font-medium text-ink">
                Entiende cada línea del cálculo
              </h2>
              <GuiasDestacadas variante="lista" compacta />
            </div>
          </div>
        </Section>

        <Section tone="bg">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeader eyebrow="Dudas comunes" title="Preguntas sobre la calculadora" />
              <Button href="/importar" variant="secondary" className="mt-6">
                Importación de autos a pedido
              </Button>
            </div>
            <div className="lg:col-span-8">
              <div className="divide-y divide-line border-y border-line">
                {preguntas.map((item, i) => (
                  <details key={item.pregunta} className="group" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
                      <h3 className="text-base font-medium">{item.pregunta}</h3>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center text-ink-3 transition-transform duration-300 group-open:rotate-45 group-open:text-ink">
                        <Icon name="close" size={18} className="rotate-45" />
                      </span>
                    </summary>
                    <p className="pb-6 pr-12 text-base leading-relaxed text-ink-2">{item.respuesta}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section tone="void" padding="tight">
          <CtaBand
            title="¿Ya tienes el número?"
            text="Mándanos el modelo y la versión. Te devolvemos unidades reales en dealers de Estados Unidos con el costo final por escrito."
            message="Hola Luxcars, usé la calculadora y quiero una cotización por escrito."
          />
        </Section>
      </main>
      <Footer />
    </div>
  );
}
