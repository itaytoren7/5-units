import type { ReactNode } from 'react';

/**
 * What a scene sees when it draws itself. Everything is derived from the audio clock, so pausing,
 * seeking and changing the speed keep the picture in step with the voices.
 */
export interface SceneView {
  /** 0 at the scene's first sentence, +1 at every `steps` sentence that has been reached. */
  step: number;
  /** Seconds since the current step began (audio time, not wall time). */
  stepTime: number;
  /** Seconds the current step lasts: until the next step, or the next scene. */
  stepLength: number;
  /** Seconds since the scene began. */
  time: number;
  /** The user asked for less motion: draw end states, skip continuous animation. */
  reduced: boolean;
}

export interface Scene {
  /** A piece of the caption sentence where the scene starts. Matched in order, after the previous scene. */
  at: string;
  /** Short heading shown above the scene and on the scene list. */
  title: string;
  /** Pieces of later sentences, each one advancing `step` by one. Matched in order inside the scene. */
  steps?: string[];
  render: (view: SceneView) => ReactNode;
}

export interface EpisodeVisuals {
  scenes: Scene[];
}
