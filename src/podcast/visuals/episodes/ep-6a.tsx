import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex, ramp } from '../kit';
import { Plot, type PlotSegment } from '../plot';
import { Onion, PowerDrop, tangentAt } from '../widgets/complex-calc';
import type { EpisodeVisuals } from '../types';

/* 6א · נגזרות: כללי גזירה ומשיקים. Each scene starts on the caption sentence in `at`. */

const cubic = (x: number) => (x * x * x) / 3 - x;
const cubicSlope = (x: number) => x * x - 1;

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'מה זו נגזרת?',
      title: 'מה זו נגזרת?',
      steps: ['קצב השינוי של הפונקציה', 'בשפה גרפית: השיפוע של המשיק', 'אם הנגזרת חיובית', 'אם שלילית, יורדת', 'ואם אפס, המשיק אופקי'],
      render: ({ step, stepTime, reduced }) => {
        const x0 = -1.8;
        // A secant from x0 closes in on the tangent.
        const h = step === 2 ? 1.6 * (1 - ramp(stepTime, 2.4, 0.3, reduced)) : step > 2 ? 0 : 1.6;
        const x1 = x0 + Math.max(h, 0.001);
        const secantSlope = (cubic(x1) - cubic(x0)) / (x1 - x0);
        const segments: PlotSegment[] = [];
        if (step >= 1 && step <= 2) segments.push(tangentAt(cubic, secantSlope, x0, 1.1, { tone: h > 0.05 ? 'muted' : 'accent', dashed: h > 0.05 }));
        if (step >= 3) segments.push(tangentAt(cubic, cubicSlope(x0), x0, 0.55, { tone: 'good', width: 4 }));
        if (step >= 4) segments.push(tangentAt(cubic, cubicSlope(0), 0, 0.8, { tone: 'bad', width: 4 }));
        if (step >= 5) segments.push(tangentAt(cubic, 0, 1, 0.8, { tone: 'primary', width: 4 }));
        return (
          <Split
            visual={
              <Plot
                ariaLabel="גרף ומשיקים: עולה, יורדת, ומשיק אופקי"
                x={[-2.6, 2.6]}
                y={[-2.6, 2.6]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [-1, 1], y: [] }}
                curves={[{ f: cubic, domain: [-2.45, 2.45], tone: 'primary', width: 3 }]}
                segments={segments}
                points={[
                  { at: [x0, cubic(x0)], tone: step >= 3 ? 'good' : 'accent', show: step >= 1 },
                  { at: [x1, cubic(x1)], tone: 'muted', show: step >= 1 && step <= 2 && h > 0.05, hollow: true },
                  { at: [0, 0], tone: 'bad', show: step >= 4 },
                  { at: [1, cubic(1)], tone: 'primary', show: step >= 5 },
                ]}
                labels={[
                  { at: [-1.75, 1.2], text: "f′ > 0", tone: 'good', bold: true, show: step >= 3 },
                  { at: [0.55, 0.85], text: "f′ < 0", tone: 'bad', bold: true, show: step >= 4 },
                  { at: [1.15, -1.2], text: "f′ = 0", tone: 'primary', bold: true, show: step >= 5 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span><Tex>f'(x)</Tex> = קצב השינוי</span> },
                { step: 2, node: <span><Tex>{"f'(x_0)"}</Tex> = שיפוע המשיק</span>, tone: 'key' },
                { step: 3, node: <span><Tex>{"f' > 0"}</Tex> ← עולה</span>, tone: 'good' },
                { step: 4, node: <span><Tex>{"f' < 0"}</Tex> ← יורדת</span>, tone: 'bad' },
                { step: 5, node: <span><Tex>{"f' = 0"}</Tex> ← משיק אופקי, קיצון?</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'כמו מד מהירות במכונית.',
      title: 'מד מהירות',
      steps: ['בדיוק. אם הפונקציה היא המרחק'],
      render: ({ step, time, reduced }) => {
        const s = (t: number) => (t * t) / 2;
        const t0 = reduced ? 2 : 0.3 + ((time * 0.55) % 2.5);
        return (
          <Split
            visual={
              <Plot
                ariaLabel="גרף מרחק לפי זמן; שיפוע המשיק הוא המהירות"
                x={[-0.4, 3.4]}
                y={[-0.5, 5]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [1, 2, 3], y: [] }}
                axisNames={{ x: 't', y: 's' }}
                curves={[{ f: s, domain: [0, 3.1], tone: 'primary', width: 3 }]}
                segments={[tangentAt(s, t0, t0, 0.6, { tone: 'accent', width: 4 })]}
                points={[{ at: [t0, s(t0)], tone: 'accent' }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>שיפוע גדול = נוסעים מהר</span> },
                { step: 1, node: <span><Tex>s(t)</Tex> = מרחק</span> },
                { step: 1, node: <span><Tex>{"v = s'(t)"}</Tex> = מהירות ברגע</span>, tone: 'key' },
              ]}
            />
            <Tag tone="warn">
              <Tex>{`v = s'(t) = ${t0.toFixed(1)}`}</Tex>
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'נגזרת של קבוע היא אפס.',
      title: 'כללי היסוד',
      steps: ['נגזרת של x בחזקת n', 'מורידים את החזקה לפנים', 'קבוע שכופל פונקציה'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="text"
          visual={
            <div className="vz-center">
              <Reveal show={step >= 1}>
                <PowerDrop n={3} progress={step < 2 ? 0 : step === 2 ? ramp(stepTime, 1.2, 0.4, reduced) : 1} />
              </Reveal>
            </div>
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: "(c)' = 0" },
              { step: 1, tex: "(x^n)' = n\\,x^{n-1}", tone: 'key' },
              { step: 2, node: <span>החזקה יורדת לפנים, ומהמעריך מורידים 1</span> },
              { step: 3, tex: "(c\\cdot f)' = c\\cdot f',\\quad (f + g)' = f' + g'" },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'והכלל הזה עובד גם לשורשים ושברים?',
      title: 'שורשים ושברים',
      steps: ['כן, אם כותבים אותם כחזקות', 'שורש x הוא x בחזקת חצי', 'ו-1 חלקי x הוא x בחזקת', 'שתי הנגזרות האלה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>קודם כותבים כחזקה</span>, tone: 'key' },
              { step: 2, tex: "\\sqrt{x} = x^{\\frac12} \\;\\Rightarrow\\; \\left(\\sqrt{x}\\right)' = \\tfrac12\\,x^{-\\frac12} = \\dfrac{1}{2\\sqrt{x}}" },
              { step: 3, tex: "\\tfrac1x = x^{-1} \\;\\Rightarrow\\; \\left(\\tfrac1x\\right)' = -x^{-2} = -\\dfrac{1}{x^2}" },
            ]}
          />
          <Reveal show={step >= 4}>
            <Tag tone="good">את שתיהן כדאי לזכור בעל פה</Tag>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ומכפלה של שתי פונקציות?',
      title: 'כלל המכפלה',
      steps: ['נגזרת של הראשונה כפול', 'למשל x בריבוע כפול סינוס'],
      render: ({ step, stepTime, reduced }) => {
        // Area picture: a rectangle f × g grows; the new area is the two strips f′g and fg′.
        const grow = step < 1 ? 0 : step === 1 ? ramp(stepTime, 1.4, 0.4, reduced) : 1;
        const df = 0.8 * grow;
        const dg = 0.6 * grow;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="מלבן באורך f ורוחב g: כשהוא גדל, נוספות שתי רצועות, f' כפול g ו-f כפול g'"
                x={[-0.8, 4.4]}
                y={[-0.7, 3.2]}
                equal
                axes={false}
                width={440}
                height={330}
                size={24}
                polygons={[
                  { points: [[0, 0], [3, 0], [3, 2], [0, 2]], tone: 'primary', fill: true },
                  { points: [[3, 0], [3 + df, 0], [3 + df, 2], [3, 2]], tone: 'accent', fill: true, show: grow > 0.02 },
                  { points: [[0, 2], [3, 2], [3, 2 + dg], [0, 2 + dg]], tone: 'good', fill: true, show: grow > 0.02 },
                  { points: [[3, 2], [3 + df, 2], [3 + df, 2 + dg], [3, 2 + dg]], tone: 'muted', fill: true, show: grow > 0.02 },
                ]}
                labels={[
                  { at: [1.5, -0.45], text: 'f', tone: 'primary', bold: true },
                  { at: [-0.35, 1], text: 'g', tone: 'primary', bold: true },
                  { at: [1.5, 1], text: 'f·g', tone: 'primary', bold: true },
                  { at: [3.4, 1], text: "f′g", tone: 'accent', bold: true, size: 22, show: grow > 0.9 },
                  { at: [1.5, 2.3], text: "fg′", tone: 'good', bold: true, size: 22, show: grow > 0.9 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: "(f\\cdot g)' = f'g + fg'", tone: 'key' },
                { step: 2, tex: "(x^2\\sin x)' = 2x\\sin x + x^2\\cos x", tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומנה: נגזרת המונה',
      title: 'כלל המנה',
      steps: ['פה הסדר חשוב'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger size="lg" step={step} lines={[{ step: 0, tex: "\\left(\\dfrac{f}{g}\\right)' = \\dfrac{f'g - fg'}{g^2}", tone: 'key' }]} />
          <Reveal show={step >= 1}>
            <Tag tone="bad">יש מינוס: מתחילים תמיד מנגזרת המונה</Tag>
          </Reveal>
        </div>
      ),
    },
    {
      at: '2x ועוד 1, חלקי x פחות 3.',
      title: 'דוגמה: מנה',
      steps: ['במונה של הנגזרת', 'זה 2x פחות 6', 'הנגזרת: מינוס 7', 'תמיד שלילית'],
      render: ({ step }) => {
        const f = (x: number) => (2 * x + 1) / (x - 3);
        return (
          <Split
            visual={
              <Plot
                ariaLabel="הגרף של 2x ועוד 1 חלקי x פחות 3: יורד בשני הענפים"
                x={[-4, 10]}
                y={[-8, 12]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [3], y: [2] }}
                curves={[
                  { f, domain: [-4, 2.3], tone: step >= 4 ? 'bad' : 'primary', width: 3 },
                  { f, domain: [3.7, 10], tone: step >= 4 ? 'bad' : 'primary', width: 3 },
                ]}
                segments={[
                  { from: [3, -8], to: [3, 12], tone: 'muted', dashed: true },
                  { from: [-4, 2], to: [10, 2], tone: 'muted', dashed: true },
                ]}
                labels={[{ at: [6.5, 7], text: 'יורדת ↘', tone: 'bad', bold: true, show: step >= 4 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: 'f(x) = \\dfrac{2x + 1}{x - 3}' },
                { step: 1, tex: '2(x - 3) - (2x + 1)\\cdot 1' },
                { step: 2, tex: '= 2x - 6 - 2x - 1 = -7' },
                { step: 3, tex: "f'(x) = \\dfrac{-7}{(x - 3)^2}", tone: 'key' },
                { step: 4, node: <span>תמיד שלילית ← יורדת בכל תחום ההגדרה</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ועכשיו הכלל שכולם שוכחים: שרשרת.',
      title: 'כלל השרשרת',
      steps: ['כשיש פונקציה בתוך פונקציה', 'תחשוב על בצל'],
      render: ({ step }) => (
        <Split
          ratio="even"
          visual={
            <Reveal show={step >= 2}>
              <Onion outer="f(\;\square\;)" inner="g(x)" />
            </Reveal>
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: "\\big(f(g(x))\\big)' = f'(g(x))\\cdot g'(x)", tone: 'key' },
              { step: 1, node: <span>גוזרים את החיצונית, ואז כפול נגזרת הפנימית</span> },
              { step: 2, node: <span>קולפים שכבה אחרי שכבה</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'דוגמה: 3x בריבוע ועוד 1, בחזקת 5.',
      title: 'דוגמה: שרשרת',
      steps: ['הנגזרת: 5 כפול הסוגריים', 'בסך הכול 30x'],
      render: ({ step, stepTime, reduced }) => {
        const focus = step === 1 && !reduced ? (stepTime < 3.2 ? 'outer' : 'inner') : 'both';
        return (
          <Split
            ratio="even"
            visual={<Onion outer="(\;\square\;)^5" inner="3x^2 + 1" focus={focus} />}
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: 'f(x) = (3x^2 + 1)^5' },
                { step: 1, tex: "f'(x) = 5(3x^2 + 1)^4\\cdot 6x", tone: 'key' },
                { step: 2, tex: '= 30x\\,(3x^2 + 1)^4', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומקרה שמופיע כל הזמן: שורש של פונקציה.',
      title: 'שורש של פונקציה',
      steps: ['הנגזרת של שורש g', 'למשל שורש של x בריבוע ועוד 9'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            size="lg"
            step={step}
            lines={[
              { step: 1, tex: "\\left(\\sqrt{g}\\right)' = \\dfrac{g'}{2\\sqrt{g}}", tone: 'key' },
              { step: 2, tex: "\\left(\\sqrt{x^2 + 9}\\right)' = \\dfrac{2x}{2\\sqrt{x^2 + 9}}" },
              { step: 2, tex: '= \\dfrac{x}{\\sqrt{x^2 + 9}}', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'ומה עם טריגונומטריות',
      title: 'עוד חמש נגזרות',
      steps: ['נגזרת סינוס x היא קוסינוס', 'נגזרת קוסינוס x היא מינוס', 'נגזרת טנגנס', 'נגזרת e בחזקת x', 'ונגזרת ln x'],
      render: ({ step }) => {
        const rows = ["(\\sin x)' = \\cos x", "(\\cos x)' = -\\sin x", "(\\tan x)' = \\dfrac{1}{\\cos^2 x}", "(e^x)' = e^x", "(\\ln x)' = \\dfrac{1}{x}"];
        return (
          <div className="vz-center">
            <Tag show={step < 1}>בהרחבה בתתי-הפרקים שלהן</Tag>
            <Cards columns={3}>
              {rows.map((tex, index) => (
                <InfoCard key={tex} show={step > index} current={step === index + 1} tone={index === 1 ? 'bad' : 'plain'}>
                  <Tex>{tex}</Tex>
                </InfoCard>
              ))}
            </Cards>
          </div>
        );
      },
    },
    {
      at: 'ואיך מוצאים משוואת משיק?',
      title: 'משוואת משיק',
      steps: ['צריך נקודה ושיפוע', 'הנקודה היא x0', 'השיפוע הוא הנגזרת בנקודה', 'ואז y פחות y0'],
      render: ({ step }) => {
        const f = (x: number) => 0.25 * x * x + 1;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="משיק בנקודה x0: נקודה ושיפוע"
                x={[-1.2, 4.4]}
                y={[-0.6, 5]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [2], y: [] }}
                curves={[{ f, domain: [-1.1, 3.9], tone: 'primary', width: 3 }]}
                segments={[
                  { from: [-0.4, -0.4], to: [4.2, 4.2], tone: step >= 4 ? 'good' : 'accent', width: 3, show: step >= 3 },
                  { from: [2, 2], to: [3, 2], tone: 'muted', dashed: true, show: step >= 3, label: { text: '1', dy: 22 } },
                  { from: [3, 2], to: [3, 3], tone: 'muted', dashed: true, show: step >= 3, label: { text: 'm', dx: 18, dy: 6 } },
                ]}
                points={[{ at: [2, 2], label: '(x₀, y₀)', place: 'nw', tone: 'accent', show: step >= 2 }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>צריך נקודה ושיפוע</span> },
                { step: 2, tex: '(x_0,\\ f(x_0))' },
                { step: 3, tex: "m = f'(x_0)" },
                { step: 4, tex: 'y - y_0 = m(x - x_0)', tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'דוגמה: f של x שווה x בשלישית פחות 2x',
      title: 'דוגמה: משיק ב-x = 1',
      steps: ['f של 1 שווה מינוס 1', 'הנגזרת 3x בריבוע פחות 2', 'אז y ועוד 1 שווה'],
      render: ({ step, stepTime, reduced }) => {
        const f = (x: number) => x * x * x - 2 * x;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="הגרף של x בשלישית פחות 2x והמשיק y שווה x פחות 2 בנקודה 1, מינוס 1"
                x={[-2.2, 2.8]}
                y={[-3.6, 3.4]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [1, 2], y: [-2, -1] }}
                curves={[{ f, domain: [-1.88, 1.92], tone: 'primary', width: 3 }]}
                segments={[{ from: [-1.4, -3.4], to: [2.7, 0.7], tone: 'good', width: 3, show: step >= 3, progress: step === 3 ? ramp(stepTime, 1.2, 0.3, reduced) : 1, label: { text: 'y = x − 2', t: 0.25, dx: 70, dy: 12 } }]}
                points={[{ at: [1, -1], label: '(1, −1)', place: 'se', tone: 'accent', show: step >= 1 }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: 'f(x) = x^3 - 2x,\\quad x_0 = 1' },
                { step: 1, tex: 'f(1) = 1 - 2 = -1' },
                { step: 2, tex: "f'(x) = 3x^2 - 2,\\quad f'(1) = 1" },
                { step: 3, tex: 'y + 1 = 1\\cdot(x - 1)' },
                { step: 3, tex: 'y = x - 2', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה עוד שואלים על משיקים?',
      title: 'שלושה סוגי משיקים',
      steps: ['אחד: משיק אופקי', 'שתיים: משיק מקביל', 'ישרים מקבילים הם בעלי', 'שלוש: משיק מאונך', 'מכפלת השיפועים'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3} stack>
            <InfoCard show={step >= 1} title="אופקי" current={step === 1}>
              <Tex>{"f'(x) = 0"}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="מקביל לישר" current={step === 2 || step === 3}>
              <span>
                <Tex>{'y = 3x + 1'}</Tex>
                <Reveal show={step >= 3}>
                  <Tex>{"f'(x) = 3"}</Tex>
                </Reveal>
              </span>
            </InfoCard>
            <InfoCard show={step >= 4} title="מאונך לישר" current={step >= 4}>
              <span>
                <Reveal show={step >= 5}>
                  <Tex>{'m_1\\cdot m_2 = -1'}</Tex>
                </Reveal>
              </span>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 2}>
            <Tag>מקבילים: אותו שיפוע</Tag>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ואם המשיק עובר דרך נקודה שלא על הגרף?',
      title: 'משיק מנקודה חיצונית',
      steps: ['אז מסמנים את נקודת ההשקה'],
      render: ({ step, stepTime, reduced }) => {
        const f = (x: number) => x * x;
        const lock = step < 1 ? 0 : ramp(stepTime, 2.4, 1.2, reduced);
        const a = 2 - lock;
        const mirror = step >= 1 && (reduced || stepTime > 6.5);
        const sub = step < 1 ? 0 : reduced ? 4 : 1 + Math.min(3, Math.floor(stepTime / 2.6));
        return (
          <Split
            visual={
              <Plot
                ariaLabel="משיקים לפרבולה y שווה x בריבוע מהנקודה 0, מינוס 1: נוגעים ב-1 ובמינוס 1"
                x={[-2.6, 2.8]}
                y={[-1.8, 4.4]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [-1, 1], y: [] }}
                curves={[{ f, domain: [-2.05, 2.05], tone: 'primary', width: 3 }]}
                segments={[
                  tangentAt(f, 2 * a, a, 1.25, { tone: lock > 0.97 ? 'good' : 'accent', show: step >= 1 }),
                  tangentAt(f, -2, -1, 1.25, { tone: 'good', show: mirror }),
                ]}
                points={[
                  { at: [0, -1], label: 'P(0, −1)', place: 'e', tone: 'bad' },
                  { at: [a, f(a)], label: lock > 0.97 ? '(1, 1)' : '(a, a²)', place: 'e', tone: lock > 0.97 ? 'good' : 'accent', show: step >= 1 },
                  { at: [-1, 1], label: '(−1, 1)', place: 'w', tone: 'good', show: mirror },
                ]}
              />
            }
          >
            <Ledger
              step={sub}
              lines={[
                { step: 0, node: <span>נקודה P שלא על הגרף <Tex>{'y = x^2'}</Tex></span> },
                { step: 1, node: <span>נקודת ההשקה: <Tex>{'(a,\\ f(a))'}</Tex></span> },
                { step: 2, tex: 'y - a^2 = 2a(x - a)' },
                { step: 3, node: <span>מציבים את P: <Tex>{'-1 - a^2 = -2a^2'}</Tex></span> },
                { step: 4, tex: 'a^2 = 1 \\;\\Rightarrow\\; a = \\pm 1', tone: 'good' },
              ]}
              keep={4}
            />
          </Split>
        );
      },
    },
    {
      at: 'אחת, הגדולה: לשכוח את הנגזרת הפנימית',
      title: 'ארבע טעויות נפוצות',
      steps: ['שתיים: להחליף את הסדר', 'שלוש: לגזור מכפלה', 'ארבע: במשוואת משיק'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="\big((3x^2+1)^5\big)' = 5(3x^2+1)^4" right="5(3x^2+1)^4\cdot 6x" note="כפול נגזרת הפנימית" />
          <Mistake show={step >= 1} current={step === 1} wrong="\left(\dfrac{f}{g}\right)' = \dfrac{fg' - f'g}{g^2}" right="\dfrac{f'g - fg'}{g^2}" note="מתחילים מנגזרת המונה" />
          <Mistake show={step >= 2} current={step === 2} wrong="(x^2\sin x)' = 2x\cos x" right="2x\sin x + x^2\cos x" />
          <Mistake show={step >= 3} current={step === 3} wrong="y + 1 = (3x^2 - 2)(x - 1)" right="y + 1 = 1\cdot(x - 1)" note="השיפוע הוא מספר: f′(x₀)" />
        </Cards>
      ),
    },
    {
      at: 'נגזרת היא שיפוע המשיק.',
      title: 'לסיכום',
      steps: ['חזקה: מורידים לפנים', 'מכפלה: גוזרים כל אחת', 'מנה: נגזרת מונה', 'שרשרת: חיצונית', 'ומשיק: נקודה ושיפוע', 'ובתת-פרק הבא'],
      render: ({ step }) => {
        const cards: Array<[string, string]> = [
          ['נגזרת', "f'(x_0) = \\text{slope}"],
          ['חזקה', "n\\,x^{n-1}"],
          ['מכפלה', "f'g + fg'"],
          ['מנה', "\\tfrac{f'g - fg'}{g^2}"],
          ['שרשרת', "f'(g)\\cdot g'"],
          ['משיק', 'y - y_0 = m(x - x_0)'],
        ];
        return (
          <div className="vz-center">
            <Cards columns={3}>
              {cards.map(([title, tex], index) => (
                <InfoCard key={title} show={step >= index} title={title} current={step === index}>
                  {index === 0 ? <span>שיפוע המשיק</span> : index === 5 ? <span>נקודה ושיפוע</span> : <Tex>{tex}</Tex>}
                </InfoCard>
              ))}
            </Cards>
            <Reveal show={step >= 6}>
              <Tag>הבא: 6ב · חקירת פונקציות</Tag>
            </Reveal>
          </div>
        );
      },
    },
  ],
};

export default visuals;
