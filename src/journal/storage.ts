import { useSyncExternalStore } from 'react';
import { isIsoDate } from '../lib/dates';
import { AGO_VALUES, EXERCISE_KINDS, FOOD_CATEGORIES, PHONE_PLACES, SLEEP_PLACES } from './labels';
import { isTime } from './time';
import { JOURNAL_KEY, type AfterPart, type Ago, type BeforePart, type EntrySource, type ExerciseKind, type FoodCategory, type JournalEntry, type JournalPrefs, type JournalState, type MorePart, type PhonePlace, type Scale, type SetResults, type SleepPlace } from './types';

export { JOURNAL_KEY };

/** The dedicated journal backup file (journal page → export). */
export const JOURNAL_FILE_KIND = 'bagrut-journal';

export function emptyJournal(): JournalState {
  return { version: 1, entries: [], prefs: {} };
}

/* ------------------------------------------------------------------ */
/* Sanitising: lenient like sanitizeSetsState. A bad entry is dropped,  */
/* the rest is kept.                                                    */
/* ------------------------------------------------------------------ */

type Unknown = Record<string, unknown>;

function isRecord(value: unknown): value is Unknown {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isScale(value: unknown): value is Scale {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 5;
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 10_000;
}

function oneOf<T extends string>(values: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && (values as readonly string[]).includes(value);
}

function optionalText(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim().slice(0, 2000) : undefined;
}

/** A non-empty list of known categories, without duplicates; null when invalid. */
function parseCategories(value: unknown): FoodCategory[] | null {
  if (!Array.isArray(value)) return null;
  const result: FoodCategory[] = [];
  for (const item of value) {
    if (!oneOf(FOOD_CATEGORIES, item)) return null;
    if (!result.includes(item)) result.push(item);
  }
  return result.length ? result : null;
}

const INVALID = Symbol('invalid');

function parseBefore(value: unknown): BeforePart | null {
  if (!isRecord(value)) return null;
  const { date, startTime, fellAsleep, wokeUp, sleepQuality, sleptAt, energy, stress } = value;
  if (!isIsoDate(date) || !isTime(startTime) || !isTime(fellAsleep) || !isTime(wokeUp)) return null;
  if (!isScale(sleepQuality) || !isScale(energy) || !isScale(stress) || !oneOf<SleepPlace>(SLEEP_PLACES, sleptAt)) return null;

  let exercise: BeforePart['exercise'] | typeof INVALID = INVALID;
  if (value.exercise === null) exercise = null;
  else if (isRecord(value.exercise)) {
    const { kind, minutes, ago } = value.exercise;
    if (oneOf<ExerciseKind>(EXERCISE_KINDS, kind) && isCount(minutes) && oneOf<Ago>(AGO_VALUES, ago)) {
      exercise = { kind, minutes, ago };
      const otherText = optionalText(value.exercise.otherText);
      if (otherText && kind === 'other') exercise.otherText = otherText;
    }
  }
  if (exercise === INVALID) return null;

  let food: BeforePart['food'] | typeof INVALID = INVALID;
  if (value.food === null) food = null;
  else if (isRecord(value.food)) {
    const categories = parseCategories(value.food.categories);
    if (categories && oneOf<Ago>(AGO_VALUES, value.food.ago)) {
      food = { categories, ago: value.food.ago };
      const what = optionalText(value.food.what);
      if (what) food.what = what;
    }
  }
  if (food === INVALID) return null;

  return { date, startTime, fellAsleep, wokeUp, sleepQuality, sleptAt, exercise, food, energy, stress };
}

function parseAfter(value: unknown): AfterPart | null {
  if (!isRecord(value) || !isRecord(value.topic) || !isRecord(value.mistakes)) return null;
  const { questionnaire, topicId } = value.topic;
  if (questionnaire !== '35581' && questionnaire !== '35582' && questionnaire !== 'mixed') return null;
  if (typeof topicId !== 'string' || (questionnaire !== 'mixed' && !topicId)) return null;
  const { correct, total, minutes, examConditions } = value;
  if (!isCount(correct) || !isCount(total) || total < 1 || correct > total) return null;
  if (!isCount(minutes) || minutes < 1 || typeof examConditions !== 'boolean') return null;
  const { calculation, focus, knowledge, time } = value.mistakes;
  if (!isCount(calculation) || !isCount(focus) || !isCount(knowledge) || !isCount(time)) return null;

  let foodDuring: AfterPart['foodDuring'] | typeof INVALID = INVALID;
  if (value.foodDuring === null) foodDuring = null;
  else if (isRecord(value.foodDuring)) {
    const categories = parseCategories(value.foodDuring.categories);
    if (categories) {
      foodDuring = { categories };
      const what = optionalText(value.foodDuring.what);
      if (what) foodDuring.what = what;
    }
  }
  if (foodDuring === INVALID) return null;

  const after: AfterPart = { topic: { questionnaire, topicId: questionnaire === 'mixed' ? '' : topicId }, correct, total, mistakes: { calculation, focus, knowledge, time }, examConditions, foodDuring, minutes };
  // Optional: an invalid value is dropped on its own (= not filled in), never the entry.
  if (isRecord(value.headphones) && typeof value.headphones.used === 'boolean') {
    after.headphones = { used: value.headphones.used };
    const what = optionalText(value.headphones.what);
    if (what && value.headphones.used) after.headphones.what = what;
  }
  return after;
}

/** Optional details: an invalid field is dropped on its own, never the entry. */
function parseMore(value: unknown): MorePart | undefined {
  if (!isRecord(value)) return undefined;
  const more: MorePart = {};
  if (isCount(value.nightWakeups)) more.nightWakeups = value.nightWakeups;
  if (isScale(value.mood)) more.mood = value.mood;
  if (isCount(value.waterCups)) more.waterCups = value.waterCups;
  if (isCount(value.breaks)) more.breaks = value.breaks;
  if (oneOf<PhonePlace>(PHONE_PLACES, value.phone)) more.phone = value.phone;
  const notes = optionalText(value.notes);
  if (notes) more.notes = notes;
  return Object.keys(more).length ? more : undefined;
}

function parseResults(value: unknown): SetResults {
  const results: SetResults = {};
  if (isRecord(value)) for (const [key, outcome] of Object.entries(value)) if (outcome === 'correct' || outcome === 'wrong') results[key] = outcome;
  return results;
}

function parseSource(value: unknown): EntrySource | null {
  if (!isRecord(value)) return null;
  if (value.kind === 'site') return { kind: 'site' };
  if (value.kind === 'external') {
    const label = optionalText(value.label);
    return label ? { kind: 'external', label } : { kind: 'external' };
  }
  if (value.kind === 'set' && typeof value.setId === 'string' && value.setId) {
    return { kind: 'set', setId: value.setId, setTitle: typeof value.setTitle === 'string' ? value.setTitle : '', resultsAtStart: parseResults(value.resultsAtStart) };
  }
  return null;
}

export function parseEntry(value: unknown): JournalEntry | null {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id) return null;
  if (typeof value.createdAt !== 'string' || typeof value.updatedAt !== 'string') return null;
  const source = parseSource(value.source);
  const before = parseBefore(value.before);
  if (!source || !before) return null;
  const entry: JournalEntry = { id: value.id, createdAt: value.createdAt, updatedAt: value.updatedAt, source, before };
  if (value.after !== undefined && value.after !== null) {
    const after = parseAfter(value.after);
    if (!after) return null;
    entry.after = after;
  }
  const more = parseMore(value.more);
  if (more) entry.more = more;
  return entry;
}

