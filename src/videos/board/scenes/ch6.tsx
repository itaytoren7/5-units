/**
 * Chapter 6 scenes (calculus): `calcPlot`, a coordinate picture drawn from its state (scenes/ch6.ts).
 * Curves draw themselves, areas sweep in from left to right, a tangent can slide along a curve (a
 * CSS animation with keyframes computed from the curve, so a seek lands on the right frame), and a
 * sign table sits under the x axis, its boundaries exactly under the graph's points.
 */
import { useId, type CSSProperties, type ReactNode } from 'react';
import type { Role } from '../../storyboard.ts';
import { calcPlotState, DISC_GAP, fn, type CalcPlotState, type Fn, type PlotEl } from '../../scenes/ch6.ts';
import { RichText, Tex, useEntrance } from '../kit.tsx';
import type { SceneItem } from '../model.ts';
import { Area, arrowHead, Dot, fnPath, Frame, H, Line, Text, W, window2d, type SceneRenderer } from '../sceneKit.tsx';
import './ch6.css';

type Map2 = { sx: (v: number) => number; sy: (v: number) => number; x: [number, number]; y: [number, number] };

/** Where the graph sits in the frame, and the sign table's rows under it. */
function layout(s: CalcPlotState) {
  const box = s.hasTable ? { left: 66, top: 14, width: 466, height: 280 } : s.axes ? { left: 46, top: 22, width: 484, height: 386 } : { left: 20, top: 16, width: 520, height: 408 };
  return { box, ...window2d(s.x, s.y, box), table: { head: 326, rows: [372, 414] } };
}

const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const deg = (r: number) => (r * 180) / Math.PI;

/** Something that has left the picture fades out at `gone`. */
function Gone({ gone, svg, children }: { gone?: number; svg: boolean; children: ReactNode }) {
  if (gone === undefined) return <>{children}</>;
  return svg ? <LeaveG t={gone}>{children}</LeaveG> : <LeaveDiv t={gone}>{children}</LeaveDiv>;
}
function LeaveG({ t, children }: { t: number; children: ReactNode }) {
  return (
    <g className="vb-a-leave" style={useEntrance(t)}>
      {children}
    </g>
  );
}
function LeaveDiv({ t, children }: { t: number; children: ReactNode }) {
  return (
    <div className="vb-a-leave" style={useEntrance(t)}>
      {children}
    </div>
  );
}

/** A filled shape that sweeps in from left to right. */
function Sweep({ t, delay = 0, children }: { t: number; delay?: number; children: ReactNode }) {
  return (
    <g className="vb-ch6-sweep" style={useEntrance(t, delay)}>
      {children}
    </g>
  );
}

/** A group that follows keyframes (computed in scene units), starting at t + delay. */
function Track({ t, delay = 0, dur, frames, className, children }: { t: number; delay?: number; dur: number; frames: string; className?: string; children: ReactNode }) {
  const name = `vb-ch6-k${useId().replace(/[^a-z0-9]/gi, '')}`;
  const style: CSSProperties = { ...useEntrance(t, delay), animationName: name, animationDuration: `calc(${Math.round(dur * 1000)}ms / var(--vb-rate))`, animationTimingFunction: 'linear', animationFillMode: 'both' };
  return (
    <>
      <style>{`@keyframes ${name} {${frames}}`}</style>
      <g className={className} style={style}>
        {children}
      </g>
    </>
  );
}

const roleColor = (r: Role) => `var(--vb-${r})`;

// ---------------------------------------------------------------------------------------------

