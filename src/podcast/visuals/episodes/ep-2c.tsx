import { Cards, InfoCard, Ledger, Reveal, Split, Tag, TermBars, Tex, clamp01, ramp } from '../kit';
import { Plot } from '../plot';
import type { EpisodeVisuals } from '../types';
import { Pitfall, Pitfalls, ProbTree, ShotsRow, type TreeNode } from '../widgets/seq-prob';

/* 2ג · נוסחת ברנולי. */

/* ---------- The big tree: 5 throws, 32 paths ---------- */

function BigTree({ grow }: { grow: number }) {
  const depth = 5;
  const top = 10;
  const span = 240;
  const x = (d: number) => 26 + d * 110;
  const y = (d: number, j: number) => top + ((j + 0.5) * span) / 2 ** d;
  const lines = [];
  for (let d = 1; d <= depth; d += 1) {
    const g = clamp01(grow - (d - 1));
    if (g <= 0) break;
    for (let j = 0; j < 2 ** d; j += 1) {
      const parent = Math.floor(j / 2);
      lines.push(
        <path
          key={`${d}-${j}`}
          d={`M ${x(d - 1)} ${y(d - 1, parent)} L ${x(d)} ${y(d, j)}`}
          pathLength={1}
          style={{ fill: 'none', stroke: j % 2 === 0 ? 'var(--green)' : 'var(--red)', strokeOpacity: 0.75, strokeWidth: d > 3 ? 1.6 : 2.4, strokeDasharray: `${g} 1` }}
        />,
      );
    }
  }
  const leaves = clamp01(grow - (depth - 1));
  return (
    <svg className="vz-svg" viewBox="0 0 600 260" role="img" aria-label="עץ של 5 זריקות: 32 מסלולים" direction="ltr">
      {lines}
      {leaves >= 1 &&
        Array.from({ length: 32 }, (_, j) => <circle key={j} cx={x(depth)} cy={y(depth, j)} r={3} fill={j % 2 === 0 ? 'var(--green)' : 'var(--red)'} />)}
      <circle cx={x(0)} cy={y(0, 0)} r={6} fill="var(--text)" />
    </svg>
  );
}

/* ---------- All the ways to place 3 hits among 5 throws ---------- */

const ARRANGEMENTS: number[][] = [];
for (let a = 0; a < 5; a += 1) for (let b = a + 1; b < 5; b += 1) for (let c = b + 1; c < 5; c += 1) ARRANGEMENTS.push([a, b, c]);

