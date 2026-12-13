import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Timeline, TimelineEvent } from '../timeline.ts';
import { boardAt, boardAfter, eventsUntil, layoutOf, tries, type SceneItem } from './model.ts';
import { bounceState, gaussState, halvesState, numberLineState, shiftSumState, signed, termBarsState, termRowState } from './sceneState.ts';
import { SCENES } from '../storyboard.ts';
import { plainMathToTex, sheetEntry, sheetFormula } from './kit.tsx';

const ev = (t: number, e: Record<string, unknown>, order = 0): TimelineEvent => ({ t, line: 'x', order, ...e }) as TimelineEvent;

describe('board model', () => {
  const events = [
    ev(0, { act: 'title', text: 'א' }),
    ev(1, { act: 'tex', id: 'f', tex: 'a = [[1]] [[+2]]' }),
    ev(2, { act: 'part', id: 'f', n: 1 }),
    ev(3, { act: 'solve', id: 's', tex: 'x = 1' }),
    ev(4, { act: 'solve', id: 's', tex: 'x = 2', role: 'result' }),
    ev(5, { act: 'clear' }),
    ev(6, { act: 'mistake', id: 'm', tex: 'n = 17' }),
    ev(7, { act: 'cross', id: 'm' }),
    ev(8, { act: 'fix', id: 'm', tex: 'n = 18' }),
  ];

  it('finds the events up to a moment', () => {
    expect(eventsUntil(events, -1)).toBe(0);
    expect(eventsUntil(events, 2)).toBe(3);
    expect(eventsUntil(events, 2.5)).toBe(3);
    expect(eventsUntil(events, 99)).toBe(events.length);
  });

  it('folds parts, solution lines and the current line', () => {
    const b = boardAt(events, 4.5);
    expect(b.page).toBe(0);
    const tex = b.items.find((i) => i.kind === 'tex');
    expect(tex?.kind === 'tex' && tex.parts.map((p) => p.n)).toEqual([1]);
    const solve = b.items.find((i) => i.kind === 'solve');
    expect(solve?.kind === 'solve' && solve.lines.length).toBe(2);
    expect(solve?.kind === 'solve' && solve.focus).toBe(1);
  });

  it('a clear starts a new page; the mistake gets its X and fix', () => {
    const b = boardAt(events, 9);
    expect(b.page).toBe(1);
    expect(b.since).toBe(5);
    expect(b.items).toHaveLength(1);
    const m = b.items[0];
    expect(m.kind === 'mistake' && [m.cross?.t, m.fix?.tex]).toEqual([7, 'n = 18']);
    // the page before the clear is still there for the fade-out
    expect(boardAfter(events, b.start - 1).items).toHaveLength(3);
  });

  it('a solution line after a mistake continues below the mistake', () => {
    const b = boardAt(
      [
        ev(0, { act: 'solve', id: 's', tex: 'n > 17.1' }),
        ev(1, { act: 'mistake', id: 'm', tex: 'n = 17' }),
        ev(2, { act: 'solve', id: 's', tex: 'S_{17} = 493' }),
      ],
      3,
    );
    expect(b.items.map((i) => i.kind)).toEqual(['solve', 'mistake', 'solve']);
    expect(b.items[0].kind === 'solve' && b.items[0].focus).toBe(-1);
  });

  it('decides the layout from the whole page, so nothing jumps when a drawing arrives late', () => {
    expect(layoutOf([ev(0, { act: 'text', id: 'q', text: 'x' }), ev(1, { act: 'scene', id: 'n', scene: 'numberLine' })])).toBe('scene');
    expect(layoutOf([ev(0, { act: 'title', text: 'x' }), ev(1, { act: 'text', id: 'q', text: 'y' })])).toBe('cover');
    expect(boardAt([ev(0, { act: 'text', id: 'q', text: 'x' }), ev(9, { act: 'scene', id: 'n', scene: 'slots' })], 1).layout).toBe('scene');
  });
});

