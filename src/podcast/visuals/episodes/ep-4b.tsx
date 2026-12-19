import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex } from '../kit';
import type { PlotTone } from '../plot';
import type { EpisodeVisuals } from '../types';
import { Figure, Space, StepList, boxEdges, boxNames, boxPoints, foot, type P2, type P3, type SpaceEdge } from '../widgets/geometry';

/* 4ב · תיבה, קובייה ומנסרה. Boxes are drawn to their real proportions; the angles are the true 3D ones. */

const SHOE = boxPoints(5, 3, 2.6);
const TALL = boxPoints(3, 4, 12);
const CUBE = boxPoints(3, 3, 3);

/** A right triangle pulled out flat: right angle at Q, leg `up` vertical, leg `along` horizontal, the angle at the far end S. */
function Flat({ up, along, labels, angle, h = 'xs' }: { up: number; along: number; labels: [string, string, string]; angle?: string; h?: 'xs' | 's' | 'm' }) {
  const Q: P2 = [0, 0];
  const R: P2 = [0, up];
  const S: P2 = [along, 0];
  return (
    <Figure
      h={h}
      size={32}
      polygons={[{ points: [Q, R, S], tone: 'muted', fill: true }]}
      segments={[
        { from: Q, to: R, tone: 'primary', width: 4, label: labels[0] ? { text: labels[0], dx: -16 } : undefined },
        { from: Q, to: S, tone: 'good', width: 4, label: labels[1] ? { text: labels[1], dy: 24 } : undefined },
        { from: R, to: S, tone: 'accent', width: 4, label: labels[2] ? { text: labels[2], dx: 16, dy: -6 } : undefined },
      ]}
      angles={[
        { vertex: Q, from: S, to: R, right: true, tone: 'text' },
        { vertex: S, from: Q, to: R, tone: 'good', label: angle, radius: 34, show: Boolean(angle) },
      ]}
    />
  );
}

