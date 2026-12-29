/**
 * Lightweight diagram metadata shared by data validation, server rendering and
 * client-safe article cards. The optimized raster artwork lives under
 * `public/images/under-the-hood/<article-slug>/` as AVIF and WebP variants.
 *
 * Every plate is an educational illustration — never a manufacturer blueprint —
 * and the `honesty` label is rendered with the artwork.
 */
export const DIAGRAM_IDS = [
  "four-stroke-cycle",
  "torque-power-curve",
  "turbo-vs-supercharger",
  "drivetrain-layouts",
  "downforce-aero",
  "rotary-engine",
  "homologation-flow",
  "jdm-timeline",
  "chassis-structures",
  "disc-brake-hydraulics",
] as const;

export type DiagramId = (typeof DIAGRAM_IDS)[number];

export type DiagramHonesty =
  | "Educational Diagram"
  | "Simplified Technical Illustration"
  | "Conceptual Schematic";

export interface DiagramMeta {
  id: DiagramId;
  /** Plate number, e.g. `FIG. 01`. */
  figure: string;
  title: string;
  shortTitle: string;
  honesty: DiagramHonesty;
  /** Text alternative for screen readers and image fallbacks. */
  alt: string;
  caption: string;
  /** Public base path for the pre-generated `-800/-1280/-1920` AVIF and WebP variants. */
  imageBase: string;
  /** Intrinsic dimensions of the source artwork, used for aspect ratio reservation. */
  width: number;
  height: number;
}

