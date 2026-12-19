/**
 * Word timings inside one spoken line. The TTS gives audio but no timestamps, so they are
 * estimated: each word gets a share of the line's speaking time by how long it takes to say, and
 * the boundaries after punctuation are pinned to the pauses actually heard in the audio. That keeps
 * the error inside a phrase (a few hundred ms at worst) instead of letting it build up over a line.
 *
 * Pure functions: used by the video build (Node) and tested with vitest.
 */

export interface WordTiming {
  text: string;
  /** Character offset of the word in the line. */
  offset: number;
  start: number;
  end: number;
}

export interface Silence {
  start: number;
  end: number;
}

/** Words of a line with their character offsets. */
export function tokenize(text: string): { text: string; offset: number }[] {
  const out: { text: string; offset: number }[] = [];
  const re = /\S+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) out.push({ text: m[0], offset: m.index });
  return out;
}

/** Roughly how long a word takes to say, in arbitrary units: digits and Latin letters are read as whole words. */
export function spokenWeight(word: string): number {
  let w = 1.2;
  for (const ch of word) {
    if (/[֐-׿]/.test(ch)) w += 1;
    else if (/[0-9]/.test(ch)) w += 2.6;
    else if (/[A-Za-z]/.test(ch)) w += 1.8;
    else if (ch === '.' || ch === '/') w += /\d[./]\d/.test(word) ? 2.5 : 0;
  }
  return w;
}

/** Ends a phrase, so the speaker probably pauses after it. */
export function endsPhrase(word: string): boolean {
  return /[,.?!:;…]["'”]?$/.test(word);
}

/**
 * Pauses inside a line: runs of quiet 10ms frames at least `minGap` long, not touching either end.
 * `levels` are RMS values per frame.
 */
export function findPauses(levels: number[], frame = 0.01, minGap = 0.07): Silence[] {
  if (!levels.length) return [];
  const sorted = [...levels].sort((a, b) => a - b);
  const floor = sorted[Math.floor(sorted.length * 0.05)];
  const loud = sorted[Math.floor(sorted.length * 0.95)];
  const threshold = floor + 0.08 * (loud - floor);
  const out: Silence[] = [];
  let start = -1;
  for (let i = 0; i <= levels.length; i += 1) {
    const quiet = i < levels.length && levels[i] <= threshold;
    if (quiet && start < 0) start = i;
    else if (!quiet && start >= 0) {
      if (start > 0 && i < levels.length && (i - start) * frame >= minGap) out.push({ start: start * frame, end: i * frame });
      start = -1;
    }
  }
  return out;
}

/**
 * Times every word of a line spoken over [0, duration] with the given internal pauses.
 * `spoken[i]` is what the TTS actually read for word i (after the pronunciation dictionary).
 */
export function alignWords(text: string, duration: number, pauses: Silence[], spoken?: string[]): WordTiming[] {
  const words = tokenize(text);
  if (!words.length) return [];
  const weights = words.map((w, i) => spokenWeight(spoken?.[i] ?? w.text));
  const speech = duration - pauses.reduce((s, p) => s + (p.end - p.start), 0);
  const total = weights.reduce((a, b) => a + b, 0);

  // Where each phrase boundary would fall if speech were even, in "speech seconds".
  // Pin each boundary to the nearest unused pause in order; a boundary with no pause near it stays free.
  const anchors: { word: number; pause: Silence }[] = [];
  let used = 0;
  let cum = 0;
  for (let i = 0; i < words.length - 1; i += 1) {
    cum += weights[i];
    if (!endsPhrase(words[i].text)) continue;
    const expected = toClock((cum / total) * speech, pauses);
    let best = -1;
    let bestDist = Infinity;
    for (let j = used; j < pauses.length; j += 1) {
      const center = (pauses[j].start + pauses[j].end) / 2;
      const dist = Math.abs(center - expected);
      if (dist < bestDist) {
        best = j;
        bestDist = dist;
      }
    }
    const window = 0.45 + 0.08 * (cum / total) * speech;
    if (best >= 0 && bestDist <= window) {
      anchors.push({ word: i, pause: pauses[best] });
      used = best + 1;
    }
  }

  // Lay the words out segment by segment between anchors.
  const out: WordTiming[] = [];
  let first = 0;
  let segStart = 0;
  const segments = [...anchors, { word: words.length - 1, pause: { start: duration, end: duration } }];
  for (const anchor of segments) {
    const last = anchor.word;
    const segEnd = anchor.pause.start;
    // pauses strictly inside this segment take time that belongs to no word
    const inner = pauses.filter((p) => p.start > segStart && p.end < segEnd);
    const segSpeech = segEnd - segStart - inner.reduce((s, p) => s + (p.end - p.start), 0);
    const segWeight = weights.slice(first, last + 1).reduce((a, b) => a + b, 0);
    let acc = 0;
    for (let i = first; i <= last; i += 1) {
      const from = segStart + skip((acc / segWeight) * segSpeech, segStart, inner);
      acc += weights[i];
      const to = segStart + skip((acc / segWeight) * segSpeech, segStart, inner);
      out.push({ text: words[i].text, offset: words[i].offset, start: round(from), end: round(to) });
    }
    first = last + 1;
    segStart = anchor.pause.end;
  }
  return out;
}

/** Speech-seconds → clock seconds, stepping over the pauses. */
function toClock(t: number, pauses: Silence[]): number {
  let clock = t;
  for (const p of pauses) {
    if (p.start <= clock) clock += p.end - p.start;
    else break;
  }
  return clock;
}

/** Offset of `t` speech-seconds after `origin`, stepping over the inner pauses that follow it. */
function skip(t: number, origin: number, inner: Silence[]): number {
  let clock = t;
  for (const p of inner) {
    if (p.start - origin <= clock) clock += p.end - p.start;
    else break;
  }
  return clock;
}

const round = (n: number) => Math.round(n * 1000) / 1000;

/** The time of the word holding character `offset` of a line (its start), or the line's end for `-1`. */
export function timeAtOffset(words: WordTiming[], offset: number, lineStart: number, lineEnd: number): number {
  if (offset < 0) return lineEnd;
  let found = words[0];
  for (const w of words) {
    if (w.offset <= offset) found = w;
    else break;
  }
  return found ? lineStart + found.start : lineStart;
}
