import { describe, expect, it } from 'vitest';
import type { SceneStep } from '../board/model.ts';
import { beadsState, chainState, divBlocksState, dominoesState, DOMINO_GAP, layerCells, oddSquareState, seqMapState, skipRuleState } from './ch1.ts';
import { SCENE_DEFS } from './index.ts';

const step = (name: string, t: number, args: Record<string, unknown> = {}): SceneStep => ({ step: name, t, args });

describe('chapter 1 (1ג/1ד) scene definitions', () => {
  it('registers every new scene with its steps', () => {
    for (const name of ['recurChain', 'seqMap', 'skipRule', 'beads', 'dominoes', 'oddSquare', 'divBlocks']) expect(SCENE_DEFS[name], name).toBeDefined();
    expect(Object.keys(SCENE_DEFS.dominoes.steps)).toEqual(['fall', 'knock', 'all', 'tag', 'reset']);
  });
  it('keeps the 1א/1ב scenes', () => {
    for (const name of ['slots', 'numberLine', 'gaussPairs', 'termRow', 'termBars', 'shiftSum', 'halves', 'bounce']) expect(SCENE_DEFS[name], name).toBeDefined();
  });
});

describe('chainState', () => {
  const props = { values: [5, 7, 11, 19], rule: '\\times 2 - 3' };
  it('builds the terms one by one, each with an arrow from the one before', () => {
    const s = chainState(props, [step('next', 1, { upto: 1 }), step('next', 2, { upto: 3 })]);
    expect(s.shown.map((x) => x.i)).toEqual([1, 2, 3]);
    expect(s.arcs.map((a) => a.i)).toEqual([1, 2]);
    // within a step, each new term waits for its arrow
    expect(s.shown[2].delay).toBeGreaterThan(s.shown[1].delay);
    expect(s.items[0]).toEqual({ tex: '5', name: 'a_{1}', gap: false });
  });
  it('computes the differences between neighbours shown so far', () => {
    const s = chainState(props, [step('next', 1, { upto: 4 }), step('diffs', 2)]);
    expect(s.diffs?.labels).toEqual(['+2', '+4', '+8']);
  });
  it('shifts every term into a second row', () => {
    const s = chainState(props, [step('next', 1, { upto: 4 }), step('shift', 2, { by: -3, name: 'b_n' })]);
    expect(s.shift?.values).toEqual(['2', '4', '8', '16']);
  });
  it('adds checks one at a time', () => {
    const s = chainState(props, [step('check', 1, { upto: 1 }), step('check', 2, { upto: 3 })]);
    expect(s.checks.map((c) => [c.i, c.t])).toEqual([[1, 1], [2, 2], [3, 2]]);
  });
  it('skips arrows next to a gap, and highlights the bridge', () => {
    const s = chainState({ labels: ['a_1', '\\cdots', 'a_k', 'a_{k+1}'] }, [step('next', 1, { upto: 3 }), step('next', 2, { upto: 4 }), step('bridge', 3, { i: 3 })]);
    expect(s.items[1].gap).toBe(true);
    expect(s.arcs).toEqual([{ i: 3, t: 2, delay: 0, hi: 3 }]);
  });
  it('replaces a label under the same term', () => {
    const s = chainState({ labels: ['a_1'] }, [step('below', 1, { i: 1, tex: 'x' }), step('below', 2, { i: 1, tex: 'y', role: 'result' })]);
    expect(s.below).toEqual([{ i: 1, tex: 'y', role: 'result', t: 2 }]);
  });
});

describe('seqMapState', () => {
  it('a new top row clears the mapped row', () => {
    const s = seqMapState([step('top', 1, { values: ['1', '10'], step: '\\times 10' }), step('map', 2, { label: '\\log', values: ['0', '1'] }), step('top', 3, { values: [1, 3] })]);
    expect(s.top).toEqual({ values: ['1', '3'], step: undefined, t: 3 });
    expect(s.map).toBeUndefined();
  });
});

describe('skipRuleState', () => {
  it('records when each part happened', () => {
    expect(skipRuleState([step('first', 1), step('cancel', 3)])).toEqual({ first: 1, cancel: 3 });
  });
});

describe('beadsState', () => {
  it('puts values on odd or even places, and lights pairs incrementally', () => {
    const s = beadsState({ count: 6 }, [
      step('values', 1, { parity: 'odd', values: [2, 6, 10] }),
      step('values', 2, { parity: 'even', values: [5, 9, 13] }),
      step('pairs', 3, { upto: 1, sums: [7, 15, 23] }),
      step('pairs', 4, { upto: 3, sums: [7, 15, 23] }),
    ]);
    expect([...s.values.entries()].sort((a, b) => a[0] - b[0]).map(([k, v]) => [k, v.value])).toEqual([[1, 2], [2, 5], [3, 6], [4, 9], [5, 10], [6, 13]]);
    expect(s.pairs.map((p) => [p.j, p.sum, p.t])).toEqual([[0, 7, 3], [1, 15, 4], [2, 23, 4]]);
  });
});

describe('dominoesState', () => {
  const labels = ['1', '2', '3', '\\cdots', 'k', 'k+1', '\\cdots'];
  it('lets the rest fall in a chain after the ones already down, skipping gaps', () => {
    const s = dominoesState({ labels }, [step('fall', 1, { i: 1, role: 'accent' }), step('all', 5)]);
    expect(s.falls.get(1)).toEqual({ t: 1, delay: 0, role: 'accent' });
    expect([...s.falls.keys()].sort()).toEqual([1, 2, 3, 5, 6]);
    expect(s.falls.get(6)?.delay).toBeCloseTo(3 * DOMINO_GAP);
    expect(s.falls.has(4)).toBe(false);
  });
  it('defaults to eight dominoes, and reset stands them up again', () => {
    const s = dominoesState({}, [step('fall', 1, { i: 2 }), step('knock', 1, { i: 2 }), step('reset', 2)]);
    expect(s.labels).toHaveLength(8);
    expect(s.falls.size + s.knocks.length).toBe(0);
  });
});

describe('oddSquare', () => {
  it('layer m has 2m − 1 cells forming an L', () => {
    for (let m = 1; m <= 5; m += 1) expect(layerCells(m)).toHaveLength(2 * m - 1);
    expect(layerCells(2)).toEqual([[0, 1], [1, 1], [1, 0]]);
  });
  it('adds layers up to the asked one, never past the square', () => {
    const s = oddSquareState({ n: 5 }, [step('layers', 1, { upto: 2 }), step('layers', 2, { upto: 9 }), step('block', 3, { k: 4 })]);
    expect(s.layers.map((l) => l.m)).toEqual([1, 2, 3, 4, 5]);
    expect(s.block).toEqual({ k: 4, t: 3 });
  });
});

describe('divBlocksState', () => {
  it('reveals groups and their braces in order', () => {
    const props = { whole: '7^{k+1} - 1', groups: [{ tex: '7^k - 1', count: 7, w: 60, brace: 'x' }, { tex: '6', w: 56 }] };
    const s = divBlocksState(props, [step('piece', 1, { upto: 1 }), step('piece', 2, { upto: 2 }), step('brace', 3, { g: 1 }), step('check', 4, { text: 'ok' })]);
    expect(s.groups.map((g) => g.count * g.w)).toEqual([420, 56]);
    expect(s.shown).toEqual([{ g: 1, t: 1 }, { g: 2, t: 2 }]);
    expect(s.braces).toEqual([{ g: 1, t: 3 }]);
    expect(s.check).toEqual({ text: 'ok', t: 4 });
  });
});
