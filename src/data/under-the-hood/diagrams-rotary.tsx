import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  svgA11yProps,
} from "./svg-primitives";

export function RotaryDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <defs>
        <marker id="rotary-ar-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.red} />
        </marker>
        <marker id="rotary-ar-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.navy} />
        </marker>
        <marker id="rotary-ar-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.ink} />
        </marker>
      </defs>
      <PlateSurface id={id}>
        <PlateKicker>PRINSIP WANKEL · TIGA RUANG KERJA PADA SATU ROTOR</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          GEOMETRI DISEDERHANAKAN
        </text>

        {/* housing outer + inner */}
        <path
          d="M400 104 C 516 104 604 168 592 250 C 580 338 492 392 400 352 C 308 392 220 338 208 250 C 196 168 284 104 400 104 Z"
          fill="rgba(242,235,221,0.7)"
          stroke={PLATE.navy}
          strokeWidth="7"
        />
        <path
          d="M400 116 C 504 116 584 174 574 250 C 564 326 486 374 400 338 C 314 374 236 326 226 250 C 216 174 296 116 400 116 Z"
          fill="rgba(228,218,197,0.65)"
          stroke={PLATE.navy}
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* chamber tint */}
        <path d="M362 216 C 318 194 260 212 246 260 C 262 304 314 318 356 292 C 334 266 338 238 362 216 Z" fill="rgba(36,60,74,0.14)" />
        <path d="M438 200 C 486 186 534 208 542 252 C 526 286 480 300 438 282 C 456 254 456 228 438 200 Z" fill="rgba(166,59,50,0.14)" />
        <path d="M332 312 C 370 346 440 346 474 312 C 444 300 370 300 332 312 Z" fill="rgba(180,155,112,0.24)" />

        {/* rotor */}
        <path
          d="M400 150 Q446 248 490 306 Q400 342 310 306 Q354 248 400 150 Z"
          fill={PLATE.sand}
          stroke={PLATE.ink}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* apex seals */}
        <circle cx="400" cy="152" r="7" fill={PLATE.ink} />
        <circle cx="488" cy="304" r="7" fill={PLATE.ink} />
        <circle cx="312" cy="304" r="7" fill={PLATE.ink} />
        {/* rotor internal rings */}
        <circle cx="400" cy="252" r="46" fill="none" stroke={PLATE.ink} strokeWidth="1.5" opacity="0.55" />
        <circle cx="400" cy="252" r="16" fill={PLATE.paper} stroke={PLATE.ink} strokeWidth="2.5" />
        <text x="400" y="256" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" fontWeight="600" fill={PLATE.ink}>
          EKS
        </text>

        {/* eccentric shaft */}
        <circle cx="400" cy="252" r="28" fill="none" stroke={PLATE.navy} strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="400" cy="252" r="6" fill={PLATE.navy} />

        {/* rotation arrows */}
        <path d="M286 168 A150 150 0 0 1 350 130" fill="none" stroke={PLATE.ink} strokeWidth="2.4" markerEnd="url(#rotary-ar-ink)" />
        <text x="278" y="150" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.8" fill={PLATE.ink}>
          PUTARAN ROTOR
        </text>
        <path d="M446 120 A150 150 0 0 1 516 148" fill="none" stroke={PLATE.ink} strokeWidth="2.4" markerEnd="url(#rotary-ar-ink)" />

        {/* intake port */}
        <path d="M142 276 H214" stroke={PLATE.navy} strokeWidth="10" />
        <path d="M122 276 H150" stroke={PLATE.navy} strokeWidth="3" markerEnd="url(#rotary-ar-navy)" />
        <text x="128" y="258" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.navy}>
          PORT MASUK
        </text>
        <text x="128" y="299" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ink}>
          campuran udara–bahan bakar
        </text>
        {/* exhaust port */}
        <path d="M586 276 H658" stroke={PLATE.red} strokeWidth="10" />
        <path d="M650 276 H680" stroke={PLATE.red} strokeWidth="3" markerEnd="url(#rotary-ar-red)" />
        <text x="594" y="258" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.red}>
          PORT BUANG
        </text>
        <text x="594" y="299" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ink}>
          gas sisa keluar
        </text>

        {/* spark plugs */}
        <g>
          <rect x="382" y="78" width="36" height="22" fill={PLATE.ink} />
          <path d="M400 100 V116" stroke={PLATE.red} strokeWidth="3" />
          <text x="430" y="92" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.ink}>
            BUSI
          </text>
        </g>
        <g>
          <rect x="382" y="356" width="36" height="18" fill={PLATE.ink} />
          <path d="M400 356 V340" stroke={PLATE.red} strokeWidth="3" />
        </g>

        {/* chamber labels */}
        <g>
          <text x="264" y="235" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.navy}>
            HISAP
          </text>
          <text x="264" y="248" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="8" fill={PLATE.ink}>
            ruang membesar
          </text>
        </g>
        <g>
          <text x="528" y="238" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.red}>
            EKSPANSI
          </text>
          <text x="528" y="251" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="8" fill={PLATE.ink}>
            gas terbakar mendorong
          </text>
        </g>
        <g>
          <text x="400" y="394" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.ink}>
            KOMPRESI → MENUJU BUANG
          </text>
          <text x="400" y="407" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="8" fill={PLATE.muted}>
            setiap ruang menjalani empat fase secara bergantian
          </text>
        </g>
        <g>
          <text x="400" y="124" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="1" fill={PLATE.ink}>
            RUMAH EPITROKOID
          </text>
        </g>

        {/* sidebar notes */}
        <g transform="translate(36 82)">
          <rect x="0" y="0" width="122" height="90" fill={PLATE.navyDeep} />
          <text x="10" y="17" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="1" fill={PLATE.ivory} opacity="0.65">
            POROS OUTPUT
          </text>
          <text x="10" y="42" fontFamily={PLATE_FONT.display} fontSize="34" fontWeight="700" fill={PLATE.ivory}>
            3 : 1
          </text>
          <text x="10" y="60" fontFamily={PLATE_FONT.sans} fontSize="8.2" fill={PLATE.ivory} opacity="0.85">
            poros output berputar
          </text>
          <text x="10" y="72" fontFamily={PLATE_FONT.sans} fontSize="8.2" fill={PLATE.ivory} opacity="0.85">
            3 kali per 1 putaran
          </text>
          <text x="10" y="84" fontFamily={PLATE_FONT.sans} fontSize="8.2" fill={PLATE.ivory} opacity="0.85">
            rotor (tiap rotor)
          </text>
        </g>

        <g transform="translate(644 88)">
          <rect x="0" y="0" width="120" height="76" fill={PLATE.ivory} stroke={PLATE.rule} />
          <text x="10" y="17" fontFamily={PLATE_FONT.mono} fontSize="8" fontWeight="600" letterSpacing="0.9" fill={PLATE.red}>
            HANYA 2 BAGIAN
          </text>
          <text x="10" y="31" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.9" fill={PLATE.ink}>
            BERGERAK UTAMA:
          </text>
          <text x="10" y="48" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ink}>
            1. rotor (segitiga)
          </text>
          <text x="10" y="61" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ink}>
            2. poros output
          </text>
        </g>

        <text x="30" y="438" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="1" fill={PLATE.muted}>
          TIDAK ADA BATANG PENGHUBUNG ATAU POROS KAM; CELAH APEX SEAL MENENTUKAN KOMPRESI.
        </text>
      </PlateSurface>
    </svg>
  );
}
