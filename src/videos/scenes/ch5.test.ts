import { describe, expect, it } from 'vitest';
import type { SceneStep } from '../board/model.ts';
import { complexState, COMPLEX_SCENES, foilGridState, gaussState, iCycleState, parabolaState, partsMatchState, planeMap } from './ch5.ts';
import { SCENE_DEFS } from './index.ts';

const step = (name: string, t: number, args: Record<string, unknown> = {}): SceneStep => ({ step: name, t, args });

describe('chapter 5 scene definitions', () => {
  it('registers every scene with its steps', () => {
    for (const name of ['gaussPlane', 'iCycle', 'foilGrid', 'partsMatch', 'parabolaNoRoots']) {
      expect(SCENE_DEFS[name], name).toBeDefined();
      expect(COMPLEX_SCENES).toContain(name);
    }
    for (const s of ['point', 'mirror', 'legs', 'arc', 'roots', 'polygon', 'chain', 'powers', 'circle', 'half', 'dim', 'reset']) expect(SCENE_DEFS.gaussPlane.steps[s], s).toBeDefined();
    expect(Object.keys(SCENE_DEFS.iCycle.steps)).toEqual(['power', 'cycle', 'land']);
  });
});

describe('planeMap', () => {
  it('keeps one unit the same length on both axes, and puts y up', () => {
    const m = planeMap({ x: [-5, 5], y: [-4, 4] });
    expect(m.kx).toBe(m.ky);
    expect(m.X(1) - m.X(0)).toBeCloseTo(m.Y(0) - m.Y(1));
    expect(m.Y(1)).toBeLessThan(m.Y(0));
  });
  it('stretches the axes apart when the aspect is free', () => {
    const m = planeMap({ x: [-1, 6], y: [-6, 15], aspect: 'free' });
    expect(m.kx).not.toBeCloseTo(m.ky);
  });
});

describe('gaussState', () => {
  const props = { x: [-3, 3], y: [-3, 3] };
  const m = planeMap(props);
  const base = gaussState(props, []).length;
  const dots = (s: ReturnType<typeof gaussState>) => s.filter((p) => p.kind === 'dot');

  it('places n roots on a circle, equally spaced from the start angle', () => {
    const s = gaussState(props, [step('roots', 1, { n: 3, r: 2, start: 30 })]);
    const d = dots(s);
    expect(d).toHaveLength(3);
    const want = [30, 150, 270].map((deg) => [m.X(2 * Math.cos((deg * Math.PI) / 180)), m.Y(2 * Math.sin((deg * Math.PI) / 180))]);
    d.forEach((p, k) => {
      expect(p.x).toBeCloseTo(want[k][0]);
      expect(p.y).toBeCloseTo(want[k][1]);
    });
  });

  it('a polygon through the roots uses only the newest set', () => {
    const s = gaussState(props, [step('roots', 1, { n: 6, r: 2 }), step('reset', 2), step('roots', 3, { n: 3, r: 2 }), step('polygon', 4)]);
    const poly = s.filter((p) => p.kind === 'line' && p.t === 4);
    expect(poly).toHaveLength(1);
    expect(poly[0].d?.split('L')).toHaveLength(3);
  });

  it('mirrors a point in the real axis (conjugate) and through the origin (−z), sliding from the point', () => {
    const s = gaussState(props, [step('point', 1, { name: 'z', at: [2, 1] }), step('mirror', 2, { of: 'z', name: 'zb' }), step('mirror', 3, { of: 'z', kind: 'neg', name: 'nz' })]);
    const [z, zb, nz] = dots(s);
    expect(zb.x).toBeCloseTo(z.x!);
    expect(zb.y).toBeCloseTo(m.Y(-1));
    expect(zb.move).toEqual({ dx: z.x! - zb.x!, dy: z.y! - zb.y! });
    expect(nz.x).toBeCloseTo(m.X(-2));
    expect(nz.y).toBeCloseTo(m.Y(-1));
  });

  it('walks the roots head to tail back to the start', () => {
    const s = gaussState(props, [step('roots', 1, { n: 4, r: 1 }), step('chain', 2, { of: ['z0', 'z1', 'z2', 'z3'] })]);
    const end = s.filter((p) => p.kind === 'dot' && p.t === 2);
    expect(end).toHaveLength(1);
    expect(end[0].x).toBeCloseTo(m.X(0));
    expect(end[0].y).toBeCloseTo(m.Y(0));
  });

  it('spirals the powers out: z^k at k times the angle, r^k from the origin', () => {
    const s = gaussState({ x: [-6, 18], y: [-10, 4] }, [step('powers', 1, { r: Math.SQRT2, deg: 45, upto: 8 })]);
    const last = dots(s).at(-1)!;
    const m2 = planeMap({ x: [-6, 18], y: [-10, 4] });
    expect(last.x).toBeCloseTo(m2.X(16), 3);
    expect(last.y).toBeCloseTo(m2.Y(0), 3);
  });

  it('dims (all, or one group) and resets back to the bare axes', () => {
    const steps = [step('point', 1, { name: 'a', at: [1, 1], group: 'e1' }), step('point', 2, { name: 'b', at: [-1, 1], group: 'e2' })];
    const some = gaussState(props, [...steps, step('dim', 3, { only: 'e1' })]);
    expect(some.filter((p) => p.dim).every((p) => p.group === 'e1')).toBe(true);
    expect(some.some((p) => p.group === 'e2' && p.dim)).toBe(false);
    const all = gaussState(props, [...steps, step('dim', 3)]);
    expect(all.slice(base).every((p) => p.dim)).toBe(true);
    expect(gaussState(props, [...steps, step('reset', 3)])).toHaveLength(base);
  });
});

