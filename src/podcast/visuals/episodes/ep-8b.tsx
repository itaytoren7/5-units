import { Cards, InfoCard, Ledger, Mistake, Split, Tag, Tex, ramp } from '../kit';
import { Plot } from '../plot';
import type { EpisodeVisuals } from '../types';
import { Fig, StatusList, along, cycle, ellipseAt, foot, lerp, segIn, short, type Plane, type XY } from '../widgets/analytic';

/* 8ב · אליפסה. Each scene starts on the caption sentence in `at`. */

const TAU = 2 * Math.PI;

/** x²/25 + y²/9 = 1, foci (±4, 0). */
const E: Plane = { x: [-6.5, 6.5], y: [-4.2, 4.2], equal: true, width: 600, height: 388, size: 28 };
const e25 = ellipseAt(5, 3);
const F1: XY = [-4, 0];
const F2: XY = [4, 0];

/** x²/16 + y²/9 = 1, foci (±√7, 0). */
const E16: Plane = { x: [-5.5, 5.5], y: [-4.6, 4.6], equal: true, width: 600, height: 502, size: 28 };
const e16 = ellipseAt(4, 3);
const R7 = Math.sqrt(7);

/** x²/25 + y²/16 = 1 through P(3, 3.2), foci (±3, 0). */
const E3: Plane = { x: [-6.5, 6.5], y: [-5, 5], equal: true, width: 600, height: 462, size: 28 };
const e3 = ellipseAt(5, 4);
const G1: XY = [-3, 0];
const G2: XY = [3, 0];
const P3: XY = [3, 3.2];

/** The full question: x²/25 + y²/9 = 1, the tangent y = 0.8x + 5 at M(−4, 1.8), the circle x² + y² = 9. */
const Q: Plane = { x: [-6.5, 6.5], y: [-4.2, 5.2], equal: true, width: 600, height: 434, size: 28 };
const M: XY = [-4, 1.8];
const tangentQ = (k = 5) => along([-4, 0.8 * -4 + k], [1, 0.8], 12);
const circle3 = ellipseAt(3, 3);
/** Close-up of the triangle M F1 F2. */
const Z: Plane = { x: [-5.6, 5.6], y: [-1.6, 3.4], equal: true, width: 600, height: 268, size: 26 };

/** The line y = x + k as a long segment (the plot clips it). */
const slope1 = (k: number) => along([-k / 2, k / 2], [1, 1], 12);

/** Where y = x + k meets x²/16 + y²/9 = 1: 25x² + 32kx + 16k² − 144 = 0. */
function meet16(k: number): XY[] {
  const disc = 576 * (25 - k * k);
  if (disc < -1e-9) return [];
  const root = Math.sqrt(Math.max(0, disc));
  const xs = disc < 1e-6 ? [(-32 * k) / 50] : [(-32 * k - root) / 50, (-32 * k + root) / 50];
  return xs.map((x) => [x, x + k]);
}

