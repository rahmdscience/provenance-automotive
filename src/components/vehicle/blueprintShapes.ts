import type { BlueprintShape } from "@/data/vehicles";

export type Lights = "round" | "quad-round" | "rect" | "popup" | "slit";
export type Grille = "wide" | "narrow" | "split" | "none";
export type RearLamps = "round2" | "round4" | "rect" | "wide" | "louver";
export type Wing = "none" | "lip" | "big";

export interface ShapeDef {
  /** Nominal roof height reference in path coordinates (ground is y=400) */
  topY: number;
  /** Nominal rear axle x in path coordinates */
  rAx: number;
  /** Upper body outline, from front sill over the roof to the rear sill (y=336) */
  upper: string;
  /** Extra stroked paths in the same nominal coordinate space (wings, trim) */
  details?: string[];
  front: { lights: Lights; grille: Grille; roofRatio: number; beltRatio: number };
  rear: { lamps: RearLamps; exhaust: 1 | 2 | 4; wing: Wing };
}

export const SIDE_FRONT_AXLE = 185;

export function buildSidePath(def: ShapeDef): string {
  const sill = 336;
  const R = 96;
  const f1 = SIDE_FRONT_AXLE + R;
  const f0 = SIDE_FRONT_AXLE - R;
  const r1 = def.rAx + R;
  const r0 = def.rAx - R;
  return [
    def.upper,
    `L ${r1} ${sill}`,
    `A ${R} ${R} 0 0 0 ${r0} ${sill}`,
    `L ${f1} ${sill}`,
    `A ${R} ${R} 0 0 0 ${f0} ${sill}`,
    "Z",
  ].join(" ");
}

