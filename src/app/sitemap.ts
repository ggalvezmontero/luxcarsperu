import type { MetadataRoute } from "next";
import { LUXCARS_CONFIG } from "@/lib/config";
import { GUIAS, rutaGuia } from "@/lib/guias";
import { MARCAS_IMPORTABLES, rutaMarca } from "@/lib/importExamples/marca";
import { rutaModelo, tienePaginaPropia } from "@/lib/importExamples/modelo";
import { getImportExamples } from "@/lib/importExamples/servidor";
import { isDatabaseConfigured } from "@/lib/db/client";
import { getPublishedVehicles } from "@/lib/db/vehicles";

const BASE = LUXCARS_CONFIG.contact.website;

/**
 * Sin esto el sitemap se genera una sola vez en el build y un auto publicado
 * desde el portal no entra hasta el siguiente despliegue. Una vez al día
 * basta: Google llega antes a un auto nuevo por el enlace desde /comprar.
 *
 * `lastModified` solo donde la fecha es REAL (guías: su revisión; stock: su
 * publicación). Antes las páginas fijas, los modelos y las marcas llevaban la
 * hora del build: 57 de 69 URLs con la misma fecha (auditoría SEO del 5 dic
 * 2026). Google usa lastmod solo si es consistentemente exacto, así que las
 * fechas falsas le restaban valor también a las verdaderas. Sin fecha conocida,
 * mejor no declarar ninguna.
 */
export const revalidate = 86400;

/**
 * Fichas del stock publicado, con la MISMA URL que la ficha declara como
 * canónica (`/comprar/<slug o id>`). Nunca lanza y nunca inventa: sin base de
 * datos (modo demo) o ante cualquier error devuelve `[]` y el sitemap queda
 * exactamente como antes. Los vendidos no entran: la ficha sigue viva, pero no
 * es una página que queramos empujar a Google.
 */
async function fichasDelStock(): Promise<MetadataRoute.Sitemap> {
  if (!isDatabaseConfigured()) return [];
  try {
    // 100 es el máximo que admite la consulta; hoy sobra.
    const autos = await getPublishedVehicles({ limit: 100, sort: "recientes" });
    return autos
      .filter((v) => v.status !== "vendido")
      .map((v) => {
        const publicado = v.publishedAt ? new Date(v.publishedAt) : null;
        return {
          url: `${BASE}/comprar/${v.slug ?? v.id}`,
          ...(publicado && !Number.isNaN(publicado.getTime())
            ? { lastModified: publicado }
            : {}),
          changeFrequency: "weekly" as const,
          priority: 0.7,
        };
      });
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fijas: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    // Una URL por línea de negocio: son las páginas que capturan la búsqueda
    // comercial ("comprar auto de lujo en Lima", "importar auto de EE. UU.",
    // "vender mi auto en consignación"), no solo la de importación.
    { url: `${BASE}/comprar`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/importar`, changeFrequency: "monthly", priority: 0.9 },
    // La calculadora en su propia URL: responde "calculadora importación de
    // autos Perú", que como ancla de la portada no tenía página.
    { url: `${BASE}/calculadora`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/vender`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/escaneo`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/como-funciona`, changeFrequency: "monthly", priority: 0.8 },
    // Hoja de ruta del cliente a pedido (pasos, pagos, firmas): la versión web
    // del PDF que el asesor deja después de la cita.
    { url: `${BASE}/importar/ruta`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/faq`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/terminos`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/privacidad`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/cookies`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/libro-de-reclamaciones`, changeFrequency: "yearly", priority: 0.3 },
  ];

  // Cada ejemplo que se puede cotizar entra con SU página (`/importar/<id>`):
  // son las URLs que capturan búsquedas de modelo concreto ("cuánto cuesta
  // importar una Tundra a Perú"). Antes entraban como `/?simular=<id>`, que es
  // la portada con un parámetro y canoniza a "/": Google las fundía en una.
  // Salen de la misma lista que pinta la web (la base, o el respaldo del
  // repositorio si la base no responde): nunca lanza.
  const { vehiculos: ejemplos } = await getImportExamples();
  const vehiculos: MetadataRoute.Sitemap = ejemplos.filter(tienePaginaPropia).map((v) => ({
    url: `${BASE}${rutaModelo(v.id)}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Una página por marca: "[marca] en Perú" / "[marca] precio Perú".
  const marcas: MetadataRoute.Sitemap = MARCAS_IMPORTABLES.map((m) => ({
    url: `${BASE}${rutaMarca(m.nombre)}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // Las guías: una por búsqueda informativa (costo, requisitos, arancel, ISC).
  const guias: MetadataRoute.Sitemap = [
    { url: `${BASE}/guias`, changeFrequency: "monthly", priority: 0.7 },
    ...GUIAS.map((g) => ({
      url: `${BASE}${rutaGuia(g.slug)}`,
      // La fecha real de la última revisión del contenido, no la del despliegue.
      lastModified: new Date(`${g.actualizada}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  // El stock va AL FINAL: lo de arriba no cambia de orden ni de contenido.
  const stock = await fichasDelStock();

  return [...fijas, ...vehiculos, ...marcas, ...guias, ...stock];
}