const foci = (show = true) => [
  { at: F1, label: 'F₁', place: 'n' as const, tone: 'accent' as const, show },
  { at: F2, label: 'F₂', place: 'n' as const, tone: 'accent' as const, show },
];

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'אליפסה. זה מעגל מעוך?',
      title: 'מה זו אליפסה',
      steps: ['תמונה נכונה, אבל', 'האליפסה היא כל הנקודות', 'תחשבו על חוט'],
      render: ({ step, stepTime, time, reduced }) => {
        // A circle squashes into the ellipse, then a point runs around it with its two distances to the foci.
        const squash = step === 0 ? ramp(stepTime, 1.6, 0.4, reduced) : 1;
        const b = lerp(5, 3, squash);
        const t = reduced ? 1.1 : 0.55 * time + 1.1;
        const P: XY = [5 * Math.cos(t), 3 * Math.sin(t)];
        const d1 = Math.round((5 + 0.8 * P[0]) * 10) / 10; // PF₁ = a + (c/a)·x
        const d2 = Math.round((10 - d1) * 10) / 10;
        const live = step >= 2;
        return (
          <Split
            ratio="visual"
            visual={
              <Plot
                {...E}
                ariaLabel="נקודה נעה על האליפסה, וסכום המרחקים שלה משני המוקדים נשאר 10"
                curves={[{ param: ellipseAt(5, b), t: [0, TAU], tone: 'primary' }]}
                segments={[
                  { from: P, to: F1, tone: step >= 3 ? 'text' : 'accent', width: 3, show: live, label: { text: short(d1, 1), dy: -10 } },
                  { from: P, to: F2, tone: step >= 3 ? 'text' : 'good', width: 3, show: live, label: { text: short(d2, 1), dy: -10 } },
                ]}
                points={[
                  { at: F1, tone: 'accent', r: step >= 3 ? 7 : 5, show: live },
                  { at: F2, tone: 'good', r: step >= 3 ? 7 : 5, show: live },
                  { at: P, label: 'P', place: 'n', tone: 'primary', r: 6, show: live },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>מעגל מעוך? תמונה נכונה</span> },
                { step: 2, tex: 'PF_1 + PF_2 = \\text{const}', tone: 'key' },
                { step: 2, tex: `${d1} + ${d2} = 10`, tone: 'good' },
                { step: 3, node: <span>חוט קשור לשתי סיכות, ועיפרון מותח אותו</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואיפה זה בבחינה?',
      title: 'איפה זה בבגרות',
      steps: ['בשאלה 1 של שאלון 572', 'לאילו ערכי k הישר משיק'],
      render: ({ step, stepTime, reduced }) => {
        const k = Math.sqrt(34); // y = x + k is tangent to x²/25 + y²/9 = 1 when k² = 25 + 9
        const touch: XY = [-25 / k, 9 / k];
        return (
          <Split
            ratio="visual"
            visual={
              <Plot
                {...E}
                ariaLabel="ישר שמשיק לאליפסה"
                curves={[{ param: e25, t: [0, TAU], tone: 'primary' }]}
                segments={[{ ...segIn(E, slope1(k)), tone: 'good', width: 3, show: step >= 2, progress: step === 2 ? ramp(stepTime, 1.2, 0, reduced) : 1 }]}
                points={[{ at: touch, tone: 'good', show: step >= 2 }]}
                labels={[{ at: [-4.3, 3.3], text: 'k = ?', tone: 'good', show: step >= 2 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>שאלון 572, שאלה 1: לרוב עם ישר או מעגל</span>, tone: 'key' },
                { step: 2, node: <span>לאילו ערכי <Tex>k</Tex> הישר משיק לאליפסה?</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אז איך מההגדרה מגיעים למשוואה?',
      title: 'מההגדרה למשוואה',
      steps: ['מסמנים את סכום המרחקים ב-2a', 'אחרי אלגברה שלא נעשה בעל פה'],
      render: ({ step }) => (
        <Split
          ratio="visual"
          visual={
            <Plot
              {...E}
              ariaLabel="אליפסה עם מוקדים במינוס c ו-c, קודקוד ב-a ו-b"
              curves={[{ param: e25, t: [0, TAU], tone: 'primary' }]}
              segments={[
                { from: [0, 0], to: [5, 0], tone: 'good', width: 4, show: step >= 2, label: { text: 'a', t: 0.5, dy: -12 } },
                { from: [0, 0], to: [0, 3], tone: 'accent', width: 4, show: step >= 2, label: { text: 'b', dx: -16, dy: 0 } },
              ]}
              points={[
                { at: F1, label: '−c', place: 's', tone: 'accent', show: step >= 1 },
                { at: F2, label: 'c', place: 's', tone: 'accent', show: step >= 1 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'PF_1 + PF_2 = 2a', tone: 'key' },
              { step: 1, tex: 'F(\\pm c,\\ 0)' },
              { step: 2, tex: '\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1', tone: 'good' },
              { step: 2, tex: 'b^2 = a^2 - c^2', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'בוא ניקח מספרים.',
      title: 'דוגמה: מוקדים ב-±4',
      steps: ['מוקדים ב-4 פסיק 0', 'אז 2a שווה 10', 'b בריבוע שווה 25 פחות 16', 'המשוואה: x בריבוע חלקי 25'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="visual"
          visual={
            <Plot
              {...E}
              ticks={{ x: [-5, -4, 4, 5], y: [-3, 3] }}
              ariaLabel="האליפסה x בריבוע חלקי 25 ועוד y בריבוע חלקי 9 שווה 1"
              curves={[{ param: e25, t: [0, TAU], tone: 'primary', show: step >= 4, progress: step === 4 ? ramp(stepTime, 1.6, 0, reduced) : 1 }]}
              points={[
                ...foci(step >= 1),
                { at: [5, 0], tone: 'primary', show: step >= 2 },
                { at: [-5, 0], tone: 'primary', show: step >= 2 },
                { at: [0, 3], tone: 'primary', show: step >= 3 },
                { at: [0, -3], tone: 'primary', show: step >= 3 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'F(\\pm 4,\\ 0),\\quad PF_1 + PF_2 = 10' },
              { step: 2, tex: '2a = 10,\\ a = 5,\\ c = 4' },
              { step: 3, tex: 'b^2 = 25 - 16 = 9,\\ b = 3' },
              { step: 4, tex: '\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואפשר לבדוק את ההגדרה על נקודה?',
      title: 'בדיקה על הנקודה (0, 3)',
      steps: ['נגיד 0 פסיק 3', 'מצוין. המרחק מ-0 פסיק 3', 'למוקד השני גם 5.', 'סכום 10, בדיוק 2a.', 'ושימו לב: ראינו משולש', 'ככה זוכרים: a הוא היתר'],
      render: ({ step }) => {
        const P: XY = [0, 3];
        const triangle = step >= 5;
        return (
          <Split
            ratio="visual"
            visual={
              <Plot
                {...E}
                ariaLabel="מהנקודה 0 פסיק 3 לכל מוקד המרחק 5; המשולש עם ניצבים b ו-c ויתר a"
                curves={[{ param: e25, t: [0, TAU], tone: 'primary' }]}
                polygons={[{ points: [[0, 0], F2, P], tone: 'good', fill: true, width: 0, show: triangle }]}
                segments={[
                  { from: P, to: F2, tone: triangle ? 'good' : 'accent', width: 3.5, show: step >= 2, label: { text: triangle ? 'a = 5' : '5', dx: 30, dy: -6 } },
                  { from: P, to: F1, tone: 'accent', width: 3.5, show: step >= 3 && !triangle, label: { text: '5', dx: -24, dy: -6 } },
                  { from: [0, 0], to: F2, tone: 'text', width: 3.5, show: triangle, label: { text: 'c = 4', dy: 26 } },
                  { from: [0, 0], to: P, tone: 'text', width: 3.5, show: triangle, label: { text: 'b = 3', dx: -40, dy: 4 } },
                ]}
                angles={[{ vertex: [0, 0], from: F2, to: P, right: true, show: triangle }]}
                points={[...foci(step >= 2 && !triangle), { at: P, label: '(0, 3)', place: 'n', tone: 'primary', show: step >= 1 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '\\dfrac{0}{25} + \\dfrac{9}{9} = 1\\ \\checkmark' },
                { step: 2, tex: 'PF_2 = \\sqrt{16 + 9} = 5' },
                { step: 3, tex: 'PF_1 = 5' },
                { step: 4, tex: '5 + 5 = 10 = 2a', tone: 'good' },
                { step: 5, tex: 'b^2 + c^2 = a^2', tone: 'key' },
              ]}
            />
            <Tag show={step >= 6}>a הוא היתר, הכי גדול</Tag>
          </Split>
        );
      },
    },
    {
      at: 'ואם נותנים לי משוואה, איך אני מוציא',
      title: 'מביאים לצורה הקנונית',
      steps: ['קודם מביאים לצורה עם 1', 'למשל 9x בריבוע ועוד 16y', 'מחלקים ב-144', 'אז a בריבוע 16'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="even"
          visual={
            <Plot
              {...E16}
              ticks={{ x: [-4, 4], y: [-3, 3] }}
              ariaLabel="האליפסה x בריבוע חלקי 16 ועוד y בריבוע חלקי 9 שווה 1"
              curves={[{ param: e16, t: [0, TAU], tone: 'primary', show: step >= 3, progress: step === 3 ? ramp(stepTime, 1.5, 0, reduced) : 1 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, node: <span>קודם: 1 באגף ימין</span>, tone: 'key' },
              { step: 2, tex: '9x^2 + 16y^2 = 144' },
              { step: 3, tex: '\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1' },
              { step: 4, tex: 'a^2 = 16,\\ a = 4,\\quad b^2 = 9,\\ b = 3', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'עכשיו הקריאה.',
      title: 'קוראים את האליפסה',
      steps: ['הקודקודים על ציר x הם 4', 'הקודקודים על ציר y הם 0 פסיק 3', 'המוקדים: c בריבוע שווה 16 פחות 9', 'המוקדים בשורש 7'],
      render: ({ step }) => (
        <Split
          ratio="even"
          visual={
            <Plot
              {...E16}
              ariaLabel="קודקודים ב-4 ו-3, מוקדים בשורש 7"
              curves={[{ param: e16, t: [0, TAU], tone: 'primary' }]}
              segments={[
                { from: [-4, 0], to: [4, 0], tone: 'primary', width: 5, show: step >= 1, label: { text: '8', t: 0.8, dy: -12 } },
                { from: [0, -3], to: [0, 3], tone: 'accent', width: 5, show: step >= 2, label: { text: '6', t: 0.8, dx: 18, dy: 0 } },
              ]}
              points={[
                { at: [4, 0], label: '4', place: 'se', show: step >= 1 },
                { at: [-4, 0], label: '−4', place: 'sw', show: step >= 1 },
                { at: [0, 3], label: '3', place: 'ne', tone: 'accent', show: step >= 2 },
                { at: [0, -3], label: '−3', place: 'se', tone: 'accent', show: step >= 2 },
                { at: [R7, 0], label: '√7', place: 's', tone: 'good', show: step >= 4 },
                { at: [-R7, 0], label: '−√7', place: 's', tone: 'good', show: step >= 4 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: '(\\pm 4,\\ 0),\\quad 2a = 8' },
              { step: 2, tex: '(0,\\ \\pm 3),\\quad 2b = 6' },
              { step: 3, tex: 'c^2 = 16 - 9 = 7,\\ c \\approx 2.65' },
              { step: 4, tex: 'F(\\pm\\sqrt7,\\ 0)', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'למה המוקדים דווקא על ציר x?',
      title: 'על איזה ציר המוקדים',
      steps: ['המוקדים תמיד על הציר הגדול', 'אם המשוואה הייתה x בריבוע חלקי 9', 'אז הכלל: c בריבוע שווה המכנה הגדול', 'בדיוק, וזה מנצח'],
      render: ({ step }) => {
        const mini = { x: [-5, 5] as [number, number], y: [-5, 5] as [number, number], equal: true, width: 400, height: 400, size: 36 };
        return (
          <div className="vz-center">
            <Cards columns={2}>
              <InfoCard current={step <= 1}>
                <Fig h={8}>
                  <Plot
                    {...mini}
                    ariaLabel="אליפסה שוכבת, המוקדים על ציר x"
                    curves={[{ param: e16, t: [0, TAU], tone: 'primary' }]}
                    segments={[{ from: [-4, 0], to: [4, 0], tone: 'primary', width: 5, show: step >= 1 }]}
                    points={[
                      { at: [R7, 0], tone: 'good', r: 7 },
                      { at: [-R7, 0], tone: 'good', r: 7 },
                    ]}
                  />
                </Fig>
                <Tex>{'\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1'}</Tex>
                <span className="vz-note">
                  המוקדים <Tex>{'(\\pm\\sqrt7,\\ 0)'}</Tex>
                </span>
              </InfoCard>
              <InfoCard show={step >= 2} current={step >= 2}>
                <Fig h={8}>
                  <Plot
                    {...mini}
                    ariaLabel="אליפסה עומדת, המוקדים על ציר y"
                    curves={[{ param: ellipseAt(3, 4), t: [0, TAU], tone: 'primary' }]}
                    segments={[{ from: [0, -4], to: [0, 4], tone: 'primary', width: 5 }]}
                    points={[
                      { at: [0, R7], tone: 'good', r: 7 },
                      { at: [0, -R7], tone: 'good', r: 7 },
                    ]}
                  />
                </Fig>
                <Tex>{'\\dfrac{x^2}{9} + \\dfrac{y^2}{16} = 1'}</Tex>
                <span className="vz-note">
                  המוקדים <Tex>{'(0,\\ \\pm\\sqrt7)'}</Tex>
                </span>
              </InfoCard>
            </Cards>
            <Tag show={step >= 3} tone="good">
              <Tex>c^2</Tex> = המכנה הגדול − המכנה הקטן
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'שאלה טיפוסית: המוקדים ב-3 פסיק 0',
      title: 'מוקדים ונקודה: דרך ההגדרה',
      steps: ['יש שתי דרכים', 'הדרך הראשונה דרך ההגדרה.', 'המרחק מהנקודה למוקד 3 פסיק 0', 'למוקד מינוס 3 פסיק 0: הפרש x', '36 ועוד 10.24'],
      render: ({ step }) => (
        <Split
          ratio="even"
          visual={
            <Plot
              {...E3}
              ariaLabel="המרחקים מהנקודה 3 פסיק 3.2 לשני המוקדים: 3.2 ו-6.8"
              polygons={[{ points: [G1, G2, P3], tone: 'primary', fill: true, width: 0, show: step >= 4 }]}
              segments={[
                { from: P3, to: G2, tone: 'accent', width: 3.5, show: step >= 3, label: { text: '3.2', dx: 26, dy: 4 } },
                { from: G1, to: G2, tone: 'muted', width: 3, dashed: true, show: step >= 4, label: { text: '6', t: 0.25, dy: 26 } },
                { from: P3, to: G1, tone: 'primary', width: 3.5, show: step >= 4, label: step >= 5 ? { text: '6.8', dx: -12, dy: -14 } : undefined },
              ]}
              angles={[{ vertex: G2, from: G1, to: P3, right: true, show: step >= 4 }]}
              points={[
                { at: G1, label: 'F₁', place: 'sw', tone: 'accent' },
                { at: G2, label: 'F₂', place: 'se', tone: 'accent' },
                { at: P3, label: '(3, 3.2)', place: 'ne', tone: 'primary' },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'F_1(-3,\\,0),\\ F_2(3,\\,0),\\ P(3,\\,3.2)' },
              { step: 1, node: <span>שתי דרכים: הגדרה, או הצבה</span> },
              { step: 2, tex: 'PF_1 + PF_2 = 2a', tone: 'key' },
              { step: 3, tex: 'PF_2 = 3.2' },
              { step: 4, tex: 'PF_1 = \\sqrt{6^2 + 3.2^2}' },
              { step: 5, tex: 'PF_1 = \\sqrt{36 + 10.24} = \\sqrt{46.24} = 6.8', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סכום המרחקים: 3.2 ועוד 6.8, 10.',
      title: 'מהמרחקים למשוואה',
      steps: ['אז 2a שווה 10, a שווה 5.', 'ו-b בריבוע שווה 25 פחות 9', 'אז x בריבוע חלקי 25 ועוד y בריבוע חלקי 16'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="even"
          visual={
            <Plot
              {...E3}
              ariaLabel="האליפסה x בריבוע חלקי 25 ועוד y בריבוע חלקי 16 עוברת דרך הנקודה"
              curves={[{ param: e3, t: [0, TAU], tone: 'good', show: step >= 3, progress: step === 3 ? ramp(stepTime, 1.6, 0, reduced) : 1 }]}
              segments={[
                { from: P3, to: G2, tone: 'accent', width: 3.5, label: { text: '3.2', dx: 26, dy: 4 } },
                { from: P3, to: G1, tone: 'primary', width: 3.5, label: { text: '6.8', dx: -12, dy: -14 } },
              ]}
              points={[
                { at: G1, label: 'F₁', place: 'sw', tone: 'accent' },
                { at: G2, label: 'F₂', place: 'se', tone: 'accent' },
                { at: P3, label: '(3, 3.2)', place: 'ne', tone: 'primary' },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '3.2 + 6.8 = 10' },
              { step: 1, tex: '2a = 10,\\ a = 5' },
              { step: 2, tex: 'b^2 = 25 - 9 = 16' },
              { step: 3, tex: '\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'נכון. הדרך השנייה היא אלגברית',
      title: 'הדרך השנייה: הצבה',
      steps: ['ארוך יותר, אבל עובד', 'ובדיקה: 9 חלקי 25 זה 0.36'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '\\dfrac{x^2}{a^2} + \\dfrac{y^2}{a^2 - 9} = 1' },
              { step: 0, tex: '\\dfrac{9}{a^2} + \\dfrac{10.24}{a^2 - 9} = 1' },
              { step: 1, tex: 'a^2 = 25', tone: 'key' },
              { step: 1, node: <span>את <Tex>3.24</Tex> פוסלים: צריך <Tex>{'a^2 > 9'}</Tex></span> },
              { step: 2, tex: '\\dfrac{9}{25} + \\dfrac{10.24}{16} = 0.36 + 0.64 = 1\\ \\checkmark', tone: 'good' },
            ]}
          />
          <Tag show={step >= 1} tone="warn">
            ארוך יותר, אבל עובד גם כשהמרחקים לא יוצאים יפה
          </Tag>
        </div>
      ),
    },
    {
      at: 'ועכשיו החלק שתמיד בבגרות.',
      title: 'ישר מול אליפסה',
      steps: ['במעגל השווינו מרחק לרדיוס.', 'באליפסה אין רדיוס', 'חיובית: שתי נקודות חיתוך.', 'אפס: משיק. שלילית'],
      render: ({ step, time, reduced }) => {
        const k = reduced ? (step >= 4 ? 5 : 2) : cycle(time, [2, 5, 6.5], 1.7, 0.9).value;
        const state = Math.abs(k - 5) < 0.03 ? 'tangent' : k < 5 ? 'cut' : 'apart';
        const hits = state === 'apart' ? [] : meet16(state === 'tangent' ? 5 : k);
        return (
          <Split
            ratio="even"
            visual={
              <Plot
                {...E16}
                ariaLabel="ישר בשיפוע 1 זז: חותך את האליפסה, משיק לה, ואז לא נוגע בה"
                curves={[{ param: e16, t: [0, TAU], tone: 'primary' }]}
                segments={[{ ...segIn(E16, slope1(k)), tone: state === 'tangent' ? 'good' : state === 'cut' ? 'accent' : 'bad', width: 3.5 }]}
                points={hits.map((at) => ({ at, tone: state === 'tangent' ? ('good' as const) : ('accent' as const) }))}
              />
            }
          >
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 1, node: <span>במעגל: מרחק מול רדיוס</span> },
                { step: 2, node: <span>כאן: מציבים, ריבועית ב-<Tex>x</Tex>, ובודקים את <Tex>{'\\Delta'}</Tex></span>, tone: 'key' },
              ]}
            />
            <StatusList
              current={state}
              rows={[
                { key: 'cut', show: step >= 3, tone: 'key', tex: '\\Delta > 0', text: 'שתי נקודות חיתוך' },
                { key: 'tangent', show: step >= 4, tone: 'good', tex: '\\Delta = 0', text: 'משיק' },
                { key: 'apart', show: step >= 4, tone: 'bad', tex: '\\Delta < 0', text: 'אין נקודות משותפות' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ניקח את האליפסה x בריבוע חלקי 16',
      title: 'לאילו k הישר משיק',
      steps: ['לאילו k הוא משיק?', 'נוח קודם לכפול', 'מציבים: 9x בריבוע', 'פותחים: 9x בריבוע', 'כלומר 25x בריבוע'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...E16}
              ariaLabel="האליפסה ומשפחת ישרים בשיפוע 1"
              curves={[{ param: e16, t: [0, TAU], tone: 'primary' }]}
              segments={[-6, -2, 2, 6].map((k) => ({ ...segIn(E16, slope1(k)), tone: 'muted' as const, dashed: true, show: step >= 1 }))}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1,\\quad y = x + k' },
              { step: 2, tex: '9x^2 + 16y^2 = 144' },
              { step: 3, tex: '9x^2 + 16\\,(x + k)^2 = 144' },
              { step: 4, tex: '9x^2 + 16x^2 + 32kx + 16k^2 - 144 = 0' },
              { step: 5, tex: '25x^2 + 32kx + 16k^2 - 144 = 0', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'דיסקרימיננטה: 32k בריבוע',
      title: 'הדיסקרימיננטה',
      steps: ['זה 1024k בריבוע', 'כלומר 14400 פחות 576k', 'מוציאים 576 החוצה', 'אז משיק כש-k בריבוע שווה 25', 'חותך כש-k בין מינוס 5 ל-5'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...E16}
              ariaLabel="שני משיקים, k שווה 5 ו-k שווה מינוס 5, וביניהם הישרים החותכים"
              curves={[{ param: e16, t: [0, TAU], tone: 'primary' }]}
              segments={[
                ...[-2.5, 0, 2.5].map((k) => ({ ...segIn(E16, slope1(k)), tone: 'accent' as const, dashed: true, show: step >= 5 })),
                { ...segIn(E16, slope1(5)), tone: 'good', width: 3.5, show: step >= 4 },
                { ...segIn(E16, slope1(-5)), tone: 'good', width: 3.5, show: step >= 4 },
              ]}
              points={[
                { at: [-3.2, 1.8], tone: 'good', show: step >= 4 },
                { at: [3.2, -1.8], tone: 'good', show: step >= 4 },
              ]}
              labels={[
                { at: [-3.4, 3.6], text: 'k = 5', tone: 'good', show: step >= 4 },
                { at: [3.4, -3.6], text: 'k = −5', tone: 'good', show: step >= 4 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: '\\Delta = (32k)^2 - 4\\cdot 25\\,(16k^2 - 144)' },
              { step: 1, tex: '= 1024k^2 - 1600k^2 + 14400' },
              { step: 2, tex: '= 14400 - 576k^2' },
              { step: 3, tex: '= 576\\,(25 - k^2)', tone: 'key' },
              { step: 4, tex: '\\Delta = 0 \\iff k = \\pm 5', tone: 'good' },
              { step: 5, node: <span><Tex>{'-5 < k < 5'}</Tex> חותך, ומחוץ לזה לא נפגש</span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'מושלם. ונקודת ההשקה עבור k שווה 5',
      title: 'נקודת ההשקה',
      steps: ['בדיקה: 10.24 חלקי 16', 'וזה בעצם גם', 'בדיוק. תמיד שניים'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...E16}
              ariaLabel="המשיקים בשיפוע 1: y שווה x ועוד 5 בנקודה מינוס 3.2 פסיק 1.8, ו-y שווה x פחות 5"
              curves={[{ param: e16, t: [0, TAU], tone: 'primary' }]}
              segments={[
                { ...segIn(E16, slope1(5)), tone: 'good', width: 3.5 },
                { ...segIn(E16, slope1(-5)), tone: 'good', width: 3.5, show: step >= 2 },
              ]}
              points={[
                { at: [-3.2, 1.8], label: '(−3.2, 1.8)', place: 'nw', tone: 'good' },
                { at: [3.2, -1.8], label: '(3.2, −1.8)', place: 'se', tone: 'good', show: step >= 2 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'x = -\\dfrac{32\\cdot 5}{2\\cdot 25} = -3.2,\\quad y = 1.8' },
              { step: 1, tex: '\\dfrac{10.24}{16} + \\dfrac{3.24}{9} = 0.64 + 0.36 = 1\\ \\checkmark', tone: 'good' },
              { step: 2, node: <span>משיקים בשיפוע 1: <Tex>{'y = x \\pm 5'}</Tex></span>, tone: 'key' },
            ]}
          />
          <Tag show={step >= 3}>תמיד שניים, אחד מכל צד</Tag>
        </Split>
      ),
    },
    {
      at: 'שאלה מלאה. נתונה האליפסה',
      title: 'שאלה מלאה',
      steps: ['סעיף א: מצאו', 'סעיף ב: הראו', 'סעיף ג: נתון המעגל', 'קבעו את מצבו ההדדי', 'סעיף ד: חשבו'],
      render: ({ step }) => (
        <Split
          ratio="even"
          visual={
            <Plot
              {...Q}
              ariaLabel="האליפסה, הישר, המעגל והמשולש של השאלה"
              curves={[
                { param: e25, t: [0, TAU], tone: 'primary' },
                { param: circle3, t: [0, TAU], tone: 'accent', show: step >= 3 },
              ]}
              polygons={[{ points: [M, F1, F2], tone: 'good', fill: true, show: step >= 5 }]}
              segments={[{ ...segIn(Q, tangentQ()), tone: 'text', width: 3, show: step >= 2 }]}
              points={[...foci(step >= 1), { at: M, label: 'M', place: 'nw', show: step >= 2 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '9x^2 + 25y^2 = 225', tone: 'key' },
              { step: 1, node: <span>א. קודקודים ומוקדים</span> },
              { step: 2, node: <span>ב. <Tex>y = 0.8x + 5</Tex> משיק? נקודת ההשקה M</span> },
              { step: 3, node: <span>ג. הישר מול המעגל <Tex>x^2 + y^2 = 9</Tex></span> },
              { step: 5, node: <span>ד. <Tex>MF_1 + MF_2</Tex> ושטח המשולש</span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף א. מחלקים ב-225',
      title: 'סעיף א: קודקודים ומוקדים',
      steps: ['a שווה 5, b שווה 3.', 'קודקודים 5 פסיק 0', 'c בריבוע 25 פחות 9', 'מוקדים 4 פסיק 0'],
      render: ({ step }) => (
        <Split
          ratio="even"
          visual={
            <Plot
              {...Q}
              ticks={{ x: [-5, 5], y: [-3, 3] }}
              ariaLabel="קודקודים ב-5 ו-3, מוקדים ב-4"
              curves={[{ param: e25, t: [0, TAU], tone: 'primary' }]}
              points={[
                { at: [5, 0], tone: 'primary', show: step >= 2 },
                { at: [-5, 0], tone: 'primary', show: step >= 2 },
                { at: [0, 3], tone: 'primary', show: step >= 2 },
                { at: [0, -3], tone: 'primary', show: step >= 2 },
                { at: F1, label: 'F₁', place: 'n', tone: 'good', show: step >= 4 },
                { at: F2, label: 'F₂', place: 'n', tone: 'good', show: step >= 4 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1' },
              { step: 1, tex: 'a = 5,\\quad b = 3' },
              { step: 2, tex: '(\\pm 5,\\,0),\\ (0,\\,\\pm 3)' },
              { step: 3, tex: 'c^2 = 25 - 9 = 16,\\ c = 4' },
              { step: 4, tex: 'F_1(-4,\\,0),\\ F_2(4,\\,0)', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ב. מציבים y שווה 0.8x',
      title: 'סעיף ב: מציבים',
      steps: ['הריבוע: 0.64x בריבוע', 'כפול 25: 16x בריבוע', 'יחד: 25x בריבוע', 'מחלקים ב-25'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...Q}
              ariaLabel="האליפסה והישר y שווה 0.8x ועוד 5"
              curves={[{ param: e25, t: [0, TAU], tone: 'primary' }]}
              segments={[{ ...segIn(Q, tangentQ()), tone: 'text', width: 3 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '9x^2 + 25\\,(0.8x + 5)^2 = 225' },
              { step: 1, tex: '(0.8x + 5)^2 = 0.64x^2 + 8x + 25' },
              { step: 2, tex: '25\\cdot(\\ldots) = 16x^2 + 200x + 625' },
              { step: 3, tex: '25x^2 + 200x + 400 = 0' },
              { step: 4, tex: 'x^2 + 8x + 16 = 0', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'דיסקרימיננטה אפס, שורש כפול',
      title: 'סעיף ב: נקודת ההשקה M',
      steps: ['אז משיק, ו-y שווה 0.8 כפול', 'M היא מינוס 4 פסיק 1.8.'],
      render: ({ step, stepTime, reduced }) => {
        // The line slides down from y = 0.8x + 6.5 until it touches the ellipse at k = 5.
        const k = step === 0 ? lerp(6.5, 5, ramp(stepTime, 1.8, 0.3, reduced)) : 5;
        const touching = k < 5.001;
        return (
          <Split
            ratio="even"
            visual={
              <Plot
                {...Q}
                ariaLabel="הישר יורד עד שהוא נוגע באליפסה בנקודה M, מינוס 4 פסיק 1.8"
                curves={[{ param: e25, t: [0, TAU], tone: 'primary' }]}
                segments={[{ ...segIn(Q, tangentQ(k)), tone: touching ? 'good' : 'muted', width: 3.5 }]}
                points={[{ at: M, label: step >= 2 ? 'M(−4, 1.8)' : undefined, place: 'nw', tone: 'good', show: touching }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: '(x + 4)^2 = 0:\\ \\Delta = 0,\\ x = -4' },
                { step: 1, tex: 'y = 0.8\\cdot(-4) + 5 = 1.8' },
                { step: 2, tex: 'M(-4,\\ 1.8)', tone: 'good' },
              ]}
            />
            <Tag show={step >= 1} tone="good">
              שורש כפול: משיק ✓
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'סעיף ג. מעגל במרכז הראשית',
      title: 'סעיף ג: המשיק מול המעגל',
      steps: ['קודם צורה כללית', 'מרחק הראשית: 25 חלקי', 'גדול מ-3, לכן'],
      render: ({ step, stepTime, reduced }) => {
        const F = foot([0, 0], 4, -5, 25);
        return (
          <Split
            ratio="even"
            visual={
              <Plot
                {...Q}
                ariaLabel="מרחק הראשית מהישר כ-3.9, גדול מהרדיוס 3"
                curves={[
                  { param: e25, t: [0, TAU], tone: 'muted' },
                  { param: circle3, t: [0, TAU], tone: 'accent' },
                ]}
                segments={[
                  { ...segIn(Q, tangentQ()), tone: 'text', width: 3 },
                  { from: [0, 0], to: [3 * Math.cos(-0.7), 3 * Math.sin(-0.7)], tone: 'accent', width: 3 },
                  { from: [0, 0], to: F, tone: 'primary', width: 3, dashed: true, show: step >= 2, progress: step === 2 ? ramp(stepTime, 1, 0, reduced) : 1, label: { text: 'd ≈ 3.9', dx: 46, dy: 6 } },
                ]}
                angles={[{ vertex: F, from: [0, 0], to: [F[0] + 1, F[1] + 0.8], right: true, show: step >= 2 }]}
                points={[{ at: [0, 0], r: 5, tone: 'accent' }]}
                labels={[{ at: [2.5, -2.2], text: 'R = 3', tone: 'accent', anchor: 'start', show: step >= 1 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: 'x^2 + y^2 = 9:\\ O(0,\\,0),\\ R = 3' },
                { step: 1, tex: '4x - 5y + 25 = 0' },
                { step: 2, tex: 'd = \\dfrac{25}{\\sqrt{16 + 25}} = \\dfrac{25}{\\sqrt{41}} \\approx 3.9' },
                { step: 3, node: <span><Tex>{'3.9 > 3'}</Tex>: הישר לא פוגש את המעגל</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'סעיף ד. M היא מינוס 4 פסיק 1.8',
      title: 'סעיף ד: סכום המרחקים',
      steps: ['אותו x! אז MF1', 'ו-MF2, ל-4 פסיק 0', '64 ועוד 3.24', 'סכום: 1.8 ועוד 8.2', 'בדיוק 2a'],
      render: ({ step }) => (
        <Split
          ratio="even"
          visual={
            <Plot
              {...Z}
              ariaLabel="MF1 שווה 1.8 ו-MF2 שווה 8.2, ביחד 10"
              curves={[{ param: e25, t: [0, TAU], tone: 'muted' }]}
              segments={[
                { from: M, to: F1, tone: 'accent', width: 4, show: step >= 1, label: { text: '1.8', dx: 26, dy: 10 } },
                { from: F1, to: F2, tone: 'muted', width: 3, dashed: true, show: step >= 2, label: { text: '8', dy: 26 } },
                { from: M, to: F2, tone: 'primary', width: 4, show: step >= 2, label: step >= 3 ? { text: '8.2', dy: -12 } : undefined },
              ]}
              angles={[{ vertex: F1, from: F2, to: M, right: true, show: step >= 1 }]}
              points={[{ at: M, label: 'M', place: 'n' }, ...foci().map((p) => ({ ...p, place: 's' as const }))]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: 'M(-4,\\,1.8),\\quad F_1(-4,\\,0)' },
              { step: 1, tex: 'MF_1 = 1.8' },
              { step: 2, tex: 'MF_2 = \\sqrt{8^2 + 1.8^2}' },
              { step: 3, tex: 'MF_2 = \\sqrt{67.24} = 8.2' },
              { step: 4, tex: 'MF_1 + MF_2 = 1.8 + 8.2 = 10', tone: 'good' },
            ]}
          />
          <Tag show={step >= 5} tone="good">
            בדיוק <Tex>2a</Tex>, כמו שההגדרה מבטיחה
          </Tag>
        </Split>
      ),
    },
    {
      at: 'ושטח המשולש: הבסיס F1 F2',
      title: 'סעיף ד: שטח המשולש',
      steps: ['חצי כפול 8 כפול 1.8'],
      render: ({ step }) => (
        <Split
          ratio="even"
          visual={
            <Plot
              {...Z}
              ariaLabel="משולש עם בסיס 8 וגובה 1.8, שטחו 7.2"
              curves={[{ param: e25, t: [0, TAU], tone: 'muted' }]}
              polygons={[{ points: [M, F1, F2], tone: 'good', fill: true, width: 2 }]}
              segments={[
                { from: F1, to: F2, tone: 'primary', width: 4, label: { text: '8', dy: 26 } },
                { from: M, to: F1, tone: 'accent', width: 4, label: { text: 'h = 1.8', dx: 50, dy: 10 } },
              ]}
              angles={[{ vertex: F1, from: F2, to: M, right: true }]}
              points={[{ at: M, label: 'M', place: 'n' }, ...foci().map((p) => ({ ...p, place: 's' as const }))]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'F_1F_2 = 8,\\quad h = MF_1 = 1.8' },
              { step: 1, tex: 'S = \\tfrac12\\cdot 8\\cdot 1.8 = 7.2', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'אחת: c בריבוע שווה a בריבוע ועוד b',
      title: 'טעויות נפוצות',
      steps: ['שתיים: לבלבל בין a לבין 2a.', 'שלוש: לשים את המוקדים', 'ארבע: בדיסקרימיננטה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2} stack>
            <Mistake show current={step === 0} wrong="c^2 = a^2 + b^2" right="c^2 = a^2 - b^2" note="באליפסה a הוא היתר" />
            <Mistake show={step >= 1} current={step === 1} wrong="PF_1 + PF_2 = a" right="PF_1 + PF_2 = 2a" note="a הוא חצי הציר, 2a הציר כולו" />
            <Mistake show={step >= 2} current={step === 2} wrong="\tfrac{x^2}{9} + \tfrac{y^2}{16} = 1:\ F(\pm\sqrt7,\,0)" right="F(0,\,\pm\sqrt7)" note="המוקדים על הציר עם המכנה הגדול" />
            <Mistake show={step >= 3} current={step === 3} wrong="(x + k)^2 = x^2 + k^2" right="x^2 + 2kx + k^2" note="בלי האיבר האמצעי, כל ההמשך נהרס" />
          </Cards>
        </div>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['אליפסה היא הנקודות', 'המשוואה הקנונית', 'המוקדים על הציר הגדול.', 'אליפסה מנתונים', 'וישר מול אליפסה', 'ובתת-פרק הבא: פרבולה.'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3}>
            <InfoCard show={step >= 1} current={step === 1} title="הגדרה">
              <Tex>{'PF_1 + PF_2 = 2a'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} current={step === 2} title="משוואה">
              <Tex>{'\\tfrac{x^2}{a^2} + \\tfrac{y^2}{b^2} = 1'}</Tex>
              <span className="vz-note">
                <Tex>c^2</Tex> = גדול − קטן
              </span>
            </InfoCard>
            <InfoCard show={step >= 3} current={step === 3} title="מוקדים">
              <span>על הציר הגדול</span>
            </InfoCard>
            <InfoCard show={step >= 4} current={step === 4} title="מנתונים">
              <span>הגדרה, או הצבה</span>
            </InfoCard>
            <InfoCard show={step >= 5} current={step === 5} title="ישר מול אליפסה">
              <span>
                מציבים ובודקים את הסימן של <Tex>{'\\Delta'}</Tex>
              </span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 6}>הבא: 8ג · פרבולה</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
