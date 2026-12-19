import type { Exercise, ExerciseSet, PlotDiagram } from './types';

/**
 * סט מסכם: חדו״א של מעריכיות ולוגריתמים (שאלון 35582, שאלות 4–5).
 * 1–2 צעד אחד · 3–6 שניים-שלושה סעיפים · 7–12 שאלות מלאות בסגנון בגרות:
 * חקירה, משיקים (גם מנקודה חיצונית), הקשר f/f′/f″, פרמטר, קיצון, שטחים ונפח סיבוב.
 */

const T = 'differential-integral';
const ROUND = '(אפשר לעגל לשתי ספרות אחרי הנקודה)';

type Fn = PlotDiagram['functions'][number];

/** Vertical segment x = x0 between the heights a and b, drawn as a very steep line on a tiny domain. */
function vseg(x0: number, a: number, b: number, dashed = true): Fn {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  return { expr: `${lo} + (x - (${x0})) * 20000`, domain: [x0, x0 + (hi - lo) / 20000], dashed };
}

/** Horizontal segment y = y0 between x = a and x = b. */
function hseg(y0: number, a: number, b: number, dashed = true): Fn {
  return { expr: `${y0}`, domain: [a, b], dashed };
}

/* ---------- 1 ---------- */

const e1: Exercise = {
  id: 'c5x-1',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-integrals', 'calc-area'],
  intro: String.raw`נתונה הפונקציה $f(x)=6e^{-\frac{x}{2}}$. השטח המסומן בשרטוט מוגבל על ידי גרף הפונקציה, ציר $x$, ציר $y$ והישר $x=2\ln 3$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.8, 4],
    yRange: [-0.8, 7.5],
    functions: [{ expr: '6*exp(-x/2)', domain: [-0.4, 4] }, vseg(2.1972, 0, 2, false)],
    shade: [{ between: '6*exp(-x/2)', from: 0, to: 2.1972 }],
    labels: [{ at: [0.9, 4.6], text: 'f' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המסומן.`,
      hints: [
        String.raw`הפונקציה חיובית לכל $x$, ולכן השטח הוא $\displaystyle\int_0^{2\ln 3}6e^{-\frac{x}{2}}dx$.`,
        String.raw`$\displaystyle\int e^{ax}dx=\frac1ae^{ax}+C$, וכאן $a=-\dfrac12$. זכרו ש-$e^{-\ln 3}=\dfrac13$.`,
      ],
      check: { kind: 'numeric', answer: 8, verify: "integrate('6*exp(-x/2)', 0, 2*log(3))" },
      short: String.raw`$S=\Big[-12e^{-\frac{x}{2}}\Big]_0^{2\ln 3}=-12\cdot\dfrac13+12=8$.`,
      full: [
        String.raw`הפונקציה חיובית, ולכן $S=\displaystyle\int_0^{2\ln 3}6e^{-\frac{x}{2}}dx$.`,
        String.raw`פונקציה קדומה: $6\cdot\dfrac{1}{-\frac12}e^{-\frac{x}{2}}=-12e^{-\frac{x}{2}}$ (מחלקים בנגזרת הפנימית $-\dfrac12$).`,
        String.raw`בהצבת $x=2\ln 3$: $e^{-\ln 3}=\dfrac13$, ולכן מתקבל $-4$. בהצבת $x=0$: $-12$.`,
        String.raw`$S=-4-(-12)=8$.`,
      ],
    },
  ],
};

/* ---------- 2 ---------- */

const e2: Exercise = {
  id: 'c5x-2',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-volume', 'calc-integrals'],
  intro: String.raw`השטח המוגבל על ידי גרף הפונקציה $f(x)=e^{x}$, ציר $x$, ציר $y$ והישר $x=\ln 3$ מסתובב סביב ציר $x$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-1.2, 1.8],
    yRange: [-0.5, 4.5],
    functions: [{ expr: 'exp(x)', domain: [-1.2, 1.45] }, vseg(1.0986, 0, 3, false)],
    shade: [{ between: 'exp(x)', from: 0, to: 1.0986 }],
    labels: [{ at: [1.42, 3.7], text: 'f' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את נפח גוף הסיבוב שנוצר. ${ROUND}`,
      hints: [
        String.raw`נפח גוף סיבוב סביב ציר $x$: $V=\pi\displaystyle\int_a^b\big[f(x)\big]^2dx$.`,
        String.raw`$\big(e^{x}\big)^2=e^{2x}$, ו-$\displaystyle\int e^{2x}dx=\frac12e^{2x}+C$. זכרו ש-$e^{2\ln 3}=9$.`,
      ],
      check: { kind: 'numeric', answer: 12.566370614, tol: 0.005, verify: "pi*integrate('(exp(x))^2', 0, log(3))" },
      short: String.raw`$V=\pi\displaystyle\int_0^{\ln 3}e^{2x}dx=\pi\Big[\tfrac12e^{2x}\Big]_0^{\ln 3}=\pi\cdot\frac{9-1}{2}=4\pi\approx 12.57$.`,
      full: [
        String.raw`$V=\pi\displaystyle\int_0^{\ln 3}\big(e^{x}\big)^2dx=\pi\int_0^{\ln 3}e^{2x}dx$.`,
        String.raw`פונקציה קדומה של $e^{2x}$ היא $\dfrac12e^{2x}$.`,
        String.raw`$e^{2\ln 3}=\big(e^{\ln 3}\big)^2=9$ ו-$e^{0}=1$, ולכן $V=\pi\left(\dfrac92-\dfrac12\right)=4\pi\approx 12.57$.`,
      ],
    },
  ],
};

/* ---------- 3 ---------- */

