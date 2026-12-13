/**
 * Chapter 8 scenes (analytic geometry): one coordinate plane, `anaPlane`, that every video of 8א–8ג
 * draws on. Steps add objects to it (points, segments, lines, circles, ellipses with foci, parabolas
 * with focus and directrix, right-angle marks, filled polygons, labels), recolour, dim or remove them,
 * and play "strobe" animations: a pencil on a string tracing an ellipse, a point sliding along a
 * parabola with its two equal distances, a family of lines sweeping across a curve, tangents sliding
 * along a parabola, circles whose centres run along a parabola, a circle shrinking to a point.
 *
 * Everything here is pure (state is a function of the props and the steps so far); the drawing is
 * in src/videos/board/scenes/ch8.tsx. Pure TS: the build and the table tool import it in Node.
 */
import type { Role } from '../storyboard.ts';
import { list, md, mdText, type Args, type SceneDef } from './types.ts';

// ---------------------------------------------------------------------------------------------
// Table text
// ---------------------------------------------------------------------------------------------

const pt = (v: unknown) => (Array.isArray(v) ? `(${v.join(', ')})` : String(v));
const term = (v: unknown, name: string, first = false) => {
  if (typeof v !== 'number') return `${first ? '' : '+ '}${v}${name}`;
  const k = name && Math.abs(v) === 1 ? '' : String(Math.round(Math.abs(v) * 1000) / 1000);
  if (first) return `${v < 0 ? '-' : ''}${k}${name}`;
  return `${v < 0 ? '-' : '+'} ${k}${name}`;
};
const lineText = (a: Args) => {
  if (typeof a.x === 'number') return md(`x = ${a.x}`);
  if (typeof a.m === 'number') return md(`y = ${term(a.m, 'x', true)} ${term(Number(a.q ?? 0), '')}`);
  return md(`${term(a.a, 'x', true)} ${term(a.b, 'y')} ${term(a.c, '')} = 0`);
};
const labelText = (a: Args) => (typeof a.label === 'string' ? `, מסומן ${a.label.includes('$') || /[֐-׿]/.test(a.label) ? mdText(a.label) : md(a.label)}` : '');
const ROLE_HE: Record<string, string> = { data: 'כחול', result: 'צהוב', accent: 'ירוק', error: 'אדום', omer: 'כתום', muted: 'אפור', text: 'לבן' };
const color = (a: Args) => (typeof a.role === 'string' && ROLE_HE[a.role] ? ` (${ROLE_HE[a.role]})` : '');

