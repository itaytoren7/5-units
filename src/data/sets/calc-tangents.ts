import type { Exercise, ExerciseSet } from './types';

/**
 * סט: משיקים (שאלון 35581).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות רב-סעיפיות בסגנון בגרות. זוויות ברדיאנים.
 */

const T = 'differential-calculus';
const ON = ['diff-tangent-on-graph'];
const EXT = ['diff-tangent-on-graph', 'diff-tangent-external'];
const ROUND = 'אפשר להקליד ביטוי מדויק או לעגל לשתי ספרות אחרי הנקודה.';

/* verify: values recomputed from the givens */
const F5 = 'x^3-3*x^2+4';
/** e6: the second point where f'(x) = -1. */
const R6 = "root('-4/(x-1)^2+1', -4, 0.5)";
/** e7: the point where f'(x) = 1/3. */
const R7 = "root('1/sqrt(2*x+3)-1/3', 0, 10)";
/** e8: the slope of the tangent at x = pi/2. */
const M8 = "deriv('2*sin(2*x)+1', pi/2)";
/** e9: the system 2a+b=-7, 4a+b=-13 (from f(2)=-4, f'(2)=-1), solved by Cramer's rule. */
const A9 = '(det([[(-4-8-2)/2, 1], [-1-12, 1]]) / det([[2, 1], [4, 1]]))';
const B9 = '(det([[2, (-4-8-2)/2], [4, -1-12]]) / det([[2, 1], [4, 1]]))';
/** e10: the tangency condition f(t)-(-2) = f'(t)*(t-1), with x in the role of t. */
const C10 = '(x^2-3*x+4+2)-(2*x-3)*(x-1)';
/** e11: the tangent at x passes through (0, 2). */
const R11 = "root('(1-4/x^2)*(0-x)+x+4/x-2', 1, 10)";
/** e12: the tangent at x passes through (-4, 0). */
const R12 = "root('4*sqrt(x)-(2/sqrt(x))*(x+4)', 1, 10)";
const M12 = `deriv('4*sqrt(x)', ${R12})`;

