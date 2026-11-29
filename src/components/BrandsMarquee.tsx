import { BRAND_LOGOS, type LogoMode } from "@/lib/brandLogos";
import Image from "next/image";

/**
 * Marquesina de marcas en movimiento y a color: pedido del dueño el
 * 2026-11-28 (se había dejado fija y en gris; no le gustó). Cero JS: la
 * animación vive en `globals.css` (`.lux-marquee`) y se detiene al pasar el
 * cursor y con `prefers-reduced-motion`.
 */
export function BrandsMarquee({ label = "Marcas con las que trabajamos" }: { label?: string }) {
  const items = [...BRAND_LOGOS, ...BRAND_LOGOS];
  return (
    <div className="w-full overflow-hidden border-y border-line bg-white py-12">
      <p className="container-lux mb-8 text-center text-sm text-ink-4">{label}</p>
      <div className="relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="lux-marquee items-center gap-8 px-4 sm:gap-14 sm:px-7" aria-label={label}>
          {items.map((b, i) => (
            <li key={`${b.name}-${i}`} className="flex h-8 w-24 shrink-0 items-center justify-center sm:h-9 sm:w-32" aria-hidden={i >= BRAND_LOGOS.length}>
              <Image
                src={`/images/brands/${b.file}`}
                alt={i < BRAND_LOGOS.length ? b.name : ""}
                width={140}
                height={70}
                unoptimized
                className={`h-full w-auto max-w-full object-contain ${claseColor(b.mode)}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Los SVG vienen en su color oficial. Los que son blancos de fábrica (BMW,
   Tesla, Bentley) se pasan a negro para que existan sobre fondo blanco. */
function claseColor(mode: LogoMode): string {
  return mode === "none" ? "brightness-0" : "";
}
