import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex } from '../kit';
import { Plot, type PlotPoint, type PlotSegment } from '../plot';
import { Duo, Recipe, settle, sweep, timedCount } from '../widgets/calculus';
import type { EpisodeVisuals } from '../types';

/* 6ה · בעיות קיצון. Each scene starts on the caption sentence in `at`. */

const RECIPE = [
  'משרטטים ומגדירים משתנה x',
  'פונקציית מטרה: מה מגדילים או מקטינים',
  'אילוץ: מגיעים למשתנה אחד',
  'תחום ל-x: אורכים חיוביים',
  'גוזרים ומשווים לאפס',
  'מוודאים: טבלת סימנים',
  'עונים בדיוק על מה שנשאל',
];

/** Fence, box and can: the three classic shapes of the chapter. */
function Shapes() {
  const line = { fill: 'none', stroke: 'var(--primary)', strokeWidth: 4, strokeLinejoin: 'round' as const };
  const muted = { fill: 'none', stroke: 'var(--muted)', strokeWidth: 3, strokeDasharray: '7 6' };
  return (
    <svg className="vz-svg" viewBox="0 0 600 190" role="img" aria-label="גדר ליד קיר, קופסה פתוחה ופחית" direction="ltr">
      <line x1={25} y1={30} x2={175} y2={30} style={{ stroke: 'var(--text)', strokeWidth: 8 }} />
      <path d="M 50 30 L 50 120 L 150 120 L 150 30" style={line} />
      <rect x={50} y={30} width={100} height={90} style={{ fill: 'var(--primary)', fillOpacity: 0.12 }} />
      <path d="M 250 70 L 340 70 L 340 140 L 250 140 Z" style={line} />
      <path d="M 340 70 L 375 45 L 375 115 L 340 140" style={line} />
      <path d="M 250 70 L 285 45 L 375 45" style={line} />
      <path d="M 285 45 L 285 115 L 250 140 M 285 115 L 375 115" style={muted} />
      <ellipse cx={500} cy={40} rx={48} ry={14} style={line} />
      <path d="M 452 40 L 452 125 A 48 14 0 0 0 548 125 L 548 40" style={line} />
      {[
        [100, 'גדר'],
        [312, 'קופסה'],
        [500, 'פחית'],
      ].map(([x, text]) => (
        <text key={text} x={x} y={178} className="vz-label-strong" textAnchor="middle" style={{ fontSize: 26, fill: 'var(--text)' }}>
          {text}
        </text>
      ))}
    </svg>
  );
}

/* ---------- 40 m of fence along a wall ---------- */

const fenceArea = (x: number) => x * (40 - 2 * x);

function FenceDrawing({ x, labels }: { x: number; labels: number }) {
  const w = 40 - 2 * x;
  return (
    <Plot
      ariaLabel="מלבן ליד קיר: שתי צלעות x מאונכות לקיר וצלע 40 פחות 2x מקבילה לו"
      x={[-22, 22]}
      y={[-23, 4]}
      equal
      width={420}
      height={380}
      size={34}
      axes={false}
      polygons={[{ points: [[-w / 2, 0], [-w / 2, -x], [w / 2, -x], [w / 2, 0]], fill: true, tone: 'primary', width: 4 }]}
      segments={[{ from: [-21, 0], to: [21, 0], tone: 'text', width: 8 }]}
      labels={[
        { at: [0, 1.4], text: 'קיר', tone: 'muted', size: 30 },
        { at: [w / 2 + 1.2, -x / 2 - 1], text: 'x', tone: 'accent', anchor: 'start', show: labels >= 1 },
        { at: [-w / 2 - 1.2, -x / 2 - 1], text: 'x', tone: 'accent', anchor: 'end', show: labels >= 1 },
        { at: [0, -x - 4], text: '40 − 2x', tone: 'primary', show: labels >= 2 },
        { at: [0, -x / 2 - 1.2], text: String(Math.round(fenceArea(x))), tone: 'text', show: labels >= 0 && x > 2.5 },
      ]}
    />
  );
}

