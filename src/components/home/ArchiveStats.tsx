import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getArchiveStats } from "@/data/stats";

export function ArchiveStats() {
  const stats = getArchiveStats();
  const items = [
    { value: stats.vehicles, label: "Kendaraan Terarsip", en: "Vehicles" },
    { value: stats.manufacturers, label: "Pabrikan", en: "Manufacturers" },
    { value: stats.countries, label: "Negara Asal", en: "Countries" },
    { value: stats.decades, label: "Dekade Produksi", en: "Decades" },
  ];

  return (
    <section className="bp-surface relative overflow-hidden border-b border-ivory/10 text-ivory">
      <span
        aria-hidden
        className="text-vertical pointer-events-none absolute right-5 top-16 hidden font-jp text-[10px] tracking-[0.5em] text-ivory/30 lg:block"
      >
        自動車アーカイブ ・ 統計資料
      </span>

      <div className="relative mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
        <Reveal>
          <SectionHeading
            light
            index="03"
            kicker="Arsip dalam Angka / By the Numbers"
            title="Catatan Statistik"
            description="Angka yang terus bertambah seiring akuisisi arsip baru. Setiap entri melewati pencatatan sumber, verifikasi spesifikasi, dan kurasi foto sebelum diterbitkan."
            aside={
              <p className="stamp w-fit -rotate-2 text-ivory/75">
                Arsip Terverifikasi
                <br />
                <span className="tracking-[0.3em]">Provenance · 2026</span>
              </p>
            }
          />
        </Reveal>

        <dl className="mt-14 grid grid-cols-2 border-t border-ivory/20 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 0.08}
              className={`relative border-b border-ivory/15 px-4 py-8 sm:px-6 lg:border-b-0 lg:px-8 lg:py-10 ${
                i > 0 ? "lg:border-l lg:border-ivory/20" : ""
              } ${i % 2 === 1 ? "border-l border-ivory/15 lg:border-l" : ""}`}
            >
              <dt className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/55">
                <span>{item.label}</span>
                <span aria-hidden className="hidden text-ivory/35 sm:inline">{item.en}</span>
              </dt>
              <dd className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-[clamp(4rem,8.4vw,7.5rem)] font-semibold leading-[0.82] tracking-[-0.02em] text-ivory">
                  {String(item.value).padStart(2, "0")}
                </span>
                <span aria-hidden className="mb-1 inline-block h-2.5 w-2.5 bg-red" />
              </dd>
              <div className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/40">
                <span aria-hidden className="h-px flex-1 bg-ivory/20" />
                <span>0{i + 1}</span>
              </div>
            </Reveal>
          ))}
        </dl>

        <div className="mt-8 flex flex-col gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Cakupan produksi: {stats.productionRange.start} — {stats.productionRange.end} ·{" "}
            {stats.photos} foto berlisensi
          </p>
          <p>Data per Desember 2026 · Diperbarui berkala</p>
        </div>
      </div>
    </section>
  );
}