const e1: Exercise = {
  id: 'ctg-1',
  level: 1,
  topicId: T,
  subtopicIds: ['diff-derivative-concept', 'diff-tangent-on-graph'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-4x+1$. הנקודה $A$ נמצאת על גרף הפונקציה, ושיעור ה-$x$ שלה הוא $2$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-3, 3.2], yRange: [-6, 10], functions: [{ expr: 'x^3-4*x+1', label: 'f' }], points: [{ x: 2, y: 1, label: 'A' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3, 3.2],
    yRange: [-6, 10],
    functions: [{ expr: 'x^3-4*x+1', label: 'f' }, { expr: '8*x-15', dashed: true }],
    points: [{ x: 2, y: 1, label: 'A' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיפוע המשיק לגרף הפונקציה בנקודה $A$.`,
      hints: [String.raw`שיפוע המשיק בנקודה שווה לערך הנגזרת באותה נקודה.`, String.raw`$f'(x)=3x^2-4$. הציבו $x=2$.`],
      check: { kind: 'numeric', answer: 8, verify: "deriv('x^3-4*x+1', 2)" },
      short: String.raw`שיפוע המשיק הוא $f'(2)$: $f'(x)=3x^2-4$, ולכן $m=3\cdot 4-4=8$.`,
      full: [
        String.raw`שיפוע המשיק לגרף בנקודה ששיעור ה-$x$ שלה $x_0$ הוא $f'(x_0)$.`,
        String.raw`$f'(x)=3x^2-4$.`,
        String.raw`$m=f'(2)=3\cdot 2^2-4=12-4=8$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'ctg-2',
  level: 1,
  topicId: T,
  subtopicIds: ON,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{6}{x}$. הנקודה $A(2,3)$ נמצאת על גרף הפונקציה (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-5, 7],
    yRange: [-8, 9],
    functions: [{ expr: '6/x', label: 'f', domain: [0.4, 7] }, { expr: '6/x', domain: [-5, -0.4] }],
    asymptotes: [{ x: 0 }],
    points: [{ x: 2, y: 3, label: 'A' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-5, 7],
    yRange: [-8, 9],
    functions: [{ expr: '6/x', label: 'f', domain: [0.4, 7] }, { expr: '6/x', domain: [-5, -0.4] }, { expr: '-1.5*x+6', dashed: true }],
    asymptotes: [{ x: 0 }],
    points: [{ x: 2, y: 3, label: 'A' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המשיק לגרף הפונקציה בנקודה $A$?`,
      hints: [
        String.raw`למשוואת משיק צריך נקודה ושיפוע. הנקודה נתונה, והשיפוע הוא $f'(2)$.`,
        String.raw`$f'(x)=-\dfrac{6}{x^2}$, ולכן $f'(2)=-1.5$.`,
        String.raw`הציבו בנוסחה $y-y_0=m(x-x_0)$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$y=-1.5x+6$`, String.raw`$y=-1.5x+3$`, String.raw`$y=-3x+9$`, String.raw`$y=1.5x$`], correct: 0 },
      short: String.raw`$f'(x)=-\dfrac{6}{x^2}$, $m=f'(2)=-1.5$; $y-3=-1.5(x-2)$, כלומר $y=-1.5x+6$.`,
      full: [
        String.raw`$f(x)=6x^{-1}$, ולכן $f'(x)=-6x^{-2}=-\dfrac{6}{x^2}$.`,
        String.raw`שיפוע המשיק: $m=f'(2)=-\dfrac{6}{4}=-1.5$.`,
        String.raw`משוואת ישר דרך $A(2,3)$ בשיפוע $-1.5$: $y-3=-1.5(x-2)$.`,
        String.raw`$y=-1.5x+3+3=-1.5x+6$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'ctg-3',
  level: 1,
  topicId: T,
  subtopicIds: ON,
  intro: String.raw`נתונה הפונקציה $f(x)=3\sqrt{x}$, המוגדרת עבור $x\ge 0$. משיק לגרף הפונקציה מקביל לישר $y=\dfrac{1}{2}x-1$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-2, 16],
    yRange: [-3, 13],
    functions: [{ expr: '3*sqrt(x)', label: 'f', domain: [0, 16] }, { expr: '0.5*x-1', dashed: true }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-2, 16],
    yRange: [-3, 13],
    functions: [{ expr: '3*sqrt(x)', label: 'f', domain: [0, 16] }, { expr: '0.5*x-1', dashed: true }, { expr: '0.5*x+4.5' }],
    points: [{ x: 9, y: 9, label: '(9, 9)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת ההשקה.`,
      hints: [String.raw`לישרים מקבילים יש אותו שיפוע, ולכן שיפוע המשיק הוא $\dfrac{1}{2}$.`, String.raw`פתרו את המשוואה $f'(x)=\dfrac{1}{2}$, כאשר $f'(x)=\dfrac{3}{2\sqrt{x}}$.`],
      check: { kind: 'numeric', answer: 9, verify: "root('3/(2*sqrt(x))-1/2', 1, 30)" },
      short: String.raw`$f'(x)=\dfrac{3}{2\sqrt{x}}=\dfrac{1}{2}\ \Rightarrow\ \sqrt{x}=3\ \Rightarrow\ x=9$.`,
      full: [
        String.raw`המשיק מקביל לישר $y=\dfrac{1}{2}x-1$, ולכן שיפועו $\dfrac{1}{2}$.`,
        String.raw`$f'(x)=3\cdot\dfrac{1}{2\sqrt{x}}=\dfrac{3}{2\sqrt{x}}$.`,
        String.raw`$\dfrac{3}{2\sqrt{x}}=\dfrac{1}{2}\ \Rightarrow\ 2\sqrt{x}=6\ \Rightarrow\ \sqrt{x}=3\ \Rightarrow\ x=9$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'ctg-4',
  level: 1,
  topicId: T,
  subtopicIds: ON,
  intro: String.raw`נתונה הפונקציה $f(x)=4\sin x$ ($x$ ברדיאנים). בנקודה $A$ שעל גרף הפונקציה, ששיעור ה-$x$ שלה הוא $\dfrac{\pi}{3}$, מעבירים משיק לגרף, ודרך $A$ מעבירים ישר המאונך למשיק (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-1.5, 4.5], yRange: [-3, 5.5], functions: [{ expr: '4*sin(x)', label: 'f' }], points: [{ x: 1.0472, y: 3.4641, label: 'A' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.5, 4.5],
    yRange: [-3, 5.5],
    functions: [{ expr: '4*sin(x)', label: 'f' }, { expr: '2*(x-1.0472)+3.4641', dashed: true }, { expr: '-0.5*(x-1.0472)+3.4641' }],
    points: [{ x: 1.0472, y: 3.4641, label: 'A' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיפוע הישר המאונך למשיק.`,
      hints: [String.raw`מצאו תחילה את שיפוע המשיק: $f'\!\left(\dfrac{\pi}{3}\right)$.`, String.raw`מכפלת השיפועים של שני ישרים מאונכים היא $-1$.`],
      check: { kind: 'numeric', answer: -0.5, verify: "-1/deriv('4*sin(x)', pi/3)" },
      short: String.raw`$f'(x)=4\cos x$, שיפוע המשיק $4\cos\dfrac{\pi}{3}=2$, ולכן שיפוע המאונך הוא $-\dfrac{1}{2}$.`,
      full: [
        String.raw`$f'(x)=4\cos x$.`,
        String.raw`שיפוע המשיק ב-$A$: $m=4\cos\dfrac{\pi}{3}=4\cdot\dfrac{1}{2}=2$.`,
        String.raw`לישר מאונך: $m\cdot m_{\perp}=-1$, ולכן $m_{\perp}=-\dfrac{1}{2}$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'ctg-5',
  level: 2,
  topicId: T,
  subtopicIds: ['diff-tangent-on-graph', 'diff-intersections-monotonicity'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-3x^2+4$. בנקודה $A$ שעל גרף הפונקציה, ששיעור ה-$x$ שלה הוא $3$, מעבירים משיק לגרף (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-3.6, 4.4], yRange: [-56, 22], functions: [{ expr: F5, label: 'f' }], points: [{ x: 3, y: 4, label: 'A' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3.6, 4.4],
    yRange: [-56, 22],
    functions: [{ expr: F5, label: 'f' }, { expr: '9*x-23', dashed: true }],
    points: [{ x: 3, y: 4, label: 'A' }, { x: -3, y: -50, label: '(-3, -50)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיפוע המשיק בנקודה $A$.`,
      hints: [String.raw`$f'(x)=3x^2-6x$. הציבו $x=3$.`],
      check: { kind: 'numeric', answer: 9, verify: `deriv('${F5}', 3)` },
      short: String.raw`$f'(x)=3x^2-6x$, ולכן $m=f'(3)=27-18=9$.`,
      full: [String.raw`$f'(x)=3x^2-6x$.`, String.raw`$m=f'(3)=3\cdot 9-6\cdot 3=27-18=9$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מהי משוואת המשיק בנקודה $A$?`,
      hints: [String.raw`מצאו את שיעור ה-$y$ של $A$: הציבו $x=3$ בפונקציה עצמה (לא בנגזרת).`, String.raw`$A(3,4)$ והשיפוע $9$. הציבו ב-$y-y_0=m(x-x_0)$.`],
      check: { kind: 'choice', options: [String.raw`$y=9x+4$`, String.raw`$y=9x-31$`, String.raw`$y=9x-23$`, String.raw`$y=4x-3$`], correct: 2 },
      short: String.raw`$f(3)=4$, ולכן $y-4=9(x-3)$, כלומר $y=9x-23$.`,
      full: [
        String.raw`$f(3)=27-27+4=4$, כלומר $A(3,4)$.`,
        String.raw`$y-4=9(x-3)$.`,
        String.raw`$y=9x-27+4=9x-23$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`המשיק חותך את גרף הפונקציה בנקודה נוספת $B$. מצאו את שיעור ה-$x$ של $B$.`,
      hints: [
        String.raw`השוו בין הפונקציה למשיק: $x^3-3x^2+4=9x-23$.`,
        String.raw`מתקבלת המשוואה $x^3-3x^2-9x+27=0$. הוציאו גורם משותף בזוגות.`,
        String.raw`$x^2(x-3)-9(x-3)=0$.`,
      ],
      check: { kind: 'numeric', answer: -3, verify: `root(concat('${F5}-((', string(deriv('${F5}', 3)), ')*(x-3)+(3^3-3*3^2+4))'), -5, 0)` },
      short: String.raw`$x^3-3x^2-9x+27=0\ \Rightarrow\ (x-3)^2(x+3)=0$; הנקודה הנוספת: $x=-3$.`,
      full: [
        String.raw`בנקודות המשותפות: $x^3-3x^2+4=9x-23$, כלומר $x^3-3x^2-9x+27=0$.`,
        String.raw`$x^2(x-3)-9(x-3)=0\ \Rightarrow\ (x-3)(x^2-9)=0\ \Rightarrow\ (x-3)^2(x+3)=0$.`,
        String.raw`$x=3$ היא נקודת ההשקה $A$ (פתרון כפול), ולכן $x_B=-3$.`,
        String.raw`בדיקה: $f(-3)=-27-27+4=-50$, ובמשיק: $9\cdot(-3)-23=-50$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'ctg-6',
  level: 2,
  topicId: T,
  subtopicIds: ON,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x+3}{x-1}$, המוגדרת עבור $x\ne 1$. לגרף הפונקציה יש שני משיקים המקבילים לישר $y=-x+5$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-6, 8],
    yRange: [-7, 9],
    functions: [{ expr: '(x+3)/(x-1)', label: 'f', domain: [1.4, 8] }, { expr: '(x+3)/(x-1)', domain: [-6, 0.6] }, { expr: '-x+5', dashed: true }],
    asymptotes: [{ x: 1 }, { y: 1 }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-6, 8],
    yRange: [-7, 9],
    functions: [{ expr: '(x+3)/(x-1)', label: 'f', domain: [1.4, 8] }, { expr: '(x+3)/(x-1)', domain: [-6, 0.6] }, { expr: '-x+5', dashed: true }, { expr: '-x+6' }, { expr: '-x-2' }],
    asymptotes: [{ x: 1 }, { y: 1 }],
    points: [{ x: 3, y: 3, label: '(3, 3)' }, { x: -1, y: -1, label: '(-1, -1)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת ההשקה שנמצאת מימין לאסימפטוטה האנכית.`,
      hints: [
        String.raw`שיפוע שני המשיקים הוא $-1$. גזרו לפי כלל המנה ופתרו $f'(x)=-1$.`,
        String.raw`$f'(x)=\dfrac{(x-1)-(x+3)}{(x-1)^2}=-\dfrac{4}{(x-1)^2}$.`,
        String.raw`$(x-1)^2=4$. בחרו את הפתרון שמקיים $x>1$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: "root('-4/(x-1)^2+1', 1.5, 6)" },
      short: String.raw`$f'(x)=-\dfrac{4}{(x-1)^2}=-1\ \Rightarrow\ (x-1)^2=4\ \Rightarrow\ x=3$ או $x=-1$; מימין לאסימפטוטה: $x=3$.`,
      full: [
        String.raw`כלל המנה: $f'(x)=\dfrac{1\cdot(x-1)-(x+3)\cdot 1}{(x-1)^2}=-\dfrac{4}{(x-1)^2}$.`,
        String.raw`המשיקים מקבילים לישר $y=-x+5$, ולכן $f'(x)=-1$.`,
        String.raw`$-\dfrac{4}{(x-1)^2}=-1\ \Rightarrow\ (x-1)^2=4\ \Rightarrow\ x-1=\pm 2$.`,
        String.raw`$x=3$ או $x=-1$. האסימפטוטה האנכית היא $x=1$, ולכן הנקודה המבוקשת היא $x=3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהי משוואת המשיק בנקודה שמצאתם בסעיף א?`,
      hints: [String.raw`$f(3)=\dfrac{6}{2}=3$. השיפוע הוא $-1$.`],
      check: { kind: 'choice', options: [String.raw`$y=-x+5$`, String.raw`$y=-x+6$`, String.raw`$y=-x+3$`, String.raw`$y=x$`], correct: 1 },
      short: String.raw`נקודת ההשקה $(3,3)$ והשיפוע $-1$: $y-3=-(x-3)$, כלומר $y=-x+6$.`,
      full: [String.raw`$f(3)=\dfrac{3+3}{3-1}=3$, כלומר נקודת ההשקה היא $(3,3)$.`, String.raw`$y-3=-1\cdot(x-3)\ \Rightarrow\ y=-x+6$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`המשיק השני חותך את ציר ה-$y$ בנקודה $(0,n)$. מצאו את $n$.`,
      hints: [String.raw`נקודת ההשקה השנייה היא ב-$x=-1$. מצאו את $f(-1)$.`, String.raw`כתבו את משוואת המשיק דרך $(-1,-1)$ בשיפוע $-1$ והציבו $x=0$.`],
      check: { kind: 'numeric', answer: -2, verify: `(${R6}+3)/(${R6}-1)+${R6}` },
      short: String.raw`$f(-1)=-1$; המשיק: $y+1=-(x+1)$, כלומר $y=-x-2$, ולכן $n=-2$.`,
      full: [
        String.raw`נקודת ההשקה השנייה: $x=-1$, $f(-1)=\dfrac{-1+3}{-1-1}=-1$.`,
        String.raw`$y-(-1)=-1\cdot(x-(-1))\ \Rightarrow\ y=-x-2$.`,
        String.raw`בהצבת $x=0$: $y=-2$, כלומר $n=-2$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'ctg-7',
  level: 2,
  topicId: T,
  subtopicIds: ON,
  intro: String.raw`נתונה הפונקציה $f(x)=\sqrt{2x+3}$, המוגדרת עבור $x\ge -1.5$. משיק לגרף הפונקציה מאונך לישר $y=-3x+2$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-7, 8],
    yRange: [-2, 6],
    functions: [{ expr: 'sqrt(2*x+3)', label: 'f', domain: [-1.5, 8] }, { expr: '-3*x+2', dashed: true }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-7, 8],
    yRange: [-2, 6],
    functions: [{ expr: 'sqrt(2*x+3)', label: 'f', domain: [-1.5, 8] }, { expr: '-3*x+2', dashed: true }, { expr: 'x/3+2' }],
    shade: [{ between: 'x/3+2', from: -6, to: 0 }],
    points: [{ x: 3, y: 3, label: '(3, 3)' }, { x: -6, y: 0, label: '-6' }, { x: 0, y: 2, label: '2' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיפוע המשיק.`,
      hints: [String.raw`מכפלת השיפועים של ישרים מאונכים היא $-1$.`],
      check: { kind: 'numeric', answer: 0.333333333, verify: '-1/(-3)' },
      short: String.raw`$m\cdot(-3)=-1\ \Rightarrow\ m=\dfrac{1}{3}$.`,
      full: [String.raw`שיפוע הישר הנתון הוא $-3$.`, String.raw`המשיק מאונך לו: $m\cdot(-3)=-1$, ולכן $m=\dfrac{1}{3}$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת ההשקה.`,
      hints: [String.raw`גזרו לפי כלל השרשרת: $f'(x)=\dfrac{2}{2\sqrt{2x+3}}=\dfrac{1}{\sqrt{2x+3}}$.`, String.raw`פתרו $\dfrac{1}{\sqrt{2x+3}}=\dfrac{1}{3}$.`],
      check: { kind: 'numeric', answer: 3, verify: R7 },
      short: String.raw`$f'(x)=\dfrac{1}{\sqrt{2x+3}}=\dfrac{1}{3}\ \Rightarrow\ 2x+3=9\ \Rightarrow\ x=3$.`,
      full: [
        String.raw`$f'(x)=\dfrac{1}{2\sqrt{2x+3}}\cdot 2=\dfrac{1}{\sqrt{2x+3}}$.`,
        String.raw`$\dfrac{1}{\sqrt{2x+3}}=\dfrac{1}{3}\ \Rightarrow\ \sqrt{2x+3}=3\ \Rightarrow\ 2x+3=9\ \Rightarrow\ x=3$.`,
        String.raw`$x=3$ נמצא בתחום ההגדרה, והנגזרת מוגדרת בו.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש שהמשיק יוצר עם שני הצירים.`,
      hints: [
        String.raw`מצאו את משוואת המשיק: נקודת ההשקה היא $(3,f(3))$ והשיפוע $\dfrac{1}{3}$.`,
        String.raw`המשיק: $y=\dfrac{1}{3}x+2$. מצאו את נקודות החיתוך שלו עם הצירים.`,
        String.raw`המשולש ישר-זווית, וניצביו מונחים על הצירים.`,
      ],
      check: { kind: 'numeric', answer: 6, verify: `(sqrt(2*${R7}+3)-${R7}/3)^2/(2*(1/3))` },
      short: String.raw`המשיק $y=\dfrac{1}{3}x+2$ חותך את הצירים ב-$(0,2)$ וב-$(-6,0)$; $S=\dfrac{6\cdot 2}{2}=6$.`,
      full: [
        String.raw`$f(3)=\sqrt{9}=3$, כלומר נקודת ההשקה היא $(3,3)$.`,
        String.raw`$y-3=\dfrac{1}{3}(x-3)\ \Rightarrow\ y=\dfrac{1}{3}x+2$.`,
        String.raw`חיתוך עם ציר ה-$y$: $(0,2)$. חיתוך עם ציר ה-$x$: $\dfrac{1}{3}x+2=0\ \Rightarrow\ x=-6$.`,
        String.raw`אורכי הניצבים $6$ ו-$2$, ולכן $S=\dfrac{6\cdot 2}{2}=6$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'ctg-8',
  level: 2,
  topicId: T,
  subtopicIds: ON,
  intro: String.raw`נתונה הפונקציה $f(x)=a\sin 2x+b$, כאשר $a$ ו-$b$ פרמטרים ($x$ ברדיאנים). הישר $y=4x+1$ משיק לגרף הפונקציה בנקודה ששיעור ה-$x$ שלה הוא $0$ (בשרטוט: המשיק הנתון ונקודת ההשקה).`,
  diagram: { kind: 'plot', xRange: [-1.2, 3.6], yRange: [-3, 6], functions: [{ expr: '4*x+1', label: 'y=4x+1' }], points: [{ x: 0, y: 1 }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.2, 3.6],
    yRange: [-3, 6],
    functions: [{ expr: '2*sin(2*x)+1', label: 'f' }, { expr: '4*x+1', dashed: true }, { expr: '-4*(x-1.5708)+1', dashed: true }],
    points: [{ x: 0, y: 1 }, { x: 1.5708, y: 1 }, { x: 0.7854, y: 4.1416, label: 'P' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`בנקודת ההשקה, שיפוע המשיק שווה לנגזרת: $f'(0)=4$.`, String.raw`$f'(x)=2a\cos 2x$.`],
      check: { kind: 'numeric', answer: 2, verify: "4/deriv('sin(2*x)', 0)" },
      short: String.raw`$f'(x)=2a\cos 2x$, ולכן $f'(0)=2a=4$ ו-$a=2$.`,
      full: [
        String.raw`$f'(x)=a\cdot\cos 2x\cdot 2=2a\cos 2x$ (כלל השרשרת).`,
        String.raw`שיפוע המשיק $y=4x+1$ הוא $4$, ולכן $f'(0)=4$.`,
        String.raw`$2a\cos 0=4\ \Rightarrow\ 2a=4\ \Rightarrow\ a=2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $b$.`,
      hints: [String.raw`נקודת ההשקה נמצאת גם על המשיק וגם על גרף הפונקציה.`, String.raw`על המשיק: $y=4\cdot 0+1=1$, ולכן $f(0)=1$.`],
      check: { kind: 'numeric', answer: 1, verify: '(4*0+1)-(4/2)*sin(2*0)' },
      short: String.raw`נקודת ההשקה היא $(0,1)$, ולכן $f(0)=a\sin 0+b=b=1$.`,
      full: [
        String.raw`נקודת ההשקה על המשיק: $y=4\cdot 0+1=1$, כלומר $(0,1)$.`,
        String.raw`הנקודה נמצאת גם על גרף הפונקציה: $f(0)=a\sin 0+b=b$.`,
        String.raw`לכן $b=1$, ו-$f(x)=2\sin 2x+1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מעבירים משיק נוסף לגרף הפונקציה, בנקודה ששיעור ה-$x$ שלה הוא $\dfrac{\pi}{2}$. שני המשיקים נפגשים בנקודה $P$. מצאו את שיעור ה-$x$ של $P$. ${ROUND}`,
      hints: [
        String.raw`מצאו את $f\!\left(\dfrac{\pi}{2}\right)$ ואת $f'\!\left(\dfrac{\pi}{2}\right)$, וכתבו את משוואת המשיק השני.`,
        String.raw`המשיק השני: $y-1=-4\left(x-\dfrac{\pi}{2}\right)$.`,
        String.raw`השוו בין משוואות שני המשיקים.`,
      ],
      check: { kind: 'numeric', answer: 0.785398163, verify: `-(${M8})*(pi/2)/(4-(${M8}))` },
      short: String.raw`המשיק השני: $y=-4x+2\pi+1$. מהשוואה: $4x+1=-4x+2\pi+1\ \Rightarrow\ x=\dfrac{\pi}{4}\approx 0.79$.`,
      full: [
        String.raw`$f\!\left(\dfrac{\pi}{2}\right)=2\sin\pi+1=1$.`,
        String.raw`$f'(x)=4\cos 2x$, ולכן $f'\!\left(\dfrac{\pi}{2}\right)=4\cos\pi=-4$.`,
        String.raw`המשיק השני: $y-1=-4\left(x-\dfrac{\pi}{2}\right)\ \Rightarrow\ y=-4x+2\pi+1$.`,
        String.raw`נקודת המפגש: $4x+1=-4x+2\pi+1\ \Rightarrow\ 8x=2\pi\ \Rightarrow\ x=\dfrac{\pi}{4}\approx 0.79$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'ctg-9',
  level: 3,
  topicId: T,
  subtopicIds: ['diff-tangent-on-graph', 'diff-intersections-monotonicity'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3+ax^2+bx+2$, כאשר $a$ ו-$b$ פרמטרים. הישר $y=-x-2$ משיק לגרף הפונקציה בנקודה ששיעור ה-$x$ שלה הוא $2$ (בשרטוט: המשיק הנתון ונקודת ההשקה).`,
  diagram: { kind: 'plot', xRange: [-2.5, 4.5], yRange: [-8, 8], functions: [{ expr: '-x-2', label: 'y=-x-2' }], points: [{ x: 2, y: -4 }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-2.5, 4.5],
    yRange: [-8, 8],
    functions: [{ expr: 'x^3-3*x^2-x+2', label: 'f' }, { expr: '-x-2', dashed: true }, { expr: '-x+2', dashed: true }],
    points: [{ x: 2, y: -4, label: '(2, -4)' }, { x: 0, y: 2, label: '(0, 2)' }, { x: 3, y: -1, label: '(3, -1)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [
        String.raw`יש שני תנאים: נקודת ההשקה נמצאת על הגרף ועל המשיק, ושיפוע המשיק שווה ל-$f'(2)$.`,
        String.raw`$f(2)=-2-2=-4$ וגם $f'(2)=-1$.`,
        String.raw`$8+4a+2b+2=-4$ וגם $12+4a+b=-1$. חסרו בין המשוואות אחרי פישוט.`,
      ],
      check: { kind: 'numeric', answer: -3, verify: A9 },
      short: String.raw`$f(2)=-4$ נותן $2a+b=-7$, ו-$f'(2)=-1$ נותן $4a+b=-13$; מחיסור: $2a=-6$, $a=-3$.`,
      full: [
        String.raw`נקודת ההשקה על המשיק: $y=-2-2=-4$, כלומר $f(2)=-4$.`,
        String.raw`$f(2)=8+4a+2b+2=-4\ \Rightarrow\ 4a+2b=-14\ \Rightarrow\ 2a+b=-7$.`,
        String.raw`$f'(x)=3x^2+2ax+b$, ושיפוע המשיק הוא $-1$: $f'(2)=12+4a+b=-1\ \Rightarrow\ 4a+b=-13$.`,
        String.raw`מחסרים את המשוואה הראשונה מהשנייה: $2a=-6\ \Rightarrow\ a=-3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $b$.`,
      hints: [String.raw`הציבו את $a$ שמצאתם באחת המשוואות.`],
      check: { kind: 'numeric', answer: -1, verify: B9 },
      short: String.raw`$2\cdot(-3)+b=-7\ \Rightarrow\ b=-1$.`,
      full: [
        String.raw`$2a+b=-7$ ו-$a=-3$: $-6+b=-7\ \Rightarrow\ b=-1$.`,
        String.raw`בדיקה: $4\cdot(-3)+(-1)=-13$.`,
        String.raw`לכן $f(x)=x^3-3x^2-x+2$ ו-$f'(x)=3x^2-6x-1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לגרף הפונקציה יש משיק נוסף המקביל לישר $y=-x-2$. מצאו את שיעור ה-$x$ של נקודת ההשקה שלו.`,
      hints: [String.raw`משיק מקביל: אותו שיפוע. פתרו $f'(x)=-1$.`, String.raw`$3x^2-6x-1=-1\ \Rightarrow\ 3x(x-2)=0$.`],
      check: { kind: 'numeric', answer: 0, tol: 1e-6, verify: `root('3*x^2+2*${A9}*x+${B9}-(-1)', -1, 1)` },
      short: String.raw`$3x^2-6x-1=-1\ \Rightarrow\ 3x(x-2)=0$; $x=2$ היא הנקודה הנתונה, ולכן $x=0$.`,
      full: [
        String.raw`שיפוע המשיק המבוקש הוא $-1$: $f'(x)=3x^2-6x-1=-1$.`,
        String.raw`$3x^2-6x=0\ \Rightarrow\ 3x(x-2)=0\ \Rightarrow\ x=0$ או $x=2$.`,
        String.raw`$x=2$ היא נקודת ההשקה של המשיק הנתון, ולכן נקודת ההשקה הנוספת היא ב-$x=0$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מהי משוואת המשיק שמצאתם בסעיף ג?`,
      hints: [String.raw`$f(0)=2$, והשיפוע $-1$.`],
      check: { kind: 'choice', options: [String.raw`$y=-x-2$`, String.raw`$y=-x$`, String.raw`$y=x+2$`, String.raw`$y=-x+2$`], correct: 3 },
      short: String.raw`נקודת ההשקה $(0,2)$ והשיפוע $-1$: $y=-x+2$.`,
      full: [String.raw`$f(0)=2$, כלומר נקודת ההשקה היא $(0,2)$.`, String.raw`$y-2=-1\cdot(x-0)\ \Rightarrow\ y=-x+2$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`המשיק מסעיף ד חותך את גרף הפונקציה בנקודה נוספת. מצאו את שיעור ה-$x$ שלה.`,
      hints: [String.raw`השוו: $x^3-3x^2-x+2=-x+2$.`, String.raw`$x^3-3x^2=0$. הוציאו גורם משותף.`],
      check: { kind: 'numeric', answer: 3, verify: `root('(x^3+${A9}*x^2+${B9}*x+2)-(-x+2)', 1, 5)` },
      short: String.raw`$x^3-3x^2=0\ \Rightarrow\ x^2(x-3)=0$; $x=0$ היא נקודת ההשקה, ולכן $x=3$.`,
      full: [
        String.raw`בנקודות המשותפות: $x^3-3x^2-x+2=-x+2\ \Rightarrow\ x^3-3x^2=0$.`,
        String.raw`$x^2(x-3)=0\ \Rightarrow\ x=0$ (נקודת ההשקה, פתרון כפול) או $x=3$.`,
        String.raw`הנקודה הנוספת: $x=3$. בדיקה: $f(3)=27-27-3+2=-1$, ובמשיק: $-3+2=-1$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'ctg-10',
  level: 3,
  topicId: T,
  subtopicIds: EXT,
  intro: String.raw`נתונה הפונקציה $f(x)=x^2-3x+4$. מהנקודה $A(1,-2)$, שאינה על גרף הפונקציה, מעבירים שני משיקים לגרף (ראו שרטוט). נסמן ב-$t$ את שיעור ה-$x$ של נקודת השקה.`,
  diagram: { kind: 'plot', xRange: [-3, 6], yRange: [-4, 14], functions: [{ expr: 'x^2-3*x+4', label: 'f' }], points: [{ x: 1, y: -2, label: 'A' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3, 6],
    yRange: [-4, 14],
    functions: [{ expr: 'x^2-3*x+4', label: 'f' }, { expr: '3*x-5', dashed: true }, { expr: '-5*x+3', dashed: true }],
    points: [{ x: 1, y: -2, label: 'A' }, { x: 3, y: 4, label: '(3, 4)' }, { x: -1, y: 8, label: '(-1, 8)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $t$ את שיפוע המשיק לגרף בנקודה ששיעור ה-$x$ שלה הוא $t$.`,
      hints: [String.raw`שיפוע המשיק הוא $f'(t)$.`],
      check: { kind: 'choice', options: [String.raw`$2t-3$`, String.raw`$t^2-3t+4$`, String.raw`$2t+4$`, String.raw`$2t-3t$`], correct: 0 },
      short: String.raw`$f'(x)=2x-3$, ולכן השיפוע הוא $f'(t)=2t-3$.`,
      full: [String.raw`$f'(x)=2x-3$.`, String.raw`שיפוע המשיק בנקודה $\left(t,\ t^2-3t+4\right)$ הוא $f'(t)=2t-3$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $t$ מקיים את המשוואה $t^2-2t-3=0$.`,
      hints: [
        String.raw`המשיק עובר גם דרך נקודת ההשקה $\left(t,\ t^2-3t+4\right)$ וגם דרך $A(1,-2)$.`,
        String.raw`חשבו את שיפוע הישר דרך שתי הנקודות והשוו אותו ל-$2t-3$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$\dfrac{t^2-3t+4-(-2)}{t-1}=2t-3\ \Rightarrow\ t^2-3t+6=2t^2-5t+3\ \Rightarrow\ t^2-2t-3=0$.`,
      full: [
        String.raw`נקודת ההשקה: $\left(t,\ t^2-3t+4\right)$. המשיק עובר גם דרך $A(1,-2)$.`,
        String.raw`שיפוע לפי שתי נקודות: $m=\dfrac{t^2-3t+4-(-2)}{t-1}=\dfrac{t^2-3t+6}{t-1}$ (כאשר $t\ne 1$; ואכן $f(1)=2\ne -2$, כך ש-$A$ אינה נקודת השקה).`,
        String.raw`שיפוע לפי הנגזרת: $m=2t-3$. משווים: $t^2-3t+6=(2t-3)(t-1)$.`,
        String.raw`$t^2-3t+6=2t^2-5t+3\ \Rightarrow\ 0=t^2-2t-3$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת ההשקה שנמצאת מימין לנקודה $A$.`,
      hints: [String.raw`פתרו את המשוואה מסעיף ב: $t^2-2t-3=0$.`, String.raw`$(t-3)(t+1)=0$. בחרו את הפתרון שגדול מ-$1$.`],
      check: { kind: 'numeric', answer: 3, verify: `root('${C10}', 1.5, 6)` },
      short: String.raw`$(t-3)(t+1)=0\ \Rightarrow\ t=3$ או $t=-1$; מימין ל-$A$: $t=3$.`,
      full: [String.raw`$t^2-2t-3=0\ \Rightarrow\ (t-3)(t+1)=0\ \Rightarrow\ t=3$ או $t=-1$.`, String.raw`שיעור ה-$x$ של $A$ הוא $1$, ולכן נקודת ההשקה שמימין ל-$A$ היא ב-$t=3$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`מהי משוואת המשיק שעובר דרך נקודת ההשקה מסעיף ג?`,
      hints: [String.raw`השיפוע: $2\cdot 3-3=3$. נקודת ההשקה: $(3,f(3))$.`, String.raw`אפשר לבדוק את התשובה בהצבת הנקודה $A(1,-2)$.`],
      check: { kind: 'choice', options: [String.raw`$y=3x-13$`, String.raw`$y=3x-5$`, String.raw`$y=3x-2$`, String.raw`$y=-5x+3$`], correct: 1 },
      short: String.raw`נקודת ההשקה $(3,4)$ והשיפוע $3$: $y-4=3(x-3)$, כלומר $y=3x-5$.`,
      full: [
        String.raw`$f(3)=9-9+4=4$, והשיפוע $f'(3)=3$.`,
        String.raw`$y-4=3(x-3)\ \Rightarrow\ y=3x-5$.`,
        String.raw`בדיקה: בהצבת $A$: $3\cdot 1-5=-2$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את שיפוע המשיק השני.`,
      hints: [String.raw`נקודת ההשקה השנייה היא ב-$t=-1$.`, String.raw`הציבו $t=-1$ בביטוי $2t-3$.`],
      check: { kind: 'numeric', answer: -5, verify: `2*root('${C10}', -4, 0)-3` },
      short: String.raw`$t=-1$: $m=2\cdot(-1)-3=-5$.`,
      full: [
        String.raw`הפתרון השני של המשוואה הוא $t=-1$.`,
        String.raw`$m=f'(-1)=2\cdot(-1)-3=-5$.`,
        String.raw`בדיקה: נקודת ההשקה $(-1,8)$, והמשיק $y-8=-5(x+1)$, כלומר $y=-5x+3$, עובר דרך $A$: $-5+3=-2$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'ctg-11',
  level: 3,
  topicId: T,
  subtopicIds: EXT,
  intro: String.raw`נתונה הפונקציה $f(x)=x+\dfrac{a}{x}$, המוגדרת עבור $x\ne 0$, כאשר $a$ פרמטר. המשיק לגרף הפונקציה בנקודה ששיעור ה-$x$ שלה הוא $2$ מקביל לציר ה-$x$. בשרטוט מסומנים הישר $x-3y=6$ והנקודה $D(0,2)$, שבהם עוסקים הסעיפים ג–ו.`,
  diagram: {
    kind: 'plot',
    xRange: [-7, 9],
    yRange: [-12, 12],
    functions: [{ expr: 'x/3-2', label: 'x-3y=6', dashed: true }],
    points: [{ x: 0, y: 2, label: 'D' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-7, 9],
    yRange: [-12, 12],
    functions: [
      { expr: 'x+4/x', label: 'f', domain: [0.35, 9] },
      { expr: 'x+4/x', domain: [-7, -0.35] },
      { expr: 'x/3-2', dashed: true },
      { expr: '4', dashed: true },
      { expr: '-3*x+8', dashed: true },
      { expr: '0.75*x+2', dashed: true },
    ],
    asymptotes: [{ x: 0 }],
    points: [{ x: 0, y: 2, label: 'D' }, { x: 2, y: 4, label: '(2, 4)' }, { x: 1, y: 5, label: '(1, 5)' }, { x: 4, y: 5, label: '(4, 5)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`שיפוע של ישר המקביל לציר ה-$x$ הוא $0$, ולכן $f'(2)=0$.`, String.raw`$f'(x)=1-\dfrac{a}{x^2}$.`],
      check: { kind: 'numeric', answer: 4, verify: "root('1-x/2^2', 0, 10)" },
      short: String.raw`$f'(x)=1-\dfrac{a}{x^2}$; $f'(2)=1-\dfrac{a}{4}=0\ \Rightarrow\ a=4$.`,
      full: [
        String.raw`$f(x)=x+ax^{-1}$, ולכן $f'(x)=1-ax^{-2}=1-\dfrac{a}{x^2}$.`,
        String.raw`משיק המקביל לציר ה-$x$: $f'(2)=0$.`,
        String.raw`$1-\dfrac{a}{4}=0\ \Rightarrow\ a=4$. לכן $f(x)=x+\dfrac{4}{x}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`משוואת המשיק המקביל לציר ה-$x$ היא $y=k$. מצאו את $k$.`,
      hints: [String.raw`משיק אופקי עובר בגובה נקודת ההשקה: $k=f(2)$.`],
      check: { kind: 'numeric', answer: 4, verify: "2+root('1-x/2^2', 0, 10)/2" },
      short: String.raw`$k=f(2)=2+\dfrac{4}{2}=4$.`,
      full: [String.raw`$f(2)=2+\dfrac{4}{2}=4$, כלומר נקודת ההשקה היא $(2,4)$.`, String.raw`שיפוע המשיק $0$, ולכן משוואתו $y=4$, כלומר $k=4$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`לגרף הפונקציה יש שני משיקים המאונכים לישר $x-3y=6$. מצאו את שיעור ה-$x$ של נקודת ההשקה שנמצאת ברביע הראשון.`,
      hints: [
        String.raw`בודדו את $y$ במשוואת הישר כדי למצוא את שיפועו.`,
        String.raw`שיפוע הישר $\dfrac{1}{3}$, ולכן שיפוע המשיקים $-3$.`,
        String.raw`פתרו $1-\dfrac{4}{x^2}=-3$ ובחרו את הפתרון החיובי.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: "root('1-4/x^2-(-1/(1/3))', 0.2, 5)" },
      short: String.raw`שיפוע הישר $\dfrac{1}{3}$, שיפוע המשיקים $-3$: $1-\dfrac{4}{x^2}=-3\ \Rightarrow\ x^2=1$; ברביע הראשון $x=1$.`,
      full: [
        String.raw`$x-3y=6\ \Rightarrow\ y=\dfrac{1}{3}x-2$, כלומר שיפוע הישר הוא $\dfrac{1}{3}$.`,
        String.raw`שיפוע ישר מאונך: $m=-3$.`,
        String.raw`$f'(x)=1-\dfrac{4}{x^2}=-3\ \Rightarrow\ \dfrac{4}{x^2}=4\ \Rightarrow\ x^2=1\ \Rightarrow\ x=\pm 1$.`,
        String.raw`ברביע הראשון $x>0$, ולכן $x=1$ (ואכן $f(1)=5>0$).`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מהי משוואת המשיק בנקודה שמצאתם בסעיף ג?`,
      hints: [String.raw`$f(1)=1+4=5$, והשיפוע $-3$.`],
      check: { kind: 'choice', options: [String.raw`$y=-3x+5$`, String.raw`$y=-3x-8$`, String.raw`$y=-3x+8$`, String.raw`$y=\dfrac{1}{3}x+\dfrac{14}{3}$`], correct: 2 },
      short: String.raw`נקודת ההשקה $(1,5)$ והשיפוע $-3$: $y-5=-3(x-1)$, כלומר $y=-3x+8$.`,
      full: [String.raw`$f(1)=1+\dfrac{4}{1}=5$, כלומר נקודת ההשקה היא $(1,5)$.`, String.raw`$y-5=-3(x-1)\ \Rightarrow\ y=-3x+8$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`מהנקודה $D(0,2)$, שאינה על גרף הפונקציה, מעבירים משיק לגרף. מצאו את שיעור ה-$x$ של נקודת ההשקה.`,
      hints: [
        String.raw`סמנו את נקודת ההשקה $\left(t,\ t+\dfrac{4}{t}\right)$. שיפוע המשיק בה: $1-\dfrac{4}{t^2}$.`,
        String.raw`כתבו את משוואת המשיק באמצעות $t$ והציבו בה את $D(0,2)$.`,
        String.raw`$2-\left(t+\dfrac{4}{t}\right)=\left(1-\dfrac{4}{t^2}\right)(0-t)$.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: R11 },
      short: String.raw`הצבת $D$ במשיק בנקודה $t$: $2-t-\dfrac{4}{t}=-t+\dfrac{4}{t}\ \Rightarrow\ \dfrac{8}{t}=2\ \Rightarrow\ t=4$.`,
      full: [
        String.raw`נקודת ההשקה: $\left(t,\ t+\dfrac{4}{t}\right)$, ושיפוע המשיק: $f'(t)=1-\dfrac{4}{t^2}$.`,
        String.raw`משוואת המשיק: $y-\left(t+\dfrac{4}{t}\right)=\left(1-\dfrac{4}{t^2}\right)(x-t)$.`,
        String.raw`מציבים $D(0,2)$: $2-t-\dfrac{4}{t}=\left(1-\dfrac{4}{t^2}\right)(-t)=-t+\dfrac{4}{t}$.`,
        String.raw`$2=\dfrac{8}{t}\ \Rightarrow\ t=4$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`מצאו את שיפוע המשיק שעובר דרך $D$.`,
      hints: [String.raw`הציבו $t=4$ בנגזרת.`],
      check: { kind: 'numeric', answer: 0.75, verify: `deriv('x+4/x', ${R11})` },
      short: String.raw`$f'(4)=1-\dfrac{4}{16}=\dfrac{3}{4}$.`,
      full: [
        String.raw`$m=f'(4)=1-\dfrac{4}{16}=\dfrac{3}{4}$.`,
        String.raw`בדיקה: נקודת ההשקה $(4,5)$, והמשיק $y-5=\dfrac{3}{4}(x-4)$, כלומר $y=\dfrac{3}{4}x+2$, אכן עובר דרך $D(0,2)$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'ctg-12',
  level: 3,
  topicId: T,
  subtopicIds: EXT,
  intro: String.raw`נתונה הפונקציה $f(x)=a\sqrt{x}$, המוגדרת עבור $x\ge 0$, כאשר $a$ פרמטר. שיפוע המשיק לגרף הפונקציה בנקודה ששיעור ה-$x$ שלה הוא $1$ שווה ל-$2$. הנקודה $B(-4,0)$ נמצאת על ציר ה-$x$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-6, 14], yRange: [-3, 13], functions: [], points: [{ x: -4, y: 0, label: 'B' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-6, 14],
    yRange: [-3, 13],
    functions: [{ expr: '4*sqrt(x)', label: 'f', domain: [0, 14] }, { expr: 'x+4', dashed: true }, { expr: '-x+12', dashed: true, domain: [2, 13] }],
    shade: [{ between: 'x+4', from: -4, to: 4 }, { between: '-x+12', from: 4, to: 12 }],
    points: [{ x: -4, y: 0, label: 'B' }, { x: 4, y: 8, label: 'P' }, { x: 12, y: 0, label: 'C' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`$f'(x)=\dfrac{a}{2\sqrt{x}}$.`, String.raw`נתון $f'(1)=2$.`],
      check: { kind: 'numeric', answer: 4, verify: "2/deriv('sqrt(x)', 1)" },
      short: String.raw`$f'(x)=\dfrac{a}{2\sqrt{x}}$; $f'(1)=\dfrac{a}{2}=2\ \Rightarrow\ a=4$.`,
      full: [String.raw`$f'(x)=a\cdot\dfrac{1}{2\sqrt{x}}=\dfrac{a}{2\sqrt{x}}$.`, String.raw`$f'(1)=\dfrac{a}{2}=2\ \Rightarrow\ a=4$. לכן $f(x)=4\sqrt{x}$ ו-$f'(x)=\dfrac{2}{\sqrt{x}}$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מהי משוואת המשיק לגרף בנקודה ששיעור ה-$x$ שלה הוא $1$?`,
      hints: [String.raw`$f(1)=4$, והשיפוע נתון: $2$.`],
      check: { kind: 'choice', options: [String.raw`$y=2x+4$`, String.raw`$y=2x+2$`, String.raw`$y=2x-2$`, String.raw`$y=4x$`], correct: 1 },
      short: String.raw`נקודת ההשקה $(1,4)$ והשיפוע $2$: $y-4=2(x-1)$, כלומר $y=2x+2$.`,
      full: [String.raw`$f(1)=4\sqrt{1}=4$, כלומר נקודת ההשקה היא $(1,4)$.`, String.raw`$y-4=2(x-1)\ \Rightarrow\ y=2x+2$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מהנקודה $B$, שאינה על גרף הפונקציה, מעבירים משיק לגרף. המשיק משיק לגרף בנקודה $P$. מצאו את שיעור ה-$x$ של $P$.`,
      hints: [
        String.raw`סמנו $P\left(t,\ 4\sqrt{t}\right)$. שיפוע המשיק ב-$P$ הוא $\dfrac{2}{\sqrt{t}}$.`,
        String.raw`שיפוע הישר $BP$ לפי שתי נקודות: $\dfrac{4\sqrt{t}-0}{t-(-4)}$. השוו בין שני הביטויים.`,
        String.raw`$\dfrac{4\sqrt{t}}{t+4}=\dfrac{2}{\sqrt{t}}$. הכפילו בהצלבה.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: R12 },
      short: String.raw`$\dfrac{4\sqrt{t}}{t+4}=\dfrac{2}{\sqrt{t}}\ \Rightarrow\ 4t=2t+8\ \Rightarrow\ t=4$.`,
      full: [
        String.raw`$P\left(t,\ 4\sqrt{t}\right)$, $t>0$. שיפוע המשיק לפי הנגזרת: $f'(t)=\dfrac{2}{\sqrt{t}}$.`,
        String.raw`המשיק עובר דרך $B(-4,0)$ ודרך $P$, ולכן שיפועו גם $\dfrac{4\sqrt{t}-0}{t+4}$.`,
        String.raw`$\dfrac{4\sqrt{t}}{t+4}=\dfrac{2}{\sqrt{t}}\ \Rightarrow\ 4\sqrt{t}\cdot\sqrt{t}=2(t+4)\ \Rightarrow\ 4t=2t+8$.`,
        String.raw`$2t=8\ \Rightarrow\ t=4$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מהי משוואת המשיק $BP$?`,
      hints: [String.raw`$P(4,8)$, והשיפוע $f'(4)=1$.`],
      check: { kind: 'choice', options: [String.raw`$y=x-4$`, String.raw`$y=2x+8$`, String.raw`$y=x+4$`, String.raw`$y=x+8$`], correct: 2 },
      short: String.raw`$P(4,8)$ והשיפוע $f'(4)=1$: $y-8=x-4$, כלומר $y=x+4$.`,
      full: [
        String.raw`$f(4)=4\sqrt{4}=8$, כלומר $P(4,8)$. השיפוע: $f'(4)=\dfrac{2}{\sqrt{4}}=1$.`,
        String.raw`$y-8=1\cdot(x-4)\ \Rightarrow\ y=x+4$.`,
        String.raw`בדיקה: בהצבת $B$: $-4+4=0$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`דרך $P$ מעבירים ישר המאונך למשיק $BP$. הישר חותך את ציר ה-$x$ בנקודה $C$. חשבו את שטח המשולש $BPC$.`,
      hints: [
        String.raw`שיפוע המאונך הוא $-1$. כתבו את משוואתו דרך $P(4,8)$.`,
        String.raw`המאונך: $y=-x+12$, ולכן $C(12,0)$.`,
        String.raw`הצלע $BC$ מונחת על ציר ה-$x$, והגובה אליה הוא שיעור ה-$y$ של $P$.`,
      ],
      check: { kind: 'numeric', answer: 64, verify: `((${R12}+4*sqrt(${R12})*${M12})-(-4))*4*sqrt(${R12})/2` },
      short: String.raw`המאונך $y=-x+12$ נותן $C(12,0)$; $BC=16$, הגובה $8$, ולכן $S=\dfrac{16\cdot 8}{2}=64$.`,
      full: [
        String.raw`שיפוע המשיק $1$, ולכן שיפוע המאונך $-1$.`,
        String.raw`משוואת המאונך דרך $P(4,8)$: $y-8=-(x-4)\ \Rightarrow\ y=-x+12$.`,
        String.raw`חיתוך עם ציר ה-$x$: $-x+12=0\ \Rightarrow\ x=12$, כלומר $C(12,0)$.`,
        String.raw`$BC=12-(-4)=16$, והגובה לצלע $BC$ הוא $y_P=8$.`,
        String.raw`$S_{BPC}=\dfrac{16\cdot 8}{2}=64$.`,
      ],
    },
  ],
};

export const calcTangents: ExerciseSet = {
  id: 'calc-tangents',
  questionnaire: '35581',
  title: 'משיקים',
  topicIds: ['differential-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
