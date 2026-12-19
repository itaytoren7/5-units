/**
 * Chapter 5 scenes (complex numbers): the powers of i going round, the multiplication grid where
 * i² turns into −1, matching real and imaginary parts, a parabola that never meets the axis, and
 * the Gauss plane, where conjugates mirror, products rotate, powers spiral and roots make polygons.
 *
 * Like chapter 4, every scene folds its steps into drawn pieces (see ./ch4.ts), so the drawing is a
 * pure function of (props, steps); the renderer is shared (board/scenes/ch4.tsx).
 */
import type { SceneStep } from '../board/model.ts';
import { list, md, type Args, type SceneDef } from './types.ts';
import { arrowHead2, besides, labelOf, num, pair, pathOf, pieceList, rightMark2, role, roleName, segLabelAt, str, strs, type Piece, type PieceList } from './ch4.ts';

type P2 = [number, number];
const rad = (deg: number) => (deg * Math.PI) / 180;
const circlePath = (c: P2, r: number) => `M ${c[0] - r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] + r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] - r} ${c[1]}`;
const rectPath = (x: number, y: number, w: number, h: number) => pathOf([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true);

// ---------------------------------------------------------------------------------------------
// The plane: a math window mapped to scene units, with axes
// ---------------------------------------------------------------------------------------------

const REGION = { left: 30, top: 18, width: 500, height: 404 };

export interface PlaneMap {
  X: (v: number) => number;
  Y: (v: number) => number;
  /** Scene units per unit along x (the same along y unless the aspect is free). */
  kx: number;
  ky: number;
  x: [number, number];
  y: [number, number];
}

export function planeMap(props: Args): PlaneMap {
  const x = pair(props.x) ?? [-5, 5];
  const y = pair(props.y) ?? [-4, 4];
  const sx = REGION.width / (x[1] - x[0]);
  const sy = REGION.height / (y[1] - y[0]);
  const free = props.aspect === 'free';
  const kx = free ? sx : Math.min(sx, sy);
  const ky = free ? sy : kx;
  const cx = REGION.left + REGION.width / 2;
  const cy = REGION.top + REGION.height / 2;
  const mx = (x[0] + x[1]) / 2;
  const my = (y[0] + y[1]) / 2;
  // with a fixed aspect the window grows to fill the region
  const hx = REGION.width / 2 / kx;
  const hy = REGION.height / 2 / ky;
  return { X: (v) => cx + (v - mx) * kx, Y: (v) => cy - (v - my) * ky, kx, ky, x: [mx - hx, mx + hx], y: [my - hy, my + hy] };
}

/** The axes, their ticks and numbers (imaginary ticks read 2i, −i, …), and optionally their names. */
function axes(list: PieceList, m: PlaneMap, props: Args) {
  const [x0, x1] = m.x;
  const [y0, y1] = m.y;
  const ox = m.X(0);
  const oy = m.Y(0);
  const L = REGION.left - 6;
  const R = REGION.left + REGION.width + 6;
  const T = REGION.top - 4;
  const B = REGION.top + REGION.height + 4;
  list.add({ kind: 'line', d: pathOf([[L, oy], [R, oy]]), role: 'muted', width: 2 });
  list.add({ kind: 'line', d: arrowHead2([L, oy], [R + 2, oy], 10), role: 'muted', width: 2, draw: false, delay: 0.4 });
  list.add({ kind: 'line', d: pathOf([[ox, B], [ox, T]]), role: 'muted', width: 2, delay: 0.1 });
  list.add({ kind: 'line', d: arrowHead2([ox, B], [ox, T - 2], 10), role: 'muted', width: 2, draw: false, delay: 0.5 });
  const tick = num(props.tick, 1);
  const every = num(props.every, Math.max(1, Math.ceil(38 / (m.kx * tick))));
  const everyY = num(props.everyY, Math.max(1, Math.ceil(30 / (m.ky * tick))));
  const imag = props.complex !== false;
  const fmt = (v: number) => String(Math.round(v * 1000) / 1000);
  let n = 0;
  for (let k = Math.ceil(x0 / tick); k * tick <= x1; k += 1) {
    if (k === 0) continue;
    const v = k * tick;
    const X = m.X(v);
    if (X < REGION.left || X > REGION.left + REGION.width - 8) continue;
    list.add({ kind: 'line', d: pathOf([[X, oy - 5], [X, oy + 5]]), role: 'muted', width: 1.6, draw: false, delay: 0.2 + n * 0.01 });
    if (props.numbers !== false && k % every === 0) list.add({ kind: 'label', x: X, y: oy + 20, tex: fmt(v), role: 'muted', size: 20, anim: 'fade', delay: 0.3 });
    n += 1;
  }
  for (let k = Math.ceil(y0 / tick); k * tick <= y1; k += 1) {
    if (k === 0) continue;
    const v = k * tick;
    const Y = m.Y(v);
    if (Y > REGION.top + REGION.height || Y < REGION.top + 8) continue;
    list.add({ kind: 'line', d: pathOf([[ox - 5, Y], [ox + 5, Y]]), role: 'muted', width: 1.6, draw: false, delay: 0.2 + n * 0.01 });
    if (props.numbers !== false && k % everyY === 0) {
      const tex = imag ? (v === 1 ? 'i' : v === -1 ? '-i' : `${fmt(v)}i`) : fmt(v);
      list.add({ kind: 'label', x: ox - 10 - tex.length * 5.5, y: Y, tex, role: 'muted', size: 20, anim: 'fade', delay: 0.3 });
    }
    n += 1;
  }
  if (props.names) axisNames(list, m, 0.4);
}

function axisNames(list: PieceList, m: PlaneMap, delay: number) {
  list.add({ kind: 'label', x: REGION.left + REGION.width - 30, y: m.Y(0) - 20, text: 'ממשי', role: 'muted', size: 20, delay });
  list.add({ kind: 'label', x: m.X(0) + 44, y: REGION.top + 8, text: 'מדומה', role: 'muted', size: 20, delay: delay + 0.6 });
}

// ---------------------------------------------------------------------------------------------
// The Gauss plane: generic steps on named points
// ---------------------------------------------------------------------------------------------

const GAUSS_STEPS: Record<string, (a: Args) => string> = {
  names: () => 'שמות הצירים: ממשי (אופקי), מדומה (אנכי)',
  point: (a) => `נקודה ${a.tex ? md(String(a.tex)) : md(String(a.name))} ב-${md(`(${list(a.at)})`)}${a.vec ? ', עם חץ מהראשית' : ''}${roleName(a.role, 'data')}`,
  vector: (a) => `חץ מ-${md(String(a.from ?? '0'))} אל ${md(String(Array.isArray(a.to) ? `(${list(a.to)})` : a.to))}${a.tex ? `, ${md(String(a.tex))}` : ''}`,
  seg: (a) => `קטע${a.dashed ? ' מקווקו' : ''} בין ${md(String(Array.isArray(a.from) ? `(${list(a.from)})` : a.from))} ל-${md(String(Array.isArray(a.to) ? `(${list(a.to)})` : a.to))}${a.tex || a.text ? `: ${labelOf(a)}` : ''}${roleName(a.role, 'accent')}`,
  legs: (a) => `משולש ישר-זווית מתחת ל-${md(String(a.of))}: ניצבים ${a.a ? md(String(a.a)) : 'a'} ו-${a.b ? md(String(a.b)) : 'b'}${a.r ? `, יתר ${md(String(a.r))}` : ''}`,
  mirror: (a) => `${md(String(a.tex ?? a.name))} מופיעה כשיקוף של ${md(String(a.of))} ${a.kind === 'neg' ? 'דרך הראשית' : 'בציר הממשי'}`,
  arc: (a) => `קשת זווית${a.of ? ` אל ${md(String(a.of))}` : ` מ-${num(a.from)}° עד ${num(a.to)}°`}${a.tex ? `: ${md(String(a.tex))}` : ''}${roleName(a.role, 'accent')}`,
  ray: (a) => `קרן מהראשית בזווית ${num(a.angle)}°${a.tex || a.text ? `: ${labelOf(a)}` : ''}${roleName(a.role, 'accent')}`,
  line: (a) => `ישר${a.dashed ? ' מקווקו' : ''} דרך ${md(`(${list(a.from)})`)} ו-${md(`(${list(a.to)})`)}${a.tex || a.text ? `: ${labelOf(a)}` : ''}${roleName(a.role, 'accent')}`,
  circle: (a) => `מעגל סביב ${md(`(${list(a.c)})`)} ברדיוס ${a.r}${a.fill ? ', וצביעת הפנים' : ''}${roleName(a.role, 'accent')}`,
  area: () => 'שטח נצבע',
  half: (a) => `חצי המישור ${a.above !== undefined ? `מעל ${md(`y = ${a.above}`)}` : a.right !== undefined ? `מימין ל-${md(`x = ${a.right}`)}` : ''} נצבע`,
  roots: (a) => `${a.n} נקודות על מעגל ברדיוס ${a.r}, מזווית ${num(a.start)}° ובקפיצות של ${360 / num(a.n, 1)}°${a.labels ? ` (${strs(a.labels).map(md).join(', ')})` : ''}`,
  polygon: (a) => `מצולע דרך ${strs(a.of).length ? strs(a.of).join(', ') : 'הנקודות'}${a.fill ? ', צבוע' : ''}`,
  chain: () => 'החצים של כל הנקודות, ראש לזנב: חוזרים לנקודת ההתחלה',
  powers: (a) => `החזקות ${md(`z^1, \\ldots, z^{${a.upto}}`)} בספירלה: כל פעם סיבוב ב-${a.deg}° ומתיחה פי ${a.r}`,
  tag: (a) => `כיתוב ${labelOf(a)}`,
  quadrants: () => 'מספרי הרביעים',
  dim: (a) => (a.only ? 'הסימונים הקודמים מתעמעמים' : 'מה שכבר משורטט מתעמעם'),
  reset: () => 'המישור מתנקה (הצירים נשארים)',
};

/** The pieces of the Gauss plane after its steps (axes at t0). */
export function gaussState(props: Args, steps: readonly SceneStep[], t0 = 0): Piece[] {
  const list = pieceList();
  const m = planeMap(props);
  const P: Record<string, P2> = { O: [0, 0] };
  const S = (p: P2): P2 => [m.X(p[0]), m.Y(p[1])];
  const origin = S([0, 0]);
  const at = (v: unknown): P2 | undefined => (typeof v === 'string' ? P[v] : pair(v));
  list.at(t0);
  axes(list, m, props);
  const baseCount = list.items.length;

  const dot = (p: P2, r: string, delay: number, size = 6) => {
    const s = S(p);
    list.add({ kind: 'dot', x: s[0], y: s[1], r: size, role: r as Piece['role'], delay });
  };
  const label = (p: P2, a: Args, r: string, delay: number, fallback?: string) => {
    const tex = str(a.tex) ?? fallback;
    const text = str(a.text);
    if (!tex && !text) return;
    const s = S(p);
    const [x, y] = besides(s, origin, num(a.dist, 22), str(a.pos));
    list.add({ kind: 'label', x, y, tex: text ? undefined : tex, text, role: r as Piece['role'], size: num(a.size, 24), delay: delay + 0.15 });
  };
  const arrow = (from: P2, to: P2, r: string, delay: number, width = 3) => {
    const a = S(from);
    const b = S(to);
    list.add({ kind: 'line', d: pathOf([a, b]), role: r as Piece['role'], width, delay, hi: true });
    list.add({ kind: 'line', d: arrowHead2(a, b, 12), role: r as Piece['role'], width, draw: false, delay: delay + 0.4 });
  };
  /** Points along an arc about c (scene units), from one math angle to another; past a full turn it spirals out. */
  const arcPts = (c: P2, r: number, from: number, to: number): P2[] => {
    const pts: P2[] = [];
    const steps = Math.max(8, Math.ceil(Math.abs(to - from) / 6));
    for (let i = 0; i <= steps; i += 1) {
      const deg = from + ((to - from) * i) / steps;
      const R = r + (Math.abs(deg - from) / 360) * 12;
      pts.push([c[0] + R * Math.cos(rad(deg)), c[1] - R * Math.sin(rad(deg))]);
    }
    return pts;
  };
  /** Where a ray from p at a math angle leaves the window. */
  const toEdge = (p: P2, deg: number): P2 => {
    const dx = Math.cos(rad(deg));
    const dy = Math.sin(rad(deg));
    const ts = [dx > 0 ? (m.x[1] - p[0]) / dx : dx < 0 ? (m.x[0] - p[0]) / dx : Infinity, dy > 0 ? (m.y[1] - p[1]) / dy : dy < 0 ? (m.y[0] - p[1]) / dy : Infinity];
    const t = Math.min(...ts) * 0.97;
    return [p[0] + dx * t, p[1] + dy * t];
  };

  const run = (step: string, a: Args) => {
    const delay = num(a.delay);
    list.group(str(a.group));
    switch (step) {
      case 'names':
        axisNames(list, m, delay);
        return;
      case 'point': {
        const p = at(a.at);
        if (!p) return;
        const name = String(a.name ?? '');
        if (name) P[name] = p;
        const r = role(a.role, 'data');
        if (a.vec) arrow([0, 0], p, r, delay);
        if (a.dot !== false) dot(p, r, delay + (a.vec ? 0.4 : 0), num(a.r, 6.5));
        label(p, a, r, delay + (a.vec ? 0.4 : 0), name || undefined);
        return;
      }
      case 'vector': {
        const to = at(a.to);
        const from = at(a.from ?? 'O');
        if (!to || !from) return;
        const r = role(a.role, 'data');
        arrow(from, to, r, delay);
        if (a.tex || a.text) {
          const [x, y] = segLabelAt(S(from), S(to), origin, num(a.dist, 20), str(a.pos));
          list.add({ kind: 'label', x, y, tex: str(a.tex), text: str(a.text), role: r, size: num(a.size, 24), delay: delay + 0.4 });
        }
        return;
      }
      case 'seg': {
        const p = at(a.from);
        const q = at(a.to);
        if (!p || !q) return;
        const r = role(a.role, 'accent');
        const dashed = a.dashed === true;
        list.add({ kind: 'line', d: pathOf([S(p), S(q)]), role: r, dashed, width: num(a.width, dashed ? 2.2 : 3), hi: !dashed && r !== 'muted', delay });
        if (a.tex || a.text) {
          const sp = S(p);
          const sq = S(q);
          const f = num(a.frac, 0.5);
          const [x, y] = segLabelAt(sp, [sp[0] + (sq[0] - sp[0]) * 2 * f, sp[1] + (sq[1] - sp[1]) * 2 * f], origin, num(a.dist, 20), str(a.pos));
          list.add({ kind: 'label', x, y, tex: str(a.tex), text: str(a.text), role: role(a.labelRole, r), size: num(a.size, 24), delay: delay + 0.35 });
        }
        return;
      }
      case 'legs': {
        const p = at(a.of);
        if (!p) return;
        const foot: P2 = [p[0], 0];
        const r = role(a.role, 'muted');
        list.add({ kind: 'line', d: pathOf([S([0, 0]), S(foot)]), role: 'data', width: 3, delay, hi: true });
        list.add({ kind: 'line', d: pathOf([S(foot), S(p)]), role: 'accent', width: 3, delay: delay + 0.4, hi: true });
        list.add({ kind: 'line', d: pathOf([S([0, 0]), S(p)]), role: r === 'muted' ? 'result' : r, width: 3, delay: delay + 0.8, hi: true });
        const corner = S(foot);
        list.add({ kind: 'line', d: rightMark2(corner, S([0, 0]), S(p), 12), role: 'muted', width: 1.8, draw: false, delay: delay + 0.6 });
        const below = p[1] >= 0 ? 's' : 'n';
        const side = p[0] >= 0 ? 'e' : 'w';
        if (a.a) list.add({ kind: 'label', ...xy(segLabelAt(S([0, 0]), S(foot), origin, 20, below)), tex: String(a.a), role: 'data', size: 24, delay: delay + 0.3 });
        if (a.b) list.add({ kind: 'label', ...xy(segLabelAt(S(foot), S(p), origin, 22, side)), tex: String(a.b), role: 'accent', size: 24, delay: delay + 0.7 });
        if (a.r) list.add({ kind: 'label', ...xy(segLabelAt(S([0, 0]), S(p), [S(foot)[0], S(foot)[1]], 22, str(a.rpos))), tex: String(a.r), role: 'result', size: 24, delay: delay + 1.1 });
        return;
      }
      case 'mirror': {
        const p = at(a.of);
        if (!p) return;
        const q: P2 = a.kind === 'neg' ? [-p[0], -p[1]] : [p[0], -p[1]];
        const name = String(a.name ?? '');
        if (name) P[name] = q;
        const r = role(a.role, 'accent');
        const sp = S(p);
        const sq = S(q);
        list.add({ kind: 'line', d: pathOf([sp, sq]), role: 'muted', dashed: true, width: 1.8, delay });
        const move = { dx: sp[0] - sq[0], dy: sp[1] - sq[1] };
        list.add({ kind: 'dot', x: sq[0], y: sq[1], r: 6.5, role: r, delay: delay + 0.1, move });
        const [x, y] = besides(sq, origin, num(a.dist, 22), str(a.pos));
        list.add({ kind: 'label', x, y, tex: str(a.tex) ?? name, role: r, size: num(a.size, 24), delay: delay + 1.0, anim: 'fade' });
        if (a.vec) arrow([0, 0], q, r, delay + 1.0, 2.6);
        return;
      }
      case 'arc': {
        const c = at(a.at) ?? [0, 0];
        const ofP = at(a.of);
        const to = ofP ? (Math.atan2(ofP[1] - c[1], ofP[0] - c[0]) * 180) / Math.PI : num(a.to);
        const toDeg = ofP && to < 0 && a.positive !== false ? to + 360 : to;
        const from = num(a.from);
        const r = role(a.role, 'accent');
        const pts = arcPts(S(c), num(a.r, 34), from, toDeg);
        list.add({ kind: 'line', d: pathOf(pts), role: r, width: num(a.width, 2.6), delay });
        if (a.arrow !== false && pts.length > 2) list.add({ kind: 'line', d: arrowHead2(pts[pts.length - 3], pts[pts.length - 1], 10), role: r, width: 2.6, draw: false, delay: delay + 0.45 });
        if (a.tex || a.text) {
          const mid = from + (toDeg - from) * num(a.labelAt, 0.5);
          const R = num(a.r, 34) + num(a.dist, 20) + (Math.abs(mid - from) / 360) * 12;
          const sc = S(c);
          list.add({ kind: 'label', x: sc[0] + R * Math.cos(rad(mid)), y: sc[1] - R * Math.sin(rad(mid)), tex: str(a.tex), text: str(a.text), role: r, size: num(a.size, 22), delay: delay + 0.35 });
        }
        return;
      }
      case 'ray': {
        const from = at(a.from) ?? [0, 0];
        const deg = num(a.angle);
        const end = toEdge(from, deg);
        const r = role(a.role, 'accent');
        const dashed = a.dashed === true;
        list.add({ kind: 'line', d: pathOf([S(from), S(end)]), role: r, dashed, width: num(a.width, 3), hi: !dashed, delay });
        if (a.tex || a.text) {
          const [x, y] = segLabelAt(S(from), S(end), origin, num(a.dist, 22), str(a.pos));
          const f = num(a.frac, 0.75);
          const s0 = S(from);
          const s1 = S(end);
          const mx = s0[0] + (s1[0] - s0[0]) * f;
          const my = s0[1] + (s1[1] - s0[1]) * f;
          const midx = (s0[0] + s1[0]) / 2;
          const midy = (s0[1] + s1[1]) / 2;
          list.add({ kind: 'label', x: x + mx - midx, y: y + my - midy, tex: str(a.tex), text: str(a.text), role: r, size: num(a.size, 22), delay: delay + 0.4 });
        }
        return;
      }
      case 'line': {
        let p = pair(a.from);
        let q = pair(a.to);
        if (!p || !q) return;
        if (a.full) {
          const deg = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
          const e1 = toEdge(p, deg);
          const e2 = toEdge(p, deg + 180);
          p = e2;
          q = e1;
        }
        const r = role(a.role, 'accent');
        const dashed = a.dashed === true;
        list.add({ kind: 'line', d: pathOf([S(p), S(q)]), role: r, dashed, width: num(a.width, 3), hi: !dashed, delay });
        if (a.tex || a.text) {
          const sp = S(p);
          const sq = S(q);
          const f = num(a.frac, 0.85);
          const [x, y] = segLabelAt(sp, [sp[0] + (sq[0] - sp[0]) * 2 * f, sp[1] + (sq[1] - sp[1]) * 2 * f], origin, num(a.dist, 22), str(a.pos));
          list.add({ kind: 'label', x, y, tex: str(a.tex), text: str(a.text), role: r, size: num(a.size, 22), delay: delay + 0.4 });
        }
        return;
      }
      case 'circle': {
        const c = at(a.c);
        if (!c) return;
        const R = num(a.r, 1) * m.kx;
        const r = role(a.role, 'accent');
        if (a.fill) list.add({ kind: 'area', d: circlePath(S(c), R), role: r, opacity: num(a.fill, 0.15), delay: delay + 0.4 });
        list.add({ kind: 'line', d: circlePath(S(c), R), role: r, dashed: a.dashed === true, width: num(a.width, 3), hi: a.dashed !== true, delay });
        return;
      }
      case 'area': {
        const pts = Array.isArray(a.pts) ? (a.pts as unknown[]).map((v) => at(v)).filter((p): p is P2 => !!p) : [];
        if (pts.length < 3) return;
        list.add({ kind: 'area', d: pathOf(pts.map(S), true), role: role(a.role, 'accent'), opacity: num(a.opacity, 0.18), delay });
        return;
      }
      case 'half': {
        const [x0, x1] = m.x;
        const [y0, y1] = m.y;
        let box: [number, number, number, number] | undefined;
        if (typeof a.above === 'number') box = [x0, a.above, x1, y1];
        else if (typeof a.below === 'number') box = [x0, y0, x1, a.below];
        else if (typeof a.right === 'number') box = [a.right, y0, x1, y1];
        else if (typeof a.left === 'number') box = [x0, y0, a.left, y1];
        if (!box) return;
        const [bx0, by0, bx1, by1] = box;
        list.add({ kind: 'area', d: pathOf([S([bx0, by0]), S([bx1, by0]), S([bx1, by1]), S([bx0, by1])], true), role: role(a.role, 'accent'), opacity: num(a.opacity, 0.16), delay });
        return;
      }
      case 'roots': {
        const n = Math.max(1, num(a.n, 3));
        const R = num(a.r, 1);
        const start = num(a.start);
        const prefix = str(a.prefix) ?? 'z';
        const r = role(a.role, 'result');
        const labels = strs(a.labels);
        const poss = strs(a.pos);
        const gap = num(a.gap, 0.55);
        // a new set of roots replaces any older set with the same prefix
        for (const k of Object.keys(P)) if (k.startsWith(prefix) && /^\d+$/.test(k.slice(prefix.length))) delete P[k];
        for (let k = 0; k < n; k += 1) {
          const deg = start + (360 * k) / n;
          const p: P2 = [R * Math.cos(rad(deg)), R * Math.sin(rad(deg))];
          P[`${prefix}${k}`] = p;
          const d = delay + k * gap;
          if (a.arcs && k > 0) {
            const pts = arcPts(origin, R * m.kx, deg - 360 / n, deg).map((q) => q);
            list.add({ kind: 'line', d: pathOf(pts), role: 'accent', width: 2.6, delay: d - gap * 0.6 });
          }
          if (a.vec) arrow([0, 0], p, r, d, 2.4);
          dot(p, r, d + (a.vec ? 0.35 : 0), 7);
          if (labels[k]) {
            const s = S(p);
            const [x, y] = besides(s, origin, num(a.dist, 26), poss[k]);
            list.add({ kind: 'label', x, y, tex: labels[k], role: r, size: num(a.size, 22), delay: d + 0.2 });
          }
        }
        return;
      }
      case 'polygon': {
        let names = strs(a.of);
        if (!names.length) {
          const prefix = str(a.prefix) ?? 'z';
          names = Object.keys(P).filter((k) => k.startsWith(prefix) && /\d+$/.test(k.slice(prefix.length)));
        }
        const pts = names.map((n) => P[n]).filter((p): p is P2 => !!p);
        if (pts.length < 2) return;
        const r = role(a.role, 'accent');
        if (a.fill) list.add({ kind: 'area', d: pathOf(pts.map(S), true), role: r, opacity: num(a.fill, 0.18), delay: delay + 0.5 });
        list.add({ kind: 'line', d: pathOf(pts.map(S), true), role: r, width: num(a.width, 2.8), delay, hi: true });
        return;
      }
      case 'chain': {
        const names = strs(a.of);
        let cur: P2 = at(a.at) ?? [0, 0];
        const r = role(a.role, 'accent');
        names.forEach((n, i) => {
          const v = P[n];
          if (!v) return;
          const next: P2 = [cur[0] + v[0], cur[1] + v[1]];
          arrow(cur, next, r, delay + i * 0.5, 2.6);
          cur = next;
        });
        const start = at(a.at) ?? [0, 0];
        dot(start, 'result', delay + names.length * 0.5 + 0.2, 8);
        return;
      }
      case 'powers': {
        const R = num(a.r, 1);
        const deg = num(a.deg, 45);
        const upto = num(a.upto, 4);
        const from = num(a.from, 1);
        const r = role(a.role, 'data');
        const shown = new Set((Array.isArray(a.labels) ? a.labels : []).filter((v): v is number => typeof v === 'number'));
        let prev: P2 | undefined;
        for (let k = from; k <= upto; k += 1) {
          const p: P2 = [R ** k * Math.cos(rad(deg * k)), R ** k * Math.sin(rad(deg * k))];
          P[`p${k}`] = p;
          const d = delay + (k - from) * num(a.gap, 0.45);
          if (prev) list.add({ kind: 'line', d: pathOf([S(prev), S(p)]), role: 'muted', dashed: true, width: 1.8, delay: d - 0.1 });
          dot(p, k === upto ? role(a.last, 'result') : r, d, k === upto ? 8 : 6);
          if (shown.has(k)) {
            const [x, y] = besides(S(p), origin, 24);
            list.add({ kind: 'label', x, y, tex: `z^{${k}}`, role: k === upto ? role(a.last, 'result') : r, size: 22, delay: d + 0.15 });
          }
          prev = p;
        }
        return;
      }
      case 'tag': {
        const p = at(a.at);
        const xy0 = pair(a.px) ?? (p ? S(p) : undefined);
        if (!xy0) return;
        list.add({ kind: 'label', x: xy0[0], y: xy0[1], tex: str(a.tex), text: str(a.text), role: role(a.role, 'text'), size: num(a.size, 24), delay, anim: 'pop' });
        return;
      }
      case 'quadrants': {
        const cx = [m.X((m.x[1] + 0) / 2), m.X((m.x[0] + 0) / 2)];
        const cy = [m.Y((m.y[1] + 0) / 2), m.Y((m.y[0] + 0) / 2)];
        const spots: [number, number, string][] = [
          [cx[0], cy[0], 'רביע 1'],
          [cx[1], cy[0], 'רביע 2'],
          [cx[1], cy[1], 'רביע 3'],
          [cx[0], cy[1], 'רביע 4'],
        ];
        spots.forEach(([x, y, text], i) => list.add({ kind: 'label', x, y, text, role: 'muted', size: 22, delay: delay + i * 0.25, anim: 'pop' }));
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

  for (const { step, args, t } of steps) {
    list.at(t);
    run(step, args);
  }
  return list.items;
}

const xy = (p: P2) => ({ x: p[0], y: p[1] });
// ---------------------------------------------------------------------------------------------
// Powers of i: four stations round a circle
// ---------------------------------------------------------------------------------------------

const IC: P2 = [280, 222];
const IR = 128;
/** Station k (1..4): i, −1, −i, 1, at 90°, 180°, 270°, 0°. */
const STATION = (k: number): P2 => {
  const deg = 90 * (((k - 1) % 4) + 1);
  return [IC[0] + IR * Math.cos(rad(deg)), IC[1] - IR * Math.sin(rad(deg))];
};
const VALUE = ['i', '-1', '-i', '1'];

export function iCycleState(_props: Args, steps: readonly SceneStep[], t0 = 0): Piece[] {
  const list = pieceList();
  list.at(t0);
  for (let k = 0; k < 4; k += 1) {
    // the dashed track between the stations, never through them
    const pts: P2[] = [];
    for (let i = 0; i <= 16; i += 1) {
      const deg = 90 * k + 15 + (60 * i) / 16;
      pts.push([IC[0] + IR * Math.cos(rad(deg)), IC[1] - IR * Math.sin(rad(deg))]);
    }
    list.add({ kind: 'line', d: pathOf(pts), role: 'muted', dashed: true, width: 1.6 });
  }
  let lit = 0;
  const station = (k: number, delay: number) => {
    const s = STATION(k);
    list.add({ kind: 'line', d: circlePath(s, 30), role: 'data', width: 2.6, delay });
    list.add({ kind: 'label', x: s[0], y: s[1], tex: VALUE[(k - 1) % 4], role: 'text', size: 30, delay: delay + 0.15, anim: 'pop' });
    const deg = 90 * k;
    const out = 30 + 30;
    list.add({ kind: 'label', x: s[0] + out * Math.cos(rad(deg)) * (k % 2 === 0 ? 1.1 : 0), y: s[1] - out * Math.sin(rad(deg)) * (k % 2 === 1 ? 0.85 : 0), tex: `i^{${k}}`, role: 'data', size: 26, delay: delay + 0.25 });
  };
  const hop = (k: number, delay: number) => {
    // an arrow along the circle from station k-1 to station k, ×i beside it
    const a = 90 * (k - 1) + 14;
    const b = 90 * k - 14;
    const pts: P2[] = [];
    for (let i = 0; i <= 16; i += 1) {
      const deg = a + ((b - a) * i) / 16;
      pts.push([IC[0] + IR * Math.cos(rad(deg)), IC[1] - IR * Math.sin(rad(deg))]);
    }
    list.add({ kind: 'line', d: pathOf(pts), role: 'accent', width: 3, delay, hi: true });
    list.add({ kind: 'line', d: arrowHead2(pts[14], pts[16], 11), role: 'accent', width: 3, draw: false, delay: delay + 0.45 });
    const m = (a + b) / 2;
    list.add({ kind: 'label', x: IC[0] + (IR + 30) * Math.cos(rad(m)), y: IC[1] - (IR + 30) * Math.sin(rad(m)), tex: '\\times i', role: 'accent', size: 22, delay: delay + 0.3 });
  };
  for (const { step, args, t } of steps) {
    list.at(t);
    if (step === 'power') {
      const upto = Math.min(4, num(args.upto, lit + 1));
      for (let k = lit + 1; k <= upto; k += 1) {
        const d = (k - lit - 1) * 0.8;
        if (k > 1) hop(k, d);
        station(k, d + (k > 1 ? 0.4 : 0));
      }
      lit = Math.max(lit, upto);
    } else if (step === 'cycle') {
      hop(5, 0);
      list.add({ kind: 'line', d: circlePath(STATION(1), 36), role: 'accent', width: 2.6, delay: 0.5 });
      list.add({ kind: 'label', x: IC[0], y: IC[1] - 18, tex: 'i^{5} = i', role: 'accent', size: 28, delay: 0.6, anim: 'pop' });
      list.add({ kind: 'label', x: IC[0], y: IC[1] + 22, text: 'מחזור של 4', role: 'accent', size: 24, delay: 0.9 });
    } else if (step === 'land') {
      const rem = Math.max(1, Math.min(4, num(args.rem, 1)));
      for (const p of list.items) if (p.kind === 'label' && (p.tex === 'i^{5} = i' || p.text === 'מחזור של 4')) p.dim = true;
      const tex = str(args.tex);
      list.add({ kind: 'label', x: IC[0], y: IC[1] + 62, ...(tex ? { tex } : { text: `שארית ${rem}` }), role: 'result', size: 24, delay: 0, anim: 'pop' });
      list.add({ kind: 'line', d: circlePath(STATION(rem), 38), role: 'result', width: 4, delay: 0.4, hi: true });
    }
  }
  return list.items;
}

// ---------------------------------------------------------------------------------------------
// The multiplication grid: every term times every term
// ---------------------------------------------------------------------------------------------

const GX = 150;
const GY = 96;
const GW = 150;
const GH = 104;
const cellAt = (n: number): P2 => [GX + (((n - 1) % 2) + 0.5) * GW, GY + (Math.floor((n - 1) / 2) + 0.5) * GH];

export function foilGridState(props: Args, steps: readonly SceneStep[], t0 = 0): Piece[] {
  const list = pieceList();
  let cells: string[] = [];
  let shown = 0;
  const set = (rows: string[], cols: string[], c: string[]) => {
    list.items.splice(0);
    cells = c;
    shown = 0;
    list.add({ kind: 'line', d: rectPath(GX, GY, 2 * GW, 2 * GH), role: 'muted', width: 2, draw: false });
    list.add({ kind: 'line', d: pathOf([[GX + GW, GY], [GX + GW, GY + 2 * GH]]), role: 'muted', width: 1.6, draw: false, delay: 0.1 });
    list.add({ kind: 'line', d: pathOf([[GX, GY + GH], [GX + 2 * GW, GY + GH]]), role: 'muted', width: 1.6, draw: false, delay: 0.1 });
    cols.forEach((tex, i) => list.add({ kind: 'label', x: GX + (i + 0.5) * GW, y: GY - 30, tex, role: 'accent', size: 30, delay: 0.2 + i * 0.15 }));
    rows.forEach((tex, i) => list.add({ kind: 'label', x: GX - 46, y: GY + (i + 0.5) * GH, tex, role: 'data', size: 30, delay: 0.4 + i * 0.15 }));
    list.add({ kind: 'label', x: GX - 46, y: GY - 30, tex: '\\times', role: 'muted', size: 26, delay: 0.2 });
  };
  list.at(t0);
  if (Array.isArray(props.rows)) set(strs(props.rows), strs(props.cols), strs(props.cells));
  for (const { step, args, t } of steps) {
    list.at(t);
    if (step === 'set') set(strs(args.rows), strs(args.cols), strs(args.cells));
    else if (step === 'cell') {
      const upto = Math.min(cells.length, num(args.upto, num(args.n, shown + 1)));
      const first = typeof args.n === 'number' ? num(args.n) : shown + 1;
      for (let n = first; n <= upto; n += 1) {
        const [x, y] = cellAt(n);
        list.add({ kind: 'label', x, y: y - 12, tex: cells[n - 1], role: 'text', size: 30, delay: (n - first) * num(args.gap, 0.5), anim: 'pop', group: `c${n}` });
      }
      shown = Math.max(shown, upto);
    } else if (step === 'flip') {
      const n = num(args.n, 4);
      const [x, y] = cellAt(n);
      list.add({ kind: 'line', d: pathOf([[x - 52, y - 4], [x + 52, y - 22]]), role: 'error', width: 2.6 });
      list.add({ kind: 'label', x, y: y + 28, tex: str(args.tex) ?? '', role: 'accent', size: 30, delay: 0.4, anim: 'pop' });
    } else if (step === 'cancel') {
      const ns = Array.isArray(args.cells) ? (args.cells as unknown[]).filter((v): v is number => typeof v === 'number') : [];
      ns.forEach((n, i) => {
        const [x, y] = cellAt(n);
        list.add({ kind: 'line', d: pathOf([[x - 50, y + 10], [x + 50, y - 34]]), role: 'error', width: 2.6, delay: i * 0.3 });
      });
      list.add({ kind: 'label', x: GX + 2 * GW + 56, y: GY + GH, tex: '0', role: 'error', size: 26, delay: 0.6, anim: 'pop' });
    } else if (step === 'sum') {
      list.add({ kind: 'label', x: GX + GW, y: GY + 2 * GH + 52, tex: str(args.tex) ?? '', role: 'result', size: 34, anim: 'pop' });
    }
  }
  return list.items;
}

// ---------------------------------------------------------------------------------------------
// Matching parts: real with real, imaginary with imaginary
// ---------------------------------------------------------------------------------------------

const PX = [76, 192, 368, 484];
const PY = 150;

export function partsMatchState(_props: Args, steps: readonly SceneStep[], t0 = 0): Piece[] {
  const list = pieceList();
  list.at(t0);
  for (const { step, args, t } of steps) {
    list.at(t);
    if (step === 'sides') {
      const vals = [...strs(args.left), ...strs(args.right)];
      vals.forEach((tex, i) => {
        const r = i % 2 === 0 ? 'data' : 'accent';
        const d = (i >= 2 ? 0.7 : 0) + (i % 2) * 0.2;
        list.add({ kind: 'area', d: rectPath(PX[i] - 54, PY - 34, 108, 68), role: r, opacity: 0.12, delay: d });
        list.add({ kind: 'line', d: rectPath(PX[i] - 54, PY - 34, 108, 68), role: r, width: 2, draw: false, delay: d });
        list.add({ kind: 'label', x: PX[i], y: PY, tex, role: 'text', size: 28, delay: d + 0.1, anim: 'pop' });
        list.add({ kind: 'label', x: PX[i], y: PY - 56, text: i % 2 === 0 ? 'ממשי' : 'מדומה', role: r, size: 20, delay: d + 0.2 });
      });
      list.add({ kind: 'label', x: (PX[1] + PX[2]) / 2, y: PY, tex: '=', role: 'text', size: 34, delay: 0.5 });
    } else if (step === 're' || step === 'im') {
      const re = step === 're';
      const a = PX[re ? 0 : 1];
      const b = PX[re ? 2 : 3];
      const y0 = PY + 36;
      const depth = re ? 70 : 40;
      const pts: P2[] = [];
      for (let i = 0; i <= 20; i += 1) {
        const s = i / 20;
        pts.push([a + (b - a) * s, y0 + depth * Math.sin(Math.PI * s)]);
      }
      const r = re ? 'data' : 'accent';
      list.add({ kind: 'line', d: pathOf(pts), role: r, width: 3, hi: true });
      list.add({ kind: 'label', x: 280, y: re ? 300 : 350, tex: str(args.tex) ?? '', role: r, size: 30, delay: 0.5, anim: 'pop' });
    } else if (step === 'result') {
      list.add({ kind: 'label', x: 280, y: 406, tex: str(args.tex) ?? '', role: 'result', size: 32, anim: 'pop' });
    }
  }
  return list.items;
}

// ---------------------------------------------------------------------------------------------
// A parabola above the axis: no real roots
// ---------------------------------------------------------------------------------------------

const PARAB_WINDOW = { x: [-1, 6], y: [-6, 15], aspect: 'free', complex: false, every: 1, everyY: 3 };
const parab = (x: number) => x * x - 4 * x + 13;

export function parabolaState(_props: Args, steps: readonly SceneStep[], t0 = 0): Piece[] {
  const list = pieceList();
  const m = planeMap(PARAB_WINDOW);
  list.at(t0);
  axes(list, m, PARAB_WINDOW);
  for (const { step, t } of steps) {
    list.at(t);
    if (step === 'graph') {
      const pts: P2[] = [];
      for (let i = 0; i <= 80; i += 1) {
        const x = 2 - 2.5 + (5 * i) / 80;
        if (parab(x) <= 15.2) pts.push([m.X(x), m.Y(parab(x))]);
      }
      list.add({ kind: 'line', d: pathOf(pts), role: 'data', width: 3.2, hi: true });
      list.add({ kind: 'label', x: m.X(4.2), y: m.Y(12.5), tex: 'x^2 - 4x + 13', role: 'data', size: 24, delay: 0.5 });
    } else if (step === 'miss') {
      list.add({ kind: 'dot', x: m.X(2), y: m.Y(9), r: 6.5, role: 'data' });
      list.add({ kind: 'line', d: pathOf([[m.X(2), m.Y(9)], [m.X(2), m.Y(0)]]), role: 'muted', dashed: true, width: 2 });
      list.add({ kind: 'label', x: m.X(4.4), y: m.Y(6), text: 'לא חותך את ציר $x$', role: 'error', size: 22, delay: 0.3 });
      list.add({ kind: 'label', x: m.X(4.4), y: m.Y(3.6), tex: '\\Delta < 0', role: 'error', size: 24, delay: 0.5 });
    } else if (step === 'roots') {
      list.add({ kind: 'dot', x: m.X(2), y: m.Y(0), r: 7, role: 'result' });
      list.add({ kind: 'label', x: m.X(2.5), y: m.Y(-2.4), tex: 'x = 2 \\pm 3i', role: 'result', size: 28, delay: 0.2, anim: 'pop' });
    } else if (step === 'conj') {
      list.add({ kind: 'label', x: m.X(2.5), y: m.Y(-4.6), text: 'צמודים: $2 + 3i$, $2 - 3i$', role: 'accent', size: 22, anim: 'pop' });
    }
  }
  return list.items;
}

// ---------------------------------------------------------------------------------------------
// Scene definitions
// ---------------------------------------------------------------------------------------------

const scenes: Record<string, SceneDef> = {
  gaussPlane: {
    describe: (p) => `מישור גאוס${p.names ? ' (ממשי, מדומה)' : ''}`,
    steps: GAUSS_STEPS,
  },
  iCycle: {
    describe: () => `מעגל עם ארבע תחנות: ${md('i, -1, -i, 1')}`,
    steps: {
      power: (a) => `החזקות עד ${md(`i^{${a.upto}}`)} נדלקות, וחץ ${md('\\times i')} בין כל שתיים`,
      cycle: () => `חץ חוזר מ-${md('1')} אל ${md('i')}: ${md('i^5 = i')}, מחזור של 4`,
      land: (a) => `${a.tex ? md(String(a.tex)) : `שארית ${num(a.rem, 1)}`}, והתחנה ${md(VALUE[(num(a.rem, 1) - 1) % 4])} נדלקת`,
    },
  },
  foilGrid: {
    describe: (p) => (Array.isArray(p.rows) ? `טבלת כפל: ${md(`(${strs(p.rows).join('+')})(${strs(p.cols).join('+')})`)}` : 'טבלת כפל ריקה'),
    steps: {
      set: (a) => `טבלת כפל: שורות ${strs(a.rows).map(md).join(', ')}, עמודות ${strs(a.cols).map(md).join(', ')}`,
      cell: (a) => (a.upto ? `התאים נמלאים עד תא ${a.upto}` : `תא ${a.n} נמלא`),
      flip: (a) => `תא ${a.n}: ${md('i^2')} נמחק והופך ל-${md(String(a.tex))}`,
      cancel: (a) => `התאים ${list(a.cells)} מבטלים זה את זה`,
      sum: (a) => `סכום הטבלה: ${md(String(a.tex))}`,
    },
  },
  partsMatch: {
    describe: () => 'שני צדי משוואה, כל צד מחולק לחלק ממשי ולחלק מדומה',
    steps: {
      sides: (a) => `משמאל ${strs(a.left).map(md).join(' | ')}, מימין ${strs(a.right).map(md).join(' | ')}`,
      re: (a) => `קשת מחברת ממשי לממשי: ${md(String(a.tex))}`,
      im: (a) => `קשת מחברת מדומה למדומה: ${md(String(a.tex))}`,
      result: (a) => `התוצאה: ${md(String(a.tex))}`,
    },
  },
  parabolaNoRoots: {
    describe: () => `צירים, לגרף של ${md('x^2 - 4x + 13')}`,
    steps: {
      graph: () => 'הפרבולה מצטיירת',
      miss: () => `הקודקוד ${md('(2, 9)')} מעל הציר: לא חותך את ציר ${md('x')}, ${md('\\Delta < 0')}`,
      roots: () => `${md('x = 2 \\pm 3i')} ליד ציר הסימטריה`,
      conj: () => `${md('2 + 3i')} ו-${md('2 - 3i')}: זוג צמודים, אחד מעל השני`,
    },
  },
};
export default scenes;

/** The pieces of any chapter 5 scene. */
export function complexState(scene: string, props: Args, steps: readonly SceneStep[], t0 = 0): Piece[] {
  if (scene === 'gaussPlane') return gaussState(props, steps, t0);
  if (scene === 'iCycle') return iCycleState(props, steps, t0);
  if (scene === 'foilGrid') return foilGridState(props, steps, t0);
  if (scene === 'partsMatch') return partsMatchState(props, steps, t0);
  if (scene === 'parabolaNoRoots') return parabolaState(props, steps, t0);
  return [];
}
export const COMPLEX_SCENES = Object.keys(scenes);
