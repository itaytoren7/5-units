import { describe, expect, it } from 'vitest';
import { afterOf, beforeOf, emptyAfter, emptyBefore, missingAfter, missingBefore } from './drafts';

describe('journal drafts', () => {
  it('lists what is missing in reading order, and nothing once filled', () => {
    const draft = emptyBefore('2026-12-17', '16:05');
    expect(missingBefore(draft)).toEqual(['מתי נרדמת', 'מתי התעוררת', 'איכות שינה', 'איפה ישנת', 'פעילות גופנית', 'אוכל לפני', 'רמת אנרגיה', 'רמת לחץ']);
    const full = { ...draft, fellAsleep: '23:30', wokeUp: '06:45', sleepQuality: 4 as const, sleptAt: 'home' as const, exerciseYes: false, foodYes: true, foodCategories: ['light-meal' as const, 'caffeine' as const], foodAgo: 'lt30' as const, energy: 3 as const, stress: 2 as const };
    expect(missingBefore(full)).toEqual([]);
    expect(beforeOf(full).food).toEqual({ categories: ['light-meal', 'caffeine'], ago: 'lt30' });
  });
  it('requires a valid score and the headphones answer, but not what was playing', () => {
    const draft = { ...emptyAfter(), questionnaire: '35581' as const, topicId: 'probability', correct: '11', total: '10', examConditions: false, foodYes: false, minutes: '40' };
    expect(missingAfter(draft)).toEqual(['תוצאה', 'אוזניות']);
    const fixed = { ...draft, correct: '7', headphonesYes: true };
    expect(missingAfter(fixed)).toEqual([]);
    expect(afterOf(fixed).headphones).toEqual({ used: true });
    expect(afterOf({ ...fixed, headphonesWhat: ' לו-פיי ' }).headphones).toEqual({ used: true, what: 'לו-פיי' });
  });
});
