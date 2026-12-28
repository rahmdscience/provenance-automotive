import type { KnowledgeArticle } from "../types";
import {
  analogy,
  application,
  diagram,
  glossary,
  heroPhoto,
  keyTakeaways,
  note,
  p,
  ref,
  steps,
  table,
  ul,
} from "../helpers";

export const homologationGroupA: KnowledgeArticle = {
  id: "UTH-007",
  slug: "homologasi-balap-group-a",
  title: "Homologasi: Ketika Mobil Jalan Raya Harus Lulus Sebelum Boleh Balap",
  subtitle:
    "Mengapa Group A menuntut ribuan mobil produksi dalam dua belas bulan — dan bagaimana aturan itu melahirkan ikon seperti M3 E30 dan Skyline GT-R R32.",
  excerpt:
    "Homologasi adalah jembatan antara diler dan lintasan balap. Bedah aturan kuota, contoh terverifikasi dari FIA Historic Database, dan kompromi teknik yang lahir darinya.",
  category: "motorsport-performance",
  subcategory: "Regulasi & Homologasi",
  tags: ["Homologasi", "Group A", "BMW M3 E30", "Skyline GT-R R32", "Porsche 911 RS 2.7"],
  searchTerms: [
    "homologation",
    "Group A",
    "FIA",
    "homologation special",
    "5,000 units",
    "Evolution model",
    "BMW M3 E30",
    "Nissan Skyline GT-R R32",
    "Porsche 911 Carrera RS 2.7",
    "Group 4",
    "motorsport regulation",
  ],
  difficulty: "Intermediate",
  contentType: "History File",
  status: "published",
  featured: false,
  order: 7,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-24",
  hero: heroPhoto(
    "bmw-m3-e30",
    "hero",
    "BMW M3 E30 tampak depan tiga perempat.",
    "BMW M3 E30 (arsip PRV-007): dikembangkan dengan target balap Group A dan dihomologasi FIA pada 2 Maret 1987.",
  ),
  intro: [
    "Di banyak kelas balap, mobil yang berlomba bukanlah mobil yang dijual ke publik. Regulasi **homologasi** membalik logika itu: produsen harus lebih dulu menjual sejumlah mobil jalan raya dalam jumlah tertentu, lalu otoritas balap mengesahkan tipe tersebut untuk berkompetisi.",
    "Aturan ini membuat mobil balap tetap terikat pada produksi massal. Ia juga menciptakan kategori khusus bernama **homologation special** — mobil jalan raya yang dirancang sedemikian rupa agar versi balapnya kompetitif. Porsche 911 Carrera RS 2.7, BMW M3 E30, dan Nissan Skyline GT-R R32 adalah tiga contoh yang terdokumentasi baik.",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Mobil yang dijual dulu, baru boleh berlomba",
      content: [
        p(
          "Homologasi adalah proses pengesahan resmi sebuah kendaraan terhadap aturan teknis dan produksi suatu kelas balap. Tanpa homologasi, mobil tersebut tidak dapat didaftarkan sebagai peserta sah, sekalipun cepat di lintasan.",
        ),
        p(
          "Untuk kelas **Group A** FIA, syarat produksinya berat: NISMO mencatat bahwa mobil dasar harus diproduksi sekurang-kurangnya **5.000 unit dalam 12 bulan berturut-turut** dan memiliki setidaknya empat kursi. Setelah 5.000 unit diproduksi, produsen mengajukan permohonan homologasi ke FIA. Karena produksi massal menjadi syarat, pabrikan harus merancang mobil jalan raya yang juga punya potensi balap. [[ref:nismo-group-a]]",
        ),
        p(
          "BMW Group menegaskan bahwa M3 E30 dikembangkan dengan target balap Group A; aturan saat itu menuntut setidaknya 5.000 unit mobil jalan raya terjual dalam 12 bulan. [[ref:bmw-m3-30-years]]",
        ),
        note(
          "Kuota bukan satu-satunya syarat",
          "Homologasi juga menetapkan spesifikasi teknis seperti kapasitas mesin, jumlah silinder, sistem penggerak, dan dimensi. Modifikasi untuk balap kemudian dibatasi pada area yang diizinkan. Artikel ini menyoroti syarat kuota karena paling mudah dijelaskan, tetapi bukan satu-satunya aturan.",
          "important",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Alur dari produksi ke grid",
      content: [
        p(
          "Diagram di bawah menunjukkan alur ringkas homologasi Group A dan tiga contoh produksi yang terdokumentasi.",
        ),
        diagram("homologation-flow"),
        steps(
          [
            {
              title: "Rancang mobil jalan raya",
              text: "Pabrikan menentukan spesifikasi dasar: mesin, sasis, dimensi, dan tingkat produksi yang memungkinkan syarat kuota terpenuhi.",
            },
            {
              title: "Produksi dan penjualan",
              text: "Mobil diproduksi dan dijual. Untuk Group A, NISMO mencatat syarat minimal 5.000 unit dalam 12 bulan berturut-turut dengan konfigurasi empat kursi atau lebih.",
            },
            {
              title: "Pengajuan dan verifikasi FIA",
              text: "Pabrikan mengajukan dokumentasi dan kendaraan untuk diperiksa terhadap regulasi. FIA menerbitkan lembar homologasi dengan nomor dan tanggal berlaku.",
            },
            {
              title: "Pengembangan versi balap",
              text: "Setelah disahkan, tim dapat membangun mobil balap berdasarkan tipe yang dihomologasi, dengan modifikasi yang dibatasi regulasi grup dan kelas.",
            },
          ],
          "Empat tahap homologasi",
        ),
        p(
          "FIA Historic Database mencatat nomor dan tanggal homologasi untuk banyak model balap historis. Untuk BMW M3, tercatat nomor homologasi **5327**, Group A, kapasitas silinder 2.302 cc, dihomologasi **2 Maret 1987**. Untuk Nissan Skyline GT-R R32 (BNR32), tercatat nomor **5405**, Group A, 2.568 cc, enam silinder, penggerak empat roda, dihomologasi **2 Maret 1990**. [[ref:fia-m3]] [[ref:fia-r32]]",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Mengapa kuota mengubah keputusan rekayasa",
      content: [
        p(
          "Homologasi menciptakan kendala ganda: mobil harus memenuhi syarat produksi dalam jumlah besar sekaligus cukup kompetitif ketika diubah menjadi mobil balap. Keputusan rekayasa pun terpengaruh di banyak tingkat.",
        ),
        ul(
          "**Mesin:** kapasitas silinder, jumlah silinder, dan sistem induksi harus sesuai dengan kelas yang ditargetkan.",
          "**Sasis dan penggerak:** tata letak mesin serta sistem penggerak menentukan kelas dan karakter balap. R32 memakai 2.568 cc enam silinder dan AWD; M3 E30 memakai 2.302 cc empat silinder dan RWD.",
          "**Bobot:** mobil ringan membantu akselerasi, pengereman, dan pengelolaan ban. Namun bobot juga dipengaruhi perlengkapan yang wajib ada pada mobil jalan raya.",
          "**Produksi:** pabrikan harus menjual cukup banyak unit untuk membiayai pengembangan dan memenuhi kuota. Mobil yang terlalu khusus dan mahal sulit mencapai angka tersebut.",
        ),
        p(
          "Ketika model dasar sudah dihomologasi, regulasi sering mengizinkan **evolution model** dengan produksi tambahan yang lebih kecil. NISMO mencatat bahwa evolution model Group A mensyaratkan tambahan setidaknya 500 unit. Inilah mekanisme yang memungkinkan pabrikan memperbarui mobil balap tanpa memproduksi 5.000 unit lagi dari nol. [[ref:nismo-group-a]]",
        ),
      ],
    },
    {
      id: "penerapan",
      kicker: "04 / REAL-WORLD APPLICATION",
      heading: "Tiga studi kasus",
      content: [
        application({
          title: "BMW M3 E30 (PRV-007) — target Group A sejak awal",
          vehicleSlug: "bmw-m3-e30",
          text: "M3 E30 dikembangkan dengan target balap Group A. Mesin S14 berkapasitas 2.302 cc menghasilkan 200 PS @ 6.750 rpm dan 240 Nm @ 4.750 rpm pada spesifikasi arsip. FIA Historic Database mencatat homologasi Group A nomor 5327 pada 2 Maret 1987. [[ref:bmw-m3-30-years]] [[ref:fia-m3]]",
          points: [
            "Bobot arsip: 1.200 kg.",
            "Mesin empat silinder dipilih untuk memenuhi kelas yang ditargetkan; angka 2.302 cc tercatat di dokumen FIA.",
          ],
        }),
        application({
          title: "Nissan Skyline GT-R R32 (PRV-009) — Evolution dan ATTESA E-TS",
          vehicleSlug: "nissan-skyline-gtr-r32",
          text: "R32 memenuhi syarat Group A dan menjadi basis bagi program balap Nissan. Mesin RB26DETT 2.568 cc twin-turbo menghasilkan 280 PS @ 6.800 rpm dan 353 Nm @ 4.400 rpm pada lembar arsip. FIA mencatat homologasi Group A nomor 5405 pada 2 Maret 1990. [[ref:nismo-group-a]] [[ref:fia-r32]]",
          points: [
            "Sistem AWD ATTESA E-TS dan mesin enam silinder tercatat dalam dokumen homologasi FIA.",
            "NISMO menjelaskan bahwa evolution model mensyaratkan produksi tambahan minimal 500 unit.",
          ],
        }),
        application({
          title: "Porsche 911 Carrera RS 2.7 (PRV-005) — homologasi Group 4 era sebelumnya",
          vehicleSlug: "porsche-911-carrera-rs-27",
          text: "Contoh ini menunjukkan bahwa aturan berubah antar-era dan antar-grup. Porsche merencanakan 500 unit untuk memenuhi syarat Group 4. Semua 500 unit terjual pada akhir November 1972, dan Porsche kemudian melipatgandakan produksi. Total 1.580 unit dibangun. Setelah unit ke-1.000 dibuat, mobil dihomologasi untuk Group 3 sekaligus Group 4. [[ref:porsche-newsroom]]",
          points: [
            "Target awal 500 unit; produksi akhir 1.580 unit.",
            "Homologasi Group 4 Porsche RS 2.7 bukan Group A — angka kuotanya berbeda karena grup dan eranya berbeda.",
          ],
        }),
        table({
          caption: "Perbandingan tiga homologation special",
          columns: ["Model", "Kelas / grup", "Syarat produksi yang tercatat", "Bukti homologasi"],
          rows: [
            ["BMW M3 E30", "Group A", "Target 5.000 unit jalan raya dalam 12 bulan (BMW)", "No. 5327, 2 Maret 1987, 2.302 cc (FIA)"],
            ["Nissan Skyline GT-R R32", "Group A", "5.000+ unit 4 kursi dalam 12 bulan; evolution +500 unit (NISMO)", "No. 5405, 2 Maret 1990, 2.568 cc (FIA)"],
            ["Porsche 911 Carrera RS 2.7", "Group 4 (dan Group 3)", "Target awal 500 unit; total 1.580 dibangun (Porsche)", "Unit ke-1.000 dihomologasi untuk Group 3 dan 4 (Porsche)"],
          ],
          note: "Aturan homologasi berbeda menurut grup, era, dan yurisdiksi. Tabel ini merangkum sumber yang dikutip, bukan aturan universal untuk semua kelas balap.",
        }),
      ],
    },
    {
      id: "analogi",
      kicker: "05 / THE ANALOGY",
      heading: "Klub balap yang mewajibkan anggotanya membeli seragam",
      content: [
        analogy({
          title: "Analogi: tiket masuk berbasis produksi",
          analogy:
            "Bayangkan sebuah klub balap lokal yang hanya menerima tim jika pabrikan telah menjual 5.000 kaus seragam kepada publik dalam setahun. Setelah itu, tim boleh membuat versi khusus untuk bertanding, asalkan bahannya sama dengan kaus yang dijual.",
          mapping:
            "Kaus seragam = mobil jalan raya. 5.000 kaus = kuota produksi. Versi khusus untuk bertanding = mobil balap. Pemeriksaan bahan = verifikasi homologasi.",
          limit:
            "Analogi ini tidak menjelaskan spesifikasi teknis, batasan modifikasi, atau evolusi model. Dalam homologasi nyata, yang diperiksa bukan hanya jumlah unit, melainkan dimensi, mesin, dan kepatuhan terhadap regulasi grup.",
        }),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Warisan homologasi dan batasnya",
      content: [
        p(
          "Homologasi menjelaskan mengapa mobil jalan raya tertentu memiliki karakter yang tampak “berlebihan” untuk penggunaan sehari-hari: mesin yang dirancang untuk putaran tinggi, sasis yang kaku, atau aerodinamika yang diuji di terowongan angin. Semua itu masuk akal bila mobil dipandang sebagai basis mobil balap.",
        ),
        p(
          "Namun homologasi bukan jaminan kemenangan. Mobil balap tetap harus dikembangkan, disetel, dirawat, dan dikendarai dengan baik. Aturan homologasi juga terus berubah; kelas balap modern tidak semuanya menuntut produksi 5.000 unit seperti Group A era 1980-an. Karena itu membaca sejarah motorsport memerlukan kehati-hatian: jangan memakai aturan satu era untuk menilai era lain.",
        ),
        glossary(
          {
            term: "Homologasi",
            definition: "Pengesahan resmi kendaraan terhadap aturan teknis dan produksi suatu kelas balap.",
          },
          {
            term: "Homologation special",
            definition: "Mobil jalan raya yang dirancang untuk memenuhi syarat homologasi sekaligus menjadi basis mobil balap kompetitif.",
          },
          {
            term: "Evolution model",
            definition: "Versi pengembangan dari model yang sudah dihomologasi, dengan kuota produksi tambahan yang lebih kecil sesuai aturan.",
          },
          {
            term: "Group A",
            definition: "Kelas balap FIA untuk mobil turunan produksi massal; era 1980-an mensyaratkan 5.000 unit dalam 12 bulan.",
          },
          {
            term: "FIA Historic Database",
            definition: "Basis data FIA yang memuat lembar homologasi historis, termasuk nomor, tanggal, dan spesifikasi dasar.",
          },
        ),
        note(
          "Yang tidak diklaim",
          "Artikel ini tidak merinci seluruh isi lembar homologasi, daftar modifikasi yang diizinkan, atau hasil balap tiap model. Untuk keperluan tersebut, dokumen FIA dan catatan homologasi asli harus diperiksa.",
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
          "Homologasi mengesahkan mobil untuk kelas balap berdasarkan aturan teknis dan produksi.",
          "Group A era 1980-an menuntut produksi minimal 5.000 unit dalam 12 bulan; evolution model memiliki kuota tambahan yang lebih kecil.",
          "BMW M3 E30 dihomologasi Group A nomor 5327 pada 2 Maret 1987 dengan kapasitas 2.302 cc.",
          "Nissan Skyline GT-R R32 dihomologasi Group A nomor 5405 pada 2 Maret 1990 dengan kapasitas 2.568 cc.",
          "Porsche 911 Carrera RS 2.7 mengikuti aturan Group 4 yang berbeda: target awal 500 unit, total 1.580 unit dibangun.",
          "Aturan homologasi berubah antar-era dan antar-grup; jangan menggeneralisasi satu angka untuk semua kelas.",
        ),
      ],
    },
  ],
  relatedArticles: ["downforce-dan-aerodinamika", "fwd-rwd-awd-4wd", "apa-itu-jdm", "mesin-rotary-wankel"],
  relatedVehicles: [
    { slug: "bmw-m3-e30", reason: "Dikembangkan untuk Group A; homologasi FIA nomor 5327." },
    { slug: "nissan-skyline-gtr-r32", reason: "Group A; homologasi FIA nomor 5405; AWD ATTESA E-TS." },
    { slug: "porsche-911-carrera-rs-27", reason: "Homologation special Group 4 dengan target awal 500 unit." },
  ],
  references: [
    ref("nismo-group-a", {
      title: "NISMO History — Domestic Motorsports, vol. 04",
      authorOrOrganization: "NISMO",
      publisher: "Nissan Motorsports International",
      accessedAt: "2026-12-24",
      url: "https://www.nismo.co.jp/nismo_history/domestic_motorsports/vol_04/index.html",
      referenceType: "Official Documentation",
    }),
    ref("bmw-m3-30-years", {
      title: "30 years of the BMW M3: the story behind the legend",
      authorOrOrganization: "BMW Group",
      publisher: "BMW Group PressClub",
      accessedAt: "2026-12-24",
      url: "https://www.press.bmwgroup.com/global/article/detail/T0264110EN/30-years-of-the-bmw-m3-the-story-behind-the-legend?language=en",
      referenceType: "Official Documentation",
    }),
    ref("fia-m3", {
      title: "FIA Historic Database — BMW M3",
      authorOrOrganization: "Fédération Internationale de l'Automobile",
      publisher: "FIA",
      accessedAt: "2026-12-24",
      url: "https://historicdb.fia.com/car/bmw-m3-0",
      referenceType: "Official Documentation",
    }),
    ref("fia-r32", {
      title: "FIA Historic Database — Nissan Skyline GT-R Turbo (BNR32) 2568",
      authorOrOrganization: "Fédération Internationale de l'Automobile",
      publisher: "FIA",
      accessedAt: "2026-12-24",
      url: "https://historicdb.fia.com/car/nissan-skyline-gtr-turbo-bnr32-2568",
      referenceType: "Official Documentation",
    }),
    ref("porsche-newsroom", {
      title: "Fifty years of the Porsche 911 Carrera RS 2.7 — ‘Germany’s fastest sports car’",
      authorOrOrganization: "Porsche Newsroom",
      publisher: "Porsche",
      publicationDate: "2022",
      accessedAt: "2026-12-24",
      url: "https://newsroom.porsche.com/en/2022/history/porsche-50-years-911-carrera-rs-2-7-germanys-fastest-sports-car-28486.html",
      referenceType: "Official Documentation",
    }),
  ],
};