function axes(s: CalcPlotState, m: Map2, t: number, box: { left: number; top: number; width: number; height: number }) {
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  if (!s.axes) return { svg, labels };
  const y0 = s.y[0] <= 0 && s.y[1] >= 0 ? m.sy(0) : box.top + box.height;
  const x0 = s.x[0] <= 0 && s.x[1] >= 0 ? m.sx(0) : box.left;
  const right = box.left + box.width + 12;
  const top = box.top - 8;
  svg.push(<Line key="ax" d={`M ${box.left - 8} ${y0} H ${right}`} t={t} role="muted" width={2.2} />);
  svg.push(<Line key="axh" d={arrowHead(right - 10, y0, right, y0, 10)} t={t} delay={0.4} role="muted" draw={false} width={2.2} />);
  svg.push(<Line key="ay" d={`M ${x0} ${box.top + box.height + 8} V ${top}`} t={t} delay={0.1} role="muted" width={2.2} />);
  svg.push(<Line key="ayh" d={arrowHead(x0, top + 10, x0, top, 10)} t={t} delay={0.5} role="muted" draw={false} width={2.2} />);
  labels.push(
    <Text key="xn" x={right - 4} y={y0 + 22} t={t} delay={0.4} role="muted" size={22} anim="fade">
      <Tex tex={s.xName} />
    </Text>,
    <Text key="yn" x={x0 + 20} y={top + 6} t={t} delay={0.5} role="muted" size={22} anim="fade">
      <Tex tex={s.yName} />
    </Text>,
  );
  s.xTicks.forEach((tk, k) => {
    const x = m.sx(tk.v);
    svg.push(<Line key={`xt${k}`} d={`M ${x} ${y0 - 6} V ${y0 + 6}`} t={t} delay={0.3} role="muted" draw={false} width={2} />);
    labels.push(
      <Text key={`xtl${k}`} x={x} y={y0 + 24} t={t} delay={0.35} role="muted" size={20} anim="fade">
        <Tex tex={tk.tex} />
      </Text>,
    );
  });
  s.yTicks.forEach((tk, k) => {
    const y = m.sy(tk.v);
    svg.push(<Line key={`yt${k}`} d={`M ${x0 - 6} ${y} H ${x0 + 6}`} t={t} delay={0.3} role="muted" draw={false} width={2} />);
    labels.push(
      <Text key={`ytl${k}`} x={x0 - 14 - 5.5 * tk.tex.replace(/\\[a-z]+|[{}]/g, 'x').length} y={y} t={t} delay={0.35} role="muted" size={20} anim="fade">
        <Tex tex={tk.tex} />
      </Text>,
    );
  });
  return { svg, labels };
}

/** The region between f (top) and g, from a to b, split where f − g changes sign when `signed`. */
function regions(f: Fn, g: Fn, a: number, b: number, signed: boolean, m: Map2): { d: string; positive: boolean }[] {
  const N = 200;
  const xs = Array.from({ length: N + 1 }, (_, i) => a + ((b - a) * i) / N);
  const pieces: number[][] = [];
  let cur: number[] = [];
  let sign = Math.sign(f(xs[1]) - g(xs[1])) || 1;
  for (const x of xs) {
    const sNow = Math.sign(f(x) - g(x));
    if (signed && sNow !== 0 && sNow !== sign && cur.length) {
      pieces.push(cur);
      cur = [cur[cur.length - 1]];
      sign = sNow;
    }
    cur.push(x);
  }
  pieces.push(cur);
  return pieces.map((xsPiece) => {
    const top = xsPiece.map((x) => `${m.sx(x).toFixed(1)} ${m.sy(f(x)).toFixed(1)}`);
    const bottom = [...xsPiece].reverse().map((x) => `${m.sx(x).toFixed(1)} ${m.sy(g(x)).toFixed(1)}`);
    const mid = xsPiece[Math.floor(xsPiece.length / 2)];
    return { d: `M ${top.join(' L ')} L ${bottom.join(' L ')} Z`, positive: f(mid) - g(mid) >= 0 };
  });
}

function ellipsePath(cx: number, cy: number, rx: number, ry: number, from = 0, to = 2 * Math.PI) {
  const n = 72;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / n;
    return `${(cx + rx * Math.cos(a)).toFixed(1)} ${(cy - ry * Math.sin(a)).toFixed(1)}`;
  });
  return `M ${pts.join(' L ')}${to - from >= 2 * Math.PI - 1e-6 ? ' Z' : ''}`;
}

/** A tangent of a curve at x as drawn: its point and its direction in scene units. */
function tangentAt(f: Fn, x: number, m: Map2) {
  const h = 1e-4;
  const X = m.sx(x);
  const Y = m.sy(f(x));
  const angle = Math.atan2(m.sy(f(x + h)) - m.sy(f(x - h)), m.sx(x + h) - m.sx(x - h));
  return { X, Y, angle };
}

