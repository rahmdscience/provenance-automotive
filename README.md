# PROVENANCE — Arsip Otomotif

Situs editorial statis bertema arsip museum otomotif: katalog kendaraan klasik dan legendaris, lembar spesifikasi teknis, ilustrasi empat tampak, galeri foto berlisensi, serta catatan sejarah. Dibangun oleh **Rahmad Sains Al Hafidz** ([@rahmdsai](https://www.instagram.com/rahmdsai/)).

## Menjalankan

```bash
npm install
npm run dev      # pengembangan di http://localhost:3000
npm run build    # build produksi
npm run start -- -p 3000
```

Setel `NEXT_PUBLIC_SITE_URL` (mis. `https://domain-anda.tld`) sebelum build produksi agar `canonical`, Open Graph, `sitemap.xml`, dan `robots.txt` memakai domain yang benar. Tanpa itu, situs memakai origin pengganti `https://provenance.example`.

## Deploy ke Cloudflare Workers

Proyek memakai adapter OpenNext (`@opennextjs/cloudflare`) dengan konfigurasi Worker di `wrangler.jsonc` dan `open-next.config.ts`. Nama Worker di `wrangler.jsonc` (`name`) dan service binding `WORKER_SELF_REFERENCE` (`service`) harus sama dengan nama Worker di dashboard Cloudflare, yaitu `provenance-automotive`.

Di dashboard Cloudflare (**Worker → Settings → Build**), gunakan:

- **Build command:** `npx @opennextjs/cloudflare build`
- **Deploy command:** `npx wrangler deploy`
- **Build variable (opsional):** `NEXT_PUBLIC_SITE_URL=https://<domain-atau-subdomain-anda>`

Untuk mencoba di runtime Workers secara lokal: `npm run preview`. Untuk deploy dari mesin lokal setelah `npx wrangler login`: `npm run deploy`.

## Struktur

| Path | Isi |
|---|---|
| `src/app/` | Rute App Router: `/`, `/collection`, `/vehicles/[slug]`, `/categories`, `/under-the-hood`, `/under-the-hood/[slug]`, `/under-the-hood/category/[slug]`, `/about`, `/credits`, `/not-found`, `sitemap.ts`, `robots.ts`, `proxy.ts` |
| `src/components/home` | Hero, koleksi unggulan, indeks kategori, statistik arsip, teaser about |
| `src/components/collection` | Peramban koleksi berbasis query string (cari, filter, urut, grid/daftar) |
| `src/components/vehicle` | Hero kendaraan, sub-nav scroll-spy, spesifikasi, gambar teknik + lightbox, fakta, galeri + lightbox, kendaraan terkait, pager |
| `src/components/knowledge` | Komponen UNDER THE HOOD: masthead, artikel unggulan, indeks kategori, peramban arsip, catatan editorial, blok artikel (termasuk catatan interpretasi editorial), renderer rujukan, teks inline, `Tex` (KaTeX), daftar isi, aksi baca, artikel/kendaraan terkait, pager |
| `src/data/under-the-hood/` | Kategori, 10 berkas pengetahuan (`articles/`), metadata 10 diagram edukasi (`diagram-meta.ts`), helper blok, validasi, dan selektor relasi (`index.ts`, `format.ts`, `types.ts`) |
| `src/data/vehicles.ts` | 12 entri kendaraan (PRV-001 … PRV-012), spesifikasi, sejarah, fakta, sumber |
| `src/data/photos.ts` | 92 foto Wikimedia Commons beserta penulis, lisensi, dan URL sumber |
| `src/data/categories.ts`, `stats.ts` | 8 kategori dan agregasi statistik |
| `src/data/creator.ts`, `site.ts` | Profil pembuat dan origin situs |
| `public/images/vehicles/` | Berkas foto per kendaraan (hero + galeri) |

## Catatan data

- Foto berasal dari Wikimedia Commons dengan lisensi terbuka (CC BY, CC BY-SA, CC0, domain publik); atribusi lengkap ada di `/credits` dan penampil galeri.
- Gambar teknik empat tampak adalah gambar arsip yang disajikan di PROVENANCE, bukan blueprint pabrikan. Situs menyajikan varian AVIF dan WebP (800/1280/1920 px); berkas JPEG sumber disimpan lokal di `img/gamtek/` dan tidak ikut di-commit.
- Diagram UNDER THE HOOD juga disajikan sebagai varian AVIF dan WebP (800/1280/1920 px) di `public/images/under-the-hood/<slug-artikel>/`; berkas JPEG sumber disimpan lokal di `img/under-the-hood/` dan tidak ikut di-commit.
- Nilai spesifikasi yang belum terverifikasi ditulis `Not available`.
- Statistik arsip dihitung langsung dari data di `src/data/`.

## UNDER THE HOOD — arsip pengetahuan

UNDER THE HOOD adalah ruang pengetahuan editorial PROVENANCE: penjelasan rekayasa, aerodinamika, sejarah, dan budaya otomotif yang menyatu dengan identitas arsip museum. Tidak ada CMS atau basis data — seluruh berkas adalah data TypeScript bertipe di `src/data/under-the-hood/` dan dirender sebagai halaman statis oleh App Router.

### Rute

| Rute | Isi |
|---|---|
| `/under-the-hood` | Masthead arsip, berkas unggulan, indeks 7 kategori, berkas terbaru, peramban arsip (cari/filter/urut) dengan state di URL, catatan editorial, tautan kendaraan |
| `/under-the-hood/[slug]` | Artikel: breadcrumb, identitas & metadata, aksi baca, daftar isi dengan scroll-spy, 7 bagian inti + daftar rujukan otomatis, artikel & kendaraan terkait, pager |
| `/under-the-hood/category` | Direktori 7 kategori |
| `/under-the-hood/category/[slug]` | Berkas per kategori, jumlah nyata, kategori lain, tautan filter ke arsip |

Rute dibangun sebagai konten statis (SSG). `src/proxy.ts` menjaga `/vehicles/:slug` dan seluruh rute UNDER THE HOOD: slug artikel/kategori yang tidak dikenal, sub-jalur liar, dan slug kendaraan tak dikenal ditulis ulang ke halaman editorial 404 (`/arsip-tidak-ditemukan`) sehingga status HTTP-nya benar-benar 404. Artikel yang belum `status: "published"` tidak pernah masuk indeks, pencarian, sitemap, atau daftar relasi.

### Struktur data

- `types.ts` — tipe `KnowledgeArticle`, `ArticleBlock` (15 jenis blok: paragraf, heading, daftar, langkah, tabel, catatan, rumus, analogi, penerapan, glosarium, poin kunci, gambar, diagram, artikel terkait, kendaraan terkait), `ArticleHero`, `ArticleReference`, dll.
- `categories.ts` — 7 kategori tetap dengan `slug`, `code` (ENG, FND, AER, HIS, MOT, CUL, MFG), `name` (kicker Inggris), `label` (Indonesia), deskripsi, topik, dan glyph SVG.
- `articles/*.ts` — satu berkas per artikel, memakai helper dari `helpers.ts` (aman terhadap teks: tanpa HTML mentah; `dangerouslySetInnerHTML` hanya dipakai `Tex.tsx` untuk keluaran KaTeX dari data lokal bertipe dengan `trust: false`).
- **Kutipan & pembedaan klaim** — klaim teknis faktual memakai penanda `[[ref:<id>]]` yang dirender menjadi tautan nomor ke daftar rujukan. Setiap rujukan wajib dikutip minimal sekali di dalam teks. Penilaian atau opini redaksi ditulis sebagai blok `note` bervariant `"interpretation"`, dirender dengan label **Interpretasi Editorial** agar tidak dibaca sebagai fakta bersumber. Analogi selalu menyertakan bagian `limit` (batas analogi).
- **Matematika (LaTeX)** — rumus dan simbol ditulis dalam LaTeX lalu dirender di server oleh KaTeX (`katex@0.19.4`, `output: "htmlAndMathml"`, `trust: false`) melalui `Tex.tsx`. Blok `formula` memakai mode display; notasi inline di teks memakai penanda `[[tex:...]]`. Jangan menulis delimiter `$...$` atau tanda `%` mentah; validasi akan menolaknya.
- `diagram-meta.ts` — metadata 10 diagram edukasi PROVENANCE (judul, alt text, caption, path dasar varian gambar, dimensi), masing-masing berlabel jujur `Educational Diagram` / `Simplified Technical Illustration` / `Conceptual Schematic` dan menyatakan bukan gambar teknik pabrikan. Varian AVIF/WebP dipilih lewat `<picture>` + `sizes` di `DiagramImage.tsx`.
- `index.ts` — selektor publik, pencarian, relasi artikel↔kendaraan dua arah, dan `knowledgeIntegrityReport` untuk validasi integritas data (referensi tak terkutip, sintaks LaTeX, batas analogi, blok interpretasi, relasi, dan diagram).
- `format.ts` — estimasi waktu baca (`200` kata/menit), format tanggal aman, `isValidIsoDate`, pembersih markup inline.

### Menambah berkas pengetahuan

1. Buat `src/data/under-the-hood/articles/<slug>.ts` yang mengekspor `KnowledgeArticle`: `id` baru (`UTH-011`, …), `slug`, `order`, `status` (`"draft"` atau `"published"`), `category` (salah satu id kategori), `title`, `subtitle`, `excerpt`, `contentType`, `difficulty`, `author`, `publishedAt`, `updatedAt` (ISO `YYYY-MM-DD`), `tags`, `hero` (foto arsip dengan `vehicleSlug` + crop, diagram, atau kosong untuk tata letak tipografis), `sections` (7 bagian dengan `id` tetap: `konsep`, `cara-kerja`, `sains`, `penerapan`, `analogi`, `wawasan`, `poin-kunci`), `references`, `relatedArticles`, dan `relatedVehicles`.
2. Impor artikel baru di `src/data/under-the-hood/index.ts` dan tambahkan ke array `allKnowledgeArticles` (diagram baru didaftarkan di `diagram-meta.ts`; siapkan varian gambar 800/1280/1920 AVIF+WebP di `public/images/under-the-hood/<slug-artikel>/`).
3. Tulis isi memakai helper blok. Kutipan memakai `[[ref:<id>]]`; rujukan wajib punya `url` sumber yang bisa diverifikasi dan harus dikutip di dalam teks. Tulis rumus dengan LaTeX (blok `formula` atau `[[tex:...]]` inline). Jangan mengarang angka, kutipan, atau tautan; tulis `"Not available"` / `"Not verified"` bila belum terverifikasi. Opini redaksi dibungkus `interpretation(title, text)`, dan setiap analogi wajib punya `limit`.
4. Relasi artikel→kendaraan ditulis di `relatedVehicles` (slug kendaraan harus ada); relasi sebaliknya muncul otomatis di halaman kendaraan bagian `#pengetahuan` (sub-nav 08). Artikel terkait boleh menyebut slug artikel lain; bila kosong, selektor memilih artikel sekategori/lain secara aman.
5. Jalankan `npx tsc --noEmit`, `npx eslint .`, dan `npm run build`. Untuk memeriksa integritas data:

```bash
npx --yes tsx -e "import { knowledgeIntegrityReport, getKnowledgeStats } from './src/data/under-the-hood/index'; console.log(knowledgeIntegrityReport, getKnowledgeStats());"
```

### Pencarian, filter, dan relasi

- Pencarian tidak peka huruf besar/kecil maupun diakritik, mencakup judul, subjudul, ringkasan, nama/kode/label kategori, subkategori, jenis konten, tingkat, tag, dan istilah teknis. Pencocokan memakai semua kata kunci (AND).
- Filter: kategori, tingkat kesulitan, jenis konten, tag. Urutan: terbaru diterbitkan (default), terakhir diperbarui, A–Z, estimasi waktu baca. Semua keadaan tersimpan di query string (`q`, `category`, `difficulty`, `type`, `tag`, `sort`) dan dipulihkan saat halaman dimuat ulang atau dibagikan; parameter tak dikenal diabaikan dengan aman.
- Hasil kosong menampilkan panel `NO MATCHING RECORDS` dengan tombol reset dan saran cepat. Tanpa paginasi.
- Metadata artikel memakai `title` dari judul bersih, `description` dari ringkasan, canonical, Open Graph `article` + gambar hanya bila hero benar-benar foto, serta JSON-LD `TechArticle` yang hanya memuat data nyata (tanggal valid, waktu baca terhitung, rujukan tidak pernah dikarang).
- `sitemap.xml` memuat indeks pengetahuan, direktori kategori, 10 artikel, dan 7 kategori, di samping rute lama.

### Aksesibilitas, print, dan QA

- Navigasi utama (desktop & mobile) dan footer memuat tautan UNDER THE HOOD dengan state aktif; halaman kendaraan mendapat bagian `08 Pengetahuan`.
- Artikel memakai `aria-labelledby`, breadcrumb, tabel dalam region yang bisa difokus, diagram dalam region yang bisa difokus, tombol dengan label, `aria-live` untuk umpan balik salin/bagikan, serta menghormati `prefers-reduced-motion`.
- Pada layar di bawah 768 px, diagram 16:9 tidak menyusut sampai teksnya tidak terbaca: pelat diagram memakai kanvas gulir horizontal (sekitar 730 px) dengan region yang bisa difokus, petunjuk “geser diagram”, dan tanpa overflow halaman. Semua label tetap utuh dan dapat dijangkau dengan geser atau keyboard.
- Stylesheet `@media print` di `src/app/globals.css` menyembunyikan navigasi, daftar isi, aksi, pager, blok terkait, dan petunjuk geser diagram, mengembalikan kanvas diagram ke lebar cetak tanpa gulir, lalu meratakan artikel menjadi tinta hitam di atas putih.
- QA dilakukan dengan `tsc`, ESLint, validasi `knowledgeIntegrityReport`, build produksi, audit Playwright untuk seluruh rute lama dan baru (status, 404, pencarian/filter/urut, URL state, seluruh 10 artikel, 7 kategori, 12 kendaraan, lebar 375/768/1024/1440, reduced-motion, print, KaTeX, kutipan, serta pemeriksaan gambar diagram dan varian responsifnya), lalu build OpenNext + `wrangler deploy --dry-run`.
