import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  svgA11yProps,
} from "./svg-primitives";

type LayoutKind = "fwd" | "rwd" | "awd" | "4wd";

interface LayoutSpec {
  x: number;
  kind: LayoutKind;
  title: string;
  subtitle: string;
  detail: string[];
}

const LAYOUTS: LayoutSpec[] = [
  {
    x: 26,
    kind: "fwd",
    title: "FWD",
    subtitle: "Front-Wheel Drive",
    detail: ["Mesin depan melintang", "Roda depan menarik", "Tanpa poros ke belakang"],
  },
  {
    x: 218,
    kind: "rwd",
    title: "RWD",
    subtitle: "Rear-Wheel Drive",
    detail: ["Mesin depan memanjang", "Roda belakang mendorong", "Poros penggerak ke belakang"],
  },
  {
    x: 410,
    kind: "awd",
    title: "AWD",
    subtitle: "All-Wheel Drive",
    detail: ["Tenaga ke empat roda", "Kopling pusat variabel", "Bisa penuh waktu / on-demand"],
  },
  {
    x: 602,
    kind: "4wd",
    title: "4WD",
    subtitle: "Four-Wheel Drive",
    detail: ["Transfer case", "Mode reduksi rendah", "Sering part-time, untuk off-road"],
  },
];

function Wheel({ x, y, driven, label }: { x: number; y: number; driven: boolean; label?: string }) {
  return (
    <g>
      <rect x={x} y={y} width="20" height="48" fill={driven ? PLATE.red : PLATE.ivory} stroke={PLATE.ink} strokeWidth="2" />
      <line x1={x + 5} y1={y + 6} x2={x + 5} y2={y + 42} stroke={driven ? PLATE.ivory : PLATE.muted} strokeWidth="1" opacity="0.8" />
      <line x1={x + 15} y1={y + 6} x2={x + 15} y2={y + 42} stroke={driven ? PLATE.ivory : PLATE.muted} strokeWidth="1" opacity="0.8" />
      {label && (
        <text x={x + (label === "DEPAN" ? 10 : 10)} y={y - 7} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="7.5" letterSpacing="0.6" fill={PLATE.muted}>
          {label}
        </text>
      )}
    </g>
  );
}

