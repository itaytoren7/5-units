import { mouthPaths, REST, type MouthShape } from './mouth';

/**
 * The animation rig for one host. The SVG is drawn once by React; from then on the rig owns the
 * parts marked with `data-part` and moves them by setting attributes, never by re-rendering.
 * It draws whatever pose it is handed; the smoothing and the behaviour live in the performer.
 */

const f = (n: number) => n.toFixed(2);

/** Moves `current` toward `target` with time constant `tau` seconds, independent of the frame rate. */
export function approach(current: number, target: number, dt: number, tau: number): number {
  if (tau <= 0) return target;
  return current + (target - current) * (1 - Math.exp(-dt / tau));
}

/** Everything that moves on a host, in the host's own coordinates (origin at the base of the neck). */
export interface Pose {
  /** Head offset in px and tilt in degrees, about the base of the neck. */
  head: { x: number; y: number; rot: number };
  /** Where the hair is: the head's motion a beat late, so it swings and settles. */
  hair: { x: number; y: number; rot: number };
  /** Iris offset in px: x toward the host's right, y down. */
  gaze: { x: number; y: number };
  /** How closed each eyelid is, 0 open to 1 shut. */
  lids: { l: number; r: number };
  /** Brow offset in px, negative is raised. */
  brows: { l: number; r: number };
  /** Shoulders: tilt in degrees about the desk line, and how much the chest rises with the breath. */
  torso: { rot: number; rise: number };
  /** Each arm: how far the forearm lifts off the desk (degrees about the elbow), how the hand turns
   * at the wrist (degrees, negative points the fingers up) and how far it slides toward the middle. */
  arms: { l: Arm; r: Arm };
  mouth: MouthShape;
}

export interface Arm {
  lift: number;
  turn: number;
  slide: number;
}

export function restPose(): Pose {
  return {
    head: { x: 0, y: 0, rot: 0 },
    hair: { x: 0, y: 0, rot: 0 },
    gaze: { x: 0, y: 0 },
    lids: { l: 0, r: 0 },
    brows: { l: 0, r: 0 },
    torso: { rot: 0, rise: 0 },
    arms: { l: { lift: 0, turn: 0, slide: 0 }, r: { lift: 0, turn: 0, slide: 0 } },
    mouth: { ...REST },
  };
}

/** The elbows, where the forearms pivot: at the desk's far edge. */
const ELBOW = { x: 60, y: 100 };

/** Where the jaw hinges: level with the ears. Lower points move more, so the chin drops most. */
const JAW_HINGE = -55;
const CHIN = -17;
/** The desk line in host coordinates; the torso leans about it. */
const DESK = 100;

/** The attributes the mouth parts take for a shape: data-part → attribute → value. */
export function mouthAttributes(shape: MouthShape): Record<string, Record<string, string>> {
  const m = mouthPaths(shape);
  const stretch = 1 + m.jawDrop / (CHIN - JAW_HINGE);
  return {
    cavityClip: { d: m.cavity },
    cavity: { d: m.cavity },
    teeth: { d: m.teethUpper },
    tongue: { d: m.tongue },
    lipLower: { d: m.lower },
    lipUpper: { d: m.upper },
    lipLine: { d: m.lipLine },
    jaw: { transform: `translate(0 ${JAW_HINGE}) scale(1 ${f(stretch)}) translate(0 ${-JAW_HINGE})` },
  };
}

