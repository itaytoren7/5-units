/**
 * The mouth as a few numbers, and the lip paths they produce. Everything is relative to the
 * mouth's centre; the upper lip stays put (it lifts a little to show the teeth) while the lower
 * lip drops with the jaw. The same generator serves the still frame (REST) and every frame of
 * speech, so there is one source of truth for how the lips look.
 */
export interface MouthShape {
  /** Jaw opening, 0 (closed) to 1 (wide, "ah"). */
  open: number;
  /** Lips spread sideways, 0 to 1 ("ee"). */
  wide: number;
  /** Lips rounded and pushed forward, 0 to 1 ("oo"). */
  round: number;
  /** Teeth showing through a nearly closed mouth, 0 to 1 ("s", "sh"). */
  teeth: number;
  /** Corners raised (1) or lowered (−1). */
  smile: number;
}

export const REST: MouthShape = { open: 0, wide: 0, round: 0, teeth: 0, smile: 0.2 };

export interface MouthPaths {
  upper: string;
  lower: string;
  cavity: string;
  teethUpper: string;
  tongue: string;
  lipLine: string;
  /** How far the chin moves down with this shape, in the same units. */
  jawDrop: number;
}

const f = (n: number) => n.toFixed(2);

export function mouthPaths(s: MouthShape, scale = 1): MouthPaths {
  const w = (9.6 + 2.6 * s.wide - 3.6 * s.round) * scale;
  const d = (7.5 * s.open + 1.2 * s.teeth) * scale;
  const u = (1.5 * s.open + 1.1 * s.teeth) * scale;
  const c = -1.3 * s.smile * scale;
  const thick = 1 + 0.5 * s.round - 0.25 * s.wide;
  const upTop = -2.6 * thick * scale;
  const bow = -1.6 * thick * scale;
  const lowBottom = 4 * thick * scale;

  const upper = `M ${f(-w)},${f(c)} C ${f(-w * 0.65)},${f(upTop * 0.75 - u)} ${f(-w * 0.22)},${f(upTop - u)} 0,${f(bow - u)} C ${f(w * 0.22)},${f(upTop - u)} ${f(w * 0.65)},${f(upTop * 0.75 - u)} ${f(w)},${f(c)} C ${f(w * 0.55)},${f(0.9 - u)} ${f(-w * 0.55)},${f(0.9 - u)} ${f(-w)},${f(c)} Z`;
  const lower = `M ${f(-w)},${f(c)} C ${f(-w * 0.55)},${f(0.9 + d)} ${f(w * 0.55)},${f(0.9 + d)} ${f(w)},${f(c)} C ${f(w * 0.78)},${f(lowBottom + d)} ${f(-w * 0.78)},${f(lowBottom + d)} ${f(-w)},${f(c)} Z`;
  const cavity = `M ${f(-w)},${f(c)} C ${f(-w * 0.5)},${f(0.9 - u)} ${f(w * 0.5)},${f(0.9 - u)} ${f(w)},${f(c)} C ${f(w * 0.5)},${f(0.9 + d)} ${f(-w * 0.5)},${f(0.9 + d)} ${f(-w)},${f(c)} Z`;
  const th = Math.min(2.4, 0.6 + 2.2 * (s.open + s.teeth)) * scale;
  const teethUpper = `M ${f(-w * 0.85)},${f(0.2 - u)} L ${f(w * 0.85)},${f(0.2 - u)} L ${f(w * 0.8)},${f(0.2 - u + th)} L ${f(-w * 0.8)},${f(0.2 - u + th)} Z`;
  const tongue = `M ${f(-w * 0.55)},${f(0.9 + d)} C ${f(-w * 0.5)},${f(0.9 + d * 0.45)} ${f(w * 0.5)},${f(0.9 + d * 0.45)} ${f(w * 0.55)},${f(0.9 + d)} Z`;
  const lipLine = `M ${f(-w)},${f(c)} C ${f(-w * 0.55)},${f(0.9)} ${f(w * 0.55)},${f(0.9)} ${f(w)},${f(c)}`;
  return { upper, lower, cavity, teethUpper, tongue, lipLine, jawDrop: d * 0.8 };
}
