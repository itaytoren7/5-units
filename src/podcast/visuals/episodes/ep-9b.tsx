import { Cards, InfoCard, Ledger, Reveal, Rows, Split, Tag, Tex, easeOut } from '../kit';
import { Plot, type PlotSegment } from '../plot';
import { Slip, Space, along, boxFaces, type SpaceSegment, type V3 } from '../widgets/vectors';
import type { EpisodeVisuals } from '../types';

/* 9ב · הצגה אלגברית ומכפלה סקלרית. Each scene starts on the caption sentence in `at`. */

type XY = [number, number];
const ov = (s: string) => `\\overrightarrow{${s}}`;
const deg = (d: number): XY => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)];
const times = (k: number, p: XY): XY => [k * p[0], k * p[1]];

/* ---------- The box of the exam question: A at the origin, AB = 2 on x, AD = 3 on y, AA' = 6 on z ---------- */

const A: V3 = [0, 0, 0];
const B: V3 = [2, 0, 0];
const C: V3 = [2, 3, 0];
const D: V3 = [0, 3, 0];
const A1: V3 = [0, 0, 6];
const B1: V3 = [2, 0, 6];
const C1: V3 = [2, 3, 6];
const D1: V3 = [0, 3, 6];
const BOX = boxFaces(A, [2, 3, 6]);

type BoxOptions = {
  segments?: SpaceSegment[];
  highlight?: Partial<Record<'A' | 'B' | 'C' | 'D' | 'A1' | 'B1' | 'C1' | 'D1', 'good' | 'primary' | 'accent'>>;
  edges?: boolean;
  center?: boolean;
};

function Box({ segments = [], highlight = {}, edges = false, center = false }: BoxOptions) {
  const named: Array<[keyof NonNullable<BoxOptions['highlight']>, V3, string, 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw']> = [
    ['A', A, 'A', 'nw'],
    ['B', B, 'B', 'sw'],
    ['C', C, 'C', 'se'],
    ['D', D, 'D', 'ne'],
    ['A1', A1, 'A′', 'nw'],
    ['B1', B1, 'B′', 'w'],
    ['C1', C1, 'C′', 'e'],
    ['D1', D1, 'D′', 'ne'],
  ];
  return (
    <Space
      ariaLabel="תיבה ABCDA′B′C′D′ במערכת צירים: A בראשית, AB = 2 על ציר x, AD = 3 על ציר y, AA′ = 6 על ציר z"
      axes={{ x: 3.4, y: 4.6, z: 7.6 }}
      solids={[{ faces: BOX, tone: 'text' }]}
      segments={segments}
      points={[
        ...named.map(([id, at, label, place]) => ({ at, label, place, tone: highlight[id] ?? ('text' as const), r: highlight[id] ? 6.5 : 4.5 })),
        { at: [1, 1.5, 3] as V3, tone: 'bad' as const, r: 5, show: center },
      ]}
      labels={[
        { at: [1, -0.45, -0.35] as V3, text: '2', tone: 'muted' as const, show: edges },
        { at: [2.6, 1.5, -0.55] as V3, text: '3', tone: 'muted' as const, show: edges },
        { at: [2.3, -0.25, 3] as V3, text: '6', tone: 'muted' as const, show: edges, anchor: 'end' as const },
      ]}
      size={22}
    />
  );
}

