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
  updatedAt: "2026-12-28",
  hero: heroPhoto(
    "mazda-rx7-fd3s",
    "hero",
    "Mazda RX-7 FD3S tampak depan tiga perempat.",
    "Mazda RX-7 FD3S (arsip PRV-010): generasi terakhir RX-7 dengan mesin rotary 13B-REW twin-turbo.",
  ),
  intro: [
    "Sebagian besar mesin mobil bekerja dengan piston yang naik-turun di dalam silinder. Mesin **rotary Wankel** melakukan hal yang tampak mustahil: membakar bahan bakar di dalam ruang yang berubah bentuk saat sebuah rotor segitiga berputar mengelilingi poros eksentrik. [[ref:nasa-wankel]]",
    "Mazda adalah produsen yang paling gigih membawa prinsip ini ke produksi massal. Dari Cosmo Sport yang diluncurkan pada 1967 hingga RX-7 FD3S dan 787B yang memenangkan Le Mans 1991, mesin rotary menjadi salah satu cabang paling khas dalam sejarah otomotif Jepang. [[ref:mazda-cosmo]] [[ref:mazda-lemans]]",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Tiga ruang yang berubah bergantian",
      content: [
        p(
          "Pada mesin piston empat langkah, satu silinder menjalankan hisap, kompresi, tenaga, dan buang secara bergantian dalam dua putaran poros engkol. Pada mesin Wankel, ruang kerja dibentuk oleh sisi-sisi sebuah rotor segitiga yang berputar di dalam rumah yang lintasan ujung-ujungnya disebut **epitrochoid**. [[ref:nasa-wankel]]",
        ),
        p(
          "Setiap sisi rotor membentuk satu ruang kerja dengan dinding rumah. Saat rotor berputar eksentrik, ketiga ruang itu berubah volume secara bergantian: ada yang membesar (hisap), mengecil (kompresi), terbakar dan mendorong (ekspansi), lalu mengecil lagi untuk membuang gas sisa. NASA menjelaskan bahwa setiap ruang melewati port hisap, kompresi, pembakaran, dan pembuangan gas sisa dalam satu putaran rotor; karena rotor punya tiga sisi, tiga proses dapat berlangsung hampir bersamaan di ruang yang berbeda. [[ref:nasa-wankel]]",
        ),
        p(
          "Mazda memperkenalkan prototipe Cosmo Sport di Tokyo Motor Show pada Oktober 1963, lalu meluncurkan Cosmo Sport ke pasar pada 30 Mei 1967. Mazda menyebutnya sebagai mobil sport produksi massal dua-rotor pertama di dunia; pengembangan mesin rotary Mazda dimulai pada 1961. [[ref:mazda-cosmo]]",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Rotor, rumah epitrokoid, dan poros output",
      content: [
        p(
          "Diagram berikut menyederhanakan geometri rumah dan rotor. Yang penting untuk dipahami: rotor tidak berputar pada pusat rumah, melainkan bergerak eksentrik; poros output berputar tiga kali untuk setiap satu putaran rotor. [[ref:nasa-wankel]]",
        ),
        diagram("rotary-engine"),
        h("Bagian utama"),
        ul(
          "**Rotor:** komponen segitiga dengan sisi melengkung. Ujung-ujungnya dilengkapi *apex seal* yang menjaga tekanan antar-ruang. [[ref:nasa-wankel]]",
          "**Rumah epitrokoid:** dinding tempat ujung rotor menyapu; bentuknya mengikuti kurva epitrokoid yang menghasilkan perubahan volume tiap ruang. [[ref:nasa-wankel]]",
          "**Poros eksentrik (output shaft):** poros yang berputar akibat dorongan gas pada rotor. Satu putaran rotor menghasilkan tiga putaran poros output. [[ref:nasa-wankel]]",
          "**Port masuk dan buang:** saluran tempat campuran masuk dan gas sisa keluar; posisinya relatif terhadap rumah menentukan timing. [[ref:mazda2003]]",
        ),
        image(
          { vehicleSlug: "mazda-rx7-fd3s", photo: "gallery", index: 5 },
          "Mesin rotary 13B-REW twin-turbo pada Mazda RX-7 FD3S di ruang mesin.",
          "13B-REW pada RX-7 FD3S (arsip PRV-010): dua rotor, dua turbocharger sequential, 1.308 cc menurut lembar arsip.",
        ),
        p(
          "NASA menjelaskan bahwa setiap ruang menyelesaikan hisap, kompresi, ekspansi, dan buang dalam satu putaran rotor, sementara poros engkol berputar tiga kali untuk setiap putaran rotor. [[ref:nasa-wankel]] Mazda juga mencatat bahwa mesin rotary tidak memiliki bagian yang bergerak naik-turun seperti piston; gerak rotornya mengubah tekanan pembakaran langsung menjadi putaran poros eksentrik. [[ref:mazda2003]]",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Mengapa halus, tetapi menantang",
      content: [
        p(
          "Mazda, dalam makalah teknisnya, menyebut struktur dasar rotary sederhana sehingga ringan namun menghasilkan tenaga tinggi. Mazda juga mengklaim torsi yang relatif datar di seluruh rentang putaran serta getaran dan kebisingan lebih rendah karena tidak adanya katup masuk dan buang. Klaim-klaim ini adalah pernyataan pabrikan tentang keunggulan konsep, bukan hasil pengujian independen yang dilakukan artikel ini. [[ref:mazda2003]]",
        ),
        p(
          "NASA menjelaskan bahwa *apex seal* berada di ujung-ujung rotor dan menjaga pemisahan tekanan antar-ruang; seal ini sangat penting bagi performa mesin. Analisis NASA memodelkan kerugian daya akibat gesekan apex seal dengan menggabungkan gaya pegas, gaya inersia, dan gaya tekanan pembakaran pada seal. Dengan kata lain, bidang kontak yang menjaga kompresi juga menjadi sumber kerugian gesekan yang harus dikelola. [[ref:nasa-wankel]]",
        ),
        p(
          "Sejarah pengembangan Mazda menunjukkan tantangan lain: setelah pengembangan dimulai pada 1961, muncul tanda aus pada dinding dalam rumah rotor yang oleh insinyur Mazda dijuluki “nail marks of the Devil”. Mazda menyatakan masalah itu diatasi dengan mengembangkan seal berbahan karbon berkekuatan tinggi yang diresapi aluminium. [[ref:mazda-cosmo]]",
        ),
        formula({
          name: "Hubungan putaran rotor dan poros output",
          expression: "n_{\\text{output}} = 3 n_{\\text{rotor}}",
          variables: [
            { symbol: "n_{\\text{output}}", meaning: "putaran poros output per satuan waktu", unit: "rpm" },
            { symbol: "n_{\\text{rotor}}", meaning: "putaran rotor per satuan waktu", unit: "rpm" },
          ],
          note: "Hubungan 3:1 adalah ciri geometri Wankel dengan rotor tiga sisi, sebagaimana dijelaskan dalam analisis NASA. [[ref:nasa-wankel]] Karena poros output berputar tiga kali lebih cepat daripada rotor, putaran output yang tinggi tidak berarti rotor berputar sama cepat.",
        }),
        note(
          "Soal kapasitas mesin",
          "Angka 1.308 cc pada RX-7 FD3S mengikuti lembar arsip PROVENANCE untuk dua rotor; Mazda mencatat mesin 13B-REW sebagai rotary dua-rotor berpendingin air. [[ref:mazda-rx7-1998]] Membandingkan kapasitas rotary dengan mesin piston secara langsung tidak adil tanpa menjelaskan konvensi pengukuran yang dipakai. Artikel ini tidak mengklaim kesetaraan kapasitas dengan mesin piston.",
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
          title: "Mazda Cosmo Sport (1967) — pionir rotary",
          text: "Mazda mencatat Cosmo Sport sebagai mobil sport produksi massal dua-rotor pertama di dunia. Prototipe dipamerkan di Tokyo Motor Show pada Oktober 1963; mobil ini diluncurkan pada 30 Mei 1967 dengan mesin 491 cc × 2, tenaga 110 PS, kecepatan puncak 185 km/jam, dan waktu seperempat mil sekitar 16,3 detik. [[ref:mazda-cosmo]] Cosmo membuktikan bahwa mesin rotary bisa diproduksi dan dijual ke publik, bukan sekadar eksperimen laboratorium.",
        }),
        application({
          title: "Mazda RX-7 FD3S (PRV-010) — rotary twin-turbo di jalan raya",
          vehicleSlug: "mazda-rx7-fd3s",
          text: "RX-7 generasi ketiga (FD) diluncurkan Mazda pada 1991 dan memakai mesin 13B-REW dua-rotor dengan sequential twin-turbo. [[ref:mazda-rx7-2002]] [[ref:mazda-uk-rx7]] Data pabrikan 1998 mencatat 280 PS @ 6.500 rpm dan torsi 32,0 kg-m (sekitar 314 Nm) @ 5.000 rpm untuk tipe RS. [[ref:mazda-rx7-1998]] Lembar arsip PROVENANCE mencatat 1.308 cc, penggerak roda belakang, dan bobot 1.280 kg untuk Type RS.",
          points: [
            "Mazda UK menyebut generasi FD memakai sequential twin turbocharger. [[ref:mazda-uk-rx7]]",
            "Tenaga puncak 280 PS sejalan dengan batas sukarela yang diiklankan di Jepang pada era itu.",
          ],
        }),
        application({
          title: "Mazda 787B — juara Le Mans 1991",
          text: "Mazda 787B menjadi mobil Jepang pertama yang memenangkan Le Mans secara keseluruhan pada 1991. Mobil bernomor 55 dengan sasis 787B-002 menempuh 362 lap; pembalapnya Volker Weidler, Johnny Herbert, dan Bertrand Gachot. [[ref:mazda-787b]] [[ref:mazda-lemans]] Halaman Le Mans Mazda menyebut bobot 830 kg dan tenaga maksimum 700 PS dari mesin empat-rotor; halaman spesifikasi 787B mencatat mesin R26B empat rotor 654 cc × 4 dan bobot “over 839 kg”. [[ref:mazda-lemans]] [[ref:mazda-787b]] Perbedaan angka bobot ini adalah perbedaan pencatatan antarhalaman resmi Mazda dan tidak diselesaikan secara paksa di artikel ini.",
        }),
        table({
          caption: "Tonggak rotary Mazda",
          columns: ["Tahun", "Peristiwa", "Makna"],
          rows: [
            ["1961", "Pengembangan mesin rotary Mazda dimulai", "Awal program rotary Mazda"],
            ["1963", "Prototipe Cosmo Sport di Tokyo Motor Show", "Diperkenalkan sebagai mobil sport dua-rotor produksi massal pertama"],
            ["1967", "Cosmo Sport diluncurkan 30 Mei", "Mobil sport produksi dua-rotor pertama masuk pasar"],
            ["1991", "Mazda 787B menang Le Mans", "Kemenangan keseluruhan pertama mobil Jepang di Le Mans"],
            ["1991–2002", "Produksi Mazda RX-7 FD3S", "Generasi terakhir RX-7; produksi berakhir Agustus 2002"],
          ],
          note: "Sumber: Mazda Cosmo Sport untuk 1961–1967, Mazda 787B dan halaman Le Mans untuk 1991, serta rilis Mazda 2002 untuk periode produksi RX-7 FD3S. [[ref:mazda-cosmo]] [[ref:mazda-787b]] [[ref:mazda-lemans]] [[ref:mazda-rx7-2002]]",
        }),
        interpretation(
          "Penilaian editorial: 787B adalah prestasi spesifik, bukan bukti keunggulan universal",
          "Menurut penilaian redaksi, kemenangan 787B layak dicatat sebagai prestasi teknik dan balap yang nyata, tetapi tidak dapat dipakai untuk menyimpulkan bahwa mesin rotary selalu lebih unggul untuk semua penggunaan jalan raya. Mobil itu adalah prototipe Group C dengan aturan, anggaran, dan pengembangan khusus; keberhasilan di Le Mans tidak menghapus tantangan efisiensi, emisi, dan daya tahan yang dihadapi mobil produksi. Ini adalah interpretasi editorial, bukan klaim bahwa keunggulan balap tidak berarti.",
        ),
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
          "Mazda menyatakan bahwa mesin rotary memberi identitas teknik yang khas: struktur sederhana, ringan, torsi datar, getaran rendah, dan tidak memerlukan katup masuk–buang. Klaim itu masuk akal untuk menjelaskan daya tarik konsep, tetapi tetap perlu dibaca sebagai klaim pabrikan yang didukung analisis internalnya, bukan sebagai jaminan bahwa rotary unggul dalam semua metrik. [[ref:mazda2003]] [[ref:nasa-wankel]]",
        ),
        p(
          "Namun catatan sejarah menunjukkan batasnya. Mazda UK mencatat RX-7 dihentikan di sebagian besar Eropa pada 1996 karena regulasi emisi, sementara produksi FD berlanjut di pasar lain hingga Agustus 2002. [[ref:mazda-uk-rx7]] [[ref:mazda-rx7-2002]] Analisis NASA menunjukkan bahwa gesekan apex seal merupakan kerugian daya yang harus dikelola dalam desain rotary. [[ref:nasa-wankel]] Kedua catatan itu menunjukkan bahwa rotary menghadapi tekanan regulasi sekaligus tantangan efisiensi mekanis, tanpa perlu mengklaim satu sebab tunggal atas berakhirnya produksi.",
        ),
        p(
          "Karena itu warisan rotary paling tepat dinilai sebagai satu jalur rekayasa yang cerdas, bukan cerita tentang teknologi yang tanpa kompromi.",
        ),
        interpretation(
          "Penilaian editorial: romantisme versus rekayasa",
          "Menurut penilaian redaksi, daya tarik rotary sering dibumbui romantisme sejarah Mazda. Pemisahan yang sehat adalah mengakui keunikan mekanisme dan prestasi balapnya, sambil tetap membaca data emisi, efisiensi, dan keandalan apa adanya. Ini adalah interpretasi editorial tentang cara membaca warisan teknologi, bukan klaim baru tentang performa kendaraan tertentu.",
        ),
        glossary(
          {
            term: "Rotor",
            definition: "Komponen segitiga pada mesin Wankel yang berputar eksentrik di dalam rumah. [[ref:nasa-wankel]]",
          },
          {
            term: "Rumah epitrokoid",
            definition: "Dinding ruang mesin Wankel yang lintasan ujung rotor-nya mengikuti kurva epitrokoid. [[ref:nasa-wankel]]",
          },
          {
            term: "Apex seal",
            definition: "Seal di ujung rotor yang menjaga tekanan gas antar-ruang kerja dan terhadap dinding rumah. [[ref:nasa-wankel]]",
          },
          {
            term: "Poros eksentrik",
            definition: "Poros output yang sumbunya tidak sejajar dengan pusat rotor; berputar tiga kali per putaran rotor. [[ref:nasa-wankel]]",
          },
          {
            term: "13B-REW",
            definition: "Kode mesin rotary dua-rotor twin-turbo yang dipakai Mazda RX-7 FD3S. [[ref:mazda-rx7-1998]]",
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
          "Mesin Wankel menggantikan piston reciprocating dengan rotor segitiga di dalam rumah epitrokoid. [[ref:nasa-wankel]]",
          "Tiga ruang kerja menjalani hisap, kompresi, ekspansi, dan buang secara bergantian; poros output berputar tiga kali per putaran rotor. [[ref:nasa-wankel]]",
          "Mazda Cosmo Sport diluncurkan pada 1967 sebagai mobil sport produksi dua-rotor pertama. [[ref:mazda-cosmo]]",
          "Mazda 787B memenangkan Le Mans 1991 dengan mesin empat-rotor; halaman Le Mans Mazda menyebut 700 PS dan 830 kg, sementara halaman spesifikasi mencatat lebih dari 839 kg. [[ref:mazda-787b]] [[ref:mazda-lemans]]",
          "RX-7 FD3S memakai 13B-REW dua-rotor twin-turbo sequential; data JDM 1998 mencatat 280 PS @ 6.500 rpm dan torsi 32,0 kg-m @ 5.000 rpm. [[ref:mazda-uk-rx7]] [[ref:mazda-rx7-1998]]",
          "Rotary ringan dan halus menurut klaim pabrikan, tetapi menghadapi tantangan seal, emisi, dan efisiensi bahan bakar. [[ref:mazda2003]] [[ref:mazda-uk-rx7]]",
        ),
      ],
    },
  ],
  relatedArticles: ["siklus-empat-langkah-mesin-otto", "turbocharger-vs-supercharger", "apa-itu-jdm"],
  relatedVehicles: [{ slug: "mazda-rx7-fd3s", reason: "Satu-satunya kendaraan rotary di arsip PROVENANCE: 13B-REW twin-turbo." }],
  references: [
    ref("nasa-wankel", {
      title: "Analysis of Apex Seal Friction Power Loss in Rotary Engines (NASA/TM—2010-216353; ARL–TR–5162)",
      authorOrOrganization: "Robert F. Handschuh; A. Karl Owen",
      publisher: "NASA Glenn Research Center; U.S. Army Research Laboratory",
      publicationDate: "2010-09",
      accessedAt: "2026-12-28",
      url: "https://ntrs.nasa.gov/api/citations/20100036253/downloads/20100036253.pdf",
      referenceType: "Technical Paper",
    }),
    ref("mazda2003", {
      title: "Construction and History of Rotary Engine — Mazda Technical Review No. 21 (2003)",
      authorOrOrganization: "Shinji Kanbara; Yoriaki Fujimoto; Junichi Funamoto; Suguru Fuse; Kenji Kashiyama",
      publisher: "Mazda Motor Corporation",
      publicationDate: "2003",
      accessedAt: "2026-12-28",
      url: "https://www.mazda.com/content/dam/mazda/corporate/mazda-com/en/pdf/innovation/monozukuri/technology/tech-review/2003/2003_no001.pdf",
      referenceType: "Technical Paper",
    }),
    ref("mazda-cosmo", {
      title: "Mazda Cosmo Sport — Great Cars",
      authorOrOrganization: "Mazda Motor Corporation",
      publisher: "Mazda",
      accessedAt: "2026-12-28",
      url: "https://www.mazda.com/en/about/history/greatcar/cosmo-sport/",
      referenceType: "Official Documentation",
    }),
    ref("mazda-rx7-1998", {
      title: "The New Mazda RX-7 Powered by 280 PS Rotary Engine",
      authorOrOrganization: "Mazda Motor Corporation",
      publisher: "Mazda Newsroom",
      publicationDate: "1998-12-15",
      accessedAt: "2026-12-28",
      url: "https://newsroom.mazda.com/en/publicity/release/1998/9812/981215be.html",
      referenceType: "Institutional Source",
    }),
    ref("mazda-rx7-2002", {
      title: "Final Limited Edition of Mazda RX-7 'Spirit R' Unleashed",
      authorOrOrganization: "Mazda Motor Corporation",
      publisher: "Mazda Newsroom",
      publicationDate: "2002-03-25",
      accessedAt: "2026-12-28",
      url: "https://newsroom.mazda.com/en/publicity/release/2002/200203/0325e.html",
      referenceType: "Institutional Source",
    }),
    ref("mazda-uk-rx7", {
      title: "100 Years of Mazda — The Mazda RX-7",
      authorOrOrganization: "Mazda UK",
      publisher: "Mazda Motors UK",
      publicationDate: "2018-06-15",
      accessedAt: "2026-12-28",
      url: "https://www.mazda.co.uk/why-mazda/news-and-events/mazda-news/articles/100-years-of-mazda--the-mazda-rx-7",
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
    ref("mazda-lemans", {
      title: "Le Mans Victory — Mazda 787B, 1991 Le Mans Winner",
      authorOrOrganization: "Mazda Motor Corporation",
      publisher: "Mazda",
      accessedAt: "2026-12-28",
      url: "https://www.mazda.com/en/experience/mspr/motorsports/lemans/",
      referenceType: "Official Documentation",
    }),
  ],
};
