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

function Compressor({ cx, cy, label = "KOMPRESOR" }: { cx: number; cy: number; label?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="36" fill={PLATE.ivory} stroke={PLATE.navy} strokeWidth="3" />
      <circle cx={cx} cy={cy} r="25" fill="none" stroke={PLATE.navy} strokeWidth="1.5" />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const r = (deg * Math.PI) / 180;
        return (
          <path
            key={deg}
            d={`M${cx + Math.cos(r) * 7} ${cy + Math.sin(r) * 7} Q${cx + Math.cos(r + 0.5) * 18} ${cy + Math.sin(r + 0.5) * 18} ${cx + Math.cos(r) * 24} ${cy + Math.sin(r) * 24}`}
            fill="none"
            stroke={PLATE.navy}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        );
      })}
      {label && (
        <text x={cx} y={cy + 52} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1.2" fill={PLATE.navy}>
          {label}
        </text>
      )}
    </g>
  );
}

function Turbine({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="36" fill="rgba(166,59,50,0.12)" stroke={PLATE.red} strokeWidth="3" />
      <circle cx={cx} cy={cy} r="25" fill="none" stroke={PLATE.red} strokeWidth="1.5" />
      {[0, 72, 144, 216, 288].map((deg) => {
        const r = (deg * Math.PI) / 180;
        return (
          <path
            key={deg}
            d={`M${cx + Math.cos(r) * 6} ${cy + Math.sin(r) * 6} Q${cx + Math.cos(r + 0.55) * 16} ${cy + Math.sin(r + 0.55) * 16} ${cx + Math.cos(r + 0.25) * 24} ${cy + Math.sin(r + 0.25) * 24}`}
            fill="none"
            stroke={PLATE.red}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        );
      })}
      <text x={cx} y={cy + 52} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1.2" fill={PLATE.red}>
        TURBIN
      </text>
    </g>
  );
}

function EngineBlock({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="118" height="112" fill={PLATE.navy} stroke={PLATE.navyDeep} strokeWidth="2" />
      <rect x={x + 12} y={y + 12} width="94" height="32" fill="none" stroke={PLATE.ivory} strokeOpacity="0.35" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + 16 + i * 23} y={y + 54} width="15" height="36" fill="rgba(242,235,221,0.2)" stroke={PLATE.ivory} strokeOpacity="0.35" />
      ))}
      <text x={x + 59} y={y + 32} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" letterSpacing="1.2" fill={PLATE.ivory}>
        MESIN
      </text>
      <text x={x + 59} y={y + 105} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.8" fill={PLATE.ivory} opacity="0.72">
        RUANG BAKAR
      </text>
    </g>
  );
}