describe('iCycleState', () => {
  it('lights the powers one by one, with a ×i hop before each after the first', () => {
    const one = iCycleState({}, [step('power', 1, { upto: 1 })]);
    const four = iCycleState({}, [step('power', 1, { upto: 4 })]);
    const values = four.filter((p) => p.kind === 'label' && ['i', '-1', '-i', '1'].includes(p.tex ?? '')).map((p) => p.tex);
    expect(values).toEqual(['i', '-1', '-i', '1']);
    expect(four.filter((p) => p.tex === '\\times i')).toHaveLength(3);
    expect(four.length).toBeGreaterThan(one.length);
  });
  it('lands on the remainder, and says it', () => {
    const s = iCycleState({}, [step('power', 1, { upto: 4 }), step('cycle', 2), step('land', 3, { rem: 3 })]);
    expect(s.some((p) => p.text === 'שארית 3')).toBe(true);
    expect(s.filter((p) => p.tex === 'i^{5} = i').every((p) => p.dim)).toBe(true);
  });
});

describe('foilGridState', () => {
  const props = { rows: ['2', '3i'], cols: ['1', '-4i'], cells: ['2', '-8i', '3i', '-12i^2'] };
  it('fills the cells in order, flips i² and sums', () => {
    const s = foilGridState(props, [step('cell', 1, { upto: 4, gap: 0.2 }), step('flip', 2, { n: 4, tex: '+12' }), step('sum', 3, { tex: '= 14 - 5i' })]);
    const cells = s.filter((p) => p.group?.startsWith('c'));
    expect(cells.map((p) => p.tex)).toEqual(['2', '-8i', '3i', '-12i^2']);
    expect(cells.map((p) => p.delay)).toEqual([0, 0.2, 0.4, 0.6].map((d) => expect.closeTo(d)));
    expect(s.some((p) => p.tex === '+12' && p.t === 2)).toBe(true);
    expect(s.some((p) => p.tex === '= 14 - 5i')).toBe(true);
  });
  it('a set step starts a new table', () => {
    const s = foilGridState(props, [step('cell', 1, { upto: 4 }), step('set', 2, { rows: ['a', 'bi'], cols: ['a', '-bi'], cells: ['a^2', '-abi', 'abi', '-b^2i^2'] })]);
    expect(s.some((p) => p.tex === '-8i')).toBe(false);
    expect(s.some((p) => p.tex === 'bi')).toBe(true);
  });
});

describe('partsMatchState and parabolaState', () => {
  it('matches real with real and imaginary with imaginary', () => {
    const s = partsMatchState({}, [step('sides', 1, { left: ['3a', '+bi'], right: ['6', '-3i'] }), step('re', 2, { tex: '3a = 6' }), step('im', 3, { tex: 'b = -3' })]);
    expect(s.filter((p) => p.text === 'ממשי')).toHaveLength(2);
    expect(s.filter((p) => p.text === 'מדומה')).toHaveLength(2);
    expect(s.some((p) => p.tex === '3a = 6' && p.role === 'data')).toBe(true);
  });
  it('draws a parabola above the axis, then its complex roots', () => {
    const s = parabolaState({}, [step('graph', 1), step('miss', 2), step('roots', 3), step('conj', 4)]);
    expect(s.some((p) => p.tex === 'x = 2 \\pm 3i')).toBe(true);
    expect(complexState('parabolaNoRoots', {}, [step('graph', 1)]).length).toBeGreaterThan(0);
  });
});
