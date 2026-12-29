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
      <PlateSurface id={id}>
        <PlateKicker>REM CAKRAM HIDRAULIK · DARI PEDAL KE GESEKAN</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          SKEMATIS · TIDAK BERSKALA
        </text>

        {/* pedal assembly */}
        <g>
          <path d="M68 130 V286" stroke={PLATE.ink} strokeWidth="7" />
          <rect x="46" y="286" width="44" height="14" rx="2" fill={PLATE.ink} />
          <circle cx="68" cy="130" r="10" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="2.5" />
          <line x1="78" y1="130" x2="152" y2="190" stroke={PLATE.navy} strokeWidth="5" />
          <path d="M38 168 V274" fill="none" stroke={PLATE.red} strokeWidth="2.4" markerEnd={`url(#${id}-ar-red)`} />
          <text x="28" y="158" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.7" fill={PLATE.red}>
            GAYA KAKI
          </text>
          <text x="68" y="320" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.ink}>
            PEDAL REM
          </text>
        </g>

        {/* master cylinder */}
        <g>
          <rect x="150" y="170" width="104" height="40" fill={PLATE.ivory} stroke={PLATE.navy} strokeWidth="3" />
          <rect x="156" y="178" width="22" height="24" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="1.5" />
          <path d="M184 178 H246 M184 202 H246" stroke={PLATE.navy} strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="172" y="118" width="56" height="42" fill="rgba(36,60,74,0.15)" stroke={PLATE.navy} strokeWidth="2" />
          <rect x="193" y="160" width="14" height="10" fill={PLATE.navy} />
          <text x="200" y="143" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="6.8" fontWeight="600" fill={PLATE.navy}>
            RESERVOIR
          </text>
          <text x="202" y="230" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="0.8" fill={PLATE.navy}>
            SILINDER MASTER
          </text>
          <text x="202" y="244" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="8.3" fill={PLATE.ink}>
            piston menekan minyak rem
          </text>
        </g>

        {/* hydraulic line to caliper */}
        <path
          d="M254 190 H300 V120 H580 V132"
          fill="none"
          stroke={PLATE.navy}
          strokeWidth="3.5"
          markerEnd={`url(#${id}-ar-navy)`}
        />
        <text x="426" y="92" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="0.8" fill={PLATE.navy}>
          MINYAK REM MENERUSKAN TEKANAN
        </text>
        <text x="426" y="106" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="8.2" fill={PLATE.ink}>
          Prinsip Pascal: tekanan diteruskan ke seluruh fluida
        </text>

        {/* rotor */}
        <g>
          <circle cx="585" cy="250" r="108" fill="rgba(242,235,221,0.72)" stroke={PLATE.ink} strokeWidth="3" />
          <circle cx="585" cy="250" r="90" fill="none" stroke={PLATE.ink} strokeWidth="1.2" opacity="0.4" />
          {Array.from({ length: 18 }, (_, i) => {
            const a = (i * 20 * Math.PI) / 180;
            const r1 = 60;
            const r2 = 88;
            return (
              <line
                key={i}
                x1={585 + Math.cos(a) * r1}
                y1={250 + Math.sin(a) * r1}
                x2={585 + Math.cos(a + 0.09) * r2}
                y2={250 + Math.sin(a + 0.09) * r2}
                stroke={PLATE.ink}
                strokeWidth="2.2"
                opacity="0.5"
              />
            );
          })}
          <circle cx="585" cy="250" r="42" fill={PLATE.navy} stroke={PLATE.navyDeep} strokeWidth="3" />
          <circle cx="585" cy="250" r="18" fill={PLATE.ivory} stroke={PLATE.ink} strokeWidth="2" />
          {[0, 72, 144, 216, 288].map((deg) => {
            const a = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={585 + Math.cos(a) * 30}
                cy={250 + Math.sin(a) * 30}
                r="3.6"
                fill={PLATE.sand}
                stroke={PLATE.ink}
                strokeWidth="1"
              />
            );
          })}
          <text x="585" y="253" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="7" fontWeight="600" fill={PLATE.ink}>
            HUB
          </text>
        </g>

        {/* brake pad + caliper */}
        <g>
          <rect x="568" y="144" width="34" height="12" rx="2" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="1.5" />
          <path
            d="M544 190 V154 Q544 136 566 136 H604 Q626 136 626 154 V190 H608 V156 Q608 146 596 146 H574 Q562 146 562 156 V190 Z"
            fill={PLATE.red}
            stroke={PLATE.ink}
            strokeWidth="2.2"
          />
          <line x1="444" y1="164" x2="566" y2="151" stroke={PLATE.ink} strokeWidth="1" />
          <text x="438" y="165" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.6" fill={PLATE.ink}>
            KAMPAS REM
          </text>
          <text x="438" y="179" textAnchor="end" fontFamily={PLATE_FONT.sans} fontSize="8.2" fill={PLATE.muted}>
            menggesek cakram
          </text>
          <line x1="628" y1="160" x2="694" y2="154" stroke={PLATE.red} strokeWidth="1" />
          <text x="700" y="159" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="0.7" fill={PLATE.red}>
            KALIPER
          </text>
          <text x="700" y="172" fontFamily={PLATE_FONT.sans} fontSize="8.2" fill={PLATE.ink}>
            piston hidraulik
          </text>
        </g>

        {/* rotation arrow */}
        <path d="M700 212 A120 120 0 0 1 696 302" fill="none" stroke={PLATE.ink} strokeWidth="2.2" markerEnd={`url(#${id}-ar-ink)`} />
        <text x="702" y="326" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.7" fill={PLATE.muted}>
          ROTASI
        </text>
        <text x="702" y="338" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.7" fill={PLATE.muted}>
          RODA
        </text>

        {/* heat callout */}
        <g stroke={PLATE.red} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.85">
          <path d="M470 290 C462 300 478 304 470 316" />
          <path d="M480 282 C472 292 488 296 480 308" />
          <path d="M490 292 C482 302 498 306 490 318" />
        </g>
        <text x="338" y="314" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.6" fill={PLATE.red}>
          ENERGI GERAK → PANAS
        </text>
        <text x="338" y="328" fontFamily={PLATE_FONT.sans} fontSize="8.2" fill={PLATE.ink}>
          panas dilepas cakram ke udara
        </text>

        {/* rotor label */}
        <text x="585" y="388" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.ink}>
          CAKRAM BERVENTILASI
        </text>
        <text x="585" y="402" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="8.2" fill={PLATE.muted}>
          celah ventilasi membantu pendinginan
        </text>

        {/* formula strip */}
        <g transform="translate(30 338)">
          <rect x="0" y="0" width="300" height="84" fill={PLATE.navyDeep} />
          <text x="14" y="18" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="1" fill={PLATE.ivory} opacity="0.65">
            TEKANAN &amp; GAYA
          </text>
          <text x="14" y="46" fontFamily={PLATE_FONT.mono} fontSize="16" fontWeight="600" letterSpacing="0.8" fill={PLATE.ivory}>
            p = F / A
          </text>
          <text x="14" y="64" fontFamily={PLATE_FONT.sans} fontSize="8.2" fill={PLATE.ivory} opacity="0.82">
            Tekanan sama di seluruh cairan;
          </text>
          <text x="14" y="77" fontFamily={PLATE_FONT.sans} fontSize="8.2" fill={PLATE.ivory} opacity="0.82">
            gaya jepit = tekanan × luas piston.
          </text>
        </g>
      </PlateSurface>
    </svg>
  );
}
