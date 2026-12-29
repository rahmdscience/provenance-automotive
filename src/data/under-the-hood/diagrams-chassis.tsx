import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  svgA11yProps,
} from "./svg-primitives";

const COLUMNS = [
  {
    x: 26,
    kicker: "A · BODY-ON-FRAME",
    title: "Rangka Tangga + Bodi",
    note: "Bodi dan rangka adalah dua struktur terpisah. Rangka menahan beban utama. Bodi menumpang di atasnya.",
    uses: "Truk, SUV berfokus off-road, kendaraan komersial.",
  },
  {
    x: 278,
    kicker: "B · UNIBODY / MONOCOQUE",
    title: "Bodi Menahan Beban",
    note: "Panel bodi, lantai, dan balok penguat menyatu. Semua membentuk satu struktur berongga.",
    uses: "Mayoritas mobil penumpang modern.",
  },
  {
    x: 530,
    kicker: "C · SPACE FRAME",
    title: "Rangka Tabung + Panel",
    note: "Rangka tabung menahan beban utama. Panel bodi tipis menutupnya dan bisa diganti.",
    uses: "Balap & sports car; panel luar = garis putus.",
  },
];

export function ChassisDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <PlateSurface id={id}>
        <PlateKicker>TIGA FILOSOFI STRUKTUR · IRISAN SKEMATIS, BUKAN GAMBAR TEKNIK</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          SAMPING · TIDAK BERSKALA
        </text>

        {COLUMNS.map((c) => (
          <g key={c.kicker}>
            <rect x={c.x} y="64" width="244" height="348" fill="rgba(242,235,221,0.55)" stroke={PLATE.rule} strokeWidth="1.2" />
            <rect x={c.x} y="64" width="244" height="28" fill={PLATE.navyDeep} />
            <text x={c.x + 12} y="82" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1.1" fill={PLATE.ivory}>
              {c.kicker}
            </text>
            <text x={c.x + 14} y="118" fontFamily={PLATE_FONT.display} fontSize="20" fontWeight="700" letterSpacing="0.4" fill={PLATE.ink}>
              {c.title}
            </text>
          </g>
        ))}

        {/* ---------- A: body-on-frame ---------- */}
        <g>
          <path
            d="M54 222 L72 190 L128 178 L154 156 L220 158 L242 188 L252 222 L250 238 L56 238 Z"
            fill="rgba(36,60,74,0.08)"
            stroke={PLATE.muted}
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />
          <text x="152" y="200" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="1" fill={PLATE.muted}>
            BODI TERPISAH
          </text>
          {[86, 140, 194, 230].map((x) => (
            <rect key={x} x={x} y="244" width="12" height="10" fill={PLATE.red} />
          ))}
          <rect x="48" y="256" width="200" height="12" fill={PLATE.ink} />
          <rect x="48" y="286" width="200" height="12" fill={PLATE.ink} />
          {[66, 112, 158, 204, 236].map((x) => (
            <rect key={x} x={x} y="256" width="8" height="42" fill={PLATE.navy} />
          ))}
          <circle cx="88" cy="308" r="22" fill={PLATE.paper} stroke={PLATE.ink} strokeWidth="4" />
          <circle cx="88" cy="308" r="8" fill={PLATE.sand} />
          <circle cx="212" cy="308" r="22" fill={PLATE.paper} stroke={PLATE.ink} strokeWidth="4" />
          <circle cx="212" cy="308" r="8" fill={PLATE.sand} />
          <text x="152" y="281" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="7.2" letterSpacing="0.6" fill={PLATE.ivory}>
            RANGKA TANGGA
          </text>
        </g>

        {/* ---------- B: unibody ---------- */}
        <g>
          <path
            d="M306 240 L322 196 L372 184 L402 160 L468 162 L492 192 L506 232 L506 290 L486 302 L326 302 L306 288 Z"
            fill="rgba(36,60,74,0.16)"
            stroke={PLATE.navy}
            strokeWidth="3"
          />
          <path d="M322 196 L402 184 L372 184 L346 240 M402 184 L468 162 L442 240 M322 240 H506" fill="none" stroke={PLATE.navy} strokeWidth="4" />
          <path d="M320 292 H496" stroke={PLATE.red} strokeWidth="5" />
          <circle cx="352" cy="306" r="22" fill={PLATE.paper} stroke={PLATE.ink} strokeWidth="4" />
          <circle cx="352" cy="306" r="8" fill={PLATE.sand} />
          <circle cx="474" cy="306" r="22" fill={PLATE.paper} stroke={PLATE.ink} strokeWidth="4" />
          <circle cx="474" cy="306" r="8" fill={PLATE.sand} />
          <text x="400" y="268" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.7" fill={PLATE.navy}>
            PANEL + LANTAI = STRUKTUR
          </text>
        </g>

        {/* ---------- C: space frame ---------- */}
        <g>
          <path
            d="M534 244 L552 194 L608 180 L642 154 L712 158 L742 190 L754 236 L752 284 L544 284 Z"
            fill="rgba(180,155,112,0.1)"
            stroke={PLATE.muted}
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <g stroke={PLATE.red} strokeWidth="4.5" strokeLinecap="square" fill="none">
            <path d="M546 280 H748" />
            <path d="M558 196 H720 L742 236" />
            <path d="M546 280 L558 196 L600 280 L626 196 L668 280 L698 196 L738 280" />
            <path d="M720 196 L748 280" />
            <path d="M626 196 L642 152 L698 196" />
          </g>
          {[
            [558, 196],
            [600, 280],
            [626, 196],
            [668, 280],
            [698, 196],
            [738, 280],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill={PLATE.ink} />
          ))}
          <circle cx="584" cy="304" r="22" fill={PLATE.paper} stroke={PLATE.ink} strokeWidth="4" />
          <circle cx="584" cy="304" r="8" fill={PLATE.sand} />
          <circle cx="716" cy="304" r="22" fill={PLATE.paper} stroke={PLATE.ink} strokeWidth="4" />
          <circle cx="716" cy="304" r="8" fill={PLATE.sand} />
          <text x="656" y="145" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.2" fontWeight="600" letterSpacing="0.8" fill={PLATE.red}>
            RANGKA TABUNG
          </text>
        </g>

        {/* notes under columns */}
        {COLUMNS.map((c) => (
          <g key={`${c.kicker}-note`}>
            {c.note.split(". ").map((sentence, i) => (
              <text key={sentence} x={c.x + 12} y={350 + i * 13} fontFamily={PLATE_FONT.sans} fontSize="7.8" fill={PLATE.ink}>
                {sentence.endsWith(".") ? sentence : `${sentence}.`}
              </text>
            ))}
            <text x={c.x + 12} y="398" fontFamily={PLATE_FONT.mono} fontSize="7" letterSpacing="0.2" fill={PLATE.muted}>
              {c.uses}
            </text>
          </g>
        ))}

        <line x1="30" y1="426" x2="770" y2="426" stroke={PLATE.rule} strokeWidth="1" />
        <text x="30" y="442" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.5" fill={PLATE.muted}>
          BATAS UMUM: STRUKTUR DAPAT DIGABUNG — MISALNYA UNIBODY DENGAN SUBFRAME, ATAU SPACE FRAME DENGAN PANEL KOMPOSIT.
        </text>
      </PlateSurface>
    </svg>
  );
}
