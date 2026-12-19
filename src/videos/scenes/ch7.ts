/**
 * Chapter 7 scenes (word problems): movers on a road, a table filling in, runners on a circular
 * track, a boat with and against the current, an hour as a bar, percentage bars, compound growth,
 * a beaker of salt water, and tanks filling at their rates. Steps, table text and the pure state
 * of each (the drawing is in src/videos/board/scenes/ch7.tsx).
 */
import type { Role } from '../storyboard.ts';
import { list, md, mdText, type Args, type SceneDef } from './types.ts';

/** A step as the scene receives it (the same shape as the board's SceneStep). */
export interface Step {
  step: string;
  args: Args;
  t: number;
}

const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const role = (v: unknown, fallback: Role): Role => (typeof v === 'string' ? (v as Role) : fallback);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// ---------------------------------------------------------------------------------------------
// Road: movers driving toward each other or after each other
// ---------------------------------------------------------------------------------------------

/** One stretch of driving, in km along the road, animated over `dur` seconds after `t + delay`. */
export interface RoadSeg {
  x0: number;
  x1: number;
  t: number;
  delay: number;
  dur: number;
}
export interface RoadMover {
  id: string;
  /** Where it starts, km from the left end. */
  at: number;
  speed: number;
  /** +1 drives right, −1 drives left. */
  dir: number;
  role: Role;
  /** The legend's TeX (`v = 70`). */
  label: string;
  lane: number;
  t: number;
  segs: RoadSeg[];
  /** The distance it has covered, written beside its trail. */
  dist?: { tex: string; role: Role; t: number };
}
export interface RoadState {
  length: number;
  tick: number;
  ends: string[];
  movers: RoadMover[];
  /** The clock: hours before and after the last drive, and its label. */
  clock?: { h0: number; h1: number; t: number; dur: number; tex?: string };
  marks: { at: number; tex: string; role: Role; t: number }[];
}

/** Seconds of animation for a drive of `hours`, unless the step says. */
export const driveSeconds = (hours: number, dur?: unknown) => num(dur, clamp(hours * 1.5, 1.2, 4));

