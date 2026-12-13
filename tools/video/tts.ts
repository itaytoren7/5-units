/**
 * Text to speech behind one small interface, so the provider can be swapped (ElevenLabs, Azure,
 * Google Cloud) without touching the build. Every line is synthesized on its own and cached by a
 * hash of what was sent: a line whose text, voice and settings did not change is never paid for twice.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Speaker } from '../../src/videos/script.ts';
import { pcmFromWav, wavFromPcm, SAMPLE_RATE } from './audio.ts';

export interface TtsProvider {
  /** Part of the cache key: changing the provider, model, voice or style means new audio. */
  readonly key: string;
  /** Mono 16-bit PCM at SAMPLE_RATE. */
  synthesize(text: string, speaker: Speaker): Promise<Buffer>;
}

// ---------------------------------------------------------------------------------------------
// Gemini: the same model, voices and style as the podcast, so Yael and Omer sound the same.
// ---------------------------------------------------------------------------------------------

const GEMINI_MODEL = 'gemini-3.8-flash-tts';
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const VOICES: Record<Speaker, { name: string; voice: string }> = {
  'יעל': { name: 'Yael', voice: 'Sulafat' },
  'עומר': { name: 'Omer', voice: 'Puck' },
};
const STYLE = 'Warm, clear and friendly educational podcast voice, in Hebrew, at a calm pace that suits high-school students.';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function geminiTts(apiKey: string): TtsProvider {
  return {
    key: `gemini|${GEMINI_MODEL}|${VOICES['יעל'].voice}|${VOICES['עומר'].voice}|${STYLE}`,
    async synthesize(text, speaker) {
      const who = VOICES[speaker];
      const body = {
        model: GEMINI_MODEL,
        input: [{ type: 'user_input', content: [{ type: 'text', text, annotations: [{ type: 'speech_metadata', speaker: who.name, style: STYLE }] }] }],
        response_format: { type: 'audio' },
        generation_config: { speech_config: { speakers: [{ speaker: 'Yael', voice: VOICES['יעל'].voice }, { speaker: 'Omer', voice: VOICES['עומר'].voice }] } },
      };
      for (let attempt = 1; ; attempt += 1) {
        try {
          const response = await fetch(GEMINI_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(240_000),
          });
          if (response.status === 404) throw new Error(`model ${GEMINI_MODEL} is not available`);
          if (!response.ok) throw Object.assign(new Error(`HTTP ${response.status}: ${(await response.text()).slice(0, 200)}`), { retry: true });
          const payload = (await response.json()) as { steps?: { type: string; content?: { type: string; data?: string; mime_type?: string }[] }[] };
          for (const step of payload.steps ?? []) {
            if (step.type !== 'model_output') continue;
            for (const part of step.content ?? []) {
              if (part.type === 'audio' && part.data) {
                const raw = Buffer.from(part.data, 'base64');
                const rate = /rate=(\d+)/.exec(part.mime_type ?? '');
                if (rate && Number(rate[1]) !== SAMPLE_RATE) throw new Error(`unexpected sample rate ${rate[1]}`);
                return raw.subarray(0, 4).toString() === 'RIFF' ? pcmFromWav(raw) : raw;
              }
            }
          }
          throw Object.assign(new Error('no audio in the response'), { retry: true });
        } catch (error) {
          const retry = (error as { retry?: boolean }).retry || (error as Error).name === 'TimeoutError' || (error as Error).name === 'TypeError';
          // a rate limit (429) only means "later": it gets more attempts than a real failure
          const limited = (error as Error).message.startsWith('HTTP 429');
          // the daily quota will not come back by waiting minutes: stop now (what was made is cached)
          if (limited && /per day/.test((error as Error).message)) throw new Error(`Gemini daily quota used up. ${(error as Error).message.match(/retry in [\dhms]+/)?.[0] ?? ''}`);
          if (!retry || attempt >= (limited ? 12 : 6)) throw error;
          const wait = Math.min(90, 5 * 2 ** (attempt - 1));
          console.log(`  ${(error as Error).message.slice(0, 120)}; retrying in ${wait}s`);
          await sleep(wait * 1000);
        }
      }
    },
  };
}

// ---------------------------------------------------------------------------------------------
// Pronunciation dictionary: applied only to what is sent to the TTS. Captions keep the script.
// ---------------------------------------------------------------------------------------------

export interface Pronunciation {
  /** A regular expression matched inside a single word (no spaces). */
  match: string;
  say: string;
  note?: string;
}

/** What the TTS should read for each word of the line, one entry per word (so timings map back). */
export function spokenWords(words: string[], dictionary: Pronunciation[]): string[] {
  const rules = dictionary.map((d) => ({ re: new RegExp(d.match, 'gu'), say: d.say }));
  return words.map((word) => rules.reduce((w, r) => w.replace(r.re, r.say), word));
}

// ---------------------------------------------------------------------------------------------
// Cache
// ---------------------------------------------------------------------------------------------

export function cachedTts(provider: TtsProvider, dir: string) {
  mkdirSync(dir, { recursive: true });
  return {
    pathFor(text: string, speaker: Speaker): string {
      const hash = createHash('sha256').update(`${provider.key}\n${speaker}\n${text}`).digest('hex').slice(0, 24);
      return join(dir, `${hash}.wav`);
    },
    has(text: string, speaker: Speaker): boolean {
      return existsSync(this.pathFor(text, speaker));
    },
    async get(text: string, speaker: Speaker): Promise<{ pcm: Buffer; cached: boolean }> {
      const path = this.pathFor(text, speaker);
      if (existsSync(path)) return { pcm: pcmFromWav(readFileSync(path)), cached: true };
      const pcm = await provider.synthesize(text, speaker);
      writeFileSync(path, wavFromPcm(pcm));
      return { pcm, cached: false };
    },
  };
}
