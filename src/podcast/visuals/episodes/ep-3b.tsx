import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, easeOut } from '../kit';
import type { PlotAngle, PlotPoint, PlotSegment } from '../plot';
import type { EpisodeVisuals } from '../types';
import { Figure, StepList, angleAt, arc, circumcenter, dist, foot, incenter, mid, onCircle, tangentCorner, toward, type P2 } from '../widgets/geometry';

/* 3ב · המעגל: זוויות, מיתרים, משיקים ומרובעים. Every point sits on the circle by construction. */

const O: P2 = [0, 0];
const R = 5;
const on = (degrees: number, r = R): P2 => onCircle(O, r, degrees);
const deg = (value: number) => `${Math.round(value)}°`;
const circle = (tone: 'muted' | 'text' | 'primary' = 'text', dashed = false) => [{ center: O, r: R, tone, dashed }];

// Inscribed-angle figures: arc AB from 250° to 330° (central 80°, inscribed 40°).
const ARC_A = 250;
const ARC_B = 330;

// Chord of length 8 in a circle of radius 5: half the central angle is asin(4/5).
const HALF8 = (Math.asin(4 / 5) * 180) / Math.PI;

// The triangle used for the two centres.
const TRI: [P2, P2, P2] = [
  [0, 0],
  [6, 0],
  [2, 4],
];

