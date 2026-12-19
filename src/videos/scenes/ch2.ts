/**
 * Chapter 2 scenes (probability): their steps, how they read in the storyboard table, and their
 * state as pure functions of (props, steps) — the drawing is in src/videos/board/scenes/ch2.tsx.
 *
 * Every element keeps the time of the step that made it, so the renderer can start its entrance
 * at the right moment even after a seek.
 */
import type { Role } from '../storyboard.ts';
import type { SceneStep } from '../board/model.ts';
import { list, md, mdText, type SceneDef } from './types.ts';

const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const nums = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is number => typeof x === 'number') : []);
const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
const role = (v: unknown, fallback: Role): Role => (typeof v === 'string' ? (v as Role) : fallback);

// ---------------------------------------------------------------------------------------------
// Die: the six faces, events as coloured strips under them, and a 0..1 probability scale
// ---------------------------------------------------------------------------------------------

export interface DieEvent {
  name: string;
  set: number[];
  role: Role;
  /** The strip's row under the faces (0 = the first event). */
  row: number;
  t: number;
}
export interface DieMark {
  value: number;
  label: string;
  role: Role;
  /** The label goes under the scale (for its ends). */
  below: boolean;
  t: number;
}
export interface DieState {
  faces?: number;
  events: DieEvent[];
  /** Faces in every event so far (the intersection), framed. */
  both?: { set: number[]; t: number };
  caption?: { text: string; t: number };
  scale?: number;
  marks: DieMark[];
}

