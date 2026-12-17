import type { Exercise, ExerciseSet } from './types';

/**
 * סט: חקירת פונקציה לוגריתמית (שאלון 35582, שאלות 4–5).
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * ב-verify וב-expr של השרטוטים: log(x) הוא ln x.
 * בשרטוט השאלה מוצג רק קטע קצר מהגרף, כדי שלא יסגיר קיצון, פיתול או אסימפטוטה; הגרף המלא בשרטוט הפתרון.
 */

const T = 'differential-integral';

/* שורשים שחוזרים בכמה סעיפים */
const R5 = 'root("(6-2*x)/(6*x-x^2)", 1, 5)';
const R6 = 'root("(2*log(x)-2)/x", 1, 5)';
const R7 = 'root("1/x-4/x^2", 1, 10)';
const R8 = 'root("2*x*log(x)+x", 0.2, 2)';
const R9 = 'root("(8*x-16)/(x*(4-x))^2", 1, 3)';
const R10 = 'root("8/x-2*x", 1, 4)';
const R11 = 'root("log(x)^2+2*log(x)", 0.05, 0.5)';
const R12 = 'root("2/x-1/(x-1)", 1.2, 5)';

const e1: Exercise = {
  id: 'c5l-1',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-foundations'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln(6-2x)$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-5, 5], yRange: [-1.5, 3.5], functions: [{ expr: 'log(6-2*x)', domain: [-4, 0.8], label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-5, 5], yRange: [-1.5, 3.5], functions: [{ expr: 'log(6-2*x)', domain: [-4, 2.88], label: 'f' }], asymptotes: [{ x: 3 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`תחום ההגדרה של הפונקציה הוא $x<a$. מצאו את $a$.`,
      hints: [String.raw`$\ln$ מוגדר רק כאשר הביטוי שבתוכו חיובי.`, String.raw`פתרו את אי-השוויון $6-2x>0$.`],
      check: { kind: 'numeric', answer: 3, verify: 'root("6-2*x", 0, 5)' },
      short: String.raw`$6-2x>0\iff x<3$, ולכן $a=3$.`,
      full: [
        String.raw`הביטוי שבתוך ה-$\ln$ חייב להיות חיובי: $6-2x>0$.`,
        String.raw`$2x<6$, כלומר $x<3$.`,
        String.raw`תחום ההגדרה הוא $x<3$, ולכן $a=3$. (כאשר $x$ שואף ל-$3$ משמאל, $6-2x$ שואף ל-$0$ ו-$f(x)$ שואף ל-$-\infty$: הישר $x=3$ הוא אסימפטוטה אנכית.)`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'c5l-2',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-investigation'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{3}{\ln x}$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.5, 9], yRange: [-5, 5], functions: [{ expr: '3/log(x)', domain: [2.4, 4.2], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.5, 9],
    yRange: [-5, 5],
    functions: [{ expr: '3/log(x)', domain: [0.005, 0.55] }, { expr: '3/log(x)', domain: [1.83, 9], label: 'f' }],
    asymptotes: [{ x: 1 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהן האסימפטוטות המקבילות לצירים של גרף הפונקציה?`,
      hints: [
        String.raw`מצאו קודם את תחום ההגדרה: גם $x>0$ וגם המכנה שונה מאפס.`,
        String.raw`בדקו לאן שואף $f(x)$ כאשר $x$ שואף ל-$1$, כאשר $x$ שואף ל-$0$ מימין, וכאשר $x$ שואף לאינסוף.`,
      ],
      check: { kind: 'choice', options: [String.raw`$x=0$ ו-$y=0$`, String.raw`$x=1$ ו-$y=0$`, String.raw`$x=1$ בלבד`, String.raw`$x=0$ ו-$x=1$`], correct: 1 },
      short: String.raw`המכנה מתאפס ב-$x=1$ (אסימפטוטה אנכית), וכאשר $x\to\infty$ המכנה שואף לאינסוף ו-$f(x)\to0$ (אסימפטוטה אופקית $y=0$).`,
      full: [
        String.raw`תחום ההגדרה: $x>0$ וגם $\ln x\ne0$, כלומר $x>0$, $x\ne1$.`,
        String.raw`כאשר $x\to1$: המונה $3$ והמכנה שואף ל-$0$, ולכן $f(x)\to\pm\infty$. הישר $x=1$ הוא אסימפטוטה אנכית.`,
        String.raw`כאשר $x\to0^+$: $\ln x\to-\infty$, ולכן $f(x)\to0$. הפונקציה אינה שואפת לאינסוף, ולכן $x=0$ אינו אסימפטוטה (הגרף מתקרב לנקודה $(0,0)$, שאינה שייכת לו).`,
        String.raw`כאשר $x\to\infty$: $\ln x\to\infty$, ולכן $f(x)\to0$. הישר $y=0$ הוא אסימפטוטה אופקית (מימין).`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'c5l-3',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=x-3\ln x$, המוגדרת עבור $x>0$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.5, 8], yRange: [-1.5, 5], functions: [{ expr: 'x-3*log(x)', domain: [0.25, 1.2], label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.5, 8], yRange: [-1.5, 5], functions: [{ expr: 'x-3*log(x)', domain: [0.25, 8], label: 'f' }], points: [{ x: 3, y: -0.2958, label: 'min' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הקיצון של הפונקציה.`,
      hints: [String.raw`גזרו: $(\ln x)'=\dfrac1x$.`, String.raw`$f'(x)=1-\dfrac3x$. מתי הנגזרת מתאפסת?`],
      check: { kind: 'numeric', answer: 3, verify: 'root("1-3/x", 1, 6)' },
      short: String.raw`$f'(x)=1-\dfrac3x=0\iff x=3$ (נקודת מינימום).`,
      full: [
        String.raw`$f'(x)=1-\dfrac3x=\dfrac{x-3}{x}$.`,
        String.raw`$f'(x)=0$ כאשר $x=3$.`,
        String.raw`עבור $0<x<3$ הנגזרת שלילית (הפונקציה יורדת), ועבור $x>3$ היא חיובית (הפונקציה עולה). לכן $x=3$ הוא שיעור ה-$x$ של נקודת מינימום.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'c5l-4',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-function-relations'],
  intro: String.raw`הפונקציה $f(x)$ מוגדרת עבור $x>0$. בשרטוט מוצג גרף **הנגזרת** שלה, $f'(x)=\ln x-1$, החותך את ציר $x$ בנקודה שבה $x=e$.`,
  diagram: { kind: 'plot', xRange: [-0.5, 9], yRange: [-3.2, 2], functions: [{ expr: 'log(x)-1', domain: [0.12, 9], label: "f'" }], points: [{ x: 2.71828, y: 0, label: 'e' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהטענות הבאות נכונה לגבי הפונקציה $f$?`,
      hints: [String.raw`הסימן של $f'$ קובע אם $f$ עולה או יורדת. היכן גרף הנגזרת מתחת לציר $x$, והיכן מעליו?`, String.raw`נקודה שבה $f'$ עוברת משלילית לחיובית היא נקודת מינימום של $f$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$f$ עולה לכל $x>0$`, String.raw`ל-$f$ יש מקסימום ב-$x=e$`, String.raw`ל-$f$ יש מינימום ב-$x=e$`, String.raw`ל-$f$ יש מינימום ב-$x=1$`],
        correct: 2,
      },
      short: String.raw`$f'<0$ עבור $0<x<e$ ו-$f'>0$ עבור $x>e$, ולכן $f$ יורדת ואז עולה: מינימום ב-$x=e$.`,
      full: [
        String.raw`עבור $0<x<e$ גרף הנגזרת מתחת לציר $x$: $f'(x)<0$, ולכן $f$ יורדת.`,
        String.raw`עבור $x>e$ גרף הנגזרת מעל ציר $x$: $f'(x)>0$, ולכן $f$ עולה.`,
        String.raw`ב-$x=e$ הנגזרת מתאפסת ועוברת משלילית לחיובית, ולכן ל-$f$ יש שם נקודת מינימום.`,
        String.raw`שימו לב: העובדה שגרף $f'$ עולה אינה אומרת ש-$f$ עולה, אלא ש-$f$ קעורה כלפי מעלה. ב-$x=1$ מתקיים $f'(1)=-1\ne0$, ולכן אין שם קיצון.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'c5l-5',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln(6x-x^2)$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1, 7], yRange: [-2.5, 3], functions: [{ expr: 'log(6*x-x^2)', domain: [0.6, 1.5], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1, 7],
    yRange: [-2.5, 3],
    functions: [{ expr: 'log(6*x-x^2)', domain: [0.015, 5.985], label: 'f' }],
    asymptotes: [{ x: 6 }],
    points: [{ x: 3, y: 2.1972, label: 'max' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה, ומהן האסימפטוטות האנכיות שלה?`,
      hints: [String.raw`פתרו את אי-השוויון $6x-x^2>0$ (פרבולה "בוכה").`, String.raw`בקצות התחום הביטוי $6x-x^2$ שואף ל-$0$. לאן שואף אז ה-$\ln$?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`התחום $0<x<6$; האסימפטוטות $x=0$ ו-$x=6$`,
          String.raw`התחום $0<x<6$; אין אסימפטוטות אנכיות`,
          String.raw`התחום $x<0$ או $x>6$; האסימפטוטות $x=0$ ו-$x=6$`,
          String.raw`התחום $x>0$; האסימפטוטה $x=0$`,
        ],
        correct: 0,
      },
      short: String.raw`$6x-x^2=x(6-x)>0\iff0<x<6$; בקצות התחום הביטוי שואף ל-$0^+$ ו-$f\to-\infty$, ולכן $x=0$ ו-$x=6$ אסימפטוטות אנכיות.`,
      full: [
        String.raw`דרוש $6x-x^2>0$, כלומר $x(6-x)>0$. זו פרבולה "בוכה" שמתאפסת ב-$x=0$ וב-$x=6$, ולכן היא חיובית בין השורשים: $0<x<6$.`,
        String.raw`כאשר $x\to0^+$ או $x\to6^-$ הביטוי $6x-x^2$ שואף ל-$0$ מהצד החיובי, ולכן $\ln(6x-x^2)\to-\infty$.`,
        String.raw`לכן הישרים $x=0$ ו-$x=6$ הם אסימפטוטות אנכיות.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הקיצון של הפונקציה.`,
      hints: [String.raw`$\left(\ln u\right)'=\dfrac{u'}{u}$.`, String.raw`$f'(x)=\dfrac{6-2x}{6x-x^2}$. בתחום ההגדרה המכנה חיובי, ולכן הסימן נקבע לפי המונה.`],
      check: { kind: 'numeric', answer: 3, verify: R5 },
      short: String.raw`$f'(x)=\dfrac{6-2x}{6x-x^2}=0\iff x=3$ (מקסימום).`,
      full: [
        String.raw`$f'(x)=\dfrac{(6x-x^2)'}{6x-x^2}=\dfrac{6-2x}{6x-x^2}$.`,
        String.raw`$f'(x)=0$ כאשר $6-2x=0$, כלומר $x=3$ (בתוך התחום).`,
        String.raw`המכנה חיובי בכל התחום. עבור $0<x<3$ המונה חיובי ו-$f$ עולה; עבור $3<x<6$ המונה שלילי ו-$f$ יורדת. לכן $x=3$ נקודת מקסימום.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הערך המקסימלי של הפונקציה. עגלו לשתי ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו את שיעור ה-$x$ של נקודת המקסימום בפונקציה.`],
      check: { kind: 'numeric', answer: 2.197224577, tol: 0.01, verify: `log(6*${R5}-${R5}^2)` },
      short: String.raw`$f(3)=\ln(18-9)=\ln9\approx2.20$.`,
      full: [String.raw`$f(3)=\ln(6\cdot3-3^2)=\ln9$.`, String.raw`$\ln9=2\ln3\approx2.20$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'c5l-6',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives', 'calc-second-derivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln^2x-2\ln x$, המוגדרת עבור $x>0$. (הסימון $\ln^2x$ פירושו $(\ln x)^2$.) בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1, 12], yRange: [-1.6, 3.2], functions: [{ expr: 'log(x)^2-2*log(x)', domain: [0.4, 1.25], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1, 12],
    yRange: [-1.6, 3.2],
    functions: [{ expr: 'log(x)^2-2*log(x)', domain: [0.35, 12], label: 'f' }],
    points: [{ x: 2.71828, y: -1, label: 'min' }, { x: 7.38906, y: 0, label: 'פיתול' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הקיצון של הפונקציה. עגלו לשתי ספרות אחרי הנקודה.`,
      hints: [String.raw`$\left(\ln^2x\right)'=2\ln x\cdot\dfrac1x$.`, String.raw`$f'(x)=\dfrac{2\ln x-2}{x}$.`],
      check: { kind: 'numeric', answer: 2.718281828, tol: 0.01, verify: R6 },
      short: String.raw`$f'(x)=\dfrac{2\ln x-2}{x}=0\iff\ln x=1$, כלומר $x=e\approx2.72$ (מינימום).`,
      full: [
        String.raw`$f'(x)=2\ln x\cdot\dfrac1x-\dfrac2x=\dfrac{2\ln x-2}{x}$.`,
        String.raw`$f'(x)=0$ כאשר $\ln x=1$, כלומר $x=e\approx2.72$.`,
        String.raw`המכנה חיובי. עבור $0<x<e$ מתקיים $\ln x<1$ ו-$f'<0$; עבור $x>e$ מתקיים $f'>0$. לכן זו נקודת מינימום.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הערך המינימלי של הפונקציה.`,
      hints: [String.raw`הציבו $x=e$ בפונקציה; $\ln e=1$.`],
      check: { kind: 'numeric', answer: -1, verify: `log(${R6})^2-2*log(${R6})` },
      short: String.raw`$f(e)=1^2-2\cdot1=-1$.`,
      full: [String.raw`$\ln e=1$, ולכן $f(e)=1^2-2\cdot1=-1$.`, String.raw`הערך המינימלי של הפונקציה הוא $-1$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הפיתול של הפונקציה. עגלו לשתי ספרות אחרי הנקודה.`,
      hints: [String.raw`גזרו את $f'(x)=\dfrac{2\ln x-2}{x}$ לפי כלל המנה.`, String.raw`$f''(x)=\dfrac{4-2\ln x}{x^2}$.`],
      check: { kind: 'numeric', answer: 7.389056099, tol: 0.01, verify: 'root("(4-2*log(x))/x^2", 3, 12)' },
      short: String.raw`$f''(x)=\dfrac{4-2\ln x}{x^2}=0\iff\ln x=2$, כלומר $x=e^2\approx7.39$.`,
      full: [
        String.raw`כלל המנה: $f''(x)=\dfrac{\frac2x\cdot x-(2\ln x-2)\cdot1}{x^2}=\dfrac{4-2\ln x}{x^2}$.`,
        String.raw`$f''(x)=0$ כאשר $\ln x=2$, כלומר $x=e^2\approx7.39$.`,
        String.raw`עבור $0<x<e^2$ מתקיים $f''>0$ (קעורה כלפי מעלה $\cup$), ועבור $x>e^2$ מתקיים $f''<0$ (קעורה כלפי מטה $\cap$). הנגזרת השנייה מחליפה סימן, ולכן זו נקודת פיתול: $(e^2,0)$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'c5l-7',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-function-relations', 'calc-derivatives', 'calc-second-derivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln x+\dfrac4x$, המוגדרת עבור $x>0$. בשרטוט מוצגים שלושה גרפים, I, II ו-III, בתחום $1\le x\le6.5$. אחד מהם הוא גרף הנגזרת $f'(x)$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 7.5],
    yRange: [-3.6, 5.6],
    functions: [
      { expr: '(4-x)/x^2', domain: [1, 6.5] },
      { expr: '(x+4)/x^2', domain: [1, 6.5] },
      { expr: '(x-4)/x^2', domain: [1, 6.5] },
    ],
    labels: [{ at: [0.7, 3], text: 'I' }, { at: [0.7, 5], text: 'II' }, { at: [0.7, -3], text: 'III' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.5, 12.5],
    yRange: [-1, 5],
    functions: [{ expr: 'log(x)+4/x', domain: [0.9, 12.5], label: 'f' }, { expr: '(x-4)/x^2', domain: [1.2, 12.5], label: "f'", dashed: true }],
    points: [{ x: 4, y: 2.3863, label: 'min' }, { x: 8, y: 2.5794, label: 'פיתול' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהגרפים הוא גרף הנגזרת $f'(x)$?`,
      hints: [String.raw`גזרו: $\left(\dfrac4x\right)'=-\dfrac4{x^2}$.`, String.raw`$f'(x)=\dfrac1x-\dfrac4{x^2}=\dfrac{x-4}{x^2}$. מה הסימן של הנגזרת עבור $x<4$?`],
      check: { kind: 'choice', options: ['I', 'II', 'III'], correct: 2 },
      short: String.raw`$f'(x)=\dfrac{x-4}{x^2}$: שלילית עבור $x<4$ וחיובית עבור $x>4$. זה גרף III.`,
      full: [
        String.raw`$f'(x)=\dfrac1x-\dfrac4{x^2}=\dfrac{x-4}{x^2}$.`,
        String.raw`המכנה חיובי, ולכן $f'<0$ עבור $0<x<4$, $f'(4)=0$, ו-$f'>0$ עבור $x>4$.`,
        String.raw`הגרף היחיד שנמצא מתחת לציר $x$ ואז עולה מעליו הוא III.`,
        String.raw`גרף I הוא $\dfrac{4-x}{x^2}$ (סימן הפוך), וגרף II הוא $\dfrac1x+\dfrac4{x^2}$ (טעות סימן בנגזרת של $\dfrac4x$), והוא חיובי תמיד.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את ערך הפונקציה $f$ בנקודת הקיצון שלה. עגלו לשתי ספרות אחרי הנקודה.`,
      hints: [String.raw`נקודת הקיצון היא היכן ש-$f'$ מתאפסת ומחליפה סימן.`, String.raw`הציבו $x=4$ בפונקציה $f$ (ולא בנגזרת).`],
      check: { kind: 'numeric', answer: 2.386294361, tol: 0.01, verify: `log(${R7})+4/${R7}` },
      short: String.raw`$f'(4)=0$ והנגזרת עוברת משלילית לחיובית: מינימום. $f(4)=\ln4+1\approx2.39$.`,
      full: [
        String.raw`$f'(x)=\dfrac{x-4}{x^2}=0$ כאשר $x=4$; הנגזרת עוברת שם משלילית לחיובית, ולכן זו נקודת מינימום.`,
        String.raw`$f(4)=\ln4+\dfrac44=\ln4+1$.`,
        String.raw`$\ln4+1\approx1.386+1\approx2.39$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הפיתול של $f$ (זו הנקודה שבה $f'$ מקבלת את ערכה הגדול ביותר).`,
      hints: [String.raw`גזרו שוב: $f''(x)=-\dfrac1{x^2}+\dfrac8{x^3}$.`, String.raw`$f''(x)=\dfrac{8-x}{x^3}$.`],
      check: { kind: 'numeric', answer: 8, verify: 'root("-1/x^2+8/x^3", 2, 20)' },
      short: String.raw`$f''(x)=\dfrac{8-x}{x^3}=0\iff x=8$, והסימן מתחלף מחיובי לשלילי: פיתול.`,
      full: [
        String.raw`$f'(x)=\dfrac1x-\dfrac4{x^2}$, ולכן $f''(x)=-\dfrac1{x^2}+\dfrac8{x^3}=\dfrac{8-x}{x^3}$.`,
        String.raw`$f''(x)=0$ כאשר $x=8$.`,
        String.raw`עבור $0<x<8$ מתקיים $f''>0$ ($f$ קעורה כלפי מעלה, $f'$ עולה), ועבור $x>8$ מתקיים $f''<0$ ($f$ קעורה כלפי מטה, $f'$ יורדת).`,
        String.raw`לכן ב-$x=8$ יש ל-$f$ נקודת פיתול, ול-$f'$ מקסימום: $f'(8)=\dfrac{4}{64}=\dfrac1{16}$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'c5l-8',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives', 'calc-second-derivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^2\ln x$, המוגדרת עבור $x>0$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.2, 2], yRange: [-0.5, 1.8], functions: [{ expr: 'x^2*log(x)', domain: [1.15, 1.8], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.2, 2],
    yRange: [-0.5, 1.8],
    functions: [{ expr: 'x^2*log(x)', domain: [0.005, 1.8], label: 'f' }],
    points: [{ x: 0.6065, y: -0.1839, label: 'min' }, { x: 0.2231, y: -0.0747, label: 'פיתול' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הקיצון של הפונקציה. עגלו לשתי ספרות אחרי הנקודה.`,
      hints: [String.raw`גזרו לפי כלל המכפלה.`, String.raw`$f'(x)=2x\ln x+x=x(2\ln x+1)$. בתחום $x>0$ רק הסוגריים יכולים להתאפס.`],
      check: { kind: 'numeric', answer: 0.6065306597, tol: 0.01, verify: R8 },
      short: String.raw`$f'(x)=x(2\ln x+1)=0\iff\ln x=-\dfrac12$, כלומר $x=e^{-\frac12}=\dfrac1{\sqrt e}\approx0.61$ (מינימום).`,
      full: [
        String.raw`כלל המכפלה: $f'(x)=2x\cdot\ln x+x^2\cdot\dfrac1x=2x\ln x+x=x(2\ln x+1)$.`,
        String.raw`בתחום $x>0$, ולכן $f'(x)=0$ רק כאשר $2\ln x+1=0$, כלומר $\ln x=-\dfrac12$ ו-$x=e^{-\frac12}\approx0.61$.`,
        String.raw`עבור $0<x<e^{-\frac12}$ מתקיים $2\ln x+1<0$ ו-$f$ יורדת; עבור $x>e^{-\frac12}$ היא עולה. לכן זו נקודת מינימום.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הערך המינימלי של הפונקציה. עגלו לשלוש ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו $x=e^{-\frac12}$: אז $x^2=e^{-1}$ ו-$\ln x=-\dfrac12$.`],
      check: { kind: 'numeric', answer: -0.1839397206, tol: 0.001, verify: `${R8}^2*log(${R8})` },
      short: String.raw`$f\left(e^{-\frac12}\right)=e^{-1}\cdot\left(-\dfrac12\right)=-\dfrac1{2e}\approx-0.184$.`,
      full: [String.raw`$x=e^{-\frac12}$, ולכן $x^2=e^{-1}=\dfrac1e$ ו-$\ln x=-\dfrac12$.`, String.raw`$f\left(e^{-\frac12}\right)=\dfrac1e\cdot\left(-\dfrac12\right)=-\dfrac1{2e}\approx-0.184$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`באיזה תחום הפונקציה קעורה כלפי מטה ($\cap$)?`,
      hints: [String.raw`גזרו את $f'(x)=2x\ln x+x$ פעם נוספת.`, String.raw`$f''(x)=2\ln x+3$. הפונקציה קעורה כלפי מטה כאשר $f''(x)<0$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x>e^{-\frac32}$`, String.raw`$0<x<e^{-\frac12}$`, String.raw`בכל התחום $x>0$`, String.raw`$0<x<e^{-\frac32}$`],
        correct: 3,
      },
      short: String.raw`$f''(x)=2\ln x+3<0\iff\ln x<-\dfrac32$, כלומר $0<x<e^{-\frac32}$.`,
      full: [
        String.raw`$f'(x)=2x\ln x+x$, ולכן $f''(x)=2\ln x+2x\cdot\dfrac1x+1=2\ln x+3$.`,
        String.raw`$f''(x)<0$ כאשר $\ln x<-\dfrac32$, כלומר $0<x<e^{-\frac32}\approx0.22$.`,
        String.raw`בתחום $0<x<e^{-\frac32}$ הפונקציה קעורה כלפי מטה, ועבור $x>e^{-\frac32}$ היא קעורה כלפי מעלה; ב-$x=e^{-\frac32}$ יש נקודת פיתול.`,
        String.raw`התחום $0<x<e^{-\frac12}$ הוא תחום הירידה של הפונקציה, לא תחום הקעירות כלפי מטה.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'c5l-9',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives', 'calc-second-derivative', 'calc-function-relations'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln\left(\dfrac{x}{4-x}\right)$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1, 5], yRange: [-3.6, 3.6], functions: [{ expr: 'log(x/(4-x))', domain: [2.9, 3.5], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1, 5],
    yRange: [-3.6, 3.6],
    functions: [{ expr: 'log(x/(4-x))', domain: [0.11, 3.89], label: 'f' }, { expr: 'x-2', domain: [-0.5, 4.6], dashed: true }],
    asymptotes: [{ x: 4 }],
    points: [{ x: 2, y: 0, label: 'פיתול' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`דרוש $\dfrac{x}{4-x}>0$.`, String.raw`מנה חיובית כאשר למונה ולמכנה אותו סימן. בדקו את שני המקרים.`],
      check: { kind: 'choice', options: [String.raw`$x<4$`, String.raw`$0<x<4$`, String.raw`$x<0$ או $x>4$`, String.raw`$x>0$, $x\ne4$`], correct: 1 },
      short: String.raw`$\dfrac{x}{4-x}>0\iff x(4-x)>0\iff0<x<4$.`,
      full: [
        String.raw`דרוש $\dfrac{x}{4-x}>0$ (ובפרט $x\ne4$).`,
        String.raw`למנה ולמכפלה אותו סימן, ולכן התנאי שקול ל-$x(4-x)>0$.`,
        String.raw`זו פרבולה "בוכה" עם שורשים $0$ ו-$4$, והיא חיובית ביניהם: $0<x<4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהן האסימפטוטות המקבילות לצירים של גרף הפונקציה?`,
      hints: [String.raw`בדקו לאן שואף $\dfrac{x}{4-x}$ בכל אחד מקצות התחום.`, String.raw`כאשר $x\to0^+$ המנה שואפת ל-$0^+$; כאשר $x\to4^-$ המנה שואפת ל-$+\infty$.`],
      check: { kind: 'choice', options: [String.raw`$x=0$ בלבד`, String.raw`$x=4$ בלבד`, String.raw`$x=0$, $x=4$ ו-$y=0$`, String.raw`$x=0$ ו-$x=4$`], correct: 3 },
      short: String.raw`$x\to0^+$: $f\to-\infty$; $x\to4^-$: $f\to+\infty$. האסימפטוטות: $x=0$ ו-$x=4$ (אין אופקית, כי התחום חסום).`,
      full: [
        String.raw`כאשר $x\to0^+$: $\dfrac{x}{4-x}\to0^+$, ולכן $f(x)\to-\infty$. הישר $x=0$ אסימפטוטה אנכית.`,
        String.raw`כאשר $x\to4^-$: המונה שואף ל-$4$ והמכנה ל-$0^+$, המנה שואפת ל-$+\infty$, ולכן $f(x)\to+\infty$. הישר $x=4$ אסימפטוטה אנכית.`,
        String.raw`התחום הוא $0<x<4$, ולכן $x$ אינו שואף לאינסוף ואין אסימפטוטה אופקית.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי $f'(x)=\dfrac{4}{x(4-x)}$, והסיקו שהפונקציה עולה בכל תחום הגדרתה.`,
      hints: [String.raw`בתחום ההגדרה אפשר לכתוב $f(x)=\ln x-\ln(4-x)$.`, String.raw`$\left(\ln(4-x)\right)'=\dfrac{-1}{4-x}$. חברו את שני השברים במכנה משותף.`],
      check: { kind: 'self' },
      short: String.raw`$f(x)=\ln x-\ln(4-x)$, ולכן $f'(x)=\dfrac1x+\dfrac1{4-x}=\dfrac{4}{x(4-x)}>0$ בתחום.`,
      full: [
        String.raw`בתחום $0<x<4$ גם $x>0$ וגם $4-x>0$, ולכן $f(x)=\ln x-\ln(4-x)$.`,
        String.raw`$f'(x)=\dfrac1x-\dfrac{-1}{4-x}=\dfrac1x+\dfrac1{4-x}$.`,
        String.raw`מכנה משותף: $f'(x)=\dfrac{(4-x)+x}{x(4-x)}=\dfrac{4}{x(4-x)}$.`,
        String.raw`בתחום $0<x<4$ המונה והמכנה חיוביים, ולכן $f'(x)>0$ והפונקציה עולה בכל תחום הגדרתה (אין לה נקודות קיצון). מ.ש.ל.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הפיתול של הפונקציה.`,
      hints: [String.raw`כתבו $f'(x)=4\left(4x-x^2\right)^{-1}$ וגזרו.`, String.raw`$f''(x)=\dfrac{-4(4-2x)}{(4x-x^2)^2}=\dfrac{8x-16}{x^2(4-x)^2}$.`],
      check: { kind: 'numeric', answer: 2, verify: R9 },
      short: String.raw`$f''(x)=\dfrac{8x-16}{x^2(4-x)^2}=0\iff x=2$, והסימן מתחלף: פיתול ב-$(2,0)$.`,
      full: [
        String.raw`$f'(x)=4\left(4x-x^2\right)^{-1}$, ולכן $f''(x)=-4\left(4x-x^2\right)^{-2}\cdot(4-2x)=\dfrac{8x-16}{x^2(4-x)^2}$.`,
        String.raw`$f''(x)=0$ כאשר $8x-16=0$, כלומר $x=2$.`,
        String.raw`המכנה חיובי. עבור $0<x<2$ מתקיים $f''<0$ (קעורה כלפי מטה), ועבור $2<x<4$ מתקיים $f''>0$ (קעורה כלפי מעלה). לכן $x=2$ נקודת פיתול.`,
        String.raw`$f(2)=\ln\dfrac22=\ln1=0$, כלומר נקודת הפיתול היא $(2,0)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מעבירים משיקים לגרף הפונקציה בנקודות שונות. מהו השיפוע הקטן ביותר שיכול להיות למשיק כזה?`,
      hints: [
        String.raw`שיפוע המשיק הוא $f'(x)$. מחפשים את הערך המינימלי של $f'$, כלומר היכן $(f')'=f''$ מתאפסת.`,
        String.raw`לפי סעיף ד, $f'$ יורדת עבור $0<x<2$ ועולה עבור $2<x<4$. חשבו את $f'(2)$.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: `deriv("log(x/(4-x))", ${R9})` },
      short: String.raw`$f'$ מינימלית בנקודת הפיתול $x=2$: $f'(2)=\dfrac{4}{2\cdot2}=1$.`,
      full: [
        String.raw`שיפוע המשיק בנקודה הוא $f'(x)=\dfrac{4}{x(4-x)}$, ולכן מחפשים את המינימום של $f'$.`,
        String.raw`הנגזרת של $f'$ היא $f''$. לפי סעיף ד: $f''<0$ עבור $0<x<2$ ($f'$ יורדת) ו-$f''>0$ עבור $2<x<4$ ($f'$ עולה). לכן ל-$f'$ מינימום ב-$x=2$.`,
        String.raw`$f'(2)=\dfrac{4}{2\cdot(4-2)}=1$.`,
        String.raw`השיפוע הקטן ביותר הוא $1$, והוא מתקבל במשיק בנקודת הפיתול: $y=x-2$ (הקו המקווקו בשרטוט הפתרון).`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'c5l-10',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-function-relations', 'calc-antiderivative', 'calc-investigation', 'calc-second-derivative'],
  intro: String.raw`הפונקציה $f(x)$ מוגדרת עבור $x>0$, והנגזרת שלה היא $f'(x)=\dfrac8x-2x$. גרף הפונקציה $f$ עובר בנקודה $(1,-1)$. בשרטוט מוצג קטע קצר מגרף **הנגזרת** $f'$.`,
  diagram: { kind: 'plot', xRange: [-0.5, 5], yRange: [-7, 16], functions: [{ expr: '8/x-2*x', domain: [0.5, 1.5], label: "f'" }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.5, 5],
    yRange: [-7, 16],
    functions: [{ expr: '8*log(x)-x^2', domain: [0.45, 4.25], label: 'f' }, { expr: '8/x-2*x', domain: [0.5, 4.6], label: "f'", dashed: true }],
    points: [{ x: 2, y: 1.5452, label: 'max' }, { x: 1, y: -1, label: '(1, -1)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הקיצון של $f$, וקבעו את סוגה.`,
      hints: [String.raw`נקודת קיצון של $f$ נמצאת היכן ש-$f'$ מתאפסת ומחליפה סימן.`, String.raw`$\dfrac8x-2x=0\iff x^2=4$. זכרו ש-$x>0$.`],
      check: { kind: 'numeric', answer: 2, verify: R10 },
      short: String.raw`$\dfrac8x=2x\iff x^2=4$, ובתחום $x=2$. הנגזרת עוברת מחיובית לשלילית: מקסימום.`,
      full: [
        String.raw`$f'(x)=0$: $\dfrac8x=2x$, כלומר $x^2=4$. בתחום $x>0$ הפתרון הוא $x=2$.`,
        String.raw`$f'(1)=8-2=6>0$ ו-$f'(4)=2-8=-6<0$.`,
        String.raw`הנגזרת עוברת ב-$x=2$ מחיובית לשלילית, ולכן ל-$f$ יש שם נקודת מקסימום.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מה אפשר לומר על קעירות הפונקציה $f$?`,
      hints: [String.raw`הקעירות נקבעת לפי הסימן של $f''$, שהיא הנגזרת של $f'$.`, String.raw`$f''(x)=-\dfrac8{x^2}-2$. מה הסימן שלה?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$f$ קעורה כלפי מטה ($\cap$) לכל $x>0$`,
          String.raw`$f$ קעורה כלפי מעלה ($\cup$) לכל $x>0$`,
          String.raw`$f$ קעורה כלפי מעלה עבור $x<2$ וכלפי מטה עבור $x>2$`,
          String.raw`$f$ קעורה כלפי מטה עבור $x<2$ וכלפי מעלה עבור $x>2$`,
        ],
        correct: 0,
      },
      short: String.raw`$f''(x)=-\dfrac8{x^2}-2<0$ לכל $x>0$ ($f'$ יורדת), ולכן $f$ קעורה כלפי מטה בכל התחום ואין לה נקודות פיתול.`,
      full: [
        String.raw`$f''(x)=\left(\dfrac8x-2x\right)'=-\dfrac8{x^2}-2$.`,
        String.raw`שני המחוברים שליליים, ולכן $f''(x)<0$ לכל $x>0$. כלומר $f'$ יורדת בכל התחום (כמו בקטע שבשרטוט).`,
        String.raw`לכן $f$ קעורה כלפי מטה ($\cap$) בכל תחום הגדרתה, ואין לה נקודות פיתול.`,
        String.raw`שימו לב: $x=2$ היא נקודה שבה $f'$ מחליפה סימן (קיצון של $f$), לא נקודה שבה הקעירות מתחלפת.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הפונקציה $f(x)$, וחשבו את הערך המקסימלי שלה. עגלו לשתי ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$f$ היא פונקציה קדומה של $f'$: $\displaystyle\int\dfrac8x\,dx=8\ln x+C$.`,
        String.raw`$f(x)=8\ln x-x^2+C$. הציבו את הנקודה $(1,-1)$ כדי למצוא את $C$.`,
        String.raw`$C=0$. הציבו את שיעור ה-$x$ של המקסימום מסעיף א.`,
      ],
      check: { kind: 'numeric', answer: 1.545177444, tol: 0.01, verify: `-1+integrate("8/x-2*x", 1, ${R10})` },
      short: String.raw`$f(x)=8\ln x-x^2+C$, ומ-$f(1)=-1$ מקבלים $C=0$. $f(2)=8\ln2-4\approx1.55$.`,
      full: [
        String.raw`$f(x)=\displaystyle\int\left(\dfrac8x-2x\right)dx=8\ln x-x^2+C$ (בתחום $x>0$).`,
        String.raw`$f(1)=-1$: $8\ln1-1+C=-1$, ולכן $C=0$ ו-$f(x)=8\ln x-x^2$.`,
        String.raw`המקסימום ב-$x=2$: $f(2)=8\ln2-4$.`,
        String.raw`$8\ln2-4\approx5.545-4\approx1.55$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`כמה נקודות חיתוך יש לגרף הפונקציה $f$ עם ציר $x$?`,
      hints: [
        String.raw`השתמשו בתחומי העלייה והירידה ובסימן של $f$ בנקודות נוחות: $f(1)$, $f(2)$, $f(4)$.`,
        String.raw`בתחום שבו הפונקציה עולה (או יורדת) ומחליפה סימן, יש בדיוק נקודת חיתוך אחת.`,
      ],
      check: { kind: 'choice', options: [String.raw`אין נקודות חיתוך`, String.raw`נקודה אחת`, String.raw`שתי נקודות`, String.raw`שלוש נקודות`], correct: 2 },
      short: String.raw`$f(1)=-1<0$, $f(2)\approx1.55>0$, $f(4)=8\ln4-16<0$; $f$ עולה עד $x=2$ ויורדת אחריו, ולכן יש בדיוק שתי נקודות חיתוך.`,
      full: [
        String.raw`$f$ עולה עבור $0<x<2$ ויורדת עבור $x>2$ (סעיף א).`,
        String.raw`$f(1)=-1<0$ ו-$f(2)=8\ln2-4\approx1.55>0$. בתחום העלייה הפונקציה עוברת משלילית לחיובית, ולכן יש בו בדיוק נקודת חיתוך אחת (בין $1$ ל-$2$).`,
        String.raw`$f(4)=8\ln4-16\approx-4.9<0$. בתחום הירידה הפונקציה עוברת מחיובית לשלילית, ולכן יש בו בדיוק נקודת חיתוך אחת (בין $2$ ל-$4$).`,
        String.raw`בסך הכול: שתי נקודות חיתוך עם ציר $x$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`כתבו את משוואת האסימפטוטה האנכית של גרף הפונקציה $f$, ושרטטו סקיצה של הגרף.`,
      hints: [String.raw`בדקו לאן שואף $f(x)=8\ln x-x^2$ כאשר $x\to0^+$.`, String.raw`בסקיצה: אסימפטוטה, נקודת מקסימום, שתי נקודות חיתוך עם ציר $x$, וקעירות כלפי מטה.`],
      check: { kind: 'self' },
      short: String.raw`כאשר $x\to0^+$: $8\ln x\to-\infty$ ו-$x^2\to0$, ולכן $f\to-\infty$ והאסימפטוטה היא $x=0$. הסקיצה: בשרטוט הפתרון.`,
      full: [
        String.raw`כאשר $x\to0^+$: $8\ln x\to-\infty$ ו-$x^2\to0$, ולכן $f(x)\to-\infty$. הישר $x=0$ (ציר $y$) הוא אסימפטוטה אנכית.`,
        String.raw`הגרף עולה מ-$-\infty$ לאורך ציר $y$, חותך את ציר $x$ בין $1$ ל-$2$, ומגיע למקסימום $(2,\,8\ln2-4)\approx(2,\,1.55)$.`,
        String.raw`אחרי המקסימום הגרף יורד, חותך את ציר $x$ בין $2$ ל-$4$, וממשיך לרדת.`,
        String.raw`הגרף קעור כלפי מטה ($\cap$) לכל אורכו ועובר בנקודה $(1,-1)$. ראו שרטוט הפתרון (הקו המקווקו הוא $f'$).`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'c5l-11',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives', 'calc-second-derivative', 'calc-function-relations'],
  intro: String.raw`נתונה הפונקציה $f(x)=x\ln^2x$, המוגדרת עבור $x>0$. (הסימון $\ln^2x$ פירושו $(\ln x)^2$.) בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.2, 2.8], yRange: [-0.4, 2.6], functions: [{ expr: 'x*log(x)^2', domain: [1.8, 2.6], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.2, 2.8],
    yRange: [-0.4, 2.6],
    functions: [{ expr: 'x*log(x)^2', domain: [0.0005, 2.6], label: 'f' }],
    points: [{ x: 0.1353, y: 0.5413, label: 'max' }, { x: 1, y: 0, label: 'min' }, { x: 0.3679, y: 0.3679, label: 'פיתול' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הסבירו מדוע $f(x)\ge0$ לכל $x$ בתחום, ומצאו את הנקודה המשותפת לגרף הפונקציה ולציר $x$.`,
      hints: [String.raw`מה הסימן של כל אחד מהגורמים $x$ ו-$\ln^2x$ בתחום $x>0$?`, String.raw`מכפלה מתאפסת כאשר אחד הגורמים מתאפס; $x\ne0$ בתחום.`],
      check: { kind: 'self' },
      short: String.raw`$x>0$ ו-$\ln^2x\ge0$, ולכן $f(x)\ge0$. $f(x)=0\iff\ln x=0\iff x=1$: הנקודה $(1,0)$.`,
      full: [
        String.raw`בתחום $x>0$, ו-$\ln^2x=(\ln x)^2\ge0$ כי זה ריבוע. מכפלת מספר חיובי במספר אי-שלילי היא אי-שלילית, ולכן $f(x)\ge0$.`,
        String.raw`$f(x)=0$ רק כאשר $\ln^2x=0$, כלומר $\ln x=0$ ו-$x=1$.`,
        String.raw`הנקודה המשותפת היא $(1,0)$. מכיוון ש-$f(x)\ge0$, הגרף אינו עובר מתחת לציר $x$: הוא משיק לו בנקודה זו.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הנגזרת $f'(x)$ מתאפסת בשתי נקודות. מצאו את שיעור ה-$x$ של **הקטנה** מביניהן. עגלו לשלוש ספרות אחרי הנקודה.`,
      hints: [
        String.raw`כלל המכפלה, ו-$\left(\ln^2x\right)'=\dfrac{2\ln x}{x}$.`,
        String.raw`$f'(x)=\ln^2x+2\ln x=\ln x\,(\ln x+2)$.`,
      ],
      check: { kind: 'numeric', answer: 0.1353352832, tol: 0.001, verify: R11 },
      short: String.raw`$f'(x)=\ln x(\ln x+2)=0\iff\ln x=0$ או $\ln x=-2$, כלומר $x=1$ או $x=e^{-2}\approx0.135$. הקטנה: $e^{-2}$.`,
      full: [
        String.raw`כלל המכפלה: $f'(x)=1\cdot\ln^2x+x\cdot\dfrac{2\ln x}{x}=\ln^2x+2\ln x$.`,
        String.raw`מוציאים גורם משותף: $f'(x)=\ln x\,(\ln x+2)$.`,
        String.raw`$f'(x)=0$ כאשר $\ln x=0$, כלומר $x=1$, או $\ln x=-2$, כלומר $x=e^{-2}$.`,
        String.raw`הקטנה מהשתיים: $x=e^{-2}=\dfrac1{e^2}\approx0.135$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`קבעו את סוג נקודות הקיצון של הפונקציה.`,
      hints: [String.raw`בדקו את הסימן של $f'(x)=\ln x(\ln x+2)$ בכל אחד משלושת התחומים.`, String.raw`עבור $x<e^{-2}$ שני הגורמים שליליים; עבור $e^{-2}<x<1$ הסימנים שונים.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`שתי הנקודות הן נקודות מינימום`,
          String.raw`מקסימום ב-$x=e^{-2}$ ומינימום ב-$x=1$`,
          String.raw`מינימום ב-$x=e^{-2}$ ומקסימום ב-$x=1$`,
          String.raw`יש רק נקודת קיצון אחת, מינימום ב-$x=1$`,
        ],
        correct: 1,
      },
      short: String.raw`$f'>0$ עבור $0<x<e^{-2}$, $f'<0$ עבור $e^{-2}<x<1$, $f'>0$ עבור $x>1$: מקסימום ב-$x=e^{-2}$ ומינימום ב-$x=1$.`,
      full: [
        String.raw`עבור $0<x<e^{-2}$: $\ln x<-2$, ולכן $\ln x<0$ וגם $\ln x+2<0$. המכפלה חיובית ו-$f$ עולה.`,
        String.raw`עבור $e^{-2}<x<1$: $\ln x<0$ ו-$\ln x+2>0$. המכפלה שלילית ו-$f$ יורדת.`,
        String.raw`עבור $x>1$: שני הגורמים חיוביים, ו-$f$ עולה.`,
        String.raw`לכן ב-$x=e^{-2}$ יש נקודת מקסימום, וב-$x=1$ נקודת מינימום (בהתאמה לסעיף א: $f(1)=0$ הוא הערך הקטן ביותר של הפונקציה).`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את ערך הפונקציה בנקודת המקסימום. עגלו לשתי ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו $x=e^{-2}$: אז $\ln x=-2$.`],
      check: { kind: 'numeric', answer: 0.5413411329, tol: 0.01, verify: `${R11}*log(${R11})^2` },
      short: String.raw`$f\left(e^{-2}\right)=e^{-2}\cdot(-2)^2=\dfrac4{e^2}\approx0.54$.`,
      full: [String.raw`$\ln\left(e^{-2}\right)=-2$, ולכן $\ln^2\left(e^{-2}\right)=4$.`, String.raw`$f\left(e^{-2}\right)=e^{-2}\cdot4=\dfrac4{e^2}\approx0.54$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`בתחום הירידה של הפונקציה, מהו השיפוע של המשיק התלול ביותר לגרף? (כלומר, מצאו את הערך המינימלי של $f'$.)`,
      hints: [
        String.raw`כדי למצוא מינימום של $f'$ גוזרים אותה: $f''(x)=\dfrac{2\ln x+2}{x}$.`,
        String.raw`$f''(x)=0$ כאשר $\ln x=-1$, כלומר $x=\dfrac1e$. זו נקודת הפיתול של $f$. הציבו ב-$f'$.`,
      ],
      check: { kind: 'numeric', answer: -1, verify: 'deriv("x*log(x)^2", root("(2*log(x)+2)/x", 0.1, 1))' },
      short: String.raw`$f''(x)=\dfrac{2\ln x+2}{x}=0\iff x=\dfrac1e$ (פיתול של $f$, מינימום של $f'$), ו-$f'\left(\dfrac1e\right)=(-1)^2+2\cdot(-1)=-1$.`,
      full: [
        String.raw`$f'(x)=\ln^2x+2\ln x$, ולכן $f''(x)=\dfrac{2\ln x}{x}+\dfrac2x=\dfrac{2\ln x+2}{x}$.`,
        String.raw`$f''(x)=0$ כאשר $\ln x=-1$, כלומר $x=e^{-1}=\dfrac1e$.`,
        String.raw`עבור $0<x<\dfrac1e$ מתקיים $f''<0$ ($f'$ יורדת, $f$ קעורה כלפי מטה), ועבור $x>\dfrac1e$ מתקיים $f''>0$ ($f'$ עולה, $f$ קעורה כלפי מעלה). לכן ל-$f'$ מינימום ב-$x=\dfrac1e$, ול-$f$ נקודת פיתול שם.`,
        String.raw`$f'\left(\dfrac1e\right)=(-1)^2+2\cdot(-1)=-1$. השיפוע של המשיק התלול ביותר בתחום הירידה הוא $-1$, בנקודת הפיתול $\left(\dfrac1e,\dfrac1e\right)$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'c5l-12',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives', 'calc-second-derivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=2\ln x-\ln(x-1)$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-0.5, 10], yRange: [-0.5, 4.2], functions: [{ expr: '2*log(x)-log(x-1)', domain: [6, 9], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.5, 10],
    yRange: [-0.5, 4.2],
    functions: [{ expr: '2*log(x)-log(x-1)', domain: [1.017, 10], label: 'f' }],
    asymptotes: [{ x: 1 }],
    points: [{ x: 2, y: 1.3863, label: 'min' }, { x: 3.4142, y: 1.5745, label: 'פיתול' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה, ומהן האסימפטוטות האנכיות שלה?`,
      hints: [String.raw`שני הלוגריתמים צריכים להיות מוגדרים בו-זמנית.`, String.raw`אסימפטוטה אנכית יכולה להיות רק בקצה של תחום ההגדרה. בדקו לאן שואף $-\ln(x-1)$ כאשר $x\to1^+$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`התחום $x>0$; האסימפטוטה $x=0$`,
          String.raw`התחום $x>0$, $x\ne1$; האסימפטוטה $x=1$`,
          String.raw`התחום $x>1$; האסימפטוטות $x=0$ ו-$x=1$`,
          String.raw`התחום $x>1$; האסימפטוטה $x=1$`,
        ],
        correct: 3,
      },
      short: String.raw`דרוש $x>0$ וגם $x-1>0$, כלומר $x>1$. כאשר $x\to1^+$: $-\ln(x-1)\to+\infty$, ולכן $x=1$ אסימפטוטה אנכית (יחידה).`,
      full: [
        String.raw`$\ln x$ מוגדר עבור $x>0$, ו-$\ln(x-1)$ מוגדר עבור $x>1$. שני התנאים יחד: $x>1$.`,
        String.raw`כאשר $x\to1^+$: $2\ln x\to0$ ו-$\ln(x-1)\to-\infty$, ולכן $f(x)\to+\infty$. הישר $x=1$ אסימפטוטה אנכית.`,
        String.raw`הישר $x=0$ אינו אסימפטוטה: הפונקציה אינה מוגדרת בסביבת $x=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את נקודת הקיצון של הפונקציה, קבעו את סוגה, וכתבו את שיעור ה-$y$ שלה. עגלו לשתי ספרות אחרי הנקודה.`,
      hints: [String.raw`$f'(x)=\dfrac2x-\dfrac1{x-1}$. חברו במכנה משותף.`, String.raw`$f'(x)=\dfrac{x-2}{x(x-1)}$. בתחום $x>1$ המכנה חיובי.`],
      check: { kind: 'numeric', answer: 1.386294361, tol: 0.01, verify: `2*log(${R12})-log(${R12}-1)` },
      short: String.raw`$f'(x)=\dfrac{x-2}{x(x-1)}=0\iff x=2$ (מינימום), ו-$f(2)=2\ln2-\ln1=2\ln2\approx1.39$.`,
      full: [
        String.raw`$f'(x)=\dfrac2x-\dfrac1{x-1}=\dfrac{2(x-1)-x}{x(x-1)}=\dfrac{x-2}{x(x-1)}$.`,
        String.raw`$f'(x)=0$ כאשר $x=2$ (בתחום).`,
        String.raw`בתחום $x>1$ המכנה חיובי. עבור $1<x<2$ הנגזרת שלילית ($f$ יורדת), ועבור $x>2$ היא חיובית ($f$ עולה). לכן זו נקודת מינימום.`,
        String.raw`$f(2)=2\ln2-\ln1=2\ln2\approx1.39$. נקודת המינימום: $(2,\,2\ln2)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הפיתול של הפונקציה. עגלו לשתי ספרות אחרי הנקודה.`,
      hints: [
        String.raw`גזרו את $f'(x)=\dfrac2x-\dfrac1{x-1}$ (נוח יותר מהצורה המצומצמת).`,
        String.raw`$f''(x)=-\dfrac2{x^2}+\dfrac1{(x-1)^2}$. השוו לאפס: $x^2=2(x-1)^2$.`,
        String.raw`בתחום $x>1$ שני האגפים חיוביים, ולכן אפשר להוציא שורש: $x=\sqrt2\,(x-1)$.`,
      ],
      check: { kind: 'numeric', answer: 3.414213562, tol: 0.01, verify: 'root("-2/x^2+1/(x-1)^2", 2.2, 6)' },
      short: String.raw`$f''(x)=-\dfrac2{x^2}+\dfrac1{(x-1)^2}=0\iff x^2=2(x-1)^2$, ובתחום $x=2+\sqrt2\approx3.41$.`,
      full: [
        String.raw`$f''(x)=-\dfrac2{x^2}+\dfrac1{(x-1)^2}$.`,
        String.raw`$f''(x)=0$: $\dfrac1{(x-1)^2}=\dfrac2{x^2}$, כלומר $x^2=2(x-1)^2$, או $x^2-4x+2=0$.`,
        String.raw`$x=\dfrac{4\pm\sqrt{8}}{2}=2\pm\sqrt2$. הפתרון $2-\sqrt2\approx0.59$ אינו בתחום $x>1$, ולכן $x=2+\sqrt2\approx3.41$.`,
        String.raw`בדיקת סימן: $f''(2)=-\dfrac12+1>0$ ו-$f''(5)=-\dfrac2{25}+\dfrac1{16}<0$. הנגזרת השנייה מחליפה סימן, ולכן זו נקודת פיתול: הפונקציה קעורה כלפי מעלה עבור $1<x<2+\sqrt2$ וכלפי מטה עבור $x>2+\sqrt2$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`עבור אילו ערכים של $k$ יש למשוואה $f(x)=k$ בדיוק שני פתרונות?`,
      hints: [
        String.raw`חשבו על הישר האופקי $y=k$ ועל מספר נקודות החיתוך שלו עם הגרף.`,
        String.raw`הפונקציה יורדת מ-$+\infty$ עד למינימום, ואז עולה. לאן היא שואפת כאשר $x\to\infty$? כתבו $f(x)=\ln\dfrac{x^2}{x-1}$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$k>2\ln2$`, String.raw`$k=2\ln2$`, String.raw`$k<2\ln2$`, String.raw`לכל $k$`], correct: 0 },
      short: String.raw`$f$ יורדת מ-$+\infty$ למינימום $2\ln2$ ואז עולה ל-$+\infty$, ולכן ישר $y=k$ חותך את הגרף פעמיים כאשר $k>2\ln2$.`,
      full: [
        String.raw`עבור $1<x<2$ הפונקציה יורדת מ-$+\infty$ (ליד האסימפטוטה $x=1$) עד לערך המינימלי $2\ln2$.`,
        String.raw`עבור $x>2$ הפונקציה עולה. $f(x)=\ln\dfrac{x^2}{x-1}$, ו-$\dfrac{x^2}{x-1}>x$, ולכן $f(x)>\ln x\to\infty$: הפונקציה עולה ללא חסם.`,
        String.raw`לכן כל ערך $k>2\ln2$ מתקבל פעם אחת בתחום הירידה ופעם אחת בתחום העלייה: בדיוק שני פתרונות.`,
        String.raw`עבור $k=2\ln2$ יש פתרון יחיד ($x=2$), ועבור $k<2\ln2$ אין פתרון.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וסמנו בה את האסימפטוטה, את נקודת הקיצון ואת נקודת הפיתול.`,
      hints: [String.raw`אספו את הממצאים: תחום $x>1$, אסימפטוטה $x=1$, מינימום ב-$x=2$, פיתול ב-$x=2+\sqrt2$.`, String.raw`אחרי נקודת הפיתול הגרף ממשיך לעלות, אבל קעור כלפי מטה (עלייה שמאטה).`],
      check: { kind: 'self' },
      short: String.raw`הגרף יורד מ-$+\infty$ לאורך $x=1$ עד $(2,\,2\ln2)$, ואז עולה; ב-$x=2+\sqrt2$ הקעירות מתחלפת מ-$\cup$ ל-$\cap$. ראו שרטוט הפתרון.`,
      full: [
        String.raw`מסמנים את האסימפטוטה האנכית $x=1$; הגרף כולו מימין לה.`,
        String.raw`ליד האסימפטוטה הגרף יורד מ-$+\infty$ עד לנקודת המינימום $(2,\,2\ln2)\approx(2,\,1.39)$. הגרף כולו מעל ציר $x$ ואינו חותך את הצירים.`,
        String.raw`מ-$x=2$ הגרף עולה. עד $x=2+\sqrt2\approx3.41$ הוא קעור כלפי מעלה, ואחריו קעור כלפי מטה; נקודת הפיתול היא בערך $(3.41,\,1.57)$.`,
        String.raw`הגרף ממשיך לעלות לאט, ללא אסימפטוטה אופקית. ראו שרטוט הפתרון.`,
      ],
    },
  ],
};

export const calc582InvestigateLog: ExerciseSet = {
  id: 'calc582-investigate-log',
  questionnaire: '35582',
  title: 'חקירת פונקציה לוגריתמית',
  topicIds: ['differential-integral'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