/** The transforms the rest of the pose sets: data-part → transform. */
export function poseAttributes(pose: Pose, lidTops: { l: number; r: number }, hairGive = 0.35): Record<string, string> {
  const headT = `translate(${f(pose.head.x)} ${f(pose.head.y)}) rotate(${f(pose.head.rot)})`;
  const lid = (closed: number, top: number) => `translate(0 ${f(top)}) scale(1 ${f(Math.max(0.001, closed))}) translate(0 ${f(-top)})`;
  // lifting rotates the forearm about the elbow; the direction flips with the side
  const arm = (a: Arm, side: 1 | -1) => `translate(${f(-a.slide * side)} 0) translate(${f(ELBOW.x * side)} ${ELBOW.y}) rotate(${f(a.lift * side)}) translate(${f(-ELBOW.x * side)} ${-ELBOW.y})`;
  // the hair on the head (bangs, curls) sits inside the head group, so it only gets the lag
  const lagX = (pose.hair.x - pose.head.x) * hairGive;
  const lagY = (pose.hair.y - pose.head.y) * hairGive;
  const lagRot = (pose.hair.rot - pose.head.rot) * hairGive;
  return {
    armL: arm(pose.arms.l, -1),
    armR: arm(pose.arms.r, 1),
    head: headT,
    hairBack: `translate(${f(pose.hair.x)} ${f(pose.hair.y)}) rotate(${f(pose.hair.rot)})`,
    hairFront: `translate(${f(lagX)} ${f(lagY)}) rotate(${f(lagRot)} 0 -62)`,
    neck: `translate(${f(pose.head.x * 0.35)} ${f(pose.head.y * 0.5)})`,
    irisL: `translate(${f(pose.gaze.x)} ${f(pose.gaze.y)})`,
    irisR: `translate(${f(pose.gaze.x)} ${f(pose.gaze.y)})`,
    lidL: lid(pose.lids.l, lidTops.l),
    lidR: lid(pose.lids.r, lidTops.r),
    browL: `translate(0 ${f(pose.brows.l)})`,
    browR: `translate(0 ${f(pose.brows.r)})`,
    torso: `translate(0 ${DESK}) rotate(${f(pose.torso.rot)}) scale(1 ${f(1 + pose.torso.rise * 0.012)}) translate(0 ${-DESK})`,
  };
}

export class HostRig {
  private readonly parts = new Map<string, SVGElement>();
  private readonly written = new Map<string, string>();
  private readonly lidTops: { l: number; r: number };
  /** The hands' own placement, drawn by React; the wrist turn is appended to it. */
  private readonly handBase: { l: string; r: string };
  /** How much the hair on the head swings: curls more than bangs. */
  private readonly hairGive: number;

  constructor(root: Element) {
    for (const el of root.querySelectorAll<SVGElement>('[data-part]')) {
      const name = el.dataset.part;
      if (name && !this.parts.has(name)) this.parts.set(name, el);
    }
    this.lidTops = { l: Number(this.parts.get('lidL')?.dataset.top ?? -60), r: Number(this.parts.get('lidR')?.dataset.top ?? -60) };
    this.handBase = { l: this.parts.get('handL')?.getAttribute('transform') ?? '', r: this.parts.get('handR')?.getAttribute('transform') ?? '' };
    this.hairGive = this.parts.get('host')?.dataset.who === 'omer' ? 0.5 : 0.3;
  }

  part(name: string): SVGElement | undefined {
    return this.parts.get(name);
  }

  /** Draws the pose, touching only the attributes whose value changed since the last frame. */
  apply(pose: Pose): void {
    const mouth = mouthAttributes(pose.mouth);
    for (const name in mouth) {
      for (const attr in mouth[name]) this.set(name, attr, mouth[name][attr]);
    }
    const rest = poseAttributes(pose, this.lidTops, this.hairGive);
    for (const name in rest) this.set(name, 'transform', rest[name]);
    this.set('handL', 'transform', `${this.handBase.l} rotate(${f(pose.arms.l.turn)})`);
    this.set('handR', 'transform', `${this.handBase.r} rotate(${f(pose.arms.r.turn)})`);
  }

  private set(name: string, attr: string, value: string): void {
    const el = this.parts.get(name);
    if (!el) return;
    const key = `${name}.${attr}`;
    if (this.written.get(key) === value) return;
    this.written.set(key, value);
    el.setAttribute(attr, value);
  }
}
