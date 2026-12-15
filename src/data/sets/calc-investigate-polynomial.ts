import type { Exercise, ExerciseSet } from './types';

/**
 * סט: חקירת פולינום (שאלון 35581).
 * 1–4 צעד אחד של חקירה · 5–8 שניים-שלושה סעיפים · 9–12 חקירות מלאות בסגנון בגרות.
 * בשרטוטי השאלה מוצג לרוב רק חלק מהגרף, כדי שהתשובה לא תיקרא ממנו.
 */

const T = 'differential-calculus';
const INV = 'diff-investigation';
const CUT = 'diff-intersections-monotonicity';
const SEC = 'diff-second-derivative';

/* verify helpers: substitute a value (itself a mathjs expression) into a function of x */
const at = (expr: string, value: string): string => expr.split('x').join(`(${value})`);

const F1 = 'x^3-4*x^2-5*x';
const F2 = '2*x^3-3*x^2-12*x+1';
const F3 = 'x^3-6*x^2+5';
const F4 = 'x^3-3*x+1';
const F5 = 'x^4-8*x^2+7';
const F6 = 'x^3-6*x^2+9*x';
const F7 = 'x^3-3*x^2+3*x+1';
const F8 = 'x^3-12*x';
const F9 = 'x^3-3*x^2-9*x+27';
const F10 = 'x^4-4*x^3';
const F11 = 'x^3-6*x^2-15*x+100';
const F12 = '-x^4+2*x^2+3';

/** e6: the system a+b=3, 2a+b=-3 (from f(1)=4, f'(1)=0), solved by Cramer's rule. */
const A6 = '(det([[4-1, 1], [0-3, 1]]) / det([[1, 1], [2, 1]]))';
const B6 = '(det([[1, 4-1], [2, 0-3]]) / det([[1, 1], [2, 1]]))';
/** e8: x of the minimum of x^3-12x+k. */
const X8 = "root('3*x^2-12', 0, 5)";
/** k from f(x_min)=0, with x_min = sqrt(12/3) written without `root` so it can sit inside another root(). */
const K8 = `(-(${at(F8, 'sqrt(12/3)')}))`;
/** e11: a from f''(2)=0, b from f'(5)=0, c from f(5)=0. */
const A11 = '(-(6*2)/2)';
const B11 = `(-(3*5^2+2*${A11}*5))`;
const C11 = `(-(5^3+${A11}*5^2+${B11}*5))`;
/** e12: a from f'(1)=0, b from f(1)=4. */
const A12 = '(4*1^3/(2*1))';
const B12 = `(4+1^4-${A12}*1^2)`;

