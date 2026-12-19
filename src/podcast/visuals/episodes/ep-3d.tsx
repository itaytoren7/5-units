import type { ReactNode } from 'react';
import { Cards, InfoCard, Ledger, Mistake, Reveal, Split, Tag, Tex, easeOut } from '../kit';
import type { PlotSegment } from '../plot';
import type { EpisodeVisuals } from '../types';
import { C, Figure, Frac, StepList, arc, circumcenter, dist, onCircle, type P2 } from '../widgets/geometry';

/* 3ד · טריגונומטריה במישור. Triangles are built from the data in the audio, so every number on the board is measurable. */

const RAD = Math.PI / 180;
const fix = (value: number, digits = 1) => value.toFixed(digits);

// Right triangle for the definitions: the angle α at A, the right angle at B.
const RT = { A: [0, 0] as P2, B: [8, 0] as P2, C: [8, 5] as P2 };

type Tone = 'primary' | 'accent' | 'good' | 'bad' | 'muted';

/** "sin α = opposite / hypotenuse" with the words coloured like the sides in the drawing. */
function Ratio({ fn, num, den, numTone, denTone }: { fn: string; num: ReactNode; den: ReactNode; numTone: Tone; denTone: Tone }) {
  return (
    <span className="gx-row" dir="ltr">
      <Tex>{`\\${fn}\\alpha =`}</Tex>
      <Frac num={<C tone={numTone}>{num}</C>} den={<C tone={denTone}>{den}</C>} />
    </span>
  );
}

/** The definition triangle with chosen sides coloured. */
function DefTriangle({ opp, adj, hyp, h = 'l' }: { opp?: Tone; adj?: Tone; hyp?: Tone; h?: 's' | 'm' | 'l' }) {
  const { A, B, C: Cc } = RT;
  return (
    <Figure
      h={h}
      polygons={[{ points: [A, B, Cc], tone: 'muted', fill: true }]}
      segments={[
        { from: B, to: Cc, tone: opp ?? 'text', width: opp ? 5 : 2.5 },
        { from: A, to: B, tone: adj ?? 'text', width: adj ? 5 : 2.5 },
        { from: A, to: Cc, tone: hyp ?? 'text', width: hyp ? 5 : 2.5 },
      ]}
      angles={[
        { vertex: A, from: B, to: Cc, tone: 'good', label: 'α', radius: 46 },
        { vertex: B, from: A, to: Cc, right: true, tone: 'text' },
      ]}
    />
  );
}

