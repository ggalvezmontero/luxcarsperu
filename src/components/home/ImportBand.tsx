import Image from "next/image";
import Link from "next/link";
import { FOTOS_PROCESO, type FotoProceso } from "@/lib/fotosProceso";
import { Button } from "../Button";
import { CreditoFoto } from "../CreditoFoto";
import { Section, SectionHeader } from "../ui/Section";

/**
 * Cómo importamos, en cuatro pasos con foto. Las fotos son las mismas que usa
 * /como-funciona (src/lib/fotosProceso.ts): una sola fuente para la imagen, su
 * `alt` y su crédito.
 */
const PASOS: { n: string; title: string; text: string; foto: FotoProceso }[] = [
  {
    n: "01",
    title: "Compra verificada",
    text: "Buscamos el modelo, lo inspeccionamos con CarFax y AutoCheck y cerramos a tu nombre.",
    foto: FOTOS_PROCESO.compra,
  },
  {
    n: "02",
    title: "Embarque asegurado",
    text: "Flete marítimo con seguro internacional hasta el Callao.",
    foto: FOTOS_PROCESO.embarque,
  },
  {
    n: "03",
    title: "Aduanas y placas",
    text: "Despacho SUNAT, homologación, revisión técnica y tarjeta de propiedad.",
    foto: FOTOS_PROCESO.aduanas,
  },
  {
    n: "04",
    title: "Entrega en tu cochera",
    text: "Listo para circular, entre 30 y 60 días según el plan.",
    foto: FOTOS_PROCESO.entrega,
  },
];

export function ImportBand() {
  return (
    <Section id="timeline" tone="void">
      <SectionHeader
        eyebrow="Importación a pedido"
        title="Así traemos tu auto desde Estados Unidos"
        description="Cuatro pasos, seguimiento semanal por WhatsApp y una sola cifra desde el inicio."
        action={
          <Button href="/como-funciona" variant="secondary" data-ga-cta="portada_importacion_proceso">
            Ver el proceso completo
          </Button>
        }
      />
      <ol className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {PASOS.map((p) => (
          <li key={p.n} className="group">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-2">
              <Image
                src={p.foto.src}
                alt={p.foto.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="pt-4">
              <p className="text-sm tabular-nums text-ink-4">{p.n}</p>
              <h3 className="mt-1 text-xl font-medium tracking-[-0.01em] text-ink">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink-3">{p.text}</p>
              {p.foto.credito ? (
                <CreditoFoto
                  credito={p.foto.credito.autor}
                  licencia={p.foto.credito.licencia}
                  fuenteUrl={p.foto.credito.fuenteUrl}
                  className="mt-3"
                />
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-3 sm:text-base">
        Este es nuestro servicio de{" "}
        <Link href="/importar" className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-silver">
          importación de autos a pedido
        </Link>
        : tú eliges el modelo, nosotros lo compramos, lo traemos y te lo entregamos con placas.
      </p>
    </Section>
  );
}
