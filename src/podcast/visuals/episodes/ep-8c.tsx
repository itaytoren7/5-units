import { Cards, InfoCard, Ledger, Mistake, Split, Tag, Tex, ramp } from '../kit';
import { Plot } from '../plot';
import type { EpisodeVisuals } from '../types';
import { StatusList, along, cycle, ellipseAt, lerp, parabolaAt, segIn, short, type Plane, type XY } from '../widgets/analytic';

/* 8ג · פרבולה. Each scene starts on the caption sentence in `at`. */

/** y² = 8x: p = 4, focus (2, 0), directrix x = −2. Drawn sideways, parametrised by y. */
const par = parabolaAt(4);
const F: XY = [2, 0];
const A: XY = [2, 4];
const B: XY = [8, 8];
const C: XY = [0.5, -2];

/** Near the vertex: A(2, 4), the focus and the directrix. */
const PA: Plane = { x: [-3.5, 7], y: [-6.2, 6.2], equal: true, width: 500, height: 590, size: 30 };
/** Wider: B(8, 8), the focal chords. */
const PB: Plane = { x: [-3.5, 13], y: [-10.5, 10.5], equal: true, width: 440, height: 560, size: 30 };

const curveA = { param: par, t: [-7.5, 7.5] as [number, number] };
const curveB = { param: par, t: [-10.5, 10.5] as [number, number] };

/** The directrix x = −2 across the whole plane. */
const directrix = (plane: Plane, show = true) => ({ from: [-2, plane.y[0]] as XY, to: [-2, plane.y[1]] as XY, tone: 'muted' as const, dashed: true, width: 2.5, show });

/** Where y = x + k meets y² = 8x: x² + (2k − 8)x + k² = 0. */
function meet(k: number): XY[] {
  const disc = 64 - 32 * k;
  if (disc < -1e-9) return [];
  const root = Math.sqrt(Math.max(0, disc));
  const xs = disc < 1e-6 ? [4 - k] : [(8 - 2 * k - root) / 2, (8 - 2 * k + root) / 2];
  return xs.map((x) => [x, x + k]);
}

