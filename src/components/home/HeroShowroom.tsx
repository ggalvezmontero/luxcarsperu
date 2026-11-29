import { LUXCARS_CONFIG } from "@/lib/config";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../Button";
import { Icon, type IconName } from "../ui/Icon";

const PATHS: { label: string; hint: string; href: string; icon: IconName }[] = [
  { label: "Comprar", hint: "Stock en Lima", href: "/comprar", icon: "car" },
  { label: "Importar", hint: "A pedido desde EE.UU.", href: "/importar", icon: "ship" },
  { label: "Vender", hint: "Sin exclusividad", href: "/vender", icon: "tag" },
  { label: "Trámites", hint: "Placas y transferencias", href: "/#contact", icon: "fileCheck" },
];

/**
 * Portada: foto a sangre, titular en serif de exhibición y el selector de
 * caminos como panel de cristal dentro de la foto (dirección "showroom
 * boutique", 2026-11-28). Los velos son ligeros: la foto se ve.
 */
export function HeroShowroom() {
  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[90svh] w-full items-end overflow-hidden bg-void pt-[var(--lux-nav-h)]"
    >
      <Image
        src="/images/portadas/home-porsche-costa.webp"
        alt="Porsche negro en una carretera costera al atardecer"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[88%_center] md:object-[82%_center]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-black/5" />
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-black/60 via-black/20 to-transparent lg:w-3/5" />
      {/* Velo corto arriba: la barra (logo y enlaces en blanco) tiene que leerse
          sobre el cielo claro de la foto. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-black/55 to-transparent" />

      <div className="container-lux relative pb-10 pt-24 sm:pb-12 lg:pb-14">
        <div className="max-w-3xl">
          {/* El h1 abarca la etiqueta y el titular: la etiqueta dice qué es el
              sitio y dónde ("autos de lujo en Lima, Perú") y el titular es la
              frase de marca. Se ve igual; Google lee las dos como el título. */}
          <h1 id="hero-title">
            <span className="eyebrow inline-flex items-center gap-2 !text-white/70">
              <Icon name="mapPin" size={14} />
              Autos de lujo en {LUXCARS_CONFIG.contact.city}, Perú
            </span>{" "}
            <span className="display-serif mt-5 block text-[3.25rem] leading-[0.98] text-white sm:text-7xl lg:text-[5.75rem]">
              Tu próximo auto premium,{" "}
              <span className="block display-accent !text-white/90">sin sorpresas.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-[17px] leading-[1.65] text-white/80">
            Cómpralo hoy de nuestro stock en Lima o lo importamos a pedido
            desde Estados Unidos. Inspeccionado, nacionalizado y con placas.
          </p>

          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Button href="/comprar" variant="accent" size="lg" data-ga-cta="portada_hero_stock">
              Ver stock disponible
            </Button>
            <Button href="/calculadora" variant="secondary" size="lg" data-ga-cta="portada_hero_calculadora">
              <Icon name="calculator" size={18} />
              Calcular importación
            </Button>
          </div>
        </div>

        {/* Selector de camino: un solo panel de cristal con cuatro celdas
            separadas por filetes. En móvil, dos por fila. */}
        <nav
          aria-label="Qué quieres hacer"
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 backdrop-blur-md lg:grid-cols-4"
        >
          {PATHS.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group flex items-center gap-3 bg-black/50 p-4 transition-colors hover:bg-black/35 sm:gap-4 sm:p-5"
            >
              <span className="icon-lux !h-10 !w-10">
                <Icon name={p.icon} size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-white sm:text-base">{p.label}</span>
                <span className="hidden text-sm text-white/60 sm:block">{p.hint}</span>
              </span>
              <Icon
                name="arrowRight"
                size={16}
                className="hidden text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-white sm:block"
              />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