function FenceGraph({ x, best }: { x: number; best: boolean }) {
  return (
    <Plot
      ariaLabel="השטח כפונקציה של x: פרבולה עם מקסימום 200 ב-x שווה 10"
      x={[-1.5, 21.5]}
      y={[-25, 235]}
      width={420}
      height={380}
      size={34}
      ticks={{ x: [10, 20], y: [200] }}
      curves={[{ f: fenceArea, domain: [0, 20] }]}
      segments={[{ from: [6, 200], to: [14, 200], tone: 'good', dashed: true, width: 2.5, show: best }]}
      points={[{ at: [x, fenceArea(x)], tone: best ? 'good' : 'accent', r: 8, label: best ? '200' : undefined, place: 'n' }]}
    />
  );
}

/* ---------- The open box from a 12×12 sheet ---------- */

const boxVolume = (x: number) => x * (12 - 2 * x) ** 2;

function Sheet({ x, labels }: { x: number; labels: number }) {
  const c = 12 - x;
  const corners: Array<[number, number]> = [
    [0, 0],
    [c, 0],
    [c, c],
    [0, c],
  ];
  return (
    <Plot
      ariaLabel="דף פח 12 על 12, מכל פינה גוזרים ריבוע עם צלע x"
      x={[-1.5, 13.5]}
      y={[-1.5, 13.5]}
      equal
      width={400}
      height={400}
      size={36}
      axes={false}
      polygons={[
        { points: [[x, 0], [c, 0], [c, x], [12, x], [12, c], [c, c], [c, 12], [x, 12], [x, c], [0, c], [0, x], [x, x]], fill: true, tone: 'primary', width: 3.5 },
        ...corners.map(([px, py]) => ({ points: [[px, py], [px + x, py], [px + x, py + x], [px, py + x]] as Array<[number, number]>, tone: 'bad' as const, dashed: true, width: 2.5 })),
        { points: [[x, x], [c, x], [c, c], [x, c]], tone: 'muted', dashed: true, width: 2.5 },
      ]}
      labels={[
        { at: [6, 12.55], text: '12', tone: 'muted', show: labels < 2 },
        { at: [x / 2, c + x / 2 - 0.5], text: 'x', tone: 'bad', show: x > 1.1 },
        { at: [6, 5.4], text: '12 − 2x', tone: 'primary', show: labels >= 2 },
      ]}
    />
  );
}

function BoxGraph({ x, marks }: { x: number; marks: number }) {
  return (
    <Plot
      ariaLabel="הנפח כפונקציה של x: מקסימום 128 ב-x שווה 2"
      x={[-0.5, 6.6]}
      y={[-14, 150]}
      width={420}
      height={380}
      size={34}
      ticks={{ x: [2, 6], y: [128] }}
      curves={[{ f: boxVolume, domain: [0, 6] }]}
      points={[
        { at: [x, boxVolume(x)], tone: 'accent', r: 8, show: marks < 2 },
        { at: [6, 0], tone: 'bad', r: 8, label: '✗', place: 'n', show: marks >= 1 },
        { at: [2, 128], tone: 'good', r: 8, show: marks >= 1 },
      ]}
    />
  );
}

/* ---------- Closest point on y = √x to A(3, 0) ---------- */

function Closest({ px }: { px: number }) {
  const py = Math.sqrt(px);
  return (
    <Plot
      ariaLabel="נקודה P על הגרף של שורש x והמרחק שלה מהנקודה 3, 0"
      x={[-0.4, 6.2]}
      y={[-0.7, 2.9]}
      equal
      ticks={{ x: [1, 2, 3, 4, 5] }}
      curves={[{ f: Math.sqrt, domain: [0, 6.2], label: { text: '√x', at: 5.4, dx: -10, dy: -14 } }]}
      segments={[{ from: [3, 0], to: [px, py], tone: 'accent', width: 3.5, label: { text: 'd', dx: px < 3 ? -14 : 16, dy: -6 } }]}
      points={[
        { at: [3, 0], tone: 'text', label: 'A', place: 's' },
        { at: [px, py], tone: 'accent', label: 'P', place: 'n', r: 7 },
      ]}
    />
  );
}

