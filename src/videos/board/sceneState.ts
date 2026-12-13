/**
 * The state of each board scene after its steps: pure functions, so a scene drawn after a seek is
 * exactly the scene drawn while playing. Every element keeps the time of the step that made it and
 * its order within that step (`i`), which the renderer turns into a staggered entrance.
 */
import type { Role } from '../storyboard.ts';
import type { SceneStep } from './model.ts';

const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const nums = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is number => typeof x === 'number') : []);
const strs = (v: unknown) => (Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? x : undefined)) : []);
const role = (v: unknown, fallback: Role): Role => (typeof v === 'string' ? (v as Role) : fallback);

/** `+3`, `−3` (a real minus sign). */
export function signed(n: number): string {
  const r = Math.round(n * 1000) / 1000;
  return r < 0 ? `−${Math.abs(r)}` : `+${r}`;
}

// ---------------------------------------------------------------------------------------------
// Number line
// ---------------------------------------------------------------------------------------------

/** Seconds between terms placed together, between consecutive jumps, and from a jump's start to its landing. */
export const TERM_GAP = 0.4;
export const JUMP_GAP = 0.55;
export const LAND = 0.45;

export interface NLDot {
  v: number;
  /** KaTeX label under the axis; none for a landing spot. */
  label?: string;
  role: Role;
  t: number;
  i: number;
  /** Seconds after the step that the element enters. */
  delay: number;
  small?: boolean;
}
export interface NLJump {
  from: number;
  to: number;
  label?: string;
  t: number;
  i: number;
  delay: number;
  dashed?: boolean;
}
export interface NumberLineState {
  symbolic: boolean;
  from: number;
  to: number;
  /** Symbolic lines: how many term positions. */
  slots: number;
  dots: NLDot[];
  jumps: NLJump[];
  count?: { index: number; t: number };
  between?: { value: number; role: Role; t: number };
  stack?: { value: number; count: number; t: number };
}

