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

export const rotaryWankel: KnowledgeArticle = {
  id: "UTH-006",
  slug: "mesin-rotary-wankel",
  title: "Mesin Rotary Wankel: Ketika Piston Tergantikan Segitiga Berputar",
  subtitle:
    "Sejarah, mekanisme, dan warisan mesin tanpa piston yang membawa Mazda Cosmo Sport ke jalan dan 787B ke kemenangan Le Mans.",
  excerpt:
    "Mengenal rotor, rumah epitrokoid, dan poros eksentrik: mengapa mesin rotary terasa halus dan ringan, serta mengapa ia juga sulit bertahan di era emisi.",
  category: "automotive-history",
  subcategory: "Sejarah Teknologi",
  tags: ["Mesin Rotary", "Wankel", "Mazda", "RX-7", "787B"],
  searchTerms: [
    "rotary engine",
    "wankel engine",
    "13B-REW",
    "rotor",
    "epitrochoid",
    "apex seal",
    "Mazda Cosmo",
    "Mazda 787B",
    "Le Mans 1991",
    "FD3S",
  ],
  difficulty: "Intermediate",
  contentType: "History File",
  status: "published",
  featured: false,
  order: 6,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-24",
  hero: heroPhoto(
    "mazda-rx7-fd3s",
    "hero",
    "Mazda RX-7 FD3S tampak depan tiga perempat.",
    "Mazda RX-7 FD3S (arsip PRV-010): generasi terakhir RX-7 dengan mesin rotary 13B-REW twin-turbo.",
  ),
  intro: [
    "Sebagian besar mesin mobil bekerja dengan piston yang naik-turun di dalam silinder. Mesin **rotary Wankel** melakukan hal yang tampak mustahil: membakar bahan bakar di dalam ruang yang berubah bentuk saat sebuah rotor segitiga berputar mengelilingi poros eksentrik.",
    "Mazda adalah produsen yang paling gigih membawa prinsip ini ke produksi massal. Dari Cosmo Sport pada 1960-an hingga RX-7 FD3S dan 787B yang memenangkan Le Mans 1991, mesin rotary menjadi salah satu cabang paling khas dalam sejarah otomotif Jepang.",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Tiga ruang yang berubah bergantian",
      content: [
        p(
          "Pada mesin piston empat langkah, satu silinder menjalankan hisap, kompresi, tenaga, dan buang secara bergantian dalam dua putaran poros engkol. Pada mesin Wankel, ruang kerja dibentuk oleh sisi-sisi sebuah rotor segitiga yang berputar di dalam rumah berbentuk epitrokoid.",
        ),
        p(
          "Setiap sisi rotor membentuk satu ruang kerja dengan dinding rumah. Saat rotor berputar eksentrik, ketiga ruang itu berubah volume secara bergantian: ada yang membesar (hisap), mengecil (kompresi), terbakar dan mendorong (ekspansi), lalu mengecil lagi untuk membuang gas sisa. Karena rotor punya tiga sisi, tiga proses dapat berlangsung hampir bersamaan di ruang yang berbeda. [[ref:wankel-mechanism]]",
        ),
        p(
          "Mazda memperkenalkan Cosmo Sport sebagai mobil sport dua-rotor produksi massal pertama di dunia; prototipe-nya dipamerkan di Tokyo Motor Show pada Oktober 1963, dan mesin rotary Mazda mulai dikembangkan pada 1961. [[ref:mazda-cosmo]]",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Rotor, rumah epitrokoid, dan poros output",
      content: [
        p(
          "Diagram berikut menyederhanakan geometri rumah dan rotor. Yang penting untuk dipahami: rotor tidak berputar pada pusat rumah, melainkan bergerak eksentrik; poros output berputar tiga kali untuk setiap satu putaran rotor.",
        ),
        diagram("rotary-engine"),
        h("Bagian utama"),
        ul(
          "**Rotor:** komponen segitiga dengan sisi melengkung. Ujung-ujungnya dilengkapi *apex seal* yang menjaga tekanan antar-ruang.",
          "**Rumah epitrokoid:** dinding tempat ujung rotor menyapu; bentuknya bukan lingkaran sempurna, melainkan kurva yang menghasilkan perubahan volume tiap ruang.",
          "**Poros eksentrik (output shaft):** poros yang berputar akibat dorongan gas pada rotor. Satu putaran rotor menghasilkan tiga putaran poros output.",
          "**Port masuk dan buang:** saluran tempat campuran masuk dan gas sisa keluar; posisinya relatif terhadap rumah menentukan timing.",
          "**Busi:** pada mesin rotary berperforma tinggi sering dipakai dua busi per rotor untuk membantu pembakaran yang merata.",
        ),
        image(
          { vehicleSlug: "mazda-rx7-fd3s", photo: "gallery", index: 5 },
          "Mesin rotary 13B-REW twin-turbo pada Mazda RX-7 FD3S di ruang mesin.",
          "13B-REW pada RX-7 FD3S (arsip PRV-010): dua rotor, dua turbocharger sequential, 1.308 cc menurut lembar arsip.",
        ),
        p(
          "Menurut ringkasan mekanisme Wankel, setiap seperempat putaran rotor menyelesaikan satu fase ekspansi atau kompresi, sehingga hisap, kompresi, ekspansi, dan buang berlangsung lengkap dalam satu putaran rotor. Poros output berputar tiga kali lebih cepat daripada rotor. [[ref:wankel-mechanism]]",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Mengapa halus, tetapi menantang",
      content: [
        p(
          "Mesin rotary memiliki lebih sedikit bagian bergerak utama dibanding mesin piston: rotor dan poros output, tanpa batang piston dan poros kam yang bergerak naik-turun. Massa yang bergerak reciprocating lebih sedikit, sehingga mesin dapat berputar sangat halus hingga putaran tinggi. Ukurannya juga lebih ringkas untuk tenaga tertentu.",
        ),
        p(
          "Namun geometri yang sama menciptakan tantangan. Tekanan pembakaran mendorong rotor ke samping, membebani *apex seal* dan bantalan. Ruang bakar yang memanjang dan bergerak membuat pembakaran kurang ideal dibanding ruang bakar silinder yang kompak. Selain itu, pelumasan apex seal memerlukan perhatian khusus; pada banyak mesin rotary, sejumlah kecil oli memang dirancang masuk ke ruang bakar untuk melumasi seal. [[ref:wankel-mechanism]]",
        ),
        formula({
          name: "Hubungan putaran rotor dan poros output",
          expression: "n_output = 3 × n_rotor",
          variables: [
            { symbol: "n_output", meaning: "putaran poros output per satuan waktu", unit: "rpm" },
            { symbol: "n_rotor", meaning: "putaran rotor per satuan waktu", unit: "rpm" },
          ],
          note: "Hubungan 3:1 adalah ciri geometri Wankel standar dengan rotor tiga sisi. Ini menjelaskan mengapa mesin rotary mencapai putaran poros output tinggi meskipun rotor berputar lebih lambat.",
        }),
        note(
          "Soal kapasitas mesin",
          "Angka 1.308 cc pada RX-7 FD3S mengikuti lembar arsip PROVENANCE untuk dua rotor. Membandingkan kapasitas rotary dengan mesin piston secara langsung tidak adil tanpa menjelaskan konvensi pengukuran yang dipakai. Artikel ini tidak mengklaim kesetaraan kapasitas dengan mesin piston.",
          "limitation",
        ),
      ],
    },
    {
      id: "penerapan",
      kicker: "04 / REAL-WORLD APPLICATION",
      heading: "Dari Cosmo Sport ke 787B",
      content: [
        application({
          title: "Mazda Cosmo Sport (1963–1967) — pionir rotary",
          text: "Mazda mencatat Cosmo Sport sebagai mobil sport produksi massal dua-rotor pertama di dunia. Prototipe Cosmo Sport dipamerkan di Tokyo Motor Show pada Oktober 1963; pengembangan mesin rotary Mazda dimulai pada 1961. Cosmo membuktikan bahwa mesin rotary bisa diproduksi dan dijual ke publik, bukan sekadar eksperimen laboratorium. [[ref:mazda-cosmo]]",
        }),
        application({
          title: "Mazda RX-7 FD3S (PRV-010) — rotary twin-turbo di jalan raya",
          vehicleSlug: "mazda-rx7-fd3s",
          text: "RX-7 generasi FD memakai mesin 13B-REW: dua rotor, 1.308 cc, twin-turbo sequential. Lembar arsip mencatat 280 PS @ 6.500 rpm dan 314 Nm @ 5.000 rpm, dengan penggerak roda belakang dan bobot 1.280 kg untuk Type RS.",
          points: [
            "Dua turbo sequential membantu mengisi udara dari putaran rendah hingga tinggi.",
            "Tenaga puncak 280 PS sejalan dengan batas sukarela yang diiklankan di Jepang pada era itu.",
          ],
        }),
        application({
          title: "Mazda 787B — juara Le Mans 1991",
          text: "Mazda 787B menjadi mobil Jepang pertama yang memenangkan Le Mans secara keseluruhan pada 1991. Mobil ini memakai mesin empat-rotor dengan tenaga 700 PS dan bobot 830 kg; sasis 787B-002 menempuh 362 lap. Kemenangan ini menjadi puncak sejarah panjang rotary Mazda di kompetisi ketahanan. [[ref:mazda-787b]]",
        }),
        table({
          caption: "Tonggak rotary Mazda",
          columns: ["Tahun", "Peristiwa", "Makna"],
          rows: [
            ["1961", "Pengembangan mesin rotary Mazda dimulai", "Awal program rotary Mazda"],
            ["1963", "Prototipe Cosmo Sport di Tokyo Motor Show", "Diperkenalkan sebagai mobil sport dua-rotor produksi massal pertama"],
            ["1991", "Mazda 787B menang Le Mans", "Kemenangan keseluruhan pertama mobil Jepang di Le Mans"],
            ["1991–2002", "Produksi Mazda RX-7 FD3S", "Generasi terakhir RX-7 dengan mesin rotary twin-turbo"],
          ],
          note: "Sumber: Mazda Cosmo Sport, Mazda 787B, dan lembar arsip PROVENANCE untuk RX-7 FD3S.",
        }),
      ],
    },
    {
      id: "analogi",
      kicker: "05 / THE ANALOGY",
      heading: "Pintu putar dengan tiga bilik",
      content: [
        analogy({
          title: "Analogi: pintu putar tiga bilik",
          analogy:
            "Bayangkan pintu putar di gedung dengan tiga bilik. Saat pintu berputar, setiap bilik bergantian menghadap pintu masuk, ruang tertutup, ruang pembakaran, dan pintu keluar. Tidak ada bilik yang berhenti; semuanya bergerak mengikuti putaran.",
          mapping:
            "Bilik = ruang antara sisi rotor dan rumah. Pintu masuk = port hisap. Ruang tertutup = kompresi. Dorongan yang membuat pintu berputar = ekspansi gas. Pintu keluar = port buang. Tiga bilik = tiga sisi rotor.",
          limit:
            "Pintu putar bergerak pada poros tetap, sedangkan rotor Wankel bergerak eksentrik sehingga ujung-ujungnya menyapu dinding rumah yang tidak berbentuk lingkaran. Analogi ini tidak menjelaskan seal, tekanan, atau mengapa poros output berputar tiga kali per putaran rotor.",
        }),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Warisan dan batas teknologi rotary",
      content: [
        p(
          "Mesin rotary memberi Mazda identitas teknik yang sulit ditiru merek lain. Karakternya yang halus, ringan, dan mampu berputar tinggi membuatnya cocok untuk mobil sport ringan. Namun konsumsi bahan bakar, emisi, dan perawatan apex seal menjadi tantangan yang makin berat seiring regulasi emisi global menguat. Menurut lembar arsip, produksi RX-7 FD3S berakhir pada 2002.",
        ),
        p(
          "Ketika menilai mesin rotary, penting memisahkan romantisme dari rekayasa. Kemenangan 787B adalah prestasi nyata, tetapi itu datang dari program balap dengan aturan, anggaran, dan pengembangan khusus — bukan bukti bahwa rotary otomatis lebih unggul untuk semua penggunaan.",
        ),
        glossary(
          {
            term: "Rotor",
            definition: "Komponen segitiga pada mesin Wankel yang berputar eksentrik di dalam rumah.",
          },
          {
            term: "Rumah epitrokoid",
            definition: "Dinding ruang mesin Wankel yang berbentuk kurva khusus agar ujung rotor dapat bergerak sambil menjaga ruang tetap rapat.",
          },
          {
            term: "Apex seal",
            definition: "Seal di ujung rotor yang menjaga tekanan gas antar-ruang kerja dan terhadap dinding rumah.",
          },
          {
            term: "Poros eksentrik",
            definition: "Poros output yang sumbunya tidak sejajar dengan pusat rotor; berputar tiga kali per putaran rotor.",
          },
          {
            term: "13B-REW",
            definition: "Kode mesin rotary dua-rotor twin-turbo yang dipakai Mazda RX-7 FD3S.",
          },
        ),
        note(
          "Klaim yang tidak dibuat",
          "Artikel ini tidak menyatakan bahwa rotary lebih efisien, lebih tahan lama, atau lebih ramah lingkungan daripada mesin piston. Data pengujian seragam untuk klaim seperti itu tidak tersedia di sumber yang dikutip.",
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
          "Mesin Wankel menggantikan piston reciprocating dengan rotor segitiga di dalam rumah epitrokoid.",
          "Tiga ruang kerja menjalani hisap, kompresi, ekspansi, dan buang secara bergantian; poros output berputar tiga kali per putaran rotor.",
          "Mazda Cosmo Sport diperkenalkan di Tokyo Motor Show 1963 sebagai mobil sport dua-rotor produksi massal pertama.",
          "Mazda 787B memenangkan Le Mans 1991 dengan mesin empat-rotor 700 PS dan bobot 830 kg.",
          "RX-7 FD3S memakai 13B-REW 1.308 cc twin-turbo sequential dengan 280 PS dan 314 Nm.",
          "Rotary halus dan ringkas, tetapi menghadapi tantangan seal, pembakaran, emisi, dan efisiensi bahan bakar.",
        ),
      ],
    },
  ],
  relatedArticles: ["siklus-empat-langkah-mesin-otto", "turbocharger-vs-supercharger", "apa-itu-jdm"],
  relatedVehicles: [{ slug: "mazda-rx7-fd3s", reason: "Satu-satunya kendaraan rotary di arsip PROVENANCE: 13B-REW twin-turbo." }],
  references: [
    ref("mazda-cosmo", {
      title: "Mazda Cosmo Sport — Great Cars",
      authorOrOrganization: "Mazda Motor Corporation",
      publisher: "Mazda",
      accessedAt: "2026-12-24",
      url: "https://www.mazda.com/en/about/history/greatcar/cosmo-sport/",
      referenceType: "Official Documentation",
    }),
    ref("mazda-787b", {
      title: "Mazda 787B — Le Mans",
      authorOrOrganization: "Mazda Motor Corporation",
      publisher: "Mazda",
      accessedAt: "2026-12-24",
      url: "https://www.mazda.com/en/experience/mspr/motorsports/lemans/mazda787b/",
      referenceType: "Official Documentation",
    }),
    ref("wankel-mechanism", {
      title: "Wankel Engine — Mechanism and Operating Cycle",
      authorOrOrganization: "Encyclopaedia Britannica",
      publisher: "Encyclopaedia Britannica",
      accessedAt: "2026-12-24",
      url: "https://www.britannica.com/technology/Wankel-engine",
      referenceType: "Other",
    }),
  ],
};
