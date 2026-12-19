import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { boardNews, captionPieces, conversationOf, groupVideos, lineAt, neighbours, wordAt } from './catalog.ts';
import type { Timeline, TimelineLine, VideoEntry } from './timeline.ts';

const dir = join(import.meta.dirname, '../../public/videos');
const timeline = JSON.parse(readFileSync(join(dir, '1a-1.timeline.json'), 'utf8')) as Timeline;
const videos = (JSON.parse(readFileSync(join(dir, 'videos.json'), 'utf8')) as { videos: VideoEntry[] }).videos;

const line = (text: string, offsets: number[]): TimelineLine => ({
  id: 'x',
  speaker: 'יעל',
  text,
  section: 's',
  added: false,
  start: 0,
  end: 3,
  words: offsets.map((o, i) => ({ o, s: i, e: i + 0.9 })),
});

describe('video catalog', () => {
  it('groups by chapter and sub-chapter, in order, with neighbours', () => {
    const groups = groupVideos(videos);
    expect(groups[0].subchapters[0].videos.map((v) => v.id)).toEqual(['1a-1', '1a-2', '1a-3']);
    expect(neighbours(videos, '1a-2').prev?.id).toBe('1a-1');
    expect(neighbours(videos, '1a-2').next?.id).toBe('1a-3');
  });

  it('gives the hosts the conversation: turns change with the speaker, the voice comes along', () => {
    const c = conversationOf(timeline);
    expect(c.cues).toHaveLength(timeline.lines.length);
    expect(c.cues[0].turn).toBe(0);
    expect(c.voice?.levels.length).toBeGreaterThan(100);
    const news = boardNews(timeline);
    expect(news.length).toBeGreaterThan(10);
    for (let i = 1; i < news.length; i += 1) if (news[i].kind === 'show' && news[i - 1].kind === 'show') expect(news[i].t - news[i - 1].t).toBeGreaterThanOrEqual(1.2);
  });

  it('finds the line and the word at a moment', () => {
    const first = timeline.lines[0];
    expect(lineAt(timeline.lines, first.start + 0.01)).toBe(0);
    expect(lineAt(timeline.lines, 0)).toBe(-1);
    expect(wordAt(first, first.start - 1)).toBe(-1);
    expect(wordAt(first, first.end)).toBe(first.words.length - 1);
  });

  it('keeps Latin terms in captions left-to-right, word by word', () => {
    const l = line('למשל a-n שווה 3n ועוד 2.', [0, 5, 9, 14, 17, 22]);
    const pieces = captionPieces(l);
    expect(pieces.filter((p) => p.ltr).map((p) => p.text)).toEqual(['a-n', '3n']);
    expect(pieces.map((p) => p.text).join('')).toBe(l.text);
    const glued = captionPieces(line('a-n שווה S-n פחות S-n-פחות-1.', [0, 4, 9, 13, 18]));
    expect(glued.filter((p) => p.ltr).map((p) => p.text)).toEqual(['a-n', 'S-n', 'S-n']);
  });
});