export function numberLineState(props: Record<string, unknown>, steps: readonly SceneStep[]): NumberLineState {
  const symbolic = props.symbolic === true;
  const slots = num(props.terms, 5);
  const s: NumberLineState = {
    symbolic,
    from: symbolic ? 0.5 : num(props.from, 0),
    to: symbolic ? slots + 0.5 : num(props.to, 10),
    slots,
    dots: [],
    jumps: [],
  };
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'term': {
        const index = num(args.index, 1);
        s.dots.push({ v: index, label: `a_{${index}}`, role: 'data', t, i: 0, delay: 0 });
        break;
      }
      case 'terms': {
        const labels = strs(args.labels);
        nums(args.values).forEach((v, i) => s.dots.push({ v, label: labels[i] ?? String(v), role: 'data', t, i, delay: i * TERM_GAP }));
        break;
      }
      case 'point':
        s.dots.push({ v: num(args.value), label: str(args.label) ?? String(num(args.value)), role: role(args.role, 'data'), t, i: 0, delay: 0 });
        break;
      case 'jumps': {
        const label = str(args.label);
        if (typeof args.from === 'number' && typeof args.to === 'number') {
          // a fixed number of equal jumps between two points, landing spots between them
          const count = Math.max(1, num(args.count, 1));
          const size = (args.to - args.from) / count;
          for (let k = 0; k < count; k += 1) {
            const a = args.from + k * size;
            s.jumps.push({ from: a, to: a + size, label: label ?? signed(size), t, i: k, delay: k * JUMP_GAP });
            if (k < count - 1) s.dots.push({ v: a + size, role: 'muted', t, i: k + 1, delay: k * JUMP_GAP + LAND, small: true });
          }
        } else if (symbolic) {
          // jump from the last term to the end of the line; each jump lands a new term
          const last = Math.max(1, ...s.dots.map((d) => d.v));
          for (let k = last; k < slots; k += 1) {
            s.jumps.push({ from: k, to: k + 1, label, t, i: k - last, delay: (k - last) * JUMP_GAP });
            s.dots.push({ v: k + 1, label: `a_{${k + 1}}`, role: 'data', t, i: k - last + 1, delay: (k - last) * JUMP_GAP + LAND });
          }
        } else {
          // between the terms on the line, in the order they were placed
          const terms = s.dots.filter((d) => !d.small);
          for (let k = 0; k + 1 < terms.length; k += 1) s.jumps.push({ from: terms[k].v, to: terms[k + 1].v, label: label ?? signed(terms[k + 1].v - terms[k].v), t, i: k, delay: k * JUMP_GAP });
        }
        break;
      }
      case 'count':
        s.count = { index: num(args.index, 1), t };
        break;
      case 'between': {
        const value = num(args.value);
        const values = s.dots.filter((d) => !d.small).map((d) => d.v);
        const lo = Math.max(...values.filter((v) => v < value));
        const hi = Math.min(...values.filter((v) => v > value));
        if (Number.isFinite(lo) && Number.isFinite(hi)) s.jumps.push({ from: lo, to: hi, label: signed(hi - lo), t, i: 0, delay: 0, dashed: true });
        s.between = { value, role: role(args.role, 'error'), t };
        break;
      }
      case 'stack':
        s.dots = [];
        s.jumps = [];
        s.count = undefined;
        s.between = undefined;
        s.stack = { value: num(args.value), count: Math.max(1, num(args.count, 3)), t };
        break;
      case 'reset':
        s.dots = [];
        s.jumps = [];
        s.count = undefined;
        s.between = undefined;
        s.stack = undefined;
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Slots: boxes in a row with their places
// ---------------------------------------------------------------------------------------------

export interface SlotsState {
  values: number[];
  /** Places shown under the boxes so far (1-based), each with its time. */
  places: { n: number; t: number }[];
  symbol?: { tex: string; t: number };
}

export function slotsState(props: Record<string, unknown>, steps: readonly SceneStep[]): SlotsState {
  const s: SlotsState = { values: nums(props.values), places: [] };
  for (const { step, args, t } of steps) {
    if (step === 'places') {
      const upto = num(args.upto, s.values.length);
      for (let n = s.places.length + 1; n <= upto; n += 1) s.places.push({ n, t });
    } else if (step === 'symbol') s.symbol = { tex: str(args.tex) ?? 'a_n', t };
    else if (step === 'value') {
      /* reserved: a value changing in a box (not used by any storyboard yet) */
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Gauss pairs
// ---------------------------------------------------------------------------------------------

export interface GaussState {
  fold?: number;
  /** Columns lit as pairs (0-based), each with its time and order in its step. */
  pairs: { col: number; t: number; i: number }[];
  total?: number;
}

/** The folded picture has five columns: 1/100, 2/99, 3/98, …/…, 50/51. */
export const GAUSS_COLUMNS = 5;

export function gaussState(steps: readonly SceneStep[]): GaussState {
  const s: GaussState = { pairs: [] };
  for (const { step, args, t } of steps) {
    if (step === 'fold') s.fold = t;
    else if (step === 'pairs') {
      const upto = num(args.upto, 50);
      // the first pairs one by one; past the third, the rest of the columns light up together
      const cols = upto >= 3 ? GAUSS_COLUMNS : upto;
      let i = 0;
      for (let col = s.pairs.length; col < cols; col += 1) s.pairs.push({ col, t, i: i++ });
    } else if (step === 'total') s.total = t;
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Term row
// ---------------------------------------------------------------------------------------------

export interface TermRowState {
  /** Values, when the row holds numbers; otherwise boxes are labelled a_1..a_count. */
  values?: number[];
  count: number;
  /** Highlighted boxes (1-based) and when they were picked. */
  picked: { set: number[]; t: number } | null;
  numbers?: { n: number; ends: boolean; t: number };
  bars: { from: number; to: number; label: string; role: Role; t: number; i: number }[];
  arcs: { from: number; to: number; label: string; t: number; i: number }[];
  /** The last change applied to every term of the original row (shift / scale), shown as a tag. */
  change?: { tex: string; t: number };
  /** Boxes relabelled from a template (`#` = the place), e.g. every term squared. */
  template?: { tex: string; t: number };
}

export function termRowState(props: Record<string, unknown>, steps: readonly SceneStep[]): TermRowState {
  const initial = nums(props.values);
  /** A geometric row: the jumps are "× q" instead of "+ d". */
  const ratio = str(props.ratio);
  const s: TermRowState = {
    values: initial.length ? [...initial] : undefined,
    count: initial.length || num(props.count, 10),
    picked: null,
    bars: [],
    arcs: [],
  };
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'range': {
        const from = num(args.from, 1);
        const to = num(args.to, s.count);
        s.picked = { set: Array.from({ length: to - from + 1 }, (_, k) => from + k), t };
        break;
      }
      case 'count':
        s.numbers = { n: num(args.n, s.picked?.set.length ?? 0), ends: args.ends === true, t };
        break;
      case 'difference': {
        const total = num(args.total, s.count);
        const minus = num(args.minus, 0);
        s.bars = [
          { from: 1, to: total, label: `S_{${total}}`, role: 'data', t, i: 0 },
          { from: 1, to: minus, label: `S_{${minus}}`, role: 'error', t, i: 1 },
        ];
        break;
      }
      case 'every': {
        const k = Math.max(1, num(args.k, 2));
        const start = num(args.start, 1);
        const set: number[] = [];
        for (let n = start; n <= s.count; n += k) set.push(n);
        s.picked = { set, t };
        s.arcs = set.slice(1).map((n, j) => {
          const prev = set[j];
          const label = s.values ? signed(s.values[n - 1] - s.values[prev - 1]) : ratio ? `\\times ${k === 1 ? ratio : `${ratio}^{${k}}`}` : `+${k}d`;
          return { from: prev, to: n, label, t, i: j };
        });
        break;
      }
      case 'shift': {
        // each change starts from the original row: "add a number to every term, or multiply every term"
        const by = num(args.by);
        if (initial.length) s.values = initial.map((v) => v + by);
        s.change = { tex: by < 0 ? `-\\,${-by}` : `+\\,${by}`, t };
        break;
      }
      case 'scale': {
        const by = num(args.by, 1);
        if (initial.length) s.values = initial.map((v) => v * by);
        s.change = { tex: `\\times\\, ${by}`, t };
        break;
      }
      case 'label': {
        // a new sequence made from this one (squares, reciprocals): every box relabelled, each jump the new ratio
        s.template = { tex: str(args.tex) ?? 'a_{#}', t };
        s.picked = { set: Array.from({ length: s.count }, (_, k) => k + 1), t };
        const r = str(args.ratio) ?? ratio ?? 'q';
        s.arcs = Array.from({ length: s.count - 1 }, (_, j) => ({ from: j + 1, to: j + 2, label: `\\times ${r}`, t, i: j }));
        break;
      }
      case 'reset':
        s.picked = null;
        s.numbers = undefined;
        s.bars = [];
        s.arcs = [];
        s.change = undefined;
        s.template = undefined;
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Term bars: the terms of a geometric sequence as bars, for one q at a time
// ---------------------------------------------------------------------------------------------

export interface TermBarsState {
  set?: { values: number[]; labels: string[]; ratio?: string; caption?: string; t: number };
  /** Bars coloured by sign (positive green, negative red). */
  signs?: number;
  /** The even places picked out, the odd ones dimmed. */
  even?: number;
}

export function termBarsState(steps: readonly SceneStep[]): TermBarsState {
  let s: TermBarsState = {};
  for (const { step, args, t } of steps) {
    if (step === 'bars') {
      const values = nums(args.values);
      const labels = strs(args.labels);
      s = { set: { values, labels: values.map((v, i) => labels[i] ?? String(v)), ratio: str(args.ratio), caption: str(args.caption), t } };
    } else if (step === 'signs') s.signs = t;
    else if (step === 'even') s.even = t;
    else if (step === 'reset') s = {};
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Shift and subtract: S, and q·S shifted one place, most terms cancelling
// ---------------------------------------------------------------------------------------------

export interface ShiftSumState {
  sum?: number;
  times?: number;
  cancel?: number;
  result?: number;
}

export function shiftSumState(steps: readonly SceneStep[]): ShiftSumState {
  const s: ShiftSumState = {};
  for (const { step, t } of steps) if (step === 'sum' || step === 'times' || step === 'cancel' || step === 'result') s[step] = t;
  return s;
}

// ---------------------------------------------------------------------------------------------
// Halves: walking to a wall, each step half of what is left
// ---------------------------------------------------------------------------------------------

export interface HalvesStep {
  /** 1-based: step k covers 2/2^k of the way. */
  k: number;
  t: number;
  delay: number;
  /** One of the tiny steps after the first few (no label). */
  tiny?: boolean;
}
export interface HalvesState {
  wall?: number;
  steps: HalvesStep[];
  sum?: number;
}

/** Steps drawn by `more`, after the named ones. */
export const HALVES_MORE = 7;

export function halvesState(steps: readonly SceneStep[]): HalvesState {
  const s: HalvesState = { steps: [] };
  for (const { step, args, t } of steps) {
    if (step === 'wall') s.wall = t;
    else if (step === 'steps') {
      const upto = num(args.upto, s.steps.length + 1);
      const first = s.steps.length + 1;
      for (let k = first; k <= upto; k += 1) s.steps.push({ k, t, delay: (k - first) * 0.6 });
    } else if (step === 'more') {
      const first = s.steps.length + 1;
      for (let k = first; k < first + HALVES_MORE; k += 1) s.steps.push({ k, t, delay: (k - first) * 0.16, tiny: true });
    } else if (step === 'reach') s.sum = t;
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Bounce: a ball dropped from h0, each bounce q of the one before
// ---------------------------------------------------------------------------------------------

export interface BounceState {
  h0: number;
  q: number;
  fall?: number;
  /** Bounces drawn so far (1-based), each with its step time and delay. */
  bounces: { k: number; t: number; delay: number }[];
  /** Each bounce marked as counted twice (up and down). */
  twice?: number;
}

export function bounceState(props: Record<string, unknown>, steps: readonly SceneStep[]): BounceState {
  const s: BounceState = { h0: num(props.h0, 10), q: num(props.q, 0.6), bounces: [] };
  for (const { step, args, t } of steps) {
    if (step === 'fall') s.fall = t;
    else if (step === 'bounces') {
      const upto = num(args.upto, s.bounces.length + 1);
      const first = s.bounces.length + 1;
      for (let k = first; k <= upto; k += 1) s.bounces.push({ k, t, delay: (k - first) * 0.45 });
    } else if (step === 'twice') s.twice = t;
  }
  return s;
}
