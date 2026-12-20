import { useState } from 'react';

export interface DotPoint {
  /** A number on a continuous axis, or a category key. */
  x: number | string;
  y: number;
  /** Tooltip: date, topic, value. */
  tip: string;
}

export interface DotCategory {
  key: string;
  label: string;
  /** A small line above the column ("כמו 572"). */
  note?: string;
}

const W = 480;
const H = 250;
const PAD = { top: 30, right: 16, bottom: 50, left: 40 };
const IW = W - PAD.left - PAD.right;
const IH = H - PAD.top - PAD.bottom;

function mean(values: number[]): number | null {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
}

/**
 * Every practice is one dot, and a short line marks each group's average. With ~15 dots this is the
 * most honest chart: the spread and the number of practices are visible, and no bar hides a group of two.
 * Same conventions as ScoreChart: viewBox, tokens, LTR wrapper, tooltip on hover and focus, hidden table.
 */
export function DotChart({
  title,
  points,
  categories,
  domain,
  threshold,
  formatX = (value) => String(value),
  yMax,
  yLabel,
}: {
  title: string;
  points: DotPoint[];
  categories?: DotCategory[];
  /** Continuous axis range. */
  domain?: [number, number];
  /** Dashed line on a continuous axis; the two sides are the groups. */
  threshold?: number;
  formatX?: (value: number) => string;
  yMax: number;
  yLabel: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const y = (value: number) => PAD.top + (1 - Math.min(value, yMax) / yMax) * IH;
  const band = categories ? IW / categories.length : 0;
  const catCenter = (key: string) => PAD.left + band * (categories!.findIndex((category) => category.key === key) + 0.5);
  const [lo, hi] = domain ?? [0, 1];
  const xc = (value: number) => PAD.left + ((Math.min(Math.max(value, lo), hi) - lo) / (hi - lo || 1)) * IW;

  // Spread dots that share a column a little, so none hides another.
  const seen = new Map<string, number>();
  const positions = points.map((point) => {
    if (typeof point.x === 'string') {
      const index = seen.get(point.x) ?? 0;
      seen.set(point.x, index + 1);
      const offset = ((index % 5) - 2) * 7;
      return { cx: catCenter(point.x) + offset, cy: y(point.y) };
    }
    return { cx: xc(point.x), cy: y(point.y) };
  });

  const means: Array<{ x1: number; x2: number; value: number; n: number }> = [];
  if (categories) {
    for (const category of categories) {
      const values = points.filter((point) => point.x === category.key).map((point) => point.y);
      const value = mean(values);
      if (value !== null) means.push({ x1: catCenter(category.key) - 26, x2: catCenter(category.key) + 26, value, n: values.length });
    }
  } else if (threshold !== undefined) {
    const below = points.filter((point) => typeof point.x === 'number' && point.x < threshold).map((point) => point.y);
    const above = points.filter((point) => typeof point.x === 'number' && point.x >= threshold).map((point) => point.y);
    const b = mean(below);
    const a = mean(above);
    if (b !== null) means.push({ x1: PAD.left + 6, x2: xc(threshold) - 6, value: b, n: below.length });
    if (a !== null) means.push({ x1: xc(threshold) + 6, x2: W - PAD.right - 6, value: a, n: above.length });
  }

  const ticks = [0, yMax / 2, yMax];
  const active = hover !== null ? points[hover] : null;

  return (
    <figure className="m-0 flex flex-col gap-2">
      <figcaption className="text-sm font-semibold">{title}</figcaption>
      <div className="relative" dir="ltr">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${title}: ${points.length} תרגולים`}>
          {ticks.map((tick) => (
            <g key={tick}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(tick)} y2={y(tick)} stroke="var(--border)" strokeWidth={1} />
              <text x={PAD.left - 8} y={y(tick) + 4} textAnchor="end" fontSize={12} fill="var(--muted)" fontFamily="inherit">
                {Number.isInteger(tick) ? tick : tick.toFixed(1)}
              </text>
            </g>
          ))}
          {categories?.map((category) => {
            const count = points.filter((point) => point.x === category.key).length;
            return (
              <g key={category.key}>
                <text x={catCenter(category.key)} y={H - 28} textAnchor="middle" fontSize={13} fontWeight={600} fill="var(--text)" fontFamily="inherit" direction="rtl">
                  {category.label}
                </text>
                <text x={catCenter(category.key)} y={H - 10} textAnchor="middle" fontSize={12} fill="var(--muted)" fontFamily="inherit" direction="rtl">
                  {count} תרגולים
                </text>
                {category.note && (
                  <text x={catCenter(category.key)} y={16} textAnchor="middle" fontSize={12} fontWeight={600} fill="var(--primary)" fontFamily="inherit" direction="rtl">
                    {category.note}
                  </text>
                )}
              </g>
            );
          })}
          {!categories && domain && (
            <>
              {[lo, (lo + hi) / 2, hi].map((tick) => (
                <text key={tick} x={xc(tick)} y={H - 28} textAnchor="middle" fontSize={12} fill="var(--muted)" fontFamily="inherit">
                  {formatX(tick)}
                </text>
              ))}
              {threshold !== undefined && (
                <>
                  <line x1={xc(threshold)} x2={xc(threshold)} y1={PAD.top - 6} y2={PAD.top + IH} stroke="var(--muted)" strokeDasharray="4 4" />
                  <text x={xc(threshold)} y={16} textAnchor="middle" fontSize={12} fontWeight={600} fill="var(--muted)" fontFamily="inherit" direction="rtl">
                    סף: {formatX(threshold)}
                  </text>
                </>
              )}
            </>
          )}
          {means.map((line, index) => (
            <line key={index} x1={line.x1} x2={line.x2} y1={y(line.value)} y2={y(line.value)} stroke="var(--text)" strokeWidth={2} strokeLinecap="round" opacity={0.7}>
              <title>{`ממוצע: ${Math.round(line.value * 10) / 10} (${line.n} תרגולים)`}</title>
            </line>
          ))}
          {points.map((point, index) => (
            <circle
              key={index}
              cx={positions[index].cx}
              cy={positions[index].cy}
              r={hover === index ? 7 : 5.5}
              fill="var(--primary)"
              fillOpacity={0.78}
              stroke="var(--surface)"
              strokeWidth={1.5}
              tabIndex={0}
              aria-label={point.tip}
              onMouseEnter={() => setHover(index)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(index)}
              onBlur={() => setHover(null)}
            />
          ))}
          <text x={6} y={PAD.top - 12} fontSize={11} fill="var(--muted)" fontFamily="inherit" direction="rtl" textAnchor="start">
            {yLabel}
          </text>
        </svg>
        {active && hover !== null && (
          <div className="pointer-events-none absolute rounded-xl border border-border bg-surface px-3 py-2 text-sm shadow-md" style={{ left: `${(positions[hover].cx / W) * 100}%`, top: `${Math.max(0, (positions[hover].cy / H) * 100 - 30)}%`, transform: 'translateX(-50%)' }} dir="rtl">
            {active.tip}
          </div>
        )}
        {points.length === 0 && <div className="absolute inset-0 grid place-items-center text-sm text-muted" dir="rtl">אין עדיין תרגולים להצגה</div>}
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>
          {points.map((point, index) => (
            <tr key={index}>
              <td>{typeof point.x === 'number' ? formatX(point.x) : categories?.find((category) => category.key === point.x)?.label}</td>
              <td>{point.tip}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
