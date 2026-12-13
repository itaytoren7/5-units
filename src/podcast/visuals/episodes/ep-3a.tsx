import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex, easeOut } from '../kit';
import type { EpisodeVisuals } from '../types';
import { C, Figure, Frac, Ltr, StepList, lerp2, mid, scaleAbout, shift, type P2 } from '../widgets/geometry';
import type { PlotAngle, PlotPolygon, PlotSegment } from '../plot';

/* 3א · משולשים, חפיפה ודמיון. Every figure is drawn to scale from exact coordinates. */

/* ---------- shared figures ---------- */

// Scene 1: a scalene triangle; AB is the longest side, so the angle at C is the largest.
const T1 = { A: [0, 0] as P2, B: [6, 0] as P2, C: [2, 3.5] as P2, E: [8.2, 0] as P2 };

// Isosceles triangle.
const ISO = { A: [0, 0] as P2, B: [6, 0] as P2, C: [3, 4] as P2, M: [3, 0] as P2 };

// The bisector example: AB = 6, AC = 9, BC = 10 (B at the origin, C on the x axis).
const BIS = { B: [0, 0] as P2, C: [10, 0] as P2, A: [2.75, Math.sqrt(36 - 2.75 * 2.75)] as P2, D: [4, 0] as P2 };

// The area example: AD = 4, DB = 2, so D and E sit two thirds of the way from A.
const AR = { A: [2, 5] as P2, B: [0, 0] as P2, C: [7, 0] as P2 };
const AR_D = lerp2(AR.A, AR.B, 2 / 3);
const AR_E = lerp2(AR.A, AR.C, 2 / 3);

const MINI: P2[] = [
  [0, 0],
  [5, 0],
  [1.5, 2.6],
];

function rotate(points: P2[], center: P2, degrees: number): P2[] {
  const r = (degrees * Math.PI) / 180;
  return points.map(([x, y]) => {
    const dx = x - center[0];
    const dy = y - center[1];
    return [center[0] + dx * Math.cos(r) - dy * Math.sin(r), center[1] + dx * Math.sin(r) + dy * Math.cos(r)];
  });
}