const e3: Exercise = {
  id: 'c5x-3',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-second-derivative', 'calc-volume'],
  intro: String.raw`נתונה הפונקציה $f(x)=e^{2-x}$. הנקודה $A$ נמצאת על גרף הפונקציה, ושיעור ה-$x$ שלה הוא $2$. מעבירים משיק לגרף בנקודה $A$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.8, 4.5],
    yRange: [-1, 8],
    functions: [{ expr: 'exp(2-x)', domain: [-0.05, 4.5] }],
    points: [{ x: 2, y: 1, label: 'A' }],
    labels: [{ at: [0.75, 4.6], text: 'f' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.8, 4.5],
    yRange: [-1, 8],
    functions: [
      { expr: 'exp(2-x)', domain: [-0.05, 4.5] },
      { expr: '3-x', domain: [-0.5, 3.6], dashed: true },
    ],
    shade: [{ between: ['exp(2-x)', '3-x'], from: 0, to: 2 }],
    points: [{ x: 2, y: 1, label: 'A' }],
    labels: [{ at: [0.75, 4.6], text: 'f' }, { at: [3.3, 0.35], text: 'y=3-x' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המשיק לגרף הפונקציה בנקודה $A$?`,
      hints: [
        String.raw`מצאו את שיעור ה-$y$ של $A$: $f(2)=e^{0}$.`,
        String.raw`$f'(x)=-e^{2-x}$ (נגזרת פנימית $-1$). השיפוע הוא $f'(2)$, ומשוואת הישר: $y-y_A=m(x-x_A)$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$y=x-1$`, String.raw`$y=-x+2$`, String.raw`$y=-x+3$`, String.raw`$y=-e^{2}x+1$`], correct: 2 },
      short: String.raw`$A(2,1)$, $f'(2)=-e^{0}=-1$, ולכן $y-1=-(x-2)$, כלומר $y=-x+3$.`,
      full: [
        String.raw`$f(2)=e^{2-2}=1$, ולכן $A(2,1)$.`,
        String.raw`$f'(x)=e^{2-x}\cdot(-1)=-e^{2-x}$, ולכן שיפוע המשיק הוא $f'(2)=-1$.`,
        String.raw`$y-1=-1\cdot(x-2)\ \Rightarrow\ y=-x+3$.`,
        String.raw`הטעות הנפוצה: לשכוח את הנגזרת הפנימית ולקבל שיפוע $+1$ (ואז $y=x-1$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`השטח המוגבל על ידי גרף הפונקציה, המשיק וציר $y$ מסתובב סביב ציר $x$. חשבו את נפח גוף הסיבוב. ${ROUND}`,
      hints: [
        String.raw`$f''(x)=e^{2-x}>0$, ולכן הגרף קעור כלפי מעלה ונמצא מעל המשיק. בין $x=0$ ל-$x=2$ גם הגרף וגם המשיק מעל ציר $x$.`,
        String.raw`הנפח הוא הפרש של שני גופי סיבוב: $V=\pi\displaystyle\int_0^2\Big(\big[f(x)\big]^2-(3-x)^2\Big)dx$.`,
        String.raw`$\big(e^{2-x}\big)^2=e^{4-2x}$, שהקדומה שלה $-\dfrac12e^{4-2x}$; הקדומה של $(3-x)^2$ היא $-\dfrac{(3-x)^3}{3}$.`,
      ],
      check: { kind: 'numeric', answer: 56.964640864, tol: 0.005, verify: "pi*integrate('(exp(2-x))^2 - (3-x)^2', 0, 2)" },
      short: String.raw`$V=\pi\displaystyle\int_0^2\big(e^{4-2x}-(3-x)^2\big)dx=\pi\left(\frac{e^4-1}{2}-\frac{26}{3}\right)=\pi\left(\frac{e^4}{2}-\frac{55}{6}\right)\approx 56.96$.`,
      full: [
        String.raw`הגרף קעור כלפי מעלה ($f''(x)=e^{2-x}>0$), ולכן הוא מעל המשיק. השטח מוגבל בין ציר $y$ ($x=0$) לנקודת ההשקה ($x=2$), ושם $f(x)\ge 3-x>0$.`,
        String.raw`הנפח הוא נפח הגוף שיוצר הגרף פחות נפח הגוף שיוצר המשיק: $V=\pi\displaystyle\int_0^2\Big(e^{4-2x}-(3-x)^2\Big)dx$.`,
        String.raw`$\displaystyle\int_0^2e^{4-2x}dx=\Big[-\tfrac12e^{4-2x}\Big]_0^2=-\frac12+\frac{e^4}{2}=\frac{e^4-1}{2}$.`,
        String.raw`$\displaystyle\int_0^2(3-x)^2dx=\Big[-\tfrac{(3-x)^3}{3}\Big]_0^2=-\frac13+9=\frac{26}{3}$.`,
        String.raw`$V=\pi\left(\dfrac{e^4-1}{2}-\dfrac{26}{3}\right)=\pi\left(\dfrac{e^4}{2}-\dfrac{55}{6}\right)\approx 56.96$.`,
        String.raw`שימו לב: מחסרים את ריבועי הפונקציות, לא מעלים בריבוע את ההפרש.`,
      ],
    },
  ],
};

/* ---------- 4 ---------- */

const e4: Exercise = {
  id: 'c5x-4',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-function-relations', 'calc-antiderivative', 'calc-second-derivative'],
  intro: String.raw`הפונקציה $f(x)$ מוגדרת לכל $x$, ונגזרתה היא $f'(x)=\dfrac{2x-6}{x^2-6x+10}$. נתון כי $f(3)=2$. בשרטוט מוצג קטע קצר מגרף **הנגזרת** $f'$.`,
  diagram: {
    kind: 'plot',
    xRange: [-2, 9.5],
    yRange: [-1.6, 1.6],
    functions: [{ expr: '(2*x-6)/(x^2-6*x+10)', domain: [6, 9.5] }],
    labels: [{ at: [7.6, 0.75], text: "f'" }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-2, 9.5],
    yRange: [-1.6, 1.6],
    functions: [{ expr: '(2*x-6)/(x^2-6*x+10)', domain: [-2, 9.5] }],
    points: [
      { x: 3, y: 0, label: '3' },
      { x: 2, y: -1 },
      { x: 4, y: 1 },
    ],
    labels: [{ at: [7.6, 0.75], text: "f'" }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מה יש לפונקציה $f$ ב-$x=3$?`,
      hints: [
        String.raw`המכנה $x^2-6x+10=(x-3)^2+1$ חיובי לכל $x$, ולכן סימן $f'$ נקבע לפי המונה $2x-6$.`,
        String.raw`בדקו את סימן $f'$ משמאל ל-$3$ ומימין ל-$3$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`נקודת מקסימום, כי $f'$ עוברת מחיובית לשלילית`, String.raw`נקודת מינימום, כי $f'$ עוברת משלילית לחיובית`, String.raw`נקודת פיתול, כי $f'(3)=0$`],
        correct: 1,
      },
      short: String.raw`המכנה חיובי תמיד; $2x-6<0$ עבור $x<3$ ו-$2x-6>0$ עבור $x>3$, ולכן $f$ יורדת ואז עולה: מינימום ב-$x=3$.`,
      full: [
        String.raw`$x^2-6x+10=(x-3)^2+1>0$ לכל $x$, ולכן סימן $f'(x)$ הוא סימן המונה $2x-6$.`,
        String.raw`עבור $x<3$: $f'(x)<0$ ו-$f$ יורדת. עבור $x>3$: $f'(x)>0$ ו-$f$ עולה.`,
        String.raw`$f$ עוברת מירידה לעלייה ב-$x=3$, ולכן זו נקודת מינימום: $(3,2)$.`,
        String.raw`$f'(3)=0$ לבדו אינו מספיק כדי לקבוע את סוג הנקודה – צריך את החלפת הסימן.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $f(x)$ וחשבו את $f(5)$. ${ROUND}`,
      hints: [
        String.raw`שימו לב שהמונה הוא הנגזרת של המכנה: $(x^2-6x+10)'=2x-6$.`,
        String.raw`$\displaystyle\int\frac{g'(x)}{g(x)}dx=\ln|g(x)|+C$. את $C$ מוצאים מהנתון $f(3)=2$.`,
      ],
      check: { kind: 'numeric', answer: 3.609437912, tol: 0.005, verify: "2 + integrate('(2*x-6)/(x^2-6*x+10)', 3, 5)" },
      short: String.raw`$f(x)=\ln(x^2-6x+10)+C$; $f(3)=\ln 1+C=2\Rightarrow C=2$; $f(5)=\ln 5+2\approx 3.61$.`,
      full: [
        String.raw`המונה הוא נגזרת המכנה, ולכן $f(x)=\displaystyle\int\frac{2x-6}{x^2-6x+10}dx=\ln(x^2-6x+10)+C$ (המכנה חיובי, אין צורך בערך מוחלט).`,
        String.raw`$f(3)=\ln(9-18+10)+C=\ln 1+C=C$, ולכן $C=2$.`,
        String.raw`$f(x)=\ln(x^2-6x+10)+2$.`,
        String.raw`$f(5)=\ln(25-30+10)+2=\ln 5+2\approx 3.61$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לגרף הפונקציה $f$ יש שתי נקודות פיתול. מצאו את שיעור ה-$x$ של הימנית מביניהן.`,
      hints: [
        String.raw`נקודות הפיתול של $f$ הן הנקודות שבהן $f''$ מתאפסת ומחליפה סימן. גזרו את $f'$ לפי כלל המנה.`,
        String.raw`$f''(x)=\dfrac{2(x^2-6x+10)-(2x-6)^2}{(x^2-6x+10)^2}$. פשטו את המונה והשוו לאפס.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: "root('2*(x^2-6*x+10) - (2*x-6)^2', 3, 6)" },
      short: String.raw`$f''(x)=\dfrac{-2(x-2)(x-4)}{(x^2-6x+10)^2}$ מתאפסת ומחליפה סימן ב-$x=2$ וב-$x=4$; הימנית: $x=4$.`,
      full: [
        String.raw`כלל המנה: $f''(x)=\dfrac{2(x^2-6x+10)-(2x-6)(2x-6)}{(x^2-6x+10)^2}$.`,
        String.raw`המונה: $2x^2-12x+20-(4x^2-24x+36)=-2x^2+12x-16=-2(x-2)(x-4)$.`,
        String.raw`$f''(x)=0$ כאשר $x=2$ או $x=4$. המכנה חיובי, והמונה חיובי רק עבור $2<x<4$.`,
        String.raw`$f''$ מחליפה סימן בשתי הנקודות, ולכן שתיהן נקודות פיתול. הימנית: $x=4$ (שם ל-$f'$ יש מקסימום, כפי שנראה בגרף הנגזרת המלא).`,
      ],
    },
  ],
};

/* ---------- 5 ---------- */

const e5: Exercise = {
  id: 'c5x-5',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-investigation', 'calc-second-derivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln x+\dfrac{a}{x}$ בתחום $x>0$, כאשר $a$ פרמטר. המשיק לגרף הפונקציה בנקודה שבה $x=1$ מקביל לישר $y=-2x$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.8, 10],
    yRange: [-0.8, 9],
    functions: [{ expr: 'log(x)+3/x', domain: [0.36, 0.8] }],
    labels: [{ at: [0.95, 7.2], text: 'f' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.8, 10],
    yRange: [-0.8, 9],
    functions: [{ expr: 'log(x)+3/x', domain: [0.36, 10] }],
    points: [
      { x: 3, y: 2.0986, label: 'min' },
      { x: 6, y: 2.2918 },
    ],
    labels: [{ at: [0.95, 7.2], text: 'f' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $a$.`,
      hints: [
        String.raw`ישרים מקבילים הם בעלי אותו שיפוע, ולכן $f'(1)=-2$.`,
        String.raw`$f'(x)=\dfrac1x-\dfrac{a}{x^2}$. הציבו $x=1$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: "root('1/1 - x/1^2 - (-2)', 0, 10)" },
      short: String.raw`$f'(x)=\dfrac1x-\dfrac{a}{x^2}$; $f'(1)=1-a=-2$, ולכן $a=3$.`,
      full: [
        String.raw`$\left(\dfrac{a}{x}\right)'=-\dfrac{a}{x^2}$, ולכן $f'(x)=\dfrac1x-\dfrac{a}{x^2}$.`,
        String.raw`שיפוע הישר $y=-2x$ הוא $-2$, ולכן $f'(1)=-2$.`,
        String.raw`$1-a=-2\ \Rightarrow\ a=3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הציבו את ערך $a$ שמצאתם. מצאו את שיעור ה-$y$ של נקודת המינימום של הפונקציה. ${ROUND}`,
      hints: [
        String.raw`הביאו את $f'$ למכנה משותף: $f'(x)=\dfrac{x-3}{x^2}$.`,
        String.raw`הנגזרת מתאפסת ב-$x=3$. בדקו שהיא עוברת משלילית לחיובית, והציבו $x=3$ ב-$f$.`,
      ],
      check: { kind: 'numeric', answer: 2.098612289, tol: 0.005, verify: "log(root('1/x - 3/x^2', 1, 10)) + 3/root('1/x - 3/x^2', 1, 10)" },
      short: String.raw`$f'(x)=\dfrac{x-3}{x^2}=0\Rightarrow x=3$ (מינימום), ו-$f(3)=\ln 3+1\approx 2.10$.`,
      full: [
        String.raw`$f(x)=\ln x+\dfrac3x$, ו-$f'(x)=\dfrac1x-\dfrac3{x^2}=\dfrac{x-3}{x^2}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ x=3$. המכנה חיובי, ולכן $f'<0$ עבור $0<x<3$ ו-$f'>0$ עבור $x>3$.`,
        String.raw`$f$ יורדת ואז עולה: מינימום ב-$x=3$.`,
        String.raw`$f(3)=\ln 3+\dfrac33=\ln 3+1\approx 2.10$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`באיזה תחום גרף הפונקציה קעור כלפי מעלה ($\cup$)?`,
      hints: [
        String.raw`גזרו את $f'(x)=\dfrac1x-\dfrac3{x^2}$ פעם נוספת.`,
        String.raw`$f''(x)=-\dfrac1{x^2}+\dfrac6{x^3}=\dfrac{6-x}{x^3}$. הגרף קעור כלפי מעלה כאשר $f''(x)>0$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$0<x<6$`, String.raw`$x>6$`, String.raw`$0<x<3$`, String.raw`$x>3$`], correct: 0 },
      short: String.raw`$f''(x)=\dfrac{6-x}{x^3}>0$ כאשר $0<x<6$ (ב-$x=6$ נקודת פיתול).`,
      full: [
        String.raw`$f''(x)=-\dfrac{1}{x^2}+\dfrac{6}{x^3}=\dfrac{6-x}{x^3}$.`,
        String.raw`בתחום $x>0$ המכנה חיובי, ולכן $f''(x)>0$ כאשר $6-x>0$, כלומר $0<x<6$.`,
        String.raw`עבור $x>6$: $f''<0$ והגרף קעור כלפי מטה ($\cap$). ב-$x=6$ יש נקודת פיתול.`,
        String.raw`שימו לב: התחום $0<x<3$ הוא תחום הירידה, לא תחום הקעירות.`,
      ],
    },
  ],
};