function TopDownCar({ spec }: { spec: LayoutSpec }) {
  const { x, kind } = spec;
  const bodyX = x + 24;
  const bodyY = 122;
  const bodyW = 132;
  const bodyH = 264;
  const cx = bodyX + bodyW / 2;
  const wheelXLeft = x + 4;
  const wheelXRight = bodyX + bodyW - 2;
  const frontY = bodyY + 40;
  const rearY = bodyY + bodyH - 72;
  const drivenAll = kind === "awd" || kind === "4wd";

  return (
    <g>
      <rect x={x} y="66" width="172" height="346" fill="rgba(242,235,221,0.5)" stroke={PLATE.rule} />
      <text x={x + 14} y="94" fontFamily={PLATE_FONT.display} fontSize="26" fontWeight="700" letterSpacing="0.8" fill={PLATE.ink}>
        {spec.title}
      </text>
      <text x={x + 14} y="110" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="0.9" fill={PLATE.muted}>
        {spec.subtitle.toUpperCase()}
      </text>

      {/* body */}
      <rect x={bodyX} y={bodyY} width={bodyW} height={bodyH} fill="rgba(36,60,74,0.07)" stroke={PLATE.ink} strokeWidth="2.5" />
      <path d={`M${bodyX + 16} ${bodyY + 74} H${bodyX + bodyW - 16} V${bodyY + 174} H${bodyX + 16} Z`} fill="none" stroke={PLATE.ink} strokeWidth="1.2" opacity="0.55" />
      <text x={cx} y={bodyY + 128} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="1" fill={PLATE.muted}>
        KABIN
      </text>

      {/* wheels */}
      <Wheel x={wheelXLeft} y={frontY} driven={drivenAll || kind === "fwd"} label="DEPAN" />
      <Wheel x={wheelXRight} y={frontY} driven={drivenAll || kind === "fwd"} />
      <Wheel x={wheelXLeft} y={rearY} driven={drivenAll || kind === "rwd"} />
      <Wheel x={wheelXRight} y={rearY} driven={drivenAll || kind === "rwd"} />

      {/* engine */}
      <rect x={cx - 34} y={bodyY + 22} width="68" height="40" fill={PLATE.navy} stroke={PLATE.navyDeep} strokeWidth="1.5" />
      <text x={cx} y={bodyY + 46} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.5" fontWeight="600" letterSpacing="0.8" fill={PLATE.ivory}>
        MESIN
      </text>

      {/* front axle */}
      {(kind === "fwd" || drivenAll) && (
        <>
          <line x1={wheelXLeft + 20} y1={frontY + 24} x2={wheelXRight} y2={frontY + 24} stroke={PLATE.red} strokeWidth="4" />
          <line x1={cx} y1={bodyY + 62} x2={cx} y2={frontY + 24} stroke={PLATE.red} strokeWidth="3" />
        </>
      )}

      {/* RWD driveshaft + rear axle */}
      {kind === "rwd" && (
        <>
          <line x1={cx} y1={bodyY + 62} x2={cx} y2={rearY + 24} stroke={PLATE.red} strokeWidth="4" />
          <line x1={wheelXLeft + 20} y1={rearY + 24} x2={wheelXRight} y2={rearY + 24} stroke={PLATE.red} strokeWidth="4" />
          <circle cx={cx} cy={rearY + 24} r="9" fill={PLATE.paper} stroke={PLATE.red} strokeWidth="2.5" />
          <circle cx={cx} cy={rearY + 24} r="3" fill={PLATE.red} />
          <text x={cx + 14} y={bodyY + 130} fontFamily={PLATE_FONT.mono} fontSize="7.5" fill={PLATE.red}>
            POROS
          </text>
          <text x={cx + 14} y={bodyY + 141} fontFamily={PLATE_FONT.mono} fontSize="7.5" fill={PLATE.red}>
            PENGGERAK
          </text>
        </>
      )}

      {/* AWD center coupling */}
      {kind === "awd" && (
        <>
          <line x1={cx} y1={bodyY + 62} x2={cx} y2={rearY + 24} stroke={PLATE.red} strokeWidth="4" />
          <line x1={wheelXLeft + 20} y1={rearY + 24} x2={wheelXRight} y2={rearY + 24} stroke={PLATE.red} strokeWidth="4" />
          <circle cx={cx} cy={bodyY + 128} r="13" fill={PLATE.paper} stroke={PLATE.red} strokeWidth="2.5" />
          <circle cx={cx} cy={bodyY + 128} r="4" fill={PLATE.red} />
          <text x={cx + 20} y={bodyY + 125} fontFamily={PLATE_FONT.mono} fontSize="7.5" fill={PLATE.red}>
            KOPLING
          </text>
          <text x={cx + 20} y={bodyY + 136} fontFamily={PLATE_FONT.mono} fontSize="7.5" fill={PLATE.red}>
            PUSAT
          </text>
        </>
      )}

      {/* 4WD transfer case */}
      {kind === "4wd" && (
        <>
          <rect x={cx - 22} y={bodyY + 112} width="44" height="34" fill={PLATE.paper} stroke={PLATE.red} strokeWidth="2.5" />
          <text x={cx} y={bodyY + 127} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="7.2" fontWeight="600" fill={PLATE.red}>
            TRANSFER
          </text>
          <text x={cx} y={bodyY + 137} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="7.2" fontWeight="600" fill={PLATE.red}>
            CASE
          </text>
          <line x1={cx} y1={bodyY + 62} x2={cx} y2={bodyY + 112} stroke={PLATE.red} strokeWidth="4" />
          <line x1={cx} y1={bodyY + 146} x2={cx} y2={rearY + 24} stroke={PLATE.red} strokeWidth="4" />
          <line x1={wheelXLeft + 20} y1={rearY + 24} x2={wheelXRight} y2={rearY + 24} stroke={PLATE.red} strokeWidth="4" />
          <text x={cx + 28} y={bodyY + 132} fontFamily={PLATE_FONT.mono} fontSize="7.5" fontWeight="600" fill={PLATE.red}>
            4H / 4L
          </text>
        </>
      )}

      {/* details */}
      {spec.detail.map((d, i) => (
        <text key={d} x={x + 12} y={386 + i * 11} fontFamily={PLATE_FONT.sans} fontSize="8.6" fill={PLATE.ink}>
          · {d}
        </text>
      ))}
    </g>
  );
}

export function DrivetrainDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <PlateSurface id={id}>
        <PlateKicker>TAMPAK ATAS · RODA MERAH = MENERIMA TENAGA MESIN</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          SKEMATIS · POSISI MESIN DAPAT BERBEDA
        </text>
        {LAYOUTS.map((spec) => (
          <TopDownCar key={spec.kind} spec={spec} />
        ))}
        <text x="30" y="438" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="1" fill={PLATE.muted}>
          CATATAN: “4WD” DAN “AWD” SERING DIPAKAI BERGANTIAN OLEH PRODUSEN; YANG PENTING ADALAH CARA KOPLING &amp; KETERSEDIAAN MODE REDUKSI.
        </text>
      </PlateSurface>
    </svg>
  );
}