/** The four congruence theorems, each on the same small triangle. */
function CongruenceMini({ kind }: { kind: 'sas' | 'asa' | 'sss' | 'ssa' }) {
  const [A, B, Cc] = MINI;
  const side = (from: P2, to: P2): PlotSegment => ({ from, to, tone: 'accent', width: 5 });
  const segments: PlotSegment[] =
    kind === 'sas' ? [side(A, B), side(A, Cc)] : kind === 'asa' ? [side(A, B)] : kind === 'sss' ? [side(A, B), side(B, Cc), side(A, Cc)] : [side(A, Cc), side(B, Cc)];
  const angles: PlotAngle[] = [];
  if (kind === 'sas' || kind === 'asa' || kind === 'ssa') angles.push({ vertex: A, from: B, to: Cc, tone: 'primary', radius: 36 });
  if (kind === 'asa') angles.push({ vertex: B, from: Cc, to: A, tone: 'primary', radius: 36 });
  return <Figure ariaLabel="משולש עם האיברים של המשפט מסומנים" polygons={[{ points: MINI, tone: 'muted', width: 2 }]} segments={segments} angles={angles} margin={0.08} />;
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'היום: משולשים.',
      title: 'שלוש עובדות על כל משולש',
      steps: ['סכום הזוויות במשולש', 'זווית חיצונית שווה', 'ובמשולש מול צלע גדולה'],
      render: ({ step }) => {
        const { A, B, C: Cc, E } = T1;
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[{ points: [A, B, Cc], tone: 'primary', fill: true }]}
                segments={[
                  { from: B, to: E, tone: 'muted', dashed: true, show: step >= 2 },
                  { from: A, to: B, tone: 'accent', width: 5, show: step >= 3 },
                ]}
                angles={[
                  { vertex: A, from: B, to: Cc, label: 'α', tone: step === 2 ? 'accent' : 'primary', show: step >= 1, radius: 34 },
                  { vertex: B, from: Cc, to: A, label: 'β', tone: 'primary', show: step >= 1 && step !== 2, radius: 34 },
                  { vertex: Cc, from: A, to: B, label: 'γ', tone: step >= 2 ? 'accent' : 'primary', show: step >= 1, radius: 30 },
                  { vertex: B, from: E, to: Cc, label: 'α+γ', tone: 'good', show: step >= 2, radius: 42 },
                ]}
                points={[
                  { at: A, label: 'A', place: 'sw', tone: 'text' },
                  { at: B, label: 'B', place: 's', tone: 'text' },
                  { at: Cc, label: 'C', place: 'n', tone: 'text' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: '\\alpha + \\beta + \\gamma = 180^\\circ', tone: 'key' },
                { step: 2, node: <span>זווית חיצונית = סכום שתי הפנימיות הרחוקות</span> },
                { step: 3, node: <span>מול הצלע הגדולה (<Tex>AB</Tex>) — הזווית הגדולה (<Tex>\gamma</Tex>)</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומשולש שווה שוקיים?',
      title: 'משולש שווה שוקיים',
      steps: ['זוויות הבסיס שוות', 'הגובה לבסיס, התיכון', 'אם הוכחת שקטע הוא גם גובה'],
      render: ({ step, stepTime, reduced }) => {
        const { A, B, C: Cc, M } = ISO;
        const drop = step >= 2 ? (step === 2 && !reduced ? easeOut(stepTime / 1.4) : 1) : 0;
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[{ points: [A, B, Cc], tone: 'primary', fill: true }]}
                segments={[
                  { from: A, to: Cc, tone: 'primary', width: 4 },
                  { from: B, to: Cc, tone: 'primary', width: 4 },
                  { from: Cc, to: M, tone: 'good', width: 3.5, progress: drop, show: step >= 2 },
                  { from: A, to: M, tone: 'accent', width: 4, show: step >= 2 && drop > 0.9 },
                  { from: M, to: B, tone: 'accent', width: 4, show: step >= 2 && drop > 0.9 },
                ]}
                angles={[
                  { vertex: A, from: B, to: Cc, label: 'α', tone: 'accent', show: step >= 1 },
                  { vertex: B, from: Cc, to: A, label: 'α', tone: 'accent', show: step >= 1 },
                  { vertex: M, from: B, to: Cc, right: true, tone: 'good', show: step >= 2 && drop > 0.9 },
                  { vertex: Cc, from: A, to: M, tone: 'good', show: step >= 2 && drop > 0.9, radius: 40 },
                  { vertex: Cc, from: M, to: B, tone: 'good', show: step >= 2 && drop > 0.9, radius: 46 },
                ]}
                points={[
                  { at: A, label: 'A', place: 'sw', tone: 'text' },
                  { at: B, label: 'B', place: 'se', tone: 'text' },
                  { at: Cc, label: 'C', place: 'n', tone: 'text' },
                  { at: M, label: 'M', place: 's', tone: 'good', show: step >= 2 && drop > 0.9 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>זוויות הבסיס שוות</span> },
                { step: 2, node: <span>גובה = תיכון = חוצה זווית הראש</span>, tone: 'key' },
                { step: 3, node: <span>גובה וגם תיכון ⇐ המשולש שווה שוקיים</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'נתחיל מחפיפה.',
      title: 'חפיפה',
      steps: ['שני משולשים חופפים אם'],
      render: ({ step, stepTime, reduced }) => {
        const base: P2[] = [
          [0, 0],
          [4.5, 0],
          [1.4, 3],
        ];
        const t = step >= 1 ? (reduced ? 1 : easeOut((stepTime - 0.4) / 2.6)) : 0;
        const moved = shift(rotate(base, [2, 1], -38 * (1 - t)), 6.5 * (1 - t), 0.3 * (1 - t));
        return (
          <div className="vz-center">
            <Figure
              h="l"
              fit={[...base, [10.2, 3.4]]}
              polygons={[
                { points: base, tone: 'primary', fill: true },
                { points: moved, tone: 'accent', fill: true, dashed: t < 1 },
              ]}
            />
            <Reveal show={step >= 1}>
              <p className="vz-note">חופפים = אפשר להניח אחד על השני בדיוק</p>
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'יש ארבעה משפטים',
      title: 'ארבעה משפטי חפיפה',
      steps: ['צלע-זווית-צלע:', 'זווית-צלע-זווית:', 'צלע-צלע-צלע:', 'וצלע-צלע-זווית:'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={4}>
            <InfoCard show={step >= 1} current={step === 1} title="צ.ז.צ">
              <CongruenceMini kind="sas" />
              <span className="vz-small">הזווית שבין הצלעות</span>
            </InfoCard>
            <InfoCard show={step >= 2} current={step === 2} title="ז.צ.ז">
              <CongruenceMini kind="asa" />
              <span className="vz-small">צלע ושתי הזוויות שלידה</span>
            </InfoCard>
            <InfoCard show={step >= 3} current={step === 3} title="צ.צ.צ">
              <CongruenceMini kind="sss" />
              <span className="vz-small">שלוש צלעות</span>
            </InfoCard>
            <InfoCard show={step >= 4} current={step === 4} title="צ.צ.ז">
              <CongruenceMini kind="ssa" />
              <span className="vz-small">הזווית מול הצלע הגדולה</span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'ולמה צריך חפיפה?',
      title: 'למה צריך חפיפה',
      steps: ['כי במשולשים חופפים', 'זו הדרך הכי נפוצה', 'מוכיחים חפיפה, וכותבים'],
      render: ({ step }) => {
        const t1: P2[] = [
          [0, 0],
          [4, 0],
          [1.2, 2.6],
        ];
        const t2 = shift(t1, 6, 0);
        const pair = (tri: P2[]): PlotSegment[] => [
          { from: tri[0], to: tri[1], tone: 'accent', width: 4, show: step >= 1 },
          { from: tri[1], to: tri[2], tone: 'primary', width: 4, show: step >= 1 },
          { from: tri[0], to: tri[2], tone: 'good', width: step >= 3 ? 6 : 4, show: step >= 1 },
        ];
        return (
          <Split
            ratio="text"
            visual={
              <Figure
                polygons={[
                  { points: t1, tone: 'muted', width: 2 },
                  { points: t2, tone: 'muted', width: 2 },
                ]}
                segments={[...pair(t1), ...pair(t2)]}
                points={[
                  { at: t1[0], label: 'A', place: 'sw', tone: 'text' },
                  { at: t1[1], label: 'B', place: 'se', tone: 'text' },
                  { at: t1[2], label: 'C', place: 'n', tone: 'text' },
                  { at: t2[0], label: 'D', place: 'sw', tone: 'text' },
                  { at: t2[1], label: 'E', place: 'se', tone: 'text' },
                  { at: t2[2], label: 'F', place: 'n', tone: 'text' },
                ]}
              />
            }
          >
            <div className="vz-center">
              <Reveal show={step >= 1}>
                <p className="vz-note">בחופפים — כל האיברים המתאימים שווים</p>
              </Reveal>
              <Tag show={step >= 2}>הדרך הנפוצה להוכיח ששני קטעים שווים</Tag>
              <Reveal show={step >= 3}>
                <div className="gx-proof">
                  <span className="gx-proof-head">טענה</span>
                  <span className="gx-proof-head">נימוק</span>
                  <span className="gx-nowrap">
                    <Tex>{'\\triangle ABC \\cong \\triangle DEF'}</Tex>
                  </span>
                  <span>צ.ז.צ</span>
                  <span>
                    <Tex>AC = DF</Tex>
                  </span>
                  <span>צלעות מתאימות בחופפים</span>
                </div>
              </Reveal>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'מה זה קטע אמצעים?',
      title: 'קטע אמצעים',
      steps: ['קטע שמחבר את אמצעי', 'הוא מקביל לצלע השלישית', 'ובטרפז, קטע האמצעים'],
      render: ({ step, stepTime, reduced }) => {
        if (step >= 3) {
          const P: P2[] = [
            [0, 0],
            [10, 0],
            [6.5, 3],
            [2.5, 3],
          ];
          const L = mid(P[0], P[3]);
          const R = mid(P[1], P[2]);
          return (
            <Split
              visual={
                <Figure
                  h="l"
                  polygons={[{ points: P, tone: 'primary', fill: true }]}
                  segments={[
                    { from: P[0], to: P[1], tone: 'primary', width: 4, label: { text: '10', dy: 26 } },
                    { from: P[3], to: P[2], tone: 'primary', width: 4, label: { text: '4', dy: -12 } },
                    { from: L, to: R, tone: 'good', width: 4, progress: reduced ? 1 : easeOut(stepTime / 1.2), label: { text: '7', dy: -12 } },
                  ]}
                />
              }
            >
              <Ledger step={0} lines={[{ step: 0, tex: '\\dfrac{4 + 10}{2} = 7', tone: 'good' }]} size="lg" />
              <p className="vz-note">בטרפז: מקביל לבסיסים, שווה לממוצע שלהם</p>
            </Split>
          );
        }
        const A: P2 = [2, 4];
        const B: P2 = [0, 0];
        const Cc: P2 = [8, 0];
        const D = mid(A, B);
        const E = mid(A, Cc);
        const draw = step >= 1 ? (step === 1 && !reduced ? easeOut(stepTime / 1.2) : 1) : 0;
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[{ points: [A, B, Cc], tone: 'primary', fill: true }]}
                segments={[
                  { from: A, to: D, tone: 'accent', width: 4 },
                  { from: D, to: B, tone: 'accent', width: 4 },
                  { from: A, to: E, tone: 'primary', width: 4 },
                  { from: E, to: Cc, tone: 'primary', width: 4 },
                  { from: D, to: E, tone: 'good', width: 4, progress: draw, label: step >= 2 ? { text: '4', dy: -12 } : undefined },
                  { from: B, to: Cc, tone: 'text', width: 2.5, label: step >= 2 ? { text: '8', dy: 26 } : undefined },
                ]}
                points={[
                  { at: A, label: 'A', place: 'n', tone: 'text' },
                  { at: B, label: 'B', place: 'sw', tone: 'text' },
                  { at: Cc, label: 'C', place: 'se', tone: 'text' },
                  { at: D, label: 'D', place: 'w', tone: 'accent' },
                  { at: E, label: 'E', place: 'e', tone: 'primary' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>D, E — אמצעי הצלעות</span> },
                { step: 2, tex: 'DE \\parallel BC,\\quad DE = \\tfrac12\\,BC', tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'משפט תאלס הוא ההכללה',
      title: 'משפט תאלס',
      steps: ['אם במשולש ABC הקטע DE', 'וגם הכיוון ההפוך'],
      render: ({ step, time, reduced }) => {
        const A: P2 = [2.5, 4.5];
        const B: P2 = [0, 0];
        const Cc: P2 = [8, 0];
        const t = reduced ? 0.6 : 0.52 + 0.2 * Math.sin(time * 1.1);
        const D = lerp2(A, B, t);
        const E = lerp2(A, Cc, t);
        const ratio = (t / (1 - t)).toFixed(2);
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[{ points: [A, B, Cc], tone: 'muted', width: 2 }]}
                segments={[
                  { from: A, to: D, tone: 'accent', width: 4.5 },
                  { from: D, to: B, tone: 'primary', width: 4.5 },
                  { from: A, to: E, tone: 'accent', width: 4.5 },
                  { from: E, to: Cc, tone: 'primary', width: 4.5 },
                  { from: D, to: E, tone: 'good', width: 3.5 },
                  { from: B, to: Cc, tone: 'good', width: 3.5 },
                ]}
                points={[
                  { at: A, label: 'A', place: 'n', tone: 'text' },
                  { at: B, label: 'B', place: 'sw', tone: 'text' },
                  { at: Cc, label: 'C', place: 'se', tone: 'text' },
                  { at: D, label: 'D', place: 'w', tone: 'text' },
                  { at: E, label: 'E', place: 'e', tone: 'text' },
                ]}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note gx-t-good">
                <Tex>{'DE \\parallel BC'}</Tex>
              </p>
              <Ltr big>
                <Frac num={<C tone="accent">AD</C>} den={<C tone="primary">DB</C>} />
                <span className="gx-up">=</span>
                <Frac num={<C tone="accent">AE</C>} den={<C tone="primary">EC</C>} />
              </Ltr>
              <p className="vz-note" dir="ltr">
                {ratio} = {ratio}
              </p>
              <Tag show={step >= 2} tone="good">
                וגם להפך: יחסים שווים ⇐ <Tex>{'DE \\parallel BC'}</Tex>
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'חוצה זווית במשולש מחלק',
      title: 'חוצה זווית',
      steps: ['דוגמה: במשולש ABC, AB שווה 6', 'AD חוצה את זווית A', 'אז BD חלקי DC', 'מחלקים 10 ביחס 2 ל-3', 'מדויק. ושים לב'],
      render: ({ step, stepTime, reduced }) => {
        const { A, B, C: Cc, D } = BIS;
        const draw = step >= 2 ? (step === 2 && !reduced ? easeOut(stepTime / 1.2) : 1) : 0;
        const split = step >= 4;
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[{ points: [A, B, Cc], tone: 'primary', fill: true }]}
                segments={[
                  { from: A, to: B, tone: step >= 5 ? 'accent' : 'text', width: step >= 5 ? 5 : 2.5, label: step >= 1 ? { text: '6', dx: -16, dy: 0 } : undefined },
                  { from: A, to: Cc, tone: 'text', width: 2.5, label: step >= 1 ? { text: '9', dx: 14, dy: -6 } : undefined },
                  { from: B, to: D, tone: step >= 5 ? 'accent' : split ? 'good' : 'text', width: split ? 5 : 2.5, label: split ? { text: '4', dy: 28 } : undefined },
                  { from: D, to: Cc, tone: split ? 'good' : 'text', width: split ? 5 : 2.5, label: split ? { text: '6', dy: 28 } : step >= 1 ? { text: '10', t: 0.2, dy: 28 } : undefined },
                  { from: A, to: D, tone: 'accent', width: 3.5, progress: draw, show: step >= 2 },
                ]}
                angles={[
                  { vertex: A, from: B, to: D, tone: 'accent', show: draw > 0.9, radius: 34 },
                  { vertex: A, from: D, to: Cc, tone: 'accent', show: draw > 0.9, radius: 40 },
                ]}
                points={[
                  { at: A, label: 'A', place: 'n', tone: 'text' },
                  { at: B, label: 'B', place: 'sw', tone: 'text' },
                  { at: Cc, label: 'C', place: 'se', tone: 'text' },
                  { at: D, label: 'D', place: 'n', tone: 'accent', show: step >= 2 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: '\\dfrac{BD}{DC} = \\dfrac{AB}{AC}', tone: 'key' },
                { step: 3, tex: '\\dfrac{BD}{DC} = \\dfrac{6}{9} = \\dfrac{2}{3}' },
                { step: 4, tex: 'BD = 4,\\quad DC = 6', tone: 'good' },
                { step: 5, node: <span>הצלע הקצרה צמודה לקטע הקצר</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ועכשיו דמיון, שזה',
      title: 'דמיון',
      steps: ['משולשים דומים הם', 'הזוויות שוות, והצלעות', 'שלושה משפטים: זווית-זווית', 'צלע-זווית-צלע: שתי צלעות', 'וצלע-צלע-צלע: שלוש', 'ומה הכי נפוץ?'],
      render: ({ step, stepTime, reduced }) => {
        const small: P2[] = [
          [0, 0],
          [3, 0],
          [1, 2],
        ];
        const k = step >= 1 ? (step === 1 && !reduced ? 1 + 0.7 * easeOut(stepTime / 1.8) : 1.7) : 1;
        const big = shift(scaleAbout(small, [0, 0], k), 4.2, 0);
        const marks = (tri: P2[]): PlotAngle[] => [
          { vertex: tri[0], from: tri[1], to: tri[2], tone: 'accent', show: step >= 2, radius: 26 },
          { vertex: tri[1], from: tri[2], to: tri[0], tone: 'primary', show: step >= 2, radius: 26 },
        ];
        return (
          <div className="vz-center">
            <Figure
              h="s"
              fit={[
                [0, 0],
                [9.3, 3.5],
              ]}
              polygons={[
                { points: small, tone: 'primary', fill: true },
                { points: big, tone: 'accent', fill: true },
              ]}
              angles={[...marks(small), ...marks(big)]}
            />
            <Cards columns={3}>
              <InfoCard show={step >= 3} current={step === 3 || step === 6} title="ז.ז" tone={step >= 6 ? 'key' : 'plain'}>
                <span className="vz-small">שתי זוויות שוות</span>
                {step >= 6 && <Tag tone="good">הכי נפוץ</Tag>}
              </InfoCard>
              <InfoCard show={step >= 4} current={step === 4} title="צ.ז.צ">
                <span className="vz-small">שתי צלעות באותו יחס והזווית שביניהן</span>
              </InfoCard>
              <InfoCard show={step >= 5} current={step === 5} title="צ.צ.צ">
                <span className="vz-small">שלוש צלעות באותו יחס</span>
              </InfoCard>
            </Cards>
          </div>
        );
      },
    },
    {
      at: 'ומאיפה מגיעות זוויות שוות?',
      title: 'מאיפה מגיעות זוויות שוות',
      steps: ['זוויות קודקודיות, זווית משותפת'],
      render: ({ step, stepTime, reduced }) => {
        // One long sentence names all four sources; the cards follow its words.
        const shown = (at: number) => step >= 1 && (reduced || stepTime >= at);
        return (
          <Cards columns={4}>
            <InfoCard show={shown(0)} title="קודקודיות">
              <Figure
                margin={0.12}
                segments={[
                  { from: [-2, -1], to: [2, 1], tone: 'text', width: 3 },
                  { from: [-2, 1], to: [2, -1], tone: 'text', width: 3 },
                ]}
                angles={[
                  { vertex: [0, 0], from: [2, -1], to: [2, 1], tone: 'accent', radius: 40 },
                  { vertex: [0, 0], from: [-2, 1], to: [-2, -1], tone: 'accent', radius: 40 },
                ]}
              />
            </InfoCard>
            <InfoCard show={shown(1.5)} title="זווית משותפת">
              <Figure
                margin={0.12}
                polygons={[{ points: [[0, 0], [5, 0], [2, 3]], tone: 'muted', width: 2 }]}
                segments={[{ from: [3, 0], to: [1.2, 1.8], tone: 'text', width: 3 }]}
                angles={[{ vertex: [0, 0], from: [5, 0], to: [2, 3], tone: 'good', radius: 40 }]}
              />
            </InfoCard>
            <InfoCard show={shown(4)} title="בין מקבילים">
              <Figure
                margin={0.12}
                segments={[
                  { from: [0, 0], to: [5, 0], tone: 'muted', width: 3 },
                  { from: [0, 2], to: [5, 2], tone: 'muted', width: 3 },
                  { from: [0.8, -0.6], to: [4.2, 2.6], tone: 'text', width: 3 },
                ]}
                angles={[
                  { vertex: [1.4375, 0], from: [5, 0], to: [4.2, 2.6], tone: 'primary', radius: 36 },
                  { vertex: [3.5625, 2], from: [0, 2], to: [0.8, -0.6], tone: 'primary', radius: 36 },
                ]}
              />
            </InfoCard>
            <InfoCard show={shown(7.8)} title="היקפיות במעגל">
              <Figure
                margin={0.1}
                circles={[{ center: [0, 0], r: 2, tone: 'muted' }]}
                segments={[
                  { from: [2 * Math.cos(1.75), 2 * Math.sin(1.75)], to: [2 * Math.cos(4.0), 2 * Math.sin(4.0)], tone: 'text', width: 2.5 },
                  { from: [2 * Math.cos(1.75), 2 * Math.sin(1.75)], to: [2 * Math.cos(5.4), 2 * Math.sin(5.4)], tone: 'text', width: 2.5 },
                  { from: [2 * Math.cos(0.9), 2 * Math.sin(0.9)], to: [2 * Math.cos(4.0), 2 * Math.sin(4.0)], tone: 'text', width: 2.5 },
                  { from: [2 * Math.cos(0.9), 2 * Math.sin(0.9)], to: [2 * Math.cos(5.4), 2 * Math.sin(5.4)], tone: 'text', width: 2.5 },
                ]}
                angles={[
                  { vertex: [2 * Math.cos(1.75), 2 * Math.sin(1.75)], from: [2 * Math.cos(4.0), 2 * Math.sin(4.0)], to: [2 * Math.cos(5.4), 2 * Math.sin(5.4)], tone: 'good', radius: 32 },
                  { vertex: [2 * Math.cos(0.9), 2 * Math.sin(0.9)], from: [2 * Math.cos(4.0), 2 * Math.sin(4.0)], to: [2 * Math.cos(5.4), 2 * Math.sin(5.4)], tone: 'good', radius: 32 },
                ]}
              />
            </InfoCard>
          </Cards>
        );
      },
    },
    {
      at: 'וטיפ קריטי: כשכותבים',
      title: 'סדר האותיות קובע',
      steps: ['A מתאים ל-D', 'ככה אפשר לקרוא את היחסים'],
      render: ({ step }) => {
        const abc: P2[] = [
          [0, 0],
          [3, 0],
          [0.8, 2],
        ];
        const def = shift(scaleAbout(abc, [0, 0], 1.5), 5.4, 0);
        const tones = ['accent', 'primary', 'good'] as const;
        return (
          <div className="vz-center">
            <Figure
              h="m"
              polygons={[
                { points: abc, tone: 'muted', fill: true },
                { points: def, tone: 'muted', fill: true },
              ]}
              points={[
                ...abc.map((p, i) => ({ at: p, label: 'ABC'[i], place: (i === 2 ? 'n' : i === 0 ? 'sw' : 'se') as 'n' | 'sw' | 'se', tone: tones[i] })),
                ...def.map((p, i) => ({ at: p, label: 'DEF'[i], place: (i === 2 ? 'n' : i === 0 ? 'sw' : 'se') as 'n' | 'sw' | 'se', tone: tones[i] })),
              ]}
            />
            <Ltr big>
              <span>
                <span className="gx-up">△</span>
                <C tone="accent">A</C>
                <C tone="primary">B</C>
                <C tone="good">C</C>
              </span>
              <span className="gx-up">∼</span>
              <span>
                <span className="gx-up">△</span>
                <C tone="accent">D</C>
                <C tone="primary">E</C>
                <C tone="good">F</C>
              </span>
            </Ltr>
            <Reveal show={step >= 2}>
              <Ltr>
                <Frac
                  num={
                    <>
                      <C tone="accent">A</C>
                      <C tone="primary">B</C>
                    </>
                  }
                  den={
                    <>
                      <C tone="accent">D</C>
                      <C tone="primary">E</C>
                    </>
                  }
                />
                <span className="gx-up">=</span>
                <Frac
                  num={
                    <>
                      <C tone="primary">B</C>
                      <C tone="good">C</C>
                    </>
                  }
                  den={
                    <>
                      <C tone="primary">E</C>
                      <C tone="good">F</C>
                    </>
                  }
                />
                <span className="gx-up">=</span>
                <Frac
                  num={
                    <>
                      <C tone="accent">A</C>
                      <C tone="good">C</C>
                    </>
                  }
                  den={
                    <>
                      <C tone="accent">D</C>
                      <C tone="good">F</C>
                    </>
                  }
                />
              </Ltr>
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'מה זה יחס דמיון?',
      title: 'יחס הדמיון ויחס השטחים',
      steps: ['היחס הקבוע בין', 'הדבר היפה הוא שאותו יחס', 'אבל יחס השטחים', 'כי שטח הוא אורך כפול אורך', 'אם מגדילים פי 2'],
      render: ({ step, stepTime, reduced }) => {
        const small: P2[] = [
          [0, 0],
          [2, 0],
          [0.7, 1.5],
        ];
        const big = shift(scaleAbout(small, [0, 0], 2), 3, 0);
        const P = mid(big[0], big[1]);
        const Q = mid(big[1], big[2]);
        const R = mid(big[0], big[2]);
        const grid = step >= 4 ? (step === 4 && !reduced ? easeOut(stepTime / 1.4) : 1) : 0;
        const copies: PlotPolygon[] = [
          { points: [big[0], P, R], tone: 'primary', fill: true, show: grid > 0.5 },
          { points: [P, big[1], Q], tone: 'primary', fill: true, show: grid > 0.5 },
          { points: [R, Q, big[2]], tone: 'primary', fill: true, show: grid > 0.5 },
          { points: [P, Q, R], tone: 'accent', fill: true, show: grid > 0.5 },
        ];
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[{ points: small, tone: 'primary', fill: true }, { points: big, tone: 'text', width: 2.5 }, ...copies]}
                segments={[
                  { from: P, to: Q, tone: 'text', width: 2, progress: grid, show: step >= 4 },
                  { from: Q, to: R, tone: 'text', width: 2, progress: grid, show: step >= 4 },
                  { from: R, to: P, tone: 'text', width: 2, progress: grid, show: step >= 4 },
                ]}
                labels={[
                  { at: [1, -0.45], text: '1', tone: 'muted' },
                  { at: [5, -0.45], text: '2', tone: 'muted' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 0, node: <span><Tex>k</Tex> — היחס בין צלעות מתאימות</span>, tone: 'key' },
                { step: 1, node: <span>היקפים, גבהים, תיכונים: גם <Tex>k</Tex></span> },
                { step: 2, tex: '\\dfrac{S_1}{S_2} = k^2', tone: 'key' },
                { step: 5, node: <span>בסיס ×2, גובה ×2 ⇐ שטח ×4</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'במשולש ABC, הנקודה D על AB',
      title: 'דוגמה: הדמיון',
      steps: ['AD שווה 4, DB שווה 2', 'מצא את שטח הטרפז', 'קודם דמיון. זווית A משותפת', 'אז המשולשים דומים', 'AD חלקי AB. AB זה 4', 'אז 4 חלקי 6', 'ושים לב למלכודת'],
      render: ({ step }) => {
        const { A, B, C: Cc } = AR;
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[
                  { points: [A, AR_D, AR_E], tone: 'primary', fill: true },
                  { points: [AR_D, AR_E, Cc, B], tone: 'accent', fill: true, show: step >= 2 },
                ]}
                segments={[
                  { from: A, to: AR_D, tone: 'primary', width: 4, label: step >= 1 ? { text: '4', dx: -16, dy: 0 } : undefined },
                  { from: AR_D, to: B, tone: step >= 7 ? 'bad' : 'text', width: step >= 7 ? 5 : 2.5, label: step >= 1 ? { text: '2', dx: -16, dy: 0 } : undefined },
                  { from: A, to: Cc, tone: 'text', width: 2.5 },
                  { from: B, to: Cc, tone: 'text', width: 2.5 },
                  { from: AR_D, to: AR_E, tone: 'good', width: 3.5 },
                ]}
                angles={[
                  { vertex: A, from: AR_D, to: AR_E, tone: 'good', show: step >= 3, radius: 30 },
                  { vertex: AR_D, from: AR_E, to: A, tone: 'accent', show: step >= 3, radius: 26 },
                  { vertex: B, from: Cc, to: A, tone: 'accent', show: step >= 3, radius: 26 },
                ]}
                points={[
                  { at: A, label: 'A', place: 'n', tone: 'text' },
                  { at: B, label: 'B', place: 'sw', tone: 'text' },
                  { at: Cc, label: 'C', place: 'se', tone: 'text' },
                  { at: AR_D, label: 'D', place: 'w', tone: 'text' },
                  { at: AR_E, label: 'E', place: 'e', tone: 'text' },
                ]}
                labels={[{ at: [3.4, 0.6], text: '?', tone: 'accent', show: step >= 2, size: 30 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span><Tex>{'S_{ABC} = 45'}</Tex>, מחפשים את הטרפז</span> },
                { step: 4, node: <span><Tex>{'\\triangle ADE \\sim \\triangle ABC'}</Tex> (ז.ז)</span>, tone: 'key' },
                { step: 6, tex: 'k = \\dfrac{AD}{AB} = \\dfrac{4}{6} = \\dfrac{2}{3}', tone: 'good' },
                { step: 7, node: <span>✗ לא <Tex>{'\\tfrac42'}</Tex>: <Tex>DB</Tex> לא צלע באף משולש</span>, tone: 'bad' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'עכשיו יחס השטחים',
      title: 'דוגמה: השטחים',
      steps: ['שטח ADE הוא ארבע', 'והטרפז הוא מה שנשאר'],
      render: ({ step }) => {
        const { A, B, C: Cc } = AR;
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[
                  { points: [A, AR_D, AR_E], tone: 'primary', fill: true },
                  { points: [AR_D, AR_E, Cc, B], tone: 'accent', fill: true },
                ]}
                segments={[
                  { from: A, to: B, tone: 'text', width: 2.5 },
                  { from: A, to: Cc, tone: 'text', width: 2.5 },
                  { from: B, to: Cc, tone: 'text', width: 2.5 },
                  { from: AR_D, to: AR_E, tone: 'good', width: 3.5 },
                ]}
                labels={[
                  { at: [2.67, 2.6], text: '20', tone: 'primary', show: step >= 1, size: 30 },
                  { at: [3.4, 0.6], text: step >= 2 ? '25' : '?', tone: 'accent', size: 30 },
                ]}
                points={[
                  { at: A, label: 'A', place: 'n', tone: 'text' },
                  { at: B, label: 'B', place: 'sw', tone: 'text' },
                  { at: Cc, label: 'C', place: 'se', tone: 'text' },
                  { at: AR_D, label: 'D', place: 'w', tone: 'text' },
                  { at: AR_E, label: 'E', place: 'e', tone: 'text' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: '\\dfrac{S_{ADE}}{S_{ABC}} = k^2 = \\dfrac{4}{9}', tone: 'key' },
                { step: 1, tex: 'S_{ADE} = \\tfrac49 \\cdot 45 = 20' },
                { step: 2, tex: 'S_{DECB} = 45 - 20 = 25', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה עם שאלות של',
      title: 'מכפלה ⇐ פרופורציה ⇐ דמיון',
      steps: ['זה סימן כמעט ודאי', 'המתכון: הופכים', 'AB חלקי EF שווה GH', 'עכשיו מחפשים משולש אחד', 'מוכיחים שהם דומים', 'ואם לא מוצאים', 'מסדרים את הפרופורציה אחרת', 'ולפעמים צריך שני זוגות'],
      render: ({ step }) => {
        const alt = step >= 7;
        return (
          <div className="vz-center">
            <Ltr big>
              <C tone="accent">AB</C>
              <span className="gx-up">·</span>
              <C tone="primary">CD</C>
              <span className="gx-up">=</span>
              <C tone={alt ? 'accent' : 'primary'}>EF</C>
              <span className="gx-up">·</span>
              <C tone={alt ? 'primary' : 'accent'}>GH</C>
            </Ltr>
            <Tag show={step >= 1 && step < 3}>סימן כמעט ודאי לדמיון</Tag>
            <Reveal show={step >= 3}>
              {alt ? (
                <Ltr>
                  <Frac num={<C tone="accent">AB</C>} den={<C tone="primary">GH</C>} />
                  <span className="gx-up">=</span>
                  <Frac num={<C tone="accent">EF</C>} den={<C tone="primary">CD</C>} />
                </Ltr>
              ) : (
                <Ltr>
                  <Frac num={<C tone="accent">AB</C>} den={<C tone="primary">EF</C>} />
                  <span className="gx-up">=</span>
                  <Frac num={<C tone="accent">GH</C>} den={<C tone="primary">CD</C>} />
                </Ltr>
              )}
            </Reveal>
            <Reveal show={step >= 4}>
              <p className="vz-note">
                משולש אחד: <C tone="accent">{alt ? 'AB, EF' : 'AB, GH'}</C> · משולש שני: <C tone="primary">{alt ? 'GH, CD' : 'EF, CD'}</C>
              </p>
            </Reveal>
            <Tag show={step >= 5 && step < 6} tone="good">
              מוכיחים דמיון וכותבים את הפרופורציה
            </Tag>
            <Tag show={step >= 8} tone="warn">
              לפעמים: שני זוגות דומים עם יחס משותף באמצע
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'כמה כללי זהב.',
      title: 'כללי זהב',
      steps: ['אחד: מסמנים', 'שתיים: כותבים בטבלה', 'שלוש: אסור להסיק', 'ארבע: בסעיף שלא'],
      render: ({ step }) => (
        <StepList
          step={step}
          from={1}
          items={[
            <span key="1">מסמנים בשרטוט את כל הנתונים לפני שמתחילים</span>,
            <span key="2">טבלה של טענה ונימוק: נתון, הגדרה או שם מדויק של משפט</span>,
            <span key="3">אסור להסיק מהשרטוט: "נראה מקביל" זה לא נימוק</span>,
            <span key="4">לא הוכחת סעיף? מותר להשתמש בו בסעיף הבא</span>,
          ]}
        />
      ),
    },
    {
      at: 'אחת: לכתוב את המשולשים הדומים',
      title: 'ארבע טעויות נפוצות',
      steps: ['שתיים: להשתמש ביחס', 'שלוש: לקחת יחס', 'ארבע: לבלבל בין'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="\triangle ABC \sim \triangle DFE" right="\triangle ABC \sim \triangle DEF" note="סדר הקודקודים קובע את הפרופורציה" />
          <Mistake show={step >= 1} current={step === 1} wrong="\tfrac{S_1}{S_2} = k" right="\tfrac{S_1}{S_2} = k^2" />
          <Mistake show={step >= 2} current={step === 2} wrong="k = \tfrac{AD}{DB}" right="k = \tfrac{AD}{AB}" />
          <InfoCard show={step >= 3} current={step === 3} tone="bad" title="צ.צ.ז ≠ צ.ז.צ">
            <span className="vz-small">צ.צ.ז: הזווית מול הצלע הגדולה · צ.ז.צ: הזווית שבין הצלעות</span>
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'חפיפה כדי להראות שוויון.',
      title: 'לסיכום',
      steps: ['דמיון כדי להראות', 'יחס שטחים הוא', 'וחוצה זווית מחלק', 'ובתת-פרק הבא: המעגל.'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="חפיפה" current={step === 0}>
              <span>להראות שוויון</span>
            </InfoCard>
            <InfoCard show={step >= 1} title="דמיון" current={step === 1}>
              <span>פרופורציה או מכפלה</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="שטחים" current={step === 2}>
              <Tex>{'\\tfrac{S_1}{S_2} = k^2'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} title="חוצה זווית" current={step === 3}>
              <Tex>{'\\tfrac{BD}{DC} = \\tfrac{AB}{AC}'}</Tex>
            </InfoCard>
          </Cards>
          <Tag show={step >= 4}>הבא: 3ב · המעגל</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
