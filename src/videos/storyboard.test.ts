import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { findSubchapter, parseScript, slugOf } from './script';
import { KATEX_OPTIONS, partsToKatex, resolveStoryboard, sheetPages, splitMath, StoryboardError, type Addition, type Storyboard } from './storyboard';

const ROOT = join(__dirname, '..', '..');
const script = parseScript(readFileSync(join(ROOT, 'tools/podcast/podcast-script-5-units.md'), 'utf8'));
const additions = (JSON.parse(readFileSync(join(ROOT, 'content/video-additions.json'), 'utf8')) as { lines: Addition[] }).lines;
const boardDir = join(ROOT, 'content/storyboards');
const boards: Storyboard[] = readdirSync(boardDir)
  .filter((f) => f.endsWith('.json'))
  .sort()
  .map((f) => JSON.parse(readFileSync(join(boardDir, f), 'utf8')) as Storyboard);

describe('script parser', () => {
  it('reads every chapter, sub-chapter and section of the script', () => {
    expect(script.map((c) => c.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    const sub = findSubchapter(script, '1a')!;
    expect(sub.id).toBe('1א');
    expect(sub.title).toBe('סדרה חשבונית');
    expect(sub.goal).toContain('להבין מה זו סדרה');
    expect(sub.sections.map((s) => s.title)).toEqual([
      'פתיחה', 'מה זו סדרה', 'ההגדרה והאיבר הכללי', 'הסכום', 'תכונות שימושיות', 'דוגמה בסגנון בגרות', 'טעויות נפוצות', 'סיכום', 'דף נוסחאות – 1א',
    ]);
    const lines = sub.sections.flatMap((s) => s.lines);
    expect(lines).toHaveLength(45);
    expect(lines[0]).toEqual({ id: '1a.1.1', speaker: 'יעל', text: 'ברוכים הבאים לסדרת ההכנה לבגרות במתמטיקה, 5 יחידות. אני יעל.' });
    // the formula sheet is not spoken, its bullets are kept for the board
    const sheet = sub.sections.at(-1)!;
    expect(sheet.lines).toEqual([]);
    expect(sheet.bullets[0]).toBe('איבר כללי: aₙ = a₁ + (n−1)·d');
    expect(slugOf('10ב')).toBe('10b');
  });

  it('keeps every spoken line free of Markdown', () => {
    for (const chapter of script) {
      for (const sub of chapter.subchapters) {
        expect(sub.sections.length, sub.id).toBeGreaterThan(3);
        for (const line of sub.sections.flatMap((s) => s.lines)) expect(line.text, line.id).not.toMatch(/\*\*|\\[.()-]/);
      }
    }
  });
});

describe('storyboards', () => {
  it('every storyboard matches the script: lines, words, ids, scenes', () => {
    expect(boards.length).toBeGreaterThan(0);
    for (const board of boards) expect(() => resolveStoryboard(board, script, additions), board.id).not.toThrow();
  });

  it('every formula and every bit of inline math renders in KaTeX', () => {
    for (const board of boards) {
      for (const action of board.beats.flatMap((b) => b.do)) {
        const sources: string[] = [];
        if ('tex' in action && action.tex) sources.push(partsToKatex(action.tex));
        for (const key of ['text', 'hint', 'sub'] as const) {
          const value = (action as Record<string, unknown>)[key];
          if (typeof value === 'string') sources.push(...splitMath(value).filter((r) => r.math).map((r) => r.value));
        }
        for (const tex of sources) expect(() => katex.renderToString(tex, KATEX_OPTIONS), `${board.id}: ${tex}`).not.toThrow();
      }
    }
  });

  it('the videos of a sub-chapter speak each of its lines exactly once, in order', () => {
    const bySub = new Map<string, Storyboard[]>();
    for (const board of boards) bySub.set(board.subchapter, [...(bySub.get(board.subchapter) ?? []), board]);
    for (const [id, list] of bySub) {
      const sub = findSubchapter(script, id)!;
      const spoken = list.flatMap((b) => resolveStoryboard(b, script, additions).lines.filter((l) => !l.added).map((l) => l.id));
      expect(spoken, id).toEqual(sub.sections.flatMap((s) => s.lines.map((l) => l.id)));
    }
  });

  it('pins actions to the word being said, and reports every mismatch at once', () => {
    const video = resolveStoryboard(boards.find((b) => b.id === '1a-1')!, script, additions);
    const line = video.lines.find((l) => l.text.startsWith('בשתי דרכים'))!;
    const parts = video.actions.filter((a) => a.lineId === line.id && a.action.act === 'part');
    expect(parts.map((p) => line.text.slice(p.at, p.at + 2))).toEqual(['3n', 'וע']);
    expect(video.lines.at(-1)).toMatchObject({ added: true, speaker: 'עומר', text: 'ובסרטון הבא: הסכום.' });
    expect(video.chapters.map((c) => c.title)).toEqual(['פתיחה', 'מה זו סדרה', 'ההגדרה והאיבר הכללי']);

    const broken: Storyboard = {
      id: 'x', subchapter: '1א', title: '', sections: ['פתיחה', 'אין כזה'],
      beats: [
        { line: 'אני יעל', do: [{ act: 'part', id: 'nothing', n: 1 }, { word: 'מילה שאין', act: 'clear' }] },
        { line: 'אני', do: [] },
      ],
    };
    expect(() => resolveStoryboard(broken, script)).toThrow(StoryboardError);
    try {
      resolveStoryboard(broken, script);
    } catch (error) {
      const message = String((error as Error).message);
      expect(message).toContain('section "אין כזה"');
      expect(message).toContain('no formula with this id');
      expect(message).toContain('"מילה שאין" is not in the line');
      expect(message).toContain('"אני" matches 2 lines');
    }
  });

  it('the 1א example video stops for the student before each solution', () => {
    const video = resolveStoryboard(boards.find((b) => b.id === '1a-3')!, script, additions);
    const tries = video.actions.filter((a) => a.action.act === 'try');
    expect(tries).toHaveLength(2);
    for (const t of tries) expect(t.at).toBe(-1);
    expect(video.sheet).toHaveLength(6);
  });
});

describe('formula sheet pages', () => {
  it('keeps a short sheet on one page and cuts a long one into pages of about equal text, in order', () => {
    const short = ['a'.repeat(50), 'b'.repeat(50)];
    expect(sheetPages(short)).toEqual([short]);
    const long = Array.from({ length: 13 }, (_, i) => String(i).padEnd(70, 'x'));
    const pages = sheetPages(long);
    expect(pages).toHaveLength(2);
    expect(pages.flat()).toEqual(long);
    expect(Math.abs(pages[0].length - pages[1].length)).toBeLessThanOrEqual(1);
  });
});