describe('scenes', () => {
  const step = (t: number, s: string, args: Record<string, unknown> = {}) => ({ t, step: s, args });

  it('number line: jumps between the placed terms, the reverse way when d is negative', () => {
    const s = numberLineState({ from: 0, to: 22 }, [step(1, 'terms', { values: [20, 17, 14] }), step(2, 'jumps')]);
    expect(s.jumps.map((j) => [j.from, j.to, j.label])).toEqual([
      [20, 17, '−3'],
      [17, 14, '−3'],
    ]);
    expect(s.jumps.map((j) => j.delay)).toEqual([0, 0.55]);
  });

  it('number line: d = 0 stacks the terms; reset clears', () => {
    const s = numberLineState({}, [step(1, 'terms', { values: [5, 8] }), step(2, 'stack', { value: 7, count: 4 })]);
    expect(s.dots).toHaveLength(0);
    expect(s.stack).toEqual({ value: 7, count: 4, t: 2 });
    expect(numberLineState({}, [step(1, 'terms', { values: [1] }), step(2, 'reset')]).dots).toHaveLength(0);
  });

  it('number line: symbolic jumps land the remaining terms; equal jumps between two points', () => {
    const s = numberLineState({ symbolic: true, terms: 5 }, [step(1, 'term', { index: 1 }), step(2, 'jumps', { label: 'd' })]);
    expect(s.dots.map((d) => d.label)).toEqual(['a_{1}', 'a_{2}', 'a_{3}', 'a_{4}', 'a_{5}']);
    expect(s.jumps).toHaveLength(4);
    const k = numberLineState({ from: 0, to: 30 }, [step(1, 'jumps', { from: 7, to: 28, count: 7 })]);
    expect(k.jumps).toHaveLength(7);
    expect(k.jumps[0].label).toBe('+3');
  });

  it('number line: a value between two terms gets a dashed jump over it', () => {
    const s = numberLineState({ from: 92, to: 104 }, [step(1, 'terms', { values: [95, 98, 101] }), step(2, 'between', { value: 100 })]);
    expect(s.jumps).toEqual([expect.objectContaining({ from: 98, to: 101, dashed: true })]);
    expect(s.between?.role).toBe('error');
  });

  it('gauss: the first pairs one at a time, then all five columns', () => {
    expect(gaussState([step(1, 'fold'), step(2, 'pairs', { upto: 1 })]).pairs.map((p) => p.col)).toEqual([0]);
    expect(gaussState([step(2, 'pairs', { upto: 2 }), step(3, 'pairs', { upto: 50 })]).pairs.map((p) => p.col)).toEqual([0, 1, 2, 3, 4]);
  });

  it('term row: every k-th term; shift or scale (each from the original row) keep it arithmetic', () => {
    const values = [1, 4, 7, 10, 13, 16, 19, 22, 25];
    const every = termRowState({ values }, [step(1, 'every', { k: 3, start: 1 })]);
    expect(every.picked?.set).toEqual([1, 4, 7]);
    expect(every.arcs.map((a) => a.label)).toEqual(['+9', '+9']);
    const changed = termRowState({ values }, [step(1, 'shift', { by: 10 }), step(2, 'scale', { by: 2 })]);
    expect(changed.values?.slice(0, 2)).toEqual([2, 8]);
    expect(signed(-3)).toBe('−3');
  });
});

