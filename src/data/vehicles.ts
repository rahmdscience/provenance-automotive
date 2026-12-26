import { photos, type Photo } from "./photos";
import type { CategoryId } from "./categories";

const NA = "Not available";

export type BlueprintView = "side" | "front" | "rear" | "top";

export type BlueprintShape =
  | "sleek-fastback"
  | "longhood-fastback"
  | "boxy-coupe"
  | "boxy-coupe-classic"
  | "boxy-sedan"
  | "pocket-hatch"
  | "gullwing"
  | "organic-coupe"
  | "gt-coupe"
  | "rear-engine"
  | "wedge"
  | "super-wedge";

export interface BlueprintAsset {
  view: BlueprintView;
  label: string;
  labelId: string;
  caption: string;
}

export interface VehicleSpecs {
  engineCode: string;
  engineConfiguration: string;
  displacement: string;
  aspiration: string;
  maxPower: string;
  maxTorque: string;
  fuelSystem: string;
  transmission: string;
  gears: string;
  drivetrain: string;
  topSpeed: string;
  acceleration: string;
  weight: string;
  length: string;
  width: string;
  height: string;
  wheelbase: string;
}

export interface SourceRef {
  label: string;
  url: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  archiveNumber: string;
  manufacturer: string;
  model: string;
  modelCode: string;
  productionStart: number;
  productionEnd: number;
  productionNote: string;
  country: string;
  countryCode: string;
  category: CategoryId;
  categories: CategoryId[];
  vehicleClass: string;
  bodyStyle: string;
  epithet: string;
  description: string;
  overview: string[];
  history: string[];
  highlights: string[];
  legacy: string;
  specifications: VehicleSpecs;
  specNote: string;
  funFacts: string[];
  heroImage: string;
  gallery: Photo[];
  blueprintImages: BlueprintAsset[];
  blueprintShape: BlueprintShape;
  relatedVehicles: string[];
  sources: SourceRef[];
}

function blueprintSet(): BlueprintAsset[] {
  return [
    {
      view: "side",
      label: "Side Elevation",
      labelId: "Tampak Samping",
      caption: "Profil samping dengan sumbu roda, panjang, dan tinggi keseluruhan.",
    },
    {
      view: "front",
      label: "Front Elevation",
      labelId: "Tampak Depan",
      caption: "Muka kendaraan: lebar keseluruhan, tinggi, dan posisi roda.",
    },
    {
      view: "rear",
      label: "Rear Elevation",
      labelId: "Tampak Belakang",
      caption: "Tampak belakang dengan lebar bodi dan tinggi atap.",
    },
    {
      view: "top",
      label: "Plan View",
      labelId: "Tampak Atas",
      caption: "Denah atas: panjang total, lebar, dan sumbu roda.",
    },
  ];
}

function photosOf(slug: string) {
  const set = photos[slug];
  if (!set) {
    throw new Error(
      `Foto untuk "${slug}" belum tersedia di src/data/photos.ts. Tambahkan entri foto sebelum menambah kendaraan.`,
    );
  }
  return set;
}

function wiki(title: string, label?: string): SourceRef {
  return {
    label: label ?? `Wikipedia — ${title}`,
    url: `https://en.wikipedia.org/wiki/${title.replace(/ /g, "_")}`,
  };
}

const commonsPhotos: SourceRef = {
  label: "Wikimedia Commons — berkas foto & lisensi",
  url: "https://commons.wikimedia.org/",
};

