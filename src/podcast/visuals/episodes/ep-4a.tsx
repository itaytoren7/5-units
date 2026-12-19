import { Cards, InfoCard, Ledger, Reveal, Split, Tag, easeOut } from '../kit';
import type { PlotTone } from '../plot';
import type { EpisodeVisuals } from '../types';
import { Figure, Space, StepList, angleAt, boxEdges, boxNames, boxPoints, lerp2, planeAt, project, type P2, type P3, type SpaceEdge } from '../widgets/geometry';

/* 4א · יסודות המרחב: ישרים, מישורים וזוויות. Drawn in cabinet projection; the true angles are computed in 3D. */

const RAD = Math.PI / 180;
const fix = (value: number, digits = 1) => value.toFixed(digits);
const add = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (a: P3, k: number): P3 => [a[0] * k, a[1] * k, a[2] * k];

const BOX = boxPoints(4, 3, 3);

/** The true angle (degrees) at v between v→a and v→b, in 3D. */
function angle3(v: P3, a: P3, b: P3): number {
  const u: P3 = [a[0] - v[0], a[1] - v[1], a[2] - v[2]];
  const w: P3 = [b[0] - v[0], b[1] - v[1], b[2] - v[2]];
  const dot = u[0] * w[0] + u[1] * w[1] + u[2] * w[2];
  return Math.acos(dot / (Math.hypot(...u) * Math.hypot(...w))) / RAD;
}

