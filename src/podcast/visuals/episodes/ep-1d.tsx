import { Cards, Chain, InfoCard, Ledger, Reveal, Split, Tag, Tex, clamp01, ramp } from '../kit';
import { Plot } from '../plot';
import type { EpisodeVisuals } from '../types';
import { Pitfall, Pitfalls } from '../widgets/seq-prob';

/* 1ד · אינדוקציה מתמטית. */

/* ---------- A row of dominoes that fall one after the other ---------- */

const DOMINO_COUNT = 8;
const DOMINO_LABELS = ['1', '2', '3', '', 'k', 'k+1', '', ''];

/** `fall` is how many dominoes have gone down (fractional while falling). */
function Dominoes({ fall, base, link, names }: { fall: number; base: boolean; link: boolean; names: boolean }) {
  const x = (i: number) => 40 + i * 62;
  const w = 16;
  const h = 92;
  const ground = 150;
  return (
    <svg className="vz-svg" viewBox="0 0 600 216" role="img" aria-label="שורת אבני דומינו: הראשונה נופלת, וכל אבן מפילה את הבאה" direction="ltr">
      <line x1={14} x2={586} y1={ground} y2={ground} stroke="var(--border-strong)" strokeWidth={3} strokeLinecap="round" />
      {DOMINO_LABELS.map((_, i) => {
        const t = clamp01(fall - i);
        const angle = 74 * t * t;
        const isBase = i === 0 && base;
        const isPair = link && (i === 4 || i === 5);
        const fill = isBase ? 'var(--primary-soft)' : isPair ? 'var(--orange-soft)' : 'var(--surface-2)';
        const stroke = isBase ? 'var(--primary)' : isPair ? 'var(--orange)' : 'var(--border-strong)';
        return (
          <g key={i} transform={`rotate(${angle} ${x(i) + w} ${ground})`}>
            <rect x={x(i)} y={ground - h} width={w} height={h} rx={3} fill={fill} stroke={stroke} strokeWidth={2.5} />
            <circle cx={x(i) + w / 2} cy={ground - h * 0.72} r={2.6} fill={stroke} />
            <circle cx={x(i) + w / 2} cy={ground - h * 0.28} r={2.6} fill={stroke} />
          </g>
        );
      })}
      <text x={x(DOMINO_COUNT - 1) + 74} y={ground - 10} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 30 }}>
        …
      </text>
      {DOMINO_LABELS.map((label, i) =>
        label ? (
          <text key={i} x={x(i) + w / 2} y={ground + 32} textAnchor="middle" className="vz-label" style={{ fontSize: 23, fill: i === 0 && base ? 'var(--primary)' : i >= 4 && i <= 5 && link ? 'var(--orange)' : undefined }}>
            {label}
          </text>
        ) : null,
      )}
      <text x={x(3) + w / 2} y={ground + 32} textAnchor="middle" className="vz-label" style={{ fontSize: 23 }}>
        …
      </text>
      {link && (
        <path d={`M ${x(4) + w / 2} ${ground - h - 12} Q ${(x(4) + x(5)) / 2 + w / 2} ${ground - h - 44} ${x(5) + w / 2} ${ground - h - 12}`} fill="none" stroke="var(--orange)" strokeWidth={3} markerEnd="url(#dom-head)" />
      )}
      <defs>
        <marker id="dom-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--orange)" />
        </marker>
      </defs>
      {names && (
        <>
          <text x={x(0) + w / 2} y={ground + 62} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 24, fill: 'var(--primary)' }}>
            בסיס
          </text>
          <text x={(x(4) + x(5)) / 2 + w / 2} y={ground + 62} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 24, fill: 'var(--orange)' }}>
            צעד
          </text>
        </>
      )}
    </svg>
  );
}

/* ---------- 1 + 3 + 5 + … as L-shaped layers of a square of dots ---------- */

