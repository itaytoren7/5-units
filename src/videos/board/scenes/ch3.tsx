/**
 * Chapter 3 scenes (geometry): every scene is a constructed figure (src/videos/scenes/ch3.ts),
 * drawn shape by shape as the storyboard names them. Lines draw themselves, fills fade in, angle
 * marks sweep, point names and labels pop in; a highlighted shape changes colour and glows.
 */
import type { ReactNode } from 'react';
import { RichText, Tex } from '../kit.tsx';
import type { SceneItem } from '../model.ts';
import { Area, Dot, Frame, Line, Text, type SceneRenderer } from '../sceneKit.tsx';
import { add, dirDeg, figCenter, figureState, FIGS, mid, mul, normal, polar, pt, sub, unit, type P, type Shown } from '../../scenes/ch3.ts';

const f = (v: number) => v.toFixed(1);
const M = (p: P) => `M ${f(p.x)} ${f(p.y)}`;
const L = (p: P) => `L ${f(p.x)} ${f(p.y)}`;

function circlePath(c: P, r: number): string {
  return `M ${f(c.x - r)} ${f(c.y)} A ${r} ${r} 0 1 0 ${f(c.x + r)} ${f(c.y)} A ${r} ${r} 0 1 0 ${f(c.x - r)} ${f(c.y)}`;
}

/** An arc counter-clockwise (as on paper) from `from` to `to` degrees. */
function arcPath(c: P, r: number, from: number, to: number): string {
  let sweep = (((to - from) % 360) + 360) % 360;
  if (sweep === 0) sweep = 360;
  const a = polar(c, r, from);
  const b = polar(c, r, from + sweep);
  // counter-clockwise on paper is counter-clockwise on screen too: SVG sweep-flag 0
  return `${M(a)} A ${r} ${r} 0 ${sweep > 180 ? 1 : 0} 0 ${f(b.x)} ${f(b.y)}`;
}

/** The two directions of an angle's rays, ordered so the angle runs counter-clockwise from the first. */
function rays(v: P, a: P, b: P): [number, number] {
  const da = dirDeg(v, a);
  const db = dirDeg(v, b);
  const d = (((db - da) % 360) + 360) % 360;
  return d <= 180 ? [da, da + d] : [db, db + (360 - d)];
}

/** Z-order: fills, then lines, then marks, then dots. */
const RANK: Record<string, number> = { fill: 0, circle: 1, arc: 2, path: 1, seg: 2, angle: 3, ticks: 4, par: 4, dim: 4, pt: 5 };

function Figure({ item }: { item: SceneItem }) {
  const def = FIGS[item.scene];
  const fig = def.build(item.props);
  const center = figCenter(fig);
  const shown = figureState(fig, item.t, item.steps);
  const svg: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const ordered = [...shown].sort((x, y) => (RANK[x.shape.k] ?? 9) - (RANK[y.shape.k] ?? 9));
  for (const s of ordered) draw(s, center, svg, labels);
  return <Frame svg={svg} labels={labels} />;
}

