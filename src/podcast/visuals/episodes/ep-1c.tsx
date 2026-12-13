import { Cards, Chain, InfoCard, Ledger, Reveal, Rows, Tag, Tex } from '../kit';
import type { EpisodeVisuals } from '../types';
import { Pitfall, Pitfalls } from '../widgets/seq-prob';

/* 1ג · כלל נסיגה, הוכחות על סדרות וסדרות שזורות. */

/* ---------- Two interleaved chains: odd places on top, even places below ---------- */

function Interleaved({ odd, even, showOdd, showEven }: { odd: string[]; even: string[]; showOdd: boolean; showEven: boolean }) {
  const x = (i: number) => 60 + i * 96;
  const yTop = 72;
  const yBottom = 156;
  const bead = (i: number) => {
    const isOdd = i % 2 === 0;
    const value = isOdd ? odd[i / 2] : even[(i - 1) / 2];
    const y = isOdd ? yTop : yBottom;
    const tone = isOdd ? 'var(--primary)' : 'var(--orange)';
    const lit = isOdd ? showOdd : showEven;
    return (
      <g key={i}>
        <circle cx={x(i)} cy={y} r={28} style={{ fill: lit ? tone : 'var(--surface-2)', fillOpacity: lit ? 0.16 : 1, stroke: lit ? tone : 'var(--border-strong)', strokeWidth: 3, transition: 'all 300ms' }} />
        <text x={x(i)} y={y + 9} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 26 }}>
          {value}
        </text>
        <text x={x(i)} y={isOdd ? yTop - 40 : yBottom + 56} textAnchor="middle" className="vz-name" style={{ fontSize: 21 }}>
          {`a${'₁₂₃₄₅₆'[i]}`}
        </text>
      </g>
    );
  };
  const link = (i: number, show: boolean) => {
    const isOdd = i % 2 === 0;
    const y = isOdd ? yTop : yBottom;
    const tone = isOdd ? 'var(--primary)' : 'var(--orange)';
    return (
      <g key={`l${i}`} style={{ opacity: show ? 1 : 0, transition: 'opacity 300ms' }}>
        <line x1={x(i) + 30} x2={x(i + 2) - 32} y1={y} y2={y} style={{ stroke: tone, strokeWidth: 2.5 }} markerEnd="url(#ilv-head)" />
        <text x={(x(i) + x(i + 2)) / 2} y={isOdd ? y - 12 : y + 30} textAnchor="middle" className="vz-label-strong" style={{ fontSize: 22, fill: tone }}>
          +4
        </text>
      </g>
    );
  };
  return (
    <svg className="vz-svg" viewBox="0 0 600 226" role="img" aria-label="שתי סדרות שזורות: המקומות האי-זוגיים והזוגיים, כל אחת עם הפרש 4" direction="ltr">
      <defs>
        <marker id="ilv-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--muted)' }} />
        </marker>
      </defs>
      <path d={[0, 1, 2, 3, 4, 5].map((i) => `${i ? 'L' : 'M'} ${x(i)} ${i % 2 ? yBottom : yTop}`).join(' ')} style={{ fill: 'none', stroke: 'var(--border-strong)', strokeWidth: 1.5, strokeDasharray: '5 6' }} />
      {[0, 2].map((i) => link(i, showOdd))}
      {[1, 3].map((i) => link(i, showEven))}
      {[0, 1, 2, 3, 4, 5].map(bead)}
    </svg>
  );
}