const scenes: Record<string, SceneDef> = {
  /** A coordinate plane with grid and axes; objects arrive step by step. */
  anaPlane: {
    describe: (p) => `מערכת צירים, ${md(`x`)} מ-${(p.x as number[])?.[0]} עד ${(p.x as number[])?.[1]}, ${md('y')} מ-${(p.y as number[])?.[0]} עד ${(p.y as number[])?.[1]}`,
    steps: {
      point: (a) => `נקודה ${md(pt([a.x, a.y]))}${labelText(a)}${color(a)}`,
      segment: (a) => `קטע מ-${pt(a.from)} עד ${pt(a.to)}${a.dashed ? ' (מקווקו)' : ''}${labelText(a)}${color(a)}`,
      line: (a) => `ישר ${lineText(a)} נמתח על המישור${labelText(a)}${color(a)}`,
      circle: (a) => `מעגל שמרכזו ${md(pt([a.cx, a.cy]))} ורדיוסו ${a.r} משורטט${color(a)}`,
      ellipse: (a) => `אליפסה ${md(`\\tfrac{x^2}{${Number(a.a) ** 2}} + \\tfrac{y^2}{${Number(a.b) ** 2}} = 1`)} משורטטת${a.foci ? ', עם המוקדים' : ''}${color(a)}`,
      parabola: (a) => `פרבולה ${md(`y^2 = ${2 * Number(a.p)}x`)} משורטטת${a.focus ? ', עם המוקד' : ''}${a.directrix ? ' והמדריך' : ''}${color(a)}`,
      angle: (a) => `סימן זווית ישרה ב-${pt(a.at)}`,
      perp: (a) => `אנך מ-${pt(a.from)} אל הישר ${lineText(a)}${labelText(a)}`,
      ticks: (a) => `הקטע מ-${pt(a.from)} עד ${pt(a.to)} מחולק ל-${a.n} חלקים שווים`,
      poly: (a) => `המצולע ${list((a.pts as unknown[]).map(pt))} נצבע${color(a)}`,
      label: (a) => `תווית ${typeof a.text === 'string' ? (a.text.includes('$') || /[֐-׿]/.test(a.text) ? mdText(a.text) : md(a.text)) : ''} ליד ${md(pt([a.x, a.y]))}${color(a)}`,
      pins: (a) => `חוט קשור לשני המוקדים, ועיפרון שמותח אותו מקיף ומשרטט את האליפסה (${md(`a = ${a.a}`)}, ${md(`b = ${a.b}`)})`,
      equal: (a) => `נקודה רצה על הפרבולה ${md(`y^2 = ${2 * Number(a.p)}x`)}, ושני המרחקים שלה, למוקד ולמדריך, נמתחים איתה; המסלול משורטט`,
      sweep: (a) => `משפחת ישרים מקבילים ${lineText({ ...a, c: 'c' })} גולשת על פני העקומה: חותך בכחול, משיק בירוק, מחוץ באפור`,
      tangents: (a) => `משיק גולש לאורך הפרבולה, מ-${md(`y_0 = ${a.from}`)} עד ${md(`y_0 = ${a.to}`)}, ונהיה שטוח יותר`,
      circles: () => 'מעגלים שעוברים דרך המוקד ומשיקים למדריך; המרכזים שלהם רצים על פרבולה',
      shrink: (a) => `המעגל מתכווץ אל המרכז ${md(pt([a.cx, a.cy]))} עד שנשארת נקודה`,
      hi: (a) => `מדגישים את ${list(a.ids)}${color(a)}`,
      dim: (a) => `${list(a.ids)} מתעמעמים`,
      remove: (a) => `${list(a.ids)} נמחקים`,
      reset: () => 'המישור מתרוקן',
    },
  },
};
export default scenes;

// ---------------------------------------------------------------------------------------------
// Geometry (pure, tested)
// ---------------------------------------------------------------------------------------------

export type Pt = [number, number];
export interface Win {
  x: [number, number];
  y: [number, number];
}
/** A general conic A x² + C y² + D x + E y + F = 0 (no xy term: all of the chapter's curves). */
export interface Conic {
  A: number;
  C: number;
  D: number;
  E: number;
  F: number;
}
/** A line a x + b y + c = 0. */
export interface LineEq {
  a: number;
  b: number;
  c: number;
}

export const circleConic = (cx: number, cy: number, r: number): Conic => ({ A: 1, C: 1, D: -2 * cx, E: -2 * cy, F: cx * cx + cy * cy - r * r });
export const ellipseConic = (a: number, b: number): Conic => ({ A: 1 / (a * a), C: 1 / (b * b), D: 0, E: 0, F: -1 });
export const parabolaConic = (p: number): Conic => ({ A: 0, C: 1, D: -2 * p, E: 0, F: 0 });

const EPS = 1e-9;

/** The drawing box of a math window inside the 560 × 440 scene: equal units on both axes, centred. */
export function planeBox(win: Win, frame = { w: 560, h: 440, margin: 20 }) {
  const spanX = win.x[1] - win.x[0];
  const spanY = win.y[1] - win.y[0];
  const unit = Math.min((frame.w - 2 * frame.margin) / spanX, (frame.h - 2 * frame.margin) / spanY);
  const width = unit * spanX;
  const height = unit * spanY;
  return { left: (frame.w - width) / 2, top: (frame.h - height) / 2, width, height, unit };
}