function draw(s: Shown, center: P, svg: ReactNode[], labels: ReactNode[]) {
  const { shape: e, t, delay, role, hi, key } = s;
  const width = (w: number | undefined, base = 2.6) => (w ?? base) + (hi ? 1.4 : 0);
  switch (e.k) {
    case 'seg':
      svg.push(<Line key={key} d={`${M(e.a)} ${L(e.b)}`} t={t} delay={delay} role={role} dashed={e.dashed} width={width(e.w)} hi={hi} />);
      break;
    case 'path':
      svg.push(<Line key={key} d={e.d} t={t} delay={delay} role={role} dashed={e.dashed} draw={e.draw !== false} width={width(e.w)} hi={hi} />);
      break;
    case 'circle':
      svg.push(<Line key={key} d={circlePath(e.c, e.r)} t={t} delay={delay} role={role} dashed={e.dashed} width={width(e.w)} hi={hi} />);
      break;
    case 'arc':
      svg.push(<Line key={key} d={arcPath(e.c, e.r, e.from, e.to)} t={t} delay={delay} role={role} dashed={e.dashed} width={width(e.w)} hi={hi} />);
      break;
    case 'fill': {
      const d = `${e.pts.map((p, i) => (i ? L(p) : M(p))).join(' ')} Z`;
      svg.push(<Area key={key} d={d} t={t} delay={delay} role={role} opacity={(e.opacity ?? 0.22) + (hi ? 0.12 : 0)} />);
      break;
    }
    case 'angle': {
      const [d1, d2] = rays(e.v, e.a, e.b);
      const r = e.r ?? 30;
      const u1 = polar(pt(0, 0), 1, d1);
      const u2 = polar(pt(0, 0), 1, d2);
      if (e.right) {
        const q = 15;
        const p1 = add(e.v, mul(u1, q));
        const p3 = add(e.v, mul(u2, q));
        const p2 = add(p1, mul(u2, q));
        svg.push(<Line key={key} d={`${M(p1)} ${L(p2)} ${L(p3)}`} t={t} delay={delay} role={role} width={width(2.2, 2.2)} hi={hi} />);
      } else {
        const wedge = `${M(e.v)} ${L(polar(e.v, r, d1))} A ${r} ${r} 0 0 0 ${f(polar(e.v, r, d2).x)} ${f(polar(e.v, r, d2).y)} Z`;
        svg.push(<Area key={`${key}:w`} d={wedge} t={t} delay={delay} role={role} opacity={hi ? 0.34 : 0.2} />);
        const arcs = e.arcs ?? 1;
        const d = Array.from({ length: arcs }, (_, i) => arcPath(e.v, r - i * 6, d1, d2)).join(' ');
        svg.push(<Line key={key} d={d} t={t} delay={delay} role={role} width={width(2.4, 2.4)} hi={hi} />);
      }
      if (e.label) {
        const bis = (d1 + d2) / 2;
        const at = polar(e.v, e.lr ?? r + 22, bis);
        labels.push(
          <Text key={`${key}:l`} x={at.x} y={at.y} t={t} delay={delay + 0.2} role={role} size={e.size ?? 24} anim="pop">
            <Tex tex={e.label} />
          </Text>,
        );
      }
      break;
    }
    case 'ticks': {
      const n = e.n ?? 1;
      const u = unit(sub(e.b, e.a));
      const nn = normal(e.a, e.b);
      const m = mid(e.a, e.b);
      const d = Array.from({ length: n }, (_, i) => {
        const c = add(m, mul(u, (i - (n - 1) / 2) * 7));
        return `${M(add(c, mul(nn, 9)))} ${L(add(c, mul(nn, -9)))}`;
      }).join(' ');
      svg.push(<Line key={key} d={d} t={t} delay={delay} role={role} draw={false} width={width(2.6)} hi={hi} />);
      break;
    }
    case 'par': {
      const n = e.n ?? 1;
      const u = unit(sub(e.b, e.a));
      const nn = normal(e.a, e.b);
      const m = mid(e.a, e.b);
      const d = Array.from({ length: n }, (_, i) => {
        const c = add(m, mul(u, (i - (n - 1) / 2) * 10));
        const tip = add(c, mul(u, 6));
        return `${M(add(sub(c, mul(u, 6)), mul(nn, 7)))} ${L(tip)} ${L(add(sub(c, mul(u, 6)), mul(nn, -7)))}`;
      }).join(' ');
      svg.push(<Line key={key} d={d} t={t} delay={delay} role={role} draw={false} width={width(2.6)} hi={hi} />);
      break;
    }
    case 'dim': {
      const nn = normal(e.a, e.b);
      const a = add(e.a, mul(nn, e.off));
      const b = add(e.b, mul(nn, e.off));
      const bar = (p: P) => `${M(add(p, mul(nn, 8)))} ${L(add(p, mul(nn, -8)))}`;
      svg.push(<Line key={key} d={`${M(a)} ${L(b)} ${bar(a)} ${bar(b)}`} t={t} delay={delay} role={role} width={width(2)} hi={hi} />);
      // keep the label clear of a slanted line: its half-extent along the normal, plus a margin
      const fs = e.size ?? 24;
      const half = Math.abs(nn.x) * (e.tex.replace(/\\[a-z]+|[{} ]/g, '').length * fs * 0.42) + Math.abs(nn.y) * fs * 0.6;
      const at = add(mid(a, b), mul(nn, Math.sign(e.off) * (half + 10)));
      labels.push(
        <Text key={`${key}:l`} x={at.x} y={at.y} t={t} delay={delay + 0.3} role={role} size={e.size ?? 24} anim="pop">
          <Tex tex={e.tex} />
        </Text>,
      );
      break;
    }
    case 'pt': {
      if (e.dot !== false) svg.push(<Dot key={key} x={e.p.x} y={e.p.y} r={hi ? 7 : 5.5} t={t} delay={delay} role={role} />);
      if (e.name) {
        const dir = e.at ?? dirDeg(center, e.p);
        const at = polar(e.p, 24, dir);
        labels.push(
          <Text key={`${key}:l`} x={at.x} y={at.y} t={t} delay={delay + 0.1} role={role} size={e.size ?? 26} anim="pop">
            <Tex tex={e.name} />
          </Text>,
        );
      }
      break;
    }
    case 'tex':
      labels.push(
        <Text key={key} x={e.p.x} y={e.p.y} t={t} delay={delay} role={role} size={e.size ?? 26} anim="pop">
          <Tex tex={e.tex} />
        </Text>,
      );
      break;
    case 'he':
      labels.push(
        <Text key={key} x={e.p.x} y={e.p.y} t={t} delay={delay} role={role} size={e.size ?? 22}>
          <RichText text={e.text} />
        </Text>,
      );
      break;
    case 'side': {
      const at = add(mid(e.a, e.b), mul(normal(e.a, e.b), e.off ?? 22));
      labels.push(
        <Text key={key} x={at.x} y={at.y} t={t} delay={delay} role={role} size={e.size ?? 24} anim="pop">
          <Tex tex={e.tex} />
        </Text>,
      );
      break;
    }
  }
}

const renderers: Record<string, SceneRenderer> = Object.fromEntries(Object.keys(FIGS).map((name) => [name, Figure]));
export default renderers;
