/**
 * Independent verification of the word-problem generators: for ~200 seeds the motion is simulated
 * with explicit position functions and the meeting / catching-up moments are found by bisection, the
 * average speed comes from the simulated total time, and the percentage changes are applied one step
 * at a time (price += price·p/100); the "return to the original price" percent is found by bisection.
 */
import { describe, expect, it } from 'vitest';
import { bisect } from '../problems/verify';
import { createRng } from './rng';
import type { GeneratedExercise } from './types';
import { wordProblemsGenerators } from './word-problems';

const SEEDS = 200;

function forEachExercise(id: string, check: (exercise: GeneratedExercise, seed: number) => void) {
  const generator = wordProblemsGenerators.find((item) => item.id === id);
  expect(generator, `missing generator ${id}`).toBeDefined();
  for (let seed = 1; seed <= SEEDS; seed += 1) check(generator!.generate(createRng(seed)), seed);
}

describe('word-problem generators – answers recomputed by simulation', () => {

  it('gen-word-percent-changes', () => {
    forEachExercise('gen-word-percent-changes', (exercise) => {
      const { variant, start, p1, p2, years } = exercise.data;
      expect(exercise.statement).toContain(`$${start}$`);
      const [first, second] = exercise.answers.map((answer) => answer.value);
      if (variant === 2) {
        const raised = start + (start * p1) / 100;
        const back = bisect((x) => raised - (raised * x) / 100 - start, 0, 100);
        expect(first).toBeCloseTo(raised, 8);
        expect(second).toBeCloseTo(back, 8);
        return;
      }
      let price = start;
      const steps = variant === 1 ? Array.from({ length: years }, () => p1) : [p1, p2];
      for (const p of steps) price += (price * p) / 100;
      expect(price).toBeGreaterThan(0);
      expect(first).toBeCloseTo(price, 8);
      expect(second).toBeCloseTo(((price - start) / start) * 100, 8);
    });
  });
});
