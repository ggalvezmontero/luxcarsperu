import Image from "next/image";
import { Button } from "../Button";
import { Section } from "../ui/Section";
import { ScanBand } from "./ScanBand";
import { Icon } from "@/components/ui/Icon";

const POINTS = [
  "Sin contrato de exclusividad",
  "Lo sigues manejando mientras se vende",
  "Si lo vendes tú, no pagas comisión",
];

export function ConsignmentBand() {
  return (
    <Section id="consignacion" tone="bg" padding="none" className="pb-10 pt-20 sm:pb-12 lg:pb-16 lg:pt-28">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-2 lg:col-span-7">
          <Image
            src="/images/portadas/vender-range-rover-casa.webp"
            alt="Range Rover Sport negra estacionada frente al garaje de una casa moderna"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-[66%_62%]"
          />
        </div>
        <div className="lg:col-span-5">
          <h2 className="text-balance display-serif text-4xl leading-[1.04] text-ink sm:text-5xl lg:text-[3.5rem]">
            Lo vendemos por ti. Tú lo sigues usando.
          </h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 py-4 text-[17px] text-ink-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ok/15 text-ok">
                  <Icon name="check" size={14} strokeWidth={2.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Button href="/cuenta/vender" variant="accent" size="lg" data-ga-cta="portada_consignacion_publicar">
              Publicar mi auto
            </Button>
            <Button href="/vender#tasacion" variant="secondary" size="lg" data-ga-cta="portada_consignacion_tasar">
              Tasar mi auto gratis
            </Button>
          </div>
        </div>
      </div>
      <ScanBand embebida />
    </Section>
  );
}
