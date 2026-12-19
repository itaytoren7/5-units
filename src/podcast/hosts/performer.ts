import type { Viseme } from '../captions';
import type { Who } from './Host';
import type { Scene } from './director';
import { REST, type MouthShape } from './mouth';
import { approach, restPose, type Arm, type Pose } from './rig';

/**
 * Hand gestures, for the hand that is free (`main`) and the other one. Omer's main hand is his
 * right, Yael's is her left (her right holds the pen). Lifts in degrees off the desk, turns in
 * degrees at the wrist (negative points the fingers up), slides in px toward the middle.
 */
interface Gesture {
  main: Arm;
  other: Arm;
  /** Seconds the pose is held at its peak. */
  hold: [number, number];
  /** Repeat on the next peaks this many extra times (beats). */
  beats: number;
}

const STILL: Arm = { lift: 0, turn: 0, slide: 0 };
const SPEAKING_GESTURES: Gesture[] = [
  // a beat: the hand rises a touch and drops back on the syllable
  { main: { lift: 9, turn: -22, slide: 1 }, other: STILL, hold: [0.12, 0.25], beats: 1 },
  // open palm, "you see"
  { main: { lift: 15, turn: -52, slide: 2 }, other: { lift: 7, turn: -24, slide: 0 }, hold: [0.7, 1.3], beats: 0 },
  // a raised hand, making the point
  { main: { lift: 21, turn: -68, slide: 4 }, other: STILL, hold: [0.6, 1.1], beats: 0 },
  // both hands, counting it out
  { main: { lift: 8, turn: -20, slide: 0 }, other: { lift: 8, turn: -20, slide: 0 }, hold: [0.12, 0.22], beats: 2 },
  // placing the idea on the desk
  { main: { lift: 5, turn: -10, slide: 7 }, other: STILL, hold: [0.9, 1.4], beats: 0 },
];
/** Showing the board: a hand raised toward it, held while the eyes are on it. */
const POINT: Gesture = { main: { lift: 24, turn: -78, slide: 3 }, other: STILL, hold: [0.9, 1.3], beats: 0 };
const LISTENING_GESTURES: Gesture[] = [
  // hands come together
  { main: { lift: 0, turn: -4, slide: 11 }, other: { lift: 0, turn: -4, slide: 11 }, hold: [4, 9], beats: 0 },
  // the pen (or a finger) taps
  { main: STILL, other: { lift: 1.5, turn: -7, slide: 0 }, hold: [0.1, 0.16], beats: 3 },
  // back to resting flat
  { main: STILL, other: STILL, hold: [3, 7], beats: 0 },
];

/**
 * One host's behaviour: where they look, when they blink, how they breathe, how they lean in to
 * the mic, and how their mouth follows the voice. Every frame it turns the director's scene into
 * a pose; the rig draws it. All randomness comes from a small seeded generator, so the two hosts
 * never move in step and a test can replay a run.
 */

export interface PerformerInput {
  scene: Scene;
  /** The mouth the voice track asks for (only used while this host speaks). */
  viseme: Viseme;
  /** Loudness 0..1 of the voice right now. */
  level: number;
  /** Loudness a moment ahead (about 150ms), so a gesture can land on the peak rather than chase it. */
  levelAhead: number;
  /** Seconds since the previous frame, already clamped. */
  dt: number;
  /** Large movements off, blinks and lips still on. */
  calm: boolean;
  /** Where a board is beside the hosts, as a direction on screen (x to the right, y down). */
  board?: { x: number; y: number };
  /** The viewer is trying an exercise: nobody speaks, Omer thinks it over looking at the question. */
  thinking?: boolean;
}

/** Something happening on the board: a new thing shown, a mistake written, a mistake fixed. */
export type BoardNews = 'show' | 'mistake' | 'fix';

/** Where the eyes can rest, as iris offsets (x to the host's right, y down). */
type GazeTarget = 'camera' | 'partner' | 'notes' | 'away' | 'board';

