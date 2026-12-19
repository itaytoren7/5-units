import type { ReactNode } from 'react';
import { Reveal, Tex, clamp01 } from '../kit';
import type { PlotSegment, PlotTone } from '../plot';
import './complex-calc.css';

/* Helpers shared by the complex-numbers (5א–5ג) and calculus (6א–6ב) boards. */

const TONE: Record<PlotTone, string> = {
  primary: 'var(--primary)',
  accent: 'var(--orange)',
  good: 'var(--green)',
  bad: 'var(--red)',
  muted: 'var(--muted)',
  text: 'var(--text)',
  blue: 'var(--blue-strong)',
};

export type XY = [number, number];

/** r·cis(θ°) as a point. */
export function cis(r: number, degrees: number): XY {
  const t = (degrees * Math.PI) / 180;
  return [r * Math.cos(t), r * Math.sin(t)];
}

/** An arrow from the origin to z. */
export function arrow(z: XY, tone: PlotTone = 'primary', extra: Partial<PlotSegment> = {}): PlotSegment {
  return { from: [0, 0], to: z, tone, arrow: true, width: 3, ...extra };
}

/**
 * A counter-clockwise angle mark from `from`° to `to`°, around a centre (math coords), drawn in
 * viewBox pixels. Angles past 360° spiral outwards so every turn stays visible.
 */
export function angleArc(
  map: { X: (x: number) => number; Y: (y: number) => number },
  options: { from?: number; to: number; radius?: number; tone?: PlotTone; label?: string; size?: number; center?: XY; progress?: number; dashed?: boolean; labelRadius?: number },
): ReactNode {
  const { from = 0, radius = 34, tone = 'accent', label, size = 26, center = [0, 0], dashed = false } = options;
  const to = from + (options.to - from) * clamp01(options.progress ?? 1);
  if (Math.abs(to - from) < 0.5) return null;
  const cx = map.X(center[0]);
  const cy = map.Y(center[1]);
  const gap = 12;
  const points: string[] = [];
  const steps = Math.max(12, Math.ceil(Math.abs(to - from) / 4));
  for (let i = 0; i <= steps; i += 1) {
    const a = from + ((to - from) * i) / steps;
    const r = radius + (Math.max(0, a - from) / 360) * gap;
    const t = (a * Math.PI) / 180;
    points.push(`${(cx + r * Math.cos(t)).toFixed(1)},${(cy - r * Math.sin(t)).toFixed(1)}`);
  }
  const mid = ((from + to) / 2) * (Math.PI / 180);
  const lr = options.labelRadius ?? radius + size * 0.9;
  return (
    <g>
      <polyline points={points.join(' ')} style={{ fill: 'none', stroke: TONE[tone], strokeWidth: 2.5, strokeDasharray: dashed ? '6 5' : undefined, strokeLinecap: 'round' }} />
      {label && (
        <text x={cx + lr * Math.cos(mid)} y={cy - lr * Math.sin(mid) + size * 0.35} className="vz-label-strong" textAnchor="middle" style={{ fill: TONE[tone], fontSize: size }}>
          {label}
        </text>
      )}
    </g>
  );
}

/** The tangent to y = f(x) at x0 with slope m, drawn from x0 − half to x0 + half. */
export function tangentAt(f: (x: number) => number, m: number, x0: number, half: number, extra: Partial<PlotSegment> = {}): PlotSegment {
  const y0 = f(x0);
  return { from: [x0 - half, y0 - m * half], to: [x0 + half, y0 + m * half], tone: 'accent', width: 3, ...extra };
}

/* ------------------------------------------------------------------ */
/* Sign table                                                          */
/* ------------------------------------------------------------------ */

export interface SignPoint {
  /** LaTeX for the x value. */
  tex: string;
  /** zero: f' = 0 there; gap: outside the domain (asymptote / hole). */
  kind?: 'zero' | 'gap';
  /** Shown under the point in the f row once both neighbours are revealed (max / min / פיתול). */
  mark?: string;
}

/**
 * A sign table that fills in interval by interval: f' sign on top, the direction of f below.
 * `shown` counts revealed intervals from the left (fractions are ignored).
 */
