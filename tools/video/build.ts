/**
 * Builds the videos of a sub-chapter: script + storyboard + TTS → one audio file and one timeline
 * per video, in public/videos/.
 *
 *   npm run build:video 1a            all videos of 1א
 *   npm run build:video 1a-2          one video
 *   npm run build:video 1a -- --dry   only list what would be synthesized (no API calls)
 *   npm run build:video 1a -- --preview
 *        no API calls: lines not synthesized yet are silent, timed by an estimate of their
 *        length. Written to public/videos/preview/ (git-ignored), to check the boards on screen
 *        at /videos/<id>?preview before the voices exist.
 *
 * The Gemini key is read from GEMINI_API_KEY, or from tools/video/.env, or tools/podcast/.env.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { alignWords, findPauses, timeAtOffset, tokenize } from '../../src/videos/align.ts';
import { findSubchapter, parseScript } from '../../src/videos/script.ts';
import { resolveStoryboard, SHEET_PAGE_SECONDS, sheetPages, type Action, type Addition, type ResolvedVideo, type Storyboard } from '../../src/videos/storyboard.ts';
import type { Timeline, VideoEntry } from '../../src/videos/timeline.ts';
import { encodeM4a, frameLevels, pcmFromWav, seconds, silence, trimSilence, voiceTrack } from './audio.ts';
import { cachedTts, geminiTts, spokenWords, type Pronunciation } from './tts.ts';

const ROOT = join(import.meta.dirname, '..', '..');
const preview = process.argv.includes('--preview');
const OUT = join(ROOT, 'public', 'videos', ...(preview ? ['preview'] : []));
/** Preview: seconds per character of a line not synthesized yet (the voices' average pace). */
const SECONDS_PER_CHAR = 1 / 9.1;
const CACHE = join(ROOT, 'tools', 'video', '.cache');

/** Silence around and between lines, in seconds. */
const GAP = { lead: 0.6, sameSpeaker: 0.5, turn: 0.35, clear: 0.3, afterTry: 0.6, tail: 1.2 };
const CONCURRENCY = 3;

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const dry = process.argv.includes('--dry');
const target = args[0];
if (!target) {
  console.error('usage: npm run build:video <sub-chapter or video>, e.g. 1a or 1a-2');
  process.exit(1);
}

function readKey(): string {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  for (const file of [join(ROOT, 'tools/video/.env'), join(ROOT, 'tools/podcast/.env')]) {
    if (!existsSync(file)) continue;
    const m = /^GEMINI_API_KEY\s*=\s*["']?([^"'\s]+)/m.exec(readFileSync(file, 'utf8'));
    if (m) return m[1];
  }
  console.error('No Gemini key: set GEMINI_API_KEY or put it in tools/video/.env (git-ignored).');
  process.exit(1);
}

const json = <T>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const script = parseScript(readFileSync(join(ROOT, 'tools/podcast/podcast-script-5-units.md'), 'utf8'));
const additions = json<{ lines: Addition[] }>(join(ROOT, 'content/video-additions.json')).lines;
const dictionary = json<{ entries: Pronunciation[] }>(join(ROOT, 'content/pronunciation.json')).entries;

const slug = target.split('-')[0];
const sub = findSubchapter(script, slug);
if (!sub) {
  console.error(`No sub-chapter ${slug} in the script.`);
  process.exit(1);
}
const boardDir = join(ROOT, 'content/storyboards');
const boards = readdirSync(boardDir)
  .filter((f) => f.endsWith('.json') && (target.includes('-') ? f === `${target}.json` : f.startsWith(`${slug}-`)))
  .sort()
  .map((f) => json<Storyboard>(join(boardDir, f)));
if (!boards.length) {
  console.error(`No storyboards for ${target} in content/storyboards.`);
  process.exit(1);
}
const videos = boards.map((b) => resolveStoryboard(b, script, additions));

/** What is sent to the TTS for a line, word by word. */
function ttsOf(text: string): { words: string[]; text: string } {
  const words = spokenWords(tokenize(text).map((w) => w.text), dictionary);
  return { words, text: words.join(' ') };
}

// a dry run needs the same cache keys but never calls the API, so it needs no key
const cache = cachedTts(geminiTts(dry || preview ? '' : readKey()), CACHE);

// ---------------------------------------------------------------------------------------------
// 1. Synthesize every line that is not cached yet, a few at a time.
// ---------------------------------------------------------------------------------------------

/**
 * Audio far longer than its text: the TTS sometimes keeps talking past the line (2b.3.8: 63
 * characters, 39 s of speech, most of it not in the script). The voices speak ~6–9 characters a second.
 */
const tooLong = (text: string, pcm: Buffer) => seconds(pcm) > text.length / 4 + 8;

const jobs = videos.flatMap((v) => v.lines.map((l) => ({ video: v.id, line: l, tts: ttsOf(l.text) })));
// a cached recording that ran on is made again
const runOn = jobs.filter((j) => cache.has(j.tts.text, j.line.speaker) && tooLong(j.tts.text, pcmFromWav(readFileSync(cache.pathFor(j.tts.text, j.line.speaker)))));
for (const j of runOn) {
  console.log(`  ${j.line.id}: the cached recording runs far past its text; it is made again`);
  if (!dry && !preview) unlinkSync(cache.pathFor(j.tts.text, j.line.speaker));
}
const missing = jobs.filter((j) => !cache.has(j.tts.text, j.line.speaker) || runOn.includes(j));
console.log(`${target}: ${videos.length} video(s), ${jobs.length} lines, ${jobs.length - missing.length} cached, ${missing.length} to synthesize.`);
if (dry) {
  for (const j of missing) console.log(`  ${j.line.id} ${j.line.speaker}: ${j.tts.text.slice(0, 80)}`);
  process.exit(0);
}
let done = 0;
const queue = preview ? [] : [...missing];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      // a recording that runs on is made again (twice at most), then kept with a warning
      for (let attempt = 1; ; attempt += 1) {
        const { pcm } = await cache.get(job.tts.text, job.line.speaker);
        if (!tooLong(job.tts.text, pcm)) break;
        if (attempt === 3) {
          console.log(`  ${job.line.id}: still ${seconds(pcm).toFixed(0)} s after 3 attempts; kept, listen to it`);
          break;
        }
        console.log(`  ${job.line.id}: ${seconds(pcm).toFixed(0)} s for ${job.tts.text.length} characters; making it again`);
        unlinkSync(cache.pathFor(job.tts.text, job.line.speaker));
      }
      done += 1;
      console.log(`  [${done}/${missing.length}] ${job.line.id}`);
    }
  }),
);

