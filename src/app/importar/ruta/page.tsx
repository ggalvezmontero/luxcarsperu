import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Section, SectionHeader } from "@/components/ui/Section";
import { LUXCARS_CONFIG } from "@/lib/config";
import {
  CABECERA_PAGOS_RUTA,
  CUENTA_RUTA,
  DINERO_RUTA,
  FIRMAS_RUTA,
  PAGOS_RUTA,
  PASOS_RUTA,
  PDF_RUTA,
} from "@/lib/rutaAPedido";
import { OG_DEFAULTS, twitterCard } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";

/* ---------------------------------------------------------------------------
   Hoja de ruta del cliente que contrata la importación a pedido: qué pasa, qué
   paga, qué firma y qué ve en su cuenta. Es la página que el asesor deja al
   cliente después de la cita (y la versión web del PDF de una página).
   `/como-funciona` responde "cómo importar un auto a Perú" con los seis pasos
   operativos; esta responde a quien ya va a contratar y quiere saber cómo se
   maneja su dinero. Títulos distintos para que Google no las confunda.
   ------------------------------------------------------------------------- */
const TITULO = "Importación a pedido: pasos, pagos y firmas";
const DESCRIPCION =
  "Lo que vive el cliente que importa un auto con Luxcars: cinco pasos, cinco pagos, una sola visita a la notaría, una cuenta separada para su dinero y el seguimiento desde su cuenta en luxcars.pe.";
const OG_TITLE = `${TITULO} | ${LUXCARS_CONFIG.brandName}`;
const { deliveryWindows, contact } = LUXCARS_CONFIG;

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: "/importar/ruta" },
  openGraph: {
    ...OG_DEFAULTS,
    type: "website",
    url: `${contact.website}/importar/ruta`,
    title: OG_TITLE,
    description: DESCRIPCION,
  },
  twitter: twitterCard(OG_TITLE, DESCRIPCION),
};


