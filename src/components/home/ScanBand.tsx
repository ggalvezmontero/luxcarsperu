import Link from "next/link";
import { Icon } from "../ui/Icon";
import { Section } from "../ui/Section";

/**
 * Franja angosta que lleva a /escaneo. El servicio no está en la barra de
 * navegación (ya va cargada), así que este es su enlace interno desde la home
 * y desde /comprar: sin él la página quedaría colgada solo del pie.
 */
export function ScanBand({
  embebida = false,
}: {
  /** Solo el enlace (con `mt-6`), sin banda propia: va debajo de otra tarjeta. */ embebida?: boolean;
} = {}) {
  const enlace = (
    <Link
      href="/escaneo"
      data-ga-cta="portada_banda_escaneo"
      className={`group flex flex-col gap-4 border-y border-line py-6 transition-colors hover:border-line-strong sm:flex-row sm:items-center sm:justify-between sm:gap-8${embebida ? " mt-10" : ""}`}
    >
      <span className="flex items-start gap-4">
        <span className="icon-lux shrink-0">
          <Icon name="scan" size={22} />
        </span>
        <span>
          <span className="block text-lg font-medium text-ink">
            ¿Vas a comprar un auto usado en Lima?
          </span>
          <span className="mt-1 block text-base leading-relaxed text-ink-2">
            Lo escaneamos antes de que pagues: fallas ocultas, códigos borrados
            y kilometraje real.
          </span>
        </span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-ink">
        Escaneo pre-compra
        <Icon
          name="arrowRight"
          size={16}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
  if (embebida) return enlace;
  return (
    <Section tone="void" padding="tight">
      {enlace}
    </Section>
  );
}
