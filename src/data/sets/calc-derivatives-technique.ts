import type { Exercise, ExerciseSet } from './types';

/**
 * סט: טכניקת גזירה (שאלון 35581).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות רב-סעיפיות בסגנון בגרות. זוויות ברדיאנים.
 */

const T = 'differential-calculus';
const RULES = ['diff-rules'];
const ROUND = 'אפשר להקליד ביטוי מדויק או לעגל לשתי ספרות אחרי הנקודה.';

/* verify: values recomputed from the givens */
/** e9: the system 3a+2b=0, 27a+6b=36 (from f'(1)=-12, f'(3)=24), solved by Cramer's rule. */
const A9 = '(det([[-12+12, 2], [24+12, 6]]) / det([[3, 2], [27, 6]]))';
const B9 = '(det([[3, -12+12], [27, 24+12]]) / det([[3, 2], [27, 6]]))';
const D9 = '6*x^2-6*x-12';
const R10 = "root('(2*x*(x-1)-(x^2+3))/(x-1)^2', 1.5, 8)";
const R11 = "root('sqrt(8-x^2)-x^2/sqrt(8-x^2)', 0.5, 2.7)";
const R12 = "root('(cos(x)*(2+cos(x))+sin(x)^2)/(2+cos(x))^2', 0.1, 3)";