export function BoostDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  const suffix = "boost";
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <defs>
        <marker id={`${suffix}-ar-navy`} viewBox="0 0 10 10" refX="8.4" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.navy} />
        </marker>
        <marker id={`${suffix}-ar-red`} viewBox="0 0 10 10" refX="8.4" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.red} />
        </marker>
        <marker id={`${suffix}-ar-ink`} viewBox="0 0 10 10" refX="8.4" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.ink} />
        </marker>
      </defs>
      <PlateSurface id={id}>
        <PlateKicker>DUA CARA MEMAMPATKAN UDARA MASUK</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          TIDAK BERSKALA
        </text>

        {/* divider */}
        <line x1="400" y1="62" x2="400" y2="422" stroke={PLATE.rule} strokeWidth="1.2" strokeDasharray="3 4" />

        {/* ---------------- TURBOCHARGER ---------------- */}
        <text x="30" y="76" fontFamily={PLATE_FONT.display} fontSize="22" fontWeight="700" letterSpacing="0.8" fill={PLATE.ink}>
          TURBOCHARGER
        </text>
        <text x="30" y="93" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="1" fill={PLATE.muted}>
          ENERGI GAS BUANG MENGGERAKKAN TURBIN
        </text>

        <EngineBlock x={172} y={266} />

        {/* exhaust manifold: engine -> turbine */}
        <path d="M290 318 H330 Q352 318 352 296 V250" fill="none" stroke={PLATE.red} strokeWidth="5" />
        <Turbine cx={352} cy={212} />
        {/* shaft */}
        <line x1="318" y1="212" x2="222" y2="212" stroke={PLATE.ink} strokeWidth="6" />
        <text x="270" y="202" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.8" fill={PLATE.muted}>
          POROS BERSAMA
        </text>
        <Compressor cx={186} cy={212} />

        {/* exhaust out */}
        <path d="M388 212 H462" fill="none" stroke={PLATE.red} strokeWidth="3" markerEnd={`url(#${suffix}-ar-red)`} />
        <text x="430" y="202" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.red}>
          GAS BUANG
        </text>
        <text x="430" y="231" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.red}>
          KELUAR
        </text>

        {/* outside air -> compressor */}
        <path d="M38 180 H124 Q140 180 148 196" fill="none" stroke={PLATE.navy} strokeWidth="3" markerEnd={`url(#${suffix}-ar-navy)`} />
        <text x="36" y="170" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.ink}>
          UDARA LUAR
        </text>

        {/* compressor -> engine intake */}
        <path d="M186 176 V132 H338 V262" fill="none" stroke={PLATE.navy} strokeWidth="3" markerEnd={`url(#${suffix}-ar-navy)`} />
        <text x="260" y="124" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.navy}>
          UDARA TERKOMPRESI → INTERCOOLER → INTAKE
        </text>
        <path d="M214 248 Q222 288 248 300" fill="none" stroke={PLATE.muted} strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="224" y="290" fontFamily={PLATE_FONT.mono} fontSize="8" fill={PLATE.muted}>
          panas
        </text>

        <PlateTag x={30} y={392} dark width={166}>
          RESPONS: ADA TURBO LAG
        </PlateTag>
        <text x="206" y="402" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.ink}>
          Turbin butuh aliran gas buang yang cukup untuk berputar.
        </text>
        <text x="206" y="416" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.ink}>
          Turbin juga menambah hambatan di sisi buang (backpressure).
        </text>

        {/* ---------------- SUPERCHARGER ---------------- */}
        <text x="424" y="76" fontFamily={PLATE_FONT.display} fontSize="22" fontWeight="700" letterSpacing="0.8" fill={PLATE.ink}>
          SUPERCHARGER
        </text>
        <text x="424" y="93" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="1" fill={PLATE.muted}>
          SABUK DARI POROS ENGKOL MEMUTAR KOMPRESOR
        </text>

        <EngineBlock x={636} y={266} />

        {/* supercharger unit */}
        <rect x="470" y="176" width="92" height="72" fill={PLATE.ivory} stroke={PLATE.navy} strokeWidth="3" />
        <circle cx="516" cy="212" r="24" fill="none" stroke={PLATE.navy} strokeWidth="2" />
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const r = (deg * Math.PI) / 180;
          return (
            <path
              key={deg}
              d={`M${516 + Math.cos(r) * 6} ${212 + Math.sin(r) * 6} L${516 + Math.cos(r) * 22} ${212 + Math.sin(r) * 22}`}
              stroke={PLATE.navy}
              strokeWidth="2"
            />
          );
        })}
        <text x="516" y="166" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9" fontWeight="600" letterSpacing="1.2" fill={PLATE.navy}>
          KOMPRESOR
        </text>

        {/* outside air */}
        <path d="M418 212 H464" fill="none" stroke={PLATE.navy} strokeWidth="3" markerEnd={`url(#${suffix}-ar-navy)`} />
        <text x="420" y="202" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.7" fill={PLATE.ink}>
          UDARA
        </text>
        <text x="420" y="231" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.7" fill={PLATE.ink}>
          LUAR
        </text>

        {/* compressor -> engine */}
        <path d="M562 200 H604 Q620 200 624 222 V266" fill="none" stroke={PLATE.navy} strokeWidth="3" markerEnd={`url(#${suffix}-ar-navy)`} />
        <path d="M562 226 H610 Q636 226 644 252 V266" fill="none" stroke={PLATE.navy} strokeWidth="3" markerEnd={`url(#${suffix}-ar-navy)`} />
        <text x="606" y="148" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.navy}>
          UDARA TERKOMPRESI → INTAKE
        </text>
        <path d="M608 156 V186" fill="none" stroke={PLATE.navy} strokeWidth="1" strokeDasharray="2 3" />

        {/* crankshaft pulley + belt */}
        <circle cx="724" cy="392" r="24" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="2.5" />
        <circle cx="724" cy="392" r="7" fill={PLATE.ink} />
        <text x="724" y="430" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.8" fill={PLATE.muted}>
          POROS ENGKOL
        </text>
        <path d="M496 248 V366 Q496 392 522 396 L700 406" fill="none" stroke={PLATE.ink} strokeWidth="4" strokeDasharray="2 3" />
        <path d="M542 248 V360 Q542 370 556 372 L700 380" fill="none" stroke={PLATE.ink} strokeWidth="4" strokeDasharray="2 3" />
        <path d="M700 380 L700 368" fill="none" stroke={PLATE.ink} strokeWidth="2" markerEnd={`url(#${suffix}-ar-ink)`} />
        <text x="612" y="352" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.8" fill={PLATE.ink}>
          SABUK / BELT
        </text>

        <PlateTag x={424} y={392} dark width={184}>
          RESPONS: LEBIH SEGERA
        </PlateTag>
        <text x="618" y="402" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.ink}>
          Kompresor berputar bersama mesin.
        </text>
        <text x="618" y="416" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.ink}>
          Namun tetap menyerap tenaga dari poros engkol.
        </text>
      </PlateSurface>
    </svg>
  );
}
