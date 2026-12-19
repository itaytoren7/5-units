import { describe, expect, it } from 'vitest';
import { alignWords, findPauses, spokenWeight, timeAtOffset, tokenize } from './align';

describe('word alignment', () => {
  it('splits a line into words with their offsets', () => {
    expect(tokenize('a-n שווה 3n ועוד 2.')).toEqual([
      { text: 'a-n', offset: 0 },
      { text: 'שווה', offset: 4 },
      { text: '3n', offset: 9 },
      { text: 'ועוד', offset: 12 },
      { text: '2.', offset: 17 },
    ]);
    // numbers take longer to say than their length in characters
    expect(spokenWeight('5050')).toBeGreaterThan(spokenWeight('שווה'));
  });

  it('finds pauses inside the line but not at its edges', () => {
    const loud = Array(30).fill(1000);
    const quiet = Array(12).fill(10);
    const levels = [...Array(5).fill(10), ...loud, ...quiet, ...loud, ...Array(4).fill(10)];
    const pauses = findPauses(levels);
    expect(pauses).toHaveLength(1);
    expect(pauses[0].start).toBeCloseTo(0.35, 5);
    expect(pauses[0].end).toBeCloseTo(0.47, 5);
  });

  it('pins phrase ends to the pauses and covers the line without gaps or overlaps', () => {
    const text = 'שתי דרכים. הראשונה היא נוסחה, והשנייה כלל נסיגה.';
    // two pauses, a bit later than an even split would put them
    const pauses = [{ start: 1.2, end: 1.6 }, { start: 3.3, end: 3.5 }];
    const words = alignWords(text, 5, pauses);
    expect(words.map((w) => w.text)).toEqual(tokenize(text).map((w) => w.text));
    // the word before each pause ends where the pause starts; the next starts as it ends
    expect(words[1].end).toBeCloseTo(1.2, 3);
    expect(words[2].start).toBeCloseTo(1.6, 3);
    expect(words[4].end).toBeCloseTo(3.3, 3);
    expect(words[5].start).toBeCloseTo(3.5, 3);
    expect(words.at(-1)!.end).toBeCloseTo(5, 3);
    for (let i = 1; i < words.length; i += 1) expect(words[i].start).toBeGreaterThanOrEqual(words[i - 1].end - 1e-9);
    // an action on "נוסחה" fires as that word starts
    const offset = text.indexOf('נוסחה');
    expect(timeAtOffset(words, offset, 10, 15)).toBeCloseTo(10 + words[4].start, 6);
    expect(timeAtOffset(words, -1, 10, 15)).toBe(15);
  });

  it('ignores a pause too far from any phrase end, and leaves the timing even', () => {
    const words = alignWords('אחת שתיים שלוש ארבע', 4, [{ start: 3.9, end: 3.95 }]);
    expect(words).toHaveLength(4);
    expect(words[0].start).toBe(0);
    expect(words.at(-1)!.end).toBeCloseTo(4, 3);
  });
});
