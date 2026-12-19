import { Cards, InfoCard, Ledger, Reveal, Split, Tag, TermBars, Tex, clamp01 } from '../kit';
import type { EpisodeVisuals } from '../types';
import { Pitfall, Pitfalls, ProbTree, Venn, type TreeNode } from '../widgets/seq-prob';

/* 2א · יסודות ההסתברות ועץ הסתברות. */

/* ---------- Six dice faces ---------- */

const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

type DieState = 'plain' | 'a' | 'both' | 'dim';

function DiceRow({ shown = 6, state = () => 'plain', underline, ariaLabel }: { shown?: number; state?: (face: number) => DieState; underline?: (face: number) => boolean; ariaLabel: string }) {
  const height = underline ? 132 : 108;
  return (
    <svg className="vz-svg" viewBox={`0 0 600 ${height}`} role="img" aria-label={ariaLabel} direction="ltr">
      {[1, 2, 3, 4, 5, 6].map((face, i) => {
        const cx = 50 + i * 100;
        const cy = 52;
        const look = state(face);
        const fill = look === 'a' ? 'var(--primary-soft)' : look === 'both' ? 'var(--green-soft)' : 'var(--surface-2)';
        const stroke = look === 'a' ? 'var(--primary)' : look === 'both' ? 'var(--green)' : 'var(--border-strong)';
        const pip = look === 'a' ? 'var(--primary)' : look === 'both' ? 'var(--green)' : 'var(--text)';
        return (
          <g key={face} style={{ opacity: clamp01(shown - i) * (look === 'dim' ? 0.35 : 1), transition: 'opacity 300ms' }}>
            <rect x={cx - 38} y={cy - 38} width={76} height={76} rx={14} fill={fill} stroke={stroke} strokeWidth={look === 'plain' || look === 'dim' ? 2.5 : 4} />
            {PIPS[face].map(([dx, dy], k) => (
              <circle key={k} cx={cx + dx * 20} cy={cy + dy * 20} r={7} fill={pip} />
            ))}
            {underline?.(face) && <rect x={cx - 38} y={104} width={76} height={9} rx={4.5} fill="var(--orange)" />}
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- Probability always lives between 0 and 1 ---------- */

function ZeroToOne({ ends, wrong }: { ends: boolean; wrong: boolean }) {
  const X = (v: number) => 50 + v * 400;
  return (
    <svg className="vz-svg" viewBox="0 0 600 160" role="img" aria-label="ציר ההסתברות: מ-0, בלתי אפשרי, עד 1, ודאי. 1.2 מחוץ לציר" direction="ltr">
      <rect x={X(0)} y={52} width={X(1) - X(0)} height={16} rx={8} fill="var(--green-soft)" stroke="var(--green)" strokeWidth={2} />
      <line x1={X(1)} x2={X(1.32)} y1={60} y2={60} stroke="var(--border-strong)" strokeWidth={2.5} strokeDasharray="6 6" />
      {[0, 0.5, 1].map((v) => (
        <g key={v}>
          <line x1={X(v)} x2={X(v)} y1={42} y2={78} stroke="var(--text)" strokeWidth={3} />
          <text x={X(v)} y={30} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 26 }}>
            {v}
          </text>
        </g>
      ))}
      {ends && (
        <>
          <text x={X(0) - 14} y={110} textAnchor="start" className="vz-label-strong" style={{ fontSize: 24 }}>
            בלתי אפשרי
          </text>
          <text x={X(1)} y={110} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 24 }}>
            ודאי
          </text>
        </>
      )}
      {wrong && (
        <g>
          <circle cx={X(1.2)} cy={60} r={11} fill="var(--red)" />
          <text x={X(1.2)} y={30} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 26, fill: 'var(--red)' }}>
            1.2 ✗
          </text>
          <text x={X(1.2) + 30} y={146} textAnchor="end" className="vz-label-strong" style={{ fontSize: 24, fill: 'var(--red)' }}>
            עצור ובדוק
          </text>
        </g>
      )}
    </svg>
  );
}

/* ---------- The bag: 5 red, 3 blue ---------- */

function Bag({ gone = -1 }: { gone?: number }) {
  return (
    <div className="sp-balls" aria-label="5 כדורים אדומים ו-3 כחולים">
      {Array.from({ length: 8 }, (_, i) => (
        <i key={i} data-c={i < 5 ? 'r' : 'b'} data-gone={i === gone ? 'true' : undefined} />
      ))}
    </div>
  );
}