/* ---------- 6 ---------- */

const e6: Exercise = {
  id: 'c5x-6',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-polynomial-division', 'calc-area', 'calc-volume'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x+2}{x+1}$ בתחום $x>-1$. השטח המסומן בשרטוט מוגבל על ידי גרף הפונקציה, ציר $x$, ציר $y$ והישר $x=2$.`,
  diagram: {
    kind: 'plot',
    xRange: [-1.2, 3.2],
    yRange: [-0.5, 4],
    functions: [{ expr: '(x+2)/(x+1)', domain: [-0.66, 3.2] }, vseg(2, 0, 1.3333, false)],
    shade: [{ between: '(x+2)/(x+1)', from: 0, to: 2 }],
    labels: [{ at: [-0.3, 3], text: 'f' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה ביטוי שווה ל-$f(x)$ לכל $x$ בתחום?`,
      hints: [String.raw`חלקו את המונה במכנה: כתבו $x+2=(x+1)+1$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x+\dfrac{1}{x+1}$`, String.raw`$1+\dfrac{2}{x+1}$`, String.raw`$1-\dfrac{1}{x+1}$`, String.raw`$1+\dfrac{1}{x+1}$`],
        correct: 3,
      },
      short: String.raw`$\dfrac{x+2}{x+1}=\dfrac{(x+1)+1}{x+1}=1+\dfrac{1}{x+1}$.`,
      full: [
        String.raw`$x+2=(x+1)+1$: המנה בחילוק היא $1$ והשארית $1$.`,
        String.raw`$f(x)=\dfrac{x+1}{x+1}+\dfrac{1}{x+1}=1+\dfrac{1}{x+1}$.`,
        String.raw`בדיקה ב-$x=0$: $f(0)=2$, וגם $1+\dfrac11=2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המסומן. ${ROUND}`,
      hints: [String.raw`השתמשו בצורה $f(x)=1+\dfrac{1}{x+1}$.`, String.raw`$\displaystyle\int\left(1+\frac{1}{x+1}\right)dx=x+\ln(x+1)+C$ (בתחום $x>-1$).`],
      check: { kind: 'numeric', answer: 3.098612289, tol: 0.005, verify: "integrate('(x+2)/(x+1)', 0, 2)" },
      short: String.raw`$S=\Big[x+\ln(x+1)\Big]_0^2=2+\ln 3\approx 3.10$.`,
      full: [
        String.raw`הפונקציה חיובית בתחום, ולכן $S=\displaystyle\int_0^2\left(1+\frac{1}{x+1}\right)dx$.`,
        String.raw`$S=\Big[x+\ln(x+1)\Big]_0^2=(2+\ln 3)-(0+\ln 1)$.`,
        String.raw`$S=2+\ln 3\approx 3.10$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`השטח המסומן מסתובב סביב ציר $x$. חשבו את נפח גוף הסיבוב. ${ROUND}`,
      hints: [
        String.raw`$V=\pi\displaystyle\int_0^2\left(1+\frac{1}{x+1}\right)^2dx$. פתחו את הריבוע.`,
        String.raw`$\left(1+\dfrac{1}{x+1}\right)^2=1+\dfrac{2}{x+1}+\dfrac{1}{(x+1)^2}$, ו-$\displaystyle\int(x+1)^{-2}dx=-\frac{1}{x+1}+C$.`,
      ],
      check: { kind: 'numeric', answer: 15.280365, tol: 0.005, verify: "pi*integrate('((x+2)/(x+1))^2', 0, 2)" },
      short: String.raw`$V=\pi\Big[x+2\ln(x+1)-\dfrac{1}{x+1}\Big]_0^2=\pi\left(\dfrac83+2\ln 3\right)\approx 15.28$.`,
      full: [
        String.raw`$\big[f(x)\big]^2=\left(1+\dfrac{1}{x+1}\right)^2=1+\dfrac{2}{x+1}+\dfrac{1}{(x+1)^2}$.`,
        String.raw`פונקציה קדומה: $x+2\ln(x+1)-\dfrac{1}{x+1}$.`,
        String.raw`בהצבת $x=2$: $2+2\ln 3-\dfrac13$. בהצבת $x=0$: $0+0-1=-1$.`,
        String.raw`$V=\pi\left(2+2\ln 3-\dfrac13+1\right)=\pi\left(\dfrac83+2\ln 3\right)\approx 15.28$.`,
      ],
    },
  ],
};

/* ---------- 7 ---------- */

const e7: Exercise = {
  id: 'c5x-7',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-second-derivative', 'calc-external-tangent', 'calc-area'],
  intro: String.raw`נתונה הפונקציה $f(x)=x+e^{-x}$, המוגדרת לכל $x$. בשרטוט מוצג קטע קצר מגרף הפונקציה. $O$ היא ראשית הצירים.`,
  diagram: {
    kind: 'plot',
    xRange: [-2.3, 3.4],
    yRange: [-1, 5.5],
    functions: [{ expr: 'x+exp(-x)', domain: [1.6, 3.2] }],
    labels: [{ at: [2.9, 2.5], text: 'f' }, { at: [-0.18, -0.35], text: 'O' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-2.3, 3.4],
    yRange: [-1, 5.5],
    functions: [
      { expr: 'x+exp(-x)', domain: [-2.1, 3.2] },
      { expr: '(1-e)*x', domain: [-2, 0.5], dashed: true },
    ],
    shade: [{ between: ['x+exp(-x)', '(1-e)*x'], from: -1, to: 0 }],
    points: [
      { x: -1, y: 1.7183, label: 'A' },
      { x: 0, y: 1 },
    ],
    labels: [{ at: [2.9, 2.5], text: 'f' }, { at: [0.2, -0.35], text: 'O' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת הקיצון של הפונקציה, וקבעו את סוגה.`,
      hints: [String.raw`$\big(e^{-x}\big)'=-e^{-x}$, ולכן $f'(x)=1-e^{-x}$.`, String.raw`$1-e^{-x}=0\Rightarrow e^{-x}=1\Rightarrow x=0$. בדקו את סימן $f'$ משני צדי $0$ והציבו ב-$f$.`],
      check: { kind: 'numeric', answer: 1, verify: "root('1 - exp(-x)', -1, 2) + exp(-root('1 - exp(-x)', -1, 2))" },
      short: String.raw`$f'(x)=1-e^{-x}=0\Rightarrow x=0$; $f'$ עוברת משלילית לחיובית, ולכן מינימום $(0,1)$: $y=1$.`,
      full: [
        String.raw`$f'(x)=1-e^{-x}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ e^{-x}=1\ \Rightarrow\ x=0$.`,
        String.raw`עבור $x<0$: $e^{-x}>1$ ולכן $f'<0$. עבור $x>0$: $e^{-x}<1$ ולכן $f'>0$. הפונקציה יורדת ואז עולה – מינימום.`,
        String.raw`$f(0)=0+e^{0}=1$. נקודת המינימום: $(0,1)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מה נכון לגבי קעירות גרף הפונקציה?`,
      hints: [String.raw`חשבו את $f''(x)$ ובדקו את סימנה.`, String.raw`$f''(x)=e^{-x}$. האם ביטוי זה יכול להתאפס או להיות שלילי?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`הגרף קעור כלפי מטה ($\cap$) לכל $x$`,
          String.raw`הגרף קעור כלפי מעלה ($\cup$) לכל $x$, ואין לו נקודות פיתול`,
          String.raw`$\cap$ עבור $x<0$ ו-$\cup$ עבור $x>0$, עם פיתול ב-$x=0$`,
          String.raw`$\cup$ עבור $x<0$ ו-$\cap$ עבור $x>0$, עם פיתול ב-$x=0$`,
        ],
        correct: 1,
      },
      short: String.raw`$f''(x)=e^{-x}>0$ לכל $x$, ולכן הגרף קעור כלפי מעלה תמיד ואין נקודות פיתול.`,
      full: [
        String.raw`$f'(x)=1-e^{-x}$, ולכן $f''(x)=-e^{-x}\cdot(-1)=e^{-x}$.`,
        String.raw`$e^{-x}>0$ לכל $x$, ולכן $f''(x)>0$ לכל $x$.`,
        String.raw`הגרף קעור כלפי מעלה ($\cup$) בכל תחום ההגדרה, ואין נקודות פיתול (כי $f''$ אינה מחליפה סימן).`,
        String.raw`ב-$x=0$ מתאפסת הנגזרת הראשונה, לא השנייה – זו נקודת קיצון ולא פיתול.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מראשית הצירים $O$ (שאינה על הגרף) מעבירים משיק לגרף הפונקציה. מצאו את שיעור ה-$x$ של נקודת ההשקה $A$.`,
      hints: [
        String.raw`סמנו את נקודת ההשקה $A\big(t,\ t+e^{-t}\big)$. שיפוע המשיק הוא $f'(t)=1-e^{-t}$.`,
        String.raw`השיפוע של $OA$ שווה גם ל-$\dfrac{f(t)-0}{t-0}$. השוו: $t+e^{-t}=t\big(1-e^{-t}\big)$.`,
        String.raw`אחרי פישוט: $e^{-t}(1+t)=0$, ו-$e^{-t}$ אינו מתאפס.`,
      ],
      check: { kind: 'numeric', answer: -1, verify: "root('x + exp(-x) - x*(1 - exp(-x))', -3, 0)" },
      short: String.raw`$f(t)=t\cdot f'(t)\Rightarrow t+e^{-t}=t-te^{-t}\Rightarrow e^{-t}(1+t)=0\Rightarrow t=-1$.`,
      full: [
        String.raw`נקודת ההשקה: $A\big(t,\ t+e^{-t}\big)$. משוואת המשיק: $y-f(t)=f'(t)(x-t)$.`,
        String.raw`המשיק עובר ב-$O(0,0)$: $0-f(t)=f'(t)(0-t)$, כלומר $f(t)=t\cdot f'(t)$.`,
        String.raw`$t+e^{-t}=t\big(1-e^{-t}\big)=t-te^{-t}$.`,
        String.raw`$e^{-t}+te^{-t}=0\ \Rightarrow\ e^{-t}(1+t)=0$. מכיוון ש-$e^{-t}>0$: $t=-1$.`,
        String.raw`יש משיק אחד בלבד מהראשית, ונקודת ההשקה היא $A(-1,\ e-1)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את שיפוע המשיק שמצאתם בסעיף ג. ${ROUND}`,
      hints: [String.raw`השיפוע הוא $f'(t)$ בנקודת ההשקה.`, String.raw`$f'(-1)=1-e^{-(-1)}=1-e$.`],
      check: { kind: 'numeric', answer: -1.718281828, tol: 0.005, verify: "deriv('x + exp(-x)', root('x + exp(-x) - x*(1 - exp(-x))', -3, 0))" },
      short: String.raw`$m=f'(-1)=1-e^{1}=1-e\approx -1.72$; משוואת המשיק: $y=(1-e)x$.`,
      full: [
        String.raw`$f'(x)=1-e^{-x}$, ולכן $m=f'(-1)=1-e^{1}=1-e\approx -1.72$.`,
        String.raw`המשיק עובר בראשית, ולכן משוואתו $y=(1-e)x$.`,
        String.raw`בדיקה: ב-$x=-1$ מתקבל $y=e-1$, וזה אכן $f(-1)=-1+e$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, המשיק מסעיף ג וציר $y$. ${ROUND}`,
      hints: [
        String.raw`הגרף קעור כלפי מעלה, ולכן הוא נמצא מעל המשיק. גבולות האינטגרל: מ-$x=-1$ (נקודת ההשקה) עד $x=0$ (ציר $y$).`,
        String.raw`$f(x)-(1-e)x=x+e^{-x}-x+ex=e^{-x}+ex$.`,
        String.raw`$\displaystyle\int\big(e^{-x}+ex\big)dx=-e^{-x}+\frac{e\,x^2}{2}+C$.`,
      ],
      check: { kind: 'numeric', answer: 0.359140914, tol: 0.005, verify: "integrate('x + exp(-x) - (1 - e)*x', -1, 0)" },
      short: String.raw`$S=\displaystyle\int_{-1}^{0}\big(e^{-x}+ex\big)dx=\Big[-e^{-x}+\tfrac{e x^2}{2}\Big]_{-1}^{0}=\frac{e}{2}-1\approx 0.36$.`,
      full: [
        String.raw`הגרף קעור כלפי מעלה (סעיף ב), ולכן הוא מעל המשיק. $S=\displaystyle\int_{-1}^{0}\Big(f(x)-(1-e)x\Big)dx$.`,
        String.raw`$f(x)-(1-e)x=x+e^{-x}-x+ex=e^{-x}+ex$.`,
        String.raw`$S=\Big[-e^{-x}+\dfrac{e\,x^2}{2}\Big]_{-1}^{0}$.`,
        String.raw`בהצבת $x=0$: $-1$. בהצבת $x=-1$: $-e+\dfrac{e}{2}=-\dfrac{e}{2}$.`,
        String.raw`$S=-1-\left(-\dfrac{e}{2}\right)=\dfrac{e}{2}-1\approx 0.36$.`,
      ],
    },
  ],
};

/* ---------- 8 ---------- */

const e8: Exercise = {
  id: 'c5x-8',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-second-derivative', 'calc-antiderivative', 'calc-area'],
  intro: String.raw`נתונות הפונקציות $f(x)=\ln x$ ו-$g(x)=2-\ln x$ בתחום $x>0$. הגרפים נחתכים בנקודה $A$ (ראו שרטוט). נתון כי $F(x)=x\ln x-x$ היא פונקציה קדומה של $\ln x$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.8, 9],
    yRange: [-1.6, 3.6],
    functions: [
      { expr: 'log(x)', domain: [0.21, 9] },
      { expr: '2-log(x)', domain: [0.21, 9] },
    ],
    points: [{ x: 2.7183, y: 1, label: 'A' }],
    labels: [{ at: [8.4, 2.45], text: 'f' }, { at: [8.4, -0.45], text: 'g' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.8, 9],
    yRange: [-1.6, 3.6],
    functions: [
      { expr: 'log(x)', domain: [0.21, 9] },
      { expr: '2-log(x)', domain: [0.21, 9] },
      { expr: 'x-1', domain: [0.2, 2.6], dashed: true },
      { expr: '3-x', domain: [0.2, 2.6], dashed: true },
      vseg(2.7183, 0, 1),
    ],
    shade: [
      { between: 'log(x)', from: 1, to: 2.7183 },
      { between: '2-log(x)', from: 2.7183, to: 7.3891 },
    ],
    points: [
      { x: 2.7183, y: 1, label: 'A' },
      { x: 1, y: 0 },
      { x: 1, y: 2 },
    ],
    labels: [{ at: [8.4, 2.45], text: 'f' }, { at: [8.4, -0.45], text: 'g' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $A$. ${ROUND}`,
      hints: [String.raw`השוו בין הפונקציות: $\ln x=2-\ln x$.`, String.raw`$2\ln x=2\Rightarrow\ln x=1$.`],
      check: { kind: 'numeric', answer: 2.718281828, tol: 0.005, verify: "root('log(x) - (2 - log(x))', 1, 5)" },
      short: String.raw`$\ln x=2-\ln x\Rightarrow\ln x=1\Rightarrow x=e\approx 2.72$; $A(e,1)$.`,
      full: [
        String.raw`$\ln x=2-\ln x\ \Rightarrow\ 2\ln x=2\ \Rightarrow\ \ln x=1$.`,
        String.raw`$x=e\approx 2.72$, ו-$y=\ln e=1$.`,
        String.raw`$A(e,1)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הישר $x=t$ ($t>0$) חותך את גרף $f$ בנקודה $M$ ואת גרף $g$ בנקודה $N$. המשיק לגרף $f$ בנקודה $M$ מאונך למשיק לגרף $g$ בנקודה $N$. מצאו את $t$.`,
      hints: [
        String.raw`שני ישרים (שאינם מקבילים לצירים) מאונכים כאשר מכפלת השיפועים שלהם היא $-1$.`,
        String.raw`$f'(t)=\dfrac1t$ ו-$g'(t)=-\dfrac1t$. דרשו $f'(t)\cdot g'(t)=-1$.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: "root('(1/x)*(-1/x) + 1', 0.2, 3)" },
      short: String.raw`$f'(t)\cdot g'(t)=\dfrac1t\cdot\left(-\dfrac1t\right)=-\dfrac{1}{t^2}=-1\Rightarrow t=1$ (כי $t>0$).`,
      full: [
        String.raw`$f'(x)=\dfrac1x$ ו-$g'(x)=-\dfrac1x$, ולכן שיפועי המשיקים הם $\dfrac1t$ ו-$-\dfrac1t$.`,
        String.raw`תנאי הניצבות: $\dfrac1t\cdot\left(-\dfrac1t\right)=-1\ \Rightarrow\ t^2=1$.`,
        String.raw`$t>0$, ולכן $t=1$: הנקודות הן $M(1,0)$ ו-$N(1,2)$, והשיפועים $1$ ו-$-1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף $f$, גרף $g$ וציר $x$. ${ROUND}`,
      hints: [
        String.raw`מצאו היכן כל גרף חותך את ציר $x$: $\ln x=0$ ו-$2-\ln x=0$.`,
        String.raw`השטח מורכב משני חלקים: מתחת ל-$f$ בין $x=1$ ל-$x=e$, ומתחת ל-$g$ בין $x=e$ ל-$x=e^2$.`,
        String.raw`לפי הנתון: $\displaystyle\int(2-\ln x)dx=2x-(x\ln x-x)+C=3x-x\ln x+C$.`,
      ],
      check: { kind: 'numeric', answer: 2.952492442, tol: 0.005, verify: "integrate('log(x)', 1, e) + integrate('2 - log(x)', e, e^2)" },
      short: String.raw`$S=\displaystyle\int_1^{e}\ln x\,dx+\int_e^{e^2}(2-\ln x)dx=1+(e^2-2e)=(e-1)^2\approx 2.95$.`,
      full: [
        String.raw`$f(x)=0$ ב-$x=1$, ו-$g(x)=0$ כאשר $\ln x=2$, כלומר $x=e^2$. משמאל ל-$A$ השטח מוגבל מלמעלה על ידי $f$, ומימין ל-$A$ על ידי $g$.`,
        String.raw`$S_1=\displaystyle\int_1^{e}\ln x\,dx=\Big[x\ln x-x\Big]_1^{e}=(e-e)-(0-1)=1$.`,
        String.raw`$S_2=\displaystyle\int_e^{e^2}(2-\ln x)dx=\Big[3x-x\ln x\Big]_e^{e^2}=(3e^2-2e^2)-(3e-e)=e^2-2e$.`,
        String.raw`$S=S_1+S_2=e^2-2e+1=(e-1)^2\approx 2.95$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הישר $x=e$ מחלק את השטח מסעיף ג לשני חלקים. פי כמה גדול החלק הימני מהחלק השמאלי? ${ROUND}`,
      hints: [String.raw`החלק השמאלי הוא השטח שמתחת ל-$f$ בין $x=1$ ל-$x=e$, והחלק הימני הוא השטח שמתחת ל-$g$ בין $x=e$ ל-$x=e^2$.`, String.raw`חשבו כל אחד מהאינטגרלים בנפרד וחלקו.`],
      check: { kind: 'numeric', answer: 1.952492442, tol: 0.005, verify: "integrate('2 - log(x)', e, e^2) / integrate('log(x)', 1, e)" },
      short: String.raw`$\dfrac{S_2}{S_1}=\dfrac{e^2-2e}{1}=e(e-2)\approx 1.95$.`,
      full: [
        String.raw`החלק השמאלי: $S_1=\displaystyle\int_1^{e}\ln x\,dx=1$.`,
        String.raw`החלק הימני: $S_2=\displaystyle\int_e^{e^2}(2-\ln x)dx=e^2-2e$.`,
        String.raw`$\dfrac{S_2}{S_1}=e^2-2e=e(e-2)\approx 1.95$: החלק הימני גדול כמעט פי שניים.`,
      ],
    },
  ],
};

/* ---------- 9 ---------- */

const e9: Exercise = {
  id: 'c5x-9',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-function-relations', 'calc-derivatives', 'calc-second-derivative', 'calc-antiderivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=x-\ln(x^2+1)$, המוגדרת לכל $x$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: {
    kind: 'plot',
    xRange: [-4, 6],
    yRange: [-5, 2.8],
    functions: [{ expr: 'x-log(x^2+1)', domain: [3, 5.6] }],
    labels: [{ at: [5.2, 1.25], text: 'f' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 6],
    yRange: [-5, 2.8],
    functions: [{ expr: 'x-log(x^2+1)', domain: [-2.6, 5.6] }],
    points: [
      { x: 1, y: 0.3069 },
      { x: -1, y: -1.6931 },
    ],
    labels: [{ at: [5.2, 1.25], text: 'f' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הראו כי $f'(x)=\dfrac{(x-1)^2}{x^2+1}$. כמה נקודות קיצון יש לפונקציה $f$?`,
      hints: [
        String.raw`$\big(\ln(x^2+1)\big)'=\dfrac{2x}{x^2+1}$. הביאו את $1-\dfrac{2x}{x^2+1}$ למכנה משותף.`,
        String.raw`בנקודת קיצון הנגזרת מחליפה סימן. האם $\dfrac{(x-1)^2}{x^2+1}$ יכולה להיות שלילית?`,
      ],
      check: { kind: 'choice', options: [String.raw`נקודת מינימום אחת, ב-$x=1$`, String.raw`נקודת מקסימום אחת, ב-$x=1$`, String.raw`אין נקודות קיצון`, String.raw`שתי נקודות קיצון`], correct: 2 },
      short: String.raw`$f'(x)=1-\dfrac{2x}{x^2+1}=\dfrac{(x-1)^2}{x^2+1}\ge 0$: הנגזרת אינה מחליפה סימן, ולכן אין נקודות קיצון.`,
      full: [
        String.raw`$f'(x)=1-\dfrac{2x}{x^2+1}=\dfrac{x^2+1-2x}{x^2+1}=\dfrac{(x-1)^2}{x^2+1}$.`,
        String.raw`המונה והמכנה אי-שליליים, ולכן $f'(x)\ge 0$ לכל $x$, ו-$f'(x)=0$ רק ב-$x=1$.`,
        String.raw`הנגזרת חיובית משני צדי $x=1$ ואינה מחליפה סימן, ולכן $f$ עולה לכל $x$ ואין לה נקודות קיצון.`,
        String.raw`הטעות הנפוצה: לקבוע ש-$x=1$ היא נקודת קיצון רק מפני ש-$f'(1)=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`לגרף הפונקציה $f$ יש שתי נקודות פיתול. באחת מהן המשיק מקביל לציר $x$. מצאו את שיעור ה-$x$ של נקודת הפיתול **האחרת**.`,
      hints: [
        String.raw`גזרו את $f'(x)=1-\dfrac{2x}{x^2+1}$ לפי כלל המנה.`,
        String.raw`$f''(x)=-\dfrac{2(x^2+1)-2x\cdot 2x}{(x^2+1)^2}=\dfrac{2x^2-2}{(x^2+1)^2}$.`,
        String.raw`$f''$ מתאפסת ב-$x=\pm 1$. באיזו מהן $f'=0$?`,
      ],
      check: { kind: 'numeric', answer: -1, verify: "root('2*(x^2+1) - 2*x*2*x', -3, 0)" },
      short: String.raw`$f''(x)=\dfrac{2(x^2-1)}{(x^2+1)^2}=0\Rightarrow x=\pm1$; ב-$x=1$ המשיק אופקי ($f'(1)=0$), ולכן האחרת: $x=-1$.`,
      full: [
        String.raw`$f''(x)=-\dfrac{2(x^2+1)-2x\cdot 2x}{(x^2+1)^2}=-\dfrac{2-2x^2}{(x^2+1)^2}=\dfrac{2(x^2-1)}{(x^2+1)^2}$.`,
        String.raw`$f''(x)=0\ \Rightarrow\ x=\pm 1$. $f''>0$ עבור $x<-1$ או $x>1$, ו-$f''<0$ עבור $-1<x<1$ – הסימן מתחלף בשתי הנקודות, ולכן שתיהן נקודות פיתול.`,
        String.raw`ב-$x=1$: $f'(1)=0$, כלומר המשיק מקביל לציר $x$ (פיתול אופקי).`,
        String.raw`נקודת הפיתול האחרת היא ב-$x=-1$: $\big(-1,\ -1-\ln 2\big)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו השיפוע הגדול ביותר האפשרי של משיק לגרף הפונקציה $f$?`,
      hints: [
        String.raw`שיפוע המשיק הוא $f'(x)$. מחפשים את המקסימום של $f'$, ונקודות הקיצון של $f'$ הן הנקודות שבהן $f''$ מחליפה סימן.`,
        String.raw`ב-$x=-1$ $f''$ עוברת מחיובית לשלילית, ולכן ל-$f'$ יש שם מקסימום. חשבו את $f'(-1)$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: "deriv('x - log(x^2+1)', root('2*(x^2+1) - 2*x*2*x', -3, 0))" },
      short: String.raw`ל-$f'$ מקסימום ב-$x=-1$ ($f''$ עוברת מ-$+$ ל-$-$): $f'(-1)=\dfrac{(-2)^2}{2}=2$.`,
      full: [
        String.raw`$f'$ עולה כאשר $f''>0$ ויורדת כאשר $f''<0$. לפי סעיף ב: $f'$ עולה עבור $x<-1$, יורדת עבור $-1<x<1$ ועולה עבור $x>1$.`,
        String.raw`לכן ל-$f'$ מקסימום מקומי ב-$x=-1$: $f'(-1)=\dfrac{(-1-1)^2}{(-1)^2+1}=\dfrac42=2$.`,
        String.raw`עבור $x>1$ הנגזרת עולה, אבל $f'(x)=1-\dfrac{2x}{x^2+1}<1$ לכל $x>0$, ולכן אינה עוברת את $2$.`,
        String.raw`השיפוע הגדול ביותר הוא $2$, והוא מתקבל בנקודת הפיתול שב-$x=-1$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף **הנגזרת** $f'$, ציר $x$ וציר $y$. ${ROUND}`,
      hints: [
        String.raw`$f'(x)\ge 0$, והיא מתאפסת רק ב-$x=1$. לכן השטח הוא בין $x=0$ ל-$x=1$.`,
        String.raw`אין צורך לחפש פונקציה קדומה: $\displaystyle\int_0^1f'(x)dx=f(1)-f(0)$.`,
      ],
      check: { kind: 'numeric', answer: 0.306852819, tol: 0.005, verify: "integrate('1 - 2*x/(x^2+1)', 0, 1)" },
      short: String.raw`$S=\displaystyle\int_0^1f'(x)dx=f(1)-f(0)=(1-\ln 2)-0=1-\ln 2\approx 0.31$.`,
      full: [
        String.raw`גרף $f'$ חותך את ציר $y$ ב-$f'(0)=1$ ונוגע בציר $x$ ב-$x=1$; בין $0$ ל-$1$ הוא מעל הציר.`,
        String.raw`$f$ היא פונקציה קדומה של $f'$, ולכן $S=\displaystyle\int_0^1f'(x)dx=f(1)-f(0)$.`,
        String.raw`$f(1)=1-\ln 2$ ו-$f(0)=0-\ln 1=0$.`,
        String.raw`$S=1-\ln 2\approx 0.31$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`איזו מהטענות הבאות נכונה לגבי פונקציית הנגזרת $f'$?`,
      hints: [String.raw`תחומי העלייה והירידה של $f'$ נקבעים לפי הסימן של $f''$.`, String.raw`היעזרו בסעיפים ב ו-ג: היכן $f''$ חיובית והיכן שלילית?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$f'$ עולה לכל $x$`,
          String.raw`$f'$ שלילית בתחום $-1<x<1$`,
          String.raw`ל-$f'$ מינימום ב-$x=-1$ ומקסימום ב-$x=1$`,
          String.raw`ל-$f'$ מקסימום ב-$x=-1$ ומינימום ב-$x=1$`,
        ],
        correct: 3,
      },
      short: String.raw`$f''>0$ עבור $|x|>1$ ו-$f''<0$ עבור $|x|<1$: $f'$ עולה–יורדת–עולה, כלומר מקסימום ב-$x=-1$ ומינימום ב-$x=1$.`,
      full: [
        String.raw`$f''(x)=\dfrac{2(x^2-1)}{(x^2+1)^2}$: חיובית עבור $x<-1$, שלילית עבור $-1<x<1$, חיובית עבור $x>1$.`,
        String.raw`לכן $f'$ עולה, אחר כך יורדת, ואחר כך עולה: מקסימום ב-$x=-1$ (ערכו $2$) ומינימום ב-$x=1$ (ערכו $0$).`,
        String.raw`בתחום $-1<x<1$ הנגזרת $f'$ **יורדת** אבל נשארת חיובית (מ-$2$ עד $0$) – ירידה של $f'$ אינה אומרת ש-$f'$ שלילית.`,
        String.raw`נקודות הקיצון של $f'$ הן בדיוק נקודות הפיתול של $f$.`,
      ],
    },
  ],
};

/* ---------- 10 ---------- */

const TWO_E = 5.43656;

const e10: Exercise = {
  id: 'c5x-10',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-extrema', 'calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln x$ ונתון הישר $x=2e$. הנקודה $A$ נמצאת על גרף הפונקציה, ושיעור ה-$x$ שלה הוא $t$, כאשר $1<t<2e$. בונים מלבן $ABCD$: הצלע $BC$ מונחת על ציר $x$, הצלע $CD$ מונחת על הישר $x=2e$, והצלע $AB$ מאונכת לציר $x$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-0.6, 6.6],
    yRange: [-1.2, 2.4],
    functions: [{ expr: 'log(x)', domain: [0.32, 6.6] }, vseg(TWO_E, -1.2, 2.4), hseg(0.5878, 1.8, TWO_E, false), vseg(1.8, 0, 0.5878, false), vseg(TWO_E, 0, 0.5878, false)],
    points: [{ x: 1.8, y: 0.5878 }],
    labels: [
      { at: [1.62, 0.8], text: 'A' },
      { at: [1.8, -0.22], text: 'B' },
      { at: [5.22, -0.22], text: 'C' },
      { at: [5.66, 0.75], text: 'D' },
      { at: [5.9, 2.1], text: 'x=2e' },
      { at: [4.2, 1.7], text: 'f' },
    ],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.6, 6.6],
    yRange: [-1.2, 2.4],
    functions: [{ expr: 'log(x)', domain: [0.32, 6.6] }, vseg(TWO_E, -1.2, 2.4), hseg(1, 2.71828, TWO_E, false), vseg(2.71828, 0, 1, false), vseg(TWO_E, 0, 1, false)],
    points: [{ x: 2.71828, y: 1, label: 'A(e,1)' }],
    labels: [
      { at: [2.72, -0.22], text: 'B' },
      { at: [5.22, -0.22], text: 'C' },
      { at: [5.66, 1.15], text: 'D' },
      { at: [5.9, 2.1], text: 'x=2e' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה ביטוי מתאר את שטח המלבן $ABCD$ כפונקציה של $t$?`,
      hints: [String.raw`רוחב המלבן הוא המרחק בין הישר $x=t$ לישר $x=2e$, וגובהו הוא שיעור ה-$y$ של $A$.`, String.raw`$BC=2e-t$ ו-$AB=\ln t$ (חיובי, כי $t>1$).`],
      check: {
        kind: 'choice',
        options: [String.raw`$(2e-t)\ln t$`, String.raw`$t\ln t$`, String.raw`$2e\ln t-t$`, String.raw`$\dfrac{(2e-t)\ln t}{2}$`],
        correct: 0,
      },
      short: String.raw`$BC=2e-t$, $AB=\ln t$, ולכן $S(t)=(2e-t)\ln t$.`,
      full: [
        String.raw`$A(t,\ln t)$, $B(t,0)$, $C(2e,0)$, $D(2e,\ln t)$.`,
        String.raw`$BC=2e-t$ (חיובי, כי $t<2e$) ו-$AB=\ln t$ (חיובי, כי $t>1$).`,
        String.raw`$S(t)=BC\cdot AB=(2e-t)\ln t$, בתחום $1<t<2e$.`,
        String.raw`הביטוי $t\ln t$ הוא שטח המלבן שבין $A$ לצירים – לא המלבן הנתון.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את ערך $t$ שעבורו שטח המלבן מקסימלי. ${ROUND}`,
      hints: [
        String.raw`גזרו לפי כלל המכפלה: $S'(t)=-\ln t+(2e-t)\cdot\dfrac1t$.`,
        String.raw`$S'(t)=\dfrac{2e}{t}-1-\ln t$. נסו להציב $t=e$.`,
        String.raw`שני המחוברים $\dfrac{2e}{t}$ ו-$-\ln t$ יורדים, ולכן $S'$ יורדת ומתאפסת פעם אחת בלבד.`,
      ],
      check: { kind: 'numeric', answer: 2.718281828, tol: 0.005, verify: "root('2*e/x - 1 - log(x)', 1.1, 5)" },
      short: String.raw`$S'(t)=\dfrac{2e}{t}-1-\ln t$; $S'(e)=2-1-1=0$, ו-$S'$ יורדת, ולכן מקסימום ב-$t=e\approx 2.72$.`,
      full: [
        String.raw`$S'(t)=(-1)\cdot\ln t+(2e-t)\cdot\dfrac1t=\dfrac{2e}{t}-1-\ln t$.`,
        String.raw`בהצבת $t=e$: $S'(e)=\dfrac{2e}{e}-1-\ln e=2-1-1=0$.`,
        String.raw`$S''(t)=-\dfrac{2e}{t^2}-\dfrac1t<0$ לכל $t>0$, ולכן $S'$ יורדת: היא מתאפסת רק ב-$t=e$, חיובית לפניו ושלילית אחריו.`,
        String.raw`$S$ עולה ואז יורדת, ולכן ב-$t=e\approx 2.72$ מתקבל המקסימום המוחלט בתחום $1<t<2e$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המקסימלי של המלבן. ${ROUND}`,
      hints: [String.raw`הציבו את ערך $t$ שמצאתם ב-$S(t)=(2e-t)\ln t$.`],
      check: { kind: 'numeric', answer: 2.718281828, tol: 0.005, verify: "(2*e - root('2*e/x - 1 - log(x)', 1.1, 5))*log(root('2*e/x - 1 - log(x)', 1.1, 5))" },
      short: String.raw`$S(e)=(2e-e)\ln e=e\approx 2.72$.`,
      full: [
        String.raw`$S(e)=(2e-e)\cdot\ln e=e\cdot 1=e$.`,
        String.raw`השטח המקסימלי הוא $e\approx 2.72$: מלבן שרוחבו $e$ וגובהו $1$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מחליפים את הישר $x=2e$ בישר $x=k$ ($k>e^2$) ובונים את המלבן באותו אופן. עבור איזה ערך של $k$ השטח המקסימלי מתקבל כאשר $t=e^2$? ${ROUND}`,
      hints: [
        String.raw`עכשיו $S(t)=(k-t)\ln t$, ו-$S'(t)=-\ln t+\dfrac{k-t}{t}$.`,
        String.raw`דרשו $S'(e^2)=0$: $-2+\dfrac{k-e^2}{e^2}=0$.`,
      ],
      check: { kind: 'numeric', answer: 22.1671683, tol: 0.005, verify: "root('-log(e^2) + (x - e^2)/e^2', 10, 40)" },
      short: String.raw`$S'(e^2)=-2+\dfrac{k-e^2}{e^2}=0\Rightarrow k=3e^2\approx 22.17$.`,
      full: [
        String.raw`עבור הישר $x=k$: $S(t)=(k-t)\ln t$, ו-$S'(t)=-\ln t+\dfrac{k-t}{t}=\dfrac{k}{t}-1-\ln t$.`,
        String.raw`המקסימום מתקבל בנקודה שבה $S'=0$ (כמו בסעיף ב, $S'$ יורדת ולכן זו נקודת מקסימום).`,
        String.raw`$S'(e^2)=\dfrac{k}{e^2}-1-2=0\ \Rightarrow\ k=3e^2\approx 22.17$.`,
        String.raw`בדיקה מול סעיף ב: שם $t=e$ ו-$\dfrac{k}{e}-1-1=0$ נותן $k=2e$, כנדרש.`,
      ],
    },
  ],
};

/* ---------- 11 ---------- */

const e11: Exercise = {
  id: 'c5x-11',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives', 'calc-second-derivative', 'calc-volume'],
  intro: String.raw`נתונה הפונקציה $f(x)=e^{x}+a\,e^{-x}$, המוגדרת לכל $x$, כאשר $a>0$ פרמטר. לפונקציה יש נקודת קיצון ב-$x=\ln 2$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: {
    kind: 'plot',
    xRange: [-1.8, 2.8],
    yRange: [-1, 12.5],
    functions: [{ expr: 'exp(x)+4*exp(-x)', domain: [1.75, 2.45] }],
    labels: [{ at: [2.55, 10.6], text: 'f' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.8, 2.8],
    yRange: [-1, 12.5],
    functions: [
      { expr: 'exp(x)+4*exp(-x)', domain: [-1.05, 2.45] },
      { expr: '5', domain: [-1.8, 2.8], dashed: true },
      vseg(0.6931, 0, 4, false),
    ],
    shade: [{ between: 'exp(x)+4*exp(-x)', from: 0, to: 0.6931 }],
    points: [
      { x: 0.6931, y: 4, label: 'min' },
      { x: 0, y: 5 },
      { x: 1.3863, y: 5 },
    ],
    labels: [{ at: [2.55, 10.6], text: 'f' }, { at: [-1.4, 5.6], text: 'y=5' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $a$.`,
      hints: [String.raw`בנקודת קיצון הנגזרת מתאפסת: $f'(\ln 2)=0$.`, String.raw`$f'(x)=e^{x}-a\,e^{-x}$. זכרו: $e^{\ln 2}=2$ ו-$e^{-\ln 2}=\dfrac12$.`],
      check: { kind: 'numeric', answer: 4, verify: "root('exp(log(2)) - x*exp(-log(2))', 1, 10)" },
      short: String.raw`$f'(x)=e^{x}-a\,e^{-x}$; $f'(\ln 2)=2-\dfrac{a}{2}=0\Rightarrow a=4$.`,
      full: [
        String.raw`$f'(x)=e^{x}-a\,e^{-x}$ (הנגזרת הפנימית של $e^{-x}$ היא $-1$).`,
        String.raw`$f'(\ln 2)=e^{\ln 2}-a\,e^{-\ln 2}=2-\dfrac{a}{2}$.`,
        String.raw`$2-\dfrac{a}{2}=0\ \Rightarrow\ a=4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הציבו את ערך $a$ שמצאתם. מצאו את שיעור ה-$y$ של נקודת הקיצון, וקבעו את סוגה.`,
      hints: [String.raw`$f(\ln 2)=e^{\ln 2}+4e^{-\ln 2}$.`, String.raw`לקביעת הסוג: $f'(x)=e^{x}-4e^{-x}=e^{-x}\big(e^{2x}-4\big)$. מה סימנה משני צדי $\ln 2$?`],
      check: { kind: 'numeric', answer: 4, verify: "exp(log(2)) + root('exp(log(2)) - x*exp(-log(2))', 1, 10)*exp(-log(2))" },
      short: String.raw`$f(\ln 2)=2+4\cdot\dfrac12=4$; $f'$ עוברת משלילית לחיובית – מינימום $(\ln 2,\ 4)$.`,
      full: [
        String.raw`$f(x)=e^{x}+4e^{-x}$, ולכן $f(\ln 2)=2+4\cdot\dfrac12=4$.`,
        String.raw`$f'(x)=e^{x}-4e^{-x}=e^{-x}\big(e^{2x}-4\big)$, ו-$e^{-x}>0$.`,
        String.raw`עבור $x<\ln 2$: $e^{2x}<4$ ולכן $f'<0$. עבור $x>\ln 2$: $f'>0$.`,
        String.raw`הפונקציה יורדת ואז עולה: נקודת מינימום $(\ln 2,\ 4)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי $f''(x)=f(x)$ לכל $x$, והסיקו שלגרף הפונקציה אין נקודות פיתול.`,
      hints: [String.raw`גזרו את $f'(x)=e^{x}-4e^{-x}$.`, String.raw`מה הסימן של $e^{x}+4e^{-x}$?`],
      check: { kind: 'self' },
      short: String.raw`$f''(x)=e^{x}+4e^{-x}=f(x)>0$ לכל $x$, ולכן הגרף קעור כלפי מעלה תמיד ואין פיתול.`,
      full: [
        String.raw`$f'(x)=e^{x}-4e^{-x}$, ולכן $f''(x)=e^{x}-4e^{-x}\cdot(-1)=e^{x}+4e^{-x}=f(x)$.`,
        String.raw`$e^{x}>0$ ו-$e^{-x}>0$ לכל $x$, ולכן $f''(x)=f(x)>0$ לכל $x$.`,
        String.raw`$f''$ אינה מתאפסת ואינה מחליפה סימן, ולכן אין נקודות פיתול; הגרף קעור כלפי מעלה ($\cup$) בכל התחום.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הישר $y=5$ חותך את גרף הפונקציה בשתי נקודות. מצאו את שיעור ה-$x$ של הנקודה הימנית. ${ROUND}`,
      hints: [String.raw`פתרו $e^{x}+4e^{-x}=5$. כפלו את המשוואה ב-$e^{x}$.`, String.raw`סמנו $u=e^{x}$: $u^2-5u+4=0$.`],
      check: { kind: 'numeric', answer: 1.386294361, tol: 0.005, verify: "root('exp(x) + 4*exp(-x) - 5', 1, 3)" },
      short: String.raw`$u=e^{x}$: $u^2-5u+4=0\Rightarrow u=1$ או $u=4$, כלומר $x=0$ או $x=\ln 4\approx 1.39$ (הימנית).`,
      full: [
        String.raw`$e^{x}+4e^{-x}=5$. כופלים ב-$e^{x}$: $e^{2x}+4=5e^{x}$.`,
        String.raw`$u=e^{x}>0$: $u^2-5u+4=0\ \Rightarrow\ (u-1)(u-4)=0\ \Rightarrow\ u=1$ או $u=4$.`,
        String.raw`$e^{x}=1\Rightarrow x=0$; $e^{x}=4\Rightarrow x=\ln 4$.`,
        String.raw`הנקודה הימנית: $x=\ln 4=2\ln 2\approx 1.39$. (שתי הנקודות סימטריות ביחס לישר $x=\ln 2$.)`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`השטח המוגבל על ידי גרף הפונקציה, ציר $x$, ציר $y$ והישר $x=\ln 2$ מסתובב סביב ציר $x$. חשבו את נפח גוף הסיבוב. ${ROUND}`,
      hints: [
        String.raw`$V=\pi\displaystyle\int_0^{\ln 2}\big(e^{x}+4e^{-x}\big)^2dx$. פתחו את הריבוע; שימו לב ש-$e^{x}\cdot e^{-x}=1$.`,
        String.raw`$\big(e^{x}+4e^{-x}\big)^2=e^{2x}+8+16e^{-2x}$.`,
        String.raw`פונקציה קדומה: $\dfrac12e^{2x}+8x-8e^{-2x}$. זכרו ש-$e^{2\ln 2}=4$ ו-$e^{-2\ln 2}=\dfrac14$.`,
      ],
      check: { kind: 'numeric', answer: 40.982633624, tol: 0.005, verify: "pi*integrate('(exp(x) + 4*exp(-x))^2', 0, log(2))" },
      short: String.raw`$V=\pi\Big[\tfrac12e^{2x}+8x-8e^{-2x}\Big]_0^{\ln 2}=\pi\left(8\ln 2+7.5\right)\approx 40.98$.`,
      full: [
        String.raw`$\big[f(x)\big]^2=e^{2x}+2\cdot e^{x}\cdot 4e^{-x}+16e^{-2x}=e^{2x}+8+16e^{-2x}$.`,
        String.raw`פונקציה קדומה: $\dfrac12e^{2x}+8x-8e^{-2x}$.`,
        String.raw`בהצבת $x=\ln 2$: $\dfrac12\cdot 4+8\ln 2-8\cdot\dfrac14=8\ln 2$.`,
        String.raw`בהצבת $x=0$: $\dfrac12+0-8=-7.5$.`,
        String.raw`$V=\pi\big(8\ln 2+7.5\big)\approx 40.98$.`,
      ],
    },
  ],
};

/* ---------- 12 ---------- */

const e12: Exercise = {
  id: 'c5x-12',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-second-derivative', 'calc-antiderivative', 'calc-area'],
  intro: String.raw`נתונה הפונקציה $f(x)=(1-x)e^{x}$, המוגדרת לכל $x$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: {
    kind: 'plot',
    xRange: [-5, 2.2],
    yRange: [-4, 2],
    functions: [{ expr: '(1-x)*exp(x)', domain: [1.2, 1.72] }],
    labels: [{ at: [1.95, -2.6], text: 'f' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-5, 2.2],
    yRange: [-4, 2],
    functions: [
      { expr: '(1-x)*exp(x)', domain: [-5, 1.72] },
      { expr: '(x+3)/e', domain: [-4.5, 1.6], dashed: true },
    ],
    shade: [{ between: '(1-x)*exp(x)', from: 0, to: 1 }],
    points: [
      { x: 0, y: 1, label: 'max' },
      { x: -1, y: 0.7358 },
      { x: -3, y: 0 },
    ],
    labels: [{ at: [1.95, -2.6], text: 'f' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי נקודת הקיצון של הפונקציה, ומה סוגה?`,
      hints: [String.raw`גזרו לפי כלל המכפלה: $f'(x)=-1\cdot e^{x}+(1-x)e^{x}$.`, String.raw`$f'(x)=-xe^{x}$. הסימן נקבע לפי $-x$, כי $e^{x}>0$.`],
      check: {
        kind: 'choice',
        options: [String.raw`מינימום בנקודה $(0,1)$`, String.raw`מקסימום בנקודה $(1,0)$`, String.raw`מקסימום בנקודה $(0,1)$`, String.raw`מקסימום בנקודה $\left(-1,\ \dfrac2e\right)$`],
        correct: 2,
      },
      short: String.raw`$f'(x)=-xe^{x}$: חיובית עבור $x<0$ ושלילית עבור $x>0$, ולכן מקסימום ב-$(0,1)$.`,
      full: [
        String.raw`$f'(x)=(-1)\cdot e^{x}+(1-x)\cdot e^{x}=e^{x}(-1+1-x)=-xe^{x}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ x=0$ (כי $e^{x}>0$).`,
        String.raw`עבור $x<0$: $f'>0$ (עלייה). עבור $x>0$: $f'<0$ (ירידה). לכן מקסימום.`,
        String.raw`$f(0)=1\cdot e^{0}=1$. נקודת המקסימום: $(0,1)$. הנקודה $(1,0)$ היא נקודת החיתוך עם ציר $x$, לא נקודת קיצון.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הפיתול של הפונקציה.`,
      hints: [String.raw`גזרו את $f'(x)=-xe^{x}$ לפי כלל המכפלה.`, String.raw`$f''(x)=-e^{x}-xe^{x}=-(1+x)e^{x}$.`],
      check: { kind: 'numeric', answer: -1, verify: "root('-exp(x) - x*exp(x)', -3, 1)" },
      short: String.raw`$f''(x)=-(1+x)e^{x}=0\Rightarrow x=-1$, ו-$f''$ מחליפה שם סימן (מ-$+$ ל-$-$).`,
      full: [
        String.raw`$f''(x)=(-1)\cdot e^{x}+(-x)\cdot e^{x}=-(1+x)e^{x}$.`,
        String.raw`$f''(x)=0\ \Rightarrow\ x=-1$.`,
        String.raw`עבור $x<-1$: $f''>0$ ($\cup$). עבור $x>-1$: $f''<0$ ($\cap$). הסימן מתחלף, ולכן $x=-1$ היא נקודת פיתול.`,
        String.raw`$f(-1)=2e^{-1}=\dfrac2e$. נקודת הפיתול: $\left(-1,\ \dfrac2e\right)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מעבירים משיק לגרף הפונקציה בנקודת הפיתול. מצאו את שיעור ה-$x$ של נקודת החיתוך של המשיק עם ציר $x$.`,
      hints: [
        String.raw`נקודת ההשקה: $\left(-1,\ \dfrac2e\right)$. השיפוע: $f'(-1)=-(-1)e^{-1}=\dfrac1e$.`,
        String.raw`$y-\dfrac2e=\dfrac1e(x+1)$. הציבו $y=0$.`,
      ],
      check: { kind: 'numeric', answer: -3, verify: "-1 - ((1 - (-1))*exp(-1))/deriv('(1 - x)*exp(x)', -1)" },
      short: String.raw`המשיק: $y=\dfrac{x+3}{e}$; $y=0\Rightarrow x=-3$.`,
      full: [
        String.raw`$f(-1)=\dfrac2e$ ו-$f'(-1)=-(-1)\cdot e^{-1}=\dfrac1e$.`,
        String.raw`משוואת המשיק: $y-\dfrac2e=\dfrac1e(x+1)\ \Rightarrow\ y=\dfrac{x+3}{e}$.`,
        String.raw`חיתוך עם ציר $x$: $\dfrac{x+3}{e}=0\ \Rightarrow\ x=-3$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו כי $F(x)=(2-x)e^{x}$ היא פונקציה קדומה של $f(x)$.`,
      hints: [String.raw`גזרו את $F$ לפי כלל המכפלה ובדקו שמתקבלת $f$.`],
      check: { kind: 'self' },
      short: String.raw`$F'(x)=-e^{x}+(2-x)e^{x}=(1-x)e^{x}=f(x)$.`,
      full: [
        String.raw`$F'(x)=(-1)\cdot e^{x}+(2-x)\cdot e^{x}$.`,
        String.raw`$F'(x)=e^{x}(-1+2-x)=(1-x)e^{x}=f(x)$.`,
        String.raw`לכן $F$ היא פונקציה קדומה של $f$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, ציר $x$ וציר $y$ ברביע הראשון. ${ROUND}`,
      hints: [
        String.raw`גרף הפונקציה חותך את ציר $x$ כאשר $1-x=0$. בין $x=0$ ל-$x=1$ הפונקציה חיובית.`,
        String.raw`$S=\displaystyle\int_0^1f(x)dx=F(1)-F(0)$, עם $F$ מסעיף ד.`,
      ],
      check: { kind: 'numeric', answer: 0.718281828, tol: 0.005, verify: "integrate('(1 - x)*exp(x)', 0, 1)" },
      short: String.raw`$S=F(1)-F(0)=e-2\approx 0.72$.`,
      full: [
        String.raw`$f(x)=0\ \Rightarrow\ x=1$ (כי $e^{x}>0$). עבור $0\le x<1$: $1-x>0$ ולכן $f(x)>0$.`,
        String.raw`$S=\displaystyle\int_0^1(1-x)e^{x}dx=\Big[(2-x)e^{x}\Big]_0^1$.`,
        String.raw`$F(1)=1\cdot e=e$ ו-$F(0)=2\cdot 1=2$.`,
        String.raw`$S=e-2\approx 0.72$.`,
      ],
    },
  ],
};

export const calc582BagrutMix: ExerciseSet = {
  id: 'calc582-bagrut-mix',
  questionnaire: '35582',
  title: 'חדו״א של מעריכיות ולוגריתמים: סט מסכם',
  topicIds: ['differential-integral'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
