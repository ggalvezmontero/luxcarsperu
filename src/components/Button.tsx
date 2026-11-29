import { cn } from "@/lib/utils";
import Link from "next/link";
import { Icon } from "./ui/Icon";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type BaseProps = {
  /**
   * `accent` es la variante cromada (plata): como máximo una por pantalla.
   * `whatsapp` es el verde oficial, solo para enlaces a wa.me.
   */
  variant?: "primary" | "secondary" | "ghost" | "accent" | "whatsapp";
  size?: "sm" | "md" | "lg";
  className?: string;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const baseStyles =
  "inline-flex max-w-full shrink-0 items-center justify-center gap-2 rounded-full text-center font-medium leading-none tracking-[0.005em] transition-all duration-200 ease-out disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98]";

const variants = {
  /* Sobre claro: blanco con borde grafito (acción fuerte pero no la principal).
     Dentro de `on-dark` (portadas con foto) pasa a blanco con texto negro. */
  primary:
    "btn-primary border border-ink bg-surface text-ink hover:bg-ink hover:text-void",
  /* Enlace de texto con flecha (la flecha la pone el propio Button cuando es
     un enlace). Sin borde, fondo ni relleno. */
  secondary:
    "btn-secondary !rounded-none !px-0 font-medium text-ink underline-offset-4 hover:underline",
  ghost: "text-ink-2 hover:bg-surface-2 hover:text-ink",
  /* CTA principal: sobre claro, grafito sólido con texto blanco (el cromo
     plateado parecía deshabilitado). Dentro de `on-dark` vuelve al degradado
     cromado con texto negro por `.on-dark .btn-accent` en globals.css. */
  accent:
    "btn-accent bg-ink text-void hover:bg-silver-bright",
  whatsapp: "bg-whatsapp text-white hover:brightness-110 shadow-[0_8px_28px_rgba(37,211,102,0.18)]",
};

const sizes = {
  sm: "min-h-9 px-4 text-xs",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-13 px-7 text-[15px]",
};

export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", className, children, ...rest } =
    props;
  const classes = cn(baseStyles, variants[variant], sizes[size], variant === "secondary" && "group/btn", className);

  if ("href" in props && props.href) {
    const linkProps = rest as Omit<
      LinkProps,
      "variant" | "size" | "className" | "children"
    >;
    const external = /^https?:/.test(props.href);
    return (
      <Link
        {...linkProps}
        target={external ? "_blank" : linkProps.target}
        rel={external ? "noopener noreferrer" : linkProps.rel}
        className={classes}
      >
        {children}
        {variant === "secondary" ? (
          <Icon name="arrowRight" size={16} className="shrink-0 transition-transform group-hover/btn:translate-x-0.5" />
        ) : null}
      </Link>
    );
  }

  const buttonProps = rest as Omit<
    ButtonProps,
    "variant" | "size" | "className" | "children"
  >;
  return (
    <button type="button" {...buttonProps} className={classes}>
      {children}
    </button>
  );
}
