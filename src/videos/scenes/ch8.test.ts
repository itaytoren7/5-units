import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { KATEX_OPTIONS, type Storyboard } from '../storyboard.ts';
import scenes, { autoTicks, circleConic, clipLine, dist, ellipseConic, foot, lineOf, meet, onParabola, parabolaConic, parabolaPoints, planeBox, planeState, type Pt } from './ch8.ts';

const near = (a: number, b: number, eps = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(eps);
const nearPt = (p: Pt, q: Pt, eps = 1e-6) => {
  near(p[0], q[0], eps);
  near(p[1], q[1], eps);
};
const step = (s: string, args: Record<string, unknown>, t = 1) => ({ step: s, args, t });

describe('analytic geometry helpers', () => {
  it('keeps equal units on both axes and centres the plane', () => {
    const box = planeBox({ x: [-1, 9], y: [-1, 11] });
    near(box.width / 10, box.height / 12);
    near(box.left * 2 + box.width, 560);
    near(box.top * 2 + box.height, 440);
    expect(autoTicks(box.unit)).toBe(2);
  });

  it('clips a line to the window, and misses when it should', () => {
    const win = { x: [-1, 11] as [number, number], y: [-1, 11] as [number, number] };
    // 3x + 4y − 36 = 0 runs from (0, 9) to (11, 0.75)
    const ends = clipLine({ a: 3, b: 4, c: -36 }, win)!;
    const xs = ends.map((p) => p[0]).sort((a, b) => a - b);
    near(xs[0], -1);
    near(xs[1], 11);
    for (const p of ends) near(3 * p[0] + 4 * p[1] - 36, 0);
    // a vertical line
    const v = clipLine(lineOf({ x: -2 }), { x: [-3, 7], y: [-6, 6] })!;
    expect(v.map((p) => p[0])).toEqual([-2, -2]);
    expect(clipLine({ a: 1, b: 0, c: 20 }, win)).toBeNull();
  });

  it('drops a perpendicular: the foot from A(1, 2) on the perpendicular bisector of AB is the midpoint', () => {
    nearPt(foot([1, 2], { a: 3, b: 4, c: -36 }), [4, 6]);
    near(dist([1, 2], [4, 6]), 5);
  });

  it('tells a cut, a tangent, a miss and a single meeting apart', () => {
    const circle = circleConic(2, -3, 5);
    expect(meet(circle, { a: 3, b: 4, c: -4 }).kind).toBe('cut');
    const t = meet(circle, { a: 3, b: 4, c: -19 });
    expect(t.kind).toBe('tangent');
    nearPt(t.pts[0], [5, 1], 1e-4);
    expect(meet(circle, { a: 3, b: 4, c: 31 }).kind).toBe('tangent');
    expect(meet(circle, { a: 3, b: 4, c: -34 }).kind).toBe('none');
    // x²/16 + y²/9 = 1 and y = x ± 5: tangent at (∓3.2, ±1.8)
    const ell = ellipseConic(4, 3);
    const e = meet(ell, lineOf({ m: 1, q: 5 }));
    expect(e.kind).toBe('tangent');
    nearPt(e.pts[0], [-3.2, 1.8], 1e-4);
    expect(meet(ell, lineOf({ m: 1, q: 2 })).kind).toBe('cut');
    expect(meet(ell, lineOf({ m: 1, q: 7 })).kind).toBe('none');
    // y² = 8x: y = x + 2 touches at (2, 4); y = 3 meets once without touching
    const par = parabolaConic(4);
    const p = meet(par, lineOf({ m: 1, q: 2 }));
    expect(p.kind).toBe('tangent');
    nearPt(p.pts[0], [2, 4], 1e-4);
    const h = meet(par, { a: 0, b: 1, c: -3 });
    expect(h.kind).toBe('single');
    nearPt(h.pts[0], [9 / 8, 3]);
    // the focal chord y = x − 2 cuts at x = 6 ± √32
    const chord = meet(par, lineOf({ m: 1, q: -2 }));
    expect(chord.kind).toBe('cut');
    near(chord.pts[0][0] + chord.pts[1][0], 12);
  });

  it('draws only the part of the parabola inside the window', () => {
    const pts = parabolaPoints(4, { x: [-3, 7], y: [-6, 6] });
    for (const [x, y] of pts) {
      near(y * y, 8 * x);
      expect(x).toBeLessThanOrEqual(7 + 1e-9);
    }
    near(pts[0][1], -6);
  });
});

describe('anaPlane state', () => {
  const props = { x: [-1, 9], y: [-1, 11] };

  it('adds objects in order, resolves points by id, and replaces an id', () => {
    const s = planeState(props, [
      step('point', { id: 'A', x: 1, y: 2, label: 'A' }),
      step('point', { id: 'B', x: 7, y: 10 }),
      step('segment', { id: 'AB', from: 'A', to: 'B', label: '10' }),
      step('point', { id: 'B', x: 7, y: 9 }, 2),
    ]);
    expect(s.objects.map((o) => o.id)).toEqual(['A', 'AB', 'B']);
    const seg = s.objects.find((o) => o.id === 'AB')!;
    expect(seg.kind === 'segment' && seg.from).toEqual([1, 2]);
    expect(seg.kind === 'segment' && seg.to).toEqual([7, 10]);
    expect(seg.kind === 'segment' && seg.label?.at).toEqual([4, 6]);
    expect(s.ticks).toBe(2);
  });

  it('recolours, dims and removes by id; reset empties the plane', () => {
    const base = [step('point', { id: 'A', x: 1, y: 2 }), step('line', { id: 'l', a: 3, b: 4, c: -36 })];
    const s = planeState(props, [...base, step('hi', { ids: ['A'], role: 'result' }), step('dim', { ids: ['l'] })]);
    expect(s.objects.find((o) => o.id === 'A')!.role).toBe('result');
    expect(s.objects.find((o) => o.id === 'l')!.dim).toBe(true);
    expect(planeState(props, [...base, step('remove', { ids: ['A'] })]).objects.map((o) => o.id)).toEqual(['l']);
    expect(planeState(props, [...base, step('reset', {})]).objects).toEqual([]);
  });

  it('adds the foci of an ellipse on its major axis, and focus and directrix of a parabola', () => {
    const e = planeState({ x: [-6, 6], y: [-5, 5] }, [step('ellipse', { id: 'e', a: 3, b: 4, foci: true })]);
    const foci = e.objects.filter((o) => o.kind === 'point').map((o) => (o.kind === 'point' ? o.at : [0, 0]));
    nearPt(foci[0] as Pt, [0, -Math.sqrt(7)]);
    nearPt(foci[1] as Pt, [0, Math.sqrt(7)]);
    const p = planeState({ x: [-3, 7], y: [-6, 6] }, [step('parabola', { id: 'p', p: 4, focus: true, directrix: true })]);
    const f = p.objects.find((o) => o.id === 'p.F')!;
    expect(f.kind === 'point' && f.at).toEqual([2, 0]);
    const d = p.objects.find((o) => o.id === 'p.d')!;
    expect(d.kind === 'line' && d.ends?.map((q) => q[0])).toEqual([-2, -2]);
  });

  it('the pencil on the string keeps the sum of the distances to the foci at 2a', () => {
    const s = planeState({ x: [-6, 6], y: [-4, 4] }, [step('pins', { a: 5, b: 3, dur: 2 })]);
    const o = s.objects[0];
    if (o.kind !== 'strobe') throw new Error('no strobe');
    expect(o.frames.length).toBe(29);
    near(o.dt * (o.frames.length - 1), 2);
    for (const f of o.frames) near(dist(f.segs[0].from, f.segs[0].to) + dist(f.segs[1].from, f.segs[1].to), 10);
    expect(o.keep).toBe(true);
    expect(o.trace?.length).toBe(121);
  });

  it('the point on the parabola is as far from the focus as from the directrix', () => {
    const s = planeState({ x: [-3, 7], y: [-6, 6] }, [step('equal', { p: 4, from: -5, to: 5, dur: 3 })]);
    const o = s.objects[0];
    if (o.kind !== 'strobe') throw new Error('no strobe');
    for (const f of o.frames) near(dist(f.segs[0].from, f.segs[0].to), dist(f.segs[1].from, f.segs[1].to));
    nearPt(o.frames.at(-1)!.dots[1].at, onParabola(4, 5));
  });

  it('a sweep colours each line by how it meets the curve, and the circles of the locus all touch the directrix', () => {
    const s = planeState({ x: [-4, 11], y: [-9, 5] }, [step('sweep', { a: 3, b: 4, from: 50, to: -50, dur: 4, circle: [2, -3, 5] })]);
    const o = s.objects[0];
    if (o.kind !== 'strobe') throw new Error('no strobe');
    expect(o.keep).toBe(false);
    const roles = new Set(o.frames.flatMap((f) => f.lines.map((l) => l.role)));
    expect(roles.has('data')).toBe(true);
    expect(roles.has('muted')).toBe(true);
    for (const f of o.frames) for (const l of f.lines) if (l.role === 'data') expect(f.dots.length).toBe(2);
    const c = planeState({ x: [-3, 9], y: [-6, 6] }, [step('circles', { p: 4, from: -4, to: 4, dur: 2 })]).objects[0];
    if (c.kind !== 'strobe') throw new Error('no strobe');
    for (const f of c.frames) {
      const { c: O, r } = f.circles[0];
      near(dist(O, [2, 0]), r);
      near(O[0] + 2, r);
    }
  });

  it('a perpendicular adds its right-angle mark at the foot', () => {
    const s = planeState(props, [step('point', { id: 'A', x: 1, y: 2 }), step('perp', { id: 'h', from: 'A', a: 3, b: 4, c: -36 })]);
    const h = s.objects.find((o) => o.id === 'h')!;
    expect(h.kind === 'segment' && h.to).toEqual([4, 6]);
    expect(s.objects.some((o) => o.id === 'h.angle' && o.kind === 'angle')).toBe(true);
  });
});

describe('chapter 8 storyboards', () => {
  const dir = join(import.meta.dirname, '../../../content/storyboards');
  const boards: Storyboard[] = readdirSync(dir)
    .filter((f) => /^8[abc]-\d\.json$/.test(f))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as Storyboard);

  it('uses only steps the plane knows, and every label renders in KaTeX', () => {
    expect(boards.length).toBeGreaterThan(0);
    const known = Object.keys(scenes.anaPlane.steps);
    for (const board of boards)
      for (const a of board.beats.flatMap((b) => b.do)) {
        if (a.act !== 'step') continue;
        expect(known, `${board.id}: ${a.step}`).toContain(a.step);
        for (const key of ['label', 'text'] as const) {
          const v = a.args?.[key];
          if (typeof v !== 'string') continue;
          const sources = /[֐-׿]/.test(v) ? [...v.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]) : [v];
          for (const tex of sources) expect(() => katex.renderToString(tex, KATEX_OPTIONS), `${board.id}: ${tex}`).not.toThrow();
        }
      }
  });

  it('every scene of the chapter is described for the table', () => {
    for (const a of boards.flatMap((b) => b.beats.flatMap((x) => x.do)))
      if (a.act === 'step') expect(typeof scenes.anaPlane.steps[a.step](a.args ?? {})).toBe('string');
  });
});