describe('geometric scenes (1ב)', () => {
  const step = (t: number, s: string, args: Record<string, unknown> = {}) => ({ t, step: s, args });

  it('term row with a ratio: jumps are × q, × q²; relabelled rows jump by the new ratio', () => {
    const r = termRowState({ count: 8, ratio: 'q' }, [step(1, 'every', { k: 2, start: 2 })]);
    expect(r.picked?.set).toEqual([2, 4, 6, 8]);
    expect(r.arcs[0].label).toBe('\\times q^{2}');
    expect(termRowState({ count: 6, ratio: 'q' }, [step(1, 'every', { k: 1, start: 1 })]).arcs[0].label).toBe('\\times q');
    const sq = termRowState({ count: 4, ratio: 'q' }, [step(1, 'label', { tex: 'a_{#}^2', ratio: 'q^2' })]);
    expect([sq.template?.tex, sq.arcs.length, sq.arcs[0].label]).toEqual(['a_{#}^2', 3, '\\times q^2']);
  });

  it('term bars: each set replaces the last; signs and even places mark the current set', () => {
    const b = termBarsState([step(1, 'bars', { values: [2, 6] }), step(2, 'even'), step(3, 'bars', { values: [1, -2, 4], labels: ['1'] })]);
    expect(b.set?.labels).toEqual(['1', '-2', '4']);
    expect(b.even).toBeUndefined();
  });

  it('halves: named steps one by one, then the tiny ones together', () => {
    const h = halvesState([step(1, 'wall'), step(2, 'steps', { upto: 2 }), step(3, 'steps', { upto: 3 }), step(4, 'more')]);
    expect(h.steps.filter((s) => !s.tiny).map((s) => [s.k, s.t])).toEqual([[1, 2], [2, 2], [3, 3]]);
    expect(h.steps.filter((s) => s.tiny)).toHaveLength(7);
  });

  it('bounce and shift-sum keep when each step happened', () => {
    const b = bounceState({ h0: 10, q: 0.6 }, [step(1, 'fall'), step(2, 'bounces', { upto: 3 }), step(5, 'bounces', { upto: 5 })]);
    expect(b.bounces.map((x) => [x.k, x.t])).toEqual([[1, 2], [2, 2], [3, 2], [4, 5], [5, 5]]);
    expect(shiftSumState([step(1, 'sum'), step(2, 'cancel')])).toEqual({ sum: 1, cancel: 2 });
  });

  it('formula sheet: superscripts, and a Hebrew condition kept out of the formula', () => {
    expect(plainMathToTex('aₙ = a₁·qⁿ⁻¹')).toBe('a_{n} = a_{1}\\cdot q^{n-1}');
    expect(sheetFormula('Sₙ = a₁·(qⁿ − 1)/(q − 1), כאשר q ≠ 1')).toBe('$S_{n} = a_{1}\\cdot (q^{n} - 1)/(q - 1)$, כאשר $q ≠ 1$');
    expect(sheetFormula('מנה q²')).toBe('מנה $q^{2}$');
    expect(sheetFormula('aₙ₊₁ − aₙ = d (קבוע, לא תלוי ב-n)')).toBe('$a_{n+1} - a_{n} = d$ (קבוע, לא תלוי ב-$n$)');
    // a formula with … stays one island; a parenthesis after "=" is not a condition
    expect(sheetFormula('1 + 3 + … + (2n−1) = n²')).toBe('$1 + 3 + \\ldots  + (2n-1) = n^{2}$');
    expect(sheetFormula('a = (k + 1) (n ≥ 2)')).toBe('$a = (k + 1)\\quad (n ≥ 2)$');
    // a prefix stays glued to its math; s1 gets a subscript
    expect(sheetFormula('כפל ב-(1 + p/100); ירידה')).toBe('כפל ב-$(1 + p/100)$; ירידה');
    expect(sheetFormula('מפגש s1 + s2 = מרחק')).toBe('מפגש $s_1 + s_2 =$ מרחק');
    // brackets opened or closed in the Hebrew stay in the Hebrew
    expect(sheetFormula('שלילי (גם ב-x − k) ומנמקים')).toBe('שלילי (גם ב-$x - k$) ומנמקים');
    expect(sheetFormula('1/t1 + 1/t2 = 1/t (t זמן העבודה)')).toBe('$1/t_1 + 1/t_2 = 1/t$ ($t$ זמן העבודה)');
    // Hebrew inside a formula stays in it: complement as a bar, other words as text (reversed runs)
    expect(sheetFormula('P(לא A) = 1 − P(A)')).toBe('$P(\\overline{A}) = 1 - P(A)$');
    expect(sheetFormula('P(בדיוק k מתוך n) = C(n,k)')).toBe('$P(n\\ \\text{מתוך}\\ k\\ \\text{בדיוק}) = C(n,k)$');
    expect(sheetFormula('r² = d² + (חצי מיתר)²')).toBe('$r^{2} = d^{2} + (\\text{חצי מיתר})^{2}$');
    // clauses after "; " are islands of their own; caret powers, ln1, log_10, nested roots
    expect(sheetFormula('ln x מוגדר רק ל-x > 0; ln1 = 0')).toBe('$\\ln  x$ מוגדר רק ל-$x > 0$; $\\ln  1 = 0$');
    expect(sheetFormula('a^(m/n) = x^(−1/3); log x = log_10 x')).toBe('$a^{m/n} = x^{-1/3}$; $\\log  x = \\log _{10} x$');
    expect(sheetFormula('d = √((x2−x1)² + (y2−y1)²)')).toBe('$d = \\sqrt{(x_2-x_1)^{2} + (y_2-y_1)^{2}}$');
    // math after a bracket closed in the Hebrew is an island again
    expect(sheetFormula('קודם (כל ארגומנט > 0); ln A = c')).toBe('קודם (כל ארגומנט $> 0$); $\\ln  A = c$');
    // % is not a TeX comment; a semicolon inside a bracket does not end the island; arcsin, sinx upright
    expect(sheetFormula('p% ⇒ q = 1 + p/100 (8% ⇒ 1.08; −20% ⇒ 0.8)')).toBe('$p\\% ⇒ q = 1 + p/100\\quad (8\\% ⇒ 1.08; -20\\% ⇒ 0.8)$');
    expect(sheetFormula('x = arcsin a; 2sinx·cosx')).toBe('$x = \\arcsin  a$; $2\\sin x\\cdot \\cos x$');
    expect(sheetFormula('Rez = a; −3i = 3cis270°')).toBe('$\\operatorname{Re}z = a$; $-3i = 3\\operatorname{cis} 270°$');
    expect(sheetFormula('על מעגל ברדיוס ⁿ√R')).toBe('על מעגל ברדיוס $\\sqrt[n]{R}$');
    expect(sheetFormula('נקודה כללית Q(t) על הישר')).toBe('נקודה כללית $Q(t)$ על הישר');
    // a colon inside math is not a label
    expect(sheetEntry('חלוקת קטע AP:PB = m:n: P = 1')).toEqual({ label: '', formula: 'חלוקת קטע AP:PB = m:n: P = 1' });
    expect(sheetEntry('משלים: P(לא A)')).toEqual({ label: 'משלים', formula: 'P(לא A)' });
  });
});

