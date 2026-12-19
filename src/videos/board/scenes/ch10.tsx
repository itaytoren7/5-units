/**
 * Chapter 10 scenes (powers, logarithms, growth and decay): a graph of exponential and log
 * functions, tiles and a ladder of powers, a cube and a square for fractional exponents, a
 * logarithmic ruler, a domain line that keeps or rejects solutions, and bars that grow by a factor.
 * State and steps are in src/videos/scenes/ch10.ts; each renderer is a pure picture of that state.
 */
import type { ReactNode } from 'react';
import type { Role } from '../../storyboard.ts';
import { RichText, Tex, useEntrance } from '../kit.tsx';
import type { SceneItem } from '../model.ts';
import { arc, arrowHead, Area, Bar, Box, Dot, fnPath, Frame, H, Line, Text, W, window2d, type SceneRenderer } from '../sceneKit.tsx';
import {
  compoundBarsState,
  EXP_FNS,
  expPlotState,
  gainTex,
  LADDER_GAP,
  lnDomainState,
  logRulerState,
  powerTilesState,
  powerValueTex,
  rootShapeState,
  rulerPos,
  slopeAt,
  TILE_GAP,
  type PlotLabel,
} from '../../scenes/ch10.ts';
import './ch10.css';

const num = (v: unknown, fallback: number) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const pair = (v: unknown, fallback: [number, number]): [number, number] => (Array.isArray(v) && v.length === 2 && v.every((x) => typeof x === 'number') ? [v[0], v[1]] : fallback);
const ticksOf = (v: unknown): { v: number; tex: string }[] =>
  (Array.isArray(v) ? v : []).flatMap((x) => (typeof x === 'number' ? [{ v: x, tex: String(x) }] : Array.isArray(x) && typeof x[0] === 'number' ? [{ v: x[0], tex: String(x[1] ?? x[0]) }] : []));

/** A label that is TeX or Hebrew text with `$math$`. */
function LabelBody({ l }: { l: PlotLabel }) {
  if (l.text) return <RichText text={l.text} />;
  return <Tex tex={l.tex ?? ''} />;
}

/** An open circle (an endpoint that is not included). */
function Ring({ x, y, t, delay = 0, role = 'accent' }: { x: number; y: number; t: number; delay?: number; role?: Role }) {
  const style = useEntrance(t, delay);
  return <circle cx={x} cy={y} r={8} className="vb-ch10-ring vb-a-pop" data-role={role} style={style} />;
}

