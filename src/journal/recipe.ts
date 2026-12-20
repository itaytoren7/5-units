import { weekdayName, weekdayOf, addDays } from '../lib/dates';
import { EXAM_DAYS } from './exams';
import { buildInsight, confidenceOf, eligibleEntries, factorById, sentenceOf, sleepHoursOf, verdictOf, type Complete, type Confidence, type Insight } from './insights';
import { exerciseLabels, foodLabels } from './labels';
import { dayPart, formatHours, roundHalf, shiftTime } from './time';
import type { DayPart, ExamCode, FoodCategory, JournalEntry, JournalPrefs } from './types';

/* The recipe for the two exam days. Pure: every recommendation comes from one insight, and never from a guess. */

export type RecommendationState = 'advice' | 'no-difference' | 'unclear' | 'no-data' | 'set-wake';

export interface Recommendation {
  id: string;
  title: string;
  /** The recommendation in one sentence (or "not enough data yet"). */
  text: string;
  /** "The data behind this": the insight sentence with the practice counts. */
  evidence?: string;
  confidence?: Confidence;
  /** What is missing, when there is not enough data. */
  missing?: string;
  state: RecommendationState;
  /** The day's own part of the day did not have enough practices: based on all of them. */
  basedOnAll?: boolean;
}

export interface DayRecipe {
  code: ExamCode;
  date: string;
  start: string;
  end: string;
  dayPart: Extract<DayPart, 'morning' | 'noon'>;
  wake: string | null;
  bedtime: Recommendation;
  /** The bedtime insight (factor 2), as extra information. */
  bedtimeInfo?: string;
  note?: string;
  food: Recommendation[];
  /** What was eaten before the 3 best practices of this part of the day (a description, not advice). */
  bestMeals?: string[];
}

export interface Recipe {
  shared: Recommendation[];
  days: DayRecipe[];
  kit: { fromData: Recommendation[]; fixed: string[] };
  /** Headphones are not allowed in the exam: shown only as information, never as advice. */
  headphones: { text: string; confidence?: Confidence } | null;
  count: number;
  lastDate: string | null;
}

export const FIXED_KIT = ['תעודת זהות', 'מחשבון', 'דף נוסחאות', 'מים'] as const;

export const NO_DATA = 'עדיין אין מספיק נתונים';

function evidenceOf(insight: Insight): string {
  const sentence = sentenceOf(insight);
  return [sentence.main, sentence.second, sentence.scopeNote].filter(Boolean).join(' ');
}

function missingOf(insight: Insight): string {
  if (insight.scope.scope !== 'none') return '';
  const [describeA, describeB] = insight.factor.describe(insight.ctx);
  return `יש ${insight.scope.nA} תרגולים ${describeA} ו-${insight.scope.nB} ${describeB}. צריך לפחות 3 בכל קבוצה.`;
}

/** The common rule: advantage → the winning side; no difference / not clear-cut → no side; no insight → not enough data. */
export function recommend(id: string, title: string, insight: Insight, texts: { a: string; b: string; flat?: string }): Recommendation {
  const basedOnAll = Boolean(insight.dayPartFallback);
  if (insight.scope.scope === 'none' || !insight.verdict) return { id, title, text: NO_DATA, missing: missingOf(insight), state: 'no-data', basedOnAll };
  const evidence = evidenceOf(insight);
  const { kind } = insight.verdict;
  if (kind === 'flat') return { id, title, text: texts.flat ?? 'לא נמצא הבדל.', evidence, confidence: insight.confidence, state: 'no-difference', basedOnAll };
  if (kind === 'conflict') return { id, title, text: 'הנתונים לא חד-משמעיים.', evidence, confidence: insight.confidence, state: 'unclear', basedOnAll };
  return { id, title, text: kind === 'a' ? texts.a : texts.b, evidence, confidence: insight.confidence, state: 'advice', basedOnAll };
}

/** The number of sleep hours that worked best; null when the data does not say. */
export function bestSleepHours(entries: JournalEntry[]): number | null {
  const insight = buildInsight(entries, factorById('sleep-hours'));
  if (insight.scope.scope === 'none' || !insight.verdict) return null;
  const { kind } = insight.verdict;
  if (kind === 'a') return insight.ctx.sleepThreshold;
  if (kind === 'b') return roundHalf(average(insight.scope.b.map(sleepHoursOf)));
  if (kind === 'flat') return roundHalf(average(eligibleEntries(entries).used.map(sleepHoursOf)));
  return null;
}

