import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** `void` = blanco, `bg` = gris base, `surface` = banda blanca con filetes, `dark` = banda oscura (ámbito `on-dark`). */
  tone?: "void" | "bg" | "surface" | "dark";
  /** Sin contenedor: el hijo decide su ancho (portadas a sangre). */
  bleed?: boolean;
  /** Ritmo vertical. `tight` para bandas de apoyo. */
  padding?: "normal" | "tight" | "none";
  "aria-labelledby"?: string;
};

/* Tema claro: `void` es blanco con un brillo gris casi imperceptible; `bg` y
   `surface` se distinguen por fondo y filete, sin sombras. */
/* Ritmo de bandas: blanco (`void`) · gris (`bg`) · blanco con filetes
   (`surface`) · negro con brillo (`dark`). Las secciones vecinas alternan de
   tono; ese contraste es el que separa los bloques, no los bordes. */
const TONES = {
  void: "bg-white",
  bg: "bg-bg",
  surface: "bg-white border-y border-line",
  dark: "on-dark bg-[#0a0a0b] lux-glow-top",
};

const PADDING = {
  normal: "py-20 lg:py-28",
  tight: "py-10 sm:py-12 lg:py-16",
  none: "",
};

export function Section({
  id,
  children,
  className,
  tone = "bg",
  bleed = false,
  padding = "normal",
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative w-full scroll-mt-20", TONES[tone], PADDING[padding], className)}
      {...rest}
    >
      {bleed ? children : <div className="container-lux">{children}</div>}
    </section>
  );
}

type SectionHeaderProps = {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  /** Acción a la derecha en desktop (p. ej. "Ver todo"). */
  action?: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
  /**
   * `display` (por defecto para h1): titular de portada. `section`: el tamaño
   * de los H2 de sección, para páginas-herramienta (calculadora) donde el
   * titular no debe empujar el contenido fuera de la primera pantalla.
   */
  size?: "display" | "section";
};

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
  as: Heading = "h2",
  size = "display",
}: SectionHeaderProps) {
  const centered = align === "center";
  const grande = Heading === "h1" && size === "display";
  return (
    <div
      className={cn(
        "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
        centered && "sm:flex-col sm:items-center sm:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
        <Heading
          id={id}
          className={cn(
            "display-serif text-ink",
            grande
              ? "text-5xl leading-[1.0] sm:text-6xl lg:text-[5rem]"
              : "text-4xl leading-[1.04] sm:text-5xl lg:text-[3.5rem]",
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p className="mt-5 max-w-xl text-pretty text-[17px] leading-[1.65] text-ink-2">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
