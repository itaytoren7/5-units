import type { ReactNode, SVGProps } from 'react';
import { ArrowHead, Reveal, Tex, clamp01, easeOut, formatNumber } from '../kit';
import './word.css';

/**
 * Widgets for word problems (chapter 7) and growth/decay (10ב): the table that every motion,
 * work and percent problem lives on, roads, a running track, a river, a tank, a work bar,
 * duration bars, bars with multiplication factors, a beaker and the pitfalls list.
 */

export type WordTone = 'primary' | 'accent' | 'good' | 'bad' | 'muted';

const FILL: Record<WordTone, string> = {
  primary: 'var(--primary)',
  accent: 'var(--orange)',
  good: 'var(--green)',
  bad: 'var(--red)',
  muted: 'var(--muted)',
};

const HEBREW = /[\u0590-\u05FF]/;
type SvgTextProps = Omit<SVGProps<SVGTextElement>, 'children'> & { children: string };
/**
 * SVG text here sits inside direction="ltr", so a label mixing Hebrew with digits or Latin letters
 * ("45 קמ״ש", "לא B") would come out in the wrong order. A label with Hebrew is drawn as RTL text;
 * its anchor is mirrored so it stays at the same spot on screen.
 */
export function SvgText({ children, textAnchor, ...rest }: SvgTextProps) {
  if (!HEBREW.test(children)) {
    return (
      <text {...rest} textAnchor={textAnchor}>
        {children}
      </text>
    );
  }
  const anchor = textAnchor === 'middle' ? 'middle' : textAnchor === 'end' ? 'start' : 'end';
  return (
    <text {...rest} direction="rtl" textAnchor={anchor}>
      {children}
    </text>
  );
}

/* ------------------------------------------------------------------ */
/* The table                                                           */
/* ------------------------------------------------------------------ */

export interface TableRow {
  name: ReactNode;
  /** LaTeX per cell; null leaves an empty slot. */
  cells: Array<string | null>;
  show?: boolean;
}

/**
 * The motion/work table: a row per body (or leg), a column per quantity. `mark` lights cells:
 * key = what the step is about, good = result, bad = trap, accent = given.
 */
