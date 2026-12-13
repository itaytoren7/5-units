import { Cards, InfoCard, Ledger, Reveal, Rows, Split, Tag, Tex, easeOut } from '../kit';
import { Plot, type PlotPoint, type PlotSegment } from '../plot';
import { Slip, Space, along, boxFaces } from '../widgets/vectors';
import type { EpisodeVisuals } from '../types';

/* 9א · וקטורים גאומטריים. Each scene starts on the caption sentence in `at`. */

type XY = [number, number];
const ov = (s: string) => `\\overrightarrow{${s}}`;
const lerp = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/* ---------- The parallelogram ABCD with AB = a, AD = b ---------- */

const PA: XY = [0, 0];
const PB: XY = [4, 0];
const PD: XY = [1.5, 2.5];
const PC: XY = [5.5, 2.5];
const PM: XY = [2.75, 1.25];

function Parallelogram({ segments = [], points = [], sides = true }: { segments?: PlotSegment[]; points?: PlotPoint[]; sides?: boolean }) {
  return (
    <Plot
      ariaLabel="מקבילית ABCD עם AB שווה a ו-AD שווה b"
      x={[-0.7, 6.3]}
      y={[-0.8, 3.3]}
      equal
      axes={false}
      size={26}
      segments={[
        { from: PB, to: PC, tone: 'muted', dashed: true, width: 2, show: sides },
        { from: PD, to: PC, tone: 'muted', dashed: true, width: 2, show: sides },
        { from: PA, to: PB, tone: 'primary', arrow: true, width: 3.5, label: { text: 'a', dy: 28 } },
        { from: PA, to: PD, tone: 'accent', arrow: true, width: 3.5, label: { text: 'b', dx: -18, dy: 0 } },
        ...segments,
      ]}
      points={[
        { at: PA, label: 'A', place: 'sw', tone: 'text', r: 4 },
        { at: PB, label: 'B', place: 'se', tone: 'text', r: 4 },
        { at: PC, label: 'C', place: 'ne', tone: 'text', r: 4 },
        { at: PD, label: 'D', place: 'nw', tone: 'text', r: 4 },
        ...points,
      ]}
    />
  );
}

/* ---------- Triangle ABC with AB = a, AC = b, BD:DC = 2:1, E the midpoint of AB ---------- */

const TA: XY = [0, 0];
const TB: XY = [6, 0];
const TC: XY = [2, 4];
const TD: XY = [10 / 3, 8 / 3];
const TE: XY = [3, 0];
const TG: XY = [2.5, 2];

function Triangle({ segments = [], points = [], showD = true, showE = true, ratio = true }: { segments?: PlotSegment[]; points?: PlotPoint[]; showD?: boolean; showE?: boolean; ratio?: boolean }) {
  return (
    <Plot
      ariaLabel="משולש ABC: AB הוא a, AC הוא b, D על BC ביחס 2 ל-1, E אמצע AB"
      x={[-0.8, 6.8]}
      y={[-0.8, 4.6]}
      equal
      axes={false}
      size={26}
      polygons={[{ points: [TA, TB, TC], tone: 'muted', width: 1.5 }]}
      segments={[
        { from: TA, to: TB, tone: 'primary', arrow: true, width: 3.5, label: { text: 'a', t: 0.25, dy: 30 } },
        { from: TA, to: TC, tone: 'accent', arrow: true, width: 3.5, label: { text: 'b', t: 0.45, dx: -20, dy: 0 } },
        ...segments,
      ]}
      labels={[
        { at: [4.95, 1.55], text: '2', tone: 'muted', show: showD && ratio },
        { at: [2.95, 3.55], text: '1', tone: 'muted', show: showD && ratio },
      ]}
      points={[
        { at: TA, label: 'A', place: 'sw', tone: 'text', r: 4 },
        { at: TB, label: 'B', place: 'se', tone: 'text', r: 4 },
        { at: TC, label: 'C', place: 'n', tone: 'text', r: 4 },
        { at: TD, label: 'D', place: 'ne', tone: 'good', show: showD },
        { at: TE, label: 'E', place: 's', tone: 'good', show: showE },
        ...points,
      ]}
    />
  );
}

/* ---------- A segment AB split at P, with the "weights" as masses on a seesaw ---------- */

