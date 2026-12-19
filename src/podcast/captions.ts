/** Synced captions: one cue per sentence, with the time it starts. Produced by tools/podcast/captions.py. */

export interface Cue {
  start: number;
  speaker: string;
  text: string;
  /** Index of the dialogue turn the sentence belongs to. */
  turn: number;
}

/**
 * The voice through the episode, for the hosts' mouths. `levels`: one digit 0..9 of loudness per
 * frame. `shapes` (optional): four digits per frame, jaw opening / lips spread ("ee") / lips rounded
 * ("oo") / teeth nearly closed ("s"), from a spectral analysis of the audio.
 */
export interface VoiceLevels {
  fps: number;
  levels: string;
  shapes?: string;
}

/** The mouth at one instant, each 0..1. */
export interface Viseme {
  open: number;
  wide: number;
  round: number;
  teeth: number;
}

export interface CaptionsFile {
  version: number;
  duration: number;
  cues: Cue[];
  voice?: VoiceLevels;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function sanitizeCaptions(raw: unknown): CaptionsFile | null {
  if (!isRecord(raw) || !Array.isArray(raw.cues)) return null;
  const cues: Cue[] = [];
  for (const item of raw.cues) {
    if (!isRecord(item) || typeof item.start !== 'number' || typeof item.text !== 'string') continue;
    cues.push({
      start: Math.max(0, item.start),
      text: item.text,
      speaker: typeof item.speaker === 'string' ? item.speaker : '',
      turn: typeof item.turn === 'number' ? item.turn : cues.length,
    });
  }
  cues.sort((a, b) => a.start - b.start);
  const file: CaptionsFile = { version: typeof raw.version === 'number' ? raw.version : 1, duration: typeof raw.duration === 'number' ? raw.duration : 0, cues };
  const voice = raw.voice;
  if (isRecord(voice) && typeof voice.fps === 'number' && voice.fps > 0 && typeof voice.levels === 'string' && /^[0-9]*$/.test(voice.levels)) {
    file.voice = { fps: voice.fps, levels: voice.levels };
    if (typeof voice.shapes === 'string' && voice.shapes.length === 4 * voice.levels.length && /^[0-9]*$/.test(voice.shapes)) {
      file.voice.shapes = voice.shapes;
    }
  }
  return file;
}

const CLOSED: Viseme = { open: 0, wide: 0, round: 0, teeth: 0 };

/**
 * The mouth shape at `time`, blended between frames. Without a `shapes` track the jaw simply
 * follows the loudness. Writes into `out` when given, so a frame loop allocates nothing.
 */
export function voiceShape(voice: VoiceLevels | undefined, time: number, out: Viseme = { ...CLOSED }): Viseme {
  if (!voice || !voice.levels) return Object.assign(out, CLOSED);
  const position = time * voice.fps;
  const index = Math.floor(position);
  if (index < 0 || index >= voice.levels.length) return Object.assign(out, CLOSED);
  const t = position - index;
  const next = index + 1 < voice.levels.length ? index + 1 : index;
  const shapes = voice.shapes;
  if (!shapes) {
    const level = voiceLevel(voice, time);
    out.open = level;
    out.wide = 0;
    out.round = 0;
    out.teeth = 0;
    return out;
  }
  const a = index * 4;
  const b = next * 4;
  const mix = (k: number) => {
    const from = shapes.charCodeAt(a + k) - 48;
    const to = shapes.charCodeAt(b + k) - 48;
    return (from + (to - from) * t) / 9;
  };
  out.open = mix(0);
  out.wide = mix(1);
  out.round = mix(2);
  out.teeth = mix(3);
  return out;
}

/** Loudness 0..1 at `time`, blended between frames so a mouth moves smoothly. 0 past either end. */
export function voiceLevel(voice: VoiceLevels | undefined, time: number): number {
  if (!voice || !voice.levels) return 0;
  const position = time * voice.fps;
  const index = Math.floor(position);
  if (index < 0 || index >= voice.levels.length) return 0;
  const a = voice.levels.charCodeAt(index) - 48;
  const b = index + 1 < voice.levels.length ? voice.levels.charCodeAt(index + 1) - 48 : a;
  return (a + (b - a) * (position - index)) / 9;
}

/** Index of the cue being spoken at `time`, or -1 before the first one. Cues are sorted by start. */
export function activeCueIndex(cues: Cue[], time: number): number {
  let low = 0;
  let high = cues.length - 1;
  let found = -1;
  // A small lead so a line lights up as the voice reaches it rather than a frame later.
  const t = time + 0.05;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (cues[mid].start <= t) {
      found = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return found;
}

const cache = new Map<string, Promise<CaptionsFile | null>>();

export function fetchCaptions(url: string): Promise<CaptionsFile | null> {
  let pending = cache.get(url);
  if (!pending) {
    pending = fetch(url, { cache: 'no-cache' })
      .then((response) => (response.ok ? response.json() : null))
      .then((json) => sanitizeCaptions(json))
      .catch(() => null);
    cache.set(url, pending);
    // A failed fetch should be retried next time, not remembered forever.
    pending.then((result) => {
      if (!result) cache.delete(url);
    });
  }
  return pending;
}
