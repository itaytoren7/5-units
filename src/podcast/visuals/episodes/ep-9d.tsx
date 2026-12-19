import { Cards, InfoCard, Ledger, Reveal, Split, Tag, Tex, easeOut } from '../kit';
import { Plot } from '../plot';
import { Slip, Space, add3, along, lerp3, pyramidFaces, scale3, type SpaceFace, type SpacePoint, type SpaceRightAngle, type SpaceSegment, type V3 } from '../widgets/vectors';
import type { EpisodeVisuals } from '../types';

/* 9ד · מרחקים וזווית בין מישורים. Each scene starts on the caption sentence in `at`. */

type XY = [number, number];
const ov = (s: string) => `\\overrightarrow{${s}}`;
const deg = (d: number): XY => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)];
const times = (k: number, p: XY): XY => [k * p[0], k * p[1]];
const on = (p: V3, d: V3, t: number): V3 => add3(p, scale3(d, t));

/** A horizontal plane patch, z = h. */
const floor = (h: number, r = 2.2): V3[] => [
  [r, -r, h],
  [r, r + 0.4, h],
  [-r, r + 0.4, h],
  [-r, -r, h],
];

/* ---------- A point above a plane (schematic: the plane drawn flat, the perpendicular vertical) ---------- */

const P0: V3 = [0, 0.3, 2.4];
const F0: V3 = [0, 0.3, 0];

function PointPlane({ drop = 1, showDrop = true, label, pLabel = 'P', foot = false, normalLine = false, upper = false, planeLabels = false }: { drop?: number; showDrop?: boolean; label?: string; pLabel?: string; foot?: boolean; normalLine?: boolean; upper?: boolean; planeLabels?: boolean }) {
  const moving = lerp3(P0, F0, drop);
  return (
    <Space
      ariaLabel="נקודה מעל מישור: האנך יורד מהנקודה אל עקב האנך במישור, ואורכו הוא המרחק"
      faces={[
        { points: floor(0), tone: 'primary', opacity: 0.16, outline: true },
        { points: floor(2.4), tone: 'accent', opacity: 0.12, outline: true, show: upper },
      ]}
      segments={[
        { from: [0, 0.3, 3.3], to: [0, 0.3, -0.5], tone: 'muted', width: 1.8, dashed: true, show: normalLine },
        { from: P0, to: moving, tone: 'good', width: 3, dashed: true, show: showDrop && drop > 0, label: label ? { text: label, t: 0.5, dx: 26, dy: 0 } : undefined },
      ]}
      rightAngles={[{ at: F0, u: [0, 1, 0], v: [0, 0, 1], size: 0.4, tone: 'good', show: showDrop && drop >= 0.999 }]}
      points={[
        { at: P0, label: pLabel, place: 'e', tone: 'text' },
        { at: moving, tone: 'good', r: 6, show: showDrop && drop > 0 && drop < 0.999 },
        { at: F0, label: foot ? '(1, 0, 1)' : undefined, place: 'w', tone: 'good', r: 5.5, show: showDrop && drop >= 0.999 },
      ]}
      labels={[
        { at: [2.2, 2.6, 0.15], text: 'x+2y+z = 2', tone: 'primary', size: 18, anchor: 'end', show: planeLabels },
        { at: [2.2, 2.6, 2.55], text: 'x+2y+z = 14', tone: 'accent', size: 18, anchor: 'end', show: planeLabels && upper },
      ]}
      size={22}
    />
  );
}

/* ---------- The square pyramid: A(0,0,0) B(4,0,0) C(4,4,0) D(0,4,0) S(2,2,4) ---------- */

const PA: V3 = [0, 0, 0];
const PB: V3 = [4, 0, 0];
const PC: V3 = [4, 4, 0];
const PD: V3 = [0, 4, 0];
const PS: V3 = [2, 2, 4];
const PO: V3 = [2, 2, 0];
const PM: V3 = [4, 2, 0];
const PYRAMID = pyramidFaces([PA, PB, PC, PD], PS);
const SBC_CENTER: V3 = [10 / 3, 2, 4 / 3];
const SBC_PATCH: V3[] = [PB, PC, [1.9, 4, 4.2], [1.9, 0, 4.2]];

