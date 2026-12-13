import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex, ramp } from '../kit';
import { Plot, type PlotPoint, type PlotSegment } from '../plot';
import { NumberLine, PlotBox, Reflection, piTicks, settle, sweep } from '../widgets/calculus';
import type { EpisodeVisuals } from '../types';

/* 6ד · פונקציות מעריכיות ולוגריתמיות. Each scene starts on the caption sentence in `at`. */

const E = Math.E;

/** e^x with its tangent at a: the tangent meets the x axis exactly 1 to the left, so slope = height. */
function SlopeIsHeight({ a, show }: { a: number; show: boolean }) {
  const h = Math.exp(a);
  return (
    <Plot
      ariaLabel="e בחזקת x עם משיק: בכל נקודה השיפוע שווה לגובה"
      x={[-3.2, 2.3]}
      y={[-0.7, 7.6]}
      ticks={{ x: [-2, -1, 1, 2], y: [2, 4, 6] }}
      curves={[{ f: Math.exp, label: { text: 'eˣ', at: 1.75, dx: 10, dy: 8 } }]}
      segments={[
        { from: [a - 1.6, -0.6 * h], to: [a + 1.4, 2.4 * h], tone: 'accent', width: 2.5, show },
        { from: [a - 1, 0], to: [a, 0], tone: 'muted', width: 4, show, label: { text: '1', dy: 24 } },
        { from: [a, 0], to: [a, h], tone: 'good', width: 4, show, label: { text: 'גובה', dx: 30, dy: 6 } },
      ]}
      points={[{ at: [a, h], tone: 'accent', show }]}
    />
  );
}

/** x·e^x and its landmarks. */
function XeX({ step, draw, probe }: { step: number; draw: number; probe: number | null }) {
  const f = (x: number) => x * Math.exp(x);
  const ticks = piTicks(
    [
      [-4, '−4'],
      [-2, '−2'],
      [-1, '−1'],
    ],
    { tick: 0.04, labelY: 0.12 },
  );
  return (
    <Plot
      ariaLabel="הגרף של x כפול e בחזקת x: מינימום במינוס 1, פיתול במינוס 2 ואסימפטוטה y שווה 0 משמאל"
      x={[-6.5, 0.9]}
      y={[-0.6, 1.75]}
      ticks={{ y: [1] }}
      curves={[
        { f, domain: [-6.5, 0.75], progress: draw, tone: step >= 2 ? 'muted' : 'primary' },
        { f, domain: [-6.5, -1], tone: 'accent', show: step >= 2 },
        { f, domain: [-1, 0.75], tone: 'good', show: step >= 2 },
      ]}
      segments={[
        ...ticks.segments,
        { from: [-6.5, 0], to: [0.9, 0], tone: 'bad', dashed: true, width: 2.5, show: step >= 5 },
      ]}
      labels={[
        ...ticks.labels,
        { at: [-4.8, -0.36], text: 'יורדת', tone: 'accent', size: 22, show: step >= 2 },
        { at: [-0.15, 1.2], text: 'עולה', tone: 'good', size: 22, show: step >= 2, anchor: 'end' },
        { at: [-5.6, 0.18], text: 'y = 0', tone: 'bad', size: 22, show: step >= 5 },
      ]}
      points={[
        { at: [-1, f(-1)], tone: 'good', label: 'min', place: 's', show: step >= 3 },
        { at: [-2, f(-2)], tone: 'primary', label: 'פיתול', place: 's', show: step >= 7, r: 7 },
        ...(probe === null ? [] : [{ at: [probe, f(probe)] as [number, number], tone: 'bad' as const, r: 7 }]),
      ]}
    />
  );
}

