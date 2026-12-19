import { Cards, InfoCard, Ledger, Question, Reveal, Split, Tag, Tex } from '../kit';
import { Plot } from '../plot';
import type { EpisodeVisuals } from '../types';
import { Chips, FactorBars, Pitfall, Rule, run } from '../widgets/word';

/* 10ב · גדילה ודעיכה. Each scene starts on the caption sentence in `at`. */

const exp = (m0: number, q: number, shift = 0) => (t: number) => m0 * Math.pow(q, t - shift);

/** The medicine story, shared by four scenes: M(t) = 200 · 0.8^t. */
function Medicine({ progress = 1, at3 = false, half = false, quarter = false, marks = false, second = 0 }: { progress?: number; at3?: boolean; half?: boolean; quarter?: boolean; marks?: boolean; second?: number }) {
  const T = Math.log(0.5) / Math.log(0.8);
  const t4 = Math.log(0.25) / Math.log(0.8);
  const left = 200 * Math.pow(0.8, 6);
  return (
    <Plot
      x={[0, 10.5]}
      y={[0, 290]}
      ticks={{ x: [0, 2, 4, 6, 8, 10], y: [50, 100, 200] }}
      axisNames={{ x: 'שעות', y: 'מ״ג' }}
      ariaLabel="כמות התרופה בדם: 200 כפול 0.8 בחזקת t"
      curves={[
        { f: exp(200, 0.8), domain: [0, second > 0 ? 6 : 10.5], progress, tone: 'primary' },
        { f: exp(left + 200, 0.8, 6), domain: [6, 10.5], progress: second > 1 ? second - 1 : 0, tone: 'accent', show: second > 1 },
      ]}
      segments={[
        { from: [3, 0], to: [3, 102.4], dashed: true, tone: 'muted', show: at3 },
        { from: [0, 100], to: [10.5, 100], dashed: true, tone: 'muted', show: half },
        { from: [0, 50], to: [10.5, 50], dashed: true, tone: 'bad', show: quarter },
        { from: [6, left], to: [6, left + 200], arrow: true, tone: 'accent', width: 3, progress: Math.min(1, second), show: second > 0 },
      ]}
      points={[
        { at: [0, 200], tone: 'primary', label: '200', place: 'ne' },
        { at: [3, 102.4], tone: 'good', label: '102.4', place: 'ne', show: at3 },
        { at: [T, 100], tone: 'good', label: 'T ≈ 3.1', place: 'ne', show: half },
        { at: [t4, 50], tone: 'good', label: '≈ 6.2', place: 'ne', show: quarter },
        { at: [6, left], tone: 'accent', label: '52.4', place: 'sw', show: second > 0 },
        { at: [6, left + 200], tone: 'accent', label: '252.4', place: 'e', show: second >= 1 },
      ]}
      labels={[
        { at: [T, 18], text: 'T', tone: 'muted', anchor: 'middle', show: marks },
        { at: [2 * T, 18], text: '2T', tone: 'muted', anchor: 'middle', show: marks },
      ]}
    />
  );
}

/** Two towns: 100,000 · 1.02^t against 80,000 · 1.05^t (in thousands). */
function Towns({ progress, meet }: { progress: number; meet: boolean }) {
  const t = Math.log(1.25) / Math.log(1.05 / 1.02);
  return (
    <Plot
      x={[0, 12.5]}
      y={[60, 150]}
      ticks={{ x: [0, 4, 8, 12], y: [80, 100, 120, 140] }}
      axisNames={{ x: 'שנים', y: 'אלפים' }}
      ariaLabel="שתי ערים: 100 אלף שגדלה ב-2 אחוז ו-80 אלף שגדלה ב-5 אחוז"
      curves={[
        { f: exp(100, 1.02), progress, tone: 'primary', label: { text: 'א׳', at: 12, dy: 26 } },
        { f: exp(80, 1.05), progress, tone: 'accent', label: { text: 'ב׳', at: 11.6, dx: -18 } },
      ]}
      segments={[{ from: [t, 60], to: [t, 100 * Math.pow(1.02, t)], dashed: true, tone: 'muted', show: meet }]}
      points={[{ at: [t, 100 * Math.pow(1.02, t)], tone: 'good', label: 't ≈ 7.7', place: 'nw', show: meet }]}
    />
  );
}

