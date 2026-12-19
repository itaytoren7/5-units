import { describe, expect, it } from 'vitest';
import { arcPoints, boxVertices, dot, len, projector, resolvePoint, rightMark, sub, vecState, type V } from './ch9.ts';

const at = (step: string, args: Record<string, unknown>, t = 0) => ({ step, args, t });

describe('projector', () => {
  it('fits the plane window in the frame, y up, equal scale', () => {
    const p = projector('plane', { x: [0, 10], y: [0, 5], margin: 40 });
    const [x0, y0] = p.P([0, 0, 0]);
    const [x1, y1] = p.P([10, 5, 0]);
    expect(x1 - x0).toBeCloseTo(480);
    expect(y0 - y1).toBeCloseTo(240);
    expect(y1).toBeGreaterThanOrEqual(40);
  });

  it('shows space with x toward the viewer down-left, y right, z up', () => {
    const p = projector('space', { x: [0, 4], y: [0, 4], z: [0, 4] });
    const o = p.P([0, 0, 0]);
    const x = p.P([1, 0, 0]);
    const y = p.P([0, 1, 0]);
    const z = p.P([0, 0, 1]);
    expect(x[0]).toBeLessThan(o[0]);
    expect(x[1]).toBeGreaterThan(o[1]);
    expect(y[0]).toBeGreaterThan(o[0]);
    expect(z[1]).toBeLessThan(o[1]);
    expect(Math.abs(z[0] - o[0])).toBeLessThan(1e-9);
    // everything in the window lands inside the frame
    for (const c of [[0, 0, 0], [4, 4, 4], [4, 0, 0], [0, 4, 4]] as V[]) {
      const [sx, sy] = p.P(c);
      expect(sx).toBeGreaterThanOrEqual(39.9);
      expect(sx).toBeLessThanOrEqual(520.1);
      expect(sy).toBeGreaterThanOrEqual(39.9);
      expect(sy).toBeLessThanOrEqual(400.1);
    }
  });

  it('fits the listed points when asked to', () => {
    const p = projector('space', { x: [-10, 10], y: [-10, 10], z: [-10, 10], fit: [[0, 0, 0], [1, 1, 1]], margin: 40 });
    const [ax, ay] = p.P([0, 0, 0]);
    const [bx, by] = p.P([1, 1, 1]);
    expect(Math.max(Math.abs(bx - ax) - 480, Math.abs(ay - by) - 360)).toBeCloseTo(0);
  });
});

describe('geometry', () => {
  it('hides the box corner farthest from the viewer', () => {
    const p = projector('space', {});
    const { verts, hidden } = boxVertices([0, 0, 0], [2, 3, 6], p.toViewer);
    expect(verts).toHaveLength(8);
    expect(verts[6]).toEqual([2, 3, 6]);
    expect(hidden).toBe(0);
  });

  it('draws an arc of the angle between two directions', () => {
    const pts = arcPoints([0, 0, 0], [1, 0, 0], [0, 2, 0], 1);
    expect(pts[0][0]).toBeCloseTo(1);
    expect(pts[pts.length - 1][1]).toBeCloseTo(1);
    for (const q of pts) expect(len(q)).toBeCloseTo(1);
  });

  it('builds a right-angle mark along both sides', () => {
    const [a, c, b] = rightMark([1, 1, 0], [3, 1, 0], [1, 5, 0], 0.5);
    expect(a).toEqual([1.5, 1, 0]);
    expect(b).toEqual([1, 1.5, 0]);
    expect(c).toEqual([1.5, 1.5, 0]);
    expect(dot(sub(a, [1, 1, 0]), sub(b, [1, 1, 0]))).toBe(0);
  });

  it('reads points by name or by coordinates', () => {
    expect(resolvePoint('A', { A: [1, 2, 3] })).toEqual([1, 2, 3]);
    expect(resolvePoint([4, 5], {})).toEqual([4, 5, 0]);
  });
});

