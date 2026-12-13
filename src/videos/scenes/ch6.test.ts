import { describe, expect, it } from 'vitest';
import scenes, { calcPlotState, compileExpr, slopeAt, ticks, val } from './ch6.ts';

const step = (s: string, args: Record<string, unknown>, t: number) => ({ step: s, args, t });

describe('compileExpr', () => {
  const at = (src: string, x: number) => compileExpr(src)(x);
  it('reads polynomials with implicit products and powers', () => {
    expect(at('x^3 - 3x^2 - 9x + 5', -1)).toBe(10);
    expect(at('x^3 - 3x^2 - 9x + 5', 3)).toBe(-22);
    expect(at('2(x+1)', 2)).toBe(6);
    expect(at('-x^2', 3)).toBe(-9);
    expect(at('2^-1', 0)).toBe(0.5);
    expect(at('2^3^2', 0)).toBe(512);
  });
  it('knows functions and constants', () => {
    expect(at('sin(pi/2)', 0)).toBeCloseTo(1);
    expect(at('x e^x', -1)).toBeCloseTo(-1 / Math.E);
    expect(at('ln(x)/x', Math.E)).toBeCloseTo(1 / Math.E);
    expect(at('e^(-x^2)', 0)).toBe(1);
    expect(at('x sqrt(4 - x^2)', Math.SQRT2)).toBeCloseTo(2);
    expect(at('sin(x)^2', Math.PI / 2)).toBeCloseTo(1);
    expect(at('x + 2cos(x)', 0)).toBe(2);
    expect(at('x^2/(x-1)', 2)).toBe(4);
  });
  it('rejects what it cannot read', () => {
    expect(() => compileExpr('x +')).toThrow();
    expect(() => compileExpr('sin x')).toThrow();
    expect(() => compileExpr('foo(x)')).toThrow();
    expect(() => compileExpr('(x')).toThrow();
    expect(() => compileExpr('x $ 2')).toThrow();
  });
  it('turns number arguments and ticks into numbers', () => {
    expect(val('pi/2')).toBeCloseTo(Math.PI / 2);
    expect(val(3)).toBe(3);
    expect(val(undefined, 7)).toBe(7);
    expect(ticks([1, ['pi', '\\pi']])).toEqual([
      { v: 1, tex: '1' },
      { v: Math.PI, tex: '\\pi' },
    ]);
  });
  it('measures slopes', () => {
    expect(slopeAt(compileExpr('x^3 - 2x'), 1)).toBeCloseTo(1);
    expect(slopeAt(compileExpr('e^x'), 1)).toBeCloseTo(Math.E);
  });
});

describe('calcPlotState', () => {
  it('puts points on curves and tangents with their slope', () => {
    const s = calcPlotState({ x: [-3, 3], y: [-3, 3] }, [step('curve', { id: 'f', f: 'x^3 - 2x' }, 1), step('point', { on: 'f', x: 1 }, 2), step('tangent', { on: 'f', x: 1 }, 3)]);
    const p = s.els[1];
    expect(p.kind === 'point' && p.y).toBe(-1);
    const tg = s.els[2];
    expect(tg.kind === 'tangent' && tg.m).toBeCloseTo(1);
  });
  it('lets a new tangent on the same curve replace the old one', () => {
    const s = calcPlotState({}, [step('curve', { id: 'f', f: 'x^2' }, 1), step('tangent', { on: 'f', x: 1 }, 2), step('slide', { on: 'f', from: 1, to: -1 }, 5), step('tangent', { on: 'f', x: 0 }, 9)]);
    expect(s.els.map((e) => e.gone)).toEqual([undefined, 5, 9, undefined]);
  });
  it('builds a sign table and lights the curve over each interval', () => {
    const s = calcPlotState({ x: [-3, 5], table: true }, [
      step('curve', { id: 'f', f: 'x^3 - 3x^2 - 9x + 5' }, 1),
      step('table', { at: [-1, 3] }, 2),
      step('sign', { i: 0, s: '+', on: 'f' }, 3),
      step('sign', { i: 1, s: '-', on: 'f' }, 4),
    ]);
    expect(s.hasTable).toBe(true);
    expect(s.table?.cells.map((c) => c.sign)).toEqual(['+', '-']);
    const glows = s.els.filter((e) => e.kind === 'glow');
    expect(glows.map((g) => g.kind === 'glow' && [g.from, g.to, g.role])).toEqual([
      [-3, -1, 'accent'],
      [-1, 3, 'error'],
    ]);
  });
  it('clears everything drawn on a reset, but keeps the axes', () => {
    const s = calcPlotState({}, [step('curve', { f: 'x' }, 1), step('table', { at: [0] }, 1), step('reset', {}, 4), step('curve', { f: 'x^2' }, 5)]);
    expect(s.axes).toBe(true);
    expect(s.table).toBeUndefined();
    expect(s.els.map((e) => e.gone)).toEqual([4, undefined]);
  });
  it('reads areas between curves by id', () => {
    const s = calcPlotState({}, [step('curve', { id: 'l', f: '2x' }, 1), step('curve', { id: 'p', f: 'x^2' }, 1), step('area', { on: 'l', under: 'p', from: 0, to: 2 }, 2)]);
    const a = s.els[2];
    expect(a.kind === 'area' && [a.f, a.g]).toEqual(['2x', 'x^2']);
  });
  it('describes every step for the table', () => {
    const def = scenes.calcPlot;
    for (const [name, text] of Object.entries(def.steps)) expect(typeof text({ f: 'x', x: 1, from: 0, to: 1, at: [0], a: [0, 0], b: [1, 1], i: 0, s: '+' }), name).toBe('string');
  });
});

describe('calcPlotState: names', () => {
  it('hides named elements', () => {
    const s = calcPlotState({ axes: false }, [step('label', { name: 'a', tex: 'x^3', at: [0, 0] }, 1), step('label', { tex: '3', at: [-1, 0], from: [40, -30] }, 2), step('hide', { names: ['a'] }, 2)]);
    expect(s.els.map((e) => e.gone)).toEqual([2, undefined]);
    const l = s.els[1];
    expect(l.kind === 'label' && l.from).toEqual([40, -30]);
  });
});
