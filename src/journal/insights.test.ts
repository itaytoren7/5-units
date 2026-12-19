import { describe, expect, it } from 'vitest';
import { buildInsight, confidenceOf, contextOf, coverageOf, eligibleEntries, factorById, metricsOf, pickScope, sentenceOf, verdictOf, type Complete } from './insights';
import { shiftTime } from './time';
import type { FoodCategory, JournalEntry } from './types';

let counter = 0;

interface Spec {
  pct?: number;
  total?: number;
  slips?: number;
  knowledge?: number;
  sleep?: number;
  fell?: string;
  place?: 'home' | 'mia';
  start?: string;
  food?: FoodCategory[] | null;
  ago?: 'lt30' | '30to60' | '60to120' | 'gt120';
  foodDuring?: FoodCategory[] | null;
  exercise?: boolean;
  topic?: string;
  exam?: boolean;
  headphones?: boolean | null;
  pending?: boolean;
}

/** A complete entry: `pct` percent of `total` questions, `slips` calculation mistakes. */
function mk(spec: Spec = {}): JournalEntry {
  const total = spec.total ?? 100;
  const fell = spec.fell ?? '23:00';
  counter += 1;
  const entry: JournalEntry = {
    id: `e${counter}`,
    createdAt: '2026-12-17T10:00:00.000Z',
    updatedAt: '2026-12-17T10:00:00.000Z',
    source: { kind: 'external' },
    before: {
      date: '2026-12-17',
      startTime: spec.start ?? '16:00',
      fellAsleep: fell,
      wokeUp: shiftTime(fell, Math.round((spec.sleep ?? 7.5) * 60)),
      sleepQuality: 3,
      sleptAt: spec.place ?? 'home',
      exercise: spec.exercise ? { kind: 'walk', minutes: 20, ago: '30to60' } : null,
      food: spec.food === null ? null : { categories: spec.food ?? ['light-meal'], ago: spec.ago ?? 'lt30' },
      energy: 3,
      stress: 3,
    },
  };
  if (!spec.pending) {
    entry.after = {
      topic: { questionnaire: '35581', topicId: spec.topic ?? 'probability' },
      correct: Math.round(((spec.pct ?? 80) / 100) * total),
      total,
      mistakes: { calculation: spec.slips ?? 0, focus: 0, knowledge: spec.knowledge ?? 0, time: 0 },
      examConditions: spec.exam ?? false,
      foodDuring: spec.foodDuring ? { categories: spec.foodDuring } : null,
      minutes: 40,
    };
    if (spec.headphones !== undefined && spec.headphones !== null) entry.after.headphones = { used: spec.headphones };
  }
  return entry;
}

const many = (n: number, spec: Spec) => Array.from({ length: n }, () => mk(spec));
const complete = (entries: JournalEntry[]) => eligibleEntries(entries).used;

describe('metrics and eligibility', () => {
  it('computes the success rate and calculation+focus mistakes per 10 questions; knowledge and time do not count', () => {
    const entry = mk({ pct: 70, total: 20, slips: 3, knowledge: 4 }) as Complete;
    entry.after.mistakes.focus = 1;
    expect(metricsOf(entry)).toEqual({ pct: 70, slips10: 2 });
  });
  it('leaves out pending entries and entries with fewer than 5 questions', () => {
    const { used, tooShort } = eligibleEntries([mk(), mk({ pending: true }), mk({ total: 4, pct: 50 })]);
    expect(used).toHaveLength(1);
    expect(tooShort).toBe(1);
  });
});

