/**
 * Chapter 6 scenes (calculus): one reusable coordinate picture, `calcPlot`, driven by steps. Curves
 * are given as small math expressions ("x^3 - 2x", "sin(2x)", "e^(-x^2)"), so a storyboard can draw
 * any function; points, tangents (still or sliding along the curve), shaded areas, asymptotes, a
 * sign table aligned under the x axis, and solids of revolution are drawn on top. With `axes: false`
 * the same window is a plain canvas for shapes (a fence, a box, a can) in math coordinates.
 *
 * Steps, table text and state are here (pure TypeScript, run by Node and the tests); the drawing is
 * in src/videos/board/scenes/ch6.tsx.
 */
import { list, md, mdText, type Args, type SceneDef } from './types.ts';

// ---------------------------------------------------------------------------------------------
// Expressions
// ---------------------------------------------------------------------------------------------

export type Fn = (x: number) => number;

const FUNCS: Record<string, Fn> = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  ln: Math.log,
  exp: Math.exp,
  sqrt: Math.sqrt,
  abs: Math.abs,
};
const CONSTS: Record<string, number> = { pi: Math.PI, e: Math.E };

type Token = { kind: 'num'; value: number } | { kind: 'id'; value: string } | { kind: 'op'; value: string };

function tokenize(src: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) i += 1;
    else if (/[0-9.]/.test(c)) {
      const m = /^[0-9]*\.?[0-9]+|^[0-9]+\.?/.exec(src.slice(i))!;
      out.push({ kind: 'num', value: Number(m[0]) });
      i += m[0].length;
    } else if (/[a-z]/i.test(c)) {
      // a known name is read whole; otherwise one letter at a time, so "2xe" never happens by accident
      const word = /^[a-z]+/i.exec(src.slice(i))![0];
      const name = Object.keys(FUNCS).find((f) => word.startsWith(f)) ?? (word.startsWith('pi') ? 'pi' : word[0]);
      out.push({ kind: 'id', value: name });
      i += name.length;
    } else if ('+-*/^()'.includes(c)) {
      out.push({ kind: 'op', value: c });
      i += 1;
    } else throw new Error(`bad character "${c}" in "${src}"`);
  }
  return out;
}

/**
 * A math expression in x as a function: numbers, x, pi, e, + − * / ^, parentheses, sin cos tan ln
 * exp sqrt abs (with parentheses), and implicit products ("3x^2", "2(x+1)", "x sin(x)").
 */
export function compileExpr(src: string): Fn {
  const tokens = tokenize(src);
  let p = 0;
  const peek = () => tokens[p];
  const isOp = (v: string) => peek()?.kind === 'op' && peek().value === v;
  const fail = (why: string): never => {
    throw new Error(`${why} in "${src}"`);
  };

  // expr := term (('+'|'-') term)*
  const expr = (): Fn => {
    let left = term();
    while (isOp('+') || isOp('-')) {
      const op = tokens[p++].value;
      const a = left;
      const b = term();
      left = op === '+' ? (x) => a(x) + b(x) : (x) => a(x) - b(x);
    }
    return left;
  };
  // term := unary (('*'|'/'|implicit) unary)*
  const startsFactor = () => {
    const t = peek();
    return !!t && (t.kind !== 'op' || t.value === '(');
  };
  const term = (): Fn => {
    let left = unary();
    for (;;) {
      if (isOp('*') || isOp('/')) {
        const op = tokens[p++].value;
        const a = left;
        const b = unary();
        left = op === '*' ? (x) => a(x) * b(x) : (x) => a(x) / b(x);
      } else if (startsFactor()) {
        const a = left;
        const b = power();
        left = (x) => a(x) * b(x);
      } else return left;
    }
  };
  // unary := '-' unary | power   (so -x^2 is -(x^2))
  const unary = (): Fn => {
    if (isOp('-')) {
      p += 1;
      const a = unary();
      return (x) => -a(x);
    }
    if (isOp('+')) {
      p += 1;
      return unary();
    }
    return power();
  };
  // power := atom ('^' unary)?   (right-associative)
  const power = (): Fn => {
    const base = atom();
    if (isOp('^')) {
      p += 1;
      const ex = unary();
      return (x) => Math.pow(base(x), ex(x));
    }
    return base;
  };
  const atom = (): Fn => {
    const t = tokens[p++];
    if (!t) return fail('unexpected end');
    if (t.kind === 'num') return () => t.value;
    if (t.kind === 'op' && t.value === '(') {
      const inner = expr();
      if (!isOp(')')) fail('missing ")"');
      p += 1;
      return inner;
    }
    if (t.kind === 'id') {
      if (t.value === 'x') return (x) => x;
      if (t.value in CONSTS) {
        const v = CONSTS[t.value];
        return () => v;
      }
      const f = FUNCS[t.value];
      if (f) {
        if (!isOp('(')) fail(`${t.value} needs parentheses`);
        const arg = atom();
        return (x) => f(arg(x));
      }
      return fail(`unknown name "${t.value}"`);
    }
    return fail(`unexpected "${t.value}"`);
  };

  const f = expr();
  if (p !== tokens.length) fail(`unexpected "${tokens[p].value}"`);
  return f;
}