function Pyramid({ face = false, plane = false, segments = [], points = [], rightAngles = [], faces = [] }: { face?: boolean; plane?: boolean; segments?: SpaceSegment[]; points?: SpacePoint[]; rightAngles?: SpaceRightAngle[]; faces?: SpaceFace[] }) {
  return (
    <Space
      ariaLabel="פירמידה ישרה SABCD שבסיסה ריבוע 4 על 4, והקודקוד S(2,2,4) מעל מרכז הבסיס"
      axes={{ x: 5.4, y: 5.6, z: 5 }}
      solids={[{ faces: PYRAMID, tone: 'text' }]}
      faces={[
        { points: SBC_PATCH, tone: 'accent', opacity: 0.08, outline: true, dashed: true, show: plane },
        { points: [PS, PB, PC], tone: 'accent', opacity: 0.22, show: face },
        ...faces,
      ]}
      segments={segments}
      rightAngles={rightAngles}
      points={[
        { at: PA, label: 'A', place: 'nw', tone: 'text', r: 4.5 },
        { at: PB, label: 'B', place: 'sw', tone: 'text', r: 4.5 },
        { at: PC, label: 'C', place: 'se', tone: 'text', r: 4.5 },
        { at: PD, label: 'D', place: 'n', tone: 'text', r: 4.5 },
        { at: PS, label: 'S', place: 'n', tone: 'text', r: 4.5 },
        ...points,
      ]}
      size={22}
    />
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'תת-פרק אחרון בווקטורים',
      title: 'מרחקים וזווית בין מישורים',
      steps: ['חשוב לדעת: הנושאים האלה חזרו', 'והחדשות הטובות', 'אם שולטים בשניים האלה'],
      render: ({ step }) => {
        const small = { width: 300, height: 150, size: 20 };
        return (
          <div className="vz-center">
            <Tag show={step >= 1} tone="warn">
              חזרו לבחינת 2027 · יכולים להופיע בשאלה 2
            </Tag>
            <Cards columns={2}>
              <InfoCard show={step >= 2} title="נקודה ממישור" current={step >= 2}>
                <Space
                  ariaLabel="נקודה מעל מישור, והאנך אליו"
                  {...small}
                  faces={[{ points: floor(0, 1.8), tone: 'primary', opacity: 0.16, outline: true }]}
                  segments={[{ from: [0, 0, 1.6], to: [0, 0, 0], tone: 'good', width: 2.5, dashed: true }]}
                  rightAngles={[{ at: [0, 0, 0], u: [0, 1, 0], v: [0, 0, 1], size: 0.4, tone: 'good' }]}
                  points={[{ at: [0, 0, 1.6], tone: 'text', r: 5 }]}
                />
              </InfoCard>
              <InfoCard show={step >= 2} title="נקודה מישר" current={step >= 2}>
                <Space
                  ariaLabel="נקודה ליד ישר, והאנך אליו"
                  {...small}
                  segments={[
                    { from: [0, -2.4, 0], to: [0, 2.4, 0], tone: 'accent', width: 3 },
                    { from: [0, 0, 1.4], to: [0, 0, 0], tone: 'good', width: 2.5, dashed: true },
                  ]}
                  rightAngles={[{ at: [0, 0, 0], u: [0, 1, 0], v: [0, 0, 1], size: 0.4, tone: 'good' }]}
                  points={[{ at: [0, 0, 1.4], tone: 'text', r: 5 }]}
                  fit={[[0, 0, -0.3]]}
                />
              </InfoCard>
            </Cards>
            <Reveal show={step >= 3}>
              <p className="vz-note">כמעט כל מרחק מתגלגל לאחד משני אלה</p>
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'נתחיל מנקודה ומישור.',
      title: 'נקודה ממישור: הנוסחה',
      steps: ['יש נוסחה. למישור', 'במילים: מציבים את הנקודה'],
      render: ({ step }) => (
        <Split visual={<PointPlane label="d" />} ratio="text">
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: 'Ax + By + Cz + D = 0' },
              { step: 1, tex: 'P(x_0,\\,y_0,\\,z_0)' },
              { step: 1, tex: 'd = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}', tone: 'key' },
            ]}
          />
          <Reveal show={step >= 2}>
            <p className="vz-note">מציבים · ערך מוחלט · חלקי אורך הנורמל</p>
          </Reveal>
        </Split>
      ),
    },
    {
      at: 'דוגמה: הנקודה (3, 4, 3)',
      title: 'דוגמה בנוסחה',
      steps: ['מציבים: 3 ועוד 8', 'אורך הנורמל (1, 2, 1)', 'המרחק: 12 חלקי שורש 6'],
      render: ({ step }) => (
        <Split visual={<PointPlane pLabel="P(3, 4, 3)" label={step >= 3 ? '2√6' : 'd'} />} ratio="text">
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: 'x + 2y + z - 2 = 0' },
              { step: 1, tex: '3 + 8 + 3 - 2 = 12' },
              { step: 2, tex: '|\\vec n| = |(1,2,1)| = \\sqrt6' },
              { step: 3, tex: 'd = \\tfrac{12}{\\sqrt6} = 2\\sqrt6 \\approx 4.9', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואם לא זוכרים את הנוסחה?',
      title: 'בלי נוסחה: מורידים אנך',
      steps: ['מורידים אנך.', 'מעבירים דרך הנקודה ישר', 'מוצאים את החיתוך עם המישור', 'עקב האנך: (1, 0, 1)', 'והמרחק הוא אורך הווקטור'],
      render: ({ step, stepTime, reduced }) => {
        let drop = 0;
        if (step === 3) drop = easeOut(along(stepTime, 2.4, reduced));
        if (step >= 4) drop = 1;
        return (
          <Split visual={<PointPlane pLabel="P(3, 4, 3)" normalLine={step >= 2} drop={drop} showDrop={step >= 3} foot={step >= 4} label={step >= 5 ? '2√6' : undefined} />} ratio="text">
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, node: <span>מורידים אנך</span> },
                { step: 2, tex: '(3,4,3) + t\\,(1,2,1)' },
                { step: 3, tex: '(3+t) + 2(4+2t) + (3+t) - 2 = 0' },
                { step: 3, tex: '6t + 12 = 0 \\Rightarrow t = -2' },
                { step: 4, tex: 'F = (1,\\,0,\\,1)', tone: 'key' },
                { step: 5, tex: `${ov('PF')} = (-2,-4,-2)` },
                { step: 5, tex: 'PF = \\sqrt{24} = 2\\sqrt6', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'הדרך הארוכה טובה גם',
      title: 'מתי איזו דרך',
      steps: ['הנוסחה טובה כשרוצים רק מספר'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2} stack>
            <InfoCard title="הדרך הארוכה" current={step === 0}>
              <span>כשמבקשים את עקב האנך או את ההיטל</span>
            </InfoCard>
            <InfoCard show={step >= 1} title="הנוסחה" tone="key" current={step === 1}>
              <span>כשרוצים רק מספר</span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'ומנקודה לישר? יש נוסחה?',
      title: 'נקודה מישר: השיטה',
      steps: ['בבגרות עובדים עם שיטה', 'לוקחים נקודה כללית Q', 'הווקטור PQ מהנקודה שלנו', 'אז PQ כפול וקטור הכיוון'],
      render: ({ step, stepTime, reduced }) => {
        const p: XY = [1.6, 2.4];
        const foot: XY = [1.6, 0];
        let qx = 1.6;
        if (step === 2 && !reduced) qx = 1.6 + 2.2 * Math.sin(stepTime * 0.9);
        if (step === 3) qx = reduced ? 1.6 : 1.6 + 2.2 * (1 - easeOut(along(stepTime, 2, reduced)));
        const q: XY = [qx, 0];
        const settled = step >= 3 && Math.abs(qx - 1.6) < 0.02;
        return (
          <Split
            visual={
              <Plot
                ariaLabel="נקודה כללית Q זזה על הישר; PQ הכי קצר כשהוא ניצב לישר"
                x={[-1, 4.6]}
                y={[-0.8, 3.1]}
                equal
                axes={false}
                size={24}
                segments={[
                  { from: [-1, 0], to: [4.6, 0], tone: 'accent', width: 3, label: { text: 'l', t: 0.97, dy: -12 } },
                  { from: [-0.2, 0], to: [0.8, 0], tone: 'accent', width: 4, arrow: true, show: step >= 2, label: { text: 'd', dy: 28 } },
                  { from: p, to: q, tone: settled ? 'good' : 'primary', width: 3, show: step >= 2, label: { text: 'PQ', t: 0.5, dx: -22, dy: 0 } },
                ]}
                angles={[{ vertex: foot, from: [3, 0], to: p, right: true, tone: 'good', show: settled }]}
                points={[
                  { at: p, label: 'P', place: 'n', tone: 'text' },
                  { at: q, label: 'Q', place: 's', tone: settled ? 'good' : 'primary', show: step >= 2 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>שיטה, לא נוסחה</span> },
                { step: 2, node: <span>Q: נקודה כללית על הישר, עם t</span> },
                { step: 3, node: <span>הקצר ביותר: PQ ניצב לכיוון</span> },
                { step: 4, tex: `${ov('PQ')}\\cdot\\vec d = 0 \\;\\Rightarrow\\; t \\;\\Rightarrow\\; |PQ|`, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'דוגמה: P היא (4, 1, 4)',
      title: 'דוגמה: נקודה מישר',
      steps: ['Q היא (1 ועוד t', 'PQ שווה Q פחות P', 'מכפלה סקלרית עם (1, 2, 2)', 'זה 9t פחות 9', 'Q היא (2, 2, 4)', 'האורך: שורש של 4 ועוד 1', 'זה המרחק של P מהישר'],
      render: ({ step, stepTime, reduced }) => {
        const L0: V3 = [1, 0, 2];
        const LD: V3 = [1, 2, 2];
        const pP: V3 = [4, 1, 4];
        const t = step >= 5 || reduced ? 1 : step >= 1 ? 1 + 0.9 * Math.sin(stepTime * 0.9) : 1;
        const q = on(L0, LD, t);
        const fixed = step >= 5;
        return (
          <Split
            visual={
              <Space
                ariaLabel="הנקודה P(4,1,4) והישר (1,0,2) + t(1,2,2); עקב האנך Q(2,2,4), והמרחק שורש 5"
                segments={[
                  { from: on(L0, LD, -0.4), to: on(L0, LD, 1.9), tone: 'accent', width: 3, label: { text: 'l', t: 0.98, dx: 12, dy: 0 } },
                  { from: pP, to: q, tone: fixed ? 'good' : 'primary', width: 3, dashed: !fixed, show: step >= 2, label: fixed && step >= 6 ? { text: '√5', t: 0.5, dx: 0, dy: -12 } : undefined },
                ]}
                rightAngles={[{ at: [2, 2, 4], u: LD, v: [2, -1, 0], size: 0.35, tone: 'good', show: fixed }]}
                points={[
                  { at: pP, label: 'P', place: 'e', tone: 'text' },
                  { at: q, label: 'Q', place: 'nw', tone: fixed ? 'good' : 'primary', show: step >= 1 },
                ]}
                size={22}
              />
            }
            ratio="text"
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 0, tex: 'l:\\ (1,0,2) + t\\,(1,2,2)' },
                { step: 1, tex: 'Q = (1+t,\\ 2t,\\ 2+2t)' },
                { step: 2, tex: `${ov('PQ')} = (t-3,\\ 2t-1,\\ 2t-2)` },
                { step: 3, tex: '(t-3) + 2(2t-1) + 2(2t-2) = 0' },
                { step: 4, tex: '9t - 9 = 0 \\Rightarrow t = 1', tone: 'key' },
                { step: 5, tex: `Q = (2,2,4),\\ \\ ${ov('PQ')} = (-2,1,0)` },
                { step: 6, tex: '|PQ| = \\sqrt{4 + 1} = \\sqrt5 \\approx 2.24', tone: 'good' },
              ]}
            />
            <Tag show={step >= 7} tone="good">
              המרחק של P מהישר
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'ושני ישרים מקבילים?',
      title: 'ישרים מקבילים',
      steps: ['אותו תרגיל בדיוק', 'המרחק בין ישרים מקבילים קבוע'],
      render: ({ step, stepTime, reduced }) => {
        const xs = [0.3, 1.6, 2.9, 4.2];
        return (
          <Split
            visual={
              <Plot
                ariaLabel="שני ישרים מקבילים: המרחק ביניהם קבוע, אז מספיק לחשב מנקודה אחת"
                x={[-0.6, 5]}
                y={[-0.6, 2.6]}
                equal
                axes={false}
                size={24}
                segments={[
                  { from: [-0.6, 0], to: [5, 0], tone: 'accent', width: 3, label: { text: 'l₂', t: 0.97, dy: 26 } },
                  { from: [-0.6, 1.8], to: [5, 1.8], tone: 'primary', width: 3, label: { text: 'l₁', t: 0.97, dy: -12 } },
                  ...xs.map((x, i) => ({
                    from: [x, 1.8] as XY,
                    to: [x, 0] as XY,
                    tone: i === 1 ? ('good' as const) : ('muted' as const),
                    width: i === 1 ? 3 : 2,
                    dashed: true,
                    show: step >= 2 || (step >= 1 && i === 1),
                    progress: step >= 2 && i !== 1 ? along(stepTime, 0.7, reduced, i * 0.3) : 1,
                  })),
                ]}
                points={[{ at: [1.6, 1.8], label: 'A', place: 'n', tone: 'primary', show: step >= 1 }]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>אותו תרגיל: נקודה מישר</span> },
                { step: 2, node: <span>המרחק קבוע ← לוקחים את הנקודה הקבועה של l₁, ומרחקה מ-l₂</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה עם ישר שמקביל למישור?',
      title: 'ישר מקביל למישור',
      steps: ['שוב אותו רעיון', 'רק צריך לוודא קודם', 'ומישורים מקבילים: לוקחים נקודה'],
      render: ({ step }) => {
        const planes = step >= 3;
        return (
          <Split
            visual={
              <Space
                ariaLabel="ישר מקביל למישור, ומישורים מקבילים: המרחק קבוע, אז לוקחים נקודה אחת ומחשבים את מרחקה מהמישור"
                faces={[
                  { points: floor(0), tone: 'primary', opacity: 0.16, outline: true },
                  { points: floor(1.6), tone: 'accent', opacity: 0.14, outline: true, show: planes },
                ]}
                segments={[
                  { from: [1.2, -2, 1.6], to: [-1.2, 2.4, 1.6], tone: 'accent', width: 3.5, show: !planes },
                  { from: [0, 0.2, 1.6], to: [0, 0.2, 0], tone: 'good', width: 3, dashed: true },
                  { from: [0, 0.2, 0], to: [0, 0.2, 1.3], tone: 'blue', width: 3, arrow: true, show: step === 2, label: { text: 'n', dx: -14, dy: 0 } },
                ]}
                rightAngles={[{ at: [0, 0.2, 0], u: [0, 1, 0], v: [0, 0, 1], size: 0.4, tone: 'good' }]}
                points={[{ at: [0, 0.2, 1.6], tone: 'good', r: 6 }]}
                size={22}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>נקודה אחת מהישר ← נוסחת נקודה ממישור</span> },
                { step: 2, node: <span>קודם לוודא שמקביל: <Tex>{'\\vec d\\cdot\\vec n = 0'}</Tex></span>, tone: 'key' },
                { step: 3, node: <span>מישורים מקבילים: נקודה מהאחד, ומרחקה מהשני</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'או, כשהם כתובים עם אותו נורמל',
      title: 'מישורים מקבילים: קיצור',
      steps: ['למשל x ועוד 2y ועוד z שווה 2', '14 פחות 2 זה 12', 'זה אותו מרחק שקיבלנו קודם', 'כי (3, 4, 3) נמצאת בדיוק', 'שימו לב: אם הנורמלים פרופורציוניים'],
      render: ({ step }) => (
        <Split visual={<PointPlane upper planeLabels={step >= 1} pLabel={step >= 3 ? 'P(3, 4, 3)' : ''} label={step >= 2 ? '2√6' : undefined} showDrop={step >= 2} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>אותו נורמל: הפרש האיברים החופשיים</span> },
              { step: 0, tex: 'd = \\dfrac{|k_2 - k_1|}{|\\vec n|}', tone: 'key' },
              { step: 2, tex: 'd = \\tfrac{14 - 2}{\\sqrt6} = \\tfrac{12}{\\sqrt6} = 2\\sqrt6', tone: 'good' },
              { step: 3, node: <span>אותו מרחק כמו מקודם</span> },
              { step: 4, tex: '(3,4,3):\\ 3 + 8 + 3 = 14\\ \\checkmark' },
            ]}
          />
          <Tag show={step >= 5} tone="warn">
            נורמלים פרופורציוניים? קודם משווים
          </Tag>
        </Split>
      ),
    },
    {
      at: 'ועכשיו הקשה: שני ישרים מצטלבים.',
      title: 'ישרים מצטלבים: הטריק',
      steps: ['הטריק: מעבירים דרך הישר הראשון', 'הנורמל של המישור הזה', 'ואז המרחק בין הישרים'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Space
              ariaLabel="מעבירים דרך l1 מישור שמקביל ל-l2; המרחק בין הישרים הוא המרחק של נקודה מ-l2 אל המישור"
              faces={[{ points: floor(0), tone: 'primary', opacity: 0.16, outline: true, show: step >= 1 }]}
              segments={[
                { from: [1.6, -2, 0], to: [-1.6, 2.2, 0], tone: 'primary', width: 3.5, label: { text: 'l₁', t: 0.02, dx: -16, dy: 4 } },
                { from: [-1.6, -1.6, 1.7], to: [1.8, 2.2, 1.7], tone: 'accent', width: 3.5, label: { text: 'l₂', t: 0.98, dx: 16, dy: 0 } },
                { from: [-1.6, -1.6, 0], to: [1.8, 2.2, 0], tone: 'accent', width: 2, dashed: true, show: step >= 1 },
                { from: [0, 0.2, 0], to: [0, 0.2, 1.3], tone: 'blue', arrow: true, width: 3, show: step >= 2, label: { text: 'n', dx: -14, dy: 0 } },
                { from: [0.6, 0.27, 1.7], to: [0.6, 0.27, 0], tone: 'good', width: 3, dashed: true, show: step >= 3, progress: step >= 3 ? along(stepTime, 1.2, reduced) : 0, label: { text: 'd', dx: 14, dy: 0 } },
              ]}
              points={[{ at: [0.6, 0.27, 1.7], tone: 'good', r: 6, show: step >= 3 }]}
              size={22}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, node: <span>מישור דרך l₁ שמקביל ל-l₂</span> },
              { step: 2, tex: '\\vec n \\perp \\vec d_1,\\quad \\vec n \\perp \\vec d_2', tone: 'key' },
              { step: 3, node: <span>המרחק = מרחק נקודה מ-l₂ אל המישור</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'דוגמה: l-1 הוא (1, 2, 0)',
      title: 'דוגמה: מרחק בין מצטלבים',
      steps: ['נורמל (a, b, c): a ועוד c', 'בוחרים c שווה מינוס 1', 'הנורמל (1, 1, מינוס 1)', 'המישור דרך (1, 2, 0)', 'מציב: 1 ועוד 2 פחות 0', 'המישור x ועוד y פחות z פחות 3', 'עכשיו המרחק של (0, 0, 1)', 'בערך 2.31'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tex>{'l_1:\\ (1,2,0) + t\\,(1,0,1)\\qquad l_2:\\ (0,0,1) + s\\,(0,1,1)'}</Tex>
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, tex: 'a + c = 0,\\quad b + c = 0' },
              { step: 2, tex: 'c = -1:\\ a = 1,\\ b = 1' },
              { step: 3, tex: '\\vec n = (1,\\,1,\\,-1)', tone: 'key' },
              { step: 4, tex: 'x + y - z + D = 0' },
              { step: 5, tex: '1 + 2 - 0 + D = 0 \\Rightarrow D = -3' },
              { step: 6, tex: 'x + y - z - 3 = 0', tone: 'key' },
              { step: 7, tex: 'd = \\dfrac{|0 + 0 - 1 - 3|}{\\sqrt3} = \\dfrac{4}{\\sqrt3}' },
              { step: 8, tex: 'd \\approx 2.31', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'ונשארה הזווית בין מישורים.',
      title: 'זווית בין מישורים',
      steps: ['זאת הזווית בין הנורמלים', 'אם מסובבים את שני הנורמלים', 'קוסינוס הזווית שווה הערך המוחלט', 'הערך המוחלט נותן'],
      render: ({ step, stepTime, reduced }) => {
        const phi = 50;
        const turn = step === 2 ? 90 * easeOut(along(stepTime, 2.4, reduced, 0.5)) : step > 2 ? 90 : 0;
        const n1 = times(1.9, deg(90 - turn));
        const n2 = times(1.9, deg(90 + phi - turn));
        const plane2 = times(2.8, deg(phi));
        return (
          <Split
            visual={
              <Plot
                ariaLabel="מבט מהצד על שני מישורים: מסובבים את שני הנורמלים ב-90 מעלות ומקבלים את המישורים, ולכן הזווית ביניהם שווה"
                x={[-2.8, 3]}
                y={[-1.2, 2.6]}
                equal
                axes={false}
                size={24}
                segments={[
                  { from: [-2.8, 0], to: [2.8, 0], tone: 'primary', width: 5 },
                  { from: times(-0.5, plane2), to: plane2, tone: 'accent', width: 5 },
                  { from: [0, 0], to: n1, tone: 'primary', arrow: true, width: 3, show: step >= 1, label: { text: 'n₁', t: 0.95, dx: 16, dy: 0 } },
                  { from: [0, 0], to: n2, tone: 'accent', arrow: true, width: 3, show: step >= 1, label: { text: 'n₂', t: 0.95, dx: -16, dy: 0 } },
                ]}
                angles={[
                  { vertex: [0, 0], from: [2, 0], to: plane2, radius: 62, label: `${phi}°`, tone: 'good' },
                  { vertex: [0, 0], from: n1, to: n2, radius: 30, label: `${phi}°`, tone: 'blue', show: step >= 1 && turn < 1 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>הזווית בין המישורים = הזווית בין הנורמלים</span> },
                { step: 2, node: <span>מסובבים את שני הנורמלים ב-90° ← מקבלים את המישורים</span> },
                { step: 3, tex: '\\cos\\alpha = \\dfrac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1|\\,|\\vec n_2|}', tone: 'key' },
                { step: 4, node: <span>הערך המוחלט ← הזווית החדה</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'דוגמה: המישור x ועוד 2y ועוד z שווה 2 ומישור x y',
      title: 'דוגמה: עם מישור xy',
      steps: ['המכפלה הסקלרית: 1.', 'האורכים שורש 6 ו-1', 'קוסינוס שווה 1 חלקי שורש 6'],
      render: ({ step }) => (
        <Split
          visual={
            <Space
              ariaLabel="המישור x + 2y + z = 2 (משולש על הצירים) ומישור xy, עם הנורמלים (1,2,1) ו-(0,0,1)"
              axes={{ x: 3, y: 2.2, z: 2.8 }}
              faces={[
                { points: [[2.6, -0.4, 0], [2.6, 1.8, 0], [-0.6, 1.8, 0], [-0.6, -0.4, 0]], tone: 'accent', opacity: 0.1, outline: true },
                { points: [[2, 0, 0], [0, 1, 0], [0, 0, 2]], tone: 'primary', opacity: 0.18, outline: true },
              ]}
              segments={[
                { from: [0.67, 0.33, 0.67], to: add3([0.67, 0.33, 0.67], scale3([1, 2, 1], 0.5)), tone: 'primary', arrow: true, width: 3.5, label: { text: '(1, 2, 1)', t: 1, dx: 36, dy: -4 } },
                { from: [1.6, 1.4, 0], to: [1.6, 1.4, 1.2], tone: 'accent', arrow: true, width: 3.5, label: { text: '(0, 0, 1)', t: 0.6, dx: 44, dy: 0 } },
              ]}
              size={20}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: '\\vec n_1 = (1,2,1),\\quad \\vec n_2 = (0,0,1)' },
              { step: 1, tex: '\\vec n_1\\cdot\\vec n_2 = 1' },
              { step: 2, tex: '|\\vec n_1| = \\sqrt6,\\quad |\\vec n_2| = 1' },
              { step: 3, tex: '\\cos\\alpha = \\tfrac1{\\sqrt6} \\approx 0.408' },
              { step: 3, tex: '\\alpha \\approx 65.9^\\circ', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואם מבקשים זווית בין פאות של גוף',
      title: 'זווית קהה בין פאות?',
      steps: ['הנוסחה נותנת תמיד את הזווית החדה', 'אם הציור מראה בבירור', 'בדרך כלל בשאלות וקטורים'],
      render: ({ step }) => {
        const face2 = times(2.6, deg(120));
        return (
          <Split
            visual={
              <Plot
                ariaLabel="שתי פאות עם זווית פנימית קהה של 120 מעלות; הנוסחה נותנת 60 מעלות, והמשלימה ל-180 היא 120"
                x={[-2.8, 2.9]}
                y={[-0.5, 2.6]}
                equal
                axes={false}
                size={24}
                polygons={[{ points: [[0, 0], [2.6, 0], face2], tone: 'muted', fill: true, width: 0.1 }]}
                segments={[
                  { from: [0, 0], to: [2.6, 0], tone: 'primary', width: 5 },
                  { from: [0, 0], to: face2, tone: 'primary', width: 5 },
                  { from: [0, 0], to: [-2.6, 0], tone: 'muted', width: 2, dashed: true, show: step >= 1 },
                ]}
                angles={[
                  { vertex: [0, 0], from: [-2, 0], to: face2, radius: 52, label: '60°', tone: 'good', show: step >= 1 },
                  { vertex: [0, 0], from: [2, 0], to: face2, radius: 34, label: '120°', tone: 'bad', show: step >= 2 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              lines={[
                { step: 1, node: <span>הנוסחה: תמיד הזווית החדה</span>, tone: 'key' },
                { step: 2, node: <span>זווית פנימית קהה בציור ← אומרים ומשלימים ל-180°</span>, tone: 'bad' },
                { step: 3, node: <span>בדרך כלל מבקשים את הזווית בין המישורים, החדה</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'פירמידה ישרה SABCD שבסיסה ריבוע.',
      title: 'שאלה: פירמידה ישרה',
      steps: ['במערכת צירים: A (0, 0, 0)', 'סעיף א: מצאו את משוואת המישור SBC'],
      render: ({ step }) => (
        <Split
          visual={
            <Pyramid
              face={step >= 2}
              segments={[{ from: PS, to: PO, tone: 'muted', width: 2, dashed: true, show: step >= 1, label: { text: '4', dx: 12, dy: 0 } }]}
              points={[{ at: PO, tone: 'muted', r: 4, show: step >= 1 }]}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 1, tex: 'A(0,0,0),\\ \\ B(4,0,0)' },
              { step: 1, tex: 'C(4,4,0),\\ \\ D(0,4,0)' },
              { step: 1, tex: 'S(2,\\,2,\\,4)' },
              { step: 2, node: <span>סעיף א: משוואת המישור SBC</span>, tone: 'key' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'BC זה (0, 4, 0), BS זה',
      title: 'סעיף א: המישור SBC',
      steps: ['נורמל: עם BC: 4b שווה 0', 'עם BS: מינוס 2a ועוד 4c', 'בוחר c שווה 1', 'המשוואה: 2x ועוד z ועוד D', 'מציבים B: 8 ועוד D', 'המישור SBC: 2x ועוד z שווה 8', 'בדיקה עם S'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <Pyramid
              face
              segments={[
                { from: PB, to: PC, tone: 'primary', arrow: true, width: 3.5 },
                { from: PB, to: PS, tone: 'accent', arrow: true, width: 3.5 },
                {
                  from: SBC_CENTER,
                  to: add3(SBC_CENTER, scale3([2, 0, 1], 0.6)),
                  tone: 'good',
                  arrow: true,
                  width: 3.5,
                  show: step >= 3,
                  progress: step >= 3 ? along(stepTime + (step >= 4 ? 10 : 0), 1.2, reduced) : 0,
                  label: { text: '(2, 0, 1)', t: 1, dx: -46, dy: 4 },
                },
              ]}
              points={[{ at: PS, tone: 'good', r: 6.5, show: step >= 7 }]}
            />
          }
        >
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: `${ov('BC')} = (0,4,0),\\ \\ ${ov('BS')} = (-2,2,4)` },
              { step: 1, tex: '4b = 0 \\Rightarrow b = 0' },
              { step: 2, tex: '-2a + 4c = 0 \\Rightarrow a = 2c' },
              { step: 3, tex: 'c = 1:\\ \\vec n = (2,\\,0,\\,1)', tone: 'key' },
              { step: 4, tex: '2x + z + D = 0' },
              { step: 5, tex: 'B:\\ 8 + D = 0 \\Rightarrow D = -8' },
              { step: 6, tex: '2x + z = 8', tone: 'good' },
              { step: 7, tex: 'S:\\ 4 + 4 = 8\\ \\checkmark', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'סעיף ב: חשבו את הזווית בין הפאה SBC לבסיס',
      title: 'סעיף ב: פאה ובסיס',
      steps: ['הנורמל של הבסיס הוא (0, 0, 1)', 'המכפלה הסקלרית עם (2, 0, 1)', 'האורכים שורש 5 ו-1', 'קוסינוס שווה 1 חלקי שורש 5', 'ובדיקה בטריגונומטריה של פרק 4', 'אותה תשובה בשתי שיטות'],
      render: ({ step }) => {
        const trig = step >= 5;
        return (
          <Split
            visual={
              <Pyramid
                face
                faces={[{ points: [PA, PB, PC, PD], tone: 'primary', opacity: 0.12, show: step >= 1 }]}
                segments={[
                  { from: PS, to: PO, tone: 'muted', width: 2.5, dashed: true, show: trig, label: { text: '4', dx: -14, dy: 0 } },
                  { from: PO, to: PM, tone: 'primary', width: 3, show: trig, label: { text: '2', dy: 24 } },
                  { from: PS, to: PM, tone: 'accent', width: 3, show: trig },
                  { from: [1, 1, 0], to: [1, 1, 1.6], tone: 'primary', arrow: true, width: 3, show: step >= 1 && !trig, label: { text: '(0, 0, 1)', t: 1, dx: -34, dy: -4 } },
                ]}
                rightAngles={[{ at: PO, u: [0, 0, 1], v: [1, 0, 0], size: 0.4, tone: 'good', show: trig }]}
                points={[
                  { at: PO, label: 'O', place: 'w', tone: 'muted', r: 4, show: trig },
                  { at: PM, label: 'M', place: 'se', tone: 'accent', r: 5, show: trig },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, tex: '\\vec n_{ABCD} = (0,0,1)' },
                { step: 2, tex: '(2,0,1)\\cdot(0,0,1) = 1' },
                { step: 3, tex: '\\sqrt5,\\quad 1' },
                { step: 4, tex: '\\cos\\alpha = \\tfrac1{\\sqrt5} \\approx 0.447' },
                { step: 4, tex: '\\alpha \\approx 63.4^\\circ', tone: 'good' },
                { step: 5, tex: '\\tan\\alpha = \\tfrac{SO}{OM} = \\tfrac42 = 2' },
                { step: 5, tex: '\\alpha \\approx 63.4^\\circ\\ \\checkmark', tone: 'good' },
              ]}
            />
            <Tag show={step >= 6} tone="good">
              אותה תשובה בשתי שיטות
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'סעיף ג: חשבו את המרחק בין הישרים המצטלבים AD ו-SB',
      title: 'סעיף ג: AD ו-SB',
      steps: ['צריך מישור דרך SB', 'AD זה בכיוון (0, 1, 0)', 'אז המישור SBC עצמו מקביל', 'בדיוק, חסכנו', 'המישור SBC מכיל את SB', 'מציבים (0, 0, 0)', '8 חלקי שורש 5', 'וזה גם המרחק של הקודקוד A', 'נכון, שני דברים באותו מספר'],
      render: ({ step, stepTime, reduced }) => {
        const footSBC: V3 = [3.2, 0, 1.6];
        const drop = step === 6 ? easeOut(along(stepTime, 1.6, reduced)) : step > 6 ? 1 : 0;
        return (
          <Split
            visual={
              <Pyramid
                face={step >= 3}
                plane={step >= 5}
                segments={[
                  { from: PA, to: PD, tone: 'primary', width: 4.5 },
                  { from: PS, to: PB, tone: 'accent', width: 4.5 },
                  { from: PB, to: PC, tone: 'primary', width: 3, dashed: true, show: step >= 2 && step < 5 },
                  { from: PA, to: lerp3(PA, footSBC, drop), tone: 'good', width: 3, dashed: true, show: step >= 6 && drop > 0, label: drop >= 0.999 ? { text: '8/√5', t: 0.45, dx: 0, dy: -12 } : undefined },
                ]}
                rightAngles={[{ at: footSBC, u: [-1, 0, -2], v: [0, 1, 0], size: 0.35, tone: 'good', show: drop >= 0.999 }]}
                points={[{ at: footSBC, tone: 'good', r: 5.5, show: drop >= 0.999 }]}
              />
            }
          >
            <Ledger
              step={step}
              keep={4}
              lines={[
                { step: 1, node: <span>מישור דרך SB שמקביל ל-AD</span> },
                { step: 2, tex: `${ov('AD')} \\parallel (0,1,0),\\quad ${ov('BC')} = (0,4,0)` },
                { step: 3, node: <span>המישור SBC עצמו מקביל ל-AD!</span>, tone: 'key' },
                { step: 5, node: <span>המרחק = מרחק של A מהמישור SBC</span> },
                { step: 6, tex: 'd = \\dfrac{|0 + 0 - 8|}{\\sqrt5}' },
                { step: 7, tex: 'd = \\tfrac{8}{\\sqrt5} \\approx 3.58', tone: 'good' },
                { step: 8, node: <span>וגם: המרחק של A מהמישור של הפאה SBC</span> },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'בבגרות תכתבו גם את הנימוק',
      title: 'הנימוק בכתב',
      steps: ['(0, 1, 0) כפול (2, 0, 1) זה אפס'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="vz-note">למה המישור SBC מקביל ל-AD?</p>
          <Ledger size="lg" step={step} lines={[{ step: 1, tex: '(0,1,0)\\cdot(2,0,1) = 0', tone: 'good' }]} />
          <Reveal show={step >= 1}>
            <p className="vz-note">כיוון AD ניצב לנורמל ← AD מקביל למישור</p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'טעויות?',
      title: 'ארבע טעויות נפוצות',
      steps: ['אחת: לשכוח את הערך המוחלט', 'שתיים: במרחק נקודה מישר', 'שלוש: במישורים מקבילים', 'ארבע: לחשב זווית בין מישורים'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Slip show={step >= 1} current={step === 1} wrong={<Tex>{'d = -\\tfrac{8}{\\sqrt5}'}</Tex>} right={<Tex>{'d = \\tfrac{|-8|}{\\sqrt5}'}</Tex>} note="מרחק תמיד חיובי" />
          <Slip show={step >= 2} current={step === 2} wrong={<span>t כלשהו ← אורך PQ</span>} right={<Tex>{`${ov('PQ')}\\cdot\\vec d = 0`}</Tex>} note="בלי ניצבות זה לא המרחק" />
          <Slip show={step >= 3} current={step === 3} wrong={<Tex>{'\\tfrac{|5 - 1|}{\\sqrt3}'}</Tex>} right={<Tex>{'\\tfrac{|5 - 2|}{\\sqrt{12}}'}</Tex>} note="x+y+z=1 מול 2x+2y+2z=5: קודם מכפילים" />
          <Slip show={step >= 4} current={step === 4} wrong={<span>וקטורים שבתוך המישורים</span>} right={<span>הזווית בין הנורמלים</span>} />
        </Cards>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['נקודה ממישור: מציבים', 'נקודה מישר: נקודה כללית', 'ישרים מקבילים, ישר ומישור', 'ישרים מצטלבים: מישור דרך', 'זווית בין מישורים: קוסינוס', 'ובזה סיימנו את פרק 9'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3}>
            <InfoCard show={step >= 1} title="נקודה ממישור" current={step === 1}>
              <span>מציבים, ערך מוחלט, חלקי אורך הנורמל</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="נקודה מישר" current={step === 2}>
              <Tex>{`${ov('PQ')}\\cdot\\vec d = 0`}</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} title="מקבילים" current={step === 3}>
              <span>נקודה אחת, ומרחקה</span>
            </InfoCard>
            <InfoCard show={step >= 4} title="מצטלבים" current={step === 4}>
              <span>מישור דרך אחד, מקביל לשני</span>
            </InfoCard>
            <InfoCard show={step >= 5} title="זווית בין מישורים" current={step === 5}>
              <Tex>{'\\cos\\alpha = \\tfrac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1|\\,|\\vec n_2|}'}</Tex>
            </InfoCard>
          </Cards>
          <Tag show={step >= 6} tone="good">
            סוף פרק 9 · וקטורים
          </Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
