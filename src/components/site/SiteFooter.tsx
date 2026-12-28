import Link from "next/link";
import { ArrowUpRight, AtSign } from "lucide-react";
import { creator } from "@/data/creator";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/collection", label: "Collection" },
  { href: "/categories", label: "Categories" },
  { href: "/under-the-hood", label: "Under the Hood" },
  { href: "/about", label: "About" },
];

const collectionLinks = [
  { href: "/vehicles/toyota-starlet-gt-turbo", label: "Toyota Starlet GT Turbo" },
  { href: "/vehicles/nissan-skyline-gtr-r34", label: "Skyline GT-R R34" },
  { href: "/vehicles/ferrari-f40", label: "Ferrari F40" },
  { href: "/vehicles/porsche-911-carrera-rs-27", label: "Porsche 911 RS 2.7" },
  { href: "/collection", label: "Semua koleksi" },
];

const archiveLinks = [
  { href: "/about", label: "Filosofi arsip" },
  { href: "/credits", label: "Kredit foto & lisensi" },
  { href: "/collection?focus=search", label: "Pencarian koleksi" },
  { href: "/categories", label: "Indeks kategori" },
  { href: "/under-the-hood#kategori", label: "Indeks pengetahuan" },
  { href: "/under-the-hood#catatan", label: "Catatan editorial" },
];

export function SiteFooter() {
  return (
    <footer className="bp-surface relative overflow-hidden border-t border-ivory/15 text-ivory">
      <div className="mx-auto max-w-[1600px] px-5 pt-14 sm:px-8 lg:px-12 lg:pt-20 xl:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="label-mono text-ivory/55">
              <span className="mr-2 inline-block h-2 w-2 bg-red" aria-hidden />
              Est. 2026 · Independent Archive
            </p>
            <p className="mt-5 font-display text-[42px] font-bold uppercase leading-[0.88] tracking-[0.01em] sm:text-[54px]">
              Provenance
            </p>
            <p className="mt-3 font-jp text-[12px] tracking-[0.4em] text-ivory/60">自動車アーカイブ</p>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-ivory/70">
              Arsip digital independen untuk kendaraan klasik dan legendaris. Kami mendokumentasikan
              sejarah, teknik, dan fotografi — bukan menjual mobil.
            </p>
            <p className="stamp mt-7 text-ivory/80">
              Arsip Terverifikasi
              <br />
              <span className="tracking-[0.28em]">Provenance · 2026</span>
            </p>

            <div className="mt-7 border-t border-ivory/15 pt-5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/45">
                Pembuat &amp; kurator
              </p>
              <Link
                href="/about#pembuat"
                className="mt-1.5 block font-display text-[21px] font-semibold uppercase leading-none tracking-[0.01em] text-ivory transition-colors hover:text-red"
              >
                {creator.name}
              </Link>
              <a
                href={creator.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-ivory/70 transition-colors hover:text-red"
              >
                <AtSign size={13} strokeWidth={1.75} aria-hidden />
                {creator.instagram.handle}
                <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="label-mono border-b border-ivory/20 pb-3 text-ivory/55">Navigasi</h2>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-ivory/80 transition-colors hover:text-ivory"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="label-mono border-b border-ivory/20 pb-3 text-ivory/55">Sorotan</h2>
              <ul className="mt-4 space-y-2.5">
                {collectionLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-ivory/80 transition-colors hover:text-ivory"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="label-mono border-b border-ivory/20 pb-3 text-ivory/55">Arsip</h2>
              <ul className="mt-4 space-y-2.5">
                {archiveLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-ivory/80 transition-colors hover:text-ivory"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/collection"
                className="mt-6 inline-flex items-center gap-2 border-b border-ivory/40 pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-red hover:text-red"
              >
                Buka katalog <ArrowUpRight size={13} aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-ivory/15 py-6">
          <div className="flex flex-col gap-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 PROVENANCE. Seluruh hak cipta dilindungi.</p>
            <p className="normal-case tracking-[0.08em]">
              Foto: Wikimedia Commons (lisensi tercantum di tiap berkas). Data: sumber publik.
            </p>
          </div>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none overflow-hidden px-5 sm:px-8 lg:px-12 xl:px-16">
        <p className="-mb-[0.16em] whitespace-nowrap font-display text-[19.4vw] font-bold uppercase leading-[0.78] tracking-[-0.01em] text-ivory/[0.07]">
          Provenance
        </p>
      </div>
    </footer>
  );
}
