import { Cards, Chain, InfoCard, Ledger, Mistake, Question, Reveal, Rows, Split, Tag, TermBars, Tex, clamp01, easeOut, formatNumber } from '../kit';
import type { EpisodeVisuals, SceneView } from '../types';

/* 1ב · סדרה הנדסית וסדרה הנדסית אינסופית. Each scene starts on the caption sentence in `at`. */

/* ---------- Walking to the wall: 1 + ½ + ¼ + … → 2 ---------- */

const afterJumps = (k: number) => 2 - 2 * Math.pow(0.5, k);

function bezier(p0: number, p1: number, p2: number, t: number) {
  return (1 - t) * (1 - t) * p0 + 2 * (1 - t) * t * p1 + t * t * p2;
}

function HalvingWalk({ jumps }: { jumps: number }) {
  const x0 = 40;
  const x1 = 560;
  const y = 150;
  const X = (value: number) => x0 + (value / 2) * (x1 - x0);
  const whole = Math.floor(jumps);
  const part = easeOut(jumps - whole);
  const labels = ['1', '½', '¼', '⅛'];
  const arcs = [];
  let walker = { x: X(afterJumps(whole)), y };
  for (let k = 0; k < Math.ceil(jumps); k += 1) {
    const a = X(afterJumps(k));
    const b = X(afterJumps(k + 1));
    const lift = Math.max(10, 100 * Math.pow(0.62, k));
    const g = k < whole ? 1 : part;
    const cx = (a + b) / 2;
    const cy = y - lift * 2;
    if (k === whole) walker = { x: bezier(a, cx, b, g), y: bezier(y, cy, y, g) };
    arcs.push(
      <g key={k}>
        <path d={`M ${a} ${y} Q ${cx} ${cy} ${b} ${y}`} pathLength={1} className="vz-arc" style={{ strokeDasharray: `${g} 1`, stroke: 'var(--primary)', strokeWidth: 2 }} />
        {k < labels.length && g > 0.6 && (
          <text x={cx} y={y - lift - 10} className="vz-arc-label" textAnchor="middle">
            {labels[k]}
          </text>
        )}
      </g>,
    );
  }
  return (
    <svg className="vz-svg" viewBox="0 0 620 200" role="img" aria-label="הליכה לקיר: כל צעד חצי מהדרך שנשארה" direction="ltr">
      <line x1={x0 - 10} x2={x1} y1={y} y2={y} className="vz-axis" />
      <rect x={x1} y={y - 120} width={18} height={120} rx={3} className="vz-wall" />
      <text x={x1 + 9} y={y - 128} className="vz-label" textAnchor="middle">
        קיר
      </text>
      {[0, 1, 1.5, 2].map((value) => (
        <g key={value}>
          <line x1={X(value)} x2={X(value)} y1={y - 5} y2={y + 5} className="vz-axis" />
          <text x={X(value)} y={y + 26} className="vz-label" textAnchor="middle">
            {value === 1.5 ? '1.5' : value}
          </text>
        </g>
      ))}
      {arcs}
      <circle cx={walker.x} cy={walker.y} r={9} className="vz-dot" />
    </svg>
  );
}

/* ---------- The bouncing ball: 10 + 2·(6 + 3.6 + …) ---------- */

const RATIO = 0.6;
const DROP = 10;
const BOUNCES = 7;
interface Phase {
  h: number;
  start: number;
  dur: number;
  kind: 'drop' | 'bounce';
}

const phases = ((): Phase[] => {
  const list: Phase[] = [{ h: DROP, start: 0, dur: Math.sqrt(DROP), kind: 'drop' }];
  let start = list[0].dur;
  for (let k = 1; k <= BOUNCES; k += 1) {
    const h = DROP * Math.pow(RATIO, k);
    const dur = 2 * Math.sqrt(h);
    list.push({ h, start, dur, kind: 'bounce' });
    start += dur;
  }
  return list;
})();
const TOTAL = phases.at(-1)!.start + phases.at(-1)!.dur;

function heightAt(t: number): number {
  const phase = [...phases].reverse().find((candidate) => candidate.start <= t) ?? phases[0];
  const u = Math.min(t - phase.start, phase.dur);
  if (phase.kind === 'drop') return phase.h * (1 - Math.pow(u / phase.dur, 2));
  const half = phase.dur / 2;
  return phase.h * (1 - Math.pow((u - half) / half, 2));
}