function ballsTree(replace: boolean): TreeNode[] {
  const second = (first: 'R' | 'B'): TreeNode[] => {
    const reds = replace ? 5 : first === 'R' ? 4 : 5;
    const blues = replace ? 3 : first === 'B' ? 2 : 3;
    const total = replace ? 8 : 7;
    const den = replace ? 64 : 56;
    const firstCount = first === 'R' ? 5 : 3;
    return [
      { id: `${first}R`, label: 'אדום', p: `${reds}/${total}`, tone: 'bad', result: `${firstCount * reds}/${den}` },
      { id: `${first}B`, label: 'כחול', p: `${blues}/${total}`, tone: 'primary', result: `${firstCount * blues}/${den}` },
    ];
  };
  return [
    { id: 'R', label: 'אדום', p: '5/8', tone: 'bad', children: second('R') },
    { id: 'B', label: 'כחול', p: '3/8', tone: 'primary', children: second('B') },
  ];
}

const GENERIC_TREE: TreeNode[] = [
  {
    id: 'A',
    label: 'A',
    p: '0.3',
    children: [
      { id: 'AB', label: 'B', p: '0.6', tone: 'good', result: '0.18' },
      { id: 'AN', label: 'לא B', p: '0.4', tone: 'muted', result: '0.12' },
    ],
  },
  {
    id: 'N',
    label: 'לא A',
    p: '0.7',
    tone: 'accent',
    children: [
      { id: 'NB', label: 'B', p: '0.2', tone: 'good', result: '0.14' },
      { id: 'NN', label: 'לא B', p: '0.8', tone: 'muted', result: '0.56' },
    ],
  },
];

function shotsTree(p: string, q: string): TreeNode[] {
  return [
    {
      id: 'H',
      label: 'קליעה',
      p,
      tone: 'good',
      children: [
        { id: 'HH', label: 'קליעה', p, tone: 'good', result: p === 'p' ? 'p²' : '0.36' },
        { id: 'HM', label: 'החטאה', p: q, tone: 'bad' },
      ],
    },
    {
      id: 'M',
      label: 'החטאה',
      p: q,
      tone: 'bad',
      children: [
        { id: 'MH', label: 'קליעה', p, tone: 'good' },
        { id: 'MM', label: 'החטאה', p: q, tone: 'bad', result: q === '1−p' ? '(1−p)²' : '0.16' },
      ],
    },
  ];
}

