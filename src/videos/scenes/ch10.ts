/**
 * Chapter 10 scenes (powers, logarithms, growth and decay): steps, table text, and the state of
 * each scene as a pure function of (props, steps). The drawing is in src/videos/board/scenes/ch10.tsx.
 *
 * Every element keeps the time of the step that made it (`t`) and a `delay` (seconds after `t`),
 * which the renderer turns into a staggered entrance, so a scene reached by seeking is the same
 * scene reached by playing.
 */
import { list, md, mdText, type Args, type SceneDef } from './types.ts';

type Role = 'text' | 'data' | 'result' | 'accent' | 'error' | 'omer' | 'muted';
interface Step {
  step: string;
  args: Record<string, unknown>;
  t: number;
}

const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const opt = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);
const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const role = (v: unknown, fallback: Role): Role => (typeof v === 'string' ? (v as Role) : fallback);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** `10000` → `10{,}000` (TeX), `1.1664` stays. */
export function texNum(v: number): string {
  const r = Math.round(v * 1000) / 1000;
  const [int, frac] = String(Math.abs(r)).split('.');
  const grouped = int.length > 4 ? int.replace(/\B(?=(\d{3})+(?!\d))/g, '{,}') : int;
  return `${r < 0 ? '-' : ''}${grouped}${frac ? `.${frac}` : ''}`;
}

// ---------------------------------------------------------------------------------------------
// Functions the graphs can draw, by name
// ---------------------------------------------------------------------------------------------

export const EXP_FNS: Record<string, { f: (x: number) => number; tex: string }> = {
  pow2: { f: (x) => 2 ** x, tex: '2^x' },
  half: { f: (x) => 0.5 ** x, tex: '\\left(\\tfrac12\\right)^x' },
  exp: { f: (x) => Math.exp(x), tex: 'e^x' },
  ln: { f: (x) => (x > 0 ? Math.log(x) : NaN), tex: '\\ln x' },
  pow5: { f: (x) => 5 ** x, tex: '5^x' },
  /** t² − 5t + 6, the substitution t = eˣ. */
  tquad: { f: (x) => x * x - 5 * x + 6, tex: 't^2 - 5t + 6' },
  /** The bagrut example f(x) = e^{2x} − 3eˣ + 2. */
  f10a: { f: (x) => Math.exp(2 * x) - 3 * Math.exp(x) + 2, tex: 'f(x)' },
  /** Growth factor 1.08 and decay factor 0.8 from M0 = 1. */
  g108: { f: (x) => 1.08 ** x, tex: 'q = 1.08' },
  d08: { f: (x) => 0.8 ** x, tex: 'q = 0.8' },
  /** The deposit: 10,000 at 8% a year. */
  deposit: { f: (x) => 10000 * 1.08 ** x, tex: '10{,}000\\cdot 1.08^t' },
  /** 800 g decaying 25% an hour. */
  decay800: { f: (x) => 800 * 0.75 ** x, tex: '800\\cdot 0.75^t' },
  /** What is left with a half-life of 10 days, from 1. */
  half10: { f: (x) => 0.5 ** (x / 10), tex: '\\left(\\tfrac12\\right)^{t/10}' },
  /** 500 e^{−0.2t}. */
  k500: { f: (x) => 500 * Math.exp(-0.2 * x), tex: '500\\,e^{-0.2t}' },
  /** Two towns, in thousands. */
  townA: { f: (x) => 100 * 1.02 ** x, tex: '100{,}000\\cdot 1.02^t' },
  townB: { f: (x) => 80 * 1.05 ** x, tex: '80{,}000\\cdot 1.05^t' },
  /** 200 mg of a drug, 20% less every hour; a second dose of 200 mg at t = 6. */
  drug: { f: (x) => 200 * 0.8 ** x, tex: '200\\cdot 0.8^t' },
  drug2: { f: (x) => (200 * 0.8 ** 6 + 200) * 0.8 ** (x - 6), tex: '252.4\\cdot 0.8^{t-6}' },
};

/** The slope of a named function at x (a central difference). */
export function slopeAt(fn: string, x: number): number {
  const f = EXP_FNS[fn]?.f ?? (() => NaN);
  const h = 1e-4;
  return (f(x + h) - f(x - h)) / (2 * h);
}

// ---------------------------------------------------------------------------------------------
// expPlot: a graph with curves, points, lines and regions
// ---------------------------------------------------------------------------------------------

