import type { CaptionsFile } from '../captions';
import type { Who } from './Host';

/**
 * The director reads the captions ahead of time and tells each performer what is going on in the
 * conversation right now: who speaks, when the sentence ends, whether a turn is about to change,
 * and what the words call for (a question, agreement, disagreement).
 */

export type Reaction = 'agree' | 'disagree' | null;

export interface Line {
  start: number;
  end: number;
  speaker: Who | null;
  /** The sentence ends with a question mark. */
  question: boolean;
  /** What the sentence says to the listener. */
  reaction: Reaction;
  /** First sentence of the speaker's turn. */
  opensTurn: boolean;
}

export interface Timeline {
  lines: Line[];
  duration: number;
}

const SPEAKER_OF: Record<string, Who> = { 'יעל': 'yael', 'עומר': 'omer' };
const AGREE = /(^|[\s,.!?…"׳'])(בדיוק|נכון|יפה|מצוין|מעולה|כל הכבוד|בול)(?=$|[\s,.!?…"׳'])/;
const DISAGREE = /(לא נכון|טעות|לא בדיוק|לא ממש|רגע, לא|זה לא)/;

export function buildTimeline(captions: CaptionsFile | null): Timeline {
  if (!captions) return { lines: [], duration: 0 };
  const cues = captions.cues;
  const lines: Line[] = cues.map((cue, i) => {
    const text = cue.text.trim();
    const speaker = SPEAKER_OF[cue.speaker] ?? null;
    return {
      start: cue.start,
      end: i + 1 < cues.length ? cues[i + 1].start : captions.duration || cue.start + 3,
      speaker,
      question: /[?؟]\s*$/.test(text),
      reaction: DISAGREE.test(text) ? 'disagree' : AGREE.test(text) ? 'agree' : null,
      opensTurn: i === 0 || cues[i - 1].turn !== cue.turn,
    };
  });
  return { lines, duration: captions.duration };
}

/** Index of the line being spoken at `t`, or -1 before the first. */
export function lineAt(timeline: Timeline, t: number): number {
  const lines = timeline.lines;
  let low = 0;
  let high = lines.length - 1;
  let found = -1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (lines[mid].start <= t) {
      found = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return found;
}

/** What a performer needs to know about this instant of the conversation. */
export interface Scene {
  /** Audio time, seconds. */
  t: number;
  playing: boolean;
  /** Who is talking now (null in a pause between lines, or when paused). */
  speaker: Who | null;
  /** The line being spoken, if any. */
  line: Line | null;
  /** Seconds until the current line ends (Infinity when idle). */
  untilEnd: number;
  /** Seconds until someone else starts talking (Infinity if nobody will). */
  untilTurn: number;
  /** Who takes the next turn. */
  nextSpeaker: Who | null;
  /** The line that just ended, for one frame after it ends. */
  ended: Line | null;
}

export class Director {
  private timeline: Timeline;
  private lastIndex = -1;

  constructor(timeline: Timeline) {
    this.timeline = timeline;
  }

  frame(t: number, playing: boolean): Scene {
    const lines = this.timeline.lines;
    const index = playing ? lineAt(this.timeline, t) : -1;
    const line = index >= 0 ? lines[index] : null;
    let ended: Line | null = null;
    if (playing && this.lastIndex >= 0 && index === this.lastIndex + 1) ended = lines[this.lastIndex];
    this.lastIndex = index;

    let untilTurn = Infinity;
    let nextSpeaker: Who | null = null;
    if (playing) {
      for (let i = Math.max(0, index + 1); i < lines.length && lines[i].start - t < 6; i += 1) {
        if (lines[i].speaker !== (line?.speaker ?? null)) {
          untilTurn = lines[i].start - t;
          nextSpeaker = lines[i].speaker;
          break;
        }
      }
    }
    const speaker = line && t < line.end ? line.speaker : null;
    return { t, playing, speaker, line, untilEnd: line ? line.end - t : Infinity, untilTurn, nextSpeaker, ended };
  }
}
