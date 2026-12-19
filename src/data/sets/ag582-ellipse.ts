import type { Exercise, ExerciseSet, PlotDiagram } from './types';

/**
 * סט: אליפסה (שאלון 35582, שאלה 1 – גאומטריה אנליטית).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 */

const T = 'analytic-geometry';
const ELL = 'analytic-ellipse';

type Fn = PlotDiagram['functions'][number];

/** A y-range that gives the same scale on both axes (the plot area is 284×206 px), so the ellipse keeps its shape. */
function win(x0: number, x1: number, y0: number): Pick<PlotDiagram, 'xRange' | 'yRange'> {
  return { xRange: [x0, x1], yRange: [y0, y0 + ((x1 - x0) * 206) / 284] };
}

/** The two halves of x²/a2 + y²/b2 = 1 on [from, to] (default: the whole ellipse). */
function ell(a2: number, b2: number, from = -Math.sqrt(a2), to = Math.sqrt(a2)): Fn[] {
  const half = `sqrt(max(0, ${b2}*(1-x^2/${a2})))`;
  return [
    { expr: half, domain: [from, to] },
    { expr: `-${half}`, domain: [from, to] },
  ];
}

function pt(x: number, y: number, label?: string) {
  return { x, y, label };
}

const e1: Exercise = {
  id: 'age-1',
  level: 1,
  topicId: T,
  subtopicIds: [ELL, 'analytic-loci'],
  intro: String.raw`נתונות הנקודות $F_1(-5,0)$ ו-$F_2(5,0)$ (ראו שרטוט).`,
  diagram: { kind: 'plot', ...win(-18, 18, -13.05), functions: [], points: [pt(-5, 0, 'F₁(−5, 0)'), pt(5, 0, 'F₂(5, 0)')] },
  solutionDiagram: { kind: 'plot', ...win(-18, 18, -13.05), functions: ell(169, 144), points: [pt(-5, 0, 'F₁'), pt(5, 0, 'F₂'), pt(13, 0), pt(-13, 0), pt(0, 12), pt(0, -12)] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`המקום הגאומטרי של כל הנקודות שסכום מרחקיהן מ-$F_1$ ומ-$F_2$ הוא $26$ הוא אליפסה. מהי משוואתה?`,
      hints: [
        String.raw`לפי ההגדרה, $F_1$ ו-$F_2$ הם מוקדי האליפסה, וסכום המרחקים מהמוקדים הוא $2a$.`,
        String.raw`באליפסה $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ המוקדים הם $(\pm c,0)$, ומתקיים $b^2=a^2-c^2$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\dfrac{x^2}{169}+\dfrac{y^2}{25}=1$`, String.raw`$\dfrac{x^2}{676}+\dfrac{y^2}{651}=1$`, String.raw`$\dfrac{x^2}{169}+\dfrac{y^2}{144}=1$`, String.raw`$\dfrac{x^2}{144}+\dfrac{y^2}{169}=1$`],
        correct: 2,
      },
      short: String.raw`$2a=26\Rightarrow a=13$, $c=5$, $b^2=169-25=144$, ולכן $\dfrac{x^2}{169}+\dfrac{y^2}{144}=1$.`,
      full: [
        String.raw`אליפסה היא המקום הגאומטרי של הנקודות שסכום מרחקיהן משתי נקודות קבועות (המוקדים) הוא גודל קבוע, $2a$.`,
        String.raw`כאן $2a=26$, ולכן $a=13$ ו-$a^2=169$.`,
        String.raw`המוקדים הם $(\pm c,0)$, ולכן $c=5$.`,
        String.raw`$b^2=a^2-c^2=169-25=144$.`,
        String.raw`משוואת האליפסה: $\dfrac{x^2}{169}+\dfrac{y^2}{144}=1$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'age-2',
  level: 1,
  topicId: T,
  subtopicIds: [ELL],
  intro: String.raw`נתונה האליפסה $\dfrac{x^2}{289}+\dfrac{y^2}{64}=1$ (ראו שרטוט).`,
  diagram: { kind: 'plot', ...win(-22, 22, -15.95), functions: ell(289, 64) },
  solutionDiagram: { kind: 'plot', ...win(-22, 22, -15.95), functions: ell(289, 64), points: [pt(-15, 0, 'F₁(−15, 0)'), pt(15, 0, 'F₂(15, 0)')] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את המרחק בין שני מוקדי האליפסה.`,
      hints: [String.raw`המוקדים הם $(\pm c,0)$, כאשר $c^2=a^2-b^2$.`, String.raw`כאן $a^2=289$ ו-$b^2=64$. המרחק בין המוקדים הוא $2c$.`],
      check: { kind: 'numeric', answer: 30, verify: '2*sqrt(289-64)' },
      short: String.raw`$c^2=289-64=225$, $c=15$, והמרחק בין המוקדים הוא $2c=30$.`,
      full: [
        String.raw`מהמשוואה: $a^2=289$ ו-$b^2=64$.`,
        String.raw`$c^2=a^2-b^2=289-64=225$, ולכן $c=15$.`,
        String.raw`המוקדים הם $F_1(-15,0)$ ו-$F_2(15,0)$, והמרחק ביניהם הוא $2c=30$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'age-3',
  level: 1,
  topicId: T,
  subtopicIds: [ELL],
  intro: String.raw`נתונה האליפסה $9x^2+25y^2=900$ (בשרטוט מוצג חלק מהאליפסה).`,
  diagram: { kind: 'plot', ...win(-13, 13, -9.4), functions: [ell(100, 36, 2, 8.5)[0]] },
  solutionDiagram: { kind: 'plot', ...win(-13, 13, -9.4), functions: ell(100, 36), points: [pt(0, 6, '(0, 6)'), pt(0, -6, '(0, −6)'), pt(10, 0), pt(-10, 0)] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הציר הקטן של האליפסה.`,
      hints: [
        String.raw`הביאו את המשוואה לצורה הקנונית $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$: חלקו את שני האגפים ב-$900$.`,
        String.raw`אורך הציר הקטן הוא $2b$.`,
      ],
      check: { kind: 'numeric', answer: 12, verify: '2*sqrt(900/25)' },
      short: String.raw`$\dfrac{x^2}{100}+\dfrac{y^2}{36}=1$, ולכן $b=6$ ואורך הציר הקטן הוא $2b=12$.`,
      full: [
        String.raw`מחלקים את המשוואה ב-$900$: $\dfrac{9x^2}{900}+\dfrac{25y^2}{900}=1$, כלומר $\dfrac{x^2}{100}+\dfrac{y^2}{36}=1$.`,
        String.raw`$a^2=100$ ו-$b^2=36$, ולכן $a=10$ ו-$b=6$.`,
        String.raw`הציר הקטן מחבר את הקודקודים $(0,6)$ ו-$(0,-6)$, ואורכו $2b=12$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'age-4',
  level: 1,
  topicId: T,
  subtopicIds: [ELL, 'analytic-lines'],
  intro: String.raw`נתונים האליפסה $\dfrac{x^2}{8}+\dfrac{y^2}{2}=1$ (ראו שרטוט) והישר $y=x+3$.`,
  diagram: { kind: 'plot', ...win(-5, 5, -3.6), functions: ell(8, 2) },
  solutionDiagram: { kind: 'plot', ...win(-5, 5, -3.6), functions: [...ell(8, 2), { expr: 'x+3', domain: [-5, 0.6] }], points: [pt(-2, 1, '(−2, 1)'), pt(-2.8, 0.2)] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כמה נקודות משותפות יש לישר ולאליפסה?`,
      hints: [
        String.raw`הציבו $y=x+3$ במשוואת האליפסה וקבלו משוואה ריבועית ב-$x$.`,
        String.raw`מספר הנקודות המשותפות נקבע לפי סימן הדיסקרימיננטה: $\Delta>0$ שתי נקודות, $\Delta=0$ נקודה אחת (משיק), $\Delta<0$ אין נקודות.`,
      ],
      check: { kind: 'choice', options: ['אין נקודות משותפות', 'נקודה אחת (הישר משיק לאליפסה)', 'שתי נקודות'], correct: 2 },
      short: String.raw`ההצבה נותנת $5x^2+24x+28=0$ עם $\Delta=576-560=16>0$, ולכן יש שתי נקודות משותפות.`,
      full: [
        String.raw`כופלים את משוואת האליפסה ב-$8$: $x^2+4y^2=8$.`,
        String.raw`מציבים $y=x+3$: $x^2+4(x+3)^2=8$, כלומר $x^2+4x^2+24x+36=8$.`,
        String.raw`מקבלים $5x^2+24x+28=0$.`,
        String.raw`$\Delta=24^2-4\cdot 5\cdot 28=576-560=16>0$.`,
        String.raw`הדיסקרימיננטה חיובית, ולכן הישר חותך את האליפסה בשתי נקודות.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'age-5',
  level: 2,
  topicId: T,
  subtopicIds: [ELL, 'analytic-loci'],
  intro: String.raw`מוקדי אליפסה קנונית הם $F_1(-7,0)$ ו-$F_2(7,0)$, ואורך הציר הקטן שלה הוא $48$ (ראו שרטוט). הנקודה $P$ נמצאת על האליפסה, ומרחקה מהמוקד $F_1$ הוא $20$.`,
  diagram: { kind: 'plot', ...win(-36, 36, -26.1), functions: [], points: [pt(-7, 0, 'F₁'), pt(7, 0, 'F₂')] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-36, 36, -26.1),
    functions: [...ell(625, 576), { expr: '16.8/(-10.857)*(x+7)', domain: [-17.857, -7], dashed: true }, { expr: '16.8/(-24.857)*(x-7)', domain: [-17.857, 7], dashed: true }],
    points: [pt(-7, 0, 'F₁'), pt(7, 0, 'F₂'), pt(-17.857, 16.8, 'P')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$ (מחצית אורך הציר הגדול).`,
      hints: [String.raw`אורך הציר הקטן הוא $2b$, והמוקדים הם $(\pm c,0)$.`, String.raw`$a^2=b^2+c^2$, כאשר $b=24$ ו-$c=7$.`],
      check: { kind: 'numeric', answer: 25, verify: 'sqrt((48/2)^2+7^2)' },
      short: String.raw`$b=24$, $c=7$, ולכן $a=\sqrt{24^2+7^2}=25$.`,
      full: [
        String.raw`אורך הציר הקטן הוא $2b=48$, ולכן $b=24$.`,
        String.raw`המוקדים הם $(\pm 7,0)$, ולכן $c=7$.`,
        String.raw`$a^2=b^2+c^2=576+49=625$, ולכן $a=25$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את מרחק הנקודה $P$ מהמוקד $F_2$.`,
      hints: [String.raw`היעזרו בהגדרת האליפסה כמקום גאומטרי.`, String.raw`לכל נקודה על האליפסה: $PF_1+PF_2=2a$.`],
      check: { kind: 'numeric', answer: 30, verify: '2*sqrt((48/2)^2+7^2)-20' },
      short: String.raw`$PF_1+PF_2=2a=50$, ולכן $PF_2=50-20=30$.`,
      full: [
        String.raw`סכום המרחקים של כל נקודה על האליפסה משני המוקדים הוא $2a=50$.`,
        String.raw`$PF_1+PF_2=50$ ו-$PF_1=20$.`,
        String.raw`$PF_2=50-20=30$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את היקף המשולש $PF_1F_2$.`,
      hints: [String.raw`שתיים מצלעות המשולש הן $PF_1$ ו-$PF_2$. מהי הצלע השלישית?`, String.raw`$F_1F_2=2c$.`],
      check: { kind: 'numeric', answer: 64, verify: '2*sqrt(24^2+7^2)+2*7' },
      short: String.raw`ההיקף הוא $PF_1+PF_2+F_1F_2=2a+2c=50+14=64$.`,
      full: [
        String.raw`$PF_1+PF_2=2a=50$.`,
        String.raw`$F_1F_2=2c=14$.`,
        String.raw`היקף המשולש: $50+14=64$. (ההיקף אינו תלוי במקום הנקודה $P$ על האליפסה.)`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'age-6',
  level: 2,
  topicId: T,
  subtopicIds: [ELL],
  intro: String.raw`האליפסה $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ עוברת דרך הנקודות $A(2,3)$ ו-$B(6,1)$ (בשרטוט מוצג חלק מהאליפסה).`,
  diagram: { kind: 'plot', ...win(-9, 9, -6.5), functions: [ell(40, 10, 1.2, 6.15)[0]], points: [pt(2, 3, 'A(2, 3)'), pt(6, 1, 'B(6, 1)')] },
  solutionDiagram: { kind: 'plot', ...win(-9, 9, -6.5), functions: ell(40, 10), points: [pt(2, 3, 'A'), pt(6, 1, 'B'), pt(6.325, 0), pt(-6.325, 0)] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a^2$.`,
      hints: [
        String.raw`הציבו כל אחת מהנקודות במשוואת האליפסה. מתקבלות שתי משוואות.`,
        String.raw`סמנו $u=\dfrac{1}{a^2}$ ו-$v=\dfrac{1}{b^2}$. מקבלים $4u+9v=1$ ו-$36u+v=1$.`,
      ],
      check: { kind: 'numeric', answer: 40, verify: '1/((1*1-9*1)/(4*1-9*36))' },
      short: String.raw`מ-$4u+9v=1$ ו-$36u+v=1$ מקבלים $u=\dfrac1{40}$, כלומר $a^2=40$.`,
      full: [
        String.raw`הצבת $A(2,3)$: $\dfrac{4}{a^2}+\dfrac{9}{b^2}=1$. הצבת $B(6,1)$: $\dfrac{36}{a^2}+\dfrac{1}{b^2}=1$.`,
        String.raw`מסמנים $u=\dfrac1{a^2}$, $v=\dfrac1{b^2}$: $4u+9v=1$ ו-$36u+v=1$.`,
        String.raw`כופלים את המשוואה הראשונה ב-$9$: $36u+81v=9$. מחסרים את השנייה: $80v=8$, ולכן $v=\dfrac1{10}$.`,
        String.raw`$36u=1-\dfrac1{10}=\dfrac9{10}$, ולכן $u=\dfrac1{40}$ ו-$a^2=40$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $b^2$.`,
      hints: [String.raw`הציבו את $a^2$ שמצאתם באחת מהמשוואות.`],
      check: { kind: 'numeric', answer: 10, verify: '1/((4*1-1*36)/(4*1-9*36))' },
      short: String.raw`$\dfrac{36}{40}+\dfrac1{b^2}=1$, ולכן $b^2=10$. האליפסה: $\dfrac{x^2}{40}+\dfrac{y^2}{10}=1$.`,
      full: [
        String.raw`מציבים $a^2=40$ במשוואה של $B$: $\dfrac{36}{40}+\dfrac{1}{b^2}=1$.`,
        String.raw`$\dfrac1{b^2}=\dfrac1{10}$, ולכן $b^2=10$.`,
        String.raw`בדיקה בנקודה $A$: $\dfrac{4}{40}+\dfrac{9}{10}=0.1+0.9=1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הציר הגדול של האליפסה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`אורך הציר הגדול הוא $2a$.`],
      check: { kind: 'numeric', answer: 12.6491106, tol: 0.01, verify: '2*sqrt(1/((1-9)/(4-9*36)))' },
      short: String.raw`$2a=2\sqrt{40}=4\sqrt{10}\approx 12.65$.`,
      full: [String.raw`$a^2=40$, ולכן $a=\sqrt{40}=2\sqrt{10}$.`, String.raw`אורך הציר הגדול: $2a=4\sqrt{10}\approx 12.65$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'age-7',
  level: 2,
  topicId: T,
  subtopicIds: [ELL, 'analytic-lines', 'analytic-distance-division'],
  intro: String.raw`הישר $y=-\dfrac12x+3$ חותך את האליפסה $\dfrac{x^2}{20}+\dfrac{y^2}{5}=1$ בנקודות $A$ ו-$B$, כאשר $x_A>x_B$. $O$ ראשית הצירים. (בשרטוט מוצגים האליפסה וחלק מהישר.)`,
  diagram: { kind: 'plot', ...win(-6, 6, -4.35), functions: [...ell(20, 5), { expr: '-0.5*x+3', domain: [-2.5, 1.3] }] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-6, 6, -4.35),
    functions: [...ell(20, 5), { expr: '-0.5*x+3', domain: [-2.5, 6] }, { expr: '0.25*x', domain: [0, 4], dashed: true }, { expr: 'x', domain: [0, 2], dashed: true }],
    points: [pt(4, 1, 'A(4, 1)'), pt(2, 2, 'B(2, 2)'), pt(0, 0, 'O')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $A$.`,
      hints: [String.raw`כפלו את משוואת האליפסה ב-$20$ והציבו בה את $y$ מהישר.`, String.raw`מתקבל $x^2+(6-x)^2=20$. פתרו ובחרו את הפתרון הגדול.`],
      check: { kind: 'numeric', answer: 4, verify: 'root("x^2+4*(3-x/2)^2-20", 3, 6)' },
      short: String.raw`ההצבה נותנת $x^2-6x+8=0$, כלומר $x=2$ או $x=4$. לכן $x_A=4$.`,
      full: [
        String.raw`משוואת האליפסה: $x^2+4y^2=20$.`,
        String.raw`מציבים $y=3-\dfrac x2$: $x^2+4\left(3-\dfrac x2\right)^2=20$, כלומר $x^2+(6-x)^2=20$.`,
        String.raw`$2x^2-12x+36=20$, ולכן $x^2-6x+8=0$.`,
        String.raw`$x=2$ או $x=4$. נתון $x_A>x_B$, ולכן $x_A=4$ ו-$A(4,1)$, $B(2,2)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך המיתר $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו את שיעורי $A$ ו-$B$ בעזרת משוואת הישר.`, String.raw`$d=\sqrt{(x_A-x_B)^2+(y_A-y_B)^2}$.`],
      check: { kind: 'numeric', answer: 2.236067977, tol: 0.01, verify: 'sqrt(1+(1/2)^2)*(root("x^2+4*(3-x/2)^2-20", 3, 6)-root("x^2+4*(3-x/2)^2-20", 0, 3))' },
      short: String.raw`$A(4,1)$, $B(2,2)$, ולכן $AB=\sqrt{2^2+1^2}=\sqrt5\approx 2.24$.`,
      full: [
        String.raw`$y_A=-\dfrac12\cdot 4+3=1$ ו-$y_B=-\dfrac12\cdot 2+3=2$.`,
        String.raw`$AB=\sqrt{(4-2)^2+(1-2)^2}=\sqrt{4+1}=\sqrt5\approx 2.24$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש $OAB$.`,
      hints: [String.raw`הגובה לצלע $AB$ הוא מרחק הראשית מהישר $AB$.`, String.raw`הישר: $x+2y-6=0$. מרחק הראשית ממנו: $\dfrac{|-6|}{\sqrt{1^2+2^2}}$.`],
      check: { kind: 'numeric', answer: 3, verify: '0.5*sqrt((4-2)^2+(1-2)^2)*abs(0+2*0-6)/sqrt(1^2+2^2)' },
      short: String.raw`$h=\dfrac{6}{\sqrt5}$, ולכן $S=\dfrac12\cdot\sqrt5\cdot\dfrac6{\sqrt5}=3$.`,
      full: [
        String.raw`כותבים את הישר בצורה כללית: $x+2y-6=0$.`,
        String.raw`מרחק הראשית מהישר: $h=\dfrac{|0+2\cdot 0-6|}{\sqrt{1^2+2^2}}=\dfrac{6}{\sqrt5}$.`,
        String.raw`$S_{OAB}=\dfrac12\cdot AB\cdot h=\dfrac12\cdot\sqrt5\cdot\dfrac{6}{\sqrt5}=3$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'age-8',
  level: 2,
  topicId: T,
  subtopicIds: [ELL, 'analytic-lines'],
  intro: String.raw`נתונים האליפסה $\dfrac{x^2}{16}+\dfrac{y^2}{9}=1$ (ראו שרטוט) והישר $y=x+k$ ($k$ פרמטר).`,
  diagram: { kind: 'plot', ...win(-8, 8, -5.8), functions: ell(16, 9) },
  solutionDiagram: {
    kind: 'plot',
    ...win(-8, 8, -5.8),
    functions: [...ell(16, 9), { expr: 'x+5', domain: [-8, 0.8] }, { expr: 'x-5', domain: [-0.8, 8], dashed: true }],
    points: [pt(-3.2, 1.8, '(−3.2, 1.8)')],
    labels: [{ at: [-5.6, 4.6], text: 'k = 5' }, { at: [6.2, -1.6], text: 'k = −5' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הערך החיובי של $k$ שעבורו הישר משיק לאליפסה.`,
      hints: [
        String.raw`הציבו $y=x+k$ במשוואת האליפסה $9x^2+16y^2=144$ וקבלו משוואה ריבועית ב-$x$.`,
        String.raw`הישר משיק כאשר למשוואה פתרון יחיד, כלומר $\Delta=0$.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: 'sqrt(1^2*16+9)' },
      short: String.raw`$25x^2+32kx+16k^2-144=0$, $\Delta=14400-576k^2=0$, ולכן $k^2=25$ ו-$k=5$.`,
      full: [
        String.raw`כופלים את משוואת האליפסה ב-$144$: $9x^2+16y^2=144$.`,
        String.raw`מציבים $y=x+k$: $9x^2+16(x^2+2kx+k^2)=144$, כלומר $25x^2+32kx+16k^2-144=0$.`,
        String.raw`$\Delta=(32k)^2-4\cdot 25\cdot(16k^2-144)=1024k^2-1600k^2+14400=14400-576k^2$.`,
        String.raw`תנאי ההשקה: $\Delta=0$, כלומר $k^2=25$ ו-$k=\pm5$. הערך החיובי: $k=5$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`עבור הערך של $k$ שמצאתם בסעיף א, מצאו את שיעור ה-$x$ של נקודת ההשקה.`,
      hints: [String.raw`כאשר $\Delta=0$, הפתרון היחיד של $Ax^2+Bx+C=0$ הוא $x=-\dfrac{B}{2A}$.`],
      check: { kind: 'numeric', answer: -3.2, verify: '-32*sqrt(1^2*16+9)/(2*25)' },
      short: String.raw`$x=-\dfrac{32k}{50}=-\dfrac{160}{50}=-3.2$ (נקודת ההשקה $(-3.2,\ 1.8)$).`,
      full: [
        String.raw`עבור $k=5$ המשוואה היא $25x^2+160x+256=0$, כלומר $(5x+16)^2=0$.`,
        String.raw`$x=-\dfrac{16}{5}=-3.2$.`,
        String.raw`$y=x+5=1.8$, ולכן נקודת ההשקה היא $(-3.2,\ 1.8)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור אילו ערכי $k$ אין לישר ולאליפסה נקודות משותפות?`,
      hints: [String.raw`אין נקודות משותפות כאשר $\Delta<0$.`, String.raw`פתרו את אי-השוויון $14400-576k^2<0$.`],
      check: { kind: 'choice', options: [String.raw`$-5<k<5$`, String.raw`$k>5$ או $k<-5$`, String.raw`$k>5$ בלבד`, String.raw`$k=5$ או $k=-5$`], correct: 1 },
      short: String.raw`$\Delta<0\iff k^2>25$, כלומר $k>5$ או $k<-5$.`,
      full: [
        String.raw`אין נקודות משותפות כאשר למשוואה הריבועית אין פתרון: $\Delta<0$.`,
        String.raw`$14400-576k^2<0\ \Rightarrow\ k^2>25$.`,
        String.raw`לכן $k>5$ או $k<-5$. (עבור $-5<k<5$ הישר חותך את האליפסה בשתי נקודות.)`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'age-9',
  level: 3,
  topicId: T,
  subtopicIds: [ELL, 'analytic-loci', 'analytic-lines', 'analytic-distance-division'],
  intro: String.raw`מוקדי אליפסה קנונית $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ הם $F_1(-3,0)$ ו-$F_2(3,0)$. הנקודה $P(3,\ 3.2)$ נמצאת על האליפסה (ראו שרטוט). הישר $PF_1$ חותך את האליפסה בנקודה נוספת $Q$.`,
  diagram: { kind: 'plot', ...win(-7, 7, -5.07), functions: [], points: [pt(-3, 0, 'F₁'), pt(3, 0, 'F₂'), pt(3, 3.2, 'P(3, 3.2)')] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-7, 7, -5.07),
    functions: [...ell(25, 16), { expr: '8/15*(x+3)', domain: [-63 / 13, 3] }, { expr: '(64/65)/(3+63/13)*(x-3)', domain: [-63 / 13, 3], dashed: true }],
    points: [pt(-3, 0, 'F₁'), pt(3, 0, 'F₂'), pt(3, 3.2, 'P'), pt(-63 / 13, -64 / 65, 'Q')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את המרחק $PF_1$.`,
      hints: [String.raw`נוסחת המרחק בין שתי נקודות.`, String.raw`$PF_1=\sqrt{(3+3)^2+3.2^2}$.`],
      check: { kind: 'numeric', answer: 6.8, verify: 'sqrt((3+3)^2+3.2^2)' },
      short: String.raw`$PF_1=\sqrt{36+10.24}=\sqrt{46.24}=6.8$.`,
      full: [String.raw`$PF_1=\sqrt{(3-(-3))^2+(3.2-0)^2}=\sqrt{36+10.24}=\sqrt{46.24}=6.8$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`לכל נקודה על האליפסה סכום המרחקים מהמוקדים הוא $2a$.`, String.raw`שימו לב ש-$PF_2$ מאונך לציר ה-$x$, ולכן $PF_2=3.2$.`],
      check: { kind: 'numeric', answer: 5, verify: '(sqrt(6^2+3.2^2)+3.2)/2' },
      short: String.raw`$PF_2=3.2$, ולכן $2a=6.8+3.2=10$ ו-$a=5$.`,
      full: [
        String.raw`לנקודות $P(3,\ 3.2)$ ו-$F_2(3,0)$ אותו שיעור $x$, ולכן $PF_2=3.2$.`,
        String.raw`לפי הגדרת האליפסה: $2a=PF_1+PF_2=6.8+3.2=10$.`,
        String.raw`$a=5$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $b^2$, וכתבו את משוואת האליפסה.`,
      hints: [String.raw`$b^2=a^2-c^2$, כאשר $c=3$.`],
      check: { kind: 'numeric', answer: 16, verify: '((sqrt(6^2+3.2^2)+3.2)/2)^2-3^2' },
      short: String.raw`$b^2=25-9=16$, והאליפסה היא $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$.`,
      full: [
        String.raw`המוקדים הם $(\pm3,0)$, ולכן $c=3$.`,
        String.raw`$b^2=a^2-c^2=25-9=16$.`,
        String.raw`משוואת האליפסה: $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$. בדיקה בנקודה $P$: $\dfrac{9}{25}+\dfrac{10.24}{16}=0.36+0.64=1$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את היקף המשולש $PQF_2$.`,
      hints: [
        String.raw`אין צורך למצוא את $Q$. המוקד $F_1$ נמצא על הצלע $PQ$.`,
        String.raw`$PQ=PF_1+F_1Q$. קבצו את הצלעות לזוגות: $(PF_1+PF_2)+(QF_1+QF_2)$.`,
      ],
      check: { kind: 'numeric', answer: 20, verify: '2*(sqrt(6^2+3.2^2)+3.2)' },
      short: String.raw`ההיקף הוא $(PF_1+PF_2)+(QF_1+QF_2)=2a+2a=4a=20$.`,
      full: [
        String.raw`$F_1$ נמצא על הקטע $PQ$, ולכן $PQ=PF_1+F_1Q$.`,
        String.raw`היקף המשולש: $PQ+QF_2+F_2P=(PF_1+PF_2)+(QF_1+QF_2)$.`,
        String.raw`$P$ ו-$Q$ על האליפסה, ולכן כל אחד מהסכומים שווה ל-$2a=10$.`,
        String.raw`ההיקף: $10+10=20$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את מרחק המוקד $F_2$ מהישר $PF_1$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`מצאו את משוואת הישר $PF_1$: שיפועו $\dfrac{3.2}{6}=\dfrac{8}{15}$.`,
        String.raw`הישר: $8x-15y+24=0$. היעזרו בנוסחת מרחק נקודה מישר.`,
      ],
      check: { kind: 'numeric', answer: 2.823529412, tol: 0.01, verify: 'abs(8*3-15*0+24)/sqrt(8^2+15^2)' },
      short: String.raw`הישר $PF_1$: $8x-15y+24=0$, ולכן $d=\dfrac{|24+24|}{17}=\dfrac{48}{17}\approx 2.82$.`,
      full: [
        String.raw`שיפוע $PF_1$: $m=\dfrac{3.2-0}{3-(-3)}=\dfrac{8}{15}$.`,
        String.raw`משוואת הישר: $y=\dfrac{8}{15}(x+3)$, כלומר $8x-15y+24=0$.`,
        String.raw`$d=\dfrac{|8\cdot 3-15\cdot 0+24|}{\sqrt{8^2+15^2}}=\dfrac{48}{17}\approx 2.82$.`,
        String.raw`בדיקה דרך שטח המשולש $PF_1F_2$: $\dfrac12\cdot 6\cdot 3.2=9.6$ וגם $\dfrac12\cdot 6.8\cdot\dfrac{48}{17}=9.6$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'age-10',
  level: 3,
  topicId: T,
  subtopicIds: [ELL, 'analytic-lines'],
  intro: String.raw`הישר $y=x+4$ משיק לאליפסה $x^2+3y^2=t$ ($t>0$ פרמטר) בנקודה $T$. מוקדי האליפסה הם $F_1$ ו-$F_2$ ($F_2$ המוקד הימני). בשרטוט מוצג הישר.`,
  diagram: { kind: 'plot', ...win(-7, 5, -4.35), functions: [{ expr: 'x+4', domain: [-7, 0.3] }], labels: [{ at: [-1.6, 3.9], text: 'y = x + 4' }] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-7, 5, -4.35),
    functions: [...ell(12, 4), { expr: 'x+4', domain: [-7, 0.3] }],
    points: [pt(-3, 1, 'T(−3, 1)'), pt(-2.828, 0, 'F₁'), pt(2.828, 0, 'F₂')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $t$.`,
      hints: [String.raw`הציבו $y=x+4$ במשוואת האליפסה.`, String.raw`מתקבל $4x^2+24x+48-t=0$. הישר משיק, ולכן $\Delta=0$.`],
      check: { kind: 'numeric', answer: 12, verify: '48-24^2/(4*4)' },
      short: String.raw`$4x^2+24x+48-t=0$, $\Delta=576-16(48-t)=0$, ולכן $t=12$.`,
      full: [
        String.raw`מציבים $y=x+4$: $x^2+3(x+4)^2=t$, כלומר $x^2+3x^2+24x+48=t$.`,
        String.raw`$4x^2+24x+48-t=0$.`,
        String.raw`הישר משיק לאליפסה, ולכן $\Delta=0$: $24^2-4\cdot 4\cdot(48-t)=0$.`,
        String.raw`$48-t=36$, ולכן $t=12$. האליפסה: $x^2+3y^2=12$, כלומר $\dfrac{x^2}{12}+\dfrac{y^2}{4}=1$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת ההשקה $T$.`,
      hints: [String.raw`כאשר $\Delta=0$, הפתרון היחיד של המשוואה הוא $x=-\dfrac{B}{2A}$.`],
      check: { kind: 'numeric', answer: -3, verify: '-24/(2*4)' },
      short: String.raw`$4x^2+24x+36=0\Rightarrow(x+3)^2=0$, ולכן $x_T=-3$ ו-$T(-3,1)$.`,
      full: [String.raw`עבור $t=12$: $4x^2+24x+36=0$, כלומר $(x+3)^2=0$.`, String.raw`$x_T=-3$ ו-$y_T=-3+4=1$. נקודת ההשקה: $T(-3,1)$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את מרחק המוקד $F_2$ מהמשיק. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`כתבו את האליפסה בצורה קנונית ומצאו את $c$: $c^2=a^2-b^2$.`,
        String.raw`$F_2(2\sqrt2,0)$. המשיק: $x-y+4=0$. היעזרו בנוסחת מרחק נקודה מישר.`,
      ],
      check: { kind: 'numeric', answer: 4.828427125, tol: 0.01, verify: 'abs(sqrt(12-12/3)-0+4)/sqrt(1^2+1^2)' },
      short: String.raw`$c^2=12-4=8$, $F_2(2\sqrt2,0)$, ולכן $d=\dfrac{2\sqrt2+4}{\sqrt2}=2+2\sqrt2\approx 4.83$.`,
      full: [
        String.raw`$\dfrac{x^2}{12}+\dfrac{y^2}{4}=1$, ולכן $a^2=12$, $b^2=4$ ו-$c^2=12-4=8$, כלומר $c=2\sqrt2$.`,
        String.raw`המוקדים: $F_1(-2\sqrt2,0)$ ו-$F_2(2\sqrt2,0)$.`,
        String.raw`המשיק בצורה כללית: $x-y+4=0$.`,
        String.raw`$d_2=\dfrac{|2\sqrt2-0+4|}{\sqrt{1^2+1^2}}=\dfrac{2\sqrt2+4}{\sqrt2}=2+2\sqrt2\approx 4.83$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את מכפלת המרחקים של שני המוקדים מהמשיק.`,
      hints: [String.raw`חשבו את מרחק $F_1(-2\sqrt2,0)$ מהמשיק באותה דרך.`, String.raw`$d_1=\dfrac{4-2\sqrt2}{\sqrt2}$. כפלו ב-$d_2$ והיעזרו בנוסחת הכפל המקוצר $(p-q)(p+q)=p^2-q^2$.`],
      check: { kind: 'numeric', answer: 4, verify: '(abs(-sqrt(12-12/3)+4)/sqrt(2))*(abs(sqrt(12-12/3)+4)/sqrt(2))' },
      short: String.raw`$d_1\cdot d_2=\dfrac{(4-2\sqrt2)(4+2\sqrt2)}{2}=\dfrac{16-8}{2}=4$ (שווה ל-$b^2$).`,
      full: [
        String.raw`$d_1=\dfrac{|-2\sqrt2+4|}{\sqrt2}=\dfrac{4-2\sqrt2}{\sqrt2}$ (הביטוי חיובי כי $4>2\sqrt2$).`,
        String.raw`$d_1\cdot d_2=\dfrac{(4-2\sqrt2)(4+2\sqrt2)}{\sqrt2\cdot\sqrt2}=\dfrac{16-8}{2}=4$.`,
        String.raw`המכפלה שווה ל-$b^2=4$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'age-11',
  level: 3,
  topicId: T,
  subtopicIds: [ELL, 'analytic-loci', 'analytic-lines', 'analytic-distance-division'],
  intro: String.raw`מוקדי אליפסה קנונית $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ הם $F_1(-5,0)$ ו-$F_2(5,0)$. הנקודה $P(3,4)$ נמצאת על האליפסה (ראו שרטוט).`,
  diagram: { kind: 'plot', ...win(-9, 9, -5.5), functions: [], points: [pt(-5, 0, 'F₁'), pt(5, 0, 'F₂'), pt(3, 4, 'P(3, 4)')] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-9, 17, -7),
    functions: [...ell(45, 20), { expr: '5-x/3', domain: [-6, 16.5] }, { expr: '0.5*(x+5)', domain: [-5, 3], dashed: true }, { expr: '-2*(x-5)', domain: [3, 5], dashed: true }],
    points: [pt(-5, 0, 'F₁'), pt(5, 0, 'F₂'), pt(3, 4, 'P'), pt(15, 0, 'D'), pt(0, 5, 'E')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $PF_1\perp PF_2$.`,
      hints: [String.raw`חשבו את השיפועים של $PF_1$ ושל $PF_2$.`, String.raw`שני ישרים מאונכים זה לזה כאשר מכפלת שיפועיהם היא $-1$.`],
      check: { kind: 'self' },
      short: String.raw`$m_{PF_1}=\dfrac{4}{8}=\dfrac12$ ו-$m_{PF_2}=\dfrac{4}{-2}=-2$. המכפלה היא $-1$, ולכן הישרים מאונכים.`,
      full: [
        String.raw`$m_{PF_1}=\dfrac{4-0}{3-(-5)}=\dfrac48=\dfrac12$.`,
        String.raw`$m_{PF_2}=\dfrac{4-0}{3-5}=-2$.`,
        String.raw`$m_{PF_1}\cdot m_{PF_2}=\dfrac12\cdot(-2)=-1$, ולכן $PF_1\perp PF_2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $a^2$.`,
      hints: [String.raw`חשבו את $PF_1$ ואת $PF_2$. סכומם הוא $2a$.`, String.raw`$PF_1=\sqrt{80}=4\sqrt5$ ו-$PF_2=\sqrt{20}=2\sqrt5$.`],
      check: { kind: 'numeric', answer: 45, verify: '((sqrt((3+5)^2+4^2)+sqrt((3-5)^2+4^2))/2)^2' },
      short: String.raw`$2a=4\sqrt5+2\sqrt5=6\sqrt5$, ולכן $a=3\sqrt5$ ו-$a^2=45$.`,
      full: [
        String.raw`$PF_1=\sqrt{(3+5)^2+4^2}=\sqrt{80}=4\sqrt5$.`,
        String.raw`$PF_2=\sqrt{(3-5)^2+4^2}=\sqrt{20}=2\sqrt5$.`,
        String.raw`לפי הגדרת האליפסה: $2a=PF_1+PF_2=6\sqrt5$, ולכן $a=3\sqrt5$.`,
        String.raw`$a^2=9\cdot 5=45$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $b^2$, וכתבו את משוואת האליפסה.`,
      hints: [String.raw`$b^2=a^2-c^2$, כאשר $c=5$.`],
      check: { kind: 'numeric', answer: 20, verify: '((sqrt((3+5)^2+4^2)+sqrt((3-5)^2+4^2))/2)^2-5^2' },
      short: String.raw`$b^2=45-25=20$, והאליפסה היא $\dfrac{x^2}{45}+\dfrac{y^2}{20}=1$.`,
      full: [
        String.raw`$c=5$, ולכן $b^2=a^2-c^2=45-25=20$.`,
        String.raw`משוואת האליפסה: $\dfrac{x^2}{45}+\dfrac{y^2}{20}=1$.`,
        String.raw`בדיקה בנקודה $P$: $\dfrac{9}{45}+\dfrac{16}{20}=0.2+0.8=1$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו כי הישר $x+3y=15$ משיק לאליפסה בנקודה $P$.`,
      hints: [
        String.raw`הציבו $x=15-3y$ במשוואת האליפסה $4x^2+9y^2=180$.`,
        String.raw`הראו שלמשוואה הריבועית שמתקבלת יש פתרון יחיד ($\Delta=0$), ושהפתרון מתאים לנקודה $P$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`ההצבה $x=15-3y$ נותנת $y^2-8y+16=0$, כלומר $(y-4)^2=0$: נקודה משותפת יחידה $(3,4)=P$, ולכן הישר משיק ב-$P$.`,
      full: [
        String.raw`כופלים את משוואת האליפסה ב-$180$: $4x^2+9y^2=180$.`,
        String.raw`מציבים $x=15-3y$: $4(15-3y)^2+9y^2=180$, כלומר $900-360y+36y^2+9y^2=180$.`,
        String.raw`$45y^2-360y+720=0$, ולכן $y^2-8y+16=0$.`,
        String.raw`$\Delta=64-64=0$: לישר ולאליפסה נקודה משותפת אחת, ולכן הישר משיק לאליפסה.`,
        String.raw`$y=4$ ו-$x=15-12=3$. נקודת ההשקה היא $(3,4)=P$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`המשיק חותך את ציר ה-$x$ בנקודה $D$ ואת ציר ה-$y$ בנקודה $E$. $O$ ראשית הצירים. חשבו את שטח המשולש $ODE$.`,
      hints: [String.raw`הציבו $y=0$ ואחר כך $x=0$ במשוואת המשיק.`, String.raw`המשולש $ODE$ ישר זווית, והניצבים שלו על הצירים.`],
      check: { kind: 'numeric', answer: 37.5, verify: '0.5*15*(15/3)' },
      short: String.raw`$D(15,0)$, $E(0,5)$, ולכן $S=\dfrac12\cdot 15\cdot 5=37.5$.`,
      full: [
        String.raw`$y=0$: $x=15$, ולכן $D(15,0)$.`,
        String.raw`$x=0$: $3y=15$, ולכן $E(0,5)$.`,
        String.raw`$S_{ODE}=\dfrac12\cdot OD\cdot OE=\dfrac12\cdot 15\cdot 5=37.5$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'age-12',
  level: 3,
  topicId: T,
  subtopicIds: [ELL, 'analytic-loci', 'analytic-circle', 'analytic-lines'],
  intro: String.raw`נתונים המעגל $(x+4)^2+y^2=100$, שמרכזו $F_1(-4,0)$, והנקודה $F_2(4,0)$ שבתוכו. מתבוננים בכל המעגלים שעוברים דרך $F_2$ ומשיקים מבפנים למעגל הנתון (בשרטוט מוצג אחד מהם; $M$ מרכזו ו-$K$ נקודת ההשקה).`,
  diagram: {
    kind: 'geo',
    points: { 'F₁': [-4, 0], 'F₂': [4, 0], M: [3, 2.4], K: [5.459, 3.243] },
    circles: [
      { center: 'F₁', radius: 10 },
      { center: 'M', radius: 2.6 },
    ],
    segments: [
      { from: 'F₁', to: 'K', dashed: true },
      { from: 'M', to: 'F₂', dashed: true },
    ],
    dots: ['F₁', 'F₂', 'M', 'K'],
  },
  solutionDiagram: {
    kind: 'plot',
    ...win(-8, 8, -5.8),
    functions: [...ell(25, 9), { expr: 'x+6', domain: [-8, -0.3], dashed: true }],
    points: [pt(-4, 0, 'F₁'), pt(4, 0, 'F₂'), pt(0, 3, '(0, 3)'), pt(4, 1.8, 'K'), pt(4, -1.8, 'L')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`$M$ הוא מרכז של מעגל כזה. הסבירו מדוע $MF_1+MF_2=10$.`,
      hints: [
        String.raw`סמנו ב-$r$ את רדיוס המעגל שמרכזו $M$. מהו $MF_2$?`,
        String.raw`כששני מעגלים משיקים מבפנים, המרחק בין מרכזיהם שווה להפרש הרדיוסים.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$MF_2=r$ (המעגל עובר דרך $F_2$) ו-$MF_1=10-r$ (השקה פנימית), ולכן $MF_1+MF_2=10$.`,
      full: [
        String.raw`נסמן ב-$r$ את רדיוס המעגל שמרכזו $M$. המעגל עובר דרך $F_2$, ולכן $MF_2=r$.`,
        String.raw`רדיוס המעגל הנתון הוא $10$. המעגלים משיקים מבפנים, ולכן המרחק בין המרכזים שווה להפרש הרדיוסים: $MF_1=10-r$.`,
        String.raw`$MF_1+MF_2=(10-r)+r=10$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהי משוואת המקום הגאומטרי של מרכזי המעגלים?`,
      hints: [
        String.raw`סכום המרחקים של $M$ משתי נקודות קבועות הוא קבוע. איזו צורה זו?`,
        String.raw`אליפסה שמוקדיה $(\pm4,0)$ ו-$2a=10$. חשבו את $b^2=a^2-c^2$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\dfrac{x^2}{100}+\dfrac{y^2}{84}=1$`, String.raw`$\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$`, String.raw`$\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$`, String.raw`$x^2+y^2=25$`],
        correct: 1,
      },
      short: String.raw`אליפסה שמוקדיה $F_1,F_2$: $a=5$, $c=4$, $b^2=9$, כלומר $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$.`,
      full: [
        String.raw`לפי סעיף א, סכום המרחקים של $M$ מהנקודות $F_1$ ו-$F_2$ הוא $10$. לכן $M$ נמצאת על אליפסה שמוקדיה $F_1$ ו-$F_2$.`,
        String.raw`$2a=10$, ולכן $a=5$. המוקדים $(\pm4,0)$, ולכן $c=4$.`,
        String.raw`$b^2=a^2-c^2=25-16=9$.`,
        String.raw`המקום הגאומטרי: $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מרכזו של אחד המעגלים נמצא על החלק החיובי של ציר ה-$y$. חשבו את רדיוס המעגל הזה.`,
      hints: [String.raw`המרכז הוא קודקוד האליפסה שעל ציר ה-$y$.`, String.raw`המרכז הוא $(0,3)$, והרדיוס הוא מרחקו מ-$F_2$.`],
      check: { kind: 'numeric', answer: 5, verify: 'sqrt(4^2+(sqrt(5^2-4^2))^2)' },
      short: String.raw`המרכז $(0,3)$, והרדיוס $MF_2=\sqrt{4^2+3^2}=5$.`,
      full: [
        String.raw`מציבים $x=0$ במשוואת האליפסה: $y^2=9$, ולכן המרכז הוא $M(0,3)$.`,
        String.raw`הרדיוס הוא $MF_2=\sqrt{(0-4)^2+(3-0)^2}=5$.`,
        String.raw`בדיקה: $MF_1=5$ גם כן, ואכן $10-r=5$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הישר שעובר דרך $F_2$ ומאונך לציר ה-$x$ חותך את המקום הגאומטרי בנקודות $K$ ו-$L$. חשבו את אורך הקטע $KL$.`,
      hints: [String.raw`משוואת הישר היא $x=4$.`, String.raw`הציבו $x=4$ במשוואת האליפסה ומצאו את שני ערכי $y$.`],
      check: { kind: 'numeric', answer: 3.6, verify: '2*sqrt(9*(1-4^2/25))' },
      short: String.raw`$\dfrac{16}{25}+\dfrac{y^2}{9}=1\Rightarrow y=\pm1.8$, ולכן $KL=3.6$.`,
      full: [
        String.raw`הישר: $x=4$. מציבים: $\dfrac{16}{25}+\dfrac{y^2}{9}=1$.`,
        String.raw`$y^2=9\cdot\dfrac{9}{25}=\dfrac{81}{25}$, ולכן $y=\pm1.8$.`,
        String.raw`$K(4,\ 1.8)$, $L(4,\ -1.8)$ ו-$KL=3.6$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`כמה מעגלים כאלה מרכזם נמצא על הישר $y=x+6$?`,
      hints: [
        String.raw`מרכז כזה הוא נקודה משותפת לישר ולאליפסה שמצאתם.`,
        String.raw`הציבו $y=x+6$ במשוואה $9x^2+25y^2=225$ ובדקו את סימן הדיסקרימיננטה.`,
      ],
      check: { kind: 'choice', options: ['אין מעגל כזה', 'מעגל אחד', 'שני מעגלים'], correct: 0 },
      short: String.raw`ההצבה נותנת $34x^2+300x+675=0$ עם $\Delta=90000-91800<0$: לישר ולאליפסה אין נקודות משותפות, ולכן אין מעגל כזה.`,
      full: [
        String.raw`מרכז של מעגל כזה נמצא על האליפסה $9x^2+25y^2=225$, ולכן מחפשים את הנקודות המשותפות לישר ולאליפסה.`,
        String.raw`מציבים $y=x+6$: $9x^2+25(x^2+12x+36)=225$, כלומר $34x^2+300x+675=0$.`,
        String.raw`$\Delta=300^2-4\cdot 34\cdot 675=90000-91800=-1800<0$.`,
        String.raw`אין נקודות משותפות, ולכן אין מעגל כזה שמרכזו על הישר.`,
      ],
    },
  ],
};

export const ag582Ellipse: ExerciseSet = {
  id: 'ag582-ellipse',
  questionnaire: '35582',
  title: 'אליפסה',
  topicIds: ['analytic-geometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
