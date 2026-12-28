import type { KnowledgeCategoryId } from "./types";

export interface KnowledgeCategory {
  id: KnowledgeCategoryId;
  /** URL segment: /under-the-hood/category/<slug> */
  slug: string;
  /** Two/three-letter classification code shown on plates and cards. */
  code: string;
  /** Two-digit index used in the category directory. */
  index: string;
  /** English editorial name. */
  name: string;
  /** Indonesian reader-facing label. */
  label: string;
  jp: string;
  description: string;
  blurb: string;
  topics: string[];
  /** Short symbolic glyph (SVG path data drawn on a 24×24 grid). */
  glyph: string;
}

export const knowledgeCategories: KnowledgeCategory[] = [
  {
    id: "automotive-engineering",
    slug: "automotive-engineering",
    code: "ENG",
    index: "01",
    name: "Automotive Engineering",
    label: "Rekayasa Otomotif",
    jp: "自動車工学",
    description:
      "Prinsip rekayasa di balik mesin, penggerak, pengereman, dan sistem yang membuat mobil bekerja.",
    blurb: "Mesin, penggerak paksa, transmisi, rem, sasis, dan sistem rekayasa kendaraan.",
    topics: ["Mesin pembakaran dalam", "Turbocharger", "Rem cakram", "Rotary"],
    glyph: "M4 18h3l2-9h6l2 9h3M8 9V6h8v3M9 13h6",
  },
  {
    id: "automotive-fundamentals",
    slug: "automotive-fundamentals",
    code: "FND",
    index: "02",
    name: "Automotive Fundamentals",
    label: "Dasar-Dasar Otomotif",
    jp: "基礎知識",
    description:
      "Pengetahuan dasar untuk pembaca yang baru mulai mengenal bahasa teknis otomotif.",
    blurb: "Torsi dan tenaga, tata letak penggerak, spesifikasi, dan istilah dasar.",
    topics: ["Torsi & tenaga", "FWD, RWD, AWD, 4WD", "Membaca spesifikasi"],
    glyph: "M12 4v16M4 12h16M7 7l10 10M17 7L7 17",
  },
  {
    id: "design-aerodynamics",
    slug: "design-aerodynamics",
    code: "AER",
    index: "03",
    name: "Design & Aerodynamics",
    label: "Desain & Aerodinamika",
    jp: "デザイン・空力",
    description:
      "Bagaimana bentuk, aliran udara, dan keputusan desain memengaruhi kecepatan, stabilitas, serta efisiensi.",
    blurb: "Downforce, drag, sayap, diffuser, ground effect, dan bahasa desain.",
    topics: ["Downforce", "Gaya hambat", "Sayap belakang", "Ground effect"],
    glyph: "M3 9h13c3 0 3-4 0-4M3 13h18M3 17h10c3 0 3 4 0 4",
  },
  {
    id: "automotive-history",
    slug: "automotive-history",
    code: "HIS",
    index: "04",
    name: "Automotive History",
    label: "Sejarah Otomotif",
    jp: "自動車史",
    description:
      "Kronologi, keputusan teknik, dan momen yang membentuk industri serta ikon otomotif dunia.",
    blurb: "Sejarah teknologi, model ikonik, dan perubahan industri.",
    topics: ["Sejarah mesin", "Mazda rotary", "Era keemasan Jepang"],
    glyph: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3 2",
  },
  {
    id: "motorsport-performance",
    slug: "motorsport-performance",
    code: "MOT",
    index: "05",
    name: "Motorsport & Performance",
    label: "Motorsport & Performa",
    jp: "モータースポーツ",
    description:
      "Teknologi dan aturan kompetisi yang mendorong mobil jalan raya menjadi lebih cepat, ringan, dan tahan lama.",
    blurb: "Homologasi, regulasi balap, aerodinamika, dan teknologi performa.",
    topics: ["Homologasi", "Group A", "Mobil balap vs jalan"],
    glyph: "M5 19l5-5M14 5l5 5M4 16l4 4M16 4l4 4M9 9l6 6M11 5l8 8M5 11l8 8",
  },
  {
    id: "automotive-culture",
    slug: "automotive-culture",
    code: "CUL",
    index: "06",
    name: "Automotive Culture",
    label: "Budaya Otomotif",
    jp: "カーカルチャー",
    description:
      "Sisi manusiawi dan budaya dari mobil: komunitas, media, kebiasaan, dan makna di baliknya.",
    blurb: "JDM, komunitas, media, fotografi, dan fenomena budaya otomotif.",
    topics: ["JDM", "Komunitas", "Sejarah budaya"],
    glyph: "M12 21s-7-4.35-7-10a7 7 0 0 1 14 0c0 5.65-7 10-7 10ZM12 8v6M9 11h6",
  },
  {
    id: "materials-manufacturing",
    slug: "materials-manufacturing",
    code: "MFG",
    index: "07",
    name: "Materials & Manufacturing",
    label: "Material & Manufaktur",
    jp: "素材・製造",
    description:
      "Cara mobil dirancang, direkayasa, dan diproduksi — dari pilihan material hingga metode penyambungan.",
    blurb: "Monocoque, body-on-frame, baja, aluminium, komposit, dan proses produksi.",
    topics: ["Monocoque", "Body-on-frame", "Material komposit", "Manufaktur"],
    glyph: "M4 6l8-4 8 4v12l-8 4-8-4V6ZM4 6l8 4 8-4M12 10v12",
  },
];

export const defaultKnowledgeCategory = knowledgeCategories[0];

export function getKnowledgeCategory(id: string): KnowledgeCategory | undefined {
  return knowledgeCategories.find((category) => category.id === id || category.slug === id);
}