describe('built timelines', () => {
  const dir = join(import.meta.dirname, '../../../public/videos');
  const ids = existsSync(join(dir, 'videos.json')) ? (JSON.parse(readFileSync(join(dir, 'videos.json'), 'utf8')) as { videos: { id: string }[] }).videos.map((v) => v.id) : [];
  for (const id of ids) {
    it(`${id}: every scene is known and every page folds; the last video ends on the sheet`, () => {
      const timeline = JSON.parse(readFileSync(join(dir, `${id}.timeline.json`), 'utf8')) as Timeline;
      for (let i = 0; i <= timeline.events.length; i += 1) {
        const b = boardAfter(timeline.events, i);
        for (const item of b.items) if (item.kind === 'scene') expect(Object.keys(SCENES)).toContain((item as SceneItem).scene);
      }
      const end = boardAt(timeline.events, timeline.duration);
      expect(end.items.length).toBeGreaterThan(0);
      if (id === '1a-3') expect(tries(timeline.events)).toHaveLength(2);
      if (id.endsWith('-3')) expect(end.layout).toBe('sheet');
    });
  }
});

describe('formula sheets of the whole script', () => {
  it('every entry of every sheet renders (math runs and the math inside Hebrew runs)', async () => {
    const katex = (await import('katex')).default;
    const { parseScript } = await import('../script.ts');
    const { splitMath } = await import('../storyboard.ts');
    const script = parseScript(readFileSync(join(import.meta.dirname, '../../../tools/podcast/podcast-script-5-units.md'), 'utf8'));
    const failed: string[] = [];
    let count = 0;
    for (const sub of script.flatMap((c) => c.subchapters))
      for (const section of sub.sections)
        if (section.bullets.length && !section.lines.length)
          for (const bullet of section.bullets) {
            count += 1;
            const body = sheetEntry(bullet).formula;
            {
              const texs = splitMath(sheetFormula(body)).filter((r) => r.math).map((r) => r.value);
              for (const tex of texs) {
                try {
                  katex.renderToString(tex, { throwOnError: true, strict: 'ignore' });
                } catch (e) {
                  failed.push(`${sub.slug}: ${bullet} → ${tex} (${(e as Error).message.slice(0, 80)})`);
                }
              }
            }
          }
    expect(count).toBeGreaterThan(200);
    expect(failed).toEqual([]);
  });
});
