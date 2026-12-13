import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex, ramp } from '../kit';
import { Plot } from '../plot';
import { settle, sweep } from '../widgets/calculus';
import type { EpisodeVisuals } from '../types';

/* 6ו · אינטגרלים: פונקציה קדומה, שטחים ונפחי סיבוב. Each scene starts on the caption sentence in `at`. */

const PI = Math.PI;
const E = Math.E;

/** A small plot for a card: one curve and the area under it. */
function MiniArea({ f, x, y, from, to, domain, labels, ariaLabel }: { f: (x: number) => number; x: [number, number]; y: [number, number]; from: number; to: number; domain?: [number, number]; labels: Array<[number, string]>; ariaLabel: string }) {
  return (
    <Plot
      ariaLabel={ariaLabel}
      x={x}
      y={y}
      width={400}
      height={260}
      size={40}
      areas={[{ f, from, to, tone: 'good' }]}
      curves={[{ f, domain, width: 4 }]}
      labels={labels.map(([at, text]) => ({ at: [at, y[0] + (y[1] - y[0]) * 0.02] as [number, number], text, tone: 'muted' as const, size: 40 }))}
    />
  );
}

/** x² − 1 on [0, 2]: below the axis up to 1, above it after. */
function SplitArea({ step, signs }: { step: number; signs: boolean }) {
  const f = (x: number) => x * x - 1;
  return (
    <Plot
      ariaLabel="x בריבוע פחות 1 בין 0 ל-2: חלק מתחת לציר וחלק מעליו"
      x={[-0.4, 2.4]}
      y={[-1.5, 3.4]}
      ticks={{ x: [1, 2], y: [3] }}
      areas={[
        { f: () => 0, g: f, from: 0, to: 1, tone: 'bad', show: step >= 1 },
        { f, from: 1, to: 2, tone: 'good', show: step >= 1 },
      ]}
      curves={[{ f, domain: [-0.3, 2.15], label: { text: 'x² − 1', at: 2.05, dx: -100, dy: -6 } }]}
      segments={[{ from: [1, -1.4], to: [1, 3.3], tone: 'accent', dashed: true, width: 2.5, show: step >= 2 }]}
      labels={[
        { at: [0.5, -0.55], text: '−2/3', tone: 'bad', show: signs },
        { at: [1.68, 0.55], text: '+4/3', tone: 'good', show: signs },
      ]}
    />
  );
}

