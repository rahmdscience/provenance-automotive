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
  steps,
  table,
  ul,
} from "../helpers";

export const discBrakes: KnowledgeArticle = {
  id: "UTH-010",
  slug: "rem-cakram-hidraulik",
  title: "Rem Cakram Hidraulik: Mengubah Gerak Menjadi Panas",
  subtitle:
    "Dari pedal ke kaliper: bagaimana tekanan minyak rem, gesekan kampas, dan pendinginan cakram menghentikan mobil — serta mengapa ban tetap menentukan jarak berhenti.",
  excerpt:
    "Panduan engineering tentang rem cakram hidraulik: hukum Pascal, energi kinetik, gesekan, ventilasi cakram, brake fade, dan contoh rem tanpa servo pada Ferrari F40.",
  category: "automotive-engineering",
  subcategory: "Pengereman",
  tags: ["Rem Cakram", "Hidraulika", "Kaliper", "Cakram Berventilasi", "Gesekan", "Ferrari F40"],
  searchTerms: [
    "disc brake",
    "brake",
    "hydraulic brake",
    "caliper",
    "rotor",
    "brake pad",
    "master cylinder",
    "brake fluid",
    "Pascal's principle",
    "pascal",
    "friction",
    "kinetic energy",
    "brake fade",
    "ventilated disc",
    "cross-drilled",
    "unsprung mass",
    "Ferrari F40 brakes",
  ],
  difficulty: "Beginner",
  contentType: "Engineering File",
  status: "published",
  featured: false,
  order: 10,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-26",
  hero: heroPhoto(
    "ferrari-f40",
    { gallery: 4 },
    "Detail roda Ferrari F40 dengan mur tengah.",
    "Detail roda Ferrari F40 (arsip PRV-008). Di balik roda ini, F40 memakai rem cakram berventilasi yang dibor (cross-drilled) tanpa bantuan servo menurut Ferrari.",
  ),
  intro: [
    "Mobil yang melaju membawa energi gerak. Untuk berhenti, energi itu tidak hilang — ia harus diubah menjadi bentuk lain, terutama **panas**. Rem cakram melakukan tepat itu: kampas rem menjepit cakram yang berputar bersama roda, gesekan memperlambat putaran, dan panas dilepaskan ke udara.",
    "Memahami rem cakram berarti memahami tiga sistem yang bekerja bersama: **sistem hidraulik** yang meneruskan dan memperbesar gaya dari pedal, **pasangan gesek** kampas–cakram yang mengubah energi gerak menjadi panas, dan **ban** yang menjadi satu-satunya kontak antara mobil dan jalan. Jika salah satunya melewati batas, pengereman tidak lagi optimal.",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Tiga tugas rem: memperlambat, membuang panas, tetap terkendali",
      content: [
        p(
          "Rem cakram terdiri dari **cakram (rotor)** yang berputar bersama roda dan **kampas rem** yang dipasang pada **kaliper**. Ketika pengemudi menekan pedal, tekanan hidraulik mendorong piston kaliper sehingga kampas menjepit cakram dari kedua sisi. Gesekan antara kampas dan cakram memperlambat putaran roda. [[ref:akebono-disc]]",
        ),
        p(
          "Akebono menjelaskan bahwa gesekan tersebut mengubah energi kinetik menjadi energi termal. Karena komponen utama rem cakram terpapar atmosfer, panas dapat dibuang dengan efisien. Sifat ini mengurangi **brake fade** — penurunan performa pengereman akibat panas — dan ketahanan terhadap **water fade** ketika air mengurangi gaya pengereman. [[ref:akebono-disc]]",
        ),
        p(
          "Sistem hidrauliknya bekerja seperti sistem fluida tertutup. Tekanan dari silinder master diteruskan melalui selang dan pipa rem menuju kaliper di roda. Laporan NHTSA tentang sistem pengereman hidraulik konvensional mendokumentasikan arsitektur dasar ini: pedal, booster, silinder master, saluran fluida, dan aktuator rem di roda. [[ref:nhtsa-brake]]",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Dari kaki ke kampas",
      content: [
        p(
          "Diagram berikut menyederhanakan sistem rem cakram hidraulik. Perhatikan bahwa fluida tidak menciptakan gaya; fluida **meneruskan tekanan** dari silinder master ke piston kaliper. Gaya akhir di kampas adalah tekanan fluida dikalikan luas piston kaliper.",
        ),
        diagram("disc-brake-hydraulics"),
        steps(
          [
            {
              title: "Pedal ditekan",
              text: "Kaki pengemudi memberi gaya pada pedal. Pedal berfungsi sebagai tuas yang mengubah gaya dan jarak gerak menjadi gaya pada pushrod silinder master.",
            },
            {
              title: "Booster dan silinder master",
              text: "Pada banyak mobil, brake booster memakai vakum atau tekanan untuk memperbesar gaya pedal. Pushrod mendorong piston di dalam silinder master, menekan minyak rem.",
            },
            {
              title: "Tekanan diteruskan",
              text: "Minyak rem yang praktis tidak dapat dimampatkan meneruskan tekanan melalui pipa dan selang ke kaliper. Sesuai prinsip Pascal, kenaikan tekanan diteruskan hampir merata ke seluruh fluida.",
            },
            {
              title: "Piston kaliper mendorong kampas",
              text: "Tekanan fluida mendorong piston kaliper. Piston mendorong kampas rem ke arah cakram. Pada kaliper floating, kaliper dapat bergeser sehingga satu atau beberapa piston cukup untuk menjepit kedua sisi.",
            },
            {
              title: "Gesekan mengubah gerak menjadi panas",
              text: "Kampas menjepit cakram yang berputar. Gesekan menghasilkan torsi pengereman yang memperlambat roda; energi kinetik berubah menjadi panas pada kampas dan cakram, lalu dilepaskan ke udara.",
            },
          ],
          "Lima tahap pengereman hidraulik",
        ),
        h("Kaliper floating dan opposed-piston"),
        ul(
          "**Tipe floating (sliding pin):** piston berada di satu sisi cakram. Saat piston mendorong kampas, gaya reaksi menggeser kaliper sehingga kampas di sisi lain ikut menjepit cakram. Akebono menyebutnya juga tipe sliding pin.",
          "**Tipe opposed-piston:** piston terdapat di kedua sisi cakram. Kaliper tidak perlu menggeser; dua sisi kampas didorong langsung oleh piston masing-masing.",
        ),
        p(
          "Jenis kaliper tidak dengan sendirinya menentukan kualitas pengereman. Kekakuan kaliper, luas piston, bahan kampas, luas kontak, dan pendinginan cakram sama pentingnya. Angka \"jumlah piston\" saja bukan ukuran mutlak kemampuan rem.",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Energi kinetik, tekanan, dan gesekan",
      content: [
        p(
          "Energi gerak yang harus dibuang rem sebanding dengan massa kendaraan dan **kuadrat kecepatan**. Artinya, melaju dua kali lebih cepat berarti rem harus membuang sekitar empat kali lebih banyak energi untuk berhenti pada kondisi yang sama. [[ref:ost-kinetic]]",
        ),
        formula({
          name: "Energi kinetik kendaraan",
          expression: "E_k = 1/2 · m · v²",
          variables: [
            { symbol: "E_k", meaning: "energi kinetik", unit: "J" },
            { symbol: "m", meaning: "massa kendaraan", unit: "kg" },
            { symbol: "v", meaning: "kecepatan kendaraan", unit: "m/s" },
          ],
          note: "Massa yang lebih besar atau kecepatan yang lebih tinggi menaikkan energi yang harus diubah menjadi panas oleh rem. Kendaraan lebih berat juga membutuhkan gaya pengereman lebih besar untuk perlambatan yang sama.",
        }),
        formula({
          name: "Tekanan fluida hidraulik",
          expression: "p = F / A",
          variables: [
            { symbol: "p", meaning: "tekanan fluida", unit: "Pa" },
            { symbol: "F", meaning: "gaya yang diberikan pada penampang fluida", unit: "N" },
            { symbol: "A", meaning: "luas penampang", unit: "m²" },
          ],
          note: "Jika luas piston di silinder master kecil dan luas piston kaliper lebih besar, gaya yang sama menghasilkan tekanan yang sama, tetapi gaya pada piston kaliper menjadi lebih besar sebanding luasnya. Prinsip ini dikenal sebagai prinsip Pascal.",
        }),
        formula({
          name: "Gaya gesek dan torsi pengereman pada cakram",
          expression: "F_gesek = μ · N        τ_rem ≈ F_gesek · r_efektif",
          variables: [
            { symbol: "F_gesek", meaning: "gaya gesek total antara kampas dan cakram", unit: "N" },
            { symbol: "μ", meaning: "koefisien gesek efektif kampas–cakram", unit: "tanpa satuan" },
            { symbol: "N", meaning: "gaya normal yang menjepit cakram", unit: "N" },
            { symbol: "τ_rem", meaning: "torsi pengereman pada roda", unit: "N·m" },
            { symbol: "r_efektif", meaning: "jari-jari efektif tempat gaya gesek bekerja", unit: "m" },
          ],
          note: "Pendekatan sederhana ini bergantung pada μ yang tidak konstan terhadap suhu, kecepatan, dan tekanan. Cakram yang lebih besar menaikkan r_efektif, tetapi juga bisa menambah massa tak terpegas.",
        }),
        p(
          "Gaya gesek kampas–cakram harus disalurkan ke jalan melalui ban. Untuk pendekatan sederhana, gaya gesek ban terhadap jalan dibatasi oleh koefisien gesek dan beban normal ban; [[ref:ost-friction]] saat mengerem, sebagian beban kendaraan berpindah ke as depan, sehingga ban depan biasanya dapat menyalurkan gaya lebih besar. Namun batas akhir jarak berhenti tetap ditentukan oleh cengkeraman ban dan kondisi permukaan, bukan hanya oleh ukuran rem.",
        ),
        p(
          "Panas yang timbul dari energi kinetik menaikkan suhu kampas dan cakram. Sebagian panas diserap material, sebagian dihantarkan ke hub dan udara, dan sebagian diradiasikan. Bila laju panas yang masuk melebihi kemampuan pembuangan, suhu terus naik dan karakteristik gesekan kampas dapat berubah — inilah salah satu mekanisme brake fade.",
        ),
        note(
          "Rem tidak menghentikan mobil sendirian",
          "Gaya pengereman yang dapat dipakai dibatasi oleh cengkeraman ban. Rem yang sangat kuat dapat mengunci roda bila tidak ada pengaturan, tetapi gaya perlambatan maksimum di jalan tetap dibatasi gesekan ban–permukaan. Pada mobil dengan ban sama, rem yang lebih besar terutama membantu ketahanan panas dan konsistensi, bukan memendekkan jarak berhenti tanpa batas.",
          "limitation",
        ),
      ],
    },
    {
      id: "penerapan",
      kicker: "04 / REAL-WORLD APPLICATION",
      heading: "Rem pada Ferrari F40 dan pelajaran desainnya",
      content: [
        application({
          title: "Ferrari F40 (PRV-008) — cakram berventilasi cross-drilled tanpa servo",
          vehicleSlug: "ferrari-f40",
          text: "Ferrari mencatat F40 memakai **rem cakram berventilasi yang dibor (cross-drilled ventilated disc brakes)** dan menyebutnya memberikan daya henti yang luar biasa **tanpa bantuan servo (unassisted)**. Suspensi double wishbone independen di keempat roda membantu menjaga roda tetap terhubung dengan jalan saat pengereman keras. [[ref:ferrari-f40]]",
          points: [
            "Tanpa brake booster, gaya pedal harus dihasilkan oleh kaki pengemudi; karakter pedal terasa lebih langsung dan berat.",
            "Cakram berventilasi memiliki saluran udara di dalam cakram untuk membantu pendinginan. Lubang bor pada cakram cross-drilled membantu gas dan air keluar dari permukaan gesek, tetapi juga dapat menjadi titik konsentrasi tegangan.",
            "F40 adalah contoh bahwa kendaraan performa tinggi menuntut kompromi antara bobot, kekuatan pedal, pendinginan, dan keandalan.",
          ],
        }),
        table({
          caption: "Komponen utama rem cakram dan fungsinya",
          columns: ["Komponen", "Fungsi", "Catatan desain"],
          rows: [
            ["Pedal rem", "Mengubah gaya kaki menjadi gaya pada pushrod", "Rasio tuas menentukan jarak dan gaya pedal"],
            ["Brake booster", "Memperbesar gaya pedal dengan bantuan vakum atau tekanan", "Tidak selalu ada; F40 disebut tanpa servo oleh Ferrari"],
            ["Silinder master", "Mengubah gaya pushrod menjadi tekanan fluida", "Ukuran bore memengaruhi tekanan dan langkah pedal"],
            ["Minyak rem", "Meneruskan tekanan ke kaliper", "Harus memiliki titik didih tinggi dan tidak dimampatkan"],
            ["Kaliper", "Menahan dan mendorong piston ke kampas", "Floating atau opposed-piston; kekakuan penting"],
            ["Kampas rem", "Menggesek cakram untuk menghasilkan torsi pengereman", "Koefisien gesek berubah terhadap suhu"],
            ["Cakram (rotor)", "Berputar bersama roda; menyerap dan membuang panas", "Dapat solid, berventilasi, atau dibor; massa tak terpegas"],
          ],
          note: "Tabel bersifat umum. Spesifikasi rem untuk kendaraan arsip lainnya tidak dicantumkan karena tidak tersedia seragam di sumber arsip; nilai seperti diameter cakram atau jumlah piston ditulis \"Not available\" bila tidak ada sumber.",
        }),
        h("Mengapa pendinginan penting"),
        p(
          "Cakram berventilasi memiliki dua lapisan disk dengan sirip di antaranya, membentuk saluran udara. Saat roda berputar, udara mengalir melalui saluran ini dan membawa panas keluar. Menurut Akebono, sifat pendinginan ini mengurangi brake fade. Karena itu cakram berventilasi umum dijumpai pada mobil yang lebih berat atau berperforma tinggi. [[ref:akebono-disc]]",
        ),
      ],
    },
    {
      id: "analogi",
      kicker: "05 / THE ANALOGY",
      heading: "Sepeda dengan rem pelek",
      content: [
        analogy({
          title: "Analogi: rem pelek sepeda",
          analogy:
            "Saat mengerem sepeda, tuas rem menarik kabel yang menjepit bantalan ke pelek yang berputar. Pelek adalah \"cakram\" Anda; bantalan adalah \"kampas\"; tuas dan kabel adalah \"sistem hidraulik\". Setelah beberapa kali pengereman panjang di turunan, pelek dan bantalan menjadi panas dan daya rem bisa menurun.",
          mapping:
            "Pelek berputar = cakram berputar bersama roda. Bantalan = kampas rem. Tuas rem = pedal rem. Kabel = jalur fluida (pada mobil, minyak rem meneruskan tekanan). Panas pada pelek = energi kinetik yang berubah menjadi panas.",
          limit:
            "Kabel rem sepeda dapat memanjang dan tidak meneruskan tekanan seperti fluida; rem sepeda juga tidak memakai silinder master, brake booster, atau minyak rem. Sepeda jauh lebih ringan sehingga energi yang harus dibuang jauh lebih kecil. Analogi ini membantu memahami konversi energi dan pendinginan, bukan hukum Pascal atau desain kaliper.",
        }),
        note(
          "Mengapa rem tidak \"mengunci\" seenaknya",
          "Bila rem mengerem terlalu keras hingga ban kehilangan cengkeraman, roda terkunci dan mobil dapat kehilangan kendali arah. Sistem rem anti-lock (ABS) bekerja dengan mengatur tekanan rem secara cepat untuk mencegah terkuncinya roda. Artikel ini tidak mengklaim sistem ABS pada kendaraan arsip tertentu.",
          "important",
        ),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Fade, bias, dan massa tak terpegas",
      content: [
        p(
          "**Brake fade termal** terjadi ketika panas berlebih mengubah sifat gesekan kampas, mendidihkan minyak rem, atau memanaskan cakram sedemikian rupa sehingga gaya pengereman menurun. Akebono juga menyebut **water fade**: air yang menempel pada rem dapat mengurangi gaya pengereman, tetapi cakram yang berputar membantu melempar air keluar. [[ref:akebono-disc]] Minyak rem yang mendidih menghasilkan gelembung gas yang dapat dimampatkan; pedal terasa \"mengambang\" dan gaya rem berkurang.",
        ),
        p(
          "**Brake bias** adalah pembagian torsi pengereman antara as depan dan belakang. Karena saat mengerem beban berpindah ke depan, rem depan biasanya menanggung porsi lebih besar. Namun bila rem belakang mengerem terlalu kuat relatif terhadap beban vertikalnya, roda belakang dapat terkunci dan mobil berputar. Insinyur mengatur ukuran piston, diameter cakram, katup pembatas tekanan, atau distribusi elektronik untuk mencapai keseimbangan.",
        ),
        p(
          "**Massa tak terpegas** adalah massa yang berada di luar suspensi — termasuk roda, ban, hub, sebagian suspensi, dan cakram/kaliper. Massa ini tidak ditopang langsung oleh pegas suspensi, sehingga lebih sulit dikendalikan saat jalan bergelombang. Cakram yang lebih besar memberi torsi pengereman lebih besar dan kapasitas panas lebih tinggi, tetapi menambah massa tak terpegas dan dapat memperburuk kenyamanan serta respons suspensi. Ini kompromi klasik pada mobil performa.",
        ),
        p(
          "**Rem tanpa servo** seperti pada F40 menuntut gaya pedal yang lebih besar. Tanpa bantuan vakum, pengemudi harus menghasilkan tekanan hidraulik dengan kakinya sendiri. Keuntungannya adalah kesederhanaan, bobot lebih rendah, dan hubungan pedal yang langsung; kekurangannya adalah kelelahan pengemudi dan tuntutan kekuatan fisik. Ini pilihan desain yang sesuai dengan karakter mobil, bukan bukti bahwa rem tanpa servo selalu lebih baik.",
        ),
        glossary(
          {
            term: "Cakram (rotor)",
            definition: "Piringan yang berputar bersama roda; permukaannya digesek kampas rem untuk menghasilkan torsi pengereman.",
          },
          {
            term: "Kaliper",
            definition: "Rumah yang menahan piston hidraulik dan kampas rem, lalu menjepit cakram saat tekanan fluida masuk.",
          },
          {
            term: "Silinder master",
            definition: "Silinder yang piston-nya didorong pedal untuk menghasilkan tekanan pada minyak rem.",
          },
          {
            term: "Prinsip Pascal",
            definition: "Tekanan yang ditambahkan pada fluida tertutup diteruskan hampir merata ke seluruh fluida dan dinding wadah.",
          },
          {
            term: "Brake fade",
            definition: "Penurunan daya pengereman akibat panas berlebih, air, atau perubahan sifat gesekan kampas–cakram.",
          },
          {
            term: "Massa tak terpegas",
            definition: "Massa komponen di luar suspensi, seperti roda dan sebagian sistem rem, yang tidak ditopang langsung oleh pegas suspensi.",
          },
        ),
        note(
          "Yang tidak diklaim artikel ini",
          "Artikel ini tidak mencantumkan diameter cakram, jumlah piston kaliper, jarak berhenti, atau suhu kerja untuk kendaraan arsip karena data tersebut tidak tersedia di sumber yang dikutip. Angka semacam itu harus berasal dari spesifikasi pabrikan atau pengujian terverifikasi, bukan perkiraan.",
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
          "Rem cakram mengubah energi kinetik menjadi panas melalui gesekan kampas terhadap cakram yang berputar bersama roda.",
          "Energi kinetik sebanding dengan massa dan kuadrat kecepatan; rem harus membuang panas yang jauh lebih besar pada kecepatan tinggi.",
          "Sistem hidraulik meneruskan tekanan dari silinder master ke kaliper; prinsip Pascal menjelaskan bagaimana gaya diperbesar oleh perbedaan luas piston.",
          "Ban tetap menjadi batas akhir pengereman: rem tidak dapat menyalurkan gaya lebih besar daripada cengkeraman ban–jalan.",
          "Cakram berventilasi membantu pendinginan dan mengurangi brake fade; massa tak terpegas dan brake bias adalah kompromi desain.",
          "Ferrari F40 memakai rem cakram berventilasi cross-drilled tanpa brake booster menurut Ferrari — pilihan yang menuntut gaya pedal lebih besar.",
        ),
      ],
    },
  ],
  relatedArticles: ["torsi-vs-tenaga", "downforce-dan-aerodinamika", "monocoque-body-on-frame-space-frame"],
  relatedVehicles: [
    { slug: "ferrari-f40", reason: "Rem cakram berventilasi cross-drilled tanpa servo; detail roda ada di galeri arsip." },
  ],
  references: [
    ref("akebono-disc", {
      title: "Disc Brakes — Product Technologies",
      authorOrOrganization: "Akebono Brake Industry Co., Ltd.",
      publisher: "Akebono Brake Industry Co., Ltd.",
      accessedAt: "2026-12-26",
      url: "https://www.akebono-brake.com/english/product_technology/product/automotive/disc/",
      referenceType: "Official Documentation",
    }),
    ref("nhtsa-brake", {
      title:
        "Functional Safety Assessment of a Generic, Conventional, Hydraulic Braking System With Antilock Brakes, Traction Control, and Electronic Stability Control",
      authorOrOrganization: "Becker, C., Arthur, D., & Brewer, J.",
      publisher: "National Highway Traffic Safety Administration (Report No. DOT HS 812 574)",
      publicationDate: "2018",
      accessedAt: "2026-12-26",
      url: "https://www.nhtsa.gov/sites/nhtsa.gov/files/documents/13497a_812574_hydraulicbrakingsystem.pdf",
      referenceType: "Technical Paper",
    }),
    ref("ferrari-f40", {
      title: "The Ferrari F40 revisited",
      authorOrOrganization: "Ferrari",
      publisher: "Ferrari S.p.A.",
      accessedAt: "2026-12-26",
      url: "https://www.ferrari.com/en-EN/magazine/articles/the-ferrari-f40-revisited",
      referenceType: "Official Documentation",
    }),
    ref("ost-kinetic", {
      title: "University Physics Volume 1 — 7.2 Kinetic Energy",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-26",
      url: "https://openstax.org/books/university-physics-volume-1/pages/7-2-kinetic-energy",
      referenceType: "Book",
    }),
    ref("ost-friction", {
      title: "University Physics Volume 1 — 6.2 Friction",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-26",
      url: "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
      referenceType: "Book",
    }),
  ],
};
