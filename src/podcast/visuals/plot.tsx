import { useId, type ReactNode } from 'react';
import { clamp01 } from './kit';

/**
 * A small coordinate canvas for podcast scenes: function graphs, areas, segments and vectors,
 * polygons, circles, angle marks, points and labels. Everything is given in math coordinates
 * (y up) and drawn in a 600×380 viewBox by default; colours come from the app's tokens.
 *
 * Text is sized for the board at half width (≈300px): keep `size` at the default or larger.
 */

export type PlotTone = 'primary' | 'accent' | 'good' | 'bad' | 'muted' | 'text' | 'blue';

const TONE: Record<PlotTone, string> = {
  primary: 'var(--primary)',
  accent: 'var(--orange)',
  good: 'var(--green)',
  bad: 'var(--red)',
  muted: 'var(--muted)',
  text: 'var(--text)',
  blue: 'var(--blue-strong)',
};
const TONES = Object.keys(TONE) as PlotTone[];

type XY = [number, number];

export interface PlotCurve {
  /** y = f(x)… */
  f?: (x: number) => number;
  /** …or a parametric curve (circles, ellipses, sideways parabolas). */
  param?: (t: number) => XY;
  /** Parameter range for `param`. */
  t?: [number, number];
  /** x range for `f` (defaults to the whole plot). */
  domain?: [number, number];
  tone?: PlotTone;
  width?: number;
  dashed?: boolean;
  /** 0 → 1: how much of the curve is drawn, left to right (or along t). */
  progress?: number;
  show?: boolean;
  label?: { text: string; at: number; dx?: number; dy?: number };
}

export interface PlotArea {
  /** Upper boundary. */
  f: (x: number) => number;
  /** Lower boundary; the x axis when omitted. */
  g?: (x: number) => number;
  from: number;
  to: number;
  tone?: PlotTone;
  /** 0 → 1: the fill sweeps from `from` to `to`. */
  progress?: number;
  show?: boolean;
}

export interface PlotSegment {
  from: XY;
  to: XY;
  tone?: PlotTone;
  width?: number;
  dashed?: boolean;
  arrow?: boolean;
  /** 0 → 1: drawn from `from` towards `to`. */
  progress?: number;
  show?: boolean;
  label?: { text: string; t?: number; dx?: number; dy?: number };
}

export interface PlotPolygon {
  points: XY[];
  tone?: PlotTone;
  fill?: boolean;
  dashed?: boolean;
  width?: number;
  show?: boolean;
}

export interface PlotCircle {
  center: XY;
  r: number;
  tone?: PlotTone;
  fill?: boolean;
  dashed?: boolean;
  show?: boolean;
}

export interface PlotAngle {
  vertex: XY;
  from: XY;
  to: XY;
  /** Radius in viewBox pixels. */
  radius?: number;
  label?: string;
  tone?: PlotTone;
  /** Draw the little square of a right angle. */
  right?: boolean;
  show?: boolean;
}

export interface PlotPoint {
  at: XY;
  tone?: PlotTone;
  label?: string;
  /** Where the label sits relative to the point. */
  place?: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
  hollow?: boolean;
  r?: number;
  show?: boolean;
}

export interface PlotLabel {
  at: XY;
  text: string;
  tone?: PlotTone;
  anchor?: Anchor;
  size?: number;
  bold?: boolean;
  show?: boolean;
}

export interface PlotProps {
  x: [number, number];
  y: [number, number];
  /**
   * Keep one unit equal on both axes (circles stay round). The x range sets the scale and the
   * y range is re-centred around its middle, so it can show less y than asked: widen x if
   * something gets cut.
   */
  equal?: boolean;
  width?: number;
  height?: number;
  axes?: boolean;
  grid?: boolean;
  ticks?: { x?: number[]; y?: number[] };
  axisNames?: { x?: string; y?: string };
  areas?: PlotArea[];
  curves?: PlotCurve[];
  segments?: PlotSegment[];
  polygons?: PlotPolygon[];
  circles?: PlotCircle[];
  angles?: PlotAngle[];
  points?: PlotPoint[];
  labels?: PlotLabel[];
  /** Escape hatch for anything else, drawn on top, in viewBox pixels. */
  extra?: (map: { X: (x: number) => number; Y: (y: number) => number }) => ReactNode;
  ariaLabel: string;
  /** Default label size in viewBox pixels. */
  size?: number;
}

