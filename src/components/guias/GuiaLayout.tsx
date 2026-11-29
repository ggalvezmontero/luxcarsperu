/**
 * Plantilla de una guía: migas, título, respuesta corta, cuerpo, enlaces a
 * las demás guías y llamado final. También emite los datos estructurados
 * (Article y migas) y arma el `metadata`, para que cada guía solo escriba su
 * contenido.
 *
 * Sin FAQPage: el layout del sitio ya emite uno en todas las páginas.
 */

import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Icon } from "@/components/ui/Icon";
import { IndiceGuia } from "@/components/guias/IndiceGuia";
import { Section } from "@/components/ui/Section";
import { LUXCARS_CONFIG } from "@/lib/config";
import { GUIAS, guiaPorSlug, rutaGuia, tituloGuia } from "@/lib/guias";
import { OG_DEFAULTS, twitterCard } from "@/lib/seo";
import { ORGANIZATION_ID, breadcrumbSchema } from "@/lib/structuredData";
import { cn } from "@/lib/utils";
import { currentYearInLima } from "@/core/pricing/pricingConfig";

const { contact, brandName } = LUXCARS_CONFIG;

/** `metadata` de una guía. El año del título es el de la última regeneración. */
export function metadataDeGuia(slug: string, extra: { description?: string } = {}): Metadata {
  const guia = guiaPorSlug(slug);
  const title = tituloGuia(guia, currentYearInLima());
  const ogTitle = `${title} | ${brandName}`;
  const description = extra.description ?? guia.descripcion;
  return {
    title,
    description,
    alternates: { canonical: rutaGuia(slug) },
    openGraph: {
      ...OG_DEFAULTS,
      type: "article",
      url: `${contact.website}${rutaGuia(slug)}`,
      title: ogTitle,
      description,
      publishedTime: guia.publicada,
      modifiedTime: guia.actualizada,
    },
    twitter: twitterCard(ogTitle, description),
  };
}

