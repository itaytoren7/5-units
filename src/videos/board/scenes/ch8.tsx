/**
 * Chapter 8 scenes (analytic geometry): the coordinate plane `anaPlane`, a pure picture of its state
 * (src/videos/scenes/ch8.ts). Curves draw themselves; strobe animations are frames that each flash
 * for a moment on the video clock (so a seek lands on the right frame), with the last one kept.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { Role } from '../../storyboard.ts';
import { planeBox, planeState, type PlaneObj, type Pos, type Pt, type StrobeFrame } from '../../scenes/ch8.ts';
import { RichText, Tex, useEntrance } from '../kit.tsx';
import type { SceneItem } from '../model.ts';
import { Area, Frame, window2d, type SceneRenderer } from '../sceneKit.tsx';
import './ch8.css';

type Map2 = (p: Pt) => [number, number];

// ---------------------------------------------------------------------------------------------
// Pieces
// ---------------------------------------------------------------------------------------------

function Stroke({ d, t, delay = 0, role = 'text', draw = true, dur = 0.7, linear, dashed, width, className }: { d: string; t: number; delay?: number; role?: Role; draw?: boolean; dur?: number; linear?: boolean; dashed?: boolean; width?: number; className?: string }) {
  const style = useEntrance(t, delay);
  const drawn = draw && !dashed;
  const vars = { '--vb-ch8-dur': `${Math.round(dur * 1000)}ms`, ...(linear ? { '--vb-ch8-ease': 'linear' } : {}) } as CSSProperties;
  return (
    <path
      d={d}
      pathLength={drawn ? 1 : undefined}
      className={`vb-stroke ${drawn ? 'vb-ch8-draw' : 'vb-a-fade'}${className ? ` ${className}` : ''}`}
      data-role={role}
      data-dashed={dashed || undefined}
      style={{ ...style, ...vars, strokeWidth: width }}
    />
  );
}

function Point({ x, y, t, delay = 0, role, r = 7 }: { x: number; y: number; t: number; delay?: number; role: Role; r?: number }) {
  const style = useEntrance(t, delay);
  return <circle cx={x} cy={y} r={r} className="vb-dot vb-a-pop" data-role={role} style={style} />;
}

/** Offsets (scene units) and anchoring of a label around its point. */
const POS: Record<Pos, { dx: number; dy: number; transform: string }> = {
  c: { dx: 0, dy: 0, transform: 'translate(-50%, -50%)' },
  n: { dx: 0, dy: -12, transform: 'translate(-50%, -100%)' },
  s: { dx: 0, dy: 12, transform: 'translate(-50%, 0)' },
  e: { dx: 13, dy: 0, transform: 'translate(0, -50%)' },
  w: { dx: -13, dy: 0, transform: 'translate(-100%, -50%)' },
  ne: { dx: 9, dy: -9, transform: 'translate(0, -100%)' },
  nw: { dx: -9, dy: -9, transform: 'translate(-100%, -100%)' },
  se: { dx: 9, dy: 9, transform: 'translate(0, 0)' },
  sw: { dx: -9, dy: 9, transform: 'translate(-100%, 0)' },
};

const HEBREW = /[֐-׿]/;

function PlaneLabel({ x, y, pos, text, t, delay = 0, role, size = 22, dim }: { x: number; y: number; pos: Pos; text: string; t: number; delay?: number; role: Role; size?: number; dim?: boolean }) {
  const style = useEntrance(t, delay);
  const p = POS[pos];
  return (
    <div className="vb-label vb-ch8-obj" data-dim={dim || undefined} style={{ left: x + p.dx, top: y + p.dy, transform: p.transform }}>
      <div className="vb-scene-label vb-a-in" style={{ ...style, fontSize: size }}>
        <span data-role={role}>{HEBREW.test(text) ? <RichText text={text} /> : <Tex tex={text} />}</span>
      </div>
    </div>
  );
}

/** One frame of a strobe animation: flashes for a moment, or stays when it is the last one kept. */
function StrobeGroup({ frame, map, t, delay, life, keep, clip }: { frame: StrobeFrame; map: Map2; t: number; delay: number; life: number; keep: boolean; clip: string }) {
  const style = useEntrance(t, delay);
  const vars = { '--vb-ch8-life': `${Math.round(life * 1000)}ms` } as CSSProperties;
  return (
    <g className={keep ? 'vb-a-fade' : 'vb-ch8-blink'} style={{ ...style, ...vars }}>
      <g clipPath={clip}>
        {frame.lines.map((l, i) => {
          const [a, b] = l.ends.map(map);
          return <path key={`l${i}`} d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} className="vb-stroke" data-role={l.role} />;
        })}
        {frame.circles.map((c, i) => {
          const [cx, cy] = map(c.c);
          const r = Math.abs(map([c.c[0] + c.r, c.c[1]])[0] - cx);
          return <circle key={`c${i}`} cx={cx} cy={cy} r={r} className="vb-stroke" data-role={c.role} />;
        })}
      </g>
      {frame.segs.map((s, i) => {
        const [a, b] = [map(s.from), map(s.to)];
        return <path key={`s${i}`} d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} className="vb-stroke" data-role={s.role} data-dashed={s.dashed || undefined} style={{ strokeWidth: 2.6 }} />;
      })}
      {frame.dots.map((d, i) => {
        const [x, y] = map(d.at);
        return <circle key={`d${i}`} cx={x} cy={y} r={d.small ? 5 : 7} className="vb-dot" data-role={d.role} />;
      })}
    </g>
  );
}