function parsePrefs(value: unknown): JournalPrefs {
  const prefs: JournalPrefs = {};
  if (!isRecord(value)) return prefs;
  if (isIsoDate(value.offerSkippedOn)) prefs.offerSkippedOn = value.offerSkippedOn;
  if (isRecord(value.examWake)) {
    const wake: NonNullable<JournalPrefs['examWake']> = {};
    if (isTime(value.examWake['35582'])) wake['35582'] = value.examWake['35582'];
    if (isTime(value.examWake['35581'])) wake['35581'] = value.examWake['35581'];
    if (Object.keys(wake).length) prefs.examWake = wake;
  }
  return prefs;
}

export function sanitizeJournal(raw: unknown): JournalState {
  if (!isRecord(raw)) return emptyJournal();
  const entries: JournalEntry[] = [];
  const seen = new Set<string>();
  if (Array.isArray(raw.entries)) {
    for (const item of raw.entries) {
      const entry = parseEntry(item);
      if (!entry || seen.has(entry.id)) continue;
      seen.add(entry.id);
      entries.push(entry);
    }
  }
  return { version: 1, entries, prefs: parsePrefs(raw.prefs) };
}

/* ------------------------------------------------------------------ */
/* Selectors                                                            */
/* ------------------------------------------------------------------ */

function newestFirst(a: JournalEntry, b: JournalEntry): number {
  return `${b.before.date} ${b.before.startTime}`.localeCompare(`${a.before.date} ${a.before.startTime}`) || b.createdAt.localeCompare(a.createdAt);
}

export function sortEntries(entries: JournalEntry[]): JournalEntry[] {
  return [...entries].sort(newestFirst);
}

/** Entries without an "after" part, newest first. */
export function pendingEntries(state: JournalState): JournalEntry[] {
  return sortEntries(state.entries.filter((entry) => !entry.after));
}

/** Complete entries, newest first. */
export function completedEntries(state: JournalState): JournalEntry[] {
  return sortEntries(state.entries.filter((entry) => entry.after));
}

/* ------------------------------------------------------------------ */
/* The store: module level, like src/sets/storage.ts                    */
/* ------------------------------------------------------------------ */

export function loadJournal(): JournalState {
  try {
    const text = localStorage.getItem(JOURNAL_KEY);
    return text ? sanitizeJournal(JSON.parse(text)) : emptyJournal();
  } catch {
    return emptyJournal();
  }
}

function persist(state: JournalState): void {
  try {
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable: keep working in memory */
  }
}