function Bounce({ progress, twice }: { progress: number; twice: boolean }) {
  const x0 = 70;
  const x1 = 600;
  const base = 222;
  const scale = 19;
  const X = (t: number) => x0 + (t / TOTAL) * (x1 - x0);
  const Y = (h: number) => base - h * scale;
  const now = clamp01(progress) * TOTAL;

  const pieces: Array<{ up: boolean; d: string }> = [];
  for (const phase of phases) {
    if (phase.start > now) break;
    const halves = phase.kind === 'drop' ? [{ from: 0, to: phase.dur, up: false }] : [
      { from: 0, to: phase.dur / 2, up: true },
      { from: phase.dur / 2, to: phase.dur, up: false },
    ];
    for (const half of halves) {
      const a = phase.start + half.from;
      if (a > now) break;
      const b = Math.min(phase.start + half.to, now);
      const points = [];
      for (let i = 0; i <= 20; i += 1) {
        const t = a + ((b - a) * i) / 20;
        points.push(`${X(t).toFixed(1)},${Y(heightAt(t)).toFixed(1)}`);
      }
      pieces.push({ up: half.up, d: `M ${points.join(' L ')}` });
    }
  }

  const ballT = Math.min(now, TOTAL - 0.001);
  return (
    <svg className="vz-svg" viewBox="0 0 640 250" role="img" aria-label="כדור קופץ: נופל מ-10 מטר, וכל קפיצה מגיעה לשלוש-חמישיות מהקודמת" direction="ltr">
      {[10, 6, 3.6].map((h) => (
        <g key={h}>
          <line x1={x0} x2={x1} y1={Y(h)} y2={Y(h)} className="vz-grid" />
          <text x={x0 - 12} y={Y(h) + 8} className="vz-label" textAnchor="end" style={{ fontSize: 24 }}>
            {h}
          </text>
        </g>
      ))}
      <line x1={x0 - 4} x2={x1} y1={base} y2={base} className="vz-axis" />
      {pieces.map((piece, index) => (
        <path key={index} d={piece.d} className={piece.up ? 'vz-stroke-accent' : 'vz-stroke-primary'} style={{ strokeWidth: twice && piece.up ? 4 : 3, strokeLinecap: 'round' }} />
      ))}
      <circle cx={X(ballT)} cy={Y(heightAt(ballT)) - 9} r={9} className="vz-dot" />
      <g transform={`translate(${x1 - 250}, 20)`} style={{ fontSize: 24 }}>
        <rect width={22} height={6} y={-9} rx={3} className="vz-fill-primary" />
        <text x={30} y={0} className="vz-label" style={{ fontSize: 24 }}>
          ↓ למטה
        </text>
        <rect x={130} width={22} height={6} y={-9} rx={3} className="vz-fill-accent" />
        <text x={160} y={0} className="vz-label" style={{ fontSize: 24 }}>
          ↑ למעלה
        </text>
      </g>
    </svg>
  );
}

/* ---------- Which q converge ---------- */

function QLine({ showHalf, showTwo }: { showHalf: boolean; showTwo: boolean }) {
  const x0 = 40;
  const x1 = 600;
  const y = 70;
  const X = (q: number) => x0 + ((q + 2.5) / 5) * (x1 - x0);
  return (
    <svg className="vz-svg" viewBox="0 0 640 120" role="img" aria-label="ציר של q: הסכום קיים רק בין מינוס 1 ל-1, בלי אפס" direction="ltr">
      <rect x={X(-1)} y={y - 16} width={X(1) - X(-1)} height={32} rx={8} style={{ fill: 'var(--primary-soft)' }} />
      <text x={X(0)} y={y - 26} className="vz-arc-label" textAnchor="middle">
        |q| &lt; 1
      </text>
      <line x1={x0} x2={x1} y1={y} y2={y} className="vz-axis" />
      {[-2, -1, 0, 1, 2].map((q) => (
        <g key={q}>
          <line x1={X(q)} x2={X(q)} y1={y - 5} y2={y + 5} className="vz-axis" />
          <text x={X(q)} y={y + 30} className="vz-label" textAnchor="middle">
            {q < 0 ? `−${-q}` : q}
          </text>
        </g>
      ))}
      {[-1, 0, 1].map((q) => (
        <circle key={q} cx={X(q)} cy={y} r={6} style={{ fill: 'var(--surface)', stroke: 'var(--primary)', strokeWidth: 2 }} />
      ))}
      <g style={{ opacity: showHalf ? 1 : 0, transition: 'opacity 300ms' }}>
        <circle cx={X(0.5)} cy={y} r={8} className="vz-fill-good" />
        <text x={X(0.5)} y={y - 22} className="vz-label-strong" textAnchor="middle" style={{ fill: 'var(--green)' }}>
          ½ ✓
        </text>
      </g>
      <g style={{ opacity: showTwo ? 1 : 0, transition: 'opacity 300ms' }}>
        <circle cx={X(2)} cy={y} r={8} className="vz-fill-bad" />
        <text x={X(2)} y={y - 22} className="vz-label-strong" textAnchor="middle" style={{ fill: 'var(--red)' }}>
          2 ✗
        </text>
      </g>
    </svg>
  );
}

