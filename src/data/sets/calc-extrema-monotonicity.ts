import type { Exercise, ExerciseSet } from './types';

/**
 * סט: נקודות קיצון ותחומי עלייה וירידה (שאלון 35581).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות רב-סעיפיות בסגנון בגרות. זוויות ברדיאנים.
 */

const T = 'differential-calculus';
const MONO = 'diff-intersections-monotonicity';
const INV = 'diff-investigation';
const SEC = 'diff-second-derivative';
const REL = 'diff-function-relations';
const RULES = 'diff-rules';
const ROUND = 'אפשר להקליד ביטוי מדויק או לדייק ל-2 ספרות אחרי הנקודה.';

/* verify: every value is recomputed from the function of the question */
/** The function `expr` evaluated at the mathjs expression `x0`. */
const at = (expr: string, x0: string) => expr.replaceAll('x', `(${x0})`);

const F2 = 'x+9/x';
const X2 = "root('1-9/x^2', 1, 8)";

const F3 = 'x^3-12*x';
const X3A = "root('3*x^2-12', -3, 0)";
const X3B = "root('3*x^2-12', 0, 5)";

const F5 = '(x-6)*sqrt(x)';
const X5 = "root('sqrt(x)+(x-6)/(2*sqrt(x))', 0.5, 8)";

const F6 = 'x+2*cos(x)';
const X6A = "root('1-2*sin(x)', 0, 1.5)";
const X6B = "root('1-2*sin(x)', 1.6, 3.1)";

const F7 = 'x^4-6*x^3+12*x^2-5*x';

const F8 = '4*x/(x^2+4)';
const X8 = "root('(4*(x^2+4)-4*x*2*x)/(x^2+4)^2', 1, 6)";

const F9 = 'x^4-4*x^3+10';
const X9 = "root('4*x^3-12*x^2', 1, 5)";
const X9I = "root('12*x^2-24*x', 1, 3)";

const F10 = '(1-2*x)/x^2';
const X10 = "root('(-2*x^2-(1-2*x)*2*x)/x^4', 0.5, 3)";

const F11 = 'x+2*sqrt(5-x)';
const X11 = "root('1-1/sqrt(5-x)', 0, 4.9)";

const F12 = '2*sin(x)+sin(2*x)';
const X12 = "root('2*cos(x)+2*cos(2*x)', 0.5, 2)";

