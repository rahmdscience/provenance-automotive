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

function Wheel({ x, y, driven }: { x: number; y: number; driven: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width="18" height="36" rx="3" fill={driven ? PLATE.red : PLATE.ivory} stroke={PLATE.ink} strokeWidth="2" />
      <line x1={x + 5} y1={y + 6} x2={x + 5} y2={y + 30} stroke={driven ? PLATE.ivory : PLATE.muted} strokeWidth="1" opacity="0.8" />
      <line x1={x + 13} y1={y + 6} x2={x + 13} y2={y + 30} stroke={driven ? PLATE.ivory : PLATE.muted} strokeWidth="1" opacity="0.8" />
    </g>
  );
}

function TopDownCar({ spec }: { spec: LayoutSpec }) {
  const { x, kind } = spec;
  const bodyX = x + 27;
  const bodyY = 114;
  const bodyW = 118;
  const bodyH = 194;
  const cx = x + 86;
  const wheelLeft = x + 9;
  const wheelRight = x + 145;
  const frontY = 140;
  const rearY = 254;
  const frontAxleY = frontY + 18;
  const rearAxleY = rearY + 18;
  const drivenAll = kind === "awd" || kind === "4wd";

  return (
    <g>
      <rect x={x} y="58" width="172" height="358" fill="rgba(242,235,221,0.5)" stroke={PLATE.rule} />
      <text x={x + 14} y="84" fontFamily={PLATE_FONT.display} fontSize="24" fontWeight="700" letterSpacing="0.8" fill={PLATE.ink}>
        {spec.title}
      </text>
      <text x={x + 14} y="99" fontFamily={PLATE_FONT.mono} fontSize="8.2" letterSpacing="0.8" fill={PLATE.muted}>
        {spec.subtitle.toUpperCase()}
      </text>

      {/* body */}
      <rect x={bodyX} y={bodyY} width={bodyW} height={bodyH} fill="rgba(36,60,74,0.07)" stroke={PLATE.ink} strokeWidth="2.5" />
      <rect x={bodyX + 14} y={bodyY + 62} width={bodyW - 28} height={80} fill="none" stroke={PLATE.ink} strokeWidth="1.2" opacity="0.55" />

      {/* drive paths drawn under the engine block */}
      {(kind === "fwd" || drivenAll) && (
        <line x1={bodyX} y1={frontAxleY} x2={bodyX + bodyW} y2={frontAxleY} stroke={PLATE.red} strokeWidth="4" />
      )}
      {kind === "rwd" && (
        <>
          <line x1={cx} y1={bodyY + 46} x2={cx} y2={rearAxleY} stroke={PLATE.red} strokeWidth="4" />
          <line x1={bodyX} y1={rearAxleY} x2={bodyX + bodyW} y2={rearAxleY} stroke={PLATE.red} strokeWidth="4" />
          <circle cx={cx} cy={rearAxleY} r="8" fill={PLATE.paper} stroke={PLATE.red} strokeWidth="2.5" />
          <circle cx={cx} cy={rearAxleY} r="3" fill={PLATE.red} />
        </>
      )}
      {kind === "awd" && (
        <>
          <line x1={cx} y1={bodyY + 46} x2={cx} y2={rearAxleY} stroke={PLATE.red} strokeWidth="4" />
          <line x1={bodyX} y1={rearAxleY} x2={bodyX + bodyW} y2={rearAxleY} stroke={PLATE.red} strokeWidth="4" />
          <circle cx={cx} cy={bodyY + 104} r="11" fill={PLATE.paper} stroke={PLATE.red} strokeWidth="2.5" />
          <circle cx={cx} cy={bodyY + 104} r="3.5" fill={PLATE.red} />
        </>
      )}
      {kind === "4wd" && (
        <>
          <line x1={cx} y1={bodyY + 46} x2={cx} y2={bodyY + 82} stroke={PLATE.red} strokeWidth="4" />
          <line x1={cx} y1={bodyY + 112} x2={cx} y2={rearAxleY} stroke={PLATE.red} strokeWidth="4" />
          <line x1={bodyX} y1={rearAxleY} x2={bodyX + bodyW} y2={rearAxleY} stroke={PLATE.red} strokeWidth="4" />
          <rect x={cx - 25} y={bodyY + 82} width="50" height="30" fill={PLATE.paper} stroke={PLATE.red} strokeWidth="2.5" />
          <text x={cx} y={bodyY + 96} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="6.8" fontWeight="600" fill={PLATE.red}>
            TRANSFER
          </text>
          <text x={cx} y={bodyY + 106} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="6.8" fontWeight="600" fill={PLATE.red}>
            CASE
          </text>
        </>
      )}

      {/* wheels */}
      <Wheel x={wheelLeft} y={frontY} driven={drivenAll || kind === "fwd"} />
      <Wheel x={wheelRight} y={frontY} driven={drivenAll || kind === "fwd"} />
      <Wheel x={wheelLeft} y={rearY} driven={drivenAll || kind === "rwd"} />
      <Wheel x={wheelRight} y={rearY} driven={drivenAll || kind === "rwd"} />

      {/* engine */}
      <rect x={cx - 32} y={bodyY + 14} width="64" height="32" fill={PLATE.navy} stroke={PLATE.navyDeep} strokeWidth="1.5" />
      <text x={cx} y={bodyY + 34} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="8.2" fontWeight="600" letterSpacing="0.7" fill={PLATE.ivory}>
        MESIN
      </text>

      {/* labels inside the cabin area */}
      {kind === "rwd" && (
        <>
          <text x={cx + 10} y={bodyY + 102} fontFamily={PLATE_FONT.mono} fontSize="7" letterSpacing="0.4" fill={PLATE.red}>
            POROS
          </text>
          <text x={cx + 10} y={bodyY + 112} fontFamily={PLATE_FONT.mono} fontSize="7" letterSpacing="0.4" fill={PLATE.red}>
            PENGGERAK
          </text>
        </>
      )}
      {kind === "awd" && (
        <>
          <text x={cx + 16} y={bodyY + 100} fontFamily={PLATE_FONT.mono} fontSize="7" letterSpacing="0.4" fill={PLATE.red}>
            KOPLING
          </text>
          <text x={cx + 16} y={bodyY + 110} fontFamily={PLATE_FONT.mono} fontSize="7" letterSpacing="0.4" fill={PLATE.red}>
            PUSAT
          </text>
        </>
      )}
      {kind === "4wd" && (
        <text x={cx + 31} y={bodyY + 101} fontFamily={PLATE_FONT.mono} fontSize="7" fontWeight="600" letterSpacing="0.4" fill={PLATE.red}>
          4H / 4L
        </text>
      )}

      {/* details */}
      {spec.detail.map((d, i) => (
        <text key={d} x={x + 12} y={342 + i * 13} fontFamily={PLATE_FONT.sans} fontSize="8.6" fill={PLATE.ink}>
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
        <line x1="30" y1="426" x2="770" y2="426" stroke={PLATE.rule} strokeWidth="1" />
        <text x="30" y="442" fontFamily={PLATE_FONT.mono} fontSize="8" letterSpacing="0.5" fill={PLATE.muted}>
          CATATAN: “4WD” DAN “AWD” SERING DIPAKAI BERGANTIAN OLEH PRODUSEN; YANG PENTING ADALAH CARA KOPLING &amp; KETERSEDIAAN MODE REDUKSI.
        </text>
      </PlateSurface>
    </svg>
  );
}
