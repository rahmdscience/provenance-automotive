import type { KnowledgeArticle } from "../types";
import {
  analogy,
  application,
  diagram,
  formula,
  glossary,
  h,
  heroPhoto,
  keyTakeaways,
  note,
  p,
  ref,
  table,
  ul,
} from "../helpers";

export const torqueVsPower: KnowledgeArticle = {
  id: "UTH-002",
  slug: "torsi-vs-tenaga",
  title: "Torsi vs Tenaga: Dua Angka, Satu Hubungan",
  subtitle: "Mengapa mesin dengan torsi besar belum tentu paling bertenaga, dan mengapa tenaga puncak tidak menjelaskan semuanya.",
  excerpt:
    "Panduan membaca kurva torsi dan tenaga dalam satuan yang benar: newton-meter, PS, hp, dan kilowatt — tanpa mengulang mitos “torsi adalah tenaga yang diputar”.",
  category: "automotive-fundamentals",
  subcategory: "Fisika Performa",
  tags: ["Torsi", "Tenaga", "HP vs PS", "Kurva RPM", "Dynamometer"],
  searchTerms: [
    "torque",
    "horsepower",
    "power",
    "PS",
    "hp",
    "kW",
    "Nm",
    "rpm",
    "P = tau omega",
    "kurva tenaga",
    "dyno",
    "gear ratio",
  ],
  difficulty: "Beginner",
  contentType: "Field Guide",
  status: "published",
  featured: false,
  order: 2,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-11-15",
  updatedAt: "2026-12-20",
  hero: heroPhoto(
    "toyota-supra-mk4",
    { gallery: 4 },
    "Ruang mesin Toyota Supra MK4 dengan mesin 2JZ-GTE twin-turbo.",
    "Mesin 2JZ-GTE twin-turbo pada Supra MK4 (arsip PRV-011): torsi 431 Nm @ 3.600 rpm dan tenaga 280 PS @ 5.600 rpm pada spesifikasi JDM arsip.",
  ),
  intro: [
    "Di brosur mobil, **torsi** dan **tenaga** sering ditulis berdampingan seolah dua bakat yang berdiri sendiri. Padahal keduanya terhubung oleh satu persamaan: tenaga adalah torsi dikalikan kecepatan sudut. Pada putaran tertentu, sebuah mesin dengan torsi 300 Nm pasti menghasilkan tenaga yang bisa dihitung dari 300 Nm itu.",
    "Memahami hubungan ini mengubah cara membaca lembar spesifikasi. Anda tidak lagi hanya melihat angka puncak, tetapi bertanya: pada putaran berapa torsi tersedia, berapa lama tenaga bertahan, dan bagaimana girboks mengubah keduanya sebelum sampai ke roda.",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Torsi adalah putaran gaya; tenaga adalah lajunya",
      content: [
        p(
          "**Torsi** mengukur kemampuan sebuah gaya untuk memutar sesuatu terhadap titik poros. Kuncinya adalah lengan momen: gaya yang sama, bila bekerja lebih jauh dari poros, menghasilkan torsi lebih besar. Dalam fisika, torsi didefinisikan melalui hasil kali silang antara vektor posisi dan vektor gaya. [[ref:ost-torque]]",
        ),
        p(
          "**Tenaga** mengukur seberapa cepat kerja dilakukan. Dalam gerak putar, tenaga adalah hasil kali torsi dan kecepatan sudut. Karena itu mesin yang menghasilkan torsi sama pada putaran lebih tinggi menghasilkan tenaga lebih besar. [[ref:ost-rotpower]]",
        ),
        p(
          "Perbedaan ini penting saat membandingkan kendaraan. Torsi besar pada putaran rendah membuat mesin terasa kuat menarik dari kecepatan rendah. Tenaga besar pada putaran tinggi memungkinkan mesin terus mendorong setelah putaran naik. Keduanya berasal dari mesin yang sama; yang berubah adalah pada putaran berapa keunggulan itu muncul.",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Membaca kurva torsi dan tenaga",
      content: [
        p(
          "Diagram di bawah adalah kurva konseptual, bukan data mesin tertentu. Perhatikan bahwa kurva tenaga (merah) tetap naik setelah kurva torsi (biru) mulai turun. Itu bukan keajaiban: putaran yang terus naik masih mengompensasi torsi yang menurun sampai titik puncak tenaga tercapai.",
        ),
        diagram("torque-power-curve"),
        ul(
          "Sumbu horizontal adalah putaran mesin dalam rpm. Torsi dan tenaga harus dibaca pada rpm yang sama.",
          "Saat torsi mendatar pada rentang putaran lebar, tenaga naik hampir linear terhadap rpm.",
          "Setelah torsi menurun cukup cepat, kenaikan rpm tidak lagi mampu menutupi penurunan torsi, sehingga tenaga memuncak lalu turun.",
          "Angka “tenaga maksimum” adalah satu titik pada kurva. Ia tidak memberi tahu berapa tenaga tersedia pada 2.500 rpm atau 5.000 rpm.",
        ),
        h("Dynamometer mengukur apa?"),
        p(
          "Dynamometer mengukur torsi pada poros output mesin atau torsi pada roda, lalu menghitung tenaga dari torsi dan putaran. Karena itu hasil dyno sangat bergantung pada kondisi pengujian, koreksi atmosfer, dan apakah pengukuran dilakukan di mesin atau di roda. Dua angka dari dua dyno berbeda tidak selalu dapat dibandingkan langsung tanpa mengetahui metodenya.",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Rumus yang menghubungkan keduanya",
      content: [
        formula({
          name: "Besaran torsi",
          expression: "τ = r · F · sin θ",
          variables: [
            { symbol: "τ", meaning: "torsi", unit: "N·m" },
            { symbol: "r", meaning: "jarak dari titik poros ke titik kerja gaya", unit: "m" },
            { symbol: "F", meaning: "besar gaya", unit: "N" },
            { symbol: "θ", meaning: "sudut antara arah lengan dan arah gaya", unit: "rad" },
          ],
          note: "Torsi bernilai nol bila gaya bekerja searah lengan (θ = 0° atau 180°) dan maksimum bila gaya tegak lurus lengan (θ = 90°).",
        }),
        formula({
          name: "Tenaga putar",
          expression: "P = τ · ω",
          variables: [
            { symbol: "P", meaning: "tenaga mekanik", unit: "W" },
            { symbol: "τ", meaning: "torsi pada poros yang sama", unit: "N·m" },
            { symbol: "ω", meaning: "kecepatan sudut, ω = 2π × rpm / 60", unit: "rad/s" },
          ],
          note: "Bila torsi dalam N·m dan putaran dalam rpm, P (kW) = τ × rpm × 2π / 60.000.",
        }),
        p(
          "Sebagai contoh aritmetika: mesin yang menghasilkan torsi 200 N·m pada 4.000 rpm memiliki kecepatan sudut sekitar 418,9 rad/s, sehingga tenaganya sekitar 83,8 kW atau sekitar 114 PS. Pada 6.000 rpm dengan torsi yang sama, tenaganya naik menjadi sekitar 125,7 kW atau sekitar 171 PS. Torsi tidak berubah; tenaga naik karena putaran naik.",
        ),
        table({
          caption: "Satuan tenaga yang sering tertukar",
          columns: ["Satuan", "Definisi / konversi", "Catatan pemakaian"],
          rows: [
            ["Watt (W), kilowatt (kW)", "Satuan SI untuk tenaga", "1 kW = 1.000 W"],
            ["PS (Pferdestärke, metric horsepower)", "1 PS = 735,4988 W", "Dipakai di banyak spesifikasi Eropa dan Jepang, termasuk arsip ini"],
            ["hp (mechanical horsepower)", "1 hp = 745,6999 W", "Sekitar 1,4% lebih besar dari 1 PS"],
          ],
          note: "Nilai konversi mengikuti NIST SP 811 Appendix B.8. Jangan menukar PS dan hp tanpa konversi.",
        }),
        note(
          "Bukan tenaga mesin yang langsung sampai ke ban",
          "Tenaga dan torsi di brosur diukur pada poros mesin. Girboks, gardan, dan ban mengubah torsi serta putaran sebelum sampai ke roda. Torsi roda dapat jauh lebih besar daripada torsi mesin pada gigi rendah, tetapi kecepatan putaran roda menjadi lebih rendah.",
          "important",
        ),
      ],
    },
    {
      id: "penerapan",
      kicker: "04 / REAL-WORLD APPLICATION",
      heading: "Tiga karakter di arsip PROVENANCE",
      content: [
        p(
          "Lembar arsip PROVENANCE mencatat tenaga dan torsi beserta putarannya. Dengan rumus di atas, kita dapat memeriksa apakah angka-angka itu konsisten dan membayangkan karakter mesinnya.",
        ),
        application({
          title: "Toyota Supra MK4 (PRV-011) — torsi besar di putaran menengah",
          vehicleSlug: "toyota-supra-mk4",
          text: "Spesifikasi JDM di arsip mencatat 280 PS @ 5.600 rpm dan 431 Nm @ 3.600 rpm dari mesin 2JZ-GTE twin-turbo. Torsi puncaknya datang 2.000 rpm lebih awal daripada tenaga puncaknya, ciri mesin dengan pengisian paksa yang menarik dari putaran rendah.",
          points: [
            "Torsi 431 Nm pada 3.600 rpm setara sekitar 162,5 kW atau sekitar 221 PS pada titik itu.",
            "Tenaga puncak 280 PS @ 5.600 rpm setara torsi sekitar 359 Nm pada 5.600 rpm — lebih rendah daripada puncak torsinya.",
          ],
        }),
        application({
          title: "Ferrari F40 (PRV-008) — tenaga tinggi di putaran atas",
          vehicleSlug: "ferrari-f40",
          text: "Mesin 2.936 cc twin-turbo V8 di arsip menghasilkan 478 PS @ 7.000 rpm dan 577 Nm @ 4.000 rpm. Perhatikan rentangnya: torsi puncak di 4.000 rpm, tenaga puncak di 7.000 rpm. Mesin tetap menghasilkan tenaga besar di putaran tinggi karena torsi tidak runtuh terlalu cepat.",
        }),
        application({
          title: "Toyota Starlet GT Turbo (PRV-002) — ringan mengubah rasio tenaga terhadap bobot",
          vehicleSlug: "toyota-starlet-gt-turbo",
          text: "Dengan 135 PS @ 6.400 rpm, 157 Nm @ 4.800 rpm, dan bobot 830 kg, Starlet bukan mobil dengan tenaga puncak raksasa. Namun setiap ton bobotnya membawa sekitar 162 PS — rasio yang menjelaskan akselerasinya dibanding mobil yang lebih berat.",
          points: [
            "Tenaga puncak 135 PS setara sekitar 99,3 kW.",
            "Rasio tenaga terhadap bobot hanya indikator kasar; aerodinamika, gigi, traksi, dan kurva tenaga tetap berperan.",
          ],
        }),
      ],
    },
    {
      id: "analogi",
      kicker: "05 / THE ANALOGY",
      heading: "Mendorong pintu berat vs berlari mengelilingi engsel",
      content: [
        analogy({
          title: "Analogi: engsel pintu dan kecepatan mendorong",
          analogy:
            "Bayangkan mendorong pintu yang berat. Torsi adalah seberapa kuat Anda mendorong di tepi pintu — makin jauh dari engsel, makin mudah pintu berputar. Tenaga adalah seberapa cepat pintu itu berputar setelah Anda mendorongnya berulang kali.",
          mapping:
            "Gaya pada jarak dari engsel = torsi. Putaran engsel per detik = kecepatan sudut. Kombinasi torsi dan kecepatan putar = tenaga.",
          limit:
            "Analogi ini tidak menjelaskan gigi, kopling, atau kurva mesin. Pada mesin, torsi dan tenaga tidak dapat diatur terpisah sesuka hati: keduanya terikat oleh putaran pada saat itu, dan putaran dibatasi oleh aliran udara, bahan bakar, serta gesekan.",
        }),
        note(
          "Kesalahan umum",
          "Mengatakan “torsi adalah tenaga yang diputar” tidak tepat. Torsi adalah besaran tersendiri (gaya × jarak), sedangkan tenaga adalah laju kerja (torsi × kecepatan sudut). Keduanya bukan nama lain untuk hal yang sama.",
          "limitation",
        ),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Mengapa girboks membuat mobil terasa lebih kuat",
      content: [
        p(
          "Girboks adalah pengubah torsi. Pada gigi rendah, rasio reduksi yang besar mengalikan torsi mesin sebelum mencapai roda, dengan konsekuensi putaran roda turun. Itulah sebabnya mobil bisa menanjak pelan di gigi satu meskipun tenaga mesinnya sederhana.",
        ),
        p(
          "Karena tenaga (dengan asumsi efisiensi 100%) tetap di kedua sisi girboks, menurunkan putaran berarti menaikkan torsi. Di dunia nyata ada kehilangan akibat gesekan dan panas, tetapi prinsip kekekalan energi menjelaskan arah hubungannya. Inilah alasan dua mobil dengan tenaga mesin sama dapat terasa berbeda: rasio gir, bobot, dan lebar rentang putaran di mana torsi tersedia.",
        ),
        glossary(
          {
            term: "Torsi (torque)",
            definition: "Kecenderungan gaya untuk memutar suatu benda terhadap porosnya; satuan SI N·m.",
          },
          {
            term: "Tenaga (power)",
            definition: "Laju dilakukannya kerja; satuan SI watt. Pada poros berputar, P = τω.",
          },
          {
            term: "Kecepatan sudut (ω)",
            definition: "Laju perubahan sudut; 1 rpm = 2π/60 rad/s ≈ 0,1047 rad/s.",
          },
          {
            term: "Rasio reduksi",
            definition: "Perbandingan putaran poros masukan terhadap putaran poros keluaran pada gir atau gardan.",
          },
          {
            term: "Power band",
            definition: "Rentang putaran ketika mesin menghasilkan tenaga yang berguna untuk penggerak; bukan angka tunggal.",
          },
        ),
        note(
          "Angka aritmetika di artikel ini adalah contoh, bukan klaim dyno",
          "Perhitungan pada bagian penerapan adalah konversi langsung dari angka arsip dengan P = τω. Satuannya dibulatkan dan tidak memperhitungkan kerugian gesekan atau aksesori. Angka “Not verified” harus dipakai bila sumber pengukuran tidak tersedia.",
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
          "Torsi adalah efek putar suatu gaya; tenaga adalah torsi dikalikan kecepatan sudut.",
          "Pada rpm yang sama, P = τω. Tidak ada tenaga tanpa torsi dan putaran.",
          "Tenaga puncak bisa berada jauh di atas rpm torsi puncak karena kenaikan rpm mengompensasi penurunan torsi.",
          "PS dan hp berbeda sekitar 1,4%; selalu periksa satuan sebelum membandingkan.",
          "Girboks mengalikan torsi dengan mengurangi putaran; yang sampai ke roda bukan angka brosur mentah.",
          "Rasio tenaga terhadap bobot adalah petunjuk kasar, bukan penentu tunggal performa.",
        ),
      ],
    },
  ],
  relatedArticles: ["siklus-empat-langkah-mesin-otto", "turbocharger-vs-supercharger", "fwd-rwd-awd-4wd"],
  relatedVehicles: [
    { slug: "toyota-supra-mk4", reason: "2JZ-GTE twin-turbo dengan torsi 431 Nm @ 3.600 rpm." },
    { slug: "ferrari-f40", reason: "V8 twin-turbo 478 PS @ 7.000 rpm dan 577 Nm @ 4.000 rpm." },
    { slug: "toyota-starlet-gt-turbo", reason: "Contoh rasio tenaga terhadap bobot yang tinggi pada mobil ringan." },
  ],
  references: [
    ref("ost-torque", {
      title: "University Physics Volume 1 — 10.6 Torque",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-20",
      url: "https://openstax.org/books/university-physics-volume-1/pages/10-6-torque",
      referenceType: "Book",
    }),
    ref("ost-rotpower", {
      title: "University Physics Volume 1 — 10.8 Work and Power for Rotational Motion",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-20",
      url: "https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion",
      referenceType: "Book",
    }),
    ref("nist-hp", {
      title: "NIST Guide to the SI, Appendix B.8: Factors for Units Listed Alphabetically",
      authorOrOrganization: "National Institute of Standards and Technology",
      publisher: "NIST",
      accessedAt: "2026-12-20",
      url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8",
      referenceType: "Official Documentation",
    }),
  ],
};
