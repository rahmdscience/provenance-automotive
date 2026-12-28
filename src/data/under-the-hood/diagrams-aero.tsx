import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  svgA11yProps,
} from "./svg-primitives";

export function AeroDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <defs>
        <marker id="aero-ar-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.red} />
        </marker>
        <marker id="aero-ar-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.navy} />
        </marker>
        <marker id="aero-ar-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.ink} />
        </marker>
        <marker id="aero-ar-sand" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.sand} />
        </marker>
      </defs>
      <PlateSurface id={id}>
        <PlateKicker>ALIRAN UDARA PADA BODI · GAYA ANGKAT, DOWNFORCE, DAN HAMBAT</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          SKEMATIS · ARAH DARI KIRI KE KANAN
        </text>

        {/* ground line */}
        <line x1="46" y1="356" x2="758" y2="356" stroke={PLATE.ink} strokeWidth="2" />
        <path d="M46 362 H758" stroke={PLATE.rule} strokeWidth="1" strokeDasharray="4 4" />

        {/* upper streamlines */}
        {[
          "M28 118 C210 92 500 96 764 138",
          "M28 154 C220 128 505 128 764 166",
          "M28 192 C230 166 510 168 734 194",
        ].map((d, i) => (
          <path key={d} d={d} fill="none" stroke={PLATE.navy} strokeWidth={i === 2 ? 2.4 : 1.6} markerEnd="url(#aero-ar-navy)" opacity="0.85" />
        ))}
        <text x="30" y="86" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.navy}>
          UDARA DATANG
        </text>

        {/* lower streamlines under body / diffuser */}
        <path d="M30 308 C160 304 268 294 356 306 C438 316 500 304 548 292 L650 330 C700 342 740 344 766 340" fill="none" stroke={PLATE.red} strokeWidth="2.6" markerEnd="url(#aero-ar-red)" />
        <path d="M30 330 C172 326 284 320 376 326 C458 332 512 322 560 312 L664 344 C710 352 744 352 770 350" fill="none" stroke={PLATE.red} strokeWidth="1.8" markerEnd="url(#aero-ar-red)" opacity="0.8" />
        <text x="432" y="335" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.red}>
          UDARA DI BAWAH BODI DIPERCEPAT
        </text>

        {/* car silhouette */}
        <g>
          {/* body */}
          <path
            d="M148 276
               L164 246 L244 232 L306 178 L420 166 L500 196 L624 214 L690 232 L724 258 L738 282 L736 310 L688 318 L640 310 L576 308 L480 314 L404 312 L350 320 L300 320 L272 310 L220 314 L166 310 Z"
            fill={PLATE.navy}
            stroke={PLATE.navyDeep}
            strokeWidth="3"
          />
          {/* rear wing */}
          <path d="M596 190 L690 180 L696 191 L604 201 Z" fill={PLATE.red} stroke={PLATE.navyDeep} strokeWidth="2" />
          <path d="M630 200 L636 218 M668 194 L680 222" stroke={PLATE.navyDeep} strokeWidth="5" />
          {/* diffuser */}
          <path d="M654 318 L714 332 L720 306 L682 300 Z" fill={PLATE.paper} stroke={PLATE.ink} strokeWidth="2" />
          <path d="M676 310 L670 328 M694 314 L692 330 M710 316 L712 328" stroke={PLATE.ink} strokeWidth="1.5" />
          {/* windows */}
          <path d="M326 190 L396 178 L432 178 L506 206 L420 214 L352 232 Z" fill={PLATE.ivory} opacity="0.25" />
          <path d="M426 176 L494 200 L424 208 Z" fill={PLATE.ivory} opacity="0.16" />
          {/* wheels */}
          <circle cx="236" cy="310" r="42" fill={PLATE.navyDeep} stroke={PLATE.ink} strokeWidth="3" />
          <circle cx="236" cy="310" r="24" fill={PLATE.ivory} stroke={PLATE.ink} strokeWidth="2" />
          <circle cx="236" cy="310" r="10" fill={PLATE.sand} />
          <circle cx="624" cy="310" r="42" fill={PLATE.navyDeep} stroke={PLATE.ink} strokeWidth="3" />
          <circle cx="624" cy="310" r="24" fill={PLATE.ivory} stroke={PLATE.ink} strokeWidth="2" />
          <circle cx="624" cy="310" r="10" fill={PLATE.sand} />
          {/* headlight / tail */}
          <rect x="712" y="250" width="14" height="17" fill={PLATE.ivory} />
          <rect x="148" y="264" width="10" height="14" fill={PLATE.red} />
        </g>

        {/* rear wing downforce arrow + callout */}
        <line x1="644" y1="182" x2="644" y2="142" stroke={PLATE.red} strokeWidth="2.6" markerEnd="url(#aero-ar-red)" />
        <text x="654" y="136" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.8" fill={PLATE.red}>
          GAYA TEKAN SAYAP
        </text>
        <text x="654" y="148" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.muted}>
          sayap membelokkan udara ke atas
        </text>

        {/* downforce axle arrows */}
        <g>
          <line x1="238" y1="258" x2="238" y2="288" stroke={PLATE.red} strokeWidth="3" />
          <path d="M230 282 L238 296 L246 282 Z" fill={PLATE.red} />
          <line x1="626" y1="258" x2="626" y2="288" stroke={PLATE.red} strokeWidth="3" />
          <path d="M618 282 L626 296 L634 282 Z" fill={PLATE.red} />
          <text x="264" y="286" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.8" fill={PLATE.ivory}>
            DOWNFORCE
          </text>
          <text x="264" y="298" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ivory} opacity="0.85">
            menekan ban ke lintasan
          </text>
        </g>

        {/* drag arrow */}
        <line x1="762" y1="236" x2="762" y2="236" stroke={PLATE.ink} strokeWidth="1" />
        <g>
          <line x1="600" y1="128" x2="500" y2="128" stroke={PLATE.ink} strokeWidth="3" markerEnd="url(#aero-ar-ink)" />
          <text x="550" y="120" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.8" fill={PLATE.ink}>
            HAMBATAN / DRAG
          </text>
          <text x="550" y="142" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.muted}>
            melawan arah gerak
          </text>
        </g>

        {/* pressure callouts */}
        <g>
          <rect x="50" y="206" width="168" height="46" fill={PLATE.ivory} stroke={PLATE.navy} strokeWidth="1.2" />
          <text x="60" y="223" fontFamily={PLATE_FONT.mono} fontSize="8" fontWeight="600" letterSpacing="0.8" fill={PLATE.navy}>
            DI ATAS BODI
          </text>
          <text x="60" y="237" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ink}>
            aliran lebih lambat / tekanan relatif lebih tinggi
          </text>
        </g>
        <g>
          <rect x="50" y="264" width="128" height="60" fill={PLATE.ivory} stroke={PLATE.red} strokeWidth="1.2" />
          <text x="60" y="281" fontFamily={PLATE_FONT.mono} fontSize="8" fontWeight="600" letterSpacing="0.8" fill={PLATE.red}>
            DI BAWAH BODI
          </text>
          <text x="60" y="295" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ink}>
            aliran dipercepat → tekanan
          </text>
          <text x="60" y="308" fontFamily={PLATE_FONT.sans} fontSize="8.5" fill={PLATE.ink}>
            relatif lebih rendah
          </text>
        </g>

        {/* formula strip */}
        <g transform="translate(42 380)">
          <rect x="0" y="0" width="716" height="46" fill={PLATE.navyDeep} />
          <text x="18" y="19" fontFamily={PLATE_FONT.mono} fontSize="10" fontWeight="600" letterSpacing="1.2" fill={PLATE.ivory}>
            L = C_L · (ρ V² / 2) · A     D = C_D · (ρ V² / 2) · A
          </text>
          <text x="18" y="35" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.ivory} opacity="0.78">
            Gaya sebanding dengan kecepatan kuadrat. Downforce hanyalah lift yang arahnya dibalik; hambatan selalu melawan gerak.
          </text>
        </g>
      </PlateSurface>
    </svg>
  );
}
