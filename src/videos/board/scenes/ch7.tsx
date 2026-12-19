/**
 * Chapter 7 scenes (word problems): movers on a road, a table filling in, runners on a circular
 * track, a boat with and against the current, an hour as a bar, percentage bars, compound growth,
 * a beaker of salt water, tanks filling at their rates. State and steps are in
 * src/videos/scenes/ch7.ts; each drawing here is a pure picture of that state.
 */
import { useContext, type CSSProperties, type ReactNode } from 'react';
import type { Role } from '../../storyboard.ts';
import { beakerState, compoundState, hourState, pctState, revenueState, riverState, roadState, tableState, tankState, trackState, type RoadMover } from '../../scenes/ch7.ts';
import { ClockContext, RichText, Tex, useAge, useEntrance } from '../kit.tsx';
import type { SceneItem } from '../model.ts';
import { Area, arrowHead, Box, Dot, fmtNum, Frame, Line, Text, W, type SceneRenderer } from '../sceneKit.tsx';
import './ch7.css';

/** Delay and duration of a motion that starts at video time `t + delay` and lasts `dur` seconds. */
function useMotion(t: number, delay: number, dur: number): CSSProperties {
  const age = useAge(t);
  const { rate } = useContext(ClockContext);
  return { animationDelay: `${((delay - age) / rate).toFixed(3)}s`, animationDuration: `${(Math.max(0.05, dur) / rate).toFixed(3)}s` };
}

/** A filled rectangle that rises from its bottom (a level) or widens from its left (a bar). */
function Fill({ x, y, w, h, t, delay = 0, dur = 0.6, role, opacity = 0.55, grow = 'rise', glow, dashed }: { x: number; y: number; w: number; h: number; t: number; delay?: number; dur?: number; role: Role; opacity?: number; grow?: 'rise' | 'widen'; glow?: boolean; dashed?: boolean }) {
  const style = useMotion(t, delay, dur);
  if (w <= 0 || h <= 0) return null;
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={Math.min(5, w / 4, h / 4)}
      className={`vb-ch7-fill vb-ch7-${grow}${glow ? ' vb-ch7-glow' : ''}`}
      data-role={role}
      style={{ ...style, fillOpacity: opacity, ...(dashed ? { stroke: 'currentColor', strokeWidth: 2, strokeDasharray: '6 5', fillOpacity: opacity } : {}) }}
    />
  );
}

/** A path traced over `dur` seconds (a trail, an arc run). */
function Trace({ d, t, delay = 0, dur, role, className = 'vb-ch7-trail', width }: { d: string; t: number; delay?: number; dur: number; role: Role; className?: string; width?: number }) {
  const style = useMotion(t, delay, dur);
  return <path d={d} pathLength={1} className={`${className} vb-ch7-trace`} data-role={role} style={{ ...style, strokeWidth: width }} />;
}

/** An arrow from (x1, y1) to (x2, y2), drawn, its head after it. */
function Arrow({ x1, y1, x2, y2, t, delay = 0, role, width = 4 }: { x1: number; y1: number; x2: number; y2: number; t: number; delay?: number; role: Role; width?: number }) {
  return (
    <>
      <Line d={`M ${x1} ${y1} L ${x2} ${y2}`} t={t} delay={delay} role={role} width={width} />
      <Line d={arrowHead(x1, y1, x2, y2, 14)} t={t} delay={delay + 0.4} role={role} draw={false} width={width} />
    </>
  );
}

/** A bracket under (or over) a stretch, its tips toward the stretch. */
const bracket = (x1: number, x2: number, y: number, up: boolean) => {
  const tip = up ? -8 : 8;
  return `M ${x1} ${y + tip} V ${y} H ${x2} V ${y + tip}`;
};

// ---------------------------------------------------------------------------------------------
// Road
// ---------------------------------------------------------------------------------------------

const ROAD = { x0: 50, x1: 510, top: 215, bottom: 285, lanes: [234, 266] };
const CLOCK = { x: 492, y: 72, r: 30 };

/** A car: a body and a nose on the side it drives to, drawn around (0, 0). */
function CarShape({ dir }: { dir: number }) {
  return (
    <>
      <rect x={-21} y={-11} width={42} height={22} rx={6} className="vb-ch7-fill" style={{ fillOpacity: 0.9 }} />
      <path d={dir > 0 ? 'M 21 -8 L 31 0 L 21 8 Z' : 'M -21 -8 L -31 0 L -21 8 Z'} className="vb-ch7-fill" />
    </>
  );
}

function Mover({ m, x }: { m: RoadMover; x: (km: number) => number }) {
  const y = ROAD.lanes[m.lane % 2];
  const seg = m.segs[m.segs.length - 1];
  const motion = useMotion(seg?.t ?? m.t, seg?.delay ?? 0, seg?.dur ?? 0.4);
  const pop = useEntrance(m.t, 0);
  if (!seg)
    return (
      <g transform={`translate(${x(m.at)} ${y})`} data-role={m.role}>
        <g className="vb-a-pop" style={{ ...pop, transformBox: 'fill-box', transformOrigin: 'center' }}>
          <CarShape dir={m.dir} />
        </g>
      </g>
    );
  const vars = { '--x0': `${x(seg.x0)}px`, '--x1': `${x(seg.x1)}px` } as CSSProperties;
  return (
    <g transform={`translate(0 ${y})`} data-role={m.role}>
      <g className="vb-ch7-go" style={{ ...motion, ...vars }}>
        <CarShape dir={m.dir} />
      </g>
    </g>
  );
}