// ---------------------------------------------------------------------------------------------
// 2. Lay each video out: lines with pauses between them, words timed inside each line.
// ---------------------------------------------------------------------------------------------

function firstAct(video: ResolvedVideo, lineId: string): Action['act'] | undefined {
  return video.actions.find((a) => a.lineId === lineId && a.at === 0)?.action.act;
}

mkdirSync(OUT, { recursive: true });
const entries: VideoEntry[] = [];
for (const [index, video] of videos.entries()) {
  const parts: Buffer[] = [silence(GAP.lead)];
  let clock = GAP.lead;
  const lines: Timeline['lines'] = [];
  for (const [i, line] of video.lines.entries()) {
    if (i > 0) {
      const prev = video.lines[i - 1];
      let gap = prev.speaker === line.speaker ? GAP.sameSpeaker : GAP.turn;
      if (firstAct(video, line.id) === 'clear') gap += GAP.clear;
      if (video.actions.some((a) => a.lineId === prev.id && a.action.act === 'try')) gap += GAP.afterTry;
      parts.push(silence(gap));
      clock += gap;
    }
    const spoken = ttsOf(line.text);
    const estimated = preview && !cache.has(spoken.text, line.speaker);
    const pcm = estimated ? silence(Math.max(1, line.text.length * SECONDS_PER_CHAR)) : trimSilence((await cache.get(spoken.text, line.speaker)).pcm);
    const duration = seconds(pcm);
    const words = alignWords(line.text, duration, estimated ? [] : findPauses(frameLevels(pcm)), spoken.words);
    lines.push({
      id: line.id,
      speaker: line.speaker,
      text: line.text,
      section: line.section,
      added: line.added,
      start: round(clock),
      end: round(clock + duration),
      words: words.map((w) => ({ o: w.offset, s: round(clock + w.start), e: round(clock + w.end) })),
    });
    parts.push(pcm);
    clock += duration;
  }
  const tail = video.sheet.length ? SHEET_PAGE_SECONDS * sheetPages(video.sheet).length : GAP.tail;
  parts.push(silence(tail));
  clock += tail;

  const byId = new Map(lines.map((l) => [l.id, l]));
  const events: Timeline['events'] = video.actions.map((a, order) => {
    const line = byId.get(a.lineId)!;
    const words = line.words.map((w) => ({ text: '', offset: w.o, start: w.s - line.start, end: w.e - line.start }));
    return { t: round(timeAtOffset(words, a.at, line.start, line.end)), line: a.lineId, order, ...a.action };
  });
  events.sort((x, y) => x.t - y.t || x.order - y.order);

  const pcm = Buffer.concat(parts);
  const audio = `${video.id}.m4a`;
  encodeM4a(pcm, join(OUT, audio));
  const timeline: Timeline = {
    version: 1,
    id: video.id,
    subchapter: video.subchapter,
    title: video.title,
    duration: round(seconds(pcm)),
    lines,
    events,
    chapters: video.chapters.map((c) => ({ title: c.title, t: byId.get(c.lineId)!.start })),
    sheet: video.sheet,
    voice: voiceTrack(pcm, join(ROOT, 'tools/podcast')),
  };
  writeFileSync(join(OUT, `${video.id}.timeline.json`), JSON.stringify(timeline));
  const chapter = script.find((c) => c.subchapters.includes(sub))!;
  entries.push({
    id: video.id,
    subchapter: sub.id,
    subchapterTitle: sub.title,
    chapter: chapter.number,
    chapterTitle: chapter.title,
    index: index + 1,
    title: video.title,
    duration: timeline.duration,
    audio: preview ? `preview/${audio}` : audio,
    timeline: `${preview ? 'preview/' : ''}${video.id}.timeline.json`,
  });
  console.log(`${video.id}${preview ? ' (preview)' : ''}: ${formatTime(timeline.duration)}, ${lines.length} lines, ${events.length} board events → ${join(OUT, audio).slice(ROOT.length + 1)}`);
}

// ---------------------------------------------------------------------------------------------
// 3. The list of videos the site shows.
// ---------------------------------------------------------------------------------------------

const manifestPath = join(OUT, 'videos.json');
const previous = existsSync(manifestPath) ? json<{ videos: VideoEntry[] }>(manifestPath).videos : [];
const merged = [...previous.filter((v) => !entries.some((e) => e.id === v.id)), ...entries].sort(
  (a, b) => a.chapter - b.chapter || a.subchapter.localeCompare(b.subchapter, 'he') || a.index - b.index,
);
writeFileSync(manifestPath, JSON.stringify({ version: 1, videos: merged }, null, 1));
console.log(`${manifestPath.slice(ROOT.length + 1)}: ${merged.length} video(s).`);

function round(n: number): number {
  return Math.round(n * 1000) / 1000;
}
function formatTime(s: number): string {
  return `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
}
