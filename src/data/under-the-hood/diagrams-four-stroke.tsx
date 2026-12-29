import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  svgA11yProps,
} from "./svg-primitives";

interface Panel {
  x: number;
  no: string;
  title: string;
  sub: string;
  angle: string;
  pistonY: number;
  intakeOpen: boolean;
  exhaustOpen: boolean;
  spark: boolean;
  mix: "air" | "compressed" | "burning" | "exhaust";
  stroke: "down" | "up";
}

const PANELS: Panel[] = [
  {
    x: 34,
    no: "01",
    title: "HISAP",
    sub: "Piston turun · katup masuk buka",
    angle: "0°–180°",
    pistonY: 228,
    intakeOpen: true,
    exhaustOpen: false,
    spark: false,
    mix: "air",
    stroke: "down",
  },
  {
    x: 222,
    no: "02",
    title: "KOMPRESI",
    sub: "Piston naik · kedua katup tutup",
    angle: "180°–360°",
    pistonY: 184,
    intakeOpen: false,
    exhaustOpen: false,
    spark: false,
    mix: "compressed",
    stroke: "up",
  },
  {
    x: 410,
    no: "03",
    title: "TENAGA",
    sub: "Busi memicu api · piston turun",
    angle: "360°–540°",
    pistonY: 208,
    intakeOpen: false,
    exhaustOpen: false,
    spark: true,
    mix: "burning",
    stroke: "down",
  },
  {
    x: 598,
    no: "04",
    title: "BUANG",
    sub: "Piston naik · katup buang buka",
    angle: "540°–720°",
    pistonY: 184,
    intakeOpen: false,
    exhaustOpen: true,
    spark: false,
    mix: "exhaust",
    stroke: "up",
  },
];

function GasMarks({ x, mix, pistonY }: { x: number; mix: Panel["mix"]; pistonY: number }) {
  if (mix === "burning") {
    return (
      <g stroke={PLATE.red} strokeWidth="2" fill="none" strokeLinecap="round">
        <path d={`M${x + 48} 186 L${x + 68} 162 L${x + 60} 188 L${x + 86} 158 L${x + 84} 184 L${x + 104} 164`} />
        <path d={`M${x + 54} 150 L${x + 74} 140 M${x + 88} 152 L${x + 106} 142`} strokeWidth="1.4" />
      </g>
    );
  }
  if (mix === "exhaust") {
    return (
      <g fill={PLATE.muted} opacity="0.75">
        {[
          [48, 154],
          [66, 168],
          [92, 156],
          [108, 172],
          [76, 178],
        ].map(([dx, y]) => (
          <circle key={`${dx}-${y}`} cx={x + dx} cy={Math.min(y, pistonY - 10)} r="3.2" />
        ))}
      </g>
    );
  }
  const compressed = mix === "compressed";
  return (
    <g fill={compressed ? PLATE.red : PLATE.navy} opacity={compressed ? 0.65 : 0.55}>
      {[46, 64, 82, 100, 114].map((dx, i) => (
        <circle
          key={dx}
          cx={x + dx}
          cy={Math.min(compressed ? 148 + (i % 2) * 12 : 158 + (i % 3) * 18, pistonY - 12)}
          r={compressed ? 2.8 : 3.2}
        />
      ))}
    </g>
  );
}

