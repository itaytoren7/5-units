import type { CSSProperties, ReactNode } from 'react';
import { clamp01, easeOut } from '../kit';
import { Plot, type PlotLabel, type PlotSegment, type PlotTone } from '../plot';
import './calculus.css';

/* Helpers shared by the calculus and exp/log boards (6ג–6ו, 10א). */

/** A plot (or any svg) capped to a height, centred, full width. Use outside Split. */
export function PlotBox({ children, height = 200 }: { children: ReactNode; height?: number }) {
  return (
    <div className="calc-plot" style={{ ['--plot-h' as string]: `${height}px` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Two pictures side by side (a shape and its graph). */
export function Duo({ children, height = 170 }: { children: ReactNode; height?: number }) {
  return (
    <div className="calc-duo" style={{ ['--duo-h' as string]: `${height}px` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Reveals a list one item every `every` seconds inside a single step (for sentences that list several things). */
export function timedCount(stepTime: number, every: number, total: number, reduced: boolean): number {
  if (reduced) return total;
  return Math.min(total, 1 + Math.floor(stepTime / every));
}

/** Smoothly goes back and forth between `lo` and `hi` (period in seconds), for "try different sizes" motion. */
export function sweep(time: number, lo: number, hi: number, period = 6): number {
  return lo + ((hi - lo) * (1 - Math.cos((2 * Math.PI * time) / period))) / 2;
}

/** Moves from `from` to `to` over `seconds`, eased. */
export function settle(from: number, to: number, stepTime: number, seconds = 1.2, reduced = false): number {
  if (reduced) return to;
  return from + (to - from) * easeOut(stepTime / seconds);
}

/**
 * Tick marks and labels at multiples of π (Plot's own ticks print decimals). `tick` is the half
 * height of the mark and `labelY` the baseline of the labels, both in plot units.
 */
export function piTicks(ticks: Array<[number, string]>, { y = 0, tick = 0.08, labelY = -0.32, size = 22 }: { y?: number; tick?: number; labelY?: number; size?: number } = {}): { segments: PlotSegment[]; labels: PlotLabel[] } {
  return {
    segments: ticks.map(([x]) => ({ from: [x, y - tick], to: [x, y + tick], tone: 'muted' as PlotTone, width: 2 })),
    labels: ticks.map(([x, text]) => ({ at: [x, labelY] as [number, number], text, tone: 'muted' as PlotTone, size, bold: false })),
  };
}

/* ---------- A number line with shaded intervals and marked points ---------- */

export interface LineInterval {
  from: number;
  to: number;
  tone?: PlotTone;
  show?: boolean;
}

export interface LinePoint {
  x: number;
  label?: string;
  tone?: PlotTone;
  hollow?: boolean;
  show?: boolean;
}

export function NumberLine({
  range,
  ticks,
  intervals = [],
  points = [],
  ariaLabel,
}: {
  range: [number, number];
  ticks: Array<[number, string]>;
  intervals?: LineInterval[];
  points?: LinePoint[];
  ariaLabel: string;
}) {
  const [a, b] = range;
  return (
    <Plot
      ariaLabel={ariaLabel}
      x={range}
      y={[-1.1, 1.3]}
      width={600}
      height={150}
      axes={false}
      polygons={intervals.map((interval) => ({
        points: [
          [interval.from, -0.32],
          [interval.to, -0.32],
          [interval.to, 0.32],
          [interval.from, 0.32],
        ],
        tone: interval.tone ?? 'primary',
        fill: true,
        width: 0.01,
        show: interval.show,
      }))}
      segments={[
        { from: [a, 0], to: [b, 0], tone: 'muted', width: 2.5, arrow: true },
        ...ticks.map(([x]) => ({ from: [x, -0.18] as [number, number], to: [x, 0.18] as [number, number], tone: 'muted' as PlotTone, width: 2 })),
      ]}
      labels={[
        ...ticks.map(([x, text]) => ({ at: [x, -0.95] as [number, number], text, tone: 'muted' as PlotTone, bold: false })),
        ...points.filter((point) => point.label).map((point) => ({ at: [point.x, 0.62] as [number, number], text: point.label!, tone: point.tone ?? 'primary', show: point.show })),
      ]}
      points={points.map((point) => ({ at: [point.x, 0] as [number, number], tone: point.tone ?? 'primary', hollow: point.hollow, r: 8, show: point.show }))}
    />
  );
}

/* ---------- e^x reflected into ln x across y = x ---------- */

/**
 * `mix` 0 → 1 morphs the curve of e^x into its mirror image ln x, point by point across y = x.
 * The original stays faint so the symmetry is visible.
 */
export function Reflection({
  mix,
  showLine = true,
  points = [],
  forbid = false,
  asymptote = false,
  height,
}: {
  mix: number;
  showLine?: boolean;
  points?: Array<{ at: [number, number]; label: string; tone?: PlotTone; place?: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw' }>;
  /** Shade x ≤ 0, where ln is not defined. */
  forbid?: boolean;
  asymptote?: boolean;
  height?: number;
}) {
  const m = clamp01(mix);
  const range: [number, number] = [-3.2, 1.6];
  return (
    <Plot
      ariaLabel="e בחזקת x ו-ln x: כל אחת היא השיקוף של השנייה סביב הישר y = x"
      x={[-3, 4.6]}
      y={[-3, 4.6]}
      equal
      height={height ?? 380}
      ticks={{ x: [1, 2, 3, 4], y: [1, 2, 3, 4] }}
      areas={forbid ? [{ f: () => 9, g: () => -9, from: -3, to: 0, tone: 'bad' }] : []}
      curves={[
        { f: (x) => x, tone: 'muted', dashed: true, width: 2, show: showLine, label: { text: 'y = x', at: 3.6, dx: -70, dy: 4 } },
        { f: Math.exp, tone: 'accent', width: m > 0 ? 2 : 3, domain: range, label: { text: 'eˣ', at: 1.35, dx: 8, dy: 4 } },
        {
          param: (t) => [(1 - m) * t + m * Math.exp(t), (1 - m) * Math.exp(t) + m * t],
          t: range,
          tone: 'primary',
          show: m > 0,
          label: m > 0.95 ? { text: 'ln x', at: 1.45, dx: -10, dy: 26 } : undefined,
        },
      ]}
      segments={asymptote ? [{ from: [0, -3], to: [0, 4.6], tone: 'bad', dashed: true, width: 2 }] : []}
      points={points.map((point) => ({ at: point.at, label: point.label, tone: point.tone ?? 'good', place: point.place ?? 'se' }))}
    />
  );
}

/* ---------- A numbered checklist (the 7-step recipe of extremum problems) ---------- */

export function Recipe({ items, active, done }: { items: string[]; active: number; done: number }) {
  return (
    <ol className="calc-recipe">
      {items.map((item, index) => (
        <li key={index} data-state={index === active ? 'current' : index < done ? 'done' : 'todo'}>
          <span className="calc-recipe-num">{index + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}
