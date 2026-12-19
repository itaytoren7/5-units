import type { Exercise, ExerciseSet } from './types';

/**
 * סט: חקירת פונקציית שורש (שאלון 35581).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 חקירות מלאות בסגנון בגרות.
 * בשרטוטי השאלה מוצג רק חלק מהגרף (רחוק מקצה התחום ומנקודות הקיצון), כדי שהתשובה לא תיקרא ממנו.
 */

const T = 'differential-calculus';
const INV = 'diff-investigation';
const CUT = 'diff-intersections-monotonicity';
const RULES = 'diff-rules';
const SEC = 'diff-second-derivative';
const CONCEPT = 'diff-derivative-concept';

/* verify helper: substitute a value (itself a mathjs expression) into a function of x */
const at = (expr: string, value: string): string => expr.split('x').join(`(${value})`);

const F1 = 'sqrt(2*x-6)/(x-5)';
const F2 = '5-sqrt(3*x+12)';
const F3 = 'x+sqrt(4*x-8)';
const F4 = 'x*sqrt(x+3)';
const F5 = 'sqrt(12+4*x-x^2)';
const F6 = 'x/sqrt(x-4)';
const F7 = 'x-4*sqrt(x-3)';
const F8 = 'sqrt(x^2-6*x+5)';
const F9 = 'x^2*sqrt(5-x)';
const F10 = 'sqrt(x)/(x+4)';
const F11 = 'sqrt(x+4)+sqrt(12-x)';
const F12 = 'x*sqrt(x)-3*x';

