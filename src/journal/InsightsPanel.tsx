import { useMemo, useState } from 'react';
import { ChartScatter, Lightbulb, TableProperties } from 'lucide-react';
import { Accordion, Badge, Card, SectionTitle, Segmented } from '../components/ui';
import { formatShortDate } from '../lib/dates';
import { DotChart, type DotPoint } from './DotChart';
import { topicLabel } from './EntryList';
import { buildInsights, contextOf, coverageOf, eligibleEntries, metricsOf, sentenceOf, sleepHoursOf, type Complete, type Insight } from './insights';
import { agoLabels, AGO_VALUES, sleepPlaceLabels } from './labels';
import { dayPart, formatHours } from './time';
import type { JournalEntry } from './types';

export function practices(count: number): string {
  return count === 1 ? 'תרגול אחד' : `${count} תרגולים`;
}

export function ConfidenceBadge({ confidence }: { confidence: Insight['confidence'] }) {
  if (!confidence) return null;
  return confidence === 'firmer' ? (
    <Badge tone="blue" size="sm">
      מבוססת יותר
    </Badge>
  ) : (
    <Badge size="sm">ראשונית</Badge>
  );
}

function InsightItem({ insight }: { insight: Insight }) {
  const sentence = sentenceOf(insight);
  if (insight.scope.scope === 'none') {
    return (
      <li className="px-1 py-1.5 text-sm text-muted">
        {sentence.main}
        {sentence.scopeNote && ` ${sentence.scopeNote}`}
      </li>
    );
  }
  return (
    <li className="flex flex-col gap-1.5 rounded-2xl border border-border p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-muted">{insight.factor.title}</span>
        <ConfidenceBadge confidence={insight.confidence} />
      </div>
      <p className="text-base">{sentence.main}</p>
      {sentence.second && <p className="text-sm text-muted">{sentence.second}</p>}
      {sentence.scopeNote && <p className="text-sm text-muted">{sentence.scopeNote}</p>}
    </li>
  );
}

type Metric = 'pct' | 'slips';

function pointOf(entry: Complete, x: number | string, metric: Metric): DotPoint {
  const metrics = metricsOf(entry);
  const value = metric === 'pct' ? metrics.pct : metrics.slips10;
  const shown = metric === 'pct' ? `${Math.round(value)}%` : `${Math.round(value * 10) / 10} טעויות ל-10 שאלות`;
  return { x, y: value, tip: `${formatShortDate(entry.before.date)} · ${topicLabel(entry.after)} · ${shown}` };
}

function Charts({ used }: { used: Complete[] }) {
  const [metric, setMetric] = useState<Metric>('pct');
  const ctx = contextOf(used);
  const yMax = metric === 'pct' ? 100 : Math.max(5, Math.ceil(Math.max(0, ...used.map((entry) => metricsOf(entry).slips10))));
  const yLabel = metric === 'pct' ? 'אחוז הצלחה' : 'טעויות ל-10 שאלות';
  const hours = used.map(sleepHoursOf);
  const lo = Math.floor(Math.min(ctx.sleepThreshold - 1, ...hours));
  const hi = Math.ceil(Math.max(ctx.sleepThreshold + 1, ...hours));
  const fed = used.filter((entry) => entry.before.food);
  return (
    <Card>
      <SectionTitle
        icon={<ChartScatter size={18} />}
        title="גרפים"
        description="כל נקודה היא תרגול אחד, והקו הקצר הוא הממוצע של הקבוצה."
        actions={
          <Segmented
            label="מדד"
            value={metric}
            onChange={setMetric}
            options={[
              { value: 'pct', label: 'אחוז הצלחה' },
              { value: 'slips', label: 'טעויות חישוב וריכוז' },
            ]}
          />
        }
      />
      <div className="grid gap-6 md:grid-cols-2">
        <DotChart title="מול שעות שינה" points={used.map((entry) => pointOf(entry, sleepHoursOf(entry), metric))} domain={[lo, hi]} threshold={ctx.sleepThreshold} formatX={(value) => `${formatHours(Math.round(value * 2) / 2)} ש׳`} yMax={yMax} yLabel={yLabel} />
        <DotChart
          title="מול שעת היום"
          points={used.map((entry) => pointOf(entry, dayPart(entry.before.startTime), metric))}
          categories={[
            { key: 'morning', label: 'בוקר', note: 'כמו 572' },
            { key: 'noon', label: 'צהריים', note: 'כמו 571' },
            { key: 'evening', label: 'ערב' },
          ]}
          yMax={yMax}
          yLabel={yLabel}
        />
        <DotChart
          title="מול מקום השינה"
          points={used.map((entry) => pointOf(entry, entry.before.sleptAt, metric))}
          categories={[
            { key: 'home', label: sleepPlaceLabels.home },
            { key: 'mia', label: sleepPlaceLabels.mia },
          ]}
          yMax={yMax}
          yLabel={yLabel}
        />
        <DotChart title="מול הזמן מאז האוכל (רק כשאכלת)" points={fed.map((entry) => pointOf(entry, entry.before.food!.ago, metric))} categories={AGO_VALUES.map((ago) => ({ key: ago, label: agoLabels[ago] }))} yMax={yMax} yLabel={yLabel} />
      </div>
    </Card>
  );
}