/** A vertical-x unit semicircle used for the sine and cosine traps. */
function UnitHalf({ children, segments = [], points = [], angles = [] }: { children?: ReactNode; segments?: PlotSegment[]; points?: Parameters<typeof Figure>[0]['points']; angles?: Parameters<typeof Figure>[0]['angles'] }) {
  return (
    <Figure
      h="l"
      fit={[
        [-1.25, -0.15],
        [1.25, 1.15],
      ]}
      curves={[arc([0, 0], 1, 0, 180, { tone: 'muted', width: 2.5 })]}
      segments={[{ from: [-1.2, 0], to: [1.2, 0], tone: 'muted', width: 2 }, ...segments]}
      points={points}
      angles={angles}
      extra={children ? () => children : undefined}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'והערה טכנית ראשונה',
      title: 'מחשבון במצב מעלות',
      render: () => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="DEG" tone="good" current>
              <span dir="ltr" className="gx-big">
                sin 30 = 0.5
              </span>
            </InfoCard>
            <InfoCard title="RAD" tone="bad">
              <span dir="ltr" className="gx-big">
                sin 30 = −0.988
              </span>
            </InfoCard>
          </Cards>
          <Tag>בגאומטריה: תמיד DEG</Tag>
        </div>
      ),
    },
    {
      at: 'סינוס, קוסינוס, טנגנס.',
      title: 'סינוס, קוסינוס, טנגנס',
      steps: ['במשולש ישר-זווית, עבור זווית חדה', 'קוסינוס הוא הניצב שליד', 'טנגנס הוא הניצב שמול'],
      render: ({ step }) => {
        const sides = step === 1 ? { opp: 'accent' as const, hyp: 'primary' as const } : step === 2 ? { adj: 'accent' as const, hyp: 'primary' as const } : step === 3 ? { opp: 'accent' as const, adj: 'primary' as const } : {};
        return (
          <Split visual={<DefTriangle {...sides} />}>
            <div className="vz-center">
              <Reveal show={step >= 1}>
                <Ratio fn="sin" num="מול" den="יתר" numTone={step === 1 ? 'accent' : 'muted'} denTone={step === 1 ? 'primary' : 'muted'} />
              </Reveal>
              <Reveal show={step >= 2}>
                <Ratio fn="cos" num="ליד" den="יתר" numTone={step === 2 ? 'accent' : 'muted'} denTone={step === 2 ? 'primary' : 'muted'} />
              </Reveal>
              <Reveal show={step >= 3}>
                <Ratio fn="tan" num="מול" den="ליד" numTone="accent" denTone="primary" />
              </Reveal>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'ואיך בוחרים ביניהם?',
      title: 'איך בוחרים',
      // "שני ניצבים, טנגנס" is a 2-second sentence just before the next scene: it is revealed by time.
      steps: ['שואלים את עצמכם', 'אם זה ניצב שמול ויתר', 'ניצב שליד ויתר'],
      render: ({ step, stepTime, reduced }) => {
        const tan = step >= 3 && (reduced || stepTime >= 2.8);
        return (
          <div className="vz-center">
            <p className="vz-note">איזו צלע ידועה, ואיזו מחפשים?</p>
            <Cards columns={3}>
              <InfoCard show={step >= 2} current={step === 2} title="sin">
                <DefTriangle h="s" opp="accent" hyp="primary" />
                <span className="vz-small">
                  <C tone="accent">מול</C> + <C tone="primary">יתר</C>
                </span>
              </InfoCard>
              <InfoCard show={step >= 3} current={step === 3 && !tan} title="cos">
                <DefTriangle h="s" adj="accent" hyp="primary" />
                <span className="vz-small">
                  <C tone="accent">ליד</C> + <C tone="primary">יתר</C>
                </span>
              </InfoCard>
              <InfoCard show={tan} current={tan} title="tan">
                <DefTriangle h="s" opp="accent" adj="primary" />
                <span className="vz-small">
                  <C tone="accent">מול</C> + <C tone="primary">ליד</C>
                </span>
              </InfoCard>
            </Cards>
          </div>
        );
      },
    },
    {
      at: 'וטיפ שישמש הרבה',
      title: 'שווה שוקיים: מורידים גובה',
      steps: ['זה יעזור מאוד גם'],
      render: ({ step, stepTime, reduced }) => {
        const A: P2 = [0, 0];
        const B: P2 = [8, 0];
        const Cc: P2 = [4, 5];
        const M: P2 = [4, 0];
        const drop = reduced ? 1 : step >= 1 ? 1 : easeOut((stepTime - 1) / 1.4);
        const apart = reduced || step >= 1 ? 0.7 : 0.7 * easeOut((stepTime - 3.5) / 1.4);
        const left = [A, M, Cc].map((p): P2 => [p[0] - apart, p[1]]);
        const right = [M, B, Cc].map((p): P2 => [p[0] + apart, p[1]]);
        return (
          <Split
            visual={
              <Figure
                h="l"
                fit={[
                  [-0.8, 0],
                  [8.8, 5],
                ]}
                polygons={[
                  { points: left, tone: 'primary', fill: true },
                  { points: right, tone: 'accent', fill: true },
                ]}
                segments={[{ from: [Cc[0] - apart, Cc[1]], to: [M[0] - apart, 0], tone: 'good', width: 3.5, progress: Math.max(0, drop) }]}
                angles={[
                  { vertex: [M[0] - apart, 0], from: [A[0] - apart, 0], to: [Cc[0] - apart, Cc[1]], right: true, tone: 'good', show: drop > 0.9 },
                  { vertex: [M[0] + apart, 0], from: [B[0] + apart, 0], to: [Cc[0] + apart, Cc[1]], right: true, tone: 'good', show: drop > 0.9 },
                ]}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note">גובה לבסיס ⇐ שני משולשים ישרי-זווית חופפים</p>
              <Tag show={step >= 1} tone="good">
                שימושי מאוד בטריגונומטריה במרחב
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'ומה עושים כשהמשולש לא ישר-זווית?',
      title: 'משפט הסינוסים',
      steps: ['הראשון, משפט הסינוסים', 'a חלקי סינוס אלפא', 'והיחס הזה שווה ל-2R'],
      render: ({ step, time, reduced }) => {
        const A0: P2 = [0, 0];
        const B0: P2 = [6, 0];
        const C0: P2 = [1.8, 3.6];
        const circle = circumcenter(A0, B0, C0);
        const O = circle.center;
        const startAngle = Math.atan2(C0[1] - O[1], C0[0] - O[0]) / RAD;
        const Cc = step >= 3 && !reduced ? onCircle(O, circle.r, startAngle + 32 * Math.sin(time * 0.6)) : C0;
        const a = dist(B0, Cc);
        const alpha = Math.acos(((Cc[0] - A0[0]) * (B0[0] - A0[0]) + (Cc[1] - A0[1]) * (B0[1] - A0[1])) / (dist(A0, Cc) * dist(A0, B0))) / RAD;
        const pairs = step >= 2;
        return (
          <Split
            visual={
              <Figure
                h="l"
                fit={[
                  [O[0] - circle.r, O[1] - circle.r],
                  [O[0] + circle.r, O[1] + circle.r],
                ]}
                circles={[{ center: O, r: circle.r, tone: 'muted', dashed: true, show: step >= 3 }]}
                polygons={[{ points: [A0, B0, Cc], tone: 'muted', fill: true }]}
                segments={[
                  { from: B0, to: Cc, tone: pairs ? 'accent' : 'text', width: 4, label: { text: 'a', dx: 12, dy: -6 } },
                  { from: A0, to: Cc, tone: pairs ? 'primary' : 'text', width: 4, label: { text: 'b', dx: -14, dy: -4 } },
                  { from: A0, to: B0, tone: pairs ? 'good' : 'text', width: 4, label: { text: 'c', dy: 24 } },
                  { from: O, to: B0, tone: 'text', width: 2, show: step >= 3, label: { text: 'R', t: 0.4, dy: 18 } },
                ]}
                angles={[
                  { vertex: A0, from: B0, to: Cc, tone: pairs ? 'accent' : 'text', label: 'α', radius: 34 },
                  { vertex: B0, from: Cc, to: A0, tone: pairs ? 'primary' : 'text', label: 'β', radius: 34 },
                  { vertex: Cc, from: A0, to: B0, tone: pairs ? 'good' : 'text', label: 'γ', radius: 30 },
                ]}
                points={[{ at: O, tone: 'text', show: step >= 3 }]}
              />
            }
          >
            <div className="vz-center">
              <Ledger
                step={step}
                lines={[
                  { step: 1, node: <span>צלע חלקי סינוס הזווית שמולה — קבוע</span> },
                  { step: 2, tex: '\\dfrac{a}{\\sin\\alpha} = \\dfrac{b}{\\sin\\beta} = \\dfrac{c}{\\sin\\gamma}', tone: 'key' },
                  { step: 3, tex: '= 2R', tone: 'good' },
                ]}
              />
              <Reveal show={step >= 3}>
                <p className="vz-note" dir="ltr">
                  a / sin α = {fix(a, 2)} / {fix(Math.sin(alpha * RAD), 3)} = {fix(a / Math.sin(alpha * RAD), 2)} = 2R
                </p>
              </Reveal>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'מתי משתמשים בו?',
      title: 'מתי משפט הסינוסים',
      // "וגם כשרוצים את רדיוס" is a short sentence right before the example: it appears by time.
      steps: ['בפועל: שתי זוויות וצלע'],
      render: ({ step, stepTime, reduced }) => {
        const radius = step >= 1 && (reduced || stepTime >= 5.4);
        return (
          <div className="vz-center">
            <p className="vz-note">יש זוג: צלע והזווית שמולה, ועוד נתון</p>
            <Cards columns={3}>
              <InfoCard show={step >= 1} current={step === 1 && !radius} title="שתי זוויות וצלע">
                <span className="vz-small">את השלישית מוצאים מ-180°</span>
              </InfoCard>
              <InfoCard show={step >= 1} current={step === 1 && !radius} title="שתי צלעות וזווית">
                <span className="vz-small">זווית שמול אחת מהן</span>
              </InfoCard>
              <InfoCard show={radius} current={radius} title="רדיוס המעגל החוסם">
                <span className="vz-small" dir="ltr">
                  <Tex>{'2R = \\tfrac{a}{\\sin\\alpha}'}</Tex>
                </span>
              </InfoCard>
            </Cards>
          </div>
        );
      },
    },
    {
      at: 'דוגמה: במשולש ABC, AB שווה 10',
      title: 'דוגמה: משפט הסינוסים',
      steps: ['מצא את AC. AB מול', 'אז AC שווה 10 כפול', 'יוצא בערך 8.16.'],
      render: ({ step }) => {
        const B: P2 = [0, 0];
        const A: P2 = [10 * Math.cos(45 * RAD), 10 * Math.sin(45 * RAD)];
        const Cc: P2 = [A[0] + A[1] / Math.tan(60 * RAD), 0];
        const pairs = step >= 1;
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[{ points: [A, B, Cc], tone: 'muted', fill: true }]}
                segments={[
                  { from: A, to: B, tone: pairs ? 'accent' : 'text', width: 4, label: { text: '10', dx: -16, dy: -4 } },
                  { from: A, to: Cc, tone: pairs ? 'primary' : 'text', width: 4, label: { text: step >= 3 ? '8.16' : '?', dx: 18, dy: -4 } },
                  { from: B, to: Cc, tone: 'text', width: 2.5 },
                ]}
                angles={[
                  { vertex: B, from: Cc, to: A, tone: pairs ? 'primary' : 'text', label: '45°', radius: 40 },
                  { vertex: Cc, from: A, to: B, tone: pairs ? 'accent' : 'text', label: '60°', radius: 34 },
                ]}
                points={[
                  { at: A, tone: 'text', label: 'A', place: 'n' },
                  { at: B, tone: 'text', label: 'B', place: 'sw' },
                  { at: Cc, tone: 'text', label: 'C', place: 'se' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, tex: '\\dfrac{AC}{\\sin 45^\\circ} = \\dfrac{AB}{\\sin 60^\\circ}', tone: 'key' },
                { step: 2, tex: 'AC = \\dfrac{10 \\sin 45^\\circ}{\\sin 60^\\circ}' },
                { step: 3, tex: 'AC \\approx 8.16', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ודוגמה לרדיוס',
      title: 'דוגמה: רדיוס המעגל החוסם',
      render: ({ stepTime, reduced }) => {
        const O: P2 = [0, 0];
        const A = onCircle(O, 5, 100);
        const B = onCircle(O, 5, 240);
        const Cc = onCircle(O, 5, 300);
        const shown = reduced ? 3 : stepTime >= 7.5 ? 3 : stepTime >= 4 ? 2 : 1;
        return (
          <Split
            visual={
              <Figure
                h="l"
                circles={[{ center: O, r: 5, tone: 'text' }]}
                polygons={[{ points: [A, B, Cc], tone: 'muted', fill: true }]}
                segments={[
                  { from: B, to: Cc, tone: 'accent', width: 4.5, label: { text: '5', dy: -20 } },
                  { from: O, to: A, tone: 'good', width: 3, show: shown >= 3, label: { text: 'R = 5', dx: 30, dy: 0 } },
                ]}
                angles={[{ vertex: A, from: B, to: Cc, tone: 'accent', label: '30°', radius: 46 }]}
                points={[
                  { at: A, tone: 'text', label: 'A', place: 'n' },
                  { at: B, tone: 'text', label: 'B', place: 'sw' },
                  { at: Cc, tone: 'text', label: 'C', place: 'se' },
                  { at: O, tone: 'text', show: shown >= 3 },
                ]}
              />
            }
          >
            <Ledger
              step={shown}
              lines={[
                { step: 1, tex: '2R = \\dfrac{a}{\\sin A}', tone: 'key' },
                { step: 2, tex: '2R = \\dfrac{5}{\\sin 30^\\circ} = \\dfrac{5}{0.5} = 10' },
                { step: 3, tex: 'R = 5', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'שמעתי שיש פה מלכודת.',
      title: 'המלכודת: שתי זוויות, אותו סינוס',
      // "המחשבון נותן רק את החדה" is a 2.6-second sentence before Omer's question: it appears by time.
      steps: ['כן. כשמוצאים זווית'],
      render: ({ step, stepTime, time, reduced }) => {
        const s = reduced || step < 1 ? 0.8 : 0.62 + 0.25 * Math.sin(time * 0.5);
        const alpha = Math.asin(s) / RAD;
        const P1: P2 = [Math.cos(alpha * RAD), s];
        const P2p: P2 = [-Math.cos(alpha * RAD), s];
        const calc = step >= 1 && (reduced || stepTime >= 11);
        return (
          <Split
            ratio="visual"
            visual={
              <UnitHalf
                segments={[
                  { from: [-1.15, s], to: [1.15, s], tone: 'good', width: 2, dashed: true },
                  { from: [0, 0], to: P1, tone: 'accent', width: 3.5 },
                  { from: [0, 0], to: P2p, tone: 'primary', width: 3.5, show: step >= 1 },
                ]}
                points={[
                  { at: P1, tone: 'accent' },
                  { at: P2p, tone: 'primary', show: step >= 1 },
                ]}
                angles={[
                  { vertex: [0, 0], from: [1, 0], to: P1, tone: 'accent', label: `${fix(alpha)}°`, radius: 40 },
                  { vertex: [0, 0], from: [1, 0], to: P2p, tone: 'primary', label: `${fix(180 - alpha)}°`, radius: 84, show: step >= 1 },
                ]}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note" dir="ltr">
                sin = {fix(s, 2)}
              </p>
              <Reveal show={step >= 1}>
                <p className="vz-note">
                  <C tone="accent">
                    <Tex>{'\\alpha'}</Tex>
                  </C>{' '}
                  וגם{' '}
                  <C tone="primary">
                    <Tex>{'180^\\circ - \\alpha'}</Tex>
                  </C>
                </p>
              </Reveal>
              <Tag show={calc} tone="bad">
                המחשבון נותן רק את החדה
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'אז איך יודעים איזו?',
      title: 'שני משולשים אפשריים',
      steps: ['בודקים. דוגמה: a שווה 5', 'סינוס B שווה 8', 'אז B יכולה להיות', 'בשתי האפשרויות סכום'],
      render: ({ step, stepTime, reduced }) => {
        const A: P2 = [0, 0];
        const Cc: P2 = [8 * Math.cos(30 * RAD), 8 * Math.sin(30 * RAD)];
        const B1: P2 = [Cc[0] - 3, 0];
        const B2: P2 = [Cc[0] + 3, 0];
        const sweep = step >= 2 ? (step === 2 && !reduced ? easeOut(stepTime / 1.8) : 1) : 0;
        const both = step >= 3;
        return (
          <Split
            ratio="visual"
            visual={
              <Figure
                h="l"
                fit={[
                  [0, -2],
                  [11, 4.4],
                ]}
                polygons={[
                  { points: [A, B2, Cc], tone: 'accent', fill: true, show: both },
                  { points: [A, B1, Cc], tone: 'primary', fill: true, show: both },
                ]}
                curves={[arc(Cc, 5, 200, 340, { tone: 'good', width: 2.5, dashed: true, progress: sweep, show: step >= 2 })]}
                segments={[
                  { from: A, to: [11.2, 0], tone: 'text', width: 2 },
                  { from: A, to: Cc, tone: 'text', width: 3.5, show: step >= 1, label: { text: '8', dx: -10, dy: -10 } },
                  { from: Cc, to: B1, tone: 'primary', width: 3.5, show: both, label: { text: '5', dx: -10 } },
                  { from: Cc, to: B2, tone: 'accent', width: 3.5, show: both, label: { text: '5', dx: 12 } },
                ]}
                angles={[
                  { vertex: A, from: [5, 0], to: Cc, tone: 'text', label: '30°', radius: 64, show: step >= 1 },
                  { vertex: B1, from: [11, 0], to: Cc, tone: 'primary', label: '126.9°', radius: 26, show: both },
                  { vertex: B2, from: A, to: Cc, tone: 'accent', label: '53.1°', radius: 30, show: both },
                ]}
                points={[
                  { at: A, tone: 'text', label: 'A', place: 'sw' },
                  { at: Cc, tone: 'text', label: 'C', place: 'n', show: step >= 1 },
                  { at: B1, tone: 'primary', label: 'B₁', place: 's', show: both },
                  { at: B2, tone: 'accent', label: 'B₂', place: 's', show: both },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'a = 5,\\; b = 8,\\; \\angle A = 30^\\circ' },
                { step: 2, tex: '\\sin B = \\dfrac{8 \\cdot \\tfrac12}{5} = 0.8', tone: 'key' },
                { step: 3, tex: 'B \\approx 53.1^\\circ \\;\\;|\\;\\; 126.9^\\circ' },
                { step: 4, tex: '30^\\circ + 126.9^\\circ < 180^\\circ', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'והכלל שעוזר לפסול',
      title: 'איך פוסלים אפשרות',
      steps: ['אם מחפשים זווית שמול', 'ובמשולש מסוים שמופיע'],
      render: ({ step }) => {
        const B: P2 = [0, 0];
        const Cc: P2 = [7, 0];
        const A: P2 = [1.5, 3];
        return (
          <Split
            visual={
              <Figure
                h="m"
                polygons={[{ points: [A, B, Cc], tone: 'muted', fill: true }]}
                segments={[
                  { from: A, to: B, tone: 'accent', width: 5, label: { text: 'קטנה', dx: -26 } },
                  { from: B, to: Cc, tone: 'primary', width: 5, label: { text: 'גדולה', dy: 24 } },
                ]}
                angles={[
                  { vertex: Cc, from: A, to: B, tone: 'accent', radius: 46 },
                  { vertex: A, from: B, to: Cc, tone: 'primary', radius: 26 },
                ]}
              />
            }
          >
            <StepList
              step={step}
              items={[
                <span key="0">מול צלע קטנה — זווית קטנה</span>,
                <span key="1">זווית מול הצלע הקטנה — בהכרח חדה</span>,
                <span key="2">לפעמים נתון שהזווית קהה</span>,
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'המשפט השני: c בריבוע',
      title: 'משפט הקוסינוסים',
      steps: ['זה נראה כמו פיתגורס', 'בדיוק. כשגמא שווה 90'],
      render: ({ step, stepTime, time, reduced }) => {
        const swing = 80 + 38 * Math.sin(time * 0.55);
        const gamma = reduced ? 70 : step >= 2 ? swing + (90 - swing) * easeOut(stepTime / 1.2) : swing;
        const Cc: P2 = [0, 0];
        const A: P2 = [6, 0];
        const B = onCircle(Cc, 5, gamma);
        const c = dist(A, B);
        const right = step >= 2 && Math.abs(gamma - 90) < 0.5;
        return (
          <Split
            visual={
              <Figure
                h="l"
                fit={[
                  [-2.2, -0.4],
                  [6.2, 5.2],
                ]}
                polygons={[{ points: [Cc, A, B], tone: 'muted', fill: true }]}
                segments={[
                  { from: Cc, to: B, tone: 'primary', width: 4, label: { text: 'a', dx: -14 } },
                  { from: Cc, to: A, tone: 'primary', width: 4, label: { text: 'b', dy: 24 } },
                  { from: A, to: B, tone: 'accent', width: 4.5, label: { text: 'c', dx: 12, dy: -8 } },
                ]}
                angles={[{ vertex: Cc, from: A, to: B, tone: 'good', label: right ? undefined : 'γ', right, radius: 32 }]}
                points={[{ at: Cc, tone: 'text', label: 'C', place: 'sw' }]}
              />
            }
          >
            <div className="vz-center">
              <Ledger
                step={step}
                lines={[
                  { step: 0, tex: 'c^2 = a^2 + b^2 - 2ab\\cos\\gamma', tone: 'key' },
                  { step: 2, tex: '\\gamma = 90^\\circ \\Rightarrow c^2 = a^2 + b^2', tone: 'good' },
                ]}
              />
              <p className="vz-note" dir="ltr">
                γ = {fix(gamma, 0)}° · c = {fix(c, 2)}
              </p>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'משתמשים בו בשני מקרים',
      title: 'מתי משפט הקוסינוסים',
      render: ({ stepTime, reduced }) => {
        const second = reduced || stepTime >= 6.4;
        const tri: P2[] = [
          [0, 0],
          [5, 0],
          [1.6, 2.8],
        ];
        return (
          <Cards columns={2}>
            <InfoCard title="שתי צלעות והזווית שביניהן" current={!second}>
              <Figure
                margin={0.08}
                polygons={[{ points: tri, tone: 'muted', fill: true }]}
                segments={[
                  { from: tri[0], to: tri[1], tone: 'primary', width: 4 },
                  { from: tri[0], to: tri[2], tone: 'primary', width: 4 },
                  { from: tri[1], to: tri[2], tone: 'accent', width: 4, dashed: true },
                ]}
                angles={[{ vertex: tri[0], from: tri[1], to: tri[2], tone: 'good', radius: 40 }]}
              />
              <span className="vz-small">⇐ הצלע השלישית</span>
            </InfoCard>
            <InfoCard show={second} title="שלוש צלעות" current={second}>
              <Figure
                margin={0.08}
                polygons={[{ points: tri, tone: 'muted', fill: true }]}
                segments={[
                  { from: tri[0], to: tri[1], tone: 'primary', width: 4 },
                  { from: tri[0], to: tri[2], tone: 'primary', width: 4 },
                  { from: tri[1], to: tri[2], tone: 'primary', width: 4 },
                ]}
                angles={[{ vertex: tri[0], from: tri[1], to: tri[2], tone: 'accent', radius: 40, label: '?' }]}
              />
              <span className="vz-small">⇐ זווית</span>
            </InfoCard>
          </Cards>
        );
      },
    },
    {
      at: 'דוגמה ראשונה: a שווה 7, b שווה 8',
      title: 'דוגמה: הצלע השלישית',
      // "c בערך 7.55" closes the second step 4.4 s in; it is revealed by time.
      steps: ['c בריבוע שווה 49', 'כלומר 113 פחות 56'],
      render: ({ step, stepTime, reduced }) => {
        const Cc: P2 = [0, 0];
        const B: P2 = [7, 0];
        const A: P2 = [8 * Math.cos(60 * RAD), 8 * Math.sin(60 * RAD)];
        const done = step >= 2 && (reduced || stepTime >= 4.4);
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[{ points: [A, B, Cc], tone: 'muted', fill: true }]}
                segments={[
                  { from: Cc, to: B, tone: 'primary', width: 4, label: { text: '7', dy: 24 } },
                  { from: Cc, to: A, tone: 'primary', width: 4, label: { text: '8', dx: -14 } },
                  { from: A, to: B, tone: done ? 'good' : 'accent', width: 4.5, label: { text: done ? '7.55' : 'c', dx: 20, dy: -6 } },
                ]}
                angles={[{ vertex: Cc, from: B, to: A, tone: 'good', label: '60°', radius: 40 }]}
              />
            }
          >
            <Ledger
              step={done ? 3 : step}
              lines={[
                { step: 1, tex: 'c^2 = 49 + 64 - 2\\cdot 56 \\cdot \\tfrac12' },
                { step: 2, tex: 'c^2 = 113 - 56 = 57' },
                { step: 3, tex: 'c = \\sqrt{57} \\approx 7.55', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'דוגמה שנייה: משולש עם צלעות 5, 7, 8',
      title: 'דוגמה: זווית משלוש צלעות',
      // "אז הזווית היא 60 מעלות בדיוק" is revealed by time inside the last step.
      steps: ['מה הזווית מול הצלע 7?', 'קוסינוס הזווית שווה', 'זה 40 חלקי 80'],
      render: ({ step, stepTime, reduced }) => {
        const P: P2 = [0, 0];
        const Q: P2 = [8, 0];
        const R: P2 = [5 * Math.cos(60 * RAD), 5 * Math.sin(60 * RAD)];
        const done = step >= 3 && (reduced || stepTime >= 2.7);
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[{ points: [P, Q, R], tone: 'muted', fill: true }]}
                segments={[
                  { from: P, to: R, tone: 'primary', width: 4, label: { text: '5', dx: -14 } },
                  { from: P, to: Q, tone: 'primary', width: 4, label: { text: '8', dy: 24 } },
                  { from: Q, to: R, tone: 'accent', width: 4.5, label: { text: '7', dx: 14, dy: -6 } },
                ]}
                angles={[{ vertex: P, from: Q, to: R, tone: done ? 'good' : 'accent', label: done ? '60°' : '?', radius: 40, show: step >= 1 }]}
              />
            }
          >
            <Ledger
              step={done ? 4 : step}
              lines={[
                { step: 2, tex: '\\cos\\theta = \\dfrac{25 + 64 - 49}{2 \\cdot 5 \\cdot 8}', tone: 'key' },
                { step: 3, tex: '\\cos\\theta = \\dfrac{40}{80} = \\tfrac12' },
                { step: 4, tex: '\\theta = 60^\\circ', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואם הקוסינוס יוצא שלילי?',
      title: 'קוסינוס שלילי: זווית קהה',
      steps: ['אז הזווית קהה', 'בניגוד לסינוס, קוסינוס'],
      render: ({ step, time, reduced }) => {
        const x = reduced ? -0.5 : step >= 1 ? 0.15 + 0.7 * Math.sin(time * 0.5) - 0.35 : 0.5;
        const theta = Math.acos(x) / RAD;
        const P: P2 = [x, Math.sqrt(1 - x * x)];
        const obtuse = x < 0;
        return (
          <Split
            ratio="visual"
            visual={
              <UnitHalf
                segments={[
                  { from: [x, -0.1], to: [x, 1.1], tone: 'good', width: 2, dashed: true },
                  { from: [0, 0], to: P, tone: obtuse ? 'accent' : 'primary', width: 3.5 },
                ]}
                points={[{ at: P, tone: obtuse ? 'accent' : 'primary' }]}
                angles={[{ vertex: [0, 0], from: [1, 0], to: P, tone: obtuse ? 'accent' : 'primary', label: `${fix(theta)}°`, radius: 46 }]}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note" dir="ltr">
                cos = {fix(x, 2)}
              </p>
              <Tag show={step >= 1} tone="key">
                שלילי ⇐ קהה (בין 90° ל-180°)
              </Tag>
              <Tag show={step >= 2} tone="good">
                קוסינוס — תשובה אחת. עדיף לזוויות
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'ושטח?',
      title: 'שטח בעזרת סינוס',
      steps: ['שטח משולש שווה חצי', 'בדוגמה של 7, 8 ו-60', 'ושתי הרחבות שימושיות', 'ושטח מרובע כלשהו'],
      render: ({ step }) => {
        const Cc: P2 = [0, 0];
        const B: P2 = [7, 0];
        const A: P2 = [8 * Math.cos(60 * RAD), 8 * Math.sin(60 * RAD)];
        const D: P2 = [A[0] + 7, A[1]];
        const foot: P2 = [A[0], 0];
        if (step >= 4) {
          const q: P2[] = [
            [0, 0],
            [6, -1],
            [7.5, 3],
            [1.5, 4],
          ];
          const X = intersect(q[0], q[2], q[1], q[3]);
          return (
            <Split
              visual={
                <Figure
                  h="l"
                  polygons={[{ points: q, tone: 'muted', fill: true }]}
                  segments={[
                    { from: q[0], to: q[2], tone: 'primary', width: 4, label: { text: 'd₁', t: 0.8, dy: 22 } },
                    { from: q[1], to: q[3], tone: 'accent', width: 4, label: { text: 'd₂', t: 0.8, dx: -14 } },
                  ]}
                  angles={[{ vertex: X, from: q[2], to: q[3], tone: 'good', label: 'θ', radius: 30 }]}
                />
              }
            >
              <Ledger
                step={1}
                lines={[
                  { step: 0, tex: 'S = \\tfrac12\\,ab\\sin\\gamma' },
                  { step: 1, node: <span>מרובע: <Tex>{'S = \\tfrac12\\,d_1 d_2 \\sin\\theta'}</Tex></span>, tone: 'key' },
                ]}
              />
            </Split>
          );
        }
        return (
          <Split
            visual={
              <Figure
                h="l"
                fit={[Cc, D]}
                polygons={[
                  { points: [Cc, B, A], tone: 'primary', fill: true },
                  { points: [B, D, A], tone: 'accent', fill: true, show: step >= 3 },
                ]}
                segments={[
                  { from: Cc, to: B, tone: 'primary', width: 4, label: { text: step >= 2 ? '7' : 'a', dy: 24 } },
                  { from: Cc, to: A, tone: 'primary', width: 4, label: { text: step >= 2 ? '8' : 'b', dx: -14 } },
                  { from: A, to: foot, tone: 'good', width: 2.5, dashed: true, show: step >= 1 && step < 3 },
                ]}
                angles={[{ vertex: Cc, from: B, to: A, tone: 'good', label: step >= 2 ? '60°' : 'γ', radius: 40 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'S = \\tfrac12\\,ab\\sin\\gamma', tone: 'key' },
                { step: 2, tex: '\\tfrac12 \\cdot 56 \\cdot \\tfrac{\\sqrt3}{2} = 14\\sqrt3 \\approx 24.25', tone: 'good' },
                { step: 3, node: <span>מקבילית: <Tex>{'S = ab\\sin\\gamma'}</Tex> (בלי חצי)</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אז בוא נסכם מתי מה.',
      title: 'מתי מה',
      steps: ['שתי זוויות וצלע', 'שתי צלעות והזווית שביניהן', 'שלוש צלעות: קוסינוסים.', 'שתי צלעות וזווית שמול'],
      render: ({ step }) => (
        <StepList
          step={step}
          from={1}
          items={[
            <span key="1">
              שתי זוויות וצלע ⇐ <C tone="primary">סינוסים</C>
            </span>,
            <span key="2">
              שתי צלעות והזווית שביניהן ⇐ <C tone="accent">קוסינוסים</C>
            </span>,
            <span key="3">
              שלוש צלעות ⇐ <C tone="accent">קוסינוסים</C>
            </span>,
            <span key="4">
              שתי צלעות וזווית מול אחת ⇐ <C tone="primary">סינוסים</C> <C tone="bad">+ מלכודת</C>
            </span>,
          ]}
        />
      ),
    },
    {
      at: 'ובמצבים מסובכים',
      title: 'מרובע: מפרקים למשולשים',
      steps: ['הצלע המשותפת היא הגשר'],
      render: ({ step, stepTime, reduced }) => {
        const A: P2 = [0, 0];
        const B: P2 = [6, -0.5];
        const Cc: P2 = [7, 3.5];
        const D: P2 = [1.5, 4.5];
        const first = reduced || step >= 1 || stepTime >= 2.5;
        const second = reduced || step >= 1 || stepTime >= 5;
        return (
          <Split
            visual={
              <Figure
                h="l"
                polygons={[
                  { points: [A, B, Cc, D], tone: 'muted', width: 2.5 },
                  { points: [A, B, Cc], tone: 'primary', fill: true, show: first },
                  { points: [A, Cc, D], tone: 'accent', fill: true, show: second },
                ]}
                segments={[{ from: A, to: Cc, tone: 'good', width: step >= 1 ? 6 : 3, dashed: step < 1 }]}
                labels={[
                  { at: [4.6, 0.9], text: '1', tone: 'primary', show: first, size: 30, bold: true },
                  { at: [2.9, 3.0], text: '2', tone: 'accent', show: second, size: 30, bold: true },
                ]}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note">אלכסון ⇐ שני משולשים ⇐ פותרים אחד אחרי השני</p>
              <Tag show={step >= 1} tone="good">
                הצלע המשותפת היא הגשר
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'אחת: מחשבון במצב רדיאנים.',
      title: 'ארבע טעויות נפוצות',
      steps: ['שתיים: לשכוח את האפשרות', 'שלוש: במשפט הקוסינוסים', 'ארבע: לעגל באמצע'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <InfoCard show current={step === 0} tone="bad" title="מחשבון ב-RAD">
            <span className="vz-small">בודקים DEG לפני שמתחילים</span>
          </InfoCard>
          <Mistake show={step >= 1} current={step === 1} wrong="B = 53.1^\circ" right="B = 53.1^\circ,\ 126.9^\circ" note="בודקים גם 180° פחות הזווית" />
          <Mistake show={step >= 2} current={step === 2} wrong="c^2 = a^2 + b^2 - 2ab\cos\alpha" right="c^2 = a^2 + b^2 - 2ab\cos\gamma" note="הזווית שמול הצלע המבוקשת" />
          <InfoCard show={step >= 3} current={step === 3} tone="bad" title="עיגול באמצע החישוב">
            <span className="vz-small">שומרים ערכים מלאים, מעגלים רק בסוף</span>
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'במשולש ישר-זווית: סינוס',
      title: 'לסיכום',
      steps: ['בכל משולש: סינוסים', 'שטח: חצי צלע', 'ובפרק הבא יוצאים'],
      render: ({ step }) => (
        <div className="vz-center">
          <StepList
            step={step}
            items={[
              <span key="0">ישר-זווית: sin, cos, tan</span>,
              <span key="1">
                יש זוג צלע+זווית מולה ⇐ <C tone="primary">סינוסים</C>; אין ⇐ <C tone="accent">קוסינוסים</C>
              </span>,
              <span key="2">
                שטח: <Tex>{'\\tfrac12\\,ab\\sin\\gamma'}</Tex>
              </span>,
            ]}
          />
          <Tag show={step >= 3}>הבא: 4א · יוצאים למרחב</Tag>
        </div>
      ),
    },
  ],
};

/** Where segment p1p2 meets segment p3p4. */
function intersect(p1: P2, p2: P2, p3: P2, p4: P2): P2 {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const a = p1[0] * p2[1] - p1[1] * p2[0];
  const b = p3[0] * p4[1] - p3[1] * p4[0];
  return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
}

export default visuals;
