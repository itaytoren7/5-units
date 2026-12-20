import { isTime, sleepMinutes } from './time';
import type { AfterPart, Ago, BeforePart, ExerciseKind, FoodCategory, JournalEntry, JournalQuestionnaire, MistakeCounts, MorePart, PhonePlace, Scale, SleepPlace } from './types';

/** "12" → 12; anything else (empty, negative, fractions) → null. */
export function wholeNumber(text: string): number | null {
  if (!/^\d+$/.test(text.trim())) return null;
  const value = Number(text.trim());
  return Number.isSafeInteger(value) ? value : null;
}

/* What the forms hold while they are being filled: everything may still be empty. */

export interface BeforeDraft {
  date: string;
  startTime: string;
  fellAsleep: string;
  wokeUp: string;
  sleepQuality: Scale | null;
  sleptAt: SleepPlace | null;
  exerciseYes: boolean | null;
  exerciseKind: ExerciseKind | null;
  exerciseOther: string;
  exerciseMinutes: string;
  exerciseAgo: Ago | null;
  foodYes: boolean | null;
  foodCategories: FoodCategory[];
  foodAgo: Ago | null;
  foodWhat: string;
  energy: Scale | null;
  stress: Scale | null;
}

export interface AfterDraft {
  /** '' = not chosen yet. */
  questionnaire: JournalQuestionnaire | '';
  topicId: string;
  correct: string;
  total: string;
  mistakes: MistakeCounts;
  examConditions: boolean | null;
  foodYes: boolean | null;
  foodCategories: FoodCategory[];
  foodWhat: string;
  headphonesYes: boolean | null;
  headphonesWhat: string;
  minutes: string;
}

export interface MoreDraft {
  nightWakeups: number | null;
  mood: Scale | null;
  waterCups: number | null;
  breaks: number | null;
  phone: PhonePlace | null;
  notes: string;
}

export function emptyBefore(date: string, startTime: string): BeforeDraft {
  return { date, startTime, fellAsleep: '', wokeUp: '', sleepQuality: null, sleptAt: null, exerciseYes: null, exerciseKind: null, exerciseOther: '', exerciseMinutes: '', exerciseAgo: null, foodYes: null, foodCategories: [], foodAgo: null, foodWhat: '', energy: null, stress: null };
}

export function emptyAfter(): AfterDraft {
  return { questionnaire: '', topicId: '', correct: '', total: '', mistakes: { calculation: 0, focus: 0, knowledge: 0, time: 0 }, examConditions: null, foodYes: null, foodCategories: [], foodWhat: '', headphonesYes: null, headphonesWhat: '', minutes: '' };
}

export function emptyMore(): MoreDraft {
  return { nightWakeups: null, mood: null, waterCups: null, breaks: null, phone: null, notes: '' };
}

export function beforeDraftOf(before: BeforePart): BeforeDraft {
  return {
    date: before.date,
    startTime: before.startTime,
    fellAsleep: before.fellAsleep,
    wokeUp: before.wokeUp,
    sleepQuality: before.sleepQuality,
    sleptAt: before.sleptAt,
    exerciseYes: before.exercise !== null,
    exerciseKind: before.exercise?.kind ?? null,
    exerciseOther: before.exercise?.otherText ?? '',
    exerciseMinutes: before.exercise ? String(before.exercise.minutes) : '',
    exerciseAgo: before.exercise?.ago ?? null,
    foodYes: before.food !== null,
    foodCategories: before.food?.categories ?? [],
    foodAgo: before.food?.ago ?? null,
    foodWhat: before.food?.what ?? '',
    energy: before.energy,
    stress: before.stress,
  };
}

export function afterDraftOf(after: AfterPart): AfterDraft {
  return {
    questionnaire: after.topic.questionnaire,
    topicId: after.topic.topicId,
    correct: String(after.correct),
    total: String(after.total),
    mistakes: { ...after.mistakes },
    examConditions: after.examConditions,
    foodYes: after.foodDuring !== null,
    foodCategories: after.foodDuring?.categories ?? [],
    foodWhat: after.foodDuring?.what ?? '',
    headphonesYes: after.headphones ? after.headphones.used : null,
    headphonesWhat: after.headphones?.what ?? '',
    minutes: String(after.minutes),
  };
}

export function moreDraftOf(more: MorePart | undefined): MoreDraft {
  return { nightWakeups: more?.nightWakeups ?? null, mood: more?.mood ?? null, waterCups: more?.waterCups ?? null, breaks: more?.breaks ?? null, phone: more?.phone ?? null, notes: more?.notes ?? '' };
}

/** The labels of required fields that are still empty, in reading order. */
export function missingBefore(draft: BeforeDraft): string[] {
  const missing: string[] = [];
  if (!draft.date || !isTime(draft.startTime)) missing.push('תאריך ושעה');
  if (!isTime(draft.fellAsleep)) missing.push('מתי נרדמת');
  if (!isTime(draft.wokeUp)) missing.push('מתי התעוררת');
  if (draft.sleepQuality === null) missing.push('איכות שינה');
  if (draft.sleptAt === null) missing.push('איפה ישנת');
  if (draft.exerciseYes === null) missing.push('פעילות גופנית');
  else if (draft.exerciseYes) {
    if (draft.exerciseKind === null) missing.push('סוג הפעילות');
    if (wholeNumber(draft.exerciseMinutes) === null) missing.push('משך הפעילות');
    if (draft.exerciseAgo === null) missing.push('מתי הייתה הפעילות');
  }
  if (draft.foodYes === null) missing.push('אוכל לפני');
  else if (draft.foodYes) {
    if (draft.foodCategories.length === 0) missing.push('מה אכלת');
    if (draft.foodAgo === null) missing.push('מתי אכלת');
  }
  if (draft.energy === null) missing.push('רמת אנרגיה');
  if (draft.stress === null) missing.push('רמת לחץ');
  return missing;
}