// A quadrilateral around a circle of radius 2: the sides touch it at 250°, 345°, 80° and 170°.
// Each corner is where two neighbouring tangents meet: A (170°,250°), B (250°,345°), C (345°,440°), D (80°,170°).
const TAN_AT = [250, 345, 80, 170];
const TAN_CORNERS: [number, number][] = [
  [170, 250],
  [250, 345],
  [345, 440],
  [80, 170],
];

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'רדיוס מחבר את המרכז',
      title: 'המושגים',
      steps: ['מיתר מחבר שתי נקודות', 'קוטר הוא מיתר', 'משיק נוגע במעגל', 'וחותך הוא ישר', 'זווית מרכזית היא', 'זווית היקפית היא'],
      render: ({ step }) => {
        const tone = (k: number) => (step === k ? 'primary' : 'muted');
        const width = (k: number) => (step === k ? 4.5 : 2);
        const T = on(235);
        const tDir: P2 = [Math.sin((235 * Math.PI) / 180), -Math.cos((235 * Math.PI) / 180)];
        const S1 = on(285);
        const S2 = on(335);
        const V = on(100);
        const terms = ['רדיוס', 'מיתר', 'קוטר', 'משיק', 'חותך', 'זווית מרכזית', 'זווית היקפית'];
        const notes = ['מהמרכז לנקודה על המעגל', 'בין שתי נקודות על המעגל', 'מיתר שעובר דרך המרכז', 'נוגע בנקודה אחת בלבד', 'חותך בשתי נקודות', 'הקודקוד במרכז', 'הקודקוד על המעגל, השוקיים מיתרים'];
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={circle()}
                segments={[
                  { from: O, to: on(60), tone: step === 0 || step === 5 ? 'primary' : 'muted', width: step === 0 || step === 5 ? 4.5 : 2 },
                  { from: on(120), to: on(165), tone: tone(1), width: width(1), show: step >= 1 },
                  { from: on(200), to: on(20), tone: tone(2), width: width(2), show: step >= 2 && step !== 5 },
                  { from: O, to: on(20), tone: 'primary', width: 4.5, show: step === 5 },
                  { from: toward(T, [T[0] + tDir[0], T[1] + tDir[1]], -2.6), to: toward(T, [T[0] + tDir[0], T[1] + tDir[1]], 2.6), tone: tone(3), width: width(3), show: step >= 3 },
                  { from: toward(S1, S2, -1.4), to: toward(S2, S1, -1.4), tone: tone(4), width: width(4), show: step >= 4 },
                  { from: V, to: on(20), tone: 'primary', width: 4.5, show: step >= 6 },
                  { from: V, to: on(60), tone: 'primary', width: 4.5, show: step >= 6 },
                ]}
                angles={[
                  { vertex: O, from: on(20), to: on(60), tone: step === 5 ? 'accent' : 'muted', show: step >= 5, radius: 30 },
                  { vertex: V, from: on(20), to: on(60), tone: 'accent', show: step >= 6, radius: 34 },
                ]}
                points={[
                  { at: O, tone: 'text', label: 'O', place: 'sw' },
                  { at: T, tone: step === 3 ? 'primary' : 'muted', show: step >= 3 },
                  { at: S1, tone: step === 4 ? 'primary' : 'muted', show: step >= 4 },
                  { at: S2, tone: step === 4 ? 'primary' : 'muted', show: step >= 4 },
                  { at: V, tone: 'primary', show: step >= 6 },
                ]}
              />
            }
          >
            <div className="vz-center">
              <p className="gx-big gx-t-primary">{terms[step]}</p>
              <p className="vz-note">{notes[step]}</p>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'מה צריך לדעת על מיתרים?',
      title: 'שלושה דברים על מיתרים',
      steps: ['אנך מהמרכז למיתר', 'מיתרים שווים נמצאים', 'ומיתרים שווים נשענים'],
      render: ({ step }) => {
        const A1 = on(270 - HALF8);
        const B1 = on(270 + HALF8);
        const M1 = mid(A1, B1);
        const A2 = on(35 - HALF8);
        const B2 = on(35 + HALF8);
        const M2 = mid(A2, B2);
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={circle()}
                curves={[arc(O, R, 270 - HALF8, 270 + HALF8, { tone: 'accent', width: 6, show: step >= 3 }), arc(O, R, 35 - HALF8, 35 + HALF8, { tone: 'accent', width: 6, show: step >= 3 })]}
                segments={[
                  { from: A1, to: M1, tone: step === 1 ? 'accent' : 'primary', width: 4.5 },
                  { from: M1, to: B1, tone: step === 1 ? 'accent' : 'primary', width: 4.5 },
                  { from: A2, to: B2, tone: 'primary', width: 4.5, show: step >= 2 },
                  { from: O, to: M1, tone: step === 2 ? 'good' : 'text', width: 3, show: step >= 1, label: step === 2 ? { text: 'd', dx: 12 } : undefined },
                  { from: O, to: M2, tone: 'good', width: 3, show: step === 2, label: { text: 'd', dx: -6, dy: -10 } },
                  { from: O, to: A1, tone: 'accent', width: 2.5, show: step >= 3 },
                  { from: O, to: B1, tone: 'accent', width: 2.5, show: step >= 3 },
                  { from: O, to: A2, tone: 'accent', width: 2.5, show: step >= 3 },
                  { from: O, to: B2, tone: 'accent', width: 2.5, show: step >= 3 },
                ]}
                angles={[
                  { vertex: M1, from: B1, to: O, right: true, tone: 'text', show: step >= 1 && step < 3 },
                  { vertex: M2, from: B2, to: O, right: true, tone: 'text', show: step === 2 },
                  { vertex: O, from: A1, to: B1, tone: 'accent', show: step >= 3, radius: 26 },
                  { vertex: O, from: A2, to: B2, tone: 'accent', show: step >= 3, radius: 26 },
                ]}
                points={[{ at: O, tone: 'text', label: 'O', place: 'n' }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>אנך מהמרכז חוצה את המיתר</span> },
                { step: 2, node: <span>מיתרים שווים ⇔ שווים במרחק מהמרכז</span> },
                { step: 3, node: <span>מיתרים שווים ⇔ קשתות וזוויות מרכזיות שוות</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'מאוד. מיתר באורך 16',
      title: 'דוגמה: מרחק מיתר מהמרכז',
      // The answer (6) is said 8 s into the second sentence; a separate step would be too short to show.
      steps: ['מורידים אנך מהמרכז'],
      render: ({ step, stepTime, reduced }) => {
        const A: P2 = [-8, -6];
        const B: P2 = [8, -6];
        const M: P2 = [0, -6];
        const drop = step >= 1 ? (reduced ? 1 : easeOut(stepTime / 1.2)) : 0;
        const answer = step >= 1 && (reduced || stepTime >= 7.6);
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={[{ center: O, r: 10, tone: 'text' }]}
                segments={[
                  { from: A, to: M, tone: 'primary', width: 4.5, label: step === 0 ? { text: '16', t: 1, dy: 26 } : undefined },
                  { from: M, to: B, tone: step >= 1 ? 'accent' : 'primary', width: 4.5, label: step >= 1 ? { text: '8', dy: 26 } : undefined },
                  { from: O, to: M, tone: answer ? 'good' : 'text', width: 3.5, progress: drop, show: step >= 1, label: answer ? { text: '6', dx: -14 } : drop > 0.9 ? { text: '?', dx: -14 } : undefined },
                  { from: O, to: B, tone: 'primary', width: 3, show: step >= 1 && drop > 0.9, label: { text: '10', dx: 6, dy: -10 } },
                ]}
                angles={[{ vertex: M, from: B, to: O, right: true, tone: 'text', show: drop > 0.9 }]}
                points={[
                  { at: O, tone: 'text', label: 'O', place: 'n' },
                  { at: A, tone: 'text', label: 'A', place: 'sw' },
                  { at: B, tone: 'text', label: 'B', place: 'se' },
                  { at: M, tone: 'text', label: 'M', place: 's', show: step >= 1 },
                ]}
              />
            }
          >
            <Ledger
              step={answer ? 2 : step}
              lines={[
                { step: 0, tex: 'AB = 16,\\quad r = 10' },
                { step: 1, tex: 'MB = 8,\\quad OB = 10' },
                { step: 2, tex: 'OM = \\sqrt{10^2 - 8^2} = 6', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ועכשיו המשפט הכי חשוב',
      title: 'היקפית = חצי מרכזית',
      render: ({ time, reduced }) => {
        const A = on(ARC_A);
        const B = on(ARC_B);
        const P = on(reduced ? 120 : 110 + 75 * Math.sin(time * 0.55));
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={circle()}
                curves={[arc(O, R, ARC_A, ARC_B, { tone: 'accent', width: 6 })]}
                segments={[
                  { from: O, to: A, tone: 'primary', width: 3.5 },
                  { from: O, to: B, tone: 'primary', width: 3.5 },
                  { from: P, to: A, tone: 'good', width: 3.5 },
                  { from: P, to: B, tone: 'good', width: 3.5 },
                ]}
                angles={[
                  { vertex: O, from: A, to: B, tone: 'primary', label: deg(angleAt(O, A, B)), radius: 30 },
                  { vertex: P, from: A, to: B, tone: 'good', label: deg(angleAt(P, A, B)), radius: 38 },
                ]}
                points={[
                  { at: O, tone: 'primary', label: 'O', place: 'n' },
                  { at: A, tone: 'text', label: 'A', place: 'sw' },
                  { at: B, tone: 'text', label: 'B', place: 'se' },
                  { at: P, tone: 'good', label: 'P', place: 'n' },
                ]}
              />
            }
          >
            <Ledger
              step={0}
              size="lg"
              lines={[{ step: 0, tex: '\\angle APB = \\tfrac12\\,\\angle AOB', tone: 'key' }]}
            />
            <p className="vz-note">
              שתיהן נשענות על אותה <span className="gx-t-accent">קשת AB</span>
            </p>
          </Split>
        );
      },
    },
    {
      at: 'אחת: כל הזוויות ההיקפיות',
      title: 'מסקנה 1: אותה קשת, זוויות שוות',
      steps: ['זה מקור עצום'],
      render: ({ step, stepTime, reduced }) => {
        const A = on(ARC_A);
        const B = on(ARC_B);
        const Ps = [on(45), on(115), on(175)];
        const shown = (i: number) => step >= 1 || reduced || stepTime >= 0.6 + i * 1.1;
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={circle()}
                curves={[arc(O, R, ARC_A, ARC_B, { tone: 'accent', width: 6 })]}
                segments={Ps.flatMap((P, i): PlotSegment[] => [
                  { from: P, to: A, tone: 'good', width: 3, show: shown(i) },
                  { from: P, to: B, tone: 'good', width: 3, show: shown(i) },
                ])}
                angles={Ps.map((P, i): PlotAngle => ({ vertex: P, from: A, to: B, tone: 'good', label: '40°', radius: 36, show: shown(i) }))}
                points={[
                  { at: A, tone: 'text', label: 'A', place: 'sw' },
                  { at: B, tone: 'text', label: 'B', place: 'se' },
                  ...Ps.map((P, i): PlotPoint => ({ at: P, tone: 'good', show: shown(i) })),
                ]}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note">כל ההיקפיות על הקשת AB שוות</p>
              <Tag show={step >= 1} tone="good">
                זוויות שוות ⇐ דמיון
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'שתיים: זווית היקפית שנשענת על קוטר',
      title: 'מסקנה 2: על קוטר — 90°',
      steps: ['שלוש: והכיוון ההפוך', 'אם זווית היקפית היא 90'],
      render: ({ step, time, reduced }) => {
        const A = on(180);
        const B = on(0);
        const P = on(reduced ? 115 : 90 + 55 * Math.sin(time * 0.6));
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={circle()}
                curves={[arc(O, 1, 0, 180, { tone: 'primary', width: 3 })]}
                segments={[
                  { from: A, to: B, tone: 'primary', width: 4 },
                  { from: P, to: A, tone: 'good', width: 3.5 },
                  { from: P, to: B, tone: 'good', width: 3.5 },
                ]}
                angles={[{ vertex: P, from: A, to: B, right: true, tone: 'good' }]}
                labels={[{ at: [0, 1.6], text: '180°', tone: 'primary' }]}
                points={[
                  { at: O, tone: 'primary', label: 'O', place: 's' },
                  { at: A, tone: 'text', label: 'A', place: 'w' },
                  { at: B, tone: 'text', label: 'B', place: 'e' },
                  { at: P, tone: 'good', label: 'P', place: 'n' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: '\\angle APB = \\tfrac12 \\cdot 180^\\circ = 90^\\circ', tone: 'key' },
                { step: 2, node: <span>ולהפך: היקפית של 90° ⇐ המיתר הוא קוטר</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה זה אומר על משולש ישר-זווית?',
      title: 'משולש ישר-זווית במעגל',
      steps: ['שמרכז המעגל החוסם', 'ולכן התיכון ליתר'],
      render: ({ step }) => {
        const A = on(180);
        const B = on(0);
        const Cc = on(118);
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={[{ center: O, r: R, tone: step >= 1 ? 'primary' : 'muted', dashed: step < 1 }]}
                polygons={[{ points: [A, B, Cc], tone: 'primary', fill: true }]}
                segments={[
                  { from: Cc, to: O, tone: 'good', width: 4, show: step >= 2, label: { text: 'R', dx: 10 } },
                  { from: A, to: O, tone: 'good', width: 4, show: step >= 2, label: { text: 'R', dy: 22 } },
                  { from: O, to: B, tone: 'good', width: 4, show: step >= 2, label: { text: 'R', dy: 22 } },
                ]}
                angles={[{ vertex: Cc, from: A, to: B, right: true, tone: 'text' }]}
                points={[
                  { at: A, tone: 'text', label: 'A', place: 'w' },
                  { at: B, tone: 'text', label: 'B', place: 'e' },
                  { at: Cc, tone: 'text', label: 'C', place: 'n' },
                  { at: O, tone: step >= 1 ? 'good' : 'muted', label: 'O', place: 's', show: step >= 1 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>מרכז המעגל החוסם = אמצע היתר</span>, tone: 'key' },
                { step: 2, tex: 'CO = \\tfrac12\\,AB', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה אם הזוויות ההיקפיות נמצאות משני הצדדים',
      title: 'משני צדי המיתר',
      steps: ['אז הן נשענות על שתי קשתות', 'ולכן הסכום שלהן'],
      render: ({ step }) => {
        const A = on(200);
        const B = on(340);
        const P = on(90);
        const Q = on(270);
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={circle('muted')}
                curves={[arc(O, R, 200, 340, { tone: 'accent', width: 6, show: step >= 1 }), arc(O, R, -20, 200, { tone: 'primary', width: 6, show: step >= 1 })]}
                segments={[
                  { from: A, to: B, tone: 'text', width: 3 },
                  { from: P, to: A, tone: 'accent', width: 3 },
                  { from: P, to: B, tone: 'accent', width: 3 },
                  { from: Q, to: A, tone: 'primary', width: 3 },
                  { from: Q, to: B, tone: 'primary', width: 3 },
                ]}
                angles={[
                  { vertex: P, from: A, to: B, tone: 'accent', label: '70°', radius: 38 },
                  { vertex: Q, from: A, to: B, tone: 'primary', label: '110°', radius: 26 },
                ]}
                labels={[
                  { at: on(232, 6.3), text: '140°', tone: 'accent', show: step >= 1 },
                  { at: on(145, 6.4), text: '220°', tone: 'primary', show: step >= 1 },
                ]}
                points={[
                  { at: A, tone: 'text', label: 'A', place: 'w' },
                  { at: B, tone: 'text', label: 'B', place: 'e' },
                  { at: P, tone: 'accent', label: 'P', place: 'n' },
                  { at: Q, tone: 'primary', label: 'Q', place: 's' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: '140^\\circ + 220^\\circ = 360^\\circ' },
                { step: 2, tex: '70^\\circ + 110^\\circ = 180^\\circ', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'וזה בדיוק מה שקורה במרובע חסום.',
      title: 'מרובע חסום במעגל',
      steps: ['מרובע חסום במעגל הוא', 'המשפט: סכום שתי', 'והמשפט ההפוך'],
      render: ({ step, time, reduced }) => {
        const moving = step >= 2 && !reduced;
        const A = on(moving ? 120 + 32 * Math.sin(time * 0.6) : 110);
        const B = on(200);
        const Cc = on(300);
        const D = on(40);
        const angleB = Math.round(angleAt(B, A, Cc));
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={circle()}
                polygons={[{ points: [A, B, Cc, D], tone: 'primary', fill: true, show: step >= 1 }]}
                angles={[
                  { vertex: A, from: D, to: B, tone: 'accent', label: step >= 2 ? '100°' : undefined, show: step >= 1, radius: 30 },
                  { vertex: Cc, from: B, to: D, tone: 'accent', label: step >= 2 ? '80°' : undefined, show: step >= 1, radius: 30 },
                  { vertex: B, from: Cc, to: A, tone: 'primary', label: step >= 2 ? `${angleB}°` : undefined, show: step >= 1, radius: 30 },
                  { vertex: D, from: A, to: Cc, tone: 'primary', label: step >= 2 ? `${180 - angleB}°` : undefined, show: step >= 1, radius: 30 },
                ]}
                points={[
                  { at: A, tone: 'text', label: 'A', place: 'n' },
                  { at: B, tone: 'text', label: 'B', place: 'w' },
                  { at: Cc, tone: 'text', label: 'C', place: 's' },
                  { at: D, tone: 'text', label: 'D', place: 'e' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>ארבעת הקודקודים על המעגל</span> },
                { step: 2, tex: '\\angle A + \\angle C = 180^\\circ', tone: 'key' },
                { step: 2, tex: '\\angle B + \\angle D = 180^\\circ', tone: 'key' },
                { step: 3, node: <span>ולהפך: נגדיות משלימות ל-180° ⇐ אפשר לחסום</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אילו מרובעים מוכרים אפשר לחסום?',
      title: 'אילו מרובעים אפשר לחסום',
      steps: ['מקבילית שאינה מלבן', 'וטרפז שאינו שווה'],
      render: ({ step }) => {
        const par: P2[] = [
          [0, 0],
          [4, 0],
          [5.5, 2],
          [1.5, 2],
        ];
        const trap: P2[] = [
          [0, 0],
          [5, 0],
          [3.5, 2],
          [1, 2],
        ];
        const pc = circumcenter(par[0], par[1], par[2]);
        const tc = circumcenter(trap[0], trap[1], trap[2]);
        return (
          <Cards columns={4}>
            <InfoCard title="מלבן · ריבוע" tone="good">
              <Figure circles={circle()} polygons={[{ points: [on(30), on(150), on(210), on(330)], tone: 'good', fill: true }]} margin={0.06} />
            </InfoCard>
            <InfoCard title="טרפז שווה שוקיים" tone="good">
              <Figure circles={circle()} polygons={[{ points: [on(60), on(120), on(200), on(340)], tone: 'good', fill: true }]} margin={0.06} />
            </InfoCard>
            <InfoCard show={step >= 1} title="מקבילית" tone="bad" current={step === 1}>
              <Figure
                circles={[{ center: pc.center, r: pc.r, tone: 'muted', dashed: true }]}
                polygons={[{ points: par, tone: 'bad', fill: true }]}
                points={[{ at: par[3], tone: 'bad' }]}
                margin={0.06}
              />
            </InfoCard>
            <InfoCard show={step >= 2} title="טרפז לא שווה שוקיים" tone="bad" current={step === 2}>
              <Figure
                circles={[{ center: tc.center, r: tc.r, tone: 'muted', dashed: true }]}
                polygons={[{ points: trap, tone: 'bad', fill: true }]}
                points={[{ at: trap[3], tone: 'bad' }]}
                margin={0.06}
              />
            </InfoCard>
          </Cards>
        );
      },
    },
    {
      at: 'דוגמה קצרה: במרובע חסום',
      title: 'דוגמה: מרובע חסום',
      steps: ['הן נגדיות, אז 4x', 'זווית A היא 120'],
      render: ({ step }) => {
        const A = on(90);
        const B = on(170);
        const Cc = on(260);
        const D = on(50);
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={circle()}
                polygons={[{ points: [A, B, Cc, D], tone: 'primary', fill: true }]}
                angles={[
                  { vertex: A, from: D, to: B, tone: 'accent', label: step >= 2 ? '120°' : '3x', radius: 30 },
                  { vertex: Cc, from: B, to: D, tone: 'accent', label: step >= 2 ? '60°' : 'x+20', radius: 34 },
                ]}
                points={[
                  { at: A, tone: 'text', label: 'A', place: 'n' },
                  { at: B, tone: 'text', label: 'B', place: 'w' },
                  { at: Cc, tone: 'text', label: 'C', place: 's' },
                  { at: D, tone: 'text', label: 'D', place: 'e' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: '\\angle A = 3x,\\quad \\angle C = x + 20' },
                { step: 1, tex: '3x + x + 20 = 180' },
                { step: 1, tex: 'x = 40', tone: 'key' },
                { step: 2, tex: '\\angle A = 120^\\circ,\\quad \\angle C = 60^\\circ', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומשיקים?',
      title: 'משיק מאונך לרדיוס',
      steps: ['אחד: המשיק מאונך', 'בכל פעם שיש משיק'],
      render: ({ step, time, reduced }) => {
        const theta = reduced || step < 1 ? 305 : 305 + 30 * Math.sin(time * 0.5);
        const T = on(theta);
        const dir: P2 = [-Math.sin((theta * Math.PI) / 180), Math.cos((theta * Math.PI) / 180)];
        const end = (k: number): P2 => [T[0] + dir[0] * k, T[1] + dir[1] * k];
        return (
          <Split
            visual={
              <Figure
                h="l"
                fit={[
                  [-5, -6.4],
                  [6.4, 5],
                ]}
                circles={circle()}
                segments={[
                  { from: end(-4), to: end(4), tone: 'accent', width: 4, show: step >= 1 },
                  { from: O, to: T, tone: 'primary', width: 4, show: step >= 1 },
                ]}
                angles={[{ vertex: T, from: O, to: end(2), right: true, tone: 'good', show: step >= 1 }]}
                points={[
                  { at: O, tone: 'primary', label: 'O', place: 'n' },
                  { at: T, tone: 'accent', show: step >= 1 },
                ]}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note">שלושה משפטים על משיקים</p>
              <Ledger
                step={step}
                lines={[
                  { step: 1, node: <span>משיק ⟂ רדיוס בנקודת ההשקה</span>, tone: 'key' },
                  { step: 2, node: <span>יש משיק? מעבירים רדיוס ומסמנים 90°</span>, tone: 'good' },
                ]}
              />
            </div>
          </Split>
        );
      },
    },
    {
      at: 'שתיים: שני משיקים',
      title: 'שני משיקים מנקודה אחת',
      render: ({ stepTime, time, reduced }) => {
        const r = 3;
        const d = reduced ? 6 : 6.5 + 1.2 * Math.sin(time * 0.5);
        const P: P2 = [d, 0];
        const half = (Math.acos(r / d) * 180) / Math.PI;
        const T1 = onCircle(O, r, half);
        const T2 = onCircle(O, r, -half);
        const len = Math.sqrt(d * d - r * r).toFixed(2);
        const bisect = reduced || stepTime >= 5;
        return (
          <Split
            visual={
              <Figure
                h="l"
                fit={[
                  [-3.2, -3.4],
                  [8, 3.4],
                ]}
                circles={[{ center: O, r, tone: 'text' }]}
                segments={[
                  { from: P, to: T1, tone: 'accent', width: 4 },
                  { from: P, to: T2, tone: 'accent', width: 4 },
                  { from: O, to: T1, tone: 'muted', width: 2.5 },
                  { from: O, to: T2, tone: 'muted', width: 2.5 },
                  { from: O, to: P, tone: 'good', width: 3, dashed: true, show: bisect },
                ]}
                angles={[
                  { vertex: T1, from: O, to: P, right: true, tone: 'muted' },
                  { vertex: T2, from: O, to: P, right: true, tone: 'muted' },
                  { vertex: P, from: T1, to: O, tone: 'good', show: bisect, radius: 40 },
                  { vertex: P, from: O, to: T2, tone: 'good', show: bisect, radius: 46 },
                ]}
                points={[
                  { at: O, tone: 'text', label: 'O', place: 'w' },
                  { at: P, tone: 'accent', label: 'P', place: 'e' },
                  { at: T1, tone: 'text', label: 'T₁', place: 'n' },
                  { at: T2, tone: 'text', label: 'T₂', place: 's' },
                ]}
              />
            }
          >
            <div className="vz-center">
              <Ledger
                step={bisect ? 1 : 0}
                lines={[
                  { step: 0, tex: 'PT_1 = PT_2', tone: 'key' },
                  { step: 1, node: <span>PO חוצה את הזווית שבין המשיקים</span>, tone: 'good' },
                ]}
              />
              <p className="vz-note" dir="ltr">
                {len} = {len}
              </p>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'שלוש, והפחות מוכר',
      title: 'זווית בין משיק למיתר',
      steps: ['משיק בנקודה A, ומיתר AB', 'הזווית בין המשיק למיתר היא 70', 'אז כל זווית היקפית ACB', 'והזווית המרכזית AOB'],
      render: ({ step, time, reduced }) => {
        const A = on(270);
        const B = on(50);
        const Cc = on(step >= 3 && !reduced ? 165 + 50 * Math.sin(time * 0.6) : 160);
        const right: P2 = [6.5, -R];
        const left: P2 = [-6.5, -R];
        const showC = step === 0 || step >= 3;
        const numbers = step >= 2;
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={circle()}
                curves={[arc(O, R, 270, 410, { tone: 'accent', width: 6 })]}
                segments={[
                  { from: left, to: right, tone: 'primary', width: 4 },
                  { from: A, to: B, tone: 'text', width: 4 },
                  { from: Cc, to: A, tone: 'good', width: 3, show: showC },
                  { from: Cc, to: B, tone: 'good', width: 3, show: showC },
                  { from: O, to: A, tone: 'muted', width: 2.5, show: step >= 4 },
                  { from: O, to: B, tone: 'muted', width: 2.5, show: step >= 4 },
                ]}
                angles={[
                  { vertex: A, from: right, to: B, tone: 'primary', label: numbers ? '70°' : 'α', radius: 40, show: step !== 1 },
                  { vertex: Cc, from: A, to: B, tone: 'good', label: numbers ? '70°' : 'α', radius: 34, show: showC },
                  { vertex: O, from: A, to: B, tone: 'accent', label: '140°', radius: 26, show: step >= 4 },
                ]}
                points={[
                  { at: A, tone: 'text', label: 'A', place: 's' },
                  { at: B, tone: 'text', label: 'B', place: 'ne' },
                  { at: Cc, tone: 'good', label: 'C', place: 'w', show: showC },
                  { at: O, tone: 'text', label: 'O', place: 'n', show: step >= 4 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>זווית משיק-מיתר = ההיקפית מהצד השני</span>, tone: 'key' },
                { step: 2, node: <span>משיק-מיתר: 70°</span> },
                { step: 3, tex: '\\angle ACB = 70^\\circ', tone: 'good' },
                { step: 4, tex: '\\angle AOB = 2 \\cdot 70^\\circ = 140^\\circ', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה ההבדל בין',
      title: 'חסום או חוסם',
      steps: ['מי שבחוץ חוסם'],
      render: ({ step }) => {
        const [A, B, Cc] = TRI;
        const outer = circumcenter(A, B, Cc);
        const inner = incenter(A, B, Cc);
        return (
          <div className="vz-center">
            <Cards columns={2}>
              <InfoCard title="משולש חסום במעגל">
                <Figure circles={[{ center: outer.center, r: outer.r, tone: 'primary' }]} polygons={[{ points: TRI, tone: 'accent', fill: true }]} margin={0.06} />
              </InfoCard>
              <InfoCard title="מעגל חסום במשולש">
                <Figure circles={[{ center: inner.center, r: inner.r, tone: 'accent', fill: true }]} polygons={[{ points: TRI, tone: 'primary', width: 3 }]} margin={0.06} />
              </InfoCard>
            </Cards>
            <Tag show={step >= 1}>
              בחוץ — <span className="gx-t-primary">חוסם</span> · בפנים — <span className="gx-t-accent">חסום</span>
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'מרובע חוסם מעגל הוא',
      title: 'מרובע חוסם מעגל',
      steps: ['המשפט: סכום שתי צלעות', 'מכל קודקוד יוצאים'],
      render: ({ step }) => {
        const r = 2;
        const corners = TAN_CORNERS.map(([a, b]) => tangentCorner(O, r, a, b));
        const touch = TAN_AT.map((a) => onCircle(O, r, a));
        const tones = ['primary', 'accent', 'good', 'blue'] as const;
        const split = step >= 2;
        const pieces: PlotSegment[] = corners.flatMap((K, i): PlotSegment[] => [
          { from: K, to: touch[i], tone: split ? tones[i] : 'text', width: split ? 5 : 3 },
          { from: K, to: touch[(i + 3) % 4], tone: split ? tones[i] : 'text', width: split ? 5 : 3 },
        ]);
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={[{ center: O, r, tone: 'muted', fill: true }]}
                segments={pieces}
                points={[
                  ...corners.map((K, i): PlotPoint => ({ at: K, tone: 'text', label: 'ABCD'[i], place: (['sw', 'se', 'ne', 'nw'] as const)[i] })),
                  ...touch.map((p): PlotPoint => ({ at: p, tone: 'muted', r: 3 })),
                ]}
              />
            }
          >
            <div className="vz-center">
              <Tag tone="warn">לא בבחינה (מיקוד 2027)</Tag>
              <p className="vz-note">המעגל בפנים, הצלעות משיקות לו</p>
              <Reveal show={step >= 1}>
                <Ledger step={0} lines={[{ step: 0, tex: 'AB + CD = BC + AD', tone: 'key' }]} />
              </Reveal>
              <Reveal show={step >= 2}>
                <p className="vz-note">מכל קודקוד: שני קטעי משיק שווים</p>
              </Reveal>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'מרכז המעגל החוסם משולש',
      title: 'מרכזי המעגלים של משולש',
      steps: ['מרכז המעגל החסום במשולש'],
      render: ({ step, stepTime, reduced }) => {
        const [A, B, Cc] = TRI;
        const outer = circumcenter(A, B, Cc);
        const inner = incenter(A, B, Cc);
        const grow = reduced ? 1 : easeOut(stepTime / 1.6);
        const bisector = (p: P2, q: P2): PlotSegment => {
          const m = mid(p, q);
          const u: P2 = [-(q[1] - p[1]), q[0] - p[0]];
          const len = Math.hypot(u[0], u[1]);
          const n: P2 = [u[0] / len, u[1] / len];
          const sign = (outer.center[0] - m[0]) * n[0] + (outer.center[1] - m[1]) * n[1] >= 0 ? 1 : -1;
          const reach = dist(m, outer.center) + 0.8;
          return { from: [m[0] - n[0] * sign * 0.5, m[1] - n[1] * sign * 0.5], to: [m[0] + n[0] * sign * reach, m[1] + n[1] * sign * reach], tone: 'primary', width: 2, dashed: true, progress: grow };
        };
        const angleBisector = (v: P2): PlotSegment => ({ from: v, to: toward(v, inner.center, dist(v, inner.center) + 0.5), tone: 'accent', width: 2, dashed: true, progress: grow });
        const circum = step === 0;
        return (
          <Split
            visual={
              <Figure
                h="l"
                fit={[
                  [outer.center[0] - outer.r, outer.center[1] - outer.r],
                  [outer.center[0] + outer.r, outer.center[1] + outer.r],
                ]}
                circles={[
                  { center: outer.center, r: outer.r, tone: circum ? 'primary' : 'muted', dashed: !circum },
                  { center: inner.center, r: inner.r, tone: 'accent', show: !circum },
                ]}
                polygons={[{ points: TRI, tone: 'text', width: 2.5 }]}
                segments={
                  circum
                    ? [bisector(A, B), bisector(B, Cc), bisector(Cc, A), ...TRI.map((p): PlotSegment => ({ from: outer.center, to: p, tone: 'primary', width: 3, show: grow > 0.9 }))]
                    : [...TRI.map(angleBisector), ...[[A, B], [B, Cc], [Cc, A]].map(([p, q]): PlotSegment => ({ from: inner.center, to: foot(inner.center, p, q), tone: 'accent', width: 3, show: grow > 0.9 }))]
                }
                points={[
                  { at: outer.center, tone: circum ? 'primary' : 'muted', label: 'O', place: 'e' },
                  { at: inner.center, tone: 'accent', label: 'I', place: 'w', show: !circum },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, node: <span><b className="gx-t-primary">חוסם:</b> מפגש האנכים האמצעיים — שווה מרחק מהקודקודים</span> },
                { step: 1, node: <span><b className="gx-t-accent">חסום:</b> מפגש חוצי הזוויות — שווה מרחק מהצלעות</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אז איך ניגשים לשאלת מעגל שלמה?',
      title: 'שלושה הרגלים',
      steps: ['אחד: מסמנים בצבע', 'שתיים: בכל פעם שרואים משיק', 'שלוש: בכל פעם שרואים קוטר'],
      render: ({ step }) => (
        <StepList
          step={step}
          from={1}
          items={[
            <span key="1">מסמנים בצבע אחד את כל הזוויות על אותה קשת</span>,
            <span key="2">רואים משיק? מעבירים רדיוס לנקודת ההשקה</span>,
            <span key="3">רואים קוטר? מחפשים היקפית עליו (90°), ואם אין — מעבירים</span>,
          ]}
        />
      ),
    },
    {
      at: 'אחת: לקחת זווית היקפית שנשענת על הקשת השנייה',
      title: 'ארבע טעויות נפוצות',
      steps: ['שתיים: לבלבל בין חסום', 'שלוש: להניח שמרובע חסום', 'ארבע: לשכוח שזווית היקפית'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="\angle Q = \alpha" right="\angle Q = 180^\circ - \alpha" note="היקפית מהצד השני של המיתר" />
          <InfoCard show={step >= 1} current={step === 1} tone="bad" title="חסום ≠ חוסם">
            <span className="vz-small">בחוץ חוסם, בפנים חסום</span>
          </InfoCard>
          <InfoCard show={step >= 2} current={step === 2} tone="bad" title="מרובע חסום — רק אחרי הוכחה">
            <span className="vz-small">קודם מראים שנגדיות משלימות ל-180°</span>
          </InfoCard>
          <Mistake show={step >= 3} current={step === 3} wrong="\angle APB = 2\,\angle AOB" right="\angle APB = \tfrac12\,\angle AOB" />
        </Cards>
      ),
    },
    {
      at: 'היקפית שווה חצי מרכזית.',
      title: 'לסיכום',
      steps: ['על אותה קשת, היקפיות', 'על קוטר, 90.', 'משיק מאונך לרדיוס', 'מרובע חסום: זוויות', 'מרובע חוסם: סכומי', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <StepList
            step={step}
            items={[
              <span key="0">היקפית = חצי מרכזית</span>,
              <span key="1">על אותה קשת — היקפיות שוות</span>,
              <span key="2">על קוטר — 90°</span>,
              <span key="3">משיק ⟂ רדיוס · שני משיקים שווים</span>,
              <span key="4">מרובע חסום: נגדיות משלימות ל-180°</span>,
              <span key="5">
                מרובע חוסם: סכומי נגדיות שווים <Tag tone="warn">לא בבחינה</Tag>
              </span>,
            ]}
          />
          <Tag show={step >= 6}>הבא: 3ג · יחסים במעגל והמשולש הישר-זווית</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
