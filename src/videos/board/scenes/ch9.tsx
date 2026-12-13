/**
 * Chapter 9 scenes (vectors): `vecPlane` and `vecSpace`, one picture of named points, arrows,
 * segments, planes, boxes, ticks and angle marks, projected flat (plane) or as an orthographic view
 * of space. Pure pictures of their state (src/videos/scenes/ch9.ts).
 */
import type { CSSProperties, ReactNode } from 'react';
import type { Role } from '../../storyboard.ts';
import { RichText, Tex, useEntrance } from '../kit.tsx';
import type { SceneItem } from '../model.ts';
import { arrowHead, Area, Dot, Frame, H, Line, Text, W, type SceneRenderer } from '../sceneKit.tsx';
import { add, arcPoints, projector, rightMark, vecState, type Projection, type V, type VsItem } from '../../scenes/ch9.ts';
import './ch9.css';

type XY = [number, number];

const DIRS: Record<string, XY> = {
  n: [0, -1],
  ne: [0.8, -0.7],
  e: [1, 0],
  se: [0.8, 0.7],
  s: [0, 1],
  sw: [-0.8, 0.7],
  w: [-1, 0],
  nw: [-0.8, -0.7],
};

/** A rough size of a label, to keep it clear of what it labels. */
function labelSize(tex: string, size: number): XY {
  const visible = tex
    .replace(/\\(d|t)?frac/g, '')
    .replace(/\\[a-zA-Z]+/g, 'x')
    .replace(/[{}^_\\\s']/g, '');
  return [Math.max(1, visible.length) * size * 0.58 + 4, size * 1.15];
}

function placeLabel(x: number, y: number, tex: string, size: number, dir: XY, gap: number): XY {
  const [w, h] = labelSize(tex, size);
  return [x + dir[0] * (w / 2 + gap), y + dir[1] * (h / 2 + gap)];
}

/** The compass point away from the middle of the frame (labels default to the outside). */
function outward(x: number, y: number): XY {
  const dx = x - W / 2;
  const dy = y - H / 2;
  const a = Math.atan2(dy, dx);
  const k = Math.round(a / (Math.PI / 4));
  const names = ['e', 'se', 's', 'sw', 'w', 'nw', 'n', 'ne'];
  return DIRS[names[((k % 8) + 8) % 8]];
}

const pathOf = (pts: XY[], closed = false) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + (closed ? ' Z' : '');

/** A path that does not draw itself (it rides inside a moving group). */
function Stroke({ d, role, dashed, width }: { d: string; role: Role; dashed?: boolean; width?: number }) {
  return <path d={d} className="vb-stroke" data-role={role} data-dashed={dashed || undefined} style={{ strokeWidth: width }} />;
}

/** A group that slides in from (dx, dy). */
function Slide({ t, delay, dx, dy, children }: { t: number; delay: number; dx: number; dy: number; children: ReactNode }) {
  const style = useEntrance(t, delay);
  return (
    <g className="vb-a-move" style={{ ...style, '--dx': `${dx}px`, '--dy': `${dy}px` } as CSSProperties}>
      {children}
    </g>
  );
}

const LABEL = 28;
const screenDelta = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]];