/** The part of the line a x + b y + c = 0 inside the window, or null when it misses it. */
export function clipLine(line: LineEq, win: Win): [Pt, Pt] | null {
  const { a, b, c } = line;
  const n = Math.hypot(a, b);
  if (n < EPS) return null;
  // a point on the line and its direction
  const p0: Pt = [(-a * c) / (n * n), (-b * c) / (n * n)];
  const d: Pt = [-b / n, a / n];
  let lo = -Infinity;
  let hi = Infinity;
  const clip = (p: number, dp: number, min: number, max: number) => {
    if (Math.abs(dp) < EPS) return p >= min - EPS && p <= max + EPS;
    let s1 = (min - p) / dp;
    let s2 = (max - p) / dp;
    if (s1 > s2) [s1, s2] = [s2, s1];
    lo = Math.max(lo, s1);
    hi = Math.min(hi, s2);
    return true;
  };
  if (!clip(p0[0], d[0], win.x[0], win.x[1]) || !clip(p0[1], d[1], win.y[0], win.y[1]) || lo > hi - EPS) return null;
  return [
    [p0[0] + lo * d[0], p0[1] + lo * d[1]],
    [p0[0] + hi * d[0], p0[1] + hi * d[1]],
  ];
}

/** The foot of the perpendicular from a point to a line. */
export function foot(p: Pt, line: LineEq): Pt {
  const { a, b, c } = line;
  const k = (a * p[0] + b * p[1] + c) / (a * a + b * b);
  return [p[0] - a * k, p[1] - b * k];
}

export const dist = (p: Pt, q: Pt) => Math.hypot(p[0] - q[0], p[1] - q[1]);

export type Meet = { kind: 'cut' | 'tangent' | 'none' | 'single'; pts: Pt[] };

/**
 * Where a line meets a conic: two points (cut), one double point (tangent), none, or one point of
 * a line that only meets it once without touching (`single`: e.g. a horizontal line and y² = 2px).
 */
export function meet(conic: Conic, line: LineEq): Meet {
  const { a, b, c } = line;
  const n = Math.hypot(a, b);
  const p0: Pt = [(-a * c) / (n * n), (-b * c) / (n * n)];
  const d: Pt = [-b / n, a / n];
  const { A, C, D, E, F } = conic;
  const al = A * d[0] * d[0] + C * d[1] * d[1];
  const be = 2 * A * p0[0] * d[0] + 2 * C * p0[1] * d[1] + D * d[0] + E * d[1];
  const ga = A * p0[0] * p0[0] + C * p0[1] * p0[1] + D * p0[0] + E * p0[1] + F;
  const at = (s: number): Pt => [p0[0] + s * d[0], p0[1] + s * d[1]];
  if (Math.abs(al) < 1e-7) {
    if (Math.abs(be) < EPS) return { kind: 'none', pts: [] };
    return { kind: 'single', pts: [at(-ga / be)] };
  }
  const disc = be * be - 4 * al * ga;
  const scale = Math.max(1, be * be, Math.abs(4 * al * ga));
  if (Math.abs(disc) <= 1e-7 * scale) return { kind: 'tangent', pts: [at(-be / (2 * al))] };
  if (disc < 0) return { kind: 'none', pts: [] };
  const r = Math.sqrt(disc);
  return { kind: 'cut', pts: [at((-be - r) / (2 * al)), at((-be + r) / (2 * al))] };
}

/** The point of y² = 2px at height y. */
export const onParabola = (p: number, y: number): Pt => [(y * y) / (2 * p), y];

// ---------------------------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------------------------

/** Where a label sits around its anchor. */
export type Pos = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw' | 'c';
const POSES: readonly Pos[] = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw', 'c'];

interface Base {
  id: string;
  /** Video time of the step that made it, and seconds after that it enters. */
  t: number;
  delay: number;
  role: Role;
  dim: boolean;
}
export interface Label {
  text: string;
  at: Pt;
  pos: Pos;
}
export interface StrobeFrame {
  segs: { from: Pt; to: Pt; role: Role; dashed?: boolean }[];
  dots: { at: Pt; role: Role; small?: boolean }[];
  lines: { ends: [Pt, Pt]; role: Role }[];
  circles: { c: Pt; r: number; role: Role }[];
}
export type PlaneObj = Base &
  (
    | { kind: 'point'; at: Pt; label?: Label }
    | { kind: 'segment'; from: Pt; to: Pt; dashed: boolean; label?: Label }
    | { kind: 'line'; ends: [Pt, Pt] | null; dashed: boolean; label?: Label }
    | { kind: 'circle'; c: Pt; r: number }
    | { kind: 'ellipse'; a: number; b: number }
    | { kind: 'parabola'; p: number; pts: Pt[] }
    | { kind: 'angle'; at: Pt; u: Pt; v: Pt }
    | { kind: 'poly'; pts: Pt[] }
    | { kind: 'ticks'; from: Pt; to: Pt; n: number }
    | { kind: 'label'; label: Label }
    | { kind: 'strobe'; frames: StrobeFrame[]; dt: number; keep: boolean; trace?: Pt[]; traceRole: Role }
  );

