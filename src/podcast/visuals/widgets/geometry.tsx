import type { ReactNode } from 'react';
import { Plot, type PlotAngle, type PlotCircle, type PlotCurve, type PlotLabel, type PlotPoint, type PlotPolygon, type PlotProps, type PlotSegment, type PlotTone } from '../plot';
import './geometry.css';

/* Helpers for the geometry and space episodes (3א–4ב): exact coordinates, a figure that fits
   itself, and a simple oblique (cabinet) projection for boxes, prisms and planes. */

export type P2 = [number, number];
export type P3 = [number, number, number];

export const rad = (degrees: number) => (degrees * Math.PI) / 180;
export const toDeg = (radians: number) => (radians * 180) / Math.PI;

export function onCircle(center: P2, r: number, degrees: number): P2 {
  return [center[0] + r * Math.cos(rad(degrees)), center[1] + r * Math.sin(rad(degrees))];
}

export function lerp2(a: P2, b: P2, t: number): P2 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

export function lerp3(a: P3, b: P3, t: number): P3 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

export function mid(a: P2, b: P2): P2 {
  return lerp2(a, b, 0.5);
}

export function dist(a: P2, b: P2): number {
  return Math.hypot(b[0] - a[0], b[1] - a[1]);
}

/** Foot of the perpendicular from p to the line through a and b. */
export function foot(p: P2, a: P2, b: P2): P2 {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
  return [a[0] + t * dx, a[1] + t * dy];
}

/** A point at distance `d` from `from` towards `to`. */
export function toward(from: P2, to: P2, d: number): P2 {
  const len = dist(from, to);
  return [from[0] + ((to[0] - from[0]) * d) / len, from[1] + ((to[1] - from[1]) * d) / len];
}

/** Scale a figure about a centre. */
export function scaleAbout(points: P2[], center: P2, k: number): P2[] {
  return points.map(([x, y]) => [center[0] + (x - center[0]) * k, center[1] + (y - center[1]) * k]);
}

export function shift(points: P2[], dx: number, dy: number): P2[] {
  return points.map(([x, y]) => [x + dx, y + dy]);
}

/* ---------------------------------------------------------------- */
/* A Plot that fits itself (equal scale, no axes)                    */
/* ---------------------------------------------------------------- */

export type FigureProps = Omit<PlotProps, 'x' | 'y' | 'ariaLabel' | 'equal' | 'axes'> & {
  ariaLabel?: string;
  /** Extra points to include in the view. */
  fit?: P2[];
  /** Margin around the drawing, as a fraction of its size. */
  margin?: number;
  /** Height limit of the drawing on the board: xs ≈ 120px (72px on a phone), s ≈ 140px, m ≈ 200px, l ≈ 255px. */
  h?: 'xs' | 's' | 'm' | 'l' | 'auto';
};

function boundsOf(props: FigureProps): P2[] {
  const pts: P2[] = [...(props.fit ?? [])];
  props.polygons?.forEach((polygon) => pts.push(...polygon.points));
  props.segments?.forEach((segment) => pts.push(segment.from, segment.to));
  props.points?.forEach((point) => pts.push(point.at));
  props.circles?.forEach((circle) => {
    pts.push([circle.center[0] - circle.r, circle.center[1] - circle.r], [circle.center[0] + circle.r, circle.center[1] + circle.r]);
  });
  props.labels?.forEach((label) => pts.push(label.at));
  return pts;
}

