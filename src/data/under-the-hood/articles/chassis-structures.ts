import type { KnowledgeArticle } from "../types";
import {
  analogy,
  application,
  diagram,
  formula,
  glossary,
  h,
  heroPhoto,
  image,
  keyTakeaways,
  note,
  p,
  ref,
  table,
  ul,
} from "../helpers";

export const chassisStructures: KnowledgeArticle = {
  id: "UTH-009",
  slug: "monocoque-body-on-frame-space-frame",
  title: "Monocoque, Body-on-Frame, Space Frame: Tiga Cara Mobil Menahan Beban",
  subtitle:
    "Bodi, rangka, dan panel bukan hal yang sama. Memahami siapa yang menanggung beban menjelaskan mengapa mobil balap ringan, truk tangguh, dan hatchback modern dibangun dengan cara berbeda.",
  excerpt:
    "Bedah tiga filosofi struktur kendaraan — dari rangka tangga yang terpisah dari bodi hingga space frame tabung dan bodi komposit — dengan contoh 300 SL dan Ferrari F40.",
  category: "materials-manufacturing",
  subcategory: "Struktur & Material",
  tags: ["Monocoque", "Unibody", "Body-on-Frame", "Space Frame", "Komposit", "Sasis"],
  searchTerms: [
    "monocoque",
    "unibody",
    "body on frame",
    "space frame",
    "tubular frame",
    "chassis",
    "ladder frame",
    "composite body",
    "Kevlar",
    "carbon fibre",
    "kerb weight",
    "structural stiffness",
    "specific stiffness",
    "Mercedes 300 SL",
    "Ferrari F40",
  ],
  difficulty: "Intermediate",
  contentType: "Engineering File",
  status: "published",
  featured: false,
  order: 9,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-24",
  hero: heroPhoto(
    "mercedes-benz-300-sl",
    "hero",
    "Mercedes-Benz 300 SL Coupé (W198) berwarna perak, tampak depan tiga perempat.",
    "Mercedes-Benz 300 SL Coupé (arsip PRV-001): di balik bodi aluminium terdapat rangka tabung (space frame) yang menahan beban utama.",
  ),
  intro: [
    "Ketika orang membicarakan \"sasis\" mobil, yang dimaksud bisa sangat berbeda. Pada truk pikap, sasis adalah rangka baja terpisah yang menopang bodi. Pada banyak hatchback modern, tidak ada rangka terpisah: panel bodi, lantai, dan balok penguat menyatu menjadi satu struktur. Pada mobil balap atau sports car ringan, tabung-tabung baja atau aluminium dapat membentuk kerangka yang menopang segalanya.",
    "Artikel ini membedakan tiga pendekatan — **body-on-frame**, **unibody/monocoque**, dan **space frame** — lalu menunjukkan bahwa ketiganya bukan kotak-kotak yang saling meniadakan. Ferrari F40, misalnya, menggabungkan **space frame baja** dengan **panel bodi komposit yang direkatkan**.",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Siapa yang menanggung beban?",
      content: [
        p(
          "Setiap mobil harus menahan banyak beban sekaligus: bobot komponen dan penumpang, reaksi dari jalan melalui suspensi, torsi dari mesin dan rem, serta gaya aerodinamika pada kecepatan tinggi. Pertanyaan pokok struktur kendaraan adalah **komponen mana yang membentuk jalur beban utama**.",
        ),
        p(
          "Laporan NHTSA tentang pengurangan massa kendaraan ringan membedakan konstruksi **body-on-frame**, di mana bodi dan rangka adalah dua struktur terpisah, dari **unibody**, di mana panel bodi dan elemen struktural menyatu menjadi satu kesatuan. Laporan itu mencatat bahwa unibody telah menjadi pendekatan yang lazim pada mobil penumpang ringan. [[ref:nhtsa-mass]]",
        ),
        ul(
          "**Body-on-frame:** rangka terpisah — umumnya dua rel memanjang yang dihubungkan palang melintang — menahan beban utama. Bodi dipasang di atasnya melalui mounting.",
          "**Unibody / monocoque:** bodi, lantai, dan balok penguat bekerja sebagai satu struktur berongga. Tidak ada rangka terpisah yang menopang bodi.",
          "**Space frame:** rangka tabung atau batang yang saling terhubung membentuk kerangka ruang. Panel bodi dapat berupa penutup tipis yang tidak menanggung beban utama.",
        ),
        note(
          "Istilah sering tertukar",
          "\"Monocoque\" secara harfiah berarti cangkang tunggal. Pada mobil penumpang, istilah yang lebih tepat sering kali **unibody** karena bodi masih diperkuat rangka internal seperti balok dan subframe. Dalam pemakaian umum, keduanya sering dianggap sama. Artikel ini memakai \"unibody/monocoque\" untuk keluarga pendekatan di mana bodi ikut menanggung beban.",
          "note",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Tiga jalur beban",
      content: [
        p(
          "Diagram berikut adalah irisan skematis, bukan gambar teknik. Perhatikan perbedaan warna: pada body-on-frame, rangka menahan beban dan bodi hanya menumpang; pada unibody, panel dan lantai membentuk struktur; pada space frame, tabung membentuk kerangka dan panel bodi hanyalah penutup.",
        ),
        diagram("chassis-structures"),
        h("Body-on-frame"),
        p(
          "Rangka tangga (ladder frame) menyerupai tangga: dua rel utama memanjang dari depan ke belakang, dihubungkan palang melintang. Bodi dipasang di atasnya dengan baut dan peredam. Karena rangka dan bodi dapat dipisahkan, pendekatan ini memudahkan perubahan bodi untuk kendaraan komersial, perbaikan bodi, dan adaptasi medan berat. Konsekuensinya, rangka baja yang kuat menambah bobot, dan titik sambungan bodi–rangka perlu dirancang agar tidak menjadi sumber bunyi atau kelenturan.",
        ),
        h("Unibody / monocoque"),
        p(
          "Pada unibody, panel bodi tidak sekadar kulit. Lantai, ambang pintu (rocker/sill), pilar, atap, dan balok di bawah kabin dirancang sebagai elemen struktur. Ketika bodi menanggung beban, panel-panel ini bekerja bersama membentuk kotak kaku yang menahan lentur dan puntir. Subframe dapat dipasang di depan atau belakang untuk menopang mesin dan suspensi, tetapi struktur utamanya tetap bodi.",
        ),
        p(
          "Pendekatan ini umumnya lebih ringan dan hemat ruang daripada rangka tangga terpisah untuk mobil penumpang, serta memberi titik pasang suspensi yang kaku. Namun bodi yang penyok atau berkarat pada area struktural dapat memengaruhi kekakuan, dan perbaikan setelah benturan memerlukan prosedur yang tepat.",
        ),
        h("Space frame"),
        p(
          "Space frame membentuk kerangka tiga dimensi dari batang-batang yang saling terhubung, biasanya dalam konfigurasi segitiga agar kaku. Beban mesin, suspensi, dan bodi disalurkan melalui titik-titik simpul rangka. Panel bodi luar dapat berupa lembaran tipis atau komposit yang fungsinya terutama aerodinamika, perlindungan cuaca, dan estetika — bukan penahan beban utama.",
        ),
        p(
          "Karena tabung dapat disusun mengikuti kebutuhan, space frame cocok untuk produksi rendah, mobil balap, dan kendaraan ringan. Tetapi banyaknya sambungan dan tenaga kerja membuatnya mahal untuk produksi massal.",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Kekakuan, massa, dan bentuk penampang",
      content: [
        p(
          "Struktur kendaraan harus kaku terhadap lentur dan puntir, tetapi juga ringan. Massa sebuah komponen terkait dengan volume dan densitas materialnya. Untuk perbandingan awal, insinyur melihat **rasio kekakuan terhadap densitas** dan **rasio kekuatan terhadap densitas**; namun bentuk penampang sering sama pentingnya dengan material.",
        ),
        formula({
          name: "Massa dari densitas dan volume",
          expression: "m = ρ · V",
          variables: [
            { symbol: "m", meaning: "massa komponen", unit: "kg" },
            { symbol: "ρ", meaning: "densitas material", unit: "kg/m³" },
            { symbol: "V", meaning: "volume material", unit: "m³" },
          ],
          note: "Mengganti baja dengan aluminium atau komposit dapat menurunkan massa untuk volume yang sama, tetapi modulus elastisitas dan kekuatan material juga berbeda sehingga dimensi komponen harus dirancang ulang.",
        }),
        formula({
          name: "Kekakuan spesifik (indikator material)",
          expression: "E_sp = E / ρ",
          variables: [
            { symbol: "E_sp", meaning: "kekakuan spesifik", unit: "m²/s²" },
            { symbol: "E", meaning: "modulus elastisitas material", unit: "Pa" },
            { symbol: "ρ", meaning: "densitas material", unit: "kg/m³" },
          ],
          note: "Ini hanya indikator pemilihan material. Kekakuan struktur aktual bergantung pada geometri penampang dan distribusi material terhadap sumbu netral — material yang ditempatkan lebih jauh dari sumbu netral memberi kontribusi lebih besar terhadap kekakuan lentur.",
        }),
        p(
          "Karena itu, struktur berongga seperti bodi unibody atau tabung space frame bisa sangat kaku tanpa menjadi padat. Material disebar ke kulit luar penampang, menjauh dari sumbu netral. Prinsip yang sama menjelaskan mengapa panel bodi tipis yang dibentuk dan disambung dengan tepat dapat menjadi bagian struktural, sedangkan panel datar tanpa penguat mudah melengkung.",
        ),
        note(
          "Kaku bukan berarti kuat",
          "Kekakuan adalah kemampuan menahan deformasi elastis; kekuatan adalah kemampuan menahan kerusakan permanen atau patah. Struktur kendaraan juga dirancang memiliki zona crumple yang sengaja berdeformasi untuk menyerap energi benturan. Karena itu \"lebih kaku\" tidak otomatis \"lebih aman\" untuk semua bagian.",
          "limitation",
        ),
      ],
    },
    {
      id: "penerapan",
      kicker: "04 / REAL-WORLD APPLICATION",
      heading: "Dua ekstrem di arsip PROVENANCE",
      content: [
        application({
          title: "Mercedes-Benz 300 SL (PRV-001) — space frame tabung baja",
          vehicleSlug: "mercedes-benz-300-sl",
          text: "300 SL Coupé memakai rangka tabung (space frame) ringan yang menopang mesin, transmisi, dan as. Profil rangka yang tinggi di sisi samping membuat ambang pintu terlalu tinggi untuk pintu biasa, sehingga solusinya adalah pintu yang terbuka ke atas — pintu gullwing yang menjadi ikon. [[ref:mb-300sl]]",
          points: [
            "Rangka tabung menanggung beban utama; bodi aluminium menutupnya.",
            "Pintu gullwing lahir dari konsekuensi geometri struktur, bukan sekadar pilihan gaya.",
          ],
        }),
        image(
          { vehicleSlug: "ferrari-f40", photo: "gallery", index: 0 },
          "Tampak belakang Ferrari F40 dengan sayap belakang besar.",
          "Ferrari F40: rangka space frame baja dengan bodi komposit yang direkatkan. Panel bodi komposit tidak mengubah fakta bahwa rangka baja tetap menjadi struktur utama.",
        ),
        application({
          title: "Ferrari F40 (PRV-008) — space frame baja + bodi komposit",
          vehicleSlug: "ferrari-f40",
          text: "Ferrari menjelaskan F40 sebagai mobil dengan **sasis space frame baja dan bodi komposit yang direkatkan**. F40 juga disebut sebagai mobil produksi seri pertama yang dibangun menggunakan panel bodi yang hampir seluruhnya terbuat dari komposit Kevlar dan karbon. Suspensinya double wishbone independen di keempat roda. [[ref:ferrari-f40]]",
          points: [
            "Bodi komposit bukan berarti monocoque komposit: beban utama tetap ditanggung space frame baja.",
            "Pendekatan hibrida memungkinkan bodi ringan dan berbentuk bebas di atas rangka yang sudah terbukti.",
          ],
        }),
        application({
          title: "Unibody di mobil penumpang modern",
          text: "Mayoritas mobil penumpang modern memakai unibody: bodi, lantai, dan balok penguat menyatu. Untuk pengemudi, keuntungannya adalah bobot lebih rendah, ruang kabin lebih efisien, dan kekakuan torsional yang baik untuk suspensi dan setir. Untuk body repair, konsekuensinya adalah area struktural harus dikenali dan diperbaiki dengan prosedur yang benar.",
        }),
        table({
          caption: "Perbandingan tiga pendekatan struktur",
          columns: ["Aspek", "Body-on-frame", "Unibody", "Space frame"],
          rows: [
            ["Penahan beban utama", "Rangka tangga terpisah", "Bodi, lantai, dan balok penguat", "Rangka tabung/batang"],
            ["Peran panel bodi", "Penutup dan estetika", "Ikut struktural", "Penutup/aerodinamika (umumnya)"],
            ["Kelebihan umum", "Kuat untuk beban berat, mudah dipisah", "Ringan, hemat ruang, kaku untuk mobil penumpang", "Ringan, fleksibel untuk produksi rendah"],
            ["Kompromi umum", "Bobot besar, pusat gravitasi tinggi", "Perbaikan struktural menuntut prosedur khusus", "Mahal untuk produksi massal, banyak sambungan"],
            ["Contoh di arsip", "—", "—", "Mercedes-Benz 300 SL; Ferrari F40 (dengan bodi komposit)"],
          ],
          note: "Tabel merangkum prinsip umum. Banyak kendaraan modern menggabungkan beberapa pendekatan, misalnya unibody dengan subframe terpisah. Tidak semua kendaraan arsip memiliki dokumentasi konstruksi bodi yang cukup untuk dimasukkan ke tabel ini.",
        }),
        note(
          "Contoh yang tidak diklaim",
          "Artikel ini tidak menyatakan bahwa Toyota Starlet GT Turbo, Datsun 240Z, atau kendaraan arsip lain memakai jenis struktur tertentu tanpa sumber yang secara eksplisit menyatakannya. Untuk kendaraan tersebut, konstruksi bodi ditulis \"Not verified\" sampai ada dokumentasi yang dapat dikutip.",
          "limitation",
        ),
      ],
    },
    {
      id: "analogi",
      kicker: "05 / THE ANALOGY",
      heading: "Meja, lemari, dan tenda",
      content: [
        analogy({
          title: "Analogi: meja, lemari rak, dan tenda dome",
          analogy:
            "Bayangkan tiga benda. Meja dengan daun meja terpisah di atas kaki-kaki kuat: daun meja hanya menumpang, kakinya yang menahan beban — mirip body-on-frame. Lemari rak yang panel samping, punggung, dan rak-raknya saling menguatkan: tidak ada rangka terpisah, seluruh kotak jadi kaku — mirip unibody. Tenda dome dengan rangka tabung dan kain penutup: kain melindungi dari cuaca, tetapi rangka tabung yang menahan bentuk — mirip space frame.",
          mapping:
            "Daun meja = bodi pada body-on-frame. Kaki meja = rangka tangga. Panel lemari = panel bodi dan lantai unibody. Rangka tenda = tabung space frame. Kain tenda = panel bodi komposit.",
          limit:
            "Perabot rumah tidak menahan beban dinamis dari jalan, tidak mengalami puntir saat menikung, dan tidak dirancang memiliki zona crumple. Analogi ini membantu membedakan siapa yang menanggung beban, tetapi tidak menjelaskan kekakuan torsional, getaran, atau perilaku benturan.",
        }),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Material, bobot, dan kompromi yang sering terlewat",
      content: [
        p(
          "**Bodi komposit bukan sinonim monocoque.** F40 adalah pengingat penting: panel bodi Kevlar/karbon direkatkan pada space frame baja. Komposit memberi kebebasan bentuk, bobot rendah, dan sifat material yang dapat diarahkan, tetapi rangka baja tetap menanggung beban utama. Sebaliknya, mobil balap modern dapat memakai monocoque karbon yang benar-benar menanggung beban tanpa rangka baja terpisah.",
        ),
        p(
          "**Bobot rendah tidak selalu berarti lebih ringan di semua titik.** Mengurangi massa bodi membantu akselerasi dan efisiensi, tetapi insinyur juga memindahkan massa ke bawah dan ke tengah untuk menurunkan momen inersia. Pada mobil balap, distribusi massa dan kekakuan struktural sama pentingnya dengan angka bobot total. Laporan NHTSA tentang pengurangan massa juga menekankan bahwa pengurangan massa harus mempertimbangkan keselamatan dan kinerja, bukan hanya angka di timbangan. [[ref:nhtsa-mass]]",
        ),
        p(
          "**Body-on-frame bukan teknologi yang lebih rendah.** Untuk truk, kendaraan off-road berat, dan kendaraan komersial, rangka terpisah memberi kemampuan menarik beban, ketahanan terhadap puntiran medan berat, dan kemudahan adaptasi bodi. Pada mobil penumpang, unibody menang dalam efisiensi ruang dan bobot. Pilihan struktur adalah kompromi terhadap tujuan kendaraan.",
        ),
        p(
          "**Space frame menuntut kualitas sambungan.** Kekakuan rangka sangat bergantung pada sambungan antar-tabung. Las yang baik, distribusi tegangan di simpul, dan perlindungan korosi menentukan apakah rangka tetap kaku dan aman bertahun-tahun. Karena itu mobil produksi massal jarang memakai space frame murni; biaya dan konsistensi produksi menjadi kendala.",
        ),
        glossary(
          {
            term: "Monocoque",
            definition: "Struktur di mana kulit atau cangkang luar menanggung beban utama; pada mobil sering dipakai bergantian dengan unibody.",
          },
          {
            term: "Unibody",
            definition: "Bodi dan rangka menyatu menjadi satu struktur; panel, lantai, dan balok penguat bersama-sama menahan beban.",
          },
          {
            term: "Body-on-frame",
            definition: "Konstruksi di mana bodi dan rangka tangga adalah dua struktur terpisah; rangka menahan beban utama.",
          },
          {
            term: "Space frame",
            definition: "Rangka tiga dimensi dari batang atau tabung yang saling terhubung, umumnya dalam konfigurasi segitiga, untuk menahan beban.",
          },
          {
            term: "Komposit",
            definition: "Material yang dibentuk dari dua atau lebih konstituen, misalnya serat karbon atau Kevlar dalam matriks polimer, untuk mendapatkan sifat gabungan.",
          },
          {
            term: "Zona crumple",
            definition: "Bagian struktur yang dirancang berdeformasi untuk menyerap energi benturan sebelum gaya mencapai kabin.",
          },
        ),
        note(
          "Data yang tidak tersedia",
          "Angka kekakuan torsional (Nm/derajat), bobot rangka, atau persentase komposit untuk kendaraan arsip tidak tersedia di sumber yang dikutip dan tidak dicantumkan di sini. Nilai tersebut harus merujuk pada pengujian atau dokumen pabrikan yang terverifikasi.",
          "limitation",
        ),
      ],
    },
    {
      id: "poin-kunci",
      kicker: "07 / KEY TAKEAWAYS",
      heading: "Yang perlu diingat",
      content: [
        keyTakeaways(
          "Struktur kendaraan dibedakan terutama oleh siapa yang menanggung beban utama: rangka terpisah, bodi yang menyatu, atau rangka tabung.",
          "Body-on-frame memisahkan bodi dan rangka tangga; unibody memakai panel, lantai, dan balok penguat sebagai satu struktur; space frame memakai rangka tabung.",
          "Kekakuan dan kekuatan adalah hal berbeda; material yang jauh dari sumbu netral dan sambungan yang baik menentukan kekakuan struktur.",
          "Mercedes-Benz 300 SL memakai space frame tabung baja; pintu gullwing lahir dari ambang pintu yang tinggi akibat struktur itu.",
          "Ferrari F40 memakai space frame baja dengan bodi komposit Kevlar/karbon yang direkatkan — space frame, bukan monocoque komposit.",
          "Pilihan struktur adalah kompromi antara bobot, ruang, biaya produksi, kemampuan membawa beban, dan kemudahan perbaikan.",
        ),
      ],
    },
  ],
  relatedArticles: ["downforce-dan-aerodinamika", "homologasi-balap-group-a", "siklus-empat-langkah-mesin-otto"],
  relatedVehicles: [
    { slug: "mercedes-benz-300-sl", reason: "Space frame tabung baja dan bodi aluminium; pintu gullwing sebagai konsekuensi struktur." },
    { slug: "ferrari-f40", reason: "Space frame baja dengan bodi komposit Kevlar/karbon yang direkatkan." },
  ],
  references: [
    ref("nhtsa-mass", {
      title: "Mass Reduction for Light-Duty Vehicles for Model Years 2017–2025",
      authorOrOrganization: "National Highway Traffic Safety Administration",
      publisher: "U.S. Department of Transportation",
      accessedAt: "2026-12-24",
      url: "https://static.nhtsa.gov/nhtsa/downloads/CAFE/2017-25_Final/811666.pdf",
      referenceType: "Technical Paper",
    }),
    ref("mb-300sl", {
      title: "Mercedes-Benz 300 SL Gullwing (W 198)",
      authorOrOrganization: "Mercedes-Benz Classic",
      publisher: "Mercedes-Benz",
      accessedAt: "2026-12-24",
      url: "https://web.archive.org/web/20220702090514/https://www.mercedes-benz.com/en/classic/history/mercedes-benz-300-sl-gullwing-w-198/",
      referenceType: "Official Documentation",
    }),
    ref("ferrari-f40", {
      title: "The Ferrari F40 revisited",
      authorOrOrganization: "Ferrari",
      publisher: "Ferrari S.p.A.",
      accessedAt: "2026-12-24",
      url: "https://www.ferrari.com/en-EN/magazine/articles/the-ferrari-f40-revisited",
      referenceType: "Official Documentation",
    }),
  ],
};
