import type { CSSProperties, ReactNode } from 'react';
import { Latex } from '../../components/Markdown';

/**
 * Building blocks for podcast scenes. Everything is plain SVG/HTML on the app's colour tokens, so
 * light and dark mode work without extra code. Diagrams read left to right, like the formulas.
 */

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Ease-out for motion driven by the audio clock. */
export const easeOut = (value: number) => 1 - Math.pow(1 - clamp01(value), 3);

/** 0 → 1 over `seconds`, starting `delay` seconds into the step. Full at once under reduced motion. */
export function ramp(stepTime: number, seconds = 0.8, delay = 0, reduced = false): number {
  if (reduced) return 1;
  return easeOut((stepTime - delay) / seconds);
}

const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';
export function sub(n: number | string): string {
  return String(n).replace(/\d/g, (digit) => SUBSCRIPTS[Number(digit)]);
}

export function Tex({ children, display = false, className = '' }: { children: string; display?: boolean; className?: string }) {
  return <Latex latex={children} display={display} className={`vz-tex ${className}`.trim()} />;
}

/** Fades and lifts its children in when `show` turns true. */
export function Reveal({ show, children, className = '', as = 'div', style }: { show: boolean; children: ReactNode; className?: string; as?: 'div' | 'span' | 'li'; style?: CSSProperties }) {
  const Tag = as;
  return (
    <Tag className={`vz-reveal ${className}`.trim()} data-show={show ? 'true' : 'false'} aria-hidden={show ? undefined : true} style={style}>
      {children}
    </Tag>
  );
}

/** A scene body: optional picture and optional text column, stacked on narrow boards. */
export function Split({ visual, children, ratio = 'even' }: { visual: ReactNode; children?: ReactNode; ratio?: 'even' | 'visual' | 'text' }) {
  return (
    <div className="vz-split" data-ratio={ratio}>
      <div className="vz-split-visual">{visual}</div>
      {children && <div className="vz-split-text">{children}</div>}
    </div>
  );
}

export interface LedgerLine {
  /** Step at which the line appears. */
  step: number;
  /** LaTeX, or any node. */
  tex?: string;
  node?: ReactNode;
  tone?: 'plain' | 'good' | 'bad' | 'key';
}

/**
 * A derivation that grows with the conversation: each line appears on its step, the newest one is
 * lit, older ones recede. Only the last `keep` visible lines stay, so long derivations scroll up.
 */
export function Ledger({ lines, step, keep = 4, size = 'md' }: { lines: LedgerLine[]; step: number; keep?: number; size?: 'md' | 'lg' }) {
  const visible = lines.filter((line) => line.step <= step);
  const shown = visible.slice(-keep);
  const newest = shown.length ? shown[shown.length - 1] : undefined;
  return (
    <ol className="vz-ledger" data-size={size}>
      {shown.map((line) => {
        const key = lines.indexOf(line);
        return (
          <li key={key} className="vz-line" data-tone={line.tone ?? 'plain'} data-current={line === newest && newest.step === step ? 'true' : undefined}>
            {line.tex ? <Tex>{line.tex}</Tex> : line.node}
          </li>
        );
      })}
    </ol>
  );
}

/** A pill with a short Hebrew note: "על זה יש ניקוד", "רק כש-q ≠ 1". */
export function Tag({ children, tone = 'key', show = true }: { children: ReactNode; tone?: 'key' | 'good' | 'bad' | 'warn'; show?: boolean }) {
  return (
    <Reveal as="span" show={show} className="vz-tag">
      <span data-tone={tone}>{children}</span>
    </Reveal>
  );
}