function OddSquare({ size, layers, tone, counts = false, boxes = [] }: { size: number; layers: number; tone: (layer: number) => string; counts?: boolean; boxes?: { size: number; label: string; color: string; show: boolean }[] }) {
  const step = 48;
  const left = counts ? 52 : 18;
  const top = 18;
  const cx = (c: number) => left + step / 2 + c * step;
  const cy = (r: number) => top + step / 2 + r * step;
  const width = left + size * step + 18;
  const height = top + size * step + 18;
  const dots = [];
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const layer = Math.max(r, c);
      const shown = clamp01(layers - layer);
      dots.push(<circle key={`${r}-${c}`} cx={cx(c)} cy={cy(r)} r={15} fill={shown > 0 ? tone(layer) : 'none'} stroke={shown > 0 ? tone(layer) : 'var(--border)'} strokeWidth={2} fillOpacity={shown} />);
    }
  }
  return (
    <svg className="vz-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="ריבוע של נקודות שבנוי משכבות בצורת L: 1, 3, 5, 7 נקודות" direction="ltr">
      {boxes.map((box, i) =>
        box.show ? (
          <rect key={`b${i}`} x={left + 3} y={top + 3} width={box.size * step - 6} height={box.size * step - 6} rx={14} fill="none" stroke={box.color} strokeWidth={3.5} strokeDasharray={i === 0 ? '9 7' : undefined} />
        ) : null,
      )}
      {dots}
      {counts &&
        Array.from({ length: size }, (_, layer) =>
          layers - layer > 0.3 ? (
            <text key={`n${layer}`} x={left - 12} y={cy(layer) + 8} textAnchor="end" className="vz-label-strong" style={{ fontSize: 24, fill: tone(layer) }}>
              {2 * layer + 1}
            </text>
          ) : null,
        )}
      {boxes.map((box, i) =>
        box.show ? (
          <text key={`t${i}`} x={left + (box.size * step) / 2} y={top + (box.size * step) / 2 + 10} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 30, fill: box.color, paintOrder: 'stroke', stroke: 'var(--surface)', strokeWidth: 8 }}>
            {box.label}
          </text>
        ) : null,
      )}
    </svg>
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'אבל תחשוב על שורה ארוכה של אבני דומינו.',
      title: 'אבני דומינו',
      steps: ['אם אני יודעת שתי עובדות', 'שכולן נופלות', 'האבן הראשונה היא הבסיס', 'במקום לבדוק אינסוף מקרים'],
      render: ({ step, stepTime, reduced }) => {
        const fall = step >= 3 || (step === 2 && reduced) ? DOMINO_COUNT : step === 2 ? stepTime * 3.2 : 0;
        return (
          <div className="vz-center">
            <Dominoes fall={fall} base={step >= 1} link={step >= 1} names={step >= 3} />
            <Reveal show={step >= 1 && step < 4}>
              <p className="vz-note">
                {step >= 3 ? 'האבן הראשונה: בסיס · כל אבן מפילה את הבאה: צעד' : step === 2 ? 'אז כולן נופלות' : 'הראשונה נופלת, וכל אבן מפילה את הבאה'}
              </p>
            </Reveal>
            <Tag show={step >= 4} tone="good">
              בודקים מקרה אחד, ומוכיחים מעבר כללי
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'כל הוכחה באינדוקציה נכתבת בשלושה שלבים',
      title: 'שלושה שלבים',
      steps: ['שלב ראשון, בסיס', 'שלב שני, הנחה', 'שלב שלישי, צעד', 'והכלל הכי חשוב'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={3} stack>
            <InfoCard show={step >= 1} title="1 · בסיס" tone="key" current={step === 1}>
              <Tex>{'n = 1'}</Tex>
              <span className="vz-note">מחשבים כל אגף בנפרד</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="2 · הנחה" tone="key" current={step === 2}>
              <Tex>{'n = k'}</Tex>
              <span className="vz-note">כותבים את הטענה עם k</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="3 · צעד" tone="key" current={step === 3}>
              <Tex>{'n = k + 1'}</Tex>
              <span className="vz-note">מוכיחים שהיא נכונה גם כאן</span>
            </InfoCard>
          </Cards>
          {step === 0 && <p className="vz-note">כותבים את שמות השלבים במפורש</p>}
          <Tag show={step >= 4} tone="key">
            בצעד חייבים להשתמש בהנחה
          </Tag>
        </div>
      ),
    },
    {
      at: 'יש טיפ של כתיבה?',
      title: 'טיפ לכתיבה',
      steps: ['כן. לפני שמתחילים את הצעד', 'ככה אתה יודע לאן', 'וכשמשתמשים בהנחה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, node: <span className="vz-label-strong">צעד: <Tex>{'n = k + 1'}</Tex></span> },
              {
                step: 1,
                tone: 'key',
                node: (
                  <span>
                    <b>צריך להוכיח:</b> מציבים <Tex>{'k + 1'}</Tex> ומפשטים את אגף ימין
                  </span>
                ),
              },
              { step: 2, tone: 'good', node: <span>זה היעד: יודעים לאן צריך להגיע</span> },
              {
                step: 3,
                node: (
                  <span>
                    <Tex>{'= \\dots'}</Tex> <span className="vz-note">(לפי הנחת האינדוקציה)</span>
                  </span>
                ),
              },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'נוכיח ש-1 ועוד 3 ועוד 5',
      title: 'סכום האי-זוגיים',
      steps: ['זה סכום כל המספרים האי-זוגיים', 'בסיס: עבור n שווה 1', 'הנחה: נניח ש-1 ועוד 3', 'צריך להוכיח: שהסכום', 'רגע, למה האיבר הבא'],
      render: ({ step, stepTime, reduced }) => {
        const layers = step >= 2 || reduced ? 4 : step === 1 ? 1 + stepTime / 0.9 : 0;
        return (
          <Split
            ratio="text"
            visual={<OddSquare size={4} layers={layers} counts tone={(layer) => (layer % 2 ? 'var(--blue-strong)' : 'var(--primary)')} boxes={[{ size: 4, label: '4²', color: 'var(--green)', show: step >= 2 }]} />}
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: '1 + 3 + 5 + \\dots + (2n - 1) = n^2', tone: 'key' },
                { step: 1, node: <span>סכום n האי-זוגיים הראשונים</span> },
                { step: 2, node: <span>בסיס: <Tex>{'1 = 1^2 \\;\\checkmark'}</Tex></span>, tone: 'good' },
                { step: 3, node: <span className="sp-line">הנחה: <Tex>{'1 + \\dots + (2k - 1) = k^2'}</Tex></span> },
                { step: 4, node: <span className="sp-line">צריך: <Tex>{'\\dots + (2k + 1) = (k + 1)^2'}</Tex></span>, tone: 'key' },
                { step: 5, tex: '2(k + 1) - 1 = 2k + 1' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'צעד: מפרידים את הסכום',
      title: 'הצעד',
      steps: ['את החלק הראשון מחליפים', 'מקבלים k בריבוע ועוד 2k'],
      render: ({ step, stepTime, reduced }) => {
        const outer = step >= 1 || reduced ? 1 : ramp(stepTime, 0.8, 0.6, reduced);
        return (
          <Split
            ratio="text"
            visual={
              <OddSquare
                size={5}
                layers={4 + outer}
                tone={(layer) => (layer === 4 ? 'var(--orange)' : 'var(--primary)')}
                boxes={[
                  { size: 4, label: 'k²', color: 'var(--primary)', show: step >= 1 },
                  { size: 5, label: '', color: 'var(--green)', show: step >= 2 },
                ]}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: step >= 1 ? '\\underbrace{1 + \\dots + (2k - 1)}_{k^2} + (2k + 1)' : '\\big[1 + \\dots + (2k - 1)\\big] + (2k + 1)' },
                { step: 1, node: <span><Tex>{'= k^2 + (2k + 1)'}</Tex> <span className="vz-note">לפי ההנחה</span></span> },
                { step: 2, tex: '= (k + 1)^2 \\;\\checkmark', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ועכשיו דוגמה עם אלגברה קצת יותר קשה',
      title: 'גורם משותף',
      steps: ['בבסיס: משמאל 2', 'ובצעד אני מקבל', 'ועכשיו לפתוח הכול?', 'לא! זה הטיפ הכי חשוב', 'בשני החלקים יש', 'מוציאים אותם, ובפנים', 'וקיבלנו k ועוד 1'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '1\\cdot 2 + 2\\cdot 3 + \\dots + n(n + 1) = \\dfrac{n(n + 1)(n + 2)}{3}', tone: 'key' },
              { step: 1, tex: 'n = 1:\\quad 2 = \\dfrac{1\\cdot 2\\cdot 3}{3} \\;\\checkmark', tone: 'good' },
              {
                step: 2,
                tex: step >= 5 ? '\\dfrac{k\\,\\boxed{(k + 1)(k + 2)}}{3} + \\boxed{(k + 1)(k + 2)}' : '\\dfrac{k(k + 1)(k + 2)}{3} + (k + 1)(k + 2)',
                tone: step >= 5 ? 'key' : 'plain',
              },
              { step: 6, tex: '= (k + 1)(k + 2)\\left(\\dfrac{k}{3} + 1\\right)' },
              { step: 7, tex: '= \\dfrac{(k + 1)(k + 2)(k + 3)}{3} \\;\\checkmark', tone: 'good' },
            ]}
          />
          {step === 3 && <Tag tone="bad">לפתוח הכול?</Tag>}
          <Tag show={step >= 4} tone="key">
            בסכומים: לא פותחים סוגריים, מוציאים גורם משותף
          </Tag>
        </div>
      ),
    },
    {
      at: 'ומה עם שאלות של',
      title: 'התחלקות',
      steps: ['דוגמה: נוכיח ש-7 בחזקת n', 'דוגמה שנייה, עם פולינום', 'אז הרעיון תמיד אותו דבר'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tag tone="warn">לא בבחינה (מיקוד 2027)</Tag>
          <Cards columns={2}>
            <InfoCard show={step >= 1} title="7ⁿ − 1 מתחלק ב-6" current={step === 1}>
              <span className="sp-line">
                <Tex>{'7^{k+1} - 1 = 7\\,(7^k - 1) + 6'}</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 2} title="n³ + 2n מתחלק ב-3" current={step === 2}>
              <span className="sp-line">
                <Tex>{'(k^3 + 2k) + 3\\,(k^2 + k + 1)'}</Tex>
              </span>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 3}>
            <p className="vz-note">מפרקים לחלק מההנחה ועוד חלק שמתחלק בבירור</p>
          </Reveal>
          <p className="vz-small">אפשר לדלג לסצנה הבאה</p>
        </div>
      ),
    },
    {
      at: 'הבטחת שנוכיח את הנוסחה',
      title: 'אינדוקציה על כלל נסיגה',
      steps: ['נוכיח ש-a-n שווה 2 בחזקת n', 'בסיס: 2 ועוד 3 זה 5', 'הנחה: a-k שווה', 'צעד: a-k-ועוד-1 שווה, לפי כלל', 'לפי ההנחה זה פעמיים', 'כלומר 2 בחזקת k ועוד 1', 'יוצא 2 בחזקת k ועוד 1, ועוד 3'],
      render: ({ step }) => (
        <div className="vz-center">
          <div className="sp-pins">
            <span className="sp-pin">
              <Tex>{'a_1 = 5,\\;\\; a_{n+1} = 2a_n - 3'}</Tex>
            </span>
            <Reveal as="span" show={step >= 1} className="sp-pin" style={{ display: 'inline-flex' }}>
              <b>נוכיח</b>
              <Tex>{'a_n = 2^n + 3'}</Tex>
            </Reveal>
            <Reveal as="span" show={step >= 3} className="sp-pin" style={{ display: 'inline-flex' }}>
              <b>הנחה</b>
              <Tex>{'a_k = 2^k + 3'}</Tex>
            </Reveal>
          </div>
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 2, node: <span>בסיס: <Tex>{'2^1 + 3 = 5 = a_1 \\;\\checkmark'}</Tex></span>, tone: 'good' },
              { step: 4, node: <span><Tex>{'a_{k+1} = 2a_k - 3'}</Tex> <span className="vz-note">לפי כלל הנסיגה</span></span> },
              { step: 5, node: <span><Tex>{'= 2\\,(2^k + 3) - 3'}</Tex> <span className="vz-note">לפי ההנחה</span></span>, tone: 'key' },
              { step: 6, tex: '= 2^{k+1} + 6 - 3' },
              { step: 7, tex: '= 2^{k+1} + 3 \\;\\checkmark', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'זה היה קצר ממה שחשבתי.',
      title: 'הגשר מ-k ל-k+1',
      steps: ['כי בסדרת נסיגה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Chain
            link="\cdot 2 - 3"
            boxes={[
              { tex: 'a_k = 2^k + 3', tone: 'key' },
              { tex: 'a_{k+1} = 2^{k+1} + 3', tone: 'good' },
            ]}
            brace={{ text: 'כלל הנסיגה הוא הגשר', show: step >= 1 }}
          />
          <Reveal show={step >= 1}>
            <p className="vz-note">מציבים בו את ההנחה, ומפשטים</p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'והוכחת אי-שוויון?',
      title: 'אי-שוויון',
      steps: ['זה פחות נפוץ', 'הרעיון דומה', 'למשל 2 בחזקת n', 'בצעד: 2 בחזקת k ועוד 1', 'ו-2k ועוד 2 גדול'],
      render: ({ step, stepTime, reduced }) => {
        const draw = step > 3 || reduced ? 1 : step === 3 ? ramp(stepTime, 1.6, 0.2, reduced) : 0;
        const ns = [1, 2, 3, 4];
        return (
          <Split
            ratio="text"
            visual={
              <Plot
                ariaLabel="2 בחזקת n מול n ועוד 1: הנקודות של 2 בחזקת n תמיד מעל או על הישר"
                x={[0, 4.6]}
                y={[0, 17]}
                width={460}
                height={380}
                size={26}
                ticks={{ x: [1, 2, 3, 4], y: [2, 4, 8, 16] }}
                curves={[
                  { f: (v) => 2 ** v, domain: [0, 4.2], tone: 'primary', progress: draw, show: step >= 3, label: { text: '2ⁿ', at: 3.75, dx: -36, dy: 0 } },
                  { f: (v) => v + 1, domain: [0, 4.5], tone: 'accent', progress: draw, show: step >= 3, label: { text: 'n+1', at: 4.3, dx: 0, dy: -26 } },
                ]}
                points={ns.flatMap((n) => [
                  { at: [n, 2 ** n] as [number, number], tone: 'primary' as const, show: step >= 3 && draw >= n / 4.2 },
                  { at: [n, n + 1] as [number, number], tone: 'accent' as const, show: step >= 3 && draw >= n / 4.5 },
                ])}
              />
            }
          >
            {step >= 1 && step < 3 && <Tag tone="warn">פחות נפוץ: כדאי לבדוק במיקוד</Tag>}
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 2, node: <span>בצעד: משתמשים בהנחה, ומראים שמה שנשאר חיובי</span> },
                { step: 3, tex: '2^n \\ge n + 1', tone: 'key' },
                { step: 4, node: <span className="sp-line"><Tex>{'2^{k+1} = 2\\cdot 2^k \\ge 2(k + 1)'}</Tex> <span className="vz-note">לפי ההנחה</span></span> },
                { step: 5, tex: '= 2k + 2 \\ge k + 2 \\;\\checkmark', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'הטעויות?',
      title: 'חמש טעויות',
      steps: ['אחת: לכתוב בהנחה', 'שתיים: צעד שלא משתמש', 'שלוש: בסכומים', 'ארבע: לפתוח סוגריים', 'חמש: לבדוק בסיס'],
      render: ({ step }) => (
        <Pitfalls>
          <Pitfall show={step >= 1} current={step === 1} wrong="בהנחה: ״נכונה לכל n״" right="מניחים רק עבור k" />
          <Pitfall show={step >= 2} current={step === 2} wrong="צעד שלא משתמש בהנחה" right="כותבים: לפי הנחת האינדוקציה" />
          <Pitfall show={step >= 3} current={step === 3} wrong="שוכחים את האיבר הבא, או מוסיפים איבר לא נכון" right={<>מציבים <Tex>{'k + 1'}</Tex> באיבר הכללי</>} />
          <Pitfall show={step >= 4} current={step === 4} wrong="פותחים סוגריים ונתקעים" right="מוציאים גורם משותף" />
          <Pitfall show={step >= 5} current={step === 5} wrong="בסיס רק באגף אחד" right="מחשבים את שני האגפים" />
        </Pitfalls>
      ),
    },
    {
      at: 'בסיס, הנחה, צעד.',
      title: 'לסיכום',
      steps: ['בצעד משתמשים בהנחה', 'בסכומים מפרידים', 'בהתחלקות מפרקים', 'בסדרת נסיגה מציבים', 'ובזה סיימנו את הסדרות'],
      render: ({ step }) => (
        <div className="vz-center">
          <div className="sp-pills">
            <span data-pill="key">בסיס</span>
            <i aria-hidden="true">←</i>
            <span data-pill="key">הנחה</span>
            <i aria-hidden="true">←</i>
            <span data-pill={step >= 1 ? 'accent' : 'key'}>צעד{step >= 1 ? ' (עם ההנחה)' : ''}</span>
          </div>
          <Cards columns={3} stack>
            <InfoCard show={step >= 2} title="סכומים" current={step === 2}>
              <span className="vz-note">מפרידים את האיבר האחרון, מוציאים גורם משותף</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="התחלקות · לא בבחינה" current={step === 3}>
              <span className="vz-note">חלק מההנחה ועוד חלק שמתחלק בבירור</span>
            </InfoCard>
            <InfoCard show={step >= 4} title="סדרת נסיגה" current={step === 4}>
              <span className="vz-note">מציבים את ההנחה בתוך כלל הנסיגה</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 5} tone="key">
            הבא: פרק 2 · הסתברות
          </Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