function drawItem(item: VsItem, proj: Projection, props: Record<string, unknown>, view: 'plane' | 'space', svg: ReactNode[], labels: ReactNode[]) {
  const P = proj.P;
  const key = `${item.key}#${item.rev}`;
  const { t, delay, role } = item;
  const moved = item.shift && Math.hypot(...item.shift) > 1e-9 ? item.shift : undefined;
  const slide: XY | undefined = moved ? screenDelta(P(add(item.pts[0], moved)), P(item.pts[0])) : undefined;

  switch (item.kind) {
    case 'axes': {
      const range = (v: unknown, fb: XY): XY => (Array.isArray(v) ? [Number(v[0]), Number(v[1])] : fb);
      const rs = [range(props.x, [-1, 6]), range(props.y, [-1, 6]), range(props.z, [-1, 6])];
      const names = ['x', 'y', 'z'];
      for (let i = 0; i < (view === 'plane' ? 2 : 3); i += 1) {
        const lo = [0, 0, 0] as V;
        const hi = [0, 0, 0] as V;
        lo[i] = Math.min(0, rs[i][0]);
        hi[i] = rs[i][1];
        const a = P(lo);
        const b = P(hi);
        svg.push(<Line key={`ax${i}`} d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} t={t} delay={i * 0.2} role="muted" width={2} />);
        svg.push(<Line key={`axh${i}`} d={arrowHead(a[0], a[1], b[0], b[1], 11)} t={t} delay={i * 0.2 + 0.4} role="muted" draw={false} width={2} />);
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        labels.push(
          <Text key={`axl${i}`} x={b[0] + ((b[0] - a[0]) / d) * 20} y={b[1] + ((b[1] - a[1]) / d) * 20} t={t} delay={i * 0.2 + 0.4} role="muted" size={24} anim="fade">
            <Tex tex={names[i]} />
          </Text>,
        );
      }
      break;
    }
    case 'grid': {
      const xr = (props.x as number[]) ?? [-1, 6];
      const yr = (props.y as number[]) ?? [-1, 6];
      const step = Number(props.labelStep ?? 1);
      const lines: string[] = [];
      for (let x = Math.ceil(xr[0]); x <= Math.floor(xr[1]); x += 1) {
        const a = P([x, yr[0], 0]);
        const b = P([x, yr[1], 0]);
        lines.push(`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`);
        if (x !== 0 && x % step === 0) {
          const o = P([x, 0, 0]);
          labels.push(
            <Text key={`gx${x}`} x={o[0]} y={o[1] + 18} t={t} delay={0.3} role="muted" size={20} anim="fade">
              {x}
            </Text>,
          );
        }
      }
      for (let y = Math.ceil(yr[0]); y <= Math.floor(yr[1]); y += 1) {
        const a = P([xr[0], y, 0]);
        const b = P([xr[1], y, 0]);
        lines.push(`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`);
        if (y !== 0 && y % step === 0) {
          const o = P([0, y, 0]);
          labels.push(
            <Text key={`gy${y}`} x={o[0] - 18} y={o[1]} t={t} delay={0.3} role="muted" size={20} anim="fade">
              {y}
            </Text>,
          );
        }
      }
      svg.push(<GridLines key="grid" d={lines.join(' ')} t={t} />);
      const o = P([0, 0, 0]);
      const x0 = P([xr[0], 0, 0]);
      const x1 = P([xr[1], 0, 0]);
      const y0 = P([0, yr[0], 0]);
      const y1 = P([0, yr[1], 0]);
      svg.push(<Line key="gax" d={`M ${x0[0]} ${o[1]} L ${x1[0]} ${o[1]}`} t={t} role="muted" width={2} />);
      svg.push(<Line key="gay" d={`M ${o[0]} ${y0[1]} L ${o[0]} ${y1[1]}`} t={t} role="muted" width={2} />);
      break;
    }
    case 'dot': {
      const [x, y] = P(item.pts[0]);
      const r = item.r ?? 7;
      const dir = item.pos ? DIRS[item.pos] ?? outward(x, y) : outward(x, y);
      const label = item.label;
      const lp = label ? placeLabel(x, y, label, LABEL, dir, r + 7) : undefined;
      if (slide) {
        if (r > 0)
          svg.push(
            <Slide key={key} t={t} delay={delay} dx={slide[0]} dy={slide[1]}>
              <circle cx={x} cy={y} r={r} className="vb-dot" data-role={role} />
            </Slide>,
          );
        if (label && lp)
          labels.push(
            <Text key={`l${key}`} x={lp[0]} y={lp[1]} t={t} delay={delay} role={role} size={LABEL} anim="move" move={{ dx: slide[0], dy: slide[1] }}>
              <Tex tex={label} />
            </Text>,
          );
      } else {
        if (r > 0) svg.push(<Dot key={key} x={x} y={y} r={r} t={t} delay={delay} role={role} />);
        if (label && lp)
          labels.push(
            <Text key={`l${key}`} x={lp[0]} y={lp[1]} t={t} delay={delay + 0.1} role={role} size={LABEL}>
              <Tex tex={label} />
            </Text>,
          );
      }
      break;
    }
    case 'arrow':
    case 'seg': {
      const a = P(item.pts[0]);
      const b = P(item.pts[1]);
      const d = `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} L ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
      const head = item.kind === 'arrow' ? arrowHead(a[0], a[1], b[0], b[1], 14) : undefined;
      const width = item.kind === 'arrow' ? 3.2 : 2.6;
      if (slide) {
        svg.push(
          <Slide key={key} t={t} delay={delay} dx={slide[0]} dy={slide[1]}>
            <Stroke d={d} role={role} dashed={item.dashed} width={width} />
            {head && <Stroke d={head} role={role} width={width} />}
          </Slide>,
        );
      } else {
        svg.push(<Line key={key} d={d} t={t} delay={delay} role={role} dashed={item.dashed} width={width} />);
        if (head) svg.push(<Line key={`h${key}`} d={head} t={t} delay={delay + 0.4} role={role} draw={false} width={width} />);
      }
      if (item.label) {
        const at = item.at ?? 0.5;
        const m: XY = [a[0] + (b[0] - a[0]) * at, a[1] + (b[1] - a[1]) * at];
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const side = item.pos === 'r' ? -1 : 1;
        const n: XY = [((b[1] - a[1]) / L) * side, (-(b[0] - a[0]) / L) * side];
        const [w, h] = labelSize(item.label, LABEL);
        const off = 8 + Math.abs(n[0]) * (w / 2) + Math.abs(n[1]) * (h / 2);
        labels.push(
          <Text
            key={`l${key}`}
            x={m[0] + n[0] * off}
            y={m[1] + n[1] * off}
            t={t}
            delay={slide ? delay : delay + 0.3}
            role={role}
            size={LABEL}
            anim={slide ? 'move' : 'in'}
            move={slide ? { dx: slide[0], dy: slide[1] } : undefined}
          >
            <Tex tex={item.label} />
          </Text>,
        );
      }
      break;
    }
    case 'path': {
      const pts = item.pts.map(P);
      svg.push(<Line key={key} d={pathOf(pts, item.closed)} t={t} delay={delay} role={role} dashed={item.dashed} width={2.4} />);
      break;
    }
    case 'plane': {
      const pts = item.pts.map(P);
      svg.push(<Area key={`a${key}`} d={pathOf(pts, true)} t={t} delay={delay} role={role} opacity={0.16} />);
      svg.push(<Line key={key} d={pathOf(pts, true)} t={t} delay={delay} role={role} width={2} />);
      if (item.label) {
        const c: XY = [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
        const dir = item.pos ? DIRS[item.pos] ?? [0, 0] : [0, 0];
        labels.push(
          <Text key={`l${key}`} x={c[0] + dir[0] * 60} y={c[1] + dir[1] * 40} t={t} delay={delay + 0.3} role={role} size={LABEL}>
            <Tex tex={item.label} />
          </Text>,
        );
      }
      break;
    }
    case 'ticks': {
      const a = P(item.pts[0]);
      const b = P(item.pts[1]);
      const n = item.n ?? 2;
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = (-(b[1] - a[1]) / L) * 10;
      const ny = ((b[0] - a[0]) / L) * 10;
      for (let k = 0; k <= n; k += 1) {
        const x = a[0] + ((b[0] - a[0]) * k) / n;
        const y = a[1] + ((b[1] - a[1]) * k) / n;
        svg.push(<Line key={`${key}.${k}`} d={`M ${x - nx} ${y - ny} L ${x + nx} ${y + ny}`} t={t} delay={delay + k * 0.15} role={role} draw={false} width={3} />);
      }
      break;
    }
    case 'right': {
      const [v, a, b] = item.pts;
      const s = 15 / proj.scale;
      const pts = rightMark(v, a, b, s).map(P);
      svg.push(<Line key={key} d={pathOf(pts)} t={t} delay={delay} role={role} width={2.2} />);
      break;
    }
    case 'angle': {
      const [v, a, b] = item.pts;
      const r = (item.r ?? 40) / proj.scale;
      const pts = arcPoints(v, a, b, r).map(P);
      svg.push(<Line key={key} d={pathOf(pts)} t={t} delay={delay} role={role} width={2.6} />);
      if (item.label) {
        const vs = P(v);
        const mid = pts[Math.floor(pts.length / 2)];
        const L = Math.hypot(mid[0] - vs[0], mid[1] - vs[1]) || 1;
        const dir: XY = [(mid[0] - vs[0]) / L, (mid[1] - vs[1]) / L];
        // a narrow angle pushes its label out until it fits between the two sides
        const pa = P(a);
        const pb = P(b);
        const sa = Math.atan2(pa[1] - vs[1], pa[0] - vs[0]);
        const sb = Math.atan2(pb[1] - vs[1], pb[0] - vs[0]);
        let open = Math.abs(sa - sb);
        if (open > Math.PI) open = 2 * Math.PI - open;
        const [w] = labelSize(item.label, LABEL);
        const need = open > 0.05 ? w / 2 / Math.sin(Math.min(Math.PI / 2, open / 2)) - L : 0;
        const lp = item.pos && DIRS[item.pos] ? placeLabel(mid[0], mid[1], item.label, LABEL, DIRS[item.pos], 6) : placeLabel(mid[0], mid[1], item.label, LABEL, dir, Math.max(6, Math.min(90, need)));
        labels.push(
          <Text key={`l${key}`} x={lp[0]} y={lp[1]} t={t} delay={delay + 0.3} role={role} size={LABEL}>
            <Tex tex={item.label} />
          </Text>,
        );
      }
      break;
    }
    case 'note': {
      const [x, y] = P(item.pts[0]);
      const dir = item.pos ? DIRS[item.pos] ?? [0, 0] : [0, 0];
      const [w, h] = labelSize(item.label ?? '', LABEL);
      labels.push(
        <Text key={key} x={x + dir[0] * (w / 2 + 8)} y={y + dir[1] * (h / 2 + 8)} t={t} delay={delay} role={role} size={LABEL} anim="pop">
          <RichText text={item.label ?? ''} />
        </Text>,
      );
      break;
    }
    case 'caption': {
      const y = item.pos === 'bottom' ? H - 22 : 22;
      labels.push(
        <Text key={key} x={W / 2} y={y} t={t} delay={delay} role={role} size={26} anim="pop">
          <RichText text={item.label ?? ''} />
        </Text>,
      );
      break;
    }
  }
}

/** The faint squares behind a plane picture. */
function GridLines({ d, t }: { d: string; t: number }) {
  const style = useEntrance(t, 0);
  return <path d={d} className="vb-ch9-grid vb-a-fade" style={style} />;
}

function VecScene({ item, view }: { item: SceneItem; view: 'plane' | 'space' }) {
  const s = vecState(view, item.props, item.steps);
  const proj = projector(view, item.props);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  for (const it of s.items) drawItem(it, proj, item.props, view, svg, labels);
  return <Frame svg={svg} labels={labels} />;
}

const renderers: Record<string, SceneRenderer> = {
  vecPlane: ({ item }) => <VecScene item={item} view="plane" />,
  vecSpace: ({ item }) => <VecScene item={item} view="space" />,
};
export default renderers;
