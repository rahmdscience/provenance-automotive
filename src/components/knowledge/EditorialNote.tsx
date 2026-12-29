import { creator } from "@/data/creator";

const principles = [
  {
    code: "01",
    title: "Akurasi yang bisa diperiksa",
    text: "Fakta teknis dan historis diusahakan terlacak ke sumber publik yang bisa dibuka. Bila sebuah nilai belum terverifikasi, berkas menuliskannya sebagai “Not available” atau “Not verified” — bukan menebaknya agar terdengar meyakinkan.",
  },
  {
    code: "02",
    title: "Referensi yang bisa ditelusuri",
    text: "Setiap berkas mencantumkan daftar rujukan di bagian akhir. Klaim teknis faktual di dalam teks diberi nomor yang menunjuk langsung ke entri rujukan tersebut. Penilaian atau opini redaksi dipisahkan dan diberi label “Interpretasi Editorial”.",
  },
  {
    code: "03",
    title: "Analogi beserta batasnya",
    text: "Analogi adalah perbandingan sederhana untuk membangun intuisi, bukan bukti dan bukan klaim teknis. Setiap analogi diikuti penjelasan tentang bagian mana yang tidak sama dengan kenyataan.",
  },
  {
    code: "04",
    title: "Diagram yang jujur",
    text: "Semua gambar adalah ilustrasi edukasi asli PROVENANCE dan diberi label Educational Diagram, Simplified Technical Illustration, atau Conceptual Schematic. Tidak ada yang mengaku sebagai blueprint resmi pabrikan.",
  },
];

/** Short editorial note on accuracy, references, analogies and diagram labels. */
export function EditorialNote() {
  return (
    <section
      id="catatan"
      className="bp-surface relative scroll-mt-[100px] overflow-hidden border-y border-ivory/10"
    >
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ivory/60">
              <span aria-hidden className="inline-block h-2 w-2 bg-red" />
              <span className="text-ivory">05</span>
              <span aria-hidden>/</span>
              <span>Catatan Editorial / Editorial Note</span>
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.6rem,5vw,4.2rem)] font-bold uppercase leading-[0.9] tracking-[-0.012em] text-ivory">
              Cara Kami
              <br />
              Menulis<span className="text-red">.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-ivory/70">
              UNDER THE HOOD adalah bagian dari arsip yang sama dengan lembar kendaraan PROVENANCE.
              Kami tidak mengejar berita tercepat; kami mengejar penjelasan yang bisa dipertanggung-
              jawabkan dan tetap berguna saat dibaca ulang.
            </p>

            <div className="mt-9 border-t border-ivory/20 pt-5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/45">
                Penulis &amp; kurator
              </p>
              <p className="mt-1.5 font-display text-[22px] font-semibold uppercase leading-none text-ivory">
                {creator.name}
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/50">
                {creator.role}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="border-t border-ivory/20">
              {principles.map((item) => (
                <li
                  key={item.code}
                  className="grid grid-cols-[auto_1fr] gap-x-5 border-b border-ivory/15 py-6 sm:gap-x-8"
                >
                  <span className="font-mono text-[11px] tracking-[0.16em] text-red">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-display text-[clamp(1.25rem,2vw,1.55rem)] font-semibold uppercase leading-[1.05] tracking-[0.01em] text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 max-w-2xl text-[14.5px] leading-[1.8] text-ivory/70">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-6 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.16em] text-ivory/45">
              Seluruh berkas ditulis dalam bahasa Indonesia dengan istilah teknis Inggris dipertahankan
              bila istilah tersebut lazim dipakai di bengkel, literatur, atau paddock.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
