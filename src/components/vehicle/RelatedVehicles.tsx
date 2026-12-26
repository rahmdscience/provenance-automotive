import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleCard } from "@/components/ui/VehicleCard";
import { getRelatedVehicles, type Vehicle } from "@/data/vehicles";

export function RelatedVehicles({ vehicle }: { vehicle: Vehicle }) {
  const related = getRelatedVehicles(vehicle);
  if (related.length === 0) return null;

  return (
    <section id="terkait" className="scroll-mt-[116px] border-b border-ink/15 bg-ivory">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <SectionHeading
            index="07"
            kicker="Kendaraan Terkait / Related Vehicles"
            title="Bacaan Lanjutan"
            description="Tiga arsip lain yang berbagi kategori, era, atau semangat rekayasa dengan kendaraan ini."
            aside={
              <Link
                href="/collection"
                className="link-editorial group w-fit font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
              >
                Telusuri seluruh koleksi
                <ArrowRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {related.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.07} className={i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <VehicleCard
                vehicle={item}
                indexLabel={String(i + 1).padStart(2, "0")}
                aspect="aspect-[4/3]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