const PAD = 30;

function fmt(value: number): string {
  return value < 0 ? `−${-value}` : String(value);
}

type Anchor = 'start' | 'middle' | 'end';

/**
 * The SVG is drawn left to right, which reverses a label that mixes Hebrew with Latin letters or
 * digits ("מחזור 2π"). Hebrew labels get right-to-left direction, with the anchor flipped so the
 * label stays exactly where it was asked to be.
 */
function textDirection(text: string, anchor: Anchor = 'start'): { direction?: 'rtl'; textAnchor: Anchor } {
  if (!/[\u0590-\u05FF]/.test(text)) return { textAnchor: anchor };
  return { direction: 'rtl', textAnchor: anchor === 'start' ? 'end' : anchor === 'end' ? 'start' : 'middle' };
}

function placeOffset(place: PlotPoint['place'], size: number): { dx: number; dy: number; anchor: Anchor } {
  const d = size * 0.55;
  switch (place) {
    case 's':
      return { dx: 0, dy: d + size * 0.75, anchor: 'middle' };
    case 'e':
      return { dx: d, dy: size * 0.35, anchor: 'start' };
    case 'w':
      return { dx: -d, dy: size * 0.35, anchor: 'end' };
    case 'ne':
      return { dx: d * 0.8, dy: -d * 0.8, anchor: 'start' };
    case 'nw':
      return { dx: -d * 0.8, dy: -d * 0.8, anchor: 'end' };
    case 'se':
      return { dx: d * 0.8, dy: d + size * 0.5, anchor: 'start' };
    case 'sw':
      return { dx: -d * 0.8, dy: d + size * 0.5, anchor: 'end' };
    default:
      return { dx: 0, dy: -d, anchor: 'middle' };
  }
}