function Coverage({ entries, used }: { entries: JournalEntry[]; used: Complete[] }) {
  const rows = coverageOf(entries);
  const morning = used.filter((entry) => dayPart(entry.before.startTime) === 'morning').length;
  const noon = used.filter((entry) => dayPart(entry.before.startTime) === 'noon').length;
  return (
    <Card>
      <SectionTitle icon={<TableProperties size={18} />} title="כיסוי הנתונים" description="כמה תרגולים יש בכל קבוצה, ומה חסר כדי שהשאלה תקבל תשובה עד הבגרות." />
      <p className="mb-3 rounded-xl bg-surface-2 px-3.5 py-2.5 text-sm">
        <b>תרגולי בוקר (כמו 572): {morning}</b> · <b>תרגולי צהריים (כמו 571): {noon}</b>. המתכון של כל יום בחינה נשען עליהם.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-start text-muted">
              <th className="py-2 text-start font-semibold">גורם</th>
              <th className="py-2 text-start font-semibold">קבוצה א</th>
              <th className="py-2 text-start font-semibold">קבוצה ב</th>
              <th className="py-2 text-start font-semibold">חסר</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.factorId} className="border-t border-border">
                <td className="py-2 pe-3 font-semibold">{row.title}</td>
                <td className="py-2 pe-3">
                  {row.nameA}: <span className="tabular-nums">{row.nA}</span>
                </td>
                <td className="py-2 pe-3">
                  {row.nameB}: <span className="tabular-nums">{row.nB}</span>
                </td>
                <td className={`py-2 ${row.missingA || row.missingB ? 'text-orange' : 'text-green'}`}>
                  {row.missingA || row.missingB ? [row.missingA ? `${row.nameA}: חסרים ${row.missingA}` : '', row.missingB ? `${row.nameB}: חסרים ${row.missingB}` : ''].filter(Boolean).join(' · ') : 'מספיק'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

/** Insight sentences, charts and data coverage. */
export function InsightsPanel({ entries }: { entries: JournalEntry[] }) {
  const { used, tooShort } = useMemo(() => eligibleEntries(entries), [entries]);
  const insights = useMemo(() => buildInsights(entries), [entries]);
  const main = insights.filter((insight) => !insight.factor.extra);
  const extra = insights.filter((insight) => insight.factor.extra);
  return (
    <>
      <Card>
        <SectionTitle icon={<Lightbulb size={18} />} title="תובנות" description="מה משפיע על הביצועים שלך, לפי התרגולים שתיעדת." />
        <p className="mb-4 rounded-xl bg-surface-2 px-3.5 py-2.5 text-sm">
          מבוסס על {practices(used.length)}. עם כל כך מעט נתונים כל תובנה היא רמז, לא הוכחה.
          {tooShort > 0 && ` ${tooShort === 1 ? 'תרגול קצר אחד (פחות מ-5 שאלות) לא נכלל' : `${tooShort} תרגולים קצרים (פחות מ-5 שאלות) לא נכללו`}.`}
        </p>
        <ul className="flex flex-col gap-2">
          {main.map((insight) => (
            <InsightItem key={insight.factor.id} insight={insight} />
          ))}
        </ul>
        <div className="mt-4">
          <Accordion title="גורמים נוספים" summary="איכות השינה, רמת הלחץ ורמת האנרגיה">
            <ul className="flex flex-col gap-2">
              {extra.map((insight) => (
                <InsightItem key={insight.factor.id} insight={insight} />
              ))}
            </ul>
          </Accordion>
        </div>
      </Card>
      <Charts used={used} />
      <Coverage entries={entries} used={used} />
    </>
  );
}