function average(values: number[]): number {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}

/** "09:00" → "9:00". */
export function clock(time: string): string {
  return time.replace(/^0(\d)/, '$1');
}

function mostCommon<T extends string>(values: T[]): { value: T; count: number } | null {
  const counts = new Map<T, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  const best = [...counts.entries()].sort((x, y) => y[1] - x[1])[0];
  return best ? { value: best[0], count: best[1] } : null;
}

function sharedRecommendations(entries: JournalEntry[], used: Complete[]): Recommendation[] {
  const sleep = buildInsight(entries, factorById('sleep-hours'));
  const T = formatHours(sleep.ctx.sleepThreshold);
  const avg = formatHours(roundHalf(average(used.map(sleepHoursOf))));
  const exercise = buildInsight(entries, factorById('exercise'));
  const kinds = used.flatMap((entry) => (entry.before.exercise ? [entry.before.exercise.kind] : []));
  const common = mostCommon(kinds);
  const kindNote = common && common.count >= 3 ? ` הסוג הנפוץ אצלך: ${exerciseLabels[common.value]}.` : '';
  return [
    recommend('sleep-hours', 'כמה שעות לישון', sleep, { a: `לישון לפחות ${T} שעות.`, b: `גם פחות מ-${T} שעות לא פגע בך.`, flat: `לא נמצא הבדל. הממוצע שלך ${avg} שעות.` }),
    recommend('sleep-place', 'איפה לישון', buildInsight(entries, factorById('sleep-place')), { a: 'לישון בבית.', b: 'לישון אצל מיה.' }),
    recommend('exercise', 'להתאמן לפני?', exercise, { a: `פעילות גופנית קלה לפני.${kindNote}`, b: 'בלי פעילות גופנית לפני.' }),
  ];
}

const nightNames = (date: string) => `בלילה שבין ${weekdayName(weekdayOf(addDays(date, -1)))} ל${weekdayName(weekdayOf(date))}`;

function dayRecipe(entries: JournalEntry[], used: Complete[], prefs: JournalPrefs, best: number | null): DayRecipe[] {
  const sleep = buildInsight(entries, factorById('sleep-hours'));
  const bedtimeInsight = buildInsight(entries, factorById('bedtime'));
  return EXAM_DAYS.map((day) => {
    const wake = prefs.examWake?.[day.code] ?? null;
    let bedtime: Recommendation;
    if (!wake) bedtime = { id: 'bedtime', title: 'מתי להירדם', text: 'הגדר שעת יקיצה', state: 'set-wake' };
    else if (best === null) {
      const base = recommend('bedtime', 'מתי להירדם', sleep, { a: '', b: '' });
      bedtime = { id: 'bedtime', title: 'מתי להירדם', text: NO_DATA, missing: base.state === 'no-data' ? `על שעות השינה: ${base.missing}` : 'שעות השינה לא נותנות תמונה חד-משמעית.', state: 'no-data' };
    } else {
      bedtime = {
        id: 'bedtime',
        title: 'מתי להירדם',
        text: `להירדם עד ${clock(shiftTime(wake, -Math.round(best * 60)))} ${nightNames(day.date)}.`,
        evidence: `חישוב משעת היקיצה שהגדרת (${clock(wake)}) ומ-${formatHours(best)} שעות השינה שעבדו לך. ${evidenceOf(sleep)}`,
        confidence: sleep.confidence,
        state: 'advice',
      };
    }
    const opts = { dayPart: day.dayPart };
    const hourBefore = clock(shiftTime(day.start, -60));
    const food = [
      recommend('food-before', 'לאכול לפני?', buildInsight(entries, factorById('food-before'), opts), { a: 'לאכול לפני הבחינה.', b: 'לא חייבים לאכול לפני.' }),
      recommend('food-timing', 'מתי לאכול', buildInsight(entries, factorById('food-timing'), opts), { a: `לאכול בין ${hourBefore} ל-${clock(day.start)}.`, b: `לסיים לאכול עד ${hourBefore}.` }),
      recommend('food-kind', 'מה לאכול', buildInsight(entries, factorById('food-kind'), opts), { a: 'ארוחה כבדה לא פגעה בך.', b: 'ארוחה קלה ולא כבדה.' }),
      recommend('caffeine', 'קפה', buildInsight(entries, factorById('caffeine'), opts), { a: 'עם קפה.', b: 'בלי קפה.' }),
    ];
    const samePart = used
      .filter((entry) => dayPart(entry.before.startTime) === day.dayPart && entry.before.food?.what)
      .sort((x, y) => y.after.correct / y.after.total - x.after.correct / x.after.total)
      .slice(0, 3);
    const recipe: DayRecipe = { code: day.code, date: day.date, start: day.start, end: day.end, dayPart: day.dayPart, wake, bedtime, food };
    if (bedtimeInsight.scope.scope !== 'none') recipe.bedtimeInfo = sentenceOf(bedtimeInsight).main;
    if (day.code === '35581') recipe.note = 'הלילה הזה בא אחרי יום הבחינה של 572.';
    if (samePart.length >= 3) recipe.bestMeals = samePart.map((entry) => entry.before.food!.what!);
    return recipe;
  });
}

