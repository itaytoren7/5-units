/**
 * Chapter 1 scenes (sequences): a number line with jumps, boxes with their places, Gauss's folded
 * pairs, a row of terms, terms as bars, shift-and-subtract, halves to a wall, a bouncing ball.
 * Each is a pure picture of its state (sceneState.ts). The 1ג/1ד scenes (a recursion chain, a
 * sequence mapped to a new one, interleaved sequences, beads, dominoes, odd numbers as a square,
 * divisibility blocks) keep their state in src/videos/scenes/ch1.ts.
 */
import type { ReactNode } from 'react';
import type { Role } from '../../storyboard.ts';
import { RichText, Tex, useEntrance } from '../kit.tsx';
import type { SceneItem } from '../model.ts';
import { bounceState, GAUSS_COLUMNS, gaussState, halvesState, numberLineState, shiftSumState, slotsState, termBarsState, termRowState } from '../sceneState.ts';
import { arc, arrowHead, Bar, Box, Dot, fmtNum, Frame, Line, Text, W, type SceneRenderer } from '../sceneKit.tsx';
import { beadsState, chainState, divBlocksState, dominoesState, isGap, layerCells, oddSquareState, seqMapState, skipRuleState } from '../../scenes/ch1.ts';
import './ch1.css';

// Number line
// ---------------------------------------------------------------------------------------------

const AXIS = 250;
const X0 = 30;
const X1 = 520;