export function Plot(props: PlotProps) {
  const { width = 600, height = 380, axes = true, grid = false, size = 24 } = props;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [x0, x1] = props.x;
  let [y0, y1] = props.y;
  const sx = (width - 2 * PAD) / (x1 - x0);
  if (props.equal) {
    const span = (height - 2 * PAD) / sx;
    const mid = (y0 + y1) / 2;
    y0 = mid - span / 2;
    y1 = mid + span / 2;
  }
  const sy = (height - 2 * PAD) / (y1 - y0);
  const X = (x: number) => PAD + (x - x0) * sx;
  const Y = (y: number) => height - PAD - (y - y0) * sy;
  const visible = (show?: boolean) => show !== false;
  const stroke = (tone: PlotTone | undefined, fallback: PlotTone = 'primary') => TONE[tone ?? fallback];

  const curvePath = (curve: PlotCurve): string => {
    const progress = clamp01(curve.progress ?? 1);
    const parts: string[] = [];
    let pen = false;
    const jump = (y1 - y0) * 3;
    let last: XY | null = null;
    const push = (point: XY) => {
      const [px, py] = point;
      const ok = Number.isFinite(px) && Number.isFinite(py) && Math.abs(py - (y0 + y1) / 2) < jump * 2;
      if (!ok || (last && Math.abs(py - last[1]) > jump)) {
        pen = false;
        last = ok ? point : null;
        if (!ok) return;
      }
      parts.push(`${pen ? 'L' : 'M'} ${X(px).toFixed(1)} ${Y(py).toFixed(1)}`);
      pen = true;
      last = point;
    };
    const N = 260;
    if (curve.param) {
      const [t0, t1] = curve.t ?? [0, 1];
      const end = t0 + (t1 - t0) * progress;
      for (let i = 0; i <= N; i += 1) push(curve.param(t0 + ((end - t0) * i) / N));
    } else if (curve.f) {
      const [d0, d1] = curve.domain ?? [x0, x1];
      const a = Math.max(d0, x0);
      const b = Math.min(d1, x1);
      const end = a + (b - a) * progress;
      for (let i = 0; i <= N; i += 1) {
        const x = a + ((end - a) * i) / N;
        push([x, curve.f(x)]);
      }
    }
    return parts.join(' ');
  };

  const areaPath = (area: PlotArea): string => {
    const progress = clamp01(area.progress ?? 1);
    const end = area.from + (area.to - area.from) * progress;
    if (end <= area.from) return '';
    const N = 140;
    const top: string[] = [];
    const bottom: string[] = [];
    for (let i = 0; i <= N; i += 1) {
      const x = area.from + ((end - area.from) * i) / N;
      const up = area.f(x);
      const down = area.g ? area.g(x) : 0;
      if (!Number.isFinite(up) || !Number.isFinite(down)) continue;
      top.push(`${X(x).toFixed(1)} ${Y(up).toFixed(1)}`);
      bottom.unshift(`${X(x).toFixed(1)} ${Y(down).toFixed(1)}`);
    }
    if (!top.length) return '';
    return `M ${top.join(' L ')} L ${bottom.join(' L ')} Z`;
  };

  const xTicks = props.ticks?.x ?? [];
  const yTicks = props.ticks?.y ?? [];
  const tickSize = Math.round(size * 0.8);

  return (
    <svg className="vz-svg vz-plot" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={props.ariaLabel} direction="ltr">
      <defs>
        <clipPath id={`${uid}-clip`}>
          <rect x={PAD - 4} y={PAD - 4} width={width - 2 * PAD + 8} height={height - 2 * PAD + 8} />
        </clipPath>
        {TONES.map((tone) => (
          <marker key={tone} id={`${uid}-arrow-${tone}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: TONE[tone] }} />
          </marker>
        ))}
      </defs>

      {grid &&
        xTicks.map((t) => <line key={`gx${t}`} x1={X(t)} x2={X(t)} y1={Y(y0)} y2={Y(y1)} className="vz-grid" />)}
      {grid &&
        yTicks.map((t) => <line key={`gy${t}`} x1={X(x0)} x2={X(x1)} y1={Y(t)} y2={Y(t)} className="vz-grid" />)}

      {axes && (
        <g>
          {y0 <= 0 && y1 >= 0 && <line x1={X(x0)} x2={X(x1)} y1={Y(0)} y2={Y(0)} className="vz-axis" markerEnd={`url(#${uid}-arrow-muted)`} />}
          {x0 <= 0 && x1 >= 0 && <line x1={X(0)} x2={X(0)} y1={Y(y0)} y2={Y(y1)} className="vz-axis" markerEnd={`url(#${uid}-arrow-muted)`} />}
          {xTicks.map((t) => (
            <g key={`tx${t}`}>
              <line x1={X(t)} x2={X(t)} y1={Y(Math.max(y0, Math.min(0, y1))) - 5} y2={Y(Math.max(y0, Math.min(0, y1))) + 5} className="vz-axis" />
              <text x={X(t)} y={Y(Math.max(y0, Math.min(0, y1))) + tickSize + 6} className="vz-label" textAnchor="middle" style={{ fontSize: tickSize }}>
                {fmt(t)}
              </text>
            </g>
          ))}
          {yTicks.map((t) => (
            <g key={`ty${t}`}>
              <line x1={X(Math.max(x0, Math.min(0, x1))) - 5} x2={X(Math.max(x0, Math.min(0, x1))) + 5} y1={Y(t)} y2={Y(t)} className="vz-axis" />
              <text x={X(Math.max(x0, Math.min(0, x1))) - 9} y={Y(t) + tickSize * 0.35} className="vz-label" textAnchor="end" style={{ fontSize: tickSize }}>
                {fmt(t)}
              </text>
            </g>
          ))}
          {props.axisNames?.x && (
            <text x={X(x1) - 4} y={Y(Math.max(y0, Math.min(0, y1))) - 10} className="vz-name" {...textDirection(props.axisNames.x, 'end')} style={{ fontSize: size }}>
              {props.axisNames.x}
            </text>
          )}
          {props.axisNames?.y && (
            <text x={X(Math.max(x0, Math.min(0, x1))) + 10} y={Y(y1) + size * 0.4} className="vz-name" {...textDirection(props.axisNames.y)} style={{ fontSize: size }}>
              {props.axisNames.y}
            </text>
          )}
        </g>
      )}

      <g clipPath={`url(#${uid}-clip)`}>
        {props.areas?.filter((area) => visible(area.show)).map((area, index) => (
          <path key={`a${index}`} d={areaPath(area)} style={{ fill: stroke(area.tone), fillOpacity: 0.2, stroke: 'none' }} />
        ))}
        {props.polygons?.filter((polygon) => visible(polygon.show)).map((polygon, index) => (
          <polygon
            key={`p${index}`}
            points={polygon.points.map(([px, py]) => `${X(px).toFixed(1)},${Y(py).toFixed(1)}`).join(' ')}
            style={{
              fill: polygon.fill ? stroke(polygon.tone) : 'none',
              fillOpacity: polygon.fill ? 0.14 : undefined,
              stroke: stroke(polygon.tone, 'text'),
              strokeWidth: polygon.width ?? 2.5,
              strokeDasharray: polygon.dashed ? '7 6' : undefined,
              strokeLinejoin: 'round',
            }}
          />
        ))}
        {props.circles?.filter((circle) => visible(circle.show)).map((circle, index) => (
          <ellipse
            key={`c${index}`}
            cx={X(circle.center[0])}
            cy={Y(circle.center[1])}
            rx={circle.r * sx}
            ry={circle.r * sy}
            style={{ fill: circle.fill ? stroke(circle.tone) : 'none', fillOpacity: circle.fill ? 0.12 : undefined, stroke: stroke(circle.tone), strokeWidth: 2.5, strokeDasharray: circle.dashed ? '7 6' : undefined }}
          />
        ))}
        {props.curves?.filter((curve) => visible(curve.show)).map((curve, index) => (
          <path key={`k${index}`} d={curvePath(curve)} style={{ fill: 'none', stroke: stroke(curve.tone), strokeWidth: curve.width ?? 3, strokeDasharray: curve.dashed ? '8 7' : undefined, strokeLinecap: 'round', strokeLinejoin: 'round' }} />
        ))}
      </g>

      {props.curves?.filter((curve) => visible(curve.show) && curve.label && clamp01(curve.progress ?? 1) > 0.85).map((curve, index) => {
        const label = curve.label!;
        const [lx, ly] = curve.param ? curve.param(label.at) : [label.at, curve.f!(label.at)];
        return (
          <text key={`kl${index}`} x={X(lx) + (label.dx ?? 8)} y={Y(ly) + (label.dy ?? -10)} className="vz-label-strong" {...textDirection(label.text)} style={{ fill: stroke(curve.tone), fontSize: size }}>
            {label.text}
          </text>
        );
      })}

      {props.segments?.filter((segment) => visible(segment.show)).map((segment, index) => {
        const p = clamp01(segment.progress ?? 1);
        if (p <= 0) return null;
        const [ax, ay] = segment.from;
        const bx = ax + (segment.to[0] - ax) * p;
        const by = ay + (segment.to[1] - ay) * p;
        const tone = segment.tone ?? 'text';
        const label = segment.label;
        const lt = label?.t ?? 0.5;
        return (
          <g key={`s${index}`}>
            <line
              x1={X(ax)}
              y1={Y(ay)}
              x2={X(bx)}
              y2={Y(by)}
              style={{ stroke: TONE[tone], strokeWidth: segment.width ?? 2.5, strokeDasharray: segment.dashed ? '7 6' : undefined, strokeLinecap: 'round' }}
              markerEnd={segment.arrow ? `url(#${uid}-arrow-${tone})` : undefined}
            />
            {label && p > 0.85 && (
              <text
                x={X(ax + (segment.to[0] - ax) * lt) + (label.dx ?? 0)}
                y={Y(ay + (segment.to[1] - ay) * lt) + (label.dy ?? -10)}
                className="vz-label-strong"
                {...textDirection(label.text, 'middle')}
                style={{ fill: TONE[tone], fontSize: size }}
              >
                {label.text}
              </text>
            )}
          </g>
        );
      })}

      {props.angles?.filter((angle) => visible(angle.show)).map((angle, index) => {
        const radius = angle.radius ?? 30;
        const [vx, vy] = [X(angle.vertex[0]), Y(angle.vertex[1])];
        const a1 = Math.atan2(Y(angle.from[1]) - vy, X(angle.from[0]) - vx);
        const a2 = Math.atan2(Y(angle.to[1]) - vy, X(angle.to[0]) - vx);
        let sweep = a2 - a1;
        while (sweep <= -Math.PI) sweep += 2 * Math.PI;
        while (sweep > Math.PI) sweep -= 2 * Math.PI;
        const tone = TONE[angle.tone ?? 'accent'];
        const mid = a1 + sweep / 2;
        if (angle.right) {
          const u: XY = [Math.cos(a1) * 16, Math.sin(a1) * 16];
          const w: XY = [Math.cos(a2) * 16, Math.sin(a2) * 16];
          return (
            <path key={`g${index}`} d={`M ${vx + u[0]} ${vy + u[1]} L ${vx + u[0] + w[0]} ${vy + u[1] + w[1]} L ${vx + w[0]} ${vy + w[1]}`} style={{ fill: 'none', stroke: tone, strokeWidth: 2 }} />
          );
        }
        const start: XY = [vx + Math.cos(a1) * radius, vy + Math.sin(a1) * radius];
        const end: XY = [vx + Math.cos(a1 + sweep) * radius, vy + Math.sin(a1 + sweep) * radius];
        return (
          <g key={`g${index}`}>
            <path d={`M ${start[0]} ${start[1]} A ${radius} ${radius} 0 0 ${sweep > 0 ? 1 : 0} ${end[0]} ${end[1]}`} style={{ fill: 'none', stroke: tone, strokeWidth: 2.5 }} />
            {angle.label && (
              <text x={vx + Math.cos(mid) * (radius + size * 0.75)} y={vy + Math.sin(mid) * (radius + size * 0.75) + size * 0.35} className="vz-label-strong" {...textDirection(angle.label, 'middle')} style={{ fill: tone, fontSize: size }}>
                {angle.label}
              </text>
            )}
          </g>
        );
      })}

      {props.points?.filter((point) => visible(point.show)).map((point, index) => {
        const tone = TONE[point.tone ?? 'primary'];
        const offset = placeOffset(point.place, size);
        return (
          <g key={`d${index}`}>
            <circle cx={X(point.at[0])} cy={Y(point.at[1])} r={point.r ?? 6} style={{ fill: point.hollow ? 'var(--surface)' : tone, stroke: tone, strokeWidth: 2.5 }} />
            {point.label && (
              <text x={X(point.at[0]) + offset.dx} y={Y(point.at[1]) + offset.dy} className="vz-label-strong" {...textDirection(point.label, offset.anchor)} style={{ fill: 'var(--text)', fontSize: size }}>
                {point.label}
              </text>
            )}
          </g>
        );
      })}

      {props.labels?.filter((label) => visible(label.show)).map((label, index) => (
        <text
          key={`l${index}`}
          x={X(label.at[0])}
          y={Y(label.at[1])}
          className={label.bold === false ? 'vz-label' : 'vz-label-strong'}
          {...textDirection(label.text, label.anchor ?? 'middle')}
          style={{ fill: label.tone ? TONE[label.tone] : 'var(--text)', fontSize: label.size ?? size }}
        >
          {label.text}
        </text>
      ))}

      {props.extra?.({ X, Y })}
    </svg>
  );
}