function kitFromData(entries: JournalEntry[], used: Complete[]): Recommendation[] {
  const during = buildInsight(entries, factorById('food-during'));
  const categories = (during.scope.scope !== 'none' ? during.scope.a : []).flatMap((entry) => entry.after.foodDuring?.categories ?? []) as FoodCategory[];
  const common = mostCommon(categories);
  const food = recommend('food-during', 'אוכל בזמן הבחינה', during, { a: `לקחת משהו לאכול${common ? ` (${foodLabels[common.value]})` : ''}.`, b: 'אין צורך באוכל בזמן הבחינה.' });

  const withWater = used.filter((entry) => entry.more?.waterCups !== undefined);
  const a = withWater.filter((entry) => entry.more!.waterCups! <= 2);
  const b = withWater.filter((entry) => entry.more!.waterCups! > 2);
  let water: Recommendation;
  if (withWater.length < 6 || a.length < 3 || b.length < 3) {
    water = { id: 'water', title: 'שתייה', text: NO_DATA, missing: `שתיית מים מולאה ב-${withWater.length} תרגולים (צריך לפחות 6): ${a.length} עם עד 2 כוסות, ${b.length} עם יותר. צריך לפחות 3 בכל קבוצה.`, state: 'no-data' };
  } else {
    const verdict = verdictOf(a, b);
    const evidence = `עד 2 כוסות: אחוז הצלחה ${verdict.pctA}, יותר מ-2 כוסות: ${verdict.pctB} (${a.length} מול ${b.length} תרגולים).`;
    const confidence = confidenceOf(a, b, 'mixed');
    if (verdict.kind === 'flat') water = { id: 'water', title: 'שתייה', text: 'לא נמצא הבדל.', evidence, confidence, state: 'no-difference' };
    else if (verdict.kind === 'conflict') water = { id: 'water', title: 'שתייה', text: 'הנתונים לא חד-משמעיים.', evidence, confidence, state: 'unclear' };
    else water = { id: 'water', title: 'שתייה', text: verdict.kind === 'a' ? 'עד 2 כוסות מים בזמן הבחינה הספיקו לך.' : 'לשתות יותר מ-2 כוסות מים בזמן הבחינה.', evidence, confidence, state: 'advice' };
  }
  return [food, water];
}

export function buildRecipe(entries: JournalEntry[], prefs: JournalPrefs): Recipe {
  const { used } = eligibleEntries(entries);
  const best = bestSleepHours(entries);
  const headphonesInsight = buildInsight(entries, factorById('headphones'));
  const dates = entries.map((entry) => entry.before.date).sort();
  return {
    shared: sharedRecommendations(entries, used),
    days: dayRecipe(entries, used, prefs, best),
    kit: { fromData: kitFromData(entries, used), fixed: [...FIXED_KIT] },
    headphones: headphonesInsight.scope.scope === 'none' ? null : { text: evidenceOf(headphonesInsight), confidence: headphonesInsight.confidence },
    count: used.length,
    lastDate: dates.length ? dates[dates.length - 1] : null,
  };
}