export function missingAfter(draft: AfterDraft): string[] {
  const missing: string[] = [];
  if (draft.questionnaire === '' || (draft.questionnaire !== 'mixed' && !draft.topicId)) missing.push('נושא');
  const correct = wholeNumber(draft.correct);
  const total = wholeNumber(draft.total);
  if (correct === null || total === null || total < 1 || correct > total) missing.push('תוצאה');
  if (draft.examConditions === null) missing.push('תנאי מבחן');
  if (draft.foodYes === null) missing.push('אוכל בזמן התרגול');
  else if (draft.foodYes && draft.foodCategories.length === 0) missing.push('מה אכלת בזמן התרגול');
  if (draft.headphonesYes === null) missing.push('אוזניות');
  const minutes = wholeNumber(draft.minutes);
  if (minutes === null || minutes < 1) missing.push('משך');
  return missing;
}

/** Assumes missingBefore(draft) is empty. */
export function beforeOf(draft: BeforeDraft): BeforePart {
  const what = draft.foodWhat.trim();
  const other = draft.exerciseOther.trim();
  return {
    date: draft.date,
    startTime: draft.startTime,
    fellAsleep: draft.fellAsleep,
    wokeUp: draft.wokeUp,
    sleepQuality: draft.sleepQuality!,
    sleptAt: draft.sleptAt!,
    exercise: draft.exerciseYes ? { kind: draft.exerciseKind!, minutes: wholeNumber(draft.exerciseMinutes)!, ago: draft.exerciseAgo!, ...(draft.exerciseKind === 'other' && other ? { otherText: other } : {}) } : null,
    food: draft.foodYes ? { categories: draft.foodCategories, ago: draft.foodAgo!, ...(what ? { what } : {}) } : null,
    energy: draft.energy!,
    stress: draft.stress!,
  };
}

/** Assumes missingAfter(draft) is empty. */
export function afterOf(draft: AfterDraft): AfterPart {
  const what = draft.foodWhat.trim();
  const music = draft.headphonesWhat.trim();
  return {
    topic: { questionnaire: draft.questionnaire as JournalQuestionnaire, topicId: draft.questionnaire === 'mixed' ? '' : draft.topicId },
    correct: wholeNumber(draft.correct)!,
    total: wholeNumber(draft.total)!,
    mistakes: { ...draft.mistakes },
    examConditions: draft.examConditions!,
    foodDuring: draft.foodYes ? { categories: draft.foodCategories, ...(what ? { what } : {}) } : null,
    headphones: { used: draft.headphonesYes!, ...(draft.headphonesYes && music ? { what: music } : {}) },
    minutes: wholeNumber(draft.minutes)!,
  };
}

export function moreOf(draft: MoreDraft): MorePart | undefined {
  const more: MorePart = {};
  if (draft.nightWakeups !== null) more.nightWakeups = draft.nightWakeups;
  if (draft.mood !== null) more.mood = draft.mood;
  if (draft.waterCups !== null) more.waterCups = draft.waterCups;
  if (draft.breaks !== null) more.breaks = draft.breaks;
  if (draft.phone !== null) more.phone = draft.phone;
  if (draft.notes.trim()) more.notes = draft.notes.trim();
  return Object.keys(more).length ? more : undefined;
}

/** Another entry from the same date whose sleep can be copied (a second practice on the same day). */
export function sleepSourceFor(entries: JournalEntry[], date: string, exceptId?: string): JournalEntry | undefined {
  return entries
    .filter((entry) => entry.id !== exceptId && entry.before.date === date)
    .sort((a, b) => b.before.startTime.localeCompare(a.before.startTime))[0];
}

export function copySleep(draft: BeforeDraft, more: MoreDraft, from: JournalEntry): { before: BeforeDraft; more: MoreDraft } {
  return {
    before: { ...draft, fellAsleep: from.before.fellAsleep, wokeUp: from.before.wokeUp, sleepQuality: from.before.sleepQuality, sleptAt: from.before.sleptAt },
    more: from.more?.nightWakeups !== undefined ? { ...more, nightWakeups: from.more.nightWakeups } : more,
  };
}

export function clearSleep(draft: BeforeDraft, more: MoreDraft): { before: BeforeDraft; more: MoreDraft } {
  return { before: { ...draft, fellAsleep: '', wokeUp: '', sleepQuality: null, sleptAt: null }, more: { ...more, nightWakeups: null } };
}

export function draftSleepMinutes(draft: BeforeDraft): number | null {
  return isTime(draft.fellAsleep) && isTime(draft.wokeUp) ? sleepMinutes(draft.fellAsleep, draft.wokeUp) : null;
}
