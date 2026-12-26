import { Info } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { formatProduction, type Vehicle } from "@/data/vehicles";
import { DetailHeading } from "./DetailHeading";

const NA = "Not available";

interface SpecRow {
  label: string;
  value: string;
}

interface SpecGroup {
  code: string;
  name: string;
  en: string;
  jp: string;
  rows: SpecRow[];
}

function buildGroups(vehicle: Vehicle): SpecGroup[] {
  const s = vehicle.specifications;
  return [
    {
      code: "A",
      name: "Umum",
      en: "General",
      jp: "一般",
      rows: [
        { label: "Pabrikan", value: vehicle.manufacturer },
        { label: "Model", value: vehicle.model },
        { label: "Kode Model", value: vehicle.modelCode },
        { label: "Tahun Produksi", value: `${formatProduction(vehicle)} (${vehicle.productionNote})` },
        { label: "Negara Asal", value: `${vehicle.country} (${vehicle.countryCode})` },
        { label: "Kelas Kendaraan", value: vehicle.vehicleClass },
        { label: "Gaya Bodi", value: vehicle.bodyStyle },
        { label: "Nomor Arsip", value: vehicle.archiveNumber },
      ],
    },
    {
      code: "B",
      name: "Mesin",
      en: "Engine",
      jp: "エンジン",
      rows: [
        { label: "Kode Mesin", value: s.engineCode },
        { label: "Konfigurasi", value: s.engineConfiguration },
        { label: "Kapasitas Silinder", value: s.displacement },
        { label: "Sistem Bahan Bakar", value: s.fuelSystem },
        { label: "Aspirasi", value: s.aspiration },
        { label: "Tenaga Maksimum", value: s.maxPower },
        { label: "Torsi Maksimum", value: s.maxTorque },
      ],
    },
    {
      code: "C",
      name: "Transmisi & Penggerak",
      en: "Transmission & Drivetrain",
      jp: "トランスミッション",
      rows: [
        { label: "Transmisi", value: s.transmission },
        { label: "Jumlah Percepatan", value: s.gears },
        { label: "Penggerak Roda", value: s.drivetrain },
      ],
    },
    {
      code: "D",
      name: "Performa",
      en: "Performance",
      jp: "性能",
      rows: [
        { label: "Kecepatan Puncak", value: s.topSpeed },
        { label: "Akselerasi 0–100 km/jam", value: s.acceleration },
        { label: "Bobot Kosong", value: s.weight },
      ],
    },
    {
      code: "E",
      name: "Dimensi",
      en: "Dimensions",
      jp: "寸法",
      rows: [
        { label: "Panjang", value: s.length },
        { label: "Lebar", value: s.width },
        { label: "Tinggi", value: s.height },
        { label: "Sumbu Roda (Wheelbase)", value: s.wheelbase },
      ],
    },
  ];
}

function SpecValue({ value }: { value: string }) {
  if (value === NA) {
    return (
      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <span aria-hidden className="inline-block h-px w-3 bg-muted/60" />
        {NA}
      </span>
    );
  }
  return <span className="text-[15px] font-medium leading-snug text-ink">{value}</span>;
}

function headlineValue(value: string): string {
  return value === NA ? NA : value.split(" @")[0];
}

export function SpecTable({ vehicle }: { vehicle: Vehicle }) {
  const groups = buildGroups(vehicle);
  const s = vehicle.specifications;
  const keyFigures = [
    { label: "Tenaga Maksimum", jp: "最高出力", value: headlineValue(s.maxPower) },
    { label: "Torsi Maksimum", jp: "最大トルク", value: headlineValue(s.maxTorque) },
    { label: "Akselerasi 0–100", jp: "加速", value: s.acceleration },
    { label: "Bobot", jp: "車重", value: s.weight },
  ];

  return (
    <section id="spesifikasi" className="scroll-mt-[116px] border-b border-ink/15 bg-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <DetailHeading
            index="03"
            kicker="Spesifikasi / Specifications"
            title="Lembar Data Teknis"
            jp="技術資料 ・ 仕様"
            description="Setiap angka dicatat dengan satuan yang konsisten. Kolom yang belum dapat diverifikasi dari sumber publik ditulis apa adanya sebagai “Not available” — tanpa estimasi."
          />
        </Reveal>

        {/* Headline figures */}
        <Reveal delay={0.06}>
          <dl className="mt-12 grid grid-cols-2 border-y border-ink/20 lg:grid-cols-4">
            {keyFigures.map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col-reverse gap-2 px-4 py-6 sm:px-6 sm:py-7 ${
                  i % 2 === 1 ? "border-l border-ink/15" : ""
                } ${i > 1 ? "border-t border-ink/15 lg:border-t-0" : ""} ${
                  i === 2 ? "lg:border-l lg:border-ink/15" : ""
                }`}
              >
                <dt className="flex items-baseline justify-between gap-3 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                  <span>{item.label}</span>
                  <span aria-hidden className="hidden font-jp text-[9px] tracking-[0.24em] text-muted/70 sm:inline">
                    {item.jp}
                  </span>
                </dt>
                <dd
                  className={`break-words font-display font-semibold uppercase leading-[0.98] tracking-[-0.005em] ${
                    item.value === NA
                      ? "font-mono text-[13px] font-normal tracking-[0.14em] text-muted"
                      : item.value.length > 16
                        ? "text-[clamp(1.2rem,2.1vw,1.85rem)] leading-[1.08] text-ink"
                        : "text-[clamp(1.6rem,3vw,2.5rem)] text-ink"
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Grouped tables */}
        <div className="mt-14">
          {groups.map((group, gi) => (
            <Reveal key={group.code} delay={Math.min(gi * 0.04, 0.12)}>
              <section
                aria-labelledby={`spec-group-${group.code}`}
                className="grid grid-cols-1 gap-6 border-t border-ink/20 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-[42px] font-bold leading-none text-red">
                      {group.code}
                    </span>
                    <div>
                      <h3
                        id={`spec-group-${group.code}`}
                        className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold uppercase leading-none text-ink"
                      >
                        {group.name}
                      </h3>
                      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                        <span>{group.en}</span>
                        <span aria-hidden className="h-px w-3 bg-ink/25" />
                        <span className="font-jp tracking-[0.24em]">{group.jp}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <table className="w-full table-fixed border-collapse text-left">
                    <caption className="sr-only">
                      Spesifikasi {group.name} — {vehicle.manufacturer} {vehicle.model}
                    </caption>
                    <tbody>
                      {group.rows.map((row) => (
                        <tr key={row.label} className="border-b border-ink/15 first:border-t first:border-ink/15">
                          <th
                            scope="row"
                            className="w-[42%] py-3.5 pr-4 align-top font-mono text-[10.5px] font-normal uppercase leading-relaxed tracking-[0.16em] text-muted sm:w-[36%] sm:pr-6"
                          >
                            {row.label}
                          </th>
                          <td className="py-3.5 align-top">
                            <SpecValue value={row.value} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </Reveal>
          ))}
        </div>

        {/* Spec note */}
        <Reveal>
          <div className="mt-6 flex flex-col gap-4 border border-ink/20 bg-ivory p-5 sm:flex-row sm:items-start sm:p-6">
            <span
              aria-hidden
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink/25 text-red"
            >
              <Info size={16} strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                Catatan versi & data
              </p>
              <p className="mt-2 max-w-4xl text-[14px] leading-relaxed text-ink/80">{vehicle.specNote}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
