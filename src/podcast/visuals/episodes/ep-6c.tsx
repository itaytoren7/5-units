import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex, clamp01, ramp } from '../kit';
import { Plot, type PlotPoint, type PlotSegment } from '../plot';
import { NumberLine, PlotBox, piTicks } from '../widgets/calculus';
import type { EpisodeVisuals } from '../types';

/* 6ג · פונקציות טריגונומטריות. Each scene starts on the caption sentence in `at`. */

const PI = Math.PI;
const waveTicks = piTicks(
  [
    [PI / 2, 'π/2'],
    [PI, 'π'],
    [(3 * PI) / 2, '3π/2'],
    [2 * PI, '2π'],
  ],
  { labelY: -0.42 },
);

/** Unit circle for the three basic equations; `mode` picks which line cuts it. */
function EquationCircle({ mode }: { mode: 'none' | 'sin' | 'cos' | 'tan' }) {
  const segments: PlotSegment[] = [];
  const points: PlotPoint[] = [];
  const c30 = Math.cos(PI / 6);
  if (mode === 'sin') {
    segments.push({ from: [-1.45, 0.5], to: [1.45, 0.5], tone: 'accent', dashed: true, width: 2, label: { text: 'y = a', t: 0.9, dy: -12 } });
    segments.push({ from: [0, 0], to: [c30, 0.5], tone: 'primary' }, { from: [0, 0], to: [-c30, 0.5], tone: 'primary' });
    points.push({ at: [c30, 0.5], label: 'α', place: 'ne' }, { at: [-c30, 0.5], label: 'π − α', place: 'nw' });
  } else if (mode === 'cos') {
    segments.push({ from: [0.5, -1.3], to: [0.5, 1.3], tone: 'accent', dashed: true, width: 2, label: { text: 'x = a', t: 0.97, dx: 56, dy: 10 } });
    segments.push({ from: [0, 0], to: [0.5, c30], tone: 'primary' }, { from: [0, 0], to: [0.5, -c30], tone: 'primary' });
    points.push({ at: [0.5, c30], label: 'α', place: 'ne' }, { at: [0.5, -c30], label: '−α', place: 'se' });
  } else if (mode === 'tan') {
    const r = Math.SQRT1_2;
    segments.push({ from: [-1.25, -1.25], to: [1.25, 1.25], tone: 'accent', dashed: true, width: 2 });
    points.push({ at: [r, r], label: 'α', place: 'nw' }, { at: [-r, -r], label: 'α + π', place: 'se' });
  }
  return (
    <Plot
      ariaLabel="מעגל היחידה: כמה זוויות פותרות את המשוואה"
      x={[-1.75, 1.75]}
      y={[-1.35, 1.35]}
      width={420}
      height={320}
      size={34}
      equal
      curves={[{ param: (t) => [Math.cos(t), Math.sin(t)], t: [0, 2 * PI], tone: 'muted', width: 2.5 }]}
      segments={segments}
      points={points}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'עד עכשיו סינוס היה משהו של משולשים.',
      title: 'ממשולש לפונקציה',
      steps: ['ועכשיו הוא פונקציה של x'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            step === 0 ? (
              <Plot
                ariaLabel="משולש ישר-זווית עם זווית אלפא"
                x={[-0.5, 4.8]}
                y={[-0.6, 3.4]}
                equal
                axes={false}
                polygons={[{ points: [[0, 0], [4, 0], [4, 3]], fill: true }]}
                angles={[
                  { vertex: [4, 0], from: [0, 0], to: [4, 3], right: true },
                  { vertex: [0, 0], from: [4, 0], to: [4, 3], label: 'α', radius: 60 },
                ]}
                labels={[
                  { at: [4.35, 1.4], text: 'a', tone: 'primary' },
                  { at: [1.8, 1.75], text: 'c', tone: 'muted' },
                ]}
              />
            ) : (
              <Plot
                ariaLabel="הגרף של סינוס x: גלים"
                x={[-0.3, 2 * PI + 0.4]}
                y={[-1.4, 1.4]}
                curves={[{ f: Math.sin, progress: ramp(stepTime, 3, 0, reduced), label: { text: 'sin x', at: 0.9 } }]}
                segments={waveTicks.segments}
                labels={waveTicks.labels}
              />
            )
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: '\\sin\\alpha = \\dfrac{a}{c}' },
              { step: 1, tex: 'y = \\sin x', tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'והשינוי הראשון והכי חשוב: עובדים ברדיאנים.',
      title: 'עובדים ברדיאנים',
      steps: ['כי רק ברדיאנים הנגזרת', 'פאי רדיאנים הם 180 מעלות', 'אז פאי חלקי 2 הוא 90'],
      render: ({ step, stepTime, reduced }) => {
        const rays: Array<[number, string]> = [
          [PI / 2, 'π/2'],
          [PI / 3, 'π/3'],
          [PI / 4, 'π/4'],
          [PI / 6, 'π/6'],
        ];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="חצי מעגל: פאי רדיאנים הם 180 מעלות"
                x={[-1.45, 1.45]}
                y={[-0.35, 1.4]}
                equal
                axes={false}
                curves={[{ param: (t) => [Math.cos(t), Math.sin(t)], t: [0, PI], tone: step >= 2 ? 'accent' : 'muted', width: step >= 2 ? 3.5 : 2.5 }]}
                segments={[
                  { from: [-1.25, 0], to: [1.25, 0], tone: 'muted', width: 2 },
                  ...rays.map(([angle], index) => ({
                    from: [0, 0] as [number, number],
                    to: [Math.cos(angle), Math.sin(angle)] as [number, number],
                    tone: 'primary' as const,
                    width: 2.5,
                    progress: step >= 3 ? (step > 3 || reduced ? 1 : clamp01((stepTime - index * 1.6) / 0.6)) : 0,
                  })),
                ]}
                labels={[
                  { at: [0, 1.17], text: 'π', tone: 'accent', show: step >= 2 && step < 3, size: 26 },
                  { at: [-1.2, -0.25], text: '180°', tone: 'accent', show: step >= 2, size: 22 },
                  { at: [1.2, -0.25], text: '0', tone: 'muted', size: 22 },
                  ...rays.map(([angle, text], index) => ({
                    at: [Math.cos(angle) * 1.2, Math.sin(angle) * 1.2 - 0.04] as [number, number],
                    text,
                    tone: 'primary' as const,
                    size: 22,
                    show: step >= 3 && (step > 3 || reduced || stepTime > index * 1.6 + 0.4),
                  })),
                ]}
                points={[{ at: [0, 0], r: 4, tone: 'text' }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, node: <span>רק ברדיאנים: <Tex>{"(\\sin x)' = \\cos x"}</Tex></span> },
                { step: 2, tex: '\\pi = 180^\\circ', tone: 'key' },
                { step: 3, tex: '\\tfrac{\\pi}{2} = 90^\\circ,\\quad \\tfrac{\\pi}{3} = 60^\\circ' },
                { step: 3, tex: '\\tfrac{\\pi}{4} = 45^\\circ,\\quad \\tfrac{\\pi}{6} = 30^\\circ' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'והערה ששווה נקודות',
      title: 'מצב המחשבון',
      steps: ['בגאומטריה ובמרחב במצב DEG', 'שווה לבדוק בתחילת כל שאלה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="חדו״א" tone="key" current={step === 0}>
              <span className="vz-big">RAD</span>
            </InfoCard>
            <InfoCard show={step >= 1} title="גאומטריה ומרחב" current={step === 1}>
              <span className="vz-big">DEG</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 2}>בודקים את המצב בתחילת כל שאלה</Tag>
        </div>
      ),
    },
    {
      at: 'מה צריך לזכור על הגרפים?',
      title: 'סינוס וקוסינוס',
      steps: ['סינוס וקוסינוס מחזוריים', 'סינוס מתחיל באפס'],
      render: ({ step, stepTime, reduced }) => {
        const drawn = step === 0 ? ramp(stepTime, 2.5, 0, reduced) : 1;
        return (
          <Split
            ratio="visual"
            visual={
              <Plot
                ariaLabel="הגרפים של סינוס וקוסינוס, בין מינוס 1 ל-1, עם מחזור 2 פאי"
                x={[-0.4, 2 * PI + 0.5]}
                y={[-1.5, 1.75]}
                ticks={{ y: step >= 2 ? [-1] : [-1, 1] }}
                curves={[
                  { f: Math.sin, progress: drawn, label: { text: 'sin', at: 1.6, dy: 26 } },
                  { f: Math.cos, tone: 'accent', progress: drawn, label: { text: 'cos', at: 3.4, dx: 6, dy: 28 } },
                ]}
                segments={[
                  ...waveTicks.segments,
                  { from: [0, 1.45], to: [2 * PI, 1.45], tone: 'muted', width: 2, arrow: true, show: step >= 1 && drawn > 0.9, label: { text: 'מחזור 2π', dy: -8 } },
                ]}
                labels={waveTicks.labels}
                points={[
                  { at: [0, 0], tone: 'primary', show: step >= 2, label: '0', place: 'sw' },
                  { at: [0, 1], tone: 'accent', show: step >= 2, label: '1', place: 'nw' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: 'T = 2\\pi,\\quad -1 \\le y \\le 1', tone: 'key' },
                { step: 2, tex: '\\sin 0 = 0,\\quad \\cos 0 = 1' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'טנגנס מחזורי עם מחזור פאי',
      title: 'טנגנס',
      render: ({ stepTime, reduced }) => {
        const ticks = piTicks(
          [
            [-PI / 2, '−π/2'],
            [PI / 2, 'π/2'],
            [PI, 'π'],
            [(3 * PI) / 2, '3π/2'],
          ],
          { tick: 0.2, labelY: -0.9 },
        );
        return (
          <Split
            visual={
              <Plot
                ariaLabel="הגרף של טנגנס: מחזור פאי ואסימפטוטות אנכיות"
                x={[-2.3, 5.4]}
                y={[-4, 4]}
                curves={[{ f: Math.tan, progress: ramp(stepTime, 5, 0, reduced), label: { text: 'tan x', at: 1.1, dx: 10 } }]}
                segments={[
                  ...[-PI / 2, PI / 2, (3 * PI) / 2].map((x) => ({ from: [x, -4] as [number, number], to: [x, 4] as [number, number], tone: 'bad' as const, dashed: true, width: 2 })),
                  ...ticks.segments,
                ]}
                labels={ticks.labels}
              />
            }
          >
            <Ledger
              step={reduced ? 2 : Math.min(2, Math.floor(stepTime / 3.5))}
              lines={[
                { step: 0, tex: 'T = \\pi', tone: 'key' },
                { step: 1, node: <span>אסימפטוטות איפה ש-<Tex>\cos x = 0</Tex></span> },
                { step: 2, tex: 'x = \\tfrac{\\pi}{2} + k\\pi', tone: 'bad' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'כשמשווים נגזרת לאפס, מקבלים משוואה טריגונומטרית',
      title: 'שלוש משוואות יסוד',
      steps: ['סינוס x שווה a', 'קוסינוס x שווה a', 'וטנגנס x שווה a'],
      render: ({ step }) => (
        <div className="vz-center">
          <PlotBox height={150}>
            <EquationCircle mode={step === 1 ? 'sin' : step === 2 ? 'cos' : step === 3 ? 'tan' : 'none'} />
          </PlotBox>
          <Ledger
            step={step}
            keep={2}
            lines={[
              { step: 0, node: <span><Tex>f'(x) = 0</Tex> נותן משוואה טריגונומטרית</span> },
              { step: 1, tex: '\\sin x = a:\\quad x = \\alpha + 2\\pi k,\\ \\ x = \\pi - \\alpha + 2\\pi k', tone: 'key' },
              { step: 2, tex: '\\cos x = a:\\quad x = \\pm\\alpha + 2\\pi k', tone: 'key' },
              { step: 3, tex: '\\tan x = a:\\quad x = \\alpha + \\pi k', tone: 'key' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'ואז בוחרים רק את מה שבתחום.',
      title: 'רק מה שבתחום',
      steps: ['בדיוק. מציבים k שווה 0'],
      render: ({ step, stepTime, reduced }) => {
        const shown = (k: number) => step >= 1 && (reduced || stepTime > [0, 2.5, 4.5][k]);
        return (
          <div className="vz-center">
            <p className="vz-note">
              למשל <Tex>{'\\sin x = \\tfrac12'}</Tex> בתחום <Tex>{'0 \\le x \\le 2\\pi'}</Tex>
            </p>
            <PlotBox height={110}>
              <NumberLine
                ariaLabel="הפתרונות על ציר: רק שניים נופלים בתחום"
                range={[-6.6, 9.8]}
                ticks={[
                  [0, '0'],
                  [2 * PI, '2π'],
                ]}
                intervals={[{ from: 0, to: 2 * PI, tone: 'primary' }]}
                points={[
                  { x: PI / 6, label: 'π/6', tone: 'good', show: shown(0) },
                  { x: (5 * PI) / 6, label: '5π/6', tone: 'good', show: shown(0) },
                  { x: (13 * PI) / 6, label: '✗', tone: 'bad', show: shown(1) },
                  { x: (17 * PI) / 6, label: '✗', tone: 'bad', show: shown(1) },
                  { x: (-7 * PI) / 6, label: '✗', tone: 'bad', show: shown(2) },
                  { x: (-11 * PI) / 6, label: '✗', tone: 'bad', show: shown(2) },
                ]}
              />
            </PlotBox>
            <Ledger
              step={step === 0 ? 0 : reduced ? 3 : stepTime > 4.5 ? 3 : stepTime > 2.5 ? 2 : 1}
              keep={3}
              lines={[
                { step: 0, tex: 'x = \\tfrac{\\pi}{6} + 2\\pi k,\\quad x = \\tfrac{5\\pi}{6} + 2\\pi k' },
                { step: 1, tex: 'k = 0:\\ \\ \\tfrac{\\pi}{6},\\ \\tfrac{5\\pi}{6}\\ \\checkmark', tone: 'good' },
                { step: 2, tex: 'k = 1:\\ \\ \\tfrac{13\\pi}{6},\\ \\tfrac{17\\pi}{6}', tone: 'bad' },
                { step: 3, tex: 'k = -1:\\ \\ -\\tfrac{11\\pi}{6},\\ -\\tfrac{7\\pi}{6}', tone: 'bad' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'וזהויות שעוזרות לפשט',
      title: 'זהויות שימושיות',
      steps: ['סינוס 2x שווה 2', 'קוסינוס 2x שווה קוסינוס'],
      render: ({ step }) => {
        const a = 0.9;
        const [c, s] = [Math.cos(a), Math.sin(a)];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="במעגל היחידה: סינוס בריבוע ועוד קוסינוס בריבוע שווה 1"
                x={[-0.35, 1.3]}
                y={[-0.3, 1.15]}
                equal
                axes={false}
                curves={[{ param: (t) => [Math.cos(t), Math.sin(t)], t: [-0.15, PI / 2 + 0.15], tone: 'muted', width: 2 }]}
                segments={[
                  { from: [-0.2, 0], to: [1.2, 0], tone: 'muted', width: 2 },
                  { from: [0, 0], to: [c, s], tone: 'text', width: 3, label: { text: '1', dx: -16, dy: -6 } },
                  { from: [0, 0], to: [c, 0], tone: 'accent', width: 5, label: { text: 'cos x', dy: 30 } },
                  { from: [c, 0], to: [c, s], tone: 'primary', width: 5, label: { text: 'sin x', dx: 52, dy: 6 } },
                ]}
                angles={[
                  { vertex: [0, 0], from: [1, 0], to: [c, s], label: 'x', radius: 46 },
                  { vertex: [c, 0], from: [0, 0], to: [c, s], right: true },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 0, tex: '\\sin^2 x + \\cos^2 x = 1', tone: 'key' },
                { step: 1, tex: '\\sin 2x = 2\\sin x\\cos x' },
                { step: 2, tex: '\\cos 2x = \\cos^2 x - \\sin^2 x' },
                { step: 2, tex: '= 1 - 2\\sin^2 x = 2\\cos^2 x - 1' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'והנגזרות עם שרשרת?',
      title: 'נגזרות עם שרשרת',
      steps: ['סינוס 3x: הנגזרת', 'ה-3 יוצא מהשרשרת', 'סינוס בריבוע x', 'וקוסינוס בריבוע x'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="text"
          visual={
            <Plot
              ariaLabel="סינוס 3x צפוף פי 3 מסינוס x, ולכן גם תלול פי 3"
              x={[-0.2, 2 * PI + 0.3]}
              y={[-1.4, 1.5]}
              curves={[
                { f: Math.sin, tone: 'muted', width: 2, label: { text: 'sin x', at: 1.4, dy: -8 } },
                { f: (x) => Math.sin(3 * x), progress: step >= 1 ? ramp(stepTime, 2.5, 0, reduced || step > 1) : 0, label: { text: 'sin 3x', at: 2.2, dx: 4, dy: -12 } },
              ]}
              segments={waveTicks.segments}
              labels={waveTicks.labels}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: "(\\sin x)' = \\cos x,\\ \\ (\\cos x)' = -\\sin x" },
              { step: 1, tex: "(\\sin 3x)' = 3\\cos 3x", tone: 'key' },
              { step: 3, tex: "(\\sin^2 x)' = 2\\sin x\\cos x = \\sin 2x" },
              { step: 4, tex: "(\\cos^2 x)' = -2\\cos x\\sin x = -\\sin 2x" },
            ]}
          />
          <Tag show={step === 2}>ה-3 יוצא מהשרשרת</Tag>
        </Split>
      ),
    },
    {
      at: 'ומשיק לדוגמה',
      title: 'משיק בראשית',
      steps: ['f של 0 הוא 0', 'אז המשיק הוא y שווה 2x'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Plot
              ariaLabel="סינוס 2x והמשיק שלו בראשית, y שווה 2x"
              x={[-1.8, 1.8]}
              y={[-1.5, 1.5]}
              ticks={{ x: [-1, 1], y: [-1, 1] }}
              curves={[{ f: (x) => Math.sin(2 * x), label: { text: 'sin 2x', at: 0.9, dx: 6, dy: -14 } }]}
              segments={[{ from: [-0.7, -1.4], to: [0.7, 1.4], tone: 'accent', progress: step >= 2 ? ramp(stepTime, 1.2, 0, reduced) : 0, label: { text: 'y = 2x', t: 0.95, dx: -54, dy: 0 } }]}
              points={[{ at: [0, 0], tone: 'good', show: step >= 1 }]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: 'f(x) = \\sin 2x' },
              { step: 1, tex: "f(0) = 0,\\quad f'(0) = 2\\cos 0 = 2" },
              { step: 2, tex: 'y = 2x', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'f של x שווה סינוס x ועוד קוסינוס x',
      title: 'קיצון: sin x + cos x',
      steps: ['הנגזרת קוסינוס x פחות סינוס x', 'משווים לאפס: סינוס שווה קוסינוס', 'מחלקים בקוסינוס', 'אז x שווה פאי חלקי 4', 'ומותר לחלק בקוסינוס', 'בפאי חלקי 4 הערך הוא שורש 2', 'בחמש פאי חלקי 4 הערך', 'ובקצוות, ב-0 וב-2 פאי'],
      render: ({ step, stepTime, reduced }) => {
        const f = (x: number) => Math.sin(x) + Math.cos(x);
        const ticks = piTicks(
          [
            [PI / 4, 'π/4'],
            [(5 * PI) / 4, '5π/4'],
            [2 * PI, '2π'],
          ],
          { labelY: -0.5 },
        );
        return (
          <Split
            visual={
              <Plot
                ariaLabel="הגרף של סינוס x ועוד קוסינוס x בין 0 ל-2 פאי"
                x={[-0.3, 2 * PI + 0.4]}
                y={[-1.8, 1.9]}
                ticks={{ y: [-1, 1] }}
                curves={[{ f, domain: [0, 2 * PI], progress: step === 0 ? ramp(stepTime, 2.5, 0, reduced) : 1 }]}
                segments={[
                  ...ticks.segments,
                  { from: [PI / 4 - 0.7, Math.SQRT2], to: [PI / 4 + 0.7, Math.SQRT2], tone: 'accent', dashed: true, width: 2, show: step >= 4 },
                  { from: [(5 * PI) / 4 - 0.7, -Math.SQRT2], to: [(5 * PI) / 4 + 0.7, -Math.SQRT2], tone: 'accent', dashed: true, width: 2, show: step >= 4 },
                ]}
                labels={ticks.labels}
                points={[
                  { at: [PI / 4, Math.SQRT2], tone: 'good', label: '√2', place: 'n', show: step >= 6 },
                  { at: [(5 * PI) / 4, -Math.SQRT2], tone: 'accent', label: '−√2', place: 'e', show: step >= 7 },
                  { at: [0, 1], tone: 'muted', show: step >= 8 },
                  { at: [2 * PI, 1], tone: 'muted', label: '1', place: 'ne', show: step >= 8 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: 'f(x) = \\sin x + \\cos x,\\ \\ [0,\\,2\\pi]' },
                { step: 1, tex: "f'(x) = \\cos x - \\sin x" },
                { step: 2, tex: '\\sin x = \\cos x' },
                { step: 3, tex: '\\tan x = 1' },
                { step: 4, tex: 'x = \\tfrac{\\pi}{4},\\ \\ \\tfrac{5\\pi}{4}', tone: 'key' },
                { step: 5, node: <span>מותר לחלק: כש-<Tex>\cos x = 0</Tex>, <Tex>\sin x \neq 0</Tex></span> },
                { step: 6, tex: 'f(\\tfrac{\\pi}{4}) = \\sqrt2\\ \\ \\max', tone: 'good' },
                { step: 7, tex: 'f(\\tfrac{5\\pi}{4}) = -\\sqrt2\\ \\ \\min' },
                { step: 8, tex: 'f(0) = f(2\\pi) = 1' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'f של x שווה x ועוד 2 קוסינוס x',
      title: 'קיצון: x + 2cos x',
      steps: ['הנגזרת: 1 פחות 2 סינוס x', 'מתאפסת כשסינוס x שווה חצי', 'נשתמש בנגזרת השנייה', 'בפאי חלקי 6 היא שלילית', 'בחמש פאי חלקי 6 היא חיובית'],
      render: ({ step, stepTime, reduced }) => <XPlusCos step={step} draw={step === 0 ? ramp(stepTime, 2.5, 0, reduced) : 1} ends={0} />,
    },
    {
      at: 'עכשיו הקצוות.',
      title: 'הקצוות מנצחים',
      steps: ['ב-0 הערך הוא 2', 'וב-2 פאי הערך הוא', 'רגע, אז הערך הגבוה ביותר', 'בדיוק. המקסימום המוחלט', 'לכן כששואלים על'],
      render: ({ step }) => <XPlusCos step={5} draw={1} ends={step} />,
    },
    {
      at: 'f של x שווה סינוס בריבוע x',
      title: 'גבעה אחת: sin²x',
      steps: ['הנגזרת סינוס 2x', 'בפאי חלקי 2 מקסימום', 'הגרף נראה כמו גבעה'],
      render: ({ step, stepTime, reduced }) => {
        const ticks = piTicks(
          [
            [PI / 2, 'π/2'],
            [PI, 'π'],
          ],
          { labelY: -0.3 },
        );
        return (
          <Split
            visual={
              <Plot
                ariaLabel="סינוס בריבוע x בין 0 לפאי: גבעה אחת מעל הציר"
                x={[-0.3, PI + 0.4]}
                y={[-1.2, 1.4]}
                ticks={{ y: [1] }}
                curves={[
                  { f: (x) => Math.sin(x) ** 2, domain: [0, PI], progress: step === 0 ? ramp(stepTime, 2.5, 0, reduced) : 1, label: { text: 'sin²x', at: 2.4, dx: 10 } },
                  { f: (x) => Math.sin(2 * x), domain: [0, PI], tone: 'accent', dashed: true, width: 2, show: step >= 1, label: { text: "f'", at: 2.6, dx: 4, dy: 22 } },
                ]}
                areas={[{ f: (x) => Math.sin(x) ** 2, from: 0, to: PI, show: step >= 3, progress: step > 3 || reduced ? 1 : ramp(stepTime, 1.5) }]}
                segments={ticks.segments}
                labels={ticks.labels}
                points={[
                  { at: [PI / 2, 1], tone: 'good', label: 'max', place: 'n', show: step >= 2 },
                  { at: [0, 0], tone: 'accent', show: step >= 2 },
                  { at: [PI, 0], tone: 'accent', show: step >= 2 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: 'f(x) = \\sin^2 x,\\ \\ [0,\\,\\pi]' },
                { step: 1, tex: "f'(x) = \\sin 2x = 0" },
                { step: 1, tex: 'x = 0,\\ \\tfrac{\\pi}{2},\\ \\pi' },
                { step: 2, tex: '\\max\\,(\\tfrac{\\pi}{2},\\,1)', tone: 'good' },
                { step: 2, tex: '\\min\\,(0,\\,0),\\ (\\pi,\\,0)' },
                { step: 3, node: <span>גבעה אחת שלמה מעל הציר</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אחת: מחשבון במעלות.',
      title: 'חמש טעויות',
      steps: ['שתיים: לשכוח את משפחת', 'שלוש: לשכוח את המקדם', 'ארבע: לחלק בסינוס', 'במקרה כזה עדיף', 'חמש: לשכוח את הקצוות'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="\text{DEG}" right="\text{RAD}" note="בחדו״א המחשבון ברדיאנים" />
          <Mistake show={step >= 1} current={step === 1} wrong="x = \alpha + 2\pi k" right="+\ \ x = \pi - \alpha + 2\pi k" note="המשפחה השנייה של sin" />
          <Mistake show={step >= 2} current={step === 2} wrong="(\sin 3x)' = \cos 3x" right="3\cos 3x" />
          <Mistake show={step >= 3} current={step === 3 || step === 4} wrong="\sin x\cos x = \sin x \Rightarrow \cos x = 1" right={step >= 4 ? '\\sin x\\,(\\cos x - 1) = 0' : undefined} note="מחלקים ב-sin x ומאבדים פתרונות" />
          <Mistake show={step >= 5} current={step === 5} wrong="\max = f(x_0)" right="f(0),\ f(2\pi)" note="בתחום סגור בודקים גם את הקצוות" />
        </Cards>
      ),
    },
    {
      at: 'רדיאנים תמיד.',
      title: 'לסיכום',
      steps: ['סינוס נגזר לקוסינוס', 'במשוואות, כל משפחות', 'ובתחום סגור, הקצוות', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="יחידות" current={step === 0}>
              <span className="vz-big">RAD</span>
            </InfoCard>
            <InfoCard show={step >= 1} title="נגזרות" current={step === 1}>
              <Tex>{'\\sin \\to \\cos'}</Tex>
              <Tex>{'\\cos \\to -\\sin'}</Tex>
              <Tex>{'\\tan \\to \\tfrac{1}{\\cos^2 x}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="משוואות" current={step === 2}>
              <span>כל משפחות הפתרונות, רק מה שבתחום</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="תחום סגור" current={step === 3}>
              <span>משווים קיצון מול קצוות</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 4}>הבא: 6ד · e ו-ln</Tag>
        </div>
      ),
    },
  ],
};

/** x + 2cos x on [0, 2π]: the local extrema, then the end points that beat them. */
function XPlusCos({ step, draw, ends }: { step: number; draw: number; ends: number }) {
  const f = (x: number) => x + 2 * Math.cos(x);
  const ticks = piTicks(
    [
      [PI / 6, 'π/6'],
      [(5 * PI) / 6, '5π/6'],
      [2 * PI, '2π'],
    ],
    { tick: 0.2, labelY: -0.95 },
  );
  const lines =
    ends === 0
      ? [
          { step: 0, tex: 'f(x) = x + 2\\cos x,\\ \\ [0,\\,2\\pi]' },
          { step: 1, tex: "f'(x) = 1 - 2\\sin x" },
          { step: 2, tex: '\\sin x = \\tfrac12:\\ \\ x = \\tfrac{\\pi}{6},\\ \\tfrac{5\\pi}{6}', tone: 'key' as const },
          { step: 3, tex: "f''(x) = -2\\cos x" },
          { step: 4, tex: "f''(\\tfrac{\\pi}{6}) < 0:\\ \\max,\\ \\ f \\approx 2.26", tone: 'good' as const },
          { step: 5, tex: "f''(\\tfrac{5\\pi}{6}) > 0:\\ \\min,\\ \\ f \\approx 0.89" },
        ]
      : [
          { step: 0, tex: '\\max \\approx 2.26,\\quad \\min \\approx 0.89' },
          { step: 1, tex: 'f(0) = 2' },
          { step: 2, tex: 'f(2\\pi) = 2\\pi + 2 \\approx 8.28', tone: 'good' as const },
          { step: 3, node: <span>גבוה בהרבה מהמקסימום שמצאנו!</span>, tone: 'bad' as const },
        ];
  return (
    <Split
      visual={
        <Plot
          ariaLabel="x ועוד 2 קוסינוס x: מקסימום מקומי ליד פאי חלקי 6, אבל הערך הגבוה ביותר בקצה 2 פאי"
          x={[-0.3, 2 * PI + 0.5]}
          y={[-1.2, 9.2]}
          ticks={{ y: [2, 4, 6, 8] }}
          curves={[{ f, domain: [0, 2 * PI], progress: draw }]}
          segments={ticks.segments}
          labels={ticks.labels}
          points={[
            { at: [PI / 6, f(PI / 6)], tone: 'accent', label: 'max', place: 'n', show: step >= 4 },
            { at: [(5 * PI) / 6, f((5 * PI) / 6)], tone: 'accent', label: 'min', place: 's', show: step >= 5 },
            { at: [0, 2], tone: 'muted', show: ends >= 1 },
            { at: [2 * PI, f(2 * PI)], tone: 'good', label: ends >= 4 ? 'מקס׳ מוחלט' : '8.28', place: 'w', r: ends >= 4 ? 9 : 6, show: ends >= 2 },
          ]}
        />
      }
    >
      <Ledger step={ends === 0 ? step : ends} keep={3} lines={lines} />
      {ends > 0 && <Tag show={ends >= 5}>הערך הגדול ביותר בתחום: משווים קיצון מול קצוות</Tag>}
    </Split>
  );
}

void Reveal;

export default visuals;
