import { Button } from "@/components/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { LUXCARS_CONFIG } from "@/lib/config";

/**
 * Búsqueda y verificación de un auto dentro de Perú: la línea para quien lo
 * quiere ya y no espera 40 días de importación. Vive en /comprar, debajo del
 * stock, porque es la respuesta natural cuando el listado no tiene lo que la
 * persona busca (el estado vacío del explorador enlaza aquí).
 *
 * El honorario sale de `LUXCARS_CONFIG.services.localSearch`: no se escribe a
 * mano, para que el pie, el FAQ y esta sección digan lo mismo.
 */

const PASOS: { title: string; text: string }[] = [
  {
    title: "Nos dices qué buscas",
    text: "Modelo, año, presupuesto y qué no negocias. Con eso salimos a buscar en dealers, particulares y consignaciones de Lima.",
  },
  {
    title: "Lo verificamos antes de que pagues",
    text: "Escaneo pre-compra con escáner profesional, VIN contra la base pública de EE.UU., cargas registrales y papeles. Si no pasa, seguimos buscando.",
  },
  {
    title: "Negociamos y cerramos contigo",
    text: "Te acompañamos en el precio, la transferencia notarial y la entrega. El informe verificado queda contigo.",
  },
];

const usd = (amount: number) => `USD ${amount.toLocaleString("en-US")}`;

export function BusquedaLocalSection() {
  const { localSearch } = LUXCARS_CONFIG.services;
  const mensaje =
    "Hola Luxcars, quiero que me busquen un auto en Lima y lo verifiquen antes de comprar. Busco:";
  const whatsapp = `https://wa.me/${LUXCARS_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(mensaje)}`;

  return (
    <Section tone="dark" padding="normal" id="busqueda-local">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <h2 className="max-w-2xl text-balance display-serif text-4xl leading-[1.04] text-ink sm:text-5xl lg:text-[3.5rem]">
            ¿Lo quieres ya y no está en nuestro stock? Lo buscamos en Lima y lo verificamos.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-[17px] leading-[1.65] text-ink-2">
            Para quien no quiere esperar una importación. Buscamos la unidad en el mercado peruano, la escaneamos
            y revisamos sus papeles antes de que pongas un sol.
          </p>
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {PASOS.map((paso, i) => (
              <li key={paso.title} className="py-5">
                <h3 className="text-xl font-medium text-ink">
                  <span className="mr-2 tabular-nums text-ink-4">{String(i + 1).padStart(2, "0")}</span>
                  {paso.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-3">{paso.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="panel-lux p-6 sm:p-8">
          <p className="text-sm text-ink-3">Honorario</p>
          <p className="mt-2 text-3xl font-medium text-ink">
            {usd(localSearch.feeFromUsd)} a {usd(localSearch.feeToUsd)}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-3">
            Según el precio del auto. Incluye el escaneo pre-compra de la unidad que compres y la revisión de
            papeles. Te lo confirmamos por escrito antes de empezar a buscar.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-ink-2">
            {[
              "Autos desde USD 15,000, nuevos o usados",
              "Sin esperar barco ni aduana: días, no semanas",
              "Informe verificado por Luxcars en cada unidad revisada",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Icon name="check" size={16} className="mt-0.5 shrink-0 text-silver-bright" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Button href={whatsapp} variant="whatsapp" data-ga-cta="comprar_busqueda_local_whatsapp">
              Dime qué buscas
            </Button>
            <Button href="/escaneo" variant="secondary" data-ga-cta="comprar_busqueda_local_escaneo">
              Ver el escaneo
            </Button>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-ink-4">
            Si ya tienes un auto visto y solo quieres revisarlo, el escaneo suelto cuesta aparte y se descuenta
            si luego contratas la búsqueda.
          </p>
        </div>
      </div>
    </Section>
  );
}
