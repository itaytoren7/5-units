/**
 * Chapter 3 scenes (geometry): constructed figures. Each scene is a figure whose points are
 * computed (midpoints, feet of perpendiculars, intersections, tangent points, circumcentres...),
 * made of named shapes: segments, circles, arcs, filled polygons, angle marks, equal-segment
 * ticks, parallel marks, point names and labels. The storyboard draws shapes by name as they are
 * said (`show`), highlights them (`hi`), dims, restores or removes them.
 *
 * Pure TypeScript: the state is a pure function of (figure, steps). The drawing is in
 * src/videos/board/scenes/ch3.tsx.
 */
import type { Role } from '../storyboard.ts';
import type { SceneStep } from '../board/model.ts';
import { md, mdText, type Args, type SceneDef } from './types.ts';

// ---------------------------------------------------------------------------------------------
// Plane geometry in scene units (560 × 440, y down)
// ---------------------------------------------------------------------------------------------

export interface P {
  x: number;
  y: number;
}
export const pt = (x: number, y: number): P => ({ x, y });
export const add = (a: P, b: P): P => pt(a.x + b.x, a.y + b.y);
export const sub = (a: P, b: P): P => pt(a.x - b.x, a.y - b.y);
export const mul = (a: P, k: number): P => pt(a.x * k, a.y * k);
export const len = (a: P) => Math.hypot(a.x, a.y);
export const dist = (a: P, b: P) => len(sub(a, b));
export const unit = (a: P): P => mul(a, 1 / (len(a) || 1));
export const lerp = (a: P, b: P, t: number): P => pt(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
export const mid = (a: P, b: P) => lerp(a, b, 0.5);
const RAD = Math.PI / 180;
/** The point at distance r from c in the direction `deg` (counter-clockwise from east, as on paper). */
export const polar = (c: P, r: number, deg: number): P => pt(c.x + r * Math.cos(deg * RAD), c.y - r * Math.sin(deg * RAD));
/** The direction from a to b, in degrees counter-clockwise from east (as on paper). */
export const dirDeg = (a: P, b: P) => Math.atan2(-(b.y - a.y), b.x - a.x) / RAD;
/** The angle at v between the rays to a and to b, in degrees (0..180). */
export function angleAt(v: P, a: P, b: P): number {
  const u = unit(sub(a, v));
  const w = unit(sub(b, v));
  return Math.acos(Math.max(-1, Math.min(1, u.x * w.x + u.y * w.y))) / RAD;
}
/** The foot of the perpendicular from p to the line ab. */
export function foot(p: P, a: P, b: P): P {
  const d = sub(b, a);
  const t = ((p.x - a.x) * d.x + (p.y - a.y) * d.y) / (d.x * d.x + d.y * d.y);
  return lerp(a, b, t);
}
/** Where the lines a1a2 and b1b2 meet. */
export function meet(a1: P, a2: P, b1: P, b2: P): P {
  const d1 = sub(a2, a1);
  const d2 = sub(b2, b1);
  const den = d1.x * d2.y - d1.y * d2.x;
  const t = ((b1.x - a1.x) * d2.y - (b1.y - a1.y) * d2.x) / den;
  return add(a1, mul(d1, t));
}
export function circumcenter(a: P, b: P, c: P): P {
  const ma = mid(a, b);
  const mb = mid(b, c);
  return meet(ma, add(ma, pt(b.y - a.y, a.x - b.x)), mb, add(mb, pt(c.y - b.y, b.x - c.x)));
}
export function incenter(a: P, b: P, c: P): P {
  const la = dist(b, c);
  const lb = dist(a, c);
  const lc = dist(a, b);
  const s = la + lb + lc;
  return pt((la * a.x + lb * b.x + lc * c.x) / s, (la * a.y + lb * b.y + lc * c.y) / s);
}
/** The points where the line through p in direction d meets the circle (c, r), nearest first. */
export function circleLine(c: P, r: number, p: P, d: P): P[] {
  const u = unit(d);
  const f = sub(p, c);
  const b = f.x * u.x + f.y * u.y;
  const disc = b * b - (f.x * f.x + f.y * f.y - r * r);
  if (disc < 0) return [];
  const s = Math.sqrt(disc);
  return [-b - s, -b + s].sort((x, y) => Math.abs(x) - Math.abs(y)).map((t) => add(p, mul(u, t)));
}
/** A vertex from its two sides: the third vertex of the triangle on base b→c with |ab| = sb and |ac| = sc, on the left of b→c as seen on screen (above a base drawn left to right). */
export function apex(b: P, c: P, sb: number, sc: number): P {
  const base = dist(b, c);
  const x = (sb * sb - sc * sc + base * base) / (2 * base);
  const h = Math.sqrt(Math.max(0, sb * sb - x * x));
  const u = unit(sub(c, b));
  return add(add(b, mul(u, x)), mul(pt(u.y, -u.x), h));
}

// ---------------------------------------------------------------------------------------------
// Shapes and figures
// ---------------------------------------------------------------------------------------------

export type El =
  | { k: 'seg'; a: P; b: P; dashed?: boolean; w?: number }
  | { k: 'path'; d: string; dashed?: boolean; w?: number; draw?: boolean }
  | { k: 'circle'; c: P; r: number; dashed?: boolean; w?: number }
  /** An arc of a circle, counter-clockwise (as on paper) from `from` to `to`, in degrees. */
  | { k: 'arc'; c: P; r: number; from: number; to: number; dashed?: boolean; w?: number }
  | { k: 'fill'; pts: P[]; opacity?: number }
  /** The angle at v between the rays to a and b: arcs (or a right-angle square), a light wedge, a label on the bisector. */
  | { k: 'angle'; v: P; a: P; b: P; r?: number; arcs?: number; right?: boolean; label?: string; lr?: number; size?: number }
  /** Equal-segment ticks across the middle of ab. */
  | { k: 'ticks'; a: P; b: P; n?: number }
  /** Parallel marks (arrowheads) on ab, pointing from a to b. */
  | { k: 'par'; a: P; b: P; n?: number }
  /** A point: a dot and its name (KaTeX), the name placed in direction `at` (degrees) or away from the figure's centre. */
  | { k: 'pt'; p: P; name?: string; at?: number; dot?: boolean; size?: number }
  | { k: 'tex'; p: P; tex: string; size?: number }
  /** Hebrew text (with inline `$math$`). */
  | { k: 'he'; p: P; text: string; size?: number }
  /** A label beside segment ab: `off` scene units along its normal (positive = left of a→b as seen on screen). */
  | { k: 'side'; a: P; b: P; tex: string; off?: number; size?: number }
  /** A dimension line beside ab (offset `off` along the normal, with end bars) and its label. */
  | { k: 'dim'; a: P; b: P; tex: string; off: number; size?: number };

export type Shape = El & { role?: Role; /** How it reads in the storyboard table. */ he?: string };

export interface Fig {
  els: Record<string, Shape>;
  /** Shapes drawn when the scene appears. */
  initial?: string[];
  /** Point names are placed away from this point (default: the middle of the named points). */
  center?: P;
}

export interface FigDef {
  /** What the scene shows, in Hebrew, for the table. */
  title: string;
  build: (props: Args) => Fig;
}

export function defaultRole(s: Shape): Role {
  if (s.role) return s.role;
  switch (s.k) {
    case 'fill':
    case 'tex':
    case 'side':
    case 'dim':
      return 'data';
    case 'angle':
    case 'ticks':
    case 'par':
      return 'accent';
    case 'he':
      return 'muted';
    default:
      return 'text';
  }
}

/** The left normal of a→b as seen on screen (for a segment drawn left to right: up). */
export function normal(a: P, b: P): P {
  const d = unit(sub(b, a));
  return pt(d.y, -d.x);
}

/** The middle of the figure's named points (where point names are placed away from). */
export function figCenter(fig: Fig): P {
  if (fig.center) return fig.center;
  const pts = Object.values(fig.els).flatMap((s) => (s.k === 'pt' ? [s.p] : []));
  if (!pts.length) return pt(280, 220);
  return mul(pts.reduce(add, pt(0, 0)), 1 / pts.length);
}

// ---------------------------------------------------------------------------------------------
// State: which shapes are on the board, since when, in which colour
// ---------------------------------------------------------------------------------------------

export interface Shown {
  name: string;
  shape: Shape;
  /** The step that drew it, and the delay of its entrance after that step. */
  t: number;
  delay: number;
  role: Role;
  hi: boolean;
  /** Changes when the shape is drawn again after being removed (so its entrance plays again). */
  key: string;
}

/** Seconds between shapes drawn by one step. */
export const SHOW_GAP = 0.3;

/** The names a step's `items` stand for: space-separated names; `x*` = every name starting with x; `*` = everything shown. */
export function expandItems(items: unknown, names: readonly string[]): string[] {
  const words = Array.isArray(items) ? items.map(String) : typeof items === 'string' ? items.split(/\s+/).filter(Boolean) : [];
  return words.flatMap((w) => (w.endsWith('*') ? names.filter((n) => n.startsWith(w.slice(0, -1))) : [w]));
}

export function figureState(fig: Fig, t0: number, steps: readonly SceneStep[]): Shown[] {
  const on = new Map<string, Shown>();
  const draw = (name: string, t: number, delay: number, role?: Role) => {
    const shape = fig.els[name];
    if (!shape) return;
    const old = on.get(name);
    if (old) {
      if (role) on.set(name, { ...old, role });
      return;
    }
    on.set(name, { name, shape, t, delay, role: role ?? defaultRole(shape), hi: false, key: `${name}@${t}` });
  };
  (fig.initial ?? []).forEach((name, i) => draw(name, t0, i * 0.08));
  for (const { step, args, t } of steps) {
    const all = step === 'show' ? Object.keys(fig.els) : [...on.keys()];
    const names = expandItems(args.items, all);
    const role = typeof args.role === 'string' ? (args.role as Role) : undefined;
    const gap = typeof args.gap === 'number' ? args.gap : SHOW_GAP;
    const delay = typeof args.delay === 'number' ? args.delay : 0;
    switch (step) {
      case 'show':
        names.forEach((name, i) => draw(name, t, delay + i * gap, role));
        break;
      case 'hide':
        for (const name of names) on.delete(name);
        break;
      case 'hi':
      case 'dim':
      case 'plain':
        for (const name of names) {
          const s = on.get(name);
          if (!s) continue;
          if (step === 'hi') on.set(name, { ...s, role: role ?? 'accent', hi: true });
          else if (step === 'dim') on.set(name, { ...s, role: 'muted', hi: false });
          else on.set(name, { ...s, role: defaultRole(s.shape), hi: false });
        }
        break;
    }
  }
  return [...on.values()];
}

// ---------------------------------------------------------------------------------------------
// Shape makers
// ---------------------------------------------------------------------------------------------

type Opt<K extends El['k']> = Partial<Omit<Extract<El, { k: K }>, 'k'>> & { role?: Role; he?: string };
const seg = (a: P, b: P, o: Opt<'seg'> = {}): Shape => ({ k: 'seg', a, b, ...o });
const circle = (c: P, r: number, o: Opt<'circle'> = {}): Shape => ({ k: 'circle', c, r, ...o });
const arc = (c: P, r: number, from: number, to: number, o: Opt<'arc'> = {}): Shape => ({ k: 'arc', c, r, from, to, ...o });
const fill = (pts: P[], o: Opt<'fill'> = {}): Shape => ({ k: 'fill', pts, ...o });
const ang = (v: P, a: P, b: P, o: Opt<'angle'> = {}): Shape => ({ k: 'angle', v, a, b, ...o });
const right = (v: P, a: P, b: P, o: Opt<'angle'> = {}): Shape => ({ k: 'angle', v, a, b, right: true, ...o });
const ticks = (a: P, b: P, n = 1, o: Opt<'ticks'> = {}): Shape => ({ k: 'ticks', a, b, n, ...o });
const par = (a: P, b: P, n = 1, o: Opt<'par'> = {}): Shape => ({ k: 'par', a, b, n, ...o });
const dot = (p: P, name?: string, o: Opt<'pt'> = {}): Shape => ({ k: 'pt', p, name, ...o });
const tex = (p: P, t: string, o: Opt<'tex'> = {}): Shape => ({ k: 'tex', p, tex: t, ...o });
const he = (p: P, text: string, o: Opt<'he'> = {}): Shape => ({ k: 'he', p, text, ...o });
const side = (a: P, b: P, t: string, off = 22, o: Opt<'side'> = {}): Shape => ({ k: 'side', a, b, tex: t, off, ...o });
const dim = (a: P, b: P, t: string, off: number, o: Opt<'dim'> = {}): Shape => ({ k: 'dim', a, b, tex: t, off, ...o });

/** The sides of a polygon named by its vertices: `{ AB: seg(A, B), BC: ..., CA: ... }`. */
function sides(names: string, pts: P[], o: Opt<'seg'> = {}, suffix = ''): Record<string, Shape> {
  const out: Record<string, Shape> = {};
  pts.forEach((p, i) => {
    const j = (i + 1) % pts.length;
    out[`${names[i]}${names[j]}${suffix}`] = seg(p, pts[j], o);
  });
  return out;
}

/** Turns v about the origin by deg, counter-clockwise as seen on screen. */
function turn(v: P, deg: number): P {
  const c = Math.cos(deg * RAD);
  const s = Math.sin(deg * RAD);
  return pt(v.x * c + v.y * s, -v.x * s + v.y * c);
}

// ---------------------------------------------------------------------------------------------
// The figures
// ---------------------------------------------------------------------------------------------

export const FIGS: Record<string, FigDef> = {
  // ------------------------------------------------------------------- 3א: triangles
  /** The angle sum through a parallel line, the exterior angle, the largest side and angle. */
  triAngleSum: {
    title: 'משולש $ABC$ וזוויותיו $\\alpha, \\beta, \\gamma$',
    build: () => {
      const A = pt(200, 150);
      const B = pt(70, 370);
      const C = pt(470, 370);
      const L = pt(40, 150);
      const R = pt(520, 150);
      const X = pt(548, 370);
      return {
        initial: ['AB', 'BC', 'CA', 'A', 'B', 'C', 'aA', 'aB', 'aC'],
        els: {
          ...sides('ABC', [A, B, C]),
          A: dot(A, 'A', { at: 60 }),
          B: dot(B, 'B'),
          C: dot(C, 'C', { at: -60 }),
          aA: ang(A, B, C, { label: '\\alpha', role: 'data' }),
          aB: ang(B, C, A, { label: '\\beta', role: 'omer' }),
          aC: ang(C, A, B, { label: '\\gamma', role: 'result', r: 40 }),
          par: seg(L, R, { dashed: true, role: 'muted', he: 'ישר דרך $A$ המקביל ל-$BC$' }),
          cB: ang(A, L, B, { label: '\\beta', role: 'omer', he: 'זווית $\\beta$ ליד $A$ (מתחלפות)' }),
          cC: ang(A, C, R, { label: '\\gamma', role: 'result', r: 40, he: 'זווית $\\gamma$ ליד $A$ (מתחלפות)' }),
          sum: tex(pt(200, 64), '\\beta + \\alpha + \\gamma = 180^\\circ', { role: 'accent', size: 28 }),
          ext: seg(C, X, { dashed: true, role: 'muted', he: 'המשך הצלע $BC$' }),
          aExt: ang(C, X, A, { label: '\\alpha + \\beta', role: 'accent', r: 26, lr: 64, he: 'הזווית החיצונית $\\alpha + \\beta$' }),
        },
      };
    },
  },

  /** An isosceles triangle: base angles, and the altitude that is also the median and the bisector. */
  isoscelesTri: {
    title: 'משולש שווה שוקיים $AB = AC$',
    build: () => {
      const A = pt(280, 60);
      const B = pt(120, 380);
      const C = pt(440, 380);
      const D = mid(B, C);
      return {
        initial: ['AB', 'BC', 'CA', 'A', 'B', 'C', 'tAB', 'tAC'],
        els: {
          ...sides('ABC', [A, B, C]),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          tAB: ticks(A, B, 1),
          tAC: ticks(A, C, 1),
          aB: ang(B, C, A, { r: 36 }),
          aC: ang(C, A, B, { r: 36 }),
          AD: seg(A, D, { role: 'result', w: 3.4, he: 'הקטע $AD$' }),
          D: dot(D, 'D', { at: -90 }),
          rD: right(D, C, A, { role: 'result' }),
          tBD: ticks(B, D, 2, { role: 'result' }),
          tDC: ticks(D, C, 2, { role: 'result' }),
          aA1: ang(A, B, D, { r: 52, role: 'result' }),
          aA2: ang(A, D, C, { r: 58, role: 'result' }),
        },
      };
    },
  },

  /** Two congruent triangles, with the marks of each congruence theorem. */
  congruentPair: {
    title: 'שני משולשים חופפים $ABC$ ו-$A\'B\'C\'$',
    build: () => {
      const shape = [pt(0, 0), pt(190, 0), pt(62, -165)];
      const t1 = shape.map((p) => add(p, pt(30, 330)));
      const t2 = shape.map((p) => add(turn(p, 16), pt(320, 360)));
      const els: Record<string, Shape> = {};
      [t1, t2].forEach(([A, B, C], i) => {
        const n = i + 1;
        const q = i ? "'" : '';
        Object.assign(els, sides('ABC', [A, B, C], {}, String(n)), {
          [`A${n}`]: dot(A, `A${q}`),
          [`B${n}`]: dot(B, `B${q}`),
          [`C${n}`]: dot(C, `C${q}`),
          [`tAB${n}`]: ticks(A, B, 1, { role: 'data' }),
          [`tAC${n}`]: ticks(A, C, 2, { role: 'data' }),
          [`tBC${n}`]: ticks(B, C, 3, { role: 'data' }),
          [`aA${n}`]: ang(A, B, C, { r: 34, arcs: 1 }),
          [`aB${n}`]: ang(B, C, A, { r: 30, arcs: 2 }),
          [`aC${n}`]: ang(C, A, B, { r: 30, arcs: 3 }),
        });
      });
      els.cong = tex(pt(280, 56), '\\triangle ABC \\cong \\triangle A\'B\'C\'', { role: 'result', size: 28 });
      return { initial: ['AB1', 'BC1', 'CA1', 'A1', 'B1', 'C1', 'AB2', 'BC2', 'CA2', 'A2', 'B2', 'C2'], els };
    },
  },

  /** The midsegment of a triangle, then of a trapezoid. */
  midsegment: {
    title: 'קטע אמצעים במשולש ובטרפז',
    build: () => {
      const A = pt(250, 60);
      const B = pt(70, 380);
      const C = pt(490, 380);
      const D = mid(A, B);
      const E = mid(A, C);
      // the trapezoid
      const Q1 = pt(185, 110);
      const Q2 = pt(385, 110);
      const Q3 = pt(510, 370);
      const Q4 = pt(50, 370);
      const M1 = mid(Q4, Q1);
      const M2 = mid(Q3, Q2);
      return {
        initial: ['AB', 'BC', 'CA', 'A', 'B', 'C'],
        els: {
          ...sides('ABC', [A, B, C]),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          D: dot(D, 'D'),
          E: dot(E, 'E'),
          tAD: ticks(A, D, 1),
          tDB: ticks(D, B, 1),
          tAE: ticks(A, E, 2),
          tEC: ticks(E, C, 2),
          DE: seg(D, E, { role: 'accent', w: 3.4 }),
          pDE: par(D, E, 1, { role: 'data' }),
          pBC: par(B, C, 1, { role: 'data' }),
          lBC: side(C, B, 'a', 26),
          lDE: side(D, E, '\\tfrac{a}{2}', 26, { role: 'accent' }),
          zTop: seg(Q1, Q2, { he: 'הבסיס העליון של הטרפז' }),
          zBot: seg(Q4, Q3, { he: 'הבסיס התחתון של הטרפז' }),
          zL: seg(Q4, Q1, { he: 'שוק' }),
          zR: seg(Q3, Q2, { he: 'שוק' }),
          zt1: ticks(Q4, M1, 1),
          zt2: ticks(M1, Q1, 1),
          zt3: ticks(Q3, M2, 2),
          zt4: ticks(M2, Q2, 2),
          zMid: seg(M1, M2, { role: 'accent', w: 3.4, he: 'קטע האמצעים של הטרפז' }),
          zp1: par(Q1, Q2, 1, { role: 'data' }),
          zp2: par(M1, M2, 1, { role: 'data' }),
          zp3: par(Q4, Q3, 1, { role: 'data' }),
          zA: side(Q1, Q2, 'a', 24),
          zB: side(Q3, Q4, 'b', 26),
          zM: side(M1, M2, '\\dfrac{a+b}{2}', 34, { role: 'accent' }),
        },
      };
    },
  },

  /** Thales: parallel lines cut the arms of an angle in proportional segments. */
  thalesLines: {
    title: 'זווית $A$ ושני ישרים מקבילים $DE \\parallel BC$',
    build: () => {
      const A = pt(250, 50);
      const B = pt(85, 360);
      const C = pt(495, 360);
      const D = lerp(A, B, 0.58);
      const E = lerp(A, C, 0.58);
      return {
        initial: ['rB', 'rC', 'A'],
        els: {
          rB: seg(A, lerp(A, B, 1.13), { he: 'שוק הזווית' }),
          rC: seg(A, lerp(A, C, 1.13), { he: 'שוק הזווית' }),
          A: dot(A, 'A', { at: 90 }),
          D: dot(D, 'D', { at: 160 }),
          E: dot(E, 'E', { at: 20 }),
          B: dot(B, 'B', { at: 180 }),
          C: dot(C, 'C', { at: 0 }),
          DE: seg(lerp(D, E, -0.12), lerp(D, E, 1.12), { role: 'text', he: 'הישר $DE$' }),
          BC: seg(lerp(B, C, -0.08), lerp(B, C, 1.08), { role: 'text', he: 'הישר $BC$' }),
          pDE: par(D, E, 1),
          pBC: par(B, C, 1),
          AD: seg(A, D, { role: 'data', w: 5 }),
          DB: seg(D, B, { role: 'result', w: 5 }),
          AE: seg(A, E, { role: 'data', w: 5 }),
          EC: seg(E, C, { role: 'result', w: 5 }),
        },
      };
    },
  },

  /** The angle bisector theorem: AB = 6, AC = 9, BC = 10, so BD = 4, DC = 6. */
  bisectorSplit: {
    title: 'משולש עם $AB = 6,\\; AC = 9,\\; BC = 10$',
    build: () => {
      const s = 44;
      const B = pt(60, 360);
      const C = pt(60 + 10 * s, 360);
      const A = apex(B, C, 6 * s, 9 * s);
      const D = lerp(B, C, 0.4);
      return {
        initial: ['AB', 'BC', 'CA', 'A', 'B', 'C'],
        els: {
          ...sides('ABC', [A, B, C]),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          l6: side(B, A, '6', 22),
          l9: side(A, C, '9', 22),
          l10: dim(C, B, '10', 52, { role: 'data' }),
          AD: seg(A, D, { role: 'accent', w: 3.2, he: 'חוצה הזווית $AD$' }),
          D: dot(D, 'D', { at: -90 }),
          a1: ang(A, B, D, { r: 44 }),
          a2: ang(A, D, C, { r: 50 }),
          BD: seg(B, D, { role: 'result', w: 5 }),
          DC: seg(D, C, { role: 'result', w: 5 }),
          lBD: side(B, D, 'BD = 4', 24, { role: 'result' }),
          lDC: side(D, C, 'DC = 6', 24, { role: 'result' }),
        },
      };
    },
  },

  /** Two similar triangles ABC ~ DEF with k = 1.5 (sides 4, 5, 6 and 6, 7.5, 9). */
  similarPair: {
    title: 'משולשים דומים $ABC \\sim DEF$',
    build: () => {
      const s1 = 30;
      const B = pt(30, 350);
      const C = pt(30 + 6 * s1, 350);
      const A = apex(B, C, 4 * s1, 5 * s1);
      const s2 = 44;
      const E = pt(250, 372);
      const F = pt(250 + 6 * s2, 372);
      const D = apex(E, F, 4 * s2, 5 * s2);
      return {
        initial: ['AB', 'BC', 'CA', 'DE', 'EF', 'FD', 'A', 'B', 'C', 'D', 'E', 'F'],
        els: {
          ...sides('ABC', [A, B, C]),
          ...sides('DEF', [D, E, F]),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          D: dot(D, 'D'),
          E: dot(E, 'E'),
          F: dot(F, 'F'),
          aA: ang(A, B, C, { r: 24, role: 'data' }),
          aB: ang(B, C, A, { r: 26, arcs: 2, role: 'data' }),
          aC: ang(C, A, B, { r: 30, arcs: 3, role: 'data' }),
          aD: ang(D, E, F, { r: 30, role: 'data' }),
          aE: ang(E, F, D, { r: 32, arcs: 2, role: 'data' }),
          aF: ang(F, D, E, { r: 38, arcs: 3, role: 'data' }),
          lAB: side(B, A, '4', 20),
          lAC: side(A, C, '5', 20),
          lBC: side(C, B, '6', 24),
          lDE: side(E, D, '6', 20),
          lDF: side(D, F, '7.5', 24),
          lEF: side(F, E, '9', 24),
        },
      };
    },
  },

  /** Where equal angles come from: vertical angles, a common angle, parallels, inscribed angles. */
  angleSources: {
    title: 'ארבעה מקורות לזוויות שוות',
    build: () => {
      const els: Record<string, Shape> = {};
      // 1 (top right): vertical angles
      const O1 = pt(415, 100);
      els.q1_l1 = seg(pt(325, 50), pt(505, 150), { he: 'שני ישרים נחתכים' });
      els.q1_l2 = seg(pt(325, 150), pt(505, 50), { he: 'שני ישרים נחתכים' });
      els.q1_a1 = ang(O1, pt(325, 50), pt(325, 150), { r: 30 });
      els.q1_a2 = ang(O1, pt(505, 50), pt(505, 150), { r: 30 });
      els.q1_t = he(pt(415, 185), 'קודקודיות', { role: 'text', size: 22 });
      // 2 (top left): a common angle
      const V = pt(40, 150);
      const P1 = pt(240, 45);
      const P2 = pt(245, 150);
      els.q2_r1 = seg(V, P1, { he: 'משולש גדול ובתוכו משולש קטן' });
      els.q2_r2 = seg(V, P2, { he: 'משולש גדול ובתוכו משולש קטן' });
      els.q2_s1 = seg(P1, P2, { he: 'משולש גדול ובתוכו משולש קטן' });
      els.q2_s2 = seg(lerp(V, P1, 0.55), lerp(V, P2, 0.7), { he: 'משולש גדול ובתוכו משולש קטן' });
      els.q2_a = ang(V, P1, P2, { r: 40 });
      els.q2_t = he(pt(145, 185), 'זווית משותפת', { role: 'text', size: 22 });
      // 3 (bottom right): parallels and a transversal
      const y1 = 265;
      const y2 = 335;
      const T1 = pt(455, y1);
      const T2 = pt(385, y2);
      els.q3_p1 = seg(pt(325, y1), pt(510, y1), { he: 'שני ישרים מקבילים וחותך' });
      els.q3_p2 = seg(pt(325, y2), pt(510, y2), { he: 'שני ישרים מקבילים וחותך' });
      els.q3_m1 = par(pt(325, y1), pt(375, y1), 1, { role: 'muted' });
      els.q3_m2 = par(pt(325, y2), pt(375, y2), 1, { role: 'muted' });
      els.q3_tr = seg(lerp(T1, T2, -0.45), lerp(T1, T2, 1.45), { he: 'שני ישרים מקבילים וחותך' });
      els.q3_a1 = ang(T1, pt(325, y1), T2, { r: 26 });
      els.q3_a2 = ang(T2, pt(510, y2), T1, { r: 26 });
      els.q3_t = he(pt(415, 395), 'מתחלפות ומתאימות', { role: 'text', size: 22 });
      // 4 (bottom left): inscribed angles on the same arc
      const O4 = pt(140, 300);
      const r4 = 62;
      const IA = polar(O4, r4, 220);
      const IB = polar(O4, r4, 320);
      const I1 = polar(O4, r4, 125);
      const I2 = polar(O4, r4, 60);
      els.q4_c = circle(O4, r4, { role: 'muted', he: 'מעגל ושתי זוויות היקפיות' });
      els.q4_arc = arc(O4, r4, 220, 320, { role: 'accent', w: 4.5, he: 'הקשת' });
      els.q4_1a = seg(I1, IA, { he: 'זווית היקפית' });
      els.q4_1b = seg(I1, IB, { he: 'זווית היקפית' });
      els.q4_2a = seg(I2, IA, { he: 'זווית היקפית' });
      els.q4_2b = seg(I2, IB, { he: 'זווית היקפית' });
      els.q4_a1 = ang(I1, IA, IB, { r: 20 });
      els.q4_a2 = ang(I2, IA, IB, { r: 20 });
      els.q4_t = he(pt(140, 395), 'היקפיות על אותה קשת', { role: 'text', size: 22 });
      return { els };
    },
  },

  /** Similarity ratio k = 2: sides and heights double, the area is four copies. */
  simRatio: {
    title: 'משולש קטן, ומשולש דומה לו פי 2',
    build: () => {
      const B = pt(30, 360);
      const C = pt(170, 360);
      const A = pt(80, 250);
      const k = 2;
      const B2 = pt(250, 360);
      const C2 = add(B2, mul(sub(C, B), k));
      const A2 = add(B2, mul(sub(A, B), k));
      const H = foot(A, B, C);
      const H2 = foot(A2, B2, C2);
      const mAB = mid(A2, B2);
      const mAC = mid(A2, C2);
      const mBC = mid(B2, C2);
      const centroid = (...ps: P[]) => mul(ps.reduce(add, pt(0, 0)), 1 / ps.length);
      return {
        initial: ['s', 'S2'],
        els: {
          s: { k: 'path', d: `M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} Z`, he: 'המשולש הקטן' },
          S2: { k: 'path', d: `M ${A2.x} ${A2.y} L ${B2.x} ${B2.y} L ${C2.x} ${C2.y} Z`, he: 'המשולש הגדול' },
          la: side(C, B, 'a', 24),
          la2: side(C2, B2, '2a', 26),
          h: seg(A, H, { dashed: true, role: 'accent', he: 'גובה $h$' }),
          h2: seg(A2, H2, { dashed: true, role: 'accent', he: 'גובה $2h$' }),
          rh: right(H, C, A, { role: 'accent' }),
          rh2: right(H2, C2, A2, { role: 'accent' }),
          lh: tex(add(mid(A, H), pt(-16, 0)), 'h', { role: 'accent' }),
          lh2: tex(add(mid(A2, H2), pt(-24, 0)), '2h', { role: 'accent' }),
          f: fill([A, B, C], { role: 'result', he: 'שטח המשולש הקטן $S$' }),
          lf: tex(add(centroid(A, B, C), pt(28, 10)), 'S', { role: 'result' }),
          t1: fill([A2, mAB, mAC], { role: 'result', he: 'עותק 1' }),
          t2: fill([mAB, B2, mBC], { role: 'result', he: 'עותק 2' }),
          t3: fill([mAC, mBC, C2], { role: 'result', he: 'עותק 3' }),
          t4: fill([mAB, mBC, mAC], { role: 'accent', he: 'עותק 4 (הפוך)' }),
          l1: tex(centroid(A2, mAB, mAC), 'S', { role: 'result' }),
          l2: tex(centroid(mAB, B2, mBC), 'S', { role: 'result' }),
          l3: tex(centroid(mAC, mBC, C2), 'S', { role: 'result' }),
          l4: tex(centroid(mAB, mBC, mAC), 'S', { role: 'accent' }),
          mid: { k: 'path', d: `M ${mAB.x} ${mAB.y} L ${mAC.x} ${mAC.y} L ${mBC.x} ${mBC.y} Z`, role: 'muted', he: 'קטעי האמצעים' },
          tot: tex(pt(405, 140), '4S', { role: 'result', size: 32 }),
        },
      };
    },
  },

  /** The bagrut example: DE ∥ BC, AD = 4, DB = 2, area ABC = 45. */
  trapezoidArea: {
    title: 'משולש $ABC$ ובו $DE \\parallel BC$',
    build: () => {
      const A = pt(270, 45);
      const B = pt(60, 385);
      const C = pt(500, 385);
      const D = lerp(A, B, 2 / 3);
      const E = lerp(A, C, 2 / 3);
      const centroid = (...ps: P[]) => mul(ps.reduce(add, pt(0, 0)), 1 / ps.length);
      return {
        initial: ['AD', 'DB', 'AE', 'EC', 'BC', 'DE', 'A', 'B', 'C', 'D', 'E', 'l4', 'l2', 'pDE', 'pBC'],
        els: {
          AD: seg(A, D),
          DB: seg(D, B),
          AE: seg(A, E),
          EC: seg(E, C),
          BC: seg(B, C),
          DE: seg(D, E),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          D: dot(D, 'D', { at: 180 }),
          E: dot(E, 'E', { at: 0 }),
          l4: side(D, A, '4', 22),
          l2: side(B, D, '2', 22),
          pDE: par(D, E, 1, { role: 'muted' }),
          pBC: par(B, C, 1, { role: 'muted' }),
          aA: ang(A, B, C, { r: 40, role: 'data' }),
          aD: ang(D, A, E, { r: 30, arcs: 2 }),
          aB: ang(B, A, C, { r: 30, arcs: 2 }),
          fADE: fill([A, D, E], { role: 'data', he: 'המשולש $ADE$' }),
          fTrap: fill([D, B, C, E], { role: 'result', he: 'הטרפז $DECB$' }),
          s20: tex(add(centroid(A, D, E), pt(0, 12)), 'S = 20', { role: 'data', size: 28 }),
          s25: tex(pt(280, 335), 'S = 25', { role: 'result', size: 28 }),
        },
      };
    },
  },

  /** The recipe for AB·CD = EF·GH: one triangle with AB and GH, another with EF and CD. */
  productHunt: {
    title: 'שני משולשים: באחד $AB, GH$ ובשני $EF, CD$',
    build: () => {
      const P1 = pt(30, 340);
      const P2 = pt(200, 340);
      const P3 = pt(90, 190);
      const k = 1.3;
      const o = pt(300, 365);
      const Q1 = o;
      const Q2 = add(o, mul(sub(P2, P1), k));
      const Q3 = add(o, mul(sub(P3, P1), k));
      return {
        els: {
          t1: { k: 'path', d: `M ${P1.x} ${P1.y} L ${P2.x} ${P2.y} L ${P3.x} ${P3.y} Z`, he: 'משולש ראשון' },
          t2: { k: 'path', d: `M ${Q1.x} ${Q1.y} L ${Q2.x} ${Q2.y} L ${Q3.x} ${Q3.y} Z`, he: 'משולש שני' },
          AB: seg(P1, P2, { role: 'data', w: 4.5 }),
          GH: seg(P1, P3, { role: 'accent', w: 4.5 }),
          EF: seg(Q1, Q2, { role: 'data', w: 4.5 }),
          CD: seg(Q1, Q3, { role: 'accent', w: 4.5 }),
          lAB: side(P2, P1, 'AB', 26, { size: 26 }),
          lGH: side(P1, P3, 'GH', 28, { role: 'accent', size: 26 }),
          lEF: side(Q2, Q1, 'EF', 26, { size: 26 }),
          lCD: side(Q1, Q3, 'CD', 28, { role: 'accent', size: 26 }),
          sim: tex(pt(232, 232), '\\sim', { role: 'result', size: 44 }),
        },
      };
    },
  },

  /** A proof written as a table of claims and reasons. */
  proofTable: {
    title: 'טבלת טענה ונימוק',
    build: () => {
      const L = 20;
      const R = 540;
      const X = 300;
      const rows = [50, 110, 200, 290, 380];
      const els: Record<string, Shape> = {
        grid: {
          k: 'path',
          draw: false,
          role: 'muted',
          d: [`M ${L} ${rows[0]} H ${R} V ${rows[4]} H ${L} Z`, ...rows.slice(1, 4).map((y) => `M ${L} ${y} H ${R}`), `M ${X} ${rows[0]} V ${rows[4]}`].join(' '),
          he: 'טבלה',
        },
        hC: he(pt((X + R) / 2, 80), 'טענה', { role: 'muted', size: 24 }),
        hR: he(pt((L + X) / 2, 80), 'נימוק', { role: 'muted', size: 24 }),
        c1: tex(pt((X + R) / 2, 155), 'DE \\parallel BC', { role: 'text', size: 26 }),
        r1bad: he(pt((L + X) / 2, 136), 'נראה מקביל בשרטוט', { role: 'omer', size: 22 }),
        r1x: seg(pt(68, 136), pt(252, 136), { role: 'error', w: 3.5, he: 'קו חוצה על הנימוק' }),
        r1: he(pt((L + X) / 2, 175), 'נתון', { role: 'result', size: 24 }),
        c2: tex(pt((X + R) / 2, 245), '\\angle ADE = \\angle ABC', { role: 'text', size: 24 }),
        r2: he(pt((L + X) / 2, 245), 'זוויות מתאימות בין מקבילים', { role: 'result', size: 21 }),
        c3: tex(pt((X + R) / 2, 335), '\\triangle ADE \\sim \\triangle ABC', { role: 'text', size: 24 }),
        r3: he(pt((L + X) / 2, 335), 'משפט דמיון ז.ז', { role: 'result', size: 22 }),
      };
      return { els };
    },
  },

  // ------------------------------------------------------------------- 3ב: the circle
  /** Radius, chord, diameter, tangent, secant; then a central and an inscribed angle. */
  circleParts: {
    title: 'מעגל שמרכזו $O$',
    build: () => {
      const O = pt(280, 222);
      const R = 150;
      const rad = polar(O, R, 215);
      const ch1 = polar(O, R, 25);
      const ch2 = polar(O, R, 85);
      const d1 = polar(O, R, 160);
      const d2 = polar(O, R, 340);
      const T = polar(O, R, 270);
      const s1 = polar(O, R, 118);
      const s2 = polar(O, R, 192);
      const su = unit(sub(s2, s1));
      const A = polar(O, R, 215);
      const B = polar(O, R, 325);
      const C = polar(O, R, 100);
      return {
        center: O,
        initial: ['circ', 'O'],
        els: {
          circ: circle(O, R, { he: 'המעגל' }),
          O: dot(O, 'O', { at: 60 }),
          rad: seg(O, rad, { role: 'data', w: 3.2, he: 'רדיוס' }),
          lrad: he(add(mid(O, rad), mul(normal(O, rad), -22)), 'רדיוס', { role: 'data' }),
          chord: seg(ch1, ch2, { role: 'data', w: 3.2, he: 'מיתר' }),
          lchord: he(polar(O, R + 40, 55), 'מיתר', { role: 'data' }),
          diam: seg(d1, d2, { role: 'data', w: 3.2, he: 'קוטר' }),
          ldiam: he(add(d2, pt(30, 26)), 'קוטר', { role: 'data' }),
          tan: seg(add(T, pt(-150, 0)), add(T, pt(150, 0)), { role: 'data', w: 3.2, he: 'משיק' }),
          T: dot(T, undefined, { role: 'data' }),
          ltan: he(add(T, pt(196, 0)), 'משיק', { role: 'data' }),
          sec: seg(sub(s1, mul(su, 70)), add(s2, mul(su, 70)), { role: 'data', w: 3.2, he: 'חותך' }),
          s1: dot(s1, undefined, { role: 'data' }),
          s2: dot(s2, undefined, { role: 'data' }),
          lsec: he(add(sub(s1, mul(su, 70)), pt(-24, -14)), 'חותך', { role: 'data' }),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          OA: seg(O, A),
          OB: seg(O, B),
          aO: ang(O, A, B, { r: 34, role: 'data' }),
          laO: he(add(O, pt(0, 66)), 'מרכזית', { role: 'data', size: 21 }),
          C: dot(C, 'C'),
          CA: seg(C, A),
          CB: seg(C, B),
          aC: ang(C, A, B, { r: 40, role: 'accent' }),
          laC: he(add(C, pt(76, 30)), 'היקפית', { role: 'accent', size: 21 }),
        },
      };
    },
  },

  /** A chord of 16 in a circle of radius 10: the perpendicular from the centre bisects it. */
  chordDistance: {
    title: 'מעגל ברדיוס 10 ומיתר $AB$ באורך 16',
    build: () => {
      const O = pt(280, 205);
      const s = 17;
      const R = 10 * s;
      const M = add(O, pt(0, 6 * s));
      const A = add(M, pt(-8 * s, 0));
      const B = add(M, pt(8 * s, 0));
      const rot = (p: P) => add(O, turn(sub(p, O), 150));
      const A2 = rot(A);
      const B2 = rot(B);
      const M2 = rot(M);
      return {
        center: O,
        initial: ['circ', 'O', 'AB', 'A', 'B'],
        els: {
          circ: circle(O, R, { he: 'המעגל' }),
          O: dot(O, 'O', { at: 110 }),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          AB: seg(A, B, { role: 'text', w: 3 }),
          OM: seg(O, M, { role: 'accent', w: 3, he: 'האנך $OM$' }),
          M: dot(M, 'M', { at: -90 }),
          rM: right(M, B, O),
          tAM: ticks(A, M, 1, { role: 'result' }),
          tMB: ticks(M, B, 1, { role: 'result' }),
          A2B2: seg(A2, B2, { role: 'text', w: 3, he: 'מיתר שני באותו אורך' }),
          A2: dot(A2),
          B2: dot(B2),
          OM2: seg(O, M2, { role: 'accent', dashed: true, he: 'המרחק מהמרכז למיתר השני' }),
          rM2: right(M2, B2, O),
          tOM: ticks(O, M, 2, { role: 'data' }),
          tOM2: ticks(O, M2, 2, { role: 'data' }),
          arc1: arc(O, R, 270 - 53.13, 270 + 53.13, { role: 'data', w: 5, he: 'הקשת של $AB$' }),
          arc2: arc(O, R, 270 - 53.13 + 150, 270 + 53.13 + 150, { role: 'data', w: 5, he: 'הקשת של המיתר השני' }),
          aO: ang(O, A, B, { r: 30, role: 'data' }),
          aO2: ang(O, A2, B2, { r: 30, role: 'data' }),
          OA: seg(O, A, { role: 'result', w: 3, he: 'הרדיוס $OA$' }),
          fOMA: fill([O, M, A], { role: 'result', he: 'המשולש הישר-זווית $OMA$' }),
          l10: side(A, O, '10', 22, { role: 'result' }),
          l8: side(M, A, '8', 22, { role: 'result' }),
          l6: side(O, M, 'd = 6', 34, { role: 'result' }),
          ld: side(O, M, 'd', 18, { role: 'accent' }),
        },
      };
    },
  },

  /** The inscribed angle is half the central angle; all inscribed angles on an arc are equal; the other side gives 180 − α. */
  inscribedAngle: {
    title: 'זווית מרכזית וזוויות היקפיות על הקשת $AB$',
    build: () => {
      const O = pt(280, 212);
      const R = 165;
      const A = polar(O, R, 210);
      const B = polar(O, R, 330);
      const C = polar(O, R, 98);
      const C2 = polar(O, R, 150);
      const C3 = polar(O, R, 42);
      const D = polar(O, R, 262);
      return {
        center: O,
        initial: ['circ', 'A', 'B'],
        els: {
          circ: circle(O, R, { he: 'המעגל' }),
          O: dot(O, 'O', { at: 90 }),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          arcAB: arc(O, R, 210, 330, { role: 'accent', w: 5, he: 'הקשת $AB$' }),
          OA: seg(O, A, { role: 'data' }),
          OB: seg(O, B, { role: 'data' }),
          aO: ang(O, A, B, { r: 30, role: 'data', label: '2\\alpha', lr: 54 }),
          C: dot(C, 'C'),
          CA: seg(C, A),
          CB: seg(C, B),
          aC: ang(C, A, B, { r: 38, role: 'result', label: '\\alpha', lr: 60 }),
          C2: dot(C2, 'C_2'),
          C2A: seg(C2, A, { role: 'muted' }),
          C2B: seg(C2, B, { role: 'muted' }),
          aC2: ang(C2, A, B, { r: 38, role: 'result', label: '\\alpha', lr: 60 }),
          C3: dot(C3, 'C_3'),
          C3A: seg(C3, A, { role: 'muted' }),
          C3B: seg(C3, B, { role: 'muted' }),
          aC3: ang(C3, A, B, { r: 38, role: 'result', label: '\\alpha', lr: 60 }),
          arcBig: arc(O, R, 330, 570, { role: 'omer', w: 5, he: 'הקשת השנייה' }),
          D: dot(D, 'D'),
          DA: seg(D, A, { role: 'omer' }),
          DB: seg(D, B, { role: 'omer' }),
          aD: ang(D, A, B, { r: 22, role: 'omer', label: '180^\\circ - \\alpha', lr: 48, size: 21 }),
        },
      };
    },
  },

  /** An inscribed angle on a diameter is right; the centre of the circumcircle is the middle of the hypotenuse. */
  thalesCircle: {
    title: 'זווית היקפית על קוטר',
    build: () => {
      const O = pt(280, 228);
      const R = 160;
      const A = polar(O, R, 180);
      const B = polar(O, R, 0);
      const C = polar(O, R, 118);
      return {
        center: O,
        initial: ['circ', 'A', 'B'],
        els: {
          circ: circle(O, R, { he: 'המעגל' }),
          AB: seg(A, B, { role: 'data', w: 3, he: 'הקוטר $AB$' }),
          O: dot(O, 'O', { at: -130 }),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          l180: tex(add(O, pt(44, 28)), '180^\\circ', { role: 'data', size: 22 }),
          C: dot(C, 'C'),
          CA: seg(C, A),
          CB: seg(C, B),
          rC: right(C, A, B, { role: 'result' }),
          l90: tex(add(C, pt(14, 46)), '90^\\circ', { role: 'result', size: 24 }),
          OC: seg(O, C, { role: 'accent', w: 3, he: 'התיכון ליתר $OC$' }),
          tOA: ticks(O, A, 1),
          tOB: ticks(O, B, 1),
          tOC: ticks(O, C, 1),
        },
      };
    },
  },

  /** A cyclic quadrilateral: opposite angles add up to 180 (the example: 3x and x + 20). */
  cyclicQuad: {
    title: 'מרובע $ABCD$ חסום במעגל',
    build: () => {
      const O = pt(280, 215);
      const R = 165;
      const A = polar(O, R, 162);
      const B = polar(O, R, 222);
      const C = polar(O, R, 342);
      const D = polar(O, R, 102);
      return {
        center: O,
        initial: ['circ'],
        els: {
          circ: circle(O, R, { role: 'muted', he: 'המעגל' }),
          ...sides('ABCD', [A, B, C, D]),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          D: dot(D, 'D'),
          aA: ang(A, B, D, { r: 32, role: 'data', label: '\\alpha', lr: 56 }),
          aC: ang(C, D, B, { r: 40, role: 'accent', label: '180^\\circ - \\alpha', lr: 92, size: 21 }),
          xA: ang(A, B, D, { r: 32, role: 'data', label: '3x', lr: 58 }),
          xC: ang(C, D, B, { r: 40, role: 'accent', label: 'x + 20', lr: 74 }),
          vA: ang(A, B, D, { r: 32, role: 'result', label: '120^\\circ', lr: 64 }),
          vC: ang(C, D, B, { r: 40, role: 'result', label: '60^\\circ', lr: 70 }),
        },
      };
    },
  },

  /** Two tangents from an external point: radius ⊥ tangent, equal tangents, PO bisects the angle. */
  twoTangents: {
    title: 'מעגל, ונקודה $P$ מחוץ לו',
    build: () => {
      const O = pt(190, 222);
      const R = 120;
      const P = pt(505, 222);
      const th = Math.acos(R / dist(O, P)) / RAD;
      const T1 = polar(O, R, th);
      const T2 = polar(O, R, -th);
      return {
        center: pt(330, 222),
        initial: ['circ', 'O', 'P'],
        els: {
          circ: circle(O, R, { he: 'המעגל' }),
          O: dot(O, 'O', { at: 180 }),
          P: dot(P, 'P', { at: 0 }),
          PA: seg(P, T1, { role: 'text', w: 3, he: 'המשיק $PA$' }),
          PB: seg(P, T2, { role: 'text', w: 3, he: 'המשיק $PB$' }),
          A: dot(T1, 'A', { at: 100 }),
          B: dot(T2, 'B', { at: -100 }),
          OA: seg(O, T1, { role: 'data', he: 'הרדיוס $OA$' }),
          OB: seg(O, T2, { role: 'data', he: 'הרדיוס $OB$' }),
          rA: right(T1, O, P, { role: 'result' }),
          rB: right(T2, O, P, { role: 'result' }),
          tPA: ticks(P, T1, 1),
          tPB: ticks(P, T2, 1),
          PO: seg(P, O, { dashed: true, role: 'muted', he: 'הקטע $PO$' }),
          aP1: ang(P, T1, O, { r: 70 }),
          aP2: ang(P, O, T2, { r: 76 }),
        },
      };
    },
  },

  /** The angle between a tangent and a chord equals the inscribed angle on the other side (70, 70, 140). */
  tangentChord: {
    title: 'משיק בנקודה $A$ ומיתר $AB$',
    build: () => {
      const O = pt(280, 205);
      const R = 150;
      const A = polar(O, R, 270);
      const B = polar(O, R, 50);
      const C = polar(O, R, 158);
      const E = add(A, pt(200, 0));
      return {
        center: O,
        initial: ['circ', 'tan', 'A'],
        els: {
          circ: circle(O, R, { he: 'המעגל' }),
          tan: seg(add(A, pt(-200, 0)), E, { role: 'text', he: 'המשיק ב-$A$' }),
          A: dot(A, 'A', { at: -90 }),
          B: dot(B, 'B'),
          AB: seg(A, B, { role: 'text', w: 3, he: 'המיתר $AB$' }),
          aT: ang(A, E, B, { r: 46, role: 'data', label: '70^\\circ', lr: 76 }),
          aT0: ang(A, E, B, { r: 46, role: 'data', he: 'הזווית בין המשיק למיתר' }),
          aC0: ang(C, A, B, { r: 40, role: 'data', he: 'הזווית ההיקפית מהצד השני' }),
          arcAB: arc(O, R, 270, 410, { role: 'data', w: 5, he: 'הקשת $AB$ שבין המשיק למיתר' }),
          C: dot(C, 'C'),
          CA: seg(C, A),
          CB: seg(C, B),
          aC: ang(C, A, B, { r: 40, role: 'data', label: '70^\\circ', lr: 68 }),
          O: dot(O, 'O', { at: 160 }),
          OA: seg(O, A, { role: 'result' }),
          OB: seg(O, B, { role: 'result' }),
          aO: ang(O, A, B, { r: 26, role: 'result', label: '140^\\circ', lr: 52 }),
        },
      };
    },
  },

  /** A quadrilateral circumscribed about a circle: from each vertex two equal tangent segments. */
  tangentialQuad: {
    title: 'מרובע $ABCD$ החוסם מעגל',
    build: () => {
      const O = pt(280, 222);
      const r = 118;
      // tangent points (degrees), and the vertex between each two neighbours
      const deg = [15, 100, 200, 285];
      const tp = deg.map((d) => polar(O, r, d));
      const vertex = (d1: number, d2: number) => polar(O, r / Math.cos(((d2 - d1) / 2) * RAD), (d1 + d2) / 2);
      const VB = vertex(15, 100);
      const VA = vertex(100, 200);
      const VD = vertex(200, 285);
      const VC = vertex(285, 375);
      const [T1, T2, T3, T4] = tp;
      return {
        center: O,
        initial: ['circ', 'O'],
        els: {
          circ: circle(O, r, { he: 'המעגל' }),
          O: dot(O, undefined, { role: 'muted' }),
          ...sides('ABCD', [VA, VB, VC, VD], { role: 'text' }),
          A: dot(VA, 'A'),
          B: dot(VB, 'B'),
          C: dot(VC, 'C'),
          D: dot(VD, 'D'),
          T1: dot(T1, undefined, { role: 'muted' }),
          T2: dot(T2, undefined, { role: 'muted' }),
          T3: dot(T3, undefined, { role: 'muted' }),
          T4: dot(T4, undefined, { role: 'muted' }),
          // the two tangent segments from each vertex
          xa: seg(VA, T2, { role: 'data', w: 5, he: 'קטעי המשיק מ-$A$' }),
          xb: seg(VA, T3, { role: 'data', w: 5, he: 'קטעי המשיק מ-$A$' }),
          ya: seg(VB, T1, { role: 'accent', w: 5, he: 'קטעי המשיק מ-$B$' }),
          yb: seg(VB, T2, { role: 'accent', w: 5, he: 'קטעי המשיק מ-$B$' }),
          za: seg(VC, T4, { role: 'result', w: 5, he: 'קטעי המשיק מ-$C$' }),
          zb: seg(VC, T1, { role: 'result', w: 5, he: 'קטעי המשיק מ-$C$' }),
          wa: seg(VD, T3, { role: 'omer', w: 5, he: 'קטעי המשיק מ-$D$' }),
          wb: seg(VD, T4, { role: 'omer', w: 5, he: 'קטעי המשיק מ-$D$' }),
          lxa: side(VA, T2, 'x', 20, { role: 'data' }),
          lxb: side(T3, VA, 'x', 20, { role: 'data' }),
          lya: side(VB, T1, 'y', 20, { role: 'accent' }),
          lyb: side(T2, VB, 'y', 20, { role: 'accent' }),
          lza: side(VC, T4, 'z', 20, { role: 'result' }),
          lzb: side(T1, VC, 'z', 20, { role: 'result' }),
          lwa: side(VD, T3, 'w', 20, { role: 'omer' }),
          lwb: side(T4, VD, 'w', 20, { role: 'omer' }),
        },
      };
    },
  },

  /** The circumcentre (perpendicular bisectors) and the incentre (angle bisectors) of a triangle. */
  triCenters: {
    title: 'משולש, מעגל חוסם ומעגל חסום',
    build: () => {
      const A = pt(120, 318);
      const B = pt(440, 318);
      const C = pt(250, 92);
      const O = circumcenter(A, B, C);
      const R = dist(O, A);
      const I = incenter(A, B, C);
      const r = dist(I, foot(I, A, B));
      const els: Record<string, Shape> = {
        ...sides('ABC', [A, B, C]),
        A: dot(A, 'A'),
        B: dot(B, 'B'),
        C: dot(C, 'C'),
        O: dot(O, 'O', { role: 'result', at: -30 }),
        oc: circle(O, R, { role: 'result', he: 'המעגל החוסם' }),
        I: dot(I, 'I', { role: 'result', at: 60 }),
        ic: circle(I, r, { role: 'result', he: 'המעגל החסום' }),
      };
      // perpendicular bisectors
      ([[A, B], [B, C], [C, A]] as const).forEach(([p, q], i) => {
        const m = mid(p, q);
        const n = unit(sub(O, m));
        const nn = len(sub(O, m)) < 1 ? normal(p, q) : n;
        els[`ob${i + 1}`] = seg(sub(m, mul(nn, 36)), add(O, mul(nn, 60)), { role: 'accent', dashed: true, he: 'אנך אמצעי' });
        els[`om${i + 1}`] = right(m, q, add(m, nn), { role: 'accent' });
        els[`ot${i + 1}a`] = ticks(p, m, i + 1, { role: 'accent' });
        els[`ot${i + 1}b`] = ticks(m, q, i + 1, { role: 'accent' });
      });
      els.oA = seg(O, A, { role: 'result', he: 'רדיוס למעגל החוסם' });
      els.oB = seg(O, B, { role: 'result', he: 'רדיוס למעגל החוסם' });
      els.oC = seg(O, C, { role: 'result', he: 'רדיוס למעגל החוסם' });
      // angle bisectors
      ([[A, B, C], [B, C, A], [C, A, B]] as const).forEach(([v, p, q], i) => {
        const d = meet(v, I, p, q);
        els[`ib${i + 1}`] = seg(v, d, { role: 'data', dashed: true, he: 'חוצה זווית' });
        els[`ia${i + 1}`] = ang(v, p, I, { r: 30 + i * 2, role: 'data', arcs: i + 1 });
        els[`ia${i + 1}b`] = ang(v, I, q, { r: 30 + i * 2, role: 'data', arcs: i + 1 });
      });
      ([[A, B], [B, C], [C, A]] as const).forEach(([p, q], i) => {
        const f = foot(I, p, q);
        els[`ir${i + 1}`] = seg(I, f, { role: 'result', he: 'מרחק מהמרכז לצלע' });
        els[`iq${i + 1}`] = right(f, q, I, { role: 'result' });
      });
      return { initial: ['AB', 'BC', 'CA', 'A', 'B', 'C'], els };
    },
  },

  // ------------------------------------------------------------------- 3ג: ratios in the circle
  /** Two chords AB, CD meeting at E: AE·EB = CE·ED (4·6 = 3·8), proved by similar triangles. */
  chordsCross: {
    title: 'שני מיתרים $AB$ ו-$CD$ הנחתכים ב-$E$',
    build: () => {
      const s = 30;
      const E0 = pt(0, 0);
      const u = polar(E0, 1, -12);
      const v = polar(E0, 1, 62);
      const A0 = mul(u, -4 * s);
      const B0 = mul(u, 6 * s);
      const C0 = mul(v, 3 * s);
      const D0 = mul(v, -8 * s);
      const O0 = circumcenter(A0, B0, C0);
      const R = dist(O0, A0);
      // put the circle's centre in the middle of the frame
      const shift = sub(pt(280, 222), O0);
      const [A, B, C, D, E, O] = [A0, B0, C0, D0, E0, O0].map((p) => add(p, shift));
      return {
        center: O,
        initial: ['circ'],
        els: {
          circ: circle(O, R, { role: 'muted', he: 'המעגל' }),
          AB: seg(A, B),
          CD: seg(C, D),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          D: dot(D, 'D'),
          E: dot(E, 'E', { at: 200 }),
          AE: seg(A, E, { role: 'data', w: 5 }),
          EB: seg(E, B, { role: 'data', w: 5 }),
          CE: seg(C, E, { role: 'accent', w: 5 }),
          ED: seg(E, D, { role: 'accent', w: 5 }),
          AC: seg(A, C, { role: 'text' }),
          BD: seg(B, D, { role: 'text' }),
          fAEC: fill([A, E, C], { role: 'data', he: 'המשולש $AEC$' }),
          fDEB: fill([D, E, B], { role: 'accent', he: 'המשולש $DEB$' }),
          aE1: ang(E, A, C, { r: 26, role: 'result' }),
          aE2: ang(E, B, D, { r: 26, role: 'result' }),
          arcCB: arc(O, R, dirDeg(O, B), dirDeg(O, C), { role: 'omer', w: 5, he: 'הקשת $CB$' }),
          aA: ang(A, C, B, { r: 40, arcs: 2, role: 'omer' }),
          aD: ang(D, C, B, { r: 46, arcs: 2, role: 'omer' }),
          l4: side(E, A, '4', 20, { role: 'data' }),
          l6: side(B, E, '6', 20, { role: 'data' }),
          l3: side(E, C, '3', 20, { role: 'accent' }),
          lq: side(D, E, '?', 20, { role: 'accent' }),
          l8: side(D, E, '8', 20, { role: 'result' }),
        },
      };
    },
  },

  /** Two secants from P: PA·PB = PC·PD (3·8 = 4·6): the outside part times the whole. */
  twoSecants: {
    title: 'שני חותכים מנקודה $P$',
    build: () => {
      const s = 46;
      const P = pt(36, 222);
      const u = polar(pt(0, 0), 1, 16);
      const v = polar(pt(0, 0), 1, -15);
      const A = add(P, mul(u, 3 * s));
      const B = add(P, mul(u, 8 * s));
      const C = add(P, mul(v, 4 * s));
      const D = add(P, mul(v, 6 * s));
      const O = circumcenter(A, B, C);
      const R = dist(O, A);
      return {
        center: O,
        initial: ['circ', 'P'],
        els: {
          circ: circle(O, R, { role: 'muted', he: 'המעגל' }),
          P: dot(P, 'P', { at: 180 }),
          A: dot(A, 'A', { at: 105 }),
          B: dot(B, 'B', { at: 60 }),
          C: dot(C, 'C', { at: -105 }),
          D: dot(D, 'D', { at: -60 }),
          PA: seg(P, A, { role: 'data', w: 4.5, he: 'החלק החיצוני $PA$' }),
          AB: seg(A, B, { role: 'text', w: 3, he: 'המיתר $AB$' }),
          PC: seg(P, C, { role: 'data', w: 4.5, he: 'החלק החיצוני $PC$' }),
          CD: seg(C, D, { role: 'text', w: 3, he: 'המיתר $CD$' }),
          dPB: dim(P, B, 'PB = 8', 46, { role: 'accent' }),
          dPD: dim(P, D, 'PD = 6', -46, { role: 'accent' }),
          l3: side(P, A, '3', 20, { role: 'data' }),
          l5: side(A, B, '5', -20, { role: 'text' }),
          l4: side(P, C, '4', -20, { role: 'data' }),
          l2: side(C, D, '2', 20, { role: 'result' }),
        },
      };
    },
  },

  /** A secant turning into a tangent: its two points merge into T, and PT² = PA·PB (36 = 4·9). */
  tangentSecant: {
    title: 'משיק $PT$ וחותך $PAB$',
    build: () => {
      const s = 38;
      const P = pt(40, 300);
      const su = polar(pt(0, 0), 1, 8);
      const A = add(P, mul(su, 4 * s));
      const B = add(P, mul(su, 9 * s));
      const tdeg = 8 + 38;
      const T = polar(P, 6 * s, tdeg);
      const O = circumcenter(A, B, T);
      const R = dist(O, A);
      const els: Record<string, Shape> = {
        circ: circle(O, R, { role: 'muted', he: 'המעגל' }),
        P: dot(P, 'P', { at: 180 }),
        A: dot(A, 'A', { at: -80 }),
        B: dot(B, 'B', { at: -60 }),
        PB: seg(P, add(P, mul(su, 9 * s + 30)), { role: 'text', he: 'החותך $PAB$' }),
        PA: seg(P, A, { role: 'data', w: 4.5, he: 'החלק החיצוני $PA$' }),
        T: dot(T, 'T', { at: 110, role: 'result' }),
        PT: seg(P, add(P, mul(unit(sub(T, P)), 6 * s + 40)), { role: 'result', w: 3.4, he: 'המשיק $PT$' }),
        dPB: dim(P, B, 'PB', -40, { role: 'accent' }),
        l6: side(P, T, 'PT = 6', 30, { role: 'result' }),
        l4: side(A, P, '4', 22, { role: 'data' }),
        l9: dim(P, B, 'PB = 9', -40, { role: 'accent' }),
        l5: side(B, A, 'AB = 5', 22, { role: 'text' }),
        fPTA: fill([P, T, A], { role: 'data', he: 'המשולש $PTA$' }),
        fPBT: fill([P, B, T], { role: 'accent', opacity: 0.14, he: 'המשולש $PBT$' }),
        TA: seg(T, A, { role: 'data' }),
        TB: seg(T, B, { role: 'accent' }),
        aP: ang(P, A, T, { r: 52, role: 'text' }),
        aT: ang(T, P, A, { r: 30, arcs: 2, role: 'omer' }),
        aB: ang(B, T, A, { r: 40, arcs: 2, role: 'omer' }),
      };
      // secants turning towards the tangent: their two points close in on T
      [0.45, 0.72, 0.9].forEach((f, i) => {
        const d = polar(pt(0, 0), 1, 8 + (tdeg - 8) * f);
        const hits = circleLine(O, R, P, d);
        if (hits.length < 2) return;
        els[`g${i + 1}`] = seg(P, add(hits[1], mul(d, 34)), { role: 'muted', dashed: true, he: `חותך מסתובב (${i + 1})` });
        els[`g${i + 1}a`] = dot(hits[0], undefined, { role: 'accent' });
        els[`g${i + 1}b`] = dot(hits[1], undefined, { role: 'accent' });
      });
      return { center: O, initial: ['circ', 'P'], els };
    },
  },

  /** Pythagoras with the squares on the sides of a 3-4-5 triangle (9 + 16 = 25). */
  pythagSquares: {
    title: 'משולש 3-4-5 והריבועים על צלעותיו',
    build: () => {
      const s = 34;
      const C = pt(200, 282);
      const B = add(C, pt(4 * s, 0));
      const A = add(C, pt(0, -3 * s));
      const grid = (o: P, u: P, v: P, n: number) => {
        // the square o, o+u, o+u+v, o+v with an n × n grid
        let d = `M ${o.x} ${o.y} L ${o.x + u.x} ${o.y + u.y} L ${o.x + u.x + v.x} ${o.y + u.y + v.y} L ${o.x + v.x} ${o.y + v.y} Z`;
        for (let i = 1; i < n; i += 1) {
          const a = add(o, mul(u, i / n));
          const b = add(a, v);
          const c = add(o, mul(v, i / n));
          const e = add(c, u);
          d += ` M ${a.x} ${a.y} L ${b.x} ${b.y} M ${c.x} ${c.y} L ${e.x} ${e.y}`;
        }
        return d;
      };
      const ab = sub(B, A);
      // the square on the hypotenuse stands outside the triangle, away from C
      const hyp = mul(normal(A, B), len(ab));
      const sq = (o: P, u: P, v: P) => [o, add(o, u), add(add(o, u), v), add(o, v)];
      const centerOf = (ps: P[]) => mul(ps.reduce(add, pt(0, 0)), 1 / ps.length);
      const sqA = sq(C, sub(A, C), pt(-3 * s, 0));
      const sqB = sq(C, sub(B, C), pt(0, 4 * s));
      const sqC = sq(A, ab, hyp);
      return {
        initial: ['AB', 'BC', 'CA', 'rC'],
        els: {
          ...sides('ABC', [A, B, C], { w: 3 }),
          rC: right(C, A, B),
          la: side(C, A, '3', -18),
          // the triangle is small: keep the 4 toward B and the 5 hugging the hypotenuse, so they don't meet
          lb: tex(add(C, pt(2.7 * s, -13)), '4', { role: 'data' }),
          lc: tex(add(mid(A, B), mul(normal(A, B), -13)), '5', { role: 'result' }),
          gA: { k: 'path', d: grid(C, sub(A, C), pt(-3 * s, 0), 3), draw: false, role: 'data', he: 'ריבוע על הניצב 3' },
          gB: { k: 'path', d: grid(C, sub(B, C), pt(0, 4 * s), 4), draw: false, role: 'data', he: 'ריבוע על הניצב 4' },
          gC: { k: 'path', d: grid(A, ab, hyp, 5), draw: false, role: 'result', he: 'ריבוע על היתר 5' },
          fA: fill(sqA, { role: 'data' }),
          fB: fill(sqB, { role: 'data' }),
          fC: fill(sqC, { role: 'result' }),
          n9: tex(centerOf(sqA), '9', { role: 'data', size: 30 }),
          n16: tex(centerOf(sqB), '16', { role: 'data', size: 30 }),
          n25: tex(centerOf(sqC), '25', { role: 'result', size: 34 }),
        },
      };
    },
  },

  /** 30-60-90 as half an equilateral triangle; 45-45-90 as half a square. */
  specialTriangles: {
    title: 'משולש 30-60-90 וחצי ריבוע 45-45-90',
    build: () => {
      // half an equilateral triangle of side 2 (unit 100)
      const u = 112;
      const B = pt(25, 380);
      const C = pt(25 + 2 * u, 380);
      const A = pt(25 + u, 380 - Math.sqrt(3) * u);
      const H = mid(B, C);
      // half a square of side 1 (unit 150)
      const q = 170;
      const S1 = pt(330, 380);
      const S2 = pt(330 + q, 380);
      const S3 = pt(330 + q, 380 - q);
      const S4 = pt(330, 380 - q);
      return {
        initial: [],
        els: {
          eq: { k: 'path', d: `M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} Z`, role: 'muted', he: 'משולש שווה צלעות' },
          AH: seg(A, H, { role: 'accent', he: 'הגובה' }),
          half: fill([A, H, C], { role: 'data', he: 'חצי מהמשולש: 30-60-90' }),
          rH: right(H, C, A),
          a30: ang(A, H, C, { r: 52, label: '30^\\circ', lr: 72, role: 'data', size: 20 }),
          a60: ang(C, A, H, { r: 30, label: '60^\\circ', lr: 52, role: 'data', size: 20 }),
          l1: side(H, C, '1', -22, { role: 'result' }),
          l2: side(C, A, '2', -22, { role: 'result' }),
          l3: side(A, H, '\\sqrt3', -26, { role: 'result' }),
          sq: { k: 'path', d: `M ${S1.x} ${S1.y} L ${S2.x} ${S2.y} L ${S3.x} ${S3.y} L ${S4.x} ${S4.y} Z`, role: 'muted', he: 'ריבוע' },
          diag: seg(S1, S3, { role: 'accent', he: 'האלכסון' }),
          shalf: fill([S1, S2, S3], { role: 'data', he: 'חצי ריבוע: 45-45-90' }),
          rS: right(S2, S1, S3),
          a45: ang(S1, S2, S3, { r: 44, label: '45^\\circ', lr: 66, role: 'data', size: 20 }),
          m1: side(S1, S2, '1', -22, { role: 'result' }),
          m2: side(S2, S3, '1', -22, { role: 'result' }),
          m3: side(S3, S1, '\\sqrt2', -28, { role: 'result' }),
        },
      };
    },
  },

  /** The altitude to the hypotenuse: p = 4, q = 9, h = 6; three similar triangles; the projection as a shadow. */
  altitudeHyp: {
    title: 'משולש ישר-זווית והגובה ליתר',
    build: () => {
      const s = 36;
      const A = pt(40, 340);
      const B = add(A, pt(13 * s, 0));
      const H = add(A, pt(4 * s, 0));
      const C = add(H, pt(0, -6 * s));
      const sun = pt(110, 50);
      const rays = [0.25, 0.5, 0.75].map((f) => lerp(A, C, f));
      return {
        initial: ['AB', 'BC', 'CA', 'A', 'B', 'C', 'rC'],
        els: {
          ...sides('ABC', [A, B, C], { w: 3 }),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          rC: right(C, A, B),
          CH: seg(C, H, { role: 'accent', w: 3, he: 'הגובה $h$' }),
          H: dot(H, 'H', { at: -90 }),
          rH: right(H, B, C, { role: 'accent' }),
          lh: side(C, H, 'h', 16, { role: 'accent' }),
          lp: side(H, A, 'p', 26, { role: 'data' }),
          lq: side(B, H, 'q', 26, { role: 'result' }),
          AH: seg(A, H, { role: 'data', w: 5, he: 'ההיטל $p$' }),
          HB: seg(H, B, { role: 'result', w: 5, he: 'ההיטל $q$' }),
          fBig: fill([A, B, C], { role: 'muted', opacity: 0.18, he: 'המשולש הגדול' }),
          fL: fill([A, H, C], { role: 'data', he: 'המשולש הקטן השמאלי' }),
          fR: fill([H, B, C], { role: 'result', he: 'המשולש הקטן הימני' }),
          n4: side(H, A, '4', 26, { role: 'data' }),
          n9: side(B, H, '9', 26, { role: 'result' }),
          n6: side(C, H, '6', 18, { role: 'accent' }),
          n13: dim(B, A, '13', 46, { role: 'text' }),
          na: side(A, C, '2\\sqrt{13}', -40, { role: 'data' }),
          nb: side(C, B, '3\\sqrt{13}', -40, { role: 'result' }),
          sun: { k: 'path', d: `M ${sun.x + 16} ${sun.y} A 16 16 0 1 0 ${sun.x - 16} ${sun.y} A 16 16 0 1 0 ${sun.x + 16} ${sun.y} ${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => `M ${polar(sun, 22, d).x} ${polar(sun, 22, d).y} L ${polar(sun, 32, d).x} ${polar(sun, 32, d).y}`).join(' ')}`, draw: false, role: 'result', he: 'שמש' },
          rays: { k: 'path', d: rays.map((p) => `M ${p.x} ${p.y - 60} L ${p.x} ${A.y - 4}`).join(' '), dashed: true, role: 'result', he: 'קרני אור אנכיות' },
          shadow: seg(A, H, { role: 'result', w: 7, he: 'הצל של הניצב $AC$ על היתר' }),
        },
      };
    },
  },

  /** The combined question: tangent PT = 12, PO = 13, radius 5; the line PO meets the circle at A and B. */
  tangentRadius: {
    title: 'משיק $PT$ ומעגל שמרכזו $O$',
    build: () => {
      const s = 22;
      const O = pt(380, 222);
      const R = 5 * s;
      const P = sub(O, pt(13 * s, 0));
      const th = Math.acos(5 / 13) / RAD;
      const T = polar(O, R, 180 - th);
      const A = sub(O, pt(R, 0));
      const B = add(O, pt(R, 0));
      return {
        center: pt(300, 222),
        initial: ['circ', 'O', 'P'],
        els: {
          circ: circle(O, R, { he: 'המעגל' }),
          O: dot(O, 'O', { at: -60 }),
          P: dot(P, 'P', { at: 180 }),
          T: dot(T, 'T', { at: 100 }),
          PT: seg(P, T, { role: 'data', w: 3.2, he: 'המשיק $PT$' }),
          l12: side(P, T, '12', 22, { role: 'data' }),
          PO: seg(P, O, { role: 'data', he: 'הקטע $PO$' }),
          l13: dim(O, P, '13', 30, { role: 'data' }),
          OT: seg(O, T, { role: 'result', w: 3.2, he: 'הרדיוס $OT$' }),
          rT: right(T, P, O, { role: 'result' }),
          fOTP: fill([O, T, P], { role: 'data', opacity: 0.14, he: 'המשולש $OTP$' }),
          lr: side(T, O, 'r = 5', 26, { role: 'result' }),
          OB: seg(O, B, { role: 'text', he: 'המשך הקו עד $B$' }),
          A: dot(A, 'A', { at: 135 }),
          B: dot(B, 'B', { at: 0 }),
          dPA: dim(A, P, 'PA = 8', 36, { role: 'accent' }),
          dPB: dim(B, P, 'PB = 18', 92, { role: 'accent' }),
        },
      };
    },
  },

  // ------------------------------------------------------------------- 3ד: plane trigonometry
  /** sin, cos, tan as pairs of sides around the angle α; an isosceles triangle cut into two right triangles. */
  trigRight: {
    title: 'משולש ישר-זווית וזווית חדה $\\alpha$',
    build: () => {
      const A = pt(70, 360);
      const C = pt(430, 360);
      const B = pt(430, 120);
      // an isosceles triangle, cut by its altitude
      const I1 = pt(280, 60);
      const I2 = pt(110, 370);
      const I3 = pt(450, 370);
      const IH = mid(I2, I3);
      return {
        initial: ['AB', 'BC', 'CA', 'rC', 'aA'],
        els: {
          AB: seg(A, B, { he: 'היתר' }),
          BC: seg(B, C, { he: 'הניצב שמול $\\alpha$' }),
          CA: seg(C, A, { he: 'הניצב שליד $\\alpha$' }),
          rC: right(C, A, B),
          aA: ang(A, C, B, { r: 54, label: '\\alpha', lr: 80, role: 'data' }),
          lHyp: he(add(mid(A, B), pt(-34, -30)), 'יתר', { role: 'text', size: 24 }),
          lOpp: he(add(mid(B, C), pt(58, 0)), 'ניצב מול', { role: 'text', size: 22 }),
          lAdj: he(add(mid(C, A), pt(0, 30)), 'ניצב ליד', { role: 'text', size: 22 }),
          isoT: { k: 'path', d: `M ${I1.x} ${I1.y} L ${I2.x} ${I2.y} L ${I3.x} ${I3.y} Z`, he: 'משולש שווה שוקיים' },
          it1: ticks(I1, I2, 1),
          it2: ticks(I1, I3, 1),
          iAlt: seg(I1, IH, { role: 'accent', w: 3, he: 'הגובה לבסיס' }),
          iR: right(IH, I3, I1, { role: 'accent' }),
          iF1: fill([I1, I2, IH], { role: 'data', he: 'משולש ישר-זווית ראשון' }),
          iF2: fill([I1, IH, I3], { role: 'result', he: 'משולש ישר-זווית שני' }),
        },
      };
    },
  },

  /** The law of sines: each side with the angle across from it, and 2R. */
  sineLaw: {
    title: 'משולש חסום במעגל: כל צלע והזווית שמולה',
    build: () => {
      const O = pt(280, 218);
      const R = 170;
      const A = polar(O, R, 118);
      const B = polar(O, R, 205);
      const C = polar(O, R, 335);
      const A2 = polar(O, R, 298);
      return {
        center: O,
        initial: ['BC', 'CA', 'AB', 'A', 'B', 'C', 'aA', 'aB', 'aC'],
        els: {
          ...sides('ABC', [A, B, C]),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          aA: ang(A, B, C, { r: 34, label: '\\alpha', lr: 58 }),
          aB: ang(B, C, A, { r: 40, label: '\\beta', lr: 64 }),
          aC: ang(C, A, B, { r: 40, label: '\\gamma', lr: 64 }),
          la: side(C, B, 'a', 24),
          lb: side(A, C, 'b', 24),
          lc: side(B, A, 'c', 24),
          circ: circle(O, R, { role: 'muted', he: 'המעגל החוסם' }),
          O: dot(O, 'O', { at: 200, role: 'muted' }),
          diam: seg(A, A2, { role: 'result', w: 3.2, he: 'קוטר מ-$A$' }),
          // low on the diameter, past BC, so it doesn't meet the label a
          l2R: tex(add(lerp(O, A2, 0.75), mul(normal(O, A2), -22)), '2R', { role: 'result' }),
        },
      };
    },
  },

  /** The example: AB = 10, B = 45°, C = 60°; AC = 10·sin45°/sin60° ≈ 8.16. */
  sineLawExample: {
    title: 'משולש עם $AB = 10,\\; \\angle B = 45^\\circ,\\; \\angle C = 60^\\circ$',
    build: () => {
      const s = 37;
      const B = pt(60, 360);
      const C = add(B, pt(((10 * Math.sin(75 * RAD)) / Math.sin(60 * RAD)) * s, 0));
      const A = polar(B, 10 * s, 45);
      return {
        initial: ['AB', 'BC', 'CA', 'A', 'B', 'C', 'l10', 'aB', 'aC'],
        els: {
          ...sides('ABC', [A, B, C]),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          l10: side(B, A, '10', 22, { role: 'data' }),
          aB: ang(B, C, A, { r: 46, label: '45^\\circ', lr: 76, role: 'accent' }),
          aC: ang(C, A, B, { r: 40, label: '60^\\circ', lr: 70, role: 'data' }),
          lq: side(A, C, '?', 22, { role: 'accent' }),
          lAC: side(A, C, '\\approx 8.16', 40, { role: 'result' }),
        },
      };
    },
  },

  /** The ambiguous case: a = 5, b = 8, A = 30°: the circle of radius 5 about C meets the base twice. */
  ambiguousCase: {
    title: 'נתונים $a = 5,\\; b = 8,\\; \\angle A = 30^\\circ$',
    build: () => {
      const s = 40;
      const A = pt(50, 370);
      const C = polar(A, 8 * s, 30);
      const hits = circleLine(C, 5 * s, A, pt(1, 0)).sort((p, q) => p.x - q.x);
      const [B1, B2] = hits;
      return {
        initial: ['base', 'A', 'AC', 'C', 'aA', 'l8'],
        els: {
          base: seg(A, pt(540, 370), { role: 'muted', he: 'קרן מ-$A$' }),
          A: dot(A, 'A', { at: 200 }),
          AC: seg(A, C, { w: 3, he: 'הצלע $b = AC$' }),
          C: dot(C, 'C', { at: 90 }),
          aA: ang(A, pt(540, 370), C, { r: 60, label: '30^\\circ', lr: 92, role: 'data', size: 21 }),
          l8: side(A, C, 'b = 8', 24, { role: 'data' }),
          swing: arc(C, 5 * s, 196, 344, { role: 'accent', dashed: true, he: 'כל הנקודות במרחק 5 מ-$C$' }),
          B1: dot(B1, 'B_1', { at: -110, role: 'accent' }),
          B2: dot(B2, 'B_2', { at: -70, role: 'data' }),
          CB1: seg(C, B1, { role: 'accent', w: 3, he: 'צלע 5 אל $B_1$' }),
          CB2: seg(C, B2, { role: 'data', w: 3, he: 'צלע 5 אל $B_2$' }),
          f2: fill([A, B2, C], { role: 'data', opacity: 0.16, he: 'המשולש עם $B$ חדה' }),
          f1: fill([A, B1, C], { role: 'accent', opacity: 0.2, he: 'המשולש עם $B$ קהה' }),
          a2: ang(B2, C, A, { r: 34, label: '53.1^\\circ', lr: 70, role: 'data', size: 20 }),
          a1: ang(B1, C, A, { r: 26, label: '126.9^\\circ', lr: 46, role: 'accent', size: 20 }),
          l5a: side(B1, C, '5', 18, { role: 'accent' }),
          l5b: side(C, B2, '5', 18, { role: 'data' }),
        },
      };
    },
  },

  /** The law of cosines: c against a right-angle ghost (Pythagoras), an obtuse ghost, and the two examples. */
  cosineLaw: {
    title: 'משולש עם צלעות $a, b$ והזווית $\\gamma$ ביניהן',
    build: () => {
      const s = 38;
      const C = pt(170, 370);
      const A = add(C, pt(8 * s, 0));
      const B = polar(C, 7 * s, 60);
      const B90 = polar(C, 7 * s, 90);
      const B120 = polar(C, 7 * s, 110);
      const B5 = polar(C, 5 * s, 60);
      return {
        initial: ['CB', 'CA', 'BA', 'A', 'B', 'C', 'aC'],
        els: {
          CB: seg(C, B, { w: 3, he: 'הצלע $a$' }),
          CA: seg(C, A, { w: 3, he: 'הצלע $b$' }),
          BA: seg(B, A, { role: 'result', w: 3.4, he: 'הצלע $c$' }),
          A: dot(A, 'A'),
          B: dot(B, 'B', { at: 90 }),
          C: dot(C, 'C', { at: 210 }),
          aC: ang(C, A, B, { r: 40, label: '\\gamma', lr: 64, role: 'data' }),
          la: side(B, C, 'a', 22),
          lb: side(C, A, 'b', -24),
          lc: side(A, B, 'c', -24, { role: 'result' }),
          g90: seg(C, B90, { dashed: true, role: 'muted', he: 'אותה צלע $a$ בזווית $90^\\circ$' }),
          g90c: seg(B90, A, { dashed: true, role: 'accent', he: 'היתר כשהזווית ישרה' }),
          r90: right(C, A, B90, { role: 'accent' }),
          l90: tex(add(B90, pt(84, -22)), 'c^2 = a^2 + b^2', { role: 'accent', size: 22 }),
          g120: seg(C, B120, { dashed: true, role: 'muted', he: 'אותה צלע $a$ בזווית קהה' }),
          g120c: seg(B120, A, { dashed: true, role: 'error', he: 'הצלע $c$ כשהזווית קהה' }),
          a120: ang(C, A, B120, { r: 26, role: 'error' }),
          l120: he(add(B120, pt(10, -32)), 'קהה: $\\cos\\gamma < 0$', { role: 'error', size: 21 }),
          n7: side(B, C, '7', 22, { role: 'data' }),
          n8: side(C, A, '8', -24, { role: 'data' }),
          n60: ang(C, A, B, { r: 40, label: '60^\\circ', lr: 66, role: 'data', size: 21 }),
          nc: side(A, B, 'c \\approx 7.55', -46, { role: 'result' }),
          B5: dot(B5, undefined, { role: 'accent' }),
          CB5: seg(C, B5, { role: 'accent', w: 3, he: 'משולש עם צלעות 5, 8 וזווית $60^\\circ$' }),
          B5A: seg(B5, A, { role: 'accent', w: 3, he: 'הצלע 7' }),
          m5: side(B5, C, '5', 20, { role: 'accent' }),
          m7: side(A, B5, '7', -20, { role: 'accent' }),
        },
      };
    },
  },

  /** Area = ½·a·b·sinγ: the height is b·sinγ; a parallelogram is two copies; any quadrilateral by its diagonals. */
  sasArea: {
    title: 'שטח משולש משתי צלעות והזווית ביניהן',
    build: () => {
      const s = 34;
      const C = pt(60, 360);
      const A = add(C, pt(7 * s, 0));
      const B = polar(C, 8 * s, 60);
      const F = foot(B, C, A);
      const D = add(A, sub(B, C));
      // a quadrilateral and its diagonals
      const Q = [pt(330, 320), pt(520, 360), pt(500, 140), pt(360, 90)];
      const X = meet(Q[0], Q[2], Q[1], Q[3]);
      return {
        initial: ['CA', 'CB', 'AB', 'aC', 'la', 'lb'],
        els: {
          CA: seg(C, A, { w: 3 }),
          CB: seg(C, B, { w: 3 }),
          AB: seg(A, B, { w: 3 }),
          aC: ang(C, A, B, { r: 36, label: '\\gamma', lr: 58, role: 'data' }),
          la: side(A, C, 'a', 24),
          lb: side(C, B, 'b', 24),
          h: seg(B, F, { dashed: true, role: 'accent', he: 'הגובה' }),
          rF: right(F, A, B, { role: 'accent' }),
          lh: tex(add(B, pt(0, -34)), 'h = b\\sin\\gamma', { role: 'accent', size: 22 }),
          f: fill([C, A, B], { role: 'data', he: 'המשולש' }),
          pBD: seg(B, D, { role: 'muted', dashed: true, he: 'השלמה למקבילית' }),
          pAD: seg(A, D, { role: 'muted', dashed: true, he: 'השלמה למקבילית' }),
          f2: fill([A, D, B], { role: 'result', he: 'משולש שני, חופף' }),
          quad: { k: 'path', d: `M ${Q[0].x} ${Q[0].y} L ${Q[1].x} ${Q[1].y} L ${Q[2].x} ${Q[2].y} L ${Q[3].x} ${Q[3].y} Z`, he: 'מרובע כלשהו' },
          d1: seg(Q[0], Q[2], { role: 'data', w: 3, he: 'אלכסון $d_1$' }),
          d2: seg(Q[1], Q[3], { role: 'result', w: 3, he: 'אלכסון $d_2$' }),
          aX: ang(X, Q[2], Q[3], { r: 22, label: '\\theta', lr: 40, role: 'accent' }),
          ld1: tex(add(lerp(Q[0], Q[2], 0.22), pt(-22, 0)), 'd_1', { role: 'data' }),
          ld2: tex(add(lerp(Q[1], Q[3], 0.2), pt(6, 20)), 'd_2', { role: 'result' }),
        },
      };
    },
  },

  /** A quadrilateral split by a diagonal into two triangles: the shared side is the bridge. */
  quadSplit: {
    title: 'מרובע ואלכסון',
    build: () => {
      const A = pt(70, 300);
      const B = pt(250, 390);
      const C = pt(500, 280);
      const D = pt(300, 60);
      return {
        initial: ['AB', 'BC', 'CD', 'DA', 'A', 'B', 'C', 'D'],
        els: {
          ...sides('ABCD', [A, B, C, D], { w: 3 }),
          A: dot(A, 'A'),
          B: dot(B, 'B'),
          C: dot(C, 'C'),
          D: dot(D, 'D'),
          AC: seg(A, C, { role: 'result', w: 4, he: 'האלכסון $AC$' }),
          f1: fill([A, B, C], { role: 'data', he: 'המשולש $ABC$' }),
          f2: fill([A, C, D], { role: 'accent', he: 'המשולש $ACD$' }),
          lAC: he(add(mid(A, C), pt(10, -26)), 'הצלע המשותפת', { role: 'result', size: 21 }),
        },
      };
    },
  },
};

// ---------------------------------------------------------------------------------------------
// The scenes as the storyboards see them
// ---------------------------------------------------------------------------------------------

const ROLE_HE: Partial<Record<Role, string>> = { data: 'כחול', result: 'צהוב', accent: 'ירוק', error: 'אדום', omer: 'כתום', muted: 'אפור', text: 'לבן' };

/** How a shape reads in the table. */
export function describeShape(name: string, s: Shape): string {
  if (s.he) return mdText(s.he);
  const ref = name.replace(/^[a-z]+(?=[A-Z])/, '');
  switch (s.k) {
    case 'pt':
      return s.name ? `הנקודה ${md(s.name)}` : 'נקודה';
    case 'seg':
      return `הקטע ${md(ref)}`;
    case 'angle':
      return s.right ? 'סימון זווית ישרה' : s.label ? `זווית ${md(s.label)}` : `סימון זווית ${md(ref)}`;
    case 'ticks':
      return `סימון שוויון על ${md(ref)}`;
    case 'par':
      return 'סימון מקבילות';
    case 'fill':
      return `צביעת ${md(ref)}`;
    case 'tex':
    case 'side':
    case 'dim':
      return md(s.tex);
    case 'he':
      return mdText(s.text);
    case 'circle':
      return 'מעגל';
    case 'arc':
      return 'קשת';
    default:
      return name;
  }
}

function describeItems(fig: Fig, items: unknown): string {
  const names = expandItems(items, Object.keys(fig.els));
  const seen = new Set<string>();
  const out: string[] = [];
  for (const n of names) {
    const s = fig.els[n];
    const d = s ? describeShape(n, s) : n;
    if (!seen.has(d)) out.push(d);
    seen.add(d);
  }
  return out.join(', ');
}

function figScene(def: FigDef): SceneDef {
  const fig = () => def.build({});
  const all = (items: unknown) => (items === '*' ? 'הכול' : describeItems(fig(), items));
  return {
    describe: () => mdText(def.title),
    steps: {
      show: (a) => `מופיעים: ${all(a.items)}${a.role ? ` (${ROLE_HE[a.role as Role] ?? a.role})` : ''}`,
      hide: (a) => `נעלמים: ${all(a.items)}`,
      hi: (a) => `מודגשים${a.role ? ` ב${ROLE_HE[a.role as Role] ?? a.role}` : ''}: ${all(a.items)}`,
      dim: (a) => `מועמים: ${all(a.items)}`,
      plain: (a) => `חוזרים לצבע הרגיל: ${all(a.items)}`,
    },
  };
}

const scenes: Record<string, SceneDef> = Object.fromEntries(Object.entries(FIGS).map(([name, def]) => [name, figScene(def)]));
export default scenes;