export const vehicles: Vehicle[] = [
  {
    id: "prv-001",
    slug: "mercedes-benz-300-sl",
    archiveNumber: "PRV-001",
    manufacturer: "Mercedes-Benz",
    model: "300 SL",
    modelCode: "W198",
    productionStart: 1954,
    productionEnd: 1963,
    productionNote: "1.400 Coupé (1954–1957) + 1.858 Roadster (1957–1963)",
    country: "Germany",
    countryCode: "GER",
    category: "european-classics",
    categories: ["european-classics", "classic-sports", "grand-tourers", "iconic-luxury"],
    vehicleClass: "Sports car / Grand tourer",
    bodyStyle: "2-door coupé (Gullwing) / 2-door roadster",
    epithet: "The Gullwing Legend",
    description:
      "Kupé bersayap camar yang lahir dari mobil balap W194 — salah satu mobil produksi pertama dengan injeksi bensin langsung mekanis.",
    overview: [
      "300 SL adalah cara Mercedes-Benz membuktikan bahwa teknologi balap bisa dipindahkan ke jalan raya tanpa kompromi. Di balik pintu yang terbuka ke atas terdapat rangka tabung (space frame) ringan, mesin enam silinder 3.0 liter, dan bodi aluminium yang dibuat untuk memotong angin.",
      "Posisi duduk rendah, setir besar, dan jok kulit memberi pengalaman berkendara yang khas era 1950-an. Pada masanya, 300 SL adalah mobil produksi tercepat di dunia dengan kecepatan puncak 250 km/jam — angka yang fantastis untuk mobil jalan raya pada 1954.",
    ],
    history: [
      "Akar 300 SL adalah W194, mobil balap yang pada 1952 memenangkan 24 Hours of Le Mans, Mille Miglia, dan Carrera Panamericana. Setelah kesuksesan itu, importir Amerika Max Hoffman meyakinkan Daimler-Benz untuk membangun versi jalan raya bagi pasar AS.",
      "Produksi Coupé dimulai pada 1954 dengan rangka tabung dan panel aluminium; karena profil rangka terlalu tinggi di bagian samping, pintu biasa tidak mungkin dipasang sehingga solusinya adalah pintu gullwing. Versi Roadster menyusul pada 1957 dan tetap diproduksi hingga 1963.",
    ],
    highlights: [
      "Pintu gullwing yang ikonik.",
      "Rangka tabung ringan (space frame) dengan bodi aluminium.",
      "Mesin M198 3.0 L dengan injeksi langsung Bosch.",
      "Kecepatan puncak 250 km/jam pada 1954.",
    ],
    legacy:
      "300 SL menempatkan Mercedes-Benz kembali ke puncak sport car dunia pascaperang. Hari ini ia menjadi salah satu mobil klasik paling dihormati, dengan nilai lelang yang menjadikannya permata koleksi museum dan kolektor.",
    specifications: {
      engineCode: "M198",
      engineConfiguration: "Inline-6, SOHC 12 katup, naturally aspirated",
      displacement: "2.996 cc",
      aspiration: "Naturally aspirated",
      maxPower: "215 PS @ 5.800 rpm",
      maxTorque: "275 Nm @ 4.600 rpm",
      fuelSystem: "Injeksi langsung Bosch (mekanis)",
      transmission: "Manual",
      gears: "4-percepatan",
      drivetrain: "RWD (mesin depan)",
      topSpeed: "250 km/h (hingga 260 km/h tergantung rasio gardan)",
      acceleration: NA,
      weight: "1.295 kg (Coupé)",
      length: "4.520 mm",
      width: "1.790 mm",
      height: "1.300 mm",
      wheelbase: "2.400 mm",
    },
    specNote:
      "Spesifikasi mengacu pada 300 SL Coupé (W198, 1954–1957). Roadster 1957–1963 memakai basis mesin yang sama dengan bobot sedikit lebih tinggi.",
    funFacts: [
      "Pintu gullwing bukan sekadar gaya: rangka tabung membuat ambang pintu terlalu tinggi untuk pintu biasa, sehingga engsel dipindahkan ke atap.",
      "300 SL adalah salah satu mobil produksi pertama yang memakai injeksi bensin langsung mekanis — sistem Bosch yang menyemprotkan bensin langsung ke ruang bakar.",
      "Pada 1954 ia menjadi mobil produksi tercepat di dunia dengan kecepatan puncak 250 km/jam.",
      "Hanya 1.400 unit Coupé yang dibuat sebelum digantikan Roadster (1.858 unit) pada 1957.",
      "Kesuksesan balap W194 pada 1952 — termasuk kemenangan di Le Mans dan Mille Miglia — adalah alasan langsung kelahiran 300 SL.",
    ],
    heroImage: photosOf("mercedes-benz-300-sl").hero.src,
    gallery: photosOf("mercedes-benz-300-sl").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "gullwing",
    relatedVehicles: ["porsche-911-carrera-rs-27", "toyota-starlet-gt-turbo", "lamborghini-countach"],
    sources: [wiki("Mercedes-Benz 300 SL"), commonsPhotos],
  },
  {
    id: "prv-002",
    slug: "toyota-starlet-gt-turbo",
    archiveNumber: "PRV-002",
    manufacturer: "Toyota",
    model: "Starlet GT Turbo",
    modelCode: "EP82",
    productionStart: 1990,
    productionEnd: 1995,
    productionNote: "Generasi P80 (Des 1989–Des 1995); GT Turbo mulai 1990",
    country: "Japan",
    countryCode: "JPN",
    category: "japanese-classics",
    categories: ["japanese-classics", "classic-sports", "vintage-racing"],
    vehicleClass: "Hot hatch / Sports hatchback",
    bodyStyle: "3-door hatchback",
    epithet: "The Pocket Rocket",
    description:
      "Hatchback tiga pintu ringan dengan mesin 1.3 liter turbo dan dua mode boost — bukti bahwa kecepatan tidak harus bertubuh besar.",
    overview: [
      "Starlet GT Turbo adalah hot hatch tiga pintu yang sederhana dan ringan: mesin depan melintang, penggerak roda depan, dan girboks manual lima percepatan. Mesin 4E-FTE 1.331 cc DOHC 16 katup menghasilkan 135 PS pada 6.400 rpm dan torsi 157 Nm pada 4.800 rpm — lebih dari 100 kW per ton pada bobot 830 kg versi 3-pintu GT.",
      "Turbocharger CT9 bekerja dalam dua mode boost: 0,4 bar yang diatur solenoid dan ECU, serta 0,65 bar yang dikendalikan aktuator. Intercooler berpendingin udara diletakkan di atas mesin, sementara suspensi aktif Toyota TEMS dipertahankan dari generasi Starlet sebelumnya.",
    ],
    history: [
      "Starlet generasi keempat (P80) diperkenalkan di Jepang pada Desember 1989 dengan bodi hatchback yang lebih membulat. GT Turbo menyusul pada 1990 sebagai penerus Starlet 1.3 Turbo R generasi sebelumnya, membawa mesin 4E-FTE dengan turbocharger CT9.",
      "GT Turbo menerima perubahan minor pada Januari 1992: bumper depan baru, lampu belakang dengan garnish merah selebar bodi, dan velg alloy 14 inci opsional yang didesain ulang. Pembaruan kedua pada Mei 1994 memberinya empat lampu bulat dengan grille mesh, serta garnish belakang penuh yang digantikan dua garnish kecil di sisi. Produksi berakhir pada Desember 1995 dan posisinya digantikan Starlet Glanza V.",
    ],
    highlights: [
      "Mesin 4E-FTE 1.331 cc DOHC 16 katup dengan turbocharger CT9.",
      "Dua mode boost: 0,4 bar dan 0,65 bar.",
      "Intercooler berpendingin udara di atas mesin.",
      "Suspensi aktif Toyota TEMS dan bobot 830 kg (data Toyota).",
    ],
    legacy:
      "Starlet GT Turbo membangun reputasi sebagai hot hatch ringan yang gesit dan mudah disetel, dengan popularitas yang bertahan di kalangan penggemar sebagai used import. Ia digantikan Starlet Glanza V yang memakai mesin 4E-FTE yang sama, sementara EP82 juga turun di ajang Starlet One Make Race di Jepang.",
    specifications: {
      engineCode: "4E-FTE",
      engineConfiguration: "Inline-4 transverse, DOHC 16 katup, turbocharged",
      displacement: "1.331 cc",
      aspiration: "Turbocharger CT9 + intercooler berpendingin udara",
      maxPower: "135 PS @ 6.400 rpm",
      maxTorque: "157 Nm @ 4.800 rpm",
      fuelSystem: "Injeksi elektronik Toyota EFI",
      transmission: "Manual (C52)",
      gears: "5-percepatan",
      drivetrain: "FWD (mesin depan melintang)",
      topSpeed: NA,
      acceleration: NA,
      weight: "830 kg (3-door GT)",
      length: "3.800 mm",
      width: "1.620 mm",
      height: "1.380 mm",
      wheelbase: "2.300 mm",
    },
    specNote:
      "Spesifikasi mengacu pada Starlet GT 3-pintu (E-EP82-AGMQY) dari data Toyota: 830 kg, 3.800 × 1.620 × 1.380 mm. Wikipedia mencatat bobot 890 kg untuk GT Turbo. Kecepatan puncak dan akselerasi resmi tidak tercantum pada sumber yang dikutip.",
    funFacts: [
      "4E-FTE adalah mesin keluarga E paling bertenaga yang pernah diproduksi Toyota, dan dipakai secara eksklusif oleh Starlet GT Turbo serta penerusnya, Glanza V.",
      "Dibanding 4E-FE yang menjadi basisnya, 4E-FTE memakai piston berkompresi 8,5:1 (versus 9,6:1), batang piston dan crankshaft yang lebih kuat, serta harmonic damper.",
      "Turbocharger CT9 memiliki wastegate internal; mode boost rendah 0,4 bar dikendalikan solenoid dan ECU, sedangkan mode tinggi 0,65 bar diatur aktuator.",
      "Dua edisi terbatas, GT Limited dan GT Advance, dibedakan oleh setir dan tuas transmisi berbeda, rear strut bar, ABS pada versi akhir, cat dua warna, serta LSD opsional dengan transaxle C153.",
      "Nama Starlet berarti 'bintang kecil'; Toyota mengartikannya sebagai 'a small star burning brightly'.",
    ],
    heroImage: photosOf("toyota-starlet-gt-turbo").hero.src,
    gallery: photosOf("toyota-starlet-gt-turbo").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "pocket-hatch",
    relatedVehicles: ["nissan-skyline-gtr-r32", "mazda-rx7-fd3s", "toyota-supra-mk4"],
    sources: [
      wiki("Toyota Starlet"),
      wiki("Toyota E engine"),
      {
        label: "Toyota — Starlet (4th generation), 75 Years of Toyota",
        url: "https://www.toyota-global.com/company/history_of_toyota/75years/vehicle_lineage/car/id60007105/index.html",
      },
      commonsPhotos,
    ],
  },
  {
    id: "prv-003",
    slug: "datsun-240z",
    archiveNumber: "PRV-003",
    manufacturer: "Datsun",
    model: "240Z",
    modelCode: "S30",
    productionStart: 1969,
    productionEnd: 1973,
    productionNote: "Generasi S30 berlanjut hingga 1978 sebagai 260Z / 280Z",
    country: "Japan",
    countryCode: "JPN",
    category: "japanese-classics",
    categories: ["japanese-classics", "classic-sports", "vintage-racing"],
    vehicleClass: "Sports car",
    bodyStyle: "3-door fastback coupé",
    epithet: "The People's Sports Car",
    description:
      "Fastback berhidung panjang dari Nissan yang membuat dunia jatuh cinta pada sport car Jepang — dan membuktikan performa tidak harus mahal.",
    overview: [
      "Datsun 240Z adalah pelajaran desain yang elegan: hidung panjang, kabin mundur, atap fastback, dan garis bodi yang bersih tanpa hiasan berlebih. Di bawah kap mesin terdapat enam silinder segaris 2.4 liter yang halus, disalurkan lewat transmisi manual empat percepatan ke roda belakang.",
      "240Z dijual dengan harga yang jauh di bawah sport car Eropa sezamannya, tetapi menawarkan kombinasi serupa: mesin bertenaga, suspensi wishbone independen, rem cakram depan, dan bobot hanya 1.044 kg. Hasilnya adalah salah satu sport car paling sukses dalam sejarah.",
    ],
    history: [
      "Proyek S30 dipimpin oleh desainer Yoshihiko Matsuo. Tim mengembangkan mobil di bawah tekanan waktu dan anggaran ketat, dengan mempelajari Jaguar E-Type dan Ferrari sebagai referensi proporsi.",
      "Fairlady Z diluncurkan di Jepang pada akhir 1969 dengan mesin L20 2.0 L, sementara pasar ekspor menerima Datsun 240Z bermesin L24 2.4 L yang diperkenalkan di Amerika Serikat sebagai model 1970 pada Oktober 1969. Versi ZG berbadan aerodinamis dibuat untuk homologasi Grup 4, dan 240Z memenangkan East African Safari Rally pada 1971 dan 1973.",
    ],
    highlights: [
      "Proporsi long hood, short deck yang klasik.",
      "Mesin L24 2.4 L inline-six yang halus dan mudah disetel.",
      "Suspensi independen wishbone di empat roda.",
      "Pintu bagasi hatchback dengan kaca belakang besar.",
    ],
    legacy:
      "240Z meletakkan fondasi keluarga Z yang terus berlanjut hingga hari ini. Ia mengubah persepsi global terhadap mobil Jepang — dari kendaraan ekonomis menjadi sport car yang diinginkan — dan menjadi ikon budaya otomotif di Amerika Serikat.",
    specifications: {
      engineCode: "L24",
      engineConfiguration: "Inline-6, SOHC 12 katup, naturally aspirated",
      displacement: "2.393 cc",
      aspiration: "Naturally aspirated",
      maxPower: "150 PS @ 5.600 rpm",
      maxTorque: "198 Nm @ 4.400 rpm",
      fuelSystem: "2× karburator Hitachi SU (twin-choke)",
      transmission: "Manual",
      gears: "4-percepatan",
      drivetrain: "RWD (mesin depan-tengah)",
      topSpeed: "201 km/h",
      acceleration: "8,0 detik (0–60 mph)",
      weight: "1.044 kg",
      length: "4.140 mm",
      width: "1.630 mm",
      height: "1.283 mm",
      wheelbase: "2.305 mm",
    },
    specNote:
      "Spesifikasi mengacu pada Datsun 240Z bermesin L24 (ekspor, 1969–1973). Fairlady Z Jepang memakai L20 2.0 L; transmisi otomatis 3-percepatan tersedia mulai 1971.",
    funFacts: [
      "Desainer Yoshihiko Matsuo dan timnya mempelajari proporsi Jaguar E-Type serta Ferrari sebelum menetapkan bentuk akhir 240Z.",
      "Pasar ekspor mendapat mesin L24 2.4 L, sedangkan Fairlady Z di Jepang memakai L20 2.0 L; versi ZG dengan nose aerodinamis dibuat demi homologasi Grup 4.",
      "240Z memenangkan East African Safari Rally 1971 dan 1973 secara keseluruhan.",
      "Dengan harga sekitar US$3.500 di awal 1970-an, 240Z jauh lebih terjangkau daripada sport car Eropa yang menjadi inspirasinya.",
      "Mesin L24 masih satu keluarga dengan mesin empat silinder L yang dipakai Datsun 510.",
    ],
    heroImage: photosOf("datsun-240z").hero.src,
    gallery: photosOf("datsun-240z").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "longhood-fastback",
    relatedVehicles: ["toyota-starlet-gt-turbo", "nissan-skyline-gtr-hakosuka", "mazda-rx7-fd3s"],
    sources: [wiki("Nissan Fairlady Z (S30)"), commonsPhotos],
  },
  {
    id: "prv-004",
    slug: "nissan-skyline-gtr-hakosuka",
    archiveNumber: "PRV-004",
    manufacturer: "Nissan",
    model: "Skyline 2000GT-R",
    modelCode: "KPGC10",
    productionStart: 1969,
    productionEnd: 1972,
    productionNote: "832 PGC10 (4 pintu) + 1.197 KPGC10 (2 pintu)",
    country: "Japan",
    countryCode: "JPN",
    category: "japanese-classics",
    categories: ["japanese-classics", "classic-sports", "vintage-racing"],
    vehicleClass: "Sports car / Grand tourer",
    bodyStyle: "2-door hardtop coupé (KPGC10) / 4-door sedan (PGC10)",
    epithet: "The Original Godzilla",
    description:
      "Skyline GT-R pertama: kupé boks dengan mesin S20 24 katup dan rekor balap yang melahirkan legenda GT-R.",
    overview: [
      "Hakosuka adalah nama populer untuk Skyline generasi C10 — 'hako' berarti kotak, 'suka' dari Skyline. Bodi tiga kotak yang tegas dan sederhana justru membuatnya abadi, terutama dalam versi dua pintu hardtop KPGC10 yang muncul pada Oktober 1970.",
      "Di balik kap mesinnya bersemayam S20: inline-six 2.0 liter DOHC 24 katup dengan tiga karburator Mikuni-Solex yang berputar hingga 7.000 rpm. Tenaga 160 PS disalurkan melalui manual lima percepatan ke roda belakang, sementara rem cakram dan suspensi yang disetel khusus membuatnya kompetitif di lintasan.",
    ],
    history: [
      "Skyline GT-R lahir dari ambisi Nissan merebut supremasi balap touring Jepang. Dasar mesin S20 adalah mesin balap Prince R380 yang dikembangkan oleh mantan insinyur Prince, perusahaan yang bergabung ke Nissan pada 1966.",
      "PGC10 empat pintu debut pada Februari 1969 dan langsung mendominasi lintasan, memenangkan 33 balapan dalam 1,5 tahun pertama. KPGC10 dua pintu menyusul pada Oktober 1970; total 832 PGC10 dan 1.197 KPGC10 diproduksi sebelum produksi berakhir pada 1972.",
    ],
    highlights: [
      "Mesin S20 2.0 L DOHC 24 katup bertenaga 160 PS @ 7.000 rpm.",
      "Bodi boks tiga kotak yang ikonik.",
      "Karburator ganda tiga unit Mikuni-Solex 40 PHH.",
      "Rekam jejak balap touring yang luar biasa pada 1969–1972.",
    ],
    legacy:
      "Hakosuka adalah titik nol dari garis keturunan GT-R. Ia mengajarkan bahwa Nissan mampu membangun mesin balap untuk jalan raya, dan menjadi salah satu mobil Jepang paling dihormati di dunia berkat kombinasi bentuk sederhana serta performa yang garang.",
    specifications: {
      engineCode: "S20",
      engineConfiguration: "Inline-6, DOHC 24 katup, naturally aspirated",
      displacement: "1.998 cc",
      aspiration: "Naturally aspirated",
      maxPower: "160 PS @ 7.000 rpm",
      maxTorque: "176 Nm @ 5.600 rpm",
      fuelSystem: "3× karburator Mikuni-Solex 40 PHH",
      transmission: "Manual",
      gears: "5-percepatan",
      drivetrain: "RWD (mesin depan)",
      topSpeed: NA,
      acceleration: NA,
      weight: "1.100 kg",
      length: "4.400 mm",
      width: "1.665 mm",
      height: "1.370 mm",
      wheelbase: "2.570 mm",
    },
    specNote:
      "Spesifikasi mengacu pada Skyline 2000GT-R dua pintu (KPGC10, 1970–1972). Versi empat pintu PGC10 (1969–1970) memakai mesin dan transmisi yang sama.",
    funFacts: [
      "Julukan 'Hakosuka' berasal dari bahasa Jepang: hako (kotak) untuk bentuk bodinya dan suka dari kata Skyline.",
      "Mesin S20 diturunkan dari mesin balap Prince R380 dan menjadi salah satu mesin DOHC 24 katup pertama yang dipakai mobil produksi Jepang.",
      "Versi empat pintu PGC10 memenangkan 33 balapan dalam 1,5 tahun; rangkaian 49 kemenangan beruntunnya baru berakhir saat menghadapi Mazda Savanna RX-3 pada balapan ke-50.",
      "Total hanya 1.197 unit KPGC10 dua pintu yang dibuat, ditambah 832 unit PGC10 empat pintu.",
      "Mesin S20 berputar hingga 7.000 rpm dengan tiga karburator Mikuni-Solex — spesifikasi yang sangat tinggi untuk mesin 2.0 liter akhir 1960-an.",
    ],
    heroImage: photosOf("nissan-skyline-gtr-hakosuka").hero.src,
    gallery: photosOf("nissan-skyline-gtr-hakosuka").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "boxy-coupe-classic",
    relatedVehicles: ["nissan-skyline-gtr-r32", "nissan-skyline-gtr-r34", "datsun-240z"],
    sources: [wiki("Nissan Skyline GT-R"), commonsPhotos],
  },
  {
    id: "prv-005",
    slug: "porsche-911-carrera-rs-27",
    archiveNumber: "PRV-005",
    manufacturer: "Porsche",
    model: "911 Carrera RS 2.7",
    modelCode: "Typ 911 (1973)",
    productionStart: 1973,
    productionEnd: 1973,
    productionNote: "1.580 unit (termasuk 55 RSR 2.8)",
    country: "Germany",
    countryCode: "GER",
    category: "european-classics",
    categories: ["european-classics", "classic-sports", "vintage-racing"],
    vehicleClass: "Sports car",
    bodyStyle: "2-door coupé",
    epithet: "The Ducktail",
    description:
      "Homologasi Grup 4 yang menghadirkan ducktail legendaris, bodi ringan, dan menjadi salah satu 911 paling dicari sepanjang masa.",
    overview: [
      "Carrera RS 2.7 adalah 911 yang dirampingkan dan diperkuat untuk balap: panel baja lebih tipis, kaca lebih ringan, suspensi lebih kaku, rem lebih besar, dan mesin flat-six 2.7 liter yang disetel ulang hingga 210 PS. Hasilnya, bobot Sport Lightweight turun mendekati 975 kg.",
      "Di atas 100 km/jam, bagian belakang 911 lama cenderung terangkat; solusinya adalah ducktail belakang yang kini menjadi salah satu detail paling dikenali dalam sejarah otomotif. Tulisan 'Carrera' di sisi bodi dan velg Fuchs ikut menjadi ikon.",
    ],
    history: [
      "Porsche membutuhkan minimal 500 unit produksi agar 911 bisa lolos homologasi Grup 4 untuk balap GT. Target itu ternyata terlampaui jauh: permintaan publik begitu besar sehingga total 1.580 unit dibangun pada 1973, termasuk basis untuk 55 unit RSR 2.8.",
      "Nama 'RS' adalah singkatan Rennsport (olahraga balap), sedangkan 'Carrera' merujuk pada kemenangan Porsche di Carrera Panamericana pada 1950-an. Pada 1974, 911 menerima bumper dampak dan mesin 2.7 liter G-series, menandai era baru yang lebih berat.",
    ],
    highlights: [
      "Ducktail belakang untuk menekan gaya angkat pada kecepatan tinggi.",
      "Mesin flat-six 2.687 cc bertenaga 210 PS.",
      "Versi Sport Lightweight dengan bobot sekitar 975 kg.",
      "Tulisan 'Carrera' di sisi bodi dan velg Fuchs.",
    ],
    legacy:
      "RS 2.7 adalah cetak biru bagi semua 911 RS modern: ringan, tajam, dan dibuat untuk lintasan. Contoh yang bertahan hidup sangat dihargai kolektor, dan namanya tetap menjadi salah satu nama paling magis dalam sejarah Porsche.",
    specifications: {
      engineCode: "Typ 911/83",
      engineConfiguration: "Flat-6 boxer, SOHC 12 katup, berpendingin udara",
      displacement: "2.687 cc",
      aspiration: "Naturally aspirated",
      maxPower: "210 PS @ 6.300 rpm",
      maxTorque: "255 Nm @ 5.100 rpm",
      fuelSystem: "Injeksi mekanis Bosch (MFI)",
      transmission: "Manual",
      gears: "5-percepatan",
      drivetrain: "RWD (mesin belakang)",
      topSpeed: "245 km/h",
      acceleration: "5,8 detik (Sport)",
      weight: "±975 kg (Sport) / 1.075 kg (Touring)",
      length: "4.163 mm",
      width: "1.652 mm",
      height: "1.320 mm",
      wheelbase: "2.271 mm",
    },
    specNote:
      "Spesifikasi mengacu pada 911 Carrera RS 2.7 (1973) versi Sport Lightweight. Versi Touring memiliki bobot 1.075 kg; total 1.580 unit dibuat, termasuk 55 basis RSR 2.8.",
    funFacts: [
      "Ducktail belakang bukan sekadar hiasan: ia dirancang untuk mengurangi gaya angkat pada kecepatan tinggi dan menjadi ciri paling dikenali dari RS 2.7.",
      "Huruf 'RS' adalah singkatan dari Rennsport, sementara 'Carrera' merujuk pada kemenangan Porsche di Carrera Panamericana.",
      "Target awal hanya 500 unit untuk homologasi Grup 4, tetapi lonjakan permintaan membuat Porsche memproduksi 1.580 unit.",
      "Panel baja dan kaca yang lebih tipis membuat versi Sport Lightweight sekitar 100 kg lebih ringan dari Touring.",
      "Porsche juga membangun 55 unit RSR 2.8 bermesin 2.8 liter dari basis yang sama untuk balap GT.",
    ],
    heroImage: photosOf("porsche-911-carrera-rs-27").hero.src,
    gallery: photosOf("porsche-911-carrera-rs-27").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "rear-engine",
    relatedVehicles: ["bmw-m3-e30", "ferrari-f40", "mercedes-benz-300-sl"],
    sources: [wiki("Porsche 911 (classic)", "Wikipedia — Porsche 911 (classic)"), commonsPhotos],
  },
  {
    id: "prv-006",
    slug: "lamborghini-countach",
    archiveNumber: "PRV-006",
    manufacturer: "Lamborghini",
    model: "Countach",
    modelCode: "25th Anniversary (1988–1990)",
    productionStart: 1974,
    productionEnd: 1990,
    productionNote: "1.983 unit dari LP400 hingga 25th Anniversary",
    country: "Italy",
    countryCode: "ITA",
    category: "supercars",
    categories: ["supercars", "european-classics"],
    vehicleClass: "Sports car (S-segment)",
    bodyStyle: "2-door coupé",
    epithet: "The Wedge That Redefined the Supercar",
    description:
      "Baji bermesin V12 tengah dari Bertone yang mendefinisikan ulang bentuk supercar — dan tetap menjadi patokan desain selama 16 tahun produksi.",
    overview: [
      "Countach tidak terlihat seperti mobil lain pada 1971. Garisnya tajam, atapnya sangat rendah (hanya 1.070 mm), dan pintunya membuka ke atas seperti gunting. Di belakang kabin terdapat V12 yang membujur di depan gardan belakang untuk menjaga distribusi bobot.",
      "Selama 16 tahun produksi, Countach berevolusi dari LP400 murni (3.9 L, 375 PS) menjadi LP500 S, 5000 QV, dan 25th Anniversary yang lebih lebar dan beringas. Spesifikasi di arsip ini mengacu pada versi terakhir, 25th Anniversary, dengan V12 5.2 L bertenaga 455 PS dan kecepatan puncak 295 km/jam.",
    ],
    history: [
      "Prototipe LP500 diperkenalkan di Geneva Motor Show 1971 dengan bodi karya Marcello Gandini dari Bertone. Produksi LP400 baru dimulai 1974 dengan mesin 3.9 liter karena masalah keandalan mesin 5.0 liter membuatnya belum siap untuk produksi.",
      "Seiring waktu Lamborghini memperlebar bodi, menambah sayap belakang dan ban lebih besar, lalu merilis 5000 QV dengan empat katup per silinder pada 1985. Versi 25th Anniversary (1988–1990) di-restyle oleh Horacio Pagani dan menjadi penutup era Countach sebelum Diablo.",
    ],
    highlights: [
      "Pintu gunting (scissor doors) khas Lamborghini.",
      "V12 5.167 cc bertenaga 455 PS dan torsi 500 Nm.",
      "Bodi baji rendah hasil rancangan Marcello Gandini.",
      "Dibuat hanya 1.983 unit sepanjang 1974–1990.",
    ],
    legacy:
      "Countach adalah poster mobil yang menempel di dinding kamar generasi 1980-an. Bentuknya menetapkan bahasa desain supercar V12 Italia dan menjadi simbol Lamborghini sebagai pembuat mobil ekstrem — warisan yang terus hidup pada model-model berikutnya.",
    specifications: {
      engineCode: "Lamborghini V12",
      engineConfiguration: "V12 60°, DOHC 48 katup, naturally aspirated",
      displacement: "5.167 cc",
      aspiration: "Naturally aspirated",
      maxPower: "455 PS @ 7.000 rpm",
      maxTorque: "500 Nm @ 5.200 rpm",
      fuelSystem: "6× karburator Weber 44 DCNF (2-barrel)",
      transmission: "Manual",
      gears: "5-percepatan",
      drivetrain: "RWD (mesin tengah-belakang)",
      topSpeed: "295 km/h",
      acceleration: "4,5 detik (0–100 km/jam)",
      weight: "1.590 kg",
      length: "4.140 mm",
      width: "2.000 mm",
      height: "1.070 mm",
      wheelbase: "2.450 mm",
    },
    specNote:
      "Spesifikasi mengacu pada Countach 25th Anniversary (1988–1990). Model awal LP400 (1974–1978) memakai V12 3.9 L bertenaga 375 PS; seri 5000 QV (1985–1988) memakai mesin 5.2 L 455 PS dengan bodi dan aerodinamika yang berbeda.",
    funFacts: [
      "Nama 'Countach' adalah seruan kekaguman dalam dialek Piedmont, bukan nama hewan atau tokoh.",
      "Pintu gunting yang menjadi tanda tangan Lamborghini pertama kali muncul di Countach.",
      "Desain Countach lahir dari pena Marcello Gandini di Bertone pada 1971, tetapi produksi baru dimulai pada 1974 setelah mesin 3.9 L dipilih demi keandalan.",
      "Dari 1.983 unit yang dibuat selama 16 tahun, lebih dari separuh diproduksi dalam lima tahun terakhir masa produksi.",
      "Versi 25th Anniversary (1988–1990) di-restyle oleh Horacio Pagani dan menjadi Countach tercepat dengan kecepatan puncak 295 km/jam.",
    ],
    heroImage: photosOf("lamborghini-countach").hero.src,
    gallery: photosOf("lamborghini-countach").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "wedge",
    relatedVehicles: ["ferrari-f40", "mercedes-benz-300-sl", "porsche-911-carrera-rs-27"],
    sources: [wiki("Lamborghini Countach"), commonsPhotos],
  },
  {
    id: "prv-007",
    slug: "bmw-m3-e30",
    archiveNumber: "PRV-007",
    manufacturer: "BMW",
    model: "M3",
    modelCode: "E30",
    productionStart: 1986,
    productionEnd: 1991,
    productionNote: "17.970 unit (coupé; termasuk Evolution & Sport Evolution)",
    country: "Germany",
    countryCode: "GER",
    category: "european-classics",
    categories: ["european-classics", "classic-sports", "vintage-racing"],
    vehicleClass: "Compact executive sports coupé (D-segment)",
    bodyStyle: "2-door coupé (2+2)",
    epithet: "Homologation Hero",
    description:
      "Homologasi DTM yang mengubah 3 Series menjadi mesin balap jalanan — dan melahirkan legenda M3 untuk generasi berikutnya.",
    overview: [
      "M3 E30 bukan sekadar 3 Series bermesin besar. BMW Motorsport memperlebar bodi, mengubah geometri suspensi, memindahkan kaca belakang dan pilar C demi aerodinamika, serta menanam mesin empat silinder S14 2.3 liter DOHC 16 katup bertenaga 200 PS.",
      "Dengan bobot sekitar 1.200 kg, distribusi bobot seimbang, dan rem cakram empat roda, M3 E30 menjadi salah satu mobil paling seimbang pada masanya. Varian Evolution lalu Sport Evolution meningkatkan tenaga hingga 238 PS dan kapasitas mesin menjadi 2.5 liter.",
    ],
    history: [
      "Untuk berlaga di Deutsche Tourenwagen Meisterschaft (DTM) yang menerapkan regulasi Grup A, BMW harus memproduksi minimal 5.000 unit. Pengembangan dimulai pada 1985, mobil diperkenalkan di Frankfurt Motor Show 1985, dan produksi jalan raya berjalan dari Maret 1986 hingga Juni 1991.",
      "Di lintasan, M3 E30 meraih banyak gelar touring car, termasuk gelar DTM 1989 bersama Roberto Ravaglia dan skuat Schnitzer, serta kemenangan berulang di 24 Hours Nürburgring. Total 17.970 unit diproduksi, dan nama M3 yang lahir darinya tetap menjadi ikon BMW hingga sekarang.",
    ],
    highlights: [
      "Mesin S14 2.3 L DOHC 16 katup bertenaga 200 PS.",
      "Bodi lebih lebar dengan fender boks khas M3.",
      "Kaca belakang dan pilar C unik untuk aerodinamika.",
      "Sukses besar di DTM dan balap touring internasional.",
    ],
    legacy:
      "M3 E30 menetapkan formula M3: sedan kompak harian yang diubah menjadi senjata lintasan. Kini ia dianggap sebagai salah satu mobil paling penting dalam sejarah BMW dan salah satu classic sports car Jerman paling dicari kolektor.",
    specifications: {
      engineCode: "S14B23",
      engineConfiguration: "Inline-4, DOHC 16 katup, naturally aspirated",
      displacement: "2.302 cc",
      aspiration: "Naturally aspirated",
      maxPower: "200 PS @ 6.750 rpm",
      maxTorque: "240 Nm @ 4.750 rpm",
      fuelSystem: "Bosch Motronic (injeksi elektronik)",
      transmission: "Manual",
      gears: "5-percepatan",
      drivetrain: "RWD (mesin depan)",
      topSpeed: "235 km/h",
      acceleration: "6,7 detik",
      weight: "1.200 kg",
      length: "4.345 mm",
      width: "1.680 mm",
      height: "1.370 mm",
      wheelbase: "2.562 mm",
    },
    specNote:
      "Spesifikasi mengacu pada BMW M3 E30 standar bermesin S14B23 tanpa catalytic converter (200 PS). Versi dengan catalytic converter berdaya 195 PS. Evolution 2 (1988) bertenaga 220 PS, sedangkan Sport Evolution (1990, 600 unit) memakai mesin 2.467 cc 238 PS.",
    funFacts: [
      "Kaca belakang dan pilar C M3 E30 berbeda dari 3 Series biasa — dipasang dengan sudut berbeda demi aerodinamika.",
      "Aturan Grup A menuntut 5.000 unit produksi, tetapi BMW akhirnya membuat 17.970 unit M3 E30.",
      "Roberto Ravaglia dan skuat Schnitzer membawa M3 E30 meraih gelar DTM 1989.",
      "Sport Evolution (1990) dibatasi hanya 600 unit dengan mesin 2.467 cc bertenaga 238 PS.",
      "Mesin S14 adalah mesin empat silinder DOHC 16 katup yang dikembangkan khusus untuk M3, bukan mesin 3 Series standar.",
    ],
    heroImage: photosOf("bmw-m3-e30").hero.src,
    gallery: photosOf("bmw-m3-e30").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "boxy-sedan",
    relatedVehicles: ["porsche-911-carrera-rs-27", "nissan-skyline-gtr-r32", "mercedes-benz-300-sl"],
    sources: [wiki("BMW M3"), commonsPhotos],
  },
  {
    id: "prv-008",
    slug: "ferrari-f40",
    archiveNumber: "PRV-008",
    manufacturer: "Ferrari",
    model: "F40",
    modelCode: "Tipo F120A",
    productionStart: 1987,
    productionEnd: 1992,
    productionNote: "1.311 unit (termasuk versi balap LM, Competizione, dan GTE)",
    country: "Italy",
    countryCode: "ITA",
    category: "supercars",
    categories: ["supercars", "european-classics", "vintage-racing"],
    vehicleClass: "Sports car (S-segment)",
    bodyStyle: "2-door berlinetta",
    epithet: "Enzo's Last Masterpiece",
    description:
      "Supercar terakhir yang lahir di bawah arahan langsung Enzo Ferrari: V8 twin-turbo, bodi Kevlar, tanpa kompromi.",
    overview: [
      "F40 dibangun untuk merayakan 40 tahun Ferrari dan untuk menjadi supercar jalan raya paling ekstrem yang bisa dibayangkan pada 1987. Tidak ada ABS, tidak ada power steering, tidak ada panel bodi logam — hanya komposit Kevlar dan serat karbon, mesin V8 twin-turbo 2.9 liter, dan kabin yang serba minimalis.",
      "Dengan 478 PS dan bobot hanya 1.254 kg, F40 mampu melesat dari 0–100 km/jam dalam 3,8 detik menurut klaim pabrikan dan menembus 324 km/jam. Angka-angka itu menjadikannya tolok ukur supercar dunia pada akhir 1980-an.",
    ],
    history: [
      "F40 berawal dari permintaan Enzo Ferrari kepada timnya untuk membangun 'mobil terbaik di dunia'. Basisnya adalah 288 GTO Evoluzione yang dikembangkan untuk Grup B, tetapi pembatalan Grup B mengalihkan proyek itu menjadi supercar jalan raya.",
      "F40 diperkenalkan di Frankfurt Motor Show pada September 1987, hanya beberapa bulan sebelum Enzo Ferrari wafat. Produksi berjalan hingga 1992 dengan total 1.311 unit, termasuk beberapa versi balap seperti F40 LM, Competizione, dan GTE.",
    ],
    highlights: [
      "V8 twin-turbo 2.936 cc bertenaga 478 PS.",
      "Bodi komposit Kevlar dan serat karbon.",
      "Tanpa ABS, power steering, atau power window.",
      "Kecepatan puncak 324 km/jam menurut klaim pabrikan.",
    ],
    legacy:
      "F40 adalah lambang era supercar tanpa kompromi dan salah satu mobil paling dicari di dunia. Nilainya terus naik di lelang, dan namanya tetap menjadi patokan ketika orang membicarakan passion murni Ferrari.",
    specifications: {
      engineCode: "Tipo F120A",
      engineConfiguration: "V8 90°, DOHC 32 katup, twin-turbo + intercooler",
      displacement: "2.936 cc",
      aspiration: "Twin-turbocharged",
      maxPower: "478 PS @ 7.000 rpm",
      maxTorque: "577 Nm @ 4.000 rpm",
      fuelSystem: "Injeksi elektronik Weber-Marelli",
      transmission: "Manual",
      gears: "5-percepatan",
      drivetrain: "RWD (mesin tengah-belakang)",
      topSpeed: "324 km/h (klaim pabrikan)",
      acceleration: "3,8 detik (klaim pabrikan)",
      weight: "1.254 kg",
      length: "4.430 mm",
      width: "1.970 mm",
      height: "1.124 mm",
      wheelbase: "2.450 mm",
    },
    specNote:
      "Spesifikasi mengacu pada F40 jalan raya (1987–1992). Uji independen Sport Auto (1988) mencatat 0–100 km/jam dalam 4,7 detik dan kecepatan puncak 321 km/jam — sedikit di bawah klaim pabrikan. Versi Competizione/LM memiliki tenaga jauh lebih besar.",
    funFacts: [
      "F40 adalah model terakhir yang disetujui dan diperkenalkan langsung oleh Enzo Ferrari sebelum ia wafat pada 1988.",
      "Tidak ada ABS, power steering, atau power window di F40 — semuanya dihapus demi bobot dan kesederhanaan.",
      "Bodi F40 terbuat dari komposit Kevlar dan serat karbon, salah satu yang pertama untuk mobil produksi.",
      "Pabrikan mengklaim kecepatan puncak 324 km/jam; uji independen Sport Auto mencatat 321 km/jam, tetap menjadikannya salah satu mobil produksi tercepat pada 1987.",
      "Versi balap F40 Competizione membawa mesin twin-turbo V8 hingga sekitar 700 PS untuk kebutuhan lintasan.",
    ],
    heroImage: photosOf("ferrari-f40").hero.src,
    gallery: photosOf("ferrari-f40").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "super-wedge",
    relatedVehicles: ["lamborghini-countach", "porsche-911-carrera-rs-27", "bmw-m3-e30"],
    sources: [wiki("Ferrari F40"), commonsPhotos],
  },
  {
    id: "prv-009",
    slug: "nissan-skyline-gtr-r32",
    archiveNumber: "PRV-009",
    manufacturer: "Nissan",
    model: "Skyline GT-R",
    modelCode: "BNR32",
    productionStart: 1989,
    productionEnd: 1994,
    productionNote: "43.934 unit (Agustus 1989 – November 1994)",
    country: "Japan",
    countryCode: "JPN",
    category: "japanese-classics",
    categories: ["japanese-classics", "classic-sports", "vintage-racing"],
    vehicleClass: "Sports car",
    bodyStyle: "2-door coupé",
    epithet: "Godzilla",
    description:
      "Kembalinya GT-R setelah 16 tahun: RB26DETT twin-turbo, ATTESA E-TS AWD, dan julukan yang membuat rival-rival Eropa waspada.",
    overview: [
      "R32 membangkitkan nama Skyline GT-R yang sempat hilang setelah KPGC110 pada 1973. Nissan membangunnya dengan satu tujuan: memenangkan Grup A. Hasilnya adalah mobil dengan mesin RB26DETT 2.6 liter twin-turbo, sistem penggerak semua roda ATTESA E-TS, dan setir belakang Super HICAS.",
      "Dengan 280 PS (batas kesepakatan sukarela industri Jepang), bobot 1.430 kg, dan traksi empat roda, R32 melesat dari 0–100 km/jam dalam sekitar 5,6 detik — cukup untuk mempermalukan banyak supercar Eropa pada masanya. Di lintasan, ia nyaris tak terkalahkan.",
    ],
    history: [
      "Pengembangan R32 dimulai pada pertengahan 1980-an dengan target homologasi Grup A. Mesin RB26DETT dirancang dengan blok besi tuang dan twin-turbo paralel; Nissan mengklaim 280 PS sesuai batas yang berlaku saat itu.",
      "BNR32 debut pada Agustus 1989 dan langsung mendominasi Japanese Touring Car Championship, memenangkan 29 balapan dari 29 start antara 1990 dan 1993. Media Australia menjulukinya 'Godzilla', dan produksi berakhir pada November 1994 dengan total 43.934 unit.",
    ],
    highlights: [
      "Mesin RB26DETT 2.6 L twin-turbo inline-six.",
      "Penggerak semua roda ATTESA E-TS dan Super HICAS.",
      "Homologasi Grup A dengan rekor 29 kemenangan dari 29 balapan JTCC.",
      "Versi V-Spec (1993) menambah rem Brembo dan penyempurnaan sasis.",
    ],
    legacy:
      "R32 mengembalikan kejayaan GT-R dan menciptakan gelombang budaya JDM yang meluas ke seluruh dunia. Ia menjadi legenda di lintasan, di film, dan di garasi tuner — sekaligus fondasi bagi R33 dan R34 yang menyusul.",
    specifications: {
      engineCode: "RB26DETT",
      engineConfiguration: "Inline-6, DOHC 24 katup, twin-turbo",
      displacement: "2.568 cc",
      aspiration: "Twin-turbocharged",
      maxPower: "280 PS @ 6.800 rpm",
      maxTorque: "353 Nm @ 4.400 rpm",
      fuelSystem: "Injeksi elektronik Nissan EGI",
      transmission: "Manual",
      gears: "5-percepatan",
      drivetrain: "AWD (ATTESA E-TS)",
      topSpeed: "180 km/h (limiter JDM) / ±250 km/h tanpa limiter",
      acceleration: "5,6 detik",
      weight: "1.430 kg",
      length: "4.545 mm",
      width: "1.755 mm",
      height: "1.340 mm",
      wheelbase: "2.615 mm",
    },
    specNote:
      "Spesifikasi mengacu pada Skyline GT-R (BNR32) standar 1989–1994. V-Spec (1993) dan V-Spec II (1994) menambah rem Brembo, velg 17 inci, serta penyempurnaan ATTESA E-TS; bobotnya sedikit lebih tinggi.",
    funFacts: [
      "Media Australia menjulukinya 'Godzilla' karena dominasinya di lintasan balap.",
      "Di Japanese Touring Car Championship Grup A, R32 memenangkan 29 balapan dari 29 start antara 1990 dan 1993.",
      "Mesin RB26DETT dibatasi 280 PS oleh kesepakatan sukarela pabrikan Jepang, tetapi blok besi tuangnya terkenal mampu menahan daya jauh lebih besar.",
      "Total 43.934 unit R32 GT-R diproduksi — angka terbesar di antara semua generasi Skyline GT-R.",
      "R32 adalah Skyline GT-R pertama yang memakai penggerak semua roda ATTESA E-TS dan setir belakang Super HICAS.",
    ],
    heroImage: photosOf("nissan-skyline-gtr-r32").hero.src,
    gallery: photosOf("nissan-skyline-gtr-r32").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "boxy-coupe",
    relatedVehicles: ["nissan-skyline-gtr-r34", "nissan-skyline-gtr-hakosuka", "toyota-supra-mk4"],
    sources: [wiki("Nissan Skyline GT-R"), commonsPhotos],
  },
  {
    id: "prv-010",
    slug: "mazda-rx7-fd3s",
    archiveNumber: "PRV-010",
    manufacturer: "Mazda",
    model: "RX-7",
    modelCode: "FD3S",
    productionStart: 1991,
    productionEnd: 2002,
    productionNote: "68.589 unit (Oktober 1991 – Agustus 2002)",
    country: "Japan",
    countryCode: "JPN",
    category: "japanese-classics",
    categories: ["japanese-classics", "classic-sports"],
    vehicleClass: "Sports car (S-segment)",
    bodyStyle: "2-door coupé",
    epithet: "The Rotary Apex",
    description:
      "Puncak era rotary Mazda: 13B-REW twin-turbo sekuensial dalam bodi paling ramping yang pernah dibuat Mazda.",
    overview: [
      "RX-7 generasi ketiga (FD) adalah puncak evolusi rotary Mazda. Mesin 13B-REW hanya 1.308 cc (dua rotor 654 cc) tetapi dilengkapi twin-turbo sekuensial yang memberi dorongan halus sejak putaran rendah hingga tenaga puncak 280 PS pada seri akhir.",
      "Bodinya rendah (1.230 mm) dan lebar dengan lengkung roda yang tegas; suspensi wishbone ganda di kedua sumbu serta distribusi bobot mendekati 50:50 membuatnya disebut sebagai salah satu mobil dengan handling terbaik pada masanya.",
    ],
    history: [
      "FD diluncurkan pada Oktober 1991 sebagai penerus RX-7 FC. Mazda merancangnya dengan pendekatan 'kaizen' berkelanjutan: seri 6 (1992–1995) memakai mesin 255 PS, seri 7 (1996–1998) menyempurnakan ECU dan intake, lalu seri 8 (1998–2002) menaikkan tenaga menjadi 280 PS untuk versi manual.",
      "Produksi berakhir pada Agustus 2002 dengan total 68.589 unit FD. Nama RX-7 sempat menghilang sebelum Mazda menghadirkan RX-8 bermesin rotary baru pada 2003; hingga kini FD menjadi salah satu rotary paling dicari kolektor.",
    ],
    highlights: [
      "Mesin rotary 13B-REW twin-turbo sekuensial.",
      "Bodi ramping dengan tinggi hanya 1.230 mm.",
      "Suspensi wishbone ganda di empat roda.",
      "Seri 8 (1999–2002) menawarkan 280 PS dan 314 Nm.",
    ],
    legacy:
      "RX-7 FD adalah lambang kejayaan mesin Wankel dan salah satu sport car Jepang paling murni pada 1990-an. Ia tetap menjadi ikon JDM, simbol obsesi Mazda pada rekayasa mesin yang tidak konvensional.",
    specifications: {
      engineCode: "13B-REW",
      engineConfiguration: "Rotary Wankel twin-rotor, twin-turbo sekuensial",
      displacement: "1.308 cc (2×654 cc)",
      aspiration: "Twin-turbocharged (sekuensial)",
      maxPower: "280 PS @ 6.500 rpm",
      maxTorque: "314 Nm @ 5.000 rpm",
      fuelSystem: "Injeksi elektronik",
      transmission: "Manual",
      gears: "5-percepatan",
      drivetrain: "RWD (mesin depan-tengah)",
      topSpeed: "180 km/h (limiter JDM) / ±250 km/h tanpa limiter",
      acceleration: "5,3 detik",
      weight: "1.280 kg (Type RS)",
      length: "4.285 mm",
      width: "1.760 mm",
      height: "1.230 mm",
      wheelbase: "2.446 mm",
    },
    specNote:
      "Spesifikasi mengacu pada RX-7 Type RS (Series 8, 1998–2002) bertenaga 280 PS dan torsi 314 Nm. Seri awal (Series 6, 1992–1995) memakai 13B-REW bertenaga 255 PS dan torsi 294 Nm.",
    funFacts: [
      "Turbo sekuensial pada 13B-REW bekerja bertahap: satu turbo menyala di putaran rendah, lalu turbo kedua menyusul di putaran tinggi agar tenaga tetap mulus.",
      "Mesin rotary FD hanya 1.308 cc dari dua rotor, tetapi pada seri akhir menghasilkan 280 PS — salah satu mesin dengan tenaga per liter tertinggi pada masanya.",
      "FD adalah RX-7 terakhir bermesin rotary; produksinya berakhir pada Agustus 2002 dengan total 68.589 unit.",
      "Series 8 (1998–2002) adalah pembaruan terakhir RX-7 FD: tenaga naik menjadi 280 PS pada versi manual, sementara varian otomatis tetap 265 PS.",
      "Versi Type RS menambahkan peredam Bilstein dan velg 17 inci, sekaligus mengurangi bobot ke sekitar 1.280 kg.",
    ],
    heroImage: photosOf("mazda-rx7-fd3s").hero.src,
    gallery: photosOf("mazda-rx7-fd3s").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "organic-coupe",
    relatedVehicles: ["toyota-supra-mk4", "nissan-skyline-gtr-r32", "datsun-240z"],
    sources: [wiki("Mazda RX-7"), commonsPhotos],
  },
  {
    id: "prv-011",
    slug: "toyota-supra-mk4",
    archiveNumber: "PRV-011",
    manufacturer: "Toyota",
    model: "Supra",
    modelCode: "A80 (JZA80)",
    productionStart: 1993,
    productionEnd: 2002,
    productionNote: "Mei 1993 – Agustus 2002",
    country: "Japan",
    countryCode: "JPN",
    category: "japanese-classics",
    categories: ["japanese-classics", "grand-tourers", "classic-sports"],
    vehicleClass: "Sports car / Grand tourer (S-segment)",
    bodyStyle: "2-door coupé / targa (Aero Top)",
    epithet: "The 2JZ Icon",
    description:
      "Grand tourer dengan mesin 2JZ-GTE legendaris, girboks enam percepatan Getrag, dan reputasi yang melampaui zamannya.",
    overview: [
      "Supra generasi keempat (A80) adalah grand tourer Jepang dalam bentuk paling matang: mesin 2JZ 3.0 liter inline-six yang halus, bodi lebar dan rendah, serta pilihan girboks manual enam percepatan Getrag V160 untuk versi turbo.",
      "Di Jepang, 2JZ-GTE twin-turbo menghasilkan 280 PS dan torsi 431 Nm — angka yang dibatasi kesepakatan sukarela pabrikan. Versi ekspor justru lebih besar dengan 320 hp berkat turbo dan injektor yang berbeda. Kombinasi tenaga besar, bobot 1.500 kg, dan karakter GT membuatnya nyaman untuk perjalanan jauh sekaligus cepat di lintasan.",
    ],
    history: [
      "A80 diluncurkan pada Mei 1993 sebagai penerus A70. Toyota menawarkan dua mesin: 2JZ-GE naturally aspirated dan 2JZ-GTE twin-turbo sekuensial yang dikawinkan dengan Getrag V160 enam percepatan atau otomatis empat percepatan.",
      "Produksi awal berlangsung di pabrik Motomachi, Toyota City, lalu dipindahkan; versi Aero Top dengan atap targa juga tersedia. Supra menerima facelift pada 1997 (lampu depan, bumper, lampu belakang, interior) dan produksi berakhir pada Agustus 2002 sebelum nama Supra dihidupkan kembali pada 2019.",
    ],
    highlights: [
      "Mesin 2JZ-GTE 3.0 L twin-turbo sekuensial.",
      "Girboks manual enam percepatan Getrag V160.",
      "Varian Aero Top dengan atap targa.",
      "Blok 2JZ terkenal sangat kuat untuk modifikasi.",
    ],
    legacy:
      "Supra MK4 adalah ikon JDM dan budaya pop berkat performa 2JZ serta penampilannya di film. Di dunia tuner, blok 2JZ menjadi legenda karena mampu menahan daya ekstrem; di dunia kolektor, Supra turbo yang masih orisinal semakin langka dan berharga.",
    specifications: {
      engineCode: "2JZ-GTE",
      engineConfiguration: "Inline-6, DOHC 24 katup, twin-turbo sekuensial",
      displacement: "2.997 cc",
      aspiration: "Twin-turbocharged (sekuensial)",
      maxPower: "280 PS @ 5.600 rpm (JDM)",
      maxTorque: "431 Nm @ 3.600 rpm (JDM)",
      fuelSystem: "Injeksi elektronik Toyota EFI",
      transmission: "Manual",
      gears: "6-percepatan (Getrag V160)",
      drivetrain: "RWD (mesin depan)",
      topSpeed: "180 km/h (limiter JDM) / ±250 km/h tanpa limiter",
      acceleration: "5,1 detik",
      weight: "1.490 kg (RZ, 6MT)",
      length: "4.515 mm",
      width: "1.810 mm",
      height: "1.275 mm",
      wheelbase: "2.550 mm",
    },
    specNote:
      "Spesifikasi mengacu pada Supra RZ dengan 2JZ-GTE dan transmisi manual 6-percepatan untuk pasar Jepang (280 PS / 431 Nm). Versi ekspor (AS/Eropa) bertenaga 320 hp dan torsi sekitar 427 Nm.",
    funFacts: [
      "2JZ-GTE memakai dua turbo sekuensial: satu turbo bekerja pada putaran rendah, lalu keduanya aktif saat putaran tinggi untuk tenaga puncak yang mulus.",
      "Blok besi tuang 2JZ dikenal sangat kuat; di tangan tuner, mesin ini sering dimodifikasi hingga ratusan bahkan ribuan tenaga kuda.",
      "Girboks enam percepatan Getrag V160 pada Supra turbo masih terasa istimewa untuk mobil Jepang awal 1990-an, ketika manual lima percepatan adalah norma.",
      "Versi ekspor 2JZ-GTE memiliki turbo dan injektor berbeda, menghasilkan 320 hp — lebih besar daripada 280 PS versi Jepang.",
      "A80 adalah Supra terakhir sebelum nama itu dihidupkan kembali pada 2019 sebagai GR Supra.",
    ],
    heroImage: photosOf("toyota-supra-mk4").hero.src,
    gallery: photosOf("toyota-supra-mk4").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "gt-coupe",
    relatedVehicles: ["mazda-rx7-fd3s", "nissan-skyline-gtr-r34", "nissan-skyline-gtr-r32"],
    sources: [wiki("Toyota Supra"), commonsPhotos],
  },
  {
    id: "prv-012",
    slug: "nissan-skyline-gtr-r34",
    archiveNumber: "PRV-012",
    manufacturer: "Nissan",
    model: "Skyline GT-R",
    modelCode: "BNR34",
    productionStart: 1999,
    productionEnd: 2002,
    productionNote: "11.578 unit (Januari 1999 – Agustus 2002)",
    country: "Japan",
    countryCode: "JPN",
    category: "japanese-classics",
    categories: ["japanese-classics", "classic-sports", "vintage-racing"],
    vehicleClass: "Sports car",
    bodyStyle: "2-door coupé",
    epithet: "The Last Skyline GT-R",
    description:
      "GT-R terakhir era Skyline: RB26DETT yang disempurnakan, girboks enam percepatan, dan layar multi-fungsi seperti kokpit pesawat.",
    overview: [
      "R34 adalah puncak dari garis keturunan Skyline GT-R. Mesin RB26DETT mendapat turbo ball-bearing dan penyempurnaan agar lebih responsif, torsi naik menjadi 392 Nm, dan untuk pertama kalinya GT-R dipasangkan dengan girboks manual enam percepatan Getrag.",
      "Interiornya terasa lebih modern dengan layar multi-fungsi 5,8 inci di dasbor yang menampilkan boost, suhu, dan waktu putaran. Versi V-Spec menambahkan ATTESA E-TS Pro dengan differential aktif depan-belakang, sementara edisi Nür 2002 menjadi penutup produksi.",
    ],
    history: [
      "BNR34 diluncurkan pada Januari 1999 sebagai penerus R33. Nissan mempertahankan mesin RB26DETT 2.6 liter dengan klaim 280 PS, tetapi menyempurnakan turbo, intake, dan manajemen mesin untuk respons yang lebih baik.",
      "Produksi berakhir pada Agustus 2002 dengan total 11.578 unit R34 GT-R. Setelah jeda, nama GT-R dihidupkan kembali sebagai model terpisah dari Skyline pada 2007 dengan kode R35.",
    ],
    highlights: [
      "Mesin RB26DETT dengan torsi 392 Nm.",
      "Girboks manual enam percepatan Getrag 233.",
      "Layar multi-fungsi 5,8 inci di dasbor.",
      "ATTESA E-TS Pro dan rem Brembo pada versi V-Spec.",
    ],
    legacy:
      "R34 adalah Skyline GT-R terakhir dan mungkin yang paling ikonik secara global. Ia menutup babak 30 tahun Skyline GT-R dan menjadi bintang di film, game, dan budaya tuner; unit-unit orisinalnya kini diburu kolektor di seluruh dunia.",
    specifications: {
      engineCode: "RB26DETT",
      engineConfiguration: "Inline-6, DOHC 24 katup, twin-turbo",
      displacement: "2.568 cc",
      aspiration: "Twin-turbocharged",
      maxPower: "280 PS @ 6.800 rpm",
      maxTorque: "392 Nm @ 4.400 rpm",
      fuelSystem: "Injeksi elektronik Nissan EGI",
      transmission: "Manual",
      gears: "6-percepatan (Getrag 233)",
      drivetrain: "AWD (ATTESA E-TS Pro)",
      topSpeed: "180 km/h (limiter JDM) / ±250 km/h tanpa limiter",
      acceleration: "4,9 detik",
      weight: "1.560 kg",
      length: "4.600 mm",
      width: "1.785 mm",
      height: "1.360 mm",
      wheelbase: "2.665 mm",
    },
    specNote:
      "Spesifikasi mengacu pada Skyline GT-R (BNR34) standar 1999–2002. V-Spec/V-Spec II menambah ATTESA E-TS Pro, differential aktif, dan rem Brembo; V-Spec II Nür dan M-Spec Nür (2002) memakai mesin RB26DETT N1-spec sebagai edisi penutup.",
    funFacts: [
      "R34 adalah Skyline GT-R pertama dengan girboks manual enam percepatan dan layar multi-fungsi di dasbor yang menampilkan data mesin serta waktu putaran.",
      "Kode sasis 'GF-BNR34' menyimpan arti: B untuk mesin RB, N untuk penggerak semua roda ATTESA, R untuk Skyline, dan 34 untuk generasi.",
      "Total 11.578 unit R34 GT-R diproduksi sebelum produksi berakhir pada Agustus 2002; setelah itu nama GT-R menjadi model tersendiri pada 2007.",
      "Versi V-Spec II Nür (2002) menjadi edisi penutup dengan mesin RB26DETT N1-spec dan komponen yang dikembangkan dari pengalaman Nürburgring.",
      "Di jalan raya Jepang, semua R34 dibatasi kecepatan 180 km/jam — batas yang membuat 280 PS terasa jauh lebih besar daripada yang bisa digunakan secara legal.",
    ],
    heroImage: photosOf("nissan-skyline-gtr-r34").hero.src,
    gallery: photosOf("nissan-skyline-gtr-r34").gallery,
    blueprintImages: blueprintSet(),
    blueprintShape: "boxy-coupe",
    relatedVehicles: ["nissan-skyline-gtr-r32", "toyota-supra-mk4", "nissan-skyline-gtr-hakosuka"],
    sources: [wiki("Nissan Skyline GT-R"), commonsPhotos],
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export const featuredVehicleSlug = "toyota-starlet-gt-turbo";
export const featuredCollectionSlugs = [
  "ferrari-f40",
  "nissan-skyline-gtr-r34",
  "porsche-911-carrera-rs-27",
  "mazda-rx7-fd3s",
  "mercedes-benz-300-sl",
  "bmw-m3-e30",
];

export function getAllVehicles(): Vehicle[] {
  return vehicles;
}

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug);
}

export function formatProduction(v: Pick<Vehicle, "productionStart" | "productionEnd">): string {
  return v.productionStart === v.productionEnd
    ? `${v.productionStart}`
    : `${v.productionStart}–${v.productionEnd}`;
}

export function getRelatedVehicles(v: Vehicle): Vehicle[] {
  const picked = v.relatedVehicles
    .map((slug) => getVehicleBySlug(slug))
    .filter((x): x is Vehicle => Boolean(x));
  if (picked.length > 0) return picked;
  return vehicles
    .filter((x) => x.slug !== v.slug && x.categories.some((c) => v.categories.includes(c)))
    .slice(0, 3);
}

export function getDecadeLabel(year: number): string {
  return `${Math.floor(year / 10) * 10}s`;
}
