import { useId, type ReactNode } from 'react';
import { Reveal, clamp01 } from '../kit';
import './seq-prob.css';

/* Widgets shared by the sequences (1ג, 1ד) and probability (2א–2ג) boards. */

type Tone = 'primary' | 'accent' | 'good' | 'bad' | 'muted' | 'blue' | 'text';

export const TONE: Record<Tone, string> = {
  primary: 'var(--primary)',
  accent: 'var(--orange)',
  good: 'var(--green)',
  bad: 'var(--red)',
  muted: 'var(--muted)',
  blue: 'var(--blue-strong)',
  text: 'var(--text)',
};

/* ------------------------------------------------------------------ */
/* Probability tree                                                    */
/* ------------------------------------------------------------------ */

export interface TreeNode {
  /** Unique id, e.g. 'R' or 'RB'. */
  id: string;
  /** Text next to the node (Hebrew is fine). */
  label?: string;
  /** Probability written on the branch that leads into this node. */
  p?: string;
  tone?: Tone;
  children?: TreeNode[];
  /** Text at the far right of a leaf (the path's probability). */
  result?: string;
}

interface Placed {
  node: TreeNode;
  depth: number;
  x: number;
  y: number;
  parent: Placed | null;
}

/**
 * A tree that grows left to right. `grow` counts drawn levels (fractions animate a level in).
 * `highlight` lists leaf ids; their whole paths are lit and everything else recedes.
 */
