import type { Exercise, ExerciseSet } from './types';

/**
 * סט: אינטגרלים של eˣ ו-1/x (שאלון 35582, שאלות 4–5).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * בלי שטחים ובלי נפחים (יש להם סטים משלהם): כאן האינטגרל המסוים הוא ערך מספרי.
 */

const T = 'differential-integral';
const INT = ['calc-integrals'];
const INT_DEF = ['calc-integrals', 'calc-area'];
const INT_ANTI = ['calc-integrals', 'calc-antiderivative'];
const INT_DIV = ['calc-integrals', 'calc-polynomial-division'];

const e1: Exercise = {
  id: 'c5i-1',
  level: 1,
  topicId: T,
  subtopicIds: INT,
  intro: String.raw`נתונה הפונקציה $f(x)=6e^{3x-1}$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-1.5, 1.2],
    yRange: [-1, 14],
    functions: [{ expr: '6*exp(3*x-1)', domain: [-1.5, 0.6], label: 'f' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהפונקציות הבאות היא פונקציה קדומה של $f$? ($C$ קבוע)`,
      hints: [
        String.raw`פונקציה קדומה $F$ מקיימת $F'(x)=f(x)$. אפשר לגזור כל אחת מהאפשרויות ולבדוק.`,
        String.raw`כאשר המעריך ליניארי: $\displaystyle\int e^{ax+b}\,dx=\dfrac{1}{a}e^{ax+b}+C$. כאן $a=3$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$6e^{3x-1}+C$`, String.raw`$18e^{3x-1}+C$`, String.raw`$2e^{3x-1}+C$`, String.raw`$2e^{3x}+C$`], correct: 2 },
      short: String.raw`מחלקים בנגזרת הפנימית: $\displaystyle\int 6e^{3x-1}\,dx=\dfrac{6}{3}e^{3x-1}+C=2e^{3x-1}+C$.`,
      full: [
        String.raw`המעריך $3x-1$ הוא פונקציה ליניארית שהנגזרת שלה היא $3$.`,
        String.raw`לפי הכלל $\displaystyle\int e^{ax+b}\,dx=\dfrac1a e^{ax+b}+C$: $\displaystyle\int 6e^{3x-1}\,dx=6\cdot\dfrac13e^{3x-1}+C=2e^{3x-1}+C$.`,
        String.raw`בדיקה בגזירה: $\left(2e^{3x-1}\right)'=2\cdot 3e^{3x-1}=6e^{3x-1}=f(x)$.`,
        String.raw`הטעויות הנפוצות: לשכוח לחלק ב-$3$ (מקבלים $6e^{3x-1}$), או לכפול ב-$3$ במקום לחלק (מקבלים $18e^{3x-1}$, שזו בעצם הנגזרת של $f$).`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'c5i-2',
  level: 1,
  topicId: T,
  subtopicIds: INT_DEF,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{4}{2x-1}$ בתחום $x>\dfrac12$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 6],
    yRange: [-0.5, 6],
    functions: [{ expr: '4/(2*x-1)', domain: [0.85, 6], label: 'f' }],
    asymptotes: [{ x: 0.5 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\displaystyle\int_{1}^{5}\dfrac{4}{2x-1}\,dx$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`כאשר המכנה ליניארי: $\displaystyle\int\dfrac{1}{ax+b}\,dx=\dfrac1a\ln|ax+b|+C$.`,
        String.raw`פונקציה קדומה: $F(x)=2\ln(2x-1)$. חשבו $F(5)-F(1)$.`,
      ],
      check: { kind: 'numeric', answer: 4.394449155, tol: 0.006, verify: "integrate('4/(2*x-1)', 1, 5)" },
      short: String.raw`$\Big[2\ln(2x-1)\Big]_1^5=2\ln 9-2\ln 1=2\ln 9=4\ln 3\approx 4.39$.`,
      full: [
        String.raw`המכנה $2x-1$ ליניארי ונגזרתו $2$, ולכן $\displaystyle\int\dfrac{4}{2x-1}\,dx=4\cdot\dfrac12\ln|2x-1|+C=2\ln|2x-1|+C$.`,
        String.raw`בתחום $x>\dfrac12$ מתקיים $2x-1>0$, ולכן אפשר לכתוב $F(x)=2\ln(2x-1)$.`,
        String.raw`$\displaystyle\int_1^5\dfrac{4}{2x-1}\,dx=F(5)-F(1)=2\ln 9-2\ln 1=2\ln 9$.`,
        String.raw`$2\ln 9=2\ln 3^2=4\ln 3\approx 4.39$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'c5i-3',
  level: 1,
  topicId: T,
  subtopicIds: INT,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{3e^{x}}{e^{x}+2}$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-4, 5],
    yRange: [-0.5, 3.6],
    functions: [{ expr: '3*exp(x)/(exp(x)+2)', label: 'f' }],
    asymptotes: [{ y: 3 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו $\displaystyle\int\dfrac{3e^{x}}{e^{x}+2}\,dx$?`,
      hints: [
        String.raw`גזרו את המכנה $e^{x}+2$. מה הקשר בין הנגזרת שלו למונה?`,
        String.raw`כאשר המונה הוא נגזרת המכנה: $\displaystyle\int\dfrac{g'(x)}{g(x)}\,dx=\ln|g(x)|+C$. הוציאו את הקבוע $3$ מחוץ לאינטגרל.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$3\ln\left(e^{x}+2\right)+C$`, String.raw`$\ln\left(3e^{x}+2\right)+C$`, String.raw`$3e^{x}\ln\left(e^{x}+2\right)+C$`, String.raw`$\dfrac{3e^{x}}{e^{x}+2x}+C$`],
        correct: 0,
      },
      short: String.raw`$\left(e^{x}+2\right)'=e^{x}$, ולכן $\displaystyle\int\dfrac{3e^{x}}{e^{x}+2}\,dx=3\ln\left(e^{x}+2\right)+C$.`,
      full: [
        String.raw`נסמן $g(x)=e^{x}+2$. אז $g'(x)=e^{x}$, והפונקציה היא $f(x)=3\cdot\dfrac{g'(x)}{g(x)}$.`,
        String.raw`לפי הכלל $\displaystyle\int\dfrac{g'(x)}{g(x)}\,dx=\ln|g(x)|+C$: $\displaystyle\int\dfrac{3e^{x}}{e^{x}+2}\,dx=3\ln\left|e^{x}+2\right|+C$.`,
        String.raw`$e^{x}+2>0$ לכל $x$, ולכן אין צורך בערך המוחלט: $3\ln\left(e^{x}+2\right)+C$.`,
        String.raw`בדיקה בגזירה: $\left(3\ln(e^{x}+2)\right)'=3\cdot\dfrac{e^{x}}{e^{x}+2}=f(x)$. לעומת זאת $\left(\ln(3e^{x}+2)\right)'=\dfrac{3e^{x}}{3e^{x}+2}\ne f(x)$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'c5i-4',
  level: 1,
  topicId: T,
  subtopicIds: INT_ANTI,
  intro: String.raw`הנגזרת של הפונקציה $f(x)$ היא $f'(x)=\dfrac{3}{x}$, בתחום $x>0$. גרף הפונקציה $f$ עובר בנקודה $(1,4)$. בשרטוט מוצג גרף הנגזרת $f'$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 8],
    yRange: [-0.5, 6],
    functions: [{ expr: '3/x', domain: [0.5, 8], label: "f'" }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $f\left(e^{2}\right)$.`,
      hints: [
        String.raw`$f$ היא פונקציה קדומה של $f'$: $f(x)=3\ln x+C$ (בתחום $x>0$).`,
        String.raw`הציבו את הנקודה $(1,4)$ כדי למצוא את $C$, ואז הציבו $x=e^{2}$. זכרו: $\ln e^{2}=2$.`,
      ],
      check: { kind: 'numeric', answer: 10, verify: "4 + integrate('3/x', 1, exp(2))" },
      short: String.raw`$f(x)=3\ln x+C$; $f(1)=4\Rightarrow C=4$; $f\left(e^{2}\right)=3\cdot 2+4=10$.`,
      full: [
        String.raw`$f(x)=\displaystyle\int\dfrac3x\,dx=3\ln x+C$ (בתחום $x>0$, ולכן בלי ערך מוחלט).`,
        String.raw`הגרף עובר ב-$(1,4)$: $3\ln 1+C=4$. מכיוון ש-$\ln 1=0$, מתקבל $C=4$.`,
        String.raw`$f(x)=3\ln x+4$.`,
        String.raw`$f\left(e^{2}\right)=3\ln e^{2}+4=3\cdot 2+4=10$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'c5i-5',
  level: 2,
  topicId: T,
  subtopicIds: INT_DEF,
  intro: String.raw`נתונות הפונקציות $f(x)=(2x-3)^{4}$ ו-$g(x)=\dfrac{6}{(2x-3)^{2}}$ (הפונקציה $g$ מוגדרת עבור $x\ne\dfrac32$). בשרטוט מוצג גרף הפונקציה $f$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.3, 3.3],
    yRange: [-0.5, 6],
    functions: [{ expr: '(2*x-3)^4', domain: [0.72, 2.28], label: 'f' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו $\displaystyle\int(2x-3)^{4}\,dx$?`,
      hints: [
        String.raw`מעלים את החזקה ב-1 ומחלקים בחזקה החדשה, כמו ב-$x^{4}$. מה עוד צריך לעשות בגלל ש"בפנים" יש $2x-3$ ולא $x$?`,
        String.raw`$\displaystyle\int(ax+b)^{n}\,dx=\dfrac{(ax+b)^{n+1}}{a(n+1)}+C$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\dfrac{(2x-3)^{5}}{5}+C$`, String.raw`$8(2x-3)^{3}+C$`, String.raw`$\dfrac{2(2x-3)^{5}}{5}+C$`, String.raw`$\dfrac{(2x-3)^{5}}{10}+C$`],
        correct: 3,
      },
      short: String.raw`מחלקים גם בחזקה החדשה ($5$) וגם בנגזרת הפנימית ($2$): $\dfrac{(2x-3)^{5}}{10}+C$.`,
      full: [
        String.raw`הביטוי הפנימי $2x-3$ ליניארי ונגזרתו $2$.`,
        String.raw`$\displaystyle\int(2x-3)^{4}\,dx=\dfrac{(2x-3)^{5}}{5\cdot 2}+C=\dfrac{(2x-3)^{5}}{10}+C$.`,
        String.raw`בדיקה בגזירה: $\left(\dfrac{(2x-3)^{5}}{10}\right)'=\dfrac{5(2x-3)^{4}\cdot 2}{10}=(2x-3)^{4}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $\displaystyle\int_{1}^{2}(2x-3)^{4}\,dx$.`,
      hints: [String.raw`הציבו את הגבולות בפונקציה הקדומה מסעיף א: $F(2)-F(1)$.`, String.raw`שימו לב לסימן: $(2\cdot 1-3)^{5}=(-1)^{5}=-1$.`],
      check: { kind: 'numeric', answer: 0.2, verify: "integrate('(2*x-3)^4', 1, 2)" },
      short: String.raw`$\left[\dfrac{(2x-3)^{5}}{10}\right]_1^2=\dfrac{1}{10}-\dfrac{-1}{10}=\dfrac15$.`,
      full: [
        String.raw`$F(x)=\dfrac{(2x-3)^{5}}{10}$.`,
        String.raw`$F(2)=\dfrac{1^{5}}{10}=\dfrac1{10}$, ו-$F(1)=\dfrac{(-1)^{5}}{10}=-\dfrac1{10}$.`,
        String.raw`$\displaystyle\int_1^2(2x-3)^{4}\,dx=\dfrac1{10}-\left(-\dfrac1{10}\right)=\dfrac15$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $\displaystyle\int_{2}^{3}\dfrac{6}{(2x-3)^{2}}\,dx$.`,
      hints: [
        String.raw`כתבו את הפונקציה כחזקה: $g(x)=6(2x-3)^{-2}$, והשתמשו באותו כלל כמו בסעיף א.`,
        String.raw`$\displaystyle\int 6(2x-3)^{-2}\,dx=\dfrac{6(2x-3)^{-1}}{(-1)\cdot 2}+C=-\dfrac{3}{2x-3}+C$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: "integrate('6/(2*x-3)^2', 2, 3)" },
      short: String.raw`$\left[-\dfrac{3}{2x-3}\right]_2^3=-1-(-3)=2$.`,
      full: [
        String.raw`$g(x)=6(2x-3)^{-2}$. החזקה $-2$ אינה $-1$, ולכן זה אינטגרל של חזקה ולא של $\ln$.`,
        String.raw`$\displaystyle\int 6(2x-3)^{-2}\,dx=6\cdot\dfrac{(2x-3)^{-1}}{-1\cdot 2}+C=-\dfrac{3}{2x-3}+C$.`,
        String.raw`בקטע $[2,3]$ הפונקציה מוגדרת (הנקודה $x=\dfrac32$ מחוץ לקטע), ולכן אפשר להציב: $G(3)=-\dfrac33=-1$, $G(2)=-\dfrac31=-3$.`,
        String.raw`$\displaystyle\int_2^3 g(x)\,dx=-1-(-3)=2$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'c5i-6',
  level: 2,
  topicId: T,
  subtopicIds: INT_DEF,
  intro: String.raw`נתונות הפונקציות $f(x)=e^{2x}$ ו-$g(x)=\left(e^{x}+e^{-x}\right)^{2}$. בשרטוט מוצג גרף הפונקציה $g$.`,
  diagram: {
    kind: 'plot',
    xRange: [-1.6, 1.6],
    yRange: [-1, 12],
    functions: [{ expr: '(exp(x)+exp(-x))^2', domain: [-1.2, 1.2], label: 'g' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\displaystyle\int_{0}^{\ln 3}e^{2x}\,dx$.`,
      hints: [String.raw`$\displaystyle\int e^{2x}\,dx=\dfrac12e^{2x}+C$.`, String.raw`$e^{2\ln 3}=\left(e^{\ln 3}\right)^{2}=3^{2}=9$.`],
      check: { kind: 'numeric', answer: 4, verify: "integrate('exp(2*x)', 0, log(3))" },
      short: String.raw`$\left[\dfrac12e^{2x}\right]_0^{\ln 3}=\dfrac92-\dfrac12=4$.`,
      full: [
        String.raw`$F(x)=\dfrac12e^{2x}$.`,
        String.raw`$F(\ln 3)=\dfrac12e^{2\ln 3}=\dfrac12\cdot 9=\dfrac92$, ו-$F(0)=\dfrac12e^{0}=\dfrac12$.`,
        String.raw`$\displaystyle\int_0^{\ln 3}e^{2x}\,dx=\dfrac92-\dfrac12=4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $\displaystyle\int_{0}^{\ln 2}\left(e^{x}+e^{-x}\right)^{2}dx$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`אין כלל ישיר לאינטגרל של ריבוע של סכום. פתחו קודם סוגריים.`,
        String.raw`$\left(e^{x}+e^{-x}\right)^{2}=e^{2x}+2e^{x}e^{-x}+e^{-2x}=e^{2x}+2+e^{-2x}$.`,
        String.raw`פונקציה קדומה: $\dfrac12e^{2x}+2x-\dfrac12e^{-2x}$.`,
      ],
      check: { kind: 'numeric', answer: 3.261294361, tol: 0.006, verify: "integrate('(exp(x)+exp(-x))^2', 0, log(2))" },
      short: String.raw`$g(x)=e^{2x}+2+e^{-2x}$; $\left[\dfrac12e^{2x}+2x-\dfrac12e^{-2x}\right]_0^{\ln 2}=\dfrac{15}{8}+2\ln 2\approx 3.26$.`,
      full: [
        String.raw`פותחים סוגריים: $g(x)=e^{2x}+2\cdot e^{x}\cdot e^{-x}+e^{-2x}=e^{2x}+2+e^{-2x}$, כי $e^{x}\cdot e^{-x}=1$.`,
        String.raw`$G(x)=\dfrac12e^{2x}+2x-\dfrac12e^{-2x}$ (באיבר האחרון מחלקים ב-$-2$).`,
        String.raw`$G(\ln 2)=\dfrac12\cdot 4+2\ln 2-\dfrac12\cdot\dfrac14=2+2\ln 2-\dfrac18$, ו-$G(0)=\dfrac12+0-\dfrac12=0$.`,
        String.raw`$\displaystyle\int_0^{\ln 2}g(x)\,dx=\dfrac{15}{8}+2\ln 2\approx 3.26$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הערך של $a$ ($a>0$) שעבורו $\displaystyle\int_{0}^{a}2e^{2x}\,dx=8$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`חשבו את האינטגרל כביטוי ב-$a$: $\Big[e^{2x}\Big]_0^{a}$.`, String.raw`$e^{2a}-1=8$. בודדו את $e^{2a}$ והפעילו $\ln$ על שני האגפים.`],
      check: { kind: 'numeric', answer: 1.098612289, tol: 0.006, verify: "root('exp(2*x) - exp(0) - 8', 0, 3)" },
      short: String.raw`$e^{2a}-1=8\Rightarrow e^{2a}=9\Rightarrow a=\dfrac{\ln 9}{2}=\ln 3\approx 1.10$.`,
      full: [
        String.raw`$\displaystyle\int_0^a2e^{2x}\,dx=\Big[e^{2x}\Big]_0^{a}=e^{2a}-1$.`,
        String.raw`$e^{2a}-1=8\Rightarrow e^{2a}=9$.`,
        String.raw`$2a=\ln 9\Rightarrow a=\dfrac{\ln 9}{2}=\ln 3\approx 1.10$.`,
        String.raw`בדיקה מול סעיף א: $\displaystyle\int_0^{\ln 3}e^{2x}\,dx=4$, ולכן האינטגרל של $2e^{2x}$ באותו קטע הוא $8$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'c5i-7',
  level: 2,
  topicId: T,
  subtopicIds: INT_DIV,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x^{2}+3x+5}{x+1}$ בתחום $x>-1$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-2, 4.5],
    yRange: [-1, 10],
    functions: [{ expr: '(x^2+3*x+5)/(x+1)', domain: [-0.6, 4.5], label: 'f' }],
    asymptotes: [{ x: -1 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`בעזרת חילוק פולינומים אפשר לכתוב $f(x)=x+2+\dfrac{k}{x+1}$. מצאו את $k$.`,
      hints: [
        String.raw`חלקו את $x^{2}+3x+5$ ב-$x+1$ בחילוק ארוך: המנה היא $x+2$, ו-$k$ היא השארית.`,
        String.raw`אפשר גם לבדוק: $(x+1)(x+2)=x^{2}+3x+2$. כמה חסר כדי להגיע ל-$x^{2}+3x+5$?`,
      ],
      check: { kind: 'numeric', answer: 3, verify: '(-1)^2 + 3*(-1) + 5' },
      short: String.raw`$x^{2}+3x+5=(x+1)(x+2)+3$, ולכן $k=3$.`,
      full: [
        String.raw`צעד ראשון: $x^{2}:x=x$. $x(x+1)=x^{2}+x$. מחסרים: $(x^{2}+3x+5)-(x^{2}+x)=2x+5$.`,
        String.raw`צעד שני: $2x:x=2$. $2(x+1)=2x+2$. מחסרים: $(2x+5)-(2x+2)=3$.`,
        String.raw`המנה היא $x+2$ והשארית $3$: $x^{2}+3x+5=(x+1)(x+2)+3$.`,
        String.raw`מחלקים ב-$x+1$: $f(x)=x+2+\dfrac{3}{x+1}$, כלומר $k=3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו $\displaystyle\int f(x)\,dx$ בתחום $x>-1$?`,
      hints: [String.raw`אחרי החילוק מבצעים אינטגרציה איבר-איבר: $x$, $2$ ו-$\dfrac{3}{x+1}$.`, String.raw`$\displaystyle\int\dfrac{3}{x+1}\,dx=3\ln|x+1|+C$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\dfrac{x^{2}}{2}+2x-\dfrac{3}{(x+1)^{2}}+C$`,
          String.raw`$\dfrac{x^{2}}{2}+2x+3\ln(x+1)+C$`,
          String.raw`$\dfrac{\frac{x^{3}}{3}+\frac{3x^{2}}{2}+5x}{\frac{x^{2}}{2}+x}+C$`,
          String.raw`$\dfrac{x^{2}}{2}+2x+\ln(3x+3)+C$`,
        ],
        correct: 1,
      },
      short: String.raw`$\displaystyle\int\left(x+2+\dfrac{3}{x+1}\right)dx=\dfrac{x^{2}}{2}+2x+3\ln(x+1)+C$.`,
      full: [
        String.raw`$f(x)=x+2+\dfrac{3}{x+1}$.`,
        String.raw`$\displaystyle\int x\,dx=\dfrac{x^{2}}{2}$, $\displaystyle\int 2\,dx=2x$, $\displaystyle\int\dfrac{3}{x+1}\,dx=3\ln|x+1|$.`,
        String.raw`בתחום $x>-1$ מתקיים $x+1>0$, ולכן $F(x)=\dfrac{x^{2}}{2}+2x+3\ln(x+1)+C$.`,
        String.raw`שימו לב: אינטגרל של מנה אינו מנת האינטגרלים, והנגזרת של $\ln(3x+3)$ היא $\dfrac{3}{3x+3}=\dfrac{1}{x+1}$ ולא $\dfrac{3}{x+1}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $\displaystyle\int_{0}^{2}f(x)\,dx$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו בפונקציה הקדומה מסעיף ב: $F(2)-F(0)$.`, String.raw`$F(2)=2+4+3\ln 3$, $F(0)=3\ln 1=0$.`],
      check: { kind: 'numeric', answer: 9.295836866, tol: 0.006, verify: "integrate('(x^2+3*x+5)/(x+1)', 0, 2)" },
      short: String.raw`$\left[\dfrac{x^{2}}{2}+2x+3\ln(x+1)\right]_0^2=6+3\ln 3\approx 9.30$.`,
      full: [
        String.raw`$F(x)=\dfrac{x^{2}}{2}+2x+3\ln(x+1)$.`,
        String.raw`$F(2)=\dfrac42+4+3\ln 3=6+3\ln 3$.`,
        String.raw`$F(0)=0+0+3\ln 1=0$.`,
        String.raw`$\displaystyle\int_0^2f(x)\,dx=6+3\ln 3\approx 9.30$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'c5i-8',
  level: 2,
  topicId: T,
  subtopicIds: INT_ANTI,
  intro: String.raw`הנגזרת של הפונקציה $f(x)$ היא $f'(x)=\dfrac{4x}{x^{2}+3}$. גרף הפונקציה $f$ חותך את ציר $x$ בנקודה שבה $x=1$. בשרטוט מוצג גרף הנגזרת $f'$.`,
  diagram: {
    kind: 'plot',
    xRange: [-6, 6],
    yRange: [-1.6, 1.6],
    functions: [{ expr: '4*x/(x^2+3)', label: "f'" }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו $\displaystyle\int\dfrac{4x}{x^{2}+3}\,dx$?`,
      hints: [String.raw`הנגזרת של המכנה היא $2x$. כתבו את המונה כ-$2\cdot 2x$.`, String.raw`$\displaystyle\int\dfrac{g'(x)}{g(x)}\,dx=\ln|g(x)|+C$, עם $g(x)=x^{2}+3$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$4\ln\left(x^{2}+3\right)+C$`, String.raw`$\dfrac{2x^{2}}{\frac{x^{3}}{3}+3x}+C$`, String.raw`$2\ln\left(x^{2}+3\right)+C$`, String.raw`$\dfrac{2}{x^{2}+3}+C$`],
        correct: 2,
      },
      short: String.raw`$\dfrac{4x}{x^{2}+3}=2\cdot\dfrac{2x}{x^{2}+3}$, ולכן האינטגרל הוא $2\ln\left(x^{2}+3\right)+C$.`,
      full: [
        String.raw`נסמן $g(x)=x^{2}+3$, ואז $g'(x)=2x$.`,
        String.raw`$\dfrac{4x}{x^{2}+3}=2\cdot\dfrac{2x}{x^{2}+3}=2\cdot\dfrac{g'(x)}{g(x)}$.`,
        String.raw`$\displaystyle\int\dfrac{4x}{x^{2}+3}\,dx=2\ln\left|x^{2}+3\right|+C=2\ln\left(x^{2}+3\right)+C$, כי $x^{2}+3>0$ לכל $x$.`,
        String.raw`בדיקה: $\left(2\ln(x^{2}+3)\right)'=2\cdot\dfrac{2x}{x^{2}+3}=\dfrac{4x}{x^{2}+3}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $f(3)$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`"חותך את ציר $x$ ב-$x=1$" פירושו $f(1)=0$. הציבו ב-$f(x)=2\ln(x^{2}+3)+C$ ומצאו את $C$.`,
        String.raw`$C=-2\ln 4$. כעת $f(3)=2\ln 12-2\ln 4$; השתמשו בחוקי הלוגריתמים.`,
      ],
      check: { kind: 'numeric', answer: 2.197224577, tol: 0.006, verify: "0 + integrate('4*x/(x^2+3)', 1, 3)" },
      short: String.raw`$C=-2\ln 4$; $f(3)=2\ln 12-2\ln 4=2\ln 3\approx 2.20$.`,
      full: [
        String.raw`$f(x)=2\ln\left(x^{2}+3\right)+C$.`,
        String.raw`$f(1)=0$: $2\ln 4+C=0\Rightarrow C=-2\ln 4$.`,
        String.raw`$f(x)=2\ln\left(x^{2}+3\right)-2\ln 4=2\ln\dfrac{x^{2}+3}{4}$.`,
        String.raw`$f(3)=2\ln\dfrac{12}{4}=2\ln 3\approx 2.20$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הערך החיובי של $x$ שעבורו $f(x)=2\ln 7$.`,
      hints: [String.raw`השתמשו בצורה $f(x)=2\ln\dfrac{x^{2}+3}{4}$.`, String.raw`$\ln\dfrac{x^{2}+3}{4}=\ln 7$, ולכן $\dfrac{x^{2}+3}{4}=7$.`],
      check: { kind: 'numeric', answer: 5, verify: "root('2*log(x^2+3) - 2*log(1^2+3) - 2*log(7)', 0, 20)" },
      short: String.raw`$\dfrac{x^{2}+3}{4}=7\Rightarrow x^{2}=25\Rightarrow x=5$.`,
      full: [
        String.raw`$2\ln\dfrac{x^{2}+3}{4}=2\ln 7$.`,
        String.raw`מחלקים ב-2 ומשווים את הביטויים שבתוך ה-$\ln$: $\dfrac{x^{2}+3}{4}=7$.`,
        String.raw`$x^{2}+3=28\Rightarrow x^{2}=25\Rightarrow x=\pm 5$.`,
        String.raw`הערך החיובי הוא $x=5$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'c5i-9',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-integrals', 'calc-antiderivative', 'calc-function-relations'],
  intro: String.raw`הנגזרת של הפונקציה $f(x)$ היא $f'(x)=e^{2x}-ae^{x}$, כאשר $a$ פרמטר. לפונקציה $f$ יש נקודת קיצון שבה $x=\ln 3$, וגרף הפונקציה $f$ עובר בנקודה $\left(0,-\dfrac12\right)$. בשרטוט מוצג קטע קצר מגרף הנגזרת $f'$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 2],
    yRange: [-3, 7],
    functions: [{ expr: 'exp(2*x)-3*exp(x)', domain: [0.85, 1.5], label: "f'" }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 2.2],
    yRange: [-3.5, 4],
    functions: [{ expr: 'exp(2*x)/2-3*exp(x)+2', domain: [-4, 1.85], label: 'f' }],
    points: [{ x: 1.0986, y: -2.5, label: 'min' }, { x: 0, y: -0.5 }],
    asymptotes: [{ y: 2 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הערך של $a$.`,
      hints: [String.raw`בנקודת קיצון הנגזרת מתאפסת: $f'(\ln 3)=0$.`, String.raw`$e^{2\ln 3}=9$ ו-$e^{\ln 3}=3$.`],
      check: { kind: 'numeric', answer: 3, verify: "root('exp(2*log(3)) - x*exp(log(3))', 0, 10)" },
      short: String.raw`$f'(\ln 3)=9-3a=0\Rightarrow a=3$.`,
      full: [
        String.raw`בנקודת קיצון $f'(x)=0$, ולכן $f'(\ln 3)=0$.`,
        String.raw`$e^{2\ln 3}-a\cdot e^{\ln 3}=9-3a=0$.`,
        String.raw`$a=3$, כלומר $f'(x)=e^{2x}-3e^{x}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הפונקציה $f(x)$, וחשבו את $f(\ln 2)$.`,
      hints: [
        String.raw`$f(x)=\displaystyle\int\left(e^{2x}-3e^{x}\right)dx=\dfrac12e^{2x}-3e^{x}+C$.`,
        String.raw`הציבו את הנקודה $\left(0,-\dfrac12\right)$: $\dfrac12-3+C=-\dfrac12$.`,
      ],
      check: { kind: 'numeric', answer: -2, verify: "-1/2 + integrate('exp(2*x) - 3*exp(x)', 0, log(2))" },
      short: String.raw`$f(x)=\dfrac12e^{2x}-3e^{x}+2$, ולכן $f(\ln 2)=2-6+2=-2$.`,
      full: [
        String.raw`$f(x)=\displaystyle\int\left(e^{2x}-3e^{x}\right)dx=\dfrac12e^{2x}-3e^{x}+C$.`,
        String.raw`$f(0)=-\dfrac12$: $\dfrac12\cdot 1-3\cdot 1+C=-\dfrac12\Rightarrow C=2$.`,
        String.raw`$f(x)=\dfrac12e^{2x}-3e^{x}+2$.`,
        String.raw`$f(\ln 2)=\dfrac12\cdot 4-3\cdot 2+2=-2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`קבעו את סוג נקודת הקיצון של $f$, וחשבו את שיעור ה-$y$ שלה.`,
      hints: [
        String.raw`פרקו לגורמים: $f'(x)=e^{x}\left(e^{x}-3\right)$. הסימן נקבע לפי $e^{x}-3$.`,
        String.raw`$f'<0$ עבור $x<\ln 3$ ו-$f'>0$ עבור $x>\ln 3$. כעת חשבו $f(\ln 3)$.`,
      ],
      check: { kind: 'numeric', answer: -2.5, verify: "-1/2 + integrate('exp(2*x) - 3*exp(x)', 0, log(3))" },
      short: String.raw`$f'$ עוברת משלילית לחיובית ב-$x=\ln 3$: מינימום. $f(\ln 3)=\dfrac92-9+2=-2.5$.`,
      full: [
        String.raw`$f'(x)=e^{x}\left(e^{x}-3\right)$, ו-$e^{x}>0$ לכל $x$.`,
        String.raw`עבור $x<\ln 3$: $e^{x}<3$ ולכן $f'<0$ (ירידה). עבור $x>\ln 3$: $f'>0$ (עלייה). לכן ב-$x=\ln 3$ יש מינימום.`,
        String.raw`$f(\ln 3)=\dfrac12\cdot 9-3\cdot 3+2=-2.5$.`,
        String.raw`נקודת המינימום: $\left(\ln 3,\,-2.5\right)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את $\displaystyle\int_{0}^{\ln 3}f(x)\,dx$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`פונקציה קדומה של $f$: $\dfrac14e^{2x}-3e^{x}+2x$.`,
        String.raw`בגבול העליון: $\dfrac94-9+2\ln 3$. בגבול התחתון: $\dfrac14-3$.`,
      ],
      check: { kind: 'numeric', answer: -1.802775423, tol: 0.006, verify: "integrate('exp(2*x)/2 - 3*exp(x) + 2', 0, log(3))" },
      short: String.raw`$\left[\dfrac14e^{2x}-3e^{x}+2x\right]_0^{\ln 3}=2\ln 3-4\approx -1.80$.`,
      full: [
        String.raw`$\displaystyle\int\left(\dfrac12e^{2x}-3e^{x}+2\right)dx=\dfrac14e^{2x}-3e^{x}+2x+C$.`,
        String.raw`בגבול העליון $x=\ln 3$: $\dfrac94-9+2\ln 3$.`,
        String.raw`בגבול התחתון $x=0$: $\dfrac14-3+0$.`,
        String.raw`ההפרש: $\left(\dfrac94-9+2\ln 3\right)-\left(\dfrac14-3\right)=2\ln 3-4\approx -1.80$.`,
        String.raw`התוצאה שלילית כי בקטע $[0,\ln 3]$ הפונקציה $f$ שלילית: האינטגרל המסוים הוא ערך מספרי, ולא שטח.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'c5i-10',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-integrals', 'calc-polynomial-division', 'calc-antiderivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{2x^{3}+x^{2}-5x+4}{x-1}$, המוגדרת עבור $x\ne 1$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-3, 3.6],
    yRange: [-9, 28],
    functions: [
      { expr: '(2*x^3+x^2-5*x+4)/(x-1)', domain: [-3, 0.75], label: 'f' },
      { expr: '(2*x^3+x^2-5*x+4)/(x-1)', domain: [1.08, 3.1] },
    ],
    asymptotes: [{ x: 1 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הראו, בעזרת חילוק פולינומים, כי $f(x)=2x^{2}+3x-2+\dfrac{2}{x-1}$.`,
      hints: [
        String.raw`חלקו את $2x^{3}+x^{2}-5x+4$ ב-$x-1$ בחילוק ארוך. האיבר הראשון במנה: $2x^{3}:x=2x^{2}$.`,
        String.raw`בסוף החילוק צריכה להישאר שארית $2$. אפשר לבדוק בכפל: $(x-1)(2x^{2}+3x-2)+2$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$2x^{3}+x^{2}-5x+4=(x-1)\left(2x^{2}+3x-2\right)+2$, ומחלקים ב-$x-1$.`,
      full: [
        String.raw`$2x^{3}:x=2x^{2}$. $2x^{2}(x-1)=2x^{3}-2x^{2}$. מחסרים: נשאר $3x^{2}-5x+4$.`,
        String.raw`$3x^{2}:x=3x$. $3x(x-1)=3x^{2}-3x$. מחסרים: נשאר $-2x+4$.`,
        String.raw`$-2x:x=-2$. $-2(x-1)=-2x+2$. מחסרים: נשארת שארית $2$.`,
        String.raw`לכן $2x^{3}+x^{2}-5x+4=(x-1)\left(2x^{2}+3x-2\right)+2$, ואחרי חלוקה ב-$x-1$: $f(x)=2x^{2}+3x-2+\dfrac{2}{x-1}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`$F(x)$ היא פונקציה קדומה של $f(x)$ בתחום $x>1$, והגרף שלה עובר בנקודה $(2,10)$. כותבים $F(x)=\dfrac{2x^{3}}{3}+\dfrac{3x^{2}}{2}-2x+2\ln(x-1)+C$. מצאו את $C$.`,
      hints: [String.raw`הציבו $x=2$ ו-$F=10$.`, String.raw`$\dfrac{16}{3}+6-4+2\ln 1+C=10$, ו-$\ln 1=0$.`],
      check: { kind: 'numeric', answer: 2.666666667, verify: '10 - (2*2^3/3 + 3*2^2/2 - 2*2 + 2*log(2-1))' },
      short: String.raw`$\dfrac{16}{3}+6-4+0+C=10\Rightarrow C=\dfrac83$.`,
      full: [
        String.raw`אינטגרציה איבר-איבר של הצורה מסעיף א נותנת $F(x)=\dfrac{2x^{3}}{3}+\dfrac{3x^{2}}{2}-2x+2\ln|x-1|+C$; בתחום $x>1$ אפשר לוותר על הערך המוחלט.`,
        String.raw`$F(2)=\dfrac{16}{3}+\dfrac{12}{2}-4+2\ln 1+C=\dfrac{16}{3}+2+C=\dfrac{22}{3}+C$.`,
        String.raw`$\dfrac{22}{3}+C=10\Rightarrow C=\dfrac{30-22}{3}=\dfrac83$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $\displaystyle\int_{2}^{4}f(x)\,dx$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$\displaystyle\int_2^4f(x)\,dx=F(4)-F(2)$, והקבוע $C$ מתבטל.`, String.raw`$F(4)-C=\dfrac{128}{3}+24-8+2\ln 3$ ו-$F(2)-C=\dfrac{22}{3}$.`],
      check: { kind: 'numeric', answer: 53.53055791, tol: 0.006, verify: "integrate('(2*x^3+x^2-5*x+4)/(x-1)', 2, 4)" },
      short: String.raw`$\left(\dfrac{128}{3}+16+2\ln 3\right)-\dfrac{22}{3}=\dfrac{154}{3}+2\ln 3\approx 53.53$.`,
      full: [
        String.raw`בגבול העליון: $\dfrac{2\cdot 64}{3}+\dfrac{3\cdot 16}{2}-8+2\ln 3=\dfrac{128}{3}+16+2\ln 3$.`,
        String.raw`בגבול התחתון: $\dfrac{16}{3}+6-4+2\ln 1=\dfrac{22}{3}$.`,
        String.raw`ההפרש: $\dfrac{128-22}{3}+16+2\ln 3=\dfrac{106}{3}+16+2\ln 3=\dfrac{154}{3}+2\ln 3$.`,
        String.raw`$\dfrac{154}{3}+2\ln 3\approx 51.333+2.197\approx 53.53$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את $\displaystyle\int_{-1}^{0}f(x)\,dx$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הקטע $[-1,0]$ נמצא בתחום $x<1$, ושם $x-1<0$. מה הפונקציה הקדומה של $\dfrac{2}{x-1}$ בתחום הזה?`,
        String.raw`משתמשים ב-$2\ln|x-1|$: עבור $x=0$ מקבלים $2\ln 1$, ועבור $x=-1$ מקבלים $2\ln 2$.`,
      ],
      check: { kind: 'numeric', answer: -4.219627694, tol: 0.006, verify: "integrate('(2*x^3+x^2-5*x+4)/(x-1)', -1, 0)" },
      short: String.raw`$\left[\dfrac{2x^{3}}{3}+\dfrac{3x^{2}}{2}-2x+2\ln|x-1|\right]_{-1}^{0}=0-\left(\dfrac{17}{6}+2\ln 2\right)\approx -4.22$.`,
      full: [
        String.raw`בתחום $x<1$ הפונקציה הקדומה היא $\dfrac{2x^{3}}{3}+\dfrac{3x^{2}}{2}-2x+2\ln|x-1|$ (עם ערך מוחלט, כי $x-1<0$).`,
        String.raw`בגבול העליון $x=0$: $0+0-0+2\ln 1=0$.`,
        String.raw`בגבול התחתון $x=-1$: $-\dfrac23+\dfrac32+2+2\ln 2=\dfrac{17}{6}+2\ln 2$.`,
        String.raw`$\displaystyle\int_{-1}^{0}f(x)\,dx=0-\left(\dfrac{17}{6}+2\ln 2\right)\approx -4.22$.`,
        String.raw`שימו לב: אי אפשר לחשב אינטגרל מסוים של $f$ בקטע שמכיל את $x=1$, כי שם הפונקציה אינה מוגדרת.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'c5i-11',
  level: 3,
  topicId: T,
  subtopicIds: INT_DEF,
  intro: String.raw`נתונות הפונקציות $f(x)=\dfrac{4e^{2x}}{e^{2x}+1}$ ו-$g(x)=\dfrac{4}{e^{2x}+1}$, המוגדרות לכל $x$. בשרטוט מוצג גרף הפונקציה $f$.`,
  diagram: {
    kind: 'plot',
    xRange: [-3, 3.5],
    yRange: [-0.6, 4.8],
    functions: [{ expr: '4*exp(2*x)/(exp(2*x)+1)', label: 'f' }],
    asymptotes: [{ y: 4 }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3, 3.5],
    yRange: [-0.6, 4.8],
    functions: [
      { expr: '4*exp(2*x)/(exp(2*x)+1)', label: 'f' },
      { expr: '4/(exp(2*x)+1)', label: 'g', dashed: true },
    ],
    asymptotes: [{ y: 4 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו $\displaystyle\int f(x)\,dx$?`,
      hints: [String.raw`גזרו את המכנה: $\left(e^{2x}+1\right)'=2e^{2x}$.`, String.raw`$f(x)=2\cdot\dfrac{2e^{2x}}{e^{2x}+1}$, כלומר פעמיים "נגזרת המכנה חלקי המכנה".`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$4\ln\left(e^{2x}+1\right)+C$`,
          String.raw`$2\ln\left(e^{2x}+1\right)+C$`,
          String.raw`$2e^{2x}\ln\left(e^{2x}+1\right)+C$`,
          String.raw`$\dfrac{2e^{2x}}{\frac12e^{2x}+x}+C$`,
        ],
        correct: 1,
      },
      short: String.raw`$f(x)=2\cdot\dfrac{\left(e^{2x}+1\right)'}{e^{2x}+1}$, ולכן $\displaystyle\int f(x)\,dx=2\ln\left(e^{2x}+1\right)+C$.`,
      full: [
        String.raw`נסמן $u(x)=e^{2x}+1$. אז $u'(x)=2e^{2x}$.`,
        String.raw`$f(x)=\dfrac{4e^{2x}}{e^{2x}+1}=2\cdot\dfrac{u'(x)}{u(x)}$.`,
        String.raw`$\displaystyle\int f(x)\,dx=2\ln|u(x)|+C=2\ln\left(e^{2x}+1\right)+C$, כי $e^{2x}+1>0$.`,
        String.raw`בדיקה: $\left(2\ln(e^{2x}+1)\right)'=2\cdot\dfrac{2e^{2x}}{e^{2x}+1}=f(x)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $\displaystyle\int_{0}^{\ln 3}f(x)\,dx$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$e^{2\ln 3}=9$, ולכן בגבול העליון מקבלים $2\ln 10$.`, String.raw`בגבול התחתון: $2\ln\left(e^{0}+1\right)=2\ln 2$. הפרש לוגריתמים הוא לוגריתם של מנה.`],
      check: { kind: 'numeric', answer: 3.218875825, tol: 0.006, verify: "integrate('4*exp(2*x)/(exp(2*x)+1)', 0, log(3))" },
      short: String.raw`$\Big[2\ln\left(e^{2x}+1\right)\Big]_0^{\ln 3}=2\ln 10-2\ln 2=2\ln 5\approx 3.22$.`,
      full: [
        String.raw`$F(x)=2\ln\left(e^{2x}+1\right)$.`,
        String.raw`$F(\ln 3)=2\ln(9+1)=2\ln 10$, ו-$F(0)=2\ln(1+1)=2\ln 2$.`,
        String.raw`$\displaystyle\int_0^{\ln 3}f(x)\,dx=2\ln 10-2\ln 2=2\ln\dfrac{10}{2}=2\ln 5\approx 3.22$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הראו כי $f(x)+g(x)=4$ לכל $x$, והיעזרו בכך כדי לחשב את $\displaystyle\int_{0}^{\ln 3}g(x)\,dx$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`לשתי הפונקציות אותו מכנה. חברו את המונים.`,
        String.raw`$g(x)=4-f(x)$, ולכן $\displaystyle\int_0^{\ln 3}g(x)\,dx=\int_0^{\ln 3}4\,dx-\int_0^{\ln 3}f(x)\,dx$.`,
      ],
      check: { kind: 'numeric', answer: 1.17557333, tol: 0.006, verify: "integrate('4/(exp(2*x)+1)', 0, log(3))" },
      short: String.raw`$f+g=\dfrac{4e^{2x}+4}{e^{2x}+1}=4$; $\displaystyle\int_0^{\ln 3}g\,dx=4\ln 3-2\ln 5\approx 1.18$.`,
      full: [
        String.raw`$f(x)+g(x)=\dfrac{4e^{2x}+4}{e^{2x}+1}=\dfrac{4\left(e^{2x}+1\right)}{e^{2x}+1}=4$.`,
        String.raw`לכן $g(x)=4-f(x)$. ל-$g$ עצמה המונה אינו נגזרת המכנה, ולכן אי אפשר לחשב את האינטגרל שלה ישירות בכלל של $\ln$.`,
        String.raw`$\displaystyle\int_0^{\ln 3}g(x)\,dx=\int_0^{\ln 3}4\,dx-\int_0^{\ln 3}f(x)\,dx=4\ln 3-2\ln 5$.`,
        String.raw`$4\ln 3-2\ln 5\approx 4.394-3.219\approx 1.18$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את הערך של $k$ ($k>0$) שעבורו $\displaystyle\int_{0}^{k}f(x)\,dx=2\ln 13$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`חשבו את האינטגרל כביטוי ב-$k$: $2\ln\left(e^{2k}+1\right)-2\ln 2=2\ln\dfrac{e^{2k}+1}{2}$.`,
        String.raw`$\dfrac{e^{2k}+1}{2}=13$. בודדו את $e^{2k}$ והפעילו $\ln$.`,
      ],
      check: { kind: 'numeric', answer: 1.609437912, tol: 0.006, verify: "root('2*log(exp(2*x)+1) - 2*log(exp(0)+1) - 2*log(13)', 0, 5)" },
      short: String.raw`$\dfrac{e^{2k}+1}{2}=13\Rightarrow e^{2k}=25\Rightarrow k=\ln 5\approx 1.61$.`,
      full: [
        String.raw`$\displaystyle\int_0^kf(x)\,dx=2\ln\left(e^{2k}+1\right)-2\ln 2=2\ln\dfrac{e^{2k}+1}{2}$.`,
        String.raw`$2\ln\dfrac{e^{2k}+1}{2}=2\ln 13\Rightarrow\dfrac{e^{2k}+1}{2}=13$.`,
        String.raw`$e^{2k}=25\Rightarrow 2k=\ln 25\Rightarrow k=\dfrac{\ln 25}{2}=\ln 5$.`,
        String.raw`$k=\ln 5\approx 1.61$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'c5i-12',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-integrals', 'calc-antiderivative', 'calc-function-relations'],
  intro: String.raw`הפונקציה $f(x)$ מוגדרת בתחום $x>-\dfrac12$, והנגזרת השנייה שלה היא $f''(x)=\dfrac{4}{(2x+1)^{2}}$. שיפוע המשיק לגרף $f$ בנקודה שבה $x=0$ הוא $1$, והגרף של $f$ עובר בנקודה $(0,2)$. בשרטוט מוצג גרף הנגזרת השנייה $f''$.`,
  diagram: {
    kind: 'plot',
    xRange: [-1, 3.2],
    yRange: [-0.5, 7],
    functions: [{ expr: '4/(2*x+1)^2', domain: [-0.1, 3.2], label: "f''" }],
    asymptotes: [{ x: -0.5 }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1, 2.2],
    yRange: [-0.5, 7],
    functions: [{ expr: '3*x - log(2*x+1) + 2', domain: [-0.49, 2.2], label: 'f' }],
    points: [{ x: -0.1667, y: 1.9055, label: 'min' }, { x: 0, y: 2 }],
    asymptotes: [{ x: -0.5 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $f'(x)$, וחשבו את $f'(1)$.`,
      hints: [
        String.raw`$f'$ היא פונקציה קדומה של $f''$. כתבו $f''(x)=4(2x+1)^{-2}$.`,
        String.raw`$f'(x)=-\dfrac{2}{2x+1}+C_1$. שיפוע המשיק ב-$x=0$ הוא $f'(0)=1$.`,
      ],
      check: { kind: 'numeric', answer: 2.333333333, verify: "1 + integrate('4/(2*x+1)^2', 0, 1)" },
      short: String.raw`$f'(x)=3-\dfrac{2}{2x+1}$, ולכן $f'(1)=3-\dfrac23=\dfrac73$.`,
      full: [
        String.raw`$f'(x)=\displaystyle\int 4(2x+1)^{-2}\,dx=4\cdot\dfrac{(2x+1)^{-1}}{-1\cdot 2}+C_1=-\dfrac{2}{2x+1}+C_1$.`,
        String.raw`שיפוע המשיק ב-$x=0$ הוא $f'(0)$: $-2+C_1=1\Rightarrow C_1=3$.`,
        String.raw`$f'(x)=3-\dfrac{2}{2x+1}$.`,
        String.raw`$f'(1)=3-\dfrac23=\dfrac73$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $f(x)$, וחשבו את $f(1)$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$\displaystyle\int\dfrac{2}{2x+1}\,dx=\ln|2x+1|+C$: המונה הוא בדיוק נגזרת המכנה.`,
        String.raw`$f(x)=3x-\ln(2x+1)+C_2$. הציבו את הנקודה $(0,2)$.`,
      ],
      check: { kind: 'numeric', answer: 3.901387711, tol: 0.006, verify: "2 + integrate('3 - 2/(2*x+1)', 0, 1)" },
      short: String.raw`$f(x)=3x-\ln(2x+1)+2$, ולכן $f(1)=5-\ln 3\approx 3.90$.`,
      full: [
        String.raw`$f(x)=\displaystyle\int\left(3-\dfrac{2}{2x+1}\right)dx=3x-\ln|2x+1|+C_2$.`,
        String.raw`בתחום $x>-\dfrac12$ מתקיים $2x+1>0$, ולכן $f(x)=3x-\ln(2x+1)+C_2$.`,
        String.raw`$f(0)=2$: $0-\ln 1+C_2=2\Rightarrow C_2=2$.`,
        String.raw`$f(x)=3x-\ln(2x+1)+2$, ו-$f(1)=3-\ln 3+2=5-\ln 3\approx 3.90$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הקיצון של $f$, וקבעו את סוגה.`,
      hints: [String.raw`פתרו $f'(x)=0$: $3=\dfrac{2}{2x+1}$.`, String.raw`לקביעת הסוג: מה הסימן של $f''(x)$ בכל התחום?`],
      check: { kind: 'numeric', answer: -0.166666667, tol: 0.004, verify: "root('3 - 2/(2*x+1)', -0.4, 1)" },
      short: String.raw`$2x+1=\dfrac23\Rightarrow x=-\dfrac16$; $f''>0$ ולכן מינימום.`,
      full: [
        String.raw`$f'(x)=0$: $3-\dfrac{2}{2x+1}=0\Rightarrow 2x+1=\dfrac23\Rightarrow x=-\dfrac16$.`,
        String.raw`$-\dfrac16>-\dfrac12$, ולכן הנקודה בתחום ההגדרה.`,
        String.raw`$f''(x)=\dfrac{4}{(2x+1)^{2}}>0$ לכל $x$ בתחום, ובפרט ב-$x=-\dfrac16$. לכן זו נקודת מינימום.`,
        String.raw`מכיוון ש-$f''>0$ בכל התחום, הפונקציה קעורה כלפי מעלה ($\cup$) ואין לה נקודות פיתול.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את $\displaystyle\int_{-\frac16}^{1}f'(x)\,dx$ בלי למצוא פונקציה קדומה חדשה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`פונקציה קדומה של $f'$ היא $f$ עצמה: $\displaystyle\int_a^bf'(x)\,dx=f(b)-f(a)$.`,
        String.raw`$f\left(-\dfrac16\right)=-\dfrac12-\ln\dfrac23+2$, ואת $f(1)$ חישבתם בסעיף ב.`,
      ],
      check: { kind: 'numeric', answer: 1.995922604, tol: 0.006, verify: "integrate('3 - 2/(2*x+1)', -1/6, 1)" },
      short: String.raw`$f(1)-f\left(-\dfrac16\right)=(5-\ln 3)-\left(\dfrac32-\ln\dfrac23\right)=\dfrac72+\ln 2-2\ln 3\approx 2.00$.`,
      full: [
        String.raw`$\displaystyle\int_{-\frac16}^{1}f'(x)\,dx=f(1)-f\left(-\dfrac16\right)$.`,
        String.raw`$f(1)=5-\ln 3$.`,
        String.raw`$f\left(-\dfrac16\right)=3\cdot\left(-\dfrac16\right)-\ln\dfrac23+2=\dfrac32-\ln\dfrac23$.`,
        String.raw`ההפרש: $5-\ln 3-\dfrac32+\ln\dfrac23=\dfrac72+\ln 2-2\ln 3\approx 1.996\approx 2.00$.`,
        String.raw`המשמעות: האינטגרל של הנגזרת הוא השינוי בערך הפונקציה, מנקודת המינימום ועד $x=1$.`,
      ],
    },
  ],
};

export const calc582Integrals: ExerciseSet = {
  id: 'calc582-integrals',
  questionnaire: '35582',
  title: 'אינטגרלים של eˣ ו-1/x',
  topicIds: ['differential-integral'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
