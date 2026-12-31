# PROVENANCE — Arsip Otomotif

Situs editorial bertema arsip museum otomotif: katalog kendaraan klasik dan legendaris, lembar spesifikasi teknis, ilustrasi empat tampak, galeri foto berlisensi, catatan sejarah, serta UNDER THE HOOD dengan Meja Editorial (CMS) untuk mengelola artikel, kategori, dan media. Dibangun oleh **Rahmad Sains Al Hafidz** ([@rahmdsai](https://www.instagram.com/rahmdsai/)).

## Menjalankan

```bash
npm install
npm run dev      # pengembangan di http://localhost:3000
npm run build    # build produksi
npm run start -- -p 3000
```

Setel `NEXT_PUBLIC_SITE_URL` (mis. `https://domain-anda.tld`) sebelum build produksi agar `canonical`, Open Graph, `sitemap.xml`, dan `robots.txt` memakai domain yang benar. Tanpa itu, situs memakai origin pengganti `https://provenance.example`.

### Menyiapkan Meja Editorial secara lokal

Tanpa binding Cloudflare, CMS menyimpan data ke folder lokal `.cms/` (gitignored) sehingga `/admin` bisa dicoba langsung di `next dev`/`next start`.

1. Buat kata sandi editorial (minimal 12 karakter) dan hash-nya:

   ```bash
   npm run hash:admin -- "kata-sandi-panjang-anda"
   ```

   Perintah ini mencetak `ADMIN_PASSWORD_HASH` dan `AUTH_SECRET`. Format hash memakai pemisah titik dua (`pbkdf2:sha256:100000:<salt>:<hash>`) agar pemuat `.env` tidak mengekspansi tanda `$`. Jumlah iterasi 100.000 dipilih karena WebCrypto Cloudflare Workers membatasi PBKDF2 maksimal 100.000 iterasi; hash lama dengan iterasi lebih tinggi perlu dibuat ulang lewat skrip ini.

2. Salin `.env.example` menjadi `.env.local` (untuk `next dev`/`next start`; `.dev.vars` untuk `wrangler` preview), lalu isi `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, dan `AUTH_SECRET` (minimal 24 karakter). Variabel opsional `CMS_LOCAL_DIR` mengganti lokasi `.cms/`.
3. Jalankan aplikasi, buka `/admin/login`, dan masuk dengan akun tersebut. Sesi disimpan pada cookie HMAC `provenance_admin` (httpOnly, SameSite lax, Secure di luar localhost, berlaku 12 jam). Login dibatasi 8 percobaan gagal per 10 menit per email+IP (in-memory, best-effort per instance).
4. Ingin mengosongkan data lokal? Hentikan server lalu hapus folder `.cms/`.

## Deploy ke Cloudflare Workers

Proyek memakai adapter OpenNext (`@opennextjs/cloudflare`) dengan konfigurasi Worker di `wrangler.jsonc` dan `open-next.config.ts`. Nama Worker di `wrangler.jsonc` (`name`) dan service binding `WORKER_SELF_REFERENCE` (`service`) harus sama dengan nama Worker di dashboard Cloudflare, yaitu `provenance-automotive`.

Di dashboard Cloudflare (**Worker → Settings → Build**), gunakan:

- **Build command:** `npx @opennextjs/cloudflare build`
- **Deploy command:** `npx wrangler deploy`
- **Build variable (opsional):** `NEXT_PUBLIC_SITE_URL=https://<domain-atau-subdomain-anda>`

Untuk mencoba di runtime Workers secara lokal: `npm run preview`. Untuk deploy dari mesin lokal setelah `npx wrangler login`: `npm run deploy`.

### Sumber daya Cloudflare untuk CMS

`wrangler.jsonc` mendefinisikan binding D1 `CMS_DB` untuk dokumen dan binding Workers KV `CMS_MEDIA` untuk byte media. KV dipilih agar CMS bisa berjalan di paket gratis tanpa mengaktifkan penagihan R2; batas nilai KV 25 MB dan unggahan CMS dibatasi 12 MB. Sebelum deploy produksi, pastikan `database_id` dan `id` namespace KV di `wrangler.jsonc` sudah berisi nilai nyata:

```bash
npx wrangler d1 create provenance-cms          # salin database_id ke wrangler.jsonc
npx wrangler kv namespace create CMS_MEDIA     # salin id ke wrangler.jsonc
npx wrangler d1 migrations apply CMS_DB --remote
npx wrangler secret put ADMIN_EMAIL
npx wrangler secret put ADMIN_PASSWORD_HASH
npx wrangler secret put AUTH_SECRET
```

Untuk preview lokal dengan runtime Workers (`npm run preview`), terapkan migrasi ke D1 lokal (`npx wrangler d1 migrations apply CMS_DB --local`) dan isi `.dev.vars`. Aplikasi juga membuat tabel `cms_documents` secara malas saat kueri pertama, tetapi migrasi di `migrations/` tetap disediakan untuk provisioning yang eksplisit.

## Meja Editorial (CMS)

Meja Editorial adalah CMS internal untuk UNDER THE HOOD. Semua rute `/admin/*` (kecuali `/admin/login`) dan API `/api/admin/media` dilindungi; permintaan tanpa sesi valid diarahkan ke halaman masuk atau dijawab `401`.

### Alur kerja editorial

- **Daftar artikel** (`/admin/articles`): tab status Terbit / Terjadwal / Draf, pencarian, dan tombol duplikat. Artikel arsip dasar yang belum disunting ditandai sebagai berkas arsip; menyuntingnya membuat overlay CMS tanpa mengubah data TypeScript.
- **Editor** (`/admin/articles/[id]`): mengubah identitas (judul, slug, ringkasan, kategori, tingkat, jenis konten, penulis, tanggal, tag), hero (foto arsip, media CMS, diagram, atau kosong), bagian bernomor, seluruh 15 jenis blok (paragraf, heading, daftar, langkah, tabel, catatan, rumus, analogi, penerapan, glosarium, poin kunci, gambar, diagram, artikel terkait, kendaraan terkait), rujukan, artikel terkait, dan kendaraan terkait. Panel samping menampilkan kesalahan validasi dan peringatan secara langsung.
- **Aksi simpan**: Simpan perubahan / simpan draf, Terbitkan sekarang, Jadwalkan terbit (tanggal+jam), atau kembalikan ke draf. Penerbitan dan penjadwalan memakai validasi integritas yang sama dengan arsip dasar (batas analogi, blok interpretasi, rujukan terkutip, LaTeX, relasi kendaraan, dan bentrok slug); draf boleh disimpan meski belum lolos. Artikel terjadwal otomatis tampil di publik begitu waktunya lewat, tanpa cron atau build ulang.
- **Pratinjau** (`/admin/articles/[id]/preview`): merender artikel apa pun (draf/terjadwal/terbit) dengan komponen artikel publik, ditandai banner pratinjau, dan tidak diindeks mesin pencari.
- **Kategori** (`/admin/categories`): 7 kategori memiliki kode dan slug tetap; yang bisa disunting adalah label, deskripsi, dan topik. Tombol reset mengembalikan teks kategori ke arsip dasar.
- **Media** (`/admin/media`): unggah gambar (JPEG, PNG, WebP, AVIF, GIF; SVG ditolak), maksimal 12 MB. Nama berkas dan dimensi dibaca otomatis dari berkas; alt text wajib untuk dipakai sebagai hero. Berkas disimpan di Workers KV `CMS_MEDIA` (atau `.cms/media`) dan disajikan lewat `/media/<key>` dengan `Cache-Control: immutable` serta `X-Content-Type-Options: nosniff`; validator menolak berkas yang bukan gambar meski ekstensi/MIME-nya mengaku gambar. Media yang masih dirujuk artikel (termasuk draf) tidak bisa dihapus.
- **Hapus artikel**: artikel CMS baru dihapus permanen beserta draf; overlay pada artikel arsip dasar dihapus untuk mengembalikan versi arsip dasar.
- **Batch/ekspor**: belum ada. Data CMS tersimpan sebagai dokumen JSON generik di tabel `cms_documents` (D1) atau `.cms/documents.json`; media di Workers KV `CMS_MEDIA` atau `.cms/media/`.

### Keamanan

- Autentikasi memakai satu akun (`ADMIN_EMAIL`) dengan verifikasi PBKDF2-SHA256 100.000 iterasi dan perbandingan waktu-konstan. Kata sandi asli tidak pernah disimpan; hanya hash di `ADMIN_PASSWORD_HASH`.
- Sesi berupa cookie `provenance_admin` bertanda tangan HMAC-SHA256 (`AUTH_SECRET` minimal 24 karakter), httpOnly, SameSite lax, Secure di luar localhost, berlaku 12 jam. `src/lib/cms/session-token.ts` dipakai bersama oleh server action, route handler, dan `src/proxy.ts`.
- Percobaan login gagal dibatasi 8 kali per 10 menit per email+IP. Throttle bersifat in-memory dan best-effort per instance Worker; gunakan kata sandi panjang dan `AUTH_SECRET` acak untuk produksi.
- Konten artikel dirender dari data bertipe tanpa `dangerouslySetInnerHTML` liar; satu-satunya pengecualian adalah keluaran KaTeX server dengan `trust: false` untuk rumus LaTeX dari data editorial.

## Struktur

| Path | Isi |
|---|---|
| `src/app/` | Rute App Router: `/`, `/collection`, `/vehicles/[slug]`, `/categories`, `/under-the-hood`, `/under-the-hood/[slug]`, `/under-the-hood/category/[slug]`, `/about`, `/credits`, `/not-found`, `sitemap.ts`, `robots.ts`, `proxy.ts` |
| `src/app/admin/` | Meja Editorial: `/admin/login`, dashboard `/admin`, daftar artikel, editor artikel + pratinjau, perpustakaan media `/admin/media`, pengaturan kategori `/admin/categories` |
| `src/app/api/admin/media/` | Route handler terautentikasi untuk unggah/daftar/sunting/hapus metadata media |
| `src/app/media/[...key]/` | Penyaji berkas media CMS dari Workers KV atau `.cms/media` dengan key tervalidasi dan cache immutable |
| `src/lib/cms/` | Lapisan CMS: `store.ts` (D1/KV + fallback filesystem), `articles.ts` (CRUD, overlay baseline, validasi, jadwal), `archive.ts` (gabungan arsip saat request), `media.ts`, `auth.ts`, `session-token.ts`, `public-check.ts` |
| `src/components/home` | Hero, koleksi unggulan, indeks kategori, statistik arsip, teaser about |
| `src/components/collection` | Peramban koleksi berbasis query string (cari, filter, urut, grid/daftar) |
| `src/components/vehicle` | Hero kendaraan, sub-nav scroll-spy, spesifikasi, gambar teknik + lightbox, fakta, galeri + lightbox, kendaraan terkait, pager |
| `src/components/knowledge` | Komponen UNDER THE HOOD: masthead, artikel unggulan, indeks kategori, peramban arsip, catatan editorial, blok artikel (termasuk catatan interpretasi editorial), renderer rujukan, teks inline, `Tex` (KaTeX), daftar isi, aksi baca, artikel/kendaraan terkait, pager |
| `src/data/under-the-hood/` | Kategori, arsip dasar 10 berkas (`baseline.ts` + modul `articles/`), metadata 10 diagram edukasi (`diagram-meta.ts`), helper blok, validasi (`validate.ts`), dan selektor relasi (`index.ts`, `format.ts`, `types.ts`) |
| `src/data/vehicles.ts` | 12 entri kendaraan (PRV-001 … PRV-012), spesifikasi, sejarah, fakta, sumber |
| `src/data/photos.ts` | 92 foto Wikimedia Commons beserta penulis, lisensi, dan URL sumber |
| `src/data/categories.ts`, `stats.ts` | 8 kategori dan agregasi statistik |
| `src/data/creator.ts`, `site.ts` | Profil pembuat dan origin situs |
| `src/components/site/SiteChrome.tsx` | Menyembunyikan navigasi/footer publik di rute `/admin` |
| `migrations/` | SQL migrasi D1 (`0001_cms_documents.sql`) |
| `scripts/hash-admin-password.mjs` | Pembuat hash PBKDF2 dan `AUTH_SECRET` untuk akun editorial |
| `public/images/vehicles/` | Berkas foto per kendaraan (hero + galeri) |

## Catatan data

- Foto berasal dari Wikimedia Commons dengan lisensi terbuka (CC BY, CC BY-SA, CC0, domain publik); atribusi lengkap ada di `/credits` dan penampil galeri.
- Gambar teknik empat tampak adalah gambar arsip yang disajikan di PROVENANCE, bukan blueprint pabrikan. Situs menyajikan varian AVIF dan WebP (800/1280/1920 px); berkas JPEG sumber disimpan lokal di `img/gamtek/` dan tidak ikut di-commit.
- Diagram UNDER THE HOOD juga disajikan sebagai varian AVIF dan WebP (800/1280/1920 px) di `public/images/under-the-hood/<slug-artikel>/`; berkas JPEG sumber disimpan lokal di `img/under-the-hood/` dan tidak ikut di-commit.
- Nilai spesifikasi yang belum terverifikasi ditulis `Not available`.
- Statistik arsip dihitung dari arsip dasar di `src/data/` yang digabung dengan artikel terbit di CMS saat request.

## UNDER THE HOOD — arsip pengetahuan

UNDER THE HOOD adalah ruang pengetahuan editorial PROVENANCE: penjelasan rekayasa, aerodinamika, sejarah, dan budaya otomotif yang menyatu dengan identitas arsip museum. Sumber kebenarannya adalah 10 berkas arsip dasar bertipe TypeScript di `src/data/under-the-hood/` yang dilapisi oleh dokumen CMS (D1 di produksi, `.cms/` secara lokal) saat request.

Setiap `id` artikel memiliki tepat satu versi aktif: selama belum ada dokumen CMS untuk `id` tersebut, arsip dasar yang dipakai; setelah disunting lewat Meja Editorial, dokumen CMS menjadi overlay untuk `id` itu. Menghapus override mengembalikan berkas ke versi arsip dasar. Artikel CMS baru mendapat `id` berikutnya (`UTH-011`, `UTH-012`, …). Semua halaman publik, sitemap, pencarian, kategori, dan halaman kendaraan membaca arsip gabungan ini pada waktu request (`export const instant = false`), sehingga terbit/jadwal langsung berlaku tanpa build ulang. `src/proxy.ts` memeriksa metadata slug yang benar-benar terlihat publik (beserta jadwal yang sudah jatuh tempo) dan menulis ulang slug draf/terjadwal/asing ke `/arsip-tidak-ditemukan` dengan status 404 asli.

### Rute

| Rute | Isi |
|---|---|
| `/under-the-hood` | Masthead arsip, berkas unggulan, indeks 7 kategori, berkas terbaru, peramban arsip (cari/filter/urut) dengan state di URL, catatan editorial, tautan kendaraan |
| `/under-the-hood/[slug]` | Artikel: breadcrumb, identitas & metadata, aksi baca, daftar isi dengan scroll-spy, 7 bagian inti + daftar rujukan otomatis, artikel & kendaraan terkait, pager |
| `/under-the-hood/category` | Direktori 7 kategori |
| `/under-the-hood/category/[slug]` | Berkas per kategori, jumlah nyata, kategori lain, tautan filter ke arsip |

Rute publik UNDER THE HOOD dibangun saat request (`export const instant = false`) karena arsip yang terlihat adalah gabungan arsip dasar dan dokumen CMS, termasuk artikel terjadwal yang sudah jatuh tempo. `src/proxy.ts` menjaga `/vehicles/:slug` dan seluruh rute UNDER THE HOOD: slug artikel/kategori yang tidak dikenal, sub-jalur liar, dan slug kendaraan tak dikenal ditulis ulang ke halaman editorial 404 (`/arsip-tidak-ditemukan`) sehingga status HTTP-nya benar-benar 404. Artikel yang belum `status: "published"` (atau terjadwal di masa depan) tidak pernah masuk indeks, pencarian, sitemap, atau daftar relasi.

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

1. Untuk artikel baru, gunakan Meja Editorial: tombol **Artikel Baru** membuat draf `UTH-0xx` berikutnya dengan blok editor lengkap. Isi dan sunting lewat `/admin/articles/[id]`, lalu terbitkan atau jadwalkan.
2. Untuk menambah berkas ke arsip dasar berbasis kode (mis. saat pengembangan fitur atau migrasi data): buat `src/data/under-the-hood/articles/<slug>.ts` yang mengekspor `KnowledgeArticle` dengan bentuk yang sama seperti 10 berkas yang ada, lalu impor di `src/data/under-the-hood/baseline.ts` dan tambahkan ke `baselineKnowledgeArticles`. Jangan mengedit artikel yang sudah di-overlay CMS karena dokumen CMS yang akan menang saat request.
3. Tulis isi dengan helper blok. Kutipan memakai `[[ref:<id>]]`; rujukan wajib punya `url` sumber yang bisa diverifikasi dan harus dikutip di dalam teks. Tulis rumus dengan LaTeX (blok `formula` atau `[[tex:...]]` inline). Jangan mengarang angka, kutipan, atau tautan; tulis `"Not available"` / `"Not verified"` bila belum terverifikasi. Opini redaksi memakai blok `note` varian `"interpretation"`, dan setiap analogi wajib punya `limit`.
4. Relasi artikel→kendaraan ditulis di `relatedVehicles` (slug kendaraan harus ada); relasi sebaliknya muncul otomatis di halaman kendaraan bagian `#pengetahuan` (sub-nav 08). Artikel terkait boleh menyebut slug artikel lain; bila kosong, selektor memilih artikel sekategori/lain secara aman.
5. Jalankan `npx tsc --noEmit`, `npx eslint .`, dan `npm run build`. Untuk memeriksa integritas arsip dasar:

```bash
npx --yes tsx -e "import { knowledgeIntegrityReport, getKnowledgeStats } from './src/data/under-the-hood/index'; console.log(knowledgeIntegrityReport, getKnowledgeStats());"
```

### Pencarian, filter, dan relasi

- Pencarian tidak peka huruf besar/kecil maupun diakritik, mencakup judul, subjudul, ringkasan, nama/kode/label kategori, subkategori, jenis konten, tingkat, tag, dan istilah teknis. Pencocokan memakai semua kata kunci (AND).
- Filter: kategori, tingkat kesulitan, jenis konten, tag. Urutan: terbaru diterbitkan (default), terakhir diperbarui, A–Z, estimasi waktu baca. Semua keadaan tersimpan di query string (`q`, `category`, `difficulty`, `type`, `tag`, `sort`) dan dipulihkan saat halaman dimuat ulang atau dibagikan; parameter tak dikenal diabaikan dengan aman.
- Hasil kosong menampilkan panel `NO MATCHING RECORDS` dengan tombol reset dan saran cepat. Tanpa paginasi.
- Metadata artikel memakai `title` dari judul bersih, `description` dari ringkasan, canonical, Open Graph `article` + gambar hanya bila hero benar-benar foto, serta JSON-LD `TechArticle` yang hanya memuat data nyata (tanggal valid, waktu baca terhitung, rujukan tidak pernah dikarang).
- `sitemap.xml` memuat indeks pengetahuan, direktori kategori, seluruh artikel yang terlihat publik saat request (arsip dasar + CMS terbit/jatuh tempo), dan 7 kategori, di samping rute lama.

### Aksesibilitas, print, dan QA

- Navigasi utama (desktop & mobile) dan footer memuat tautan UNDER THE HOOD dengan state aktif; halaman kendaraan mendapat bagian `08 Pengetahuan`.
- Artikel memakai `aria-labelledby`, breadcrumb, tabel dalam region yang bisa difokus, diagram dalam region yang bisa difokus, tombol dengan label, `aria-live` untuk umpan balik salin/bagikan, serta menghormati `prefers-reduced-motion`.
- Pada layar di bawah 768 px, diagram 16:9 tidak menyusut sampai teksnya tidak terbaca: pelat diagram memakai kanvas gulir horizontal (sekitar 730 px) dengan region yang bisa difokus, petunjuk “geser diagram”, dan tanpa overflow halaman. Semua label tetap utuh dan dapat dijangkau dengan geser atau keyboard.
- Stylesheet `@media print` di `src/app/globals.css` menyembunyikan navigasi, daftar isi, aksi, pager, blok terkait, dan petunjuk geser diagram, mengembalikan kanvas diagram ke lebar cetak tanpa gulir, lalu meratakan artikel menjadi tinta hitam di atas putih.
- QA dilakukan dengan `tsc`, ESLint, validasi `knowledgeIntegrityReport`, build produksi, audit Playwright untuk seluruh rute lama dan baru (status, 404, pencarian/filter/urut, URL state, seluruh 10 artikel, 7 kategori, 12 kendaraan, lebar 375/768/1024/1440, reduced-motion, print, KaTeX, kutipan, serta pemeriksaan gambar diagram dan varian responsifnya), audit CMS (autentikasi dan guard, unggah/validasi/hapus media, draf/pratinjau/terbit/jadwal, override dan revert arsip dasar, kategori, 15 jenis blok, 404 pratinjau, lebar 375–1440 tanpa overflow), lalu build OpenNext + `wrangler deploy --dry-run`.