/** The region between y = 2x and y = x², optionally shifted down to show it does not matter. */
function Between({ shift, probe, labels }: { shift: number; probe: boolean; labels: boolean }) {
  const top = (x: number) => 2 * x + shift;
  const bottom = (x: number) => x * x + shift;
  return (
    <Plot
      ariaLabel="השטח בין הישר y שווה 2x לפרבולה y שווה x בריבוע, בין 0 ל-2"
      x={[-0.6, 2.7]}
      y={[-3.4, 5.2]}
      ticks={{ x: [1, 2] }}
      areas={[{ f: top, g: bottom, from: 0, to: 2, tone: 'good' }]}
      curves={[
        { f: top, domain: [-0.5, 2.6], tone: 'primary', label: labels ? { text: 'y = 2x', at: 2.35, dx: -30, dy: -16 } : undefined },
        { f: bottom, domain: [-0.5, 2.55], tone: 'accent', label: labels ? { text: 'y = x²', at: 1.55, dx: 14, dy: 22 } : undefined },
      ]}
      segments={[{ from: [1, -3.3], to: [1, 5.1], tone: 'muted', dashed: true, width: 2, show: probe }]}
      points={[
        { at: [0, shift], tone: 'text', show: !probe && Math.abs(shift) < 0.01 },
        { at: [2, 4 + shift], tone: 'text', show: !probe && Math.abs(shift) < 0.01 },
        { at: [1, 2], tone: 'primary', label: '2', place: 'nw', show: probe },
        { at: [1, 1], tone: 'accent', label: '1', place: 'se', show: probe },
      ]}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'תת-הפרק האחרון. אינטגרלים.',
      title: 'אינטגרלים',
      steps: ['עד עכשיו התחלנו מפונקציה', 'עכשיו הולכים אחורה', 'ומה שמדהים הוא'],
      render: ({ step, stepTime, reduced }) => {
        const f = (x: number) => 1.6 + 0.8 * Math.sin(1.4 * x) + 0.15 * x;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="שטח מתחת לגרף מעוקל"
                x={[-0.3, 5]}
                y={[-0.4, 3.4]}
                areas={[{ f, from: 0.6, to: 4.4, tone: 'good', show: step >= 3, progress: step > 3 || reduced ? 1 : ramp(stepTime, 2.5) }]}
                curves={[{ f, domain: [0.2, 4.8] }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>גזירה: <Tex>{"F \\ \\longrightarrow\\ F' = f"}</Tex></span> },
                { step: 2, node: <span>אינטגרל: <Tex>{'f \\ \\longrightarrow\\ F'}</Tex></span>, tone: 'key' },
                { step: 3, node: <span>שטחים של צורות מעוקלות</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'מה זו פונקציה קדומה?',
      title: 'פונקציה קדומה',
      steps: ['F היא פונקציה קדומה של f', 'ויש תמיד אינסוף כאלה', 'הנגזרת של קבוע היא אפס'],
      render: ({ step, stepTime, reduced }) => {
        const family = [-2, -1, 0, 1, 2];
        const c = step >= 2 && !reduced ? sweep(stepTime, 0, 2, 5) : 0;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="המשפחה x בריבוע ועוד C: כל הגרפים מוזזים למעלה ולמטה, ובאותו x השיפוע שווה"
                x={[-2.3, 2.3]}
                y={[-2.6, 5.6]}
                ticks={{ x: [1] }}
                curves={[
                  ...family.map((k) => ({ f: (x: number) => x * x + k, tone: 'muted' as const, width: 1.8, show: step >= 2 })),
                  { f: (x: number) => x * x + c, width: 3.5, label: { text: 'x² + C', at: -1.9, dx: 14, dy: 4 } },
                ]}
                segments={family.map((k) => ({ from: [0.35, 1 + k - 1.3] as [number, number], to: [1.65, 1 + k + 1.3] as [number, number], tone: 'accent' as const, width: 2.5, show: step >= 3 }))}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: "F'(x) = f(x)", tone: 'key' },
                { step: 1, tex: "(x^{2})' = 2x" },
                { step: 2, tex: '\\int 2x\\,dx = x^{2} + C', tone: 'key' },
                { step: 3, tex: "(C)' = 0" },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'והכללים?',
      title: 'הכללים',
      steps: ['x בחזקת n: מעלים', 'כלומר x בחזקת n ועוד 1', 'זה עובד לכל n חוץ ממינוס 1', 'ולמינוס 1', 'e בחזקת x נשארת', 'סינוס x הופך למינוס', 'וקוסינוס x הופך לסינוס'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="vz-note">הפוך מהגזירה</p>
          <Cards columns={3}>
            <InfoCard show={step >= 1} title="חזקה" current={step >= 1 && step <= 3}>
              {step >= 2 ? <Tex>{'\\int x^{n}dx = \\dfrac{x^{n+1}}{n+1}'}</Tex> : <span>מעלים ב-1, מחלקים</span>}
              <Reveal show={step >= 3}>
                <span className="vz-small">
                  חוץ מ-<Tex>n = -1</Tex>
                </span>
              </Reveal>
            </InfoCard>
            <InfoCard show={step >= 4} title={<Tex>{'n = -1'}</Tex>} current={step === 4}>
              <Tex>{'\\int \\tfrac{1}{x}\\,dx = \\ln|x|'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 5} title={<Tex>{'e^{x}'}</Tex>} current={step === 5}>
              <Tex>{'\\int e^{x}dx = e^{x}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 6} title={<Tex>\sin</Tex>} tone="key" current={step === 6}>
              <Tex>{'\\int \\sin x\\,dx = -\\cos x'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 7} title={<Tex>\cos</Tex>} current={step === 7}>
              <Tex>{'\\int \\cos x\\,dx = \\sin x'}</Tex>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 2}>
            <p className="vz-note">
              ותמיד <Tex>+\,C</Tex>
            </p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'רגע, מינוס קוסינוס?',
      title: 'בודקים בגזירה',
      steps: ['הדרך הבטוחה: תגזור', 'מינוס קוסינוס x נגזר', 'עובד. זה הטיפ'],
      render: ({ step, stepTime, reduced }) => {
        const a = step >= 2 ? (reduced ? 1.1 : sweep(stepTime, 0.4, 2.9, 6)) : 1.1;
        const slope = Math.sin(a);
        const y0 = -Math.cos(a);
        return (
          <Split
            visual={
              <Plot
                ariaLabel="מינוס קוסינוס x: השיפוע שלו בכל נקודה שווה לסינוס x"
                x={[-0.3, 2 * PI + 0.3]}
                y={[-1.5, 1.6]}
                ticks={{ y: [-1, 1] }}
                curves={[
                  { f: (x) => -Math.cos(x), tone: 'accent', label: { text: '−cos x', at: 4.1, dx: 8, dy: -6 } },
                  { f: Math.sin, tone: 'primary', dashed: true, width: 2.2, show: step >= 2, label: { text: 'sin x', at: 1.5, dx: -10, dy: -14 } },
                ]}
                segments={[{ from: [a - 0.9, y0 - 0.9 * slope], to: [a + 0.9, y0 + 0.9 * slope], tone: 'text', width: 2.5, show: step >= 2 }]}
                points={[
                  { at: [a, y0], tone: 'accent', show: step >= 2 },
                  { at: [a, slope], tone: 'primary', show: step >= 2 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: '\\int \\sin x\\,dx = -\\cos x + C\\ \\ ?' },
                { step: 1, node: <span>גוזרים את התשובה</span>, tone: 'key' },
                { step: 2, tex: "(-\\cos x)' = -(-\\sin x) = \\sin x", tone: 'good' },
              ]}
            />
            <Tag tone="good" show={step >= 3}>
              כל תשובה נבדקת בגזירה
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'ומה עם שרשרת?',
      title: 'פנימית לינארית',
      steps: ['כשהפונקציה הפנימית לינארית', 'האינטגרל של 2x ועוד 1 ברביעית', 'כלומר חלקי 10', 'קוסינוס 3x הופך', 'ו-e בחזקת 2x'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, node: <span>פנימית לינארית: מחלקים במקדם של <Tex>x</Tex></span>, tone: 'key' },
              { step: 2, tex: '\\int (2x+1)^{4}dx = \\dfrac{(2x+1)^{5}}{5}\\cdot\\dfrac{1}{2}' },
              { step: 3, tex: '= \\dfrac{(2x+1)^{5}}{10} + C', tone: 'good' },
              { step: 4, tex: '\\int \\cos 3x\\,dx = \\dfrac{\\sin 3x}{3} + C' },
              { step: 5, tex: '\\int e^{2x}dx = \\dfrac{e^{2x}}{2} + C' },
            ]}
          />
          <Reveal show={step === 3}>
            <p className="vz-note">
              בדיקה: <Tex>{"\\Big(\\tfrac{(2x+1)^{5}}{10}\\Big)' = \\tfrac{5\\cdot 2}{10}(2x+1)^{4}"}</Tex>
            </p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ואם הפנימית לא לינארית?',
      title: 'מונה = נגזרת המכנה',
      steps: ['אז מחפשים את התבנית', 'הכי נפוץ: פונקציה שמחולקת', 'למשל 2x חלקי x בריבוע', 'האינטגרל הוא ln של המכנה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            size="lg"
            lines={[
              { step: 1, node: <span>מחפשים את נגזרת הפנימית מבחוץ</span> },
              { step: 2, tex: "\\int \\dfrac{g'(x)}{g(x)}\\,dx = \\ln|g(x)| + C", tone: 'key' },
              { step: 3, tex: "\\int \\dfrac{2x}{x^{2}+1}\\,dx,\\quad (x^{2}+1)' = 2x" },
              { step: 4, tex: '= \\ln(x^{2}+1) + C', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'שאלה נפוצה: הנגזרת של f',
      title: 'מוצאים את C',
      steps: ['פונקציה קדומה: 2x בשלישית', 'מציב 1: 2 פחות 2', 'מדויק. הנקודה נותנת'],
      render: ({ step, stepTime, reduced }) => {
        const base = (x: number) => 2 * x ** 3 - 2 * x;
        const c = step <= 1 ? (step === 1 && !reduced ? sweep(stepTime, 0, 2.5, 5) : 0) : step === 2 ? settle(0, 5, stepTime, 2.5, reduced) : 5;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="המשפחה 2x בשלישית פחות 2x ועוד C, והגרף היחיד שעובר בנקודה 1, 5"
                x={[-1.9, 1.9]}
                y={[-4, 10.5]}
                ticks={{ x: [1], y: [5] }}
                curves={[
                  { f: base, tone: 'muted', width: 2, dashed: true, show: step >= 1 },
                  { f: (x) => base(x) + c, tone: step >= 3 || (step === 2 && c > 4.95) ? 'good' : 'primary', show: step >= 1, width: 3.5 },
                ]}
                points={[{ at: [1, 5], tone: 'accent', label: '(1, 5)', place: 'e', r: 8 }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: "f'(x) = 6x^{2} - 2,\\quad (1,\\,5)" },
                { step: 1, tex: 'f(x) = 2x^{3} - 2x + C' },
                { step: 2, tex: '2 - 2 + C = 5 \\ \\Rightarrow\\ C = 5', tone: 'key' },
                { step: 3, tex: 'f(x) = 2x^{3} - 2x + 5', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה זה אינטגרל מסוים?',
      title: 'אינטגרל מסוים',
      steps: ['אינטגרל עם גבולות', 'מחשבים: הפונקציה הקדומה ב-b', 'כאן כבר לא צריך C', 'והמשמעות הגרפית'],
      render: ({ step, stepTime, reduced }) => {
        const f = (x: number) => 1.2 + 0.7 * Math.sin(1.2 * x - 0.6) + 0.2 * x;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="האינטגרל המסוים מ-a עד b: השטח בין הגרף לציר x"
                x={[-0.3, 5]}
                y={[-0.6, 3.2]}
                areas={[{ f, from: 1, to: 4, tone: 'good', show: step >= 4, progress: step > 4 || reduced ? 1 : ramp(stepTime, 2) }]}
                curves={[{ f, domain: [0.2, 4.8] }]}
                segments={[
                  { from: [1, 0], to: [1, f(1)], tone: 'muted', dashed: true, width: 2, show: step >= 1 },
                  { from: [4, 0], to: [4, f(4)], tone: 'muted', dashed: true, width: 2, show: step >= 1 },
                ]}
                labels={[
                  { at: [1, -0.45], text: 'a', tone: 'accent', show: step >= 1 },
                  { at: [4, -0.45], text: 'b', tone: 'accent', show: step >= 1 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '\\int_{a}^{b} f(x)\\,dx' },
                { step: 2, tex: '= F(b) - F(a)', tone: 'key' },
                { step: 3, tex: '(F(b)+C) - (F(a)+C)' },
                { step: 4, node: <span>מעל הציר: שווה לשטח</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'דוגמאות קצרות: השטח מתחת לסינוס',
      title: 'שלוש דוגמאות',
      steps: ['השטח מתחת ל-e בחזקת x', 'והשטח מתחת ל-1 חלקי x'],
      render: ({ step }) => (
        <Cards columns={3}>
          <InfoCard title={<Tex>{'\\sin x'}</Tex>} current={step === 0}>
            <MiniArea ariaLabel="השטח מתחת לסינוס מ-0 עד פאי" f={Math.sin} x={[-0.3, 3.5]} y={[-0.35, 1.25]} from={0} to={PI} domain={[0, 3.4]} labels={[[PI, 'π']]} />
            <Tex>{'\\int_{0}^{\\pi}\\sin x\\,dx'}</Tex>
            <Tex>{'= 1 + 1 = 2'}</Tex>
          </InfoCard>
          <InfoCard show={step >= 1} title={<Tex>{'e^{x}'}</Tex>} current={step === 1}>
            <MiniArea ariaLabel="השטח מתחת ל-e בחזקת x מ-0 עד 1" f={Math.exp} x={[-0.4, 1.5]} y={[-0.8, 3.2]} from={0} to={1} domain={[-0.35, 1.3]} labels={[[1, '1']]} />
            <Tex>{'\\int_{0}^{1} e^{x}dx = e - 1'}</Tex>
          </InfoCard>
          <InfoCard show={step >= 2} title={<Tex>{'\\tfrac{1}{x}'}</Tex>} current={step === 2}>
            <MiniArea ariaLabel="השטח מתחת ל-1 חלקי x מ-1 עד e" f={(x) => 1 / x} x={[-0.2, 3.4]} y={[-0.45, 1.7]} from={1} to={E} domain={[0.6, 3.3]} labels={[[1, '1'], [E, 'e']]} />
            <Tex>{'\\int_{1}^{e} \\tfrac{1}{x}\\,dx = 1'}</Tex>
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'ומה אם הגרף מתחת לציר?',
      title: 'מתחת לציר',
      steps: ['אז האינטגרל יוצא שלילי', 'האינטגרל של x בריבוע פחות 4'],
      render: ({ step, stepTime, reduced }) => {
        const f = (x: number) => x * x - 4;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="x בריבוע פחות 4 בין 0 ל-2: כולו מתחת לציר"
                x={[-0.5, 2.7]}
                y={[-4.6, 2.6]}
                ticks={{ x: [2], y: [-4] }}
                areas={[{ f: () => 0, g: f, from: 0, to: 2, tone: 'bad', show: step >= 1, progress: step > 1 || reduced ? 1 : ramp(stepTime, 1.5) }]}
                curves={[{ f, domain: [-0.4, 2.55], label: { text: 'x² − 4', at: 2.45, dx: -90, dy: -8 } }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>האינטגרל שלילי, השטח הוא הערך המוחלט</span>, tone: 'key' },
                { step: 2, tex: '\\int_{0}^{2} (x^{2} - 4)\\,dx = \\tfrac{8}{3} - 8 = -\\tfrac{16}{3}', tone: 'bad' },
                { step: 2, tex: 'S = \\tfrac{16}{3}', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה אם הגרף חוצה את הציר באמצע?',
      title: 'המלכודת: לפצל',
      steps: ['זו המלכודת הגדולה', 'צריך לפצל', 'דוגמה: x בריבוע פחות 1', 'מ-0 עד 1 הגרף מתחת', 'מ-1 עד 2 הוא מעל', 'השטח הכולל'],
      render: ({ step }) => (
        <Split visual={<SplitArea step={step >= 3 ? 2 : step >= 2 ? 2 : 0} signs={false} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>המלכודת הגדולה</span>, tone: 'bad' },
              { step: 2, node: <span>מפצלים בנקודת החיתוך עם הציר</span>, tone: 'key' },
              { step: 3, tex: 'f(x) = x^{2} - 1,\\quad [0,\\,2]' },
              { step: 4, tex: '\\int_{0}^{1} (x^{2}-1)\\,dx = -\\tfrac{2}{3}', tone: 'bad' },
              { step: 5, tex: '\\int_{1}^{2} (x^{2}-1)\\,dx = \\tfrac{4}{3}' },
              { step: 6, tex: 'S = \\tfrac{2}{3} + \\tfrac{4}{3} = 2', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואם הייתי מחשב אינטגרל אחד',
      title: 'אינטגרל אחד: שגוי',
      steps: ['היית מקבל שני שלישים', 'תשובה שגויה', 'לכן תמיד, לפני שמחשבים'],
      render: ({ step }) => (
        <Split visual={<SplitArea step={2} signs={step >= 1} />}>
          <Mistake show current={step <= 2} wrong="\int_0^2 (x^2-1)\,dx = \tfrac23" right={step >= 2 ? 'S = 2' : undefined} note={step >= 1 ? 'החלקים מקזזים זה את זה' : undefined} />
          <Tag show={step >= 3}>קודם חיתוכים עם הציר ושרטוט</Tag>
        </Split>
      ),
    },
    {
      at: 'שטח בין שני גרפים',
      title: 'שטח בין גרפים',
      steps: ['והדבר היפה: זה עובד', 'דוגמה: השטח בין y שווה 2x', 'נקודות חיתוך: x בריבוע', 'ביניהן הישר מעל', 'האינטגרל של 2x פחות x בריבוע', 'השטח: 4 שלישים.'],
      render: ({ step, stepTime, reduced }) => {
        const shift = step === 1 && !reduced ? -sweep(stepTime, 0, 2.6, 5) : 0;
        return (
          <Split visual={<Between shift={shift} probe={false} labels={step >= 2} />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>עליונה פחות תחתונה, בין נקודות החיתוך</span>, tone: 'key' },
                { step: 1, node: <span>גם כשחלק מהאזור מתחת לציר</span> },
                { step: 3, tex: 'x^{2} = 2x \\ \\Rightarrow\\ x = 0,\\ 2' },
                { step: 4, node: <span><Tex>{'2x \\ge x^{2}'}</Tex> בקטע <Tex>{'[0,\\,2]'}</Tex></span> },
                { step: 5, tex: '\\int_{0}^{2}(2x - x^{2})\\,dx = 4 - \\tfrac{8}{3}' },
                { step: 6, tex: 'S = \\tfrac{4}{3}', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואיך יודעים מי למעלה?',
      title: 'מי למעלה?',
      steps: ['מציבים נקודה באמצע', 'הישר נותן 2', 'אז הישר למעלה.'],
      render: ({ step }) => (
        <Split visual={<Between shift={0} probe={step >= 1} labels />}>
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: 'x = 1' },
              { step: 2, tex: '2\\cdot 1 = 2,\\quad 1^{2} = 1' },
              { step: 3, node: <span>הישר למעלה</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'לפעמים נותנים את השטח',
      title: 'מוצאים את הגבול',
      steps: ['למשל: השטח מתחת ל-x בריבוע', 'a בשלישית חלקי 3'],
      render: ({ step, stepTime, reduced }) => {
        const a = step === 0 ? 2 : step === 1 ? (reduced ? 3 : sweep(stepTime, 1.6, 3.3, 5)) : settle(3.3, 3, stepTime, 1.2, reduced);
        const area = a ** 3 / 3;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="השטח מתחת ל-x בריבוע מ-0 עד a; כש-a שווה 3 השטח 9"
                x={[-0.4, 3.7]}
                y={[-1.2, 12.5]}
                ticks={{ x: [3], y: [9] }}
                areas={[{ f: (x) => x * x, from: 0, to: a, tone: step >= 2 && Math.abs(a - 3) < 0.02 ? 'good' : 'primary' }]}
                curves={[{ f: (x) => x * x, domain: [-0.3, 3.55], label: { text: 'x²', at: 3.4, dx: 10, dy: 10 } }]}
                segments={[{ from: [a, 0], to: [a, a * a], tone: 'accent', width: 3 }]}
                labels={[
                  { at: [a, -1.05], text: 'a', tone: 'accent' },
                  { at: [a * 0.72, a * a * 0.18], text: area.toFixed(1), tone: 'text', show: a > 1.5 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>נתון השטח, מחפשים את הגבול</span> },
                { step: 1, tex: '\\int_{0}^{a} x^{2}\\,dx = 9', tone: 'key' },
                { step: 2, tex: '\\tfrac{a^{3}}{3} = 9 \\ \\Rightarrow\\ a^{3} = 27 \\ \\Rightarrow\\ a = 3', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ונפח של גוף סיבוב?',
      title: 'נפח גוף סיבוב',
      steps: ['הנפח שלו הוא פאי כפול', 'דוגמה: שורש x מ-0 עד 4', 'ואם מסובבים את השטח שבין שני גרפים'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tag tone="warn">לא בבחינה (מיקוד 2027)</Tag>
          <Split
            visual={
              <Plot
                ariaLabel="סיבוב השטח מתחת לשורש x סביב ציר x: כל פרוסה היא עיגול"
                x={[-0.4, 4.6]}
                y={[-2.6, 2.6]}
                curves={[
                  { f: Math.sqrt, domain: [0, 4.3], tone: 'primary' },
                  { f: (x) => -Math.sqrt(x), domain: [0, 4.3], tone: 'muted', dashed: true, width: 2 },
                  ...[1, 2, 3, 4].map((x0) => ({ param: (t: number) => [x0 + 0.22 * Math.sqrt(x0) * Math.cos(t), Math.sqrt(x0) * Math.sin(t)] as [number, number], t: [0, 2 * PI] as [number, number], tone: 'muted' as const, width: 2 })),
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'V = \\pi\\int_{a}^{b} f^{2}(x)\\,dx' },
                { step: 2, tex: '\\pi\\int_{0}^{4} x\\,dx = 8\\pi' },
                { step: 3, tex: 'V = \\pi\\int_{a}^{b} \\big(f^{2} - g^{2}\\big)\\,dx' },
                { step: 3, tex: '\\pi\\int_{0}^{1} (x^{2} - x^{4})\\,dx = \\tfrac{2\\pi}{15}' },
              ]}
            />
          </Split>
        </div>
      ),
    },
    {
      at: 'אחת: לשכוח את C',
      title: 'חמש טעויות',
      steps: ['שתיים: לחשב שטח', 'שלוש: להחליף את סדר', 'ארבע: בנפח', 'חמש: לחלק בנגזרת הפנימית'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="\int 2x\,dx = x^2" right="x^2 + C" />
          <Mistake show={step >= 1} current={step === 1} wrong="\int_0^2 (x^2-1)\,dx = \tfrac23" right="S = 2" note="מפצלים בחיתוך עם הציר" />
          <Mistake show={step >= 2} current={step === 2} wrong="F(a) - F(b)" right="F(b) - F(a)" />
          <Mistake show={step >= 3} current={step === 3} wrong="V = \int f\,dx" right="V = \pi\int f^2\,dx" note="לא בבחינה (מיקוד 2027)" />
          <Mistake show={step >= 4} current={step === 4} wrong="\int (x^2+1)^3dx = \frac{(x^2+1)^4}{4\cdot 2x}" note="מחלקים במקדם רק כשהפנימית לינארית" />
        </Cards>
      ),
    },
    {
      at: 'אינטגרל הוא הפעולה ההפוכה',
      title: 'לסיכום',
      steps: ['אינטגרל מסוים הוא F של b', 'שטח: משרטטים', 'ונפח: פאי כפול', 'ובזה סיימנו את כל הסדרה', 'והעצה האחרונה'],
      render: ({ step }) =>
        step < 4 ? (
          <Cards columns={2}>
            <InfoCard title="הפוך מגזירה" current={step === 0}>
              <span>כל תשובה נבדקת בגזירה</span>
            </InfoCard>
            <InfoCard show={step >= 1} title="אינטגרל מסוים" current={step === 1}>
              <Tex>{'\\int_{a}^{b} f\\,dx = F(b) - F(a)'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="שטח" current={step === 2}>
              <span>משרטטים, חיתוכים, עליונה פחות תחתונה</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="נפח" current={step === 3}>
              <Tex>{'\\pi\\int f^{2}\\,dx'}</Tex>
              <Tag tone="warn">לא בבחינה</Tag>
            </InfoCard>
          </Cards>
        ) : (
          <div className="vz-center">
            <p className="calc-big">סיימנו את כל הסדרה</p>
            <div className="calc-row">
              {['סדרות', 'הסתברות', 'גאומטריה', 'מרחב', 'מרוכבים', 'חדו״א'].map((topic) => (
                <Tag key={topic} tone="good">
                  {topic}
                </Tag>
              ))}
            </div>
            <Reveal show={step >= 5}>
              <p className="vz-note">העצה האחרונה: לתרגל מבחני בגרות קודמים, עם שעון. בהצלחה!</p>
            </Reveal>
          </div>
        ),
    },
  ],
};

export default visuals;