/** A curve that draws itself more slowly than a plain line. */
function SlowLine(props: Parameters<typeof Line>[0]) {
  return (
    <g className="vb-ch10-slow">
      <Line {...props} />
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// expPlot
// ---------------------------------------------------------------------------------------------

function ExpPlot({ item }: { item: SceneItem }) {
  const p = item.props;
  const s = expPlotState(p, item.steps);
  const xr = pair(p.x, [-3, 3]);
  const yr = pair(p.y, [-1, 8]);
  const left = num(p.left, 64);
  const box = { left, top: 30, width: W - left - 34, height: H - 30 - 58 };
  const { sx, sy } = window2d(xr, yr, box);
  const ax = yr[0] <= 0 && yr[1] >= 0 ? sy(0) : sy(yr[0]);
  const ay = xr[0] <= 0 && xr[1] >= 0 ? sx(0) : sx(xr[0]);
  const yo = num(p.yo, 22);
  const clip = `vb-ch10-clip-${item.key.replace(/[^a-zA-Z0-9]/g, '_')}`;
  const right = box.left + box.width;
  const bottom = box.top + box.height;
  const svg: ReactNode[] = [
    <defs key="defs">
      <clipPath id={clip}>
        <rect x={box.left - 4} y={box.top - 6} width={box.width + 8} height={box.height + 12} />
      </clipPath>
    </defs>,
  ];
  const clipped: ReactNode[] = [];
  const labels: ReactNode[] = [];

  // regions first, under everything
  for (const r of s.forbids) {
    const x1 = sx(Math.max(r.from, xr[0]));
    const x2 = sx(Math.min(r.to, xr[1]));
    clipped.push(<Area key={`fb${r.t}`} d={`M ${x1} ${box.top} H ${x2} V ${bottom} H ${x1} Z`} t={r.t} role={r.role} opacity={0.16} />);
    if (r.label)
      labels.push(
        <Text key={`fbl${r.t}`} x={(x1 + x2) / 2} y={box.top + 22} t={r.t} delay={0.2} role={r.role} size={22}>
          <RichText text={r.label} />
        </Text>,
      );
  }
  for (const r of s.fills) {
    const f = EXP_FNS[r.fn ?? '']?.f;
    if (!f) continue;
    const from = Math.max(r.from, xr[0]);
    const to = Math.min(r.to, xr[1]);
    const d = fnPath(f, from, to, sx, sy, 120);
    if (!d) continue;
    clipped.push(<Area key={`fl${r.t}:${r.from}`} d={`M ${sx(from)} ${ax} ${d.replace(/^M/, 'L')} L ${sx(to)} ${ax} Z`} t={r.t} role={r.role} opacity={0.3} />);
  }

  // axes
  svg.push(
    <Line key="xa" d={`M ${box.left - 6} ${ax} H ${right + 14}`} t={item.t} role="muted" width={2.2} />,
    <Line key="xah" d={arrowHead(right, ax, right + 14, ax, 9)} t={item.t} delay={0.4} draw={false} role="muted" width={2.2} />,
    <Line key="ya" d={`M ${ay} ${bottom + 6} V ${box.top - 12}`} t={item.t} role="muted" width={2.2} />,
    <Line key="yah" d={arrowHead(ay, box.top, ay, box.top - 12, 9)} t={item.t} delay={0.4} draw={false} role="muted" width={2.2} />,
  );
  labels.push(
    <Text key="xn" x={right + 6} y={ax + 24} t={item.t} delay={0.3} role="muted" size={22} anim="fade">
      <Tex tex={String(p.xn ?? 'x')} />
    </Text>,
    <Text key="yn" x={ay + 22} y={box.top - 10} t={item.t} delay={0.3} role="muted" size={22} anim="fade">
      <Tex tex={String(p.yn ?? 'y')} />
    </Text>,
  );
  ticksOf(p.xt).forEach((k, i) => {
    svg.push(<Line key={`xt${i}`} d={`M ${sx(k.v)} ${ax - 6} V ${ax + 6}`} t={item.t} delay={0.2} draw={false} role="muted" width={2} />);
    labels.push(
      <Text key={`xtl${i}`} x={sx(k.v)} y={ax + 24} t={item.t} delay={0.25} role="muted" size={20} anim="fade">
        <Tex tex={k.tex} />
      </Text>,
    );
  });
  ticksOf(p.yt).forEach((k, i) => {
    svg.push(<Line key={`yt${i}`} d={`M ${ay - 6} ${sy(k.v)} H ${ay + 6}`} t={item.t} delay={0.2} draw={false} role="muted" width={2} />);
    labels.push(
      <Text key={`ytl${i}`} x={ay - yo} y={sy(k.v)} t={item.t} delay={0.25} role="muted" size={20} anim="fade">
        <Tex tex={k.tex} />
      </Text>,
    );
  });

  if (s.mirror !== undefined) {
    const lo = Math.max(xr[0], yr[0]);
    const hi = Math.min(xr[1], yr[1]);
    clipped.push(<Line key="mirror" d={`M ${sx(lo)} ${sy(lo)} L ${sx(hi)} ${sy(hi)}`} t={s.mirror} role="muted" dashed width={2} />);
    labels.push(
      <Text key="mirror-l" x={sx(hi) - 34} y={sy(hi) + 14} t={s.mirror} delay={0.3} role="muted" size={20}>
        <Tex tex="y = x" />
      </Text>,
    );
  }

  for (const r of s.bands) {
    const x1 = sx(Math.max(r.from, xr[0]));
    const x2 = sx(Math.min(r.to, xr[1]));
    svg.push(<Line key={`bd${r.t}:${r.from}`} d={`M ${x1} ${ax} H ${x2}`} t={r.t} role={r.role} width={9} hi />);
  }

  for (const h of s.hlines) {
    clipped.push(<Line key={`hl${h.t}:${h.v}`} d={`M ${ay} ${sy(h.v)} H ${right}`} t={h.t} role={h.role} dashed={h.dashed} width={2.2} />);
    if (h.tex || h.text)
      labels.push(
        <Text key={`hll${h.t}:${h.v}`} x={right - 40 + h.dx} y={sy(h.v) - 20 + h.dy} t={h.t} delay={0.3} role={h.role} size={22}>
          <LabelBody l={h} />
        </Text>,
      );
  }
  for (const v of s.vlines) {
    clipped.push(<Line key={`vl${v.t}:${v.v}`} d={`M ${sx(v.v)} ${bottom} V ${box.top}`} t={v.t} role={v.role} dashed={v.dashed} width={2.2} />);
    if (v.tex || v.text)
      labels.push(
        <Text key={`vll${v.t}:${v.v}`} x={sx(v.v) + 40 + v.dx} y={box.top + 16 + v.dy} t={v.t} delay={0.3} role={v.role} size={22}>
          <LabelBody l={v} />
        </Text>,
      );
  }

  for (const c of s.curves) {
    const f = EXP_FNS[c.fn]?.f;
    if (!f) continue;
    const from = Math.max(c.from ?? xr[0], xr[0]);
    const to = Math.min(c.to ?? xr[1], xr[1]);
    clipped.push(<SlowLine key={`c${c.t}:${c.fn}`} d={fnPath(f, from, to, sx, sy, 240)} t={c.t} role={c.role} width={3.2} />);
    if (c.tex || c.text) {
      const at = c.at ?? to - 0.1 * (to - from);
      labels.push(
        <Text key={`cl${c.t}:${c.fn}`} x={sx(at) + c.dx} y={sy(f(at)) + c.dy} t={c.t} delay={0.9} role={c.role} size={24}>
          <LabelBody l={c} />
        </Text>,
      );
    }
  }

  for (const g of s.tangents) {
    const f = EXP_FNS[g.fn]?.f;
    if (!f) continue;
    const y0 = f(g.x);
    const m = slopeAt(g.fn, g.x);
    const span = (xr[1] - xr[0]) * 0.28;
    clipped.push(<Line key={`tg${g.t}`} d={`M ${sx(g.x - span)} ${sy(y0 - m * span)} L ${sx(g.x + span)} ${sy(y0 + m * span)}`} t={g.t} role={g.role} width={2.6} />);
    svg.push(<Dot key={`tgd${g.t}`} x={sx(g.x)} y={sy(y0)} r={8} t={g.t} role={g.role} />);
    if (g.tri) {
      svg.push(
        <Line key={`tr1${g.t}`} d={`M ${sx(g.x)} ${sy(y0)} H ${sx(g.x + 1)}`} t={g.t} delay={0.6} role="text" width={2.2} />,
        <Line key={`tr2${g.t}`} d={`M ${sx(g.x + 1)} ${sy(y0)} V ${sy(y0 + m)}`} t={g.t} delay={1} role={g.role} width={3.4} hi />,
      );
      labels.push(
        <Text key={`trl1${g.t}`} x={sx(g.x + 0.5)} y={sy(y0) + 20} t={g.t} delay={0.8} role="text" size={22}>
          1
        </Text>,
        <Text key={`trl2${g.t}`} x={sx(g.x + 1) - 18} y={sy(y0 + m / 2) + 8} t={g.t} delay={1.2} role={g.role} size={26}>
          <Tex tex={g.rise ?? String(Math.round(m * 100) / 100)} />
        </Text>,
      );
    }
  }

  for (const sg of s.segments) {
    svg.push(<Line key={`sg${sg.t}:${sg.x1}:${sg.y1}`} d={`M ${sx(sg.x1)} ${sy(sg.y1)} L ${sx(sg.x2)} ${sy(sg.y2)}`} t={sg.t} delay={sg.delay} role={sg.role} dashed={sg.dashed} width={sg.dashed ? 2.4 : 3.4} hi={!sg.dashed} />);
    if (sg.tex || sg.text)
      labels.push(
        <Text key={`sgl${sg.t}:${sg.x1}:${sg.y1}`} x={sx(sg.lx) + sg.dx} y={sy(sg.ly) + sg.dy} t={sg.t} delay={sg.delay + 0.3} role={sg.role} size={24} anim="pop">
          <LabelBody l={sg} />
        </Text>,
      );
  }

  for (const pr of s.periods) {
    const X = sx(pr.x);
    const Y = sy(pr.y);
    svg.push(
      <Line key={`pv${pr.T}:${pr.k}`} d={`M ${X} ${ax} V ${Y}`} t={pr.t} delay={pr.delay} role="accent" dashed width={2.2} />,
      <Line key={`ph${pr.T}:${pr.k}`} d={`M ${ay} ${Y} H ${X}`} t={pr.t} delay={pr.delay + 0.25} role="accent" dashed width={2.2} />,
      <Dot key={`pd${pr.T}:${pr.k}`} x={X} y={Y} r={7} t={pr.t} delay={pr.delay + 0.2} role="accent" />,
    );
    if (pr.ylabel)
      labels.push(
        <Text key={`pyl${pr.T}:${pr.k}`} x={ay - yo} y={Y} t={pr.t} delay={pr.delay + 0.35} role="accent" size={22} anim="pop">
          <Tex tex={pr.ylabel} />
        </Text>,
      );
    if (pr.xlabel)
      labels.push(
        <Text key={`pxl${pr.T}:${pr.k}`} x={X} y={ax + 26} t={pr.t} delay={pr.delay + 0.1} role="accent" size={22} anim="pop">
          <Tex tex={pr.xlabel} />
        </Text>,
      );
  }

  for (const pt of s.points) {
    svg.push(<Dot key={`pt${pt.t}:${pt.x}:${pt.y}`} x={sx(pt.x)} y={sy(pt.y)} r={8} t={pt.t} delay={pt.delay} role={pt.role} />);
    if (pt.tex || pt.text)
      labels.push(
        <Text key={`ptl${pt.t}:${pt.x}:${pt.y}`} x={sx(pt.x) + pt.dx} y={sy(pt.y) + pt.dy} t={pt.t} delay={pt.delay + 0.15} role={pt.role} size={24} anim="pop">
          <LabelBody l={pt} />
        </Text>,
      );
  }

  svg.push(
    <g key="clipped" clipPath={`url(#${clip})`}>
      {clipped}
    </g>,
  );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// powerTiles
// ---------------------------------------------------------------------------------------------

function PowerTiles({ item }: { item: SceneItem }) {
  const s = powerTilesState(item.props, item.steps);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const b = s.base;

  if (s.product) {
    const { a, b: c, t } = s.product;
    const pitch = 56;
    const gap = 30;
    const total = (a + c) * pitch + gap;
    const x0 = W / 2 - total / 2 + pitch / 2;
    const tx = (k: number) => x0 + k * pitch + (k >= a ? gap : 0);
    const Y = 120;
    for (let k = 0; k < a + c; k += 1) {
      const role: Role = k < a ? 'data' : 'accent';
      svg.push(<Box key={`tile${k}`} x={tx(k)} y={Y} w={48} h={48} t={t} delay={k * TILE_GAP} role={role} />);
      labels.push(
        <Text key={`tl${k}`} x={tx(k)} y={Y} t={t} delay={k * TILE_GAP + 0.05} role={role} size={28} anim="pop">
          {b}
        </Text>,
      );
    }
    labels.push(
      <Text key="dot" x={tx(a) - pitch / 2 - gap / 2} y={Y} t={t} delay={a * TILE_GAP} role="text" size={28}>
        <Tex tex="\cdot" />
      </Text>,
    );
    const under = (k1: number, k2: number, tex: string, role: Role, delay: number, key: string) => {
      const x1 = tx(k1) - 22;
      const x2 = tx(k2) + 22;
      svg.push(<Line key={key} d={`M ${x1} ${Y + 34} V ${Y + 42} H ${x2} V ${Y + 34}`} t={t} delay={delay} role={role} width={2.2} />);
      labels.push(
        <Text key={`${key}l`} x={(x1 + x2) / 2} y={Y + 66} t={t} delay={delay + 0.15} role={role} size={26}>
          <Tex tex={tex} />
        </Text>,
      );
    };
    under(0, a - 1, `${b}^{${a}}`, 'data', a * TILE_GAP, 'ua');
    under(a, a + c - 1, `${b}^{${c}}`, 'accent', (a + c) * TILE_GAP, 'ub');
    const all = (a + c) * TILE_GAP + 0.9;
    svg.push(<Line key="over" d={`M ${tx(0) - 22} ${Y - 34} V ${Y - 42} H ${tx(a + c - 1) + 22} V ${Y - 34}`} t={t} delay={all} role="result" width={2.6} />);
    labels.push(
      <Text key="overl" x={W / 2} y={Y - 70} t={t} delay={all + 0.15} role="result" size={30} anim="pop">
        <Tex tex={`${b}^{${a}+${c}} = ${b}^{${a + c}}`} />
      </Text>,
    );
  }

  if (s.ladder) {
    const { from, to, t } = s.ladder;
    const ns: number[] = [];
    for (let n = from; from >= to ? n >= to : n <= to; n += from >= to ? -1 : 1) ns.push(n);
    const pitch = Math.min(76, 520 / ns.length);
    const cx = (i: number) => W / 2 + (i - (ns.length - 1) / 2) * pitch;
    const Y = 312;
    ns.forEach((n, i) => {
      const mark = [...s.marks].reverse().find((m) => m.n === n);
      const d = i * LADDER_GAP;
      svg.push(<Box key={`c${n}`} x={cx(i)} y={Y} w={pitch - 10} h={54} t={t} delay={d} role={n === 0 ? 'accent' : 'muted'} />);
      if (mark) svg.push(<Box key={`m${n}:${mark.t}`} x={cx(i)} y={Y} w={pitch - 2} h={64} t={mark.t} role={mark.role} />);
      labels.push(
        <Text key={`e${n}`} x={cx(i)} y={Y - 52} t={t} delay={d} role={mark ? mark.role : 'data'} size={24}>
          <Tex tex={`${b}^{${n}}`} />
        </Text>,
        <Text key={`v${n}`} x={cx(i)} y={Y} t={t} delay={d + 0.1} role={mark ? mark.role : 'text'} size={n < 0 ? 24 : 28} anim="pop">
          <Tex tex={powerValueTex(b, n)} />
        </Text>,
      );
      if (i > 0) {
        const geo = arc(cx(i - 1), cx(i), Y + 34, -12);
        svg.push(<Line key={`a${n}`} d={geo.path} t={t} delay={d - 0.15} role="muted" width={2} />, <Line key={`ah${n}`} d={geo.head} t={t} delay={d + 0.2} role="muted" draw={false} width={2} />);
        labels.push(
          <Text key={`al${n}`} x={geo.mid} y={geo.top + 24} t={t} delay={d} role="muted" size={20}>
            <Tex tex={`\\div ${b}`} />
          </Text>,
        );
      }
    });
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// rootShape
// ---------------------------------------------------------------------------------------------

function RootShape({ item }: { item: SceneItem }) {
  const s = rootShapeState(item.steps);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const U = 50;
  const CX = 146;
  const CY = 214;
  const P = (x: number, y: number, z: number) => [CX + (x - y) * U * 0.866, CY + (x + y - 2) * U * 0.5 - (z - 1) * U] as const;
  const poly = (pts: (readonly [number, number])[]) => `M ${pts.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' L ')} Z`;
  const seg = (a: readonly [number, number], b: readonly [number, number]) => `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} L ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;

  if (s.cube !== undefined) {
    const t = s.cube;
    const faces = [
      [P(0, 0, 2), P(2, 0, 2), P(2, 2, 2), P(0, 2, 2)],
      [P(2, 0, 0), P(2, 2, 0), P(2, 2, 2), P(2, 0, 2)],
      [P(0, 2, 0), P(2, 2, 0), P(2, 2, 2), P(0, 2, 2)],
    ];
    faces.forEach((f, i) => {
      svg.push(<Area key={`f${i}`} d={poly(f)} t={t} delay={i * 0.15} role="data" opacity={0.1 + i * 0.04} />);
      svg.push(<Line key={`fo${i}`} d={poly(f)} t={t} delay={i * 0.15} role="data" width={2.4} />);
    });
    const grid = [
      seg(P(1, 0, 2), P(1, 2, 2)),
      seg(P(0, 1, 2), P(2, 1, 2)),
      seg(P(2, 1, 0), P(2, 1, 2)),
      seg(P(2, 0, 1), P(2, 2, 1)),
      seg(P(1, 2, 0), P(1, 2, 2)),
      seg(P(0, 2, 1), P(2, 2, 1)),
    ];
    grid.forEach((d, i) => svg.push(<Line key={`g${i}`} d={d} t={t} delay={0.5 + i * 0.06} role="data" width={1.4} />));
    labels.push(
      <Text key="ct" x={CX} y={48} t={t} role="data" size={32} anim="pop">
        <Tex tex="8^{\frac23}" />
      </Text>,
    );
  }
  if (s.face !== undefined) svg.push(<Area key="face" d={poly([P(2, 0, 0), P(2, 2, 0), P(2, 2, 2), P(2, 0, 2)])} t={s.face} role="result" opacity={0.42} />);
  if (s.edge !== undefined) {
    const a = P(2, 0, 0);
    const b = P(2, 2, 0);
    svg.push(<Line key="edge" d={seg(a, b)} t={s.edge} role="accent" width={6} hi />);
    labels.push(
      <Text key="el" x={(a[0] + b[0]) / 2 + 22} y={(a[1] + b[1]) / 2 + 24} t={s.edge} delay={0.3} role="accent" size={26} anim="pop">
        2
      </Text>,
      <Text key="elt" x={CX} y={366} t={s.edge} delay={0.2} role="accent" size={26}>
        <Tex tex="\sqrt[3]{8} = 2" />
      </Text>,
    );
  }
  if (s.face !== undefined)
    labels.push(
      <Text key="fl" x={CX} y={410} t={s.face} delay={0.2} role="result" size={26}>
        <Tex tex="2^2 = 4" />
      </Text>,
    );

  // the square of 16
  const GX = 420;
  const side = 136;
  const gl = GX - side / 2;
  const gt = CY - side / 2;
  if (s.grid !== undefined) {
    const t = s.grid;
    svg.push(<Area key="sq" d={`M ${gl} ${gt} h ${side} v ${side} h ${-side} Z`} t={t} role="data" opacity={0.1} />);
    svg.push(<Line key="sqo" d={`M ${gl} ${gt} h ${side} v ${side} h ${-side} Z`} t={t} role="data" width={2.4} />);
    for (let k = 1; k < 4; k += 1) {
      svg.push(<Line key={`gv${k}`} d={`M ${gl + (k * side) / 4} ${gt} v ${side}`} t={t} delay={0.3 + k * 0.08} role="data" width={1.4} />);
      svg.push(<Line key={`gh${k}`} d={`M ${gl} ${gt + (k * side) / 4} h ${side}`} t={t} delay={0.3 + k * 0.08} role="data" width={1.4} />);
    }
    labels.push(
      <Text key="gt" x={GX} y={48} t={t} role="data" size={32} anim="pop">
        <Tex tex="16^{-\frac12}" />
      </Text>,
    );
  }
  if (s.side !== undefined) {
    svg.push(<Line key="side" d={`M ${gl} ${gt + side} h ${side}`} t={s.side} role="accent" width={6} hi />);
    labels.push(
      <Text key="sl" x={GX} y={gt + side + 26} t={s.side} delay={0.3} role="accent" size={26} anim="pop">
        4
      </Text>,
      <Text key="slt" x={GX} y={366} t={s.side} delay={0.2} role="accent" size={26}>
        <Tex tex="\sqrt{16} = 4" />
      </Text>,
    );
  }
  if (s.flip !== undefined)
    labels.push(
      <Text key="flip" x={GX} y={410} t={s.flip} delay={0.1} role="result" size={28} anim="pop">
        <Tex tex="\tfrac{1}{4}" />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// logRuler
// ---------------------------------------------------------------------------------------------

function LogRuler({ item }: { item: SceneItem }) {
  const s = logRulerState(item.props, item.steps, item.t);
  const X0 = 46;
  const X1 = 506;
  const Y = 214;
  const x = (v: number) => X0 + (X1 - X0) * rulerPos(s.base, s.n, v);
  const t = s.since;
  const k = `${s.base}:${s.n}:${t}`;
  const svg: ReactNode[] = [
    <Line key={`ax${k}`} d={`M ${X0 - 16} ${Y} H ${X1 + 30}`} t={t} role="muted" width={2.5} />,
    <Line key={`axh${k}`} d={arrowHead(X1, Y, X1 + 30, Y, 10)} t={t} delay={0.4} role="muted" draw={false} width={2.5} />,
  ];
  const labels: ReactNode[] = [];
  for (let e = 0; e <= s.n; e += 1) {
    const v = s.base ** e;
    svg.push(<Line key={`tk${k}:${e}`} d={`M ${x(v)} ${Y - 10} V ${Y + 10}`} t={t} delay={0.15 + e * 0.08} role="text" draw={false} width={2.4} />);
    labels.push(
      <Text key={`tl${k}:${e}`} x={x(v)} y={Y + 30} t={t} delay={0.2 + e * 0.08} role="text" size={24} anim="fade">
        {v}
      </Text>,
    );
    // between powers of 10, the unlabelled ticks of a log scale: 2·10ᵉ, 3·10ᵉ, …
    if (s.base === 10 && e < s.n)
      for (let m = 2; m <= 9; m += 1) svg.push(<Line key={`mk${k}:${e}:${m}`} d={`M ${x(m * v)} ${Y - 5} V ${Y + 5}`} t={t} delay={0.3 + e * 0.08} role="muted" draw={false} width={1.4} />);
  }

  s.hops.forEach((h) => {
    const x1 = x(s.base ** (h.k - 1));
    const x2 = x(s.base ** h.k);
    const geo = arc(x1, x2, Y - 12, Math.min(62, 20 + 0.3 * (x2 - x1)));
    svg.push(<Line key={`h${h.t}:${h.k}`} d={geo.path} t={h.t} delay={h.delay} role="accent" width={2.6} />, <Line key={`hh${h.t}:${h.k}`} d={geo.head} t={h.t} delay={h.delay + 0.4} role="accent" draw={false} width={2.6} />);
    svg.push(<Dot key={`hd${h.t}:${h.k}`} x={x2} y={Y} r={8} t={h.t} delay={h.delay + 0.45} role="accent" />);
    labels.push(
      <Text key={`hl${h.t}:${h.k}`} x={geo.mid} y={geo.top - 18} t={h.t} delay={h.delay + 0.25} role="accent" size={24}>
        <Tex tex={h.label} />
      </Text>,
    );
  });
  if (s.hops.length) svg.push(<Dot key={`h0${s.hops[0].t}`} x={x(1)} y={Y} r={7} t={s.hops[0].t} role="muted" />);

  for (const v of s.values) {
    svg.push(<Line key={`vs${v.t}:${v.v}`} d={`M ${x(v.v)} ${Y + 6} V ${Y + 52}`} t={v.t} role={v.role} dashed width={2} />);
    svg.push(<Dot key={`vd${v.t}:${v.v}`} x={x(v.v)} y={Y} r={9} t={v.t} role={v.role} drop />);
    labels.push(
      <Text key={`vl${v.t}:${v.v}`} x={x(v.v)} y={Y + 70} t={v.t} delay={0.2} role={v.role} size={26} anim="pop">
        <Tex tex={v.label} />
      </Text>,
    );
  }

  for (const m of s.measures) {
    const y = 318 + m.row * 62;
    const x1 = x(m.from);
    const x2 = x(m.to);
    svg.push(<Line key={`m${m.t}:${m.from}:${m.to}`} d={`M ${x1} ${y - 10} V ${y} H ${x2} V ${y - 10}`} t={m.t} delay={m.delay} role={m.role} width={3} />);
    labels.push(
      <Text key={`ml${m.t}:${m.from}:${m.to}`} x={(x1 + x2) / 2} y={y + 24} t={m.t} delay={m.delay + 0.3} role={m.role} size={24}>
        <Tex tex={m.label} />
      </Text>,
    );
  }

  if (s.result)
    labels.push(
      <Text key={`res${s.result.t}`} x={W / 2} y={44} t={s.result.t} role={s.result.role} size={34} anim="pop">
        <Tex tex={s.result.tex} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// lnDomain
// ---------------------------------------------------------------------------------------------

function LnDomain({ item }: { item: SceneItem }) {
  const p = item.props;
  const s = lnDomainState(item.steps);
  const from = num(p.from, -3);
  const to = num(p.to, 5);
  const X0 = 40;
  const X1 = 510;
  const Y = 210;
  const x = (v: number) => X0 + ((v - from) / (to - from)) * (X1 - X0);
  const svg: ReactNode[] = [
    <Line key="ax" d={`M ${X0 - 14} ${Y} H ${X1 + 26}`} t={item.t} role="muted" width={2.5} />,
    <Line key="axh" d={arrowHead(X1, Y, X1 + 26, Y, 10)} t={item.t} delay={0.4} role="muted" draw={false} width={2.5} />,
  ];
  const labels: ReactNode[] = [];
  ticksOf(p.ticks).forEach((k, i) => {
    svg.push(<Line key={`t${i}`} d={`M ${x(k.v)} ${Y - 7} V ${Y + 7}`} t={item.t} delay={0.15 + i * 0.04} role="muted" draw={false} width={2} />);
    labels.push(
      <Text key={`tl${i}`} x={x(k.v)} y={Y + 30} t={item.t} delay={0.2 + i * 0.04} role="muted" size={22} anim="fade">
        <Tex tex={k.tex} />
      </Text>,
    );
  });

  if (s.domainT !== undefined) {
    const t = s.domainT;
    s.parts.forEach((part, i) => {
      const lo = part.lo === null ? from : Math.max(from, part.lo);
      const hi = part.hi === null ? to : Math.min(to, part.hi);
      svg.push(<Line key={`d${t}:${i}`} d={`M ${x(lo)} ${Y} H ${x(hi)}`} t={t} delay={i * 0.3} role="accent" width={10} hi />);
      if (part.lo !== null) svg.push(<Ring key={`dl${t}:${i}`} x={x(part.lo)} y={Y} t={t} delay={i * 0.3} />);
      if (part.hi !== null) svg.push(<Ring key={`dh${t}:${i}`} x={x(part.hi)} y={Y} t={t} delay={i * 0.3 + 0.4} />);
    });
    labels.push(
      <Text key={`dn${t}`} x={W / 2} y={60} t={t} delay={0.3} role="accent" size={24}>
        תחום ההגדרה
      </Text>,
    );
  }

  for (const c of s.candidates) {
    const judged = s.judged !== undefined && s.judged >= c.t;
    const role: Role = judged ? (c.ok ? 'accent' : 'error') : 'data';
    const cx = x(c.v);
    svg.push(<Dot key={`c${c.t}:${c.v}`} x={cx} y={Y} r={10} t={c.t} delay={c.delay} role={role} drop ring={judged && c.ok} />);
    labels.push(
      <Text key={`cl${c.t}:${c.v}`} x={cx} y={Y - 46} t={c.t} delay={c.delay + 0.2} role={role} size={28} anim="pop">
        <Tex tex={c.label} />
      </Text>,
    );
    if (judged && !c.ok) {
      svg.push(
        <Line key={`x1${c.v}`} d={`M ${cx - 16} ${Y - 16} L ${cx + 16} ${Y + 16}`} t={s.judged!} delay={0.1} role="error" width={4} />,
        <Line key={`x2${c.v}`} d={`M ${cx + 16} ${Y - 16} L ${cx - 16} ${Y + 16}`} t={s.judged!} delay={0.3} role="error" width={4} />,
      );
      labels.push(
        <Text key={`xl${c.v}`} x={cx} y={Y + 72} t={s.judged!} delay={0.4} role="error" size={24} anim="pop">
          נפסל
        </Text>,
      );
    }
    if (judged && c.ok)
      labels.push(
        <Text key={`ok${c.v}`} x={cx} y={Y + 72} t={s.judged!} delay={0.4} role="accent" size={24} anim="pop">
          בתחום
        </Text>,
      );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// compoundBars
// ---------------------------------------------------------------------------------------------

function CompoundBars({ item }: { item: SceneItem }) {
  const p = item.props;
  const s = compoundBarsState(item.steps);
  const YB = 336;
  const YT = 150;
  const base = num(p.base, 0);
  const max = num(p.max, Math.max(1, ...s.bars.map((b) => b.v)));
  const sy = (v: number) => YB - ((v - base) / (max - base)) * (YB - YT);
  const n = Math.max(1, s.bars.length);
  const pitch = Math.min(150, 490 / n);
  const w = pitch * 0.5;
  const bx = (k: number) => W / 2 + (k - (n - 1) / 2) * pitch;
  const small = n > 6;
  const svg: ReactNode[] = [<Line key="axis" d={`M 24 ${YB} H 536`} t={item.t} role="muted" width={2.5} />];
  const labels: ReactNode[] = [];

  s.bars.forEach((b, k) => {
    svg.push(<Bar key={`b${k}:${b.t}`} x={bx(k)} base={YB} h={YB - sy(b.v)} w={w} t={b.t} delay={b.delay} role={b.role} />);
    // once the changes are marked, a bar that went down has its loss drawn above it: the label goes over that
    const prev = s.bars[k - 1]?.v;
    const top = s.gains && prev !== undefined && b.v < prev ? sy(prev) : sy(b.v);
    if (b.label)
      labels.push(
        <Text key={`bl${k}:${b.labelT}`} x={bx(k)} y={top - 20} t={b.labelT} delay={b.labelT === b.t ? b.delay + 0.35 : 0} role={b.label === '?' ? 'muted' : b.role} size={small ? 20 : 24} anim="pop">
          <Tex tex={b.label} />
        </Text>,
      );
    if (b.tick)
      labels.push(
        <Text key={`bt${k}:${b.t}`} x={bx(k)} y={YB + 24} t={b.t} delay={b.delay} role="muted" size={20} anim="fade">
          <Tex tex={b.tick} />
        </Text>,
      );
  });

  for (const f of s.factors) {
    const a = s.bars[f.k - 1];
    const b = s.bars[f.k];
    if (!a || !b) continue;
    const y = Math.min(sy(a.v), sy(b.v)) - 56;
    const geo = arc(bx(f.k - 1), bx(f.k), y, 16);
    svg.push(<Line key={`f${f.k}:${f.t}`} d={geo.path} t={f.t} delay={f.delay} role="accent" width={2.4} />, <Line key={`fh${f.k}:${f.t}`} d={geo.head} t={f.t} delay={f.delay + 0.4} role="accent" draw={false} width={2.4} />);
    labels.push(
      <Text key={`fl${f.k}:${f.t}`} x={geo.mid} y={geo.top - 18} t={f.t} delay={f.delay + 0.25} role="accent" size={small ? 20 : 24}>
        <Tex tex={f.tex} />
      </Text>,
    );
  }

  if (s.gains) {
    const t = s.gains.t;
    s.bars.forEach((b, k) => {
      if (k === 0) return;
      const prev = s.bars[k - 1].v;
      const d = k * 0.5;
      const y0 = sy(prev);
      const y1 = sy(b.v);
      svg.push(<Line key={`gl${k}`} d={`M ${bx(k - 1) - w / 2} ${y0} H ${bx(k) + w / 2}`} t={t} delay={d} role="muted" dashed width={2} />);
      if (b.v >= prev) svg.push(<Bar key={`gb${k}`} x={bx(k)} base={y0} h={y0 - y1} w={w} t={t} delay={d + 0.2} role="accent" />);
      else svg.push(<Box key={`gx${k}`} x={bx(k)} y={(y0 + y1) / 2} w={w} h={y1 - y0} t={t} delay={d + 0.2} role="error" dashed />);
      labels.push(
        <Text key={`gt${k}`} x={bx(k) + w / 2 + 36} y={b.v >= prev ? y1 + 18 : (y0 + y1) / 2} t={t} delay={d + 0.3} role={b.v >= prev ? 'accent' : 'error'} size={22} anim="pop">
          <Tex tex={gainTex(prev, b.v)} />
        </Text>,
      );
    });
  }

  for (const sp of s.spans) {
    if (!s.bars[sp.from] || !s.bars[sp.to]) continue;
    const geo = arc(bx(sp.from), bx(sp.to), YB + 42, -22);
    svg.push(<Line key={`sp${sp.t}`} d={geo.path} t={sp.t} role={sp.role} width={2.8} hi />, <Line key={`sph${sp.t}`} d={geo.head} t={sp.t} delay={0.45} role={sp.role} draw={false} width={2.8} />);
    labels.push(
      <Text key={`spl${sp.t}`} x={geo.mid} y={geo.top + 24} t={sp.t} delay={0.3} role={sp.role} size={26} anim="pop">
        <Tex tex={sp.label} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

const renderers: Record<string, SceneRenderer> = {
  expPlot: ExpPlot,
  powerTiles: PowerTiles,
  rootShape: RootShape,
  logRuler: LogRuler,
  lnDomain: LnDomain,
  compoundBars: CompoundBars,
};
export default renderers;
