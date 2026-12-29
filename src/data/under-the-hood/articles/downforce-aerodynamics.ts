import type { KnowledgeArticle } from "../types";
import {
  analogy,
  application,
  diagram,
  formula,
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

export const downforceAerodynamics: KnowledgeArticle = {
  id: "UTH-005",
  slug: "downforce-dan-aerodinamika",
  title: "Downforce dan Aerodinamika: Mengapa Mobil Cepat Butuh Ditekan ke Bumi",
  subtitle:
    "Bukan sekadar “sayap biar keren”: gaya angkat, hambatan, dan keseimbangan aerodinamika menentukan stabilitas dan kecepatan.",
  excerpt:
    "Dari ducktail Porsche 911 Carrera RS 2.7 hingga sayap belakang F40: cara membaca gaya angkat, downforce, drag, dan mengapa keduanya selalu bertarung.",
  category: "design-aerodynamics",
  subcategory: "Aerodinamika",
  tags: ["Downforce", "Aerodinamika", "Drag", "Ducktail", "Sayap Belakang"],
  searchTerms: [
    "aerodynamics",
    "downforce",
    "lift",
    "drag",
    "coefficient of lift",
    "coefficient of drag",
    "ground effect",
    "diffuser",
    "rear wing",
    "ducktail",
    "air resistance",
    "bernoulli",
  ],
  difficulty: "Intermediate",
  contentType: "Engineering File",
  status: "published",
  featured: false,
  order: 5,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-12-05",
  updatedAt: "2026-12-28",
  hero: heroPhoto(
    "porsche-911-carrera-rs-27",
    { gallery: 0 },
    "Tampak belakang Porsche 911 Carrera RS 2.7 dengan ducktail ikonik dan tulisan Carrera.",
    "Ducktail Porsche 911 Carrera RS 2.7 (arsip PRV-005) dikembangkan untuk mengurangi gaya angkat di as belakang pada kecepatan tinggi.",
  ),
  intro: [
    "Pada kecepatan rendah, aerodinamika hampir tak terasa. Namun gaya aerodinamik sebanding dengan **kuadrat kecepatan**: ketika kecepatan berlipat dua, gaya yang dihasilkan udara menjadi sekitar empat kali lipat. [[ref:nasa-drag]] [[ref:nasa-dynamic-pressure]] Di situlah bentuk bodi, spoiler, dan lantai bawah mulai menentukan apakah mobil tetap stabil atau terasa ringan di kecepatan tinggi.",
    "Artikel ini membedakan tiga hal yang sering dicampur: **gaya angkat** (lift) yang mengangkat mobil, **downforce** yang menekannya ke jalan, dan **hambatan** (drag) yang melawan geraknya. Ketiganya berasal dari aliran udara yang sama. [[ref:nasa-lift]] [[ref:nasa-drag]]",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Downforce adalah gaya angkat yang dibalik arahnya",
      content: [
        p(
          "Setiap benda yang bergerak melalui udara mengalami gaya dari udara di sekelilingnya. Komponen gaya yang tegak lurus arah gerak disebut **gaya angkat** (lift); komponen yang sejajar dan melawan gerak disebut **hambatan** (drag). Pada pesawat, lift mengangkat ke atas. Pada mobil performa, insinyur merancang bentuk yang menghasilkan lift negatif — gaya ke bawah — yang disebut **downforce**. [[ref:nasa-lift]] [[ref:nasa-drag]] [[ref:f1-downforce]]",
        ),
        p(
          "Downforce menambah beban vertikal pada ban tanpa menambah massa kendaraan. Karena batas gesek ban sebanding dengan beban normal, ban dapat menyalurkan gaya belok dan gaya akselerasi lebih besar pada kecepatan tinggi. [[ref:ost-friction]] [[ref:f1-downforce]] Namun downforce tidak “gratis”: biasanya ia datang bersama kenaikan drag, dan terlalu banyak downforce di satu as dapat merusak keseimbangan. [[ref:f1-downforce]]",
        ),
        p(
          "NASA menjelaskan gaya angkat melalui dua sudut pandang yang saling melengkapi: perbedaan tekanan pada permukaan benda (hubungan Bernoulli) dan pembelokkan aliran udara yang menghasilkan gaya reaksi (hukum Newton). Untuk mobil, keduanya bekerja bersama. Udara yang dipercepat di bawah bodi cenderung bertekanan lebih rendah; sayap belakang membelokkan udara ke atas sehingga mendapat gaya reaksi ke bawah. [[ref:nasa-bernoulli]] [[ref:f1-downforce]]",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Di mana gaya aerodinamik dihasilkan",
      content: [
        p(
          "Diagram berikut menyederhanakan aliran udara di sekitar mobil menjadi garis-garis aliran. Perhatikan bahwa udara di bawah bodi dan udara di atas sayap belakang diperlakukan berbeda.",
        ),
        diagram("downforce-aero"),
        h("Komponen yang sering terlihat"),
        ul(
          "**Front splitter / bibir depan:** membentuk tepi depan aliran yang masuk ke kolong mobil. Karena wilayah bertekanan rendah di bawah bodi dapat menarik mobil ke bawah, bentuk tepi depan ikut memengaruhi seberapa efektif aliran bawah terbentuk. [[ref:f1-glossary-f-j]] [[ref:f1-downforce]]",
          "**Lantai datar (flat floor):** menjaga aliran di bawah bodi tetap teratur. Pada mobil balap, lantai dan diffuser dapat menghasilkan downforce besar tanpa sayap raksasa. [[ref:f1-glossary-f-j]] [[ref:f1-ground]]",
          "**Diffuser:** bagian belakang lantai yang mengatur kecepatan aliran udara yang keluar dari kolong. Menurut glosarium resmi Formula 1, semakin cepat aliran keluar, semakin rendah tekanan udara di bawah mobil, sehingga downforce bertambah. [[ref:f1-glossary-a-e]]",
          "**Sayap belakang (rear wing):** profil aerodinamik yang menghasilkan downforce seperti sayap pesawat yang dibalik arahnya. Sudut serang dan ukuran sayap yang lebih besar biasanya menambah downforce sekaligus drag; tim memilih ukuran berbeda untuk sirkuit yang menuntut downforce atau kecepatan puncak. [[ref:f1-downforce]]",
          "**Ducktail:** perluasan bodi di ujung belakang yang membantu mengurangi gaya angkat di as belakang; pada Porsche 911 Carrera RS 2.7, solusi ini lahir dari kebutuhan stabilitas kecepatan tinggi. [[ref:porsche-stories]] [[ref:porsche-newsroom]]",
        ),
        p(
          "Perlu dicatat: tidak semua “spoiler” adalah sayap yang menghasilkan downforce besar. Sebagian spoiler berfungsi mengatur aliran dan mengurangi lift, bukan menambah beban aerodinamik secara dramatis. Bentuk dan posisi menentukan fungsi, bukan namanya. [[ref:porsche-newsroom]]",
        ),
        h("Ground effect dan diffuser"),
        p(
          "Ground effect adalah pemanfaatan aliran di bawah bodi untuk menghasilkan downforce. Formula 1 mencatat bahwa Lotus 78 pada 1977 menunjukkan potensi membentuk lantai bawah agar seluruh sasis bekerja seperti satu sayap besar, lalu Lotus 79 pada 1978 memanfaatkannya dengan terowongan Venturi dan diffuser yang lebih halus. [[ref:f1-ground]] Dalam bahasa glosarium F1, terowongan Venturi menciptakan hisapan di bawah mobil yang menariknya ke permukaan lintasan. [[ref:f1-glossary-f-j]]",
        ),
        interpretation(
          "Penilaian editorial: nama komponen bukan resep performa",
          "Menurut pembacaan redaksi, menyebut “diffuser”, “splitter”, atau “sayap” tidak dengan sendirinya menjelaskan besar gaya yang dihasilkan. Fungsi aerodinamika ditentukan oleh bentuk, sudut, ketinggian bodi, dan interaksi dengan aliran lain. Karena itu artikel ini menjelaskan peran tiap komponen berdasarkan sumber teknis, tetapi tidak memberi angka downforce untuk kendaraan arsip yang tidak diuji secara publik.",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Gaya sebanding kecepatan kuadrat",
      content: [
        p(
          "NASA merumuskan gaya angkat dan gaya hambat dengan bentuk yang mirip. Keduanya sebanding dengan tekanan dinamis aliran, luas referensi, dan koefisien tak berdimensi yang ditentukan oleh bentuk serta sikap benda. [[ref:nasa-lift]] [[ref:nasa-drag]] Tekanan dinamis itu sendiri adalah [[tex:q = \\tfrac{1}{2}\\rho V^2]]. [[ref:nasa-dynamic-pressure]]",
        ),
        formula({
          name: "Gaya angkat / downforce",
          expression: "L = C_L \\left(\\dfrac{1}{2}\\rho V^2\\right) A",
          variables: [
            { symbol: "L", meaning: "gaya angkat; untuk downforce, arahnya ke bawah", unit: "N" },
            { symbol: "C_L", meaning: "koefisien angkat (negatif untuk downforce)", unit: "tanpa satuan" },
            { symbol: "\\rho", meaning: "densitas udara", unit: "kg/m³" },
            { symbol: "V", meaning: "kecepatan aliran relatif terhadap mobil", unit: "m/s" },
            { symbol: "A", meaning: "luas referensi, umumnya luas proyeksi depan atau luas sayap", unit: "m²" },
          ],
          note: "Bentuk ini mengikuti persamaan gaya angkat NASA, dengan [[tex:q = \\tfrac{1}{2}\\rho V^2]] sebagai tekanan dinamis. [[ref:nasa-lift]] [[ref:nasa-dynamic-pressure]] Nilai C_L dan A bergantung pada konvensi serta geometri kendaraan, sehingga angka downforce dari dua sumber hanya dapat dibandingkan bila definisi luas dan kondisinya sama.",
        }),
        formula({
          name: "Gaya hambat (drag)",
          expression: "D = C_D \\left(\\dfrac{1}{2}\\rho V^2\\right) A",
          variables: [
            { symbol: "D", meaning: "gaya hambat yang melawan arah gerak", unit: "N" },
            { symbol: "C_D", meaning: "koefisien hambat", unit: "tanpa satuan" },
            { symbol: "\\rho", meaning: "densitas udara", unit: "kg/m³" },
            { symbol: "V", meaning: "kecepatan relatif", unit: "m/s" },
            { symbol: "A", meaning: "luas referensi frontal", unit: "m²" },
          ],
          note: "Persamaan ini mengikuti rumus gaya hambat NASA. [[ref:nasa-drag]] Karena V dikuadratkan, menaikkan kecepatan dari 100 menjadi 200 km/jam meningkatkan tekanan dinamis sekitar empat kali lipat.",
        }),
        p(
          "Contoh aritmetika: model atmosfer NASA untuk permukaan laut memberi tekanan 101,29 kPa dan suhu 15,04 °C. Dengan konstanta gas 286,9 J/(kg·K), densitas udara yang dihitung dari persamaan keadaan adalah sekitar 1,225 kg/m³. [[ref:nasa-atmos]] Pada nilai itu, tekanan dinamis [[tex:q = \\tfrac{1}{2}\\rho V^2]] pada 30 m/s (sekitar 108 km/jam) adalah sekitar 551 Pa. Pada 60 m/s (sekitar 216 km/jam), nilainya sekitar 2.205 Pa — empat kali lipat. Itulah sebabnya stabilitas aerodinamika jauh lebih kritis pada kecepatan tinggi.",
        ),
        note(
          "Downforce bukan kekuatan magis",
          "Downforce hanya berguna bila ban masih dapat memanfaatkannya. Pada kecepatan sangat rendah, gaya ini kecil. Pada kecepatan tinggi, keseimbangan depan–belakang, ketinggian bodi, dan kondisi suspensi menentukan apakah mobil tetap dapat dikendalikan. [[ref:f1-downforce]]",
          "limitation",
        ),
      ],
    },
    {
      id: "penerapan",
      kicker: "04 / REAL-WORLD APPLICATION",
      heading: "Aerodinamika di arsip PROVENANCE",
      content: [
        application({
          title: "Porsche 911 Carrera RS 2.7 (PRV-005) — ducktail dan stabilitas",
          vehicleSlug: "porsche-911-carrera-rs-27",
          text: "Porsche mengembangkan spoiler belakang yang dikenal sebagai “ducktail” setelah menemukan bahwa mobil terlalu banyak mengalami lift pada kecepatan tinggi sehingga perilakunya tidak menentu. Ducktail mengurangi lift di as belakang dan meningkatkan stabilitas kecepatan tinggi. Porsche Newsroom menyebut 911 Carrera RS 2.7 sebagai model produksi seri pertama dengan spoiler depan dan belakang. [[ref:porsche-stories]] [[ref:porsche-newsroom]]",
          points: [
            "Target awal: mobil ringan untuk jalan raya dan lintasan balap. [[ref:porsche-newsroom]]",
            "Bobot Sport sekitar 960 kg menurut Porsche Stories; arsip PROVENANCE mencatat sekitar 975 kg untuk versi Sport.",
            "Nilai downforce dalam kg atau newton untuk mobil ini tidak tersedia di sumber yang dikutip: “Not verified”.",
          ],
        }),
        application({
          title: "Ferrari F40 (PRV-008) — sayap belakang besar dan bodi rendah",
          vehicleSlug: "ferrari-f40",
          text: "F40 memiliki sayap belakang besar yang terintegrasi dengan garis bodi dan bagian belakang yang lebar. Dalam konteks aerodinamika, sayap dan bentuk bodi tersebut menunjukkan bagaimana mobil performa tinggi menggabungkan bentuk, pendinginan, dan pengelolaan aliran udara. Angka koefisien hambat atau downforce F40 tidak tersedia di lembar arsip; jangan mengarangnya.",
        }),
        application({
          title: "Prinsip yang sama pada mobil harian",
          vehicleSlug: "toyota-supra-mk4",
          text: "Mobil sport jalan raya seperti Supra MK4 juga memakai bodi rendah dan pengelolaan aliran bawah, tetapi prioritasnya berbeda dengan mobil balap: stabilitas kecepatan tinggi, pendinginan, ruang kabin, dan efisiensi bahan bakar harus diseimbangkan. [[ref:f1-downforce]]",
        }),
        table({
          caption: "Membaca istilah aerodinamika",
          columns: ["Istilah", "Fungsi utama", "Efek samping / catatan"],
          rows: [
            ["Downforce", "Menambah beban vertikal pada ban", "Biasanya menambah drag; perlu keseimbangan depan–belakang"],
            ["Drag", "Melawan gerak maju", "Menaikkan kebutuhan tenaga, terutama pada kecepatan tinggi"],
            ["Lift", "Mengurangi beban vertikal", "Berbahaya bila berlebihan di satu as; mobil terasa ringan"],
            ["Ground effect", "Memanfaatkan aliran di bawah bodi", "Sensitif terhadap ketinggian bodi dan kondisi permukaan"],
            ["Diffuser", "Mengatur kecepatan aliran keluar; aliran lebih cepat menurunkan tekanan bawah", "Efektivitas bergantung pada geometri lantai dan aliran masuk"],
            ["Ducktail", "Mengurangi lift belakang dengan bentuk bodi", "Tidak sama dengan sayap balap besar; efeknya bergantung kecepatan"],
          ],
          note: "Ringkasan istilah merujuk penjelasan NASA untuk lift, drag, dan tekanan dinamis, glosarium F1 untuk diffuser dan ground effect, serta sumber Porsche untuk ducktail. [[ref:nasa-lift]] [[ref:nasa-drag]] [[ref:f1-glossary-a-e]] [[ref:f1-glossary-f-j]] [[ref:porsche-newsroom]]",
        }),
      ],
    },
    {
      id: "analogi",
      kicker: "05 / THE ANALOGY",
      heading: "Tangan di jendela mobil dan sayap pesawat kertas",
      content: [
        analogy({
          title: "Analogi: menjulurkan tangan di jendela",
          analogy:
            "Saat mobil melaju, julurkan tangan telapak menghadap ke bawah lalu miringkan. Anda merasakan tangan terdorong ke atas atau ke bawah, dan makin cepat mobil, makin kuat dorongannya. Miringkan lebih tajam, tangan juga terdorong ke belakang.",
          mapping:
            "Dorongan ke bawah = downforce. Dorongan ke belakang = drag. Kecepatan mobil = V dalam rumus gaya. Sudut kemiringan tangan = sudut serang / bentuk profil.",
          limit:
            "Tangan Anda bukan profil aerodinamik yang terkontrol, dan aliran di sekitar mobil jauh lebih rumit daripada aliran di sekitar tangan. Analogi ini tidak menjelaskan ground effect, tekanan di bawah bodi, atau interaksi aliran di bagian belakang mobil.",
        }),
        note(
          "Analogi tidak boleh menggantikan pengukuran",
          "Angka downforce dan drag hanya dapat dipastikan melalui pengujian terowongan angin, simulasi CFD yang tervalidasi, atau pengukuran lintasan. Artikel ini tidak memberikan angka untuk kendaraan arsip karena tidak ada sumbernya.",
          "limitation",
        ),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Mengapa keseimbangan lebih penting daripada downforce maksimum",
      content: [
        p(
          "Downforce yang sangat besar di as belakang tanpa cukup downforce di depan akan membuat setir terasa ringan dan mobil cenderung understeer. Sebaliknya, downforce depan berlebih dapat membuat bagian belakang kehilangan stabilitas. Karena itu insinyur aerodinamika berbicara tentang **keseimbangan aerodinamika** (aerodynamic balance), bukan sekadar total downforce.",
        ),
        p(
          "Ada pula trade-off dengan drag. Menambah sayap atau menaikkan sudut serang bisa menambah downforce, tetapi hambatan juga naik. Di lintasan dengan banyak lurus panjang, tim dapat memilih downforce lebih rendah agar kecepatan puncak lebih tinggi; di lintasan dengan banyak tikungan, downforce lebih besar dapat memberi kecepatan tikung lebih tinggi. Ini adalah keputusan setup, bukan angka universal. [[ref:f1-downforce]]",
        ),
        p(
          "Ketinggian bodi juga krusial. Aliran di bawah mobil sangat sensitif terhadap jarak ke tanah dan kemiringan bodi (rake). Perubahan ride height akibat beban, rem, atau kompresi suspensi dapat mengubah karakter aerodinamika secara signifikan. [[ref:f1-ground]] [[ref:f1-glossary-f-j]]",
        ),
        interpretation(
          "Penilaian editorial: downforce maksimum bukan tujuan akhir",
          "Menurut penilaian redaksi, mobil dengan downforce puncak lebih besar belum tentu lebih cepat di lintasan nyata. Keseimbangan depan–belakang, drag di lurus panjang, dan konsistensi di bawah perubahan ketinggian bodi sering lebih menentukan. Ini adalah interpretasi editorial atas trade-off yang dijelaskan sumber F1, bukan klaim tentang hasil pengukuran kendaraan arsip tertentu.",
        ),
        glossary(
          {
            term: "Lift",
            definition: "Komponen gaya aerodinamik yang tegak lurus arah gerak; pada mobil dapat mengangkat atau menekan bodi. [[ref:nasa-lift]]",
          },
          {
            term: "Downforce",
            definition: "Gaya aerodinamik ke bawah yang menambah beban vertikal ban. [[ref:f1-downforce]]",
          },
          {
            term: "Drag",
            definition: "Gaya aerodinamik yang melawan arah gerak kendaraan. [[ref:nasa-drag]]",
          },
          {
            term: "Ground effect",
            definition: "Efek aerodinamik berupa hisapan di bawah mobil yang meningkatkan downforce, dalam F1 diciptakan oleh terowongan Venturi. [[ref:f1-glossary-f-j]]",
          },
          {
            term: "Diffuser",
            definition: "Bagian belakang lantai yang mengatur kecepatan aliran keluar; aliran lebih cepat menurunkan tekanan di bawah mobil dan menambah downforce. [[ref:f1-glossary-a-e]]",
          },
          {
            term: "Aerodynamic balance",
            definition: "Perbandingan kontribusi downforce di as depan dan belakang yang memengaruhi keseimbangan setir.",
          },
        ),
      ],
    },
    {
      id: "poin-kunci",
      kicker: "07 / KEY TAKEAWAYS",
      heading: "Yang perlu diingat",
      content: [
        keyTakeaways(
          "Downforce adalah lift negatif: gaya aerodinamik yang menekan mobil ke jalan. [[ref:f1-downforce]]",
          "Gaya angkat dan hambatan sebanding dengan kecepatan kuadrat, jadi efeknya melonjak pada kecepatan tinggi. [[ref:nasa-drag]] [[ref:nasa-dynamic-pressure]]",
          "Sayap belakang menghasilkan downforce seperti sayap pesawat yang dibalik; lantai bawah dan diffuser memanfaatkan perbedaan tekanan. [[ref:f1-downforce]] [[ref:f1-glossary-a-e]]",
          "Ducktail Porsche 911 Carrera RS 2.7 dirancang untuk mengurangi lift belakang dan meningkatkan stabilitas kecepatan tinggi. [[ref:porsche-stories]]",
          "Downforce selalu berkompromi dengan drag; keseimbangan depan–belakang lebih penting daripada angka total. [[ref:f1-downforce]]",
          "Angka downforce spesifik untuk kendaraan arsip tidak tersedia dan tidak boleh dikarang.",
        ),
      ],
    },
  ],
  relatedArticles: ["torsi-vs-tenaga", "monocoque-body-on-frame-space-frame", "homologasi-balap-group-a"],
  relatedVehicles: [
    { slug: "porsche-911-carrera-rs-27", reason: "Ducktail yang dikembangkan untuk mengurangi lift belakang." },
    { slug: "ferrari-f40", reason: "Sayap belakang besar dan bodi rendah pada supercar twin-turbo." },
    { slug: "lamborghini-countach", reason: "Bodi baji rendah yang menjadi ikon desain aerodinamika 1970-an." },
  ],
  references: [
    ref("nasa-lift", {
      title: "Lift Equation",
      authorOrOrganization: "NASA Glenn Research Center",
      publisher: "NASA",
      accessedAt: "2026-12-28",
      url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/",
      referenceType: "Institutional Source",
    }),
    ref("nasa-drag", {
      title: "Drag Equation",
      authorOrOrganization: "NASA Glenn Research Center",
      publisher: "NASA",
      accessedAt: "2026-12-28",
      url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/",
      referenceType: "Institutional Source",
    }),
    ref("nasa-bernoulli", {
      title: "Bernoulli and Newton",
      authorOrOrganization: "NASA Glenn Research Center",
      publisher: "NASA",
      accessedAt: "2026-12-28",
      url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/bernoulli-and-newton/",
      referenceType: "Institutional Source",
    }),
    ref("nasa-dynamic-pressure", {
      title: "Dynamic Pressure",
      authorOrOrganization: "NASA Glenn Research Center",
      publisher: "NASA",
      accessedAt: "2026-12-28",
      url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/dynamic-pressure/",
      referenceType: "Institutional Source",
    }),
    ref("nasa-atmos", {
      title: "Earth Atmosphere Model — Metric Units",
      authorOrOrganization: "NASA Glenn Research Center",
      publisher: "NASA",
      accessedAt: "2026-12-28",
      url: "https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html",
      referenceType: "Institutional Source",
    }),
    ref("ost-friction", {
      title: "University Physics Volume 1 — 6.2 Friction",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-28",
      url: "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
      referenceType: "Book",
    }),
    ref("porsche-stories", {
      title: "Porsche 911 Carrera RS 2.7: the car behind the ducktail",
      authorOrOrganization: "Porsche",
      publisher: "Porsche Stories",
      publicationDate: "2022-11-16",
      accessedAt: "2026-12-28",
      url: "https://www.porsche.com/stories/innovation/gamechanger-porsche-911-carrera-rs-27",
      referenceType: "Official Documentation",
    }),
    ref("porsche-newsroom", {
      title: "Fifty years of the Porsche 911 Carrera RS 2.7 — ‘Germany’s fastest sports car’",
      authorOrOrganization: "Porsche Newsroom",
      publisher: "Porsche",
      publicationDate: "2022",
      accessedAt: "2026-12-28",
      url: "https://newsroom.porsche.com/en/2022/history/porsche-50-years-911-carrera-rs-2-7-germanys-fastest-sports-car-28486.html",
      referenceType: "Official Documentation",
    }),
    ref("f1-glossary-a-e", {
      title: "F1 Glossary — A to E (Diffuser, Downforce)",
      authorOrOrganization: "Formula 1",
      publisher: "Formula One World Championship Limited",
      accessedAt: "2026-12-28",
      url: "https://www.formula1.com/en/latest/article/f1-glossary-a-e.1MFONigMlQSbSQtpP7YCy2",
      referenceType: "Official Documentation",
    }),
    ref("f1-glossary-f-j", {
      title: "F1 Glossary — F to J (Ground Effect)",
      authorOrOrganization: "Formula 1",
      publisher: "Formula One World Championship Limited",
      accessedAt: "2026-12-28",
      url: "https://www.formula1.com/en/latest/article/f1-glossary-f-j.2g6grJVxT6dFCDpSmgoCQX",
      referenceType: "Official Documentation",
    }),
    ref("f1-ground", {
      title: "Re-writing the F1 rule book — Part 1: From wing cars to flat bottoms",
      authorOrOrganization: "Formula 1",
      publisher: "Formula One World Championship Limited",
      publicationDate: "2018-05-01",
      accessedAt: "2026-12-28",
      url: "https://www.formula1.com/en/latest/article/re-writing-the-f1-rule-book-part-1-from-wing-cars-to-flat-bottoms.EJZ73Lnn0c6EgcMKMAWOU",
      referenceType: "Official Documentation",
    }),
    ref("f1-downforce", {
      title: "F1 Explains: Downforce and why F1 cars have wings — with McLaren Aero Specialist Emel Cankaya",
      authorOrOrganization: "Formula 1",
      publisher: "Formula One World Championship Limited",
      publicationDate: "2024-10-11",
      accessedAt: "2026-12-28",
      url: "https://www.formula1.com/en/latest/article/f1-explains-downforce-and-why-f1-cars-have-wings-with-mclaren-aero.10xj8CJPz8s7CmwfoyWmCU",
      referenceType: "Official Documentation",
    }),
  ],
};
