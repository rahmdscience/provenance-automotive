import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getVehiclesWithKnowledge } from "@/lib/cms/archive";

/**
 * Index-page bridge between knowledge files and the vehicle archive. Links
 * jump straight to the RELATED KNOWLEDGE section on each vehicle sheet.
 */
export async function VehicleKnowledgeLinks() {
  const items = await getVehiclesWithKnowledge();
  if (items.length === 0) return null;

  return (
    <ul className="mt-10 grid grid-cols-1 gap-x-10 border-t border-ink/20 sm:grid-cols-2">
      {items.map(({ vehicle, entries }) => (
        <li key={vehicle.slug} className="border-b border-ink/15">
          <Link
            href={`/vehicles/${vehicle.slug}#pengetahuan`}
            className="group flex items-center gap-4 py-4"
          >
            <span className="relative block h-14 w-20 shrink-0 overflow-hidden bg-sand/25">
              <Image
                src={vehicle.heroImage}
                alt=""
                fill
                sizes="80px"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                {vehicle.archiveNumber} · {vehicle.manufacturer}
              </span>
              <span className="mt-0.5 block truncate font-display text-[21px] font-semibold uppercase leading-none text-ink transition-colors duration-300 group-hover:text-red">
                {vehicle.model}
              </span>
              <span className="mt-1.5 block truncate font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                {entries.map((entry) => entry.article.id).join(" · ")} — {entries.length} berkas
              </span>
            </span>
            <ArrowUpRight
              size={16}
              strokeWidth={1.75}
              aria-hidden
              className="shrink-0 text-ink transition-colors duration-300 group-hover:text-red"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
