/**
 * Chapter 2 scenes (probability): a die with events and a probability scale, Venn pictures, a
 * two-stage probability tree, a bag of balls, alternating throws as a geometric series, a two-way
 * table, 1000 people tested for a disease, the big binary tree, Bernoulli paths, binomial bars and
 * "at least once" against n. Each is a pure picture of its state (src/videos/scenes/ch2.ts).
 */
import type { CSSProperties, ReactNode } from 'react';
import type { Role } from '../../storyboard.ts';
import {
  ALTERNATE_ROUNDS,
  alternateState,
  atLeastState,
  bagCounts,
  ballBagState,
  bernoulliRowsState,
  binomBarsState,
  binomPmf,
  dieState,
  fanState,
  fmtProb,
  ICON_COLS,
  iconGroups,
  iconState,
  probTreeState,
  tableState,
  vennState,
  type BallColor,
  type TreeNode,
} from '../../scenes/ch2.ts';
import { RichText, Tex, useEntrance } from '../kit.tsx';
import type { SceneItem } from '../model.ts';
import { Bar, Box, Dot, Frame, Line, Text, W, window2d, type SceneRenderer } from '../sceneKit.tsx';
import './ch2.css';

// ---------------------------------------------------------------------------------------------
// Small pieces of our own
// ---------------------------------------------------------------------------------------------

/** A filled shape (any role), fading in; `dim` fades its fill (kept mounted, so it transitions). */
function Fill({ d, t, delay = 0, role, opacity, evenodd, className }: { d: string; t: number; delay?: number; role: Role; opacity: number; evenodd?: boolean; className?: string }) {
  const style = useEntrance(t, delay);
  return <path d={d} className={`vb-area vb-a-fade vb-ch2-fill${className ? ` ${className}` : ''}`} data-role={role} style={{ ...style, fillOpacity: opacity, fillRule: evenodd ? 'evenodd' : undefined }} />;
}

/** A ball that pops in, or slides in from (fromX, fromY). */
function Ball({ x, y, r, t, delay = 0, role, from, ring }: { x: number; y: number; r: number; t: number; delay?: number; role: Role; from?: { x: number; y: number }; ring?: boolean }) {
  const style = useEntrance(t, delay);
  const vars = from ? ({ '--dx': `${from.x - x}px`, '--dy': `${from.y - y}px` } as CSSProperties) : undefined;
  return <circle cx={x} cy={y} r={r} className={`vb-dot vb-ch2-ball ${from ? 'vb-a-move' : 'vb-a-pop'}`} data-role={role} data-ring={ring || undefined} style={{ ...style, ...vars }} />;
}

/** A red X (a miss, or a value out of range). */
function Cross({ x, y, s, t, delay = 0, role = 'error', width = 3.5 }: { x: number; y: number; s: number; t: number; delay?: number; role?: Role; width?: number }) {
  return (
    <>
      <Line d={`M ${x - s} ${y - s} L ${x + s} ${y + s}`} t={t} delay={delay} role={role} width={width} />
      <Line d={`M ${x + s} ${y - s} L ${x - s} ${y + s}`} t={t} delay={delay + 0.12} role={role} width={width} />
    </>
  );
}

