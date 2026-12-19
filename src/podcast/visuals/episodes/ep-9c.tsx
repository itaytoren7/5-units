import { Cards, InfoCard, Ledger, Reveal, Split, Tag, Tex, easeOut } from '../kit';
import { Plot } from '../plot';
import { Slip, Space, add3, along, lerp3, scale3, type SpaceSegment, type V3 } from '../widgets/vectors';
import type { EpisodeVisuals } from '../types';

/* 9ג · ישרים ומישורים במרחב. Each scene starts on the caption sentence in `at`. */

type XY = [number, number];
const ov = (s: string) => `\\overrightarrow{${s}}`;
const at = (p: V3, d: V3, t: number): V3 => add3(p, scale3(d, t));
const deg = (d: number): XY => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)];
const times = (k: number, p: XY): XY => [k * p[0], k * p[1]];

/** A stretch of the line p + t·d, for t in [t0, t1]. */
const lineSeg = (p: V3, d: V3, t0: number, t1: number, style: Omit<SpaceSegment, 'from' | 'to'> = {}): SpaceSegment => ({ from: at(p, d, t0), to: at(p, d, t1), ...style });

/* ---------- Pictures shared by several scenes ---------- */

/** The worked example: l1 = (1,−1,2) + t(1,2,1), l2 = (0,0,4) + s(2,1,−1), meeting at (2,1,3). */
const L1P: V3 = [1, -1, 2];
const L1D: V3 = [1, 2, 1];
const L2P: V3 = [0, 0, 4];
const L2D: V3 = [2, 1, -1];

/** A small horizontal plane patch, z = h. */
const floor = (h: number, r = 2.2): V3[] => [
  [r, -r, h],
  [r, r + 0.4, h],
  [-r, r + 0.4, h],
  [-r, -r, h],
];

/** The plane of the exam question, x + 2y + z = 2, as A + s·AB + t·AC. */
const QA: V3 = [2, 0, 0];
const QB: V3 = [0, 1, 0];
const QC: V3 = [0, 0, 2];
const QU: V3 = [-2, 1, 0];
const QV: V3 = [-2, 0, 2];
const qPlane = (s: number, t: number): V3 => add3(QA, add3(scale3(QU, s), scale3(QV, t)));
const Q_PATCH: V3[] = [qPlane(-0.2, 0), qPlane(1.2, 0), qPlane(1.2, 1.7), qPlane(-0.2, 1.7)];
const LP: V3 = [3, 4, 3];
const LD: V3 = [-1, -1, 0];

