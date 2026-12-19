import { Cards, InfoCard, Ledger, Mistake, Question, Reveal, Split, Tag, Tex, ramp } from '../kit';
import { Plot, type PlotPoint, type PlotSegment } from '../plot';
import { angleArc, arrow, type XY } from '../widgets/complex-calc';
import type { EpisodeVisuals } from '../types';

/* 5א · מספרים מרוכבים: הצגה אלגברית ופעולות. Each scene starts on the caption sentence in `at`. */

const lerp = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** The four powers of i on the plane; the moving dot walks the cycle. */
function ICycle({ reached, walk, highlight }: { reached: number; walk?: number; highlight?: number }) {
  const spots: XY[] = [
    [0, 1],
    [-1, 0],
    [0, -1],
    [1, 0],
  ];
  const names = ['i', 'i² = −1', 'i³ = −i', 'i⁴ = 1'];
  const places: PlotPoint['place'][] = ['ne', 'nw', 'se', 'ne'];
  const points: PlotPoint[] = spots.map((at, index) => ({
    at,
    label: names[index],
    place: places[index],
    tone: highlight === index ? 'good' : 'primary',
    r: highlight === index ? 9 : 7,
    show: index < reached,
  }));
  let dot: XY | null = null;
  if (walk !== undefined) {
    const angle = 90 + 90 * walk;
    const t = (angle * Math.PI) / 180;
    dot = [Math.cos(t), Math.sin(t)];
  }
  return (
    <Plot
      ariaLabel="חזקות של i על המישור: i, מינוס 1, מינוס i, 1, וחוזר חלילה"
      x={[-2.3, 2.3]}
      y={[-1.5, 1.5]}
      equal
      width={420}
      height={360}
      size={26}
      circles={[{ center: [0, 0], r: 1, tone: 'muted', dashed: true }]}
      points={[...points, ...(dot ? [{ at: dot, tone: 'accent' as const, r: 6 }] : [])]}
      extra={(map) => (reached >= 2 ? angleArc(map, { from: 90, to: 90 + 90 * Math.min(3, reached - 1), radius: 46, tone: 'accent', size: 0 }) : null)}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'פתאום מרחיבים את עולם המספרים.',
      title: 'מספר חדש: i',
      steps: ['במספרים הממשיים באמת אין', 'אז ממציאים מספר חדש', 'והדבר המדהים הוא'],
      render: ({ step }) => (
        <div className="vz-center">
          {step < 2 && <Question>שורש של מספר שלילי?</Question>}
          <Ledger
            size="lg"
            step={step}
            lines={[
              { step: 1, node: <span><Tex>x^2 = -1</Tex>: אין פתרון ממשי</span>, tone: 'bad' },
              { step: 2, tex: 'i^2 = -1', tone: 'key' },
              { step: 3, node: <span>וכל חוקי האלגברה ממשיכים לעבוד</span>, tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'אז מה זה i בשלישית?',
      title: 'מחזור החזקות של i',
      steps: ['i בריבוע כפול i', 'ו-i ברביעית', 'משם הכול חוזר'],
      render: ({ step, stepTime, reduced }) => (
        <Split visual={<ICycle reached={step + 2} walk={step === 3 ? (reduced ? undefined : (stepTime * 1.2) % 4) : undefined} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: 'i^3 = \\;?' },
              { step: 1, tex: 'i^3 = i^2 \\cdot i = -i' },
              { step: 2, tex: 'i^4 = (-1)(-1) = 1' },
              { step: 3, tex: 'i,\\ -1,\\ -i,\\ 1,\\ i,\\ \\dots', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'אז אם שואלים מה זה i בחזקת 2027?',
      title: 'i בחזקת 2027',
      steps: ['מחלקים את 2027 ב-4', 'השארית היא 3'],
      render: ({ step }) => (
        <Split visual={<ICycle reached={4} highlight={step >= 2 ? 2 : undefined} />}>
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: 'i^{2027} = \\;?' },
              { step: 1, tex: '2027 = 4 \\cdot 506 + 3' },
              { step: 2, tex: 'i^{2027} = i^3 = -i', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'מספר מרוכב נכתב כ-z',
      title: 'z = a + bi',
      steps: ['a נקרא החלק הממשי', 'שים לב: b עצמו ממשי'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="vz-big">
            <Tex>{step >= 1 ? 'z = \\underbrace{a}_{\\operatorname{Re} z} + \\underbrace{b}_{\\operatorname{Im} z}\\,i' : 'z = a + bi'}</Tex>
          </p>
          <Reveal show={step >= 1}>
            <p className="vz-note">
              <Tex>{'a,\\ b \\in \\mathbb{R}'}</Tex> · a הוא החלק הממשי, b החלק המדומה
            </p>
          </Reveal>
          <Reveal show={step >= 2}>
            <Tag tone="warn">
              <Tex>{'\\operatorname{Im}(3 + 4i) = 4'}</Tex>, בלי ה-<Tex>i</Tex>
            </Tag>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ומה זה מדומה טהור',
      title: 'מדומה טהור וממשי',
      steps: ['מספר שהחלק הממשי שלו אפס', 'ומספר ממשי הוא', 'שאלה נפוצה'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="המספרים הממשיים על הציר האופקי, המדומים הטהורים על הציר האנכי"
              x={[-1.5, 5.5]}
              y={[-1.5, 4]}
              equal
              width={460}
              height={360}
              size={26}
              ticks={{ x: [1, 2, 3, 4, 5], y: [1, 2, 3] }}
              axisNames={{ x: 'Re', y: 'Im' }}
              segments={[
                { from: [0, -1.4], to: [0, 3.9], tone: 'accent', width: 6, show: step >= 1 },
                { from: [-1.4, 0], to: [5.4, 0], tone: 'primary', width: 6, show: step >= 2 },
              ]}
              points={[
                { at: [0, 3], label: '3i', place: 'e', tone: 'accent', show: step >= 1 },
                { at: [4, 0], label: '4', place: 'n', tone: 'primary', show: step >= 2 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>מדומה טהור: <Tex>{'\\operatorname{Re} z = 0'}</Tex>, כמו <Tex>3i</Tex></span>, tone: 'key' },
              { step: 2, node: <span>ממשי: <Tex>{'\\operatorname{Im} z = 0'}</Tex></span>, tone: 'key' },
              { step: 3, node: <span>״לאיזה פרמטר המספר ממשי?״ ← <Tex>{'\\operatorname{Im} z = 0'}</Tex></span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'איך מחברים?',
      title: 'חיבור',
      steps: ['ממשי עם ממשי', '2 ועוד 3i, ועוד 1 פחות 4i'],
      render: ({ step, stepTime, reduced }) => {
        const z1: XY = [2, 3];
        const sum: XY = [3, -1];
        const g = step < 2 ? 0 : ramp(stepTime, 1.1, 0.2, reduced);
        const s = step < 2 ? 0 : ramp(stepTime, 0.8, 1.5, reduced);
        const segments: PlotSegment[] = [
          arrow(z1, 'primary', { label: { text: '2+3i', t: 0.55, dx: -34, dy: 0 } }),
          { from: z1, to: lerp(z1, sum, g), tone: 'accent', arrow: g > 0.05, width: 3, show: g > 0, label: { text: '1−4i', t: 0.5, dx: 40, dy: 0 } },
          arrow(sum, 'good', { progress: s, show: s > 0, label: { text: '3−i', t: 0.6, dx: 0, dy: 26 } }),
        ];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="חיבור מרוכבים: מחברים את החצים זה אחרי זה"
                x={[-1, 4.6]}
                y={[-1.8, 3.7]}
                equal
                width={440}
                height={430}
                size={26}
                ticks={{ x: [1, 2, 3, 4], y: [-1, 1, 2, 3] }}
                axisNames={{ x: 'Re', y: 'Im' }}
                segments={segments}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>ממשי עם ממשי, מדומה עם מדומה</span>, tone: 'key' },
                { step: 2, tex: '(2+3i) + (1-4i) = 3 - i', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'וכפל?',
      title: 'כפל',
      steps: ['פותחים סוגריים כמו באלגברה', '2 ועוד 3i כפול 1 פחות 4i', 'ומינוס 12 i בריבוע', 'בסך הכול 14 פחות 5i'],
      render: ({ step }) => (
        <div className="vz-center">
          <Reveal show={step >= 1}>
            <Tag>
              פותחים סוגריים, ובסוף <Tex>{'i^2 \\to -1'}</Tex>
            </Tag>
          </Reveal>
          <Ledger
            size="lg"
            step={step}
            lines={[
              { step: 0, tex: '(2+3i)(1-4i) = \\;?' },
              { step: 2, tex: '= 2 - 8i + 3i - 12i^2' },
              { step: 3, tex: '-12i^2 = -12\\cdot(-1) = +12', tone: 'key' },
              { step: 4, tex: '= 14 - 5i', tone: 'good' },
            ]}
            keep={3}
          />
        </div>
      ),
    },
    {
      at: 'מה זה צמוד?',
      title: 'הצמוד',
      steps: ['הצמוד של a ועוד bi', 'מסמנים אותו בקו', 'ויש לו שתי תכונות', 'z ועוד הצמוד שלו שווה 2a', 'ו-z כפול הצמוד שלו'],
      render: ({ step, stepTime, reduced }) => {
        const flip = step < 1 ? 0 : step === 1 ? ramp(stepTime, 1.2, 0.3, reduced) : 1;
        const zbar: XY = [3, 2 - 4 * flip];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="הצמוד: שיקוף של z בציר הממשי"
                x={[-1, 4.8]}
                y={[-2.8, 2.8]}
                equal
                width={420}
                height={400}
                size={28}
                ticks={{ x: [1, 2, 3, 4], y: [-2, -1, 1, 2] }}
                axisNames={{ x: 'Re', y: 'Im' }}
                segments={[{ from: [3, 2], to: [3, -2], tone: 'muted', dashed: true, show: flip > 0.98 }]}
                points={[
                  { at: [3, 2], label: 'z = 3+2i', place: 'n' },
                  { at: zbar, label: flip > 0.98 ? 'z̄ = 3−2i' : undefined, place: 's', tone: 'accent', show: flip > 0 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '\\overline{a + bi} = a - bi', tone: 'key' },
                { step: 2, node: <span>קוראים: <Tex>{'\\bar z'}</Tex>, ״z גג״</span> },
                { step: 4, tex: 'z + \\bar z = 2a', tone: 'good' },
                { step: 5, tex: 'z \\cdot \\bar z = a^2 + b^2 \\ \\ge 0', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואיך מחלקים במספר מרוכב?',
      title: 'חילוק: כופלים בצמוד',
      steps: ['כופלים את המונה והמכנה', 'המכנה הופך למספר ממשי'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            size="lg"
            step={step}
            lines={[
              { step: 0, tex: '\\dfrac{z_1}{z_2} = \\;?' },
              { step: 1, tex: '\\dfrac{z_1}{z_2} \\cdot \\dfrac{\\bar z_2}{\\bar z_2}', tone: 'key' },
            ]}
          />
          <Reveal show={step >= 2}>
            <Tag tone="good">
              המכנה <Tex>{'z_2 \\bar z_2'}</Tex> ממשי, ופשוט מחלקים
            </Tag>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'דוגמה: 3 ועוד 4i חלקי 1 פחות 2i.',
      title: 'דוגמה לחילוק',
      steps: ['כופלים למעלה ולמטה', 'במכנה: 1 ועוד 4', 'במונה: 3 ועוד 6i', 'מחלקים ב-5', 'ואפשר לבדוק?', 'מינוס 1 ועוד 2i כפול 1 פחות 2i'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: '\\dfrac{3+4i}{1-2i}' },
              { step: 1, tex: '\\dfrac{3+4i}{1-2i} \\cdot \\dfrac{1+2i}{1+2i}', tone: 'key' },
              { step: 2, tex: '(1-2i)(1+2i) = 1 + 4 = 5' },
              { step: 3, tex: '(3+4i)(1+2i) = 3 + 6i + 4i + 8i^2 = -5 + 10i' },
              { step: 4, tex: '\\dfrac{-5 + 10i}{5} = -1 + 2i', tone: 'good' },
              { step: 5, node: <span>בדיקה: כופלים בחזרה</span> },
              { step: 6, tex: '(-1+2i)(1-2i) = 3 + 4i \\;\\checkmark', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'ומה עם משוואות עם z?',
      title: 'השוואת חלקים',
      steps: ['הכלי הכי חזק', 'אז משוואה אחת מרוכבת'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger size="lg" step={step} lines={[{ step: 1, tex: 'a + bi = c + di' }, { step: 1, tex: '\\iff\\ a = c,\\ \\ b = d', tone: 'key' }]} />
          {step < 1 && <Question>איך פותרים משוואה עם z?</Question>}
          <Reveal show={step >= 2}>
            <Tag tone="good">משוואה מרוכבת אחת = שתי משוואות ממשיות</Tag>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'דוגמה: פעמיים z ועוד הצמוד',
      title: 'דוגמה: 2z + z̄',
      steps: ['מציבים z שווה a ועוד bi', 'משמאל: 2a ועוד 2bi', 'משווים: 3a שווה 6', 'אז z שווה 2 פחות 3i'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tag>
            <Tex>{'2z + \\bar z = 6 - 3i'}</Tex>
          </Tag>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'z = a + bi,\\quad \\bar z = a - bi' },
              { step: 2, tex: '2a + 2bi + a - bi = 3a + bi' },
              { step: 3, tex: '3a = 6,\\quad b = -3' },
              { step: 4, tex: 'z = 2 - 3i', tone: 'good' },
            ]}
          />
          <Reveal show={step >= 3}>
            <Cards columns={2}>
              <InfoCard title="חלק ממשי" current={step === 3}>
                <Tex>{'3a = 6 \\Rightarrow a = 2'}</Tex>
              </InfoCard>
              <InfoCard title="חלק מדומה" current={step === 3}>
                <Tex>{'b = -3'}</Tex>
              </InfoCard>
            </Cards>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'וגם שורש ריבועי של מספר מרוכב',
      title: 'שורש ריבועי',
      steps: ['מחפשים z ש-z בריבוע', 'a ועוד bi בריבוע זה', 'אז a בריבוע פחות b בריבוע שווה 5', 'הפתרונות: 3 ועוד 2i'],
      render: ({ step }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              ariaLabel="שני השורשים הריבועיים: 3 ועוד 2i ומינוס 3 פחות 2i, סימטריים דרך הראשית"
              x={[-4.2, 4.2]}
              y={[-3, 3]}
              equal
              width={420}
              height={330}
              size={26}
              ticks={{ x: [-3, 3], y: [-2, 2] }}
              axisNames={{ x: 'Re', y: 'Im' }}
              segments={[
                arrow([3, 2], 'good', { show: step >= 4 }),
                arrow([-3, -2], 'good', { show: step >= 4 }),
              ]}
              points={[
                { at: [3, 2], label: '3+2i', place: 'nw', tone: 'good', show: step >= 4 },
                { at: [-3, -2], label: '−3−2i', place: 'se', tone: 'good', show: step >= 4 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'z^2 = 5 + 12i' },
              { step: 2, tex: '(a + bi)^2 = a^2 - b^2 + 2ab\\,i' },
              { step: 3, tex: 'a^2 - b^2 = 5,\\quad 2ab = 12' },
              { step: 4, node: <span><Tex>z = 3 + 2i</Tex> או <Tex>z = -3 - 2i</Tex></span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומה קורה עכשיו למשוואה ריבועית',
      title: 'דלתא שלילית',
      steps: ['עכשיו יש לה פתרונות', 'דוגמה: x בריבוע פחות 4x', 'הדלתא 16 פחות 52', 'ושורש של מינוס 36', 'אז x שווה 4 פלוס מינוס', 'כלומר 2 ועוד 3i'],
      render: ({ step, stepTime, reduced }) => {
        const roots = step >= 6;
        const mirror = roots ? ramp(stepTime, 0.9, 0.3, reduced) : 0;
        const visual = roots ? (
          <Plot
            ariaLabel="הפתרונות 2 ועוד 3i ו-2 פחות 3i במישור גאוס"
            x={[-1.2, 4.5]}
            y={[-3.8, 3.8]}
            equal
            width={400}
            height={420}
            size={26}
            ticks={{ x: [1, 2, 3, 4], y: [-3, 3] }}
            axisNames={{ x: 'Re', y: 'Im' }}
            points={[
              { at: [2, 3], label: '2+3i', place: 'e', tone: 'good' },
              { at: [2, 3 - 6 * mirror], label: mirror > 0.95 ? '2−3i' : undefined, place: 'e', tone: 'good' },
            ]}
          />
        ) : (
          <Plot
            ariaLabel="הפרבולה x בריבוע פחות 4x ועוד 13 לא חותכת את ציר x"
            x={[-1, 5]}
            y={[-2, 17]}
            width={420}
            height={360}
            size={26}
            ticks={{ x: [1, 2, 3, 4], y: [5, 9, 13] }}
            curves={[{ f: (x) => x * x - 4 * x + 13, progress: step < 2 ? 0 : step === 2 ? ramp(stepTime, 1.5, 0, reduced) : 1 }]}
            points={[{ at: [2, 9], label: '(2, 9)', place: 'se', show: step >= 3 }]}
            labels={[{ at: [2, 1.2], text: 'אין חיתוך עם הציר', tone: 'bad', size: 24, show: step >= 3 }]}
          />
        );
        return (
          <Split visual={visual}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>עכשיו יש לה פתרונות!</span>, tone: 'key' },
                { step: 2, tex: 'x^2 - 4x + 13 = 0' },
                { step: 3, tex: '\\Delta = 16 - 52 = -36' },
                { step: 4, tex: '\\sqrt{-36} = 6i' },
                { step: 5, tex: 'x = \\dfrac{4 \\pm 6i}{2}' },
                { step: 6, tex: 'x = 2 \\pm 3i', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ושני הפתרונות צמודים זה לזה.',
      title: 'פתרונות צמודים',
      steps: ['זה תמיד ככה כשהמקדמים ממשיים', 'וזה שימושי מאוד', 'וגם וייטה עובדת'],
      render: ({ step }) => (
        <Split
          visual={
            <Plot
              ariaLabel="שני פתרונות צמודים, שיקוף זה של זה בציר הממשי"
              x={[-1.2, 4.5]}
              y={[-3.8, 3.8]}
              equal
              width={400}
              height={420}
              size={26}
              ticks={{ x: [1, 2, 3, 4], y: [-3, 3] }}
              axisNames={{ x: 'Re', y: 'Im' }}
              segments={[{ from: [2, 3], to: [2, -3], tone: 'muted', dashed: true }]}
              points={[
                { at: [2, 3], label: '2+3i', place: 'e', tone: 'good' },
                { at: [2, -3], label: '2−3i', place: 'e', tone: 'good' },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>שני הפתרונות צמודים</span> },
              { step: 1, node: <span>תמיד, כשהמקדמים ממשיים</span>, tone: 'key' },
              { step: 2, node: <span><Tex>2 + 3i</Tex> שורש ← גם <Tex>2 - 3i</Tex></span>, tone: 'good' },
              { step: 3, tex: 'x_1 + x_2 = 4,\\quad x_1 x_2 = 4 + 9 = 13' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'אחת: לשכוח ש-i בריבוע',
      title: 'ארבע טעויות נפוצות',
      steps: ['שתיים: לטעות בסימן', 'שלוש: לחלק במספר', 'ארבע: לכתוב שהחלק המדומה'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="2 - 5i - 12i^2" right="2 - 5i + 12 = 14 - 5i" note="מחליפים את i² ב-(1−)" />
          <Mistake show={step >= 1} current={step === 1} wrong="\overline{a+bi} = -a + bi" right="\overline{a+bi} = a - bi" />
          <Mistake show={step >= 2} current={step === 2} wrong="\dfrac{3+4i}{1-2i} = \dfrac{3}{1} + \dfrac{4i}{-2i}" right="\dfrac{3+4i}{1-2i}\cdot\dfrac{1+2i}{1+2i}" note="מכפילים בצמוד של המכנה" />
          <Mistake show={step >= 3} current={step === 3} wrong="\operatorname{Im}(3+4i) = 4i" right="\operatorname{Im}(3+4i) = 4" />
        </Cards>
      ),
    },
    {
      at: 'i בריבוע שווה מינוס 1, וחזקות',
      title: 'לסיכום',
      steps: ['כפל זה פתיחת סוגריים', 'משוואה עם z פותרים', 'ולמשוואה ריבועית עם מקדמים', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="i" current={step === 0}>
              <Tex>{'i^2 = -1,\\ \\ i^{4k} = 1'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 1} title="כפל וחילוק" current={step === 1}>
              <span>פותחים סוגריים · בצמוד</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="משוואה עם z" current={step === 2}>
              <span>משווים ממשי ומדומה</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="Δ < 0" current={step === 3}>
              <span>שני פתרונות צמודים</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 4}>הבא: 5ב · מישור גאוס והצגה קוטבית</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