let current: JournalState | null = null;
const listeners = new Set<() => void>();

function read(): JournalState {
  if (!current) current = loadJournal();
  return current;
}

function write(next: JournalState): void {
  current = next;
  persist(next);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useJournal(): JournalState {
  return useSyncExternalStore(subscribe, read, read);
}

/** The current state, outside React. */
export function journalSnapshot(): JournalState {
  return read();
}

export function addEntry(entry: JournalEntry): void {
  const state = read();
  write({ ...state, entries: [...state.entries.filter((item) => item.id !== entry.id), entry] });
}

/** Replaces an entry (by id) and stamps updatedAt. */
export function updateEntry(id: string, update: (entry: JournalEntry) => JournalEntry): void {
  const state = read();
  const now = new Date().toISOString();
  write({ ...state, entries: state.entries.map((entry) => (entry.id === id ? { ...update(entry), id, updatedAt: now } : entry)) });
}

export function deleteEntry(id: string): void {
  const state = read();
  write({ ...state, entries: state.entries.filter((entry) => entry.id !== id) });
}

export function setPrefs(patch: Partial<JournalPrefs>): void {
  const state = read();
  const prefs: JournalPrefs = { ...state.prefs, ...patch };
  for (const key of Object.keys(prefs) as Array<keyof JournalPrefs>) if (prefs[key] === undefined) delete prefs[key];
  write({ ...state, prefs });
}

/** Sets or clears (empty string) the planned wake-up time of one exam day. */
export function setExamWake(code: '35581' | '35582', time: string): void {
  const wake = { ...(read().prefs.examWake ?? {}) };
  if (isTime(time)) wake[code] = time;
  else delete wake[code];
  setPrefs({ examWake: Object.keys(wake).length ? wake : undefined });
}

/* ------------------------------------------------------------------ */
/* Export, import, merge                                                */
/* ------------------------------------------------------------------ */

export function exportJournal(state: JournalState, now: Date = new Date()): string {
  return JSON.stringify({ kind: JOURNAL_FILE_KIND, version: 1, exportedAt: now.toISOString(), entries: state.entries, prefs: state.prefs }, null, 2);
}

export function journalFileName(now: Date = new Date()): string {
  const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  return `bagrut-journal-${date}.json`;
}

/** True for the dedicated journal file (not the general backup). Never throws. */
export function isJournalFile(text: string): boolean {
  try {
    const parsed: unknown = JSON.parse(text);
    return isRecord(parsed) && parsed.kind === JOURNAL_FILE_KIND;
  } catch {
    return false;
  }
}

/**
 * Reads a journal out of either file: the dedicated journal file, or the optional `journal` field of the
 * general backup. Null when there is no journal in it (old backups) or the text is not JSON. Never throws.
 */
export function journalFromBackup(text: string): JournalState | null {
  try {
    const parsed: unknown = JSON.parse(text);
    if (!isRecord(parsed)) return null;
    if (parsed.kind === JOURNAL_FILE_KIND) return sanitizeJournal(parsed);
    if (parsed.journal === undefined) return null;
    return sanitizeJournal(parsed.journal);
  } catch {
    return null;
  }
}

export interface MergeSummary {
  /** Entries in the file. */
  total: number;
  added: number;
  updated: number;
}

/**
 * Merges by id: new entries are added; for the same id the later `updatedAt` wins. Nothing is ever removed.
 * Planned wake-up times from the file only fill values that are missing on this device.
 */
export function mergeJournal(current: JournalState, incoming: JournalState): { state: JournalState; summary: MergeSummary } {
  const byId = new Map(current.entries.map((entry) => [entry.id, entry]));
  let added = 0;
  let updated = 0;
  for (const entry of incoming.entries) {
    const existing = byId.get(entry.id);
    if (!existing) {
      added += 1;
      byId.set(entry.id, entry);
    } else if (entry.updatedAt > existing.updatedAt) {
      updated += 1;
      byId.set(entry.id, entry);
    }
  }
  const prefs: JournalPrefs = { ...current.prefs };
  const wake = { ...(incoming.prefs.examWake ?? {}), ...(current.prefs.examWake ?? {}) };
  if (Object.keys(wake).length) prefs.examWake = wake;
  return { state: { version: 1, entries: [...byId.values()], prefs }, summary: { total: incoming.entries.length, added, updated } };
}

/** What importing this text would do, without doing it. Null when the file has no journal. */
export function previewImport(text: string): MergeSummary | null {
  const incoming = journalFromBackup(text);
  return incoming ? mergeJournal(read(), incoming).summary : null;
}

/** Merges the journal found in the text (either file). Returns null when there is none. */
export function importJournal(text: string): MergeSummary | null {
  const incoming = journalFromBackup(text);
  if (!incoming) return null;
  const { state, summary } = mergeJournal(read(), incoming);
  write(state);
  return summary;
}

/** For the general backup in Settings: a backup without a `journal` field leaves the journal untouched. */
export function importJournalFromBackup(text: string): void {
  importJournal(text);
}