const ellipsePath = (cx: number, cy: number, rx: number, ry: number) => `M ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy}`;
const polyline = (pts: [number, number][]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

// ---------------------------------------------------------------------------------------------
// The plane
// ---------------------------------------------------------------------------------------------

function AnaPlane({ item }: { item: SceneItem }) {
  const s = planeState(item.props, item.steps);
  const box = planeBox(s.win);
  const { sx, sy } = window2d(s.win.x, s.win.y, box);
  const map: Map2 = (p) => [sx(p[0]), sy(p[1])];
  const unit = box.unit;
  const clipId = `vb-ch8-clip-${item.key.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
  const clip = `url(#${clipId})`;
  const [x0, x1] = s.win.x;
  const [y0, y1] = s.win.y;
  const right = box.left + box.width;
  const bottom = box.top + box.height;

  const back: ReactNode[] = [];
  const mid: ReactNode[] = [];
  const front: ReactNode[] = [];
  const labels: ReactNode[] = [];

  // grid and axes
  const g = s.grid > 0 ? s.grid : 1;
  let grid = '';
  for (let v = Math.ceil(x0 / g) * g; v <= x1 + 1e-9; v += g) if (Math.abs(v) > 1e-9) grid += `M ${sx(v).toFixed(1)} ${box.top} V ${bottom} `;
  for (let v = Math.ceil(y0 / g) * g; v <= y1 + 1e-9; v += g) if (Math.abs(v) > 1e-9) grid += `M ${box.left} ${sy(v).toFixed(1)} H ${right} `;
  if (s.grid > 0) back.push(<Stroke key="grid" d={grid} t={item.t} draw={false} role="muted" width={1} className="vb-ch8-grid" />);
  const hasX = y0 <= 0 && y1 >= 0;
  const hasY = x0 <= 0 && x1 >= 0;
  if (hasX) {
    const y = sy(0);
    back.push(<Stroke key="ax" d={`M ${box.left} ${y} H ${right}`} t={item.t} role="muted" width={2} dur={0.6} />);
    back.push(<Stroke key="axh" d={`M ${right - 9} ${y - 6} L ${right} ${y} L ${right - 9} ${y + 6}`} t={item.t} delay={0.4} draw={false} role="muted" width={2} />);
    labels.push(<PlaneLabel key="axl" x={right} y={y} pos="se" text="x" t={item.t} delay={0.4} role="muted" size={22} />);
  }
  if (hasY) {
    const x = sx(0);
    back.push(<Stroke key="ay" d={`M ${x} ${bottom} V ${box.top}`} t={item.t} role="muted" width={2} dur={0.6} />);
    back.push(<Stroke key="ayh" d={`M ${x - 6} ${box.top + 9} L ${x} ${box.top} L ${x + 6} ${box.top + 9}`} t={item.t} delay={0.4} draw={false} role="muted" width={2} />);
    labels.push(<PlaneLabel key="ayl" x={x} y={box.top} pos="nw" text="y" t={item.t} delay={0.4} role="muted" size={22} />);
  }
  if (s.ticks > 0) {
    const k = s.ticks;
    if (hasX)
      for (let v = Math.ceil(x0 / k) * k; v <= x1; v += k)
        if (Math.abs(v) > 1e-9 && v - x0 > 0.4 * k && x1 - v > 0.4 * k)
          labels.push(<PlaneLabel key={`tx${v}`} x={sx(v)} y={sy(0) + 2} pos="s" text={String(v)} t={item.t} delay={0.3} role="muted" size={20} />);
    if (hasY)
      for (let v = Math.ceil(y0 / k) * k; v <= y1; v += k)
        if (Math.abs(v) > 1e-9 && v - y0 > 0.4 * k && y1 - v > 0.4 * k)
          labels.push(<PlaneLabel key={`ty${v}`} x={sx(0) - 2} y={sy(v)} pos="w" text={String(v)} t={item.t} delay={0.3} role="muted" size={20} />);
  }

  const labelOf = (o: PlaneObj, l: { text: string; at: Pt; pos: Pos } | undefined, extra = 0.25) => {
    if (!l) return;
    const [x, y] = map(l.at);
    labels.push(<PlaneLabel key={`L${o.id}@${o.t}`} x={x} y={y} pos={l.pos} text={l.text} t={o.t} delay={o.delay + extra} role={o.role} dim={o.dim} />);
  };

  for (const o of s.objects) {
    const key = `${o.id}@${o.t}`;
    const wrap = (node: ReactNode) => (
      <g key={key} className="vb-ch8-obj" data-dim={o.dim || undefined}>
        {node}
      </g>
    );
    switch (o.kind) {
      case 'point': {
        const [x, y] = map(o.at);
        front.push(wrap(<Point x={x} y={y} t={o.t} delay={o.delay} role={o.role} />));
        labelOf(o, o.label, 0.15);
        break;
      }
      case 'segment': {
        const [a, b] = [map(o.from), map(o.to)];
        mid.push(wrap(<Stroke d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} t={o.t} delay={o.delay} role={o.role} dashed={o.dashed} width={3} />));
        labelOf(o, o.label, 0.4);
        break;
      }
      case 'line': {
        if (!o.ends) break;
        const [a, b] = o.ends.map(map);
        mid.push(wrap(<Stroke d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} t={o.t} delay={o.delay} role={o.role} dashed={o.dashed} width={2.8} dur={0.8} />));
        labelOf(o, o.label, 0.6);
        break;
      }
      case 'circle': {
        const [cx, cy] = map(o.c);
        mid.push(wrap(<Stroke d={ellipsePath(cx, cy, o.r * unit, o.r * unit)} t={o.t} delay={o.delay} role={o.role} width={3} dur={1.2} />));
        break;
      }
      case 'ellipse': {
        const [cx, cy] = map([0, 0]);
        mid.push(wrap(<Stroke d={ellipsePath(cx, cy, o.a * unit, o.b * unit)} t={o.t} delay={o.delay} role={o.role} width={3} dur={1.2} />));
        break;
      }
      case 'parabola':
        mid.push(wrap(<Stroke d={polyline(o.pts.map(map))} t={o.t} delay={o.delay} role={o.role} width={3} dur={1.2} />));
        break;
      case 'angle': {
        const A = map(o.at);
        const dir = (q: Pt) => {
          const Q = map(q);
          const n = Math.hypot(Q[0] - A[0], Q[1] - A[1]) || 1;
          return [(Q[0] - A[0]) / n, (Q[1] - A[1]) / n];
        };
        const [u, v] = [dir(o.u), dir(o.v)];
        const k = 15;
        front.push(wrap(<Stroke d={`M ${A[0] + u[0] * k} ${A[1] + u[1] * k} L ${A[0] + (u[0] + v[0]) * k} ${A[1] + (u[1] + v[1]) * k} L ${A[0] + v[0] * k} ${A[1] + v[1] * k}`} t={o.t} delay={o.delay} role={o.role} width={2.2} draw={false} />));
        break;
      }
      case 'poly': {
        const d = `${polyline(o.pts.map(map))} Z`;
        back.push(wrap(<Area d={d} t={o.t} delay={o.delay} role={o.role} opacity={0.22} />));
        break;
      }
      case 'ticks': {
        const [a, b] = [map(o.from), map(o.to)];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const [nx, ny] = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
        let d = '';
        for (let k = 1; k < o.n; k += 1) {
          const [x, y] = [a[0] + ((b[0] - a[0]) * k) / o.n, a[1] + ((b[1] - a[1]) * k) / o.n];
          d += `M ${x - nx * 10} ${y - ny * 10} L ${x + nx * 10} ${y + ny * 10} `;
        }
        front.push(wrap(<Stroke d={d} t={o.t} delay={o.delay} role={o.role} width={2.4} draw={false} />));
        break;
      }
      case 'label':
        labelOf(o, o.label, 0);
        break;
      case 'strobe': {
        const life = o.dt * 2.2;
        const last = o.frames.length - 1;
        const frames = o.frames.map((f, k) => (
          <StrobeGroup key={`${key}:${k}`} frame={f} map={map} t={o.t} delay={o.delay + k * o.dt} life={life} keep={o.keep && k === last} clip={clip} />
        ));
        if (o.trace) mid.push(wrap(<Stroke d={polyline(o.trace.map(map))} t={o.t} delay={o.delay} role={o.traceRole} width={3} dur={last * o.dt} linear />));
        front.push(wrap(<>{frames}</>));
        break;
      }
    }
  }

  const svg = (
    <>
      <defs>
        <clipPath id={clipId}>
          <rect x={box.left} y={box.top} width={box.width} height={box.height} />
        </clipPath>
      </defs>
      <g clipPath={clip}>
        {back}
        {mid}
      </g>
      {front}
    </>
  );
  return <Frame svg={svg} labels={labels} />;
}

const renderers: Record<string, SceneRenderer> = {
  anaPlane: AnaPlane,
};
export default renderers;