export default function RutaAPedidoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <BreadcrumbJsonLd
        items={[
          { nombre: "Importar", ruta: "/importar" },
          { nombre: "Ruta a pedido", ruta: "/importar/ruta" },
        ]}
      />
      <Navbar tonoInicial="claro" />
      <main id="contenido" className="w-full flex-1">
        <section className="relative isolate w-full overflow-hidden bg-void lux-glow-top pt-[calc(var(--lux-nav-h)+3rem)] pb-12 sm:pt-[calc(var(--lux-nav-h)+4rem)] sm:pb-16">
          <div className="container-lux relative grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
            <h1>
              <span className="eyebrow">Importación a pedido</span>{" "}
              <span className="mt-3 block max-w-3xl text-balance display-serif text-4xl leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
                Tu ruta, paso a paso
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base text-ink-2 sm:text-lg">
              Cinco pasos, cinco pagos y una sola visita a la notaría. Pagas todo a una sola cuenta
              separada, salvo los tributos, que van directo a SUNAT, y ves cada movimiento desde tu cuenta en luxcars.pe.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
              <Button href={PDF_RUTA} variant="accent" size="lg" data-ga-cta="ruta_pdf">
                <Icon name="download" size={18} />
                Descargar en una página (PDF)
              </Button>
              <Button href="/calculadora" variant="secondary" size="lg" data-ga-cta="ruta_calculadora">
                <Icon name="calculator" size={18} />
                Calcular mi importación
              </Button>
            </div>
            </div>
            <ul className="grid gap-6 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-8">
              {[
                [`${deliveryWindows.fastTrack.days[0]}–${deliveryWindows.standard.days[1]}`, "días desde EE.UU."],
                [String(PAGOS_RUTA.length), "pagos, cada uno con su comprobante"],
                ["1", "visita a la notaría"],
              ].map(([n, l]) => (
                <li key={l} className="border-t border-line pt-3">
                  <p className="whitespace-nowrap text-2xl font-semibold tabular-nums text-ink sm:text-3xl">{n}</p>
                  <p className="mt-1 text-xs text-ink-3 sm:text-sm">{l}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Los cinco pasos, con lo que hace el cliente y los pagos que dispara cada uno. */}
        <Section tone="bg">
          <SectionHeader
            eyebrow="Los cinco pasos"
            title="Qué pasa, en orden"
            description="Cada paso tiene una parte nuestra y una tuya. La tuya siempre se resuelve desde tu cuenta o en una visita a la notaría."
          />
          <ol className="mt-10 divide-y divide-line border-y border-line">
            {PASOS_RUTA.map((p, i) => (
              <li key={p.titulo} className="grid gap-5 py-7 lg:grid-cols-[14rem_1fr_minmax(0,18rem)] lg:gap-8">
                <h3 className="text-lg font-semibold leading-snug text-ink">
                  <span className="mr-2 tabular-nums text-ink-4">{String(i + 1).padStart(2, "0")}</span>
                  {p.titulo}
                </h3>
                <div>
                  <p className="text-base leading-relaxed text-ink-2">{p.texto}</p>
                  <p className="mt-3 text-base leading-relaxed text-ink-3">
                    <span className="font-semibold text-ink">Tu parte:</span> {p.tuParte}
                  </p>
                </div>
                <div className="grid content-start gap-3">
                  {p.pagos?.length ? (
                    p.pagos.map((pago) => (
                      <div key={pago.numero} className="rounded-2xl border border-line-strong bg-surface p-4">
                        <p className="eyebrow">Pago {pago.numero} de 5</p>
                        <p className="mt-2 text-base font-semibold text-ink">{pago.titulo}</p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-3">{pago.monto}. {pago.donde}.</p>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-2xl border border-line/70 p-4">
                      <p className="eyebrow">Sin pago</p>
                      <p className="mt-2 text-sm text-ink-3">Buscar y cotizar no cuesta. Decidimos juntos si conviene traerlo.</p>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-ink-4">
            Desde Estados Unidos, entre {deliveryWindows.fastTrack.days[0]} y {deliveryWindows.standard.days[1]} días según el plan;
            desde otros países el plazo se fija al cotizar. El tramo marítimo depende del calendario de naves.
          </p>
        </Section>

        {/* Dinero: la parte que decide la confianza. */}
        <Section tone="void">
          <SectionHeader
            eyebrow="Tu dinero"
            title="Cinco pagos, una cuenta separada"
            description="Todos tus pagos van a una sola cuenta, Fondos de Clientes, separada de la nuestra. Solo los tributos se pagan directo a SUNAT. Es la misma tabla de tu contrato."
          />
          {/* La tabla del contrato (Pago, Cuándo, Qué cubre, Monto, Dónde pagas), sin cifras: es una página pública. */}
          <div role="table" aria-label="Tus cinco pagos" className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface text-sm">
            <div role="row" className="hidden gap-4 border-b border-line px-5 py-3 text-[11px] uppercase tracking-[0.14em] text-ink-4 lg:grid lg:grid-cols-[7rem_minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,1.1fr)_minmax(0,1fr)]">
              {CABECERA_PAGOS_RUTA.map((c) => (
                <span key={c} role="columnheader">{c}</span>
              ))}
            </div>
            {PAGOS_RUTA.map((pago) => (
              <div
                key={pago.numero}
                role="row"
                className="grid gap-2 border-b border-line/70 px-5 py-4 last:border-b-0 lg:grid-cols-[7rem_minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-4"
              >
                <p role="cell" className="flex items-center gap-3 font-semibold text-ink lg:block">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-xs text-ink lg:hidden">
                    {pago.numero}
                  </span>
                  Pago {pago.numero} de 5
                </p>
                {[
                  [CABECERA_PAGOS_RUTA[1], pago.cuando],
                  [CABECERA_PAGOS_RUTA[2], pago.queCubre],
                  [CABECERA_PAGOS_RUTA[3], pago.monto],
                  [CABECERA_PAGOS_RUTA[4], pago.donde],
                ].map(([etiqueta, texto]) => (
                  <p key={etiqueta} role="cell" className="leading-relaxed text-ink-2">
                    <span className="mr-1.5 text-[11px] uppercase tracking-[0.12em] text-ink-4 lg:hidden">{etiqueta}:</span>
                    {texto}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {DINERO_RUTA.map((d) => (
              <li key={d.titulo} className="border-t border-line pt-4">
                <h3 className="text-lg font-semibold leading-snug text-ink">{d.titulo}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-2">{d.texto}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-3">
            Los honorarios y cada tributo están explicados en la{" "}
            <Link href="/calculadora" className="font-medium text-ink underline underline-offset-4">
              calculadora de importación
            </Link>
            .
          </p>
        </Section>

        {/* Firmas y la cuenta del cliente. */}
        <Section tone="bg">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="mt-3 text-balance text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-ink">
                Dos momentos de firma en todo el proceso
              </h2>
              <ol className="mt-8 divide-y divide-line border-y border-line">
                {FIRMAS_RUTA.map((f, i) => (
                  <li key={f.titulo} className="py-5">
                    <h3 className="text-lg font-semibold text-ink">
                      <span className="mr-2 tabular-nums text-ink-4">{String(i + 1).padStart(2, "0")}</span>
                      {f.titulo}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-ink-2">{f.texto}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-7">
              <h2 className="mt-3 text-balance text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-ink">
                Todo el expediente, a la vista
              </h2>
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {CUENTA_RUTA.map((c) => (
                  <li key={c} className="py-4 text-base text-ink-2">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section tone="void" padding="tight">
          <CtaBand
            title="¿Vamos por tu auto?"
            text="Cuéntanos cuál quieres y te decimos si conviene traerlo, cuánto cuesta puesto en Lima y en cuánto tiempo llega."
            message="Hola Luxcars, quiero importar un auto a pedido y conocer la ruta completa."
          />
        </Section>
      </main>
      <Footer />
    </div>
  );
}