/* ---------- Scenes ---------- */

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'בתת-פרק הקודם עבדנו',
      title: 'היום: מספרים, במרחב',
      steps: ['היום מספרים, ובמרחב', 'זה הלב של שאלה 2', 'הכלי המרכזי הוא המכפלה הסקלרית'],
      render: ({ step }) => (
        <Split
          visual={
            <Box
              highlight={step >= 2 ? { C1: 'good' } : {}}
              segments={[{ from: A, to: C1, tone: 'primary', arrow: true, width: 3, show: step >= 2 }]}
            />
          }
        >
          <Cards columns={1}>
            <InfoCard title="9א" current={step === 0}>
              <span>חצים ואותיות</span>
            </InfoCard>
            <InfoCard show={step >= 1} title="9ב" tone="key" current={step === 1 || step === 2}>
              <span>מספרים, במרחב: כל קודקוד הוא שלושה מספרים</span>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 3}>
            <p className="vz-note">
              הכלי המרכזי: המכפלה הסקלרית <Tex>{'\\vec a\\cdot\\vec b'}</Tex>
            </p>
          </Reveal>
        </Split>
      ),
    },
    {
      at: 'איך נראית מערכת צירים במרחב?',
      title: 'מערכת צירים במרחב',
      steps: ['שלושה צירים שניצבים', 'נקודה היא שלשה של מספרים', 'וווקטור המקום של הנקודה'],
      render: ({ step, stepTime, reduced }) => {
        const walk = step >= 2 ? along(stepTime + (step >= 3 ? 20 : 0), 3.6, reduced) : 0;
        const leg = (i: number) => clampLeg(walk * 3 - i);
        return (
          <Split
            visual={
              <Space
                ariaLabel="מערכת צירים x, y, z והנקודה (2, 3, 6): 2 בכיוון x, 3 בכיוון y, 6 בכיוון z"
                axes={{ x: 3.4, y: 4.6, z: 7.4 }}
                rightAngles={[
                  { at: [0, 0, 0], u: [1, 0, 0], v: [0, 1, 0], show: step >= 1, tone: 'muted', size: 0.5 },
                  { at: [0, 0, 0], u: [0, 1, 0], v: [0, 0, 1], show: step >= 1, tone: 'muted', size: 0.5 },
                ]}
                segments={[
                  { from: [0, 0, 0], to: [2, 0, 0], tone: 'primary', width: 3.5, progress: leg(0), show: step >= 2, label: { text: '2', dx: 4, dy: 30 } },
                  { from: [2, 0, 0], to: [2, 3, 0], tone: 'accent', width: 3.5, progress: leg(1), show: step >= 2, label: { text: '3', dy: 26 } },
                  { from: [2, 3, 0], to: [2, 3, 6], tone: 'good', width: 3.5, progress: leg(2), show: step >= 2, label: { text: '6', dx: 16, dy: 0 } },
                  { from: [0, 0, 0], to: [2, 3, 6], tone: 'blue', width: 3.5, arrow: true, show: step >= 3, progress: step >= 3 ? along(stepTime, 1.2, reduced) : 0 },
                ]}
                points={[
                  { at: [0, 0, 0], label: 'O', place: 'nw', tone: 'text', r: 4 },
                  { at: [2, 3, 6], label: '(2, 3, 6)', place: 'e', tone: 'blue', show: step >= 2 && (walk >= 1 || reduced) },
                ]}
                size={22}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>שלושה צירים ניצבים זה לזה: x, y, z</span> },
                { step: 2, tex: 'P = (2,\\,3,\\,6)', tone: 'key' },
                { step: 3, tex: `${ov('OP')} = (2,\\,3,\\,6)`, tone: 'good' },
                { step: 3, node: <span>נקודה ווקטור מקום: אותו רישום</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'כל הפעולות הן רכיב-רכיב.',
      title: 'רכיב אחרי רכיב',
      steps: ['מחברים x עם x', 'כפל בסקלר כופל כל רכיב', 'והווקטור AB, סוף פחות התחלה'],
      render: ({ step, stepTime, reduced }) => {
        const column = step === 1 && !reduced ? Math.floor(stepTime / 1.1) : -1;
        return (
          <div className="vz-center">
            <Reveal show={step >= 1}>
              <Rows
                rows={[
                  ['(1,', '2,', '3)'],
                  ['+\\,(4,', '0,', '-1)'],
                  ['=\\,(5,', '2,', '2)'],
                ]}
                state={(c) => (c === column ? 'match' : 'plain')}
              />
            </Reveal>
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>כל פעולה: כל רכיב לחוד</span> },
                { step: 2, tex: 'k\\,(a_1,\\,a_2,\\,a_3) = (ka_1,\\,ka_2,\\,ka_3)' },
                { step: 3, tex: `${ov('AB')} = (x_B - x_A,\\ y_B - y_A,\\ z_B - z_A)`, tone: 'key' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'דוגמה?',
      title: 'דוגמה: AB ואמצע הקטע',
      steps: ['A היא (1, 2, 3), B היא (3, 5, 9)', 'הווקטור AB הוא (3 פחות 1', 'ואמצע הקטע AB הוא ממוצע'],
      render: ({ step, stepTime, reduced }) => {
        const pA: V3 = [1, 2, 3];
        const pB: V3 = [3, 5, 9];
        const pM: V3 = [2, 3.5, 6];
        return (
          <Split
            visual={
              <Space
                ariaLabel="הנקודות A(1,2,3) ו-B(3,5,9), הווקטור AB = (2,3,6) ואמצע הקטע (2, 3.5, 6)"
                axes={{ x: 3.8, y: 6, z: 10 }}
                segments={[
                  { from: pA, to: pB, tone: 'primary', arrow: true, width: 3.5, show: step >= 2, progress: step >= 2 ? along(stepTime + (step >= 3 ? 10 : 0), 1.2, reduced) : 0 },
                  { from: pA, to: [pA[0], pA[1], 0], tone: 'muted', dashed: true, width: 1.5, show: step >= 1 },
                  { from: pB, to: [pB[0], pB[1], 0], tone: 'muted', dashed: true, width: 1.5, show: step >= 1 },
                ]}
                points={[
                  { at: pA, label: 'A', place: 'w', tone: 'text', show: step >= 1 },
                  { at: pB, label: 'B', place: 'e', tone: 'text', show: step >= 1 },
                  { at: pM, label: 'M', place: 'w', tone: 'good', show: step >= 3 },
                ]}
                size={22}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: 'A(1,2,3),\\quad B(3,5,9)' },
                { step: 2, tex: `${ov('AB')} = (3-1,\\ 5-2,\\ 9-3)` },
                { step: 2, tex: `${ov('AB')} = (2,\\,3,\\,6)`, tone: 'key' },
                { step: 3, tex: 'M = \\left(\\tfrac{1+3}2,\\ \\tfrac{2+5}2,\\ \\tfrac{3+9}2\\right)' },
                { step: 3, tex: 'M = (2,\\,3.5,\\,6)', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואורך של וקטור?',
      title: 'אורך של וקטור',
      steps: ['פיתגורס פעמיים', 'אורך הווקטור (a-1, a-2, a-3)', 'האורך של (2, 3, 6)', 'אז המרחק בין A ל-B הוא 7'],
      render: ({ step, stepTime, reduced }) => {
        const first = step >= 1 ? along(stepTime + (step >= 2 ? 10 : 0), 1.2, reduced) : 0;
        const second = step >= 1 ? along(stepTime + (step >= 2 ? 10 : 0), 1.2, reduced, 1.6) : 0;
        return (
          <Split
            visual={
              <Space
                ariaLabel="תיבה 2 על 3 על 6: אלכסון הרצפה שורש 13, והאלכסון במרחב 7"
                solids={[{ faces: boxFaces([0, 0, 0], [2, 3, 6]), tone: 'muted' }]}
                rightAngles={[{ at: [2, 3, 0], u: [-2, -3, 0], v: [0, 0, 1], show: step >= 1 && second > 0.9, size: 0.45 }]}
                segments={[
                  { from: [0, 0, 0], to: [2, 3, 0], tone: 'accent', width: 3.5, progress: first, show: step >= 1, label: { text: '√13', dy: 26 } },
                  { from: [2, 3, 0], to: [2, 3, 6], tone: 'primary', width: 3.5, progress: second, show: step >= 1, label: { text: '6', dx: 16, dy: 0 } },
                  { from: [0, 0, 0], to: [2, 3, 6], tone: 'good', width: 3.5, arrow: true, show: step >= 3, progress: step >= 3 ? along(stepTime + (step >= 4 ? 10 : 0), 1.2, reduced) : 0, label: { text: '7', t: 0.55, dx: -16, dy: -6 } },
                ]}
                size={24}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '\\sqrt{2^2 + 3^2} = \\sqrt{13}' },
                { step: 1, tex: '\\sqrt{13 + 6^2} = \\sqrt{49} = 7' },
                { step: 2, tex: '|\\vec a| = \\sqrt{a_1^2 + a_2^2 + a_3^2}', tone: 'key' },
                { step: 3, tex: '|(2,3,6)| = \\sqrt{4+9+36} = 7', tone: 'good' },
                { step: 4, tex: 'AB = 7', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אז מרחק בין שתי נקודות זה פשוט',
      title: 'מרחק = אורך הווקטור',
      steps: ['בדיוק. אין נוסחה חדשה', 'מחסרים, מעלים בריבוע'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger size="lg" step={step} lines={[{ step: 0, tex: `AB = \\left|${ov('AB')}\\right|`, tone: 'key' }]} />
          <Tag show={step >= 1} tone="good">
            אין נוסחה חדשה
          </Tag>
          <Reveal show={step >= 2}>
            <Rows
              rows={[
                ['(2,\\,3,\\,6)', '\\to', '4,\\ 9,\\ 36', '\\to', '49', '\\to', '7'],
              ]}
              state={(c) => (c === 6 ? 'key' : 'plain')}
            />
            <p className="vz-note">מחסרים · מעלים בריבוע · מחברים · שורש</p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ועכשיו המכפלה הסקלרית.',
      title: 'המכפלה הסקלרית',
      steps: ['כי התוצאה היא סקלר', 'ההגדרה: a כפול b שווה אורך', 'אבל בהצגה אלגברית יש דרך', 'a-1 b-1 ועוד a-2 b-2'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="שני וקטורים a ו-b מאותה נקודה, והזווית θ ביניהם"
              x={[-0.4, 4.2]}
              y={[-0.4, 3]}
              equal
              axes={false}
              size={26}
              segments={[
                { from: [0, 0], to: [3.8, 0.4], tone: 'primary', arrow: true, width: 3.5, label: { text: 'a', dy: 28 } },
                { from: [0, 0], to: [1.4, 2.5], tone: 'accent', arrow: true, width: 3.5, label: { text: 'b', dx: -16, dy: 0 } },
              ]}
              angles={[{ vertex: [0, 0], from: [3.8, 0.4], to: [1.4, 2.5], radius: 46, label: 'θ', tone: 'good', show: step >= 2 }]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>התוצאה: מספר (סקלר), לא וקטור</span> },
              { step: 2, tex: '\\vec a\\cdot\\vec b = |\\vec a|\\,|\\vec b|\\cos\\theta', tone: 'key' },
              { step: 3, node: <span>בהצגה אלגברית: רכיב ברכיב, ומחברים</span> },
              { step: 4, tex: '\\vec a\\cdot\\vec b = a_1b_1 + a_2b_2 + a_3b_3', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'דוגמה: (1, 2, 2) כפול (2, מינוס 1, 2).',
      title: 'דוגמה: מכפלה סקלרית',
      steps: ['1 כפול 2 זה 2'],
      render: ({ step, stepTime, reduced }) => {
        // The audio reads the three products about 2.5 s apart, then the sum.
        const shown = step >= 1 ? (reduced ? 4 : Math.min(4, Math.floor(stepTime / 2.4) + 1)) : 0;
        const products = ['2', '-2', '4'];
        return (
          <div className="vz-center">
            <Rows
              rows={[
                ['(1,', '2,', '2)'],
                ['(2,', '-1,', '2)'],
                products.map((p, i) => (i < shown ? p : '')),
              ]}
              state={(c, r) => {
                if (r === 2 && c < shown) return 'key';
                if (step >= 1 && shown < 4 && c === shown - 1) return 'match';
                return 'plain';
              }}
            />
            <Ledger step={shown >= 4 ? 1 : 0} lines={[{ step: 1, tex: '(1,2,2)\\cdot(2,-1,2) = 2 - 2 + 4 = 4', tone: 'good' }]} />
            <Tag show={shown >= 4}>התוצאה: מספר אחד</Tag>
          </div>
        );
      },
    },
    {
      at: 'ומה עושים עם ה-4 הזה?',
      title: 'מהמכפלה לזווית',
      steps: ['משווים בין שתי הדרכים', '4 שווה אורך כפול אורך', 'אורך (1, 2, 2) הוא השורש של 9', 'אורך (2, מינוס 1, 2) הוא גם 3', 'אז קוסינוס הזווית שווה 4 חלקי 9', 'זאת הנוסחה שתשתמשו בה'],
      render: ({ step }) => {
        const v = times(2.6, deg(63.6));
        return (
          <Split
            visual={
              <Plot
                ariaLabel="שני וקטורים באורך 3 עם זווית של בערך 63.6 מעלות ביניהם"
                x={[-0.4, 3.2]}
                y={[-0.4, 2.8]}
                equal
                axes={false}
                size={24}
                segments={[
                  { from: [0, 0], to: [2.6, 0], tone: 'primary', arrow: true, width: 3.5, label: { text: '3', dy: 26 }, show: step >= 3 },
                  { from: [0, 0], to: v, tone: 'accent', arrow: true, width: 3.5, label: { text: '3', dx: -16, dy: 0 }, show: step >= 4 },
                ]}
                angles={[{ vertex: [0, 0], from: [2.6, 0], to: v, radius: 46, label: '63.6°', tone: 'good', show: step >= 5 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, node: <span>משווים בין שתי הדרכים</span> },
                { step: 2, tex: '4 = |\\vec a|\\,|\\vec b|\\cos\\theta' },
                { step: 3, tex: '|(1,2,2)| = \\sqrt9 = 3' },
                { step: 4, tex: '|(2,-1,2)| = \\sqrt9 = 3' },
                { step: 5, tex: '\\cos\\theta = \\tfrac49 \\;\\Rightarrow\\; \\theta \\approx 63.6^\\circ', tone: 'good' },
                { step: 6, tex: '\\cos\\theta = \\dfrac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}', tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואם המכפלה הסקלרית יוצאת שלילית?',
      title: 'מכפלה שלילית: זווית קהה',
      steps: ['אז הקוסינוס שלילי', 'זה לגיטימי לווקטורים', 'אבל כשמדברים על זווית בין ישרים', 'על זה נדבר בדוגמה'],
      render: ({ step, stepTime, reduced }) => {
        const phi = step === 0 ? 55 + 75 * easeOut(along(stepTime, 2.4, reduced)) : 130;
        const a: XY = [2.6, 0];
        const b = times(2.4, deg(phi));
        const lines = step >= 3;
        const extra: PlotSegment[] = [
          { from: times(-1.1, a), to: [0, 0], tone: 'primary', width: 2, dashed: true, show: lines },
          { from: times(-1.15, b), to: [0, 0], tone: 'accent', width: 2, dashed: true, show: lines },
        ];
        const dot = Math.cos((phi * Math.PI) / 180);
        return (
          <Split
            visual={
              <Plot
                ariaLabel="הווקטור b מסתובב: כשהזווית עוברת 90 מעלות המכפלה הסקלרית שלילית. בין ישרים לוקחים את הזווית החדה"
                x={[-3.2, 3.2]}
                y={[-2.4, 2.6]}
                equal
                axes={false}
                size={24}
                segments={[
                  ...extra,
                  { from: [0, 0], to: a, tone: 'primary', arrow: true, width: 3.5, label: { text: 'a', dy: 26 } },
                  { from: [0, 0], to: b, tone: 'accent', arrow: true, width: 3.5, label: { text: 'b', dx: -14, dy: -4 } },
                ]}
                angles={[
                  { vertex: [0, 0], from: a, to: b, radius: 34, label: `${Math.round(phi)}°`, tone: dot < 0 ? 'bad' : 'good' },
                  { vertex: [0, 0], from: b, to: times(-1, a), radius: 52, label: `${180 - Math.round(phi)}°`, tone: 'good', show: lines },
                ]}
              />
            }
          >
            <Tag tone={dot < 0 ? 'bad' : 'good'}>{dot < 0 ? 'מכפלה שלילית ← זווית קהה' : 'מכפלה חיובית ← זווית חדה'}</Tag>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '\\vec a\\cdot\\vec b < 0 \\;\\Rightarrow\\; \\cos\\theta < 0 \\;\\Rightarrow\\; \\theta > 90^\\circ', tone: 'bad' },
                { step: 2, node: <span>בין וקטורים: זה לגיטימי</span> },
                { step: 3, node: <span>בין ישרים: רוצים את החדה</span>, tone: 'key' },
                { step: 3, tex: '\\cos\\alpha = \\dfrac{|\\vec a\\cdot\\vec b|}{|\\vec a|\\,|\\vec b|}', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'שלוש תכונות.',
      title: 'שלוש תכונות',
      steps: ['חילופיות', 'פילוג', 'והתכונה המועילה מכולן'],
      render: ({ step }) => (
        <Cards columns={1}>
          <InfoCard show={step >= 1} title="חילופיות" current={step === 1}>
            <Tex>{'\\vec a\\cdot\\vec b = \\vec b\\cdot\\vec a'}</Tex>
          </InfoCard>
          <InfoCard show={step >= 2} title="פילוג" current={step === 2}>
            <Tex>{'\\vec a\\cdot(\\vec b + \\vec c) = \\vec a\\cdot\\vec b + \\vec a\\cdot\\vec c'}</Tex>
          </InfoCard>
          <InfoCard show={step >= 3} title="הכי מועילה" tone="key" current={step >= 3}>
            <Tex>{'\\vec a\\cdot\\vec a = |\\vec a|^2'}</Tex>
            <Reveal show={step >= 3}>
              <span className="vz-small">
                {' '}
                כי <Tex>{'\\theta = 0,\\ \\cos 0 = 1'}</Tex>
              </span>
            </Reveal>
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'למה זה מועיל?',
      title: 'אורכים בלי קואורדינטות',
      steps: ['כי זה נותן אורכים', 'אורך a ועוד b בריבוע שווה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tag show={step >= 1}>אורכים בלי קואורדינטות</Tag>
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: '\\vec a\\cdot\\vec a = |\\vec a|^2', tone: 'key' },
              { step: 2, tex: '|\\vec a+\\vec b|^2 = (\\vec a+\\vec b)\\cdot(\\vec a+\\vec b)' },
              { step: 2, tex: '= |\\vec a|^2 + 2\\,\\vec a\\cdot\\vec b + |\\vec b|^2', tone: 'key' },
            ]}
          />
          <Reveal show={step >= 2}>
            <p className="vz-note">פותחים כמו בינום</p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'דוגמה: אורך a הוא 3, אורך b הוא 4',
      title: 'דוגמה: |a+b| ו-|a−b|',
      steps: ['a כפול b שווה 3 כפול 4', 'אורך a ועוד b בריבוע: 9', 'האורך הוא שורש 37', 'ואורך a פחות b?', 'אותו דבר עם מינוס באמצע', 'שורש 13, בערך 3.61', 'שימו לב שזה בדיוק משפט הקוסינוסים'],
      render: ({ step, stepTime, reduced }) => {
        const a: XY = [3, 0];
        const b = times(4, deg(60));
        const sum: XY = [a[0] + b[0], a[1] + b[1]];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="a באורך 3, b באורך 4, זווית 60 מעלות. האלכסון a+b באורך שורש 37, והאלכסון a−b באורך שורש 13"
                x={[-0.5, 5.6]}
                y={[-0.6, 4]}
                equal
                axes={false}
                size={22}
                segments={[
                  { from: a, to: sum, tone: 'muted', dashed: true, width: 1.8, show: step >= 2 },
                  { from: b, to: sum, tone: 'muted', dashed: true, width: 1.8, show: step >= 2 },
                  { from: [0, 0], to: a, tone: 'primary', arrow: true, width: 3.5, label: { text: '3', dy: 26 } },
                  { from: [0, 0], to: b, tone: 'accent', arrow: true, width: 3.5, label: { text: '4', dx: -16, dy: 0 } },
                  { from: [0, 0], to: sum, tone: 'good', arrow: true, width: 3.5, show: step >= 2, progress: step >= 2 ? along(stepTime + (step >= 3 ? 10 : 0), 1.2, reduced) : 0, label: { text: '√37', t: 0.8, dx: 0, dy: -14 } },
                  { from: b, to: a, tone: 'blue', arrow: true, width: 3.5, show: step >= 4, progress: step >= 4 ? along(stepTime + (step >= 5 ? 10 : 0), 1.2, reduced) : 0, label: { text: '√13', t: 0.8, dx: -30, dy: 0 } },
                ]}
                angles={[{ vertex: [0, 0], from: a, to: b, radius: 30, label: '60°', tone: step >= 7 ? 'bad' : 'accent' }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, tex: '\\vec a\\cdot\\vec b = 3\\cdot 4\\cdot\\tfrac12 = 6' },
                { step: 2, tex: '|\\vec a+\\vec b|^2 = 9 + 12 + 16 = 37' },
                { step: 3, tex: '|\\vec a+\\vec b| = \\sqrt{37} \\approx 6.08', tone: 'good' },
                { step: 5, tex: '|\\vec a-\\vec b|^2 = 9 - 12 + 16 = 13' },
                { step: 6, tex: '|\\vec a-\\vec b| = \\sqrt{13} \\approx 3.61', tone: 'good' },
              ]}
            />
            <Tag show={step >= 7} tone="key">
              זה משפט הקוסינוסים
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'ומה עם ניצבות?',
      title: 'ניצבות: מכפלה אפס',
      steps: ['זה הדבר הכי חשוב', 'שני וקטורים שאינם אפס ניצבים', 'כי קוסינוס 90 הוא אפס', 'דוגמה: (1, 2, 2) כפול (2, 1, מינוס 2)'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              ariaLabel="הווקטורים (1,2,2) ו-(2,1,−2) ניצבים: המכפלה הסקלרית שלהם אפס"
              axes={{ x: 2.6, y: 2.8, z: 2.6 }}
              fit={[[0, 0, -2]]}
              rightAngles={[{ at: [0, 0, 0], u: [1, 2, 2], v: [2, 1, -2], show: step >= 4, tone: 'good', size: 0.45 }]}
              segments={[
                { from: [0, 0, 0], to: [1, 2, 2], tone: 'primary', arrow: true, width: 3.5, show: step >= 4, label: { text: '(1, 2, 2)', t: 1, dx: 0, dy: -18 } },
                { from: [0, 0, 0], to: [2, 1, -2], tone: 'accent', arrow: true, width: 3.5, show: step >= 4, label: { text: '(2, 1, −2)', t: 1, dx: 0, dy: 30 } },
              ]}
              size={22}
            />
          }
        >
          <Tag show={step >= 1} tone="warn">
            הכי חשוב בפרק
          </Tag>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 2, tex: '\\vec a \\perp \\vec b \\iff \\vec a\\cdot\\vec b = 0', tone: 'key' },
              { step: 3, tex: '\\cos 90^\\circ = 0' },
              { step: 4, tex: '2 + 2 - 4 = 0', tone: 'good' },
            ]}
          />
          <Reveal show={step >= 4}>
            <p className="vz-note">ניצבים ✓</p>
          </Reveal>
        </Split>
      ),
    },
    {
      at: 'וזה גם הכלי לישר ניצב למישור',
      title: 'ישר ניצב למישור',
      steps: ['שתי מכפלות סקלריות שוות אפס', 'זה משפט שמותר לצטט'],
      render: ({ step, stepTime, reduced }) => {
        const rise = along(stepTime + (step >= 1 ? 10 : 0), 1.4, reduced, 0.6);
        return (
          <Split
            visual={
              <Space
                ariaLabel="מישור עם שני וקטורים לא מקבילים בתוכו, ונורמל שניצב לשניהם ולכן למישור כולו"
                faces={[{ points: [[2.2, -2.4, 0], [2.2, 2.6, 0], [-2.2, 2.6, 0], [-2.2, -2.4, 0]], tone: 'primary', opacity: 0.14, outline: true }]}
                rightAngles={[
                  { at: [0, 0, 0], u: [0, 1, 0], v: [0, 0, 1], show: step >= 1, tone: 'good', size: 0.4 },
                  { at: [0, 0, 0], u: [1.4, -0.6, 0], v: [0, 0, 1], show: step >= 1, tone: 'good', size: 0.4 },
                ]}
                segments={[
                  { from: [0, 0, 0], to: [0, 2, 0], tone: 'primary', arrow: true, width: 3.5, label: { text: 'u', dy: 24 } },
                  { from: [0, 0, 0], to: [1.8, -0.8, 0], tone: 'accent', arrow: true, width: 3.5, label: { text: 'v', dx: -14, dy: 10 } },
                  { from: [0, 0, 0], to: [0, 0, 3], tone: 'good', arrow: true, width: 4, progress: rise, label: { text: 'n', dx: 16, dy: 0 } },
                ]}
                size={24}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>ניצב לשני ישרים לא מקבילים במישור ← ניצב למישור</span> },
                { step: 1, tex: '\\vec n\\cdot\\vec u = 0,\\quad \\vec n\\cdot\\vec v = 0', tone: 'good' },
              ]}
            />
            <Tag show={step >= 2} tone="key">
              משפט: מותר לצטט בלי הוכחה
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'תיבה ABCD A תג B תג C תג D תג',
      title: 'שאלה: תיבה במערכת צירים',
      steps: ['AB שווה 2, AD שווה 3', 'סעיף א: מצאו את שיעורי'],
      render: ({ step }) => (
        <Split visual={<Box edges={step >= 1} segments={[{ from: A, to: C1, tone: 'good', dashed: true, width: 2.5, show: step >= 2 }]} highlight={step >= 2 ? { B1: 'accent', C1: 'accent' } : {}} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, node: <span><bdi>A</bdi> בראשית · <bdi>B</bdi> על ציר <bdi>x</bdi> · <bdi>D</bdi> על ציר <bdi>y</bdi> · <bdi>A′</bdi> על ציר <bdi>z</bdi></span> },
              { step: 1, tex: "AB = 2,\\quad AD = 3,\\quad AA' = 6" },
              { step: 2, node: <span>סעיף א: שיעורי <bdi>C′</bdi> ו-<bdi>B′</bdi>, ואורך האלכסון <bdi>AC′</bdi></span>, tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'B היא (2, 0, 0), D היא (0, 3, 0)',
      title: 'סעיף א: שיעורים ואלכסון',
      steps: ['הקודקודים העליונים מקבלים z', 'והווקטור AC תג הוא (2, 3, 6)', 'אורכו: 4 ועוד 9 ועוד 36', 'כבר פגשנו את המספרים האלה'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Box
              edges
              highlight={step === 0 ? { B: 'primary', C: 'primary', D: 'primary' } : step === 1 ? { B1: 'accent', C1: 'accent' } : {}}
              segments={[{ from: A, to: C1, tone: 'good', arrow: true, width: 3.5, show: step >= 2, progress: step >= 2 ? along(stepTime + (step >= 3 ? 10 : 0), 1.2, reduced) : 0, label: { text: '7', t: 0.5, dx: -14, dy: -4 } }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: 'B(2,0,0),\\ D(0,3,0),\\ C(2,3,0)' },
              { step: 1, tex: "C'(2,3,6),\\quad B'(2,0,6)", tone: 'key' },
              { step: 2, tex: `${ov("AC'")} = (2,\\,3,\\,6)` },
              { step: 3, tex: "AC' = \\sqrt{4+9+36} = 7", tone: 'good' },
            ]}
          />
          <Tag show={step >= 4}>אותם מספרים מקודם</Tag>
        </Split>
      ),
    },
    {
      at: 'סעיף ב: חשבו את הזווית בין האלכסונים',
      title: 'סעיף ב: זווית בין אלכסונים',
      steps: ['BD תג זה D תג פחות B', 'D תג היא (0, 3, 6)', 'אז (0 פחות 2, 3 פחות 0', 'והאורך: 4 ועוד 9 ועוד 36, שוב 7', 'כל אלכסוני התיבה שווים', 'המכפלה הסקלרית: 2 כפול מינוס 2', 'סכום 41.'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Box
              highlight={step === 2 ? { D1: 'accent' } : {}}
              center={step >= 7}
              segments={[
                { from: A, to: C1, tone: 'primary', arrow: true, width: 3.5 },
                { from: B, to: D1, tone: 'accent', arrow: true, width: 3.5, show: step >= 1, progress: step >= 1 ? along(stepTime + (step >= 2 ? 10 : 0), 1.2, reduced) : 0 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, tex: `${ov("BD'")} = D' - B` },
              { step: 2, tex: "D'(0,3,6)" },
              { step: 3, tex: `${ov("BD'")} = (-2,\\,3,\\,6)` },
              { step: 4, tex: "BD' = \\sqrt{4+9+36} = 7" },
              { step: 5, node: <span>כל אלכסוני התיבה שווים</span> },
              { step: 6, tex: '-4 + 9 + 36 = 41' },
              { step: 7, tex: '\\cos\\theta = \\tfrac{41}{49} \\;\\Rightarrow\\; \\theta \\approx 33.2^\\circ', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ג: חשבו את הזווית בין הישרים',
      title: 'סעיף ג: זווית בין ישרים',
      steps: ['A תג C זה C פחות A תג', '(2, 3, 0) פחות (0, 0, 6)', 'המכפלה הסקלרית עם (2, 3, 6)', 'ופה הנקודה', 'זאת הזווית בין הווקטורים', 'אבל שאלו על הזווית בין הישרים', 'אז לוקחים ערך מוחלט', 'אז 118 ו-62 הן באמת', 'בדיוק. שני הישרים יוצרים'],
      render: ({ step, stepTime, reduced }) => {
        const flat = step >= 4;
        const u = times(2.6, deg(20));
        const w = times(2.6, deg(138));
        return (
          <Split
            visual={
              flat ? (
                <Plot
                  ariaLabel="שני ישרים נחתכים: בין הווקטורים 118 מעלות, ובין הישרים 62 מעלות"
                  x={[-3, 3]}
                  y={[-1.8, 2.4]}
                  equal
                  axes={false}
                  size={24}
                  segments={[
                    { from: times(-1.1, u), to: [0, 0], tone: 'primary', width: 2, dashed: true, show: step >= 6 },
                    { from: times(-0.9, w), to: [0, 0], tone: 'accent', width: 2, dashed: true, show: step >= 6 },
                    { from: [0, 0], to: u, tone: 'primary', arrow: true, width: 3.5, label: { text: "AC′", t: 0.85, dy: 26 } },
                    { from: [0, 0], to: w, tone: 'accent', arrow: true, width: 3.5, label: { text: "A′C", t: 0.85, dy: -12 } },
                  ]}
                  angles={[
                    { vertex: [0, 0], from: u, to: w, radius: 34, label: '118°', tone: 'bad' },
                    { vertex: [0, 0], from: w, to: times(-1, u), radius: 52, label: '62°', tone: 'good', show: step >= 7 },
                  ]}
                />
              ) : (
                <Box
                  highlight={step === 1 || step === 2 ? { A1: 'accent', C: 'accent' } : {}}
                  segments={[
                    { from: A, to: C1, tone: 'primary', arrow: true, width: 3.5 },
                    { from: A1, to: C, tone: 'accent', arrow: true, width: 3.5, show: step >= 1, progress: step >= 1 ? along(stepTime + (step >= 2 ? 10 : 0), 1.2, reduced) : 0 },
                  ]}
                />
              )
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, tex: `${ov("A'C")} = C - A'` },
                { step: 2, tex: `(2,3,0) - (0,0,6) = (2,\\,3,\\,-6)` },
                { step: 3, tex: '(2,3,-6)\\cdot(2,3,6) = 4 + 9 - 36 = -23' },
                { step: 4, tex: '\\cos\\theta = -\\tfrac{23}{49} \\;\\Rightarrow\\; \\theta \\approx 118^\\circ', tone: 'bad' },
                { step: 5, node: <span>זאת הזווית בין הווקטורים</span> },
                { step: 6, node: <span>בין ישרים: לכל היותר 90°</span>, tone: 'key' },
                { step: 7, tex: '\\cos\\alpha = \\tfrac{23}{49} \\;\\Rightarrow\\; \\alpha \\approx 62^\\circ', tone: 'good' },
                { step: 8, tex: '118^\\circ + 62^\\circ = 180^\\circ' },
              ]}
            />
            <Tag show={step >= 9} tone="good">
              בבגרות: את הזווית החדה
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'טעויות?',
      title: 'ארבע טעויות נפוצות',
      steps: ['אחת: לחשב מכפלה סקלרית ולקבל וקטור', 'שתיים: לשכוח את הערך המוחלט', 'שלוש: לכתוב', 'ארבע: לחלק וקטור בווקטור'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Slip show={step >= 1} current={step === 1} wrong={<Tex>{'\\vec a\\cdot\\vec b = (2,-2,4)'}</Tex>} right={<Tex>{'\\vec a\\cdot\\vec b = 4'}</Tex>} note="התוצאה: מספר אחד" />
          <Slip show={step >= 2} current={step === 2} wrong={<Tex>{'\\alpha = 118^\\circ'}</Tex>} right={<Tex>{'\\alpha = 62^\\circ'}</Tex>} note="בין ישרים: ערך מוחלט" />
          <Slip show={step >= 3} current={step === 3} wrong={<span>מכפלה 0 ← וקטור 0</span>} right={<span>מכפלה 0 ← ניצבים</span>} />
          <Slip show={step >= 4} current={step === 4} wrong={<Tex>{'\\tfrac{\\vec a\\cdot\\vec b}{\\vec a}'}</Tex>} right={<Tex>{'\\cos\\theta = \\tfrac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}'}</Tex>} note="מבודדים את הקוסינוס" />
        </Cards>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['אורך הוא שורש סכום', 'מכפלה סקלרית: רכיב ברכיב', 'קוסינוס הזווית שווה המכפלה', 'ניצבות פירושה מכפלה אפס', 'ו-a כפול a שווה אורך a בריבוע', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3}>
            <InfoCard title="במרחב" current={step === 0}>
              <span>נקודה = שלשה, הכול רכיב-רכיב</span>
            </InfoCard>
            <InfoCard show={step >= 1} title="אורך" current={step === 1}>
              <Tex>{'\\sqrt{a_1^2 + a_2^2 + a_3^2}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="מכפלה סקלרית" current={step === 2}>
              <Tex>{'a_1b_1 + a_2b_2 + a_3b_3'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} title="זווית" current={step === 3}>
              <Tex>{'\\cos\\theta = \\tfrac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 4} title="ניצבות" current={step === 4}>
              <Tex>{'\\vec a\\cdot\\vec b = 0'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 5} title="אורך בריבוע" current={step === 5}>
              <Tex>{'\\vec a\\cdot\\vec a = |\\vec a|^2'}</Tex>
            </InfoCard>
          </Cards>
          <Tag show={step >= 6}>הבא: 9ג · ישרים ומישורים במרחב</Tag>
        </div>
      ),
    },
  ],
};

function clampLeg(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export default visuals;
