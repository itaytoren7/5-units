/**
 * Independent numeric verification of the word-problem lessons (motion + percentages).
 * Every answer is recomputed by simulating the story: bodies move along a line (or a circular track)
 * leg by leg, meetings are found by root finding on position differences, and unknown speeds / percents
 * are found by bisection on the defining condition of the statement. Percent stories are replayed step by
 * step. No test re-evaluates the closed form written in a solution.
 */
import { describe, expect, it } from 'vitest';
import { findRoots, type RealFn } from '../../problems/verify';
import { wordProblemsContent } from './word-problems';

const ex = (id: string) => Object.values(wordProblemsContent).flatMap((lesson) => lesson.exercises).find((e) => e.id === id)!;

const verified = new Set<string>();

function expectAnswers(id: string, computed: number[], digits = 8) {
  const exercise = ex(id);
  expect(exercise, id).toBeDefined();
  expect(exercise.answers?.length, `${id}: number of answers`).toBe(computed.length);
  computed.forEach((value, index) => expect(exercise.answers![index].value, `${id} answer ${index + 1}`).toBeCloseTo(value, digits));
  verified.add(id);
}

/** The single root of f on [lo, hi]; fails the test if there is none or more than one. */
function uniqueRoot(f: RealFn, lo: number, hi: number, steps = 400): number {
  const roots = findRoots(f, lo, hi, steps);
  expect(roots.length, `expected exactly one root on [${lo}, ${hi}], got ${roots.join(', ')}`).toBe(1);
  return roots[0];
}

// ---------- motion simulation ----------

type Leg = { to: number; speed: number } | { wait: number };

interface Journey {
  /** Position along the road (km or m) at time t. */
  position: RealFn;
  /** Time at which the last leg ends. */
  end: number;
  /** Times at which a leg starts or ends (the position is linear between consecutive breaks). */
  breaks: number[];
}

/** A body that is at `start` until time `t0` and then drives the legs one after another at constant speeds. */
function journey(start: number, t0: number, legs: Leg[]): Journey {
  const segments: Array<{ from: number; until: number; x0: number; x1: number }> = [];
  let time = t0;
  let pos = start;
  const breaks = [t0];
  for (const leg of legs) {
    if ('wait' in leg) {
      segments.push({ from: time, until: time + leg.wait, x0: pos, x1: pos });
      time += leg.wait;
    } else {
      if (!(leg.speed > 0)) throw new Error(`non-positive speed ${leg.speed}`);
      const duration = Math.abs(leg.to - pos) / leg.speed;
      segments.push({ from: time, until: time + duration, x0: pos, x1: leg.to });
      time += duration;
      pos = leg.to;
    }
    breaks.push(time);
  }
  const position = (t: number) => {
    if (t <= t0) return start;
    for (const s of segments) {
      if (t <= s.until) return s.until === s.from ? s.x1 : s.x0 + ((s.x1 - s.x0) * (t - s.from)) / (s.until - s.from);
    }
    return pos;
  };
  return { position, end: time, breaks };
}

/** Travel time of a single leg of length `distance` at `speed`. */
const tripTime = (distance: number, speed: number) => journey(0, 0, [{ to: distance, speed }]).end;

// ---------- percentage simulation ----------

/** Apply successive percentage changes (+ = increase, - = decrease), each to the current value. */
function applyChanges(value: number, percents: number[]): number {
  let current = value;
  for (const p of percents) current += (current * p) / 100;
  return current;
}

describe('word-problems lessons: structure', () => {
  it('has content only for the in-scope lessons, with the requested exercise counts', () => {
    expect(Object.keys(wordProblemsContent).sort()).toEqual(['word-percentages']);
    for (const id of ['word-percentages']) {
      const exercises = wordProblemsContent[id].exercises;
      expect(exercises.length, id).toBe(12);
      expect(exercises.filter((e) => e.difficulty === 1).length, `${id}: warm-ups`).toBeGreaterThanOrEqual(3);
      expect(exercises.filter((e) => e.difficulty === 3).length, `${id}: hard`).toBeGreaterThanOrEqual(3);
      const order = exercises.map((e) => e.difficulty);
      expect(order, `${id}: easy to hard`).toEqual([...order].sort((a, b) => a - b));
    }
    for (const lesson of Object.values(wordProblemsContent)) for (const e of lesson.exercises) expect(e.answers?.length, e.id).toBeGreaterThan(0);
  });
});