function ClockHand({ h0, h1, t, dur }: { h0: number; h1: number; t: number; dur: number }) {
  const style = useMotion(t, 0, dur);
  const vars = { '--a0': `${h0 * 360}deg`, '--a1': `${h1 * 360}deg`, transformOrigin: `${CLOCK.x}px ${CLOCK.y}px` } as CSSProperties;
  return (
    <g className="vb-ch7-turn" style={{ ...style, ...vars }}>
      <path d={`M ${CLOCK.x} ${CLOCK.y} V ${CLOCK.y - CLOCK.r + 7}`} className="vb-stroke" data-role="result" style={{ strokeWidth: 3.5 }} />
    </g>
  );
}

function RoadTrip({ item }: { item: SceneItem }) {
  const s = roadState(item.props, item.steps);
  const x = (km: number) => ROAD.x0 + (km / s.length) * (ROAD.x1 - ROAD.x0);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];

  svg.push(<Area key="road" d={`M ${ROAD.x0} ${ROAD.top} H ${ROAD.x1} V ${ROAD.bottom} H ${ROAD.x0} Z`} t={item.t} role="muted" opacity={0.12} />);
  svg.push(<Line key="edge1" d={`M ${ROAD.x0} ${ROAD.top} H ${ROAD.x1}`} t={item.t} role="muted" width={2} />);
  svg.push(<Line key="edge2" d={`M ${ROAD.x0} ${ROAD.bottom} H ${ROAD.x1}`} t={item.t} role="muted" width={2} />);
  svg.push(<Line key="mid" d={`M ${ROAD.x0} ${(ROAD.top + ROAD.bottom) / 2} H ${ROAD.x1}`} t={item.t} delay={0.3} role="muted" dashed width={2} />);
  for (const [k, end] of [ROAD.x0, ROAD.x1].entries()) svg.push(<Line key={`post${k}`} d={`M ${end} ${ROAD.top - 12} V ${ROAD.bottom + 12}`} t={item.t} role="text" width={3} />);
  for (let km = 0, k = 0; km <= s.length + 1e-9; km += s.tick, k += 1) {
    svg.push(<Line key={`tk${k}`} d={`M ${x(km)} ${ROAD.bottom} V ${ROAD.bottom + 8}`} t={item.t} delay={0.2 + k * 0.03} draw={false} role="muted" width={2} />);
    labels.push(
      <Text key={`tl${k}`} x={x(km)} y={ROAD.bottom + 24} t={item.t} delay={0.2 + k * 0.03} role="muted" size={20} anim="fade">
        {km}
      </Text>,
    );
  }
  s.ends.forEach((name, k) =>
    labels.push(
      <Text key={`end${k}`} x={k === 0 ? ROAD.x0 : ROAD.x1} y={400} t={item.t} delay={0.3} role="text" size={24}>
        {name}
      </Text>,
    ),
  );

  // the clock
  svg.push(<circle key="clock" cx={CLOCK.x} cy={CLOCK.y} r={CLOCK.r} className="vb-ch7-glass" data-role="muted" />);
  for (let k = 0; k < 12; k += 1) {
    const a = (k / 12) * 2 * Math.PI;
    const r1 = CLOCK.r - (k % 3 === 0 ? 8 : 5);
    svg.push(<path key={`ck${k}`} d={`M ${CLOCK.x + r1 * Math.sin(a)} ${CLOCK.y - r1 * Math.cos(a)} L ${CLOCK.x + CLOCK.r * Math.sin(a)} ${CLOCK.y - CLOCK.r * Math.cos(a)}`} className="vb-stroke" data-role="muted" style={{ strokeWidth: 2 }} />);
  }
  if (s.clock) svg.push(<ClockHand key={`hand${s.clock.t}`} {...s.clock} />);
  else svg.push(<path key="hand0" d={`M ${CLOCK.x} ${CLOCK.y} V ${CLOCK.y - CLOCK.r + 7}`} className="vb-stroke" data-role="result" style={{ strokeWidth: 3.5 }} />);
  if (s.clock?.tex)
    labels.push(
      <Text key={`clk${s.clock.t}`} x={CLOCK.x - CLOCK.r - 58} y={CLOCK.y} t={s.clock.t} delay={s.clock.dur} role="result" size={28} anim="pop">
        <RichText text={s.clock.tex} />
      </Text>,
    );

  for (const m of s.movers) {
    const y = ROAD.lanes[m.lane % 2];
    // the legend: the car's colour and its speed
    labels.push(
      <Text key={`lg${m.id}`} x={150} y={48 + m.lane * 44} t={m.t} role={m.role} size={26}>
        <Tex tex={m.label} />
      </Text>,
    );
    svg.push(
      <g key={`lgc${m.id}`} transform={`translate(62 ${48 + m.lane * 44})`} data-role={m.role}>
        <CarShape dir={m.dir} />
      </g>,
    );
    for (const seg of m.segs) svg.push(<Trace key={`tr${m.id}${seg.t}`} d={`M ${x(seg.x0)} ${y} H ${x(seg.x1)}`} t={seg.t} delay={seg.delay} dur={seg.dur} role={m.role} />);
    if (m.dist) {
      const end = m.segs.length ? m.segs[m.segs.length - 1].x1 : m.at;
      const [a, b] = [x(Math.min(m.at, end)), x(Math.max(m.at, end))];
      const up = m.lane % 2 === 0;
      const by = up ? ROAD.top - 14 : ROAD.bottom + 46;
      svg.push(<Line key={`db${m.id}${m.dist.t}`} d={bracket(a, b, by, !up)} t={m.dist.t} role={m.dist.role} width={2.5} />);
      labels.push(
        <Text key={`dl${m.id}${m.dist.t}`} x={(a + b) / 2} y={up ? by - 22 : by + 24} t={m.dist.t} delay={0.2} role={m.dist.role} size={26} anim="pop">
          <Tex tex={m.dist.tex} />
        </Text>,
      );
    }
    svg.push(<Mover key={`mv${m.id}${m.segs.length}`} m={m} x={x} />);
  }

  for (const mk of s.marks) {
    const mx = x(mk.at);
    svg.push(<Line key={`mk${mk.t}`} d={`M ${mx} ${ROAD.top - 64} V ${ROAD.bottom + 4}`} t={mk.t} role={mk.role} dashed width={2.5} />);
    svg.push(<Dot key={`mkd${mk.t}`} x={mx} y={(ROAD.top + ROAD.bottom) / 2} r={9} t={mk.t} delay={0.3} role={mk.role} ring />);
    labels.push(
      <Text key={`mkl${mk.t}`} x={Math.min(Math.max(mx, 90), W - 90)} y={ROAD.top - 84} t={mk.t} delay={0.2} role={mk.role} size={26} anim="pop">
        <Tex tex={mk.tex} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Circular track
// ---------------------------------------------------------------------------------------------

const TRACK = { x: 280, y: 232, lanes: [160, 132] };
const onCircle = (r: number, deg: number) => [TRACK.x + r * Math.sin((deg * Math.PI) / 180), TRACK.y - r * Math.cos((deg * Math.PI) / 180)] as const;

/** An arc from the top of the track, `deg` degrees (clockwise when positive). */
function arcFromTop(r: number, deg: number): string {
  const [sx, sy] = onCircle(r, 0);
  if (Math.abs(deg) >= 359.5) {
    const [hx, hy] = onCircle(r, deg > 0 ? 180 : -180);
    const sweep = deg > 0 ? 1 : 0;
    return `M ${sx} ${sy} A ${r} ${r} 0 0 ${sweep} ${hx} ${hy} A ${r} ${r} 0 0 ${sweep} ${sx} ${sy}`;
  }
  const [ex, ey] = onCircle(r, deg);
  return `M ${sx} ${sy} A ${r} ${r} 0 ${Math.abs(deg) > 180 ? 1 : 0} ${deg > 0 ? 1 : 0} ${ex} ${ey}`;
}

function Runner({ r, lane, role }: { r: { a0: number; a1: number; t: number; dur: number }; lane: number; role: Role }) {
  const style = useMotion(r.t, 0, r.dur);
  const vars = { '--a0': `${r.a0}deg`, '--a1': `${r.a1}deg`, transformOrigin: `${TRACK.x}px ${TRACK.y}px` } as CSSProperties;
  return (
    <g className="vb-ch7-turn" style={{ ...style, ...vars }} data-role={role}>
      <circle cx={TRACK.x} cy={TRACK.y - lane} r={12} className="vb-ch7-fill" />
    </g>
  );
}

function CircleTrack({ item }: { item: SceneItem }) {
  const s = trackState(item.props, item.steps);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const [outer, inner] = [TRACK.lanes[0] + 16, TRACK.lanes[1] - 16];
  svg.push(<Area key="band" d={`M ${TRACK.x - outer} ${TRACK.y} a ${outer} ${outer} 0 1 0 ${2 * outer} 0 a ${outer} ${outer} 0 1 0 ${-2 * outer} 0 M ${TRACK.x - inner} ${TRACK.y} a ${inner} ${inner} 0 1 1 ${2 * inner} 0 a ${inner} ${inner} 0 1 1 ${-2 * inner} 0 Z`} t={item.t} role="muted" opacity={0.12} />);
  svg.push(<Line key="o" d={arcFromTop(outer, 360)} t={item.t} role="muted" width={2} />);
  svg.push(<Line key="i" d={arcFromTop(inner, 360)} t={item.t} role="muted" width={2} />);
  svg.push(<Line key="start" d={`M ${TRACK.x} ${TRACK.y - outer - 8} V ${TRACK.y - inner + 8}`} t={item.t} delay={0.4} role="text" width={4} />);
  labels.push(
    <Text key="len" x={TRACK.x} y={TRACK.y + outer + 26} t={item.t} delay={0.4} role="muted" size={22}>
      {`הקף: ${s.length} מטר`}
    </Text>,
  );
  s.runners.forEach((r, k) => {
    const lane = TRACK.lanes[k % 2];
    labels.push(
      <Text key={`lg${k}`} x={92} y={46 + k * 42} t={item.t} delay={0.3 + k * 0.2} role={r.role} size={26}>
        <Tex tex={r.label} />
      </Text>,
    );
    svg.push(<Dot key={`lgd${k}`} x={26} y={46 + k * 42} r={10} t={item.t} delay={0.3 + k * 0.2} role={r.role} />);
    if (r.trail && r.dur > 0) svg.push(<Trace key={`tr${k}${r.t}`} d={arcFromTop(lane, r.a1)} t={r.t} dur={r.dur} role={r.role} width={10} />);
    svg.push(<Runner key={`rn${k}${r.t}`} r={r} lane={lane} role={r.role} />);
  });
  s.labels.forEach((l, k) =>
    labels.push(
      <Text key={`cl${l.t}`} x={TRACK.x} y={TRACK.y - 24 + k * 50} t={l.t} role={l.role} size={26} anim="pop">
        <Tex tex={l.tex} />
      </Text>,
    ),
  );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// River
// ---------------------------------------------------------------------------------------------

function Flow({ y, t, on }: { y: number; t: number; on: boolean }) {
  const style = useEntrance(t, 0);
  return <path d={`M 0 ${y} H ${W}`} className={`vb-stroke vb-a-fade${on ? ' vb-ch7-flow' : ''}`} data-role="data" style={{ ...(on ? {} : style), strokeOpacity: 0.5, strokeWidth: 2.5, strokeDasharray: '26 22' }} />;
}

const hull = (x: number, y: number, dir: number) =>
  dir > 0 ? `M ${x - 30} ${y - 11} H ${x + 34} L ${x + 18} ${y + 11} H ${x - 24} Z` : `M ${x + 30} ${y - 11} H ${x - 34} L ${x - 18} ${y + 11} H ${x + 24} Z`;

function RiverBoat({ item }: { item: SceneItem }) {
  const s = riverState(item.props, item.steps);
  const px = 22;
  const V = s.v * px;
  const U = s.u * px;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  svg.push(<Area key="water" d={`M 0 70 H ${W} V 410 H 0 Z`} t={item.t} role="data" opacity={0.07} />);
  svg.push(<Line key="bank1" d={`M 0 70 H ${W}`} t={item.t} role="muted" width={3} />);
  svg.push(<Line key="bank2" d={`M 0 410 H ${W}`} t={item.t} role="muted" width={3} />);
  for (const y of [92, 232, 388]) svg.push(<Flow key={`f${y}${s.current ? 'on' : ''}`} y={y} t={s.current?.t ?? item.t} on={!!s.current} />);
  if (s.current) {
    svg.push(<Arrow key="cur" x1={210} y1={36} x2={300} y2={36} t={s.current.t} role="accent" width={3.5} />);
    labels.push(
      <Text key="curl" x={360} y={36} t={s.current.t} delay={0.3} role="accent" size={28}>
        <Tex tex={s.current.tex} />
      </Text>,
      <Text key="curh" x={130} y={36} t={s.current.t} delay={0.3} role="accent" size={24}>
        הזרם
      </Text>,
    );
  }

  // with the current: the boat's own speed, then the current's, head to tail
  const Y1 = 150;
  const B1 = 64;
  const A1 = B1 + 44;
  if (s.still || s.down) {
    const t0 = (s.still ?? s.down)!.t;
    svg.push(<Area key="b1" d={hull(B1, Y1, 1)} t={t0} role="text" opacity={0.85} />);
    labels.push(
      <Text key="r1" x={470} y={100} t={t0} role="muted" size={24}>
        עם הזרם
      </Text>,
    );
    svg.push(<Arrow key="v1" x1={A1} y1={Y1} x2={A1 + V} y2={Y1} t={t0} delay={0.2} role="data" />);
    labels.push(
      <Text key="v1l" x={A1 + V / 2} y={Y1 - 24} t={t0} delay={0.4} role="data" size={26}>
        <Tex tex="v" />
      </Text>,
    );
  }
  if (s.down) {
    svg.push(<Arrow key="u1" x1={A1 + V} y1={Y1} x2={A1 + V + U} y2={Y1} t={s.down.t} delay={0.3} role="accent" />);
    labels.push(
      <Text key="u1l" x={A1 + V + U / 2} y={Y1 - 24} t={s.down.t} delay={0.5} role="accent" size={26}>
        <Tex tex="u" />
      </Text>,
    );
    svg.push(<Line key="sum1" d={bracket(A1, A1 + V + U, Y1 + 26, true)} t={s.down.t} delay={0.8} role="result" width={2.5} />);
    labels.push(
      <Text key="sum1l" x={A1 + (V + U) / 2} y={Y1 + 50} t={s.down.t} delay={1} role="result" size={28} anim="pop">
        <Tex tex={s.down.tex} />
      </Text>,
    );
  }

  // against the current: the boat's speed to the left, the current pushing back to the right
  const Y2 = 306;
  const B2 = W - 64;
  const A2 = B2 - 44;
  if (s.up) {
    const t2 = s.up.t;
    svg.push(<Area key="b2" d={hull(B2, Y2, -1)} t={t2} role="text" opacity={0.85} />);
    labels.push(
      <Text key="r2" x={470} y={256} t={t2} role="muted" size={24}>
        נגד הזרם
      </Text>,
    );
    svg.push(<Arrow key="v2" x1={A2} y1={Y2} x2={A2 - V} y2={Y2} t={t2} delay={0.2} role="data" />);
    labels.push(
      <Text key="v2l" x={A2 - V / 2} y={Y2 - 24} t={t2} delay={0.4} role="data" size={26}>
        <Tex tex="v" />
      </Text>,
    );
    svg.push(<Arrow key="u2" x1={A2 - V} y1={Y2 + 12} x2={A2 - V + U} y2={Y2 + 12} t={t2} delay={0.9} role="accent" />);
    labels.push(
      <Text key="u2l" x={A2 - V - 18} y={Y2 + 14} t={t2} delay={1.1} role="accent" size={26}>
        <Tex tex="u" />
      </Text>,
    );
    svg.push(<Line key="sum2" d={bracket(A2 - V + U, A2, Y2 + 38, true)} t={t2} delay={1.4} role="result" width={2.5} />);
    labels.push(
      <Text key="sum2l" x={A2 - (V - U) / 2} y={Y2 + 62} t={t2} delay={1.6} role="result" size={28} anim="pop">
        <Tex tex={s.up.tex} />
      </Text>,
    );
  }
  if (s.times) {
    labels.push(
      <Text key="tdn" x={480} y={Y1} t={s.times.t} role="text" size={26} anim="pop">
        <Tex tex={s.times.down} />
      </Text>,
      <Text key="tup" x={92} y={Y2 - 4} t={s.times.t} delay={0.6} role="text" size={26} anim="pop">
        <Tex tex={s.times.up} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Table
// ---------------------------------------------------------------------------------------------

function RateTable({ item }: { item: SceneItem }) {
  const s = tableState(item.props, item.steps);
  const nc = Math.max(1, s.cols.length);
  const nr = Math.max(1, s.rows.length);
  const right = W - 6;
  const headW = 124;
  const colW = (right - headW - 6) / nc;
  const top = 36;
  const headH = 58;
  const rowH = Math.min(92, (380 - top - headH) / nr);
  // right to left: the row names, then the first column, ...
  const cx = (c: number) => right - headW - colW * (c + 0.5);
  const ry = (r: number) => top + headH + rowH * (r + 0.5);
  const bottom = top + headH + rowH * nr;
  const left = right - headW - colW * nc;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];

  const hLines = [top, top + headH, ...Array.from({ length: nr }, (_, r) => top + headH + rowH * (r + 1))];
  hLines.forEach((y, k) => svg.push(<Line key={`h${k}`} d={`M ${right} ${y} H ${left}`} t={item.t} delay={k * 0.08} role={k === 1 ? 'text' : 'muted'} width={k === 1 ? 2.5 : 1.8} />));
  const vLines = [right, right - headW, ...Array.from({ length: nc }, (_, c) => right - headW - colW * (c + 1))];
  vLines.forEach((x, k) => svg.push(<Line key={`v${k}`} d={`M ${x} ${top} V ${bottom}`} t={item.t} delay={0.2 + k * 0.08} role={k === 1 ? 'text' : 'muted'} width={k === 1 ? 2.5 : 1.8} />));

  s.cols.forEach((name, c) =>
    labels.push(
      <Text key={`ch${c}`} x={cx(c)} y={top + headH / 2} t={item.t} delay={0.4 + c * 0.15} role="text" size={26}>
        {name}
      </Text>,
    ),
  );
  s.rows.forEach((name, r) =>
    labels.push(
      <Text key={`rh${r}`} x={right - headW / 2} y={ry(r)} t={item.t} delay={0.6 + r * 0.15} role="muted" size={24}>
        {name}
      </Text>,
    ),
  );
  if (s.col) svg.push(<Box key={`hc${s.col.t}`} x={cx(s.col.c)} y={(top + bottom) / 2} w={colW - 10} h={bottom - top - 8} t={s.col.t} role={s.col.role} />);
  if (s.row) svg.push(<Box key={`hr${s.row.t}`} x={(left + right) / 2} y={ry(s.row.r)} w={right - left - 8} h={rowH - 8} t={s.row.t} role={s.row.role} />);
  for (const [key, cell] of Object.entries(s.cells)) {
    const [r, c] = key.split(':').map(Number);
    labels.push(
      <Text key={`c${key}@${cell.t}`} x={cx(c)} y={ry(r)} t={cell.t} role={cell.role} size={30} anim="pop">
        <Tex tex={cell.tex} />
      </Text>,
    );
  }
  if (s.note)
    labels.push(
      <Text key={`n${s.note.t}`} x={(left + right) / 2} y={bottom + 36} t={s.note.t} role={s.note.role} size={28}>
        <RichText text={s.note.text} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// An hour as a bar
// ---------------------------------------------------------------------------------------------

function HourBar({ item }: { item: SceneItem }) {
  const rows = hourState(item.steps);
  const X0 = 60;
  const X1 = 500;
  const x = (min: number) => X0 + (min / 60) * (X1 - X0);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  rows.forEach((row, k) => {
    const y = 92 + k * 122;
    svg.push(<Box key={`o${k}`} x={(X0 + X1) / 2} y={y} w={X1 - X0} h={38} t={row.t} role="muted" />);
    for (let m = 5; m < 60; m += 5) svg.push(<Line key={`t${k}-${m}`} d={`M ${x(m)} ${y + 19} V ${y + (m % 15 === 0 ? 30 : 25)}`} t={row.t} delay={0.1} draw={false} role="muted" width={m % 15 === 0 ? 2 : 1.4} />);
    for (const m of [0, 15, 30, 45, 60])
      labels.push(
        <Text key={`l${k}-${m}`} x={x(m)} y={y + 44} t={row.t} delay={0.15} role="muted" size={20} anim="fade">
          {m}
        </Text>,
      );
    svg.push(<Fill key={`f${k}`} x={X0} y={y - 19} w={x(row.minutes) - X0} h={38} t={row.t} delay={0.3} dur={1} role={row.role} grow="widen" opacity={0.6} />);
    labels.push(
      <Text key={`v${k}`} x={Math.min(Math.max(x(row.minutes), 150), W - 110)} y={y - 42} t={row.t} delay={1.1} role={row.role} size={28} anim="pop">
        <Tex tex={row.tex} />
      </Text>,
    );
  });
  if (rows.length)
    labels.push(
      <Text key="cap" x={X1 + 34} y={92} t={rows[0].t} role="muted" size={20}>
        דקות
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Percentage bars
// ---------------------------------------------------------------------------------------------

function PctBars({ item }: { item: SceneItem }) {
  const s = pctState(item.props, item.steps);
  const X0 = 96;
  const X1 = 440;
  const x = (v: number) => X0 + (v / s.max) * (X1 - X0);
  const rowY = (k: number) => 78 + k * 98;
  const H = 40;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  s.rows.forEach((row, k) => {
    const y = rowY(k);
    const from = row.from ?? 0;
    const end = Math.max(row.value, row.from ?? 0);
    if (row.from === undefined) svg.push(<Fill key={`b${k}`} x={X0} y={y - H / 2} w={x(row.value) - X0} h={H} t={row.t} dur={0.8} role={row.role} grow="widen" />);
    else if (row.value >= from) {
      svg.push(<Fill key={`b${k}`} x={X0} y={y - H / 2} w={x(from) - X0} h={H} t={row.t} dur={0.6} role={row.role} grow="widen" />);
      svg.push(<Fill key={`p${k}`} x={x(from)} y={y - H / 2} w={x(row.value) - x(from)} h={H} t={row.t} delay={0.6} dur={0.6} role="accent" grow="widen" opacity={0.8} glow />);
    } else {
      svg.push(<Fill key={`b${k}`} x={X0} y={y - H / 2} w={x(row.value) - X0} h={H} t={row.t} dur={0.6} role={row.role} grow="widen" />);
      svg.push(<Fill key={`p${k}`} x={x(row.value)} y={y - H / 2} w={x(from) - x(row.value)} h={H} t={row.t} delay={0.6} dur={0.6} role="error" grow="widen" opacity={0.18} dashed />);
    }
    labels.push(
      <Text key={`v${k}`} x={x(end) + 52} y={y} t={row.t} delay={row.from === undefined ? 0.8 : 1.2} role={row.role} size={28} anim="pop">
        <Tex tex={row.label} />
      </Text>,
    );
    if (row.change && row.from !== undefined)
      labels.push(
        <Text key={`c${k}`} x={Math.min((x(from) + x(row.value)) / 2, W - 80)} y={y - H / 2 - 20} t={row.t} delay={1} role={row.value >= from ? 'accent' : 'error'} size={24} anim="pop">
          <Tex tex={row.change} />
        </Text>,
      );
    if (row.factor) {
      svg.push(<Line key={`fa${k}`} d={`M 16 ${y - 72} Q 0 ${y - 44} 16 ${y - 16}`} t={row.t} delay={0.2} role="accent" width={2.5} />);
      svg.push(<Line key={`fh${k}`} d={arrowHead(3, y - 34, 16, y - 16, 10)} t={row.t} delay={0.5} role="accent" draw={false} width={2.5} />);
      labels.push(
        <Text key={`f${k}`} x={54} y={y - 46} t={row.t} delay={0.3} role="accent" size={24} anim="pop">
          <Tex tex={row.factor} />
        </Text>,
      );
    }
    row.slices.forEach((sl, j) => {
      const a = x((row.value * sl.from) / 100);
      const b = x((row.value * sl.to) / 100);
      svg.push(<Fill key={`s${k}-${j}`} x={a} y={y - H / 2 - 4} w={b - a} h={H + 8} t={sl.t} dur={0.7} role={sl.role} grow="widen" opacity={0.5} glow />);
      labels.push(
        <Text key={`sl${k}-${j}`} x={Math.min(Math.max((a + b) / 2, 80), W - 80)} y={y - H / 2 - 22} t={sl.t} delay={0.5} role={sl.role} size={24} anim="pop">
          <Tex tex={sl.tex} />
        </Text>,
      );
    });
  });
  const lastY = rowY(Math.max(0, s.rows.length - 1)) + H / 2 + 14;
  for (const ref of s.refs) {
    svg.push(<Line key={`r${ref.t}`} d={`M ${x(ref.value)} ${44} V ${lastY}`} t={ref.t} role="result" dashed width={2.5} />);
    labels.push(
      <Text key={`rl${ref.t}`} x={x(ref.value)} y={26} t={ref.t} delay={0.3} role="result" size={24} anim="pop">
        <Tex tex={ref.tex} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Compound growth
// ---------------------------------------------------------------------------------------------

function Compound({ item }: { item: SceneItem }) {
  const s = compoundState(item.props, item.steps);
  const AXIS = 372;
  const BASE = 46;
  const k = 0.15;
  const cx = (y: number) => 95 + y * 130;
  const BW = 64;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  svg.push(<Line key="axis" d={`M 30 ${AXIS} H 540`} t={item.t} role="muted" width={2.5} />);
  const simpleY = AXIS - BASE - s.base * s.rate * Math.max(1, s.years.length - 1) * k;
  for (const y of s.years) {
    const x = cx(y.year);
    const top = AXIS - BASE;
    svg.push(<Fill key={`base${y.year}`} x={x - BW / 2} y={top} w={BW} h={BASE} t={y.t} delay={y.delay} dur={0.4} role="muted" opacity={0.35} />);
    // the break: the start amount is not drawn to scale
    svg.push(<Line key={`zz${y.year}`} d={`M ${x - BW / 2 - 4} ${top + 18} l 12 -6 l 12 6 l 12 -6 l 12 6 l 12 -6 l 12 6`} t={y.t} delay={y.delay + 0.2} role="text" draw={false} width={2} />);
    svg.push(<Fill key={`sim${y.year}`} x={x - BW / 2} y={top - y.simple * k} w={BW} h={y.simple * k} t={y.t} delay={y.delay + 0.3} dur={0.5} role="data" opacity={0.6} />);
    const lit = s.extra !== undefined;
    svg.push(<Fill key={`ex${y.year}${lit ? 'l' : ''}`} x={x - BW / 2} y={top - (y.simple + y.extra) * k} w={BW} h={y.extra * k} t={lit ? s.extra! : y.t} delay={lit ? 0 : y.delay + 0.7} dur={0.3} role={lit ? 'accent' : 'data'} opacity={lit ? 1 : 0.6} glow={lit} />);
    labels.push(
      <Text key={`yl${y.year}`} x={x} y={AXIS + 22} t={y.t} delay={y.delay} role="muted" size={20}>
        {`שנה ${y.year}`}
      </Text>,
      <Text key={`am${y.year}`} x={x} y={top - (y.simple + y.extra) * k - 22} t={y.t} delay={y.delay + 0.8} role={y.year ? 'result' : 'data'} size={22} anim="pop">
        <Tex tex={String(y.amount)} />
      </Text>,
    );
    if (y.year > 0)
      labels.push(
        <Text key={`q${y.year}`} x={cx(y.year) - 65} y={AXIS - 22} t={y.t} delay={y.delay} role="accent" size={20}>
          <Tex tex={`\\times ${fmtNum(1 + s.rate)}`} />
        </Text>,
      );
    if (lit && y.extra > 0)
      labels.push(
        <Text key={`exl${y.year}`} x={x - BW / 2 - 30} y={top - (y.simple + y.extra) * k - 2} t={s.extra!} delay={0.2 + y.year * 0.2} role="accent" size={20} anim="pop">
          <Tex tex={`+${y.extra}`} />
        </Text>,
      );
  }
  if (s.simple !== undefined) {
    svg.push(<Line key="simple" d={`M 30 ${simpleY} H 540`} t={s.simple} role="muted" dashed width={2.5} />);
    labels.push(
      <Text key="simplel" x={cx(1)} y={simpleY - 20} t={s.simple} delay={0.3} role="muted" size={22} anim="pop">
        <Tex tex={fmtNum(s.base * (1 + s.rate * Math.max(1, s.years.length - 1)))} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Beaker
// ---------------------------------------------------------------------------------------------

function Beaker({ item }: { item: SceneItem }) {
  const s = beakerState(item.steps);
  const L = 150;
  const R = 310;
  const BOT = 400;
  const TOP = 80;
  const g = 0.6;
  const y = (grams: number) => BOT - grams * g;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  svg.push(<path key="glass" d={`M ${L - 6} ${TOP - 6} L ${L} ${BOT} H ${R} L ${R + 6} ${TOP - 6}`} className="vb-ch7-glass" data-role="text" style={{ fill: 'none' }} />);
  for (const layer of s.layers) {
    const roleOf: Record<string, Role> = { salt: 'result', water: 'data', added: 'accent' };
    svg.push(<Fill key={`${layer.kind}${layer.t}${layer.from}`} x={L + 3} y={y(layer.to)} w={R - L - 6} h={(layer.to - layer.from) * g} t={layer.t} delay={layer.delay} dur={layer.kind === 'salt' ? 0.5 : 1} role={roleOf[layer.kind]} opacity={layer.kind === 'salt' ? 0.85 : layer.kind === 'added' ? 0.3 : 0.4} />);
    if (layer.kind === 'salt')
      labels.push(
        <Text key={`sl${layer.t}`} x={80} y={y(layer.to / 2)} t={layer.t} delay={0.4} role="result" size={24}>
          {`מלח ${layer.to}`}
        </Text>,
      );
    if (layer.kind === 'added')
      labels.push(
        <Text key={`al${layer.t}`} x={78} y={(y(layer.from) + y(layer.to)) / 2} t={layer.t} delay={0.8} role="accent" size={24}>
          {layer.tex ? <Tex tex={layer.tex} /> : `+${layer.to - layer.from} מים`}
        </Text>,
      );
  }
  if (s.total) {
    const lt = Math.max(...s.layers.map((l) => l.t));
    svg.push(<Line key={`br${s.total}`} d={`M ${R + 22} ${BOT} H ${R + 30} V ${y(s.total)} H ${R + 22}`} t={lt} delay={0.9} role="text" width={2.5} />);
    labels.push(
      <Text key={`tot${s.total}`} x={R + 84} y={(BOT + y(s.total)) / 2} t={lt} delay={1.1} role="text" size={26} anim="pop">
        {`${s.total} גרם`}
      </Text>,
    );
  }
  if (s.conc)
    labels.push(
      <Text key={`c${s.conc.t}`} x={455} y={70} t={s.conc.t} role={s.conc.role} size={32} anim="pop">
        <Tex tex={s.conc.tex} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Tanks
// ---------------------------------------------------------------------------------------------

function TankFill({ item }: { item: SceneItem }) {
  const tanks = tankState(item.props, item.steps);
  const n = Math.max(1, tanks.length);
  const TW = 112;
  const TOP = 136;
  const BOT = 372;
  const TH = BOT - TOP;
  const cx = (k: number) => (n === 1 ? 250 : W / 2 + (k - (n - 1) / 2) * (n === 2 ? 210 : 178));
  const lv = (f: number) => BOT - f * TH;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  tanks.forEach((tank, k) => {
    const x = cx(k);
    const [l, r] = [x - TW / 2, x + TW / 2];
    svg.push(<path key={`g${k}`} d={`M ${l} ${TOP - 4} V ${BOT} H ${r} V ${TOP - 4}`} className="vb-ch7-glass" data-role="text" style={{ fill: 'none' }} />);
    for (let j = 1; j < tank.ticks; j += 1) svg.push(<Line key={`tk${k}-${j}`} d={`M ${l} ${lv(j / tank.ticks)} h 14`} t={item.t} delay={0.3} draw={false} role="muted" width={2} />);
    labels.push(
      <Text key={`n${k}`} x={x} y={BOT + 28} t={item.t} delay={0.2 + k * 0.15} role={tank.role} size={24}>
        {tank.label}
      </Text>,
    );
    tank.segs.forEach((seg, j) => {
      const [lo, hi] = [Math.min(seg.from, seg.to), Math.max(seg.from, seg.to)];
      svg.push(<Fill key={`s${k}-${j}`} x={l + 3} y={lv(hi)} w={TW - 6} h={(hi - lo) * TH} t={seg.t} dur={seg.dur} role={seg.role} opacity={0.55} />);
    });
    for (const m of tank.marks) {
      svg.push(<Line key={`m${k}${m.t}`} d={`M ${l - 8} ${lv(m.at)} H ${r + 8}`} t={m.t} role={m.role} dashed width={2.5} />);
      labels.push(
        <Text key={`ml${k}${m.t}`} x={l - 38} y={lv(m.at)} t={m.t} delay={0.2} role={m.role} size={30} anim="pop">
          <Tex tex={m.tex} />
        </Text>,
      );
    }
    if (tank.inflow) {
      svg.push(<Arrow key={`in${k}`} x1={x} y1={TOP - 52} x2={x} y2={TOP - 10} t={tank.inflow.t} role="data" width={3.5} />);
      labels.push(
        <Text key={`inl${k}`} x={x + 46} y={TOP - 34} t={tank.inflow.t} delay={0.3} role="data" size={32}>
          <Tex tex={tank.inflow.tex} />
        </Text>,
      );
    }
    if (tank.drain) {
      svg.push(<Arrow key={`dr${k}`} x1={r} y1={BOT - 22} x2={r + 50} y2={BOT - 22} t={tank.drain.t} role="error" width={3.5} />);
      labels.push(
        <Text key={`drl${k}`} x={r + 80} y={BOT - 56} t={tank.drain.t} delay={0.3} role="error" size={32}>
          <Tex tex={tank.drain.tex} />
        </Text>,
      );
    }
    if (tank.top)
      labels.push(
        <Text key={`top${k}${tank.top.t}`} x={x} y={tank.inflow ? TOP - 78 : TOP - 34} t={tank.top.t} role={tank.top.role} size={28} anim="pop">
          <Tex tex={tank.top.tex} />
        </Text>,
      );
  });
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Revenue as an area
// ---------------------------------------------------------------------------------------------

function RevenueBox({ item }: { item: SceneItem }) {
  const s = revenueState(item.steps);
  const X = 150;
  const B = 370;
  const U = 220;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  svg.push(<Box key="unit" x={X + U / 2} y={B - U / 2} w={U} h={U} t={item.t} role="muted" dashed />);
  labels.push(
    <Text key="u1" x={X + U / 2} y={B + 26} t={item.t} delay={0.3} role="muted" size={24}>
      <Tex tex="1" />
    </Text>,
    <Text key="u2" x={X - 26} y={B - U / 2} t={item.t} delay={0.3} role="muted" size={24}>
      <Tex tex="1" />
    </Text>,
    <Text key="px" x={X + U / 2} y={B + 62} t={item.t} delay={0.4} role="muted" size={24}>
      מחיר
    </Text>,
    <Text key="qy" x={X - 26} y={B - U - 30} t={item.t} delay={0.4} role="muted" size={24}>
      כמות
    </Text>,
  );
  const w = U * (s.price?.f ?? 1);
  if (s.price) {
    svg.push(<Fill key="pr" x={X} y={B - U} w={w} h={U} t={s.price.t} dur={0.9} role={s.qty ? 'muted' : 'data'} grow="widen" opacity={s.qty ? 0.12 : 0.35} />);
    labels.push(
      <Text key="prl" x={X + w + 8} y={B + 26} t={s.price.t} delay={0.8} role="data" size={26} anim="pop">
        <Tex tex={s.price.tex} />
      </Text>,
    );
  }
  if (s.qty) {
    const h = U * s.qty.f;
    svg.push(<Fill key="qt" x={X} y={B - h} w={w} h={h} t={s.qty.t} dur={0.9} role="result" opacity={0.4} />);
    svg.push(<Line key="qtl" d={`M ${X + w + 14} ${B} V ${B - h}`} t={s.qty.t} delay={0.6} role="accent" width={3} />);
    labels.push(
      <Text key="qtt" x={X + w + 60} y={B - h / 2} t={s.qty.t} delay={0.8} role="accent" size={26} anim="pop">
        <Tex tex={s.qty.tex} />
      </Text>,
    );
  }
  if (s.area)
    labels.push(
      <Text key={`ar${s.area.t}`} x={X + w / 2} y={B - (U * (s.qty?.f ?? 1)) / 2} t={s.area.t} role="result" size={34} anim="pop">
        <Tex tex={s.area.tex} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

const renderers: Record<string, SceneRenderer> = {
  revenueBox: RevenueBox,
  roadTrip: RoadTrip,
  rateTable: RateTable,
  circleTrack: CircleTrack,
  riverBoat: RiverBoat,
  hourBar: HourBar,
  pctBars: PctBars,
  compound: Compound,
  beaker: Beaker,
  tankFill: TankFill,
};
export default renderers;
