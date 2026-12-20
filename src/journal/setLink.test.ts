import { describe, expect, it } from 'vitest';
import type { ExerciseSet } from '@/data/sets/types';
import { afterPrefillFor, sectionKeysOf, sessionScore, topicOfSet } from './setLink';
import type { JournalEntry } from './types';

const set = {
  id: 'demo',
  questionnaire: '35582',
  title: 'סט לדוגמה',
  topicIds: ['growth-decay', 'other'],
  exercises: [
    { id: 'e1', sections: [{ label: 'א' }, { label: 'ב' }] },
    { id: 'e2', sections: [{ label: 'א' }] },
    { id: 'e3', sections: [{ label: 'א' }, { label: 'ב' }] },
  ],
} as unknown as ExerciseSet;
const keys = sectionKeysOf(set);

describe('set link', () => {
  it('lists the section keys like the sets store', () => {
    expect(keys).toEqual(['e1:א', 'e1:ב', 'e2:א', 'e3:א', 'e3:ב']);
  });
  it('scores a clean set like its finish screen: correct out of all sections, unchecked included', () => {
    const score = sessionScore(keys, {}, { 'e1:א': 'correct', 'e1:ב': 'wrong', 'e2:א': 'correct' });
    expect(score).toEqual({ correct: 2, total: 5, wrong: 1, resumed: false });
  });
  it('counts only new or changed sections in a set that went on from an earlier practice', () => {
    const before = { 'e1:א': 'correct', 'e1:ב': 'wrong' } as const;
    const after = { 'e1:א': 'correct', 'e1:ב': 'correct', 'e2:א': 'wrong', 'e3:א': 'correct' } as const;
    const score = sessionScore(keys, before, after);
    // e1:ב changed, e2:א / e3:א / e3:ב were not in the first snapshot; e1:א did not change.
    expect(score).toEqual({ correct: 2, total: 4, wrong: 1, resumed: true });
  });
  it('ignores keys that do not belong to the set', () => {
    expect(sessionScore(keys, { 'x:א': 'wrong' }, { 'x:א': 'correct', 'e1:א': 'correct' })).toEqual({ correct: 1, total: 5, wrong: 0, resumed: false });
  });
  it('takes the first topic id and the questionnaire', () => {
    expect(topicOfSet(set)).toEqual({ questionnaire: '35582', topicId: 'growth-decay' });
  });
  it('fills the after part with topic, score and duration; a very long duration stays empty', () => {
    const entry = { id: 'j', createdAt: '', updatedAt: '', source: { kind: 'set', setId: 'demo', setTitle: '', resultsAtStart: {} }, before: { date: '2026-12-17', startTime: '16:05' } } as unknown as JournalEntry;
    const prefill = afterPrefillFor(entry, set, { 'e1:א': 'wrong', 'e2:א': 'correct' }, { date: '2026-12-17', time: '16:50' });
    expect(prefill).toEqual({ draft: { questionnaire: '35582', topicId: 'growth-decay', correct: '1', total: '5', minutes: '45' }, wrongCount: 1, resumed: false });
    expect(afterPrefillFor(entry, set, {}, { date: '2026-12-17', time: '21:00' }).draft.minutes).toBe('');
  });
});