/** Keyframes of a slide: the point (and tangent) at each moment, the colour following the slope's sign. */
function slideFrames(el: Extract<PlotEl, { kind: 'slide' }>, m: Map2) {
  const f = fn(el.f);
  const N = 60;
  let point = '';
  let link = '';
  for (let i = 0; i <= N; i += 1) {
    const x = el.from + (el.to - el.from) * ease(i / N);
    const { X, Y, angle } = tangentAt(f, x, m);
    // scene y grows downwards: a rising curve has a negative scene slope
    const slope = -Math.tan(angle);
    const color = !el.color ? roleColor('result') : Math.abs(slope) < 0.06 ? roleColor('result') : slope > 0 ? roleColor('accent') : roleColor('error');
    const pct = ((i / N) * 100).toFixed(2);
    point += `${pct}% { transform: translate(${X.toFixed(1)}px, ${Y.toFixed(1)}px) rotate(${deg(el.tangent ? angle : 0).toFixed(2)}deg); color: ${color}; } `;
    if (el.link) {
      const LX = m.sx(el.link[0]);
      const LY = m.sy(el.link[1]);
      link += `${pct}% { transform: translate(${LX.toFixed(1)}px, ${LY.toFixed(1)}px) rotate(${deg(Math.atan2(Y - LY, X - LX)).toFixed(2)}deg) scaleX(${Math.hypot(X - LX, Y - LY).toFixed(1)}); } `;
    }
  }
  return { point, link };
}

/** The rectangle under y = f(x) between −x and x, at each moment of its sweep. */
function sweepFrames(el: Extract<PlotEl, { kind: 'sweepRect' }>, m: Map2) {
  const f = fn(el.f);
  const N = 60;
  // out to the far end, back past the answer, and settle on it
  const path = [el.from, el.to + (el.to - el.from) * 0.55, el.to - (el.to - el.from) * 0.35, el.to];
  let out = '';
  for (let i = 0; i <= N; i += 1) {
    const u = (i / N) * (path.length - 1);
    const k = Math.min(path.length - 2, Math.floor(u));
    const x = path[k] + (path[k + 1] - path[k]) * ease(u - k);
    const left = m.sx(-x);
    const top = m.sy(f(x));
    out += `${((i / N) * 100).toFixed(2)}% { transform: translate(${left.toFixed(1)}px, ${top.toFixed(1)}px) scale(${(m.sx(x) - left).toFixed(1)}, ${(m.sy(0) - top).toFixed(1)}); } `;
  }
  return out;
}