export interface PlotLabel {
  tex?: string;
  text?: string;
}
export interface PlotCurve extends PlotLabel {
  fn: string;
  role: Role;
  from?: number;
  to?: number;
  /** Where the label sits (math x), and its offset in scene units. */
  at?: number;
  dx: number;
  dy: number;
  t: number;
}
export interface PlotPoint extends PlotLabel {
  x: number;
  y: number;
  role: Role;
  dx: number;
  dy: number;
  t: number;
  delay: number;
}
export interface PlotRule extends PlotLabel {
  /** A horizontal line at `v` (hline) or a vertical one (vline). */
  v: number;
  role: Role;
  dashed: boolean;
  dx: number;
  dy: number;
  t: number;
}
export interface PlotSegment extends PlotLabel {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  role: Role;
  dashed: boolean;
  /** Label position in math units (default: the midpoint) and offset in scene units. */
  lx: number;
  ly: number;
  dx: number;
  dy: number;
  t: number;
  delay: number;
}
export interface PlotRegion {
  from: number;
  to: number;
  role: Role;
  /** fill: the function whose area to the x axis is filled. */
  fn?: string;
  label?: string;
  t: number;
}
export interface PlotTangent {
  fn: string;
  x: number;
  role: Role;
  /** Draw the slope triangle (one unit across, the slope up). */
  tri: boolean;
  /** The label of the triangle's rise (default: the slope's value). */
  rise?: string;
  t: number;
}
export interface PlotPeriod {
  /** k-th period: at x = kT the value is y0 · factor^k. */
  k: number;
  T: number;
  x: number;
  y: number;
  ylabel?: string;
  xlabel?: string;
  t: number;
  delay: number;
}
export interface ExpPlotState {
  curves: PlotCurve[];
  points: PlotPoint[];
  hlines: PlotRule[];
  vlines: PlotRule[];
  segments: PlotSegment[];
  bands: PlotRegion[];
  fills: PlotRegion[];
  forbids: PlotRegion[];
  tangents: PlotTangent[];
  periods: PlotPeriod[];
  mirror?: number;
}

const label = (a: Args): PlotLabel => ({ tex: str(a.label), text: str(a.text) });

/** Seconds between the marks of a `periods` step. */
export const PERIOD_GAP = 0.7;

