import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, easeOut } from '../kit';
import type { PlotSegment } from '../plot';
import type { EpisodeVisuals } from '../types';
import { C, Figure, Ltr, StepList, circumcenter, dist, lerp2, onCircle, type P2 } from '../widgets/geometry';

/* 3ג · יחסים במעגל והמשולש הישר-זווית. All lengths in the figures are the lengths in the audio. */

const fix = (value: number, digits = 2) => value.toFixed(digits);

// Two chords through E: AE = 4, EB = 6, CE = 3, ED = 8 (so A, B, C, D are concyclic).
const CH = (() => {
  const E: P2 = [0, 0];
  const A: P2 = [-4, 0];
  const B: P2 = [6, 0];
  const Cc = onCircle(E, 3, 250);
  const D = onCircle(E, 8, 70);
  return { E, A, B, C: Cc, D, circle: circumcenter(A, B, Cc) };
})();

// Two secants from P: PA = 3, PB = 8, PC = 4, PD = 6 (3·8 = 4·6).
const SE = (() => {
  const P: P2 = [0, 0];
  const A: P2 = [3, 0];
  const B: P2 = [8, 0];
  const Cc = onCircle(P, 4, 35);
  const D = onCircle(P, 6, 35);
  return { P, A, B, C: Cc, D, circle: circumcenter(A, B, Cc) };
})();

// Tangent and secant from P: PA = 4, PB = 9, so PT = 6. The circle's centre is (6.5, 2).
const TG = (() => {
  const P: P2 = [0, 0];
  const A: P2 = [4, 0];
  const B: P2 = [9, 0];
  const center: P2 = [6.5, 2];
  const r = dist(center, A);
  const toCenter = Math.atan2(center[1], center[0]);
  const power = center[0] ** 2 + center[1] ** 2 - r * r; // 36
  const tangentAngle = ((toCenter + Math.acos(Math.sqrt(power) / Math.hypot(center[0], center[1]))) * 180) / Math.PI;
  const T = onCircle(P, Math.sqrt(power), tangentAngle);
  /** Where the ray from P at `degrees` meets the circle (near, far); null once it misses. */
  const hits = (degrees: number): [number, number] => {
    const u: P2 = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
    const along = center[0] * u[0] + center[1] * u[1];
    const root = Math.sqrt(Math.max(0, along * along - power));
    return [along - root, along + root];
  };
  return { P, A, B, center, r, T, tangentAngle, hits, power };
})();

// Right triangle with the altitude to the hypotenuse: p = AH = 4, q = HB = 9, h = CH = 6.
const RT = { A: [0, 0] as P2, B: [13, 0] as P2, H: [4, 0] as P2, C: [4, 6] as P2 };

// The bagrut-style question: r = 5, PO = 13, PT = 12.
const BG = { O: [0, 0] as P2, P: [13, 0] as P2, T: [25 / 13, 60 / 13] as P2, A: [5, 0] as P2, B: [-5, 0] as P2 };

function ChordFigure({ step, mode }: { step: number; mode: 'theorem' | 'proof' | 'numbers' }) {
  const { E, A, B, C: Cc, D, circle } = CH;
  const coloured = mode !== 'theorem' || step >= 1;
  const proof = mode === 'proof';
  const numbers = mode === 'numbers';
  const segLabel = (text: string, show: boolean, dx = 0, dy = 0) => (show ? { text, dx, dy } : undefined);
  return (
    <Figure
      h="l"
      circles={[{ center: circle.center, r: circle.r, tone: 'text' }]}
      polygons={[
        { points: [A, E, Cc], tone: 'accent', fill: true, show: proof && step >= 2 },
        { points: [D, E, B], tone: 'primary', fill: true, show: proof && step >= 2 },
      ]}
      segments={[
        { from: A, to: E, tone: coloured ? 'accent' : 'text', width: 4.5, label: segLabel('4', numbers && step >= 1, 0, 24) },
        { from: E, to: B, tone: coloured ? 'accent' : 'text', width: 4.5, label: segLabel('6', numbers && step >= 1, 0, 24) },
        { from: Cc, to: E, tone: coloured ? 'primary' : 'text', width: 4.5, label: segLabel('3', numbers && step >= 1, 14, 0) },
        { from: E, to: D, tone: coloured ? 'primary' : 'text', width: 4.5, label: segLabel(numbers && step >= 3 ? '8' : '?', numbers && step >= 1, 14, 0) },
        { from: A, to: Cc, tone: 'accent', width: 2.5, show: proof && step >= 1 },
        { from: B, to: D, tone: 'primary', width: 2.5, show: proof && step >= 1 },
      ]}
      angles={[
        { vertex: E, from: A, to: Cc, tone: 'good', show: proof && step >= 2, radius: 24 },
        { vertex: E, from: B, to: D, tone: 'good', show: proof && step >= 2, radius: 24 },
        { vertex: A, from: B, to: Cc, tone: 'blue', show: proof && step >= 2, radius: 34 },
        { vertex: D, from: Cc, to: B, tone: 'blue', show: proof && step >= 2, radius: 34 },
      ]}
      points={[
        { at: A, tone: 'text', label: 'A', place: 'w' },
        { at: B, tone: 'text', label: 'B', place: 'e' },
        { at: Cc, tone: 'text', label: 'C', place: 's' },
        { at: D, tone: 'text', label: 'D', place: 'n' },
        { at: E, tone: 'text', label: 'E', place: 'se' },
      ]}
    />
  );
}