/** 500 · e^(−0.2t), with its half-life when asked. */
function Decay({ half }: { half: boolean }) {
  const T = Math.log(2) / 0.2;
  return (
    <Plot
      x={[0, 12.5]}
      y={[0, 560]}
      ticks={{ x: [0, 4, 8, 12], y: [250, 500] }}
      ariaLabel="500 כפול e בחזקת מינוס 0.2t"
      curves={[{ f: (t) => 500 * Math.exp(-0.2 * t), tone: 'accent' }]}
      segments={[
        { from: [0, 250], to: [12.5, 250], dashed: true, tone: 'muted', show: half },
        { from: [T, 0], to: [T, 250], dashed: true, tone: 'muted', show: half },
      ]}
      points={[
        { at: [0, 500], tone: 'accent', label: '500', place: 'ne' },
        { at: [T, 250], tone: 'good', label: 'T ≈ 3.47', place: 'ne', show: half },
      ]}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'נכון, וזה גם נושא שחזר',
      title: 'חזר לבחינה',
      steps: ['במיקוד של 2027', 'גם כשאין שאלה נפרדת'],
      render: ({ step }) => (
        <div className="vz-center">
          <Chips items={['חיידקים', 'ריבית', 'חומר רדיואקטיבי']} tone="key" />
          <Reveal show={step >= 1}>
            <div className="vz-center">
              <Tag>מיקוד 2027: שוב בחומר של שאלון 572</Tag>
              <p className="vz-note">לעיתים רחוקות: במקום שאלה 4 או 5 בפרק ב׳</p>
            </div>
          </Reveal>
          <Tag show={step >= 2} tone="good">
            וגם בתוך שאלות חדו״א על פונקציות מעריכיות
          </Tag>
        </div>
      ),
    },
    {
      at: 'נוסחה אחת. כל השאר',
      title: 'נוסחה אחת',
      steps: ['גודל שמשתנה באותו אחוז', 'M0 היא הכמות ההתחלתית', 'q הוא מקדם הגדילה'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Plot
              x={[0, 10.5]}
              y={[0, 280]}
              ticks={{ x: [0, 2, 4, 6, 8, 10] }}
              axisNames={{ x: 't', y: 'M' }}
              ariaLabel="גרף של M0 כפול q בחזקת t"
              curves={[{ f: exp(100, 1.1), progress: step < 1 ? 0 : step === 1 ? run(stepTime, 3, reduced, 1, 0.5) : 1 }]}
              points={[{ at: [0, 100], label: 'M₀', place: 'ne', tone: step === 2 ? 'good' : 'primary', show: step >= 1 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>כל השאר: אלגברה, ובעיקר לוגריתמים</span> },
              { step: 1, tex: 'M(t) = M_0 \\cdot q^{\\,t}', tone: 'key' },
              {
                step: 2,
                node: (
                  <span>
                    <Tex>M_0</Tex>: הכמות בזמן 0
                  </span>
                ),
              },
              {
                step: 3,
                node: (
                  <span>
                    <Tex>q</Tex>: המקדם ליחידת זמן · <Tex>t</Tex>: הזמן, באותן יחידות
                  </span>
                ),
              },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואיך מוצאים את q מהאחוז?',
      title: 'q מתוך האחוז',
      steps: ['גדילה של p אחוז נותנת', 'דעיכה של p אחוז נותנת', 'גדילה של 8 אחוז בשנה', 'ירידה של 20 אחוז בשעה', 'q גדול מ-1 זה גדילה'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              x={[0, 10.5]}
              y={[0, 2.5]}
              ticks={{ x: [0, 5, 10], y: [1, 2] }}
              axisNames={{ x: 't' }}
              ariaLabel="q גדול מ-1 עולה, q קטן מ-1 יורד"
              curves={[
                { f: exp(1, 1.08), tone: 'primary', show: step >= 3, label: { text: '1.08', at: 9.6, dy: -14 } },
                { f: exp(1, 0.8), tone: 'accent', show: step >= 4, label: { text: '0.8', at: 3.2, dx: 14, dy: 10 } },
              ]}
              segments={[{ from: [0, 1], to: [10.5, 1], dashed: true, tone: 'muted' }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>גדילה של p%:</span> },
              { step: 1, tex: 'q = 1 + \\dfrac{p}{100}', tone: 'key' },
              { step: 2, tex: 'q = 1 - \\dfrac{p}{100}', tone: 'key' },
              {
                step: 3,
                node: (
                  <span>
                    8% בשנה: <Tex>q = 1.08</Tex>
                  </span>
                ),
              },
              {
                step: 4,
                node: (
                  <span>
                    ירידה של 20% בשעה: <Tex>q = 0.8</Tex>
                  </span>
                ),
              },
              {
                step: 5,
                node: (
                  <span>
                    <Tex>{'q > 1'}</Tex> גדילה · <Tex>{'0 < q < 1'}</Tex> דעיכה
                  </span>
                ),
                tone: 'good',
              },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'דוגמה: 10,000 שקל בפיקדון',
      title: 'פיקדון: 8% בשנה',
      steps: ['אחרי שנתיים: 10,000', 'רגע, למה לא 11,600?', 'כי בשנה השנייה', 'בכל שנה כופלים, לא מחברים'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <FactorBars
              values={[10000, 10800, 11664]}
              labels={['10,000', '10,800', '11,664']}
              names={['היום', 'שנה', 'שנתיים']}
              arcs={['×1.08', '×1.08']}
              tones={[undefined, undefined, 'good']}
              shown={step < 1 ? 1 : step === 1 ? 1 + run(stepTime, 3, reduced, 2, 0.5) : 3}
              reference={{ value: 11600, label: '11,600', show: step === 2 || step === 3 }}
              scaleMax={11664}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: '10000 \\cdot 1.08^2 = 10000 \\cdot 1.1664', tone: 'key' },
              { step: 1, tex: '= 11664', tone: 'good' },
              {
                step: 2,
                node: (
                  <span>
                    „8% פעמיים = 16%” ← <span className="vz-wrong">11,600</span>
                  </span>
                ),
                tone: 'bad',
              },
              {
                step: 3,
                node: (
                  <span>
                    בשנה השנייה: 8% מ-10,800 הם 864
                  </span>
                ),
                tone: 'key',
              },
            ]}
          />
          <Tag show={step >= 4}>בכל שנה כופלים, לא מחברים</Tag>
        </Split>
      ),
    },
    {
      at: 'ודעיכה אותו דבר: 800 גרם',
      title: 'דעיכה: 25% בשעה',
      steps: ['אחרי שעתיים: 800'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <FactorBars
              values={[800, 600, 450]}
              names={['התחלה', 'שעה', 'שעתיים']}
              arcs={['×0.75', '×0.75']}
              arcTones={['accent', 'accent']}
              tones={[undefined, 'accent', 'accent']}
              shown={step < 1 ? 1 : 1 + run(stepTime, 3, reduced, 2, 0.5)}
              scaleMax={800}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              {
                step: 0,
                node: (
                  <span>
                    800 גרם, מתפרק ב-25% בשעה: <Tex>q = 0.75</Tex>
                  </span>
                ),
              },
              { step: 1, tex: '800 \\cdot 0.75^2 = 800 \\cdot 0.5625', tone: 'key' },
              { step: 1, tex: '= 450', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואם לא נותנים את האחוז',
      title: 'מוצאים את q',
      steps: ['מציבים במודל', 'אוכלוסייה של 2,000', 'אז 2,000 כפול q בריבוע', 'q בריבוע שווה 1.21', 'כלומר גדילה של 10'],
      render: ({ step }) => (
        <Split
          visual={
            <FactorBars
              values={[2000, 2200, 2420]}
              labels={['2,000', step >= 4 ? '2,200' : '?', '2,420']}
              names={['היום', 'שנה', 'שנתיים']}
              arcs={step >= 4 ? ['×1.1', '×1.1'] : ['×q', '×q']}
              tones={[undefined, step >= 4 ? 'good' : 'muted', undefined]}
              shown={step < 2 ? 0 : 3}
              scaleMax={2420}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>מציבים במודל ומוצאים את החסר</span>, tone: 'key' },
              { step: 2, node: <span>2,000 פרטים; אחרי שנתיים 2,420</span> },
              { step: 3, tex: '2000\\,q^2 = 2420', tone: 'key' },
              {
                step: 4,
                node: (
                  <span>
                    <Tex>{'q^2 = 1.21 \\;\\Rightarrow\\; q = 1.1'}</Tex> (q חיובי)
                  </span>
                ),
              },
              { step: 5, node: <span>גדילה של 10% בשנה</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואם חסרה הכמות ההתחלתית?',
      title: 'מוצאים את M0',
      steps: ['אותו רעיון. אם q שווה 1.1', '1.1 בחזקת 3 הוא 1.331'],
      render: ({ step }) => (
        <Split
          visual={
            <FactorBars
              values={[1000, 1100, 1210, 1331]}
              labels={[step >= 2 ? '1,000' : 'M₀', step >= 2 ? '1,100' : '', step >= 2 ? '1,210' : '', '1,331']}
              arcs={['×1.1', '×1.1', '×1.1']}
              tones={[step >= 2 ? 'good' : 'muted', 'muted', 'muted', 'primary']}
              shown={step < 1 ? 0 : 4}
              scaleMax={1331}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: 'M_0 \\cdot 1.1^3 = 1331', tone: 'key' },
              { step: 2, tex: '1.1^3 = 1.331 \\;\\Rightarrow\\; M_0 = 1000', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'וכשהנעלם הוא t?',
      title: 'הנעלם במעריך',
      steps: ['בשביל זה יש לוגריתם', 'אם q בחזקת t שווה c'],
      render: ({ step }) => (
        <div className="vz-center">
          <Question>
            <Tex>t</Tex> במעריך: איך מבודדים אותו?
          </Question>
          <Reveal show={step >= 1}>
            <Rule>לוגריתם</Rule>
          </Reveal>
          <Reveal show={step >= 2}>
            <div className="vz-big">
              <Tex>{'q^{\\,t} = c \\;\\Rightarrow\\; t = \\dfrac{\\ln c}{\\ln q}'}</Tex>
            </div>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'חוזרים לפיקדון',
      title: 'מתי הסכום יוכפל?',
      steps: ['אחרי כמה שנים הסכום יוכפל?', '10,000 כפול 1.08 בחזקת t', 'מחלקים: 1.08 בחזקת t', 'ו-t שווה ln 2', 'זה זמן ההכפלה'],
      render: ({ step, stepTime, reduced }) => {
        const t2 = Math.log(2) / Math.log(1.08);
        return (
          <Split
            visual={
              <Plot
                x={[0, 12.5]}
                y={[0, 27]}
                ticks={{ x: [0, 3, 6, 9, 12], y: [10, 20] }}
                axisNames={{ x: 'שנים', y: 'אלפי ₪' }}
                ariaLabel="10 אלף שקל ב-8 אחוז לשנה, ומתי מגיעים ל-20 אלף"
                curves={[{ f: exp(10, 1.08), progress: step < 1 ? 0.05 : step === 1 ? run(stepTime, 2.5, reduced, 1, 0.3) : 1 }]}
                segments={[
                  { from: [0, 20], to: [12.5, 20], dashed: true, tone: 'muted', show: step >= 2 },
                  { from: [t2, 0], to: [t2, 20], dashed: true, tone: 'good', show: step >= 4 },
                ]}
                points={[
                  { at: [0, 10], label: '10', place: 'ne' },
                  { at: [t2, 20], tone: 'good', label: 't ≈ 9', place: 'nw', show: step >= 4 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>10,000 ₪ ב-8% לשנה: מתי פי 2?</span> },
                { step: 2, tex: '10000 \\cdot 1.08^{\\,t} = 20000', tone: 'key' },
                { step: 3, tex: '1.08^{\\,t} = 2' },
                { step: 4, tex: 't = \\dfrac{\\ln 2}{\\ln 1.08} \\approx \\dfrac{0.693}{0.077} \\approx 9', tone: 'good' },
              ]}
            />
            <Tag show={step >= 5}>
              זמן ההכפלה לא תלוי ב-<Tex>M_0</Tex>: הוא התקצר מיד
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'ובדעיכה: החומר של 800',
      title: 'מתי יישארו 10%?',
      steps: ['אחרי כמה זמן יישארו 10', '0.75 בחזקת t שווה 0.1', 't שווה ln 0.1', 'שני המספרים שליליים'],
      render: ({ step }) => {
        const t = Math.log(0.1) / Math.log(0.75);
        return (
          <Split
            visual={
              <Plot
                x={[0, 10.5]}
                y={[0, 880]}
                ticks={{ x: [0, 2, 4, 6, 8, 10], y: [80, 400, 800] }}
                axisNames={{ x: 'שעות', y: 'גרם' }}
                ariaLabel="800 גרם שמתפרקים ב-25 אחוז בשעה, ומתי נשארים 80 גרם"
                curves={[{ f: exp(800, 0.75), tone: 'accent' }]}
                segments={[
                  { from: [0, 80], to: [10.5, 80], dashed: true, tone: 'muted', show: step >= 1 },
                  { from: [t, 0], to: [t, 80], dashed: true, tone: 'good', show: step >= 3 },
                ]}
                points={[{ at: [t, 80], tone: 'good', label: 't ≈ 8', place: 'ne', show: step >= 3 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>800 גרם, 25% בשעה</span> },
                { step: 1, node: <span>מתי יישארו 10% מהכמות?</span> },
                { step: 2, tex: '0.75^{\\,t} = 0.1', tone: 'key' },
                { step: 3, tex: 't = \\dfrac{\\ln 0.1}{\\ln 0.75} \\approx \\dfrac{-2.303}{-0.288} \\approx 8', tone: 'good' },
                { step: 4, node: <span>שלילי חלקי שלילי: זמן חיובי, כמו שצריך</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'וזמן מחצית חיים זה אותו רעיון?',
      title: 'זמן מחצית חיים',
      steps: ['זמן מחצית החיים T הוא', 'וגם הוא לא תלוי', 'ויש דרך נוחה לכתוב'],
      render: ({ step, stepTime, reduced }) => {
        const halves = step < 3 ? 0 : run(stepTime, 3, reduced, 3, 3);
        return (
          <Split
            visual={
              <Plot
                x={[0, 4.3]}
                y={[-0.16, 1.12]}
                ticks={{ y: [0.5, 1] }}
                ariaLabel="כל מחצית חיים הכמות קטנה פי 2"
                curves={[{ f: exp(1, 0.5), tone: 'accent' }]}
                segments={[1, 2, 3].map((k) => ({ from: [k, 0] as [number, number], to: [k, Math.pow(0.5, k)] as [number, number], dashed: true, tone: 'muted' as const, show: halves >= k - 0.5 }))}
                points={[
                  { at: [1, 0.5], tone: 'good', label: '½', place: 'ne', show: halves >= 0.5 },
                  { at: [2, 0.25], tone: 'good', label: '¼', place: 'ne', show: halves >= 1.5 },
                  { at: [3, 0.125], tone: 'good', label: '⅛', place: 'ne', show: halves >= 2.5 },
                ]}
                labels={[
                  { at: [1, -0.1], text: 'T', anchor: 'middle', tone: 'muted' },
                  { at: [2, -0.1], text: '2T', anchor: 'middle', tone: 'muted' },
                  { at: [3, -0.1], text: '3T', anchor: 'middle', tone: 'muted' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>אותו רעיון, עם c = ½</span> },
                { step: 1, tex: 'q^{T} = \\tfrac12 \\;\\Rightarrow\\; T = \\dfrac{\\ln \\frac12}{\\ln q}', tone: 'key' },
                {
                  step: 2,
                  node: (
                    <span>
                      גם T לא תלוי ב-<Tex>M_0</Tex>
                    </span>
                  ),
                },
                { step: 3, tex: 'M(t) = M_0 \\cdot \\left(\\tfrac12\\right)^{t/T}', tone: 'key' },
                { step: 3, node: <span>כל מחצית חיים: כפול ½</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אם זמן מחצית החיים הוא 10 ימים',
      title: 'T = 10 ימים',
      steps: ['ואם רוצים את q היומי'],
      render: ({ step, stepTime, reduced }) => {
        const shown = step >= 1 ? 3 : run(stepTime, 4, reduced, 3, 1);
        return (
          <Split
            visual={
              <Plot
                x={[0, 32]}
                y={[-0.16, 1.12]}
                ticks={{ x: [0, 10, 20, 30], y: [0.5, 1] }}
                axisNames={{ x: 'ימים' }}
                ariaLabel="זמן מחצית חיים 10 ימים: אחרי 30 ימים נשארת שמינית"
                curves={[{ f: (t) => Math.pow(0.5, t / 10), tone: 'accent', progress: Math.min(1, (shown * 10 + 2) / 32) }]}
                points={[
                  { at: [10, 0.5], tone: 'good', label: '½', place: 'ne', show: shown >= 1 },
                  { at: [20, 0.25], tone: 'good', label: '¼', place: 'ne', show: shown >= 2 },
                  { at: [30, 0.125], tone: 'good', label: '⅛', place: 'n', show: shown >= 3 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: '30 = 3T \\;\\Rightarrow\\; \\left(\\tfrac12\\right)^3 = \\tfrac18', tone: 'key' },
                { step: 1, tex: 'q = \\left(\\tfrac12\\right)^{1/10} \\approx 0.933' },
                { step: 1, node: <span>ירידה של כ-6.7% ביום</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ולמה בחלק מהשאלות כותבים',
      title: 'הצורה עם e',
      steps: ['e הוא הבסיס הטבעי', 'שתי הצורות שקולות', 'גדילה של 8 אחוז בשנה: k'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            size="lg"
            lines={[
              { step: 1, tex: "\\left(M_0\\, e^{kt}\\right)' = k \\cdot M" },
              { step: 2, tex: 'q^{\\,t} = e^{kt} \\;\\Rightarrow\\; q = e^{k},\\ \\ k = \\ln q', tone: 'key' },
              { step: 3, tex: 'k = \\ln 1.08 \\approx 0.077', tone: 'good' },
            ]}
          />
          <Tag show={step >= 1}>קצב השינוי פרופורציוני לכמות</Tag>
        </div>
      ),
    },
    {
      at: 'ולהפך: אם נתון',
      title: 'מ-e חזרה ל-q',
      steps: ['כלומר ירידה של כ-18.1', 'k שלילי זה דעיכה'],
      render: ({ step }) => (
        <Split visual={<Decay half={false} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: 'M(t) = 500\\, e^{-0.2t}', tone: 'key' },
              { step: 0, tex: 'q = e^{-0.2} \\approx 0.819' },
              { step: 1, node: <span>ירידה של כ-18.1% ליחידת זמן</span>, tone: 'good' },
            ]}
          />
          <Tag show={step >= 2}>
            <Tex>{'k < 0'}</Tex> דעיכה · <Tex>{'k > 0'}</Tex> גדילה
          </Tag>
        </Split>
      ),
    },
    {
      at: 'וזמן מחצית חיים מהצורה הזאת?',
      title: 'מחצית חיים עם e',
      steps: ['e בחזקת מינוס 0.2T', 'מפעילים ln', 'אז T שווה 0.693'],
      render: ({ step }) => (
        <Split visual={<Decay half={step >= 3} />}>
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: 'e^{-0.2T} = \\tfrac12', tone: 'key' },
              { step: 2, tex: '-0.2T = \\ln \\tfrac12 \\approx -0.693' },
              { step: 3, tex: 'T = \\dfrac{0.693}{0.2} \\approx 3.47', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'יש שאלות שבהן שני דברים גדלים',
      title: 'שתי ערים: מתי ישתוו?',
      steps: ['מונה 100,000', 'מונה 80,000', 'מתי יהיו שוות?', '100,000 כפול 1.02'],
      render: ({ step, stepTime, reduced }) => (
        <Split visual={<Towns progress={step < 3 ? 0.02 : step === 3 ? run(stepTime, 1.4, reduced, 1, 0.2) : 1} meet={false} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>עיר א׳: 100,000, גדלה ב-2% בשנה</span> },
              { step: 2, node: <span>עיר ב׳: 80,000, גדלה ב-5% בשנה</span> },
              { step: 4, tex: '100000 \\cdot 1.02^{\\,t} = 80000 \\cdot 1.05^{\\,t}', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'מחלקים ב-80,000',
      title: 'מאחדים לחזקה אחת',
      steps: ['אז t שווה ln 1.25', 'הטריק: מאחדים'],
      render: ({ step }) => (
        <Split visual={<Towns progress={1} meet={step >= 1} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: '\\left(\\dfrac{1.05}{1.02}\\right)^{t} = \\dfrac{100000}{80000} = 1.25', tone: 'key' },
              { step: 1, tex: 't = \\dfrac{\\ln 1.25}{\\ln \\frac{1.05}{1.02}} \\approx \\dfrac{0.223}{0.029} \\approx 7.7', tone: 'good' },
            ]}
          />
          <Tag show={step >= 2}>הטריק: שתי חזקות ← חזקה אחת, שהבסיס שלה מנה</Tag>
        </Split>
      ),
    },
    {
      at: 'עוד שתי תבניות',
      title: 'תהליך בשני שלבים',
      steps: ['ראשונה, תהליך בשני שלבים', 'הכמות בסוף השלב הראשון', 'אחרי 3 שנים: 1,000', 'ואז כפול 0.8 בריבוע'],
      render: ({ step, stepTime, reduced }) => {
        const first = step < 3 ? (step >= 1 ? 1 : 0) : step === 3 ? 1 : 1;
        const second = step < 4 ? (step >= 1 ? 1 : 0) : run(stepTime, 2, reduced, 1, 0.3);
        return (
          <Split
            visual={
              <Plot
                x={[0, 5.5]}
                y={[0, 1500]}
                ticks={{ x: [0, 1, 2, 3, 4, 5], y: [500, 1000] }}
                axisNames={{ x: 'שנים' }}
                ariaLabel="שלוש שנים של גדילה ב-10 אחוז, ואז שנתיים של ירידה ב-20 אחוז"
                curves={[
                  { f: exp(1000, 1.1), domain: [0, 3], progress: first, tone: 'primary' },
                  { f: exp(1331, 0.8, 3), domain: [3, 5], progress: second, tone: 'accent' },
                ]}
                segments={[{ from: [3, 0], to: [3, 1331], dashed: true, tone: 'muted', show: step >= 2 }]}
                points={[
                  { at: [0, 1000], label: '1000', place: 'ne' },
                  { at: [3, 1331], tone: 'good', label: '1331', place: 'n', show: step >= 3 },
                  { at: [5, 851.84], tone: 'good', label: '≈ 852', place: 'n', show: step >= 4 && second >= 1 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>3 שנים +10%, ואז שנתיים −20%</span> },
                { step: 2, node: <span>סוף שלב 1 = הכמות ההתחלתית של שלב 2</span>, tone: 'key' },
                { step: 3, tex: '1000 \\cdot 1.1^3 = 1331' },
                { step: 4, tex: '1331 \\cdot 0.8^2 = 1331 \\cdot 0.64 \\approx 852', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ושינוי יחידות זמן?',
      title: 'משנה לחצי שנה',
      steps: ['כאן הטעות הכי נפוצה', 'אם q לשנה הוא 1.44', 'זה לא 1.22', 'כלומר 20 אחוז בחצי שנה'],
      render: ({ step }) => (
        <Split
          visual={
            <FactorBars
              values={[1, 1.2, 1.44]}
              labels={['1', step >= 3 ? '1.2' : '?', '1.44']}
              names={['0', 'חצי שנה', 'שנה']}
              arcs={step >= 3 ? ['×1.2', '×1.2'] : ['×?', '×?']}
              tones={[undefined, step >= 3 ? 'good' : 'muted', undefined]}
              shown={step < 2 ? 0 : 3}
              scaleMax={1.44}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>כאן הטעות הכי נפוצה</span>, tone: 'bad' },
              {
                step: 2,
                node: (
                  <span>
                    <Tex>q</Tex> לשנה: <Tex>1.44</Tex>. ולחצי שנה?
                  </span>
                ),
              },
              {
                step: 3,
                node: (
                  <span>
                    לא <span className="vz-wrong">1.22</span>: <Tex>{'q^2 = 1.44 \\Rightarrow q = 1.2'}</Tex>
                  </span>
                ),
                tone: 'key',
              },
              { step: 4, node: <span>20% בחצי שנה, לא 22%</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ובכיוון השני: 5 אחוז בחודש',
      title: 'מחודש לשנה',
      steps: ['כדי לעבור יחידת זמן'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Plot
              x={[0, 12.8]}
              y={[0.9, 1.95]}
              ticks={{ x: [0, 4, 8, 12], y: [1, 1.5] }}
              axisNames={{ x: 'חודשים' }}
              ariaLabel="5 אחוז בחודש: כפל 12 פעמים נותן 1.796, לא 1.6"
              curves={[
                { f: (t) => 1 + 0.05 * t, tone: 'bad', dashed: true, progress: step >= 1 ? 1 : run(stepTime, 3, reduced, 1, 1) },
                { f: exp(1, 1.05), tone: 'good', progress: step >= 1 ? 1 : run(stepTime, 3, reduced, 1, 1) },
              ]}
              points={[
                { at: [12, Math.pow(1.05, 12)], tone: 'good', label: '1.796', place: 'nw' },
                { at: [12, 1.6], tone: 'bad', label: '1.6', place: 'se' },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: '1.05^{12} \\approx 1.796', tone: 'good' },
              {
                step: 0,
                node: (
                  <span>
                    כמעט 80% בשנה, לא <span className="vz-wrong">60%</span>
                  </span>
                ),
              },
            ]}
          />
          <Tag show={step >= 1}>מעבר יחידת זמן: מעלים את q בחזקה, לא כופלים</Tag>
        </Split>
      ),
    },
    {
      at: 'שאלת סיפור מלאה',
      title: 'תרופה בדם: סעיף א',
      steps: ['חולה מקבל 200', 'כמות התרופה בדם קטנה', 'סעיף א: כתבו את הפונקציה', 'q שווה 0.8', 'אחרי 3 שעות: 200 כפול 0.512'],
      render: ({ step, stepTime, reduced }) => (
        <Split visual={<Medicine progress={step < 4 ? (step >= 2 ? 0.02 : 0) : step === 4 ? run(stepTime, 2.5, reduced, 1, 0.4) : 1} at3={step >= 5} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>200 מ״ג תרופה</span> },
              { step: 2, node: <span>יורדת ב-20% בכל שעה</span> },
              { step: 3, node: <span>סעיף א: M(t), וכמה אחרי 3 שעות?</span> },
              { step: 4, tex: 'M(t) = 200 \\cdot 0.8^{\\,t}', tone: 'key' },
              { step: 5, tex: 'M(3) = 200 \\cdot 0.512 = 102.4', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ב: מהו זמן מחצית החיים',
      title: 'סעיף ב: מחצית חיים',
      steps: ['0.8 בחזקת T שווה חצי'],
      render: ({ step }) => (
        <Split visual={<Medicine half={step >= 1} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, node: <span>מתי נשארת חצי מהכמות?</span> },
              { step: 1, tex: '0.8^{T} = \\tfrac12', tone: 'key' },
              { step: 1, tex: 'T = \\dfrac{\\ln \\frac12}{\\ln 0.8} \\approx \\dfrac{-0.693}{-0.223} \\approx 3.1', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ג: התרופה יעילה',
      title: 'סעיף ג: עד 50 מ״ג',
      steps: ['כעבור כמה זמן תפסיק', '200 כפול 0.8 בחזקת t שווה 50', '0.8 בחזקת t שווה רבע', 't שווה ln רבע', 'רגע, רבע זה חצי בריבוע', 'בדיקה מצוינת'],
      render: ({ step }) => (
        <Split visual={<Medicine quarter={step >= 1} marks={step >= 5} half={step >= 5} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>יעילה כל עוד יש לפחות 50 מ״ג</span> },
              { step: 2, tex: '200 \\cdot 0.8^{\\,t} = 50', tone: 'key' },
              { step: 3, tex: '0.8^{\\,t} = \\tfrac14' },
              { step: 4, tex: 't = \\dfrac{\\ln \\frac14}{\\ln 0.8} \\approx 6.2', tone: 'good' },
              { step: 5, tex: '\\tfrac14 = \\left(\\tfrac12\\right)^2 \\;\\Rightarrow\\; 2T \\approx 2 \\cdot 3.1 \\;\\checkmark', tone: 'good' },
            ]}
          />
          <Tag show={step >= 6}>את הבדיקה הזאת כדאי לכתוב בבגרות</Tag>
        </Split>
      ),
    },
    {
      at: 'סעיף ד: אחרי 6 שעות',
      title: 'סעיף ד: מנה שנייה',
      steps: ['כמה תרופה יש בדם מיד', 'מה שנשאר מהראשונה', 'ועוד 200 מהמנה החדשה', 'ומכאן והלאה זה תהליך'],
      render: ({ step, stepTime, reduced }) => {
        const second = step < 2 ? 0 : step === 2 ? 0.01 : step === 3 ? run(stepTime, 1.2, reduced, 1, 0.3) : 1 + run(stepTime, 2.5, reduced, 1, 0.3);
        return (
          <Split visual={<Medicine second={second} />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>אחרי 6 שעות: עוד 200 מ״ג</span> },
                { step: 2, tex: '200 \\cdot 0.8^6 \\approx 200 \\cdot 0.262 \\approx 52.4' },
                { step: 3, tex: '52.4 + 200 = 252.4', tone: 'good' },
                { step: 4, node: <span>מכאן: תהליך חדש, שמתחיל מ-252.4</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אחת: לתרגם ירידה של 20',
      title: 'טעויות נפוצות',
      steps: ['שתיים: לא להתאים יחידות', 'שלוש: להפעיל ln לפני', 'ארבע: להגיש זמן שלילי'],
      render: ({ step }) => (
        <div className="wd-pitfalls">
          <Pitfall show current={step === 0} wrong="פחות 40 מ״ג בכל שעה" right={<span>כפול <Tex>0.8</Tex> בכל שעה</span>} />
          <Pitfall
            show={step >= 1}
            current={step === 1}
            wrong="q לשנה, t בחודשים"
            right={
              <span>
                לחודש: <Tex>{'q^{1/12}'}</Tex>
              </span>
            }
          />
          <Pitfall show={step >= 2} current={step === 2} wrong="ln לפני שמחלקים ב-M₀" right="קודם מבודדים את החזקה, אחר כך ln" />
          <Pitfall
            show={step >= 3}
            current={step === 3}
            wrong="זמן שלילי"
            right={
              <span>
                <Tex>{'\\tfrac{\\ln 0.5}{\\ln 0.8} > 0'}</Tex>: יצא שלילי? חוזרים אחורה
              </span>
            }
          />
        </div>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['נוסחה אחת: M של t', 'את M0 ו-q מוצאים', 'זמן מחצית חיים: q בחזקת T', 'הצורה עם e', 'ולעבור יחידות זמן', 'ובזה סיימנו את פרק 10'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard show={step >= 1} title="נוסחה אחת" current={step === 1}>
              <Tex>{'M(t) = M_0 \\cdot q^{\\,t}'}</Tex>
              <Tex>{'q = 1 \\pm \\tfrac{p}{100}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="מוצאים" current={step === 2}>
              <span className="vz-small">
                <Tex>M_0</Tex>, <Tex>q</Tex>: מציבים · <Tex>t</Tex>: לוגריתם
              </span>
            </InfoCard>
            <InfoCard show={step >= 3} title="מחצית חיים" current={step === 3}>
              <Tex>{'q^{T} = \\tfrac12'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 4} title="הצורה עם e" current={step === 4}>
              <Tex>{'q = e^{k}'}</Tex>
            </InfoCard>
          </Cards>
          <Tag show={step >= 5} tone="good">
            מעבר יחידות זמן: מעלים את q בחזקה
          </Tag>
          <Tag show={step >= 6}>סוף פרק 10 · חזקות, לוגריתמים, גדילה ודעיכה</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
