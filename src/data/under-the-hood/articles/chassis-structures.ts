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
  interpretation,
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
    "stress",
    "strain",
    "Young's modulus",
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
  updatedAt: "2026-12-28",
  hero: heroPhoto(
    "mercedes-benz-300-sl",
    "hero",
    "Mercedes-Benz 300 SL Coupé (W198) berwarna perak, tampak depan tiga perempat.",
    "Mercedes-Benz 300 SL Coupé (arsip PRV-001): di balik bodinya terdapat rangka tabung (space frame) yang menahan beban utama.",
  ),
  intro: [
    "Ketika orang membicarakan **sasis** mobil, yang dimaksud bisa sangat berbeda. Laporan NHTSA tentang pengurangan massa kendaraan ringan membedakan konstruksi **body-on-frame** — bodi dan rangka sebagai dua struktur terpisah — dari **unibody** (atau *unitary construction*), di mana bodi diintegrasikan ke dalam satu kesatuan dengan sasis. Laporan itu menyebut unit body yang dilas sebagai teknologi konstruksi mobil yang dominan. [[ref:nhtsa-mass]]",
    "Artikel ini membedakan tiga pendekatan — **body-on-frame**, **unibody/monocoque**, dan **space frame** — lalu menunjukkan bahwa ketiganya bukan kotak-kotak yang saling meniadakan. Ferrari F40, misalnya, memakai **space frame baja** dengan **bodi komposit yang direkatkan**. [[ref:ferrari-f40]] Mercedes-Benz 300 SL memakai **tubular spaceframe** yang ringan namun sangat kuat di bawah bodinya. [[ref:mb-300sl]]",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Siapa yang menanggung beban?",
      content: [
        p(
          "Setiap mobil harus menahan banyak beban sekaligus: bobot komponen dan penumpang, reaksi dari jalan melalui suspensi, torsi dari mesin dan rem, serta gaya aerodinamika pada kecepatan tinggi. Pertanyaan pokok struktur kendaraan adalah **komponen mana yang membentuk jalur beban utama**. Laporan NHTSA tentang pengurangan massa menempatkan perbedaan body-on-frame dan unibody justru pada pertanyaan ini: apakah bodi terpisah dari rangka, atau apakah bodi dan sasis menyatu sebagai satu unit. [[ref:nhtsa-mass]]",
        ),
        p(
          "Laporan NHTSA mendefinisikan **monocoque** sebagai struktur logam di mana kulit (skin) menyerap seluruh atau sebagian besar tegangan yang bekerja pada bodi; **unibody** adalah teknik terkait di mana bodi diintegrasikan menjadi satu unit dengan sasis alih-alih memakai bodi dan rangka terpisah. [[ref:nhtsa-mass]]",
        ),
        ul(
          "**Body-on-frame:** bodi dan rangka adalah dua struktur terpisah; rangka menahan beban utama dan bodi dipasang di atasnya. [[ref:nhtsa-mass]]",
          "**Unibody / monocoque:** bodi, lantai, dan elemen struktural bekerja sebagai satu kesatuan; tidak ada rangka terpisah yang menopang bodi. [[ref:nhtsa-mass]]",
          "**Space frame:** rangka batang atau tabung yang saling terhubung membentuk kerangka ruang; contoh di arsip adalah Mercedes-Benz 300 SL dan Ferrari F40. [[ref:mb-300sl]] [[ref:ferrari-f40]]",
        ),
        note(
          "Istilah sering tertukar",
          "NHTSA membedakan *monocoque* — kulit yang menyerap sebagian besar tegangan — dari *unibody*, yaitu bodi yang menyatu dengan sasis. Pada pemakaian umum, keduanya sering dianggap sama. Artikel ini memakai \"unibody/monocoque\" untuk keluarga pendekatan di mana bodi ikut menanggung beban. [[ref:nhtsa-mass]]",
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
          "Diagram berikut adalah irisan skematis, bukan gambar teknik. Perhatikan perbedaan warna: pada body-on-frame, rangka menahan beban dan bodi menumpang di atasnya; pada unibody, panel dan lantai membentuk struktur; pada space frame, tabung membentuk kerangka dan panel bodi berfungsi sebagai penutup. [[ref:nhtsa-mass]] [[ref:ferrari-f40]]",
        ),
        diagram("chassis-structures"),
        h("Body-on-frame"),
        p(
          "Pada body-on-frame, bodi dan rangka dapat dipisahkan; NHTSA memakai pemisahan inilah sebagai pembeda dari unibody. [[ref:nhtsa-mass]] Rangka umumnya berupa dua rel memanjang yang dihubungkan palang melintang, dan bodi dipasang di atasnya. Karena keduanya terpisah, pendekatan ini memudahkan perubahan bodi untuk kendaraan komersial dan perbaikan bodi, dengan konsekuensi tambahan massa dan sambungan yang harus dirancang. Artikel ini tidak mengklaim angka bobot atau kekakuan spesifik untuk konstruksi body-on-frame tertentu.",
        ),
        h("Unibody / monocoque"),
        p(
          "Pada unibody, panel bodi tidak sekadar kulit. NHTSA menjelaskan bahwa pada unibody bodi menyatu dengan sasis sebagai satu unit, dan unit body yang dilas merupakan konstruksi mobil yang dominan saat ini. [[ref:nhtsa-mass]] Lantai, ambang pintu, pilar, atap, dan balok di bawah kabin bekerja bersama sebagai elemen struktur, sementara subframe dapat dipasang di depan atau belakang untuk menopang mesin dan suspensi.",
        ),
        p(
          "Karena kulit dan panel ikut menanggung tegangan, kondisi struktural bodi menjadi penting. NHTSA mendefinisikan monocoque justru dari kemampuan kulit menyerap tegangan; pada praktiknya, panel yang penyok atau berkarat di area struktural dapat memengaruhi kekakuan dan perbaikan setelah benturan memerlukan prosedur yang tepat. [[ref:nhtsa-mass]]",
        ),
        h("Space frame"),
        p(
          "Space frame membentuk kerangka tiga dimensi dari batang-batang yang saling terhubung. Beban mesin, suspensi, dan bodi disalurkan melalui titik-titik simpul rangka. Mercedes-Benz mendeskripsikan 300 SL memiliki *tubular spaceframe* yang ringan namun sangat kuat di bawah bodi, sementara Ferrari mendeskripsikan F40 memiliki sasis *steel spaceframe* dengan bodi komposit yang direkatkan. [[ref:mb-300sl]] [[ref:ferrari-f40]]",
        ),
        p(
          "Pada kedua contoh itu, panel bodi luar berperan sebagai penutup dan pembentuk aerodinamika, sementara beban utama disalurkan melalui rangka. Namun perlu dicatat, pada F40 bodi komposit direkatkan ke rangka sehingga hubungan panel–rangka bukan sekadar tempelan; Ferrari menyebutnya sebagai kombinasi sasis space frame baja dan bodi komposit yang direkatkan. [[ref:ferrari-f40]]",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Kekakuan, massa, dan bentuk penampang",
      content: [
        p(
          "Struktur kendaraan harus kaku terhadap lentur dan puntir, tetapi juga ringan. Massa sebuah komponen terkait dengan volume dan densitas materialnya; [[ref:ost-density]] sementara respons elastis material terhadap gaya dijelaskan oleh tegangan (*stress*), regangan (*strain*), dan modulus elastisitas. [[ref:ost-stress]]",
        ),
        formula({
          name: "Massa dari densitas dan volume",
          expression: "m = \\rho V",
          variables: [
            { symbol: "m", meaning: "massa komponen", unit: "kg" },
            { symbol: "\\rho", meaning: "densitas material", unit: "kg/m³" },
            { symbol: "V", meaning: "volume material", unit: "m³" },
          ],
          note: "Densitas adalah massa per satuan volume. [[ref:ost-density]] Mengganti baja dengan aluminium atau komposit dapat menurunkan massa untuk volume yang sama, tetapi modulus elastisitas dan kekuatan material juga berbeda sehingga dimensi komponen harus dirancang ulang. [[ref:ost-stress]]",
        }),
        formula({
          name: "Tegangan tarik",
          expression: "\\sigma = \\dfrac{F_{\\perp}}{A}",
          variables: [
            { symbol: "\\sigma", meaning: "tegangan tarik (stress)", unit: "Pa atau N/m²" },
            { symbol: "F_{\\perp}", meaning: "gaya yang bekerja tegak lurus terhadap luas penampang", unit: "N" },
            { symbol: "A", meaning: "luas penampang", unit: "m²" },
          ],
          note: "Tegangan didefinisikan sebagai gaya per satuan luas. [[ref:ost-stress]] Nilai tegangan saja belum cukup untuk menyatakan struktur aman; regangan dan modulus material juga menentukan.",
        }),
        formula({
          name: "Regangan",
          expression: "\\varepsilon = \\dfrac{\\Delta L}{L_0}",
          variables: [
            { symbol: "\\varepsilon", meaning: "regangan (strain)", unit: "tanpa satuan" },
            { symbol: "\\Delta L", meaning: "perubahan panjang", unit: "m" },
            { symbol: "L_0", meaning: "panjang awal", unit: "m" },
          ],
          note: "Regangan adalah perubahan panjang dibagi panjang awal; regangan bersifat tanpa satuan. [[ref:ost-stress]]",
        }),
        formula({
          name: "Modulus elastisitas (modulus Young)",
          expression: "E = \\dfrac{\\sigma}{\\varepsilon}",
          variables: [
            { symbol: "E", meaning: "modulus elastisitas atau modulus Young material", unit: "Pa" },
            { symbol: "\\sigma", meaning: "tegangan", unit: "Pa" },
            { symbol: "\\varepsilon", meaning: "regangan", unit: "tanpa satuan" },
          ],
          note: "Untuk tegangan tarik, kemiringan daerah elastis disebut modulus Young. [[ref:ost-stress]] Modulus Young merupakan sifat material, bukan sifat struktur secara keseluruhan.",
        }),
        formula({
          name: "Kekakuan spesifik (indikator material)",
          expression: "E_{\\text{sp}} = \\dfrac{E}{\\rho}",
          variables: [
            { symbol: "E_{\\text{sp}}", meaning: "kekakuan spesifik", unit: "m²/s²" },
            { symbol: "E", meaning: "modulus elastisitas material", unit: "Pa" },
            { symbol: "\\rho", meaning: "densitas material", unit: "kg/m³" },
          ],
          note: "Ini hanya indikator pemilihan material yang disusun dari modulus elastisitas dan densitas. [[ref:ost-stress]] [[ref:ost-density]] Kekakuan struktur aktual juga bergantung pada geometri penampang dan distribusi material.",
        }),
        p(
          "Karena itu, struktur berongga seperti bodi unibody atau tabung space frame dapat memakai material secara lebih efisien. NHTSA mencatat bahwa pada unit body, kulit dan panel bodi ikut menyerap tegangan, bukan sekadar menutupi rangka. [[ref:nhtsa-mass]] Prinsip yang sama menjelaskan mengapa panel bodi tipis yang dibentuk dan disambung dengan tepat dapat menjadi bagian struktural; namun bentuk penampang, sambungan, dan distribusi material tetap menentukan kekakuan akhir.",
        ),
        note(
          "Kaku bukan berarti kuat",
          "Kekakuan adalah kemampuan menahan deformasi elastis; kekuatan adalah kemampuan menahan kerusakan permanen atau patah. [[ref:ost-stress]] Struktur kendaraan juga dirancang memiliki zona crumple yang sengaja berdeformasi untuk menyerap energi benturan. NHTSA menegaskan bahwa bagian depan kendaraan dirancang remuk secara terkendali agar penumpang dapat melambat lebih aman, dan keruntuhan ruang penumpang justru harus dihindari. Karena itu \"lebih kaku\" tidak otomatis \"lebih aman\" untuk semua bagian. [[ref:nhtsa-fmvss208]]",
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
          title: "Mercedes-Benz 300 SL (PRV-001) — tubular space frame",
          vehicleSlug: "mercedes-benz-300-sl",
          text: "Mercedes-Benz mendeskripsikan 300 SL Coupé memiliki **tubular spaceframe** yang ringan namun sangat kuat di bawah bodi. Rangka itu relatif tinggi di bagian samping, sehingga bukaan samping dengan pintu konvensional tidak mungkin dibuat; solusinya adalah pintu yang terbuka ke atas — pintu gullwing yang menjadi ikon. [[ref:mb-300sl]]",
          points: [
            "Rangka tabung menanggung beban utama; bodi menutupinya. [[ref:mb-300sl]]",
            "Pintu gullwing lahir dari konsekuensi geometri struktur, bukan sekadar pilihan gaya. [[ref:mb-300sl]]",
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
          text: "Ferrari mendeskripsikan F40 sebagai mobil dengan **sasis space frame baja dan bodi komposit yang direkatkan**. Ferrari juga menyebut F40 sebagai mobil produksi seri pertama yang dibangun menggunakan panel bodi yang hampir seluruhnya terbuat dari komposit Kevlar dan karbon. Suspensinya double wishbone independen di keempat roda. [[ref:ferrari-f40]]",
          points: [
            "Bodi komposit bukan berarti monocoque komposit: beban utama tetap ditanggung space frame baja. [[ref:ferrari-f40]]",
            "F40 menggabungkan space frame baja dengan panel bodi komposit yang direkatkan — pendekatan hibrida, bukan salah satu kategori murni. [[ref:ferrari-f40]]",
          ],
        }),
        application({
          title: "Unibody di mobil penumpang modern",
          text: "NHTSA menyebut unit body yang dilas sebagai teknologi konstruksi mobil yang dominan saat ini, di mana bodi diintegrasikan menjadi satu unit dengan sasis. [[ref:nhtsa-mass]] Karena kulit dan panel ikut menanggung tegangan, area struktural perlu dikenali dan diperbaiki dengan prosedur yang benar; artikel ini tidak merinci prosedur perbaikan tersebut.",
        }),
        table({
          caption: "Perbandingan konseptual tiga pendekatan struktur",
          columns: ["Aspek", "Body-on-frame", "Unibody", "Space frame"],
          rows: [
            ["Penahan beban utama", "Rangka terpisah; bodi menumpang", "Bodi, lantai, dan elemen struktural menyatu", "Rangka batang/tabung"],
            ["Peran panel bodi", "Penutup", "Ikut menyerap tegangan", "Penutup/aerodinamika; pada F40 direkatkan ke rangka"],
            ["Kelebihan umum", "Bodi dan rangka dapat dipisah", "Konstruksi dominan untuk mobil penumpang modern", "Ringan untuk produksi terbatas; contoh 300 SL dan F40"],
            ["Kompromi umum", "Ada struktur terpisah yang harus dirancang", "Kulit dan panel ikut struktural sehingga kondisinya penting", "Banyak sambungan dan tenaga kerja"],
            ["Contoh di arsip", "—", "—", "Mercedes-Benz 300 SL; Ferrari F40 (dengan bodi komposit)"],
          ],
          note: "Tabel merangkum prinsip umum berdasarkan definisi NHTSA tentang body-on-frame dan unibody, [[ref:nhtsa-mass]] serta deskripsi Ferrari tentang F40 [[ref:ferrari-f40]] dan Mercedes-Benz tentang 300 SL. [[ref:mb-300sl]] Banyak kendaraan modern menggabungkan beberapa pendekatan, dan tidak semua kendaraan arsip memiliki dokumentasi konstruksi bodi yang cukup untuk dimasukkan ke tabel ini.",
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
            "Daun meja = bodi pada body-on-frame. Kaki meja = rangka. Panel lemari = panel bodi dan lantai unibody. Rangka tenda = tabung space frame. Kain tenda = panel bodi komposit.",
          limit:
            "Perabot rumah tidak menahan beban dinamis dari jalan, tidak mengalami puntir saat menikung, dan tidak dirancang memiliki zona crumple. Analogi ini membantu membedakan siapa yang menanggung beban, tetapi tidak menjelaskan kekakuan torsional, getaran, atau perilaku benturan. [[ref:nhtsa-fmvss208]]",
        }),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Material, bobot, dan kompromi yang sering terlewat",
      content: [
        p(
          "**Bodi komposit bukan sinonim monocoque.** F40 adalah pengingat penting: Ferrari menyebut F40 memakai sasis space frame baja dengan bodi komposit yang direkatkan, dan panel bodi Kevlar/karbon tersebut tidak mengubah fakta bahwa rangka baja tetap menjadi struktur utama. [[ref:ferrari-f40]] Komposit memberi kebebasan bentuk dan bobot rendah, sementara space frame menanggung beban utama.",
        ),
        p(
          "**Bobot rendah punya konsekuensi keselamatan.** Laporan NHTSA tentang pengurangan massa kendaraan ringan membahas pengurangan massa sebagai upaya peningkatan efisiensi bahan bakar, tetapi menekankan bahwa keputusan material dan struktur harus mempertimbangkan keselamatan dan kinerja, bukan hanya angka di timbangan. [[ref:nhtsa-mass]]",
        ),
        interpretation(
          "Penilaian editorial: tidak ada hierarki mutlak antarkonstruksi",
          "Menurut penilaian redaksi, body-on-frame, unibody, dan space frame sebaiknya tidak dibaca sebagai tangga kemajuan yang satu lebih tinggi dari yang lain. Masing-masing adalah kompromi terhadap tujuan kendaraan: fokus pada kesederhanaan produksi, efisiensi ruang, kemudahan perakitan, atau bobot. Penilaian ini adalah interpretasi editorial atas prinsip yang dikutip dari NHTSA, Ferrari, dan Mercedes-Benz, bukan klaim bahwa semua konstruksi setara untuk setiap penggunaan.",
        ),
        glossary(
          {
            term: "Monocoque",
            definition: "Struktur di mana kulit menyerap seluruh atau sebagian besar tegangan yang bekerja pada bodi. [[ref:nhtsa-mass]]",
          },
          {
            term: "Unibody",
            definition: "Konstruksi di mana bodi diintegrasikan menjadi satu unit dengan sasis, bukan bodi dan rangka terpisah. [[ref:nhtsa-mass]]",
          },
          {
            term: "Body-on-frame",
            definition: "Konstruksi di mana bodi dan rangka adalah dua struktur terpisah. [[ref:nhtsa-mass]]",
          },
          {
            term: "Space frame",
            definition: "Rangka ruang dari batang atau tabung yang saling terhubung; contoh di arsip adalah Mercedes-Benz 300 SL dan Ferrari F40. [[ref:mb-300sl]] [[ref:ferrari-f40]]",
          },
          {
            term: "Komposit",
            definition: "Material yang dibentuk dari dua atau lebih konstituen; Ferrari menyebut panel bodi F40 terbuat dari komposit Kevlar dan karbon. [[ref:ferrari-f40]]",
          },
          {
            term: "Zona crumple",
            definition: "Bagian depan kendaraan yang dirancang remuk secara terkendali untuk menyerap energi benturan dan memberi waktu perlambatan yang lebih aman bagi penumpang. [[ref:nhtsa-fmvss208]]",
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
          "Struktur kendaraan dibedakan terutama oleh siapa yang menanggung beban utama: rangka terpisah, bodi yang menyatu, atau rangka tabung. [[ref:nhtsa-mass]] [[ref:mb-300sl]]",
          "Body-on-frame memisahkan bodi dan rangka; unibody mengintegrasikan bodi dan sasis menjadi satu unit; space frame memakai rangka batang/tabung. [[ref:nhtsa-mass]] [[ref:ferrari-f40]]",
          "Tegangan adalah gaya per satuan luas dan regangan adalah perubahan panjang dibagi panjang awal; modulus Young menghubungkan keduanya pada daerah elastis. [[ref:ost-stress]]",
          "Kekakuan dan kekuatan adalah hal berbeda; zona crumple sengaja dirancang berdeformasi untuk menyerap energi benturan. [[ref:ost-stress]] [[ref:nhtsa-fmvss208]]",
          "Mercedes-Benz 300 SL memakai tubular spaceframe yang ringan dan kuat; pintu gullwing lahir dari ambang pintu yang tinggi akibat struktur itu. [[ref:mb-300sl]]",
          "Ferrari F40 memakai space frame baja dengan bodi komposit Kevlar/karbon yang direkatkan — space frame, bukan monocoque komposit. [[ref:ferrari-f40]]",
          "Pilihan struktur adalah kompromi antara bobot, ruang, biaya produksi, kemampuan membawa beban, dan kemudahan perbaikan.",
        ),
      ],
    },
  ],
  relatedArticles: ["downforce-dan-aerodinamika", "homologasi-balap-group-a", "siklus-empat-langkah-mesin-otto"],
  relatedVehicles: [
    { slug: "mercedes-benz-300-sl", reason: "Tubular spaceframe yang ringan dan kuat; pintu gullwing sebagai konsekuensi struktur." },
    { slug: "ferrari-f40", reason: "Space frame baja dengan bodi komposit Kevlar/karbon yang direkatkan." },
  ],
  references: [
    ref("nhtsa-mass", {
      title: "Mass Reduction for Light-Duty Vehicles for Model Years 2017–2025 — Final Report (DOT HS 811 666)",
      authorOrOrganization: "National Highway Traffic Safety Administration",
      publisher: "U.S. Department of Transportation",
      publicationDate: "2012-08",
      accessedAt: "2026-12-28",
      url: "https://static.nhtsa.gov/nhtsa/downloads/CAFE/2017-25_Final/811666.pdf",
      referenceType: "Technical Paper",
    }),
    ref("nhtsa-fmvss208", {
      title: "Review of Potential Test Procedures for FMVSS No. 208",
      authorOrOrganization: "William T. Hollowell; Hampton C. Gabler; Sheldon L. Stucki; Stephen Summers; James R. Hackney",
      publisher: "National Highway Traffic Safety Administration, Office of Vehicle Safety Research",
      publicationDate: "1998-09",
      accessedAt: "2026-12-28",
      url: "https://www.nhtsa.gov/sites/nhtsa.gov/files/nprm_208.pdf",
      referenceType: "Technical Paper",
    }),
    ref("mb-300sl", {
      title: "Super-Wings: Mercedes-Benz 300 SL Coupé",
      authorOrOrganization: "Mercedes-Benz Group AG",
      publisher: "Mercedes-Benz Media",
      publicationDate: "2024-01-30",
      accessedAt: "2026-12-28",
      url: "https://media.mercedes-benz.com/en/article/35d4b3c7-87e9-4c0a-a536-7c4964268f72",
      referenceType: "Official Documentation",
    }),
    ref("ferrari-f40", {
      title: "The F40 at 30",
      authorOrOrganization: "Ferrari",
      publisher: "Ferrari S.p.A.",
      accessedAt: "2026-12-28",
      url: "https://www.ferrari.com/en-EN/magazine/articles/the-ferrari-f40-revisited",
      referenceType: "Official Documentation",
    }),
    ref("ost-stress", {
      title: "University Physics Volume 1 — 12.3 Stress, Strain, and Elastic Modulus",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-28",
      url: "https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus",
      referenceType: "Book",
    }),
    ref("ost-density", {
      title: "University Physics Volume 1 — 14.1 Fluids, Density, and Pressure",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-28",
      url: "https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure",
      referenceType: "Book",
    }),
  ],
};