const compiled = new Map<string, Fn>();
/** `compileExpr`, cached. */
export function fn(src: string): Fn {
  let f = compiled.get(src);
  if (!f) {
    f = compileExpr(src);
    compiled.set(src, f);
  }
  return f;
}

/** A number argument: a number, or an expression without x ("pi/2", "sqrt(2)"). */
export function val(v: unknown, fallback = 0): number {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.trim()) {
    const n = fn(v)(0);
    if (Number.isFinite(n)) return n;
  }
  return fallback;
}

/** The slope of f at x (central difference). */
export function slopeAt(f: Fn, x: number, h = 1e-4): number {
  return (f(x + h) - f(x - h)) / (2 * h);
}

// ---------------------------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------------------------

export type Role = 'text' | 'data' | 'result' | 'accent' | 'error' | 'omer' | 'muted';
type Step = { step: string; args: Args; t: number };

const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const role = (v: unknown, fallback: Role): Role => (typeof v === 'string' ? (v as Role) : fallback);
const pt = (v: unknown): [number, number] => (Array.isArray(v) ? [val(v[0]), val(v[1])] : [0, 0]);
const nums = (v: unknown) => (Array.isArray(v) ? v.map((x) => val(x)) : []);

/** Tick marks: numbers, or [value, tex label] pairs. */
export function ticks(v: unknown): { v: number; tex: string }[] {
  if (!Array.isArray(v)) return [];
  return v.map((tk) => (Array.isArray(tk) ? { v: val(tk[0]), tex: String(tk[1]) } : { v: val(tk), tex: String(tk) }));
}

interface Base {
  /** Step time and order within it; `delay` = seconds after t that it enters. */
  t: number;
  delay: number;
  /** When it leaves the picture (replaced, hidden, or a reset). */
  gone?: number;
  /** A name given in the step (`name`), so a later `hide` can take it away. */
  name?: string;
}
export type PlotEl = Base &
  (
    | { kind: 'curve'; id: string; f: string; from: number; to: number; role: Role; dashed: boolean; label?: string; at?: [number, number] }
    | { kind: 'point'; x: number; y: number; role: Role; label?: string; dx: number; dy: number; guides: boolean; hollow: boolean }
    | { kind: 'tangent'; f: string; x: number; y: number; m: number; role: Role; len: number; label?: string; dx: number; dy: number }
    | { kind: 'slide'; f: string; from: number; to: number; dur: number; len: number; tangent: boolean; color: boolean; link?: [number, number]; label?: string; dx: number; dy: number }
    | { kind: 'area'; f: string; g: string; from: number; to: number; role: Role; signed: boolean; label?: string; at?: [number, number] }
    | { kind: 'segment'; a: [number, number]; b: [number, number]; role: Role; dashed: boolean; width: number; arrow: boolean; label?: string; at?: [number, number]; text?: string }
    | { kind: 'poly'; pts: [number, number][]; role: Role; fill: number; dashed: boolean; closed: boolean }
    | { kind: 'ellipse'; c: [number, number]; rx: number; ry: number; from?: number; to?: number; role: Role; dashed: boolean; fill: number }
    | { kind: 'label'; at: [number, number]; tex?: string; text?: string; role: Role; size: number; from?: [number, number] }
    | { kind: 'glow'; f: string; from: number; to: number; role: Role }
    | { kind: 'solid'; f: string; g?: string; from: number; to: number; n: number }
    | { kind: 'disc'; f: string; x: number; label?: string }
    | { kind: 'sweepRect'; f: string; from: number; to: number; dur: number }
  );