function fechaLarga(iso: string): string {
  return new Intl.DateTimeFormat("es-PE", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

export function GuiaLayout({
  slug,
  respuesta,
  children,
}: {
  slug: string;
  /** La respuesta en dos o tres frases. Va arriba, antes de cualquier explicación. */
  respuesta: ReactNode;
  children: ReactNode;
}) {
  const guia = guiaPorSlug(slug);
  const titulo = tituloGuia(guia, currentYearInLima());
  const url = `${contact.website}${rutaGuia(slug)}`;
  const otras = GUIAS.filter((g) => g.slug !== slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#articulo`,
      headline: titulo,
      description: guia.descripcion,
      url,
      mainEntityOfPage: url,
      inLanguage: "es-PE",
      datePublished: guia.publicada,
      dateModified: guia.actualizada,
      author: { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
    },
    breadcrumbSchema([
      { nombre: "Inicio", ruta: "/" },
      { nombre: "Guías", ruta: "/guias" },
      { nombre: guia.corto, ruta: rutaGuia(slug) },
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
        <article>
          {/* Cabecera editorial: título a la izquierda, la respuesta corta a la
              derecha en una tarjeta oscura. Es lo único que hace falta leer. */}
          <header className="bg-void">
            <div className="container-lux py-10 sm:py-14 lg:py-20">
              <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-sm text-ink-4">
                <Link href="/guias" className="hover:text-ink">Guías</Link>
                <Icon name="chevronRight" size={14} />
                <span className="text-ink-2">{guia.corto}</span>
              </nav>
              <h1 className="mt-6 max-w-3xl text-balance display-serif text-4xl leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
                {titulo}
              </h1>
              <p className="mt-5 text-sm text-ink-4">
                Actualizada el {fechaLarga(guia.actualizada)} · Tasas vigentes, las mismas que aplica la calculadora
              </p>
              {/* La respuesta corta como entradilla editorial: un filete a la
                  izquierda y cuerpo grande. Antes iba en una tarjeta negra que
                  parecía un aviso del sistema. */}
              <div className="mt-10 max-w-3xl border-l-2 border-ink pl-6 sm:pl-8">
                <p className="text-sm font-medium text-ink-3">La respuesta corta</p>
                <div className="mt-3 space-y-3 text-pretty text-lg leading-relaxed text-ink sm:text-xl">{respuesta}</div>
              </div>
            </div>
          </header>

          {/* Cuerpo: índice fijo a la izquierda, texto ancho a la derecha. */}
          <div className="border-t border-line bg-white">
            <div className="container-lux grid gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
              <aside className="hidden lg:col-span-3 lg:block">
                <div className="sticky top-24">
                  <IndiceGuia />
                  <div className="mt-8 border-t border-line pt-6">
                    <Button href="/calculadora" variant="accent" size="md" className="w-full">
                      Calcular mi importación
                    </Button>
                  </div>
                </div>
              </aside>
              <div data-cuerpo-guia className="min-w-0 lg:col-span-9">
                {children}
                <p className="mt-14 border-t border-line pt-6 text-sm leading-relaxed text-ink-3">
                  Si prefieres que lo hagamos por ti, mira cómo funciona nuestra{" "}
                  <Link href="/importar" className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-silver">
                    importación de autos a pedido
                  </Link>
                  : elegimos el auto contigo, lo compramos en Estados Unidos y lo entregamos en Lima con placas.
                </p>
              </div>
            </div>
          </div>
        </article>

        <Section tone="void" padding="tight">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">Sigue leyendo</h2>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:col-span-8">
              {otras.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={rutaGuia(g.slug)}
                    className="group flex h-full items-center justify-between gap-4 bg-surface px-5 py-4 transition-colors hover:bg-surface-2"
                  >
                    <span className="text-sm font-medium leading-snug text-ink">{g.corto}</span>
                    <Icon name="arrowRight" size={16} className="shrink-0 text-ink-4 transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section tone="bg" padding="tight">
          <CtaBand />
        </Section>
      </main>
      <Footer />
    </div>
  );
}

/* --- Piezas del cuerpo ----------------------------------------------------- */

export function H2({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mt-14 scroll-mt-28 border-t border-line pt-8 text-balance text-2xl font-medium leading-tight tracking-[-0.02em] text-ink first:mt-0 first:border-t-0 first:pt-0 sm:text-3xl">
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 text-lg font-semibold leading-snug text-ink">{children}</h3>;
}

export function P({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mt-4 max-w-[68ch] text-pretty text-base leading-[1.75] text-ink-2 sm:text-[17px]", className)}>{children}</p>;
}

export function Fuerte({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

export function Enlace({ href, children }: { href: string; children: ReactNode }) {
  const className = "font-semibold text-ink underline underline-offset-4 hover:text-silver-bright";
  // Los enlaces a gob.pe y SUNAT abren aparte: el lector vuelve a la guía.
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function Lista({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line text-[15px] leading-relaxed text-ink-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 bg-surface px-4 py-3">
          <Icon name="check" size={18} className="mt-0.5 shrink-0 text-ink" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Tabla con la primera columna como encabezado de fila. */
export function Tabla({
  columnas,
  filas,
  nota,
}: {
  columnas: string[];
  filas: ReactNode[][];
  nota?: ReactNode;
}) {
  // Con cuatro columnas o más la tabla se desplaza de lado; con menos, el texto
  // envuelve para caber en un móvil y solo las cifras se quedan en una línea.
  const ancha = columnas.length > 3;
  return (
    <figure className="mt-6">
      <div className="overflow-x-auto panel-lux">
        <table className={`w-full text-left text-[13px] sm:text-sm ${ancha ? "min-w-[560px]" : ""}`}>
          <thead>
            <tr className="border-b border-line text-[11px] uppercase tracking-[0.12em] text-ink-4">
              {columnas.map((c) => (
                <th key={c} scope="col" className="whitespace-nowrap px-3 py-3 font-semibold sm:px-4">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filas.map((fila, i) => (
              <tr key={i}>
                {fila.map((celda, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className={`px-3 py-3 font-medium text-ink sm:px-4 lg:whitespace-normal ${ancha ? "whitespace-nowrap" : ""}`}>{celda}</th>
                  ) : (
                    <td key={j} className={`px-3 py-3 tabular-nums text-ink-2 sm:px-4 ${ancha || esCifra(celda) ? "whitespace-nowrap" : ""}`}>{celda}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {nota ? <figcaption className="mt-3 px-1 text-xs leading-relaxed text-ink-4">{nota}</figcaption> : null}
    </figure>
  );
}

/** Aviso destacado dentro del cuerpo. */
export function Aviso({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="mt-6 flex gap-4 panel-lux p-5 sm:p-6">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-warn/10 text-warn">
        <Icon name="alert" size={20} />
      </span>
      <div>
        <p className="text-base font-semibold text-ink">{titulo}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{children}</p>
      </div>
    </div>
  );
}

/** Botón a la calculadora, para cerrar una sección con la acción. */
export function IrACalculadora({ texto = "Calcular mi importación" }: { texto?: string }) {
  return (
    <div className="mt-6">
      <Button href="/calculadora" variant="accent" size="lg">
        <Icon name="calculator" size={18} />
        {texto}
      </Button>
    </div>
  );
}

/** Preguntas con respuesta, visibles. `h3` para que cuenten como subtítulos. */
export function Preguntas({ items }: { items: { pregunta: string; respuesta: ReactNode }[] }) {
  return (
    <div className="mt-6 divide-y divide-line border-y border-line">
      {items.map((item) => (
        <div key={item.pregunta} className="py-5">
          <h3 className="text-base font-semibold text-ink">{item.pregunta}</h3>
          <p className="mt-2 text-base leading-relaxed text-ink-2">{item.respuesta}</p>
        </div>
      ))}
    </div>
  );
}

function esCifra(celda: ReactNode): boolean {
  return typeof celda === "string" && /^(USD|S\/|~|≈)?\s?[\d.,]+(\s?(%|km|días))?$/.test(celda.trim());
}
