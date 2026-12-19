import { describe, expect, it } from 'vitest';
import { bestSleepHours, buildRecipe, FIXED_KIT, NO_DATA } from './recipe';
import { many } from './testkit';

const sleepWinner = () => [...many(5, { sleep: 8, pct: 88 }), ...many(5, { sleep: 6, pct: 68 })];

describe('recipe', () => {
  it('says "not enough data" everywhere without entries', () => {
    const recipe = buildRecipe([], { examWake: { '35582': '07:00', '35581': '08:00' } });
    for (const rec of [...recipe.shared, ...recipe.days.flatMap((day) => [day.bedtime, ...day.food]), ...recipe.kit.fromData]) {
      expect(rec.state).toBe('no-data');
      expect(rec.text).toBe(NO_DATA);
      expect(rec.missing).toBeTruthy();
    }
    expect(recipe.headphones).toBeNull();
  });
  it('recommends sleeping at home with the confidence of the insight', () => {
    const recipe = buildRecipe([...many(5, { place: 'home', pct: 88 }), ...many(5, { place: 'mia', pct: 70 })], {});
    const place = recipe.shared.find((rec) => rec.id === 'sleep-place')!;
    expect(place).toMatchObject({ state: 'advice', text: 'לישון בבית.', confidence: 'firmer' });
    expect(place.evidence).toContain('(5 מול 5 תרגולים)');
  });
  it('gives no side for "no difference" and "not clear-cut"', () => {
    const flat = buildRecipe([...many(3, { place: 'home', pct: 80 }), ...many(3, { place: 'mia', pct: 78 })], {}).shared.find((rec) => rec.id === 'sleep-place')!;
    expect(flat.state).toBe('no-difference');
    expect(flat.text).not.toMatch(/לישון/);
    const unclear = buildRecipe([...many(3, { place: 'home', pct: 70, slips: 1 }), ...many(3, { place: 'mia', pct: 85, slips: 10 })], {}).shared.find((rec) => rec.id === 'sleep-place')!;
    expect(unclear.state).toBe('unclear');
    expect(unclear.text).not.toMatch(/לישון/);
  });
  it('asks for a wake-up time per day: one day can be set while the other is not', () => {
    const recipe = buildRecipe(sleepWinner(), { examWake: { '35582': '07:00' } });
    const [d572, d571] = recipe.days;
    expect(d572.code).toBe('35582');
    expect(d572.bedtime.state).toBe('advice');
    expect(d571.bedtime).toMatchObject({ state: 'set-wake', text: 'הגדר שעת יקיצה' });
    expect(d571.wake).toBeNull();
  });
  it('says "not enough data" when a wake-up time is set but there is no sleep insight', () => {
    const bedtime = buildRecipe(many(2, { sleep: 8 }), { examWake: { '35582': '07:00' } }).days[0].bedtime;
    expect(bedtime.state).toBe('no-data');
    expect(bedtime.missing).toContain('שעות השינה');
  });
  it('computes bedtime from the wake-up time and the best sleep hours, separately per day', () => {
    const recipe = buildRecipe(sleepWinner(), { examWake: { '35582': '07:00', '35581': '08:30' } });
    expect(recipe.days[0].bedtime.text).toBe('להירדם עד 0:00 בלילה שבין ראשון לשני.');
    expect(recipe.days[1].bedtime.text).toBe('להירדם עד 1:30 בלילה שבין שני לשלישי.');
    expect(recipe.days[0].bedtime.confidence).toBe('firmer');
    // 7.5 hours (the median threshold) and a 06:30 wake-up → 23:00.
    const median = [...many(3, { sleep: 8.5, pct: 90 }), ...many(1, { sleep: 7.5, pct: 80 }), ...many(3, { sleep: 7, pct: 70 })];
    expect(bestSleepHours(median)).toBe(7.5);
    expect(buildRecipe(median, { examWake: { '35582': '06:30' } }).days[0].bedtime.text).toBe('להירדם עד 23:00 בלילה שבין ראשון לשני.');
  });
  it('bestSleepHours: the threshold when long nights win, the rounded average when there is no difference, nothing when unclear', () => {
    expect(bestSleepHours(sleepWinner())).toBe(7);
    expect(bestSleepHours([...many(3, { sleep: 8, pct: 80 }), ...many(3, { sleep: 6.5, pct: 79 })])).toBe(7.5);
    expect(bestSleepHours([...many(3, { sleep: 8, pct: 85, slips: 10 }), ...many(3, { sleep: 6, pct: 70 })])).toBeNull();
  });
  it('places the eating window relative to each exam start', () => {
    const within = [...many(3, { food: ['light-meal'], ago: 'lt30', pct: 88, start: '09:00' }), ...many(3, { food: ['light-meal'], ago: 'gt120', pct: 68, start: '09:00' })];
    const after = [...many(3, { food: ['light-meal'], ago: 'gt120', pct: 88, start: '13:00' }), ...many(3, { food: ['light-meal'], ago: 'lt30', pct: 68, start: '13:00' })];
    const recipeA = buildRecipe(within, {});
    expect(recipeA.days[0].food.find((rec) => rec.id === 'food-timing')!.text).toBe('לאכול בין 9:00 ל-10:00.');
    expect(recipeA.days[1].food.find((rec) => rec.id === 'food-timing')!.text).toBe('לאכול בין 12:00 ל-13:00.');
    const recipeB = buildRecipe(after, {});
    expect(recipeB.days[0].food.find((rec) => rec.id === 'food-timing')!.text).toBe('לסיים לאכול עד 9:00.');
    expect(recipeB.days[1].food.find((rec) => rec.id === 'food-timing')!.text).toBe('לסיים לאכול עד 12:00.');
  });
  it('bases 572 food on morning practices and 571 on noon practices, and marks a fallback to all practices', () => {
    // Morning: coffee helps. Noon: coffee hurts. Only the noon part has 3 vs 3.
    const entries = [
      ...many(3, { start: '09:00', food: ['caffeine'], pct: 90 }),
      ...many(3, { start: '09:30', food: ['light-meal'], pct: 70 }),
      ...many(3, { start: '13:00', food: ['caffeine'], pct: 65 }),
      ...many(3, { start: '14:00', food: ['light-meal'], pct: 85 }),
    ];
    const recipe = buildRecipe(entries, {});
    expect(recipe.days[0].food.find((rec) => rec.id === 'caffeine')).toMatchObject({ text: 'עם קפה.', basedOnAll: false });
    expect(recipe.days[1].food.find((rec) => rec.id === 'caffeine')).toMatchObject({ text: 'בלי קפה.', basedOnAll: false });
    const fewNoon = buildRecipe(entries.slice(0, 8), {});
    expect(fewNoon.days[1].food.find((rec) => rec.id === 'caffeine')!.basedOnAll).toBe(true);
    expect(fewNoon.days[1].food.find((rec) => rec.id === 'caffeine')!.evidence).toContain('מבוסס על כל התרגולים, לא רק על תרגולי צהריים.');
  });
  it('has exactly the four fixed kit items, whatever the entries', () => {
    expect(buildRecipe([], {}).kit.fixed).toEqual(['תעודת זהות', 'מחשבון', 'דף נוסחאות', 'מים']);
    expect(buildRecipe(sleepWinner(), {}).kit.fixed).toEqual([...FIXED_KIT]);
  });
  it('shows headphones only as information', () => {
    const recipe = buildRecipe([...many(3, { headphones: true, pct: 70 }), ...many(3, { headphones: false, pct: 88 })], {});
    expect(recipe.headphones?.text).toContain('בלי אוזניות אחוז ההצלחה הממוצע שלך 88');
    expect([...recipe.shared, ...recipe.days.flatMap((day) => day.food)].some((rec) => rec.id === 'headphones')).toBe(false);
  });
});
