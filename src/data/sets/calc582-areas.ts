import type { Exercise, ExerciseSet, PlotDiagram } from './types';

/**
 * סט: שטחים עם פונקציות מעריכיות ולוגריתמיות (שאלון 35582, שאלות 4–5).
 * 1–4 שטח אחד בצעד אחד · 5–8 חיתוך/משיק/פרמטר ואז שטח · 9–12 שאלות בסגנון בגרות.
 */

const T = 'differential-integral';
const AI = ['calc-area', 'calc-integrals'];

type Fn = PlotDiagram['functions'][number];

/** Vertical segment x = x0 between the heights a and b, drawn as a very steep line on a tiny domain. */
function vseg(x0: number, a: number, b: number, dashed = true): Fn {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  return { expr: `${lo} + (x - (${x0})) * 20000`, domain: [x0, x0 + (hi - lo) / 20000], dashed };
}

const LN2 = 0.693147;
const LN3 = 1.098612;
const LN4 = 1.386294;
const E = 2.718282;

const e1: Exercise = {
  id: 'c5a-1',
  level: 1,
  topicId: T,
  subtopicIds: AI,
  intro: String.raw`נתונה הפונקציה $f(x)=e^{3x}$. השטח המסומן בשרטוט מוגבל על ידי גרף הפונקציה, ציר $x$, ציר $y$ והישר $x=\ln 2$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.6, 1],
    yRange: [-0.8, 9],
    functions: [{ expr: 'exp(3*x)', domain: [-0.6, 0.72] }, vseg(LN2, 0, 8)],
    shade: [{ between: 'exp(3*x)', from: 0, to: LN2 }],
    labels: [{ at: [0.6, 8.5], text: 'f' }, { at: [0.82, 4], text: 'x = ln 2' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המסומן.`,
      hints: [
        String.raw`הגרף כולו מעל ציר $x$, ולכן השטח הוא $\displaystyle\int_0^{\ln 2}e^{3x}\,dx$.`,
        String.raw`$\displaystyle\int e^{3x}\,dx=\dfrac{e^{3x}}{3}+C$ (מחלקים בנגזרת הפנימית). בהצבה: $e^{3\ln 2}=\left(e^{\ln 2}\right)^3$.`,
      ],
      check: { kind: 'numeric', answer: 2.333333333, verify: "integrate('exp(3*x)', 0, log(2))" },
      short: String.raw`$S=\left[\dfrac{e^{3x}}{3}\right]_0^{\ln 2}=\dfrac{8-1}{3}=\dfrac73$.`,
      full: [
        String.raw`$e^{3x}>0$ לכל $x$, ולכן $S=\displaystyle\int_0^{\ln 2}e^{3x}\,dx$.`,
        String.raw`פונקציה קדומה: $\dfrac{e^{3x}}{3}$ (בדיקה: הנגזרת היא $\dfrac{3e^{3x}}{3}=e^{3x}$).`,
        String.raw`בגבול העליון: $e^{3\ln 2}=\left(e^{\ln 2}\right)^3=2^3=8$. בגבול התחתון: $e^0=1$.`,
        String.raw`$S=\dfrac83-\dfrac13=\dfrac73\approx 2.33$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'c5a-2',
  level: 1,
  topicId: T,
  subtopicIds: AI,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{4}{2x+1}$ בתחום $x>-\dfrac12$. השטח המסומן בשרטוט מוגבל על ידי גרף הפונקציה, ציר $x$, ציר $y$ והישר $x=4$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.6, 5.2],
    yRange: [-0.5, 5],
    functions: [{ expr: '4/(2*x+1)', domain: [-0.08, 5.2] }, vseg(4, 0, 0.4444)],
    shade: [{ between: '4/(2*x+1)', from: 0, to: 4 }],
    labels: [{ at: [0.45, 3.2], text: 'f' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו השטח המסומן?`,
      hints: [
        String.raw`$S=\displaystyle\int_0^4\dfrac{4}{2x+1}\,dx$. המכנה הוא ביטוי ליניארי, ולכן הפונקציה הקדומה היא מהצורה $k\ln(2x+1)$.`,
        String.raw`$\displaystyle\int\dfrac{1}{2x+1}\,dx=\dfrac12\ln(2x+1)+C$: מחלקים בנגזרת הפנימית, שהיא 2.`,
      ],
      check: { kind: 'choice', options: [String.raw`$4\ln 9$`, String.raw`$8\ln 9$`, String.raw`$2\ln 9$`, String.raw`$\ln 9$`], correct: 2 },
      short: String.raw`$S=\Big[2\ln(2x+1)\Big]_0^4=2\ln 9-2\ln 1=2\ln 9$.`,
      full: [
        String.raw`בתחום $0\le x\le 4$ הפונקציה חיובית, ולכן $S=\displaystyle\int_0^4\dfrac{4}{2x+1}\,dx$.`,
        String.raw`$\displaystyle\int\dfrac{4}{2x+1}\,dx=4\cdot\dfrac12\ln(2x+1)+C=2\ln(2x+1)+C$.`,
        String.raw`$S=2\ln 9-2\ln 1=2\ln 9\approx 4.39$.`,
        String.raw`הטעות הנפוצה: לשכוח לחלק בנגזרת הפנימית ולקבל $4\ln 9$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'c5a-3',
  level: 1,
  topicId: T,
  subtopicIds: AI,
  intro: String.raw`נתונה הפונקציה $f(x)=1-\dfrac2x$ בתחום $x>0$. השטח המסומן בשרטוט מוגבל על ידי גרף הפונקציה, ציר $x$ והישר $x=1$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.4, 4.4],
    yRange: [-2.2, 1.2],
    functions: [{ expr: '1-2/x', domain: [0.63, 4.4] }, vseg(1, -1, 0)],
    shade: [{ between: '1-2/x', from: 1, to: 2 }],
    labels: [{ at: [4, 0.72], text: 'f' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המסומן. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [
        String.raw`מצאו תחילה היכן הגרף חותך את ציר $x$: $1-\dfrac2x=0$.`,
        String.raw`בתחום $1<x<2$ הגרף מתחת לציר $x$, ולכן השטח הוא $\displaystyle\int_1^2\left(0-f(x)\right)dx=\int_1^2\left(\dfrac2x-1\right)dx$.`,
        String.raw`$\displaystyle\int\dfrac2x\,dx=2\ln x+C$.`,
      ],
      check: { kind: 'numeric', answer: 0.386294361, tol: 0.006, verify: "integrate('2/x-1', 1, root('1-2/x', 1, 4))" },
      short: String.raw`חיתוך עם ציר $x$ ב-$x=2$; $S=\displaystyle\int_1^2\left(\dfrac2x-1\right)dx=\Big[2\ln x-x\Big]_1^2=2\ln 2-1\approx 0.39$.`,
      full: [
        String.raw`חיתוך עם ציר $x$: $1-\dfrac2x=0\ \Rightarrow\ x=2$.`,
        String.raw`עבור $1<x<2$: $\dfrac2x>1$, ולכן $f(x)<0$ – הגרף מתחת לציר. השטח הוא האינטגרל של "העליון פחות התחתון": $S=\displaystyle\int_1^2\left(0-f(x)\right)dx=\int_1^2\left(\dfrac2x-1\right)dx$.`,
        String.raw`$S=\Big[2\ln x-x\Big]_1^2=(2\ln 2-2)-(2\ln 1-1)=2\ln 2-1$.`,
        String.raw`$S=2\ln 2-1\approx 0.39$. שטח הוא תמיד חיובי; האינטגרל $\displaystyle\int_1^2 f(x)\,dx$ עצמו שלילי.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'c5a-4',
  level: 1,
  topicId: T,
  subtopicIds: AI,
  intro: String.raw`נתונות הפונקציות $f(x)=e^{x}$ ו-$g(x)=e^{-x}$. הגרפים נחתכים בנקודה שעל ציר $y$. השטח המסומן בשרטוט מוגבל על ידי שני הגרפים והישר $x=1$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.8, 1.6],
    yRange: [-0.3, 3.4],
    functions: [{ expr: 'exp(x)', domain: [-0.8, 1.2] }, { expr: 'exp(-x)', domain: [-0.8, 1.6] }, vseg(1, 0.3679, 2.7183)],
    shade: [{ between: ['exp(x)', 'exp(-x)'], from: 0, to: 1 }],
    labels: [{ at: [1.28, 3.1], text: 'f' }, { at: [1.5, 0.42], text: 'g' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המסומן. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [
        String.raw`עבור $0<x<1$ גרף $f$ נמצא מעל גרף $g$. שטח בין שני גרפים: אינטגרל של העליון פחות התחתון.`,
        String.raw`$S=\displaystyle\int_0^1\left(e^{x}-e^{-x}\right)dx$, ו-$\displaystyle\int e^{-x}\,dx=-e^{-x}+C$.`,
      ],
      check: { kind: 'numeric', answer: 1.08616127, tol: 0.006, verify: "integrate('exp(x)-exp(-x)', 0, 1)" },
      short: String.raw`$S=\displaystyle\int_0^1\left(e^{x}-e^{-x}\right)dx=\Big[e^{x}+e^{-x}\Big]_0^1=e+\dfrac1e-2\approx 1.09$.`,
      full: [
        String.raw`עבור $x>0$: $e^{x}>1>e^{-x}$, ולכן גרף $f$ הוא העליון.`,
        String.raw`$S=\displaystyle\int_0^1\left(e^{x}-e^{-x}\right)dx$.`,
        String.raw`פונקציה קדומה: $e^{x}-\left(-e^{-x}\right)=e^{x}+e^{-x}$.`,
        String.raw`$S=\left(e+e^{-1}\right)-\left(1+1\right)=e+\dfrac1e-2\approx 1.09$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'c5a-5',
  level: 2,
  topicId: T,
  subtopicIds: AI,
  intro: String.raw`נתונה הפונקציה $f(x)=e^{x}$. הישר $y=4$ חותך את גרף הפונקציה בנקודה $A$. השטח המסומן בשרטוט מוגבל על ידי גרף הפונקציה, הישר $y=4$ וציר $y$.`,
  diagram: {
    kind: 'plot',
    xRange: [-1.6, 2.2],
    yRange: [-0.5, 5.6],
    functions: [{ expr: 'exp(x)', domain: [-1.6, 1.68] }, { expr: '4', dashed: true }],
    shade: [{ between: ['4', 'exp(x)'], from: 0, to: LN4 }],
    points: [{ x: LN4, y: 4, label: 'A' }],
    labels: [{ at: [1.82, 5.2], text: 'f' }, { at: [-1.2, 4.3], text: 'y = 4' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.2, 4.8],
    yRange: [-1.2, 4.8],
    functions: [
      { expr: 'exp(x)', domain: [-1.2, 1.55] },
      { expr: 'log(x)', domain: [0.3, 4.8] },
      { expr: 'x', dashed: true },
      { expr: '4', domain: [0, LN4], dashed: true },
      vseg(4, 0, LN4),
    ],
    shade: [
      { between: ['4', 'exp(x)'], from: 0, to: LN4 },
      { between: 'log(x)', from: 1, to: 4 },
    ],
    labels: [{ at: [1.72, 4.5], text: 'e^x' }, { at: [4.4, 1.15], text: 'ln x' }, { at: [3.2, 3.6], text: 'y = x' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $A$. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [String.raw`בנקודה $A$ מתקיים $e^{x}=4$.`, String.raw`מפעילים $\ln$ על שני האגפים.`],
      check: { kind: 'numeric', answer: 1.386294361, tol: 0.006, verify: "root('exp(x)-4', 0, 3)" },
      short: String.raw`$e^{x}=4\ \Rightarrow\ x=\ln 4\approx 1.39$.`,
      full: [String.raw`$e^{x}=4$.`, String.raw`$x=\ln 4\approx 1.39$, כלומר $A(\ln 4,\ 4)$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המסומן. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [
        String.raw`בתחום $0<x<\ln 4$ הישר $y=4$ נמצא מעל הגרף.`,
        String.raw`$S=\displaystyle\int_0^{\ln 4}\left(4-e^{x}\right)dx$. דרך שקולה: שטח המלבן שצלעותיו $\ln 4$ ו-4, פחות השטח שמתחת לגרף.`,
      ],
      check: { kind: 'numeric', answer: 2.545177444, tol: 0.006, verify: "integrate('4-exp(x)', 0, log(4))" },
      short: String.raw`$S=\Big[4x-e^{x}\Big]_0^{\ln 4}=(4\ln 4-4)-(0-1)=4\ln 4-3\approx 2.55$.`,
      full: [
        String.raw`$S=\displaystyle\int_0^{\ln 4}\left(4-e^{x}\right)dx=\Big[4x-e^{x}\Big]_0^{\ln 4}$.`,
        String.raw`בגבול העליון: $4\ln 4-e^{\ln 4}=4\ln 4-4$. בגבול התחתון: $0-e^{0}=-1$.`,
        String.raw`$S=4\ln 4-4+1=4\ln 4-3\approx 2.55$.`,
        String.raw`בדיקה בדרך המלבן: שטח המלבן $4\ln 4$, והשטח שמתחת לגרף הוא $\displaystyle\int_0^{\ln 4}e^{x}\,dx=4-1=3$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הפונקציה $g(x)=\ln x$ היא הפונקציה ההפוכה של $f$, ולכן הגרף שלה הוא שיקוף של גרף $f$ ביחס לישר $y=x$. מהו השטח המוגבל על ידי גרף $g$, ציר $x$ והישר $x=4$?`,
      hints: [
        String.raw`שיקוף ביחס לישר $y=x$ מחליף בין הצירים: ציר $y$ הופך לציר $x$, והישר $y=4$ הופך לישר $x=4$.`,
        String.raw`שיקוף שומר על שטחים. לאיזה שטח שכבר חישבתם משתקף השטח המבוקש?`,
      ],
      check: { kind: 'choice', options: [String.raw`$4\ln 4$`, String.raw`$4\ln 4-3$`, String.raw`$3$`, String.raw`$\ln 4$`], correct: 1 },
      short: String.raw`השטח הוא השיקוף של השטח מסעיף ב ביחס לישר $y=x$, ולכן הוא שווה לו: $4\ln 4-3$.`,
      full: [
        String.raw`בשיקוף ביחס ל-$y=x$: גרף $f$ עובר לגרף $g$, ציר $y$ עובר לציר $x$, והישר $y=4$ עובר לישר $x=4$.`,
        String.raw`לכן השטח מסעיף ב (בין גרף $f$, ציר $y$ והישר $y=4$) משתקף בדיוק לשטח שבין גרף $g$, ציר $x$ והישר $x=4$.`,
        String.raw`שיקוף שומר על שטח, ולכן השטח המבוקש הוא $4\ln 4-3\approx 2.55$.`,
        String.raw`כך חישבנו את $\displaystyle\int_1^4\ln x\,dx$ בלי למצוא פונקציה קדומה של $\ln x$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'c5a-6',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-area', 'calc-integrals', 'calc-second-derivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=e^{2x}$. בנקודה $A$ שבה הגרף חותך את ציר $y$ מעבירים משיק לגרף הפונקציה.`,
  diagram: {
    kind: 'plot',
    xRange: [-1.1, 1.5],
    yRange: [-0.8, 8.2],
    functions: [{ expr: 'exp(2*x)', domain: [-1.1, 1.04] }, vseg(1, 0, 7.389)],
    points: [{ x: 0, y: 1, label: 'A' }],
    labels: [{ at: [0.86, 7.7], text: 'f' }, { at: [1.24, 2], text: 'x = 1' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.1, 1.5],
    yRange: [-0.8, 8.2],
    functions: [{ expr: 'exp(2*x)', domain: [-1.1, 1.04] }, { expr: '2*x+1', domain: [-0.7, 1.4], label: 'y = 2x + 1' }, vseg(1, 0, 7.389)],
    shade: [{ between: ['exp(2*x)', '2*x+1'], from: 0, to: 1 }],
    points: [{ x: 0, y: 1, label: 'A' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המשיק לגרף הפונקציה בנקודה $A$?`,
      hints: [String.raw`$A(0,1)$. שיפוע המשיק הוא $f'(0)$.`, String.raw`$f'(x)=2e^{2x}$. משוואת ישר: $y-y_A=m(x-x_A)$.`],
      check: { kind: 'choice', options: [String.raw`$y=x+1$`, String.raw`$y=2x$`, String.raw`$y=2e^{2}x+1$`, String.raw`$y=2x+1$`], correct: 3 },
      short: String.raw`$f'(x)=2e^{2x}$, $f'(0)=2$, והמשיק עובר דרך $A(0,1)$: $y=2x+1$.`,
      full: [
        String.raw`$f(0)=e^{0}=1$, ולכן $A(0,1)$.`,
        String.raw`$f'(x)=2e^{2x}$ (נגזרת פנימית 2), ולכן $m=f'(0)=2$.`,
        String.raw`$y-1=2(x-0)\ \Rightarrow\ y=2x+1$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, המשיק והישר $x=1$. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [
        String.raw`$f''(x)=4e^{2x}>0$, כלומר הגרף קעור כלפי מעלה ($\cup$) ונמצא מעל המשיק שלו.`,
        String.raw`$S=\displaystyle\int_0^1\left(e^{2x}-(2x+1)\right)dx$.`,
        String.raw`$\displaystyle\int e^{2x}\,dx=\dfrac{e^{2x}}{2}+C$.`,
      ],
      check: { kind: 'numeric', answer: 1.194528049, tol: 0.006, verify: "integrate('exp(2*x)', 0, 1) - (deriv('exp(2*x)', 0) * 1^2 / 2 + 1 * 1)" },
      short: String.raw`$S=\displaystyle\int_0^1\left(e^{2x}-2x-1\right)dx=\left[\dfrac{e^{2x}}{2}-x^2-x\right]_0^1=\dfrac{e^2-5}{2}\approx 1.19$.`,
      full: [
        String.raw`הגרף מעל המשיק (פונקציה קעורה כלפי מעלה), והם נפגשים רק ב-$x=0$. לכן $S=\displaystyle\int_0^1\left(e^{2x}-2x-1\right)dx$.`,
        String.raw`פונקציה קדומה: $\dfrac{e^{2x}}{2}-x^2-x$.`,
        String.raw`בגבול העליון: $\dfrac{e^2}{2}-1-1=\dfrac{e^2}{2}-2$. בגבול התחתון: $\dfrac12$.`,
        String.raw`$S=\dfrac{e^2}{2}-2-\dfrac12=\dfrac{e^2-5}{2}\approx 1.19$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'c5a-7',
  level: 2,
  topicId: T,
  subtopicIds: AI,
  intro: String.raw`נתונה הפונקציה $f(x)=e^{x}-2$. השטח המסומן בשרטוט מורכב משני חלקים: הוא מוגבל על ידי גרף הפונקציה, ציר $x$, ציר $y$ והישר $x=\ln 4$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.6, 1.9],
    yRange: [-1.5, 2.6],
    functions: [{ expr: 'exp(x)-2', domain: [-0.6, 1.5] }, vseg(LN4, 0, 2)],
    shade: [{ between: 'exp(x)-2', from: 0, to: LN4 }],
    labels: [{ at: [1.6, 2.35], text: 'f' }, { at: [1.68, 1], text: 'x = ln 4' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך של גרף הפונקציה עם ציר $x$. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [String.raw`פתרו $e^{x}-2=0$.`],
      check: { kind: 'numeric', answer: 0.693147181, tol: 0.006, verify: "root('exp(x)-2', 0, 2)" },
      short: String.raw`$e^{x}=2\ \Rightarrow\ x=\ln 2\approx 0.69$.`,
      full: [String.raw`$e^{x}-2=0\ \Rightarrow\ e^{x}=2$.`, String.raw`$x=\ln 2\approx 0.69$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המסומן כולו (סכום שני החלקים).`,
      hints: [
        String.raw`משמאל לנקודת החיתוך הגרף מתחת לציר $x$, ומימין לה מעל הציר. חשבו כל חלק בנפרד.`,
        String.raw`$S=\displaystyle\int_0^{\ln 2}\left(2-e^{x}\right)dx+\int_{\ln 2}^{\ln 4}\left(e^{x}-2\right)dx$.`,
        String.raw`$e^{\ln 2}=2$, $e^{\ln 4}=4$, ו-$\ln 4=2\ln 2$.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: "integrate('2-exp(x)', 0, log(2)) + integrate('exp(x)-2', log(2), log(4))" },
      short: String.raw`$S_1=2\ln 2-1$, $S_2=2-2\ln 2$, ולכן $S=S_1+S_2=1$.`,
      full: [
        String.raw`חלק ראשון (מתחת לציר, $0\le x\le\ln 2$): $S_1=\displaystyle\int_0^{\ln 2}\left(2-e^{x}\right)dx=\Big[2x-e^{x}\Big]_0^{\ln 2}=(2\ln 2-2)-(0-1)=2\ln 2-1$.`,
        String.raw`חלק שני (מעל הציר, $\ln 2\le x\le\ln 4$): $S_2=\displaystyle\int_{\ln 2}^{\ln 4}\left(e^{x}-2\right)dx=\Big[e^{x}-2x\Big]_{\ln 2}^{\ln 4}=(4-2\ln 4)-(2-2\ln 2)$.`,
        String.raw`$\ln 4=2\ln 2$, ולכן $S_2=4-4\ln 2-2+2\ln 2=2-2\ln 2$.`,
        String.raw`$S=S_1+S_2=(2\ln 2-1)+(2-2\ln 2)=1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו ערך האינטגרל $\displaystyle\int_0^{\ln 4}f(x)\,dx$?`,
      hints: [
        String.raw`האינטגרל המסוים סופר שטח שמתחת לציר $x$ בסימן מינוס.`,
        String.raw`$\displaystyle\int_0^{\ln 4}f(x)\,dx=S_2-S_1$, כאשר $S_1$ החלק שמתחת לציר ו-$S_2$ החלק שמעליו.`,
      ],
      check: { kind: 'choice', options: [String.raw`$3-4\ln 2$`, String.raw`$1$`, String.raw`$4\ln 2-3$`, String.raw`$0$`], correct: 0 },
      short: String.raw`$\displaystyle\int_0^{\ln 4}f(x)\,dx=S_2-S_1=(2-2\ln 2)-(2\ln 2-1)=3-4\ln 2\approx 0.23$ – לא השטח.`,
      full: [
        String.raw`חישוב ישיר: $\displaystyle\int_0^{\ln 4}\left(e^{x}-2\right)dx=\Big[e^{x}-2x\Big]_0^{\ln 4}=(4-2\ln 4)-(1-0)=3-4\ln 2$.`,
        String.raw`דרך השטחים: האינטגרל שווה ל-$S_2-S_1=(2-2\ln 2)-(2\ln 2-1)=3-4\ln 2\approx 0.23$.`,
        String.raw`האינטגרל ($\approx 0.23$) קטן מהשטח ($1$), כי החלק שמתחת לציר נספר בו בסימן מינוס. לכן כשהגרף חוצה את הציר חייבים לפצל את החישוב.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'c5a-8',
  level: 2,
  topicId: T,
  subtopicIds: AI,
  intro: String.raw`נתונה הפונקציה $f(x)=e^{-2x}$. $S(a)$ הוא השטח המוגבל על ידי גרף הפונקציה, ציר $x$, ציר $y$ והישר $x=a$, כאשר $a>0$ (ראו שרטוט; מיקום הישר $x=a$ בשרטוט הוא להמחשה בלבד).`,
  diagram: {
    kind: 'plot',
    xRange: [-0.4, 2.8],
    yRange: [-0.15, 1.25],
    functions: [{ expr: 'exp(-2*x)', domain: [-0.1, 2.8] }, vseg(1.6, 0, 0.0408)],
    shade: [{ between: 'exp(-2*x)', from: 0, to: 1.6 }],
    labels: [{ at: [0.42, 0.62], text: 'f' }, { at: [1.6, 0.14], text: 'x = a' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה ביטוי מתאר את $S(a)$?`,
      hints: [
        String.raw`$S(a)=\displaystyle\int_0^{a}e^{-2x}\,dx$.`,
        String.raw`$\displaystyle\int e^{-2x}\,dx=\dfrac{e^{-2x}}{-2}+C$. שימו לב לסימנים בהצבת הגבולות.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$1-e^{-2a}$`, String.raw`$\dfrac{1-e^{-2a}}{2}$`, String.raw`$\dfrac{e^{-2a}-1}{2}$`, String.raw`$\dfrac{e^{-2a}}{2}$`],
        correct: 1,
      },
      short: String.raw`$S(a)=\left[-\dfrac{e^{-2x}}{2}\right]_0^{a}=-\dfrac{e^{-2a}}{2}+\dfrac12=\dfrac{1-e^{-2a}}{2}$.`,
      full: [
        String.raw`$e^{-2x}>0$ לכל $x$, ולכן $S(a)=\displaystyle\int_0^{a}e^{-2x}\,dx$.`,
        String.raw`פונקציה קדומה: $-\dfrac{e^{-2x}}{2}$.`,
        String.raw`$S(a)=-\dfrac{e^{-2a}}{2}-\left(-\dfrac{e^{0}}{2}\right)=\dfrac12-\dfrac{e^{-2a}}{2}=\dfrac{1-e^{-2a}}{2}$.`,
        String.raw`בדיקת סבירות: $e^{-2a}<1$ עבור $a>0$, ולכן הביטוי חיובי – כמו שצריך להיות שטח.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את ערך $a$ שעבורו $S(a)=\dfrac49$. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [String.raw`$\dfrac{1-e^{-2a}}{2}=\dfrac49$. בודדו את $e^{-2a}$.`, String.raw`$e^{-2a}=\dfrac19$. הפעילו $\ln$ וזכרו ש-$\ln\dfrac19=-\ln 9=-2\ln 3$.`],
      check: { kind: 'numeric', answer: 1.098612289, tol: 0.006, verify: "root('(1-exp(-2*x))/2 - 4/9', 0, 5)" },
      short: String.raw`$1-e^{-2a}=\dfrac89\ \Rightarrow\ e^{-2a}=\dfrac19\ \Rightarrow\ a=\dfrac{\ln 9}{2}=\ln 3\approx 1.10$.`,
      full: [
        String.raw`$\dfrac{1-e^{-2a}}{2}=\dfrac49\ \Rightarrow\ 1-e^{-2a}=\dfrac89\ \Rightarrow\ e^{-2a}=\dfrac19$.`,
        String.raw`$-2a=\ln\dfrac19=-\ln 9\ \Rightarrow\ a=\dfrac{\ln 9}{2}$.`,
        String.raw`$\ln 9=2\ln 3$, ולכן $a=\ln 3\approx 1.10$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לאיזה מספר מתקרב השטח $S(a)$ כאשר $a$ גדל מאוד ($a\to\infty$)?`,
      hints: [String.raw`מה קורה ל-$e^{-2a}$ כאשר $a$ גדל מאוד?`, String.raw`$e^{-2a}\to 0$. הציבו זאת בביטוי של $S(a)$.`],
      check: { kind: 'numeric', answer: 0.5, verify: "integrate('exp(-2*x)', 0, 20)" },
      short: String.raw`$e^{-2a}\to 0$, ולכן $S(a)=\dfrac{1-e^{-2a}}{2}\to\dfrac12$.`,
      full: [
        String.raw`כאשר $a\to\infty$: $e^{-2a}=\dfrac{1}{e^{2a}}\to 0$.`,
        String.raw`לכן $S(a)=\dfrac{1-e^{-2a}}{2}\to\dfrac{1-0}{2}=\dfrac12$.`,
        String.raw`המשמעות: אף על פי שהשטח נמשך ימינה בלי סוף, הוא אינו עובר את $\dfrac12$. בפרט $S(a)<\dfrac12$ לכל $a$, ולכן אין $a$ שעבורו השטח הוא, למשל, $0.6$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'c5a-9',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-area', 'calc-polynomial-division', 'calc-integrals'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x^2+3x+4}{x+1}$ בתחום $x>-1$, ונתון הישר $y=x+2$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-1.2, 7.6],
    yRange: [-0.8, 10.4],
    functions: [
      { expr: '(x^2+3*x+4)/(x+1)', domain: [-0.72, 7.6] },
      { expr: 'x+2', domain: [-1.2, 7.6], dashed: true },
    ],
    labels: [{ at: [-0.3, 7.6], text: 'f' }, { at: [6.4, 7.4], text: 'y = x + 2' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.2, 7.6],
    yRange: [-0.8, 10.4],
    functions: [
      { expr: '(x^2+3*x+4)/(x+1)', domain: [-0.72, 7.6] },
      { expr: 'x+2', domain: [-1.2, 7.6], dashed: true },
      vseg(6.389, 8.389, 8.6597),
    ],
    shade: [{ between: ['(x^2+3*x+4)/(x+1)', 'x+2'], from: 0, to: 6.389 }],
    asymptotes: [{ x: -1 }],
    labels: [{ at: [6.4, 9.6], text: 'x = k' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`בעזרת חילוק פולינומים אפשר לכתוב $f(x)=x+2+\dfrac{A}{x+1}$. מצאו את $A$.`,
      hints: [
        String.raw`חלקו את $x^2+3x+4$ ב-$x+1$: המנה היא $x+2$, ו-$A$ הוא השארית.`,
        String.raw`$(x+1)(x+2)=x^2+3x+2$. כמה חסר כדי להגיע ל-$x^2+3x+4$?`,
      ],
      check: { kind: 'numeric', answer: 2, verify: '(-1)^2 + 3*(-1) + 4' },
      short: String.raw`$x^2+3x+4=(x+1)(x+2)+2$, ולכן $f(x)=x+2+\dfrac{2}{x+1}$ ו-$A=2$.`,
      full: [
        String.raw`$x^2:x=x$; $x(x+1)=x^2+x$; חיסור: $2x+4$.`,
        String.raw`$2x:x=2$; $2(x+1)=2x+2$; חיסור: שארית $2$.`,
        String.raw`לכן $x^2+3x+4=(x+1)(x+2)+2$, ו-$f(x)=x+2+\dfrac{2}{x+1}$, כלומר $A=2$.`,
        String.raw`בדיקה מהירה: השארית בחילוק ב-$x+1$ היא ערך המונה ב-$x=-1$: $1-3+4=2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו שבתחום $x>-1$ גרף הפונקציה נמצא כולו מעל הישר $y=x+2$.`,
      hints: [String.raw`בדקו את סימן ההפרש $f(x)-(x+2)$.`, String.raw`לפי סעיף א ההפרש הוא $\dfrac{2}{x+1}$.`],
      check: { kind: 'self' },
      short: String.raw`$f(x)-(x+2)=\dfrac{2}{x+1}>0$ לכל $x>-1$, ולכן הגרף מעל הישר.`,
      full: [
        String.raw`לפי סעיף א: $f(x)-(x+2)=\dfrac{2}{x+1}$.`,
        String.raw`בתחום $x>-1$ המכנה $x+1$ חיובי, והמונה 2 חיובי, ולכן ההפרש חיובי.`,
        String.raw`$f(x)>x+2$ לכל $x>-1$: הגרף מעל הישר, והם אינם נחתכים.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, ציר $x$, ציר $y$ והישר $x=3$. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [
        String.raw`בתחום $0\le x\le 3$ הפונקציה חיובית. השתמשו בצורה $f(x)=x+2+\dfrac{2}{x+1}$.`,
        String.raw`$\displaystyle\int\dfrac{2}{x+1}\,dx=2\ln(x+1)+C$.`,
      ],
      check: { kind: 'numeric', answer: 13.27258872, tol: 0.006, verify: "integrate('(x^2+3*x+4)/(x+1)', 0, 3)" },
      short: String.raw`$S=\left[\dfrac{x^2}{2}+2x+2\ln(x+1)\right]_0^3=\dfrac92+6+2\ln 4=10.5+2\ln 4\approx 13.27$.`,
      full: [
        String.raw`$S=\displaystyle\int_0^3\left(x+2+\dfrac{2}{x+1}\right)dx$.`,
        String.raw`פונקציה קדומה: $\dfrac{x^2}{2}+2x+2\ln(x+1)$.`,
        String.raw`בגבול העליון: $\dfrac92+6+2\ln 4=10.5+2\ln 4$. בגבול התחתון: $0+0+2\ln 1=0$.`,
        String.raw`$S=10.5+2\ln 4\approx 13.27$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`השטח המוגבל על ידי גרף הפונקציה, הישר $y=x+2$, ציר $y$ והישר $x=k$ ($k>0$) שווה ל-4. מצאו את $k$. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [
        String.raw`השטח בין הגרף לישר הוא $\displaystyle\int_0^{k}\left(f(x)-(x+2)\right)dx=\int_0^{k}\dfrac{2}{x+1}\,dx$.`,
        String.raw`$2\ln(k+1)=4$.`,
      ],
      check: { kind: 'numeric', answer: 6.389056099, tol: 0.006, verify: "root('2*log(x+1) - 2*log(0+1) - 4', 0, 10)" },
      short: String.raw`$\displaystyle\int_0^{k}\dfrac{2}{x+1}\,dx=2\ln(k+1)=4\ \Rightarrow\ k+1=e^2\ \Rightarrow\ k=e^2-1\approx 6.39$.`,
      full: [
        String.raw`לפי סעיף ב הגרף מעל הישר, ולכן השטח הוא $\displaystyle\int_0^{k}\left(f(x)-(x+2)\right)dx=\int_0^{k}\dfrac{2}{x+1}\,dx$.`,
        String.raw`$\Big[2\ln(x+1)\Big]_0^{k}=2\ln(k+1)-2\ln 1=2\ln(k+1)$.`,
        String.raw`$2\ln(k+1)=4\ \Rightarrow\ \ln(k+1)=2\ \Rightarrow\ k+1=e^2$.`,
        String.raw`$k=e^2-1\approx 6.39$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'c5a-10',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-area', 'calc-derivatives', 'calc-second-derivative', 'calc-antiderivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln x$, ונתונה הפונקציה $F(x)=x\ln x-x$, שתיהן בתחום $x>0$. $A$ היא הנקודה על גרף $f$ ששיעור ה-$x$ שלה הוא $e$. בנקודה $A$ מעבירים משיק לגרף $f$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.6, 4.6],
    yRange: [-1.6, 2],
    functions: [{ expr: 'log(x)', domain: [0.2, 4.6] }],
    points: [{ x: E, y: 1, label: 'A' }],
    labels: [{ at: [4.3, 1.25], text: 'f' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.6, 4.6],
    yRange: [-1.6, 2],
    functions: [{ expr: 'log(x)', domain: [0.2, 4.6] }, { expr: 'x/2.718282', domain: [-0.6, 4.6], label: 'y = x/e' }],
    shade: [
      { between: 'x/2.718282', from: 0, to: 1 },
      { between: ['x/2.718282', 'log(x)'], from: 1, to: E },
    ],
    points: [{ x: E, y: 1, label: 'A' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו ש-$F'(x)=\ln x$, כלומר $F$ היא פונקציה קדומה של $f$.`,
      hints: [String.raw`גזרו את $x\ln x$ לפי כלל המכפלה.`, String.raw`$(x\ln x)'=1\cdot\ln x+x\cdot\dfrac1x$.`],
      check: { kind: 'self' },
      short: String.raw`$F'(x)=\ln x+x\cdot\dfrac1x-1=\ln x+1-1=\ln x$.`,
      full: [
        String.raw`כלל המכפלה: $(x\ln x)'=1\cdot\ln x+x\cdot\dfrac1x=\ln x+1$.`,
        String.raw`$F'(x)=(\ln x+1)-1=\ln x=f(x)$.`,
        String.raw`לכן $\displaystyle\int\ln x\,dx=x\ln x-x+C$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהי משוואת המשיק לגרף $f$ בנקודה $A$?`,
      hints: [String.raw`$A(e,\ \ln e)=(e,1)$, ושיפוע המשיק הוא $f'(e)$.`, String.raw`$f'(x)=\dfrac1x$, ולכן $m=\dfrac1e$. הציבו ב-$y-1=m(x-e)$ ופשטו.`],
      check: { kind: 'choice', options: [String.raw`$y=ex-e^2+1$`, String.raw`$y=\dfrac{x}{e}+1$`, String.raw`$y=\dfrac{x}{e}$`, String.raw`$y=x-e+1$`], correct: 2 },
      short: String.raw`$m=f'(e)=\dfrac1e$; $y-1=\dfrac1e(x-e)\ \Rightarrow\ y=\dfrac{x}{e}$ – המשיק עובר בראשית הצירים.`,
      full: [
        String.raw`$f(e)=\ln e=1$, ולכן $A(e,1)$.`,
        String.raw`$f'(x)=\dfrac1x\ \Rightarrow\ m=f'(e)=\dfrac1e$.`,
        String.raw`$y-1=\dfrac1e(x-e)=\dfrac{x}{e}-1\ \Rightarrow\ y=\dfrac{x}{e}$.`,
        String.raw`המשיק עובר דרך ראשית הצירים $(0,0)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף $f$, המשיק וציר $x$. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [
        String.raw`גרף $f$ חותך את ציר $x$ ב-$x=1$, והמשיק חותך אותו ב-$x=0$. השטח מורכב: עד $x=1$ הוא בין המשיק לציר, ומ-$x=1$ עד $x=e$ הוא בין המשיק לגרף.`,
        String.raw`דרך נוחה: שטח המשולש שבין המשיק, ציר $x$ והישר $x=e$, פחות השטח שמתחת לגרף $f$ בין $x=1$ ל-$x=e$.`,
        String.raw`$\displaystyle\int_1^{e}\ln x\,dx=F(e)-F(1)$.`,
      ],
      check: { kind: 'numeric', answer: 0.359140914, tol: 0.006, verify: "integrate('x/e', 0, 1) + integrate('x/e - log(x)', 1, e)" },
      short: String.raw`משולש: $\dfrac{e\cdot 1}{2}$; מתחת לגרף: $F(e)-F(1)=0-(-1)=1$; $S=\dfrac{e}{2}-1\approx 0.36$.`,
      full: [
        String.raw`המשולש שקודקודיו $(0,0)$, $(e,0)$ ו-$A(e,1)$: שטחו $\dfrac{e\cdot 1}{2}=\dfrac{e}{2}$.`,
        String.raw`השטח שמתחת לגרף $f$ בין $x=1$ ל-$x=e$: $\displaystyle\int_1^{e}\ln x\,dx=F(e)-F(1)$.`,
        String.raw`$F(e)=e\ln e-e=0$, $F(1)=1\cdot\ln 1-1=-1$, ולכן האינטגרל שווה $0-(-1)=1$.`,
        String.raw`$S=\dfrac{e}{2}-1\approx 0.36$.`,
        String.raw`(הגרף של $\ln x$ קעור כלפי מטה, ולכן הוא מתחת למשיק – השטח אכן חיובי.)`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו שוב את השטח מסעיף ג, הפעם בלי להשתמש ב-$F$: היעזרו בכך ש-$y=\ln x$ שקול ל-$x=e^{y}$, ובשיקוף ביחס לישר $y=x$.`,
      hints: [
        String.raw`בשיקוף ביחס ל-$y=x$: גרף $\ln x$ עובר לגרף $y=e^{x}$, המשיק $y=\dfrac{x}{e}$ עובר לישר $y=ex$, וציר $x$ עובר לציר $y$.`,
        String.raw`השטח המשוקף מוגבל על ידי $y=e^{x}$, הישר $y=ex$ וציר $y$, בין $x=0$ ל-$x=1$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`השטח המשוקף: $\displaystyle\int_0^1\left(e^{x}-ex\right)dx=\left[e^{x}-\dfrac{ex^2}{2}\right]_0^1=e-\dfrac{e}{2}-1=\dfrac{e}{2}-1$.`,
      full: [
        String.raw`שיקוף ביחס לישר $y=x$ מחליף בין $x$ ל-$y$ ושומר על שטחים.`,
        String.raw`גרף $y=\ln x$ עובר ל-$y=e^{x}$; המשיק $y=\dfrac{x}{e}$ (כלומר $x=ey$) עובר ל-$y=ex$; ציר $x$ עובר לציר $y$; הנקודה $A(e,1)$ עוברת ל-$(1,e)$.`,
        String.raw`השטח המשוקף מוגבל בין $y=e^{x}$ (עליון) לבין $y=ex$ (תחתון), מציר $y$ עד $x=1$: $\displaystyle\int_0^1\left(e^{x}-ex\right)dx$.`,
        String.raw`$\left[e^{x}-\dfrac{ex^2}{2}\right]_0^1=\left(e-\dfrac{e}{2}\right)-1=\dfrac{e}{2}-1\approx 0.36$ – אותה תוצאה כמו בסעיף ג.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'c5a-11',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-area', 'calc-integrals', 'calc-volume'],
  intro: String.raw`נתונות הפונקציות $f(x)=e^{x}$ ו-$g(x)=4e^{-x}$. הגרפים נחתכים בנקודה $P$. השטח המסומן בשרטוט מוגבל על ידי שני הגרפים וציר $y$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.6, 2],
    yRange: [-0.5, 5.2],
    functions: [{ expr: 'exp(x)', domain: [-0.6, 1.6] }, { expr: '4*exp(-x)', domain: [-0.22, 2] }],
    shade: [{ between: ['4*exp(-x)', 'exp(x)'], from: 0, to: LN2 }],
    points: [{ x: LN2, y: 2, label: 'P' }],
    labels: [{ at: [1.7, 4.85], text: 'f' }, { at: [1.85, 0.9], text: 'g' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.6, 2],
    yRange: [-0.5, 5.2],
    functions: [{ expr: 'exp(x)', domain: [-0.6, 1.6] }, { expr: '4*exp(-x)', domain: [-0.22, 2] }, vseg(LN4, 0, 1)],
    shade: [
      { between: 'exp(x)', from: 0, to: LN2 },
      { between: '4*exp(-x)', from: LN2, to: LN4 },
    ],
    points: [{ x: LN2, y: 2, label: 'P' }],
    labels: [{ at: [1.6, 1.3], text: 'x = ln 4' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $P$. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [String.raw`$e^{x}=4e^{-x}$. כפלו את שני האגפים ב-$e^{x}$.`, String.raw`$e^{2x}=4$.`],
      check: { kind: 'numeric', answer: 0.693147181, tol: 0.006, verify: "root('exp(x) - 4*exp(-x)', 0, 2)" },
      short: String.raw`$e^{2x}=4\ \Rightarrow\ 2x=\ln 4\ \Rightarrow\ x=\ln 2\approx 0.69$; $P(\ln 2,\ 2)$.`,
      full: [
        String.raw`$e^{x}=4e^{-x}$. כופלים ב-$e^{x}$ (חיובי): $e^{2x}=4$.`,
        String.raw`$2x=\ln 4=2\ln 2\ \Rightarrow\ x=\ln 2\approx 0.69$.`,
        String.raw`$y=e^{\ln 2}=2$, כלומר $P(\ln 2,\ 2)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המסומן (בין שני הגרפים לציר $y$).`,
      hints: [
        String.raw`בין $x=0$ ל-$x=\ln 2$ גרף $g$ הוא העליון: $g(0)=4>f(0)=1$.`,
        String.raw`$S=\displaystyle\int_0^{\ln 2}\left(4e^{-x}-e^{x}\right)dx$, ופונקציה קדומה היא $-4e^{-x}-e^{x}$.`,
        String.raw`$e^{-\ln 2}=\dfrac12$.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: "integrate('4*exp(-x) - exp(x)', 0, log(2))" },
      short: String.raw`$S=\Big[-4e^{-x}-e^{x}\Big]_0^{\ln 2}=(-2-2)-(-4-1)=1$.`,
      full: [
        String.raw`$S=\displaystyle\int_0^{\ln 2}\left(4e^{-x}-e^{x}\right)dx=\Big[-4e^{-x}-e^{x}\Big]_0^{\ln 2}$.`,
        String.raw`בגבול העליון: $-4\cdot\dfrac12-2=-4$. בגבול התחתון: $-4-1=-5$.`,
        String.raw`$S=-4-(-5)=1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח שמתחת לשני הגרפים: הוא מוגבל מלמטה על ידי ציר $x$, מהצדדים על ידי ציר $y$ והישר $x=\ln 4$, ומלמעלה על ידי גרף $f$ משמאל ל-$P$ ועל ידי גרף $g$ מימין ל-$P$.`,
      hints: [
        String.raw`זהו שטח מורכב: פצלו אותו בנקודה $P$ לשני חלקים.`,
        String.raw`$S=\displaystyle\int_0^{\ln 2}e^{x}\,dx+\int_{\ln 2}^{\ln 4}4e^{-x}\,dx$.`,
        String.raw`$e^{-\ln 4}=\dfrac14$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: "integrate('exp(x)', 0, log(2)) + integrate('4*exp(-x)', log(2), log(4))" },
      short: String.raw`$\displaystyle\int_0^{\ln 2}e^{x}\,dx=2-1=1$, $\displaystyle\int_{\ln 2}^{\ln 4}4e^{-x}\,dx=-1+2=1$, ולכן $S=2$.`,
      full: [
        String.raw`חלק שמאלי (מתחת ל-$f$): $\displaystyle\int_0^{\ln 2}e^{x}\,dx=\Big[e^{x}\Big]_0^{\ln 2}=2-1=1$.`,
        String.raw`חלק ימני (מתחת ל-$g$): $\displaystyle\int_{\ln 2}^{\ln 4}4e^{-x}\,dx=\Big[-4e^{-x}\Big]_{\ln 2}^{\ln 4}=-4\cdot\dfrac14-\left(-4\cdot\dfrac12\right)=-1+2=1$.`,
        String.raw`$S=1+1=2$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`השטח מסעיף ב (בין שני הגרפים לציר $y$) מסתובב סביב ציר $x$. חשבו את נפח גוף הסיבוב שנוצר. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [
        String.raw`כששטח שבין שני גרפים מסתובב סביב ציר $x$: $V=\pi\displaystyle\int_a^b\left(g^2(x)-f^2(x)\right)dx$ – ריבוע העליון פחות ריבוע התחתון.`,
        String.raw`$g^2(x)=16e^{-2x}$ ו-$f^2(x)=e^{2x}$.`,
        String.raw`פונקציה קדומה: $-8e^{-2x}-\dfrac{e^{2x}}{2}$; $e^{2\ln 2}=4$, $e^{-2\ln 2}=\dfrac14$.`,
      ],
      check: { kind: 'numeric', answer: 14.13716694, tol: 0.006, verify: "pi * integrate('(4*exp(-x))^2 - (exp(x))^2', 0, log(2))" },
      short: String.raw`$V=\pi\displaystyle\int_0^{\ln 2}\left(16e^{-2x}-e^{2x}\right)dx=\pi\left[-8e^{-2x}-\dfrac{e^{2x}}{2}\right]_0^{\ln 2}=4.5\pi\approx 14.14$.`,
      full: [
        String.raw`$V=\pi\displaystyle\int_0^{\ln 2}\left(g^2(x)-f^2(x)\right)dx=\pi\int_0^{\ln 2}\left(16e^{-2x}-e^{2x}\right)dx$.`,
        String.raw`פונקציה קדומה: $-8e^{-2x}-\dfrac{e^{2x}}{2}$.`,
        String.raw`בגבול העליון: $-8\cdot\dfrac14-\dfrac42=-2-2=-4$. בגבול התחתון: $-8-\dfrac12=-8.5$.`,
        String.raw`$V=\pi\left(-4-(-8.5)\right)=4.5\pi\approx 14.14$.`,
        String.raw`שימו לב: מחסירים ריבועים, $g^2-f^2$, ולא מעלים בריבוע את ההפרש $(g-f)^2$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'c5a-12',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-area', 'calc-integrals', 'calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{e^{x}}{e^{x}+1}$, המוגדרת לכל $x$. בשרטוט מוצגים גרף הפונקציה והישר $y=1$.`,
  diagram: {
    kind: 'plot',
    xRange: [-3.2, 3.2],
    yRange: [-0.25, 1.4],
    functions: [{ expr: 'exp(x)/(exp(x)+1)', domain: [-3.2, 3.2] }, { expr: '1', dashed: true }, vseg(LN3, 0, 1)],
    labels: [{ at: [-1.6, 0.27], text: 'f' }, { at: [-2.5, 1.1], text: 'y = 1' }, { at: [1.75, 0.3], text: 'x = ln 3' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3.2, 3.2],
    yRange: [-0.25, 1.4],
    functions: [{ expr: 'exp(x)/(exp(x)+1)', domain: [-3.2, 3.2] }, { expr: '1', dashed: true }, vseg(LN3, 0, 1)],
    shade: [
      { between: 'exp(x)/(exp(x)+1)', from: 0, to: LN3 },
      { between: ['1', 'exp(x)/(exp(x)+1)'], from: 0, to: LN3 },
    ],
    labels: [{ at: [0.5, 0.3], text: 'S₁' }, { at: [0.45, 0.88], text: 'S₂' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו שלכל $x$ מתקיים $0<f(x)<1$, ושהפונקציה עולה לכל $x$.`,
      hints: [
        String.raw`השוו בין המונה למכנה: שניהם חיוביים, ומי מהם גדול יותר?`,
        String.raw`לעלייה: גזרו לפי כלל המנה ובדקו את סימן הנגזרת.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$0<e^{x}<e^{x}+1$ ולכן $0<f(x)<1$; $f'(x)=\dfrac{e^{x}}{(e^{x}+1)^2}>0$ ולכן $f$ עולה.`,
      full: [
        String.raw`$e^{x}>0$ לכל $x$, ולכן המונה והמכנה חיוביים ו-$f(x)>0$.`,
        String.raw`המונה קטן מהמכנה ($e^{x}<e^{x}+1$), ולכן $f(x)<1$.`,
        String.raw`כלל המנה: $f'(x)=\dfrac{e^{x}(e^{x}+1)-e^{x}\cdot e^{x}}{(e^{x}+1)^2}=\dfrac{e^{x}}{(e^{x}+1)^2}$.`,
        String.raw`המונה והמכנה של $f'$ חיוביים לכל $x$, ולכן $f'(x)>0$ והפונקציה עולה לכל $x$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, ציר $x$, ציר $y$ והישר $x=\ln 3$. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [
        String.raw`המונה $e^{x}$ הוא הנגזרת של המכנה $e^{x}+1$.`,
        String.raw`$\displaystyle\int\dfrac{u'(x)}{u(x)}\,dx=\ln|u(x)|+C$, ולכן $\displaystyle\int\dfrac{e^{x}}{e^{x}+1}\,dx=\ln(e^{x}+1)+C$.`,
      ],
      check: { kind: 'numeric', answer: 0.693147181, tol: 0.006, verify: "integrate('exp(x)/(exp(x)+1)', 0, log(3))" },
      short: String.raw`$S_1=\Big[\ln(e^{x}+1)\Big]_0^{\ln 3}=\ln 4-\ln 2=\ln 2\approx 0.69$.`,
      full: [
        String.raw`$f(x)>0$, ולכן $S_1=\displaystyle\int_0^{\ln 3}\dfrac{e^{x}}{e^{x}+1}\,dx$.`,
        String.raw`$(e^{x}+1)'=e^{x}$, כלומר האינטגרל מהצורה $\dfrac{u'}{u}$: פונקציה קדומה היא $\ln(e^{x}+1)$.`,
        String.raw`$S_1=\ln\left(e^{\ln 3}+1\right)-\ln\left(e^{0}+1\right)=\ln 4-\ln 2$.`,
        String.raw`$S_1=\ln\dfrac42=\ln 2\approx 0.69$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, הישר $y=1$, ציר $y$ והישר $x=\ln 3$. (אפשר לעגל לשתי ספרות אחרי הנקודה)`,
      hints: [
        String.raw`השטח הזה והשטח מסעיף ב משלימים זה את זה למלבן. מהן צלעות המלבן?`,
        String.raw`שטח המלבן הוא $\ln 3\cdot 1$. החסירו ממנו את השטח מסעיף ב.`,
      ],
      check: { kind: 'numeric', answer: 0.405465108, tol: 0.006, verify: "integrate('1 - exp(x)/(exp(x)+1)', 0, log(3))" },
      short: String.raw`מלבן פחות $S_1$: $S_2=\ln 3-\ln 2=\ln 1.5\approx 0.41$.`,
      full: [
        String.raw`לפי סעיף א הגרף כולו מתחת לישר $y=1$, ולכן השטח המבוקש הוא $S_2=\displaystyle\int_0^{\ln 3}\left(1-f(x)\right)dx$.`,
        String.raw`$S_2=\displaystyle\int_0^{\ln 3}1\,dx-\int_0^{\ln 3}f(x)\,dx$: שטח המלבן שצלעותיו $\ln 3$ ו-1, פחות $S_1$.`,
        String.raw`$S_2=\ln 3-\ln 2=\ln\dfrac32\approx 0.41$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, ציר $x$ והישרים $x=-2$ ו-$x=2$.`,
      hints: [
        String.raw`$S=\Big[\ln(e^{x}+1)\Big]_{-2}^{2}=\ln(e^{2}+1)-\ln(e^{-2}+1)$.`,
        String.raw`הפכו את הפרש הלוגריתמים ללוגריתם של מנה, ופשטו: $e^{-2}+1=\dfrac{1+e^{2}}{e^{2}}$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: "integrate('exp(x)/(exp(x)+1)', -2, 2)" },
      short: String.raw`$S=\ln\dfrac{e^{2}+1}{e^{-2}+1}=\ln e^{2}=2$.`,
      full: [
        String.raw`$S=\displaystyle\int_{-2}^{2}\dfrac{e^{x}}{e^{x}+1}\,dx=\ln(e^{2}+1)-\ln(e^{-2}+1)=\ln\dfrac{e^{2}+1}{e^{-2}+1}$.`,
        String.raw`$e^{-2}+1=\dfrac{1}{e^{2}}+1=\dfrac{1+e^{2}}{e^{2}}$.`,
        String.raw`$\dfrac{e^{2}+1}{e^{-2}+1}=(e^{2}+1)\cdot\dfrac{e^{2}}{1+e^{2}}=e^{2}$.`,
        String.raw`$S=\ln e^{2}=2$. (באותה דרך, השטח בין $x=-a$ ל-$x=a$ שווה בדיוק ל-$a$.)`,
      ],
    },
  ],
};

export const calc582Areas: ExerciseSet = {
  id: 'calc582-areas',
  questionnaire: '35582',
  title: 'שטחים עם פונקציות מעריכיות ולוגריתמיות',
  topicIds: ['differential-integral'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
