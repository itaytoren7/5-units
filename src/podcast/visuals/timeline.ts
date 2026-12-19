import type { Cue } from '../captions';
import type { Scene } from './types';

/** A scene pinned to the audio: when it starts, when it ends, and when each of its steps begins. */
export interface TimedScene {
  scene: Scene;
  index: number;
  start: number;
  end: number;
  /** Start time of every step; `steps[0] === start`. */
  steps: number[];
}

export interface Timeline {
  scenes: TimedScene[];
  /** Anchors that matched no caption sentence (shown in tests, ignored at runtime). */
  missing: string[];
}

/** Quotes, dashes and spacing differ between the script and the captions; compare without them. */
export function normalizeCueText(text: string): string {
  return text
    .replace(/["'״׳“”„`]/g, '')
    .replace(/[-‐-―־]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function findCue(cues: Cue[], needle: string, from: number): number {
  const target = normalizeCueText(needle);
  for (let index = from; index < cues.length; index += 1) {
    if (normalizeCueText(cues[index].text).includes(target)) return index;
  }
  return -1;
}

/**
 * Pins every scene to the sentence it names. Anchors are searched forward only, so a phrase that
 * recurs ("בדיוק.") resolves to its next occurrence after the previous anchor.
 */
export function buildTimeline(scenes: Scene[], cues: Cue[], duration: number): Timeline {
  const timed: Array<Omit<TimedScene, 'end'>> = [];
  const missing: string[] = [];
  let cursor = 0;

  scenes.forEach((scene, index) => {
    const at = findCue(cues, scene.at, cursor);
    if (at < 0) {
      missing.push(scene.at);
      return;
    }
    cursor = at;
    const steps = [cues[at].start];
    let stepCursor = at + 1;
    for (const anchor of scene.steps ?? []) {
      const found = findCue(cues, anchor, stepCursor);
      if (found < 0) {
        missing.push(anchor);
        continue;
      }
      steps.push(cues[found].start);
      stepCursor = found + 1;
    }
    timed.push({ scene, index, start: steps[0], steps });
    // The next scene may begin on the sentence right after this scene's last step, not before it.
    cursor = Math.max(at + 1, stepCursor);
  });

  const end = Math.max(duration, cues.length ? cues[cues.length - 1].start + 1 : 0);
  return {
    scenes: timed.map((scene, index) => ({ ...scene, end: timed[index + 1]?.start ?? end })),
    missing,
  };
}

export interface Position {
  /** Index into `timeline.scenes`, or -1 before the first scene (the title card). */
  scene: number;
  step: number;
  stepTime: number;
  stepLength: number;
  time: number;
}

/** Where the picture should be at `time`. A small lead, like the captions, so it moves with the voice. */
export function locate(timeline: Timeline, time: number): Position {
  const t = time + 0.05;
  const scenes = timeline.scenes;
  let index = -1;
  for (let i = 0; i < scenes.length && scenes[i].start <= t; i += 1) index = i;
  if (index < 0) {
    const first = scenes[0]?.start ?? 0;
    return { scene: -1, step: 0, stepTime: Math.max(0, time), stepLength: first, time: Math.max(0, time) };
  }
  const scene = scenes[index];
  let step = 0;
  for (let i = 0; i < scene.steps.length && scene.steps[i] <= t; i += 1) step = i;
  const stepStart = scene.steps[step];
  const stepEnd = scene.steps[step + 1] ?? scene.end;
  return {
    scene: index,
    step,
    stepTime: Math.max(0, time - stepStart),
    stepLength: Math.max(0.5, stepEnd - stepStart),
    time: Math.max(0, time - scene.start),
  };
}