const circle = (cx: number, cy: number, r: number) => `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
const ballRole = (c: BallColor): Role => (c === 'red' ? 'error' : 'data');

// ---------------------------------------------------------------------------------------------
// Die
// ---------------------------------------------------------------------------------------------

const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

function DieEvents({ item }: { item: SceneItem }) {
  const s = dieState(item.steps);
  const fx = (f: number) => 80 + (f - 1) * 80;
  const FY = 92;
  const SY = 360;
  const sx = (v: number) => 90 + v * 340;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  if (s.faces !== undefined) {
    for (let f = 1; f <= 6; f += 1) {
      const delay = (f - 1) * 0.12;
      svg.push(<Box key={`f${f}`} x={fx(f)} y={FY} w={62} h={62} t={s.faces} delay={delay} role="text" />);
      PIPS[f].forEach(([dx, dy], k) => svg.push(<Dot key={`p${f}:${k}`} x={fx(f) + dx * 17} y={FY + dy * 17} r={5.5} t={s.faces!} delay={delay + 0.15} role="text" />));
    }
  }
  for (const e of s.events) {
    const y = 150 + e.row * 38;
    labels.push(
      <Text key={`en${e.name}@${e.t}`} x={26} y={y} t={e.t} role={e.role} size={28}>
        <Tex tex={e.name} />
      </Text>,
    );
    e.set.forEach((f, k) => svg.push(<Line key={`e${e.name}@${e.t}:${f}`} d={`M ${fx(f) - 27} ${y} H ${fx(f) + 27}`} t={e.t} delay={0.1 + k * 0.15} role={e.role} width={12} />));
  }
  if (s.both)
    s.both.set.forEach((f, k) => svg.push(<Box key={`b${f}@${s.both!.t}`} x={fx(f)} y={FY + 30 + s.events.length * 19} w={74} h={146 + s.events.length * 38} t={s.both!.t} delay={k * 0.2} role="result" />));
  if (s.caption)
    labels.push(
      <Text key={`cap${s.caption.t}`} x={W / 2} y={s.events.length > 1 ? 314 : 245} t={s.caption.t} role="result" size={32} anim="pop">
        <RichText text={s.caption.text} />
      </Text>,
    );
  if (s.scale !== undefined) {
    svg.push(<Line key="axis" d={`M ${sx(0)} ${SY} H ${sx(1)}`} t={s.scale} role="muted" width={3} />);
    for (const v of [0, 0.5, 1]) svg.push(<Line key={`tk${v}`} d={`M ${sx(v)} ${SY - 9} V ${SY + 9}`} t={s.scale} delay={0.3} draw={false} role="muted" width={2.5} />);
    labels.push(
      <Text key="t0" x={sx(0)} y={SY + 28} t={s.scale} delay={0.3} role="muted" size={22}>
        0
      </Text>,
      <Text key="t1" x={sx(1)} y={SY + 28} t={s.scale} delay={0.3} role="muted" size={22}>
        1
      </Text>,
    );
  }
  s.marks.forEach((m, i) => {
    const out = m.value > 1 || m.value < 0;
    const x = sx(m.value);
    if (out) svg.push(<Line key={`mo${i}`} d={`M ${sx(m.value > 1 ? 1 : 0)} ${SY} H ${x}`} t={m.t} role="error" dashed width={2.5} />);
    svg.push(<Dot key={`md${i}`} x={x} y={SY} r={9} t={m.t} delay={0.1} role={m.role} />);
    if (out) svg.push(<Cross key={`mx${i}`} x={x} y={SY} s={16} t={m.t} delay={0.45} />);
    labels.push(
      <Text key={`ml${i}`} x={x} y={m.below ? SY + 58 : SY - 34} t={m.t} delay={0.15} role={m.role} size={m.below ? 22 : 26} anim="pop">
        <RichText text={m.label} />
      </Text>,
    );
  });
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Venn
// ---------------------------------------------------------------------------------------------

const VENN = { left: 30, top: 40, right: 530, bottom: 400, cy: 225 } as const;
const RECT = `M ${VENN.left} ${VENN.top} H ${VENN.right} V ${VENN.bottom} H ${VENN.left} Z`;

function lens(x1: number, x2: number, cy: number, r: number) {
  const mx = (x1 + x2) / 2;
  const h = Math.sqrt(r * r - ((x2 - x1) / 2) ** 2);
  return `M ${mx} ${cy - h} A ${r} ${r} 0 0 1 ${mx} ${cy + h} A ${r} ${r} 0 0 1 ${mx} ${cy - h} Z`;
}

function VennSets({ item }: { item: SceneItem }) {
  const s = vennState(item.props, item.steps);
  const apart = s.apart !== undefined;
  const r = apart ? 105 : 115;
  const ax = !s.two ? 280 : apart ? 150 : 215;
  const bx = apart ? 410 : 345;
  const cy = VENN.cy;
  const ct = apart ? s.apart! : undefined;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const t0 = s.space ?? item.t;

  if (s.notA !== undefined) {
    svg.push(<Fill key="notA" d={`${RECT} ${circle(ax, cy, r)}`} evenodd t={s.notA} role="accent" opacity={0.22} />);
    labels.push(
      <Text key="notAl" x={455} y={370} t={s.notA} delay={0.2} role="accent" size={28} anim="pop">
        <RichText text="לא $A$" />
      </Text>,
    );
  }
  if (s.shadeA !== undefined && !apart) svg.push(<Fill key="sA" d={circle(ax, cy, r)} t={s.shadeA} role="data" opacity={0.26} />);
  if (s.shadeB !== undefined && !apart) svg.push(<Fill key="sB" d={circle(bx, cy, r)} t={s.shadeB} role="accent" opacity={0.26} />);
  if (s.two && !apart && s.twice !== undefined) {
    const minus = s.minus !== undefined;
    svg.push(<Fill key={`tw${minus}`} d={lens(ax, bx, cy, r)} t={minus ? s.minus! : s.twice} role={minus ? 'result' : 'error'} opacity={minus ? 0.3 : 0.5} />);
    labels.push(
      <Text key={`twl${minus}`} x={(ax + bx) / 2} y={cy} t={minus ? s.minus! : s.twice} delay={0.15} role={minus ? 'result' : 'error'} size={22} anim="pop">
        {minus ? 'פעם אחת' : 'פעמיים'}
      </Text>,
    );
  }
  if (s.space !== undefined) {
    svg.push(<Line key="rect" d={RECT} t={s.space} role="muted" width={2.5} />);
    labels.push(
      <Text key="omega" x={448} y={66} t={s.space} delay={0.4} role="muted" size={22}>
        מרחב המדגם
      </Text>,
    );
  }
  if (s.a !== undefined) {
    const t = ct ?? s.a;
    svg.push(<Line key={`A${apart}`} d={circle(ax, cy, r)} t={t} role="data" width={3.5} hi={s.given !== undefined ? false : undefined} />);
    labels.push(
      <Text key={`Al${apart}`} x={ax - (s.two ? 52 : 0)} y={cy - r + 34} t={t} delay={0.3} role="data" size={32}>
        <Tex tex="A" />
      </Text>,
    );
  }
  if (s.b !== undefined) {
    const t = ct ?? s.b;
    svg.push(<Line key={`B${apart}`} d={circle(bx, cy, r)} t={t} role={s.given !== undefined ? 'result' : 'accent'} width={s.given !== undefined ? 5 : 3.5} />);
    labels.push(
      <Text key={`Bl${apart}`} x={bx + 52} y={cy - r + 34} t={t} delay={0.3} role={s.given !== undefined ? 'result' : 'accent'} size={32}>
        <Tex tex="B" />
      </Text>,
    );
  }
  if (apart)
    labels.push(
      <Text key="empty" x={W / 2} y={372} t={s.apart!} delay={0.8} role="result" size={30} anim="pop">
        <Tex tex="A \cap B = \emptyset" />
      </Text>,
    );
  if (s.given !== undefined && s.two && !apart) {
    svg.push(<Fill key="dim" d={`${RECT} ${circle(bx, cy, r)}`} evenodd t={s.given} role="text" opacity={0.75} className="vb-ch2-dim" />);
    labels.push(
      <Text key="world" x={W / 2} y={386} t={s.given} delay={0.3} role="result" size={26} anim="pop">
        <RichText text="העולם החדש: רק $B$" />
      </Text>,
    );
  }
  if (s.lens !== undefined && s.two && !apart) {
    svg.push(<Fill key="lens" d={lens(ax, bx, cy, r)} t={s.lens} role="result" opacity={0.55} />);
    labels.push(
      <Text key="lensl" x={(ax + bx) / 2} y={cy} t={s.lens} delay={0.2} role="text" size={24} anim="pop">
        <Tex tex="A \cap B" />
      </Text>,
    );
  }
  void t0;
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Probability tree
// ---------------------------------------------------------------------------------------------

function ProbTree({ item }: { item: SceneItem }) {
  const s = probTreeState(item.props, item.steps);
  const byKey = new Map(s.nodes.map((n) => [n.key, n]));
  const lit = new Map<string, { role: Role; t: number }>();
  for (const p of s.paths) {
    lit.set(p.key, { role: p.role, t: p.t });
    const parent = byKey.get(p.key)?.parent;
    if (parent) lit.set(parent, { role: p.role, t: p.t });
  }
  const givenSet = new Set<string>();
  for (const k of s.given?.keys ?? []) {
    givenSet.add(k);
    const parent = byKey.get(k)?.parent;
    if (parent) givenSet.add(parent);
  }
  const dimmed = (n: TreeNode) => s.given !== undefined && !givenSet.has(n.key);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];

  svg.push(<Dot key="root" x={s.root.x} y={s.root.y} r={7} t={item.t} role="muted" />);
  for (const n of s.nodes) {
    const g = s.grown[n.key];
    if (!g) continue;
    const parent = n.parent ? byKey.get(n.parent)! : undefined;
    const px = parent ? parent.x : s.root.x;
    const py = parent ? parent.y + 20 : s.root.y + 8;
    const cy = n.y - 20;
    const on = lit.get(n.key);
    const dim = dimmed(n);
    const lineRole: Role = dim ? 'muted' : on ? on.role : 'text';
    svg.push(<Line key={`br${n.key}`} d={`M ${px} ${py} L ${n.x} ${cy}`} t={g.t} delay={g.delay} role={lineRole} width={on && !dim ? 4.5 : 2.5} hi={!!on && !dim} />);
    const mx = (px + n.x) / 2;
    const my = (py + cy) / 2;
    const side = n.x < px - 1 ? -1 : n.x > px + 1 ? 1 : 1;
    const off = n.depth === 1 ? 40 : n.x === px ? 44 : 32;
    labels.push(
      <Text key={`bp${n.key}`} x={mx + side * off} y={my - (n.depth === 1 ? 8 : 0)} t={g.t} delay={g.delay + 0.35} role={dim ? 'muted' : 'data'} size={24}>
        <Tex tex={n.p} />
      </Text>,
      <Text key={`nl${n.key}`} x={n.x} y={n.y} t={g.t} delay={g.delay + 0.45} role={dim ? 'muted' : n.role} size={24}>
        <RichText text={n.label} />
      </Text>,
    );
  }
  for (const p of s.paths) {
    const n = byKey.get(p.key);
    if (!n || !p.value) continue;
    labels.push(
      <Text key={`pv${p.key}@${p.t}`} x={n.x} y={n.y + 46} t={p.t} delay={0.3} role={dimmed(n) ? 'muted' : p.role} size={25} anim="pop">
        <Tex tex={p.value} />
      </Text>,
    );
  }
  if (s.sum) {
    const xs = s.sum.keys.map((k) => byKey.get(k)?.x).filter((x): x is number => x !== undefined);
    if (xs.length) {
      const x1 = Math.min(...xs) - 48;
      const x2 = Math.max(...xs) + 48;
      const y = 374;
      svg.push(<Line key={`sum${s.sum.t}`} d={`M ${x1} ${y - 10} V ${y} H ${x2} V ${y - 10}`} t={s.sum.t} role={s.sum.role} width={2.5} />);
      if (s.sum.text)
        labels.push(
          <Text key={`sumt${s.sum.t}`} x={Math.min(Math.max((x1 + x2) / 2, 140), W - 140)} y={y + 32} t={s.sum.t} delay={0.35} role={s.sum.role} size={26} anim="pop">
            <RichText text={s.sum.text} />
          </Text>,
        );
    }
  }
  for (const c of s.checks) {
    const node = c.node ? byKey.get(c.node) : undefined;
    const x = node ? node.x : s.root.x;
    const y = node ? node.y + 100 : s.root.y + 68;
    labels.push(
      <Text key={`ck${c.node}@${c.t}`} x={x} y={y} t={c.t} role="accent" size={22} anim="pop">
        <Tex tex="\Sigma = 1" />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Ball bag
// ---------------------------------------------------------------------------------------------

const BAG = { r: 23, slotY: 250 } as const;
const homeOf = (i: number) => ({ x: 100 + (i % 4) * 60, y: 362 - Math.floor(i / 4) * 56 });
const slotOf = (k: number) => ({ x: 420 + k * 82, y: BAG.slotY });

function BallBag({ item }: { item: SceneItem }) {
  const s = ballBagState(item.props, item.steps);
  const t0 = s.shown ?? item.t;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  svg.push(<Line key="bag" d="M 46 150 L 62 392 Q 64 414 86 414 L 294 414 Q 316 414 318 392 L 334 150" t={item.t} role="muted" width={3} />);
  if (s.shown === undefined) return <Frame svg={svg} labels={labels} />;

  const out = new Map(s.draws.filter((d) => d.back === undefined).map((d) => [d.index, d]));
  s.colors.forEach((c, i) => {
    const home = homeOf(i);
    const d = s.draws.filter((x) => x.index === i).pop();
    const ring = !!s.pick && s.pick.color === c && !out.has(i);
    if (d && d.back === undefined) {
      svg.push(<Ball key={`b${i}@${d.t}`} x={slotOf(d.slot).x} y={slotOf(d.slot).y} r={BAG.r} t={d.t} role={ballRole(c)} from={home} />);
    } else if (d && d.back !== undefined) {
      svg.push(<Ball key={`b${i}@${d.back}`} x={home.x} y={home.y} r={BAG.r} t={d.back} role={ballRole(c)} from={slotOf(d.slot)} ring={ring} />);
    } else svg.push(<Ball key={`b${i}`} x={home.x} y={home.y} r={BAG.r} t={t0} delay={0.1 + i * 0.08} role={ballRole(c)} ring={ring} />);
  });
  // the places outside the bag, one per stage
  const stages = Math.max(2, s.draws.length);
  for (let k = 0; k < Math.min(stages, 2); k += 1) {
    const p = slotOf(k);
    svg.push(<Line key={`slot${k}`} d={circle(p.x, p.y, BAG.r + 8)} t={t0} delay={0.6} role="muted" dashed width={2} />);
    labels.push(
      <Text key={`sl${k}`} x={p.x} y={p.y + 52} t={t0} delay={0.6} role="muted" size={20}>
        {`שלב ${k + 1}`}
      </Text>,
    );
  }
  const counts = bagCounts(s);
  const total = counts.red + counts.blue;
  const changed = Math.max(t0, ...s.draws.map((d) => d.back ?? d.t));
  labels.push(
    <Text key={`cnt${changed}`} x={190} y={110} t={changed} delay={changed === t0 ? 0.5 : 0.7} role="text" size={24} anim="pop">
      {`בשקית ${total}: ${counts.red} אדומים, ${counts.blue} כחולים`}
    </Text>,
  );
  if (s.pick?.text)
    labels.push(
      <Text key={`pk${s.pick.t}`} x={460} y={130} t={s.pick.t} delay={0.2} role="result" size={30} anim="pop">
        <RichText text={s.pick.text} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Who wins first
// ---------------------------------------------------------------------------------------------

const ALT = { spine: 330, dEnd: 236, rEnd: 440, rLeaf: 490, term: 118, y0: 72, pitch: 135, drop: 68 } as const;
const altY = (n: number) => ALT.y0 + (n - 1) * ALT.pitch;
const altTerm = (n: number, factored: boolean) => {
  if (n === 1) return '0.4';
  if (factored) return n === 2 ? '0.3 \\cdot 0.4' : `0.3^{${n - 1}} \\cdot 0.4`;
  return n === 2 ? '0.6 \\cdot 0.5 \\cdot 0.4' : `(0.6 \\cdot 0.5)^{${n - 1}} \\cdot 0.4`;
};

function AlternateWins({ item }: { item: SceneItem }) {
  const s = alternateState(item.steps);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const x = ALT.spine;
  svg.push(<Dot key="start" x={x} y={altY(1)} r={7} t={item.t} role="muted" />);
  labels.push(
    <Text key="startl" x={x} y={altY(1) - 30} t={item.t} delay={0.2} role="muted" size={22}>
      דני זורק
    </Text>,
    <Text key="head" x={ALT.term} y={altY(1) - 44} t={item.t} delay={0.3} role="result" size={22}>
      דני מנצח
    </Text>,
  );

  /** Both miss in round n: down the spine, Ronny's win branching off to the right. */
  const misses = (n: number, t: number, delay: number) => {
    const y = altY(n);
    const ry = y + ALT.drop;
    svg.push(
      <Line key={`m1-${n}`} d={`M ${x} ${y + 8} V ${ry}`} t={t} delay={delay} role="muted" width={2.5} />,
      <Line key={`rw-${n}`} d={`M ${x} ${ry} H ${ALT.rEnd}`} t={t} delay={delay + 0.3} role="muted" width={2.5} />,
      <Line key={`m2-${n}`} d={`M ${x} ${ry} V ${y + ALT.pitch - 8}`} t={t} delay={delay + 0.45} role="muted" width={2.5} />,
    );
    labels.push(
      <Text key={`m1l-${n}`} x={x + 26} y={y + ALT.drop / 2 + 2} t={t} delay={delay + 0.2} role="data" size={22}>
        <Tex tex="0.6" />
      </Text>,
      <Text key={`rwp-${n}`} x={(x + ALT.rEnd) / 2 + 14} y={ry - 18} t={t} delay={delay + 0.45} role="muted" size={22}>
        <Tex tex="0.5" />
      </Text>,
      <Text key={`rwl-${n}`} x={ALT.rLeaf} y={ry} t={t} delay={delay + 0.55} role="muted" size={22}>
        רוני מנצח
      </Text>,
      <Text key={`m2l-${n}`} x={x + 26} y={ry + (ALT.pitch - ALT.drop) / 2} t={t} delay={delay + 0.6} role="data" size={22}>
        <Tex tex="0.5" />
      </Text>,
    );
  };

  for (const r of s.rounds) {
    const y = altY(r.n);
    let d = r.delay;
    if (r.n > 1) {
      misses(r.n - 1, r.t, d);
      d += 0.8;
      svg.push(<Dot key={`node${r.n}`} x={x} y={y} r={6} t={r.t} delay={d} role="muted" />);
    }
    svg.push(<Line key={`dw${r.n}`} d={`M ${x} ${y} H ${ALT.dEnd}`} t={r.t} delay={d} role="result" width={3.5} />);
    svg.push(<Dot key={`dwd${r.n}`} x={ALT.dEnd} y={y} r={7} t={r.t} delay={d + 0.4} role="result" />);
    labels.push(
      <Text key={`dwp${r.n}`} x={(x + ALT.dEnd) / 2} y={y + 20} t={r.t} delay={d + 0.25} role="data" size={22}>
        <Tex tex="0.4" />
      </Text>,
    );
    const factored = s.factor !== undefined;
    labels.push(
      <Text key={`term${r.n}${factored ? 'f' : ''}`} x={ALT.term} y={y} t={factored ? s.factor! : r.t} delay={factored ? (r.n - 1) * 0.25 : d + 0.5} role="result" size={r.n === 3 && !factored ? 21 : 24} anim="pop">
        <Tex tex={altTerm(r.n, factored)} />
      </Text>,
    );
  }
  if (s.factor !== undefined) {
    const last = s.rounds.length;
    for (let n = 1; n < last; n += 1)
      labels.push(
        <Text key={`fx${n}`} x={ALT.term} y={altY(n) + ALT.pitch / 2} t={s.factor} delay={0.2 + n * 0.3} role="accent" size={22}>
          <Tex tex="\downarrow\, \times 0.3" />
        </Text>,
      );
    if (last >= ALTERNATE_ROUNDS) {
      svg.push(<Line key="more-spine" d={`M ${x} ${altY(last) + 8} V ${altY(last) + 80}`} t={s.factor} delay={0.5} role="muted" dashed width={2.5} />);
      labels.push(
        <Text key="more" x={ALT.term} y={altY(last) + 56} t={s.factor} delay={1.2} role="result" size={26}>
          <Tex tex="\vdots" />
        </Text>,
      );
    }
  }
  if (s.series)
    labels.push(
      <Text key={`ser${s.series.t}`} x={460} y={370} t={s.series.t} role="result" size={34} anim="pop">
        <RichText text={s.series.text} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Two-way table (right to left: the row headers on the right)
// ---------------------------------------------------------------------------------------------

const TCOL = [355, 225, 95];
const TCOL_W = 130;
const THEAD_X = 480;
const TROW = [135, 215, 295];
const TROW_H = 80;
const THEAD_Y = 60;

function TwoWayTable({ item }: { item: SceneItem }) {
  const s = tableState(item.steps);
  const rows = Array.isArray(item.props.rows) ? (item.props.rows as string[]) : ['', ''];
  const cols = Array.isArray(item.props.cols) ? (item.props.cols as string[]) : ['', ''];
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  if (s.grid === undefined) return <Frame svg={svg} labels={labels} />;
  const t = s.grid;
  const L = 30;
  const R = 540;
  const T = 25;
  const B = 335;
  // the lines between rows and columns; the margins set off by a thicker line
  [95, 175, 255].forEach((y, k) => svg.push(<Line key={`h${y}`} d={`M ${L} ${y} H ${R}`} t={t} delay={k * 0.1} role="muted" width={y === 255 ? 3.5 : 2} />));
  [420, 290, 160].forEach((x, k) => svg.push(<Line key={`v${x}`} d={`M ${x} ${T} V ${B}`} t={t} delay={0.2 + k * 0.1} role="muted" width={x === 160 ? 3.5 : 2} />));
  const heads: [string, number, number][] = [
    [cols[0], TCOL[0], THEAD_Y],
    [cols[1], TCOL[1], THEAD_Y],
    ['סך הכול', TCOL[2], THEAD_Y],
    [rows[0], THEAD_X, TROW[0]],
    [rows[1], THEAD_X, TROW[1]],
    ['סך הכול', THEAD_X, TROW[2]],
  ];
  const focusOn = (r: number, c: number) => !s.focus || (s.focus.kind === 'row' ? s.focus.index === r : s.focus.index === c);
  heads.forEach(([text, x, y], k) => {
    const isRow = x === THEAD_X;
    const idx = isRow ? TROW.indexOf(y) : TCOL.indexOf(x);
    const lit = s.focus && (s.focus.kind === 'row' ? isRow && idx === s.focus.index : !isRow && idx === s.focus.index);
    labels.push(
      <Text key={`hd${k}`} x={x} y={y} t={t} delay={0.4 + k * 0.08} role={lit ? 'result' : 'muted'} size={24}>
        {text}
      </Text>,
    );
  });
  for (const [key, c] of Object.entries(s.cells)) {
    const [r, col] = key.split(',').map(Number);
    const dim = !focusOn(r, col);
    labels.push(
      <Text key={`c${key}@${c.t}`} x={TCOL[col]} y={TROW[r]} t={c.t} delay={c.delay} role={dim ? 'muted' : c.role} size={30} anim="pop">
        {c.value}
      </Text>,
    );
  }
  if (s.zone) {
    if (s.zone.zone === 'inner') svg.push(<Box key={`z${s.zone.t}`} x={290} y={175} w={256} h={156} t={s.zone.t} role="accent" />);
    else {
      svg.push(<Box key={`zr${s.zone.t}`} x={(L + 420) / 2} y={TROW[2]} w={386} h={74} t={s.zone.t} role="data" dashed />);
      svg.push(<Box key={`zc${s.zone.t}`} x={TCOL[2]} y={(95 + B) / 2} w={124} h={236} t={s.zone.t} delay={0.2} role="data" dashed />);
    }
  }
  if (s.focus) {
    const f = s.focus;
    if (f.kind === 'row') svg.push(<Box key={`fr${f.t}`} x={(L + R) / 2} y={TROW[f.index]} w={R - L + 6} h={TROW_H - 6} t={f.t} role="accent" />);
    else svg.push(<Box key={`fc${f.t}`} x={TCOL[f.index]} y={(T + B) / 2} w={TCOL_W - 6} h={B - T + 6} t={f.t} role="accent" />);
  }
  const cellBox = (k: string, [r, c]: [number, number], role: Role, t: number, delay: number) => (
    <Box key={k} x={TCOL[c]} y={TROW[r]} w={TCOL_W - 20} h={TROW_H - 18} t={t} delay={delay} role={role} />
  );
  if (s.ratio) {
    svg.push(cellBox(`rn${s.ratio.t}`, s.ratio.num, 'result', s.ratio.t, 0));
    svg.push(cellBox(`rd${s.ratio.t}`, s.ratio.den, 'data', s.ratio.t, 0.35));
  }
  if (s.product) {
    const p = s.product;
    svg.push(cellBox(`pr${p.t}`, [p.r, 2], 'data', p.t, 0));
    svg.push(cellBox(`pc${p.t}`, [2, p.c], 'data', p.t, 0.3));
    svg.push(cellBox(`pp${p.t}`, [p.r, p.c], 'result', p.t, 0.7));
  }
  if (s.caption)
    labels.push(
      <Text key={`cap${s.caption.t}`} x={W / 2} y={392} t={s.caption.t} role="result" size={30} anim="pop">
        <RichText text={s.caption.text} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Icon array: 1000 people
// ---------------------------------------------------------------------------------------------

const ICON = { x0: 20, y0: 74, pitch: 13, size: 11 } as const;
const cellsPath = (cells: readonly number[], grow = 0) =>
  cells
    .map((i) => {
      const x = ICON.x0 + (i % ICON_COLS) * ICON.pitch - grow;
      const y = ICON.y0 + Math.floor(i / ICON_COLS) * ICON.pitch - grow;
      const s = ICON.size + 2 * grow;
      return `M ${x} ${y} h ${s} v ${s} h ${-s} Z`;
    })
    .join(' ');

const ICON_GROUPS = iconGroups();
const ICON_ALL = cellsPath(Array.from({ length: 1000 }, (_, i) => i));
const ICON_SICK_POS = cellsPath(ICON_GROUPS.sickPositive);
const ICON_SICK_NEG = cellsPath(ICON_GROUPS.sick.filter((i) => !ICON_GROUPS.sickPositive.includes(i)));
const ICON_HEALTHY_POS = cellsPath(ICON_GROUPS.healthyPositive);
const ICON_SICK_FRAME = cellsPath(ICON_GROUPS.sickPositive, 1.5);

function IconArray({ item }: { item: SceneItem }) {
  const s = iconState(item.steps);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  if (s.people === undefined) return <Frame svg={svg} labels={labels} />;
  const focus = s.positives !== undefined;
  svg.push(<Fill key="all" d={ICON_ALL} t={s.people} role="muted" opacity={focus ? 0.12 : 0.5} />);
  labels.push(
    <Text key="n" x={W / 2} y={44} t={s.people} delay={0.3} role="muted" size={24}>
      1000 אנשים
    </Text>,
  );
  if (s.sick !== undefined) {
    svg.push(<Fill key="sp" d={ICON_SICK_POS} t={s.sick} role="error" opacity={1} />);
    svg.push(<Fill key="sn" d={ICON_SICK_NEG} t={s.sick} role="error" opacity={focus ? 0.25 : 1} />);
    labels.push(
      <Text key={`sl${focus}`} x={focus ? 90 : 56} y={44} t={focus ? s.positives! : s.sick} delay={0.2} role="error" size={23} anim="pop">
        {focus ? '19 חולים חיוביים' : '20 חולים'}
      </Text>,
    );
  }
  if (s.posSick !== undefined) svg.push(<Line key="frame" d={ICON_SICK_FRAME} t={s.posSick} draw={false} role="result" width={2} />);
  if (s.posHealthy !== undefined) {
    svg.push(<Fill key="hp" d={ICON_HEALTHY_POS} t={s.posHealthy} role="data" opacity={1} />);
    labels.push(
      <Text key={`hl${focus}`} x={focus ? 462 : 475} y={44} t={focus ? s.positives! : s.posHealthy} delay={0.2} role="data" size={23} anim="pop">
        {focus ? '98 בריאים חיוביים' : '10% מהבריאים'}
      </Text>,
    );
  }
  if (s.caption)
    labels.push(
      <Text key={`cap${s.caption.t}`} x={W / 2} y={424} t={s.caption.t} role="result" size={28} anim="pop">
        <RichText text={s.caption.text} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Binary fan: 2^n paths
// ---------------------------------------------------------------------------------------------

function BinaryFan({ item }: { item: SceneItem }) {
  const s = fanState(item.props, item.steps);
  const L = s.levels;
  const leaves = 2 ** L;
  const lx = (j: number) => 30 + (j * 500) / (leaves - 1);
  const nodeX = (k: number, j: number) => {
    const span = 2 ** (L - k);
    return (lx(j * span) + lx((j + 1) * span - 1)) / 2;
  };
  const ly = (k: number) => 40 + k * 68;
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  svg.push(<Dot key="root" x={nodeX(0, 0)} y={ly(0)} r={7} t={item.t} role="muted" />);
  if (s.grow !== undefined) {
    for (let k = 1; k <= L; k += 1) {
      const d: string[] = [];
      for (let j = 0; j < 2 ** k; j += 1) d.push(`M ${nodeX(k - 1, j >> 1)} ${ly(k - 1)} L ${nodeX(k, j)} ${ly(k)}`);
      svg.push(<Line key={`l${k}`} d={d.join(' ')} t={s.grow} delay={(k - 1) * 0.45} role={k === L ? 'data' : 'text'} draw={false} width={k > 3 ? 1.6 : 2.4} />);
    }
    for (let j = 0; j < leaves; j += 1) svg.push(<Dot key={`lf${j}`} x={lx(j)} y={ly(L)} r={3.5} t={s.grow} delay={L * 0.45 + j * 0.015} role="data" />);
  }
  if (s.count) {
    svg.push(<Line key="br" d={`M ${lx(0)} ${ly(L) + 16} V ${ly(L) + 26} H ${lx(leaves - 1)} V ${ly(L) + 16}`} t={s.count.t} role="result" width={2.5} />);
    labels.push(
      <Text key="cnt" x={W / 2} y={ly(L) + 54} t={s.count.t} delay={0.3} role="result" size={30} anim="pop">
        <RichText text={s.count.text} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Bernoulli rows
// ---------------------------------------------------------------------------------------------

function Outcome({ ch, x, y, r, t, delay, hi }: { ch: string; x: number; y: number; r: number; t: number; delay: number; hi?: boolean }) {
  if (ch === 'H') return <Dot x={x} y={y} r={r} t={t} delay={delay} role={hi ? 'result' : 'accent'} />;
  if (ch === 'M') return <Cross x={x} y={y} s={r * 0.72} t={t} delay={delay} width={r > 14 ? 4 : 3} />;
  return null;
}

function BernoulliRows({ item }: { item: SceneItem }) {
  const s = bernoulliRowsState(item.props, item.steps);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  if (s.legend !== undefined) {
    svg.push(<Dot key="lg1" x={516} y={36} r={11} t={s.legend} role="accent" />);
    svg.push(<Cross key="lg2" x={356} y={36} s={9} t={s.legend} delay={0.2} width={3.5} />);
    labels.push(
      <Text key="lg1t" x={462} y={36} t={s.legend} delay={0.1} role="accent" size={22}>
        קליעה
      </Text>,
      <Text key="lg2t" x={300} y={36} t={s.legend} delay={0.3} role="error" size={22}>
        החטאה
      </Text>,
    );
  }
  const v = s.view;
  if (v && (v.kind === 'slots' || v.kind === 'path' || v.kind === 'fixed')) {
    const n = v.n;
    const pitch = Math.min(88, 470 / n);
    const x = (i: number) => W / 2 + (i - (n - 1) / 2) * pitch;
    const Y = 190;
    const seq = v.rows[0];
    for (let i = 0; i < n; i += 1) {
      svg.push(<Box key={`s${i}@${v.t}`} x={x(i)} y={Y} w={pitch - 18} h={pitch - 18} t={v.t} delay={i * 0.1} role={v.kind === 'fixed' ? 'result' : 'muted'} />);
      labels.push(
        <Text key={`n${i}@${v.t}`} x={x(i)} y={Y - pitch / 2 - 18} t={v.t} delay={i * 0.1} role="muted" size={20}>
          {i + 1}
        </Text>,
      );
      const ch = seq[i];
      const delay = 0.3 + i * 0.3;
      svg.push(<Outcome key={`o${i}@${v.t}`} ch={ch} x={x(i)} y={Y} r={20} t={v.t} delay={delay} />);
      if (ch === 'H' || ch === 'M')
        labels.push(
          <Text key={`f${i}@${v.t}`} x={x(i)} y={Y + pitch / 2 + 26} t={v.t} delay={delay + 0.15} role={ch === 'H' ? 'accent' : 'error'} size={24}>
            <Tex tex={ch === 'H' ? s.p : s.q} />
          </Text>,
        );
    }
    if (s.plabels !== undefined && v.kind === 'slots')
      for (let i = 0; i < n; i += 1)
        labels.push(
          <Text key={`pl${i}`} x={x(i)} y={Y + pitch / 2 + 26} t={s.plabels} delay={i * 0.12} role="data" size={26}>
            <Tex tex="p" />
          </Text>,
        );
  } else if (v && (v.kind === 'all' || v.kind === 'last')) {
    const m = v.rows.length;
    const n = v.n;
    const pitchY = Math.min(40, 318 / m);
    const r = Math.min(12, pitchY * 0.36);
    const colX = (i: number) => 232 + (i - (n - 1) / 2) * 54 + (v.kind === 'last' && i === n - 1 ? 18 : 0);
    const y0 = v.kind === 'last' ? 110 : 56;
    const rowY = (j: number) => y0 + j * pitchY;
    const gap = Math.min(0.18, 2.2 / m);
    v.rows.forEach((row, j) => {
      [...row].forEach((ch, i) =>
        svg.push(<Outcome key={`g${j}:${i}@${v.t}`} ch={ch} x={colX(i)} y={rowY(j)} r={r} t={v.t} delay={0.2 + j * gap + i * 0.03} hi={v.kind === 'last' && i === n - 1} />),
      );
      const hits = [...row].filter((c) => c === 'H').length;
      labels.push(
        <Text key={`rp${j}@${v.t}`} x={480} y={rowY(j)} t={v.t} delay={0.35 + j * gap} role="muted" size={20}>
          <Tex tex={`${s.p}^{${hits}}\\,${s.q}^{${n - hits}}`} />
        </Text>,
      );
    });
    if (v.kind === 'last') {
      const top = rowY(0) - 22;
      const bottom = rowY(m - 1) + 22;
      svg.push(<Box key={`lastbox@${v.t}`} x={colX(n - 1)} y={(top + bottom) / 2} w={40} h={bottom - top} t={v.t} delay={0.3} role="result" />);
      svg.push(<Line key={`free@${v.t}`} d={`M ${colX(0) - 20} ${top - 6} V ${top - 14} H ${colX(n - 2) + 20} V ${top - 6}`} t={v.t} delay={0.3} role="accent" width={2.5} />);
      labels.push(
        <Text key={`freel@${v.t}`} x={(colX(0) + colX(n - 2)) / 2} y={top - 36} t={v.t} delay={0.4} role="accent" size={22}>
          {`${[...v.rows[0]].slice(0, -1).filter((c) => c === 'H').length} קליעות מתוך ${n - 1}, בכל סדר`}
        </Text>,
        <Text key={`lastl@${v.t}`} x={colX(n - 1)} y={top - 36} t={v.t} delay={0.5} role="result" size={22}>
          {`ה-${n}`}
        </Text>,
      );
    }
  }
  if (s.caption)
    labels.push(
      <Text key={`cap${s.caption.t}`} x={W / 2} y={v && (v.kind === 'all' || v.kind === 'last') ? 412 : 340} t={s.caption.t} role="result" size={30} anim="pop">
        <RichText text={s.caption.text} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// Binomial bars
// ---------------------------------------------------------------------------------------------

function BinomBars({ item }: { item: SceneItem }) {
  const s = binomBarsState(item.props, item.steps);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  if (s.bars === undefined) return <Frame svg={svg} labels={labels} />;
  const n = s.n;
  const pmf = Array.from({ length: n + 1 }, (_, k) => binomPmf(n, s.p, k));
  const max = Math.max(...pmf);
  const base = 352;
  const pitch = Math.min(84, 480 / (n + 1));
  const x = (k: number) => W / 2 + (k - n / 2) * pitch;
  const anyPick = Object.keys(s.picks).length > 0;
  svg.push(<Line key="base" d={`M ${x(0) - pitch / 2 - 10} ${base} H ${x(n) + pitch / 2 + 10}`} t={s.bars} role="muted" width={2.5} />);
  pmf.forEach((v, k) => {
    const h = Math.max(3, (v / max) * 240);
    const pick = s.picks[k];
    const out = !!s.world && !s.world.ks.includes(k);
    const role: Role = pick ? pick.role : anyPick ? 'muted' : 'data';
    svg.push(<Bar key={`b${k}`} x={x(k)} base={base} h={h} w={pitch * 0.56} t={s.bars!} delay={0.1 + k * 0.12} role={role} dim={out} />);
    labels.push(
      <Text key={`k${k}`} x={x(k)} y={base + 24} t={s.bars!} delay={0.2 + k * 0.12} role={out ? 'muted' : 'text'} size={24}>
        {k}
      </Text>,
    );
    if (pick && !out)
      labels.push(
        <Text key={`v${k}@${pick.t}`} x={x(k)} y={base - h - 18} t={pick.t} delay={0.2} role={pick.role} size={20} anim="pop">
          {fmtProb(v)}
        </Text>,
      );
  });
  labels.push(
    <Text key="axis" x={W / 2} y={base + 58} t={s.bars} delay={0.6} role="muted" size={21}>
      מספר הקליעות
    </Text>,
  );
  if (s.world) {
    const ks = s.world.ks;
    const x1 = x(Math.min(...ks)) - pitch / 2 + 4;
    const x2 = x(Math.max(...ks)) + pitch / 2 - 4;
    svg.push(<Box key={`w${s.world.t}`} x={(x1 + x2) / 2} y={base - 140} w={x2 - x1} h={300} t={s.world.t} role="data" dashed />);
  }
  if (s.caption)
    labels.push(
      <Text key={`cap${s.caption.t}`} x={W / 2} y={40} t={s.caption.t} role="result" size={28} anim="pop">
        <RichText text={s.caption.text} />
      </Text>,
    );
  return <Frame svg={svg} labels={labels} />;
}

// ---------------------------------------------------------------------------------------------
// At least once, against n
// ---------------------------------------------------------------------------------------------

function AtLeastOnce({ item }: { item: SceneItem }) {
  const s = atLeastState(item.props, item.steps);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const zoom = s.zoom !== undefined;
  const from = zoom ? 9 : 1;
  const xr: [number, number] = zoom ? [8.3, s.upto + 0.7] : [0, s.upto + 0.8];
  const yr: [number, number] = zoom ? [0.95, 1.0] : [0, 1.0];
  const box = { left: 80, top: 60, width: 450, height: 300 };
  const { sx, sy } = window2d(xr, yr, box);
  const t0 = zoom ? s.zoom! : item.t;
  const k = zoom ? 'z' : 'n';
  const f = (n: number) => 1 - (1 - s.p) ** n;
  const bottom = box.top + box.height;

  svg.push(<Line key={`xa${k}`} d={`M ${box.left} ${bottom} H ${box.left + box.width + 10}`} t={t0} role="muted" width={2.5} />);
  svg.push(<Line key={`ya${k}`} d={`M ${box.left} ${bottom} V ${box.top - 20}`} t={t0} role="muted" width={2.5} />);
  const yt = zoom ? [0.95, 1] : [0, 0.5, 1];
  yt.forEach((v) =>
    labels.push(
      <Text key={`yt${k}${v}`} x={box.left - 34} y={sy(v)} t={t0} delay={0.3} role="muted" size={20}>
        {String(v)}
      </Text>,
    ),
  );
  const ty = sy(s.target);
  svg.push(<Line key={`tg${k}`} d={`M ${box.left} ${ty} H ${box.left + box.width}`} t={t0} delay={0.3} role="result" dashed width={2.5} />);
  labels.push(
    <Text key={`tgl${k}`} x={box.left + 36} y={ty - 20} t={t0} delay={0.5} role="result" size={22}>
      {String(s.target)}
    </Text>,
  );
  labels.push(
    <Text key="nl" x={box.left + box.width + 18} y={bottom + 2} t={item.t} delay={0.3} role="muted" size={24}>
      <Tex tex="n" />
    </Text>,
  );
  if (s.dots !== undefined) {
    const dt = zoom ? s.zoom! : s.dots;
    for (let n = from; n <= s.upto; n += 1) {
      const above = f(n) > s.target;
      const role: Role = zoom ? (above ? 'accent' : 'error') : 'data';
      const delay = 0.2 + (n - from) * (zoom ? 0.12 : 0.09);
      svg.push(<Dot key={`d${k}${n}`} x={sx(n)} y={sy(f(n))} r={zoom ? 8 : 6.5} t={dt} delay={delay} role={role} />);
      if (zoom || n % 5 === 0 || n === 1)
        labels.push(
          <Text key={`dn${k}${n}`} x={sx(n)} y={bottom + 22} t={dt} delay={delay} role="muted" size={20}>
            {n}
          </Text>,
        );
      if (zoom && (n === 12 || n === 13))
        labels.push(
          <Text key={`dv${n}`} x={sx(n) + (n === 12 ? -6 : 8)} y={sy(f(n)) + (n === 12 ? 30 : -38)} t={dt} delay={delay + 0.2} role={role} size={20}>
            {fmtProb(Math.round(f(n) * 1e4) / 1e4)}
          </Text>,
        );
    }
  }
  if (s.pick) {
    const n = s.pick.n;
    svg.push(<Dot key={`pk${n}`} x={sx(n)} y={sy(f(n))} r={12} t={s.pick.t} role="result" ring />);
    svg.push(<Line key={`pkl${n}`} d={`M ${sx(n)} ${sy(f(n)) + 14} V ${bottom}`} t={s.pick.t} delay={0.2} role="result" dashed width={2} />);
    labels.push(
      <Text key={`pkt${n}`} x={sx(n)} y={bottom + 52} t={s.pick.t} delay={0.3} role="result" size={26} anim="pop">
        <Tex tex={`n = ${n}`} />
      </Text>,
    );
  }
  return <Frame svg={svg} labels={labels} />;
}

const renderers: Record<string, SceneRenderer> = {
  dieEvents: DieEvents,
  vennSets: VennSets,
  probTree: ProbTree,
  ballBag: BallBag,
  alternateWins: AlternateWins,
  twoWayTable: TwoWayTable,
  iconArray: IconArray,
  binaryFan: BinaryFan,
  bernoulliRows: BernoulliRows,
  binomBars: BinomBars,
  atLeastOnce: AtLeastOnce,
};
export default renderers;