describe('vecState', () => {
  it('names points and draws arrows between them', () => {
    const s = vecState('plane', {}, [at('points', { pts: { A: [1, 1], B: [3, 5] } }), at('arrow', { from: 'A', to: 'B', label: 'a' }, 2)]);
    expect(s.names.B).toEqual([3, 5, 0]);
    expect(s.items.map((i) => i.kind)).toEqual(['dot', 'dot', 'arrow']);
    expect(s.items[1].delay).toBeGreaterThan(0);
    expect(s.items[2]).toMatchObject({ pts: [[1, 1, 0], [3, 5, 0]], label: 'a', t: 2 });
  });

  it('slides an arrow drawn again with the same key, head to tail', () => {
    const s = vecState('plane', {}, [
      at('arrow', { key: 'b', from: [0, 0], to: [2, 1] }),
      at('arrow', { key: 'b', from: [3, 0], to: [5, 1] }, 4),
    ]);
    expect(s.items).toHaveLength(1);
    expect(s.items[0]).toMatchObject({ t: 4, rev: 1, shift: [-3, 0, 0] });
  });

  it('moves a dot along a line', () => {
    const s = vecState('space', {}, [at('dot', { key: 'q', at: [1, 0, 2] }), at('dot', { key: 'q', at: [2, 2, 4] }, 3)]);
    expect(s.items[0].pts[0]).toEqual([2, 2, 4]);
    expect(s.items[0].shift).toEqual([-1, -2, -2]);
  });

  it('draws a line from its point and direction', () => {
    const s = vecState('space', {}, [at('line', { through: [1, 2, 3], dir: [2, 3, 6], t: [-1, 2] })]);
    expect(s.items[0].pts).toEqual([
      [-1, -1, -3],
      [5, 8, 15],
    ]);
  });

  it('builds a box: names its corners, dashes the hidden edges', () => {
    const s = vecState('space', {}, [at('box', { size: [2, 3, 6], names: ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"] })]);
    expect(s.names["C'"]).toEqual([2, 3, 6]);
    const edges = s.items.filter((i) => i.kind === 'seg');
    expect(edges).toHaveLength(12);
    expect(edges.filter((e) => e.dashed)).toHaveLength(3);
    expect(s.items.filter((i) => i.kind === 'dot' && i.r === 0)).toHaveLength(8);
  });

  it('walks a path leg by leg', () => {
    const s = vecState('space', {}, [at('walk', { pts: [[0, 0, 0], [2, 0, 0], [2, 3, 0], [2, 3, 6]], labels: ['2', '3', '6'] })]);
    expect(s.items.map((i) => i.delay)).toEqual([0, 0.7, 1.4]);
    expect(s.items.every((i) => i.dashed)).toBe(true);
  });

  it('recolours, dims and removes', () => {
    const s = vecState('plane', {}, [
      at('points', { pts: { A: [0, 0] } }),
      at('arrow', { key: 'a', from: 'A', to: [1, 0] }),
      at('arrow', { key: 'b', from: 'A', to: [0, 1] }),
      at('color', { keys: ['a'], role: 'result' }, 1),
      at('dim', { keep: ['b'] }, 2),
      at('remove', { keys: ['A'] }, 3),
    ]);
    expect(s.items.map((i) => [i.key, i.role])).toEqual([
      ['a', 'muted'],
      ['b', 'data'],
    ]);
  });

  it('keeps one caption, the newest', () => {
    const s = vecState('plane', {}, [at('caption', { text: 'א' }), at('caption', { text: 'ב' }, 1)]);
    expect(s.items.filter((i) => i.kind === 'caption').map((i) => i.label)).toEqual(['ב']);
  });

  it('reset empties the picture but keeps the axes', () => {
    const s = vecState('space', {}, [at('axes', {}), at('arrow', { from: [0, 0, 0], to: [1, 1, 1] }), at('reset', {}, 2)]);
    expect(s.items.map((i) => i.kind)).toEqual(['axes']);
  });
});