const e1: Exercise = {
  id: 'cem-1',
  level: 1,
  topicId: T,
  subtopicIds: [MONO],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-6x^2+9x+2$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1.1, 0.7], yRange: [-15, 8], functions: [{ expr: 'x^3-6*x^2+9*x+2', label: 'f', domain: [-1, 0.6] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.6, 4.6], yRange: [-2, 10], functions: [{ expr: 'x^3-6*x^2+9*x+2', label: 'f' }], points: [{ x: 1, y: 6, label: '(1, 6)' }, { x: 3, y: 2, label: '(3, 2)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`היעזרו בטבלת סימנים של $f'(x)$ ומצאו את תחום הירידה של $f(x)$.`,
      hints: [
        String.raw`הפונקציה יורדת בתחום שבו $f'(x)<0$.`,
        String.raw`$f'(x)=3x^2-12x+9$. מצאו את נקודות האפס של הנגזרת ובדקו את סימנה בכל אחד מהתחומים שביניהן.`,
      ],
      check: { kind: 'choice', options: [String.raw`$x<1$ או $x>3$`, String.raw`$1<x<3$`, String.raw`$x<2$`, String.raw`$-3<x<-1$`], correct: 1 },
      short: String.raw`$f'(x)=3(x-1)(x-3)$ שלילית בין השורשים, ולכן $f$ יורדת בתחום $1<x<3$.`,
      full: [
        String.raw`$f'(x)=3x^2-12x+9=3(x^2-4x+3)=3(x-1)(x-3)$.`,
        String.raw`$f'(x)=0$ כאשר $x=1$ או $x=3$.`,
        String.raw`טבלת סימנים: עבור $x<1$ (למשל $x=0$): $f'(0)=9>0$. עבור $1<x<3$ (למשל $x=2$): $f'(2)=-3<0$. עבור $x>3$ (למשל $x=4$): $f'(4)=9>0$.`,
        String.raw`לכן $f$ עולה כאשר $x<1$ או $x>3$, ויורדת כאשר $1<x<3$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cem-2',
  level: 1,
  topicId: T,
  subtopicIds: [MONO, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=x+\dfrac{9}{x}$ בתחום $x>0$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [0, 1.8], yRange: [0, 25], functions: [{ expr: 'x+9/x', label: 'f', domain: [0.4, 1.6] }] },
  solutionDiagram: { kind: 'plot', xRange: [-1, 10], yRange: [0, 14], functions: [{ expr: 'x+9/x', label: 'f', domain: [0.5, 10] }], points: [{ x: 3, y: 6, label: '(3, 6)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`לפונקציה יש בתחום הנתון נקודת מינימום אחת. חשבו את שיעור ה-$y$ שלה.`,
      hints: [
        String.raw`בנקודת קיצון פנימית מתקיים $f'(x)=0$.`,
        String.raw`$f'(x)=1-\dfrac{9}{x^2}$. פתרו $f'(x)=0$ בתחום $x>0$ והציבו את הפתרון ב-$f$.`,
      ],
      check: { kind: 'numeric', answer: 6, verify: at(F2, X2) },
      short: String.raw`$f'(x)=1-\dfrac{9}{x^2}=0\ \Rightarrow\ x=3$ (בתחום $x>0$), ו-$f(3)=3+3=6$.`,
      full: [
        String.raw`$f'(x)=1-\dfrac{9}{x^2}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ x^2=9\ \Rightarrow\ x=3$ (הפתרון $x=-3$ אינו בתחום).`,
        String.raw`סימן הנגזרת: $f'(1)=1-9=-8<0$ ו-$f'(4)=1-\dfrac{9}{16}>0$. הנגזרת עוברת משלילית לחיובית, ולכן ב-$x=3$ יש מינימום.`,
        String.raw`$f(3)=3+\dfrac{9}{3}=6$. נקודת המינימום היא $(3,6)$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cem-3',
  level: 1,
  topicId: T,
  subtopicIds: [INV],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-12x$ בקטע הסגור $-3\le x\le 5$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1, 1], yRange: [-10, 10], functions: [{ expr: 'x^3-12*x', label: 'f', domain: [-0.8, 0.8] }] },
  solutionDiagram: { kind: 'plot', xRange: [-4, 6], yRange: [-25, 75], functions: [{ expr: 'x^3-12*x', label: 'f', domain: [-3, 5] }], points: [{ x: -3, y: 9, label: '(-3, 9)' }, { x: -2, y: 16, label: '(-2, 16)' }, { x: 2, y: -16, label: '(2, -16)' }, { x: 5, y: 65, label: '(5, 65)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הערך הגדול ביותר של $f(x)$ בקטע הנתון (המקסימום המוחלט).`,
      hints: [
        String.raw`בקטע סגור הקיצון המוחלט מתקבל בנקודה שבה $f'(x)=0$ או באחד מקצות הקטע.`,
        String.raw`$f'(x)=3x^2-12$ מתאפסת ב-$x=\pm 2$. השוו בין ערכי $f$ בנקודות $x=-3,\ -2,\ 2,\ 5$.`,
      ],
      check: { kind: 'numeric', answer: 65, verify: `max(${at(F3, '-3')}, ${at(F3, X3A)}, ${at(F3, X3B)}, ${at(F3, '5')})` },
      short: String.raw`משווים ערכים בנקודות החשודות ובקצוות: $f(-3)=9$, $f(-2)=16$, $f(2)=-16$, $f(5)=65$. המקסימום המוחלט הוא $65$, בקצה $x=5$.`,
      full: [
        String.raw`$f'(x)=3x^2-12=0\ \Rightarrow\ x=\pm 2$. שתי הנקודות נמצאות בקטע.`,
        String.raw`ערכים בנקודות אלה: $f(-2)=-8+24=16$, $f(2)=8-24=-16$.`,
        String.raw`ערכים בקצוות: $f(-3)=-27+36=9$, $f(5)=125-60=65$.`,
        String.raw`הערך הגדול ביותר הוא $65$, והוא מתקבל בקצה $x=5$ ולא בנקודת המקסימום המקומי $(-2,16)$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cem-4',
  level: 1,
  topicId: T,
  subtopicIds: [SEC],
  intro: String.raw`נתונה הפונקציה $f(x)=x^4-4x^3-18x^2+10$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-3.7, -1.8], yRange: [-30, 130], functions: [{ expr: 'x^4-4*x^3-18*x^2+10', label: 'f', domain: [-3.5, -2] }] },
  solutionDiagram: { kind: 'plot', xRange: [-3.5, 6.5], yRange: [-340, 130], functions: [{ expr: 'x^4-4*x^3-18*x^2+10', label: 'f' }], points: [{ x: -1, y: -3, label: '(-1, -3)' }, { x: 3, y: -179, label: '(3, -179)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`באיזה תחום הפונקציה קעורה כלפי מטה ($\cap$)?`,
      hints: [
        String.raw`הפונקציה קעורה כלפי מטה בתחום שבו $f''(x)<0$.`,
        String.raw`$f''(x)=12x^2-24x-36$. מצאו את נקודות האפס של $f''$ ובדקו את סימנה.`,
      ],
      check: { kind: 'choice', options: [String.raw`$-1<x<3$`, String.raw`$x<-1$ או $x>3$`, String.raw`$-3<x<1$`, String.raw`$x<3$`], correct: 0 },
      short: String.raw`$f''(x)=12(x+1)(x-3)$ שלילית בין השורשים, ולכן $f$ קעורה כלפי מטה בתחום $-1<x<3$.`,
      full: [
        String.raw`$f'(x)=4x^3-12x^2-36x$.`,
        String.raw`$f''(x)=12x^2-24x-36=12(x^2-2x-3)=12(x+1)(x-3)$.`,
        String.raw`$f''(x)=0$ כאשר $x=-1$ או $x=3$. סימנים: $f''(-2)=60>0$, $f''(0)=-36<0$, $f''(4)=60>0$.`,
        String.raw`לכן $f$ קעורה כלפי מטה ($\cap$) בתחום $-1<x<3$, וקעורה כלפי מעלה ($\cup$) כאשר $x<-1$ או $x>3$. ב-$x=-1$ וב-$x=3$ יש נקודות פיתול.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cem-5',
  level: 2,
  topicId: T,
  subtopicIds: [RULES, MONO, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=(x-6)\sqrt{x}$, המוגדרת עבור $x\ge 0$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [3, 7.5], yRange: [-6, 4], functions: [{ expr: '(x-6)*sqrt(x)', label: 'f', domain: [3.5, 7] }] },
  solutionDiagram: { kind: 'plot', xRange: [-1, 10.5], yRange: [-7, 12], functions: [{ expr: '(x-6)*sqrt(x)', label: 'f', domain: [0, 10.5] }], points: [{ x: 0, y: 0, label: '(0, 0)' }, { x: 2, y: -5.657, label: '(2, -4√2)' }, { x: 9, y: 9, label: '(9, 9)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה שבה $f'(x)=0$.`,
      hints: [
        String.raw`גזרו לפי כלל המכפלה: $(u\cdot v)'=u'v+uv'$, כאשר $u=x-6$ ו-$v=\sqrt{x}$.`,
        String.raw`$f'(x)=\sqrt{x}+\dfrac{x-6}{2\sqrt{x}}$. עשו מכנה משותף והשוו את המונה לאפס.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: X5 },
      short: String.raw`$f'(x)=\dfrac{3x-6}{2\sqrt{x}}=0\ \Rightarrow\ x=2$.`,
      full: [
        String.raw`$f'(x)=1\cdot\sqrt{x}+(x-6)\cdot\dfrac{1}{2\sqrt{x}}$ (עבור $x>0$).`,
        String.raw`מכנה משותף: $f'(x)=\dfrac{2x+x-6}{2\sqrt{x}}=\dfrac{3x-6}{2\sqrt{x}}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ 3x-6=0\ \Rightarrow\ x=2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`קבעו בעזרת טבלת סימנים את סוג הקיצון בנקודה שמצאתם, וחשבו את ערך הפונקציה בה. ${ROUND}`,
      hints: [
        String.raw`המכנה $2\sqrt{x}$ חיובי לכל $x>0$, ולכן סימן $f'$ נקבע לפי המונה $3x-6$.`,
        String.raw`בדקו את סימן $f'$ ב-$x=1$ וב-$x=4$, ואז הציבו $x=2$ ב-$f$.`,
      ],
      check: { kind: 'numeric', answer: -5.65685424949, tol: 0.006, verify: at(F5, X5) },
      short: String.raw`$f'$ עוברת משלילית לחיובית ב-$x=2$, ולכן זו נקודת מינימום: $f(2)=-4\sqrt{2}\approx -5.66$.`,
      full: [
        String.raw`סימן $f'(x)=\dfrac{3x-6}{2\sqrt{x}}$ נקבע לפי המונה, כי המכנה חיובי.`,
        String.raw`עבור $0<x<2$: $3x-6<0$, כלומר $f'<0$ והפונקציה יורדת. עבור $x>2$: $f'>0$ והפונקציה עולה.`,
        String.raw`הנגזרת עוברת משלילית לחיובית, ולכן ב-$x=2$ יש מינימום מקומי.`,
        String.raw`$f(2)=(2-6)\sqrt{2}=-4\sqrt{2}\approx -5.66$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו הערך הגדול ביותר של $f(x)$ בקטע $0\le x\le 9$?`,
      hints: [
        String.raw`בתוך הקטע יש רק נקודת מינימום, ולכן המקסימום המוחלט מתקבל באחד הקצוות.`,
        String.raw`השוו בין $f(0)$ ל-$f(9)$.`,
      ],
      check: { kind: 'numeric', answer: 9, verify: `max(${at(F5, '0')}, ${at(F5, X5)}, ${at(F5, '9')})` },
      short: String.raw`משווים קצוות: $f(0)=0$, $f(9)=3\cdot 3=9$. המקסימום המוחלט בקטע הוא $9$.`,
      full: [
        String.raw`בקטע $0\le x\le 9$ הפונקציה יורדת עד $x=2$ ועולה אחריו, ולכן הערך הגדול ביותר מתקבל באחד מקצות הקטע.`,
        String.raw`$f(0)=(0-6)\cdot 0=0$.`,
        String.raw`$f(9)=(9-6)\cdot\sqrt{9}=3\cdot 3=9$.`,
        String.raw`$9>0$, ולכן המקסימום המוחלט בקטע הוא $9$, והוא מתקבל ב-$x=9$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cem-6',
  level: 2,
  topicId: T,
  subtopicIds: [RULES, MONO, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=x+2\cos x$ בקטע $0\le x\le\pi$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [1.1, 1.6], yRange: [1.5, 2.1], functions: [{ expr: 'x+2*cos(x)', label: 'f', domain: [1.2, 1.5] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [0, 3], functions: [{ expr: 'x+2*cos(x)', label: 'f', domain: [0, 3.14159265] }], points: [{ x: 0, y: 2 }, { x: 0.5236, y: 2.2556, label: 'π/6' }, { x: 2.618, y: 0.8859, label: '5π/6' }, { x: 3.14159265, y: 1.1416 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`בקטע הנתון יש שתי נקודות שבהן $f'(x)=0$. מצאו את שיעור ה-$x$ הקטן מבין השניים. ${ROUND}`,
      hints: [String.raw`$(\cos x)'=-\sin x$, ולכן $f'(x)=1-2\sin x$.`, String.raw`פתרו $\sin x=\dfrac12$ בקטע $0\le x\le\pi$.`],
      check: { kind: 'numeric', answer: 0.523598775598, tol: 0.006, verify: X6A },
      short: String.raw`$f'(x)=1-2\sin x=0\ \Rightarrow\ \sin x=\dfrac12\ \Rightarrow\ x=\dfrac{\pi}{6}$ או $x=\dfrac{5\pi}{6}$. הקטן: $\dfrac{\pi}{6}\approx 0.52$.`,
      full: [
        String.raw`$f'(x)=1-2\sin x$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ \sin x=\dfrac12$.`,
        String.raw`בקטע $0\le x\le\pi$: $x=\dfrac{\pi}{6}$ או $x=\pi-\dfrac{\pi}{6}=\dfrac{5\pi}{6}$.`,
        String.raw`הקטן מבין השניים: $x=\dfrac{\pi}{6}\approx 0.52$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו תחום הירידה של $f(x)$ בקטע הנתון?`,
      hints: [
        String.raw`$f$ יורדת כאשר $1-2\sin x<0$, כלומר כאשר $\sin x>\dfrac12$.`,
        String.raw`בדקו את סימן $f'$ בנקודה אחת מכל תחום, למשל ב-$x=0$, ב-$x=\dfrac{\pi}{2}$ וב-$x=\pi$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$0<x<\dfrac{\pi}{6}$ או $\dfrac{5\pi}{6}<x<\pi$`, String.raw`$\dfrac{\pi}{3}<x<\dfrac{2\pi}{3}$`, String.raw`$\dfrac{\pi}{6}<x<\dfrac{5\pi}{6}$`, String.raw`$0<x<\dfrac{\pi}{2}$`],
        correct: 2,
      },
      short: String.raw`$f'(x)<0$ כאשר $\sin x>\dfrac12$, כלומר בתחום $\dfrac{\pi}{6}<x<\dfrac{5\pi}{6}$.`,
      full: [
        String.raw`טבלת סימנים של $f'(x)=1-2\sin x$ בקטע:`,
        String.raw`עבור $0<x<\dfrac{\pi}{6}$ (למשל $x=0$): $f'(0)=1>0$, עלייה.`,
        String.raw`עבור $\dfrac{\pi}{6}<x<\dfrac{5\pi}{6}$ (למשל $x=\dfrac{\pi}{2}$): $f'=1-2=-1<0$, ירידה.`,
        String.raw`עבור $\dfrac{5\pi}{6}<x<\pi$ (למשל $x=\pi$): $f'(\pi)=1>0$, עלייה.`,
        String.raw`תחום הירידה: $\dfrac{\pi}{6}<x<\dfrac{5\pi}{6}$. מכאן שב-$x=\dfrac{\pi}{6}$ יש מקסימום מקומי וב-$x=\dfrac{5\pi}{6}$ יש מינימום מקומי.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הערך הקטן ביותר של $f(x)$ בקטע הנתון (המינימום המוחלט). ${ROUND}`,
      hints: [
        String.raw`המינימום המוחלט מתקבל בנקודת מינימום מקומי או באחד מקצות הקטע.`,
        String.raw`השוו בין $f(0)$, $f\!\left(\dfrac{5\pi}{6}\right)$ ו-$f(\pi)$.`,
      ],
      check: { kind: 'numeric', answer: 0.885943070423, tol: 0.006, verify: `min(${at(F6, '0')}, ${at(F6, X6A)}, ${at(F6, X6B)}, ${at(F6, 'pi')})` },
      short: String.raw`$f(0)=2$, $f\!\left(\tfrac{5\pi}{6}\right)=\tfrac{5\pi}{6}-\sqrt3\approx 0.89$, $f(\pi)=\pi-2\approx 1.14$. המינימום המוחלט: $\tfrac{5\pi}{6}-\sqrt3\approx 0.89$.`,
      full: [
        String.raw`המועמדים למינימום מוחלט: המינימום המקומי ב-$x=\dfrac{5\pi}{6}$ ושני קצות הקטע.`,
        String.raw`$f\!\left(\dfrac{5\pi}{6}\right)=\dfrac{5\pi}{6}+2\cdot\left(-\dfrac{\sqrt3}{2}\right)=\dfrac{5\pi}{6}-\sqrt3\approx 0.89$.`,
        String.raw`$f(0)=0+2=2$, $f(\pi)=\pi-2\approx 1.14$.`,
        String.raw`הקטן מבין השלושה הוא $\dfrac{5\pi}{6}-\sqrt3\approx 0.89$, וזה המינימום המוחלט בקטע.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cem-7',
  level: 2,
  topicId: T,
  subtopicIds: [RULES, SEC],
  intro: String.raw`נתונה הפונקציה $f(x)=x^4-6x^3+12x^2-5x$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [2.5, 4.1], yRange: [0, 50], functions: [{ expr: 'x^4-6*x^3+12*x^2-5*x', label: 'f', domain: [2.6, 4] }] },
  solutionDiagram: { kind: 'plot', xRange: [-1, 4], yRange: [-3, 20], functions: [{ expr: 'x^4-6*x^3+12*x^2-5*x', label: 'f' }], points: [{ x: 1, y: 2, label: '(1, 2)' }, { x: 2, y: 6, label: '(2, 6)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי הנגזרת השנייה $f''(x)$?`,
      hints: [String.raw`גזרו פעם אחת כדי לקבל את $f'(x)$, ואז גזרו את התוצאה פעם נוספת.`, String.raw`$f'(x)=4x^3-18x^2+24x-5$.`],
      check: { kind: 'choice', options: [String.raw`$4x^3-18x^2+24x-5$`, String.raw`$12x^2-18x+24$`, String.raw`$12x^2-36x+12$`, String.raw`$12x^2-36x+24$`], correct: 3 },
      short: String.raw`$f'(x)=4x^3-18x^2+24x-5$, ולכן $f''(x)=12x^2-36x+24$.`,
      full: [String.raw`$f'(x)=4x^3-18x^2+24x-5$.`, String.raw`גוזרים שוב: $(4x^3)'=12x^2$, $(18x^2)'=36x$, $(24x)'=24$, $(5)'=0$.`, String.raw`$f''(x)=12x^2-36x+24$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`לפונקציה שתי נקודות פיתול. מצאו את שיעור ה-$y$ של נקודת הפיתול ששיעור ה-$x$ שלה קטן יותר.`,
      hints: [
        String.raw`נקודת פיתול היא נקודה שבה $f''$ מתאפסת ומחליפה סימן.`,
        String.raw`$f''(x)=12(x-1)(x-2)$. בדקו שהסימן מתחלף, והציבו את ה-$x$ הקטן בפונקציה $f$ (ולא בנגזרת).`,
      ],
      check: { kind: 'numeric', answer: 2, verify: at(F7, "root('12*x^2-36*x+24', 0, 1.5)") },
      short: String.raw`$f''(x)=12(x-1)(x-2)$ מחליפה סימן ב-$x=1$ וב-$x=2$. $f(1)=1-6+12-5=2$.`,
      full: [
        String.raw`$f''(x)=12(x^2-3x+2)=12(x-1)(x-2)$, ולכן $f''(x)=0$ כאשר $x=1$ או $x=2$.`,
        String.raw`סימנים: $f''(0)=24>0$, $f''(1.5)=-3<0$, $f''(3)=24>0$. הסימן מתחלף בשתי הנקודות, ולכן שתיהן נקודות פיתול.`,
        String.raw`$f(1)=1-6+12-5=2$. נקודת הפיתול היא $(1,2)$ (השנייה היא $(2,6)$).`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`באיזה תחום הפונקציה קעורה כלפי מעלה ($\cup$)?`,
      hints: [String.raw`קעירות כלפי מעלה: $f''(x)>0$.`, String.raw`היעזרו בסימני $f''$ שמצאתם בסעיף הקודם.`],
      check: { kind: 'choice', options: [String.raw`$1<x<2$`, String.raw`$x<1$ או $x>2$`, String.raw`$x>1$`, String.raw`לכל $x$`], correct: 1 },
      short: String.raw`$f''(x)=12(x-1)(x-2)>0$ מחוץ לשורשים: $x<1$ או $x>2$.`,
      full: [
        String.raw`$f''(x)=12(x-1)(x-2)$ היא פרבולה "מחייכת" עם שורשים $1$ ו-$2$.`,
        String.raw`$f''(x)>0$ כאשר $x<1$ או $x>2$: שם $f$ קעורה כלפי מעלה ($\cup$).`,
        String.raw`$f''(x)<0$ כאשר $1<x<2$: שם $f$ קעורה כלפי מטה ($\cap$).`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cem-8',
  level: 2,
  topicId: T,
  subtopicIds: [RULES, MONO, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{4x}{x^2+4}$, המוגדרת לכל $x$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [0, 1.7], yRange: [0, 1.2], functions: [{ expr: '4*x/(x^2+4)', label: 'f', domain: [0.2, 1.5] }] },
  solutionDiagram: { kind: 'plot', xRange: [-8, 8], yRange: [-1.5, 1.5], functions: [{ expr: '4*x/(x^2+4)', label: 'f' }], points: [{ x: 2, y: 1, label: '(2, 1)' }, { x: -2, y: -1, label: '(-2, -1)' }, { x: 6, y: 0.6, label: '(6, 0.6)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי הנגזרת $f'(x)$?`,
      hints: [
        String.raw`כלל המנה: $\left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}$, כאשר $u=4x$ ו-$v=x^2+4$.`,
        String.raw`המונה של הנגזרת: $4(x^2+4)-4x\cdot 2x$. שימו לב לסדר האיברים ולסימן המינוס.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\dfrac{16-4x^2}{(x^2+4)^2}$`, String.raw`$\dfrac{4x^2-16}{(x^2+4)^2}$`, String.raw`$\dfrac{12x^2+16}{(x^2+4)^2}$`, String.raw`$\dfrac{2}{x}$`],
        correct: 0,
      },
      short: String.raw`$f'(x)=\dfrac{4(x^2+4)-4x\cdot 2x}{(x^2+4)^2}=\dfrac{16-4x^2}{(x^2+4)^2}$.`,
      full: [
        String.raw`$u=4x,\ u'=4$; $v=x^2+4,\ v'=2x$.`,
        String.raw`$f'(x)=\dfrac{4(x^2+4)-4x\cdot 2x}{(x^2+4)^2}=\dfrac{4x^2+16-8x^2}{(x^2+4)^2}$.`,
        String.raw`$f'(x)=\dfrac{16-4x^2}{(x^2+4)^2}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו תחום העלייה של $f(x)$?`,
      hints: [
        String.raw`המכנה $(x^2+4)^2$ חיובי לכל $x$, ולכן סימן $f'$ נקבע לפי המונה $16-4x^2$.`,
        String.raw`פתרו את אי-השוויון $16-4x^2>0$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$x<-2$ או $x>2$`, String.raw`$x>0$`, String.raw`$-2<x<2$`, String.raw`$x<2$`], correct: 2 },
      short: String.raw`$16-4x^2>0\ \Rightarrow\ x^2<4$, ולכן $f$ עולה בתחום $-2<x<2$.`,
      full: [
        String.raw`המכנה חיובי תמיד, ולכן סימן $f'(x)$ כסימן $16-4x^2=4(2-x)(2+x)$.`,
        String.raw`טבלת סימנים: עבור $x<-2$: $f'<0$ (ירידה). עבור $-2<x<2$: $f'>0$ (עלייה). עבור $x>2$: $f'<0$ (ירידה).`,
        String.raw`תחום העלייה: $-2<x<2$. לכן $(-2,-1)$ היא נקודת מינימום ו-$(2,1)$ היא נקודת מקסימום.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הערך הקטן ביותר של $f(x)$ בקטע $1\le x\le 6$.`,
      hints: [
        String.raw`בתוך הקטע יש רק נקודת מקסימום ($x=2$), ולכן המינימום המוחלט בקטע מתקבל באחד הקצוות.`,
        String.raw`השוו בין $f(1)$ ל-$f(6)$.`,
      ],
      check: { kind: 'numeric', answer: 0.6, verify: `min(${at(F8, '1')}, ${at(F8, X8)}, ${at(F8, '6')})` },
      short: String.raw`$f(1)=\dfrac45=0.8$, $f(6)=\dfrac{24}{40}=0.6$. המינימום המוחלט בקטע הוא $0.6$, בקצה $x=6$.`,
      full: [
        String.raw`בקטע $1\le x\le 6$ הפונקציה עולה עד $x=2$ ויורדת אחריו, ולכן הערך הקטן ביותר מתקבל באחד מקצות הקטע.`,
        String.raw`$f(1)=\dfrac{4}{1+4}=0.8$.`,
        String.raw`$f(6)=\dfrac{24}{36+4}=\dfrac{24}{40}=0.6$.`,
        String.raw`$0.6<0.8$, ולכן המינימום המוחלט בקטע הוא $0.6$, והוא מתקבל ב-$x=6$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cem-9',
  level: 3,
  topicId: T,
  subtopicIds: [MONO, INV, SEC, REL],
  intro: String.raw`נתונה הפונקציה $f(x)=x^4-4x^3+10$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [3.5, 4.6], yRange: [-15, 60], functions: [{ expr: 'x^4-4*x^3+10', label: 'f', domain: [3.6, 4.5] }] },
  solutionDiagram: { kind: 'plot', xRange: [-1.6, 4.6], yRange: [-20, 30], functions: [{ expr: 'x^4-4*x^3+10', label: 'f' }], points: [{ x: 0, y: 10, label: '(0, 10)' }, { x: 2, y: -6, label: '(2, -6)' }, { x: 3, y: -17, label: '(3, -17)' }, { x: -1, y: 15, label: '(-1, 15)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`פתרו את המשוואה $f'(x)=0$. הקלידו את הפתרון הגדול מבין השניים.`,
      hints: [String.raw`$f'(x)=4x^3-12x^2$.`, String.raw`הוציאו גורם משותף: $4x^2(x-3)=0$.`],
      check: { kind: 'numeric', answer: 3, verify: X9 },
      short: String.raw`$f'(x)=4x^2(x-3)=0\ \Rightarrow\ x=0$ או $x=3$. הגדול: $3$.`,
      full: [String.raw`$f'(x)=4x^3-12x^2=4x^2(x-3)$.`, String.raw`$f'(x)=0\ \Rightarrow\ x=0$ או $x=3$.`, String.raw`הפתרון הגדול הוא $x=3$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`ערכו טבלת סימנים של $f'(x)$. מה מתקיים בנקודה שבה $x=0$?`,
      hints: [
        String.raw`נקודה שבה $f'(x)=0$ היא נקודת קיצון רק אם הנגזרת מחליפה בה סימן.`,
        String.raw`הגורם $4x^2$ אינו שלילי משני צדי $x=0$. בדקו למשל את $f'(-1)$ ואת $f'(1)$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`מקסימום מקומי`, String.raw`מינימום מקומי`, String.raw`אין קיצון: $f'$ שלילית משני צדי הנקודה`, String.raw`אין קיצון: $f'$ חיובית משני צדי הנקודה`],
        correct: 2,
      },
      short: String.raw`$f'(-1)=-16<0$ וגם $f'(1)=-8<0$: הנגזרת אינה מחליפה סימן ב-$x=0$, ולכן אין שם קיצון (הפונקציה יורדת משני הצדדים).`,
      full: [
        String.raw`$f'(x)=4x^2(x-3)$. הגורם $4x^2$ חיובי לכל $x\ne 0$, ולכן סימן $f'$ כסימן $(x-3)$.`,
        String.raw`עבור $x<0$: $f'<0$. עבור $0<x<3$: $f'<0$. עבור $x>3$: $f'>0$.`,
        String.raw`ב-$x=0$ הנגזרת מתאפסת אך נשארת שלילית משני הצדדים, ולכן הפונקציה יורדת לפני הנקודה ואחריה ואין בה קיצון.`,
        String.raw`מסקנה: $f$ יורדת לכל $x<3$ ועולה לכל $x>3$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את נקודת הקיצון של הפונקציה וקבעו את סוגה. הקלידו את שיעור ה-$y$ שלה.`,
      hints: [String.raw`לפי טבלת הסימנים, ב-$x=3$ הנגזרת עוברת משלילית לחיובית.`, String.raw`הציבו $x=3$ ב-$f(x)$.`],
      check: { kind: 'numeric', answer: -17, verify: at(F9, X9) },
      short: String.raw`ב-$x=3$ הנגזרת עוברת משלילית לחיובית: מינימום. $f(3)=81-108+10=-17$.`,
      full: [
        String.raw`ב-$x=3$: $f'<0$ משמאל ו-$f'>0$ מימין, ולכן זו נקודת מינימום.`,
        String.raw`$f(3)=3^4-4\cdot 3^3+10=81-108+10=-17$.`,
        String.raw`נקודת המינימום היא $(3,-17)$. מכיוון ש-$f$ יורדת לכל $x<3$ ועולה לכל $x>3$, זהו גם המינימום המוחלט של הפונקציה.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את נקודות הפיתול של הפונקציה. הקלידו את שיעור ה-$y$ של נקודת הפיתול ששיעור ה-$x$ שלה שונה מאפס.`,
      hints: [
        String.raw`$f''(x)=12x^2-24x$. מצאו היכן $f''$ מתאפסת ובדקו שהיא מחליפה סימן.`,
        String.raw`$f''(x)=12x(x-2)$. הציבו את ה-$x$ המתאים בפונקציה $f$.`,
      ],
      check: { kind: 'numeric', answer: -6, verify: at(F9, X9I) },
      short: String.raw`$f''(x)=12x(x-2)$ מחליפה סימן ב-$x=0$ וב-$x=2$. נקודות הפיתול: $(0,10)$ ו-$(2,-6)$. התשובה: $-6$.`,
      full: [
        String.raw`$f''(x)=12x^2-24x=12x(x-2)$, ולכן $f''(x)=0$ כאשר $x=0$ או $x=2$.`,
        String.raw`סימנים: $f''(-1)=36>0$ ($\cup$), $f''(1)=-12<0$ ($\cap$), $f''(3)=36>0$ ($\cup$). הסימן מתחלף בשתי הנקודות.`,
        String.raw`$f(0)=10$ ו-$f(2)=16-32+10=-6$.`,
        String.raw`נקודות הפיתול: $(0,10)$ ו-$(2,-6)$. שימו לב: ב-$(0,10)$ גם $f'=0$, כלומר זו נקודת פיתול שהמשיק בה אופקי.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מהו הערך הגדול ביותר של $f(x)$ בקטע $-1\le x\le 4$?`,
      hints: [
        String.raw`בתוך הקטע אין נקודת מקסימום, ולכן המקסימום המוחלט מתקבל באחד מקצות הקטע.`,
        String.raw`השוו בין $f(-1)$ ל-$f(4)$.`,
      ],
      check: { kind: 'numeric', answer: 15, verify: `max(${at(F9, '-1')}, ${at(F9, '0')}, ${at(F9, X9)}, ${at(F9, '4')})` },
      short: String.raw`$f(-1)=1+4+10=15$, $f(4)=256-256+10=10$. המקסימום המוחלט בקטע הוא $15$, בקצה $x=-1$.`,
      full: [
        String.raw`בקטע הפונקציה יורדת מ-$x=-1$ עד $x=3$ ועולה מ-$x=3$ עד $x=4$, ולכן הערך הגדול ביותר מתקבל באחד הקצוות.`,
        String.raw`$f(-1)=(-1)^4-4\cdot(-1)^3+10=1+4+10=15$.`,
        String.raw`$f(4)=256-256+10=10$.`,
        String.raw`המקסימום המוחלט בקטע הוא $15$, והוא מתקבל ב-$x=-1$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cem-10',
  level: 3,
  topicId: T,
  subtopicIds: [RULES, MONO, INV, SEC],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{1-2x}{x^2}$, המוגדרת לכל $x\ne 0$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [2.8, 6.2], yRange: [-0.7, 0.1], functions: [{ expr: '(1-2*x)/x^2', label: 'f', domain: [3, 6] }] },
  solutionDiagram: { kind: 'plot', xRange: [-3, 5], yRange: [-2, 4], functions: [{ expr: '(1-2*x)/x^2', label: 'f', domain: [-3, -0.2] }, { expr: '(1-2*x)/x^2', domain: [0.2, 5] }], asymptotes: [{ x: 0 }], points: [{ x: 1, y: -1, label: '(1, -1)' }, { x: 1.5, y: -0.8889, label: '(1.5, -8/9)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $f'(x)=\dfrac{2(x-1)}{x^3}$.`,
      hints: [
        String.raw`אפשר לגזור לפי כלל המנה, או לכתוב קודם $f(x)=\dfrac{1}{x^2}-\dfrac{2}{x}$ ולגזור כל איבר בנפרד.`,
        String.raw`$\left(\dfrac{1}{x^2}\right)'=-\dfrac{2}{x^3}$ ו-$\left(\dfrac{2}{x}\right)'=-\dfrac{2}{x^2}$. עשו מכנה משותף $x^3$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$f(x)=\dfrac{1}{x^2}-\dfrac{2}{x}\ \Rightarrow\ f'(x)=-\dfrac{2}{x^3}+\dfrac{2}{x^2}=\dfrac{2x-2}{x^3}=\dfrac{2(x-1)}{x^3}$.`,
      full: [
        String.raw`מפרקים: $f(x)=\dfrac{1}{x^2}-\dfrac{2x}{x^2}=x^{-2}-2x^{-1}$.`,
        String.raw`גוזרים: $f'(x)=-2x^{-3}+2x^{-2}=-\dfrac{2}{x^3}+\dfrac{2}{x^2}$.`,
        String.raw`מכנה משותף $x^3$: $f'(x)=\dfrac{-2+2x}{x^3}=\dfrac{2(x-1)}{x^3}$.`,
        String.raw`(בדרך של כלל המנה: $f'(x)=\dfrac{-2x^2-(1-2x)\cdot 2x}{x^4}=\dfrac{2x^2-2x}{x^4}=\dfrac{2(x-1)}{x^3}$.)`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהם תחומי העלייה של $f(x)$?`,
      hints: [
        String.raw`המכנה $x^3$ אינו חיובי תמיד: הוא שלילי כאשר $x<0$. צריך לבדוק את סימן המונה ואת סימן המכנה.`,
        String.raw`חלקו את ציר ה-$x$ לפי הנקודות $x=0$ (אי-הגדרה) ו-$x=1$, ובדקו את סימן $f'$ בכל תחום.`,
      ],
      check: { kind: 'choice', options: [String.raw`$x>1$ בלבד`, String.raw`$x<0$ או $x>1$`, String.raw`$0<x<1$`, String.raw`$x<1$, $x\ne 0$`], correct: 1 },
      short: String.raw`סימן $f'$: עבור $x<0$ חיובי (שלילי חלקי שלילי), עבור $0<x<1$ שלילי, עבור $x>1$ חיובי. עלייה: $x<0$ או $x>1$.`,
      full: [
        String.raw`בטבלת הסימנים מציינים גם את $x=0$ (הפונקציה אינה מוגדרת שם) וגם את $x=1$ (שם $f'=0$).`,
        String.raw`עבור $x<0$ (למשל $x=-1$): $f'(-1)=\dfrac{2\cdot(-2)}{-1}=4>0$, עלייה.`,
        String.raw`עבור $0<x<1$ (למשל $x=\tfrac12$): $f'=\dfrac{2\cdot(-\frac12)}{\frac18}=-8<0$, ירידה.`,
        String.raw`עבור $x>1$ (למשל $x=2$): $f'(2)=\dfrac{2}{8}>0$, עלייה.`,
        String.raw`תחומי העלייה: $x<0$ או $x>1$. תחום הירידה: $0<x<1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את נקודת הקיצון של הפונקציה וקבעו את סוגה. הקלידו את שיעור ה-$y$ שלה.`,
      hints: [String.raw`$f'(x)=0$ רק כאשר המונה מתאפס.`, String.raw`ב-$x=1$ הנגזרת עוברת משלילית לחיובית. חשבו את $f(1)$.`],
      check: { kind: 'numeric', answer: -1, verify: at(F10, X10) },
      short: String.raw`$f'(x)=0\ \Rightarrow\ x=1$, והנגזרת עוברת שם משלילית לחיובית: מינימום $(1,-1)$.`,
      full: [
        String.raw`$f'(x)=0\ \Rightarrow\ 2(x-1)=0\ \Rightarrow\ x=1$.`,
        String.raw`לפי סעיף ב, $f$ יורדת בתחום $0<x<1$ ועולה בתחום $x>1$, ולכן ב-$x=1$ יש מינימום מקומי.`,
        String.raw`$f(1)=\dfrac{1-2}{1}=-1$. נקודת המינימום: $(1,-1)$.`,
        String.raw`ב-$x=0$ הנגזרת מחליפה סימן, אך הפונקציה אינה מוגדרת שם ולכן אין שם נקודת קיצון.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הפיתול של הפונקציה.`,
      hints: [
        String.raw`גזרו את $f'(x)=-2x^{-3}+2x^{-2}$ פעם נוספת.`,
        String.raw`$f''(x)=\dfrac{6}{x^4}-\dfrac{4}{x^3}=\dfrac{6-4x}{x^4}$. מתי המונה מתאפס, והאם הסימן מתחלף?`,
      ],
      check: { kind: 'numeric', answer: 1.5, verify: "root('6/x^4-4/x^3', 1, 3)" },
      short: String.raw`$f''(x)=\dfrac{6-4x}{x^4}=0\ \Rightarrow\ x=1.5$, והסימן מתחלף שם מחיובי לשלילי.`,
      full: [
        String.raw`$f'(x)=-2x^{-3}+2x^{-2}\ \Rightarrow\ f''(x)=6x^{-4}-4x^{-3}=\dfrac{6}{x^4}-\dfrac{4}{x^3}$.`,
        String.raw`מכנה משותף: $f''(x)=\dfrac{6-4x}{x^4}$.`,
        String.raw`$f''(x)=0\ \Rightarrow\ 6-4x=0\ \Rightarrow\ x=1.5$.`,
        String.raw`המכנה $x^4$ חיובי, ולכן סימן $f''$ כסימן $6-4x$: חיובי עבור $x<1.5$ ושלילי עבור $x>1.5$. הסימן מתחלף, ולכן ב-$x=1.5$ יש נקודת פיתול: $\left(1.5,\,-\dfrac89\right)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`באילו תחומים הפונקציה קעורה כלפי מעלה ($\cup$)?`,
      hints: [String.raw`קעירות כלפי מעלה: $f''(x)>0$. אל תשכחו שהפונקציה אינה מוגדרת ב-$x=0$.`],
      check: { kind: 'choice', options: [String.raw`$x>1.5$`, String.raw`$x<1.5$`, String.raw`$x<0$ או $0<x<1.5$`, String.raw`$0<x<1.5$ בלבד`], correct: 2 },
      short: String.raw`$f''(x)=\dfrac{6-4x}{x^4}>0$ כאשר $x<1.5$ ו-$x\ne 0$: כלומר $x<0$ או $0<x<1.5$.`,
      full: [
        String.raw`$x^4>0$ לכל $x\ne 0$, ולכן $f''(x)>0$ כאשר $6-4x>0$, כלומר $x<1.5$.`,
        String.raw`את $x=0$ מוציאים מהתחום, כי הפונקציה אינה מוגדרת שם.`,
        String.raw`קעירות כלפי מעלה ($\cup$): $x<0$ או $0<x<1.5$. קעירות כלפי מטה ($\cap$): $x>1.5$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`מצאו את הערך הגדול ביותר של $f(x)$ בקטע $\dfrac14\le x\le 3$.`,
      hints: [
        String.raw`בתוך הקטע יש רק נקודת מינימום, ולכן המקסימום המוחלט מתקבל באחד הקצוות.`,
        String.raw`השוו בין $f\!\left(\dfrac14\right)$ ל-$f(3)$.`,
      ],
      check: { kind: 'numeric', answer: 8, verify: `max(${at(F10, '1/4')}, ${at(F10, X10)}, ${at(F10, '3')})` },
      short: String.raw`$f\!\left(\tfrac14\right)=\dfrac{1-\frac12}{\frac1{16}}=8$, $f(3)=-\dfrac59$. המקסימום המוחלט בקטע הוא $8$.`,
      full: [
        String.raw`הקטע $\dfrac14\le x\le 3$ כולו בתחום $x>0$. בו $f$ יורדת עד $x=1$ ועולה אחריו, ולכן הערך הגדול ביותר מתקבל באחד הקצוות.`,
        String.raw`$f\!\left(\dfrac14\right)=\dfrac{1-2\cdot\frac14}{\left(\frac14\right)^2}=\dfrac{\frac12}{\frac1{16}}=8$.`,
        String.raw`$f(3)=\dfrac{1-6}{9}=-\dfrac59$.`,
        String.raw`המקסימום המוחלט בקטע הוא $8$, והוא מתקבל בקצה $x=\dfrac14$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cem-11',
  level: 3,
  topicId: T,
  subtopicIds: [RULES, MONO, INV, SEC],
  intro: String.raw`נתונה הפונקציה $f(x)=x+2\sqrt{5-x}$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-3, 2], yRange: [0, 7], functions: [{ expr: 'x+2*sqrt(5-x)', label: 'f', domain: [-2.5, 1.5] }] },
  solutionDiagram: { kind: 'plot', xRange: [-6.5, 6.5], yRange: [0, 7.5], functions: [{ expr: 'x+2*sqrt(5-x)', label: 'f', domain: [-6.5, 5] }], points: [{ x: -4, y: 2, label: '(-4, 2)' }, { x: 4, y: 6, label: '(4, 6)' }, { x: 5, y: 5, label: '(5, 5)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של $f(x)$?`,
      hints: [String.raw`שורש ריבועי מוגדר כאשר הביטוי שבתוכו אינו שלילי.`],
      check: { kind: 'choice', options: [String.raw`$x\ge 5$`, String.raw`$x\le 5$`, String.raw`$x<5$`, String.raw`$x\ge -5$`], correct: 1 },
      short: String.raw`$5-x\ge 0\ \Rightarrow\ x\le 5$.`,
      full: [String.raw`נדרש $5-x\ge 0$.`, String.raw`$x\le 5$. הנקודה $x=5$ עצמה שייכת לתחום ($f(5)=5$).`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה שבה $f'(x)=0$.`,
      hints: [
        String.raw`נגזרת של הרכבה: $\left(\sqrt{5-x}\right)'=\dfrac{1}{2\sqrt{5-x}}\cdot(-1)$.`,
        String.raw`$f'(x)=1-\dfrac{1}{\sqrt{5-x}}$. פתרו $\sqrt{5-x}=1$.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: X11 },
      short: String.raw`$f'(x)=1-\dfrac{1}{\sqrt{5-x}}=0\ \Rightarrow\ \sqrt{5-x}=1\ \Rightarrow\ x=4$.`,
      full: [
        String.raw`$f'(x)=1+2\cdot\dfrac{-1}{2\sqrt{5-x}}=1-\dfrac{1}{\sqrt{5-x}}$ (עבור $x<5$).`,
        String.raw`$f'(x)=0\ \Rightarrow\ \sqrt{5-x}=1\ \Rightarrow\ 5-x=1\ \Rightarrow\ x=4$.`,
        String.raw`בדיקה: $f'(4)=1-\dfrac{1}{\sqrt1}=0$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`קבעו בעזרת טבלת סימנים את סוג הקיצון בנקודה שמצאתם, וחשבו את ערך הפונקציה בה.`,
      hints: [
        String.raw`בדקו את סימן $f'$ בנקודה משמאל ל-$4$ ובנקודה שבין $4$ ל-$5$, למשל $x=1$ ו-$x=4.75$.`,
        String.raw`$f'(1)=1-\dfrac12>0$ ו-$f'(4.75)=1-\dfrac{1}{0.5}<0$. הציבו $x=4$ ב-$f$.`,
      ],
      check: { kind: 'numeric', answer: 6, verify: at(F11, X11) },
      short: String.raw`$f'$ עוברת מחיובית לשלילית ב-$x=4$: מקסימום. $f(4)=4+2\sqrt1=6$.`,
      full: [
        String.raw`עבור $x<4$: $\sqrt{5-x}>1$, ולכן $\dfrac{1}{\sqrt{5-x}}<1$ ו-$f'(x)>0$: הפונקציה עולה.`,
        String.raw`עבור $4<x<5$: $\sqrt{5-x}<1$, ולכן $\dfrac{1}{\sqrt{5-x}}>1$ ו-$f'(x)<0$: הפונקציה יורדת.`,
        String.raw`הנגזרת עוברת מחיובית לשלילית, ולכן ב-$x=4$ יש מקסימום.`,
        String.raw`$f(4)=4+2\sqrt{5-4}=6$. נקודת המקסימום: $(4,6)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו כי $f''(x)<0$ לכל $x<5$, והסבירו מדוע לפונקציה אין נקודות פיתול.`,
      hints: [
        String.raw`כתבו $f'(x)=1-(5-x)^{-\frac12}$ וגזרו שוב. אל תשכחו את הנגזרת הפנימית $(-1)$.`,
        String.raw`$f''(x)=-\dfrac{1}{2(5-x)\sqrt{5-x}}$. מה סימן המכנה בתחום $x<5$?`,
      ],
      check: { kind: 'self' },
      short: String.raw`$f''(x)=-\dfrac{1}{2(5-x)\sqrt{5-x}}<0$ לכל $x<5$: הפונקציה קעורה כלפי מטה בכל התחום, $f''$ אינה מחליפה סימן, ולכן אין פיתול.`,
      full: [
        String.raw`$f'(x)=1-(5-x)^{-\frac12}$.`,
        String.raw`$f''(x)=-\left(-\dfrac12\right)(5-x)^{-\frac32}\cdot(-1)=-\dfrac12(5-x)^{-\frac32}=-\dfrac{1}{2(5-x)\sqrt{5-x}}$.`,
        String.raw`עבור $x<5$: $5-x>0$ וגם $\sqrt{5-x}>0$, ולכן המכנה חיובי ו-$f''(x)<0$.`,
        String.raw`$f''$ שלילית בכל התחום ואינה מחליפה סימן: הפונקציה קעורה כלפי מטה ($\cap$) לכל $x<5$, ואין לה נקודות פיתול.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את הערך הקטן ביותר של $f(x)$ בקטע $-4\le x\le 5$.`,
      hints: [
        String.raw`בתוך הקטע יש רק נקודת מקסימום, ולכן המינימום המוחלט מתקבל באחד מקצות הקטע.`,
        String.raw`השוו בין $f(-4)$ ל-$f(5)$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: `min(${at(F11, '-4')}, ${at(F11, X11)}, ${at(F11, '5')})` },
      short: String.raw`$f(-4)=-4+2\sqrt9=2$, $f(5)=5$. המינימום המוחלט בקטע הוא $2$, בקצה $x=-4$.`,
      full: [
        String.raw`בקטע הפונקציה עולה מ-$x=-4$ עד $x=4$ ויורדת מ-$x=4$ עד $x=5$, ולכן הערך הקטן ביותר מתקבל באחד הקצוות.`,
        String.raw`$f(-4)=-4+2\sqrt{5+4}=-4+6=2$.`,
        String.raw`$f(5)=5+2\sqrt0=5$.`,
        String.raw`המינימום המוחלט בקטע הוא $2$, בקצה $x=-4$. הנקודה $(5,5)$ היא מינימום מקומי בקצה תחום ההגדרה (הפונקציה יורדת אליה), אך לא מינימום מוחלט.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cem-12',
  level: 3,
  topicId: T,
  subtopicIds: [RULES, MONO, INV, SEC],
  intro: String.raw`נתונה הפונקציה $f(x)=2\sin x+\sin 2x$ בקטע $0\le x\le\pi$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [0, 0.8], yRange: [0, 2.5], functions: [{ expr: '2*sin(x)+sin(2*x)', label: 'f', domain: [0.1, 0.7] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [-0.5, 3], functions: [{ expr: '2*sin(x)+sin(2*x)', label: 'f', domain: [0, 3.14159265] }], points: [{ x: 1.0472, y: 2.5981, label: 'π/3' }, { x: 1.8235, y: 1.4524, label: '1.82' }, { x: 0, y: 0 }, { x: 3.14159265, y: 0 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $f'(x)=2(2\cos x-1)(\cos x+1)$.`,
      hints: [
        String.raw`$(\sin 2x)'=2\cos 2x$.`,
        String.raw`השתמשו בזהות $\cos 2x=2\cos^2x-1$ ופרקו לגורמים את הביטוי הריבועי ב-$\cos x$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$f'(x)=2\cos x+2\cos 2x=2(2\cos^2x+\cos x-1)=2(2\cos x-1)(\cos x+1)$.`,
      full: [
        String.raw`$f'(x)=2\cos x+2\cos 2x$.`,
        String.raw`מציבים $\cos 2x=2\cos^2x-1$: $f'(x)=2\cos x+4\cos^2x-2=2(2\cos^2x+\cos x-1)$.`,
        String.raw`מפרקים את הטרינום (עם $t=\cos x$): $2t^2+t-1=(2t-1)(t+1)$.`,
        String.raw`$f'(x)=2(2\cos x-1)(\cos x+1)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה הפנימית בקטע ($0<x<\pi$) שבה $f'(x)=0$. ${ROUND}`,
      hints: [String.raw`מכפלה מתאפסת כאשר אחד הגורמים מתאפס: $\cos x=\dfrac12$ או $\cos x=-1$.`, String.raw`$\cos x=-1$ מתקיים רק בקצה $x=\pi$. פתרו $\cos x=\dfrac12$ בקטע.`],
      check: { kind: 'numeric', answer: 1.0471975512, tol: 0.006, verify: X12 },
      short: String.raw`$\cos x=\dfrac12\ \Rightarrow\ x=\dfrac{\pi}{3}\approx 1.05$ (הפתרון $\cos x=-1$ נותן את הקצה $x=\pi$).`,
      full: [
        String.raw`$f'(x)=0\ \Rightarrow\ \cos x=\dfrac12$ או $\cos x=-1$.`,
        String.raw`$\cos x=-1\ \Rightarrow\ x=\pi$, וזה קצה הקטע ולא נקודה פנימית.`,
        String.raw`$\cos x=\dfrac12$ בקטע $0\le x\le\pi$: $x=\dfrac{\pi}{3}\approx 1.05$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהם תחומי העלייה והירידה של $f(x)$ בקטע?`,
      hints: [
        String.raw`הגורם $(\cos x+1)$ חיובי לכל $0\le x<\pi$, ולכן סימן $f'$ נקבע לפי $(2\cos x-1)$.`,
        String.raw`בקטע $0\le x\le\pi$ הפונקציה $\cos x$ יורדת. מתי $\cos x>\dfrac12$?`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`עולה: $0<x<\dfrac{\pi}{3}$, יורדת: $\dfrac{\pi}{3}<x<\pi$`,
          String.raw`יורדת: $0<x<\dfrac{\pi}{3}$, עולה: $\dfrac{\pi}{3}<x<\pi$`,
          String.raw`עולה: $0<x<\dfrac{\pi}{2}$, יורדת: $\dfrac{\pi}{2}<x<\pi$`,
          String.raw`עולה: $0<x<\dfrac{2\pi}{3}$, יורדת: $\dfrac{2\pi}{3}<x<\pi$`,
        ],
        correct: 0,
      },
      short: String.raw`סימן $f'$ כסימן $2\cos x-1$: חיובי עבור $0<x<\dfrac{\pi}{3}$ ושלילי עבור $\dfrac{\pi}{3}<x<\pi$. עלייה ואחריה ירידה.`,
      full: [
        String.raw`עבור $0\le x<\pi$ מתקיים $\cos x>-1$, ולכן $\cos x+1>0$. סימן $f'$ כסימן $2\cos x-1$.`,
        String.raw`עבור $0<x<\dfrac{\pi}{3}$: $\cos x>\dfrac12$, ולכן $f'>0$ והפונקציה עולה (למשל $f'(0)=2\cdot 1\cdot 2=4$).`,
        String.raw`עבור $\dfrac{\pi}{3}<x<\pi$: $\cos x<\dfrac12$, ולכן $f'<0$ והפונקציה יורדת (למשל $f'\!\left(\dfrac{\pi}{2}\right)=2\cdot(-1)\cdot 1=-2$).`,
        String.raw`מסקנה: ב-$x=\dfrac{\pi}{3}$ יש מקסימום.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את הערך הגדול ביותר של $f(x)$ בקטע (המקסימום המוחלט). ${ROUND}`,
      hints: [String.raw`הפונקציה עולה עד $x=\dfrac{\pi}{3}$ ויורדת אחריו, ולכן המקסימום המוחלט מתקבל ב-$x=\dfrac{\pi}{3}$.`, String.raw`$\sin\dfrac{\pi}{3}=\sin\dfrac{2\pi}{3}=\dfrac{\sqrt3}{2}$.`],
      check: { kind: 'numeric', answer: 2.59807621135, tol: 0.006, verify: `max(${at(F12, '0')}, ${at(F12, X12)}, ${at(F12, 'pi')})` },
      short: String.raw`$f\!\left(\tfrac{\pi}{3}\right)=2\cdot\tfrac{\sqrt3}{2}+\tfrac{\sqrt3}{2}=\tfrac{3\sqrt3}{2}\approx 2.60$.`,
      full: [
        String.raw`לפי סעיף ג, $f$ עולה בתחום $0<x<\dfrac{\pi}{3}$ ויורדת בתחום $\dfrac{\pi}{3}<x<\pi$, ולכן הערך הגדול ביותר בקטע מתקבל ב-$x=\dfrac{\pi}{3}$.`,
        String.raw`$f\!\left(\dfrac{\pi}{3}\right)=2\sin\dfrac{\pi}{3}+\sin\dfrac{2\pi}{3}=2\cdot\dfrac{\sqrt3}{2}+\dfrac{\sqrt3}{2}$.`,
        String.raw`$=\dfrac{3\sqrt3}{2}\approx 2.60$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`היכן מתקבל הערך הקטן ביותר של $f(x)$ בקטע (המינימום המוחלט)?`,
      hints: [String.raw`בתוך הקטע אין נקודת מינימום, ולכן בודקים את שני הקצוות.`, String.raw`חשבו את $f(0)$ ואת $f(\pi)$.`],
      check: { kind: 'choice', options: [String.raw`רק ב-$x=0$`, String.raw`רק ב-$x=\pi$`, String.raw`ב-$x=0$ וגם ב-$x=\pi$`, String.raw`ב-$x=\dfrac{\pi}{3}$`], correct: 2 },
      short: String.raw`$f(0)=0$ וגם $f(\pi)=0$: המינימום המוחלט הוא $0$, והוא מתקבל בשני קצות הקטע.`,
      full: [
        String.raw`הפונקציה עולה ואז יורדת, ולכן הערך הקטן ביותר מתקבל בקצוות.`,
        String.raw`$f(0)=2\sin 0+\sin 0=0$.`,
        String.raw`$f(\pi)=2\sin\pi+\sin 2\pi=0$.`,
        String.raw`שני הערכים שווים, ולכן המינימום המוחלט $0$ מתקבל גם ב-$x=0$ וגם ב-$x=\pi$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הפיתול של הפונקציה בתחום $0<x<\pi$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$f''(x)=-2\sin x-2\cdot 2\sin 2x$. השתמשו בזהות $\sin 2x=2\sin x\cos x$ והוציאו גורם משותף.`,
        String.raw`$f''(x)=-2\sin x\,(1+4\cos x)$. בתחום $0<x<\pi$ מתקיים $\sin x>0$, ולכן נשאר לפתור $\cos x=-\dfrac14$.`,
      ],
      check: { kind: 'numeric', answer: 1.82347658194, tol: 0.006, verify: "root('-2*sin(x)-4*sin(2*x)', 1, 3)" },
      short: String.raw`$f''(x)=-2\sin x\,(1+4\cos x)=0\ \Rightarrow\ \cos x=-\dfrac14\ \Rightarrow\ x\approx 1.82$, ו-$f''$ מחליפה שם סימן.`,
      full: [
        String.raw`$f'(x)=2\cos x+2\cos 2x\ \Rightarrow\ f''(x)=-2\sin x-4\sin 2x$.`,
        String.raw`מציבים $\sin 2x=2\sin x\cos x$: $f''(x)=-2\sin x-8\sin x\cos x=-2\sin x\,(1+4\cos x)$.`,
        String.raw`בתחום $0<x<\pi$: $\sin x>0$, ולכן $f''(x)=0$ רק כאשר $\cos x=-\dfrac14$, כלומר $x\approx 1.82$ (רדיאנים).`,
        String.raw`סימן: עבור $0<x<1.82$ מתקיים $\cos x>-\dfrac14$, כלומר $1+4\cos x>0$ ו-$f''<0$ ($\cap$). עבור $1.82<x<\pi$: $f''>0$ ($\cup$).`,
        String.raw`$f''$ מחליפה סימן, ולכן ב-$x\approx 1.82$ יש נקודת פיתול.`,
      ],
    },
  ],
};

export const calcExtremaMonotonicity: ExerciseSet = {
  id: 'calc-extrema-monotonicity',
  questionnaire: '35581',
  title: 'נקודות קיצון ותחומי עלייה וירידה',
  topicIds: ['differential-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
