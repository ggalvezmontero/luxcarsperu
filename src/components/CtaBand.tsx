import { LUXCARS_CONFIG } from "@/lib/config";
import { Button } from "./Button";
import { WhatsAppIcon } from "./ui/Icon";

export function CtaBand({
  title = "¿Tienes un auto en mente?",
  text = "Cuéntanos cuál y te decimos si conviene traerlo, cuánto cuesta puesto en Lima y en cuánto tiempo llega.",
  message = "Hola Luxcars, tengo un auto en mente y quiero saber si conviene importarlo.",
  secondaryHref = "/#contact",
  secondaryLabel = "Dejar mis datos",
}: {
  title?: string;
  text?: string;
  message?: string;
  /** Acción secundaria: por defecto el formulario de contacto. */
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  const href = `https://wa.me/${LUXCARS_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  return (
    <div className="on-dark relative overflow-hidden rounded-2xl bg-[#0a0a0b] px-6 py-14 text-center sm:px-10 sm:py-20">
      <div className="relative mx-auto max-w-2xl">
        <h2 className="text-balance display-serif text-4xl leading-[1.04] text-ink sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h2>
        <p className="mt-5 text-pretty text-[17px] leading-[1.65] text-ink-2">{text}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          <Button href={href} variant="whatsapp" size="lg" data-ga-cta="banda_cierre_whatsapp">
            <WhatsAppIcon size={20} />
            Escribir por WhatsApp
          </Button>
          <Button href={secondaryHref} variant="secondary" size="lg" data-ga-cta="banda_cierre_secundario">
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
