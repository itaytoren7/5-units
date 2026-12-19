import { describe, expect, it } from 'vitest';
import type { SceneStep } from '../board/model.ts';
import { pathOf, project, spaceDraw, spaceState, SPACE_SCENES, type Piece, type View } from './ch4.ts';
import { SCENE_DEFS } from './index.ts';

const step = (name: string, t: number, args: Record<string, unknown> = {}): SceneStep => ({ step: name, t, args });

describe('chapter 4 scene definitions', () => {
  it('registers every 3D scene with the generic steps and its own', () => {
    for (const name of ['box3d', 'prism3d', 'poleFloor', 'shadowPlane', 'doorPlanes', 'threePerps']) {
      expect(SCENE_DEFS[name], name).toBeDefined();
      expect(SPACE_SCENES).toContain(name);
      for (const s of ['seg', 'right', 'angle', 'flat', 'dim', 'reset']) expect(SCENE_DEFS[name].steps[s], `${name}.${s}`).toBeDefined();
    }
    expect(SCENE_DEFS.box3d.steps.faces).toBeDefined();
    expect(SCENE_DEFS.threePerps.steps.fm).toBeDefined();
  });
});

describe('projection', () => {
  it('draws depth up and to the side, so points further back sit higher', () => {
    const view: View = { kind: 'oblique', k: 0.5, angle: 35 };
    const near = project(view, [0, 0, 0]);
    const far = project(view, [0, 1, 0]);
    expect(far[1]).toBeGreaterThan(near[1]);
    expect(far[0]).toBeGreaterThan(near[0]);
  });
});

describe('box3d', () => {
  const draw = (steps: SceneStep[] = []) => spaceDraw('box3d', { a: 4, b: 3, c: 2 }, steps);
  const edgeOf = (pieces: Piece[], at: Record<string, [number, number]>, p: string, q: string) =>
    pieces.find((x) => x.kind === 'line' && (x.d === pathOf([at[p], at[q]]) || x.d === pathOf([at[q], at[p]])));

  it('dashes exactly the edges hidden behind the solid', () => {
    const { pieces, info } = draw();
    for (const [p, q] of [['C', 'D'], ['D', 'A'], ['D', "D'"]]) expect(edgeOf(pieces, info.at, p, q)?.dashed, `${p}${q}`).toBe(true);
    for (const [p, q] of [['A', 'B'], ['B', 'C'], ['A', "A'"], ['C', "C'"], ["A'", "B'"], ["D'", "C'"]]) expect(edgeOf(pieces, info.at, p, q)?.dashed, `${p}${q}`).toBeFalsy();
  });

  it('keeps the drawing inside the 560×440 frame', () => {
    const { info } = draw();
    for (const [x, y] of Object.values(info.at)) {
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(560);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(440);
    }
  });

  it('draws an inside segment (a space diagonal) solid, stamped with its step time', () => {
    const base = draw().pieces.length;
    const { pieces, info } = draw([step('seg', 3, { from: 'A', to: "C'" })]);
    const diag = edgeOf(pieces, info.at, 'A', "C'");
    expect(pieces.length).toBeGreaterThan(base);
    expect(diag?.dashed).toBeFalsy();
    expect(diag?.t).toBe(3);
  });

  it('slides the true-shape triangle out of the solid', () => {
    const pieces = spaceState('box3d', { a: 4, b: 3, c: 2, side: true }, [step('flat', 2, { pts: ['A', 'C', "C'"] })]);
    const moved = pieces.filter((p) => p.move);
    expect(moved.length).toBeGreaterThan(0);
    expect(moved.every((p) => p.t === 2)).toBe(true);
  });

  it('dims what was drawn (only a group when asked) and resets back to the solid', () => {
    const base = draw().pieces;
    const steps = [step('seg', 1, { from: 'A', to: 'C', group: 'g1' }), step('seg', 2, { from: 'B', to: 'D' })];
    const all = spaceState('box3d', { a: 4, b: 3, c: 2 }, [...steps, step('dim', 3)]);
    expect(all.slice(base.length).every((p) => p.dim)).toBe(true);
    expect(all.slice(0, base.length).some((p) => p.dim)).toBe(false);
    const some = spaceState('box3d', { a: 4, b: 3, c: 2 }, [...steps, step('dim', 3, { only: 'g1' })]);
    expect(some.filter((p) => p.dim).every((p) => p.group === 'g1')).toBe(true);
    expect(some.some((p) => p.dim)).toBe(true);
    const reset = spaceState('box3d', { a: 4, b: 3, c: 2 }, [...steps, step('reset', 3)]);
    expect(reset.length).toBe(base.length);
  });

  it('gives every piece a key that stays the same when later steps are added', () => {
    const one = spaceState('box3d', { a: 4, b: 3, c: 2 }, [step('seg', 1, { from: 'A', to: 'C' })]);
    const two = spaceState('box3d', { a: 4, b: 3, c: 2 }, [step('seg', 1, { from: 'A', to: 'C' }), step('seg', 2, { from: 'B', to: 'D' })]);
    expect(two.slice(0, one.length).map((p) => p.key)).toEqual(one.map((p) => p.key));
    expect(new Set(two.map((p) => p.key)).size).toBe(two.length);
  });
});

describe('the other 3D scenes', () => {
  it('draw a base picture and grow with their own macros', () => {
    const cases: [string, string, Record<string, unknown>][] = [
      ['prism3d', 'bases', {}],
      ['poleFloor', 'pole', {}],
      ['shadowPlane', 'drop', {}],
      ['doorPlanes', 'door', {}],
      ['threePerps', 'drop', {}],
    ];
    for (const [scene, macro, args] of cases) {
      const base = spaceState(scene, {}, []);
      expect(base.length, scene).toBeGreaterThan(0);
      const more = spaceState(scene, {}, [step(macro, 1, args)]);
      expect(more.length, `${scene}.${macro}`).toBeGreaterThan(base.length);
    }
  });

  it('returns nothing for an unknown scene', () => {
    expect(spaceState('nope', {}, [])).toEqual([]);
  });
});
