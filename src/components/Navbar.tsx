"use client";

import { LUXCARS_CONFIG } from "@/lib/config";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "./Button";
import { Icon, WhatsAppIcon } from "./ui/Icon";

const NAV_LINKS = [
  { label: "Comprar", href: "/comprar" },
  { label: "Importar", href: "/importar" },
  { label: "Vender", href: "/vender" },
  { label: "Calculadora", href: "/calculadora" },
  { label: "Cómo funciona", href: "/como-funciona" },
  { label: "Mi cuenta", href: "/cuenta" },
];

const WA_HREF = `https://wa.me/${LUXCARS_CONFIG.contact.whatsappNumber}`;

export function Navbar({ tonoInicial = "oscuro" }: { tonoInicial?: "oscuro" | "claro" } = {}) {
  const pathname = usePathname();
  /* Se guarda la ruta en la que se abrió: al navegar, `open` se vuelve falso
     solo, sin efectos ni setState al cambiar el pathname. */
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (next: boolean) => setOpenAt(next ? pathname : null);
  const [scrolled, setScrolled] = useState(false);

  const isCurrent = (href: string) =>
    !href.includes("#") && href !== "/" && pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Bloquear el scroll del fondo mientras el menú está abierto. */
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* Transparente sobre una portada con foto (`tonoInicial="oscuro"`, por
     defecto): la barra lleva `on-dark` y el logo es blanco. Al hacer scroll o
     abrir el menú pasa a blanco con logo negro. Las páginas que abren en fondo
     liso pasan `tonoInicial="claro"` y arrancan ya en modo claro. */
  const sobreFoto = tonoInicial === "oscuro" && !scrolled && !open;

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color] duration-300",
        sobreFoto && "on-dark [&_a]:[text-shadow:0_1px_14px_rgba(0,0,0,0.45)] [&_a:not(:hover)]:!text-white",
        /* Sobre foto: transparente. En páginas claras o al hacer scroll: blanco
           con filete, como una barra de marca, no un velo. */
        sobreFoto ? "border-b border-transparent bg-transparent" : "border-b border-line bg-void/95 backdrop-blur-xl",
      )}
    >
      <nav
        aria-label="Principal"
        className="container-lux flex h-[var(--lux-nav-h)] items-center justify-between gap-6"
      >
        <Link href="/" className="flex shrink-0 items-center" aria-label="Luxcars Perú, inicio">
          <Image
            src="/brand/logo-blanco.svg"
            alt=""
            width={1010}
            height={590}
            priority={tonoInicial === "oscuro"}
            className={cn("h-11 w-auto sm:h-12", sobreFoto ? "block" : "hidden")}
          />
          <Image
            src="/brand/logo-negro.svg"
            alt=""
            width={1010}
            height={590}
            priority={tonoInicial === "claro"}
            className={cn("h-11 w-auto sm:h-12", sobreFoto ? "hidden" : "block")}
          />
        </Link>

        {/* Barra ligera: solo texto, sin píldoras. La página actual se marca con
            un filete fino debajo, no con un fondo. "Mi cuenta" va a la derecha,
            junto a WhatsApp, para que el centro quede con las cinco secciones. */}
        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.filter((l) => l.href !== "/cuenta").map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className={cn(
                  "relative py-2 text-sm font-medium tracking-[0.01em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-ink after:transition-opacity",
                  isCurrent(link.href)
                    ? "text-ink after:opacity-100"
                    : "text-ink-2 after:opacity-0 hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <Link
            href="/cuenta"
            aria-current={isCurrent("/cuenta") ? "page" : undefined}
            className={cn(
              "hidden items-center gap-2 text-sm font-medium transition-colors lg:inline-flex",
              isCurrent("/cuenta") ? "text-ink" : "text-ink-2 hover:text-ink",
            )}
          >
            <Icon name="key" size={15} />
            Mi cuenta
          </Link>
          {/* WhatsApp como icono verde con texto, sin relleno: el único color de
              la barra es el del canal, sin competir con el CTA de cada portada. */}
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-cta="navbar_whatsapp"
            className="hidden h-10 items-center gap-2 rounded-full border border-line-strong/60 px-4 text-sm font-semibold text-ink transition-colors hover:border-ink sm:inline-flex"
          >
            <WhatsAppIcon size={18} className="text-whatsapp" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/60 text-ink transition-colors hover:border-line-strong lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </nav>
    </header>

      {/* Menú móvil: va FUERA del header porque el backdrop-filter de la barra
          crea un bloque contenedor y recorta lo que se sale de ella. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "fixed inset-x-0 bottom-0 top-[var(--lux-nav-h)] z-40 flex flex-col overflow-y-auto bg-void/95 backdrop-blur-xl transition-opacity duration-200 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <ul className="container-lux flex flex-col gap-1 pt-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-medium transition-colors",
                  isCurrent(link.href) ? "bg-surface-2 text-ink" : "text-ink-2 hover:bg-surface-2",
                )}
              >
                {link.label}
                <Icon name="chevronRight" size={18} className="text-ink-4" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="container-lux mt-auto flex flex-col gap-3 border-t border-line py-6">
          <Button href={WA_HREF} variant="whatsapp" size="lg" className="w-full" data-ga-cta="menu_movil_whatsapp">
            <WhatsAppIcon size={20} />
            Escribir por WhatsApp
          </Button>
          <p className="text-center text-xs text-ink-4">
            {LUXCARS_CONFIG.contact.address}
          </p>
        </div>
      </div>
    </>
  );
}
