import type { Vehicle } from "@/lib/db/types";

/** Tipos y etiquetas del stock compartidos por servidor y cliente. */
export type StockVehicle = Vehicle & { isDemo?: boolean };

/**
 * Un consignado es el auto de un cliente que Luxcars vende por él, sin
 * exclusividad. Se publica junto al stock propio pero SIEMPRE etiquetado:
 * el comprador debe saber antes de la visita que el dueño es otro.
 */
export function isConsignment(vehicle: Pick<Vehicle, "source">) {
  return vehicle.source === "consignacion";
}

export const CONSIGNMENT_LABEL = "En consignación";
export const OWN_STOCK_LABEL = "Stock propio";

export const STATUS_LABEL: Record<Vehicle["status"], string> = {
  disponible: "Disponible",
  reservado: "Reservado",
  vendido: "Vendido",
  en_transito: "En camino",
};

export const CATEGORY_LABEL: Record<Vehicle["category"], string> = {
  gasolina: "Gasolina",
  hev: "Híbrido",
  diesel: "Diésel",
  ev: "Eléctrico",
  phev: "Híbrido enchufable",
};

/**
 * Marca como nombre propio para mostrar ("MAZDA" → "Mazda"). Las siglas de
 * tres letras o menos (BMW, KIA, RAM) se quedan en mayúsculas. El dato en la
 * base no cambia.
 */
export function nombreMarca(brand: string): string {
  const b = brand.trim();
  return b.length > 3 && b === b.toUpperCase() ? b.charAt(0) + b.slice(1).toLowerCase() : b;
}