/** A right triangle drawn flat, the way it is solved on paper: right angle at Q, legs QR (up) and QS (along). */
function FlatTriangle({ up, along, labels, angleLabel, tones }: { up: number; along: number; labels: [string, string, string]; angleLabel?: string; tones?: [PlotTone, PlotTone, PlotTone] }) {
  const Q: P2 = [0, 0];
  const R: P2 = [0, up];
  const S: P2 = [along, 0];
  const [t1, t2, t3] = tones ?? ['primary', 'primary', 'accent'];
  return (
    <Figure
      h="xs"
      size={32}
      polygons={[{ points: [Q, R, S], tone: 'muted', fill: true }]}
      segments={[
        {
          from: Q,
          to: R,
          tone: t1,
          width: 4,
          label: labels[0] ? { text: labels[0], dx: -14 } : undefined,
        },
        {
          from: Q,
          to: S,
          tone: t2,
          width: 4,
          label: labels[1] ? { text: labels[1], dy: 24 } : undefined,
        },
        {
          from: R,
          to: S,
          tone: t3,
          width: 4,
          label: labels[2] ? { text: labels[2], dx: 12, dy: -10 } : undefined,
        },
      ]}
      angles={[
        { vertex: Q, from: S, to: R, right: true, tone: 'text' },
        {
          vertex: S,
          from: Q,
          to: R,
          tone: 'good',
          label: angleLabel,
          radius: 40,
          show: Boolean(angleLabel),
        },
      ]}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'זו הבעיה של כולם',
      title: 'כל שאלה במרחב: משולש שטוח',
      steps: ['מזהים את המשולש הנכון'],
      render: ({ step, stepTime, reduced }) => {
        const out = step >= 1 ? (reduced ? 1 : easeOut((stepTime - 0.8) / 1.8)) : 0;
        const from = [BOX.A, BOX.C, BOX['C′']].map(project);
        const to: P2[] = [
          [8, 0],
          [13, 0],
          [13, 3],
        ];
        const moving = from.map((p, i) => lerp2(p, to[i], out));
        return (
          <div className="vz-center">
            <Space
              h="l"
              pts={BOX}
              fit={to}
              edges={boxEdges()}
              faces={[{ pts: ['A', 'C', 'C′'], tone: 'accent', show: out < 0.05 }]}
              flat={{
                polygons: [
                  {
                    points: moving,
                    tone: 'accent',
                    fill: true,
                    show: out >= 0.05,
                  },
                ],
                angles: [
                  {
                    vertex: moving[1],
                    from: moving[0],
                    to: moving[2],
                    right: true,
                    tone: 'text',
                    show: out > 0.95,
                  },
                ],
              }}
            />
            <Tag show={out > 0.95} tone="good">
              משולש שטוח ⇐ פותרים בכלים של 3ד
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'מה שונה במרחב?',
      title: 'ישרים במרחב',
      steps: ['במישור, שני ישרים', 'במרחב יש אפשרות שלישית', 'תסתכל על תיבה'],
      render: ({ step }) => {
        if (step < 2) {
          return (
            <Cards columns={2}>
              <InfoCard show={step >= 1} title="נחתכים">
                <Figure
                  margin={0.1}
                  segments={[
                    { from: [0, 0], to: [4, 2], tone: 'primary', width: 4 },
                    { from: [0, 2], to: [4, 0], tone: 'accent', width: 4 },
                  ]}
                  points={[{ at: [2, 1], tone: 'good' }]}
                />
              </InfoCard>
              <InfoCard show={step >= 1} title="מקבילים">
                <Figure
                  margin={0.1}
                  segments={[
                    { from: [0, 0], to: [4, 0.8], tone: 'primary', width: 4 },
                    { from: [0, 1.4], to: [4, 2.2], tone: 'accent', width: 4 },
                  ]}
                />
              </InfoCard>
            </Cards>
          );
        }
        const skew = step >= 3;
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={BOX}
                edges={[
                  ...boxEdges(),
                  {
                    from: 'A′',
                    to: 'B′',
                    tone: 'accent',
                    width: 5,
                    show: skew,
                  },
                  {
                    from: 'B′',
                    to: [6.2, 0, 3],
                    tone: 'accent',
                    width: 2,
                    dashed: true,
                    show: skew,
                  },
                  { from: 'B', to: 'C', tone: 'primary', width: 5, show: skew },
                  {
                    from: 'C',
                    to: [4, 5.4, 0],
                    tone: 'primary',
                    width: 2,
                    dashed: true,
                    show: skew,
                  },
                ]}
                names={boxNames(skew)}
              />
            }
          >
            <div className="vz-center">
              <p className="gx-big gx-t-primary">ישרים מצטלבים</p>
              <p className="vz-note">לא נפגשים, לא מקבילים: לא באותו מישור</p>
              <Reveal show={skew}>
                <p className="vz-note">
                  <span className="gx-t-accent">A′B′</span> ו-
                  <span className="gx-t-primary">BC</span> לעולם לא ייפגשו
                </p>
              </Reveal>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'ושני מישורים או מקבילים',
      title: 'שני מישורים',
      steps: ['הישר הזה נקרא ישר החיתוך'],
      render: ({ step, stepTime, reduced }) => {
        const wall = reduced || step >= 1 || stepTime >= 4;
        const pts: Record<string, P3> = { o: [0, 0, 0], x: [6, 4, 3] };
        return (
          <Split
            ratio="visual"
            visual={
              <Space
                h="l"
                pts={pts}
                faces={[
                  {
                    pts: planeAt(0, 6, 0, 4, 0),
                    tone: 'primary',
                    outline: true,
                  },
                  {
                    pts: planeAt(0, 6, 0, 4, 3),
                    tone: 'muted',
                    dashed: true,
                    outline: true,
                    show: !wall,
                  },
                  {
                    pts: [
                      [0, 4, 0],
                      [6, 4, 0],
                      [6, 4, 3],
                      [0, 4, 3],
                    ],
                    tone: 'accent',
                    outline: true,
                    show: wall,
                  },
                ]}
                edges={[
                  {
                    from: [0, 4, 0],
                    to: [6, 4, 0],
                    tone: 'good',
                    width: step >= 1 ? 6 : 3,
                    show: wall,
                  },
                ]}
                labels={[
                  { at: [3, 2, 0], text: 'רצפה', tone: 'primary' },
                  { at: [3, 2, 3], text: 'תקרה', tone: 'muted', show: !wall },
                  { at: [3, 4, 2], text: 'קיר', tone: 'accent', show: wall },
                  {
                    at: [6, 4, 0],
                    text: 'ישר החיתוך',
                    tone: 'good',
                    dx: 1.6,
                    show: step >= 1,
                  },
                ]}
              />
            }
          >
            <Ledger
              step={wall ? (step >= 1 ? 2 : 1) : 0}
              lines={[
                { step: 0, node: <span>מקבילים: רצפה ותקרה</span> },
                { step: 1, node: <span>נחתכים בישר: קיר ורצפה</span> },
                {
                  step: 2,
                  node: <span>ישר החיתוך — הבסיס לזווית בין מישורים</span>,
                  tone: 'good',
                },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'מתי ישר מאונך למישור?',
      title: 'ישר מאונך למישור',
      steps: ['כשהוא מאונך לכל ישר', 'תחשוב על עמוד ישר'],
      render: ({ step, time, reduced }) => {
        const O: P3 = [3, 1, 0];
        const top: P3 = [3, 1, 3.6];
        const turn = reduced ? 30 : time * 35;
        const u: P3 = [Math.cos(turn * RAD), Math.sin(turn * RAD), 0];
        const end = add(O, scale(u, 2.6));
        const start = add(O, scale(u, -2.6));
        return (
          <Split
            ratio="visual"
            visual={
              <Space
                h="l"
                pts={{ O, top, a: [0, -2, 0], b: [6, 4, 0] }}
                faces={[{ pts: planeAt(0, 6, -2, 4), tone: 'primary', outline: true }]}
                edges={[
                  {
                    from: [0.4, -1.2, 0],
                    to: [5.6, 3.2, 0],
                    tone: 'muted',
                    width: 1.5,
                    show: step >= 1,
                  },
                  {
                    from: [0.4, 2.8, 0],
                    to: [5.6, -0.8, 0],
                    tone: 'muted',
                    width: 1.5,
                    show: step >= 1,
                  },
                  {
                    from: start,
                    to: end,
                    tone: 'accent',
                    width: 3.5,
                    show: step >= 1,
                  },
                  { from: O, to: top, tone: 'good', width: 5 },
                ]}
                rights={[{ at: O, a: top, b: end, tone: 'good', show: step >= 1 }]}
                names={[{ p: 'O', place: 'sw' }]}
              />
            }
          >
            <div className="vz-center">
              <p className="vz-note">מאונך לכל ישר במישור שעובר דרך נקודת המפגש</p>
              <Tag show={step >= 2} tone="good">
                כמו עמוד שעומד על הרצפה
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'ואיך מוכיחים שישר מאונך למישור?',
      title: 'איך מוכיחים, ואיך משתמשים',
      steps: ['מספיק להראות שהוא מאונך', 'והכיוון השני הוא השימושי', 'וזה הנימוק שכותבים'],
      render: ({ step }) => {
        if (step < 2) {
          const O: P3 = [3, 1, 0];
          const top: P3 = [3, 1, 3.6];
          const l1: P3 = [5.6, 2.2, 0];
          const l2: P3 = [1.2, 3.4, 0];
          return (
            <Split
              visual={
                <Space
                  h="l"
                  pts={{ O, top, a: [0, -2, 0], b: [6, 4, 0] }}
                  faces={[
                    {
                      pts: planeAt(0, 6, -2, 4),
                      tone: 'primary',
                      outline: true,
                    },
                  ]}
                  edges={[
                    {
                      from: [0.4, -0.2, 0],
                      to: l1,
                      tone: 'accent',
                      width: 3.5,
                      show: step >= 1,
                    },
                    {
                      from: [4.8, -1.4, 0],
                      to: l2,
                      tone: 'accent',
                      width: 3.5,
                      show: step >= 1,
                    },
                    { from: O, to: top, tone: 'good', width: 5 },
                  ]}
                  rights={[
                    { at: O, a: top, b: l1, tone: 'good', show: step >= 1 },
                    { at: O, a: top, b: l2, tone: 'good', show: step >= 1 },
                  ]}
                />
              }
            >
              <Ledger
                step={step}
                lines={[
                  {
                    step: 1,
                    node: <span>מספיק: מאונך לשני ישרים נחתכים במישור</span>,
                    tone: 'key',
                  },
                ]}
              />
            </Split>
          );
        }
        const pts: Record<string, P3> = {
          A: [0, 0, 0],
          B: [4, 0, 0],
          C: [4, 4, 0],
          D: [0, 4, 0],
          O: [2, 2, 0],
          S: [2, 2, 4],
          M: [4, 2, 0],
        };
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={pts}
                faces={[{ pts: ['A', 'B', 'C', 'D'], tone: 'primary' }]}
                edges={[
                  { from: 'A', to: 'B' },
                  { from: 'B', to: 'C' },
                  { from: 'C', to: 'D', dashed: true },
                  { from: 'D', to: 'A', dashed: true },
                  { from: 'S', to: 'A' },
                  { from: 'S', to: 'B' },
                  { from: 'S', to: 'C' },
                  { from: 'S', to: 'D', dashed: true },
                  { from: 'S', to: 'O', tone: 'good', width: 4, dashed: true },
                  { from: 'O', to: 'A', tone: 'accent', width: 3 },
                  { from: 'O', to: 'M', tone: 'accent', width: 3 },
                ]}
                rights={[
                  { at: 'O', a: 'S', b: 'A', tone: 'good' },
                  { at: 'O', a: 'S', b: 'M', tone: 'good' },
                ]}
                names={[
                  { p: 'S', place: 'n' },
                  { p: 'O', place: 'w' },
                  { p: 'A', place: 'sw' },
                  { p: 'M', place: 'e' },
                ]}
              />
            }
          >
            <div className="vz-center">
              <Ledger
                step={0}
                lines={[
                  {
                    step: 0,
                    node: <span>SO ⟂ בסיס ⇐ SO ⟂ כל ישר בבסיס דרך O</span>,
                    tone: 'key',
                  },
                ]}
              />
              <Tag show={step >= 3} tone="good">
                הנימוק לכל זווית ישרה שמסמנים
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'מה זה היטל?',
      title: 'היטל',
      steps: ['תדמיין שמש', 'ההיטל של נקודה על מישור', 'וההיטל של קטע', 'בפועל, ברוב השאלות', 'מורידים אנך מ-P'],
      render: ({ step, stepTime, reduced }) => {
        const P: P3 = [2, 1.5, 4];
        const F: P3 = [2, 1.5, 0];
        const Q: P3 = [5.5, 3, 2.6];
        const G: P3 = [5.5, 3, 0];
        const A: P3 = [7, 0, 0];
        const segment = step === 3;
        const pa = step >= 4;
        const drop = step >= 2 ? (step === 2 && !reduced ? easeOut(stepTime / 1.4) : 1) : 0;
        const rays: SpaceEdge[] = [1, 3, 5].map((x) => ({
          from: [x, 4, 6.2] as P3,
          to: [x, 4, 4.8] as P3,
          tone: 'accent' as const,
          width: 2,
          arrow: true,
          show: step >= 1 && step < 4,
        }));
        return (
          <Split
            ratio="visual"
            visual={
              <Space
                h="l"
                pts={{ P, F, Q, G, A, a: [-0.5, -1, 0], b: [8, 4, 6.2] }}
                faces={[
                  {
                    pts: planeAt(-0.5, 8, -1, 4),
                    tone: 'primary',
                    outline: true,
                  },
                ]}
                edges={[
                  ...rays,
                  {
                    from: P,
                    to: F,
                    tone: pa ? 'text' : 'accent',
                    width: 2.5,
                    dashed: true,
                    progress: drop,
                    show: step >= 2 && !segment,
                  },
                  {
                    from: Q,
                    to: G,
                    tone: 'muted',
                    width: 2,
                    dashed: true,
                    show: segment,
                  },
                  { from: P, to: Q, tone: 'accent', width: 4, show: segment },
                  { from: F, to: G, tone: 'good', width: 4.5, show: segment },
                  { from: P, to: A, tone: 'accent', width: 4, show: pa },
                  { from: F, to: A, tone: 'good', width: 4.5, show: step >= 5 },
                ]}
                rights={[
                  {
                    at: F,
                    a: P,
                    b: pa ? A : [4, 1.5, 0],
                    show: step >= 2 && drop > 0.9 && !segment,
                  },
                ]}
                names={[
                  { p: P, text: 'P', place: 'n' },
                  {
                    p: F,
                    text: 'F',
                    place: 's',
                    tone: 'good',
                    show: step >= 2 && drop > 0.9,
                  },
                  { p: Q, text: 'Q', place: 'n', show: segment },
                  { p: A, text: 'A', place: 'se', show: pa },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 1, node: <span>שמש בדיוק מעל המישור</span> },
                {
                  step: 2,
                  node: <span>היטל של נקודה = עקב האנך (הצל)</span>,
                  tone: 'key',
                },
                { step: 3, node: <span>היטל של קטע = הקטע בין ההיטלים</span> },
                { step: 4, node: <span>לרוב קצה אחד כבר על המישור</span> },
                {
                  step: 5,
                  node: <span>ההיטל של PA הוא FA</span>,
                  tone: 'good',
                },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה זו זווית בין ישר למישור?',
      title: 'זווית בין ישר למישור',
      // "היא תמיד בין 0 ל-90" is a short sentence just before the next scene: it appears by time.
      steps: ['ההגדרה היא: הזווית בין הישר', 'זו הזווית הקטנה ביותר'],
      render: ({ step, stepTime, time, reduced }) => {
        const F: P3 = [1, 2, 0];
        const P: P3 = [1, 2, 6];
        const A: P3 = [9, 2, 0];
        const phi = reduced || step < 2 ? 180 : 180 + 75 * Math.sin(time * 0.5);
        const u: P3 = [Math.cos(phi * RAD), Math.sin(phi * RAD), 0];
        const L = add(A, scale(u, 4));
        const live = angle3(A, P, L);
        const range = step >= 2 && (reduced || stepTime >= 3.7);
        return (
          <Split
            ratio="visual"
            visual={
              <Space
                h="l"
                pts={{ F, P, A, a: [-1, -2, 0], b: [11, 5, 0] }}
                faces={[
                  {
                    pts: planeAt(-1, 11, -2, 5),
                    tone: 'primary',
                    outline: true,
                  },
                ]}
                edges={[
                  { from: P, to: A, tone: 'accent', width: 4.5 },
                  {
                    from: P,
                    to: F,
                    tone: 'text',
                    width: 2,
                    dashed: true,
                    show: step >= 1,
                  },
                  { from: F, to: A, tone: 'good', width: 4.5, show: step >= 1 },
                  { from: A, to: L, tone: 'blue', width: 3, show: step >= 2 },
                ]}
                rights={[{ at: F, a: P, b: A, show: step >= 1 }]}
                angles={[
                  {
                    at: A,
                    a: P,
                    b: F,
                    tone: 'good',
                    label: '36.9°',
                    show: step >= 1 && step < 2,
                    radius: 40,
                  },
                  {
                    at: A,
                    a: P,
                    b: L,
                    tone: 'blue',
                    label: `${fix(live)}°`,
                    show: step >= 2,
                    radius: 40,
                  },
                ]}
                names={[
                  { p: 'P', place: 'n' },
                  { p: 'F', place: 'sw', show: step >= 1 },
                  { p: 'A', place: 'se' },
                ]}
              />
            }
          >
            <div className="vz-center">
              <Ledger
                step={step}
                lines={[
                  {
                    step: 1,
                    node: (
                      <span>
                        בין <span className="gx-t-accent">הישר</span> ל<span className="gx-t-good">היטל שלו</span>
                      </span>
                    ),
                    tone: 'key',
                  },
                  {
                    step: 2,
                    node: <span>הקטנה ביותר מבין כל הקווים במישור</span>,
                  },
                ]}
              />
              <Tag show={range}>תמיד בין 0° ל-90°</Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'והמתכון: מנקודה על הישר',
      title: 'המתכון',
      steps: ['מחברים את עקב האנך', 'קיבלת משולש ישר-זווית'],
      render: ({ step, stepTime, reduced }) => {
        const F: P3 = [1, 2, 0];
        const P: P3 = [1, 2, 5];
        const A: P3 = [8, 0, 0];
        const drop = reduced || step >= 1 ? 1 : easeOut((stepTime - 0.8) / 1.4);
        return (
          <Split
            ratio="visual"
            visual={
              <Space
                h="l"
                pts={{ F, P, A, a: [-1, -2, 0], b: [10, 5, 0] }}
                faces={[
                  {
                    pts: planeAt(-1, 10, -2, 5),
                    tone: 'primary',
                    outline: true,
                  },
                  { pts: [P, F, A], tone: 'accent', show: step >= 2 },
                ]}
                edges={[
                  { from: P, to: A, tone: 'accent', width: 4.5 },
                  {
                    from: P,
                    to: F,
                    tone: 'text',
                    width: 2.5,
                    dashed: true,
                    progress: Math.max(0, drop),
                  },
                  { from: F, to: A, tone: 'good', width: 4.5, show: step >= 1 },
                ]}
                rights={[{ at: F, a: P, b: A, show: drop > 0.9 }]}
                angles={[
                  {
                    at: A,
                    a: P,
                    b: F,
                    tone: 'good',
                    show: step >= 2,
                    radius: 40,
                  },
                ]}
                names={[
                  { p: 'P', place: 'n' },
                  { p: 'F', place: 'sw', show: drop > 0.9 },
                  { p: 'A', place: 'se' },
                ]}
              />
            }
          >
            <StepList
              step={step}
              items={[<span key="0">מנקודה על הישר — אנך למישור</span>, <span key="1">מחברים את העקב לנקודת המפגש</span>, <span key="2">משולש ישר-זווית; הזווית בנקודת המפגש</span>]}
            />
          </Split>
        );
      },
    },
    {
      at: 'נקודה P נמצאת בגובה 6',
      title: 'דוגמה: ישר ומישור',
      // "ואגב, ההיטל FA שווה 8" is a short sentence before Omer's question: it appears by time.
      steps: ['המשולש הוא P, עקב האנך', 'הזווית הישרה ב-F.', 'סינוס הזווית ב-A'],
      render: ({ step, stepTime, reduced }) => {
        const F: P3 = [1, 2, 0];
        const P: P3 = [1, 2, 6];
        const A: P3 = [1 + 8 * Math.cos(-25 * RAD), 2 + 8 * Math.sin(-25 * RAD), 0];
        const fa = step >= 3 && (reduced || stepTime >= 8.9);
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={{ F, P, A, a: [-1, -3, 0], b: [10, 4, 0] }}
                faces={[
                  {
                    pts: planeAt(-1, 10, -3, 4),
                    tone: 'primary',
                    outline: true,
                  },
                  { pts: [P, F, A], tone: 'accent', show: step >= 1 },
                ]}
                edges={[
                  {
                    from: P,
                    to: A,
                    tone: 'accent',
                    width: 4.5,
                    label: { text: '10', dx: 12, dy: -8 },
                  },
                  {
                    from: P,
                    to: F,
                    tone: 'primary',
                    width: 3,
                    dashed: true,
                    label: { text: '6', dx: -12 },
                  },
                  {
                    from: F,
                    to: A,
                    tone: 'good',
                    width: 3.5,
                    show: step >= 1,
                    label: fa ? { text: '8', dy: 22 } : undefined,
                  },
                ]}
                rights={[{ at: F, a: P, b: A, show: step >= 2, tone: 'text' }]}
                names={[
                  { p: 'P', place: 'n' },
                  { p: 'F', place: 'w' },
                  { p: 'A', place: 'se' },
                ]}
              />
            }
          >
            <div className="vz-center">
              <Reveal show={step >= 1}>
                <FlatTriangle up={6} along={8} labels={['6', fa ? '8' : '', '10']} angleLabel={step >= 3 ? '36.9°' : undefined} />
              </Reveal>
              <Ledger
                step={fa ? 4 : step}
                keep={2}
                lines={[
                  {
                    step: 3,
                    tex: '\\sin A = \\tfrac{6}{10} = 0.6 \\Rightarrow A \\approx 36.9^\\circ',
                    tone: 'good',
                  },
                  { step: 4, tex: 'FA = \\sqrt{10^2 - 6^2} = 8' },
                ]}
              />
            </div>
          </Split>
        );
      },
    },
    {
      at: 'וזווית בין שני מישורים?',
      title: 'זווית בין מישורים: דלת',
      steps: ['בוא נבנה אותו על דלת', 'כמה הדלת פתוחה?', 'בוחרים נקודה על הציר', 'הזווית בין שני הקווים'],
      render: ({ step, stepTime, time, reduced }) => {
        const open = step >= 1 ? (step === 1 && !reduced ? easeOut(stepTime / 2) : 1) : 0;
        const theta = reduced ? 50 : open * (50 + (step >= 3 ? 12 * Math.sin(time * 0.6) : 0));
        const d: P3 = [Math.cos(theta * RAD), -Math.sin(theta * RAD), 0];
        const W = 2.6;
        const door: P3[] = [[0, 0, 0], scale(d, W), add(scale(d, W), [0, 0, 3]), [0, 0, 3]];
        const H: P3 = [0, 0, 1.5];
        const onWall: P3 = [W, 0, 1.5];
        const onDoor = add(H, scale(d, W));
        const lines = step >= 3;
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={{ o: [0, 0, 0], w: [4.5, 0, 3], f: [0, -2.4, 0] }}
                faces={[
                  {
                    pts: [
                      [0, 0, 0],
                      [4.5, 0, 0],
                      [4.5, 0, 3],
                      [0, 0, 3],
                    ],
                    tone: 'primary',
                    outline: true,
                  },
                  { pts: door, tone: 'accent', outline: true },
                ]}
                edges={[
                  {
                    from: [0, 0, -0.3],
                    to: [0, 0, 3.4],
                    tone: 'good',
                    width: 4.5,
                  },
                  {
                    from: H,
                    to: onWall,
                    tone: 'primary',
                    width: 4,
                    show: lines,
                  },
                  {
                    from: H,
                    to: onDoor,
                    tone: 'accent',
                    width: 4,
                    show: lines,
                  },
                ]}
                rights={[
                  {
                    at: H,
                    a: [0, 0, 3],
                    b: onWall,
                    tone: 'primary',
                    show: lines,
                  },
                  {
                    at: H,
                    a: [0, 0, 3],
                    b: onDoor,
                    tone: 'accent',
                    show: lines,
                  },
                ]}
                angles={[
                  {
                    at: H,
                    a: onWall,
                    b: onDoor,
                    tone: 'good',
                    label: `${fix(theta, 0)}°`,
                    show: step >= 4,
                    radius: 36,
                  },
                ]}
                labels={[
                  {
                    at: [0, 0, 3.4],
                    text: 'ישר החיתוך',
                    tone: 'good',
                    dy: 0.45,
                  },
                  { at: [3.6, 0, 2.5], text: 'קיר', tone: 'primary' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                {
                  step: 1,
                  node: <span>דלת וקיר: שני מישורים, הציר — ישר החיתוך</span>,
                },
                {
                  step: 3,
                  node: <span>מנקודה על הציר: קו ⟂ לציר בכל מישור</span>,
                  tone: 'key',
                },
                {
                  step: 4,
                  node: <span>הזווית ביניהם = הזווית בין המישורים</span>,
                  tone: 'good',
                },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'והמילה החשובה היא',
      title: 'רק קווים מאונכים לציר',
      steps: ['בדיוק. זו הטעות הכי נפוצה', 'שני הקווים חייבים לצאת'],
      render: ({ step }) => {
        const theta = 50;
        const d: P3 = [Math.cos(theta * RAD), -Math.sin(theta * RAD), 0];
        const W = 2.6;
        const door: P3[] = [[0, 0, 0], scale(d, W), add(scale(d, W), [0, 0, 3]), [0, 0, 3]];
        const H: P3 = [0, 0, 1.5];
        const onWall: P3 = [W, 0, 1.5];
        const onDoor = add(H, scale(d, W));
        const slant = add([0, 0, 0.4], scale(d, W));
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={{ o: [0, 0, 0], w: [4.5, 0, 3], f: [0, -2.4, 0] }}
                faces={[
                  {
                    pts: [
                      [0, 0, 0],
                      [4.5, 0, 0],
                      [4.5, 0, 3],
                      [0, 0, 3],
                    ],
                    tone: 'primary',
                    outline: true,
                  },
                  { pts: door, tone: 'accent', outline: true },
                ]}
                edges={[
                  {
                    from: [0, 0, -0.3],
                    to: [0, 0, 3.4],
                    tone: 'good',
                    width: 4.5,
                  },
                  {
                    from: H,
                    to: slant,
                    tone: 'bad',
                    width: 4,
                    show: step >= 1,
                    label: { text: '✗', dx: 10, dy: 10 },
                  },
                  {
                    from: H,
                    to: onWall,
                    tone: 'good',
                    width: 4,
                    show: step >= 2,
                  },
                  {
                    from: H,
                    to: onDoor,
                    tone: 'good',
                    width: 4,
                    show: step >= 2,
                  },
                ]}
                rights={[
                  {
                    at: H,
                    a: [0, 0, 3],
                    b: onWall,
                    tone: 'good',
                    show: step >= 2,
                  },
                  {
                    at: H,
                    a: [0, 0, 3],
                    b: onDoor,
                    tone: 'good',
                    show: step >= 2,
                  },
                ]}
              />
            }
          >
            <div className="vz-center">
              <Tag show={step >= 1} tone="bad">
                קו אלכסוני על הדלת — לא מאונך לציר
              </Tag>
              <Tag show={step >= 2} tone="good">
                שני הקווים: מאותה נקודה, שניהם ⟂ לציר
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'ואיך מוצאים את הנקודה הנכונה',
      title: 'משפט שלושת האנכים',
      steps: ['נניח שיש נקודה P', 'במישור יש ישר מסוים', 'מ-F מורידים אנך לישר', 'המשפט אומר שאז גם PM', 'שלושה אנכים: PF למישור'],
      render: ({ step }) => {
        const F: P3 = [2, 4, 0];
        const P: P3 = [2, 4, 3];
        const M: P3 = [2, 0, 0];
        return (
          <Split
            ratio="visual"
            visual={
              <Space
                h="l"
                pts={{ F, P, M, a: [-2, -1, 0], b: [7, 6, 0] }}
                faces={[{ pts: planeAt(-2, 7, -1, 6), tone: 'muted', outline: true }]}
                edges={[
                  {
                    from: [-2, 0, 0],
                    to: [7, 0, 0],
                    tone: 'primary',
                    width: 4,
                    show: step >= 2,
                  },
                  {
                    from: P,
                    to: F,
                    tone: 'text',
                    width: 3,
                    dashed: true,
                    show: step >= 1,
                  },
                  { from: F, to: M, tone: 'accent', width: 4, show: step >= 3 },
                  { from: P, to: M, tone: 'good', width: 4, show: step >= 4 },
                ]}
                rights={[
                  {
                    at: F,
                    a: P,
                    b: [4, 4, 0],
                    show: step >= 1 && step < 3,
                    tone: 'text',
                  },
                  { at: F, a: P, b: M, show: step >= 3, tone: 'text' },
                  {
                    at: M,
                    a: F,
                    b: [4, 0, 0],
                    show: step >= 3,
                    tone: 'accent',
                  },
                  { at: M, a: P, b: [0, 0, 0], show: step >= 4, tone: 'good' },
                ]}
                names={[
                  { p: 'P', place: 'n', show: step >= 1 },
                  { p: 'F', place: 'ne', show: step >= 1 },
                  { p: 'M', place: 's', show: step >= 3 },
                ]}
                labels={[
                  {
                    at: [7, 0, 0],
                    text: 'ℓ',
                    tone: 'primary',
                    dx: 0.5,
                    show: step >= 2,
                  },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>PF ⟂ מישור</span> },
                {
                  step: 3,
                  node: (
                    <span>
                      <span className="gx-t-accent">FM</span> ⟂ ℓ
                    </span>
                  ),
                },
                {
                  step: 4,
                  node: (
                    <span>
                      ⇐ <span className="gx-t-good">PM</span> ⟂ ℓ
                    </span>
                  ),
                  tone: 'good',
                },
                {
                  step: 5,
                  node: <span>שלושה אנכים: PF, FM, PM</span>,
                  tone: 'key',
                },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'בדיוק. וזה בדיוק מה שצריך',
      title: 'הזווית בין המישורים: PMF',
      steps: ['קיבלנו שני קווים, FM', 'הזווית PMF היא', 'והמשולש PFM'],
      render: ({ step }) => {
        const F: P3 = [2, 4, 0];
        const P: P3 = [2, 4, 3];
        const M: P3 = [2, 0, 0];
        return (
          <Split
            ratio="visual"
            visual={
              <Space
                h="l"
                pts={{ F, P, M, a: [-2, -1, 0], b: [7, 6, 0] }}
                faces={[
                  {
                    pts: planeAt(-2, 7, -1, 6),
                    tone: 'primary',
                    outline: true,
                  },
                  {
                    pts: [
                      [-2, 0, 0],
                      [7, 0, 0],
                      [7, 4, 3],
                      [-2, 4, 3],
                    ],
                    tone: 'accent',
                    outline: true,
                    show: step >= 1,
                  },
                  { pts: [P, F, M], tone: 'good', show: step >= 3 },
                ]}
                edges={[
                  { from: [-2, 0, 0], to: [7, 0, 0], tone: 'text', width: 4 },
                  { from: P, to: F, tone: 'text', width: 2.5, dashed: true },
                  { from: F, to: M, tone: 'primary', width: 4 },
                  { from: P, to: M, tone: 'accent', width: 4 },
                ]}
                rights={[
                  {
                    at: M,
                    a: F,
                    b: [4, 0, 0],
                    tone: 'primary',
                    show: step >= 1,
                  },
                  {
                    at: M,
                    a: P,
                    b: [0, 0, 0],
                    tone: 'accent',
                    show: step >= 1,
                  },
                  { at: F, a: P, b: M, tone: 'text', show: step >= 3 },
                ]}
                angles={[
                  {
                    at: M,
                    a: P,
                    b: F,
                    tone: 'good',
                    label: 'θ',
                    show: step >= 2,
                    radius: 40,
                  },
                ]}
                names={[
                  { p: 'P', place: 'n' },
                  { p: 'F', place: 'ne' },
                  { p: 'M', place: 's' },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                {
                  step: 1,
                  node: (
                    <span>
                      <span className="gx-t-primary">FM</span> במישור התחתון, <span className="gx-t-accent">PM</span> בעליון — שניהם ⟂ ℓ ב-M
                    </span>
                  ),
                },
                {
                  step: 2,
                  node: <span>∠PMF — הזווית בין המישורים</span>,
                  tone: 'key',
                },
                {
                  step: 3,
                  node: <span>משולש PFM ישר-זווית ב-F</span>,
                  tone: 'good',
                },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'דוגמה מספרית: P בגובה 6',
      title: 'דוגמה: זווית בין מישורים',
      // "ו-PM שווה 10" is a 2-second sentence before the next question: it appears by time.
      steps: ['הטנגנס של הזווית'],
      render: ({ step, stepTime, reduced }) => {
        const M: P3 = [2, 0, 0];
        const F: P3 = [2, 8, 0];
        const P: P3 = [2, 8, 6];
        const pm = step >= 1 && (reduced || stepTime >= 7.8);
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={{ F, P, M, a: [-2, -1, 0], b: [7, 9, 0] }}
                faces={[
                  {
                    pts: planeAt(-2, 7, -1, 9),
                    tone: 'primary',
                    outline: true,
                  },
                  { pts: [P, F, M], tone: 'good' },
                ]}
                edges={[
                  { from: [-2, 0, 0], to: [7, 0, 0], tone: 'text', width: 4 },
                  {
                    from: P,
                    to: F,
                    tone: 'primary',
                    width: 3,
                    dashed: true,
                    label: { text: '6', dx: 12 },
                  },
                  {
                    from: F,
                    to: M,
                    tone: 'primary',
                    width: 4,
                    label: { text: '8', dx: 12, dy: 6 },
                  },
                  {
                    from: P,
                    to: M,
                    tone: 'accent',
                    width: 4,
                    label: pm ? { text: '10', dx: -16 } : undefined,
                  },
                ]}
                rights={[
                  { at: F, a: P, b: M, tone: 'text' },
                  { at: M, a: F, b: [4, 0, 0], tone: 'muted' },
                ]}
                angles={[
                  {
                    at: M,
                    a: P,
                    b: F,
                    tone: 'good',
                    show: step >= 1,
                    radius: 36,
                  },
                ]}
                names={[
                  { p: 'P', place: 'n' },
                  { p: 'F', place: 'ne' },
                  { p: 'M', place: 's' },
                ]}
              />
            }
          >
            <div className="vz-center">
              <FlatTriangle up={6} along={8} labels={['6', '8', pm ? '10' : '']} angleLabel={step >= 1 ? '36.9°' : undefined} tones={['primary', 'primary', 'accent']} />
              <Ledger
                step={pm ? 2 : step}
                keep={2}
                lines={[
                  {
                    step: 1,
                    tex: '\\tan\\theta = \\tfrac{6}{8} \\Rightarrow \\theta \\approx 36.9^\\circ',
                    tone: 'good',
                  },
                  { step: 2, tex: 'PM = \\sqrt{6^2 + 8^2} = 10' },
                ]}
              />
            </div>
          </Split>
        );
      },
    },
    {
      at: 'אז מה המתכון הכללי',
      title: 'חמישה שלבים',
      steps: ['אחד: מזהים את הזווית', 'שתיים: מסמנים את המשולש', 'שלוש: מנמקים', 'ארבע: משרטטים אותו בנפרד', 'חמש: מוצאים את הצלעות'],
      render: ({ step }) => (
        <StepList
          step={step}
          from={1}
          items={[
            <span key="1">מזהים את הזווית לפי ההגדרה</span>,
            <span key="2">מסמנים את המשולש שמכיל אותה</span>,
            <span key="3">מנמקים למה יש בו זווית ישרה</span>,
            <span key="4">משרטטים אותו בנפרד, שטוח, עם הנתונים</span>,
            <span key="5">משלימים צלעות ממשולשים אחרים, ופותרים</span>,
          ]}
        />
      ),
    },
    {
      at: 'ולמה לשרטט בנפרד?',
      title: 'למה לשרטט בנפרד',
      steps: ['כי בשרטוט המרחבי זווית ישרה', 'שרטוט שטוח מחזיר'],
      render: ({ step }) => {
        const seen = angleAt(project(BOX.B), project(BOX.A), project(BOX['C′']));
        return (
          <Split
            visual={
              <Space
                h="l"
                pts={BOX}
                edges={boxEdges()}
                faces={[{ pts: ['A', 'B', 'C′'], tone: 'accent' }]}
                angles={[
                  {
                    at: 'B',
                    a: 'A',
                    b: 'C′',
                    tone: 'bad',
                    label: step >= 1 ? `${Math.round(seen)}°?` : undefined,
                    radius: 30,
                  },
                ]}
                names={[
                  { p: 'A', place: 'sw' },
                  { p: 'B', place: 'se' },
                  { p: 'C′', place: 'ne' },
                ]}
              />
            }
          >
            <div className="vz-center">
              <Reveal show={step >= 1}>
                <p className="vz-note">בציור: נראית קהה. במציאות: ישרה</p>
              </Reveal>
              <Reveal show={step >= 2}>
                <FlatTriangle up={Math.sqrt(18)} along={4} labels={['', '', '']} tones={['accent', 'accent', 'accent']} />
              </Reveal>
              <Tag show={step >= 2} tone="good">
                שטוח: רואים את הזווית הישרה
              </Tag>
            </div>
          </Split>
        );
      },
    },
    {
      at: 'אחת: להסיק שזווית ישרה',
      title: 'ארבע טעויות נפוצות',
      steps: ['שתיים: בזווית בין מישורים', 'שלוש: לבלבל בין', 'ארבע: להניח שעקב'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <InfoCard show current={step === 0} tone="bad" title="זווית ישרה מהשרטוט">
            <span className="vz-small">כל זווית ישרה — עם נימוק</span>
          </InfoCard>
          <InfoCard show={step >= 1} current={step === 1} tone="bad" title="קווים לא מאונכים לציר">
            <span className="vz-small">שני הקווים ⟂ לישר החיתוך, מאותה נקודה</span>
          </InfoCard>
          <InfoCard show={step >= 2} current={step === 2} tone="bad" title="ישר-מישור ≠ מישור-מישור">
            <span className="vz-small">היטל מול שני אנכים לישר החיתוך</span>
          </InfoCard>
          <InfoCard show={step >= 3} current={step === 3} tone="bad" title="עקב אנך במקום שלא נתון">
            <span className="vz-small">רק אם נתון או הוכח</span>
          </InfoCard>
        </Cards>
      ),
    },
    {
      at: 'זווית בין ישר למישור: בין הישר',
      title: 'לסיכום',
      steps: ['זווית בין מישורים: בין שני', 'משפט שלושת האנכים', 'ותמיד: למצוא משולש', 'ובתת-פרק הבא: תיבה'],
      render: ({ step }) => (
        <div className="vz-center">
          <StepList
            step={step}
            items={[
              <span key="0">ישר-מישור: בין הישר להיטל שלו</span>,
              <span key="1">מישור-מישור: שני קווים ⟂ לישר החיתוך, מאותה נקודה</span>,
              <span key="2">שלושת האנכים מוצאים את הנקודה</span>,
              <span key="3">משולש ישר-זווית, נימוק, שרטוט שטוח</span>,
            ]}
          />
          <Tag show={step >= 4}>הבא: 4ב · תיבה, קובייה ומנסרה</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
