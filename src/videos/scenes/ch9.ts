/**
 * Chapter 9 scenes (vectors): one vector picture in two views. `vecPlane` draws in the plane (x right,
 * y up, optional grid), `vecSpace` in space (an orthographic view: x toward the viewer down-left, y
 * right, z up). The steps are the same in both: named points, arrows, segments, lines, planes as
 * parallelograms, boxes, ticks, right-angle marks and angle arcs. An arrow or a dot drawn again with
 * the same key slides from where it was, so a vector can be carried head to tail, a point can walk
 * along a line.
 *
 * Steps, table text and the pure state (the drawing is in src/videos/board/scenes/ch9.tsx).
 */
import type { Role } from '../storyboard.ts';
import { list, md, mdText, type Args, type SceneDef } from './types.ts';

export type V = [number, number, number];

interface Stepped {
  step: string;
  args: Record<string, unknown>;
  t: number;
}

export type VsKind = 'axes' | 'grid' | 'dot' | 'arrow' | 'seg' | 'path' | 'plane' | 'ticks' | 'right' | 'angle' | 'caption' | 'note';

/** Something on the picture. Geometry is kept in 3D (the plane view has z = 0); the renderer projects it. */
export interface VsItem {
  key: string;
  kind: VsKind;
  /** The step that made it (or last moved it), and the seconds after it that it enters. */
  t: number;
  delay: number;
  role: Role;
  /** dot [p]; arrow/seg/ticks [a, b]; path/plane [...]; right/angle [vertex, a, b]. */
  pts: V[];
  /** KaTeX label (a caption: Hebrew text with $math$). */
  label?: string;
  /** Where the label sits: a compass point for dots ('ne', 's', ...), 'l'/'r' of an arrow or segment. */
  pos?: string;
  /** For arrows and segments: where along it the label sits (0..1). */
  at?: number;
  dashed?: boolean;
  closed?: boolean;
  n?: number;
  r?: number;
  /** The move that brought it here: how far its first point was (3D), when it is drawn again with the same key. */
  shift?: V;
  /** Drawn again or recoloured this many times (part of the React key, so its entrance runs again). */
  rev: number;
  /** When its colour last changed (recolour or dim). */
  colorT?: number;
}

export interface VsState {
  view: 'plane' | 'space';
  names: Record<string, V>;
  items: VsItem[];
}

// ---------------------------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------------------------

const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const role = (v: unknown, fallback: Role): Role => (typeof v === 'string' ? (v as Role) : fallback);

export const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a: V, k: number): V => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const len = (a: V) => Math.sqrt(dot(a, a));
export const unit = (a: V): V => {
  const l = len(a);
  return l > 1e-9 ? mul(a, 1 / l) : [0, 0, 0];
};

/** A point: a name defined earlier, or coordinates (two in the plane, three in space). */
export function resolvePoint(ref: unknown, names: Record<string, V>): V {
  if (typeof ref === 'string') return names[ref] ?? [0, 0, 0];
  if (Array.isArray(ref)) return [num(ref[0]), num(ref[1]), num(ref[2])];
  return [0, 0, 0];
}

/** The name's TeX: A' stays A', A1 becomes A_1. */
export const nameTex = (name: string) => name.replace(/^([A-Za-z])(\d+)$/, '$1_{$2}');

// ---------------------------------------------------------------------------------------------
// projection
// ---------------------------------------------------------------------------------------------

export const FRAME = { w: 560, h: 440 };

export interface Projection {
  /** Scene units of a point. */
  P: (v: V) => [number, number];
  /** Toward the viewer (depth = dot(v, toViewer)). */
  toViewer: V;
  /** Scene units per math unit. */
  scale: number;
}

/**
 * How math points map to the scene. The window (props x, y, z: [min, max]) is fitted inside the
 * frame with `margin` on every side; in space, its eight corners are what is fitted, unless
 * `fit` lists the points to fit (a picture that is much smaller than its box fills the frame).
 */
