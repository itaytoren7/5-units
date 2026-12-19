import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { KATEX_OPTIONS, partsToKatex, splitMath, type Storyboard } from '../storyboard.ts';
import scenes, { angleAt, apex, circleLine, circumcenter, dist, expandItems, FIGS, figureState, foot, incenter, pt, type Fig } from './ch3.ts';

const step = (s: string, items: string, t: number, extra: Record<string, unknown> = {}) => ({ step: s, args: { items, ...extra }, t });

describe('chapter 3 geometry', () => {
  it('constructs points', () => {
    const A = pt(0, 0);
    const B = pt(4, 0);
    const C = pt(0, 3);
    expect(dist(foot(pt(1, 5), A, B), pt(1, 0))).toBeCloseTo(0);
    expect(dist(circumcenter(A, B, C), pt(2, 1.5))).toBeCloseTo(0);
    expect(dist(incenter(A, B, C), pt(1, 1))).toBeCloseTo(0);
    expect(angleAt(A, B, C)).toBeCloseTo(90);
    const P = apex(pt(0, 0), pt(10, 0), 6, 9);
    expect(dist(P, pt(0, 0))).toBeCloseTo(6);
    expect(dist(P, pt(10, 0))).toBeCloseTo(9);
    expect(P.y).toBeLessThan(0);
    const hits = circleLine(pt(0, 0), 5, pt(-13, 0), pt(1, 0));
    expect(hits.map((h) => h.x)).toEqual([-5, 5]);
  });

  it('builds the figures with the numbers the script says', () => {
    const p = (fig: Fig, name: string) => {
      const s = fig.els[name];
      if (s.k !== 'pt') throw new Error(name);
      return s.p;
    };
    // the angle bisector cuts BC = 10 into 4 and 6
    const b = FIGS.bisectorSplit.build({});
    expect(dist(p(b, 'B'), p(b, 'D')) / dist(p(b, 'D'), p(b, 'C'))).toBeCloseTo(4 / 6);
    expect(angleAt(p(b, 'A'), p(b, 'B'), p(b, 'D'))).toBeCloseTo(angleAt(p(b, 'A'), p(b, 'D'), p(b, 'C')));
    // intersecting chords: AE·EB = CE·ED, and all four points on the circle
    const x = FIGS.chordsCross.build({});
    const c = x.els.circ;
    if (c.k !== 'circle') throw new Error('circle');
    for (const n of ['A', 'B', 'C', 'D']) expect(dist(p(x, n), c.c)).toBeCloseTo(c.r);
    // two secants: D lands on the circle through A, B, C
    const y = FIGS.twoSecants.build({});
    const cy = y.els.circ;
    if (cy.k !== 'circle') throw new Error('circle');
    expect(dist(p(y, 'D'), cy.c)).toBeCloseTo(cy.r);
    // tangent and secant: the radius to T is perpendicular to PT
    const z = FIGS.tangentSecant.build({});
    const cz = z.els.circ;
    if (cz.k !== 'circle') throw new Error('circle');
    expect(angleAt(p(z, 'T'), cz.c, p(z, 'P'))).toBeCloseTo(90);
    // the ambiguous case: both B's at distance 5 from C, angles 53.1 and 126.9
    const a = FIGS.ambiguousCase.build({});
    expect(angleAt(p(a, 'B2'), p(a, 'C'), p(a, 'A'))).toBeCloseTo(53.13, 1);
    expect(angleAt(p(a, 'B1'), p(a, 'C'), p(a, 'A'))).toBeCloseTo(126.87, 1);
    // the altitude to the hypotenuse: p = 4, q = 9, h = 6 (in units of 36)
    const h = FIGS.altitudeHyp.build({});
    expect(angleAt(p(h, 'C'), p(h, 'A'), p(h, 'B'))).toBeCloseTo(90);
    // the sine law example: AC ≈ 8.16 (in units of 37)
    const e = FIGS.sineLawExample.build({});
    expect(dist(p(e, 'A'), p(e, 'C')) / 37).toBeCloseTo(8.165, 2);
  });

  it('draws, highlights, dims and removes shapes by name', () => {
    const fig = FIGS.triAngleSum.build({});
    const s0 = figureState(fig, 1, []);
    expect(s0.map((s) => s.name)).toEqual(fig.initial);
    const s = figureState(fig, 1, [step('show', 'par cB', 2, { gap: 0.5 }), step('hi', 'BC', 3, { role: 'result' }), step('dim', 'par', 4), step('hide', 'cB', 5)]);
    const par = s.find((x) => x.name === 'par')!;
    expect(par.t).toBe(2);
    expect(par.role).toBe('muted');
    expect(s.find((x) => x.name === 'cB')).toBeUndefined();
    const bc = s.find((x) => x.name === 'BC')!;
    expect(bc).toMatchObject({ role: 'result', hi: true, t: 1 });
    // shown again after removal: a new key, so its entrance plays again
    const again = figureState(fig, 1, [step('show', 'cB', 2), step('hide', 'cB', 3), step('show', 'cB', 4)]);
    expect(again.find((x) => x.name === 'cB')!.key).toBe('cB@4');
    // plain restores the shape's own colour
    const back = figureState(fig, 1, [step('hi', 'aA', 2), step('plain', '*', 3)]);
    expect(back.find((x) => x.name === 'aA')).toMatchObject({ role: 'data', hi: false });
  });

  it('expands wildcards', () => {
    expect(expandItems('tAB* aA1', ['tAB1', 'tAB2', 'tAC1', 'aA1'])).toEqual(['tAB1', 'tAB2', 'aA1']);
    expect(expandItems(['x', 'y'], [])).toEqual(['x', 'y']);
  });

  it('describes every scene and step for the table', () => {
    for (const [name, def] of Object.entries(scenes)) {
      expect(def.describe({}), name).toBeTruthy();
      expect(def.steps.show({ items: '*' })).toContain('הכול');
    }
  });

  it('renders every label of every figure with KaTeX', () => {
    for (const [name, def] of Object.entries(FIGS)) {
      for (const [id, s] of Object.entries(def.build({}).els)) {
        const texts = [s.k === 'tex' || s.k === 'side' || s.k === 'dim' ? s.tex : '', s.k === 'angle' ? (s.label ?? '') : '', s.k === 'pt' ? (s.name ?? '') : ''].filter(Boolean);
        if (s.k === 'he') texts.push(...splitMath(s.text).filter((r) => r.math).map((r) => r.value));
        for (const t of texts) expect(() => katex.renderToString(t, KATEX_OPTIONS), `${name}.${id}`).not.toThrow();
      }
    }
  });
});