function Arrangements({ shown }: { shown: number }) {
  return (
    <svg className="vz-svg" viewBox="0 0 600 196" role="img" aria-label="עשרה סדרים שונים של 3 קליעות ו-2 החטאות" direction="ltr">
      {ARRANGEMENTS.map((hits, i) => {
        const col = Math.floor(i / 5);
        const row = i % 5;
        const g = clamp01(shown - i);
        return (
          <g key={i} style={{ opacity: g }} transform={`translate(${60 + col * 300}, ${22 + row * 38})`}>
            {[0, 1, 2, 3, 4].map((k) => {
              const hit = hits.includes(k);
              return <circle key={k} cx={k * 34} cy={0} r={12} style={{ fill: hit ? 'var(--green)' : 'var(--surface)', fillOpacity: hit ? 0.85 : 1, stroke: hit ? 'var(--green)' : 'var(--red)', strokeWidth: 2.5 }} />;
            })}
            <text x={5 * 34 + 14} y={8} className="vz-label" style={{ fontSize: 22 }}>
              {i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- The distribution for n = 5, p = 0.7 ---------- */

const DIST = [0.00243, 0.02835, 0.1323, 0.3087, 0.36015, 0.16807];
const DIST_LABELS = ['0.002', '0.028', '0.132', '0.309', '0.360', '0.168'];
const DIST_NAMES = ['0', '1', '2', '3', '4', '5'];

function Distribution({ tone }: { tone: (k: number) => 'primary' | 'accent' | 'muted' | 'good' | 'bad' }) {
  return (
    <div className="vz-center">
      <TermBars values={DIST} labels={DIST_LABELS} names={DIST_NAMES} tone={tone} />
      <span className="vz-small">מספר הקליעות מתוך 5</span>
    </div>
  );
}

const COINS: TreeNode[] = [
  {
    id: 'fair',
    label: 'הוגן',
    p: '½',
    children: [
      { id: 'fair3', label: '3 עץ', p: '0.5³', tone: 'good', result: '0.0625' },
      { id: 'fairX', label: 'אחרת', tone: 'muted' },
    ],
  },
  {
    id: 'fake',
    label: 'מזויף',
    p: '½',
    tone: 'accent',
    children: [
      { id: 'fake3', label: '3 עץ', p: '0.8³', tone: 'good', result: '0.256' },
      { id: 'fakeX', label: 'אחרת', tone: 'muted' },
    ],
  },
];

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'ברנולי הוא קיצור של עץ ענק.',
      title: 'קיצור של עץ ענק',
      steps: ['במקום לצייר עץ עם 32'],
      render: ({ step, stepTime, reduced }) => (
        <div className="vz-center">
          <BigTree grow={reduced || step >= 1 ? 5 : stepTime * 2.2} />
          <Tag show={step >= 1} tone="key">
            32 מסלולים ← נוסחה אחת
          </Tag>
        </div>
      ),
    },
    {
      at: 'כשיש ארבעה תנאים.',
      title: 'ארבעה תנאים',
      steps: ['אחד: חוזרים על אותו', 'שתיים: בכל ניסוי', 'שלוש: ההסתברות להצלחה', 'ארבע: הניסויים בלתי תלויים'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard show={step >= 1} title="1 · אותו ניסוי" current={step === 1}>
              <span className="vz-note">
                מספר קבוע של פעמים, <Tex>n</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 2} title="2 · שתי תוצאות" current={step === 2}>
              <span className="vz-note">הצלחה או כישלון</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="3 · אותו סיכוי" current={step === 3}>
              <span className="vz-note">
                <Tex>p</Tex> קבוע בכל ניסוי
              </span>
            </InfoCard>
            <InfoCard show={step >= 4} title="4 · בלתי תלויים" current={step === 4}>
              <span className="vz-note">ניסוי לא משפיע על הבא</span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'אז הוצאת כדורים בלי החזרה',
      title: 'ברנולי או לא?',
      steps: ['נכון! כי ההסתברות משתנה', 'עם החזרה כן.', 'הטלת מטבע, זריקות לסל'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="✗ לא ברנולי" tone="bad" current={step <= 1}>
              <span className="vz-note">הוצאת כדורים בלי החזרה</span>
              <Reveal show={step >= 1}>
                <span className="vz-small">ההסתברות משתנה משלב לשלב</span>
              </Reveal>
            </InfoCard>
            <InfoCard show={step >= 2} title="✓ ברנולי" tone="good" current={step >= 2}>
              <span className="vz-note">הוצאה עם החזרה</span>
              <Reveal show={step >= 3}>
                <span className="vz-note">מטבע, זריקות לסל, קובייה שוב ושוב</span>
              </Reveal>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'ההסתברות לבדיוק k הצלחות',
      title: 'הנוסחה',
      steps: ['ומה המשמעות של כל חלק?'],
      render: ({ step }) => (
        <div className="vz-center">
          <span className="vz-big">
            <Tex>{'P_n(k) = \\dbinom{n}{k}\\, p^k\\, (1-p)^{n-k}'}</Tex>
          </span>
          <Reveal show={step >= 1}>
            <div className="sp-ltr">
              <Cards columns={2}>
                <InfoCard title="כמה מסלולים" tone="key">
                  <Tex>{'\\dbinom{n}{k}'}</Tex>
                </InfoCard>
                <InfoCard title="הסתברות של מסלול אחד" tone="key">
                  <Tex>{'p^k\\,(1-p)^{n-k}'}</Tex>
                </InfoCard>
              </Cards>
            </div>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ניקח קלע עם הסתברות קליעה 0.7',
      title: 'בדיוק 3 מתוך 5',
      steps: ['מסלול אחד כזה הוא', 'ההסתברות שלו: 0.7 בשלישית', 'אבל הקליעות יכולות להיות', 'כמספר הדרכים לבחור', 'בדיוק, וזה 5 מעל 3'],
      render: ({ step, stepTime, reduced }) => (
        <div className="vz-center">
          {step >= 3 ? (
            <Arrangements shown={reduced || step >= 5 ? 10 : step === 4 ? 10 : 1 + stepTime * 3} />
          ) : (
            <ShotsRow ariaLabel="מסלול אחד: קליעה, קליעה, קליעה, החטאה, החטאה" shots={['hit', 'hit', 'hit', 'miss', 'miss']} shown={step >= 1 ? (reduced || step > 1 ? 5 : stepTime * 3) : 0} />
          )}
          <Ledger
            step={step}
            keep={2}
            lines={[
              { step: 0, node: <span><Tex>{'p = 0.7'}</Tex>, 5 זריקות. בדיוק 3 קליעות?</span> },
              { step: 2, node: <span>מסלול אחד: <Tex>{'0.7^3 \\cdot 0.3^2'}</Tex></span>, tone: 'key' },
              { step: 3, node: <span>אבל הקליעות יכולות להיות בכל סדר</span> },
              { step: 4, node: <span>בוחרים 3 מקומות מתוך 5</span> },
              { step: 5, tex: '\\binom{5}{3} = 10', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'אז המקדם הבינומי סופר מסלולים',
      title: 'מסלולים כפול מסלול',
      steps: ['החישוב: 10 כפול 0.343'],
      render: ({ step }) => (
        <div className="vz-center">
          <div className="sp-ltr">
            <Cards columns={2}>
              <InfoCard title="כמה מסלולים" tone="key">
                <Tex>{'\\binom{5}{3} = 10'}</Tex>
              </InfoCard>
              <InfoCard title="מסלול אחד" tone="key">
                <Tex>{'0.7^3 \\cdot 0.3^2'}</Tex>
              </InfoCard>
            </Cards>
          </div>
          <Ledger size="lg" step={step} lines={[{ step: 1, tex: '10 \\cdot 0.343 \\cdot 0.09 = 0.3087', tone: 'good' }]} />
        </div>
      ),
    },
    {
      at: 'ואיך מחשבים "n מעל k"',
      title: 'n מעל k',
      steps: ['n עצרת חלקי k עצרת', 'אבל בפועל במחשבון', 'ושתי עובדות שכדאי לזכור'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, tex: '\\binom{n}{k} = \\dfrac{n!}{k!\\,(n-k)!}', tone: 'key' },
              { step: 1, tex: '\\binom{5}{3} = \\dfrac{120}{6 \\cdot 2} = 10' },
              { step: 2, node: <span>במחשבון: הכפתור <b dir="ltr">nCr</b></span> },
              { step: 3, tex: '\\binom{n}{0} = \\binom{n}{n} = 1,\\qquad \\binom{n}{1} = n', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'ומה עם "לפחות קליעה אחת"',
      title: 'לפחות אחת',
      steps: ['דרך המשלים, תמיד.', 'אפס קליעות זה 0.3', 'אז לפחות אחת'],
      render: ({ step }) => (
        <Split ratio="even" visual={<Distribution tone={(k) => (step >= 1 ? (k === 0 ? 'bad' : 'good') : 'primary')} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: 'P(\\ge 1) = 1 - P_5(0)', tone: 'key' },
              { step: 2, tex: 'P_5(0) = 0.3^5 = 0.00243' },
              { step: 3, tex: '1 - 0.00243 = 0.99757', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'לכל היותר קליעה אחת',
      title: 'לכל היותר אחת',
      steps: ['זה אפס או אחת.', 'אחת בדיוק: 5 כפול 0.7', 'ועוד 0.00243', 'וכלל אצבע'],
      render: ({ step }) => (
        <Split ratio="even" visual={<Distribution tone={(k) => (step >= 1 ? (k <= 1 ? 'good' : 'muted') : 'primary')} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>אפס <b>או</b> אחת: מחברים</span> },
              { step: 2, tex: 'P_5(1) = 5 \\cdot 0.7 \\cdot 0.3^4 = 0.02835' },
              { step: 3, tex: '0.02835 + 0.00243 = 0.03078', tone: 'good' },
            ]}
          />
          <Tag show={step >= 4} tone="key">
            ״לפחות״: מה קצר יותר, הרצוי או המשלים?
          </Tag>
        </Split>
      ),
    },
    {
      at: 'יש שאלות של "הקליעה הראשונה',
      title: 'סדר קבוע',
      steps: ['לא, וזו מלכודת', 'כאן הסדר קבוע', '0.3 בריבוע כפול 0.7', 'בלי מקדם בינומי'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="vz-note">הקליעה הראשונה בזריקה השלישית</p>
          <div style={{ width: '100%', maxWidth: 440 }}>
            <ShotsRow ariaLabel="החטאה, החטאה, קליעה: מסלול אחד בלבד" shots={['miss', 'miss', 'hit']} />
          </div>
          <Tag show={step >= 1} tone="bad">
            לא ברנולי: הסדר קבוע, מסלול אחד
          </Tag>
          <Ledger step={step} lines={[{ step: 3, tex: '0.3^2 \\cdot 0.7 = 0.063', tone: 'good' }]} />
          <Reveal show={step >= 4}>
            <p className="vz-note">בלי מקדם בינומי</p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'והגרסה המתוחכמת',
      title: 'השלישית בחמישית',
      steps: ['הפירוש: בארבע הזריקות', 'אז ברנולי על 4 זריקות', 'יוצא בערך 0.185'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="vz-note">הקליעה השלישית היא בזריקה החמישית</p>
          <div style={{ width: '100%', maxWidth: 440 }}>
            <ShotsRow ariaLabel="ארבע זריקות עם בדיוק 2 קליעות בכל סדר, ואז קליעה" shots={['any', 'any', 'any', 'any', 'hit']} brace={step >= 1 ? { from: 0, to: 3, text: 'בדיוק 2 קליעות, בכל סדר' } : undefined} />
          </div>
          <Ledger
            step={step}
            keep={2}
            lines={[
              { step: 2, tex: '\\binom{4}{2}\\, 0.7^2\\, 0.3^2 \\cdot 0.7', tone: 'key' },
              { step: 3, tex: '= 6 \\cdot 0.49 \\cdot 0.09 \\cdot 0.7 \\approx 0.185', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'ומה קורה כשמשלבים',
      title: 'ברנולי ומותנית',
      steps: ['שאלה טיפוסית: ידוע שהקלע', 'מה הסיכוי שקלע בדיוק 3', 'המכנה הוא "לפחות 2"', 'המונה הוא', 'אז 0.3087 חלקי'],
      render: ({ step }) => (
        <Split ratio="even" visual={<Distribution tone={(k) => (step >= 4 && k === 3 ? 'primary' : step >= 3 ? (k >= 2 ? 'accent' : 'muted') : 'muted')} />}>
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, node: <span>ידוע: לפחות 2 קליעות מתוך 5</span> },
              { step: 2, node: <span>מה הסיכוי לבדיוק 3?</span> },
              { step: 3, node: <span>המכנה: <Tex>{'1 - 0.00243 - 0.02835 = 0.96922'}</Tex></span>, tone: 'key' },
              { step: 4, node: <span>המונה: בדיוק 3, <Tex>{'0.3087'}</Tex></span> },
              { step: 5, tex: '\\dfrac{0.3087}{0.96922} \\approx 0.319', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'שאלה שנייה, שלב כפול.',
      title: 'מטבע הוגן או מזויף',
      steps: ['יש שני מטבעות', 'בוחרים מטבע באקראי', 'מה הסיכוי ל-3 פעמים עץ?', 'עץ עם שני ענפים', 'בדיוק. הוגן', 'מזויף: חצי כפול 0.8', 'ביחד: 0.3185', 'ואם שואלים'],
      render: ({ step, stepTime, reduced }) => {
        const grow = step >= 5 ? 2 : step === 4 ? 2 * ramp(stepTime, 1.6, 0, reduced) : 0;
        const highlight = step === 5 ? ['fair3'] : step === 6 ? ['fake3'] : step === 7 ? ['fair3', 'fake3'] : step >= 8 ? ['fake3'] : [];
        return (
          <Split ratio="visual" visual={<ProbTree root={COINS} grow={grow} highlight={highlight} results={[...(step >= 5 ? ['fair3'] : []), ...(step >= 6 ? ['fake3'] : [])]} height={250} ariaLabel="עץ: מטבע הוגן או מזויף, ואז 3 פעמים עץ או לא" />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, node: <span>הוגן, ומזויף שמראה עץ ב-0.8</span> },
                { step: 2, node: <span>בוחרים אחד באקראי, מטילים 3 פעמים</span> },
                { step: 5, tex: '\\tfrac{1}{2} \\cdot 0.5^3 = 0.0625' },
                { step: 6, tex: '\\tfrac{1}{2} \\cdot 0.8^3 = 0.256' },
                { step: 7, tex: '0.0625 + 0.256 = 0.3185', tone: 'key' },
                { step: 8, node: <span>מזויף, בהינתן 3 עץ: <Tex>{'\\dfrac{0.256}{0.3185} \\approx 0.8'}</Tex></span>, tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ומה אם שואלים כמה ניסיונות צריך?',
      title: 'כמה ניסיונות?',
      steps: ['למשל: סיכוי להצלחה', 'כמה ניסיונות צריך כדי', 'כותבים 1 פחות 0.7', 'כלומר 0.7 בחזקת n קטן', 'פותרים עם לוגריתם', 'מקבלים n גדול מ-12.9', 'רגע, כשמחלקים בלוג', 'כן! כי לוג של מספר'],
      render: ({ step, stepTime, reduced }) => {
        const draw = step >= 3 ? 1 : step === 2 ? ramp(stepTime, 1.8, 0, reduced) : 0;
        const ns = Array.from({ length: 15 }, (_, i) => i + 1);
        return (
          <Split
            ratio="even"
            visual={
              <Plot
                ariaLabel="הסיכוי ללפחות הצלחה אחת ב-n ניסיונות מתקרב ל-1; עובר את 0.99 ב-n שווה 13"
                x={[0, 16]}
                y={[0, 1.08]}
                width={480}
                height={360}
                size={26}
                ticks={{ x: [5, 10, 13, 15], y: [0.5, 1] }}
                curves={[{ f: (v) => 1 - 0.7 ** v, domain: [0, 15.5], tone: 'primary', progress: draw, show: step >= 2 }]}
                segments={[{ from: [0, 0.99], to: [16, 0.99], tone: 'accent', dashed: true, show: step >= 2, label: { text: '0.99', t: 0.3, dy: -14 } }]}
                points={[
                  ...ns.map((n) => ({ at: [n, 1 - 0.7 ** n] as [number, number], tone: n >= 13 ? ('good' as const) : ('primary' as const), r: 4.5, show: step >= 2 && draw >= n / 15.5 })),
                  { at: [13, 1 - 0.7 ** 13] as [number, number], tone: 'good' as const, label: 'n = 13', place: 's' as const, r: 7, show: step >= 6 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'p = 0.3' },
                { step: 2, node: <span>לפחות הצלחה אחת, יותר מ-0.99</span> },
                { step: 3, tex: '1 - 0.7^n > 0.99', tone: 'key' },
                { step: 4, tex: '0.7^n < 0.01' },
                { step: 5, tex: 'n \\log 0.7 < \\log 0.01' },
                { step: 6, tex: 'n > \\dfrac{\\log 0.01}{\\log 0.7} \\approx 12.9', tone: 'key' },
                { step: 6, node: <span>אז <Tex>{'n = 13'}</Tex> ניסיונות</span>, tone: 'good' },
                { step: 8, node: <span><Tex>{'\\log 0.7 < 0'}</Tex> · שלילי</span> },
              ]}
            />
            <Tag show={step >= 7} tone="warn">
              מחלקים במספר שלילי: האי-שוויון מתהפך
            </Tag>
          </Split>
        );
      },
    },
    {
      at: 'אחת: לשכוח את המקדם הבינומי.',
      title: 'חמש טעויות',
      steps: ['שתיים: להשתמש בברנולי', 'שלוש: להשתמש בברנולי כשהסדר', 'ארבע: ב"לפחות"', 'חמש: לבלבל בין p'],
      render: ({ step }) => (
        <Pitfalls>
          <Pitfall show current={step === 0} wrong="שוכחים את המקדם הבינומי" right="כמה מסלולים × מסלול אחד" />
          <Pitfall show={step >= 1} current={step === 1} wrong="ברנולי בלי החזרה" right="רק כשהסיכוי קבוע" />
          <Pitfall show={step >= 2} current={step === 2} wrong="ברנולי כשהסדר קבוע" right="סדר קבוע: מסלול אחד" />
          <Pitfall show={step >= 3} current={step === 3} wrong="״לפחות״ מקרה אחרי מקרה" right="דרך המשלים" />
          <Pitfall show={step >= 4} current={step === 4} wrong={<>מחליפים בין <Tex>p</Tex> ל-<Tex>{'1-p'}</Tex></>} right={<><Tex>p</Tex> בחזקת מספר ההצלחות</>} />
        </Pitfalls>
      ),
    },
    {
      at: 'ברנולי: n ניסויים זהים',
      title: 'לסיכום',
      steps: ['מקדם בינומי כפול', '"לפחות" דרך המשלים', 'סדר קבוע זה מסלול', 'וכשיש "ידוע ש"', 'ובזה סיימנו הסתברות'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="vz-note">
            <Tex>n</Tex> ניסויים זהים ובלתי תלויים
          </p>
          <Reveal show={step >= 1}>
            <Tex>{'\\binom{n}{k}\\, p^k\\, (1-p)^{n-k}'}</Tex>
          </Reveal>
          <Cards columns={3} stack>
            <InfoCard show={step >= 2} title="״לפחות״" current={step === 2}>
              <span className="vz-note">דרך המשלים</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="סדר קבוע" current={step === 3}>
              <span className="vz-note">מסלול אחד, בלי מקדם</span>
            </InfoCard>
            <InfoCard show={step >= 4} title="״ידוע ש…״" current={step === 4}>
              <span className="vz-note">מותנית, מהסתברויות של ברנולי</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 5} tone="key">
            הבא: פרק 3 · גאומטריה
          </Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