export interface PlaneState {
  win: Win;
  /** Grid spacing and tick-label spacing (0 = no tick labels). */
  grid: number;
  ticks: number;
  objects: PlaneObj[];
}

const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const pair = (v: unknown, fallback: [number, number]): [number, number] =>
  Array.isArray(v) && v.length === 2 && v.every((x) => typeof x === 'number') ? [v[0], v[1]] : fallback;
const role = (v: unknown, fallback: Role): Role => (typeof v === 'string' ? (v as Role) : fallback);
const pos = (v: unknown, fallback: Pos): Pos => (typeof v === 'string' && (POSES as string[]).includes(v) ? (v as Pos) : fallback);
const ids = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : typeof v === 'string' ? [v] : []);

/** Frames per second of the strobe animations. */
export const STROBE_FPS = 14;

/** Tick-label spacing for a unit size (scene units per math unit): labels at least ~56 units apart. */
export function autoTicks(unit: number): number {
  return [1, 2, 5, 10, 20].find((s) => s * unit >= 56) ?? 50;
}

/** The line of the step's args: `a, b, c` (general form), `m, q` (y = mx + q) or `x` (vertical). */
export function lineOf(args: Args): LineEq {
  if (typeof args.x === 'number') return { a: 1, b: 0, c: -args.x };
  if (typeof args.m === 'number') return { a: args.m, b: -1, c: num(args.q) };
  return { a: num(args.a), b: num(args.b, 1), c: num(args.c) };
}

function frames(count: number, make: (s: number, k: number) => StrobeFrame): StrobeFrame[] {
  return Array.from({ length: count }, (_, k) => make(count === 1 ? 1 : k / (count - 1), k));
}
const emptyFrame = (): StrobeFrame => ({ segs: [], dots: [], lines: [], circles: [] });

const SWEEP_ROLE: Record<Meet['kind'], Role> = { cut: 'data', tangent: 'accent', none: 'muted', single: 'error' };