const e1: Exercise = {
  id: 'cdt-1',
  level: 1,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=2x^4-5x^3+3x-7$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-1.5, 3.2], yRange: [-14, 10], functions: [{ expr: '2*x^4-5*x^3+3*x-7', label: 'f' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $f'(2)$.`,
      hints: [String.raw`גוזרים כל איבר בנפרד לפי הכלל $(x^k)'=k\cdot x^{k-1}$. נגזרת של מספר קבוע היא $0$.`, String.raw`$f'(x)=8x^3-15x^2+3$. הציבו $x=2$.`],
      check: { kind: 'numeric', answer: 7, verify: "deriv('2*x^4-5*x^3+3*x-7', 2)" },
      short: String.raw`$f'(x)=8x^3-15x^2+3$, ולכן $f'(2)=64-60+3=7$.`,
      full: [
        String.raw`גוזרים איבר-איבר: $(2x^4)'=8x^3$, $(5x^3)'=15x^2$, $(3x)'=3$, $(7)'=0$.`,
        String.raw`$f'(x)=8x^3-15x^2+3$.`,
        String.raw`$f'(2)=8\cdot 8-15\cdot 4+3=64-60+3=7$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cdt-2',
  level: 1,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=8\sqrt{x}-x$, המוגדרת עבור $x\ge 0$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-1, 12], functions: [{ expr: '8*sqrt(x)-x', label: 'f', domain: [0, 12] }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $f'(4)$.`,
      hints: [String.raw`הנגזרת של $\sqrt{x}$ היא $\dfrac{1}{2\sqrt{x}}$.`, String.raw`$f'(x)=\dfrac{8}{2\sqrt{x}}-1=\dfrac{4}{\sqrt{x}}-1$. הציבו $x=4$.`],
      check: { kind: 'numeric', answer: 1, verify: "deriv('8*sqrt(x)-x', 4)" },
      short: String.raw`$f'(x)=\dfrac{4}{\sqrt{x}}-1$, ולכן $f'(4)=\dfrac{4}{2}-1=1$.`,
      full: [
        String.raw`$(\sqrt{x})'=\dfrac{1}{2\sqrt{x}}$, ולכן $(8\sqrt{x})'=\dfrac{8}{2\sqrt{x}}=\dfrac{4}{\sqrt{x}}$.`,
        String.raw`$f'(x)=\dfrac{4}{\sqrt{x}}-1$ (עבור $x>0$).`,
        String.raw`$f'(4)=\dfrac{4}{\sqrt{4}}-1=2-1=1$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cdt-3',
  level: 1,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=3\sin x-2\cos x+x$ ($x$ ברדיאנים; ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-4, 7], functions: [{ expr: '3*sin(x)-2*cos(x)+x', label: 'f' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי הנגזרת $f'(x)$?`,
      hints: [String.raw`$(\sin x)'=\cos x$ ו-$(\cos x)'=-\sin x$.`, String.raw`שימו לב לסימן: $(-2\cos x)'=-2\cdot(-\sin x)$.`],
      check: { kind: 'choice', options: [String.raw`$3\cos x-2\sin x+1$`, String.raw`$3\cos x+2\sin x+1$`, String.raw`$-3\cos x+2\sin x+1$`, String.raw`$3\cos x+2\sin x$`], correct: 1 },
      short: String.raw`$(\sin x)'=\cos x$, $(\cos x)'=-\sin x$, $(x)'=1$, ולכן $f'(x)=3\cos x+2\sin x+1$.`,
      full: [
        String.raw`$(3\sin x)'=3\cos x$.`,
        String.raw`$(-2\cos x)'=-2\cdot(-\sin x)=2\sin x$.`,
        String.raw`$(x)'=1$.`,
        String.raw`$f'(x)=3\cos x+2\sin x+1$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cdt-4',
  level: 1,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=x^3+\dfrac{8}{x}$, המוגדרת עבור $x\ne 0$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-3.2, 3.2], yRange: [-30, 30], functions: [{ expr: 'x^3+8/x', label: 'f', domain: [-3.2, -0.05] }, { expr: 'x^3+8/x', domain: [0.05, 3.2] }], asymptotes: [{ x: 0 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי הנגזרת $f'(x)$?`,
      hints: [String.raw`כתבו $\dfrac{8}{x}=8x^{-1}$ וגזרו לפי הכלל $(x^k)'=k\cdot x^{k-1}$.`, String.raw`$(8x^{-1})'=-8x^{-2}$.`],
      check: { kind: 'choice', options: [String.raw`$3x^2+\dfrac{8}{x^2}$`, String.raw`$3x^2-\dfrac{8}{x}$`, String.raw`$3x^2-\dfrac{8}{x^2}$`, String.raw`$3x^2+8$`], correct: 2 },
      short: String.raw`$\dfrac{8}{x}=8x^{-1}$, ונגזרתו $-8x^{-2}$; לכן $f'(x)=3x^2-\dfrac{8}{x^2}$.`,
      full: [
        String.raw`$(x^3)'=3x^2$.`,
        String.raw`$\dfrac{8}{x}=8x^{-1}$, ולכן $\left(\dfrac{8}{x}\right)'=8\cdot(-1)\cdot x^{-2}=-\dfrac{8}{x^2}$.`,
        String.raw`$f'(x)=3x^2-\dfrac{8}{x^2}$ (עבור $x\ne 0$).`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cdt-5',
  level: 2,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונות הפונקציות $f(x)=(x^2+1)(3x-2)$ ו-$g(x)=(2x-3)\sqrt{x}$ (ראו שרטוט). גזרו את שתיהן בעזרת כלל המכפלה: $(u\cdot v)'=u'\cdot v+u\cdot v'$.`,
  diagram: { kind: 'plot', xRange: [-1.5, 5], yRange: [-9, 12], functions: [{ expr: '(x^2+1)*(3*x-2)', label: 'f' }, { expr: '(2*x-3)*sqrt(x)', label: 'g', domain: [0, 5] }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי הנגזרת $f'(x)$?`,
      hints: [String.raw`סמנו $u=x^2+1$ ו-$v=3x-2$. אז $u'=2x$ ו-$v'=3$.`, String.raw`$f'(x)=2x(3x-2)+(x^2+1)\cdot 3$. פתחו סוגריים וכנסו איברים דומים.`],
      check: { kind: 'choice', options: [String.raw`$6x$`, String.raw`$3x^2-4x-3$`, String.raw`$7x^2-4x+1$`, String.raw`$9x^2-4x+3$`], correct: 3 },
      short: String.raw`$f'(x)=2x(3x-2)+3(x^2+1)=9x^2-4x+3$.`,
      full: [
        String.raw`$u=x^2+1$, $u'=2x$; $v=3x-2$, $v'=3$.`,
        String.raw`$f'(x)=u'v+uv'=2x(3x-2)+(x^2+1)\cdot 3$.`,
        String.raw`$f'(x)=6x^2-4x+3x^2+3=9x^2-4x+3$.`,
        String.raw`בדיקה: $f(x)=3x^3-2x^2+3x-2$, ונגזרת איבר-איבר נותנת אותה תוצאה. שימו לב: הנגזרת של מכפלה אינה מכפלת הנגזרות ($2x\cdot 3=6x$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $f'(-1)$.`,
      hints: [String.raw`הציבו $x=-1$ בנגזרת שמצאתם בסעיף א. שימו לב לסימנים.`],
      check: { kind: 'numeric', answer: 16, verify: "deriv('(x^2+1)*(3*x-2)', -1)" },
      short: String.raw`$f'(-1)=9\cdot 1-4\cdot(-1)+3=16$.`,
      full: [String.raw`$f'(x)=9x^2-4x+3$.`, String.raw`$f'(-1)=9\cdot(-1)^2-4\cdot(-1)+3=9+4+3=16$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $g'(4)$.`,
      hints: [String.raw`סמנו $u=2x-3$ ו-$v=\sqrt{x}$. אז $u'=2$ ו-$v'=\dfrac{1}{2\sqrt{x}}$.`, String.raw`$g'(x)=2\sqrt{x}+\dfrac{2x-3}{2\sqrt{x}}$. הציבו $x=4$.`],
      check: { kind: 'numeric', answer: 5.25, verify: "deriv('(2*x-3)*sqrt(x)', 4)" },
      short: String.raw`$g'(x)=2\sqrt{x}+\dfrac{2x-3}{2\sqrt{x}}$, ולכן $g'(4)=4+\dfrac{5}{4}=5.25$.`,
      full: [
        String.raw`$u=2x-3$, $u'=2$; $v=\sqrt{x}$, $v'=\dfrac{1}{2\sqrt{x}}$.`,
        String.raw`$g'(x)=u'v+uv'=2\sqrt{x}+\dfrac{2x-3}{2\sqrt{x}}$.`,
        String.raw`$g'(4)=2\cdot 2+\dfrac{8-3}{2\cdot 2}=4+\dfrac{5}{4}=5.25$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cdt-6',
  level: 2,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{2x-1}{x+3}$, המוגדרת עבור $x\ne -3$ (ראו שרטוט). גזרו אותה בעזרת כלל המנה: $\left(\dfrac{u}{v}\right)'=\dfrac{u'\cdot v-u\cdot v'}{v^2}$.`,
  diagram: { kind: 'plot', xRange: [-10, 6], yRange: [-8, 12], functions: [{ expr: '(2*x-1)/(x+3)', label: 'f', domain: [-10, -3.05] }, { expr: '(2*x-1)/(x+3)', domain: [-2.95, 6] }], asymptotes: [{ x: -3 }, { y: 2 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי הנגזרת $f'(x)$?`,
      hints: [String.raw`סמנו $u=2x-1$ ו-$v=x+3$. אז $u'=2$ ו-$v'=1$.`, String.raw`המונה של הנגזרת הוא $2(x+3)-(2x-1)\cdot 1$. שימו לב לסימן המינוס לפני הסוגריים.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac{7}{(x+3)^2}$`, String.raw`$-\dfrac{7}{(x+3)^2}$`, String.raw`$\dfrac{4x+5}{(x+3)^2}$`, String.raw`$2$`], correct: 0 },
      short: String.raw`$f'(x)=\dfrac{2(x+3)-(2x-1)}{(x+3)^2}=\dfrac{7}{(x+3)^2}$.`,
      full: [
        String.raw`$u=2x-1$, $u'=2$; $v=x+3$, $v'=1$.`,
        String.raw`$f'(x)=\dfrac{u'v-uv'}{v^2}=\dfrac{2(x+3)-(2x-1)\cdot 1}{(x+3)^2}$.`,
        String.raw`המונה: $2x+6-2x+1=7$.`,
        String.raw`$f'(x)=\dfrac{7}{(x+3)^2}$ (עבור $x\ne -3$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $f'(4)$. (${ROUND})`,
      hints: [String.raw`הציבו $x=4$ בנגזרת שמצאתם בסעיף א.`],
      check: { kind: 'numeric', answer: 0.142857143, tol: 0.005, verify: "deriv('(2*x-1)/(x+3)', 4)" },
      short: String.raw`$f'(4)=\dfrac{7}{7^2}=\dfrac{1}{7}\approx 0.14$.`,
      full: [String.raw`$f'(x)=\dfrac{7}{(x+3)^2}$.`, String.raw`$f'(4)=\dfrac{7}{(4+3)^2}=\dfrac{7}{49}=\dfrac{1}{7}\approx 0.14$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $x$ בתחום $x>-3$ שעבורו $f'(x)=7$.`,
      hints: [String.raw`פתרו את המשוואה $\dfrac{7}{(x+3)^2}=7$.`, String.raw`$(x+3)^2=1$, ולכן $x+3=1$ או $x+3=-1$. בחרו את הפתרון שבתחום.`],
      check: { kind: 'numeric', answer: -2, verify: "root('(2*(x+3)-(2*x-1))/(x+3)^2-7', -2.9, 5)" },
      short: String.raw`$\dfrac{7}{(x+3)^2}=7\ \Rightarrow\ (x+3)^2=1\ \Rightarrow\ x=-2$ או $x=-4$; בתחום $x>-3$: $x=-2$.`,
      full: [
        String.raw`$\dfrac{7}{(x+3)^2}=7\ \Rightarrow\ (x+3)^2=1$.`,
        String.raw`$x+3=1\ \Rightarrow\ x=-2$, או $x+3=-1\ \Rightarrow\ x=-4$.`,
        String.raw`בתחום $x>-3$ נמצא רק $x=-2$.`,
        String.raw`בדיקה: $f'(-2)=\dfrac{7}{1^2}=7$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cdt-7',
  level: 2,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונות שלוש פונקציות מורכבות (ראו שרטוט): $f(x)=(3x-5)^4$, $\;g(x)=\sqrt{6x+1}$, $\;h(x)=\dfrac{1}{(2x-1)^3}$. גזרו אותן בעזרת כלל ההרכבה (כלל השרשרת): גוזרים את הפונקציה החיצונית וכופלים בנגזרת הפונקציה הפנימית.`,
  diagram: { kind: 'plot', xRange: [-1, 5], yRange: [-5, 7], functions: [{ expr: '(3*x-5)^4', label: 'f', domain: [1.1, 2.25] }, { expr: 'sqrt(6*x+1)', label: 'g', domain: [-0.1666, 5] }, { expr: '1/(2*x-1)^3', label: 'h', domain: [-1, 0.2] }, { expr: '1/(2*x-1)^3', domain: [0.78, 5] }], asymptotes: [{ x: 0.5 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $f'(2)$.`,
      hints: [String.raw`הפונקציה הפנימית היא $3x-5$, ונגזרתה $3$.`, String.raw`$f'(x)=4(3x-5)^3\cdot 3=12(3x-5)^3$.`],
      check: { kind: 'numeric', answer: 12, verify: "deriv('(3*x-5)^4', 2)" },
      short: String.raw`$f'(x)=4(3x-5)^3\cdot 3=12(3x-5)^3$, ולכן $f'(2)=12\cdot 1^3=12$.`,
      full: [
        String.raw`חיצונית: $(\ )^4$, ונגזרתה $4(\ )^3$. פנימית: $3x-5$, ונגזרתה $3$.`,
        String.raw`$f'(x)=4(3x-5)^3\cdot 3=12(3x-5)^3$.`,
        String.raw`$f'(2)=12\cdot(6-5)^3=12$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $g'(4)$.`,
      hints: [String.raw`$\left(\sqrt{u}\right)'=\dfrac{u'}{2\sqrt{u}}$, וכאן $u=6x+1$.`, String.raw`$g'(x)=\dfrac{6}{2\sqrt{6x+1}}=\dfrac{3}{\sqrt{6x+1}}$.`],
      check: { kind: 'numeric', answer: 0.6, verify: "deriv('sqrt(6*x+1)', 4)" },
      short: String.raw`$g'(x)=\dfrac{6}{2\sqrt{6x+1}}=\dfrac{3}{\sqrt{6x+1}}$, ולכן $g'(4)=\dfrac{3}{5}=0.6$.`,
      full: [
        String.raw`חיצונית: שורש ריבועי, ונגזרתה $\dfrac{1}{2\sqrt{\ }}$. פנימית: $6x+1$, ונגזרתה $6$.`,
        String.raw`$g'(x)=\dfrac{1}{2\sqrt{6x+1}}\cdot 6=\dfrac{3}{\sqrt{6x+1}}$.`,
        String.raw`$g'(4)=\dfrac{3}{\sqrt{25}}=\dfrac{3}{5}=0.6$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהי הנגזרת $h'(x)$?`,
      hints: [String.raw`כתבו $h(x)=(2x-1)^{-3}$ וגזרו כמו חזקה של פונקציה פנימית.`, String.raw`$h'(x)=-3(2x-1)^{-4}\cdot 2$.`],
      check: { kind: 'choice', options: [String.raw`$-\dfrac{3}{(2x-1)^4}$`, String.raw`$-\dfrac{6}{(2x-1)^2}$`, String.raw`$-\dfrac{6}{(2x-1)^4}$`, String.raw`$\dfrac{6}{(2x-1)^4}$`], correct: 2 },
      short: String.raw`$h(x)=(2x-1)^{-3}$, ולכן $h'(x)=-3(2x-1)^{-4}\cdot 2=-\dfrac{6}{(2x-1)^4}$.`,
      full: [
        String.raw`$h(x)=(2x-1)^{-3}$.`,
        String.raw`חיצונית: $(\ )^{-3}$, ונגזרתה $-3(\ )^{-4}$. פנימית: $2x-1$, ונגזרתה $2$.`,
        String.raw`$h'(x)=-3(2x-1)^{-4}\cdot 2=-\dfrac{6}{(2x-1)^4}$ (עבור $x\ne\dfrac12$).`,
        String.raw`טעות נפוצה: לשכוח לכפול בנגזרת הפנימית ($2$), או להוריד את המעריך ל-$2$ במקום ל-$4$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cdt-8',
  level: 2,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונות שלוש פונקציות טריגונומטריות ($x$ ברדיאנים; ראו שרטוט): $f(x)=x\cos x$, $\;g(x)=\sin^2 x$, $\;h(x)=\sin 3x$.`,
  diagram: { kind: 'plot', xRange: [-0.5, 6.5], yRange: [-4, 6.5], functions: [{ expr: 'x*cos(x)', label: 'f' }, { expr: 'sin(x)^2', label: 'g' }, { expr: 'sin(3*x)', label: 'h', dashed: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי הנגזרת $f'(x)$?`,
      hints: [String.raw`זו מכפלה: $u=x$, $v=\cos x$.`, String.raw`$u'=1$ ו-$v'=-\sin x$, ולכן $f'(x)=1\cdot\cos x+x\cdot(-\sin x)$.`],
      check: { kind: 'choice', options: [String.raw`$-\sin x$`, String.raw`$\cos x-x\sin x$`, String.raw`$\cos x+x\sin x$`, String.raw`$-x\sin x$`], correct: 1 },
      short: String.raw`כלל המכפלה: $f'(x)=1\cdot\cos x+x\cdot(-\sin x)=\cos x-x\sin x$.`,
      full: [
        String.raw`$u=x$, $u'=1$; $v=\cos x$, $v'=-\sin x$.`,
        String.raw`$f'(x)=u'v+uv'=\cos x+x\cdot(-\sin x)$.`,
        String.raw`$f'(x)=\cos x-x\sin x$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $g'\left(\dfrac{\pi}{4}\right)$.`,
      hints: [String.raw`$\sin^2x=(\sin x)^2$: החיצונית היא העלאה בריבוע, והפנימית היא $\sin x$.`, String.raw`$g'(x)=2\sin x\cos x$.`],
      check: { kind: 'numeric', answer: 1, verify: "deriv('sin(x)^2', pi/4)" },
      short: String.raw`$g'(x)=2\sin x\cos x=\sin 2x$, ולכן $g'\left(\dfrac{\pi}{4}\right)=\sin\dfrac{\pi}{2}=1$.`,
      full: [
        String.raw`$g(x)=(\sin x)^2$. חיצונית: $(\ )^2$, ונגזרתה $2(\ )$. פנימית: $\sin x$, ונגזרתה $\cos x$.`,
        String.raw`$g'(x)=2\sin x\cdot\cos x$ (וזה שווה ל-$\sin 2x$).`,
        String.raw`$g'\left(\dfrac{\pi}{4}\right)=2\cdot\dfrac{\sqrt2}{2}\cdot\dfrac{\sqrt2}{2}=1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $h'\left(\dfrac{\pi}{9}\right)$.`,
      hints: [String.raw`הפונקציה הפנימית היא $3x$, ונגזרתה $3$.`, String.raw`$h'(x)=3\cos 3x$.`],
      check: { kind: 'numeric', answer: 1.5, verify: "deriv('sin(3*x)', pi/9)" },
      short: String.raw`$h'(x)=3\cos 3x$, ולכן $h'\left(\dfrac{\pi}{9}\right)=3\cos\dfrac{\pi}{3}=1.5$.`,
      full: [
        String.raw`חיצונית: $\sin(\ )$, ונגזרתה $\cos(\ )$. פנימית: $3x$, ונגזרתה $3$.`,
        String.raw`$h'(x)=\cos 3x\cdot 3=3\cos 3x$.`,
        String.raw`$h'\left(\dfrac{\pi}{9}\right)=3\cos\dfrac{\pi}{3}=3\cdot\dfrac12=1.5$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cdt-9',
  level: 3,
  topicId: T,
  subtopicIds: ['diff-rules', 'diff-second-derivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=ax^3+bx^2-12x+1$, כאשר $a$ ו-$b$ פרמטרים. נתון: $f'(1)=-12$ ו-$f'(3)=24$. בשרטוט מסומנות שתי הנקודות הנתונות שעל גרף פונקציית הנגזרת $f'(x)$.`,
  diagram: { kind: 'plot', xRange: [-2.5, 4.5], yRange: [-20, 30], functions: [], points: [{ x: 1, y: -12, label: '(1, -12)' }, { x: 3, y: 24, label: '(3, 24)' }] },
  solutionDiagram: { kind: 'plot', xRange: [-2.5, 4.5], yRange: [-20, 30], functions: [{ expr: '6*x^2-6*x-12', label: "f'" }], points: [{ x: 1, y: -12 }, { x: 3, y: 24 }, { x: -1, y: 0, label: '-1' }, { x: 2, y: 0, label: '2' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את $f'(x)$ באמצעות $a$ ו-$b$.`,
      hints: [String.raw`$a$ ו-$b$ הם מספרים קבועים: גוזרים לפי $x$ בלבד.`, String.raw`$(ax^3)'=3ax^2$ ו-$(bx^2)'=2bx$.`],
      check: { kind: 'choice', options: [String.raw`$f'(x)=3ax^2+2bx-12$`, String.raw`$f'(x)=3ax^2+2bx-12x$`, String.raw`$f'(x)=ax^2+bx-12$`, String.raw`$f'(x)=3x^2+2x-12$`], correct: 0 },
      short: String.raw`גוזרים איבר-איבר, והפרמטרים הם מקדמים קבועים: $f'(x)=3ax^2+2bx-12$.`,
      full: [
        String.raw`$(ax^3)'=3ax^2$, $(bx^2)'=2bx$, $(-12x)'=-12$, $(1)'=0$.`,
        String.raw`$f'(x)=3ax^2+2bx-12$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`הציבו $x=1$ ו-$x=3$ ב-$f'(x)$ וקבלו שתי משוואות בשני נעלמים.`, String.raw`$3a+2b-12=-12$ וגם $27a+6b-12=24$.`, String.raw`מהמשוואה הראשונה $2b=-3a$. הציבו בשנייה.`],
      check: { kind: 'numeric', answer: 2, verify: A9 },
      short: String.raw`$3a+2b=0$ ו-$27a+6b=36$; הצבת $6b=-9a$ נותנת $18a=36$, כלומר $a=2$.`,
      full: [
        String.raw`$f'(1)=3a+2b-12=-12\ \Rightarrow\ 3a+2b=0$.`,
        String.raw`$f'(3)=27a+6b-12=24\ \Rightarrow\ 27a+6b=36$.`,
        String.raw`מהמשוואה הראשונה $2b=-3a$, ולכן $6b=-9a$.`,
        String.raw`$27a-9a=36\ \Rightarrow\ 18a=36\ \Rightarrow\ a=2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $b$.`,
      hints: [String.raw`הציבו את $a$ שמצאתם במשוואה $3a+2b=0$.`],
      check: { kind: 'numeric', answer: -3, verify: B9 },
      short: String.raw`$3\cdot 2+2b=0\ \Rightarrow\ b=-3$.`,
      full: [
        String.raw`$3a+2b=0$ ו-$a=2$: $6+2b=0\ \Rightarrow\ b=-3$.`,
        String.raw`בדיקה במשוואה השנייה: $27\cdot 2+6\cdot(-3)=54-18=36$.`,
        String.raw`לכן $f(x)=2x^3-3x^2-12x+1$ ו-$f'(x)=6x^2-6x-12$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הנגזרת $f'(x)$ מתאפסת בשתי נקודות. מצאו את שיעור ה-$x$ של הגדולה מביניהן.`,
      hints: [String.raw`פתרו את המשוואה $6x^2-6x-12=0$.`, String.raw`חלקו ב-$6$: $x^2-x-2=0$.`],
      check: { kind: 'numeric', answer: 2, verify: `root('3*${A9}*x^2+2*${B9}*x-12', 0, 5)` },
      short: String.raw`$6x^2-6x-12=0\ \Rightarrow\ x^2-x-2=0\ \Rightarrow\ (x-2)(x+1)=0$; הגדול: $x=2$.`,
      full: [
        String.raw`$f'(x)=6x^2-6x-12=0$. מחלקים ב-$6$: $x^2-x-2=0$.`,
        String.raw`$(x-2)(x+1)=0\ \Rightarrow\ x=2$ או $x=-1$.`,
        String.raw`הגדול מבין השניים: $x=2$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את ערך הנגזרת השנייה $f''(x)$ בנקודה הקטנה מבין שתי הנקודות שמצאתם בסעיף ד.`,
      hints: [String.raw`הנגזרת השנייה היא הנגזרת של $f'(x)$.`, String.raw`$f''(x)=12x-6$. הציבו $x=-1$.`],
      check: { kind: 'numeric', answer: -18, verify: `deriv('${D9}', root('${D9}', -5, 0))` },
      short: String.raw`$f''(x)=12x-6$, ולכן $f''(-1)=-12-6=-18$.`,
      full: [
        String.raw`$f'(x)=6x^2-6x-12$, ולכן $f''(x)=12x-6$.`,
        String.raw`הנקודה הקטנה היא $x=-1$: $f''(-1)=12\cdot(-1)-6=-18$.`,
        String.raw`הערה: $f'(-1)=0$ ו-$f''(-1)<0$, ולכן ב-$x=-1$ יש לפונקציה נקודת מקסימום מקומי.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cdt-10',
  level: 3,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x^2+3}{x-1}$. בשרטוט מוצגים גרף המונה $u(x)=x^2+3$ וגרף המכנה $v(x)=x-1$.`,
  diagram: { kind: 'plot', xRange: [-4, 5], yRange: [-6, 14], functions: [{ expr: 'x^2+3', label: 'u' }, { expr: 'x-1', label: 'v' }] },
  solutionDiagram: { kind: 'plot', xRange: [-6, 8], yRange: [-14, 18], functions: [{ expr: '(x^2+3)/(x-1)', label: 'f', domain: [-6, 0.95] }, { expr: '(x^2+3)/(x-1)', domain: [1.05, 8] }], asymptotes: [{ x: 1 }], points: [{ x: 3, y: 6, label: '(3, 6)' }, { x: -1, y: -2, label: '(-1, -2)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של $f(x)$?`,
      hints: [String.raw`מנה מוגדרת כאשר המכנה שונה מאפס.`],
      check: { kind: 'choice', options: [String.raw`כל $x$`, String.raw`$x\ne 1$`, String.raw`$x\ne -1$`, String.raw`$x>1$`], correct: 1 },
      short: String.raw`המכנה מתאפס רק כאשר $x=1$, ולכן התחום הוא $x\ne 1$.`,
      full: [String.raw`$x-1=0\ \Rightarrow\ x=1$.`, String.raw`המונה $x^2+3$ מוגדר לכל $x$, ולכן תחום ההגדרה הוא $x\ne 1$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $f'(x)=\dfrac{x^2-2x-3}{(x-1)^2}$.`,
      hints: [String.raw`כלל המנה: $\left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}$, עם $u=x^2+3$ ו-$v=x-1$.`, String.raw`המונה של הנגזרת: $2x(x-1)-(x^2+3)\cdot 1$. פתחו סוגריים בזהירות.`],
      check: { kind: 'self' },
      short: String.raw`$f'(x)=\dfrac{2x(x-1)-(x^2+3)}{(x-1)^2}=\dfrac{x^2-2x-3}{(x-1)^2}$.`,
      full: [
        String.raw`$u=x^2+3$, $u'=2x$; $v=x-1$, $v'=1$.`,
        String.raw`$f'(x)=\dfrac{u'v-uv'}{v^2}=\dfrac{2x(x-1)-(x^2+3)\cdot 1}{(x-1)^2}$.`,
        String.raw`המונה: $2x^2-2x-x^2-3=x^2-2x-3$.`,
        String.raw`$f'(x)=\dfrac{x^2-2x-3}{(x-1)^2}$, כנדרש.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $x$ בתחום $x>1$ שעבורו $f'(x)=0$.`,
      hints: [String.raw`שבר מתאפס כאשר המונה שלו מתאפס (והמכנה שונה מאפס).`, String.raw`$x^2-2x-3=0\ \Rightarrow\ (x-3)(x+1)=0$.`],
      check: { kind: 'numeric', answer: 3, verify: R10 },
      short: String.raw`$x^2-2x-3=(x-3)(x+1)=0$, כלומר $x=3$ או $x=-1$; בתחום $x>1$: $x=3$.`,
      full: [
        String.raw`$f'(x)=0$ כאשר המונה מתאפס: $x^2-2x-3=0$.`,
        String.raw`$(x-3)(x+1)=0\ \Rightarrow\ x=3$ או $x=-1$. שניהם בתחום ההגדרה ($x\ne 1$).`,
        String.raw`בתחום $x>1$ נמצא רק $x=3$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את ערך הפונקציה בנקודה שמצאתם בסעיף ג.`,
      hints: [String.raw`הציבו את ה-$x$ שמצאתם בפונקציה $f(x)$ עצמה, לא בנגזרת.`],
      check: { kind: 'numeric', answer: 6, verify: `((${R10})^2+3)/((${R10})-1)` },
      short: String.raw`$f(3)=\dfrac{9+3}{3-1}=6$.`,
      full: [String.raw`$f(3)=\dfrac{3^2+3}{3-1}=\dfrac{12}{2}=6$.`, String.raw`בנקודה $(3,6)$ שיפוע המשיק לגרף הוא $0$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`עבור אילו ערכי $x$ מתקיים $f'(x)<0$?`,
      hints: [String.raw`המכנה $(x-1)^2$ חיובי לכל $x\ne 1$, ולכן סימן הנגזרת נקבע לפי המונה בלבד.`, String.raw`המונה $x^2-2x-3$ הוא פרבולה "מחייכת" שמתאפסת ב-$x=-1$ וב-$x=3$. אל תשכחו את תחום ההגדרה.`],
      check: { kind: 'choice', options: [String.raw`$x<-1$ או $x>3$`, String.raw`$-1<x<3$`, String.raw`$-1<x<3$ וגם $x\ne 1$`, String.raw`$x>1$`], correct: 2 },
      short: String.raw`המכנה חיובי, והמונה $(x-3)(x+1)$ שלילי בין השורשים: $-1<x<3$, ללא $x=1$ שאינו בתחום.`,
      full: [
        String.raw`$(x-1)^2>0$ לכל $x\ne 1$, ולכן סימן $f'(x)$ כסימן המונה $x^2-2x-3=(x-3)(x+1)$.`,
        String.raw`פרבולה "מחייכת" שלילית בין שורשיה: $-1<x<3$.`,
        String.raw`ב-$x=1$ הפונקציה (וגם הנגזרת) אינה מוגדרת, ולכן $f'(x)<0$ כאשר $-1<x<1$ או $1<x<3$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cdt-11',
  level: 3,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=x\sqrt{8-x^2}$. הפונקציה היא מכפלה של שני גורמים, $u(x)=x$ ו-$v(x)=\sqrt{8-x^2}$, שהגרפים שלהם מוצגים בשרטוט.`,
  diagram: { kind: 'plot', xRange: [-3.6, 3.6], yRange: [-3.6, 3.6], functions: [{ expr: 'x', label: 'u' }, { expr: 'sqrt(8-x^2)', label: 'v', domain: [-2.8284, 2.8284] }] },
  solutionDiagram: { kind: 'plot', xRange: [-3.6, 3.6], yRange: [-5, 5], functions: [{ expr: 'x*sqrt(8-x^2)', label: 'f', domain: [-2.8284, 2.8284] }], points: [{ x: 2, y: 4, label: '(2, 4)' }, { x: -2, y: -4, label: '(-2, -4)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של $f(x)$?`,
      hints: [String.raw`שורש ריבועי מוגדר כאשר הביטוי שבתוכו אינו שלילי.`, String.raw`פתרו את אי-השוויון $8-x^2\ge 0$.`],
      check: { kind: 'choice', options: [String.raw`$x\le\sqrt8$`, String.raw`$-8\le x\le 8$`, String.raw`$x\ne\pm\sqrt8$`, String.raw`$-\sqrt8\le x\le\sqrt8$`], correct: 3 },
      short: String.raw`$8-x^2\ge 0\ \Rightarrow\ x^2\le 8\ \Rightarrow\ -\sqrt8\le x\le\sqrt8$.`,
      full: [String.raw`נדרש $8-x^2\ge 0$, כלומר $x^2\le 8$.`, String.raw`$-\sqrt8\le x\le\sqrt8$ (בקירוב $-2.83\le x\le 2.83$).`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $f'(x)=\dfrac{8-2x^2}{\sqrt{8-x^2}}$.`,
      hints: [String.raw`כלל המכפלה עם $u=x$ ו-$v=\sqrt{8-x^2}$. את $v$ גוזרים בכלל ההרכבה.`, String.raw`$v'=\dfrac{-2x}{2\sqrt{8-x^2}}=-\dfrac{x}{\sqrt{8-x^2}}$.`, String.raw`עשו מכנה משותף: $\sqrt{8-x^2}=\dfrac{8-x^2}{\sqrt{8-x^2}}$.`],
      check: { kind: 'self' },
      short: String.raw`$f'(x)=\sqrt{8-x^2}-\dfrac{x^2}{\sqrt{8-x^2}}=\dfrac{(8-x^2)-x^2}{\sqrt{8-x^2}}=\dfrac{8-2x^2}{\sqrt{8-x^2}}$.`,
      full: [
        String.raw`$u=x$, $u'=1$.`,
        String.raw`$v=\sqrt{8-x^2}$. לפי כלל ההרכבה: $v'=\dfrac{1}{2\sqrt{8-x^2}}\cdot(-2x)=-\dfrac{x}{\sqrt{8-x^2}}$.`,
        String.raw`$f'(x)=u'v+uv'=\sqrt{8-x^2}-\dfrac{x^2}{\sqrt{8-x^2}}$.`,
        String.raw`מכנה משותף: $f'(x)=\dfrac{(8-x^2)-x^2}{\sqrt{8-x^2}}=\dfrac{8-2x^2}{\sqrt{8-x^2}}$, כנדרש (עבור $-\sqrt8<x<\sqrt8$).`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את ה-$x$ החיובי שעבורו $f'(x)=0$.`,
      hints: [String.raw`השוו את המונה של הנגזרת לאפס.`, String.raw`$8-2x^2=0\ \Rightarrow\ x^2=4$.`],
      check: { kind: 'numeric', answer: 2, verify: R11 },
      short: String.raw`$8-2x^2=0\ \Rightarrow\ x^2=4\ \Rightarrow\ x=\pm 2$; החיובי: $x=2$.`,
      full: [
        String.raw`$f'(x)=0$ כאשר $8-2x^2=0$, כלומר $x^2=4$.`,
        String.raw`$x=2$ או $x=-2$. שניהם בתוך התחום, כי $2<\sqrt8$.`,
        String.raw`הפתרון החיובי: $x=2$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את ערך הפונקציה בנקודה שמצאתם בסעיף ג.`,
      hints: [String.raw`הציבו ב-$f(x)=x\sqrt{8-x^2}$.`],
      check: { kind: 'numeric', answer: 4, verify: `(${R11})*sqrt(8-(${R11})^2)` },
      short: String.raw`$f(2)=2\sqrt{8-4}=2\cdot 2=4$.`,
      full: [String.raw`$f(2)=2\cdot\sqrt{8-2^2}=2\cdot\sqrt4=4$.`, String.raw`בנקודה $(2,4)$ שיפוע המשיק לגרף הוא $0$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את $f'(0)$, שיפוע הגרף בראשית הצירים. (${ROUND})`,
      hints: [String.raw`הציבו $x=0$ בביטוי של הנגזרת מסעיף ב.`],
      check: { kind: 'numeric', answer: 2.828427125, tol: 0.005, verify: "deriv('x*sqrt(8-x^2)', 0)" },
      short: String.raw`$f'(0)=\dfrac{8-0}{\sqrt{8}}=\sqrt8=2\sqrt2\approx 2.83$.`,
      full: [String.raw`$f'(0)=\dfrac{8-2\cdot 0^2}{\sqrt{8-0^2}}=\dfrac{8}{\sqrt8}$.`, String.raw`$\dfrac{8}{\sqrt8}=\sqrt8=2\sqrt2\approx 2.83$.`],
    },
  ],
};

const e12: Exercise = {
  id: 'cdt-12',
  level: 3,
  topicId: T,
  subtopicIds: RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{\sin x}{2+\cos x}$ בתחום $0\le x\le\pi$ ($x$ ברדיאנים). בשרטוט מוצגים גרף המונה $u(x)=\sin x$ וגרף המכנה $v(x)=2+\cos x$ בתחום זה.`,
  diagram: { kind: 'plot', xRange: [-0.3, 3.6], yRange: [-0.5, 3.5], functions: [{ expr: 'sin(x)', label: 'u', domain: [0, 3.14159] }, { expr: '2+cos(x)', label: 'v', domain: [0, 3.14159] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.3, 3.6], yRange: [-0.3, 1], functions: [{ expr: 'sin(x)/(2+cos(x))', label: 'f', domain: [0, 3.14159] }], points: [{ x: 2.0944, y: 0.57735, label: 'x = 2π/3' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו הערך הקטן ביותר שהמכנה $2+\cos x$ מקבל בתחום הנתון? (מכאן שהמכנה אינו מתאפס, והפונקציה מוגדרת בכל התחום.)`,
      hints: [String.raw`בתחום $0\le x\le\pi$ הפונקציה $\cos x$ יורדת מ-$1$ עד $-1$.`],
      check: { kind: 'numeric', answer: 1, verify: '2+cos(pi)' },
      short: String.raw`$\cos x\ge -1$, ולכן $2+\cos x\ge 1$; הערך $1$ מתקבל ב-$x=\pi$.`,
      full: [String.raw`לכל $x$ מתקיים $-1\le\cos x\le 1$, ולכן $1\le 2+\cos x\le 3$.`, String.raw`הערך הקטן ביותר, $1$, מתקבל כאשר $\cos x=-1$, כלומר ב-$x=\pi$.`, String.raw`המכנה חיובי תמיד, ולכן $f(x)$ מוגדרת בכל התחום.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $f'(x)=\dfrac{2\cos x+1}{(2+\cos x)^2}$.`,
      hints: [String.raw`כלל המנה עם $u=\sin x$ ו-$v=2+\cos x$.`, String.raw`$u'=\cos x$ ו-$v'=-\sin x$, ולכן המונה הוא $\cos x(2+\cos x)+\sin^2x$.`, String.raw`השתמשו בזהות $\sin^2x+\cos^2x=1$.`],
      check: { kind: 'self' },
      short: String.raw`מונה הנגזרת: $\cos x(2+\cos x)-\sin x\cdot(-\sin x)=2\cos x+\cos^2x+\sin^2x=2\cos x+1$.`,
      full: [
        String.raw`$u=\sin x$, $u'=\cos x$; $v=2+\cos x$, $v'=-\sin x$.`,
        String.raw`$f'(x)=\dfrac{u'v-uv'}{v^2}=\dfrac{\cos x(2+\cos x)-\sin x\cdot(-\sin x)}{(2+\cos x)^2}$.`,
        String.raw`המונה: $2\cos x+\cos^2x+\sin^2x=2\cos x+1$, לפי הזהות $\sin^2x+\cos^2x=1$.`,
        String.raw`$f'(x)=\dfrac{2\cos x+1}{(2+\cos x)^2}$, כנדרש.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $x$ בתחום הנתון שעבורו $f'(x)=0$. (${ROUND})`,
      hints: [String.raw`השוו את המונה לאפס: $2\cos x+1=0$.`, String.raw`$\cos x=-\dfrac12$. איזו זווית בין $0$ ל-$\pi$ מקיימת זאת?`],
      check: { kind: 'numeric', answer: 2.094395102, tol: 0.005, verify: R12 },
      short: String.raw`$2\cos x+1=0\ \Rightarrow\ \cos x=-\dfrac12\ \Rightarrow\ x=\dfrac{2\pi}{3}\approx 2.09$ (הפתרון היחיד בתחום).`,
      full: [
        String.raw`$f'(x)=0$ כאשר $2\cos x+1=0$, כלומר $\cos x=-\dfrac12$.`,
        String.raw`פתרון כללי: $x=\pm\dfrac{2\pi}{3}+2\pi k$.`,
        String.raw`בתחום $0\le x\le\pi$ נמצא רק $x=\dfrac{2\pi}{3}\approx 2.09$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את ערך הפונקציה בנקודה שמצאתם בסעיף ג. (${ROUND})`,
      hints: [String.raw`$\sin\dfrac{2\pi}{3}=\dfrac{\sqrt3}{2}$ ו-$\cos\dfrac{2\pi}{3}=-\dfrac12$.`],
      check: { kind: 'numeric', answer: 0.577350269, tol: 0.005, verify: `sin(${R12})/(2+cos(${R12}))` },
      short: String.raw`$f\left(\dfrac{2\pi}{3}\right)=\dfrac{\sqrt3/2}{2-\frac12}=\dfrac{\sqrt3}{3}\approx 0.58$.`,
      full: [
        String.raw`$f\left(\dfrac{2\pi}{3}\right)=\dfrac{\sin\frac{2\pi}{3}}{2+\cos\frac{2\pi}{3}}=\dfrac{\frac{\sqrt3}{2}}{2-\frac12}=\dfrac{\frac{\sqrt3}{2}}{\frac32}$.`,
        String.raw`$=\dfrac{\sqrt3}{3}\approx 0.58$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את $f'(\pi)$, שיפוע הגרף בקצה הימני של התחום.`,
      hints: [String.raw`הציבו $x=\pi$ בנגזרת מסעיף ב; $\cos\pi=-1$.`],
      check: { kind: 'numeric', answer: -1, verify: "deriv('sin(x)/(2+cos(x))', pi)" },
      short: String.raw`$f'(\pi)=\dfrac{2\cdot(-1)+1}{(2-1)^2}=-1$.`,
      full: [
        String.raw`$\cos\pi=-1$.`,
        String.raw`$f'(\pi)=\dfrac{2\cdot(-1)+1}{(2+(-1))^2}=\dfrac{-1}{1}=-1$.`,
        String.raw`הנגזרת חיובית לפני $x=\dfrac{2\pi}{3}$ (למשל $f'(0)=\dfrac{3}{9}>0$) ושלילית אחריו, בהתאמה לשיפוע השלילי ב-$x=\pi$.`,
      ],
    },
  ],
};

export const calcDerivativesTechnique: ExerciseSet = {
  id: 'calc-derivatives-technique',
  questionnaire: '35581',
  title: 'טכניקת גזירה',
  topicIds: ['differential-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
