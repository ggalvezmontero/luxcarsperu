import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ScanBand } from "@/components/home/ScanBand";
import { CtaBand } from "@/components/CtaBand";
import { Section } from "@/components/ui/Section";
import { LUXCARS_CONFIG } from "@/lib/config";
import { OG_DEFAULTS, twitterCard } from "@/lib/seo";
import { getStockForIsr } from "@/lib/stock";
import { StockExplorer } from "./StockExplorer";
import { BusquedaLocalSection } from "@/components/comprar/BusquedaLocalSection";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Icon, type IconName } from "@/components/ui/Icon";

/* SEO (2026-11-10, pedido del dueño): la página responde a "comprar autos de
   lujo en Lima" y sus variantes ("carros de lujo", "autos de alta gama",
   "camionetas de lujo", "seminuevos premium", "en venta", "Perú"). La frase
   principal va en el título y en el h1; las variantes, en la descripción y el
   primer párrafo. */
const TITULO_SEO = "Comprar autos de lujo en Lima · Stock de alta gama disponible";

// Mismo texto para Open Graph y Twitter Card: una sola fuente, sin copy nuevo.
const OG_TITLE = `${TITULO_SEO} | ${LUXCARS_CONFIG.brandName}`;
const OG_DESCRIPTION =
  "Autos, camionetas y deportivos de lujo seminuevos en Lima, verificados y listos para entregar.";

export const metadata: Metadata = {
  title: TITULO_SEO,
  description:
    "Autos de lujo y alta gama en venta en Lima: carros, camionetas y deportivos seminuevos verificados, con documentos en regla y entrega en días. Stock propio y consignación en San Isidro.",
  alternates: { canonical: "/comprar" },
  openGraph: {
    ...OG_DEFAULTS,
    type: "website",
    url: `${LUXCARS_CONFIG.contact.website}/comprar`,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
  },
  twitter: twitterCard(OG_TITLE, OG_DESCRIPTION),
};

/**
 * El stock sale de la base. Sin esto la página se congela con lo que había al
 * momento del build y un auto recién publicado no aparece hasta el siguiente
 * despliegue. Una hora: la base no recibe una consulta por visita y el compute
 * de Neon (que se apaga a los 5 min sin uso) no se despierta cada rato. Lo
 * publicado se ve enseguida porque el portal pide regenerar esta página al
 * guardar (/api/portal/vehiculos/revalidar); el intervalo es solo el respaldo.
 *
 * Por eso el stock se lee con `getStockForIsr()`: si la base falla durante una
 * revalidación, la página LANZA y Next sigue sirviendo la última versión buena
 * en vez de cachear un listado vacío (ver lib/stock.ts).
 */
export const revalidate = 3600;

const PROMESAS: { icon: IconName; title: string; text: string }[] = [
  { icon: "mapPin", title: "Está en Lima", text: "Lo ves y lo manejas con cita, sin esperar un barco." },
  { icon: "fileCheck", title: "Papeles listos", text: "Nacionalizado, con placa y transferencia incluida." },
  { icon: "clock", title: "Entrega en días", text: "Sin tránsito marítimo ni aduanas." },
];

export default async function ComprarPage() {
  const stock = await getStockForIsr(48);

  return (
    <div className="flex min-h-screen flex-col">
      <BreadcrumbJsonLd items={[{ nombre: "Comprar", ruta: "/comprar" }]} />
      <Navbar />
      <main id="contenido" className="w-full flex-1">
        {/* Portada con foto de Lima (Licencia Unsplash; procedencia en docs/FOTOS.md) */}
        <section className="on-dark relative isolate flex min-h-[70svh] w-full items-end overflow-hidden bg-void pt-[var(--lux-nav-h)]">
          <Image
            src="/images/lima/costa-verde-noche.webp"
            alt="La Costa Verde de Lima de noche, con las estelas de luz de los autos junto al mar y el muelle de La Rosa Náutica"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[center_60%]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-black/60 to-transparent" />
          <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-black/55 to-transparent lg:w-1/2" />
          <div className="container-lux relative pb-12 pt-20 sm:pb-16">
            {/* El h1 abarca la etiqueta y el titular: la etiqueta lleva la búsqueda y
                el titular, la frase de marca. Se ve igual; Google lee las dos. */}
            <h1>
              <span className="eyebrow !text-white/75">Comprar autos de lujo en Lima</span>{" "}
              <span className="mt-5 block max-w-3xl text-balance display-serif text-5xl leading-[1.0] text-ink sm:text-6xl lg:text-[5.25rem]">
                Autos de alta gama disponibles hoy en Lima
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-[17px] leading-[1.65] text-ink-2">
              Carros, camionetas y deportivos de lujo seminuevos en venta en San Isidro: stock propio y autos de clientes en consignación, siempre identificados. Verificados, con documentos en regla y listos para entregar.
            </p>
          </div>
        </section>

        {/* Tres promesas: banda blanca con celdas altas y filetes verticales,
            fuera de la foto (mismo patrón que /vender). */}
        <Section tone="void" padding="none" className="border-b border-line">
          <ul className="grid sm:grid-cols-3 sm:divide-x sm:divide-line">
            {PROMESAS.map((p) => (
              <li key={p.title} className="border-b border-line py-8 last:border-b-0 sm:border-b-0 sm:px-10 sm:py-14 sm:first:pl-0 sm:last:pr-0">
                <span className="icon-lux">
                  <Icon name={p.icon} size={20} />
                </span>
                <h3 className="mt-5 text-2xl font-medium leading-tight tracking-[-0.02em] text-ink sm:text-3xl">{p.title}</h3>
                <p className="mt-3 max-w-xs text-[17px] leading-[1.65] text-ink-2">{p.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <StockExplorer stock={stock} />

        <BusquedaLocalSection />

        <ScanBand />

        <Section tone="bg" padding="tight">
          <CtaBand
            title="¿No está el que buscas?"
            text="Dinos cuál y lo buscamos en Lima o lo importamos de Estados Unidos. Sigues el avance desde tu cuenta."
            message="Hola Luxcars, busco un auto que no vi en su stock. ¿Pueden ayudarme a conseguirlo?"
            secondaryHref="/cuenta/comprar"
            secondaryLabel="Pedir que lo busquen"
          />
        </Section>
      </main>
      <Footer />
    </div>
  );
}