export function planeState(props: Args, steps: readonly { step: string; args: Args; t: number }[]): PlaneState {
  const win: Win = { x: pair(props.x, [-10, 10]), y: pair(props.y, [-8, 8]) };
  const box = planeBox(win);
  const s: PlaneState = { win, grid: num(props.grid, 1), ticks: typeof props.ticks === 'number' ? props.ticks : autoTicks(box.unit), objects: [] };
  const byId = new Map<string, PlaneObj>();
  let auto = 0;

  /** A point given as [x, y], or by the id of a point already on the plane. */
  const at = (v: unknown): Pt => {
    if (typeof v === 'string') {
      const o = byId.get(v);
      if (o && o.kind === 'point') return o.at;
      return [0, 0];
    }
    return pair(v, [0, 0]);
  };
  const add = (o: PlaneObj) => {
    const old = byId.get(o.id);
    if (old) s.objects.splice(s.objects.indexOf(old), 1);
    byId.set(o.id, o);
    s.objects.push(o);
  };
  /** Common fields of an object made by a step. */
  const base = (args: Args, t: number, fallback: Role, delay = 0): Base => ({
    id: str(args.id) ?? `#${(auto += 1)}`,
    t,
    delay: num(args.delay, 0) + delay,
    role: role(args.role, fallback),
    dim: false,
  });
  const label = (args: Args, anchor: Pt, fallback: Pos): Label | undefined => {
    const text = str(args.label);
    return text ? { text, at: anchor, pos: pos(args.pos, fallback) } : undefined;
  };
  const dur = (args: Args, fallback: number) => Math.max(0.5, num(args.dur, fallback));
  const strobe = (args: Args, t: number, made: StrobeFrame[], d: number, trace?: Pt[], keep = true) =>
    add({ ...base(args, t, 'text'), kind: 'strobe', frames: made, dt: d / Math.max(1, made.length - 1), keep: args.keep === false ? false : keep, trace, traceRole: role(args.traceRole, 'text') });

  for (const { step, args, t } of steps) {
    switch (step) {
      case 'point': {
        const p: Pt = [num(args.x), num(args.y)];
        add({ ...base(args, t, 'data'), kind: 'point', at: p, label: label(args, p, 'ne') });
        break;
      }
      case 'segment': {
        const from = at(args.from);
        const to = at(args.to);
        const along = num(args.along, 0.5);
        const mid: Pt = [from[0] + (to[0] - from[0]) * along, from[1] + (to[1] - from[1]) * along];
        add({ ...base(args, t, 'text'), kind: 'segment', from, to, dashed: args.dashed === true, label: label(args, mid, 'n') });
        break;
      }
      case 'line': {
        const eq = lineOf(args);
        const ends = clipLine(eq, win);
        let anchor: Pt = ends ? [(ends[0][0] + ends[1][0]) / 2, (ends[0][1] + ends[1][1]) / 2] : [0, 0];
        if (typeof args.labelX === 'number' && Math.abs(eq.b) > EPS) anchor = [args.labelX, -(eq.a * args.labelX + eq.c) / eq.b];
        else if (typeof args.labelY === 'number' && Math.abs(eq.a) > EPS) anchor = [-(eq.b * args.labelY + eq.c) / eq.a, args.labelY];
        add({ ...base(args, t, 'text'), kind: 'line', ends, dashed: args.dashed === true, label: label(args, anchor, 'ne') });
        break;
      }
      case 'circle': {
        const c: Pt = [num(args.cx), num(args.cy)];
        add({ ...base(args, t, 'text'), kind: 'circle', c, r: num(args.r, 1) });
        break;
      }
      case 'ellipse': {
        const a = num(args.a, 1);
        const b = num(args.b, 1);
        const b0 = base(args, t, 'text');
        add({ ...b0, kind: 'ellipse', a, b });
        if (args.foci) {
          const c = Math.sqrt(Math.abs(a * a - b * b));
          const [f1, f2]: Pt[] = a >= b ? [[-c, 0], [c, 0]] : [[0, -c], [0, c]];
          const names = Array.isArray(args.fociLabels) ? (args.fociLabels as string[]) : ['F_1', 'F_2'];
          add({ ...base({ id: `${b0.id}.F1` }, t, 'accent', b0.delay + 0.6), kind: 'point', at: f1, label: names[0] ? { text: names[0], at: f1, pos: a >= b ? 's' : 'e' } : undefined });
          add({ ...base({ id: `${b0.id}.F2` }, t, 'accent', b0.delay + 0.75), kind: 'point', at: f2, label: names[1] ? { text: names[1], at: f2, pos: a >= b ? 's' : 'e' } : undefined });
        }
        break;
      }
      case 'parabola': {
        const p = num(args.p, 1);
        const b0 = base(args, t, 'text');
        add({ ...b0, kind: 'parabola', p, pts: parabolaPoints(p, win) });
        if (args.focus) {
          const f: Pt = [p / 2, 0];
          const text = str(args.focusLabel) ?? 'F';
          add({ ...base({ id: `${b0.id}.F` }, t, 'accent', b0.delay + 0.6), kind: 'point', at: f, label: text ? { text, at: f, pos: 'se' } : undefined });
        }
        if (args.directrix) {
          const ends = clipLine({ a: 1, b: 0, c: p / 2 }, win);
          const text = str(args.directrixLabel);
          const anchor: Pt = [-p / 2, win.y[1] - (win.y[1] - win.y[0]) * 0.08];
          add({ ...base({ id: `${b0.id}.d` }, t, 'data', b0.delay + 0.8), kind: 'line', ends, dashed: true, label: text ? { text, at: anchor, pos: 'w' } : undefined });
        }
        break;
      }
      case 'angle': {
        const p = at(args.at);
        add({ ...base(args, t, 'text'), kind: 'angle', at: p, u: at(args.u), v: at(args.v) });
        break;
      }
      case 'perp': {
        const p = at(args.from);
        const f = foot(p, lineOf(args));
        const b0 = base(args, t, 'accent');
        const along = num(args.along, 0.5);
        const mid: Pt = [p[0] + (f[0] - p[0]) * along, p[1] + (f[1] - p[1]) * along];
        add({ ...b0, kind: 'segment', from: p, to: f, dashed: true, label: label(args, mid, 'e') });
        // the right angle at the foot, between the perpendicular and the line
        const eq = lineOf(args);
        const dir: Pt = [f[0] - eq.b, f[1] + eq.a];
        add({ ...base({ id: `${b0.id}.angle` }, t, b0.role, b0.delay + 0.4), kind: 'angle', at: f, u: p, v: dir });
        break;
      }
      case 'poly':
        add({ ...base(args, t, 'data'), kind: 'poly', pts: (Array.isArray(args.pts) ? args.pts : []).map(at) });
        break;
      case 'ticks':
        add({ ...base(args, t, 'text'), kind: 'ticks', from: at(args.from), to: at(args.to), n: Math.max(2, Math.round(num(args.n, 2))) });
        break;
      case 'label': {
        const p: Pt = [num(args.x), num(args.y)];
        add({ ...base(args, t, 'text'), kind: 'label', label: { text: str(args.text) ?? '', at: p, pos: pos(args.pos, 'c') } });
        break;
      }
      case 'pins': {
        // a string tied to both foci, pulled tight by a pencil that goes once around
        const a = num(args.a, 5);
        const b = num(args.b, 3);
        const c = Math.sqrt(Math.abs(a * a - b * b));
        const [f1, f2]: Pt[] = a >= b ? [[-c, 0], [c, 0]] : [[0, -c], [0, c]];
        const d = dur(args, 5);
        const start = num(args.start, 70) * (Math.PI / 180);
        const ell = (th: number): Pt => [a * Math.cos(th), b * Math.sin(th)];
        const made = frames(Math.round(d * STROBE_FPS) + 1, (u) => {
          const P = ell(start + u * 2 * Math.PI);
          const f = emptyFrame();
          f.segs.push({ from: f1, to: P, role: 'data' }, { from: P, to: f2, role: 'data' });
          f.dots.push({ at: P, role: 'result' });
          return f;
        });
        const trace = Array.from({ length: 121 }, (_, k) => ell(start + (k / 120) * 2 * Math.PI));
        strobe(args, t, made, d, trace);
        break;
      }
      case 'equal': {
        // a point running along y² = 2px, joined to the focus and to the directrix
        const p = num(args.p, 4);
        const F: Pt = [p / 2, 0];
        const y0 = num(args.from, -4);
        const y1 = num(args.to, 4);
        const d = dur(args, 5);
        const made = frames(Math.round(d * STROBE_FPS) + 1, (u) => {
          const P = onParabola(p, y0 + u * (y1 - y0));
          const D: Pt = [-p / 2, P[1]];
          const f = emptyFrame();
          f.segs.push({ from: P, to: F, role: 'accent' }, { from: P, to: D, role: 'data' });
          f.dots.push({ at: D, role: 'data', small: true }, { at: P, role: 'result' });
          return f;
        });
        const trace = Array.from({ length: 121 }, (_, k) => onParabola(p, y0 + (k / 120) * (y1 - y0)));
        strobe(args, t, made, d, args.trace === false ? undefined : trace);
        break;
      }
      case 'sweep': {
        // parallel lines a x + b y + c = 0, c running from `from` to `to`, coloured by how they meet the curve
        const a = num(args.a, 1);
        const b = num(args.b, 1);
        const conic = conicOf(args);
        const d = dur(args, 4);
        const c0 = num(args.from, -10);
        const c1 = num(args.to, 10);
        const made = frames(Math.round(d * STROBE_FPS) + 1, (u) => {
          const eq = { a, b, c: c0 + u * (c1 - c0) };
          const f = emptyFrame();
          const ends = clipLine(eq, win);
          const m = conic ? meet(conic, eq) : { kind: 'none' as const, pts: [] };
          const r = SWEEP_ROLE[m.kind];
          if (ends) f.lines.push({ ends, role: r });
          for (const q of m.pts) f.dots.push({ at: q, role: r });
          return f;
        });
        strobe(args, t, made, d, undefined, false);
        break;
      }
      case 'tangents': {
        // the tangent y·y0 = p(x + x0) sliding along y² = 2px
        const p = num(args.p, 4);
        const y0 = num(args.from, 1);
        const y1 = num(args.to, 8);
        const d = dur(args, 4);
        const made = frames(Math.round(d * STROBE_FPS) + 1, (u) => {
          const P = onParabola(p, y0 + u * (y1 - y0));
          const f = emptyFrame();
          const ends = clipLine({ a: p, b: -P[1], c: p * P[0] }, win);
          if (ends) f.lines.push({ ends, role: 'accent' });
          f.dots.push({ at: P, role: 'result' });
          return f;
        });
        strobe(args, t, made, d, undefined, args.keep === true);
        break;
      }
      case 'circles': {
        // circles through the focus (p/2, 0) and tangent to the directrix x = −p/2: centres on y² = 2px
        const p = num(args.p, 4);
        const F: Pt = [p / 2, 0];
        const y0 = num(args.from, -5);
        const y1 = num(args.to, 5);
        const d = dur(args, 5);
        const made = frames(Math.round(d * STROBE_FPS) + 1, (u) => {
          const O = onParabola(p, y0 + u * (y1 - y0));
          const r = O[0] + p / 2;
          const f = emptyFrame();
          f.circles.push({ c: O, r, role: 'data' });
          f.segs.push({ from: O, to: F, role: 'accent' }, { from: O, to: [-p / 2, O[1]], role: 'accent' });
          f.dots.push({ at: O, role: 'result' });
          return f;
        });
        const trace = Array.from({ length: 121 }, (_, k) => onParabola(p, y0 + (k / 120) * (y1 - y0)));
        strobe(args, t, made, d, args.trace === true ? trace : undefined);
        break;
      }
      case 'shrink': {
        const c: Pt = [num(args.cx), num(args.cy)];
        const r0 = num(args.from, 5);
        const d = dur(args, 2);
        const made = frames(Math.round(d * STROBE_FPS) + 1, (u) => {
          const f = emptyFrame();
          const r = r0 * (1 - u);
          if (r > 0.05) f.circles.push({ c, r, role: 'data' });
          else f.dots.push({ at: c, role: 'result' });
          return f;
        });
        strobe(args, t, made, d);
        break;
      }
      case 'hi':
        for (const id of ids(args.ids)) {
          const o = byId.get(id);
          if (o) o.role = role(args.role, 'accent');
        }
        break;
      case 'dim':
        for (const id of ids(args.ids)) {
          const o = byId.get(id);
          if (o) o.dim = true;
        }
        break;
      case 'remove':
        for (const id of ids(args.ids)) {
          const o = byId.get(id);
          if (o) {
            s.objects.splice(s.objects.indexOf(o), 1);
            byId.delete(id);
          }
        }
        break;
      case 'reset':
        s.objects = [];
        byId.clear();
        break;
    }
  }
  return s;
}

/** The curve a sweep is measured against: `circle: [cx, cy, r]`, `ellipse: [a, b]` or `parabola: p`. */
function conicOf(args: Args): Conic | undefined {
  if (Array.isArray(args.circle)) {
    const [cx, cy, r] = args.circle as number[];
    return circleConic(cx, cy, r);
  }
  if (Array.isArray(args.ellipse)) {
    const [a, b] = args.ellipse as number[];
    return ellipseConic(a, b);
  }
  if (typeof args.parabola === 'number') return parabolaConic(args.parabola);
  return undefined;
}

/** Points of y² = 2px inside the window (from the bottom edge to the top one, or to the right edge). */
export function parabolaPoints(p: number, win: Win, count = 160): Pt[] {
  const yMax = Math.sqrt(Math.max(0, 2 * p * win.x[1]));
  const lo = Math.max(win.y[0], -yMax);
  const hi = Math.min(win.y[1], yMax);
  return Array.from({ length: count + 1 }, (_, k) => onParabola(p, lo + ((hi - lo) * k) / count));
}
