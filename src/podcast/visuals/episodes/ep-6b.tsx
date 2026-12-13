import type { ReactNode } from 'react';
import { Cards, InfoCard, Ledger, Question, Reveal, Split, Tag, Tex, ramp } from '../kit';
import { Plot, type PlotCurve } from '../plot';
import { RecipeStrip, SignTable, tangentAt } from '../widgets/complex-calc';
import type { EpisodeVisuals } from '../types';

/* 6ב · חקירת פונקציות. Each scene starts on the caption sentence in `at`. */

const cubic = (x: number) => x * x * x - 3 * x * x - 9 * x + 5;
const frac = (x: number) => (x * x) / (x - 1);
const rootFn = (x: number) => x * Math.sqrt(Math.max(0, 4 - x * x));

/** Three coloured pieces of one curve, shown one by one (up, down, up…). */
function pieces(f: (x: number) => number, cuts: number[], tones: Array<'good' | 'bad'>, shown: number): PlotCurve[] {
  return tones.map((tone, index) => ({ f, domain: [cuts[index], cuts[index + 1]] as [number, number], tone, width: 4, show: index < shown }));
}

/** The plot of x³ − 3x² − 9x + 5 used by two scenes. */
function CubicPlot({ shown, max, min, inflection, ariaLabel }: { shown: number; max: boolean; min: boolean; inflection?: boolean; ariaLabel: string }) {
  return (
    <Plot
      ariaLabel={ariaLabel}
      x={[-3, 5.4]}
      y={[-26, 15]}
      width={440}
      height={380}
      size={24}
      ticks={{ x: [-1, 1, 3], y: [10, -10, -20] }}
      curves={[{ f: cubic, domain: [-2.9, 5.05], tone: 'muted', width: 2.5 }, ...pieces(cubic, [-2.9, -1, 3, 5.05], ['good', 'bad', 'good'], shown)]}
      segments={[{ from: [-1, 10], to: [3, -22], tone: 'muted', dashed: true, show: inflection === true }]}
      points={[
        { at: [-1, 10], label: '(−1, 10)', place: 'ne', tone: 'primary', show: max },
        { at: [3, -22], label: '(3, −22)', place: 'e', tone: 'primary', show: min },
        { at: [1, -6], label: '(1, −6)', place: 'e', tone: 'accent', show: inflection === true },
      ]}
    />
  );
}

