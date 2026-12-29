import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  PlateTag,
  svgA11yProps,
} from "./svg-primitives";

function CompressorWheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="27" fill={PLATE.ivory} stroke={PLATE.navy} strokeWidth="3" />
      <circle cx={cx} cy={cy} r="19" fill="none" stroke={PLATE.navy} strokeWidth="1.4" />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const r = (deg * Math.PI) / 180;
        return (
          <path
            key={deg}
            d={`M${cx + Math.cos(r) * 5} ${cy + Math.sin(r) * 5} Q${cx + Math.cos(r + 0.5) * 13} ${cy + Math.sin(r + 0.5) * 13} ${cx + Math.cos(r) * 18} ${cy + Math.sin(r) * 18}`}
            fill="none"
            stroke={PLATE.navy}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

function TurbineWheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="27" fill="rgba(166,59,50,0.12)" stroke={PLATE.red} strokeWidth="3" />
      <circle cx={cx} cy={cy} r="19" fill="none" stroke={PLATE.red} strokeWidth="1.4" />
      {[0, 72, 144, 216, 288].map((deg) => {
        const r = (deg * Math.PI) / 180;
        return (
          <path
            key={deg}
            d={`M${cx + Math.cos(r) * 5} ${cy + Math.sin(r) * 5} Q${cx + Math.cos(r + 0.55) * 12} ${cy + Math.sin(r + 0.55) * 12} ${cx + Math.cos(r + 0.25) * 18} ${cy + Math.sin(r + 0.25) * 18}`}
            fill="none"
            stroke={PLATE.red}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

function EngineBlock({ x, y, height = 64 }: { x: number; y: number; height?: number }) {
  return (
    <g>
      <rect x={x} y={y} width="96" height={height} fill={PLATE.navy} stroke={PLATE.navyDeep} strokeWidth="2" />
      <text x={x + 48} y={y + 20} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" letterSpacing="1.1" fill={PLATE.ivory}>
        MESIN
      </text>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + 12 + i * 19} y={y + 30} width="12" height={height - 40} fill="rgba(242,235,221,0.2)" stroke={PLATE.ivory} strokeOpacity="0.35" />
      ))}
    </g>
  );
}

export function BoostDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <PlateSurface id={id}>
        <PlateKicker>DUA CARA MEMAMPATKAN UDARA MASUK</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          TIDAK BERSKALA
        </text>

        {/* ================= TURBOCHARGER ================= */}
        <text x="30" y="82" fontFamily={PLATE_FONT.display} fontSize="22" fontWeight="700" letterSpacing="0.8" fill={PLATE.ink}>
          TURBOCHARGER
        </text>
        <text x="30" y="98" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.9" fill={PLATE.muted}>
          ENERGI GAS BUANG MENGGERAKKAN TURBIN
        </text>

        <PlateTag x={612} y={64} dark width={156}>
          RESPONS: TURBO LAG
        </PlateTag>

        <EngineBlock x={500} y={118} />

        {/* outside air -> compressor */}
        <path d="M34 154 H134" fill="none" stroke={PLATE.navy} strokeWidth="3" markerEnd={`url(#${id}-ar-navy)`} />
        <text x="34" y="138" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.ink}>
          UDARA LUAR
        </text>

        <CompressorWheel cx={166} cy={154} />
        <TurbineWheel cx={286} cy={154} />

        {/* shared shaft */}
        <line x1="193" y1="154" x2="259" y2="154" stroke={PLATE.ink} strokeWidth="6" />
        <text x="226" y="133" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.6" fill={PLATE.muted}>
          POROS BERSAMA
        </text>

        {/* exhaust gas -> turbine */}
        <path d="M500 166 H316" fill="none" stroke={PLATE.red} strokeWidth="4" markerEnd={`url(#${id}-ar-red)`} />
        <text x="408" y="155" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.7" fill={PLATE.red}>
          GAS BUANG → TURBIN
        </text>

        {/* compressed air -> engine */}
        <path d="M166 127 V104 H548 V114" fill="none" stroke={PLATE.navy} strokeWidth="3" markerEnd={`url(#${id}-ar-navy)`} />
        <text x="360" y="95" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.7" fill={PLATE.navy}>
          UDARA TERKOMPRESI → INTAKE
        </text>

        <text x="166" y="198" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.navy}>
          KOMPRESOR
        </text>
        <text x="286" y="198" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.red}>
          TURBIN
        </text>

        <text x="614" y="116" fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.ink}>
          Butuh aliran gas buang
        </text>
        <text x="614" y="129" fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.ink}>
          yang cukup untuk memutar
        </text>
        <text x="614" y="142" fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.ink}>
          turbin (turbo lag).
        </text>
        <text x="614" y="161" fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.muted}>
          Turbin juga menambah
        </text>
        <text x="614" y="174" fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.muted}>
          hambatan sisi buang.
        </text>

        <line x1="30" y1="218" x2="770" y2="218" stroke={PLATE.rule} strokeWidth="1" strokeDasharray="3 4" />

        {/* ================= SUPERCHARGER ================= */}
        <text x="30" y="252" fontFamily={PLATE_FONT.display} fontSize="22" fontWeight="700" letterSpacing="0.8" fill={PLATE.ink}>
          SUPERCHARGER
        </text>
        <text x="30" y="268" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.9" fill={PLATE.muted}>
          SABUK DARI POROS ENGKOL MEMUTAR KOMPRESOR
        </text>

        <PlateTag x={592} y={238} dark width={176}>
          RESPONS: LEBIH SEGERA
        </PlateTag>

        <EngineBlock x={500} y={298} height={58} />

        {/* outside air -> compressor */}
        <path d="M34 326 H154" fill="none" stroke={PLATE.navy} strokeWidth="3" markerEnd={`url(#${id}-ar-navy)`} />
        <text x="34" y="310" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.ink}>
          UDARA LUAR
        </text>

        <CompressorWheel cx={186} cy={326} />

        {/* pulley + belt */}
        <circle cx="366" cy="326" r="16" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="2.5" />
        <circle cx="366" cy="326" r="5" fill={PLATE.ink} />
        <path d="M207 303 L380 314" fill="none" stroke={PLATE.ink} strokeWidth="3" strokeDasharray="3 3" />
        <path d="M207 349 L380 338" fill="none" stroke={PLATE.ink} strokeWidth="3" strokeDasharray="3 3" />
        <text x="288" y="330" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.7" fill={PLATE.ink}>
          SABUK / BELT
        </text>

        {/* compressed air -> engine */}
        <path d="M186 298 V288 H548 V296" fill="none" stroke={PLATE.navy} strokeWidth="3" markerEnd={`url(#${id}-ar-navy)`} />
        <text x="380" y="279" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.7" fill={PLATE.navy}>
          UDARA TERKOMPRESI → INTAKE
        </text>

        <text x="186" y="380" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1" fill={PLATE.navy}>
          KOMPRESOR
        </text>
        <text x="366" y="362" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.8" fill={PLATE.muted}>
          POROS ENGKOL
        </text>

        <text x="614" y="306" fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.ink}>
          Kompresor berputar
        </text>
        <text x="614" y="319" fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.ink}>
          bersama mesin, tetapi
        </text>
        <text x="614" y="332" fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.ink}>
          tetap menyerap tenaga
        </text>
        <text x="614" y="345" fontFamily={PLATE_FONT.sans} fontSize="8.4" fill={PLATE.muted}>
          dari poros engkol.
        </text>

        <line x1="30" y1="418" x2="770" y2="418" stroke={PLATE.rule} strokeWidth="1" />
        <text x="30" y="439" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.muted}>
          Turbo: gas buang memutar turbin → poros bersama → kompresor. Supercharger: sabuk dari poros engkol memutar kompresor.
        </text>
      </PlateSurface>
    </svg>
  );
}
