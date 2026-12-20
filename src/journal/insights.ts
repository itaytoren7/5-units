import { questionnaireByCode } from '../lib/questionnaires';
import { bedtimeFromValue, bedtimeValue, dayPart, formatHours, roundHalf, sleepMinutes } from './time';
import type { JournalEntry } from './types';

/* Every function here is pure: entries in, data out. The components only display. */

export const MIN_GROUP = 3;
export const MIN_QUESTIONS = 5;
export const SLEEP_HOURS = 7;
/** A "firmer" insight needs at least this many practices in each group. */
export const FIRM_GROUP = 5;

export type Group = 'a' | 'b';

/* ------------------------------------------------------------------ */
/* Metrics                                                              */
/* ------------------------------------------------------------------ */

export type Complete = JournalEntry & { after: NonNullable<JournalEntry['after']> };

/** Success rate, and calculation + focus mistakes per 10 questions (knowledge and time mistakes are not compared). */
export function metricsOf(entry: Complete): { pct: number; slips10: number } {
  const { correct, total, mistakes } = entry.after;
  return { pct: (100 * correct) / total, slips10: (10 * (mistakes.calculation + mistakes.focus)) / total };
}

/** Complete entries with at least MIN_QUESTIONS questions; shorter ones are counted and mentioned. */
export function eligibleEntries(entries: JournalEntry[]): { used: Complete[]; tooShort: number } {
  const complete = entries.filter((entry): entry is Complete => Boolean(entry.after));
  const used = complete.filter((entry) => entry.after.total >= MIN_QUESTIONS);
  return { used, tooShort: complete.length - used.length };
}

export function sleepHoursOf(entry: JournalEntry): number {
  return sleepMinutes(entry.before.fellAsleep, entry.before.wokeUp) / 60;
}

function mean(values: number[]): number {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}

