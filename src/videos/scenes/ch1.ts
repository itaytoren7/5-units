/**
 * Chapter 1 scenes (sequences). The state of the 1א/1ב scenes is in src/videos/board/sceneState.ts;
 * the 1ג/1ד scenes keep theirs here (pure functions at the end of this file).
 */
import type { Role } from '../storyboard.ts';
import type { SceneStep } from '../board/model.ts';
import { list, md, mdText, type Args, type SceneDef } from './types.ts';

const scenes: Record<string, SceneDef> = {
  /** Boxes in a row, each with its place under it. */
  slots: {
    describe: (p) => `קופסאות ברצף: ${list(p.values)}`,
    steps: {
      places: (a) => `מתחת לקופסאות מופיעים המקומות 1 עד ${a.upto}`,
      symbol: (a) => `קופסה במקום ה-${md('n')}, ומתחתיה ${md(String(a.tex))}`,
      value: (a) => `ערך ${a.value}`,
    },
  },
  /** A number line with terms that land one after another, joined by jumps of size d. */
  numberLine: {
    describe: (p) => (p.symbolic ? `ציר עם ${p.terms} איברים כלליים ${md('a_1, a_2, \\ldots')}` : `ציר מספרים מ-${p.from} עד ${p.to}`),
    steps: {
      term: (a) => `מופיע ${md(`a_${a.index}`)} על הציר`,
      terms: (a) => `האיברים ${list(a.values)} נוחתים על הציר בזה אחר זה${a.labels ? ` (${(a.labels as string[]).map(md).join(', ')})` : ''}`,
      jumps: (a) => (a.count ? `${a.count} קפיצות שוות מ-${a.from} עד ${a.to}` : `קשתות קפיצה בין האיברים, כל אחת ${a.label}`),
      count: (a) => {
        if (a.n) return `סופרים ${a.n} איברים${a.ends ? ', ושני הקצוות מודגשים' : ''}`;
        // the last count on a symbolic line stands for the general term
        return Number(a.index) >= 5 ? `מונה הקפיצות: לאיבר ה-${md('n')} עושים ${md('n-1')} קפיצות` : `מונה הקפיצות: לאיבר ה-${a.index} עושים ${Number(a.index) - 1} קפיצות`;
      },
      point: (a) => `נקודה ${md(String(a.label))} על ${a.value}`,
      between: (a) => `${a.value} מסומן באדום, בין שתי קפיצות`,
      reset: () => 'ההדמיה חוזרת למצב ההתחלתי',
      stack: (a) => `${a.count} איברים נערמים על נקודה אחת (${a.value})`,
    },
  },
  /** 1..100 folded into pairs that each add up to 101 (Gauss). */
  gaussPairs: {
    describe: () => 'המספרים 1 עד 100 בשורה',
    steps: {
      row: () => 'השורה',
      fold: () => 'השורה מתקפלת: 100 מתחת ל-1, 99 מתחת ל-2',
      pairs: (a) => (Number(a.upto) >= 50 ? 'כל 50 הזוגות נצבעים, כל אחד 101' : `זוג ${a.upto} נצבע ומתחבר ל-101`),
      total: () => `${md('50')} זוגות × ${md('101')}`,
    },
  },
  /** A row of terms where some are picked out (a range, every 2nd, every 3rd), or all shifted / scaled / relabelled. */
  termRow: {
    describe: (p) => (p.values ? `שורת איברים: ${list(p.values)}` : `שורה של ${p.count} איברים ${md('a_1, a_2, \\ldots')}${p.ratio ? ' (הנדסית)' : ''}`),
    steps: {
      range: (a) => `מסמנים את האיברים ${a.from} עד ${a.to}`,
      count: (a) => `סופרים ${a.n} איברים${a.ends ? ', ושני הקצוות מודגשים' : ''}`,
      difference: (a) => `${md(`S_{${a.total}}`)} בכחול, ${md(`S_{${a.minus}}`)} מתקפל החוצה, ונשאר האמצע`,
      every: (a) => (a.k === 1 ? 'בין כל שני איברים שכנים מסומנת קפיצה' : `בוחרים כל איבר ${a.k === 2 ? 'שני' : 'שלישי'}, מהמקום ה-${a.start}; הקפיצה בין הנבחרים מסומנת`),
      shift: (a) => `מוסיפים ${a.by} לכל האיברים, ההפרש לא משתנה`,
      scale: (a) => `כופלים את כל האיברים ב-${a.by}, ההפרש מוכפל`,
      label: (a) => `כל איבר הופך ל-${md(String(a.tex).replaceAll('#', 'k'))}, והמנה ${md(String(a.ratio))}`,
      reset: () => 'ההדמיה חוזרת למצב ההתחלתי',
    },
  },
  /** Terms of a geometric sequence as bars, one q at a time, with "× q" between them. */
  termBars: {
    describe: () => 'עמודות: כל איבר עמודה, הגובה לפי הערך',
    steps: {
      bars: (a) => `עמודות ${list(a.values)} צומחות מהציר, ובין כל שתיים ${md(String(a.ratio))}${a.caption ? ` (${mdText(String(a.caption))})` : ''}`,
      signs: () => 'העמודות נצבעות לפי הסימן: חיובי ירוק, שלילי אדום',
      even: () => 'המקומות הזוגיים מודגשים, האי-זוגיים מתעמעמים',
      reset: () => 'ההדמיה מתרוקנת',
    },
  },
  /** S and q·S, the second shifted one place, subtracted: everything but two terms cancels. */
  shiftSum: {
    describe: () => `הסכום ${md('S')} ומתחתיו ${md('qS')}`,
    steps: {
      sum: () => 'שורת הסכום מופיעה איבר אחרי איבר',
      times: () => `שורת ${md('qS')} מחליקה מקום אחד ימינה (ב-LTR)`,
      cancel: () => 'האיברים המשותפים נמחקים בקו אדום',
      result: () => `נשארים ${md('a_1')} ו-${md('a_1q^n')}: ${md('qS - S = a_1q^n - a_1')}`,
    },
  },
  /** Walking to a wall 2 m away, each step half of what is left. */
  halves: {
    describe: () => 'מסלול של 2 מטר עד קיר',
    steps: {
      wall: () => 'הקיר במרחק 2 מטר',
      steps: (a) => `צעד ${a.upto}: חצי ממה שנשאר, ומתחת כמה נשאר`,
      more: () => 'עוד צעדים זעירים, עד הקיר',
      reach: () => 'המסלול שנעבר נצבע: הסכום מתקרב ל-2',
    },
  },
  /** A ball dropped from h0, bouncing back to q of the height each time. */
  bounce: {
    describe: (p) => `כדור נופל מגובה ${p.h0}, כל קפיצה ${p.q} מהקודמת`,
    steps: {
      fall: (a) => `הנפילה הראשונה${a.h ? `, ${a.h} מטר` : ''}`,
      bounces: (a) => `קפיצות עד ${a.upto}`,
      twice: () => `כל קפיצה נצבעת ומסומנת ${md('2\\cdot h')}: עולה ויורדת`,
    },
  },
};
export default scenes;