export function WordTable({ head, rows, mark }: { head: string[]; rows: TableRow[]; mark?: (row: number, col: number) => 'key' | 'good' | 'bad' | 'accent' | undefined }) {
  return (
    <table className="wd-table">
      <thead>
        <tr>
          <th aria-hidden="true" />
          {head.map((title) => (
            <th key={title} scope="col">
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, r) =>
          row.show === false ? null : (
            <tr key={r} className="wd-row">
              <td className="wd-name">{row.name}</td>
              {row.cells.map((cell, c) => (
                <td key={c} data-tone={mark?.(r, c)}>
                  {cell === null ? (
                    <span className="wd-empty">–</span>
                  ) : (
                    <span key={cell} className="wd-cell">
                      <Tex>{cell}</Tex>
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ),
        )}
      </tbody>
    </table>
  );
}

/* ------------------------------------------------------------------ */
/* Small HTML pieces                                                   */
/* ------------------------------------------------------------------ */

/** Short pills in a row ("הגיעו יחד", "הקדים בשעה"…). */
export function Chips({ items, show = true, tone = 'plain' }: { items: ReactNode[]; show?: boolean; tone?: 'plain' | 'key' | 'good' | 'bad' }) {
  return (
    <Reveal show={show} className="wd-chips">
      {items.map((item, index) => (
        <span key={index} className="wd-chip" data-tone={tone}>
          {item}
        </span>
      ))}
    </Reveal>
  );
}

/** Boxes with arrows between them, read right to left: סיפור ← טבלה ← משוואה. */
export function Flow({ items, active = -1 }: { items: ReactNode[]; active?: number }) {
  return (
    <div className="wd-flow">
      {items.map((item, index) => (
        <div key={index} className="wd-flow-cell">
          {index > 0 && (
            <span className="wd-flow-arrow" aria-hidden="true">
              ←
            </span>
          )}
          <span className="wd-flow-box" data-active={index === active ? 'true' : undefined}>
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

/** One line of the mistakes list: what people write, and what is right. */
export function Pitfall({ show, current, wrong, right }: { show: boolean; current?: boolean; wrong: ReactNode; right: ReactNode }) {
  return (
    <Reveal show={show} className="wd-pitfall">
      <div data-current={current ? 'true' : undefined}>
        <span className="wd-pit-wrong">
          <span aria-hidden="true">✗ </span>
          {wrong}
        </span>
        <span className="wd-pit-right">
          <span aria-hidden="true">✓ </span>
          {right}
        </span>
      </div>
    </Reveal>
  );
}

/** A big plain-language rule, e.g. "דרך = מהירות × זמן". */
export function Rule({ children, tone = 'key' }: { children: ReactNode; tone?: 'key' | 'good' | 'bad' }) {
  return (
    <p className="wd-rule" data-tone={tone}>
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Road (and river)                                                    */
/* ------------------------------------------------------------------ */

export interface RoadVehicle {
  /** Position along the road, in the road's units. */
  x: number;
  tone?: WordTone;
  /** Text above the vehicle (a speed, a name). */
  label?: string;
  kind?: 'car' | 'bike' | 'boat';
  /** 1 = facing right, -1 = facing left. */
  dir?: 1 | -1;
  show?: boolean;
}

export interface RoadSpan {
  from: number;
  to: number;
  label: string;
  tone?: WordTone;
  /** Second row of brackets. */
  row?: 0 | 1;
  show?: boolean;
}

export function Road({
  length,
  ends,
  vehicles,
  spans = [],
  marks = [],
  river = false,
  current,
  ariaLabel,
}: {
  length: number;
  /** Names of the two ends (left, right); '' for none. */
  ends?: [string, string];
  vehicles: RoadVehicle[];
  spans?: RoadSpan[];
  marks?: Array<{ x: number; label: string; tone?: WordTone; show?: boolean }>;
  river?: boolean;
  /** Label of the river current (drawn as arrows). */
  current?: string;
  ariaLabel: string;
}) {
  const x0 = 40;
  const x1 = 560;
  const y = 104;
  const X = (value: number) => x0 + (value / length) * (x1 - x0);
  const hasSecondRow = spans.some((span) => span.row === 1 && span.show !== false);
  const hasSpans = spans.some((span) => span.show !== false);
  const height = y + (hasSpans ? 66 : 34) + (hasSecondRow ? 30 : 0);
  return (
    <svg className="vz-svg wd-road" viewBox={`0 0 600 ${height}`} role="img" aria-label={ariaLabel} direction="ltr">
      {river ? (
        <g>
          <rect x={x0 - 20} y={y - 18} width={x1 - x0 + 40} height={40} rx={10} style={{ fill: 'var(--blue-soft)' }} />
          {[0.12, 0.37, 0.62, 0.87].map((f) => (
            <path key={f} d={`M ${x0 + f * (x1 - x0) - 20} ${y + 12} l 26 0`} style={{ stroke: 'var(--blue-strong)', strokeWidth: 2.5 }} markerEnd="url(#wd-current)" />
          ))}
          {current && (
            <SvgText x={x1 + 16} y={y + 50} className="vz-label-strong" textAnchor="end" style={{ fill: 'var(--blue)', fontSize: 22 }}>
              {current}
            </SvgText>
          )}
          <defs>
            <marker id="wd-current" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--blue-strong)' }} />
            </marker>
          </defs>
        </g>
      ) : (
        <rect x={x0} y={y - 5} width={x1 - x0} height={10} rx={5} style={{ fill: 'var(--surface-3)', stroke: 'var(--border-strong)', strokeWidth: 1 }} />
      )}
      {ends &&
        ends.map((end, index) =>
          end ? (
            <g key={index}>
              <line x1={index ? x1 : x0} x2={index ? x1 : x0} y1={y - 26} y2={y + 26} style={{ stroke: 'var(--text)', strokeWidth: 3 }} />
              <SvgText x={index ? x1 : x0} y={y - 74} className="vz-label-strong" textAnchor="middle" style={{ fontSize: 24 }}>
                {end}
              </SvgText>
            </g>
          ) : null,
        )}
      {marks
        .filter((mark) => mark.show !== false)
        .map((mark) => (
          <g key={`m${mark.x}`}>
            <line x1={X(mark.x)} x2={X(mark.x)} y1={y - 66} y2={y + 22} style={{ stroke: FILL[mark.tone ?? 'good'], strokeWidth: 2, strokeDasharray: '5 4' }} />
            <SvgText x={X(mark.x)} y={y - 74} className="vz-label-strong" textAnchor="middle" style={{ fill: FILL[mark.tone ?? 'good'], fontSize: 24 }}>
              {mark.label}
            </SvgText>
          </g>
        ))}
      {spans
        .filter((span) => span.show !== false)
        .map((span, index) => {
          const sy = y + 36 + (span.row === 1 ? 30 : 0);
          const a = X(Math.min(span.from, span.to));
          const b = X(Math.max(span.from, span.to));
          const tone = FILL[span.tone ?? 'primary'];
          return (
            <g key={`s${index}`}>
              <path d={`M ${a} ${sy - 7} L ${a} ${sy} L ${b} ${sy} L ${b} ${sy - 7}`} style={{ fill: 'none', stroke: tone, strokeWidth: 2.5 }} />
              {b - a > 26 && (
                <SvgText x={(a + b) / 2} y={sy + 24} className="vz-label-strong" textAnchor="middle" style={{ fill: tone, fontSize: 23 }}>
                  {span.label}
                </SvgText>
              )}
            </g>
          );
        })}
      {vehicles
        .filter((vehicle) => vehicle.show !== false)
        .map((vehicle, index) => (
          <Vehicle
            key={index}
            cx={X(vehicle.x)}
            baseY={river ? y + 2 : y - 6}
            tone={FILL[vehicle.tone ?? 'primary']}
            label={vehicle.label}
            kind={vehicle.kind ?? (river ? 'boat' : 'car')}
            dir={vehicle.dir ?? 1}
          />
        ))}
    </svg>
  );
}

function Vehicle({ cx, baseY, tone, label, kind, dir }: { cx: number; baseY: number; tone: string; label?: string; kind: 'car' | 'bike' | 'boat'; dir: 1 | -1 }) {
  const flip = `translate(${cx} ${baseY}) scale(${dir} 1)`;
  return (
    <g>
      <g transform={flip}>
        {kind === 'car' && (
          <>
            <rect x={-22} y={-20} width={44} height={16} rx={6} style={{ fill: tone }} />
            <path d="M -10 -20 L -4 -30 L 10 -30 L 15 -20 Z" style={{ fill: tone }} />
            <circle cx={-12} cy={-3} r={5} style={{ fill: 'var(--text)' }} />
            <circle cx={12} cy={-3} r={5} style={{ fill: 'var(--text)' }} />
          </>
        )}
        {kind === 'bike' && (
          <>
            <circle cx={-12} cy={-8} r={8} style={{ fill: 'none', stroke: tone, strokeWidth: 3 }} />
            <circle cx={12} cy={-8} r={8} style={{ fill: 'none', stroke: tone, strokeWidth: 3 }} />
            <path d="M -12 -8 L -2 -22 L 8 -22 M -2 -22 L 2 -8 L 12 -8 L 6 -24" style={{ fill: 'none', stroke: tone, strokeWidth: 3, strokeLinejoin: 'round' }} />
          </>
        )}
        {kind === 'boat' && (
          <>
            <path d="M -26 -10 L 26 -10 L 16 4 L -18 4 Z" style={{ fill: tone }} />
            <path d="M -4 -10 L -4 -34 L 14 -12 Z" style={{ fill: tone, opacity: 0.7 }} />
          </>
        )}
      </g>
      {label && (
        <SvgText x={cx} y={baseY - (kind === 'boat' ? 40 : 36)} className="vz-label-strong" textAnchor="middle" style={{ fill: tone, fontSize: 22 }}>
          {label}
        </SvgText>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Circular track                                                      */
/* ------------------------------------------------------------------ */

export function Track({ length, runners, meet, center }: { length: number; runners: Array<{ pos: number; tone: WordTone; label: string }>; meet?: number; center?: string }) {
  const cx = 150;
  const cy = 130;
  const r = 92;
  const at = (pos: number, extra = 0): [number, number] => {
    const angle = -Math.PI / 2 + (pos / length) * 2 * Math.PI;
    return [cx + Math.cos(angle) * (r + extra), cy + Math.sin(angle) * (r + extra)];
  };
  return (
    <svg className="vz-svg" viewBox="0 0 300 260" role="img" aria-label="מסלול ריצה מעגלי עם שני רצים" direction="ltr">
      <circle cx={cx} cy={cy} r={r} style={{ fill: 'none', stroke: 'var(--surface-3)', strokeWidth: 16 }} />
      <circle cx={cx} cy={cy} r={r} style={{ fill: 'none', stroke: 'var(--border-strong)', strokeWidth: 1.5 }} />
      <line x1={cx} x2={cx} y1={cy - r - 14} y2={cy - r + 14} style={{ stroke: 'var(--text)', strokeWidth: 3 }} />
      {center && (
        <SvgText x={cx} y={cy + 8} className="vz-label-strong" textAnchor="middle" style={{ fontSize: 24 }}>
          {center}
        </SvgText>
      )}
      {meet !== undefined && <circle cx={at(meet)[0]} cy={at(meet)[1]} r={15} style={{ fill: 'none', stroke: 'var(--green)', strokeWidth: 3 }} />}
      {runners.map((runner, index) => {
        const [x, y] = at(runner.pos);
        const [lx, ly] = at(runner.pos, index === 0 ? 30 : -30);
        return (
          <g key={index}>
            <circle cx={x} cy={y} r={9} style={{ fill: FILL[runner.tone] }} />
            <SvgText x={lx} y={ly + 7} className="vz-label-strong" textAnchor="middle" style={{ fill: FILL[runner.tone], fontSize: 20 }}>
              {runner.label}
            </SvgText>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Clock (minutes as a fraction of an hour)                            */
/* ------------------------------------------------------------------ */

export function ClockPie({ fraction, label }: { fraction: number; label?: string }) {
  const cx = 100;
  const cy = 100;
  const r = 78;
  const f = clamp01(fraction);
  const angle = -Math.PI / 2 + f * 2 * Math.PI;
  const large = f > 0.5 ? 1 : 0;
  const end: [number, number] = [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  return (
    <svg className="vz-svg" viewBox="0 0 200 228" role="img" aria-label={label ?? 'שעון'} direction="ltr" style={{ maxHeight: '11em' }}>
      <circle cx={cx} cy={cy} r={r} style={{ fill: 'var(--surface-2)', stroke: 'var(--border-strong)', strokeWidth: 2 }} />
      {f > 0 && f < 1 && <path d={`M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${large} 1 ${end[0]} ${end[1]} Z`} style={{ fill: 'var(--primary)', fillOpacity: 0.35 }} />}
      {f >= 1 && <circle cx={cx} cy={cy} r={r} style={{ fill: 'var(--primary)', fillOpacity: 0.35 }} />}
      {Array.from({ length: 12 }, (_, i) => {
        const a = -Math.PI / 2 + (i / 12) * 2 * Math.PI;
        const inner = i % 3 === 0 ? r - 14 : r - 8;
        return (
          <line
            key={i}
            x1={cx + Math.cos(a) * inner}
            y1={cy + Math.sin(a) * inner}
            x2={cx + Math.cos(a) * r}
            y2={cy + Math.sin(a) * r}
            style={{ stroke: 'var(--text)', strokeWidth: i % 3 === 0 ? 3 : 1.5 }}
          />
        );
      })}
      <line x1={cx} y1={cy} x2={end[0] * 0.85 + cx * 0.15} y2={end[1] * 0.85 + cy * 0.15} style={{ stroke: 'var(--primary)', strokeWidth: 4, strokeLinecap: 'round' }} />
      <circle cx={cx} cy={cy} r={5} style={{ fill: 'var(--text)' }} />
      {label && (
        <SvgText x={cx} y={218} className="vz-label-strong" textAnchor="middle" style={{ fontSize: 24 }}>
          {label}
        </SvgText>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Work: a bar for "the whole job = 1", and a tank                     */
/* ------------------------------------------------------------------ */

export interface WorkPart {
  value: number;
  tone: WordTone;
  label?: string;
}

/**
 * The whole job as one bar. Parts fill it left to right; `ticks` splits it into equal slices
 * (hours of the slow worker, quarters…); `marks` are captions under chosen points.
 */
export function WorkBar({ parts, ticks = 0, marks = [], title }: { parts: WorkPart[]; ticks?: number; marks?: Array<{ at: number; label: string }>; title?: string }) {
  const x0 = 20;
  const x1 = 580;
  const y = title ? 36 : 14;
  const h = 52;
  const W = x1 - x0;
  let cursor = 0;
  const pieces = parts.map((part) => {
    const width = Math.max(0, Math.min(1 - cursor, part.value)) * W;
    const x = x0 + cursor * W;
    cursor += part.value;
    return { ...part, x, width };
  });
  const done = parts.reduce((sum, part) => sum + part.value, 0);
  return (
    <svg className="vz-svg" viewBox={`0 0 600 ${y + h + (marks.length ? 40 : 10)}`} role="img" aria-label={`הושלמו ${Math.round(done * 100)} אחוז מהעבודה`} direction="ltr">
      {title && (
        <SvgText x={x1} y={24} className="vz-label" textAnchor="end" style={{ fontSize: 22 }}>
          {title}
        </SvgText>
      )}
      <rect x={x0} y={y} width={W} height={h} rx={10} style={{ fill: 'var(--surface-2)' }} />
      {pieces.map((piece, index) => (piece.width > 0.5 ? <rect key={index} x={piece.x} y={y} width={piece.width} height={h} style={{ fill: FILL[piece.tone], fillOpacity: 0.85 }} /> : null))}
      {ticks > 1 &&
        Array.from({ length: ticks - 1 }, (_, i) => (
          <line key={i} x1={x0 + ((i + 1) / ticks) * W} x2={x0 + ((i + 1) / ticks) * W} y1={y} y2={y + h} style={{ stroke: 'var(--surface)', strokeWidth: 2, strokeOpacity: 0.7 }} />
        ))}
      <rect x={x0} y={y} width={W} height={h} rx={10} style={{ fill: 'none', stroke: 'var(--border-strong)', strokeWidth: 1.5 }} />
      {pieces.map((piece, index) =>
        piece.label && piece.width > 40 ? (
          <SvgText key={index} x={piece.x + piece.width / 2} y={y + h / 2 + 9} textAnchor="middle" className="vz-label-strong" style={{ fill: 'var(--surface)', fontSize: 26 }}>
            {piece.label}
          </SvgText>
        ) : null,
      )}
      {marks.map((mark, index) => (
        <g key={index}>
          <line x1={x0 + mark.at * W} x2={x0 + mark.at * W} y1={y + h} y2={y + h + 8} style={{ stroke: 'var(--text)', strokeWidth: 2 }} />
          <SvgText x={x0 + mark.at * W} y={y + h + 32} textAnchor={mark.at > 0.95 ? 'end' : mark.at < 0.05 ? 'start' : 'middle'} className="vz-label" style={{ fontSize: 22 }}>
            {mark.label}
          </SvgText>
        </g>
      ))}
    </svg>
  );
}

/** A pool: water level 0–1, a tap filling at the top and optionally a drain at the bottom. */
export function Tank({ level, inflow, outflow, ticks = 0, tickLabels }: { level: number; inflow?: string; outflow?: string; ticks?: number; tickLabels?: string[] }) {
  const left = 70;
  const right = 230;
  const top = 50;
  const bottom = 210;
  const H = bottom - top;
  const water = clamp01(level) * H;
  return (
    <svg className="vz-svg" viewBox="0 0 300 250" role="img" aria-label={`בריכה מלאה ב-${Math.round(clamp01(level) * 100)} אחוז`} direction="ltr" style={{ maxHeight: '12em' }}>
      {water > 0 && <rect x={left} y={bottom - water} width={right - left} height={water} style={{ fill: 'var(--blue-strong)', fillOpacity: 0.35 }} />}
      {water > 0 && <line x1={left} x2={right} y1={bottom - water} y2={bottom - water} style={{ stroke: 'var(--blue-strong)', strokeWidth: 3 }} />}
      <path d={`M ${left} ${top} L ${left} ${bottom} L ${right} ${bottom} L ${right} ${top}`} style={{ fill: 'none', stroke: 'var(--text)', strokeWidth: 3.5, strokeLinejoin: 'round' }} />
      {ticks > 1 &&
        Array.from({ length: ticks - 1 }, (_, i) => {
          const ty = bottom - ((i + 1) / ticks) * H;
          return (
            <g key={i}>
              <line x1={right} x2={right + 10} y1={ty} y2={ty} style={{ stroke: 'var(--text)', strokeWidth: 2 }} />
              {tickLabels?.[i] && (
                <SvgText x={right + 14} y={ty + 7} className="vz-label" style={{ fontSize: 20 }}>
                  {tickLabels[i]}
                </SvgText>
              )}
            </g>
          );
        })}
      {inflow && (
        <g>
          <path d={`M 20 22 L ${left + 30} 22 L ${left + 30} 40`} style={{ fill: 'none', stroke: 'var(--primary)', strokeWidth: 8, strokeLinejoin: 'round' }} />
          <path d={`M ${left + 30} 44 l 0 26`} style={{ stroke: 'var(--primary)', strokeWidth: 3 }} markerEnd="url(#wd-tank-in)" />
          <SvgText x={left + 44} y={30} className="vz-label-strong" style={{ fill: 'var(--primary)', fontSize: 24 }}>
            {inflow}
          </SvgText>
        </g>
      )}
      {outflow && (
        <g>
          <path d={`M ${right - 30} ${bottom} L ${right - 30} ${bottom + 18} L 290 ${bottom + 18}`} style={{ fill: 'none', stroke: 'var(--orange)', strokeWidth: 8, strokeLinejoin: 'round' }} />
          <SvgText x={right - 40} y={bottom + 30} className="vz-label-strong" textAnchor="end" style={{ fill: 'var(--orange)', fontSize: 24 }}>
            {outflow}
          </SvgText>
        </g>
      )}
      <defs>
        <marker id="wd-tank-in" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--primary)' }} />
        </marker>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Durations side by side                                              */
/* ------------------------------------------------------------------ */

export interface DurationRow {
  label: string;
  value: number;
  tone?: WordTone;
  /** Text at the end of the bar; defaults to the number. */
  text?: string;
  show?: boolean;
  /** Draw it struck through (a wrong guess). */
  wrong?: boolean;
}

/** Horizontal bars for times (or anything) to compare; a bracket can mark the difference of the first two. */
export function DurationBars({ rows, max, gap }: { rows: DurationRow[]; max: number; gap?: { label: string; show?: boolean } }) {
  const labelW = 150;
  const x0 = labelW + 10;
  const x1 = 540;
  const rowH = 52;
  const scale = (x1 - x0) / max;
  const height = rows.length * rowH + (gap && gap.show !== false ? 34 : 6);
  return (
    <svg className="vz-svg" viewBox={`0 0 600 ${height}`} role="img" aria-label={rows.map((row) => `${row.label}: ${row.text ?? row.value}`).join(', ')} direction="ltr">
      {rows.map((row, index) => {
        if (row.show === false) return null;
        const y = index * rowH + 8;
        const w = Math.max(2, row.value * scale);
        const tone = FILL[row.tone ?? 'primary'];
        return (
          <g key={index}>
            <SvgText x={labelW} y={y + 27} textAnchor="end" className="vz-label-strong" style={{ fontSize: 22 }}>
              {row.label}
            </SvgText>
            <rect x={x0} y={y + 6} width={w} height={30} rx={7} style={{ fill: tone, fillOpacity: row.wrong ? 0.35 : 0.85 }} />
            <SvgText x={x0 + w + 8} y={y + 29} className="vz-label-strong" style={{ fill: tone, fontSize: 22, textDecoration: row.wrong ? 'line-through' : undefined }}>
              {row.text ?? formatNumber(row.value)}
            </SvgText>
          </g>
        );
      })}
      {gap &&
        gap.show !== false &&
        rows.length >= 2 &&
        (() => {
          const a = x0 + rows[1].value * scale;
          const b = x0 + rows[0].value * scale;
          const y = rows.length * rowH + 8;
          return (
            <g>
              <path d={`M ${a} ${y - 6} L ${a} ${y} L ${b} ${y} L ${b} ${y - 6}`} style={{ fill: 'none', stroke: 'var(--orange)', strokeWidth: 2.5 }} />
              <SvgText x={(a + b) / 2} y={y + 24} textAnchor="middle" className="vz-label-strong" style={{ fill: 'var(--orange)', fontSize: 22 }}>
                {gap.label}
              </SvgText>
            </g>
          );
        })()}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Bars with a factor on each arrow                                    */
/* ------------------------------------------------------------------ */

export interface FactorBarsProps {
  values: number[];
  /** Text on the arrow into bar i+1 (index i), e.g. `×1.2`, `+25%`; null for none. */
  arcs?: Array<string | null>;
  /** Text above each bar; defaults to the value. */
  labels?: string[];
  /** Text under each bar. */
  names?: string[];
  /** Bars drawn so far; fractions grow the last one. */
  shown?: number;
  tones?: Array<WordTone | undefined>;
  /** Tone of each arc label. */
  arcTones?: Array<WordTone | undefined>;
  /** A dashed level to compare against (e.g. the starting price). */
  reference?: { value: number; label?: string; show?: boolean };
  /** Value of the tallest possible bar, to keep the scale fixed while values change. */
  scaleMax?: number;
}

export function FactorBars({ values, arcs = [], labels, names, shown = values.length, tones = [], arcTones = [], reference, scaleMax }: FactorBarsProps) {
  const n = values.length;
  const slot = 150;
  const plotWidth = Math.max(n, 2) * slot;
  // A labelled reference line gets its label in a margin on the right, clear of the bars.
  const margin = reference?.label ? 110 : 0;
  const width = plotWidth + margin;
  const top = 64;
  const base = 222;
  const max = scaleMax ?? Math.max(...values, reference?.value ?? 0);
  const room = base - top - 30;
  const offset = (plotWidth - n * slot) / 2;
  const cx = (index: number) => offset + slot * index + slot / 2;
  const grown = (index: number) => clamp01(shown - index);
  const height = base + (names ? 34 : 10);
  return (
    <svg
      className="vz-svg"
      style={{ maxWidth: `${(width / slot) * 125}px`, marginInline: 'auto' }}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={values
        .slice(0, Math.ceil(shown))
        .map((v) => formatNumber(v))
        .join(' ← ')}
      direction="ltr"
    >
      <line x1={offset + 10} x2={offset + n * slot - 10} y1={base} y2={base} className="vz-axis" />
      {reference && reference.show !== false && (
        <g>
          <line
            x1={offset + 4}
            x2={offset + n * slot - 4}
            y1={base - (reference.value / max) * room}
            y2={base - (reference.value / max) * room}
            style={{ stroke: 'var(--muted)', strokeWidth: 2, strokeDasharray: '7 6' }}
          />
          {reference.label && (
            <SvgText x={offset + n * slot + 4} y={base - (reference.value / max) * room + 8} className="vz-label-strong" style={{ fontSize: 24, fill: 'var(--muted)' }}>
              {reference.label}
            </SvgText>
          )}
        </g>
      )}
      {values.map((value, index) => {
        const g = easeOut(grown(index));
        if (g <= 0) return null;
        const h = Math.max(3, (value / max) * room) * g;
        const tone = FILL[tones[index] ?? 'primary'];
        return (
          <g key={index} style={{ opacity: Math.min(1, g * 1.5) }}>
            <rect x={cx(index) - 34} y={base - h} width={68} height={h} rx={9} style={{ fill: tone }} />
            <SvgText x={cx(index)} y={base - h - 10} textAnchor="middle" className="vz-num" style={{ fontSize: 26 }}>
              {labels?.[index] ?? formatNumber(value)}
            </SvgText>
            {names?.[index] && (
              <SvgText x={cx(index)} y={base + 28} textAnchor="middle" className="vz-label" style={{ fontSize: 20 }}>
                {names[index]}
              </SvgText>
            )}
          </g>
        );
      })}
      {values.slice(1).map((_, index) => {
        const text = arcs[index];
        const g = grown(index + 1);
        if (!text || g <= 0) return null;
        const a = cx(index) + 12;
        const b = cx(index + 1) - 12;
        const tone = FILL[arcTones[index] ?? 'primary'];
        return (
          <g key={`arc${index}`} style={{ opacity: Math.min(1, g * 1.5) }}>
            <path d={`M ${a} 42 Q ${(a + b) / 2} 14 ${b} 42`} className="vz-arc" markerEnd="url(#wd-fb-head)" />
            <SvgText x={(a + b) / 2} y={22} textAnchor="middle" className="vz-label-strong" style={{ fill: tone, fontSize: 24 }}>
              {text}
            </SvgText>
          </g>
        );
      })}
      <ArrowHead id="wd-fb-head" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Beaker (concentration)                                              */
/* ------------------------------------------------------------------ */

/** A beaker whose height is the total amount; the solute is the darker band at the bottom. */
export function Beaker({ total, solute, max, soluteLabel, totalLabel }: { total: number; solute: number; max: number; soluteLabel: string; totalLabel: string }) {
  const left = 60;
  const right = 190;
  const bottom = 222;
  const H = 180;
  const liquid = (total / max) * H;
  const salt = (solute / max) * H;
  return (
    <svg className="vz-svg" viewBox="0 0 330 240" role="img" aria-label={`${totalLabel}, ${soluteLabel}`} direction="ltr" style={{ maxHeight: '12em' }}>
      <rect x={left} y={bottom - liquid} width={right - left} height={liquid} style={{ fill: 'var(--blue-strong)', fillOpacity: 0.28, transition: 'all 500ms' }} />
      <rect x={left} y={bottom - salt} width={right - left} height={salt} style={{ fill: 'var(--orange)', fillOpacity: 0.8 }} />
      <path
        d={`M ${left - 6} ${bottom - H - 12} L ${left} ${bottom - H} L ${left} ${bottom} L ${right} ${bottom} L ${right} ${bottom - H} L ${right + 6} ${bottom - H - 12}`}
        style={{ fill: 'none', stroke: 'var(--text)', strokeWidth: 3.5, strokeLinejoin: 'round' }}
      />
      <SvgText x={right + 14} y={bottom - salt / 2 + 8} className="vz-label-strong" style={{ fill: 'var(--orange)', fontSize: 22 }}>
        {soluteLabel}
      </SvgText>
      <SvgText x={right + 14} y={bottom - liquid + 8} className="vz-label-strong" style={{ fontSize: 22 }}>
        {totalLabel}
      </SvgText>
    </svg>
  );
}

/** Animation helper: a value that runs 0 → `to` over `seconds` of the step (end state under reduced motion). */
export function run(stepTime: number, seconds: number, reduced: boolean, to = 1, delay = 0): number {
  if (reduced) return to;
  return to * clamp01((stepTime - delay) / seconds);
}
