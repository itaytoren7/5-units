import { Cards, InfoCard, Ledger, Question, Reveal, Split, Tag, Tex } from '../kit';
import type { EpisodeVisuals } from '../types';
import { Chips, ClockPie, DurationBars, Flow, Pitfall, Road, Rule, Track, WordTable, WorkBar, run } from '../widgets/word';

/* 7א · שאלות תנועה. Each scene starts on the caption sentence in `at`. */

const MOTION = ['מהירות', 'זמן', 'דרך'];

/** Two trips on one clock: the early one starts at 0, the late one two hours later; both end together. */
function LateStart({ show }: { show: number }) {
  const x0 = 150;
  const x1 = 560;
  const X = (hours: number) => x0 + (hours / 3) * (x1 - x0);
  return (
    <svg className="vz-svg" viewBox="0 0 600 150" role="img" aria-label="מי שיצא שעתיים אחר כך נסע t שעות, והראשון t ועוד 2" direction="ltr">
      <line x1={x0} x2={x1 + 10} y1={124} y2={124} className="vz-axis" />
      {[0, 1, 2, 3].map((h) => (
        <line key={h} x1={X(h)} x2={X(h)} y1={118} y2={130} className="vz-axis" />
      ))}
      <text x={x1 + 14} y={146} className="vz-label" textAnchor="end" style={{ fontSize: 20 }}>
        שעות
      </text>
      <text x={x0 - 10} y={42} className="vz-label-strong" textAnchor="end" style={{ fontSize: 22 }}>
        יצא ראשון
      </text>
      <rect x={X(0)} y={22} width={(X(3) - X(0)) * Math.min(1, show)} height={28} rx={7} style={{ fill: 'var(--primary)' }} />
      <text x={X(1.5)} y={43} className="vz-label-strong" textAnchor="middle" style={{ fill: 'var(--surface)', fontSize: 22, opacity: show >= 1 ? 1 : 0 }}>
        t + 2
      </text>
      <text x={x0 - 10} y={94} className="vz-label-strong" textAnchor="end" style={{ fontSize: 22 }}>
        יצא אחריו
      </text>
      <line x1={X(2)} x2={X(2)} y1={14} y2={118} style={{ stroke: 'var(--orange)', strokeWidth: 2, strokeDasharray: '6 5' }} />
      <rect x={X(2)} y={74} width={(X(3) - X(2)) * Math.min(1, Math.max(0, show - 1))} height={28} rx={7} style={{ fill: 'var(--orange)' }} />
      <text x={X(2.5)} y={95} className="vz-label-strong" textAnchor="middle" style={{ fill: 'var(--surface)', fontSize: 22, opacity: show >= 2 ? 1 : 0 }}>
        t
      </text>
      <text x={X(1)} y={95} className="vz-label" textAnchor="middle" style={{ fill: 'var(--orange)', fontSize: 20 }}>
        שעתיים אחריו
      </text>
    </svg>
  );
}

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'וזה מה שהופך אותן לנוחות',
      title: 'מסיפור למשוואה',
      steps: ['כל האתגר הוא התרגום'],
      render: ({ step, stepTime, reduced }) => (
        <div className="vz-center">
          <div style={{ fontSize: '1.25em' }}>
            <Flow items={['סיפור', 'טבלה', 'משוואה']} active={step < 1 ? 2 : reduced ? 1 : Math.min(2, Math.floor(stepTime / 1.4))} />
          </div>
          <p className="vz-note">המתמטיקה פשוטה, לרוב משוואה ריבועית אחת</p>
          <Tag show={step >= 1}>כל האתגר: התרגום, ולומדים אותו כמו מתכון</Tag>
        </div>
      ),
    },
    {
      at: 'ואיפה זה מופיע בבגרות?',
      title: 'איפה זה בבגרות',
      steps: ['הן מופיעות כסעיף קצר', 'אז שאלת תנועה היא לרוב', 'בתת-פרק הזה נלמד'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="vz-note">שאלון 571: אין שאלה נפרדת לבעיות מילוליות</p>
          <Reveal show={step >= 1}>
            <div className="vz-center">
              <Chips items={['סעיף 1', 'סעיף 2', 'סעיף 3', 'סעיף 4']} />
              <Tag>שאלה 1: עונים על 2 מתוך 4</Tag>
            </div>
          </Reveal>
          <Tag show={step >= 2} tone="good">
            שאלת תנועה ≈ סעיף של 10 נקודות
          </Tag>
          <Chips show={step >= 3} tone="key" items={['הטבלה', 'מפגש והשגה', 'הלוך ושוב', 'איחורים', 'מסלול מעגלי', 'סירה בזרם']} />
        </div>
      ),
    },
    {
      at: 'הכול מתחיל מקשר אחד',
      title: 'דרך = מהירות × זמן',
      steps: ['ממנו, זמן שווה דרך', 'כל שאלת תנועה היא טבלה'],
      render: ({ step }) => (
        <div className="vz-center">
          <Rule>דרך = מהירות × זמן</Rule>
          <div className="vz-big">
            <Tex>{'d = v \\cdot t'}</Tex>
          </div>
          <Reveal show={step >= 1}>
            <Tex>{'t = \\dfrac{d}{v} \\qquad v = \\dfrac{d}{t}'}</Tex>
          </Reveal>
          <Reveal show={step >= 2}>
            <WordTable
              head={MOTION}
              rows={[
                { name: 'גוף 1', cells: [null, null, null] },
                { name: 'גוף 2', cells: [null, null, null] },
              ]}
            />
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ומה שמים בטבלה?',
      title: 'ממלאים שתיים, מחשבים שלישית',
      steps: ['שתי עמודות ממלאים', 'ואז המשוואה באה מהנתון'],
      render: ({ step, stepTime, reduced }) => {
        const third = step >= 2 || (step === 1 && (reduced || stepTime > 2.2));
        return (
          <div className="vz-center">
            <WordTable
              head={MOTION}
              rows={[
                { name: 'גוף 1', cells: step >= 1 ? ['v_1', 't_1', third ? 'v_1 t_1' : null] : [null, null, null] },
                { name: 'גוף 2', cells: step >= 1 ? ['v_2', 't_2', third ? 'v_2 t_2' : null] : [null, null, null] },
              ]}
              mark={(_, col) => (step < 1 ? undefined : col < 2 ? 'accent' : third ? 'key' : undefined)}
            />
            <Reveal show={step >= 1}>
              <p className="vz-note">
                <span style={{ color: 'var(--orange)', fontWeight: 700 }}>מהנתונים ומהמשתנה</span> · <span style={{ color: 'var(--primary)', fontWeight: 700 }}>מהקשר</span>
              </p>
            </Reveal>
            <Reveal show={step >= 2}>
              <div className="vz-center">
                <span className="vz-small" style={{ fontWeight: 700 }}>
                  המשוואה = הנתון שעוד לא השתמשתם בו
                </span>
                <Chips tone="key" items={['„הגיעו יחד”', '„הקדים בשעה”', '„עברו את אותה דרך”']} />
              </div>
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'בוא נתחיל ממשהו פשוט',
      title: 'קודם ממירים יחידות',
      steps: ['80 כפול 45?', 'מהירות בקילומטר לשעה דורשת', '45 דקות הן 0.75 שעה', 'תזכרו: 20 דקות'],
      render: ({ step, stepTime, reduced }) => {
        const quarter = step >= 4 && (reduced || stepTime > 2.6);
        const fraction = step >= 4 ? (quarter ? 1 / 4 : 1 / 3) : run(stepTime, 2, reduced || step > 0, 0.75);
        const label = step >= 4 ? (quarter ? '15 דק׳ = ¼ שעה' : '20 דק׳ = ⅓ שעה') : step >= 3 ? '45 דק׳ = 0.75 שעה' : '45 דקות';
        return (
          <Split visual={<ClockPie fraction={fraction} label={label} />}>
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>80 קמ״ש, 45 דקות. כמה ק״מ?</span> },
                {
                  step: 1,
                  node: (
                    <span className="vz-wrong">
                      <Tex>{'80 \\cdot 45 = 3600'}</Tex>
                    </span>
                  ),
                  tone: 'bad',
                },
                { step: 2, node: <span>קמ״ש ← הזמן חייב להיות בשעות</span>, tone: 'key' },
                { step: 3, tex: 'd = 80 \\cdot 0.75 = 60', tone: 'good' },
                { step: 4, node: <span>תמיד ממירים לפני המשוואה</span>, tone: 'key' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'ואת מה מסמנים ב-x?',
      title: 'את מה מסמנים ב-x',
      steps: ['לרוב את מה ששואלים', 'המשתנה הוא המהירות', 'זה לא מפריע, להפך'],
      render: ({ step }) => (
        <div className="vz-center">
          {step < 1 ? <Question>את מה מסמנים ב-x?</Question> : <Rule>x = מה ששואלים</Rule>}
          <Reveal show={step >= 2}>
            <div className="vz-center">
              <p className="vz-note">„מה מהירות המכונית?” (180 ק״מ)</p>
              <WordTable head={MOTION} rows={[{ name: 'מכונית', cells: ['x', '\\dfrac{180}{x}', '180'] }]} mark={(_, col) => (col === 0 ? 'key' : col === 1 && step >= 3 ? 'good' : undefined)} />
            </div>
          </Reveal>
          <Tag show={step >= 3} tone="good">
            זמן כשבר זה בסדר: זו בדיוק המשוואה שרוצים לראות
          </Tag>
        </div>
      ),
    },
    {
      at: 'שני תרחישים חוזרים.',
      title: 'מפגש: זה לקראת זה',
      steps: ['שתי ערים במרחק 300', 'מכונית יוצאת מעיר אחת', 'עד המפגש הן ביחד', 'במפגש, סכום הדרכים'],
      render: ({ step, stepTime, reduced }) => {
        const T = step < 2 ? 0 : step === 2 ? run(stepTime, 5, reduced, 2, 0.6) : 2;
        const met = T >= 1.9;
        return (
          <div className="vz-center">
            {step < 1 ? (
              <Chips items={[<b key="a">זה לקראת זה</b>, 'באותו כיוון']} tone="key" />
            ) : (
              <Road
                length={300}
                ends={['עיר 1', 'עיר 2']}
                ariaLabel="שתי מכוניות יוצאות זו לקראת זו משתי ערים במרחק 300 קילומטר"
                vehicles={[
                  { x: 70 * T, label: met ? undefined : '70', show: step >= 2 },
                  { x: 300 - 80 * T, label: met ? undefined : '80', tone: 'accent', dir: -1, show: step >= 2 },
                ]}
                marks={[{ x: 140, label: 'מפגש', show: met }]}
                spans={[
                  { from: 0, to: 70 * T, label: '70t', show: step >= 3 },
                  { from: 300 - 80 * T, to: 300, label: '80t', tone: 'accent', show: step >= 3 },
                  { from: 0, to: 300, label: '300 ק״מ', tone: 'muted', show: step === 1 || (step === 2 && T === 0) },
                ]}
              />
            )}
            <Reveal show={step >= 4}>
              <Rule>במפגש: סכום הדרכים = המרחק בהתחלה</Rule>
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'ואם יצאו יחד, הזמנים שווים',
      title: 'מפגש: הטבלה והמשוואה',
      steps: ['אז 70t ועוד 80t', 'נקודת המפגש במרחק'],
      render: ({ step }) => (
        <div className="vz-center">
          <WordTable
            head={MOTION}
            rows={[
              { name: 'מכונית 1', cells: ['70', 't', '70t'] },
              { name: 'מכונית 2', cells: ['80', 't', '80t'] },
            ]}
            mark={(_, col) => (col === 1 && step === 0 ? 'key' : col === 2 && step >= 1 ? 'key' : undefined)}
          />
          <Ledger
            step={step}
            keep={3}
            lines={[
              {
                step: 0,
                node: (
                  <span>
                    יצאו יחד ← אותו <Tex>t</Tex> לשתיהן
                  </span>
                ),
              },
              { step: 1, tex: '70t + 80t = 300' },
              { step: 1, tex: '150t = 300 \\;\\Rightarrow\\; t = 2', tone: 'key' },
              {
                step: 2,
                node: (
                  <span>
                    <Tex>{'70 \\cdot 2 = 140'}</Tex> ק״מ מהעיר הראשונה
                  </span>
                ),
                tone: 'good',
              },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'וההשגה?',
      title: 'השגה: באותו כיוון',
      steps: ['רוכב אופניים יוצא במהירות 15', 'שעתיים אחריו יוצא אופנוע', 'פה הדרכים שוות', 'אבל הזמנים שונים'],
      render: ({ step, stepTime, reduced }) => {
        // T = hours since the cyclist left; the motorcycle leaves at T = 2 and catches up at T = 3.
        const T = step < 1 ? 0 : step === 1 ? run(stepTime, 3, reduced, 2, 0.4) : step === 2 ? 2 + run(stepTime, 3.5, reduced, 1, 1.2) : 3;
        const caught = T >= 2.95;
        return (
          <div className="vz-center">
            <Road
              length={60}
              ends={['יציאה', '']}
              ariaLabel="רוכב אופניים יוצא במהירות 15, ואופנוע יוצא אחריו שעתיים מאוחר יותר במהירות 45"
              vehicles={[
                { x: 15 * T, kind: 'bike', label: caught ? undefined : '15', show: step >= 1 },
                { x: Math.max(0, 45 * (T - 2)), label: caught ? undefined : '45', tone: 'accent', show: step >= 2 },
              ]}
              marks={[{ x: 45, label: 'השגה', show: caught }]}
              spans={[{ from: 0, to: 45, label: 'אותה דרך', tone: 'good', show: step >= 3 }]}
            />
            <Reveal show={step >= 4}>
              <WordTable
                head={MOTION}
                rows={[
                  { name: 'אופנוע', cells: ['45', 't', '45t'] },
                  { name: 'רוכב', cells: ['15', 't+2', '15(t+2)'] },
                ]}
                mark={(row, col) => (col === 1 && row === 1 ? 'accent' : col === 2 ? 'good' : undefined)}
              />
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'המשוואה: 45t שווה',
      title: 'השגה: פותרים ובודקים',
      steps: ['פותחים: 45t', 'האופנוע משיג אחרי שעה', 'בדיקה בראש'],
      render: ({ step, stepTime, reduced }) => {
        // Check in the head: from the motorcycle's start, the 30 km gap closes at 30 km/h.
        const s = step >= 3 ? run(stepTime, 4.5, reduced, 1, 0.8) : 0;
        const gap = 30 - 30 * s;
        return (
          <div className="vz-center">
            <Ledger
              step={step}
              keep={step >= 3 ? 2 : 3}
              size="lg"
              lines={[
                { step: 0, tex: '45t = 15(t + 2)', tone: 'key' },
                { step: 1, tex: '45t = 15t + 30 \\;\\Rightarrow\\; 30t = 30' },
                {
                  step: 2,
                  node: (
                    <span>
                      <Tex>t = 1</Tex>: שעה אחת, <Tex>45</Tex> ק״מ מהיציאה
                    </span>
                  ),
                  tone: 'good',
                },
                {
                  step: 3,
                  node: (
                    <span>
                      האופנוע סוגר <Tex>45 - 15 = 30</Tex> ק״מ בכל שעה
                    </span>
                  ),
                  tone: 'key',
                },
              ]}
            />
            <Reveal show={step >= 3} className="wd-wide">
              <Road
                length={60}
                ends={['יציאה', '']}
                ariaLabel="הפער של 30 קילומטר נסגר בשעה אחת"
                vehicles={[
                  { x: 30 + 15 * s, kind: 'bike', label: s > 0.95 ? undefined : '15' },
                  { x: 45 * s, label: s > 0.95 ? undefined : '45', tone: 'accent' },
                ]}
                marks={[{ x: 45, label: 'אחרי שעה', show: s > 0.95 }]}
                spans={[{ from: 45 * s, to: 30 + 15 * s, label: `פער ${Math.round(gap)}`, tone: 'accent', show: gap > 1 }]}
              />
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'עכשיו הסוג שמביא משוואה ריבועית',
      title: 'מהיר יותר, מגיע מוקדם',
      steps: ['אילו הייתה מהירותו', 'אז המהירות v', 'ובמהירות הגבוהה', 'מי נוסע יותר זמן?', 'האיטי. אז הזמן האיטי'],
      render: ({ step }) => (
        <div className="vz-center">
          {step < 1 ? <Question>הסוג שמביא משוואה ריבועית</Question> : step < 4 ? <p className="vz-note">„אילו הייתה מהירותו גדולה ב-15 קמ״ש, היה מגיע שעה מוקדם יותר.” 180 ק״מ</p> : null}
          <Reveal show={step >= 2}>
            <WordTable
              head={MOTION}
              rows={[
                { name: 'רגיל', cells: ['v', '\\dfrac{180}{v}', '180'] },
                { name: 'מהיר', cells: ['v+15', '\\dfrac{180}{v+15}', '180'], show: step >= 3 },
              ]}
              mark={(_, col) => (col === 1 && step >= 4 ? 'key' : undefined)}
            />
          </Reveal>
          {step >= 4 && (
            <div className="wd-wide" style={{ maxWidth: 520 }}>
              <DurationBars
                max={4.6}
                rows={[
                  { label: 'רגיל (איטי)', value: 4, text: 'יותר זמן' },
                  { label: 'מהיר', value: 3, text: '', tone: 'accent' },
                ]}
                gap={{ label: 'שעה', show: step >= 5 }}
              />
            </div>
          )}
          <Tag show={step >= 5}>זמן האיטי − זמן המהיר = 1</Tag>
        </div>
      ),
    },
    {
      at: 'יפה. 180 חלקי v',
      title: 'למשוואה ריבועית',
      steps: ['כופלים במכנה המשותף', 'בצד שמאל נשאר 2700', 'אז v בריבוע ועוד 15v'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            size="lg"
            lines={[
              { step: 0, tex: '\\dfrac{180}{v} - \\dfrac{180}{v+15} = 1', tone: 'key' },
              { step: 1, tex: '180(v+15) - 180v = v^2 + 15v' },
              { step: 2, tex: '2700 = v^2 + 15v' },
              { step: 3, tex: 'v^2 + 15v - 2700 = 0', tone: 'good' },
            ]}
          />
          <Tag show={step === 1}>
            כופלים ב-<Tex>{'v(v+15)'}</Tex>
          </Tag>
        </div>
      ),
    },
    {
      at: 'דיסקרימיננטה: 225',
      title: 'פותרים ופוסלים',
      steps: ['השורש של זה הוא 105', 'v שווה מינוס 15 פלוס', 'כלומר 45 או מינוס 60', 'מהירות שלילית נפסלת', 'התשובה: 45', 'בדיקה: 180 חלקי 45'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={step >= 6 ? 2 : 3}
            lines={[
              { step: 0, tex: 'D = 225 + 10800 = 11025' },
              { step: 1, tex: '\\sqrt{D} = 105' },
              { step: 2, tex: 'v = \\dfrac{-15 \\pm 105}{2}' },
              {
                step: 3,
                node: (
                  <span>
                    <Tex>v = 45</Tex> או{' '}
                    <span className={step >= 4 ? 'vz-wrong' : undefined}>
                      <Tex>v = -60</Tex>
                    </span>
                  </span>
                ),
              },
              { step: 4, node: <span>מהירות שלילית נפסלת, ואומרים את זה במילים</span>, tone: 'bad' },
              {
                step: 5,
                node: (
                  <span>
                    התשובה: <Tex>45</Tex> קמ״ש
                  </span>
                ),
                tone: 'good',
              },
            ]}
          />
          {step >= 6 && (
            <div className="wd-wide" style={{ maxWidth: 520 }}>
              <DurationBars
                max={4.8}
                rows={[
                  { label: '45 קמ״ש', value: 4, text: '4 שעות' },
                  { label: '60 קמ״ש', value: 3, text: '3 שעות', tone: 'accent' },
                ]}
                gap={{ label: 'הפרש: שעה ✓' }}
              />
            </div>
          )}
        </div>
      ),
    },
    {
      at: 'ומה עם הלוך ושוב?',
      title: 'הלוך ושוב',
      steps: ['רוכב עבר 30', 'כל הנסיעה נמשכה 5', 'המשוואה: 30 חלקי v', 'אחרי כפל במכנה'],
      render: ({ step }) => (
        <div className="vz-center">
          {step < 1 && <Question>אותו רעיון, שתי שורות בטבלה</Question>}
          <Reveal show={step >= 1}>
            <WordTable
              head={MOTION}
              rows={[
                { name: 'הלוך', cells: ['v', '\\dfrac{30}{v}', '30'] },
                { name: 'חזור', cells: ['v-5', '\\dfrac{30}{v-5}', '30'] },
              ]}
              mark={(_, col) => (col === 1 && step >= 2 ? 'key' : undefined)}
            />
          </Reveal>
          {step === 2 && <Tag>סך הזמנים: 5 שעות</Tag>}
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 3, tex: '\\dfrac{30}{v} + \\dfrac{30}{v-5} = 5', tone: 'key' },
              { step: 4, tex: 'v^2 - 17v + 30 = 0' },
              { step: 4, tex: '(v-15)(v-2) = 0', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'אז v שווה 15 או 2',
      title: 'שני פתרונות חיוביים?',
      steps: ['וזה בדיוק המקום', 'v שווה 2 נראה תקין', 'אז פוסלים את 2', 'התשובה 15 קילומטר'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title={<Tex>v = 15</Tex>} tone={step >= 3 ? 'good' : 'plain'} current={step >= 4}>
              <span>
                חזור: <Tex>15 - 5 = 10</Tex>
              </span>
            </InfoCard>
            <InfoCard title={<Tex>v = 2</Tex>} tone={step >= 2 ? 'bad' : 'plain'} current={step === 2}>
              <span>
                {step >= 2 ? (
                  <>
                    חזור:{' '}
                    <span style={{ color: 'var(--red)' }}>
                      <Tex>2 - 5 = -3</Tex>
                    </span>
                  </>
                ) : (
                  'נראה תקין…'
                )}
              </span>
            </InfoCard>
          </Cards>
          <Tag show={step === 1 || step === 3} tone="bad">
            {step >= 3 ? 'פוסלים את 2: „כי אז מהירות החזרה שלילית”' : 'כאן תלמידים נופלים'}
          </Tag>
          {step >= 4 && (
            <>
              <div className="wd-wide" style={{ maxWidth: 520 }}>
                <DurationBars
                  max={4}
                  rows={[
                    { label: 'הלוך (15)', value: 2, text: '2 שעות' },
                    { label: 'חזור (10)', value: 3, text: '3 שעות', tone: 'accent' },
                  ]}
                />
              </div>
              <Tag tone="good">15 קמ״ש · סה״כ 5 שעות ✓</Tag>
            </>
          )}
        </div>
      ),
    },
    {
      at: 'ראיתי שאלות עם מסלול ריצה מעגלי',
      title: 'מסלול מעגלי',
      steps: ['מסלול באורך 400', 'בכיוונים מנוגדים', 'באותו כיוון המהיר משיג'],
      render: ({ step, stepTime, reduced }) => {
        const t = step === 2 ? run(stepTime, 5, reduced, 40, 0.5) : step >= 3 ? run(stepTime, 7, reduced, 200, 0.5) : 0;
        const fast = 6 * t;
        const slow = step === 2 ? -4 * t : 4 * t;
        const met = (step === 2 && t >= 40) || (step >= 3 && t >= 200);
        return (
          <Split
            visual={
              <Track
                length={400}
                runners={[
                  { pos: fast, tone: 'primary', label: '6' },
                  { pos: slow, tone: 'accent', label: '4' },
                ]}
                meet={met ? fast : undefined}
                center={step >= 2 ? `t = ${Math.round(t)}` : '400 מ׳'}
              />
            }
          >
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>רק המשמעות של „נפגשו” משתנה</span> },
                { step: 1, node: <span>400 מ׳, מאותה נקודה: 6 ו-4 מ׳ בשנייה</span> },
                { step: 2, node: <span>בכיוונים מנוגדים: סכום הדרכים = הקף</span>, tone: 'key' },
                { step: 2, tex: '10t = 400 \\;\\Rightarrow\\; t = 40', tone: 'good' },
                { step: 3, node: <span>באותו כיוון: ההפרש = הקף שלם</span>, tone: 'key' },
                { step: 3, tex: '2t = 400 \\;\\Rightarrow\\; t = 200', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'וסירה בנהר?',
      title: 'סירה בזרם',
      steps: ['עם הזרם המהירות היא', 'דוגמה: סירה שטה 24', 'המשוואה: 24 חלקי v ועוד 2'],
      render: ({ step, stepTime, reduced }) => {
        // Down with the current (fast), then back against it (slower).
        const cycle = reduced ? 1 : stepTime % 7;
        const down = cycle < 2.6;
        const x = down ? 24 * (cycle / 2.6) : 24 - 24 * Math.min(1, (cycle - 2.6) / 3.9);
        const numbers = step >= 2;
        const label = step < 1 ? 'v' : down ? (numbers ? 'v + 2' : 'v + u') : numbers ? 'v − 2' : 'v − u';
        return (
          <div className="vz-center">
            <div className="wd-wide" style={{ maxWidth: 400 }}>
              <Road length={24} river current={numbers ? 'זרם 2' : 'זרם u'} ariaLabel="סירה שטה עם הזרם ונגד הזרם" vehicles={[{ x: step >= 1 ? x : 4, kind: 'boat', dir: !down && step >= 1 ? -1 : 1, label }]} />
            </div>
            <Reveal show={step >= 1}>
              <WordTable
                head={MOTION}
                rows={[
                  { name: 'עם הזרם', cells: numbers ? ['v+2', '\\dfrac{24}{v+2}', '24'] : ['v+u', null, null] },
                  { name: 'נגד הזרם', cells: numbers ? ['v-2', '\\dfrac{24}{v-2}', '24'] : ['v-u', null, null] },
                ]}
                mark={(_, col) => (col === 0 ? 'accent' : col === 1 && step >= 3 ? 'key' : undefined)}
              />
            </Reveal>
            {step === 0 && <p className="vz-note">v: הסירה במים עומדים · u: הזרם</p>}
            {step === 2 && <Tag>כל השיט: 5 שעות</Tag>}
            {step >= 3 && <Tex>{'\\dfrac{24}{v+2} + \\dfrac{24}{v-2} = 5'}</Tex>}
          </div>
        );
      },
    },
    {
      at: 'המכנה המשותף הוא v בריבוע פחות 4',
      title: 'סירה: פותרים',
      steps: ['מקבלים 48v', 'הדיסקרימיננטה 2704', 'פוסלים את השלילי', 'מהירות הסירה 10'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={step >= 4 ? 2 : 3}
            lines={[
              {
                step: 0,
                node: (
                  <span>
                    מכנה משותף: <Tex>{'(v+2)(v-2) = v^2 - 4'}</Tex>
                  </span>
                ),
                tone: 'key',
              },
              { step: 1, tex: '48v = 5(v^2 - 4) \\;\\Rightarrow\\; 5v^2 - 48v - 20 = 0' },
              { step: 2, tex: 'D = 2704,\\ \\ \\sqrt{D} = 52,\\ \\ v = \\dfrac{48 \\pm 52}{10}' },
              {
                step: 2,
                node: (
                  <span>
                    <Tex>v = 10</Tex> או{' '}
                    <span className={step >= 3 ? 'vz-wrong' : undefined}>
                      <Tex>v = -0.4</Tex>
                    </span>
                  </span>
                ),
              },
              {
                step: 4,
                node: (
                  <span>
                    מהירות הסירה: <Tex>10</Tex> קמ״ש
                  </span>
                ),
                tone: 'good',
              },
            ]}
          />
          {step >= 4 && (
            <div className="wd-wide" style={{ maxWidth: 520 }}>
              <DurationBars
                max={4}
                rows={[
                  { label: 'עם הזרם (12)', value: 2, text: '2 שעות' },
                  { label: 'נגד הזרם (8)', value: 3, text: '3 שעות', tone: 'accent' },
                ]}
              />
            </div>
          )}
        </div>
      ),
    },
    {
      at: 'ועכשיו סעיף כמו בשאלה 1',
      title: 'תרגיל: מ-A ל-B וחזרה',
      steps: ['רוכב אופניים יצא מעיר A', 'בדרך חזרה הגדיל', 'סעיף א: מצאו', 'זמן ההלוך 60 חלקי v'],
      render: ({ step, stepTime, reduced }) => {
        const there = step === 1 ? run(stepTime, 3, reduced, 1, 0.3) : step >= 2 ? 1 : 0;
        const back = step === 2 ? run(stepTime, 2.3, reduced, 1, 0.3) : 0;
        const x = step === 2 ? 60 - 60 * back : 60 * there;
        return (
          <div className="vz-center">
            <div className="wd-wide" style={{ maxWidth: step >= 4 ? 420 : undefined }}>
              <Road
                length={60}
                ends={['A', 'B']}
                ariaLabel="רוכב נוסע מ-A ל-B, 60 קילומטר, וחוזר מהר יותר"
                vehicles={[{ x: step >= 3 ? 0 : x, kind: 'bike', dir: step === 2 ? -1 : 1, label: step === 2 ? 'v + 5' : 'v', show: step >= 1 }]}
                spans={[{ from: 0, to: 60, label: '60 ק״מ', tone: 'muted' }]}
              />
            </div>
            {step >= 4 ? (
              <>
                <WordTable
                  head={MOTION}
                  rows={[
                    { name: 'הלוך', cells: ['v', '\\dfrac{60}{v}', '60'] },
                    { name: 'חזור', cells: ['v+5', '\\dfrac{60}{v+5}', '60'] },
                  ]}
                  mark={(_, col) => (col === 1 ? 'key' : undefined)}
                />
                <Tag>ההלוך ארוך יותר בשעה</Tag>
              </>
            ) : (
              <Tag show={step >= 2} tone={step === 3 ? 'key' : 'warn'}>
                {step === 3 ? 'סעיף א: מהירות ההלוך = v' : 'החזרה: מהר יותר ב-5, ושעה פחות'}
              </Tag>
            )}
          </div>
        );
      },
    },
    {
      at: 'אז 60 חלקי v, פחות',
      title: 'סעיף א: פותרים',
      steps: ['כפל במכנה המשותף: 60', 'משמאל נשאר 300', 'פירוק: v ועוד 20', 'הפתרונות 15 ומינוס 20', 'מהירות ההלוך 15'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={step >= 5 ? 2 : 3}
            lines={[
              { step: 0, tex: '\\dfrac{60}{v} - \\dfrac{60}{v+5} = 1', tone: 'key' },
              { step: 1, tex: '60(v+5) - 60v = v^2 + 5v' },
              { step: 2, tex: 'v^2 + 5v - 300 = 0' },
              { step: 3, tex: '(v+20)(v-15) = 0' },
              {
                step: 4,
                node: (
                  <span>
                    <Tex>v = 15</Tex> או{' '}
                    <span className="vz-wrong">
                      <Tex>v = -20</Tex>
                    </span>
                  </span>
                ),
              },
              {
                step: 5,
                node: (
                  <span>
                    הלוך: <Tex>15</Tex> קמ״ש
                  </span>
                ),
                tone: 'good',
              },
            ]}
          />
          {step >= 5 && (
            <div className="wd-wide" style={{ maxWidth: 520 }}>
              <DurationBars
                max={5}
                rows={[
                  { label: 'הלוך (15)', value: 4, text: '4 שעות' },
                  { label: 'חזור (20)', value: 3, text: '3 שעות', tone: 'accent' },
                ]}
                gap={{ label: 'שעה ✓' }}
              />
            </div>
          )}
        </div>
      ),
    },
    {
      at: 'סעיף ב: מהי המהירות הממוצעת',
      title: 'סעיף ב: מהירות ממוצעת',
      steps: ['ממוצע של 15 ו-20', 'זו הטעות הכי נפוצה', 'מהירות ממוצעת היא הדרך', 'הדרך 120 קילומטר', 'פחות מ-17.5'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>מהירות ממוצעת בכל הנסיעה?</span> },
              {
                step: 1,
                node: (
                  <span className={step >= 2 ? 'vz-wrong' : undefined}>
                    <Tex>{'\\dfrac{15 + 20}{2} = 17.5'}</Tex>
                  </span>
                ),
                tone: step >= 2 ? 'bad' : 'plain',
              },
              { step: 3, node: <span>ממוצעת = דרך כוללת ÷ זמן כולל</span>, tone: 'key' },
              { step: 4, tex: '\\bar v = \\dfrac{120}{7} \\approx 17.14', tone: 'good' },
            ]}
          />
          {step === 2 && <Tag tone="bad">הטעות הכי נפוצה בסעיף כזה</Tag>}
          {step >= 4 && (
            <div className="wd-wide">
              <WorkBar
                title="7 שעות נסיעה"
                ticks={7}
                parts={[
                  { value: 4 / 7, tone: 'primary', label: '15 קמ״ש · 4 ש׳' },
                  { value: 3 / 7, tone: 'accent', label: '20 קמ״ש · 3 ש׳' },
                ]}
              />
            </div>
          )}
          <Tag show={step >= 5}>יותר זמן במהירות האיטית ← פחות מ-17.5</Tag>
        </div>
      ),
    },
    {
      at: 'סעיף ג: באותו רגע',
      title: 'סעיף ג: נפגשים בדרך',
      steps: ['אחרי כמה זמן נפגשו', 'זה לקראת זה, אז 15t', '60t שווה 60', 'והמרחק מ-A', 'שימו לב שהסעיף הזה'],
      render: ({ step, stepTime, reduced }) => {
        const T = step < 2 ? 0 : step === 2 ? run(stepTime, 4, reduced, 1, 0.4) : 1;
        const met = T >= 0.97;
        return (
          <div className="vz-center">
            <Road
              length={60}
              ends={['A', 'B']}
              ariaLabel="רוכב יוצא מ-A במהירות 15 ואופנוע מ-B במהירות 45, זה לקראת זה"
              vehicles={[
                { x: 15 * T, kind: 'bike', label: met ? undefined : '15' },
                { x: 60 - 45 * T, tone: 'accent', dir: -1, label: met ? undefined : '45' },
              ]}
              marks={[{ x: 15, label: 'מפגש', show: met }]}
              spans={[
                { from: 0, to: 15 * T, label: '15t', show: step >= 2 },
                { from: 60 - 45 * T, to: 60, label: '45t', tone: 'accent', show: step >= 2 },
              ]}
            />
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 0, node: <span>הרוכב (15, מסעיף א) והאופנוע (45) יוצאים יחד</span> },
                { step: 2, tex: '15t + 45t = 60', tone: 'key' },
                { step: 3, tex: '60t = 60 \\;\\Rightarrow\\; t = 1' },
                {
                  step: 4,
                  node: (
                    <span>
                      שעה, ובמרחק <Tex>{'15 \\cdot 1 = 15'}</Tex> ק״מ מ-A
                    </span>
                  ),
                  tone: 'good',
                },
              ]}
            />
            <Tag show={step >= 5}>השתמשנו בתשובה של סעיף א: טיפוסי</Tag>
          </div>
        );
      },
    },
    {
      at: 'אחת: יחידות מעורבות',
      title: 'טעויות נפוצות',
      steps: ['שתיים: הפרש זמנים', 'שלוש: מהירות ממוצעת כממוצע', 'ארבע: להשאיר שני פתרונות'],
      render: ({ step }) => (
        <div className="wd-pitfalls">
          <Pitfall show current={step === 0} wrong="קמ״ש כפול דקות" right="ממירים לשעות לפני שכותבים" />
          <Pitfall show={step >= 1} current={step === 1} wrong="המהיר פחות האיטי" right="זמן האיטי פחות זמן המהיר" />
          <Pitfall show={step >= 2} current={step === 2} wrong="ממוצע של המהירויות" right="דרך כוללת ÷ זמן כולל" />
          <Pitfall
            show={step >= 3}
            current={step === 3}
            wrong="משאירים שני פתרונות"
            right={
              <span>
                פוסלים במילים, בודקים גם את <Tex>v-5</Tex>
              </span>
            }
          />
        </div>
      ),
    },
    {
      at: 'וטעות של יציאה מאוחרת?',
      title: 'יציאה מאוחרת',
      steps: ['כן, חמש: כששני גופים', 'מי שיצא מאוחר נסע פחות'],
      render: ({ step, stepTime, reduced }) => (
        <div className="vz-center">
          <Pitfall show current wrong="אותו t לשניהם" right="מי שיצא מאוחר נסע פחות זמן" />
          <LateStart show={step < 1 ? 0 : step === 1 ? run(stepTime, 3, reduced, 2, 0.5) : 2} />
          <Reveal show={step >= 2}>
            <WordTable
              head={MOTION}
              rows={[
                { name: 'יצא ראשון', cells: ['15', 't+2', '15(t+2)'] },
                { name: 'יצא אחריו', cells: ['45', 't', '45t'] },
              ]}
              mark={(row, col) => (col === 1 ? (row === 0 ? 'key' : 'accent') : undefined)}
            />
          </Reveal>
        </div>
      ),
    },
    {
      at: 'אז מה לוקחים מכאן?',
      title: 'לסיכום',
      steps: ['וכל שאלה היא טבלה', 'ממלאים שתי עמודות', 'במפגש הדרכים מצטברות', 'איחור והקדמה', 'בסוף פוסלים', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="הקשר" current={step === 1}>
              <Tex>{'d = v \\cdot t'}</Tex>
              <span className="vz-small">כל שאלה היא טבלה</span>
            </InfoCard>
            <InfoCard show={step >= 2} title="הטבלה" current={step === 2}>
              <span className="vz-small">2 עמודות מהנתונים, השלישית מהקשר; הנתון שנשאר ← משוואה</span>
            </InfoCard>
            <InfoCard show={step >= 3} title="מפגש · השגה" current={step === 3}>
              <span>
                <Tex>{'d_1 + d_2 = D'}</Tex>
              </span>
              <span>
                <Tex>{'d_1 = d_2'}</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 4} title="איחור · הקדמה" current={step === 4}>
              <span className="vz-small">זמן האיטי − זמן המהיר</span>
            </InfoCard>
          </Cards>
          <Tag show={step >= 5} tone="good">
            פוסלים עם נימוק ועונים במילים
          </Tag>
          <Tag show={step >= 6}>הבא: 7ב · שאלות אחוזים</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