/** ln x / x and its landmarks. */
function LnOverX({ step, draw, probe }: { step: number; draw: number; probe: number | null }) {
  const f = (x: number) => Math.log(x) / x;
  const ticks = piTicks(
    [
      [1, '1'],
      [E, 'e'],
      [6, '6'],
      [9, '9'],
    ],
    { tick: 0.06, labelY: -0.32 },
  );
  ticks.labels[0].at = [0.9, 0.12];
  return (
    <Plot
      ariaLabel="הגרף של ln x חלקי x: מקסימום ב-e, חיתוך ב-1, ואסימפטוטות x שווה 0 ו-y שווה 0"
      x={[-0.8, 11.5]}
      y={[-2.3, 0.85]}
      ticks={{ y: [-2, -1] }}
      curves={[{ f, domain: [0.28, 11.3], progress: draw, label: { text: 'ln x / x', at: 7.5, dx: 0, dy: -18 } }]}
      segments={[
        ...ticks.segments,
        { from: [0, -2.3], to: [0, 0.85], tone: 'bad', dashed: true, width: 2.5, show: step >= 7 },
        { from: [-0.8, 0], to: [11.5, 0], tone: 'bad', dashed: true, width: 2.5, show: step >= 9 },
        { from: [E, 0], to: [E, 1 / E], tone: 'muted', dashed: true, width: 2, show: step >= 5 },
      ]}
      labels={[
        ...ticks.labels,
        { at: [2.1, -1.05], text: 'f′ > 0', tone: 'good', size: 22, show: step >= 4 },
        { at: [6.5, -1.05], text: 'f′ < 0', tone: 'accent', size: 22, show: step >= 4 },
      ]}
      points={[
        { at: [E, 1 / E], tone: 'good', label: 'max', place: 'n', show: step >= 5 },
        { at: [1, 0], tone: 'accent', show: step >= 6 },
        ...(probe === null ? [] : [{ at: [probe, f(probe)] as [number, number], tone: 'bad' as const, r: 7 }]),
      ]}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'e. המספר המסתורי 2.718.',
      title: 'המספר e',
      steps: ['והסיבה שהוא כל כך מיוחד', 'בכל נקודה, השיפוע שווה לגובה'],
      render: ({ step, stepTime, reduced }) => (
        <Split visual={<SlopeIsHeight a={step >= 2 ? (reduced ? 1 : sweep(stepTime, -1.2, 1.55, 7)) : 1} show={step >= 2} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: 'e \\approx 2.718', tone: 'key' },
              { step: 1, tex: "(e^{x})' = e^{x}", tone: 'good' },
              { step: 2, node: <span>שיפוע המשיק = הגובה</span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'שלוש תכונות.',
      title: 'שלוש תכונות של eˣ',
      steps: ['אחת: היא תמיד חיובית', 'שתיים: היא תמיד עולה', 'שלוש: כש-x שואף למינוס אינסוף', 'אז y שווה אפס הוא אסימפטוטה'],
      render: ({ step, stepTime, reduced }) => {
        const probe = step === 3 ? settle(1, -4.6, stepTime, 3.5, reduced) : null;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="e בחזקת x: מעל הציר, עולה, ושואפת לאפס משמאל"
                x={[-5, 2]}
                y={[-0.8, 6.6]}
                ticks={{ x: [-4, -2], y: [1, 2, 4, 6] }}
                areas={[{ f: Math.exp, from: -5, to: 1.85, tone: 'good', show: step >= 1, progress: step === 1 ? ramp(stepTime, 1.5, 0, reduced) : 1 }]}
                curves={[{ f: Math.exp, domain: [-5, 1.85], width: step === 2 ? 4.5 : 3, label: { text: 'eˣ', at: 1.6, dx: 10, dy: 8 } }]}
                segments={[
                  { from: [-1.6, 2.2], to: [0.5, 4.8], tone: 'primary', width: 3, arrow: true, show: step === 2, label: { text: 'עולה', dx: -42, dy: 0 } },
                  { from: [-5, 0], to: [2, 0], tone: 'bad', dashed: true, width: 2.5, show: step >= 4, label: { text: 'y = 0', t: 0.12, dy: -12 } },
                ]}
                points={probe === null ? [] : [{ at: [probe, Math.exp(probe)], tone: 'accent', r: 7 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, tex: 'e^{x} > 0', tone: 'good' },
                { step: 2, tex: "(e^{x})' = e^{x} > 0" },
                { step: 3, tex: 'x \\to -\\infty:\\ \\ e^{x} \\to 0' },
                { step: 4, node: <span>אסימפטוטה <Tex>y = 0</Tex> משמאל</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ולמה זה חשוב שהיא אף פעם לא אפס?',
      title: 'מחלקים ב-eˣ',
      steps: ['כי כשמשווים נגזרת לאפס', 'רק הסוגריים יכולים להתאפס'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="calc-big">
            <Tex>{step === 0 ? 'e^{x} \\neq 0' : "f'(x) = e^{x}\\,(x+1) = 0"}</Tex>
          </p>
          <Reveal show={step >= 2}>
            <Cards columns={2}>
              <InfoCard title={<Tex>{'e^{x}'}</Tex>} tone="bad">
                <span>אף פעם לא אפס, מחלקים בה</span>
              </InfoCard>
              <InfoCard title={<Tex>x + 1</Tex>} tone="good" current>
                <Tex>{'x + 1 = 0 \\ \\Rightarrow\\ x = -1'}</Tex>
              </InfoCard>
            </Cards>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ו-ln?',
      title: 'ln: ההפוכה של eˣ',
      steps: ['ln x הוא הלוגריתם של x בבסיס e', 'התחום שלו: רק x חיובי', 'הוא עולה, חותך את ציר x ב-1', 'ln של 1 שווה אפס'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Reflection
              mix={step === 0 ? 0 : step === 1 ? ramp(stepTime, 3, 0.5, reduced) : 1}
              forbid={step >= 2}
              asymptote={step >= 3}
              points={
                step >= 4
                  ? [
                      { at: [1, 0], label: 'ln 1 = 0', place: 'se' },
                      { at: [E, 1], label: 'ln e = 1', place: 'se' },
                    ]
                  : step >= 3
                    ? [{ at: [1, 0], label: '1', place: 'se', tone: 'accent' }]
                    : []
              }
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: 'y = \\ln x \\iff e^{y} = x', tone: 'key' },
              { step: 2, tex: 'x > 0', tone: 'bad' },
              { step: 3, node: <span>עולה, חותך ב-1, אסימפטוטה <Tex>x = 0</Tex></span> },
              { step: 4, tex: '\\ln 1 = 0,\\quad \\ln e = 1', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'וחוקי הלוגריתמים',
      title: 'חוקי ln',
      steps: ['ln של מנה הוא הפרש', 'ו-ln של חזקה', 'ואזהרה: ln של סכום', 'זו טעות קלאסית'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            size="lg"
            lines={[
              { step: 0, tex: '\\ln(ab) = \\ln a + \\ln b' },
              { step: 1, tex: '\\ln\\tfrac{a}{b} = \\ln a - \\ln b' },
              { step: 2, tex: '\\ln a^{n} = n\\ln a' },
            ]}
          />
          <Mistake show={step >= 3} current={step >= 3} wrong="\ln(a+b) = \ln a + \ln b" note="אין חוק ל-ln של סכום" />
          <Reveal show={step >= 4}>
            <p className="vz-note">
              בדיקה: <Tex>{'\\ln(1+1) = \\ln 2 \\approx 0.69'}</Tex>, אבל <Tex>{'\\ln 1 + \\ln 1 = 0'}</Tex>
            </p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'איך פותרים משוואה עם e?',
      title: 'הצבה t = eˣ',
      steps: ['הסוג הנפוץ', 'מציבים t שווה e בחזקת x', 'מקבלים משוואה ריבועית', 'אז x שווה ln 2'],
      render: ({ step, stepTime, reduced }) => {
        const [l2, l3] = [Math.log(2), Math.log(3)];
        const drop = step >= 4 ? ramp(stepTime, 1.4, 0, reduced) : 0;
        const segments: PlotSegment[] = [
          { from: [-1.6, 2], to: [l2, 2], tone: 'accent', dashed: true, width: 2, show: step >= 3, label: { text: 't = 2', t: 0.15, dy: -10 } },
          { from: [-1.6, 3], to: [l3, 3], tone: 'accent', dashed: true, width: 2, show: step >= 3, label: { text: 't = 3', t: 0.15, dy: -10 } },
          { from: [l2, 2], to: [l2, 0], tone: 'good', dashed: true, width: 2, progress: drop },
          { from: [l3, 3], to: [l3, 0], tone: 'good', dashed: true, width: 2, progress: drop },
        ];
        const points: PlotPoint[] = [
          { at: [l2, 2], tone: 'accent', show: step >= 3 },
          { at: [l3, 3], tone: 'accent', show: step >= 3 },
          { at: [l2, 0], tone: 'good', label: 'ln 2', place: 'sw', show: drop > 0.95 },
          { at: [l3, 0], tone: 'good', label: 'ln 3', place: 'se', show: drop > 0.95 },
        ];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="e בחזקת x שווה 2 ו-3: x שווה ln 2 ו-ln 3"
                x={[-1.6, 2]}
                y={[-0.6, 4.4]}
                ticks={{ y: [1] }}
                curves={[{ f: Math.exp, domain: [-1.6, 1.45], label: { text: 'eˣ', at: 1.35, dx: 10, dy: 10 } }]}
                segments={segments}
                points={points}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, tex: 'e^{2x} - 5e^{x} + 6 = 0' },
                { step: 2, tex: 't = e^{x},\\quad e^{2x} = t^{2}', tone: 'key' },
                { step: 3, tex: 't^{2} - 5t + 6 = 0 \\ \\Rightarrow\\ t = 2,\\ 3' },
                { step: 4, tex: 'x = \\ln 2,\\quad x = \\ln 3', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומשוואה עם ln',
      title: 'משוואה עם ln',
      steps: ['מאחדים', 'אז x בריבוע פחות 2x', 'אבל מינוס 1 לא בתחום!', 'בדיוק. בודקים במשוואה', 'רק x שווה 3.'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: '\\ln x + \\ln(x-2) = \\ln 3' },
              { step: 1, tex: '\\ln\\big(x(x-2)\\big) = \\ln 3' },
              { step: 2, tex: 'x^{2} - 2x - 3 = 0 \\ \\Rightarrow\\ x = 3,\\ -1', tone: 'key' },
              { step: 3, node: <span>תחום: <Tex>x &gt; 0</Tex> וגם <Tex>x &gt; 2</Tex></span> },
              { step: 4, node: <span><Tex>\ln(-1)</Tex> לא מוגדר: פוסלים</span>, tone: 'bad' },
              { step: 5, tex: 'x = 3', tone: 'good' },
            ]}
          />
          <PlotBox height={100}>
            <NumberLine
              ariaLabel="תחום ההגדרה x גדול מ-2: רק 3 בפנים"
              range={[-2, 4.8]}
              ticks={[
                [-1, '−1'],
                [0, '0'],
                [2, '2'],
                [3, '3'],
              ]}
              intervals={[{ from: 2, to: 4.8, tone: 'primary', show: step >= 3 }]}
              points={[
                { x: 2, hollow: true, tone: 'primary', show: step >= 3 },
                { x: 3, label: step >= 5 ? '✓' : undefined, tone: 'good', show: step >= 2 },
                { x: -1, label: step >= 3 ? '✗' : undefined, tone: step >= 3 ? 'bad' : 'accent', show: step >= 2 },
              ]}
            />
          </PlotBox>
        </div>
      ),
    },
    {
      at: 'e בחזקת g: הנגזרת',
      title: 'נגזרות עם שרשרת',
      steps: ['למשל e בחזקת 3x', 'ln של g: הנגזרת', 'למשל ln של x בריבוע', 'ובסיס אחר מ-e'],
      render: ({ step }) => (
        <Cards columns={3} stack>
          <InfoCard title="מעריך" current={step <= 1}>
            <Tex>{"(e^{g})' = g'\\,e^{g}"}</Tex>
            <Reveal show={step >= 1}>
              <Tex>{"(e^{3x})' = 3e^{3x}"}</Tex>
            </Reveal>
          </InfoCard>
          <InfoCard show={step >= 2} title="לוגריתם" current={step === 2 || step === 3}>
            <Tex>{"(\\ln g)' = \\dfrac{g'}{g}"}</Tex>
            <Reveal show={step >= 3} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Tex>{"\\big(\\ln(x^{2}+1)\\big)'"}</Tex>
              <Tex>{'= \\dfrac{2x}{x^{2}+1}'}</Tex>
            </Reveal>
          </InfoCard>
          <InfoCard show={step >= 4} title="בסיס אחר" current={step === 4}>
            <Tex>{"(a^{x})' = a^{x}\\ln a"}</Tex>
            <Tex>{"(2^{x})' = 2^{x}\\ln 2"}</Tex>
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'תחום: כל x. הנגזרת, לפי כלל המכפלה',
      title: 'חקירה: x·eˣ',
      steps: ['וזה מתאפס רק כש-x שווה מינוס 1', 'נכון. שמאלה ממינוס 1', 'אז מינימום במינוס 1', 'ואסימפטוטה: כש-x שואף', 'אז y שווה אפס אסימפטוטה שמאלה', 'ונקודת פיתול', 'מתאפסת במינוס 2'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={<XeX step={step} draw={step === 0 ? ramp(stepTime, 2.5, 0, reduced) : 1} probe={step === 4 ? settle(-1, -6.2, stepTime, 4, reduced) : null} />}
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'f(x) = x\\,e^{x}' },
              { step: 0, tex: "f'(x) = e^{x}(1+x)" },
              { step: 1, tex: "f'(x) = 0 \\iff x = -1", tone: 'key' },
              { step: 2, tex: "x<-1:\\ f'<0,\\quad x>-1:\\ f'>0" },
              { step: 3, tex: '\\min\\,(-1,\\,-\\tfrac{1}{e}) \\approx (-1,\\,-0.37)', tone: 'good' },
              { step: 4, tex: 'x \\to -\\infty:\\ \\ x\\,e^{x} \\to 0' },
              { step: 5, node: <span>אסימפטוטה <Tex>y = 0</Tex> משמאל</span>, tone: 'bad' },
              { step: 6, tex: "f''(x) = e^{x}(x+2)" },
              { step: 7, tex: '(-2,\\,-\\tfrac{2}{e^{2}}) \\approx (-2,\\,-0.27)', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'תחום: x גדול מאפס.',
      title: 'חקירה: ln x / x',
      steps: ['הנגזרת לפי כלל המנה', 'כלומר 1 פחות ln x', 'מתאפסת כש-ln x שווה 1', 'לפני e הנגזרת חיובית', 'מקסימום ב-e', 'חיתוך עם ציר x ב-1', 'ושתי אסימפטוטות', 'וכש-x שואף לאינסוף', 'אז y שווה אפס אסימפטוטה אופקית'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <LnOverX
              step={step}
              draw={step === 0 ? ramp(stepTime, 2.5, 0, reduced) : 1}
              probe={step === 7 ? settle(1.4, 0.3, stepTime, 3, reduced) : step === 8 ? settle(E, 11, stepTime, 3.5, reduced) : null}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'f(x) = \\dfrac{\\ln x}{x},\\quad x > 0' },
              { step: 1, tex: "f'(x) = \\dfrac{\\frac{1}{x}\\cdot x - \\ln x}{x^{2}}" },
              { step: 2, tex: "f'(x) = \\dfrac{1 - \\ln x}{x^{2}}" },
              { step: 3, tex: '\\ln x = 1 \\iff x = e', tone: 'key' },
              { step: 4, tex: "x<e:\\ f'>0,\\quad x>e:\\ f'<0" },
              { step: 5, tex: '\\max\\,(e,\\,\\tfrac{1}{e})', tone: 'good' },
              { step: 6, tex: 'f(1) = 0' },
              { step: 7, tex: 'x \\to 0^{+}:\\ f \\to -\\infty\\ \\Rightarrow\\ x = 0', tone: 'bad' },
              { step: 8, tex: 'x \\to \\infty:\\ f \\to 0' },
              { step: 9, tex: 'y = 0', tone: 'bad' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'יש כלל כללי למי מנצח?',
      title: 'מי מנצח?',
      steps: ['כן: המעריכית מנצחת', 'זה עוזר לנחש'],
      render: ({ step, stepTime, reduced }) => {
        const drawn = step >= 1 ? (step > 1 || reduced ? 1 : ramp(stepTime, 3)) : 0;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="eˣ, x בריבוע ו-ln x: המעריכית עוקפת את כולם, הלוגריתם הכי איטי"
                x={[-0.4, 5.4]}
                y={[-3, 30]}
                ticks={{ x: [1, 2, 3, 4, 5], y: [10, 20] }}
                curves={[
                  { f: Math.exp, domain: [0, 3.45], tone: 'accent', progress: drawn, label: { text: 'eˣ', at: 3.2, dx: 10, dy: 8 } },
                  { f: (x) => x * x, domain: [0, 5.3], tone: 'primary', progress: drawn, label: { text: 'x²', at: 5, dx: -34, dy: -8 } },
                  { f: Math.log, domain: [0.05, 5.3], tone: 'good', progress: drawn, label: { text: 'ln x', at: 4.6, dx: -10, dy: -14 } },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: 'e^{x} \\gg x^{n} \\gg \\ln x', tone: 'key' },
                { step: 2, tex: '\\dfrac{\\ln x}{x} \\xrightarrow[x\\to\\infty]{} 0' },
                { step: 2, tex: 'x\\,e^{x} \\xrightarrow[x\\to-\\infty]{} 0' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'e בחזקת מינוס x בריבוע.',
      title: 'פעמון: e⁻ˣ²',
      steps: ['הנגזרת: מינוס 2x', 'מתאפסת רק באפס', 'מקסימום ב-0, 1', 'הגרף סימטרי', 'נראה כמו פעמון'],
      render: ({ step, stepTime, reduced }) => {
        const f = (x: number) => Math.exp(-x * x);
        const k = Math.SQRT1_2;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="e בחזקת מינוס x בריבוע: פעמון סימטרי עם מקסימום ב-0, 1"
                x={[-3, 3]}
                y={[-0.3, 1.35]}
                ticks={{ x: [-2, -1, 1, 2], y: [1] }}
                areas={[{ f, from: -3, to: 3, show: step >= 5, progress: step > 5 || reduced ? 1 : ramp(stepTime, 1.5) }]}
                curves={[{ f, progress: step === 0 ? ramp(stepTime, 2.5, 0, reduced) : 1 }]}
                segments={[{ from: [0, -0.2], to: [0, 1.3], tone: 'muted', dashed: true, width: 2, show: step >= 4 }]}
                points={[
                  { at: [0, 1], tone: 'good', label: 'max', place: 'ne', show: step >= 3 },
                  { at: [-k, f(k)], tone: 'accent', show: step >= 4 },
                  { at: [k, f(k)], tone: 'accent', show: step >= 4 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: 'f(x) = e^{-x^{2}}' },
                { step: 1, tex: "f'(x) = -2x\\,e^{-x^{2}}" },
                { step: 2, tex: "f'(x) = 0 \\iff x = 0", tone: 'key' },
                { step: 3, tex: '\\max\\,(0,\\,1)', tone: 'good' },
                { step: 4, node: <span>פיתול ב-<Tex>{'x = \\pm\\tfrac{1}{\\sqrt2} \\approx \\pm 0.71'}</Tex></span> },
                { step: 5, node: <span>פעמון: סימטרי, ושואף ל-0 בשני הצדדים</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אחת: לשכוח את תחום ההגדרה של ln',
      title: 'ארבע טעויות',
      steps: ['שתיים: לכתוב ש-ln של סכום', 'שלוש: לשכוח את נגזרת המעריך', 'ארבע: לנסות לפתור e בחזקת x שווה אפס'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="x = 3,\ x = -1" right="x = 3" note="בודקים תחום ופוסלים" />
          <Mistake show={step >= 1} current={step === 1} wrong="\ln(a+b) = \ln a + \ln b" note="אין חוק ל-ln של סכום" />
          <Mistake show={step >= 2} current={step === 2} wrong="(e^{3x})' = e^{3x}" right="3e^{3x}" />
          <Mistake show={step >= 3} current={step === 3} wrong="e^{x} = 0" right="e^{x} > 0" note="אין פתרון" />
        </Cards>
      ),
    },
    {
      at: 'e בחזקת x: תמיד חיובית',
      title: 'לסיכום',
      steps: ['ln: רק למספרים חיוביים', 'במשוואות מציבים t', 'ובאסימפטוטות', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title={<Tex>{'e^{x}'}</Tex>} current={step === 0}>
              <Tex>{'e^{x} > 0'}</Tex>
              <Tex>{"(e^{x})' = e^{x}"}</Tex>
            </InfoCard>
            <InfoCard show={step >= 1} title={<Tex>\ln x</Tex>} current={step === 1}>
              <Tex>{'x > 0'}</Tex>
              <Tex>{"(\\ln x)' = \\tfrac{1}{x}"}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="משוואות" current={step === 2}>
              <span>
                מציבים <Tex>{'t = e^{x}'}</Tex> ובודקים תחום
              </span>
            </InfoCard>
            <InfoCard show={step >= 3} title="אסימפטוטות" current={step === 3}>
              <Tex>{'e^{x} \\gg x^{n} \\gg \\ln x'}</Tex>
            </InfoCard>
          </Cards>
          <Tag show={step >= 4}>הבא: 6ה · בעיות קיצון</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
