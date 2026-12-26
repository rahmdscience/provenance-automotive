export type CategoryId =
  | "classic-sports"
  | "japanese-classics"
  | "european-classics"
  | "american-muscle"
  | "supercars"
  | "grand-tourers"
  | "vintage-racing"
  | "iconic-luxury";

export interface Category {
  id: CategoryId;
  /** English display name (as defined in the archive brief) */
  name: string;
  /** Indonesian editorial label */
  label: string;
  /** Short Japanese marker */
  jp: string;
  /** Two-letter classification code */
  code: string;
  blurb: string;
}

export const categories: Category[] = [
  {
    id: "classic-sports",
    name: "Classic Sports Cars",
    label: "Mobil Sport Klasik",
    jp: "クラシックスポーツ",
    code: "CS",
    blurb: "Mobil ringan dan lincah yang menempatkan sensasi menyetir di atas kenyamanan.",
  },
  {
    id: "japanese-classics",
    name: "Japanese Classics",
    label: "Klasik Jepang",
    jp: "日本車",
    code: "JC",
    blurb: "Dari Tokyo Motor Show hingga lereng gunung: era keemasan industri otomotif Jepang.",
  },
  {
    id: "european-classics",
    name: "European Classics",
    label: "Klasik Eropa",
    jp: "欧州クラシック",
    code: "EC",
    blurb: "Warisan bengkel-bengkel Eropa yang mengubah standar desain dan rekayasa.",
  },
  {
    id: "american-muscle",
    name: "American Muscle Cars",
    label: "Muscle Car Amerika",
    jp: "アメリカンマッスル",
    code: "AM",
    blurb: "V8 besar di dalam bodi sederhana. Arsip kategori ini masih menunggu akuisisi pertama.",
  },
  {
    id: "supercars",
    name: "Supercars",
    label: "Supercar",
    jp: "スーパーカー",
    code: "SC",
    blurb: "Mesin tengah, bodi rendah, dan performa yang melampaui zamannya.",
  },
  {
    id: "grand-tourers",
    name: "Grand Tourers",
    label: "Grand Tourer",
    jp: "グランドツアラー",
    code: "GT",
    blurb: "Kencang, nyaman, dan dirancang untuk menelan jarak jauh tanpa lelah.",
  },
  {
    id: "vintage-racing",
    name: "Vintage Racing Cars",
    label: "Mobil Balap Klasik",
    jp: "レーシング",
    code: "VR",
    blurb: "Kendaraan jalan raya yang lahir dari homologasi dan terbukti di lintasan.",
  },
  {
    id: "iconic-luxury",
    name: "Iconic Luxury Cars",
    label: "Mobil Mewah Ikonik",
    jp: "ラグジュアリー",
    code: "IL",
    blurb: "Halo car yang memadukan kerajinan, gengsi, dan teknologi terdepan pada masanya.",
  },
];

export function getCategory(id: CategoryId): Category {
  const found = categories.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown category: ${id}`);
  return found;
}
