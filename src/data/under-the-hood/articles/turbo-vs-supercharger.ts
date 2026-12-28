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

export const turboVsSupercharger: KnowledgeArticle = {
  id: "UTH-003",
  slug: "turbocharger-vs-supercharger",
  title: "Turbocharger vs Supercharger: Energi Buang atau Energi Mesin?",
  subtitle:
    "Keduanya memampatkan udara masuk. Yang membedakan adalah dari mana kompresor memperoleh tenaga untuk berputar.",
  excerpt:
    "Bedah perbedaan turbocharger dan supercharger: sumber penggerak, respons, panas, hambatan, dan mengapa arsip PROVENANCE penuh mesin turbo tetapi tidak satu pun supercharger.",
  category: "automotive-engineering",
  subcategory: "Induksi Paksa",
  tags: ["Turbocharger", "Supercharger", "Induksi Paksa", "Intercooler", "Turbo Lag"],
  searchTerms: [
    "forced induction",
    "turbo",
    "supercharger",
    "compressor",
    "turbine",
    "exhaust gas",
    "belt driven",
    "intercooler",
    "wastegate",
    "boost",
    "twin turbo",
    "sequential turbo",
  ],
  difficulty: "Intermediate",
  contentType: "Engineering File",
  status: "published",
  featured: true,
  order: 3,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-11-22",
  updatedAt: "2026-12-22",
  hero: heroPhoto(
    "mazda-rx7-fd3s",
    { gallery: 5 },
    "Ruang mesin Mazda RX-7 FD3S dengan mesin rotary 13B-REW twin-turbo.",
    "Mesin rotary 13B-REW twin-turbo pada Mazda RX-7 FD3S (arsip PRV-010). Turboliser memanfaatkan energi gas buang untuk memampatkan udara masuk.",
  ),
  intro: [
    "Untuk membakar lebih banyak bahan bakar per siklus, mesin membutuhkan lebih banyak oksigen. Cara paling langsung adalah memasukkan udara yang lebih padat ke dalam silinder — dan di situlah **induksi paksa** bekerja. Baik turbocharger maupun supercharger sama-sama berfungsi sebagai kompresor udara masuk.",
    "Perbedaan mendasarnya bukan bentuk atau suara, melainkan **sumber energi yang memutar kompresor**. Turbocharger mengambil energi dari gas buang yang biasanya terbuang; supercharger mengambilnya dari poros engkol melalui sabuk atau rantai. Konsekuensi keduanya terasa pada respons, efisiensi, panas, dan cara mesin dirancang.",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Dua mesin dalam satu sistem",
      content: [
        p(
          "Mesin pembakaran dalam bekerja dengan menghisap campuran udara–bahan bakar. Daya yang dapat dihasilkan dibatasi oleh berapa banyak udara yang bisa masuk ke silinder pada setiap siklus. Kompresor menaikkan tekanan dan densitas udara sebelum masuk ke intake, sehingga massa udara per siklus meningkat.",
        ),
        p(
          "Pada **turbocharger**, gas buang dari mesin mengalir melalui turbin. Turbin ini berbagi poros dengan kompresor di sisi intake. Saat turbin berputar karena aliran gas buang, kompresor ikut berputar dan memampatkan udara segar. [[ref:garrett-basic]]",
        ),
        p(
          "Pada **supercharger**, kompresor digerakkan langsung oleh mesin melalui sabuk, rantai, atau gear. Karena tidak bergantung pada aliran gas buang, supercharger dapat memberi tekanan pengisian segera setelah poros engkol berputar. Namun tenaga untuk memutar kompresor tetap diambil dari tenaga mesin. [[ref:eaton-tvs]]",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Dua jalur energi",
      content: [
        p(
          "Diagram di bawah membandingkan keduanya. Perhatikan bahwa pada turbocharger, turbin dan kompresor terhubung poros; pada supercharger, ada jalur mekanis dari poros engkol ke kompresor.",
        ),
        diagram("turbo-vs-supercharger"),
        h("Turbocharger"),
        ul(
          "Gas buang keluar dari silinder melalui manifold buang dan mengalir melewati turbin.",
          "Energi aliran gas buang memutar turbin; poros bersama meneruskan putaran ke kompresor.",
          "Kompresor menghisap udara luar, memampatkannya, lalu mengirimnya ke intake.",
          "Karena kompresi juga menaikkan suhu udara, banyak sistem memasang intercooler untuk mendinginkan udara sebelum masuk ke silinder.",
          "Turbin di jalur buang menambah hambatan aliran yang dikenal sebagai *backpressure*. Desain turbo yang baik menyeimbangkan manfaat tekanan pengisian dengan biaya hambatan ini.",
        ),
        h("Supercharger"),
        ul(
          "Sabuk atau rantai menghubungkan poros engkol ke pulley penggerak supercharger.",
          "Kompresor (misalnya tipe Roots, twin-screw, atau sentrifugal) memampatkan udara masuk.",
          "Karena putarannya mengikuti mesin, tekanan pengisian dapat tersedia lebih cepat pada transien.",
          "Penggerakan kompresor menyerap sebagian tenaga poros engkol. Pada mesin modern, kopling magnetik atau bypass dapat mematikan kompresor saat beban ringan untuk mengurangi kerugian.",
        ),
        image(
          { vehicleSlug: "toyota-starlet-gt-turbo", photo: "gallery", index: 6 },
          "Ruang mesin Toyota Starlet GT Turbo dengan intercooler berpendingin udara di atas mesin.",
          "Intercooler berpendingin udara di atas mesin 4E-FTE (arsip PRV-002) mendinginkan udara yang sudah dikompresi sebelum masuk ke silinder.",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Densitas, suhu, dan biaya kompresi",
      content: [
        p(
          "Untuk gas yang didekati sebagai gas ideal, densitas berbanding lurus dengan tekanan dan berbanding terbalik dengan suhu. Kompresor menaikkan tekanan, tetapi proses kompresi juga menaikkan suhu. Tanpa pendinginan, kenaikan suhu dapat mengurangi sebagian manfaat kenaikan tekanan.",
        ),
        formula({
          name: "Densitas gas ideal",
          expression: "ρ = p / (R · T)",
          variables: [
            { symbol: "ρ", meaning: "densitas udara", unit: "kg/m³" },
            { symbol: "p", meaning: "tekanan absolut", unit: "Pa" },
            { symbol: "T", meaning: "suhu absolut", unit: "K" },
            { symbol: "R", meaning: "konstanta gas spesifik untuk udara kering, sekitar 287 J/(kg·K)", unit: "J/(kg·K)" },
          ],
          note: "Pendekatan gas ideal cukup untuk memahami arah pengaruh; udara nyata dan kelembapan mengubah nilai persisnya.",
        }),
        p(
          "Misalnya, jika tekanan udara dinaikkan 1,6 kali tetapi suhu absolutnya juga naik dari 300 K menjadi 380 K (sekitar 1,27 kali), densitas akhir hanya sekitar 1,26 kali lipat, bukan 1,6 kali. Intercooler menurunkan suhu kembali sehingga densitas yang masuk ke silinder lebih tinggi pada tekanan yang sama.",
        ),
        formula({
          name: "Biaya tenaga supercharger (pendekatan)",
          expression: "P_kompresor ≈ (ṁ · Δh) / η_mekanik",
          variables: [
            { symbol: "P_kompresor", meaning: "tenaga yang diserap kompresor", unit: "W" },
            { symbol: "ṁ", meaning: "laju massa udara yang dikompresi", unit: "kg/s" },
            { symbol: "Δh", meaning: "kenaikan entalpi spesifik udara dari sisi masuk ke sisi keluar kompresor", unit: "J/kg" },
            { symbol: "η_mekanik", meaning: "efisiensi mekanik penggerak sabuk", unit: "tanpa satuan" },
          ],
          note: "Ini adalah pendekatan neraca energi. Angka aktual memerlukan peta kompresor dan kondisi operasi; artikel ini tidak mengklaim nilai untuk kendaraan tertentu.",
        }),
        note(
          "Mengapa turbo disebut “gratis”?",
          "Tidak sepenuhnya. Energi gas buang yang menggerakkan turbin memang sudah tersedia, tetapi turbin menimbulkan hambatan aliran dan bisa menaikkan tekanan sisa di silinder. disebut “gratis” hanya dibandingkan energi mekanis yang langsung diambil dari poros engkol.",
          "note",
        ),
      ],
    },
    {
      id: "penerapan",
      kicker: "04 / REAL-WORLD APPLICATION",
      heading: "Turbo di arsip PROVENANCE",
      content: [
        p(
          "Empat kendaraan arsip yang terdokumentasi memakai turbocharger. Tidak ada kendaraan arsip yang sumbernya menyebut supercharger; karena itu contoh supercharger di artikel ini bersifat prinsip umum, bukan spesifikasi kendaraan.",
        ),
        application({
          title: "Toyota Starlet GT Turbo (PRV-002) — turbo tunggal pada mesin kecil",
          vehicleSlug: "toyota-starlet-gt-turbo",
          text: "Mesin 4E-FTE 1.331 cc mengandalkan turbocharger untuk menghasilkan 135 PS @ 6.400 rpm dan 157 Nm @ 4.800 rpm. Pada mesin kecil, pengisian paksa adalah cara menambah tenaga tanpa memperbesar kapasitas dan bobot mesin.",
          points: [
            "Intercooler berpendingin udara terlihat di atas mesin pada foto arsip.",
            "Tekanan boost spesifik tidak dicatat pada lembar arsip; nilainya “Not available”.",
          ],
        }),
        application({
          title: "Mazda RX-7 FD3S (PRV-010) — twin-turbo sequential pada rotary",
          vehicleSlug: "mazda-rx7-fd3s",
          text: "Mesin 13B-REW 1.308 cc twin-rotor memakai dua turbocharger yang bekerja bertahap (sequential): satu turbo untuk respons putaran rendah, lalu turbo kedua ikut bekerja saat aliran gas buang cukup besar. Hasilnya 280 PS @ 6.500 rpm dan 314 Nm @ 5.000 rpm.",
        }),
        application({
          title: "Toyota Supra MK4 (PRV-011) — 2JZ-GTE twin-turbo",
          vehicleSlug: "toyota-supra-mk4",
          text: "Mesin 2.997 cc inline-six twin-turbo menghasilkan 280 PS @ 5.600 rpm dan 431 Nm @ 3.600 rpm pada spesifikasi JDM arsip. Torsi besar yang datang di 3.600 rpm menunjukkan tekanan pengisian sudah efektif pada putaran menengah.",
        }),
        application({
          title: "Ferrari F40 (PRV-008) — dua turbo pada V8",
          vehicleSlug: "ferrari-f40",
          text: "V8 2.936 cc twin-turbo menghasilkan 478 PS @ 7.000 rpm dan 577 Nm @ 4.000 rpm. Kombinasi dua turbo dan putaran tinggi menunjukkan penekanan pada aliran udara besar di rentang atas.",
        }),
        table({
          caption: "Ringkasan perbandingan",
          columns: ["Aspek", "Turbocharger", "Supercharger"],
          rows: [
            ["Sumber energi", "Gas buang", "Poros engkol lewat sabuk/rantai"],
            ["Respons awal", "Bergantung aliran gas buang; ada turbo lag", "Umumnya lebih segera karena terhubung mekanis"],
            ["Pengaruh ke sisi buang", "Menambah backpressure", "Tidak menambah hambatan di manifold buang"],
            ["Pengaruh ke poros engkol", "Tidak menyerap tenaga langsung", "Menyerap sebagian tenaga mesin"],
            ["Pengendalian tekanan", "Wastegate / VGT / blow-off", "Bypass, kopling, atau rasio pulley"],
            ["Contoh di arsip", "Starlet, RX-7, Supra, F40", "Tidak ada yang terdokumentasi"],
          ],
          note: "Perbandingan bersifat umum; implementasi tiap mesin dapat berbeda.",
        }),
      ],
    },
    {
      id: "analogi",
      kicker: "05 / THE ANALOGY",
      heading: "Kincir angin buangan vs pompa yang disambung ke engkol",
      content: [
        analogy({
          title: "Analogi: kincir di aliran air dan pompa yang diputar engkol",
          analogy:
            "Bayangkan dua pompa air. Pompa pertama diletakkan di saluran pembuangan yang deras: air buangan memutar kincir, kincir itu memutar pompa kedua di saluran masuk. Pompa kedua disambung dengan sabuk ke engkol utama, sehingga bekerja segera saat mesin berputar, tetapi menarik tenaga dari engkol.",
          mapping:
            "Kincir di saluran buangan = turbin turbocharger. Pompa di saluran masuk = kompresor. Sabuk ke engkol = penggerak supercharger. Saluran pembuangan yang tersumbat kincir = backpressure.",
          limit:
            "Air tidak dapat dimampatkan seperti udara, dan kincir air tidak mengalami suhu tinggi seperti turbin gas buang. Analogi ini menjelaskan sumber energi, bukan termodinamika kompresi atau risiko knock.",
        }),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Turbo lag, boost threshold, dan panas",
      content: [
        p(
          "**Turbo lag** adalah jeda antara perubahan posisi pedal dan naiknya tekanan pengisian. Jeda ini muncul karena turbocharger harus mempercepat putaran turbin dan kompresor, yang memiliki inersia. **Boost threshold** adalah putaran mesin minimum ketika aliran gas buang cukup untuk membangun boost secara berkelanjutan. Keduanya sering tertukar, tetapi berbeda: lag adalah fenomena transien, threshold adalah karakteristik putaran.",
        ),
        p(
          "Konfigurasi twin-turbo sequential seperti pada RX-7 FD3S dan Supra MK4 mencoba mengatasi trade-off ini: turbo kecil memberikan respons lebih awal, lalu turbo kedua mengambil alih aliran pada putaran dan beban lebih tinggi. Sistem ini menambah kompleksitas jalur gas, katup pengalih, dan kontrol elektronik.",
        ),
        p(
          "Tekanan pengisian yang lebih tinggi juga menaikkan suhu dan tekanan di dalam silinder. Mesin harus dirancang dengan rasio kompresi, pendinginan, dan kualitas bahan bakar yang sesuai untuk mencegah knock. Karena itu menaikkan boost tanpa perubahan pendukung bukan sekadar menambah tenaga.",
        ),
        glossary(
          {
            term: "Boost",
            definition: "Tekanan pengisian di atas tekanan atmosfer yang dihasilkan kompresor, biasanya diukur dalam bar, psi, atau kPa.",
          },
          {
            term: "Intercooler",
            definition: "Penukar panas yang mendinginkan udara termampat sebelum masuk ke mesin.",
          },
          {
            term: "Wastegate",
            definition: "Katup yang membatasi tekanan pengisian dengan mengalihkan sebagian gas buang melewati turbin.",
          },
          {
            term: "Backpressure",
            definition: "Tekanan lawan di sisi buang yang menghambat keluarnya gas sisa dari silinder.",
          },
          {
            term: "Turbo lag",
            definition: "Jeda respons turbocharger saat terjadi perubahan beban atau bukaan throttle.",
          },
        ),
        note(
          "Data yang tidak tersedia",
          "Tekanan boost, ukuran kompresor, dan peta efisiensi untuk kendaraan arsip tidak tercantum pada lembar yang ada. Artikel ini tidak mengisi kekosongan itu dengan angka perkiraan. Nilai aktual harus diverifikasi dari manual servis atau pengujian.",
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
          "Turbocharger dan supercharger sama-sama memampatkan udara masuk; bedanya adalah sumber energi penggerak kompresor.",
          "Turbo menggunakan energi gas buang dan menambah backpressure; supercharger menggunakan tenaga mesin dan umumnya lebih responsif.",
          "Kompresi menaikkan suhu udara; intercooler membantu memulihkan densitas.",
          "Turbo lag (transien) berbeda dari boost threshold (putaran minimum untuk boost berkelanjutan).",
          "Empat kendaraan arsip memakai turbo; tidak ada kendaraan arsip yang terdokumentasi memakai supercharger.",
        ),
      ],
    },
  ],
  relatedArticles: ["torsi-vs-tenaga", "siklus-empat-langkah-mesin-otto", "mesin-rotary-wankel"],
  relatedVehicles: [
    { slug: "toyota-starlet-gt-turbo", reason: "4E-FTE 1.3 liter turbo dengan intercooler atas mesin." },
    { slug: "mazda-rx7-fd3s", reason: "13B-REW twin-rotor twin-turbo sequential." },
    { slug: "toyota-supra-mk4", reason: "2JZ-GTE 3.0 liter twin-turbo sequential." },
    { slug: "ferrari-f40", reason: "V8 2.9 liter twin-turbo dengan tenaga puncak di 7.000 rpm." },
  ],
  references: [
    ref("garrett-basic", {
      title: "How a Turbocharger Works — Turbo Basic Knowledge Guide",
      authorOrOrganization: "Garrett Motion",
      publisher: "Garrett Motion",
      accessedAt: "2026-12-22",
      url: "https://www.garrettmotion.com/knowledge-center-category/oem/basic/",
      referenceType: "Official Documentation",
    }),
    ref("eaton-tvs", {
      title: "TVS Superchargers — TVS Technology Overview",
      authorOrOrganization: "Eaton",
      publisher: "Eaton Corporation",
      accessedAt: "2026-12-22",
      url: "https://www.eaton.com/us/en-us/products/engine-solutions/superchargers/tvs-overview.html",
      referenceType: "Official Documentation",
    }),
  ],
};
