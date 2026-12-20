/**
 * Independent numeric verification of 35581 slot 1 (word problems: percentages; the motion problems were removed at the user's request).
 * Every numericAnswer is recomputed numerically (bisection, root scans), never by re-evaluating
 * the closed form written in the solution.
 */
import { describe, expect, it } from 'vitest';
import { slot1Problems } from './slot1';
import { bisect, findRoots } from '../verify';

function section(sectionId: string) {
  for (const problem of slot1Problems) {
    const found = problem.sections.find((item) => item.id === sectionId);
    if (found) return found;
  }
  throw new Error(`Unknown section ${sectionId}`);
}

function answer(sectionId: string): number {
  const found = section(sectionId);
  if (found.numericAnswer === undefined) throw new Error(`${sectionId} has no numericAnswer`);
  return found.numericAnswer;
}

function expectAnswer(sectionId: string, computed: number, digits = 8) {
  expect(answer(sectionId)).toBeCloseTo(computed, digits);
}

describe('35581 slot 1 structure', () => {
  it('has the required number of bagrut-style problems with valid sections', () => {
    expect(slot1Problems.length).toBeGreaterThanOrEqual(1);
    for (const problem of slot1Problems) {
      expect(problem.slot).toBe(1);
      expect(problem.topicId).toBe('word-problems');
      expect(problem.subtopicIds.every((id) => id === 'word-percentages')).toBe(true);
      expect(problem.sections.length).toBeGreaterThanOrEqual(3);
      expect(problem.sections.length).toBeLessThanOrEqual(4);
      expect(problem.sections.map((s) => s.label)).toEqual(['א', 'ב', 'ג', 'ד'].slice(0, problem.sections.length));
      problem.sections.forEach((s, index) => {
        expect(s.id).toBe(`${problem.id}-${['a', 'b', 'c', 'd'][index]}`);
        expect(s.hints.length).toBeGreaterThanOrEqual(2);
        expect(s.hints.length).toBeLessThanOrEqual(3);
        expect(s.solutionSteps.length).toBeGreaterThanOrEqual(3);
        expect(s.solutionSteps.length).toBeLessThanOrEqual(8);
      });
    }
    const difficulties = slot1Problems.map((problem) => problem.difficulty);
    expect(difficulties.every((d) => d === 2 || d === 3)).toBe(true);
  });
});

describe('35581-1-7 – notebooks: price drop by 6 gives 5 more for 600, successive percentage changes', () => {
  const x = bisect((price) => 600 / (price - 6) - 600 / price - 5, 6.01, 1000);

  it('model satisfies the givens', () => {
    expect(600 / (x - 6) - 600 / x).toBeCloseTo(5, 9);
    expect(Number.isInteger(Math.round(600 / x)) && Math.abs(600 / x - Math.round(600 / x)) < 1e-9).toBe(true);
    expect(Math.abs(600 / (x - 6) - Math.round(600 / (x - 6)))).toBeLessThan(1e-9);
  });
  it('35581-1-7-a', () => expectAnswer('35581-1-7-a', x));
  it('35581-1-7-b', () => {
    const raise = bisect((p) => (x - 6) * (1 + p / 100) - x, 0, 100);
    expectAnswer('35581-1-7-b', raise);
    expect(((x - (x - 6)) / x) * 100).toBeCloseTo(20, 9);
  });
  it('35581-1-7-c', () => {
    const final = (p: number) => (x - 6) * (1 + p / 100) * (1 - (2 * p) / 100);
    const roots = findRoots((p) => final(p) - 17.28, 0, 50);
    expect(roots.length).toBe(1);
    expectAnswer('35581-1-7-c', roots[0]);
  });
  it('35581-1-7-d', () => {
    let price = 17.28;
    const r = bisect((q) => 17.28 * (1 + q / 100) * (1 + q / 100) - 27, 0, 100);
    for (let i = 0; i < 2; i += 1) price *= 1 + r / 100;
    expect(price).toBeCloseTo(27, 9);
    expect(((price - x) / x) * 100).toBeCloseTo(-10, 8);
    expectAnswer('35581-1-7-d', r);
  });
});

