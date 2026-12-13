import { Cards, InfoCard, Ledger, Question, Reveal, Split, Tag, Tex } from '../kit';
import type { EpisodeVisuals } from '../types';
import { Chips, DurationBars, Pitfall, Rule, Tank, WordTable, WorkBar, run } from '../widgets/word';

/* 7ג · בעיות הספק. Each scene starts on the caption sentence in `at`. */

const WORK = ['הספק', 'זמן', 'עבודה'];

/** Hours of joint work as slices of the whole job: each hour adds one slice per worker. */
function hourly(hours: number, rates: Array<{ rate: number; tone: 'primary' | 'accent' | 'good' }>) {
  const parts: Array<{ value: number; tone: 'primary' | 'accent' | 'good' }> = [];
  for (let h = 0; h < Math.ceil(hours); h += 1) {
    const share = Math.min(1, hours - h);
    for (const r of rates) parts.push({ value: r.rate * share, tone: r.tone });
  }
  return parts;
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'וזו הטעות שנפרק היום',
      title: 'ממוצע? לא',
      steps: ['בעיות הספק הן תאומות', 'בשאלון 571 הן מופיעות', 'ואם תדעו את הרעיון האחד'],
      render: ({ step }) => (
        <div className="vz-center">
          <Question>אחד ב-6 שעות, השני ב-3. ביחד?</Question>
          <Reveal show={step >= 1}>
            <Chips items={['דרך = מהירות × זמן', 'עבודה = הספק × זמן']} />
          </Reveal>
          <Tag show={step >= 2}>שאלה 1: סעיף קצר, בוחרים 2 מתוך 4</Tag>
          <Reveal show={step >= 3}>
            <Rule tone="good">הרעיון האחד: הספקים מתחברים</Rule>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'הספק הוא כמות העבודה',
      title: 'עבודה = הספק × זמן',
      steps: ['הקשר: עבודה שווה', 'ואת העבודה השלמה'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="vz-note">הספק = כמות העבודה ביחידת זמן</p>
          <Reveal show={step >= 1}>
            <Rule>עבודה = הספק × זמן</Rule>
          </Reveal>
          {step >= 2 && (
            <>
              <div className="wd-wide" style={{ maxWidth: 480 }}>
                <WorkBar parts={[{ value: 1, tone: 'good', label: 'העבודה כולה = 1' }]} />
              </div>
              <Chips items={['בריכה', 'קיר', 'משלוח']} tone="good" />
            </>
          )}
        </div>
      ),
    },
    {
      at: 'אז מי שמסיים את העבודה ב-6',
      title: 'מזמן להספק: 1 חלקי',
      steps: ['ההספק שלו הוא 1 חלקי 6', 'מי שמסיים ב-3 שעות', 'זה המעבר הקריטי', 'והטבלה, בדיוק כמו בתנועה'],
      render: ({ step, stepTime, reduced }) => {
        const six = step < 1 ? 0 : step === 1 ? run(stepTime, 3, reduced, 1, 0.4) : 1;
        const three = step < 2 ? 0 : step === 2 ? run(stepTime, 1.5, reduced, 1, 0.4) : 1;
        return (
          <div className="vz-center">
            {step < 4 ? (
              <>
                <div className="wd-wide" style={{ maxWidth: 500 }}>
                  <WorkBar title="מסיים ב-6 שעות: ⅙ בשעה" ticks={6} parts={[{ value: six, tone: 'primary' }]} />
                </div>
                <Reveal show={step >= 2} className="wd-wide" style={{ maxWidth: 500 }}>
                  <WorkBar title="מסיים ב-3 שעות: ⅓ בשעה" ticks={3} parts={[{ value: three, tone: 'accent' }]} />
                </Reveal>
              </>
            ) : (
              <WordTable
                head={WORK}
                rows={[
                  { name: 'ראשון', cells: ['\\tfrac16', '6', '1'] },
                  { name: 'שני', cells: ['\\tfrac13', '3', '1'] },
                ]}
                mark={(row, col) => (col === 0 ? (row === 0 ? 'key' : 'accent') : undefined)}
              />
            )}
            <Reveal show={step >= 3}>
              <Rule>
                מסיים ב-<Tex>t</Tex> שעות ← הספק <Tex>{'\\tfrac{1}{t}'}</Tex>
              </Rule>
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'ואם ברז ממלא בריכה ב-4 שעות',
      title: 'כמה עושים ב-3 שעות?',
      steps: ['הספק 1 חלקי 4, כפול 3', 'עבודה שווה הספק כפול זמן, בדיוק'],
      render: ({ step, stepTime, reduced }) => (
        <Split visual={<Tank level={step < 1 ? 0 : step === 1 ? run(stepTime, 3, reduced, 0.75, 0.5) : 0.75} inflow="¼ בשעה" ticks={4} tickLabels={['¼', '½', '¾']} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, node: <span>ברז ממלא בריכה ב-4 שעות. כמה ב-3 שעות?</span> },
              { step: 1, tex: '\\tfrac14 \\cdot 3 = \\tfrac34', tone: 'good' },
              { step: 2, node: <span>עבודה = הספק × זמן, כמו דרך = מהירות × זמן</span>, tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ועכשיו השאלה שלך מהפתיחה',
      title: 'ביחד: לא ממוצע',
      steps: ['האינטואיציה אומרת 4.5', 'תחשוב רגע', 'אז 4.5 לא הגיוני'],
      render: ({ step }) => (
        <div className="vz-center">
          <div className="wd-wide" style={{ maxWidth: 520 }}>
            <DurationBars
              max={6.8}
              rows={[
                { label: 'ראשון לבד', value: 6, text: '6 שעות' },
                { label: 'שני לבד', value: 3, text: '3 שעות', tone: 'accent' },
                { label: 'ממוצע', value: 4.5, text: '4.5 ?', tone: 'bad', show: step >= 1, wrong: step >= 3 },
              ]}
            />
          </div>
          <Reveal show={step >= 2}>
            <p className="vz-note">השני לבד מסיים ב-3. עם עזרה זה ייקח יותר?</p>
          </Reveal>
          <Tag show={step >= 3} tone="bad">
            ביחד חייב להיות פחות מ-3 שעות
          </Tag>
        </div>
      ),
    },
    {
      at: 'נכון. כשעובדים יחד',
      title: 'ההספקים מתחברים',
      steps: ['ההספק המשותף: 1 חלקי 6', 'חצי עבודה בשעה', 'פחות מ-3, כמו שצפית'],
      render: ({ step, stepTime, reduced }) => {
        const hours = step < 1 ? 0 : step === 1 ? run(stepTime, 2, reduced, 1, 0.5) : step === 2 ? 1 + run(stepTime, 2, reduced, 1, 0.4) : 2;
        return (
          <div className="vz-center">
            <Rule>מחברים הספקים, לא זמנים</Rule>
            <div className="wd-wide" style={{ maxWidth: 520 }}>
              <WorkBar
                ticks={6}
                parts={hourly(hours, [
                  { rate: 1 / 6, tone: 'primary' },
                  { rate: 1 / 3, tone: 'accent' },
                ])}
                marks={[
                  { at: 0.5, label: 'שעה 1' },
                  { at: 1, label: 'שעה 2' },
                ]}
              />
            </div>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 1, tex: '\\tfrac16 + \\tfrac13 = \\tfrac16 + \\tfrac26 = \\tfrac36 = \\tfrac12', tone: 'key' },
                { step: 2, node: <span>חצי עבודה בשעה ← העבודה כולה ב-2 שעות</span>, tone: 'good' },
                { step: 3, node: <span>2 שעות: פחות מ-3, כמו שציפינו ✓</span>, tone: 'good' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'ויש גם מינוס?',
      title: 'ממלא ומרוקן',
      steps: ['ברז ממלא בריכה ב-6', 'פותחים את שניהם', 'ההספק נטו', 'הבריכה מתמלאת ב-18', 'הספק שמוציא עבודה'],
      render: ({ step, stepTime, reduced }) => (
        <Split visual={<Tank level={step < 4 ? 0 : step === 4 ? run(stepTime, 2.6, reduced, 1, 0.3) : 1} inflow={step >= 1 ? '⅙ בשעה' : undefined} outflow={step >= 1 ? '⅑ בשעה' : undefined} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>ברז ממלא ב-6 שעות, ניקוז מרוקן ב-9</span> },
              { step: 2, node: <span>פותחים את שניהם על בריכה ריקה</span> },
              { step: 3, tex: '\\tfrac16 - \\tfrac19 = \\tfrac{3}{18} - \\tfrac{2}{18} = \\tfrac{1}{18}', tone: 'key' },
              { step: 4, node: <span>הבריכה מתמלאת ב-18 שעות</span>, tone: 'good' },
            ]}
          />
          <Tag show={step >= 5} tone="warn">
            מי שמוציא עבודה נכנס עם מינוס
          </Tag>
        </Split>
      ),
    },
    {
      at: 'ומה אם הם לא עובדים כל הזמן ביחד?',
      title: 'בשלבים: A עוזב',
      steps: ['פועל A מסיים עבודה ב-10', 'התחילו יחד, ואחרי 2', 'כמה זמן B יסיים', 'ההספק המשותף 1 חלקי 10', 'זה 3 חלקי 30', 'בשעתיים עשו 2 חלקי 6'],
      render: ({ step, stepTime, reduced }) => {
        const together = step < 6 ? 0 : step === 6 ? run(stepTime, 1.6, reduced, 1 / 3, 0.3) : 1 / 3;
        return (
          <div className="vz-center">
            <div className="wd-wide" style={{ maxWidth: 520 }}>
              <WorkBar
                ticks={3}
                parts={[
                  { value: together, tone: 'primary', label: 'ביחד: ⅓' },
                  { value: step >= 6 && together >= 1 / 3 ? 2 / 3 : 0, tone: 'muted', label: 'נשאר: ⅔' },
                ]}
              />
            </div>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>מחלקים לשלבים ועוקבים אחרי כמות העבודה</span>, tone: 'key' },
                { step: 1, node: <span>A לבד: 10 שעות · B לבד: 15 שעות</span> },
                { step: 2, node: <span>מתחילים יחד; אחרי 2 שעות A עוזב</span> },
                { step: 3, node: <span>כמה זמן B יסיים לבדו?</span> },
                { step: 4, tex: '\\tfrac{1}{10} + \\tfrac{1}{15}', tone: 'key' },
                { step: 5, tex: '= \\tfrac{3}{30} + \\tfrac{2}{30} = \\tfrac{5}{30} = \\tfrac16' },
                { step: 6, tex: '2 \\cdot \\tfrac16 = \\tfrac13', tone: 'good' },
                {
                  step: 6,
                  node: (
                    <span>
                      נשארו <Tex>{'\\tfrac23'}</Tex> מהעבודה
                    </span>
                  ),
                  tone: 'key',
                },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'שלב שני: B לבד',
      title: 'שלב שני: B לבד',
      steps: ['הזמן הוא עבודה חלקי הספק', 'אז סך הכול 12', 'נכון, ושימו לב מה השאלה', 'קוראים עד הסוף'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={2}
            lines={[
              {
                step: 0,
                node: (
                  <span>
                    הספק B: <Tex>{'\\tfrac{1}{15}'}</Tex>
                  </span>
                ),
              },
              { step: 1, tex: 't = \\dfrac{2/3}{1/15} = \\tfrac23 \\cdot 15 = 10', tone: 'key' },
              { step: 2, node: <span>סך הכול: 2 + 10 = 12 שעות מההתחלה</span>, tone: 'good' },
            ]}
          />
          {step >= 2 && (
            <div className="wd-wide" style={{ maxWidth: 520 }}>
              <WorkBar
                title="ציר הזמן"
                parts={[
                  { value: 2 / 12, tone: 'primary', label: 'יחד: 2' },
                  { value: 10 / 12, tone: 'accent', label: 'לבד: 10' },
                ]}
                marks={[
                  { at: 0, label: '0' },
                  { at: 2 / 12, label: '2' },
                  { at: 1, label: '12' },
                ]}
              />
            </div>
          )}
          <Reveal show={step >= 3}>
            <Chips items={['„כמה זמן B עבד לבדו?” ← 10', '„אחרי כמה זמן הסתיימה?” ← 12']} tone="key" />
          </Reveal>
          <Tag show={step >= 4} tone="warn">
            קוראים את השאלה עד הסוף
          </Tag>
        </div>
      ),
    },
    {
      at: 'וזו השאלה הקלאסית',
      title: 'השאלה הקלאסית',
      steps: ['שני פועלים מסיימים עבודה יחד ב-6', 'הפועל הראשון, לבדו', 'נסמן x את הזמן', 'אז הראשון מסיים ב-x ועוד 5?', 'עצור. הראשון מהר יותר', 'הראשון מסיים ב-x פחות 5', 'זו טעות שעולה הרבה'],
      render: ({ step }) => {
        const first = step < 4 ? null : step < 6 ? 'x+5' : 'x-5';
        return (
          <div className="vz-center">
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 1, node: <span>יחד: 6 שעות</span> },
                { step: 2, node: <span>הראשון לבד: מהר יותר ב-5 שעות</span>, tone: 'key' },
              ]}
            />
            <Reveal show={step >= 3}>
              <WordTable
                head={WORK}
                rows={[
                  { name: 'שני', cells: ['\\tfrac{1}{x}', 'x', '1'] },
                  { name: 'ראשון', cells: [step >= 6 ? '\\tfrac{1}{x-5}' : null, first, '1'] },
                  { name: 'יחד', cells: ['\\tfrac16', '6', '1'] },
                ]}
                mark={(row, col) => (row === 1 && col === 1 && first ? (step >= 6 ? 'good' : 'bad') : row === 2 ? 'key' : undefined)}
              />
            </Reveal>
            <Tag show={step === 5} tone="bad">
              עצור: מהר יותר ← פחות זמן
            </Tag>
            <Tag show={step >= 7} tone="warn">
              לפני שכותבים: מי לוקח יותר זמן?
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'אז ההספקים: 1 חלקי x',
      title: 'המשוואה',
      steps: ['וביחד 1 חלקי 6', 'המשוואה: 1 חלקי x', 'כופלים במכנה המשותף', 'כלומר 12x פחות 30', 'מסדרים: x בריבוע פחות 17x', 'פירוק: x פחות 15'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: '\\tfrac{1}{x},\\quad \\tfrac{1}{x-5}' },
              {
                step: 1,
                node: (
                  <span>
                    ביחד: <Tex>{'\\tfrac16'}</Tex>
                  </span>
                ),
              },
              { step: 2, tex: '\\dfrac{1}{x} + \\dfrac{1}{x-5} = \\dfrac16', tone: 'key' },
              { step: 3, tex: '6(x-5) + 6x = x(x-5)' },
              { step: 4, tex: '12x - 30 = x^2 - 5x' },
              { step: 5, tex: 'x^2 - 17x + 30 = 0' },
              { step: 6, tex: '(x-15)(x-2) = 0' },
              {
                step: 6,
                node: (
                  <span>
                    <Tex>x = 15</Tex> או <Tex>x = 2</Tex>
                  </span>
                ),
                tone: 'good',
              },
            ]}
          />
          <Tag show={step === 3}>
            כופלים ב-<Tex>{'6x(x-5)'}</Tex>
          </Tag>
        </div>
      ),
    },
    {
      at: 'ועכשיו הפסילה',
      title: 'פוסלים ובודקים',
      steps: ['x שווה 2 הוא חיובי', 'זמן שלילי, פוסלים', 'הפתרון: השני מסיים ב-15', 'בדיקה: 1 חלקי 15'],
      render: ({ step, stepTime, reduced }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title={<Tex>x = 15</Tex>} tone={step >= 3 ? 'good' : 'plain'} current={step === 3}>
              <span>
                ראשון: <Tex>15 - 5 = 10</Tex>
              </span>
            </InfoCard>
            <InfoCard title={<Tex>x = 2</Tex>} tone={step >= 1 ? 'bad' : 'plain'} current={step === 1 || step === 2}>
              {step >= 1 ? (
                <span style={{ color: 'var(--red)' }}>
                  ראשון: <Tex>2 - 5 = -3</Tex>
                </span>
              ) : (
                <span>חיובי…</span>
              )}
            </InfoCard>
          </Cards>
          <Tag show={step === 2} tone="bad">
            זמן שלילי: פוסלים, וכותבים את הנימוק
          </Tag>
          <Tag show={step >= 3} tone="good">
            השני: 15 שעות · הראשון: 10 שעות
          </Tag>
          {step >= 4 && (
            <>
              <div className="wd-wide" style={{ maxWidth: 480 }}>
                <WorkBar
                  title="שעה אחת ביחד"
                  ticks={6}
                  parts={[
                    { value: run(stepTime, 1, reduced, 1 / 15, 0.3), tone: 'primary' },
                    { value: run(stepTime, 1, reduced, 1 / 10, 1.3), tone: 'accent' },
                  ]}
                />
              </div>
              <Tex>{'\\tfrac{1}{15} + \\tfrac{1}{10} = \\tfrac{2}{30} + \\tfrac{3}{30} = \\tfrac{5}{30} = \\tfrac16 \\;\\checkmark'}</Tex>
            </>
          )}
        </div>
      ),
    },
    {
      at: 'סעיף בסגנון שאלה 1',
      title: 'תרגיל: שתי מדפסות',
      steps: ['שתי מדפסות מדפיסות', 'מדפסת A לבדה', 'סעיף א: בכמה זמן', 'B מסיימת ב-x שעות', 'המשוואה: 1 חלקי x'],
      render: ({ step }) => (
        <div className="vz-center">
          {step < 4 ? (
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>יחד: משלוח ב-4 שעות</span> },
                { step: 2, node: <span>A לבדה מהירה מ-B ב-6 שעות</span>, tone: 'key' },
                { step: 3, node: <span>סעיף א: כמה זמן לכל אחת לבד?</span> },
              ]}
            />
          ) : (
            <WordTable
              head={WORK}
              rows={[
                { name: 'B', cells: ['\\tfrac{1}{x}', 'x', '1'] },
                { name: 'A', cells: ['\\tfrac{1}{x-6}', 'x-6', '1'] },
                { name: 'יחד', cells: ['\\tfrac14', '4', '1'] },
              ]}
              mark={(row, col) => (col === 0 && step >= 5 ? 'key' : row === 1 && col === 1 ? 'good' : undefined)}
            />
          )}
          <Reveal show={step >= 5}>
            <Tex>{'\\dfrac{1}{x} + \\dfrac{1}{x-6} = \\dfrac14'}</Tex>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'כופלים ב-4 כפול x',
      title: 'סעיף א: פותרים',
      steps: ['כלומר 8x פחות 24', 'מסדרים: x בריבוע פחות 14x', 'פירוק: x פחות 12', 'הפתרונות 12 ו-2', 'ו-2 נפסל', 'B לבדה 12 שעות', 'בדיקה: 1 חלקי 6 ועוד'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: '4(x-6) + 4x = x(x-6)' },
              { step: 1, tex: '8x - 24 = x^2 - 6x' },
              { step: 2, tex: 'x^2 - 14x + 24 = 0' },
              { step: 3, tex: '(x-12)(x-2) = 0' },
              {
                step: 4,
                node: (
                  <span>
                    <Tex>x = 12</Tex> או{' '}
                    <span className={step >= 5 ? 'vz-wrong' : undefined}>
                      <Tex>x = 2</Tex>
                    </span>
                  </span>
                ),
              },
              {
                step: 5,
                node: (
                  <span>
                    2 נפסל: A הייתה מסיימת ב-<Tex>2 - 6 = -4</Tex> שעות
                  </span>
                ),
                tone: 'bad',
              },
              { step: 6, node: <span>B לבדה: 12 שעות · A לבדה: 6 שעות</span>, tone: 'good' },
              { step: 7, tex: '\\tfrac16 + \\tfrac{1}{12} = \\tfrac{3}{12} = \\tfrac14 \\;\\checkmark', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'סעיף ב: המדפסות התחילו יחד',
      title: 'סעיף ב: A מתקלקלת',
      steps: ['כמה זמן נוסף נדרש', 'בשעה הראשונה ביחד', 'נשארו שלושה רבעים', 'ההספק של B הוא 1 חלקי 12', 'נכון, 9 שעות נוספות'],
      render: ({ step, stepTime, reduced }) => {
        const first = step < 2 ? 0 : step === 2 ? run(stepTime, 1.4, reduced, 1 / 4, 0.3) : 1 / 4;
        const rest = step < 4 ? 0 : step === 4 ? run(stepTime, 3, reduced, 3 / 4, 0.5) : 3 / 4;
        return (
          <div className="vz-center">
            <div className="wd-wide" style={{ maxWidth: 520 }}>
              <WorkBar
                ticks={4}
                parts={[
                  { value: first, tone: 'primary', label: 'יחד: ¼' },
                  { value: rest, tone: 'accent', label: 'B לבד: ¾' },
                ]}
              />
            </div>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>התחילו יחד; אחרי שעה A התקלקלה</span> },
                { step: 1, node: <span>כמה זמן נוסף ל-B?</span>, tone: 'key' },
                { step: 2, node: <span>בשעה הראשונה ביחד: רבע מהמשלוח</span> },
                {
                  step: 3,
                  node: (
                    <span>
                      נשארו <Tex>{'\\tfrac34'}</Tex>
                    </span>
                  ),
                },
                { step: 4, tex: '\\tfrac34 \\cdot 12 = 9', tone: 'key' },
                { step: 5, node: <span>9 שעות נוספות; המשלוח כולו: 10 שעות</span>, tone: 'good' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'סעיף ג: לפני המשלוח הבא',
      title: 'סעיף ג: הספק גדל ב-20%',
      steps: ['בכמה זמן תסיים A', 'ההספק היה 1 חלקי 6', 'אז הזמן הוא 1 חלקי 0.2', 'יפה. ושימו לב לפח', '6 כפול 0.8 זה 4.8', 'הזמן מוכפל ב-1 חלקי 1.2', 'הנה האחוזים מתת-הפרק'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={2}
            lines={[
              { step: 0, node: <span>ההספק של A גדל ב-20%</span> },
              { step: 1, node: <span>בכמה זמן תסיים לבד עכשיו?</span>, tone: 'key' },
              { step: 2, tex: '1.2 \\cdot \\tfrac16 = 0.2' },
              { step: 3, tex: 't = \\dfrac{1}{0.2} = 5', tone: 'good' },
              {
                step: 5,
                node: (
                  <span className="vz-wrong">
                    <Tex>6 \cdot 0.8 = 4.8</Tex>
                  </span>
                ),
                tone: 'bad',
              },
              { step: 6, tex: '6 \\cdot \\dfrac{1}{1.2} = 6 \\cdot \\dfrac56 = 5', tone: 'good' },
            ]}
          />
          {step >= 3 && (
            <div className="wd-wide" style={{ maxWidth: 520 }}>
              <DurationBars
                max={7}
                rows={[
                  { label: 'לפני', value: 6, text: '6 שעות' },
                  { label: 'אחרי', value: 5, text: '5 שעות', tone: 'good' },
                  { label: '×0.8', value: 4.8, text: '4.8 ✗', tone: 'bad', wrong: true, show: step === 5 },
                ]}
              />
            </div>
          )}
          <Tag show={step === 4} tone="warn">
            הספק גדל ב-20% ≠ הזמן קטן ב-20%
          </Tag>
          <Tag show={step >= 7}>אחוזים מ-7ב, בתוך שאלת הספק</Tag>
        </div>
      ),
    },
    {
      at: 'אחת: לחבר זמנים',
      title: 'טעויות נפוצות',
      steps: ['שתיים: סימון הפוך', 'שלוש: לפסול רק פתרון שלילי', 'ארבע: לענות בהספק'],
      render: ({ step }) => (
        <div className="wd-pitfalls">
          <Pitfall show current={step === 0} wrong="לחבר זמנים או לעשות ממוצע" right="מחברים הספקים; ביחד מהר מהמהיר" />
          <Pitfall
            show={step >= 1}
            current={step === 1}
            wrong={
              <span>
                „מהר יותר” ← <Tex>x + 5</Tex>
              </span>
            }
            right={
              <span>
                פחות זמן ← <Tex>x - 5</Tex>
              </span>
            }
          />
          <Pitfall
            show={step >= 2}
            current={step === 2}
            wrong="פוסלים רק x שלילי"
            right={
              <span>
                בודקים גם את <Tex>x - 5</Tex>, עם נימוק
              </span>
            }
          />
          <Pitfall show={step >= 3} current={step === 3} wrong="„התשובה: 0.2”" right="הזמן: 5 שעות" />
        </div>
      ),
    },
    {
      at: 'כן, חמש: אם נתון',
      title: 'חמש: יחידות',
      render: () => (
        <div className="vz-center">
          <Pitfall show current wrong="90 ו-2 באותה משוואה" right="ממירים לאותה יחידה" />
          <Chips items={['A: 90 דק׳ = 1.5 שעות', 'B: 2 שעות']} tone="key" />
          <Tex>{'\\dfrac{1}{1.5},\\quad \\dfrac{1}{2}'}</Tex>
          <p className="vz-note">ורק אז כותבים הספקים</p>
        </div>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['הספק הוא עבודה ליחידת זמן', 'מי שמסיים ב-t שעות', 'בעבודה משותפת ההספקים', 'כשמישהו מצטרף או עוזב', 'נותן משוואה עם שברים', 'ובזה סיימנו את פרק 7'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard show={step >= 1} title="העבודה כולה = 1" current={step === 1}>
              <span className="vz-small">עבודה = הספק × זמן</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="מזמן להספק" current={step === 2}>
              <Tex>{'t \\;\\Rightarrow\\; \\tfrac{1}{t}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} title="ביחד: מחברים" current={step === 3}>
              <Tex>{'\\tfrac16 + \\tfrac13 = \\tfrac12'}</Tex>
              <span className="vz-small">מרוקן ← במינוס</span>
            </InfoCard>
            <InfoCard show={step >= 4} title="מצטרף או עוזב" current={step === 4}>
              <span className="vz-small">שלבים, ועוקבים אחרי כמות העבודה</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 5} tone="good">
            „מהר יותר” ← ריבועית; פוסלים זמן שלילי, עם נימוק
          </Tag>
          <Tag show={step >= 6}>סוף פרק 7 · שאלות מילוליות</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