function Seesaw({ t, masses, midpoint }: { t: number; masses: boolean; midpoint?: boolean }) {
  const x0 = 70;
  const x1 = 530;
  const y = 108;
  const px = x0 + (x1 - x0) * t;
  const wA = 1 - t;
  const wB = t;
  const radius = (w: number) => 10 + 30 * Math.sqrt(w);
  return (
    <svg className="vz-svg" viewBox="0 0 600 200" style={{ maxWidth: 440 }} role="img" aria-label="קטע AB עם נקודה P: המשקל של כל קצה הוא החלק הרחוק ממנו" direction="ltr">
      <line x1={x0} x2={x1} y1={y} y2={y} className="vz-axis" style={{ strokeWidth: 4 }} />
      <path d={`M ${px} ${y + 4} L ${px - 16} ${y + 34} L ${px + 16} ${y + 34} Z`} style={{ fill: 'var(--surface-3)', stroke: 'var(--border-strong)', strokeWidth: 2, opacity: masses ? 1 : 0, transition: 'opacity 300ms' }} />
      <text x={(x0 + px) / 2} y={y - 18} className="vz-label-strong" textAnchor="middle" style={{ fontSize: 28, fill: 'var(--primary)' }}>
        {midpoint ? '1' : 'm'}
      </text>
      <text x={(px + x1) / 2} y={y - 18} className="vz-label-strong" textAnchor="middle" style={{ fontSize: 28, fill: 'var(--orange)' }}>
        {midpoint ? '1' : 'n'}
      </text>
      <g style={{ opacity: masses ? 1 : 0, transition: 'opacity 300ms' }}>
        <circle cx={x0} cy={y - radius(wA) - 2} r={radius(wA)} style={{ fill: 'var(--orange)', fillOpacity: 0.85 }} />
        <text x={x0} y={y - radius(wA) + 7} textAnchor="middle" className="vz-label-strong" style={{ fill: 'var(--surface)', fontSize: 24 }}>
          {midpoint ? '1' : 'n'}
        </text>
        <circle cx={x1} cy={y - radius(wB) - 2} r={radius(wB)} style={{ fill: 'var(--primary)', fillOpacity: 0.85 }} />
        <text x={x1} y={y - radius(wB) + 7} textAnchor="middle" className="vz-label-strong" style={{ fill: 'var(--surface)', fontSize: 24 }}>
          {midpoint ? '1' : 'm'}
        </text>
      </g>
      <circle cx={x0} cy={y} r={7} className="vz-dot" />
      <circle cx={x1} cy={y} r={7} className="vz-dot" />
      <circle cx={px} cy={y} r={8} className="vz-fill-good" />
      <text x={x0} y={y + 62} className="vz-label-strong" textAnchor="middle" style={{ fontSize: 28 }}>
        A
      </text>
      <text x={x1} y={y + 62} className="vz-label-strong" textAnchor="middle" style={{ fontSize: 28 }}>
        B
      </text>
      <text x={px} y={y + 62} className="vz-label-strong" textAnchor="middle" style={{ fontSize: 28, fill: 'var(--green)' }}>
        P
      </text>
    </svg>
  );
}

