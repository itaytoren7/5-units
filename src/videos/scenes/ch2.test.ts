import { describe, expect, it } from 'vitest';
import type { SceneStep } from '../board/model.ts';
import {
  alternateState,
  arrangements,
  atLeastState,
  bagCounts,
  ballBagState,
  bernoulliRowsState,
  binomBarsState,
  binomPmf,
  choose,
  dieState,
  firstN,
  fmtProb,
  iconGroups,
  probTreeState,
  tableState,
  treeLayout,
  vennState,
} from './ch2.ts';
import scenes from './ch2.ts';

const steps = (...list: [string, Record<string, unknown>?][]): SceneStep[] => list.map(([step, args], i) => ({ step, args: args ?? {}, t: i + 1 }));

describe('dieEvents', () => {
  it('keeps events in rows and frames their intersection', () => {
    const s = dieState(steps(['faces'], ['event', { name: 'A', set: [2, 4, 6] }], ['event', { name: 'B', set: [1, 2, 3, 4], role: 'accent' }], ['both']));
    expect(s.events.map((e) => [e.name, e.row, e.role])).toEqual([
      ['A', 0, 'data'],
      ['B', 1, 'accent'],
    ]);
    expect(s.both?.set).toEqual([2, 4]);
  });
  it('puts marks on the scale and resets', () => {
    const s = dieState(steps(['scale'], ['mark', { value: 1.2, label: '1.2', role: 'error' }], ['mark', { value: 0, label: 'x', below: true }]));
    expect(s.marks.map((m) => [m.value, m.below])).toEqual([
      [1.2, false],
      [0, true],
    ]);
    expect(dieState(steps(['event', { name: 'A', set: [1] }], ['reset'])).events).toEqual([]);
  });
});

describe('vennSets', () => {
  it('remembers when each step happened', () => {
    const s = vennState({ two: true }, steps(['space'], ['a'], ['b'], ['twice']));
    expect(s).toMatchObject({ two: true, space: 1, a: 2, b: 3, twice: 4 });
    expect(s.apart).toBeUndefined();
  });
});

describe('probTree', () => {
  const branches = [
    { id: 'R', label: 'אדום', p: '\\tfrac58', kids: [{ id: 'R', label: 'אדום', p: '\\tfrac47' }, { id: 'B', label: 'כחול', p: '\\tfrac37' }] },
    { id: 'B', label: 'כחול', p: '\\tfrac38', kids: [{ id: 'R', label: 'אדום', p: '\\tfrac57' }, { id: 'B', label: 'כחול', p: '\\tfrac27' }] },
  ];
  it('lays out leaves in a row inside the frame, each parent over its kids', () => {
    const { nodes } = treeLayout(branches);
    const leaves = nodes.filter((n) => n.depth === 2);
    expect(leaves.map((n) => n.key)).toEqual(['R.R', 'R.B', 'B.R', 'B.B']);
    for (const n of nodes) expect(n.x).toBeGreaterThan(40), expect(n.x).toBeLessThan(520);
    const r = nodes.find((n) => n.key === 'R')!;
    expect(r.x).toBeCloseTo((leaves[0].x + leaves[1].x) / 2);
  });
  it('grows the stages, lights paths and keeps one value per path', () => {
    const s = probTreeState(
      { branches },
      steps(['grow', { level: 1 }], ['grow', { level: 2, from: 'R' }], ['grow', { level: 2 }], ['path', { path: 'R.R', value: 'a' }], ['path', { path: 'R.R', value: 'b', role: 'accent' }], ['sum', { paths: ['R.B', 'B.R'] }], ['given', { leaves: ['R.B'] }]),
    );
    expect(Object.keys(s.grown)).toEqual(['R', 'B', 'R.R', 'R.B', 'B.R', 'B.B']);
    expect(s.grown['R.B']).toEqual({ t: 2, delay: 0.3 });
    expect(s.grown['B.R'].t).toBe(3);
    expect(s.paths).toEqual([{ key: 'R.R', value: 'b', role: 'accent', t: 5 }]);
    expect(s.sum?.keys).toEqual(['R.B', 'B.R']);
    expect(s.given?.keys).toEqual(['R.B']);
  });
  it('places a single kid under its parent', () => {
    const { nodes } = treeLayout([
      { id: 'f', label: 'הוגן', p: '\\tfrac12', kids: [{ id: '3', label: 'x', p: 'y' }] },
      { id: 'z', label: 'מזויף', p: '\\tfrac12', kids: [{ id: '3', label: 'x', p: 'y' }] },
    ]);
    expect(nodes.find((n) => n.key === 'f')!.x).toBe(nodes.find((n) => n.key === 'f.3')!.x);
  });
});

describe('ballBag', () => {
  it('draws a ball of the colour asked and puts it back', () => {
    const s = ballBagState({ red: 5, blue: 3 }, steps(['bag'], ['draw', { color: 'red' }]));
    expect(s.draws).toEqual([{ color: 'red', index: 4, slot: 0, t: 2 }]);
    expect(bagCounts(s)).toEqual({ red: 4, blue: 3 });
    const back = ballBagState({ red: 5, blue: 3 }, steps(['bag'], ['draw', { color: 'red' }], ['back']));
    expect(bagCounts(back)).toEqual({ red: 5, blue: 3 });
    expect(back.draws[0].back).toBe(3);
  });
  it('a second draw takes another ball', () => {
    const s = ballBagState({ red: 5, blue: 3 }, steps(['draw', { color: 'red' }], ['draw', { color: 'red' }]));
    expect(s.draws.map((d) => [d.index, d.slot])).toEqual([
      [4, 0],
      [3, 1],
    ]);
  });
});

