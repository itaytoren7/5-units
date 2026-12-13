import { Cards, InfoCard, Ledger, Question, Reveal, Split, Tag, Tex } from '../kit';
import type { EpisodeVisuals } from '../types';
import { Beaker, Chips, FactorBars, Pitfall, Rule, SvgText, WorkBar, run } from '../widgets/word';

/* 7ב · שאלות אחוזים. Each scene starts on the caption sentence in `at`. */

/** Revenue = price × quantity as an area: the old 1 × 1 square against the new 1.21 × 0.8 rectangle. */
function RevenueBox({ grow }: { grow: number }) {
  const u = 150;
  const x0 = 180;
  const y0 = 220;
  const w = u * (1 + 0.21 * grow);
  const h = u * (1 - 0.2 * grow);
  return (
    <svg className="vz-svg" viewBox="0 0 520 262" role="img" aria-label="הכנסה כשטח: מחיר כפול 1.21 וכמות כפול 0.8 נותנים 0.968 מהשטח" direction="ltr" style={{ maxWidth: 420, marginInline: 'auto' }}>
      <rect x={x0} y={y0 - h} width={w} height={h} style={{ fill: 'var(--primary)', fillOpacity: 0.25, stroke: 'var(--primary)', strokeWidth: 3 }} />
      <rect x={x0} y={y0 - u} width={u} height={u} style={{ fill: 'none', stroke: 'var(--muted)', strokeWidth: 2.5, strokeDasharray: '8 6' }} />
      <SvgText x={x0 + w / 2} y={y0 + 34} className="vz-label-strong" textAnchor="middle" style={{ fontSize: 24 }}>
        {grow > 0 ? `מחיר ×${(1 + 0.21 * grow).toFixed(2)}` : 'מחיר'}
      </SvgText>
      <SvgText x={x0 - 12} y={y0 - h / 2 + 8} className="vz-label-strong" textAnchor="end" style={{ fontSize: 24 }}>
        {grow > 0 ? `כמות ×${(1 - 0.2 * grow).toFixed(2)}` : 'כמות'}
      </SvgText>
      <text x={x0 + w / 2} y={y0 - h / 2 + 10} className="vz-num" textAnchor="middle" style={{ fontSize: 30, fill: 'var(--primary)' }}>
        {grow >= 1 ? '0.968' : (1 + 0.21 * grow) * (1 - 0.2 * grow) === 1 ? '1' : ((1 + 0.21 * grow) * (1 - 0.2 * grow)).toFixed(3)}
      </text>
    </svg>
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'הרעיון כן, אבל בשאלון 571',
      title: 'אחוזים בכל שאלה',
      steps: ['ורוב השגיאות שם', 'בתת-פרק הזה נבנה כלי אחד'],
      render: ({ step }) => (
        <div className="vz-center">
          <Chips items={['שאלה 1', 'סדרות', 'הסתברות', 'הספק']} tone={step === 0 ? 'key' : 'plain'} />
          <Reveal show={step >= 1}>
            <Question>„אחוז ממה?”</Question>
          </Reveal>
          <Reveal show={step >= 2}>
            <Rule>כלי אחד: גורם הכפל</Rule>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'p אחוז מכמות A',
      title: 'אחוז מכמות',
      steps: ['15 אחוז מ-80'],
      render: ({ step, stepTime, reduced }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            size="lg"
            lines={[
              {
                step: 0,
                node: (
                  <span>
                    <Tex>{'p\\%'}</Tex> מ-<Tex>A</Tex> הם <Tex>{'\\dfrac{p}{100} \\cdot A'}</Tex>
                  </span>
                ),
                tone: 'key',
              },
              { step: 1, tex: '0.15 \\cdot 80 = 12', tone: 'good' },
            ]}
          />
          {step >= 1 && (
            <div className="wd-wide" style={{ maxWidth: 520 }}>
              <WorkBar
                title="80"
                ticks={20}
                parts={[{ value: 0.15 * run(stepTime, 1.5, reduced, 1, 0.4), tone: 'accent', label: '12' }]}
                marks={[
                  { at: 0.15, label: '15%' },
                  { at: 1, label: '100%' },
                ]}
              />
            </div>
          )}
        </div>
      ),
    },
    {
      at: 'הכלי החשוב הוא זה',
      title: 'גורם הכפל',
      steps: ['למה לא לחשב', 'אפשר, אבל זה שני צעדים', '250 שקל שעלו ב-12', 'וכשהאחוז הוא x'],
      render: ({ step, stepTime, stepLength, reduced }) => {
        const down = step === 0 && !reduced && stepTime > stepLength / 2;
        const example = step >= 3;
        return (
          <Split
            visual={
              example ? (
                <FactorBars values={[250, 280]} arcs={['×1.12']} labels={['250 ₪', '280 ₪']} shown={1 + run(stepTime, 1.4, reduced || step > 3, 1, 0.5)} scaleMax={280} />
              ) : (
                <FactorBars values={[100, down ? 80 : 120]} arcs={[down ? '×0.8' : '×1.2']} names={['לפני', down ? '−20%' : '+20%']} tones={[undefined, down ? 'accent' : 'primary']} scaleMax={120} />
              )
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                {
                  step: 0,
                  node: (
                    <span>
                      עלייה ב-20% = כפל ב-<Tex>1.2</Tex>, ירידה ב-20% = כפל ב-<Tex>0.8</Tex>
                    </span>
                  ),
                  tone: 'key',
                },
                { step: 2, node: <span>לחשב 20% ולהוסיף: שני צעדים במקום אחד</span> },
                { step: 3, tex: '250 \\cdot 1.12 = 280', tone: 'good' },
                {
                  step: 4,
                  node: (
                    <span>
                      עלייה ב-<Tex>{'x\\%'}</Tex>: כפל ב-<Tex>{'1 + \\dfrac{x}{100}'}</Tex>
                    </span>
                  ),
                  tone: 'key',
                },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'עכשיו שאלת בדיקה',
      title: 'שאלת בדיקה: 80 ← 100 ← 80',
      steps: ['מחיר עלה מ-80 ל-100', 'העלייה 20 מתוך 80', 'ועכשיו המחיר יורד', '20 מתוך 100'],
      render: ({ step, stepTime, reduced }) => {
        const shown = step < 1 ? 0 : step === 1 ? 1 + run(stepTime, 1.2, reduced, 1, 0.3) : step === 2 ? 2 : step === 3 ? 2 + run(stepTime, 1.2, reduced, 1, 0.3) : 3;
        return (
          <Split
            visual={
              <FactorBars
                values={[80, 100, 80]}
                shown={Math.max(1, shown)}
                arcs={[step >= 2 ? '+25%' : '?', step >= 4 ? '−20%' : '?']}
                arcTones={['good', 'accent']}
                tones={[undefined, undefined, 'accent']}
                scaleMax={100}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>עלה מ-80 ל-100: בכמה אחוזים?</span> },
                { step: 2, tex: '\\dfrac{20}{80} = 25\\%', tone: 'good' },
                { step: 3, node: <span>יורד מ-100 בחזרה ל-80</span> },
                { step: 4, tex: '\\dfrac{20}{100} = 20\\%', tone: 'good' },
              ]}
            />
            <Tag show={step >= 4} tone="warn">
              אותו שינוי של 20, אחוזים שונים
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'וזו הנקודה הכי חשובה',
      title: 'אחוז ממה?',
      steps: ['אחוז שינוי הוא תמיד', 'עלייה של 25 אחוז וירידה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Question>אחוז ממה?</Question>
          <Reveal show={step >= 1}>
            <Rule>אחוז שינוי = השינוי ÷ הערך ההתחלתי של אותו שלב</Rule>
          </Reveal>
          <Reveal show={step >= 2}>
            <div className="vz-big">
              <Tex>1.25 \cdot 0.8 = 1</Tex>
            </div>
          </Reveal>
          <Tag show={step >= 2} tone="good">
            עלייה של 25% וירידה של 20% מחזירות לאותו מקום
          </Tag>
        </div>
      ),
    },
    {
      at: 'אז מה קורה כשמעלים ב-20',
      title: 'עולים 20%, יורדים 20%',
      steps: ['הייתי אומר שחוזרים', 'בוא נבדוק עם מספרים', '200 שקל עולים', 'עכשיו 240 יורדים', 'לא חזרנו ל-200', 'כי ה-20 אחוז של הירידה'],
      render: ({ step, stepTime, reduced }) => {
        const shown = step < 3 ? 1 : step === 3 ? 1 + run(stepTime, 1.5, reduced, 1, 0.3) : step === 4 ? 2 + run(stepTime, 1.5, reduced, 1, 0.3) : 3;
        return (
          <Split
            visual={
              <FactorBars
                values={[200, 240, 192]}
                shown={shown}
                arcs={['×1.2', '×0.8']}
                tones={[undefined, undefined, step >= 5 ? 'bad' : 'accent']}
                reference={{ value: 200, label: 'התחלה', show: step >= 5 }}
                scaleMax={240}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>מעלים ב-20%, ואחר כך מורידים ב-20%</span> },
                {
                  step: 1,
                  node: <span className={step >= 5 ? 'vz-wrong' : undefined}>„חוזרים להתחלה”</span>,
                  tone: step >= 5 ? 'bad' : 'plain',
                },
                { step: 3, tex: '200 \\cdot 1.2 = 240' },
                { step: 4, tex: '240 \\cdot 0.8 = 192', tone: 'bad' },
                {
                  step: 6,
                  node: (
                    <span>
                      20% מ-240 הם 48, לא 40
                    </span>
                  ),
                  tone: 'key',
                },
              ]}
            />
            <Tag show={step === 5} tone="bad">
              לא חזרנו ל-200
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'בדיוק. ובאופן כללי: גורמי הכפל מוכפלים',
      title: 'גורמי הכפל מוכפלים',
      steps: ['1.2 כפול 0.8 שווה 0.96', 'עם x אחוז', 'תמיד קטן מ-1', 'עלייה וירידה באותו אחוז תמיד'],
      render: ({ step }) => (
        <div className="vz-center">
          <Rule>גורמי הכפל מוכפלים</Rule>
          <Ledger
            step={step}
            keep={3}
            lines={[
              {
                step: 1,
                node: (
                  <span>
                    <Tex>1.2 \cdot 0.8 = 0.96</Tex>: ירידה כוללת של 4%
                  </span>
                ),
              },
              { step: 2, tex: '\\left(1 + \\tfrac{x}{100}\\right)\\left(1 - \\tfrac{x}{100}\\right)', tone: 'key' },
              { step: 2, tex: '= 1 - \\dfrac{x^2}{10000}', tone: step >= 3 ? 'plain' : 'key' },
              { step: 3, tex: '1 - \\dfrac{x^2}{10000} < 1', tone: 'good' },
            ]}
          />
          <Tag show={step >= 4} tone="warn">
            עלייה וירידה באותו אחוז ← תמיד מתחת להתחלה
          </Tag>
        </div>
      ),
    },
    {
      at: 'ושתי עליות של 10 אחוז?',
      title: 'שתי עליות של 10%',
      steps: ['1.1 כפול 1.1', 'אחוזים לא מתחברים'],
      render: ({ step, stepTime, reduced }) => (
        <Split visual={<FactorBars values={[100, 110, 121]} arcs={['×1.1', '×1.1']} shown={step < 1 ? 1 : 1 + run(stepTime, 2.4, reduced || step > 1, 2, 0.3)} tones={[undefined, undefined, 'good']} scaleMax={121} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, node: <span>שתי עליות של 10%: האם זה 20%?</span> },
              {
                step: 1,
                node: (
                  <span>
                    <Tex>1.1 \cdot 1.1 = 1.21</Tex>: עלייה של 21%, לא 20%
                  </span>
                ),
                tone: 'good',
              },
            ]}
          />
          <Reveal show={step >= 2}>
            <Rule>אחוזים לא מתחברים, הם מוכפלים</Rule>
          </Reveal>
        </Split>
      ),
    },
    {
      at: 'ושאלה שחוזרת בבגרות: מחיר עלה ב-25',
      title: 'לחזור למחיר המקורי',
      steps: ['בכמה אחוזים צריך להוריד', 'צריך גורם k', 'אז k שווה 0.8', 'יפה. לא 25'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <FactorBars
              values={[100, 125, 100]}
              arcs={['×1.25', step >= 3 ? '×0.8' : '×k']}
              arcTones={[undefined, step >= 3 ? 'good' : 'accent']}
              names={['מקורי', 'אחרי', 'שוב מקורי']}
              shown={step < 1 ? 2 : step === 1 ? 2 + run(stepTime, 1.2, reduced, 1, 0.3) : 3}
              tones={[undefined, undefined, 'good']}
              scaleMax={125}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>מחיר עלה ב-25%</span> },
              { step: 1, node: <span>בכמה אחוזים להוריד כדי לחזור?</span> },
              { step: 2, tex: '1.25 \\cdot k = 1', tone: 'key' },
              {
                step: 3,
                node: (
                  <span>
                    <Tex>k = 0.8</Tex>: ירידה של 20%
                  </span>
                ),
                tone: 'good',
              },
            ]}
          />
          <Tag show={step >= 4}>לא 25%: מכפלת הגורמים = 1</Tag>
        </Split>
      ),
    },
    {
      at: 'סוג נוסף: נותנים את התוצאה',
      title: 'מהתוצאה אל המקור',
      steps: ['אחרי הנחה של 30 אחוז', '350 כפול 1.3?', 'זו הטעות הקלאסית', 'ה-30 אחוז הם מהמחיר המקורי', 'נסמן את המקור A', 'בדיקה: 30 אחוז מ-500', 'תזכרו: למצוא את המקור'],
      render: ({ step }) => (
        <Split
          visual={
            <FactorBars
              values={[500, 350]}
              arcs={['×0.7']}
              labels={[step >= 5 ? '500' : 'A', '350']}
              names={['מקורי', 'אחרי הנחה']}
              tones={[step >= 5 ? 'good' : 'muted', 'primary']}
              shown={step < 1 ? 0 : 2}
              scaleMax={500}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>נותנים את התוצאה, מבקשים את המקור</span> },
              { step: 1, node: <span>הנחה של 30%, שולמו 350 ₪. המקור?</span> },
              {
                step: 2,
                node: (
                  <span className={step >= 3 ? 'vz-wrong' : undefined}>
                    <Tex>350 \cdot 1.3 = 455</Tex>
                  </span>
                ),
                tone: step >= 3 ? 'bad' : 'plain',
              },
              { step: 4, node: <span>ה-30% הם מהמקורי, לא מ-350</span>, tone: 'key' },
              { step: 5, tex: 'A \\cdot 0.7 = 350' },
              { step: 5, tex: 'A = \\dfrac{350}{0.7} = 500', tone: 'good' },
              {
                step: 6,
                node: (
                  <span>
                    בדיקה: <Tex>500 - 150 = 350</Tex> ✓
                  </span>
                ),
                tone: 'good',
              },
            ]}
          />
          <Tag show={step === 3} tone="bad">
            הטעות הקלאסית
          </Tag>
          <Tag show={step >= 7}>מקור: מחלקים בגורם, לא כופלים בגורם „הנגדי”</Tag>
        </Split>
      ),
    },
    {
      at: 'ואם היה גידול?',
      title: 'גם בגידול: מחלקים',
      steps: ['מספר התלמידים גדל', 'A כפול 1.08 שווה 540'],
      render: ({ step }) => (
        <Split visual={<FactorBars values={[500, 540]} arcs={['×1.08']} labels={[step >= 2 ? '500' : 'A', '540']} names={['פעם', 'היום']} tones={[step >= 2 ? 'good' : 'muted', 'primary']} shown={step < 1 ? 0 : 2} scaleMax={540} />}>
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>גדל ב-8%, היום 540</span> },
              { step: 2, tex: 'A \\cdot 1.08 = 540', tone: 'key' },
              { step: 2, tex: 'A = \\dfrac{540}{1.08} = 500', tone: 'good' },
            ]}
          />
          <Tag show={step >= 2}>אותו כלל: מחלקים בגורם</Tag>
        </Split>
      ),
    },
    {
      at: 'ועכשיו החיבור לסדרות',
      title: 'גידול קבוע = סדרה הנדסית',
      steps: ['סכום שגדל ב-5 אחוז', 'זו סדרה הנדסית'],
      render: ({ step, stepTime, reduced }) => (
        <div className="vz-center">
          <FactorBars
            values={[100, 105, 110.25, 115.7625]}
            labels={['A', '1.05A', '1.05²A', '1.05ⁿA']}
            names={['היום', 'שנה', 'שנתיים', 'n שנים']}
            arcs={['×1.05', '×1.05', '×1.05']}
            shown={step < 1 ? 1 : 1 + run(stepTime, 6, reduced || step > 1, 3, 0.5)}
            scaleMax={115.7625}
          />
          <Tag show={step >= 2}>
            סדרה הנדסית: המנה <Tex>q</Tex> היא גורם הכפל
          </Tag>
        </div>
      ),
    },
    {
      at: 'אז 10000 שקל ב-5 אחוז',
      title: 'ריבית דריבית',
      steps: ['10000 כפול 1.05 בחזקת 3', '1.05 בריבוע זה 1.1025', 'אז 11576.25', 'ושימו לב: לא 11500', 'בשנה השנייה הריבית'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <FactorBars
              values={[10000, 10500, 11025, 11576.25]}
              arcs={['×1.05', '×1.05', '×1.05']}
              labels={['10000', '10500', '11025', '11576.25']}
              tones={[undefined, undefined, undefined, 'good']}
              shown={step < 2 ? 1 : step === 2 ? 1 + run(stepTime, 4, reduced, 3, 0.5) : 4}
              reference={{ value: 11500, label: '11500', show: step >= 4 }}
              scaleMax={11576.25}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>10000 ₪, 5% לשנה, 3 שנים</span> },
              { step: 1, tex: '10000 \\cdot 1.05^3', tone: 'key' },
              { step: 2, tex: '1.05^2 = 1.1025,\\ \\ 1.05^3 = 1.157625' },
              { step: 3, tex: '= 11576.25', tone: 'good' },
              {
                step: 4,
                node: (
                  <span>
                    לא <span className="vz-wrong">11500</span>
                  </span>
                ),
                tone: 'bad',
              },
              { step: 5, node: <span>הריבית מחושבת גם על הריבית</span>, tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ובירידה: עיר של 50000',
      title: 'ובירידה: עיר מתרוקנת',
      render: ({ stepTime, reduced }) => (
        <Split visual={<FactorBars values={[50000, 45000, 40500]} arcs={['×0.9', '×0.9']} names={['היום', 'שנה', 'שנתיים']} tones={[undefined, 'accent', 'accent']} shown={1 + run(stepTime, 5, reduced, 2, 2)} scaleMax={50000} />}>
          <Ledger
            step={reduced || stepTime > 7 ? 1 : 0}
            lines={[
              { step: 0, node: <span>50000 תושבים, מאבדים 10% בשנה</span> },
              { step: 1, tex: '50000 \\cdot 0.9^2 = 50000 \\cdot 0.81', tone: 'key' },
              { step: 1, tex: '= 40500', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואיך מוצאים את האחוז',
      title: 'מוצאים את האחוז: שורש',
      steps: ['מחיר עלה פעמיים', 'אז 1 ועוד p חלקי 100', 'השורש הוא 1.1', 'השורש השלילי', 'ואם מבקשים את הסכום'],
      render: ({ step }) => (
        <Split
          visual={
            <FactorBars
              values={[400, 440, 484]}
              arcs={step >= 3 ? ['×1.1', '×1.1'] : ['×q', '×q']}
              labels={['400', step >= 3 ? '440' : '?', '484']}
              tones={[undefined, step >= 3 ? 'good' : 'muted', undefined]}
              shown={step < 1 ? 0 : 3}
              scaleMax={484}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>נותנים התחלה וסוף ← מוציאים שורש</span> },
              { step: 1, node: <span>פעמיים באותו אחוז: 400 ← 484</span> },
              { step: 2, tex: '\\left(1 + \\tfrac{p}{100}\\right)^2 = \\dfrac{484}{400} = 1.21', tone: 'key' },
              { step: 3, tex: '1 + \\tfrac{p}{100} = 1.1 \\;\\Rightarrow\\; p = 10', tone: 'good' },
              {
                step: 4,
                node: (
                  <span>
                    <span className="vz-wrong">
                      <Tex>-1.1</Tex>
                    </span>{' '}
                    נפסל: גורם כפל חיובי
                  </span>
                ),
                tone: 'bad',
              },
            ]}
          />
          <Tag show={step >= 5}>סכום כל ההפקדות ← סכום סדרה הנדסית (פרק 1)</Tag>
        </Split>
      ),
    },
    {
      at: 'יש גם שאלות על תמיסות',
      title: 'תמיסות: עוקבים אחרי המלח',
      steps: ['כן, והן פשוטות', 'תמיסה של 300 גרם', '0.2 כפול 300', 'מוסיפים 100 גרם מים', 'המלח לא השתנה', 'הריכוז החדש'],
      render: ({ step, stepTime, reduced }) => {
        const water = step < 4 ? 0 : step === 4 ? run(stepTime, 1.6, reduced, 100, 0.3) : 100;
        const total = 300 + water;
        return (
          <Split visual={<Beaker total={step < 2 ? 0 : total} solute={step >= 3 ? 60 : 0} max={520} soluteLabel={step >= 3 ? '60 גר׳ מלח' : ''} totalLabel={step < 2 ? '' : `${Math.round(total)} גר׳`} />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>ריכוז = כמות החומר ÷ הכמות הכוללת</span>, tone: 'key' },
                { step: 2, node: <span>300 גר׳ תמיסה, 20% מלח</span> },
                { step: 3, tex: '0.2 \\cdot 300 = 60' },
                { step: 4, node: <span>מוסיפים 100 גר׳ מים</span> },
                { step: 5, node: <span>המלח נשאר 60, הכול 400</span>, tone: 'key' },
                { step: 6, tex: '\\dfrac{60}{400} = 15\\%', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואם שואלים כמה מים להוסיף',
      title: 'כמה מים להוסיף?',
      steps: ['אז 300 ועוד x שווה 500'],
      render: ({ step, stepTime, reduced }) => {
        const total = step < 1 ? 300 : 300 + run(stepTime, 1.8, reduced, 200, 0.4);
        return (
          <Split visual={<Beaker total={total} solute={60} max={520} soluteLabel="60 גר׳ מלח" totalLabel={step < 1 ? '300 + x' : `${Math.round(total)} גר׳`} />}>
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>כמה מים להוסיף כדי להגיע ל-12%?</span> },
                { step: 0, tex: '\\dfrac{60}{300 + x} = 0.12', tone: 'key' },
                { step: 1, tex: '300 + x = 500 \\;\\Rightarrow\\; x = 200', tone: 'good' },
              ]}
            />
            <Tag show={step >= 1} tone="good">
              200 גרם מים
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'סעיף בסגנון שאלה 1',
      title: 'תרגיל: עלייה וירידה ב-x%',
      steps: ['מחיר מוצר בחנות היה 300', 'סעיף א: המחיר הועלה', 'המחיר הסופי היה 288', 'אחרי העלייה: 300 כפול', 'אחרי הירידה כופלים'],
      render: ({ step }) => (
        <Split
          visual={
            <FactorBars
              values={[300, 360, 288]}
              arcs={['×(1+x/100)', '×(1−x/100)']}
              labels={['300', '?', step >= 3 ? '288' : '?']}
              tones={[undefined, 'muted', 'accent']}
              shown={step < 1 ? 0 : step === 1 ? 1 : 3}
              scaleMax={360}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>מחיר: 300 ₪</span> },
              { step: 2, node: <span>הועלה ב-x%, ואז הורד ב-x%</span> },
              { step: 3, node: <span>המחיר הסופי: 288 ₪. מצאו את x</span>, tone: 'key' },
              { step: 4, tex: '300\\left(1 + \\tfrac{x}{100}\\right)' },
              { step: 5, tex: '300\\left(1 + \\tfrac{x}{100}\\right)\\left(1 - \\tfrac{x}{100}\\right) = 288', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'והמכפלה היא הפרש ריבועים',
      title: 'סעיף א: פותרים',
      steps: ['מחלקים ב-300', 'אז x בריבוע חלקי 10000', 'השורש מינוס 20 נפסל', 'בדיקה: 300 כפול 1.2'],
      render: ({ step, stepTime, reduced }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={step >= 4 ? 2 : 3}
            lines={[
              { step: 0, tex: '300\\left(1 - \\dfrac{x^2}{10000}\\right) = 288', tone: 'key' },
              { step: 1, tex: '1 - \\dfrac{x^2}{10000} = 0.96' },
              { step: 2, tex: '\\dfrac{x^2}{10000} = 0.04 \\;\\Rightarrow\\; x^2 = 400' },
              { step: 3, tex: 'x = 20', tone: 'good' },
              {
                step: 3,
                node: (
                  <span>
                    <span className="vz-wrong">
                      <Tex>-20</Tex>
                    </span>{' '}
                    נפסל: x הוא אחוז עלייה, חיובי
                  </span>
                ),
                tone: 'bad',
              },
            ]}
          />
          {step >= 4 && (
            <div className="wd-wide" style={{ maxWidth: 300 }}>
              <FactorBars values={[300, 360, 288]} arcs={['×1.2', '×0.8']} tones={[undefined, undefined, 'good']} shown={1 + run(stepTime, 2.4, reduced, 2, 0.3)} scaleMax={360} />
            </div>
          )}
        </div>
      ),
    },
    {
      at: 'סעיף ב: במקום זאת',
      title: 'סעיף ב: פעמיים אותו אחוז',
      steps: ['מצאו את אחוז ההעלאה', '300 כפול הגורם בריבוע', 'הגורם בריבוע הוא 363'],
      render: ({ step }) => (
        <Split
          visual={
            <FactorBars
              values={[300, 330, 363]}
              arcs={step >= 3 ? ['×1.1', '×1.1'] : ['×q', '×q']}
              labels={['300', step >= 3 ? '330' : '?', '363']}
              tones={[undefined, step >= 3 ? 'good' : 'muted', undefined]}
              scaleMax={363}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>מ-300, פעמיים באותו אחוז, ל-363</span> },
              { step: 2, tex: '300\\,q^2 = 363', tone: 'key' },
              { step: 3, tex: 'q^2 = \\dfrac{363}{300} = 1.21 \\;\\Rightarrow\\; q = 1.1' },
              { step: 3, node: <span>אחוז ההעלאה: 10%</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'מצוין. סעיף ג',
      title: 'סעיף ג: מה קרה להכנסה',
      steps: ['בכמה אחוזים השתנתה', 'ההכנסה היא מחיר כפול כמות', 'המחיר הוכפל ב-1.21', 'אז 1.21 כפול 0.8', 'כלומר ירידה של 3.2', 'שימו לב שלא היינו צריכים'],
      render: ({ step, stepTime, reduced }) => (
        <Split visual={<RevenueBox grow={step < 3 ? 0 : step === 3 ? run(stepTime, 2.5, reduced, 1, 0.4) : 1} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>אחרי שתי ההעלאות, הכמות שנמכרה ירדה ב-20%</span> },
              { step: 2, node: <span>הכנסה = מחיר × כמות</span>, tone: 'key' },
              {
                step: 3,
                node: (
                  <span>
                    מחיר × <Tex>1.21</Tex>, כמות × <Tex>0.8</Tex>
                  </span>
                ),
              },
              { step: 4, tex: '1.21 \\cdot 0.8 = 0.968' },
              { step: 5, node: <span>ירידה של 3.2% בהכנסה</span>, tone: 'good' },
            ]}
          />
          <Tag show={step >= 6}>לא צריך את הכמות המקורית: הגורמים מספרים הכול</Tag>
        </Split>
      ),
    },
    {
      at: 'אחת: לחבר אחוזים',
      title: 'טעויות נפוצות',
      steps: ['שתיים: לחשב ירידה', 'שלוש: למצוא כמות מקורית', 'ארבע: לכתוב בתשובה'],
      render: ({ step }) => (
        <div className="wd-pitfalls">
          <Pitfall
            show
            current={step === 0}
            wrong={<Tex>{'20\\% + 20\\% = 40\\%'}</Tex>}
            right={
              <span>
                <Tex>1.2 \cdot 1.2 = 1.44</Tex>: עלייה של 44%
              </span>
            }
          />
          <Pitfall show={step >= 1} current={step === 1} wrong="ירידה ביחס למחיר המקורי" right="ביחס לערך שאחרי העלייה" />
          <Pitfall show={step >= 2} current={step === 2} wrong={<Tex>350 \cdot 1.3</Tex>} right={<Tex>350 \div 0.7</Tex>} />
          <Pitfall show={step >= 3} current={step === 3} wrong="„השתנה ב-0.968”" right="„ירד ב-3.2%”: במילים ובאחוזים" />
        </div>
      ),
    },
    {
      at: 'ומה עם נקודות אחוז?',
      title: 'נקודות אחוז',
      steps: ['נקודה טובה. אם ריכוז עלה', 'אם השאלה אומרת'],
      render: ({ step }) => (
        <Split visual={<FactorBars values={[10, 15]} labels={['10%', '15%']} arcs={['+5']} names={['לפני', 'אחרי']} shown={step < 1 ? 0 : 2} scaleMax={15} />}>
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>ריכוז עלה מ-10% ל-15%</span> },
              { step: 1, node: <span>עלה ב-5 נקודות אחוז</span>, tone: 'key' },
              {
                step: 1,
                node: (
                  <span>
                    אבל ב-<Tex>{'\\tfrac{5}{10} = 50\\%'}</Tex>
                  </span>
                ),
                tone: 'good',
              },
            ]}
          />
          <Tag show={step >= 2}>„בכמה אחוזים” ← שינוי ÷ התחלתי</Tag>
        </Split>
      ),
    },
    {
      at: 'אז השורה התחתונה?',
      title: 'לסיכום',
      steps: ['כל שינוי באחוזים הוא גורם כפל', 'שינויים עוקבים מוכפלים', 'כמות מקורית מוצאים', 'גידול קבוע באחוזים', 'ואחוז שינוי תמיד', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard show={step >= 1} title="גורם הכפל" current={step === 1}>
              <Tex>{'1 \\pm \\tfrac{p}{100}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="שינויים עוקבים: מוכפלים" current={step === 2}>
              <Tex>1.2 \cdot 0.8 = 0.96</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} title="כמות מקורית: מחלקים" current={step === 3}>
              <Tex>{'A = \\tfrac{350}{0.7}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 4} title="גידול קבוע: סדרה הנדסית" current={step === 4}>
              <Tex>{'A \\cdot q^{\\,n}'}</Tex>
            </InfoCard>
          </Cards>
          <Tag show={step >= 5} tone="good">
            אחוז שינוי: ביחס להתחלה של אותו שלב
          </Tag>
          <Tag show={step >= 6}>הבא: 7ג · בעיות הספק</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
