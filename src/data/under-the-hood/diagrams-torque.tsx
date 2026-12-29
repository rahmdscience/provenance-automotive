import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  smoothPath,
  svgA11yProps,
} from "./svg-primitives";

const X0 = 86;
const X1 = 704;
const Y_TOP = 82;
const Y_BOT = 332;
const RPM_MIN = 800;
const RPM_MAX = 7200;
const TQ_MAX = 300;
const KW_MAX = 240;

function xOf(rpm: number) {
  return X0 + ((rpm - RPM_MIN) / (RPM_MAX - RPM_MIN)) * (X1 - X0);
}
function yOf(value: number, max: number) {
  return Y_BOT - (value / max) * (Y_BOT - Y_TOP);
}

/** Illustrative curve only — never presented as data for a specific engine. */
function torqueAt(rpm: number) {
  const rise = 210 * Math.exp(-Math.pow((rpm - 3600) / 1450, 2));
  const high = 30 * Math.exp(-Math.pow((rpm - 6100) / 2200, 2));
  return Math.max(25, rise + high);
}
function powerKwAt(rpm: number) {
  return (torqueAt(rpm) * 2 * Math.PI * rpm) / 60 / 1000;
}

const SAMPLES = Array.from({ length: 49 }, (_, i) => Math.round(RPM_MIN + (i * (RPM_MAX - RPM_MIN)) / 48));
const torquePath = smoothPath(SAMPLES.map((rpm) => [xOf(rpm), yOf(torqueAt(rpm), TQ_MAX)]));
const powerPath = smoothPath(SAMPLES.map((rpm) => [xOf(rpm), yOf(powerKwAt(rpm), KW_MAX)]));

const peakTorqueRpm = SAMPLES.reduce((best, rpm) => (torqueAt(rpm) > torqueAt(best) ? rpm : best), SAMPLES[0]);
const peakPowerRpm = SAMPLES.reduce((best, rpm) => (powerKwAt(rpm) > powerKwAt(best) ? rpm : best), SAMPLES[0]);
const peakTorque = { x: xOf(peakTorqueRpm), y: yOf(torqueAt(peakTorqueRpm), TQ_MAX) };
const peakPower = { x: xOf(peakPowerRpm), y: yOf(powerKwAt(peakPowerRpm), KW_MAX) };

const rpmTicks = [1000, 2000, 3000, 4000, 5000, 6000, 7000];
const torqueTicks = [0, 75, 150, 225, 300];
const powerTicks = [0, 60, 120, 180, 240];