// =============================================================================================
// 1ג / 1ד scenes: definitions (for the storyboards and their tables) and pure state functions.
// =============================================================================================


const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
const nums = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is number => typeof x === 'number') : []);
const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
const roleOf = (v: unknown, fallback: Role): Role => (typeof v === 'string' ? (v as Role) : fallback);
/** `+2`, `-3` for a difference label (TeX). */
const signedTex = (n: number) => (n < 0 ? `-${Math.abs(n)}` : `+${n}`);
/** `\cdots` in a row stands for "and so on": no box or domino is drawn there. */
export const isGap = (tex: string) => tex === '\\cdots' || tex === '\\ldots';

const later: Record<string, SceneDef> = {
  /** A sequence computed from its recursion rule: each term made from the one before, step by step. */
  recurChain: {
    describe: (p) => (p.values ? `שרשרת: ${list(p.values)}, כל איבר מהקודם לפי ${md(String(p.rule ?? ''))}` : `שרשרת סמלית: ${(p.labels as string[]).map(md).join(', ')}`),
    steps: {
      next: (a) => `נבנים האיברים עד המקום ה-${a.upto}: מכל איבר חץ לבא אחריו, לפי הכלל`,
      diffs: () => 'מתחת לשורה: ההפרשים בין איברים סמוכים',
      diffRatio: (a) => `בין ההפרשים: ${md(String(a.label ?? ''))}`,
      shift: (a) => `שורה חדשה ${md(String(a.name ?? 'b_n'))}: כל איבר ${md(signedTex(num(a.by)))}`,
      ratio: (a) => `בשורה החדשה: ${md(String(a.label ?? ''))} בין כל שני איברים`,
      check: (a) => `האיברים עד המקום ה-${a.upto} נבדקים ונצבעים בירוק`,
      below: (a) => `מתחת לאיבר ${a.i}: ${md(String(a.tex))}`,
      bridge: (a) => `החץ מהאיבר ${a.i} לבא אחריו מודגש: הגשר`,
      reset: () => 'ההדמיה מתרוקנת',
    },
  },
  /** A sequence mapped term by term to a new one (log of each term, 2 to the power of each term). */
  seqMap: {
    describe: () => 'שתי שורות: סדרה, ומתחתיה הסדרה החדשה',
    steps: {
      top: (a) => `שורה עליונה: ${list(a.values)}, ובין האיברים ${md(String(a.step ?? ''))}`,
      map: (a) => `חיצים ${md(String(a.label ?? ''))} מכל איבר למטה: ${list(a.values)}, ובין האיברים ${md(String(a.step ?? ''))}`,
      reset: () => 'ההדמיה מתרוקנת',
    },
  },
  /** Interleaved sequences: the rule written for n and for n+1 overlap in one term, which cancels. */
  skipRule: {
    describe: () => `שלוש קופסאות: ${md('a_n, a_{n+1}, a_{n+2}')}`,
    steps: {
      first: () => 'סוגר מתחת לשתי הראשונות: הכלל עבור n',
      second: () => 'סוגר מעל לשתי האחרונות: הכלל עבור n+1',
      cancel: () => `האיבר האמצעי נמחק, וקשת מ-${md('a_n')} ל-${md('a_{n+2}')}`,
    },
  },
  /** Two chains of beads woven into one sequence: odd places on one string, even places on another. */
  beads: {
    describe: (p) => `${p.count ?? 6} חרוזים בזיגזג: מקומות אי-זוגיים למעלה, זוגיים למטה`,
    steps: {
      odd: (a) => `שרשרת עליונה דרך המקומות האי-זוגיים, ${md(String(a.label ?? ''))} בכל קפיצה`,
      even: (a) => `שרשרת תחתונה דרך המקומות הזוגיים, ${md(String(a.label ?? ''))} בכל קפיצה`,
      values: (a) => `ערכים בחרוזים ה${a.parity === 'odd' ? 'אי-זוגיים' : 'זוגיים'}: ${list(a.values)}`,
      pairs: (a) => `הזוגות הסמוכים עד הזוג ה-${a.upto ?? (a.sums as number[]).length} מסומנים, וסכומם מתחת (${list(a.sums)})`,
      pairGap: (a) => `בין סכומי הזוגות: ${md(String(a.label ?? ''))}`,
    },
  },
  /** A row of dominoes: the first falls, each one knocks the next, and then all of them fall. */
  dominoes: {
    describe: (p) => `שורת אבני דומינו: ${(p.labels as string[] | undefined)?.map(md).join(', ') ?? '1 עד 8'}`,
    steps: {
      fall: (a) => `אבן ${a.i} נופלת`,
      knock: (a) => `חץ מאבן ${a.i} לבאה אחריה`,
      all: () => 'כל האבנים נופלות בזו אחר זו',
      tag: (a) => `תווית ליד אבן ${a.i}: ${mdText(String(a.text))}`,
      reset: () => 'האבנים חוזרות לעמוד',
    },
  },
  /** 1 + 3 + 5 + … as L-shaped layers that build a square. */
  oddSquare: {
    describe: (p) => `ריבוע ${p.n ?? 5}×${p.n ?? 5} שנבנה משכבות בצורת ר`,
    steps: {
      layers: (a) => `שכבות 1 עד ${a.upto}: 1, 3, 5, … משבצות, והן יוצרות ריבוע`,
      block: (a) => `${a.k} השכבות הראשונות מסומנות כריבוע אחד: ${md('k^2')}`,
      last: () => `השכבה הבאה מודגשת: ${md('k + k + 1 = 2k+1')}`,
      whole: () => `הכול יחד: ריבוע ${md('(k+1)^2')}`,
    },
  },
  /** An expression as a bar, split into a part that the assumption covers and a part plainly divisible. */
  divBlocks: {
    describe: (p) => `פס: ${md(String(p.whole ?? ''))}`,
    steps: {
      piece: (a) => `מתחת לפס, חלק ${a.upto} נכנס למקומו (וחור בגודל החלק החסר)`,
      brace: (a) => `מתחת לחלק ${a.g}: מה שהוא שווה`,
      check: (a) => `כל החלקים נצבעים בירוק: ${mdText(String(a.text ?? ''))}`,
    },
  },
};
Object.assign(scenes, later);

