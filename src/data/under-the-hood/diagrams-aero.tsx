import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  svgA11yProps,
} from "./svg-primitives";

const CALLOUTS = [
  {
    y: 64,
    title: "DI ATAS BODI",
    color: PLATE.navy,
    lines: ["Aliran lebih lambat;", "tekanan relatif", "lebih tinggi."],
  },
  {
    y: 154,
    title: "DI BAWAH BODI",
    color: PLATE.red,
    lines: ["Aliran dipercepat;", "tekanan relatif", "lebih rendah."],
  },
  {
    y: 244,
    title: "SAYAP BELAKANG",
    color: PLATE.navy,
    lines: ["Udara dibelokkan", "ke atas → sayap", "ditekan ke bawah."],
  },
];

export function AeroDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <PlateSurface id={id}>
        <PlateKicker>ALIRAN UDARA PADA BODI · GAYA ANGKAT, DOWNFORCE, DAN HAMBAT</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          SKEMATIS · ARAH DARI KIRI KE KANAN
        </text>

        {/* ground */}
        <line x1="40" y1="310" x2="588" y2="310" stroke={PLATE.ink} strokeWidth="2" />
        <path d="M40 318 H588" stroke={PLATE.rule} strokeWidth="1" strokeDasharray="4 4" />

        {/* upper streamlines */}
        {[
          "M42 122 C180 118 250 96 350 98 C450 100 510 120 576 126",
          "M42 146 C180 142 260 118 350 120 C450 122 510 144 576 150",
          "M42 170 C180 166 260 142 350 144 C440 146 500 164 560 170",
        ].map((d, i) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke={PLATE.navy}
            strokeWidth={i === 2 ? 2.3 : 1.6}
            markerEnd={`url(#${id}-ar-navy)`}
            opacity="0.85"
          />
        ))}
        <text x="40" y="108" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.navy}>
          ALIRAN UDARA DATANG
        </text>

        {/* drag arrow */}
        <text x="574" y="72" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.8" fill={PLATE.ink}>
          HAMBATAN / DRAG
        </text>
        <line x1="568" y1="84" x2="504" y2="84" stroke={PLATE.ink} strokeWidth="3" markerEnd={`url(#${id}-ar-ink)`} />

        {/* lower streamline through the diffuser */}
        <path
          d="M42 298 C190 294 360 294 470 296 C506 296 534 294 568 286"
          fill="none"
          stroke={PLATE.red}
          strokeWidth="2.4"
          markerEnd={`url(#${id}-ar-red)`}
          opacity="0.85"
        />

        {/* car silhouette */}
        <g>
          <path
            d="M122 274 C126 260 138 248 160 242 L208 232 C240 210 280 184 322 178 L368 178 C402 184 430 200 460 212 L506 218 C524 228 538 246 542 268 L538 286 L130 286 C124 282 122 278 122 274 Z"
            fill={PLATE.navy}
            stroke={PLATE.navyDeep}
            strokeWidth="3"
          />
          {/* windows */}
          <path d="M300 196 L354 190 L394 204 L320 206 Z" fill={PLATE.ivory} opacity="0.24" />
          <path d="M310 198 L350 194 L378 203 L324 204 Z" fill={PLATE.ivory} opacity="0.14" />
          {/* rear wing */}
          <path d="M428 188 L490 184 L493 194 L432 198 Z" fill={PLATE.red} stroke={PLATE.navyDeep} strokeWidth="2" />
          <path d="M446 198 L448 214 M474 195 L480 212" stroke={PLATE.navyDeep} strokeWidth="4" />
          {/* diffuser */}
          <path d="M486 284 L542 284 L556 300 L498 300 Z" fill={PLATE.paper} stroke={PLATE.ink} strokeWidth="2" />
          <path d="M508 288 L518 298 M526 288 L536 298" stroke={PLATE.ink} strokeWidth="1.4" />
          {/* wheels */}
          <circle cx="196" cy="282" r="28" fill={PLATE.navyDeep} stroke={PLATE.ink} strokeWidth="3" />
          <circle cx="196" cy="282" r="16" fill={PLATE.ivory} stroke={PLATE.ink} strokeWidth="2" />
          <circle cx="196" cy="282" r="7" fill={PLATE.sand} />
          <circle cx="438" cy="282" r="28" fill={PLATE.navyDeep} stroke={PLATE.ink} strokeWidth="3" />
          <circle cx="438" cy="282" r="16" fill={PLATE.ivory} stroke={PLATE.ink} strokeWidth="2" />
          <circle cx="438" cy="282" r="7" fill={PLATE.sand} />
          {/* lights */}
          <rect x="136" y="258" width="8" height="12" fill={PLATE.ivory} />
          <rect x="534" y="246" width="8" height="14" fill={PLATE.red} />
        </g>

        {/* downforce arrows + label on the body */}
        <g>
          <line x1="252" y1="220" x2="252" y2="252" stroke={PLATE.red} strokeWidth="3" />
          <path d="M244 246 L252 260 L260 246 Z" fill={PLATE.red} />
          <line x1="418" y1="220" x2="418" y2="252" stroke={PLATE.red} strokeWidth="3" />
          <path d="M410 246 L418 260 L426 246 Z" fill={PLATE.red} />
          <text x="335" y="242" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.8" fill={PLATE.ivory}>
            DOWNFORCE
          </text>
          <text x="335" y="255" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="8" fill={PLATE.ivory} opacity="0.85">
            menekan ban ke jalan
          </text>
        </g>

        {/* right-hand explanation cards */}
        {CALLOUTS.map((card) => (
          <g key={card.title}>
            <rect x="604" y={card.y} width="166" height="82" fill={PLATE.ivory} stroke={card.color} strokeWidth="1.2" />
            <text x="616" y={card.y + 19} fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.8" fill={card.color}>
              {card.title}
            </text>
            {card.lines.map((line, i) => (
              <text key={line} x="616" y={card.y + 38 + i * 13} fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.ink}>
                {line}
              </text>
            ))}
          </g>
        ))}

        {/* formula strip */}
        <g transform="translate(26 338)">
          <rect x="0" y="0" width="748" height="64" fill={PLATE.navyDeep} />
          <text x="18" y="24" fontFamily={PLATE_FONT.mono} fontSize="10.5" fontWeight="600" letterSpacing="1" fill={PLATE.ivory}>
            L = C_L · (½ ρ V²) · A        D = C_D · (½ ρ V²) · A
          </text>
          <text x="18" y="46" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.ivory} opacity="0.82">
            Gaya sebanding dengan kecepatan kuadrat. Downforce adalah lift yang arahnya dibalik; hambatan selalu melawan gerak.
          </text>
        </g>

        <text x="30" y="433" fontFamily={PLATE_FONT.mono} fontSize="8.2" letterSpacing="0.7" fill={PLATE.muted}>
          BUKAN HASIL CFD: BESAR GAYA AKTUAL BERGANTUNG PADA BENTUK, LUAS REFERENSI, DAN KONDISI ALIRAN.
        </text>
      </PlateSurface>
    </svg>
  );
}