/* ---------- Scenes ---------- */

const visuals: EpisodeVisuals = {
  scenes: [
    {
      at: 'היום כופלים.',
      title: 'כופלים בכל צעד',
      steps: ['המנה בין כל איבר', 'למשל 3, 6, 12, 24'],
      render: ({ step, stepTime, reduced }: SceneView) => (
        <Split
          visual={
            step < 2 ? (
              <Chain link="\cdot q" boxes={[{ tex: 'a_1' }, { tex: 'a_2' }, { tex: 'a_3' }, { tex: 'a_4' }]} />
            ) : (
              <TermBars values={[3, 6, 12, 24]} ratio="×2" shown={reduced ? 4 : 4 * clamp01(stepTime / 2.6)} />
            )
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, node: <span>חשבונית: מוסיפים <Tex>d</Tex>. הנדסית: כופלים ב-<Tex>q</Tex></span> },
              { step: 1, tex: 'q = \\dfrac{a_{n+1}}{a_n}', tone: 'key' },
              { step: 2, tex: '3,\\ 6,\\ 12,\\ 24 \\;\\Rightarrow\\; q = 2' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'יש הגבלות?',
      title: 'שני תנאים',
      steps: ['האיבר הראשון לא אפס', 'אחרת אי אפשר לחלק'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard show={step >= 1} title="האיבר הראשון" tone="key">
              <span className="vz-big">
                <Tex>a_1 \neq 0</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 1} title="המנה" tone="key">
              <span className="vz-big">
                <Tex>q \neq 0</Tex>
              </span>
            </InfoCard>
          </Cards>
          <Reveal show={step >= 2}>
            <p className="vz-note">
              אחרת <Tex>{'\\dfrac{a_{n+1}}{a_n}'}</Tex> לא מוגדר, וההגדרה מתפרקת
            </p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'מה קורה לסדרה עבור ערכים שונים של q?',
      title: 'מה q עושה לסדרה',
      steps: ['אם q גדול מ-1', 'אם q בין 0 ל-1', 'אם q שווה 1', 'ואם q שלילי', 'וזה עוזר לבדוק את עצמך'],
      render: ({ step, stepTime, reduced }) => {
        const panels = [
          { q: 'q > 1', values: [2, 6, 18, 54], tex: '2,\\ 6,\\ 18,\\ 54', note: 'עולה, ומהר' },
          { q: '0 < q < 1', values: [16, 8, 4, 2, 1], tex: '16,\\ 8,\\ 4,\\ 2,\\ 1', note: 'יורדת לאפס' },
          { q: 'q = 1', values: [5, 5, 5, 5], tex: '5,\\ 5,\\ 5,\\ 5', note: 'קבועה' },
          { q: 'q < 0', values: [1, -2, 4, -8], tex: '1,\\ -2,\\ 4,\\ -8', note: 'הסימן מתחלף' },
        ];
        return (
          <div className="vz-center">
            <Cards columns={4}>
              {panels.map((panel, index) => {
                const reached = step >= index + 1;
                const isNow = step === index + 1;
                const grow = !reached ? 0 : isNow && !reduced ? panel.values.length * clamp01(stepTime / 2.2) : panel.values.length;
                return (
                  <InfoCard key={panel.q} title={<Tex>{panel.q}</Tex>} current={isNow || (index === 3 && step === 5)}>
                    <TermBars values={panel.values} shown={grow} compact tone={index === 3 ? (i) => (i % 2 ? 'bad' : 'primary') : undefined} />
                    <span className="vz-small" style={{ opacity: reached ? 1 : 0 }}>
                      <Tex>{panel.tex}</Tex>
                    </span>
                    <span style={{ opacity: reached ? 1 : 0.35 }}>{panel.note}</span>
                  </InfoCard>
                );
              })}
            </Cards>
            <Reveal show={step >= 5}>
              <Tag tone="warn">
                <Tex>q &lt; 0</Tex>: במקומות הזוגיים הסימן הפוך לזה של <Tex>a_1</Tex>
              </Tag>
            </Reveal>
          </div>
        );
      },
    },
    {
      at: 'הנוסחה לאיבר הכללי?',
      title: 'האיבר הכללי',
      steps: ['a-n שווה a-1 כפול q', 'אותו היגיון כמו בחשבונית'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger size="lg" step={step} lines={[{ step: 0, tex: step >= 1 ? 'a_n = a_1 \\cdot q^{\\,n-1}' : 'a_n = \\;?', tone: 'key' }]} />
          <Reveal show={step >= 2}>
            <Chain
              link="\cdot q"
              boxes={[{ tex: 'a_1', tone: 'key' }, { tex: 'a_2' }, { tex: 'a_3' }, { tex: '\\cdots', tone: 'muted' }, { tex: 'a_n', tone: 'key' }]}
              brace={{ text: 'n−1 צעדים, ובכל צעד כופלים ב-q' }}
            />
          </Reveal>
          <Reveal show={step >= 2}>
            <p className="vz-note">
              בחשבונית: <Tex>a_n = a_1 + (n-1)\,d</Tex>
            </p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'ואם נותנים לי שני איברים באמצע?',
      title: 'שני איברים באמצע',
      steps: ['מחלקים. האיבר במקום m', 'אם האיבר השני הוא 6', 'האיבר הראשון הוא 2'],
      render: ({ step }) => {
        const solved = step >= 3;
        const known = step >= 2;
        const values = ['2', '6', '18', '54', '162'];
        return (
          <div className="vz-center">
            <Chain
              link={known ? '\\cdot 3' : '\\cdot q'}
              boxes={values.map((value, index) => {
                const given = index === 1 || index === 4;
                return {
                  tex: given && known ? value : solved ? value : '?',
                  caption: `a${'₁₂₃₄₅'[index]}`,
                  tone: given && known ? 'key' : solved ? 'good' : 'muted',
                };
              })}
            />
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: '\\dfrac{a_m}{a_k} = q^{\\,m-k}', tone: 'key' },
                { step: 2, tex: '\\dfrac{a_5}{a_2} = \\dfrac{162}{6} = 27 = q^3 \\;\\Rightarrow\\; q = 3' },
                { step: 3, tex: 'a_1 = \\dfrac{a_2}{q} = \\dfrac{6}{3} = 2', tone: 'good' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'והסכום?',
      title: 'סכום של n איברים',
      steps: ['S-n שווה a-1 כפול סוגריים', 'זה תקף רק כש-q שונה מ-1', 'אם q שווה 1, הסכום פשוט'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger size="lg" step={step} lines={[{ step: 0, tex: step >= 1 ? 'S_n = \\dfrac{a_1\\,(q^{n} - 1)}{q - 1}' : 'S_n = \\;?', tone: 'key' }]} />
          <Tag show={step >= 2}>
            רק כש-<Tex>q \neq 1</Tex>
          </Tag>
          <Reveal show={step >= 3}>
            <p className="vz-note">
              <Tex>{'q = 1 \\;\\Rightarrow\\; S_n = n \\cdot a_1'}</Tex>
            </p>
          </Reveal>
        </div>
      ),
    },
    {
      at: 'מאיפה הנוסחה הזאת באה?',
      title: 'מאיפה הנוסחה באה',
      steps: ['כותבים את הסכום, ואז', 'כמעט כל האיברים מופיעים', 'מחסירים, ונשארים', 'משם מקבלים את הנוסחה', 'לא צריך לזכור את ההוכחה'],
      render: ({ step }) => {
        const matched = [2, 3, 4, 5];
        const state = (column: number, row: number): 'plain' | 'match' | 'gone' | 'key' => {
          if (matched.includes(column)) return step >= 3 ? 'gone' : step >= 2 ? 'match' : 'plain';
          if (step >= 5 && row === 1 && column === 6) return 'key';
          return 'plain';
        };
        return (
          <div className="vz-center">
            <Reveal show={step >= 1}>
              <Rows
                rows={[
                  ['S', '= a_1', '+ a_1q', '+ a_1q^2', '+ \\cdots', '+ a_1q^{n-1}', ''],
                  ['qS', '=', 'a_1q', '+ a_1q^2', '+ \\cdots', '+ a_1q^{n-1}', '+ a_1q^{n}'],
                ]}
                state={state}
              />
            </Reveal>
            <Ledger
              step={step}
              keep={2}
              lines={[
                { step: 3, tex: 'qS - S = a_1q^{n} - a_1' },
                { step: 4, tex: 'S\\,(q-1) = a_1\\,(q^{n}-1) \\;\\Rightarrow\\; S_n = \\dfrac{a_1(q^n-1)}{q-1}', tone: 'key' },
              ]}
            />
            <Tag show={step >= 5}>
              לכן בנוסחה יש <Tex>q^n</Tex> ולא <Tex>{'q^{n-1}'}</Tex>
            </Tag>
          </div>
        );
      },
    },
    {
      at: 'דוגמה: a-1 שווה 3, q שווה 2.',
      title: 'דוגמה: סכום שישה איברים',
      steps: ['סכום שישה איברים', 'כלומר 3 כפול 63', 'ובדיקה בראש'],
      render: ({ step, stepTime, reduced }) => (
        <Split
          visual={
            <TermBars
              values={[3, 6, 12, 24, 48, 96]}
              ratio="×2"
              shown={step < 3 ? 6 : reduced ? 6 : 6 * clamp01(stepTime / 4.5)}
              total={step >= 3 ? { label: 'סכום' } : undefined}
              tone={(index) => (step >= 3 && index < 6 * clamp01(stepTime / 4.5) - 0.5 ? 'good' : 'primary')}
            />
          }
        >
          <Ledger
            step={step}
            lines={[
              { step: 0, tex: 'a_1 = 3,\\quad q = 2' },
              { step: 1, tex: 'S_6 = \\dfrac{3\\,(2^6 - 1)}{2 - 1}' },
              { step: 2, tex: '= 3 \\cdot 63 = 189', tone: 'good' },
              { step: 3, node: <span>בדיקה: מחברים את העמודות ✓</span>, tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'גם פה יש טריק של',
      title: 'האיבר האמצעי',
      steps: ['ריבוע של כל איבר שווה', 'שאלה קלאסית', 'אז x ועוד 1 בריבוע', 'משמאל x בריבוע', 'ה-x בריבוע מתקזזים', 'אז x שווה 5'],
      render: ({ step }) => {
        const boxes =
          step >= 6
            ? [{ tex: '3', tone: 'good' as const }, { tex: '6', tone: 'good' as const }, { tex: '12', tone: 'good' as const }]
            : step >= 2
              ? [{ tex: 'x-2' }, { tex: 'x+1', tone: 'key' as const }, { tex: 'x+7' }]
              : [{ tex: 'a_{n-1}' }, { tex: 'a_n', tone: 'key' as const }, { tex: 'a_{n+1}' }];
        return (
          <div className="vz-center">
            <Chain link={step >= 6 ? '\\cdot 2' : undefined} boxes={boxes} />
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 1, tex: 'a_n^{\\,2} = a_{n-1} \\cdot a_{n+1}', tone: 'key' },
                { step: 3, tex: '(x+1)^2 = (x-2)(x+7)' },
                { step: 4, tex: 'x^2 + 2x + 1 = x^2 + 5x - 14' },
                { step: 5, tex: '\\cancel{x^2} + 2x + 1 = \\cancel{x^2} + 5x - 14 \\;\\Rightarrow\\; 3x = 15' },
                { step: 6, tex: 'x = 5', tone: 'good' },
              ]}
            />
          </div>
        );
      },
    },
    {
      at: 'ועוד שלוש תכונות',
      title: 'שלוש סדרות חדשות מתוך הישנה',
      steps: ['אחת: האיברים במקומות', 'שתיים: אם מעלים', 'שלוש: ההופכיים'],
      render: ({ step }) => (
        <div className="vz-center">
          <p className="vz-note">
            למשל מתוך <Tex>3,\ 6,\ 12,\ 24,\ 48</Tex>
          </p>
          <Cards columns={3}>
            <InfoCard show={step >= 1} current={step === 1} title="מקומות אי-זוגיים (או זוגיים)">
              <Tex>{'a_1,\\ a_3,\\ a_5,\\ \\dots'}</Tex>
              <Tex>{'q^2'}</Tex>
              <span className="vz-note">
                <Tex>3,\ 12,\ 48</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 2} current={step === 2} title="ריבועים">
              <Tex>{'a_1^2,\\ a_2^2,\\ a_3^2,\\ \\dots'}</Tex>
              <Tex>{'a_1^2,\\ \\ q^2'}</Tex>
              <span className="vz-note">
                <Tex>9,\ 36,\ 144</Tex>
              </span>
            </InfoCard>
            <InfoCard show={step >= 3} current={step === 3} title="הופכיים">
              <Tex>{'\\tfrac{1}{a_1},\\ \\tfrac{1}{a_2},\\ \\tfrac{1}{a_3},\\ \\dots'}</Tex>
              <Tex>{'\\tfrac{1}{q}'}</Tex>
              <span className="vz-note">
                <Tex>{'\\tfrac13,\\ \\tfrac16,\\ \\tfrac1{12}'}</Tex>
              </span>
            </InfoCard>
          </Cards>
        </div>
      ),
    },
    {
      at: 'ועכשיו הדבר שמבלבל אותי.',
      title: 'אינסוף צעדים, מרחק סופי',
      steps: ['איך סכום של אינסוף', 'תדמיין שאתה הולך לקיר', 'בצעד הראשון', 'בצעד השני', 'ואז רבע, ושמינית', 'אתה עושה אינסוף צעדים', 'הסכום מתקרב ל-2'],
      render: ({ step, stepTime, stepLength, reduced }) => {
        if (step < 2) {
          return <Question>איך סכום של אינסוף מספרים יוצא מספר סופי?</Question>;
        }
        const targets = [0, 0, 0, 1, 2, 4, 12, 12];
        const before = targets[step - 1] ?? 0;
        const target = targets[step];
        const span = step === 5 ? Math.min(2.2, stepLength * 0.9) : step === 6 ? Math.min(3.6, stepLength * 0.9) : 1.1;
        const jumps = reduced || step === 7 ? target : before + (target - before) * clamp01(stepTime / span);
        const series = ['0', '1', '1 + \\tfrac12', '1 + \\tfrac12 + \\tfrac14 + \\tfrac18', '1 + \\tfrac12 + \\tfrac14 + \\tfrac18 + \\cdots'];
        const seriesIndex = step <= 2 ? 0 : step === 3 ? 1 : step === 4 ? 2 : step === 5 ? 3 : 4;
        return (
          <div className="vz-center">
            <HalvingWalk jumps={jumps} />
            <p className="vz-big">
              <Tex>{`${series[seriesIndex]}${step >= 7 ? ' \\;\\to\\; 2' : ''}`}</Tex>
            </p>
            <p className="vz-note">
              עד עכשיו: <strong>{formatNumber(Math.round(afterJumps(jumps) * 10000) / 10000)}</strong> מטר
              {step >= 6 ? ' · אף פעם לא עוברים את הקיר' : ''}
            </p>
          </div>
        );
      },
    },
    {
      at: 'אז מתי זה עובד?',
      title: 'מתי יש סכום אינסופי',
      steps: ['כשהערך המוחלט של q קטן מ-1', 'אז האיברים הולכים לאפס', 'בדוגמה של הקיר', 'ואם q שווה 2?', 'בבגרות תמיד כותבים', 'על זה יש ניקוד'],
      render: ({ step }) => (
        <div className="vz-center">
          <QLine showHalf={step >= 3} showTwo={step >= 4} />
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 1, tex: '|q| < 1,\\quad q \\neq 0', tone: 'key' },
              { step: 2, tex: 'S = \\dfrac{a_1}{1 - q}', tone: 'key' },
              { step: 3, tex: '\\dfrac{1}{1 - \\frac12} = 2', tone: 'good' },
              { step: 4, tex: 'q = 2:\\ \\ 1 + 2 + 4 + \\cdots \\to \\infty', tone: 'bad' },
              { step: 5, node: <span>״הסדרה מתכנסת כי <Tex>|q| &lt; 1</Tex>״</span>, tone: 'key' },
            ]}
          />
          <Tag show={step >= 6} tone="good">
            על זה יש ניקוד
          </Tag>
        </div>
      ),
    },
    {
      at: 'שימוש חמוד: שבר עשרוני מחזורי.',
      title: 'שבר עשרוני מחזורי',
      steps: ['0.777 וכן הלאה', 'סדרה הנדסית עם איבר ראשון 0.7', 'הסכום: 0.7 חלקי 0.9'],
      render: ({ step }) => (
        <div className="vz-center">
          <Ledger
            size="lg"
            step={step}
            keep={4}
            lines={[
              { step: 0, tex: '0.\\overline{7} = \\;?' },
              { step: 1, tex: '0.777\\ldots = 0.7 + 0.07 + 0.007 + \\cdots' },
              { step: 2, tex: 'a_1 = 0.7,\\quad q = 0.1' },
              { step: 3, tex: 'S = \\dfrac{0.7}{1 - 0.1} = \\dfrac{0.7}{0.9} = \\dfrac{7}{9}', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'דוגמה ראשונה.',
      title: 'דוגמה 1: מוצאים את q',
      steps: ['סכום סדרה הנדסית אינסופית מתכנסת הוא 12', '8 חלקי 1 פחות q', 'אז 1 פחות q שווה', 'נכון, ושליש באמת', "סעיף ב'", 'זו סדרה הנדסית עם איבר ראשון 64', 'הסכום: 64 חלקי'],
      render: ({ step }) => (
        <div className="vz-center">
          <Reveal show={step >= 1}>
            <Tag>
              נתון: <Tex>{'S = 12,\\ \\ a_1 = 8'}</Tex>
            </Tag>
          </Reveal>
          <Ledger
            step={step}
            keep={4}
            lines={[
              { step: 2, tex: '\\dfrac{8}{1 - q} = 12' },
              { step: 3, tex: '1 - q = \\tfrac23 \\;\\Rightarrow\\; q = \\tfrac13' },
              { step: 4, tex: '-1 < \\tfrac13 < 1 \\;\\checkmark', tone: 'good' },
              { step: 5, node: <span>סעיף ב׳: כל איבר בריבוע</span> },
              { step: 6, tex: 'a_1 = 64,\\quad q = \\tfrac19' },
              { step: 7, tex: 'S = \\dfrac{64}{1 - \\frac19} = \\dfrac{64}{\\frac89} = 72', tone: 'good' },
            ]}
          />
        </div>
      ),
    },
    {
      at: 'דוגמה שנייה, אהובה מאוד',
      title: 'דוגמה 2: אי-זוגיים מול זוגיים',
      steps: ['האי-זוגיים מתחילים', 'הזוגיים מתחילים', 'שני הסכומים מחולקים', 'וזה שווה 3'],
      render: ({ step }) => (
        <Split
          visual={
            <TermBars
              values={[1, 0.6, 0.36, 0.216, 0.13]}
              labels={['a₁', 'a₁q', 'a₁q²', 'a₁q³', 'a₁q⁴']}
              names={['1', '2', '3', '4', '5']}
              tone={(index) => (index % 2 === 0 ? (step >= 1 ? 'primary' : 'muted') : step >= 2 ? 'accent' : 'muted')}
            />
          }
        >
          <Ledger
            step={step}
            keep={3}
            lines={[
              { step: 0, node: <span>סכום האי-זוגיים = 3 · סכום הזוגיים</span> },
              { step: 1, tex: 'a_1,\\ a_1q^2,\\ \\dots \\;\\Rightarrow\\; \\dfrac{a_1}{1-q^2}' },
              { step: 2, tex: 'a_1q,\\ a_1q^3,\\ \\dots \\;\\Rightarrow\\; \\dfrac{a_1q}{1-q^2}' },
              { step: 3, tex: '\\dfrac{a_1}{a_1q} = \\dfrac{1}{q}' },
              { step: 4, tex: '\\dfrac{1}{q} = 3 \\;\\Rightarrow\\; q = \\tfrac13', tone: 'good' },
            ]}
          />
        </Split>
      ),
    },
    {
      at: 'דוגמה שלישית, מהחיים',
      title: 'דוגמה 3: הכדור הקופץ',
      steps: ['כמה מטר הוא יעבור', '10 למטה. ואז 6 למעלה', 'בדיוק המלכודת', 'אז: 10 ועוד פעמיים', 'הסכום האינסופי הוא 6 חלקי 0.4', 'פעמיים 15 זה 30'],
      render: ({ step, stepTime, stepLength, reduced }) => {
        const progress = step < 2 ? 0 : step > 2 || reduced ? 1 : clamp01(stepTime / Math.min(6.5, stepLength * 0.95));
        return (
          <Split visual={<Bounce progress={progress} twice={step >= 3} />} ratio="visual">
            <Ledger
              step={step}
              keep={3}
              lines={[
                { step: 0, node: <span>נופל מ-10 מ׳; כל קפיצה: <Tex>{'\\tfrac35'}</Tex> מהגובה הקודם</span> },
                { step: 1, node: <span>כמה מטר עד שייעצר?</span> },
                { step: 3, node: <span>כל קפיצה נספרת פעמיים: למעלה ולמטה</span>, tone: 'bad' },
                { step: 4, tex: '10 + 2\\,(6 + 3.6 + \\cdots)' },
                { step: 5, tex: '6 + 3.6 + \\cdots = \\tfrac{6}{1 - 0.6} = 15' },
                { step: 6, tex: '10 + 2 \\cdot 15 = 40 \\text{ m}', tone: 'good' },
              ]}
            />
          </Split>
        );
      },
    },
    {
      at: 'הטעויות של תת-הפרק הזה?',
      title: 'ארבע טעויות נפוצות',
      steps: ['אחת: לכתוב q בחזקת n', 'שתיים: להשתמש בנוסחת', 'שלוש: עם q שלילי', 'ארבע: כשמוציאים שורש'],
      render: ({ step }) => (
        <Cards columns={2} stack>
          <Mistake show={step >= 1} current={step === 1} wrong="a_n = a_1 q^{\,n}" right="a_n = a_1 q^{\,n-1}" />
          <Mistake show={step >= 2} current={step === 2} wrong="S = \tfrac{a_1}{1-q}" right="|q| < 1" note="קודם בודקים שהסדרה מתכנסת" />
          <Mistake show={step >= 3} current={step === 3} wrong="(-2)^2 = -4" right="(-2)^2 = 4" />
          <Mistake show={step >= 4} current={step === 4} wrong="q^2 = 4 \Rightarrow q = 2" right="q = \pm 2" note="לפעמים פוסלים פתרון לפי הנתונים" />
        </Cards>
      ),
    },
    {
      at: 'הנדסית: כופלים ב-q.',
      title: 'לסיכום',
      steps: ['האיבר הכללי: a-1', 'סכום סופי:', 'סכום אינסופי:', 'ובתת-פרק הבא'],
      render: ({ step }) => (
        <div className="vz-center">
          <Cards columns={2}>
            <InfoCard title="המנה" current={step === 0}>
              <Tex>{'q = \\dfrac{a_{n+1}}{a_n}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 1} title="האיבר הכללי" current={step === 1}>
              <Tex>{'a_n = a_1 q^{\\,n-1}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 2} title="סכום סופי" current={step === 2}>
              <Tex>{'S_n = \\dfrac{a_1(q^n - 1)}{q - 1}'}</Tex>
            </InfoCard>
            <InfoCard show={step >= 3} title="סכום אינסופי" current={step === 3}>
              <Tex>{'S = \\dfrac{a_1}{1 - q},\\ \\ |q| < 1'}</Tex>
            </InfoCard>
          </Cards>
          <Tag show={step >= 4}>הבא: 1ג · כלל נסיגה</Tag>
        </div>
      ),
    },
  ],
};

export default visuals;