const e1: Exercise = {
  id: 'cirt-1',
  level: 1,
  topicId: T,
  subtopicIds: [INV],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{\sqrt{2x-6}}{x-5}$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [0, 13], yRange: [-4, 5], functions: [{ expr: F1, label: 'f', domain: [6.5, 12.5] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [0, 13],
    yRange: [-4, 5],
    functions: [
      { expr: F1, label: 'f', domain: [5.05, 12.5] },
      { expr: F1, domain: [3, 4.95] },
    ],
    asymptotes: [{ x: 5 }],
    points: [{ x: 3, y: 0, label: '(3,0)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`יש שתי דרישות: הביטוי שבתוך השורש אינו שלילי, והמכנה שונה מאפס.`, String.raw`פתרו $2x-6\ge 0$, ובדקו בנפרד מתי $x-5=0$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x\ge 3$`, String.raw`$x\ge 3$ וגם $x\ne 5$`, String.raw`$x>3$ וגם $x\ne 5$`, String.raw`$x\ne 5$`],
        correct: 1,
      },
      short: String.raw`$2x-6\ge 0$ נותן $x\ge 3$, והמכנה דורש $x\ne 5$. תחום ההגדרה: $x\ge 3$ וגם $x\ne 5$.`,
      full: [
        String.raw`הביטוי שבתוך השורש חייב להיות אי-שלילי: $2x-6\ge 0$, כלומר $x\ge 3$.`,
        String.raw`המכנה חייב להיות שונה מאפס: $x-5\ne 0$, כלומר $x\ne 5$.`,
        String.raw`$x=3$ שייך לתחום: שם המונה שווה $0$ והמכנה שווה $-2$, ולכן $f(3)=0$.`,
        String.raw`תחום ההגדרה: $x\ge 3$ וגם $x\ne 5$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cirt-2',
  level: 1,
  topicId: T,
  subtopicIds: [INV, CUT],
  intro: String.raw`נתונה הפונקציה $f(x)=5-\sqrt{3x+12}$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-6, 9], yRange: [-2, 6.5], functions: [{ expr: F2, label: 'f', domain: [-1, 8.5] }] },
  solutionDiagram: { kind: 'plot', xRange: [-6, 9], yRange: [-2, 6.5], functions: [{ expr: F2, label: 'f', domain: [-4, 8.5] }], points: [{ x: -4, y: 5, label: '(-4,5)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהטענות הבאות נכונה לגבי נקודות הקיצון של הפונקציה?`,
      hints: [
        String.raw`מצאו תחילה את תחום ההגדרה. לפונקציית שורש יש נקודת קצה, וגם היא יכולה להיות נקודת קיצון.`,
        String.raw`$f'(x)=-\dfrac{3}{2\sqrt{3x+12}}$. מה סימן הנגזרת בכל התחום?`,
        String.raw`פונקציה שיורדת בכל תחומה מקבלת את הערך הגדול ביותר בתחילת התחום.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$(-4,5)$ היא נקודת מקסימום מוחלט (קיצון בקצה התחום)`,
          String.raw`$(-4,5)$ היא נקודת מינימום מוחלט (קיצון בקצה התחום)`,
          String.raw`אין לפונקציה נקודות קיצון, כי הנגזרת אינה מתאפסת`,
          String.raw`$(0,\,5-\sqrt{12})$ היא נקודת מקסימום`,
        ],
        correct: 0,
      },
      short: String.raw`התחום $x\ge -4$ והנגזרת שלילית בכל $x>-4$, לכן הפונקציה יורדת, ובקצה $(-4,5)$ יש מקסימום מוחלט.`,
      full: [
        String.raw`תחום ההגדרה: $3x+12\ge 0$, כלומר $x\ge -4$.`,
        String.raw`$f'(x)=-\dfrac{3}{2\sqrt{3x+12}}$. עבור $x>-4$ הנגזרת שלילית, ולכן הפונקציה יורדת בכל תחומה.`,
        String.raw`הנגזרת אינה מתאפסת, אבל זה לא אומר שאין קיצון: בקצה התחום $x=-4$ הפונקציה מקבלת את הערך $f(-4)=5-0=5$, וכל ערך אחר שלה קטן ממנו.`,
        String.raw`לכן $(-4,5)$ היא נקודת מקסימום מוחלט, בקצה התחום. מינימום אין, כי הפונקציה ממשיכה לרדת.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cirt-3',
  level: 1,
  topicId: T,
  subtopicIds: [CONCEPT, RULES],
  intro: String.raw`נתונה הפונקציה $f(x)=x+\sqrt{4x-8}$. בשרטוט מוצג חלק מגרף הפונקציה. באחת מנקודות הגרף המשיק לגרף מאונך לציר ה-$x$ (משיק אנכי).`,
  diagram: { kind: 'plot', xRange: [0, 9], yRange: [0, 14], functions: [{ expr: F3, label: 'f', domain: [3.2, 8.5] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [0, 9],
    yRange: [0, 14],
    functions: [{ expr: F3, label: 'f', domain: [2, 8.5] }],
    points: [{ x: 2, y: 2, label: '(2,2)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה שבה המשיק לגרף אנכי.`,
      hints: [
        String.raw`משיק אנכי מתקבל בנקודה שבה הפונקציה מוגדרת, אבל הנגזרת אינה מוגדרת ושואפת לאינסוף.`,
        String.raw`$f'(x)=1+\dfrac{2}{\sqrt{4x-8}}$. עבור איזה $x$ מתאפס המכנה?`,
      ],
      check: { kind: 'numeric', answer: 2, verify: "root('4*x-8', 0, 5)" },
      short: String.raw`$f'(x)=1+\dfrac{2}{\sqrt{4x-8}}$ אינה מוגדרת ב-$x=2$ ושואפת שם לאינסוף, והפונקציה מוגדרת שם. המשיק האנכי ב-$x=2$.`,
      full: [
        String.raw`תחום ההגדרה: $4x-8\ge 0$, כלומר $x\ge 2$.`,
        String.raw`$f'(x)=1+\dfrac{4}{2\sqrt{4x-8}}=1+\dfrac{2}{\sqrt{4x-8}}$.`,
        String.raw`הנגזרת מוגדרת רק עבור $x>2$. כאשר $x$ מתקרב ל-$2$ מימין, המכנה שואף לאפס והנגזרת שואפת ל-$+\infty$.`,
        String.raw`הפונקציה עצמה מוגדרת ב-$x=2$: $f(2)=2+0=2$. לכן בנקודה $(2,2)$ המשיק אנכי, ומשוואתו $x=2$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cirt-4',
  level: 1,
  topicId: T,
  subtopicIds: [RULES, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=x\sqrt{x+3}$, המוגדרת עבור $x\ge -3$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-4, 3], yRange: [-3.5, 5.5], functions: [{ expr: F4, label: 'f', domain: [-0.8, 2.2] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 3],
    yRange: [-3.5, 5.5],
    functions: [{ expr: F4, label: 'f', domain: [-3, 2.2] }],
    points: [
      { x: -2, y: -2, label: 'min (-2,-2)' },
      { x: -3, y: 0 },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`לפונקציה נקודת מינימום אחת שבה הנגזרת מתאפסת. מצאו את שיעור ה-$y$ של נקודה זו.`,
      hints: [
        String.raw`גזרו לפי כלל המכפלה: $f'(x)=\sqrt{x+3}+\dfrac{x}{2\sqrt{x+3}}$.`,
        String.raw`עשו מכנה משותף: $f'(x)=\dfrac{2(x+3)+x}{2\sqrt{x+3}}$, והשוו את המונה לאפס.`,
        String.raw`הציבו את ה-$x$ שמצאתם בפונקציה $f$ עצמה, לא בנגזרת.`,
      ],
      check: { kind: 'numeric', answer: -2, verify: at(F4, "root('sqrt(x+3)+x/(2*sqrt(x+3))', -2.9, 0)") },
      short: String.raw`$f'(x)=\dfrac{3x+6}{2\sqrt{x+3}}=0$ כאשר $x=-2$, והנגזרת עוברת שם משלילית לחיובית. $f(-2)=-2\cdot 1=-2$.`,
      full: [
        String.raw`כלל המכפלה: $f'(x)=1\cdot\sqrt{x+3}+x\cdot\dfrac{1}{2\sqrt{x+3}}$.`,
        String.raw`מכנה משותף: $f'(x)=\dfrac{2(x+3)+x}{2\sqrt{x+3}}=\dfrac{3x+6}{2\sqrt{x+3}}$.`,
        String.raw`$f'(x)=0$ כאשר $3x+6=0$, כלומר $x=-2$ (בתוך התחום).`,
        String.raw`המכנה חיובי עבור $x>-3$, ולכן סימן הנגזרת כסימן $3x+6$: שלילית עבור $-3<x<-2$ וחיובית עבור $x>-2$. לכן ב-$x=-2$ יש מינימום.`,
        String.raw`$f(-2)=-2\cdot\sqrt{1}=-2$. נקודת המינימום: $(-2,-2)$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cirt-5',
  level: 2,
  topicId: T,
  subtopicIds: [INV, RULES, CONCEPT],
  intro: String.raw`נתונה הפונקציה $f(x)=\sqrt{12+4x-x^2}$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-4, 8], yRange: [-1, 5.5], functions: [{ expr: F5, label: 'f', domain: [-1, 0.8] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 8],
    yRange: [-1, 5.5],
    functions: [{ expr: F5, label: 'f', domain: [-2, 6] }],
    points: [
      { x: 2, y: 4, label: 'max (2,4)' },
      { x: -2, y: 0, label: '(-2,0)' },
      { x: 6, y: 0, label: '(6,0)' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`דרשו $12+4x-x^2\ge 0$.`, String.raw`אפסי הביטוי הם $x=-2$ ו-$x=6$, והפרבולה $y=12+4x-x^2$ היא פרבולה "עצובה". היכן היא אי-שלילית?`],
      check: {
        kind: 'choice',
        options: [String.raw`$-2\le x\le 6$`, String.raw`$x\le -2$ או $x\ge 6$`, String.raw`$-2<x<6$`, String.raw`$-6\le x\le 2$`],
        correct: 0,
      },
      short: String.raw`$12+4x-x^2=-(x-6)(x+2)\ge 0$ בין השורשים: $-2\le x\le 6$.`,
      full: [
        String.raw`דרישה: $12+4x-x^2\ge 0$.`,
        String.raw`אפסים: $x^2-4x-12=0$, כלומר $(x-6)(x+2)=0$, ולכן $x=6$ או $x=-2$.`,
        String.raw`המקדם של $x^2$ שלילי, ולכן הביטוי אי-שלילי בין השורשים.`,
        String.raw`תחום ההגדרה: $-2\le x\le 6$ (הקצוות כלולים, כי שם השורש שווה $0$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הערך המקסימלי של הפונקציה.`,
      hints: [String.raw`$f'(x)=\dfrac{4-2x}{2\sqrt{12+4x-x^2}}$.`, String.raw`הנגזרת מתאפסת כאשר המונה מתאפס. הציבו את ה-$x$ שמצאתם ב-$f$.`],
      check: { kind: 'numeric', answer: 4, verify: at(F5, "root('(4-2*x)/(2*sqrt(12+4*x-x^2))', 0, 5)") },
      short: String.raw`$f'(x)=\dfrac{2-x}{\sqrt{12+4x-x^2}}=0$ כאשר $x=2$; $f(2)=\sqrt{16}=4$.`,
      full: [
        String.raw`נגזרת של הרכבה: $f'(x)=\dfrac{4-2x}{2\sqrt{12+4x-x^2}}=\dfrac{2-x}{\sqrt{12+4x-x^2}}$.`,
        String.raw`$f'(x)=0$ כאשר $x=2$.`,
        String.raw`המכנה חיובי, ולכן הנגזרת חיובית עבור $-2<x<2$ ושלילית עבור $2<x<6$: ב-$x=2$ יש מקסימום.`,
        String.raw`$f(2)=\sqrt{12+8-4}=\sqrt{16}=4$. זהו הערך המקסימלי (מקסימום מוחלט).`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`באילו נקודות על הגרף המשיק לגרף אנכי (מאונך לציר ה-$x$)?`,
      hints: [String.raw`חפשו נקודות שבהן הפונקציה מוגדרת, אבל המכנה של הנגזרת מתאפס.`, String.raw`המכנה $\sqrt{12+4x-x^2}$ מתאפס בדיוק בקצות התחום.`],
      check: {
        kind: 'choice',
        options: [String.raw`רק בנקודה $(2,4)$`, String.raw`רק בנקודה $(-2,0)$`, String.raw`בנקודות $(-2,0)$ ו-$(6,0)$`, String.raw`אין נקודות כאלה`],
        correct: 2,
      },
      short: String.raw`בקצות התחום $x=-2$ ו-$x=6$ הפונקציה מוגדרת ומכנה הנגזרת מתאפס, לכן המשיק אנכי ב-$(-2,0)$ וב-$(6,0)$.`,
      full: [
        String.raw`$f'(x)=\dfrac{2-x}{\sqrt{12+4x-x^2}}$ אינה מוגדרת כאשר $12+4x-x^2=0$, כלומר ב-$x=-2$ וב-$x=6$.`,
        String.raw`כאשר $x\to -2^+$ המונה שואף ל-$4$ והמכנה ל-$0^+$, ולכן $f'(x)\to +\infty$. כאשר $x\to 6^-$ המונה שואף ל-$-4$, ולכן $f'(x)\to -\infty$.`,
        String.raw`הפונקציה מוגדרת בשתי הנקודות: $f(-2)=f(6)=0$. לכן המשיקים בנקודות $(-2,0)$ ו-$(6,0)$ אנכיים.`,
        String.raw`ב-$(2,4)$ הנגזרת שווה $0$, ושם המשיק דווקא אופקי. (שתי נקודות הקצה הן גם נקודות המינימום המוחלט של הפונקציה.)`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cirt-6',
  level: 2,
  topicId: T,
  subtopicIds: [INV, RULES, CUT],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x}{\sqrt{x-4}}$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [0, 24], yRange: [0, 9], functions: [{ expr: F6, label: 'f', domain: [13, 23] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [0, 24],
    yRange: [0, 9],
    functions: [{ expr: F6, label: 'f', domain: [4.05, 23] }],
    asymptotes: [{ x: 4 }],
    points: [{ x: 8, y: 4, label: 'min (8,4)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה, ומהי האסימפטוטה האנכית שלה?`,
      hints: [String.raw`השורש נמצא במכנה: הביטוי שבתוכו צריך להיות חיובי ממש.`, String.raw`בדקו מה קורה ל-$f(x)$ כאשר $x$ מתקרב ל-$4$ מימין: המונה שואף ל-$4$ והמכנה ל-$0$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`תחום: $x\ge 4$; אין אסימפטוטה אנכית`,
          String.raw`תחום: $x>4$; אסימפטוטה אנכית $x=4$`,
          String.raw`תחום: $x\ne 4$; אסימפטוטה אנכית $x=4$`,
          String.raw`תחום: $x>0$; אסימפטוטה אנכית $x=0$`,
        ],
        correct: 1,
      },
      short: String.raw`שורש במכנה: $x-4>0$, כלומר $x>4$. כאשר $x\to 4^+$ הפונקציה שואפת ל-$+\infty$, ולכן $x=4$ אסימפטוטה אנכית.`,
      full: [
        String.raw`הביטוי שבתוך השורש אינו שלילי, והמכנה שונה מאפס. יחד: $x-4>0$, כלומר $x>4$.`,
        String.raw`כאשר $x\to 4^+$: המונה שואף ל-$4$, והמכנה שואף ל-$0$ דרך ערכים חיוביים. לכן $f(x)\to +\infty$.`,
        String.raw`הישר $x=4$ הוא אסימפטוטה אנכית (הגרף מתקרב אליו רק מימין).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת המינימום של הפונקציה.`,
      hints: [
        String.raw`גזרו לפי כלל המנה: $f'(x)=\dfrac{\sqrt{x-4}-\dfrac{x}{2\sqrt{x-4}}}{x-4}$.`,
        String.raw`כפלו מונה ומכנה ב-$2\sqrt{x-4}$: המונה הופך ל-$2(x-4)-x$.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: at(F6, "root('sqrt(x-4)-x/(2*sqrt(x-4))', 5, 20)") },
      short: String.raw`$f'(x)=\dfrac{x-8}{2(x-4)\sqrt{x-4}}=0$ כאשר $x=8$; $f(8)=\dfrac{8}{\sqrt4}=4$.`,
      full: [
        String.raw`כלל המנה: $f'(x)=\dfrac{1\cdot\sqrt{x-4}-x\cdot\dfrac{1}{2\sqrt{x-4}}}{x-4}$.`,
        String.raw`כופלים מונה ומכנה ב-$2\sqrt{x-4}$: $f'(x)=\dfrac{2(x-4)-x}{2(x-4)\sqrt{x-4}}=\dfrac{x-8}{2(x-4)\sqrt{x-4}}$.`,
        String.raw`$f'(x)=0$ כאשר $x=8$. המכנה חיובי בתחום, ולכן הנגזרת שלילית עבור $4<x<8$ וחיובית עבור $x>8$: מינימום.`,
        String.raw`$f(8)=\dfrac{8}{\sqrt{4}}=4$. נקודת המינימום: $(8,4)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור אילו ערכי $k$ אין פתרון למשוואה $f(x)=k$?`,
      hints: [String.raw`חשבו על הישר האופקי $y=k$: מתי הוא אינו פוגש את הגרף?`, String.raw`הפונקציה יורדת מ-$+\infty$ עד המינימום ואחריו עולה ללא גבול. מהו הערך הקטן ביותר שהיא מקבלת?`],
      check: { kind: 'choice', options: [String.raw`$k<4$`, String.raw`$k\le 4$`, String.raw`$k<0$`, String.raw`$k<8$`], correct: 0 },
      short: String.raw`המינימום המוחלט הוא $4$ והפונקציה מקבלת כל ערך מ-$4$ ומעלה, לכן אין פתרון עבור $k<4$.`,
      full: [
        String.raw`הפונקציה יורדת בתחום $4<x<8$ מ-$+\infty$ עד $4$, ועולה עבור $x>8$ ללא גבול.`,
        String.raw`לכן $(8,4)$ היא נקודת מינימום מוחלט, והפונקציה מקבלת את כל הערכים $y\ge 4$ ורק אותם.`,
        String.raw`עבור $k=4$ יש פתרון אחד ($x=8$), ועבור $k>4$ שני פתרונות.`,
        String.raw`עבור $k<4$ הישר $y=k$ אינו פוגש את הגרף, ואין פתרון.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cirt-7',
  level: 2,
  topicId: T,
  subtopicIds: [INV, RULES, CUT],
  intro: String.raw`נתונה הפונקציה $f(x)=x-4\sqrt{x-3}$, המוגדרת עבור $x\ge 3$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [0, 22], yRange: [-3, 6], functions: [{ expr: F7, label: 'f', domain: [14.5, 21] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [0, 22],
    yRange: [-3, 6],
    functions: [{ expr: F7, label: 'f', domain: [3, 21] }],
    points: [
      { x: 3, y: 3, label: '(3,3)' },
      { x: 7, y: -1, label: 'min (7,-1)' },
      { x: 4, y: 0 },
      { x: 12, y: 0, label: '(12,0)' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת המינימום של הפונקציה.`,
      hints: [String.raw`$f'(x)=1-\dfrac{4}{2\sqrt{x-3}}=1-\dfrac{2}{\sqrt{x-3}}$.`, String.raw`$f'(x)=0$ כאשר $\sqrt{x-3}=2$.`],
      check: { kind: 'numeric', answer: -1, verify: at(F7, "root('1-2/sqrt(x-3)', 4, 15)") },
      short: String.raw`$f'(x)=1-\dfrac{2}{\sqrt{x-3}}=0$ כאשר $x=7$; $f(7)=7-4\cdot 2=-1$.`,
      full: [
        String.raw`$f'(x)=1-\dfrac{2}{\sqrt{x-3}}$, מוגדרת עבור $x>3$.`,
        String.raw`$f'(x)=0$: $\sqrt{x-3}=2$, כלומר $x-3=4$ ו-$x=7$.`,
        String.raw`עבור $3<x<7$: $\sqrt{x-3}<2$, ולכן $\dfrac{2}{\sqrt{x-3}}>1$ והנגזרת שלילית. עבור $x>7$ הנגזרת חיובית. לכן ב-$x=7$ יש מינימום.`,
        String.raw`$f(7)=7-4\sqrt{4}=-1$. נקודת המינימום: $(7,-1)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מה אפשר לומר על נקודת הקצה של התחום, $x=3$?`,
      hints: [String.raw`חשבו את $f(3)$, ובדקו אם הפונקציה עולה או יורדת מיד אחרי $x=3$.`, String.raw`כדי לקבוע אם הקיצון מוחלט, בדקו מה קורה לערכי הפונקציה כאשר $x$ גדל מאוד (למשל $f(28)$).`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$(3,3)$ היא נקודת מקסימום מוחלט`,
          String.raw`$(3,3)$ היא נקודת מקסימום מקומי בקצה התחום, אך לא מקסימום מוחלט`,
          String.raw`$(3,3)$ היא נקודת מינימום מקומי בקצה התחום`,
          String.raw`נקודת קצה אינה יכולה להיות נקודת קיצון`,
        ],
        correct: 1,
      },
      short: String.raw`$f(3)=3$ והפונקציה יורדת מיד אחרי $x=3$, לכן מקסימום קצה; אבל למשל $f(28)=8>3$, ולכן אינו מוחלט.`,
      full: [
        String.raw`$f(3)=3-4\cdot 0=3$, כלומר נקודת הקצה היא $(3,3)$.`,
        String.raw`בתחום $3<x<7$ הנגזרת שלילית, כלומר הפונקציה יורדת מיד אחרי נקודת הקצה. לכן $(3,3)$ היא מקסימום מקומי (קיצון קצה).`,
        String.raw`אחרי $x=7$ הפונקציה עולה ללא גבול: למשל $f(28)=28-4\cdot 5=8>3$.`,
        String.raw`לכן $(3,3)$ אינה מקסימום מוחלט. (בנקודה זו גם המשיק אנכי, כי $f'(x)\to -\infty$ כאשר $x\to 3^+$.)`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`גרף הפונקציה חותך את ציר ה-$x$ בשתי נקודות. מצאו את שיעור ה-$x$ של הימנית מביניהן.`,
      hints: [String.raw`פתרו $x=4\sqrt{x-3}$.`, String.raw`העלו את שני האגפים בריבוע: $x^2=16(x-3)$, ובדקו את הפתרונות במשוואה המקורית.`],
      check: { kind: 'numeric', answer: 12, verify: `root('${F7}', 8, 20)` },
      short: String.raw`$x=4\sqrt{x-3}$, בריבוע: $x^2-16x+48=0$, כלומר $x=4$ או $x=12$ (שניהם מתאימים). הימנית: $x=12$.`,
      full: [
        String.raw`$f(x)=0$: $x=4\sqrt{x-3}$.`,
        String.raw`מעלים בריבוע: $x^2=16(x-3)$, כלומר $x^2-16x+48=0$.`,
        String.raw`$(x-4)(x-12)=0$, ולכן $x=4$ או $x=12$.`,
        String.raw`בדיקה (חובה אחרי העלאה בריבוע): $4-4\sqrt1=0$ ו-$12-4\sqrt9=0$. שני הפתרונות מתאימים.`,
        String.raw`נקודות החיתוך: $(4,0)$ ו-$(12,0)$. הימנית: $x=12$. הדבר מתיישב עם המינימום $(7,-1)$ שנמצא ביניהן, מתחת לציר.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cirt-8',
  level: 2,
  topicId: T,
  subtopicIds: [INV, CUT, RULES],
  intro: String.raw`נתונה הפונקציה $f(x)=\sqrt{x^2-6x+5}$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-4, 10], yRange: [-1, 7], functions: [{ expr: F8, label: 'f', domain: [6.2, 9.5] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 10],
    yRange: [-1, 7],
    functions: [
      { expr: F8, label: 'f', domain: [5, 9.5] },
      { expr: F8, domain: [-3.5, 1] },
    ],
    points: [
      { x: 1, y: 0, label: '(1,0)' },
      { x: 5, y: 0, label: '(5,0)' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`פתרו את אי-השוויון $x^2-6x+5\ge 0$.`, String.raw`$x^2-6x+5=(x-1)(x-5)$, פרבולה "מחייכת": היא אי-שלילית מחוץ לשורשים.`],
      check: {
        kind: 'choice',
        options: [String.raw`$1\le x\le 5$`, String.raw`$x\le 1$ או $x\ge 5$`, String.raw`$x<1$ או $x>5$`, String.raw`כל $x$`],
        correct: 1,
      },
      short: String.raw`$(x-1)(x-5)\ge 0$ מחוץ לשורשים: $x\le 1$ או $x\ge 5$.`,
      full: [
        String.raw`דרישה: $x^2-6x+5\ge 0$.`,
        String.raw`פירוק: $(x-1)(x-5)\ge 0$. האפסים: $x=1$ ו-$x=5$.`,
        String.raw`המקדם של $x^2$ חיובי, ולכן הביטוי אי-שלילי מחוץ לשורשים.`,
        String.raw`תחום ההגדרה: $x\le 1$ או $x\ge 5$. התחום מורכב משני חלקים נפרדים.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`תלמיד גזר, קיבל $f'(x)=\dfrac{x-3}{\sqrt{x^2-6x+5}}$ וקבע: "הנגזרת מתאפסת ב-$x=3$, ולכן יש שם נקודת מינימום". מהם תחומי העלייה והירידה הנכונים?`,
      hints: [String.raw`הנגזרת של התלמיד נכונה. בדקו אם $x=3$ שייך לתחום ההגדרה.`, String.raw`קבעו את סימן המונה $x-3$ בכל אחד משני חלקי התחום בנפרד.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`יורדת עבור $x<3$ ועולה עבור $x>3$`,
          String.raw`יורדת עבור $x<1$ ועולה עבור $x>5$`,
          String.raw`עולה עבור $x<1$ ויורדת עבור $x>5$`,
          String.raw`עולה בכל תחום ההגדרה`,
        ],
        correct: 1,
      },
      short: String.raw`$x=3$ אינו בתחום. עבור $x<1$ המונה $x-3$ שלילי (ירידה), ועבור $x>5$ חיובי (עלייה).`,
      full: [
        String.raw`הנגזרת נכונה: $f'(x)=\dfrac{2x-6}{2\sqrt{x^2-6x+5}}=\dfrac{x-3}{\sqrt{x^2-6x+5}}$.`,
        String.raw`אבל $x=3$ אינו שייך לתחום ההגדרה ($9-18+5=-4<0$), ולכן אין שם נקודה על הגרף, וודאי שאין שם קיצון.`,
        String.raw`המכנה חיובי, ולכן סימן הנגזרת כסימן $x-3$. עבור $x<1$: $x-3<0$, והפונקציה יורדת.`,
        String.raw`עבור $x>5$: $x-3>0$, והפונקציה עולה.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מה נכון לגבי נקודות הקיצון של הפונקציה?`,
      hints: [String.raw`הנגזרת אינה מתאפסת בתחום, ולכן נשארו לבדיקה רק קצות התחום.`, String.raw`ערך של שורש ריבועי אינו שלילי. היכן הפונקציה שווה $0$?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`אין לפונקציה נקודות קיצון`,
          String.raw`$(1,0)$ היא נקודת מינימום ו-$(5,0)$ היא נקודת מקסימום`,
          String.raw`$(1,0)$ ו-$(5,0)$ הן שתיהן נקודות מינימום מוחלט (קיצון בקצה התחום)`,
          String.raw`יש נקודת מינימום אחת, ב-$x=3$`,
        ],
        correct: 2,
      },
      short: String.raw`$f(x)\ge 0$ לכל $x$ בתחום ו-$f(1)=f(5)=0$, לכן שתי נקודות הקצה הן מינימום מוחלט.`,
      full: [
        String.raw`בקצות התחום: $f(1)=\sqrt{0}=0$ ו-$f(5)=\sqrt{0}=0$.`,
        String.raw`הפונקציה יורדת עד $x=1$, ולכן ב-$(1,0)$ ערכה הקטן ביותר בחלק השמאלי. היא עולה החל מ-$x=5$, ולכן ב-$(5,0)$ ערכה הקטן ביותר בחלק הימני.`,
        String.raw`שורש ריבועי אינו שלילי, כלומר $f(x)\ge 0$ בכל התחום. לכן הערך $0$ הוא הערך המינימלי, והוא מתקבל בשתי נקודות הקצה: שתיהן מינימום מוחלט.`,
        String.raw`מקסימום אין, כי הפונקציה גדלה ללא גבול בשני הכיוונים. (בשתי נקודות הקצה מכנה הנגזרת מתאפס, והמשיק שם אנכי.)`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cirt-9',
  level: 3,
  topicId: T,
  subtopicIds: [INV, RULES, CUT, CONCEPT],
  intro: String.raw`נתונה הפונקציה $f(x)=x^2\sqrt{5-x}$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-3, 6], yRange: [-3, 22], functions: [{ expr: F9, label: 'f', domain: [-2.3, -0.7] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3, 6],
    yRange: [-3, 22],
    functions: [{ expr: F9, label: 'f', domain: [-2.5, 5] }],
    points: [
      { x: 0, y: 0, label: 'min (0,0)' },
      { x: 4, y: 16, label: 'max (4,16)' },
      { x: 5, y: 0, label: '(5,0)' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`הביטוי שבתוך השורש צריך להיות אי-שלילי: $5-x\ge 0$.`],
      check: { kind: 'choice', options: [String.raw`$x\ge 5$`, String.raw`$x<5$`, String.raw`$x\le 5$`, String.raw`$0\le x\le 5$`], correct: 2 },
      short: String.raw`$5-x\ge 0$, כלומר $x\le 5$.`,
      full: [String.raw`דרישה: $5-x\ge 0$.`, String.raw`מעבירים אגף: $x\le 5$. הגורם $x^2$ מוגדר לכל $x$ ואינו מגביל את התחום.`, String.raw`תחום ההגדרה: $x\le 5$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $f'(x)=\dfrac{5x(4-x)}{2\sqrt{5-x}}$.`,
      hints: [String.raw`כלל המכפלה, כאשר $\left(\sqrt{5-x}\right)'=\dfrac{-1}{2\sqrt{5-x}}$ (שימו לב לנגזרת הפנימית).`, String.raw`עשו מכנה משותף $2\sqrt{5-x}$: המחובר הראשון הופך ל-$\dfrac{4x(5-x)}{2\sqrt{5-x}}$.`],
      check: { kind: 'self' },
      short: String.raw`$f'(x)=2x\sqrt{5-x}-\dfrac{x^2}{2\sqrt{5-x}}=\dfrac{4x(5-x)-x^2}{2\sqrt{5-x}}=\dfrac{5x(4-x)}{2\sqrt{5-x}}$.`,
      full: [
        String.raw`כלל המכפלה: $f'(x)=2x\cdot\sqrt{5-x}+x^2\cdot\dfrac{-1}{2\sqrt{5-x}}$.`,
        String.raw`מכנה משותף: $f'(x)=\dfrac{2x\cdot 2(5-x)-x^2}{2\sqrt{5-x}}=\dfrac{20x-4x^2-x^2}{2\sqrt{5-x}}$.`,
        String.raw`$f'(x)=\dfrac{20x-5x^2}{2\sqrt{5-x}}=\dfrac{5x(4-x)}{2\sqrt{5-x}}$, כנדרש. הנגזרת מוגדרת עבור $x<5$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת המקסימום המקומי של הפונקציה.`,
      hints: [String.raw`הנגזרת מתאפסת כאשר המונה מתאפס: $5x(4-x)=0$.`, String.raw`יש שתי נקודות חשודות. קבעו את סוג כל אחת לפי סימן המונה, והציבו ב-$f$.`],
      check: { kind: 'numeric', answer: 16, verify: at(F9, "root('2*x*sqrt(5-x)-x^2/(2*sqrt(5-x))', 2, 4.9)") },
      short: String.raw`$f'(x)=0$ ב-$x=0$ וב-$x=4$; ב-$x=4$ הנגזרת עוברת מחיובית לשלילית: $f(4)=16\cdot\sqrt1=16$.`,
      full: [
        String.raw`$f'(x)=0$ כאשר $5x(4-x)=0$, כלומר $x=0$ או $x=4$ (שניהם בתחום).`,
        String.raw`המכנה חיובי עבור $x<5$, ולכן סימן הנגזרת כסימן $5x(4-x)$: שלילית עבור $x<0$, חיובית עבור $0<x<4$, שלילית עבור $4<x<5$.`,
        String.raw`לכן ב-$x=0$ יש מינימום מקומי, $(0,0)$, וב-$x=4$ מקסימום מקומי.`,
        String.raw`$f(4)=4^2\cdot\sqrt{5-4}=16$. נקודת המקסימום: $(4,16)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מהם תחומי העלייה של הפונקציה?`,
      hints: [String.raw`הפונקציה עולה כאשר $f'(x)>0$, כלומר כאשר $5x(4-x)>0$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x<0$ או $4<x<5$`, String.raw`$0<x<4$`, String.raw`$x<4$`, String.raw`$0<x<5$`],
        correct: 1,
      },
      short: String.raw`$5x(4-x)>0$ בין השורשים: עלייה עבור $0<x<4$ (ירידה עבור $x<0$ ועבור $4<x<5$).`,
      full: [
        String.raw`סימן הנגזרת כסימן $5x(4-x)$, פרבולה "עצובה" עם אפסים $0$ ו-$4$.`,
        String.raw`היא חיובית בין השורשים: הפונקציה עולה עבור $0<x<4$.`,
        String.raw`היא שלילית מחוץ להם: הפונקציה יורדת עבור $x<0$ ועבור $4<x<5$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מה נכון לגבי נקודת הקצה של התחום, $(5,0)$?`,
      hints: [String.raw`הפונקציה יורדת בתחום $4<x<5$, כלומר היא מגיעה לנקודת הקצה בירידה.`, String.raw`בדקו את סימן $f(x)$ בכל התחום: $x^2\ge 0$ וגם $\sqrt{5-x}\ge 0$.`, String.raw`מה קורה למכנה של $f'(x)$ כאשר $x\to 5^-$?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`מקסימום מקומי בקצה התחום, והמשיק שם אופקי`,
          String.raw`מינימום מקומי בקצה התחום, אך לא מינימום מוחלט`,
          String.raw`מינימום מוחלט בקצה התחום, והמשיק שם אנכי`,
          String.raw`איננה נקודת קיצון, כי הנגזרת אינה מוגדרת בה`,
        ],
        correct: 2,
      },
      short: String.raw`$f(x)\ge 0$ בכל התחום ו-$f(5)=0$, לכן מינימום מוחלט (כמו ב-$(0,0)$); $f'(x)\to -\infty$ כאשר $x\to 5^-$, לכן המשיק אנכי.`,
      full: [
        String.raw`$f(5)=25\cdot 0=0$. הפונקציה יורדת בתחום $4<x<5$, ולכן בקצה $x=5$ יש מינימום מקומי (קיצון קצה).`,
        String.raw`$f(x)=x^2\sqrt{5-x}\ge 0$ לכל $x$ בתחום, כמכפלת שני גורמים אי-שליליים. לכן הערך $0$ הוא הערך הקטן ביותר: $(5,0)$ היא מינימום מוחלט, וכך גם $(0,0)$.`,
        String.raw`כאשר $x\to 5^-$: המונה של הנגזרת שואף ל-$5\cdot 5\cdot(-1)=-25$ והמכנה ל-$0^+$, ולכן $f'(x)\to -\infty$.`,
        String.raw`הפונקציה מוגדרת ב-$x=5$ והנגזרת שואפת שם לאינסוף: המשיק בנקודה $(5,0)$ אנכי.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וקבעו בעזרתה: עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ שלושה פתרונות שונים בדיוק?`,
      hints: [String.raw`בסקיצה: הגרף יורד מ-$+\infty$ אל $(0,0)$, עולה אל $(4,16)$ ויורד בתלילות אל $(5,0)$.`, String.raw`ספרו כמה פעמים הישר $y=k$ חותך את הגרף, ובדקו בנפרד את $k=0$ ואת $k=16$.`],
      check: { kind: 'choice', options: [String.raw`$0\le k\le 16$`, String.raw`$0<k<16$`, String.raw`$k>16$`, String.raw`$k<16$`], correct: 1 },
      short: String.raw`בין ערך המינימום $0$ לערך המקסימום $16$ הישר $y=k$ חותך כל אחד משלושת הענפים: $0<k<16$.`,
      full: [
        String.raw`סקיצה: כאשר $x\to -\infty$ הפונקציה שואפת ל-$+\infty$. הגרף יורד אל המינימום $(0,0)$, עולה אל המקסימום $(4,16)$ ויורד אל נקודת הקצה $(5,0)$, שם המשיק אנכי.`,
        String.raw`עבור $0<k<16$ הישר $y=k$ חותך את הענף היורד שמשמאל ל-$0$, את הענף העולה ואת הענף היורד שמימין ל-$4$: שלושה פתרונות.`,
        String.raw`עבור $k=0$ יש שני פתרונות ($x=0$ ו-$x=5$), ועבור $k=16$ שני פתרונות ($x=4$ ונקודה אחת שבה $x<0$). לכן הקצוות אינם נכללים.`,
        String.raw`עבור $k>16$ יש פתרון אחד, ועבור $k<0$ אין פתרונות.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cirt-10',
  level: 3,
  topicId: T,
  subtopicIds: [INV, RULES, CUT, CONCEPT],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{\sqrt{x}}{x+4}$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1, 12], yRange: [-0.08, 0.4], functions: [{ expr: F10, label: 'f', domain: [1, 2.8] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-2, 32],
    yRange: [-0.08, 0.4],
    functions: [
      { expr: F10, label: 'f', domain: [0, 31] },
      { expr: '1/5', label: 'y=0.2', dashed: true },
    ],
    points: [
      { x: 0, y: 0 },
      { x: 4, y: 0.25, label: 'max (4, 0.25)' },
      { x: 1, y: 0.2 },
      { x: 16, y: 0.2 },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`יש שתי דרישות: $x\ge 0$ (שורש) ו-$x\ne -4$ (מכנה). האם השנייה מוסיפה משהו?`],
      check: { kind: 'choice', options: [String.raw`$x\ne -4$`, String.raw`$x>-4$`, String.raw`$x>0$`, String.raw`$x\ge 0$`], correct: 3 },
      short: String.raw`השורש דורש $x\ge 0$; המכנה מתאפס רק ב-$x=-4$, שממילא מחוץ לתחום. תחום: $x\ge 0$.`,
      full: [
        String.raw`השורש במונה דורש $x\ge 0$.`,
        String.raw`המכנה מתאפס ב-$x=-4$, אבל ערך זה אינו מקיים $x\ge 0$, ולכן אינו משנה דבר.`,
        String.raw`$x=0$ שייך לתחום: $f(0)=\dfrac{0}{4}=0$. תחום ההגדרה: $x\ge 0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהן האסימפטוטות של הפונקציה המקבילות לצירים?`,
      hints: [
        String.raw`אסימפטוטה אנכית אפשרית רק ליד ערך של $x$ שהגרף יכול להתקרב אליו. האם אפשר להתקרב ל-$x=-4$ בתוך התחום?`,
        String.raw`כאשר $x$ גדל מאוד, המכנה (חזקה $1$) גדל מהר יותר מהמונה (חזקה $\tfrac12$).`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$x=-4$ ו-$y=0$`,
          String.raw`$x=-4$ בלבד`,
          String.raw`$y=0$ בלבד (כאשר $x\to\infty$)`,
          String.raw`אין אסימפטוטות`,
        ],
        correct: 2,
      },
      short: String.raw`$x=-4$ מחוץ לתחום, לכן אין אסימפטוטה אנכית. כאשר $x\to\infty$: $f(x)=\dfrac{1}{\sqrt x+\frac{4}{\sqrt x}}\to 0$, לכן $y=0$.`,
      full: [
        String.raw`אסימפטוטה אנכית: המכנה מתאפס רק ב-$x=-4$, אבל הפונקציה אינה מוגדרת בסביבת ערך זה (התחום הוא $x\ge 0$). לכן אין אסימפטוטה אנכית.`,
        String.raw`אסימפטוטה אופקית: מחלקים מונה ומכנה ב-$\sqrt x$ ומקבלים $f(x)=\dfrac{1}{\sqrt{x}+\dfrac{4}{\sqrt{x}}}$.`,
        String.raw`כאשר $x\to\infty$ המכנה שואף לאינסוף, ולכן $f(x)\to 0$.`,
        String.raw`הישר $y=0$ הוא אסימפטוטה אופקית כאשר $x\to\infty$ (אין משמעות ל-$x\to -\infty$, כי הפונקציה לא מוגדרת שם).`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הערך המקסימלי של הפונקציה.`,
      hints: [
        String.raw`כלל המנה: $f'(x)=\dfrac{\dfrac{x+4}{2\sqrt{x}}-\sqrt{x}}{(x+4)^2}$.`,
        String.raw`כפלו מונה ומכנה ב-$2\sqrt x$: המונה הופך ל-$(x+4)-2x$.`,
      ],
      check: { kind: 'numeric', answer: 0.25, verify: at(F10, "root('(x+4)/(2*sqrt(x))-sqrt(x)', 1, 10)") },
      short: String.raw`$f'(x)=\dfrac{4-x}{2\sqrt x\,(x+4)^2}=0$ כאשר $x=4$; $f(4)=\dfrac{2}{8}=\dfrac14$.`,
      full: [
        String.raw`כלל המנה: $f'(x)=\dfrac{\dfrac{1}{2\sqrt{x}}\cdot(x+4)-\sqrt{x}\cdot 1}{(x+4)^2}$.`,
        String.raw`כופלים מונה ומכנה ב-$2\sqrt{x}$: $f'(x)=\dfrac{(x+4)-2x}{2\sqrt{x}\,(x+4)^2}=\dfrac{4-x}{2\sqrt{x}\,(x+4)^2}$.`,
        String.raw`$f'(x)=0$ כאשר $x=4$. המכנה חיובי עבור $x>0$, ולכן הנגזרת חיובית עבור $0<x<4$ ושלילית עבור $x>4$: מקסימום.`,
        String.raw`$f(4)=\dfrac{\sqrt4}{4+4}=\dfrac{2}{8}=\dfrac14$. זו נקודת הקיצון הפנימית היחידה, ולכן $\dfrac14$ הוא הערך המקסימלי (מקסימום מוחלט).`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מה נכון לגבי נקודת הקצה של התחום, $(0,0)$?`,
      hints: [String.raw`הפונקציה עולה מיד אחרי $x=0$, ו-$f(x)\ge 0$ בכל התחום.`, String.raw`בדקו לאן שואפת $f'(x)$ כאשר $x\to 0^+$: המונה שואף ל-$4$ והמכנה ל-$0$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`מינימום מוחלט, והמשיק בה אנכי`,
          String.raw`מינימום מוחלט, והמשיק בה אופקי`,
          String.raw`מינימום מקומי בלבד, כי הפונקציה שואפת ל-$0$ גם באינסוף`,
          String.raw`מקסימום מקומי בקצה התחום`,
        ],
        correct: 0,
      },
      short: String.raw`$f(x)>0$ לכל $x>0$ ו-$f(0)=0$: מינימום מוחלט. $f'(x)\to +\infty$ כאשר $x\to 0^+$: משיק אנכי (ציר ה-$y$).`,
      full: [
        String.raw`$f(0)=0$, ולכל $x>0$ המונה והמכנה חיוביים, כלומר $f(x)>0$. לכן $(0,0)$ היא נקודת מינימום מוחלט.`,
        String.raw`העובדה ש-$f(x)\to 0$ באינסוף אינה משנה: הפונקציה מתקרבת ל-$0$ אך אינה מגיעה אליו, והערך $0$ מתקבל רק ב-$x=0$.`,
        String.raw`כאשר $x\to 0^+$: המונה של $f'(x)$ שואף ל-$4$ והמכנה $2\sqrt{x}\,(x+4)^2$ שואף ל-$0^+$, ולכן $f'(x)\to +\infty$.`,
        String.raw`לכן המשיק בנקודה $(0,0)$ אנכי: זהו ציר ה-$y$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`למשוואה $f(x)=\dfrac15$ יש שני פתרונות. מצאו את הגדול מביניהם.`,
      hints: [String.raw`$\dfrac{\sqrt x}{x+4}=\dfrac15$ נותן $x+4=5\sqrt{x}$.`, String.raw`סמנו $t=\sqrt{x}$ וקבלו משוואה ריבועית: $t^2-5t+4=0$.`],
      check: { kind: 'numeric', answer: 16, verify: "root('sqrt(x)/(x+4)-1/5', 5, 30)" },
      short: String.raw`$x+4=5\sqrt x$; עם $t=\sqrt x$: $t^2-5t+4=0$, $t=1$ או $t=4$, כלומר $x=1$ או $x=16$. הגדול: $16$.`,
      full: [
        String.raw`$\dfrac{\sqrt{x}}{x+4}=\dfrac15$. כופלים בהצלבה: $5\sqrt{x}=x+4$.`,
        String.raw`מסמנים $t=\sqrt{x}$ ($t\ge 0$): $t^2-5t+4=0$, כלומר $(t-1)(t-4)=0$.`,
        String.raw`$t=1$ נותן $x=1$, ו-$t=4$ נותן $x=16$.`,
        String.raw`בדיקה: $f(1)=\dfrac{1}{5}$ ו-$f(16)=\dfrac{4}{20}=\dfrac15$. הפתרון הגדול: $x=16$.`,
        String.raw`הדבר מתיישב עם החקירה: $0<\dfrac15<\dfrac14$, ולכן הישר $y=\dfrac15$ חותך את הגרף פעם לפני המקסימום ($x=1<4$) ופעם אחריו ($x=16>4$).`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וקבעו: עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ פתרון אחד בדיוק?`,
      hints: [String.raw`בסקיצה: הגרף יוצא מ-$(0,0)$ במשיק אנכי, עולה אל $\left(4,\tfrac14\right)$ ויורד לאט לעבר ציר ה-$x$ בלי לגעת בו.`, String.raw`בדקו בנפרד את הערכים $k=0$ ו-$k=\tfrac14$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$k=\dfrac14$ בלבד`, String.raw`$k=0$ או $k=\dfrac14$`, String.raw`$0<k<\dfrac14$`, String.raw`$k\le 0$ או $k=\dfrac14$`],
        correct: 1,
      },
      short: String.raw`פתרון יחיד רק בערכי הקיצון: $k=0$ ($x=0$) ו-$k=\tfrac14$ ($x=4$). עבור $0<k<\tfrac14$ יש שניים.`,
      full: [
        String.raw`סקיצה: הגרף מתחיל ב-$(0,0)$ (משיק אנכי), עולה עד המקסימום $\left(4,\tfrac14\right)$, ואז יורד ומתקרב לאסימפטוטה $y=0$ מלמעלה.`,
        String.raw`עבור $k=\dfrac14$: הישר נוגע בגרף רק בנקודת המקסימום, פתרון אחד ($x=4$).`,
        String.raw`עבור $k=0$: הערך $0$ מתקבל רק ב-$x=0$ (הגרף אינו נוגע באסימפטוטה), פתרון אחד.`,
        String.raw`עבור $0<k<\dfrac14$ יש שני פתרונות (אחד בענף העולה ואחד בענף היורד); עבור $k<0$ או $k>\dfrac14$ אין פתרונות.`,
        String.raw`לכן יש פתרון אחד בדיוק כאשר $k=0$ או $k=\dfrac14$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cirt-11',
  level: 3,
  topicId: T,
  subtopicIds: [INV, RULES, CUT],
  intro: String.raw`נתונה הפונקציה $f(x)=\sqrt{x+4}+\sqrt{a-x}$, כאשר $a>0$ הוא פרמטר. גרף הפונקציה עובר בנקודה $(-4,4)$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-7, 15], yRange: [-1, 7], functions: [{ expr: F11, label: 'f', domain: [-1, 1.8] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-7, 15],
    yRange: [-1, 7],
    functions: [{ expr: F11, label: 'f', domain: [-4, 12] }],
    points: [
      { x: -4, y: 4, label: '(-4,4)' },
      { x: 12, y: 4, label: '(12,4)' },
      { x: 4, y: 5.656854249, label: 'max (4, 4√2)' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $a$.`,
      hints: [String.raw`הציבו את הנקודה $(-4,4)$ בפונקציה.`, String.raw`מתקבל $\sqrt{0}+\sqrt{a+4}=4$.`],
      check: { kind: 'numeric', answer: 12, verify: '4^2-4' },
      short: String.raw`$f(-4)=\sqrt{a+4}=4$, לכן $a+4=16$ ו-$a=12$.`,
      full: [String.raw`מציבים $x=-4$: $f(-4)=\sqrt{0}+\sqrt{a+4}=4$.`, String.raw`$\sqrt{a+4}=4$, מעלים בריבוע: $a+4=16$.`, String.raw`$a=12$, והפונקציה היא $f(x)=\sqrt{x+4}+\sqrt{12-x}$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`שני השורשים צריכים להיות מוגדרים בו-זמנית: $x+4\ge 0$ וגם $12-x\ge 0$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x\ge -4$`, String.raw`$-4<x<12$`, String.raw`$x\le -4$ או $x\ge 12$`, String.raw`$-4\le x\le 12$`],
        correct: 3,
      },
      short: String.raw`$x\ge -4$ וגם $x\le 12$: תחום ההגדרה $-4\le x\le 12$.`,
      full: [String.raw`השורש הראשון: $x+4\ge 0$, כלומר $x\ge -4$.`, String.raw`השורש השני: $12-x\ge 0$, כלומר $x\le 12$.`, String.raw`שתי הדרישות יחד: $-4\le x\le 12$. התחום הוא קטע סגור, עם שתי נקודות קצה.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הערך המקסימלי של הפונקציה. דייקו ל-2 ספרות אחרי הנקודה (אפשר גם להקליד ערך מדויק עם שורש).`,
      hints: [
        String.raw`$f'(x)=\dfrac{1}{2\sqrt{x+4}}-\dfrac{1}{2\sqrt{12-x}}$ (שימו לב לסימן המינוס מהנגזרת הפנימית).`,
        String.raw`$f'(x)=0$ כאשר שני המכנים שווים: $\sqrt{x+4}=\sqrt{12-x}$.`,
      ],
      check: { kind: 'numeric', answer: 5.656854249, tol: 0.006, verify: at(F11, "root('1/(2*sqrt(x+4))-1/(2*sqrt(12-x))', -3, 11)") },
      short: String.raw`$f'(x)=0$ כאשר $x+4=12-x$, כלומר $x=4$; $f(4)=\sqrt8+\sqrt8=4\sqrt2\approx 5.66$.`,
      full: [
        String.raw`$f'(x)=\dfrac{1}{2\sqrt{x+4}}-\dfrac{1}{2\sqrt{12-x}}$, מוגדרת עבור $-4<x<12$.`,
        String.raw`$f'(x)=0$: $\sqrt{x+4}=\sqrt{12-x}$, כלומר $x+4=12-x$ ו-$x=4$.`,
        String.raw`עבור $-4<x<4$: $x+4<12-x$, ולכן השבר הראשון גדול מהשני והנגזרת חיובית. עבור $4<x<12$ הנגזרת שלילית. לכן ב-$x=4$ יש מקסימום.`,
        String.raw`$f(4)=\sqrt{8}+\sqrt{8}=2\sqrt8=4\sqrt2\approx 5.66$. זהו המקסימום המוחלט.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מה נכון לגבי הערך המינימלי של הפונקציה?`,
      hints: [String.raw`בקטע סגור, המינימום המוחלט מתקבל בנקודת קיצון פנימית או באחת מנקודות הקצה.`, String.raw`חשבו את $f(-4)$ ואת $f(12)$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`הערך המינימלי הוא $0$`,
          String.raw`הערך המינימלי הוא $4$, והוא מתקבל רק ב-$x=-4$`,
          String.raw`הערך המינימלי הוא $4$, והוא מתקבל בשתי נקודות הקצה`,
          String.raw`אין לפונקציה ערך מינימלי`,
        ],
        correct: 2,
      },
      short: String.raw`הפונקציה עולה עד $x=4$ ואז יורדת, לכן המינימום בקצוות: $f(-4)=f(12)=4$.`,
      full: [
        String.raw`הפונקציה עולה בתחום $-4<x<4$ ויורדת בתחום $4<x<12$, ולכן הערכים הקטנים ביותר מתקבלים בקצות התחום.`,
        String.raw`$f(-4)=0+\sqrt{16}=4$ ו-$f(12)=\sqrt{16}+0=4$.`,
        String.raw`שני הערכים שווים, ולכן $(-4,4)$ ו-$(12,4)$ הן שתיהן נקודות מינימום מוחלט (קיצון בקצה התחום).`,
        String.raw`בשתי הנקודות אחד ממכני הנגזרת מתאפס, ולכן המשיק שם אנכי.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת החיתוך של הגרף עם ציר ה-$y$, והסבירו מדוע הגרף אינו חותך את ציר ה-$x$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`חיתוך עם ציר ה-$y$: הציבו $x=0$.`, String.raw`לגבי ציר ה-$x$: השתמשו בערך המינימלי שמצאתם בסעיף ד.`],
      check: { kind: 'numeric', answer: 5.464101615, tol: 0.006, verify: at(F11, '0') },
      short: String.raw`$f(0)=\sqrt4+\sqrt{12}=2+2\sqrt3\approx 5.46$. אין חיתוך עם ציר ה-$x$, כי $f(x)\ge 4>0$ בכל התחום.`,
      full: [
        String.raw`חיתוך עם ציר ה-$y$: $f(0)=\sqrt{4}+\sqrt{12}=2+2\sqrt{3}\approx 5.46$. הנקודה: $(0,\ 2+2\sqrt3)$.`,
        String.raw`חיתוך עם ציר ה-$x$ דורש $f(x)=0$. אבל הערך המינימלי של הפונקציה הוא $4$, כלומר $f(x)\ge 4$ לכל $x$ בתחום.`,
        String.raw`לכן למשוואה $f(x)=0$ אין פתרון, והגרף כולו נמצא מעל ציר ה-$x$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וקבעו: עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ שני פתרונות שונים?`,
      hints: [String.raw`הגרף הוא "קשת" מ-$(-4,4)$ דרך $(4,4\sqrt2)$ אל $(12,4)$.`, String.raw`שימו לב לקצוות: עבור $k=4$ הישר $y=k$ עובר בדיוק בשתי נקודות הקצה, והן שייכות לגרף.`],
      check: {
        kind: 'choice',
        options: [String.raw`$4<k<4\sqrt2$`, String.raw`$4\le k<4\sqrt2$`, String.raw`$4\le k\le 4\sqrt2$`, String.raw`$k<4\sqrt2$`],
        correct: 1,
      },
      short: String.raw`כל ערך בין $4$ (כולל, מתקבל בשני הקצוות) ל-$4\sqrt2$ (לא כולל, מתקבל פעם אחת) מתקבל פעמיים: $4\le k<4\sqrt2$.`,
      full: [
        String.raw`סקיצה: הגרף יוצא מ-$(-4,4)$ במשיק אנכי, עולה אל המקסימום $(4,4\sqrt2)$ ויורד אל $(12,4)$, שם שוב המשיק אנכי.`,
        String.raw`עבור $4<k<4\sqrt2$ הישר $y=k$ חותך פעם את הענף העולה ופעם את הענף היורד: שני פתרונות.`,
        String.raw`עבור $k=4$ הפתרונות הם $x=-4$ ו-$x=12$, שתי נקודות הקצה, והן שייכות לתחום. גם כאן שני פתרונות.`,
        String.raw`עבור $k=4\sqrt2$ יש פתרון אחד ($x=4$), ועבור $k<4$ או $k>4\sqrt2$ אין פתרונות.`,
        String.raw`לכן יש שני פתרונות שונים כאשר $4\le k<4\sqrt2$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cirt-12',
  level: 3,
  topicId: T,
  subtopicIds: [INV, RULES, CUT, SEC, CONCEPT],
  intro: String.raw`נתונה הפונקציה $f(x)=x\sqrt{x}-ax$, המוגדרת עבור $x\ge 0$, כאשר $a$ הוא פרמטר. לפונקציה נקודת קיצון שבה $x=4$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1, 16], yRange: [-6, 14], functions: [{ expr: F12, label: 'f', domain: [11, 15] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1, 16],
    yRange: [-6, 14],
    functions: [
      { expr: F12, label: 'f', domain: [0, 15] },
      { expr: '-3*x', label: 'y=-3x', domain: [0, 1.8], dashed: true },
    ],
    points: [
      { x: 0, y: 0 },
      { x: 4, y: -4, label: 'min (4,-4)' },
      { x: 9, y: 0, label: '(9,0)' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $a$.`,
      hints: [String.raw`כתבו $x\sqrt{x}=x^{1.5}$ וגזרו: $\left(x^{1.5}\right)'=1.5x^{0.5}=1.5\sqrt{x}$.`, String.raw`בנקודת קיצון פנימית הנגזרת מתאפסת: $f'(4)=0$.`],
      check: { kind: 'numeric', answer: 3, verify: '1.5*sqrt(4)' },
      short: String.raw`$f'(x)=1.5\sqrt{x}-a$, ומ-$f'(4)=0$: $a=1.5\cdot 2=3$.`,
      full: [
        String.raw`$x\sqrt{x}=x^{1.5}$, ולכן $f'(x)=1.5\sqrt{x}-a$. (אפשר גם לפי כלל המכפלה: $\sqrt{x}+\dfrac{x}{2\sqrt{x}}=1.5\sqrt{x}$.)`,
        String.raw`בנקודת הקיצון $x=4$: $f'(4)=1.5\cdot 2-a=0$.`,
        String.raw`$a=3$, והפונקציה היא $f(x)=x\sqrt{x}-3x$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`קבעו את סוג נקודת הקיצון שבה $x=4$, ומצאו את שיעור ה-$y$ שלה.`,
      hints: [String.raw`בדקו את סימן $f'(x)=1.5\sqrt{x}-3$ לפני $x=4$ ואחריו.`, String.raw`הציבו $x=4$ ב-$f(x)=x\sqrt{x}-3x$.`],
      check: { kind: 'numeric', answer: -4, verify: at(F12, "root('1.5*sqrt(x)-3', 1, 9)") },
      short: String.raw`$f'<0$ עבור $0<x<4$ ו-$f'>0$ עבור $x>4$: מינימום. $f(4)=4\cdot 2-12=-4$.`,
      full: [
        String.raw`$f'(x)=1.5\sqrt{x}-3$. עבור $0<x<4$: $\sqrt{x}<2$ והנגזרת שלילית. עבור $x>4$: $\sqrt{x}>2$ והנגזרת חיובית.`,
        String.raw`הנגזרת עוברת משלילית לחיובית, ולכן ב-$x=4$ יש מינימום.`,
        String.raw`$f(4)=4\sqrt{4}-3\cdot 4=8-12=-4$. נקודת המינימום: $(4,-4)$, והיא מינימום מוחלט.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מלבד ראשית הצירים, הגרף חותך את ציר ה-$x$ בנקודה נוספת. מצאו את שיעור ה-$x$ שלה.`,
      hints: [String.raw`הוציאו גורם משותף: $x\left(\sqrt{x}-3\right)=0$.`],
      check: { kind: 'numeric', answer: 9, verify: `root('${F12}', 5, 15)` },
      short: String.raw`$x(\sqrt x-3)=0$: $x=0$ או $\sqrt x=3$, כלומר $x=9$.`,
      full: [String.raw`$f(x)=0$: $x\sqrt{x}-3x=0$.`, String.raw`גורם משותף: $x\left(\sqrt{x}-3\right)=0$.`, String.raw`$x=0$ או $\sqrt{x}=3$, כלומר $x=9$.`, String.raw`נקודות החיתוך עם ציר ה-$x$: $(0,0)$ ו-$(9,0)$. הנקודה הנוספת: $x=9$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את שיפוע המשיק לגרף בנקודת הקצה של התחום, $(0,0)$.`,
      hints: [String.raw`הציבו $x=0$ בנגזרת $f'(x)=1.5\sqrt{x}-3$. האם היא מוגדרת שם?`, String.raw`שימו לב: כאן אין שורש במכנה של הנגזרת, ולכן המשיק בקצה התחום אינו אנכי.`],
      check: { kind: 'numeric', answer: -3, verify: '1.5*sqrt(0)-1.5*sqrt(4)' },
      short: String.raw`$f'(0)=1.5\cdot 0-3=-3$: המשיק בקצה התחום הוא $y=-3x$, ואינו אנכי.`,
      full: [
        String.raw`$f'(x)=1.5\sqrt{x}-3$ מוגדרת גם ב-$x=0$ (כנגזרת מימין): $f'(0)=0-3=-3$.`,
        String.raw`שיפוע המשיק בנקודה $(0,0)$ הוא $-3$, ומשוואתו $y=-3x$.`,
        String.raw`בשונה מפונקציות שורש רבות, כאן המשיק בקצה התחום אינו אנכי: בנגזרת אין $\sqrt{x}$ במכנה, והיא אינה שואפת לאינסוף.`,
        String.raw`מכיוון שהשיפוע שלילי, הפונקציה יורדת מיד אחרי $x=0$, ולכן $(0,0)$ היא מקסימום מקומי בקצה התחום (לא מוחלט, כי למשל $f(16)=64-48=16>0$).`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מה נכון לגבי הקעירות של הפונקציה בתחום $x>0$?`,
      hints: [String.raw`גזרו שוב: $f''(x)=\left(1.5\sqrt{x}-3\right)'$.`, String.raw`$f''(x)=\dfrac{1.5}{2\sqrt{x}}=\dfrac{3}{4\sqrt{x}}$. מה סימנה?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`קעורה כלפי מטה ($\cap$) לכל $x>0$`,
          String.raw`קעורה כלפי מעלה ($\cup$) לכל $x>0$, ואין נקודות פיתול`,
          String.raw`יש נקודת פיתול ב-$x=4$`,
          String.raw`קעורה כלפי מטה עבור $0<x<4$ וכלפי מעלה עבור $x>4$`,
        ],
        correct: 1,
      },
      short: String.raw`$f''(x)=\dfrac{3}{4\sqrt x}>0$ לכל $x>0$: קעורה כלפי מעלה ($\cup$), ללא נקודות פיתול.`,
      full: [
        String.raw`$f'(x)=1.5\sqrt{x}-3$, ולכן $f''(x)=1.5\cdot\dfrac{1}{2\sqrt{x}}=\dfrac{3}{4\sqrt{x}}$.`,
        String.raw`עבור כל $x>0$ מתקיים $f''(x)>0$, ולכן הפונקציה קעורה כלפי מעלה ($\cup$) בכל התחום.`,
        String.raw`הנגזרת השנייה אינה מתאפסת ואינה מחליפה סימן, ולכן אין נקודות פיתול. ($x=4$ הוא אפס של הנגזרת הראשונה, כלומר נקודת קיצון, לא פיתול.)`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וקבעו: עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ שני פתרונות שונים?`,
      hints: [String.raw`בסקיצה: הגרף יוצא מ-$(0,0)$ בשיפוע $-3$, יורד אל $(4,-4)$, ועולה דרך $(9,0)$ ללא גבול.`, String.raw`בדקו בנפרד את $k=0$: כמה נקודות על הגרף נמצאות על ציר ה-$x$?`],
      check: {
        kind: 'choice',
        options: [String.raw`$-4<k<0$`, String.raw`$-4\le k\le 0$`, String.raw`$-4<k\le 0$`, String.raw`$k>-4$`],
        correct: 2,
      },
      short: String.raw`הענף היורד מכסה את הערכים מ-$0$ (כולל, ב-$x=0$) עד $-4$, והענף העולה את כל הערכים מ-$-4$ ומעלה: שני פתרונות עבור $-4<k\le 0$.`,
      full: [
        String.raw`סקיצה: הגרף מתחיל בנקודת הקצה $(0,0)$, יורד אל המינימום $(4,-4)$, עולה, חותך את ציר ה-$x$ ב-$(9,0)$ וממשיך לעלות ללא גבול; כולו קעור כלפי מעלה.`,
        String.raw`הענף היורד ($0\le x\le 4$) מקבל כל ערך בין $-4$ ל-$0$ פעם אחת, כולל $0$ בנקודת הקצה. הענף העולה ($x\ge 4$) מקבל כל ערך מ-$-4$ ומעלה פעם אחת.`,
        String.raw`עבור $-4<k<0$: פתרון אחד בכל ענף, שני פתרונות. עבור $k=0$: $x=0$ ו-$x=9$, גם כאן שני פתרונות.`,
        String.raw`עבור $k=-4$ יש פתרון אחד ($x=4$), עבור $k>0$ פתרון אחד (רק בענף העולה), ועבור $k<-4$ אין פתרונות.`,
        String.raw`לכן יש שני פתרונות שונים כאשר $-4<k\le 0$.`,
      ],
    },
  ],
};

export const calcInvestigateRoot: ExerciseSet = {
  id: 'calc-investigate-root',
  questionnaire: '35581',
  title: 'חקירת פונקציית שורש',
  topicIds: ['differential-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