export function dieState(steps: readonly SceneStep[]): DieState {
  const s: DieState = { events: [], marks: [] };
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'faces':
        s.faces = t;
        break;
      case 'event': {
        const name = str(args.name) ?? 'A';
        const old = s.events.findIndex((e) => e.name === name);
        const e: DieEvent = { name, set: nums(args.set), role: role(args.role, 'data'), row: old >= 0 ? s.events[old].row : s.events.length, t };
        if (old >= 0) s.events[old] = e;
        else s.events.push(e);
        break;
      }
      case 'both': {
        const set = [1, 2, 3, 4, 5, 6].filter((f) => s.events.length > 0 && s.events.every((e) => e.set.includes(f)));
        s.both = { set, t };
        break;
      }
      case 'caption':
        s.caption = { text: str(args.text) ?? '', t };
        break;
      case 'scale':
        s.scale = t;
        break;
      case 'mark':
        s.marks.push({ value: num(args.value), label: str(args.label) ?? String(num(args.value)), role: role(args.role, 'data'), below: args.below === true, t });
        break;
      case 'reset':
        s.events = [];
        s.both = undefined;
        s.caption = undefined;
        s.marks = [];
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Venn: the sample space, A (and B), complement, union counted twice, disjoint, "given B"
// ---------------------------------------------------------------------------------------------

export const VENN_STEPS = ['space', 'a', 'b', 'notA', 'shadeA', 'shadeB', 'twice', 'minus', 'apart', 'given', 'lens'] as const;
export type VennStep = (typeof VENN_STEPS)[number];
export type VennState = { two: boolean } & Partial<Record<VennStep, number>>;

export function vennState(props: Record<string, unknown>, steps: readonly SceneStep[]): VennState {
  const s: VennState = { two: props.two === true };
  for (const { step, t } of steps) if ((VENN_STEPS as readonly string[]).includes(step)) s[step as VennStep] = t;
  return s;
}

// ---------------------------------------------------------------------------------------------
// Probability tree: two stages, drawn top-down, branches growing as they are named
// ---------------------------------------------------------------------------------------------

export interface TreeSpec {
  id: string;
  /** Node label: Hebrew, may hold `$math$`. */
  label: string;
  /** Branch probability (TeX). */
  p: string;
  role?: Role;
  kids?: TreeSpec[];
}
export interface TreeNode {
  /** `a` for a first-stage node, `a.b` for a second-stage one. */
  key: string;
  parent: string;
  depth: 1 | 2;
  label: string;
  p: string;
  role: Role;
  x: number;
  y: number;
}
export interface ProbTreeState {
  nodes: TreeNode[];
  root: { x: number; y: number };
  /** When each node's branch was drawn (key → time and stagger). */
  grown: Record<string, { t: number; delay: number }>;
  /** Highlighted paths (leaf key → value written under the leaf). */
  paths: { key: string; value?: string; role: Role; t: number }[];
  sum?: { keys: string[]; text?: string; role: Role; t: number };
  /** Nodes whose branches are checked to add up to 1 ('' = the root). */
  checks: { node: string; t: number }[];
  /** "Given": only these leaves (and their paths) stay lit. */
  given?: { keys: string[]; t: number };
}

/** Layout of the tree in scene units (560 × 440): root at the top, leaves in a row. */
export const TREE_Y = { root: 30, mid: 158, leaf: 288 } as const;

export function treeLayout(branches: readonly TreeSpec[]): Pick<ProbTreeState, 'nodes' | 'root'> {
  const slots = branches.reduce((n, b) => n + Math.max(1, b.kids?.length ?? 0), 0) || 1;
  const pitch = Math.min(slots <= 2 ? 200 : 132, 500 / slots);
  const x0 = 280 - ((slots - 1) * pitch) / 2;
  const nodes: TreeNode[] = [];
  let slot = 0;
  for (const b of branches) {
    const kids = b.kids ?? [];
    const first = slot;
    const kidNodes: TreeNode[] = kids.map((k) => ({ key: `${b.id}.${k.id}`, parent: b.id, depth: 2, label: k.label, p: k.p, role: k.role ?? 'text', x: x0 + slot++ * pitch, y: TREE_Y.leaf }));
    if (!kids.length) slot += 1;
    const x = x0 + ((first + slot - 1) / 2) * pitch;
    nodes.push({ key: b.id, parent: '', depth: 1, label: b.label, p: b.p, role: b.role ?? 'text', x, y: TREE_Y.mid }, ...kidNodes);
  }
  return { nodes, root: { x: 280, y: TREE_Y.root } };
}

function treeSpecs(v: unknown): TreeSpec[] {
  if (!Array.isArray(v)) return [];
  return v.flatMap((b) => {
    if (!b || typeof b !== 'object') return [];
    const o = b as Record<string, unknown>;
    return [{ id: str(o.id) ?? '?', label: str(o.label) ?? '', p: str(o.p) ?? '', role: str(o.role) as Role | undefined, kids: treeSpecs(o.kids) }];
  });
}

export function probTreeState(props: Record<string, unknown>, steps: readonly SceneStep[]): ProbTreeState {
  const s: ProbTreeState = { ...treeLayout(treeSpecs(props.branches)), grown: {}, paths: [], checks: [] };
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'grow': {
        const level = num(args.level, 1);
        const from = str(args.from);
        const which = s.nodes.filter((n) => n.depth === level && (level === 1 || !from || n.parent === from) && !s.grown[n.key]);
        which.forEach((n, i) => (s.grown[n.key] = { t, delay: i * 0.3 }));
        break;
      }
      case 'path': {
        const key = str(args.path) ?? '';
        s.paths = s.paths.filter((p) => p.key !== key);
        s.paths.push({ key, value: str(args.value), role: role(args.role, 'result'), t });
        break;
      }
      case 'sum':
        s.sum = { keys: strs(args.paths), text: str(args.text), role: role(args.role, 'accent'), t };
        break;
      case 'check':
        s.checks.push({ node: str(args.node) ?? '', t });
        break;
      case 'given':
        s.given = { keys: strs(args.leaves), t };
        break;
      case 'reset':
        s.paths = [];
        s.sum = undefined;
        s.checks = [];
        s.given = undefined;
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Ball bag: drawing balls with or without putting them back
// ---------------------------------------------------------------------------------------------

export type BallColor = 'red' | 'blue';
export interface BagDraw {
  color: BallColor;
  /** Index of the ball in the bag (reds first, then blues). */
  index: number;
  /** Where it was put down outside the bag (0 = first stage). */
  slot: number;
  t: number;
  /** When it was put back. */
  back?: number;
}
export interface BallBagState {
  colors: BallColor[];
  shown?: number;
  draws: BagDraw[];
  pick?: { color: BallColor; text?: string; t: number };
}

export function ballBagState(props: Record<string, unknown>, steps: readonly SceneStep[]): BallBagState {
  const red = num(props.red, 5);
  const blue = num(props.blue, 3);
  const s: BallBagState = { colors: [...Array<BallColor>(red).fill('red'), ...Array<BallColor>(blue).fill('blue')], draws: [] };
  const inBag = (i: number) => !s.draws.some((d) => d.index === i && d.back === undefined);
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'bag':
        s.shown = t;
        break;
      case 'draw': {
        const color: BallColor = args.color === 'blue' ? 'blue' : 'red';
        // the ball nearest the top of the bag of that colour: the last one in the bag's order
        const index = s.colors.map((c, i) => (c === color && inBag(i) ? i : -1)).filter((i) => i >= 0).pop();
        if (index !== undefined) s.draws.push({ color, index, slot: s.draws.length, t });
        break;
      }
      case 'back': {
        const last = [...s.draws].reverse().find((d) => d.back === undefined);
        if (last) last.back = t;
        break;
      }
      case 'pick':
        s.pick = { color: args.color === 'blue' ? 'blue' : 'red', text: str(args.text), t };
        break;
      case 'reset':
        s.draws = [];
        s.pick = undefined;
        break;
    }
  }
  return s;
}

