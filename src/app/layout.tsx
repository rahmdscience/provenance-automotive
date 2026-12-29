import type { Metadata, Viewport } from "next";
import { Inter, IBM_Plex_Mono, Noto_Sans_JP, Oswald } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNavbar } from "@/components/site/SiteNavbar";
import { creator } from "@/data/creator";
import { siteUrl } from "@/data/site";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  preload: false,
});

const siteDescription =
  "PROVENANCE adalah arsip digital kendaraan klasik dan legendaris: sejarah, spesifikasi teknis terverifikasi, galeri foto, dan pelat ilustrasi teknik dari berbagai negara dan era.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PROVENANCE — The Golden Age of Automobiles",
    template: "%s — PROVENANCE",
  },
  description: siteDescription,
  applicationName: "PROVENANCE",
  keywords: [
    "arsip otomotif",
    "mobil klasik",
    "Toyota Starlet GT Turbo",
    "Nissan Skyline GT-R",
    "Toyota Supra",
    "Mazda RX-7",
    "Datsun 240Z",
    "Porsche 911 Carrera RS 2.7",
    "BMW M3 E30",
    "Ferrari F40",
    "Mercedes-Benz 300 SL",
    "Lamborghini Countach",
  ],
  authors: [{ name: creator.name, url: creator.instagram.url }],
  creator: creator.name,
  publisher: creator.name,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "PROVENANCE",
    title: "PROVENANCE — The Golden Age of Automobiles",
    description: siteDescription,
    images: [
      {
        url: "/images/vehicles/toyota-starlet-gt-turbo/hero.jpg",
        width: 1920,
        height: 1177,
        alt: "Toyota Starlet GT Turbo putih dengan empat lampu bulat, tampak depan tiga perempat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PROVENANCE — The Golden Age of Automobiles",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#E8DFC9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${oswald.variable} ${inter.variable} ${plexMono.variable} ${notoSansJp.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-paper text-ink">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-3 focus:font-mono focus:text-xs focus:tracking-[0.16em] focus:text-ivory focus:uppercase"
        >
          Langsung ke konten
        </a>
        <SiteNavbar />
        <main id="konten" className="flex-1">
          {children}
        </main>
        <SiteFooter />

        {/* Watermark tepi kiri: tanda pembuat arsip (desktop lebar) */}
        <p
          aria-hidden="true"
          title={`${creator.name} — ${creator.role}`}
          className="text-vertical pointer-events-none fixed left-1.5 top-1/2 z-30 hidden -translate-y-1/2 select-none whitespace-nowrap font-mono text-[8.5px] uppercase tracking-[0.42em] text-ink/35 mix-blend-multiply xl:block"
        >
          {creator.name} · Pembuat &amp; Kurator · Provenance 2026
        </p>
      </body>
    </html>
  );
}
