import type { Exercise, ExerciseSet } from './types';

/**
 * סט מסכם בחדו״א (שאלון 35581, שאלות 6–8): כל תרגיל משלב כמה נושאים —
 * חקירה, משיקים, שטחים, פרמטרים וקיצון גרפי.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות. זוויות ברדיאנים.
 */

const T = 'differential-calculus';
const PI = Math.PI;
const ROUND = 'אפשר להקליד שבר או ביטוי עם pi, או לעגל לשתי ספרות אחרי הנקודה.';
const SHORT_PIECE = 'בשרטוט מוצג קטע קצר מגרף הפונקציה.';

type Fn = { expr: string; label?: string; domain?: [number, number]; dashed?: boolean };

/** קטע ישר בין שתי נקודות, כפונקציה לתרשים plot. קטע אנכי מצויר כקטע תלול מאוד. */
function seg(x1: number, y1: number, x2: number, y2: number, dashed = false): Fn {
  if (Math.abs(x2 - x1) < 1e-9) {
    const w = 0.002;
    return { expr: `${y1}+(x-(${x1}))*${(y2 - y1) / w}`, domain: [x1, x1 + w], dashed };
  }
  const [ax, ay, bx, by] = x1 < x2 ? [x1, y1, x2, y2] : [x2, y2, x1, y1];
  return { expr: `${ay}+(x-(${ax}))*${(by - ay) / (bx - ax)}`, domain: [ax, bx], dashed };
}

/* verify: key x-values, recomputed from the equations they solve */
const R4 = "root('-6*x+12', 0, 5)"; // inflection of e4
const R6 = "root('1-4/x^2', 0.5, 10)"; // positive zero of e6
const R7 = "root('sin(x)+sqrt(3)*cos(x)', 1, 3)"; // zero of e7
const R8 = "root('(4-x^2)-2*x*(2+x)', 0.1, 1.9)"; // optimal x of e8
const R9MIN = "root('6*x^2-18*x+12', 1.5, 3)"; // local minimum of e9
const R9ZERO = "root('2*x^3-9*x^2+12*x-4', 0, 1)"; // the other zero of e9
const R9INF = "root('12*x-18', 0, 3)"; // inflection of e9
const R10 = "root('1-8/x^3', 0.5, 10)"; // minimum of e10
const R11 = "root('1-2*cos(2*x)', 1.6, 3)"; // local maximum of e11
const R12 = "root('(x-4)^2+2*x*(x-4)', 0.5, 3.5)"; // optimal t of e12

const F9 = '2*x^3-9*x^2+12*x-4';
const F11 = 'x-sin(2*x)';

