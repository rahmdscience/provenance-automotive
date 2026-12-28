import type { DiagramId } from "./diagram-meta";
import {
  PLATE,
  PLATE_FONT,
  PlateDefs,
  PlateKicker,
  PlateSurface,
  svgA11yProps,
} from "./svg-primitives";

const X0 = 86;
const X1 = 744;
const Y_TOP = 84;
const Y_BOT = 372;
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

const SAMPLES = Array.from({ length: 65 }, (_, i) => Math.round(RPM_MIN + (i * (RPM_MAX - RPM_MIN)) / 64));
const torquePoints = SAMPLES.map((rpm) => `${xOf(rpm).toFixed(1)},${yOf(torqueAt(rpm), TQ_MAX).toFixed(1)}`).join(" ");
const powerPoints = SAMPLES.map((rpm) => `${xOf(rpm).toFixed(1)},${yOf(powerKwAt(rpm), KW_MAX).toFixed(1)}`).join(" ");

const peakTorqueRpm = SAMPLES.reduce((best, rpm) => (torqueAt(rpm) > torqueAt(best) ? rpm : best), SAMPLES[0]);
const peakPowerRpm = SAMPLES.reduce((best, rpm) => (powerKwAt(rpm) > powerKwAt(best) ? rpm : best), SAMPLES[0]);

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
              <text x={X0 - 10} y={y + 3.5} textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9.5" fill={PLATE.navy}>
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
              <text x={x} y={Y_BOT + 20} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9.5" fill={PLATE.ink}>
                {rpm.toLocaleString("en-US")}
              </text>
            </g>
          );
        })}

        {/* axes labels */}
        <text x={X0 - 48} y={(Y_TOP + Y_BOT) / 2} transform={`rotate(-90 ${X0 - 48} ${(Y_TOP + Y_BOT) / 2})`} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" letterSpacing="1.2" fill={PLATE.navy}>
          TORSI (Nm)
        </text>
        <text x={X1 + 42} y={(Y_TOP + Y_BOT) / 2} transform={`rotate(90 ${X1 + 42} ${(Y_TOP + Y_BOT) / 2})`} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" letterSpacing="1.2" fill={PLATE.red}>
          TENAGA (kW)
        </text>
        <text x={(X0 + X1) / 2} y={Y_BOT + 38} textAnchor="middle" fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" letterSpacing="1.4" fill={PLATE.ink}>
          PUTARAN MESIN (RPM)
        </text>

        {/* curves */}
        <polyline points={torquePoints} fill="none" stroke={PLATE.navy} strokeWidth="3.2" strokeLinejoin="round" />
        <polyline points={powerPoints} fill="none" stroke={PLATE.red} strokeWidth="3.2" strokeLinejoin="round" />

        {/* peak markers */}
        <line x1={xOf(peakTorqueRpm)} y1={yOf(torqueAt(peakTorqueRpm), TQ_MAX)} x2={xOf(peakTorqueRpm)} y2={Y_BOT} stroke={PLATE.navy} strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx={xOf(peakTorqueRpm)} cy={yOf(torqueAt(peakTorqueRpm), TQ_MAX)} r="5" fill={PLATE.paper} stroke={PLATE.navy} strokeWidth="2.5" />
        <line x1={xOf(peakPowerRpm)} y1={yOf(powerKwAt(peakPowerRpm), KW_MAX)} x2={xOf(peakPowerRpm)} y2={Y_BOT} stroke={PLATE.red} strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx={xOf(peakPowerRpm)} cy={yOf(powerKwAt(peakPowerRpm), KW_MAX)} r="5" fill={PLATE.paper} stroke={PLATE.red} strokeWidth="2.5" />

        {/* peak callouts */}
        <g>
          <line x1={xOf(peakTorqueRpm)} y1={yOf(torqueAt(peakTorqueRpm), TQ_MAX) - 8} x2={xOf(peakTorqueRpm) - 76} y2={Y_TOP + 44} stroke={PLATE.navy} strokeWidth="1" />
          <text x={xOf(peakTorqueRpm) - 82} y={Y_TOP + 34} textAnchor="end" fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" fill={PLATE.navy}>
            PUNCAK TORSI
          </text>
          <text x={xOf(peakTorqueRpm) - 82} y={Y_TOP + 47} textAnchor="end" fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.muted}>
            putaran menengah
          </text>
        </g>
        <g>
          <line x1={xOf(peakPowerRpm)} y1={yOf(powerKwAt(peakPowerRpm), KW_MAX) - 8} x2={xOf(peakPowerRpm) + 22} y2={Y_TOP + 44} stroke={PLATE.red} strokeWidth="1" />
          <text x={xOf(peakPowerRpm) + 27} y={Y_TOP + 34} fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" fill={PLATE.red}>
            PUNCAK TENAGA
          </text>
          <text x={xOf(peakPowerRpm) + 27} y={Y_TOP + 47} fontFamily={PLATE_FONT.sans} fontSize="9" fill={PLATE.muted}>
            putaran tinggi
          </text>
        </g>

        {/* legend */}
        <g transform="translate(100 394)">
          <line x1="0" y1="7" x2="28" y2="7" stroke={PLATE.navy} strokeWidth="3.2" />
          <text x="36" y="10.5" fontFamily={PLATE_FONT.mono} fontSize="9.5" letterSpacing="0.8" fill={PLATE.ink}>
            TORSI τ (Nm)
          </text>
          <line x1="172" y1="7" x2="200" y2="7" stroke={PLATE.red} strokeWidth="3.2" />
          <text x="208" y="10.5" fontFamily={PLATE_FONT.mono} fontSize="9.5" letterSpacing="0.8" fill={PLATE.ink}>
            TENAGA P = τω (kW)
          </text>
        </g>
        <g transform="translate(470 388)">
          <rect x="0" y="0" width="290" height="36" fill={PLATE.navyDeep} />
          <text x="14" y="15" fontFamily={PLATE_FONT.mono} fontSize="8.5" letterSpacing="1" fill={PLATE.ivory}>
            SATU-SATUNYA ALASAN TENAGA NAIK SETELAH TORSI TURUN:
          </text>
          <text x="14" y="29" fontFamily={PLATE_FONT.mono} fontSize="9.5" fontWeight="600" letterSpacing="1" fill={PLATE.ivory}>
            PUTARAN MESIN TERUS NAIK → P = τ × ω
          </text>
        </g>
      </PlateSurface>
    </svg>
  );
}
