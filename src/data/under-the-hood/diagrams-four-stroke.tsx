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
    pistonY: 258,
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
    pistonY: 142,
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
    pistonY: 258,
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
    pistonY: 142,
    intakeOpen: false,
    exhaustOpen: true,
    spark: false,
    mix: "exhaust",
    stroke: "up",
  },
];

function GasMarks({ x, mix }: { x: number; mix: Panel["mix"] }) {
  if (mix === "burning") {
    return (
      <g stroke={PLATE.red} strokeWidth="2" fill="none" strokeLinecap="round">
        <path d={`M${x + 46} 214 L${x + 70} 188 L${x + 58} 214 L${x + 86} 180 L${x + 84} 210 L${x + 106} 186`} />
        <path d={`M${x + 52} 164 L${x + 74} 150 M${x + 86} 164 L${x + 104} 146`} strokeWidth="1.4" />
      </g>
    );
  }
  if (mix === "exhaust") {
    return (
      <g fill={PLATE.muted} opacity="0.7">
        <circle cx={x + 44} cy="178" r="3.5" />
        <circle cx={x + 64} cy="196" r="3.5" />
        <circle cx={x + 92} cy="184" r="3.5" />
        <circle cx={x + 110} cy="204" r="3.5" />
        <circle cx={x + 76} cy="218" r="3.5" />
      </g>
    );
  }
  return (
    <g fill={mix === "compressed" ? PLATE.red : PLATE.navy} opacity={mix === "compressed" ? 0.65 : 0.55}>
      {[44, 62, 80, 98, 116].map((dx, i) => (
        <circle key={dx} cx={x + dx} cy={mix === "compressed" ? 172 + (i % 2) * 8 : 188 + (i % 3) * 10} r={mix === "compressed" ? 2.5 : 3} />
      ))}
    </g>
  );
}

function StrokePanel({ p }: { p: Panel }) {
  const x = p.x;
  const d = p.stroke === "down" ? 8 : -8;
  return (
    <g>
      <rect x={x} y="68" width="168" height="286" fill="rgba(242,235,221,0.55)" stroke={PLATE.rule} strokeWidth="1" />
      <text x={x + 12} y="90" fontFamily={PLATE_FONT.mono} fontSize="11" fontWeight="600" letterSpacing="1.4" fill={PLATE.red}>
        {p.no}
      </text>
      <text x={x + 160} y="90" textAnchor="end" fontFamily={PLATE_FONT.display} fontSize="17" fontWeight="700" letterSpacing="1" fill={PLATE.ink}>
        {p.title}
      </text>

      {/* head + valves */}
      <rect x={x + 34} y="112" width="100" height="22" fill={PLATE.navy} />
      {p.intakeOpen ? (
        <path d={`M${x + 52} 104 L${x + 52} 140`} stroke={PLATE.red} strokeWidth="5" />
      ) : (
        <path d={`M${x + 42} 134 L${x + 62} 134`} stroke={PLATE.ink} strokeWidth="4" />
      )}
      {p.exhaustOpen ? (
        <path d={`M${x + 116} 104 L${x + 116} 140`} stroke={PLATE.muted} strokeWidth="5" />
      ) : (
        <path d={`M${x + 106} 134 L${x + 126} 134`} stroke={PLATE.ink} strokeWidth="4" />
      )}
      {p.spark ? (
        <g>
          <path d={`M${x + 84} 104 L${x + 84} 140`} stroke={PLATE.ink} strokeWidth="4" />
          <path d={`M${x + 76} 148 L${x + 92} 148 M${x + 84} 148 L${x + 84} 158`} stroke={PLATE.red} strokeWidth="2.5" />
        </g>
      ) : (
        <path d={`M${x + 84} 102 L${x + 84} 134`} stroke={PLATE.ink} strokeWidth="3" />
      )}

      {/* intake / exhaust runners */}
      <path d={`M${x + 16} 112 L${x + 34} 112 L${x + 34} 122`} fill="none" stroke={PLATE.rule} strokeWidth="7" />
      <path d={`M${x + 134} 122 L${x + 134} 112 L${x + 152} 112`} fill="none" stroke={PLATE.rule} strokeWidth="7" />
      <text x={x + 10} y="100" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.muted}>
        IN
      </text>
      <text x={x + 140} y="100" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.8" fill={PLATE.muted}>
        OUT
      </text>

      {/* cylinder walls */}
      <path d={`M${x + 38} 134 V330 M${x + 130} 134 V330`} stroke={PLATE.ink} strokeWidth="2.5" />
      <path d={`M${x + 32} 330 H${x + 136}`} stroke={PLATE.rule} strokeWidth="1" />

      {/* gas region */}
      <rect x={x + 40} y="136" width="88" height={p.pistonY - 136} fill="rgba(36,60,74,0.06)" />
      <GasMarks x={x} mix={p.mix} />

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
      <path d={`M${x + 84} ${p.pistonY + 24} L${x + 84 + d * 1.6} 356`} stroke={PLATE.navy} strokeWidth="6" strokeLinecap="square" />
      <circle cx={x + 84} cy="356" r="17" fill="none" stroke={PLATE.navy} strokeWidth="2.5" />
      <circle cx={x + 84 + d * 1.6} cy="356" r="4.5" fill={PLATE.red} />

      {/* motion arrow */}
      <path
        d={p.stroke === "down" ? `M${x + 148} 188 V262` : `M${x + 148} 262 V188`}
        stroke={PLATE.red}
        strokeWidth="2.5"
        markerEnd="url(#uth-fs-arrow)"
      />
      <text x={x + 12} y="332" fontFamily={PLATE_FONT.mono} fontSize="8" fill={PLATE.muted}>
        0°
      </text>
      <text x={x + 12} y="346" fontFamily={PLATE_FONT.mono} fontSize="8" fill={PLATE.muted}>
        BDC
      </text>

      <text x={x + 84} y="383" textAnchor="middle" fontFamily={PLATE_FONT.sans} fontSize="9.5" fill={PLATE.ink}>
        {p.sub}
      </text>
      <text x={x + 84} y="398" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="1" fill={PLATE.red}>
        {p.no === "01" || p.no === "02" ? "PUTARAN 1" : "PUTARAN 2"}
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
        <line x1="30" y1="417" x2="770" y2="417" stroke={PLATE.rule} strokeWidth="1" />
        <text x="30" y="435" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.1" fill={PLATE.muted}>
          URUTAN: HISAP → KOMPRESI → TENAGA → BUANG
        </text>
        <text x="770" y="435" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.1" fill={PLATE.muted}>
          HANYA LANGKAH TENAGA MENGHASILKAN USAHA
        </text>
      </PlateSurface>
    </svg>
  );
}
