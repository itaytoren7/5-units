/**
 * What every board scene is drawn with: the frame (560 × 440 scene units, scaled up to fill the
 * board's drawing slot), and animated pieces that each keep their own entrance on the video clock.
 * Lines and shapes are SVG; labels are HTML on top, so KaTeX renders them.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { Role } from '../storyboard.ts';
import { Label, useEntrance } from './kit.tsx';
import type { SceneItem } from './model.ts';

export const SCENE_W = 560;
export const SCENE_H = 440;
/** The drawing's slot on the board (beside the notes column) and the scale that fills it. */
const SLOT_W = 712;
const SLOT_H = 624;
const SCALE = Math.min(SLOT_W / SCENE_W, SLOT_H / SCENE_H);
export const W = SCENE_W;
export const H = SCENE_H;

/** A scene's drawing: a pure function of its item (props and the steps so far). */
export type SceneRenderer = (props: { item: SceneItem }) => ReactNode;

export interface Timing {
  /** Video time of the step that made the piece. */
  t: number;
  /** Seconds after `t` that its entrance starts. */
  delay?: number;
}

export function Frame({ svg, labels }: { svg: ReactNode; labels: ReactNode }) {
  return (
    <div className="vb-scene" style={{ width: W, height: H, transform: `scale(${SCALE.toFixed(3)})` }}>
      <svg className="vb-scene-svg" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true">
        {svg}
      </svg>
      {labels}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// Animated pieces (each its own component, so each keeps its own entrance)
// ---------------------------------------------------------------------------------------------


export function Line({ d, t, delay = 0, role = 'muted', draw = true, dashed, width, hi }: Timing & { d: string; role?: Role; draw?: boolean; dashed?: boolean; width?: number; hi?: boolean }) {
  const style = useEntrance(t, delay);
  return (
    <path
      d={d}
      pathLength={draw && !dashed ? 1 : undefined}
      className={`vb-stroke ${draw && !dashed ? 'vb-a-draw' : 'vb-a-fade'}`}
      data-role={role}
      data-dashed={dashed || undefined}
      data-hi={hi || undefined}
      style={{ ...style, strokeWidth: width }}
    />
  );
}

export function Dot({ x, y, r = 9, t, delay = 0, role = 'data', drop, ring }: Timing & { x: number; y: number; r?: number; role?: Role; drop?: boolean; ring?: boolean }) {
  const style = useEntrance(t, delay);
  return <circle cx={x} cy={y} r={r} className={`vb-dot ${drop ? 'vb-a-drop' : 'vb-a-pop'}`} data-role={role} data-ring={ring || undefined} style={style} />;
}

export function Box({ x, y, w, h, t, delay = 0, role, dashed, state }: Timing & { x: number; y: number; w: number; h: number; role?: Role; dashed?: boolean; state?: 'on' | 'off' }) {
  const style = useEntrance(t, delay);
  return (
    <rect
      x={x - w / 2}
      y={y - h / 2}
      width={w}
      height={h}
      rx={Math.min(12, w / 5)}
      className="vb-box vb-a-pop"
      data-role={role}
      data-dashed={dashed || undefined}
      data-state={state}
      style={style}
    />
  );
}

export function Text({ x, y, t, delay = 0, role = 'text', size, anim = 'in', move, children }: Timing & { x: number; y: number; role?: Role; size?: number; anim?: 'in' | 'pop' | 'move' | 'fade'; move?: { dx: number; dy: number }; children: ReactNode }) {
  const style = useEntrance(t, delay);
  const moveVars = move ? ({ '--dx': `${move.dx}px`, '--dy': `${move.dy}px` } as CSSProperties) : undefined;
  return (
    <Label x={x} y={y} className={`vb-scene-label vb-a-${anim}`} style={{ ...style, ...moveVars, fontSize: size }}>
      <span data-role={role}>{children}</span>
    </Label>
  );
}

/** A jump: an arc from x1 to x2 over a line at height y, with an arrowhead where it lands. */
export function arc(x1: number, x2: number, y: number, h: number) {
  const mx = (x1 + x2) / 2;
  const cy = y - 2 * h;
  const angle = Math.atan2(y - cy, x2 - mx);
  const head = 9;
  const a1 = angle + Math.PI - 0.45;
  const a2 = angle + Math.PI + 0.45;
  return {
    path: `M ${x1} ${y} Q ${mx} ${cy} ${x2} ${y}`,
    head: `M ${x2 + head * Math.cos(a1)} ${y + head * Math.sin(a1)} L ${x2} ${y} L ${x2 + head * Math.cos(a2)} ${y + head * Math.sin(a2)}`,
    top: y - h,
    mid: mx,
  };
}

// ---------------------------------------------------------------------------------------------

export function Bar({ x, base, h, w, t, delay = 0, role, dim }: Timing & { x: number; base: number; h: number; w: number; role: Role; dim?: boolean }) {
  const style = useEntrance(t, delay);
  const up = h >= 0;
  return (
    <rect
      x={x - w / 2}
      y={up ? base - h : base}
      width={w}
      height={Math.abs(h)}
      rx={4}
      className="vb-bar vb-a-grow"
      data-role={role}
      data-dim={dim || undefined}
      style={{ ...style, transformOrigin: up ? 'center bottom' : 'center top' }}
    />
  );
}

/** A number as the board writes it: at most three decimals, no trailing zeros. */
export const fmtNum = (v: number) => String(Math.round(v * 1000) / 1000);

/** A filled shape (area under a curve, a polygon, a sector), fading in. */
export function Area({ d, t, delay = 0, role = 'data', opacity = 0.22 }: Timing & { d: string; role?: Role; opacity?: number }) {
  const style = useEntrance(t, delay);
  return <path d={d} className="vb-area vb-a-fade" data-role={role} style={{ ...style, fillOpacity: opacity }} />;
}

/** An arrowhead at (x2, y2) for a segment coming from (x1, y1). */
export function arrowHead(x1: number, y1: number, x2: number, y2: number, size = 11): string {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (da: number) => `${x2 - size * Math.cos(a + da)} ${y2 - size * Math.sin(a + da)}`;
  return `M ${p(0.45)} L ${x2} ${y2} L ${p(-0.45)}`;
}

/**
 * An SVG path through y = f(x) for x in [from, to], mapped to scene units by sx, sy. Points where f
 * is not finite (or leaves the picture by far) break the path, so asymptotes are not joined.
 */
export function fnPath(f: (x: number) => number, from: number, to: number, sx: (x: number) => number, sy: (y: number) => number, steps = 160): string {
  let d = '';
  let pen = false;
  for (let i = 0; i <= steps; i += 1) {
    const x = from + ((to - from) * i) / steps;
    const y = f(x);
    const Y = sy(y);
    if (!Number.isFinite(y) || Y < -400 || Y > SCENE_H + 400) {
      pen = false;
      continue;
    }
    d += `${pen ? 'L' : 'M'} ${sx(x).toFixed(1)} ${Y.toFixed(1)} `;
    pen = true;
  }
  return d.trim();
}

/** Linear maps from a math window to scene units (y up), for graphs and coordinate pictures. */
export function window2d(x: [number, number], y: [number, number], box: { left: number; top: number; width: number; height: number }) {
  const sx = (v: number) => box.left + ((v - x[0]) / (x[1] - x[0])) * box.width;
  const sy = (v: number) => box.top + box.height - ((v - y[0]) / (y[1] - y[0])) * box.height;
  return { sx, sy };
}