export const shapes: Record<BlueprintShape, ShapeDef> = {
  "sleek-fastback": {
    topY: 114,
    rAx: 743,
    upper:
      "M 14 336 C 2 318 0 292 12 270 C 24 250 70 242 150 238 L 300 228 C 322 196 372 126 452 116 L 540 114 C 590 114 640 132 710 164 C 800 198 900 224 972 232 C 992 234 1000 258 994 290 L 986 336",
    details: ["M 320 232 C 350 202 396 152 448 122", "M 148 240 L 300 230"],
    front: { lights: "popup", grille: "narrow", roofRatio: 0.62, beltRatio: 0.83 },
    rear: { lamps: "rect", exhaust: 2, wing: "none" },
  },
  "longhood-fastback": {
    topY: 90,
    rAx: 742,
    upper:
      "M 14 336 C 2 320 0 290 12 268 C 22 250 60 240 130 236 L 360 220 C 385 178 430 104 500 94 L 590 90 C 630 92 680 118 750 176 C 810 220 900 232 980 236 C 996 240 1000 268 994 294 L 986 336",
    details: ["M 96 242 C 130 232 200 224 300 218", "M 500 96 C 548 94 600 110 664 152"],
    front: { lights: "round", grille: "narrow", roofRatio: 0.66, beltRatio: 0.84 },
    rear: { lamps: "rect", exhaust: 1, wing: "none" },
  },
  "boxy-coupe": {
    topY: 100,
    rAx: 767,
    upper:
      "M 14 336 L 10 300 C 10 276 18 262 40 256 L 60 252 L 330 244 L 420 128 C 432 108 450 100 476 100 L 648 100 C 672 100 690 108 704 128 L 800 238 L 962 246 C 986 248 996 262 996 288 L 988 336",
    details: ["M 876 238 L 986 228 L 988 236 L 888 247 Z", "M 404 252 L 412 330"],
    front: { lights: "rect", grille: "narrow", roofRatio: 0.72, beltRatio: 0.88 },
    rear: { lamps: "round4", exhaust: 2, wing: "lip" },
  },
  "boxy-coupe-classic": {
    topY: 100,
    rAx: 767,
    upper:
      "M 14 336 L 10 300 C 10 276 18 262 40 256 L 60 252 L 330 244 L 420 128 C 432 108 450 100 476 100 L 648 100 C 672 100 690 108 704 128 L 800 238 L 962 246 C 986 248 996 262 996 288 L 988 336",
    details: ["M 330 246 L 800 240"],
    front: { lights: "round", grille: "narrow", roofRatio: 0.72, beltRatio: 0.88 },
    rear: { lamps: "round2", exhaust: 1, wing: "none" },
  },
  "boxy-sedan": {
    topY: 82,
    rAx: 775,
    upper:
      "M 12 336 L 8 296 C 8 272 16 258 38 252 L 62 248 L 350 240 L 440 112 C 450 92 468 82 492 82 L 630 82 C 655 82 674 92 690 114 L 782 244 L 958 244 C 984 246 996 258 996 282 L 988 336",
    details: ["M 876 242 L 982 232 L 984 240 L 888 251 Z", "M 444 248 L 450 330"],
    front: { lights: "quad-round", grille: "split", roofRatio: 0.70, beltRatio: 0.88 },
    rear: { lamps: "rect", exhaust: 2, wing: "lip" },
  },
  "pocket-hatch": {
    topY: 108,
    rAx: 778,
    upper:
      "M 16 336 L 10 298 C 8 278 16 262 36 256 L 62 250 L 300 228 C 322 194 364 138 436 116 C 458 109 486 108 516 108 L 688 108 C 720 108 744 118 764 134 L 882 226 C 902 234 940 236 970 242 C 990 246 998 262 996 286 L 988 336",
    details: [
      "M 716 106 L 784 98 L 786 107 L 734 117 Z",
      "M 322 232 C 344 196 386 144 446 124 L 668 122 C 692 122 708 132 726 148 L 806 228 Z",
      "M 466 250 L 472 330",
      "M 236 228 C 244 219 266 218 280 224 C 268 229 250 231 236 228 Z",
    ],
    front: { lights: "quad-round", grille: "narrow", roofRatio: 0.68, beltRatio: 0.86 },
    rear: { lamps: "wide", exhaust: 1, wing: "lip" },
  },
  gullwing: {
    topY: 112,
    rAx: 716,
    upper:
      "M 18 336 C 4 320 2 292 10 268 C 18 246 34 234 56 226 C 80 212 130 206 190 202 L 300 196 C 322 162 370 118 440 112 L 545 112 C 600 114 648 140 706 178 C 782 208 880 214 956 220 C 984 226 996 252 992 286 L 984 336",
    details: ["M 54 232 C 110 214 200 204 300 200", "M 440 126 C 480 116 520 114 560 118"],
    front: { lights: "round", grille: "wide", roofRatio: 0.60, beltRatio: 0.80 },
    rear: { lamps: "round2", exhaust: 1, wing: "none" },
  },
  "organic-coupe": {
    topY: 113,
    rAx: 756,
    upper:
      "M 16 336 C 4 316 2 292 14 272 C 24 256 48 246 90 240 C 150 228 220 214 300 206 C 330 178 380 128 452 118 C 500 112 560 112 610 116 C 670 122 720 156 776 186 C 840 208 914 214 966 220 C 990 226 1000 252 992 288 L 984 336",
    details: ["M 900 216 C 934 202 964 204 988 214 L 986 223 C 960 213 934 213 904 226 Z"],
    front: { lights: "popup", grille: "narrow", roofRatio: 0.65, beltRatio: 0.86 },
    rear: { lamps: "wide", exhaust: 2, wing: "lip" },
  },
  "gt-coupe": {
    topY: 113,
    rAx: 750,
    upper:
      "M 16 336 C 4 318 0 294 10 272 C 20 252 48 242 96 236 C 160 226 240 218 316 210 C 348 178 398 124 470 118 C 526 112 590 116 640 126 C 690 138 730 164 782 184 C 840 202 912 208 966 214 C 990 220 1000 250 994 286 L 986 336",
    details: [
      "M 812 180 L 992 162 L 994 171 L 826 190 Z",
      "M 862 189 L 866 214",
      "M 930 176 L 932 202",
      "M 398 250 L 406 330",
    ],
    front: { lights: "rect", grille: "narrow", roofRatio: 0.66, beltRatio: 0.86 },
    rear: { lamps: "rect", exhaust: 2, wing: "big" },
  },
  "rear-engine": {
    topY: 84,
    rAx: 730,
    upper:
      "M 18 336 C 6 318 2 290 12 266 C 22 246 52 236 104 232 L 190 228 C 240 214 300 200 350 190 C 376 150 420 96 492 88 L 560 84 C 606 86 648 108 700 142 C 760 178 846 204 924 218 C 972 226 996 250 992 288 L 984 336",
    details: [
      "M 880 202 C 915 190 955 194 986 210 L 984 220 C 952 204 914 202 884 212 Z",
      "M 430 100 C 470 88 520 86 560 90",
    ],
    front: { lights: "round", grille: "none", roofRatio: 0.64, beltRatio: 0.84 },
    rear: { lamps: "wide", exhaust: 2, wing: "lip" },
  },
  wedge: {
    topY: 142,
    rAx: 777,
    upper:
      "M 14 336 L 6 316 C 2 296 4 278 18 270 L 60 262 L 300 218 L 430 150 C 462 144 512 141 560 142 L 700 152 L 900 196 L 986 208 L 998 232 L 994 300 L 986 336",
    details: [
      "M 838 186 L 996 170 L 998 180 L 850 196 Z",
      "M 884 192 L 886 218",
      "M 960 179 L 962 206",
      "M 432 152 L 700 154",
    ],
    front: { lights: "slit", grille: "none", roofRatio: 0.70, beltRatio: 0.88 },
    rear: { lamps: "rect", exhaust: 4, wing: "big" },
  },
  "super-wedge": {
    topY: 140,
    rAx: 738,
    upper:
      "M 14 336 L 6 312 C 2 290 8 274 24 266 L 70 256 L 310 212 C 350 172 410 140 480 140 C 540 140 590 152 640 168 L 900 186 L 990 198 L 998 232 L 992 304 L 984 336",
    details: [
      "M 742 178 L 996 146 L 998 158 L 764 190 Z",
      "M 826 186 L 824 210",
      "M 930 172 L 932 196",
      "M 760 226 L 826 232",
      "M 420 160 C 460 144 510 142 560 148",
    ],
    front: { lights: "popup", grille: "none", roofRatio: 0.68, beltRatio: 0.86 },
    rear: { lamps: "louver", exhaust: 2, wing: "big" },
  },
};