/* ---------- The closed can ---------- */

const canSurface = (r: number) => 2 * Math.PI * r * r + (32 * Math.PI) / r;

function Can({ r, diameter }: { r: number; diameter: boolean }) {
  const h = 16 / (r * r);
  const k = 0.3;
  return (
    <Plot
      ariaLabel="גליל סגור עם רדיוס r וגובה h, בנפח קבוע 16 פאי"
      x={[-4, 4]}
      y={[-1.3, 6.9]}
      equal
      width={420}
      height={420}
      size={36}
      axes={false}
      curves={[
        { param: (t) => [r * Math.cos(t), h + k * r * Math.sin(t)], t: [0, 2 * Math.PI], tone: 'primary', width: 3.5 },
        { param: (t) => [r * Math.cos(t), k * r * Math.sin(t)], t: [Math.PI, 2 * Math.PI], tone: 'primary', width: 3.5 },
        { param: (t) => [r * Math.cos(t), k * r * Math.sin(t)], t: [0, Math.PI], tone: 'muted', width: 2, dashed: true },
      ]}
      segments={[
        { from: [-r, 0], to: [-r, h], tone: 'primary', width: 3.5 },
        { from: [r, 0], to: [r, h], tone: 'primary', width: 3.5 },
        { from: [0, 0], to: [r, 0], tone: 'accent', width: 3, label: { text: 'r', dy: -10 }, show: !diameter },
        { from: [-r, h], to: [r, h], tone: 'good', width: 3.5, show: diameter, label: { text: '2r = 4', dy: -14 } },
        { from: [r + 0.45, 0], to: [r + 0.45, h], tone: 'good', width: 3, label: { text: 'h', dx: 22, dy: 6 } },
      ]}
      points={[{ at: [0, 0], tone: 'accent', r: 5, show: !diameter }]}
    />
  );
}

