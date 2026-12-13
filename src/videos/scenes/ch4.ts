/**
 * Chapter 4 scenes (space geometry): solids and planes drawn in a simple projection, with hidden
 * edges dashed, and the classic move of the chapter: the right triangle is found in the solid,
 * pulled out of it, and drawn flat beside it.
 *
 * Every scene here (and the chapter 5 planes) folds its steps into a list of drawn pieces in scene
 * units (lines, shaded areas, dots, labels), each with the time of the step that made it, so the
 * drawing is a pure function of (props, steps) and the renderer (board/scenes/ch4.tsx) only draws.
 *
 * All the 3D scenes share one vocabulary of steps (seg, poly, right, angle, point, flat, …) that
 * name the scene's points; each scene adds its geometry and a few named macros on top.
 */
import type { Role } from '../storyboard.ts';
import type { SceneStep } from '../board/model.ts';
import { md, mdText, type Args, type SceneDef } from './types.ts';

// ---------------------------------------------------------------------------------------------
// Pieces (shared with chapter 5)
// ---------------------------------------------------------------------------------------------

export interface Piece {
  kind: 'line' | 'area' | 'dot' | 'label';
  /** Stable across later steps, so a piece never re-enters. */
  key: string;
  /** Time of the step that made it, and seconds after it that it enters. */
  t: number;
  delay: number;
  role: Role;
  /** line / area: SVG path in scene units. */
  d?: string;
  /** dot / label: centre in scene units. */
  x?: number;
  y?: number;
  r?: number;
  ring?: boolean;
  tex?: string;
  text?: string;
  size?: number;
  anim?: 'in' | 'pop' | 'fade';
  dashed?: boolean;
  width?: number;
  hi?: boolean;
  /** Lines: draw themselves (default) or fade in. */
  draw?: boolean;
  opacity?: number;
  /** Faded back by a later step. */
  dim?: boolean;
  /** Slides in from (x + dx, y + dy). */
  move?: { dx: number; dy: number };
  /** A name for a group of pieces, so a later step can fade them back together. */
  group?: string;
}

export interface PieceList {
  items: Piece[];
  /** The time and base delay new pieces get. */
  at: (t: number) => void;
  /** The group new pieces join (undefined: none). */
  group: (name: string | undefined) => void;
  add: (p: Omit<Piece, 'key' | 't' | 'delay'> & { delay?: number }) => Piece;
}

export function pieceList(): PieceList {
  const items: Piece[] = [];
  let n = 0;
  let now = 0;
  let group: string | undefined;
  return {
    items,
    at: (t) => {
      now = t;
    },
    group: (name) => {
      group = name;
    },
    add: (p) => {
      const piece: Piece = { ...p, key: `p${n}`, t: now, delay: p.delay ?? 0 };
      if (group) piece.group = group;
      n += 1;
      items.push(piece);
      return piece;
    },
  };
}

export const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
export const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
export const role = (v: unknown, fallback: Role): Role => (typeof v === 'string' ? (v as Role) : fallback);
export const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
export const pair = (v: unknown): [number, number] | undefined =>
  Array.isArray(v) && v.length === 2 && v.every((x) => typeof x === 'number') ? [v[0] as number, v[1] as number] : undefined;

/** Hebrew colour names for the storyboard table. */
const ROLE_NAME: Record<string, string> = { data: 'כחול', result: 'צהוב', accent: 'ירוק', error: 'אדום', omer: 'כתום', muted: 'אפור', text: 'לבן' };
export const roleName = (v: unknown, fallback: Role) => ` (${ROLE_NAME[role(v, fallback)] ?? ''})`;
/** A label of a step for the table: TeX or Hebrew text. */
export const labelOf = (a: Args) => (str(a.tex) ? md(str(a.tex)!) : str(a.text) ? mdText(str(a.text)!) : '');

/** Unit offsets for a label placed beside its anchor. */
export const POS: Record<string, [number, number]> = {
  n: [0, -1],
  s: [0, 1],
  e: [1, 0],
  w: [-1, 0],
  ne: [0.72, -0.72],
  nw: [-0.72, -0.72],
  se: [0.72, 0.72],
  sw: [-0.72, 0.72],
  c: [0, 0],
};

type P2 = [number, number];
const sub2 = (a: P2, b: P2): P2 => [a[0] - b[0], a[1] - b[1]];
const len2 = (a: P2) => Math.hypot(a[0], a[1]);
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
export const pathOf = (pts: P2[], close = false) => pts.map((p, i) => `${i ? 'L' : 'M'} ${f1(p[0])} ${f1(p[1])}`).join(' ') + (close ? ' Z' : '');

/** A label offset from an anchor: by a compass position, or away from a centre. */
export function besides(at: P2, away: P2, dist: number, pos?: string): P2 {
  if (pos && POS[pos]) return [at[0] + POS[pos][0] * dist, at[1] + POS[pos][1] * dist];
  const d = sub2(at, away);
  const l = len2(d);
  if (l < 1) return [at[0], at[1] - dist];
  return [at[0] + (d[0] / l) * dist, at[1] + (d[1] / l) * dist];
}