// ---------------------------------------------------------------------------------------------
// recurChain
// ---------------------------------------------------------------------------------------------

/** Seconds between one term's arrow and the next term's arrow. */
export const CHAIN_GAP = 0.8;

export interface ChainItem {
  /** What the box shows (TeX). */
  tex: string;
  /** Its name under the box (numeric chains only). */
  name?: string;
  gap: boolean;
}
export interface ChainState {
  items: ChainItem[];
  rule: string;
  /** Items shown (1-based), each with when it appears. */
  shown: { i: number; t: number; delay: number }[];
  /** Arrows from item i to item i+1. */
  arcs: { i: number; t: number; delay: number; hi?: number }[];
  below: { i: number; tex: string; role: Role; t: number }[];
  diffs?: { labels: string[]; t: number };
  diffRatio?: { label: string; t: number };
  shift?: { values: string[]; by: number; name: string; t: number };
  ratio?: { label: string; t: number };
  checks: { i: number; t: number; delay: number }[];
}

export function chainState(props: Args, steps: readonly SceneStep[]): ChainState {
  const values = nums(props.values);
  const labels = strs(props.labels);
  const name = str(props.name) ?? 'a';
  const items: ChainItem[] = values.length
    ? values.map((v, k) => ({ tex: String(v), name: `${name}_{${k + 1}}`, gap: false }))
    : labels.map((tex) => ({ tex, gap: isGap(tex) }));
  const s: ChainState = { items, rule: str(props.rule) ?? '', shown: [], arcs: [], below: [], checks: [] };
  const isShown = (i: number) => s.shown.some((x) => x.i === i);
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'next': {
        const upto = Math.min(items.length, num(args.upto, s.shown.length + 1));
        let j = 0;
        for (let i = 1; i <= upto; i += 1) {
          if (isShown(i)) continue;
          // the arrow from the term before is drawn first, then the new term lands
          const withArc = i > 1 && isShown(i - 1) && !items[i - 1].gap && !items[i - 2].gap;
          if (withArc) s.arcs.push({ i: i - 1, t, delay: j * CHAIN_GAP });
          s.shown.push({ i, t, delay: j * CHAIN_GAP + (withArc ? 0.5 : 0) });
          j += 1;
        }
        break;
      }
      case 'diffs': {
        const shown = s.shown.map((x) => x.i).sort((a, b) => a - b);
        const out: string[] = [];
        for (let k = 1; k < shown.length; k += 1) out.push(signedTex(values[shown[k] - 1] - values[shown[k - 1] - 1]));
        s.diffs = { labels: out, t };
        break;
      }
      case 'diffRatio':
        s.diffRatio = { label: str(args.label) ?? '', t };
        break;
      case 'shift': {
        const by = num(args.by);
        s.shift = { values: values.map((v) => String(v + by)), by, name: str(args.name) ?? 'b_n', t };
        break;
      }
      case 'ratio':
        s.ratio = { label: str(args.label) ?? '', t };
        break;
      case 'check': {
        const upto = num(args.upto, items.length);
        let j = 0;
        for (let i = s.checks.length + 1; i <= upto; i += 1) s.checks.push({ i, t, delay: 0.3 * j++ });
        break;
      }
      case 'below':
        s.below = s.below.filter((b) => b.i !== num(args.i));
        s.below.push({ i: num(args.i, 1), tex: str(args.tex) ?? '', role: roleOf(args.role, 'data'), t });
        break;
      case 'bridge': {
        const i = num(args.i, 1);
        const arc = s.arcs.find((a) => a.i === i);
        if (arc) arc.hi = t;
        else s.arcs.push({ i, t, delay: 0, hi: t });
        break;
      }
      case 'reset':
        s.shown = [];
        s.arcs = [];
        s.below = [];
        s.checks = [];
        s.diffs = s.diffRatio = s.shift = s.ratio = undefined;
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// seqMap
// ---------------------------------------------------------------------------------------------

export interface SeqRow {
  values: string[];
  step?: string;
  t: number;
}
export interface SeqMapState {
  top?: SeqRow;
  map?: SeqRow & { label: string };
}

export function seqMapState(steps: readonly SceneStep[]): SeqMapState {
  let s: SeqMapState = {};
  for (const { step, args, t } of steps) {
    const row = { values: strs(args.values).length ? strs(args.values) : nums(args.values).map(String), step: str(args.step), t };
    if (step === 'top') s = { top: row };
    else if (step === 'map') s.map = { ...row, label: str(args.label) ?? '' };
    else if (step === 'reset') s = {};
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// skipRule
// ---------------------------------------------------------------------------------------------

export interface SkipRuleState {
  first?: number;
  second?: number;
  cancel?: number;
}

export function skipRuleState(steps: readonly SceneStep[]): SkipRuleState {
  const s: SkipRuleState = {};
  for (const { step, t } of steps) if (step === 'first' || step === 'second' || step === 'cancel') s[step] = t;
  return s;
}

// ---------------------------------------------------------------------------------------------
// beads
// ---------------------------------------------------------------------------------------------

export interface BeadsState {
  count: number;
  odd?: { label: string; t: number };
  even?: { label: string; t: number };
  /** Values in the beads (1-based place → value), each with when it was written. */
  values: Map<number, { value: number; t: number; delay: number }>;
  /** Neighbouring pairs (1-2, 3-4, …) lit so far, with their sums. */
  pairs: { j: number; sum: number; t: number }[];
  /** The step between the pair sums. */
  pairGap?: { label: string; t: number };
}

export function beadsState(props: Args, steps: readonly SceneStep[]): BeadsState {
  const s: BeadsState = { count: num(props.count, 6), values: new Map(), pairs: [] };
  for (const { step, args, t } of steps) {
    if (step === 'odd' || step === 'even') s[step] = { label: str(args.label) ?? '', t };
    else if (step === 'values') {
      const first = args.parity === 'even' ? 2 : 1;
      nums(args.values).forEach((value, j) => s.values.set(first + 2 * j, { value, t, delay: j * 0.35 }));
    } else if (step === 'pairs') {
      const sums = nums(args.sums);
      const upto = Math.min(sums.length, num(args.upto, sums.length));
      for (let j = s.pairs.length; j < upto; j += 1) s.pairs.push({ j, sum: sums[j], t });
    } else if (step === 'pairGap') s.pairGap = { label: str(args.label) ?? '', t };
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// dominoes
// ---------------------------------------------------------------------------------------------

/** Seconds between two dominoes of a chain reaction. */
export const DOMINO_GAP = 0.28;

export interface DominoesState {
  labels: string[];
  /** Fallen dominoes (1-based), each with when it starts to fall and its colour. */
  falls: Map<number, { t: number; delay: number; role: Role }>;
  knocks: { i: number; t: number }[];
  tags: { i: number; text: string; role: Role; place: 'base' | 'arrow'; t: number }[];
}

export function dominoesState(props: Args, steps: readonly SceneStep[]): DominoesState {
  const labels = strs(props.labels).length ? strs(props.labels) : ['1', '2', '3', '4', '5', '6', '7', '8'];
  const s: DominoesState = { labels, falls: new Map(), knocks: [], tags: [] };
  for (const { step, args, t } of steps) {
    switch (step) {
      case 'fall': {
        const i = num(args.i, 1);
        if (!isGap(labels[i - 1] ?? '')) s.falls.set(i, { t, delay: num(args.delay), role: roleOf(args.role, 'data') });
        break;
      }
      case 'knock':
        s.knocks.push({ i: num(args.i, 1), t });
        break;
      case 'all': {
        let j = 0;
        labels.forEach((tex, k) => {
          if (isGap(tex) || s.falls.has(k + 1)) return;
          s.falls.set(k + 1, { t, delay: j++ * DOMINO_GAP, role: roleOf(args.role, 'data') });
        });
        break;
      }
      case 'tag':
        s.tags.push({ i: num(args.i, 1), text: str(args.text) ?? '', role: roleOf(args.role, 'accent'), place: args.place === 'arrow' ? 'arrow' : 'base', t });
        break;
      case 'reset':
        s.falls = new Map();
        s.knocks = [];
        s.tags = [];
        break;
    }
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// oddSquare
// ---------------------------------------------------------------------------------------------

export interface OddSquareState {
  n: number;
  /** Layers shown (1-based: layer m has 2m − 1 cells), each with when it appears. */
  layers: { m: number; t: number; delay: number }[];
  block?: { k: number; t: number };
  last?: number;
  whole?: number;
}

/** The cells of layer m (1-based) as [column, row] from the bottom-left corner: the top row, then the right column. */
export function layerCells(m: number): [number, number][] {
  const cells: [number, number][] = [];
  for (let c = 0; c < m; c += 1) cells.push([c, m - 1]);
  for (let r = m - 2; r >= 0; r -= 1) cells.push([m - 1, r]);
  return cells;
}

export function oddSquareState(props: Args, steps: readonly SceneStep[]): OddSquareState {
  const s: OddSquareState = { n: num(props.n, 5), layers: [] };
  for (const { step, args, t } of steps) {
    if (step === 'layers') {
      const upto = Math.min(s.n, num(args.upto, s.layers.length + 1));
      let j = 0;
      for (let m = s.layers.length + 1; m <= upto; m += 1) s.layers.push({ m, t, delay: j++ * 0.6 });
    } else if (step === 'block') s.block = { k: num(args.k, s.n - 1), t };
    else if (step === 'last') s.last = t;
    else if (step === 'whole') s.whole = t;
  }
  return s;
}

// ---------------------------------------------------------------------------------------------
// divBlocks
// ---------------------------------------------------------------------------------------------

export interface DivGroup {
  /** The label in each piece of the group. */
  tex: string;
  /** How many equal pieces, and the width of each (scene units). */
  count: number;
  w: number;
  /** A label under the group, shown with it (TeX); groups of several pieces need one, as their pieces are too narrow to label. */
  label?: string;
  /** What the group equals, shown under it at a `brace` step (TeX). */
  brace?: string;
}
export interface DivBlocksState {
  whole: string;
  groups: DivGroup[];
  /** Groups shown so far, each with its time. */
  shown: { g: number; t: number }[];
  /** Groups whose label underneath is shown, each with its time. */
  braces: { g: number; t: number }[];
  check?: { text: string; t: number };
}

export function divBlocksState(props: Args, steps: readonly SceneStep[]): DivBlocksState {
  const groups: DivGroup[] = (Array.isArray(props.groups) ? props.groups : []).map((g: Record<string, unknown>) => ({
    tex: str(g.tex) ?? '',
    count: Math.max(1, num(g.count, 1)),
    w: num(g.w, 100),
    label: str(g.label),
    brace: str(g.brace),
  }));
  const s: DivBlocksState = { whole: str(props.whole) ?? '', groups, shown: [], braces: [] };
  for (const { step, args, t } of steps) {
    if (step === 'piece') {
      const upto = Math.min(groups.length, num(args.upto, s.shown.length + 1));
      for (let g = s.shown.length + 1; g <= upto; g += 1) s.shown.push({ g, t });
    } else if (step === 'brace') s.braces.push({ g: num(args.g, 1), t });
    else if (step === 'check') s.check = { text: str(args.text) ?? '', t };
  }
  return s;
}