function draw(el: PlotEl, k: number, m: Map2, clip: string) {
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const key = `${el.t}:${k}`;
  const { t, delay } = el;
  const tex = (x: number, y: number, s: string, role: Role, d = 0, size = 26) => (
    <Text key={`l${key}:${labels.length}`} x={x} y={y} t={t} delay={delay + d} role={role} size={size}>
      <Tex tex={s} />
    </Text>
  );
  switch (el.kind) {
    case 'curve': {
      svg.push(
        <g key={key} clipPath={clip}>
          <Line d={fnPath(fn(el.f), el.from, el.to, m.sx, m.sy, 320)} t={t} delay={delay} role={el.role} width={3.4} dashed={el.dashed} />
        </g>,
      );
      if (el.label && el.at) labels.push(tex(m.sx(el.at[0]), m.sy(el.at[1]), el.label, el.role, 0.5));
      break;
    }
    case 'point': {
      const X = m.sx(el.x);
      const Y = m.sy(el.y);
      // a point outside the window is not drawn (a family of solutions may run past the picture)
      if (!Number.isFinite(Y) || X < m.sx(m.x[0]) - 4 || X > m.sx(m.x[1]) + 4 || Y > m.sy(m.y[0]) + 4 || Y < m.sy(m.y[1]) - 4) break;
      if (el.guides) {
        svg.push(<Line key={`gx${key}`} d={`M ${X} ${Y} V ${m.sy(0)}`} t={t} delay={delay + 0.2} role="muted" dashed width={1.8} />);
        svg.push(<Line key={`gy${key}`} d={`M ${X} ${Y} H ${m.sx(0)}`} t={t} delay={delay + 0.2} role="muted" dashed width={1.8} />);
      }
      svg.push(el.hollow ? <Hollow key={key} x={X} y={Y} t={t} delay={delay} role={el.role} /> : <Dot key={key} x={X} y={Y} r={8} t={t} delay={delay} role={el.role} />);
      if (el.label) labels.push(tex(X + el.dx, Y + el.dy, el.label, el.role, 0.15, 24));
      break;
    }
    case 'tangent': {
      const { X, Y, angle } = tangentAt(fn(el.f), el.x, m);
      const c = Math.cos(angle) * (el.len / 2);
      const s = Math.sin(angle) * (el.len / 2);
      svg.push(
        <g key={key} clipPath={clip}>
          <Line d={`M ${X - c} ${Y - s} L ${X + c} ${Y + s}`} t={t} delay={delay} role={el.role} width={3} />
        </g>,
      );
      svg.push(<Dot key={`d${key}`} x={X} y={Y} r={8} t={t} delay={delay} role={el.role} />);
      if (el.label) labels.push(tex(X + el.dx, Y + el.dy, el.label, el.role, 0.4, 24));
      break;
    }
    case 'slide': {
      const frames = slideFrames(el, m);
      if (el.link)
        svg.push(
          <Track key={`k${key}`} t={t} delay={delay} dur={el.dur} frames={frames.link}>
            <path d="M 0 0 H 1" className="vb-stroke vb-ch6-link" />
          </Track>,
        );
      svg.push(
        <g key={key} clipPath={clip}>
          <Track t={t} delay={delay} dur={el.dur} frames={frames.point} className="vb-ch6-track">
            {el.tangent && <path d={`M ${-el.len / 2} 0 H ${el.len / 2}`} className="vb-stroke" style={{ strokeWidth: 3 }} />}
            <circle r={8.5} className="vb-ch6-mover" />
          </Track>
        </g>,
      );
      if (el.label) {
        const end = tangentAt(fn(el.f), el.to, m);
        labels.push(tex(end.X + el.dx, end.Y + el.dy, el.label, 'result', el.dur, 24));
      }
      break;
    }
    case 'area': {
      const parts = regions(fn(el.f), fn(el.g), el.from, el.to, el.signed, m);
      svg.push(
        <Sweep key={key} t={t} delay={delay}>
          {parts.map((p, i) => (
            <path key={i} d={p.d} className="vb-area" data-role={el.signed ? (p.positive ? 'accent' : 'error') : el.role} style={{ fillOpacity: 0.3 }} clipPath={clip} />
          ))}
        </Sweep>,
      );
      if (el.label && el.at) labels.push(tex(m.sx(el.at[0]), m.sy(el.at[1]), el.label, el.signed ? 'text' : el.role, 0.6, 26));
      break;
    }
    case 'segment': {
      const [x1, y1] = [m.sx(el.a[0]), m.sy(el.a[1])];
      const [x2, y2] = [m.sx(el.b[0]), m.sy(el.b[1])];
      svg.push(
        <g key={key} clipPath={clip}>
          <Line d={`M ${x1} ${y1} L ${x2} ${y2}`} t={t} delay={delay} role={el.role} dashed={el.dashed} width={el.width} />
        </g>,
      );
      if (el.arrow) svg.push(<Line key={`h${key}`} d={arrowHead(x1, y1, x2, y2, 12)} t={t} delay={delay + 0.4} role={el.role} draw={false} width={el.width} />);
      const at = el.at ? [m.sx(el.at[0]), m.sy(el.at[1])] : [(x1 + x2) / 2, (y1 + y2) / 2 - 22];
      if (el.label) labels.push(tex(at[0], at[1], el.label, el.role, 0.35, 24));
      if (el.text)
        labels.push(
          <Text key={`tx${key}`} x={at[0]} y={at[1]} t={t} delay={delay + 0.35} role={el.role} size={22}>
            <RichText text={el.text} />
          </Text>,
        );
      break;
    }
    case 'poly': {
      const d = `M ${el.pts.map(([x, y]) => `${m.sx(x).toFixed(1)} ${m.sy(y).toFixed(1)}`).join(' L ')}${el.closed ? ' Z' : ''}`;
      if (el.fill > 0) svg.push(<Area key={`a${key}`} d={d} t={t} delay={delay + 0.2} role={el.role} opacity={el.fill} />);
      svg.push(<Line key={key} d={d} t={t} delay={delay} role={el.role} dashed={el.dashed} width={3} />);
      break;
    }
    case 'ellipse': {
      const cx = m.sx(el.c[0]);
      const cy = m.sy(el.c[1]);
      const rx = Math.abs(m.sx(el.c[0] + el.rx) - cx);
      const ry = Math.abs(m.sy(el.c[1] + el.ry) - cy);
      const d = ellipsePath(cx, cy, rx, ry, el.from, el.to);
      if (el.fill > 0) svg.push(<Area key={`a${key}`} d={d} t={t} delay={delay + 0.2} role={el.role} opacity={el.fill} />);
      svg.push(<Line key={key} d={d} t={t} delay={delay} role={el.role} dashed={el.dashed} width={2.8} />);
      break;
    }
    case 'label':
      labels.push(
        <Text key={key} x={m.sx(el.at[0])} y={m.sy(el.at[1])} t={t} delay={delay} role={el.role} size={el.size} anim={el.from ? 'move' : 'in'} move={el.from ? { dx: el.from[0], dy: el.from[1] } : undefined}>
          {el.tex ? <Tex tex={el.tex} /> : <RichText text={el.text ?? ''} />}
        </Text>,
      );
      break;
    case 'glow':
      svg.push(
        <g key={key} clipPath={clip}>
          <Line d={fnPath(fn(el.f), el.from, el.to, m.sx, m.sy, 200)} t={t} delay={delay} role={el.role} width={5.5} hi />
        </g>,
      );
      break;
    case 'solid': {
      const f = fn(el.f);
      const g = el.g ? fn(el.g) : undefined;
      const mirror = (h: Fn) => (x: number) => -h(x);
      svg.push(
        <g key={`m${key}`} clipPath={clip}>
          <Line d={fnPath(mirror(f), el.from, el.to, m.sx, m.sy, 200)} t={t} delay={delay} role="data" width={2.6} />
          {g && <Line d={fnPath(mirror(g), el.from, el.to, m.sx, m.sy, 200)} t={t} delay={delay} role="muted" width={2.2} />}
        </g>,
      );
      const y0 = m.sy(0);
      for (let i = 0; i < el.n; i += 1) {
        const x = el.from + ((el.to - el.from) * (i + 0.5)) / el.n;
        const ry = Math.abs(y0 - m.sy(f(x)));
        const X = m.sx(x);
        svg.push(<Disc key={`o${key}:${i}`} x={X} y={y0} ry={ry} t={t} delay={delay + 0.5 + i * DISC_GAP} role="data" />);
        if (g) svg.push(<Disc key={`i${key}:${i}`} x={X} y={y0} ry={Math.abs(y0 - m.sy(g(x)))} t={t} delay={delay + 0.6 + i * DISC_GAP} role="muted" hole />);
      }
      // the end face, where the solid is widest
      const ryEnd = Math.abs(y0 - m.sy(f(el.to)));
      svg.push(<Disc key={`e${key}`} x={m.sx(el.to)} y={y0} ry={ryEnd} t={t} delay={delay + 0.6 + el.n * DISC_GAP} role="data" />);
      break;
    }
    case 'disc': {
      const f = fn(el.f);
      const X = m.sx(el.x);
      const y0 = m.sy(0);
      const Y = m.sy(f(el.x));
      svg.push(<Disc key={key} x={X} y={y0} ry={Math.abs(y0 - Y)} t={t} delay={delay} role="result" strong />);
      svg.push(<Line key={`r${key}`} d={`M ${X} ${y0} L ${X} ${Y}`} t={t} delay={delay + 0.35} role="result" width={3.2} />);
      svg.push(<Dot key={`c${key}`} x={X} y={y0} r={5} t={t} delay={delay + 0.35} role="result" />);
      // under the solid, where nothing else is drawn
      if (el.label) labels.push(tex(X, y0 + (y0 - Y) + 26, el.label, 'result', 0.6, 24));
      break;
    }
    case 'sweepRect':
      svg.push(
        <g key={key} clipPath={clip}>
          <Track t={t} delay={delay} dur={el.dur} frames={sweepFrames(el, m)}>
            <rect x={0} y={0} width={1} height={1} className="vb-ch6-rect" />
          </Track>
        </g>,
      );
      break;
  }
  return { svg, labels };
}

