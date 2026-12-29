import type { ReactNode } from "react";
import type { DiagramId } from "./diagram-meta";

/** PROVENANCE palette used by every educational plate. */
export const PLATE = {
  paper: "#E8DFC9",
  ivory: "#F2EBDD",
  navy: "#243C4A",
  navyDeep: "#172C3A",
  red: "#A63B32",
  sand: "#B49B70",
  ink: "#292B29",
  muted: "#766C5D",
  rule: "rgba(41,43,41,0.22)",
  ruleSoft: "rgba(41,43,41,0.11)",
  lightRule: "rgba(242,235,221,0.22)",
} as const;

export const PLATE_FONT = {
  mono: "var(--font-plex-mono), 'Courier New', monospace",
  display: "var(--font-oswald), 'Arial Narrow', sans-serif",
  sans: "var(--font-inter), Arial, sans-serif",
} as const;

export const PLATE_VIEWBOX = "0 0 800 460";

export function PlateDefs({ id }: { id: string }) {
  const colors: [string, string][] = [
    ["red", PLATE.red],
    ["navy", PLATE.navy],
    ["ink", PLATE.ink],
    ["sand", PLATE.sand],
    ["ivory", PLATE.ivory],
    ["muted", PLATE.muted],
  ];
  return (
    <defs>
      {colors.map(([name, fill]) => (
        <marker
          key={name}
          id={`${id}-ar-${name}`}
          viewBox="0 0 10 10"
          refX="8.4"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 Z" fill={fill} />
        </marker>
      ))}
      <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M20 0H0V20" fill="none" stroke={PLATE.ruleSoft} strokeWidth="1" />
      </pattern>
      <pattern id={`${id}-hatch`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7" stroke={PLATE.sand} strokeWidth="2" />
      </pattern>
    </defs>
  );
}

export function PlateSurface({ id, children }: { id: string; children: ReactNode }) {
  return (
    <>
      <rect x="0" y="0" width="800" height="460" fill={PLATE.paper} />
      <rect x="0" y="0" width="800" height="460" fill={`url(#${id}-grid)`} />
      <rect x="14" y="14" width="772" height="432" fill="none" stroke={PLATE.rule} strokeWidth="1" />
      {children}
    </>
  );
}

/** Small square-corner technical tag used inside plates. */
export function PlateTag({
  x,
  y,
  children,
  dark = false,
  red = false,
  width,
}: {
  x: number;
  y: number;
  children: string;
  dark?: boolean;
  red?: boolean;
  width?: number;
}) {
  const w = width ?? Math.max(72, children.length * 7.4 + 20);
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height="24"
        fill={red ? PLATE.red : dark ? PLATE.navyDeep : PLATE.ivory}
        stroke={red ? PLATE.red : dark ? PLATE.navyDeep : PLATE.rule}
        strokeWidth="1"
      />
      <text
        x={x + w / 2}
        y={y + 16}
        textAnchor="middle"
        fontFamily={PLATE_FONT.mono}
        fontSize="10.5"
        fontWeight="600"
        letterSpacing="1.2"
        fill={red || dark ? PLATE.ivory : PLATE.ink}
      >
        {children}
      </text>
    </g>
  );
}

export function PlateKicker({ children }: { children: string }) {
  return (
    <text
      x="30"
      y="40"
      fontFamily={PLATE_FONT.mono}
      fontSize="10.5"
      fontWeight="600"
      letterSpacing="2"
      fill={PLATE.muted}
    >
      {children}
    </text>
  );
}

/**
 * Smooth Catmull-Rom spline converted to cubic Bezier commands. Used for
 * conceptual curves so charts and organic outlines read as continuous lines.
 */
export function smoothPath(points: Array<[number, number]>): string {
  if (points.length < 2) return "";
  const [first, ...rest] = points;
  let d = `M${first[0].toFixed(1)} ${first[1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return rest.length ? d : "";
}

export function svgA11yProps(id: DiagramId, alt: string) {
  return {
    viewBox: PLATE_VIEWBOX,
    role: "img" as const,
    "aria-label": alt,
    focusable: "false" as const,
    preserveAspectRatio: "xMidYMid meet" as const,
    "data-diagram": id,
  };
}