/** A title card for the time before the first scene. */
export function TitleCard({ label, title, chapter }: { label: string; title: string; chapter?: string }) {
  return (
    <div className="vz-title-card">
      <span className="vz-title-label">{label}</span>
      <h3 className="vz-title-text">{title}</h3>
      {chapter && <p className="vz-title-chapter">{chapter}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sequence bars                                                       */
/* ------------------------------------------------------------------ */

export interface TermBarsProps {
  values: number[];
  /** How many bars are drawn; fractions grow the last one. Defaults to all. */
  shown?: number;
  /** Text on the arcs between neighbours, e.g. `×2`. */
  ratio?: string;
  /** Value labels; defaults to the numbers themselves. */
  labels?: string[];
  /** Index labels under the bars; defaults to a₁, a₂, … */
  names?: string[];
  /** Colour of each bar: by default all primary. */
  tone?: (index: number) => 'primary' | 'accent' | 'muted' | 'good' | 'bad';
  /** A running total under the chart. */
  total?: { label?: string; format?: (value: number) => string };
  /** Fixed scale (max absolute value), so several charts compare honestly. */
  scale?: number;
  compact?: boolean;
}

export function TermBars({ values, shown = values.length, ratio, labels, names, tone, total, scale, compact = false }: TermBarsProps) {
  const n = values.length;
  const slot = 72;
  const width = Math.max(n, 3) * slot;
  const hasNegative = values.some((value) => value < 0);
  const arcs = Boolean(ratio) && !compact;
  const top = arcs ? 46 : compact ? 8 : 22;
  const bottom = compact ? 132 : 178;
  const base = hasNegative ? (top + bottom) / 2 + 6 : bottom;
  const room = hasNegative ? (bottom - top) / 2 - 14 : bottom - top - 18;
  const max = scale ?? Math.max(...values.map(Math.abs), 1e-9);
  const offset = (width - n * slot) / 2;
  const cx = (index: number) => offset + slot * index + slot / 2;
  const grown = (index: number) => clamp01(shown - index);
  // Only bars that have finished growing count, so the total moves in whole terms.
  const running = values.reduce((sum, value, index) => sum + (grown(index) >= 1 ? value : 0), 0);
  const height = bottom + (total ? 46 : compact ? 8 : 24);

  return (
    <svg className="vz-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`איברי הסדרה: ${values.slice(0, Math.ceil(shown)).join(', ')}`} direction="ltr">
      <line x1={offset + 8} x2={offset + n * slot - 8} y1={base} y2={base} className="vz-axis" />
      {values.map((value, index) => {
        const g = grown(index);
        if (g <= 0) return null;
        const h = Math.max(2, (Math.abs(value) / max) * room) * g;
        const y = value >= 0 ? base - h : base;
        const labelY = value >= 0 ? base - h - 8 : base + h + 18;
        const fill = tone?.(index) ?? 'primary';
        return (
          <g key={index} style={{ opacity: Math.min(1, g * 1.6) }}>
            <rect x={cx(index) - 20} y={y} width={40} height={h} rx={7} className={`vz-bar vz-fill-${fill}`} />
            {!compact && (
              <>
                <text x={cx(index)} y={labelY} className="vz-num" textAnchor="middle">
                  {labels?.[index] ?? formatNumber(value)}
                </text>
                <text x={cx(index)} y={bottom + 20} className="vz-name" textAnchor="middle">
                  {names?.[index] ?? `a${sub(index + 1)}`}
                </text>
              </>
            )}
          </g>
        );
      })}
      {arcs &&
        values.slice(1).map((_, index) => {
          const g = grown(index + 1);
          if (g <= 0) return null;
          const x1 = cx(index) + 6;
          const x2 = cx(index + 1) - 6;
          const mid = (x1 + x2) / 2;
          return (
            <g key={`arc-${index}`} style={{ opacity: g }}>
              <path d={`M ${x1} ${top - 4} Q ${mid} ${top - 30} ${x2} ${top - 4}`} className="vz-arc" markerEnd="url(#vz-head)" />
              <text x={mid} y={top - 22} className="vz-arc-label" textAnchor="middle">
                {ratio}
              </text>
            </g>
          );
        })}
      {total && (
        <text x={width / 2} y={bottom + 44} className="vz-total" textAnchor="middle">
          {total.label ?? 'סכום'}: {total.format ? total.format(running) : formatNumber(Math.round(running * 1000) / 1000)}
        </text>
      )}
      <ArrowHead />
    </svg>
  );
}

export function ArrowHead({ id = 'vz-head' }: { id?: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" className="vz-arrowhead" />
      </marker>
    </defs>
  );
}

export function formatNumber(value: number): string {
  if (Number.isInteger(value)) return value < 0 ? `−${Math.abs(value)}` : String(value);
  const fixed = Math.abs(value).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
  return value < 0 ? `−${fixed}` : fixed;
}

/* ------------------------------------------------------------------ */
/* Boxes in a row (a chain of terms, with arrows between)              */
/* ------------------------------------------------------------------ */

export interface ChainBox {
  /** LaTeX inside the box. */
  tex: string;
  /** Small caption under the box. */
  caption?: string;
  tone?: 'plain' | 'key' | 'good' | 'muted' | 'accent';
  show?: boolean;
}

export function Chain({ boxes, link, brace }: { boxes: ChainBox[]; link?: string; brace?: { text: string; show?: boolean } }) {
  return (
    <div className="vz-chain-wrap" dir="ltr">
      <div className="vz-chain">
        {boxes.map((box, index) => (
          <div key={index} className="vz-chain-cell">
            {index > 0 && (
              <Reveal as="span" show={box.show !== false} className="vz-chain-link">
                {link && <Tex>{link}</Tex>}
                <span className="vz-chain-arrow" aria-hidden="true">
                  →
                </span>
              </Reveal>
            )}
            <Reveal show={box.show !== false} className="vz-chain-box">
              <span data-tone={box.tone ?? 'plain'}>
                <Tex>{box.tex}</Tex>
              </span>
              {box.caption && <small>{box.caption}</small>}
            </Reveal>
          </div>
        ))}
      </div>
      {brace && (
        <Reveal show={brace.show !== false} className="vz-brace">
          <span dir="rtl">{brace.text}</span>
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Cards (properties, mistakes, summaries)                             */
/* ------------------------------------------------------------------ */

/** `stack`: one column on narrow boards, for cards with longer content. */
export function Cards({ children, columns = 3, stack = false }: { children: ReactNode; columns?: 1 | 2 | 3 | 4; stack?: boolean }) {
  return (
    <div className="vz-cards" data-columns={columns} data-stack={stack ? 'true' : undefined}>
      {children}
    </div>
  );
}

export function InfoCard({ show = true, title, children, tone = 'plain', current = false }: { show?: boolean; title?: ReactNode; children: ReactNode; tone?: 'plain' | 'key' | 'bad' | 'good'; current?: boolean }) {
  return (
    <Reveal show={show} className="vz-card">
      <div data-tone={tone} data-current={current ? 'true' : undefined}>
        {title && <div className="vz-card-title">{title}</div>}
        <div className="vz-card-body">{children}</div>
      </div>
    </Reveal>
  );
}

/** "✗ wrong → ✓ right" for the mistakes scene. */
export function Mistake({ show, wrong, right, note, current }: { show: boolean; wrong: string; right?: string; note?: string; current?: boolean }) {
  return (
    <Reveal show={show} className="vz-mistake">
      <div data-current={current ? 'true' : undefined}>
        <span className="vz-wrong">
          <span aria-hidden="true">✗</span> <Tex>{wrong}</Tex>
        </span>
        {right && (
          <span className="vz-right">
            <span aria-hidden="true">✓</span> <Tex>{right}</Tex>
          </span>
        )}
        {note && <span className="vz-mistake-note">{note}</span>}
      </div>
    </Reveal>
  );
}

/** Aligned rows of terms (e.g. S and qS one above the other), each cell lit, matched or struck out. */
export function Rows({ rows, state }: { rows: string[][]; state?: (column: number, row: number) => 'plain' | 'match' | 'gone' | 'key' }) {
  const columns = Math.max(...rows.map((row) => row.length));
  return (
    <div className="vz-rows" dir="ltr" style={{ gridTemplateColumns: `repeat(${columns}, auto)` }}>
      {rows.map((row, r) =>
        row.map((cell, c) => (
          <span key={`${r}-${c}`} className="vz-rows-cell" data-state={state?.(c, r) ?? 'plain'}>
            {cell ? <Tex>{cell}</Tex> : null}
          </span>
        )),
      )}
    </div>
  );
}

/** A big centred question, for the "wait, how can that be?" moments. */
export function Question({ children }: { children: ReactNode }) {
  return <p className="vz-question">{children}</p>;
}