function NumberLine({ item }: { item: SceneItem }) {
  const s = numberLineState(item.props, item.steps);
  const x = (v: number) => X0 + ((v - s.from) / (s.to - s.from)) * (X1 - X0);
  const range = s.to - s.from;
  const labelStep = range <= 14 ? 1 : range <= 24 ? 2 : 5;
  const ticks: number[] = [];
  if (s.symbolic) for (let k = 1; k <= s.slots; k += 1) ticks.push(k);
  else for (let v = Math.ceil(s.from); v <= Math.floor(s.to); v += 1) ticks.push(v);
  const counted = s.count?.index;

  const svg: ReactNode[] = [
    <Line key="axis" d={`M ${X0 - 18} ${AXIS} H ${X1 + 22}`} t={item.t} role="muted" width={2.5} />,
    <Line key="axis-head" d={`M ${X1 + 12} ${AXIS - 7} L ${X1 + 22} ${AXIS} L ${X1 + 12} ${AXIS + 7}`} t={item.t} delay={0.5} draw={false} role="muted" width={2.5} />,
  ];
  const labels: ReactNode[] = [];
  ticks.forEach((v, k) => {
    const major = s.symbolic || v % labelStep === 0;
    svg.push(<Line key={`tick${v}`} d={`M ${x(v)} ${AXIS - (major ? 8 : 5)} V ${AXIS + (major ? 8 : 5)}`} t={item.t} delay={0.15 + k * 0.015} draw={false} role="muted" width={major ? 2 : 1.4} />);
    if (major && !s.symbolic)
      labels.push(
        <Text key={`tl${v}`} x={x(v)} y={AXIS + 26} t={item.t} delay={0.2 + k * 0.015} role="muted" size={18} anim="fade">
          {v}
        </Text>,
      );
  });

  for (const j of s.jumps) {
    const x1 = x(j.from);
    const x2 = x(j.to);
    const a = arc(x1, x2, AXIS - 12, Math.min(78, 24 + 0.32 * Math.abs(x2 - x1)));
    const lit = counted !== undefined && s.symbolic && j.to <= counted;
    const key = `${j.t}:${j.i}`;
    svg.push(<Line key={`j${key}`} d={a.path} t={j.t} delay={j.delay} role={lit ? 'accent' : j.dashed ? 'muted' : 'text'} dashed={j.dashed} width={2.6} hi={lit} />);
    svg.push(<Line key={`h${key}`} d={a.head} t={j.t} delay={j.delay + 0.4} role={lit ? 'accent' : j.dashed ? 'muted' : 'text'} draw={false} width={2.6} hi={lit} />);
    if (j.label)
      labels.push(
        <Text key={`jl${key}`} x={a.mid} y={a.top - 16} t={j.t} delay={j.delay + 0.25} role={lit ? 'accent' : j.dashed ? 'muted' : 'accent'} size={24}>
          <Tex tex={j.label} />
        </Text>,
      );
  }

  for (const d of s.dots) {
    const key = `${d.t}:${d.i}:${d.v}`;
    const ring = counted !== undefined && d.v === counted && !d.small;
    svg.push(<Dot key={`d${key}`} x={x(d.v)} y={AXIS} r={d.small ? 6 : 11} t={d.t} delay={d.delay} role={ring ? 'accent' : d.role} drop={!d.small} ring={ring} />);
    if (d.label)
      labels.push(
        <Text key={`dl${key}`} x={x(d.v)} y={s.symbolic ? AXIS + 38 : AXIS + 64} t={d.t} delay={d.delay + 0.1} role={ring ? 'accent' : d.role} size={26}>
          <Tex tex={d.label} />
        </Text>,
      );
  }

  if (s.count) {
    const k = s.count.index;
    labels.push(
      <Text key={`count${s.count.t}`} x={W / 2} y={64} t={s.count.t} role="accent" size={36} anim="pop">
        <Tex tex={`a_{${k}} = a_1 + ${k - 1}\\,d`} />
      </Text>,
    );
  }

  if (s.between) {
    const b = s.between;
    const bx = x(b.value);
    svg.push(<Line key={`bp${b.t}`} d={`M ${bx} ${AXIS - 34} V ${AXIS - 4}`} t={b.t} delay={0.55} role={b.role} width={3} />);
    svg.push(<Dot key={`bd${b.t}`} x={bx} y={AXIS} r={7} t={b.t} delay={0.75} role={b.role} />);
    labels.push(
      <Text key={`bl${b.t}`} x={bx} y={AXIS - 52} t={b.t} delay={0.55} role={b.role} size={28} anim="pop">
        {b.value}
      </Text>,
    );
  }

  if (s.stack) {
    const st = s.stack;
    const sx = x(st.value);
    for (let k = 0; k < st.count; k += 1) svg.push(<Dot key={`st${st.t}:${k}`} x={sx} y={AXIS - k * 30} t={st.t} delay={k * 0.35} role="data" drop />);
    const names = Array.from({ length: st.count }, (_, k) => `a_${k + 1}`).join(' = ');
    labels.push(
      <Text key={`stl${st.t}`} x={sx} y={AXIS + 58} t={st.t} role="data" size={26}>
        {st.value}
      </Text>,
      <Text key={`stc${st.t}`} x={Math.min(Math.max(sx, 170), W - 170)} y={AXIS - st.count * 30 - 34} t={st.t} delay={st.count * 0.35} role="result" size={28}>
        <Tex tex={names} />
      </Text>,
    );
  }

  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Slots
// ---------------------------------------------------------------------------------------------

function Slots({ item }: { item: SceneItem }) {
  const s = slotsState(item.props, item.steps);
  const n = s.values.length;
  const cols = n + 2;
  const pitch = Math.min(84, (W - 40) / cols);
  const size = pitch - 10;
  const cx = (c: number) => W / 2 + (c - (cols - 1) / 2) * pitch;
  const Y = 190;
  const latest = s.places[s.places.length - 1]?.n;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];

  s.values.forEach((v, c) => {
    svg.push(<Box key={`b${c}`} x={cx(c)} y={Y} w={size} h={size} t={item.t} delay={c * 0.12} role={latest === c + 1 && !s.symbol ? 'accent' : 'muted'} />);
    labels.push(
      <Text key={`v${c}`} x={cx(c)} y={Y} t={item.t} delay={c * 0.12 + 0.1} size={38} anim="pop">
        {v}
      </Text>,
    );
  });
  for (const p of s.places)
    labels.push(
      <Text key={`p${p.n}`} x={cx(p.n - 1)} y={Y + size / 2 + 28} t={p.t} role="accent" size={26}>
        {p.n}
      </Text>,
    );
  if (s.places.length)
    labels.push(
      <Text key="p-cap" x={cx(0) - pitch * 0.85} y={Y + size / 2 + 28} t={s.places[0].t} role="muted" size={20}>
        מקום
      </Text>,
    );
  if (s.symbol) {
    const sym = s.symbol;
    s.values.forEach((_, c) =>
      labels.push(
        <Text key={`s${c}`} x={cx(c)} y={Y + size / 2 + 72} t={sym.t} delay={c * 0.15} role="data" size={30}>
          <Tex tex={`a_{${c + 1}}`} />
        </Text>,
      ),
    );
    labels.push(
      <Text key="dots" x={cx(n)} y={Y} t={sym.t} delay={n * 0.15} role="muted" size={30}>
        <Tex tex="\cdots" />
      </Text>,
    );
    svg.push(<Box key="gen" x={cx(n + 1)} y={Y} w={size} h={size} t={sym.t} delay={(n + 1) * 0.15} role="accent" dashed />);
    labels.push(
      <Text key="gen-q" x={cx(n + 1)} y={Y} t={sym.t} delay={(n + 1) * 0.15 + 0.1} role="accent" size={30} anim="pop">
        ?
      </Text>,
      <Text key="gen-p" x={cx(n + 1)} y={Y + size / 2 + 28} t={sym.t} delay={(n + 1) * 0.15} role="accent" size={22}>
        <Tex tex="n" />
      </Text>,
      <Text key="gen-s" x={cx(n + 1)} y={Y + size / 2 + 72} t={sym.t} delay={(n + 1) * 0.15 + 0.15} role="accent" size={28} anim="pop">
        <Tex tex={sym.tex} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Gauss pairs
// ---------------------------------------------------------------------------------------------

function GaussPairs({ item }: { item: SceneItem }) {
  const s = gaussState(item.steps);
  const rowX = (k: number) => W / 2 + (k - 3) * 78;
  const colX = (c: number) => W / 2 + (c - (GAUSS_COLUMNS - 1) / 2) * 100;
  const ROW = 160;
  const TOP = 130;
  const BOTTOM = 220;
  // the unfolded row, and where each of its tokens goes when the row folds
  const row: { text: string; to: [number, number] }[] = [
    { text: '1', to: [0, TOP] },
    { text: '2', to: [1, TOP] },
    { text: '3', to: [2, TOP] },
    { text: '\\cdots', to: [3, TOP] },
    { text: '98', to: [2, BOTTOM] },
    { text: '99', to: [1, BOTTOM] },
    { text: '100', to: [0, BOTTOM] },
  ];
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];

  row.forEach((tok, k) => {
    const role: Role = k >= 4 ? 'data' : 'text';
    if (s.fold === undefined)
      labels.push(
        <Text key={`r${k}`} x={rowX(k)} y={ROW} t={item.t} delay={k * 0.08} role={role} size={36}>
          <Tex tex={tok.text} />
        </Text>,
      );
    else {
      const [c, y] = tok.to;
      labels.push(
        <Text key={`f${k}`} x={colX(c)} y={y} t={s.fold} delay={k >= 4 ? 0.15 : 0} role={role} size={36} anim="move" move={{ dx: rowX(k) - colX(c), dy: ROW - y }}>
          <Tex tex={tok.text} />
        </Text>,
      );
    }
  });
  if (s.fold !== undefined) {
    labels.push(
      <Text key="f50" x={colX(4)} y={TOP} t={s.fold} delay={1.0} size={36}>
        50
      </Text>,
      <Text key="f51" x={colX(4)} y={BOTTOM} t={s.fold} delay={1.1} role="data" size={36}>
        51
      </Text>,
      <Text key="fdots" x={colX(3)} y={BOTTOM} t={s.fold} delay={1.05} role="data" size={36}>
        <Tex tex="\cdots" />
      </Text>,
    );
  }
  for (const p of s.pairs) {
    const delay = p.i * 0.18;
    svg.push(<Box key={`pb${p.col}`} x={colX(p.col)} y={(TOP + BOTTOM) / 2} w={78} h={BOTTOM - TOP + 70} t={p.t} delay={delay} role="accent" />);
    labels.push(
      <Text key={`pl${p.col}`} x={colX(p.col)} y={BOTTOM + 78} t={p.t} delay={delay + 0.15} role="result" size={28}>
        {p.col === 3 ? <Tex tex="\cdots" /> : '101'}
      </Text>,
    );
  }
  if (s.total !== undefined) {
    const x1 = colX(0) - 39;
    const x2 = colX(GAUSS_COLUMNS - 1) + 39;
    const y = BOTTOM + 112;
    svg.push(<Line key="tot" d={`M ${x1} ${y - 10} V ${y} H ${x2} V ${y - 10}`} t={s.total} role="accent" width={2.5} />);
    labels.push(
      <Text key="totl" x={W / 2} y={y + 30} t={s.total} delay={0.4} role="accent" size={26}>
        <RichText text="50 זוגות, כל זוג $101$" />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Term row
// ---------------------------------------------------------------------------------------------

function TermRow({ item }: { item: SceneItem }) {
  const s = termRowState(item.props, item.steps);
  const n = s.count;
  const pitch = Math.min(82, (W - 24) / n);
  const size = pitch - 9;
  const x = (k: number) => W / 2 + (k - (n + 1) / 2) * pitch;
  const Y = 200;
  const picked = new Set(s.picked?.set ?? []);
  const valuesT = s.change?.t ?? item.t;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];

  for (let k = 1; k <= n; k += 1) {
    const state = s.picked ? (picked.has(k) ? 'on' : 'off') : undefined;
    svg.push(<Box key={`b${k}`} x={x(k)} y={Y} w={size} h={size} t={item.t} delay={k * 0.05} role="muted" state={state} />);
    if (s.values) {
      const v = s.values[k - 1];
      labels.push(
        <Text key={`v${k}:${v}`} x={x(k)} y={Y} t={valuesT} delay={k * 0.05 + 0.05} size={size > 50 ? 26 : 20} anim="pop" role={state === 'off' ? 'muted' : 'text'}>
          {v}
        </Text>,
      );
    } else if (s.template) {
      const tpl = s.template;
      labels.push(
        <Text key={`a${k}@${tpl.t}`} x={x(k)} y={Y} t={tpl.t} delay={k * 0.06} size={size > 60 ? 26 : 22} role="data" anim="pop">
          <Tex tex={tpl.tex.replaceAll('#', String(k))} />
        </Text>,
      );
    } else
      labels.push(
        <Text key={`a${k}`} x={x(k)} y={Y} t={item.t} delay={k * 0.05 + 0.05} size={size > 60 ? 26 : 22} role={state === 'off' ? 'muted' : 'data'}>
          <Tex tex={`a_{${k}}`} />
        </Text>,
      );
  }

  if (s.numbers && s.picked) {
    const nums = s.numbers;
    const order = [...s.picked.set].sort((a, b) => a - b).slice(0, nums.n);
    const gap = Math.min(0.14, 1.4 / Math.max(1, order.length));
    order.forEach((k, j) =>
      labels.push(
        <Text key={`n${nums.t}:${k}`} x={x(k)} y={Y - size / 2 - 24} t={nums.t} delay={j * gap} role="accent" size={20}>
          {j + 1}
        </Text>,
      ),
    );
    if (nums.ends && order.length) {
      for (const k of [order[0], order[order.length - 1]])
        svg.push(<Box key={`e${nums.t}:${k}`} x={x(k)} y={Y} w={size + 12} h={size + 12} t={nums.t} delay={order.length * gap} role="result" />);
    }
  }

  for (const b of s.bars) {
    const y = Y + size / 2 + 22 + b.i * 44;
    const x1 = x(b.from) - size / 2;
    const x2 = x(b.to) + size / 2;
    svg.push(<Line key={`bar${b.t}:${b.i}`} d={`M ${x1} ${y - 9} V ${y} H ${x2} V ${y - 9}`} t={b.t} delay={b.i * 0.8} role={b.role} width={2.5} />);
    labels.push(
      <Text key={`barl${b.t}:${b.i}`} x={(x1 + x2) / 2} y={y + 18} t={b.t} delay={b.i * 0.8 + 0.3} role={b.role} size={22}>
        <Tex tex={b.label} />
      </Text>,
    );
  }

  for (const a of s.arcs) {
    const geo = arc(x(a.from), x(a.to), Y - size / 2 - 6, 30);
    const delay = a.i * 0.3;
    svg.push(<Line key={`arc${a.t}:${a.i}`} d={geo.path} t={a.t} delay={delay} role="accent" width={2.4} />);
    svg.push(<Line key={`arch${a.t}:${a.i}`} d={geo.head} t={a.t} delay={delay + 0.4} role="accent" draw={false} width={2.4} />);
    labels.push(
      <Text key={`arcl${a.t}:${a.i}`} x={geo.mid} y={geo.top - 18} t={a.t} delay={delay + 0.25} role="accent" size={pitch < 70 ? 19 : 22}>
        <Tex tex={a.label} />
      </Text>,
    );
  }

  if (s.change)
    labels.push(
      <Text key={`ch${s.change.t}`} x={W / 2} y={Y - size / 2 - 70} t={s.change.t} role="accent" size={34} anim="pop">
        <Tex tex={s.change.tex} />
      </Text>,
    );
  if (s.values && s.values.length > 1) {
    const d = s.values[1] - s.values[0];
    labels.push(
      <Text key={`d${d}`} x={W / 2} y={Y + size / 2 + 80} t={valuesT} delay={0.5} role="result" size={28} anim="pop">
        <Tex tex={`d = ${d}`} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Term bars
// ---------------------------------------------------------------------------------------------


function TermBars({ item }: { item: SceneItem }) {
  const s = termBarsState(item.steps);
  const set = s.set;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  if (!set || !set.values.length) return <Frame svg={svg} labels={labels} />;
  const n = set.values.length;
  const neg = set.values.some((v) => v < 0);
  const max = Math.max(...set.values.map(Math.abs)) || 1;
  const base = neg ? 290 : 392;
  const span = neg ? 108 : 222;
  const pitch = Math.min(100, 470 / n);
  const bw = pitch * 0.56;
  const x = (k: number) => W / 2 + (k - (n - 1) / 2) * pitch;
  const height = (v: number) => Math.sign(v) * Math.max(4, (Math.abs(v) / max) * span);
  const arcY = neg ? 128 : 124;

  svg.push(<Line key={`base${set.t}`} d={`M ${x(0) - pitch / 2 - 14} ${base} H ${x(n - 1) + pitch / 2 + 14}`} t={set.t} role="muted" width={2.5} />);
  if (set.caption)
    labels.push(
      <Text key={`cap${set.t}`} x={W / 2} y={40} t={set.t} role="result" size={32} anim="pop">
        <RichText text={set.caption} />
      </Text>,
    );
  set.values.forEach((v, k) => {
    const h = height(v);
    const even = (k + 1) % 2 === 0;
    const dim = s.even !== undefined && !even;
    const role: Role = s.even !== undefined && even ? 'accent' : s.signs !== undefined ? (v >= 0 ? 'accent' : 'error') : 'data';
    svg.push(<Bar key={`b${set.t}:${k}`} x={x(k)} base={base} h={h} w={bw} t={set.t} delay={0.1 + k * 0.14} role={role} dim={dim} />);
    labels.push(
      <Text key={`v${set.t}:${k}`} x={x(k)} y={h >= 0 ? base - h - 20 : base - h + 22} t={set.t} delay={0.3 + k * 0.14} role={dim ? 'muted' : 'text'} size={24}>
        <Tex tex={set.labels[k]} />
      </Text>,
    );
    if (s.even !== undefined)
      labels.push(
        <Text key={`p${s.even}:${k}`} x={x(k)} y={h >= 0 ? base + 22 : base - 22} t={s.even} delay={k * 0.08} role={even ? 'accent' : 'muted'} size={22}>
          <Tex tex={`a_{${k + 1}}`} />
        </Text>,
      );
  });
  if (set.ratio)
    for (let k = 0; k + 1 < n; k += 1) {
      const geo = arc(x(k), x(k + 1), arcY, 20);
      const delay = 0.3 + n * 0.14 + k * 0.28;
      svg.push(<Line key={`a${set.t}:${k}`} d={geo.path} t={set.t} delay={delay} role="accent" width={2.4} />);
      svg.push(<Line key={`ah${set.t}:${k}`} d={geo.head} t={set.t} delay={delay + 0.4} role="accent" draw={false} width={2.4} />);
      labels.push(
        <Text key={`al${set.t}:${k}`} x={geo.mid} y={geo.top - 16} t={set.t} delay={delay + 0.25} role="accent" size={pitch < 80 ? 21 : 24}>
          <Tex tex={set.ratio} />
        </Text>,
      );
    }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Shift and subtract
// ---------------------------------------------------------------------------------------------

const SHIFT_COLS = [118, 196, 270, 360, 470];
/** Where the plus before column c goes (measured from the terms' widths, so no plus touches a term). */
const SHIFT_PLUS = [0, 152, 236, 306, 420];
const SHIFT_TOP = ['a_1', 'a_1q', '\\cdots', 'a_1q^{n-1}'];
const SHIFT_BOTTOM = ['a_1q', '\\cdots', 'a_1q^{n-1}', 'a_1q^{n}'];
/** Half-widths of the terms that get struck out (columns 1–3), in scene units. */
const SHIFT_HALF = [0, 23, 14, 35];

function ShiftSum({ item }: { item: SceneItem }) {
  const s = shiftSumState(item.steps);
  const TOP = 140;
  const BOT = 222;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const cancelled = (c: number) => s.cancel !== undefined && c >= 1 && c <= 3;
  const role = (c: number, normal: Role): Role => (cancelled(c) ? 'muted' : s.result !== undefined ? 'result' : normal);
  const plus = (c: number, y: number, t: number, delay: number) => (
    <Text key={`p${y}:${c}`} x={SHIFT_PLUS[c]} y={y} t={t} delay={delay} role="muted" size={26}>
      +
    </Text>
  );

  if (s.sum !== undefined) {
    const t = s.sum;
    labels.push(
      <Text key="sl" x={50} y={TOP} t={t} size={30}>
        <Tex tex="S =" />
      </Text>,
    );
    SHIFT_TOP.forEach((tex, c) => {
      labels.push(
        <Text key={`st${c}`} x={SHIFT_COLS[c]} y={TOP} t={t} delay={0.15 + c * 0.16} role={role(c, 'data')} size={25}>
          <Tex tex={tex} />
        </Text>,
      );
      if (c > 0) labels.push(plus(c, TOP, t, 0.1 + c * 0.16));
    });
  }
  if (s.times !== undefined) {
    const t = s.times;
    labels.push(
      <Text key="tl" x={44} y={BOT} t={t} size={30}>
        <Tex tex="qS =" />
      </Text>,
    );
    SHIFT_BOTTOM.forEach((tex, j) => {
      const c = j + 1;
      // each term, times q, moves one place to the right: it starts under the term it came from
      labels.push(
        <Text key={`bt${c}`} x={SHIFT_COLS[c]} y={BOT} t={t} delay={0.2 + j * 0.18} role={role(c, 'data')} size={25} anim="move" move={{ dx: SHIFT_COLS[c - 1] - SHIFT_COLS[c], dy: 0 }}>
          <Tex tex={tex} />
        </Text>,
      );
      if (j > 0) labels.push(plus(c, BOT, t, 1.1 + j * 0.08));
    });
  }
  if (s.cancel !== undefined) {
    for (let c = 1; c <= 3; c += 1) {
      const x = SHIFT_COLS[c];
      const w = SHIFT_HALF[c] + 6;
      for (const y of [TOP, BOT]) svg.push(<Line key={`x${c}:${y}`} d={`M ${x - w} ${y + 3} H ${x + w}`} t={s.cancel} delay={(c - 1) * 0.25 + (y === BOT ? 0.1 : 0)} role="error" width={3} />);
      svg.push(<Line key={`eq${c}`} d={`M ${x} ${TOP + 22} V ${BOT - 24}`} t={s.cancel} delay={(c - 1) * 0.25} role="error" dashed width={2} />);
    }
  }
  if (s.result !== undefined) {
    const t = s.result;
    const y = BOT + 46;
    svg.push(<Line key="rule" d={`M 16 ${y} H 548`} t={t} role="muted" width={2} />);
    svg.push(<Box key="k0" x={SHIFT_COLS[0]} y={TOP} w={52} h={50} t={t} delay={0.2} role="result" />);
    svg.push(<Box key="k4" x={SHIFT_COLS[4]} y={BOT} w={78} h={50} t={t} delay={0.35} role="result" />);
    labels.push(
      <Text key="res" x={W / 2} y={y + 60} t={t} delay={0.6} role="result" size={36} anim="pop">
        <Tex tex="qS - S = a_1q^{n} - a_1" />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Halves: the walk to the wall
// ---------------------------------------------------------------------------------------------

const HALF_LABELS = ['1', '\\tfrac12', '\\tfrac14', '\\tfrac18', '\\tfrac1{16}'];

function Halves({ item }: { item: SceneItem }) {
  const s = halvesState(item.steps);
  const X0 = 46;
  const X1 = 486;
  const Y = 270;
  const x = (d: number) => X0 + (d / 2) * (X1 - X0);
  const pos = (k: number) => 2 - 2 / 2 ** k;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const t0 = s.wall ?? item.t;

  svg.push(<Line key="track" d={`M ${X0} ${Y} H ${X1}`} t={t0} role="muted" width={2.5} />);
  labels.push(
    <Text key="z" x={x(0)} y={Y + 30} t={t0} delay={0.2} role="muted" size={22}>
      0
    </Text>,
  );
  if (s.wall !== undefined) {
    svg.push(<Line key="wall" d={`M ${X1} ${Y + 14} V ${Y - 170}`} t={s.wall} role={s.sum !== undefined ? 'result' : 'text'} width={6} />);
    for (let k = 0; k < 7; k += 1) svg.push(<Line key={`h${k}`} d={`M ${X1 + 4} ${Y - 150 + k * 24} l 18 -14`} t={s.wall} delay={0.4 + k * 0.04} draw={false} role="muted" width={2} />);
    labels.push(
      <Text key="wl" x={X1} y={Y + 30} t={s.wall} delay={0.3} role={s.sum !== undefined ? 'result' : 'text'} size={24}>
        <RichText text="$2$ מ'" />
      </Text>,
      <Text key="wn" x={X1 + 8} y={Y - 196} t={s.wall} delay={0.5} role="muted" size={22}>
        קיר
      </Text>,
    );
    svg.push(<Dot key="me" x={x(0)} y={Y} r={11} t={s.wall} delay={0.6} role="data" />);
  }
  const named = s.steps.filter((st) => !st.tiny);
  for (const st of s.steps) {
    const a = x(pos(st.k - 1));
    const b = x(pos(st.k));
    const role: Role = s.sum !== undefined ? 'result' : 'data';
    svg.push(<Line key={`seg${st.k}`} d={`M ${a} ${Y} H ${b}`} t={st.t} delay={st.delay} role={role} width={8} />);
    if (!st.tiny) {
      const geo = arc(a, b, Y - 14, Math.min(84, 14 + 0.3 * (b - a)));
      svg.push(<Line key={`j${st.k}`} d={geo.path} t={st.t} delay={st.delay} role="text" width={2.4} />);
      svg.push(<Line key={`jh${st.k}`} d={geo.head} t={st.t} delay={st.delay + 0.4} role="text" draw={false} width={2.4} />);
      svg.push(<Dot key={`d${st.k}`} x={b} y={Y} r={st.k > 2 ? 6 : 8} t={st.t} delay={st.delay + 0.45} role="data" />);
      labels.push(
        <Text key={`jl${st.k}`} x={geo.mid} y={geo.top - 18} t={st.t} delay={st.delay + 0.25} role="accent" size={st.k > 2 ? 20 : 26}>
          <Tex tex={HALF_LABELS[st.k - 1] ?? `\\tfrac1{${2 ** (st.k - 1)}}`} />
        </Text>,
      );
    }
  }
  // what is left to the wall, after the last named step: always half of what was left before
  const last = named[named.length - 1];
  if (last && s.steps.length === named.length) {
    const a = x(pos(last.k));
    const left = 2 / 2 ** last.k;
    const label = left === 1 ? '1' : `\\tfrac1{${1 / left}}`;
    svg.push(<Line key={`left${last.k}`} d={`M ${a} ${Y + 50} V ${Y + 60} H ${X1} V ${Y + 50}`} t={last.t} delay={last.delay + 0.5} role="muted" dashed width={2} />);
    labels.push(
      <Text key={`leftl${last.k}`} x={Math.min((a + X1) / 2, X1 - 40)} y={Y + 88} t={last.t} delay={last.delay + 0.6} role="muted" size={22}>
        <RichText text={`נשאר $${label}$`} />
      </Text>,
    );
  }
  if (s.steps.length > named.length) {
    const tiny = s.steps[s.steps.length - 1];
    labels.push(
      <Text key="inf" x={X1 - 12} y={Y - 30} t={tiny.t} delay={0.6} role="muted" size={24}>
        <Tex tex="\cdots" />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Bounce
// ---------------------------------------------------------------------------------------------

/** Pixels per metre of height, and the width a bounce of height h takes (∝ √h, as in a real throw). */
const BOUNCE_PX = 29;
const bounceWidth = (h: number) => 36 * Math.sqrt(h);

function Bounce({ item }: { item: SceneItem }) {
  const s = bounceState(item.props, item.steps);
  const G = 400;
  const X0 = 74;
  const H0 = s.h0 * BOUNCE_PX;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];

  svg.push(<Line key="ground" d={`M 20 ${G} H 545`} t={item.t} role="muted" width={2.5} />);
  svg.push(<Dot key="ball" x={X0} y={G - H0 - 11} r={11} t={item.t} delay={0.2} role="result" />);
  let xb = X0 + bounceWidth(s.h0) / 2;
  if (s.fall !== undefined) {
    svg.push(<Line key="fall" d={`M ${X0} ${G - H0} Q ${(X0 + xb) / 2} ${G - H0} ${xb} ${G}`} t={s.fall} role="data" width={3} />);
    svg.push(<Line key="dim" d={`M ${X0 - 32} ${G} V ${G - H0}`} t={s.fall} delay={0.3} role="muted" dashed width={2} />);
    labels.push(
      <Text key="fl" x={X0 - 52} y={G - H0 / 2} t={s.fall} delay={0.4} role="data" size={28}>
        {fmtNum(s.h0)}
      </Text>,
    );
  }
  for (const b of s.bounces) {
    const h = s.h0 * s.q ** b.k;
    const H = h * BOUNCE_PX;
    const w = bounceWidth(h);
    const xa = xb;
    const xm = xa + w / 2;
    xb = xa + w;
    const role: Role = s.twice !== undefined ? 'accent' : 'text';
    svg.push(<Line key={`u${b.k}`} d={`M ${xa} ${G} Q ${(xa + xm) / 2} ${G - H} ${xm} ${G - H}`} t={b.t} delay={b.delay} role={role} width={2.6} hi={s.twice !== undefined && b.k <= 3} />);
    svg.push(<Line key={`d${b.k}`} d={`M ${xm} ${G - H} Q ${(xm + xb) / 2} ${G - H} ${xb} ${G}`} t={b.t} delay={b.delay + 0.2} role={role} width={2.6} hi={s.twice !== undefined && b.k <= 3} />);
    if (b.k <= 3) {
      const twice = s.twice !== undefined;
      labels.push(
        <Text key={`l${b.k}${twice ? 't' : ''}`} x={xm} y={G - H - 24} t={twice ? s.twice! : b.t} delay={twice ? (b.k - 1) * 0.2 : b.delay + 0.3} role={twice ? 'accent' : 'text'} size={b.k === 1 ? 26 : 22} anim="pop">
          <Tex tex={twice ? `2\\cdot ${fmtNum(h)}` : fmtNum(h)} />
        </Text>,
      );
    }
  }
  return <Frame svg={svg} labels={labels} />;
}

// =============================================================================================
// 1ג / 1ד scenes (their state is in src/videos/scenes/ch1.ts)
// =============================================================================================

// ---------------------------------------------------------------------------------------------
// Recursion chain: each term made from the one before
// ---------------------------------------------------------------------------------------------

function RecurChain({ item }: { item: SceneItem }) {
  const s = chainState(item.props, item.steps);
  const n = s.items.length;
  const two = item.props.rows === 2;
  const L = two ? 84 : 20;
  const pitch = (536 - L) / n;
  const box = Math.min(72, pitch - 34);
  const x = (i: number) => L + (i - 0.5) * pitch;
  const YA = two ? 150 : 170;
  const YB = 330;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const checked = new Map(s.checks.map((c) => [c.i, c]));

  if (two) {
    labels.push(
      <Text key="rowA" x={34} y={YA} t={item.t} role="muted" size={26}>
        <Tex tex="a_n" />
      </Text>,
    );
  }
  for (const sh of s.shown) {
    const it = s.items[sh.i - 1];
    const cx = x(sh.i);
    if (it.gap) {
      labels.push(
        <Text key={`g${sh.i}`} x={cx} y={YA} t={sh.t} delay={sh.delay} role="muted" size={30}>
          <Tex tex={it.tex} />
        </Text>,
      );
      continue;
    }
    const c = checked.get(sh.i);
    svg.push(<Box key={`b${sh.i}${c ? `@${c.t}` : ''}`} x={cx} y={YA} w={box} h={box} t={c ? c.t : sh.t} delay={c ? c.delay : sh.delay} role={it.name ? 'muted' : 'data'} state={c ? 'on' : undefined} />);
    labels.push(
      <Text key={`v${sh.i}`} x={cx} y={YA} t={sh.t} delay={sh.delay + 0.1} role={it.name ? 'text' : 'data'} size={it.name ? 30 : 26} anim="pop">
        <Tex tex={it.tex} />
      </Text>,
    );
    if (it.name)
      labels.push(
        <Text key={`n${sh.i}`} x={cx} y={YA + box / 2 + 22} t={sh.t} delay={sh.delay + 0.15} role="muted" size={22}>
          <Tex tex={it.name} />
        </Text>,
      );
    if (c)
      labels.push(
        <Text key={`c${sh.i}`} x={cx + (it.name ? 30 : box / 2 + 12)} y={YA + box / 2 + (it.name ? 22 : -4)} t={c.t} delay={c.delay + 0.1} role="accent" size={24} anim="pop">
          ✓
        </Text>,
      );
  }
  for (const a of s.arcs) {
    const geo = arc(x(a.i), x(a.i + 1), YA - box / 2 - 6, 26);
    const hi = a.hi !== undefined;
    const t = a.hi ?? a.t;
    const delay = hi ? 0 : a.delay;
    const role: Role = hi ? 'accent' : 'muted';
    svg.push(<Line key={`a${a.i}@${t}`} d={geo.path} t={t} delay={delay} role={role} width={hi ? 3.4 : 2.4} hi={hi} />);
    svg.push(<Line key={`ah${a.i}@${t}`} d={geo.head} t={t} delay={delay + 0.4} role={role} draw={false} width={hi ? 3.4 : 2.4} hi={hi} />);
    labels.push(
      <Text key={`al${a.i}@${t}`} x={geo.mid} y={geo.top - 18} t={t} delay={delay + 0.2} role={hi ? 'accent' : 'data'} size={hi ? 24 : 20}>
        <Tex tex={s.rule} />
      </Text>,
    );
  }
  for (const b of s.below)
    labels.push(
      <Text key={`be${b.i}@${b.t}`} x={x(b.i)} y={YA + box / 2 + 34} t={b.t} role={b.role} size={24} anim="pop">
        <Tex tex={b.tex} />
      </Text>,
    );

  // differences between neighbours, under the row; and the ratio between the differences
  if (s.diffs) {
    const D = YA + box / 2 + 52;
    s.diffs.labels.forEach((lab, k) => {
      const x1 = x(k + 1) + 8;
      const x2 = x(k + 2) - 8;
      svg.push(<Line key={`d${k}@${s.diffs!.t}`} d={`M ${x1} ${D - 9} V ${D} H ${x2} V ${D - 9}`} t={s.diffs!.t} delay={k * 0.45} role="accent" width={2.2} />);
      labels.push(
        <Text key={`dl${k}@${s.diffs!.t}`} x={(x1 + x2) / 2} y={D + 22} t={s.diffs!.t} delay={k * 0.45 + 0.25} role="accent" size={24} anim="pop">
          <Tex tex={lab} />
        </Text>,
      );
    });
    if (s.diffRatio) {
      const r = s.diffRatio;
      for (let k = 0; k + 1 < s.diffs.labels.length; k += 1) {
        const geo = arc((x(k + 1) + x(k + 2)) / 2 + 12, (x(k + 2) + x(k + 3)) / 2 - 12, D + 42, -16);
        svg.push(<Line key={`r${k}@${r.t}`} d={geo.path} t={r.t} delay={k * 0.4} role="result" width={2.4} />);
        svg.push(<Line key={`rh${k}@${r.t}`} d={geo.head} t={r.t} delay={k * 0.4 + 0.4} role="result" draw={false} width={2.4} />);
        labels.push(
          <Text key={`rl${k}@${r.t}`} x={geo.mid} y={geo.top + 20} t={r.t} delay={k * 0.4 + 0.25} role="result" size={22}>
            <Tex tex={r.label} />
          </Text>,
        );
      }
    }
  }

  // a second row: every term shifted (b_n = a_n − 3), with its own ratio
  if (s.shift) {
    const sh = s.shift;
    labels.push(
      <Text key="rowB" x={34} y={YB} t={sh.t} role="result" size={26}>
        <Tex tex={sh.name} />
      </Text>,
    );
    s.items.forEach((_, k) => {
      const cx = x(k + 1);
      const y1 = YA + box / 2 + 38;
      const y2 = YB - box / 2 - 8;
      const delay = k * 0.35;
      const c = checked.get(k + 1);
      svg.push(<Line key={`sa${k}`} d={`M ${cx} ${y1} V ${y2}`} t={sh.t} delay={delay} role="muted" width={2.2} />);
      svg.push(<Line key={`sah${k}`} d={arrowHead(cx, y1, cx, y2, 9)} t={sh.t} delay={delay + 0.35} role="muted" draw={false} width={2.2} />);
      labels.push(
        <Text key={`sal${k}`} x={cx + 22} y={(y1 + y2) / 2} t={sh.t} delay={delay + 0.2} role="muted" size={20}>
          <Tex tex={sh.by < 0 ? `-${-sh.by}` : `+${sh.by}`} />
        </Text>,
      );
      svg.push(<Box key={`sb${k}${c ? `@${c.t}` : ''}`} x={cx} y={YB} w={box} h={box} t={c ? c.t : sh.t} delay={c ? c.delay : delay + 0.4} role="result" state={c ? 'on' : undefined} />);
      labels.push(
        <Text key={`sv${k}`} x={cx} y={YB} t={sh.t} delay={delay + 0.5} role="result" size={30} anim="pop">
          {sh.values[k]}
        </Text>,
      );
    });
    if (s.ratio) {
      const r = s.ratio;
      for (let k = 0; k + 1 < n; k += 1) {
        const geo = arc(x(k + 1), x(k + 2), YB + box / 2 + 6, -18);
        svg.push(<Line key={`q${k}`} d={geo.path} t={r.t} delay={k * 0.4} role="result" width={2.4} />);
        svg.push(<Line key={`qh${k}`} d={geo.head} t={r.t} delay={k * 0.4 + 0.4} role="result" draw={false} width={2.4} />);
        labels.push(
          <Text key={`ql${k}`} x={geo.mid} y={geo.top + 20} t={r.t} delay={k * 0.4 + 0.25} role="result" size={22}>
            <Tex tex={r.label} />
          </Text>,
        );
      }
    }
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Sequence map: a sequence, and below it the sequence made from it term by term
// ---------------------------------------------------------------------------------------------

function SeqMap({ item }: { item: SceneItem }) {
  const s = seqMapState(item.steps);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const top = s.top;
  if (!top) return <Frame svg={svg} labels={labels} />;
  const n = top.values.length;
  const pitch = 500 / n;
  const x = (k: number) => 30 + (k + 0.5) * pitch;
  const Y1 = 150;
  const Y2 = 320;
  const BW = Math.min(96, pitch - 30);
  const BH = 64;
  const row = (r: { values: string[]; step?: string; t: number }, y: number, role: Role, start: number, below: boolean, tag: string) => {
    r.values.forEach((v, k) => {
      svg.push(<Box key={`${tag}b${k}@${r.t}`} x={x(k)} y={y} w={BW} h={BH} t={r.t} delay={start + k * 0.25} role={role} />);
      labels.push(
        <Text key={`${tag}v${k}@${r.t}`} x={x(k)} y={y} t={r.t} delay={start + k * 0.25 + 0.1} role={role} size={28} anim="pop">
          <Tex tex={v} />
        </Text>,
      );
    });
    if (r.step)
      for (let k = 0; k + 1 < n; k += 1) {
        const delay = start + n * 0.25 + k * 0.3;
        const geo = arc(x(k), x(k + 1), below ? y + BH / 2 + 6 : y - BH / 2 - 6, below ? -20 : 22);
        svg.push(<Line key={`${tag}a${k}@${r.t}`} d={geo.path} t={r.t} delay={delay} role={role} width={2.4} />);
        svg.push(<Line key={`${tag}ah${k}@${r.t}`} d={geo.head} t={r.t} delay={delay + 0.4} role={role} draw={false} width={2.4} />);
        labels.push(
          <Text key={`${tag}al${k}@${r.t}`} x={geo.mid} y={below ? geo.top + 22 : geo.top - 18} t={r.t} delay={delay + 0.25} role={role} size={24}>
            <Tex tex={r.step} />
          </Text>,
        );
      }
  };
  row(top, Y1, 'data', 0, false, 't');
  if (s.map) {
    const m = s.map;
    for (let k = 0; k < n; k += 1) {
      const y1 = Y1 + BH / 2 + 10;
      const y2 = Y2 - BH / 2 - 10;
      svg.push(<Line key={`m${k}@${m.t}`} d={`M ${x(k)} ${y1} V ${y2}`} t={m.t} delay={k * 0.25} role="muted" width={2.2} />);
      svg.push(<Line key={`mh${k}@${m.t}`} d={arrowHead(x(k), y1, x(k), y2, 9)} t={m.t} delay={k * 0.25 + 0.35} role="muted" draw={false} width={2.2} />);
      labels.push(
        <Text key={`ml${k}@${m.t}`} x={x(k) + 12} y={(y1 + y2) / 2} t={m.t} delay={k * 0.25 + 0.2} role="muted" size={22}>
          <span style={{ display: 'inline-block', transform: 'translateX(50%)' }}>
            <Tex tex={m.label} />
          </span>
        </Text>,
      );
    }
    row(m, Y2, 'accent', 0.5, true, 'm');
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Skip rule: the rule for n and for n+1 share a term, which cancels
// ---------------------------------------------------------------------------------------------

const SKIP_X = [130, 280, 430];
const SKIP_NAMES = ['a_n', 'a_{n+1}', 'a_{n+2}'];

function SkipRule({ item }: { item: SceneItem }) {
  const s = skipRuleState(item.steps);
  const first = String(item.props.first ?? '');
  const second = String(item.props.second ?? '');
  const jump = String(item.props.jump ?? '');
  const Y = 250;
  const BW = 112;
  const BH = 64;
  const gone = s.cancel !== undefined;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];

  SKIP_X.forEach((cx, k) => {
    svg.push(<Box key={`b${k}`} x={cx} y={Y} w={BW} h={BH} t={item.t} delay={k * 0.15} role={k === 1 ? (gone ? 'error' : 'muted') : gone ? 'result' : 'muted'} state={k === 1 && gone ? 'off' : undefined} />);
    labels.push(
      <Text key={`n${k}`} x={cx} y={Y} t={item.t} delay={k * 0.15 + 0.1} role={k === 1 && gone ? 'muted' : 'data'} size={28}>
        <Tex tex={SKIP_NAMES[k]} />
      </Text>,
    );
  });
  if (s.first !== undefined) {
    const y = Y + BH / 2 + 12;
    svg.push(<Line key="f" d={`M ${SKIP_X[0] - BW / 2} ${y} V ${y + 12} H ${SKIP_X[1] + BW / 2} V ${y}`} t={s.first} role={gone ? 'muted' : 'data'} width={2.5} />);
    labels.push(
      <Text key="fl" x={(SKIP_X[0] + SKIP_X[1]) / 2} y={y + 42} t={s.first} delay={0.3} role={gone ? 'muted' : 'data'} size={24}>
        <Tex tex={first} />
      </Text>,
    );
  }
  if (s.second !== undefined) {
    const y = 96;
    svg.push(<Line key="s" d={`M ${SKIP_X[1] - BW / 2} ${y + 22} V ${y} H ${SKIP_X[2] + BW / 2} V ${y + 22}`} t={s.second} role={gone ? 'muted' : 'data'} width={2.5} />);
    labels.push(
      <Text key="sl" x={(SKIP_X[1] + SKIP_X[2]) / 2} y={y - 28} t={s.second} delay={0.3} role={gone ? 'muted' : 'data'} size={24}>
        <Tex tex={second} />
      </Text>,
    );
  }
  if (s.cancel !== undefined) {
    const t = s.cancel;
    const cx = SKIP_X[1];
    svg.push(<Line key="x1" d={`M ${cx - 40} ${Y - 26} L ${cx + 40} ${Y + 26}`} t={t} role="error" width={3.5} />);
    svg.push(<Line key="x2" d={`M ${cx + 40} ${Y - 26} L ${cx - 40} ${Y + 26}`} t={t} delay={0.15} role="error" width={3.5} />);
    const geo = arc(SKIP_X[0], SKIP_X[2], Y - BH / 2 - 4, 46);
    svg.push(<Line key="j" d={geo.path} t={t} delay={0.6} role="result" width={3.2} hi />);
    svg.push(<Line key="jh" d={geo.head} t={t} delay={1.0} role="result" draw={false} width={3.2} hi />);
    labels.push(
      <Text key="jl" x={geo.mid} y={geo.top - 22} t={t} delay={0.9} role="result" size={32} anim="pop">
        <Tex tex={jump} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Beads: two interleaved chains
// ---------------------------------------------------------------------------------------------

function Bead({ x, y, r, t, delay = 0, role }: { x: number; y: number; r: number; t: number; delay?: number; role: Role }) {
  const style = useEntrance(t, delay);
  return <circle cx={x} cy={y} r={r} className="vb-ch1-bead vb-a-pop" data-role={role} style={style} />;
}

function Beads({ item }: { item: SceneItem }) {
  const s = beadsState(item.props, item.steps);
  const n = s.count;
  const x = (k: number) => 70 + (k - 1) * ((490 - 70) / (n - 1));
  const YO = 150;
  const YE = 290;
  const y = (k: number) => (k % 2 ? YO : YE);
  const R = 28;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const roleOfBead = (k: number): Role => (k % 2 ? (s.odd ? 'data' : 'muted') : s.even ? 'accent' : 'muted');

  // the order of the sequence: a zigzag through all the beads
  for (let k = 1; k < n; k += 1) {
    const pair = k % 2 === 1 ? s.pairs.find((p) => p.j === (k - 1) / 2) : undefined;
    svg.push(<Line key={`z${k}${pair ? 'p' : ''}`} d={`M ${x(k)} ${y(k)} L ${x(k + 1)} ${y(k + 1)}`} t={pair ? pair.t : item.t} delay={pair ? 0 : k * 0.25} role={pair ? 'result' : 'muted'} dashed={!pair} width={pair ? 4 : 2} hi={!!pair} />);
  }
  const chain = (start: number, c: { label: string; t: number }, role: Role, yy: number, below: boolean) => {
    for (let k = start; k + 2 <= n; k += 2) {
      const x1 = x(k);
      const x2 = x(k + 2);
      const delay = ((k - start) / 2) * 0.45;
      svg.push(<Line key={`c${k}`} d={`M ${x1} ${yy} Q ${(x1 + x2) / 2} ${yy + 22} ${x2} ${yy}`} t={c.t} delay={delay} role={role} width={3.5} />);
      labels.push(
        <Text key={`cl${k}`} x={(x1 + x2) / 2} y={below ? yy + 40 : yy - 26} t={c.t} delay={delay + 0.3} role={role} size={24}>
          <Tex tex={c.label} />
        </Text>,
      );
    }
  };
  if (s.odd) chain(1, s.odd, 'data', YO, false);
  if (s.even) chain(2, s.even, 'accent', YE, true);
  for (let k = 1; k <= n; k += 1) {
    svg.push(<Bead key={`b${k}`} x={x(k)} y={y(k)} r={R} t={item.t} delay={k * 0.25} role={roleOfBead(k)} />);
    labels.push(
      <Text key={`n${k}`} x={x(k)} y={k % 2 ? YO - R - 20 : YE + R + 20} t={item.t} delay={k * 0.25 + 0.1} role="muted" size={22}>
        <Tex tex={`a_{${k}}`} />
      </Text>,
    );
    const v = s.values.get(k);
    if (v)
      labels.push(
        <Text key={`v${k}@${v.t}`} x={x(k)} y={y(k)} t={v.t} delay={v.delay} role="text" size={26} anim="pop">
          {v.value}
        </Text>,
      );
  }
  if (s.pairs.length) {
    const YS = 408;
    const mid = (j: number) => (x(2 * j + 1) + x(2 * j + 2)) / 2;
    for (const p of s.pairs)
      labels.push(
        <Text key={`ps${p.j}`} x={mid(p.j)} y={YS} t={p.t} delay={0.3} role="result" size={28} anim="pop">
          {p.sum}
        </Text>,
      );
    if (s.pairGap) {
      const g = s.pairGap;
      for (let j = 0; j + 1 < s.pairs.length; j += 1) {
        const geo = arc(mid(j) + 26, mid(j + 1) - 26, YS - 16, 12);
        svg.push(<Line key={`pa${j}`} d={geo.path} t={g.t} delay={j * 0.35} role="result" width={2.2} />);
        svg.push(<Line key={`pah${j}`} d={geo.head} t={g.t} delay={j * 0.35 + 0.4} role="result" draw={false} width={2.2} />);
        labels.push(
          <Text key={`pal${j}`} x={geo.mid} y={geo.top - 14} t={g.t} delay={j * 0.35 + 0.25} role="result" size={20}>
            <Tex tex={g.label} />
          </Text>,
        );
      }
    }
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Dominoes
// ---------------------------------------------------------------------------------------------

const DOMINO_W = 18;
const DOMINO_H = 124;

function Domino({ x, ground, t, delay = 0, role, rot }: { x: number; ground: number; t: number; delay?: number; role: Role; rot?: number }) {
  const style = useEntrance(t, delay);
  const left = x - DOMINO_W / 2;
  const top = ground - DOMINO_H;
  return (
    <g className={`vb-ch1-domino ${rot === undefined ? 'vb-a-fade' : 'vb-ch1-fall'}`} data-role={role} style={{ ...style, ['--rot' as string]: `${rot ?? 0}deg` }}>
      <rect x={left} y={top} width={DOMINO_W} height={DOMINO_H} rx={3} />
      <line x1={left + 3} x2={left + DOMINO_W - 3} y1={top + DOMINO_H / 2} y2={top + DOMINO_H / 2} />
      <circle cx={x} cy={top + DOMINO_H / 4} r={2.6} />
      <circle cx={x} cy={top + (3 * DOMINO_H) / 4} r={2.6} />
    </g>
  );
}

function Dominoes({ item }: { item: SceneItem }) {
  const s = dominoesState(item.props, item.steps);
  const n = s.labels.length;
  const pitch = Math.min(70, 500 / n);
  const x = (k: number) => W / 2 + (k - (n + 1) / 2) * pitch;
  const G = 300;
  const rot = (Math.asin(Math.min(0.9, (pitch - DOMINO_W) / DOMINO_H)) * 180) / Math.PI;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const knocked = new Map<number, number>();
  for (const k of s.knocks) {
    knocked.set(k.i, k.t);
    knocked.set(k.i + 1, k.t);
  }

  svg.push(<Line key="ground" d={`M ${x(1) - pitch / 2 - 10} ${G} H ${x(n) + pitch / 2 + 10}`} t={item.t} role="muted" width={2.5} />);
  s.labels.forEach((tex, j) => {
    const k = j + 1;
    if (isGap(tex)) {
      labels.push(
        <Text key={`g${k}`} x={x(k)} y={G - 36} t={item.t} delay={0.2 + j * 0.06} role="muted" size={30}>
          <Tex tex={tex} />
        </Text>,
      );
      return;
    }
    const fall = s.falls.get(k);
    const kt = knocked.get(k);
    const role: Role = fall ? fall.role : kt !== undefined ? 'accent' : 'text';
    svg.push(<Domino key={`d${k}${fall ? `@${fall.t}` : ''}`} x={x(k)} ground={G} t={fall ? fall.t : item.t} delay={fall ? fall.delay : 0.2 + j * 0.06} role={role} rot={fall ? rot : undefined} />);
    labels.push(
      <Text key={`l${k}`} x={x(k)} y={G + 26} t={item.t} delay={0.3 + j * 0.06} role={fall || kt !== undefined ? role : 'muted'} size={22}>
        <Tex tex={tex} />
      </Text>,
    );
  });
  for (const k of s.knocks) {
    const geo = arc(x(k.i), x(k.i + 1), G - DOMINO_H - 12, 24);
    svg.push(<Line key={`k${k.i}@${k.t}`} d={geo.path} t={k.t} role="accent" width={3} hi />);
    svg.push(<Line key={`kh${k.i}@${k.t}`} d={geo.head} t={k.t} delay={0.4} role="accent" draw={false} width={3} hi />);
  }
  for (const tag of s.tags) {
    const base = tag.place === 'base';
    labels.push(
      <Text key={`t${tag.i}${tag.place}@${tag.t}`} x={base ? x(tag.i) : (x(tag.i) + x(tag.i + 1)) / 2} y={base ? G + 64 : G - DOMINO_H - 12 - 24 - 28} t={tag.t} role={tag.role} size={24} anim="pop">
        <RichText text={tag.text} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Odd numbers as L-shaped layers of a square
// ---------------------------------------------------------------------------------------------

function OddSquare({ item }: { item: SceneItem }) {
  const s = oddSquareState(item.props, item.steps);
  const C = Math.min(66, 300 / s.n);
  const X0 = W / 2 - (s.n * C) / 2;
  const YB = 412;
  const cx = (c: number) => X0 + c * C + C / 2;
  const cy = (r: number) => YB - r * C - C / 2;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const block = s.block;
  const k = block?.k ?? 0;
  const layers = [...s.layers];
  if (s.last !== undefined && block && !layers.some((l) => l.m === k + 1)) layers.push({ m: k + 1, t: s.last, delay: 0 });

  for (const l of layers) {
    const inBlock = block !== undefined && l.m <= k;
    const isLast = s.last !== undefined && l.m === k + 1;
    const role: Role = isLast ? 'result' : l.m % 2 ? 'data' : 'text';
    layerCells(l.m).forEach(([c, r], j) =>
      svg.push(
        <Box
          key={`c${l.m}:${j}${isLast ? 'L' : ''}`}
          x={cx(c)}
          y={cy(r)}
          w={C - 6}
          h={C - 6}
          t={isLast ? s.last! : l.t}
          delay={isLast ? j * 0.05 : l.delay + j * 0.04}
          role={role}
          state={inBlock ? 'off' : undefined}
        />,
      ),
    );
    if (!inBlock && !isLast)
      labels.push(
        <Text key={`m${l.m}`} x={cx(l.m - 1)} y={cy(l.m - 1)} t={l.t} delay={l.delay + 0.3} role={role} size={24} anim="pop">
          {2 * l.m - 1}
        </Text>,
      );
  }
  // the sum so far, over the square
  const shown = s.layers.length;
  let caption = '';
  let capT = s.layers[s.layers.length - 1]?.t ?? item.t;
  if (shown) caption = `${Array.from({ length: shown }, (_, j) => 2 * j + 1).join(' + ')} = ${shown}^2`;
  if (block) {
    const side = k * C;
    svg.push(<Box key="blk" x={X0 + side / 2} y={YB - side / 2} w={side + 4} h={side + 4} t={block.t} role="accent" />);
    labels.push(
      <Text key="blkl" x={X0 + side / 2} y={YB - side / 2} t={block.t} delay={0.3} role="accent" size={48} anim="pop">
        <Tex tex="k^2" />
      </Text>,
    );
    caption = '1 + 3 + \\cdots + (2k-1) = k^2';
    capT = block.t;
  }
  if (s.last !== undefined && block) {
    const t = s.last;
    labels.push(
      <Text key="armT" x={X0 + (k * C) / 2} y={YB - (k + 1) * C - 22} t={t} delay={0.4} role="result" size={26}>
        <Tex tex="k" />
      </Text>,
      <Text key="armR" x={X0 + (k + 1) * C + 22} y={YB - (k * C) / 2} t={t} delay={0.5} role="result" size={26}>
        <Tex tex="k" />
      </Text>,
      <Text key="armC" x={cx(k)} y={cy(k)} t={t} delay={0.6} role="result" size={26}>
        1
      </Text>,
    );
    caption = 'k^2 + (2k+1)';
    capT = t;
  }
  if (s.whole !== undefined && block) {
    const side = (k + 1) * C;
    svg.push(<Box key="whole" x={X0 + side / 2} y={YB - side / 2} w={side + 14} h={side + 14} t={s.whole} role="result" />);
    caption = 'k^2 + 2k + 1 = (k+1)^2';
    capT = s.whole;
  }
  if (caption)
    labels.push(
      <Text key={`cap@${capT}`} x={W / 2} y={44} t={capT} delay={0.2} role={s.whole !== undefined ? 'result' : 'text'} size={30} anim="pop">
        <Tex tex={caption} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Divisibility blocks: the expression as a bar, rebuilt from the assumption's part and the rest
// ---------------------------------------------------------------------------------------------

function DivBlocks({ item }: { item: SceneItem }) {
  const s = divBlocksState(item.props, item.steps);
  const total = s.groups.reduce((a, g) => a + g.count * g.w, 0);
  const X0 = W / 2 - total / 2;
  const Y1 = 120;
  const Y2 = 250;
  const BH = 62;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const roles = (Array.isArray(item.props.groups) ? item.props.groups : []).map((g: Record<string, unknown>) => (typeof g.role === 'string' ? (g.role as Role) : 'data'));

  svg.push(<Box key="whole" x={W / 2} y={Y1} w={total} h={BH} t={item.t} role="text" />);
  labels.push(
    <Text key="wl" x={W / 2} y={Y1} t={item.t} delay={0.2} role="text" size={28}>
      <Tex tex={s.whole} />
    </Text>,
  );
  for (const gx of [X0, X0 + total]) svg.push(<Line key={`guide${gx}`} d={`M ${gx} ${Y1 + BH / 2 + 6} V ${Y2 - BH / 2 - 6}`} t={item.t} delay={0.4} role="muted" dashed width={2} />);

  let left = X0;
  s.groups.forEach((g, gi) => {
    const shown = s.shown.find((x) => x.g === gi + 1);
    const width = g.count * g.w;
    const start = left;
    left += width;
    if (!shown) {
      // a hole the size of the missing part
      if (s.shown.length)
        svg.push(<Box key={`hole${gi}`} x={start + width / 2} y={Y2} w={width - 4} h={BH} t={s.shown[s.shown.length - 1].t} delay={1} role="muted" dashed />);
      return;
    }
    const role: Role = s.check ? 'accent' : roles[gi];
    const several = g.count > 1;
    for (let j = 0; j < g.count; j += 1) {
      const px = start + j * g.w + g.w / 2;
      svg.push(<Box key={`p${gi}:${j}`} x={px} y={Y2} w={g.w - 4} h={BH} t={shown.t} delay={j * 0.12} role={roles[gi]} state={s.check ? 'on' : undefined} />);
      if (!several)
        labels.push(
          <Text key={`pl${gi}:${j}`} x={px} y={Y2} t={shown.t} delay={0.1} role={role} size={26} anim="pop">
            <Tex tex={g.tex} />
          </Text>,
        );
    }
    // under the group: its label from the start, or what it equals once the brace step comes
    const brace = s.braces.find((b) => b.g === gi + 1);
    const under = brace && g.brace ? { tex: g.brace, t: brace.t, delay: 0.1 } : g.label ? { tex: g.label, t: shown.t, delay: g.count * 0.12 + 0.3 } : undefined;
    if (under) {
      const y = Y2 + BH / 2 + 12;
      svg.push(<Line key={`br${gi}`} d={`M ${start + 4} ${y} V ${y + 10} H ${start + width - 4} V ${y}`} t={g.label ? shown.t : under.t} delay={g.label ? g.count * 0.12 + 0.1 : 0} role={role} width={2.4} />);
      labels.push(
        <Text key={`brl${gi}@${under.t}`} x={start + width / 2} y={y + 36} t={under.t} delay={under.delay} role={role} size={26} anim="pop">
          <Tex tex={under.tex} />
        </Text>,
      );
    }
  });
  if (s.check)
    labels.push(
      <Text key="chk" x={W / 2} y={Y2 + BH / 2 + 110} t={s.check.t} delay={0.3} role="accent" size={28} anim="pop">
        <RichText text={`✓ ${s.check.text}`} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

const renderers: Record<string, SceneRenderer> = {
  numberLine: NumberLine,
  slots: Slots,
  gaussPairs: GaussPairs,
  termRow: TermRow,
  termBars: TermBars,
  shiftSum: ShiftSum,
  halves: Halves,
  bounce: Bounce,
  recurChain: RecurChain,
  seqMap: SeqMap,
  skipRule: SkipRule,
  beads: Beads,
  dominoes: Dominoes,
  oddSquare: OddSquare,
  divBlocks: DivBlocks,
};
export default renderers;
