import { Cards, InfoCard, Ledger, Reveal, Split, Tag, Tex, clamp01, ramp } from '../kit';
import type { EpisodeVisuals } from '../types';
import { Pitfall, Pitfalls, ProbTree, Venn, type TreeNode } from '../widgets/seq-prob';

/* 2ב · הסתברות מותנית וטבלה דו-ממדית. */

/* ---------- Two-way table: boy / girl × plays / doesn't ---------- */

const ROWS = ['בן', 'בת', 'סה״כ'];
const COLS = ['משחק', 'לא משחק', 'סה״כ'];
const VALUES = [
  ['0.3', '0.3', '0.6'],
  ['0.12', '0.28', '0.4'],
  ['0.42', '0.58', '1'],
];

type Hl = 'key' | 'accent' | 'good' | undefined;

function TwoWay({
  filled = () => true,
  hl = () => undefined,
  dim = () => false,
  rowHead,
  colHead,
  text,
}: {
  filled?: (r: number, c: number) => boolean;
  hl?: (r: number, c: number) => Hl;
  dim?: (r: number, c: number) => boolean;
  rowHead?: Hl;
  colHead?: Hl;
  text?: (r: number, c: number) => string | undefined;
}) {
  return (
    <table className="sp-table" aria-label="טבלה דו-ממדית: בן או בת, משחק כדורסל או לא">
      <thead>
        <tr>
          <th />
          {COLS.map((col, c) => (
            <th key={col} data-hl={c < 2 ? colHead : undefined}>
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ROWS.map((row, r) => (
          <tr key={row}>
            <th data-hl={r < 2 ? rowHead : undefined}>{row}</th>
            {COLS.map((col, c) => {
              const custom = text?.(r, c);
              const on = filled(r, c);
              return (
                <td key={col} data-margin={r === 2 || c === 2 ? 'true' : undefined} data-hl={hl(r, c)} data-dim={dim(r, c) ? 'true' : undefined} data-empty={!on && !custom ? 'true' : undefined}>
                  {custom ? <span className="vz-small">{custom}</span> : on ? <span className="sp-cell-new">{VALUES[r][c]}</span> : '·'}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------- Trees ---------- */

const LATE_TREE: TreeNode[] = [
  {
    id: 'bus',
    label: 'אוטובוס',
    p: '0.6',
    children: [
      { id: 'busL', label: 'מאחר', p: '0.1', tone: 'bad', result: '0.06' },
      { id: 'busT', label: 'בזמן', p: '0.9', tone: 'good', result: '0.54' },
    ],
  },
  {
    id: 'walk',
    label: 'רגל',
    p: '0.4',
    tone: 'accent',
    children: [
      { id: 'walkL', label: 'מאחר', p: '0.25', tone: 'bad', result: '0.1' },
      { id: 'walkT', label: 'בזמן', p: '0.75', tone: 'good', result: '0.3' },
    ],
  },
];

const TEST_TREE: TreeNode[] = [
  {
    id: 'sick',
    label: 'חולה',
    p: '0.02',
    tone: 'bad',
    children: [
      { id: 'sickP', label: 'חיובי', p: '0.95', tone: 'bad', result: '0.019' },
      { id: 'sickN', label: 'שלילי', p: '0.05', tone: 'muted' },
    ],
  },
  {
    id: 'well',
    label: 'בריא',
    p: '0.98',
    tone: 'good',
    children: [
      { id: 'wellP', label: 'חיובי', p: '0.1', tone: 'accent', result: '0.098' },
      { id: 'wellN', label: 'שלילי', p: '0.9', tone: 'muted' },
    ],
  },
];

/* ---------- 1000 people: who tests positive ---------- */

function Crowd({ sick, healthy, ring }: { sick: number; healthy: number; ring: boolean }) {
  const rows = 25;
  const cols = 40;
  const gap = 13;
  const dots = [];
  for (let i = 0; i < rows * cols; i += 1) {
    const col = Math.floor(i / rows);
    const row = i % rows;
    const cx = 11 + col * gap;
    const cy = 11 + row * gap;
    const isSick = i < 20;
    const isFalse = i >= 20 && i < 118;
    let fill = 'var(--border)';
    let stroke = 'none';
    if (isSick && i < 19 && i < sick) fill = 'var(--red)';
    else if (isSick && i === 19 && sick >= 19) {
      fill = 'none';
      stroke = 'var(--red)';
    } else if (isFalse && i - 20 < healthy) fill = 'var(--orange)';
    dots.push(<circle key={i} cx={cx} cy={cy} r={4.6} fill={fill} stroke={stroke} strokeWidth={1.6} />);
  }
  return (
    <svg className="vz-svg" viewBox={`0 0 ${cols * gap + 9} ${rows * gap + 9}`} role="img" aria-label="1000 אנשים: 19 חולים עם תוצאה חיובית, ו-98 בריאים עם תוצאה חיובית" direction="ltr">
      {dots}
      {ring && <rect x={3} y={3} width={5 * gap + 6} height={rows * gap + 2} rx={8} fill="none" stroke="var(--text)" strokeWidth={2.5} strokeDasharray="6 5" />}
    </svg>
  );
}

function Bars({ late }: { late: boolean }) {
  const row = (name: string, bus: number, show: boolean) => (
    <Reveal show={show} className="sp-bar-row" style={{ display: 'grid' }}>
      <span className="sp-bar-name">{name}</span>
      <span className="sp-bar">
        <span style={{ flexBasis: `${bus}%`, background: 'var(--primary)' }} dir="rtl">
          אוטובוס {bus}%
        </span>
        <span style={{ flexBasis: `${100 - bus}%`, background: 'var(--orange)' }} dir="rtl">
          רגל {100 - bus}%
        </span>
      </span>
    </Reveal>
  );
  return (
    <div className="sp-bars">
      {row('כל התלמידים', 60, true)}
      {row('המאחרים', 37.5, late)}
    </div>
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'הסתברות מותנית עונה על השאלה',
      title: 'בהינתן ש-B קרה',
      steps: ['ומה הרעיון?', 'המידע על B מצמצם', 'במקום להסתכל על כל', 'לכן הנוסחה היא'],
      render: ({ step, stepTime, reduced }) => {
        const focus = step >= 3 ? 1 : step === 2 ? ramp(stepTime, 1.2, 0.2, reduced) : 0;
        return (
          <Split ratio="even" visual={<Venn shade={step >= 3 ? 'AB' : step >= 2 ? 'B' : 'none'} focusB={focus} ariaLabel="המידע על B מצמצם את העולם ל-B; שואלים איזה חלק ממנו הוא גם A" />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>בהינתן ש-B קרה, מה הסיכוי ל-A?</span> },
                { step: 0, tex: 'P(A \\mid B)', tone: 'key' },
                { step: 2, node: <span>המידע על B מצמצם את העולם</span> },
                { step: 3, node: <span>איזה חלק מ-B הוא גם A?</span> },
                { step: 4, tex: 'P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'אז מחלקים תמיד במה שידוע.',
      title: 'מה במכנה?',
      steps: ['מה שבא אחרי המילה', 'המילים שכדאי לסמן', 'למשל "מבין הבנים'],
      render: ({ step }) => (
        <div className="vz-center">
          <span className="vz-big">
            <Tex>{'P(A \\mid B) = \\dfrac{P(A \\cap B)}{\\boxed{P(B)}}'}</Tex>
          </span>
          <Reveal show={step >= 1}>
            <p className="vz-note">מה שבא אחרי ״בהינתן״ או ״ידוע ש״ הוא המכנה</p>
          </Reveal>
          <Reveal show={step >= 2}>
            <div className="sp-pills">
              <span data-pill="accent">ידוע ש…</span>
              <span data-pill="accent">מבין ה…</span>
              <span data-pill="accent">בהנחה ש…</span>
            </div>
          </Reveal>
          <Reveal show={step >= 3}>
            <p className="vz-note">
              ״<b>מבין הבנים</b>, מה הסיכוי לשחק כדורסל?״ ← כדורסל בהינתן <b>בן</b>
            </p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ואיך זה מתחבר לטבלה?',
      title: 'טבלה דו-ממדית',
      steps: ['למשל תלמידים: בן או בת', 'השורות הן תכונה אחת', 'כל תא פנימי הוא חיתוך', 'ובשוליים יש סכומים'],
      render: ({ step }) => (
        <div className="vz-center">
          <TwoWay
            filled={(r, c) => step >= 4 && r === 2 && c === 2}
            rowHead={step === 2 ? 'key' : undefined}
            colHead={step === 2 ? 'accent' : undefined}
            hl={(r, c) => (step === 3 && r === 0 && c === 0 ? 'key' : step >= 4 && (r === 2 || c === 2) ? 'accent' : undefined)}
            text={(r, c) => (step >= 3 && r === 0 && c === 0 ? 'בן וגם משחק' : undefined)}
          />
          <Reveal show={step >= 1}>
            <p className="vz-note">{step >= 4 ? 'בשוליים: סכומים. בפינה: 1' : step >= 3 ? 'כל תא פנימי: חיתוך' : step >= 2 ? 'שורות: תכונה אחת · עמודות: השנייה' : 'כל תלמיד מסווג לפי שתי תכונות'}</p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'בוא נמלא אחת.',
      title: 'ממלאים את הטבלה',
      steps: ['בבית ספר 60 אחוז', 'מבין הבנים, חצי', 'בכל בית הספר, 42', 'אז בן ומשחק זה חצי', 'נכון, כי חיתוך שווה', 'ובן שלא משחק גם 0.3', 'בת שמשחקת: 0.42 פחות', 'הבנות בסך הכול 0.4', 'ולא משחקים בסך הכול'],
      render: ({ step }) => {
        const at: Record<string, number> = { '0,2': 1, '2,0': 3, '0,0': 4, '0,1': 6, '1,0': 7, '1,2': 8, '1,1': 8, '2,1': 9, '2,2': 0 };
        const when = (r: number, c: number) => at[`${r},${c}`] ?? 99;
        return (
          <div className="vz-center">
            <TwoWay filled={(r, c) => step >= when(r, c)} hl={(r, c) => (when(r, c) === step && step > 0 ? 'key' : undefined)} />
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 2, node: <span>מבין הבנים, חצי משחקים: משחק בהינתן בן <Tex>{'= 0.5'}</Tex></span> },
                { step: 4, tex: '0.5 \\cdot 0.6 = 0.3', tone: 'key' },
                { step: 5, tex: 'P(A \\cap B) = P(B) \\cdot P(A \\mid B)' },
                { step: 7, tex: '0.42 - 0.3 = 0.12' },
                { step: 8, tex: '0.4 - 0.12 = 0.28' },
                { step: 9, tex: '0.3 + 0.28 = 0.58', tone: 'good' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'ועכשיו אפשר לשאול שאלות מותנות.',
      title: 'שורה אחת, עמודה אחת',
      steps: ['מבין הבנות, מה הסיכוי', 'מסתכלים רק על שורת הבנות', 'ועכשיו הפוך', 'מסתכלים על עמודת המשחקים'],
      render: ({ step }) => {
        const row = step >= 1 && step <= 2;
        const col = step >= 4;
        return (
          <div className="vz-center">
            <TwoWay
              dim={(r, c) => (row ? r !== 1 : col ? c !== 0 : false)}
              hl={(r, c) => (row && step === 2 ? (r === 1 && c === 0 ? 'key' : r === 1 && c === 2 ? 'accent' : undefined) : col ? (r === 0 && c === 0 ? 'key' : r === 2 && c === 0 ? 'accent' : undefined) : undefined)}
            />
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 2, node: <span>משחקת, מבין הבנות: <Tex>{'\\dfrac{0.12}{0.4} = 0.3'}</Tex></span>, tone: 'key' },
                { step: 4, node: <span>בן, מבין המשחקים: <Tex>{'\\dfrac{0.3}{0.42} = \\dfrac{5}{7} \\approx 0.714'}</Tex></span>, tone: 'key' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'אז ההבדל בין "בן בהינתן משחק"',
      title: 'במה מחלקים',
      steps: ['בדיוק. המונה אותו מונה', 'משחק בהינתן בן זה', 'בן בהינתן משחק זה 0.714'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard show={step >= 2} title="משחק בהינתן בן" tone="key" current={step === 2}>
              <span className="vz-big sp-line">
                <Tex>{'\\dfrac{0.3}{0.6} = 0.5'}</Tex>
              </span>
              <span className="vz-note">מחלקים בבנים</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="בן בהינתן משחק" tone="key" current={step === 3}>
              <span className="vz-big sp-line">
                <Tex>{'\\dfrac{0.3}{0.42} \\approx 0.714'}</Tex>
              </span>
              <span className="vz-note">מחלקים במשחקים</span>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 1}>
            <p className="vz-note">אותו מונה, 0.3. המכנה משתנה</p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ואיך בודקים אי-תלות בטבלה?',
      title: 'אי-תלות בטבלה',
      steps: ['כופלים את שני השוליים', 'בן כפול משחק', 'בתא כתוב 0.3', 'לא שווה, אז', 'דרך אחרת לראות את זה'],
      render: ({ step }) => (
        <div className="vz-center">
          <TwoWay hl={(r, c) => (step >= 1 && ((r === 0 && c === 2) || (r === 2 && c === 0)) ? 'accent' : step >= 3 && r === 0 && c === 0 ? 'key' : undefined)} />
          <Ledger
            step={step}
            keep={2}
            lines={[
              { step: 2, tex: '0.6 \\cdot 0.42 = 0.252' },
              { step: 3, node: <span>בתא: <Tex>{'0.3'}</Tex></span>, tone: 'key' },
              { step: 4, node: <span><Tex>{'0.252 \\ne 0.3'}</Tex> ← תלויים</span>, tone: 'good' },
              { step: 5, node: <span>בנים: חצי משחקים · בנות: רק 0.3</span> },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'ומה עם עץ?',
      title: 'עץ: הענפים השניים מותנים',
      steps: ['כן. בעץ הענפים של השלב השני', 'דוגמה: 60 אחוז', 'מי שמגיע באוטובוס מאחר', 'אז ה-0.1 זה'],
      render: ({ step, stepTime, reduced }) => {
        const grow = step >= 4 ? 2 : step === 3 ? 1 + ramp(stepTime, 1.2, 0, reduced) : step === 2 ? ramp(stepTime, 1.2, 0, reduced) : 0;
        return (
          <Split ratio="visual" visual={<ProbTree root={LATE_TREE} grow={grow} highlight={step >= 4 ? ['busL'] : []} height={260} ariaLabel="עץ: אוטובוס או רגל, ואז מאחר או בזמן" />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>ענפי השלב השני: הסתברויות מותנות</span>, tone: 'key' },
                { step: 2, node: <span>60% באוטובוס, 40% ברגל</span> },
                { step: 3, node: <span>מאחרים: 0.1 באוטובוס, 0.25 ברגל</span> },
                { step: 4, node: <span>0.1 = מאחר <b>בהינתן</b> אוטובוס</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'בדיוק. שאלה ראשונה',
      title: 'ההסתברות השלמה',
      steps: ['שני מסלולים: אוטובוס ומאחר', 'רגל ומאחר', 'ביחד: 0.16'],
      render: ({ step }) => {
        const highlight = step === 1 ? ['busL'] : step === 2 ? ['walkL'] : step >= 3 ? ['busL', 'walkL'] : [];
        return (
          <Split ratio="visual" visual={<ProbTree root={LATE_TREE} highlight={highlight} results={[...(step >= 1 ? ['busL'] : []), ...(step >= 2 ? ['walkL'] : [])]} height={260} ariaLabel="שני מסלולים מובילים לאיחור" />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>מה הסיכוי שתלמיד מקרי מאחר?</span> },
                { step: 1, tex: '0.6 \\cdot 0.1 = 0.06' },
                { step: 2, tex: '0.4 \\cdot 0.25 = 0.1' },
                { step: 3, node: <span><Tex>{'0.06 + 0.1 = 0.16'}</Tex> · ההסתברות השלמה</span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ועכשיו השאלה ההפוכה',
      title: 'השאלה ההפוכה',
      steps: ['מה הסיכוי שהגיע באוטובוס?', 'המכנה הוא "איחר"', 'והמונה הוא אוטובוס', 'אז 0.06 חלקי 0.16', 'מעולה. שים לב', 'המידע על האיחור'],
      render: ({ step }) => {
        if (step >= 5) {
          return (
            <div className="vz-center">
              <Bars late={step >= 5} />
              <p className="vz-note">רוב התלמידים באים באוטובוס, אבל רוב המאחרים באו ברגל</p>
              <Tag show={step >= 6} tone="key">
                המידע על האיחור שינה את התמונה
              </Tag>
            </div>
          );
        }
        const highlight = step === 2 ? ['busL', 'walkL'] : step >= 3 ? ['busL'] : [];
        return (
          <Split ratio="visual" visual={<ProbTree root={LATE_TREE} highlight={highlight} results={step >= 2 ? ['busL', 'walkL'] : false} height={260} ariaLabel="תלמיד איחר: איזה חלק מהאיחורים הגיע מהאוטובוס" />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>תלמיד איחר. הגיע באוטובוס?</span> },
                { step: 2, node: <span>המכנה: איחר, <Tex>{'0.16'}</Tex></span>, tone: 'key' },
                { step: 3, node: <span>המונה: אוטובוס וגם איחר, <Tex>{'0.06'}</Tex></span> },
                { step: 4, tex: '\\dfrac{0.06}{0.16} = \\dfrac{3}{8} = 0.375', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ועכשיו דוגמה שמפתיעה כמעט את כולם.',
      title: 'בדיקה רפואית',
      steps: ['מחלה קיימת אצל 2 אחוז', 'בדיקה מזהה נכון 95', 'אדם קיבל תוצאה חיובית', 'אינטואיטיבית הייתי אומר'],
      render: ({ step, stepTime, reduced }) => {
        const grow = step >= 3 ? 2 : step === 2 ? 1 + ramp(stepTime, 1.2, 0, reduced) : step === 1 ? ramp(stepTime, 1.2, 0, reduced) : 0;
        return (
          <Split ratio="visual" visual={<ProbTree root={TEST_TREE} grow={grow} highlight={step >= 3 ? ['sickP', 'wellP'] : []} height={260} ariaLabel="עץ: חולה או בריא, ואז תוצאה חיובית או שלילית" />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>חולים: 2% מהאוכלוסייה</span> },
                { step: 2, node: <span>חיובי: 95% מהחולים, 10% מהבריאים</span> },
                { step: 3, node: <span>יצא חיובי. מה הסיכוי שהוא חולה?</span>, tone: 'key' },
              ]}
            />
            <Tag show={step >= 4} tone="warn">
              95%? רגע…
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'כולם אומרים.',
      title: 'רק 16 אחוז',
      steps: ['בוא נחשב. חולה וחיובי', 'בריא וחיובי', 'סך הכול חיובי', 'והסיכוי להיות חולה', 'רק 16 אחוז', 'כן, כי יש הרבה יותר'],
      render: ({ step, stepTime, reduced }) => {
        const sick = step >= 2 || reduced ? 20 : step === 1 ? 20 * clamp01(stepTime / 1.2) : 0;
        const healthy = step >= 3 || reduced ? 98 : step === 2 ? 98 * clamp01(stepTime / 1.8) : 0;
        return (
          <Split ratio="visual" visual={<Crowd sick={step >= 1 ? sick : 0} healthy={step >= 2 ? healthy : 0} ring={step >= 3} />}>
            <div className="sp-legend">
              <span><i style={{ background: 'var(--red)' }} />חולה וחיובי</span>
              <span><i style={{ background: 'var(--orange)' }} />בריא וחיובי</span>
            </div>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '0.02 \\cdot 0.95 = 0.019' },
                { step: 2, tex: '0.98 \\cdot 0.1 = 0.098' },
                { step: 3, node: <span>חיובי: <Tex>{'0.117'}</Tex></span>, tone: 'key' },
                { step: 4, tex: '\\dfrac{0.019}{0.117} \\approx 0.16', tone: 'good' },
                { step: 6, node: <span>10% מ-980 בריאים = 98 אנשים</span> },
              ]}
            />
            <Tag show={step >= 5} tone="key">
              מתוך 117 חיוביים, רק 19 חולים
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'זה בדיוק ההבדל בין P של חיובי',
      title: 'שני כיוונים',
      render: ({ stepTime, reduced }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="חיובי בהינתן חולה" tone="key">
              <span className="vz-big">
                <Tex>{'0.95'}</Tex>
              </span>
              <span className="vz-note">מחלקים בחולים</span>
            </InfoCard>
            <InfoCard show={reduced || stepTime > 2.5} title="חולה בהינתן חיובי" tone="bad">
              <span className="vz-big">
                <Tex>{'0.16'}</Tex>
              </span>
              <span className="vz-note">מחלקים בכל החיוביים</span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'אחת, הגדולה מכולן',
      title: 'ארבע טעויות',
      steps: ['שתיים: לחלק ב-1', 'שלוש: בעץ, לשכוח', 'ארבע: בטבלה, לא לבדוק'],
      render: ({ step }) => (
        <Pitfalls>
          <Pitfall show current={step === 0} wrong={<Tex>{'P(A \\mid B) = P(B \\mid A)'}</Tex>} right="המכנה הוא מה שידוע" />
          <Pitfall show={step >= 1} current={step === 1} wrong="נותנים את החיתוך (מחלקים ב-1)" right="מחלקים בהסתברות של מה שידוע" />
          <Pitfall show={step >= 2} current={step === 2} wrong="בעץ: שוכחים שהענף השני מותנה" right="ענפי השלב השני כבר מותנים" />
          <Pitfall show={step >= 3} current={step === 3} wrong="טבלה שלא מסתכמת" right="כל שורה וכל עמודה מסתכמות לשוליים" />
        </Pitfalls>
      ),
    },
    {
      at: 'אז השורה התחתונה?',
      title: 'לסיכום',
      steps: ['מסמנים מה ידוע', 'בטבלה זה אומר', 'בעץ, בשאלה הפוכה', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3} stack>
            <InfoCard show={step >= 1} title="מה ידוע?" current={step === 1}>
              <span className="vz-note">מסמנים, ומחלקים בהסתברות שלו</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="טבלה" current={step === 2}>
              <span className="vz-note">מסתכלים על שורה אחת או עמודה אחת</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="עץ, שאלה הפוכה" current={step === 3}>
              <span className="vz-note">קודם ההסתברות השלמה של המכנה, ואז מחלקים</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 4} tone="key">
            הבא: 2ג · ברנולי
          </Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