export function projector(view: 'plane' | 'space', props: Args): Projection {
  const range = (v: unknown, fb: [number, number]): [number, number] => (Array.isArray(v) && v.length === 2 ? [num(v[0]), num(v[1])] : fb);
  const xr = range(props.x, [-1, 6]);
  const yr = range(props.y, [-1, 6]);
  const zr = range(props.z, [-1, 6]);
  const margin = num(props.margin, 40);
  const top = num(props.top, margin);
  const bottom = num(props.bottom, margin);
  const left = num(props.left, margin);
  const right = num(props.right, margin);
  const boxW = FRAME.w - left - right;
  const boxH = FRAME.h - top - bottom;
  let raw: (v: V) => [number, number];
  let toViewer: V;
  if (view === 'plane') {
    raw = (v) => [v[0], v[1]];
    toViewer = [0, 0, 1];
  } else {
    const az = (num(props.az, 32) * Math.PI) / 180;
    const el = (num(props.el, 22) * Math.PI) / 180;
    const r: V = [-Math.sin(az), Math.cos(az), 0];
    const u: V = [-Math.sin(el) * Math.cos(az), -Math.sin(el) * Math.sin(az), Math.cos(el)];
    toViewer = [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)];
    raw = (v) => [dot(v, r), dot(v, u)];
  }
  // what is fitted: the listed points (props.fit), or the window's corners
  const corners: V[] = Array.isArray(props.fit) && props.fit.length ? props.fit.map((p) => resolvePoint(p, {})) : [];
  if (!corners.length) for (const x of xr) for (const y of yr) for (const z of view === 'plane' ? [0] : zr) corners.push([x, y, z]);
  const pr = corners.map(raw);
  const minX = Math.min(...pr.map((p) => p[0]));
  const maxX = Math.max(...pr.map((p) => p[0]));
  const minY = Math.min(...pr.map((p) => p[1]));
  const maxY = Math.max(...pr.map((p) => p[1]));
  const scale = Math.min(boxW / Math.max(1e-6, maxX - minX), boxH / Math.max(1e-6, maxY - minY));
  const ox = left + (boxW - (maxX - minX) * scale) / 2 - minX * scale;
  const oy = top + (boxH - (maxY - minY) * scale) / 2 + maxY * scale;
  return {
    P: (v) => {
      const [a, b] = raw(v);
      return [ox + a * scale, oy - b * scale];
    },
    toViewer,
    scale,
  };
}

/** The vertices of a box (A B C D on the floor, then A' B' C' D' above), and which one is hidden from the viewer. */
export function boxVertices(origin: V, size: V, toViewer: V): { verts: V[]; hidden: number } {
  const [a, b, c] = size;
  const floor: V[] = [
    [0, 0, 0],
    [a, 0, 0],
    [a, b, 0],
    [0, b, 0],
  ];
  const verts = [...floor, ...floor.map((p) => [p[0], p[1], c] as V)].map((p) => add(origin, p));
  let hidden = 0;
  verts.forEach((v, i) => {
    if (dot(v, toViewer) < dot(verts[hidden], toViewer) - 1e-9) hidden = i;
  });
  return { verts, hidden };
}

/** The twelve edges of a box, as vertex index pairs. */
export const BOX_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 4],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];

/** Points of an arc of radius r (3D units) at vertex v, from the direction of a to the direction of b. */
export function arcPoints(v: V, a: V, b: V, r: number, steps = 24): V[] {
  const e1 = unit(sub(a, v));
  const e2 = unit(sub(b, v));
  const cos = Math.max(-1, Math.min(1, dot(e1, e2)));
  const angle = Math.acos(cos);
  const w = unit(sub(e2, mul(e1, cos)));
  const out: V[] = [];
  for (let k = 0; k <= steps; k += 1) {
    const s = (angle * k) / steps;
    out.push(add(v, add(mul(e1, r * Math.cos(s)), mul(w, r * Math.sin(s)))));
  }
  return out;
}

/** The three corners of a right-angle mark of size s at vertex v, toward a and toward b. */
export function rightMark(v: V, a: V, b: V, s: number): V[] {
  const e1 = mul(unit(sub(a, v)), s);
  const e2 = mul(unit(sub(b, v)), s);
  return [add(v, e1), add(add(v, e1), e2), add(v, e2)];
}

// ---------------------------------------------------------------------------------------------
// state
// ---------------------------------------------------------------------------------------------