/* ---------- Scenes ---------- */

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'יש בעצם ארבעה סוגים',
      title: 'ארבעה סוגי שאלות',
      render: ({ time, reduced }) => {
        const shown = reduced ? 4 : 1 + time / 0.7;
        const types = ['הוכחת סוג סדרה', 'סדרה חדשה', 'סדרות שזורות', 'מסכום לאיבר'];
        return (
          <div className="vz-center">
            <Cards columns={4}>
              {types.map((type, i) => (
                <InfoCard key={type} show={shown > i} title={`סוג ${i + 1}`} tone="key">
                  <strong>{type}</strong>
                </InfoCard>
              ))}
            </Cards>
            <p className="vz-note">לכל סוג יש מתכון קבוע</p>
          </div>
        );
      },
    },
    {
      at: 'כלל נסיגה מתאר איך מקבלים',
      title: 'כלל נסיגה',
      steps: ['למשל: a-1 שווה 5', 'אז a-2 שווה פעמיים 5', 'a-3 שווה 11', 'וזו לא חשבונית ולא הנדסית', 'ההפרשים הם 2, 4, 8', 'ההפרשים עצמם נראים'],
      render: ({ step, stepTime, reduced }) => {
        const values = ['5', '7', '11', '19'];
        const third = step >= 3 && (reduced || step > 3 || stepTime > 0) ? 1 : 0;
        const fourth = step > 3 || (step === 3 && (reduced || stepTime > 1.8)) ? 1 : 0;
        const visible = [step >= 1, step >= 2, third > 0, fourth > 0];
        return (
          <div className="vz-center">
            <Chain link="\cdot 2 - 3" boxes={values.map((v, i) => ({ tex: v, caption: `a${'₁₂₃₄'[i]}`, tone: i === 0 ? 'key' : 'plain', show: visible[i] }))} />
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>מקבלים את האיבר הבא מתוך הקודם</span> },
                { step: 1, tex: 'a_1 = 5,\\quad a_{n+1} = 2a_n - 3', tone: 'key' },
                { step: 4, node: <span>לא חשבונית ולא הנדסית</span>, tone: 'bad' },
                { step: 5, tex: '7-5 = 2,\\ \\ 11-7 = 4,\\ \\ 19-11 = 8' },
              ]}
            />
            <Tag show={step >= 6} tone="warn">
              ההפרשים <Tex>2,\ 4,\ 8</Tex> נראים כמו סדרה הנדסית
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'ועוד נקודה חשובה: כלל נסיגה של סדרה חשבונית',
      title: 'לזהות מיד',
      steps: ['של הנדסית: a-n-ועוד-1 שווה a-n כפול'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="חשבונית" tone="key" current={step === 0}>
              <span className="vz-big sp-line">
                <Tex>{'a_{n+1} = a_n + d'}</Tex>
              </span>
              <span className="vz-note">מוסיפים מספר קבוע</span>
            </InfoCard>
            <InfoCard show={step >= 1} title="הנדסית" tone="key" current={step === 1}>
              <span className="vz-big sp-line">
                <Tex>{'a_{n+1} = a_n \\cdot q'}</Tex>
              </span>
              <span className="vz-note">כופלים במספר קבוע</span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'אז איך מוכיחים שסדרה היא חשבונית?',
      title: 'איך מוכיחים סוג סדרה',
      steps: ['מראים שההפרש', 'וכדי להוכיח שהיא הנדסית', 'ולמה לא מספיק לחשב שלושה', 'כי זו דוגמה, לא הוכחה', 'צריך לעבוד עם n כללי'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard show={step >= 1} title="חשבונית" current={step === 1}>
              <Tex>{'b_{n+1} - b_n = d'}</Tex>
              <span className="vz-note">מספר שלא תלוי ב-n</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="הנדסית" current={step === 2}>
              <Tex>{'\\dfrac{b_{n+1}}{b_n} = q'}</Tex>
              <span className="vz-note">מנה שלא תלויה ב-n</span>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 3}>
            <Tag tone="bad">
              שלושה איברים עם אותו הפרש? {step >= 4 ? 'זו דוגמה, לא הוכחה' : ''}
            </Tag>
          </Reveal>
          <Tag show={step >= 5} tone="good">
            עובדים עם <Tex>n</Tex> כללי
          </Tag>
        </div>
      ),
    },
    {
      at: 'נחזור לדוגמה שלנו.',
      title: 'מוכיחים שסדרה חדשה הנדסית',
      steps: ['השאלה מגדירה סדרה חדשה', 'b-n-ועוד-1 שווה a-n-ועוד-1 פחות 3', 'עכשיו מציבים את כלל הנסיגה', 'זה פעמיים a-n פחות 6', 'b-n! אז b-n-ועוד-1', 'הנדסית עם q שווה 2'],
      render: ({ step }) => (
        <div className="vz-center">
          <Tag>
            <Tex>{'a_1 = 5,\\ \\ a_{n+1} = 2a_n - 3'}</Tex>
            {step >= 1 && (
              <>
                {' · '}
                <Tex>{'b_n = a_n - 3'}</Tex>
              </>
            )}
          </Tag>
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 1, node: <span>צריך להוכיח: <Tex>b_n</Tex> הנדסית</span> },
              { step: 2, tex: 'b_{n+1} = a_{n+1} - 3' },
              { step: 3, tex: '= (2a_n - 3) - 3' },
              { step: 4, tex: '= 2a_n - 6 = 2\\,(a_n - 3)' },
              { step: 5, tex: '= 2\\,b_n', tone: 'key' },
              { step: 6, node: <span>מנה קבועה <Tex>q = 2</Tex>, לכן הסדרה הנדסית</span>, tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'והאיבר הראשון שלה הוא b-1',
      title: 'נוסחה מפורשת',
      steps: ['אז b-n שווה 2 כפול 2', 'ומכאן מקבלים נוסחה מפורשת', 'בדיקה: 2 ועוד 3 זה 5'],
      render: ({ step, stepTime, reduced }) => {
        const checks = reduced || step > 3 ? 3 : step === 3 ? 1 + stepTime / 2.2 : 0;
        return (
          <div className="vz-center">
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, tex: 'b_1 = a_1 - 3 = 2' },
                { step: 1, tex: 'b_n = 2 \\cdot 2^{\\,n-1} = 2^n' },
                { step: 2, tex: 'a_n = b_n + 3 = 2^n + 3', tone: 'key' },
              ]}
            />
            <Reveal show={step >= 3}>
              <Chain
                boxes={[
                  { tex: '2 + 3 = 5', caption: 'a₁', tone: 'good', show: checks > 0 },
                  { tex: '4 + 3 = 7', caption: 'a₂', tone: 'good', show: checks > 1 },
                  { tex: '8 + 3 = 11', caption: 'a₃', tone: 'good', show: checks > 2 },
                ]}
              />
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'אז המתכון הוא',
      title: 'המתכון',
      steps: ['והשלב האחרון תמיד'],
      render: ({ step, time, reduced }) => {
        const shown = reduced || step >= 1 ? 3 : 1 + time / 2.6;
        const parts = ['כותבים את האיבר הבא בסדרה החדשה', 'מציבים את כלל הנסיגה', 'מסדרים עד שהביטוי של הסדרה החדשה חוזר'];
        return (
          <div className="vz-center">
            <Cards columns={3}>
              {parts.map((part, i) => (
                <InfoCard key={part} show={shown > i} title={`שלב ${i + 1}`} current={step === 0 && Math.floor(shown) === i + 1}>
                  <span>{part}</span>
                </InfoCard>
              ))}
            </Cards>
            <Tag show={step >= 1} tone="good">
              ״קיבלנו מנה קבועה שלא תלויה ב-n, לכן הסדרה הנדסית״
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'אילו עוד "סדרות חדשות"',
      title: 'סדרות חדשות קלאסיות',
      steps: ['אם a-n הנדסית עם איברים חיוביים', 'כי לוג של a-n-ועוד-1', 'ובכיוון ההפוך'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard show={step >= 1} title="הנדסית חיובית ← לוגריתם" current={step === 1 || step === 2}>
              <Tex>{'\\log a_n'}</Tex>
              <span className="vz-note">חשבונית</span>
              <Reveal show={step >= 2}>
                <span className="vz-small sp-line">
                  <Tex>{'\\log a_{n+1} - \\log a_n = \\log q'}</Tex>
                </span>
              </Reveal>
            </InfoCard>
            <InfoCard show={step >= 3} title="חשבונית ← חזקה" current={step === 3}>
              <Tex>{'2^{a_n}'}</Tex>
              <span className="vz-note">הנדסית</span>
              <span className="vz-small">
                מנה <Tex>{'2^{d}'}</Tex>
              </span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'עוד סוג נפוץ: סדרת ההפרשים.',
      title: 'סדרת ההפרשים',
      steps: ['בדוגמה שלנו ההפרשים', 'אפשר להוכיח את זה באותה שיטה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Chain boxes={['5', '7', '11', '19'].map((v, i) => ({ tex: v, caption: `a${'₁₂₃₄'[i]}` }))} />
          <Reveal show={step >= 1}>
            <Chain link="\cdot 2" boxes={['2', '4', '8'].map((v, i) => ({ tex: v, caption: `c${'₁₂₃'[i]}`, tone: 'accent' as const }))} />
          </Reveal>
          <Ledger
            step={step}
            keep={2}
            lines={[
              { step: 2, tex: 'c_n = a_{n+1} - a_n' },
              { step: 2, tex: 'c_{n+1} = (2a_{n+1} - 3) - (2a_n - 3) = 2\\,c_n', tone: 'key' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'ועכשיו הסוג שהכי מפחיד אותי',
      title: 'סדרות שזורות',
      steps: ['ניקח דוגמה: a-1 שווה 2', 'הטריק הוא לכתוב את אותו כלל', 'מחליפים כל n ב-n ועוד 1', 'מחסירים את המשוואה הראשונה', 'a-n-ועוד-1 מתקזז'],
      render: ({ step }) => {
        const second = step >= 3;
        const state = (column: number): 'plain' | 'match' | 'gone' | 'key' => {
          if (column === 1) return step >= 5 ? 'gone' : step >= 4 ? 'match' : 'plain';
          return 'plain';
        };
        return (
          <div className="vz-center">
            <Tag show={step >= 1}>
              <Tex>{'a_1 = 2,\\ \\ a_{n+1} + a_n = 4n + 3'}</Tex>
            </Tag>
            <Reveal show={step >= 2}>
              <Rows
                rows={[
                  second ? ['a_{n+2}', '+\\,a_{n+1}', '', '=', '4(n+1) + 3'] : ['', '', '', '', ''],
                  ['', 'a_{n+1}', '+\\,a_n', '=', '4n + 3'],
                ]}
                state={state}
              />
            </Reveal>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 3, node: <span>הכלל עבור <Tex>n+1</Tex>: אגף ימין <Tex>4n + 7</Tex></span> },
                { step: 5, tex: 'a_{n+2} - a_n = 4', tone: 'key' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'ומה זה אומר?',
      title: 'שתי שרשראות',
      steps: ['האיברים במקומות האי-זוגיים', 'וגם האיברים במקומות הזוגיים', 'אלה שתי סדרות שזורות', 'ומאיפה מתחילה הזוגית?', 'מציבים n שווה 1', 'הסדרה האי-זוגית: 2, 6, 10', 'הזוגית: 5, 9, 13'],
      render: ({ step, stepTime, reduced }) => {
        const a2 = step > 5 || (step === 5 && (reduced || stepTime > 1.5));
        return (
          <div className="vz-center">
            <Interleaved odd={step >= 6 ? ['2', '6', '10'] : ['2', '?', '?']} even={step >= 7 ? ['5', '9', '13'] : [a2 ? '5' : '?', '?', '?']} showOdd={step >= 1} showEven={step >= 2} />
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 0, node: <span>קופצים שני מקומות קדימה: מוסיפים 4</span> },
                { step: 3, node: <span>שתי סדרות שזורות, כמו שתי שרשראות של חרוזים</span> },
                { step: 5, tex: 'a_2 + a_1 = 4 \\cdot 1 + 3 = 7 \\;\\Rightarrow\\; a_2 = 5', tone: 'key' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'ועכשיו שאלה טיפוסית: מה סכום 20',
      title: 'סכום 20 איברים',
      steps: ['ב-20 איברים יש 10', 'סכום האי-זוגיים', 'סכום הזוגיים'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: 'S_{20} = \\;?' },
              { step: 1, node: <span>10 איברים אי-זוגיים ו-10 זוגיים</span> },
              { step: 2, node: <span className="sp-line">אי-זוגיים: <Tex>{'\\tfrac{10}{2}\\,(2\\cdot 2 + 9\\cdot 4) = 5\\,(4 + 36) = 200'}</Tex></span> },
              { step: 3, node: <span className="sp-line">זוגיים: <Tex>{'\\tfrac{10}{2}\\,(2\\cdot 5 + 9\\cdot 4) = 5\\,(10 + 36) = 230'}</Tex></span> },
              { step: 3, tex: 'S_{20} = 200 + 230 = 430', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'יש דרך לבדוק?',
      title: 'בדיקה בזוגות',
      steps: ['מצמדים זוגות', 'סדרה חשבונית של 10 זוגות', 'הסכום: 5 כפול 14'],
      render: ({ step, stepTime, reduced }) => {
        const pairs = reduced || step > 1 ? 3 : step === 1 ? 1 + stepTime / 2.6 : 0;
        return (
          <div className="vz-center">
            <Reveal show={step >= 1}>
              <Chain
                link="+8"
                boxes={[
                  { tex: '7', caption: 'a₁ + a₂', show: pairs > 0 },
                  { tex: '15', caption: 'a₃ + a₄', show: pairs > 1 },
                  { tex: '23', caption: 'a₅ + a₆', show: pairs > 2 },
                ]}
              />
            </Reveal>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 2, node: <span>10 זוגות: סדרה חשבונית עם הפרש 8</span> },
                { step: 3, tex: '\\tfrac{10}{2}\\,(2\\cdot 7 + 9\\cdot 8) = 5\\,(14 + 72) = 430 \\;\\checkmark', tone: 'good' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'וגרסה כפלית',
      title: 'הגרסה הכפלית',
      steps: ['מקבלים a-n-ועוד-2 חלקי a-n', 'כלומר המקומות האי-זוגיים'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: 'a_{n+1} \\cdot a_n = 2^n' },
              { step: 0, tex: 'a_{n+2} \\cdot a_{n+1} = 2^{n+1}' },
              { step: 1, tex: '\\dfrac{a_{n+2}}{a_n} = \\dfrac{2^{n+1}}{2^n} = 2', tone: 'key' },
              { step: 2, node: <span>אי-זוגיים וזוגיים: שתי סדרות הנדסיות עם מנה 2</span>, tone: 'good' },
            ]}
          />
          <Tag tone="key">מחלקים במקום להחסיר</Tag>
        </div>
      ),
    },
    {
      at: 'והסוג הרביעי?',
      title: 'מסכום לאיבר',
      steps: ['נותנים נוסחה לסכום', 'הכלי הוא שוב', 'רק לזכור שזה עובד מ-n שווה 2'],
      render: ({ step }) => (
        <div className="vz-center">
          <Reveal show={step >= 1}>
            <p className="vz-note">נותנים נוסחה ל-<Tex>S_n</Tex> ומבקשים את <Tex>a_n</Tex></p>
          </Reveal>
          <Ledger size="lg" step={step} lines={[{ step: 2, tex: 'a_n = S_n - S_{n-1}', tone: 'key' }]} />
          <Tag show={step >= 3} tone="warn">
            רק מ-<Tex>n \ge 2</Tex>; את <Tex>a_1</Tex> מקבלים מ-<Tex>S_1</Tex>
          </Tag>
        </div>
      ),
    },
    {
      at: 'אחת: "להוכיח" על ידי חישוב',
      title: 'ארבע טעויות',
      steps: ['שתיים: לקבל הפרש שתלוי', 'שלוש: בסדרות שזורות', 'ארבע: לטעות בספירה', 'ב-21 איברים יש 11'],
      render: ({ step }) => (
        <Pitfalls>
          <Pitfall show current={step === 0} wrong="״להוכיח״ עם שלושה איברים" right="עובדים עם n כללי" />
          <Pitfall
            show={step >= 1}
            current={step === 1}
            wrong={
              <span>
                <Tex>{'b_{n+1} - b_n = 2n'}</Tex> ← ״חשבונית״
              </span>
            }
            right="יש n בתשובה? ההפרש לא קבוע"
          />
          <Pitfall show={step >= 2} current={step === 2} wrong="בשזורות: שוכחים את a₂" right="מוצאים את a₂ מכלל הנסיגה" />
          <Pitfall show={step >= 3} current={step >= 3} wrong="ספירה שגויה של אי-זוגיים" right={step >= 4 ? '21 איברים: 11 אי-זוגיים, 10 זוגיים' : undefined} />
        </Pitfalls>
      ),
    },
    {
      at: 'אז ארבעה מתכונים.',
      title: 'לסיכום: ארבעה מתכונים',
      steps: ['הוכחת סוג סדרה', 'סדרה חדשה: מציבים', 'שזורות: כותבים', 'ומסכום לאיבר', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard show={step >= 1} current={step === 1} title="סוג סדרה">
              <span>הפרש או מנה שלא תלויים ב-n</span>
            </InfoCard>
            <InfoCard show={step >= 2} current={step === 2} title="סדרה חדשה">
              <span>מציבים ומסדרים עד שהיא חוזרת</span>
            </InfoCard>
            <InfoCard show={step >= 3} current={step === 3} title="שזורות">
              <span>
                <Tex>n \to n+1</Tex>, מחסירים או מחלקים
              </span>
            </InfoCard>
            <InfoCard show={step >= 4} current={step === 4} title="מסכום לאיבר">
              <Tex>{'a_n = S_n - S_{n-1}'}</Tex>
            </InfoCard>
          </Cards>
          <Tag show={step >= 5}>הבא: 1ד · אינדוקציה</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