export const diagramMeta: Record<DiagramId, DiagramMeta> = {
  "four-stroke-cycle": {
    id: "four-stroke-cycle",
    figure: "FIG. 01",
    title: "Siklus Empat Langkah Mesin Otto",
    shortTitle: "Siklus Empat Langkah",
    honesty: "Educational Diagram",
    alt: "Empat panel diagram siklus empat langkah mesin Otto: langkah hisap 0–180° dengan katup masuk terbuka dan piston turun, langkah kompresi 180–360° dengan kedua katup tertutup dan piston naik, langkah tenaga 360°–540° dengan busi memicu api dan piston turun, serta langkah buang 540°–720° dengan katup buang terbuka dan piston naik.",
    caption:
      "Satu siklus kerja membutuhkan dua putaran poros engkol. Panah menunjukkan arah gerak piston dan aliran gas; ukuran komponen tidak berskala.",
    imageBase: "/images/under-the-hood/siklus-empat-langkah-mesin-otto/diagram",
    width: 2688,
    height: 1512,
  },
  "torque-power-curve": {
    id: "torque-power-curve",
    figure: "FIG. 02",
    title: "Hubungan Torsi dan Tenaga pada Kurva RPM",
    shortTitle: "Kurva Torsi & Tenaga",
    honesty: "Conceptual Schematic",
    alt: "Grafik konseptual dengan sumbu horizontal putaran mesin dalam rpm, sumbu kiri torsi dalam newton-meter, dan sumbu kanan tenaga dalam kilowatt. Kurva torsi naik cepat lalu mendatar dan menurun setelah puncaknya di putaran menengah, sedangkan kurva tenaga terus naik sebelum memuncak di putaran yang lebih tinggi. Catatan menegaskan kurva ini ilustrasi, bukan data mesin tertentu.",
    caption:
      "Bentuk kurva bersifat ilustratif dan bukan data mesin tertentu. Tenaga dihitung dari torsi pada putaran yang sama melalui P = τω.",
    imageBase: "/images/under-the-hood/torsi-vs-tenaga/diagram",
    width: 2688,
    height: 1512,
  },
  "turbo-vs-supercharger": {
    id: "turbo-vs-supercharger",
    figure: "FIG. 03",
    title: "Turbocharger dan Supercharger: Dua Sumber Penggerak Kompresor",
    shortTitle: "Turbo vs Supercharger",
    honesty: "Simplified Technical Illustration",
    alt: "Dua ilustrasi tersusun atas dan bawah. Bagian atas menunjukkan turbocharger: gas buang dari mesin mengalir ke turbin, poros bersama memutar kompresor yang memampatkan udara luar menuju intake, dengan catatan tentang turbo lag dan hambatan sisi buang. Bagian bawah menunjukkan supercharger: sabuk dari poros engkol memutar kompresor yang memampatkan udara luar menuju intake, dengan catatan respons lebih segera tetapi tetap menyerap tenaga mesin.",
    caption:
      "Keduanya memampatkan udara masuk. Perbedaannya terletak pada sumber energi yang memutar kompresor: gas buang atau poros engkol.",
    imageBase: "/images/under-the-hood/turbocharger-vs-supercharger/diagram",
    width: 2688,
    height: 1512,
  },
  "drivetrain-layouts": {
    id: "drivetrain-layouts",
    figure: "FIG. 04",
    title: "Empat Tata Letak Penggerak: FWD, RWD, AWD, 4WD",
    shortTitle: "FWD · RWD · AWD · 4WD",
    honesty: "Conceptual Schematic",
    alt: "Empat skema tampak atas mobil dengan roda berwarna merah sebagai penanda roda yang menerima tenaga mesin. FWD: mesin depan melintang, roda depan menarik, tanpa poros ke belakang. RWD: mesin depan memanjang, poros penggerak meneruskan tenaga ke roda belakang. AWD: kopling pusat meneruskan tenaga ke keempat roda. 4WD: transfer case dengan mode reduksi rendah 4H/4L ke keempat roda. Catatan menegaskan istilah 4WD dan AWD sering dipakai bergantian oleh produsen.",
    caption:
      "Skema tampak atas yang disederhanakan. Posisi mesin dapat berbeda pada tiap kendaraan; yang ditekankan adalah roda mana yang menerima tenaga dan komponen penghubungnya.",
    imageBase: "/images/under-the-hood/fwd-rwd-awd-4wd/diagram",
    width: 2688,
    height: 1512,
  },
  "downforce-aero": {
    id: "downforce-aero",
    figure: "FIG. 05",
    title: "Gaya Angkat, Downforce, dan Hambatan pada Bodi Mobil",
    shortTitle: "Aerodinamika & Downforce",
    honesty: "Conceptual Schematic",
    alt: "Profil samping mobil dengan garis aliran udara dari kiri ke kanan. Udara di bawah bodi dipercepat dan keluar melewati diffuser, udara di atas bodi lebih lambat, dan sayap belakang membelokkan udara ke atas; panah merah ke bawah pada kedua as menunjukkan downforce, sedangkan panah ke belakang menunjukkan hambatan. Panel samping menjelaskan tekanan relatif di atas dan di bawah bodi, serta menampilkan rumus L = C_L (½ ρ V²) · A dan D = C_D (½ ρ V²) · A. Catatan menegaskan gambar ini bukan hasil CFD.",
    caption:
      "Aliran disederhanakan menjadi garis streamtube. Besar gaya bergantung pada kecepatan kuadrat, kepadatan udara, dan koefisien yang ditentukan bentuk serta sikap bodi.",
    imageBase: "/images/under-the-hood/downforce-dan-aerodinamika/diagram",
    width: 2688,
    height: 1512,
  },
  "rotary-engine": {
    id: "rotary-engine",
    figure: "FIG. 06",
    title: "Prinsip Mesin Rotary Wankel",
    shortTitle: "Mesin Rotary Wankel",
    honesty: "Conceptual Schematic",
    alt: "Skema penampang rumah epitrokoid mesin Wankel berisi rotor segitiga yang berputar eksentrik pada poros output. Ruang kiri berlabel hisap dengan ruang membesar dan port masuk untuk campuran udara-bahan bakar; ruang kanan berlabel ekspansi dengan gas terbakar mendorong; port buang di kanan dan satu busi di bagian atas. Panel menegaskan perbandingan poros output 3:1, hanya dua bagian bergerak utama (rotor dan poros output), serta geometri yang disederhanakan.",
    caption:
      "Bentuk rumah dan rotor disederhanakan. Dalam satu putaran rotor, setiap ruang menyelesaikan hisap, kompresi, ekspansi, dan buang; poros output berputar tiga kali per putaran rotor.",
    imageBase: "/images/under-the-hood/mesin-rotary-wankel/diagram",
    width: 2688,
    height: 1512,
  },
  "homologation-flow": {
    id: "homologation-flow",
    figure: "FIG. 07",
    title: "Alur Homologasi Group A dan Contoh Terverifikasi",
    shortTitle: "Alur Homologasi",
    honesty: "Educational Diagram",
    alt: "Diagram alur empat tahap dari jalan raya ke grid balap: produksi mobil jalan, verifikasi kuota dan spesifikasi terhadap aturan, pengesahan FIA dengan nomor dan lembar homologasi, lalu berkompetisi dalam kelas dan grup. Di bawahnya tiga contoh terverifikasi: BMW M3 E30 Group A 1987 dengan target 5.000 unit per 12 bulan dan homologasi FIA No. 5327 tanggal 2 Maret 1987; Nissan Skyline GT-R R32 Group A 1990 dengan 5.000+ unit dan Evolution 500, homologasi FIA No. 5405 tanggal 2 Maret 1990; Porsche 911 Carrera RS 2.7 Group 4 1972–73 dengan 500 unit untuk Group 4 dan total 1.580 unit, unit ke-1.000 dihomologasi untuk Group 3 dan 4.",
    caption:
      "Aturan spesifik berlaku untuk era dan grup yang disebutkan; regulasi motorsport berubah dari waktu ke waktu. Angka dan tanggal mengikuti dokumen FIA Historic Database, NISMO, dan Porsche Newsroom.",
    imageBase: "/images/under-the-hood/homologasi-balap-group-a/diagram",
    width: 2634,
    height: 1472,
  },
  "jdm-timeline": {
    id: "jdm-timeline",
    figure: "FIG. 08",
    title: "Garis Waktu Singkat: Dari Cosmo Sport ke Akhir Batas 280 PS",
    shortTitle: "Garis Waktu JDM",
    honesty: "Educational Diagram",
    alt: "Garis waktu dengan enam titik: 1963 Mazda Cosmo Sport, kupé dua-rotor yang dipamerkan di Tokyo Motor Show; 1986 Toyota Sprinter Trueno AE86 dalam pameran JDM Toyota Automobile Museum; 1989 Nissan Skyline GT-R R32 yang menandai era baru performa Jepang dan batas 280 PS mulai sekitar 1989; 1991 Mazda 787B menang Le Mans serta efini RX-7 FD3S diperkenalkan; 1998 aturan Kei dengan batas 660 cc dan dimensi 3,4 × 1,48 × 2,0 m; 2004 pembatasan sukarela tenaga 280 PS dicabut.",
    caption:
      "Titik-titik dipilih dari sumber resmi yang dikutip di artikel dan tidak dimaksudkan sebagai daftar lengkap model JDM.",
    imageBase: "/images/under-the-hood/apa-itu-jdm/diagram",
    width: 2638,
    height: 1472,
  },
  "chassis-structures": {
    id: "chassis-structures",
    figure: "FIG. 09",
    title: "Body-on-Frame, Unibody, dan Space Frame",
    shortTitle: "Filosofi Sasis",
    honesty: "Simplified Technical Illustration",
    alt: "Tiga skema struktur: body-on-frame dengan bodi terpisah di atas rangka tangga; unibody atau monocoque dengan panel bodi, lantai, dan balok penguat menyatu membentuk struktur penahan beban; space frame dengan rangka tabung menopang beban utama dan panel bodi luar digambarkan sebagai garis putus-putus. Catatan menegaskan ketiganya dapat dikombinasikan pada satu kendaraan.",
    caption:
      "Irisan skematis, bukan gambar teknik. Ketiga pendekatan dapat dikombinasikan pada satu kendaraan, misalnya unibody dengan subframe.",
    imageBase: "/images/under-the-hood/monocoque-body-on-frame-space-frame/diagram",
    width: 2688,
    height: 1516,
  },
  "disc-brake-hydraulics": {
    id: "disc-brake-hydraulics",
    figure: "FIG. 10",
    title: "Sistem Rem Cakram Hidraulik",
    shortTitle: "Rem Cakram Hidraulik",
    honesty: "Simplified Technical Illustration",
    alt: "Diagram sistem rem dari pedal ke gesekan: gaya kaki menekan pedal yang mendorong piston silinder master dan meneruskan tekanan lewat minyak rem ke kaliper; piston kaliper menjepit kampas terhadap cakram berventilasi yang berputar bersama hub roda. Panas dari gesekan dilepaskan cakram ke udara. Kotak rumus menampilkan p = F / A dan menjelaskan tekanan sama di seluruh cairan.",
    caption:
      "Komponen disederhanakan dan tidak berskala. Tekanan hidraulik diteruskan hampir merata ke seluruh cairan; gaya pengereman akhir dibatasi oleh gesekan ban dengan permukaan jalan.",
    imageBase: "/images/under-the-hood/rem-cakram-hidraulik/diagram",
    width: 2688,
    height: 1512,
  },
};

export function isDiagramId(value: string): value is DiagramId {
  return (DIAGRAM_IDS as readonly string[]).includes(value);
}
