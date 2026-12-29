import type { KnowledgeArticle } from "../types";
import {
  analogy,
  application,
  diagram,
  glossary,
  h,
  heroPhoto,
  interpretation,
  keyTakeaways,
  note,
  p,
  ref,
  table,
  ul,
} from "../helpers";

export const whatIsJdm: KnowledgeArticle = {
  id: "UTH-008",
  slug: "apa-itu-jdm",
  title: "Apa Itu JDM? Membaca Era Keemasan Otomotif Jepang",
  subtitle:
    "Bukan sekadar stiker dan sokbreker aftermarket: JDM adalah pasar domestik Jepang, kebijakan tenaga 280 PS, dan budaya yang membentuk cara dunia melihat mobil Jepang.",
  excerpt:
    "Menelusuri definisi JDM dari pameran Toyota Automobile Museum, latar belakang batas sukarela 280 PS, aturan kei, dan kendaraan arsip yang mewakili era Rad.",
  category: "automotive-culture",
  subcategory: "Era Keemasan Jepang",
  tags: ["JDM", "Budaya Otomotif", "Japan Domestic Market", "280 PS", "Kei Car", "Era Rad"],
  searchTerms: [
    "JDM",
    "Japanese Domestic Market",
    "Japan Domestic Market",
    "JAMA",
    "280 PS",
    "276 hp",
    "kei car",
    "Rad era",
    "Toyota Automobile Museum",
    "Right-hand drive",
    "Japanese classics",
  ],
  difficulty: "Beginner",
  contentType: "Culture Note",
  status: "published",
  featured: false,
  order: 8,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-28",
  hero: heroPhoto(
    "toyota-supra-mk4",
    "hero",
    "Toyota Supra MK4 tampak depan tiga perempat.",
    "Toyota Supra MK4 (arsip PRV-011): salah satu ikon performa Jepang era 1990-an dengan mesin 2JZ-GTE twin-turbo.",
  ),
  intro: [
    "Kata **JDM** sekarang mudah ditemukan di stiker, judul video, dan obrolan komunitas. Namun singkatan itu sering dipakai longgar. Toyota Automobile Museum mencatat bahwa JDM adalah singkatan dari **Japan Domestic Market** — pasar domestik Jepang. [[ref:toyota-museum]]",
    "Dari definisi itu berkembang cerita yang lebih luas: mobil Jepang era 1980-an dan 1990-an yang ringan, cerdas, dan penuh kepribadian; kebijakan pembatasan tenaga yang diiklankan; serta gelombang budaya yang membuat nama seperti Skyline GT-R, Supra, dan RX-7 dikenal di seluruh dunia. [[ref:toyota-museum]]",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Apa yang dimaksud JDM — dan apa yang bukan",
      content: [
        p(
          "Toyota Automobile Museum menggelar pameran **“What’s JDM? – The Timeless Allure of Japan’s Rad Era Cars”** pada 3 Oktober 2025 hingga 5 April 2026. Pameran itu menyoroti mobil-mobil Jepang dari era Rad, dengan contoh seperti Toyota Sprinter Trueno 1986, Nissan Skyline GT-R 1989, dan Mazda efini RX-7 1991. [[ref:toyota-museum]]",
        ),
        p(
          "Museum tersebut menjelaskan bahwa bagi penggemar di luar Jepang, JDM juga merujuk pada budaya mengkustomisasi model ekspor agar menyerupai spesifikasi JDM atau mengimpor mobil langsung dari Jepang. Ini menunjukkan bahwa versi untuk pasar Jepang dan versi ekspor adalah dua hal yang tidak selalu sama; menyebut semua mobil Jepang sebagai “JDM” berarti mengaburkan perbedaan itu. [[ref:toyota-museum]]",
        ),
        ul(
          "**JDM sebagai pasar:** kendaraan atau suku cadang yang ditujukan untuk pasar Jepang. [[ref:toyota-museum]]",
          "**JDM sebagai spesifikasi:** versi model untuk pasar domestik Jepang, yang oleh penggemar luar Jepang dibedakan dari model ekspor. [[ref:toyota-museum]]",
          "**JDM sebagai budaya:** minat global terhadap mobil Jepang era Rad, termasuk kebiasaan mengkustomisasi atau mengimpor mobil dari Jepang. [[ref:toyota-museum]]",
        ),
        note(
          "Bukan sinonim “mobil Jepang”",
          "Mobil Jepang yang dijual di Eropa atau Amerika adalah mobil Jepang, tetapi belum tentu JDM. Sebaliknya, istilah JDM di komunitas luar Jepang sering dipakai lebih longgar untuk gaya atau budaya. Sebutkan konteksnya agar tidak rancu. [[ref:toyota-museum]]",
          "important",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Ekosistem yang membentuk era Rad",
      content: [
        p(
          "Toyota Automobile Museum menggambarkan era Rad sebagai periode 1980-an dan 1990-an ketika produsen Jepang menantang diri memasukkan teknologi kelas dunia ke mobil mereka, mengomersialkan inovasi seperti kontrol elektronik dan mesin berperforma tinggi. [[ref:toyota-museum]] Artikel ini menyoroti tiga titik yang sering dikaitkan dengan periode itu: batas tenaga, kategori kei, dan panggung balap.",
        ),
        diagram("jdm-timeline"),
        h("Batas sukarela 280 PS"),
        p(
          "Response.jp memberitakan bahwa pembatasan sukarela pada tenaga yang **diiklankan** untuk mobil penumpang Jepang berlaku mulai 1990 dan dicabut pada 2004. Angkanya sekitar 280 PS, setara sekitar 276 hp mekanis atau 206 kW dengan faktor konversi NIST. [[ref:response-280]] [[ref:nist-hp]]",
        ),
        p(
          "Penting memahami kata “diiklankan”. Angka 280 PS menjadi batas atas yang dipublikasikan, bukan berarti setiap mobil performa Jepang menghasilkan angka yang sama persis. Perbedaan torsi, kurva tenaga, bobot, dan sasis tetap membuat karakter tiap mobil berbeda.",
        ),
        h("Kategori kei"),
        p(
          "Jepang juga memiliki kelas kendaraan kecil bernama **kei car**. Menurut Japan Kei Car Inspection Association, batas kei saat ini adalah kapasitas mesin maksimum 660 cc dan ukuran maksimum panjang 3,4 m, lebar 1,48 m, serta tinggi 2,0 m; aturan yang berlaku sekarang mulai diterapkan pada 1998. [[ref:kei-assoc]] Kei bukan sinonim JDM, tetapi merupakan contoh khas bagaimana regulasi pasar domestik Jepang membentuk desain kendaraan.",
        ),
        h("Balap sebagai pembentuk reputasi"),
        p(
          "Mazda 787B menjadi mobil Jepang pertama yang memenangkan Le Mans secara keseluruhan pada 1991, dengan sasis 787B-002 menempuh 362 lap. [[ref:mazda-787b]] Prestasi ini menjadi salah satu bukti publik atas klaim kompetensi teknik Jepang pada periode tersebut.",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Mengapa batas 280 PS tidak membuat semua mobil sama",
      content: [
        p(
          "Jika tenaga puncak semua mobil dibatasi sekitar 280 PS, apa yang membedakan mereka? Jawabannya ada pada **kurva tenaga**, **torsi**, **bobot**, **transmisi**, dan **aerodinamika**. Dua mobil dengan tenaga puncak sama dapat memiliki karakter sangat berbeda bila satu menghasilkan torsi besar pada 3.600 rpm dan yang lain baru mencapai puncak di atas 6.000 rpm. [[ref:toyota-museum]]",
        ),
        p(
          "Dari hubungan [[tex:P = \\tau\\omega]], tenaga puncak 280 PS pada putaran tertentu menyiratkan torsi tertentu pada putaran itu. [[ref:ost-rotpower]] Namun tenaga puncak hanya satu titik. Bagian kurva yang penting untuk berkendara sehari-hari adalah seberapa lebar rentang putaran di mana mesin menghasilkan tenaga dan torsi yang cukup. Inilah sebabnya era 280 PS tetap melahirkan mobil dengan kepribadian beragam: ada yang mengandalkan torsi rendah dari mesin turbo, ada yang mengandalkan putaran tinggi mesin naturally aspirated.",
        ),
        table({
          caption: "Contoh spesifikasi arsip di sekitar era 280 PS",
          columns: ["Kendaraan", "Mesin", "Tenaga", "Torsi", "Penggerak"],
          rows: [
            ["Nissan Skyline GT-R R32", "2.568 cc twin-turbo inline-6", "280 PS @ 6.800 rpm", "353 Nm @ 4.400 rpm", "AWD"],
            ["Nissan Skyline GT-R R34", "2.568 cc twin-turbo inline-6", "280 PS @ 6.800 rpm", "392 Nm @ 4.400 rpm", "AWD"],
            ["Mazda RX-7 FD3S", "1.308 cc twin-rotor twin-turbo", "280 PS @ 6.500 rpm", "314 Nm @ 5.000 rpm", "RWD"],
            ["Toyota Supra MK4 (JDM)", "2.997 cc twin-turbo inline-6", "280 PS @ 5.600 rpm", "431 Nm @ 3.600 rpm", "RWD"],
          ],
          note: "Angka mengikuti lembar arsip PROVENANCE masing-masing kendaraan. Perhatikan bahwa tenaga puncak sama, tetapi torsi dan putaran puncaknya berbeda.",
        }),
      ],
    },
    {
      id: "penerapan",
      kicker: "04 / REAL-WORLD APPLICATION",
      heading: "Wajah era Rad di arsip PROVENANCE",
      content: [
        p(
          "Arsip PROVENANCE tidak memuat semua mobil Jepang, tetapi koleksinya memberikan beberapa titik masuk untuk memahami lanskap era Rad.",
        ),
        application({
          title: "Nissan Skyline GT-R Hakosuka (PRV-004) — akar sebelum era 280 PS",
          vehicleSlug: "nissan-skyline-gtr-hakosuka",
          text: "Skyline 2000GT-R generasi awal membangun reputasi Skyline sebagai mobil performa Jepang. Mesin S20 1.998 cc naturally aspirated menghasilkan 160 PS @ 7.000 rpm dan 176 Nm @ 5.600 rpm pada lembar arsip; bobotnya 1.100 kg. Ia menunjukkan bahwa sebelum turbo dan batas 280 PS mendominasi, mesin putaran tinggi sudah menjadi bahasa performa Jepang.",
        }),
        application({
          title: "Nissan Skyline GT-R R32 dan R34 (PRV-009, PRV-012) — ikon AWD",
          vehicleSlug: "nissan-skyline-gtr-r32",
          text: "R32 membawa AWD ATTESA E-TS dan mesin RB26DETT 2.568 cc twin-turbo. R34 melanjutkan dengan ATTESA E-TS Pro dan torsi arsip 392 Nm @ 4.400 rpm. Keduanya menjadi pusat budaya JDM karena kombinasi performa, teknologi, dan identitas visual yang kuat.",
          points: [
            "R32: 280 PS @ 6.800 rpm, 353 Nm @ 4.400 rpm, bobot 1.430 kg.",
            "R34: 280 PS @ 6.800 rpm, 392 Nm @ 4.400 rpm, bobot 1.560 kg.",
          ],
        }),
        application({
          title: "Toyota Supra MK4, Mazda RX-7, Toyota Starlet GT Turbo",
          vehicleSlug: "toyota-supra-mk4",
          text: "Supra MK4 dengan 2JZ-GTE dan RX-7 FD3S dengan 13B-REW menunjukkan dua pendekatan berbeda menuju performa tinggi: inline-six twin-turbo dan rotary twin-turbo. Starlet GT Turbo mewakili sisi lain budaya Jepang: hot hatch kecil dan ringan yang tidak membutuhkan tenaga raksasa untuk menyenangkan.",
        }),
        interpretation(
          "Penilaian editorial: mengapa mobil-mobil ini menjadi ikon budaya",
          "Menurut penilaian redaksi, daya tarik ikon era Rad tidak hanya berasal dari angka tenaga. Kombinasi teknologi yang tidak lazim, proporsi bodi yang khas, dan cerita kompetisi memberi bahan bakar bagi budaya penggemar di luar Jepang. Pernyataan ini adalah interpretasi editorial atas konteks pameran Toyota Automobile Museum, bukan klaim bahwa semua penggemar menilai mobil dengan ukuran yang sama.",
        ),
        table({
          caption: "Peta singkat koleksi Jepang di arsip",
          columns: ["Kendaraan", "Tahun arsip", "Ciri khas"],
          rows: [
            ["Nissan Skyline 2000GT-R (Hakosuka)", "1970-an", "Inline-6 S20 naturally aspirated, RWD, ringan"],
            ["Toyota Starlet GT Turbo", "1990–1995", "Hot hatch 1.3 liter turbo, FWD, 830 kg"],
            ["Nissan Skyline GT-R R32", "1989–1994", "RB26DETT twin-turbo, AWD ATTESA E-TS"],
            ["Mazda RX-7 FD3S", "1991–2002", "Rotary 13B-REW twin-turbo sequential, RWD"],
            ["Toyota Supra MK4", "1993–2002", "2JZ-GTE twin-turbo sequential, RWD"],
            ["Nissan Skyline GT-R R34", "1999–2002", "RB26DETT twin-turbo, AWD ATTESA E-TS Pro"],
          ],
          note: "Tahun mengikuti rentang produksi yang dicatat lembar arsip; tidak semua unit adalah spesifikasi JDM.",
        }),
      ],
    },
    {
      id: "analogi",
      kicker: "05 / THE ANALOGY",
      heading: "Menu restoran lokal vs menu ekspor",
      content: [
        analogy({
          title: "Analogi: menu restoran di kota asal dan cabang luar negeri",
          analogy:
            "Sebuah restoran punya menu di kota asalnya: porsi, bumbu, dan bahan tertentu yang disukai pelanggan lokal. Ketika membuka cabang di luar negeri, menunya disesuaikan dengan selera dan aturan setempat. “Menu asli” tidak otomatis lebih enak, hanya berbeda konteks.",
          mapping:
            "Restoran = produsen mobil Jepang. Menu kota asal = spesifikasi JDM. Menu cabang luar negeri = versi ekspor. Aturan dapur setempat = regulasi dan preferensi pasar.",
          limit:
            "Mobil melibatkan regulasi keselamatan, emisi, dan biaya pengembangan yang jauh lebih rumit daripada resep masakan. Analogi ini tidak menjelaskan mengapa dua versi bisa memakai mesin atau transmisi yang sama sekali berbeda.",
        }),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Mengapa JDM tetap relevan — dan di mana mitosnya",
      content: [
        interpretation(
          "Penilaian editorial: daya tarik dan mitos JDM",
          "Menurut penilaian redaksi, daya tarik JDM terletak pada kombinasi teknologi, keterbatasan regulasi, dan konteks budaya yang dijelaskan Toyota Automobile Museum. Namun ada mitos yang perlu dihindari: anggapan bahwa semua mobil Jepang adalah JDM, bahwa semua mobil JDM memiliki 280 PS persis, atau bahwa label JDM otomatis membuat mobil langka, cepat, atau lebih baik. Banyak versi JDM adalah mobil ekonomi biasa; nilai budayanya datang dari konteks, bukan hanya dari performa. Ini adalah interpretasi editorial, bukan klaim statistik tentang seluruh pasar.",
        ),
        glossary(
          {
            term: "JDM (Japan Domestic Market)",
            definition: "Pasar domestik Jepang; juga dipakai untuk kendaraan atau suku cadang yang ditujukan bagi pasar tersebut. [[ref:toyota-museum]]",
          },
          {
            term: "Era Rad",
            definition: "Sebutan yang dipakai Toyota Automobile Museum untuk gelombang mobil Jepang yang menjadi ikon budaya pada 1980–1990-an. [[ref:toyota-museum]]",
          },
          {
            term: "Batas sukarela 280 PS",
            definition: "Pembatasan tenaga yang diiklankan oleh industri Jepang sekitar 280 PS, berlaku 1990 hingga dicabut pada 2004. [[ref:response-280]]",
          },
          {
            term: "Kei car",
            definition: "Kategori kendaraan kecil Jepang dengan batas kapasitas 660 cc dan dimensi maksimum 3,4 × 1,48 × 2,0 m. [[ref:kei-assoc]]",
          },
          {
            term: "Spesifikasi ekspor",
            definition: "Versi kendaraan yang disesuaikan untuk pasar di luar Jepang; dapat berbeda dari versi JDM. [[ref:toyota-museum]]",
          },
        ),
        note(
          "Sumber dan batas cakupan",
          "Definisi JDM, contoh model pameran, latar belakang 280 PS, dan aturan kei merujuk pada sumber yang tercantum. Klaim tentang popularitas global atau dampak budaya populer tidak diukur di artikel ini dan karenanya tidak dibuat.",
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
          "JDM berarti Japan Domestic Market: kendaraan atau suku cadang untuk pasar Jepang, bukan sinonim semua mobil Jepang. [[ref:toyota-museum]]",
          "Toyota Automobile Museum memakai istilah era Rad untuk gelombang mobil Jepang ikonik yang dipamerkan dalam “What’s JDM?” (2025–2026). [[ref:toyota-museum]]",
          "Pembatasan sukarela sekitar 280 PS berlaku 1990–2004 dan hanya membatasi tenaga yang diiklankan. [[ref:response-280]]",
          "Kategori kei membatasi kapasitas 660 cc dan dimensi 3,4 × 1,48 × 2,0 m sejak aturan saat ini berlaku pada 1998. [[ref:kei-assoc]]",
          "Dengan tenaga puncak yang sama, karakter mobil tetap berbeda karena torsi, kurva tenaga, bobot, gir, dan penggerak. [[ref:ost-rotpower]]",
          "Melekatkan label JDM tidak otomatis membuat mobil langka, cepat, atau lebih baik.",
        ),
      ],
    },
  ],
  relatedArticles: ["mesin-rotary-wankel", "homologasi-balap-group-a", "turbocharger-vs-supercharger"],
  relatedVehicles: [
    { slug: "nissan-skyline-gtr-hakosuka", reason: "Akar Skyline GT-R sebelum era turbo dan batas 280 PS." },
    { slug: "nissan-skyline-gtr-r32", reason: "Ikon JDM dengan RB26DETT twin-turbo dan AWD ATTESA E-TS." },
    { slug: "nissan-skyline-gtr-r34", reason: "Puncak garis Skyline GT-R yang populer secara global." },
    { slug: "toyota-supra-mk4", reason: "2JZ-GTE twin-turbo dan budaya tuning yang melekat padanya." },
    { slug: "mazda-rx7-fd3s", reason: "Rotary twin-turbo yang menjadi salah satu wajah era 1990-an." },
    { slug: "toyota-starlet-gt-turbo", reason: "Hot hatch ringan yang menunjukkan sisi lain performa Jepang." },
  ],
  references: [
    ref("toyota-museum", {
      title: "What’s JDM? – The Timeless Allure of Japan’s Rad Era Cars",
      authorOrOrganization: "Toyota Automobile Museum",
      publisher: "Toyota Automobile Museum",
      publicationDate: "2025-10-03",
      accessedAt: "2026-12-28",
      url: "https://toyota-automobile-museum.jp/en/event/detail/9162.html",
      referenceType: "Institutional Source",
    }),
    ref("response-280", {
      title: "280馬力規制ついに撤廃…“行政指導”の裏事情を探る — Response",
      authorOrOrganization: "Response.jp",
      publisher: "Response",
      publicationDate: "2004-08-06",
      accessedAt: "2026-12-28",
      url: "https://response.jp/article/2004/08/06/62774.html",
      referenceType: "Other",
    }),
    ref("kei-assoc", {
      title: "What is a Kei car?",
      authorOrOrganization: "Japan Kei Car Inspection Association",
      publisher: "Kei Kensyo",
      accessedAt: "2026-12-28",
      url: "https://www.keikenkyo.or.jp/information/knowledge/what.html",
      referenceType: "Institutional Source",
    }),
    ref("mazda-787b", {
      title: "Mazda 787B — Winning Drivers & Team",
      authorOrOrganization: "Mazda Motor Corporation",
      publisher: "Mazda",
      accessedAt: "2026-12-28",
      url: "https://www.mazda.com/en/experience/mspr/motorsports/lemans/mazda787b/",
      referenceType: "Official Documentation",
    }),
    ref("nist-hp", {
      title: "NIST Guide to the SI, Appendix B.8: Factors for Units Listed Alphabetically",
      authorOrOrganization: "National Institute of Standards and Technology",
      publisher: "NIST",
      accessedAt: "2026-12-28",
      url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8",
      referenceType: "Official Documentation",
    }),
    ref("ost-rotpower", {
      title: "University Physics Volume 1 — 10.8 Work and Power for Rotational Motion",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-28",
      url: "https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion",
      referenceType: "Book",
    }),
  ],
};