function RightTriangle({
  highlight = {},
  labels = {},
  fills,
  drop = 1,
  extra = [],
}: {
  highlight?: Partial<Record<'AC' | 'BC' | 'AH' | 'HB' | 'CH' | 'AB', 'primary' | 'accent' | 'good' | 'blue'>>;
  labels?: Partial<Record<'AC' | 'BC' | 'AH' | 'HB' | 'CH' | 'AB', string>>;
  fills?: boolean;
  drop?: number;
  extra?: PlotSegment[];
}) {
  const { A, B, H, C: Cc } = RT;
  const seg = (key: 'AC' | 'BC' | 'AH' | 'HB' | 'CH' | 'AB', from: P2, to: P2, base: number, dx: number, dy: number): PlotSegment => ({
    from,
    to,
    tone: highlight[key] ?? 'text',
    width: highlight[key] ? 5 : base,
    label: labels[key] ? { text: labels[key]!, dx, dy } : undefined,
  });
  return (
    <Figure
      h="l"
      fit={[
        [0, -0.6],
        [13, 7.6],
      ]}
      polygons={[
        { points: [A, H, Cc], tone: 'accent', fill: true, show: Boolean(fills) },
        { points: [Cc, H, B], tone: 'good', fill: true, show: Boolean(fills) },
      ]}
      segments={[
        seg('AB', A, B, 2.5, 0, 46),
        seg('AH', A, H, 2.5, 0, 24),
        seg('HB', H, B, 2.5, 0, 24),
        seg('AC', A, Cc, 3, -18, -6),
        seg('BC', Cc, B, 3, 14, -10),
        { ...seg('CH', Cc, H, 2.5, 14, 0), dashed: !highlight.CH, progress: drop },
        ...extra,
      ]}
      angles={[
        { vertex: Cc, from: A, to: B, right: true, tone: 'text' },
        { vertex: H, from: B, to: Cc, right: true, tone: 'muted', show: drop > 0.9 },
      ]}
      points={[
        { at: A, tone: 'text', label: 'A', place: 'sw' },
        { at: B, tone: 'text', label: 'B', place: 'se' },
        { at: Cc, tone: 'text', label: 'C', place: 'n' },
        { at: H, tone: 'text', label: 'H', place: 's', show: drop > 0.9 },
      ]}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'שני מיתרים, AB ו-CD',
      title: 'שני מיתרים נחתכים',
      steps: ['המשפט: מכפלת הקטעים', 'AE כפול EB שווה'],
      render: ({ step }) => (
        <Split visual={<ChordFigure step={step} mode="theorem" />}>
          <div className="vz-center">
            <p className="vz-note">מכפלת הקטעים של מיתר אחד = מכפלת הקטעים של השני</p>
            <Reveal show={step >= 2}>
              <Ltr big>
                <C tone="accent">AE·EB</C>
                <span className="gx-up">=</span>
                <C tone="primary">CE·ED</C>
              </Ltr>
            </Reveal>
          </div>
        </Split>
      ),
    },
    {
      at: 'ומאיפה זה בא?',
      title: 'ההוכחה: דמיון',
      steps: ['מחברים A עם C', 'המשולשים AEC ו-DEB', 'מהדמיון יוצאת', 'וזה חשוב: לפעמים'],
      render: ({ step }) => (
        <Split visual={<ChordFigure step={step} mode="proof" />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 2, tex: '\\triangle AEC \\sim \\triangle DEB', tone: 'key' },
              { step: 2, node: <span>קודקודיות ב-E · היקפיות על הקשת CB</span> },
              { step: 3, tex: '\\dfrac{AE}{DE} = \\dfrac{CE}{BE}' },
              { step: 3, tex: 'AE\\cdot EB = CE\\cdot ED', tone: 'good' },
              { step: 4, node: <span>בבגרות לפעמים מבקשים בדיוק את ההוכחה הזו</span> },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'דוגמה מספרית?',
      title: 'דוגמה: מיתרים',
      // "ו-ED שווה 8" comes five seconds into the second sentence: too short for its own step.
      steps: ['AE שווה 4, EB שווה 6', 'אז 4 כפול 6'],
      render: ({ step, stepTime, reduced }) => {
        const answer = step >= 2 && (reduced || stepTime >= 4.9);
        const shown = answer ? 3 : step;
        return (
          <Split visual={<ChordFigure step={shown} mode="numbers" />}>
            <Ledger
              step={shown}
              lines={[
                { step: 1, tex: 'AE = 4,\\; EB = 6,\\; CE = 3' },
                { step: 2, tex: '4 \\cdot 6 = 24 = 3 \\cdot ED' },
                { step: 3, tex: 'ED = 8', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'עכשיו הנקודה P נמצאת מחוץ',
      title: 'שני חותכים מנקודה חיצונית',
      steps: ['הראשון פוגש את המעגל', 'המשפט: PA כפול PB', 'לא החלק החיצוני כפול'],
      render: ({ step }) => {
        const { P, A, B, C: Cc, D, circle } = SE;
        const n: P2 = [-Math.sin((35 * Math.PI) / 180) * 0.75, Math.cos((35 * Math.PI) / 180) * 0.75];
        const whole = step >= 2;
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={[{ center: circle.center, r: circle.r, tone: 'text' }]}
                segments={[
                  { from: P, to: B, tone: 'text', width: 2.5 },
                  { from: P, to: D, tone: 'text', width: 2.5 },
                  { from: P, to: A, tone: 'accent', width: 5, show: whole },
                  { from: P, to: Cc, tone: 'accent', width: 5, show: whole },
                  { from: [0, -0.75], to: [8, -0.75], tone: 'primary', width: 3, show: whole },
                  { from: [P[0] + n[0], P[1] + n[1]], to: [D[0] + n[0], D[1] + n[1]], tone: 'primary', width: 3, show: whole },
                  { from: A, to: B, tone: 'bad', width: 5, show: step >= 3, label: { text: '✗', dy: -12 } },
                ]}
                points={[
                  { at: P, tone: 'text', label: 'P', place: 'w' },
                  { at: A, tone: 'text', label: 'A', place: 'n', show: step >= 1 },
                  { at: B, tone: 'text', label: 'B', place: 'ne', show: step >= 1 },
                  { at: Cc, tone: 'text', label: 'C', place: 'se', show: step >= 1 },
                  { at: D, tone: 'text', label: 'D', place: 'se', show: step >= 1 },
                ]}
              />
            }
          >
            <div className="vz-center">
              <Reveal show={step >= 2}>
                <Ltr big>
                  <C tone="accent">PA</C>
                  <span className="gx-up">·</span>
                  <C tone="primary">PB</C>
                  <span className="gx-up">=</span>
                  <C tone="accent">PC</C>
                  <span className="gx-up">·</span>
                  <C tone="primary">PD</C>
                </Ltr>
              </Reveal>
              <Reveal show={step >= 2}>
                <p className="vz-note">
                  <C tone="accent">החלק החיצוני</C> × <C tone="primary">החותך כולו</C>
                </p>
              </Reveal>
              <Tag show={step >= 3} tone="bad">
                לא חיצוני × פנימי
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'דוגמה: PA שווה 3, המיתר AB',
      title: 'דוגמה: שני חותכים',
      steps: ['3 כפול 8 זה 24.', 'אם PC שווה 4'],
      render: ({ step }) => {
        const { P, A, B, C: Cc, D, circle } = SE;
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={[{ center: circle.center, r: circle.r, tone: 'text' }]}
                segments={[
                  { from: P, to: A, tone: 'accent', width: 5, label: { text: '3', dy: 24 } },
                  { from: A, to: B, tone: 'primary', width: 3, label: { text: '5', dy: 24 } },
                  { from: P, to: Cc, tone: 'accent', width: 5, show: step >= 2, label: { text: '4', dx: -8, dy: -12 } },
                  { from: Cc, to: D, tone: 'primary', width: 3, show: step >= 2, label: { text: '2', dx: -8, dy: -12 } },
                  { from: P, to: D, tone: 'text', width: 2, show: step < 2 },
                ]}
                points={[
                  { at: P, tone: 'text', label: 'P', place: 'w' },
                  { at: A, tone: 'text', label: 'A', place: 'n' },
                  { at: B, tone: 'text', label: 'B', place: 'ne' },
                  { at: Cc, tone: 'text', label: 'C', place: 'se' },
                  { at: D, tone: 'text', label: 'D', place: 'se' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: 'PB = 3 + 5 = 8' },
                { step: 1, tex: 'PA \\cdot PB = 3 \\cdot 8 = 24', tone: 'key' },
                { step: 2, tex: '4 \\cdot PD = 24 \\Rightarrow PD = 6' },
                { step: 2, tex: 'CD = 6 - 4 = 2', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה קורה אם אחד החותכים הופך למשיק?',
      title: 'חותך שהופך למשיק',
      steps: ['שתי נקודות החיתוך שלו', 'ואז: PT בריבוע', 'אז המשיק בריבוע'],
      render: ({ step, stepTime, reduced }) => {
        const { P, A, B, center, r, T, tangentAngle, hits } = TG;
        const turn = step >= 2 || reduced ? 1 : step === 1 ? easeOut(stepTime / 3) : 0;
        const angle = 24 + (tangentAngle - 24) * turn;
        const [near, far] = hits(angle);
        const u: P2 = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
        const Cn: P2 = [u[0] * near, u[1] * near];
        const Df: P2 = [u[0] * far, u[1] * far];
        const merged = turn > 0.995;
        return (
          <Split
            visual={
              <Figure
                h="l"
                fit={[
                  [0, -1.4],
                  [10, 5.4],
                ]}
                circles={[{ center, r, tone: 'text' }]}
                segments={[
                  { from: P, to: A, tone: 'accent', width: 5 },
                  { from: A, to: B, tone: 'muted', width: 3 },
                  { from: P, to: merged ? T : Cn, tone: 'primary', width: 5 },
                  { from: Cn, to: Df, tone: 'muted', width: 3, show: !merged },
                  { from: P, to: [u[0] * (far + 1.2), u[1] * (far + 1.2)], tone: 'primary', width: 1.5, dashed: true },
                ]}
                angles={[{ vertex: T, from: P, to: center, right: true, tone: 'muted', show: merged }]}
                points={[
                  { at: P, tone: 'text', label: 'P', place: 'w' },
                  { at: A, tone: 'text', label: 'A', place: 's' },
                  { at: B, tone: 'text', label: 'B', place: 's' },
                  { at: Cn, tone: 'primary', label: merged ? 'T' : 'C', place: 'nw' },
                  { at: Df, tone: 'primary', label: 'D', place: 'ne', show: !merged },
                ]}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note" dir="ltr">
                {merged ? `PT² = 6² = 36` : `PC · PD = ${fix(near)} · ${fix(far)} = ${fix(near * far, 0)}`}
              </p>
              <p className="vz-note" dir="ltr">
                PA · PB = 4 · 9 = 36
              </p>
              <Ledger
                step={step}
                lines={[
                  { step: 1, node: <span>שתי נקודות החיתוך מתמזגות ל-T</span> },
                  { step: 2, tex: 'PT^2 = PA \\cdot PB', tone: 'key' },
                  { step: 3, node: <span>משיק² = חיצוני × הכול</span>, tone: 'good' },
                ]}
              />
            </div>
          </Split>
        );
      },
    },
    {
      at: 'כן. דוגמה: PT שווה 6, PA שווה 4',
      title: 'דוגמה: משיק וחותך',
      steps: ['אז 36 שווה 4 כפול PB'],
      render: ({ step }) => {
        const { P, A, B, center, r, T } = TG;
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={[{ center, r, tone: 'text' }]}
                segments={[
                  { from: P, to: T, tone: 'primary', width: 5, label: { text: '6', dx: -12, dy: -6 } },
                  { from: P, to: A, tone: 'accent', width: 5, label: { text: '4', dy: 24 } },
                  { from: A, to: B, tone: step >= 1 ? 'good' : 'muted', width: 3.5, label: step >= 1 ? { text: '5', dy: 24 } : undefined },
                ]}
                points={[
                  { at: P, tone: 'text', label: 'P', place: 'w' },
                  { at: T, tone: 'text', label: 'T', place: 'nw' },
                  { at: A, tone: 'text', label: 'A', place: 'n' },
                  { at: B, tone: 'text', label: 'B', place: 'ne' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 0, tex: 'PT^2 = PA \\cdot PB', tone: 'key' },
                { step: 1, tex: '36 = 4 \\cdot PB \\Rightarrow PB = 9' },
                { step: 1, tex: 'AB = 9 - 4 = 5', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'וגם זה מוכח בדמיון?',
      title: 'גם זה דמיון',
      steps: ['כן. המשולשים PTA ו-PBT', 'זווית P משותפת', 'זה בדיוק המשפט'],
      render: ({ step }) => {
        const { P, A, B, center, r, T } = TG;
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={[{ center, r, tone: 'muted' }]}
                polygons={[
                  { points: [P, T, B], tone: 'primary', fill: true, show: step >= 1 },
                  { points: [P, T, A], tone: 'accent', fill: true, show: step >= 1 },
                ]}
                segments={[
                  { from: P, to: T, tone: 'text', width: 3 },
                  { from: P, to: B, tone: 'text', width: 3 },
                  { from: T, to: A, tone: 'accent', width: 3, show: step >= 1 },
                  { from: T, to: B, tone: 'primary', width: 3, show: step >= 1 },
                ]}
                angles={[
                  { vertex: P, from: A, to: T, tone: 'good', show: step >= 2, radius: 40 },
                  { vertex: T, from: P, to: A, tone: 'blue', show: step >= 2, radius: 30 },
                  { vertex: B, from: T, to: A, tone: 'blue', show: step >= 2, radius: 40 },
                ]}
                points={[
                  { at: P, tone: 'text', label: 'P', place: 'w' },
                  { at: T, tone: 'text', label: 'T', place: 'nw' },
                  { at: A, tone: 'text', label: 'A', place: 's' },
                  { at: B, tone: 'text', label: 'B', place: 'se' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: '\\triangle PTA \\sim \\triangle PBT', tone: 'key' },
                { step: 2, node: <span>זווית P משותפת · משיק-מיתר = היקפית</span> },
                { step: 3, tex: '\\dfrac{PT}{PB} = \\dfrac{PA}{PT}' },
                { step: 3, tex: 'PT^2 = PA\\cdot PB', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'עוברים למשולש ישר-זווית.',
      title: 'פיתגורס ושלשות',
      steps: ['סכום ריבועי הניצבים', 'וכדאי לזכור שלוש', 'ואז 5, 12, 13.', 'ו-8, 15, 17.', 'וכמובן כל כפולה'],
      render: ({ step, stepTime, reduced }) => {
        const triples = [
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [6, 8, 10],
        ];
        const idx = step <= 2 ? 0 : step - 2;
        const prev = idx === 0 ? 0 : idx - 1;
        const t = reduced ? 1 : easeOut(stepTime / 0.9);
        const shape = (k: number): P2 => [(triples[k][1] * 10) / triples[k][2], (triples[k][0] * 10) / triples[k][2]];
        const [w, h] = lerp2(shape(prev), shape(idx), t);
        const [a, b, c] = triples[idx];
        const numbers = step >= 2;
        const Aa: P2 = [0, 0];
        const Bb: P2 = [w, 0];
        const Cc: P2 = [0, h];
        return (
          <Split
            visual={
              <Figure
                h="l"
                fit={[
                  [-0.6, -0.6],
                  [9.4, 6.4],
                ]}
                polygons={[{ points: [Aa, Bb, Cc], tone: 'primary', fill: true }]}
                segments={[
                  { from: Aa, to: Cc, tone: 'accent', width: 4, label: { text: numbers ? String(a) : 'a', dx: -16 } },
                  { from: Aa, to: Bb, tone: 'accent', width: 4, label: { text: numbers ? String(b) : 'b', dy: 26 } },
                  { from: Cc, to: Bb, tone: 'good', width: 4, label: { text: numbers ? String(c) : 'c', dx: 10, dy: -10 } },
                ]}
                angles={[{ vertex: Aa, from: Bb, to: Cc, right: true, tone: 'text' }]}
              />
            }
          >
            <div className="vz-center">
              <Ledger
                step={step}
                keep={3}
                lines={[
                  { step: 1, tex: 'a^2 + b^2 = c^2', tone: 'key' },
                  { step: 2, tex: `${a}^2 + ${b}^2 = ${c}^2` },
                  { step: 2, tex: `${a * a} + ${b * b} = ${c * c}`, tone: 'good' },
                ]}
              />
              <Tag show={step >= 5}>6, 8, 10 = פי 2 של 3, 4, 5</Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'ועוד שני משולשים מיוחדים.',
      title: 'שני משולשים מיוחדים',
      steps: ['במשולש עם זוויות 30', 'במשולש שווה שוקיים ישר-זווית'],
      render: ({ step }) => {
        const k = 2;
        const t1: P2[] = [
          [0, 0],
          [Math.sqrt(3) * k, 0],
          [0, k],
        ];
        const t2: P2[] = [
          [5, 0],
          [5 + 2.4, 0],
          [5, 2.4],
        ];
        return (
          <div className="vz-center">
            <Figure
              h="m"
              fit={[
                [-0.7, -0.7],
                [7.8, 2.9],
              ]}
              polygons={[
                { points: t1, tone: 'primary', fill: true, show: step >= 1 },
                { points: t2, tone: 'accent', fill: true, show: step >= 2 },
              ]}
              segments={[
                { from: t1[0], to: t1[2], tone: 'primary', width: 3, show: step >= 1, label: { text: '1', dx: -14 } },
                { from: t1[0], to: t1[1], tone: 'primary', width: 3, show: step >= 1, label: { text: '√3', dy: 24 } },
                { from: t1[2], to: t1[1], tone: 'primary', width: 3, show: step >= 1, label: { text: '2', dx: 10, dy: -10 } },
                { from: t2[0], to: t2[2], tone: 'accent', width: 3, show: step >= 2, label: { text: '1', dx: -14 } },
                { from: t2[0], to: t2[1], tone: 'accent', width: 3, show: step >= 2, label: { text: '1', dy: 24 } },
                { from: t2[2], to: t2[1], tone: 'accent', width: 3, show: step >= 2, label: { text: '√2', dx: 12, dy: -10 } },
              ]}
              angles={[
                { vertex: t1[0], from: t1[1], to: t1[2], right: true, tone: 'text', show: step >= 1 },
                { vertex: t1[1], from: t1[2], to: t1[0], tone: 'primary', label: '30°', radius: 40, show: step >= 1 },
                { vertex: t1[2], from: t1[0], to: t1[1], tone: 'primary', label: '60°', radius: 26, show: step >= 1 },
                { vertex: t2[0], from: t2[1], to: t2[2], right: true, tone: 'text', show: step >= 2 },
                { vertex: t2[1], from: t2[2], to: t2[0], tone: 'accent', label: '45°', radius: 30, show: step >= 2 },
                { vertex: t2[2], from: t2[0], to: t2[1], tone: 'accent', label: '45°', radius: 30, show: step >= 2 },
              ]}
            />
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>מול 30° — חצי יתר · <span dir="ltr">1 : √3 : 2</span></span> },
                { step: 2, node: <span>שווה שוקיים ישר-זווית · <span dir="ltr">1 : 1 : √2</span></span> },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'ומה הסיפור עם הגובה ליתר?',
      title: 'הגובה ליתר',
      steps: ['במשולש ישר-זווית מורידים', 'הגובה מחלק את היתר', 'נקרא להם p ו-q.', 'ונוצרים שלושה משולשים'],
      render: ({ step, stepTime, reduced }) => {
        const drop = step >= 1 ? (step === 1 && !reduced ? easeOut(stepTime / 1.4) : 1) : 0;
        return (
          <Split
            visual={
              <RightTriangle
                drop={drop}
                fills={step >= 4}
                highlight={step >= 2 ? { AH: 'accent', HB: 'good', ...(step >= 4 ? {} : { CH: 'primary' as const }) } : {}}
                labels={step >= 3 ? { AH: 'p', HB: 'q' } : {}}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>גובה מהזווית הישרה ליתר</span> },
                { step: 2, node: <span>ההיטלים של הניצבים על היתר: <C tone="accent">p</C>, <C tone="good">q</C></span> },
                { step: 4, tex: '\\triangle AHC \\sim \\triangle CHB \\sim \\triangle ACB', tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'מזה יוצאים שלושה קשרים.',
      title: 'שלושה קשרים',
      steps: ['אחד: הגובה בריבוע', 'שתיים: ניצב בריבוע', 'שלוש: הגובה שווה'],
      render: ({ step }) => {
        const highlight =
          step === 1 ? ({ CH: 'good', AH: 'accent', HB: 'accent' } as const) : step === 2 ? ({ AC: 'primary', AH: 'primary', AB: 'accent' } as const) : step === 3 ? ({ AC: 'accent', BC: 'accent', CH: 'good', AB: 'primary' } as const) : {};
        return (
          <Split visual={<RightTriangle highlight={highlight} labels={{ AH: 'p', HB: 'q', CH: 'h', AC: 'b', BC: 'a', AB: 'c' }} />}>
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: 'h^2 = p \\cdot q', tone: 'key' },
                { step: 2, tex: 'b^2 = c \\cdot p,\\quad a^2 = c \\cdot q', tone: 'key' },
                { step: 3, tex: 'h = \\dfrac{a \\cdot b}{c}', tone: 'key' },
                { step: 3, node: <span>שתי דרכים לחשב את השטח</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ההיטלים הם 4 ו-9.',
      title: 'דוגמה: היטלים 4 ו-9',
      steps: ['הגובה: שורש של 36', 'היתר: 13. ניצב אחד', 'הניצב השני בריבוע', 'ובדיקה בפיתגורס'],
      render: ({ step }) => (
        <Split
          visual={
            <RightTriangle
              highlight={step === 1 ? { CH: 'good' } : step === 2 ? { AC: 'primary' } : step === 3 ? { BC: 'primary' } : {}}
              labels={{
                AH: '4',
                HB: '9',
                ...(step >= 1 ? { CH: '6' } : {}),
                ...(step >= 2 ? { AB: '13', AC: '2√13' } : {}),
                ...(step >= 3 ? { BC: '3√13' } : {}),
              }}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: 'h = \\sqrt{4 \\cdot 9} = 6' },
              { step: 2, tex: 'AC^2 = 13 \\cdot 4 = 52' },
              { step: 3, tex: 'BC^2 = 13 \\cdot 9 = 117' },
              { step: 4, tex: '52 + 117 = 169 = 13^2', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'איך זוכרים איזה היטל',
      title: 'איזה היטל של איזה ניצב',
      steps: ['ההיטל של ניצב הוא', 'תחשוב על שמש'],
      render: ({ step, stepTime, reduced }) => {
        const sun = step >= 2;
        const fall = sun ? (reduced ? 1 : easeOut(stepTime / 1.6)) : 0;
        const rays: PlotSegment[] = [0.9, 2, 3.1].map((x) => ({ from: [x, 7.4], to: [x, 0.25], tone: 'accent', width: 2, arrow: true, progress: fall, show: sun }));
        return (
          <Split
            visual={
              <RightTriangle
                highlight={step >= 1 ? { AC: 'accent', AH: 'accent' } : {}}
                labels={step >= 1 ? { AH: 'הצל' } : {}}
                extra={rays}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note">ההיטל של ניצב = הקטע על היתר שצמוד לו</p>
              <Tag show={sun}>☀ שמש מלמעלה: ההיטל הוא הצל של הניצב</Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'שאלה בסגנון בגרות: מנקודה P',
      title: 'שאלה בסגנון בגרות',
      // "אז הרדיוס הוא 5" is a short sentence right before the next scene; it is revealed by time.
      steps: ['המרחק PO הוא 13', 'משיק, אז מעבירים רדיוס', 'משולש OTP ישר-זווית'],
      render: ({ step, stepTime, reduced }) => {
        const { O, P, T } = BG;
        const answer = step >= 3 && (reduced || stepTime >= 5.4);
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={[{ center: O, r: 5, tone: 'text' }]}
                polygons={[{ points: [O, T, P], tone: 'primary', fill: true, show: step >= 3 }]}
                segments={[
                  { from: P, to: T, tone: 'accent', width: 4.5, label: { text: '12', dx: 6, dy: -12 } },
                  { from: O, to: P, tone: 'primary', width: 3, show: step >= 1, label: { text: '13', dy: 24 } },
                  { from: O, to: T, tone: answer ? 'good' : 'text', width: 3.5, show: step >= 2, label: { text: answer ? '5' : 'r', dx: -14 } },
                ]}
                angles={[{ vertex: T, from: O, to: P, right: true, tone: 'good', show: step >= 2 }]}
                points={[
                  { at: O, tone: 'text', label: 'O', place: 'w' },
                  { at: P, tone: 'text', label: 'P', place: 'e' },
                  { at: T, tone: 'text', label: 'T', place: 'n' },
                ]}
              />
            }
          >
            <Ledger
              step={answer ? 4 : step}
              lines={[
                { step: 0, tex: 'PT = 12' },
                { step: 1, tex: 'PO = 13' },
                { step: 2, tex: 'OT \\perp PT', tone: 'key' },
                { step: 4, tex: 'r = \\sqrt{13^2 - 12^2} = 5', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'מעולה. ועכשיו הקו PO',
      title: 'בדיקה: משיק וחותך',
      steps: ['תבדוק את משפט', 'PA זה 13 פחות 5', 'PB זה 13 ועוד 5', '8 כפול 18 זה 144'],
      render: ({ step }) => {
        const { O, P, T, A, B } = BG;
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={[{ center: O, r: 5, tone: 'text' }]}
                segments={[
                  { from: P, to: T, tone: 'accent', width: 4.5, label: { text: '12', dx: 6, dy: -12 } },
                  { from: B, to: P, tone: 'text', width: 2.5 },
                  { from: P, to: A, tone: 'accent', width: 5, show: step >= 2, label: { text: '8', dy: 24 } },
                  { from: B, to: A, tone: 'primary', width: 5, show: step >= 3, label: { text: '10', dy: 24 } },
                ]}
                points={[
                  { at: O, tone: 'text', label: 'O', place: 'n' },
                  { at: P, tone: 'text', label: 'P', place: 'e' },
                  { at: T, tone: 'text', label: 'T', place: 'n' },
                  { at: A, tone: 'text', label: 'A', place: 'ne' },
                  { at: B, tone: 'text', label: 'B', place: 'nw' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: 'PT^2 = PA \\cdot PB', tone: 'key' },
                { step: 2, tex: 'PA = 13 - 5 = 8' },
                { step: 3, tex: 'PB = 13 + 5 = 18' },
                { step: 4, tex: '8 \\cdot 18 = 144 = 12^2 \\;\\checkmark', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אחת: במשפט שני החותכים לכפול',
      title: 'ארבע טעויות נפוצות',
      steps: ['שתיים: להפעיל את משפטי', 'שלוש: לשייך לניצב', 'ארבע: לשכוח לנמק'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show current={step === 0} wrong="PA \cdot AB" right="PA \cdot PB" note="חיצוני כפול הכול" />
          <InfoCard show={step >= 1} current={step === 1} tone="bad" title="רק במשולש ישר-זווית">
            <span className="vz-small">משפטי הגובה ליתר — רק כשהגובה יורד מהזווית הישרה</span>
          </InfoCard>
          <Mistake show={step >= 2} current={step === 2} wrong="b^2 = c \cdot q" right="b^2 = c \cdot p" note="ההיטל הצמוד לניצב" />
          <InfoCard show={step >= 3} current={step === 3} tone="bad" title="קודם נימוק, אחר כך פיתגורס">
            <span className="vz-small">משיק מאונך לרדיוס בנקודת ההשקה</span>
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'מיתרים נחתכים: חלק כפול חלק.',
      title: 'לסיכום',
      steps: ['שני חותכים: חיצוני', 'משיק וחותך: משיק', 'וכולם מוכחים בדמיון.', 'ובמשולש ישר-זווית: גובה', 'ובתת-פרק הבא: טריגונומטריה'],
      render: ({ step }) => (
        <div className="vz-center">
          <StepList
            step={step}
            items={[
              <span key="0">מיתרים נחתכים: חלק × חלק</span>,
              <span key="1">שני חותכים: חיצוני × הכול</span>,
              <span key="2">משיק וחותך: משיק² = חיצוני × הכול</span>,
              <span key="3">כולם — מדמיון</span>,
              <span key="4">
                ישר-זווית: <span dir="ltr">h² = pq</span> · <span dir="ltr">b² = cp</span>
              </span>,
            ]}
          />
          <Tag show={step >= 5}>הבא: 3ד · טריגונומטריה במישור</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
