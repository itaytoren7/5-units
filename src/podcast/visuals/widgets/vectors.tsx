import { useId, type ReactNode } from 'react';
import { Reveal, clamp01 } from '../kit';
import type { PlotTone } from '../plot';

/**
 * Helpers for the vectors chapter (9א–9ד): a small 3D canvas in oblique projection (x comes
 * towards the viewer, down-left; y to the right; z up, as in the textbook drawings), with
 * automatic fit, hidden edges of convex solids drawn dashed, and a mistake row that accepts
 * mixed Hebrew and math.
 */

export type V3 = [number, number, number];

export const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const lerp3 = (a: V3, b: V3, t: number): V3 => add3(a, scale3(sub3(b, a), t));
export const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const len3 = (a: V3) => Math.sqrt(dot3(a, a));
export const unit3 = (a: V3): V3 => scale3(a, 1 / (len3(a) || 1));
export const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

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

type Place = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

export interface SpaceSegment {
  from: V3;
  to: V3;
  tone?: PlotTone;
  width?: number;
  dashed?: boolean;
  arrow?: boolean;
  /** 0 → 1: drawn from `from` towards `to`. */
  progress?: number;
  show?: boolean;
  label?: { text: string; t?: number; dx?: number; dy?: number };
}

export interface SpaceFace {
  points: V3[];
  tone?: PlotTone;
  /** Fill opacity (0.08–0.3 reads well). */
  opacity?: number;
  /** Draw the outline too. */
  outline?: boolean;
  dashed?: boolean;
  show?: boolean;
}

export interface SpacePoint {
  at: V3;
  label?: string;
  place?: Place;
  tone?: PlotTone;
  hollow?: boolean;
  r?: number;
  show?: boolean;
}

export interface SpaceLabel {
  at: V3;
  text: string;
  tone?: PlotTone;
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
  show?: boolean;
}

export interface SpaceSolid {
  /** Faces of a convex solid; any vertex order. */
  faces: V3[][];
  tone?: PlotTone;
  show?: boolean;
}

export interface SpaceRightAngle {
  at: V3;
  u: V3;
  v: V3;
  /** Side of the little square, in world units. */
  size?: number;
  tone?: PlotTone;
  show?: boolean;
}

export interface SpaceProps {
  ariaLabel: string;
  /** Positive axis lengths from the origin; omit for no axes. */
  axes?: { x: number; y: number; z: number; show?: boolean };
  solids?: SpaceSolid[];
  faces?: SpaceFace[];
  segments?: SpaceSegment[];
  points?: SpacePoint[];
  labels?: SpaceLabel[];
  rightAngles?: SpaceRightAngle[];
  /** Extra points to include when fitting the view. */
  fit?: V3[];
  width?: number;
  height?: number;
  size?: number;
  /** Oblique projection: angle of the x axis below the horizontal and its shortening. */
  angle?: number;
  depth?: number;
}

function placeOffset(place: Place | undefined, size: number): { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' } {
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

const key = (p: V3) => p.map((value) => value.toFixed(4)).join(',');

/** Edges of a convex solid, with `hidden` set when every face that holds the edge faces away. */
export function solidEdges(faces: V3[][], view: V3): Array<{ a: V3; b: V3; hidden: boolean }> {
  const all = faces.flat();
  const center = scale3(all.reduce((sum, p) => add3(sum, p), [0, 0, 0] as V3), 1 / all.length);
  const facing = faces.map((face) => {
    let normal = cross3(sub3(face[1], face[0]), sub3(face[2], face[0]));
    if (dot3(normal, sub3(face[0], center)) < 0) normal = scale3(normal, -1);
    return dot3(normal, view) > 1e-9;
  });
  const edges = new Map<string, { a: V3; b: V3; front: boolean }>();
  faces.forEach((face, index) => {
    face.forEach((a, i) => {
      const b = face[(i + 1) % face.length];
      const id = [key(a), key(b)].sort().join('|');
      const existing = edges.get(id);
      if (existing) existing.front = existing.front || facing[index];
      else edges.set(id, { a, b, front: facing[index] });
    });
  });
  return [...edges.values()].map((edge) => ({ a: edge.a, b: edge.b, hidden: !edge.front }));
}

/** The six faces of the box with corner `o` and edges along the axes. */
export function boxFaces(o: V3, size: V3): V3[][] {
  const [x, y, z] = o;
  const [dx, dy, dz] = size;
  const p = (i: number, j: number, k: number): V3 => [x + i * dx, y + j * dy, z + k * dz];
  return [
    [p(0, 0, 0), p(1, 0, 0), p(1, 1, 0), p(0, 1, 0)],
    [p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)],
    [p(0, 0, 0), p(1, 0, 0), p(1, 0, 1), p(0, 0, 1)],
    [p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1)],
    [p(0, 0, 0), p(0, 1, 0), p(0, 1, 1), p(0, 0, 1)],
    [p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)],
  ];
}

