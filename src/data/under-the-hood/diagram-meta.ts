/**
 * Lightweight diagram metadata shared by data validation, server rendering and
 * client-safe article cards. The SVG artwork itself lives in `diagrams.tsx`.
 *
 * Every plate is an original educational illustration — never a manufacturer
 * blueprint — and the `honesty` label is rendered with the artwork.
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
}

export const diagramMeta: Record<DiagramId, DiagramMeta> = {
  "four-stroke-cycle": {
    id: "four-stroke-cycle",
    figure: "FIG. 01",
    title: "Siklus Empat Langkah Mesin Otto",
    shortTitle: "Siklus Empat Langkah",
    honesty: "Educational Diagram",
    alt: "Empat panel diagram siklus empat langkah: langkah hisap dengan katup masuk terbuka dan piston turun, langkah kompresi dengan kedua katup tertutup dan piston naik, langkah tenaga dengan percikan busi dan piston turun, serta langkah buang dengan katup buang terbuka dan piston naik.",
    caption:
      "Satu siklus kerja membutuhkan dua putaran poros engkol. Panah menunjukkan arah gerak piston dan aliran gas; ukuran komponen tidak berskala.",
  },
  "torque-power-curve": {
    id: "torque-power-curve",
    figure: "FIG. 02",
    title: "Hubungan Torsi dan Tenaga pada Kurva RPM",
    shortTitle: "Kurva Torsi & Tenaga",
    honesty: "Conceptual Schematic",
    alt: "Grafik konseptual dengan sumbu horizontal putaran mesin dalam rpm, sumbu kiri torsi dalam newton-meter, dan sumbu kanan tenaga dalam kilowatt. Kurva torsi naik cepat lalu mendatar dan menurun, sedangkan kurva tenaga terus naik sebelum memuncak di putaran lebih tinggi.",
    caption:
      "Bentuk kurva bersifat ilustratif dan bukan data mesin tertentu. Tenaga dihitung dari torsi pada putaran yang sama melalui P = τω.",
  },
  "turbo-vs-supercharger": {
    id: "turbo-vs-supercharger",
    figure: "FIG. 03",
    title: "Turbocharger dan Supercharger: Dua Sumber Penggerak Kompresor",
    shortTitle: "Turbo vs Supercharger",
    honesty: "Simplified Technical Illustration",
    alt: "Diagram kiri menunjukkan turbocharger: gas buang dari manifold buang memutar turbin, poros bersama memutar kompresor yang memampatkan udara masuk ke mesin. Diagram kanan menunjukkan supercharger: sabuk dari poros engkol memutar kompresor yang memampatkan udara masuk ke mesin.",
    caption:
      "Keduanya memampatkan udara masuk. Perbedaannya terletak pada sumber energi yang memutar kompresor: gas buang atau poros engkol.",
  },
  "drivetrain-layouts": {
    id: "drivetrain-layouts",
    figure: "FIG. 04",
    title: "Empat Tata Letak Penggerak: FWD, RWD, AWD, 4WD",
    shortTitle: "FWD · RWD · AWD · 4WD",
    honesty: "Conceptual Schematic",
    alt: "Empat skema tampak atas mobil: FWD dengan mesin di depan dan kedua roda depan digerakkan; RWD dengan mesin di depan dan roda belakang digerakkan lewat poros penggerak; AWD dengan tenaga mengalir ke keempat roda melalui kopling pusat; 4WD dengan transfer case dan mode reduksi rendah ke keempat roda.",
    caption:
      "Skema tampak atas yang disederhanakan. Posisi mesin dapat berbeda pada tiap kendaraan; yang ditekankan adalah roda mana yang menerima tenaga dan komponen penghubungnya.",
  },
  "downforce-aero": {
    id: "downforce-aero",
    figure: "FIG. 05",
    title: "Gaya Angkat, Downforce, dan Hambatan pada Bodi Mobil",
    shortTitle: "Aerodinamika & Downforce",
    honesty: "Conceptual Schematic",
    alt: "Profil samping mobil dengan garis aliran udara dari depan. Udara di bawah bodi dipercepat dan keluar lewat diffuser, udara di atas sayap belakang dibelokkan ke atas, dan panah ke bawah pada kedua as menunjukkan downforce. Panah ke belakang menunjukkan gaya hambat.",
    caption:
      "Aliran disederhanakan menjadi garis streamtube. Besar gaya bergantung pada kecepatan kuadrat, kepadatan udara, dan koefisien yang ditentukan bentuk serta sikap bodi.",
  },
  "rotary-engine": {
    id: "rotary-engine",
    figure: "FIG. 06",
    title: "Prinsip Mesin Rotary Wankel",
    shortTitle: "Mesin Rotary Wankel",
    honesty: "Conceptual Schematic",
    alt: "Skema rumah epitrokoid mesin Wankel berisi rotor segitiga yang berputar eksentrik pada poros output. Tiga ruang di antara sisi rotor dan rumah berada pada fase hisap, kompresi, dan ekspansi; port masuk dan keluar serta dua busi ditandai.",
    caption:
      "Bentuk rumah dan rotor disederhanakan. Dalam satu putaran rotor, setiap ruang menyelesaikan hisap, kompresi, ekspansi, dan buang; poros output berputar tiga kali per putaran rotor.",
  },
  "homologation-flow": {
    id: "homologation-flow",
    figure: "FIG. 07",
    title: "Alur Homologasi Group A dan Contoh Terverifikasi",
    shortTitle: "Alur Homologasi",
    honesty: "Educational Diagram",
    alt: "Diagram alur: produksi mobil jalan, verifikasi kuota produksi, pengesahan FIA, lalu mobil balap boleh berkompetisi. Di bawahnya tiga contoh: BMW M3 E30 Group A dihomologasi 2 Maret 1987 dengan nomor 5327; Nissan Skyline GT-R R32 Group A dihomologasi 2 Maret 1990 dengan nomor 5405; Porsche 911 Carrera RS 2.7 direncanakan 500 unit untuk Group 4 dan 1.580 unit akhirnya dibangun.",
    caption:
      "Aturan spesifik berlaku untuk era dan grup yang disebutkan; regulasi motorsport berubah dari waktu ke waktu. Angka dan tanggal mengikuti dokumen FIA Historic Database, NISMO, dan Porsche Newsroom.",
  },
  "jdm-timeline": {
    id: "jdm-timeline",
    figure: "FIG. 08",
    title: "Garis Waktu Singkat: Dari Cosmo Sport ke Akhir Batas 280 PS",
    shortTitle: "Garis Waktu JDM",
    honesty: "Educational Diagram",
    alt: "Garis waktu dengan enam titik: 1963 Mazda Cosmo Sport dipamerkan di Tokyo Motor Show; 1986 Toyota Sprinter Trueno AE86; 1989 Nissan Skyline GT-R R32; 1991 Mazda 787B menang Le Mans; 1991 Mazda efini RX-7 FD; 2004 pembatasan sukarela tenaga 280 PS dicabut.",
    caption:
      "Titik-titik dipilih dari sumber resmi yang dikutip di artikel dan tidak dimaksudkan sebagai daftar lengkap model JDM.",
  },
  "chassis-structures": {
    id: "chassis-structures",
    figure: "FIG. 09",
    title: "Body-on-Frame, Unibody, dan Space Frame",
    shortTitle: "Filosofi Sasis",
    honesty: "Simplified Technical Illustration",
    alt: "Tiga skema struktur: body-on-frame dengan tangga rangka terpisah dan bodi di atasnya; unibody dengan panel bodi dan balok lantai menyatu membentuk struktur penahan beban; space frame dengan rangka tabung yang menopang mesin dan suspensi serta panel bodi terpisah.",
    caption:
      "Irisan skematis, bukan gambar teknik. Ketiga pendekatan dapat dikombinasikan pada satu kendaraan, misalnya unibody dengan subframe.",
  },
  "disc-brake-hydraulics": {
    id: "disc-brake-hydraulics",
    figure: "FIG. 10",
    title: "Sistem Rem Cakram Hidraulik",
    shortTitle: "Rem Cakram Hidraulik",
    honesty: "Simplified Technical Illustration",
    alt: "Diagram sistem rem: pedal menekan silinder master, tekanan diteruskan lewat minyak rem ke kaliper, piston kaliper menjepit kampas terhadap cakram berventilasi yang berputar bersama roda. Panas dari gesekan kampas dan cakram dilepaskan ke udara.",
    caption:
      "Komponen disederhanakan dan tidak berskala. Tekanan hidraulik diteruskan hampir merata ke seluruh cairan; gaya pengereman akhir dibatasi oleh gesekan ban dengan permukaan jalan.",
  },
};

export function isDiagramId(value: string): value is DiagramId {
  return (DIAGRAM_IDS as readonly string[]).includes(value);
}