describe('chapter 3 storyboards', () => {
  const dir = join(import.meta.dirname, '../../../content/storyboards');
  const boards = readdirSync(dir)
    .filter((f) => /^3[a-d]-\d\.json$/.test(f))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as Storyboard);

  it('has the videos', () => {
    expect(boards.length).toBeGreaterThanOrEqual(8);
  });

  it('names only shapes that exist in each scene', () => {
    for (const board of boards) {
      const sceneOf = new Map<string, string>();
      for (const beat of board.beats)
        for (const a of beat.do) {
          if (a.act === 'scene') sceneOf.set(a.id, a.scene);
          if (a.act !== 'step') continue;
          const scene = sceneOf.get(a.id)!;
          const names = Object.keys(FIGS[scene].build({}).els);
          const items = String(a.args?.items ?? '');
          for (const w of items.split(/\s+/).filter(Boolean)) {
            const ok = w === '*' || (w.endsWith('*') ? names.some((n) => n.startsWith(w.slice(0, -1))) : names.includes(w));
            expect(ok, `${board.id} ${scene}: ${w}`).toBe(true);
          }
        }
    }
  });

  it('renders every formula with KaTeX', () => {
    for (const board of boards)
      for (const beat of board.beats)
        for (const a of beat.do) {
          const texts: string[] = [];
          if ('tex' in a && a.tex) texts.push(partsToKatex(a.tex));
          if ('text' in a && a.text) texts.push(...splitMath(a.text).filter((r) => r.math).map((r) => r.value));
          if (a.act === 'try') texts.push(...splitMath(a.hint).filter((r) => r.math).map((r) => r.value));
          for (const t of texts) expect(() => katex.renderToString(t, KATEX_OPTIONS), `${board.id}: ${t}`).not.toThrow();
          // no Hebrew inside KaTeX
          for (const t of texts) expect(/[א-ת]/.test(t), `${board.id}: ${t}`).toBe(false);
        }
  });
});
