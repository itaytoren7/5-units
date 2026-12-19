import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex, ramp } from '../kit';
import { Plot, type PlotPoint } from '../plot';
import type { EpisodeVisuals } from '../types';
import { Fig, StatusList, along, clip, cycle, ellipseAt, foot, lerp, type Plane, type XY } from '../widgets/analytic';

/* 8א · ישרים ומעגל. Each scene starts on the caption sentence in `at`. */

/** A(1,2), B(7,10) and everything built on them. */
const AB: Plane = { x: [-1.5, 10.5], y: [-0.8, 11.2], equal: true, width: 480, height: 480, size: 28, ticks: { x: [1, 4, 7], y: [2, 6, 10] } };
const A: XY = [1, 2];
const B: XY = [7, 10];
const M: XY = [4, 6];
const P: XY = [2.5, 4];
const ptA: PlotPoint = { at: A, label: 'A', place: 'se' };
const ptB: PlotPoint = { at: B, label: 'B', place: 'w' };

/** The circle (x−2)² + (y+3)² = 25. */
const CIRCLE: Plane = { x: [-4.5, 9], y: [-9, 3.5], equal: true, width: 500, height: 470, size: 28, ticks: { x: [2, 5], y: [-3, 1] } };
const O: XY = [2, -3];
const R = 5;
const T: XY = [5, 1];
const circle = ellipseAt(R, R, O[0], O[1]);

/** Triangle A(1,2), B(7,10), C(9,−4) and its circumcircle. */
const TRI: Plane = { x: [-1.5, 16.5], y: [-5.5, 11.5], equal: true, width: 500, height: 480, size: 28, ticks: { x: [1, 8], y: [3] } };
const C: XY = [9, -4];
const OC: XY = [8, 3];
const RC = Math.sqrt(50);
const circum = ellipseAt(RC, RC, OC[0], OC[1]);