/** Where a segment's label goes: beside its middle, on the side away from a centre (or by `pos`). */
export function segLabelAt(a: P2, b: P2, away: P2, dist: number, pos?: string): P2 {
  const mid: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (pos && POS[pos]) return besides(mid, mid, dist, pos);
  const d = sub2(b, a);
  const l = len2(d) || 1;
  let nx = -d[1] / l;
  let ny = d[0] / l;
  if ((mid[0] - away[0]) * nx + (mid[1] - away[1]) * ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  return [mid[0] + nx * dist, mid[1] + ny * dist];
}

/** A small square marking a right angle at v between the directions to a and b (scene units). */
export function rightMark2(v: P2, a: P2, b: P2, size = 13): string {
  const u = sub2(a, v);
  const w = sub2(b, v);
  const lu = len2(u) || 1;
  const lw = len2(w) || 1;
  const p1: P2 = [v[0] + (u[0] / lu) * size, v[1] + (u[1] / lu) * size];
  const p3: P2 = [v[0] + (w[0] / lw) * size, v[1] + (w[1] / lw) * size];
  const p2: P2 = [p1[0] + (w[0] / lw) * size, p1[1] + (w[1] / lw) * size];
  return pathOf([p1, p2, p3]);
}

/** An arc at v from the direction of a to the direction of b (the smaller way), and where its label goes. */
export function arcMark2(v: P2, a: P2, b: P2, r = 30, labelDist = 20): { d: string; label: P2 } {
  const a1 = Math.atan2(a[1] - v[1], a[0] - v[0]);
  let a2 = Math.atan2(b[1] - v[1], b[0] - v[0]);
  let diff = a2 - a1;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  while (diff < -Math.PI) diff += 2 * Math.PI;
  a2 = a1 + diff;
  const pts: P2[] = [];
  for (let i = 0; i <= 20; i += 1) {
    const t = a1 + (diff * i) / 20;
    pts.push([v[0] + r * Math.cos(t), v[1] + r * Math.sin(t)]);
  }
  const m = (a1 + a2) / 2;
  return { d: pathOf(pts), label: [v[0] + (r + labelDist) * Math.cos(m), v[1] + (r + labelDist) * Math.sin(m)] };
}

/** An arrowhead at b for a segment from a (scene units). */
export function arrowHead2(a: P2, b: P2, size = 12): string {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const p = (da: number): P2 => [b[0] - size * Math.cos(ang + da), b[1] - size * Math.sin(ang + da)];
  return pathOf([p(0.42), b, p(-0.42)]);
}

/** Marks every piece so far as faded back. */
export function dimAll(list: PieceList) {
  for (const p of list.items) p.dim = true;
}

// ---------------------------------------------------------------------------------------------
// 3D: points, projection, fitting
// ---------------------------------------------------------------------------------------------

export type V3 = [number, number, number];
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len3 = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const unit3 = (a: V3): V3 => mul3(a, 1 / (len3(a) || 1));
const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const rad = (deg: number) => (deg * Math.PI) / 180;

export interface View {
  kind: 'oblique' | 'axo';
  /** oblique: the receding axis's angle and shortening. */
  angle?: number;
  k?: number;
  /** axo: turn about the vertical, then tilt towards the viewer. */
  yaw?: number;
  pitch?: number;
}

/** The projection, before fitting: x to the right, y up. */
export function project(view: View, p: V3): P2 {
  if (view.kind === 'oblique') {
    const a = rad(view.angle ?? 35);
    const k = view.k ?? 0.55;
    return [p[0] + k * p[1] * Math.cos(a), p[2] + k * p[1] * Math.sin(a)];
  }
  const y = rad(view.yaw ?? -25);
  const q = rad(view.pitch ?? 22);
  const x1 = p[0] * Math.cos(y) - p[1] * Math.sin(y);
  const y1 = p[0] * Math.sin(y) + p[1] * Math.cos(y);
  return [x1, p[2] * Math.cos(q) + y1 * Math.sin(q)];
}

/** The direction the viewer looks along (points along it land on the same spot). */
export function viewDir(view: View): V3 {
  if (view.kind === 'oblique') {
    const a = rad(view.angle ?? 35);
    const k = view.k ?? 0.55;
    return [-k * Math.cos(a), 1, -k * Math.sin(a)];
  }
  const y = rad(view.yaw ?? -25);
  const q = rad(view.pitch ?? 22);
  return [Math.cos(q) * Math.sin(y), Math.cos(q) * Math.cos(y), -Math.sin(q)];
}

export interface Region {
  left: number;
  top: number;
  width: number;
  height: number;
}
/** The drawing alone, or the drawing with a column on the right for the flat triangle. */
const FULL: Region = { left: 40, top: 34, width: 480, height: 372 };
const SIDE: Region = { left: 14, top: 40, width: 276, height: 360 };
const INSET: Region = { left: 366, top: 70, width: 168, height: 300 };

// ---------------------------------------------------------------------------------------------
// The scenes' geometry
// ---------------------------------------------------------------------------------------------

type GStep = { step: string; args: Args };
const g = (step: string, args: Args = {}): GStep => ({ step, args });

interface Macro {
  say: (a: Args) => string;
  expand: (a: Args, props: Args) => GStep[];
}

interface Preset {
  view: View;
  describe: (p: Args) => string;
  points: (p: Args) => Record<string, V3>;
  /** Faces of a solid (for hidden edges): lists of point names. */
  faces?: (p: Args) => string[][];
  /** Drawn with the scene. */
  base: (p: Args) => GStep[];
  macros: Record<string, Macro>;
  /** Points the drawing is fitted around (default: all). */
  fit?: (p: Args) => string[];
  /** Where each point's label goes when a step does not say (default: away from the centre). */
  labelPos?: Record<string, string>;
}

const boxDims = (p: Args) => (p.cube ? { a: 3, b: 3, c: 3 } : { a: num(p.a, 4), b: num(p.b, 3), c: num(p.c, 3) });
const BOX_EDGES = ['AB', 'BC', 'CD', 'DA', "A'B'", "B'C'", "C'D'", "D'A'", "AA'", "BB'", "CC'", "DD'"];
const split2 = (s: string) => {
  const m = /^([A-Z]'?)([A-Z]'?)$/.exec(s);
  return m ? [m[1], m[2]] : [s, s];
};
const edgeSteps = (edges: string[]) => edges.map((e) => g('seg', { from: split2(e)[0], to: split2(e)[1], role: 'text' }));
const labelSteps = (names: string[], t = 0.12) => names.map((name, i) => g('point', { name, dot: false, delay: i * t }));

const PRESETS: Record<string, Preset> = {
  /** A box ABCD A'B'C'D' (or a cube), the base at the bottom. */
  box3d: {
    view: { kind: 'oblique', angle: 35, k: 0.55 },
    describe: (p) => (p.cube ? 'קובייה' : 'תיבה') + (p.labels === false ? '' : " עם הקודקודים ABCD A'B'C'D'") + (p.side ? ', ומקום בצד לשרטוט שטוח' : ''),
    points: (p) => {
      const { a, b, c } = boxDims(p);
      return { A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0], "A'": [0, 0, c], "B'": [a, 0, c], "C'": [a, b, c], "D'": [0, b, c] };
    },
    faces: () => [
      ['A', 'B', 'C', 'D'],
      ["A'", "B'", "C'", "D'"],
      ['A', 'B', "B'", "A'"],
      ['D', 'C', "C'", "D'"],
      ['A', 'D', "D'", "A'"],
      ['B', 'C', "C'", "B'"],
    ],
    base: (p) => [...edgeSteps(BOX_EDGES), ...(p.labels === false ? [] : labelSteps(['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"], 0.06))],
    labelPos: { A: 'sw', B: 'se', C: 'se', D: 'nw', "A'": 'nw', "B'": 'n', "C'": 'ne', "D'": 'nw' },
    macros: {
      labels: {
        say: (a) => (a.which === 'top' ? "הקודקודים העליונים A'B'C'D' מופיעים, כל אחד מעל האות שלו" : 'הקודקודים התחתונים ABCD מופיעים'),
        expand: (a) => labelSteps(a.which === 'top' ? ["A'", "B'", "C'", "D'"] : ['A', 'B', 'C', 'D'], 0.3),
      },
      rights: {
        say: () => 'סימני זווית ישרה בפינות',
        expand: () => [
          g('right', { at: 'B', a: 'A', b: 'C', delay: 0 }),
          g('right', { at: 'B', a: 'A', b: "B'", delay: 0.3 }),
          g('right', { at: 'B', a: 'C', b: "B'", delay: 0.6 }),
          g('right', { at: "D'", a: "A'", b: "C'", delay: 0.9 }),
        ],
      },
      verticals: {
        say: () => 'ארבעת הקצוות האנכיים נצבעים',
        expand: () => ["AA'", "BB'", "CC'", "DD'"].map((e, i) => g('seg', { from: split2(e)[0], to: split2(e)[1], role: 'accent', delay: i * 0.25 })),
      },
      faces: {
        say: (a) =>
          ({ ab: 'הבסיס והמכסה נצבעים (שתי פאות $ab$)', bc: 'שתי הפאות הצדדיות $bc$ נצבעות', ac: 'הפאה הקדמית והאחורית ($ac$) נצבעות', side: 'ארבע הפאות הצדדיות נצבעות (המעטפת)' })[
            String(a.pair)
          ]?.replace(/\$([^$]+)\$/g, (_, t: string) => md(t)) ?? 'פאות נצבעות',
        expand: (a) => {
          const r = role(a.role, 'accent');
          const sets: Record<string, string[][]> = {
            ab: [
              ['A', 'B', 'C', 'D'],
              ["A'", "B'", "C'", "D'"],
            ],
            bc: [
              ['B', 'C', "C'", "B'"],
              ['A', 'D', "D'", "A'"],
            ],
            ac: [
              ['A', 'B', "B'", "A'"],
              ['D', 'C', "C'", "D'"],
            ],
            side: [
              ['A', 'B', "B'", "A'"],
              ['B', 'C', "C'", "B'"],
              ['D', 'C', "C'", "D'"],
              ['A', 'D', "D'", "A'"],
            ],
          };
          return (sets[String(a.pair)] ?? []).map((pts, i) => g('poly', { pts, role: r, delay: i * 0.3 }));
        },
      },
    },
  },

  /** A right prism whose base is a right triangle ABC (right angle at A). */
  prism3d: {
    view: { kind: 'oblique', angle: 35, k: 0.55 },
    describe: (p) => `מנסרה משולשת ישרה ABC A'B'C'${p.side ? ', ומקום בצד לשרטוט שטוח' : ''}`,
    points: (p) => {
      const a = num(p.a, 4);
      const b = num(p.b, 3);
      const h = num(p.h, 4);
      return { A: [0, 0, 0], B: [a, 0, 0], C: [0, b, 0], "A'": [0, 0, h], "B'": [a, 0, h], "C'": [0, b, h] };
    },
    faces: () => [
      ['A', 'B', 'C'],
      ["A'", "B'", "C'"],
      ['A', 'B', "B'", "A'"],
      ['A', 'C', "C'", "A'"],
      ['B', 'C', "C'", "B'"],
    ],
    base: (p) => [...edgeSteps(['AB', 'BC', 'CA', "A'B'", "B'C'", "C'A'", "AA'", "BB'", "CC'"]), ...(p.labels === false ? [] : labelSteps(['A', 'B', 'C', "A'", "B'", "C'"], 0.06))],
    labelPos: { A: 'sw', B: 'se', C: 'ne', "A'": 'nw', "B'": 'ne', "C'": 'ne' },
    macros: {
      bases: {
        say: () => 'שני הבסיסים נצבעים',
        expand: (a) => [g('poly', { pts: ['A', 'B', 'C'], role: role(a.role, 'data') }), g('poly', { pts: ["A'", "B'", "C'"], role: role(a.role, 'data'), delay: 0.4 })],
      },
      laterals: {
        say: () => 'המקצועות הצדדיים נצבעים, וזווית ישרה עם הבסיס',
        expand: () => [
          ...["AA'", "BB'", "CC'"].map((e, i) => g('seg', { from: split2(e)[0], to: split2(e)[1], role: 'accent', delay: i * 0.25 })),
          g('right', { at: 'B', a: "B'", b: 'A', delay: 0.8 }),
        ],
      },
      sides: {
        say: () => 'הפאות הצדדיות (מלבנים) נצבעות',
        expand: () =>
          [
            ['A', 'B', "B'", "A'"],
            ['B', 'C', "C'", "B'"],
            ['A', 'C', "C'", "A'"],
          ].map((pts, i) => g('poly', { pts, role: 'accent', opacity: 0.16, delay: i * 0.3 })),
      },
    },
  },

  /** A floor and a pole standing on it at O. */
  poleFloor: {
    view: { kind: 'axo', yaw: -18, pitch: 32 },
    describe: () => 'רצפה (מישור), ונקודה O עליה',
    points: () => ({ F1: [-3, -2, 0], F2: [3, -2, 0], F3: [3, 3, 0], F4: [-3, 3, 0], O: [0, 0.4, 0], S: [0, 0.4, 3.3], T: [0, 0.4, 3.6] }),
    fit: () => ['F1', 'F2', 'F3', 'F4', 'T'],
    base: () => [g('poly', { pts: ['F1', 'F2', 'F3', 'F4'], role: 'data', opacity: 0.1, outline: 'muted' }), g('point', { name: 'O', delay: 0.3 })],
    macros: {
      pole: {
        say: () => 'עמוד SO צומח מהרצפה',
        expand: () => [g('seg', { from: 'O', to: 'S', role: 'data', width: 4.5 }), g('point', { name: 'S', delay: 0.5 })],
      },
      rays: {
        say: () => 'קווים על הרצפה מבסיס העמוד, וסימן זווית ישרה עם כל אחד',
        expand: () =>
          [15, 80, 145, 215, 290].flatMap((deg, i) => {
            const name = `R${i}`;
            return [
              g('def', { name, at: [2.3 * Math.cos(rad(deg)), 0.4 + 1.9 * Math.sin(rad(deg)), 0] }),
              g('seg', { from: 'O', to: name, role: 'text', width: 2.2, delay: i * 0.35, group: 'rays' }),
              g('right', { at: 'O', a: 'S', b: name, delay: i * 0.35 + 0.3, size: 12, group: 'rays' }),
            ];
          }),
      },
      two: {
        say: () => 'הכול מתעמעם; שני ישרים נחתכים דרך O, ושתי זוויות ישרות',
        expand: () => [
          g('dim', { only: 'rays' }),
          g('def', { name: 'L1', at: [-2.7, 0.4 - 0.9, 0] }),
          g('def', { name: 'L2', at: [2.7, 0.4 + 0.9, 0] }),
          g('def', { name: 'L3', at: [-0.9, 0.4 + 2.4, 0] }),
          g('def', { name: 'L4', at: [0.9, 0.4 - 2.2, 0] }),
          g('seg', { from: 'L1', to: 'L2', role: 'accent' }),
          g('seg', { from: 'L3', to: 'L4', role: 'accent', delay: 0.5 }),
          g('right', { at: 'O', a: 'S', b: 'L2', delay: 0.4 }),
          g('right', { at: 'O', a: 'S', b: 'L4', delay: 0.9 }),
        ],
      },
      any: {
        say: () => 'ישר נוסף דרך O בבסיס: גם הוא מאונך ל-SO',
        expand: () => [
          g('def', { name: 'L5', at: [-2.6, 0.4 + 1.5, 0] }),
          g('def', { name: 'L6', at: [2.6, 0.4 - 1.5, 0] }),
          g('seg', { from: 'L5', to: 'L6', role: 'result' }),
          g('right', { at: 'O', a: 'S', b: 'L5', role: 'result', delay: 0.4 }),
        ],
      },
    },
  },

  /** A floor with a point P above it (and its foot F), a segment PQ, and a segment PA to the floor. */
  shadowPlane: {
    view: { kind: 'axo', yaw: -14, pitch: 28 },
    describe: (p) => `מישור (רצפה)${p.side ? ', ומקום בצד לשרטוט שטוח' : ''}`,
    points: () => ({
      F1: [-2.4, -0.7, 0],
      F2: [4.6, -0.7, 0],
      F3: [4.6, 3.5, 0],
      F4: [-2.4, 3.5, 0],
      P: [-0.6, 1.6, 3],
      F: [-0.6, 1.6, 0],
      Q: [2.3, 2.6, 2.2],
      G: [2.3, 2.6, 0],
      A: [3.28, 0.63, 0],
      SUN: [-0.6, 1.6, 4.4],
    }),
    fit: (p) => (p.side ? ['F1', 'F2', 'F3', 'F4', 'P'] : ['F1', 'F2', 'F3', 'F4', 'SUN']),
    base: () => [g('poly', { pts: ['F1', 'F2', 'F3', 'F4'], role: 'data', opacity: 0.1, outline: 'muted' })],
    macros: {
      sun: {
        say: () => 'שמש מעל המישור, וקרני אור אנכיות',
        expand: () => [g('sun', { at: 'SUN' })],
      },
      drop: {
        say: () => 'נקודה P, אנך ממנה למישור, והעקב F (הצל שלה)',
        expand: (a) => [
          g('point', { name: 'P', pos: 'nw' }),
          g('seg', { from: 'P', to: 'F', role: 'muted', dashed: true, width: 2.4, delay: 0.3, tex: a.h }),
          g('point', { name: 'F', role: 'text', delay: 0.8, pos: 'sw' }),
          g('right', { at: 'F', a: 'P', b: 'A', delay: 1 }),
        ],
      },
      segment: {
        say: () => 'קטע PQ באוויר, האנך מ-Q, וההיטל FG על המישור',
        expand: () => [
          g('point', { name: 'Q', pos: 'ne' }),
          g('seg', { from: 'P', to: 'Q', role: 'data', delay: 0.2 }),
          g('seg', { from: 'Q', to: 'G', role: 'muted', dashed: true, width: 2.4, delay: 0.6 }),
          g('point', { name: 'G', role: 'text', delay: 0.9, pos: 'se' }),
          g('seg', { from: 'F', to: 'G', role: 'accent', delay: 1.2, text: 'היטל' }),
        ],
      },
    },
  },

  /** A wall and an open door, hinged on a vertical axis. */
  doorPlanes: {
    view: { kind: 'axo', yaw: -30, pitch: 35 },
    describe: () => 'קיר ודלת פתוחה, והציר של הדלת ביניהם',
    points: () => {
      const d: V3 = [-Math.cos(rad(80)), -Math.sin(rad(80)), 0];
      const h = 3.2;
      const mid: V3 = [0, 0, 1.5];
      const slant = unit3(add3(d, [0, 0, -0.9]));
      return {
        O: [0, 0, 0],
        T: [0, 0, h],
        W1: [-3.4, 0, 0],
        W2: [-3.4, 0, h],
        D1: mul3(d, 3),
        D2: add3(mul3(d, 3), [0, 0, h]),
        M: mid,
        MW: add3(mid, [-2.3, 0, 0]),
        MD: add3(mid, mul3(d, 2.3)),
        MX: add3(mid, mul3(slant, 2.3)),
      };
    },
    base: () => [
      g('poly', { pts: ['O', 'W1', 'W2', 'T'], role: 'data', opacity: 0.12, outline: 'muted' }),
      g('poly', { pts: ['O', 'D1', 'D2', 'T'], role: 'omer', opacity: 0.12, outline: 'muted', delay: 0.3 }),
      g('tag', { near: 'W2', text: 'קיר', role: 'data', pos: 'nw' }),
      g('tag', { near: 'D1', text: 'דלת', role: 'omer', pos: 'sw' }),
    ],
    macros: {
      axis: {
        say: () => 'הציר של הדלת נצבע: ישר החיתוך',
        expand: () => [g('seg', { from: 'O', to: 'T', role: 'result', width: 4 }), g('tag', { near: 'T', text: 'ישר החיתוך', role: 'result', pos: 'ne', dist: 30, delay: 0.3 })],
      },
      point: {
        say: () => 'נקודה M על הציר',
        expand: () => [g('point', { name: 'M', role: 'result', pos: 'e' })],
      },
      door: {
        say: () => 'מ-M: קו על הדלת, מאונך לציר',
        expand: () => [g('seg', { from: 'M', to: 'MD', role: 'accent' }), g('right', { at: 'M', a: 'T', b: 'MD', delay: 0.4 })],
      },
      wall: {
        say: () => 'מ-M: קו על הקיר, מאונך לציר',
        expand: () => [g('seg', { from: 'M', to: 'MW', role: 'data' }), g('right', { at: 'M', a: 'T', b: 'MW', role: 'data', delay: 0.4 })],
      },
      wrong: {
        say: () => 'קו אלכסוני על הדלת (אדום): לא מאונך לציר',
        expand: () => [g('seg', { from: 'M', to: 'MX', role: 'error' }), g('tag', { near: 'MX', text: 'לא מאונך לציר', role: 'error', pos: 's', dist: 24, delay: 0.4 })],
      },
    },
  },

  /** A plane with a line ℓ on it, a point P above it, its foot F, and M on ℓ (three perpendiculars). */
  threePerps: {
    view: { kind: 'axo', yaw: -38, pitch: 30 },
    describe: (p) => `מישור $\\pi$ ובו ישר $\\ell$${p.side ? ', ומקום בצד לשרטוט שטוח' : ''}`.replace(/\$([^$]+)\$/g, (_, t: string) => md(t)),
    points: (p) => {
      const P: V3 = [2.2, 2.3, 3];
      const M: V3 = [2.2, 0, 0];
      const up = mul3(sub3(P, M), 1.12);
      // beside a flat drawing the plane is cut narrower, so the figure can be larger
      const x0 = p.side ? 0.2 : -1;
      const x1 = p.side ? 4.6 : 5.2;
      return {
        F1: [x0, -1.3, 0],
        F2: [x1, -1.3, 0],
        F3: [x1, 3.4, 0],
        F4: [x0, 3.4, 0],
        PI: [x1 - 0.6, 3.0, 0],
        L1: [x0, 0, 0],
        L2: [x1, 0, 0],
        U1: add3([x0, 0, 0], up),
        U2: add3([x1, 0, 0], up),
        P,
        F: [2.2, 2.3, 0],
        M,
      };
    },
    fit: (p) => (p.side ? ['F1', 'F2', 'F3', 'F4', 'P'] : ['F1', 'F2', 'F3', 'F4', 'P', 'U1', 'U2']),
    base: () => [
      g('poly', { pts: ['F1', 'F2', 'F3', 'F4'], role: 'data', opacity: 0.1, outline: 'muted' }),
      g('label', { at: 'PI', tex: '\\pi', role: 'muted', pos: 'c' }),
    ],
    macros: {
      drop: {
        say: () => 'נקודה P מעל המישור, האנך PF, וזווית ישרה ב-F',
        expand: (a) => [
          g('point', { name: 'P', pos: 'n' }),
          g('seg', { from: 'P', to: 'F', role: 'data', delay: 0.3, tex: a.h }),
          g('point', { name: 'F', role: 'text', delay: 0.8, pos: 'e' }),
          g('right', { at: 'F', a: 'P', b: 'M', delay: 1 }),
        ],
      },
      line: {
        say: () => `הישר ${md('\\ell')} במישור`,
        expand: () => [g('seg', { from: 'L1', to: 'L2', role: 'text', width: 3 }), g('label', { at: 'L1', tex: '\\ell', role: 'text', pos: 'w' })],
      },
      fm: {
        say: () => `האנך FM מ-F לישר, זווית ישרה ב-M`,
        expand: (a) => [
          g('point', { name: 'M', role: 'text', pos: 's' }),
          g('seg', { from: 'F', to: 'M', role: 'accent', delay: 0.2, tex: a.d }),
          g('right', { at: 'M', a: 'F', b: 'L2', delay: 0.6 }),
        ],
      },
      pm: {
        say: () => `PM, וגם הוא מאונך ל-${md('\\ell')}`,
        expand: (a) => [g('seg', { from: 'P', to: 'M', role: 'result', tex: a.d }), g('right', { at: 'M', a: 'P', b: 'L1', role: 'result', delay: 0.5 })],
      },
      upper: {
        say: () => `המישור העליון (דרך ${md('\\ell')} ו-P) נצבע`,
        expand: () => [g('poly', { pts: ['L1', 'L2', 'U2', 'U1'], role: 'accent', opacity: 0.12, outline: 'muted' })],
      },
      all: {
        say: () => `P, האנך PF, הישר ${md('\\ell')}, FM ו-PM, עם הזוויות הישרות`,
        expand: (a, props) => [
          ...PRESETS.threePerps.macros.drop.expand({}, props),
          ...PRESETS.threePerps.macros.line.expand({}, props).map((s) => ({ ...s, args: { ...s.args, delay: num(s.args.delay) + 0.6 } })),
          ...PRESETS.threePerps.macros.fm.expand({}, props).map((s) => ({ ...s, args: { ...s.args, delay: num(s.args.delay) + 1.1 } })),
          ...PRESETS.threePerps.macros.pm.expand({}, props).map((s) => ({ ...s, args: { ...s.args, delay: num(s.args.delay) + 1.6 } })),
          ...(a.angle ? [g('angle', { at: 'M', a: 'P', b: 'F', tex: '\\alpha', delay: 2.2 })] : []),
        ],
      },
    },
  },
};

// ---------------------------------------------------------------------------------------------
// The generic steps
// ---------------------------------------------------------------------------------------------

const pts3 = (a: Args, key: string) => strs(a[key]);

const GENERIC: Record<string, (a: Args) => string> = {
  seg: (a) => `קטע ${md(`${a.from}${a.to}`)}${roleName(a.role, 'accent')}${a.tex || a.text ? `, ומעליו ${labelOf(a)}` : ''}`,
  poly: (a) => `${md(pts3(a, 'pts').join(''))} נצבע${roleName(a.role, 'accent')}`,
  right: (a) => `סימן זווית ישרה ב-${md(String(a.at))}`,
  angle: (a) => `קשת זווית ב-${md(String(a.at))}${a.tex ? `: ${md(String(a.tex))}` : ''}`,
  point: (a) => `נקודה ${md(String(a.tex ?? a.name))}`,
  def: (a) => `(נקודת עזר ${a.name})`,
  label: (a) => `כיתוב ${labelOf(a)} ליד ${md(Array.isArray(a.seg) ? strs(a.seg).join('') : String(a.at))}`,
  tag: (a) => `כיתוב ${labelOf(a)}`,
  flat: (a) => `המשולש ${md(pts3(a, 'pts').join(''))} יוצא מהגוף ומשורטט בצד, שטוח${a.right ? `, עם הזווית הישרה ב-${md(String(a.right))}` : ''}`,
  dim: (a) => (a.only ? 'הסימונים הקודמים מתעמעמים' : 'מה שכבר משורטט מתעמעם'),
  reset: () => 'הסימונים נמחקים, הגוף נשאר',
  sun: () => 'שמש וקרני אור',
};

export interface SpaceInfo {
  /** Each point's place in scene units. */
  at: Record<string, P2>;
  scale: number;
}

/** The pieces of a 3D scene after its steps (base drawing at t0). */
export function spaceState(scene: string, props: Args, steps: readonly SceneStep[], t0 = 0): Piece[] {
  return spaceDraw(scene, props, steps, t0).pieces;
}

export function spaceDraw(scene: string, props: Args, steps: readonly SceneStep[], t0 = 0): { pieces: Piece[]; info: SpaceInfo } {
  const preset = PRESETS[scene];
  const list = pieceList();
  if (!preset) return { pieces: [], info: { at: {}, scale: 1 } };
  // a storyboard may open the receding axis (k, angle) to show a base more clearly
  const view: View = { ...preset.view, ...(typeof props.k === 'number' ? { k: props.k } : {}), ...(typeof props.angle === 'number' ? { angle: props.angle } : {}) };
  const P: Record<string, V3> = { ...preset.points(props) };
  const region = props.side ? SIDE : FULL;
  const fitNames = preset.fit?.(props) ?? Object.keys(P);
  const raws = fitNames.map((n) => project(view, P[n]));
  const minX = Math.min(...raws.map((r) => r[0]));
  const maxX = Math.max(...raws.map((r) => r[0]));
  const minY = Math.min(...raws.map((r) => r[1]));
  const maxY = Math.max(...raws.map((r) => r[1]));
  const scale = Math.min(region.width / (maxX - minX || 1), region.height / (maxY - minY || 1)) * num(props.zoom, 1);
  const cx = region.left + region.width / 2;
  const cy = region.top + region.height / 2;
  const mx = (minX + maxX) / 2;
  const my = (minY + maxY) / 2;
  const toScreen = (p: V3): P2 => {
    const r = project(view, p);
    return [cx + (r[0] - mx) * scale, cy - (r[1] - my) * scale];
  };
  const centre: P2 = (() => {
    const s = fitNames.map((n) => toScreen(P[n]));
    return [s.reduce((a, p) => a + p[0], 0) / s.length, s.reduce((a, p) => a + p[1], 0) / s.length];
  })();

  // hidden edges: a segment that lies only on faces turned away from the viewer
  const look = viewDir(view);
  const faces = (preset.faces?.(props) ?? []).map((names) => {
    const v = names.map((n) => P[n]);
    let normal = unit3(cross3(sub3(v[1], v[0]), sub3(v[2], v[0])));
    const solidCentre = Object.values(preset.points(props)).reduce((acc, p) => add3(acc, p), [0, 0, 0] as V3);
    const mid = mul3(solidCentre, 1 / Object.keys(preset.points(props)).length);
    if (dot3(normal, sub3(v[0], mid)) < 0) normal = mul3(normal, -1);
    return { normal, d: dot3(normal, v[0]), visible: dot3(normal, look) < 0 };
  });
  const hidden = (a: V3, b: V3) => {
    const on = faces.filter((f) => Math.abs(dot3(f.normal, a) - f.d) < 1e-6 && Math.abs(dot3(f.normal, b) - f.d) < 1e-6);
    return on.length > 0 && on.every((f) => !f.visible);
  };

  const at = (name: unknown): P2 | undefined => (typeof name === 'string' && P[name] ? toScreen(P[name]) : undefined);
  let baseCount = 0;

  const run = (step: string, a: Args) => {
    const delay = num(a.delay);
    list.group(str(a.group));
    switch (step) {
      case 'seg': {
        const A = P[String(a.from)];
        const B = P[String(a.to)];
        if (!A || !B) return;
        const r = role(a.role, 'accent');
        const plain = r === 'text' || r === 'muted';
        const dashed = typeof a.dashed === 'boolean' ? a.dashed : hidden(A, B);
        const sa = toScreen(A);
        const sb = toScreen(B);
        list.add({ kind: 'line', d: pathOf([sa, sb]), role: r, dashed, width: num(a.width, plain ? 2.2 : 3.4), hi: !plain && !dashed, delay });
        if (a.tex || a.text) {
          const f = num(a.frac, 0.5);
          const [x, y] = segLabelAt(sa, [sa[0] + (sb[0] - sa[0]) * 2 * f, sa[1] + (sb[1] - sa[1]) * 2 * f], centre, num(a.dist, 20), str(a.pos));
          list.add({ kind: 'label', x, y, tex: str(a.tex), text: str(a.text), role: role(a.labelRole, r === 'text' ? 'text' : r), size: num(a.size, 24), delay: delay + 0.35 });
        }
        return;
      }
      case 'poly': {
        const ps = pts3(a, 'pts').map((n) => at(n)).filter((p): p is P2 => !!p);
        if (ps.length < 3) return;
        const r = role(a.role, 'accent');
        list.add({ kind: 'area', d: pathOf(ps, true), role: r, opacity: num(a.opacity, 0.2), delay });
        if (a.outline) list.add({ kind: 'line', d: pathOf(ps, true), role: role(a.outline, 'muted'), width: 1.6, draw: false, delay });
        return;
      }
      case 'right': {
        const V = P[String(a.at)];
        const A = P[String(a.a)];
        const B = P[String(a.b)];
        if (!V || !A || !B) return;
        const s = num(a.size, 14) / scale;
        const u = unit3(sub3(A, V));
        const w = unit3(sub3(B, V));
        const p1 = add3(V, mul3(u, s));
        const p3 = add3(V, mul3(w, s));
        const p2 = add3(p1, mul3(w, s));
        list.add({ kind: 'line', d: pathOf([toScreen(p1), toScreen(p2), toScreen(p3)]), role: role(a.role, 'accent'), width: 2, draw: false, delay });
        return;
      }
      case 'angle': {
        const V = P[String(a.at)];
        const A = P[String(a.a)];
        const B = P[String(a.b)];
        if (!V || !A || !B) return;
        const r3 = num(a.r, 34) / scale;
        const u = unit3(sub3(A, V));
        const b = unit3(sub3(B, V));
        const w = unit3(sub3(b, mul3(u, dot3(b, u))));
        const theta = Math.acos(Math.max(-1, Math.min(1, dot3(u, b))));
        const ptsArc: P2[] = [];
        for (let i = 0; i <= 24; i += 1) {
          const t = (theta * i) / 24;
          ptsArc.push(toScreen(add3(V, add3(mul3(u, r3 * Math.cos(t)), mul3(w, r3 * Math.sin(t))))));
        }
        const r = role(a.role, 'result');
        list.add({ kind: 'line', d: pathOf(ptsArc), role: r, width: 2.6, delay });
        if (a.tex || a.text) {
          const midDir = add3(mul3(u, Math.cos(theta / 2)), mul3(w, Math.sin(theta / 2)));
          const v2 = toScreen(V);
          const m2 = toScreen(add3(V, mul3(midDir, r3)));
          const [x, y] = besides(m2, v2, num(a.dist, 18), str(a.pos));
          list.add({ kind: 'label', x, y, tex: str(a.tex), text: str(a.text), role: r, size: num(a.size, 24), delay: delay + 0.3 });
        }
        return;
      }
      case 'def': {
        const p = pointDef(a, P);
        if (p) P[String(a.name)] = p;
        return;
      }
      case 'point': {
        const p = pointDef(a, P);
        if (!p) return;
        const name = String(a.name);
        P[name] = p;
        const s = toScreen(p);
        const r = role(a.role, 'text');
        if (a.dot !== false) list.add({ kind: 'dot', x: s[0], y: s[1], r: num(a.r, 5.5), role: r === 'text' ? 'data' : r, delay });
        if (a.label !== false) {
          const [x, y] = besides(s, centre, num(a.dist, 20), str(a.pos) ?? preset.labelPos?.[name]);
          list.add({ kind: 'label', x, y, tex: str(a.tex) ?? name, role: r, size: num(a.size, 24), delay: delay + 0.1 });
        }
        return;
      }
      case 'label': {
        const seg = strs(a.seg);
        const r = role(a.role, 'text');
        let xy: P2 | undefined;
        if (seg.length === 2 && at(seg[0]) && at(seg[1])) xy = segLabelAt(at(seg[0])!, at(seg[1])!, centre, num(a.dist, 20), str(a.pos));
        else if (at(a.at)) xy = besides(at(a.at)!, centre, num(a.dist, 20), str(a.pos));
        if (xy) list.add({ kind: 'label', x: xy[0], y: xy[1], tex: str(a.tex), text: str(a.text), role: r, size: num(a.size, 24), delay, anim: 'pop' });
        return;
      }
      case 'tag': {
        const r = role(a.role, 'text');
        let xy: P2 | undefined = pair(a.xy);
        if (!xy && at(a.near)) xy = besides(at(a.near)!, centre, num(a.dist, 22), str(a.pos));
        if (xy) list.add({ kind: 'label', x: xy[0], y: xy[1], tex: str(a.tex), text: str(a.text), role: r, size: num(a.size, 22), delay });
        return;
      }
      case 'sun': {
        const s = at(a.at) ?? [centre[0], 40];
        list.add({ kind: 'dot', x: s[0], y: s[1], r: 15, role: 'result', delay });
        for (let k = 0; k < 8; k += 1) {
          const t = (k * Math.PI) / 4;
          list.add({ kind: 'line', d: pathOf([[s[0] + 21 * Math.cos(t), s[1] + 21 * Math.sin(t)], [s[0] + 30 * Math.cos(t), s[1] + 30 * Math.sin(t)]]), role: 'result', width: 2.4, draw: false, delay: delay + 0.2 });
        }
        for (const dx of [-70, 70]) list.add({ kind: 'line', d: pathOf([[s[0] + dx, s[1] + 26], [s[0] + dx, s[1] + 150]]), role: 'result', dashed: true, width: 1.6, delay: delay + 0.4 });
        return;
      }
      case 'flat': {
        const names = pts3(a, 'pts');
        if (names.length !== 3 || names.some((n) => !P[n])) return;
        flat(names, a, delay);
        return;
      }
      case 'dim': {
        const only = str(a.only);
        for (const p of list.items.slice(baseCount)) if (!only || p.group === only) p.dim = true;
        return;
      }
      case 'reset':
        list.items.splice(baseCount);
        return;
    }
  };

  /** The triangle drawn flat (true shape) in the column on the right, sliding out of the solid. */
  const flat = (names: string[], a: Args, delay: number) => {
    const [n0, n1, n2] = names;
    const rightAt = str(a.right);
    // the corner at the bottom-left is the right angle (or the middle name); the first name goes up
    const corner = rightAt && names.includes(rightAt) ? rightAt : n1;
    const others = names.filter((n) => n !== corner);
    const top = others.includes(n0) ? n0 : others[0];
    const side = others.find((n) => n !== top)!;
    const lUp = len3(sub3(P[top], P[corner]));
    const lSide = len3(sub3(P[side], P[corner]));
    const ang = Math.acos(Math.max(-1, Math.min(1, dot3(unit3(sub3(P[top], P[corner])), unit3(sub3(P[side], P[corner]))))));
    // math coordinates: corner at the origin, top straight up, side at the angle from it
    const local: Record<string, P2> = { [corner]: [0, 0], [top]: [0, lUp], [side]: [lSide * Math.sin(ang), lSide * Math.cos(ang)] };
    const xs = Object.values(local).map((p) => p[0]);
    const ys = Object.values(local).map((p) => p[1]);
    const w = Math.max(...xs) - Math.min(...xs) || 1;
    const h = Math.max(...ys) - Math.min(...ys) || 1;
    const box = INSET;
    const s = Math.min(box.width / w, box.height / h, num(a.maxScale, 1e9));
    const ox = box.left + box.width / 2 - ((Math.max(...xs) + Math.min(...xs)) / 2) * s;
    const oy = box.top + box.height / 2 + ((Math.max(...ys) + Math.min(...ys)) / 2) * s;
    const F: Record<string, P2> = Object.fromEntries(Object.entries(local).map(([k, p]) => [k, [ox + p[0] * s, oy - p[1] * s] as P2]));
    const fc: P2 = [(F[n0][0] + F[n1][0] + F[n2][0]) / 3, (F[n0][1] + F[n1][1] + F[n2][1]) / 3];
    const solid = names.map((n) => toScreen(P[n]));
    const sc: P2 = [(solid[0][0] + solid[1][0] + solid[2][0]) / 3, (solid[0][1] + solid[1][1] + solid[2][1]) / 3];
    const move = { dx: sc[0] - fc[0], dy: sc[1] - fc[1] };
    const tri = [F[n0], F[n1], F[n2]];
    const r = role(a.role, 'accent');
    list.add({ kind: 'area', d: pathOf(tri, true), role: r, opacity: 0.2, delay, move });
    list.add({ kind: 'line', d: pathOf(tri, true), role: 'text', width: 2.6, draw: false, delay, move });
    names.forEach((n, i) => {
      const [x, y] = besides(F[n], fc, 20);
      list.add({ kind: 'label', x, y, tex: n, role: 'text', size: 22, delay: delay + 0.9 + i * 0.05, anim: 'fade' });
    });
    if (rightAt && F[rightAt]) {
      const o = names.filter((n) => n !== rightAt);
      list.add({ kind: 'line', d: rightMark2(F[rightAt], F[o[0]], F[o[1]], 14), role: 'accent', width: 2, draw: false, delay: delay + 1.1 });
    }
    const sides = (a.sides && typeof a.sides === 'object' ? a.sides : {}) as Record<string, unknown>;
    let k = 0;
    for (const [key, tex] of Object.entries(sides)) {
      const [p, q] = splitNames(key, Object.keys(F));
      if (!F[p] || !F[q] || typeof tex !== 'string') continue;
      const [x, y] = segLabelAt(F[p], F[q], fc, 20);
      list.add({ kind: 'label', x, y, tex, role: 'data', size: 24, delay: delay + 1.2 + k * 0.15, anim: 'pop' });
      k += 1;
    }
    const angle = (a.angle && typeof a.angle === 'object' ? a.angle : undefined) as Args | undefined;
    if (angle && F[String(angle.at)]) {
      const v = String(angle.at);
      const o = names.filter((n) => n !== v);
      const arc = arcMark2(F[v], F[o[0]], F[o[1]], 28, 18);
      list.add({ kind: 'line', d: arc.d, role: 'result', width: 2.6, delay: delay + 1.3 });
      if (angle.tex) list.add({ kind: 'label', x: arc.label[0], y: arc.label[1], tex: String(angle.tex), role: 'result', size: 24, delay: delay + 1.5 });
    }
  };

  list.at(t0);
  for (const s of preset.base(props)) run(s.step, s.args);
  baseCount = list.items.length;
  for (const { step, args, t } of steps) {
    list.at(t);
    const macro = preset.macros[step];
    if (macro) for (const s of macro.expand(args, props)) run(s.step, s.args);
    else run(step, args);
  }
  const screen: Record<string, P2> = Object.fromEntries(Object.keys(P).map((n) => [n, toScreen(P[n])]));
  return { pieces: list.items, info: { at: screen, scale } };
}

/** A point from its definition: `at` [x,y,z], `mid` [p,q], `foot` [p,q,r] (from p to line qr), `lerp` [p,q,t], or a known name. */
function pointDef(a: Args, P: Record<string, V3>): V3 | undefined {
  const at = a.at;
  if (Array.isArray(at) && at.length === 3 && at.every((v) => typeof v === 'number')) return at as V3;
  const mid = strs(a.mid);
  if (mid.length === 2 && P[mid[0]] && P[mid[1]]) return mul3(add3(P[mid[0]], P[mid[1]]), 0.5);
  const foot = strs(a.foot);
  if (foot.length === 3 && foot.every((n) => P[n])) {
    const [p, q, r] = foot.map((n) => P[n]);
    const d = unit3(sub3(r, q));
    return add3(q, mul3(d, dot3(sub3(p, q), d)));
  }
  if (Array.isArray(a.lerp) && a.lerp.length === 3) {
    const [p, q, t] = a.lerp as [string, string, number];
    if (P[p] && P[q]) return add3(P[p], mul3(sub3(P[q], P[p]), t));
  }
  return typeof a.name === 'string' ? P[a.name] : undefined;
}

/** "AC'" → ["A", "C'"], given the names that exist. */
function splitNames(key: string, names: string[]): [string, string] {
  for (let i = 1; i < key.length; i += 1) {
    const p = key.slice(0, i);
    const q = key.slice(i);
    if (names.includes(p) && names.includes(q)) return [p, q];
  }
  return [key, key];
}

// ---------------------------------------------------------------------------------------------
// Scene definitions (what the storyboards may ask for)
// ---------------------------------------------------------------------------------------------

function defOf(name: string): SceneDef {
  const preset = PRESETS[name];
  const steps: SceneDef['steps'] = { ...GENERIC };
  for (const [k, m] of Object.entries(preset.macros)) steps[k] = (a) => mdText(m.say(a));
  return { describe: (p) => preset.describe(p), steps };
}

const scenes: Record<string, SceneDef> = Object.fromEntries(Object.keys(PRESETS).map((name) => [name, defOf(name)]));
export const SPACE_SCENES = Object.keys(PRESETS);
export default scenes;