const e1: Exercise = {
  id: 'cip-1',
  level: 1,
  topicId: T,
  subtopicIds: [CUT, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-4x^2-5x$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-2, 6.5], yRange: [-26, 10], functions: [{ expr: F1, label: 'f', domain: [-1.5, 2.2] }] },
  solutionDiagram: { kind: 'plot', xRange: [-2, 6.5], yRange: [-26, 10], functions: [{ expr: F1, label: 'f', domain: [-1.5, 5.4] }], points: [{ x: -1, y: 0 }, { x: 0, y: 0 }, { x: 5, y: 0, label: '(5,0)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`גרף הפונקציה חותך את ציר ה-$x$ בשלוש נקודות. מצאו את שיעור ה-$x$ של הנקודה הימנית ביותר מביניהן.`,
      hints: [String.raw`בנקודות החיתוך עם ציר ה-$x$ מתקיים $f(x)=0$.`, String.raw`הוציאו $x$ כגורם משותף: $x(x^2-4x-5)=0$, ופתרו את המשוואה הריבועית.`],
      check: { kind: 'numeric', answer: 5, verify: `root('${F1}', 3, 7)` },
      short: String.raw`$x(x^2-4x-5)=x(x-5)(x+1)=0$, לכן $x=-1,\ 0,\ 5$; הנקודה הימנית ביותר: $x=5$.`,
      full: [
        String.raw`חיתוך עם ציר ה-$x$: $f(x)=0$, כלומר $x^3-4x^2-5x=0$.`,
        String.raw`מוציאים גורם משותף: $x(x^2-4x-5)=0$.`,
        String.raw`$x=0$ או $x^2-4x-5=0$, כלומר $(x-5)(x+1)=0$, ולכן $x=5$ או $x=-1$.`,
        String.raw`נקודות החיתוך: $(-1,0)$, $(0,0)$, $(5,0)$. הימנית ביותר: $x=5$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cip-2',
  level: 1,
  topicId: T,
  subtopicIds: [INV],
  intro: String.raw`נתונה הפונקציה $f(x)=2x^3-3x^2-12x+1$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-2.6, 3.6], yRange: [-23, 12], functions: [{ expr: F2, label: 'f', domain: [0.3, 3.3] }] },
  solutionDiagram: { kind: 'plot', xRange: [-2.6, 3.6], yRange: [-23, 12], functions: [{ expr: F2, label: 'f', domain: [-2.2, 3.3] }], points: [{ x: -1, y: 8, label: 'max (-1,8)' }, { x: 2, y: -19, label: 'min (2,-19)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת המקסימום המקומי של הפונקציה.`,
      hints: [String.raw`גזרו והשוו את הנגזרת לאפס.`, String.raw`$f'(x)=6x^2-6x-12=6(x-2)(x+1)$. בדקו את סימן הנגזרת משני צדי כל נקודה חשודה.`, String.raw`המקסימום הוא בנקודה שבה הנגזרת עוברת מחיובית לשלילית. הציבו את ה-$x$ שלה ב-$f$.`],
      check: { kind: 'numeric', answer: 8, verify: at(F2, "root('6*x^2-6*x-12', -3, 0)") },
      short: String.raw`$f'(x)=6(x-2)(x+1)$; ב-$x=-1$ הנגזרת עוברת מחיובית לשלילית, ולכן מקסימום: $f(-1)=8$.`,
      full: [
        String.raw`$f'(x)=6x^2-6x-12=6(x^2-x-2)=6(x-2)(x+1)$.`,
        String.raw`$f'(x)=0$ כאשר $x=-1$ או $x=2$.`,
        String.raw`סימן הנגזרת: עבור $x<-1$ חיובית (למשל $f'(-2)=24$), עבור $-1<x<2$ שלילית ($f'(0)=-12$), עבור $x>2$ חיובית ($f'(3)=24$).`,
        String.raw`לכן ב-$x=-1$ יש מקסימום מקומי וב-$x=2$ מינימום מקומי.`,
        String.raw`$f(-1)=2\cdot(-1)-3\cdot 1+12+1=8$. נקודת המקסימום: $(-1,8)$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cip-3',
  level: 1,
  topicId: T,
  subtopicIds: [SEC, INV],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-6x^2+5$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-2, 6.5], yRange: [-30, 12], functions: [{ expr: F3, label: 'f', domain: [-1.6, 6.1] }] },
  solutionDiagram: { kind: 'plot', xRange: [-2, 6.5], yRange: [-30, 12], functions: [{ expr: F3, label: 'f', domain: [-1.6, 6.1] }], points: [{ x: 2, y: -11, label: '(2,-11)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם תחומי הקעירות של הפונקציה?`,
      hints: [String.raw`הקעירות נקבעת לפי סימן הנגזרת השנייה.`, String.raw`$f''(x)=6x-12$. כאשר $f''(x)>0$ הפונקציה קעורה כלפי מעלה ($\cup$), וכאשר $f''(x)<0$ היא קעורה כלפי מטה ($\cap$).`],
      check: {
        kind: 'choice',
        options: [
          String.raw`קעורה כלפי מעלה ($\cup$) עבור $x<2$, וכלפי מטה ($\cap$) עבור $x>2$`,
          String.raw`קעורה כלפי מטה ($\cap$) עבור $x<2$, וכלפי מעלה ($\cup$) עבור $x>2$`,
          String.raw`קעורה כלפי מטה ($\cap$) עבור $0<x<4$, וכלפי מעלה ($\cup$) עבור $x<0$ או $x>4$`,
          String.raw`קעורה כלפי מטה ($\cap$) עבור $x<4$, וכלפי מעלה ($\cup$) עבור $x>4$`,
        ],
        correct: 1,
      },
      short: String.raw`$f''(x)=6x-12$: שלילית עבור $x<2$ ($\cap$), חיובית עבור $x>2$ ($\cup$); נקודת פיתול ב-$x=2$.`,
      full: [
        String.raw`$f'(x)=3x^2-12x$.`,
        String.raw`$f''(x)=6x-12$, ו-$f''(x)=0$ כאשר $x=2$.`,
        String.raw`עבור $x<2$: $f''(x)<0$, והפונקציה קעורה כלפי מטה ($\cap$).`,
        String.raw`עבור $x>2$: $f''(x)>0$, והפונקציה קעורה כלפי מעלה ($\cup$).`,
        String.raw`הקעירות מתחלפת ב-$x=2$, ולכן $(2,-11)$ היא נקודת פיתול. שימו לב: $x=0$ ו-$x=4$ הם אפסי הנגזרת הראשונה (נקודות קיצון), והם אינם קובעים את הקעירות.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cip-4',
  level: 1,
  topicId: T,
  subtopicIds: [INV, CUT],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-3x+1$ (ראו שרטוט). ידוע כי לפונקציה נקודת מקסימום מקומי $(-1,3)$ ונקודת מינימום מקומי $(1,-1)$, ואין לה נקודות קיצון נוספות.`,
  diagram: { kind: 'plot', xRange: [-2.8, 2.8], yRange: [-5, 7], functions: [{ expr: F4, label: 'f', domain: [-2.3, 2.3] }] },
  solutionDiagram: { kind: 'plot', xRange: [-2.8, 2.8], yRange: [-5, 7], functions: [{ expr: F4, label: 'f', domain: [-2.3, 2.3] }, { expr: '-1', label: 'y=-1', dashed: true }], points: [{ x: 1, y: -1 }, { x: -2, y: -1 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כמה פתרונות יש למשוואה $f(x)=-1$?`,
      hints: [String.raw`מספר הפתרונות של $f(x)=k$ הוא מספר נקודות החיתוך של הגרף עם הישר האופקי $y=k$.`, String.raw`הישר $y=-1$ עובר בדיוק בגובה של נקודת המינימום. כמה נקודות משותפות יש לו עם הגרף?`],
      check: { kind: 'choice', options: [String.raw`פתרון אחד`, String.raw`שני פתרונות`, String.raw`שלושה פתרונות`, String.raw`אין פתרונות`], correct: 1 },
      short: String.raw`הישר $y=-1$ משיק לגרף בנקודת המינימום וחותך אותו פעם נוספת משמאל למקסימום: שני פתרונות.`,
      full: [
        String.raw`מספר הפתרונות של $f(x)=-1$ שווה למספר הנקודות המשותפות לגרף ולישר $y=-1$.`,
        String.raw`הפונקציה עולה עבור $x<-1$ (מ-$-\infty$ עד $3$), יורדת עבור $-1<x<1$ (מ-$3$ עד $-1$), ועולה עבור $x>1$ (מ-$-1$ עד $\infty$).`,
        String.raw`בענף העולה השמאלי הפונקציה מקבלת כל ערך קטן מ-$3$ פעם אחת, ובפרט את הערך $-1$: פתרון אחד.`,
        String.raw`בענף היורד ובענף העולה הימני הערך $-1$ מתקבל רק בנקודת המינימום $x=1$: פתרון אחד נוסף (הישר משיק לגרף).`,
        String.raw`בסך הכול שני פתרונות. (בדיקה: $x^3-3x+2=(x-1)^2(x+2)$, כלומר $x=1$ ו-$x=-2$.)`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cip-5',
  level: 2,
  topicId: T,
  subtopicIds: [INV, CUT],
  intro: String.raw`נתונה הפונקציה $f(x)=x^4-8x^2+7$. הפונקציה זוגית, כי $f(-x)=f(x)$ לכל $x$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-3.4, 3.4], yRange: [-11, 10], functions: [{ expr: F5, label: 'f', domain: [-1.15, 1.15] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3.4, 3.4],
    yRange: [-11, 10],
    functions: [{ expr: F5, label: 'f', domain: [-2.9, 2.9] }, { expr: '7', label: 'y=7', dashed: true }],
    points: [{ x: -2, y: -9, label: '(-2,-9)' }, { x: 2, y: -9, label: '(2,-9)' }, { x: 0, y: 7 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך הימנית ביותר של הגרף עם ציר ה-$x$. אפשר להקליד ביטוי מדויק או לדייק ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`פתרו $x^4-8x^2+7=0$. זו משוואה ריבועית ב-$x^2$.`, String.raw`סמנו $t=x^2$: $t^2-8t+7=0$, ולכן $t=1$ או $t=7$.`],
      check: { kind: 'numeric', answer: 2.64575131106, verify: `root('${F5}', 2, 3)` },
      short: String.raw`$t=x^2$: $(t-1)(t-7)=0$, לכן $x=\pm1,\ \pm\sqrt7$; הימנית ביותר: $x=\sqrt7\approx 2.65$.`,
      full: [
        String.raw`$f(x)=0$: מסמנים $t=x^2$ ומקבלים $t^2-8t+7=0$.`,
        String.raw`$(t-1)(t-7)=0$, לכן $t=1$ או $t=7$.`,
        String.raw`$x^2=1$ נותן $x=\pm1$, ו-$x^2=7$ נותן $x=\pm\sqrt7$.`,
        String.raw`ארבע נקודות חיתוך עם ציר ה-$x$; הימנית ביותר: $x=\sqrt7\approx 2.65$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הערך המינימלי של הפונקציה (שיעור ה-$y$ של נקודות המינימום).`,
      hints: [String.raw`$f'(x)=4x^3-16x$. הוציאו גורם משותף והשוו לאפס.`, String.raw`$4x(x-2)(x+2)=0$. בדקו את סימן הנגזרת בכל תחום כדי לסווג את הנקודות.`],
      check: { kind: 'numeric', answer: -9, verify: at(F5, "root('4*x^3-16*x', 1, 3)") },
      short: String.raw`$f'(x)=4x(x-2)(x+2)$; מינימום ב-$x=\pm2$: $f(\pm2)=16-32+7=-9$.`,
      full: [
        String.raw`$f'(x)=4x^3-16x=4x(x^2-4)=4x(x-2)(x+2)$.`,
        String.raw`$f'(x)=0$ כאשר $x=-2,\ 0,\ 2$.`,
        String.raw`סימן הנגזרת: $x<-2$ שלילית, $-2<x<0$ חיובית, $0<x<2$ שלילית, $x>2$ חיובית.`,
        String.raw`לכן מינימום ב-$x=-2$ וב-$x=2$, ומקסימום מקומי ב-$x=0$ (הנקודה $(0,7)$).`,
        String.raw`$f(\pm2)=16-32+7=-9$. זה גם המינימום המוחלט, כי $f(x)\to\infty$ כאשר $x\to\pm\infty$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`כמה פתרונות יש למשוואה $f(x)=7$?`,
      hints: [String.raw`העבירו ישר אופקי $y=7$ וספרו נקודות משותפות עם הגרף, לפי החקירה מסעיף ב.`, String.raw`$7$ הוא בדיוק ערך המקסימום המקומי, $f(0)=7$.`],
      check: { kind: 'choice', options: [String.raw`שני פתרונות`, String.raw`שלושה פתרונות`, String.raw`ארבעה פתרונות`, String.raw`פתרון אחד`], correct: 1 },
      short: String.raw`הישר $y=7$ משיק לגרף במקסימום $(0,7)$ וחותך כל אחד מהענפים החיצוניים פעם אחת: שלושה פתרונות.`,
      full: [
        String.raw`הישר $y=7$ עובר בגובה המקסימום המקומי $(0,7)$, ולכן $x=0$ הוא פתרון (נקודת השקה).`,
        String.raw`עבור $x>2$ הפונקציה עולה מ-$-9$ עד $\infty$, ולכן מקבלת את הערך $7$ פעם אחת. מהזוגיות, כך גם עבור $x<-2$.`,
        String.raw`בתחומים $-2<x<0$ ו-$0<x<2$ ערכי הפונקציה קטנים מ-$7$.`,
        String.raw`בסך הכול שלושה פתרונות. (בדיקה: $x^4-8x^2=0$ נותן $x=0,\ \pm\sqrt8$.)`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cip-6',
  level: 2,
  topicId: T,
  subtopicIds: [INV, 'diff-rules'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3+ax^2+bx$ ($a$ ו-$b$ פרמטרים). הנקודה $A(1,4)$ היא נקודת קיצון של הפונקציה. בשרטוט מוצג חלק מגרף הפונקציה ליד $A$.`,
  diagram: { kind: 'plot', xRange: [-1, 4.6], yRange: [-3, 7], functions: [{ expr: F6, label: 'f', domain: [0.15, 1.75] }], points: [{ x: 1, y: 4, label: 'A(1,4)' }] },
  solutionDiagram: { kind: 'plot', xRange: [-1, 4.6], yRange: [-3, 7], functions: [{ expr: F6, label: 'f', domain: [-0.3, 4.3] }], points: [{ x: 1, y: 4, label: 'A(1,4)' }, { x: 3, y: 0, label: '(3,0)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`נקודת קיצון נותנת שני תנאים: הנקודה על הגרף, $f(1)=4$, והנגזרת מתאפסת בה, $f'(1)=0$.`, String.raw`$f(1)=1+a+b=4$ ו-$f'(1)=3+2a+b=0$. חסרו את המשוואות זו מזו.`],
      check: { kind: 'numeric', answer: -6, verify: A6 },
      short: String.raw`$a+b=3$ ו-$2a+b=-3$; חיסור נותן $a=-6$.`,
      full: [
        String.raw`הנקודה על הגרף: $f(1)=1+a+b=4$, כלומר $a+b=3$.`,
        String.raw`$f'(x)=3x^2+2ax+b$. בנקודת קיצון $f'(1)=0$: $3+2a+b=0$, כלומר $2a+b=-3$.`,
        String.raw`מחסרים את המשוואה הראשונה מהשנייה: $a=-3-3=-6$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $b$.`,
      hints: [String.raw`הציבו את $a$ שמצאתם באחת המשוואות, למשל $a+b=3$.`],
      check: { kind: 'numeric', answer: 9, verify: B6 },
      short: String.raw`$b=3-a=3+6=9$, ולכן $f(x)=x^3-6x^2+9x$.`,
      full: [String.raw`$a+b=3$ ו-$a=-6$, לכן $b=9$.`, String.raw`בדיקה: $2a+b=-12+9=-3$. מתקיים.`, String.raw`$f(x)=x^3-6x^2+9x$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה יש נקודת קיצון נוספת. מצאו את שיעור ה-$x$ שלה.`,
      hints: [String.raw`הציבו את $a$ ו-$b$ בנגזרת ופתרו $f'(x)=0$.`, String.raw`$f'(x)=3x^2-12x+9=3(x-1)(x-3)$.`],
      check: { kind: 'numeric', answer: 3, verify: `root('3*x^2+2*${A6}*x+${B6}', 2, 5)` },
      short: String.raw`$f'(x)=3(x-1)(x-3)$, לכן הקיצון הנוסף ב-$x=3$ (מינימום, $(3,0)$); $A$ היא מקסימום.`,
      full: [
        String.raw`$f'(x)=3x^2-12x+9=3(x^2-4x+3)=3(x-1)(x-3)$.`,
        String.raw`$f'(x)=0$ כאשר $x=1$ או $x=3$.`,
        String.raw`סימן הנגזרת: $x<1$ חיובית, $1<x<3$ שלילית, $x>3$ חיובית.`,
        String.raw`לכן $A(1,4)$ היא נקודת מקסימום, וב-$x=3$ יש נקודת מינימום: $f(3)=27-54+27=0$, כלומר $(3,0)$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cip-7',
  level: 2,
  topicId: T,
  subtopicIds: [INV, SEC],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-3x^2+3x+1$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1.2, 3.2], yRange: [-4, 9], functions: [{ expr: F7, label: 'f', domain: [-0.75, 0.45] }] },
  solutionDiagram: { kind: 'plot', xRange: [-1.2, 3.2], yRange: [-4, 9], functions: [{ expr: F7, label: 'f', domain: [-0.75, 2.85] }], points: [{ x: 1, y: 2, label: '(1,2)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כמה נקודות קיצון יש לפונקציה?`,
      hints: [String.raw`גזרו ופרקו את הנגזרת לגורמים.`, String.raw`$f'(x)=3x^2-6x+3=3(x-1)^2$. האם הנגזרת מחליפה סימן ב-$x=1$?`],
      check: { kind: 'choice', options: [String.raw`אין נקודות קיצון`, String.raw`נקודת קיצון אחת`, String.raw`שתי נקודות קיצון`], correct: 0 },
      short: String.raw`$f'(x)=3(x-1)^2\ge 0$ ואינה מחליפה סימן, לכן הפונקציה עולה לכל $x$ ואין לה קיצון.`,
      full: [
        String.raw`$f'(x)=3x^2-6x+3=3(x^2-2x+1)=3(x-1)^2$.`,
        String.raw`$f'(x)=0$ רק כאשר $x=1$.`,
        String.raw`$(x-1)^2$ חיובי משני צדי $x=1$, ולכן הנגזרת אינה מחליפה סימן.`,
        String.raw`הפונקציה עולה לכל $x$, ואין לה נקודות קיצון. התאפסות הנגזרת היא תנאי הכרחי לקיצון, אבל לא מספיק.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת הפיתול של הפונקציה.`,
      hints: [String.raw`$f''(x)=6x-6$. מצאו היכן היא מתאפסת ומחליפה סימן.`, String.raw`הציבו $x=1$ ב-$f$.`],
      check: { kind: 'numeric', answer: 2, verify: at(F7, "root('6*x-6', 0, 3)") },
      short: String.raw`$f''(x)=6x-6$ מחליפה סימן ב-$x=1$; $f(1)=1-3+3+1=2$, נקודת הפיתול $(1,2)$.`,
      full: [
        String.raw`$f''(x)=6x-6$, ו-$f''(x)=0$ כאשר $x=1$.`,
        String.raw`עבור $x<1$: $f''(x)<0$ ($\cap$); עבור $x>1$: $f''(x)>0$ ($\cup$). הקעירות מתחלפת.`,
        String.raw`$f(1)=1-3+3+1=2$. נקודת הפיתול: $(1,2)$.`,
        String.raw`בנקודה זו גם $f'(1)=0$, כלומר זו נקודת פיתול שהמשיק בה אופקי.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`$k$ הוא מספר ממשי כלשהו. כמה פתרונות יש למשוואה $f(x)=k$?`,
      hints: [String.raw`היעזרו בסעיף א: הפונקציה עולה לכל $x$.`, String.raw`מה קורה לערכי הפונקציה כאשר $x\to\infty$ וכאשר $x\to-\infty$?`],
      check: { kind: 'choice', options: [String.raw`פתרון אחד בדיוק, לכל $k$`, String.raw`שלושה פתרונות, לכל $k$`, String.raw`פתרון אחד או שלושה, תלוי ב-$k$`, String.raw`עבור $k=2$ שני פתרונות, ואחרת פתרון אחד`], correct: 0 },
      short: String.raw`הפונקציה עולה לכל $x$ ומקבלת את כל הערכים מ-$-\infty$ עד $\infty$, לכן כל ישר $y=k$ חותך אותה פעם אחת בדיוק.`,
      full: [
        String.raw`הפונקציה רציפה ועולה לכל $x$.`,
        String.raw`כאשר $x\to-\infty$, $f(x)\to-\infty$; כאשר $x\to\infty$, $f(x)\to\infty$. לכן הפונקציה מקבלת כל ערך ממשי.`,
        String.raw`פונקציה עולה אינה מקבלת אותו ערך פעמיים.`,
        String.raw`לכן לכל $k$ יש למשוואה $f(x)=k$ פתרון אחד בדיוק. גם עבור $k=2$: הישר $y=2$ עובר בנקודת הפיתול $(1,2)$, וזו נקודה משותפת אחת.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cip-8',
  level: 2,
  topicId: T,
  subtopicIds: [INV, CUT],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-12x+k$ ($k$ פרמטר). בשרטוט מוצג חלק מגרף הפונקציה עבור $k=0$.`,
  diagram: { kind: 'plot', xRange: [-5, 5], yRange: [-20, 36], functions: [{ expr: F8, label: 'k=0', domain: [-1.1, 1.1] }] },
  solutionDiagram: { kind: 'plot', xRange: [-5, 5], yRange: [-20, 36], functions: [{ expr: `${F8}+16`, label: 'k=16', domain: [-4.3, 3.4] }, { expr: F8, label: 'k=0', domain: [-3.9, 3.9], dashed: true }], points: [{ x: 2, y: 0, label: '(2,0)' }, { x: -4, y: 0, label: '(-4,0)' }, { x: -2, y: 32 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המינימום המקומי של הפונקציה (הוא אינו תלוי ב-$k$).`,
      hints: [String.raw`$f'(x)=3x^2-12$; הקבוע $k$ נעלם בגזירה.`, String.raw`$f'(x)=0$ כאשר $x=\pm2$. בדקו היכן הנגזרת עוברת משלילית לחיובית.`],
      check: { kind: 'numeric', answer: 2, verify: X8 },
      short: String.raw`$f'(x)=3(x-2)(x+2)$; הנגזרת עוברת משלילית לחיובית ב-$x=2$: מינימום.`,
      full: [
        String.raw`$f'(x)=3x^2-12=3(x-2)(x+2)$.`,
        String.raw`$f'(x)=0$ כאשר $x=-2$ או $x=2$.`,
        String.raw`סימן הנגזרת: $x<-2$ חיובית, $-2<x<2$ שלילית, $x>2$ חיובית.`,
        String.raw`מקסימום ב-$x=-2$, מינימום ב-$x=2$. שינוי $k$ רק מזיז את הגרף למעלה או למטה.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון כי $k>0$ וכי גרף הפונקציה משיק לציר ה-$x$. מצאו את $k$.`,
      hints: [String.raw`גרף של פולינום משיק לציר ה-$x$ בנקודה שבה גם $f(x)=0$ וגם $f'(x)=0$, כלומר בנקודת קיצון שנמצאת על הציר.`, String.raw`$f(2)=k-16$ ו-$f(-2)=k+16$. איזה מהם יכול להתאפס כאשר $k>0$?`],
      check: { kind: 'numeric', answer: 16, verify: K8 },
      short: String.raw`נקודת קיצון על הציר: $f(2)=k-16=0$ נותן $k=16$ (האפשרות $f(-2)=0$ נותנת $k=-16<0$).`,
      full: [
        String.raw`בנקודת השקה לציר ה-$x$ מתקיים $f(x)=0$ ו-$f'(x)=0$, לכן ההשקה באחת מנקודות הקיצון $x=\pm2$.`,
        String.raw`$f(2)=8-24+k=k-16$, ומתאפס כאשר $k=16$.`,
        String.raw`$f(-2)=-8+24+k=k+16$, ומתאפס כאשר $k=-16$; נפסל כי $k>0$.`,
        String.raw`לכן $k=16$, והגרף משיק לציר בנקודת המינימום $(2,0)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור ה-$k$ שמצאתם בסעיף ב, מצאו את שיעור ה-$x$ של נקודת החיתוך הנוספת של הגרף עם ציר ה-$x$.`,
      hints: [String.raw`פתרו $x^3-12x+16=0$. ידוע ש-$x=2$ הוא פתרון כפול, ולכן $(x-2)^2$ הוא גורם של הפולינום.`, String.raw`$x^3-12x+16=(x-2)^2(x+c)$. השוו את האיבר החופשי: $4c=16$.`],
      check: { kind: 'numeric', answer: -4, verify: `root('${F8}+${K8}', -6, -3)` },
      short: String.raw`$x^3-12x+16=(x-2)^2(x+4)$, לכן נקודת החיתוך הנוספת היא $x=-4$.`,
      full: [
        String.raw`$x=2$ הוא שורש כפול (נקודת השקה), לכן $x^3-12x+16=(x-2)^2(x+c)=(x^2-4x+4)(x+c)$.`,
        String.raw`האיבר החופשי: $4c=16$, לכן $c=4$.`,
        String.raw`בדיקה: $(x^2-4x+4)(x+4)=x^3+4x^2-4x^2-16x+4x+16=x^3-12x+16$.`,
        String.raw`נקודת החיתוך הנוספת: $(-4,0)$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cip-9',
  level: 3,
  topicId: T,
  subtopicIds: [INV, CUT, SEC],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-3x^2-9x+27$, המוגדרת לכל $x$. בשרטוט מוצג חלק מגרף הפונקציה ליד ציר ה-$y$.`,
  diagram: { kind: 'plot', xRange: [-4.4, 5.4], yRange: [-12, 40], functions: [{ expr: F9, label: 'f', domain: [-0.45, 0.6] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4.4, 5.4],
    yRange: [-12, 40],
    functions: [{ expr: F9, label: 'f', domain: [-3.4, 4.6] }],
    points: [{ x: -3, y: 0, label: '(-3,0)' }, { x: -1, y: 32, label: 'max (-1,32)' }, { x: 0, y: 27 }, { x: 1, y: 16, label: '(1,16)' }, { x: 3, y: 0, label: 'min (3,0)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את נקודות החיתוך של הגרף עם הצירים. הקלידו את שיעור ה-$x$ של נקודת החיתוך עם ציר ה-$x$ שנמצאת משמאל לציר ה-$y$.`,
      hints: [String.raw`עם ציר ה-$y$: הציבו $x=0$. עם ציר ה-$x$: פתרו $f(x)=0$.`, String.raw`פרקו בקבוצות: $x^2(x-3)-9(x-3)$.`],
      check: { kind: 'numeric', answer: -3, verify: `root('${F9}', -5, -1)` },
      short: String.raw`$f(x)=(x-3)(x^2-9)=(x-3)^2(x+3)$: חיתוך עם ציר ה-$x$ ב-$(-3,0)$ וב-$(3,0)$, ועם ציר ה-$y$ ב-$(0,27)$.`,
      full: [
        String.raw`חיתוך עם ציר ה-$y$: $f(0)=27$, הנקודה $(0,27)$.`,
        String.raw`חיתוך עם ציר ה-$x$: $x^3-3x^2-9x+27=x^2(x-3)-9(x-3)=(x-3)(x^2-9)$.`,
        String.raw`$(x-3)(x-3)(x+3)=(x-3)^2(x+3)=0$, לכן $x=3$ או $x=-3$.`,
        String.raw`נקודות החיתוך עם ציר ה-$x$: $(-3,0)$ ו-$(3,0)$. הנקודה שמשמאל לציר ה-$y$: $x=-3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את נקודות הקיצון של הפונקציה וקבעו את סוגן. הקלידו את שיעור ה-$y$ של נקודת המקסימום.`,
      hints: [String.raw`$f'(x)=3x^2-6x-9$. השוו לאפס.`, String.raw`$3(x-3)(x+1)=0$. סווגו בעזרת טבלת סימנים של הנגזרת או בעזרת הנגזרת השנייה.`],
      check: { kind: 'numeric', answer: 32, verify: at(F9, "root('3*x^2-6*x-9', -3, 1)") },
      short: String.raw`$f'(x)=3(x-3)(x+1)$: מקסימום $(-1,32)$ ומינימום $(3,0)$.`,
      full: [
        String.raw`$f'(x)=3x^2-6x-9=3(x^2-2x-3)=3(x-3)(x+1)$.`,
        String.raw`$f'(x)=0$ כאשר $x=-1$ או $x=3$.`,
        String.raw`סימן הנגזרת: $x<-1$ חיובית ($f'(-2)=15$), $-1<x<3$ שלילית ($f'(0)=-9$), $x>3$ חיובית ($f'(4)=15$).`,
        String.raw`$x=-1$: מקסימום, $f(-1)=-1-3+9+27=32$. הנקודה $(-1,32)$.`,
        String.raw`$x=3$: מינימום, $f(3)=27-27-27+27=0$. הנקודה $(3,0)$, והיא נמצאת על ציר ה-$x$ (הגרף משיק לציר).`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהם תחומי העלייה והירידה של הפונקציה?`,
      hints: [String.raw`היעזרו בטבלת הסימנים של $f'(x)$ מסעיף ב: נגזרת חיובית פירושה עלייה, שלילית פירושה ירידה.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`עולה עבור $-1<x<3$; יורדת עבור $x<-1$ או $x>3$`,
          String.raw`עולה עבור $x<-3$ או $x>3$; יורדת עבור $-3<x<3$`,
          String.raw`עולה עבור $x<-1$ או $x>3$; יורדת עבור $-1<x<3$`,
          String.raw`עולה עבור $x>1$; יורדת עבור $x<1$`,
        ],
        correct: 2,
      },
      short: String.raw`$f'(x)>0$ עבור $x<-1$ או $x>3$ (עלייה), ו-$f'(x)<0$ עבור $-1<x<3$ (ירידה).`,
      full: [
        String.raw`$f'(x)=3(x-3)(x+1)$ היא פרבולה "מחייכת" עם אפסים $-1$ ו-$3$.`,
        String.raw`היא חיובית מחוץ לאפסים: $x<-1$ או $x>3$. שם הפונקציה עולה.`,
        String.raw`היא שלילית בין האפסים: $-1<x<3$. שם הפונקציה יורדת.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את נקודת הפיתול של הפונקציה. הקלידו את שיעור ה-$y$ שלה.`,
      hints: [String.raw`$f''(x)=6x-6$.`, String.raw`$f''(x)=0$ כאשר $x=1$; ודאו שהנגזרת השנייה מחליפה סימן, והציבו ב-$f$.`],
      check: { kind: 'numeric', answer: 16, verify: at(F9, "root('6*x-6', -2, 4)") },
      short: String.raw`$f''(x)=6x-6$ מחליפה סימן ב-$x=1$; $f(1)=16$, נקודת הפיתול $(1,16)$.`,
      full: [
        String.raw`$f''(x)=6x-6$, ו-$f''(x)=0$ כאשר $x=1$.`,
        String.raw`עבור $x<1$: $f''<0$ ($\cap$); עבור $x>1$: $f''>0$ ($\cup$).`,
        String.raw`$f(1)=1-3-9+27=16$. נקודת הפיתול: $(1,16)$.`,
        String.raw`שימו לב: היא בדיוק באמצע בין נקודות הקיצון $(-1,32)$ ו-$(3,0)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וסמנו בה את הנקודות שמצאתם.`,
      hints: [String.raw`סמנו את $(-3,0)$, $(-1,32)$, $(0,27)$, $(1,16)$, $(3,0)$ וחברו אותן לפי תחומי העלייה והירידה.`, String.raw`בנקודה $(3,0)$ הגרף נוגע בציר ה-$x$ ואינו חוצה אותו.`],
      check: { kind: 'self' },
      short: String.raw`עולה עד $(-1,32)$, יורדת דרך $(0,27)$ ו-$(1,16)$ עד $(3,0)$ שם היא משיקה לציר, ועולה שוב.`,
      full: [
        String.raw`כאשר $x\to-\infty$, $f(x)\to-\infty$: הגרף מגיע מלמטה, חוצה את ציר ה-$x$ ב-$(-3,0)$ ועולה עד המקסימום $(-1,32)$.`,
        String.raw`משם הגרף יורד, חותך את ציר ה-$y$ ב-$(0,27)$, ומחליף קעירות מ-$\cap$ ל-$\cup$ בנקודת הפיתול $(1,16)$.`,
        String.raw`הגרף יורד עד המינימום $(3,0)$, נוגע שם בציר ה-$x$, ואז עולה ל-$\infty$.`,
        String.raw`השוו את הסקיצה שלכם לשרטוט הפתרון.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ שלושה פתרונות שונים?`,
      hints: [String.raw`העבירו ישר אופקי $y=k$ על הסקיצה ובדקו בכמה נקודות הוא פוגש את הגרף.`, String.raw`שלוש נקודות חיתוך מתקבלות כאשר הישר עובר בין גובה המינימום לגובה המקסימום.`],
      check: { kind: 'choice', options: [String.raw`$0<k<32$`, String.raw`$0\le k\le 32$`, String.raw`$-1<k<3$`, String.raw`$k<0$ או $k>32$`], correct: 0 },
      short: String.raw`הישר $y=k$ חותך את הגרף שלוש פעמים רק בין ערך המינימום לערך המקסימום: $0<k<32$.`,
      full: [
        String.raw`ערך המינימום הוא $0$ וערך המקסימום הוא $32$.`,
        String.raw`עבור $0<k<32$ הישר $y=k$ חותך כל אחד משלושת הענפים (עולה, יורד, עולה) פעם אחת: שלושה פתרונות.`,
        String.raw`עבור $k=0$ או $k=32$ הישר משיק לגרף בנקודת קיצון וחותך אותו פעם נוספת: שני פתרונות בלבד, ולכן הקצוות אינם נכללים.`,
        String.raw`עבור $k<0$ או $k>32$ יש פתרון אחד.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cip-10',
  level: 3,
  topicId: T,
  subtopicIds: [INV, SEC, CUT],
  intro: String.raw`נתונה הפונקציה $f(x)=x^4-4x^3$, המוגדרת לכל $x$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1.8, 4.8], yRange: [-32, 14], functions: [{ expr: F10, label: 'f', domain: [-1.2, 0.9] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.8, 4.8],
    yRange: [-32, 14],
    functions: [{ expr: F10, label: 'f', domain: [-1.2, 4.25] }],
    points: [{ x: 0, y: 0 }, { x: 2, y: -16, label: '(2,-16)' }, { x: 3, y: -27, label: 'min (3,-27)' }, { x: 4, y: 0, label: '(4,0)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הגרף עובר בראשית הצירים. מצאו את שיעור ה-$x$ של נקודת החיתוך הנוספת שלו עם ציר ה-$x$.`,
      hints: [String.raw`פתרו $x^4-4x^3=0$ בעזרת הוצאת גורם משותף.`],
      check: { kind: 'numeric', answer: 4, verify: `root('${F10}', 2, 6)` },
      short: String.raw`$x^3(x-4)=0$, לכן $x=0$ או $x=4$; הנקודה הנוספת: $(4,0)$.`,
      full: [String.raw`$x^4-4x^3=x^3(x-4)=0$.`, String.raw`$x=0$ או $x=4$.`, String.raw`נקודות החיתוך עם הצירים: $(0,0)$ ו-$(4,0)$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את נקודת המינימום של הפונקציה. הקלידו את שיעור ה-$y$ שלה.`,
      hints: [String.raw`$f'(x)=4x^3-12x^2$. הוציאו גורם משותף.`, String.raw`$4x^2(x-3)=0$. בדקו היכן הנגזרת עוברת משלילית לחיובית.`],
      check: { kind: 'numeric', answer: -27, verify: at(F10, "root('4*x^3-12*x^2', 1, 5)") },
      short: String.raw`$f'(x)=4x^2(x-3)$ עוברת משלילית לחיובית ב-$x=3$; $f(3)=81-108=-27$.`,
      full: [
        String.raw`$f'(x)=4x^3-12x^2=4x^2(x-3)$.`,
        String.raw`$f'(x)=0$ כאשר $x=0$ או $x=3$.`,
        String.raw`$4x^2\ge 0$ תמיד, ולכן סימן הנגזרת נקבע לפי $(x-3)$: שלילית עבור $x<3$ (פרט ל-$x=0$ שבה היא $0$), חיובית עבור $x>3$.`,
        String.raw`ב-$x=3$ יש מינימום: $f(3)=81-108=-27$. הנקודה $(3,-27)$, והיא מינימום מוחלט.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הנגזרת מתאפסת גם ב-$x=0$. מה נכון לגבי הנקודה $(0,0)$?`,
      hints: [String.raw`בדקו את סימן $f'(x)$ משמאל ומימין ל-$x=0$.`, String.raw`בדקו גם את סימן $f''(x)=12x^2-24x$ משני צדי $x=0$.`],
      check: {
        kind: 'choice',
        options: [String.raw`נקודת מקסימום מקומי`, String.raw`נקודת מינימום מקומי`, String.raw`נקודת פיתול שהמשיק בה אופקי; אינה נקודת קיצון`, String.raw`נקודה רגילה: אינה קיצון ואינה פיתול`],
        correct: 2,
      },
      short: String.raw`$f'$ שלילית משני צדי $x=0$ (אין קיצון), ו-$f''=12x(x-2)$ מחליפה שם סימן: פיתול עם משיק אופקי.`,
      full: [
        String.raw`$f'(x)=4x^2(x-3)$: עבור $x=-1$ מקבלים $-16$, ועבור $x=1$ מקבלים $-8$. הנגזרת שלילית משני הצדדים, ולכן אין קיצון; הפונקציה יורדת.`,
        String.raw`$f''(x)=12x^2-24x=12x(x-2)$: חיובית עבור $x<0$ ושלילית עבור $0<x<2$.`,
        String.raw`הקעירות מתחלפת ב-$x=0$, ולכן $(0,0)$ היא נקודת פיתול. מכיוון ש-$f'(0)=0$, המשיק בה אופקי (ציר ה-$x$ עצמו).`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`לפונקציה יש נקודת פיתול נוספת. מצאו את שיעור ה-$y$ שלה.`,
      hints: [String.raw`$f''(x)=12x(x-2)$.`, String.raw`הנגזרת השנייה מחליפה סימן גם ב-$x=2$. הציבו ב-$f$.`],
      check: { kind: 'numeric', answer: -16, verify: at(F10, "root('12*x^2-24*x', 1, 3)") },
      short: String.raw`$f''(x)=12x(x-2)$ מחליפה סימן ב-$x=2$; $f(2)=16-32=-16$, הנקודה $(2,-16)$.`,
      full: [
        String.raw`$f''(x)=12x(x-2)=0$ כאשר $x=0$ או $x=2$.`,
        String.raw`עבור $0<x<2$: $f''<0$ ($\cap$); עבור $x>2$: $f''>0$ ($\cup$). הקעירות מתחלפת ב-$x=2$.`,
        String.raw`$f(2)=16-32=-16$. נקודת הפיתול הנוספת: $(2,-16)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה.`,
      hints: [String.raw`סמנו את $(0,0)$, $(2,-16)$, $(3,-27)$, $(4,0)$. הפונקציה יורדת עד $x=3$ ועולה אחריו.`, String.raw`ליד הראשית הגרף "משתטח" (משיק אופקי) וממשיך לרדת.`],
      check: { kind: 'self' },
      short: String.raw`יורדת מ-$\infty$, משתטחת בראשית (פיתול), ממשיכה לרדת דרך $(2,-16)$ עד המינימום $(3,-27)$ ועולה דרך $(4,0)$.`,
      full: [
        String.raw`כאשר $x\to\pm\infty$, $f(x)\to\infty$ (חזקה זוגית עם מקדם חיובי).`,
        String.raw`הגרף יורד בקעירות $\cup$ עד הראשית, שם המשיק אופקי והקעירות מתחלפת ל-$\cap$.`,
        String.raw`הוא ממשיך לרדת, מחליף שוב קעירות ב-$(2,-16)$, ומגיע למינימום $(3,-27)$.`,
        String.raw`משם הוא עולה, חותך את ציר ה-$x$ ב-$(4,0)$ וממשיך ל-$\infty$. השוו לשרטוט הפתרון.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`עבור אילו ערכי $k$ יש למשוואה $x^4-4x^3=k$ שני פתרונות בדיוק?`,
      hints: [String.raw`הפונקציה יורדת עבור $x<3$ ועולה עבור $x>3$. כמה פעמים ישר אופקי פוגש גרף כזה?`, String.raw`בדקו בנפרד את $k=0$: האם נקודת הפיתול בראשית משנה את מספר הפתרונות?`],
      check: { kind: 'choice', options: [String.raw`$-27<k<0$`, String.raw`$k>-27$`, String.raw`$k>0$`, String.raw`$k>-27$ וגם $k\ne 0$`], correct: 1 },
      short: String.raw`הפונקציה יורדת עד המינימום $-27$ ואז עולה, לכן כל ישר $y=k$ מעל המינימום חותך פעמיים: $k>-27$.`,
      full: [
        String.raw`עבור $x<3$ הפונקציה יורדת מ-$\infty$ עד $-27$, ולכן מקבלת כל ערך $k>-27$ פעם אחת.`,
        String.raw`עבור $x>3$ הפונקציה עולה מ-$-27$ עד $\infty$, ומקבלת כל ערך $k>-27$ פעם אחת נוספת.`,
        String.raw`לכן לכל $k>-27$ יש שני פתרונות בדיוק. גם עבור $k=0$: הפתרונות הם $x=0$ ו-$x=4$; בראשית אין קיצון, ולכן הישר $y=0$ אינו "מרוויח" שם פתרון נוסף.`,
        String.raw`עבור $k=-27$ יש פתרון אחד, ועבור $k<-27$ אין פתרונות.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cip-11',
  level: 3,
  topicId: T,
  subtopicIds: [INV, SEC, CUT],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3+ax^2+bx+c$ ($a$, $b$, $c$ פרמטרים). ידוע כי:

- לפונקציה יש נקודת פיתול ב-$x=2$;
- לפונקציה יש נקודת קיצון ב-$x=5$;
- נקודת המינימום של הפונקציה נמצאת על ציר ה-$x$.

בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-6, 7.5], yRange: [-25, 125], functions: [{ expr: F11, label: 'f', domain: [4, 6.1] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-6, 7.5],
    yRange: [-25, 125],
    functions: [{ expr: F11, label: 'f', domain: [-4.4, 6.4] }],
    points: [{ x: -4, y: 0, label: '(-4,0)' }, { x: -1, y: 108, label: 'max (-1,108)' }, { x: 2, y: 54, label: '(2,54)' }, { x: 5, y: 0, label: 'min (5,0)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`בנקודת פיתול של פולינום הנגזרת השנייה מתאפסת.`, String.raw`$f''(x)=6x+2a$. הציבו $x=2$ והשוו לאפס.`],
      check: { kind: 'numeric', answer: -6, verify: A11 },
      short: String.raw`$f''(x)=6x+2a$, ו-$f''(2)=12+2a=0$ נותן $a=-6$.`,
      full: [
        String.raw`$f'(x)=3x^2+2ax+b$, $f''(x)=6x+2a$.`,
        String.raw`נקודת פיתול ב-$x=2$: $f''(2)=12+2a=0$.`,
        String.raw`$a=-6$. ואכן $f''(x)=6x-12$ מחליפה סימן ב-$x=2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $b$.`,
      hints: [String.raw`בנקודת קיצון הנגזרת הראשונה מתאפסת: $f'(5)=0$.`, String.raw`$f'(5)=75+10a+b$. הציבו את $a$ מסעיף א.`],
      check: { kind: 'numeric', answer: -15, verify: B11 },
      short: String.raw`$f'(5)=75-60+b=0$ נותן $b=-15$.`,
      full: [String.raw`$f'(x)=3x^2-12x+b$.`, String.raw`$f'(5)=75-60+b=15+b=0$.`, String.raw`$b=-15$, ולכן $f'(x)=3x^2-12x-15$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שתי נקודות הקיצון של הפונקציה, קבעו איזו מהן היא המינימום, ומצאו את $c$.`,
      hints: [String.raw`פתרו $f'(x)=3x^2-12x-15=0$ וסווגו את הנקודות.`, String.raw`$f'(x)=3(x-5)(x+1)$. המינימום ב-$x=5$ (הנגזרת עוברת משלילית לחיובית).`, String.raw`נקודת המינימום על ציר ה-$x$ פירושה $f(5)=0$.`],
      check: { kind: 'numeric', answer: 100, verify: C11 },
      short: String.raw`$f'(x)=3(x-5)(x+1)$, מינימום ב-$x=5$; $f(5)=125-150-75+c=0$ נותן $c=100$.`,
      full: [
        String.raw`$f'(x)=3x^2-12x-15=3(x^2-4x-5)=3(x-5)(x+1)$. נקודות הקיצון ב-$x=-1$ וב-$x=5$.`,
        String.raw`סימן הנגזרת: $x<-1$ חיובית, $-1<x<5$ שלילית, $x>5$ חיובית. לכן מקסימום ב-$x=-1$ ומינימום ב-$x=5$.`,
        String.raw`נקודת המינימום על ציר ה-$x$: $f(5)=125+25\cdot(-6)+5\cdot(-15)+c=125-150-75+c=c-100=0$.`,
        String.raw`$c=100$, ולכן $f(x)=x^3-6x^2-15x+100$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת המקסימום.`,
      hints: [String.raw`המקסימום ב-$x=-1$. הציבו בפונקציה, ושימו לב לסימנים.`],
      check: { kind: 'numeric', answer: 108, verify: at(`x^3+${A11}*x^2+${B11}*x+${C11}`, "root('3*x^2-12*x-15', -4, 2)") },
      short: String.raw`$f(-1)=-1-6+15+100=108$; נקודת המקסימום $(-1,108)$.`,
      full: [String.raw`$f(-1)=(-1)^3-6\cdot(-1)^2-15\cdot(-1)+100$.`, String.raw`$=-1-6+15+100=108$.`, String.raw`נקודת המקסימום: $(-1,108)$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך של הגרף עם ציר ה-$x$ שאינה נקודת המינימום.`,
      hints: [String.raw`הגרף משיק לציר ה-$x$ ב-$x=5$, ולכן $(x-5)^2$ הוא גורם של $f(x)$.`, String.raw`$x^3-6x^2-15x+100=(x^2-10x+25)(x+d)$. השוו את האיבר החופשי.`],
      check: { kind: 'numeric', answer: -4, verify: `root('${F11}', -6, -2)` },
      short: String.raw`$f(x)=(x-5)^2(x+4)$, לכן נקודת החיתוך הנוספת היא $(-4,0)$.`,
      full: [
        String.raw`$x=5$ הוא שורש כפול: $f(x)=(x-5)^2(x+d)=(x^2-10x+25)(x+d)$.`,
        String.raw`האיבר החופשי: $25d=100$, לכן $d=4$.`,
        String.raw`בדיקה: $(x^2-10x+25)(x+4)=x^3+4x^2-10x^2-40x+25x+100=x^3-6x^2-15x+100$.`,
        String.raw`נקודת החיתוך הנוספת: $(-4,0)$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ פתרון אחד בלבד?`,
      hints: [String.raw`שרטטו סקיצה: מקסימום $(-1,108)$, מינימום $(5,0)$. העבירו ישר אופקי $y=k$.`, String.raw`פתרון יחיד מתקבל כאשר הישר עובר מעל המקסימום או מתחת למינימום.`],
      check: { kind: 'choice', options: [String.raw`$0<k<108$`, String.raw`$k\le 0$ או $k\ge 108$`, String.raw`$k<0$ או $k>108$`, String.raw`$k<-1$ או $k>5$`], correct: 2 },
      short: String.raw`מעל המקסימום ($k>108$) או מתחת למינימום ($k<0$) הישר חותך ענף אחד בלבד.`,
      full: [
        String.raw`הפונקציה עולה עד $(-1,108)$, יורדת עד $(5,0)$ ועולה שוב.`,
        String.raw`עבור $k>108$ הישר $y=k$ חותך רק את הענף העולה הימני; עבור $k<0$ רק את הענף העולה השמאלי. בשני המקרים פתרון אחד.`,
        String.raw`עבור $k=0$ או $k=108$ יש שני פתרונות (השקה בקיצון וחיתוך נוסף), ולכן הקצוות אינם נכללים.`,
        String.raw`עבור $0<k<108$ יש שלושה פתרונות. התשובה: $k<0$ או $k>108$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cip-12',
  level: 3,
  topicId: T,
  subtopicIds: [INV, SEC, CUT],
  intro: String.raw`נתונה הפונקציה $f(x)=-x^4+ax^2+b$ ($a$ ו-$b$ פרמטרים). הנקודה $A(1,4)$ היא נקודת קיצון של הפונקציה. בשרטוט מוצג חלק מגרף הפונקציה ליד $A$.`,
  diagram: { kind: 'plot', xRange: [-2.4, 2.4], yRange: [-4, 5.5], functions: [{ expr: F12, label: 'f', domain: [0.7, 1.3] }], points: [{ x: 1, y: 4, label: 'A(1,4)' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-2.4, 2.4],
    yRange: [-4, 5.5],
    functions: [{ expr: F12, label: 'f', domain: [-2.05, 2.05] }, { expr: '3', dashed: true }, { expr: '4', dashed: true }],
    points: [{ x: 1, y: 4, label: 'A(1,4)' }, { x: -1, y: 4, label: '(-1,4)' }, { x: 0, y: 3 }, { x: 1.7320508, y: 0 }, { x: -1.7320508, y: 0 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`בנקודת קיצון $f'(1)=0$.`, String.raw`$f'(x)=-4x^3+2ax$, לכן $-4+2a=0$.`],
      check: { kind: 'numeric', answer: 2, verify: A12 },
      short: String.raw`$f'(1)=-4+2a=0$ נותן $a=2$.`,
      full: [String.raw`$f'(x)=-4x^3+2ax$.`, String.raw`$f'(1)=-4+2a=0$.`, String.raw`$a=2$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $b$.`,
      hints: [String.raw`הנקודה $A$ על הגרף: $f(1)=4$.`],
      check: { kind: 'numeric', answer: 3, verify: B12 },
      short: String.raw`$f(1)=-1+2+b=4$ נותן $b=3$; $f(x)=-x^4+2x^2+3$.`,
      full: [String.raw`$f(1)=-1+a+b=-1+2+b=4$.`, String.raw`$b=3$.`, String.raw`$f(x)=-x^4+2x^2+3$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מהן נקודות הקיצון של הפונקציה ומה סוגן?`,
      hints: [String.raw`$f'(x)=-4x^3+4x=-4x(x-1)(x+1)$.`, String.raw`בדקו את סימן הנגזרת בארבעת התחומים. אפשר גם להיעזר בזוגיות: $f(-x)=f(x)$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`מינימום ב-$(\pm1,4)$ ומקסימום ב-$(0,3)$`,
          String.raw`מקסימום ב-$(\pm1,4)$ ומינימום ב-$(0,3)$`,
          String.raw`מקסימום ב-$(1,4)$, מינימום ב-$(-1,4)$, ואין קיצון ב-$x=0$`,
          String.raw`מקסימום ב-$(\pm1,4)$ בלבד`,
        ],
        correct: 1,
      },
      short: String.raw`$f'(x)=-4x(x-1)(x+1)$: סימנים $+,-,+,-$, לכן מקסימום ב-$(\pm1,4)$ ומינימום מקומי ב-$(0,3)$.`,
      full: [
        String.raw`$f'(x)=-4x^3+4x=-4x(x^2-1)=-4x(x-1)(x+1)$, ומתאפסת ב-$x=-1,\ 0,\ 1$.`,
        String.raw`סימן הנגזרת: $x<-1$ חיובית ($f'(-2)=24$), $-1<x<0$ שלילית ($f'(-0.5)=-1.5$), $0<x<1$ חיובית ($f'(0.5)=1.5$), $x>1$ שלילית ($f'(2)=-24$).`,
        String.raw`מקסימום ב-$x=-1$ וב-$x=1$: $f(\pm1)=-1+2+3=4$.`,
        String.raw`מינימום מקומי ב-$x=0$: $f(0)=3$.`,
        String.raw`הפונקציה זוגית, ולכן הגרף סימטרי ביחס לציר ה-$y$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך של הגרף עם החלק החיובי של ציר ה-$x$. אפשר להקליד ביטוי מדויק או לדייק ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`פתרו $-x^4+2x^2+3=0$ בעזרת ההצבה $t=x^2$.`, String.raw`$t^2-2t-3=0$ נותן $t=3$ או $t=-1$. איזה מהם אפשרי?`],
      check: { kind: 'numeric', answer: 1.73205080757, verify: `root('-x^4+${A12}*x^2+${B12}', 1, 3)` },
      short: String.raw`$t=x^2$: $(t-3)(t+1)=0$; רק $t=3$ אפשרי, לכן $x=\sqrt3\approx 1.73$.`,
      full: [
        String.raw`$-x^4+2x^2+3=0$, כלומר $x^4-2x^2-3=0$.`,
        String.raw`$t=x^2$: $t^2-2t-3=(t-3)(t+1)=0$, לכן $t=3$ או $t=-1$.`,
        String.raw`$x^2=-1$ אינו אפשרי. $x^2=3$ נותן $x=\pm\sqrt3$.`,
        String.raw`בחלק החיובי של הציר: $x=\sqrt3\approx 1.73$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`לפונקציה שתי נקודות פיתול. מצאו את שיעור ה-$x$ של נקודת הפיתול שבה $x>0$. אפשר להקליד ביטוי מדויק או לדייק ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$f''(x)=-12x^2+4$.`, String.raw`$f''(x)=0$ כאשר $x^2=\dfrac13$. ודאו שהנגזרת השנייה מחליפה שם סימן.`],
      check: { kind: 'numeric', answer: 0.577350269190, verify: `root('-12*x^2+2*${A12}', 0, 2)` },
      short: String.raw`$f''(x)=-12x^2+4=0$ נותן $x=\pm\dfrac{1}{\sqrt3}$; החיובית: $x=\dfrac{1}{\sqrt3}\approx 0.58$.`,
      full: [
        String.raw`$f''(x)=-12x^2+4$.`,
        String.raw`$f''(x)=0$: $x^2=\dfrac13$, כלומר $x=\pm\dfrac{1}{\sqrt3}$.`,
        String.raw`$f''(x)>0$ עבור $-\dfrac{1}{\sqrt3}<x<\dfrac{1}{\sqrt3}$ ($\cup$) ו-$f''(x)<0$ מחוץ לתחום זה ($\cap$), כלומר הקעירות מתחלפת בשתי הנקודות.`,
        String.raw`נקודת הפיתול שבה $x>0$: $x=\dfrac{1}{\sqrt3}=\dfrac{\sqrt3}{3}\approx 0.58$. (שיעור ה-$y$ שלה: $-\dfrac19+\dfrac23+3=\dfrac{32}{9}$.)`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וקבעו בעזרתה: עבור אילו ערכי $k$ יש למשוואה $f(x)=k$ ארבעה פתרונות שונים?`,
      hints: [String.raw`בסקיצה: שתי "פסגות" בגובה $4$ ו"עמק" בגובה $3$ ביניהן; הגרף יורד ל-$-\infty$ משני הצדדים.`, String.raw`ישר אופקי חותך את הגרף ארבע פעמים רק אם הוא עובר בין העמק לפסגות.`],
      check: { kind: 'choice', options: [String.raw`$3<k<4$`, String.raw`$3\le k\le 4$`, String.raw`$0<k<4$`, String.raw`$k<3$`], correct: 0 },
      short: String.raw`ארבעה חיתוכים רק בין ערך המינימום המקומי $3$ לערך המקסימום $4$: $3<k<4$.`,
      full: [
        String.raw`סקיצה: הגרף עולה מ-$-\infty$, חותך את ציר ה-$x$ ב-$-\sqrt3$, מגיע למקסימום $(-1,4)$, יורד למינימום המקומי $(0,3)$, עולה למקסימום $(1,4)$ ויורד דרך $(\sqrt3,0)$ ל-$-\infty$.`,
        String.raw`עבור $3<k<4$ הישר $y=k$ חותך כל אחד מארבעת הענפים פעם אחת: ארבעה פתרונות.`,
        String.raw`עבור $k=4$ יש שני פתרונות ($x=\pm1$), ועבור $k=3$ שלושה ($x=0$ ו-$x=\pm\sqrt2$); לכן הקצוות אינם נכללים.`,
        String.raw`עבור $k<3$ יש שני פתרונות, ועבור $k>4$ אין פתרונות.`,
      ],
    },
  ],
};

export const calcInvestigatePolynomial: ExerciseSet = {
  id: 'calc-investigate-polynomial',
  questionnaire: '35581',
  title: 'חקירת פולינום',
  topicIds: ['differential-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
