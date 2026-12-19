import { describe, expect, it } from 'vitest';
import scenes, {
  compoundBarsState,
  EXP_FNS,
  expPlotState,
  gainTex,
  inDomain,
  lnDomainState,
  logRulerState,
  PERIOD_GAP,
  powerTilesState,
  powerValueTex,
  rootShapeState,
  rulerPos,
  slopeAt,
  texNum,
} from './ch10.ts';

const st = (step: string, t: number, args: Record<string, unknown> = {}) => ({ step, t, args });

describe('chapter 10 helpers', () => {
  it('writes numbers the way the board does', () => {
    expect(texNum(10000)).toBe('10{,}000');
    expect(texNum(1331)).toBe('1331');
    expect(texNum(11664)).toBe('11{,}664');
    expect(texNum(1.1664)).toBe('1.166');
    expect(gainTex(10000, 10800)).toBe('+800');
    expect(gainTex(800, 600)).toBe('-200');
  });

  it('knows its functions', () => {
    expect(EXP_FNS.f10a.f(0)).toBeCloseTo(0);
    expect(EXP_FNS.f10a.f(Math.log(2))).toBeCloseTo(0);
    expect(EXP_FNS.tquad.f(2)).toBe(0);
    expect(Number.isNaN(EXP_FNS.ln.f(-1))).toBe(true);
    expect(EXP_FNS.drug2.f(6)).toBeCloseTo(252.4, 1);
    // the two towns meet after about 7.7 years
    expect(EXP_FNS.townA.f(7.7)).toBeCloseTo(EXP_FNS.townB.f(7.7), 0);
    // eˣ is its own slope
    expect(slopeAt('exp', 1)).toBeCloseTo(Math.E, 4);
  });

  it('places values on a log ruler', () => {
    expect(rulerPos(2, 4, 1)).toBe(0);
    expect(rulerPos(2, 4, 16)).toBeCloseTo(1);
    expect(rulerPos(2, 4, 8)).toBeCloseTo(0.75);
    expect(rulerPos(2, 4, 10) * 4).toBeCloseTo(3.32, 2);
  });

  it('writes powers of the ladder', () => {
    expect(powerValueTex(2, 3)).toBe('8');
    expect(powerValueTex(2, 0)).toBe('1');
    expect(powerValueTex(2, -3)).toBe('\\tfrac{1}{8}');
  });
});

describe('expPlot state', () => {
  it('collects curves, points and lines, and a reset empties it', () => {
    const s = expPlotState({}, [st('curve', 1, { fn: 'exp', label: 'e^x' }), st('point', 2, { x: 0, y: 1, label: '(0,1)' }), st('hline', 3, { v: 0 }), st('mirror', 4)]);
    expect(s.curves).toEqual([expect.objectContaining({ fn: 'exp', tex: 'e^x', role: 'data', t: 1 })]);
    expect(s.points[0]).toMatchObject({ x: 0, y: 1, tex: '(0,1)', t: 2 });
    expect(s.hlines[0]).toMatchObject({ v: 0, dashed: true });
    expect(s.mirror).toBe(4);
    expect(expPlotState({}, [st('curve', 1, { fn: 'exp' }), st('reset', 2)]).curves).toEqual([]);
  });

  it('drops from a curve to the axis', () => {
    const s = expPlotState({}, [st('drop', 5, { fn: 'deposit', x: 9, label: '9' })]);
    expect(s.points[0].y).toBeCloseTo(10000 * 1.08 ** 9);
    expect(s.segments[0]).toMatchObject({ x1: 9, x2: 9, y2: 0, dashed: true, tex: '9', delay: 0.3 });
  });

  it('adds periods one after another, keeping the earlier marks', () => {
    const s = expPlotState({}, [st('periods', 1, { T: 10, n: 1, y0: 1 }), st('periods', 4, { T: 10, n: 3, y0: 1, ylabels: ['a', 'b', 'c'] })]);
    expect(s.periods.map((p) => [p.k, p.x, p.y, p.t, p.delay])).toEqual([
      [1, 10, 0.5, 1, 0],
      [2, 20, 0.25, 4, 0],
      [3, 30, 0.125, 4, PERIOD_GAP],
    ]);
    expect(s.periods[2].ylabel).toBe('c');
  });
});

describe('powerTiles and rootShape state', () => {
  it('keeps the product, the ladder and the marks', () => {
    const s = powerTilesState({}, [st('product', 1, { a: 3, b: 4 }), st('ladder', 2), st('mark', 3, { n: 0 }), st('mark', 4, { n: -3, role: 'result' })]);
    expect(s.product).toEqual({ a: 3, b: 4, t: 1 });
    expect(s.ladder).toEqual({ from: 3, to: -3, t: 2 });
    expect(s.marks).toEqual([
      { n: 0, role: 'accent', t: 3 },
      { n: -3, role: 'result', t: 4 },
    ]);
  });

  it('remembers when each part of the shapes appeared', () => {
    expect(rootShapeState([st('cube', 1), st('edge', 2), st('cube', 3), st('flip', 4)])).toEqual({ cube: 1, edge: 2, flip: 4 });
  });
});

