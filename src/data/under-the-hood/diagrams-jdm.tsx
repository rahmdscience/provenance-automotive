import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  svgA11yProps,
} from "./svg-primitives";

const NODES = [
  {
    x: 86,
    year: "1963",
    side: "top" as const,
    title: "Cosmo Sport",
    lines: ["Mazda memamerkan", "kupé dua-rotor di", "Tokyo Motor Show."],
  },
  {
    x: 204,
    year: "1986",
    side: "bottom" as const,
    title: "Sprinter Trueno",
    lines: ["AE86 hadir dalam", "pameran JDM Toyota", "Automobile Museum."],
  },
  {
    x: 326,
    year: "1989",
    side: "top" as const,
    title: "Skyline GT-R R32",
    lines: ["Era baru performa", "Jepang; batas 280 PS", "mulai sekitar 1989."],
  },
  {
    x: 448,
    year: "1991",
    side: "bottom" as const,
    title: "787B & RX-7",
    lines: ["Mazda 787B menang", "Le Mans; efini RX-7", "FD3S diperkenalkan."],
  },
  {
    x: 570,
    year: "1998",
    side: "top" as const,
    title: "Aturan Kei",
    lines: ["Batas kei saat ini:", "660 cc; 3,4 × 1,48 ×", "2,0 m mulai berlaku."],
  },
  {
    x: 694,
    year: "2004",
    side: "bottom" as const,
    title: "Batas 280 PS",
    lines: ["Pembatasan sukarela", "tenaga yang diiklankan", "akhirnya dicabut."],
  },
];

export function JdmTimelineDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <PlateSurface id={id}>
        <PlateKicker>GARIS WAKTU SINGKAT · EKOSISTEM OTOMOTIF JEPANG</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          TITIK TERPILIH · BUKAN DAFTAR LENGKAP
        </text>

        <line x1="44" y1="250" x2="756" y2="250" stroke={PLATE.ink} strokeWidth="2.5" />
        <path d="M756 250 L744 243 L744 257 Z" fill={PLATE.ink} />

        {NODES.map((n) => {
          const top = n.side === "top";
          const cardY = top ? 92 : 298;
          const cardH = 112;
          return (
            <g key={n.year}>
              {/* connector */}
              <line
                x1={n.x}
                y1={top ? 204 : 294}
                x2={n.x}
                y2={top ? 238 : 262}
                stroke={top ? PLATE.red : PLATE.navy}
                strokeWidth="1.8"
                strokeDasharray="3 3"
              />
              <circle cx={n.x} cy="250" r="8" fill={PLATE.paper} stroke={top ? PLATE.red : PLATE.navy} strokeWidth="3" />
              <circle cx={n.x} cy="250" r="2.5" fill={top ? PLATE.red : PLATE.navy} />

              {/* year on axis side */}
              <text
                x={n.x}
                y={top ? 230 : 278}
                textAnchor="middle"
                fontFamily={PLATE_FONT.mono}
                fontSize="10"
                fontWeight="600"
                letterSpacing="1.2"
                fill={top ? PLATE.red : PLATE.navy}
              >
                {n.year}
              </text>

              {/* card */}
              <rect
                x={n.x - 56}
                y={cardY}
                width="112"
                height={cardH}
                fill={top ? PLATE.ivory : "rgba(36,60,74,0.08)"}
                stroke={PLATE.rule}
                strokeWidth="1.3"
              />
              <rect x={n.x - 56} y={cardY} width="112" height="4" fill={top ? PLATE.red : PLATE.navy} />
              <text x={n.x - 46} y={cardY + 24} fontFamily={PLATE_FONT.display} fontSize="14" fontWeight="700" letterSpacing="0.4" fill={PLATE.ink}>
                {n.title}
              </text>
              <line x1={n.x - 46} y1={cardY + 32} x2={n.x + 46} y2={cardY + 32} stroke={PLATE.rule} />
              {n.lines.map((line, i) => (
                <text key={line} x={n.x - 46} y={cardY + 48 + i * 13} fontFamily={PLATE_FONT.sans} fontSize="8.1" fill={PLATE.ink}>
                  {line}
                </text>
              ))}
            </g>
          );
        })}

        <rect x="30" y="420" width="740" height="1" fill={PLATE.rule} />
        <text x="30" y="438" fontFamily={PLATE_FONT.mono} fontSize="8.2" letterSpacing="0.8" fill={PLATE.muted}>
          SUMBER: MAZDA, TOYOTA AUTOMOBILE MUSEUM, RESPONSE.JP, KEIRENKYO · TANGGAL MENGIKUTI SUMBER MASING-MASING.
        </text>
      </PlateSurface>
    </svg>
  );
}