const edge = (from: string, to: string, tone: PlotTone, width = 4.5, extra: Partial<SpaceEdge> = {}): SpaceEdge => ({ from, to, tone, width, ...extra });

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'תיבה. קופסת נעליים',
      title: 'התיבה',
      steps: ['בדיוק. והיא הגוף', 'אז משולשים ישרי-זווית', 'מסמנים תיבה כך'],
      render: ({ step, stepTime, reduced }) => {
        const tops = reduced || step > 3 || (step === 3 && stepTime >= 4);
        const sizes = step >= 3 && (reduced || stepTime >= 14.9);
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={SHOE}
                edges={[
                  ...boxEdges(step >= 1 ? 'text' : 'muted'),
                  edge('A', 'B', 'primary', 4, { show: sizes, label: { text: 'a', dy: 22 } }),
                  edge('B', 'C', 'primary', 4, { show: sizes, label: { text: 'b', dx: 12, dy: 6 } }),
                  edge('C', 'C′', 'primary', 4, { show: sizes, label: { text: 'c', dx: 12 } }),
                ]}
                faces={[
                  { pts: ['A', 'B', 'B′'], tone: 'accent', show: step === 2 },
                  { pts: ['A', 'C', 'C′'], tone: 'good', show: step === 2 },
                ]}
                rights={[
                  { at: 'B', a: 'A', b: 'B′', show: step >= 1 && step < 3, tone: 'good' },
                  { at: 'B', a: 'C', b: 'B′', show: step >= 1 && step < 3, tone: 'good' },
                  { at: 'C', a: 'A', b: 'C′', show: step === 2, tone: 'good' },
                ]}
                names={[...boxNames(step >= 3).slice(0, 4), ...boxNames(tops).slice(4)]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>כל הזוויות בין הקצוות ישרות</span> },
                { step: 2, node: <span>משולשים ישרי-זווית בשפע</span>, tone: 'good' },
                { step: 3, node: <span>ABCD למטה, A′B′C′D′ מעליהם</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אלכסון הבסיס זה פיתגורס רגיל.',
      title: 'אלכסונים',
      steps: ['כן: שורש של a בריבוע', 'ואלכסון התיבה, שעובר'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              h="l"
              pts={SHOE}
              edges={[...boxEdges(), edge('A', 'C', 'primary', 4.5), edge('A', 'C′', 'accent', 4.5, { show: step >= 2 })]}
              names={boxNames()}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: 'AC = \\sqrt{a^2 + b^2}', tone: 'key' },
              { step: 2, tex: "AC' = \\sqrt{a^2 + b^2 + c^2}", tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'למה פעמיים?',
      title: 'פיתגורס פעמיים',
      steps: ['קח את האלכסון A עד C תג', 'המשולש A, C, C תג', 'הניצב האחד הוא'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              h="l"
              pts={SHOE}
              edges={[...boxEdges(), edge('A', 'C', 'good', 4.5, { show: step >= 2 }), edge('C', 'C′', 'primary', 4.5, { show: step >= 2 }), edge('A', 'C′', 'accent', 4.5, { show: step >= 1 })]}
              faces={[{ pts: ['A', 'C', 'C′'], tone: 'accent', show: step >= 2 }]}
              rights={[{ at: 'C', a: 'A', b: 'C′', show: step >= 2, tone: 'text' }]}
              names={boxNames()}
            />
          }
        >
          <div className="vz-center">
            <Reveal show={step >= 2}>
              <Flat up={2.6} along={Math.hypot(5, 3)} labels={['c', '√(a²+b²)', '']} />
            </Reveal>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 2, node: <span>CC′ ⟂ בסיס ⇐ CC′ ⟂ AC</span>, tone: 'key' },
                { step: 3, node: <span>ניצבים: אלכסון הבסיס והגובה</span>, tone: 'good' },
              ]}
            />
          </div>
        </Split>
      ),
    },
    {
      at: 'דוגמה: תיבה 3 על 4 על 12.',
      title: 'דוגמה: 3 על 4 על 12',
      steps: ['אלכסון הבסיס 5', 'ובקובייה עם צלע a'],
      render: ({ step }) => {
        if (step >= 2) {
          return (
            <Split
              visual={
                <Space
                  h="l"
                  pts={CUBE}
                  edges={[...boxEdges(), edge('A', 'C', 'primary', 4.5, { label: { text: 'a√2', dy: 20, dx: 10 } }), edge('A', 'C′', 'accent', 4.5, { label: { text: 'a√3', dx: -24, dy: -4 } })]}
                  names={boxNames()}
                />
              }
            >
              <Ledger
                step={1}
                lines={[
                  { step: 0, node: <span>אלכסון פאה: <Tex>{'a\\sqrt2'}</Tex></span>, tone: 'key' },
                  { step: 1, node: <span>אלכסון הקובייה: <Tex>{'a\\sqrt3'}</Tex></span>, tone: 'good' },
                ]}
              />
            </Split>
          );
        }
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={TALL}
                edges={[
                  ...boxEdges(),
                  edge('A', 'B', 'text', 3, { label: { text: '3', dy: 22 } }),
                  edge('B', 'C', 'text', 3, { label: { text: '4', dx: 12, dy: 4 } }),
                  edge('C', 'C′', 'text', 3, { label: { text: '12', dx: 16 } }),
                  edge('A', 'C', 'primary', 4.5, { show: step >= 1 }),
                  edge('A', 'C′', 'accent', 4.5, { show: step >= 1 }),
                ]}
                names={boxNames()}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: 'AC = \\sqrt{9 + 16} = 5', tone: 'key' },
                { step: 1, tex: "AC' = \\sqrt{25 + 144} = 13", tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'והזווית בין אלכסון התיבה לבסיס?',
      title: 'זווית בין אלכסון לבסיס',
      steps: ['לפי ההגדרה מתת-הפרק', 'ההיטל של A-C תג', 'אז זו הזווית ב-A', 'הטנגנס שלה הוא', 'בתיבה שלנו: 12 חלקי 5'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              h="l"
              pts={TALL}
              edges={[
                ...boxEdges(),
                edge('A', 'C′', 'accent', 4.5),
                edge('A', 'C', 'good', 4.5, { show: step >= 2 }),
                edge('C', 'C′', 'primary', 3, { dashed: true, show: step >= 2 }),
              ]}
              faces={[{ pts: ['A', 'C', 'C′'], tone: 'accent', show: step >= 3 }]}
              rights={[{ at: 'C', a: 'A', b: 'C′', show: step >= 2, tone: 'text' }]}
              angles={[{ at: 'A', a: 'C', b: 'C′', tone: 'good', show: step >= 3, radius: 30 }]}
              names={[{ p: 'A', place: 'sw' }, { p: 'C', place: 'e' }, { p: 'C′', place: 'ne' }]}
            />
          }
        >
          <div className="vz-center">
            <Reveal show={step >= 3}>
              <Flat up={12} along={5} labels={['12', '5', '13']} angle={step >= 5 ? '67.4°' : undefined} />
            </Reveal>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 1, node: <span>בין הישר להיטל שלו על הבסיס</span> },
                { step: 2, node: <span>ההיטל של AC′ הוא AC</span>, tone: 'key' },
                { step: 4, tex: '\\tan A = \\dfrac{12}{5}' },
                { step: 5, tex: 'A \\approx 67.4^\\circ', tone: 'good' },
              ]}
            />
          </div>
        </Split>
      ),
    },
    {
      at: 'ובקובייה: טנגנס שווה a חלקי',
      title: 'בקובייה: תמיד 35.3°',
      steps: ['הזווית בערך 35.3'],
      render: ({ step, time, reduced }) => {
        const a = reduced ? 3 : 3 + 1.2 * Math.sin(time * 0.7);
        const pts = boxPoints(a, a, a);
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={pts}
                fit={[
                  [0, 0],
                  [4.2 + 2.1 * 0.82, 4.2 + 2.1 * 0.58],
                ]}
                edges={[...boxEdges(), edge('A', 'C′', 'accent', 4.5), edge('A', 'C', 'good', 4.5), edge('C', 'C′', 'primary', 3, { dashed: true })]}
                angles={[{ at: 'A', a: 'C', b: 'C′', tone: 'good', label: step >= 1 ? '35.3°' : undefined, radius: 30 }]}
              />
            }
          >
            <div className="vz-center">
              <Ledger
                step={step}
                lines={[
                  { step: 0, tex: '\\tan A = \\dfrac{a}{a\\sqrt2} = \\dfrac{1}{\\sqrt2}', tone: 'key' },
                  { step: 1, tex: 'A \\approx 35.3^\\circ', tone: 'good' },
                ]}
              />
              <Tag show={step >= 1} tone="good">
                בלי קשר לגודל הקובייה
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'ומה אם שואלים על זווית עם פאה צדדית',
      title: 'זווית עם פאה צדדית',
      steps: ['אותו רעיון, רק צריך', 'ניקח את האלכסון A-C תג', 'הקצה AB מאונך לפאה', 'אז ההיטל של A על הפאה', 'A, B, C תג, ישר-זווית ב-B.', 'אם AB שווה 3'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              h="l"
              pts={TALL}
              faces={[
                { pts: ['B', 'C', 'C′', 'B′'], tone: 'primary', show: step >= 2 },
                { pts: ['A', 'B', 'C′'], tone: 'accent', show: step >= 5 },
              ]}
              edges={[
                ...boxEdges(),
                edge('A', 'C′', 'accent', 4.5, { show: step >= 2 }),
                edge('A', 'B', 'bad', 4.5, { show: step >= 3, label: step >= 6 ? { text: '3', dy: 22 } : undefined }),
                edge('B', 'C′', 'good', 4.5, { show: step >= 4 }),
              ]}
              rights={[
                { at: 'B', a: 'A', b: 'C', show: step >= 3 && step < 5, tone: 'bad' },
                { at: 'B', a: 'A', b: 'B′', show: step >= 3 && step < 5, tone: 'bad' },
                { at: 'B', a: 'A', b: 'C′', show: step >= 5, tone: 'text' },
              ]}
              angles={[{ at: 'C′', a: 'A', b: 'B', tone: 'good', show: step >= 5, radius: 40 }]}
              names={[{ p: 'A', place: 'w' }, { p: 'B', place: 'e' }, { p: 'C′', place: 'ne' }]}
            />
          }
        >
          <div className="vz-center">
            <Reveal show={step >= 5}>
              <Flat up={3} along={Math.hypot(4, 12)} labels={['3', '', '13']} angle={step >= 6 ? '13.3°' : undefined} />
            </Reveal>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 1, node: <span>צריך את ההיטל על הפאה</span> },
                { step: 3, node: <span>AB ⟂ BC וגם AB ⟂ BB′ ⇐ AB ⟂ הפאה</span>, tone: 'key' },
                { step: 4, node: <span>ההיטל של AC′ הוא BC′</span> },
                { step: 6, tex: "\\sin C' = \\tfrac{3}{13} \\Rightarrow C' \\approx 13.3^\\circ", tone: 'good' },
              ]}
            />
          </div>
        </Split>
      ),
    },
    {
      at: 'ועכשיו הסוג הקשה',
      title: 'זווית בין מישורים בקובייה',
      steps: ['ניקח קובייה עם צלע a', 'מה הזווית שלו עם הבסיס?', 'קודם כל, ישר החיתוך', 'בדיוק. A תג-A מאונך', 'מ-A מורידים אנך', 'בריבוע האלכסונים מאונכים', 'לפי שלושת האנכים', 'אז הזווית היא ב-M'],
      render: ({ step }) => {
        const pts = { ...CUBE, M: [1.5, 1.5, 0] as P3 };
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={pts}
                faces={[
                  { pts: ['A′', 'B', 'D'], tone: 'accent', show: step >= 1 },
                  { pts: ['A′', 'A', 'M'], tone: 'good', show: step >= 8 },
                ]}
                edges={[
                  ...boxEdges(),
                  edge('B', 'D', 'primary', 4.5, { show: step >= 3 }),
                  edge('A', 'A′', 'text', 4, { show: step >= 4 }),
                  edge('A', 'M', 'good', 4, { show: step >= 5 }),
                  edge('A', 'C', 'muted', 2, { dashed: true, show: step >= 6 }),
                  edge('A′', 'M', 'accent', 4, { show: step >= 7 }),
                ]}
                rights={[
                  { at: 'A', a: 'A′', b: 'B', show: step >= 4 && step < 8, tone: 'text' },
                  { at: 'M', a: 'A', b: 'B', show: step >= 5, tone: 'good' },
                  { at: 'M', a: 'A′', b: 'D', show: step >= 7, tone: 'accent' },
                ]}
                angles={[{ at: 'M', a: 'A', b: 'A′', tone: 'good', show: step >= 8, radius: 30 }]}
                names={[...boxNames(), { p: 'M', place: 'se', show: step >= 5 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>המישור A′BD מול הבסיס</span> },
                { step: 3, node: <span>ישר החיתוך: BD</span>, tone: 'key' },
                { step: 4, node: <span>A′A ⟂ בסיס</span> },
                { step: 6, node: <span>אלכסוני ריבוע מאונכים ⇐ M במרכז, <Tex>{'AM = \\tfrac{a\\sqrt2}{2}'}</Tex></span> },
                { step: 7, node: <span>שלושת האנכים ⇐ A′M ⟂ BD</span>, tone: 'key' },
                { step: 8, node: <span>הזווית: ∠A′MA</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'והטנגנס הוא a חלקי',
      title: 'בקובייה: 54.7°',
      steps: ['כן, והזווית בערך 54.7'],
      render: ({ step }) => {
        const pts = { ...CUBE, M: [1.5, 1.5, 0] as P3 };
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={pts}
                faces={[
                  { pts: ['A′', 'B', 'D'], tone: 'accent' },
                  { pts: ['A′', 'A', 'M'], tone: 'good' },
                ]}
                edges={[...boxEdges(), edge('B', 'D', 'primary', 3.5), edge('A', 'A′', 'primary', 4), edge('A', 'M', 'good', 4), edge('A′', 'M', 'accent', 4)]}
                rights={[{ at: 'A', a: 'A′', b: 'M', tone: 'text' }]}
                angles={[{ at: 'M', a: 'A', b: 'A′', tone: 'good', radius: 30 }]}
                names={[{ p: 'A', place: 'sw' }, { p: 'A′', place: 'w' }, { p: 'M', place: 'se' }]}
              />
            }
          >
            <div className="vz-center">
              <Flat up={3} along={(3 * Math.SQRT2) / 2} labels={['a', 'a√2/2', '']} angle={step >= 1 ? '54.7°' : undefined} />
              <Ledger
                step={step}
                lines={[
                  { step: 0, tex: '\\tan M = \\dfrac{a}{a\\sqrt2 / 2} = \\sqrt2', tone: 'key' },
                  { step: 1, tex: 'M \\approx 54.7^\\circ', tone: 'good' },
                ]}
              />
            </div>
          </Split>
        );
      },
    },
    {
      at: 'עכשיו שים לב.',
      title: 'בסיס מלבני: האנך לא במרכז',
      steps: ['אם הבסיס מלבן ולא ריבוע', 'האנך מ-A ל-BD', 'אז איך מוצאים', 'דרך השטח.', 'אז AM שווה AB כפול AD'],
      render: ({ step }) => {
        const A: P2 = [0, 0];
        const B: P2 = [3, 0];
        const Cc: P2 = [3, 4];
        const D: P2 = [0, 4];
        const O: P2 = [1.5, 2];
        const M = foot(A, B, D);
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[
                  { points: [A, B, Cc, D], tone: 'muted', fill: true },
                  { points: [A, B, D], tone: 'primary', fill: true, show: step >= 4 },
                ]}
                segments={[
                  { from: B, to: D, tone: 'text', width: 3.5 },
                  { from: A, to: Cc, tone: 'muted', width: 2, dashed: true, show: step >= 1 },
                  { from: A, to: M, tone: 'good', width: 4, show: step >= 2 },
                  { from: A, to: B, tone: 'primary', width: 3, show: step >= 4, label: { text: '3', dy: 22 } },
                  { from: A, to: D, tone: 'primary', width: 3, show: step >= 4, label: { text: '4', dx: -14 } },
                ]}
                angles={[
                  { vertex: O, from: Cc, to: D, tone: 'bad', show: step === 1, radius: 26 },
                  { vertex: M, from: B, to: A, right: true, tone: 'good', show: step >= 2 },
                ]}
                points={[
                  { at: A, tone: 'text', label: 'A', place: 'sw' },
                  { at: B, tone: 'text', label: 'B', place: 'se' },
                  { at: Cc, tone: 'text', label: 'C', place: 'ne' },
                  { at: D, tone: 'text', label: 'D', place: 'nw' },
                  { at: O, tone: 'bad', label: 'מרכז', place: 'w', show: step >= 2 && step < 4 },
                  { at: M, tone: 'good', label: 'M', place: 'ne', show: step >= 2 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>במלבן האלכסונים לא מאונכים</span>, tone: 'bad' },
                { step: 2, node: <span>האנך מ-A ל-BD לא נופל במרכז</span> },
                { step: 4, tex: '\\tfrac12\\,AB\\cdot AD = \\tfrac12\\,BD\\cdot AM', tone: 'key' },
                { step: 5, tex: 'AM = \\dfrac{AB \\cdot AD}{BD}', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'בתיבה 3 על 4 על 12: AM',
      title: 'דוגמה: 3 על 4 על 12',
      steps: ['והטנגנס של הזווית בין המישור', 'הזווית בערך 78.7', 'ואם הייתי לוקח בטעות'],
      render: ({ step }) => {
        const M = foot([0, 0], [3, 0], [0, 4]);
        const pts = { ...TALL, M: [M[0], M[1], 0] as P3 };
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={pts}
                faces={[
                  { pts: ['A′', 'B', 'D'], tone: 'accent' },
                  { pts: ['A′', 'A', 'M'], tone: 'good', show: step >= 1 },
                ]}
                edges={[...boxEdges(), edge('B', 'D', 'primary', 3.5), edge('A', 'M', 'good', 4), edge('A′', 'M', 'accent', 3.5)]}
                rights={[{ at: 'M', a: 'A', b: 'B', tone: 'good' }]}
                angles={[{ at: 'M', a: 'A', b: 'A′', tone: 'good', show: step >= 1, radius: 26 }]}
                names={[{ p: 'A', place: 'sw' }, { p: 'A′', place: 'w' }, { p: 'D', place: 'nw' }, { p: 'M', place: 'e' }]}
              />
            }
          >
            <div className="vz-center">
              <Ledger
                step={step}
                keep={step >= 3 ? 1 : 2}
                lines={[
                  { step: 0, tex: 'AM = \\tfrac{3 \\cdot 4}{5} = 2.4', tone: 'key' },
                  { step: 1, tex: '\\tan\\theta = \\dfrac{12}{2.4} = 5' },
                  { step: 2, tex: '\\theta \\approx 78.7^\\circ', tone: 'good' },
                ]}
              />
              <Mistake show={step >= 3} current wrong="AM = 2.5 \Rightarrow 78.2^\circ" right="AM = 2.4 \Rightarrow 78.7^\circ" note="קרוב, אבל עולה בנקודות" />
            </div>
          </Split>
        );
      },
    },
    {
      at: 'נפח ושטח?',
      title: 'נפח ושטח',
      steps: ['נפח תיבה: אורך', 'שטח פנים: פעמיים', 'ושטח מעטפת'],
      render: ({ step }) => {
        const lateral = step >= 3;
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={SHOE}
                faces={[
                  { pts: ['A′', 'B′', 'C′', 'D′'], tone: lateral ? 'muted' : 'primary', show: step >= 1 },
                  { pts: ['A', 'B', 'B′', 'A′'], tone: lateral ? 'accent' : step >= 2 ? 'good' : 'primary', show: step >= 1 },
                  { pts: ['B', 'C', 'C′', 'B′'], tone: lateral ? 'accent' : step >= 2 ? 'accent' : 'primary', show: step >= 1 },
                ]}
                edges={[
                  ...boxEdges('text'),
                  edge('A', 'B', 'text', 2, { label: { text: 'a', dy: 22 } }),
                  edge('B', 'C', 'text', 2, { label: { text: 'b', dx: 12, dy: 6 } }),
                  edge('C', 'C′', 'text', 2, { label: { text: 'c', dx: 12 } }),
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: 'V = abc', tone: 'key' },
                { step: 2, tex: 'S = 2(ab + bc + ac)' },
                { step: 3, node: <span>מעטפת (רק הצדדיות) = היקף הבסיס × <Tex>c</Tex></span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה זו מנסרה?',
      title: 'מנסרה',
      // "הפאות הצדדיות הן מלבנים" is a short sentence before the example: it appears by time.
      steps: ['הכללה של תיבה.', 'שני בסיסים זהים', 'הנפח שווה שטח הבסיס'],
      render: ({ step, stepTime, reduced }) => {
        const n = 5;
        const H = 3.2;
        const base = Array.from({ length: n }, (_, i): P3 => {
          const t = ((90 + (360 / n) * i) * Math.PI) / 180;
          return [2.2 + 2.2 * Math.cos(t), 2.2 + 2.2 * Math.sin(t), 0];
        });
        const pts: Record<string, P3> = {};
        base.forEach((p, i) => {
          pts[`b${i}`] = p;
          pts[`t${i}`] = [p[0], p[1], H];
        });
        const hidden = (i: number) => base[i][1] > 2.6;
        const rects = step >= 3 && (reduced || stepTime >= 4);
        const edges: SpaceEdge[] = [];
        for (let i = 0; i < n; i += 1) {
          const j = (i + 1) % n;
          edges.push({ from: `b${i}`, to: `b${j}`, tone: 'primary', width: 3, dashed: hidden(i) && hidden(j) });
          edges.push({ from: `t${i}`, to: `t${j}`, tone: 'primary', width: 3 });
          edges.push({ from: `b${i}`, to: `t${i}`, tone: step >= 2 ? 'good' : 'text', width: step >= 2 ? 3.5 : 2, dashed: hidden(i) });
        }
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={pts}
                faces={[
                  { pts: base.map((_, i) => `b${i}`), tone: 'primary', show: step >= 2 },
                  { pts: base.map((_, i) => `t${i}`), tone: 'primary', show: step >= 2 },
                  { pts: ['b1', 'b2', 't2', 't1'], tone: 'accent', show: rects },
                  { pts: ['b2', 'b3', 't3', 't2'], tone: 'accent', show: rects },
                ]}
                edges={edges}
                rights={[{ at: 'b2', a: 't2', b: 'b3', tone: 'good', show: step >= 2 }]}
              />
            }
          >
            <Ledger
              step={rects ? 4 : step}
              keep={3}
              lines={[
                { step: 1, node: <span>הכללה של תיבה</span> },
                { step: 2, node: <span>שני בסיסים זהים ומקבילים; בישרה — מקצועות ⟂ בסיס</span> },
                { step: 3, node: <span>נפח = שטח הבסיס × גובה</span>, tone: 'key' },
                { step: 4, node: <span>הפאות הצדדיות: מלבנים</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'דוגמה: מנסרה משולשת ישרה',
      title: 'דוגמה: מנסרה משולשת',
      steps: ['שטח הבסיס 6', 'היקף הבסיס 3 ועוד 4'],
      render: ({ step }) => {
        const pts: Record<string, P3> = { P: [0, 0, 0], Q: [3, 0, 0], R: [0, 4, 0], 'P′': [0, 0, 10], 'Q′': [3, 0, 10], 'R′': [0, 4, 10] };
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={pts}
                faces={[
                  { pts: ['P', 'Q', 'R'], tone: 'primary', show: step >= 1 },
                  { pts: ['P', 'Q', 'Q′', 'P′'], tone: 'accent', show: step >= 2 },
                  { pts: ['Q', 'R', 'R′', 'Q′'], tone: 'accent', show: step >= 2 },
                ]}
                edges={[
                  edge('P', 'Q', 'text', 2.5, { label: { text: '3', dy: 22 } }),
                  edge('P', 'R', 'text', 2.5, { dashed: true, label: { text: '4', dx: -16, dy: -4 } }),
                  edge('Q', 'R', 'text', 2.5, { label: { text: '5', dx: 18, dy: 10 } }),
                  edge('P′', 'Q′', 'text', 2.5),
                  edge('P′', 'R′', 'text', 2.5),
                  edge('Q′', 'R′', 'text', 2.5),
                  edge('P', 'P′', 'text', 2.5),
                  edge('Q', 'Q′', 'text', 2.5, { label: { text: '10', dx: 16 } }),
                  edge('R', 'R′', 'text', 2.5, { dashed: true }),
                ]}
                rights={[{ at: 'P', a: 'Q', b: 'R', tone: 'text' }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: 'S_b = \\tfrac12 \\cdot 3 \\cdot 4 = 6' },
                { step: 1, tex: 'V = 6 \\cdot 10 = 60', tone: 'good' },
                { step: 2, tex: 'P_b = 3 + 4 + 5 = 12' },
                { step: 2, node: <span>מעטפת: <Tex>{'12 \\cdot 10 = 120'}</Tex></span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ושאלת זווית טיפוסית במנסרה',
      title: 'אלכסון פאה צדדית',
      // "בערך 53.1 מעלות" lasts under a second before the next scene: it is shown by time in this step.
      steps: ['בפאה שהצלע שלה בבסיס'],
      render: ({ step, stepTime, reduced }) => {
        const pts: Record<string, P3> = { P: [0, 0, 0], Q: [6, 0, 0], R: [2, 4, 0], 'P′': [0, 0, 8], 'Q′': [6, 0, 8], 'R′': [2, 4, 8] };
        const answer = step >= 1 && (reduced || stepTime >= 10.5);
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={pts}
                faces={[{ pts: ['P', 'Q', 'Q′', 'P′'], tone: 'primary', show: step >= 1 }]}
                edges={[
                  edge('P', 'Q', 'text', 2.5, { label: step >= 1 ? { text: '6', dy: 22 } : undefined }),
                  edge('P', 'R', 'text', 2, { dashed: true }),
                  edge('Q', 'R', 'text', 2),
                  edge('P′', 'Q′', 'text', 2.5),
                  edge('P′', 'R′', 'text', 2),
                  edge('Q′', 'R′', 'text', 2),
                  edge('P', 'P′', 'text', 2.5),
                  edge('Q', 'Q′', 'text', 2.5, { label: step >= 1 ? { text: '8', dx: 14 } : undefined }),
                  edge('R', 'R′', 'text', 2, { dashed: true }),
                  edge('P', 'Q′', 'accent', 4.5, { label: step >= 1 ? { text: '10', dx: -14, dy: -6 } : undefined }),
                ]}
                rights={[{ at: 'Q', a: 'P', b: 'Q′', tone: 'text', show: step >= 1 }]}
                angles={[{ at: 'P', a: 'Q', b: 'Q′', tone: 'good', label: answer ? '53.1°' : undefined, radius: 34 }]}
              />
            }
          >
            <Ledger
              step={answer ? 2 : step}
              lines={[
                { step: 0, node: <span>זווית בין אלכסון פאה צדדית לבסיס</span> },
                { step: 1, tex: '\\tan\\theta = \\tfrac{8}{6}', tone: 'key' },
                { step: 2, tex: '\\theta \\approx 53.1^\\circ', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אחת: להניח שבמלבן האלכסונים',
      title: 'ארבע טעויות נפוצות',
      // The fourth mistake is a 3-second sentence before the summary: it appears by time.
      steps: ['שתיים: לבחור היטל', 'שלוש: לבלבל בין שטח'],
      render: ({ step, stepTime, reduced }) => {
        const fourth = step >= 2 && (reduced || stepTime >= 4);
        return (
          <Cards columns={2} stack>
            <Mistake show current={step === 0} wrong="AM = \tfrac12 BD" right="AM = \tfrac{AB\cdot AD}{BD}" note="במלבן האלכסונים לא מאונכים" />
            <InfoCard show={step >= 1} current={step === 1} tone="bad" title="היטל על הפאה הלא נכונה">
              <span className="vz-small">קודם: איזה קצה מאונך לאיזו פאה</span>
            </InfoCard>
            <InfoCard show={step >= 2} current={step === 2 && !fourth} tone="bad" title="שטח פנים ≠ מעטפת">
              <span className="vz-small">מעטפת — רק הפאות הצדדיות</span>
            </InfoCard>
            <InfoCard show={fourth} current={fourth} tone="bad" title="עיגול שורשים באמצע">
              <span className="vz-small">מדויק עד הסוף, מעגלים רק בתשובה</span>
            </InfoCard>
          </Cards>
        );
      },
    },
    {
      at: 'בתיבה, כל שאלה מתחילה',
      title: 'לסיכום',
      steps: ['אלכסון התיבה הוא פיתגורס', 'ובזווית בין מישורים', 'ובזה סיימנו את המרחב.'],
      render: ({ step }) => (
        <div className="vz-center">
          <StepList
            step={step}
            items={[
              <span key="0">איזה קצה ⟂ איזו פאה? הוא קובע את ההיטל</span>,
              <span key="1">אלכסון התיבה: פיתגורס פעמיים</span>,
              <span key="2">מישורים: האנך לאלכסון במרכז — רק בריבוע</span>,
            ]}
          />
          <Tag show={step >= 3}>הבא: 5א · מספרים מרוכבים</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