export function Figure(props: FigureProps) {
  const { fit: _fit, margin = 0.14, h = 'm', ariaLabel = 'שרטוט', width: fixedWidth, height = 380, ...rest } = props;
  void _fit;
  const pts = boundsOf(props);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const w = Math.max(maxX - minX, 1e-6);
  const hgt = Math.max(maxY - minY, 1e-6);
  const pad = Math.max(w, hgt) * margin;
  let span = w + 2 * pad;
  const needY = hgt + 2 * pad;
  // Without a fixed width the viewBox hugs the drawing, so tall figures are not shrunk into a wide box.
  const width = fixedWidth ?? Math.round(Math.min(900, Math.max(340, 60 + (height - 60) * (span / needY))));
  const aspect = (width - 60) / (height - 60);
  if (span / needY < aspect) span = needY * aspect;
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  return (
    <div className="gx-fig" data-h={h}>
      <Plot {...rest} width={width} height={height} axes={false} equal x={[cx - span / 2, cx + span / 2]} y={[cy - needY / 2, cy + needY / 2]} ariaLabel={ariaLabel} />
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Space: cabinet projection                                          */
/* ---------------------------------------------------------------- */

const DEPTH = 0.5;
const DEPTH_ANGLE = rad(35);

/** x to the right, y into the page (drawn up-right at half length), z up. */
export function project([x, y, z]: P3): P2 {
  return [x + DEPTH * y * Math.cos(DEPTH_ANGLE), z + DEPTH * y * Math.sin(DEPTH_ANGLE)];
}

type Ref = string | P3;

export interface SpaceEdge {
  from: Ref;
  to: Ref;
  tone?: PlotTone;
  dashed?: boolean;
  width?: number;
  progress?: number;
  show?: boolean;
  arrow?: boolean;
  label?: PlotSegment['label'];
}

export interface SpaceFace {
  pts: Ref[];
  tone?: PlotTone;
  show?: boolean;
  dashed?: boolean;
  outline?: boolean;
}

export interface SpaceProps {
  pts: Record<string, P3>;
  edges?: SpaceEdge[];
  faces?: SpaceFace[];
  /** Point names to draw, with label placement. Name is shown as given (use ′ for primes). */
  names?: Array<{ p: Ref; text?: string; place?: PlotPoint['place']; tone?: PlotTone; show?: boolean; dot?: boolean }>;
  rights?: Array<{ at: Ref; a: Ref; b: Ref; show?: boolean; tone?: PlotTone }>;
  angles?: Array<{ at: Ref; a: Ref; b: Ref; label?: string; tone?: PlotTone; show?: boolean; radius?: number }>;
  labels?: Array<{ at: Ref; text: string; tone?: PlotTone; dx?: number; dy?: number; show?: boolean; size?: number }>;
  /** Flat (already 2D) extras drawn in the same view, e.g. a triangle pulled out to the side. */
  flat?: { polygons?: PlotPolygon[]; segments?: PlotSegment[]; points?: PlotPoint[]; labels?: PlotLabel[]; angles?: PlotAngle[]; circles?: PlotCircle[]; curves?: PlotCurve[] };
  fit?: P2[];
  h?: FigureProps['h'];
  ariaLabel?: string;
  width?: number;
  height?: number;
  margin?: number;
  size?: number;
}

export function Space(props: SpaceProps) {
  const get = (ref: Ref): P3 => (typeof ref === 'string' ? props.pts[ref] : ref);
  const pr = (ref: Ref): P2 => project(get(ref));
  const polygons: PlotPolygon[] = (props.faces ?? []).map((face) => ({
    points: face.pts.map(pr),
    tone: face.tone ?? 'primary',
    fill: true,
    show: face.show,
    dashed: face.dashed,
    width: face.outline ? 2 : 0.01,
  }));
  const segments: PlotSegment[] = (props.edges ?? []).map((edge) => ({
    from: pr(edge.from),
    to: pr(edge.to),
    tone: edge.tone ?? 'text',
    dashed: edge.dashed,
    width: edge.width ?? (edge.tone ? 3 : 2),
    progress: edge.progress,
    show: edge.show,
    arrow: edge.arrow,
    label: edge.label,
  }));
  const points: PlotPoint[] = (props.names ?? []).map((name) => ({
    at: pr(name.p),
    label: name.text ?? (typeof name.p === 'string' ? name.p : undefined),
    place: name.place,
    tone: name.tone ?? 'text',
    r: name.dot === false ? 0.01 : 4,
    show: name.show,
  }));
  const angles: PlotAngle[] = [
    ...(props.rights ?? []).map((right) => ({ vertex: pr(right.at), from: pr(right.a), to: pr(right.b), right: true, tone: right.tone ?? 'muted', show: right.show })),
    ...(props.angles ?? []).map((angle) => ({ vertex: pr(angle.at), from: pr(angle.a), to: pr(angle.b), label: angle.label, tone: angle.tone ?? 'accent', show: angle.show, radius: angle.radius ?? 34 })),
  ];
  const labels: PlotLabel[] = (props.labels ?? []).map((label) => {
    const [x, y] = pr(label.at);
    return { at: [x + (label.dx ?? 0), y + (label.dy ?? 0)], text: label.text, tone: label.tone, show: label.show, size: label.size };
  });
  const flat = props.flat ?? {};
  return (
    <Figure
      h={props.h}
      ariaLabel={props.ariaLabel ?? 'שרטוט במרחב'}
      width={props.width}
      height={props.height}
      margin={props.margin ?? 0.1}
      size={props.size}
      fit={[...Object.values(props.pts).map(project), ...(props.fit ?? [])]}
      polygons={[...polygons, ...(flat.polygons ?? [])]}
      segments={[...segments, ...(flat.segments ?? [])]}
      points={[...points, ...(flat.points ?? [])]}
      angles={[...angles, ...(flat.angles ?? [])]}
      labels={[...labels, ...(flat.labels ?? [])]}
      circles={flat.circles}
      curves={flat.curves}
    />
  );
}

/** Vertices of a box a × b × c: base ABCD (A front-left, B front-right, C back-right, D back-left), top A′B′C′D′. */
export function boxPoints(a: number, b: number, c: number): Record<string, P3> {
  return {
    A: [0, 0, 0],
    B: [a, 0, 0],
    C: [a, b, 0],
    D: [0, b, 0],
    'A′': [0, 0, c],
    'B′': [a, 0, c],
    'C′': [a, b, c],
    'D′': [0, b, c],
  };
}

/** The twelve edges of a box; the three meeting at the hidden back-bottom-left corner D are dashed. */
export function boxEdges(tone?: PlotTone): SpaceEdge[] {
  const pairs: Array<[string, string]> = [
    ['A', 'B'],
    ['B', 'C'],
    ['C', 'D'],
    ['D', 'A'],
    ['A′', 'B′'],
    ['B′', 'C′'],
    ['C′', 'D′'],
    ['D′', 'A′'],
    ['A', 'A′'],
    ['B', 'B′'],
    ['C', 'C′'],
    ['D', 'D′'],
  ];
  return pairs.map(([from, to]) => ({ from, to, dashed: from === 'D' || to === 'D', width: 2, tone: tone ?? 'muted' }));
}

/** Standard labels for a box. */
export function boxNames(show = true): NonNullable<SpaceProps['names']> {
  return [
    { p: 'A', place: 'sw', show },
    { p: 'B', place: 'se', show },
    { p: 'C', place: 'e', show },
    { p: 'D', place: 'nw', show },
    { p: 'A′', place: 'w', show },
    { p: 'B′', place: 'e', show },
    { p: 'C′', place: 'ne', show },
    { p: 'D′', place: 'nw', show },
  ];
}

/** A horizontal plane (z = height) as a parallelogram. */
export function planeAt(x0: number, x1: number, y0: number, y1: number, z = 0): P3[] {
  return [
    [x0, y0, z],
    [x1, y0, z],
    [x1, y1, z],
    [x0, y1, z],
  ];
}

/* ---------------------------------------------------------------- */
/* Small HTML pieces                                                  */
/* ---------------------------------------------------------------- */

type Tone = 'primary' | 'accent' | 'good' | 'bad' | 'muted';

/** Coloured text (vertex names, matching sides). */
export function C({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`gx-t-${tone}`}>{children}</span>;
}

/** An HTML fraction, for ratios whose letters are coloured. */
export function Frac({ num, den }: { num: ReactNode; den: ReactNode }) {
  return (
    <span className="gx-frac">
      <span>{num}</span>
      <span>{den}</span>
    </span>
  );
}

/** Left-to-right math-like line built from HTML (so letters can carry colours). */
export function Ltr({ children, big = false }: { children: ReactNode; big?: boolean }) {
  return (
    <span className="gx-ltr" dir="ltr" data-big={big ? 'true' : undefined}>
      {children}
    </span>
  );
}

/** A numbered list of steps that appear one by one. */
export function StepList({ items, step, from = 0, ats }: { items: ReactNode[]; step: number; from?: number; ats?: number[] }) {
  return (
    <ol className="gx-steps">
      {items.map((item, index) => {
        const at = ats?.[index] ?? from + index;
        const next = ats?.[index + 1] ?? at + 1;
        const current = step >= at && step < next;
        return (
          <li key={index} data-show={step >= at ? 'true' : 'false'} data-current={current ? 'true' : undefined}>
            <span className="gx-steps-n">{index + 1}</span>
            <span>{item}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** A circular arc from `from`° to `to`° (counter-clockwise when to > from), as a Plot curve. */
export function arc(center: P2, r: number, from: number, to: number, extra: Omit<PlotCurve, 'param' | 't'> = {}): PlotCurve {
  return { ...extra, param: (t) => onCircle(center, r, t), t: [from, to] };
}

/** The angle at `v` between the rays to `a` and `b`, in degrees (0–180). */
export function angleAt(v: P2, a: P2, b: P2): number {
  const ux = a[0] - v[0];
  const uy = a[1] - v[1];
  const wx = b[0] - v[0];
  const wy = b[1] - v[1];
  const cos = (ux * wx + uy * wy) / (Math.hypot(ux, uy) * Math.hypot(wx, wy));
  return toDeg(Math.acos(Math.max(-1, Math.min(1, cos))));
}

/** Where the tangents to a circle (centre `center`, radius r) at angles a° and b° meet. */
export function tangentCorner(center: P2, r: number, a: number, b: number): P2 {
  return onCircle(center, r / Math.cos(rad((b - a) / 2)), (a + b) / 2);
}

/** Circumcentre and incentre of a triangle. */
export function circumcenter(a: P2, b: P2, c: P2): { center: P2; r: number } {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const sq = (p: P2) => p[0] * p[0] + p[1] * p[1];
  const x = (sq(a) * (b[1] - c[1]) + sq(b) * (c[1] - a[1]) + sq(c) * (a[1] - b[1])) / d;
  const y = (sq(a) * (c[0] - b[0]) + sq(b) * (a[0] - c[0]) + sq(c) * (b[0] - a[0])) / d;
  return { center: [x, y], r: dist([x, y], a) };
}

export function incenter(a: P2, b: P2, c: P2): { center: P2; r: number } {
  const la = dist(b, c);
  const lb = dist(c, a);
  const lc = dist(a, b);
  const s = la + lb + lc;
  const center: P2 = [(la * a[0] + lb * b[0] + lc * c[0]) / s, (la * a[1] + lb * b[1] + lc * c[1]) / s];
  return { center, r: dist(center, foot(center, a, b)) };
}