/** A pyramid over a polygonal base. */
export function pyramidFaces(base: V3[], apex: V3): V3[][] {
  return [base, ...base.map((p, i) => [p, base[(i + 1) % base.length], apex])];
}

export function Space(props: SpaceProps) {
  const { width = 600, height = 400, size = 24, angle = 32, depth = 0.6 } = props;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const rad = (angle * Math.PI) / 180;
  const cx = depth * Math.cos(rad);
  const cz = depth * Math.sin(rad);
  const view: V3 = [1, cx, cz];
  const raw = (p: V3): [number, number] => [p[1] - p[0] * cx, p[2] - p[0] * cz];

  // Fit everything (shown or not, so the view never jumps between steps).
  const fitPoints: V3[] = [...(props.fit ?? [])];
  if (props.axes) fitPoints.push([0, 0, 0], [props.axes.x, 0, 0], [0, props.axes.y, 0], [0, 0, props.axes.z]);
  props.solids?.forEach((solid) => solid.faces.forEach((face) => fitPoints.push(...face)));
  props.faces?.forEach((face) => fitPoints.push(...face.points));
  props.segments?.forEach((segment) => fitPoints.push(segment.from, segment.to));
  props.points?.forEach((point) => fitPoints.push(point.at));
  props.labels?.forEach((label) => fitPoints.push(label.at));
  if (!fitPoints.length) fitPoints.push([0, 0, 0]);
  const projected = fitPoints.map(raw);
  const minU = Math.min(...projected.map((p) => p[0]));
  const maxU = Math.max(...projected.map((p) => p[0]));
  const minV = Math.min(...projected.map((p) => p[1]));
  const maxV = Math.max(...projected.map((p) => p[1]));
  const pad = size * 1.5;
  const s = Math.min((width - 2 * pad) / Math.max(maxU - minU, 1e-6), (height - 2 * pad) / Math.max(maxV - minV, 1e-6));
  const ox = width / 2 - ((minU + maxU) / 2) * s;
  const oy = height / 2 + ((minV + maxV) / 2) * s;
  const P = (p: V3): [number, number] => {
    const [u, v] = raw(p);
    return [ox + u * s, oy - v * s];
  };
  const visible = (show?: boolean) => show !== false;

  const line = (a: V3, b: V3, style: { tone?: PlotTone; width?: number; dashed?: boolean; arrow?: boolean }, k: string) => {
    const [x1, y1] = P(a);
    const [x2, y2] = P(b);
    const tone = style.tone ?? 'text';
    return (
      <line
        key={k}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        style={{ stroke: TONE[tone], strokeWidth: style.width ?? 2.5, strokeDasharray: style.dashed ? '7 6' : undefined, strokeLinecap: 'round' }}
        markerEnd={style.arrow ? `url(#${uid}-arrow-${tone})` : undefined}
      />
    );
  };

  return (
    <svg className="vz-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={props.ariaLabel} direction="ltr">
      <defs>
        {TONES.map((tone) => (
          <marker key={tone} id={`${uid}-arrow-${tone}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: TONE[tone] }} />
          </marker>
        ))}
      </defs>

      {props.faces?.filter((face) => visible(face.show)).map((face, index) => {
        const tone = TONE[face.tone ?? 'primary'];
        return (
          <polygon
            key={`f${index}`}
            points={face.points.map((p) => P(p).map((n) => n.toFixed(1)).join(',')).join(' ')}
            style={{
              fill: tone,
              fillOpacity: face.opacity ?? 0.14,
              stroke: face.outline ? tone : 'none',
              strokeWidth: 1.5,
              strokeDasharray: face.dashed ? '6 5' : undefined,
              transition: 'fill-opacity 300ms ease',
            }}
          />
        );
      })}

      {props.axes && props.axes.show !== false && (
        <g>
          {line([0, 0, 0], [props.axes.x, 0, 0], { tone: 'muted', width: 1.8, arrow: true }, 'ax')}
          {line([0, 0, 0], [0, props.axes.y, 0], { tone: 'muted', width: 1.8, arrow: true }, 'ay')}
          {line([0, 0, 0], [0, 0, props.axes.z], { tone: 'muted', width: 1.8, arrow: true }, 'az')}
          {(
            [
              ['x', [props.axes.x, 0, 0], 'sw'],
              ['y', [0, props.axes.y, 0], 'e'],
              ['z', [0, 0, props.axes.z], 'n'],
            ] as Array<[string, V3, Place]>
          ).map(([name, at, place]) => {
            const [x, y] = P(at);
            const o = placeOffset(place, size);
            return (
              <text key={name} x={x + o.dx} y={y + o.dy} className="vz-name" textAnchor={o.anchor} style={{ fontSize: size }}>
                {name}
              </text>
            );
          })}
        </g>
      )}

      {props.solids?.filter((solid) => visible(solid.show)).map((solid, index) =>
        solidEdges(solid.faces, view).map((edge, i) => line(edge.a, edge.b, { tone: solid.tone ?? 'text', width: edge.hidden ? 1.8 : 2.4, dashed: edge.hidden }, `s${index}-${i}`)),
      )}

      {props.rightAngles?.filter((mark) => visible(mark.show)).map((mark, index) => {
        const side = mark.size ?? 0.35;
        const a = add3(mark.at, scale3(unit3(mark.u), side));
        const b = add3(add3(mark.at, scale3(unit3(mark.u), side)), scale3(unit3(mark.v), side));
        const c = add3(mark.at, scale3(unit3(mark.v), side));
        const pts = [a, b, c].map((p) => P(p).map((n) => n.toFixed(1)).join(' '));
        return <path key={`r${index}`} d={`M ${pts[0]} L ${pts[1]} L ${pts[2]}`} style={{ fill: 'none', stroke: TONE[mark.tone ?? 'accent'], strokeWidth: 2 }} />;
      })}

      {props.segments?.filter((segment) => visible(segment.show)).map((segment, index) => {
        const p = clamp01(segment.progress ?? 1);
        if (p <= 0) return null;
        const end = lerp3(segment.from, segment.to, p);
        const label = segment.label;
        const tone = segment.tone ?? 'text';
        let text: ReactNode = null;
        if (label && p > 0.85) {
          const [lx, ly] = P(lerp3(segment.from, segment.to, label.t ?? 0.5));
          text = (
            <text x={lx + (label.dx ?? 0)} y={ly + (label.dy ?? -10)} className="vz-label-strong" textAnchor="middle" style={{ fill: TONE[tone], fontSize: size }}>
              {label.text}
            </text>
          );
        }
        return (
          <g key={`g${index}`}>
            {line(segment.from, end, { tone, width: segment.width ?? 3, dashed: segment.dashed, arrow: segment.arrow }, 'l')}
            {text}
          </g>
        );
      })}

      {props.points?.filter((point) => visible(point.show)).map((point, index) => {
        const [x, y] = P(point.at);
        const tone = TONE[point.tone ?? 'text'];
        const o = placeOffset(point.place, size);
        return (
          <g key={`p${index}`}>
            <circle cx={x} cy={y} r={point.r ?? 5.5} style={{ fill: point.hollow ? 'var(--surface)' : tone, stroke: tone, strokeWidth: 2.2 }} />
            {point.label && (
              <text x={x + o.dx} y={y + o.dy} className="vz-label-strong" textAnchor={o.anchor} style={{ fill: 'var(--text)', fontSize: size }}>
                {point.label}
              </text>
            )}
          </g>
        );
      })}

      {props.labels?.filter((label) => visible(label.show)).map((label, index) => {
        const [x, y] = P(label.at);
        return (
          <text
            key={`t${index}`}
            x={x}
            y={y}
            className="vz-label-strong"
            textAnchor={label.anchor ?? 'middle'}
            style={{ fill: label.tone ? TONE[label.tone] : 'var(--text)', fontSize: label.size ?? size }}
          >
            {label.text}
          </text>
        );
      })}
    </svg>
  );
}

/** A "✗ wrong / ✓ right" row like kit's Mistake, but taking any node (Hebrew text, math, both). */
export function Slip({ show, current, wrong, right, note }: { show: boolean; current?: boolean; wrong: ReactNode; right?: ReactNode; note?: string }) {
  return (
    <Reveal show={show} className="vz-mistake">
      <div data-current={current ? 'true' : undefined}>
        <span className="vz-wrong">
          <span aria-hidden="true">✗</span> {wrong}
        </span>
        {right && (
          <span className="vz-right">
            <span aria-hidden="true">✓</span> {right}
          </span>
        )}
        {note && <span className="vz-mistake-note">{note}</span>}
      </div>
    </Reveal>
  );
}

/** Animation helper: 0 → 1 over the first `seconds` of a step; 1 at once under reduced motion. */
export function along(stepTime: number, seconds: number, reduced: boolean, delay = 0): number {
  if (reduced) return 1;
  return clamp01((stepTime - delay) / seconds);
}
