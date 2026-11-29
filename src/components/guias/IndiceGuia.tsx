"use client";

import { useEffect, useState } from "react";

/**
 * Índice lateral de una guía: lee los <h2> del artículo al montar, les pone
 * un id si no lo tienen y marca el que está a la vista. Sin esto, una guía
 * de 2.500 palabras es una columna de texto sin asideros.
 */
export function IndiceGuia() {
  const [items, setItems] = useState<{ id: string; texto: string }[]>([]);
  const [activo, setActivo] = useState<string | null>(null);

  useEffect(() => {
    const h2s = Array.from(document.querySelectorAll<HTMLHeadingElement>("article [data-cuerpo-guia] h2"));
    const lista = h2s.map((h, i) => {
      if (!h.id) {
        h.id = `s-${i + 1}-${(h.textContent ?? "")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[̀-ͯ]/g, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "")
          .slice(0, 48)}`;
      }
      return { id: h.id, texto: h.textContent ?? "" };
    });
    const raf = requestAnimationFrame(() => setItems(lista));
    if (!("IntersectionObserver" in window) || lista.length === 0) return () => cancelAnimationFrame(raf);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActivo((visible.target as HTMLElement).id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    h2s.forEach((h) => obs.observe(h));
    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, []);

  if (items.length === 0) return null;
  return (
    <nav aria-label="En esta guía" className="text-sm">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-4">En esta guía</p>
      <ol className="mt-4 space-y-1 border-l border-line">
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={activo === it.id ? "location" : undefined}
              className={
                "-ml-px flex gap-3 border-l py-1.5 pl-4 leading-snug transition-colors " +
                (activo === it.id ? "border-ink text-ink" : "border-transparent text-ink-3 hover:text-ink")
              }
            >
              <span className="w-5 shrink-0 font-mono text-[11px] text-ink-4">{String(i + 1).padStart(2, "0")}</span>
              {it.texto}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