function mulberry(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth noise in -1..1 from a few sines with unrelated periods. */
function drift(t: number, seed: number): number {
  return 0.5 * Math.sin(t * 0.61 + seed) + 0.3 * Math.sin(t * 1.37 + seed * 2.1) + 0.2 * Math.sin(t * 2.9 + seed * 0.7);
}

const MOUTH_TAU: Record<keyof MouthShape, number> = { open: 0.028, wide: 0.055, round: 0.06, teeth: 0.03, smile: 0.25 };
const MOUTH_KEYS = Object.keys(MOUTH_TAU) as (keyof MouthShape)[];

export class Performer {
  readonly who: Who;
  /** +1 when the partner (and this host's mic) is to the right, -1 to the left. */
  private readonly side: 1 | -1;
  private readonly random: () => number;
  private readonly seed: number;
  readonly pose: Pose;

  // clocks in wall time (seconds of animation), unaffected by seeks
  private clock = 0;
  private breathPeriod: number;

  // eyes
  private gazeTarget: GazeTarget = 'camera';
  private gazeX = 0;
  private gazeY = 0;
  private saccadeX = 0;
  private saccadeY = 0;
  private nextSaccade = 0.6;
  private nextGazeChange = 2;
  private blinkAt = 1.5;
  private blinkPhase = -1; // -1 idle, else seconds into the blink
  private blinkAgain = false;

  // head and body
  private lean = 0; // 0 listening, 1 at the mic
  private nodPhase = -1;
  private nodSize = 1;
  private nodCount = 1;
  private breathIn = 0; // a short extra breath before taking a turn
  private seenLine: object | null = null;

  // reactions to the words
  private reaction: 'ask' | 'agree' | 'disagree' | 'shake' | null = null;
  private reactionStart = 0;
  private reactionUntil = 0;
  private reactedLine: object | null = null;
  private smileGoal = REST.smile;

  // the hair, a damped spring hanging off the head
  private hairX = 0;
  private hairY = 0;
  private hairRot = 0;
  private hairVX = 0;
  private hairVY = 0;
  private hairVRot = 0;

  // hands
  private gesture: Gesture | null = null;
  private gestureUp = false; // waiting for the peak (false) or holding at it (true)
  private gestureUntil = 0;
  private beatsLeft = 0;
  private nextGesture = 1.5;
  private armsMain: Arm = { ...STILL };
  private armsOther: Arm = { ...STILL };
  private peakArmed = true; // a loud syllable counts once, until the voice dips again

  // the board (videos only)
  private board: { x: number; y: number } | null = null;
  private thinking = 0; // eases 0..1 into the thinking look
  private quietUntil = 0; // board news is noticed at most this often
  private nextLook: { target: GazeTarget; at: number; hold: number } | null = null;

  constructor(who: Who, seed = who === 'yael' ? 7 : 13) {
    this.who = who;
    this.side = who === 'omer' ? 1 : -1;
    this.seed = seed;
    this.random = mulberry(seed);
    this.breathPeriod = who === 'yael' ? 4.1 : 4.7;
    this.clock = this.random() * 10;
    this.pose = restPose();
  }

  /** Puts everything back to the resting pose at once (after a seek, or when the strip mounts). */
  reset(): void {
    this.gazeTarget = 'camera';
    this.gazeX = this.gazeY = this.saccadeX = this.saccadeY = 0;
    this.blinkPhase = -1;
    this.nodPhase = -1;
    this.lean = 0;
    this.breathIn = 0;
    this.gesture = null;
    this.nextGesture = this.clock + 1 + this.random();
    this.reaction = null;
    this.reactedLine = null;
    this.nextLook = null;
    this.thinking = 0;
    this.hairX = this.hairY = this.hairRot = this.hairVX = this.hairVY = this.hairVRot = 0;
    Object.assign(this.armsMain, STILL);
    Object.assign(this.armsOther, STILL);
    Object.assign(this.pose.arms.l, STILL);
    Object.assign(this.pose.arms.r, STILL);
    Object.assign(this.pose.mouth, REST);
  }

  update(input: PerformerInput): void {
    const { scene, dt, calm } = input;
    this.clock += dt;
    this.board = input.board ?? null;
    const speaking = scene.speaker === this.who;
    const listening = scene.playing && scene.speaker !== null && !speaking;

    this.updateConversation(scene, speaking, listening);
    this.updateGaze(speaking, listening, dt, calm, !!input.thinking);
    this.updateBlink(dt);
    this.updateMouth(input, speaking, dt);
    this.updateBody(input, speaking, listening, dt, calm);
    this.updateHands(input, speaking, listening, dt, calm);
  }

  /**
   * Something happened on the board. The speaker looks at it (and now and then shows it with a
   * hand); the listener sometimes glances. A mistake: Omer, who wrote it, looks at the board. A fix:
   * Yael looks at Omer, then at the board.
   */
  notice(news: BoardNews, speaking: boolean, calm: boolean): void {
    if (!this.board) return;
    const r = this.random();
    if (news === 'mistake') {
      if (this.who === 'omer') this.setGaze('board', 1.6 + r * 0.6);
      else if (r < 0.5) this.setGaze('board', 0.9);
      this.quietUntil = this.clock + 1.5;
      return;
    }
    if (news === 'fix') {
      if (this.who === 'yael') {
        this.setGaze('partner', 0.5);
        this.nextLook = { target: 'board', at: this.clock + 0.5, hold: 1.3 };
      } else this.setGaze('board', 1.3);
      this.quietUntil = this.clock + 1.8;
      return;
    }
    if (this.clock < this.quietUntil) return;
    this.quietUntil = this.clock + 1.6 + r;
    if (speaking) {
      this.setGaze('board', 0.8 + r * 0.6);
      if (!calm && this.random() < 0.4) {
        this.gesture = POINT;
        this.gestureUp = true;
        this.gestureUntil = this.clock + this.holdOf(POINT);
        this.beatsLeft = 0;
      }
    } else if (r < 0.55) this.setGaze('board', 0.7 + r * 0.6);
  }

  // ---------------------------------------------------------------------------------------------

  /**
   * Gestures. While speaking, one is picked every few seconds and waits for the next loud syllable
   * to land on; while listening, the hands shift now and then (together, tapping, flat).
   */
  private updateHands(input: PerformerInput, speaking: boolean, listening: boolean, dt: number, calm: boolean): void {
    const { levelAhead } = input;
    const t = this.clock;
    // a peak: the voice about to rise past 0.7 after having dipped below 0.4
    if (levelAhead < 0.4) this.peakArmed = true;
    const peak = this.peakArmed && levelAhead >= 0.7;
    if (peak) this.peakArmed = false;

    if (calm) {
      this.gesture = null;
    } else if (!this.gesture) {
      if (t >= this.nextGesture) {
        if (speaking) {
          this.gesture = SPEAKING_GESTURES[Math.floor(this.random() * SPEAKING_GESTURES.length)];
          this.gestureUp = false;
          this.gestureUntil = t + 1.2; // a gesture that finds no syllable is dropped
        } else if (listening || !input.scene.playing) {
          this.gesture = LISTENING_GESTURES[Math.floor(this.random() * LISTENING_GESTURES.length)];
          this.gestureUp = true;
          this.gestureUntil = t + this.holdOf(this.gesture);
        }
        if (this.gesture) this.beatsLeft = this.gesture.beats;
        else this.nextGesture = t + 0.5;
      }
    } else if (!this.gestureUp) {
      // waiting for a syllable to land on
      if (peak) {
        this.gestureUp = true;
        this.gestureUntil = t + this.holdOf(this.gesture);
      } else if (t >= this.gestureUntil || !speaking) {
        this.finishGesture(speaking);
      }
    } else if (t >= this.gestureUntil) {
      if (this.beatsLeft > 0 && speaking) {
        this.beatsLeft -= 1;
        this.gestureUp = false;
        this.gestureUntil = t + 0.6;
      } else {
        this.finishGesture(speaking);
      }
    }
    // a listener's long pose ends when they start talking
    if (this.gesture && speaking && this.gesture.hold[0] >= 3) this.finishGesture(true);

    const up = this.gesture !== null && this.gestureUp;
    const main = up ? this.gesture!.main : STILL;
    const other = up ? this.gesture!.other : STILL;
    // hands rise fast and settle back slower
    const tauMain = main.lift > this.armsMain.lift ? 0.07 : 0.16;
    const tauOther = other.lift > this.armsOther.lift ? 0.07 : 0.16;
    this.armsMain = this.ease(this.armsMain, main, dt, tauMain);
    this.armsOther = this.ease(this.armsOther, other, dt, tauOther);
    const arms = this.pose.arms;
    const [mine, theirs] = this.who === 'omer' ? [arms.r, arms.l] : [arms.l, arms.r];
    Object.assign(mine, this.armsMain);
    Object.assign(theirs, this.armsOther);
  }

  private holdOf(g: Gesture): number {
    return g.hold[0] + this.random() * (g.hold[1] - g.hold[0]);
  }

  private finishGesture(speaking: boolean): void {
    this.gesture = null;
    this.nextGesture = this.clock + (speaking ? 1.2 + this.random() * 3 : 2 + this.random() * 6);
  }

  private ease(current: Arm, target: Arm, dt: number, tau: number): Arm {
    return {
      lift: approach(current.lift, target.lift, dt, tau),
      turn: approach(current.turn, target.turn, dt, tau * 1.1),
      slide: approach(current.slide, target.slide, dt, tau * 1.6),
    };
  }

  // ---------------------------------------------------------------------------------------------

  /** Reacts to the conversation's events: lines ending, turns about to change. */
  private updateConversation(scene: Scene, speaking: boolean, listening: boolean): void {
    // a new line of mine: on a long first sentence, sometimes glance away as if gathering the thought
    if (scene.line && scene.line !== this.seenLine) {
      this.seenLine = scene.line;
      if (speaking && scene.line.opensTurn && scene.line.end - scene.line.start > 2.5 && this.random() < 0.3) {
        this.setGaze('away', 0.7 + this.random() * 0.5);
      }
    }
    const ended = scene.ended;
    if (ended) {
      if (ended.speaker === this.who) {
        // my sentence ended: blink, and glance at the partner now and then
        if (this.random() < 0.55) this.blinkSoon();
        if (this.random() < 0.4) this.setGaze('partner', 0.5 + this.random() * 0.8);
      } else if (listening || scene.speaker === null) {
        // the partner's sentence ended: a small nod sometimes, a blink sometimes
        if (this.random() < 0.3) this.nod(0.6 + this.random() * 0.4, 1);
        if (this.random() < 0.3) this.blinkSoon();
      }
    }
    // the partner is about to speak: look at them a moment before they start
    if (!speaking && scene.nextSpeaker && scene.nextSpeaker !== this.who && scene.untilTurn < 0.45 && this.gazeTarget !== 'partner') {
      this.setGaze('partner', 1.2 + this.random() * 1.5);
    }
    // what the words call for
    const line = scene.line;
    if (line && line !== this.reactedLine && scene.playing) {
      const since = scene.t - line.start;
      if (speaking && line.question && scene.untilEnd < 0.8) {
        // asking: brows up, head tilted, until just after the sentence ends
        this.reactedLine = line;
        this.react('ask', scene.untilEnd + 0.5);
        if (this.random() < 0.6) this.setGaze('partner', scene.untilEnd + 0.8);
      } else if (speaking && line.reaction === 'disagree' && since > 0.25) {
        this.reactedLine = line;
        this.react('shake', 0.7);
      } else if (listening && line.reaction && since > 0.35) {
        // the word has most likely been said by now
        this.reactedLine = line;
        if (line.reaction === 'agree') {
          this.react('agree', 1.6);
          this.nod(0.9, 2);
        } else {
          this.react('disagree', 1.3);
        }
        this.setGaze('partner', 1.6);
      }
    }
    // I am about to speak: a short breath in
    if (!speaking && scene.nextSpeaker === this.who && scene.untilTurn < 0.5 && this.breathIn <= 0) this.breathIn = 1;
  }

  private react(kind: 'ask' | 'agree' | 'disagree' | 'shake', seconds: number): void {
    this.reaction = kind;
    this.reactionStart = this.clock;
    this.reactionUntil = this.clock + seconds;
  }

  /** How far into the reaction we are, 0..1 rising over the first 150ms and falling over the last 250ms. */
  private reactionWeight(): number {
    if (!this.reaction) return 0;
    if (this.clock >= this.reactionUntil) {
      this.reaction = null;
      return 0;
    }
    const rise = Math.min(1, (this.clock - this.reactionStart) / 0.15);
    const fall = Math.min(1, (this.reactionUntil - this.clock) / 0.25);
    const w = Math.min(rise, fall);
    return w * w * (3 - 2 * w);
  }

  private setGaze(target: GazeTarget, hold: number): void {
    this.gazeTarget = target;
    this.nextGazeChange = this.clock + hold;
    this.nextSaccade = this.clock + 0.15;
  }

  private blinkSoon(): void {
    this.blinkAt = Math.min(this.blinkAt, this.clock + 0.08);
  }

  private nod(size: number, count: number): void {
    if (this.nodPhase >= 0) return;
    this.nodPhase = 0;
    this.nodSize = size;
    this.nodCount = count;
  }

  private gazeOffset(target: GazeTarget): [number, number] {
    switch (target) {
      case 'partner':
        return [2.1 * this.side, 0.25];
      case 'notes':
        return [-0.8 * this.side, 1.5];
      case 'away':
        return [-1.5 * this.side, -1.2];
      case 'board': {
        // toward the board, a touch higher while thinking (eyes up on the question)
        const b = this.board ?? { x: 0, y: -1 };
        return [b.x * 2.3, b.y * 1.5 - 0.3 - this.thinking * 0.4];
      }
      default:
        return [0, 0];
    }
  }

  private updateGaze(speaking: boolean, listening: boolean, dt: number, calm: boolean, thinking: boolean): void {
    this.thinking = approach(this.thinking, thinking ? 1 : 0, dt, 0.4);
    if (this.nextLook && this.clock >= this.nextLook.at) {
      this.setGaze(this.nextLook.target, this.nextLook.hold);
      this.nextLook = null;
    }
    // thinking it over: Omer keeps his eyes on the question; Yael watches him, and the question
    if (thinking && this.board && this.clock >= this.nextGazeChange) {
      const r = this.random();
      if (this.who === 'omer') this.setGaze(r < 0.85 ? 'board' : 'away', r < 0.85 ? 2.5 + this.random() * 2 : 0.8);
      else this.setGaze(r < 0.6 ? 'partner' : 'board', 2 + this.random() * 2.5);
    }
    // where to look, chosen now and then
    if (this.clock >= this.nextGazeChange) {
      const r = this.random();
      let target: GazeTarget;
      if (speaking) target = r < 0.6 ? 'camera' : r < 0.85 ? 'partner' : r < 0.95 ? 'notes' : 'away';
      else if (listening) target = r < 0.68 ? 'partner' : r < 0.85 ? 'camera' : r < 0.95 ? 'notes' : 'away';
      else target = r < 0.6 ? 'camera' : r < 0.8 ? 'partner' : 'notes';
      const hold = speaking ? 1.5 + this.random() * 3 : 2 + this.random() * 4;
      this.setGaze(target, hold);
    }
    // small jumps around the target, the way eyes never quite hold still
    if (this.clock >= this.nextSaccade) {
      const reach = calm ? 0.12 : 0.45;
      this.saccadeX = (this.random() * 2 - 1) * reach;
      this.saccadeY = (this.random() * 2 - 1) * reach * 0.6;
      this.nextSaccade = this.clock + 0.35 + this.random() * 2.2;
    }
    const [tx, ty] = this.gazeOffset(this.gazeTarget);
    // the eyes move fast: most of the way in about 60ms
    this.gazeX = approach(this.gazeX, tx + this.saccadeX, dt, 0.035);
    this.gazeY = approach(this.gazeY, ty + this.saccadeY, dt, 0.035);
    this.pose.gaze.x = this.gazeX;
    this.pose.gaze.y = this.gazeY;
  }

  private updateBlink(dt: number): void {
    if (this.blinkPhase < 0 && this.clock >= this.blinkAt) {
      this.blinkPhase = 0;
      this.blinkAgain = this.random() < 0.12;
    }
    let closed = 0;
    if (this.blinkPhase >= 0) {
      this.blinkPhase += dt;
      const p = this.blinkPhase;
      // shut in 70ms, open again over 130ms
      closed = p < 0.07 ? p / 0.07 : p < 0.2 ? 1 - (p - 0.07) / 0.13 : 0;
      closed = closed * closed * (3 - 2 * closed);
      if (p >= 0.2) {
        this.blinkPhase = -1;
        if (this.blinkAgain) {
          this.blinkAgain = false;
          this.blinkAt = this.clock + 0.12;
        } else {
          this.blinkAt = this.clock + 2.2 + this.random() * 4.5;
        }
      }
    }
    // one eye leads the other by a hair, so the blink is not mechanical
    this.pose.lids.l = closed;
    this.pose.lids.r = Math.max(0, Math.min(1, closed * 1.08 - 0.04));
  }

  private updateMouth(input: PerformerInput, speaking: boolean, dt: number): void {
    const target = this.pose.mouth;
    const goal: MouthShape = speaking
      ? { open: input.viseme.open, wide: input.viseme.wide, round: input.viseme.round, teeth: input.viseme.teeth, smile: 0.1 }
      : { ...REST, smile: this.smileGoal };
    for (const key of MOUTH_KEYS) target[key] = approach(target[key], goal[key], dt, MOUTH_TAU[key]);
  }

  private updateBody(input: PerformerInput, speaking: boolean, listening: boolean, dt: number, calm: boolean): void {
    const { level } = input;
    const t = this.clock;
    // breathing: a slow rise of the chest and the head, with a quicker breath before speaking
    const breath = 0.5 - 0.5 * Math.cos((t / this.breathPeriod) * Math.PI * 2);
    if (this.breathIn > 0) this.breathIn = Math.max(0, this.breathIn - dt / 0.45);
    const inhale = this.breathIn > 0 ? Math.sin(this.breathIn * Math.PI) : 0;
    const rise = calm ? 0 : breath * 1.0 + inhale * 1.4;

    // lean to the mic while speaking, settle back while listening
    const wantLean = calm ? 0 : speaking ? 1 : listening ? -0.35 : 0;
    this.lean = approach(this.lean, wantLean, dt, speaking ? 0.45 : 0.8);

    // nods: one or two dips of the head
    let nodY = 0;
    let nodRot = 0;
    if (this.nodPhase >= 0) {
      this.nodPhase += dt;
      const span = 0.42 * this.nodCount;
      if (this.nodPhase >= span) this.nodPhase = -1;
      else {
        const s = Math.sin((this.nodPhase / 0.42) * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5;
        nodY = s * 2.2 * this.nodSize;
        nodRot = s * 1.2 * this.nodSize * this.side;
      }
    }

    // reactions: a question raises the brows and tilts the head; agreement smiles; disagreement
    // frowns, and the one disagreeing shakes their head
    // under reduced motion the face still reacts, the head does not move
    const w = this.reactionWeight();
    const kind = this.reaction;
    const askTilt = kind === 'ask' && !calm ? w * 2.4 * this.side : 0;
    const askBrow = kind === 'ask' ? -w * 1.7 : 0;
    const think = this.who === 'omer' ? this.thinking : this.thinking * 0.3;
    const thinkTilt = calm ? 0 : think * 2 * -this.side;
    const frown = kind === 'disagree' ? w * 1.3 : 0;
    const shake = kind === 'shake' && !calm ? w * Math.sin((t - this.reactionStart) * Math.PI * 2 * 3.2) * 1.8 : 0;
    if (calm) nodY = nodRot = 0;
    this.smileGoal = kind === 'agree' ? REST.smile + w * 0.6 : kind === 'disagree' ? REST.smile - w * 0.45 : REST.smile;

    // the head: a little life always, emphasis on loud syllables while speaking
    const sway = calm ? 0 : drift(t, this.seed);
    const sway2 = calm ? 0 : drift(t * 0.8 + 3, this.seed + 5);
    const emphasis = speaking && !calm ? level * level : 0;
    const head = this.pose.head;
    head.x = this.lean * 2.6 * this.side + sway * 0.9 + shake;
    head.y = -rise * 0.8 + nodY + emphasis * 0.7 + sway2 * 0.5;
    head.rot = this.lean * 1.6 * this.side + sway * 1.1 + nodRot + (speaking ? sway2 * 0.8 : 0) + askTilt + thinkTilt;

    // the shoulders follow the lean and the breath
    const torso = this.pose.torso;
    torso.rot = this.lean * 1.1 * this.side + sway * 0.25;
    torso.rise = rise;

    // brows lift a touch on emphasis; the inner ends lead a frown
    const browLift = -emphasis * 0.6 + askBrow + think * 0.5;
    this.pose.brows.l = browLift + frown * (this.side < 0 ? 1.15 : 0.85);
    this.pose.brows.r = browLift + frown * (this.side > 0 ? 1.15 : 0.85);

    // the hair follows the head a beat late and swings past it
    if (calm) {
      this.hairX = head.x;
      this.hairY = head.y;
      this.hairRot = head.rot;
    } else {
      const steps = Math.max(1, Math.ceil(dt / 0.016));
      const h = dt / steps;
      for (let i = 0; i < steps; i += 1) {
        this.hairVX += (110 * (head.x - this.hairX) - 12 * this.hairVX) * h;
        this.hairVY += (140 * (head.y - this.hairY) - 14 * this.hairVY) * h;
        this.hairVRot += (110 * (head.rot - this.hairRot) - 12 * this.hairVRot) * h;
        this.hairX += this.hairVX * h;
        this.hairY += this.hairVY * h;
        this.hairRot += this.hairVRot * h;
      }
    }
    this.pose.hair.x = this.hairX;
    this.pose.hair.y = this.hairY;
    this.pose.hair.rot = this.hairRot;
  }
}
