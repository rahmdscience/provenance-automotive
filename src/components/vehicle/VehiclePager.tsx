import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getArchiveNeighbours } from "@/data/stats";

interface VehiclePagerProps {
  slug: string;
}

export function VehiclePager({ slug }: VehiclePagerProps) {
  const { prev, next } = getArchiveNeighbours(slug);

  return (
    <nav aria-label="Navigasi arsip sebelumnya dan berikutnya" className="bg-paper">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 border-b border-ink/15 sm:grid-cols-2">
        <Link
          href={`/vehicles/${prev.slug}`}
          className="group flex flex-col gap-4 border-b border-ink/15 px-5 py-8 transition-colors hover:bg-ivory sm:border-b-0 sm:border-r sm:px-8 lg:px-12 lg:py-10 xl:pl-16"
        >
          <span className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            <ArrowLeft
              size={14}
              strokeWidth={1.75}
              aria-hidden
              className="text-red transition-transform duration-300 group-hover:-translate-x-1"
            />
            Arsip Sebelumnya · {prev.archiveNumber}
          </span>
          <span className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold uppercase leading-[0.95] text-ink transition-colors duration-300 group-hover:text-red">
            {prev.manufacturer} {prev.model}
          </span>
        </Link>

        <Link
          href={`/vehicles/${next.slug}`}
          className="group flex flex-col items-start gap-4 px-5 py-8 transition-colors hover:bg-ivory sm:items-end sm:px-8 sm:text-right lg:px-12 lg:py-10 xl:pr-16"
        >
          <span className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Arsip Berikutnya · {next.archiveNumber}
            <ArrowRight
              size={14}
              strokeWidth={1.75}
              aria-hidden
              className="text-red transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
          <span className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold uppercase leading-[0.95] text-ink transition-colors duration-300 group-hover:text-red">
            {next.manufacturer} {next.model}
          </span>
        </Link>
      </div>
    </nav>
  );
}
