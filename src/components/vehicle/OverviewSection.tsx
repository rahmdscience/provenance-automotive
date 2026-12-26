import { Reveal } from "@/components/motion/Reveal";
import type { Vehicle } from "@/data/vehicles";
import { DetailHeading } from "./DetailHeading";

export function OverviewSection({ vehicle }: { vehicle: Vehicle }) {
  return (
    <section id="ikhtisar" className="scroll-mt-[116px] border-b border-ink/15 bg-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <DetailHeading
            index="01"
            kicker="Ikhtisar / Overview"
            title="Catatan Editorial"
            jp="概要 ・ 解説"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Data card */}
          <Reveal className="lg:col-span-4">
            <aside className="flex h-full flex-col justify-between border-l-2 border-red bg-ivory/70 p-6 sm:p-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Julukan Arsip
                  <span aria-hidden className="ml-3 font-jp tracking-[0.24em]">
                    異名
                  </span>
                </p>
                <p className="mt-4 font-display text-[clamp(2rem,3.4vw,3rem)] font-bold uppercase leading-[0.98] tracking-[-0.01em] text-ink">
                  “{vehicle.epithet}”
                </p>
                <p className="mt-5 text-[13.5px] leading-relaxed text-ink/70">
                  {vehicle.manufacturer} {vehicle.model} tercatat sebagai {vehicle.vehicleClass.toLowerCase()} dengan
                  arsip {vehicle.archiveNumber}.
                </p>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-ink/15 pt-5">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Kelas
                  </dt>
                  <dd className="mt-1 text-[13px] leading-snug text-ink">{vehicle.vehicleClass}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Bodi
                  </dt>
                  <dd className="mt-1 text-[13px] leading-snug text-ink">{vehicle.bodyStyle}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                    Produksi
                  </dt>
                  <dd className="mt-1 text-[13px] leading-snug text-ink">{vehicle.productionNote}</dd>
                </div>
              </dl>
            </aside>
          </Reveal>

          {/* Narrative */}
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <div className="space-y-6">
                {vehicle.overview.map((paragraph, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "text-[17px] leading-[1.8] text-ink first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[70px] first-letter:font-bold first-letter:leading-[0.8] first-letter:text-red sm:text-[18px]"
                        : "text-[15.5px] leading-[1.85] text-ink/80"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-10 border-t border-ink/20 pt-6">
                <h3 className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink">
                  <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                  Poin Penting
                  <span
                    aria-hidden
                    className="font-jp text-[9.5px] font-normal tracking-[0.28em] text-muted"
                  >
                    要点
                  </span>
                </h3>
                <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-2">
                  {vehicle.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-b border-ink/12 py-3.5 text-[14px] leading-snug text-ink/85"
                    >
                      <span aria-hidden className="mt-[7px] h-1.5 w-3 shrink-0 bg-red" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <figure className="mt-10 border-l-2 border-ink bg-ivory/60 py-6 pl-6 pr-5 sm:pl-8 sm:pr-8">
                <span
                  aria-hidden
                  className="block font-display text-[64px] font-bold leading-[0.6] text-red"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-3 font-display text-[clamp(1.45rem,2.5vw,2.2rem)] font-medium uppercase leading-[1.16] tracking-[0.005em] text-ink">
                  {vehicle.legacy}
                </blockquote>
                <figcaption className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                  <span aria-hidden className="h-1.5 w-1.5 bg-red" />
                  Warisan · 遺産
                  <span aria-hidden className="h-px w-4 bg-ink/25" />
                  {vehicle.manufacturer} {vehicle.model}, {vehicle.archiveNumber}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
