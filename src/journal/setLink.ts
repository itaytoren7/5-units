import type { ExerciseSet } from '@/data/sets/types';
import type { AfterPrefill } from './EntryDialog';
import { minutesBetween } from './time';
import type { JournalEntry, SetResults } from './types';

/** Every section of the set, as the sets store keys them: `${exerciseId}:${sectionLabel}`. */
export function sectionKeysOf(set: Pick<ExerciseSet, 'exercises'>): string[] {
  return set.exercises.flatMap((exercise) => exercise.sections.map((section) => `${exercise.id}:${section.label}`));
}

/** The set's topic, by the same rule as SetsHub (the first topic id). */
export function topicOfSet(set: Pick<ExerciseSet, 'questionnaire' | 'topicIds'>): { questionnaire: ExerciseSet['questionnaire']; topicId: string } {
  return { questionnaire: set.questionnaire, topicId: set.topicIds[0] ?? '' };
}

export interface SessionScore {
  correct: number;
  total: number;
  wrong: number;
  /** The set went on from an earlier practice: only what was checked this time is counted. */
  resumed: boolean;
}

/**
 * The score of this practice, from two snapshots of the saved results.
 * A set that started clean scores exactly like the set's finish screen: correct out of every section
 * (unchecked sections count in the total). A set that went on from an earlier practice counts only the
 * sections that were not in the first snapshot, or whose result changed.
 */
export function sessionScore(keys: string[], before: SetResults, after: SetResults): SessionScore {
  const resumed = keys.some((key) => before[key] !== undefined);
  const counted = resumed ? keys.filter((key) => before[key] === undefined || (after[key] !== undefined && after[key] !== before[key])) : keys;
  return {
    correct: counted.filter((key) => after[key] === 'correct').length,
    total: counted.length,
    wrong: counted.filter((key) => after[key] === 'wrong').length,
    resumed,
  };
}

/** Longer than this, the measured duration is probably a forgotten tab: the field stays empty. */
export const MAX_AUTO_MINUTES = 240;

/** What the "after" part of a set entry is filled with, from the set's current results. Pure. */
export function afterPrefillFor(entry: JournalEntry, set: ExerciseSet, results: SetResults, now: { date: string; time: string }): AfterPrefill {
  const resultsAtStart = entry.source.kind === 'set' ? entry.source.resultsAtStart : {};
  const score = sessionScore(sectionKeysOf(set), resultsAtStart, results);
  const minutes = minutesBetween(entry.before.date, entry.before.startTime, now.date, now.time);
  const topic = topicOfSet(set);
  return {
    draft: {
      questionnaire: topic.questionnaire,
      topicId: topic.topicId,
      ...(score.total >= 1 ? { correct: String(score.correct), total: String(score.total) } : {}),
      minutes: minutes >= 1 && minutes <= MAX_AUTO_MINUTES ? String(minutes) : '',
    },
    wrongCount: score.wrong,
    resumed: score.resumed,
  };
}