export function ProbTree({
  root,
  grow = 9,
  highlight = [],
  results = false,
  ariaLabel,
  height = 300,
}: {
  root: TreeNode[];
  grow?: number;
  highlight?: string[];
  results?: boolean | string[];
  ariaLabel: string;
  height?: number;
}) {
  const width = 540;
  const depthOf = (nodes: TreeNode[]): number => Math.max(...nodes.map((n) => 1 + (n.children ? depthOf(n.children) : 0)));
  const depth = depthOf(root);
  const levelX = (d: number) => (d === 0 ? 22 : depth === 1 ? 250 : d === 1 ? 190 : 360);
  const leaves: TreeNode[] = [];
  const collect = (nodes: TreeNode[]) => nodes.forEach((n) => (n.children ? collect(n.children) : leaves.push(n)));
  collect(root);
  const top = 34;
  const bottom = height - 22;
  const leafY = new Map(leaves.map((leaf, i) => [leaf.id, leaves.length === 1 ? (top + bottom) / 2 : top + ((bottom - top) * i) / (leaves.length - 1)]));
  const placed: Placed[] = [];
  const place = (node: TreeNode, depthHere: number, parent: Placed | null): Placed => {
    const entry: Placed = { node, depth: depthHere, x: levelX(depthHere), y: 0, parent };
    placed.push(entry);
    if (node.children) {
      const kids = node.children.map((child) => place(child, depthHere + 1, entry));
      entry.y = kids.reduce((s, k) => s + k.y, 0) / kids.length;
    } else entry.y = leafY.get(node.id) ?? top;
    return entry;
  };
  const rootPlaced: Placed = { node: { id: '__root' }, depth: 0, x: levelX(0), y: 0, parent: null };
  const firsts = root.map((n) => place(n, 1, rootPlaced));
  rootPlaced.y = firsts.reduce((s, k) => s + k.y, 0) / firsts.length;

  const lit = new Set<string>();
  for (const id of highlight) {
    let cur = placed.find((p) => p.node.id === id) ?? null;
    while (cur && cur.node.id !== '__root') {
      lit.add(cur.node.id);
      cur = cur.parent;
    }
  }
  const anyLit = lit.size > 0;
  const showResult = (id: string) => results === true || (Array.isArray(results) && results.includes(id));

  return (
    <svg className="vz-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={ariaLabel} direction="ltr">
      <circle cx={rootPlaced.x} cy={rootPlaced.y} r={6} style={{ fill: 'var(--text)' }} />
      {placed.map((entry) => {
        const parent = entry.parent!;
        const g = clamp01(grow - (entry.depth - 1));
        if (g <= 0) return null;
        const on = lit.has(entry.node.id);
        const tone = entry.node.tone ?? 'primary';
        const stroke = anyLit ? (on ? TONE.good : 'var(--border-strong)') : TONE.muted;
        const midX = parent.x + (entry.x - parent.x) * 0.5;
        const midY = parent.y + (entry.y - parent.y) * 0.5;
        const below = entry.y > parent.y + 1;
        const leaf = !entry.node.children;
        const labelOpacity = g > 0.75 ? (anyLit && !on ? 0.4 : 1) : 0;
        return (
          <g key={entry.node.id}>
            <path
              d={`M ${parent.x} ${parent.y} L ${entry.x} ${entry.y}`}
              pathLength={1}
              style={{ fill: 'none', stroke, strokeWidth: on ? 5 : 2.5, strokeDasharray: `${g} 1`, strokeLinecap: 'round', transition: 'stroke 300ms, stroke-width 300ms' }}
            />
            {entry.node.p && (
              <text
                x={midX}
                y={below ? midY + 26 : midY - 10}
                textAnchor="middle"
                className="vz-label-strong"
                style={{ fontSize: 25, opacity: labelOpacity, fill: anyLit && on ? TONE.good : TONE.primary }}
              >
                {entry.node.p}
              </text>
            )}
            <g style={{ opacity: labelOpacity }}>
              <circle cx={entry.x} cy={entry.y} r={9} style={{ fill: TONE[tone], stroke: 'var(--surface)', strokeWidth: 2 }} />
              {entry.node.label && (
                <text
                  x={leaf ? entry.x + 16 : entry.x}
                  y={leaf ? entry.y + 8 : entry.y - 16}
                  direction="rtl"
                  textAnchor={leaf ? 'end' : 'middle'}
                  className="vz-label-strong"
                  style={{ fontSize: 24 }}
                >
                  {entry.node.label}
                </text>
              )}
              {leaf && entry.node.result && (
                <text
                  x={width - 4}
                  y={entry.y + 8}
                  textAnchor="end"
                  className="vz-label-strong"
                  style={{ fontSize: 25, opacity: showResult(entry.node.id) ? 1 : 0, fill: on ? TONE.good : 'var(--text)', transition: 'opacity 300ms' }}
                >
                  {entry.node.result}
                </text>
              )}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Venn diagrams                                                       */
/* ------------------------------------------------------------------ */

export type VennShade = 'none' | 'A' | 'notA' | 'B' | 'AB' | 'union';

/**
 * A rectangle (the sample space) with one or two circles. `focusB` fades everything outside B
 * (conditioning shrinks the world). `apart` draws two disjoint circles.
 */
export function Venn({ circles = 2, shade = 'none', focusB = 0, apart = false, labels = ['A', 'B'], ariaLabel }: { circles?: 1 | 2; shade?: VennShade; focusB?: number; apart?: boolean; labels?: [string, string]; ariaLabel: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const ax = circles === 1 ? 200 : apart ? 120 : 165;
  const bx = apart ? 285 : 240;
  const r = circles === 1 ? 82 : apart ? 62 : 78;
  const cy = 118;
  const fade = clamp01(focusB);
  const fillFor = (on: boolean, tone: string) => (on ? { fill: tone, fillOpacity: 0.28 } : { fill: 'none' });
  return (
    <svg className="vz-svg" viewBox="0 0 400 236" role="img" aria-label={ariaLabel} direction="ltr">
      <defs>
        <clipPath id={`${uid}-a`}>
          <circle cx={ax} cy={cy} r={r} />
        </clipPath>
        <mask id={`${uid}-outsideA`}>
          <rect x="0" y="0" width="400" height="236" fill="white" />
          <circle cx={ax} cy={cy} r={r} fill="black" />
        </mask>
      </defs>
      <rect x={10} y={12} width={380} height={212} rx={14} style={{ fill: shade === 'notA' ? 'var(--orange)' : 'none', fillOpacity: shade === 'notA' ? 0.22 : 0, stroke: 'var(--border-strong)', strokeWidth: 2, opacity: 1 - fade * 0.6 }} mask={shade === 'notA' ? `url(#${uid}-outsideA)` : undefined} />
      {shade === 'notA' && <rect x={10} y={12} width={380} height={212} rx={14} style={{ fill: 'none', stroke: 'var(--border-strong)', strokeWidth: 2 }} />}
      <text x={26} y={44} className="vz-name" style={{ fontSize: 24, opacity: 1 - fade * 0.7 }}>
        Ω
      </text>
      <circle cx={ax} cy={cy} r={r} style={{ ...fillFor(shade === 'A' || shade === 'union', 'var(--primary)'), stroke: 'var(--primary)', strokeWidth: 3, opacity: 1 - fade * 0.55 }} />
      {circles === 2 && (
        <circle cx={bx} cy={cy} r={r} style={{ ...fillFor(shade === 'B' || shade === 'union' || fade > 0, 'var(--orange)'), fillOpacity: fade > 0 ? 0.12 + 0.12 * fade : shade === 'B' || shade === 'union' ? 0.28 : 0, stroke: 'var(--orange)', strokeWidth: 3 + fade * 2 }} />
      )}
      {circles === 2 && !apart && (shade === 'AB' || fade > 0) && <circle cx={bx} cy={cy} r={r} clipPath={`url(#${uid}-a)`} style={{ fill: 'var(--green)', fillOpacity: 0.45 }} />}
      <text x={circles === 1 ? ax : ax - r * 0.45} y={cy + 9} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 28, fill: 'var(--primary)', opacity: 1 - fade * 0.5 }}>
        {labels[0]}
      </text>
      {circles === 2 && (
        <text x={apart ? bx : bx + r * 0.45} y={cy + 9} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 28, fill: 'var(--orange)' }}>
          {labels[1]}
        </text>
      )}
      {shade === 'notA' && (
        <text x={340} y={205} textAnchor="middle" direction="rtl" className="vz-label-strong" style={{ fontSize: 22, fill: 'var(--orange)' }}>
          לא A
        </text>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Pitfalls with text: ✗ wrong · ✓ right                               */
/* ------------------------------------------------------------------ */

export function Pitfall({ show, current, wrong, right }: { show: boolean; current?: boolean; wrong: ReactNode; right?: ReactNode }) {
  return (
    <Reveal show={show} className="vz-mistake sp-pitfall">
      <div data-current={current ? 'true' : undefined}>
        <span className="sp-wrong">
          <span aria-hidden="true">✗</span> {wrong}
        </span>
        {right && (
          <span className="vz-right">
            <span aria-hidden="true">✓</span> {right}
          </span>
        )}
      </div>
    </Reveal>
  );
}

export function Pitfalls({ children }: { children: ReactNode }) {
  return <div className="sp-pitfalls">{children}</div>;
}

/* ------------------------------------------------------------------ */
/* A row of ✓ / ✗ shots                                                */
/* ------------------------------------------------------------------ */

export type Shot = 'hit' | 'miss' | 'any';

export function ShotsRow({ shots, shown = shots.length, brace, ariaLabel }: { shots: Shot[]; shown?: number; brace?: { from: number; to: number; text: string }; ariaLabel: string }) {
  const gap = 92;
  const width = Math.max(5, shots.length) * gap + 20;
  const x = (i: number) => 10 + gap / 2 + i * gap + ((Math.max(5, shots.length) - shots.length) * gap) / 2;
  return (
    <svg className="vz-svg" viewBox={`0 0 ${width} ${brace ? 180 : 122}`} role="img" aria-label={ariaLabel} direction="ltr">
      {shots.map((shot, i) => {
        const g = clamp01(shown - i);
        if (g <= 0) return null;
        const tone = shot === 'hit' ? 'var(--green)' : shot === 'miss' ? 'var(--red)' : 'var(--muted)';
        return (
          <g key={i} style={{ opacity: g }} transform={`translate(${x(i)}, 56) scale(${0.6 + 0.4 * g})`}>
            <circle r={34} style={{ fill: shot === 'any' ? 'var(--surface-2)' : tone, fillOpacity: shot === 'any' ? 1 : 0.16, stroke: tone, strokeWidth: 3, strokeDasharray: shot === 'any' ? '6 5' : undefined }} />
            <text y={12} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 34, fill: tone }}>
              {shot === 'hit' ? '✓' : shot === 'miss' ? '✗' : '?'}
            </text>
            <text y={64} textAnchor="middle" className="vz-label" style={{ fontSize: 20 }}>
              {i + 1}
            </text>
          </g>
        );
      })}
      {brace && (
        <g>
          <path d={`M ${x(brace.from) - 36} 140 Q ${x(brace.from) - 36} 150 ${x(brace.from) - 20} 150 L ${x(brace.to) + 20} 150 Q ${x(brace.to) + 36} 150 ${x(brace.to) + 36} 140`} style={{ fill: 'none', stroke: 'var(--primary)', strokeWidth: 2.5 }} />
          <text x={(x(brace.from) + x(brace.to)) / 2} y={170} textAnchor="middle" direction="rtl" className="vz-label-strong" style={{ fontSize: 23, fill: 'var(--primary)' }}>
            {brace.text}
          </text>
        </g>
      )}
    </svg>
  );
}