/** Seconds between the pieces one step draws (points, box edges, a walk's legs). */
export const VS_GAP = 0.25;
export const WALK_GAP = 0.7;

export function vecState(view: 'plane' | 'space', props: Args, steps: readonly Stepped[]): VsState {
  const s: VsState = { view, names: {}, items: [] };
  const byKey = new Map<string, VsItem>();
  const proj = projector(view, props);
  let auto = 0;

  const put = (item: Omit<VsItem, 'rev'>, keepPlace = true) => {
    const old = byKey.get(item.key);
    const full: VsItem = { ...item, rev: old ? old.rev + 1 : 0 };
    if (old && keepPlace) s.items.splice(s.items.indexOf(old), 1, full);
    else {
      if (old) s.items.splice(s.items.indexOf(old), 1);
      s.items.push(full);
    }
    byKey.set(item.key, full);
    return full;
  };
  const P = (ref: unknown) => resolvePoint(ref, s.names);
  const keyOf = (args: Args, prefix: string) => str(args.key) ?? `${prefix}${auto++}`;
  /** A move: drawn again with the same key, it slides from where its first point was. */
  const shiftFrom = (key: string, first: V): V | undefined => {
    const old = byKey.get(key);
    return old && old.pts.length ? sub(old.pts[0], first) : undefined;
  };
  const lineLike = (kind: 'arrow' | 'seg', args: Args, t: number, delay = num(args.delay, 0)) => {
    const a = P(args.from);
    const b = P(args.to);
    const key = keyOf(args, kind);
    const shift = args.slide === false ? undefined : shiftFrom(key, a);
    put({ key, kind, t, delay, role: role(args.role, kind === 'arrow' ? 'data' : 'muted'), pts: [a, b], label: str(args.label), pos: str(args.side), at: num(args.at, 0.5), dashed: args.dashed === true, shift });
  };

  for (const { step, args, t } of steps) {
    switch (step) {
      case 'axes':
        put({ key: 'axes', kind: 'axes', t, delay: 0, role: 'muted', pts: [] });
        break;
      case 'grid':
        put({ key: 'grid', kind: 'grid', t, delay: 0, role: 'muted', pts: [] });
        break;
      case 'def': {
        const pts = (args.pts ?? {}) as Record<string, unknown>;
        for (const [name, ref] of Object.entries(pts)) s.names[name] = P(ref);
        break;
      }
      case 'points': {
        const pts = (args.pts ?? {}) as Record<string, unknown>;
        for (const [name, ref] of Object.entries(pts)) s.names[name] = P(ref);
        const names = Array.isArray(args.names) ? args.names.filter((n): n is string => typeof n === 'string') : Object.keys(pts);
        const pos = (args.pos ?? {}) as Record<string, string>;
        const labels = (args.labels ?? {}) as Record<string, string>;
        names.forEach((name, i) => {
          const at = s.names[name] ?? [0, 0, 0];
          const key = `pt:${name}`;
          put({ key, kind: 'dot', t, delay: i * VS_GAP, role: role(args.role, 'text'), pts: [at], label: labels[name] ?? nameTex(name), pos: pos[name], r: args.dot === false ? 0 : num(args.r, 7), shift: shiftFrom(key, at) });
        });
        break;
      }
      case 'dot': {
        const at = P(args.at);
        const key = keyOf(args, 'dot');
        if (str(args.name)) s.names[str(args.name) as string] = at;
        put({ key, kind: 'dot', t, delay: num(args.delay, 0), role: role(args.role, 'accent'), pts: [at], label: str(args.label), pos: str(args.pos), r: num(args.r, 8), shift: shiftFrom(key, at) });
        break;
      }
      case 'arrow':
      case 'seg':
        lineLike(step, args, t);
        break;
      case 'line': {
        const p = P(args.through);
        const d = P(args.dir);
        const [t0, t1] = Array.isArray(args.t) ? [num(args.t[0], -1), num(args.t[1], 2)] : [-1, 2];
        const key = keyOf(args, 'line');
        const first = add(p, mul(d, t0));
        put({ key, kind: 'seg', t, delay: num(args.delay, 0), role: role(args.role, 'data'), pts: [first, add(p, mul(d, t1))], label: str(args.label), pos: str(args.side), at: num(args.at, 0.92), dashed: args.dashed === true, shift: shiftFrom(key, first) });
        break;
      }
      case 'walk': {
        const pts = Array.isArray(args.pts) ? args.pts.map(P) : [];
        const labels = Array.isArray(args.labels) ? args.labels : [];
        const sides = Array.isArray(args.sides) ? args.sides : [];
        const base = keyOf(args, 'walk');
        for (let k = 0; k + 1 < pts.length; k += 1)
          put({ key: `${base}.${k}`, kind: args.arrows === true ? 'arrow' : 'seg', t, delay: k * WALK_GAP, role: role(args.role, 'accent'), pts: [pts[k], pts[k + 1]], label: str(labels[k]), pos: str(sides[k]), at: 0.5, dashed: args.dashed !== false });
        break;
      }
      case 'path':
      case 'plane': {
        const pts = Array.isArray(args.pts) ? args.pts.map(P) : [];
        put({ key: keyOf(args, step), kind: step, t, delay: num(args.delay, 0), role: role(args.role, step === 'plane' ? 'data' : 'muted'), pts, label: str(args.label), pos: str(args.pos), closed: step === 'plane' || args.closed === true, dashed: args.dashed === true });
        break;
      }
      case 'box': {
        const origin = P(args.at ?? [0, 0, 0]);
        const size = P(args.size ?? [1, 1, 1]);
        const { verts, hidden } = boxVertices(origin, size, proj.toViewer);
        const names = Array.isArray(args.names) ? args.names.filter((n): n is string => typeof n === 'string') : [];
        names.forEach((n, i) => {
          if (verts[i]) s.names[n] = verts[i];
        });
        const base = keyOf(args, 'box');
        BOX_EDGES.forEach(([i, j], k) =>
          put({ key: `${base}.e${k}`, kind: 'seg', t, delay: k * 0.08, role: role(args.role, 'text'), pts: [verts[i], verts[j]], dashed: i === hidden || j === hidden }),
        );
        if (args.labels !== false) {
          const pos = (args.pos ?? {}) as Record<string, string>;
          names.forEach((n, i) => put({ key: `pt:${n}`, kind: 'dot', t, delay: 1 + i * 0.08, role: 'text', pts: [verts[i]], label: nameTex(n), pos: pos[n], r: 0 }));
        }
        break;
      }
      case 'ticks': {
        put({ key: keyOf(args, 'ticks'), kind: 'ticks', t, delay: 0, role: role(args.role, 'accent'), pts: [P(args.from), P(args.to)], n: Math.max(1, num(args.n, 2)) });
        break;
      }
      case 'right':
        put({ key: keyOf(args, 'right'), kind: 'right', t, delay: num(args.delay, 0), role: role(args.role, 'accent'), pts: [P(args.at), P(args.a), P(args.b)] });
        break;
      case 'angle':
        put({ key: keyOf(args, 'angle'), kind: 'angle', t, delay: num(args.delay, 0), role: role(args.role, 'result'), pts: [P(args.at), P(args.a), P(args.b)], label: str(args.label), pos: str(args.pos), r: num(args.r, 40) });
        break;
      case 'caption':
        put({ key: str(args.key) ?? 'caption', kind: 'caption', t, delay: 0, role: role(args.role, 'text'), pts: [], label: str(args.text), pos: str(args.pos) ?? 'top' }, false);
        break;
      case 'note': {
        const key = keyOf(args, 'note');
        put({ key, kind: 'note', t, delay: num(args.delay, 0), role: role(args.role, 'text'), pts: [P(args.at)], label: str(args.text), pos: str(args.pos) });
        break;
      }
      case 'color': {
        const keys = Array.isArray(args.keys) ? args.keys.map(String) : [];
        for (const k of keys) {
          const item = byKey.get(k) ?? byKey.get(`pt:${k}`);
          if (item) {
            const next = { ...item, role: role(args.role, item.role), colorT: t };
            s.items.splice(s.items.indexOf(item), 1, next);
            byKey.set(item.key, next);
          }
        }
        break;
      }
      case 'dim': {
        const keep = new Set(Array.isArray(args.keep) ? args.keep.map(String) : []);
        s.items = s.items.map((item) => {
          if (keep.has(item.key) || keep.has(item.key.replace(/^pt:/, '')) || item.kind === 'axes' || item.kind === 'grid' || item.kind === 'caption') return item;
          const next = { ...item, role: 'muted' as Role, colorT: t };
          byKey.set(item.key, next);
          return next;
        });
        break;
      }
      case 'remove': {
        const keys = Array.isArray(args.keys) ? args.keys.map(String) : [];
        for (const k of keys) {
          const item = byKey.get(k) ?? byKey.get(`pt:${k}`);
          if (item) {
            s.items.splice(s.items.indexOf(item), 1);
            byKey.delete(item.key);
          }
        }
        break;
      }
      case 'reset':
        s.items = s.items.filter((i) => i.kind === 'axes' || i.kind === 'grid');
        byKey.clear();
        for (const i of s.items) byKey.set(i.key, i);
        break;
      default:
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// definitions (what the storyboard table says)
// ---------------------------------------------------------------------------------------------

const ref = (v: unknown) => (Array.isArray(v) ? md(`(${v.join(', ')})`) : md(String(v)));
const labelOf = (a: Args) => (a.label ? ` ${md(String(a.label))}` : '');

const steps: SceneDef['steps'] = {
  axes: () => 'הצירים',
  grid: () => 'רשת משבצות וצירים',
  def: (a) => `מגדירים נקודות ${list(Object.keys((a.pts ?? {}) as object))}`,
  points: (a) => `נקודות ${list(Array.isArray(a.names) ? a.names : Object.keys((a.pts ?? {}) as object))}${a.dot === false ? ' (שמות בלבד)' : ''}`,
  dot: (a) => `נקודה ${ref(a.at)}${labelOf(a)}${a.key ? ` (${a.key})` : ''}`,
  arrow: (a) => `חץ מ-${ref(a.from)} אל ${ref(a.to)}${labelOf(a)}${a.key ? ` (${a.key}, מחליק אם כבר צויר)` : ''}`,
  seg: (a) => `קטע ${ref(a.from)}–${ref(a.to)}${labelOf(a)}`,
  line: (a) => `ישר דרך ${ref(a.through)} בכיוון ${ref(a.dir)}${labelOf(a)}`,
  walk: (a) => `מסלול ${list((a.pts as unknown[] | undefined)?.map((p) => (Array.isArray(p) ? `(${p.join(', ')})` : String(p))) ?? [])} נמתח קטע אחרי קטע`,
  path: (a) => `קו דרך ${list((a.pts as unknown[] | undefined)?.map((p) => (Array.isArray(p) ? `(${p.join(', ')})` : String(p))) ?? [])}`,
  plane: (a) => `מישור (מקבילית)${labelOf(a)}`,
  box: (a) => `תיבה ${list(a.size)}${Array.isArray(a.names) ? ` עם הקודקודים ${list(a.names)}` : ''}`,
  ticks: (a) => `הקטע ${ref(a.from)}–${ref(a.to)} מחולק ל-${a.n} חלקים שווים`,
  right: (a) => `סימן זווית ישרה ב-${ref(a.at)}`,
  angle: (a) => `קשת זווית ב-${ref(a.at)}${labelOf(a)}`,
  caption: (a) => `כיתוב: ${mdText(String(a.text ?? ''))}`,
  note: (a) => `כיתוב ליד ${ref(a.at)}: ${mdText(String(a.text ?? ''))}`,
  color: (a) => `צובעים מחדש: ${list(a.keys)}`,
  dim: (a) => `כל מה שעל ההדמיה מתעמעם${a.keep ? ` (חוץ מ-${list(a.keep)})` : ''}`,
  remove: (a) => `מורידים: ${list(a.keys)}`,
  reset: () => 'ההדמיה מתרוקנת',
};

const scenes: Record<string, SceneDef> = {
  /** Vectors in the plane. */
  vecPlane: {
    describe: (p) => `מישור וקטורים${p.grid ? ' עם רשת' : ''}`,
    steps,
  },
  /** Vectors in space: axes, points, arrows, planes, boxes. */
  vecSpace: {
    describe: () => 'מרחב תלת-ממדי',
    steps,
  },
};
export default scenes;