export interface SignCell {
  i: number;
  sign: '+' | '-' | '0';
  t: number;
  delay: number;
  /** f's arrow in the second row (none when the row is not shown). */
  arrow: boolean;
}
export interface SignTable {
  /** The boundaries on the x axis (critical points, points out of the domain). */
  at: number[];
  labels: string[];
  /** Boundaries out of the domain (drawn as a double bar). */
  holes: number[];
  /** Row names, TeX. */
  rows: string[];
  t: number;
  cells: SignCell[];
}

export interface CalcPlotState {
  x: [number, number];
  y: [number, number];
  axes: boolean;
  /** Room is kept under the graph for a sign table. */
  hasTable: boolean;
  xTicks: { v: number; tex: string }[];
  yTicks: { v: number; tex: string }[];
  xName: string;
  yName: string;
  els: PlotEl[];
  table?: SignTable;
}

/** Seconds between the discs of a solid as they appear. */
export const DISC_GAP = 0.22;

/** The board's picture after its steps: a pure function, so a seek draws the same thing as playing. */
export function calcPlotState(props: Args, steps: readonly Step[]): CalcPlotState {
  const s: CalcPlotState = {
    x: (Array.isArray(props.x) ? nums(props.x) : [-5, 5]) as [number, number],
    y: (Array.isArray(props.y) ? nums(props.y) : [-4, 4]) as [number, number],
    axes: props.axes !== false,
    hasTable: props.table === true,
    xTicks: ticks(props.xTicks),
    yTicks: ticks(props.yTicks),
    xName: str(props.xName) ?? 'x',
    yName: str(props.yName) ?? 'y',
    els: [],
  };
  const curves = new Map<string, string>();
  // the function behind `on` (a curve's id) or `f` (an expression)
  const fOf = (a: Args) => str(a.f) ?? curves.get(String(a.on)) ?? '0';
  const label = (a: Args) => str(a.label);
  const at = (a: Args) => (Array.isArray(a.at) ? pt(a.at) : undefined);
  // a new tangent on a curve replaces the one before
  const retire = (f: string, t: number) => {
    for (const e of s.els) if ((e.kind === 'tangent' || e.kind === 'slide') && e.f === f && e.gone === undefined) e.gone = t;
  };

  for (const { step, args: a, t } of steps) {
    const base = { t, delay: val(a.delay), name: str(a.name) };
    switch (step) {
      case 'curve': {
        const id = str(a.id) ?? `c${curves.size + 1}`;
        const f = str(a.f) ?? '0';
        fn(f);
        curves.set(id, f);
        s.els.push({ ...base, kind: 'curve', id, f, from: val(a.from, s.x[0]), to: val(a.to, s.x[1]), role: role(a.role, 'text'), dashed: a.dashed === true, label: label(a), at: at(a) });
        break;
      }
      case 'point': {
        const x = val(a.x);
        const y = a.y !== undefined ? val(a.y) : fn(fOf(a))(x);
        s.els.push({ ...base, kind: 'point', x, y, role: role(a.role, 'result'), label: label(a), dx: val(a.dx, 0), dy: val(a.dy, -30), guides: a.guides === true, hollow: a.hollow === true });
        break;
      }
      case 'tangent': {
        const f = fOf(a);
        const x = val(a.x);
        retire(f, t);
        s.els.push({ ...base, kind: 'tangent', f, x, y: fn(f)(x), m: slopeAt(fn(f), x), role: role(a.role, 'accent'), len: val(a.len, 230), label: label(a), dx: val(a.dx, 0), dy: val(a.dy, -40) });
        break;
      }
      case 'slide': {
        const f = fOf(a);
        retire(f, t);
        s.els.push({
          ...base,
          kind: 'slide',
          f,
          from: val(a.from),
          to: val(a.to),
          dur: val(a.dur, 3),
          len: val(a.len, 230),
          tangent: a.tangent !== false,
          color: a.color !== false,
          link: Array.isArray(a.link) ? pt(a.link) : undefined,
          label: label(a),
          dx: val(a.dx, 0),
          dy: val(a.dy, -40),
        });
        break;
      }
      case 'area':
        s.els.push({ ...base, kind: 'area', f: fOf(a), g: str(a.g) ?? curves.get(String(a.under)) ?? '0', from: val(a.from), to: val(a.to), role: role(a.role, 'data'), signed: a.signed === true, label: label(a), at: at(a) });
        break;
      case 'vline':
      case 'hline': {
        const v = val(step === 'vline' ? a.x : a.y);
        const [a1, b1]: [[number, number], [number, number]] = step === 'vline' ? [[v, s.y[0]], [v, s.y[1]]] : [[s.x[0], v], [s.x[1], v]];
        s.els.push({ ...base, kind: 'segment', a: a1, b: b1, role: role(a.role, 'muted'), dashed: a.dashed !== false, width: val(a.width, 2.2), arrow: false, label: label(a), at: at(a) });
        break;
      }
      case 'segment':
        s.els.push({ ...base, kind: 'segment', a: pt(a.a), b: pt(a.b), role: role(a.role, 'text'), dashed: a.dashed === true, width: val(a.width, 3), arrow: a.arrow === true, label: label(a), at: at(a), text: str(a.text) });
        break;
      case 'poly':
        s.els.push({ ...base, kind: 'poly', pts: Array.isArray(a.pts) ? a.pts.map(pt) : [], role: role(a.role, 'text'), fill: val(a.fill, 0), dashed: a.dashed === true, closed: a.closed !== false });
        break;
      case 'ellipse': {
        const rx = val(a.rx, val(a.r, 1));
        s.els.push({ ...base, kind: 'ellipse', c: pt(a.c), rx, ry: val(a.ry, rx), from: a.from !== undefined ? val(a.from) : undefined, to: a.to !== undefined ? val(a.to) : undefined, role: role(a.role, 'text'), dashed: a.dashed === true, fill: val(a.fill, 0) });
        break;
      }
      case 'label':
        s.els.push({ ...base, kind: 'label', at: pt(a.at), tex: str(a.tex), text: str(a.text), role: role(a.role, 'text'), size: val(a.size, 26), from: Array.isArray(a.from) ? pt(a.from) : undefined });
        break;
      case 'glow':
        s.els.push({ ...base, kind: 'glow', f: fOf(a), from: val(a.from, s.x[0]), to: val(a.to, s.x[1]), role: role(a.role, 'accent') });
        break;
      case 'table': {
        const at = nums(a.at);
        s.table = { at, labels: Array.isArray(a.labels) ? a.labels.map(String) : at.map(String), holes: nums(a.holes), rows: Array.isArray(a.rows) ? a.rows.map(String) : ["f'", 'f'], t, cells: [] };
        break;
      }
      case 'sign': {
        if (!s.table) break;
        const i = val(a.i);
        const sign = a.s === '-' || a.s === '−' ? '-' : a.s === '0' ? '0' : '+';
        s.table.cells = [...s.table.cells.filter((c) => c.i !== i), { i, sign, t, delay: val(a.delay), arrow: s.table.rows.length > 1 }];
        // the curve over that interval lights up: green while it rises, red while it falls
        const on = str(a.on) ? curves.get(String(a.on)) : undefined;
        if (on) {
          const bounds = [s.x[0], ...s.table.at, s.x[1]];
          s.els.push({ ...base, kind: 'glow', f: on, from: bounds[i], to: bounds[i + 1], role: sign === '-' ? 'error' : 'accent' });
        }
        break;
      }
      case 'solid':
        s.els.push({ ...base, kind: 'solid', f: fOf(a), g: str(a.g), from: val(a.from), to: val(a.to), n: val(a.n, 7) });
        break;
      case 'disc':
        s.els.push({ ...base, kind: 'disc', f: fOf(a), x: val(a.x), label: label(a) });
        break;
      case 'sweepRect':
        s.els.push({ ...base, kind: 'sweepRect', f: fOf(a), from: val(a.from), to: val(a.to), dur: val(a.dur, 4) });
        break;
      case 'hide': {
        const names = Array.isArray(a.names) ? a.names.map(String) : [];
        for (const e of s.els) if (e.name && names.includes(e.name) && e.gone === undefined) e.gone = t;
        break;
      }
      case 'reset':
        // everything drawn by steps so far leaves; the axes stay
        for (const e of s.els) if (e.gone === undefined) e.gone = t;
        if (s.table) s.table = undefined;
        curves.clear();
        break;
      default:
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Definitions (how each step reads in the storyboard table)
// ---------------------------------------------------------------------------------------------

const lab = (a: Args) => (a.label ? ` ${md(String(a.label))}` : '');
const fx = (a: Args) => (a.f ? md(String(a.f)) : `העקומה ${a.on}`);

const scenes: Record<string, SceneDef> = {
  /** A coordinate picture: curves from expressions, points, tangents, areas, a sign table, solids. */
  calcPlot: {
    describe: (p) => (p.axes === false ? 'משטח ציור (בלי צירים)' : `מערכת צירים, ${md(`x \\in [${list(p.x ?? [-5, 5])}]`)}${p.table ? ', ומתחתיה מקום לטבלת סימנים' : ''}`),
    steps: {
      curve: (a) => `הגרף של ${md(String(a.f))} מצטייר${lab(a)}`,
      point: (a) => `נקודה${a.x !== undefined ? ` ב-${md(`x = ${a.x}`)}` : ''}${lab(a)}`,
      tangent: (a) => `משיק לגרף ב-${md(`x = ${a.x}`)}${lab(a)}`,
      slide: (a) => (a.tangent === false ? `נקודה נעה על ${fx(a)} מ-${a.from} עד ${a.to}` : `משיק מחליק על הגרף מ-${md(`x = ${a.from}`)} עד ${md(`x = ${a.to}`)}, צבעו לפי סימן השיפוע`) + (a.link ? `, וקטע מחבר אותה לנקודה (${list(a.link)})` : ''),
      area: (a) => `שטח צבוע ${a.g || a.under ? 'בין שני הגרפים' : `מתחת ל-${fx(a)}`} מ-${a.from} עד ${a.to}${a.signed ? ' (מעל הציר ירוק, מתחת אדום)' : ''}${lab(a)}`,
      vline: (a) => `קו מקווקו ${md(`x = ${a.x}`)}${lab(a)}`,
      hline: (a) => `קו מקווקו ${md(`y = ${a.y}`)}${lab(a)}`,
      segment: (a) => `קטע מ-(${list(a.a)}) עד (${list(a.b)})${lab(a)}${a.text ? ` ${mdText(String(a.text))}` : ''}`,
      poly: () => 'מצולע',
      ellipse: (a) => (a.from !== undefined ? 'קשת' : 'אליפסה/עיגול'),
      label: (a) => (a.tex ? `תווית ${md(String(a.tex))}` : `תווית: ${mdText(String(a.text))}`) + (a.from ? ' (נעה למקומה)' : ''),
      hide: (a) => `נעלמים: ${list(a.names)}`,
      glow: (a) => `קטע מהגרף מודגש, מ-${a.from} עד ${a.to}`,
      table: (a) => `טבלת סימנים מתחת לציר, נקודות ${list(a.labels ?? a.at)}${a.holes ? ` (מחוץ לתחום: ${list(a.holes)})` : ''}`,
      sign: (a) => `בקטע ${Number(a.i) + 1} של הטבלה: ${a.s === '-' ? 'מינוס, יורדת' : a.s === '0' ? 'אפס' : 'פלוס, עולה'}${a.on ? ' (הקטע בגרף נדלק)' : ''}`,
      solid: (a) => `${md(String(a.f ?? a.on))} מסתובב סביב ציר x: דסקיות מ-${a.from} עד ${a.to}${a.g ? ', עם חור' : ''}`,
      disc: (a) => `פרוסה אחת ב-${md(`x = ${a.x}`)} מודגשת, הרדיוס ${md('f(x)')}`,
      sweepRect: (a) => `מלבן מתחת לגרף משנה רוחב, ונעצר ב-${md(`x = ${a.to}`)}`,
      reset: () => 'כל מה שצויר על הצירים נעלם',
    },
  },
};
export default scenes;
