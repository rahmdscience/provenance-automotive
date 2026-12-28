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

export const fourStrokeCycle: KnowledgeArticle = {
  id: "UTH-001",
  slug: "siklus-empat-langkah-mesin-otto",
  title: "Empat Langkah, Dua Putaran: Anatomi Mesin Otto",
  subtitle: "Cara piston, katup, dan busi mengubah campuran udara–bahan bakar menjadi putaran poros engkol.",
  excerpt:
    "Dari hisap hingga buang: panduan visual tentang siklus empat langkah yang menjadi dasar hampir semua mesin bensin mobil arsip, lengkap dengan batas termodinamikanya.",
  category: "automotive-engineering",
  subcategory: "Mesin & Pembakaran",
  tags: ["Mesin Otto", "Empat Langkah", "Piston", "Busi", "termodinamika"],
  searchTerms: [
    "four-stroke engine",
    "otto cycle",
    "langkah hisap",
    "langkah kompresi",
    "langkah tenaga",
    "langkah buang",
    "TDC",
    "BDC",
    "rasio kompresi",
  ],
  difficulty: "Intermediate",
  contentType: "Engineering File",
  status: "published",
  featured: false,
  order: 1,
  author: "Rahmad Sains Al Hafidz",
  publishedAt: "2026-11-08",
  updatedAt: "2026-12-18",
  hero: heroPhoto(
    "toyota-starlet-gt-turbo",
    { gallery: 6 },
    "Ruang mesin Toyota Starlet GT Turbo dengan mesin 4E-FTE 1.3 liter turbo dan intercooler di atas mesin.",
    "Mesin 4E-FTE pada Toyota Starlet GT Turbo (arsip PRV-002) adalah mesin empat langkah dengan bantuan turbocharger.",
  ),
  intro: [
    "Hampir semua mobil bensin di arsip ini — dari Mercedes-Benz 300 SL sampai Nissan Skyline GT-R R34 — memakai mesin yang bekerja dengan urutan langkah yang sama: **hisap, kompresi, tenaga, buang**. Mesin seperti ini disebut **mesin Otto empat langkah**.",
    "Yang membuatnya menarik bukan sekadar urutannya, melainkan bagaimana urutan itu mengikat putaran poros engkol, gerak katup, dan waktu pengapian. Memahami satu siklus membantu membaca spesifikasi mesin, membedakan mesin empat langkah dari mesin dua langkah atau rotary, dan memahami mengapa tenaga mesin selalu terkait dengan putaran.",
  ],
  sections: [
    {
      id: "konsep",
      kicker: "01 / THE CONCEPT",
      heading: "Satu ledakan, empat gerakan piston",
      content: [
        p(
          "Mesin empat langkah mengubah energi kimia bahan bakar menjadi energi mekanik melalui pembakaran di dalam silinder. Piston bergerak bolak-balik di dalam silinder, dan gerakan itu dihubungkan oleh batang piston (connecting rod) ke poros engkol (crankshaft) yang berputar.",
        ),
        p(
          "Satu siklus kerja membutuhkan **dua putaran poros engkol**, atau 720 derajat. Di dalam dua putaran itu piston naik-turun empat kali. Setiap langkah punya tugas berbeda: memasukkan campuran, memampatkannya, membakarnya, lalu membuang sisa gas.",
        ),
        p(
          "Urutan ini dijelaskan NASA Glenn Research Center sebagai siklus Otto: dimulai dari langkah hisap pada tekanan dekat atmosfer, dilanjutkan kompresi yang menaikkan tekanan, lalu penambahan panas (pembakaran), dan berakhir dengan pembuangan gas. Pada mesin nyata, katup dan busi bekerja dengan timing yang tidak sesederhana diagram; namun empat langkah dasarnya tetap sama. [[ref:nasa-otto]]",
        ),
      ],
    },
    {
      id: "cara-kerja",
      kicker: "02 / HOW IT WORKS",
      heading: "Empat langkah dalam satu siklus",
      content: [
        p(
          "Diagram berikut menunjukkan satu silinder pada keempat langkah. Fokus pada posisi piston, bukaan katup, dan tanda busi — tiga hal itu cukup untuk membaca sebagian besar fenomena mesin empat langkah.",
        ),
        diagram("four-stroke-cycle"),
        h("Piston, katup, dan poros engkol"),
        ul(
          "**Langkah hisap (intake):** katup masuk terbuka, piston bergerak turun dari titik mati atas (TDC) ke titik mati bawah (BDC). Perbedaan tekanan menghisap campuran udara–bahan bakar ke dalam silinder.",
          "**Langkah kompresi:** kedua katup tertutup, piston bergerak naik dari BDC ke TDC. Volume ruang mengecil, campuran terkompresi, dan tekanan serta suhu naik.",
          "**Langkah tenaga (power):** menjelang akhir kompresi, busi memicu percikan api. Gas yang terbakar memuai dengan cepat dan mendorong piston turun menuju BDC. Inilah langkah yang menghasilkan usaha poros engkol.",
          "**Langkah buang (exhaust):** katup buang terbuka, piston naik dan mendorong gas sisa keluar dari silinder menuju manifold buang.",
        ),
        h("Mengapa disebut empat langkah?"),
        p(
          "Karena setiap silinder memerlukan empat gerakan piston untuk menyelesaikan satu siklus pembakaran. Poros engkol menerima dorongan kuat hanya pada langkah tenaga; pada tiga langkah lainnya, poros justru harus melakukan sebagian kerja untuk menggerakkan piston dan mengatasi gesekan. Roda gila (flywheel) dan silinder-silinder lain yang bekerja bergantian menjaga putaran tetap halus.",
        ),
        image(
          { vehicleSlug: "mercedes-benz-300-sl", photo: "gallery", index: 5 },
          "Ruang mesin Mercedes-Benz 300 SL dengan mesin enam silinder sebaris.",
          "Mesin M198 enam silinder sebaris pada 300 SL (arsip PRV-001). Enam langkah tenaga yang bergantian membantu putaran lebih halus dibanding empat silinder.",
        ),
      ],
    },
    {
      id: "sains",
      kicker: "03 / THE SCIENCE",
      heading: "Tekanan, volume, dan batas efisiensi",
      content: [
        p(
          "Ketika piston menekan campuran udara–bahan bakar, usaha dilakukan pada gas sehingga energi dalamnya naik. Setelah pembakaran, gas bertekanan tinggi mendorong piston dan melakukan usaha ke luar. Mesin panas bekerja dalam siklus seperti ini: sebagian panas diubah menjadi kerja, sebagian lagi harus dibuang ke lingkungan. [[ref:openstax-heat-engines]]",
        ),
        formula({
          name: "Tekanan rata-rata yang bekerja pada piston",
          expression: "p = F / A",
          variables: [
            { symbol: "p", meaning: "tekanan gas di dalam silinder", unit: "Pa" },
            { symbol: "F", meaning: "gaya yang bekerja pada permukaan piston", unit: "N" },
            { symbol: "A", meaning: "luas permukaan piston", unit: "m²" },
          ],
          note: "Untuk membandingkan mesin, luas piston dan langkahnya harus dihitung; tekanan puncak yang tinggi belum tentu berarti tenaga besar bila putaran rendah atau durasinya singkat.",
        }),
        p(
          "Nisbah antara volume silinder saat piston di BDC dan volume ruang bakar saat piston di TDC disebut **rasio kompresi**. Semakin tinggi kompresinya, semakin besar kenaikan tekanan dan suhu pada langkah kompresi — tetapi batasnya ditentukan oleh kecenderungan campuran terbakar terlalu awal (*knock*) dan sifat bahan bakar. Karena itu mesin bertekanan pengisian tinggi modern merancang kompresi, pengapian, dan pendinginan sebagai satu sistem, bukan angka terpisah.",
        ),
        note(
          "Batas termodinamik",
          "Tidak seluruh panas hasil pembakaran dapat diubah menjadi gerak. Gas buang masih membawa energi panas, dan sebagian energi hilang melalui pendinginan serta gesekan. Karena itu efisiensi termal mesin pembakaran dalam selalu di bawah 100%.",
          "limitation",
        ),
      ],
    },
    {
      id: "penerapan",
      kicker: "04 / REAL-WORLD APPLICATION",
      heading: "Membaca mesin di arsip PROVENANCE",
      content: [
        p(
          "Urutan empat langkah yang sama muncul dalam bentuk yang sangat berbeda di seluruh arsip. Perbedaan jumlah silinder, tata letak, dan sistem induksi mengubah karakter mesin, tetapi bukan urutan dasarnya.",
        ),
        application({
          title: "Mercedes-Benz 300 SL (PRV-001) — enam silinder memanjang",
          vehicleSlug: "mercedes-benz-300-sl",
          text: "Mesin M198 2.996 cc naturally aspirated menghasilkan 215 PS @ 5.800 rpm. Karena hanya ada satu langkah tenaga per dua putaran poros engkol pada tiap silinder, enam silinder disusun agar dorongan tenaga datang bergantian dan lebih rapat.",
          points: [
            "Enam silinder sebaris memberi enam langkah tenaga dalam dua putaran poros engkol.",
            "Injeksi bensin langsung mekanis Bosch membantu pengisian campuran, tetapi siklusnya tetap empat langkah.",
          ],
        }),
        application({
          title: "Toyota Starlet GT Turbo (PRV-002) — ringan dan dipaksa bernapas",
          vehicleSlug: "toyota-starlet-gt-turbo",
          text: "Mesin 4E-FTE 1.331 cc empat silinder memakai turbocharger untuk memampatkan udara masuk. Hasilnya 135 PS @ 6.400 rpm dari mesin yang sangat kecil; empat langkahnya tetap sama, hanya jumlah massa udara yang terbakar per siklus yang dinaikkan.",
          points: [
            "Turbo menambah densitas udara masuk, bukan mengubah urutan hisap–kompresi–tenaga–buang.",
            "Bobot 830 kg membuat 135 PS terasa cukup untuk akselerasi.",
          ],
        }),
        application({
          title: "Datsun 240Z (PRV-003) — enam silinder sebaris naturally aspirated",
          vehicleSlug: "datsun-240z",
          text: "Mesin L24 2.393 cc tanpa turbo menghasilkan 150 PS @ 5.600 rpm dan 198 Nm @ 4.400 rpm. Karakter mesin naturally aspirated ditentukan oleh seberapa baik silinder terisi udara pada berbagai putaran.",
        }),
        table({
          caption: "Cara membaca spesifikasi empat langkah",
          columns: ["Istilah di lembar arsip", "Artinya", "Yang perlu dicatat"],
          rows: [
            ["Kapasitas mesin (cc)", "Total volume sapuan seluruh silinder", "Bukan ukuran tenaga; densitas pengisian dan putaran ikut menentukan."],
            ["Tenaga maksimum @ rpm", "Tenaga puncak pada putaran tertentu", "Angka puncak tidak menunjukkan bentuk kurva di putaran rendah."],
            ["Torsi maksimum @ rpm", "Torsi puncak pada putaran tertentu", "Menunjukkan kemampuan mendorong pada putaran tersebut."],
            ["Naturally aspirated / turbo", "Cara udara masuk", "Turbo menaikkan massa udara; tetap memerlukan bahan bakar yang sesuai."],
            ["Rasio kompresi", "Volume BDC dibagi volume TDC", "Tidak selalu tercantum di arsip; tulis “Not available” bila tidak ada sumber."],
          ],
          note: "Istilah di atas adalah kerangka baca umum. Spesifikasi tiap kendaraan mengikuti lembar arsip PRV masing-masing.",
        }),
      ],
    },
    {
      id: "analogi",
      kicker: "05 / THE ANALOGY",
      heading: "Sepeda yang mengayuh empat kali per putaran",
      content: [
        analogy({
          title: "Analogi: mendayung perahu",
          analogy:
            "Bayangkan mendayung perahu: satu kayuhan penuh terdiri dari mencondongkan dayung ke depan, menariknya ke belakang dengan kuat, lalu mengembalikannya. Hanya tarikan kuat yang mendorong perahu maju; gerakan lainnya menyiapkan posisi.",
          mapping:
            "Menarik dayung = langkah tenaga. Mencondongkan dayung = hisap dan kompresi. Mengembalikan dayung = buang. Perahu terus melaju di antara kayuhan karena punya momentum, seperti poros engkol dan roda gila yang menyimpan putaran di antara langkah tenaga.",
          limit:
            "Analogi ini tidak menjelaskan katup, pembakaran, atau kompresi gas. Pada mesin, tenaga datang dari tekanan gas yang memuai, bukan dari tarikan otot, dan tiga langkah lainnya tetap menyerap energi.",
        }),
        note(
          "Mengapa analogi perlu batas",
          "Analogi membantu membayangkan irama, tetapi tidak boleh dipakai sebagai bukti teknis. Setiap kali memakai analogi, sebutkan bagian mana yang tidak sama dengan mesin sebenarnya.",
          "note",
        ),
      ],
    },
    {
      id: "wawasan",
      kicker: "06 / TECHNICAL INSIGHT",
      heading: "Mengapa mesin empat langkah terasa berbeda di putaran rendah",
      content: [
        p(
          "Pada mesin empat silinder empat langkah, setiap dua putaran poros engkol terdapat empat langkah tenaga yang terpisah 180 derajat. Pada mesin enam silinder sebaris, langkah tenaga dapat diatur setiap 120 derajat; pada V8, setiap 90 derajat. Semakin rapat jarak antar-langkah tenaga, semakin halus dorongan yang sampai ke poros engkol, terutama pada putaran rendah.",
        ),
        p(
          "Namun jumlah silinder bukan satu-satunya penentu. Massa bagian yang bergerak, panjang langkah, desain manifold, dan sistem induksi mengubah bagaimana mesin merespons. Itulah sebabnya dua mesin dengan tenaga puncak sama dapat terasa sangat berbeda: yang satu mungkin menghasilkan torsi besar pada 3.000 rpm, yang lain baru “hidup” di atas 6.000 rpm.",
        ),
        glossary(
          {
            term: "TDC (Top Dead Center)",
            definition: "Posisi piston paling atas di dalam silinder; volume ruang bakar mencapai minimum.",
          },
          {
            term: "BDC (Bottom Dead Center)",
            definition: "Posisi piston paling bawah; volume silinder mencapai maksimum.",
          },
          {
            term: "Rasio kompresi",
            definition: "Perbandingan volume silinder saat piston di BDC terhadap volume saat di TDC.",
          },
          {
            term: "Langkah (stroke)",
            definition: "Jarak tempuh piston dari TDC ke BDC atau sebaliknya.",
          },
          {
            term: "Knock (detonasi)",
            definition: "Pembakaran campuran yang tidak terkendali dan terjadi terlalu dini; dapat merusak mesin bila berlanjut.",
          },
        ),
        note(
          "Apa yang tidak diklaim artikel ini",
          "Artikel ini tidak menetapkan angka rasio kompresi, durasi katup, atau pengapian untuk kendaraan tertentu karena data tersebut tidak tersedia seragam di arsip. Nilai seperti itu harus merujuk pada manual atau pengukuran terverifikasi.",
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
          "Mesin Otto empat langkah menyelesaikan satu siklus dalam dua putaran poros engkol: hisap, kompresi, tenaga, buang.",
          "Hanya langkah tenaga yang memberikan usaha ke poros engkol; tiga langkah lainnya menyiapkan atau membersihkan silinder.",
          "Kompresi menaikkan tekanan dan suhu sebelum pembakaran, tetapi dibatasi oleh knock dan sifat bahan bakar.",
          "Turbocharger atau jumlah silinder mengubah karakter mesin, bukan urutan dasar empat langkahnya.",
          "Setiap spesifikasi mesin perlu dibaca bersama satuan dan putaran pengukuran; angka puncak saja tidak menceritakan seluruh kurva.",
        ),
      ],
    },
  ],
  relatedArticles: ["torsi-vs-tenaga", "turbocharger-vs-supercharger", "mesin-rotary-wankel"],
  relatedVehicles: [
    { slug: "toyota-starlet-gt-turbo", reason: "Contoh empat silinder 1.3 liter turbo dengan foto ruang mesin di arsip." },
    { slug: "mercedes-benz-300-sl", reason: "Enam silinder sebaris 3.0 liter naturally aspirated era 1950-an." },
    { slug: "datsun-240z", reason: "Enam silinder sebaris 2.4 liter naturally aspirated dengan torsi di putaran menengah." },
  ],
  references: [
    ref("nasa-otto", {
      title: "Internal Combustion Engine — Otto Cycle",
      authorOrOrganization: "NASA Glenn Research Center",
      publisher: "NASA",
      accessedAt: "2026-12-18",
      url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/internal-combustion-engine-otto-cycle/",
      referenceType: "Institutional Source",
    }),
    ref("openstax-heat-engines", {
      title: "University Physics Volume 2 — 4.2 Heat Engines",
      authorOrOrganization: "OpenStax",
      publisher: "Rice University",
      accessedAt: "2026-12-18",
      url: "https://openstax.org/books/university-physics-volume-2/pages/4-2-heat-engines",
      referenceType: "Book",
    }),
    ref("nist-hp", {
      title: "NIST Guide to the SI, Appendix B.8: Factors for Units Listed Alphabetically",
      authorOrOrganization: "National Institute of Standards and Technology",
      publisher: "NIST",
      accessedAt: "2026-12-18",
      url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8",
      referenceType: "Official Documentation",
    }),
  ],
};
