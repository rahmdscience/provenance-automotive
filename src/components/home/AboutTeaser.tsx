import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const principles = [
  {
    title: "Akurasi di atas sensasi",
    text: "Setiap angka dan tanggal berasal dari sumber publik yang dapat ditelusuri. Jika data belum terverifikasi, arsip menulis “Not available” — bukan menebak.",
  },
  {
    title: "Foto berlisensi",
    text: "Semua foto berasal dari Wikimedia Commons dengan lisensi terbuka. Nama fotografer, lisensi, dan tautan sumber tercantum jelas di setiap gambar.",
  },
  {
    title: "Ilustrasi yang jujur",
    text: "Pelat teknik digambar ulang secara digital dari data dimensi dan selalu diberi label sebagai ilustrasi arsip — bukan blueprint pabrikan asli.",
  },
  {
    title: "Tanpa jual beli",
    text: "Tidak ada harga, tautan afiliasi, atau ruang showroom. Situs ini adalah arsip editorial independen, bukan marketplace.",
  },
];

export function AboutTeaser() {
  return (
    <section className="relative overflow-hidden border-b border-ink/15 bg-ivory">
      <div className="bp-paper-grid pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-70" aria-hidden />
      <div className="relative mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-16">
        <Reveal>
          <SectionHeading
            index="04"
            kicker="Tentang Arsip / About"
            title="Arsip, Bukan Katalog Jual Beli."
            description="Provenance adalah arsip digital independen tentang mobil yang layak dibaca ulang — bukan sekadar dilihat. Kami mendokumentasikan desain, teknik, dan konteks sejarah tanpa kepentingan komersial."
            aside={
              <p className="font-jp text-[11px] tracking-[0.4em] text-muted">自動車アーカイブ ・ 技術資料 ・ 保存版</p>
            }
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-ink/20 bg-paper p-6 sm:p-8">
              <div>
                <p className="font-display text-[clamp(1.9rem,3.1vw,2.8rem)] font-semibold uppercase leading-[1.02] text-ink">
                  “Kendaraan yang hebat layak dicatat seperti karya arsitektur — dengan konteks,
                  detail, dan sumber.”
                </p>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Prinsip Editorial No. 01
                </p>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-ink/15 pt-6">
                <Link href="/about" className="btn-square group">
                  Baca filosofi arsip
                  <ArrowRight
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
                <Link href="/credits" className="link-editorial font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
                  Kredit & lisensi
                </Link>
              </div>
            </div>
          </Reveal>

          <ol className="lg:col-span-6 lg:col-start-7">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <li className="grid grid-cols-[auto_1fr] gap-x-5 border-b border-ink/20 py-6 first:border-t first:border-ink/20 sm:gap-x-8">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-red">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold uppercase leading-tight text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-ink/75">{p.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
