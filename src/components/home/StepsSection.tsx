import { Button } from "../Button";
import { type IconName } from "../ui/Icon";
import { Section, SectionHeader } from "../ui/Section";

export type Step = { icon: IconName; title: string; text: string };

export const IMPORT_STEPS: Step[] = [
  { icon: "search", title: "Buscamos", text: "El modelo exacto en dealers verificados de EE.UU." },
  { icon: "scan", title: "Inspeccionamos", text: "CarFax, AutoCheck y revisión presencial antes de pagar." },
  { icon: "ship", title: "Embarcamos", text: "Flete marítimo asegurado hasta el Callao." },
  { icon: "key", title: "Entregamos", text: "Nacionalizado, con placas y listo para circular." },
];

export function StepsRow({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="border-t border-line pt-4">
          <h3 className="text-lg font-semibold text-ink">
            <span className="mr-2 tabular-nums text-ink-4">{String(i + 1).padStart(2, "0")}</span>
            {s.title}
          </h3>
          <p className="mt-1.5 text-base leading-relaxed text-ink-2">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function StepsSection() {
  return (
    <Section id="timeline" tone="bg">
      <SectionHeader
        eyebrow="Importación a pedido"
        title="De Miami a tu cochera en cuatro pasos"
        description="Entre 30 y 60 días según el plan. Seguimiento semanal por WhatsApp."
        action={
          <Button href="/como-funciona" variant="secondary">
            Ver el proceso completo
          </Button>
        }
      />
      <div className="mt-10">
        <StepsRow steps={IMPORT_STEPS} />
      </div>
    </Section>
  );
}
