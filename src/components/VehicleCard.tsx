import {
  CATEGORY_LABEL,
  CONSIGNMENT_LABEL,
  STATUS_LABEL,
  isConsignment,
  nombreMarca,
  type StockVehicle,
} from "@/lib/stockLabels";
import { findBrandLogo, LOGO_MODE_CLASS_CLARO, type LogoMode } from "@/lib/brandLogos";
import { formatCurrency, formatNumber } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "./ui/Badge";
import { Icon } from "./ui/Icon";

const STATUS_TONE = {
  disponible: "ok",
  reservado: "warn",
  en_transito: "info",
  vendido: "neutral",
} as const;

/**
 * Tarjeta de vehículo (dirección v2): foto 4:3 sin borde ni sombra y debajo
 * tres líneas: nombre, datos y precio. Toda la tarjeta es el enlace; el hover
 * aclara la foto. La etiqueta sobre la foto solo aparece cuando el estado NO
 * es "disponible".
 */
export function VehicleCard({
  vehicle,
  priority = false,
}: {
  vehicle: StockVehicle;
  priority?: boolean;
}) {
  const href = `/comprar/${vehicle.slug ?? vehicle.id}`;
  const sold = vehicle.status === "vendido";
  const cover = vehicle.coverPhoto?.url ?? vehicle.photos[0]?.url ?? null;
  const logo = findBrandLogo(vehicle.brand);
  const marca = nombreMarca(vehicle.brand);
  const nombre = [marca, vehicle.model, vehicle.trim].filter(Boolean).join(" ");

  return (
    <article
      // Los lee el listener de GoogleAnalytics.tsx (evento stock_card_click)
      // sin que la tarjeta tenga que volverse componente de cliente.
      data-ga-vehicle-id={vehicle.id}
      data-ga-vehicle-brand={vehicle.brand}
      data-ga-vehicle-model={vehicle.model}
      data-ga-vehicle-status={vehicle.status}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgba(17,17,20,0.28)] ${sold ? "opacity-60" : ""}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
        {cover ? (
          <Image
            src={cover}
            alt={vehicle.coverPhoto?.alt ?? vehicle.title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            /* Zoom leve desde arriba del centro: recorta el sello "EN VENTA"
               que viene impreso en la esquina inferior de las fotos. */
            className="scale-[1.12] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.16]"
          />
        ) : (
          <VehiclePlaceholder brand={vehicle.brand} logo={logo} />
        )}
        <div className="absolute left-3 top-3">
          <Badge tone={STATUS_TONE[vehicle.status]} dot onPhoto>
            {STATUS_LABEL[vehicle.status]}
          </Badge>
        </div>
        {vehicle.photos.length > 1 ? (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
            <Icon name="images" size={14} />
            {vehicle.photos.length}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-medium leading-snug tracking-[-0.01em] text-ink">
          <Link href={href} className="after:absolute after:inset-0">
            {nombre}
          </Link>
        </h3>
        <ul className="mt-2 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-sm text-ink-3">
          <li className="inline-flex items-center gap-1.5">
            <Icon name="calendar" size={15} className="text-ink-4" />
            {vehicle.year}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Icon name="gauge" size={15} className="text-ink-4" />
            {formatNumber(vehicle.mileageKm)} km
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Icon name="fuel" size={15} className="text-ink-4" />
            {CATEGORY_LABEL[vehicle.category]}
          </li>
          {isConsignment(vehicle) ? (
            <li className="inline-flex items-center gap-1.5">
              <Icon name="tag" size={15} className="text-ink-4" />
              {CONSIGNMENT_LABEL}
            </li>
          ) : null}
        </ul>
        <div className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-4">
          <p className="text-xl font-semibold tabular-nums tracking-tight text-ink">
            {vehicle.price !== null
              ? formatCurrency(vehicle.price, "en-US", vehicle.currency)
              : "A consultar"}
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-ink-3 transition-colors group-hover:text-ink">
            Ver ficha
            <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}

/**
 * Sin foto propia se muestra el logo de la marca sobre un degradado.
 * Nunca una foto de otra unidad.
 */
export function VehiclePlaceholder({
  brand,
  logo,
  large = false,
}: {
  brand: string;
  logo: { src: string; mode: LogoMode } | null;
  large?: boolean;
}) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(70%_60%_at_50%_40%,#ffffff_0%,#e9e9ec_100%)]">
      {logo ? (
        <Image
          src={logo.src}
          alt=""
          width={160}
          height={90}
          unoptimized
          className={`${large ? "h-14 sm:h-20" : "h-9 sm:h-11"} w-auto max-w-[60%] object-contain opacity-80 ${LOGO_MODE_CLASS_CLARO[logo.mode]}`}
        />
      ) : (
        <span className={`${large ? "text-4xl sm:text-5xl" : "text-2xl"} font-semibold uppercase tracking-[0.2em] text-ink-3`}>{brand}</span>
      )}
      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1 text-[11px] font-medium text-ink-3">
        <Icon name="camera" size={14} />
        Fotos por WhatsApp
      </span>
    </div>
  );
}