export function median(values: number[]): number {
  if (!values.length) return 0;
  const sorted = [...values].sort((x, y) => x - y);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

const round1 = (value: number) => Math.round(value * 10) / 10;

/** Group averages, rounded the way they are shown (whole percent, one decimal for mistakes). */
export function groupMetrics(group: Complete[]): { pct: number; slips: number } {
  const metrics = group.map(metricsOf);
  return { pct: Math.round(mean(metrics.map((m) => m.pct))), slips: round1(mean(metrics.map((m) => m.slips10))) };
}

/* ------------------------------------------------------------------ */
/* Factors: a fixed, closed list. Every factor is always shown.         */
/* ------------------------------------------------------------------ */

export interface FactorContext {
  /** Sleep hours threshold (7, or the median when one group would be smaller than 3). */
  sleepThreshold: number;
  /** Bedtime median on the night axis (00:30 = 24.5), rounded to half an hour. */
  bedtimeThreshold: number;
}

export interface Factor {
  id: string;
  /** "עדיין אין מספיק נתונים על {title}" */
  title: string;
  /** Short names, for "no difference between {a} and {b}" and the coverage table. */
  name: (ctx: FactorContext) => [string, string];
  /** Phrases that open a sentence: "אחרי 7 שעות שינה ומעלה אחוז ההצלחה…". */
  describe: (ctx: FactorContext) => [string, string];
  extra?: boolean;
  split: (entry: Complete, ctx: FactorContext) => Group | null;
}

const highLow = (value: number): Group => (value >= 4 ? 'a' : 'b');
const ateWithinHour = (ago: string) => ago === 'lt30' || ago === '30to60';

export const factors: Factor[] = [
  {
    id: 'sleep-hours',
    title: 'שעות השינה',
    name: (ctx) => [`${formatHours(ctx.sleepThreshold)} שעות שינה ומעלה`, `פחות מ-${formatHours(ctx.sleepThreshold)} שעות שינה`],
    describe: (ctx) => [`אחרי ${formatHours(ctx.sleepThreshold)} שעות שינה ומעלה`, 'בלילות קצרים יותר'],
    split: (entry, ctx) => (sleepHoursOf(entry) >= ctx.sleepThreshold ? 'a' : 'b'),
  },
  {
    id: 'bedtime',
    title: 'שעת ההירדמות',
    name: (ctx) => [`הירדמות לפני ${bedtimeFromValue(ctx.bedtimeThreshold)}`, `הירדמות ב-${bedtimeFromValue(ctx.bedtimeThreshold)} ואחרי`],
    describe: (ctx) => [`כשנרדמת לפני ${bedtimeFromValue(ctx.bedtimeThreshold)}`, `כשנרדמת ב-${bedtimeFromValue(ctx.bedtimeThreshold)} או אחרי`],
    split: (entry, ctx) => (bedtimeValue(entry.before.fellAsleep) < ctx.bedtimeThreshold ? 'a' : 'b'),
  },
  {
    id: 'sleep-place',
    title: 'מקום השינה',
    name: () => ['לילה בבית', 'לילה אצל מיה'],
    describe: () => ['אחרי לילה בבית', 'אחרי לילה אצל מיה'],
    split: (entry) => (entry.before.sleptAt === 'home' ? 'a' : 'b'),
  },
  {
    id: 'day-part',
    title: 'בוקר מול צהריים',
    name: () => ['תרגולי בוקר', 'תרגולי צהריים'],
    describe: () => ['בתרגולי בוקר', 'בתרגולי צהריים'],
    split: (entry) => {
      const part = dayPart(entry.before.startTime);
      return part === 'morning' ? 'a' : part === 'noon' ? 'b' : null;
    },
  },
  {
    id: 'food-before',
    title: 'אוכל לפני התרגול',
    name: () => ['אכלתי לפני', 'לא אכלתי לפני'],
    describe: () => ['כשאכלת לפני', 'כשלא אכלת לפני'],
    split: (entry) => (entry.before.food ? 'a' : 'b'),
  },
  {
    id: 'food-timing',
    title: 'הזמן מאז האוכל',
    name: () => ['אכלתי עד שעה לפני', 'אכלתי יותר משעה לפני'],
    describe: () => ['כשאכלת עד שעה לפני', 'כשאכלת יותר משעה לפני'],
    split: (entry) => (entry.before.food ? (ateWithinHour(entry.before.food.ago) ? 'a' : 'b') : null),
  },
  {
    id: 'food-kind',
    title: 'סוג האוכל',
    name: () => ['ארוחה כבדה', 'בלי ארוחה כבדה'],
    describe: () => ['אחרי ארוחה כבדה', 'כשאכלת בלי ארוחה כבדה'],
    split: (entry) => (entry.before.food ? (entry.before.food.categories.includes('heavy-meal') ? 'a' : 'b') : null),
  },
  {
    id: 'caffeine',
    title: 'קפאין',
    name: () => ['עם קפאין', 'בלי קפאין'],
    describe: () => ['עם קפאין', 'בלי קפאין'],
    split: (entry) => (entry.before.food?.categories.includes('caffeine') || entry.after.foodDuring?.categories.includes('caffeine') ? 'a' : 'b'),
  },
  {
    id: 'exercise',
    title: 'פעילות גופנית לפני',
    name: () => ['פעילות גופנית לפני', 'בלי פעילות גופנית'],
    describe: () => ['אחרי פעילות גופנית', 'בלי פעילות גופנית לפני'],
    split: (entry) => (entry.before.exercise ? 'a' : 'b'),
  },
  {
    id: 'food-during',
    title: 'אוכל בזמן התרגול',
    name: () => ['אוכל בזמן התרגול', 'בלי אוכל בזמן התרגול'],
    describe: () => ['כשאכלת בזמן התרגול', 'כשלא אכלת בזמן התרגול'],
    split: (entry) => (entry.after.foodDuring ? 'a' : 'b'),
  },
  {
    // Added at the user's request. Entries without the field (older ones) are left out.
    id: 'headphones',
    title: 'אוזניות בזמן התרגול',
    name: () => ['עם אוזניות', 'בלי אוזניות'],
    describe: () => ['עם אוזניות', 'בלי אוזניות'],
    split: (entry) => (entry.after.headphones ? (entry.after.headphones.used ? 'a' : 'b') : null),
  },
  {
    id: 'sleep-quality',
    title: 'איכות השינה',
    extra: true,
    name: () => ['שינה טובה (4–5)', 'שינה פחות טובה (1–3)'],
    describe: () => ['אחרי שינה טובה (4–5)', 'אחרי שינה פחות טובה (1–3)'],
    split: (entry) => highLow(entry.before.sleepQuality),
  },
  {
    id: 'stress',
    title: 'רמת הלחץ',
    extra: true,
    name: () => ['לחץ גבוה (4–5)', 'לחץ נמוך יותר (1–3)'],
    describe: () => ['כשהלחץ היה גבוה (4–5)', 'כשהלחץ היה נמוך יותר (1–3)'],
    split: (entry) => highLow(entry.before.stress),
  },
  {
    id: 'energy',
    title: 'רמת האנרגיה',
    extra: true,
    name: () => ['אנרגיה גבוהה (4–5)', 'אנרגיה נמוכה יותר (1–3)'],
    describe: () => ['כשהאנרגיה הייתה גבוהה (4–5)', 'כשהאנרגיה הייתה נמוכה יותר (1–3)'],
    split: (entry) => highLow(entry.before.energy),
  },
];

export function factorById(id: string): Factor {
  const factor = factors.find((item) => item.id === id);
  if (!factor) throw new Error(`unknown factor ${id}`);
  return factor;
}

/** The thresholds, from the entries used. */
export function contextOf(used: Complete[]): FactorContext {
  const hours = used.map(sleepHoursOf);
  const above = hours.filter((value) => value >= SLEEP_HOURS).length;
  const sleepThreshold = used.length && (above < MIN_GROUP || used.length - above < MIN_GROUP) ? roundHalf(median(hours)) : SLEEP_HOURS;
  const bedtimeThreshold = used.length ? roundHalf(median(used.map((entry) => bedtimeValue(entry.before.fellAsleep)))) : 24;
  return { sleepThreshold, bedtimeThreshold };
}

function splitAll(entries: Complete[], factor: Factor, ctx: FactorContext): { a: Complete[]; b: Complete[] } {
  const a: Complete[] = [];
  const b: Complete[] = [];
  for (const entry of entries) {
    const side = factor.split(entry, ctx);
    if (side === 'a') a.push(entry);
    else if (side === 'b') b.push(entry);
  }
  return { a, b };
}

/* ------------------------------------------------------------------ */
/* Scope: compare like with like                                        */
/* ------------------------------------------------------------------ */

export type Scope =
  | { scope: 'daypart' | 'topic' | 'conditions' | 'mixed'; label: string; a: Complete[]; b: Complete[]; composition?: string }
  | { scope: 'none'; nA: number; nB: number };

const enough = (a: unknown[], b: unknown[]) => a.length >= MIN_GROUP && b.length >= MIN_GROUP;

function topicKey(entry: Complete): string | null {
  return entry.after.topic.questionnaire === 'mixed' ? null : `${entry.after.topic.questionnaire}|${entry.after.topic.topicId}`;
}

function topicTitle(key: string): string {
  const [code, topicId] = key.split('|');
  return questionnaireByCode(code)?.topics.find((topic) => topic.id === topicId)?.title ?? topicId;
}

const dayPartScopeLabel = { morning: 'רק בתרגולי בוקר', noon: 'רק בתרגולי צהריים' } as const;

/**
 * The narrowest comparison with at least 3 practices in each group: the same part of the day (recipe only),
 * the same topic, the same exam conditions, and only then everything mixed.
 */
export function pickScope(entries: Complete[], factor: Factor, dayPartFilter?: 'morning' | 'noon', ctx: FactorContext = contextOf(entries)): Scope {
  if (dayPartFilter) {
    const within = splitAll(entries.filter((entry) => dayPart(entry.before.startTime) === dayPartFilter), factor, ctx);
    if (enough(within.a, within.b)) return { scope: 'daypart', label: dayPartScopeLabel[dayPartFilter], ...within };
  }
  const all = splitAll(entries, factor, ctx);

  const topicCounts = new Map<string, number>();
  for (const entry of [...all.a, ...all.b]) {
    const key = topicKey(entry);
    if (key) topicCounts.set(key, (topicCounts.get(key) ?? 0) + 1);
  }
  const topTopic = [...topicCounts.entries()].sort((x, y) => y[1] - x[1])[0]?.[0];
  if (topTopic) {
    const a = all.a.filter((entry) => topicKey(entry) === topTopic);
    const b = all.b.filter((entry) => topicKey(entry) === topTopic);
    if (enough(a, b)) return { scope: 'topic', label: `ההשוואה רק בתרגולי ${topicTitle(topTopic)}.`, a, b };
  }

  const examCount = [...all.a, ...all.b].filter((entry) => entry.after.examConditions).length;
  const total = all.a.length + all.b.length;
  const exam = examCount >= total - examCount;
  {
    const a = all.a.filter((entry) => entry.after.examConditions === exam);
    const b = all.b.filter((entry) => entry.after.examConditions === exam);
    if (enough(a, b)) return { scope: 'conditions', label: exam ? 'ההשוואה רק בתרגולים בתנאי מבחן.' : 'ההשוואה רק בתרגולים שלא בתנאי מבחן.', a, b };
  }

  if (enough(all.a, all.b)) {
    const inExam = (group: Complete[]) => group.filter((entry) => entry.after.examConditions).length;
    return {
      scope: 'mixed',
      label: 'השוואה מעורבבת: נושאים ותנאים שונים.',
      composition: `בתנאי מבחן: ${inExam(all.a)} מתוך ${all.a.length} בקבוצה הראשונה, ${inExam(all.b)} מתוך ${all.b.length} בשנייה.`,
      ...all,
    };
  }
  return { scope: 'none', nA: all.a.length, nB: all.b.length };
}

/* ------------------------------------------------------------------ */
/* Verdict and confidence                                               */
/* ------------------------------------------------------------------ */

export interface Verdict {
  /** a / b = advantage to that group; flat = no difference; conflict = the two measures disagree. */
  kind: Group | 'flat' | 'conflict';
  pctA: number;
  pctB: number;
  slipsA: number;
  slipsB: number;
}

export function verdictOf(a: Complete[], b: Complete[]): Verdict {
  const A = groupMetrics(a);
  const B = groupMetrics(b);
  const dPct = A.pct - B.pct;
  const dSlips = round1(A.slips - B.slips);
  const pctVote: Group | null = Math.abs(dPct) >= 5 ? (dPct > 0 ? 'a' : 'b') : null;
  const slipsVote: Group | null = Math.abs(dSlips) >= 0.5 ? (dSlips < 0 ? 'a' : 'b') : null;
  let kind: Verdict['kind'];
  if (!pctVote && !slipsVote) kind = 'flat';
  else if (pctVote && slipsVote && pctVote !== slipsVote) kind = 'conflict';
  else kind = (pctVote ?? slipsVote)!;
  return { kind, pctA: A.pct, pctB: B.pct, slipsA: A.slips, slipsB: B.slips };
}

export type Confidence = 'preliminary' | 'firmer';

/** "Firmer" only with 5+ in each group, a real advantage that survives dropping any single practice, and a fair scope. */
export function confidenceOf(a: Complete[], b: Complete[], scope: Scope['scope']): Confidence {
  if (a.length < FIRM_GROUP || b.length < FIRM_GROUP) return 'preliminary';
  const verdict = verdictOf(a, b);
  if (verdict.kind !== 'a' && verdict.kind !== 'b') return 'preliminary';
  if (Math.abs(verdict.pctA - verdict.pctB) < 8 && Math.abs(verdict.slipsA - verdict.slipsB) < 1) return 'preliminary';
  for (let i = 0; i < a.length; i += 1) if (verdictOf([...a.slice(0, i), ...a.slice(i + 1)], b).kind !== verdict.kind) return 'preliminary';
  for (let i = 0; i < b.length; i += 1) if (verdictOf(a, [...b.slice(0, i), ...b.slice(i + 1)]).kind !== verdict.kind) return 'preliminary';
  if (scope === 'mixed') {
    const rate = (group: Complete[]) => group.filter((entry) => entry.after.examConditions).length / group.length;
    if (Math.abs(rate(a) - rate(b)) >= 0.34) return 'preliminary';
  }
  return 'firmer';
}

/* ------------------------------------------------------------------ */
/* Insights                                                             */
/* ------------------------------------------------------------------ */

export interface Insight {
  factor: Factor;
  ctx: FactorContext;
  scope: Scope;
  verdict?: Verdict;
  confidence?: Confidence;
  /** Evening practices, left out of the morning-vs-noon comparison. */
  evening?: number;
  /** Asked for one part of the day, but there were not enough: based on every practice. */
  dayPartFallback?: 'morning' | 'noon';
}

export function buildInsight(entries: JournalEntry[], factor: Factor, opts: { dayPart?: 'morning' | 'noon' } = {}): Insight {
  const { used } = eligibleEntries(entries);
  const ctx = contextOf(used);
  const scope = pickScope(used, factor, opts.dayPart, ctx);
  const insight: Insight = { factor, ctx, scope };
  if (factor.id === 'day-part') insight.evening = used.filter((entry) => dayPart(entry.before.startTime) === 'evening').length;
  if (opts.dayPart && scope.scope !== 'daypart') insight.dayPartFallback = opts.dayPart;
  if (scope.scope !== 'none') {
    insight.verdict = verdictOf(scope.a, scope.b);
    insight.confidence = confidenceOf(scope.a, scope.b, scope.scope);
  }
  return insight;
}

export function buildInsights(entries: JournalEntry[]): Insight[] {
  return factors.map((factor) => buildInsight(entries, factor));
}

/* ------------------------------------------------------------------ */
/* Sentences                                                            */
/* ------------------------------------------------------------------ */

export function formatOne(value: number): string {
  const rounded = round1(value);
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

/** Hebrew "ל" before a word; with a hyphen before a digit. */
function withLamed(text: string): string {
  return /^\d/.test(text) ? `ל-${text}` : `ל${text}`;
}

export function sentenceOf(insight: Insight): { main: string; second?: string; scopeNote?: string } {
  const { factor, ctx, scope, verdict } = insight;
  const [nameA, nameB] = factor.name(ctx);
  const [describeA, describeB] = factor.describe(ctx);
  const notes: string[] = [];
  if (insight.evening) notes.push(`${insight.evening === 1 ? 'תרגול ערב אחד לא נכלל' : `${insight.evening} תרגולי ערב לא נכללו`} בהשוואה.`);
  if (scope.scope === 'none') {
    return {
      main: `עדיין אין מספיק נתונים על ${factor.title}: ${scope.nA} תרגולים ${describeA}, ${scope.nB} ${describeB}. צריך לפחות ${MIN_GROUP} בכל קבוצה.`,
      scopeNote: notes.join(' ') || undefined,
    };
  }
  if (insight.dayPartFallback) notes.unshift(`מבוסס על כל התרגולים, לא רק על תרגולי ${insight.dayPartFallback === 'morning' ? 'בוקר' : 'צהריים'}.`);
  const scopeNote = [scope.label, scope.composition, ...notes].filter(Boolean).join(' ');
  const nA = scope.a.length;
  const nB = scope.b.length;
  const v = verdict!;
  if (v.kind === 'flat') {
    return { main: `כמעט אין הבדל בין ${nameA} ${withLamed(nameB)}: ${v.pctA} מול ${v.pctB} (${nA} מול ${nB} תרגולים).`, second: `טעויות חישוב וריכוז: ${formatOne(v.slipsA)} מול ${formatOne(v.slipsB)} לכל 10 שאלות.`, scopeNote };
  }
  if (v.kind === 'conflict') {
    const high = v.pctA > v.pctB;
    const d = high ? describeA : describeB;
    const [p1, p2] = high ? [v.pctA, v.pctB] : [v.pctB, v.pctA];
    const [s1, s2] = high ? [v.slipsA, v.slipsB] : [v.slipsB, v.slipsA];
    const [n1, n2] = high ? [nA, nB] : [nB, nA];
    return { main: `התמונה לא חד-משמעית: ${d} אחוז ההצלחה גבוה יותר (${p1} מול ${p2}), אבל יש יותר טעויות חישוב וריכוז (${formatOne(s1)} מול ${formatOne(s2)} לכל 10 שאלות). (${n1} מול ${n2} תרגולים).`, scopeNote };
  }
  const win = v.kind === 'a';
  const [dW, dL] = win ? [describeA, describeB] : [describeB, describeA];
  const [pW, pL, sW, sL, nW, nL] = win ? [v.pctA, v.pctB, v.slipsA, v.slipsB, nA, nB] : [v.pctB, v.pctA, v.slipsB, v.slipsA, nB, nA];
  return {
    main: `${dW} אחוז ההצלחה הממוצע שלך ${pW}, לעומת ${pL} ${dL} (${nW} מול ${nL} תרגולים).`,
    second: `טעויות חישוב וריכוז: ${formatOne(sW)} לעומת ${formatOne(sL)} לכל 10 שאלות.`,
    scopeNote,
  };
}

/* ------------------------------------------------------------------ */
/* Coverage: what to practise next so the questions get answered       */
/* ------------------------------------------------------------------ */

export interface CoverageRow {
  factorId: string;
  title: string;
  nameA: string;
  nameB: string;
  nA: number;
  nB: number;
  missingA: number;
  missingB: number;
}

export function coverageOf(entries: JournalEntry[]): CoverageRow[] {
  const { used } = eligibleEntries(entries);
  const ctx = contextOf(used);
  return factors.map((factor) => {
    const { a, b } = splitAll(used, factor, ctx);
    const [nameA, nameB] = factor.name(ctx);
    return { factorId: factor.id, title: factor.title, nameA, nameB, nA: a.length, nB: b.length, missingA: Math.max(0, MIN_GROUP - a.length), missingB: Math.max(0, MIN_GROUP - b.length) };
  });
}
