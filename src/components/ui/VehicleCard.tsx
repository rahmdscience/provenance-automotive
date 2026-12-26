import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCategory } from "@/data/categories";
import { formatProduction, type Vehicle } from "@/data/vehicles";

interface VehicleCardProps {
  vehicle: Vehicle;
  priority?: boolean;
  sizes?: string;
  aspect?: string;
  /** Show the short description under the title */
  showSummary?: boolean;
  className?: string;
  indexLabel?: string;
}

export function VehicleCard({
  vehicle,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px",
  aspect = "aspect-[4/3]",
  showSummary = false,
  className = "",
  indexLabel,
}: VehicleCardProps) {
  const category = getCategory(vehicle.category);

  return (
    <article className={`group relative flex flex-col ${className}`}>
      <Link
        href={`/vehicles/${vehicle.slug}`}
        className="block focus-visible:outline-none"
        aria-label={`${vehicle.manufacturer} ${vehicle.model} (${formatProduction(vehicle)}), arsip ${vehicle.archiveNumber}`}
      >
        <figure className={`relative overflow-hidden bg-sand/25 ${aspect}`}>
          <Image
            src={vehicle.heroImage}
            alt={`${vehicle.manufacturer} ${vehicle.model} — foto arsip ${vehicle.archiveNumber}`}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"
          />
          <span className="absolute left-0 top-0 flex items-center gap-2 bg-paper px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
            <span aria-hidden className="h-1.5 w-1.5 bg-red" />
            {vehicle.archiveNumber}
          </span>
          <span className="absolute bottom-0 right-0 bg-ink/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory backdrop-blur-sm">
            {category.name}
          </span>
          <span
            aria-hidden
            className="absolute bottom-0 left-0 h-[3px] w-0 bg-red transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
          />
        </figure>

        <div className="flex items-start justify-between gap-4 pt-4">
          <div className="min-w-0">
            <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
              {indexLabel && <span className="text-red">{indexLabel}</span>}
              <span>{formatProduction(vehicle)}</span>
              <span aria-hidden className="h-px w-4 bg-ink/25" />
              <span>{vehicle.countryCode}</span>
            </div>
            <h3 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold uppercase leading-[0.98] tracking-[-0.005em] text-ink transition-colors duration-300 group-hover:text-red">
              {vehicle.model}
            </h3>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {vehicle.manufacturer} · {vehicle.modelCode}
            </p>
          </div>
          <span
            aria-hidden
            className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-ink/25 text-ink transition-all duration-300 group-hover:border-red group-hover:bg-red group-hover:text-ivory"
          >
            <ArrowUpRight size={16} strokeWidth={1.75} />
          </span>
        </div>

        {showSummary && (
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-ink/75">{vehicle.description}</p>
        )}
      </Link>
    </article>
  );
}