export function SignTable({ points, signs, shown = signs.length, fName = 'f', compact = false }: { points: SignPoint[]; signs: Array<'+' | '-'>; shown?: number; fName?: string; compact?: boolean }) {
  const cells: ReactNode[] = [];
  const columns = points.length * 2 + 1;
  const revealed = (interval: number) => interval < Math.floor(shown + 1e-9);
  // Header row
  cells.push(<span key="h-label" className="cc-st-label" />);
  for (let i = 0; i < columns; i += 1) {
    if (i % 2 === 1) {
      const point = points[(i - 1) / 2];
      cells.push(
        <span key={`h${i}`} className="cc-st-point">
          <Tex>{point.tex}</Tex>
        </span>,
      );
    } else cells.push(<span key={`h${i}`} className="cc-st-gap" />);
  }
  // f' row
  cells.push(
    <span key="d-label" className="cc-st-label">
      <Tex>{`${fName}'(x)`}</Tex>
    </span>,
  );
  for (let i = 0; i < columns; i += 1) {
    if (i % 2 === 1) {
      const point = points[(i - 1) / 2];
      cells.push(
        <span key={`d${i}`} className="cc-st-point" data-kind={point.kind ?? 'zero'}>
          {point.kind === 'gap' ? '‖' : '0'}
        </span>,
      );
    } else {
      const interval = i / 2;
      const sign = signs[interval];
      cells.push(
        <span key={`d${i}`} className="cc-st-sign" data-sign={sign === '+' ? 'plus' : 'minus'} data-show={revealed(interval) ? 'true' : 'false'}>
          {sign === '+' ? '+' : '−'}
        </span>,
      );
    }
  }
  // f row
  cells.push(
    <span key="f-label" className="cc-st-label">
      <Tex>{`${fName}(x)`}</Tex>
    </span>,
  );
  for (let i = 0; i < columns; i += 1) {
    if (i % 2 === 1) {
      const index = (i - 1) / 2;
      const point = points[index];
      const visible = point.mark && revealed(index) && revealed(index + 1);
      cells.push(
        <span key={`f${i}`} className="cc-st-mark" data-show={visible ? 'true' : 'false'}>
          {point.mark ?? ''}
        </span>,
      );
    } else {
      const interval = i / 2;
      const sign = signs[interval];
      cells.push(
        <span key={`f${i}`} className="cc-st-arrow" data-sign={sign === '+' ? 'plus' : 'minus'} data-show={revealed(interval) ? 'true' : 'false'}>
          {sign === '+' ? '↗' : '↘'}
        </span>,
      );
    }
  }
  return (
    <div className="cc-signs" dir="ltr" data-compact={compact ? 'true' : undefined} style={{ gridTemplateColumns: `auto repeat(${columns}, minmax(0, auto))` }} role="table" aria-label="טבלת סימנים">
      {cells}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The six-stage recipe of a function investigation                    */
/* ------------------------------------------------------------------ */

const RECIPE = ['תחום', 'חיתוך עם הצירים', 'אסימפטוטות', 'נגזרת וטבלה', 'נגזרת שנייה', 'סרטוט'];

export function RecipeStrip({ active, shown = RECIPE.length }: { active?: number; shown?: number }) {
  return (
    <ol className="cc-recipe" aria-label="שישה שלבים">
      {RECIPE.map((name, index) => (
        <Reveal key={name} as="li" show={index < shown} className="cc-recipe-item">
          <span data-state={active === undefined ? 'plain' : index === active ? 'current' : index < active ? 'done' : 'future'}>
            <b>{index + 1}</b> {name}
          </span>
        </Reveal>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* x^n → n·x^(n−1): the exponent drops to the front                    */
/* ------------------------------------------------------------------ */

export function PowerDrop({ n, progress }: { n: number; progress: number }) {
  const p = clamp01(progress);
  const settled = p > 0.65;
  // Offsets are in the span's own em, so divide by its font scale to move in the widget's em.
  const scale = 0.6 + 0.4 * p;
  return (
    <span className="cc-power" dir="ltr" aria-label={`נגזרת של x בחזקת ${n} היא ${n} x בחזקת ${n - 1}`}>
      <span className="cc-power-coef" style={{ left: `${(1.85 - 1.6 * p) / scale}em`, top: `${(-0.3 * (1 - p)) / scale}em`, fontSize: `${scale}em`, opacity: p > 0 ? 1 : 0 }}>
        {n}
      </span>
      <span className="cc-power-base">x</span>
      <span className="cc-power-exp" data-changed={settled ? 'true' : undefined}>
        {settled ? n - 1 : n}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* An onion: outer function around an inner one (chain rule)          */
/* ------------------------------------------------------------------ */

export function Onion({ outer, inner, focus }: { outer: string; inner: string; focus?: 'outer' | 'inner' | 'both' }) {
  return (
    <div className="cc-onion" data-focus={focus ?? 'both'}>
      <div className="cc-onion-outer">
        <span className="cc-onion-name">חיצונית</span>
        <Tex>{outer}</Tex>
        <div className="cc-onion-inner">
          <span className="cc-onion-name">פנימית</span>
          <Tex>{inner}</Tex>
        </div>
      </div>
    </div>
  );
}