describe('groups and scope', () => {
  it('needs 3 in each group: 2 → no insight with the right counts, 3 vs 3 → an insight', () => {
    const place = factorById('sleep-place');
    const two = buildInsight([...many(3, { place: 'home' }), ...many(2, { place: 'mia' })], place);
    expect(two.scope).toEqual({ scope: 'none', nA: 3, nB: 2 });
    expect(sentenceOf(two).main).toBe('עדיין אין מספיק נתונים על מקום השינה: 3 תרגולים אחרי לילה בבית, 2 אחרי לילה אצל מיה. צריך לפחות 3 בכל קבוצה.');
    const three = buildInsight([...many(3, { place: 'home' }), ...many(3, { place: 'mia' })], place);
    expect(three.scope.scope).not.toBe('none');
  });
  it('uses 7 hours as the sleep threshold, and the median when a group would be smaller than 3', () => {
    expect(contextOf(complete([...many(3, { sleep: 8 }), ...many(3, { sleep: 6 })])).sleepThreshold).toBe(7);
    // Everyone slept 7.5–8.5: "less than 7" would be empty, so the threshold moves to the median (8).
    const ctx = contextOf(complete([...many(3, { sleep: 7.5 }), mk({ sleep: 8 }), ...many(3, { sleep: 8.5 })]));
    expect(ctx.sleepThreshold).toBe(8);
  });
  it('compares within one topic when possible, then by exam conditions, then mixed with a composition line', () => {
    const place = factorById('sleep-place');
    const sameTopic = [...many(3, { place: 'home' }), ...many(3, { place: 'mia' }), mk({ place: 'mia', topic: 'trigonometry' })];
    const topic = pickScope(complete(sameTopic), place);
    expect(topic.scope).toBe('topic');

    const byConditions = [
      ...['probability', 'trigonometry', 'sequences'].map((topic) => mk({ place: 'home', topic, exam: true })),
      ...['probability', 'trigonometry', 'sequences'].map((topic) => mk({ place: 'mia', topic, exam: true })),
    ];
    const conditions = pickScope(complete(byConditions), place);
    expect(conditions.scope).toBe('conditions');
    expect(conditions.scope !== 'none' && conditions.label).toBe('ההשוואה רק בתרגולים בתנאי מבחן.');

    const mixed = [
      mk({ place: 'home', topic: 'probability', exam: true }),
      mk({ place: 'home', topic: 'trigonometry', exam: false }),
      mk({ place: 'home', topic: 'sequences', exam: false }),
      mk({ place: 'mia', topic: 'probability', exam: true }),
      mk({ place: 'mia', topic: 'trigonometry', exam: true }),
      mk({ place: 'mia', topic: 'sequences', exam: false }),
    ];
    const scope = pickScope(complete(mixed), place);
    expect(scope.scope).toBe('mixed');
    expect(scope.scope === 'mixed' && scope.composition).toBe('בתנאי מבחן: 1 מתוך 3 בקבוצה הראשונה, 2 מתוך 3 בשנייה.');
  });
  it('morning vs noon: evening practices join neither group and are counted apart; 3 vs 2 is not enough', () => {
    const dayPart = factorById('day-part');
    const entries = [...many(3, { start: '09:00' }), ...many(2, { start: '13:30' }), ...many(2, { start: '20:00' })];
    const insight = buildInsight(entries, dayPart);
    expect(insight.scope).toEqual({ scope: 'none', nA: 3, nB: 2 });
    expect(insight.evening).toBe(2);
    expect(sentenceOf(insight).scopeNote).toBe('2 תרגולי ערב לא נכללו בהשוואה.');
  });
  it('with a part of the day, compares only within it when it has 3 vs 3, and falls back otherwise', () => {
    const place = factorById('sleep-place');
    const morning = [...many(3, { place: 'home', start: '09:00' }), ...many(3, { place: 'mia', start: '10:30' })];
    expect(buildInsight([...morning, ...many(2, { place: 'mia', start: '14:00' })], place, { dayPart: 'morning' }).scope.scope).toBe('daypart');
    const fallback = buildInsight([...morning, ...many(2, { place: 'mia', start: '14:00' })], place, { dayPart: 'noon' });
    expect(fallback.scope.scope).not.toBe('daypart');
    expect(fallback.dayPartFallback).toBe('noon');
    expect(sentenceOf(fallback).scopeNote).toContain('מבוסס על כל התרגולים, לא רק על תרגולי צהריים.');
  });
  it('counts a light meal with coffee as caffeine, and not as a heavy meal', () => {
    const entry = mk({ food: ['light-meal', 'caffeine'] }) as Complete;
    const ctx = contextOf([entry]);
    expect(factorById('caffeine').split(entry, ctx)).toBe('a');
    expect(factorById('food-kind').split(entry, ctx)).toBe('b');
    expect(factorById('caffeine').split(mk({ food: null, foodDuring: ['caffeine'] }) as Complete, ctx)).toBe('a');
  });
  it('headphones: with vs without; entries without the field join neither group', () => {
    const headphones = factorById('headphones');
    const entries = [...many(3, { headphones: true, pct: 70 }), ...many(3, { headphones: false, pct: 85 }), ...many(4, { headphones: null })];
    const insight = buildInsight(entries, headphones);
    expect(insight.scope.scope !== 'none' && [insight.scope.a.length, insight.scope.b.length]).toEqual([3, 3]);
    expect(insight.verdict?.kind).toBe('b');
    expect(buildInsight([...many(3, { headphones: true }), ...many(2, { headphones: false }), ...many(3, { headphones: null })], headphones).scope).toEqual({ scope: 'none', nA: 3, nB: 2 });
  });
});