/** Balls of each colour in the bag now. */
export function bagCounts(s: BallBagState): Record<BallColor, number> {
  const out = { red: 0, blue: 0 };
  s.colors.forEach((c, i) => {
    if (!s.draws.some((d) => d.index === i && d.back === undefined)) out[c] += 1;
  });
  return out;
}

// ---------------------------------------------------------------------------------------------
// Who wins first: rounds of two alternating throws, Danny's wins forming a geometric series
// ---------------------------------------------------------------------------------------------

export interface AlternateState {
  rounds: { n: number; t: number; delay: number }[];
  factor?: number;
  series?: { text: string; t: number };
}

export const ALTERNATE_ROUNDS = 3;

export function alternateState(steps: readonly SceneStep[]): AlternateState {
  const s: AlternateState = { rounds: [] };
  for (const { step, args, t } of steps) {
    if (step === 'round') {
      const upto = Math.min(ALTERNATE_ROUNDS, num(args.n, s.rounds.length + 1));
      const first = s.rounds.length + 1;
      for (let n = first; n <= upto; n += 1) s.rounds.push({ n, t, delay: (n - first) * 0.8 });
    } else if (step === 'factor') s.factor = t;
    else if (step === 'series') s.series = { text: str(args.text) ?? '', t };
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Two-way table: two rows and two columns of a population, with their margins
// ---------------------------------------------------------------------------------------------

export type Cell = [number, number];
export interface TableState {
  grid?: number;
  /** "r,c" → value; r, c in 0..2 (2 = the margin). */
  cells: Record<string, { value: string; role: Role; t: number; delay: number }>;
  zone?: { zone: 'inner' | 'margins'; t: number };
  focus?: { kind: 'row' | 'col'; index: number; t: number };
  ratio?: { num: Cell; den: Cell; t: number };
  product?: { r: number; c: number; t: number };
  caption?: { text: string; t: number };
}

const cell = (v: unknown, fallback: Cell): Cell => {
  const a = nums(v);
  return a.length === 2 ? [a[0], a[1]] : fallback;
};

export function tableState(steps: readonly SceneStep[]): TableState {
  const s: TableState = { cells: {} };
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'grid':
        s.grid = t;
        break;
      case 'cell':
        s.cells[`${num(args.r)},${num(args.c)}`] = { value: str(args.value) ?? '', role: role(args.role, 'text'), t, delay: 0 };
        break;
      case 'fill': {
        // the whole table at once: row by row, the margins in blue
        const rows = Array.isArray(args.values) ? (args.values as unknown[]).map(strs) : [];
        let i = 0;
        rows.forEach((row, r) => row.forEach((value, c) => (s.cells[`${r},${c}`] = { value, role: r === 2 || c === 2 ? 'data' : 'text', t, delay: 0.3 + i++ * 0.07 })));
        break;
      }
      case 'zone':
        s.zone = { zone: args.zone === 'margins' ? 'margins' : 'inner', t };
        break;
      case 'row':
      case 'col':
        s.focus = { kind: step, index: num(step === 'row' ? args.r : args.c), t };
        s.ratio = undefined;
        s.product = undefined;
        break;
      case 'ratio':
        s.ratio = { num: cell(args.num, [0, 0]), den: cell(args.den, [0, 2]), t };
        break;
      case 'product':
        s.focus = undefined;
        s.ratio = undefined;
        s.product = { r: num(args.r), c: num(args.c), t };
        break;
      case 'caption':
        s.caption = { text: str(args.text) ?? '', t };
        break;
      case 'plain':
        s.zone = undefined;
        s.focus = undefined;
        s.ratio = undefined;
        s.product = undefined;
        s.caption = undefined;
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Icon array: 1000 people, the sick, and who tests positive
// ---------------------------------------------------------------------------------------------

export const ICON_COLS = 40;
export const ICON_ROWS = 25;

/** Which of the 1000 cells are sick, sick and positive, healthy and positive (row-major indices). */
export function iconGroups(): { sick: number[]; sickPositive: number[]; healthyPositive: number[] } {
  const at = (r: number, c: number) => r * ICON_COLS + c;
  const sick: number[] = [];
  // 20 sick: a 5 × 4 block in the top-left corner
  for (let r = 0; r < 4; r += 1) for (let c = 0; c < 5; c += 1) sick.push(at(r, c));
  // 19 of them test positive (95%); the one left is the last of the block
  const sickPositive = sick.slice(0, 19);
  // 98 healthy test positive (10% of 980): a 10 × 10 block in the top-right corner, less two
  const healthyPositive: number[] = [];
  for (let r = 0; r < 10; r += 1) for (let c = ICON_COLS - 10; c < ICON_COLS; c += 1) healthyPositive.push(at(r, c));
  return { sick, sickPositive, healthyPositive: healthyPositive.slice(0, 98) };
}

export const ICON_STEPS = ['people', 'sick', 'posSick', 'posHealthy', 'positives'] as const;
export type IconState = Partial<Record<(typeof ICON_STEPS)[number], number>> & { caption?: { text: string; t: number } };

export function iconState(steps: readonly SceneStep[]): IconState {
  const s: IconState = {};
  for (const { step, args, t } of steps) {
    if ((ICON_STEPS as readonly string[]).includes(step)) s[step as (typeof ICON_STEPS)[number]] = t;
    else if (step === 'caption') s.caption = { text: str(args.text) ?? '', t };
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Binary fan: the big tree Bernoulli replaces (2^n paths)
// ---------------------------------------------------------------------------------------------

export interface FanState {
  levels: number;
  grow?: number;
  count?: { text: string; t: number };
}

export function fanState(props: Record<string, unknown>, steps: readonly SceneStep[]): FanState {
  const s: FanState = { levels: Math.max(1, Math.min(6, num(props.levels, 5))) };
  for (const { step, args, t } of steps) {
    if (step === 'grow') s.grow = t;
    else if (step === 'count') s.count = { text: str(args.text) ?? '', t };
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Bernoulli rows: the trials as slots, one path, all the paths with k successes
// ---------------------------------------------------------------------------------------------

/** All sequences of n trials with k successes (H) and n−k failures (M), successes first. */
export function arrangements(n: number, k: number): string[] {
  if (k < 0 || k > n) return [];
  if (n === 0) return [''];
  return [...arrangements(n - 1, k - 1).map((r) => `H${r}`), ...arrangements(n - 1, k).map((r) => `M${r}`)];
}

export interface RowsView {
  kind: 'slots' | 'path' | 'all' | 'fixed' | 'last';
  rows: string[];
  n: number;
  t: number;
}
export interface BernoulliRowsState {
  n: number;
  p: string;
  q: string;
  view?: RowsView;
  legend?: number;
  plabels?: number;
  caption?: { text: string; t: number };
}

export function bernoulliRowsState(props: Record<string, unknown>, steps: readonly SceneStep[]): BernoulliRowsState {
  const s: BernoulliRowsState = { n: num(props.n, 5), p: str(props.p) ?? 'p', q: str(props.q) ?? '1-p' };
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'slots':
        s.view = { kind: 'slots', rows: [''.padEnd(s.n, '?')], n: s.n, t };
        break;
      case 'legend':
        s.legend = t;
        break;
      case 'plabels':
        s.plabels = t;
        break;
      case 'path': {
        const seq = (str(args.seq) ?? '').toUpperCase();
        s.view = { kind: 'path', rows: [seq], n: seq.length, t };
        s.plabels = undefined;
        break;
      }
      case 'all': {
        const n = num(args.n, s.n);
        s.view = { kind: 'all', rows: arrangements(n, num(args.k, 1)), n, t };
        s.caption = undefined;
        break;
      }
      case 'fixed': {
        const seq = (str(args.seq) ?? '').toUpperCase();
        s.view = { kind: 'fixed', rows: [seq], n: seq.length, t };
        s.caption = undefined;
        break;
      }
      case 'last': {
        // the r-th success on trial n: r−1 successes anywhere in the first n−1, then a success
        const n = num(args.n, s.n);
        s.view = { kind: 'last', rows: arrangements(n - 1, num(args.r, 1) - 1).map((r) => `${r}H`), n, t };
        s.caption = undefined;
        break;
      }
      case 'caption':
        s.caption = { text: str(args.text) ?? '', t };
        break;
      case 'reset':
        s.view = undefined;
        s.caption = undefined;
        s.plabels = undefined;
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Binomial bars: P(k) for k = 0..n, picked out, complemented, or a "given" world
// ---------------------------------------------------------------------------------------------

export function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let c = 1;
  for (let i = 1; i <= k; i += 1) c = (c * (n - k + i)) / i;
  return Math.round(c);
}

export function binomPmf(n: number, p: number, k: number): number {
  return choose(n, k) * p ** k * (1 - p) ** (n - k);
}

/** A probability as the board writes it: at most five decimals, no trailing zeros. */
export const fmtProb = (v: number) => String(Math.round(v * 1e5) / 1e5);

export interface BinomBarsState {
  n: number;
  p: number;
  bars?: number;
  /** k → its colour and when it was picked. */
  picks: Record<number, { role: Role; t: number }>;
  world?: { ks: number[]; t: number };
  caption?: { text: string; t: number };
}

export function binomBarsState(props: Record<string, unknown>, steps: readonly SceneStep[]): BinomBarsState {
  const s: BinomBarsState = { n: num(props.n, 5), p: num(props.p, 0.5), picks: {} };
  const all = () => Array.from({ length: s.n + 1 }, (_, k) => k);
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'bars':
        s.bars = t;
        break;
      case 'pick':
        for (const k of nums(args.ks)) s.picks[k] = { role: role(args.role, 'result'), t };
        break;
      case 'complement': {
        // the bars asked about are the complement of the few named: those in red, the rest in green
        const ks = nums(args.ks);
        for (const k of all()) s.picks[k] = { role: ks.includes(k) ? 'error' : 'accent', t };
        break;
      }
      case 'world':
        s.world = { ks: nums(args.ks), t };
        break;
      case 'caption':
        s.caption = { text: str(args.text) ?? '', t };
        break;
      case 'reset':
        s.picks = {};
        s.world = undefined;
        s.caption = undefined;
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// At least once: 1 − (1−p)^n against n, crossing a target
// ---------------------------------------------------------------------------------------------

/** The least n with 1 − (1−p)^n above the target. */
export function firstN(p: number, target: number): number {
  let n = 1;
  while (1 - (1 - p) ** n <= target && n < 1000) n += 1;
  return n;
}

export interface AtLeastState {
  p: number;
  target: number;
  upto: number;
  dots?: number;
  zoom?: number;
  pick?: { n: number; t: number };
}

export function atLeastState(props: Record<string, unknown>, steps: readonly SceneStep[]): AtLeastState {
  const s: AtLeastState = { p: num(props.p, 0.3), target: num(props.target, 0.99), upto: num(props.upto, 15) };
  for (const { step, args, t } of steps) {
    if (step === 'dots') s.dots = t;
    else if (step === 'zoom') s.zoom = t;
    else if (step === 'pick') s.pick = { n: num(args.n, firstN(s.p, s.target)), t };
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Definitions: steps and how they read in the storyboard table
// ---------------------------------------------------------------------------------------------

const treeText = (p: Record<string, unknown>) =>
  treeSpecs(p.branches)
    .map((b) => `${mdText(b.label)} (${md(b.p)})${b.kids?.length ? `: ${b.kids.map((k) => `${mdText(k.label)} (${md(k.p)})`).join(', ')}` : ''}`)
    .join(' · ');

const scenes: Record<string, SceneDef> = {
  dieEvents: {
    describe: () => 'קובייה: שש הפאות בשורה',
    steps: {
      faces: () => 'שש הפאות מופיעות, 1 עד 6',
      event: (a) => `המאורע ${md(String(a.name))}: פס צבעוני מתחת לפאות ${list(a.set)}`,
      both: () => 'הפאות שבשני המאורעות (החיתוך) מוקפות בצהוב',
      caption: (a) => `כיתוב: ${mdText(String(a.text))}`,
      scale: () => 'סרגל הסתברות מ-0 עד 1',
      mark: (a) => `על הסרגל: ${a.value} (${mdText(String(a.label))})${Number(a.value) > 1 || Number(a.value) < 0 ? ', מחוץ לסרגל ומסומן ב-X' : ''}`,
      reset: () => 'המאורעות נמחקים',
    },
  },
  vennSets: {
    describe: (p) => (p.two ? `מרחב המדגם עם ${md('A')} ו-${md('B')}` : `מרחב המדגם עם ${md('A')}`),
    steps: {
      space: () => 'מלבן מרחב המדגם',
      a: () => `העיגול ${md('A')}`,
      b: () => `העיגול ${md('B')}`,
      notA: () => `כל מה שמחוץ ל-${md('A')} נצבע: לא ${md('A')}`,
      shadeA: () => `${md('A')} נצבע בכחול`,
      shadeB: () => `${md('B')} נצבע בירוק, החיתוך נצבע פעמיים`,
      twice: () => 'החיתוך מסומן באדום: נספר פעמיים',
      minus: () => `מחסירים את החיתוך פעם אחת: ${md('-P(A \\cap B)')}`,
      apart: () => `העיגולים מתרחקים: ${md('A')} ו-${md('B')} זרים, אין חיתוך`,
      given: () => `הכול מחוץ ל-${md('B')} מתעמעם: ${md('B')} הוא העולם החדש`,
      lens: () => `החיתוך ${md('A \\cap B')} נצבע בצהוב, החלק של ${md('A')} בתוך ${md('B')}`,
    },
  },
  probTree: {
    describe: (p) => `עץ הסתברות: ${treeText(p)}`,
    steps: {
      grow: (a) => (Number(a.level) === 2 ? `ענפי השלב השני צומחים${a.from ? ` מ-${a.from}` : ''}` : 'ענפי השלב הראשון צומחים, עם ההסתברויות'),
      path: (a) => `המסלול ${a.path} מודגש${a.value ? `, ובקצה ${md(String(a.value))}` : ''}`,
      sum: (a) => `המסלולים ${list(a.paths)} מסומנים יחד${a.text ? `: ${mdText(String(a.text))}` : ''}`,
      check: (a) => `ליד הצומת ${a.node || 'הראשון'}: סכום הענפים ${md('= 1')}`,
      given: (a) => `רק המסלולים ${list(a.leaves)} נשארים מוארים: העולם של "בהינתן"`,
      reset: () => 'ההדגשות נמחקות',
    },
  },
  ballBag: {
    describe: (p) => `שקית עם ${p.red} כדורים אדומים ו-${p.blue} כחולים`,
    steps: {
      bag: () => 'הכדורים מופיעים בשקית',
      draw: (a) => `כדור ${a.color === 'blue' ? 'כחול' : 'אדום'} יוצא מהשקית; מתחת: כמה נשארו`,
      back: () => 'הכדור חוזר לשקית',
      pick: (a) => `הכדורים ה${a.color === 'blue' ? 'כחולים' : 'אדומים'} שבשקית מודגשים${a.text ? `: ${mdText(String(a.text))}` : ''}`,
      reset: () => 'השקית חוזרת למצב ההתחלתי',
    },
  },
  alternateWins: {
    describe: () => 'סיבובים: דני זורק, ואם החטיא, רוני זורק',
    steps: {
      round: (a) => `סיבוב ${a.n}: ${Number(a.n) > 1 ? 'שתי החטאות, ואז ' : ''}דני קולע, וההסתברות שלו בצד`,
      factor: () => `בין סיבוב לסיבוב מסומן ${md('\\times 0.3')}`,
      series: (a) => `סכום: ${mdText(String(a.text))}`,
    },
  },
  twoWayTable: {
    describe: (p) => `טבלה דו-ממדית: שורות ${list(p.rows)}, עמודות ${list(p.cols)}, ושוליים`,
    steps: {
      grid: () => 'הטבלה מתוחה, עם הכותרות',
      cell: (a) => `בתא (${a.r}, ${a.c}) נכתב ${a.value}`,
      fill: () => 'כל התאים מתמלאים',
      zone: (a) => (a.zone === 'margins' ? 'השוליים מודגשים: סכומים' : 'התאים הפנימיים מודגשים: חיתוכים'),
      row: (a) => `שורה ${Number(a.r) + 1} מודגשת, השאר מתעמעם`,
      col: (a) => `עמודה ${Number(a.c) + 1} מודגשת, השאר מתעמעם`,
      ratio: (a) => `המונה (${list(a.num)}) בצהוב, המכנה (${list(a.den)}) בכחול`,
      product: (a) => `שני השוליים של התא (${a.r}, ${a.c}) בכחול, והתא בצהוב`,
      caption: (a) => `כיתוב: ${mdText(String(a.text))}`,
      plain: () => 'ההדגשות נמחקות',
    },
  },
  iconArray: {
    describe: () => '1000 ריבועים קטנים: 1000 אנשים',
    steps: {
      people: () => '1000 האנשים מופיעים',
      sick: () => '20 החולים נצבעים באדום',
      posSick: () => '19 מהחולים מקבלים מסגרת צהובה: תוצאה חיובית',
      posHealthy: () => '98 בריאים נצבעים בכחול: חיובי בטעות',
      positives: () => 'כל מי שקיבל שלילי מתעמעם: נשארים 19 חולים מול 98 בריאים',
      caption: (a) => `כיתוב: ${mdText(String(a.text))}`,
    },
  },
  binaryFan: {
    describe: (p) => `עץ בינארי של ${num(p.levels, 5)} שלבים`,
    steps: {
      grow: () => 'העץ צומח שלב אחרי שלב',
      count: (a) => `הקצוות נספרים: ${mdText(String(a.text))}`,
    },
  },
  bernoulliRows: {
    describe: (p) => `${p.n} ניסיונות בשורה (${md(`p = ${p.p ?? 'p'}`)})`,
    steps: {
      slots: () => 'שורה של משבצות ריקות, ממוספרות',
      legend: () => 'מקרא: קליעה (עיגול ירוק), החטאה (X אדום)',
      plabels: () => `מתחת לכל משבצת: ${md('p')}`,
      path: (a) => `מסלול אחד: ${String(a.seq).replaceAll('H', '✓').replaceAll('M', '✗')}, ומתחת ההסתברות של כל ניסיון`,
      all: (a) => `כל הסידורים של ${a.k} קליעות, שורה לכל מסלול`,
      fixed: (a) => `מסלול יחיד בסדר קבוע: ${String(a.seq).replaceAll('H', '✓').replaceAll('M', '✗')}`,
      last: (a) => `הקליעה ה-${a.r} בניסיון ה-${a.n}: כל הסידורים של ${Number(a.r) - 1} קליעות ב-${Number(a.n) - 1} הראשונים, והאחרון קליעה`,
      caption: (a) => `כיתוב: ${mdText(String(a.text))}`,
      reset: () => 'השורה מתרוקנת',
    },
  },
  binomBars: {
    describe: (p) => `עמודות ההסתברות ל-${md('k')} הצלחות, ${md(`n = ${p.n}, p = ${p.p}`)}`,
    steps: {
      bars: () => 'העמודות צומחות, לכל מספר קליעות',
      pick: (a) => `העמודות ${list(a.ks)} מודגשות, עם ההסתברויות`,
      complement: (a) => `העמודות ${list(a.ks)} באדום, וכל השאר בירוק: המשלים`,
      world: (a) => `רק העמודות ${list(a.ks)} נשארות: העולם של "ידוע ש"`,
      caption: (a) => `כיתוב: ${mdText(String(a.text))}`,
      reset: () => 'ההדגשות נמחקות',
    },
  },
  atLeastOnce: {
    describe: (p) => `גרף של ${md(`1 - ${fmtProb(1 - num(p.p, 0.3))}^n`)} מול ${md('n')}, וקו ב-${num(p.target, 0.99)}`,
    steps: {
      dots: () => 'הנקודות עולות לאט לעבר 1',
      zoom: () => 'זום על הקצה העליון: מתחת לקו באדום, מעליו בירוק',
      pick: (a) => `${md(`n = ${a.n}`)} מסומן: הראשון מעל הקו`,
    },
  },
};
export default scenes;
