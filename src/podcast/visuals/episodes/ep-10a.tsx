import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex, ramp } from '../kit';
import { Plot, type PlotPoint, type PlotSegment } from '../plot';
import { NumberLine, PlotBox, Reflection } from '../widgets/calculus';
import type { EpisodeVisuals } from '../types';

/* 10א · חוקי חזקות ולוגריתמים. Each scene starts on the caption sentence in `at`. */

const E = Math.E;
const LN2 = Math.log(2);

/** A row of "2" chips: `groups` are counts per factor; chips listed in `gone` (by index) fade out. */
function ChipRow({ groups, gone = [], tones }: { groups: number[]; gone?: number[]; tones?: Array<'primary' | 'accent'> }) {
  let index = -1;
  return (
    <div className="calc-chips">
      {groups.map((count, g) => (
        <span key={g} className="calc-chips" style={{ gap: '0.2rem' }}>
          {g > 0 && <span className="calc-chips-op">·</span>}
          {Array.from({ length: count }, (_, k) => {
            index += 1;
            const faded = gone.includes(index);
            return (
              <span key={k} className="calc-chip" data-tone={tones?.[g] ?? (g % 2 ? 'accent' : 'primary')} style={{ opacity: faded ? 0.25 : 1, textDecoration: faded ? 'line-through' : undefined }}>
                2
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
}

/** f(x) = e^{2x} − 3e^x + 2 (zeros at 0 and ln 2). */
const q4 = (x: number) => Math.exp(2 * x) - 3 * Math.exp(x) + 2;

function Q4Plot({ intercepts, signs, origin }: { intercepts: boolean; signs: boolean; origin: boolean }) {
  return (
    <Plot
      ariaLabel="הגרף של e בחזקת 2x פחות 3 e בחזקת x ועוד 2: חותך את ציר x ב-0 וב-ln 2, ושלילי ביניהם"
      x={[-2.4, 1.2]}
      y={[-0.55, 2.7]}
      ticks={{ y: [1, 2] }}
      curves={[
        { f: q4, domain: [-2.4, 1.16], tone: signs ? 'muted' : 'primary', width: signs ? 2 : 3 },
        { f: q4, domain: [-2.4, 0], tone: 'good', show: signs },
        { f: q4, domain: [0, LN2], tone: 'bad', show: signs },
        { f: q4, domain: [LN2, 1.16], tone: 'good', show: signs },
      ]}
      segments={[
        { from: [-2.4, 0], to: [0, 0], tone: 'good', width: 7, show: signs },
        { from: [LN2, 0], to: [1.2, 0], tone: 'good', width: 7, show: signs },
      ]}
      points={[
        { at: [0, 0], tone: 'accent', label: '0', place: 'nw', show: origin },
        { at: [LN2, 0], tone: 'accent', label: 'ln 2', place: 'se', show: intercepts },
      ]}
    />
  );
}

/** e^x with the levels t = 2, 3 (and, optionally, the impossible t = −1). */
function Levels({ step }: { step: number }) {
  const [l2, l3] = [LN2, Math.log(3)];
  const segments: PlotSegment[] = [
    { from: [-1.6, 2], to: [l2, 2], tone: 'accent', dashed: true, width: 2, show: step >= 3, label: { text: 't = 2', t: 0.15, dy: -10 } },
    { from: [-1.6, 3], to: [l3, 3], tone: 'accent', dashed: true, width: 2, show: step >= 3, label: { text: 't = 3', t: 0.15, dy: -10 } },
    { from: [l2, 2], to: [l2, 0], tone: 'good', dashed: true, width: 2, show: step >= 4 },
    { from: [l3, 3], to: [l3, 0], tone: 'good', dashed: true, width: 2, show: step >= 4 },
    { from: [-1.6, -1], to: [2, -1], tone: 'bad', dashed: true, width: 2.5, show: step >= 5, label: { text: 't = −1', t: 0.12, dy: 26 } },
  ];
  const points: PlotPoint[] = [
    { at: [l2, 2], tone: 'accent', show: step >= 3 },
    { at: [l3, 3], tone: 'accent', show: step >= 3 },
    { at: [l2, 0], tone: 'good', label: 'ln 2', place: 'sw', show: step >= 4 },
    { at: [l3, 0], tone: 'good', label: 'ln 3', place: 'se', show: step >= 4 },
  ];
  return (
    <Plot
      ariaLabel="e בחזקת x פוגשת את הקווים t שווה 2 ו-3, ולעולם לא את t שווה מינוס 1"
      x={[-1.6, 2]}
      y={[-1.6, 4.4]}
      ticks={{ y: [1] }}
      curves={[{ f: Math.exp, domain: [-1.6, 1.45], label: { text: 'eˣ', at: 1.35, dx: 10, dy: 10 } }]}
      segments={segments}
      points={points}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'פרק 10, ואנחנו חוזרים לאלגברה?',
      title: 'כלים לשאלות 4 ו-5',
      steps: ['חוזרים בכוונה.', 'שאלות 4 ו-5', 'אז זה פרק של כלים.', 'בדיוק. ועוד דבר חשוב', 'אז היום לא עובדים רק עם e.'],
      render: ({ step }) =>
        step < 4 ? (
          <div className="vz-center">
            <p className="calc-big">חוזרים לאלגברה, בכוונה</p>
            <Reveal show={step >= 2}>
              <p className="vz-note">מה שמפיל בשאלות 4 ו-5 הוא לא הגזירה, אלא:</p>
            </Reveal>
            <Cards columns={3}>
              <InfoCard show={step >= 2} title="משוואה עם eˣ" tone="bad">
                <Tex>{'e^{2x} - 5e^{x} + 6 = 0'}</Tex>
              </InfoCard>
              <InfoCard show={step >= 2} title="תחום של ln" tone="bad">
                <Tex>{'\\ln(x - 2)'}</Tex>
              </InfoCard>
              <InfoCard show={step >= 2} title="אי-שוויון" tone="bad">
                <Tex>{"f'(x) > 0"}</Tex>
              </InfoCard>
            </Cards>
            <Tag show={step >= 3}>פרק של כלים</Tag>
          </div>
        ) : (
          <div className="vz-center">
            <Tag tone="warn">מיקוד 2027</Tag>
            <p className="calc-big">חזרו גם בסיסים שאינם e</p>
            <div className="calc-row">
              {['2^{x}', '10^{x}', '\\log_{2} x', '\\log_{10} x'].map((tex) => (
                <span key={tex} className="calc-big" style={{ fontSize: '1.25em' }}>
                  <Tex>{tex}</Tex>
                </span>
              ))}
            </div>
            <Reveal show={step >= 5}>
              <p className="vz-note">היום לא עובדים רק עם e</p>
            </Reveal>
          </div>
        ),
    },
    {
      at: 'נתחיל מהחוקים.',
      title: 'חוקי חזקות',
      steps: ['מכפלת חזקות', 'מנה, מחסרים', 'חזקה של חזקה', 'כל מספר בחזקת אפס'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <div className="vz-center">
              {step === 1 && (
                <>
                  <ChipRow groups={[3, 4]} />
                  <Tex>{'= 2^{7}'}</Tex>
                </>
              )}
              {step === 2 && (
                <>
                  <ChipRow groups={[5]} gone={[3, 4]} />
                  <ChipRow groups={[2]} gone={[0, 1]} tones={['accent']} />
                  <Tex>{'\\dfrac{2^{5}}{2^{2}} = 2^{3}'}</Tex>
                </>
              )}
              {step === 3 && (
                <>
                  <ChipRow groups={[2, 2, 2]} tones={['primary', 'primary', 'primary']} />
                  <Tex>{'(2^{2})^{3} = 2^{6}'}</Tex>
                </>
              )}
              {step === 4 && (
                <>
                  <Tex>{'2^{-3} = \\dfrac{1}{2\\cdot2\\cdot2} = \\dfrac{1}{8}'}</Tex>
                </>
              )}
            </div>
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, tex: 'a^{m}\\cdot a^{n} = a^{m+n}' },
              { step: 2, tex: '\\dfrac{a^{m}}{a^{n}} = a^{m-n}' },
              { step: 3, tex: '(a^{m})^{n} = a^{mn}' },
              { step: 4, tex: 'a^{0} = 1,\\quad a^{-n} = \\dfrac{1}{a^{n}}', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומעריך שהוא שבר?',
      title: 'מעריך שבר',
      steps: ['מעריך שבר הוא שורש.', 'a בחזקת m חלקי n', 'דוגמה: 8 בחזקת 2 שלישים', 'השורש השלישי של 8', 'ו-16 בחזקת מינוס חצי'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            size="lg"
            keep={4}
            lines={[
              { step: 1, tex: 'a^{\\frac{1}{n}} = \\sqrt[n]{a}', tone: 'key' },
              { step: 2, tex: 'a^{\\frac{m}{n}} = \\sqrt[n]{a^{m}}', tone: 'key' },
              { step: 3, tex: '8^{\\frac{2}{3}} = \\ ?' },
              { step: 4, tex: '8^{\\frac{2}{3}} = (\\sqrt[3]{8})^{2} = 2^{2} = 4', tone: 'good' },
              { step: 5, tex: '16^{-\\frac{1}{2}} = \\dfrac{1}{\\sqrt{16}} = \\dfrac{1}{4}', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'ולמה זה חשוב לבגרות?',
      title: 'שורש כחזקה',
      steps: ['כי לפני שגוזרים', 'ועוד כלי מאותו ארגז'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <InfoCard show={step >= 1} title="לפני גזירה או אינטגרל" current={step === 1}>
            <Tex>{'\\sqrt{x} = x^{\\frac{1}{2}}'}</Tex>
            <Tex>{'\\dfrac{1}{\\sqrt[3]{x}} = x^{-\\frac{1}{3}}'}</Tex>
          </InfoCard>
          <InfoCard show={step >= 2} title="שורש במכנה: כופלים בצמוד" current={step === 2}>
            <Tex>{'\\dfrac{1}{\\sqrt5 - \\sqrt3}\\cdot\\dfrac{\\sqrt5 + \\sqrt3}{\\sqrt5 + \\sqrt3}'}</Tex>
            <Tex>{'= \\dfrac{\\sqrt5 + \\sqrt3}{5 - 3} = \\dfrac{\\sqrt5 + \\sqrt3}{2}'}</Tex>
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'ומה מיוחד בפונקציה a בחזקת x?',
      title: 'הפונקציה aˣ',
      steps: ['שלוש תכונות', 'היא תמיד חיובית', 'היא עוברת דרך הנקודה 0 פסיק 1', 'וציר x הוא אסימפטוטה', 'הכיוון תלוי בבסיס', 'a בין 0 ל-1'],
      render: ({ step, stepTime, reduced }) => {
        const two = (x: number) => 2 ** x;
        const half = (x: number) => 0.5 ** x;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="2 בחזקת x עולה, חצי בחזקת x יורדת, ושתיהן עוברות ב-0, 1 מעל ציר x"
                x={[-3.2, 3.2]}
                y={[-0.7, 6.2]}
                ticks={{ x: [-2, 2], y: [1, 4] }}
                areas={[{ f: two, from: -3.2, to: 2.55, tone: 'good', show: step === 2 }]}
                curves={[
                  { f: Math.exp, domain: [-3.2, 1.8], tone: 'muted', width: 2, dashed: true, show: step >= 5, label: { text: 'eˣ', at: 1.7, dx: -26, dy: -4 } },
                  { f: two, domain: [-3.2, 2.6], width: step === 5 ? 4.5 : 3, label: { text: '2ˣ', at: 2.45, dx: 10, dy: 8 } },
                  { f: half, domain: [-2.6, 3.2], tone: 'accent', show: step >= 6, progress: step > 6 || reduced ? 1 : ramp(stepTime, 2), label: { text: '(½)ˣ', at: -2.45, dx: -8, dy: -12 } },
                ]}
                segments={[{ from: [-3.2, 0], to: [3.2, 0], tone: 'bad', dashed: true, width: 2.5, show: step >= 4 }]}
                points={[{ at: [0, 1], tone: 'good', r: 7, label: '(0, 1)', place: 'se', show: step >= 3 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'a > 0,\\quad a \\neq 1' },
                { step: 2, tex: 'a^{x} > 0', tone: 'good' },
                { step: 3, tex: 'a^{0} = 1' },
                { step: 4, node: <span>אסימפטוטה <Tex>y = 0</Tex></span> },
                { step: 5, node: <span><Tex>a &gt; 1</Tex>: עולה</span>, tone: 'key' },
                { step: 6, node: <span><Tex>0 &lt; a &lt; 1</Tex>: יורדת</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ולמה דווקא e בכל מקום?',
      title: 'למה דווקא e?',
      steps: ['e הוא בערך 2.718', 'אבל כל בסיס אפשר להפוך ל-e', 'ככה כל מה שאתם יודעים'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            size="lg"
            lines={[
              { step: 1, tex: "e \\approx 2.718,\\quad (e^{x})' = e^{x}" },
              { step: 2, tex: 'a^{x} = e^{x\\ln a}', tone: 'key' },
              { step: 3, tex: "(a^{x})' = a^{x}\\ln a", tone: 'good' },
            ]}
          />
          <Reveal show={step >= 3}>
            <p className="vz-note">
              למשל <Tex>{"(2^{x})' = 2^{x}\\ln 2"}</Tex>
            </p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'טוב, עכשיו הלוגריתם.',
      title: 'לוגריתם = שאלה',
      steps: ['לוגריתם הוא שאלה', 'לוג בבסיס 2 של 8', 'לוג בבסיס 10 של 1000', 'כשכותבים log בלי בסיס'],
      render: ({ step }) => {
        const big = ['a^{\\,\\boxed{?}} = x', 'a^{\\,\\boxed{?}} = x', '2^{\\,\\boxed{3}} = 8', '10^{\\,\\boxed{3}} = 1000', '10^{\\,\\boxed{?}} = x'][step];
        return (
          <div className="vz-center">
            <p className="calc-big">
              <Tex>{big}</Tex>
            </p>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span><Tex>\log_a x</Tex>: באיזו חזקה מעלים את <Tex>a</Tex> כדי לקבל <Tex>x</Tex>?</span>, tone: 'key' },
                { step: 2, tex: '\\log_{2} 8 = 3' },
                { step: 3, tex: '\\log_{10} 1000 = 3' },
                { step: 4, node: <span>בלי בסיס: <Tex>{'\\log x = \\log_{10} x'}</Tex></span> },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'ו-ln x הוא הלוגריתם בבסיס e',
      title: 'ln x',
      steps: ['זאת הפונקציה ההפוכה', 'בוחן: ln של 1?', 'אפס, כי e בחזקת אפס', 'ו-ln של e שווה 1.', 'ושתי זהויות', 'הן מבטלות זו את זו.', 'ודבר אחרון, הכי חשוב מכולם', 'אין לוגריתם של אפס', 'הגרף של ln x עולה'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Reflection
              mix={step === 0 ? 0 : step === 1 ? ramp(stepTime, 2.5, 0.3, reduced) : 1}
              forbid={step >= 7 && step <= 8}
              asymptote={step >= 9}
              points={[
                ...(step >= 3 ? [{ at: [1, 0] as [number, number], label: step >= 9 ? '1' : 'ln 1 = 0', place: 'se' as const }] : []),
                ...(step >= 4 && step < 9 ? [{ at: [E, 1] as [number, number], label: 'ln e = 1', place: 'se' as const }] : []),
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: '\\ln x = y \\iff e^{y} = x', tone: 'key' },
              { step: 1, node: <span>ההפוכה של <Tex>{'e^{x}'}</Tex></span> },
              { step: 2, tex: '\\ln 1 = \\ ?' },
              { step: 3, tex: '\\ln 1 = 0\\quad (e^{0} = 1)', tone: 'good' },
              { step: 4, tex: '\\ln e = 1', tone: 'good' },
              { step: 5, tex: 'e^{\\ln x} = x,\\quad \\ln e^{x} = x', tone: 'key' },
              { step: 6, node: <span>מבטלות זו את זו</span> },
              { step: 7, node: <span>מוגדר רק ל-<Tex>x &gt; 0</Tex></span>, tone: 'bad' },
              { step: 8, node: <span>אין ln של 0 או של מספר שלילי</span>, tone: 'bad' },
              { step: 9, node: <span>עולה, חותך ב-1, אסימפטוטה <Tex>x = 0</Tex></span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'שלושה חוקים, תקפים בכל בסיס.',
      title: 'חוקי הלוג',
      steps: ['לוג של מכפלה', 'לוג של מנה', 'ולוג של חזקה', 'למשל ln 8 שווה', 'ו-log 50 ועוד log 2?', 'סכום לוגים הוא לוג המכפלה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: '\\log(ab) = \\log a + \\log b', tone: 'key' },
              { step: 2, tex: '\\log\\tfrac{a}{b} = \\log a - \\log b', tone: 'key' },
              { step: 3, tex: '\\log a^{n} = n\\log a', tone: 'key' },
            ]}
          />
          <Ledger
            step={step}
            keep={2}
            lines={[
              { step: 4, tex: '\\ln 8 = \\ln 2^{3} = 3\\ln 2', tone: 'good' },
              { step: 5, tex: '\\log 50 + \\log 2 = \\ ?' },
              { step: 6, tex: '\\log 50 + \\log 2 = \\log 100 = 2', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'ועכשיו מעבר בסיס',
      title: 'מעבר בסיס',
      steps: ['למשל לוג בבסיס 2 של 10', 'הגיוני, כי 10 נמצא', 'ככה פותרים כל משוואה'],
      render: ({ step }) => {
        const x10 = Math.log(10) / LN2;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="2 בחזקת x מגיעה ל-10 בערך ב-x שווה 3.32, בין 3 ל-4"
                x={[-0.7, 4.6]}
                y={[-1.6, 17.5]}
                ticks={{ x: [3, 4], y: [8, 16] }}
                curves={[{ f: (x) => 2 ** x, domain: [-0.7, 4.1], label: { text: '2ˣ', at: 4.05, dx: 10, dy: 12 } }]}
                segments={[
                  { from: [-0.7, 10], to: [x10, 10], tone: 'accent', dashed: true, width: 2.5, show: step >= 1, label: { text: 'y = 10', t: 0.18, dy: -10 } },
                  { from: [x10, 10], to: [x10, 0], tone: 'good', dashed: true, width: 2.5, show: step >= 1 },
                  { from: [3, 0], to: [3, 8], tone: 'muted', dashed: true, width: 2, show: step >= 2 },
                  { from: [4, 0], to: [4, 16], tone: 'muted', dashed: true, width: 2, show: step >= 2 },
                ]}
                points={[
                  { at: [x10, 10], tone: 'accent', show: step >= 1 },
                  { at: [x10, 0], tone: 'good', label: '3.32', place: 'sw', show: step >= 1 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: '\\log_{a} x = \\dfrac{\\ln x}{\\ln a}', tone: 'key' },
                { step: 1, tex: '\\log_{2} 10 = \\dfrac{\\ln 10}{\\ln 2} \\approx \\dfrac{2.303}{0.693} \\approx 3.32', tone: 'good' },
                { step: 2, tex: '2^{3} = 8 < 10 < 16 = 2^{4}' },
                { step: 3, node: <span>מספיק ln במחשבון</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'נעבור למשוואות.',
      title: 'משוואה מעריכית',
      steps: ['איך פותרים 2 בחזקת x ועוד 1', 'דרך ראשונה, בסיסים שווים', '8 הוא 2 בחזקת 3', 'מותר להשוות מעריכים', 'ואם אי אפשר להגיע לאותו בסיס?', 'נגיד 5 בחזקת x שווה 20', 'אז דרך שנייה', 'ln של 5 בחזקת x', 'הגיוני, כי 5 בריבוע'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <InfoCard show={step >= 1} title="דרך 1: בסיסים שווים" current={step >= 1 && step <= 4}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '2^{x+1} = 8' },
                { step: 3, tex: '2^{x+1} = 2^{3}\\ \\Rightarrow\\ x + 1 = 3' },
                { step: 3, tex: 'x = 2', tone: 'good' },
                { step: 4, node: <span>מותר: הפונקציה חד-חד-ערכית</span> },
              ]}
            />
          </InfoCard>
          <InfoCard show={step >= 5} title="דרך 2: מפעילים ln" current={step >= 5}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 6, tex: '5^{x} = 20' },
                { step: 8, tex: 'x\\ln 5 = \\ln 20' },
                { step: 8, tex: 'x = \\dfrac{\\ln 20}{\\ln 5} \\approx 1.86', tone: 'good' },
                { step: 9, tex: '5^{2} = 25 > 20' },
              ]}
            />
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'ודרך שלישית, שחוזרת כל שנה',
      title: 'דרך 3: הצבה',
      steps: ['e בחזקת 2x פחות 5', 'מציבים t שווה e בחזקת x', 'מקבלים t בריבוע', 'וחוזרים ל-x', 'נכון. ואם היינו מקבלים t שווה מינוס 1'],
      render: ({ step }) => (
        <Split visual={<Levels step={step} />}>
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, tex: 'e^{2x} - 5e^{x} + 6 = 0' },
              { step: 2, tex: 't = e^{x} > 0,\\quad e^{2x} = t^{2}', tone: 'key' },
              { step: 3, tex: 't^{2} - 5t + 6 = 0 \\ \\Rightarrow\\ t = 2,\\ 3' },
              { step: 4, tex: 'x = \\ln 2,\\quad x = \\ln 3', tone: 'good' },
              { step: 5, node: <span><Tex>t = -1</Tex>: נפסל, כי <Tex>{'e^{x} > 0'}</Tex></span>, tone: 'bad' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומשוואות לוגריתמיות?',
      title: 'תחום הגדרה קודם',
      steps: ['כאן יש כלל ברזל', 'תחום הגדרה קודם.', 'תחום הגדרה קודם.', 'לפני שנוגעים במשוואה', 'דוגמה: ln x ועוד ln של x פחות 2', 'תחום: x גדול מ-0', 'מאחדים', 'מפרקים', 'ומינוס 1 לא בתחום', 'נפסל.'],
      render: ({ step }) =>
        step < 5 ? (
          <div className="vz-center">
            <Tag show={step >= 1}>כלל ברזל</Tag>
            <Reveal show={step >= 2}>
              <p className="calc-big">תחום הגדרה קודם</p>
            </Reveal>
            <Reveal show={step >= 3}>
              <p className="calc-big" style={{ opacity: 0.45 }}>
                תחום הגדרה קודם
              </p>
            </Reveal>
            <Reveal show={step >= 4}>
              <p className="vz-note">
                כל ארגומנט של ln חיובי: <Tex>{'\\ln A \\ \\Rightarrow\\ A > 0'}</Tex>
              </p>
            </Reveal>
          </div>
        ) : (
          <div className="vz-center">
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 5, tex: '\\ln x + \\ln(x-2) = \\ln 3' },
                { step: 6, tex: 'x > 0,\\ \\ x - 2 > 0 \\ \\Rightarrow\\ x > 2', tone: 'key' },
                { step: 7, tex: '\\ln\\big(x(x-2)\\big) = \\ln 3 \\ \\Rightarrow\\ x^{2} - 2x = 3' },
                { step: 8, tex: 'x = 3,\\quad x = -1' },
                { step: 9, node: <span><Tex>x = -1</Tex> לא בתחום</span>, tone: 'bad' },
                { step: 10, tex: 'x = 3', tone: 'good' },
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
                intervals={[{ from: 2, to: 4.8, tone: 'primary', show: step >= 6 }]}
                points={[
                  { x: 2, hollow: true, tone: 'primary', show: step >= 6 },
                  { x: 3, label: step >= 10 ? '✓' : undefined, tone: 'good', show: step >= 8 },
                  { x: -1, label: step >= 9 ? '✗' : undefined, tone: step >= 9 ? 'bad' : 'accent', show: step >= 8 },
                ]}
              />
            </PlotBox>
          </div>
        ),
    },
    {
      at: 'ועוד תבנית: ln של 2x פחות 1',
      title: 'ln A = c',
      steps: ['אפס הוא ln 1', 'באופן כללי'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="ln של 2x פחות 1: מוגדר רק מימין ל-חצי, וחותך את ציר x ב-1"
              x={[-0.4, 4.2]}
              y={[-2.4, 2.6]}
              ticks={{ x: [1, 2, 3, 4] }}
              curves={[{ f: (x) => Math.log(2 * x - 1), domain: [0.505, 4.2], label: { text: 'ln(2x − 1)', at: 3.0, dx: -40, dy: -16 } }]}
              segments={[{ from: [0.5, -2.4], to: [0.5, 2.6], tone: 'bad', dashed: true, width: 2 }]}
              points={[{ at: [1, 0], tone: 'good', r: 7, show: step >= 1 }]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: '\\ln(2x - 1) = 0' },
              { step: 1, tex: '\\ln(2x-1) = \\ln 1' },
              { step: 1, tex: '2x - 1 = 1 \\ \\Rightarrow\\ x = 1', tone: 'good' },
              { step: 2, tex: '\\ln A = c \\iff A = e^{c}', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואי-שוויונות?',
      title: 'אי-שוויונות',
      steps: ['זה מה שמופיע', 'נכון. העיקרון', 'e בחזקת x פחות 1 גדול', 'ו-ln x קטן מ-0'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="e בחזקת x פחות 1 גדולה מ-1 כש-x גדול מ-1; ln x שלילי בין 0 ל-1"
              x={[-1.2, 3.2]}
              y={[-2.3, 3.4]}
              ticks={{ x: [1, 2], y: [1] }}
              curves={[
                { f: (x) => Math.exp(x - 1), domain: [-1.2, 2.2], tone: 'accent', show: step >= 3, label: { text: 'eˣ⁻¹', at: 2.1, dx: -44, dy: -4 } },
                { f: Math.log, domain: [0.1, 3.2], tone: 'primary', show: step >= 2, label: { text: 'ln x', at: 2.9, dx: -20, dy: -14 } },
              ]}
              segments={[
                { from: [-1.2, 1], to: [3.2, 1], tone: 'accent', dashed: true, width: 2, show: step === 3 },
                { from: [1, 0], to: [3.2, 0], tone: 'accent', width: 7, show: step === 3 },
                { from: [0, 0], to: [1, 0], tone: 'primary', width: 7, show: step >= 4 },
              ]}
              points={[
                { at: [1, 1], tone: 'accent', show: step === 3 },
                { at: [1, 0], tone: 'primary', hollow: true, show: step >= 3 },
                { at: [0, 0], tone: 'primary', hollow: true, show: step >= 4 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>כשבודקים סימן של נגזרת</span> },
              { step: 2, node: <span><Tex>{'e^{x}'}</Tex> ו-<Tex>\ln x</Tex> עולות: לא הופכים כיוון</span>, tone: 'key' },
              { step: 3, tex: 'e^{x-1} > 1 = e^{0} \\ \\Rightarrow\\ x > 1', tone: 'good' },
              { step: 4, tex: '\\ln x < 0 \\iff 0 < x < 1', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'דוגמה מתוך נגזרת?',
      title: 'סימן של נגזרת',
      steps: ['נגזרת כמו 1 פחות x', 'e בחזקת מינוס x חיובי', 'התשובה: x קטן מ-1.'],
      render: ({ step }) => {
        const d = (x: number) => (1 - x) * Math.exp(-x);
        return (
          <Split
            visual={
              <Plot
                ariaLabel="1 פחות x כפול e בחזקת מינוס x: חיובית בדיוק כש-x קטן מ-1"
                x={[-1, 4.4]}
                y={[-0.6, 3.4]}
                ticks={{ x: [1, 2, 3], y: [1] }}
                areas={[{ f: d, from: -1, to: 1, tone: 'good', show: step >= 3 }]}
                curves={[
                  { f: (x) => Math.exp(-x), domain: [-1, 4.4], tone: 'accent', dashed: true, width: 2, show: step >= 2, label: { text: 'e⁻ˣ', at: 3.2, dx: 0, dy: -12 } },
                  { f: d, domain: [-1, 4.4], show: step >= 1 },
                ]}
                segments={[{ from: [-1, 0], to: [1, 0], tone: 'good', width: 7, show: step >= 3 }]}
                points={[{ at: [1, 0], tone: 'primary', hollow: true, label: '1', place: 's', show: step >= 1 }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: '(1 - x)\\,e^{-x} > 0' },
                { step: 2, tex: 'e^{-x} > 0 \\ \\Rightarrow\\ 1 - x > 0', tone: 'key' },
                { step: 3, tex: 'x < 1', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואזהרה לבסיס קטן מ-1',
      title: 'בסיס קטן מ-1',
      steps: ['שמינית היא חצי בחזקת 3'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="חצי בחזקת x יורדת, ולכן גדולה משמינית רק כש-x קטן מ-3"
              x={[-1, 4.6]}
              y={[-0.3, 1.9]}
              ticks={{ x: [1, 2, 3], y: [1] }}
              curves={[{ f: (x) => 0.5 ** x, domain: [-0.9, 4.6], tone: 'accent', label: { text: '(½)ˣ', at: -0.5, dx: 12, dy: -4 } }]}
              segments={[
                { from: [-1, 0.125], to: [4.6, 0.125], tone: 'muted', dashed: true, width: 2, label: { text: '1/8', t: 0.95, dy: -10 } },
                { from: [-1, 0], to: [3, 0], tone: 'good', width: 7, show: step >= 1 },
              ]}
              points={[
                { at: [3, 0.125], tone: 'accent', show: step >= 1 },
                { at: [3, 0], tone: 'good', hollow: true, show: step >= 1 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: '(\\tfrac{1}{2})^{x} > \\tfrac{1}{8}' },
              { step: 1, tex: '\\tfrac{1}{8} = (\\tfrac{1}{2})^{3}' },
              { step: 1, node: <span>יורדת: הכיוון מתהפך</span>, tone: 'bad' },
              { step: 1, tex: 'x < 3', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף פתיחה אופייני לשאלה 4',
      title: 'שאלה 4: סעיף א',
      steps: ['נתונה הפונקציה f של x', 'סעיף א: מצאו', 'עם ציר y מציבים', 'אז הגרף עובר דרך הראשית', 'נכון. ועם ציר x', 'e בחזקת x שווה 1 נותן'],
      render: ({ step }) => (
        <Split visual={<Q4Plot origin={step >= 4} intercepts={step >= 6} signs={false} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'f(x) = e^{2x} - 3e^{x} + 2', tone: 'key' },
              { step: 2, node: <span>סעיף א: חיתוך עם הצירים</span> },
              { step: 3, tex: 'f(0) = 1 - 3 + 2 = 0' },
              { step: 4, node: <span>עובר דרך הראשית</span>, tone: 'good' },
              { step: 5, tex: 't = e^{x}:\\ \\ t^{2} - 3t + 2 = 0 \\ \\Rightarrow\\ t = 1,\\ 2' },
              { step: 6, tex: 'x = 0,\\quad x = \\ln 2', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ב: לאילו ערכי x',
      title: 'שאלה 4: סעיף ב',
      steps: ['אותו פירוק', 'e בחזקת x קטן מ-1', 'וזה מתאים לציור'],
      render: ({ step }) => (
        <Split visual={<Q4Plot origin intercepts signs={step >= 2} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>סעיף ב: מתי <Tex>f(x) &gt; 0</Tex>?</span> },
              { step: 1, tex: '(t-1)(t-2) > 0' },
              { step: 1, node: <span><Tex>t &lt; 1</Tex> או <Tex>t &gt; 2</Tex></span>, tone: 'key' },
              { step: 2, node: <span><Tex>x &lt; 0</Tex> או <Tex>x &gt; \ln 2</Tex></span>, tone: 'good' },
              { step: 3, node: <span>חותך ב-0 וב-ln 2, ושלילי ביניהם</span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'בדיוק. סעיף ג מחליף פונקציה',
      title: 'שאלה 4: סעיף ג',
      steps: ['תחום הגדרה: x בריבוע פחות 4', 'חיתוך עם ציר x', 'x בריבוע שווה 5', 'ושניהם בתחום'],
      render: ({ step }) => {
        const g = (x: number) => Math.log(x * x - 4);
        const r5 = Math.sqrt(5);
        return (
          <Split
            visual={
              <Plot
                ariaLabel="ln של x בריבוע פחות 4: מוגדר רק מחוץ לקטע בין מינוס 2 ל-2, וחותך את ציר x בפלוס מינוס שורש 5"
                x={[-4.6, 4.6]}
                y={[-2.6, 3]}
                ticks={{ x: [-2, 2] }}
                areas={[{ f: () => 9, g: () => -9, from: -2, to: 2, tone: 'bad', show: step >= 1 }]}
                curves={[
                  { f: g, domain: [-4.6, -2.002] },
                  { f: g, domain: [2.002, 4.6] },
                ]}
                segments={[
                  { from: [-2, -2.6], to: [-2, 3], tone: 'bad', dashed: true, width: 2, show: step >= 1 },
                  { from: [2, -2.6], to: [2, 3], tone: 'bad', dashed: true, width: 2, show: step >= 1 },
                ]}
                points={[
                  { at: [-r5, 0], tone: 'good', label: '−√5', place: 'nw', show: step >= 3 },
                  { at: [r5, 0], tone: 'good', label: '√5', place: 'ne', show: step >= 3 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: 'g(x) = \\ln(x^{2} - 4)' },
                { step: 1, tex: 'x^{2} - 4 > 0' },
                { step: 1, node: <span><Tex>x &lt; -2</Tex> או <Tex>x &gt; 2</Tex></span>, tone: 'key' },
                { step: 2, tex: '\\ln(x^{2} - 4) = 0 \\ \\Rightarrow\\ x^{2} - 4 = 1' },
                { step: 3, tex: 'x = \\pm\\sqrt{5}' },
                { step: 4, tex: '\\sqrt{5} \\approx 2.24 > 2\\ \\ \\checkmark', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אחת: ln של סכום הוא לא',
      title: 'חמש טעויות',
      steps: ['שתיים: לפתור משוואה לוגריתמית', 'שלוש: לנסות לפתור e בחזקת x שווה מינוס 2', 'ארבע: לבלבל בין ln', 'וחמש: לשכוח להפוך'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="e^{a+b} = e^{a} + e^{b}" right="e^{a}\cdot e^{b}" note="וגם ln של סכום אינו סכום הלוגים" />
          <Mistake show={step >= 1} current={step === 1} wrong="x = 3,\ x = -1" right="x = 3" note="תחום הגדרה קודם" />
          <Mistake show={step >= 2} current={step === 2} wrong="e^{x} = -2" note="אין פתרון: eˣ תמיד חיובית" />
          <Mistake show={step >= 3} current={step === 3} wrong="\ln x^{2} = (\ln x)^{2}" right="\ln x^{2} = 2\ln x\ \ (x>0)" />
          <Mistake show={step >= 4} current={step === 4} wrong="(\tfrac12)^{x} > \tfrac18 \Rightarrow x > 3" right="x < 3" note="בסיס קטן מ-1: הופכים כיוון" />
        </Cards>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['מעריך שבר הוא שורש', 'הלוגריתם הוא הפונקציה ההפוכה', 'שלושה חוקי לוג', 'משוואה מעריכית:', 'משוואה לוגריתמית:', 'ואי-שוויון:', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3}>
            <InfoCard show={step >= 1} title="מעריך שבר" current={step === 1}>
              <Tex>{'\\sqrt{x} = x^{\\frac{1}{2}}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="לוגריתם" current={step === 2}>
              <span>
                הפוך לחזקה, רק ל-<Tex>x &gt; 0</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 3} title="חוקי לוג" current={step === 3}>
              <Tex>{'\\log_{a} x = \\tfrac{\\ln x}{\\ln a}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 4} title="משוואה מעריכית" current={step === 4}>
              <span>
                בסיסים, ln, או הצבה <Tex>{'t > 0'}</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 5} title="משוואה לוגריתמית" current={step === 5}>
              <span>תחום הגדרה קודם</span>
            </InfoCard>
            <InfoCard show={step >= 6} title="אי-שוויון" current={step === 6}>
              <span>e ו-ln: לא הופכים כיוון</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 7}>הבא: 10ב · גדילה ודעיכה</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