function Hollow({ x, y, t, delay, role }: { x: number; y: number; t: number; delay: number; role: Role }) {
  return <circle cx={x} cy={y} r={8} className="vb-ch6-hollow vb-a-pop" data-role={role} style={useEntrance(t, delay)} />;
}

/** A slice of a solid of revolution: an upright ellipse seen a little from the side. */
function Disc({ x, y, ry, t, delay, role, hole, strong }: { x: number; y: number; ry: number; t: number; delay: number; role: Role; hole?: boolean; strong?: boolean }) {
  const rx = Math.max(4, ry * 0.3);
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} className="vb-ch6-disc vb-a-pop" data-role={role} data-hole={hole || undefined} data-strong={strong || undefined} style={useEntrance(t, delay)} />;
}

function table(s: CalcPlotState, m: Map2, rows: { head: number; rows: number[] }) {
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const tb = s.table;
  if (!tb) return { svg, labels };
  const t = tb.t;
  const left = m.sx(s.x[0]);
  const right = m.sx(s.x[1]);
  const lines = [rows.head + 20, ...rows.rows.slice(0, tb.rows.length - 1).map((y) => y + 21)];
  lines.forEach((y, i) => svg.push(<Line key={`tl${i}`} d={`M ${left - 52} ${y} H ${right}`} t={t} delay={i * 0.1} role="muted" width={1.6} />));
  const bottom = rows.rows[tb.rows.length - 1] + 20;
  tb.at.forEach((v, i) => {
    const X = m.sx(v);
    const hole = tb.holes.includes(v);
    // from the graph down through the table, so each point is seen to be the same x
    svg.push(<Line key={`tv${i}`} d={`M ${X} ${m.sy(s.y[1])} V ${bottom}`} t={t} delay={0.2 + i * 0.1} role="muted" dashed width={1.6} />);
    if (hole) svg.push(<Line key={`th${i}`} d={`M ${X - 5} ${rows.head + 20} V ${bottom} M ${X + 5} ${rows.head + 20} V ${bottom}`} t={t} delay={0.3 + i * 0.1} role="error" draw={false} width={2.2} />);
    labels.push(
      <Text key={`tx${i}`} x={X} y={rows.head} t={t} delay={0.3 + i * 0.1} role={hole ? 'error' : 'data'} size={22}>
        <Tex tex={tb.labels[i] ?? String(v)} />
      </Text>,
    );
  });
  labels.push(
    <Text key="tn" x={left - 30} y={rows.head} t={t} role="muted" size={22}>
      <Tex tex="x" />
    </Text>,
  );
  tb.rows.forEach((r, i) =>
    labels.push(
      <Text key={`tr${i}`} x={left - 30} y={rows.rows[i]} t={t} delay={0.1} role="muted" size={22}>
        <Tex tex={r} />
      </Text>,
    ),
  );
  const bounds = [s.x[0], ...tb.at, s.x[1]];
  for (const c of tb.cells) {
    const mid = m.sx((bounds[c.i] + bounds[c.i + 1]) / 2);
    const role: Role = c.sign === '+' ? 'accent' : c.sign === '-' ? 'error' : 'result';
    labels.push(
      <Text key={`c${c.t}:${c.i}`} x={mid} y={rows.rows[0]} t={c.t} delay={c.delay} role={role} size={30} anim="pop">
        <Tex tex={c.sign === '-' ? '-' : c.sign} />
      </Text>,
    );
    if (c.arrow && c.sign !== '0')
      labels.push(
        <Text key={`a${c.t}:${c.i}`} x={mid} y={rows.rows[1]} t={c.t} delay={c.delay + 0.2} role={role} size={30} anim="pop">
          <Tex tex={c.sign === '+' ? '\\nearrow' : '\\searrow'} />
        </Text>,
      );
  }
  return { svg, labels };
}