/** The focal chord y = x − 2: x² − 12x + 4 = 0, x = 6 ± √32. */
const R32 = Math.sqrt(32);
const P1: XY = [6 - R32, 4 - R32];
const P2: XY = [6 + R32, 4 + R32];

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'פרבולה. אבל את זה אני מכיר',
      title: 'פרבולה, מזווית אחרת',
      steps: ['זאת אותה צורה, אבל כאן', 'ושימו לב, הפרבולה חזרה', 'אם למדתם מחומר'],
      render: ({ step, stepTime, reduced }) => {
        // The familiar y = x²/8 turns a quarter turn and lies down as x = y²/8.
        const turn = step === 0 ? 0 : step === 1 ? ramp(stepTime, 1.8, 0.4, reduced) : 1;
        const th = (-Math.PI / 2) * turn;
        const rotated = (u: number): XY => {
          const x = u;
          const y = (u * u) / 8;
          return [x * Math.cos(th) - y * Math.sin(th), x * Math.sin(th) + y * Math.cos(th)];
        };
        return (
          <Split
            ratio="even"
            visual={
              <Plot
                x={[-6, 6]}
                y={[-5, 5]}
                equal
                width={600}
                height={500}
                size={30}
                ariaLabel="הפרבולה מחדו״א מסתובבת ונשכבת על הצד"
                curves={[{ param: rotated, t: [-7, 7], tone: turn >= 1 ? 'primary' : 'accent', width: 3.5 }]}
                labels={[
                  { at: [-3.4, 4.3], text: 'y = ax²', tone: 'accent', show: turn < 0.5 },
                  { at: [-3.4, 4.3], text: 'y² = 2px', tone: 'primary', show: turn >= 0.5 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>בחדו״א: גרף של פונקציה</span> },
                { step: 1, node: <span>כאן: מקום גאומטרי, והיא שוכבת</span>, tone: 'key' },
              ]}
            />
            <Tag show={step >= 2} tone="warn">
              חזרה למיקוד 2027 בשאלון 572
            </Tag>
            <Tag show={step >= 3} tone="bad">
              למדתם מחומר ישן? אל תדלגו
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'ואיפה היא בבחינה?',
      title: 'איפה זה בבגרות',
      steps: ['בשאלה 1, יחד עם', 'לרוב אליפסה או פרבולה'],
      render: ({ step }) => (
        <Split
          ratio="even"
          visual={
            <Plot
              x={[-7, 7]}
              y={[-4, 4]}
              equal
              width={600}
              height={343}
              size={30}
              axes={false}
              ariaLabel="אליפסה או פרבולה"
              curves={[
                { param: ellipseAt(2.6, 1.8, -3.6, 0), t: [0, 2 * Math.PI], tone: 'accent', show: step >= 2 },
                { param: (y: number): XY => [1.6 + (y * y) / 4, y], t: [-4, 4], tone: 'primary', show: step >= 2 },
              ]}
              labels={[{ at: [0.2, -0.3], text: 'או', tone: 'text', show: step >= 2 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>שאלה 1 בשאלון 572, יחד עם ישרים ומעגל</span> },
              { step: 2, node: <span>לרוב אליפסה או פרבולה, אחת מהן</span>, tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'אז מה ההגדרה?',
      title: 'ההגדרה: מוקד ומדריך',
      steps: ['הפרבולה היא כל הנקודות', 'במצב הקנוני המוקד', 'הקודקוד בראשית'],
      render: ({ step, time, reduced }) => {
        // A point runs along the parabola; its distance to the focus and to the directrix stay equal.
        const y = reduced ? 3.5 : 4.6 * Math.sin(0.6 * time + 0.8);
        const P = par(y);
        const D: XY = [-2, y];
        const d = short(P[0] + 2, 1);
        const live = step >= 1;
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...PA}
                ariaLabel="נקודה נעה על הפרבולה; המרחק שלה מהמוקד שווה למרחק מהמדריך"
                curves={[{ ...curveA, tone: 'primary' }]}
                segments={[
                  directrix(PA),
                  { from: [0, 0], to: [7, 0], tone: 'primary', width: 5, show: step >= 3 },
                  { from: P, to: F, tone: 'accent', width: 3.5, show: live, label: { text: d, dx: 18, dy: -6 } },
                  { from: P, to: D, tone: 'good', width: 3.5, show: live, label: { text: d, dy: -12 } },
                ]}
                points={[
                  { at: F, label: step >= 2 ? '(p/2, 0)' : 'F', place: 's', tone: 'accent' },
                  { at: P, label: 'P', place: 'e', tone: 'primary', r: 6, show: live },
                  { at: D, tone: 'good', show: live },
                  { at: [0, 0], label: 'קודקוד', place: 'sw', show: step >= 3 },
                ]}
                labels={[{ at: [-1.85, 5.7], text: 'מדריך', tone: 'muted', size: 24, anchor: 'start' }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'PF = d(P,\\ \\ell)', tone: 'key' },
                { step: 1, node: <span>מרחק מהמוקד = מרחק מהמדריך</span> },
                { step: 2, node: <span>מוקד <Tex>{'\\left(\\tfrac p2,\\ 0\\right)'}</Tex>, מדריך <Tex>{'x = -\\tfrac p2'}</Tex></span> },
                { step: 3, node: <span>קודקוד בראשית, ציר הסימטריה הוא ציר <Tex>x</Tex></span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואיך מגיעים מזה למשוואה?',
      title: 'מההגדרה למשוואה',
      steps: ['נקודה כללית x פסיק y.', 'המרחק מהמוקד: שורש', 'המרחק מהמדריך: x ועוד p חצי.', 'משווים ומעלים בריבוע.', 'ה-x בריבוע וה-p בריבוע'],
      render: ({ step }) => {
        const P = par(5);
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...PA}
                ariaLabel="נקודה כללית על הפרבולה, מרחקה מהמוקד ומהמדריך"
                curves={[{ ...curveA, tone: 'primary' }]}
                segments={[
                  directrix(PA),
                  { from: P, to: F, tone: 'accent', width: 3.5, show: step >= 2, label: { text: 'PF', dx: 26, dy: 6 } },
                  { from: P, to: [-2, 5], tone: 'good', width: 3.5, show: step >= 3, label: { text: 'x + p/2', dy: -12 } },
                ]}
                points={[
                  { at: F, label: 'F', place: 's', tone: 'accent' },
                  { at: P, label: '(x, y)', place: 'se', tone: 'primary', show: step >= 1 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, tex: 'P(x,\\ y)' },
                { step: 2, tex: 'PF = \\sqrt{\\left(x - \\tfrac p2\\right)^2 + y^2}' },
                { step: 3, tex: 'd = x + \\tfrac p2' },
                { step: 4, tex: '\\left(x - \\tfrac p2\\right)^2 + y^2 = \\left(x + \\tfrac p2\\right)^2' },
                { step: 5, tex: '-px + y^2 = px' },
                { step: 5, tex: 'y^2 = 2px', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אז בפרבולה y בריבוע שווה 8x, p שווה 4?',
      title: 'y² = 8x: מוקד ומדריך',
      steps: ['נכון, 2p שווה 8', 'המוקד הוא p חצי פסיק 0', 'הטעות הכי נפוצה'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PA}
              ticks={{ x: [2, 4] }}
              ariaLabel="המוקד ב-2 פסיק 0, לא ב-4 פסיק 0; המדריך x שווה מינוס 2"
              curves={[{ ...curveA, tone: 'primary' }]}
              segments={[directrix(PA, step >= 2)]}
              points={[
                { at: F, label: 'F', place: 'n', tone: 'good', r: 7, show: step >= 2 },
                { at: [4, 0], label: '✗', place: 'n', tone: 'bad', r: 7, show: step >= 3 },
              ]}
              labels={[{ at: [-1.85, 5.7], text: 'x = −2', tone: 'muted', size: 24, anchor: 'start', show: step >= 2 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'y^2 = 8x' },
              { step: 1, tex: '2p = 8 \\Rightarrow p = 4' },
              { step: 2, tex: 'F(2,\\ 0),\\quad x = -2', tone: 'good' },
            ]}
          />
          <Tag show={step >= 3} tone="bad">
            הטעות הנפוצה: מוקד ב-<Tex>(4,\ 0)</Tex>. תמיד <Tex>{'\\tfrac p2'}</Tex>
          </Tag>
        </Split>
      ),
    },
    {
      at: 'בוא נבדוק על נקודה.',
      title: 'בדיקה על (2, 4)',
      steps: ['2 פסיק 4 על הפרבולה', 'המרחק שלה מהמוקד 2 פסיק 0 הוא 4', 'המרחק מהמדריך x שווה מינוס 2'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PA}
              ariaLabel="מהנקודה 2 פסיק 4: 4 למוקד ו-4 למדריך"
              curves={[{ ...curveA, tone: 'primary' }]}
              segments={[
                directrix(PA),
                { from: A, to: F, tone: 'accent', width: 3.5, show: step >= 2, label: { text: '4', dx: 16, dy: 6 } },
                { from: A, to: [-2, 4], tone: 'good', width: 3.5, show: step >= 3, label: { text: '4', dy: -12 } },
              ]}
              points={[
                { at: F, label: 'F', place: 's', tone: 'accent' },
                { at: A, label: '(2, 4)', place: 'e', tone: 'primary', show: step >= 1 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: '4^2 = 16 = 8\\cdot 2\\ \\checkmark' },
              { step: 2, tex: 'AF = 4' },
              { step: 3, tex: 'd = 2 + 2 = 4' },
            ]}
          />
          <Tag show={step >= 3} tone="good">
            שווים: ההגדרה עובדת
          </Tag>
        </Split>
      ),
    },
    {
      at: 'יש לזה שימוש פרקטי',
      title: 'מרחק מהמוקד בלי שורשים',
      steps: ['שימוש גדול. המרחק של נקודה', 'בלי שורשים. ב-y בריבוע', 'בוא נבדוק. y בריבוע שווה 64', 'המרחק ל-2 פסיק 0: הפרשים 6 ו-8'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PB}
              ariaLabel="מהנקודה 8 פסיק 8: 10 למדריך ו-10 למוקד"
              curves={[{ ...curveB, tone: 'primary' }]}
              polygons={[{ points: [F, [8, 0], B], tone: 'accent', fill: true, width: 0, show: step >= 4 }]}
              segments={[
                directrix(PB),
                { from: B, to: [-2, 8], tone: 'good', width: 3.5, show: step >= 2, label: { text: '8 + 2', dy: -12 } },
                { from: F, to: [8, 0], tone: 'muted', dashed: true, show: step >= 4, label: { text: '6', dy: 26 } },
                { from: [8, 0], to: B, tone: 'muted', dashed: true, show: step >= 4, label: { text: '8', dx: 16, dy: 6 } },
                { from: B, to: F, tone: 'accent', width: 3.5, show: step >= 4, label: { text: '10', dx: -20, dy: -4 } },
              ]}
              points={[
                { at: F, label: 'F', place: 's', tone: 'accent' },
                { at: B, label: '(8, 8)', place: 'e', tone: 'primary', show: step >= 2 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'PF = x_0 + \\tfrac p2', tone: 'key' },
              { step: 2, tex: 'x_0 = 8:\\quad PF = 8 + 2 = 10' },
              { step: 3, tex: 'y^2 = 64:\\quad (8,\\ 8)' },
              { step: 4, tex: '\\sqrt{6^2 + 8^2} = 10\\ \\checkmark', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ועכשיו הפוך: הפרבולה y בריבוע שווה 2px',
      title: 'הפוך: מוצאים את p',
      steps: ['מה p? 3 ועוד p חצי'],
      render: ({ step }) => {
        const Q: XY = [3, Math.sqrt(24)];
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...PA}
                ticks={{ x: [3] }}
                ariaLabel="הנקודה עם x שווה 3 במרחק 5 מהמוקד ומהמדריך"
                curves={[{ ...curveA, tone: step >= 1 ? 'primary' : 'muted', dashed: step < 1 }]}
                segments={[
                  directrix(PA, step >= 1),
                  { from: Q, to: F, tone: 'accent', width: 3.5, label: { text: '5', dx: 18, dy: 4 } },
                  { from: Q, to: [-2, Q[1]], tone: 'good', width: 3.5, show: step >= 1, label: { text: '3 + p/2', dy: -12 } },
                ]}
                points={[
                  { at: F, label: 'F', place: 's', tone: 'accent' },
                  { at: Q, tone: 'primary' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: 'y^2 = 2px,\\quad x_0 = 3,\\quad PF = 5' },
                { step: 1, tex: '3 + \\tfrac p2 = 5' },
                { step: 1, tex: '\\tfrac p2 = 2 \\Rightarrow p = 4', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'משיק. במעגל השתמשנו בניצבות',
      title: 'משיק בנקודה',
      steps: ['פה יש נוסחה', 'למשל ב-y בריבוע שווה 8x', 'מחלקים ב-4: y שווה x ועוד 2.'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PA}
              ariaLabel="המשיק y שווה x ועוד 2 בנקודה 2 פסיק 4"
              curves={[{ ...curveA, tone: 'primary' }]}
              segments={[{ ...segIn(PA, along(A, [1, 1], 12)), tone: 'good', width: 3.5, show: step >= 3, progress: step === 3 ? ramp(stepTime, 1.2, 0, reduced) : 1 }]}
              points={[{ at: A, label: '(2, 4)', place: 'se', tone: 'primary', show: step >= 2 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'y\\,y_0 = p\\,(x + x_0)', tone: 'key' },
              { step: 1, node: <span>בדף הנוסחאות</span> },
              { step: 2, tex: 'p = 4,\\ (2,\\,4):\\quad 4y = 4\\,(x + 2)' },
              { step: 3, tex: 'y = x + 2', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'איך אני יודע שזה באמת משיק',
      title: 'משיק, או סתם ישר?',
      steps: ['שאלה מצוינת, ואפשר', 'מציבים y שווה x ועוד 2', 'פותחים: x בריבוע ועוד 4x', 'זה x פחות 2 בריבוע, שורש כפול.'],
      render: ({ step, stepTime, reduced }) => {
        // A line through A turns from slope 2 to slope 1; its second meeting point slides into A.
        const m = step === 0 ? 2 : step === 1 ? lerp(2, 1, ramp(stepTime, 2.4, 0.4, reduced)) : 1;
        const y2 = (8 - 4 * m) / m; // the other root of m·y² − 8y + 32 − 16m = 0
        const other = par(y2);
        const tangent = m < 1.001;
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...PA}
                ariaLabel="ישר דרך הנקודה 2 פסיק 4 מסתובב עד שנקודת החיתוך השנייה מתלכדת איתה"
                curves={[{ ...curveA, tone: 'primary' }]}
                segments={[{ ...segIn(PA, along(A, [1, m], 12)), tone: tangent ? 'good' : 'bad', width: 3.5 }]}
                points={[
                  { at: A, label: 'A', place: 'nw', tone: tangent ? 'good' : 'primary' },
                  { at: other, tone: 'bad', show: !tangent },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 0, node: <span>ישר דרך A יכול לחתוך שוב</span>, tone: 'bad' },
                { step: 2, tex: '(x + 2)^2 = 8x' },
                { step: 3, tex: 'x^2 + 4x + 4 - 8x = 0' },
                { step: 3, tex: 'x^2 - 4x + 4 = 0' },
                { step: 4, tex: '(x - 2)^2 = 0', tone: 'key' },
                { step: 4, node: <span>נקודה משותפת אחת: משיק</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ושימו לב, שיפוע המשיק יצא 1.',
      title: 'שיפוע המשיק',
      steps: ['יש לזה נוסחה?', 'מהנוסחה: השיפוע הוא p חלקי y0.', 'פה 4 חלקי 4, 1.', 'בנקודה 8 פסיק 8 הוא 4 חלקי 8', 'ככל שעולים על הפרבולה'],
      render: ({ step, time, reduced }) => {
        const moving = step >= 5;
        const y0 = reduced ? 6 : 1.5 + 7 * (0.5 - 0.5 * Math.cos(0.7 * time));
        const P0 = par(y0);
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...PB}
                ariaLabel="המשיק נהיה שטוח יותר ככל שעולים על הפרבולה"
                curves={[{ ...curveB, tone: 'primary' }]}
                segments={[
                  { ...segIn(PB, along(A, [4, 4], 6)), tone: 'good', width: 3, show: step >= 3 && !moving },
                  { ...segIn(PB, along(B, [8, 4], 6)), tone: 'accent', width: 3, show: step >= 4 && !moving },
                  { ...segIn(PB, along(P0, [y0, 4], 7)), tone: 'good', width: 3.5, show: moving },
                ]}
                points={[
                  { at: A, label: 'm = 1', place: 'nw', tone: 'good', show: step >= 3 && !moving },
                  { at: B, label: 'm = ½', place: 'nw', tone: 'accent', show: step >= 4 && !moving },
                  { at: P0, label: `m = ${short(4 / y0)}`, place: 'nw', tone: 'good', show: moving },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>שיפוע המשיק ב-<Tex>(2,\ 4)</Tex>: 1</span> },
                { step: 2, tex: 'm = \\dfrac{p}{y_0}', tone: 'key' },
                { step: 3, tex: '(2,\\,4):\\ m = \\tfrac44 = 1' },
                { step: 4, tex: '(8,\\,8):\\ m = \\tfrac48 = \\tfrac12' },
                { step: 5, node: <span>עולים על הפרבולה: המשיק שטוח יותר</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומצב הדדי כללי, כמו באליפסה?',
      title: 'ישר מול פרבולה',
      steps: ['אותו רעיון. ניקח', 'מציבים: x ועוד k בריבוע', 'x בריבוע ועוד 2kx', 'דיסקרימיננטה: 2k פחות 8', 'זה 4k בריבוע פחות 32k'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PB}
              ariaLabel="הפרבולה ומשפחת ישרים בשיפוע 1"
              curves={[{ ...curveB, tone: 'primary' }]}
              segments={[-4, -1, 2, 5].map((k) => ({ ...segIn(PB, along([-k / 2, k / 2], [1, 1], 30)), tone: 'muted' as const, dashed: true, show: step >= 1 }))}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, tex: 'y^2 = 8x,\\quad y = x + k' },
              { step: 2, tex: '(x + k)^2 = 8x' },
              { step: 3, tex: 'x^2 + (2k - 8)\\,x + k^2 = 0' },
              { step: 4, tex: '\\Delta = (2k - 8)^2 - 4k^2' },
              { step: 5, tex: '\\Delta = 64 - 32k', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'אז משיק כש-k שווה 2',
      title: 'לאילו k הישר משיק',
      steps: ['חותך בשתי נקודות כש-k קטן מ-2'],
      render: ({ step, time, reduced }) => {
        const k = reduced ? 2 : cycle(time, [-0.5, 2, 4], 1.7, 0.9).value;
        const state = Math.abs(k - 2) < 0.02 ? 'tangent' : k < 2 ? 'cut' : 'apart';
        const hits = state === 'apart' ? [] : meet(state === 'tangent' ? 2 : k);
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...PB}
                ariaLabel="ישר בשיפוע 1 זז: חותך כש-k קטן מ-2, משיק ב-k שווה 2, ולא נפגש מעל"
                curves={[{ ...curveB, tone: 'primary' }]}
                segments={[{ ...segIn(PB, along([-k / 2, k / 2], [1, 1], 30)), tone: state === 'tangent' ? 'good' : state === 'cut' ? 'accent' : 'bad', width: 3.5 }]}
                points={hits.map((at) => ({ at, tone: state === 'tangent' ? ('good' as const) : ('accent' as const) }))}
                labels={[{ at: [0.4, -9.6], text: `k = ${short(k, 1)}`, tone: 'text', anchor: 'start' }]}
              />
            }
          >
            <Ledger step={step} keep={2} lines={[{ step: 0, tex: '64 - 32k = 0 \\iff k = 2', tone: 'good' }, { step: 0, node: <span>בדיוק המשיק <Tex>y = x + 2</Tex></span> }]} />
            <StatusList
              current={state}
              rows={[
                { key: 'cut', show: step >= 1, tone: 'key', tex: 'k < 2', text: 'שתי נקודות' },
                { key: 'tangent', tone: 'good', tex: 'k = 2', text: 'משיק' },
                { key: 'apart', show: step >= 1, tone: 'bad', tex: 'k > 2', text: 'לא נפגשים' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'והערה חשובה: ישר אופקי',
      title: 'ישר אופקי אינו משיק',
      steps: ['הוא מקביל לציר הסימטריה', 'הדיסקרימיננטה עובדת רק'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PA}
              ariaLabel="הישר y שווה 3 פוגש את הפרבולה פעם אחת ונכנס פנימה"
              curves={[{ ...curveA, tone: 'primary' }]}
              segments={[
                { from: [0, 0], to: [7, 0], tone: 'muted', width: 5, show: step >= 1 },
                { from: [-3.5, 3], to: [7, 3], tone: 'bad', width: 3.5, arrow: true },
              ]}
              points={[{ at: [9 / 8, 3], label: '(9/8, 3)', place: 'nw', tone: 'bad' }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'y = 3:\\quad 9 = 8x,\\ x = \\tfrac98' },
              { step: 0, node: <span>נקודה משותפת אחת, ובכל זאת לא משיק</span>, tone: 'bad' },
              { step: 1, node: <span>מקביל לציר הסימטריה ונכנס פנימה</span> },
              { step: 2, node: <span><Tex>{'\\Delta'}</Tex> רק כשהמשוואה באמת ריבועית</span>, tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומה עם מיתר דרך המוקד?',
      title: 'מיתר דרך המוקד',
      steps: ['יש. ישר דרך המוקד 2 פסיק 0', 'מציבים: x פחות 2 בריבוע', 'השורשים לא יפים', 'אבל אורך המיתר הוא סכום', 'אז האורך הוא x1 ועוד x2 ועוד 4', 'אורך המיתר 16'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PB}
              ariaLabel="מיתר דרך המוקד: כל קטע שווה למרחק מהמדריך, ביחד 16"
              curves={[{ ...curveB, tone: 'primary' }]}
              segments={[
                directrix(PB),
                { from: P1, to: P2, tone: 'text', width: 3.5, show: step >= 1, progress: step === 1 ? ramp(stepTime, 1.2, 0, reduced) : 1, label: step >= 6 ? { text: '16', dx: -22, dy: -8 } : undefined },
                { from: P1, to: [-2, P1[1]], tone: 'accent', width: 3, dashed: true, show: step >= 4, label: { text: 'x₁ + 2', dy: 40 } },
                { from: P2, to: [-2, P2[1]], tone: 'good', width: 3, dashed: true, show: step >= 4, label: { text: 'x₂ + 2', dy: -12 } },
              ]}
              points={[
                { at: F, label: 'F', place: 'se', tone: 'accent' },
                { at: P1, tone: 'accent', show: step >= 3 },
                { at: P2, tone: 'good', show: step >= 3 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'y = x - 2' },
              { step: 2, tex: 'x^2 - 12x + 4 = 0' },
              { step: 3, tex: 'x = 6 \\pm \\sqrt{32}' },
              { step: 4, tex: 'P_1P_2 = P_1F + FP_2' },
              { step: 4, tex: '= (x_1 + 2) + (x_2 + 2)' },
              { step: 5, tex: 'x_1 + x_2 = 12' },
              { step: 6, tex: 'P_1P_2 = 12 + 4 = 16', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומקום גאומטרי.',
      title: 'מקום גאומטרי',
      steps: ['איך מזהים שיצאה פרבולה?', 'כשהתנאי הוא', 'דוגמה: מרכז של מעגל'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PA}
              ariaLabel="הנקודה 2 פסיק 0 והישר x שווה מינוס 2; מעגל אחד שעובר בנקודה ומשיק לישר"
              curves={[{ param: ellipseAt(4, 4, 2, 4), t: [0, 2 * Math.PI], tone: 'muted', show: step >= 3 }]}
              segments={[{ from: [-2, PA.y[0]], to: [-2, PA.y[1]], tone: 'accent', width: 3, show: step >= 3 }]}
              points={[
                { at: F, label: '(2, 0)', place: 'se', tone: 'accent', show: step >= 3 },
                { at: [2, 4], label: '?', place: 'ne', tone: 'primary', show: step >= 3 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>איך מזהים שיצאה פרבולה?</span> },
              { step: 2, node: <span>מרחק מנקודה = מרחק מישר</span>, tone: 'key' },
              { step: 3, node: <span>מרכז מעגל שעובר דרך <Tex>(2,\ 0)</Tex> ומשיק ל-<Tex>{'{x = -2}'}</Tex></span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'המרחק מהמרכז לנקודה 2 פסיק 0 הוא הרדיוס.',
      title: 'המרכזים יוצרים פרבולה',
      steps: ['והמרחק מהמרכז לישר', 'אז המרכז שווה מרחק', 'זאת בדיוק פרבולה עם מוקד', 'ובבגרות כותבים גם את החישוב'],
      render: ({ step, time, reduced }) => {
        // Every such circle: its centre is as far from (2, 0) as from the line, so the centres trace y² = 8x.
        const y = reduced ? 3 : 3.2 * Math.sin(0.5 * time + 0.6);
        const center = par(y);
        const r = center[0] + 2;
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...PA}
                ariaLabel="מעגלים שעוברים בנקודה 2 פסיק 0 ומשיקים לישר; המרכזים על הפרבולה y בריבוע שווה 8x"
                curves={[
                  { ...curveA, tone: 'good', dashed: true, show: step >= 3 },
                  { param: ellipseAt(r, r, center[0], center[1]), t: [0, 2 * Math.PI], tone: 'muted' },
                ]}
                segments={[
                  { from: [-2, PA.y[0]], to: [-2, PA.y[1]], tone: 'accent', width: 3 },
                  { from: center, to: F, tone: 'primary', width: 3.5, label: { text: 'R', dx: 16, dy: 0 } },
                  { from: center, to: [-2, center[1]], tone: 'primary', width: 3.5, show: step >= 1, label: { text: 'R', dy: -12 } },
                ]}
                points={[
                  { at: F, label: '(2, 0)', place: 'se', tone: 'accent' },
                  { at: center, tone: 'primary', r: 6 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>עד הנקודה: הרדיוס</span> },
                { step: 1, node: <span>עד הישר: גם הרדיוס, כי הוא משיק</span> },
                { step: 2, node: <span>המרכז שווה מרחק מהנקודה ומהישר</span>, tone: 'key' },
                { step: 3, tex: 'F(2,\\,0),\\ x = -2 \\Rightarrow p = 4:\\ y^2 = 8x', tone: 'good' },
                { step: 4, tex: '\\sqrt{(x - 2)^2 + y^2} = x + 2' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'שאלה מלאה. הפרבולה y בריבוע שווה 2px',
      title: 'שאלה מלאה',
      steps: ['סעיף א: מצאו את p', 'סעיף ב: מצאו את משוואת המשיק', 'סעיף ג: דרך F ודרך הנקודה B'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PB}
              ariaLabel="הפרבולה והנקודות A ו-B"
              curves={[{ ...curveB, tone: 'primary' }]}
              points={[
                { at: A, label: 'A', place: 'nw', tone: 'primary' },
                { at: B, label: 'B', place: 'nw', tone: 'accent', show: step >= 3 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: 'y^2 = 2px,\\quad A(2,\\,4)', tone: 'key' },
              { step: 1, node: <span>א. <Tex>p</Tex>, המוקד F והמדריך</span> },
              { step: 2, node: <span>ב. המשיק ב-A חותך את ציר <Tex>x</Tex> על המדריך</span> },
              { step: 3, node: <span>ג. הישר FB חותך שוב ב-C. מצאו את C ואת BC</span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף א. 16 שווה 2p כפול 2',
      title: 'סעיף א: p, מוקד ומדריך',
      steps: ['המוקד 2 פסיק 0, המדריך'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PA}
              ariaLabel="y בריבוע שווה 8x, מוקד 2 פסיק 0, מדריך x שווה מינוס 2"
              curves={[{ ...curveA, tone: 'primary' }]}
              segments={[directrix(PA, step >= 1)]}
              points={[
                { at: A, label: 'A', place: 'nw', tone: 'primary' },
                { at: F, label: 'F', place: 's', tone: 'good', show: step >= 1 },
              ]}
              labels={[{ at: [-1.85, 5.7], text: 'x = −2', tone: 'muted', size: 24, anchor: 'start', show: step >= 1 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: '16 = 2p\\cdot 2 \\Rightarrow p = 4' },
              { step: 0, tex: 'y^2 = 8x' },
              { step: 1, tex: 'F(2,\\ 0),\\quad x = -2', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ב. המשיק ב-A',
      title: 'סעיף ב: המשיק ב-A',
      steps: ['חיתוך עם ציר x: y שווה 0', 'הנקודה מינוס 2 פסיק 0 נמצאת', 'יפה, וזאת לא מקריות'],
      render: ({ step, stepTime, reduced }) => {
        const A2: XY = [2, -4];
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                {...PA}
                ariaLabel="המשיק ב-A חותך את ציר x בנקודה מינוס 2 פסיק 0, על המדריך"
                curves={[{ ...curveA, tone: 'primary' }]}
                segments={[
                  directrix(PA),
                  { ...segIn(PA, along(A, [1, 1], 12)), tone: 'good', width: 3.5 },
                  { from: A, to: A2, tone: 'muted', width: 2.5, dashed: true, show: step >= 3 },
                  { ...segIn(PA, along(A2, [1, -1], 12)), tone: 'accent', width: 3, dashed: true, show: step >= 3, progress: step === 3 ? ramp(stepTime, 1.2, 0.2, reduced) : 1 },
                ]}
                points={[
                  { at: A, label: 'A', place: 'nw', tone: 'primary' },
                  { at: F, label: 'F', place: 'e', tone: 'accent' },
                  { at: A2, tone: 'accent', show: step >= 3 },
                  { at: [-2, 0], label: '(−2, 0)', place: 'nw', tone: 'good', r: 7, show: step >= 1 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: '4y = 4\\,(x + 2) \\Rightarrow y = x + 2' },
                { step: 1, tex: 'y = 0 \\Rightarrow x = -2' },
                { step: 2, node: <span><Tex>(-2,\ 0)</Tex> על המדריך <Tex>x = -2</Tex></span>, tone: 'good' },
              ]}
            />
            <Tag show={step >= 3}>המשיקים בשני קצות מיתר דרך המוקד נפגשים על המדריך</Tag>
          </Split>
        );
      },
    },
    {
      at: 'סעיף ג. קודם בודקים ש-B על הפרבולה',
      title: 'סעיף ג: הישר FB',
      steps: ['כן. הישר דרך F', 'y שווה 4 שלישים כפול x פחות 2.', 'מציבים בפרבולה.', 'y בריבוע הוא 16 תשיעיות', 'כופלים ב-9'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PB}
              ariaLabel="הישר דרך F ו-B, בשיפוע 4 שלישים"
              curves={[{ ...curveB, tone: 'primary' }]}
              segments={[{ ...segIn(PB, along(F, [3, 4], 20)), tone: 'accent', width: 3.5, show: step >= 2, progress: step === 2 ? ramp(stepTime, 1.4, 0, reduced) : 1 }]}
              points={[
                { at: F, label: 'F', place: 'e', tone: 'accent' },
                { at: B, label: 'B', place: 'nw', tone: 'primary' },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '64 = 8\\cdot 8\\ \\checkmark' },
              { step: 1, tex: 'm_{FB} = \\dfrac{8 - 0}{8 - 2} = \\dfrac43' },
              { step: 2, tex: 'y = \\tfrac43\\,(x - 2)', tone: 'key' },
              { step: 4, tex: '\\tfrac{16}{9}\\,(x - 2)^2 = 8x' },
              { step: 5, tex: '16\\,(x - 2)^2 = 72x' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'פותחים: 16x בריבוע פחות 64x',
      title: 'סעיף ג: הנקודה C',
      steps: ['מחלקים ב-8', 'דיסקרימיננטה: 289 פחות 64', 'x שווה 17 פלוס מינוס 15', '8 זה B, אז C עם x שווה חצי.', 'y שווה 4 שלישים כפול חצי', 'C היא חצי פסיק מינוס 2.', 'בדיקה: 4 שווה 8 כפול חצי.'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PB}
              ariaLabel="הישר FB חותך את הפרבולה שוב ב-C, חצי פסיק מינוס 2"
              curves={[{ ...curveB, tone: 'primary' }]}
              segments={[{ ...segIn(PB, along(F, [3, 4], 20)), tone: 'accent', width: 3.5 }]}
              points={[
                { at: F, label: 'F', place: 'e', tone: 'accent' },
                { at: B, label: 'B', place: 'nw', tone: 'primary' },
                { at: C, label: 'C', place: 'w', tone: 'good', r: 7, show: step >= 6 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '16x^2 - 136x + 64 = 0' },
              { step: 1, tex: '2x^2 - 17x + 8 = 0' },
              { step: 2, tex: '\\Delta = 289 - 64 = 225 = 15^2' },
              { step: 3, tex: 'x = \\dfrac{17 \\pm 15}{4} = 8,\\ \\tfrac12' },
              { step: 4, node: <span>8 זה B, אז ל-C: <Tex>{'x = \\tfrac12'}</Tex></span> },
              { step: 5, tex: 'y = \\tfrac43\\left(\\tfrac12 - 2\\right) = -2' },
              { step: 6, tex: 'C\\left(\\tfrac12,\\ -2\\right)', tone: 'good' },
              { step: 7, tex: '(-2)^2 = 4 = 8\\cdot\\tfrac12\\ \\checkmark', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'על הפרבולה. ואורך BC',
      title: 'סעיף ג: אורך BC',
      steps: ['ובנוסחת המרחק: הפרשים 7.5 ו-10'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              {...PB}
              ariaLabel="BC שווה BF ועוד FC: 10 ועוד 2.5, כלומר 12.5"
              curves={[{ ...curveB, tone: 'primary' }]}
              segments={[
                directrix(PB),
                { from: B, to: F, tone: 'accent', width: 4 },
                { from: F, to: C, tone: 'good', width: 4 },
                { from: B, to: [-2, 8], tone: 'accent', dashed: true, label: { text: '10', dy: -12 } },
                { from: C, to: [-2, -2], tone: 'good', dashed: true, label: { text: '2.5', dy: 26 } },
                { from: C, to: [8, -2], tone: 'muted', dashed: true, show: step >= 1, label: { text: '7.5', t: 0.6, dy: 26 } },
                { from: [8, -2], to: B, tone: 'muted', dashed: true, show: step >= 1, label: { text: '10', dx: 20, dy: 6 } },
              ]}
              points={[
                { at: F, label: 'F', place: 'e', tone: 'text' },
                { at: B, label: 'B', place: 'ne', tone: 'accent' },
                { at: C, label: 'C', place: 'nw', tone: 'good' },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'BC = BF + FC' },
              { step: 0, tex: '= (8 + 2) + \\left(\\tfrac12 + 2\\right) = 12.5', tone: 'good' },
              { step: 1, tex: '\\sqrt{7.5^2 + 10^2} = \\sqrt{156.25} = 12.5\\ \\checkmark' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'אחת: המוקד ב-p פסיק 0',
      title: 'טעויות נפוצות',
      steps: ['שתיים: לערבב עם הפרבולה', 'שלוש: להכריז על ישר אופקי', 'ארבע: במשיק בנקודה לשכוח'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2} stack>
            <Mistake show current={step === 0} wrong="y^2 = 8x:\ F(4,\,0)" right="F(2,\,0)" note="המוקד ב-p חצי, לא ב-p" />
            <Mistake show={step >= 1} current={step === 1} wrong="y = ax^2" right="y^2 = 2px" note="כאן היא שוכבת, וציר הסימטריה הוא ציר x" />
            <Mistake show={step >= 2} current={step === 2} wrong="y = 3" note="נקודה משותפת אחת, אבל מקביל לציר ולא משיק" />
            <Mistake show={step >= 3} current={step === 3} wrong="y^2 = 8x:\ p = 8" right="p = 4" note="p הוא חצי מהמקדם של x" />
          </Cards>
        </div>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['פרבולה y בריבוע שווה 2px היא', 'מרחק נקודה שעליה מהמוקד', 'משיק בנקודה: y כפול y0', 'ישר כללי מול פרבולה', 'ושווה מרחק מנקודה ומישר', 'ובזה סיימנו את פרק 8'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3}>
            <InfoCard show={step >= 1} current={step === 1} title="הגדרה">
              <Tex>{'y^2 = 2px'}</Tex>
              <span className="vz-note">
                מוקד <Tex>{'{\\left(\\tfrac p2,\\,0\\right)}'}</Tex>, מדריך <Tex>{'{x = -\\tfrac p2}'}</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 2} current={step === 2} title="מרחק מהמוקד">
              <Tex>{'x_0 + \\tfrac p2'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} current={step === 3} title="משיק בנקודה">
              <Tex>{'y\\,y_0 = p\\,(x + x_0)'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 4} current={step === 4} title="ישר מול פרבולה">
              <span>
                מציבים, סימן <Tex>{'\\Delta'}</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 5} current={step === 5} title="מקום גאומטרי">
              <span>שווה מרחק מנקודה ומישר: פרבולה</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 6} tone="good">
            סוף פרק 8 · גאומטריה אנליטית
          </Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
