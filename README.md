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
| `src/app/` | Rute App Router: `/`, `/collection`, `/vehicles/[slug]`, `/categories`, `/about`, `/credits`, `/not-found`, `sitemap.ts`, `robots.ts`, `proxy.ts` |
| `src/components/home` | Hero, koleksi unggulan, indeks kategori, statistik arsip, teaser about |
| `src/components/collection` | Peramban koleksi berbasis query string (cari, filter, urut, grid/daftar) |
| `src/components/vehicle` | Hero kendaraan, sub-nav scroll-spy, spesifikasi, gambar teknik + lightbox, fakta, galeri + lightbox, kendaraan terkait, pager |
| `src/data/vehicles.ts` | 12 entri kendaraan (PRV-001 … PRV-012), spesifikasi, sejarah, fakta, sumber |
| `src/data/photos.ts` | 92 foto Wikimedia Commons beserta penulis, lisensi, dan URL sumber |
| `src/data/categories.ts`, `stats.ts` | 8 kategori dan agregasi statistik |
| `src/data/creator.ts`, `site.ts` | Profil pembuat dan origin situs |
| `public/images/vehicles/` | Berkas foto per kendaraan (hero + galeri) |

## Catatan data

- Foto berasal dari Wikimedia Commons dengan lisensi terbuka (CC BY, CC BY-SA, CC0, domain publik); atribusi lengkap ada di `/credits` dan penampil galeri.
- Gambar teknik empat tampak adalah gambar arsip yang disajikan di PROVENANCE, bukan blueprint pabrikan. Situs menyajikan varian AVIF dan WebP (800/1280/1920 px); berkas JPEG sumber disimpan lokal di `img/gamtek/` dan tidak ikut di-commit.
- Nilai spesifikasi yang belum terverifikasi ditulis `Not available`.
- Statistik arsip dihitung langsung dari data di `src/data/`.