export function TorquePowerDiagram({ id, alt }: { id: DiagramId; alt: string }) {
  return (
    <svg {...svgA11yProps(id, alt)}>
      <PlateDefs id={id} />
      <PlateSurface id={id}>
        <PlateKicker>KURVA KONSEPTUAL · TORSI vs TENAGA PADA SUMBU RPM YANG SAMA</PlateKicker>
        <text x="770" y="40" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9" letterSpacing="1.2" fill={PLATE.muted}>
          ILUSTRASI — BUKAN DATA MESIN
        </text>

        {/* plot background */}
        <rect x={X0} y={Y_TOP} width={X1 - X0} height={Y_BOT - Y_TOP} fill="rgba(242,235,221,0.55)" stroke={PLATE.rule} />

        {/* horizontal grid */}
        {torqueTicks.map((tick, i) => {
          const y = yOf(tick, TQ_MAX);
          return (
            <g key={tick}>
              <line x1={X0} y1={y} x2={X1} y2={y} stroke={i === 0 ? PLATE.rule : PLATE.ruleSoft} strokeWidth={i === 0 ? 1.4 : 1} />
              <text x={X0 - 12} y={y + 3.5} textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9.5" fill={PLATE.navy}>
                {tick}
              </text>
              <text x={X1 + 10} y={y + 3.5} fontFamily={PLATE_FONT.mono} fontSize="9.5" fill={PLATE.red}>
                {powerTicks[i]}
              </text>
            </g>
          );
        })}

        {/* vertical grid + x labels */}
        {rpmTicks.map((rpm) => {
          const x = xOf(rpm);
          return (
            <g key={rpm}>
              <line x1={x} y1={Y_TOP} x2={x} y2={Y_BOT} stroke={PLATE.ruleSoft} strokeWidth="1" />
              <line x1={x} y1={Y_BOT} x2={x} y2={Y_BOT + 5} stroke={PLATE.ink} strokeWidth="1.2" />
              <text x={x} y={Y_BOT + 19} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9.5" fill={PLATE.ink}>
                {rpm.toLocaleString("en-US")}
              </text>
            </g>
          );
        })}

        {/* axes labels */}
        <text
          x="36"
          y={(Y_TOP + Y_BOT) / 2}
          transform={`rotate(-90 36 ${(Y_TOP + Y_BOT) / 2})`}
          textAnchor="middle"
          fontFamily={PLATE_FONT.mono}
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="1.2"
          fill={PLATE.navy}
        >
          TORSI (Nm)
        </text>
        <text
          x="747"
          y={(Y_TOP + Y_BOT) / 2}
          transform={`rotate(90 747 ${(Y_TOP + Y_BOT) / 2})`}
          textAnchor="middle"
          fontFamily={PLATE_FONT.mono}
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="1.2"
          fill={PLATE.red}
        >
          TENAGA (kW)
        </text>
        <text x={(X0 + X1) / 2} y="368" textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" letterSpacing="1.4" fill={PLATE.ink}>
          PUTARAN MESIN (RPM)
        </text>

        {/* curves */}
        <path d={torquePath} fill="none" stroke={PLATE.navy} strokeWidth="3.2" strokeLinecap="round" />
        <path d={powerPath} fill="none" stroke={PLATE.red} strokeWidth="3.2" strokeLinecap="round" />

        {/* peak markers */}
        <line x1={peakTorque.x} y1={peakTorque.y} x2={peakTorque.x} y2={Y_BOT} stroke={PLATE.navy} strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx={peakTorque.x} cy={peakTorque.y} r="5" fill={PLATE.paper} stroke={PLATE.navy} strokeWidth="2.5" />
        <line x1={peakPower.x} y1={peakPower.y} x2={peakPower.x} y2={Y_BOT} stroke={PLATE.red} strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx={peakPower.x} cy={peakPower.y} r="5" fill={PLATE.paper} stroke={PLATE.red} strokeWidth="2.5" />

        {/* peak callouts */}
        <g>
          <line x1={peakTorque.x - 4} y1={peakTorque.y - 6} x2="286" y2="112" stroke={PLATE.navy} strokeWidth="1" />
          <text x="280" y="104" textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" fill={PLATE.navy}>
            PUNCAK TORSI
          </text>
          <text x="280" y="117" textAnchor="end" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.muted}>
            putaran menengah
          </text>
        </g>
        <g>
          <line x1={peakPower.x + 4} y1={peakPower.y - 8} x2="462" y2="184" stroke={PLATE.red} strokeWidth="1" />
          <text x="468" y="180" fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" fill={PLATE.red}>
            PUNCAK TENAGA
          </text>
          <text x="468" y="193" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.muted}>
            putaran lebih tinggi
          </text>
        </g>

        {/* legend */}
        <g transform="translate(86 392)">
          <line x1="0" y1="6" x2="28" y2="6" stroke={PLATE.navy} strokeWidth="3.2" />
          <text x="36" y="9.5" fontFamily={PLATE_FONT.mono} fontSize="9.5" letterSpacing="0.8" fill={PLATE.ink}>
            TORSI τ (Nm)
          </text>
          <line x1="162" y1="6" x2="190" y2="6" stroke={PLATE.red} strokeWidth="3.2" />
          <text x="198" y="9.5" fontFamily={PLATE_FONT.mono} fontSize="9.5" letterSpacing="0.8" fill={PLATE.ink}>
            TENAGA P = τω (kW)
          </text>
        </g>

        <line x1="30" y1="418" x2="770" y2="418" stroke={PLATE.rule} strokeWidth="1" />
        <text x="30" y="437" fontFamily={PLATE_FONT.sans} fontSize="9.5" fill={PLATE.muted}>
          P = τ × ω: setelah puncak torsi, putaran yang terus naik dapat menjaga tenaga tetap naik.
        </text>
      </PlateSurface>
    </svg>
  );
}
