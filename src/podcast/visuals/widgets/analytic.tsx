import type { ReactNode } from 'react';
import { Tag, Tex, clamp01 } from '../kit';
import type { PlotProps } from '../plot';

/* Helpers shared by the analytic-geometry boards (8א ישרים ומעגל, 8ב אליפסה, 8ג פרבולה). */

export type XY = [number, number];

/** The part of Plot's props that fixes a coordinate plane, so several scenes can share one. */
export type Plane = Pick<PlotProps, 'x' | 'y' | 'equal' | 'width' | 'height' | 'size' | 'ticks'>;

/** Point on an ellipse (or circle when a = b), t in radians. */
export const ellipseAt = (a: number, b: number, cx = 0, cy = 0) => (t: number): XY => [cx + a * Math.cos(t), cy + b * Math.sin(t)];

/** y² = 2px drawn sideways, parametrised by y. */
export const parabolaAt = (p: number) => (y: number): XY => [(y * y) / (2 * p), y];

export const dist = (p: XY, q: XY) => Math.hypot(p[0] - q[0], p[1] - q[1]);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const lerpXY = (p: XY, q: XY, t: number): XY => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];

/** Foot of the perpendicular from P to the line Ax + By + C = 0. */
export function foot([x, y]: XY, A: number, B: number, C: number): XY {
  const k = (A * x + B * y + C) / (A * A + B * B);
  return [x - A * k, y - B * k];
}

/** The two ends of a segment of length 2·half centred at `at`, along `dir` (any length). */
export function along(at: XY, dir: XY, half: number): [XY, XY] {
  const len = Math.hypot(dir[0], dir[1]);
  const u: XY = [dir[0] / len, dir[1] / len];
  return [
    [at[0] - u[0] * half, at[1] - u[1] * half],
    [at[0] + u[0] * half, at[1] + u[1] * half],
  ];
}

/**
 * Cuts a segment to the plane's rectangle. Plot clips curves but draws segments unclipped, so a long
 * line drawn as a segment would spill over the text next to the figure.
 */
export function clip(plane: Plane, [p, q]: [XY, XY]): [XY, XY] {
  const [x0, x1] = plane.x;
  const [y0, y1] = plane.y;
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  let t0 = 0;
  let t1 = 1;
  const edges: [number, number][] = [
    [-dx, p[0] - x0],
    [dx, x1 - p[0]],
    [-dy, p[1] - y0],
    [dy, y1 - p[1]],
  ];
  for (const [dir, room] of edges) {
    if (dir === 0) {
      if (room < 0) return [p, p];
      continue;
    }
    const r = room / dir;
    if (dir < 0) t0 = Math.max(t0, r);
    else t1 = Math.min(t1, r);
  }
  if (t0 > t1) return [p, p];
  return [
    [p[0] + t0 * dx, p[1] + t0 * dy],
    [p[0] + t1 * dx, p[1] + t1 * dy],
  ];
}

/** Segment props for a line piece, cut to the plane. */
export function segIn(plane: Plane, pair: [XY, XY]): { from: XY; to: XY } {
  const [from, to] = clip(plane, pair);
  return { from, to };
}

const smooth = (t: number) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};

/**
 * Loops through `values`, holding each for `hold` seconds and easing to the next over `move`
 * seconds. Returns the current value and which value it is resting on (or leaving).
 */
export function cycle(time: number, values: number[], hold = 1.8, move = 0.9): { value: number; index: number; settled: boolean } {
  const period = hold + move;
  const total = period * values.length;
  const t = ((time % total) + total) % total;
  const index = Math.min(values.length - 1, Math.floor(t / period));
  const local = t - index * period;
  const from = values[index];
  const to = values[(index + 1) % values.length];
  if (local < hold) return { value: from, index, settled: true };
  return { value: lerp(from, to, smooth((local - hold) / move)), index, settled: false };
}

/** A box of fixed height (in em) for a figure, so a wide SVG never pushes text off the board. */
export function Fig({ h = 10, children }: { h?: number; children: ReactNode }) {
  return <div style={{ height: `${h}em`, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 0 }}>{children}</div>;
}

/** Rounds for on-screen labels: 2.6458 → "2.65", 3 → "3". */
export function short(value: number, digits = 2): string {
  const rounded = Math.round(value * 10 ** digits) / 10 ** digits;
  const text = String(rounded);
  return rounded < 0 ? `−${text.slice(1)}` : text;
}

export interface Status {
  key: string;
  show?: boolean;
  tone: 'key' | 'good' | 'bad' | 'warn';
  tex: string;
  text: string;
}

/** A short list of outcomes (cuts / tangent / misses); the current one is lit, the rest fade. */
export function StatusList({ rows, current }: { rows: Status[]; current: string }) {
  return (
    <div className="vz-center" style={{ gap: '0.5rem' }}>
      {rows.map((row) => (
        <span key={row.key} style={{ opacity: row.key === current ? 1 : 0.4, transition: 'opacity 300ms ease' }}>
          <Tag show={row.show ?? true} tone={row.tone}>
            <Tex>{row.tex}</Tex> {row.text}
          </Tag>
        </span>
      ))}
    </div>
  );
}
