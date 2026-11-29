import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar tonoInicial="claro" />
      <main id="contenido" className="flex w-full flex-1 flex-col pt-[var(--lux-nav-h)]">
        <Section tone="bg" className="flex min-h-[60svh] flex-1 items-center">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Error 404</p>
            <h1 className="mt-3 text-balance display-serif text-4xl leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
              Esta página no existe
            </h1>
            <p className="mt-4 text-pretty text-base leading-relaxed text-ink-2 sm:text-lg">
              El enlace puede estar mal escrito o el auto ya no está publicado.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/" variant="accent">Ir al inicio</Button>
              <Button href="/comprar" variant="secondary">Ver stock</Button>
              <Button href="/importar" variant="secondary">Importar a pedido</Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
