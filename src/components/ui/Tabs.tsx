"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Pestaña = { id: string; label: string; content: ReactNode };

/**
 * Pestañas accesibles (patrón WAI-ARIA "tabs" con activación manual por
 * Enter/Espacio o por clic; las flechas, Inicio y Fin mueven el foco). El
 * contenido llega ya renderizado desde el servidor. Solo usa tokens, así que
 * funciona igual dentro de una banda `on-dark`.
 */
export function Tabs({
  pestañas,
  inicial,
  className,
}: {
  pestañas: Pestaña[];
  inicial?: string;
  className?: string;
}) {
  const base = useId();
  const [activa, setActiva] = useState(inicial && pestañas.some((p) => p.id === inicial) ? inicial : pestañas[0]?.id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const mover = (indice: number) => {
    const n = pestañas.length;
    refs.current[((indice % n) + n) % n]?.focus();
  };

  const alTeclear = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight") mover(i + 1);
    else if (e.key === "ArrowLeft") mover(i - 1);
    else if (e.key === "Home") mover(0);
    else if (e.key === "End") mover(pestañas.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        className="flex gap-6 overflow-x-auto border-b border-line px-5 sm:gap-8 sm:px-6 [scrollbar-width:none]"
      >
        {pestañas.map((p, i) => {
          const esActiva = p.id === activa;
          return (
            <button
              key={p.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${p.id}`}
              aria-selected={esActiva}
              aria-controls={`${base}-panel-${p.id}`}
              tabIndex={esActiva ? 0 : -1}
              onClick={() => setActiva(p.id)}
              onKeyDown={(e) => alTeclear(e, i)}
              className={cn(
                "relative shrink-0 whitespace-nowrap py-4 text-sm font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:transition-colors focus-visible:outline-none focus-visible:text-ink",
                esActiva ? "text-ink after:bg-ink" : "text-ink-3 after:bg-transparent hover:text-ink-2",
              )}
            >
              {p.label}
            </button>
          );
        })}
      </div>
      {pestañas.map((p) => (
        <div
          key={p.id}
          role="tabpanel"
          id={`${base}-panel-${p.id}`}
          aria-labelledby={`${base}-tab-${p.id}`}
          hidden={p.id !== activa}
          tabIndex={0}
          className="focus-visible:outline-none"
        >
          {p.content}
        </div>
      ))}
    </div>
  );
}