const e1: Exercise = {
  id: 'cbx-1',
  level: 1,
  topicId: T,
  subtopicIds: ['diff-tangent-on-graph', 'int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^2+3$. בנקודה $A(2,7)$ שעל הגרף מעבירים משיק לגרף הפונקציה (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-1.5, 3.5], yRange: [-2, 12], functions: [{ expr: 'x^2+3', label: 'f', domain: [-1.4, 2.9] }], points: [{ x: 2, y: 7, label: 'A' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.5, 3.5],
    yRange: [-2, 12],
    functions: [{ expr: 'x^2+3', label: 'f', domain: [-1.4, 2.9] }, { expr: '4*x-1', label: 'y=4x-1', domain: [-0.2, 3.1] }],
    shade: [{ between: ['x^2+3', '4*x-1'], from: 0, to: 2 }],
    points: [{ x: 2, y: 7, label: 'A' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, המשיק וציר ה-$y$. (${ROUND})`,
      hints: [
        String.raw`מצאו תחילה את משוואת המשיק: השיפוע הוא $f'(2)$, והמשיק עובר דרך $A(2,7)$.`,
        String.raw`המשיק הוא $y=4x-1$. בתחום $0\le x\le 2$ הגרף נמצא מעל המשיק.`,
        String.raw`השטח הוא $\displaystyle\int_0^2\big(x^2+3-(4x-1)\big)\,dx$.`,
      ],
      check: { kind: 'numeric', answer: 2.666666667, verify: "integrate('x^2+3', 0, 2) - (2*7 - 2*deriv('x^2+3', 2))" },
      short: String.raw`המשיק: $y=4x-1$. השטח: $\displaystyle\int_0^2 (x-2)^2\,dx=\dfrac{8}{3}$.`,
      full: [
        String.raw`$f'(x)=2x$, ולכן שיפוע המשיק הוא $f'(2)=4$.`,
        String.raw`משוואת המשיק: $y-7=4(x-2)$, כלומר $y=4x-1$.`,
        String.raw`ההפרש בין הפונקציה למשיק: $x^2+3-(4x-1)=x^2-4x+4=(x-2)^2\ge 0$, ולכן הגרף מעל המשיק, והם נפגשים רק ב-$x=2$.`,
        String.raw`השטח בין ציר ה-$y$ ($x=0$) לנקודת ההשקה ($x=2$): $S=\displaystyle\int_0^2 (x^2-4x+4)\,dx=\left[\dfrac{x^3}{3}-2x^2+4x\right]_0^2=\dfrac{8}{3}-8+8=\dfrac{8}{3}$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cbx-2',
  level: 1,
  topicId: T,
  subtopicIds: ['diff-function-relations', 'diff-investigation', 'int-antiderivative-point'],
  intro: String.raw`בשרטוט מוצג גרף **הנגזרת** $f'(x)=12x-3x^2$ של פונקציה $f(x)$. ידוע שגרף הפונקציה $f(x)$ עובר דרך הנקודה $(0,-5)$.`,
  diagram: { kind: 'plot', xRange: [-1.5, 5.5], yRange: [-18, 14], functions: [{ expr: '12*x-3*x^2', label: "f'", domain: [-1.2, 5.2] }] },
  solutionDiagram: { kind: 'plot', xRange: [-1.5, 6], yRange: [-10, 30], functions: [{ expr: '6*x^2-x^3-5', label: 'f', domain: [-1.2, 5.8] }], points: [{ x: 4, y: 27, label: '(4, 27)' }, { x: 0, y: -5, label: '(0, -5)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת המקסימום המקומי של $f(x)$.`,
      hints: [
        String.raw`נקודת מקסימום של $f$ היא נקודה שבה $f'$ מתאפסת ועוברת מחיובית לשלילית. קראו זאת מהגרף או מהביטוי.`,
        String.raw`המקסימום ב-$x=4$. כדי למצוא את $f(4)$ צריך את $f(x)$: פונקציה קדומה של $f'$ שעוברת דרך $(0,-5)$.`,
        String.raw`$f(x)=6x^2-x^3+C$, ומהנקודה $(0,-5)$ מוצאים את $C$.`,
      ],
      check: { kind: 'numeric', answer: 27, verify: "-5 + integrate('12*x-3*x^2', 0, root('12*x-3*x^2', 2, 6))" },
      short: String.raw`$f'$ עוברת מחיובית לשלילית ב-$x=4$; $f(x)=6x^2-x^3-5$, ולכן $f(4)=27$.`,
      full: [
        String.raw`$f'(x)=3x(4-x)=0$ כאשר $x=0$ או $x=4$.`,
        String.raw`ב-$x=4$ הנגזרת עוברת מחיובית לשלילית, ולכן זו נקודת מקסימום מקומי של $f$. (ב-$x=0$ היא עוברת משלילית לחיובית: מינימום.)`,
        String.raw`$f(x)=\displaystyle\int (12x-3x^2)\,dx=6x^2-x^3+C$.`,
        String.raw`$f(0)=-5\ \Rightarrow\ C=-5$, ולכן $f(x)=6x^2-x^3-5$.`,
        String.raw`$f(4)=96-64-5=27$. נקודת המקסימום היא $(4,27)$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cbx-3',
  level: 1,
  topicId: T,
  subtopicIds: ['diff-investigation', 'diff-tangent-on-graph'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{4}{(x-1)^2}$. הנקודה $A$ היא נקודת החיתוך של גרף הפונקציה עם ציר ה-$y$ (ראו שרטוט). בנקודה $A$ מעבירים משיק לגרף.`,
  diagram: { kind: 'plot', xRange: [-3.5, 5], yRange: [-2, 11], functions: [{ expr: '4/(x-1)^2', label: 'f', domain: [-3.3, 0.37] }, { expr: '4/(x-1)^2', domain: [1.63, 4.8] }], points: [{ x: 0, y: 4, label: 'A' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3.5, 5],
    yRange: [-2, 11],
    functions: [{ expr: '4/(x-1)^2', label: 'f', domain: [-3.3, 0.37] }, { expr: '4/(x-1)^2', domain: [1.63, 4.8] }, { expr: '8*x+4', label: 'y=8x+4', domain: [-0.7, 0.8] }],
    asymptotes: [{ x: 1 }, { y: 0 }],
    points: [{ x: 0, y: 4, label: 'A(0, 4)' }, { x: -0.5, y: 0, label: 'B' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`המשיק חותך את האסימפטוטה האופקית של הפונקציה בנקודה $B$. מצאו את שיעור ה-$x$ של $B$.`,
      hints: [
        String.raw`מהי האסימפטוטה האופקית? בדקו לאן שואף $f(x)$ כאשר $x$ גדל מאוד.`,
        String.raw`האסימפטוטה האופקית היא $y=0$. כעת מצאו את משוואת המשיק ב-$A(0,4)$: גזרו את $f(x)=4(x-1)^{-2}$.`,
        String.raw`$f'(x)=-\dfrac{8}{(x-1)^3}$. הציבו $y=0$ במשוואת המשיק.`,
      ],
      check: { kind: 'numeric', answer: -0.5, verify: "0 - (4/(0-1)^2)/deriv('4/(x-1)^2', 0)" },
      short: String.raw`האסימפטוטה האופקית $y=0$; המשיק ב-$A(0,4)$ הוא $y=8x+4$, והוא חותך את $y=0$ ב-$x=-\dfrac12$.`,
      full: [
        String.raw`כאשר $x\to\pm\infty$ המכנה גדל ללא גבול, ולכן $f(x)\to 0$: האסימפטוטה האופקית היא $y=0$ (ציר ה-$x$).`,
        String.raw`$f(0)=\dfrac{4}{(-1)^2}=4$, ולכן $A(0,4)$.`,
        String.raw`$f(x)=4(x-1)^{-2}\ \Rightarrow\ f'(x)=-8(x-1)^{-3}=-\dfrac{8}{(x-1)^3}$, ולכן $f'(0)=-\dfrac{8}{-1}=8$.`,
        String.raw`משוואת המשיק: $y=8x+4$.`,
        String.raw`חיתוך עם $y=0$: $8x+4=0\ \Rightarrow\ x=-\dfrac12$. כלומר $B\left(-\dfrac12,0\right)$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cbx-4',
  level: 1,
  topicId: T,
  subtopicIds: ['diff-second-derivative', 'diff-tangent-on-graph'],
  intro: String.raw`נתונה הפונקציה $f(x)=-x^3+6x^2-7$. בנקודת הפיתול של הפונקציה מעבירים משיק לגרף. (${SHORT_PIECE})`,
  diagram: { kind: 'plot', xRange: [-2, 7], yRange: [-20, 30], functions: [{ expr: '-x^3+6*x^2-7', label: 'f', domain: [-1.3, 0.4] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-2, 7],
    yRange: [-20, 30],
    functions: [{ expr: '-x^3+6*x^2-7', label: 'f', domain: [-1.3, 6.4] }, { expr: '12*x-15', label: 'y=12x-15', domain: [-0.3, 3.6] }],
    points: [{ x: 2, y: 9, label: '(2, 9)' }, { x: 0, y: -15, label: '(0, -15)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת החיתוך של המשיק עם ציר ה-$y$.`,
      hints: [
        String.raw`נקודת פיתול: $f''(x)=0$ והנגזרת השנייה מחליפה סימן.`,
        String.raw`$f''(x)=-6x+12$, ולכן הפיתול ב-$x=2$. חשבו את $f(2)$ ואת $f'(2)$.`,
        String.raw`כתבו את משוואת המשיק $y-f(2)=f'(2)(x-2)$ והציבו $x=0$.`,
      ],
      check: { kind: 'numeric', answer: -15, verify: `(-(${R4})^3+6*(${R4})^2-7) - (${R4})*deriv('-x^3+6*x^2-7', ${R4})` },
      short: String.raw`פיתול ב-$(2,9)$, $f'(2)=12$; המשיק $y=12x-15$ חותך את ציר ה-$y$ ב-$y=-15$.`,
      full: [
        String.raw`$f'(x)=-3x^2+12x$, $\;f''(x)=-6x+12$.`,
        String.raw`$f''(x)=0\ \Rightarrow\ x=2$. עבור $x<2$ מתקיים $f''>0$ ועבור $x>2$ מתקיים $f''<0$, ולכן זו נקודת פיתול.`,
        String.raw`$f(2)=-8+24-7=9$, $\;f'(2)=-12+24=12$.`,
        String.raw`משוואת המשיק: $y-9=12(x-2)$, כלומר $y=12x-15$.`,
        String.raw`עבור $x=0$: $y=-15$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cbx-5',
  level: 2,
  topicId: T,
  subtopicIds: ['diff-intersections-monotonicity', 'diff-tangent-on-graph', 'int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=ax-x^2$, כאשר $a>0$ הוא פרמטר. השטח המוגבל על ידי גרף הפונקציה וציר ה-$x$ הוא $4.5$. (${SHORT_PIECE})`,
  diagram: { kind: 'plot', xRange: [-1.5, 4.5], yRange: [-3, 5], functions: [{ expr: '3*x-x^2', label: 'f', domain: [-0.55, 0.75] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.5, 4.5],
    yRange: [-3, 10],
    functions: [{ expr: '3*x-x^2', label: 'f', domain: [-0.6, 3.6] }, { expr: '3*x', label: 'y=3x', domain: [-0.5, 3.2] }, { expr: '-3*x+9', domain: [1, 3.6], dashed: true }],
    shade: [{ between: ['3*x', '3*x-x^2'], from: 0, to: 3 }],
    points: [{ x: 1.5, y: 4.5, label: '(1.5, 4.5)' }, { x: 3, y: 0, label: '3' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [
        String.raw`מצאו את נקודות החיתוך של הגרף עם ציר ה-$x$ (באמצעות $a$): $x(a-x)=0$.`,
        String.raw`השטח הוא $\displaystyle\int_0^a (ax-x^2)\,dx$. חשבו אותו באמצעות $a$ והשוו ל-$4.5$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: "root('x*x^2/2-x^3/3-4.5', 1, 10)" },
      short: String.raw`$\displaystyle\int_0^a (ax-x^2)\,dx=\dfrac{a^3}{6}=4.5$, ולכן $a^3=27$ ו-$a=3$.`,
      full: [
        String.raw`$f(x)=x(a-x)=0$ כאשר $x=0$ או $x=a$. בין הנקודות האלה הפונקציה חיובית (פרבולה "בוכה").`,
        String.raw`$S=\displaystyle\int_0^a (ax-x^2)\,dx=\left[\dfrac{ax^2}{2}-\dfrac{x^3}{3}\right]_0^a=\dfrac{a^3}{2}-\dfrac{a^3}{3}=\dfrac{a^3}{6}$.`,
        String.raw`$\dfrac{a^3}{6}=4.5\ \Rightarrow\ a^3=27\ \Rightarrow\ a=3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מעבירים משיק לגרף הפונקציה בראשית הצירים. חשבו את השטח המוגבל על ידי המשיק, גרף הפונקציה והישר $x=3$.`,
      hints: [String.raw`$f(x)=3x-x^2$. שיפוע המשיק בראשית הוא $f'(0)$.`, String.raw`המשיק הוא $y=3x$, והוא נמצא מעל הגרף. השטח: $\displaystyle\int_0^3\big(3x-(3x-x^2)\big)\,dx$.`],
      check: { kind: 'numeric', answer: 9, verify: "integrate('3*x-(3*x-x^2)', 0, 3)" },
      short: String.raw`המשיק בראשית: $y=3x$. השטח: $\displaystyle\int_0^3 x^2\,dx=9$.`,
      full: [
        String.raw`$f'(x)=3-2x$, ולכן $f'(0)=3$, והמשיק בראשית הוא $y=3x$.`,
        String.raw`$3x-(3x-x^2)=x^2\ge 0$, ולכן המשיק מעל הגרף.`,
        String.raw`$S=\displaystyle\int_0^3 x^2\,dx=\left[\dfrac{x^3}{3}\right]_0^3=9$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מעבירים משיק נוסף לגרף, בנקודת החיתוך השנייה שלו עם ציר ה-$x$. חשבו את שטח המשולש ששני המשיקים יוצרים עם ציר ה-$x$.`,
      hints: [String.raw`נקודת החיתוך השנייה היא $(3,0)$, והשיפוע שם הוא $f'(3)$.`, String.raw`המשיקים הם $y=3x$ ו-$y=-3x+9$. מצאו את נקודת המפגש שלהם: גובה המשולש הוא שיעור ה-$y$ שלה, והבסיס על ציר ה-$x$.`],
      check: { kind: 'numeric', answer: 6.75, verify: "3 * (deriv('3*x-x^2', 0) * root('3*x-(-3*x+9)', 0, 3)) / 2" },
      short: String.raw`המשיקים $y=3x$ ו-$y=-3x+9$ נפגשים ב-$(1.5,4.5)$; שטח המשולש $\dfrac{3\cdot 4.5}{2}=6.75$.`,
      full: [
        String.raw`$f'(3)=3-6=-3$, ולכן המשיק ב-$(3,0)$ הוא $y=-3(x-3)=-3x+9$.`,
        String.raw`מפגש המשיקים: $3x=-3x+9\ \Rightarrow\ x=1.5,\ y=4.5$.`,
        String.raw`קודקודי המשולש: $(0,0)$, $(3,0)$, $(1.5,4.5)$. הבסיס $3$ והגובה $4.5$.`,
        String.raw`$S=\dfrac{3\cdot 4.5}{2}=6.75$. (השטח שבין הפרבולה לציר ה-$x$, $4.5$, הוא בדיוק $\dfrac23$ משטח המשולש.)`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cbx-6',
  level: 2,
  topicId: T,
  subtopicIds: ['diff-investigation', 'diff-tangent-on-graph', 'int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=1-\dfrac{4}{x^2}$. (${SHORT_PIECE})`,
  diagram: { kind: 'plot', xRange: [-1, 6.5], yRange: [-2, 2], functions: [{ expr: '1-4/x^2', label: 'f', domain: [2.6, 4.6] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-6.5, 6.5],
    yRange: [-6, 3],
    functions: [{ expr: '1-4/x^2', label: 'f', domain: [0.76, 6.3] }, { expr: '1-4/x^2', domain: [-6.3, -0.76] }, { expr: 'x-2', label: 'y=x-2', domain: [-0.5, 4.2], dashed: true }],
    asymptotes: [{ x: 0 }, { y: 1 }],
    shade: [{ between: '1-4/x^2', from: 2, to: 4 }],
    points: [{ x: 2, y: 0, label: '2' }, { x: 4, y: 0, label: '4' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהן האסימפטוטות של הפונקציה המקבילות לצירים?`,
      hints: [String.raw`אסימפטוטה אנכית: היכן הפונקציה אינה מוגדרת? אסימפטוטה אופקית: לאן שואף $f(x)$ כאשר $x\to\pm\infty$?`, String.raw`כאשר $x$ גדל מאוד, $\dfrac{4}{x^2}$ שואף ל-$0$.`],
      check: { kind: 'choice', options: [String.raw`$x=0$ ו-$y=0$`, String.raw`$x=0$ ו-$y=1$`, String.raw`$x=2,\ x=-2$ ו-$y=1$`, String.raw`$x=0$ ו-$y=-4$`], correct: 1 },
      short: String.raw`הפונקציה לא מוגדרת ב-$x=0$ ושם $f\to-\infty$: אסימפטוטה אנכית $x=0$; כאשר $x\to\pm\infty$, $f(x)\to 1$: אסימפטוטה אופקית $y=1$.`,
      full: [
        String.raw`תחום ההגדרה: $x\ne 0$.`,
        String.raw`כאשר $x\to 0$: $\dfrac{4}{x^2}\to\infty$, ולכן $f(x)\to-\infty$. הישר $x=0$ הוא אסימפטוטה אנכית.`,
        String.raw`כאשר $x\to\pm\infty$: $\dfrac{4}{x^2}\to 0$, ולכן $f(x)\to 1$. הישר $y=1$ הוא אסימפטוטה אופקית.`,
        String.raw`שימו לב: $x=\pm 2$ הן נקודות האפס של הפונקציה ($1-\dfrac{4}{x^2}=0$), לא אסימפטוטות.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מעבירים משיק לגרף בנקודת החיתוך שלו עם החלק החיובי של ציר ה-$x$. מצאו את שיעור ה-$y$ של נקודת החיתוך של המשיק עם ציר ה-$y$.`,
      hints: [String.raw`נקודת החיתוך: $1-\dfrac{4}{x^2}=0$ ו-$x>0$.`, String.raw`$f(x)=1-4x^{-2}$, ולכן $f'(x)=8x^{-3}=\dfrac{8}{x^3}$.`],
      check: { kind: 'numeric', answer: -2, verify: `0 - (${R6})*deriv('1-4/x^2', ${R6})` },
      short: String.raw`החיתוך ב-$(2,0)$, $f'(2)=\dfrac{8}{8}=1$; המשיק $y=x-2$ חותך את ציר ה-$y$ ב-$y=-2$.`,
      full: [
        String.raw`$1-\dfrac{4}{x^2}=0\ \Rightarrow\ x^2=4\ \Rightarrow\ x=2$ (כי $x>0$). הנקודה: $(2,0)$.`,
        String.raw`$f'(x)=\dfrac{8}{x^3}$, ולכן $f'(2)=1$.`,
        String.raw`משוואת המשיק: $y-0=1\cdot(x-2)$, כלומר $y=x-2$.`,
        String.raw`עבור $x=0$: $y=-2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, ציר ה-$x$ והישר $x=4$.`,
      hints: [String.raw`גבולות האינטגרל: מנקודת האפס החיובית עד $x=4$. בתחום הזה הפונקציה חיובית.`, String.raw`$\displaystyle\int\left(1-4x^{-2}\right)dx=x+\dfrac{4}{x}+C$.`],
      check: { kind: 'numeric', answer: 1, verify: `integrate('1-4/x^2', ${R6}, 4)` },
      short: String.raw`$S=\displaystyle\int_2^4\left(1-\dfrac{4}{x^2}\right)dx=\left[x+\dfrac{4}{x}\right]_2^4=5-4=1$.`,
      full: [
        String.raw`עבור $x>2$ מתקיים $\dfrac{4}{x^2}<1$, ולכן $f(x)>0$: הגרף מעל ציר ה-$x$ בין $x=2$ ל-$x=4$.`,
        String.raw`$\displaystyle\int\left(1-4x^{-2}\right)dx=x-4\cdot\dfrac{x^{-1}}{-1}+C=x+\dfrac{4}{x}+C$.`,
        String.raw`$S=\left[x+\dfrac{4}{x}\right]_2^4=(4+1)-(2+2)=1$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cbx-7',
  level: 2,
  topicId: T,
  subtopicIds: ['diff-rules', 'diff-investigation', 'int-trig', 'int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=\sin x+\sqrt{3}\cos x$ בתחום $0\le x\le\pi$. (${SHORT_PIECE})`,
  diagram: { kind: 'plot', xRange: [-0.4, 3.5], yRange: [-2.3, 2.6], functions: [{ expr: 'sin(x)+sqrt(3)*cos(x)', label: 'f', domain: [2.55, PI] }], points: [{ x: PI, y: 0, label: 'π' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.4, 3.5],
    yRange: [-2.3, 2.6],
    functions: [{ expr: 'sin(x)+sqrt(3)*cos(x)', label: 'f', domain: [0, PI] }],
    shade: [{ between: 'sin(x)+sqrt(3)*cos(x)', from: 0, to: (2 * PI) / 3 }],
    points: [{ x: PI / 6, y: 2, label: '(π/6, 2)' }, { x: (2 * PI) / 3, y: 0, label: '2π/3' }, { x: PI, y: 0, label: 'π' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המקסימום של הפונקציה בתחום. (${ROUND})`,
      hints: [String.raw`$f'(x)=\cos x-\sqrt{3}\sin x$. השוו לאפס.`, String.raw`חלקו ב-$\cos x$ (בדקו ש-$\cos x\ne 0$ בפתרון): $\tan x=\dfrac{1}{\sqrt{3}}$.`],
      check: { kind: 'numeric', answer: 0.523598776, tol: 0.005, verify: "root('cos(x)-sqrt(3)*sin(x)', 0, 2)" },
      short: String.raw`$f'(x)=\cos x-\sqrt3\sin x=0\ \Rightarrow\ \tan x=\dfrac{1}{\sqrt3}\ \Rightarrow\ x=\dfrac{\pi}{6}$; הנגזרת עוברת מחיובית לשלילית: מקסימום.`,
      full: [
        String.raw`$f'(x)=\cos x-\sqrt{3}\sin x$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ \sqrt{3}\sin x=\cos x\ \Rightarrow\ \tan x=\dfrac{1}{\sqrt{3}}$ (אם $\cos x=0$ אז $\sin x=\pm 1$ והמשוואה לא מתקיימת, ולכן מותר לחלק).`,
        String.raw`פתרון כללי: $x=\dfrac{\pi}{6}+\pi k$. בתחום $0\le x\le\pi$: רק $x=\dfrac{\pi}{6}$.`,
        String.raw`$f'(0)=1>0$ ו-$f'\left(\dfrac{\pi}{2}\right)=-\sqrt{3}<0$, ולכן ב-$x=\dfrac{\pi}{6}$ יש מקסימום: $f\left(\dfrac{\pi}{6}\right)=\dfrac12+\sqrt3\cdot\dfrac{\sqrt3}{2}=2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את נקודת החיתוך של גרף הפונקציה עם ציר ה-$x$ בתחום (הקלידו את שיעור ה-$x$). (${ROUND})`,
      hints: [String.raw`$\sin x+\sqrt{3}\cos x=0$. חלקו ב-$\cos x$.`, String.raw`$\tan x=-\sqrt{3}$. מצאו את הפתרון שבתחום $0\le x\le\pi$.`],
      check: { kind: 'numeric', answer: 2.094395102, tol: 0.005, verify: R7 },
      short: String.raw`$\tan x=-\sqrt{3}\ \Rightarrow\ x=-\dfrac{\pi}{3}+\pi k$; בתחום: $x=\dfrac{2\pi}{3}$.`,
      full: [
        String.raw`$\sin x+\sqrt{3}\cos x=0\ \Rightarrow\ \sin x=-\sqrt{3}\cos x\ \Rightarrow\ \tan x=-\sqrt{3}$.`,
        String.raw`פתרון כללי: $x=-\dfrac{\pi}{3}+\pi k$.`,
        String.raw`בתחום $0\le x\le\pi$ ($k=1$): $x=\dfrac{2\pi}{3}$. נקודת החיתוך: $\left(\dfrac{2\pi}{3},0\right)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה והצירים ברביע הראשון.`,
      hints: [String.raw`ברביע הראשון הגרף מעל ציר ה-$x$ מ-$x=0$ ועד נקודת החיתוך מסעיף ב.`, String.raw`$\displaystyle\int(\sin x+\sqrt3\cos x)\,dx=-\cos x+\sqrt{3}\sin x+C$.`],
      check: { kind: 'numeric', answer: 3, verify: `integrate('sin(x)+sqrt(3)*cos(x)', 0, ${R7})` },
      short: String.raw`$S=\displaystyle\int_0^{2\pi/3}(\sin x+\sqrt3\cos x)\,dx=\Big[-\cos x+\sqrt3\sin x\Big]_0^{2\pi/3}=2-(-1)=3$.`,
      full: [
        String.raw`$f(0)=\sqrt{3}>0$, והפונקציה מתאפסת בתחום רק ב-$x=\dfrac{2\pi}{3}$, ולכן $f(x)>0$ עבור $0\le x<\dfrac{2\pi}{3}$.`,
        String.raw`$S=\displaystyle\int_0^{2\pi/3}(\sin x+\sqrt3\cos x)\,dx=\Big[-\cos x+\sqrt3\sin x\Big]_0^{2\pi/3}$.`,
        String.raw`בגבול העליון: $-\cos\dfrac{2\pi}{3}+\sqrt3\sin\dfrac{2\pi}{3}=\dfrac12+\sqrt3\cdot\dfrac{\sqrt3}{2}=2$.`,
        String.raw`בגבול התחתון: $-\cos 0+\sqrt3\sin 0=-1$.`,
        String.raw`$S=2-(-1)=3$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cbx-8',
  level: 2,
  topicId: T,
  subtopicIds: ['diff-graphical-extrema', 'diff-intersections-monotonicity'],
  intro: String.raw`נתונה הפונקציה $f(x)=4-x^2$. הנקודות $A$ ו-$B$ הן נקודות החיתוך של הגרף עם ציר ה-$x$. הנקודות $C$ ו-$D$ נמצאות על הגרף מעל ציר ה-$x$, כך ש-$DC$ מקביל לציר ה-$x$, ו-$ABCD$ הוא טרפז (ראו שרטוט). נסמן ב-$x$ את שיעור ה-$x$ של הנקודה $C$, $0<x<2$.`,
  diagram: {
    kind: 'plot',
    xRange: [-3, 3],
    yRange: [-1, 5],
    functions: [{ expr: '4-x^2', label: 'f', domain: [-2.3, 2.3] }, seg(-2, 0, -1.2, 2.56), seg(1.2, 2.56, 2, 0), seg(-1.2, 2.56, 1.2, 2.56)],
    points: [{ x: -2, y: 0, label: 'A' }, { x: 2, y: 0, label: 'B' }, { x: 1.2, y: 2.56, label: 'C' }, { x: -1.2, y: 2.56, label: 'D' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3, 3],
    yRange: [-1, 5],
    functions: [{ expr: '4-x^2', label: 'f', domain: [-2.3, 2.3] }, seg(-2, 0, -2 / 3, 32 / 9), seg(2 / 3, 32 / 9, 2, 0), seg(-2 / 3, 32 / 9, 2 / 3, 32 / 9)],
    points: [{ x: -2, y: 0, label: 'A' }, { x: 2, y: 0, label: 'B' }, { x: 2 / 3, y: 32 / 9, label: 'C(2/3, 32/9)' }, { x: -2 / 3, y: 32 / 9, label: 'D' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו פונקציה מתארת את שטח הטרפז $ABCD$?`,
      hints: [String.raw`שטח טרפז: $\dfrac{(\text{a}+\text{b})\cdot h}{2}$, כאשר $a,b$ הבסיסים ו-$h$ הגובה.`, String.raw`$AB=4$, $DC=2x$, והגובה הוא שיעור ה-$y$ של $C$: $4-x^2$.`],
      check: { kind: 'choice', options: [String.raw`$S(x)=(4+2x)(4-x^2)$`, String.raw`$S(x)=2x(4-x^2)$`, String.raw`$S(x)=(2+x)(4-x^2)$`, String.raw`$S(x)=\dfrac{(2+x)(4-x^2)}{2}$`], correct: 2 },
      short: String.raw`$AB=4$, $DC=2x$, גובה $4-x^2$: $S(x)=\dfrac{(4+2x)(4-x^2)}{2}=(2+x)(4-x^2)$.`,
      full: [
        String.raw`$4-x^2=0\ \Rightarrow\ x=\pm 2$, ולכן $A(-2,0)$, $B(2,0)$ ו-$AB=4$.`,
        String.raw`הגרף סימטרי ביחס לציר ה-$y$, ולכן $C(x,4-x^2)$, $D(-x,4-x^2)$ ו-$DC=2x$.`,
        String.raw`גובה הטרפז הוא המרחק בין הבסיסים: $4-x^2$.`,
        String.raw`$S(x)=\dfrac{(4+2x)(4-x^2)}{2}=(2+x)(4-x^2)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $x$ שעבורו שטח הטרפז מקסימלי. (${ROUND})`,
      hints: [String.raw`פתחו סוגריים או גזרו כמכפלה, והשוו את $S'(x)$ לאפס.`, String.raw`$S'(x)=(4-x^2)-2x(2+x)=-3x^2-4x+4$.`],
      check: { kind: 'numeric', answer: 0.666666667, verify: R8 },
      short: String.raw`$S'(x)=-3x^2-4x+4=0\ \Rightarrow\ x=\dfrac23$ (הפתרון $x=-2$ מחוץ לתחום); הנגזרת עוברת מחיובית לשלילית: מקסימום.`,
      full: [
        String.raw`$S(x)=(2+x)(4-x^2)=-x^3-2x^2+4x+8$.`,
        String.raw`$S'(x)=-3x^2-4x+4$.`,
        String.raw`$S'(x)=0\ \Rightarrow\ 3x^2+4x-4=0\ \Rightarrow\ x=\dfrac{-4\pm 8}{6}$, כלומר $x=\dfrac23$ או $x=-2$. בתחום $0<x<2$: $x=\dfrac23$.`,
        String.raw`$S'(0.5)=1.25>0$ ו-$S'(1)=-3<0$, ולכן ב-$x=\dfrac23$ יש מקסימום.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המקסימלי של הטרפז. (${ROUND})`,
      hints: [String.raw`הציבו את ה-$x$ שמצאתם ב-$S(x)=(2+x)(4-x^2)$.`],
      check: { kind: 'numeric', answer: 9.481481481, verify: `(2+${R8})*(4-(${R8})^2)` },
      short: String.raw`$S\left(\dfrac23\right)=\dfrac83\cdot\dfrac{32}{9}=\dfrac{256}{27}\approx 9.48$.`,
      full: [
        String.raw`$2+\dfrac23=\dfrac83$, $\;4-\left(\dfrac23\right)^2=4-\dfrac49=\dfrac{32}{9}$.`,
        String.raw`$S_{\max}=\dfrac83\cdot\dfrac{32}{9}=\dfrac{256}{27}\approx 9.48$.`,
        String.raw`בקצות התחום: $S\to 8$ כאשר $x\to 0$ ו-$S\to 0$ כאשר $x\to 2$, ולכן זהו המקסימום המוחלט.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cbx-9',
  level: 3,
  topicId: T,
  subtopicIds: ['diff-investigation', 'diff-second-derivative', 'diff-tangent-on-graph', 'diff-intersections-monotonicity', 'int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=2x^3-9x^2+12x+c$, כאשר $c$ הוא פרמטר. ידוע שנקודת המינימום המקומי של הפונקציה נמצאת על ציר ה-$x$. (${SHORT_PIECE})`,
  diagram: { kind: 'plot', xRange: [-1, 4], yRange: [-5, 6], functions: [{ expr: F9, label: 'f', domain: [2.45, 3.05] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1, 4],
    yRange: [-5, 6],
    functions: [{ expr: F9, label: 'f', domain: [0.05, 3.1] }, { expr: '-1.5*x+2.75', label: 'משיק', domain: [-0.3, 3], dashed: true }],
    shade: [{ between: F9, from: 0.5, to: 2 }],
    points: [{ x: 1, y: 1, label: '(1, 1)' }, { x: 2, y: 0, label: '(2, 0)' }, { x: 0.5, y: 0, label: '½' }, { x: 1.5, y: 0.5, label: '(1.5, 0.5)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המקסימום המקומי של הפונקציה.`,
      hints: [String.raw`הנגזרת אינה תלויה ב-$c$: $f'(x)=6x^2-18x+12$.`, String.raw`$f'(x)=6(x-1)(x-2)$. בדקו את סימן הנגזרת משני צדי כל נקודה.`],
      check: { kind: 'numeric', answer: 1, verify: "root('6*x^2-18*x+12', 0, 1.5)" },
      short: String.raw`$f'(x)=6(x-1)(x-2)$; הנגזרת עוברת מחיובית לשלילית ב-$x=1$: מקסימום מקומי (וב-$x=2$ מינימום מקומי).`,
      full: [
        String.raw`$f'(x)=6x^2-18x+12=6(x^2-3x+2)=6(x-1)(x-2)$.`,
        String.raw`$f'(x)=0$ כאשר $x=1$ או $x=2$.`,
        String.raw`סימן הנגזרת: חיובית עבור $x<1$, שלילית עבור $1<x<2$, חיובית עבור $x>2$.`,
        String.raw`לכן ב-$x=1$ מקסימום מקומי וב-$x=2$ מינימום מקומי.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $c$.`,
      hints: [String.raw`נקודת המינימום על ציר ה-$x$ פירושה $f(2)=0$.`],
      check: { kind: 'numeric', answer: -4, verify: `0 - (2*(${R9MIN})^3-9*(${R9MIN})^2+12*(${R9MIN}))` },
      short: String.raw`$f(2)=16-36+24+c=4+c=0$, ולכן $c=-4$.`,
      full: [String.raw`המינימום המקומי ב-$x=2$, והוא על ציר ה-$x$, ולכן $f(2)=0$.`, String.raw`$f(2)=2\cdot 8-9\cdot 4+12\cdot 2+c=4+c$.`, String.raw`$4+c=0\ \Rightarrow\ c=-4$, כלומר $f(x)=2x^3-9x^2+12x-4$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך הנוספת של גרף הפונקציה עם ציר ה-$x$.`,
      hints: [String.raw`$x=2$ הוא שורש כפול (הגרף משיק שם לציר), ולכן $(x-2)^2$ הוא גורם של $f(x)$.`, String.raw`$2x^3-9x^2+12x-4=(x-2)^2(2x-1)$. בדקו על ידי פתיחת סוגריים.`],
      check: { kind: 'numeric', answer: 0.5, verify: R9ZERO },
      short: String.raw`$f(x)=(x-2)^2(2x-1)$, ולכן נקודת החיתוך הנוספת היא $x=\dfrac12$.`,
      full: [
        String.raw`ב-$x=2$ מתקיים $f(2)=0$ וגם $f'(2)=0$, ולכן $(x-2)^2$ מחלק את $f(x)$.`,
        String.raw`$f(x)=(x-2)^2(2x+k)$. מהמקדם החופשי: $4k=-4$, ולכן $k=-1$.`,
        String.raw`בדיקה: $(x^2-4x+4)(2x-1)=2x^3-9x^2+12x-4$. ✓`,
        String.raw`$2x-1=0\ \Rightarrow\ x=\dfrac12$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה וציר ה-$x$. (${ROUND})`,
      hints: [String.raw`השטח נמצא בין שתי נקודות החיתוך עם ציר ה-$x$. מה סימן הפונקציה ביניהן?`, String.raw`$f(x)=(x-2)^2(2x-1)\ge 0$ עבור $x\ge\dfrac12$. חשבו $\displaystyle\int_{1/2}^{2}f(x)\,dx$.`],
      check: { kind: 'numeric', answer: 0.84375, verify: `integrate('${F9}', ${R9ZERO}, ${R9MIN})` },
      short: String.raw`$S=\displaystyle\int_{1/2}^{2}(2x^3-9x^2+12x-4)\,dx=\left[\dfrac{x^4}{2}-3x^3+6x^2-4x\right]_{1/2}^{2}=0-\left(-\dfrac{27}{32}\right)=\dfrac{27}{32}$.`,
      full: [
        String.raw`בין $x=\dfrac12$ ל-$x=2$: $(x-2)^2\ge 0$ ו-$2x-1\ge 0$, ולכן הגרף מעל ציר ה-$x$.`,
        String.raw`פונקציה קדומה: $F(x)=\dfrac{x^4}{2}-3x^3+6x^2-4x$.`,
        String.raw`$F(2)=8-24+24-8=0$.`,
        String.raw`$F\left(\dfrac12\right)=\dfrac{1}{32}-\dfrac{3}{8}+\dfrac{3}{2}-2=\dfrac{1-12+48-64}{32}=-\dfrac{27}{32}$.`,
        String.raw`$S=F(2)-F\left(\dfrac12\right)=\dfrac{27}{32}\approx 0.84$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מעבירים משיק לגרף בנקודת הפיתול של הפונקציה. מצאו את שיעור ה-$y$ של נקודת החיתוך של המשיק עם ציר ה-$y$.`,
      hints: [String.raw`$f''(x)=12x-18$. מצאו את נקודת הפיתול.`, String.raw`הפיתול ב-$x=1.5$. חשבו את $f(1.5)$ ואת $f'(1.5)$ וכתבו את משוואת המשיק.`],
      check: { kind: 'numeric', answer: 2.75, verify: `(2*(${R9INF})^3-9*(${R9INF})^2+12*(${R9INF})-4) - (${R9INF})*deriv('${F9}', ${R9INF})` },
      short: String.raw`פיתול ב-$(1.5,\,0.5)$, $f'(1.5)=-1.5$; המשיק $y=-1.5x+2.75$ חותך את ציר ה-$y$ ב-$y=2.75$.`,
      full: [
        String.raw`$f''(x)=12x-18=0\ \Rightarrow\ x=1.5$, והנגזרת השנייה מחליפה שם סימן (משלילית לחיובית), ולכן זו נקודת פיתול.`,
        String.raw`$f(1.5)=2\cdot 3.375-9\cdot 2.25+18-4=6.75-20.25+14=0.5$.`,
        String.raw`$f'(1.5)=6\cdot(1.5-1)(1.5-2)=-1.5$.`,
        String.raw`משוואת המשיק: $y-0.5=-1.5(x-1.5)$, כלומר $y=-1.5x+2.75$.`,
        String.raw`עבור $x=0$: $y=2.75$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`עבור אילו ערכים של $k$ יש למשוואה $f(x)=k$ בדיוק שני פתרונות?`,
      hints: [String.raw`הישר $y=k$ חותך את הגרף בדיוק בשתי נקודות כשהוא עובר דרך נקודת קיצון.`, String.raw`ערכי הקיצון: $f(1)=1$ ו-$f(2)=0$.`],
      check: { kind: 'choice', options: [String.raw`$0<k<1$`, String.raw`$k=0$ או $k=1$`, String.raw`$k<0$ או $k>1$`, String.raw`$k=0$ בלבד`], correct: 1 },
      short: String.raw`מקסימום מקומי $(1,1)$ ומינימום מקומי $(2,0)$: שני פתרונות בדיוק כאשר $k=0$ או $k=1$.`,
      full: [
        String.raw`$f(1)=2-9+12-4=1$, $f(2)=0$. הפונקציה עולה עד $x=1$, יורדת עד $x=2$ ועולה שוב, וערכיה מ-$-\infty$ עד $\infty$.`,
        String.raw`עבור $0<k<1$: הישר $y=k$ חותך את הגרף שלוש פעמים.`,
        String.raw`עבור $k<0$ או $k>1$: פעם אחת.`,
        String.raw`עבור $k=1$ או $k=0$: הישר משיק לגרף בנקודת קיצון וחותך אותו בנקודה נוספת — בדיוק שני פתרונות.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cbx-10',
  level: 3,
  topicId: T,
  subtopicIds: ['diff-investigation', 'diff-rules', 'diff-tangent-on-graph', 'int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=x+\dfrac{a}{x^2}$, כאשר $a$ הוא פרמטר. ידוע שלפונקציה יש נקודת קיצון ב-$x=2$. (${SHORT_PIECE})`,
  diagram: { kind: 'plot', xRange: [-4, 7.5], yRange: [-4, 9], functions: [{ expr: 'x+4/x^2', label: 'f', domain: [3.4, 6.4] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-5, 7.5],
    yRange: [-6, 13],
    functions: [{ expr: 'x+4/x^2', label: 'f', domain: [0.58, 7] }, { expr: 'x+4/x^2', domain: [-5, -0.75] }, { expr: '-7*x+12', label: 'משיק', domain: [-0.1, 2], dashed: true }],
    asymptotes: [{ x: 0 }],
    shade: [{ between: 'x+4/x^2', from: 1, to: 4 }],
    points: [{ x: 2, y: 3, label: '(2, 3)' }, { x: 1, y: 5, label: '(1, 5)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`בנקודת קיצון הנגזרת מתאפסת: $f'(2)=0$.`, String.raw`$f(x)=x+ax^{-2}$, ולכן $f'(x)=1-\dfrac{2a}{x^3}$.`],
      check: { kind: 'numeric', answer: 4, verify: "root('1-2*x/2^3', 0, 20)" },
      short: String.raw`$f'(x)=1-\dfrac{2a}{x^3}$; $f'(2)=1-\dfrac{2a}{8}=0\ \Rightarrow\ a=4$.`,
      full: [String.raw`$f'(x)=1-2ax^{-3}=1-\dfrac{2a}{x^3}$.`, String.raw`$f'(2)=0\ \Rightarrow\ 1-\dfrac{2a}{8}=0\ \Rightarrow\ a=4$.`, String.raw`הפונקציה: $f(x)=x+\dfrac{4}{x^2}$, ונגזרתה $f'(x)=1-\dfrac{8}{x^3}$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה, ומהן האסימפטוטות שלה המקבילות לצירים?`,
      hints: [String.raw`היכן המכנה מתאפס? מה קורה ל-$f(x)$ ליד הנקודה הזאת?`, String.raw`כאשר $x\to\infty$, $\dfrac{4}{x^2}\to 0$ אבל $x$ עצמו גדל ללא גבול. האם $f(x)$ שואף למספר?`],
      check: {
        kind: 'choice',
        options: [String.raw`$x\ne 0$; אסימפטוטה אנכית $x=0$ ואסימפטוטה אופקית $y=0$`, String.raw`$x\ne 0$; אסימפטוטה אנכית $x=0$, ואין אסימפטוטה אופקית`, String.raw`$x\ne 0$; אסימפטוטה אנכית $x=0$ ואסימפטוטה אופקית $y=1$`, String.raw`$x>0$; אין אסימפטוטות המקבילות לצירים`],
        correct: 1,
      },
      short: String.raw`$x\ne 0$; ליד $x=0$ הפונקציה שואפת ל-$\infty$: אסימפטוטה אנכית $x=0$. כאשר $x\to\pm\infty$, $f(x)\to\pm\infty$: אין אסימפטוטה אופקית.`,
      full: [
        String.raw`המכנה $x^2$ מתאפס ב-$x=0$, ולכן תחום ההגדרה הוא $x\ne 0$.`,
        String.raw`כאשר $x\to 0$ (משני הצדדים): $\dfrac{4}{x^2}\to\infty$, ולכן $f(x)\to\infty$. הישר $x=0$ הוא אסימפטוטה אנכית.`,
        String.raw`כאשר $x\to\infty$: $f(x)\to\infty$, וכאשר $x\to-\infty$: $f(x)\to-\infty$. הפונקציה אינה שואפת למספר קבוע, ולכן אין אסימפטוטה אופקית.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`קבעו את סוג נקודת הקיצון ב-$x=2$, ומצאו את שיעור ה-$y$ שלה.`,
      hints: [String.raw`בדקו את סימן $f'(x)=1-\dfrac{8}{x^3}$ ב-$x=1$ וב-$x=3$.`],
      check: { kind: 'numeric', answer: 3, verify: `(${R10})+4/(${R10})^2` },
      short: String.raw`$f'(1)=-7<0$, $f'(3)=\dfrac{19}{27}>0$: מינימום מקומי; $f(2)=2+\dfrac44=3$.`,
      full: [
        String.raw`$f'(x)=1-\dfrac{8}{x^3}=0\ \Rightarrow\ x^3=8\ \Rightarrow\ x=2$ (נקודת החשד היחידה).`,
        String.raw`$f'(1)=1-8=-7<0$ ו-$f'(3)=1-\dfrac{8}{27}>0$: הפונקציה יורדת לפני $x=2$ ועולה אחריו, ולכן זו נקודת מינימום מקומי.`,
        String.raw`$f(2)=2+\dfrac{4}{4}=3$. הנקודה: $(2,3)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מהם תחומי העלייה של הפונקציה?`,
      hints: [String.raw`אל תשכחו לבדוק גם את התחום $x<0$: מה סימן $\dfrac{8}{x^3}$ כאשר $x$ שלילי?`],
      check: { kind: 'choice', options: [String.raw`$x>2$ בלבד`, String.raw`$0<x<2$`, String.raw`$x<0$ או $x>2$`, String.raw`$x<0$ או $0<x<2$`], correct: 2 },
      short: String.raw`עבור $x<0$: $\dfrac{8}{x^3}<0$ ולכן $f'>0$; עבור $x>2$: $f'>0$. עלייה: $x<0$ או $x>2$.`,
      full: [
        String.raw`$f'(x)=1-\dfrac{8}{x^3}$. נבדוק סימן בכל אחד מהתחומים שנקודת האי-הגדרה $x=0$ ונקודת הקיצון $x=2$ יוצרות.`,
        String.raw`$x<0$: $x^3<0$, לכן $-\dfrac{8}{x^3}>0$ ו-$f'(x)>1>0$ — עולה.`,
        String.raw`$0<x<2$: $x^3<8$, לכן $\dfrac{8}{x^3}>1$ ו-$f'(x)<0$ — יורדת.`,
        String.raw`$x>2$: $\dfrac{8}{x^3}<1$ ו-$f'(x)>0$ — עולה.`,
        String.raw`תחומי העלייה: $x<0$ או $x>2$. תחום הירידה: $0<x<2$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מעבירים משיק לגרף הפונקציה בנקודה שבה $x=1$. חשבו את שטח המשולש שהמשיק יוצר עם הצירים. (${ROUND})`,
      hints: [String.raw`$f(1)=5$ ו-$f'(1)=-7$. כתבו את משוואת המשיק.`, String.raw`המשיק: $y=-7x+12$. מצאו את נקודות החיתוך שלו עם שני הצירים.`],
      check: { kind: 'numeric', answer: 10.285714286, verify: "(1+4/1^2 - deriv('x+4/x^2', 1)*1)^2 / (2*abs(deriv('x+4/x^2', 1)))" },
      short: String.raw`המשיק $y=-7x+12$ חותך את הצירים ב-$(0,12)$ וב-$\left(\dfrac{12}{7},0\right)$; $S=\dfrac12\cdot 12\cdot\dfrac{12}{7}=\dfrac{72}{7}\approx 10.29$.`,
      full: [
        String.raw`$f(1)=1+4=5$, $\;f'(1)=1-8=-7$.`,
        String.raw`משוואת המשיק: $y-5=-7(x-1)$, כלומר $y=-7x+12$.`,
        String.raw`חיתוך עם ציר ה-$y$: $(0,12)$. חיתוך עם ציר ה-$x$: $-7x+12=0\ \Rightarrow\ x=\dfrac{12}{7}$.`,
        String.raw`המשולש ישר זווית (בראשית), וניצביו $12$ ו-$\dfrac{12}{7}$: $S=\dfrac12\cdot 12\cdot\dfrac{12}{7}=\dfrac{72}{7}\approx 10.29$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, ציר ה-$x$ והישרים $x=1$ ו-$x=4$.`,
      hints: [String.raw`בתחום $1\le x\le 4$ הפונקציה חיובית (הערך המינימלי שלה שם הוא $3$).`, String.raw`$\displaystyle\int\left(x+4x^{-2}\right)dx=\dfrac{x^2}{2}-\dfrac{4}{x}+C$.`],
      check: { kind: 'numeric', answer: 10.5, verify: "integrate('x+4/x^2', 1, 4)" },
      short: String.raw`$S=\left[\dfrac{x^2}{2}-\dfrac{4}{x}\right]_1^4=(8-1)-\left(\dfrac12-4\right)=10.5$.`,
      full: [
        String.raw`עבור $x>0$ הערך המינימלי של $f$ הוא $3>0$, ולכן הגרף מעל ציר ה-$x$ בכל התחום $1\le x\le 4$.`,
        String.raw`$\displaystyle\int\left(x+4x^{-2}\right)dx=\dfrac{x^2}{2}-\dfrac{4}{x}+C$.`,
        String.raw`$S=\left[\dfrac{x^2}{2}-\dfrac{4}{x}\right]_1^4=\left(8-1\right)-\left(\dfrac12-4\right)=7+3.5=10.5$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cbx-11',
  level: 3,
  topicId: T,
  subtopicIds: ['diff-rules', 'diff-investigation', 'diff-tangent-on-graph', 'int-trig', 'int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=x-\sin 2x$ בתחום $0\le x\le\pi$. (${SHORT_PIECE})`,
  diagram: { kind: 'plot', xRange: [-0.4, 3.5], yRange: [-1.2, 4], functions: [{ expr: F11, label: 'f', domain: [1.0, 1.4] }], points: [{ x: PI, y: 0, label: 'π' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.4, 3.5],
    yRange: [-1.2, 4],
    functions: [{ expr: F11, label: 'f', domain: [0, PI] }, { expr: 'x', label: 'y=x', domain: [-0.3, 3.4], dashed: true }, { expr: '-x', domain: [-0.3, 1.1], dashed: true }, { expr: '3*x-pi', domain: [0.7, 2.3], dashed: true }],
    shade: [{ between: ['x', F11], from: 0, to: PI / 2 }],
    points: [{ x: PI / 6, y: PI / 6 - Math.sqrt(3) / 2, label: 'π/6' }, { x: (5 * PI) / 6, y: (5 * PI) / 6 + Math.sqrt(3) / 2, label: '5π/6' }, { x: PI / 2, y: PI / 2, label: 'π/2' }, { x: PI / 4, y: -PI / 4, label: '(π/4, -π/4)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $f'(x)=4\sin^2 x-1$.`,
      hints: [String.raw`$(\sin 2x)'=2\cos 2x$.`, String.raw`השתמשו בזהות $\cos 2x=1-2\sin^2 x$.`],
      check: { kind: 'self' },
      short: String.raw`$f'(x)=1-2\cos 2x=1-2(1-2\sin^2 x)=4\sin^2 x-1$.`,
      full: [String.raw`$f'(x)=1-2\cos 2x$ (נגזרת של פונקציה מורכבת: $(\sin 2x)'=\cos 2x\cdot 2$).`, String.raw`לפי הזהות $\cos 2x=1-2\sin^2 x$: $f'(x)=1-2(1-2\sin^2 x)=1-2+4\sin^2 x$.`, String.raw`$f'(x)=4\sin^2 x-1$. ∎`],
    },
    {
      label: 'ב',
      prompt: String.raw`לפונקציה יש נקודת מינימום מקומי אחת בתוך התחום ($0<x<\pi$). מצאו את שיעור ה-$x$ שלה. (${ROUND})`,
      hints: [String.raw`$f'(x)=0$ כאשר $\sin^2 x=\dfrac14$. בתחום $0<x<\pi$ הסינוס חיובי.`, String.raw`נקודות החשד בתחום: $x=\dfrac{\pi}{6}$ ו-$x=\dfrac{5\pi}{6}$. בדקו את סימן הנגזרת משני צדי כל אחת.`],
      check: { kind: 'numeric', answer: 0.523598776, tol: 0.005, verify: "root('1-2*cos(2*x)', 0, 1.5)" },
      short: String.raw`$\sin x=\dfrac12\ \Rightarrow\ x=\dfrac{\pi}{6},\dfrac{5\pi}{6}$; הנגזרת עוברת משלילית לחיובית ב-$x=\dfrac{\pi}{6}$.`,
      full: [
        String.raw`$4\sin^2 x-1=0\ \Rightarrow\ \sin x=\pm\dfrac12$. בתחום $0<x<\pi$ מתקיים $\sin x>0$, ולכן $\sin x=\dfrac12$.`,
        String.raw`$x=\dfrac{\pi}{6}$ או $x=\dfrac{5\pi}{6}$.`,
        String.raw`סימן $f'(x)=4\sin^2 x-1$: עבור $0<x<\dfrac{\pi}{6}$ מתקיים $\sin x<\dfrac12$ ולכן $f'<0$; עבור $\dfrac{\pi}{6}<x<\dfrac{5\pi}{6}$ מתקיים $\sin x>\dfrac12$ ולכן $f'>0$; עבור $\dfrac{5\pi}{6}<x<\pi$ שוב $f'<0$.`,
        String.raw`לכן: מינימום מקומי ב-$x=\dfrac{\pi}{6}\approx 0.52$ ומקסימום מקומי ב-$x=\dfrac{5\pi}{6}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הערך המקסימלי (המוחלט) של הפונקציה בתחום. (אפשר להקליד ביטוי עם pi ו-sqrt, או לעגל לשתי ספרות אחרי הנקודה.)`,
      hints: [String.raw`המועמדים: נקודת המקסימום המקומי $x=\dfrac{5\pi}{6}$ וקצות התחום. חשבו את ערכי הפונקציה והשוו.`, String.raw`$\sin\dfrac{5\pi}{3}=-\dfrac{\sqrt3}{2}$.`],
      check: { kind: 'numeric', answer: 3.484019282, tol: 0.005, verify: `(${R11}) - sin(2*(${R11}))` },
      short: String.raw`$f\left(\dfrac{5\pi}{6}\right)=\dfrac{5\pi}{6}+\dfrac{\sqrt3}{2}\approx 3.48$, גדול מ-$f(0)=0$ ומ-$f(\pi)=\pi$.`,
      full: [
        String.raw`$f\left(\dfrac{5\pi}{6}\right)=\dfrac{5\pi}{6}-\sin\dfrac{5\pi}{3}=\dfrac{5\pi}{6}+\dfrac{\sqrt3}{2}\approx 3.48$.`,
        String.raw`בקצוות: $f(0)=0$ ו-$f(\pi)=\pi-\sin 2\pi=\pi\approx 3.14$.`,
        String.raw`הערך הגדול ביותר הוא $\dfrac{5\pi}{6}+\dfrac{\sqrt3}{2}\approx 3.48$, וזהו המקסימום המוחלט.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מהו הערך המינימלי (המוחלט) של הפונקציה בתחום, והיכן הוא מתקבל?`,
      hints: [String.raw`השוו את ערך הפונקציה בנקודת המינימום המקומי לערכיה בקצות התחום.`, String.raw`$f\left(\dfrac{\pi}{6}\right)=\dfrac{\pi}{6}-\dfrac{\sqrt3}{2}$. האם המספר הזה חיובי או שלילי?`],
      check: { kind: 'choice', options: [String.raw`$0$, ב-$x=0$`, String.raw`$\dfrac{\pi}{6}-\dfrac{\sqrt3}{2}$, ב-$x=\dfrac{\pi}{6}$`, String.raw`$\dfrac{\pi}{6}+\dfrac{\sqrt3}{2}$, ב-$x=\dfrac{\pi}{6}$`, String.raw`$0$, ב-$x=0$ וב-$x=\pi$`], correct: 1 },
      short: String.raw`$f\left(\dfrac{\pi}{6}\right)=\dfrac{\pi}{6}-\dfrac{\sqrt3}{2}\approx -0.34<0=f(0)$: המינימום המוחלט מתקבל ב-$x=\dfrac{\pi}{6}$.`,
      full: [
        String.raw`$f\left(\dfrac{\pi}{6}\right)=\dfrac{\pi}{6}-\sin\dfrac{\pi}{3}=\dfrac{\pi}{6}-\dfrac{\sqrt3}{2}\approx 0.52-0.87=-0.34$.`,
        String.raw`בקצוות: $f(0)=0$ (הפונקציה יורדת ממנו, ולכן זהו מקסימום קצה) ו-$f(\pi)=\pi$.`,
        String.raw`הערך הקטן ביותר הוא $\dfrac{\pi}{6}-\dfrac{\sqrt3}{2}\approx -0.34$, והוא מתקבל ב-$x=\dfrac{\pi}{6}$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מעבירים שני משיקים לגרף הפונקציה: האחד בנקודה שבה $x=0$ והאחר בנקודה שבה $x=\dfrac{\pi}{2}$. מצאו את שיעור ה-$y$ של נקודת המפגש של שני המשיקים. (${ROUND})`,
      hints: [String.raw`$f'(0)=-1$ ו-$f(0)=0$; $f'\left(\dfrac{\pi}{2}\right)=3$ ו-$f\left(\dfrac{\pi}{2}\right)=\dfrac{\pi}{2}$.`, String.raw`המשיקים: $y=-x$ ו-$y=3x-\pi$. השוו ביניהם.`],
      check: { kind: 'numeric', answer: -0.785398163, tol: 0.005, verify: `deriv('${F11}', 0) * (deriv('${F11}', pi/2)*pi/2 - (pi/2 - sin(pi))) / (deriv('${F11}', pi/2) - deriv('${F11}', 0))` },
      short: String.raw`$y=-x$ ו-$y=3x-\pi$ נפגשים ב-$x=\dfrac{\pi}{4}$, $y=-\dfrac{\pi}{4}\approx -0.79$.`,
      full: [
        String.raw`$f'(0)=4\sin^2 0-1=-1$ ו-$f(0)=0$, ולכן המשיק ב-$(0,0)$ הוא $y=-x$.`,
        String.raw`$f'\left(\dfrac{\pi}{2}\right)=4\cdot 1-1=3$ ו-$f\left(\dfrac{\pi}{2}\right)=\dfrac{\pi}{2}-\sin\pi=\dfrac{\pi}{2}$, ולכן המשיק הוא $y-\dfrac{\pi}{2}=3\left(x-\dfrac{\pi}{2}\right)$, כלומר $y=3x-\pi$.`,
        String.raw`$-x=3x-\pi\ \Rightarrow\ 4x=\pi\ \Rightarrow\ x=\dfrac{\pi}{4}$.`,
        String.raw`$y=-\dfrac{\pi}{4}\approx -0.79$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה והישר $y=x$ בתחום $0\le x\le\dfrac{\pi}{2}$.`,
      hints: [String.raw`ההפרש בין הישר לפונקציה הוא $x-(x-\sin 2x)=\sin 2x$. מה סימנו בתחום $0\le x\le\dfrac{\pi}{2}$?`, String.raw`$\displaystyle\int\sin 2x\,dx=-\dfrac{\cos 2x}{2}+C$.`],
      check: { kind: 'numeric', answer: 1, verify: `integrate('x-(${F11})', 0, root('x-(${F11})', 1, 2))` },
      short: String.raw`$S=\displaystyle\int_0^{\pi/2}\sin 2x\,dx=\left[-\dfrac{\cos 2x}{2}\right]_0^{\pi/2}=\dfrac12+\dfrac12=1$.`,
      full: [
        String.raw`נקודות המפגש של הגרף עם הישר: $x-\sin 2x=x\ \Rightarrow\ \sin 2x=0\ \Rightarrow\ x=0,\ \dfrac{\pi}{2},\ \pi$ (בתחום).`,
        String.raw`עבור $0<x<\dfrac{\pi}{2}$ מתקיים $\sin 2x>0$, ולכן הישר $y=x$ מעל גרף הפונקציה.`,
        String.raw`$S=\displaystyle\int_0^{\pi/2}\big(x-(x-\sin 2x)\big)\,dx=\int_0^{\pi/2}\sin 2x\,dx=\left[-\dfrac{\cos 2x}{2}\right]_0^{\pi/2}$.`,
        String.raw`$S=-\dfrac{\cos\pi}{2}+\dfrac{\cos 0}{2}=\dfrac12+\dfrac12=1$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cbx-12',
  level: 3,
  topicId: T,
  subtopicIds: ['diff-graphical-extrema', 'diff-tangent-on-graph', 'int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=(x-4)^2$. הנקודה $P$ נמצאת על גרף הפונקציה, ושיעור ה-$x$ שלה הוא $t$, $0<t<4$. מהנקודה $P$ מורידים אנך לציר ה-$x$, שפוגש אותו בנקודה $A$. $O$ היא ראשית הצירים (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-1, 6],
    yRange: [-2, 18],
    functions: [{ expr: '(x-4)^2', label: 'f', domain: [-0.2, 5.6] }, seg(0, 0, 2.5, 2.25), seg(2.5, 0, 2.5, 2.25)],
    points: [{ x: 2.5, y: 2.25, label: 'P' }, { x: 2.5, y: 0, label: 'A' }, { x: 0, y: 0, label: 'O' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1, 6],
    yRange: [-2, 18],
    functions: [{ expr: '(x-4)^2', label: 'f', domain: [-0.2, 5.6] }, seg(0, 0, 4 / 3, 64 / 9), seg(4 / 3, 0, 4 / 3, 64 / 9), seg(4 / 3, 64 / 9, 8 / 3, 0, true)],
    points: [{ x: 4 / 3, y: 64 / 9, label: 'P(4/3, 64/9)' }, { x: 4 / 3, y: 0, label: 'A' }, { x: 8 / 3, y: 0, label: 'B' }, { x: 0, y: 0, label: 'O' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה ושני הצירים. (${ROUND})`,
      hints: [String.raw`הגרף פוגש את ציר ה-$x$ ב-$x=4$ (נקודת המינימום). השטח הוא $\displaystyle\int_0^4 (x-4)^2\,dx$.`, String.raw`$\displaystyle\int (x-4)^2\,dx=\dfrac{(x-4)^3}{3}+C$.`],
      check: { kind: 'numeric', answer: 21.333333333, verify: "integrate('(x-4)^2', 0, root('2*(x-4)', 0, 10))" },
      short: String.raw`$S=\displaystyle\int_0^4 (x-4)^2\,dx=\left[\dfrac{(x-4)^3}{3}\right]_0^4=0-\left(-\dfrac{64}{3}\right)=\dfrac{64}{3}$.`,
      full: [
        String.raw`$(x-4)^2=0$ רק כאשר $x=4$, והפונקציה אי-שלילית, ולכן השטח נמצא בין $x=0$ ל-$x=4$.`,
        String.raw`$S=\displaystyle\int_0^4 (x-4)^2\,dx=\left[\dfrac{(x-4)^3}{3}\right]_0^4$ (אפשר גם לפתוח סוגריים: $x^2-8x+16$).`,
        String.raw`$S=0-\dfrac{(-4)^3}{3}=\dfrac{64}{3}\approx 21.33$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`איזו פונקציה מתארת את שטח המשולש $OAP$?`,
      hints: [String.raw`המשולש ישר זווית ב-$A$: הניצבים הם $OA$ ו-$AP$.`, String.raw`$OA=t$ ו-$AP=f(t)=(t-4)^2$.`],
      check: { kind: 'choice', options: [String.raw`$S(t)=t(t-4)^2$`, String.raw`$S(t)=\dfrac{t(t-4)^2}{2}$`, String.raw`$S(t)=\dfrac{t(4-t)}{2}$`, String.raw`$S(t)=\dfrac{(t-4)^2}{2}$`], correct: 1 },
      short: String.raw`$OA=t$, $AP=(t-4)^2$, ולכן $S(t)=\dfrac{t(t-4)^2}{2}$.`,
      full: [String.raw`$P(t,(t-4)^2)$ ו-$A(t,0)$.`, String.raw`$OA=t$ (כי $t>0$), $AP=(t-4)^2$, והזווית $OAP$ ישרה.`, String.raw`$S(t)=\dfrac{OA\cdot AP}{2}=\dfrac{t(t-4)^2}{2}$, עבור $0<t<4$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $t$ שעבורו שטח המשולש $OAP$ מקסימלי. (${ROUND})`,
      hints: [String.raw`גזרו את $S(t)$ כמכפלה: $S'(t)=\dfrac{(t-4)^2+2t(t-4)}{2}$.`, String.raw`הוציאו גורם משותף $(t-4)$: $S'(t)=\dfrac{(t-4)(3t-4)}{2}$.`],
      check: { kind: 'numeric', answer: 1.333333333, verify: R12 },
      short: String.raw`$S'(t)=\dfrac{(t-4)(3t-4)}{2}=0\ \Rightarrow\ t=\dfrac43$ (בתחום); הנגזרת עוברת מחיובית לשלילית: מקסימום.`,
      full: [
        String.raw`$S'(t)=\dfrac12\Big[(t-4)^2+t\cdot 2(t-4)\Big]=\dfrac12(t-4)(t-4+2t)=\dfrac{(t-4)(3t-4)}{2}$.`,
        String.raw`$S'(t)=0\ \Rightarrow\ t=4$ או $t=\dfrac43$. בתחום $0<t<4$: $t=\dfrac43$.`,
        String.raw`עבור $0<t<\dfrac43$: $(t-4)<0$ ו-$(3t-4)<0$, ולכן $S'>0$. עבור $\dfrac43<t<4$: $(t-4)<0$ ו-$(3t-4)>0$, ולכן $S'<0$.`,
        String.raw`לכן ב-$t=\dfrac43$ יש מקסימום.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המקסימלי של המשולש $OAP$. (${ROUND})`,
      hints: [String.raw`הציבו $t=\dfrac43$ ב-$S(t)$. שימו לב: $\dfrac43-4=-\dfrac83$.`],
      check: { kind: 'numeric', answer: 4.740740741, verify: `(${R12})*((${R12})-4)^2/2` },
      short: String.raw`$S\left(\dfrac43\right)=\dfrac12\cdot\dfrac43\cdot\dfrac{64}{9}=\dfrac{128}{27}\approx 4.74$.`,
      full: [String.raw`$AP=\left(\dfrac43-4\right)^2=\left(-\dfrac83\right)^2=\dfrac{64}{9}$.`, String.raw`$S_{\max}=\dfrac12\cdot\dfrac43\cdot\dfrac{64}{9}=\dfrac{128}{27}\approx 4.74$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`עבור הנקודה $P$ שמצאתם (זו שבה שטח המשולש מקסימלי), מעבירים משיק לגרף הפונקציה ב-$P$. המשיק חותך את ציר ה-$x$ בנקודה $B$. מצאו את שיעור ה-$x$ של $B$. (${ROUND})`,
      hints: [String.raw`$f'(x)=2(x-4)$. חשבו את השיפוע ב-$x=\dfrac43$.`, String.raw`המשיק: $y-\dfrac{64}{9}=-\dfrac{16}{3}\left(x-\dfrac43\right)$. הציבו $y=0$.`],
      check: { kind: 'numeric', answer: 2.666666667, verify: `(${R12}) - ((${R12})-4)^2/deriv('(x-4)^2', ${R12})` },
      short: String.raw`$f'\left(\dfrac43\right)=-\dfrac{16}{3}$; מהצבת $y=0$ במשיק: $x-\dfrac43=\dfrac43$, כלומר $x_B=\dfrac83$.`,
      full: [
        String.raw`$f'(x)=2(x-4)$, ולכן $f'\left(\dfrac43\right)=2\cdot\left(-\dfrac83\right)=-\dfrac{16}{3}$.`,
        String.raw`משוואת המשיק: $y-\dfrac{64}{9}=-\dfrac{16}{3}\left(x-\dfrac43\right)$.`,
        String.raw`עבור $y=0$: $-\dfrac{64}{9}=-\dfrac{16}{3}\left(x-\dfrac43\right)\ \Rightarrow\ x-\dfrac43=\dfrac{64}{9}\cdot\dfrac{3}{16}=\dfrac43$.`,
        String.raw`$x_B=\dfrac83\approx 2.67$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`הוכיחו ששטח המשולש $PAB$ שווה לשטח המשולש $OAP$ (עבור אותה נקודה $P$).`,
      hints: [String.raw`לשני המשולשים אותו גובה $AP$. השוו את הבסיסים $OA$ ו-$AB$.`],
      check: { kind: 'self' },
      short: String.raw`$OA=\dfrac43$ ו-$AB=\dfrac83-\dfrac43=\dfrac43$; לשני המשולשים אותו גובה $AP$, ולכן שטחיהם שווים ($\dfrac{128}{27}$).`,
      full: [
        String.raw`$O(0,0)$, $A\left(\dfrac43,0\right)$, $B\left(\dfrac83,0\right)$ נמצאות על ציר ה-$x$, ו-$PA$ מאונך לציר.`,
        String.raw`$OA=\dfrac43$, $\;AB=\dfrac83-\dfrac43=\dfrac43$, ולכן $OA=AB$.`,
        String.raw`$PA$ הוא גובה משותף לשני המשולשים (לבסיסים $OA$ ו-$AB$).`,
        String.raw`$S_{PAB}=\dfrac{AB\cdot AP}{2}=\dfrac{OA\cdot AP}{2}=S_{OAP}=\dfrac{128}{27}$. ∎`,
      ],
    },
  ],
};

export const calcBagrutMix: ExerciseSet = {
  id: 'calc-bagrut-mix',
  questionnaire: '35581',
  title: 'חדו״א: סט מסכם',
  topicIds: ['differential-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
