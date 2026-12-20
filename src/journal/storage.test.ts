import { describe, expect, it } from 'vitest';
import { emptyJournal, exportJournal, journalFromBackup, mergeJournal, sanitizeJournal } from './storage';
import type { JournalEntry, JournalState } from './types';

function entry(id: string, overrides: Partial<JournalEntry> = {}): JournalEntry {
  return {
    id,
    createdAt: '2026-12-17T14:00:00.000Z',
    updatedAt: '2026-12-17T14:00:00.000Z',
    source: { kind: 'external' },
    before: { date: '2026-12-17', startTime: '16:05', fellAsleep: '23:30', wokeUp: '06:45', sleepQuality: 4, sleptAt: 'home', exercise: null, food: { categories: ['light-meal', 'caffeine'], ago: '30to60' }, energy: 3, stress: 2 },
    after: { topic: { questionnaire: '35581', topicId: 'probability' }, correct: 7, total: 10, mistakes: { calculation: 1, focus: 1, knowledge: 1, time: 0 }, examConditions: false, foodDuring: null, minutes: 45 },
    ...overrides,
  };
}

function state(entries: JournalEntry[], prefs: JournalState['prefs'] = {}): JournalState {
  return { version: 1, entries, prefs };
}

describe('sanitizeJournal', () => {
  it('turns garbage into a valid empty journal', () => {
    for (const raw of [null, [], 'text', 42, undefined]) expect(sanitizeJournal(raw)).toEqual(emptyJournal());
  });
  it('drops an invalid entry and keeps the rest; an entry without "after" stays pending', () => {
    const pending = entry('b');
    delete pending.after;
    const result = sanitizeJournal({ version: 1, entries: [entry('a'), { id: 'x' }, pending], prefs: {} });
    expect(result.entries.map((item) => item.id)).toEqual(['a', 'b']);
    expect(result.entries[1].after).toBeUndefined();
  });
  it('drops entries with out-of-range scales, correct > total or a bad time', () => {
    const badScale = entry('s', { before: { ...entry('s').before, energy: 6 as 5 } });
    const badScore = entry('c', { after: { ...entry('c').after!, correct: 11 } });
    const badTime = entry('t', { before: { ...entry('t').before, wokeUp: '25:00' } });
    const zeroTotal = entry('z', { after: { ...entry('z').after!, correct: 0, total: 0 } });
    expect(sanitizeJournal(state([badScale, badScore, badTime, zeroTotal, entry('ok')])).entries.map((item) => item.id)).toEqual(['ok']);
  });
  it('drops "ate: yes" without categories and removes duplicate categories', () => {
    const noCategories = entry('n', { before: { ...entry('n').before, food: { categories: [], ago: 'lt30' } } });
    const duplicate = entry('d', { before: { ...entry('d').before, food: { categories: ['caffeine', 'caffeine'], ago: 'lt30' } } });
    const result = sanitizeJournal(state([noCategories, duplicate]));
    expect(result.entries.map((item) => item.id)).toEqual(['d']);
    expect(result.entries[0].before.food?.categories).toEqual(['caffeine']);
  });
  it('keeps the optional headphones field, and treats a missing or invalid one as not filled in', () => {
    const withMusic = entry('h', { after: { ...entry('h').after!, headphones: { used: true, what: 'לו-פיי' } } });
    const invalid = entry('i', { after: { ...entry('i').after!, headphones: { used: 'maybe' } as never } });
    const result = sanitizeJournal(state([withMusic, invalid, entry('old')]));
    expect(result.entries.map((item) => item.id)).toEqual(['h', 'i', 'old']);
    expect(result.entries[0].after?.headphones).toEqual({ used: true, what: 'לו-פיי' });
    expect(result.entries[1].after?.headphones).toBeUndefined();
    expect(result.entries[2].after?.headphones).toBeUndefined();
    expect(journalFromBackup(exportJournal(state([withMusic])))?.entries[0].after?.headphones).toEqual({ used: true, what: 'לו-פיי' });
  });
  it('keeps only valid planned wake-up times', () => {
    const result = sanitizeJournal({ entries: [], prefs: { examWake: { '35582': '07:00', '35581': '7am', '99999': '06:00' } } });
    expect(result.prefs.examWake).toEqual({ '35582': '07:00' });
  });
});

describe('journal export and import', () => {
  it('round-trips the same entries', () => {
    const original = state([entry('a'), entry('b', { source: { kind: 'set', setId: 'set-1', setTitle: 'סט', resultsAtStart: { 'e1:א': 'wrong' } } })], { examWake: { '35581': '08:30' } });
    const restored = journalFromBackup(exportJournal(original));
    expect(restored).toEqual(original);
  });
  it('merges by id: new entries are added, a later updatedAt replaces, an earlier one does not', () => {
    const current = state([entry('a'), entry('b')]);
    const newer = entry('a', { updatedAt: '2026-12-18T10:00:00.000Z', before: { ...entry('a').before, energy: 5 } });
    const older = entry('b', { updatedAt: '2026-12-16T10:00:00.000Z', before: { ...entry('b').before, energy: 1 } });
    const { state: merged, summary } = mergeJournal(current, state([newer, older, entry('c')]));
    expect(summary).toEqual({ total: 3, added: 1, updated: 1 });
    expect(merged.entries.find((item) => item.id === 'a')?.before.energy).toBe(5);
    expect(merged.entries.find((item) => item.id === 'b')?.before.energy).toBe(3);
    expect(merged.entries).toHaveLength(3);
  });
  it('fills only missing wake-up times from the file', () => {
    const { state: merged } = mergeJournal(state([], { examWake: { '35582': '07:00' } }), state([], { examWake: { '35582': '06:00', '35581': '09:00' } }));
    expect(merged.prefs.examWake).toEqual({ '35582': '07:00', '35581': '09:00' });
  });
  it('finds no journal in a general backup without the field, and finds it in the dedicated file', () => {
    expect(journalFromBackup(JSON.stringify({ version: 1, ratings: {} }))).toBeNull();
    expect(journalFromBackup(JSON.stringify({ version: 1, journal: state([entry('a')]) }))?.entries).toHaveLength(1);
    expect(journalFromBackup(JSON.stringify({ kind: 'bagrut-journal', version: 1, entries: [entry('a')], prefs: {} }))?.entries).toHaveLength(1);
  });
  it('does not throw on text that is not JSON', () => {
    expect(() => journalFromBackup('not json {')).not.toThrow();
    expect(journalFromBackup('not json {')).toBeNull();
  });
});
