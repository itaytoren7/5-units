/** Raw audio helpers for the video build: WAV in and out, loudness per frame, trimming, encoding. */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const SAMPLE_RATE = 24000;

export function wavFromPcm(pcm: Buffer): Buffer {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

/** The PCM of a mono 16-bit WAV at SAMPLE_RATE (any chunk layout). */
export function pcmFromWav(wav: Buffer): Buffer {
  let pos = 12;
  let ok = false;
  while (pos + 8 <= wav.length) {
    const id = wav.toString('ascii', pos, pos + 4);
    const size = wav.readUInt32LE(pos + 4);
    if (id === 'fmt ') {
      const channels = wav.readUInt16LE(pos + 10);
      const rate = wav.readUInt32LE(pos + 12);
      const bits = wav.readUInt16LE(pos + 22);
      ok = channels === 1 && rate === SAMPLE_RATE && bits === 16;
    } else if (id === 'data') {
      if (!ok) throw new Error('expected mono 16-bit WAV at 24kHz');
      return wav.subarray(pos + 8, pos + 8 + size);
    }
    pos += 8 + size + (size & 1);
  }
  throw new Error('no audio data in WAV');
}

export const seconds = (pcm: Buffer) => pcm.length / 2 / SAMPLE_RATE;
export const silence = (s: number) => Buffer.alloc(Math.round(s * SAMPLE_RATE) * 2);

/** RMS of every 10ms frame. */
export function frameLevels(pcm: Buffer, frame = 0.01): number[] {
  const n = Math.round(SAMPLE_RATE * frame);
  const out: number[] = [];
  for (let i = 0; i + n * 2 <= pcm.length; i += n * 2) {
    let sum = 0;
    for (let j = 0; j < n; j += 1) {
      const s = pcm.readInt16LE(i + j * 2);
      sum += s * s;
    }
    out.push(Math.sqrt(sum / n));
  }
  return out;
}

/** Cuts the silence the TTS leaves before and after the speech, keeping a short margin. */
export function trimSilence(pcm: Buffer, margin = 0.03): Buffer {
  const levels = frameLevels(pcm);
  if (!levels.length) return pcm;
  const sorted = [...levels].sort((a, b) => a - b);
  const loud = sorted[Math.floor(sorted.length * 0.95)];
  const threshold = Math.max(sorted[Math.floor(sorted.length * 0.05)] * 2, loud * 0.04);
  let first = levels.findIndex((l) => l > threshold);
  let last = levels.length - 1 - [...levels].reverse().findIndex((l) => l > threshold);
  if (first < 0) return pcm;
  first = Math.max(0, first - Math.round(margin / 0.01));
  last = Math.min(levels.length - 1, last + Math.round(margin / 0.01));
  const bytes = Math.round(SAMPLE_RATE * 0.01) * 2;
  return pcm.subarray(first * bytes, (last + 1) * bytes);
}

/** AAC in an .m4a with afconvert (comes with macOS), the same format as the podcast episodes. */
export function encodeM4a(pcm: Buffer, out: string): void {
  const dir = mkdtempSync(join(tmpdir(), 'video-'));
  try {
    const wav = join(dir, 'audio.wav');
    writeFileSync(wav, wavFromPcm(pcm));
    execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '96000', '-q', '127', '-s', '3', wav, out]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** Loudness and mouth shapes for the hosts' lips, from the podcast's own analysis (tools/podcast/captions.py). */
export function voiceTrack(pcm: Buffer, podcastTools: string): { fps: number; levels: string; shapes?: string } {
  const dir = mkdtempSync(join(tmpdir(), 'video-'));
  try {
    const raw = join(dir, 'audio.pcm');
    writeFileSync(raw, pcm);
    const code = `import sys, json\nsys.path.insert(0, ${JSON.stringify(podcastTools)})\nimport captions\nprint(json.dumps(captions.voice_levels(open(${JSON.stringify(raw)}, 'rb').read())))`;
    return JSON.parse(execFileSync('python3', ['-c', code], { maxBuffer: 64 * 1024 * 1024 }).toString());
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

export function readPcm(path: string): Buffer {
  return pcmFromWav(readFileSync(path));
}