describe('verdict and confidence', () => {
  const group = (pcts: number[], slips = 0) => complete(pcts.map((pct) => mk({ pct, slips })));
  it('finds an advantage, no difference (4 points), and a conflict (higher rate, more mistakes)', () => {
    expect(verdictOf(group([85, 85, 85]), group([75, 75, 75])).kind).toBe('a');
    expect(verdictOf(group([80, 80, 80]), group([76, 76, 76])).kind).toBe('flat');
    expect(verdictOf(group([85, 85, 85], 10), group([75, 75, 75], 2)).kind).toBe('conflict');
    expect(verdictOf(group([80, 80, 80], 1), group([80, 80, 80], 10)).kind).toBe('a');
  });
  it('is "firmer" only with 5 vs 5, a real gap, and no single practice making the difference', () => {
    expect(confidenceOf(group([85, 85, 85, 85, 85]), group([75, 75, 75, 75, 75]), 'topic')).toBe('firmer');
    expect(confidenceOf(group([85, 85, 85, 85]), group([75, 75, 75, 75, 75]), 'topic')).toBe('preliminary');
    // One outlier (100) creates the whole 8-point gap: dropping it leaves 70 vs 68.
    expect(confidenceOf(group([70, 70, 70, 70, 100]), group([68, 68, 68, 68, 68]), 'topic')).toBe('preliminary');
  });
  it('is "preliminary" in a mixed comparison whose groups differ a lot in exam conditions', () => {
    const a = complete([85, 85, 85, 85, 85].map((pct) => mk({ pct, exam: true })));
    const b = complete([75, 75, 75, 75, 75].map((pct) => mk({ pct, exam: false })));
    expect(confidenceOf(a, b, 'mixed')).toBe('preliminary');
    expect(confidenceOf(a, b, 'conditions')).toBe('firmer');
  });
});

describe('sentences and coverage', () => {
  it('writes the example sentence of the spec exactly', () => {
    const entries = [...many(5, { sleep: 8, pct: 82 }), ...many(4, { sleep: 6, pct: 71 })];
    const sentence = sentenceOf(buildInsight(entries, factorById('sleep-hours')));
    expect(sentence.main).toBe('אחרי 7 שעות שינה ומעלה אחוז ההצלחה הממוצע שלך 82, לעומת 71 בלילות קצרים יותר (5 מול 4 תרגולים).');
    expect(sentence.second).toBe('טעויות חישוב וריכוז: 0 לעומת 0 לכל 10 שאלות.');
  });
  it('writes "no difference" and "not clear-cut" sentences', () => {
    const place = factorById('sleep-place');
    const flat = sentenceOf(buildInsight([...many(3, { place: 'home', pct: 80 }), ...many(3, { place: 'mia', pct: 78 })], place));
    expect(flat.main).toBe('כמעט אין הבדל בין לילה בבית ללילה אצל מיה: 80 מול 78 (3 מול 3 תרגולים).');
    const conflict = sentenceOf(buildInsight([...many(3, { place: 'home', pct: 70, slips: 1 }), ...many(3, { place: 'mia', pct: 85, slips: 10 })], place));
    expect(conflict.main).toBe('התמונה לא חד-משמעית: אחרי לילה אצל מיה אחוז ההצלחה גבוה יותר (85 מול 70), אבל יש יותר טעויות חישוב וריכוז (1 מול 0.1 לכל 10 שאלות). (3 מול 3 תרגולים).');
  });
  it('counts what is missing in each group', () => {
    const rows = coverageOf([...many(1, { place: 'mia', start: '09:00' }), ...many(4, { place: 'home', start: '13:00' })]);
    const place = rows.find((row) => row.factorId === 'sleep-place')!;
    expect([place.nA, place.nB, place.missingA, place.missingB]).toEqual([4, 1, 0, 2]);
    const dayPart = rows.find((row) => row.factorId === 'day-part')!;
    expect([dayPart.nA, dayPart.nB, dayPart.missingA, dayPart.missingB]).toEqual([1, 4, 2, 0]);
  });
});