export function expPlotState(_props: Args, steps: readonly Step[]): ExpPlotState {
  const empty = (): ExpPlotState => ({ curves: [], points: [], hlines: [], vlines: [], segments: [], bands: [], fills: [], forbids: [], tangents: [], periods: [] });
  let s = empty();
  for (const { step, args: a, t } of steps) {
    switch (step) {
      case 'curve':
        s.curves.push({ fn: String(a.fn), role: role(a.role, 'data'), from: opt(a.from), to: opt(a.to), at: opt(a.at), dx: num(a.dx), dy: num(a.dy, -26), t, ...label(a) });
        break;
      case 'point':
        s.points.push({ x: num(a.x), y: num(a.y), role: role(a.role, 'result'), dx: num(a.dx), dy: num(a.dy, -30), t, delay: num(a.delay), ...label(a) });
        break;
      case 'hline':
      case 'vline':
        (step === 'hline' ? s.hlines : s.vlines).push({ v: num(a.v), role: role(a.role, 'muted'), dashed: a.dashed !== false, dx: num(a.dx), dy: num(a.dy), t, ...label(a) });
        break;
      case 'segment': {
        const x1 = num(a.x1);
        const y1 = num(a.y1);
        const x2 = num(a.x2, x1);
        const y2 = num(a.y2, y1);
        s.segments.push({ x1, y1, x2, y2, role: role(a.role, 'accent'), dashed: a.dashed === true, lx: num(a.lx, (x1 + x2) / 2), ly: num(a.ly, (y1 + y2) / 2), dx: num(a.dx), dy: num(a.dy), t, delay: num(a.delay), ...label(a) });
        break;
      }
      case 'drop': {
        // from a point of a curve straight down to the x axis, with the x value written under the axis
        const x = num(a.x);
        const y = opt(a.y) ?? EXP_FNS[String(a.fn)]?.f(x) ?? 0;
        s.points.push({ x, y, role: role(a.role, 'result'), dx: 0, dy: -30, t, delay: 0, tex: str(a.ylabel) });
        // `base`: the level of the x axis when the window does not hold 0
        const base = num(a.base);
        s.segments.push({ x1: x, y1: y, x2: x, y2: base, role: role(a.role, 'result'), dashed: true, lx: x, ly: base, dx: 0, dy: num(a.dy, 30), t, delay: 0.3, ...label(a) });
        break;
      }
      case 'band':
      case 'fill':
      case 'forbid':
        (step === 'band' ? s.bands : step === 'fill' ? s.fills : s.forbids).push({ from: num(a.from), to: num(a.to), role: role(a.role, step === 'forbid' ? 'muted' : 'accent'), fn: str(a.fn), label: str(a.text), t });
        break;
      case 'tangent':
        s.tangents.push({ fn: String(a.fn), x: num(a.x), role: role(a.role, 'accent'), tri: a.tri === true, rise: str(a.rise), t });
        break;
      case 'mirror':
        s.mirror = t;
        break;
      case 'periods': {
        const T = num(a.T, 1);
        const n = Math.max(1, Math.round(num(a.n, 1)));
        const y0 = num(a.y0, 1);
        const factor = num(a.factor, 0.5);
        const ylabels = arr(a.ylabels);
        const xlabels = arr(a.xlabels);
        let fresh = 0;
        for (let k = 1; k <= n; k += 1) {
          // marks made by an earlier step stay as they were
          if (s.periods.some((p) => p.T === T && p.k === k)) continue;
          s.periods.push({ k, T, x: k * T, y: y0 * factor ** k, ylabel: str(ylabels[k - 1]), xlabel: str(xlabels[k - 1]), t, delay: fresh * PERIOD_GAP });
          fresh += 1;
        }
        break;
      }
      case 'reset':
        s = empty();
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// powerTiles: 2³ · 2⁴ as tiles, and the ladder 2³ … 2⁻³
// ---------------------------------------------------------------------------------------------

export interface PowerTilesState {
  base: number;
  product?: { a: number; b: number; t: number };
  ladder?: { from: number; to: number; t: number };
  marks: { n: number; role: Role; t: number }[];
}

/** Seconds between the cells of the ladder, and between the tiles of a group. */
export const LADDER_GAP = 0.32;
export const TILE_GAP = 0.12;

export function powerTilesState(props: Args, steps: readonly Step[]): PowerTilesState {
  const s: PowerTilesState = { base: num(props.base, 2), marks: [] };
  for (const { step, args: a, t } of steps) {
    if (step === 'product') s.product = { a: Math.max(1, num(a.a, 3)), b: Math.max(1, num(a.b, 4)), t };
    else if (step === 'ladder') s.ladder = { from: num(a.from, 3), to: num(a.to, -3), t };
    else if (step === 'mark') s.marks.push({ n: num(a.n), role: role(a.role, 'accent'), t });
  }
  return s;
}

/** The value of base^n as TeX: 8, 1, ½ → \tfrac{1}{2}. */
export function powerValueTex(base: number, n: number): string {
  return n >= 0 ? String(base ** n) : `\\tfrac{1}{${base ** -n}}`;
}

// ---------------------------------------------------------------------------------------------
// rootShape: 8^(2/3) as a cube (edge, face) and 16^(−1/2) as a square (side, reciprocal)
// ---------------------------------------------------------------------------------------------

export const ROOT_STEPS = ['cube', 'edge', 'face', 'grid', 'side', 'flip'] as const;
export type RootStep = (typeof ROOT_STEPS)[number];

export function rootShapeState(steps: readonly Step[]): Partial<Record<RootStep, number>> {
  const s: Partial<Record<RootStep, number>> = {};
  for (const { step, t } of steps) if ((ROOT_STEPS as readonly string[]).includes(step)) s[step as RootStep] ??= t;
  return s;
}

// ---------------------------------------------------------------------------------------------
// logRuler: a logarithmic axis, where multiplying is a step of fixed length
// ---------------------------------------------------------------------------------------------

export interface LogRulerState {
  base: number;
  /** The axis runs from 1 to base^n. */
  n: number;
  /** When the current axis appeared (a rescale draws a new one). */
  since: number;
  hops: { k: number; label: string; t: number; delay: number }[];
  values: { v: number; label: string; role: Role; t: number }[];
  measures: { from: number; to: number; label: string; row: number; role: Role; t: number; delay: number }[];
  result?: { tex: string; role: Role; t: number };
}

export const HOP_GAP = 0.55;

export function logRulerState(props: Args, steps: readonly Step[], t0 = 0): LogRulerState {
  const fresh = (base: number, n: number, since: number): LogRulerState => ({ base, n, since, hops: [], values: [], measures: [] });
  let s = fresh(num(props.base, 2), num(props.n, 4), t0);
  for (const { step, args: a, t } of steps) {
    switch (step) {
      case 'rescale':
        s = fresh(num(a.base, s.base), num(a.n, s.n), t);
        break;
      case 'hops': {
        const count = Math.max(1, Math.round(num(a.count, 1)));
        const lab = str(a.label) ?? `\\times ${s.base}`;
        s.hops = Array.from({ length: count }, (_, k) => ({ k: k + 1, label: lab, t, delay: k * HOP_GAP }));
        break;
      }
      case 'value':
        s.values.push({ v: num(a.v, 1), label: str(a.label) ?? String(num(a.v, 1)), role: role(a.role, 'result'), t });
        break;
      case 'measure': {
        const delay = num(a.delay);
        s.measures.push({ from: num(a.from, 1), to: num(a.to, 1), label: str(a.label) ?? '', row: num(a.row), role: role(a.role, 'data'), t, delay });
        break;
      }
      case 'result':
        s.result = { tex: String(a.tex ?? ''), role: role(a.role, 'result'), t };
        break;
      case 'reset':
        s = fresh(s.base, s.n, s.since);
        break;
    }
  }
  return s;
}

/** Where v sits on the ruler, 0 (at 1) to 1 (at base^n). */
export function rulerPos(base: number, n: number, v: number): number {
  return Math.log(v) / (n * Math.log(base));
}

// ---------------------------------------------------------------------------------------------
// lnDomain: a number line with the domain shaded and candidate solutions kept or rejected
// ---------------------------------------------------------------------------------------------

export interface DomainState {
  /** Open intervals; null = infinite. */
  parts: { lo: number | null; hi: number | null }[];
  domainT?: number;
  candidates: { v: number; label: string; ok: boolean; t: number; delay: number }[];
  judged?: number;
}

export function inDomain(parts: DomainState['parts'], v: number): boolean {
  return parts.some((p) => (p.lo === null || v > p.lo) && (p.hi === null || v < p.hi));
}

export function lnDomainState(steps: readonly Step[]): DomainState {
  const s: DomainState = { parts: [], candidates: [] };
  for (const { step, args: a, t } of steps) {
    switch (step) {
      case 'domain':
        s.parts = arr(a.parts).map((p) => {
          const [lo, hi] = arr(p);
          return { lo: typeof lo === 'number' ? lo : null, hi: typeof hi === 'number' ? hi : null };
        });
        s.domainT = t;
        break;
      case 'candidate': {
        const values = Array.isArray(a.values) ? arr(a.values) : [a.v];
        const labels = Array.isArray(a.labels) ? arr(a.labels) : [a.label];
        values.forEach((v, i) => s.candidates.push({ v: num(v), label: str(labels[i]) ?? String(num(v)), ok: false, t, delay: i * 0.4 }));
        break;
      }
      case 'judge':
        s.judged = t;
        break;
      case 'reset':
        s.parts = [];
        s.domainT = undefined;
        s.candidates = [];
        s.judged = undefined;
        break;
    }
  }
  for (const c of s.candidates) c.ok = inDomain(s.parts, c.v);
  return s;
}

// ---------------------------------------------------------------------------------------------
// compoundBars: the amount at each time unit as a bar, × q from one to the next
// ---------------------------------------------------------------------------------------------

export interface CBar {
  v: number;
  label: string;
  /** When the label was last written (a relabel writes it again). */
  labelT: number;
  tick?: string;
  role: Role;
  t: number;
  delay: number;
}
export interface CFactor {
  /** Between bar k−1 and bar k. */
  k: number;
  tex: string;
  t: number;
  delay: number;
}
export interface CompoundBarsState {
  bars: CBar[];
  factors: CFactor[];
  gains?: { t: number };
  spans: { from: number; to: number; label: string; role: Role; t: number }[];
}

export const BAR_GAP = 0.45;

export function compoundBarsState(steps: readonly Step[]): CompoundBarsState {
  let s: CompoundBarsState = { bars: [], factors: [], spans: [] };
  for (const { step, args: a, t } of steps) {
    switch (step) {
      case 'bars': {
        if (a.append !== true) s = { bars: [], factors: [], spans: [] };
        const start = s.bars.length;
        const values = arr(a.values).map((v) => num(v));
        const labels = arr(a.labels);
        const ticks = arr(a.ticks);
        const roles = arr(a.roles);
        const factors = arr(a.factors);
        values.forEach((v, i) => {
          const k = start + i;
          const given = labels[i];
          const lab = typeof given === 'string' ? given : texNum(v);
          s.bars.push({ v, label: lab, labelT: t, tick: str(ticks[i]), role: role(roles[i] ?? a.role, 'data'), t, delay: i * BAR_GAP });
          if (k === 0) return;
          const tex = str(factors[i - (start === 0 ? 1 : 0)]) ?? str(a.factor);
          if (tex) s.factors.push({ k, tex, t, delay: i * BAR_GAP - 0.2 });
        });
        break;
      }
      case 'labels': {
        // write new labels over the old ones (an empty string leaves a label as it is)
        arr(a.labels).forEach((lab, k) => {
          const bar = s.bars[k];
          if (bar && typeof lab === 'string' && lab !== '') s.bars[k] = { ...bar, label: lab, labelT: t };
        });
        const factors = arr(a.factors);
        factors.forEach((tex, i) => {
          if (typeof tex !== 'string' || tex === '') return;
          const k = i + 1;
          s.factors = [...s.factors.filter((f) => f.k !== k), { k, tex, t, delay: i * 0.25 }];
        });
        break;
      }
      case 'gains':
        s.gains = { t };
        break;
      case 'span':
        s.spans.push({ from: num(a.from), to: num(a.to, s.bars.length - 1), label: str(a.label) ?? '', role: role(a.role, 'result'), t });
        break;
      case 'reset':
        s = { bars: [], factors: [], spans: [] };
        break;
    }
  }
  return s;
}

/** The change from each bar to the next, as TeX with its sign: +800, −200. */
export function gainTex(prev: number, cur: number): string {
  const d = cur - prev;
  return `${d >= 0 ? '+' : '-'}${texNum(Math.abs(d))}`;
}

// ---------------------------------------------------------------------------------------------
// Table text
// ---------------------------------------------------------------------------------------------

const lab = (a: Args) => (a.label ? ` ${md(String(a.label))}` : a.text ? ` "${mdText(String(a.text))}"` : '');

const scenes: Record<string, SceneDef> = {
  /** A graph: curves, points, lines and regions. */
  expPlot: {
    describe: (p) => {
      const [a, b] = Array.isArray(p.x) ? (p.x as number[]) : [-3, 3];
      return `מערכת צירים, ${md(`${String(p.xn ?? 'x')} \\in [${a},\\, ${b}]`)}`;
    },
    steps: {
      curve: (a) => {
        const tex = EXP_FNS[String(a.fn)]?.tex ?? String(a.fn);
        return `הגרף של ${md(tex)} נמתח${a.label && a.label !== tex ? `, עם התווית ${md(String(a.label))}` : ''}`;
      },
      point: (a) => `נקודה ב-${md(`(${a.x},\\,${a.y})`)}${lab(a)}`,
      hline: (a) => `קו אופקי ${md(`y = ${a.v}`)}${lab(a)}`,
      vline: (a) => `קו אנכי ${md(`x = ${a.v}`)}${lab(a)}`,
      segment: (a) => `קטע${lab(a)}`,
      drop: (a) => `מהגרף יורד קו מקווקו לציר, ב-${md(String(a.label ?? a.x))}`,
      band: (a) => `על הציר נצבע התחום ${a.from} עד ${a.to}`,
      fill: (a) => `השטח בין הגרף לציר נצבע (${a.from} עד ${a.to})${a.role === 'error' ? ', באדום: שלילי' : ''}`,
      forbid: (a) => `האזור ${a.from} עד ${a.to} מואפר${a.text ? `: ${mdText(String(a.text))}` : ''}`,
      tangent: (a) => `משיק ב-${md(`x = ${a.x}`)}${a.tri ? ', ומשולש שיפוע' : ''}`,
      mirror: () => `הישר ${md('y = x')}: ציר הסימטריה`,
      periods: (a) => `${a.n} תקופות של ${a.T}: בכל אחת הכמות ${md(`\\times ${a.factor ?? 0.5}`)}, עם קווים מקווקווים לצירים`,
      reset: () => 'הגרף מתרוקן',
    },
  },
  /** 2³ · 2⁴ as tiles, and a ladder of powers down to negative exponents. */
  powerTiles: {
    describe: (p) => `חזקות של ${p.base ?? 2}`,
    steps: {
      product: (a) => `${a.a} אריחים ועוד ${a.b} אריחים של ${md('2')}: יחד ${md(`2^{${num(a.a, 3) + num(a.b, 4)}}`)}`,
      ladder: (a) => `סולם החזקות מ-${md(`2^{${a.from}}`)} עד ${md(`2^{${a.to}}`)}, בכל צעד ${md('\\div 2')}`,
      mark: (a) => `מדגישים את ${md(`2^{${a.n}}`)}`,
    },
  },
  /** 8^(2/3) as a cube, 16^(−1/2) as a square. */
  rootShape: {
    describe: () => `קובייה של 8 קוביות קטנות, וריבוע של 16 משבצות`,
    steps: {
      cube: () => `הקובייה: ${md('8 = 2^3')}`,
      edge: () => `הצלע מודגשת: ${md('\\sqrt[3]{8} = 2')}`,
      face: () => `פאה נצבעת: ${md('2^2 = 4')}`,
      grid: () => `ריבוע של 16 משבצות`,
      side: () => `הצלע מודגשת: ${md('\\sqrt{16} = 4')}`,
      flip: () => `ההופכי: ${md('\\tfrac14')}`,
    },
  },
  /** A logarithmic ruler: multiplying by the base is a step of fixed length. */
  logRuler: {
    describe: (p) => `סרגל לוגריתמי בבסיס ${p.base ?? 2}, מ-1 עד ${md(`${p.base ?? 2}^{${p.n ?? 4}}`)}`,
    steps: {
      rescale: (a) => `הסרגל מתחלף: בסיס ${a.base}, עד ${md(`${a.base}^{${a.n}}`)}`,
      hops: (a) => `${a.count} קפיצות מ-1${a.label ? `, כל אחת ${md(String(a.label))}` : ''}`,
      value: (a) => `נקודה ב-${md(String(a.label ?? a.v))}`,
      measure: (a) => `קטע מ-${a.from} עד ${a.to}: ${md(String(a.label ?? ''))}`,
      result: (a) => `מעל הסרגל: ${md(String(a.tex))}`,
      reset: () => 'הסרגל מתרוקן',
    },
  },
  /** A number line: the domain shaded, candidate solutions kept or rejected. */
  lnDomain: {
    describe: (p) => `ציר מספרים מ-${p.from} עד ${p.to}`,
    steps: {
      domain: (a) => `תחום ההגדרה נצבע בירוק: ${arr(a.parts).map((p) => arr(p).map((v) => (v === null ? '∞' : v)).join(' עד ')).join(', ')}`,
      candidate: (a) => `הפתרונות ${list(Array.isArray(a.labels) ? (a.labels as string[]).map(md) : md(String(a.label ?? a.v)))} נוחתים על הציר`,
      judge: () => 'מה שבתחום מקבל וי ירוק, מה שמחוץ לו מקבל X אדום ו"נפסל"',
      reset: () => 'הציר מתרוקן',
    },
  },
  /** The amount at each time unit as a bar, × q from one to the next. */
  compoundBars: {
    describe: () => 'עמודות: הכמות בכל יחידת זמן',
    steps: {
      bars: (a) => `${a.append ? 'נוספות ' : ''}עמודות ${list(arr(a.labels).length ? arr(a.labels).map((l) => (l ? md(String(l)) : '·')) : a.values)}${a.factor ? `, ובין כל שתיים ${md(String(a.factor))}` : ''}${arr(a.factors).length ? `, ובין העמודות ${list(arr(a.factors).map((f) => md(String(f))))}` : ''}`,
      labels: (a) => `התוויות מתעדכנות${arr(a.labels).some(Boolean) ? `: ${list(arr(a.labels).filter(Boolean).map((l) => md(String(l))))}` : ''}${arr(a.factors).length ? `; בין העמודות ${list(arr(a.factors).map((f) => md(String(f))))}` : ''}`,
      gains: () => 'על כל עמודה מסומן השינוי מהקודמת',
      span: (a) => `קשת מתחת לציר מעמודה ${a.from} עד ${a.to}: ${md(String(a.label ?? ''))}`,
      reset: () => 'העמודות נעלמות',
    },
  },
};
export default scenes;
