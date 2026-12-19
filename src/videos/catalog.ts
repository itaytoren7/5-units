/**
 * The videos the site has (public/videos/videos.json, written by the video build), grouped by
 * chapter and sub-chapter, and what the player needs from a timeline: the conversation for the
 * hosts, the board news they react to, and captions that keep math left-to-right.
 */
import type { CaptionsFile } from '../podcast/captions.ts';
import type { BoardNews } from '../podcast/hosts/performer.ts';
import type { Timeline, TimelineLine, VideoEntry } from './timeline.ts';

const base = () => ((typeof import.meta.env !== 'undefined' && import.meta.env.BASE_URL) || '/').replace(/\/?$/, '/');

/** The list of videos; `preview` = the boards-only previews (`npm run build:video <slug> -- --preview`). */
export const videosIndexUrl = (preview = false) => `${base()}videos/${preview ? 'preview/' : ''}videos.json`;
export const videoAssetUrl = (file: string) => `${base()}videos/${file}`;

export interface SubchapterGroup {
  id: string;
  title: string;
  videos: VideoEntry[];
}
export interface ChapterGroup {
  chapter: number;
  title: string;
  subchapters: SubchapterGroup[];
}

export function groupVideos(videos: readonly VideoEntry[]): ChapterGroup[] {
  const chapters: ChapterGroup[] = [];
  for (const v of videos) {
    let chapter = chapters.find((c) => c.chapter === v.chapter);
    if (!chapter) chapters.push((chapter = { chapter: v.chapter, title: v.chapterTitle, subchapters: [] }));
    let sub = chapter.subchapters.find((s) => s.id === v.subchapter);
    if (!sub) chapter.subchapters.push((sub = { id: v.subchapter, title: v.subchapterTitle, videos: [] }));
    sub.videos.push(v);
  }
  for (const c of chapters) for (const s of c.subchapters) s.videos.sort((a, b) => a.index - b.index);
  return chapters;
}

/** The videos before and after this one, in watching order. */
export function neighbours(videos: readonly VideoEntry[], id: string): { prev?: VideoEntry; next?: VideoEntry } {
  const order = groupVideos(videos).flatMap((c) => c.subchapters.flatMap((s) => s.videos));
  const i = order.findIndex((v) => v.id === id);
  return i < 0 ? {} : { prev: order[i - 1], next: order[i + 1] };
}

// ---------------------------------------------------------------------------------------------
// For the hosts
// ---------------------------------------------------------------------------------------------

/** The timeline as the captions file the hosts' director reads (one cue per line, a turn per change of speaker). */
export function conversationOf(timeline: Timeline): CaptionsFile {
  let turn = 0;
  const cues = timeline.lines.map((line, i) => {
    if (i > 0 && line.speaker !== timeline.lines[i - 1].speaker) turn += 1;
    return { start: line.start, speaker: line.speaker, text: line.text, turn };
  });
  return { version: 1, duration: timeline.duration, cues, voice: timeline.voice };
}

/**
 * Board moments the hosts react to: a new thing shown (at most one every 1.2s, the performer
 * thins them further), a mistake written, a mistake fixed.
 */
export function boardNews(timeline: Timeline): { t: number; kind: BoardNews }[] {
  const out: { t: number; kind: BoardNews }[] = [];
  let last = -Infinity;
  for (const e of timeline.events) {
    if (e.act === 'mistake') out.push({ t: e.t, kind: 'mistake' });
    else if (e.act === 'fix') out.push({ t: e.t, kind: 'fix' });
    else if (['tex', 'text', 'solve', 'scene', 'step', 'title', 'sheet'].includes(e.act) && e.t - last >= 1.2) {
      out.push({ t: e.t, kind: 'show' });
      last = e.t;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Captions
// ---------------------------------------------------------------------------------------------

/** The line on screen at `t`: the one being said, held a moment into the pause after it. */
export function lineAt(lines: readonly TimelineLine[], t: number): number {
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    if (lines[i].start - 0.1 <= t) return t <= lines[i].end + 0.8 ? i : -1;
  }
  return -1;
}

/** Index of the word being said in a line at `t` (-1 before the first). */
export function wordAt(line: TimelineLine, t: number): number {
  let found = -1;
  for (let i = 0; i < line.words.length; i += 1) if (line.words[i].s <= t) found = i;
  return found;
}

export interface CaptionPiece {
  text: string;
  /** Left-to-right (a term like a-n, 3n, S-12), isolated so the Hebrew around it cannot reorder it. */
  ltr: boolean;
  /** Index of the word this piece belongs to. */
  word: number;
}

/**
 * A caption line cut into pieces: each word (with the spaces after it), and inside a word the
 * Latin runs (`a-n`, `3n`, `S-n-פחות-1` → `S-n-` + `פחות-1`) marked left-to-right.
 */
export function captionPieces(line: TimelineLine): CaptionPiece[] {
  const text = line.text;
  const starts = line.words.map((w) => w.o);
  if (!starts.length) return [{ text, ltr: false, word: -1 }];
  const pieces: CaptionPiece[] = [];
  if (starts[0] > 0) pieces.push({ text: text.slice(0, starts[0]), ltr: false, word: -1 });
  starts.forEach((start, word) => {
    const chunk = text.slice(start, word + 1 < starts.length ? starts[word + 1] : text.length);
    for (const part of chunk.split(/([A-Za-z0-9][A-Za-z0-9.+=^/-]*[A-Za-z0-9]|[A-Za-z])/)) {
      if (!part) continue;
      pieces.push({ text: part, ltr: /[A-Za-z]/.test(part), word });
    }
  });
  return pieces;
}