describe('logRuler state', () => {
  it('hops from 1, and a rescale starts a new ruler', () => {
    const s = logRulerState({ base: 2, n: 4 }, [st('hops', 1, { count: 3 }), st('result', 2, { tex: '\\log_2 8 = 3' })], 0);
    expect(s.hops.map((h) => [h.k, h.label, h.delay])).toEqual([
      [1, '\\times 2', 0],
      [2, '\\times 2', 0.55],
      [3, '\\times 2', 1.1],
    ]);
    expect(s.result?.tex).toBe('\\log_2 8 = 3');
    const r = logRulerState({ base: 2, n: 4 }, [st('hops', 1, { count: 3 }), st('rescale', 5, { base: 10, n: 3 })], 0);
    expect(r).toMatchObject({ base: 10, n: 3, since: 5, hops: [], values: [], measures: [] });
  });

  it('keeps values and measures', () => {
    const s = logRulerState({ base: 10, n: 2 }, [st('measure', 1, { from: 1, to: 50, label: '\\log 50' }), st('measure', 1, { from: 50, to: 100, label: '\\log 2', delay: 0.8 }), st('value', 2, { v: 50 })], 0);
    expect(s.measures.map((m) => [m.from, m.to, m.delay])).toEqual([
      [1, 50, 0],
      [50, 100, 0.8],
    ]);
    expect(s.values[0]).toMatchObject({ v: 50, label: '50' });
  });
});

describe('lnDomain state', () => {
  it('judges candidates against the domain', () => {
    const s = lnDomainState([st('domain', 1, { parts: [[2, null]] }), st('candidate', 2, { values: [3, -1], labels: ['3', '-1'] }), st('judge', 3)]);
    expect(s.parts).toEqual([{ lo: 2, hi: null }]);
    expect(s.candidates.map((c) => [c.v, c.ok, c.delay])).toEqual([
      [3, true, 0],
      [-1, false, 0.4],
    ]);
    expect(s.judged).toBe(3);
  });

  it('handles a domain in two parts (open ends)', () => {
    const parts = [
      { lo: null, hi: -2 },
      { lo: 2, hi: null },
    ];
    expect(inDomain(parts, Math.sqrt(5))).toBe(true);
    expect(inDomain(parts, -Math.sqrt(5))).toBe(true);
    expect(inDomain(parts, 2)).toBe(false);
    expect(inDomain(parts, 0)).toBe(false);
  });
});

describe('compoundBars state', () => {
  it('grows bars one after another, with the factor between them', () => {
    const s = compoundBarsState([st('bars', 1, { values: [10000, 10800, 11664], factor: '\\times 1.08' })]);
    expect(s.bars.map((b) => [b.v, b.label, b.delay])).toEqual([
      [10000, '10{,}000', 0],
      [10800, '10{,}800', 0.45],
      [11664, '11{,}664', 0.9],
    ]);
    expect(s.factors.map((f) => [f.k, f.tex])).toEqual([
      [1, '\\times 1.08'],
      [2, '\\times 1.08'],
    ]);
  });

  it('appends a second stage and relabels', () => {
    const s = compoundBarsState([
      st('bars', 1, { values: [1000, 1100], labels: ['?', ''], factors: ['\\times q'] }),
      st('bars', 2, { values: [880], append: true, factors: ['\\times 0.8'], roles: ['error'] }),
      st('labels', 3, { labels: ['1{,}000'], factors: ['\\times 1.1'] }),
      st('span', 4, { from: 0, to: 2, label: 'x' }),
    ]);
    expect(s.bars.map((b) => [b.label, b.labelT, b.role])).toEqual([
      ['1{,}000', 3, 'data'],
      ['', 1, 'data'],
      ['880', 2, 'error'],
    ]);
    expect(s.factors.map((f) => [f.k, f.tex, f.t])).toEqual([
      [2, '\\times 0.8', 2],
      [1, '\\times 1.1', 3],
    ]);
    expect(s.spans[0]).toMatchObject({ from: 0, to: 2, label: 'x' });
    // a new chart starts over
    expect(compoundBarsState([st('bars', 1, { values: [1, 2] }), st('bars', 2, { values: [5] })]).bars).toHaveLength(1);
  });
});

describe('chapter 10 scene definitions', () => {
  it('describes every step of every scene', () => {
    for (const def of Object.values(scenes)) {
      expect(typeof def.describe({})).toBe('string');
      for (const step of Object.values(def.steps)) expect(typeof step({})).toBe('string');
    }
  });
});
