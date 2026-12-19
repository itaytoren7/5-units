import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex, ramp } from '../kit';
import { Plot, type PlotPoint, type PlotProps, type PlotSegment } from '../plot';
import { angleArc, arrow, cis, type XY } from '../widgets/complex-calc';
import type { EpisodeVisuals } from '../types';

/* 5ב · מישור גאוס, הצגה קוטבית ומשפט דה-מואבר. Each scene starts on the caption sentence in `at`. */

const SQ3 = Math.sqrt(3);

/** The Gauss plane: equal units, Re/Im axis names, labels big enough for half a board. */
function Plane(props: Omit<PlotProps, 'equal' | 'axisNames'>) {
  return <Plot equal axisNames={{ x: 'Re', y: 'Im' }} width={440} height={380} size={26} {...props} />;
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'כן, וזה הרגע',
      title: 'מאלגברה לציור',
      steps: ['כפל הופך לסיבוב', 'מה שהיה פתיחת סוגריים'],
      render: ({ step, stepTime, reduced }) => {
        const p = step < 1 ? 0 : ramp(stepTime, 1.6, 0.3, reduced);
        const z = cis(1.6, 20);
        const w = cis(1.6 + 0.6 * p, 20 + 60 * p);
        return (
          <Split
            visual={
              <Plane
                ariaLabel="כפל מסובב ומותח את החץ"
                x={[-1, 2.8]}
                y={[-0.4, 2.6]}
                segments={[arrow(z, 'muted', { dashed: p > 0 }), arrow(w, p > 0 ? 'accent' : 'primary', { show: p > 0 })]}
                extra={(map) => (p > 0 ? angleArc(map, { from: 20, to: 20 + 60 * p, radius: 60, tone: 'accent', label: 'סיבוב', size: 22 }) : null)}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span>מרוכבים נהיים יפים כשמציירים</span> },
                { step: 1, node: <span>כפל = סיבוב, חזקה = סיבוב כפול</span>, tone: 'key' },
                { step: 2, node: <span>פתיחת סוגריים ← חישוב של שורה</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'כל מספר מרוכב a ועוד bi מתאים לנקודה',
      title: 'מישור גאוס',
      steps: ['הציר האופקי הוא הציר הממשי'],
      render: ({ step }) => (
        <Split
          visual={
            <Plane
              ariaLabel="המספר 3 ועוד 2i הוא הנקודה 3, 2"
              x={[-1, 4.6]}
              y={[-1, 3]}
              ticks={{ x: [1, 2, 3, 4], y: [1, 2] }}
              segments={[
                { from: [3, 0], to: [3, 2], tone: 'muted', dashed: true, label: { text: 'b = 2', dx: 38, dy: 6 } },
                { from: [0, 2], to: [3, 2], tone: 'muted', dashed: true, label: { text: 'a = 3', dy: -12 } },
                { from: [-0.9, 0], to: [4.5, 0], tone: 'primary', width: 5, show: step >= 1 },
                { from: [0, -0.9], to: [0, 2.9], tone: 'accent', width: 5, show: step >= 1 },
              ]}
              points={[{ at: [3, 2], label: '3+2i', place: 'ne' }]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: 'a + bi \\;\\longleftrightarrow\\; (a,\\ b)', tone: 'key' },
              { step: 1, node: <span>אופקי: הציר הממשי · אנכי: הציר המדומה</span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואיפה נמצא הצמוד?',
      title: 'הצמוד ו-z−',
      steps: ['שיקוף של הנקודה במראה', 'ומינוס z הוא שיקוף'],
      render: ({ step, stepTime, reduced }) => {
        const flip = step < 1 ? 0 : step === 1 ? ramp(stepTime, 1.1, 0.2, reduced) : 1;
        const turn = step < 2 ? 0 : ramp(stepTime, 1.2, 0.2, reduced);
        const z: XY = [3, 2];
        const points: PlotPoint[] = [
          { at: z, label: 'z', place: 'ne' },
          { at: [3, 2 - 4 * flip], label: flip > 0.95 ? 'z̄' : undefined, place: 'se', tone: 'accent', show: flip > 0 },
          { at: [3 - 6 * turn, 2 - 4 * turn], label: turn > 0.95 ? '−z' : undefined, place: 'sw', tone: 'good', show: turn > 0 },
        ];
        return (
          <Split
            visual={
              <Plane
                ariaLabel="הצמוד הוא שיקוף בציר הממשי, ומינוס z הוא שיקוף דרך הראשית"
                x={[-4.2, 4.4]}
                y={[-3, 3]}
                ticks={{ x: [-3, 3], y: [-2, 2] }}
                segments={[
                  { from: [3, 2], to: [3, -2], tone: 'muted', dashed: true, show: flip > 0.95 },
                  { from: [3, 2], to: [-3, -2], tone: 'muted', dashed: true, show: turn > 0.95 },
                ]}
                points={points}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span><Tex>{'\\bar z'}</Tex>: שיקוף בציר הממשי</span>, tone: 'key' },
                { step: 2, node: <span><Tex>-z</Tex>: שיקוף דרך הראשית</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'מה זה ערך מוחלט של מספר מרוכב?',
      title: 'ערך מוחלט = מרחק',
      steps: ['המרחק מראשית הצירים', 'לפי פיתגורס', 'הערך המוחלט של 3 ועוד 4i'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Plane
              ariaLabel="הערך המוחלט של 3 ועוד 4i הוא המרחק מהראשית, 5"
              x={[-1.2, 5.2]}
              y={[-0.7, 4.7]}
              ticks={{ x: [1, 2, 3, 4], y: [1, 2, 3, 4] }}
              segments={[
                { from: [0, 0], to: [3, 0], tone: 'muted', width: 3, dashed: true, show: step >= 2, label: { text: '3', dy: -12 } },
                { from: [3, 0], to: [3, 4], tone: 'muted', width: 3, dashed: true, show: step >= 2, label: { text: '4', dx: 18, dy: 6 } },
                { from: [0, 0], to: [3, 4], tone: 'accent', width: 4, progress: step < 1 ? 0 : step === 1 ? ramp(stepTime, 1, 0.2, reduced) : 1, label: step >= 3 ? { text: '5', dx: -18, dy: -6 } : undefined },
              ]}
              angles={[{ vertex: [3, 0], from: [0, 0], to: [3, 4], right: true, show: step >= 2, tone: 'muted' }]}
              points={[{ at: [3, 4], label: '3+4i', place: 'e' }]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span><Tex>|z|</Tex> = המרחק מהראשית</span>, tone: 'key' },
              { step: 2, tex: '|a + bi| = \\sqrt{a^2 + b^2}' },
              { step: 3, tex: '|3 + 4i| = \\sqrt{9 + 16} = 5', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ושתי תכונות חשובות.',
      title: 'שתי תכונות',
      steps: ['אחת: הערך המוחלט של z1 פחות z2', 'זה יהיה קריטי', 'שתיים: הערך המוחלט של מכפלה', 'וערך מוחלט בריבוע'],
      render: ({ step }) => (
        <Split
          visual={
            <Plane
              ariaLabel="המרחק בין שתי נקודות הוא הערך המוחלט של ההפרש"
              x={[-0.6, 5]}
              y={[-0.6, 3.8]}
              ticks={{ x: [1, 2, 3, 4], y: [1, 2, 3] }}
              segments={[{ from: [1, 1], to: [4, 3], tone: 'accent', width: 4, show: step >= 1, label: { text: '|z₁−z₂|', dx: -30, dy: -16 } }]}
              points={[
                { at: [1, 1], label: 'z₁', place: 'sw', show: step >= 1 },
                { at: [4, 3], label: 'z₂', place: 'ne', show: step >= 1 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span><Tex>{'|z_1 - z_2|'}</Tex> = המרחק בין הנקודות</span>, tone: 'key' },
              { step: 2, node: <span>הבסיס של מקומות גאומטריים</span> },
              { step: 3, tex: '|z_1 z_2| = |z_1|\\,|z_2|' },
              { step: 4, tex: '|z|^2 = z\\,\\bar z' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ומה זו הזווית?',
      title: 'הזווית θ',
      steps: ['הזווית שהקו מראשית', 'הטנגנס שלה הוא b חלקי a'],
      render: ({ step, stepTime, reduced }) => {
        const z: XY = [2, 3];
        const theta = (Math.atan2(3, 2) * 180) / Math.PI;
        return (
          <Split
            visual={
              <Plane
                ariaLabel="הזווית נמדדת מהכיוון החיובי של הציר הממשי, נגד כיוון השעון"
                x={[-1.2, 3.8]}
                y={[-0.6, 3.6]}
                ticks={{ x: [2], y: [1, 2, 3] }}
                segments={[
                  arrow(z, 'primary'),
                  { from: [2, 0], to: [2, 3], tone: 'muted', dashed: true, show: step >= 2, label: { text: 'b', dx: 16, dy: 6 } },
                  { from: [0, 0], to: [2, 0], tone: 'muted', dashed: true, show: step >= 2, label: { text: 'a', dy: 30 } },
                ]}
                points={[{ at: z, label: 'z', place: 'ne' }]}
                extra={(map) => (step >= 1 ? angleArc(map, { to: theta, radius: 44, label: 'θ', progress: step === 1 ? ramp(stepTime, 1.2, 0.3, reduced) : 1 }) : null)}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>מהציר הממשי החיובי, נגד כיוון השעון</span>, tone: 'key' },
                { step: 2, tex: '\\tan\\theta = \\dfrac{b}{a}' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אז פשוט עושים ארקטנגנס',
      title: 'המלכודת של המחשבון',
      steps: ['זה בדיוק המלכודת', 'המחשבון נותן תמיד', 'אז תמיד מסתכלים קודם'],
      render: ({ step }) => (
        <Split
          visual={
            <Plane
              ariaLabel="המחשבון מכיר רק את חצי המישור הימני; הסימנים של a ו-b קובעים את הרביע"
              x={[-3, 3]}
              y={[-2.6, 2.6]}
              polygons={[{ points: [[0, -2.6], [3, -2.6], [3, 2.6], [0, 2.6]], fill: true, tone: 'primary', show: step >= 2, width: 0 }]}
              labels={[
                { at: [1.5, 1.4], text: '(+, +)', tone: 'good', show: step >= 3 },
                { at: [-1.5, 1.4], text: '(−, +)', tone: 'accent', show: step >= 3 },
                { at: [-1.5, -1.6], text: '(−, −)', tone: 'accent', show: step >= 3 },
                { at: [1.5, -1.6], text: '(+, −)', tone: 'good', show: step >= 3 },
                { at: [1.5, 0.3], text: '(−90°, 90°)', tone: 'primary', size: 22, show: step === 2 },
              ]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>ארקטנגנס במחשבון? זו המלכודת</span>, tone: 'bad' },
              { step: 2, node: <span>המחשבון: רק בין <Tex>{'-90^\\circ'}</Tex> ל-<Tex>{'90^\\circ'}</Tex></span> },
              { step: 3, node: <span>קודם רביע, לפי הסימנים של a ו-b</span>, tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'בוא נעבור על ארבע דוגמאות.',
      title: 'ארבע דוגמאות',
      steps: ['1 ועוד i: רביע ראשון', 'מינוס 1 ועוד i שורש 3', 'מינוס 2 פחות 2i', 'ומינוס 3i', 'בדוגמה של 120', 'ואז מוסיפים 180', 'הכלל הפשוט'],
      render: ({ step, stepTime, reduced }) => {
        const examples: Array<{ z: XY; theta: number; label: string; place: PlotPoint['place'] }> = [
          { z: [1, 1], theta: 45, label: '1+i', place: 'ne' },
          { z: [-1, SQ3], theta: 120, label: '−1+i√3', place: 'nw' },
          { z: [-2, -2], theta: 225, label: '−2−2i', place: 'sw' },
          { z: [0, -3], theta: 270, label: '−3i', place: 'e' },
        ];
        const current = step >= 1 && step <= 4 ? step - 1 : step >= 5 && step <= 6 ? 1 : -1;
        const grow = ramp(stepTime, 1.1, 0.2, reduced);
        return (
          <Split
            visual={
              <Plane
                ariaLabel="ארבע נקודות ברביעים שונים והזוויות שלהן"
                x={[-3.8, 3.0]}
                y={[-3.4, 2.4]}
                ticks={{ x: [-2, 1], y: [-3, 1] }}
                segments={examples.map((example, index) => arrow(example.z, index === current ? 'primary' : 'muted', { show: step > index, width: index === current ? 3 : 2 }))}
                points={examples.map((example, index) => ({ at: example.z, label: example.label, place: example.place, tone: index === current ? 'primary' : 'muted', show: step > index }))}
                extra={(map) => (
                  <>
                    {current >= 0 && step <= 4 && angleArc(map, { to: examples[current].theta, radius: 40, label: `${examples[current].theta}°`, progress: grow, size: 24 })}
                    {step === 5 && angleArc(map, { to: -60, radius: 40, label: '−60°', tone: 'bad', progress: grow, dashed: true, size: 24 })}
                    {step === 5 && angleArc(map, { to: 120, radius: 40, tone: 'muted', size: 0 })}
                    {step === 6 && angleArc(map, { to: 120, radius: 40, label: '120°', tone: 'good', progress: grow, size: 24 })}
                  </>
                )}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '1+i:\\ \\ r = \\sqrt2,\\ \\theta = 45^\\circ' },
                { step: 2, tex: '-1+i\\sqrt3:\\ \\ r = 2,\\ \\theta = 120^\\circ' },
                { step: 3, tex: '-2-2i:\\ \\ r = 2\\sqrt2,\\ \\theta = 225^\\circ' },
                { step: 4, tex: '-3i:\\ \\ r = 3,\\ \\theta = 270^\\circ' },
                { step: 5, tex: '\\arctan\\dfrac{\\sqrt3}{-1} = -60^\\circ', tone: 'bad' },
                { step: 6, tex: '-60^\\circ + 180^\\circ = 120^\\circ', tone: 'good' },
                { step: 7, node: <span>משרטטים ← זווית חדה עם הציר ← רביע</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'עכשיו כותבים את z בעזרת הערך המוחלט',
      title: 'הצגה קוטבית',
      steps: ['בקיצור כותבים r cis'],
      render: ({ step }) => {
        const z = cis(2, 50);
        return (
          <Split
            visual={
              <Plane
                ariaLabel="r הוא האורך, θ הזווית; ההיטלים הם r קוסינוס ו-r סינוס"
                x={[-0.6, 2.7]}
                y={[-0.6, 2.2]}
                segments={[
                  arrow(z, 'primary', { label: { text: 'r', dx: -14, dy: -8 } }),
                  { from: [z[0], 0], to: z, tone: 'muted', dashed: true, label: { text: 'r sinθ', dx: 46, dy: 6 } },
                  { from: [0, 0], to: [z[0], 0], tone: 'muted', dashed: true, label: { text: 'r cosθ', dy: 30 } },
                ]}
                extra={(map) => angleArc(map, { to: 50, radius: 40, label: 'θ' })}
              />
            }
          >
            <Ledger
              size="lg"
              step={step}
              lines={[
                { step: 0, tex: 'z = r(\\cos\\theta + i\\sin\\theta)' },
                { step: 1, tex: 'z = r\\operatorname{cis}\\theta', tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואיך חוזרים להצגה אלגברית?',
      title: 'חזרה לאלגברית',
      steps: ['מציבים ומפשטים', '2 cis 120 שווה', 'חזרנו בדיוק למקום'],
      render: ({ step }) => (
        <Split
          visual={
            <Plane
              ariaLabel="2 cis 120 הוא מינוס 1 ועוד i שורש 3"
              x={[-1.9, 1.2]}
              y={[-0.5, 2.2]}
              ticks={{ x: [-1, 1], y: [1] }}
              segments={[
                arrow([-1, SQ3], 'primary'),
                { from: [-1, 0], to: [-1, SQ3], tone: 'muted', dashed: true, show: step >= 2, label: { text: '√3', dx: -24, dy: 6 } },
              ]}
              points={[{ at: [-1, SQ3], label: '−1+i√3', place: 'ne', tone: step >= 3 ? 'good' : 'primary', show: step >= 2 }]}
              extra={(map) => angleArc(map, { to: 120, radius: 32, label: '120°', size: 22 })}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>מציבים את cos ו-sin, ומפשטים</span> },
              { step: 2, tex: '2\\operatorname{cis}120^\\circ = 2\\left(-\\tfrac12 + i\\,\\tfrac{\\sqrt3}{2}\\right)' },
              { step: 2, tex: '= -1 + i\\sqrt3', tone: 'good' },
              { step: 3, node: <span>בדיוק הנקודה שממנה התחלנו</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ולמה זה נוח יותר?',
      title: 'כפל: כופלים r, מחברים זוויות',
      steps: ['כי בכפל כופלים', '2 cis 30 כפול 3 cis 60', 'ובחילוק מחלקים'],
      render: ({ step, stepTime, reduced }) => {
        const p = step < 2 ? 0 : step === 2 ? ramp(stepTime, 1.8, 0.5, reduced) : 1;
        const moving = cis(2 * (1 + 2 * p), 30 + 60 * p);
        const segments: PlotSegment[] = [arrow(cis(2, 30), 'primary', { label: { text: '2 cis30°', dx: 50, dy: 10 } }), arrow(cis(3, 60), 'accent', { show: step >= 2, label: { text: '3 cis60°', dx: 52, dy: 0 } })];
        if (p > 0) segments.push(arrow(moving, 'good', { label: p > 0.95 ? { text: '6i', dx: 22, dy: 0, t: 0.95 } : undefined }));
        return (
          <Split
            visual={
              <Plane
                ariaLabel="מכפלה: האורכים 2 ו-3 נכפלים ל-6, הזוויות 30 ו-60 מתחברות ל-90"
                x={[-3.6, 4.8]}
                y={[-0.6, 6.4]}
                ticks={{ x: [2], y: [2, 4] }}
                segments={segments}
                extra={(map) => (p > 0 ? angleArc(map, { to: 30 + 60 * p, radius: 30, tone: 'good', size: 0 }) : null)}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: 'r_1\\operatorname{cis}\\theta_1 \\cdot r_2\\operatorname{cis}\\theta_2 = r_1 r_2\\operatorname{cis}(\\theta_1 + \\theta_2)', tone: 'key' },
                { step: 2, tex: '2\\operatorname{cis}30^\\circ \\cdot 3\\operatorname{cis}60^\\circ = 6\\operatorname{cis}90^\\circ = 6i', tone: 'good' },
                { step: 3, tex: '\\dfrac{r_1\\operatorname{cis}\\theta_1}{r_2\\operatorname{cis}\\theta_2} = \\dfrac{r_1}{r_2}\\operatorname{cis}(\\theta_1 - \\theta_2)' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה המשמעות הגאומטרית?',
      title: 'כפל = מתיחה וסיבוב',
      steps: ['כפל ב-r cis תטא הוא מתיחה', 'למשל, כפל ב-i'],
      render: ({ step, stepTime, reduced }) => {
        const p = step < 2 ? 0 : ramp(stepTime, 1.6, 0.6, reduced);
        const base = Math.atan2(1, 2) * (180 / Math.PI);
        const moving = cis(Math.sqrt(5), base + 90 * p);
        return (
          <Split
            visual={
              <Plane
                ariaLabel="כפל ב-i מסובב את 2 ועוד i ב-90 מעלות ל-מינוס 1 ועוד 2i"
                x={[-2, 3]}
                y={[-0.8, 3]}
                ticks={{ x: [-1, 1, 2], y: [1, 2] }}
                segments={[arrow([2, 1], 'primary'), arrow(moving, 'good', { show: p > 0 })]}
                points={[
                  { at: [2, 1], label: '2+i', place: 'e' },
                  { at: [-1, 2], label: 'i(2+i) = −1+2i', place: 'n', tone: 'good', show: p > 0.97 },
                ]}
                extra={(map) => (p > 0 ? angleArc(map, { from: base, to: base + 90 * p, radius: 52, tone: 'accent', label: '90°', size: 22 }) : null)}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>כפל ב-<Tex>{'r\\operatorname{cis}\\theta'}</Tex>: מתיחה פי r וסיבוב ב-θ</span>, tone: 'key' },
                { step: 2, tex: 'i = 1\\operatorname{cis}90^\\circ' },
                { step: 2, tex: 'i\\,(2 + i) = -1 + 2i', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'והעלאה בחזקה?',
      title: 'משפט דה-מואבר',
      steps: ['זה משפט דה-מואבר', 'מעלים את הערך המוחלט'],
      render: ({ step, stepTime, reduced }) => {
        const shown = step < 1 ? 1 : step === 1 ? 1 + (reduced ? 5 : Math.min(5, stepTime / 0.9)) : 6;
        const names = ['z', 'z²', 'z³', 'z⁴', 'z⁵', 'z⁶'];
        const powers = names.map((_, index) => cis(Math.pow(1.2, index + 1), 40 * (index + 1)));
        const last = Math.floor(shown) - 1;
        return (
          <Split
            visual={
              <Plane
                ariaLabel="החזקות של z מסתובבות ומתרחקות: בכל חזקה הזווית גדלה ב-40 מעלות והאורך פי 1.2"
                x={[-3.7, 3.0]}
                y={[-3.1, 2.6]}
                segments={[
                  ...powers.slice(0, -1).map((point, index) => ({ from: point, to: powers[index + 1], tone: 'muted' as const, dashed: true, show: index + 1 < shown })),
                  arrow(powers[Math.max(0, last)], 'accent'),
                ]}
                points={powers.map((point, index) => ({ at: point, label: names[index], place: index === 4 ? 'sw' : index === 5 ? 'se' : 'ne', tone: index === last ? 'accent' : 'primary', show: index < shown }))}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: '(r\\operatorname{cis}\\theta)^n = r^n\\operatorname{cis}(n\\theta)', tone: 'key' },
                { step: 2, node: <span>הערך המוחלט בחזקה, הזווית כפול n</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: '1 ועוד i בחזקת 8.',
      title: '(1+i) בחזקת 8',
      steps: ['בדרך האלגברית זה סיוט', 'בדרך הקוטבית', 'בחזקת 8: שורש 2', 'אז 16 cis 360'],
      render: ({ step, stepTime, reduced }) => {
        const powers = Array.from({ length: 8 }, (_, index) => cis(Math.pow(Math.SQRT2, index + 1), 45 * (index + 1)));
        const shown = step < 3 ? 1 : step === 3 ? 1 + (reduced ? 7 : Math.min(7, stepTime / 0.75)) : 8;
        return (
          <Split
            visual={
              <Plane
                ariaLabel="החזקות של 1 ועוד i מסתובבות ב-45 מעלות כל פעם; החזקה השמינית היא 16"
                x={[-6.5, 17.5]}
                y={[-9.8, 4]}
                ticks={{ x: [8], y: [-8, 4] }}
                segments={[
                  ...powers.slice(0, -1).map((point, index) => ({ from: point, to: powers[index + 1], tone: 'muted' as const, dashed: true, show: index + 1 < shown })),
                  arrow(powers[Math.max(0, Math.floor(shown) - 1)], Math.floor(shown) === 8 ? 'good' : 'accent'),
                ]}
                points={powers.map((point, index) => ({
                  at: point,
                  r: 5,
                  label: index === 0 ? '1+i' : index === 7 ? '16' : undefined,
                  place: index === 7 ? 'n' : 'ne',
                  tone: index === 7 ? 'good' : 'primary',
                  show: index < shown,
                }))}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: '(1+i)^8 = \\;?' },
                { step: 1, node: <span>לפתוח סוגריים שמונה פעמים? סיוט</span>, tone: 'bad' },
                { step: 2, tex: '1 + i = \\sqrt2\\operatorname{cis}45^\\circ', tone: 'key' },
                { step: 3, tex: '(\\sqrt2)^8 = 16,\\quad 8 \\cdot 45^\\circ = 360^\\circ' },
                { step: 4, tex: '16\\operatorname{cis}360^\\circ = 16', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ודוגמה שנייה: מינוס 1 ועוד i שורש 3',
      title: '(−1+i√3) בחזקת 5',
      steps: ['זה 2 cis 120', 'בחזקת 5: 32 cis 600', 'ועכשיו מורידים 360', 'הקוסינוס של 240', 'התשובה: מינוס 16'],
      render: ({ step, stepTime, reduced }) => {
        const spin = step < 2 ? 0 : step === 2 ? ramp(stepTime, 2.2, 0.2, reduced) : 1;
        return (
          <Split
            visual={
              <Plane
                ariaLabel="600 מעלות הן סיבוב שלם ועוד 240"
                x={[-1.9, 1.9]}
                y={[-1.9, 1.7]}
                segments={[
                  arrow(cis(1.3, 120), 'primary', { show: step >= 1 && step < 3 }),
                  arrow(cis(1.5, 240), step >= 3 ? 'good' : 'accent', { show: spin > 0.97 }),
                ]}
                extra={(map) => (
                  <>
                    {step >= 1 && step < 3 && angleArc(map, { to: 120, radius: 26, tone: 'primary', label: '120°', size: 22, labelRadius: 52 })}
                    {step === 2 && angleArc(map, { to: 600, radius: 40, tone: 'accent', progress: spin, label: spin > 0.97 ? '600°' : undefined, size: 22 })}
                    {step >= 3 && angleArc(map, { to: 240, radius: 44, tone: 'good', label: '240°', size: 22 })}
                  </>
                )}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '-1 + i\\sqrt3 = 2\\operatorname{cis}120^\\circ' },
                { step: 2, tex: '2^5 = 32,\\quad 5 \\cdot 120^\\circ = 600^\\circ' },
                { step: 3, tex: '600^\\circ - 360^\\circ = 240^\\circ', tone: 'key' },
                { step: 4, tex: '\\cos 240^\\circ = -\\tfrac12,\\quad \\sin 240^\\circ = -\\tfrac{\\sqrt3}{2}' },
                { step: 5, tex: '32\\operatorname{cis}240^\\circ = -16 - 16\\sqrt3\\,i', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואפשר לעבוד ברדיאנים?',
      title: 'מעלות ורדיאנים',
      steps: ['כן, בתנאי שעקביים', '45 מעלות הן פאי', 'ובמחשבון, המצב'],
      render: ({ step }) => {
        const pairs = [
          ['30^\\circ', '\\tfrac{\\pi}{6}'],
          ['45^\\circ', '\\tfrac{\\pi}{4}'],
          ['90^\\circ', '\\tfrac{\\pi}{2}'],
          ['180^\\circ', '\\pi'],
          ['360^\\circ', '2\\pi'],
        ];
        return (
          <div className="vz-center">
            <Tag show={step >= 1}>אפשר, בתנאי שעקביים</Tag>
            <Cards columns={3}>
              {pairs.map(([deg, rad]) => (
                <InfoCard key={deg} current={step === 2 && (deg.startsWith('45') || deg.startsWith('360'))}>
                  <Tex>{`${deg} = ${rad}`}</Tex>
                </InfoCard>
              ))}
            </Cards>
            <Tag show={step >= 3} tone="warn">
              המחשבון: DEG או RAD, בהתאם
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'עוד נקודה שתהיה קריטית',
      title: 'מתי שני מספרים שווים',
      steps: ['כי cis 30 ו-cis 390'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Plane
              ariaLabel="זווית 30 וזווית 390 מגיעות לאותה נקודה"
              x={[-1.7, 1.7]}
              y={[-1.5, 1.5]}
              circles={[{ center: [0, 0], r: 1, tone: 'muted', dashed: true }]}
              segments={[arrow(cis(1, 30), 'primary')]}
              points={[{ at: cis(1, 30), tone: step >= 1 ? 'good' : 'primary' }]}
              extra={(map) => (
                <>
                  {angleArc(map, { to: 30, radius: 30, tone: 'primary', size: 0 })}
                  {step >= 1 && angleArc(map, { to: 390, radius: 44, tone: 'accent', progress: ramp(stepTime, 1.8, 0.2, reduced), size: 0 })}
                </>
              )}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: 'r_1 = r_2,\\quad \\theta_1 = \\theta_2 + 360^\\circ k', tone: 'key' },
              { step: 1, tex: '\\operatorname{cis}30^\\circ = \\operatorname{cis}390^\\circ', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'אחת, הגדולה: לקחת את הזווית',
      title: 'ארבע טעויות נפוצות',
      steps: ['שתיים: לשכוח להעלות', 'שלוש: להשאיר זווית', 'ארבע: לערבב'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="\arg(-1+i\sqrt3) = -60^\circ" right="120^\circ" note="קודם בודקים רביע" />
          <Mistake show={step >= 1} current={step === 1} wrong="(2\operatorname{cis}120^\circ)^5 = 2\operatorname{cis}600^\circ" right="32\operatorname{cis}600^\circ" />
          <Mistake show={step >= 2} current={step === 2} wrong="32\operatorname{cis}600^\circ" right="32\operatorname{cis}240^\circ" note="מצמצמים לסיבוב אחד" />
          <Mistake show={step >= 3} current={step === 3} wrong="45^\circ + \tfrac{\pi}{2}" right="45^\circ + 90^\circ" note="יחידה אחת לאורך כל התרגיל" />
        </Cards>
      ),
    },
    {
      at: 'ערך מוחלט הוא מרחק מהראשית',
      title: 'לסיכום',
      steps: ['הזווית נמדדת מהציר', 'בכפל: כופלים', 'בחזקה: מעלים', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="ערך מוחלט" current={step === 0}>
              <span>
                <Tex>{'|z|'}</Tex> מרחק, <Tex>{'|z_1 - z_2|'}</Tex> מרחק בין נקודות
              </span>
            </InfoCard>
            <InfoCard show={step >= 1} title="זווית" current={step === 1}>
              <span>מהציר הממשי החיובי, ובודקים רביע</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="כפל" current={step === 2}>
              <Tex>{'r_1 r_2\\operatorname{cis}(\\theta_1 + \\theta_2)'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} title="חזקה" current={step === 3}>
              <Tex>{'r^n\\operatorname{cis}(n\\theta)'}</Tex>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 4}>
            <Tag>הבא: 5ג · הוצאת שורשים</Tag>
          </Reveal>
        </div>
      ),
    },
  ],
};

export default visuals;