function Chip({ who, hit }: { who: 'ד' | 'ר'; hit: boolean }) {
  return (
    <span className="sp-chip" data-tone={hit ? 'hit' : 'miss'}>
      {who} {hit ? '✓' : '✗'}
    </span>
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'מהם המושגים הבסיסיים?',
      title: 'ניסוי, מרחב מדגם, מאורע',
      steps: ['ניסוי הוא משהו', 'מרחב המדגם הוא', 'מאורע הוא קבוצה', 'כשכל התוצאות שוות סיכוי', 'זוגי בקובייה'],
      render: ({ step, stepTime, reduced }) => {
        const shown = step >= 3 || reduced ? 6 : step === 2 ? 1 + stepTime * 2.5 : step === 1 ? 1 : 0;
        return (
          <div className="vz-center">
            <DiceRow ariaLabel="שש התוצאות של הטלת קובייה; הזוגיות מסומנות" shown={shown} state={(face) => (step >= 3 && face % 2 === 0 ? 'a' : step >= 3 ? 'dim' : 'plain')} />
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span><b>ניסוי:</b> הטלת קובייה</span> },
                { step: 2, node: <span><b>מרחב המדגם:</b> <Tex>{'\\Omega = \\{1, 2, 3, 4, 5, 6\\}'}</Tex></span> },
                { step: 3, node: <span><b>מאורע A:</b> יצא זוגי, <Tex>{'\\{2, 4, 6\\}'}</Tex></span>, tone: 'key' },
                {
                  step: 4,
                  node: (
                    <span dir="ltr" style={{ display: 'inline-flex', alignItems: 'center' }}>
                      <Tex>{'P(A) ='}</Tex>
                      <span className="sp-frac" dir="rtl">
                        <span>מספר התוצאות המתאימות</span>
                        <span>מספר כל התוצאות</span>
                      </span>
                    </span>
                  ),
                },
                { step: 5, tex: 'P(A) = \\dfrac{3}{6} = \\dfrac{1}{2}', tone: 'good' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'והסתברות תמיד בין 0 ל-1.',
      title: 'בין 0 ל-1',
      steps: ['תמיד. 0 זה בלתי אפשרי', 'אם יצא לך 1.2'],
      render: ({ step }) => (
        <div className="vz-center">
          <ZeroToOne ends={step >= 1} wrong={step >= 2} />
          <Tex>{'0 \\le P(A) \\le 1'}</Tex>
        </div>
      ),
    },
    {
      at: 'מה זה מאורע משלים?',
      title: 'המשלים',
      steps: ['ההסתברות שלו היא 1 פחות', 'וזה כלי ענק', 'למשל "לפחות פעם אחת"'],
      render: ({ step }) => (
        <Split ratio="even" visual={<Venn circles={1} shade={step >= 1 ? 'notA' : 'A'} ariaLabel="המאורע A והמשלים שלו: כל מה שמחוץ ל-A" />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>המשלים של A: <b>לא A</b></span> },
              { step: 1, tex: 'P(\\bar{A}) = 1 - P(A)', tone: 'key' },
              { step: 2, node: <span>לפעמים קל יותר לחשב את מה שלא רוצים</span> },
              { step: 3, node: <span>״לפחות פעם אחת״ = 1 פחות ״אף פעם לא״</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ואיחוד?',
      title: 'איחוד',
      steps: ['ההסתברות ל-A או B שווה', 'מחסירים את החיתוך', 'אם A ו-B זרים'],
      render: ({ step }) => (
        <Split ratio="text" visual={<Venn shade={step === 2 ? 'AB' : step >= 1 ? 'union' : 'none'} apart={step >= 3} ariaLabel="שני מאורעות A ו-B; החיתוך נספר פעמיים" />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span className="sp-line"><Tex>{'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)'}</Tex></span>, tone: 'key' },
              { step: 2, node: <span>את החיתוך ספרנו פעמיים</span> },
              { step: 3, node: <span className="sp-line">זרים: <Tex>{'P(A \\cup B) = P(A) + P(B)'}</Tex></span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'ועכשיו העץ.',
      title: 'עץ הסתברות',
      steps: ['כל שלב הוא קומה', 'שני כללים. לאורך מסלול כופלים', 'ובין מסלולים מחברים', 'ובדיקה עצמית'],
      render: ({ step, stepTime, reduced }) => {
        const grow = step >= 2 || reduced ? 2 : step === 1 ? clamp01(stepTime / 1.2) + clamp01((stepTime - 1.6) / 1.2) : 0;
        const highlight = step === 2 ? ['AB'] : step === 3 ? ['AB', 'NB'] : [];
        return (
          <Split ratio="visual" visual={<ProbTree root={GENERIC_TREE} grow={grow} highlight={highlight} results={highlight} height={260} ariaLabel="עץ בשתי קומות: A או לא A, ואז B או לא B" />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>כל שלב הוא קומה. לאורך מסלול כופלים, בין מסלולים מחברים</span> },
                { step: 2, node: <span className="sp-line"><b>כופלים</b>: <Tex>{'0.3 \\cdot 0.6 = 0.18'}</Tex></span>, tone: 'key' },
                { step: 3, node: <span className="sp-line"><b>מחברים</b>: <Tex>{'0.18 + 0.14 = 0.32'}</Tex></span>, tone: 'key' },
                { step: 4, node: <span>מכל צומת: <Tex>{'0.3 + 0.7 = 1'}</Tex></span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'בוא ניקח דוגמה.',
      title: '5 אדומים, 3 כחולים',
      steps: ['בשקית 5 כדורים', 'מוציאים שני כדורים', 'בשלב הראשון 5 מתוך 8', 'בלי החזרה נשארו 7', 'כופלים: 5 שמיניות'],
      render: ({ step, stepTime, reduced }) => {
        const grow = step >= 4 ? (reduced || step > 4 ? 2 : 1 + clamp01(stepTime / 1.2)) : step === 3 ? (reduced ? 1 : clamp01(stepTime / 1.2)) : 0;
        return (
          <Split ratio="visual" visual={<ProbTree root={ballsTree(false)} grow={grow} highlight={step >= 5 ? ['RR'] : []} results={step >= 5 ? ['RR'] : false} height={260} ariaLabel="עץ להוצאת שני כדורים בלי החזרה" />}>
            <Reveal show={step >= 1}>
              <Bag gone={step >= 4 ? 0 : -1} />
            </Reveal>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 2, node: <span>שניים, בזה אחר זה, <b>בלי החזרה</b></span> },
                { step: 3, node: <span>שלב ראשון: <Tex>{'\\tfrac{5}{8}'}</Tex></span> },
                { step: 4, node: <span>נשארו 7, מהם 4 אדומים: <Tex>{'\\tfrac{4}{7}'}</Tex></span>, tone: 'key' },
                { step: 5, tex: '\\tfrac{5}{8}\\cdot\\tfrac{4}{7} = \\tfrac{20}{56} = \\tfrac{5}{14}', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה ההסתברות לכדור אחד מכל צבע?',
      title: 'אחד מכל צבע',
      steps: ['יש שני מסלולים', 'אדום-כחול: 5 שמיניות', 'כחול-אדום: 3 שמיניות', 'מחברים: 30 חלקי 56', 'ושני כחולים', 'ובדיקה: 20 ועוד 30'],
      render: ({ step }) => {
        const highlight = step === 2 ? ['RB'] : step === 3 ? ['BR'] : step === 1 || step === 4 ? ['RB', 'BR'] : step === 5 ? ['BB'] : [];
        const results = step >= 6 ? true : ['RR', ...(step >= 2 ? ['RB'] : []), ...(step >= 3 ? ['BR'] : []), ...(step >= 5 ? ['BB'] : [])];
        return (
          <Split ratio="visual" visual={<ProbTree root={ballsTree(false)} highlight={highlight} results={results} height={260} ariaLabel="שני מסלולים לכדור אחד מכל צבע: אדום-כחול וכחול-אדום" />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 2, tex: '\\tfrac{5}{8}\\cdot\\tfrac{3}{7} = \\tfrac{15}{56}' },
                { step: 3, tex: '\\tfrac{3}{8}\\cdot\\tfrac{5}{7} = \\tfrac{15}{56}' },
                { step: 4, tex: '\\tfrac{15}{56} + \\tfrac{15}{56} = \\tfrac{30}{56} = \\tfrac{15}{28}', tone: 'good' },
                { step: 5, node: <span>שני כחולים: <Tex>{'\\tfrac{3}{8}\\cdot\\tfrac{2}{7} = \\tfrac{6}{56}'}</Tex></span> },
                { step: 6, tex: '20 + 30 + 6 = 56 \\;\\checkmark', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ועם החזרה?',
      title: 'עם החזרה',
      steps: ['אז השקית חוזרת', 'שני אדומים עם החזרה'],
      render: ({ step }) => (
        <Split ratio="visual" visual={<ProbTree root={ballsTree(true)} highlight={step >= 2 ? ['RR'] : []} results={step >= 2 ? ['RR'] : false} height={260} ariaLabel="עץ עם החזרה: השלב השני זהה לראשון" />}>
          <Bag />
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>השלב השני זהה לראשון</span>, tone: 'key' },
              { step: 2, tex: '\\left(\\tfrac{5}{8}\\right)^2 = \\tfrac{25}{64}', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'מתי מאורעות נקראים בלתי תלויים?',
      title: 'בלתי תלויים',
      steps: ['כשהתרחשות של אחד', 'ההגדרה המתמטית'],
      render: ({ step }) => (
        <div className="vz-center">
          <Reveal show={step >= 1}>
            <p className="vz-note">אחד קרה? זה לא משנה את הסיכוי של השני</p>
          </Reveal>
          <Ledger size="lg" step={step} lines={[{ step: 2, tex: 'P(A \\cap B) = P(A)\\cdot P(B)', tone: 'key' }]} />
        </div>
      ),
    },
    {
      at: 'דוגמה: מטילים קובייה.',
      title: 'אותה קובייה, בלתי תלויים',
      steps: ['A הוא "יצא זוגי"', 'ההסתברות של A היא חצי', 'החיתוך הוא 2 או 4', 'וחצי כפול שני שלישים', 'אז הם בלתי תלויים'],
      render: ({ step }) => (
        <div className="vz-center">
          <DiceRow
            ariaLabel="A: זוגי. B: 4 או פחות. החיתוך: 2 ו-4"
            state={(face) => (step >= 3 && (face === 2 || face === 4) ? 'both' : step >= 1 && face % 2 === 0 ? 'a' : 'plain')}
            underline={(face) => step >= 1 && face <= 4}
          />
          <Reveal show={step >= 1}>
            <div className="sp-legend">
              <span><i style={{ background: 'var(--primary)' }} />A: יצא זוגי</span>
              <span><i style={{ background: 'var(--orange)' }} />B: יצא 4 או פחות</span>
            </div>
          </Reveal>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 2, tex: 'P(A) = \\tfrac{1}{2},\\quad P(B) = \\tfrac{4}{6} = \\tfrac{2}{3}' },
              { step: 3, tex: 'P(A \\cap B) = \\tfrac{2}{6} = \\tfrac{1}{3}', tone: 'key' },
              { step: 4, tex: '\\tfrac{1}{2}\\cdot\\tfrac{2}{3} = \\tfrac{1}{3} \\;\\checkmark', tone: 'good' },
            ]}
          />
          <Tag show={step >= 5} tone="good">
            בלתי תלויים, למרות שזו אותה קובייה
          </Tag>
        </div>
      ),
    },
    {
      at: 'ומה ההבדל בין "זרים"',
      title: 'זרים מול בלתי תלויים',
      steps: ['אלה כמעט הפכים', 'זרים אומר שאם A קרה', 'אז שני מאורעות זרים'],
      render: ({ step }) => (
        <Split ratio="even" visual={<div className="sp-wide-only"><Venn apart shade={step >= 2 ? 'A' : 'none'} ariaLabel="שני מאורעות זרים: אין להם חיתוך" /></div>}>
          <Cards columns={1}>
            <InfoCard title="זרים" tone={step >= 2 ? 'bad' : 'plain'} current={step === 2}>
              <Tex>{'P(A \\cap B) = 0'}</Tex>
              <span className="vz-note">{step >= 2 ? 'A קרה? אז B בטוח לא' : 'לא יכולים לקרות יחד'}</span>
            </InfoCard>
            <InfoCard title="בלתי תלויים" tone="key">
              <Tex>{'P(A \\cap B) = P(A)\\cdot P(B)'}</Tex>
              <span className="vz-note">אחד לא משנה את השני</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 3} tone="warn">
            זרים, עם הסתברויות חיוביות: תמיד תלויים
          </Tag>
        </Split>
      ),
    },
    {
      at: 'קלע קולע לסל בהסתברות p',
      title: 'שתי זריקות',
      steps: ['ההסתברות שהוא יקלע בשתי', 'מה p, ומה ההסתברות', 'p בריבוע שווה 0.36', 'ולפחות פעם אחת?', 'דרך המשלים', 'אז לפחות קליעה אחת'],
      render: ({ step }) => {
        const known = step >= 3;
        const highlight = step === 1 || step === 3 ? ['HH'] : step >= 5 ? ['MM'] : [];
        return (
          <Split ratio="visual" visual={<ProbTree root={known ? shotsTree('0.6', '0.4') : shotsTree('p', '1−p')} highlight={highlight} results={highlight} height={260} ariaLabel="עץ של שתי זריקות: קליעה או החטאה בכל אחת" />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'p \\cdot p = 0.36' },
                { step: 3, tex: 'p^2 = 0.36 \\;\\Rightarrow\\; p = 0.6', tone: 'key' },
                { step: 5, node: <span>פעמיים החטאה: <Tex>{'0.4^2 = 0.16'}</Tex></span> },
                { step: 6, node: <span>לפחות קליעה אחת: <Tex>{'1 - 0.16 = 0.84'}</Tex></span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ועכשיו שאלה שמחברת לפרק על סדרות.',
      title: 'דני ורוני',
      steps: ['דני ורוני זורקים', 'דני קולע בהסתברות 0.4', 'מי שקולע ראשון מנצח', 'דני יכול לנצח בזריקה הראשונה', 'או ששניהם מחטיאים ודני', 'או ששניהם מחטיאים פעמיים', 'כל סיבוב שבו שניהם מחטיאים'],
      render: ({ step }) => {
        const lit = step >= 7;
        return (
          <div className="vz-center">
            <Reveal show={step >= 1}>
              <div className="sp-legend">
                <span>ד = דני (מתחיל){step >= 2 ? ', קולע ב-0.4' : ''}</span>
                <span>ר = רוני{step >= 2 ? ', קולע ב-0.5' : ''}</span>
              </div>
            </Reveal>
            <div className="sp-turns">
              <Reveal show={step >= 4} className="sp-turn-row" style={{ display: 'flex' }}>
                <Chip who="ד" hit />
                <span className="sp-turn-eq">
                  <Tex>{'0.4'}</Tex>
                </span>
              </Reveal>
              <Reveal show={step >= 5} className="sp-turn-row" style={{ display: 'flex' }}>
                <span className="sp-pair" data-lit={lit ? 'true' : undefined}>
                  <Chip who="ד" hit={false} />
                  <Chip who="ר" hit={false} />
                </span>
                <Chip who="ד" hit />
                <span className="sp-turn-eq">
                  <Tex>{lit ? '0.3 \\cdot 0.4' : '0.6 \\cdot 0.5 \\cdot 0.4'}</Tex>
                </span>
              </Reveal>
              <Reveal show={step >= 6} className="sp-turn-row" style={{ display: 'flex' }}>
                <span className="sp-pair" data-lit={lit ? 'true' : undefined}>
                  <Chip who="ד" hit={false} />
                  <Chip who="ר" hit={false} />
                </span>
                <span className="sp-pair" data-lit={lit ? 'true' : undefined}>
                  <Chip who="ד" hit={false} />
                  <Chip who="ר" hit={false} />
                </span>
                <Chip who="ד" hit />
                <span className="sp-turn-eq">
                  <Tex>{lit ? '0.3^2 \\cdot 0.4' : '(0.6 \\cdot 0.5)^2 \\cdot 0.4'}</Tex>
                </span>
              </Reveal>
            </div>
            {step === 3 && <p className="vz-note">מי שקולע ראשון מנצח</p>}
            <Tag show={lit} tone="key">
              כל סיבוב של שתי החטאות: כפול 0.3
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'אז זו סדרה הנדסית אינסופית!',
      title: 'סדרה הנדסית אינסופית',
      steps: ['איבר ראשון 0.4', 'בדיוק. הסכום'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          ratio="even"
          visual={<TermBars values={[0.4, 0.12, 0.036, 0.0108]} labels={['0.4', '0.12', '0.036', '0.011']} ratio="×0.3" shown={reduced || step >= 1 ? 4 : 1 + 3 * clamp01(stepTime / 2)} />}
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, tex: '0.4 + 0.4\\cdot 0.3 + 0.4\\cdot 0.3^2 + \\dots' },
              { step: 1, tex: 'a_1 = 0.4,\\quad q = 0.3', tone: 'key' },
              { step: 2, tex: 'S = \\dfrac{0.4}{1 - 0.3} = \\dfrac{0.4}{0.7} = \\dfrac{4}{7}', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'אחת: לשכוח שבלי החזרה',
      title: 'ארבע טעויות',
      steps: ['שתיים: לחשב רק מסלול', 'שלוש: להניח אי-תלות', 'ארבע: לבלבל בין זרים'],
      render: ({ step }) => (
        <Pitfalls>
          <Pitfall show current={step === 0} wrong="בלי החזרה: אותו שבר בשלב השני" right={<>מונה ומכנה משתנים: <Tex>{'\\tfrac{4}{7}'}</Tex></>} />
          <Pitfall show={step >= 1} current={step === 1} wrong="רק מסלול אחד לאותה תוצאה" right="מחברים את כל המסלולים" />
          <Pitfall show={step >= 2} current={step === 2} wrong="מניחים אי-תלות בלי שכתוב" right="כופלים ישר רק כשבלתי תלויים" />
          <Pitfall show={step >= 3} current={step === 3} wrong="זרים = בלתי תלויים" right="זרים הם תלויים" />
        </Pitfalls>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['משלים לשאלות', 'עץ לניסוי בשלבים', 'ובלתי תלויים זה', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3} stack>
            <InfoCard show={step >= 1} title="״לפחות״" current={step === 1}>
              <span className="vz-note">דרך המשלים: 1 פחות ״אף פעם לא״</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="עץ" current={step === 2}>
              <span className="vz-note">לאורך מסלול כופלים, בין מסלולים מחברים</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="בלתי תלויים" current={step === 3}>
              <span className="sp-line">
                <Tex>{'P(A \\cap B) = P(A)\\,P(B)'}</Tex>
              </span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 4} tone="key">
            הבא: 2ב · הסתברות מותנית
          </Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
