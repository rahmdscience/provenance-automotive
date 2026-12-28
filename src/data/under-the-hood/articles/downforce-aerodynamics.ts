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
  updatedAt: "2026-12-23",
  hero: heroPhoto(
    "porsche-911-carrera-rs-27",
    { gallery: 0 },
    "Tampak belakang Porsche 911 Carrera RS 2.7 dengan ducktail ikonik dan tulisan Carrera.",
    "Ducktail Porsche 911 Carrera RS 2.7 (arsip PRV-005) dikembangkan untuk mengurangi gaya angkat di as belakang pada kecepatan tinggi.",
  ),
  intro: [
    "Pada kecepatan rendah, aerodinamika hampir tak terasa. Namun gaya aerodinamik sebanding dengan **kuadrat kecepatan**: ketika kecepatan berlipat dua, gaya yang dihasilkan udara menjadi sekitar empat kali lipat. Di situlah bentuk bodi, spoiler, dan lantai bawah mulai menentukan apakah mobil tetap stabil atau terasa ringan di kecepatan tinggi.",
    "Artikel ini membedakan tiga hal yang sering dicampur: **gaya angkat** (lift) yang mengangkat mobil, **downforce** yang menekannya ke jalan, dan **hambatan** (drag) yang melawan geraknya. Ketiganya berasal dari aliran udara yang sama.",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Downforce adalah gaya angkat yang dibalik arahnya",
      content: [
        p(
          "Setiap benda yang bergerak melalui udara mengalami gaya dari udara di sekelilingnya. Komponen gaya yang tegak lurus arah gerak disebut **gaya angkat** (lift); komponen yang sejajar dan melawan gerak disebut **hambatan** (drag). Pada pesawat, lift mengangkat ke atas. Pada mobil performa, insinyur merancang bentuk yang menghasilkan lift negatif — gaya ke bawah — yang disebut **downforce**.",
        ),
        p(
          "Downforce menambah beban vertikal pada ban tanpa menambah massa kendaraan. Karena gaya gesek ban sebanding dengan beban normal, ban dapat menyalurkan gaya belok dan gaya akselerasi lebih besar pada kecepatan tinggi. Namun downforce tidak “gratis”: biasanya ia datang bersama kenaikan drag, dan terlalu banyak downforce di satu as dapat merusak keseimbangan.",
        ),
        p(
          "NASA menjelaskan gaya angkat melalui dua sudut pandang yang saling melengkapi: perbedaan tekanan pada permukaan benda (hubungan Bernoulli) dan pembelokkan aliran udara yang menghasilkan gaya reaksi (hukum Newton). Untuk mobil, keduanya bekerja bersama. Udara yang dipercepat di bawah bodi cenderung bertekanan lebih rendah; sayap belakang membelokkan udara ke atas sehingga mendapat gaya reaksi ke bawah. [[ref:nasa-bernoulli]]",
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
          "**Front splitter / bibir depan:** membantu mengarahkan aliran dan menurunkan tekanan di bawah ujung depan; juga bisa memperbesar hambatan.",
          "**Lantai datar (flat floor):** menjaga aliran di bawah bodi tetap teratur. Pada mobil balap, lantai dan diffuser dapat menghasilkan downforce besar tanpa sayap raksasa.",
          "**Diffuser:** saluran melebar di bagian belakang lantai yang memperlambat dan menaikkan tekanan udara keluar, membantu menarik aliran dari bawah bodi.",
          "**Sayap belakang (rear wing):** profil aerodinamik yang membelokkan udara ke atas, menghasilkan gaya ke bawah pada struktur yang terhubung ke bodi. Sudut serang yang lebih besar biasanya menambah downforce sekaligus drag.",
          "**Ducktail:** perluasan bodi di ujung belakang yang membantu mengurangi gaya angkat di as belakang; pada Porsche 911 Carrera RS 2.7, solusi ini lahir dari kebutuhan stabilitas kecepatan tinggi. [[ref:porsche-stories]]",
        ),
        p(
          "Perlu dicatat: tidak semua “spoiler” adalah sayap yang menghasilkan downforce besar. Sebagian spoiler berfungsi mengatur aliran dan mengurangi lift, bukan menambah beban aerodinamik secara dramatis. Bentuk dan posisi menentukan fungsi, bukan namanya.",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Gaya sebanding kecepatan kuadrat",
      content: [
        p(
          "NASA merumuskan gaya angkat dan gaya hambat dengan bentuk yang mirip. Keduanya sebanding dengan tekanan dinamis aliran, luas referensi, dan koefisien tak berdimensi yang ditentukan oleh bentuk serta sikap benda. [[ref:nasa-lift]] [[ref:nasa-drag]]",
        ),
        formula({
          name: "Gaya angkat / downforce",
          expression: "L = C_L · (1/2 ρ V²) · A",
          variables: [
            { symbol: "L", meaning: "gaya angkat; untuk downforce, arahnya ke bawah", unit: "N" },
            { symbol: "C_L", meaning: "koefisien angkat (negatif untuk downforce)", unit: "tanpa satuan" },
            { symbol: "ρ", meaning: "densitas udara", unit: "kg/m³" },
            { symbol: "V", meaning: "kecepatan aliran relatif terhadap mobil", unit: "m/s" },
            { symbol: "A", meaning: "luas referensi, umumnya luas proyeksi depan atau luas sayap", unit: "m²" },
          ],
          note: "Nilai C_L dan A bergantung pada konvensi serta geometri kendaraan. Karena itu angka downforce dari dua sumber hanya dapat dibandingkan bila definisi luas dan kondisinya sama.",
        }),
        formula({
          name: "Gaya hambat (drag)",
          expression: "D = C_D · (1/2 ρ V²) · A",
          variables: [
            { symbol: "D", meaning: "gaya hambat yang melawan arah gerak", unit: "N" },
            { symbol: "C_D", meaning: "koefisien hambat", unit: "tanpa satuan" },
            { symbol: "ρ", meaning: "densitas udara", unit: "kg/m³" },
            { symbol: "V", meaning: "kecepatan relatif", unit: "m/s" },
            { symbol: "A", meaning: "luas referensi frontal", unit: "m²" },
          ],
          note: "Karena V dikuadratkan, menaikkan kecepatan dari 100 menjadi 200 km/jam meningkatkan tekanan dinamis sekitar empat kali lipat.",
        }),
        p(
          "Contoh aritmetika: pada permukaan laut dengan ρ sekitar 1,225 kg/m³, tekanan dinamis 1/2 ρ V² pada 30 m/s (sekitar 108 km/jam) adalah sekitar 551 Pa. Pada 60 m/s (sekitar 216 km/jam), nilainya sekitar 2.205 Pa — empat kali lipat. Itulah sebabnya stabilitas aerodinamika jauh lebih kritis pada kecepatan tinggi.",
        ),
        note(
          "Downforce bukan kekuatan magis",
          "Downforce hanya berguna bila ban masih dapat memanfaatkannya. Pada kecepatan sangat rendah, gaya ini kecil. Pada kecepatan tinggi, keseimbangan depan–belakang, ketinggian bodi, dan kondisi suspensi menentukan apakah mobil tetap dapat dikendalikan.",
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
            "Target awal: mobil ringan untuk jalan raya dan lintasan balap.",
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
          text: "Mobil sport jalan raya seperti Supra MK4 juga memakai bodi rendah dan pengelolaan aliran bawah, tetapi prioritasnya berbeda dengan mobil balap: stabilitas kecepatan tinggi, pendinginan, ruang kabin, dan efisiensi bahan bakar harus diseimbangkan.",
        }),
        table({
          caption: "Membaca istilah aerodinamika",
          columns: ["Istilah", "Fungsi utama", "Efek samping / catatan"],
          rows: [
            ["Downforce", "Menambah beban vertikal pada ban", "Biasanya menambah drag; perlu keseimbangan depan–belakang"],
            ["Drag", "Melawan gerak maju", "Menaikkan kebutuhan tenaga, terutama pada kecepatan tinggi"],
            ["Lift", "Mengurangi beban vertikal", "Berbahaya bila berlebihan di satu as; mobil terasa ringan"],
            ["Ground effect", "Memanfaatkan aliran di bawah bodi", "Sensitif terhadap ketinggian bodi dan kondisi permukaan"],
            ["Diffuser", "Membantu aliran bawah keluar dan menurunkan tekanan", "Efektivitas bergantung pada geometri lantai dan aliran masuk"],
            ["Ducktail", "Mengurangi lift belakang dengan bentuk bodi", "Tidak sama dengan sayap balap besar; efeknya bergantung kecepatan"],
          ],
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
          "Ada pula trade-off dengan drag. Menambah sayap atau menaikkan sudut serang bisa menambah downforce, tetapi hambatan juga naik. Di lintasan dengan banyak lurus panjang, tim dapat memilih downforce lebih rendah agar kecepatan puncak lebih tinggi; di lintasan dengan banyak tikungan, downforce lebih besar dapat memberi kecepatan tikung lebih tinggi. Ini adalah keputusan setup, bukan angka universal.",
        ),
        p(
          "Ketinggian bodi juga krusial. Aliran di bawah mobil sangat sensitif terhadap jarak ke tanah dan kemiringan bodi (rake). Perubahan ride height akibat beban, rem, atau kompresi suspensi dapat mengubah karakter aerodinamika secara signifikan.",
        ),
        glossary(
          {
            term: "Lift",
            definition: "Komponen gaya aerodinamik yang tegak lurus arah gerak; pada mobil dapat mengangkat atau menekan bodi.",
          },
          {
            term: "Downforce",
            definition: "Gaya aerodinamik ke bawah yang menambah beban vertikal ban.",
          },
          {
            term: "Drag",
            definition: "Gaya aerodinamik yang melawan arah gerak kendaraan.",
          },
          {
            term: "Ground effect",
            definition: "Efek aerodinamik yang dipengaruhi kedekatan bodi atau lantai dengan permukaan jalan.",
          },
          {
            term: "Diffuser",
            definition: "Saluran melebar di bawah bagian belakang mobil yang membantu memperlambat aliran dan menurunkan tekanan.",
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
          "Downforce adalah lift negatif: gaya aerodinamik yang menekan mobil ke jalan.",
          "Gaya angkat dan hambatan sebanding dengan kecepatan kuadrat, jadi efeknya melonjak pada kecepatan tinggi.",
          "Sayap belakang membelokkan udara ke atas dan mendapat reaksi ke bawah; lantai bawah dan diffuser memanfaatkan perbedaan tekanan.",
          "Ducktail Porsche 911 Carrera RS 2.7 dirancang untuk mengurangi lift belakang dan meningkatkan stabilitas kecepatan tinggi.",
          "Downforce selalu berkompromi dengan drag; keseimbangan depan–belakang lebih penting daripada angka total.",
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
      accessedAt: "2026-12-23",
      url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/",
      referenceType: "Institutional Source",
    }),
    ref("nasa-drag", {
      title: "Drag Equation",
      authorOrOrganization: "NASA Glenn Research Center",
      publisher: "NASA",
      accessedAt: "2026-12-23",
      url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/",
      referenceType: "Institutional Source",
    }),
    ref("nasa-bernoulli", {
      title: "Bernoulli and Newton",
      authorOrOrganization: "NASA Glenn Research Center",
      publisher: "NASA",
      accessedAt: "2026-12-23",
      url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/bernoulli-and-newton/",
      referenceType: "Institutional Source",
    }),
    ref("porsche-stories", {
      title: "Porsche 911 Carrera RS 2.7: the car behind the ducktail",
      authorOrOrganization: "Porsche",
      publisher: "Porsche Stories",
      publicationDate: "2022-11-16",
      accessedAt: "2026-12-23",
      url: "https://www.porsche.com/stories/innovation/gamechanger-porsche-911-carrera-rs-27",
      referenceType: "Official Documentation",
    }),
    ref("porsche-newsroom", {
      title: "Fifty years of the Porsche 911 Carrera RS 2.7 — ‘Germany’s fastest sports car’",
      authorOrOrganization: "Porsche Newsroom",
      publisher: "Porsche",
      publicationDate: "2022",
      accessedAt: "2026-12-23",
      url: "https://newsroom.porsche.com/en/2022/history/porsche-50-years-911-carrera-rs-2-7-germanys-fastest-sports-car-28486.html",
      referenceType: "Official Documentation",
    }),
  ],
};
