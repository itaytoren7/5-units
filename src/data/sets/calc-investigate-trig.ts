import type { Exercise, ExerciseSet } from './types';

/**
 * סט: חקירת פונקציה טריגונומטרית (שאלון 35581).
 * 1–4 צעד אחד של חקירה · 5–8 שניים-שלושה סעיפים · 9–12 חקירות מלאות בסגנון בגרות (שאלה 7).
 * כל הזוויות ברדיאנים. בשרטוטי השאלה מוצג רק קטע קצר מהגרף (או רכיב של הפונקציה), כדי שהתשובה לא תיקרא ממנו.
 */

const T = 'differential-calculus';
const INV = 'diff-investigation';
const CUT = 'diff-intersections-monotonicity';
const SEC = 'diff-second-derivative';
const RULES = 'diff-rules';

const ROUND = 'אפשר להקליד ביטוי מדויק (למשל pi/3) או לדייק ל-2 ספרות אחרי הנקודה.';
const PI = 3.14159265;

/* verify helpers: substitute a value (itself a mathjs expression) into a function of x */
const at = (expr: string, value: string): string => expr.split('x').join(`(${value})`);

const F1 = '2*cos(x)+1';
const F2 = 'x-2*sin(x)';
const F3 = 'x^2+4*cos(x)';
const F4 = '3*cos(2*x)-1';
const F5 = 'tan(x)-2*x';
const F6 = 'cos(2*x)-2*cos(x)';
const F8 = 'x+cos(x)^2';
const F10 = 'cos(x)/(2+sin(x))';
const F11 = '1/sin(x)+1/cos(x)';

/** e6: the derivative, factored. */
const D6 = '2*sin(x)*(1-2*cos(x))';
/** e7: a from f'(pi/6)=0 for f=a*x+sin(2x). */
const A7 = '(-2*cos(2*pi/6))';
/** e9: a from f'(pi/6)=0 for f=a*sin(x)+cos(2x). */
const A9 = '(2*sin(2*pi/6)/cos(pi/6))';
const F9 = `${A9}*sin(x)+cos(2*x)`;
const D9 = `${A9}*cos(x)-2*sin(2*x)`;
/** e12: a from f(2pi/3)=0 for f=sin^2(x)+a*sin(x)*cos(x). */
const A12 = '(-tan(2*pi/3))';
const F12 = `sin(x)^2+${A12}*sin(x)*cos(x)`;
const D12 = `sin(2*x)+${A12}*cos(2*x)`;

