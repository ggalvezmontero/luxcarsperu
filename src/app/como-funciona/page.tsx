import type { Metadata } from "next";
import Image from "next/image";
import { BrandsMarquee } from "@/components/BrandsMarquee";
import { Button } from "@/components/Button";
import { CreditoFoto } from "@/components/CreditoFoto";
import { CtaBand } from "@/components/CtaBand";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Section, SectionHeader } from "@/components/ui/Section";
import { LUXCARS_CONFIG } from "@/lib/config";
import { FOTOS_PROCESO, type FotoProceso } from "@/lib/fotosProceso";
import { OG_DEFAULTS, twitterCard } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";

// El <title> sale de la plantilla del layout ("%s | marca"); Open Graph y
// Twitter repiten exactamente ese texto y la misma descripción. Sin `openGraph`
// propio la página heredaba og:url y og:title de la home.
const TITLE = "Cómo importar un auto a Perú paso a paso";
const DESCRIPTION =
  "De la búsqueda en EE.UU. a la entrega en Lima: inspección, embarque, nacionalización SUNAT, homologación y placas. El proceso completo.";
const OG_TITLE = `${TITLE} | ${LUXCARS_CONFIG.brandName}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/como-funciona" },
  openGraph: {
    ...OG_DEFAULTS,
    type: "website",
    url: `${LUXCARS_CONFIG.contact.website}/como-funciona`,
    title: OG_TITLE,
    description: DESCRIPTION,
  },
  twitter: twitterCard(OG_TITLE, DESCRIPTION),
};

type Paso = {
  icon: IconName;
  title: string;
  text: string;
  day: string;
  foto?: FotoProceso;
};

const PASOS: Paso[] = [
  { icon: "search", title: "Búsqueda", day: "Día 1", text: "Comparamos dealers y portales verificados y te enviamos una comparativa clara.", foto: FOTOS_PROCESO.busqueda },
  { icon: "scan", title: "Inspección", day: "Día 2–4", text: "CarFax, AutoCheck, título limpio e inspección presencial de 150 puntos.", foto: FOTOS_PROCESO.inspeccion },
  { icon: "handshake", title: "Compra", day: "Día 5", text: "Negociamos y cerramos a tu nombre. El informe llega antes de transferir dinero.", foto: FOTOS_PROCESO.compra },
  { icon: "ship", title: "Embarque", day: "Día 6–20", text: "Flete marítimo asegurado hasta el Callao con seguimiento semanal.", foto: FOTOS_PROCESO.embarque },
  { icon: "fileCheck", title: "Aduanas", day: "Día 21–28", text: "Despacho ante SUNAT, pago de tributos y nacionalización.", foto: FOTOS_PROCESO.aduanas },
  { icon: "key", title: "Entrega", day: "Día 29–35", text: "Homologación, placas y entrega en tu cochera, listo para circular.", foto: FOTOS_PROCESO.entrega },
];

const PLANES = [
  { key: "fastTrack" as const, text: "Prioridad en inspección, booking de nave y liberación en Callao.", destacado: true },
  { key: "standard" as const, text: "Proceso regular con ahorro logístico y reportes semanales.", destacado: false },
];

const INCLUYE: { icon: IconName; text: string }[] = [
  { icon: "shield", text: "Inspección antes de pagar" },
  { icon: "fileCheck", text: "CarFax + AutoCheck + título limpio" },
  { icon: "ship", text: "Flete y seguro internacional" },
  { icon: "building", text: "Gestión ante SUNAT, MTC y SUNARP" },
  { icon: "key", text: "Placas y tarjeta de propiedad" },
  { icon: "phone", text: "Seguimiento semanal por WhatsApp" },
];

export default function ComoFuncionaPage() {
  const { deliveryWindows } = LUXCARS_CONFIG;
  return (
    <div className="flex min-h-screen flex-col">
      <BreadcrumbJsonLd items={[{ nombre: "Cómo funciona", ruta: "/como-funciona" }]} />
      <Navbar />
      <main id="contenido" className="w-full flex-1">
        <section className="on-dark relative isolate flex min-h-[64svh] w-full items-end overflow-hidden bg-void pt-[var(--lux-nav-h)]">
          <Image
            src="/images/portadas/como-funciona-auto-carretera-costera.webp"
            alt="Auto negro con los faros encendidos avanzando por una carretera costera al atardecer"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[60%_55%]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-black/60 to-transparent" />
          <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-black/55 to-transparent lg:w-1/2" />
          <div className="container-lux relative pb-12 pt-20 sm:pb-16">
            {/* El h1 abarca la etiqueta y el titular: la etiqueta lleva la búsqueda y
                el titular, la frase de marca. Se ve igual; Google lee las dos. */}
            <h1>
              <span className="eyebrow !text-white/75">Cómo importar un auto a Perú</span>{" "}
              <span className="mt-5 block max-w-3xl text-balance display-serif text-5xl leading-[1.0] text-ink sm:text-6xl lg:text-[5.25rem]">
                De Miami a tu cochera en seis pasos
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-[17px] leading-[1.65] text-ink-2">
              Cada hito queda documentado y lo recibes por WhatsApp. Sin sorpresas al final.
            </p>
          </div>
        </section>

        <Section tone="void">
          <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PASOS.map((p, i) => (
              <li key={p.title} className="flex flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-2">
                  {p.foto ? (
                    <Image src={p.foto.src} alt={p.foto.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-surface-2 text-ink-4">
                      <Icon name={p.icon} size={48} strokeWidth={1.25} />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col pt-4">
                  <p className="text-sm tabular-nums text-ink-4">
                    {String(i + 1).padStart(2, "0")} · {p.day}
                  </p>
                  <h3 className="mt-1 text-xl font-medium tracking-[-0.01em] text-ink sm:text-2xl">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-ink-3">{p.text}</p>
                  {p.foto?.credito ? (
                    <CreditoFoto
                      credito={p.foto.credito.autor}
                      licencia={p.foto.credito.licencia}
                      fuenteUrl={p.foto.credito.fuenteUrl}
                      className="mt-auto pt-4"
                    />
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section tone="bg">
          <SectionHeader eyebrow="Plazos" title="Dos planes de entrega" description="El tramo marítimo depende del calendario de naves; por eso damos un rango, no una fecha." />
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {PLANES.map((p) => {
              const w = deliveryWindows[p.key];
              return (
                <article key={p.key} className={`rounded-2xl border p-6 sm:p-8 ${p.destacado ? "border-ink bg-white" : "border-line bg-white"}`}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-ink-3">{w.label}</p>
                    {p.destacado ? <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-void">Recomendado</span> : null}
                  </div>
                  <p className="mt-3 text-4xl font-semibold tabular-nums tracking-tight text-ink">
                    {w.days[0]}–{w.days[1]} <span className="text-lg font-medium text-ink-3">días</span>
                  </p>
                  <p className="mt-3 text-sm text-ink-3">{p.text}</p>
                </article>
              );
            })}
          </div>
        </Section>

        <Section tone="dark">
          <SectionHeader eyebrow="Incluido" title="Todo lo que cubre el servicio" />
          <ul className="mt-10 grid border-t border-line sm:grid-cols-2 sm:gap-x-12">
            {INCLUYE.map((i) => (
              <li key={i.text} className="flex items-center gap-4 border-b border-line py-4 text-lg font-medium text-ink">
                <span className="icon-lux !h-10 !w-10 shrink-0">
                  <Icon name={i.icon} size={18} />
                </span>
                {i.text}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/calculadora" variant="accent" size="lg">
              <Icon name="calculator" size={18} />
              Calcular mi importación
            </Button>
          </div>
        </Section>

        <BrandsMarquee />
        <FAQSection limite={6} tone="bg" />
        <Section tone="void" padding="tight">
          <CtaBand />
        </Section>
      </main>
      <Footer />
    </div>
  );
}