/** The plot of x²/(x − 1) used by three scenes. */
function FracPlot({ shown = 0, asymptote = true, ariaLabel, max = false, min = false, local = false, branches = false }: { shown?: number; asymptote?: boolean; ariaLabel: string; max?: boolean; min?: boolean; local?: boolean; branches?: boolean }) {
  const left: [number, number] = [-4, 0.9];
  const right: [number, number] = [1.11, 6];
  const colored = shown > 0;
  return (
    <Plot
      ariaLabel={ariaLabel}
      x={[-4, 6]}
      y={[-8, 12]}
      width={440}
      height={380}
      size={24}
      ticks={{ x: [1, 2], y: [4] }}
      curves={[
        { f: frac, domain: left, tone: colored ? 'muted' : branches ? 'accent' : 'primary', width: colored ? 2.5 : 3 },
        { f: frac, domain: right, tone: colored ? 'muted' : branches ? 'good' : 'primary', width: colored ? 2.5 : 3 },
        ...(colored ? pieces(frac, [-4, 0, 0.9], ['good', 'bad'], Math.min(2, shown)) : []),
        ...(colored ? pieces(frac, [1.11, 2, 6], ['bad', 'good'], Math.max(0, Math.min(2, shown - 2))) : []),
      ]}
      segments={[
        { from: [1, -8], to: [1, 12], tone: 'muted', dashed: true, show: asymptote },
        { from: [-4, 0], to: [6, 0], tone: 'primary', dashed: true, show: local },
        { from: [-4, 4], to: [6, 4], tone: 'good', dashed: true, show: local },
      ]}
      polygons={[
        { points: [[-0.8, -2], [0.6, -2], [0.6, 1.6], [-0.8, 1.6]], tone: 'primary', fill: true, dashed: true, show: local },
        { points: [[1.3, 2.4], [3.2, 2.4], [3.2, 6], [1.3, 6]], tone: 'good', fill: true, dashed: true, show: local },
      ]}
      points={[
        { at: [0, 0], label: 'max (0, 0)', place: 'nw', tone: 'primary', show: max },
        { at: [2, 4], label: 'min (2, 4)', place: 'se', tone: 'good', show: min },
      ]}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'כן, והחדשות הטובה',
      title: 'מתכון אחד',
      steps: ['ששה שלבים, באותו סדר', 'מה שמשתנה הוא רק הפרטים'],
      render: ({ step, stepTime, reduced }) => {
        const shown = step < 1 ? 0 : step > 1 || reduced ? 6 : Math.min(6, 1 + Math.floor(stepTime / 0.45));
        return (
          <div className="vz-center">
            <Tag>תמיד אותו מתכון</Tag>
            <RecipeStrip shown={shown} />
            <Reveal show={step >= 2}>
              <Tag tone="good">פולינום, שבר, שורש: משתנים רק הפרטים</Tag>
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'שואלים: איפה אסור להציב?',
      title: '1 · תחום הגדרה',
      steps: ['בפולינום אין בעיה', 'בשבר, המכנה לא אפס', 'בשורש ריבועי', 'ובלוגריתם', 'ולמה זה השלב הראשון?', 'נקודת קיצון מחוץ לתחום'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={4}>
            <InfoCard show={step >= 1} title="פולינום" current={step === 1}>
              <span>כל x</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="שבר" current={step === 2}>
              <span>
                מכנה <Tex>{'\\ne 0'}</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 3} title="שורש" current={step === 3}>
              <span>
                בפנים <Tex>{'\\ge 0'}</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 4} title="לוגריתם" current={step === 4}>
              <span>
                בפנים <Tex>{'> 0'}</Tex>
              </span>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 5}>
            <Tag>כל מה שנמצא אחר כך חייב להיות בתוך התחום</Tag>
          </Reveal>
          <Reveal show={step >= 6}>
            <Tag tone="bad">קיצון מחוץ לתחום פשוט לא קיים</Tag>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'עם ציר y: מציבים x שווה אפס',
      title: '2 · חיתוך עם הצירים',
      steps: ['עם ציר x: פותרים', 'בשבר, זה אומר שהמונה אפס'],
      render: ({ step }) => {
        const f = (x: number) => (x * x - 4) / (x * x + 2);
        return (
          <Split
            visual={
              <Plot
                ariaLabel="הגרף חותך את ציר y ב-מינוס 2 ואת ציר x ב-מינוס 2 וב-2"
                x={[-5.5, 5.5]}
                y={[-2.6, 1.8]}
                width={440}
                height={330}
                size={24}
                ticks={{ x: [], y: [] }}
                curves={[{ f, domain: [-5.4, 5.4], tone: 'primary', width: 3 }]}
                points={[
                  { at: [0, -2], label: '(0, −2)', place: 'se', tone: 'accent' },
                  { at: [-2, 0], label: '(−2, 0)', place: 'nw', tone: 'good', show: step >= 1 },
                  { at: [2, 0], label: '(2, 0)', place: 'ne', tone: 'good', show: step >= 1 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: 'f(x) = \\dfrac{x^2 - 4}{x^2 + 2}' },
                { step: 0, node: <span>ציר y: <Tex>x = 0</Tex> (אם 0 בתחום)</span> },
                { step: 1, node: <span>ציר x: פותרים <Tex>f(x) = 0</Tex></span> },
                { step: 2, node: <span>בשבר: המונה אפס, <Tex>{'x = \\pm 2'}</Tex></span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'מה זו אסימפטוטה?',
      title: '3 · אסימפטוטות',
      steps: ['קו שהגרף מתקרב', 'אנכית: ב-x שמאפס', 'שם הפונקציה בורחת', 'ואופקית: מה קורה'],
      render: ({ step, stepTime, reduced }) => {
        const f = (x: number) => 1 / (x - 2) + 1;
        const up = step === 3 ? ramp(stepTime, 1.6, 0.2, reduced) : 0;
        const out = step === 4 ? ramp(stepTime, 1.6, 0.2, reduced) : 0;
        const upX = 3.5 - 1.3 * up;
        const outX = 3.5 + 3.2 * out;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="אסימפטוטה אנכית x שווה 2 ואופקית y שווה 1"
                x={[-3, 7]}
                y={[-4, 6]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [2], y: [1] }}
                curves={[
                  { f, domain: [-3, 1.75], tone: 'primary', width: 3 },
                  { f, domain: [2.2, 7], tone: 'primary', width: 3 },
                ]}
                segments={[
                  { from: [2, -4], to: [2, 6], tone: 'bad', dashed: true, width: 2.5, show: step >= 2 },
                  { from: [-3, 1], to: [7, 1], tone: 'accent', dashed: true, width: 2.5, show: step >= 4 },
                ]}
                points={[
                  { at: [upX, f(upX)], tone: 'bad', show: step === 3 },
                  { at: [outX, f(outX)], tone: 'accent', show: step === 4 },
                ]}
                labels={[
                  { at: [2.2, 5.3], text: 'x = 2', tone: 'bad', anchor: 'start', bold: true, show: step >= 2 },
                  { at: [-2.8, 1.5], text: 'y = 1', tone: 'accent', anchor: 'start', bold: true, show: step >= 4 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>קו שהגרף מתקרב אליו בלי סוף</span> },
                { step: 2, node: <span>אנכית: המכנה אפס (והמונה לא)</span>, tone: 'bad' },
                { step: 3, node: <span>שם f בורחת ל-<Tex>{'\\pm\\infty'}</Tex></span> },
                { step: 4, node: <span>אופקית: מה קורה כש-<Tex>{'x \\to \\pm\\infty'}</Tex></span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואיך מוצאים אופקית בשבר?',
      title: 'אסימפטוטה אופקית בשבר',
      steps: ['משווים חזקות', 'אם החזקה במונה קטנה', 'אם הן שוות', 'למשל 6x בריבוע', 'ואם החזקה במונה גדולה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tag show={step >= 1}>משווים את החזקה הגבוהה במונה ובמכנה</Tag>
          <Cards columns={3}>
            <InfoCard show={step >= 2} title="מונה קטנה" current={step === 2}>
              <Tex>y = 0</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} title="שוות" current={step === 3 || step === 4}>
              <span>
                <span>מנת המקדמים הראשיים</span>
                <Reveal show={step >= 4}>
                  <Tex>{'\\dfrac{6x^2}{2x^2 + 1} \\to y = 3'}</Tex>
                </Reveal>
              </span>
            </InfoCard>
            <InfoCard show={step >= 5} title="מונה גדולה" current={step === 5} tone="bad">
              <span>אין אופקית</span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'ומה אם גם המונה מתאפס?',
      title: 'חור בגרף',
      steps: ['אז מצמצמים את השבר', 'אם הגורם מתקזז'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="הגרף של x ועוד 1 עם חור בנקודה 1, 2"
              x={[-2.5, 3.5]}
              y={[-1.5, 4.5]}
              width={440}
              height={380}
              size={24}
              ticks={{ x: [1], y: [2] }}
              curves={[{ f: (x) => x + 1, domain: [-2.4, 3.4], tone: 'primary', width: 3 }]}
              points={[{ at: [1, 2], hollow: true, r: 8, tone: 'bad', label: '(1, 2)', place: 'se', show: step >= 2 }]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: 'f(x) = \\dfrac{x^2 - 1}{x - 1}' },
              { step: 1, tex: '= \\dfrac{(x - 1)(x + 1)}{x - 1}' },
              { step: 1, tex: '= x + 1,\\quad x \\ne 1', tone: 'key' },
              { step: 2, node: <span>אין אסימפטוטה ב-<Tex>x = 1</Tex>, רק נקודה חסרה</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'גוזרים, משווים את הנגזרת לאפס',
      title: '4 · נגזרת וטבלת סימנים',
      steps: ['אבל זה לא מספיק', 'צריך טבלת סימנים'],
      render: ({ step, stepTime, reduced }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            lines={[
              { step: 0, node: <span><Tex>{"f'(x) = 0"}</Tex> ← נקודות חשודות</span> },
              { step: 1, node: <span>זה לא מספיק</span>, tone: 'bad' },
              { step: 2, node: <span>על הציר: החשודות וגם הנקודות שמחוץ לתחום</span>, tone: 'key' },
            ]}
          />
          <Reveal show={step >= 2}>
            <SignTable
              points={[{ tex: 'x_1' }, { tex: 'x_2', kind: 'gap' }, { tex: 'x_3' }]}
              signs={['+', '-', '-', '+']}
              shown={step < 2 ? 0 : reduced ? 4 : Math.min(4, 1 + stepTime / 1.3)}
            />
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ואיך מזהים מקסימום?',
      title: 'מקסימום, מינימום, או כלום',
      steps: ['הנגזרת עוברת מפלוס למינוס', 'מינימום: ממינוס לפלוס', 'ואם הסימן לא מתחלף', 'כמו x בשלישית בנקודה אפס'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="פסגה: פלוס ואז מינוס. עמק: מינוס ואז פלוס. x בשלישית: פלוס ופלוס, בלי קיצון"
              x={[-6.2, 6.2]}
              y={[-2.2, 2.2]}
              axes={false}
              width={460}
              height={300}
              size={24}
              curves={[
                { f: (x) => 1 - (x + 4) * (x + 4), domain: [-5.25, -2.75], tone: 'primary', width: 4, show: step >= 1 },
                { f: (x) => x * x - 1, domain: [-1.25, 1.25], tone: 'primary', width: 4, show: step >= 2 },
                { f: (x) => Math.pow(x - 4, 3), domain: [2.8, 5.2], tone: 'bad', width: 4, show: step >= 3 },
              ]}
              points={[
                { at: [-4, 1], tone: 'good', show: step >= 1 },
                { at: [0, -1], tone: 'good', show: step >= 2 },
                { at: [4, 0], tone: 'bad', hollow: true, show: step >= 3 },
              ]}
              labels={[
                { at: [-4, 1.75], text: '+  |  −', bold: true, show: step >= 1 },
                { at: [0, 1.75], text: '−  |  +', bold: true, show: step >= 2 },
                { at: [4, 1.75], text: '+  |  +', bold: true, tone: 'bad', show: step >= 3 },
                { at: [-4, -1.4], text: 'מקסימום', tone: 'good', bold: true, show: step >= 1 },
                { at: [0, -1.75], text: 'מינימום', tone: 'good', bold: true, show: step >= 2 },
                { at: [4.2, -1.9], text: 'לא קיצון', tone: 'bad', bold: true, show: step >= 3 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span><Tex>{'+ \\to -'}</Tex>: מקסימום, פסגת הר</span>, tone: 'good' },
              { step: 2, node: <span><Tex>{'- \\to +'}</Tex>: מינימום, תחתית עמק</span>, tone: 'good' },
              { step: 3, node: <span>אין החלפת סימן: לא קיצון</span>, tone: 'bad' },
              { step: 4, tex: "(x^3)' = 3x^2 \\ge 0" },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'והנגזרת השנייה?',
      title: '5 · נגזרת שנייה',
      steps: ['היא מספרת לאן הגרף', 'אם הנגזרת השנייה חיובית', 'אם שלילית, קעור כלפי מטה', 'נקודת פיתול היא המקום', 'ויש לה עוד שימוש: בדיקת סוג קיצון.', 'אם הנגזרת הראשונה אפס והשנייה שלילית', 'אם השנייה חיובית, מינימום'],
      render: ({ step }) => {
        const f = (x: number) => (x * x * x) / 3 - x;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="משמאל קעור כלפי מטה, מימין קעור כלפי מעלה, ופיתול בראשית"
                x={[-2.5, 2.5]}
                y={[-1.7, 1.7]}
                width={440}
                height={330}
                size={24}
                ticks={{ x: [-1, 1], y: [] }}
                curves={[
                  { f, domain: [-2.2, 2.2], tone: 'primary', width: 3 },
                  { f, domain: [0, 2.2], tone: 'good', width: 5, show: step >= 2 },
                  { f, domain: [-2.2, 0], tone: 'bad', width: 5, show: step >= 3 },
                ]}
                points={[
                  { at: [0, 0], tone: 'accent', label: 'פיתול', place: 'ne', show: step >= 4, r: 8 },
                  { at: [-1, 2 / 3], tone: 'bad', label: 'max', place: 'n', show: step >= 6 },
                  { at: [1, -2 / 3], tone: 'good', label: 'min', place: 's', show: step >= 7 },
                ]}
                labels={[
                  { at: [1.55, 1.35], text: 'קערה', tone: 'good', bold: true, show: step >= 2 },
                  { at: [-1.55, -1.45], text: 'כיפה', tone: 'bad', bold: true, show: step >= 3 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>לאן הגרף מתעקל</span> },
                { step: 2, node: <span><Tex>{"f'' > 0"}</Tex>: קעור כלפי מעלה</span>, tone: 'good' },
                { step: 3, node: <span><Tex>{"f'' < 0"}</Tex>: קעור כלפי מטה</span>, tone: 'bad' },
                { step: 4, node: <span>פיתול: <Tex>{"f''"}</Tex> מחליפה סימן</span>, tone: 'key' },
                { step: 5, node: <span>ועוד שימוש: סוג הקיצון</span> },
                { step: 6, node: <span><Tex>{"f' = 0,\\ f'' < 0"}</Tex> ← מקסימום</span>, tone: 'bad' },
                { step: 7, node: <span><Tex>{"f' = 0,\\ f'' > 0"}</Tex> ← מינימום</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'מסמנים את כל הנקודות שמצאנו',
      title: '6 · סרטוט',
      steps: ['הסרטוט צריך להתאים', 'אם יש סתירה'],
      render: ({ step, stepTime, reduced }) => {
        const f = (x: number) => (x * x) / (x * x - 4);
        const draw = step < 1 ? 0 : step === 1 ? ramp(stepTime, 1.8, 0.2, reduced) : 1;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="סרטוט: אסימפטוטות מקווקוות, נקודת קיצון, ואז העקומה"
                x={[-6, 6]}
                y={[-4, 5]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [-2, 2], y: [1] }}
                segments={[
                  { from: [-2, -4], to: [-2, 5], tone: 'muted', dashed: true, width: 2.5 },
                  { from: [2, -4], to: [2, 5], tone: 'muted', dashed: true, width: 2.5 },
                  { from: [-6, 1], to: [6, 1], tone: 'muted', dashed: true, width: 2.5 },
                ]}
                curves={[
                  { f, domain: [-6, -2.25], tone: 'primary', width: 3, progress: draw },
                  { f, domain: [-1.75, 1.75], tone: 'primary', width: 3, progress: draw },
                  { f, domain: [2.25, 6], tone: 'primary', width: 3, progress: draw },
                ]}
                points={[{ at: [0, 0], tone: 'accent', label: 'max', place: 'n' }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>נקודות, ואסימפטוטות בקו מקווקו</span> },
                { step: 1, node: <span>מחברים לפי העלייה והירידה</span>, tone: 'key' },
                { step: 2, node: <span>סתירה ← טעות באחד השלבים</span>, tone: 'bad' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'f של x שווה x בשלישית פחות 3x בריבוע',
      title: 'דוגמה: פולינום',
      steps: ['הנגזרת: 3x בריבוע', 'נקודות חשודות: מינוס 1 ו-3', 'טבלת סימנים: קטן ממינוס 1', 'בין מינוס 1 ל-3 שלילית', 'מעל 3 חיובית', 'אז במינוס 1 מקסימום', 'וב-3 מינימום'],
      render: ({ step }) => (
        <Split
          visual={<CubicPlot ariaLabel="הגרף עולה עד מינוס 1, יורד עד 3, ועולה שוב" shown={Math.max(0, step - 2)} max={step >= 6} min={step >= 7} />}
        >
          <Ledger
            step={step}
            keep={2}
            lines={[
              { step: 0, tex: 'f(x) = x^3 - 3x^2 - 9x + 5' },
              { step: 1, tex: "f'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)" },
              { step: 2, tex: 'x = -1,\\quad x = 3', tone: 'key' },
              { step: 6, node: <span>מקסימום <Tex>{'(-1,\\ 10)'}</Tex></span>, tone: 'good' },
              { step: 7, node: <span>מינימום <Tex>{'(3,\\ -22)'}</Tex></span>, tone: 'good' },
            ]}
          />
          <Reveal show={step >= 2}>
            <SignTable
              compact
              points={[
                { tex: '-1', mark: step >= 6 ? 'max' : undefined },
                { tex: '3', mark: step >= 7 ? 'min' : undefined },
              ]}
              signs={['+', '-', '+']}
              shown={Math.max(0, step - 2)}
            />
          </Reveal>
        </Split>
      ),
    },
    {
      at: 'ונקודת פיתול: הנגזרת השנייה',
      title: 'פיתול בדיוק באמצע',
      steps: ['f של 1 שווה מינוס 6', 'שים לב שנקודת הפיתול', 'בפולינום ממעלה שלישית'],
      render: ({ step }) => (
        <Split visual={<CubicPlot ariaLabel="נקודת הפיתול 1, מינוס 6 באמצע בין שתי נקודות הקיצון" shown={3} max min inflection={step >= 1} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: "f''(x) = 6x - 6 = 0 \\;\\Rightarrow\\; x = 1" },
              { step: 1, tex: 'f(1) = -6', tone: 'key' },
              { step: 2, tex: '\\tfrac{-1 + 3}{2} = 1,\\quad \\tfrac{10 + (-22)}{2} = -6' },
              { step: 3, node: <span>בפולינום ממעלה 3: תמיד באמצע</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'f של x שווה x בריבוע חלקי x פחות 1.',
      title: 'דוגמה: שבר',
      steps: ['תחום: x שונה מ-1', 'אסימפטוטה אנכית: x שווה 1', 'אסימפטוטה אופקית אין', 'והנגזרת לפי כלל המנה', 'במונה יוצא x בריבוע'],
      render: ({ step }) => (
        <Split visual={<FracPlot ariaLabel="הגרף של x בריבוע חלקי x פחות 1 עם אסימפטוטה אנכית x שווה 1" asymptote={step >= 2} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'f(x) = \\dfrac{x^2}{x - 1}' },
              { step: 1, tex: 'x \\ne 1' },
              { step: 2, node: <span>אנכית: <Tex>x = 1</Tex></span> },
              { step: 3, node: <span>אופקית: אין, המונה ממעלה גבוהה יותר</span> },
              { step: 4, tex: "f'(x) = \\dfrac{2x(x - 1) - x^2}{(x - 1)^2}" },
              { step: 5, tex: '= \\dfrac{x^2 - 2x}{(x - 1)^2} = \\dfrac{x(x - 2)}{(x - 1)^2}', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'נקודות חשודות: 0 ו-2.',
      title: 'הטבלה של השבר',
      steps: ['המכנה תמיד חיובי', 'קטן מ-0: חיובי', 'בין 0 ל-1 ובין 1 ל-2', 'מעל 2: חיובי', 'אז מקסימום ב-0, 0'],
      render: ({ step }) => {
        const shown = step < 2 ? 0 : step === 2 ? 1 : step === 3 ? 3 : 4;
        return (
          <Split visual={<FracPlot ariaLabel="עולה עד 0, יורדת עד 2 מעבר לאסימפטוטה, ועולה שוב" shown={shown} max={step >= 5} min={step >= 5} />}>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 0, tex: 'x = 0,\\quad x = 2' },
                { step: 1, node: <span><Tex>{'(x-1)^2 > 0'}</Tex> ← הסימן לפי המונה</span> },
                { step: 5, node: <span>מקסימום <Tex>(0,\ 0)</Tex>, מינימום <Tex>(2,\ 4)</Tex></span>, tone: 'good' },
              ]}
            />
            <SignTable
              compact
              points={[
                { tex: '0', mark: step >= 5 ? 'max' : undefined },
                { tex: '1', kind: 'gap' },
                { tex: '2', mark: step >= 5 ? 'min' : undefined },
              ]}
              signs={['+', '-', '-', '+']}
              shown={shown}
            />
          </Split>
        );
      },
    },
    {
      at: 'רגע. המקסימום נמוך מהמינימום?',
      title: 'קיצון הוא מקומי',
      steps: ['כן! וזה לא טעות.', 'המקסימום והמינימום נמצאים', 'נקודת קיצון היא מקומית'],
      render: ({ step }) => (
        <Split visual={<FracPlot ariaLabel="המקסימום 0 נמוך מהמינימום 4, כי הם בענפים שונים" max min branches={step >= 2} local={step >= 3} />}>
          {step < 1 && <Question>מקסימום 0, מינימום 4?</Question>}
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>כן, וזה לא טעות</span>, tone: 'good' },
              { step: 2, node: <span>שני ענפים, משני צדי האסימפטוטה</span> },
              { step: 3, node: <span>קיצון = הכי גבוה או נמוך בסביבה שלו, לא בכל הגרף</span>, tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'f של x שווה x כפול שורש',
      title: 'דוגמה: שורש',
      steps: ['תחום: 4 פחות x בריבוע', 'הנגזרת, אחרי כלל מכפלה', 'מתאפסת ב-x שווה פלוס-מינוס', 'מקסימום בשורש 2', 'מינימום במינוס שורש 2'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="הגרף של x כפול שורש 4 פחות x בריבוע, בין מינוס 2 ל-2"
              x={[-2.8, 2.8]}
              y={[-2.7, 2.7]}
              width={440}
              height={380}
              size={24}
              ticks={{ x: [-2, 2], y: [-2, 2] }}
              polygons={[{ points: [[-2, -2.7], [2, -2.7], [2, 2.7], [-2, 2.7]], tone: 'accent', fill: true, width: 0, show: step >= 1 }]}
              curves={[{ f: rootFn, domain: [-2, 2], tone: 'primary', width: 3 }]}
              points={[
                { at: [Math.SQRT2, 2], label: '(√2, 2)', place: 'ne', tone: 'good', show: step >= 4 },
                { at: [-Math.SQRT2, -2], label: '(−√2, −2)', place: 'sw', tone: 'good', show: step >= 5 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: 'f(x) = x\\sqrt{4 - x^2}' },
              { step: 1, tex: '4 - x^2 \\ge 0 \\;\\Rightarrow\\; -2 \\le x \\le 2' },
              { step: 2, tex: "f'(x) = \\dfrac{4 - 2x^2}{\\sqrt{4 - x^2}}" },
              { step: 3, tex: 'x = \\pm\\sqrt2', tone: 'key' },
              { step: 4, node: <span>מקסימום <Tex>{'(\\sqrt2,\\ 2)'}</Tex></span>, tone: 'good' },
              { step: 5, node: <span>מינימום <Tex>{'(-\\sqrt2,\\ -2)'}</Tex></span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומה קורה בקצוות, במינוס 2 וב-2?',
      title: 'קיצון בקצה',
      steps: ['אלה נקודות קצה', 'במינוס 2 הערך הוא אפס', 'וב-2 הפונקציה מגיעה', 'בבגרות מצפים'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="בקצוות: מקסימום קצה במינוס 2, מינימום קצה ב-2"
              x={[-2.8, 2.8]}
              y={[-2.7, 2.7]}
              width={440}
              height={380}
              size={24}
              ticks={{ x: [-2, 2], y: [] }}
              curves={[
                { f: rootFn, domain: [-2, 2], tone: 'primary', width: 3 },
                { f: rootFn, domain: [-2, -1.6], tone: 'bad', width: 5, show: step >= 2 },
                { f: rootFn, domain: [1.6, 2], tone: 'bad', width: 5, show: step >= 3 },
              ]}
              points={[
                { at: [Math.SQRT2, 2], tone: 'muted' },
                { at: [-Math.SQRT2, -2], tone: 'muted' },
                { at: [-2, 0], tone: 'accent', r: 8, show: step >= 1 },
                { at: [2, 0], tone: 'accent', r: 8, show: step >= 1 },
              ]}
              labels={[
                { at: [-1.95, 0.45], text: 'מקסימום קצה', tone: 'accent', anchor: 'start', bold: true, size: 22, show: step >= 2 },
                { at: [1.95, -0.7], text: 'מינימום קצה', tone: 'accent', anchor: 'end', bold: true, size: 22, show: step >= 3 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>נקודות קצה של תחום סגור: גם הן קיצון</span>, tone: 'key' },
              { step: 2, node: <span><Tex>f(-2) = 0</Tex>, ומשם יורדת ← מקסימום</span> },
              { step: 3, node: <span><Tex>f(2) = 0</Tex>, מגיעה בירידה ← מינימום</span> },
              { step: 4, node: <span>בבגרות: כותבים גם אותן</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומה עם פונקציות עם פרמטר',
      title: 'פרמטרים a ו-b',
      steps: ['כל נתון בשאלה', 'לפונקציה יש קיצון בנקודה 1, 2', 'ניקח x בשלישית', 'מקבלים: 1 ועוד a ועוד b', 'מחסירים: 2 ועוד a', 'ואחרי שמוצאים את הפרמטרים'],
      render: ({ step, stepTime, reduced }) => {
        const f = (x: number) => x * x * x - 4 * x * x + 5 * x;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="x בשלישית פחות 4x בריבוע ועוד 5x, עם מקסימום בנקודה 1, 2"
                x={[-0.6, 3.2]}
                y={[-1.4, 4.8]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [1], y: [2] }}
                curves={[{ f, domain: [-0.15, 2.75], tone: 'primary', width: 3, show: step >= 6, progress: step === 6 ? ramp(stepTime, 1.4, 0.2, reduced) : 1 }]}
                segments={[{ from: [0.55, 2], to: [1.45, 2], tone: 'accent', width: 4, show: step >= 2 }]}
                points={[{ at: [1, 2], label: '(1, 2)', place: 'n', tone: 'accent', show: step >= 2 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>כל נתון ← משוואה</span> },
                { step: 2, tex: "f(1) = 2,\\quad f'(1) = 0", tone: 'key' },
                { step: 3, tex: 'f(x) = x^3 + ax^2 + bx' },
                { step: 4, tex: '1 + a + b = 2,\\quad 3 + 2a + b = 0' },
                { step: 5, tex: '2 + a = -2 \\;\\Rightarrow\\; a = -4,\\ b = 5', tone: 'good' },
                { step: 6, node: <span>ובודקים בטבלה שבאמת יש שם קיצון</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה עם שאלות שנותנות את הגרף של הנגזרת',
      title: "גרף של f′",
      steps: ['הכללים: איפה שגרף הנגזרת מעל', 'מתחת לציר, יורדת', 'איפה שגרף הנגזרת חוצה', 'ואיפה שלגרף הנגזרת יש קיצון'],
      render: ({ step }) => {
        const fp = (x: number) => x * x - 1;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="גרף הנגזרת x בריבוע פחות 1: מעל הציר f עולה, מתחת יורדת"
                x={[-2.5, 2.5]}
                y={[-1.7, 3.8]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [-1, 1], y: [] }}
                areas={[
                  { f: fp, from: -2.15, to: -1, tone: 'good', show: step >= 1 },
                  { f: fp, from: 1, to: 2.15, tone: 'good', show: step >= 1 },
                  { f: fp, from: -1, to: 1, tone: 'bad', show: step >= 2 },
                ]}
                curves={[{ f: fp, domain: [-2.15, 2.15], tone: 'primary', width: 3, label: { text: "f′", at: 2.0, dx: 18, dy: 0 } }]}
                points={[
                  { at: [-1, 0], tone: 'accent', label: 'max', place: 'nw', show: step >= 3 },
                  { at: [1, 0], tone: 'accent', label: 'min', place: 'ne', show: step >= 3 },
                  { at: [0, -1], tone: 'blue', label: 'פיתול', place: 's', show: step >= 4 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>מעל הציר ← f עולה</span>, tone: 'good' },
                { step: 2, node: <span>מתחת לציר ← f יורדת</span>, tone: 'bad' },
                { step: 3, node: <span>חוצה את הציר ← קיצון של f</span>, tone: 'key' },
                { step: 4, node: <span>קיצון של <Tex>{"f'"}</Tex> ← פיתול של f</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'כלומר הגובה של גרף הנגזרת',
      title: 'המלכודת',
      steps: ['בדיוק. זו המלכודת', 'נקודת מקסימום של גרף הנגזרת'],
      render: ({ step, stepTime, reduced }) => {
        const fp = (x: number) => 2 - x * x;
        const f = (x: number) => 2 * x - (x * x * x) / 3;
        const show = step < 2 ? 0 : ramp(stepTime, 1.2, 0.3, reduced);
        return (
          <Split
            visual={
              <Plot
                ariaLabel="המקסימום של גרף הנגזרת הוא המקום שבו הפונקציה עולה הכי מהר"
                x={[-2.5, 2.5]}
                y={[-2.6, 2.8]}
                width={440}
                height={380}
                size={24}
                ticks={{ x: [], y: [2] }}
                curves={[
                  { f: fp, domain: [-2.15, 2.15], tone: 'primary', width: 3, label: { text: "f′", at: -2.0, dx: -16, dy: 0 } },
                  { f, domain: [-2.45, 2.45], tone: 'accent', width: 3, dashed: true, show: step >= 2, progress: show, label: { text: 'f', at: 2.3, dx: 6, dy: -16 } },
                ]}
                segments={[tangentAt(f, 2, 0, 0.75, { tone: 'good', width: 4, show: step >= 2 && show > 0.9 })]}
                points={[
                  { at: [0, 2], tone: 'primary', label: 'max', place: 'n', show: step >= 2 },
                  { at: [0, 0], tone: 'good', show: step >= 2 && show > 0.9 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>רק הסימן של <Tex>{"f'"}</Tex> קובע, לא הגובה</span>, tone: 'key' },
                { step: 1, node: <span>המלכודת: לקרוא את גרף <Tex>{"f'"}</Tex> כאילו הוא f</span>, tone: 'bad' },
                { step: 2, node: <span>מקסימום של <Tex>{"f'"}</Tex> = המקום שבו f עולה הכי מהר</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אחת: לדלג על תחום ההגדרה.',
      title: 'חמש טעויות נפוצות',
      steps: ['שתיים: לקבוע קיצון', 'שלוש: לשכוח לשים בטבלה', 'ארבע: לתת רק את ה-x', 'חמש: לשכוח נקודות קיצון'],
      render: ({ step }) => {
        const mistakes: Array<{ wrong: ReactNode; right: ReactNode }> = [
          { wrong: <span>לדלג על התחום</span>, right: <span>תחום הגדרה קודם לכול</span> },
          { wrong: <span><Tex>{"f'(x) = 0"}</Tex> ולכן קיצון</span>, right: <span>רק אם הסימן מתחלף</span> },
          { wrong: <span>טבלה בלי נקודות מחוץ לתחום</span>, right: <span>גם אסימפטוטות וחורים</span> },
          { wrong: <span>מקסימום ב-<Tex>x = 0</Tex></span>, right: <span>מקסימום <Tex>(0,\ 0)</Tex></span> },
          { wrong: <span>לשכוח את הקצוות</span>, right: <span>בתחום סגור: גם קיצון קצה</span> },
        ];
        return (
          <Cards columns={3}>
            {mistakes.map((item, index) => (
              <InfoCard key={index} show={step >= index} current={step === index} title={<span className="cc-wrong">✗ {item.wrong}</span>}>
                <span className="cc-right">✓ {item.right}</span>
              </InfoCard>
            ))}
          </Cards>
        );
      },
    },
    {
      at: 'ששה שלבים: תחום',
      title: 'לסיכום',
      steps: ['קיצון דורש החלפת סימן', 'ובתת-פרק הבא'],
      render: ({ step, stepTime, reduced }) => {
        const active = step === 0 && !reduced ? Math.min(5, Math.floor(stepTime / 1.45)) : undefined;
        return (
          <div className="vz-center">
            <RecipeStrip active={active} />
            <Reveal show={step >= 1}>
              <Cards columns={2}>
                <InfoCard title="קיצון" tone="key">
                  <span>דורש החלפת סימן</span>
                </InfoCard>
                <InfoCard title="מקומי">
                  <span>הכי גבוה או נמוך בסביבה</span>
                </InfoCard>
              </Cards>
            </Reveal>
            <Reveal show={step >= 2}>
              <Tag>הבא: 6ג · פונקציות טריגונומטריות</Tag>
            </Reveal>
          </div>
        );
      },
    },
  ],
};

export default visuals;