describe('alternateWins', () => {
  it('adds rounds up to the one named, at most three', () => {
    const s = alternateState(steps(['round', { n: 1 }], ['round', { n: 3 }], ['round', { n: 9 }], ['factor']));
    expect(s.rounds.map((r) => [r.n, r.t, r.delay])).toEqual([
      [1, 1, 0],
      [2, 2, 0],
      [3, 2, 0.8],
    ]);
    expect(s.factor).toBe(4);
  });
});

describe('twoWayTable', () => {
  it('fills cells, focuses a row, and a ratio keeps the focus', () => {
    const s = tableState(
      steps(['grid'], ['cell', { r: 0, c: 2, value: '0.6', role: 'data' }], ['row', { r: 1 }], ['ratio', { num: [1, 0], den: [1, 2] }]),
    );
    expect(s.cells['0,2']).toMatchObject({ value: '0.6', role: 'data' });
    expect(s.focus).toMatchObject({ kind: 'row', index: 1 });
    expect(s.ratio).toMatchObject({ num: [1, 0], den: [1, 2] });
    const p = tableState(steps(['row', { r: 1 }], ['product', { r: 0, c: 0 }], ['plain']));
    expect(p.focus).toBeUndefined();
    expect(p.product).toBeUndefined();
  });
  it('fill writes the whole table, margins in blue', () => {
    const s = tableState(steps(['fill', { values: [['0.3', '0.3', '0.6'], ['0.12', '0.28', '0.4'], ['0.42', '0.58', '1']] }]));
    expect(Object.keys(s.cells)).toHaveLength(9);
    expect(s.cells['1,1'].role).toBe('text');
    expect(s.cells['2,0'].role).toBe('data');
  });
});

describe('iconArray', () => {
  it('has 20 sick, 19 of them positive, and 98 healthy positives', () => {
    const g = iconGroups();
    expect(g.sick).toHaveLength(20);
    expect(g.sickPositive).toHaveLength(19);
    expect(g.healthyPositive).toHaveLength(98);
    expect(g.healthyPositive.some((i) => g.sick.includes(i))).toBe(false);
    expect(Math.max(...g.healthyPositive)).toBeLessThan(1000);
  });
});

describe('bernoulli', () => {
  it('lists every order of k successes, successes first', () => {
    const a = arrangements(5, 3);
    expect(a).toHaveLength(10);
    expect(a[0]).toBe('HHHMM');
    expect(new Set(a).size).toBe(10);
    expect(a.every((r) => [...r].filter((c) => c === 'H').length === 3)).toBe(true);
  });
  it('the r-th success on trial n: r−1 of n−1, then a success', () => {
    const s = bernoulliRowsState({ n: 5 }, steps(['last', { n: 5, r: 3 }]));
    expect(s.view?.rows).toHaveLength(6);
    expect(s.view?.rows.every((r) => r.endsWith('H') && r.length === 5)).toBe(true);
  });
  it('a fixed order is one path', () => {
    const s = bernoulliRowsState({ n: 5 }, steps(['slots'], ['fixed', { seq: 'mmh' }]));
    expect(s.view).toMatchObject({ kind: 'fixed', rows: ['MMH'], n: 3 });
  });
  it('computes the script numbers', () => {
    expect(choose(5, 3)).toBe(10);
    expect(choose(4, 2)).toBe(6);
    expect(fmtProb(binomPmf(5, 0.7, 3))).toBe('0.3087');
    expect(fmtProb(binomPmf(5, 0.7, 0))).toBe('0.00243');
    expect(fmtProb(binomPmf(5, 0.7, 1))).toBe('0.02835');
    expect(fmtProb(1 - binomPmf(5, 0.7, 0) - binomPmf(5, 0.7, 1))).toBe('0.96922');
  });
});

describe('binomBars', () => {
  it('complement colours the named bars red and the rest green', () => {
    const s = binomBarsState({ n: 5, p: 0.7 }, steps(['bars'], ['complement', { ks: [0] }]));
    expect(s.picks[0].role).toBe('error');
    expect(s.picks[3].role).toBe('accent');
    const r = binomBarsState({ n: 5, p: 0.7 }, steps(['bars'], ['pick', { ks: [3] }], ['world', { ks: [2, 3, 4, 5] }], ['reset']));
    expect(r.picks).toEqual({});
    expect(r.world).toBeUndefined();
  });
});

describe('atLeastOnce', () => {
  it('needs 13 tries for 0.99 when p = 0.3', () => {
    expect(firstN(0.3, 0.99)).toBe(13);
    expect(atLeastState({ p: 0.3 }, steps(['dots'], ['pick'])).pick?.n).toBe(13);
  });
});

describe('definitions', () => {
  it('describes every step of every scene', () => {
    for (const def of Object.values(scenes)) {
      expect(typeof def.describe({})).toBe('string');
      for (const read of Object.values(def.steps)) expect(typeof read({})).toBe('string');
    }
  });
});
