import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  svgA11yProps,
} from "./svg-primitives";

export function BrakeDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <defs>
        <marker id="brake-ar-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.red} />
        </marker>
        <marker id="brake-ar-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.navy} />
        </marker>
        <marker id="brake-ar-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.ink} />
        </marker>
      </defs>
      <PlateSurface id={id}>
        <PlateKicker>REM CAKRAM HIDRAULIK · DARI PEDAL KE GESEKAN</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          SKEMATIS · TIDAK BERSKALA
        </text>

        {/* pedal assembly */}
        <g>
          <path d="M72 128 V344" stroke={PLATE.ink} strokeWidth="8" />
          <rect x="54" y="324" width="52" height="18" fill={PLATE.ink} />
          <circle cx="72" cy="128" r="12" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="2.5" />
          <line x1="72" y1="128" x2="138" y2="220" stroke={PLATE.navy} strokeWidth="5" />
          <circle cx="138" cy="220" r="7" fill={PLATE.navy} />
          <path d="M44 372 H104" stroke={PLATE.ink} strokeWidth="2" />
          <text x="74" y="392" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.ink}>
            PEDAL REM
          </text>
          <path d="M36 152 C18 206 24 278 46 326" fill="none" stroke={PLATE.red} strokeWidth="2.2" markerEnd="url(#brake-ar-red)" />
          <text x="18" y="132" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.8" fill={PLATE.red}>
            GAYA KAKI
          </text>
        </g>

        {/* master cylinder */}
        <g>
          <rect x="138" y="206" width="104" height="42" fill={PLATE.ivory} stroke={PLATE.navy} strokeWidth="3" />
          <rect x="150" y="216" width="26" height="22" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="1.5" />
          <path d="M180 216 H238 M180 238 H238" stroke={PLATE.navy} strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="168" y="164" width="46" height="42" fill="rgba(36,60,74,0.15)" stroke={PLATE.navy} strokeWidth="2" />
          <text x="191" y="190" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" fontWeight="600" fill={PLATE.navy}>
            RESERVOIR
          </text>
          <text x="190" y="274" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="0.9" fill={PLATE.navy}>
            SILINDER MASTER
          </text>
          <text x="190" y="287" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ink}>
            piston menekan minyak rem
          </text>
          <path d="M144 226 L130 226" stroke={PLATE.navy} strokeWidth="4" />
          <path d="M206 164 V146" stroke={PLATE.navy} strokeWidth="2" strokeDasharray="3 3" />
        </g>

        {/* hydraulic line */}
        <path d="M242 228 H322 Q348 228 348 254 V168 Q348 140 376 140 H548 Q574 140 574 164" fill="none" stroke={PLATE.navy} strokeWidth="4" />
        <path d="M276 228 H314" fill="none" stroke={PLATE.red} strokeWidth="2.4" markerEnd="url(#brake-ar-red)" />
        <circle cx="300" cy="228" r="4" fill={PLATE.red} />
        <text x="356" y="126" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="0.9" fill={PLATE.navy}>
          MINYAK REM · TEKANAN DITERUSKAN (HUKUM PASCAL)
        </text>

        {/* rotor */}
        <g>
          {/* wheel hub / hat */}
          <circle cx="558" cy="266" r="122" fill="rgba(242,235,221,0.6)" stroke={PLATE.ink} strokeWidth="3" />
          <circle cx="558" cy="266" r="104" fill="none" stroke={PLATE.ink} strokeWidth="1.2" opacity="0.4" />
          {/* vent slots */}
          {Array.from({ length: 18 }, (_, i) => {
            const a = (i * 20 * Math.PI) / 180;
            const r1 = 66;
            const r2 = 96;
            return (
              <line
                key={i}
                x1={558 + Math.cos(a) * r1}
                y1={266 + Math.sin(a) * r1}
                x2={558 + Math.cos(a + 0.09) * r2}
                y2={266 + Math.sin(a + 0.09) * r2}
                stroke={PLATE.ink}
                strokeWidth="2.2"
                opacity="0.5"
              />
            );
          })}
          {/* hub */}
          <circle cx="558" cy="266" r="48" fill={PLATE.navy} stroke={PLATE.navyDeep} strokeWidth="3" />
          <circle cx="558" cy="266" r="20" fill={PLATE.ivory} stroke={PLATE.ink} strokeWidth="2" />
          {[0, 72, 144, 216, 288].map((deg) => {
            const a = (deg * Math.PI) / 180;
            return <circle key={deg} cx={558 + Math.cos(a) * 33} cy={266 + Math.sin(a) * 33} r="4" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="1" />;
          })}
          <text x="558" y="270" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" fontWeight="600" fill={PLATE.ink}>
            HUB
          </text>
          {/* rotation arrow */}
          <path d="M676 326 A144 144 0 0 0 696 246" fill="none" stroke={PLATE.ink} strokeWidth="2.2" markerEnd="url(#brake-ar-ink)" />
          <text x="704" y="302" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.8" fill={PLATE.muted}>
            ROTASI
          </text>
          <text x="704" y="314" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.8" fill={PLATE.muted}>
            RODA
          </text>
        </g>

        {/* caliper */}
        <g>
          <path d="M548 152 H616 Q640 152 640 176 V232 H600 V184 Q600 174 590 174 H548 Z" fill={PLATE.red} stroke={PLATE.ink} strokeWidth="2.5" />
          <rect x="548" y="174" width="18" height="60" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="1.5" />
          <rect x="626" y="174" width="14" height="60" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="1.5" />
          {/* pistons */}
          <rect x="600" y="190" width="26" height="12" fill={PLATE.ivory} stroke={PLATE.ink} strokeWidth="1.5" />
          <rect x="600" y="210" width="26" height="12" fill={PLATE.ivory} stroke={PLATE.ink} strokeWidth="1.5" />
          <path d="M612 232 V252" stroke={PLATE.red} strokeWidth="2" markerEnd="url(#brake-ar-red)" />
          <text x="646" y="190" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="0.8" fill={PLATE.red}>
            KALIPER
          </text>
          <text x="646" y="204" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ink}>
            piston hidraulik
          </text>
          <line x1="548" y1="204" x2="488" y2="204" stroke={PLATE.ink} strokeWidth="1.2" />
          <text x="484" y="200" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="8" fontWeight="600" fill={PLATE.ink}>
            KAMPAS REM
          </text>
          <text x="484" y="212" textAnchor="end" fontFamily={PLATE_FONT.sans} fontSize="8" fill={PLATE.muted}>
            gesekan terhadap cakram
          </text>
        </g>

        {/* heat */}
        <g stroke={PLATE.red} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.85">
          <path d="M410 300 C400 286 420 278 410 264" />
          <path d="M432 316 C422 302 442 294 432 280" />
          <path d="M454 330 C444 316 464 308 454 294" />
        </g>
        <text x="382" y="348" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.8" fill={PLATE.red}>
          ENERGI GERAK → PANAS
        </text>
        <text x="382" y="361" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ink}>
          panas dilepas cakram ke udara
        </text>

        {/* labels under rotor */}
        <text x="558" y="408" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.ink}>
          CAKRAM BERVENTILASI
        </text>
        <text x="558" y="421" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.muted}>
          celah ventilasi membantu pendinginan
        </text>

        {/* formula strip */}
        <g transform="translate(30 354)">
          <rect x="0" y="0" width="304" height="70" fill={PLATE.navyDeep} />
          <text x="14" y="18" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="1" fill={PLATE.ivory} opacity="0.65">
            TEKANAN &amp; GAYA
          </text>
          <text x="14" y="40" fontFamily={PLATE_FONT.mono} fontSize="13" fontWeight="600" letterSpacing="0.8" fill={PLATE.ivory}>
            p = F / A
          </text>
          <text x="14" y="58" fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.ivory} opacity="0.82">
            Tekanan sama di seluruh cairan; gaya jepit = tekanan × luas piston.
          </text>
        </g>
      </PlateSurface>
    </svg>
  );
}
