/** The practice journal: what happened before and after each practice session, to learn what affects performance. */
export const JOURNAL_KEY = 'bagrut:v1:journal';

export type Scale = 1 | 2 | 3 | 4 | 5;
/** How long before the practice. Four ranges instead of exact minutes: quick to fill, and enough for ~15 entries. */
export type Ago = 'lt30' | '30to60' | '60to120' | 'gt120';
export type FoodCategory = 'heavy-meal' | 'light-meal' | 'snack' | 'sweet' | 'caffeine';
export type ExerciseKind = 'walk' | 'run' | 'gym' | 'football' | 'other';
export type SleepPlace = 'home' | 'mia';
export type PhonePlace = 'other-room' | 'on-desk' | 'in-hand';
export type DayPart = 'morning' | 'noon' | 'evening';
export type JournalQuestionnaire = '35581' | '35582' | 'mixed';
export type ExamCode = '35581' | '35582';

export interface BeforePart {
  /** YYYY-MM-DD, local time. */
  date: string;
  /** HH:MM, local time. The part of the day is derived from it, never stored. */
  startTime: string;
  fellAsleep: string;
  wokeUp: string;
  sleepQuality: Scale;
  sleptAt: SleepPlace;
  exercise: null | { kind: ExerciseKind; otherText?: string; minutes: number; ago: Ago };
  food: null | { categories: FoodCategory[]; ago: Ago; what?: string };
  energy: Scale;
  stress: Scale;
}

export interface MistakeCounts {
  calculation: number;
  focus: number;
  knowledge: number;
  time: number;
}

export interface AfterPart {
  /** 'mixed' = several topics / a whole questionnaire (topicId is then empty). */
  topic: { questionnaire: JournalQuestionnaire; topicId: string };
  correct: number;
  /** total >= 1, correct <= total */
  total: number;
  mistakes: MistakeCounts;
  examConditions: boolean;
  foodDuring: null | { categories: FoodCategory[]; what?: string };
  /** Added at the user's request. Missing (older entries) = not filled in, left out of the comparison. */
  headphones?: { used: boolean; what?: string };
  minutes: number;
}

/** "More details". All optional; nothing here ever blocks saving. */
export interface MorePart {
  nightWakeups?: number;
  mood?: Scale;
  waterCups?: number;
  breaks?: number;
  phone?: PhonePlace;
  notes?: string;
}

export type SetResults = Record<string, 'correct' | 'wrong'>;

export type EntrySource =
  /** A book, a printed exam. Shown with an "external" tag. */
  | { kind: 'external'; label?: string }
  /** Opened from "starting to practice" and not linked to a set yet. */
  | { kind: 'site' }
  | { kind: 'set'; setId: string; setTitle: string; resultsAtStart: SetResults };

export interface JournalEntry {
  id: string;
  createdAt: string;
  updatedAt: string;
  source: EntrySource;
  before: BeforePart;
  /** Missing = waiting to be completed. */
  after?: AfterPart;
  more?: MorePart;
}

export interface JournalPrefs {
  /** YYYY-MM-DD: the day "skip" was pressed on the offer shown when entering a set. */
  offerSkippedOn?: string;
  /** Planned wake-up time, HH:MM, separate for each exam day. No default: a missing field = "set a wake-up time". */
  examWake?: { '35582'?: string; '35581'?: string };
}

export interface JournalState {
  version: 1;
  entries: JournalEntry[];
  prefs: JournalPrefs;
}