function CalcPlot({ item }: { item: SceneItem }) {
  const s = calcPlotState(item.props, item.steps);
  const L = layout(s);
  const m = { sx: L.sx, sy: L.sy, x: s.x, y: s.y };
  const id = `vb-ch6-clip${useId().replace(/[^a-z0-9]/gi, '')}`;
  const clip = `url(#${id})`;
  const pad = 6;
  const a = axes(s, m, item.t, L.box);
  const svg: ReactNode[] = [
    <defs key="defs">
      <clipPath id={id}>
        <rect x={L.box.left - pad} y={L.box.top - pad} width={L.box.width + 2 * pad} height={L.box.height + 2 * pad} />
      </clipPath>
    </defs>,
    ...a.svg,
  ];
  const labels: ReactNode[] = [...a.labels];
  const tb = table(s, m, L.table);
  svg.push(...tb.svg);
  labels.push(...tb.labels);
  s.els.forEach((el, k) => {
    const d = draw(el, k, m, clip);
    const key = `${el.t}:${k}`;
    svg.push(
      <Gone key={`g${key}`} gone={el.gone} svg>
        {d.svg}
      </Gone>,
    );
    labels.push(
      <Gone key={`g${key}`} gone={el.gone} svg={false}>
        {d.labels}
      </Gone>,
    );
  });
  void W;
  void H;
  return <Frame svg={svg} labels={labels} />;
}

const renderers: Record<string, SceneRenderer> = {
  calcPlot: CalcPlot,
};
export default renderers;
