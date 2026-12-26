import type { BlueprintShape, BlueprintView } from "@/data/vehicles";
import { buildSidePath, shapes, SIDE_FRONT_AXLE } from "./blueprintShapes";

export interface PlateDims {
  length: string;
  width: string;
  height: string;
  wheelbase: string;
}

const IVORY = "#F2EBDD";
const SAND = "#B49B70";
const RED = "#A63B32";
const DEEP = "#172C3A";

function toMm(value: string): number {
  const n = Number(value.replace(/[^\d]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 1;
}

/* ----------------------------- dimension helpers ----------------------------- */

function HDim({
  x1,
  x2,
  y,
  label,
  extFrom,
}: {
  x1: number;
  x2: number;
  y: number;
  label: string;
  extFrom?: number;
}) {
  const mid = (x1 + x2) / 2;
  return (
    <g>
      {extFrom !== undefined && (
        <>
          <line x1={x1} y1={extFrom} x2={x1} y2={y - 6} stroke={IVORY} strokeOpacity={0.28} strokeWidth={1} strokeDasharray="3 4" />
          <line x1={x2} y1={extFrom} x2={x2} y2={y - 6} stroke={IVORY} strokeOpacity={0.28} strokeWidth={1} strokeDasharray="3 4" />
        </>
      )}
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={SAND} strokeWidth={1.1} />
      <path d={`M ${x1} ${y} l 9 -4 v 8 z`} fill={SAND} />
      <path d={`M ${x2} ${y} l -9 -4 v 8 z`} fill={SAND} />
      <text className="font-mono" x={mid} y={y - 9} textAnchor="middle" fill={IVORY} fontSize={14.5} letterSpacing="0.08em" fontWeight={500}>
        {label}
      </text>
    </g>
  );
}

function VDim({
  y1,
  y2,
  x,
  label,
  extFromX,
  rotated = false,
}: {
  y1: number;
  y2: number;
  x: number;
  label: string;
  extFromX?: number;
  rotated?: boolean;
}) {
  const mid = (y1 + y2) / 2;
  return (
    <g>
      {extFromX !== undefined && (
        <>
          <line x1={extFromX} y1={y1} x2={x - 6} y2={y1} stroke={IVORY} strokeOpacity={0.28} strokeWidth={1} strokeDasharray="3 4" />
          <line x1={extFromX} y1={y2} x2={x - 6} y2={y2} stroke={IVORY} strokeOpacity={0.28} strokeWidth={1} strokeDasharray="3 4" />
        </>
      )}
      <line x1={x} y1={y1} x2={x} y2={y2} stroke={SAND} strokeWidth={1.1} />
      <path d={`M ${x} ${y1} l -4 9 h 8 z`} fill={SAND} />
      <path d={`M ${x} ${y2} l -4 -9 h 8 z`} fill={SAND} />
      {rotated ? (
        <text
          className="font-mono"
          x={x - 9}
          y={mid}
          textAnchor="middle"
          transform={`rotate(-90 ${x - 9} ${mid})`}
          fill={IVORY}
          fontSize={14.5}
          letterSpacing="0.08em"
          fontWeight={500}
        >
          {label}
        </text>
      ) : (
        <text
          className="font-mono"
          x={x + 11}
          y={mid}
          dominantBaseline="middle"
          fill={IVORY}
          fontSize={14.5}
          letterSpacing="0.08em"
          fontWeight={500}
        >
          {label}
        </text>
      )}
    </g>
  );
}

function CenterMark({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={RED} strokeWidth={1.2}>
      <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
      <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
    </g>
  );
}

/* --------------------------------- side view --------------------------------- */

function Wheel({ x, r = 78 }: { x: number; r?: number }) {
  const spokes = Array.from({ length: 5 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    return {
      x1: Math.cos(a) * 16,
      y1: Math.sin(a) * 16,
      x2: Math.cos(a) * 48,
      y2: Math.sin(a) * 48,
    };
  });
  return (
    <g transform={`translate(${x} -78)`}>
      <circle r={r} fill={DEEP} stroke={IVORY} strokeWidth={2} vectorEffect="non-scaling-stroke" />
      <circle r={50} fill="none" stroke={IVORY} strokeOpacity={0.75} strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
      {spokes.map((s, i) => (
        <line
          key={i}
          {...s}
          stroke={IVORY}
          strokeOpacity={0.7}
          strokeWidth={1.4}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <circle r={16} fill={DEEP} stroke={IVORY} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      <circle r={4} fill={SAND} />
      <circle r={r + 10} fill="none" stroke={IVORY} strokeOpacity={0.2} strokeWidth={1} strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
    </g>
  );
}

function SidePlate({ shape, dims }: { shape: BlueprintShape; dims: PlateDims }) {
  const def = shapes[shape];
  const L = toMm(dims.length);
  const H = toMm(dims.height);
  const wPx = 700;
  const ox = 150;
  const gy = 425;
  const hPx = Math.max(130, Math.min(250, wPx * (H / L)));
  const topY = gy - hPx;
  const sx = wPx / 1000;
  const hNom = 400 - def.topY;
  const sy = hPx / hNom;
  const path = buildSidePath(def);
  const frontWheelX = ox + SIDE_FRONT_AXLE * sx;
  const rearWheelX = ox + def.rAx * sx;

  return (
    <g>
      {/* reference ground line */}
      <line x1={ox - 26} y1={gy} x2={ox + wPx + 26} y2={gy} stroke={IVORY} strokeOpacity={0.25} strokeWidth={1} strokeDasharray="6 5" />

      {/* body */}
      <g transform={`translate(${ox} ${gy - 400 * sy}) scale(${sx} ${sy})`}>
        <path d={path} fill="rgba(242,235,221,0.06)" stroke={IVORY} strokeWidth={1.9} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {def.details?.map((d, i) => (
          <path key={i} d={d} fill="rgba(242,235,221,0.05)" stroke={IVORY} strokeOpacity={0.62} strokeWidth={1.3} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        ))}
        {/* subtle character crease along the flank */}
        <line x1={330} y1={264} x2={892} y2={262} stroke={IVORY} strokeOpacity={0.2} strokeWidth={1} vectorEffect="non-scaling-stroke" />
      </g>

      {/* wheels */}
      <g transform={`translate(${ox} ${gy}) scale(${sx})`}>
        <Wheel x={SIDE_FRONT_AXLE} />
        <Wheel x={def.rAx} />
      </g>

      {/* crosshair references */}
      <CenterMark x={frontWheelX} y={gy} />
      <CenterMark x={rearWheelX} y={gy} />

      {/* annotations */}
      <text className="font-mono" x={ox} y={gy + 28} fontSize={11} fill={IVORY} fillOpacity={0.45} letterSpacing="0.22em">
        FRONT
      </text>
      <text className="font-mono" x={ox + wPx} y={gy + 28} textAnchor="end" fontSize={11} fill={IVORY} fillOpacity={0.45} letterSpacing="0.22em">
        REAR
      </text>
      <text className="font-mono" x={ox} y={62} fontSize={12} fill={IVORY} fillOpacity={0.55} letterSpacing="0.22em">
        SIDE ELEVATION — TAMPAK SAMPING
      </text>
      <text className="font-mono" x={ox + wPx} y={62} textAnchor="end" fontSize={12} fill={SAND} fillOpacity={0.85} letterSpacing="0.18em">
        PLATE 01 / 04
      </text>

      <HDim x1={frontWheelX} x2={rearWheelX} y={470} label={dims.wheelbase} extFrom={gy + 8} />
      <HDim x1={ox} x2={ox + wPx} y={514} label={dims.length} extFrom={gy + 12} />
      <VDim y1={topY} y2={gy} x={ox + wPx + 46} label={dims.height} extFromX={ox + wPx + 6} />
    </g>
  );
}

/* ------------------------------ front / rear view ------------------------------ */

function EndPlate({
  view,
  shape,
  dims,
}: {
  view: "front" | "rear";
  shape: BlueprintShape;
  dims: PlateDims;
}) {
  const def = shapes[shape];
  const Wmm = toMm(dims.width);
  const Hmm = toMm(dims.height);
  const hPx = 310;
  const gy = 420;
  const top = gy - hPx;
  const wPx = Math.min(640, hPx * (Wmm / Hmm));
  const cx = 500;
  const left = cx - wPx / 2;
  const right = cx + wPx / 2;
  const W = wPx;
  const H = hPx;
  const belt = gy - H * 0.6;
  const bottomY = gy - H * 0.05;
  const isFront = view === "front";

  const cfg = isFront ? def.front : { beltRatio: def.front.beltRatio, roofRatio: def.front.roofRatio };
  const gbL = cx - (W * cfg.beltRatio) / 2;
  const gbR = cx + (W * cfg.beltRatio) / 2;
  const rtL = cx - (W * cfg.roofRatio) / 2;
  const rtR = cx + (W * cfg.roofRatio) / 2;
  const roofY = top + H * 0.035;

  const lowerPath = [
    `M ${left + W * 0.09} ${bottomY}`,
    `C ${left + W * 0.015} ${bottomY}, ${left} ${bottomY - H * 0.09}, ${left} ${belt + H * 0.2}`,
    `C ${left} ${belt + H * 0.05}, ${left + W * 0.022} ${belt}, ${left + W * 0.075} ${belt}`,
    `L ${right - W * 0.075} ${belt}`,
    `C ${right - W * 0.022} ${belt}, ${right} ${belt + H * 0.05}, ${right} ${belt + H * 0.2}`,
    `C ${right} ${bottomY - H * 0.09}, ${right - W * 0.015} ${bottomY}, ${right - W * 0.09} ${bottomY} Z`,
  ].join(" ");

  const greenPath = [
    `M ${gbL} ${belt}`,
    `L ${rtL + W * 0.018} ${roofY + H * 0.045}`,
    `Q ${rtL} ${roofY}, ${rtL + W * 0.06} ${roofY}`,
    `L ${rtR - W * 0.06} ${roofY}`,
    `Q ${rtR} ${roofY}, ${rtR - W * 0.018} ${roofY + H * 0.045}`,
    `L ${gbR} ${belt} Z`,
  ].join(" ");

  const tireW = W * 0.115;
  const tireH = H * 0.24;

  /* front elements */
  const lampY = belt + H * 0.13;
  const renderFront = () => {
    const items: React.ReactNode[] = [];
    const fx = [left + W * 0.17, right - W * 0.17];

    if (def.front.lights === "round") {
      fx.forEach((x, i) =>
        items.push(
          <g key={`lamp-${i}`}>
            <circle cx={x} cy={lampY} r={H * 0.072} fill="rgba(23,44,58,0.55)" stroke={IVORY} strokeWidth={2} />
            <circle cx={x} cy={lampY} r={H * 0.045} fill="none" stroke={IVORY} strokeOpacity={0.75} strokeWidth={1.3} />
            <line x1={x - H * 0.072} y1={lampY} x2={x + H * 0.072} y2={lampY} stroke={IVORY} strokeOpacity={0.35} strokeWidth={1} />
          </g>,
        ),
      );
    } else if (def.front.lights === "quad-round") {
      [left + W * 0.13, left + W * 0.27, right - W * 0.27, right - W * 0.13].forEach((x, i) =>
        items.push(
          <g key={`lamp-${i}`}>
            <circle cx={x} cy={lampY} r={H * 0.062} fill="rgba(23,44,58,0.55)" stroke={IVORY} strokeWidth={1.9} />
            <circle cx={x} cy={lampY} r={H * 0.038} fill="none" stroke={IVORY} strokeOpacity={0.75} strokeWidth={1.2} />
          </g>,
        ),
      );
    } else if (def.front.lights === "rect") {
      fx.forEach((x, i) =>
        items.push(
          <g key={`lamp-${i}`}>
            <rect x={x - W * 0.105} y={lampY - H * 0.04} width={W * 0.21} height={H * 0.08} rx={4} fill="rgba(23,44,58,0.55)" stroke={IVORY} strokeWidth={1.9} />
            <line x1={x - W * 0.06} y1={lampY} x2={x + W * 0.06} y2={lampY} stroke={IVORY} strokeOpacity={0.5} strokeWidth={1.2} />
            <circle cx={x - W * 0.04} cy={lampY} r={H * 0.022} fill="none" stroke={IVORY} strokeOpacity={0.8} strokeWidth={1.2} />
          </g>,
        ),
      );
    } else {
      // pop-up (closed) or slit lamps: seams on the fenders
      [left + W * 0.055, right - W * 0.3].forEach((x, i) =>
        items.push(
          <g key={`seam-${i}`}>
            <rect x={x} y={belt + H * 0.075} width={W * 0.245} height={H * 0.042} rx={3} fill="none" stroke={IVORY} strokeOpacity={0.82} strokeWidth={1.5} />
            <line x1={x + W * 0.02} y1={belt + H * 0.096} x2={x + W * 0.225} y2={belt + H * 0.096} stroke={IVORY} strokeOpacity={0.38} strokeWidth={1} />
          </g>,
        ),
      );
      fx.forEach((x, i) =>
        items.push(
          <circle key={`ind-${i}`} cx={x} cy={belt + H * 0.18} r={H * 0.032} fill="none" stroke={IVORY} strokeWidth={1.6} />,
        ),
      );
      if (def.front.lights === "slit") {
        [left + W * 0.09, right - W * 0.31].forEach((x, i) =>
          items.push(
            <path
              key={`slit-${i}`}
              d={`M ${x} ${belt + H * 0.165} L ${x + W * 0.22} ${belt + H * 0.15} L ${x + W * 0.22} ${belt + H * 0.172} L ${x + W * 0.01} ${belt + H * 0.19} Z`}
              fill="rgba(242,235,221,0.16)"
              stroke={IVORY}
              strokeWidth={1.6}
            />,
          ),
        );
      }
    }

    // grille
    if (def.front.grille === "wide") {
      items.push(
        <g key="grille">
          <rect x={cx - W * 0.2} y={belt + H * 0.13} width={W * 0.4} height={H * 0.2} rx={6} fill="rgba(23,44,58,0.5)" stroke={IVORY} strokeWidth={2} />
          {[0.36, 0.5, 0.64].map((t) => (
            <line key={t} x1={cx - W * 0.18} y1={belt + H * t} x2={cx + W * 0.18} y2={belt + H * t} stroke={IVORY} strokeOpacity={0.45} strokeWidth={1.1} />
          ))}
          {shape === "gullwing" && (
            <g transform={`translate(${cx} ${belt + H * 0.23})`} stroke={IVORY} strokeWidth={1.6}>
              <circle r={H * 0.034} fill="rgba(23,44,58,0.8)" />
              <line x1={0} y1={-H * 0.034} x2={0} y2={H * 0.034} strokeOpacity={0} />
              <path d={`M 0 ${-H * 0.034} L ${H * 0.012} ${H * 0.008} L ${-H * 0.008} ${H * 0.034} M 0 ${-H * 0.034} L ${-H * 0.012} ${H * 0.008} L ${H * 0.008} ${H * 0.034}`} fill="none" />
            </g>
          )}
        </g>,
      );
    } else if (def.front.grille === "narrow") {
      items.push(
        <g key="grille">
          <rect x={cx - W * 0.15} y={belt + H * 0.155} width={W * 0.3} height={H * 0.105} rx={5} fill="rgba(23,44,58,0.5)" stroke={IVORY} strokeWidth={1.8} />
          {[0.37, 0.415].map((t) => (
            <line key={t} x1={cx - W * 0.135} y1={belt + H * t} x2={cx + W * 0.135} y2={belt + H * t} stroke={IVORY} strokeOpacity={0.5} strokeWidth={1.1} />
          ))}
        </g>,
      );
    } else if (def.front.grille === "split") {
      [-1, 1].forEach((side) =>
        items.push(
          <g key={`kid-${side}`}>
            <rect
              x={cx + (side < 0 ? -W * 0.185 : W * 0.025)}
              y={belt + H * 0.14}
              width={W * 0.16}
              height={H * 0.13}
              rx={7}
              fill="rgba(23,44,58,0.5)"
              stroke={IVORY}
              strokeWidth={1.8}
            />
            {[0.47, 0.52].map((t) => (
              <line
                key={t}
                x1={cx + (side < 0 ? -W * 0.165 : W * 0.045)}
                y1={belt + H * t}
                x2={cx + (side < 0 ? -W * 0.045 : W * 0.165)}
                y2={belt + H * t}
                stroke={IVORY}
                strokeOpacity={0.45}
                strokeWidth={1}
              />
            ))}
          </g>,
        ),
      );
    } else {
      items.push(
        <g key="intake">
          <rect x={cx - W * 0.2} y={gy - H * 0.145} width={W * 0.4} height={H * 0.06} rx={4} fill="rgba(23,44,58,0.5)" stroke={IVORY} strokeOpacity={0.8} strokeWidth={1.6} />
          {[0.33, 0.67].map((t) => (
            <line key={t} x1={cx - W * 0.18 + W * 0.36 * t - W * 0.09} y1={gy - H * 0.115} x2={cx - W * 0.18 + W * 0.36 * t + W * 0.09} y2={gy - H * 0.115} stroke={IVORY} strokeOpacity={0.4} strokeWidth={1} />
          ))}
        </g>,
      );
    }
    return items;
  };

  /* rear elements */
  const renderRear = () => {
    const items: React.ReactNode[] = [];
    const rl = belt + H * 0.13;
    if (def.rear.lamps === "round2") {
      [left + W * 0.15, right - W * 0.15].forEach((x, i) => (
        <g key={i}>
          <circle cx={x} cy={rl} r={H * 0.074} fill="rgba(23,44,58,0.55)" stroke={IVORY} strokeWidth={1.9} />
          <circle cx={x} cy={rl} r={H * 0.044} fill="none" stroke={IVORY} strokeOpacity={0.75} strokeWidth={1.2} />
        </g>
      ));
    } else if (def.rear.lamps === "round4") {
      [left + W * 0.105, left + W * 0.235, right - W * 0.235, right - W * 0.105].forEach((x, i) => (
        <g key={i}>
          <circle cx={x} cy={rl} r={H * 0.06} fill="rgba(23,44,58,0.55)" stroke={IVORY} strokeWidth={1.9} />
          <circle cx={x} cy={rl} r={H * 0.035} fill="none" stroke={IVORY} strokeOpacity={0.75} strokeWidth={1.1} />
        </g>
      ));
    } else if (def.rear.lamps === "rect") {
      [left + W * 0.155, right - W * 0.155].forEach((x, i) => (
        <g key={i}>
          <rect x={x - W * 0.1} y={rl - H * 0.042} width={W * 0.2} height={H * 0.084} rx={4} fill="rgba(23,44,58,0.55)" stroke={IVORY} strokeWidth={1.9} />
          {[-0.05, 0, 0.05].map((dx) => (
            <line key={dx} x1={x + W * dx} y1={rl - H * 0.038} x2={x + W * dx} y2={rl + H * 0.038} stroke={IVORY} strokeOpacity={0.5} strokeWidth={1.1} />
          ))}
        </g>
      ));
    } else if (def.rear.lamps === "wide") {
      items.push(
        <g key="wide-lamps">
          <rect x={left + W * 0.1} y={rl - H * 0.045} width={W * 0.8} height={H * 0.09} rx={7} fill="rgba(23,44,58,0.55)" stroke={IVORY} strokeWidth={1.9} />
          {[0.3, 0.5, 0.7].map((t) => (
            <line key={t} x1={left + W * t} y1={rl - H * 0.04} x2={left + W * t} y2={rl + H * 0.04} stroke={IVORY} strokeOpacity={0.4} strokeWidth={1.1} />
          ))}
        </g>,
      );
    } else {
      // louver panel with lamps beneath
      items.push(
        <g key="louver">
          {[0.075, 0.105, 0.135, 0.165].map((t) => (
            <line key={t} x1={left + W * 0.14} y1={belt + H * t} x2={right - W * 0.14} y2={belt + H * t} stroke={IVORY} strokeOpacity={0.7} strokeWidth={1.5} />
          ))}
          {[left + W * 0.15, right - W * 0.15].map((x, i) => (
            <circle key={i} cx={x} cy={belt + H * 0.26} r={H * 0.05} fill="rgba(23,44,58,0.55)" stroke={IVORY} strokeWidth={1.8} />
          ))}
        </g>,
      );
    }

    // license plate recess
    items.push(
      <g key="plate">
        <rect x={cx - W * 0.095} y={gy - H * 0.33} width={W * 0.19} height={H * 0.095} rx={2} fill="none" stroke={IVORY} strokeOpacity={0.7} strokeWidth={1.4} />
        <line x1={cx - W * 0.06} y1={gy - H * 0.283} x2={cx + W * 0.06} y2={gy - H * 0.283} stroke={IVORY} strokeOpacity={0.4} strokeWidth={1.2} />
      </g>,
    );

    // exhaust tips
    const ey = gy - H * 0.085;
    const ex: number[] =
      def.rear.exhaust === 1 ? [cx - W * 0.15] : def.rear.exhaust === 2 ? [cx - W * 0.1, cx + W * 0.1] : [cx - W * 0.16, cx - W * 0.065, cx + W * 0.065, cx + W * 0.16];
    ex.forEach((x, i) => (
      <circle key={`ex-${i}`} cx={x} cy={ey} r={H * 0.026} fill={DEEP} stroke={IVORY} strokeWidth={1.6} />
    ));

    // wing
    if (def.rear.wing === "big") {
      items.push(
        <g key="wing">
          <line x1={cx - W * 0.22} y1={top + H * 0.26} x2={cx - W * 0.2} y2={belt + H * 0.02} stroke={IVORY} strokeOpacity={0.7} strokeWidth={1.6} />
          <line x1={cx + W * 0.22} y1={top + H * 0.26} x2={cx + W * 0.2} y2={belt + H * 0.02} stroke={IVORY} strokeOpacity={0.7} strokeWidth={1.6} />
          <rect x={left + W * 0.045} y={top + H * 0.21} width={W * 0.91} height={H * 0.05} rx={6} fill="rgba(242,235,221,0.1)" stroke={IVORY} strokeWidth={1.9} />
        </g>,
      );
    } else if (def.rear.wing === "lip") {
      items.push(
        <rect key="lip" x={cx - W * 0.3} y={belt - H * 0.03} width={W * 0.6} height={H * 0.04} rx={5} fill="rgba(242,235,221,0.1)" stroke={IVORY} strokeWidth={1.6} />
      );
    }
    return items;
  };

  return (
    <g>
      {/* ground */}
      <line x1={left - 46} y1={gy} x2={right + 46} y2={gy} stroke={IVORY} strokeOpacity={0.25} strokeWidth={1} strokeDasharray="6 5" />

      {/* tires (behind body) */}
      <rect x={left + W * 0.015} y={gy - tireH} width={tireW} height={tireH} rx={5} fill={DEEP} stroke={IVORY} strokeOpacity={0.75} strokeWidth={1.7} />
      <rect x={right - W * 0.015 - tireW} y={gy - tireH} width={tireW} height={tireH} rx={5} fill={DEEP} stroke={IVORY} strokeOpacity={0.75} strokeWidth={1.7} />

      {/* greenhouse */}
      <path d={greenPath} fill="rgba(242,235,221,0.055)" stroke={IVORY} strokeWidth={1.9} strokeLinejoin="round" />
      <line x1={rtL + W * 0.03} y1={roofY + H * 0.06} x2={rtR - W * 0.03} y2={roofY + H * 0.06} stroke={IVORY} strokeOpacity={0.35} strokeWidth={1.1} />
      <line x1={gbL + W * 0.03} y1={belt - H * 0.06} x2={gbR - W * 0.03} y2={belt - H * 0.06} stroke={IVORY} strokeOpacity={0.35} strokeWidth={1.1} />
      {isFront ? (
        <>
          <line x1={rtL + W * 0.06} y1={roofY + H * 0.1} x2={gbL + W * 0.05} y2={belt - H * 0.02} stroke={IVORY} strokeOpacity={0.25} strokeWidth={1} />
          <line x1={gbL + W * 0.1} y1={belt - H * 0.035} x2={gbL + W * 0.34} y2={belt - H * 0.1} stroke={IVORY} strokeOpacity={0.28} strokeWidth={1} />
        </>
      ) : (
        <>
          <line x1={rtL + W * 0.06} y1={roofY + H * 0.1} x2={gbR - W * 0.06} y2={roofY + H * 0.1} stroke={IVORY} strokeOpacity={0.28} strokeWidth={1} />
          <line x1={cx - W * 0.1} y1={roofY + H * 0.08} x2={cx - W * 0.12} y2={belt - H * 0.03} stroke={IVORY} strokeOpacity={0.22} strokeWidth={1} />
          <line x1={cx + W * 0.1} y1={roofY + H * 0.08} x2={cx + W * 0.12} y2={belt - H * 0.03} stroke={IVORY} strokeOpacity={0.22} strokeWidth={1} />
        </>
      )}

      {/* body */}
      <path d={lowerPath} fill="rgba(242,235,221,0.06)" stroke={IVORY} strokeWidth={1.9} strokeLinejoin="round" />
      <line x1={left + W * 0.04} y1={gy - H * 0.33} x2={right - W * 0.04} y2={gy - H * 0.33} stroke={IVORY} strokeOpacity={0.3} strokeWidth={1.1} />
      {/* bumper */}
      <path
        d={`M ${left + W * 0.05} ${gy - H * 0.12} Q ${left + W * 0.03} ${gy - H * 0.12} ${left + W * 0.03} ${gy - H * 0.16} M ${left + W * 0.05} ${gy - H * 0.12} L ${right - W * 0.05} ${gy - H * 0.12} M ${right - W * 0.05} ${gy - H * 0.12} Q ${right - W * 0.03} ${gy - H * 0.12} ${right - W * 0.03} ${gy - H * 0.16}`}
        fill="none"
        stroke={IVORY}
        strokeOpacity={0.6}
        strokeWidth={1.5}
      />

      {isFront ? renderFront() : renderRear()}

      {/* crosshair */}
      <CenterMark x={cx} y={gy} />
      <line x1={cx} y1={top - 16} x2={cx} y2={gy + 14} stroke={IVORY} strokeOpacity={0.18} strokeWidth={1} strokeDasharray="5 6" />

      {/* labels */}
      <text className="font-mono" x={86} y={62} fontSize={12} fill={IVORY} fillOpacity={0.55} letterSpacing="0.22em">
        {isFront ? "FRONT ELEVATION — TAMPAK DEPAN" : "REAR ELEVATION — TAMPAK BELAKANG"}
      </text>
      <text className="font-mono" x={914} y={62} textAnchor="end" fontSize={12} fill={SAND} fillOpacity={0.85} letterSpacing="0.18em">
        {isFront ? "PLATE 02 / 04" : "PLATE 03 / 04"}
      </text>
      <text className="font-mono" x={left} y={gy + 28} fontSize={11} fill={IVORY} fillOpacity={0.45} letterSpacing="0.2em">
        {isFront ? "KIRI" : "KANAN"}
      </text>
      <text className="font-mono" x={right} y={gy + 28} textAnchor="end" fontSize={11} fill={IVORY} fillOpacity={0.45} letterSpacing="0.2em">
        {isFront ? "KANAN" : "KIRI"}
      </text>

      <HDim x1={left} x2={right} y={512} label={dims.width} extFrom={gy + 10} />
      <VDim y1={top} y2={gy} x={right + 40} label={dims.height} extFromX={right + 8} />
    </g>
  );
}

/* ---------------------------------- top view ---------------------------------- */

function TopPlate({ shape, dims }: { shape: BlueprintShape; dims: PlateDims }) {
  const def = shapes[shape];
  const L = toMm(dims.length);
  const Wmm = toMm(dims.width);
  const Lp = 700;
  const ox = 150;
  const x1 = ox + Lp;
  const yc = 262;
  const wBody = Lp * (Wmm / L);
  const hw = wBody / 2;
  const frontAx = ox + (SIDE_FRONT_AXLE / 1000) * Lp;
  const rearAx = ox + (def.rAx / 1000) * Lp;

  const body = [
    `M ${ox} ${yc}`,
    `C ${ox} ${yc - hw * 0.55}, ${ox + Lp * 0.02} ${yc - hw * 0.82}, ${ox + Lp * 0.07} ${yc - hw * 0.88}`,
    `C ${ox + Lp * 0.18} ${yc - hw * 0.98}, ${ox + Lp * 0.34} ${yc - hw}, ${ox + Lp * 0.52} ${yc - hw * 0.97}`,
    `C ${ox + Lp * 0.72} ${yc - hw * 0.93}, ${ox + Lp * 0.9} ${yc - hw * 0.86}, ${ox + Lp * 0.96} ${yc - hw * 0.72}`,
    `C ${ox + Lp * 0.99} ${yc - hw * 0.48}, ${x1} ${yc - hw * 0.2}, ${x1} ${yc}`,
    `C ${x1} ${yc + hw * 0.2}, ${ox + Lp * 0.99} ${yc + hw * 0.48}, ${ox + Lp * 0.96} ${yc + hw * 0.72}`,
    `C ${ox + Lp * 0.9} ${yc + hw * 0.86}, ${ox + Lp * 0.72} ${yc + hw * 0.93}, ${ox + Lp * 0.52} ${yc + hw * 0.97}`,
    `C ${ox + Lp * 0.34} ${yc + hw}, ${ox + Lp * 0.18} ${yc + hw * 0.98}, ${ox + Lp * 0.07} ${yc + hw * 0.88}`,
    `C ${ox + Lp * 0.02} ${yc + hw * 0.82}, ${ox} ${yc + hw * 0.55}, ${ox} ${yc} Z`,
  ].join(" ");

  const rr = def.front.roofRatio;
  const glassFill = "rgba(23,44,58,0.6)";
  const topWing = def.rear.wing;

  return (
    <g>
      {/* centerline */}
      <line x1={ox - 28} y1={yc} x2={x1 + 28} y2={yc} stroke={IVORY} strokeOpacity={0.22} strokeWidth={1} strokeDasharray="8 5" />

      {/* tires */}
      {[
        { x: frontAx, y: yc - hw * 0.93 },
        { x: frontAx, y: yc + hw * 0.93 },
        { x: rearAx, y: yc - hw * 0.93 },
        { x: rearAx, y: yc + hw * 0.93 },
      ].map((t, i) => (
        <rect
          key={i}
          x={t.x - Lp * 0.065}
          y={t.y - hw * 0.075}
          width={Lp * 0.13}
          height={hw * 0.15}
          rx={5}
          fill={DEEP}
          stroke={IVORY}
          strokeOpacity={0.75}
          strokeWidth={1.6}
        />
      ))}

      {/* body */}
      <path d={body} fill="rgba(242,235,221,0.06)" stroke={IVORY} strokeWidth={1.9} strokeLinejoin="round" />

      {/* mirrors */}
      {[-1, 1].map((s) => (
        <rect
          key={s}
          x={ox + Lp * 0.365}
          y={yc + s * (hw * 0.42 + hw * 0.03) - hw * 0.035}
          width={Lp * 0.024}
          height={hw * 0.07}
          rx={3}
          fill="rgba(23,44,58,0.75)"
          stroke={IVORY}
          strokeWidth={1.4}
        />
      ))}

      {/* rear wing */}
      {topWing === "big" ? (
        <g>
          <rect x={ox + Lp * 0.885} y={yc - hw * 0.82} width={Lp * 0.062} height={hw * 1.64} rx={4} fill="rgba(242,235,221,0.1)" stroke={IVORY} strokeWidth={1.8} />
          <line x1={ox + Lp * 0.916} y1={yc - hw * 0.8} x2={ox + Lp * 0.916} y2={yc + hw * 0.8} stroke={IVORY} strokeOpacity={0.35} strokeWidth={1} />
        </g>
      ) : topWing === "lip" ? (
        <rect x={ox + Lp * 0.895} y={yc - hw * 0.68} width={Lp * 0.02} height={hw * 1.36} rx={4} fill="none" stroke={IVORY} strokeOpacity={0.8} strokeWidth={1.5} />
      ) : null}

      {/* glasshouse */}
      <path
        d={`M ${ox + Lp * 0.315} ${yc - hw * 0.37} L ${ox + Lp * 0.39} ${yc - hw * 0.31} L ${ox + Lp * 0.39} ${yc + hw * 0.31} L ${ox + Lp * 0.315} ${yc + hw * 0.37} Z`}
        fill={glassFill}
        stroke={IVORY}
        strokeWidth={1.7}
      />
      <rect x={ox + Lp * 0.39} y={yc - hw * (0.31 + rr * 0.02)} width={Lp * 0.24} height={hw * (0.62 + rr * 0.04)} rx={hw * 0.09} fill="rgba(242,235,221,0.05)" stroke={IVORY} strokeWidth={1.7} />
      <path
        d={`M ${ox + Lp * 0.63} ${yc - hw * 0.31} L ${ox + Lp * 0.75} ${yc - hw * 0.37} L ${ox + Lp * 0.75} ${yc + hw * 0.37} L ${ox + Lp * 0.63} ${yc + hw * 0.31} Z`}
        fill={glassFill}
        stroke={IVORY}
        strokeWidth={1.7}
      />
      {/* side glass */}
      <line x1={ox + Lp * 0.405} y1={yc - hw * 0.4} x2={ox + Lp * 0.615} y2={yc - hw * 0.4} stroke={IVORY} strokeOpacity={0.35} strokeWidth={1.1} />
      <line x1={ox + Lp * 0.405} y1={yc + hw * 0.4} x2={ox + Lp * 0.615} y2={yc + hw * 0.4} stroke={IVORY} strokeOpacity={0.35} strokeWidth={1.1} />
      {/* hood / deck creases */}
      <path d={`M ${ox + Lp * 0.08} ${yc - hw * 0.4} C ${ox + Lp * 0.16} ${yc - hw * 0.52}, ${ox + Lp * 0.24} ${yc - hw * 0.52}, ${ox + Lp * 0.3} ${yc - hw * 0.44}`} fill="none" stroke={IVORY} strokeOpacity={0.35} strokeWidth={1.1} />
      <path d={`M ${ox + Lp * 0.08} ${yc + hw * 0.4} C ${ox + Lp * 0.16} ${yc + hw * 0.52}, ${ox + Lp * 0.24} ${yc + hw * 0.52}, ${ox + Lp * 0.3} ${yc + hw * 0.44}`} fill="none" stroke={IVORY} strokeOpacity={0.35} strokeWidth={1.1} />
      <path d={`M ${ox + Lp * 0.79} ${yc - hw * 0.46} C ${ox + Lp * 0.86} ${yc - hw * 0.56}, ${ox + Lp * 0.92} ${yc - hw * 0.52}, ${ox + Lp * 0.95} ${yc - hw * 0.42}`} fill="none" stroke={IVORY} strokeOpacity={0.35} strokeWidth={1.1} />
      <path d={`M ${ox + Lp * 0.79} ${yc + hw * 0.46} C ${ox + Lp * 0.86} ${yc + hw * 0.56}, ${ox + Lp * 0.92} ${yc + hw * 0.52}, ${ox + Lp * 0.95} ${yc + hw * 0.42}`} fill="none" stroke={IVORY} strokeOpacity={0.35} strokeWidth={1.1} />

      {/* wheelbase reference markers */}
      <CenterMark x={frontAx} y={yc} />
      <CenterMark x={rearAx} y={yc} />

      {/* annotations */}
      <text className="font-mono" x={ox} y={yc - hw - 20} fontSize={11} fill={IVORY} fillOpacity={0.45} letterSpacing="0.22em">
        FRONT →
      </text>
      <text className="font-mono" x={x1} y={yc - hw - 20} textAnchor="end" fontSize={11} fill={IVORY} fillOpacity={0.45} letterSpacing="0.22em">
        REAR
      </text>
      <text className="font-mono" x={ox} y={62} fontSize={12} fill={IVORY} fillOpacity={0.55} letterSpacing="0.22em">
        PLAN VIEW — TAMPAK ATAS
      </text>
      <text className="font-mono" x={ox + Lp} y={62} textAnchor="end" fontSize={12} fill={SAND} fillOpacity={0.85} letterSpacing="0.18em">
        PLATE 04 / 04
      </text>

      <HDim x1={frontAx} x2={rearAx} y={476} label={dims.wheelbase} extFrom={yc + hw * 0.4} />
      <HDim x1={ox} x2={x1} y={518} label={dims.length} extFrom={yc + hw * 0.5} />
      <VDim y1={yc - hw} y2={yc + hw} x={ox - 44} label={dims.width} extFromX={ox + Lp * 0.52} rotated />
    </g>
  );
}

/* --------------------------------- entry point --------------------------------- */

export function BlueprintPlate({
  view,
  shape,
  dims,
}: {
  view: BlueprintView;
  shape: BlueprintShape;
  dims: PlateDims;
}) {
  return (
    <svg
      viewBox="0 0 1000 560"
      role="img"
      aria-label={`Ilustrasi arsip teknis — ${view} elevation`}
      className="mx-auto block h-auto w-full min-w-[680px] max-w-[1120px] select-none"
      preserveAspectRatio="xMidYMid meet"
    >
      {view === "side" && <SidePlate shape={shape} dims={dims} />}
      {view === "front" && <EndPlate view="front" shape={shape} dims={dims} />}
      {view === "rear" && <EndPlate view="rear" shape={shape} dims={dims} />}
      {view === "top" && <TopPlate shape={shape} dims={dims} />}
    </svg>
  );
}
