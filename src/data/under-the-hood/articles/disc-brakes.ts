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
    "vapour lock",
    "Ferrari F40 brakes",
  ],
  difficulty: "Beginner",
  contentType: "Engineering File",
  status: "published",
  featured: false,
  order: 10,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-28",
  hero: heroPhoto(
    "ferrari-f40",
    { gallery: 4 },
    "Detail roda Ferrari F40 dengan mur tengah.",
    "Detail roda Ferrari F40 (arsip PRV-008). Di balik roda ini, F40 memakai rem cakram berventilasi yang dibor (cross-drilled) tanpa bantuan servo menurut Ferrari.",
  ),
  intro: [
    "Mobil yang melaju membawa energi gerak. Untuk berhenti, energi itu harus diubah menjadi bentuk lain, terutama **panas**. Akebono menjelaskan bahwa kampas rem yang mendorong rotor menghasilkan gesekan yang mengubah energi kinetik menjadi energi termal; rotor berputar bersama roda dan dijepit kampas untuk memperlambat kendaraan. [[ref:akebono-disc]]",
    "Memahami rem cakram berarti memahami tiga sistem yang bekerja bersama: **sistem hidraulik** yang meneruskan dan memperbesar gaya dari pedal, [[ref:nhtsa-brake]] **pasangan gesek** kampas–rotor yang mengubah energi gerak menjadi panas, [[ref:akebono-disc]] dan **ban** yang menjadi satu-satunya kontak antara mobil dan jalan. [[ref:ost-friction]] Jika salah satunya melewati batas, pengereman tidak lagi optimal. [[ref:chp-dyn]]",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Tiga tugas rem: memperlambat, membuang panas, tetap terkendali",
      content: [
        p(
          "Rem cakram terdiri dari **cakram (rotor)** yang berputar bersama roda dan **kampas rem** yang dipasang pada **kaliper**. Ketika pengemudi menekan pedal, tekanan hidraulik mendorong piston kaliper sehingga kampas menjepit rotor dari kedua sisi. Gesekan antara kampas dan rotor memperlambat putaran roda. [[ref:akebono-disc]]",
        ),
        p(
          "Akebono menjelaskan bahwa gesekan tersebut mengubah energi kinetik menjadi energi termal, dan karena komponen utama rem cakram terpapar atmosfer, panas dapat dibuang dengan efisien. Sifat ini mengurangi **brake fade** — penurunan performa pengereman akibat panas — serta meningkatkan ketahanan terhadap **water fade**, ketika air di rem mengurangi gaya pengereman; rotor yang berputar membantu melempar air keluar. [[ref:akebono-disc]]",
        ),
        p(
          "Sistem hidrauliknya bekerja sebagai sistem fluida tertutup. Laporan NHTSA tentang sistem pengereman hidraulik konvensional mendaftar komponen jalur mekanis dari kontrol pengemudi ke kampas: pedal rem, brake booster, silinder master dan reservoir hidraulik, saluran serta selang hidraulik, dan kampas rem atau sepatu drum. [[ref:nhtsa-brake]] Ferodo menjelaskan minyak rem meneruskan tekanan hidraulik dari pedal melalui saluran hidraulik ke mekanisme pengereman di dekat roda. [[ref:ferodo-vapour]]",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Dari kaki ke kampas",
      content: [
        p(
          "Diagram berikut menyederhanakan sistem rem cakram hidraulik. Fluida tidak menciptakan gaya; fluida **meneruskan tekanan** dari silinder master ke piston kaliper. Gaya akhir di kampas adalah tekanan fluida dikalikan luas piston kaliper, [[tex:F = pA]]. [[ref:ost-pascal]]",
        ),
        diagram("disc-brake-hydraulics"),
        steps(
          [
            {
              title: "Pedal ditekan",
              text: "Kaki pengemudi memberi gaya pada pedal. OpenStax menggambarkan gaya pada pedal rem bekerja melalui tuas ke silinder pedal (silinder master). [[ref:ost-pascal]]",
            },
            {
              title: "Booster dan silinder master",
              text: "Pada banyak mobil, brake booster memperbesar input gaya dari pedal sebelum silinder master menghasilkan tekanan hidraulik. NHTSA mencantumkan brake booster dan silinder master sebagai bagian jalur mekanis pengereman. [[ref:nhtsa-brake]]",
            },
            {
              title: "Tekanan diteruskan",
              text: "Minyak rem harus tidak dapat dimampatkan agar dapat meneruskan tekanan hidraulik dari pedal ke mekanisme pengereman. [[ref:ferodo-vapour]] Menurut prinsip Pascal, perubahan tekanan pada fluida tertutup diteruskan tanpa berkurang ke seluruh fluida dan dinding wadahnya. [[ref:ost-pascal]]",
            },
            {
              title: "Piston kaliper mendorong kampas",
              text: "Tekanan fluida mendorong piston kaliper, dan kampas yang terpasang pada kaliper menjepit rotor dari kedua sisi dengan tekanan dari piston. [[ref:akebono-disc]]",
            },
            {
              title: "Gesekan mengubah gerak menjadi panas",
              text: "Kampas menjepit rotor yang berputar sehingga timbul gesekan yang memperlambat putaran roda; gesekan itu mengubah energi kinetik menjadi energi termal. [[ref:akebono-disc]]",
            },
          ],
          "Lima tahap pengereman hidraulik",
        ),
        h("Kaliper floating dan opposed-piston"),
        ul(
          "**Tipe floating:** memiliki piston hanya di satu sisi rotor dan juga disebut tipe sliding pin. [[ref:akebono-disc]]",
          "**Tipe opposed-piston:** memiliki piston di kedua sisi rotor. [[ref:akebono-disc]]",
        ),
        interpretation(
          "Penilaian editorial: jumlah piston bukan ukuran mutlak",
          "Menurut penilaian redaksi, tipe kaliper tidak dengan sendirinya menentukan kualitas pengereman. Kekakuan kaliper, luas piston, bahan kampas, luas kontak, dan pendinginan cakram sama pentingnya. Angka jumlah piston saja bukan ukuran mutlak kemampuan rem; ini adalah interpretasi editorial atas prinsip umum yang dijelaskan Akebono dan OpenStax, bukan klaim bahwa tipe tertentu selalu lebih baik.",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Energi kinetik, tekanan, dan gesekan",
      content: [
        p(
          "Energi gerak yang harus dibuang rem sebanding dengan massa kendaraan dan **kuadrat kecepatan**. [[ref:ost-kinetic]] California Highway Patrol mencontohkan bahwa melipatgandakan kecepatan berarti energi kinetik naik empat kali, sehingga panas yang harus dibuang juga empat kali lebih besar. [[ref:chp-dyn]]",
        ),
        formula({
          name: "Energi kinetik kendaraan",
          expression: "E_{\\text{k}} = \\dfrac{1}{2} m v^2",
          variables: [
            { symbol: "E_{\\text{k}}", meaning: "energi kinetik", unit: "J" },
            { symbol: "m", meaning: "massa kendaraan", unit: "kg" },
            { symbol: "v", meaning: "kecepatan kendaraan", unit: "m/s" },
          ],
          note: "Massa yang lebih besar atau kecepatan yang lebih tinggi menaikkan energi yang harus diubah menjadi panas oleh rem. [[ref:ost-kinetic]] Karena kecepatan dikuadratkan, kenaikan kecepatan berdampak jauh lebih besar daripada kenaikan massa. [[ref:chp-dyn]]",
        }),
        formula({
          name: "Tekanan fluida hidraulik",
          expression: "p = \\dfrac{F}{A}",
          variables: [
            { symbol: "p", meaning: "tekanan fluida", unit: "Pa" },
            { symbol: "F", meaning: "gaya yang diberikan pada penampang fluida", unit: "N" },
            { symbol: "A", meaning: "luas penampang", unit: "m²" },
          ],
          note: "Tekanan didefinisikan sebagai gaya per satuan luas. [[ref:ost-pascal]] Ferodo menegaskan minyak rem meneruskan tekanan hidraulik dari pedal ke mekanisme pengereman di roda. [[ref:ferodo-vapour]]",
        }),
        formula({
          name: "Hubungan gaya pada dua piston hidraulik",
          expression: "p_1 = p_2 \\quad\\Rightarrow\\quad \\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}",
          variables: [
            { symbol: "p_1,\\ p_2", meaning: "tekanan pada piston pertama dan kedua", unit: "Pa" },
            { symbol: "F_1,\\ F_2", meaning: "gaya pada piston pertama dan kedua", unit: "N" },
            { symbol: "A_1,\\ A_2", meaning: "luas penampang piston pertama dan kedua", unit: "m²" },
          ],
          note: "Menurut prinsip Pascal, tekanan yang sama diteruskan ke seluruh fluida; karena itu gaya pada piston kaliper sebanding dengan luasnya. [[ref:ost-pascal]] Jika luas piston kaliper lebih besar daripada luas piston silinder master, gaya pada kaliper lebih besar daripada gaya pada silinder master, dengan konsekuensi jarak gerak yang berbeda.",
        }),
        formula({
          name: "Gaya gesek kinetik",
          expression: "f_{\\text{k}} = \\mu_{\\text{k}} N",
          variables: [
            { symbol: "f_{\\text{k}}", meaning: "gaya gesek kinetik", unit: "N" },
            { symbol: "\\mu_{\\text{k}}", meaning: "koefisien gesek kinetik", unit: "tanpa satuan" },
            { symbol: "N", meaning: "gaya normal antara kampas dan rotor", unit: "N" },
          ],
          note: "OpenStax menjelaskan gesekan sebanding dengan gaya normal, dengan koefisien yang bergantung pada material dan kira-kira tidak bergantung pada luas kontak. [[ref:ost-friction]] Untuk kampas rem, model sederhana ini tidak menangkap perubahan koefisien gesek terhadap suhu, kecepatan, dan tekanan; Brembo mencatat bahwa panas berlebih dapat mengubah perilaku permukaan kampas dan rotor. [[ref:brembo-xtra]]",
        }),
        formula({
          name: "Torsi pengereman pada rotor (pendekatan)",
          expression: "\\tau_{\\text{rem}} \\approx f_{\\text{gesek}}\\, r_{\\text{efektif}}",
          variables: [
            { symbol: "\\tau_{\\text{rem}}", meaning: "torsi pengereman pada roda", unit: "N·m" },
            { symbol: "f_{\\text{gesek}}", meaning: "gaya gesek total antara kampas dan rotor", unit: "N" },
            { symbol: "r_{\\text{efektif}}", meaning: "jari-jari efektif tempat gaya gesek bekerja", unit: "m" },
          ],
          note: "Torsi adalah hasil kali gaya dan lengan momen. [[ref:ost-torque]] Pendekatan ini mengasumsikan gaya gesek bekerja tangensial pada jari-jari efektif. Karena μ tidak konstan terhadap suhu dan kecepatan, angka torsi aktual rem dapat berubah selama pengereman; cakram yang lebih besar menaikkan r_efektif tetapi juga menambah massa tak terpegas.",
        }),
        p(
          "Gaya gesek kampas–rotor harus disalurkan ke jalan melalui ban. [[ref:ost-friction]] Saat mengerem, sebagian beban kendaraan berpindah dari as belakang ke as depan; manual teknis rem menjelaskan bahwa perpindahan beban ini mengurangi gaya pengereman yang dapat disalurkan roda belakang, sehingga distribusi gaya rem depan–belakang diatur untuk mengoptimalkan pengereman. [[ref:brake-handbook]] CHP juga membahas perpindahan beban kendaraan saat pengereman. [[ref:chp-dyn]] Namun batas akhir jarak berhenti tetap dipengaruhi cengkeraman ban dan kondisi permukaan, bukan hanya ukuran rem. [[ref:ost-friction]]",
        ),
        p(
          "Panas yang timbul dari energi kinetik terutama diserap rotor: Brembo menyebut dalam sebagian besar kasus lebih dari 80% panas yang dihasilkan diserap cakram, dan pendinginan terjadi melalui sirkulasi udara akibat gerak kendaraan serta putaran cakram. [[ref:brembo-vented]] Akebono menjelaskan komponen rem cakram yang terpapar atmosfer membuang panas secara efisien, sehingga mengurangi brake fade. [[ref:akebono-disc]] Bila laju panas yang masuk melebihi kemampuan pembuangan, efisiensi pengereman dapat menurun — inilah salah satu mekanisme brake fade. [[ref:chp-dyn]]",
        ),
        note(
          "Rem tidak menghentikan mobil sendirian",
          "Gaya pengereman yang dapat dipakai dibatasi oleh cengkeraman ban–jalan. Rem yang sangat kuat dapat mengunci roda bila tidak ada pengaturan; CHP mencatat sistem anti-lock (ABS) mengatur tekanan rem untuk mencegah roda terkunci saat pengereman berat dan mempertahankan kemampuan mengemudi. [[ref:chp-dyn]] Pada mobil dengan ban yang sama, rem yang lebih besar terutama membantu torsi pengereman dan ketahanan panas, bukan memendekkan jarak berhenti tanpa batas. [[ref:ost-friction]]",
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
          text: "Ferrari mencatat F40 memakai **rem cakram berventilasi yang dibor (cross-drilled ventilated disc brakes)** yang disebut memberikan daya henti luar biasa **tanpa bantuan servo (unassisted)**. Suspensi double wishbone independen di keempat roda membantu menjaga roda tetap terhubung dengan jalan saat pengereman keras. [[ref:ferrari-f40]]",
          points: [
            "Tanpa brake booster, tekanan hidraulik harus dihasilkan dari gaya pedal pengemudi; NHTSA mendeskripsikan brake booster sebagai penguat input pengereman dari pedal. [[ref:ferrari-f40]] [[ref:nhtsa-brake]]",
            "Cakram berventilasi memiliki ruang ventilasi internal yang membantu pertukaran panas dengan udara dibanding cakram solid. [[ref:brembo-vented]]",
            "Pada cakram cross-drilled, lubang membantu mengeluarkan gas dan air dari permukaan gesek, menjaga permukaan kampas tetap bersih, dan membantu pendinginan. [[ref:brembo-xtra]] Namun Brembo juga menyatakan lubang dapat menciptakan titik lemah pada logam sehingga ketahanan terhadap retak termal harus diuji dan dirancang khusus. [[ref:brembo-xtra]]",
          ],
        }),
        table({
          caption: "Komponen utama rem cakram dan fungsinya",
          columns: ["Komponen", "Fungsi", "Catatan desain"],
          rows: [
            ["Pedal rem", "Titik masuk gaya pengemudi", "Gaya diteruskan melalui tuas ke silinder master"],
            ["Brake booster", "Memperbesar input gaya dari pedal", "Tidak selalu ada; F40 disebut unassisted oleh Ferrari"],
            ["Silinder master", "Menghasilkan tekanan hidraulik", "Bagian jalur mekanis pengereman"],
            ["Minyak rem", "Meneruskan tekanan hidraulik ke kaliper", "Harus tidak dapat dimampatkan dan bertitik didih tinggi"],
            ["Kaliper", "Menahan dan mendorong piston ke kampas", "Floating/sliding-pin atau opposed-piston"],
            ["Kampas rem", "Menggesek rotor untuk menghasilkan torsi pengereman", "Dapat kehilangan efisiensi bila terlalu panas (fade)"],
            ["Cakram (rotor)", "Berputar bersama roda; menyerap dan membuang panas", "Dapat solid, berventilasi, atau dibor; menambah massa tak terpegas bila diperbesar"],
          ],
          note: "Tabel merangkum komponen dan fungsi umum berdasarkan Akebono, [[ref:akebono-disc]] NHTSA, [[ref:nhtsa-brake]] Ferodo, [[ref:ferodo-vapour]] Brembo, [[ref:brembo-vented]] [[ref:brembo-xtra]] dan ASEE. [[ref:asee-susp]] Spesifikasi rem untuk kendaraan arsip lainnya tidak dicantumkan karena tidak tersedia seragam di sumber arsip; nilai seperti diameter cakram atau jumlah piston ditulis \"Not available\" bila tidak ada sumber.",
        }),
        h("Mengapa pendinginan penting"),
        p(
          "Brembo menjelaskan bahwa untuk meningkatkan permukaan pertukaran panas dengan udara, dipakai cakram berventilasi dengan saluran ventilasi internal; cakram ini memberi pendinginan lebih baik dibanding cakram solid, yang karena itu lebih banyak dipakai di as belakang mobil menengah atau as depan mobil kompak dan city car. [[ref:brembo-vented]] Akebono mencatat sifat pembuangan panas ini mengurangi brake fade. [[ref:akebono-disc]]",
        ),
        interpretation(
          "Penilaian editorial: rem lebih besar bukan jaminan jarak berhenti lebih pendek",
          "Menurut penilaian redaksi, memperbesar cakram atau menambah piston tidak otomatis memendekkan jarak berhenti. Perlambatan maksimum di jalan dibatasi cengkeraman ban terhadap permukaan, [[ref:ost-friction]] sementara cakram yang lebih besar dapat menambah massa tak terpegas yang memengaruhi respons suspensi. [[ref:asee-susp]] Peningkatan rem lebih tepat dibaca sebagai upaya memperbesar torsi pengereman dan ketahanan panas — berguna untuk konsistensi berulang, bukan angka mistis yang mengalahkan fisika ban. Ini adalah interpretasi editorial, bukan klaim tentang hasil pengujian kendaraan tertentu.",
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
            "Pelek berputar = cakram berputar bersama roda. Bantalan = kampas rem. Tuas rem = pedal rem. Kabel = jalur penerus gaya (pada mobil, minyak rem meneruskan tekanan). Panas pada pelek = energi kinetik yang berubah menjadi panas.",
          limit:
            "Kabel rem sepeda dapat memanjang dan tidak meneruskan tekanan seperti fluida; rem sepeda juga tidak memakai silinder master, brake booster, atau minyak rem. Sepeda jauh lebih ringan sehingga energi yang harus dibuang jauh lebih kecil. Analogi ini membantu memahami konversi energi dan pendinginan, bukan hukum Pascal atau desain kaliper.",
        }),
        note(
          "Mengapa rem tidak \"mengunci\" seenaknya",
          "Bila rem mengerem terlalu keras hingga ban kehilangan cengkeraman, roda dapat terkunci dan mobil kehilangan kendali arah. Sistem rem anti-lock (ABS) mengatur tekanan rem untuk mencegah roda terkunci saat pengereman berat. [[ref:chp-dyn]] Artikel ini tidak mengklaim sistem ABS pada kendaraan arsip tertentu.",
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
          "**Brake fade termal** terjadi ketika rem terlalu panas sehingga efisiensi pengereman menurun; CHP mencatat fade biasanya muncul pada turunan curam atau pengereman keras yang berulang. [[ref:chp-dyn]] Akebono menjelaskan pendinginan rem cakram mengurangi brake fade, dan rem cakram juga lebih tahan terhadap water fade karena rotor yang berputar melempar air keluar. [[ref:akebono-disc]] CHP menyebut rem basah bersifat sementara dan dapat dikeringkan dengan menekan pedal rem ringan. [[ref:chp-dyn]] Pada kasus lain, panas dapat membuat minyak rem mendidih: Ferodo menjelaskan minyak rem bersifat higroskopis sehingga menyerap air yang menurunkan titik didihnya, dan gelembung gas yang terbentuk dapat dimampatkan sehingga tekanan pedal hilang total (*vapour lock*). [[ref:ferodo-vapour]] Brembo juga mencatat gas dari kampas yang terlalu panas dapat menjadi penghalang antara kampas dan cakram sehingga efisiensi pengereman menurun. [[ref:brembo-xtra]]",
        ),
        p(
          "**Brake bias** adalah pembagian gaya pengereman antara as depan dan belakang. Saat mengerem, sebagian beban berpindah dari belakang ke depan sehingga gaya yang dapat disalurkan roda belakang berkurang; manual teknis rem menjelaskan bahwa katup proporsi dan katup pembatas tekanan dipakai untuk mengurangi tekanan ke rem belakang agar roda belakang tidak terkunci. [[ref:brake-handbook]] CHP juga membahas perpindahan beban dan risiko roda terkunci. [[ref:chp-dyn]] Sistem elektronik seperti ABS dan ESC dapat mengatur tekanan rem untuk mencegah roda terkunci dan menjaga kendali kendaraan. [[ref:nhtsa-brake]]",
        ),
        p(
          "**Massa tak terpegas** adalah massa komponen yang tidak ditopang oleh pegas suspensi. ASEE menyebut contoh seperti roda (rim), ban, dan control arm; massa tak terpegas yang lebih ringan merespons perubahan permukaan lebih cepat sehingga traksi dan kemampuan kemudi membaik. [[ref:asee-susp]] Cakram yang lebih besar dapat menaikkan torsi pengereman melalui r_efektif dan kapasitas panas, tetapi menambah massa tak terpegas. [[ref:ost-torque]] Ini kompromi klasik pada mobil performa.",
        ),
        p(
          "**Rem tanpa servo** seperti pada F40 menuntut gaya pedal yang lebih besar: Ferrari menyebut rem F40 *unassisted*, [[ref:ferrari-f40]] sedangkan NHTSA mendeskripsikan brake booster sebagai penguat input pedal. [[ref:nhtsa-brake]] Tanpa booster, pengemudi harus menghasilkan tekanan hidraulik dengan kakinya sendiri.",
        ),
        interpretation(
          "Penilaian editorial: rem tanpa servo bukan bukti selalu lebih baik",
          "Menurut penilaian redaksi, rem tanpa servo pada F40 lebih tepat dipahami sebagai pilihan karakter dan kompromi desain, bukan bukti bahwa rem tanpa booster selalu lebih unggul. Pengemudi harus menghasilkan tekanan pedal sendiri; keuntungan yang sering diklaim seperti kesederhanaan dan hubungan pedal yang lebih langsung tidak diukur dalam artikel ini. Ini adalah interpretasi editorial, bukan hasil pengujian subjektif.",
        ),
        glossary(
          {
            term: "Cakram (rotor)",
            definition: "Piringan yang berputar bersama roda; permukaannya dijepit kampas rem untuk menghasilkan gesekan dan memperlambat putaran. [[ref:akebono-disc]]",
          },
          {
            term: "Kaliper",
            definition: "Rumah yang dilengkapi piston dan kampas rem; menjepit rotor dari kedua sisi dengan tekanan dari piston. [[ref:akebono-disc]]",
          },
          {
            term: "Silinder master",
            definition: "Komponen jalur hidraulik yang menghasilkan tekanan minyak rem dari input pedal. [[ref:nhtsa-brake]]",
          },
          {
            term: "Prinsip Pascal",
            definition: "Perubahan tekanan yang diberikan pada fluida tertutup diteruskan tanpa berkurang ke seluruh fluida dan dinding wadahnya. [[ref:ost-pascal]]",
          },
          {
            term: "Brake fade",
            definition: "Penurunan efisiensi pengereman, antara lain akibat rem terlalu panas; Akebono menyebut pendinginan rem cakram mengurangi fenomena ini. [[ref:akebono-disc]] [[ref:chp-dyn]]",
          },
          {
            term: "Vapour lock",
            definition: "Kehilangan tekanan pedal akibat gelembung gas dari minyak rem yang mendidih; gas lebih mudah dimampatkan daripada cairan. [[ref:ferodo-vapour]]",
          },
          {
            term: "Massa tak terpegas",
            definition: "Massa komponen yang tidak ditopang pegas suspensi, seperti roda, ban, dan control arm. [[ref:asee-susp]]",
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
          "Rem cakram mengubah energi kinetik menjadi energi termal melalui gesekan kampas terhadap rotor yang berputar bersama roda. [[ref:akebono-disc]]",
          "Energi kinetik sebanding dengan massa dan kuadrat kecepatan; rem harus membuang panas yang jauh lebih besar pada kecepatan tinggi. [[ref:ost-kinetic]] [[ref:chp-dyn]]",
          "Sistem hidraulik meneruskan tekanan dari silinder master ke kaliper; prinsip Pascal menjelaskan bagaimana gaya diperbesar oleh perbedaan luas piston. [[ref:ost-pascal]]",
          "Ban tetap menjadi batas akhir pengereman: rem tidak dapat menyalurkan gaya lebih besar daripada cengkeraman ban–jalan. [[ref:ost-friction]]",
          "Cakram berventilasi membantu pendinginan dan mengurangi brake fade; massa tak terpegas dan distribusi gaya rem depan–belakang adalah kompromi desain. [[ref:brembo-vented]] [[ref:akebono-disc]] [[ref:asee-susp]] [[ref:brake-handbook]]",
          "Ferrari F40 memakai rem cakram berventilasi cross-drilled tanpa brake booster menurut Ferrari — pilihan yang menuntut gaya pedal lebih besar. [[ref:ferrari-f40]] [[ref:nhtsa-brake]]",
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
      accessedAt: "2026-12-28",
      url: "https://www.akebono-brake.com/english/product_technology/product/automotive/disc/",
      referenceType: "Official Documentation",
    }),
    ref("nhtsa-brake", {
      title:
        "Functional Safety Assessment of a Generic, Conventional, Hydraulic Braking System With Antilock Brakes, Traction Control, and Electronic Stability Control (DOT HS 812 574)",
      authorOrOrganization: "Becker, C.; Arthur, D.; Brewer, J.",
      publisher: "National Highway Traffic Safety Administration",
      publicationDate: "2018",
      accessedAt: "2026-12-28",
      url: "https://www.nhtsa.gov/sites/nhtsa.gov/files/documents/13497a_812574_hydraulicbrakingsystem.pdf",
      referenceType: "Technical Paper",
    }),
    ref("ferrari-f40", {
      title: "The F40 at 30",
      authorOrOrganization: "Ferrari",
      publisher: "Ferrari S.p.A.",
      accessedAt: "2026-12-28",
      url: "https://www.ferrari.com/en-EN/magazine/articles/the-ferrari-f40-revisited",
      referenceType: "Official Documentation",
    }),
    ref("ost-kinetic", {
      title: "University Physics Volume 1 — 7.2 Kinetic Energy",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-28",
      url: "https://openstax.org/books/university-physics-volume-1/pages/7-2-kinetic-energy",
      referenceType: "Book",
    }),
    ref("ost-friction", {
      title: "University Physics Volume 1 — 6.2 Friction",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-28",
      url: "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
      referenceType: "Book",
    }),
    ref("ost-pascal", {
      title: "University Physics Volume 1 — 14.3 Pascal's Principle and Hydraulics",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-28",
      url: "https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics",
      referenceType: "Book",
    }),
    ref("ost-torque", {
      title: "University Physics Volume 1 — 10.6 Torque",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-28",
      url: "https://openstax.org/books/university-physics-volume-1/pages/10-6-torque",
      referenceType: "Book",
    }),
    ref("chp-dyn", {
      title: "Vehicle Dynamics (Highway Patrol Guide HPG 70.14, Chapter 4)",
      authorOrOrganization: "California Highway Patrol",
      publisher: "State of California",
      publicationDate: "2025-09",
      accessedAt: "2026-12-28",
      url: "https://www.chp.ca.gov/siteassets/policy/hpg/hpg-70.14-ch-4.pdf",
      referenceType: "Official Documentation",
    }),
    ref("brake-handbook", {
      title: "553 Brake Systems Technician Handbook — Section 8: Hydraulic Control",
      authorOrOrganization: "Toyota Technical Training",
      publisher: "NHTSA Office of Defects Investigation (hosted copy, INRD-PE21005-16986)",
      accessedAt: "2026-12-28",
      url: "https://static.nhtsa.gov/odi/inv/2021/INRD-PE21005-16986.pdf",
      referenceType: "Manual",
    }),
    ref("asee-susp", {
      title: "A Dive into Vehicle Suspension",
      authorOrOrganization: "Kevin Stinnette; George Pappas",
      publisher: "American Society for Engineering Education (ASEE)",
      publicationDate: "2024-03-22",
      accessedAt: "2026-12-28",
      url: "https://peer.asee.org/a-dive-into-vehicle-suspension.pdf",
      referenceType: "Technical Paper",
    }),
    ref("brembo-vented", {
      title: "Difference between vented pillar brake discs and vane ventilation",
      authorOrOrganization: "Brembo",
      publisher: "Brembo Parts",
      accessedAt: "2026-12-28",
      url: "https://www.bremboparts.com/europe/en/support/car/how-to-choose-the-right-product/brake-discs-with-vane-vs-pillar-ventilation-the-differences-204921",
      referenceType: "Official Documentation",
    }),
    ref("brembo-xtra", {
      title: "Brembo Xtra — Drilled brake disc for car",
      authorOrOrganization: "Brembo",
      publisher: "Brembo S.p.A.",
      accessedAt: "2026-12-28",
      url: "https://www.brembo.com/en/solutions/for-your-car/xtra-disc",
      referenceType: "Official Documentation",
    }),
    ref("ferodo-vapour", {
      title: "Vapour Lock N°1 — Technical Tips",
      authorOrOrganization: "Ferodo",
      publisher: "Ferodo",
      publicationDate: "2010",
      accessedAt: "2026-12-28",
      url: "https://www.ferodo.com/content/dam/marketing/emea/ferodo/pdf/technicaltips/brakeefficiency/Technical-tip-Vapour-Lock_N1.pdf",
      referenceType: "Official Documentation",
    }),
  ],
};