function StrokePanel({ p }: { p: Panel }) {
  const x = p.x;
  const d = p.stroke === "down" ? 8 : -8;
  const crankY = 336;
  return (
    <g>
      <rect x={x} y="64" width="168" height="292" fill="rgba(242,235,221,0.55)" stroke={PLATE.rule} strokeWidth="1" />
      <text x={x + 12} y="88" fontFamily={PLATE_FONT.mono} fontSize="11" fontWeight="600" letterSpacing="1.4" fill={PLATE.red}>
        {p.no}
      </text>
      <text x={x + 158} y="88" textAnchor="end" fontFamily={PLATE_FONT.display} fontSize="17" fontWeight="700" letterSpacing="1" fill={PLATE.ink}>
        {p.title}
      </text>

      {/* head + valves */}
      <rect x={x + 34} y="108" width="100" height="22" fill={PLATE.navy} />
      {p.intakeOpen ? (
        <path d={`M${x + 52} 100 L${x + 52} 138`} stroke={PLATE.red} strokeWidth="5" strokeLinecap="round" />
      ) : (
        <path d={`M${x + 42} 130 L${x + 62} 130`} stroke={PLATE.ink} strokeWidth="4" strokeLinecap="round" />
      )}
      {p.exhaustOpen ? (
        <path d={`M${x + 116} 100 L${x + 116} 138`} stroke={PLATE.muted} strokeWidth="5" strokeLinecap="round" />
      ) : (
        <path d={`M${x + 106} 130 L${x + 126} 130`} stroke={PLATE.ink} strokeWidth="4" strokeLinecap="round" />
      )}
      <path d={`M${x + 84} 98 L${x + 84} 130`} stroke={PLATE.ink} strokeWidth="3" />
      {p.spark && (
        <path d={`M${x + 76} 140 L${x + 92} 140 M${x + 84} 140 L${x + 84} 148`} stroke={PLATE.red} strokeWidth="2.5" strokeLinecap="round" />
      )}

      {/* intake / exhaust runners */}
      <path d={`M${x + 16} 108 L${x + 34} 108 L${x + 34} 120`} fill="none" stroke={PLATE.rule} strokeWidth="7" strokeLinejoin="round" />
      <path d={`M${x + 134} 120 L${x + 134} 108 L${x + 152} 108`} fill="none" stroke={PLATE.rule} strokeWidth="7" strokeLinejoin="round" />

      {/* cylinder walls */}
      <path d={`M${x + 38} 130 V316 M${x + 130} 130 V316`} stroke={PLATE.ink} strokeWidth="2.5" />
      <path d={`M${x + 32} 316 H${x + 136}`} stroke={PLATE.rule} strokeWidth="1" />

      {/* gas region */}
      <rect x={x + 40} y="132" width="88" height={p.pistonY - 132} fill="rgba(36,60,74,0.06)" />
      <GasMarks x={x} mix={p.mix} pistonY={p.pistonY} />

      {/* piston + rings */}
      <rect x={x + 40} y={p.pistonY} width="88" height="34" fill={PLATE.sand} stroke={PLATE.ink} strokeWidth="2" />
      <path
        d={`M${x + 42} ${p.pistonY + 7} H${x + 126} M${x + 42} ${p.pistonY + 13} H${x + 126}`}
        stroke={PLATE.ink}
        strokeWidth="1.2"
        opacity="0.55"
      />
      <circle cx={x + 84} cy={p.pistonY + 20} r="5" fill={PLATE.paper} stroke={PLATE.ink} strokeWidth="1.5" />

      {/* connecting rod + crank */}
      <path
        d={`M${x + 84} ${p.pistonY + 20} L${x + 84 + d * 1.6} ${crankY}`}
        stroke={PLATE.navy}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx={x + 84} cy={crankY} r="15" fill="none" stroke={PLATE.navy} strokeWidth="2.5" />
      <circle cx={x + 84 + d * 1.6} cy={crankY} r="4.5" fill={PLATE.red} />

      {/* motion arrow */}
      <path
        d={p.stroke === "down" ? `M${x + 148} 190 V256` : `M${x + 148} 256 V190`}
        stroke={PLATE.red}
        strokeWidth="2.5"
        markerEnd="url(#uth-fs-arrow)"
      />
      <text x={x + 84} y="378" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="9.5" fill={PLATE.ink}>
        {p.sub}
      </text>
      <text x={x + 84} y="394" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.red}>
        {p.angle}
      </text>
    </g>
  );
}

export function FourStrokeDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <defs>
        <marker id="uth-fs-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={PLATE.red} />
        </marker>
      </defs>
      <PlateSurface id={id}>
        <PlateKicker>SIKLUS OTTO · 4 LANGKAH · 2 PUTARAN POROS ENGKOL</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          TIDAK BERSKALA
        </text>
        {PANELS.map((p) => (
          <StrokePanel key={p.no} p={p} />
        ))}
        <line x1="30" y1="412" x2="770" y2="412" stroke={PLATE.rule} strokeWidth="1" />
        <text x="30" y="432" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1" fill={PLATE.muted}>
          URUTAN: HISAP → KOMPRESI → TENAGA → BUANG
        </text>
        <text x="770" y="432" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1" fill={PLATE.muted}>
          HANYA LANGKAH TENAGA MENGHASILKAN USAHA
        </text>
      </PlateSurface>
    </svg>
  );
}