/** Segment along the line 3x + 4y + c = 0, centred at the foot from O. */
function lineC(c: number, half = 9): [XY, XY] {
  return clip(CIRCLE, along(foot(O, 3, 4, c), [4, -3], half));
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'בדיוק. כל צורה הופכת למשוואה',
      title: 'כל צורה היא משוואה',
      steps: ['בשאלון 572 זה לרוב שאלה 1', 'השאלה בדרך כלל משלבת', 'היום היסודות.'],
      render: ({ step, stepTime, reduced }) => {
        const grow = (delay: number) => (step > 0 ? 1 : ramp(stepTime, 1.4, delay, reduced));
        return (
          <Split
            ratio="even"
            visual={
              <Plot
                ariaLabel="ישר, מעגל ואליפסה במערכת צירים"
                x={[-7, 7]}
                y={[-4.2, 4.2]}
                equal
                width={600}
                height={380}
                size={28}
                curves={[
                  { f: (x) => 0.35 * x + 2.4, progress: grow(0), tone: 'primary' },
                  { param: ellipseAt(1.8, 1.8, -3.6, -1), t: [0, 2 * Math.PI], progress: grow(0.5), tone: 'accent' },
                  { param: ellipseAt(2.7, 1.5, 3.2, -1.3), t: [0, 2 * Math.PI], progress: grow(1), tone: 'good' },
                ]}
                labels={[
                  { at: [-5.6, 1.1], text: 'ישר', tone: 'primary', show: step >= 2 },
                  { at: [-3.6, -3.7], text: 'מעגל', tone: 'accent', show: step >= 2 },
                  { at: [3.2, -3.7], text: 'אליפסה', tone: 'good', show: step >= 2 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 0, node: <span>כל צורה ← משוואה. כל שאלה גאומטרית ← חישוב</span> },
                { step: 1, node: <span>שאלון 572, שאלה 1: בוחרים לפחות אחת מתוך שלוש</span>, tone: 'key' },
                { step: 2, node: <span>ישר + מעגל + אליפסה או פרבולה</span> },
                { step: 3, node: <span>היום: היסודות</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'מרחק בין שתי נקודות?',
      title: 'מרחק בין שתי נקודות',
      steps: ['פיתגורס. השורש', 'ניקח את A, 1 פסיק 2', 'הפרש ה-x הוא 6', '36 ועוד 64 זה 100'],
      render: ({ step, stepTime, reduced }) => {
        const legs = step === 3 ? ramp(stepTime, 0.9, 0, reduced) : step > 3 ? 1 : 0;
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...AB}
                ariaLabel="המרחק בין A ל-B הוא היתר במשולש ישר-זווית"
                polygons={[{ points: [A, [7, 2], B], tone: 'primary', fill: true, width: 0, show: step >= 3 }]}
                segments={[
                  { from: A, to: [7, 2], tone: 'accent', dashed: true, show: step >= 3, progress: legs, label: { text: '6', dy: 30 } },
                  { from: [7, 2], to: B, tone: 'accent', dashed: true, show: step >= 3, progress: legs, label: { text: '8', dx: 22, dy: 10 } },
                  { from: A, to: B, tone: step >= 4 ? 'good' : 'primary', width: 3.5, label: step >= 4 ? { text: '10', dx: -22, dy: -6 } : undefined },
                ]}
                angles={[{ vertex: [7, 2], from: A, to: B, right: true, show: step >= 3 }]}
                points={[ptA, ptB]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}', tone: 'key' },
                { step: 2, tex: 'A(1,\\,2),\\quad B(7,\\,10)' },
                { step: 3, tex: '\\Delta x = 6,\\quad \\Delta y = 8' },
                { step: 4, tex: 'AB = \\sqrt{36 + 64} = \\sqrt{100} = 10', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואמצע הקטע?',
      title: 'אמצע הקטע',
      steps: ['ממוצע של ה-x ים', '1 ועוד 7 חלקי 2 זה 4', 'האמצע הוא 4 פסיק 6.'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...AB}
              ariaLabel="אמצע הקטע AB"
              segments={[
                { from: A, to: B, tone: 'primary', width: 3.5 },
                { from: M, to: [4, 0], tone: 'muted', dashed: true, show: step >= 2 },
                { from: M, to: [0, 6], tone: 'muted', dashed: true, show: step >= 2 },
              ]}
              points={[ptA, ptB, { at: M, label: 'M', place: 'se', tone: 'good', show: step >= 3 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'M = \\left(\\dfrac{x_1 + x_2}{2},\\ \\dfrac{y_1 + y_2}{2}\\right)', tone: 'key' },
              { step: 2, tex: '\\dfrac{1 + 7}{2} = 4,\\quad \\dfrac{2 + 10}{2} = 6' },
              { step: 3, tex: 'M(4,\\ 6)', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומה אם רוצים נקודה שלא באמצע?',
      title: 'חלוקת קטע ביחס נתון',
      steps: ['נגיד נקודה P שמחלקת', 'אם AP ל-PB הוא m ל-n', 'שימו לב להיפוך'],
      render: ({ step }) => {
        const ticks = [0.25, 0.5, 0.75].map((k) => along([1 + 6 * k, 2 + 8 * k], [-8, 6], 0.28));
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...AB}
                ariaLabel="הנקודה P מחלקת את AB ביחס 1 ל-3"
                segments={[
                  { from: A, to: P, tone: 'accent', width: 4, show: step >= 1 },
                  { from: P, to: B, tone: 'primary', width: 4 },
                  ...ticks.map(([p, q]) => ({ from: p, to: q, tone: 'muted' as const, width: 2, show: step >= 1 })),
                ]}
                labels={[
                  { at: [1.2, 3.6], text: '1', tone: 'accent', show: step >= 1 },
                  { at: [4.3, 7.8], text: '3', tone: 'primary', show: step >= 1 },
                ]}
                extra={({ X, Y }) =>
                  step >= 3 && (
                    // Hebrew mixed with a Latin letter needs its own RTL run inside the LTR SVG.
                    <g className="vz-label-strong" style={{ fontSize: 24 }}>
                      <text x={X(2.1)} y={Y(1.25)} direction="rtl" textAnchor="end" style={{ fill: 'var(--orange)' }}>
                        משקל n
                      </text>
                      <text x={X(7)} y={Y(10.6)} direction="rtl" textAnchor="middle" style={{ fill: 'var(--primary)' }}>
                        משקל m
                      </text>
                    </g>
                  )
                }
                points={[ptA, ptB, { at: P, label: 'P', place: 'se', tone: 'accent', show: step >= 1 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'AP : PB = 1 : 3' },
                { step: 2, tex: 'x_P = \\dfrac{n\\,x_A + m\\,x_B}{m + n}', tone: 'key' },
                { step: 2, node: <span>וכך גם ל-<Tex>y</Tex></span> },
                { step: 3, node: <span>המשקל של כל קצה הוא החלק הרחוק ממנו</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אצלנו m שווה 1 ו-n שווה 3.',
      title: 'מחשבים את P',
      steps: ['ה-x: 3 כפול 1', 'ה-y: 3 כפול 2', 'P היא 2.5 פסיק 4.', 'זה הגיוני, P קרובה', 'ואם תחשבו, AP יוצא 2.5'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...AB}
              ariaLabel="P היא 2.5 פסיק 4, רבע מהדרך מ-A ל-B"
              segments={[
                { from: A, to: P, tone: 'accent', width: 4, label: step >= 5 ? { text: '2.5', dx: -30, dy: 0 } : undefined },
                { from: P, to: B, tone: 'primary', width: 4, label: step >= 5 ? { text: '7.5', dx: -34, dy: 0 } : undefined },
              ]}
              points={[ptA, ptB, { at: P, label: 'P', place: 'se', tone: step >= 3 ? 'good' : 'accent', show: step >= 3 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'm = 1,\\quad n = 3' },
              { step: 1, tex: 'x_P = \\dfrac{3\\cdot 1 + 1\\cdot 7}{4} = 2.5' },
              { step: 2, tex: 'y_P = \\dfrac{3\\cdot 2 + 1\\cdot 10}{4} = 4' },
              { step: 3, tex: 'P(2.5,\\ 4)', tone: 'good' },
              { step: 4, node: <span><Tex>P</Tex> קרובה ל-<Tex>A</Tex>, כי <Tex>AP</Tex> הוא רק רבע מהקטע</span> },
              { step: 5, tex: 'AP = 2.5,\\quad PB = 7.5', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'עכשיו ישרים.',
      title: 'ישר דרך שתי נקודות',
      steps: ['קודם שיפוע', 'בין A ל-B: 8 חלקי 6', 'ואז נקודה בנוסחה'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...AB}
              ariaLabel="השיפוע של AB: עלייה 8 על התקדמות 6"
              curves={[{ f: (x) => (4 / 3) * x + 2 / 3, tone: 'good', show: step >= 3, progress: step === 3 ? ramp(stepTime, 1.4, 0, reduced) : 1 }]}
              segments={[
                { from: A, to: B, tone: 'primary', width: 3.5 },
                { from: A, to: [7, 2], tone: 'accent', dashed: true, show: step >= 1, label: step >= 2 ? { text: '6', dy: 30 } : undefined },
                { from: [7, 2], to: B, tone: 'accent', dashed: true, show: step >= 1, label: step >= 2 ? { text: '8', dx: 22, dy: 10 } : undefined },
              ]}
              points={[ptA, ptB]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'm = \\dfrac{y_2 - y_1}{x_2 - x_1}', tone: 'key' },
              { step: 2, tex: 'm = \\dfrac{8}{6} = \\dfrac43' },
              { step: 3, tex: 'y - 2 = \\tfrac43\\,(x - 1)' },
              { step: 3, tex: 'y = \\tfrac43 x + \\tfrac23', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'וישר מקביל לזה?',
      title: 'מקביל וניצב',
      steps: ['וישר ניצב: מכפלת השיפועים', 'פה: מינוס 3 רבעים.'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...AB}
              ariaLabel="ישר, ישר מקביל לו וישר ניצב לו"
              curves={[
                { f: (x) => (4 / 3) * x + 2 / 3, tone: 'primary' },
                { f: (x) => (4 / 3) * x - 4, tone: 'accent', dashed: true },
                { f: (x) => -0.75 * x + 9, tone: 'good', show: step >= 1, progress: step === 1 ? ramp(stepTime, 1.2, 0, reduced) : 1 },
              ]}
              angles={[{ vertex: M, from: B, to: [8, 3], right: true, tone: 'good', show: step >= 2 }]}
              labels={[
                { at: [9.2, 6.4], text: '4/3', tone: 'accent', size: 26 },
                { at: [2.8, 9.3], text: '−3/4', tone: 'good', size: 26, show: step >= 2 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>מקביל: אותו שיפוע, <Tex>m = \tfrac43</Tex></span> },
              { step: 1, tex: 'm_1 \\cdot m_2 = -1 \\;\\Rightarrow\\; m_{\\perp} = -\\dfrac{1}{m}', tone: 'key' },
              { step: 2, tex: 'm_{\\perp} = -\\dfrac34', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'בוא נמצא את האנך האמצעי של AB.',
      title: 'האנך האמצעי',
      steps: ['זה ישר ניצב שעובר דרך האמצע', 'נכון. שיפוע מינוס 3 רבעים', 'y פחות 6 שווה מינוס 3 רבעים', 'ואם כופלים ב-4 ומעבירים', 'את הצורה הזאת הנוסחה הבאה דורשת.'],
      render: ({ step, stepTime, reduced }) => {
        const [far1, far2] = along(M, [4, -3], 7);
        const end1 = clip(AB, [M, far1])[1];
        const end2 = clip(AB, [M, far2])[1];
        const grow = step === 2 ? ramp(stepTime, 1.6, 0, reduced) : step > 2 ? 1 : 0;
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...AB}
                ariaLabel="האנך האמצעי לקטע AB עובר דרך האמצע M וניצב ל-AB"
                segments={[
                  { from: A, to: B, tone: 'primary', width: 3.5 },
                  { from: M, to: end1, tone: 'good', width: 3.5, progress: grow, show: step >= 2 },
                  { from: M, to: end2, tone: 'good', width: 3.5, progress: grow, show: step >= 2 },
                ]}
                angles={[{ vertex: M, from: B, to: [8, 3], right: true, tone: 'good', show: step >= 2 && grow > 0.5 }]}
                points={[ptA, ptB, { at: M, label: 'M', place: 'e', tone: 'good', show: step >= 1 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>ניצב ל-AB ועובר דרך האמצע</span> },
                { step: 2, tex: 'm = -\\tfrac34,\\quad M(4,\\,6)' },
                { step: 3, tex: 'y - 6 = -\\tfrac34\\,(x - 4)' },
                { step: 3, tex: 'y = -\\tfrac34 x + 9' },
                { step: 4, tex: '3x + 4y - 36 = 0', tone: 'key' },
              ]}
            />
            <Tag show={step >= 5}>הצורה הכללית: בשבילה הנוסחה הבאה</Tag>
          </Split>
        );
      },
    },
    {
      at: 'מרחק נקודה מישר.',
      title: 'מרחק נקודה מישר',
      steps: ['אם הישר הוא Ax ועוד By'],
      render: ({ step, stepTime, reduced }) => {
        const P0: XY = [9, 8];
        const F = foot(P0, 3, 4, -36);
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...AB}
                ticks={undefined}
                ariaLabel="המרחק מנקודה לישר הוא אורך האנך"
                curves={[{ f: (x) => -0.75 * x + 9, tone: 'primary' }]}
                segments={[{ from: P0, to: F, tone: 'accent', width: 3.5, dashed: true, progress: step >= 1 ? 1 : ramp(stepTime, 1.2, 0.3, reduced), label: { text: 'd', dx: 20, dy: -4 } }]}
                angles={[{ vertex: F, from: P0, to: [2, 7.5], right: true }]}
                points={[{ at: P0, label: '(x₀, y₀)', place: 'n', tone: 'accent' }]}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note">
                הישר בצורה כללית: <Tex>Ax + By + C = 0</Tex>
              </p>
              <Reveal show={step >= 1}>
                <Ledger size="lg" step={1} lines={[{ step: 1, tex: 'd = \\dfrac{|A x_0 + B y_0 + C|}{\\sqrt{A^2 + B^2}}', tone: 'key' }]} />
              </Reveal>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'בוא ננסה על האנך האמצעי',
      title: 'דוגמה: המרחק של A',
      steps: ['במונה: 3 כפול 1', 'ערך מוחלט: 25.', 'במכנה: שורש של 9 ועוד 16', 'המרחק הוא 5.', 'וזה בדיוק חצי מ-AB'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...AB}
              ariaLabel="המרחק של A מהאנך האמצעי שווה 5, חצי מ-AB"
              curves={[{ f: (x) => -0.75 * x + 9, tone: 'primary' }]}
              segments={[
                { from: A, to: M, tone: 'good', width: 4, show: step >= 4, progress: step === 4 ? ramp(stepTime, 1, 0, reduced) : 1, label: { text: '5', dx: -22, dy: -2 } },
                { from: M, to: B, tone: 'accent', width: 4, show: step >= 5, label: { text: '5', dx: -22, dy: -2 } },
              ]}
              angles={[{ vertex: M, from: A, to: [8, 3], right: true, tone: 'good', show: step >= 4 }]}
              points={[ptA, { ...ptB, show: step >= 5 }, { at: M, label: 'M', place: 'e', show: step >= 4 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: '3x + 4y - 36 = 0,\\quad A(1,\\,2)' },
              { step: 1, tex: '3\\cdot 1 + 4\\cdot 2 - 36 = -25' },
              { step: 2, tex: '|-25| = 25' },
              { step: 3, tex: '\\sqrt{9 + 16} = 5' },
              { step: 4, tex: 'd = \\dfrac{25}{5} = 5', tone: 'good' },
              { step: 5, node: <span>חצי מ-<Tex>AB = 10</Tex>, כי האנך עובר באמצע</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'יפה. הנוסחה הזאת היא סכין שוויצרי',
      title: 'סכין שוויצרי',
      render: () => (
        <Cards columns={2}>
          <InfoCard title="גובה במשולש ← שטח" tone="key">
            <Fig h={6.5}>
              <Plot
                ariaLabel="הגובה במשולש הוא מרחק הקודקוד מהישר של הבסיס"
                x={[-0.5, 6.5]}
                y={[-0.5, 4]}
                equal
                axes={false}
                width={420}
                height={260}
                polygons={[{ points: [[0, 0], [6, 0], [2, 3.4]], fill: true, tone: 'primary' }]}
                segments={[{ from: [2, 3.4], to: [2, 0], tone: 'accent', dashed: true, label: { text: 'h', dx: 18, dy: 10 } }]}
                angles={[{ vertex: [2, 0], from: [6, 0], to: [2, 3.4], right: true }]}
              />
            </Fig>
            <Tex>{'S = \\tfrac12 \\cdot a \\cdot h'}</Tex>
          </InfoCard>
          <InfoCard title="משיק למעגל?" tone="key">
            <Fig h={6.5}>
              <Plot
                ariaLabel="ישר משיק כשהמרחק מהמרכז שווה לרדיוס"
                x={[-3.2, 3.2]}
                y={[-2.2, 2.4]}
                equal
                axes={false}
                width={420}
                height={300}
                circles={[{ center: [0, 0], r: 1.6, fill: true }]}
                segments={[
                  { from: [-3, 1.6], to: [3, 1.6], tone: 'good', width: 3 },
                  { from: [0, 0], to: [0, 1.6], tone: 'accent', dashed: true, label: { text: 'd', dx: 18, dy: 12 } },
                ]}
                points={[{ at: [0, 0], r: 5 }]}
              />
            </Fig>
            <Tex>{'d = R'}</Tex>
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'מעגל. איך נראית המשוואה שלו?',
      title: 'משוואת המעגל',
      steps: ['הצורה הנוחה היא', 'מרכז a פסיק b, רדיוס R.', 'למשל x פחות 2 בריבוע', 'שימו לב, y ועוד 3 אומר'],
      render: ({ step, stepTime, reduced }) => {
        const concrete = step >= 3;
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...CIRCLE}
                ariaLabel="מעגל שמרכזו 2 פסיק מינוס 3 ורדיוסו 5"
                curves={[{ param: circle, t: [0, 2 * Math.PI], tone: concrete ? 'primary' : 'muted', dashed: !concrete, progress: step === 3 ? ramp(stepTime, 1.6, 0, reduced) : 1 }]}
                segments={[{ from: O, to: [7, -3], tone: 'accent', width: 3, show: step >= 2, label: { text: concrete ? '5' : 'R', dy: -12 } }]}
                points={[{ at: O, label: concrete ? '(2, −3)' : '(a, b)', place: 's', tone: 'accent', show: step >= 2 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '(x - a)^2 + (y - b)^2 = R^2', tone: 'key' },
                { step: 2, node: <span>מרכז <Tex>(a,\ b)</Tex>, רדיוס <Tex>R</Tex></span> },
                { step: 3, tex: '(x - 2)^2 + (y + 3)^2 = 25' },
                { step: 4, tex: 'y + 3 \\;\\Rightarrow\\; b = -3,\\quad R = \\sqrt{25} = 5', tone: 'good' },
              ]}
            />
            <Tag show={step >= 4} tone="warn">
              הרדיוס 5, לא 25
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'אבל בבגרות נותנים את זה פתוח',
      title: 'השלמה לריבוע',
      steps: ['משהו כמו x בריבוע ועוד y בריבוע', 'נכון, ואז משלימים לריבוע.', 'x בריבוע פחות 4x זה כמעט', 'y בריבוע ועוד 6y זה כמעט', 'מוסיפים 4 ו-9 לשני האגפים', 'בדיוק המעגל שלנו.'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, tex: 'x^2 + y^2 - 4x + 6y - 12 = 0', tone: 'key' },
              { step: 2, node: <span>משלימים לריבוע, כל משתנה בנפרד</span> },
              { step: 3, tex: 'x^2 - 4x = (x - 2)^2 - 4' },
              { step: 4, tex: 'y^2 + 6y = (y + 3)^2 - 9' },
              { step: 5, tex: '(x - 2)^2 + (y + 3)^2 = 12 + 4 + 9 = 25', tone: 'good' },
            ]}
          />
          <Tag show={step >= 6} tone="good">
            בדיוק המעגל שלנו: מרכז <Tex>(2,\ -3)</Tex>, רדיוס 5
          </Tag>
        </div>
      ),
    },
    {
      at: 'ומה התנאי שמשוואה כזאת',
      title: 'מתי זה בכלל מעגל',
      steps: ['שני תנאים. ראשון', 'אם המקדם לא 1, מחלקים בו.', 'שני, אחרי השלמת הריבוע', 'אפס זאת נקודה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard show={step >= 1} current={step === 1 || step === 2} title="תנאי 1">
              <span>
                מקדמי <Tex>x^2</Tex> ו-<Tex>y^2</Tex> שווים ושונים מ-0, ואין <Tex>xy</Tex>
              </span>
              <Reveal show={step >= 2}>
                <span className="vz-note">מקדם שאינו 1? מחלקים בו</span>
              </Reveal>
            </InfoCard>
            <InfoCard show={step >= 3} current={step >= 3} title="תנאי 2">
              <span className="vz-big">
                <Tex>R^2 &gt; 0</Tex>
              </span>
              <span className="vz-note">אחרי השלמת הריבוע</span>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 4}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', justifyContent: 'center' }}>
              <Tag tone="good">
                <Tex>R^2 &gt; 0</Tex> מעגל
              </Tag>
              <Tag tone="warn">
                <Tex>R^2 = 0</Tex> נקודה
              </Tag>
              <Tag tone="bad">
                <Tex>R^2 &lt; 0</Tex> קבוצה ריקה
              </Tag>
            </div>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'דוגמה: 2x בריבוע ועוד 2y בריבוע',
      title: 'דוגמה: לאיזה k זה מעגל',
      steps: ['מחלקים ב-2:', 'משלימים לריבוע: x פחות 2', 'מעגל רק אם זה חיובי'],
      render: ({ step, stepTime, stepLength, reduced }) => {
        const k = step < 3 ? 0 : reduced ? 26 : 26 * ramp(stepTime, Math.min(3.4, stepLength * 0.8), 0.2);
        const r2 = 13 - k / 2;
        const r = Math.sqrt(Math.max(0, r2));
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...CIRCLE}
                ariaLabel="ככל ש-k גדל הרדיוס קטן, וב-k שווה 26 נשארת נקודה"
                curves={[{ param: ellipseAt(r, r, O[0], O[1]), t: [0, 2 * Math.PI], tone: 'primary', show: step >= 2 && r > 0.05 }]}
                points={[{ at: O, tone: r < 0.05 ? 'bad' : 'accent', r: r < 0.05 ? 8 : 5, show: step >= 2 }]}
                labels={[
                  { at: [2, 2.2], text: `k = ${Math.round(k)}`, tone: r < 0.05 ? 'bad' : 'primary', show: step >= 2 },
                  { at: [2, -4.6], text: 'נקודה', tone: 'bad', show: step >= 2 && r < 0.05 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: '2x^2 + 2y^2 - 8x + 12y + k = 0' },
                { step: 1, tex: 'x^2 + y^2 - 4x + 6y + \\tfrac{k}{2} = 0' },
                { step: 2, tex: '(x - 2)^2 + (y + 3)^2 = 13 - \\tfrac{k}{2}', tone: 'key' },
                { step: 3, tex: '13 - \\tfrac{k}{2} > 0 \\;\\Rightarrow\\; k < 26', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'איך מוצאים משיק למעגל בנקודה שעליו?',
      title: 'משיק בנקודה על המעגל',
      steps: ['עובדה גאומטרית אחת', 'מחשבים את שיפוע הרדיוס', 'במעגל שלנו, מרכז 2 פסיק מינוס 3', 'קודם בודקים שהיא על המעגל'],
      render: ({ step, stepTime, reduced }) => {
        // The line through T turns until it is perpendicular to the radius.
        const radiusAngle = Math.atan2(T[1] - O[1], T[0] - O[0]);
        const turn = step === 1 ? ramp(stepTime, 1.8, 0.2, reduced) : step > 1 ? 1 : 0;
        const angle = radiusAngle + lerp(Math.PI / 4, Math.PI / 2, turn);
        const [l1, l2] = clip(CIRCLE, along(T, [Math.cos(angle), Math.sin(angle)], 6));
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...CIRCLE}
                ariaLabel="המשיק בנקודה T ניצב לרדיוס OT"
                curves={[{ param: circle, t: [0, 2 * Math.PI], tone: 'primary' }]}
                segments={[
                  { from: O, to: T, tone: 'accent', width: 3.5 },
                  { from: l1, to: l2, tone: turn >= 1 ? 'good' : 'muted', width: 3.5, show: step >= 1 },
                ]}
                angles={[{ vertex: T, from: O, to: along(T, [4, -3], 1)[1], right: true, tone: 'good', show: turn >= 1 }]}
                points={[
                  { at: O, label: 'O', place: 'sw', tone: 'accent' },
                  { at: T, label: 'T', place: 'ne', tone: step >= 4 ? 'good' : 'primary' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>המשיק ניצב לרדיוס בנקודת ההשקה</span>, tone: 'key' },
                { step: 2, tex: 'm_{\\text{t}} = -\\dfrac{1}{m_{\\text{r}}}' },
                { step: 3, tex: 'O(2,\\,-3),\\quad T(5,\\,1)' },
                { step: 4, tex: '(5 - 2)^2 + (1 + 3)^2 = 9 + 16 = 25\\ \\checkmark', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'שיפוע הרדיוס: 1 פחות מינוס 3',
      title: 'משוואת המשיק',
      steps: ['אז המשיק בשיפוע מינוס 3 רבעים.', 'y פחות 1 שווה מינוס 3 רבעים', 'כופלים ב-4 ומסדרים', 'ובדיקה: מרחק המרכז מהישר'],
      render: ({ step }) => {
        const [l1, l2] = clip(CIRCLE, along(T, [4, -3], 6));
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...CIRCLE}
                ariaLabel="המשיק 3x ועוד 4y פחות 19 שווה 0 במרחק 5 מהמרכז"
                curves={[{ param: circle, t: [0, 2 * Math.PI], tone: 'primary' }]}
                segments={[
                  { from: O, to: T, tone: 'accent', width: step >= 4 ? 4.5 : 3, label: step >= 4 ? { text: 'd = 5', dx: 40, dy: 16 } : undefined },
                  { from: l1, to: l2, tone: 'good', width: 3.5, show: step >= 1 },
                ]}
                angles={[{ vertex: T, from: O, to: l2, right: true, tone: 'good', show: step >= 1 }]}
                points={[
                  { at: O, label: 'O', place: 'sw', tone: 'accent' },
                  { at: T, label: 'T', place: 'ne' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: 'm_{\\text{r}} = \\dfrac{1 - (-3)}{5 - 2} = \\dfrac43' },
                { step: 1, tex: 'm_{\\text{t}} = -\\dfrac34', tone: 'key' },
                { step: 2, tex: 'y - 1 = -\\tfrac34\\,(x - 5)' },
                { step: 3, tex: '3x + 4y - 19 = 0', tone: 'key' },
                { step: 4, tex: 'd = \\dfrac{|6 - 12 - 19|}{5} = \\dfrac{25}{5} = 5' },
              ]}
            />
            <Tag show={step >= 4} tone="good">
              בדיוק הרדיוס: משיק ✓
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'וזה בכלל הכלל למצב הדדי?',
      title: 'מצב הדדי: מרחק מול רדיוס',
      steps: ['כן. מרחק קטן מהרדיוס', 'שווה, משיק. גדול'],
      render: ({ step, time, reduced }) => {
        const d = reduced ? (step >= 2 ? 5 : 2) : cycle(time, [2, 5, 7], 1.7, 0.9).value;
        const F = lerpFoot(d);
        const [l1, l2] = clip(CIRCLE, along(F, [4, -3], 9));
        const state = Math.abs(d - R) < 0.05 ? 'tangent' : d < R ? 'cut' : 'apart';
        const chord = state === 'cut' ? along(F, [4, -3], Math.sqrt(R * R - d * d)) : null;
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...CIRCLE}
                ticks={undefined}
                ariaLabel="ישר זז: כשהמרחק מהמרכז קטן מהרדיוס הוא חותך, כששווה משיק, כשגדול אין נקודות משותפות"
                curves={[{ param: circle, t: [0, 2 * Math.PI], tone: 'primary' }]}
                segments={[
                  { from: l1, to: l2, tone: state === 'tangent' ? 'good' : state === 'cut' ? 'accent' : 'bad', width: 3.5 },
                  { from: O, to: F, tone: 'muted', dashed: true, label: { text: `d = ${d.toFixed(1).replace('.0', '')}`, dx: 38, dy: 16 } },
                ]}
                points={[
                  { at: O, tone: 'primary', r: 5 },
                  ...(chord ? chord.map((at) => ({ at, tone: 'accent' as const })) : []),
                  ...(state === 'tangent' ? [{ at: F, tone: 'good' as const }] : []),
                ]}
              />
            }
          >
            <StatusList
              current={state}
              rows={[
                { key: 'cut', show: step >= 1, tone: 'key', tex: 'd < R', text: 'חותך בשתי נקודות' },
                { key: 'tangent', show: step >= 2, tone: 'good', tex: 'd = R', text: 'משיק' },
                { key: 'apart', show: step >= 2, tone: 'bad', tex: 'd > R', text: 'לא נפגשים' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'למשל, לאילו c הישר',
      title: 'לאילו c הישר משיק',
      steps: ['המרחק הוא ערך מוחלט של c פחות 6', 'אז c פחות 6 שווה 25', 'ובין מינוס 19 ל-31 הישר חותך.', 'אפשר גם להציב ולבדוק'],
      render: ({ step }) => {
        const [a1, a2] = lineC(31);
        const [b1, b2] = lineC(-19);
        const [m1, m2] = lineC(6);
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...CIRCLE}
                ariaLabel="שני משיקים מקבילים: c שווה 31 ו-c שווה מינוס 19"
                curves={[{ param: circle, t: [0, 2 * Math.PI], tone: 'primary' }]}
                segments={[
                  { from: a1, to: a2, tone: 'good', width: 3.5, show: step >= 2 },
                  { from: b1, to: b2, tone: 'good', width: 3.5, show: step >= 2 },
                  { from: m1, to: m2, tone: 'accent', dashed: true, show: step >= 3 },
                ]}
                labels={[
                  { at: [-3.2, -6.4], text: 'c = 31', tone: 'good', size: 26, show: step >= 2 },
                  { at: [7.4, 2.4], text: 'c = −19', tone: 'good', size: 26, show: step >= 2 },
                ]}
                points={[
                  { at: O, tone: 'primary', r: 5 },
                  { at: foot(O, 3, 4, 31), tone: 'good', show: step >= 2 },
                  { at: T, tone: 'good', show: step >= 2 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>מתי <Tex>3x + 4y + c = 0</Tex> משיק?</span> },
                { step: 1, tex: 'd = \\dfrac{|c - 6|}{5} = 5', tone: 'key' },
                { step: 2, tex: 'c - 6 = \\pm 25 \\;\\Rightarrow\\; c = 31,\\ \\ c = -19', tone: 'good' },
                { step: 3, node: <span><Tex>{'-19 < c < 31'}</Tex>: חותך</span> },
                { step: 4, node: <span>אפשר גם דיסקרימיננטה, אבל במעגל המרחק קצר יותר</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'שאלה מלאה. נתונות הנקודות',
      title: 'שאלה מלאה',
      steps: ['סעיף א: הראו', 'סעיף ב: חשבו', 'סעיף ג: מצאו'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...TRI}
              ariaLabel="המשולש ABC"
              polygons={[{ points: [A, B, C], tone: 'primary', fill: true }]}
              points={[
                { at: A, label: 'A', place: 'w' },
                { at: B, label: 'B', place: 'ne' },
                { at: C, label: 'C', place: 'e' },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: 'A(1,\\,2),\\ B(7,\\,10),\\ C(9,\\,-4)', tone: 'key' },
              { step: 1, node: <span>סעיף א: הראו שהמשולש ישר-זווית</span> },
              { step: 2, node: <span>סעיף ב: שטח המשולש</span> },
              { step: 3, node: <span>סעיף ג: המעגל החוסם, והמשיק לו ב-<Tex>A</Tex></span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף א. ישר-זווית',
      title: 'סעיף א: זווית ישרה',
      steps: ['שיפוע AB כבר יש לנו', 'שיפוע AC: מינוס 4', 'ו-4 שלישים כפול מינוס 3 רבעים', 'אז AB ניצב ל-AC'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...TRI}
              ariaLabel="AB ניצב ל-AC, הזווית הישרה ב-A"
              polygons={[{ points: [A, B, C], tone: 'primary', fill: true, width: 1.5 }]}
              segments={[
                { from: A, to: B, tone: 'primary', width: 4.5, show: step >= 1 },
                { from: A, to: C, tone: 'accent', width: 4.5, show: step >= 2 },
              ]}
              angles={[{ vertex: A, from: B, to: C, right: true, tone: 'good', show: step >= 4 }]}
              points={[
                { at: A, label: 'A', place: 'w' },
                { at: B, label: 'B', place: 'ne' },
                { at: C, label: 'C', place: 'e' },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, tex: 'm_{AB} = \\tfrac43' },
              { step: 2, tex: 'm_{AC} = \\dfrac{-4 - 2}{9 - 1} = -\\dfrac34' },
              { step: 3, tex: '\\tfrac43 \\cdot \\left(-\\tfrac34\\right) = -1', tone: 'key' },
              { step: 4, tex: 'AB \\perp AC,\\quad \\angle A = 90^\\circ', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ב. שטח.',
      title: 'סעיף ב: שטח',
      steps: ['אפשר פשוט חצי כפול AB', 'AB שווה 10. AC', 'השטח הוא חצי כפול 10', 'ובלי זווית ישרה'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...TRI}
              ariaLabel="שטח המשולש: חצי כפול 10 כפול 10"
              polygons={[{ points: [A, B, C], tone: step >= 3 ? 'good' : 'primary', fill: true }]}
              segments={[
                { from: A, to: B, tone: 'primary', width: 4, label: step >= 2 ? { text: '10', dx: -24, dy: 0 } : undefined },
                { from: A, to: C, tone: 'accent', width: 4, label: step >= 2 ? { text: '10', dx: -10, dy: 30 } : undefined },
              ]}
              angles={[{ vertex: A, from: B, to: C, right: true, tone: 'good' }]}
              points={[
                { at: A, label: 'A', place: 'w' },
                { at: B, label: 'B', place: 'ne' },
                { at: C, label: 'C', place: 'e' },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, tex: 'S = \\tfrac12 \\cdot AB \\cdot AC' },
              { step: 2, tex: 'AC = \\sqrt{8^2 + 6^2} = 10' },
              { step: 3, tex: 'S = \\tfrac12 \\cdot 10 \\cdot 10 = 50', tone: 'good' },
              { step: 4, node: <span>בלי זווית ישרה: הגובה הוא המרחק של <Tex>C</Tex> מהישר <Tex>AB</Tex></span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ג. מעגל חוסם',
      title: 'סעיף ג: המעגל החוסם',
      steps: ['יש משפט מהגאומטריה', 'אז המרכז הוא אמצע BC', 'הרדיוס הוא המרחק מהמרכז ל-A', 'המעגל: x פחות 8 בריבוע', 'ובדיקה עם B, 7 פסיק 10'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...TRI}
              ariaLabel="היתר BC הוא קוטר המעגל החוסם, המרכז 8 פסיק 3"
              polygons={[{ points: [A, B, C], tone: 'primary', fill: true, width: 1.5 }]}
              curves={[{ param: circum, t: [0, 2 * Math.PI], tone: 'good', show: step >= 3, progress: step === 3 ? ramp(stepTime, 1.8, 0.3, reduced) : 1 }]}
              segments={[
                { from: B, to: C, tone: 'accent', width: 4.5, show: step >= 1 },
                { from: OC, to: A, tone: 'good', width: 3, dashed: true, show: step >= 3, label: { text: '√50', dx: 0, dy: -12 } },
                { from: OC, to: B, tone: 'good', width: 3, dashed: true, show: step >= 5 },
              ]}
              points={[
                { at: A, label: 'A', place: 'w' },
                { at: B, label: 'B', place: 'nw' },
                { at: C, label: 'C', place: 'sw' },
                { at: OC, label: 'O', place: 'e', tone: 'accent', show: step >= 2 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>במשולש ישר-זווית היתר הוא קוטר</span>, tone: 'key' },
              { step: 2, tex: 'O = \\left(\\tfrac{7 + 9}{2},\\ \\tfrac{10 - 4}{2}\\right) = (8,\\,3)' },
              { step: 3, tex: 'R = OA = \\sqrt{7^2 + 1^2} = \\sqrt{50}' },
              { step: 4, tex: '(x - 8)^2 + (y - 3)^2 = 50', tone: 'key' },
              { step: 5, tex: 'B:\\ 1 + 49 = 50\\ \\checkmark', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ועכשיו המשיק ב-A.',
      title: 'המשיק ב-A',
      steps: ['שיפוע הרדיוס מהמרכז 8 פסיק 3', 'המשיק ניצב, שיפוע מינוס 7.', 'y פחות 2 שווה מינוס 7'],
      render: ({ step, stepTime, reduced }) => {
        const [far1, far2] = along(A, [1, -7], 8);
        const t1 = clip(TRI, [A, far1])[1];
        const t2 = clip(TRI, [A, far2])[1];
        const grow = step === 2 ? ramp(stepTime, 1.2, 0, reduced) : step > 2 ? 1 : 0;
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...TRI}
                ariaLabel="המשיק ב-A ניצב לרדיוס OA, שיפועו מינוס 7"
                curves={[{ param: circum, t: [0, 2 * Math.PI], tone: 'primary' }]}
                polygons={[{ points: [A, B, C], tone: 'muted', width: 1.5 }]}
                segments={[
                  { from: OC, to: A, tone: 'accent', width: 3.5 },
                  { from: A, to: t1, tone: 'good', width: 3.5, progress: grow, show: step >= 2 },
                  { from: A, to: t2, tone: 'good', width: 3.5, progress: grow, show: step >= 2 },
                ]}
                angles={[{ vertex: A, from: OC, to: t2, right: true, tone: 'good', show: grow > 0.6 }]}
                points={[
                  { at: A, label: 'A', place: 'w' },
                  { at: OC, label: 'O', place: 'e', tone: 'accent' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'm_{OA} = \\dfrac{2 - 3}{1 - 8} = \\dfrac{-1}{-7} = \\dfrac17' },
                { step: 2, tex: 'm_{\\text{t}} = -7', tone: 'key' },
                { step: 3, tex: 'y - 2 = -7\\,(x - 1)' },
                { step: 3, tex: 'y = -7x + 9', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אחת: נוסחת המרחק מישר',
      title: 'טעויות נפוצות',
      steps: ['שתיים: סימני המרכז.', 'שלוש: בהשלמת ריבוע', 'ארבע: שיפוע ניצב', 'ומקרה קצה: רדיוס אנכי'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2} stack>
            <Mistake show current={step === 0} wrong="y = mx + b" right="Ax + By + C = 0" note="נוסחת המרחק רק מהצורה הכללית, עם ערך מוחלט" />
            <Mistake show={step >= 1} current={step === 1} wrong="(x + 3)^2 \Rightarrow a = 3" right="a = -3" note="והרדיוס הוא שורש האגף הימני" />
            <Mistake show={step >= 2} current={step === 2} wrong="(x - 2)^2 + \dots = 12" right="= 12 + 4 + 9" note="מוסיפים לשני האגפים, ובודקים שהאגף הימני חיובי" />
            <Mistake show={step >= 3} current={step === 3} wrong="m_\perp = \tfrac{1}{m}" right="m_\perp = -\tfrac{1}{m}" note="גם הופכי וגם נגדי" />
          </Cards>
          <Tag show={step >= 4} tone="warn">
            מקרה קצה: רדיוס אנכי ← משיק אופקי, ולהפך
          </Tag>
        </div>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['מרחק זה פיתגורס', 'ישר: שיפוע ונקודה', 'מרחק נקודה מישר רק', 'מעגל: משלימים לריבוע', 'משיק ניצב לרדיוס', 'ובתת-פרק הבא: אליפסה.'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3}>
            <InfoCard show={step >= 1} current={step === 1} title="נקודות">
              <Tex>{'d = \\sqrt{\\Delta x^2 + \\Delta y^2}'}</Tex>
              <span className="vz-note">אמצע: ממוצע. חלוקה: משקלים הפוכים</span>
            </InfoCard>
            <InfoCard show={step >= 2} current={step === 2} title="ישר">
              <span style={{ fontSize: '0.85em', whiteSpace: 'nowrap' }}>
                <Tex>{'y - y_1 = m(x - x_1)'}</Tex>
              </span>
              <Tex>{'m_1 m_2 = -1'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} current={step === 3} title="מרחק מישר">
              <Tex>{'\\dfrac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 4} current={step === 4} title="מעגל">
              <span>משלימים לריבוע</span>
              <Tex>{'R^2 > 0'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 5} current={step === 5} title="משיק ומצב הדדי">
              <span>משיק ⟂ רדיוס</span>
              <Tex>{'d \\lessgtr R'}</Tex>
            </InfoCard>
          </Cards>
          <Tag show={step >= 6}>הבא: 8ב · אליפסה</Tag>
        </div>
      ),
    },
  ],
};

/** Foot of the perpendicular from O to the line 3x + 4y + c = 0 at distance d, on the upper-right side. */
function lerpFoot(d: number): XY {
  return [O[0] + (3 / 5) * d, O[1] + (4 / 5) * d];
}

export default visuals;