/* ---------- Scenes ---------- */

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'פרק חדש, וקטורים.',
      title: 'וקטורים בבגרות',
      steps: ['בשאלה 2 של פרק א', 'לרוב השאלה משלבת', 'אבל לפני המרחב'],
      render: ({ step, stepTime, reduced }) => {
        const box = boxFaces([0, 0, 0], [2, 3, 1.6]);
        const diag = step >= 2 ? along(stepTime, 1.4, reduced) : 0;
        return (
          <div className="vz-center">
            <Tag show={step >= 1}>שאלון 572 · פרק א · שאלה 2</Tag>
            <div style={{ width: '100%', maxWidth: 360, opacity: step >= 2 ? 1 : 0.25, transition: 'opacity 400ms' }}>
              <Space
                ariaLabel="תיבה במערכת צירים, עם וקטור לאורך האלכסון"
                axes={{ x: 2.8, y: 4, z: 2.4 }}
                solids={[{ faces: box, tone: 'text' }]}
                segments={[{ from: [0, 0, 0], to: [2, 3, 1.6], tone: 'primary', arrow: true, width: 3.5, progress: diag, show: step >= 2 }]}
              />
            </div>
            <Reveal show={step >= 3}>
              <p className="vz-note">אבל קודם: מה זה וקטור בכלל?</p>
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'אז מה זה וקטור?',
      title: 'מה זה וקטור',
      steps: ['חץ. יש לו אורך', 'איפה הוא נמצא לא משנה'],
      render: ({ step, stepTime, reduced }) => {
        const d: XY = [3, 2];
        const start: XY = [0.6, 1.2];
        const targets: XY[] = [
          [5.2, 3.2],
          [6.3, 0.3],
        ];
        const slide = step >= 2 ? easeOut(along(stepTime, 1.6, reduced)) : 0;
        const copies: PlotSegment[] = targets.map((target) => {
          const from = lerp(start, target, slide);
          return { from, to: [from[0] + d[0], from[1] + d[1]], tone: 'primary', arrow: true, width: 3.5, show: step >= 2, label: { text: 'a', dx: -14, dy: -6 } };
        });
        return (
          <Split
            visual={
              <Plot
                ariaLabel="וקטור הוא חץ: אורך וכיוון. העתקים באותו אורך ובאותו כיוון הם אותו וקטור"
                x={[0, 10]}
                y={[0, 5.6]}
                equal
                axes={false}
                size={26}
                segments={[{ from: start, to: [start[0] + d[0], start[1] + d[1]], tone: 'primary', arrow: true, width: 3.5, label: { text: 'a', dx: -14, dy: -6 } }, ...copies]}
              />
            }
          >
            <div className="vz-center">
              <Tag show={step >= 1}>אורך + כיוון</Tag>
              <Reveal show={step >= 2}>
                <p className="vz-note">המקום לא משנה: כל החצים האלה הם אותו וקטור</p>
              </Reveal>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'איך מחברים חצים?',
      title: 'כלל המשולש',
      steps: ['כלל המשולש: מצמידים', 'בשפה של אותיות', 'האות האמצעית נבלעת'],
      render: ({ step, stepTime, reduced }) => {
        const A: XY = [0.4, 0.4];
        const B: XY = [4, 1.4];
        const b: XY = [2.4, 2.2];
        const parked: XY = [0.4, 2.4];
        const slide = step >= 1 ? easeOut(along(stepTime, 1.5, reduced)) : 0;
        const sum = step >= 1 ? along(stepTime, 1.2, reduced, 1.6) : 0;
        const from = lerp(parked, B, slide);
        const C: XY = [B[0] + b[0], B[1] + b[1]];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="כלל המשולש: מצמידים את תחילת b לסוף a, והסכום הוא החץ מההתחלה לסוף"
                x={[0, 7.2]}
                y={[-0.2, 4.4]}
                equal
                axes={false}
                size={26}
                segments={[
                  { from: A, to: B, tone: 'primary', arrow: true, width: 3.5, label: { text: 'a', dy: 30 } },
                  { from, to: [from[0] + b[0], from[1] + b[1]], tone: 'accent', arrow: true, width: 3.5, label: { text: 'b', dx: 16, dy: 0 } },
                  { from: A, to: C, tone: 'good', arrow: true, width: 3.5, progress: sum, label: { text: 'a + b', dx: -30, dy: -6 } },
                ]}
                points={[
                  { at: A, label: 'A', place: 'sw', tone: 'text', r: 4, show: step >= 2 },
                  { at: B, label: 'B', place: 'se', tone: 'text', r: 4, show: step >= 2 },
                  { at: C, label: 'C', place: 'ne', tone: 'text', r: 4, show: step >= 2 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>מצמידים את תחילת השני לסוף הראשון</span> },
                { step: 2, tex: `${ov('AB')} + ${ov('BC')} = ${ov('AC')}`, tone: 'key' },
              ]}
            />
            <Tag show={step >= 3}>האות האמצעית נבלעת</Tag>
          </Split>
        );
      },
    },
    {
      at: 'ומה עם המקבילית שתמיד מציירים?',
      title: 'כלל המקבילית',
      steps: ['אם שני הווקטורים יוצאים מאותה נקודה', 'במקבילית ABCD, אם AB זה a'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Parallelogram
              sides={step >= 1}
              segments={[{ from: PA, to: PC, tone: 'good', arrow: true, width: 3.5, progress: step >= 1 ? along(stepTime, 1.4, reduced, 0.8) : 0, label: { text: 'a + b', t: 0.62, dx: -10, dy: -14 } }]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, node: <span>אותו דבר מזווית אחרת</span> },
              { step: 1, node: <span>משלימים למקבילית, והאלכסון מאותה נקודה הוא הסכום</span> },
              { step: 2, tex: `${ov('AC')} = \\vec a + \\vec b`, tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואלכסון השני?',
      title: 'האלכסון השני: חיסור',
      steps: ['זה b פחות a', 'הסבר: BD שווה BA', 'חיסור וקטורים זה חיבור של הנגדי'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Parallelogram
              segments={[
                { from: PB, to: PA, tone: 'bad', arrow: true, width: 3, dashed: true, show: step >= 2, progress: step >= 2 ? along(stepTime, 1, reduced) : 0, label: { text: '−a', dy: -10 } },
                { from: PB, to: PD, tone: 'good', arrow: true, width: 3.5, progress: along(stepTime + (step >= 1 ? 10 : 0), 1.4, reduced), label: { text: 'b − a', t: 0.4, dx: 26, dy: -10 } },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, node: <span>BD, מ-B ל-D</span> },
              { step: 1, tex: `${ov('BD')} = \\vec b - \\vec a`, tone: 'key' },
              { step: 2, tex: `${ov('BD')} = ${ov('BA')} + ${ov('AD')} = -\\vec a + \\vec b` },
              { step: 3, node: <span>חיסור = חיבור של הנגדי</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'וכלל שתשתמשו בו כל הזמן',
      title: 'סוף פחות התחלה',
      steps: ['סוף פחות התחלה.', 'תמיד סוף פחות התחלה.'],
      render: ({ step, stepTime, reduced }) => {
        const O: XY = [0, 0];
        const A: XY = [1, 2.6];
        const B: XY = [4.6, 1.4];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="הווקטור AB שווה וקטור המקום של B פחות וקטור המקום של A"
                x={[-0.6, 5.6]}
                y={[-0.6, 3.4]}
                equal
                axes={false}
                size={26}
                segments={[
                  { from: O, to: A, tone: 'accent', arrow: true, width: 3, label: { text: 'OA', dx: -26, dy: 0 } },
                  { from: O, to: B, tone: 'primary', arrow: true, width: 3, label: { text: 'OB', dy: 28 } },
                  { from: A, to: B, tone: 'good', arrow: true, width: 3.5, progress: along(stepTime + (step >= 1 ? 10 : 0), 1.2, reduced, 0.6), label: { text: 'AB', dy: -12 } },
                ]}
                points={[
                  { at: O, label: 'O', place: 'sw', tone: 'muted', r: 4 },
                  { at: A, label: 'A', place: 'nw', tone: 'text', r: 4 },
                  { at: B, label: 'B', place: 'e', tone: 'text', r: 4 },
                ]}
              />
            }
          >
            <Ledger size="lg" step={step} lines={[{ step: 0, tex: `${ov('AB')} = ${ov('OB')} - ${ov('OA')}`, tone: 'key' }]} />
            <Tag show={step >= 1} tone={step >= 2 ? 'warn' : 'key'}>
              סוף פחות התחלה{step >= 2 ? ' · תמיד' : ''}
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'וכפל במספר?',
      title: 'כפל במספר',
      steps: ['3a הוא חץ באותו כיוון', 'אם המספר שלילי'],
      render: ({ step, stepTime, reduced }) => {
        const d: XY = [1.4, 0.6];
        const s1: XY = [0.3, 2.6];
        const s2: XY = [0.3, 1.2];
        const s3: XY = [5.6, 0.6];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="כפל וקטור במספר: 3a באותו כיוון ופי 3 ארוך, מינוס חצי a בכיוון ההפוך"
                x={[0, 6.3]}
                y={[-0.2, 3.8]}
                equal
                axes={false}
                size={26}
                segments={[
                  { from: s1, to: [s1[0] + d[0], s1[1] + d[1]], tone: 'primary', arrow: true, width: 3.5, label: { text: 'a', dy: -12 } },
                  { from: s2, to: [s2[0] + 3 * d[0], s2[1] + 3 * d[1]], tone: 'good', arrow: true, width: 3.5, show: step >= 1, progress: step >= 1 ? along(stepTime + (step >= 2 ? 10 : 0), 1.6, reduced) : 0, label: { text: '3a', dy: -12 } },
                  { from: s3, to: [s3[0] - 0.5 * d[0], s3[1] - 0.5 * d[1]], tone: 'bad', arrow: true, width: 3.5, show: step >= 2, progress: step >= 2 ? along(stepTime, 1, reduced) : 0, label: { text: '−½a', dy: -14 } },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>כופלים את האורך, שומרים על הכיוון</span> },
                { step: 1, node: <span>3a: אותו כיוון, פי 3 ארוך</span>, tone: 'good' },
                { step: 2, node: <span>מספר שלילי הופך את הכיוון</span>, tone: 'bad' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומכאן המבחן הכי חשוב',
      title: 'מקבילים ⇔ כפולה',
      steps: ['אם a שווה k כפול b', 'אם לא קיים כזה k'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger size="lg" step={step} lines={[{ step: 0, tex: '\\vec a \\parallel \\vec b \\iff \\vec a = k\\,\\vec b', tone: 'key' }]} />
          <Cards columns={2}>
            <InfoCard show={step >= 1} title="קיים k" tone="good" current={step === 1}>
              <span>מקבילים ✓</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="אין k כזה" tone="bad" current={step === 2}>
              <span>לא מקבילים ✗</span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'ומה זה נותן לי?',
      title: 'שלוש נקודות על ישר',
      steps: ['אם AB הוא כפולה של AC'],
      render: ({ step, stepTime, reduced }) => {
        const A: XY = [0.5, 0.5];
        const B: XY = [2.5, 1.5];
        const C: XY = [5.5, 3];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="AB כפולה של AC, שניהם יוצאים מ-A, לכן A, B, C על ישר אחד"
                x={[0, 6.4]}
                y={[-0.2, 3.6]}
                equal
                axes={false}
                size={26}
                segments={[
                  { from: [-0.5, 0], to: [6.5, 3.5], tone: 'muted', dashed: true, width: 1.8, show: step >= 1, progress: step >= 1 ? along(stepTime, 1.2, reduced, 1.2) : 0 },
                  { from: A, to: C, tone: 'accent', arrow: true, width: 3.5, label: { text: 'AC', t: 0.75, dy: -14 } },
                  { from: A, to: B, tone: 'primary', arrow: true, width: 5, show: step >= 1, label: { text: 'AB', dy: 30 } },
                ]}
                points={[
                  { at: A, label: 'A', place: 'nw', tone: 'text', r: 4 },
                  { at: B, label: 'B', place: 'nw', tone: 'text', r: 4 },
                  { at: C, label: 'C', place: 'nw', tone: 'text', r: 4 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>להוכיח ששלוש נקודות על ישר אחד</span> },
                { step: 1, tex: `${ov('AB')} = k\\,${ov('AC')}`, tone: 'key' },
                { step: 1, node: <span>מקבילים ויוצאים מ-A ← על ישר אחד</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'דוגמה במישור.',
      title: 'דוגמה: על ישר אחד?',
      steps: ['הווקטור AB הוא (2, 4)', 'הווקטור AC הוא (5, 10)', 'ו-(5, 10) שווה 2.5', 'אז הנקודות על ישר אחד', 'ואם היו מקבלים (5, 9)?', '5 חלקי 2 זה 2.5', 'אז אין k משותף', 'היחס חייב להיות זהה'],
      render: ({ step }) => {
        const second = step >= 5;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="הנקודות A(1,1), B(3,5), C(6,11) על ישר אחד; עם (5,9) במקום (5,10) — לא"
                x={[-0.5, 7.5]}
                y={[-0.6, 12]}
                width={420}
                height={420}
                ticks={{ x: [2, 4, 6], y: [2, 4, 6, 8, 10] }}
                size={24}
                segments={[
                  { from: [0, -1], to: [6.5, 12], tone: 'muted', dashed: true, width: 1.8, show: step >= 4 },
                  { from: [1, 1], to: [3, 5], tone: 'primary', arrow: true, width: 3.5, show: step >= 1 },
                  { from: [1, 1], to: [6, 11], tone: 'good', arrow: true, width: 3, show: step >= 2 && !second },
                  { from: [1, 1], to: [6, 10], tone: 'bad', arrow: true, width: 3, show: second },
                ]}
                points={[
                  { at: [1, 1], label: 'A', place: 'e', tone: 'text' },
                  { at: [3, 5], label: 'B', place: 'w', tone: 'text' },
                  { at: [6, 11], label: 'C', place: 'w', tone: 'good', show: !second },
                  { at: [6, 10], label: 'C', place: 'e', tone: 'bad', show: second },
                ]}
              />
            }
            ratio="text"
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: 'A(1,1),\\ B(3,5),\\ C(6,11)' },
                { step: 1, tex: `${ov('AB')} = (2,\\,4)` },
                { step: 2, tex: `${ov('AC')} = (5,\\,10)` },
                { step: 3, tex: '(5,10) = 2.5\\cdot(2,4)', tone: 'good' },
                { step: 4, node: <span>על ישר אחד ✓</span>, tone: 'good' },
                { step: 5, tex: `${ov('AC')} = (5,\\,9)\\ ?` },
                { step: 6, tex: '\\tfrac52 = 2.5,\\quad \\tfrac94 = 2.25', tone: 'bad' },
                { step: 7, node: <span>אין k משותף ← לא על ישר אחד</span>, tone: 'bad' },
              ]}
            />
            <Tag show={step >= 8} tone="warn">
              היחס זהה בכל הרכיבים
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'מה זה קומבינציה ליניארית?',
      title: 'קומבינציה ליניארית',
      steps: ['זה סתם שם לביטוי', 'לוקחים שני וקטורים', 'בבגרות נותנים לכם ציור'],
      render: ({ step, stepTime, reduced }) => {
        const a: XY = [1.2, 0.3];
        const b: XY = [0.35, 0.95];
        const t2 = stepTime + (step >= 3 ? 10 : 0);
        const first = step >= 2 ? along(t2, 1.4, reduced) : step >= 1 ? 1 : 0;
        const second = step >= 2 ? along(t2, 1.4, reduced, 1.5) : step >= 1 ? 1 : 0;
        const twoA: XY = [2 * a[0], 2 * a[1]];
        const end: XY = [twoA[0] + 3 * b[0], twoA[1] + 3 * b[1]];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="הקומבינציה 2a ועוד 3b: כופלים כל וקטור במספר ומחברים"
                x={[-0.4, 4]}
                y={[-0.4, 3.8]}
                equal
                axes={false}
                size={26}
                segments={[
                  { from: [0, 0], to: a, tone: 'primary', arrow: true, width: 3.5, label: { text: 'a', dy: 28 } },
                  { from: [0, 0], to: b, tone: 'accent', arrow: true, width: 3.5, label: { text: 'b', dx: -16, dy: 0 } },
                  { from: [0, 0], to: twoA, tone: 'primary', arrow: true, width: 2.5, dashed: true, progress: first, show: step >= 1, label: { text: '2a', t: 0.8, dy: 30 } },
                  { from: twoA, to: end, tone: 'accent', arrow: true, width: 2.5, dashed: true, progress: second, show: step >= 1, label: { text: '3b', dx: 22, dy: 0 } },
                  { from: [0, 0], to: end, tone: 'good', arrow: true, width: 3.5, show: step >= 2, progress: step >= 2 ? along(t2, 1, reduced, 3) : 0, label: { text: '2a + 3b', t: 0.55, dx: -48, dy: 0 } },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>נשמע מפחיד?</span> },
                { step: 1, tex: '2\\vec a + 3\\vec b', tone: 'key' },
                { step: 2, node: <span>כופלים כל וקטור במספר, ומחברים</span> },
                { step: 3, node: <span>בבגרות: להביע וקטור בעזרת שני וקטורים מסומנים</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'למשל במקבילית ABCD עם AB שווה a',
      title: 'אמצע האלכסון',
      steps: ['M היא אמצע האלכסון AC', 'AC זה a ועוד b, ו-M באמצע', 'נכון. ומה זה BM?', 'BM שווה BA ועוד AM', 'מינוס a ועוד חצי a', 'זה מינוס חצי a ועוד חצי b', 'וזה בדיוק חצי מ-BD', 'כלומר M היא גם אמצע BD', 'הוכחנו שהאלכסונים'],
      render: ({ step }) => (
        <Split
          visual={
            <Parallelogram
              segments={[
                { from: PA, to: PC, tone: 'muted', dashed: true, width: 1.8, show: step >= 1 },
                { from: PB, to: PD, tone: 'muted', dashed: true, width: 1.8, show: step >= 7 },
                { from: PA, to: PM, tone: 'good', arrow: true, width: 3.5, show: step >= 2 && step < 4 },
                { from: PB, to: PM, tone: 'good', arrow: true, width: 3.5, show: step >= 3 },
              ]}
              points={[{ at: PM, label: 'M', place: 'n', tone: 'good', show: step >= 1 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>M אמצע AC</span> },
              { step: 2, tex: `${ov('AM')} = \\tfrac12\\vec a + \\tfrac12\\vec b` },
              { step: 4, tex: `${ov('BM')} = ${ov('BA')} + ${ov('AM')}` },
              { step: 5, tex: '= -\\vec a + \\tfrac12\\vec a + \\tfrac12\\vec b' },
              { step: 6, tex: `${ov('BM')} = -\\tfrac12\\vec a + \\tfrac12\\vec b`, tone: 'key' },
              { step: 7, tex: `${ov('BM')} = \\tfrac12(\\vec b - \\vec a) = \\tfrac12${ov('BD')}`, tone: 'good' },
              { step: 8, node: <span>M היא גם אמצע BD</span>, tone: 'good' },
            ]}
          />
          <Tag show={step >= 9} tone="good">
            האלכסונים חוצים זה את זה
          </Tag>
        </Split>
      ),
    },
    {
      at: 'מה זה וקטור מקום?',
      title: 'וקטור מקום',
      steps: ['קובעים נקודת ייחוס O', 'וקטור המקום של נקודה P', 'ככה כל נקודה הופכת לווקטור'],
      render: ({ step, stepTime, reduced }) => {
        const others: XY[] = [
          [-2, 2.2],
          [1.5, 3.2],
          [-1.2, -1.5],
          [3.6, -1],
        ];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="וקטור המקום של P הוא החץ מהראשית O אל P"
                x={[-3, 5]}
                y={[-2.2, 3.8]}
                equal
                ticks={{ x: [-2, 2, 4], y: [-2, 2] }}
                size={24}
                segments={[
                  { from: [0, 0], to: [3, 2], tone: 'primary', arrow: true, width: 3.5, show: step >= 2, progress: step >= 2 ? along(stepTime + (step >= 3 ? 10 : 0), 1.2, reduced) : 0, label: { text: 'OP', dy: -14 } },
                  ...others.map((p, i): PlotSegment => ({ from: [0, 0], to: p, tone: 'muted', arrow: true, width: 2.2, show: step >= 3, progress: step >= 3 ? along(stepTime, 0.8, reduced, i * 0.35) : 0 })),
                ]}
                points={[
                  { at: [0, 0], label: 'O', place: 'sw', tone: 'text', show: step >= 1 },
                  { at: [3, 2], label: 'P', place: 'ne', tone: 'primary' },
                  ...others.map((p): PlotPoint => ({ at: p, tone: 'muted', r: 4, show: step >= 3 })),
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>נקודת ייחוס: הראשית O</span> },
                { step: 2, tex: `P \\;\\longleftrightarrow\\; ${ov('OP')}`, tone: 'key' },
                { step: 3, node: <span>כל חישוב על נקודות ← חישוב על וקטורים</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'והנוסחה החשובה: נקודה P על הקטע AB',
      title: 'חלוקת קטע ביחס m:n',
      steps: ['וקטור המקום של P שווה n כפול', 'רגע, למה n ליד A', 'כי המשקל של כל קצה', 'אם P קרובה ל-A', 'בדיקה פשוטה: אמצע הקטע'],
      render: ({ step, stepTime, reduced }) => {
        let t = 0.36;
        if (step === 4) t = 0.36 - 0.22 * easeOut(along(stepTime, 2.2, reduced));
        if (step >= 5) t = 0.5;
        return (
          <div className="vz-center">
            <Seesaw t={t} masses={step >= 3} midpoint={step >= 5} />
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 0, tex: 'AP : PB = m : n' },
                { step: 1, tex: `${ov('OP')} = \\dfrac{n\\,${ov('OA')} + m\\,${ov('OB')}}{m + n}`, tone: 'key' },
                { step: 5, tex: `m = n = 1:\\quad ${ov('OP')} = \\dfrac{${ov('OA')} + ${ov('OB')}}{2}`, tone: 'good' },
              ]}
            />
            <Tag show={step >= 2 && step < 5} tone={step >= 3 ? 'key' : 'warn'}>
              {step >= 3 ? 'המשקל של כל קצה = החלק הרחוק ממנו' : 'למה n ליד A?'}
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'דוגמה. A היא (1, 2), B היא (7, 5).',
      title: 'דוגמה: חלוקה ביחס 1:2',
      steps: ['P על AB כך ש-AP ל-PB', 'אז m שווה 1, n שווה 2', 'וקטור המקום של P הוא 2 כפול', 'זה (2, 4) ועוד (7, 5)', 'ובדיקה: AP זה (2, 1)', 'אפשר גם בלי הנוסחה', 'AB הוא (6, 3), שליש'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="A(1,2), B(7,5), והנקודה P(3,3) מחלקת את AB ביחס 1 ל-2"
              x={[-0.4, 8]}
              y={[-0.4, 6]}
              equal
              ticks={{ x: [1, 3, 5, 7], y: [2, 3, 5] }}
              grid
              size={22}
              segments={[
                { from: [1, 2], to: [7, 5], tone: 'muted', width: 2 },
                { from: [1, 2], to: [3, 3], tone: 'primary', arrow: true, width: 3.5, show: step >= 5, label: { text: '(2,1)', dx: 16, dy: 28 } },
                { from: [3, 3], to: [7, 5], tone: 'accent', arrow: true, width: 3.5, show: step >= 5, label: { text: '(4,2)', dy: -14 } },
              ]}
              points={[
                { at: [1, 2], label: 'A', place: 'sw', tone: 'text' },
                { at: [7, 5], label: 'B', place: 'se', tone: 'text' },
                { at: [3, 3], label: 'P(3,3)', place: 'nw', tone: 'good', show: step >= 4 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'AP : PB = 1 : 2' },
              { step: 2, tex: 'm = 1,\\quad n = 2' },
              { step: 3, tex: `${ov('OP')} = \\dfrac{2\\,(1,2) + 1\\,(7,5)}{3}` },
              { step: 4, tex: '= \\dfrac{(9,\\,9)}{3} = (3,\\,3)', tone: 'good' },
              { step: 5, node: <span>בדיקה: PB פי 2 מ-AP ✓</span>, tone: 'good' },
              { step: 6, tex: `${ov('AP')} = \\tfrac13\\,${ov('AB')}` },
              { step: 7, tex: '\\tfrac13(6,3) = (2,1) \\Rightarrow P = (3,\\,3)', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואיך מוכיחים שמרובע הוא מקבילית?',
      title: 'הוכחת מקבילית',
      steps: ['מראים שהווקטור AB שווה', 'שני וקטורים שווים זה', 'לא צריך משפטים', 'דוגמה: A היא (0, 0)', 'AB הוא (4, 1).', 'DC הוא (6 פחות 2', 'שווים, אז ABCD מקבילית'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="המרובע A(0,0), B(4,1), C(6,4), D(2,3): AB שווה DC, לכן מקבילית"
              x={[-0.6, 6.8]}
              y={[-0.6, 4.6]}
              equal
              axes={step >= 4}
              ticks={step >= 4 ? { x: [2, 4, 6], y: [1, 3, 4] } : undefined}
              size={22}
              polygons={[{ points: [[0, 0], [4, 1], [6, 4], [2, 3]], tone: step >= 7 ? 'good' : 'muted', fill: step >= 7, width: 1.8 }]}
              segments={[
                { from: [0, 0], to: [4, 1], tone: 'primary', arrow: true, width: 4, show: step >= 1, label: { text: 'AB', dy: 28 } },
                { from: [2, 3], to: [6, 4], tone: 'primary', arrow: true, width: 4, show: step >= 1, label: { text: 'DC', dy: -14 } },
              ]}
              points={[
                { at: [0, 0], label: 'A', place: 'sw', tone: 'text', r: 4 },
                { at: [4, 1], label: 'B', place: 'se', tone: 'text', r: 4 },
                { at: [6, 4], label: 'C', place: 'ne', tone: 'text', r: 4 },
                { at: [2, 3], label: 'D', place: 'nw', tone: 'text', r: 4 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: `${ov('AB')} = ${ov('DC')}`, tone: 'key' },
              { step: 2, node: <span>צלעות מקבילות ושוות ← מקבילית</span> },
              { step: 3, node: <span>בלי משפטים, רק חיסור</span> },
              { step: 5, tex: `${ov('AB')} = (4,\\,1)` },
              { step: 6, tex: `${ov('DC')} = (6-2,\\ 4-3) = (4,\\,1)` },
              { step: 7, node: <span>שווים ← ABCD מקבילית ✓</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומה עם הוכחת משפטים',
      title: 'מה נדרש בבגרות',
      steps: ['בשאלון 572 לא תידרשו', 'אבל כן תידרשו לחשב'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2} stack>
            <InfoCard show={step >= 1} title="לא נדרש" tone="bad" current={step === 1}>
              <span>להוכיח משפט גאומטרי בעזרת וקטורים</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="נדרש" tone="good" current={step === 2}>
              <span>להביע וקטורים · לבדוק אם נקודות על ישר · למצוא יחס</span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'במשולש ABC מסמנים את הווקטור AB',
      title: 'שאלה: משולש ABC',
      steps: ['הנקודה D על הצלע BC', 'הנקודה E היא אמצע AB', 'סעיף א: הביעו את AD'],
      render: ({ step }) => (
        <Split
          visual={<Triangle showD={step >= 1} showE={step >= 2} segments={[{ from: TA, to: TD, tone: 'good', dashed: true, arrow: true, width: 3, show: step >= 3, label: { text: '?', t: 0.6, dx: -14, dy: -4 } }]} />}
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: `${ov('AB')} = \\vec a,\\quad ${ov('AC')} = \\vec b` },
              { step: 1, tex: 'BD : DC = 2 : 1' },
              { step: 2, node: <span>E אמצע AB</span> },
              { step: 3, node: <span>סעיף א: הביעו את AD</span>, tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'AD שווה AB ועוד BD.',
      title: 'סעיף א: AD',
      steps: ['ו-BD זה שני שלישים', 'BC שווה b פחות a', 'אז AD שווה a ועוד שני שלישים', 'פותחים: a פחות', 'התשובה: שליש a'],
      render: ({ step }) => (
        <Split
          visual={
            <Triangle
              showE={false}
              segments={[
                { from: TB, to: TD, tone: 'blue', arrow: true, width: 4 },
                { from: TB, to: TC, tone: 'muted', arrow: true, width: 2, dashed: true, show: step >= 2 },
                { from: TA, to: TD, tone: 'good', arrow: true, width: 4, show: step >= 5 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: `${ov('AD')} = ${ov('AB')} + ${ov('BD')}` },
              { step: 1, tex: `${ov('BD')} = \\tfrac23\\,${ov('BC')}` },
              { step: 2, tex: `${ov('BC')} = \\vec b - \\vec a` },
              { step: 3, tex: `${ov('AD')} = \\vec a + \\tfrac23(\\vec b - \\vec a)` },
              { step: 4, tex: '= \\vec a - \\tfrac23\\vec a + \\tfrac23\\vec b' },
              { step: 5, tex: `${ov('AD')} = \\tfrac13\\vec a + \\tfrac23\\vec b`, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ב: הביעו את ED',
      title: 'סעיף ב: ED',
      steps: ['ED שווה AD פחות AE', 'AE זה חצי a', 'אז שליש a פחות חצי a', 'ובסך הכול'],
      render: ({ step }) => (
        <Split
          visual={
            <Triangle
              ratio={false}
              segments={[
                { from: TA, to: TD, tone: 'muted', arrow: true, width: 2, dashed: true },
                { from: TA, to: TE, tone: 'primary', arrow: true, width: 5, show: step >= 2, label: { text: '½a', dy: -12 } },
                { from: TE, to: TD, tone: 'good', arrow: true, width: 4, show: step >= 1 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: `${ov('ED')} = ${ov('AD')} - ${ov('AE')}` },
              { step: 2, tex: `${ov('AE')} = \\tfrac12\\vec a` },
              { step: 3, tex: '\\tfrac13\\vec a - \\tfrac12\\vec a = -\\tfrac16\\vec a' },
              { step: 4, tex: `${ov('ED')} = -\\tfrac16\\vec a + \\tfrac23\\vec b`, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ג, הסעיף הקשה',
      title: 'סעיף ג: AG בשתי דרכים',
      steps: ['מצאו את היחס AG ל-GD', 'איך מתחילים דבר כזה?', 'כותבים את AG בשתי דרכים', 'G על AD, אז AG שווה t', 'ו-G גם על CE', 'CE שווה AE פחות AC', 'אז AG שווה b ועוד s'],
      render: ({ step, stepTime, reduced }) => {
        const dot1 = step >= 4 ? lerp(TA, TG, easeOut(along(stepTime + (step >= 5 ? 10 : 0), 2.2, reduced))) : TA;
        let dot2: XY = TA;
        if (step >= 7 || (step >= 5 && reduced)) dot2 = TG;
        else if (step >= 5) {
          const p = along(stepTime + (step === 6 ? 10 : 0), 3, reduced);
          dot2 = p < 0.5 ? lerp(TA, TC, easeOut(p * 2)) : lerp(TC, TG, easeOut((p - 0.5) * 2));
        }
        return (
          <Split
            visual={
              <Triangle
                ratio={false}
                segments={[
                  { from: TA, to: TD, tone: 'primary', width: 2.5, dashed: true },
                  { from: TC, to: TE, tone: 'accent', width: 2.5, dashed: true },
                ]}
                points={[
                  { at: TG, label: 'G', place: 'w', tone: 'good', show: step >= 1 },
                  { at: dot1, tone: 'primary', r: 7, show: step >= 4 },
                  { at: dot2, tone: 'accent', r: 7, show: step >= 5 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'AG : GD = \\;?', tone: 'key' },
                { step: 3, node: <span>כותבים את AG בשתי דרכים</span> },
                { step: 4, tex: `${ov('AG')} = t\\,${ov('AD')} = \\tfrac t3\\vec a + \\tfrac{2t}3\\vec b` },
                { step: 5, tex: `${ov('AG')} = ${ov('AC')} + s\\,${ov('CE')}` },
                { step: 6, tex: `${ov('CE')} = \\tfrac12\\vec a - \\vec b` },
                { step: 7, tex: `${ov('AG')} = \\tfrac s2\\vec a + (1-s)\\,\\vec b` },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'עכשיו המשפט שמותר להשתמש בו',
      title: 'משווים מקדמים',
      steps: ['אז המקדמים של a שווים', 't שליש שווה s חצי', 'ו-2t שליש שווה 1 פחות s', 'אז 4t שליש שווה 1', 'ו-t שווה שלושה רבעים אומר', 'אז GD הוא הרבע שנשאר'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tag>הצגה יחידה: a ו-b לא מקבילים</Tag>
          <Rows
            rows={[
              [ov('AG') + ' =', '\\tfrac t3\\,\\vec a', '+', '\\tfrac{2t}3\\,\\vec b'],
              [ov('AG') + ' =', '\\tfrac s2\\,\\vec a', '+', '(1-s)\\,\\vec b'],
            ]}
            state={(column) => {
              if (column === 1 && (step === 1 || step === 2)) return 'match';
              if (column === 3 && (step === 1 || step === 3)) return 'match';
              return 'plain';
            }}
          />
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 2, tex: '\\tfrac t3 = \\tfrac s2 \\;\\Rightarrow\\; s = \\tfrac{2t}3' },
              { step: 3, tex: '\\tfrac{2t}3 = 1 - \\tfrac{2t}3' },
              { step: 4, tex: '\\tfrac{4t}3 = 1 \\;\\Rightarrow\\; t = \\tfrac34', tone: 'good' },
              { step: 5, tex: `${ov('AG')} = \\tfrac34\\,${ov('AD')}` },
              { step: 6, tex: 'AG : GD = 3 : 1', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'מה הטעויות שאת רואה הכי הרבה?',
      title: 'ארבע טעויות נפוצות',
      steps: ['אחת: לכתוב AB שווה A פחות B', 'שתיים: להפוך את המשקלים', 'שלוש: לבדוק רק רכיב אחד', 'ארבע: לחשב AD ישירות'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Slip show={step >= 1} current={step === 1} wrong={<Tex>{`${ov('AB')} = A - B`}</Tex>} right={<Tex>{`${ov('AB')} = B - A`}</Tex>} note="תמיד סוף פחות התחלה" />
          <Slip show={step >= 2} current={step === 2} wrong={<Tex>{'\\tfrac{m\\,A + n\\,B}{m+n}'}</Tex>} right={<Tex>{'\\tfrac{n\\,A + m\\,B}{m+n}'}</Tex>} note="בודקים תמיד על אמצע" />
          <Slip show={step >= 3} current={step === 3} wrong={<span>רק <Tex>{'\\tfrac52 = 2.5'}</Tex></span>} right={<Tex>{'\\tfrac52 \\neq \\tfrac94'}</Tex>} note="היחס זהה בכל הרכיבים" />
          <Slip show={step >= 4} current={step === 4} wrong={<Tex>{`${ov('AD')} = \\tfrac23\\vec b`}</Tex>} right={<Tex>{`${ov('AB')} + ${ov('BD')}`}</Tex>} note="D על BC, לא על AC" />
        </Cards>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['וקטור הוא אורך וכיוון', 'חיבור בכלל המשולש', 'חיסור הוא סוף פחות התחלה', 'מקבילים אם ורק אם', 'חלוקת קטע: המשקל', 'ולהביע וקטור, הולכים', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3}>
            <InfoCard show={step >= 1} title="וקטור" current={step === 1}>
              <span>אורך + כיוון, לא מקום</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="חיבור" current={step === 2}>
              <Tex>{`${ov('AB')} + ${ov('BC')} = ${ov('AC')}`}</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} title="חיסור" current={step === 3}>
              <span>סוף פחות התחלה</span>
            </InfoCard>
            <InfoCard show={step >= 4} title="מקבילים" current={step === 4}>
              <Tex>{'\\vec a = k\\,\\vec b'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 5} title="חלוקת קטע" current={step === 5}>
              <span>משקל = החלק הרחוק</span>
            </InfoCard>
            <InfoCard show={step >= 6} title="להביע וקטור" current={step === 6}>
              <span>מסלול של וקטורים ידועים</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 7}>הבא: 9ב · הצגה אלגברית ומכפלה סקלרית</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