describe('word-percentages', () => {
  it('word-percentages-1', () => {
    const final = applyChanges(250, [20, -20]);
    expectAnswers('word-percentages-1', [final, ((250 - final) / 250) * 100]);
  });

  it('word-percentages-2', () => {
    const decrease = ((80 - 60) / 80) * 100;
    const back = uniqueRoot((q) => applyChanges(60, [q]) - 80, 0, 200);
    expectAnswers('word-percentages-2', [decrease, back]);
  });

  it('word-percentages-3', () => {
    const salt = 40 * 0.15;
    let water = 40 - salt;
    water += 10; // adding water leaves the amount of salt unchanged
    expectAnswers('word-percentages-3', [(salt / (salt + water)) * 100]);
  });

  it('word-percentages-4', () => {
    const visitors = (N: number) => (0.6 * N * 35) / 100 + (0.4 * N * 80) / 100;
    // a concrete town of 1000 residents: 600 adults, 400 children
    const sample = 1000;
    const percent = (visitors(sample) / sample) * 100;
    const N = uniqueRoot((n) => visitors(n) - 1060, 1, 1e5);
    expectAnswers('word-percentages-4', [percent, N]);
  });

  it('word-percentages-5', () => {
    const S = uniqueRoot((s) => applyChanges(s, [10, 5, -8]) - 10626, 1, 1e6);
    expectAnswers('word-percentages-5', [S, ((10626 - S) / S) * 100]);
  });

  it('word-percentages-6', () => {
    const p = uniqueRoot((x) => applyChanges(800, [x, -x]) - 782, 0.001, 99.9);
    expectAnswers('word-percentages-6', [p]);
  });

  it('word-percentages-7', () => {
    const p = uniqueRoot((x) => applyChanges(100, [x, x + 10]) - applyChanges(100, [32]), 0, 100);
    expectAnswers('word-percentages-7', [p]);
  });

  it('word-percentages-8', () => {
    const storeA = applyChanges(600, [-25]);
    const storeB = applyChanges(600, [-15, -10]);
    expect(storeA).toBeLessThan(storeB);
    const checkout = uniqueRoot((q) => applyChanges(600, [-15, -q]) - storeA, 0, 100);
    expectAnswers('word-percentages-8', [storeB - storeA, ((600 - storeB) / 600) * 100, checkout]);
  });

  it('word-percentages-9', () => {
    const newTime = applyChanges(2.5, [-20]);
    const oldSpeed = uniqueRoot((v) => tripTime(300, v) - 2.5, 1, 1000);
    const newSpeed = uniqueRoot((v) => tripTime(300, v) - newTime, 1, 1000);
    expectAnswers('word-percentages-9', [newSpeed, ((newSpeed - oldSpeed) / oldSpeed) * 100]);
  });

  it('word-percentages-10', () => {
    const V = 50;
    const pourAndRefill = (x: number) => {
      let concentrate = V;
      let water = 0;
      for (let round = 0; round < 2; round += 1) {
        const total = concentrate + water;
        concentrate -= (x * concentrate) / total;
        water -= (x * water) / total;
        water += x;
      }
      return concentrate;
    };
    const x = uniqueRoot((s) => pourAndRefill(s) / V - 0.64, 0.001, V - 0.001);
    expectAnswers('word-percentages-10', [x, V - pourAndRefill(x)]);
  });

  it('word-percentages-11', () => {
    const price = (p: number) => applyChanges(50, [p]);
    const items = (p: number) => applyChanges(120, [-2 * p]);
    const revenue = (p: number) => price(p) * items(p);
    // the number of items stays positive only for p < 50
    const p = uniqueRoot((x) => revenue(x) - applyChanges(revenue(0), [-12]), 0, 49.9);
    expectAnswers('word-percentages-11', [p, price(p), items(p)]);
  });

  it('word-percentages-12', () => {
    const timeDecrease = (distance: number, speed: number, p: number) => {
      const before = tripTime(distance, speed);
      return ((before - tripTime(distance, applyChanges(speed, [p]))) / before) * 100;
    };
    const p = uniqueRoot((x) => timeDecrease(210, 70, x) - (x - 5), 0, 200);
    // the answer does not depend on the trip: another distance and speed give the same p
    expect(uniqueRoot((x) => timeDecrease(100, 50, x) - (x - 5), 0, 200)).toBeCloseTo(p, 9);
    const saved = (tripTime(210, 70) - tripTime(210, applyChanges(70, [p]))) * 60;
    expectAnswers('word-percentages-12', [p, saved]);
  });
});

describe('word-problems lessons: coverage', () => {
  it('every exercise with answers was verified above', () => {
    const ids = Object.values(wordProblemsContent).flatMap((lesson) => lesson.exercises).filter((e) => e.answers).map((e) => e.id);
    expect(ids.filter((id) => !verified.has(id))).toEqual([]);
  });
});
