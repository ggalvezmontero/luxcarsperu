import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeader } from "@/components/ui/Section";
import { GUIAS, rutaGuia } from "@/lib/guias";

/**
 * Las guías, como bloque de enlaces para las páginas de servicio. Es lo que
 * conecta /importar y /calculadora con el contenido que explica el tema: sin
 * estos enlaces dentro del cuerpo, las guías solo colgarían del pie.
 */
export function GuiasDestacadas({
  tone = "bg",
  titulo = "Lo que conviene saber antes de importar",
  variante = "banda",
  compacta = false,
}: {
  tone?: "bg" | "void" | "surface";
  titulo?: string;
  /** `lista`: solo el listado vertical con filetes, sin `Section` ni cabecera. */
  variante?: "banda" | "lista";
  /** Con `lista`: solo el título de cada guía, sin descripción. */
  compacta?: boolean;
}) {
  if (variante === "lista") {
    return (
      <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
        {GUIAS.map((g) => (
          <li key={g.slug} className="bg-surface">
            <Link
              href={rutaGuia(g.slug)}
              className={`group flex justify-between gap-4 px-5 transition-colors hover:bg-surface-2 ${compacta ? "items-center py-3.5" : "items-start py-4"}`}
            >
              <span>
                <span className={compacta ? "block text-sm font-semibold leading-snug text-ink" : "block text-base font-semibold leading-snug text-ink"}>{g.corto}</span>
                {compacta ? null : <span className="mt-1 block text-sm leading-relaxed text-ink-3">{g.descripcion}</span>}
              </span>
              <Icon name="arrowRight" size={18} className={`shrink-0 text-silver transition-transform group-hover:translate-x-1 ${compacta ? "" : "mt-1"}`} />
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <Section tone={tone}>
      <SectionHeader
        eyebrow="Guías"
        title={titulo}
        description="Costos, requisitos e impuestos explicados con las tasas vigentes y ejemplos en cifras."
      />
      <ul className="mt-12 grid gap-x-12 border-t border-line sm:grid-cols-2">
        {GUIAS.map((g) => (
          <li key={g.slug} className="border-b border-line">
            <Link
              href={rutaGuia(g.slug)}
              className="group flex h-full items-start justify-between gap-4 py-6"
            >
              <span>
                <span className="block text-lg font-medium leading-snug text-ink">{g.corto}</span>
                <span className="mt-2 block text-sm leading-relaxed text-ink-3">{g.descripcion}</span>
              </span>
              <Icon name="arrowRight" size={18} className="mt-1 shrink-0 text-ink-3 transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
