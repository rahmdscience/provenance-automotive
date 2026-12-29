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

export const drivetrainLayouts: KnowledgeArticle = {
  id: "UTH-004",
  slug: "fwd-rwd-awd-4wd",
  title: "FWD, RWD, AWD, 4WD: Siapa yang Mendorong Mobil?",
  subtitle:
    "Empat singkatan yang sering dianggap sekadar “roda penggerak”, padahal menyangkut torsi, traksi, bobot, dan cara pengendara merasakan setir.",
  excerpt:
    "Panduan lapangan membedakan front-wheel drive, rear-wheel drive, all-wheel drive, dan four-wheel drive — lengkap dengan diagram tata letak dan contoh nyata dari arsip PROVENANCE.",
  category: "automotive-fundamentals",
  subcategory: "Tata Letak Penggerak",
  tags: ["FWD", "RWD", "AWD", "4WD", "Drivetrain", "Traksi"],
  searchTerms: [
    "front wheel drive",
    "rear wheel drive",
    "all wheel drive",
    "four wheel drive",
    "4x4",
    "transfer case",
    "ATTESA",
    "drivetrain layout",
    "traction",
    "weight transfer",
  ],
  difficulty: "Beginner",
  contentType: "Field Guide",
  status: "published",
  featured: false,
  order: 4,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-12-01",
  updatedAt: "2026-12-28",
  hero: heroPhoto(
    "nissan-skyline-gtr-r32",
    "hero",
    "Nissan Skyline GT-R R32 putih dengan penggerak AWD ATTESA E-TS.",
    "Skyline GT-R R32 (arsip PRV-009) memakai AWD ATTESA E-TS. Traksi keempat roda membantu menyalurkan 280 PS dan 353 Nm ke lintasan.",
  ),
  intro: [
    "FWD, RWD, AWD, dan 4WD bukan sekadar daftar roda mana yang berputar. Keempatnya menggambarkan arsitektur penggerak yang berbeda — dengan biaya, bobot, dan perilaku berbeda pula. Salah paham paling umum adalah menyamakan AWD dan 4WD, atau mengira RWD selalu lebih cepat dibanding FWD. [[ref:subaru-awd]] [[ref:ford-drive]]",
    "Artikel ini memisahkan tiga pertanyaan: di mana mesin diletakkan, roda mana yang menerima torsi, dan bagaimana torsi itu dibagi. Setelah itu, baru kita bisa menilai kelebihan dan kompromi tiap tata letak.",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Tiga pertanyaan yang sering tercampur",
      content: [
        p(
          "Pertama, **posisi mesin**: depan, tengah, atau belakang. Kedua, **roda penggerak**: depan, belakang, atau keempatnya. Ketiga, **mekanisme pembagian torsi**: kopling pusat, transfer case, atau diferensial. Ketiga hal ini bisa dikombinasikan, sehingga satu singkatan tidak cukup menggambarkan seluruh mobil.",
        ),
        ul(
          "**FWD (front-wheel drive):** mesin umumnya di depan dan roda depan menerima torsi. Tidak ada poros penggerak memanjang ke belakang. Contoh arsip: Toyota Starlet GT Turbo. [[ref:ford-drive]]",
          "**RWD (rear-wheel drive):** mesin dapat berada di depan, tengah, atau belakang; roda belakang yang menerima torsi. Contoh arsip: Datsun 240Z, Mercedes-Benz 300 SL, Ferrari F40, Mazda RX-7, Toyota Supra. [[ref:ford-drive]]",
          "**AWD (all-wheel drive):** torsi dapat dikirim ke kedua as. Sistem dapat bersifat penuh waktu (*full-time*) atau berdasarkan permintaan (*on-demand*), dan jumlah torsi ke tiap as dapat bervariasi. Contoh arsip: Nissan Skyline GT-R R32 dan R34. [[ref:subaru-awd]]",
          "**4WD (four-wheel drive):** dalam pemakaian umum, istilah ini merujuk pada sistem dengan transfer case dan pilihan mode, termasuk mode reduksi rendah (*low range*) untuk off-road. Tidak semua 4WD sama dengan AWD; keduanya sering tumpang tindih tergantung produsen dan pasar. [[ref:subaru-awd]] [[ref:ford-drive]]",
        ),
        note(
          "Istilah bisa berbeda antar-produsen",
          "Subaru menegaskan bahwa AWD dan 4WD bukan istilah yang identik: AWD mendistribusikan torsi bervariasi ke kedua as, sedangkan 4WD tradisional memakai transfer case dengan high/low range untuk medan berat. Beberapa produsen memakai “4WD” untuk sistem yang oleh produsen lain disebut AWD. Selalu periksa arsitektur, bukan hanya badge. [[ref:subaru-awd]]",
          "important",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Jalur torsi dari mesin ke roda",
      content: [
        p(
          "Diagram tampak atas di bawah menunjukkan empat arsitektur dasar. Roda merah adalah roda yang menerima torsi mesin. Posisi mesin pada diagram hanyalah salah satu contoh; yang ditekankan adalah jalur penggeraknya.",
        ),
        diagram("drivetrain-layouts"),
        h("FWD"),
        p(
          "Karena mesin dan transmisi biasanya dipasang melintang di depan, keluaran transmisi langsung menuju diferensial dan as depan. Keuntungannya adalah penghematan bobot dan ruang: tidak perlu poros panjang, terowongan tengah, atau gardan belakang. Ford mencatat FWD umumnya memiliki bobot lebih rendah dan efisiensi bahan bakar lebih baik daripada RWD, tetapi traksi saat bermuatan atau menarik beban dapat menjadi kompromi. [[ref:ford-drive]] Konsekuensinya, roda depan harus menanggung beban penggerak sekaligus tugas mengemudi.",
        ),
        h("RWD"),
        p(
          "Torsi mengalir dari mesin dan transmisi melalui poros penggerak (propeller shaft) ke gardan belakang, lalu ke kedua roda belakang melalui diferensial. Beban mengemudi di as depan lebih ringan, dan saat akselerasi beban kendaraan berpindah ke belakang sehingga traksi roda belakang cenderung bertambah. Ford mencatat RWD memberi keunggulan dinamika berkendara dan kemampuan menarik beban berat, dengan konsekuensi bobot dan harga lebih tinggi. [[ref:ford-drive]] Namun ada tambahan bobot dan kehilangan energi di poros serta gardan.",
        ),
        h("AWD dan 4WD"),
        p(
          "Keduanya mengirim torsi ke kedua as, tetapi dengan cara berbeda. AWD modern sering memakai kopling pusat yang dapat mengatur pembagian torsi secara elektronik atau mekanis, dan dapat bersifat permanen atau on-demand. [[ref:subaru-awd]] 4WD tradisional memakai transfer case yang membagi torsi ke as depan dan belakang, sering dengan mode reduksi rendah untuk kecepatan sangat rendah dan torsi besar di medan sulit. Subaru menjelaskan bahwa sebagian besar kendaraan 4WD beroperasi sebagai RWD ketika 4WD tidak diaktifkan, dan sistem 4WD biasanya dipasangkan dengan diferensial terkunci untuk kondisi medan. [[ref:subaru-awd]] Karena roda dipaksa berputar bersama dalam mode terkunci, sistem seperti ini tidak dirancang untuk penggunaan rutin di permukaan kering bercengkeraman tinggi; itulah sebabnya mode 4WD umumnya untuk permukaan licin atau off-road. [[ref:subaru-awd]]",
        ),
        note(
          "AWD bukan jaminan berhenti lebih pendek",
          "Traksi tambahan membantu akselerasi dan stabilitas di permukaan licin, tetapi pengereman tetap bergantung pada empat ban dan sistem rem. AWD tidak menghapus hukum fisika. [[ref:subaru-awd]]",
          "limitation",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Traksi, transfer beban, dan batas gesek",
      content: [
        p(
          "Gaya dorong yang dapat disalurkan ban ke jalan dibatasi oleh gesekan antara ban dan permukaan. Untuk pendekatan sederhana, batas gaya gesek statis adalah hasil kali koefisien gesek dan gaya normal. [[ref:ost-friction]]",
        ),
        formula({
          name: "Batas gesekan statis (pendekatan)",
          expression: "F_{\\text{maks}} \\approx \\mu_s N",
          variables: [
            { symbol: "F_{\\text{maks}}", meaning: "gaya gesek maksimum sebelum ban kehilangan cengkeraman", unit: "N" },
            { symbol: "\\mu_s", meaning: "koefisien gesek statis antara ban dan permukaan", unit: "tanpa satuan" },
            { symbol: "N", meaning: "gaya normal (beban vertikal) pada ban", unit: "N" },
          ],
          note: "Ini model sederhana untuk satu ban. Ban nyata bersifat viskoelastis, dan gaya longitudinal serta lateral berbagi cengkeraman yang sama. [[ref:ost-friction]]",
        }),
        p(
          "Saat mobil berakselerasi, beban berpindah dari as depan ke as belakang; saat mengerem, beban berpindah ke depan. [[ref:chp-dyn]] Karena itu roda penggerak yang sedang mendapatkan tambahan beban normal dapat menyalurkan gaya lebih besar. Pada AWD, torsi dapat dibagi ke as yang memiliki cengkeraman lebih, sehingga total gaya dorong dapat lebih besar daripada FWD atau RWD pada kondisi tertentu. [[ref:subaru-awd]]",
        ),
        p(
          "Namun ban juga harus melayani gaya lateral saat berbelok. Gaya total yang dapat dihasilkan ban terbatas; memakai sebagian untuk akselerasi atau pengereman mengurangi sisanya untuk berbelok. Inilah alasan mobil bertenaga besar dapat mengalami understeer atau oversteer saat pengemudi meminta torsi berlebih di tengah tikungan — dan mengapa pengaturan sasis, diferensial, serta bobot tetap penting. [[ref:ost-friction]] [[ref:chp-dyn]]",
        ),
        interpretation(
          "Penilaian editorial: batas gesek bukan satu angka tunggal",
          "Menurut pembacaan redaksi, model [[tex:F_{\\text{maks}} \\approx \\mu_s N]] berguna untuk menjelaskan mengapa perpindahan beban mengubah traksi, tetapi tidak boleh dibaca sebagai jaminan angka grip untuk ban tertentu. Koefisien gesek berubah menurut permukaan, suhu, keausan, dan arah gaya; karena itu perbandingan “FWD versus RWD” di jalan nyata selalu bergantung pada kondisi. Ini adalah penilaian editorial atas keterbatasan model, bukan klaim kuantitatif baru.",
        ),
      ],
    },
    {
      id: "penerapan",
      kicker: "04 / REAL-WORLD APPLICATION",
      heading: "Tata letak di arsip PROVENANCE",
      content: [
        p(
          "Dua belas kendaraan arsip memberikan contoh langsung bagaimana tata letak penggerak dipilih sesuai tujuan. Perhatikan bahwa tidak ada kendaraan arsip yang secara eksplisit dikategorikan sebagai 4WD dengan transfer case; penjelasan 4WD di artikel ini karena itu bersifat konseptual. [[ref:subaru-awd]]",
        ),
        application({
          title: "Nissan Skyline GT-R R32 (PRV-009) — AWD untuk menyalurkan tenaga besar",
          vehicleSlug: "nissan-skyline-gtr-r32",
          text: "R32 memakai sistem AWD ATTESA E-TS dengan mesin RB26DETT 2.568 cc twin-turbo, 280 PS @ 6.800 rpm, dan 353 Nm @ 4.400 rpm. Sistem ini membagi torsi ke kedua as; tujuannya menjaga traksi dan stabilitas saat tenaga besar disalurkan. [[ref:subaru-awd]]",
          points: [
            "Bobot arsip: 1.430 kg.",
            "AWD menambah komponen dan bobot dibanding RWD murni; keuntungannya adalah traksi. [[ref:ford-drive]]",
          ],
        }),
        application({
          title: "Toyota Starlet GT Turbo (PRV-002) — FWD ringan",
          vehicleSlug: "toyota-starlet-gt-turbo",
          text: "Mesin depan melintang menggerakkan roda depan. Dengan bobot hanya 830 kg (versi 3-pintu GT), Starlet memperoleh rasio tenaga terhadap bobot tinggi tanpa perlu sistem AWD yang berat. [[ref:ford-drive]]",
          points: [
            "FWD membebaskan ruang kabin dan bagasi karena tidak ada poros tengah. [[ref:ford-drive]]",
            "Saat akselerasi keras, beban berpindah ke belakang sehingga traksi roda depan bisa menjadi batas. [[ref:chp-dyn]]",
          ],
        }),
        application({
          title: "Datsun 240Z (PRV-003) & Mercedes-Benz 300 SL (PRV-001) — RWD klasik",
          vehicleSlug: "datsun-240z",
          text: "Keduanya menggerakkan roda belakang. 240Z memakai mesin depan-tengah 2.4 liter dan bobot 1.044 kg; 300 SL memakai mesin depan 3.0 liter dan bobot 1.295 kg. Pada era keduanya, RWD adalah tata letak lazim untuk mobil sport karena memberi keseimbangan dan pemisahan tugas antara pengemudi dan penggerak. [[ref:ford-drive]]",
        }),
        interpretation(
          "Penilaian editorial: mengapa arsip lebih banyak RWD",
          "Menurut penilaian redaksi, komposisi arsip PROVENANCE yang didominasi RWD mencerminkan tema kurasi mobil sport dan klasik era 1950-an hingga 1990-an, bukan bukti bahwa RWD selalu lebih unggul. Banyak mobil sport ringan pada periode itu memilih RWD karena mesin memanjang, distribusi bobot, dan pemisahan tugas depan–belakang; mobil harian massal pada periode yang sama justru bergerak ke FWD demi ruang dan biaya. [[ref:ford-drive]] Pernyataan ini adalah interpretasi atas sampel arsip, bukan generalisasi performa.",
        ),
        table({
          caption: "Peta cepat tata letak penggerak",
          columns: ["Tata letak", "Roda penggerak", "Kelebihan umum", "Kompromi umum"],
          rows: [
            ["FWD", "Depan", "Bobot lebih rendah, ruang lebih hemat, efisiensi bahan bakar baik", "Traksi akselerasi terbatas pada mobil bertenaga tinggi; setir dan penggerak berbagi tugas"],
            ["RWD", "Belakang", "Dinamika berkendara baik, beban mengemudi depan lebih ringan, kuat menarik beban", "Bobot dan harga lebih tinggi; traksi belakang berkurang di permukaan licin"],
            ["AWD", "Keempat roda (variabel)", "Traksi baik di berbagai permukaan", "Biaya, bobot, dan konsumsi bahan bakar lebih tinggi"],
            ["4WD", "Keempat roda (transfer case)", "Mode high/low range untuk medan berat", "Biasanya untuk permukaan licin/off-road; bobot besar"],
          ],
          note: "Kelebihan dan kompromi mengikuti ringkasan Ford untuk FWD, RWD, dan AWD serta penjelasan Subaru untuk perbedaan AWD/4WD. [[ref:ford-drive]] [[ref:subaru-awd]] Hasil aktual bergantung pada desain kendaraan, ban, dan kondisi permukaan.",
        }),
      ],
    },
    {
      id: "analogi",
      kicker: "05 / THE ANALOGY",
      heading: "Kereta belanja: mendorong, menarik, atau empat pendorong",
      content: [
        analogy({
          title: "Analogi: kereta belanja di lorong",
          analogy:
            "FWD seperti menarik kereta belanja dari depan: mudah dikendalikan, tetapi roda depan harus bekerja ekstra saat menikung. RWD seperti mendorong dari belakang: dorongan terasa kuat, tetapi jika lantai licin bagian belakang bisa selip. AWD seperti empat orang mendorong dan menarik bersama; 4WD seperti empat orang dengan tongkat penghubung dan gigi rendah untuk tanjakan curam.",
          mapping:
            "Pendorong = roda penggerak. Lantai licin = koefisien gesek rendah. Tongkat penghubung = poros dan transfer case.",
          limit:
            "Kereta belanja tidak memiliki diferensial, sehingga pada tikungan roda dalam dan luar tidak dapat berputar dengan kecepatan berbeda. Mobil AWD/4WD justru memerlukan diferensial atau kopling untuk menghindari hal itu. Analogi ini tidak menjelaskan pengaturan torsi elektronik.",
        }),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Mengapa tata letak tidak menentukan segalanya",
      content: [
        p(
          "Sering terdengar generalisasi “FWD pasti understeer, RWD pasti oversteer, AWD pasti netral”. Generalisasi itu terlalu kasar. Perilaku kendaraan ditentukan oleh banyak hal: distribusi bobot, kekakuan pegas dan anti-roll bar, geometri suspensi, jenis dan kondisi ban, diferensial, serta cara pengemudi memberi input. Tata letak penggerak hanya salah satu faktor. [[ref:chp-dyn]]",
        ),
        p(
          "AWD pun bukan solusi tanpa biaya. Massa tambahan harus dipercepat dan dihentikan, dan komponen drivetrain menambah kehilangan energi. Ford mencatat konsumsi bahan bakar AWD lebih buruk daripada FWD dan biaya kepemilikannya lebih tinggi. [[ref:ford-drive]] Itulah sebabnya banyak mobil sport ringan tetap memilih RWD, sementara mobil bertenaga tinggi atau kebutuhan segala medan memilih AWD/4WD.",
        ),
        interpretation(
          "Penilaian editorial: “netral” bukan sifat bawaan tata letak",
          "Menurut pembacaan redaksi, label “AWD netral” lebih merupakan penyederhanaan pemasaran daripada deskripsi teknik yang presisi. Keseimbangan akhir tetap hasil penyetelan suspensi, distribusi torsi, dan ban; tata letak hanya menentukan di mana torsi bisa disalurkan. Pernyataan ini adalah interpretasi editorial, bukan hasil pengujian kendaraan tertentu.",
        ),
        glossary(
          {
            term: "Diferensial",
            definition: "Mekanisme yang memungkinkan roda kiri dan kanan berputar dengan kecepatan berbeda saat berbelok, sambil membagi torsi.",
          },
          {
            term: "Transfer case",
            definition: "Kotak transfer pada kendaraan 4WD yang membagi torsi ke as depan dan belakang, sering dengan mode high/low range. [[ref:subaru-awd]]",
          },
          {
            term: "Kopling pusat",
            definition: "Kopling yang menghubungkan as depan dan belakang pada AWD; dapat mengatur berapa torsi yang dikirim ke tiap as. [[ref:subaru-awd]]",
          },
          {
            term: "Understeer",
            definition: "Kecenderungan mobil terus melaju lebih lurus dari yang diminta setir karena cengkeraman roda depan melewati batas. [[ref:chp-dyn]]",
          },
          {
            term: "Oversteer",
            definition: "Kecenderungan bagian belakang mobil meluncur keluar dari lintasan tikungan karena cengkeraman roda belakang melewati batas. [[ref:chp-dyn]]",
          },
        ),
        note(
          "Klaim performa yang tidak dibuat",
          "Artikel ini tidak menyatakan bahwa satu tata letak lebih cepat dalam segala kondisi. Perbandingan waktu lintasan atau akselerasi membutuhkan data pengujian terverifikasi yang tidak tersedia untuk semua kendaraan arsip.",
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
          "FWD, RWD, AWD, dan 4WD menggambarkan jalur torsi ke roda, bukan sekadar posisi mesin. [[ref:ford-drive]] [[ref:subaru-awd]]",
          "AWD mengirim torsi ke kedua as secara bervariasi; 4WD tradisional memakai transfer case dan sering memiliki mode reduksi rendah. [[ref:subaru-awd]]",
          "Traksi dibatasi gesekan ban–jalan; perpindahan beban saat akselerasi dan pengereman mengubah beban tiap as. [[ref:ost-friction]] [[ref:chp-dyn]]",
          "RWD memisahkan tugas mengemudi di depan dan penggerak di belakang; FWD menghemat bobot dan ruang; AWD menambah traksi dengan biaya bobot dan konsumsi bahan bakar. [[ref:ford-drive]]",
          "Perilaku menikung tidak ditentukan oleh tata letak penggerak saja — ban, suspensi, bobot, dan pengemudi sama pentingnya. [[ref:chp-dyn]]",
        ),
      ],
    },
  ],
  relatedArticles: ["torsi-vs-tenaga", "downforce-dan-aerodinamika", "homologasi-balap-group-a"],
  relatedVehicles: [
    { slug: "nissan-skyline-gtr-r32", reason: "AWD ATTESA E-TS dengan mesin RB26DETT twin-turbo." },
    { slug: "toyota-starlet-gt-turbo", reason: "Contoh FWD ringan dengan mesin depan melintang." },
    { slug: "datsun-240z", reason: "RWD klasik dengan mesin depan-tengah." },
    { slug: "mercedes-benz-300-sl", reason: "RWD mesin depan dari era 1950-an." },
  ],
  references: [
    ref("subaru-awd", {
      title: "The Difference Between 4WD and AWD",
      authorOrOrganization: "Subaru of America",
      publisher: "Subaru",
      accessedAt: "2026-12-28",
      url: "https://www.subaru.com/vehicle-info/articles/difference-between-4WD-and-AWD.html",
      referenceType: "Official Documentation",
    }),
    ref("ford-drive", {
      title: "What Is the Difference Between the Different Drive Types?",
      authorOrOrganization: "Ford Motor Company",
      publisher: "Ford Australia",
      accessedAt: "2026-12-28",
      url: "https://www.ford.com.au/support/how-tos/owner-resources/vehicle-specifications/what-is-the-difference-between-the-different-drive-types",
      referenceType: "Official Documentation",
    }),
    ref("ost-friction", {
      title: "University Physics Volume 1 — 6.2 Friction",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-28",
      url: "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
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
  ],
};