function SideView({ alpha, showNormal, showComplement, labelAlpha = 'α' }: { alpha: number; showNormal: boolean; showComplement: boolean; labelAlpha?: string }) {
  const d = times(2.6, deg(alpha));
  return (
    <Plot
      ariaLabel="מבט מהצד: המישור כקו אופקי, הישר בזווית α אליו, והנורמל ניצב למישור; הזווית בין הישר לנורמל היא 90 פחות α"
      x={[-2.6, 3.2]}
      y={[-0.6, 3.2]}
      equal
      axes={false}
      size={24}
      segments={[
        { from: [-2.6, 0], to: [3.2, 0], tone: 'muted', width: 5 },
        { from: times(-0.6, d), to: d, tone: 'accent', arrow: true, width: 3.5, label: { text: 'd', t: 0.95, dx: 16, dy: 0 } },
        { from: [0, 0], to: [0, 2.8], tone: 'good', arrow: true, width: 3.5, show: showNormal, label: { text: 'n', t: 0.95, dx: -16, dy: 0 } },
      ]}
      angles={[
        { vertex: [0, 0], from: [3, 0], to: d, radius: 48, label: labelAlpha, tone: 'accent' },
        { vertex: [0, 0], from: [-1, 0], to: [0, 1], radius: 20, right: true, tone: 'good', show: showNormal },
        { vertex: [0, 0], from: d, to: [0, 2], radius: 74, label: '90°−α', tone: 'blue', show: showComplement },
      ]}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'ישר במרחב.',
      title: 'ישר במרחב: אין שיפוע',
      steps: ['במרחב אין שיפוע', 'יש נקודה ויש כיוון', 'וזה הפורמט שבו שאלה 2'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Space
              ariaLabel="ישר במרחב: נקודה ווקטור כיוון"
              axes={{ x: 3, y: 4, z: 3.4 }}
              segments={[
                lineSeg([2, 0.5, 1], [-1, 1.4, 0.9], -1.2, 2.4, { tone: 'muted', width: 2, show: step >= 2, progress: step >= 2 ? along(stepTime + (step >= 3 ? 10 : 0), 1.2, reduced) : 0 }),
                { from: [2, 0.5, 1], to: [1, 1.9, 1.9], tone: 'primary', arrow: true, width: 4, show: step >= 2, label: { text: 'd', dx: 14, dy: -8 } },
              ]}
              points={[{ at: [2, 0.5, 1], label: 'A', place: 'se', tone: 'text', show: step >= 2 }]}
              size={22}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, node: <span>במישור: <Tex>{'y = mx + n'}</Tex></span> },
              { step: 1, node: <span>במרחב אין שיפוע</span>, tone: 'bad' },
              { step: 2, node: <span>נקודה + כיוון ← הצגה פרמטרית</span>, tone: 'key' },
            ]}
          />
          <Tag show={step >= 3}>שאלה 2: ישרים פרמטריים, מישורים במשוואה</Tag>
        </Split>
      ),
    },
    {
      at: 'ישר נקבע על ידי נקודה עליו',
      title: 'הצגה פרמטרית',
      steps: ['הנקודה הכללית על הישר', 'x, y, z שווה x-0', 'כל ערך של t נותן נקודה אחרת'],
      render: ({ step, stepTime, reduced }) => {
        const P0: V3 = [2, 0.5, 1];
        const d: V3 = [-1, 1.4, 0.9];
        const moving = step >= 3 && !reduced;
        const t = moving ? 0.8 - 1.6 * Math.cos(stepTime * 0.9) * 0.9 + 0.1 : 1;
        const marks = [-1, 0, 1, 2];
        return (
          <Split
            visual={
              <Space
                ariaLabel="הנקודה הכללית על הישר: A ועוד t כפול d. כל t נותן נקודה אחרת"
                axes={{ x: 3, y: 4, z: 3.4 }}
                segments={[
                  lineSeg(P0, d, -1.3, 2.4, { tone: 'muted', width: 2 }),
                  { from: P0, to: at(P0, d, 1), tone: 'primary', arrow: true, width: 4, label: { text: 'd', dx: 14, dy: -8 } },
                ]}
                points={[
                  { at: P0, label: 'A', place: 'se', tone: 'text' },
                  ...marks.map((m) => ({ at: at(P0, d, m), tone: 'muted' as const, hollow: true, r: 4.5, show: step >= 3 })),
                  { at: at(P0, d, t), tone: 'good' as const, r: 7, show: step >= 1 },
                ]}
                labels={[{ at: at(P0, d, t), text: `t = ${t.toFixed(1)}`, tone: 'good', size: 20, anchor: 'start', show: step >= 3 }]}
                size={22}
              />
            }
            ratio="text"
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>נקודה על הישר + וקטור כיוון</span> },
                { step: 1, tex: 'P = A + t\\,\\vec d' },
                { step: 2, tex: '(x,y,z) = (x_0,y_0,z_0) + t\\,(a,b,c)', tone: 'key' },
                { step: 3, node: <span>כל t ← נקודה אחרת על הישר</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'דוגמה: הישר דרך A (1, 2, 3)',
      title: 'דוגמה: ישר דרך A ו-B',
      steps: ['וקטור הכיוון הוא AB', 'ההצגה: (1, 2, 3) ועוד t', 'ברכיבים: x שווה 1 ועוד 2t'],
      render: ({ step }) => {
        const pA: V3 = [1, 2, 3];
        const d: V3 = [2, 3, 6];
        return (
          <Split
            visual={
              <Space
                ariaLabel="הישר דרך A(1,2,3) ו-B(3,5,9), עם וקטור הכיוון AB = (2,3,6)"
                axes={{ x: 3.6, y: 6, z: 10 }}
                segments={[
                  lineSeg(pA, d, -0.4, 1.3, { tone: 'muted', width: 2, show: step >= 2 }),
                  { from: pA, to: at(pA, d, 1), tone: 'primary', arrow: true, width: 3.5, show: step >= 1, label: { text: '(2, 3, 6)', dx: -50, dy: -6 } },
                ]}
                points={[
                  { at: pA, label: 'A', place: 'e', tone: 'text' },
                  { at: at(pA, d, 1), label: 'B', place: 'e', tone: 'text' },
                ]}
                size={22}
              />
            }
            ratio="text"
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: 'A(1,2,3),\\quad B(3,5,9)' },
                { step: 1, tex: `\\vec d = ${ov('AB')} = (2,\\,3,\\,6)` },
                { step: 2, tex: 'l:\\ (1,2,3) + t\\,(2,3,6)', tone: 'key' },
                { step: 3, tex: 'x = 1+2t,\\ \\ y = 2+3t,\\ \\ z = 3+6t' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואיך בודקים אם נקודה על הישר?',
      title: 'נקודה על הישר?',
      steps: ['נגיד (5, 8, 15)', 'מרכיב x: 1 ועוד 2t', 'בודקים בשאר', 'z שווה 3 ועוד 12', 'אותו t בשלושת הרכיבים', 'ו-(3, 5, 8)?', 't שווה 1 מ-x', 'נפל רכיב אחד'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tex>{'l:\\ x = 1+2t,\\ \\ y = 2+3t,\\ \\ z = 3+6t'}</Tex>
          <Cards columns={2} stack>
            <InfoCard show={step >= 1} title={<bdi>(5, 8, 15)</bdi>} tone={step >= 5 ? 'good' : 'plain'} current={step >= 1 && step <= 5}>
              <Reveal show={step >= 2}>
                <Tex>{'1+2t = 5 \\Rightarrow t = 2'}</Tex>
              </Reveal>
              <Reveal show={step >= 3}>
                <span>
                  <Tex>{'y = 8\\ \\checkmark'}</Tex>
                  <Reveal as="span" show={step >= 4}>
                    {'  '}
                    <Tex>{'z = 15\\ \\checkmark'}</Tex>
                  </Reveal>
                </span>
              </Reveal>
              <Reveal show={step >= 5}>
                <span>אותו t בשלושתם ← על הישר ✓</span>
              </Reveal>
            </InfoCard>
            <InfoCard show={step >= 6} title={<bdi>(3, 5, 8)</bdi>} tone={step >= 8 ? 'bad' : 'plain'} current={step >= 6}>
              <Reveal show={step >= 7}>
                <Tex>{'1+2t = 3 \\Rightarrow t = 1'}</Tex>
              </Reveal>
              <Reveal show={step >= 7}>
                <span>
                  <Tex>{'y = 5\\ \\checkmark'}</Tex>
                  {'  '}
                  <Tex>{'z = 9 \\neq 8'}</Tex>
                </span>
              </Reveal>
              <Reveal show={step >= 8}>
                <span>נפל רכיב אחד ← לא על הישר ✗</span>
              </Reveal>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'שני ישרים במרחב, מה יכול לקרות?',
      title: 'ארבעה מצבים',
      steps: ['ארבע אפשרויות', 'מצטלבים זה החידוש'],
      render: ({ step }) => {
        const small = { width: 300, height: 104, size: 20 };
        return (
          <div className="vz-center">
            <Cards columns={2}>
              <InfoCard show={step >= 1} title="מתלכדים">
                <Space ariaLabel="ישרים מתלכדים" {...small} segments={[{ from: [0, -2, 0], to: [0, 2, 1], tone: 'primary', width: 7 }, { from: [0, -2, 0], to: [0, 2, 1], tone: 'accent', width: 2.5, dashed: true }]} />
              </InfoCard>
              <InfoCard show={step >= 1} title="מקבילים">
                <Space ariaLabel="ישרים מקבילים" {...small} segments={[{ from: [0, -2, 0], to: [0, 2, 1], tone: 'primary', width: 3 }, { from: [0, -2, 1.2], to: [0, 2, 2.2], tone: 'accent', width: 3 }]} />
              </InfoCard>
              <InfoCard show={step >= 1} title="נחתכים">
                <Space
                  ariaLabel="ישרים נחתכים"
                  {...small}
                  segments={[{ from: [0, -2, 0], to: [0, 2, 1], tone: 'primary', width: 3 }, { from: [0, -1.5, 1.8], to: [0, 1.5, -0.8], tone: 'accent', width: 3 }]}
                  points={[{ at: [0, 0.2, 0.55], tone: 'good', r: 6 }]}
                />
              </InfoCard>
              <InfoCard show={step >= 1} title="מצטלבים" tone={step >= 2 ? 'key' : 'plain'} current={step >= 2}>
                <Space
                  ariaLabel="ישרים מצטלבים: לא מקבילים ולא נפגשים, אחד מעל השני"
                  {...small}
                  segments={[
                    { from: [0, -2.2, 0], to: [0, 2.2, 0], tone: 'primary', width: 3 },
                    { from: [2.4, 0, 1.4], to: [-2.4, 0, 1.4], tone: 'accent', width: 3 },
                    { from: [0, 0, 0], to: [0, 0, 1.4], tone: 'bad', width: 2, dashed: true, show: step >= 2 },
                  ]}
                />
              </InfoCard>
            </Cards>
            <Reveal show={step >= 2}>
              <p className="vz-note">לא מקבילים ולא נפגשים: כבישים בקומות שונות</p>
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'קודם מסתכלים על וקטורי הכיוון.',
      title: 'איך מחליטים',
      steps: ['אם הם כפולה זה של זה', 'אם הכיוונים לא מקבילים', 'משווים את הנקודות הכלליות', 'שלוש משוואות בשני נעלמים', 'מתקיימת: נחתכים.', 'לא מתקיימת: מצטלבים.'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tag>קודם: וקטורי הכיוון</Tag>
          <Cards columns={2} stack>
            <InfoCard show={step >= 1} title="כפולה זה של זה" current={step === 1}>
              <span>מקבילים או מתלכדים: בודקים נקודה של אחד על השני</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="לא מקבילים" tone="key" current={step >= 2}>
              <span>נחתכים או מצטלבים</span>
              <Reveal show={step >= 3}>
                <span className="vz-small">
                  {' '}
                  · משווים: <Tex>{'t'}</Tex> לאחד, <Tex>{'s'}</Tex> לשני
                </span>
              </Reveal>
              <Reveal show={step >= 4}>
                <span className="vz-small"> · 3 משוואות, 2 נעלמים: פותרים שתיים, בודקים בשלישית</span>
              </Reveal>
            </InfoCard>
          </Cards>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Tag show={step >= 5} tone="good">
              מתקיימת ← נחתכים
            </Tag>
            <Tag show={step >= 6} tone="bad">
              לא מתקיימת ← מצטלבים
            </Tag>
          </div>
        </div>
      ),
    },
    {
      at: 'למה לא אפשר פשוט אותו t לשניהם?',
      title: 'למה t ו-s',
      steps: ['כי הנקודה המשותפת מתקבלת', 'באחד t שווה 1', 'אותו t ייתן תשובה שגויה'],
      render: ({ step, stepTime, reduced }) => {
        const p1: XY = [0, 0];
        const d1: XY = [2, 1];
        const p2: XY = [1, 3];
        const d2: XY = [-0.25, 0.5];
        const X: XY = [2, 1];
        const u = step >= 3 ? easeOut(along(stepTime, 2.4, reduced)) : 0;
        const on1: XY = [p1[0] + u * d1[0], p1[1] + u * d1[1]];
        const on2: XY = [p2[0] + u * d2[0], p2[1] + u * d2[1]];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="שני ישרים נפגשים בנקודה אחת: בישר הראשון t = 1, בשני s = −4. אותו פרמטר לשניהם לא מגיע לאותה נקודה"
                x={[-0.4, 3.6]}
                y={[-0.4, 3.8]}
                equal
                axes={false}
                size={22}
                segments={[
                  { from: [-0.3, -0.15], to: [3.4, 1.7], tone: 'primary', width: 3, label: { text: 'l₁', t: 0.95, dy: -12 } },
                  { from: [0.6, 3.8], to: [2.3, 0.4], tone: 'accent', width: 3, label: { text: 'l₂', t: 0.05, dx: 16, dy: 0 } },
                ]}
                points={[
                  { at: X, tone: 'good', r: 7 },
                  { at: on1, tone: 'primary', r: 7, show: step >= 3 },
                  { at: on2, tone: 'accent', r: 7, show: step >= 3 },
                ]}
                labels={[
                  { at: [2.15, 0.55], text: 't = 1', tone: 'primary', anchor: 'start', show: step >= 2 },
                  { at: [2.2, 1.35], text: 's = −4', tone: 'accent', anchor: 'start', show: step >= 2 },
                  { at: [0.2, 3.3], text: 't = s = 1', tone: 'bad', anchor: 'end', show: step >= 3 && u >= 0.999 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>לכל ישר ערך פרמטר משלו</span> },
                { step: 2, tex: 't = 1,\\qquad s = -4', tone: 'key' },
                { step: 3, node: <span>אותו t לשניהם ← תשובה שגויה</span>, tone: 'bad' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'דוגמה. l-1 הוא (1, מינוס 1, 2)',
      title: 'דוגמה: נחתכים או מצטלבים?',
      steps: ['l-2 הוא (0, 0, 4)', 'וקטורי הכיוון לא מקבילים', 'משווים: x: 1 ועוד t שווה 2s', 'y: מינוס 1 ועוד 2t שווה s', 'z: 2 ועוד t שווה 4 פחות s'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tex>{'l_1:\\ (1,-1,2) + t\\,(1,2,1)'}</Tex>
          <Reveal show={step >= 1}>
            <Tex>{'l_2:\\ (0,0,4) + s\\,(2,1,-1)'}</Tex>
          </Reveal>
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 2, node: <span>כיוונים לא מקבילים: <Tex>{'\\tfrac12 \\neq \\tfrac21'}</Tex></span> },
              { step: 3, tex: 'x:\\quad 1 + t = 2s' },
              { step: 4, tex: 'y:\\quad -1 + 2t = s' },
              { step: 5, tex: 'z:\\quad 2 + t = 4 - s' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'מהראשונה t שווה 2s פחות 1',
      title: 'פותרים שתיים, בודקים בשלישית',
      steps: ['מציב בשנייה', 'ובודקים בשלישית', 'מתקיים, אז הישרים נחתכים', 'נקודת החיתוך', 'ואם היו משנים את הנקודה של l-2'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              ariaLabel="הישרים l1 ו-l2 נחתכים בנקודה (2,1,3). אם מזיזים את l2 ל-(0,0,5) הם מצטלבים"
              axes={{ x: 3, y: 4, z: 5.4 }}
              segments={[
                lineSeg(L1P, L1D, -0.6, 2.2, { tone: 'primary', width: 3, label: { text: 'l₁', t: 0.98, dx: 16, dy: 0 } }),
                lineSeg(L2P, L2D, -0.3, 1.8, { tone: 'accent', width: 3, label: { text: 'l₂', t: 0.02, dx: -16, dy: 0 } }),
                lineSeg([0, 0, 5], L2D, -0.3, 1.8, { tone: 'bad', width: 2.5, dashed: true, show: step >= 5 }),
              ]}
              points={[{ at: [2, 1, 3], label: '(2, 1, 3)', place: 'e', tone: 'good', show: step >= 4 }]}
              size={22}
              angle={40}
              depth={0.35}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: 't = 2s - 1' },
              { step: 1, tex: '-1 + 2(2s-1) = s \\Rightarrow s = 1,\\ t = 1' },
              { step: 2, tex: 'z:\\ 2 + 1 = 3,\\quad 4 - 1 = 3\\ \\checkmark' },
              { step: 3, node: <span>מתקיים ← נחתכים</span>, tone: 'good' },
              { step: 4, tex: 't = 1:\\ (2,\\,1,\\,3)', tone: 'good' },
              { step: 5, node: <span>עם <Tex>{'(0,0,5)'}</Tex>: <Tex>{'3 = 4'}</Tex> שקר ← מצטלבים</span>, tone: 'bad' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'והזווית בין הישרים, מווקטורי הכיוון בלבד',
      title: 'הזווית בין הישרים',
      steps: ['האורכים: שורש 6 ושורש 6', 'קוסינוס שווה 3 חלקי 6', 'וזה עובד גם לישרים מצטלבים?', 'כן. הזווית נקבעת רק מהכיוונים', 'ועם ערך מוחלט'],
      render: ({ step, stepTime, reduced }) => {
        const skew = step >= 3;
        const drop = step >= 4 ? easeOut(along(stepTime + (step >= 5 ? 10 : 0), 1.8, reduced)) : 0;
        const upper: V3 = [0.6, 0.4, 2.2];
        const dir: V3 = [-1.6, 1.4, 0];
        const moved = lerp3(upper, [0.6, 0.4, 0], drop);
        return (
          <Split
            visual={
              skew ? (
                <Space
                  ariaLabel="ישרים מצטלבים: מזיזים עותק של אחד במקביל עד שהוא פוגש את השני, והזווית ביניהם נקבעת מהכיוונים"
                  faces={[{ points: floor(0, 2.4), tone: 'muted', opacity: 0.08 }]}
                  segments={[
                    { from: [0.6, -2.2, 0], to: [0.6, 2.6, 0], tone: 'primary', width: 3 },
                    lineSeg(upper, dir, -1, 1, { tone: 'accent', width: 3 }),
                    lineSeg(moved, dir, -1, 1, { tone: 'accent', width: 2.5, dashed: true, show: step >= 4 }),
                    { from: upper, to: moved, tone: 'muted', width: 1.5, dashed: true, show: step >= 4 },
                  ]}
                  points={[{ at: [0.6, 0.4, 0], tone: 'good', r: 6, show: step >= 4 && drop > 0.95 }]}
                  size={22}
                />
              ) : (
                <Space
                  ariaLabel="הישרים l1 ו-l2 נחתכים בנקודה (2,1,3) בזווית של 60 מעלות"
                  axes={{ x: 3, y: 4, z: 5.4 }}
                  segments={[lineSeg(L1P, L1D, -0.6, 2.2, { tone: 'primary', width: 3 }), lineSeg(L2P, L2D, -0.3, 1.8, { tone: 'accent', width: 3 })]}
                  points={[{ at: [2, 1, 3], tone: 'good', r: 6 }]}
                  labels={[{ at: [2.4, 1.4, 3.9], text: '60°', tone: 'good', show: step >= 2 }]}
                  size={22}
                  angle={40}
                  depth={0.35}
                />
              )
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 0, tex: '(1,2,1)\\cdot(2,1,-1) = 2 + 2 - 1 = 3' },
                { step: 1, tex: '|\\vec d_1| = |\\vec d_2| = \\sqrt6' },
                { step: 2, tex: '\\cos\\alpha = \\tfrac36 = \\tfrac12 \\;\\Rightarrow\\; \\alpha = 60^\\circ', tone: 'good' },
                { step: 4, node: <span>גם למצטלבים: רק הכיוונים קובעים</span> },
                { step: 5, tex: '\\cos\\alpha = \\dfrac{|\\vec d_1\\cdot\\vec d_2|}{|\\vec d_1|\\,|\\vec d_2|}', tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומישור?',
      title: 'מישור: שתי הצגות',
      steps: ['הפרמטרית: נקודה ועוד s', 'והאלגברית, שאיתה תעבדו', 'והסוד: המקדמים (A, B, C)', 'נורמל ונקודה אחת'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Space
              ariaLabel="מישור: נקודה ושני וקטורים לא מקבילים בתוכו; והנורמל (A,B,C) ניצב לו"
              faces={[{ points: floor(0), tone: 'primary', opacity: 0.14, outline: true }]}
              segments={[
                { from: [0, 0, 0], to: [0, 1.9, 0], tone: 'primary', arrow: true, width: 3.5, show: step >= 1, label: { text: 'u', dy: 24 } },
                { from: [0, 0, 0], to: [1.8, -0.6, 0], tone: 'accent', arrow: true, width: 3.5, show: step >= 1, label: { text: 'v', dx: -14, dy: 12 } },
                { from: [0, 0, 0], to: [0, 0, 2.8], tone: 'good', arrow: true, width: 4, show: step >= 3, progress: step >= 3 ? along(stepTime + (step >= 4 ? 10 : 0), 1.2, reduced) : 0, label: { text: 'n = (A, B, C)', t: 0.9, dx: 0, dy: -22 } },
              ]}
              rightAngles={[{ at: [0, 0, 0], u: [0, 1, 0], v: [0, 0, 1], show: step >= 3, tone: 'good', size: 0.4 }]}
              points={[{ at: [0, 0, 0], label: 'P', place: 'w', tone: 'text', show: step >= 1 }]}
              size={22}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: 'P + s\\,\\vec u + t\\,\\vec v' },
              { step: 2, tex: 'Ax + By + Cz + D = 0', tone: 'key' },
              { step: 3, node: <span>המקדמים <Tex>{'(A,B,C)'}</Tex> הם הנורמל</span>, tone: 'good' },
              { step: 4, node: <span>נורמל + נקודה אחת = כל המישור</span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואיך מוצאים נורמל?',
      title: 'מציאת נורמל',
      steps: ['שתי משוואות, שלושה נעלמים', 'בוחרים ערך נוח לאחד'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              ariaLabel="הנורמל ניצב לשני וקטורים במישור; כל כפולה שלו היא גם נורמל"
              faces={[{ points: floor(0), tone: 'primary', opacity: 0.14, outline: true }]}
              segments={[
                { from: [0, 0, 0], to: [0, 1.9, 0], tone: 'primary', arrow: true, width: 3.5, label: { text: 'u', dy: 24 } },
                { from: [0, 0, 0], to: [1.8, -0.6, 0], tone: 'accent', arrow: true, width: 3.5, label: { text: 'v', dx: -14, dy: 12 } },
                { from: [0, 0, 0], to: [0, 0, 3.2], tone: 'good', width: 2.5, dashed: true, arrow: true, show: step >= 2, label: { text: '2n', t: 0.95, dx: 22, dy: 0 } },
                { from: [0, 0, 0], to: [0, 0, 1.6], tone: 'good', arrow: true, width: 4.5, label: { text: 'n', dx: -16, dy: 0 } },
              ]}
              rightAngles={[
                { at: [0, 0, 0], u: [0, 1, 0], v: [0, 0, 1], tone: 'good', size: 0.35 },
                { at: [0, 0, 0], u: [1.8, -0.6, 0], v: [0, 0, 1], tone: 'good', size: 0.35 },
              ]}
              size={22}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: '\\vec n\\cdot\\vec u = 0,\\qquad \\vec n\\cdot\\vec v = 0', tone: 'key' },
              { step: 1, node: <span>2 משוואות, 3 נעלמים</span> },
              { step: 2, node: <span>בוחרים ערך נוח לאחד: כל כפולה של נורמל היא נורמל</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'דוגמה: מישור דרך A (1, 1, 0)',
      title: 'דוגמה: משוואת מישור',
      steps: ['AB הוא (1, מינוס 1, 1)', 'AC הוא (מינוס 1, 0, 2)', 'נורמל (a, b, c): עם AB', 'עם AC: מינוס a ועוד 2c', 'מהשנייה a שווה 2c', 'מהראשונה b שווה a ועוד c', 'בוחרים c שווה 1'],
      render: ({ step, stepTime, reduced }) => <PlaneABC step={step} stepTime={stepTime} reduced={reduced} normalAt={7} />,
    },
    {
      at: 'ואז המשוואה: 2x ועוד 3y',
      title: 'משוואה ובדיקה',
      steps: ['מציבים את A', 'המישור: 2x ועוד 3y ועוד z שווה 5', 'ובדיקה עם B', 'עם C: 0 ועוד 3', 'מי שמכיר מכפלה וקטורית'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              ariaLabel="המישור 2x + 3y + z = 5 דרך A, B, C"
              axes={{ x: 2.6, y: 2.4, z: 2.8 }}
              faces={[{ points: [ABC_A, ABC_B, ABC_C], tone: 'primary', opacity: 0.16, outline: true }]}
              points={[
                { at: ABC_A, label: 'A', place: 'w', tone: step >= 1 ? 'good' : 'text' },
                { at: ABC_B, label: 'B', place: 'sw', tone: step >= 3 ? 'good' : 'text' },
                { at: ABC_C, label: 'C', place: 'n', tone: step >= 4 ? 'good' : 'text' },
              ]}
              size={22}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '2x + 3y + z + D = 0' },
              { step: 1, tex: 'A:\\ 2 + 3 + 0 + D = 0 \\Rightarrow D = -5' },
              { step: 2, tex: '2x + 3y + z = 5', tone: 'key' },
              { step: 3, tex: 'B:\\ 4 + 0 + 1 = 5\\ \\checkmark', tone: 'good' },
              { step: 4, tex: 'C:\\ 0 + 3 + 2 = 5\\ \\checkmark', tone: 'good' },
              { step: 5, node: <span>מכפלה וקטורית: בדיקה בצד. בבגרות: שתי המכפלות הסקלריות</span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואיך מוצאים איפה ישר חותך מישור?',
      title: 'חיתוך ישר ומישור',
      steps: ['מציבים את הנקודה הכללית', 'דוגמה: הישר (0, מינוס 1, 1)', 'הנקודה הכללית היא', 'מציבים: 2t ועוד 3', 'זה 7t פחות 2 שווה 5'],
      render: ({ step, stepTime, reduced }) => {
        const p0: V3 = [0, -1, 1];
        const d: V3 = [1, 1, 2];
        const z = (a: number, b: number): V3 => add3([1, 0, 3], add3(scale3([3, -2, 0], a), scale3([1, 0, -2], b)));
        let t = 0.35;
        if (step >= 5) t = reduced ? 1 : 0.35 + 0.65 * easeOut(along(stepTime, 1.6, reduced));
        return (
          <Split
            visual={
              <Space
                ariaLabel="הישר (0,−1,1) + t(1,1,2) חותך את המישור 2x + 3y + z = 5 בנקודה (1,0,3), כאשר t = 1"
                faces={[{ points: [z(-0.45, -0.75), z(0.45, -0.75), z(0.45, 0.75), z(-0.45, 0.75)], tone: 'primary', opacity: 0.16, outline: true }]}
                segments={[lineSeg(p0, d, 0, 1.7, { tone: 'accent', width: 3, show: step >= 2, label: { text: 'l', t: 0.98, dx: 14, dy: 0 } })]}
                points={[
                  { at: at(p0, d, t), tone: t >= 0.999 ? 'good' : 'accent', r: 7, show: step >= 3 },
                  { at: [1, 0, 3], label: '(1, 0, 3)', place: 'w', tone: 'good', show: step >= 5 && t >= 0.999 },
                ]}
                size={22}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, node: <span>מציבים את הנקודה הכללית במשוואת המישור</span>, tone: 'key' },
                { step: 2, tex: 'l:\\ (0,-1,1) + t\\,(1,1,2)' },
                { step: 2, tex: '2x + 3y + z = 5' },
                { step: 3, tex: '(t,\\ -1+t,\\ 1+2t)' },
                { step: 4, tex: '2t + 3(-1+t) + 1 + 2t = 5' },
                { step: 5, tex: '7t - 2 = 5 \\Rightarrow t = 1 \\Rightarrow (1,\\,0,\\,3)', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה אם t נעלם מהמשוואה?',
      title: 'כש-t נעלם',
      steps: ['אם נשאר שקר כמו 0 שווה 5', 'אם נשאר אמת כמו 5 שווה 5', 'בשני המקרים וקטור הכיוון ניצב לנורמל'],
      render: ({ step }) => {
        const small = { width: 300, height: 140, size: 20 };
        return (
          <div className="vz-center">
            <Cards columns={2}>
              <InfoCard show={step >= 1} title={<span>שקר: <bdi>0 = 5</bdi></span>} tone="plain" current={step === 1}>
                <Space
                  ariaLabel="הישר מקביל למישור, מעליו"
                  {...small}
                  faces={[{ points: floor(0, 1.8), tone: 'primary', opacity: 0.14, outline: true }]}
                  segments={[
                    { from: [1, -1.8, 1], to: [-1, 2, 1], tone: 'accent', width: 3 },
                    { from: [0, 0, 0], to: [0, 0, 1.6], tone: 'good', arrow: true, width: 3, show: step >= 3 },
                  ]}
                />
                <span>מקביל למישור</span>
              </InfoCard>
              <InfoCard show={step >= 2} title={<span>אמת: <bdi>5 = 5</bdi></span>} tone="plain" current={step === 2}>
                <Space
                  ariaLabel="הישר מוכל במישור"
                  {...small}
                  faces={[{ points: floor(0, 1.8), tone: 'primary', opacity: 0.14, outline: true }]}
                  segments={[
                    { from: [1, -1.8, 0], to: [-1, 2, 0], tone: 'accent', width: 3 },
                    { from: [0, 0, 0], to: [0, 0, 1.6], tone: 'good', arrow: true, width: 3, show: step >= 3 },
                  ]}
                  fit={[[0, 0, 1]]}
                />
                <span>מוכל במישור</span>
              </InfoCard>
            </Cards>
            <Ledger step={step} lines={[{ step: 3, tex: '\\vec d\\cdot\\vec n = 0:\\quad (1,-1,1)\\cdot(2,3,1) = 2 - 3 + 1 = 0', tone: 'key' }]} />
          </div>
        );
      },
    },
    {
      at: 'ואיך מחשבים זווית בין ישר למישור?',
      title: 'זווית ישר–מישור: סינוס',
      steps: ['דרך הנורמל, וזה המקום', 'הנורמל ניצב למישור', 'לכן במקום קוסינוס מקבלים סינוס'],
      render: ({ step }) => (
        <Split visual={<SideView alpha={40} showNormal={step >= 2} showComplement={step >= 2} />}>
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>דרך הנורמל, וכאן מתבלבלים</span>, tone: 'bad' },
              { step: 2, node: <span>הזווית עם הנורמל: <Tex>{'90^\\circ - \\alpha'}</Tex></span> },
              { step: 3, node: <span>ולכן <Tex>{'\\cos(90^\\circ - \\alpha) = \\sin\\alpha'}</Tex></span> },
              { step: 3, tex: '\\sin\\alpha = \\dfrac{|\\vec d\\cdot\\vec n|}{|\\vec d|\\,|\\vec n|}', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'לישר שלנו: (1, 1, 2) כפול (2, 3, 1)',
      title: 'דוגמה: הזווית',
      steps: ['האורכים: שורש 6 ושורש 14', 'סינוס שווה 7 חלקי שורש 84'],
      render: ({ step }) => (
        <Split visual={<SideView alpha={49.8} showNormal showComplement={false} labelAlpha={step >= 2 ? '49.8°' : 'α'} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: '\\vec d\\cdot\\vec n = 2 + 3 + 2 = 7' },
              { step: 1, tex: '|\\vec d| = \\sqrt6,\\quad |\\vec n| = \\sqrt{14}' },
              { step: 2, tex: '\\sin\\alpha = \\tfrac{7}{\\sqrt{84}} \\approx 0.764', tone: 'key' },
              { step: 2, tex: '\\alpha \\approx 49.8^\\circ', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'נתונות הנקודות A (2, 0, 0)',
      title: 'שאלה: מישור וישר',
      steps: ['סעיף א: מצאו את משוואת המישור ABC', 'AB זה (מינוס 2, 1, 0)', 'נורמל: מינוס 2a ועוד b', 'ומינוס 2a ועוד 2c', 'בוחר a שווה 1', 'המשוואה: x ועוד 2y ועוד z ועוד D', 'מציבים A: 2 ועוד D', 'המישור: x ועוד 2y ועוד z שווה 2', 'בדיקה: B נותנת 2'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              ariaLabel="המשולש ABC על הצירים: A(2,0,0), B(0,1,0), C(0,0,2), והנורמל (1,2,1)"
              axes={{ x: 3, y: 2, z: 3 }}
              faces={[{ points: [QA, QB, QC], tone: 'primary', opacity: 0.16, outline: true }]}
              segments={[
                { from: QA, to: QB, tone: 'primary', arrow: true, width: 3, show: step >= 2 },
                { from: QA, to: QC, tone: 'accent', arrow: true, width: 3, show: step >= 2 },
                { from: [0.67, 0.33, 0.67], to: add3([0.67, 0.33, 0.67], scale3([1, 2, 1], 0.6)), tone: 'good', arrow: true, width: 3.5, show: step >= 5, label: { text: '(1, 2, 1)', t: 1, dx: 34, dy: -6 } },
              ]}
              points={[
                { at: QA, label: 'A', place: 'sw', tone: 'text' },
                { at: QB, label: 'B', place: 's', tone: 'text' },
                { at: QC, label: 'C', place: 'w', tone: 'text' },
              ]}
              size={22}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: 'l:\\ (3,4,3) + t\\,(-1,-1,0)' },
              { step: 1, node: <span>סעיף א: משוואת המישור ABC</span>, tone: 'key' },
              { step: 2, tex: `${ov('AB')} = (-2,1,0),\\ ${ov('AC')} = (-2,0,2)` },
              { step: 3, tex: '-2a + b = 0 \\Rightarrow b = 2a' },
              { step: 4, tex: '-2a + 2c = 0 \\Rightarrow c = a' },
              { step: 5, tex: 'a = 1:\\ \\vec n = (1,\\,2,\\,1)', tone: 'key' },
              { step: 6, tex: 'x + 2y + z + D = 0' },
              { step: 7, tex: 'A:\\ 2 + D = 0 \\Rightarrow D = -2' },
              { step: 8, tex: 'x + 2y + z = 2', tone: 'good' },
              { step: 9, tex: 'B:\\ 2\\ \\checkmark\\qquad C:\\ 2\\ \\checkmark', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ב: מצאו את נקודת החיתוך של l',
      title: 'סעיף ב: חיתוך וזווית',
      steps: ['הנקודה הכללית: (3 פחות t', 'מציב: 3 פחות t ועוד 8', 'זה 14 פחות 3t שווה 2', 'הנקודה: (מינוס 1, 0, 3)', 'ובדיקה: מינוס 1 ועוד 0', 'הזווית: (מינוס 1, מינוס 1, 0) כפול', 'האורכים שורש 2 ושורש 6', 'סינוס שווה 3 חלקי שורש 12', 'הזווית 60 מעלות'],
      render: ({ step, stepTime, reduced }) => {
        let t = 1.5;
        if (step === 3) t = 1.5 + 2.5 * easeOut(along(stepTime, 2, reduced));
        if (step >= 4) t = 4;
        return (
          <Split
            visual={
              <Space
                ariaLabel="המישור x + 2y + z = 2 והישר l; הם נחתכים בנקודה (−1, 0, 3) כאשר t = 4"
                faces={[{ points: Q_PATCH, tone: 'primary', opacity: 0.14, outline: true }]}
                segments={[lineSeg(LP, LD, 1, 5, { tone: 'accent', width: 3, label: { text: 'l', t: 0.02, dx: 14, dy: -6 } })]}
                points={[
                  { at: QA, label: 'A', place: 's', tone: 'muted', r: 4 },
                  { at: QB, label: 'B', place: 's', tone: 'muted', r: 4 },
                  { at: QC, label: 'C', place: 'e', tone: 'muted', r: 4 },
                  { at: at(LP, LD, t), tone: t >= 3.999 ? 'good' : 'accent', r: 7, show: step >= 1 },
                  { at: [-1, 0, 3], label: '(−1, 0, 3)', place: 'n', tone: 'good', show: step >= 4 },
                ]}
                size={22}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, tex: '(3-t,\\ 4-t,\\ 3)' },
                { step: 2, tex: '3 - t + 8 - 2t + 3 = 2' },
                { step: 3, tex: '14 - 3t = 2 \\Rightarrow t = 4' },
                { step: 4, tex: '(-1,\\,0,\\,3)', tone: 'good' },
                { step: 5, tex: '-1 + 0 + 3 = 2\\ \\checkmark' },
                { step: 6, tex: '(-1,-1,0)\\cdot(1,2,1) = -3' },
                { step: 7, tex: '\\sqrt2\\cdot\\sqrt6 = \\sqrt{12}' },
                { step: 8, tex: '\\sin\\alpha = \\tfrac{|-3|}{\\sqrt{12}} = \\tfrac{\\sqrt3}{2}', tone: 'key' },
                { step: 9, tex: '\\alpha = 60^\\circ', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'סעיף ג: קבעו את המצב ההדדי',
      title: 'סעיף ג: l ו-BC',
      steps: ['BC: (0, 1, 0) ועוד s', 'וקטורי הכיוון לא מקבילים', 'משווים: x: 3 פחות t שווה 0', 'y: 4 פחות 3 שווה 1 פחות s', 'z: 3 שווה 2s שווה 0', 'אז הישרים מצטלבים', 'והזווית ביניהם'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              ariaLabel="הישר l בגובה 3 והישר BC: ב-x וב-y הם מסכימים, אבל ב-z יש פער של 3, ולכן הם מצטלבים"
              axes={{ x: 3.4, y: 4.4, z: 4 }}
              faces={[{ points: [QA, QB, QC], tone: 'muted', opacity: 0.1 }]}
              segments={[
                lineSeg(LP, LD, 0, 3.6, { tone: 'primary', width: 3, label: { text: 'l', t: 0.02, dx: 14, dy: -6 } }),
                lineSeg(QB, [0, -1, 2], -0.6, 1.6, { tone: 'accent', width: 3, show: step >= 1, label: { text: 'BC', t: 0.02, dx: 22, dy: 6 } }),
                { from: [0, 1, 3], to: [0, 1, 0], tone: 'bad', width: 2.5, dashed: true, show: step >= 5 },
              ]}
              points={[
                { at: QB, label: 'B', place: 'se', tone: step >= 4 ? 'accent' : 'text' },
                { at: QC, label: 'C', place: 'w', tone: 'text' },
                { at: [0, 1, 3], tone: 'primary', r: 6.5, show: step >= 3 },
              ]}
              size={22}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, tex: 'BC:\\ (0,1,0) + s\\,(0,-1,2)' },
              { step: 2, node: <span>לא מקבילים: ב-l רכיב z הוא 0, ב-BC הוא 2</span> },
              { step: 3, tex: 'x:\\ 3 - t = 0 \\Rightarrow t = 3' },
              { step: 4, tex: 'y:\\ 4 - 3 = 1 - s \\Rightarrow s = 0' },
              { step: 5, tex: 'z:\\ 3 \\neq 2\\cdot 0', tone: 'bad' },
              { step: 6, node: <span>שקר ← מצטלבים</span>, tone: 'bad' },
              { step: 7, tex: '\\cos\\alpha = \\tfrac{1}{\\sqrt2\\,\\sqrt5} = \\tfrac1{\\sqrt{10}}' },
              { step: 7, tex: '\\alpha \\approx 71.6^\\circ', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'טעויות?',
      title: 'ארבע טעויות נפוצות',
      steps: ['אחת: אותו פרמטר', 'תמיד t ו-s. שתיים', 'שלוש: קוסינוס במקום סינוס', 'ארבע: לבלבל בין'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Slip show={step >= 1} current={step === 1} wrong={<span>אותו t לשני הישרים</span>} right={<span>t לאחד, s לשני</span>} />
          <Slip show={step >= 2} current={step === 2} wrong={<span>פתרתי שתיים ← נחתכים</span>} right={<span>בודקים בשלישית</span>} note="השלישית מכריעה" />
          <Slip show={step >= 3} current={step === 3} wrong={<span>ישר–מישור עם <Tex>{'\\cos'}</Tex></span>} right={<span>עם נורמל: <Tex>{'\\sin'}</Tex></span>} />
          <Slip
            show={step >= 4}
            current={step === 4}
            wrong={<span>ניצב למישור: <Tex>{'\\vec d\\cdot\\vec n = 0'}</Tex></span>}
            right={<span>ניצב: <Tex>{'\\vec d \\parallel \\vec n'}</Tex></span>}
            note="⁦d·n = 0⁩ פירושו מקביל למישור"
          />
        </Cards>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['ישר: נקודה ועוד t', 'נקודה על הישר אם', 'שני ישרים: t ו-s', 'מישור: Ax ועוד By', 'נורמל מוצאים משתי', 'חיתוך ישר ומישור', 'זווית בין ישרים בקוסינוס', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3}>
            <InfoCard show={step >= 1} title="ישר" current={step === 1}>
              <Tex>{'A + t\\,\\vec d'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="נקודה על ישר" current={step === 2}>
              <span>אותו t בשלושת הרכיבים</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="שני ישרים" current={step === 3}>
              <span>t ו-s, בדיקה בשלישית</span>
            </InfoCard>
            <InfoCard show={step >= 4} title="מישור" current={step === 4 || step === 5}>
              <span>
                <Tex>{'(A,B,C)'}</Tex> = נורמל, משתי מכפלות אפס
              </span>
            </InfoCard>
            <InfoCard show={step >= 6} title="חיתוך" current={step === 6}>
              <span>מציבים את הנקודה הכללית</span>
            </InfoCard>
            <InfoCard show={step >= 7} title="זוויות" current={step === 7}>
              <span>
                ישרים: <Tex>{'\\cos'}</Tex> · ישר–מישור: <Tex>{'\\sin'}</Tex>
              </span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 8}>הבא: 9ד · מרחקים וזווית בין מישורים</Tag>
        </div>
      ),
    },
  ],
};

/* ---------- The plane through A(1,1,0), B(2,0,1), C(0,1,2) ---------- */

const ABC_A: V3 = [1, 1, 0];
const ABC_B: V3 = [2, 0, 1];
const ABC_C: V3 = [0, 1, 2];

function PlaneABC({ step, stepTime, reduced, normalAt }: { step: number; stepTime: number; reduced: boolean; normalAt: number }) {
  const n: V3 = [2, 3, 1];
  return (
    <Split
      visual={
        <Space
          ariaLabel="המישור דרך A(1,1,0), B(2,0,1), C(0,1,2); הנורמל (2,3,1) ניצב ל-AB ול-AC"
          axes={{ x: 2.6, y: 2.4, z: 2.8 }}
          faces={[{ points: [ABC_A, ABC_B, ABC_C], tone: 'primary', opacity: 0.16, outline: true }]}
          segments={[
            { from: ABC_A, to: ABC_B, tone: 'primary', arrow: true, width: 3.5, show: step >= 1 },
            { from: ABC_A, to: ABC_C, tone: 'accent', arrow: true, width: 3.5, show: step >= 2 },
            {
              from: ABC_A,
              to: add3(ABC_A, scale3(n, 0.4)),
              tone: 'good',
              arrow: true,
              width: 4,
              show: step >= normalAt,
              progress: step >= normalAt ? along(stepTime, 1.2, reduced) : 0,
              label: { text: '(2, 3, 1)', t: 1, dx: 30, dy: -8 },
            },
          ]}
          rightAngles={[
            { at: ABC_A, u: [1, -1, 1], v: n, show: step >= normalAt, tone: 'good', size: 0.25 },
            { at: ABC_A, u: [-1, 0, 2], v: n, show: step >= normalAt, tone: 'good', size: 0.25 },
          ]}
          points={[
            { at: ABC_A, label: 'A', place: 'w', tone: 'text' },
            { at: ABC_B, label: 'B', place: 'sw', tone: 'text' },
            { at: ABC_C, label: 'C', place: 'n', tone: 'text' },
          ]}
          size={22}
        />
      }
    >
      <Ledger
        step={step}
        keep={4}
        lines={[
          { step: 0, tex: 'A(1,1,0),\\ B(2,0,1),\\ C(0,1,2)' },
          { step: 1, tex: `${ov('AB')} = (1,-1,1)` },
          { step: 2, tex: `${ov('AC')} = (-1,0,2)` },
          { step: 3, tex: 'a - b + c = 0' },
          { step: 4, tex: '-a + 2c = 0' },
          { step: 5, tex: 'a = 2c' },
          { step: 6, tex: 'b = a + c = 3c' },
          { step: 7, tex: 'c = 1:\\ \\vec n = (2,\\,3,\\,1)', tone: 'good' },
        ]}
      />
    </Split>
  );
}

export default visuals;