const e1: Exercise = {
  id: 'cit-1',
  level: 1,
  topicId: T,
  subtopicIds: [CUT, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=2\cos x+1$ בתחום $0\le x\le 2\pi$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.3, 6.6], yRange: [-1.5, 3.5], functions: [{ expr: F1, label: 'f', domain: [0, 1.1] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.3, 6.6], yRange: [-1.5, 3.5], functions: [{ expr: F1, label: 'f', domain: [0, 2 * PI] }], points: [{ x: 2.0944, y: 0, label: '2π/3' }, { x: 4.1888, y: 0, label: '4π/3' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`גרף הפונקציה חותך את ציר ה-$x$ בשתי נקודות בתחום הנתון. מצאו את שיעור ה-$x$ של הנקודה השמאלית מביניהן. ${ROUND}`,
      hints: [String.raw`בנקודות החיתוך עם ציר ה-$x$ מתקיים $f(x)=0$, כלומר $\cos x=-\dfrac12$.`, String.raw`$\cos x$ שלילי ברביע השני וברביע השלישי. הזווית החדה המתאימה ל-$\dfrac12$ היא $\dfrac{\pi}{3}$.`],
      check: { kind: 'numeric', answer: 2.094395102393, tol: 0.006, verify: `root('${F1}', 0, pi)` },
      short: String.raw`$\cos x=-\dfrac12\ \Rightarrow\ x=\dfrac{2\pi}{3}$ או $x=\dfrac{4\pi}{3}$; השמאלית: $x=\dfrac{2\pi}{3}\approx 2.09$.`,
      full: [
        String.raw`חיתוך עם ציר ה-$x$: $2\cos x+1=0$, כלומר $\cos x=-\dfrac12$.`,
        String.raw`פתרון כללי: $x=\pm\dfrac{2\pi}{3}+2\pi k$.`,
        String.raw`בתחום $0\le x\le 2\pi$: $x=\dfrac{2\pi}{3}$, וכן $x=-\dfrac{2\pi}{3}+2\pi=\dfrac{4\pi}{3}$.`,
        String.raw`הנקודה השמאלית: $\left(\dfrac{2\pi}{3},0\right)$, כלומר $x=\dfrac{2\pi}{3}\approx 2.09$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cit-2',
  level: 1,
  topicId: T,
  subtopicIds: [RULES, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=x-2\sin x$ בתחום $0\le x\le\pi$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [-1.2, 3.5], functions: [{ expr: F2, label: 'f', domain: [2.2, PI] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [-1.2, 3.5], functions: [{ expr: F2, label: 'f', domain: [0, PI] }], points: [{ x: 1.0472, y: -0.6849, label: 'min (π/3, -0.68)' }, { x: 0, y: 0 }, { x: PI, y: PI }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המינימום של הפונקציה בתחום הנתון. ${ROUND}`,
      hints: [String.raw`גזרו: $(\sin x)'=\cos x$, ולכן $f'(x)=1-2\cos x$.`, String.raw`פתרו $\cos x=\dfrac12$ בתחום $0\le x\le\pi$.`, String.raw`בדקו את סימן $f'$ משני צדי הנקודה, למשל ב-$x=0$ וב-$x=\dfrac{\pi}{2}$.`],
      check: { kind: 'numeric', answer: 1.047197551197, tol: 0.006, verify: "root('1-2*cos(x)', 0, pi)" },
      short: String.raw`$f'(x)=1-2\cos x=0\ \Rightarrow\ x=\dfrac{\pi}{3}$; הנגזרת עוברת משלילית לחיובית, ולכן מינימום ב-$x=\dfrac{\pi}{3}\approx 1.05$.`,
      full: [
        String.raw`$f'(x)=1-2\cos x$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ \cos x=\dfrac12$. בתחום $0\le x\le\pi$ יש פתרון יחיד: $x=\dfrac{\pi}{3}$.`,
        String.raw`סימן הנגזרת: $f'(0)=1-2=-1<0$ (ירידה), $f'\!\left(\dfrac{\pi}{2}\right)=1>0$ (עלייה).`,
        String.raw`הפונקציה יורדת ואחר כך עולה, ולכן ב-$x=\dfrac{\pi}{3}\approx 1.05$ יש מינימום. ערכו: $f\!\left(\dfrac{\pi}{3}\right)=\dfrac{\pi}{3}-\sqrt3\approx -0.68$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cit-3',
  level: 1,
  topicId: T,
  subtopicIds: [SEC, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=x^2+4\cos x$ בתחום $0<x<\pi$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [0, 7], functions: [{ expr: F3, label: 'f', domain: [0, 0.3] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [0, 7], functions: [{ expr: F3, label: 'f', domain: [0, PI] }], points: [{ x: 1.0472, y: 3.0966, label: 'פיתול (π/3, 3.1)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם תחומי הקעירות של הפונקציה בתחום הנתון?`,
      hints: [String.raw`הקעירות נקבעת לפי סימן הנגזרת השנייה. $f'(x)=2x-4\sin x$.`, String.raw`$f''(x)=2-4\cos x$. מתי $\cos x>\dfrac12$ ומתי $\cos x<\dfrac12$ בתחום $0<x<\pi$?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`קעורה כלפי מעלה ($\cup$) עבור $0<x<\dfrac{\pi}{3}$, וכלפי מטה ($\cap$) עבור $\dfrac{\pi}{3}<x<\pi$`,
          String.raw`קעורה כלפי מטה ($\cap$) עבור $0<x<\dfrac{\pi}{6}$, וכלפי מעלה ($\cup$) עבור $\dfrac{\pi}{6}<x<\pi$`,
          String.raw`קעורה כלפי מטה ($\cap$) עבור $0<x<\dfrac{\pi}{3}$, וכלפי מעלה ($\cup$) עבור $\dfrac{\pi}{3}<x<\pi$`,
          String.raw`קעורה כלפי מעלה ($\cup$) בכל התחום`,
        ],
        correct: 2,
      },
      short: String.raw`$f''(x)=2-4\cos x$: שלילית כאשר $\cos x>\dfrac12$ ($0<x<\dfrac{\pi}{3}$, $\cap$), חיובית עבור $\dfrac{\pi}{3}<x<\pi$ ($\cup$).`,
      full: [
        String.raw`$f'(x)=2x-4\sin x$.`,
        String.raw`$f''(x)=2-4\cos x$, ו-$f''(x)=0$ כאשר $\cos x=\dfrac12$, כלומר $x=\dfrac{\pi}{3}$ (הפתרון היחיד בתחום).`,
        String.raw`עבור $0<x<\dfrac{\pi}{3}$: $\cos x>\dfrac12$, לכן $f''(x)<0$ והפונקציה קעורה כלפי מטה ($\cap$). בדיקה: $f''\!\left(\dfrac{\pi}{6}\right)=2-2\sqrt3<0$.`,
        String.raw`עבור $\dfrac{\pi}{3}<x<\pi$: $\cos x<\dfrac12$, לכן $f''(x)>0$ והפונקציה קעורה כלפי מעלה ($\cup$). בדיקה: $f''\!\left(\dfrac{\pi}{2}\right)=2>0$.`,
        String.raw`הקעירות מתחלפת ב-$x=\dfrac{\pi}{3}$, ולכן זו נקודת פיתול.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cit-4',
  level: 1,
  topicId: T,
  subtopicIds: [CUT, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=3\cos 2x-1$ בתחום $0\le x\le\dfrac{\pi}{3}$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.2, 1.3], yRange: [-4.5, 2.5], functions: [{ expr: F4, label: 'f', domain: [0, 0.35] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.2, 1.3], yRange: [-4.5, 2.5], functions: [{ expr: F4, label: 'f', domain: [0, 1.04719755] }], points: [{ x: 0, y: 2, label: '(0, 2)' }, { x: 1.04719755, y: -2.5, label: '(π/3, -2.5)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הערך הקטן ביותר של הפונקציה בתחום הנתון (המינימום המוחלט).`,
      hints: [String.raw`$f'(x)=-6\sin 2x$. מה סימן הנגזרת בתוך התחום?`, String.raw`בתחום $0<x<\dfrac{\pi}{3}$ מתקיים $0<2x<\dfrac{2\pi}{3}$, ולכן $\sin 2x>0$ והפונקציה יורדת. היכן מתקבל הערך הקטן ביותר של פונקציה יורדת?`],
      check: { kind: 'numeric', answer: -2.5, verify: `min(${at(F4, '0')}, ${at(F4, 'pi/3')})` },
      short: String.raw`$f'(x)=-6\sin 2x<0$ בתוך התחום, לכן $f$ יורדת והמינימום בקצה הימני: $f\!\left(\dfrac{\pi}{3}\right)=3\cdot\left(-\dfrac12\right)-1=-2.5$.`,
      full: [
        String.raw`$f'(x)=-6\sin 2x$.`,
        String.raw`עבור $0<x<\dfrac{\pi}{3}$: $0<2x<\dfrac{2\pi}{3}$, ולכן $\sin 2x>0$ ו-$f'(x)<0$. בתוך התחום אין נקודה שבה הנגזרת מתאפסת.`,
        String.raw`הפונקציה יורדת בכל התחום, ולכן הערך הגדול ביותר מתקבל בקצה השמאלי, $f(0)=2$, והקטן ביותר בקצה הימני.`,
        String.raw`$f\!\left(\dfrac{\pi}{3}\right)=3\cos\dfrac{2\pi}{3}-1=3\cdot\left(-\dfrac12\right)-1=-2.5$.`,
        String.raw`שימו לב: הערך $-4$ (כאשר $\cos 2x=-1$) מתקבל ב-$x=\dfrac{\pi}{2}$, שאינו בתחום.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cit-5',
  level: 2,
  topicId: T,
  subtopicIds: [RULES, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=\tan x-2x$ בתחום $-\dfrac{\pi}{2}<x<\dfrac{\pi}{2}$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1.8, 1.8], yRange: [-3, 3], functions: [{ expr: F5, label: 'f', domain: [-0.25, 0.25] }] },
  solutionDiagram: { kind: 'plot', xRange: [-1.8, 1.8], yRange: [-3, 3], functions: [{ expr: F5, label: 'f', domain: [-1.4, 1.4] }], asymptotes: [{ x: -1.57079633 }, { x: 1.57079633 }], points: [{ x: -0.7854, y: 0.5708, label: 'max (-π/4, 0.57)' }, { x: 0.7854, y: -0.5708, label: 'min (π/4, -0.57)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כיצד מתנהגת הפונקציה ליד קצות התחום?`,
      hints: [String.raw`$\tan x=\dfrac{\sin x}{\cos x}$. מה קורה למכנה כאשר $x$ מתקרב ל-$\dfrac{\pi}{2}$ או ל-$-\dfrac{\pi}{2}$?`, String.raw`ליד $x=\dfrac{\pi}{2}$ (משמאל) $\sin x\approx 1$ ו-$\cos x$ חיובי וקרוב לאפס. האיבר $-2x$ נשאר סופי.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$f(x)\to+\infty$ כאשר $x\to\dfrac{\pi}{2}$ ו-$f(x)\to-\infty$ כאשר $x\to-\dfrac{\pi}{2}$; הישרים $x=\pm\dfrac{\pi}{2}$ הם אסימפטוטות אנכיות`,
          String.raw`$f(x)\to-\infty$ כאשר $x\to\dfrac{\pi}{2}$ ו-$f(x)\to+\infty$ כאשר $x\to-\dfrac{\pi}{2}$; הישרים $x=\pm\dfrac{\pi}{2}$ הם אסימפטוטות אנכיות`,
          String.raw`$f(x)\to-\pi$ כאשר $x\to\dfrac{\pi}{2}$ ו-$f(x)\to\pi$ כאשר $x\to-\dfrac{\pi}{2}$; אין אסימפטוטות`,
          String.raw`$f(x)\to+\infty$ בשני הקצוות; הישרים $x=\pm\dfrac{\pi}{2}$ הם אסימפטוטות אנכיות`,
        ],
        correct: 0,
      },
      short: String.raw`$\tan x\to+\infty$ כאשר $x\to\dfrac{\pi}{2}$ ו-$\tan x\to-\infty$ כאשר $x\to-\dfrac{\pi}{2}$, והאיבר $-2x$ סופי; $x=\pm\dfrac{\pi}{2}$ אסימפטוטות אנכיות.`,
      full: [
        String.raw`$\tan x=\dfrac{\sin x}{\cos x}$ אינה מוגדרת כאשר $\cos x=0$, כלומר ב-$x=\pm\dfrac{\pi}{2}$ (קצות התחום).`,
        String.raw`כאשר $x\to\dfrac{\pi}{2}$ מתוך התחום: $\sin x\to 1$ ו-$\cos x\to 0$ בערכים חיוביים, לכן $\tan x\to+\infty$. האיבר $-2x$ מתקרב ל-$-\pi$ (מספר סופי), ולכן $f(x)\to+\infty$.`,
        String.raw`כאשר $x\to-\dfrac{\pi}{2}$ מתוך התחום: $\sin x\to-1$ ו-$\cos x\to 0$ בערכים חיוביים, לכן $\tan x\to-\infty$ ו-$f(x)\to-\infty$.`,
        String.raw`לכן הישרים $x=\dfrac{\pi}{2}$ ו-$x=-\dfrac{\pi}{2}$ הם אסימפטוטות אנכיות.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המינימום המקומי של הפונקציה. ${ROUND}`,
      hints: [String.raw`$(\tan x)'=\dfrac{1}{\cos^2 x}$, ולכן $f'(x)=\dfrac{1}{\cos^2 x}-2$.`, String.raw`$f'(x)=0\ \Rightarrow\ \cos^2 x=\dfrac12$. בתחום הנתון $\cos x>0$.`, String.raw`מתקבלות שתי נקודות, $x=\pm\dfrac{\pi}{4}$. בדקו את סימן $f'$ ב-$x=0$ וב-$x=\pm\dfrac{\pi}{3}$.`],
      check: { kind: 'numeric', answer: 0.7853981633974, tol: 0.006, verify: "root('1/cos(x)^2-2', 0, 1.2)" },
      short: String.raw`$f'(x)=\dfrac{1}{\cos^2x}-2=0\ \Rightarrow\ x=\pm\dfrac{\pi}{4}$; הנגזרת שלילית ביניהן וחיובית מחוצה להן, לכן המינימום ב-$x=\dfrac{\pi}{4}\approx 0.79$.`,
      full: [
        String.raw`$f'(x)=\dfrac{1}{\cos^2 x}-2$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ \cos^2x=\dfrac12\ \Rightarrow\ \cos x=\dfrac{\sqrt2}{2}$ (בתחום $\cos x>0$), ולכן $x=\dfrac{\pi}{4}$ או $x=-\dfrac{\pi}{4}$.`,
        String.raw`סימן הנגזרת: $f'(0)=1-2=-1<0$; $f'\!\left(\pm\dfrac{\pi}{3}\right)=\dfrac{1}{1/4}-2=2>0$.`,
        String.raw`כלומר: עלייה עבור $-\dfrac{\pi}{2}<x<-\dfrac{\pi}{4}$, ירידה עבור $-\dfrac{\pi}{4}<x<\dfrac{\pi}{4}$, עלייה עבור $\dfrac{\pi}{4}<x<\dfrac{\pi}{2}$.`,
        String.raw`לכן ב-$x=-\dfrac{\pi}{4}$ מקסימום מקומי, וב-$x=\dfrac{\pi}{4}\approx 0.79$ מינימום מקומי.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת המקסימום המקומי של הפונקציה. ${ROUND}`,
      hints: [String.raw`המקסימום המקומי מתקבל ב-$x=-\dfrac{\pi}{4}$. הציבו ב-$f$.`, String.raw`$\tan\left(-\dfrac{\pi}{4}\right)=-1$.`],
      check: { kind: 'numeric', answer: 0.5707963267949, tol: 0.006, verify: at(F5, "root('1/cos(x)^2-2', -1.2, 0)") },
      short: String.raw`$f\!\left(-\dfrac{\pi}{4}\right)=-1+\dfrac{\pi}{2}=\dfrac{\pi}{2}-1\approx 0.57$.`,
      full: [
        String.raw`המקסימום המקומי ב-$x=-\dfrac{\pi}{4}$ (סעיף ב).`,
        String.raw`$f\!\left(-\dfrac{\pi}{4}\right)=\tan\left(-\dfrac{\pi}{4}\right)-2\cdot\left(-\dfrac{\pi}{4}\right)=-1+\dfrac{\pi}{2}$.`,
        String.raw`נקודת המקסימום המקומי: $\left(-\dfrac{\pi}{4},\ \dfrac{\pi}{2}-1\right)$, כלומר $y\approx 0.57$.`,
        String.raw`הערה: זהו מקסימום מקומי בלבד. לפונקציה אין מקסימום מוחלט, כי $f(x)\to+\infty$ כאשר $x\to\dfrac{\pi}{2}$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cit-6',
  level: 2,
  topicId: T,
  subtopicIds: [RULES, CUT, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=\cos 2x-2\cos x$ בתחום $0\le x\le\pi$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [-2, 3.5], functions: [{ expr: F6, label: 'f', domain: [1.5, 2.1] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [-2, 3.5], functions: [{ expr: F6, label: 'f', domain: [0, PI] }], points: [{ x: 0, y: -1, label: '(0, -1)' }, { x: 1.0472, y: -1.5, label: 'min (π/3, -1.5)' }, { x: PI, y: 3, label: '(π, 3)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהביטויים הבאים שווה ל-$f'(x)$?`,
      hints: [String.raw`$(\cos 2x)'=-2\sin 2x$ (נגזרת פנימית $2$), ו-$(\cos x)'=-\sin x$.`, String.raw`השתמשו בזהות $\sin 2x=2\sin x\cos x$ והוציאו גורם משותף.`],
      check: {
        kind: 'choice',
        options: [String.raw`$2\sin x\,(1+2\cos x)$`, String.raw`$2\sin x\,(1-\cos x)$`, String.raw`$-2\sin x\,(1-2\cos x)$`, String.raw`$2\sin x\,(1-2\cos x)$`],
        correct: 3,
      },
      short: String.raw`$f'(x)=-2\sin 2x+2\sin x=-4\sin x\cos x+2\sin x=2\sin x\,(1-2\cos x)$.`,
      full: [
        String.raw`$f'(x)=-2\sin 2x-2\cdot(-\sin x)=-2\sin 2x+2\sin x$.`,
        String.raw`לפי הזהות $\sin 2x=2\sin x\cos x$: $f'(x)=-4\sin x\cos x+2\sin x$.`,
        String.raw`מוציאים גורם משותף: $f'(x)=2\sin x\,(1-2\cos x)$.`,
        String.raw`מי ששוכח את הנגזרת הפנימית של $\cos 2x$ מקבל $2\sin x\,(1-\cos x)$, וזו טעות.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הקיצון הפנימית של הפונקציה (נקודה שאינה בקצה התחום). ${ROUND}`,
      hints: [String.raw`מכפלה שווה לאפס כאשר אחד הגורמים שווה לאפס: $\sin x=0$ או $\cos x=\dfrac12$.`, String.raw`$\sin x=0$ נותן רק את קצות התחום. מה נותן $\cos x=\dfrac12$ בתחום?`],
      check: { kind: 'numeric', answer: 1.047197551197, tol: 0.006, verify: `root('${D6}', 0.5, 2)` },
      short: String.raw`$2\sin x(1-2\cos x)=0$: $\sin x=0$ (קצוות) או $\cos x=\dfrac12\ \Rightarrow\ x=\dfrac{\pi}{3}\approx 1.05$, נקודת מינימום.`,
      full: [
        String.raw`$f'(x)=0\ \Rightarrow\ \sin x=0$ או $1-2\cos x=0$.`,
        String.raw`$\sin x=0$ בתחום: $x=0$ או $x=\pi$, שהם קצות התחום.`,
        String.raw`$\cos x=\dfrac12$ בתחום: $x=\dfrac{\pi}{3}$.`,
        String.raw`סימן הנגזרת בתוך התחום ($\sin x>0$, ולכן הסימן נקבע לפי $1-2\cos x$): עבור $0<x<\dfrac{\pi}{3}$ שלילית, עבור $\dfrac{\pi}{3}<x<\pi$ חיובית.`,
        String.raw`לכן ב-$x=\dfrac{\pi}{3}\approx 1.05$ יש מינימום, וערכו $f\!\left(\dfrac{\pi}{3}\right)=-\dfrac12-1=-\dfrac32$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הערך הגדול ביותר של הפונקציה בתחום הנתון (המקסימום המוחלט).`,
      hints: [String.raw`בתחום סגור המקסימום המוחלט מתקבל בנקודת קיצון פנימית או באחד מקצות התחום.`, String.raw`חשבו את $f(0)$ ואת $f(\pi)$ והשוו.`],
      check: { kind: 'numeric', answer: 3, verify: `max(${at(F6, '0')}, ${at(F6, 'pi')}, ${at(F6, `root('${D6}', 0.5, 2)`)})` },
      short: String.raw`$f(0)=-1$, $f\!\left(\dfrac{\pi}{3}\right)=-\dfrac32$, $f(\pi)=1+2=3$; המקסימום המוחלט הוא $3$, בקצה $x=\pi$.`,
      full: [
        String.raw`הנקודה הפנימית היחידה היא מינימום, ולכן המקסימום המוחלט מתקבל באחד הקצוות.`,
        String.raw`$f(0)=\cos 0-2\cos 0=1-2=-1$.`,
        String.raw`$f(\pi)=\cos 2\pi-2\cos\pi=1+2=3$.`,
        String.raw`הערך הגדול ביותר הוא $3$, והוא מתקבל בקצה $x=\pi$. (הנקודה $(0,-1)$ היא מקסימום מקומי בקצה, כי הפונקציה יורדת מימין לה.)`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cit-7',
  level: 2,
  topicId: T,
  subtopicIds: [RULES, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=ax+\sin 2x$ בתחום $0\le x\le\pi$ ($x$ ברדיאנים), $a$ פרמטר. ידוע כי המשיק לגרף הפונקציה בנקודה שבה $x=\dfrac{\pi}{6}$ מקביל לציר ה-$x$. בשרטוט מוצג גרף הפונקציה $y=\sin 2x$ בלבד.`,
  diagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [-4, 1.5], functions: [{ expr: 'sin(2*x)', label: 'y=sin 2x', domain: [0, PI], dashed: true }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [-4, 1.5], functions: [{ expr: 'sin(2*x)-x', label: 'f', domain: [0, PI] }], points: [{ x: 0.5236, y: 0.3424, label: 'max (π/6, 0.34)' }, { x: 2.618, y: -3.484, label: 'min (5π/6, -3.48)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $a$.`,
      hints: [String.raw`משיק מקביל לציר ה-$x$ פירושו $f'\!\left(\dfrac{\pi}{6}\right)=0$.`, String.raw`$f'(x)=a+2\cos 2x$. הציבו $x=\dfrac{\pi}{6}$.`],
      check: { kind: 'numeric', answer: -1, verify: A7 },
      short: String.raw`$f'(x)=a+2\cos 2x$; $f'\!\left(\dfrac{\pi}{6}\right)=a+2\cos\dfrac{\pi}{3}=a+1=0\ \Rightarrow\ a=-1$.`,
      full: [
        String.raw`$f'(x)=a+2\cos 2x$.`,
        String.raw`שיפוע המשיק ב-$x=\dfrac{\pi}{6}$ הוא אפס: $a+2\cos\dfrac{\pi}{3}=0$.`,
        String.raw`$\cos\dfrac{\pi}{3}=\dfrac12$, ולכן $a+1=0$ ו-$a=-1$.`,
        String.raw`הפונקציה: $f(x)=\sin 2x-x$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הציבו את ערך $a$ שמצאתם. מהו סוג הנקודה שבה $x=\dfrac{\pi}{6}$?`,
      hints: [String.raw`בדקו את סימן $f'(x)=2\cos 2x-1$ משני צדי הנקודה, או את סימן $f''\!\left(\dfrac{\pi}{6}\right)$.`, String.raw`$f''(x)=-4\sin 2x$.`],
      check: { kind: 'choice', options: [String.raw`נקודת מינימום מקומי`, String.raw`נקודת מקסימום מקומי`, String.raw`נקודת פיתול שבה המשיק אופקי (אין קיצון)`], correct: 1 },
      short: String.raw`$f''\!\left(\dfrac{\pi}{6}\right)=-4\sin\dfrac{\pi}{3}=-2\sqrt3<0$, ולכן מקסימום מקומי.`,
      full: [
        String.raw`$f'(x)=2\cos 2x-1$, $f''(x)=-4\sin 2x$.`,
        String.raw`$f''\!\left(\dfrac{\pi}{6}\right)=-4\sin\dfrac{\pi}{3}=-4\cdot\dfrac{\sqrt3}{2}=-2\sqrt3<0$.`,
        String.raw`הנגזרת הראשונה מתאפסת והנגזרת השנייה שלילית, ולכן ב-$x=\dfrac{\pi}{6}$ יש מקסימום מקומי.`,
        String.raw`בדיקה לפי סימן $f'$: $f'(0)=2-1=1>0$ ו-$f'\!\left(\dfrac{\pi}{4}\right)=0-1=-1<0$: עלייה ואחריה ירידה.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה נקודת קיצון פנימית נוספת בתחום. מצאו את שיעור ה-$x$ שלה. ${ROUND}`,
      hints: [String.raw`פתרו $\cos 2x=\dfrac12$. שימו לב: אם $0\le x\le\pi$ אז $0\le 2x\le 2\pi$.`, String.raw`$2x=\dfrac{\pi}{3}$ או $2x=\dfrac{5\pi}{3}$.`],
      check: { kind: 'numeric', answer: 2.617993877991, tol: 0.006, verify: `root('${A7}+2*cos(2*x)', 2, 3)` },
      short: String.raw`$\cos 2x=\dfrac12$, $0\le 2x\le 2\pi$: $2x=\dfrac{\pi}{3}$ או $2x=\dfrac{5\pi}{3}$; הנקודה הנוספת: $x=\dfrac{5\pi}{6}\approx 2.62$ (מינימום).`,
      full: [
        String.raw`$f'(x)=0\ \Rightarrow\ \cos 2x=\dfrac12\ \Rightarrow\ 2x=\pm\dfrac{\pi}{3}+2\pi k$, כלומר $x=\pm\dfrac{\pi}{6}+\pi k$.`,
        String.raw`בתחום $0\le x\le\pi$: $x=\dfrac{\pi}{6}$ ו-$x=-\dfrac{\pi}{6}+\pi=\dfrac{5\pi}{6}$.`,
        String.raw`סימן הנגזרת: $f'\!\left(\dfrac{\pi}{2}\right)=2\cos\pi-1=-3<0$ ו-$f'(\pi)=2-1=1>0$: ירידה ואחריה עלייה.`,
        String.raw`לכן ב-$x=\dfrac{5\pi}{6}\approx 2.62$ יש מינימום מקומי, וערכו $f\!\left(\dfrac{5\pi}{6}\right)=-\dfrac{\sqrt3}{2}-\dfrac{5\pi}{6}\approx -3.48$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cit-8',
  level: 2,
  topicId: T,
  subtopicIds: [RULES, SEC, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=x+\cos^2 x$ בתחום $0\le x\le\pi$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [0, 4.5], functions: [{ expr: F8, label: 'f', domain: [1.4, 1.9] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [0, 4.5], functions: [{ expr: F8, label: 'f', domain: [0, PI] }], points: [{ x: 0.7854, y: 1.2854, label: 'פיתול (π/4, 1.29)' }, { x: 2.3562, y: 2.8562, label: 'פיתול (3π/4, 2.86)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך ה-$x$ שעבורו $f'(x)=0$ בתחום הנתון. ${ROUND}`,
      hints: [String.raw`לפי כלל השרשרת: $(\cos^2 x)'=2\cos x\cdot(-\sin x)$.`, String.raw`$f'(x)=1-2\sin x\cos x=1-\sin 2x$. פתרו $\sin 2x=1$.`],
      check: { kind: 'numeric', answer: 0.7853981633974, tol: 0.006, verify: 'asin(1)/2' },
      short: String.raw`$f'(x)=1-\sin 2x=0\ \Rightarrow\ 2x=\dfrac{\pi}{2}\ \Rightarrow\ x=\dfrac{\pi}{4}\approx 0.79$.`,
      full: [
        String.raw`$f'(x)=1+2\cos x\cdot(-\sin x)=1-2\sin x\cos x=1-\sin 2x$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ \sin 2x=1\ \Rightarrow\ 2x=\dfrac{\pi}{2}+2\pi k\ \Rightarrow\ x=\dfrac{\pi}{4}+\pi k$.`,
        String.raw`בתחום $0\le x\le\pi$ יש פתרון יחיד: $x=\dfrac{\pi}{4}\approx 0.79$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`האם הנקודה שמצאתם בסעיף א היא נקודת קיצון?`,
      hints: [String.raw`נקודת קיצון דורשת שהנגזרת תחליף סימן.`, String.raw`מהם הערכים האפשריים של $\sin 2x$? מה נובע מכך לגבי הסימן של $1-\sin 2x$?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`כן, נקודת מקסימום, כי $f'$ מתאפסת בה`,
          String.raw`כן, נקודת מינימום, כי $f'$ מתאפסת בה`,
          String.raw`לא: $f'(x)\ge 0$ בכל התחום, הפונקציה עולה משני צדי הנקודה`,
          String.raw`לא: $f'(x)\le 0$ בכל התחום, הפונקציה יורדת משני צדי הנקודה`,
        ],
        correct: 2,
      },
      short: String.raw`$\sin 2x\le 1$, ולכן $f'(x)=1-\sin 2x\ge 0$ תמיד: הנגזרת אינה מחליפה סימן, והפונקציה עולה. אין קיצון ב-$x=\dfrac{\pi}{4}$.`,
      full: [
        String.raw`לכל $x$ מתקיים $\sin 2x\le 1$, ולכן $f'(x)=1-\sin 2x\ge 0$.`,
        String.raw`הנגזרת מתאפסת רק ב-$x=\dfrac{\pi}{4}$, וחיובית משני צדיו (למשל $f'(0)=1$, $f'\!\left(\dfrac{\pi}{2}\right)=1$).`,
        String.raw`הנגזרת אינה מחליפה סימן, ולכן אין קיצון ב-$x=\dfrac{\pi}{4}$. הפונקציה עולה בכל התחום.`,
        String.raw`מסקנה: התאפסות הנגזרת היא תנאי הכרחי לקיצון פנימי, אך אינה תנאי מספיק.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה שתי נקודות פיתול בתחום. באחת מהן המשיק מקביל לציר ה-$x$. מצאו את שיעור ה-$x$ של נקודת הפיתול האחרת. ${ROUND}`,
      hints: [String.raw`$f''(x)=-2\cos 2x$. פתרו $\cos 2x=0$ עבור $0\le 2x\le 2\pi$.`, String.raw`$2x=\dfrac{\pi}{2}$ או $2x=\dfrac{3\pi}{2}$. ודאו ש-$f''$ מחליפה סימן.`],
      check: { kind: 'numeric', answer: 2.356194490192, tol: 0.006, verify: "root('-2*cos(2*x)', 2, 2.8)" },
      short: String.raw`$f''(x)=-2\cos 2x=0\ \Rightarrow\ x=\dfrac{\pi}{4},\ \dfrac{3\pi}{4}$; ב-$\dfrac{\pi}{4}$ המשיק אופקי, והאחרת: $x=\dfrac{3\pi}{4}\approx 2.36$.`,
      full: [
        String.raw`$f''(x)=-2\cos 2x$.`,
        String.raw`$f''(x)=0\ \Rightarrow\ \cos 2x=0\ \Rightarrow\ 2x=\dfrac{\pi}{2}$ או $2x=\dfrac{3\pi}{2}$ (כי $0\le 2x\le 2\pi$), כלומר $x=\dfrac{\pi}{4}$ או $x=\dfrac{3\pi}{4}$.`,
        String.raw`סימן $f''$: $f''(0)=-2<0$ ($\cap$), $f''\!\left(\dfrac{\pi}{2}\right)=2>0$ ($\cup$), $f''(\pi)=-2<0$ ($\cap$). הקעירות מתחלפת בשתי הנקודות, ולכן שתיהן נקודות פיתול.`,
        String.raw`ב-$x=\dfrac{\pi}{4}$ מתקיים גם $f'=0$ (משיק אופקי). נקודת הפיתול האחרת: $x=\dfrac{3\pi}{4}\approx 2.36$, ושם $f'=1-\sin\dfrac{3\pi}{2}=2$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cit-9',
  level: 3,
  topicId: T,
  subtopicIds: [RULES, CUT, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=a\sin x+\cos 2x$ בתחום $0\le x\le 2\pi$ ($x$ ברדיאנים), $a$ פרמטר. ידוע כי לפונקציה יש נקודת קיצון שבה $x=\dfrac{\pi}{6}$. בשרטוט מוצג גרף הפונקציה $y=\cos 2x$ בלבד.`,
  diagram: { kind: 'plot', xRange: [-0.3, 6.6], yRange: [-3.5, 2], functions: [{ expr: 'cos(2*x)', label: 'y=cos 2x', domain: [0, 2 * PI], dashed: true }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.3, 6.6],
    yRange: [-3.5, 2],
    functions: [{ expr: '2*sin(x)+cos(2*x)', label: 'f', domain: [0, 2 * PI] }, { expr: '1', label: 'y=1', dashed: true }],
    points: [{ x: 0, y: 1 }, { x: 0.5236, y: 1.5, label: 'max' }, { x: 1.5708, y: 1, label: 'min' }, { x: 2.618, y: 1.5, label: 'max' }, { x: 4.7124, y: -3, label: 'min (3π/2, -3)' }, { x: 2 * PI, y: 1 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $a$.`,
      hints: [String.raw`בנקודת קיצון פנימית הנגזרת מתאפסת: $f'\!\left(\dfrac{\pi}{6}\right)=0$.`, String.raw`$f'(x)=a\cos x-2\sin 2x$.`],
      check: { kind: 'numeric', answer: 2, verify: A9 },
      short: String.raw`$f'(x)=a\cos x-2\sin 2x$; $a\cdot\dfrac{\sqrt3}{2}-2\cdot\dfrac{\sqrt3}{2}=0\ \Rightarrow\ a=2$.`,
      full: [
        String.raw`$f'(x)=a\cos x-2\sin 2x$.`,
        String.raw`$f'\!\left(\dfrac{\pi}{6}\right)=a\cos\dfrac{\pi}{6}-2\sin\dfrac{\pi}{3}=a\cdot\dfrac{\sqrt3}{2}-2\cdot\dfrac{\sqrt3}{2}=0$.`,
        String.raw`מכאן $a=2$, והפונקציה היא $f(x)=2\sin x+\cos 2x$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הציבו את ערך $a$ שמצאתם, והוכיחו כי $f'(x)=2\cos x\,(1-2\sin x)$.`,
      hints: [String.raw`השתמשו בזהות $\sin 2x=2\sin x\cos x$.`],
      check: { kind: 'self' },
      short: String.raw`$f'(x)=2\cos x-2\sin 2x=2\cos x-4\sin x\cos x=2\cos x\,(1-2\sin x)$.`,
      full: [
        String.raw`עבור $a=2$: $f'(x)=2\cos x-2\sin 2x$.`,
        String.raw`לפי הזהות $\sin 2x=2\sin x\cos x$: $f'(x)=2\cos x-4\sin x\cos x$.`,
        String.raw`מוציאים גורם משותף $2\cos x$: $f'(x)=2\cos x\,(1-2\sin x)$. מ.ש.ל.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה שתי נקודות מקסימום פנימיות בתחום. מצאו את שיעור ה-$x$ של הימנית מביניהן. ${ROUND}`,
      hints: [String.raw`$f'(x)=0$ כאשר $\cos x=0$ או $\sin x=\dfrac12$. מצאו את כל הפתרונות בתחום $0\le x\le 2\pi$.`, String.raw`ארבע נקודות חשודות: $\dfrac{\pi}{6},\ \dfrac{\pi}{2},\ \dfrac{5\pi}{6},\ \dfrac{3\pi}{2}$. בנו טבלת סימנים של $f'$ לפי סימני שני הגורמים.`],
      check: { kind: 'numeric', answer: 2.617993877991, tol: 0.006, verify: `root('${D9}', 2, 3)` },
      short: String.raw`נקודות חשודות: $\dfrac{\pi}{6},\dfrac{\pi}{2},\dfrac{5\pi}{6},\dfrac{3\pi}{2}$; סימני $f'$: $+,-,+,-,+$, לכן מקסימום ב-$\dfrac{\pi}{6}$ וב-$\dfrac{5\pi}{6}\approx 2.62$.`,
      full: [
        String.raw`$\cos x=0$ בתחום: $x=\dfrac{\pi}{2}$ או $x=\dfrac{3\pi}{2}$.`,
        String.raw`$\sin x=\dfrac12$ בתחום: $x=\dfrac{\pi}{6}$ או $x=\dfrac{5\pi}{6}$.`,
        String.raw`סימן $f'(x)=2\cos x(1-2\sin x)$: עבור $0<x<\dfrac{\pi}{6}$: $(+)(+)$, חיובית. עבור $\dfrac{\pi}{6}<x<\dfrac{\pi}{2}$: $(+)(-)$, שלילית. עבור $\dfrac{\pi}{2}<x<\dfrac{5\pi}{6}$: $(-)(-)$, חיובית.`,
        String.raw`עבור $\dfrac{5\pi}{6}<x<\dfrac{3\pi}{2}$: $(-)(+)$, שלילית. עבור $\dfrac{3\pi}{2}<x<2\pi$: $(+)(+)$, חיובית.`,
        String.raw`לכן: מקסימום ב-$x=\dfrac{\pi}{6}$ וב-$x=\dfrac{5\pi}{6}$, מינימום ב-$x=\dfrac{\pi}{2}$ וב-$x=\dfrac{3\pi}{2}$.`,
        String.raw`נקודת המקסימום הימנית: $x=\dfrac{5\pi}{6}\approx 2.62$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את הערך הקטן ביותר של הפונקציה בתחום הנתון (המינימום המוחלט).`,
      hints: [String.raw`חשבו את ערך הפונקציה בשתי נקודות המינימום ובשני קצות התחום, והשוו.`, String.raw`$f\!\left(\dfrac{3\pi}{2}\right)=2\sin\dfrac{3\pi}{2}+\cos 3\pi$.`],
      check: { kind: 'numeric', answer: -3, verify: `min(${at(F9, '0')}, ${at(F9, '2*pi')}, ${at(F9, 'pi/2')}, ${at(F9, `root('${D9}', 4, 5)`)})` },
      short: String.raw`$f\!\left(\dfrac{\pi}{2}\right)=1$, $f\!\left(\dfrac{3\pi}{2}\right)=-2-1=-3$, $f(0)=f(2\pi)=1$; המינימום המוחלט: $-3$.`,
      full: [
        String.raw`$f\!\left(\dfrac{\pi}{2}\right)=2\cdot 1+\cos\pi=2-1=1$.`,
        String.raw`$f\!\left(\dfrac{3\pi}{2}\right)=2\cdot(-1)+\cos 3\pi=-2-1=-3$.`,
        String.raw`קצות התחום: $f(0)=0+1=1$, $f(2\pi)=0+1=1$.`,
        String.raw`הערך הקטן ביותר הוא $-3$, בנקודה $\left(\dfrac{3\pi}{2},-3\right)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את ערך הפונקציה בנקודות המקסימום, ושרטטו סקיצה של גרף הפונקציה בתחום הנתון. סמנו בסקיצה את נקודות הקיצון ואת קצות התחום.`,
      hints: [String.raw`$f\!\left(\dfrac{\pi}{6}\right)=2\cdot\dfrac12+\cos\dfrac{\pi}{3}$.`, String.raw`סדרו את הנקודות משמאל לימין: $(0,1)$, מקסימום, מינימום, מקסימום, מינימום, $(2\pi,1)$, וחברו לפי תחומי העלייה והירידה.`],
      check: { kind: 'self' },
      short: String.raw`$f\!\left(\dfrac{\pi}{6}\right)=f\!\left(\dfrac{5\pi}{6}\right)=\dfrac32$. הגרף: $(0,1)\nearrow\left(\dfrac{\pi}{6},\dfrac32\right)\searrow\left(\dfrac{\pi}{2},1\right)\nearrow\left(\dfrac{5\pi}{6},\dfrac32\right)\searrow\left(\dfrac{3\pi}{2},-3\right)\nearrow(2\pi,1)$.`,
      full: [
        String.raw`$f\!\left(\dfrac{\pi}{6}\right)=2\cdot\dfrac12+\cos\dfrac{\pi}{3}=1+\dfrac12=\dfrac32$.`,
        String.raw`$f\!\left(\dfrac{5\pi}{6}\right)=2\cdot\dfrac12+\cos\dfrac{5\pi}{3}=1+\dfrac12=\dfrac32$.`,
        String.raw`נקודות לסקיצה: $(0,1)$, $\left(\dfrac{\pi}{6},\dfrac32\right)$ מקסימום, $\left(\dfrac{\pi}{2},1\right)$ מינימום, $\left(\dfrac{5\pi}{6},\dfrac32\right)$ מקסימום, $\left(\dfrac{3\pi}{2},-3\right)$ מינימום, $(2\pi,1)$.`,
        String.raw`הגרף עולה מ-$(0,1)$ למקסימום הראשון, יורד מעט למינימום $\left(\dfrac{\pi}{2},1\right)$, עולה שוב למקסימום השני, יורד ירידה ארוכה עד $\left(\dfrac{3\pi}{2},-3\right)$ ועולה עד $(2\pi,1)$.`,
        String.raw`בקטע $\left[\dfrac{5\pi}{6},\dfrac{3\pi}{2}\right]$ הפונקציה יורדת מ-$\dfrac32$ ל-$-3$, ולכן חותכת שם את ציר ה-$x$ פעם אחת; פעם נוספת בקטע $\left[\dfrac{3\pi}{2},2\pi\right]$. ראו את שרטוט הפתרון.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`היעזרו בסקיצה: עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ בדיוק ארבעה פתרונות בתחום $0\le x\le 2\pi$?`,
      hints: [String.raw`הישר $y=k$ צריך לחתוך את הגרף ארבע פעמים. בדקו ישרים שעוברים בין גובה המינימום $\left(\dfrac{\pi}{2},1\right)$ לגובה נקודות המקסימום.`, String.raw`בדקו בנפרד את $k=1$ ואת $k=\dfrac32$: ספרו את הפתרונות בכל מקרה, וזכרו שגם קצות התחום שייכים לגרף.`],
      check: { kind: 'choice', options: [String.raw`$1<k<\dfrac32$`, String.raw`$1\le k<\dfrac32$`, String.raw`$1\le k\le\dfrac32$`, String.raw`$-3<k<1$`], correct: 1 },
      short: String.raw`עבור $1<k<\dfrac32$ הישר חותך את ארבעת הענפים הראשונים; גם ל-$k=1$ ארבעה פתרונות ($x=0,\dfrac{\pi}{2},\pi,2\pi$); ל-$k=\dfrac32$ רק שניים. תשובה: $1\le k<\dfrac32$.`,
      full: [
        String.raw`עבור $1<k<\dfrac32$: הישר $y=k$ חותך פעם אחת כל אחד מארבעת הענפים הראשונים (עלייה, ירידה, עלייה, ירידה). הענף האחרון עולה מ-$-3$ רק עד $1$, ולכן אינו נחתך. סך הכול ארבעה פתרונות.`,
        String.raw`עבור $k=1$: $2\sin x+\cos 2x=1\ \Rightarrow\ 2\sin x-2\sin^2x=0\ \Rightarrow\ \sin x=0$ או $\sin x=1$, כלומר $x=0,\ \dfrac{\pi}{2},\ \pi,\ 2\pi$: ארבעה פתרונות.`,
        String.raw`עבור $k=\dfrac32$: רק שתי נקודות המקסימום, שני פתרונות.`,
        String.raw`עבור $-3<k<1$: שני פתרונות (בירידה הארוכה ובענף האחרון); עבור $k=-3$ פתרון אחד; עבור $k>\dfrac32$ או $k<-3$ אין פתרונות.`,
        String.raw`לכן בדיוק ארבעה פתרונות כאשר $1\le k<\dfrac32$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cit-10',
  level: 3,
  topicId: T,
  subtopicIds: [RULES, CUT, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{\cos x}{2+\sin x}$ בתחום $0\le x\le 2\pi$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.3, 6.6], yRange: [-0.9, 0.9], functions: [{ expr: F10, label: 'f', domain: [0, 0.9] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.3, 6.6],
    yRange: [-0.9, 0.9],
    functions: [{ expr: F10, label: 'f', domain: [0, 2 * PI] }],
    points: [{ x: 0, y: 0.5 }, { x: 1.5708, y: 0 }, { x: 3.6652, y: -0.5774, label: 'min (7π/6, -0.58)' }, { x: 4.7124, y: 0 }, { x: 5.7596, y: 0.5774, label: 'max (11π/6, 0.58)' }, { x: 2 * PI, y: 0.5 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה בתוך הקטע $0\le x\le 2\pi$?`,
      hints: [String.raw`מנה אינה מוגדרת כאשר המכנה מתאפס. האם יש $x$ שעבורו $2+\sin x=0$?`, String.raw`$-1\le\sin x\le 1$. מה הערך הקטן ביותר של $2+\sin x$?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`כל $x$ בקטע פרט ל-$x=\dfrac{3\pi}{2}$`,
          String.raw`כל $x$ בקטע פרט ל-$x=\dfrac{7\pi}{6}$ ו-$x=\dfrac{11\pi}{6}$`,
          String.raw`כל $x$ בקטע, כי $2+\sin x\ge 1$`,
          String.raw`כל $x$ בקטע פרט ל-$x=\dfrac{\pi}{2}$ ו-$x=\dfrac{3\pi}{2}$`,
        ],
        correct: 2,
      },
      short: String.raw`$\sin x\ge -1$, ולכן $2+\sin x\ge 1>0$: המכנה אינו מתאפס, והפונקציה מוגדרת בכל הקטע (אין אסימפטוטות אנכיות).`,
      full: [
        String.raw`הפונקציה אינה מוגדרת רק כאשר $2+\sin x=0$, כלומר $\sin x=-2$.`,
        String.raw`למשוואה זו אין פתרון, כי $-1\le\sin x\le 1$.`,
        String.raw`יתרה מזו, $2+\sin x\ge 2-1=1>0$ לכל $x$. לכן הפונקציה מוגדרת לכל $x$ בקטע, ואין לה אסימפטוטות אנכיות.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את נקודות החיתוך של גרף הפונקציה עם ציר ה-$x$. הקלידו את שיעור ה-$x$ של הימנית מביניהן. ${ROUND}`,
      hints: [String.raw`שבר שווה לאפס כאשר המונה שווה לאפס (והמכנה שונה מאפס).`, String.raw`פתרו $\cos x=0$ בתחום $0\le x\le 2\pi$.`],
      check: { kind: 'numeric', answer: 4.712388980385, tol: 0.006, verify: `root('${F10}', 4, 5)` },
      short: String.raw`$\cos x=0\ \Rightarrow\ x=\dfrac{\pi}{2}$ או $x=\dfrac{3\pi}{2}$; הימנית: $x=\dfrac{3\pi}{2}\approx 4.71$.`,
      full: [
        String.raw`$f(x)=0\ \Rightarrow\ \cos x=0$.`,
        String.raw`בתחום: $x=\dfrac{\pi}{2}$ או $x=\dfrac{3\pi}{2}$. נקודות החיתוך: $\left(\dfrac{\pi}{2},0\right)$ ו-$\left(\dfrac{3\pi}{2},0\right)$.`,
        String.raw`הנקודה הימנית: $x=\dfrac{3\pi}{2}\approx 4.71$. (חיתוך עם ציר ה-$y$: $f(0)=\dfrac12$.)`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי $f'(x)=\dfrac{-2\sin x-1}{(2+\sin x)^2}$.`,
      hints: [String.raw`נגזרת של מנה: $\left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}$, עם $u=\cos x$ ו-$v=2+\sin x$.`, String.raw`במונה יופיע $-\sin^2x-\cos^2x$. השתמשו בזהות $\sin^2x+\cos^2x=1$.`],
      check: { kind: 'self' },
      short: String.raw`$f'=\dfrac{-\sin x(2+\sin x)-\cos x\cdot\cos x}{(2+\sin x)^2}=\dfrac{-2\sin x-(\sin^2x+\cos^2x)}{(2+\sin x)^2}=\dfrac{-2\sin x-1}{(2+\sin x)^2}$.`,
      full: [
        String.raw`$u=\cos x,\ u'=-\sin x$; $v=2+\sin x,\ v'=\cos x$.`,
        String.raw`$f'(x)=\dfrac{-\sin x\,(2+\sin x)-\cos x\cdot\cos x}{(2+\sin x)^2}$.`,
        String.raw`המונה: $-2\sin x-\sin^2x-\cos^2x=-2\sin x-(\sin^2x+\cos^2x)=-2\sin x-1$.`,
        String.raw`לכן $f'(x)=\dfrac{-2\sin x-1}{(2+\sin x)^2}$. מ.ש.ל.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המינימום הפנימית של הפונקציה. ${ROUND}`,
      hints: [String.raw`המכנה של $f'$ חיובי תמיד, ולכן סימן הנגזרת נקבע לפי המונה $-2\sin x-1$.`, String.raw`פתרו $\sin x=-\dfrac12$ בתחום: הפתרונות ברביע השלישי וברביע הרביעי.`, String.raw`$f'(x)<0$ כאשר $\sin x>-\dfrac12$. באיזו מהנקודות הנגזרת עוברת משלילית לחיובית?`],
      check: { kind: 'numeric', answer: 3.665191429188, tol: 0.006, verify: "root('-2*sin(x)-1', 3, 4)" },
      short: String.raw`$\sin x=-\dfrac12\ \Rightarrow\ x=\dfrac{7\pi}{6},\ \dfrac{11\pi}{6}$; $f'$ שלילית עד $\dfrac{7\pi}{6}$ וחיובית אחריה, לכן מינימום ב-$x=\dfrac{7\pi}{6}\approx 3.67$.`,
      full: [
        String.raw`$f'(x)=0\ \Rightarrow\ -2\sin x-1=0\ \Rightarrow\ \sin x=-\dfrac12$.`,
        String.raw`בתחום $0\le x\le 2\pi$: $x=\pi+\dfrac{\pi}{6}=\dfrac{7\pi}{6}$ או $x=2\pi-\dfrac{\pi}{6}=\dfrac{11\pi}{6}$.`,
        String.raw`סימן הנגזרת (לפי המונה): $f'(\pi)=\dfrac{-1}{4}<0$; $f'\!\left(\dfrac{3\pi}{2}\right)=\dfrac{2-1}{1}=1>0$; $f'(2\pi)=\dfrac{-1}{4}<0$. גם $f'(0)=-\dfrac14<0$.`,
        String.raw`ב-$x=\dfrac{7\pi}{6}$ הנגזרת עוברת משלילית לחיובית: מינימום. ב-$x=\dfrac{11\pi}{6}$ היא עוברת מחיובית לשלילית: מקסימום.`,
        String.raw`נקודת המינימום: $x=\dfrac{7\pi}{6}\approx 3.67$, וערכה $f\!\left(\dfrac{7\pi}{6}\right)=\dfrac{-\frac{\sqrt3}{2}}{2-\frac12}=-\dfrac{\sqrt3}{3}$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את הערך הגדול ביותר של הפונקציה בתחום הנתון (המקסימום המוחלט). ${ROUND}`,
      hints: [String.raw`השוו את ערך הפונקציה בנקודת המקסימום הפנימית לערכיה בקצות התחום.`, String.raw`$\cos\dfrac{11\pi}{6}=\dfrac{\sqrt3}{2}$, $\sin\dfrac{11\pi}{6}=-\dfrac12$.`],
      check: { kind: 'numeric', answer: 0.5773502691896, tol: 0.006, verify: `max(${at(F10, '0')}, ${at(F10, '2*pi')}, ${at(F10, "root('-2*sin(x)-1', 5, 6)")})` },
      short: String.raw`$f\!\left(\dfrac{11\pi}{6}\right)=\dfrac{\sqrt3/2}{3/2}=\dfrac{\sqrt3}{3}\approx 0.58$, גדול מ-$f(0)=f(2\pi)=\dfrac12$; המקסימום המוחלט: $\dfrac{\sqrt3}{3}$.`,
      full: [
        String.raw`$f\!\left(\dfrac{11\pi}{6}\right)=\dfrac{\frac{\sqrt3}{2}}{2-\frac12}=\dfrac{\sqrt3}{2}\cdot\dfrac{2}{3}=\dfrac{\sqrt3}{3}\approx 0.58$.`,
        String.raw`קצות התחום: $f(0)=\dfrac{1}{2}$, $f(2\pi)=\dfrac12$.`,
        String.raw`$\dfrac{\sqrt3}{3}>\dfrac12$, ולכן המקסימום המוחלט הוא $\dfrac{\sqrt3}{3}\approx 0.58$, בנקודה $\left(\dfrac{11\pi}{6},\dfrac{\sqrt3}{3}\right)$.`,
        String.raw`באותו אופן המינימום המוחלט הוא $-\dfrac{\sqrt3}{3}$, בנקודה $\left(\dfrac{7\pi}{6},-\dfrac{\sqrt3}{3}\right)$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וקבעו: מהו תחום העלייה של הפונקציה בקטע הנתון?`,
      hints: [String.raw`הפונקציה עולה כאשר $f'(x)>0$, כלומר כאשר $-2\sin x-1>0$.`, String.raw`$\sin x<-\dfrac12$ בין שני הפתרונות של $\sin x=-\dfrac12$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\dfrac{7\pi}{6}<x<\dfrac{11\pi}{6}$`,
          String.raw`$0<x<\dfrac{7\pi}{6}$ או $\dfrac{11\pi}{6}<x<2\pi$`,
          String.raw`$\dfrac{\pi}{2}<x<\dfrac{3\pi}{2}$`,
          String.raw`$\pi<x<2\pi$`,
        ],
        correct: 0,
      },
      short: String.raw`$f'(x)>0\iff\sin x<-\dfrac12\iff\dfrac{7\pi}{6}<x<\dfrac{11\pi}{6}$. הסקיצה: $\left(0,\dfrac12\right)\searrow\left(\dfrac{7\pi}{6},-\dfrac{\sqrt3}{3}\right)\nearrow\left(\dfrac{11\pi}{6},\dfrac{\sqrt3}{3}\right)\searrow\left(2\pi,\dfrac12\right)$.`,
      full: [
        String.raw`$f'(x)>0$ כאשר $-2\sin x-1>0$, כלומר $\sin x<-\dfrac12$.`,
        String.raw`בתחום $0\le x\le 2\pi$ זה מתקיים עבור $\dfrac{7\pi}{6}<x<\dfrac{11\pi}{6}$. זהו תחום העלייה.`,
        String.raw`תחומי הירידה: $0<x<\dfrac{7\pi}{6}$ ו-$\dfrac{11\pi}{6}<x<2\pi$.`,
        String.raw`סקיצה: הגרף יוצא מ-$\left(0,\dfrac12\right)$, יורד דרך $\left(\dfrac{\pi}{2},0\right)$ עד המינימום $\left(\dfrac{7\pi}{6},-\dfrac{\sqrt3}{3}\right)$, עולה דרך $\left(\dfrac{3\pi}{2},0\right)$ עד המקסימום $\left(\dfrac{11\pi}{6},\dfrac{\sqrt3}{3}\right)$, ויורד עד $\left(2\pi,\dfrac12\right)$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cit-11',
  level: 3,
  topicId: T,
  subtopicIds: [RULES, CUT, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{1}{\sin x}+\dfrac{1}{\cos x}$ בתחום $0<x<\pi$ ($x$ ברדיאנים). בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.2, 3.4], yRange: [-6, 8], functions: [{ expr: F11, label: 'f', domain: [0.3, 0.55] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.2, 3.4],
    yRange: [-6, 8],
    functions: [{ expr: F11, label: 'f', domain: [0.14, 1.42] }, { expr: F11, domain: [1.74, 3.0] }, { expr: '3', label: 'y=3', dashed: true }],
    asymptotes: [{ x: 0 }, { x: 1.57079633 }, { x: PI }],
    points: [{ x: 0.7854, y: 2.8284, label: 'min (π/4, 2.83)' }, { x: 2.3562, y: 0, label: '3π/4' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה בתוך התחום $0<x<\pi$?`,
      hints: [String.raw`הפונקציה אינה מוגדרת כאשר $\sin x=0$ או $\cos x=0$.`, String.raw`בתחום הפתוח $0<x<\pi$ מתקיים $\sin x>0$. היכן $\cos x=0$?`],
      check: {
        kind: 'choice',
        options: [String.raw`כל התחום $0<x<\pi$`, String.raw`$0<x<\pi$, $x\ne\dfrac{\pi}{2}$`, String.raw`$0<x<\pi$, $x\ne\dfrac{\pi}{4}$`, String.raw`$0<x<\pi$, $x\ne\dfrac{\pi}{2}$ ו-$x\ne\dfrac{3\pi}{4}$`],
        correct: 1,
      },
      short: String.raw`$\sin x\ne 0$ בתחום הפתוח; $\cos x=0$ ב-$x=\dfrac{\pi}{2}$. תחום ההגדרה: $0<x<\pi$, $x\ne\dfrac{\pi}{2}$.`,
      full: [
        String.raw`נדרש $\sin x\ne 0$ וגם $\cos x\ne 0$.`,
        String.raw`$\sin x=0$ ב-$x=0$ וב-$x=\pi$, שאינם שייכים לתחום הפתוח $0<x<\pi$.`,
        String.raw`$\cos x=0$ ב-$x=\dfrac{\pi}{2}$, שנמצא בתוך התחום.`,
        String.raw`תחום ההגדרה: $0<x<\dfrac{\pi}{2}$ או $\dfrac{\pi}{2}<x<\pi$. (ב-$x=\dfrac{3\pi}{4}$ הפונקציה מוגדרת ושווה לאפס.)`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`כיצד מתנהגת הפונקציה ליד $x=\dfrac{\pi}{2}$?`,
      hints: [String.raw`ליד $x=\dfrac{\pi}{2}$ האיבר $\dfrac{1}{\sin x}$ קרוב ל-$1$. ההתנהגות נקבעת לפי $\dfrac{1}{\cos x}$.`, String.raw`מה סימן $\cos x$ מעט משמאל ל-$\dfrac{\pi}{2}$ (רביע ראשון) ומעט מימין לו (רביע שני)?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$f(x)\to+\infty$ משני הצדדים`,
          String.raw`משמאל $f(x)\to-\infty$, ומימין $f(x)\to+\infty$`,
          String.raw`משמאל $f(x)\to+\infty$, ומימין $f(x)\to-\infty$`,
          String.raw`$f(x)\to 1$ משני הצדדים (חור בגרף)`,
        ],
        correct: 2,
      },
      short: String.raw`משמאל ל-$\dfrac{\pi}{2}$: $\cos x\to 0^+$, לכן $f\to+\infty$; מימין: $\cos x\to 0^-$, לכן $f\to-\infty$. $x=\dfrac{\pi}{2}$ אסימפטוטה אנכית.`,
      full: [
        String.raw`כאשר $x\to\dfrac{\pi}{2}$: $\dfrac{1}{\sin x}\to 1$.`,
        String.raw`משמאל ($x<\dfrac{\pi}{2}$): $\cos x$ חיובי ומתקרב לאפס, לכן $\dfrac{1}{\cos x}\to+\infty$ ו-$f(x)\to+\infty$.`,
        String.raw`מימין ($x>\dfrac{\pi}{2}$): $\cos x$ שלילי ומתקרב לאפס, לכן $\dfrac{1}{\cos x}\to-\infty$ ו-$f(x)\to-\infty$.`,
        String.raw`הישר $x=\dfrac{\pi}{2}$ הוא אסימפטוטה אנכית. גם $x=0$ ו-$x=\pi$ הם אסימפטוטות אנכיות: שם $\sin x\to 0^+$ ו-$f(x)\to+\infty$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי $f'(x)=\dfrac{\sin^3x-\cos^3x}{\sin^2x\cos^2x}$.`,
      hints: [String.raw`$\left(\dfrac{1}{u}\right)'=-\dfrac{u'}{u^2}$.`, String.raw`$f'(x)=-\dfrac{\cos x}{\sin^2x}+\dfrac{\sin x}{\cos^2x}$. עברו למכנה משותף.`],
      check: { kind: 'self' },
      short: String.raw`$f'(x)=-\dfrac{\cos x}{\sin^2x}+\dfrac{\sin x}{\cos^2x}=\dfrac{-\cos^3x+\sin^3x}{\sin^2x\cos^2x}$.`,
      full: [
        String.raw`$\left(\dfrac{1}{\sin x}\right)'=-\dfrac{\cos x}{\sin^2x}$.`,
        String.raw`$\left(\dfrac{1}{\cos x}\right)'=-\dfrac{-\sin x}{\cos^2x}=\dfrac{\sin x}{\cos^2x}$.`,
        String.raw`$f'(x)=-\dfrac{\cos x}{\sin^2x}+\dfrac{\sin x}{\cos^2x}$. מכנה משותף $\sin^2x\cos^2x$:`,
        String.raw`$f'(x)=\dfrac{-\cos x\cdot\cos^2x+\sin x\cdot\sin^2x}{\sin^2x\cos^2x}=\dfrac{\sin^3x-\cos^3x}{\sin^2x\cos^2x}$. מ.ש.ל.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`לפונקציה נקודת קיצון אחת. מצאו את שיעור ה-$y$ שלה. ${ROUND}`,
      hints: [String.raw`$f'(x)=0$ כאשר $\sin^3x=\cos^3x$, כלומר $\sin x=\cos x$.`, String.raw`חלקו ב-$\cos x$ (שונה מאפס בתחום ההגדרה): $\tan x=1$.`, String.raw`$x=\dfrac{\pi}{4}$. הציבו ב-$f$ וקבעו את סוג הקיצון לפי סימן $\sin x-\cos x$.`],
      check: { kind: 'numeric', answer: 2.828427124746, tol: 0.006, verify: at(F11, "root('sin(x)^3-cos(x)^3', 0.2, 1.4)") },
      short: String.raw`$\sin^3x=\cos^3x\ \Rightarrow\ \tan x=1\ \Rightarrow\ x=\dfrac{\pi}{4}$ (מינימום); $f\!\left(\dfrac{\pi}{4}\right)=\sqrt2+\sqrt2=2\sqrt2\approx 2.83$.`,
      full: [
        String.raw`$f'(x)=0\ \Rightarrow\ \sin^3x=\cos^3x\ \Rightarrow\ \sin x=\cos x\ \Rightarrow\ \tan x=1$.`,
        String.raw`פתרון כללי: $x=\dfrac{\pi}{4}+\pi k$. בתחום $0<x<\pi$: רק $x=\dfrac{\pi}{4}$.`,
        String.raw`המכנה של $f'$ חיובי, ולכן הסימן נקבע לפי $\sin^3x-\cos^3x$. עבור $0<x<\dfrac{\pi}{4}$: $\sin x<\cos x$, הנגזרת שלילית. עבור $\dfrac{\pi}{4}<x<\dfrac{\pi}{2}$: $\sin x>\cos x$, הנגזרת חיובית.`,
        String.raw`לכן ב-$x=\dfrac{\pi}{4}$ יש מינימום מקומי.`,
        String.raw`$f\!\left(\dfrac{\pi}{4}\right)=\dfrac{1}{\sqrt2/2}+\dfrac{1}{\sqrt2/2}=\sqrt2+\sqrt2=2\sqrt2\approx 2.83$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך של גרף הפונקציה עם ציר ה-$x$. ${ROUND}`,
      hints: [String.raw`עברו למכנה משותף: $f(x)=\dfrac{\cos x+\sin x}{\sin x\cos x}$.`, String.raw`$\sin x+\cos x=0\ \Rightarrow\ \tan x=-1$.`],
      check: { kind: 'numeric', answer: 2.356194490192, tol: 0.006, verify: `root('${F11}', 2, 3)` },
      short: String.raw`$f(x)=\dfrac{\sin x+\cos x}{\sin x\cos x}=0\ \Rightarrow\ \tan x=-1\ \Rightarrow\ x=\dfrac{3\pi}{4}\approx 2.36$.`,
      full: [
        String.raw`$f(x)=\dfrac{1}{\sin x}+\dfrac{1}{\cos x}=\dfrac{\cos x+\sin x}{\sin x\cos x}$.`,
        String.raw`$f(x)=0\ \Rightarrow\ \sin x+\cos x=0\ \Rightarrow\ \sin x=-\cos x\ \Rightarrow\ \tan x=-1$.`,
        String.raw`פתרון כללי: $x=-\dfrac{\pi}{4}+\pi k$. בתחום $0<x<\pi$: $x=\dfrac{3\pi}{4}\approx 2.36$, והוא שייך לתחום ההגדרה.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וקבעו בעזרתה: כמה פתרונות יש למשוואה $f(x)=3$ בתחום $0<x<\pi$?`,
      hints: [String.raw`בתחום $\dfrac{\pi}{2}<x<\pi$ הנגזרת חיובית ($\sin x>0>\cos x$), והפונקציה עולה מ-$-\infty$ ל-$+\infty$.`, String.raw`בתחום $0<x<\dfrac{\pi}{2}$ הגרף בצורת $\cup$ עם מינימום בגובה $2\sqrt2\approx 2.83$. השוו ל-$3$.`],
      check: { kind: 'choice', options: [String.raw`פתרון אחד`, String.raw`שני פתרונות`, String.raw`שלושה פתרונות`, String.raw`ארבעה פתרונות`], correct: 2 },
      short: String.raw`$3>2\sqrt2$, לכן שני פתרונות בענף $0<x<\dfrac{\pi}{2}$; בענף $\dfrac{\pi}{2}<x<\pi$ הפונקציה עולה מ-$-\infty$ ל-$+\infty$: פתרון אחד. סך הכול שלושה.`,
      full: [
        String.raw`ענף שמאלי ($0<x<\dfrac{\pi}{2}$): יורד מ-$+\infty$ (ליד $x=0$) עד המינימום $\left(\dfrac{\pi}{4},2\sqrt2\right)$ ועולה ל-$+\infty$ (ליד $x=\dfrac{\pi}{2}$).`,
        String.raw`ענף ימני ($\dfrac{\pi}{2}<x<\pi$): כאן $\sin x>0$ ו-$\cos x<0$, לכן $\sin^3x-\cos^3x>0$ ו-$f'(x)>0$. הפונקציה עולה מ-$-\infty$ (ליד $x=\dfrac{\pi}{2}$), חותכת את ציר ה-$x$ ב-$x=\dfrac{3\pi}{4}$, ושואפת ל-$+\infty$ ליד $x=\pi$.`,
        String.raw`הישר $y=3$: מכיוון ש-$3>2\sqrt2\approx 2.83$, הוא חותך את הענף השמאלי פעמיים (פעם בירידה ופעם בעלייה).`,
        String.raw`את הענף הימני, שעולה ומקבל כל ערך ממשי, הוא חותך פעם אחת בדיוק.`,
        String.raw`סך הכול: שלושה פתרונות.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cit-12',
  level: 3,
  topicId: T,
  subtopicIds: [RULES, CUT, SEC, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=\sin^2x+a\sin x\cos x$ בתחום $0\le x\le\pi$ ($x$ ברדיאנים), $a$ פרמטר. ידוע כי גרף הפונקציה חותך את ציר ה-$x$ בנקודה שבה $x=\dfrac{2\pi}{3}$. בשרטוט מוצג גרף הפונקציה $y=\sin^2x$ בלבד.`,
  diagram: { kind: 'plot', xRange: [-0.3, 3.5], yRange: [-1, 2], functions: [{ expr: 'sin(x)^2', label: 'y=sin²x', domain: [0, PI], dashed: true }], points: [{ x: 2.0944, y: 0, label: '2π/3' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.3, 3.5],
    yRange: [-1, 2],
    functions: [{ expr: 'sin(x)^2+sqrt(3)*sin(x)*cos(x)', label: 'f', domain: [0, PI] }],
    points: [{ x: 0, y: 0 }, { x: 0.2618, y: 0.5, label: 'פיתול' }, { x: 1.0472, y: 1.5, label: 'max (π/3, 1.5)' }, { x: 1.8326, y: 0.5, label: 'פיתול' }, { x: 2.0944, y: 0 }, { x: 2.618, y: -0.5, label: 'min (5π/6, -0.5)' }, { x: PI, y: 0 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $a$. ${ROUND}`,
      hints: [String.raw`הנקודה $\left(\dfrac{2\pi}{3},0\right)$ על הגרף: $f\!\left(\dfrac{2\pi}{3}\right)=0$.`, String.raw`$\sin\dfrac{2\pi}{3}=\dfrac{\sqrt3}{2}$, $\cos\dfrac{2\pi}{3}=-\dfrac12$.`],
      check: { kind: 'numeric', answer: 1.732050807569, tol: 0.006, verify: A12 },
      short: String.raw`$\dfrac34+a\cdot\dfrac{\sqrt3}{2}\cdot\left(-\dfrac12\right)=0\ \Rightarrow\ a=\sqrt3\approx 1.73$.`,
      full: [
        String.raw`$f\!\left(\dfrac{2\pi}{3}\right)=\left(\dfrac{\sqrt3}{2}\right)^2+a\cdot\dfrac{\sqrt3}{2}\cdot\left(-\dfrac12\right)=\dfrac34-\dfrac{\sqrt3}{4}a$.`,
        String.raw`$\dfrac34-\dfrac{\sqrt3}{4}a=0\ \Rightarrow\ a=\dfrac{3}{\sqrt3}=\sqrt3$.`,
        String.raw`הפונקציה: $f(x)=\sin^2x+\sqrt3\sin x\cos x$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הציבו את ערך $a$ שמצאתם, והוכיחו כי $f'(x)=\sin 2x+\sqrt3\cos 2x$.`,
      hints: [String.raw`$(\sin^2x)'=2\sin x\cos x$, ואת $\sin x\cos x$ גוזרים לפי כלל המכפלה.`, String.raw`זהויות: $2\sin x\cos x=\sin 2x$, $\cos^2x-\sin^2x=\cos 2x$.`],
      check: { kind: 'self' },
      short: String.raw`$f'(x)=2\sin x\cos x+\sqrt3(\cos^2x-\sin^2x)=\sin 2x+\sqrt3\cos 2x$.`,
      full: [
        String.raw`$(\sin^2x)'=2\sin x\cos x=\sin 2x$.`,
        String.raw`$(\sin x\cos x)'=\cos x\cdot\cos x+\sin x\cdot(-\sin x)=\cos^2x-\sin^2x=\cos 2x$.`,
        String.raw`לכן $f'(x)=\sin 2x+\sqrt3\cos 2x$. מ.ש.ל.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המקסימום הפנימית של הפונקציה. ${ROUND}`,
      hints: [String.raw`$\sin 2x+\sqrt3\cos 2x=0$. חלקו ב-$\cos 2x$ (הסבירו מדוע מותר) וקבלו משוואה ב-$\tan 2x$.`, String.raw`$\tan 2x=-\sqrt3$, כאשר $0\le 2x\le 2\pi$.`, String.raw`$2x=\dfrac{2\pi}{3}$ או $2x=\dfrac{5\pi}{3}$. בדקו את סימן $f'$ ב-$x=0$, ב-$x=\dfrac{\pi}{2}$ וב-$x=\pi$.`],
      check: { kind: 'numeric', answer: 1.047197551197, tol: 0.006, verify: `root('${D12}', 0.5, 1.5)` },
      short: String.raw`$\tan 2x=-\sqrt3\ \Rightarrow\ x=\dfrac{\pi}{3},\ \dfrac{5\pi}{6}$; סימני $f'$: $+,-,+$, לכן המקסימום ב-$x=\dfrac{\pi}{3}\approx 1.05$.`,
      full: [
        String.raw`$f'(x)=0\ \Rightarrow\ \sin 2x=-\sqrt3\cos 2x$. אם $\cos 2x=0$ אז $\sin 2x=\pm1\ne 0$ והמשוואה אינה מתקיימת, לכן מותר לחלק ב-$\cos 2x$: $\tan 2x=-\sqrt3$.`,
        String.raw`$2x=-\dfrac{\pi}{3}+\pi k\ \Rightarrow\ x=-\dfrac{\pi}{6}+\dfrac{\pi}{2}k$. בתחום $0\le x\le\pi$: $x=\dfrac{\pi}{3}$ ($k=1$) ו-$x=\dfrac{5\pi}{6}$ ($k=2$).`,
        String.raw`סימן הנגזרת: $f'(0)=\sqrt3>0$; $f'\!\left(\dfrac{\pi}{2}\right)=\sin\pi+\sqrt3\cos\pi=-\sqrt3<0$; $f'(\pi)=\sqrt3>0$.`,
        String.raw`עלייה עד $\dfrac{\pi}{3}$, ירידה עד $\dfrac{5\pi}{6}$, ועלייה אחריה. המקסימום ב-$x=\dfrac{\pi}{3}\approx 1.05$, וערכו $f\!\left(\dfrac{\pi}{3}\right)=\dfrac34+\sqrt3\cdot\dfrac{\sqrt3}{2}\cdot\dfrac12=\dfrac32$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את הערך הקטן ביותר של הפונקציה בתחום הנתון (המינימום המוחלט).`,
      hints: [String.raw`המינימום הפנימי ב-$x=\dfrac{5\pi}{6}$. חשבו את ערכו והשוו לערכים בקצות התחום.`, String.raw`$\sin\dfrac{5\pi}{6}=\dfrac12$, $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt3}{2}$.`],
      check: { kind: 'numeric', answer: -0.5, verify: `min(${at(F12, '0')}, ${at(F12, 'pi')}, ${at(F12, `root('${D12}', 2, 3)`)})` },
      short: String.raw`$f\!\left(\dfrac{5\pi}{6}\right)=\dfrac14+\sqrt3\cdot\dfrac12\cdot\left(-\dfrac{\sqrt3}{2}\right)=\dfrac14-\dfrac34=-\dfrac12$; בקצוות $f(0)=f(\pi)=0$. המינימום המוחלט: $-\dfrac12$.`,
      full: [
        String.raw`$f\!\left(\dfrac{5\pi}{6}\right)=\left(\dfrac12\right)^2+\sqrt3\cdot\dfrac12\cdot\left(-\dfrac{\sqrt3}{2}\right)=\dfrac14-\dfrac34=-\dfrac12$.`,
        String.raw`קצות התחום: $f(0)=0$, $f(\pi)=0$.`,
        String.raw`הערך הקטן ביותר: $-\dfrac12$, בנקודה $\left(\dfrac{5\pi}{6},-\dfrac12\right)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`לפונקציה שתי נקודות פיתול בתחום. מצאו את שיעור ה-$x$ של השמאלית מביניהן. ${ROUND}`,
      hints: [String.raw`$f''(x)=2\cos 2x-2\sqrt3\sin 2x$.`, String.raw`$f''(x)=0\ \Rightarrow\ \tan 2x=\dfrac{1}{\sqrt3}$, כאשר $0\le 2x\le 2\pi$.`],
      check: { kind: 'numeric', answer: 0.2617993877991, tol: 0.006, verify: `root('2*cos(2*x)-2*${A12}*sin(2*x)', 0, 1)` },
      short: String.raw`$f''(x)=2\cos 2x-2\sqrt3\sin 2x=0\ \Rightarrow\ \tan 2x=\dfrac{1}{\sqrt3}\ \Rightarrow\ x=\dfrac{\pi}{12},\ \dfrac{7\pi}{12}$; השמאלית: $x=\dfrac{\pi}{12}\approx 0.26$.`,
      full: [
        String.raw`$f''(x)=2\cos 2x-2\sqrt3\sin 2x$.`,
        String.raw`$f''(x)=0\ \Rightarrow\ \cos 2x=\sqrt3\sin 2x\ \Rightarrow\ \tan 2x=\dfrac{1}{\sqrt3}$.`,
        String.raw`$2x=\dfrac{\pi}{6}+\pi k\ \Rightarrow\ x=\dfrac{\pi}{12}+\dfrac{\pi}{2}k$. בתחום: $x=\dfrac{\pi}{12}$ ו-$x=\dfrac{7\pi}{12}$.`,
        String.raw`סימן $f''$: $f''(0)=2>0$ ($\cup$); $f''\!\left(\dfrac{\pi}{4}\right)=-2\sqrt3<0$ ($\cap$); $f''\!\left(\dfrac{3\pi}{4}\right)=2\sqrt3>0$ ($\cup$). הקעירות מתחלפת בשתי הנקודות, ולכן שתיהן נקודות פיתול.`,
        String.raw`נקודת הפיתול השמאלית: $x=\dfrac{\pi}{12}\approx 0.26$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וקבעו בעזרתה: עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ בדיוק שני פתרונות בתחום $0\le x\le\pi$?`,
      hints: [String.raw`נקודות לסקיצה: $(0,0)$, מקסימום $\left(\dfrac{\pi}{3},\dfrac32\right)$, חיתוך $\left(\dfrac{2\pi}{3},0\right)$, מינימום $\left(\dfrac{5\pi}{6},-\dfrac12\right)$, $(\pi,0)$.`, String.raw`בדקו בנפרד את $k=0$: כמה נקודות על הגרף נמצאות בגובה אפס?`],
      check: {
        kind: 'choice',
        options: [String.raw`$-\dfrac12<k<\dfrac32$`, String.raw`$0<k<\dfrac32$ בלבד`, String.raw`$-\dfrac12\le k\le\dfrac32$`, String.raw`$-\dfrac12<k<0$ או $0<k<\dfrac32$`],
        correct: 3,
      },
      short: String.raw`עבור $0<k<\dfrac32$ שני חיתוכים (משני צדי המקסימום), עבור $-\dfrac12<k<0$ שני חיתוכים (משני צדי המינימום), ועבור $k=0$ שלושה ($x=0,\dfrac{2\pi}{3},\pi$). תשובה: $-\dfrac12<k<0$ או $0<k<\dfrac32$.`,
      full: [
        String.raw`סקיצה: הגרף עולה מ-$(0,0)$ למקסימום $\left(\dfrac{\pi}{3},\dfrac32\right)$, יורד דרך $\left(\dfrac{2\pi}{3},0\right)$ למינימום $\left(\dfrac{5\pi}{6},-\dfrac12\right)$, ועולה עד $(\pi,0)$.`,
        String.raw`עבור $0<k<\dfrac32$: הישר $y=k$ חותך את ענף העלייה הראשון ואת ענף הירידה. הענף האחרון מגיע רק עד גובה $0$. שני פתרונות.`,
        String.raw`עבור $-\dfrac12<k<0$: הישר חותך את ענף הירידה (מתחת לציר) ואת ענף העלייה האחרון. שני פתרונות.`,
        String.raw`עבור $k=0$: $\sin x(\sin x+\sqrt3\cos x)=0$, כלומר $x=0$, $x=\pi$ או $\tan x=-\sqrt3\Rightarrow x=\dfrac{2\pi}{3}$. שלושה פתרונות.`,
        String.raw`עבור $k=\dfrac32$ או $k=-\dfrac12$ פתרון אחד, ומחוץ לתחום $\left[-\dfrac12,\dfrac32\right]$ אין פתרונות.`,
        String.raw`לכן בדיוק שני פתרונות כאשר $-\dfrac12<k<0$ או $0<k<\dfrac32$.`,
      ],
    },
  ],
};

export const calcInvestigateTrig: ExerciseSet = {
  id: 'calc-investigate-trig',
  questionnaire: '35581',
  title: 'חקירת פונקציה טריגונומטרית',
  topicIds: ['differential-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
