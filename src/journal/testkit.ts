/* Test helpers: build journal entries tersely. Used only by the tests. */
import { shiftTime } from './time';
import type { FoodCategory, JournalEntry } from './types';

let counter = 0;

export interface Spec {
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
export function mk(spec: Spec = {}): JournalEntry {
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

export const many = (n: number, spec: Spec) => Array.from({ length: n }, () => mk(spec));
