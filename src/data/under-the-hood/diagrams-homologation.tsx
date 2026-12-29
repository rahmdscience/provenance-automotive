import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  svgA11yProps,
} from "./svg-primitives";

const FLOW = [
  { x: 30, no: "01", title: "PRODUKSI", sub: "Mobil jalan dibuat", detail: "mis. 5.000 unit / 12 bulan" },
  { x: 222, no: "02", title: "VERIFIKASI", sub: "Kuota & spesifikasi", detail: "diperiksa terhadap aturan" },
  { x: 414, no: "03", title: "HOMOLOGASI", sub: "Pengesahan FIA", detail: "nomor & lembar homologasi" },
  { x: 606, no: "04", title: "BERKOMPETISI", sub: "Mobil balap lolos", detail: "dalam kelas & grup tersebut" },
];

const CASES = [
  {
    x: 30,
    code: "GROUP A · 1987",
    name: "BMW M3 (E30)",
    stat: "5.000 unit / 12 bulan",
    lines: ["Target pengembangan: balap Group A.", "FIA Historic DB: homologasi No. 5327,", "2 Maret 1987, 2.302 cc."],
    accent: "navy" as const,
  },
  {
    x: 278,
    code: "GROUP A · 1990",
    name: "Nissan Skyline GT-R R32",
    stat: "5.000+ unit · Evolution 500",
    lines: ["NISMO mencatat syarat 5.000 unit", "4 kursi+ dalam 12 bulan berturut-turut.", "FIA: No. 5405, 2 Maret 1990, 2.568 cc."],
    accent: "red" as const,
  },
  {
    x: 526,
    code: "GROUP 4 · 1972–73",
    name: "Porsche 911 Carrera RS 2.7",
    stat: "500 unit → total 1.580 unit",
    lines: ["Awalnya 500 unit untuk Group 4.", "Terjual habis akhir Nov 1972.", "Unit ke-1.000 dihomologasi Group 3 & 4."],
    accent: "sand" as const,
  },
];

export function HomologationDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <defs>
        <marker id="hom-ar-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.red} />
        </marker>
      </defs>
      <PlateSurface id={id}>
        <PlateKicker>ALUR HOMOLOGASI · DARI JALAN RAYA KE GRID BALAP</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          ATURAN BERUBAH ANTAR ERA &amp; KELAS
        </text>

        {FLOW.map((box, i) => (
          <g key={box.no}>
            <rect x={box.x} y="68" width="164" height="86" fill={i === 2 ? PLATE.navyDeep : PLATE.ivory} stroke={PLATE.ink} strokeWidth="1.6" />
            <text x={box.x + 12} y="82" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1.2" fill={i === 2 ? PLATE.ivory : PLATE.red} opacity={i === 2 ? 0.8 : 1}>
              {box.no}
            </text>
            <text x={box.x + 12} y="109" fontFamily={PLATE_FONT.display} fontSize="18" fontWeight="700" letterSpacing="0.6" fill={i === 2 ? PLATE.ivory : PLATE.ink}>
              {box.no === "04" ? "BERKOMPETISI" : box.title}
            </text>
            <text x={box.x + 12} y="125" fontFamily={PLATE_FONT.sans} fontSize="9.2" fill={i === 2 ? PLATE.ivory : PLATE.ink} opacity={i === 2 ? 0.9 : 0.85}>
              {box.sub}
            </text>
            <text x={box.x + 12} y="141" fontFamily={PLATE_FONT.mono} fontSize="7.6" letterSpacing="0.4" fill={i === 2 ? PLATE.ivory : PLATE.muted} opacity={i === 2 ? 0.7 : 1}>
              {box.detail}
            </text>
            {i < FLOW.length - 1 && (
              <line x1={box.x + 168} y1="111" x2={box.x + 188} y2="111" stroke={PLATE.red} strokeWidth="2.4" markerEnd="url(#hom-ar-red)" />
            )}
          </g>
        ))}

        <line x1="30" y1="176" x2="770" y2="176" stroke={PLATE.rule} strokeWidth="1" />
        <text x="30" y="197" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1.4" fill={PLATE.ink}>
          TIGA CONTOH TERVERIFIKASI
        </text>
        <text x="770" y="197" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="1" fill={PLATE.muted}>
          BUKAN SATU ATURAN YANG SAMA UNTUK SEMUA ERA
        </text>

        {CASES.map((c) => (
          <g key={c.name}>
            <rect x={c.x} y="210" width="236" height="178" fill={PLATE.ivory} stroke={PLATE.rule} strokeWidth="1.4" />
            <rect x={c.x} y="210" width="236" height="6" fill={c.accent === "navy" ? PLATE.navy : c.accent === "red" ? PLATE.red : PLATE.sand} />
            <text x={c.x + 14} y="236" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="1.2" fill={c.accent === "red" ? PLATE.red : c.accent === "navy" ? PLATE.navy : PLATE.muted}>
              {c.code}
            </text>
            <text x={c.x + 14} y="259" fontFamily={PLATE_FONT.display} fontSize="17" fontWeight="700" letterSpacing="0.3" fill={PLATE.ink}>
              {c.name}
            </text>
            <text x={c.x + 14} y="279" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.5" fill={PLATE.ink}>
              {c.stat}
            </text>
            <line x1={c.x + 14} y1="290" x2={c.x + 222} y2="290" stroke={PLATE.ruleSoft} />
            {c.lines.map((line, i) => (
              <text key={line} x={c.x + 14} y={310 + i * 15} fontFamily={PLATE_FONT.sans} fontSize="9.2" fill={PLATE.ink} opacity="0.85">
                {line}
              </text>
            ))}
            <text x={c.x + 14} y="376" fontFamily={PLATE_FONT.mono} fontSize="7.4" letterSpacing="0.8" fill={PLATE.muted}>
              SUMBER: FIA / NISMO / PORSCHE NEWSROOM
            </text>
          </g>
        ))}

        <line x1="30" y1="404" x2="770" y2="404" stroke={PLATE.rule} strokeWidth="1" />
        <text x="30" y="422" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.ink}>
          Homologasi mengikat mobil balap pada mobil produksi: tanpa kuota yang sah, versi balap tidak dapat disahkan.
        </text>
        <text x="30" y="437" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.9" fill={PLATE.muted}>
          ANGKA KUOTA DI ATAS ADALAH CONTOH DARI KELAS MASING-MASING, BUKAN PERNYATAAN ATURAN UNIVERSAL SAAT INI.
        </text>
      </PlateSurface>
    </svg>
  );
}