function CanGraph({ r, best }: { r: number; best: boolean }) {
  return (
    <Plot
      ariaLabel="שטח הפנים כפונקציה של r: מינימום 24 פאי ב-r שווה 2"
      x={[-0.3, 4.7]}
      y={[-14, 160]}
      width={420}
      height={380}
      size={34}
      ticks={{ x: [1, 2, 3, 4], y: [50, 100] }}
      curves={[{ f: canSurface, domain: [0.7, 4.6] }]}
      segments={[{ from: [1.2, 24 * Math.PI], to: [2.8, 24 * Math.PI], tone: 'good', dashed: true, width: 2.5, show: best }]}
      points={[{ at: [r, canSurface(r)], tone: best ? 'good' : 'accent', r: 8, label: best ? '24π' : undefined, place: 's' }]}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'בעיות קיצון.',
      title: 'בעיות קיצון',
      steps: ['כן. והסוד הוא', 'הקושי הוא לבנות'],
      render: ({ step }) => (
        <div className="vz-center">
          <Shapes />
          <Cards columns={2}>
            <InfoCard show={step >= 1} title="החדו״א" tone="good" current={step === 1}>
              <span>גוזרים ומשווים לאפס: קל</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="הקושי" tone="key" current={step === 2}>
              <span>לבנות את הפונקציה</span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'אז נתחיל ממתכון של שבעה שלבים',
      title: 'מתכון בשבעה שלבים',
      steps: ['שלב 1:', 'שלב 2:', 'שלב 3:', 'שלב 4:', 'שלב 5:', 'שלב 6:', 'שלב 7:'],
      render: ({ step }) => (
        <div className="vz-center">
          <Recipe items={RECIPE} active={step - 1} done={step - 1} />
        </div>
      ),
    },
    {
      at: 'שלב 7 נשמע מובן מאליו',
      title: 'שלב 7',
      steps: ['ובכל זאת מפסידים', 'מוצאים x ושוכחים'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="calc-big">עונים בדיוק על מה שנשאל</p>
          <Tag tone="bad" show={step >= 1}>
            כאן מפסידים נקודות
          </Tag>
          <Reveal show={step >= 2}>
            <Cards columns={2}>
              <InfoCard title="מצאנו" tone="bad">
                <Tex>x = 10</Tex>
              </InfoCard>
              <InfoCard title="שאלו" tone="good" current>
                <span>השטח המקסימלי, או שתי הצלעות</span>
              </InfoCard>
            </Cards>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'יש 40 מטר גדר',
      title: 'גדר ליד קיר',
      steps: ['מה השטח המקסימלי?', 'x הוא הצלע המאונכת לקיר', 'יש שתיים כאלה', 'השטח: x כפול 40 פחות 2x', 'x בין 0 ל-20.'],
      render: ({ step, stepTime, reduced }) => {
        const x = step === 0 || reduced ? 8 : sweep(stepTime, 8, step === 5 ? 19 : 16, 6);
        return (
          <div className="vz-center">
            <Duo>
              <FenceDrawing x={x} labels={step >= 3 ? 2 : step >= 2 ? 1 : 0} />
              <Reveal show={step >= 4}>
                <FenceGraph x={x} best={false} />
              </Reveal>
            </Duo>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 0, node: <span>גדר באורך <Tex>40</Tex> מטר, הקיר הוא צד רביעי</span> },
                { step: 1, node: <span>מה השטח המקסימלי?</span> },
                { step: 3, tex: '40 - 2x' },
                { step: 4, tex: 'S(x) = x(40 - 2x) = 40x - 2x^{2}', tone: 'key' },
                { step: 5, tex: '0 < x < 20' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'נגזרת: 40 פחות 4x',
      title: 'הגדר: הפתרון',
      steps: ['הצלע השנייה היא 20', 'והאימות: לפני 10', 'שים לב שהצלע המקבילה'],
      render: ({ step, stepTime, reduced }) => {
        const x = step === 0 ? settle(15, 10, stepTime, 2, reduced) : 10;
        return (
          <div className="vz-center">
            <Duo>
              <FenceDrawing x={x} labels={2} />
              <FenceGraph x={x} best={step >= 1 || (step === 0 && x < 10.05)} />
            </Duo>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 0, tex: "S'(x) = 40 - 4x = 0 \\ \\Rightarrow\\ x = 10", tone: 'key' },
                { step: 1, tex: '40 - 2\\cdot 10 = 20,\\quad S = 200', tone: 'good' },
                { step: 2, tex: "S':\\ +\\ \\to\\ -\\ \\ \\Rightarrow\\ \\max" },
                { step: 3, node: <span>המקבילה לקיר פי 2: <Tex>{'20 = 2\\cdot 10'}</Tex></span> },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'מדף פח ריבועי בגודל 12 על 12',
      title: 'קופסה מדף פח',
      steps: ['מה הנפח המקסימלי?', 'הבסיס הוא ריבוע עם צלע', 'הנפח: x כפול 12 פחות 2x', 'התחום: x בין 0 ל-6.', 'והנגזרת, עם מכפלה ושרשרת', 'מתאפסת ב-6, שלא בתחום', 'ב-x שווה 2 הנפח'],
      render: ({ step, stepTime, reduced }) => {
        const x = step === 0 ? 2 : step <= 5 ? (reduced ? 2 : sweep(stepTime, 2, 4.8, 6)) : settle(3.4, 2, stepTime, 1.5, reduced);
        return (
          <div className="vz-center">
            <Duo>
              <Sheet x={x} labels={step >= 2 ? 2 : 0} />
              <Reveal show={step >= 3}>
                <BoxGraph x={x} marks={step >= 7 ? 2 : step >= 6 ? 1 : 0} />
              </Reveal>
            </Duo>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 0, node: <span>גוזרים ריבוע <Tex>x</Tex> מכל פינה ומקפלים</span> },
                { step: 2, node: <span>בסיס <Tex>12 - 2x</Tex>, גובה <Tex>x</Tex></span> },
                { step: 3, tex: 'V(x) = x\\,(12 - 2x)^{2}', tone: 'key' },
                { step: 4, tex: '0 < x < 6' },
                { step: 5, tex: "V'(x) = (12 - 2x)(12 - 6x)" },
                { step: 6, tex: 'x = 6\\ \\times,\\quad x = 2' },
                { step: 7, tex: 'V(2) = 2\\cdot 8^{2} = 128', tone: 'good' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'איזו נקודה על הגרף של שורש x',
      title: 'הנקודה הקרובה ביותר',
      steps: ['המרחק הוא שורש של', 'זה נראה מסובך לגזור', 'וכאן הטריק החשוב', 'המרחק מינימלי בדיוק באותה'],
      render: ({ step, stepTime, reduced }) => (
        <Split visual={<Closest px={reduced ? 2.5 : sweep(stepTime + (step === 0 ? 0 : 3), 0.4, 5.6, 7)} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span><Tex>P(x,\ \sqrt x)</Tex>, <Tex>A(3,\,0)</Tex></span> },
              { step: 1, tex: 'd = \\sqrt{(x-3)^{2} + (\\sqrt{x})^{2}}' },
              { step: 2, node: <span>לגזור שורש: מסובך</span>, tone: 'bad' },
              { step: 3, node: <span>מקטינים את <Tex>{'d^{2}'}</Tex> במקום את <Tex>d</Tex></span>, tone: 'key' },
              { step: 4, node: <span><Tex>d</Tex> מינימלי בדיוק איפה ש-<Tex>{'d^{2}'}</Tex> מינימלי</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'המרחק בריבוע הוא',
      title: 'מרחק בריבוע',
      steps: ['הנגזרת 2x פחות 5', 'והנקודה היא 2.5', 'כן, והמרחק עצמו'],
      render: ({ step, stepTime, reduced }) => {
        const d2 = (x: number) => x * x - 5 * x + 9;
        const px = step >= 2 ? settle(4.2, 2.5, stepTime, 1.5, reduced || step > 2) : 4.2;
        return (
          <div className="vz-center">
            <Duo>
              <Closest px={px} />
              <Plot
                ariaLabel="d בריבוע ו-d כפונקציות של x: לשתיהן מינימום ב-x שווה 2.5"
                x={[-0.4, 5.6]}
                y={[-1, 10]}
                width={420}
                height={380}
                size={34}
                ticks={{ x: [2.5, 5], y: [9] }}
                curves={[
                  { f: d2, domain: [0, 5.4], tone: 'accent', label: { text: 'd²', at: 4.6, dx: 10, dy: 0 } },
                  { f: (x) => Math.sqrt(d2(x)), domain: [0, 5.4], tone: 'primary', label: { text: 'd', at: 4.8, dx: 10, dy: 24 } },
                ]}
                segments={[{ from: [2.5, 0], to: [2.5, 8], tone: 'good', dashed: true, width: 2.5, show: step >= 1 }]}
                points={[
                  { at: [2.5, 2.75], tone: 'good', show: step >= 1 },
                  { at: [2.5, Math.sqrt(2.75)], tone: 'good', show: step >= 3 },
                ]}
              />
            </Duo>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 0, tex: 'd^{2} = (x-3)^{2} + x = x^{2} - 5x + 9' },
                { step: 1, tex: '2x - 5 = 0 \\ \\Rightarrow\\ x = 2.5', tone: 'key' },
                { step: 2, tex: 'P(2.5,\\ \\sqrt{2.5}) \\approx (2.5,\\ 1.58)', tone: 'good' },
                { step: 3, tex: 'd = \\sqrt{2.75} \\approx 1.66', tone: 'good' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'מלבן שצלע אחת שלו על ציר x',
      title: 'מלבן מתחת לפרבולה',
      steps: ['המלבן סימטרי סביב ציר y', 'מה השטח המקסימלי?', 'אם הקודקוד הימני הוא ב-x', 'השטח: 24x פחות 2x בשלישית', 'הנגזרת 24 פחות 6x בריבוע', 'המלבן הוא 4 על 8'],
      render: ({ step, stepTime, reduced }) => {
        const p = (x: number) => 12 - x * x;
        const a = step >= 5 ? (step === 5 ? settle(2.9, 2, stepTime, 1.8, reduced) : 2) : step === 0 || reduced ? 2 : sweep(stepTime, 1, 3.1, 6);
        const h = p(a);
        const segments: PlotSegment[] = [
          { from: [0, -1], to: [0, 13], tone: 'muted', dashed: true, width: 2, show: step === 1 },
        ];
        const points: PlotPoint[] = [
          { at: [a, h], tone: 'accent', r: 7 },
          { at: [-a, h], tone: 'accent', r: 7 },
          { at: [a, 0], tone: 'accent', label: 'x', place: 's', show: step >= 3 },
        ];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="מלבן מתחת לפרבולה y שווה 12 פחות x בריבוע"
                x={[-4, 4]}
                y={[-2, 13.5]}
                ticks={{ y: [8, 12] }}
                curves={[{ f: p, domain: [-3.7, 3.7], label: { text: '12 − x²', at: 2.9, dx: 10, dy: -4 } }]}
                polygons={[{ points: [[-a, 0], [a, 0], [a, h], [-a, h]], fill: true, tone: step >= 6 ? 'good' : 'primary', width: 3 }]}
                segments={segments}
                points={points}
                labels={[
                  { at: [0, h / 2], text: String(Math.round(2 * a * h)), tone: 'text', show: h > 2.5 },
                  { at: [0, -1.6], text: '2x', tone: 'primary', show: step >= 3 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 3, node: <span>רוחב <Tex>2x</Tex>, גובה <Tex>12 - x^2</Tex></span> },
                { step: 4, tex: 'S = 2x(12 - x^{2}) = 24x - 2x^{3}', tone: 'key' },
                { step: 5, tex: "S' = 24 - 6x^{2} = 0 \\ \\Rightarrow\\ x = 2" },
                { step: 6, tex: '4 \\times 8,\\quad S = 32', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'פחית בצורת גליל סגור',
      title: 'פחית: גליל סגור',
      steps: ['מה המידות שמביאות', 'שני משתנים, רדיוס r', 'הנפח: פאי r בריבוע h', 'ושטח הפנים: שני עיגולים', 'מציבים את h ומקבלים'],
      render: ({ step, stepTime, reduced }) => {
        const r = step === 0 || reduced ? 2 : sweep(stepTime, 2, 3.3, 6);
        return (
          <div className="vz-center">
            <Duo>
              <Can r={r} diameter={false} />
              <Reveal show={step >= 5}>
                <CanGraph r={r} best={false} />
              </Reveal>
            </Duo>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 0, tex: 'V = 16\\pi' },
                { step: 1, node: <span>מינימום לשטח הפנים</span> },
                { step: 3, tex: '\\pi r^{2} h = 16\\pi \\ \\Rightarrow\\ h = \\dfrac{16}{r^{2}}', tone: 'key' },
                { step: 4, tex: 'S = 2\\pi r^{2} + 2\\pi r h' },
                { step: 5, tex: 'S(r) = 2\\pi r^{2} + \\dfrac{32\\pi}{r}', tone: 'key' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'הנגזרת: 4 פאי r',
      title: 'פחית: הפתרון',
      steps: ['מתאפסת כש-r בשלישית', 'שטח הפנים המינימלי', 'הגובה שווה לקוטר', 'בדיוק, וזה לא מקרי', 'זו הצורה החסכונית'],
      render: ({ step, stepTime, reduced }) => {
        const r = step === 0 ? 3 : step === 1 ? settle(3, 2, stepTime, 1.8, reduced) : 2;
        return (
          <div className="vz-center">
            <Duo>
              <Can r={r} diameter={step >= 3} />
              <CanGraph r={r} best={step >= 2} />
            </Duo>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 0, tex: "S'(r) = 4\\pi r - \\dfrac{32\\pi}{r^{2}}" },
                { step: 1, tex: 'r^{3} = 8 \\ \\Rightarrow\\ r = 2,\\ \\ h = 4', tone: 'key' },
                { step: 2, tex: 'S_{\\min} = 8\\pi + 16\\pi = 24\\pi', tone: 'good' },
                { step: 3, node: <span>גובה = קוטר: <Tex>h = 2r</Tex></span>, tone: 'good' },
                { step: 5, node: <span>הגליל הסגור החסכוני ביותר</span> },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'מה עושים כשלא מצליחים לבנות',
      title: 'שלושה טיפים',
      steps: ['אחד: להציב מספר אמיתי', 'אחר כך לחזור', 'שתיים: כשיש נקודה על גרף', 'שלוש: במרחקים'],
      render: ({ step }) => (
        <Cards columns={3} stack>
          <InfoCard show={step >= 1} title="מספר אמיתי" current={step === 1 || step === 2}>
            <Tex>{'x = 5:\\ \\ 40 - 2\\cdot 5 = 30'}</Tex>
            <Reveal show={step >= 2}>
              <Tex>{'x:\\ \\ 40 - 2x'}</Tex>
            </Reveal>
          </InfoCard>
          <InfoCard show={step >= 3} title="נקודה על גרף" current={step === 3}>
            <Tex>{'P\\big(x,\\ f(x)\\big)'}</Tex>
            <Tex>{'P(x,\\ \\sqrt{x})'}</Tex>
          </InfoCard>
          <InfoCard show={step >= 4} title="מרחקים" current={step === 4}>
            <span>
              מקטינים את <Tex>{'d^{2}'}</Tex>
            </span>
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'אחת: לשכוח תחום',
      title: 'ארבע טעויות',
      steps: ['שתיים: לא לוודא', 'שלוש: לענות על x', 'ארבע: לשכוח שאורך'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="x = 6" right="0 < x < 6" note="בקופסה: לא נשאר בסיס" />
          <Mistake show={step >= 1} current={step === 1} wrong="S'(x) = 0 \Rightarrow \max" note="בודקים בטבלת סימנים: אולי זה מינימום" />
          <Mistake show={step >= 2} current={step === 2} wrong="x = 10" right="S = 200" note="שאלו על השטח" />
          <Mistake show={step >= 3} current={step === 3} wrong="r = -2" right="r > 0" note="אורך תמיד חיובי" />
        </Cards>
      ),
    },
    {
      at: 'משתנה עם משמעות, פונקציית מטרה',
      title: 'לסיכום',
      steps: ['ובתת-פרק האחרון'],
      render: ({ step, stepTime, reduced }) => {
        const count = step >= 1 ? 7 : timedCount(stepTime, 1.5, 7, reduced);
        return (
          <div className="vz-center">
            <Recipe items={RECIPE} active={step >= 1 || reduced ? -1 : count - 1} done={step >= 1 || reduced ? 7 : count - 1} />
            <Tag show={step >= 1}>הבא: 6ו · אינטגרלים</Tag>
          </div>
        );
      },
    },
  ],
};

export default visuals;