export function roadState(props: Args, steps: readonly Step[]): RoadState {
  const s: RoadState = {
    length: num(props.length, 100),
    tick: num(props.tick, 50),
    ends: Array.isArray(props.ends) ? props.ends.map(String) : [],
    movers: [],
    marks: [],
  };
  let hours = 0;
  const pos = (m: RoadMover) => (m.segs.length ? m.segs[m.segs.length - 1].x1 : m.at);
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'car': {
        const id = str(args.id) ?? `m${s.movers.length}`;
        s.movers = s.movers.filter((m) => m.id !== id);
        s.movers.push({ id, at: num(args.at), speed: num(args.speed, 1), dir: num(args.dir, 1) < 0 ? -1 : 1, role: role(args.role, 'data'), label: str(args.label) ?? '', lane: s.movers.length, t, segs: [] });
        break;
      }
      case 'drive': {
        const h = num(args.hours, 1);
        const dur = driveSeconds(h, args.dur);
        const only = Array.isArray(args.only) ? args.only.map(String) : undefined;
        for (const m of s.movers) {
          if (only && !only.includes(m.id)) continue;
          const x0 = pos(m);
          m.segs.push({ x0, x1: x0 + m.dir * m.speed * h, t, delay: 0, dur });
        }
        s.clock = { h0: hours, h1: hours + h, t, dur, tex: str(args.clock) };
        hours += h;
        break;
      }
      case 'dist': {
        const m = s.movers.find((x) => x.id === str(args.id));
        if (m) m.dist = { tex: str(args.tex) ?? '', role: role(args.role, m.role), t };
        break;
      }
      case 'mark':
        s.marks.push({ at: num(args.at), tex: str(args.tex) ?? '', role: role(args.role, 'result'), t });
        break;
      case 'reset':
        for (const m of s.movers) {
          m.segs = [];
          m.dist = undefined;
        }
        s.marks = [];
        s.clock = undefined;
        hours = 0;
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Circular track: two runners from the same point
// ---------------------------------------------------------------------------------------------

export interface TrackRunner {
  speed: number;
  role: Role;
  label: string;
  /** Degrees around the track (clockwise from the start at the top), before and after the last run. */
  a0: number;
  a1: number;
  t: number;
  dur: number;
  /** Draw the stretch run as an arc (only when it is at most one lap). */
  trail: boolean;
}
export interface TrackState {
  length: number;
  runners: TrackRunner[];
  labels: { tex: string; role: Role; t: number }[];
}

export function trackState(props: Args, steps: readonly Step[]): TrackState {
  const length = num(props.length, 400);
  const defs = Array.isArray(props.runners) ? (props.runners as Args[]) : [];
  const runners: TrackRunner[] = defs.map((r) => ({ speed: num(r.speed, 1), role: role(r.role, 'data'), label: str(r.label) ?? '', a0: 0, a1: 0, t: 0, dur: 0, trail: false }));
  let labels: TrackState['labels'] = [];
  for (const { step, args, t } of steps) {
    if (step === 'run') {
      const sec = num(args.seconds, 1);
      const dirs = Array.isArray(args.dirs) ? args.dirs.map((d) => num(d, 1)) : [];
      const dur = num(args.dur, 3);
      runners.forEach((r, k) => {
        const turn = ((dirs[k] ?? 1) < 0 ? -1 : 1) * ((r.speed * sec) / length) * 360;
        // every run starts from the start line (the scene shows one race at a time)
        r.a0 = 0;
        r.a1 = turn;
        r.t = t;
        r.dur = dur;
        r.trail = Math.abs(turn) <= 360.5;
      });
      labels = [];
    } else if (step === 'label') labels.push({ tex: str(args.tex) ?? '', role: role(args.role, 'result'), t });
    else if (step === 'reset') {
      for (const r of runners) Object.assign(r, { a0: 0, a1: 0, t, dur: 0, trail: false });
      labels = [];
    }
  }
  return { length, runners, labels };
}

// ---------------------------------------------------------------------------------------------
// Boat and current
// ---------------------------------------------------------------------------------------------

export interface RiverState {
  v: number;
  u: number;
  current?: { tex: string; t: number };
  still?: { t: number };
  down?: { tex: string; t: number };
  up?: { tex: string; t: number };
  times?: { down: string; up: string; t: number };
}

export function riverState(props: Args, steps: readonly Step[]): RiverState {
  const s: RiverState = { v: num(props.v, 10), u: num(props.u, 2) };
  for (const { step, args, t } of steps) {
    if (step === 'current') s.current = { tex: str(args.tex) ?? 'u', t };
    else if (step === 'still') s.still = { t };
    else if (step === 'down') s.down = { tex: str(args.tex) ?? 'v + u', t };
    else if (step === 'up') s.up = { tex: str(args.tex) ?? 'v - u', t };
    else if (step === 'times') s.times = { down: str(args.down) ?? '', up: str(args.up) ?? '', t };
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// A table (rate, time, amount) filling in
// ---------------------------------------------------------------------------------------------

export interface TableCell {
  tex: string;
  role: Role;
  t: number;
}
export interface TableState {
  cols: string[];
  rows: string[];
  /** By `row:col`. */
  cells: Record<string, TableCell>;
  col?: { c: number; role: Role; t: number };
  row?: { r: number; role: Role; t: number };
  note?: { text: string; role: Role; t: number };
}

export function tableState(props: Args, steps: readonly Step[]): TableState {
  const s: TableState = {
    cols: Array.isArray(props.cols) ? props.cols.map(String) : [],
    rows: Array.isArray(props.rows) ? props.rows.map(String) : [],
    cells: {},
  };
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'cell':
        s.cells[`${num(args.r)}:${num(args.c)}`] = { tex: str(args.tex) ?? '', role: role(args.role, 'text'), t };
        break;
      case 'col':
        s.col = { c: num(args.c), role: role(args.role, 'accent'), t };
        break;
      case 'row':
        s.row = { r: num(args.r), role: role(args.role, 'accent'), t };
        break;
      case 'note':
        s.note = { text: str(args.text) ?? '', role: role(args.role, 'accent'), t };
        break;
      case 'plain':
        s.col = undefined;
        s.row = undefined;
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// An hour as a bar of 60 minutes
// ---------------------------------------------------------------------------------------------

export interface HourRow {
  minutes: number;
  tex: string;
  role: Role;
  t: number;
}

export function hourState(steps: readonly Step[]): HourRow[] {
  const rows: HourRow[] = [];
  for (const { step, args, t } of steps) if (step === 'fill') rows.push({ minutes: clamp(num(args.minutes, 30), 0, 60), tex: str(args.tex) ?? '', role: role(args.role, 'data'), t });
  return rows;
}

// ---------------------------------------------------------------------------------------------
// Percentage bars: a quantity, then each change as a new bar under it
// ---------------------------------------------------------------------------------------------

export interface PctSlice {
  /** Percent of the row's value, from the left. */
  from: number;
  to: number;
  tex: string;
  role: Role;
  t: number;
}
export interface PctRow {
  value: number;
  /** The value of the row above, when this row is a change of it. */
  from?: number;
  label: string;
  role: Role;
  /** TeX on the piece added or removed. */
  change?: string;
  /** TeX at the left: the factor that took the row above to this one. */
  factor?: string;
  t: number;
  slices: PctSlice[];
}
export interface PctState {
  max: number;
  rows: PctRow[];
  refs: { value: number; tex: string; t: number }[];
}

export function pctState(props: Args, steps: readonly Step[]): PctState {
  const s: PctState = { max: num(props.max, 100), rows: [], refs: [] };
  for (const { step, args, t } of steps) {
    const last = s.rows[s.rows.length - 1];
    switch (step) {
      case 'bar':
        s.rows.push({ value: num(args.value), label: str(args.label) ?? String(num(args.value)), role: role(args.role, 'data'), t, slices: [] });
        break;
      case 'grow': {
        const to = num(args.to);
        // a change of the row above, or (with `from`) of another amount
        s.rows.push({ value: to, from: typeof args.from === 'number' ? args.from : last?.value, label: str(args.label) ?? String(to), role: role(args.role, 'data'), change: str(args.change), factor: str(args.factor), t, slices: [] });
        break;
      }
      case 'slice':
        last?.slices.push({ from: num(args.from), to: num(args.to, 100), tex: str(args.tex) ?? '', role: role(args.role, 'accent'), t });
        break;
      case 'ref':
        s.refs.push({ value: num(args.value), tex: str(args.tex) ?? '', t });
        break;
      case 'reset':
        s.rows = [];
        s.refs = [];
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Compound growth: the amount above the start, year by year
// ---------------------------------------------------------------------------------------------

export interface CompoundYear {
  year: number;
  /** Amount after the year, and its parts above the start: simple interest, and interest on interest. */
  amount: number;
  simple: number;
  extra: number;
  t: number;
  delay: number;
}
export interface CompoundState {
  base: number;
  rate: number;
  years: CompoundYear[];
  simple?: number;
  extra?: number;
}

export function compoundState(props: Args, steps: readonly Step[]): CompoundState {
  const base = num(props.base, 10000);
  const rate = num(props.rate, 0.05);
  const s: CompoundState = { base, rate, years: [] };
  for (const { step, args, t } of steps) {
    if (step === 'years') {
      const upto = num(args.upto, 1);
      const first = s.years.length;
      // the years this step adds grow one after another
      for (let y = first; y <= upto; y += 1) {
        const amount = Math.round(base * (1 + rate) ** y * 100) / 100;
        const simple = base * rate * y;
        s.years.push({ year: y, amount, simple, extra: Math.round((amount - base - simple) * 100) / 100, t, delay: (y - first) * 0.6 });
      }
    } else if (step === 'simple') s.simple = t;
    else if (step === 'extra') s.extra = t;
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Beaker: salt and water, water added on top
// ---------------------------------------------------------------------------------------------

export interface BeakerLayer {
  /** Grams from the bottom. */
  from: number;
  to: number;
  kind: 'salt' | 'water' | 'added';
  tex?: string;
  t: number;
  delay: number;
}
export interface BeakerState {
  total: number;
  salt: number;
  layers: BeakerLayer[];
  conc?: { tex: string; role: Role; t: number };
}

export function beakerState(steps: readonly Step[]): BeakerState {
  const s: BeakerState = { total: 0, salt: 0, layers: [] };
  for (const { step, args, t } of steps) {
    if (step === 'fill') {
      s.total = num(args.total, 300);
      s.salt = num(args.salt, 0);
      s.layers = [
        { from: 0, to: s.salt, kind: 'salt', t, delay: 0 },
        { from: s.salt, to: s.total, kind: 'water', t, delay: 0.5 },
      ];
      s.conc = undefined;
    } else if (step === 'add') {
      const water = num(args.water, 100);
      s.layers.push({ from: s.total, to: s.total + water, kind: 'added', tex: str(args.tex), t, delay: 0 });
      s.total += water;
    } else if (step === 'conc') s.conc = { tex: str(args.tex) ?? '', role: role(args.role, 'result'), t };
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Tanks filling at their rates
// ---------------------------------------------------------------------------------------------

export interface TankSeg {
  /** Fractions of the tank, bottom to top. */
  from: number;
  to: number;
  role: Role;
  t: number;
  dur: number;
}
export interface Tank {
  label: string;
  rate: number;
  role: Role;
  ticks: number;
  level: number;
  segs: TankSeg[];
  marks: { at: number; tex: string; role: Role; t: number }[];
  top?: { tex: string; role: Role; t: number };
  inflow?: { tex: string; t: number };
  drain?: { tex: string; t: number };
}

/** Seconds of animation for a run of `hours`, unless the step says. */
export const runSeconds = (hours: number, dur?: unknown) => num(dur, clamp(hours * 0.5, 0.8, 4));

export function tankState(props: Args, steps: readonly Step[]): Tank[] {
  const defs = Array.isArray(props.tanks) ? (props.tanks as Args[]) : [];
  const tanks: Tank[] = defs.map((d) => ({ label: str(d.label) ?? '', rate: num(d.rate), role: role(d.role, 'data'), ticks: num(d.ticks, 0), level: 0, segs: [], marks: [] }));
  for (const { step, args, t } of steps) {
    const tank = tanks[num(args.tank)];
    switch (step) {
      case 'run': {
        const hours = num(args.hours, 1);
        const dur = runSeconds(hours, args.dur);
        const rates = Array.isArray(args.rates) ? args.rates : undefined;
        tanks.forEach((k, i) => {
          const rate = rates ? rates[i] : k.rate;
          if (typeof rate !== 'number' || rate === 0) return;
          const to = clamp(k.level + rate * hours, 0, 1);
          // a tank that fills before the run ends stops there: its animation is that much shorter
          const share = Math.abs(to - k.level) / Math.abs(rate * hours);
          k.segs.push({ from: k.level, to, role: role(args.role, k.role), t, dur: dur * share });
          k.level = to;
        });
        break;
      }
      case 'mark':
        tank?.marks.push({ at: num(args.at), tex: str(args.tex) ?? '', role: role(args.role, 'muted'), t });
        break;
      case 'top':
        if (tank) tank.top = { tex: str(args.tex) ?? '', role: role(args.role, 'result'), t };
        break;
      case 'inflow':
        if (tank) tank.inflow = { tex: str(args.tex) ?? '', t };
        break;
      case 'drain':
        if (tank) tank.drain = { tex: str(args.tex) ?? '', t };
        break;
      case 'reset':
        for (const k of tanks) Object.assign(k, { level: 0, segs: [], marks: [], top: undefined });
        break;
    }
  }
  return tanks;
}

// ---------------------------------------------------------------------------------------------
// Revenue = price × quantity, as the area of a rectangle
// ---------------------------------------------------------------------------------------------

export interface RevenueState {
  price?: { f: number; tex: string; t: number };
  qty?: { f: number; tex: string; t: number };
  area?: { tex: string; t: number };
}

export function revenueState(steps: readonly Step[]): RevenueState {
  const s: RevenueState = {};
  for (const { step, args, t } of steps) {
    if (step === 'price') s.price = { f: num(args.f, 1), tex: str(args.tex) ?? '', t };
    else if (step === 'qty') s.qty = { f: num(args.f, 1), tex: str(args.tex) ?? '', t };
    else if (step === 'area') s.area = { tex: str(args.tex) ?? '', t };
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// Definitions (steps and table text)
// ---------------------------------------------------------------------------------------------

const tex = (v: unknown) => md(String(v ?? ''));

const scenes: Record<string, SceneDef> = {
  /** A road with movers that drive toward or after each other, a clock, and the distances. */
  roadTrip: {
    describe: (p) => `כביש באורך ${p.length} ק"מ${Array.isArray(p.ends) ? ` בין ${list(p.ends)}` : ''}`,
    steps: {
      car: (a) => `על הכביש מופיע רכב (${tex(a.label)}) בקילומטר ${a.at}, נוסע ${num(a.dir, 1) < 0 ? 'שמאלה' : 'ימינה'}`,
      drive: (a) => `${Array.isArray(a.only) ? `רק ${list(a.only)} נוסע` : 'הרכבים נוסעים'} ${a.hours} שעות, השעון מסתובב${a.clock ? ` (${tex(a.clock)})` : ''}`,
      dist: (a) => `ליד המסלול של ${a.id}: ${tex(a.tex)}`,
      mark: (a) => `נקודה מסומנת בקילומטר ${a.at}: ${tex(a.tex)}`,
      reset: () => 'הרכבים חוזרים לנקודות היציאה',
    },
  },
  /** A table: a row per mover or stretch, a column per quantity; cells written as they are said. */
  rateTable: {
    describe: (p) => `טבלה: עמודות ${list(p.cols)}; שורות ${list(p.rows)}`,
    steps: {
      cell: (a) => `בשורה ${num(a.r) + 1}, עמודה ${num(a.c) + 1}: ${tex(a.tex)}`,
      col: (a) => `עמודה ${num(a.c) + 1} מודגשת`,
      row: (a) => `שורה ${num(a.r) + 1} מודגשת`,
      note: (a) => `מתחת לטבלה: ${mdText(String(a.text))}`,
      plain: () => 'ההדגשות יורדות',
    },
  },
  /** A circular track; two runners leave the start together. */
  circleTrack: {
    describe: (p) => `מסלול מעגלי באורך ${p.length} מטר, שני רצים בנקודת ההתחלה`,
    steps: {
      run: (a) => `הרצים רצים ${a.seconds} שניות, ${Array.isArray(a.dirs) && num(a.dirs[0]) !== num(a.dirs[1]) ? 'בכיוונים מנוגדים' : 'באותו כיוון'}`,
      label: (a) => `במרכז: ${tex(a.tex)}`,
      reset: () => 'הרצים חוזרים להתחלה',
    },
  },
  /** A river flowing right; a boat with and against the current, its speed as arrows head to tail. */
  riverBoat: {
    describe: () => 'נהר זורם ימינה',
    steps: {
      current: (a) => `חצי הזרם, ${tex(a.tex)}`,
      still: () => `סירה במים עומדים, חץ ${md('v')}`,
      down: (a) => `עם הזרם: חץ ${md('v')} ואחריו ${md('u')}, ביחד ${tex(a.tex)}`,
      up: (a) => `נגד הזרם: חץ ${md('v')} שמאלה ו-${md('u')} מחזיר ימינה, נשאר ${tex(a.tex)}`,
      times: (a) => `זמנים: ${tex(a.down)} ו-${tex(a.up)}`,
    },
  },
  /** One hour as a bar of 60 minutes; each fill is a new bar. */
  hourBar: {
    describe: () => 'שעה אחת כפס של 60 דקות',
    steps: {
      fill: (a) => `פס חדש מתמלא עד ${a.minutes} דקות: ${tex(a.tex)}`,
    },
  },
  /** A quantity as a bar; each change is a new bar under it, the piece added or removed coloured. */
  pctBars: {
    describe: () => 'פסים: כל כמות פס, האורך לפי הערך',
    steps: {
      bar: (a) => `פס ${tex(a.label ?? a.value)}`,
      grow: (a) => `פס חדש מתחת: ${tex(a.label ?? a.to)}${a.change ? `, החלק שהשתנה ${tex(a.change)}` : ''}${a.factor ? `, משמאל ${tex(a.factor)}` : ''}`,
      slice: (a) => `בפס האחרון מודגש החלק ${a.from}%–${a.to}%: ${tex(a.tex)}`,
      ref: (a) => `קו מקווקו בגובה ${a.value}: ${tex(a.tex)}`,
      reset: () => 'הפסים נמחקים',
    },
  },
  /** Compound growth: the amount above the start, a bar per year. */
  compound: {
    describe: (p) => `${p.base} שקל, ${num(p.rate) * 100}% בשנה: העמודות מראות כמה נוסף מעל ההתחלה`,
    steps: {
      years: (a) => `עמודות השנים עד שנה ${a.upto}, וסכום מעל כל אחת`,
      simple: () => 'קו מקווקו: בלי ריבית על ריבית (500 בכל שנה)',
      extra: () => 'הריבית על הריבית נצבעת בירוק',
    },
  },
  /** A beaker: salt at the bottom, water above; water added on top. */
  beaker: {
    describe: () => 'כוס: מלח בתחתית, מים מעליו',
    steps: {
      fill: (a) => `תמיסה של ${a.total} גרם, מתוכם ${a.salt} גרם מלח`,
      add: (a) => `מוסיפים ${a.water} גרם מים${a.tex ? ` (${tex(a.tex)})` : ''}`,
      conc: (a) => `הריכוז: ${tex(a.tex)}`,
    },
  },
  /** Revenue as a rectangle: price across, quantity up; the original is the unit square. */
  revenueBox: {
    describe: () => 'ריבוע מקווקו: ההכנסה המקורית (מחיר × כמות)',
    steps: {
      price: (a) => `הרוחב (המחיר) נמתח פי ${a.f}: ${tex(a.tex)}`,
      qty: (a) => `הגובה (הכמות) מתכווץ פי ${a.f}: ${tex(a.tex)}`,
      area: (a) => `השטח החדש: ${tex(a.tex)}`,
    },
  },
  /** Tanks that fill at their rates; one run fills them all for the same hours. */
  tankFill: {
    describe: (p) => `מכלים: ${list(Array.isArray(p.tanks) ? (p.tanks as Args[]).map((k) => k.label) : [])}`,
    steps: {
      run: (a) => `המכלים מתמלאים ${a.hours} שעות${Array.isArray(a.rates) ? ` (קצבים ${list(a.rates.map((r) => (typeof r === 'number' ? Math.round(r * 1000) / 1000 : '—')))})` : ''}`,
      mark: (a) => `במכל ${num(a.tank) + 1}, קו בגובה ${Math.round(num(a.at) * 1000) / 1000}: ${tex(a.tex)}`,
      top: (a) => `מעל מכל ${num(a.tank) + 1}: ${tex(a.tex)}`,
      inflow: (a) => `ברז מעל מכל ${num(a.tank) + 1}: ${tex(a.tex)}`,
      drain: (a) => `ניקוז במכל ${num(a.tank) + 1}: ${tex(a.tex)}`,
      reset: () => 'המכלים מתרוקנים',
    },
  },
};
export default scenes;
