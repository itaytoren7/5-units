import type { Exercise, ExerciseSet } from './types';

/**
 * סט: חקירת פונקציה רציונלית (שאלון 35581).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 חקירות מלאות בסגנון בגרות.
 * בשאלות שבהן מבקשים שרטוט או אסימפטוטות, השרטוט של השאלה מציג רק חלק מהגרף או את המונה והמכנה.
 */

const T = 'differential-calculus';
const INV = ['diff-investigation'];
const INV_MONO = ['diff-investigation', 'diff-intersections-monotonicity'];
const INV_RULES = ['diff-investigation', 'diff-rules'];

/* verify: values recomputed from the givens */
const F3 = '(x^2-x-6)/(x-5)';
/** e4: the zero of f'(x) = -(2x-6)/(x^2-6x+5)^2. */
const R4 = "root('-(2*x-6)/(x^2-6*x+5)^2', 2, 4)";
/** e6: a point very close to the hole at x = 2. */
const H6 = '(2+1e-7)';
/** e8: the zero of f'(x) = -6x/(x^2-4)^2. */
const R8 = "root('-6*x/(x^2-4)^2', -1, 1.5)";
/** e9: the zero of f'(x) = (8-4x)/x^3. */
const R9 = "root('(8-4*x)/x^3', 1, 4)";
/** e10: c from 1-4+c=0, and the zero of f' between the asymptotes. */
const R10 = "root('(6*x-4*x^2)/(x^2-4*x+3)^2', 1.2, 2.5)";
/** e11: the second zero of f'(x) = (x^2-4x-5)/(x-2)^2. */
const R11 = "root('(x^2-4*x-5)/(x-2)^2', -3, 1)";
/** e12: the zero of f'(x) = 12(4-x^2)/(x^2+4)^2 on the negative side. */
const R12 = "root('12*(4-x^2)/(x^2+4)^2', -4, 0)";

const e1: Exercise = {
  id: 'cir-1',
  level: 1,
  topicId: T,
  subtopicIds: INV,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x+5}{x^2-2x-8}$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1.5, 3.5], yRange: [-4, 1], functions: [{ expr: '(x+5)/(x^2-2*x-8)', label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-8, 10],
    yRange: [-6, 6],
    functions: [
      { expr: '(x+5)/(x^2-2*x-8)', label: 'f', domain: [4.1, 10] },
      { expr: '(x+5)/(x^2-2*x-8)', domain: [-1.9, 3.9] },
      { expr: '(x+5)/(x^2-2*x-8)', domain: [-8, -2.1] },
    ],
    asymptotes: [{ x: -2 }, { x: 4 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`פונקציה רציונלית אינה מוגדרת בנקודות שבהן המכנה מתאפס.`, String.raw`פתרו את המשוואה $x^2-2x-8=0$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x\ne 2,\ x\ne -4$`, String.raw`$x\ne -2,\ x\ne 4$`, String.raw`$x\ne -5$`, String.raw`$x\ne -5,\ x\ne -2,\ x\ne 4$`],
        correct: 1,
      },
      short: String.raw`המכנה מתאפס כאשר $x^2-2x-8=(x-4)(x+2)=0$, ולכן תחום ההגדרה הוא $x\ne -2,\ x\ne 4$.`,
      full: [
        String.raw`הפונקציה מוגדרת לכל $x$ שעבורו המכנה שונה מאפס.`,
        String.raw`$x^2-2x-8=0\ \Rightarrow\ x=\dfrac{2\pm\sqrt{4+32}}{2}=\dfrac{2\pm 6}{2}$, כלומר $x=4$ או $x=-2$.`,
        String.raw`אפס המונה ($x=-5$) אינו משפיע על תחום ההגדרה: שם $f(-5)=0$.`,
        String.raw`תחום ההגדרה: $x\ne -2,\ x\ne 4$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cir-2',
  level: 1,
  topicId: T,
  subtopicIds: INV,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{6x^2-5}{2x^2+8}$, המוגדרת לכל $x$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-2.5, 2.5], yRange: [-1.5, 2.5], functions: [{ expr: '(6*x^2-5)/(2*x^2+8)', label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-14, 14],
    yRange: [-1.5, 4],
    functions: [{ expr: '(6*x^2-5)/(2*x^2+8)', label: 'f' }],
    asymptotes: [{ y: 3 }],
    labels: [{ at: [10, 3.4], text: 'y=3' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הישר $y=k$ הוא אסימפטוטה אופקית של גרף הפונקציה. מצאו את $k$.`,
      hints: [
        String.raw`אסימפטוטה אופקית מתארת את התנהגות הפונקציה כאשר $x\to\infty$ וכאשר $x\to -\infty$.`,
        String.raw`חלקו את המונה ואת המכנה ב-$x^2$ ובדקו לאן שואף כל איבר.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: '(6*(10^6)^2-5)/(2*(10^6)^2+8)' },
      short: String.raw`מעלת המונה שווה למעלת המכנה, ולכן $k$ הוא יחס המקדמים המובילים: $k=\dfrac{6}{2}=3$.`,
      full: [
        String.raw`מחלקים מונה ומכנה ב-$x^2$: $f(x)=\dfrac{6-\frac{5}{x^2}}{2+\frac{8}{x^2}}$.`,
        String.raw`כאשר $x\to\pm\infty$, הביטויים $\dfrac{5}{x^2}$ ו-$\dfrac{8}{x^2}$ שואפים לאפס.`,
        String.raw`לכן $f(x)\to\dfrac{6}{2}=3$, והאסימפטוטה האופקית היא $y=3$, כלומר $k=3$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cir-3',
  level: 1,
  topicId: T,
  subtopicIds: INV_MONO,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x^2-x-6}{x-5}$, המוגדרת עבור $x\ne 5$. גרף הפונקציה חותך את ציר ה-$x$ בנקודות $A$ ו-$B$. בשרטוט מוצג רק הענף של הגרף שמימין לאסימפטוטה האנכית.`,
  diagram: { kind: 'plot', xRange: [-4, 13], yRange: [-6, 40], functions: [{ expr: F3, label: 'f', domain: [5.3, 13] }], asymptotes: [{ x: 5 }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 13],
    yRange: [-12, 40],
    functions: [{ expr: F3, label: 'f', domain: [5.3, 13] }, { expr: F3, domain: [-4, 4.6] }],
    asymptotes: [{ x: 5 }],
    points: [{ x: -2, y: 0, label: 'A' }, { x: 3, y: 0, label: 'B' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $AB$.`,
      hints: [String.raw`בנקודות חיתוך עם ציר ה-$x$ מתקיים $f(x)=0$. שבר מתאפס כאשר המונה מתאפס והמכנה שונה מאפס.`, String.raw`פתרו $x^2-x-6=0$ ובדקו שהפתרונות בתחום ההגדרה.`],
      check: { kind: 'numeric', answer: 5, verify: `root('${F3}', 0, 4.5) - root('${F3}', -4, 0)` },
      short: String.raw`$x^2-x-6=(x-3)(x+2)=0$, כלומר $A(-2,0)$ ו-$B(3,0)$, ולכן $AB=3-(-2)=5$.`,
      full: [
        String.raw`$f(x)=0$ כאשר המונה מתאפס: $x^2-x-6=0$.`,
        String.raw`$x=\dfrac{1\pm\sqrt{1+24}}{2}=\dfrac{1\pm 5}{2}$, כלומר $x=3$ או $x=-2$.`,
        String.raw`שני הפתרונות שונים מ-$5$, ולכן שניהם בתחום ההגדרה: $A(-2,0)$, $B(3,0)$.`,
        String.raw`$AB=3-(-2)=5$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cir-4',
  level: 1,
  topicId: T,
  subtopicIds: INV_RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{1}{x^2-6x+5}$, המוגדרת עבור $x\ne 1,\ x\ne 5$. לפונקציה יש נקודת קיצון אחת. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: {
    kind: 'plot',
    xRange: [-3, 9],
    yRange: [-3, 3],
    functions: [
      { expr: '1/(x^2-6*x+5)', label: 'f', domain: [5.05, 9] },
      { expr: '1/(x^2-6*x+5)', domain: [-3, 0.95] },
    ],
    asymptotes: [{ x: 1 }, { x: 5 }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3, 9],
    yRange: [-3, 3],
    functions: [
      { expr: '1/(x^2-6*x+5)', label: 'f', domain: [5.05, 9] },
      { expr: '1/(x^2-6*x+5)', domain: [1.05, 4.95] },
      { expr: '1/(x^2-6*x+5)', domain: [-3, 0.95] },
    ],
    asymptotes: [{ x: 1 }, { x: 5 }],
    points: [{ x: 3, y: -0.25, label: '(3, -0.25)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת הקיצון של הפונקציה.`,
      hints: [
        String.raw`גזרו והשוו את הנגזרת לאפס.`,
        String.raw`$f'(x)=-\dfrac{2x-6}{(x^2-6x+5)^2}$. שבר מתאפס כאשר המונה מתאפס.`,
        String.raw`הציבו את ה-$x$ שמצאתם בפונקציה $f$ (ולא בנגזרת).`,
      ],
      check: { kind: 'numeric', answer: -0.25, verify: `1/(${R4}^2-6*${R4}+5)` },
      short: String.raw`$f'(x)=-\dfrac{2x-6}{(x^2-6x+5)^2}=0\ \Rightarrow\ x=3$, ו-$f(3)=\dfrac{1}{9-18+5}=-\dfrac14$.`,
      full: [
        String.raw`לפי כלל המנה (או נגזרת של $\dfrac{1}{u}$): $f'(x)=-\dfrac{2x-6}{(x^2-6x+5)^2}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ 2x-6=0\ \Rightarrow\ x=3$ (בתחום ההגדרה).`,
        String.raw`המכנה של הנגזרת חיובי, ולכן סימן הנגזרת כסימן $-(2x-6)$: חיובי עבור $x<3$ ושלילי עבור $x>3$. זוהי נקודת מקסימום.`,
        String.raw`$f(3)=\dfrac{1}{9-18+5}=\dfrac{1}{-4}=-0.25$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cir-5',
  level: 2,
  topicId: T,
  subtopicIds: INV_MONO,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{3x-6}{x+2}$. בשרטוט מוצג אחד משני הענפים של גרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-11, 3], yRange: [-2, 18], functions: [{ expr: '(3*x-6)/(x+2)', label: 'f', domain: [-11, -2.6] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-11, 9],
    yRange: [-10, 16],
    functions: [{ expr: '(3*x-6)/(x+2)', label: 'f', domain: [-11, -2.6] }, { expr: '(3*x-6)/(x+2)', domain: [-1.4, 9] }],
    asymptotes: [{ x: -2 }, { y: 3 }],
    points: [{ x: 2, y: 0, label: 'A' }, { x: 0, y: -3, label: 'B' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהן האסימפטוטות של גרף הפונקציה המקבילות לצירים?`,
      hints: [String.raw`אסימפטוטה אנכית: בדקו היכן המכנה מתאפס והמונה שונה מאפס.`, String.raw`אסימפטוטה אופקית: מעלת המונה שווה למעלת המכנה, ולכן בודקים את יחס המקדמים המובילים.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x=2,\ y=3$`, String.raw`$x=-2,\ y=-3$`, String.raw`$x=-2,\ y=3$`, String.raw`$x=-2,\ y=0$`],
        correct: 2,
      },
      short: String.raw`המכנה מתאפס ב-$x=-2$ (והמונה שם $-12\ne 0$): אסימפטוטה אנכית $x=-2$. יחס המקדמים המובילים $\dfrac31$: אסימפטוטה אופקית $y=3$.`,
      full: [
        String.raw`המכנה מתאפס כאשר $x=-2$. המונה שם שווה $3\cdot(-2)-6=-12\ne 0$, ולכן $x=-2$ אסימפטוטה אנכית.`,
        String.raw`$f(x)=\dfrac{3-\frac{6}{x}}{1+\frac{2}{x}}\to\dfrac{3}{1}=3$ כאשר $x\to\pm\infty$, ולכן $y=3$ אסימפטוטה אופקית.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`גרף הפונקציה חותך את ציר ה-$x$ בנקודה $A$ ואת ציר ה-$y$ בנקודה $B$. $O$ היא ראשית הצירים. חשבו את שטח המשולש $AOB$.`,
      hints: [String.raw`חיתוך עם ציר ה-$x$: $f(x)=0$. חיתוך עם ציר ה-$y$: מציבים $x=0$.`, String.raw`המשולש $AOB$ ישר זווית, והניצבים שלו הם $OA$ ו-$OB$.`],
      check: { kind: 'numeric', answer: 3, verify: "root('(3*x-6)/(x+2)', 0, 5) * abs((3*0-6)/(0+2)) / 2" },
      short: String.raw`$A(2,0)$, $B(0,-3)$, ולכן $S=\dfrac{2\cdot 3}{2}=3$.`,
      full: [
        String.raw`$f(x)=0\ \Rightarrow\ 3x-6=0\ \Rightarrow\ x=2$, כלומר $A(2,0)$.`,
        String.raw`$f(0)=\dfrac{-6}{2}=-3$, כלומר $B(0,-3)$.`,
        String.raw`$OA=2$, $OB=3$, והזווית $AOB$ ישרה: $S_{AOB}=\dfrac{2\cdot 3}{2}=3$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהם תחומי העלייה והירידה של הפונקציה?`,
      hints: [String.raw`גזרו לפי כלל המנה ובדקו את סימן הנגזרת.`, String.raw`$f'(x)=\dfrac{3(x+2)-(3x-6)}{(x+2)^2}$. פשטו את המונה.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`עולה עבור $x<-2$ ועבור $x>-2$, ואין תחומי ירידה`,
          String.raw`יורדת עבור $x<-2$ ועבור $x>-2$, ואין תחומי עלייה`,
          String.raw`יורדת עבור $x<-2$ ועולה עבור $x>-2$`,
          String.raw`עולה עבור $x<2$ ויורדת עבור $x>2$`,
        ],
        correct: 0,
      },
      short: String.raw`$f'(x)=\dfrac{12}{(x+2)^2}>0$ לכל $x\ne -2$, ולכן הפונקציה עולה בכל אחד מהתחומים $x<-2$, $x>-2$.`,
      full: [
        String.raw`$f'(x)=\dfrac{3(x+2)-(3x-6)\cdot 1}{(x+2)^2}=\dfrac{3x+6-3x+6}{(x+2)^2}=\dfrac{12}{(x+2)^2}$.`,
        String.raw`המונה חיובי והמכנה חיובי לכל $x\ne -2$, ולכן $f'(x)>0$ בכל תחום ההגדרה.`,
        String.raw`הפונקציה עולה עבור $x<-2$ ועולה עבור $x>-2$ (בכל ענף בנפרד), ואין לה נקודות קיצון.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cir-6',
  level: 2,
  topicId: T,
  subtopicIds: INV,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x^2-4}{x^2-5x+6}$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-7, 1.5], yRange: [-3, 1.5], functions: [{ expr: '(x^2-4)/(x^2-5*x+6)', label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-7, 11],
    yRange: [-8, 10],
    functions: [{ expr: '(x+2)/(x-3)', label: 'f', domain: [-7, 2.7] }, { expr: '(x+2)/(x-3)', domain: [3.3, 11] }],
    asymptotes: [{ x: 3 }, { y: 1 }],
    points: [{ x: 2, y: -4, label: '(2, -4)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`פתרו $x^2-5x+6=0$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x\ne 3$`, String.raw`$x\ne 2,\ x\ne 3$`, String.raw`$x\ne -2,\ x\ne 2$`, String.raw`$x\ne -2,\ x\ne -3$`],
        correct: 1,
      },
      short: String.raw`$x^2-5x+6=(x-2)(x-3)$, ולכן תחום ההגדרה הוא $x\ne 2,\ x\ne 3$.`,
      full: [
        String.raw`$x^2-5x+6=0\ \Rightarrow\ x=\dfrac{5\pm\sqrt{25-24}}{2}$, כלומר $x=2$ או $x=3$.`,
        String.raw`תחום ההגדרה נקבע לפי הפונקציה כפי שהיא נתונה, לפני צמצום: $x\ne 2,\ x\ne 3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהן האסימפטוטות האנכיות של גרף הפונקציה?`,
      hints: [
        String.raw`לא כל נקודת אי-הגדרה היא אסימפטוטה אנכית. בדקו מה קורה למונה בכל אחת מהנקודות.`,
        String.raw`פרקו את המונה ואת המכנה לגורמים וצמצמו.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$x=2$ ו-$x=3$`, String.raw`רק $x=2$`, String.raw`רק $x=3$`, String.raw`אין אסימפטוטות אנכיות`],
        correct: 2,
      },
      short: String.raw`$f(x)=\dfrac{(x-2)(x+2)}{(x-2)(x-3)}=\dfrac{x+2}{x-3}$ עבור $x\ne 2$. רק $x=3$ מאפס את המכנה בלי לאפס את המונה, ולכן רק $x=3$ אסימפטוטה אנכית.`,
      full: [
        String.raw`$x^2-4=(x-2)(x+2)$ ו-$x^2-5x+6=(x-2)(x-3)$.`,
        String.raw`עבור $x\ne 2$: $f(x)=\dfrac{x+2}{x-3}$.`,
        String.raw`ב-$x=3$: המכנה מתאפס והמונה שווה $5\ne 0$, ולכן $x=3$ אסימפטוטה אנכית.`,
        String.raw`ב-$x=2$: גם המונה וגם המכנה מתאפסים, ואחרי הצמצום הפונקציה מתקרבת לערך סופי. זו נקודת אי-הגדרה ("חור") ולא אסימפטוטה.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`בגרף הפונקציה יש "חור" (נקודת אי-הגדרה שאינה אסימפטוטה). מצאו את שיעור ה-$y$ של החור.`,
      hints: [String.raw`החור נמצא ב-$x=2$. לאיזה ערך מתקרבת הפונקציה כאשר $x$ מתקרב ל-$2$?`, String.raw`הציבו $x=2$ בביטוי המצומצם $\dfrac{x+2}{x-3}$.`],
      check: { kind: 'numeric', answer: -4, verify: `(${H6}^2-4)/(${H6}^2-5*${H6}+6)` },
      short: String.raw`כאשר $x\to 2$: $f(x)=\dfrac{x+2}{x-3}\to\dfrac{4}{-1}=-4$. החור בנקודה $(2,-4)$.`,
      full: [
        String.raw`עבור $x\ne 2$ מתקיים $f(x)=\dfrac{x+2}{x-3}$.`,
        String.raw`כאשר $x$ מתקרב ל-$2$ (משני הצדדים) ערכי הפונקציה מתקרבים ל-$\dfrac{2+2}{2-3}=-4$.`,
        String.raw`לכן בגרף יש חור בנקודה $(2,-4)$, ושיעור ה-$y$ שלו הוא $-4$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cir-7',
  level: 2,
  topicId: T,
  subtopicIds: INV_RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x^2}{x-2}$, המוגדרת עבור $x\ne 2$. בשרטוט מוצגים גרף המונה $u(x)=x^2$ וגרף המכנה $v(x)=x-2$.`,
  diagram: { kind: 'plot', xRange: [-4, 7], yRange: [-7, 14], functions: [{ expr: 'x^2', label: 'u' }, { expr: 'x-2', label: 'v', dashed: true }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-6, 10],
    yRange: [-12, 20],
    functions: [{ expr: 'x^2/(x-2)', label: 'f', domain: [2.2, 10] }, { expr: 'x^2/(x-2)', domain: [-6, 1.8] }],
    asymptotes: [{ x: 2 }],
    points: [{ x: 0, y: 0, label: '(0, 0)' }, { x: 4, y: 8, label: '(4, 8)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הנגזרת $f'(x)$ מתאפסת בשתי נקודות. מצאו את שיעור ה-$x$ הגדול מבין השניים.`,
      hints: [String.raw`גזרו לפי כלל המנה: $\left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}$.`, String.raw`$f'(x)=\dfrac{2x(x-2)-x^2}{(x-2)^2}=\dfrac{x^2-4x}{(x-2)^2}$.`],
      check: { kind: 'numeric', answer: 4, verify: "root('(2*x*(x-2)-x^2)/(x-2)^2', 3, 6)" },
      short: String.raw`$f'(x)=\dfrac{x^2-4x}{(x-2)^2}=0\ \Rightarrow\ x(x-4)=0$, כלומר $x=0$ או $x=4$. הגדול: $x=4$.`,
      full: [
        String.raw`$f'(x)=\dfrac{2x\cdot(x-2)-x^2\cdot 1}{(x-2)^2}=\dfrac{2x^2-4x-x^2}{(x-2)^2}=\dfrac{x^2-4x}{(x-2)^2}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ x^2-4x=0\ \Rightarrow\ x(x-4)=0$.`,
        String.raw`$x=0$ או $x=4$, ושניהם בתחום ההגדרה. הגדול מביניהם: $x=4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהן נקודות הקיצון של הפונקציה ומה סוגן?`,
      hints: [String.raw`המכנה של הנגזרת חיובי, ולכן סימן הנגזרת כסימן $x^2-4x$.`, String.raw`בנו טבלת סימנים עם הנקודות $0$, $2$, $4$ (אל תשכחו את נקודת אי-ההגדרה).`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$(0,0)$ מינימום, $(4,8)$ מקסימום`,
          String.raw`$(0,0)$ מקסימום, $(4,8)$ מינימום`,
          String.raw`$(0,0)$ מקסימום, $(4,4)$ מינימום`,
          String.raw`$(0,0)$ מינימום, $(4,8)$ מינימום`,
        ],
        correct: 1,
      },
      short: String.raw`סימן $f'$ כסימן $x(x-4)$: חיובי עבור $x<0$, שלילי עבור $0<x<4$ ($x\ne 2$), חיובי עבור $x>4$. לכן $(0,0)$ מקסימום ו-$(4,8)$ מינימום.`,
      full: [
        String.raw`$f(0)=0$ ו-$f(4)=\dfrac{16}{2}=8$.`,
        String.raw`סימן $f'(x)$ כסימן הפרבולה $x^2-4x$: חיובי עבור $x<0$ ועבור $x>4$, ושלילי עבור $0<x<4$.`,
        String.raw`ב-$x=0$ הנגזרת עוברת מחיובית לשלילית: $(0,0)$ נקודת מקסימום.`,
        String.raw`ב-$x=4$ הנגזרת עוברת משלילית לחיובית: $(4,8)$ נקודת מינימום.`,
        String.raw`שימו לב: ערך המינימום ($8$) גדול מערך המקסימום ($0$). זה אפשרי כי הנקודות נמצאות בענפים שונים, משני צידי האסימפטוטה $x=2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהם תחומי הירידה של הפונקציה?`,
      hints: [String.raw`הפונקציה יורדת כאשר $f'(x)<0$. זכרו ש-$x=2$ אינו בתחום ההגדרה.`],
      check: {
        kind: 'choice',
        options: [String.raw`$0<x<4$`, String.raw`$x<0$ או $x>4$`, String.raw`$0<x<2$ או $2<x<4$`, String.raw`$x<2$`],
        correct: 2,
      },
      short: String.raw`$f'(x)<0$ עבור $0<x<4$, אבל $x=2$ אינו בתחום. תחומי הירידה: $0<x<2$ או $2<x<4$.`,
      full: [
        String.raw`$f'(x)<0\ \Leftrightarrow\ x^2-4x<0\ \Leftrightarrow\ 0<x<4$.`,
        String.raw`הפונקציה אינה מוגדרת ב-$x=2$, ולכן מפצלים את התחום בנקודה זו.`,
        String.raw`תחומי הירידה: $0<x<2$ או $2<x<4$. תחומי העלייה: $x<0$ או $x>4$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cir-8',
  level: 2,
  topicId: T,
  subtopicIds: INV_MONO,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x^2-1}{x^2-4}$. בשרטוט מוצגים גרף המונה $u(x)=x^2-1$ וגרף המכנה $v(x)=x^2-4$.`,
  diagram: { kind: 'plot', xRange: [-4, 4], yRange: [-5, 9], functions: [{ expr: 'x^2-1', label: 'u' }, { expr: 'x^2-4', label: 'v', dashed: true }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-7, 7],
    yRange: [-5, 6],
    functions: [
      { expr: '(x^2-1)/(x^2-4)', label: 'f', domain: [2.15, 7] },
      { expr: '(x^2-1)/(x^2-4)', domain: [-1.85, 1.85] },
      { expr: '(x^2-1)/(x^2-4)', domain: [-7, -2.15] },
    ],
    asymptotes: [{ x: -2 }, { x: 2 }, { y: 1 }],
    points: [{ x: 0, y: 0.25, label: '(0, 0.25)' }, { x: -1, y: 0 }, { x: 1, y: 0 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהן האסימפטוטות של גרף הפונקציה המקבילות לצירים?`,
      hints: [String.raw`אנכיות: אפסי המכנה שאינם אפסי המונה. אופקית: יחס המקדמים המובילים.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x=2,\ x=-2,\ y=1$`, String.raw`$x=1,\ x=-1,\ y=1$`, String.raw`$x=2,\ x=-2,\ y=0$`, String.raw`$x=2,\ y=\dfrac14$`],
        correct: 0,
      },
      short: String.raw`המכנה מתאפס ב-$x=\pm 2$ (והמונה שם $3\ne 0$): $x=2$, $x=-2$. יחס המקדמים המובילים $1$: $y=1$.`,
      full: [
        String.raw`$x^2-4=0\ \Rightarrow\ x=\pm 2$. בנקודות אלה המונה שווה $4-1=3\ne 0$, ולכן $x=2$ ו-$x=-2$ אסימפטוטות אנכיות.`,
        String.raw`$f(x)=\dfrac{1-\frac{1}{x^2}}{1-\frac{4}{x^2}}\to 1$ כאשר $x\to\pm\infty$, ולכן $y=1$ אסימפטוטה אופקית.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`עבור אילו ערכי $x$ מתקיים $f(x)\ge 0$?`,
      hints: [
        String.raw`מנה אי-שלילית כאשר המונה והמכנה שווי סימן, או כאשר המונה מתאפס.`,
        String.raw`סמנו על ציר המספרים את הנקודות $-2,-1,1,2$ ובדקו את סימן המנה בכל תחום. אפסי המכנה אינם נכללים.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$-2<x\le -1$ או $1\le x<2$`,
          String.raw`$x\le -2$ או $-1\le x\le 1$ או $x\ge 2$`,
          String.raw`$x<-2$ או $x>2$`,
          String.raw`$x<-2$ או $-1\le x\le 1$ או $x>2$`,
        ],
        correct: 3,
      },
      short: String.raw`סימן המנה כסימן $(x^2-1)(x^2-4)$ עבור $x\ne\pm 2$: חיובי עבור $x<-2$, $-1<x<1$, $x>2$, ומתאפס ב-$x=\pm 1$. לכן $x<-2$ או $-1\le x\le 1$ או $x>2$.`,
      full: [
        String.raw`המונה $x^2-1$: חיובי עבור $x<-1$ או $x>1$, שלילי עבור $-1<x<1$.`,
        String.raw`המכנה $x^2-4$: חיובי עבור $x<-2$ או $x>2$, שלילי עבור $-2<x<2$.`,
        String.raw`$x<-2$: $\dfrac{+}{+}>0$. $-2<x<-1$: $\dfrac{+}{-}<0$. $-1<x<1$: $\dfrac{-}{-}>0$. $1<x<2$: $\dfrac{+}{-}<0$. $x>2$: $\dfrac{+}{+}>0$.`,
        String.raw`ב-$x=\pm 1$ הפונקציה מתאפסת (נכלל), וב-$x=\pm 2$ היא אינה מוגדרת (לא נכלל).`,
        String.raw`פתרון: $x<-2$ או $-1\le x\le 1$ או $x>2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה יש נקודת קיצון אחת. מצאו את שיעור ה-$y$ שלה.`,
      hints: [String.raw`גזרו לפי כלל המנה. המונה של הנגזרת מתקצר מאוד.`, String.raw`$f'(x)=\dfrac{2x(x^2-4)-2x(x^2-1)}{(x^2-4)^2}=\dfrac{-6x}{(x^2-4)^2}$.`],
      check: { kind: 'numeric', answer: 0.25, verify: `(${R8}^2-1)/(${R8}^2-4)` },
      short: String.raw`$f'(x)=\dfrac{-6x}{(x^2-4)^2}=0\ \Rightarrow\ x=0$, ו-$f(0)=\dfrac{-1}{-4}=\dfrac14$ (מקסימום).`,
      full: [
        String.raw`$f'(x)=\dfrac{2x(x^2-4)-(x^2-1)\cdot 2x}{(x^2-4)^2}=\dfrac{2x^3-8x-2x^3+2x}{(x^2-4)^2}=\dfrac{-6x}{(x^2-4)^2}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ x=0$.`,
        String.raw`עבור $x<0$ הנגזרת חיובית ועבור $x>0$ היא שלילית, ולכן זו נקודת מקסימום.`,
        String.raw`$f(0)=\dfrac{0-1}{0-4}=\dfrac14$. נקודת הקיצון: $\left(0,\dfrac14\right)$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cir-9',
  level: 3,
  topicId: T,
  subtopicIds: INV_MONO,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{4x-4}{x^2}$. בשרטוט מוצגים גרף המונה $u(x)=4x-4$ וגרף המכנה $v(x)=x^2$.`,
  diagram: { kind: 'plot', xRange: [-3, 4], yRange: [-10, 12], functions: [{ expr: '4*x-4', label: 'u' }, { expr: 'x^2', label: 'v', dashed: true }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-8, 10],
    yRange: [-6, 3],
    functions: [{ expr: '(4*x-4)/x^2', label: 'f', domain: [0.3, 10] }, { expr: '(4*x-4)/x^2', domain: [-8, -0.3] }],
    asymptotes: [{ x: 0 }, { y: 0 }],
    points: [{ x: 1, y: 0, label: '(1, 0)' }, { x: 2, y: 1, label: '(2, 1)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם תחום ההגדרה של הפונקציה והאסימפטוטות של הגרף המקבילות לצירים?`,
      hints: [String.raw`המכנה מתאפס רק ב-$x=0$.`, String.raw`מעלת המונה קטנה ממעלת המכנה. לאן שואפת הפונקציה כאשר $x\to\pm\infty$?`],
      check: {
        kind: 'choice',
        options: [
          String.raw`תחום: $x\ne 0$. אסימפטוטות: $x=0$, $y=4$`,
          String.raw`תחום: $x\ne 0$. אסימפטוטות: $x=0$, $y=0$`,
          String.raw`תחום: $x\ne 0$. אסימפטוטה: $x=0$ בלבד`,
          String.raw`תחום: $x\ne 0,\ x\ne 1$. אסימפטוטות: $x=0$, $x=1$, $y=0$`,
        ],
        correct: 1,
      },
      short: String.raw`המכנה מתאפס ב-$x=0$ (המונה שם $-4$): תחום $x\ne 0$ ואסימפטוטה אנכית $x=0$. $f(x)=\dfrac{4}{x}-\dfrac{4}{x^2}\to 0$: אסימפטוטה אופקית $y=0$.`,
      full: [
        String.raw`$x^2=0\ \Rightarrow\ x=0$, ולכן תחום ההגדרה הוא $x\ne 0$.`,
        String.raw`ב-$x=0$ המונה שווה $-4\ne 0$, ולכן $x=0$ (ציר ה-$y$) אסימפטוטה אנכית.`,
        String.raw`$f(x)=\dfrac{4}{x}-\dfrac{4}{x^2}$. כאשר $x\to\pm\infty$ שני האיברים שואפים לאפס, ולכן $y=0$ (ציר ה-$x$) אסימפטוטה אופקית.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`לגרף הפונקציה יש נקודת חיתוך אחת עם הצירים. מצאו את שיעור ה-$x$ שלה.`,
      hints: [String.raw`$x=0$ אינו בתחום ההגדרה, ולכן אין חיתוך עם ציר ה-$y$.`, String.raw`פתרו $4x-4=0$.`],
      check: { kind: 'numeric', answer: 1, verify: "root('(4*x-4)/x^2', 0.5, 3)" },
      short: String.raw`אין חיתוך עם ציר ה-$y$ ($x\ne 0$). $f(x)=0\ \Rightarrow\ 4x-4=0\ \Rightarrow\ x=1$: הנקודה $(1,0)$.`,
      full: [
        String.raw`חיתוך עם ציר ה-$y$: דורש $x=0$, שאינו בתחום ההגדרה. אין נקודת חיתוך כזו.`,
        String.raw`חיתוך עם ציר ה-$x$: $f(x)=0\ \Rightarrow\ 4x-4=0\ \Rightarrow\ x=1$.`,
        String.raw`נקודת החיתוך היחידה: $(1,0)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה יש נקודת קיצון אחת. מצאו את שיעור ה-$y$ שלה.`,
      hints: [
        String.raw`גזרו לפי כלל המנה וצמצמו ב-$x$.`,
        String.raw`$f'(x)=\dfrac{4x^2-(4x-4)\cdot 2x}{x^4}=\dfrac{8-4x}{x^3}$.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: `(4*${R9}-4)/${R9}^2` },
      short: String.raw`$f'(x)=\dfrac{8-4x}{x^3}=0\ \Rightarrow\ x=2$, ו-$f(2)=\dfrac{4}{4}=1$.`,
      full: [
        String.raw`$f'(x)=\dfrac{4\cdot x^2-(4x-4)\cdot 2x}{x^4}=\dfrac{4x^2-8x^2+8x}{x^4}=\dfrac{-4x^2+8x}{x^4}$.`,
        String.raw`מצמצמים ב-$x$ ($x\ne 0$): $f'(x)=\dfrac{8-4x}{x^3}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ 8-4x=0\ \Rightarrow\ x=2$.`,
        String.raw`$f(2)=\dfrac{8-4}{4}=1$. נקודת הקיצון: $(2,1)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מהו סוג נקודת הקיצון ומהם תחומי העלייה והירידה של הפונקציה?`,
      hints: [String.raw`סימן הנגזרת $\dfrac{8-4x}{x^3}$ תלוי גם במונה וגם במכנה. בדקו בשלושה תחומים: $x<0$, $0<x<2$, $x>2$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`מקסימום. עלייה: $x<2$. ירידה: $x>2$`,
          String.raw`מינימום. עלייה: $x>2$. ירידה: $x<0$ או $0<x<2$`,
          String.raw`מקסימום. עלייה: $0<x<2$. ירידה: $x<0$ או $x>2$`,
          String.raw`מקסימום. עלייה: $x<0$ או $0<x<2$. ירידה: $x>2$`,
        ],
        correct: 2,
      },
      short: String.raw`$x<0$: $\dfrac{+}{-}<0$. $0<x<2$: $\dfrac{+}{+}>0$. $x>2$: $\dfrac{-}{+}<0$. לכן $(2,1)$ מקסימום, עלייה ב-$0<x<2$, ירידה ב-$x<0$ וב-$x>2$.`,
      full: [
        String.raw`עבור $x<0$: המונה $8-4x$ חיובי והמכנה $x^3$ שלילי, ולכן $f'(x)<0$. הפונקציה יורדת.`,
        String.raw`עבור $0<x<2$: המונה חיובי והמכנה חיובי, ולכן $f'(x)>0$. הפונקציה עולה.`,
        String.raw`עבור $x>2$: המונה שלילי והמכנה חיובי, ולכן $f'(x)<0$. הפונקציה יורדת.`,
        String.raw`ב-$x=2$ הנגזרת עוברת מחיובית לשלילית: $(2,1)$ נקודת מקסימום.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה. סמנו בה את האסימפטוטות, את נקודת החיתוך עם הצירים ואת נקודת הקיצון.`,
      hints: [
        String.raw`שרטטו תחילה את האסימפטוטות (כאן הן הצירים עצמם) וסמנו את הנקודות $(1,0)$ ו-$(2,1)$.`,
        String.raw`ליד $x=0$, משני הצדדים, המונה קרוב ל-$-4$ והמכנה חיובי וקטן. לאן שואפת הפונקציה?`,
      ],
      check: { kind: 'self' },
      short: String.raw`שני ענפים: משמאל לציר ה-$y$ הגרף מתחת לציר ה-$x$ ויורד ל-$-\infty$; מימין הוא עולה מ-$-\infty$ דרך $(1,0)$ למקסימום $(2,1)$ ויורד לעבר $y=0$.`,
      full: [
        String.raw`ליד $x=0$: המונה קרוב ל-$-4$ והמכנה חיובי, ולכן $f(x)\to -\infty$ משני צידי האסימפטוטה.`,
        String.raw`ענף שמאלי ($x<0$): הפונקציה שלילית, יורדת, מתקרבת ל-$y=0$ מלמטה כאשר $x\to -\infty$ ושואפת ל-$-\infty$ כאשר $x\to 0$.`,
        String.raw`ענף ימני ($x>0$): הפונקציה עולה מ-$-\infty$, חותכת את ציר ה-$x$ ב-$(1,0)$, מגיעה למקסימום $(2,1)$, ואז יורדת ומתקרבת ל-$y=0$ מלמעלה.`,
        String.raw`השוו עם השרטוט שבפתרון.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`עבור אילו ערכי $k$ אין למשוואה $f(x)=k$ אף פתרון?`,
      hints: [String.raw`היעזרו בסקיצה: הישר האופקי $y=k$ צריך לא לחתוך את הגרף.`, String.raw`מהו הערך הגדול ביותר שהפונקציה מקבלת?`],
      check: {
        kind: 'choice',
        options: [String.raw`$k<0$`, String.raw`$0<k<1$`, String.raw`$k>1$`, String.raw`$k\ge 1$`],
        correct: 2,
      },
      short: String.raw`הפונקציה מקבלת את כל הערכים עד למקסימום $1$ (כולל), ולכן אין פתרון עבור $k>1$.`,
      full: [
        String.raw`בענף השמאלי הפונקציה מקבלת את כל הערכים השליליים.`,
        String.raw`בענף הימני הפונקציה עולה מ-$-\infty$ עד $1$ ואז יורדת לעבר $0$, כלומר מקבלת את כל הערכים $y\le 1$.`,
        String.raw`עבור $k=1$ יש פתרון אחד ($x=2$), ועבור $k=0$ יש פתרון אחד ($x=1$).`,
        String.raw`אין פתרון רק כאשר הישר $y=k$ עובר מעל נקודת המקסימום: $k>1$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cir-10',
  level: 3,
  topicId: T,
  subtopicIds: INV_MONO,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x^2}{x^2-4x+c}$, כאשר $c$ פרמטר. הישר $x=1$ הוא אסימפטוטה אנכית של גרף הפונקציה (ראו שרטוט, שבו מוצגים האסימפטוטה וגרף המונה $u(x)=x^2$).`,
  diagram: {
    kind: 'plot',
    xRange: [-3, 5],
    yRange: [-4, 10],
    functions: [{ expr: 'x^2', label: 'u', dashed: true }],
    asymptotes: [{ x: 1 }],
    labels: [{ at: [1.5, -3], text: 'x=1' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-7, 11],
    yRange: [-10, 10],
    functions: [
      { expr: 'x^2/(x^2-4*x+3)', label: 'f', domain: [3.2, 11] },
      { expr: 'x^2/(x^2-4*x+3)', domain: [1.1, 2.8] },
      { expr: 'x^2/(x^2-4*x+3)', domain: [-7, 0.9] },
    ],
    asymptotes: [{ x: 1 }, { x: 3 }, { y: 1 }],
    points: [{ x: 0, y: 0, label: '(0, 0)' }, { x: 1.5, y: -3, label: '(1.5, -3)' }, { x: 0.75, y: 1 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $c$, ורשמו את תחום ההגדרה של הפונקציה ואת האסימפטוטה האנכית הנוספת של הגרף (הקלידו את $c$).`,
      hints: [String.raw`באסימפטוטה אנכית המכנה מתאפס.`, String.raw`הציבו $x=1$ במכנה והשוו לאפס.`],
      check: { kind: 'numeric', answer: 3, verify: '-(1^2-4*1)' },
      short: String.raw`המכנה מתאפס ב-$x=1$: $1-4+c=0\ \Rightarrow\ c=3$. המכנה $(x-1)(x-3)$: תחום $x\ne 1,\ x\ne 3$, ואסימפטוטה אנכית נוספת $x=3$.`,
      full: [
        String.raw`$x=1$ אסימפטוטה אנכית, ולכן המכנה מתאפס שם: $1^2-4\cdot 1+c=0$.`,
        String.raw`$c=3$. בדיקה: המונה ב-$x=1$ שווה $1\ne 0$, ולכן זו אכן אסימפטוטה.`,
        String.raw`$f(x)=\dfrac{x^2}{x^2-4x+3}=\dfrac{x^2}{(x-1)(x-3)}$. המכנה מתאפס גם ב-$x=3$ (והמונה שם $9\ne 0$), ולכן תחום ההגדרה הוא $x\ne 1,\ x\ne 3$ ויש אסימפטוטה אנכית נוספת: $x=3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`גרף הפונקציה חותך את האסימפטוטה האופקית שלו בנקודה אחת. מצאו את שיעור ה-$x$ של נקודה זו.`,
      hints: [
        String.raw`מצאו תחילה את האסימפטוטה האופקית: יחס המקדמים המובילים.`,
        String.raw`האסימפטוטה היא $y=1$. פתרו את המשוואה $f(x)=1$.`,
      ],
      check: { kind: 'numeric', answer: 0.75, verify: "root('x^2/(x^2-4*x+3)-1', 0, 0.9)" },
      short: String.raw`האסימפטוטה האופקית $y=1$. $\dfrac{x^2}{x^2-4x+3}=1\ \Rightarrow\ x^2=x^2-4x+3\ \Rightarrow\ x=\dfrac34$.`,
      full: [
        String.raw`מעלת המונה שווה למעלת המכנה, ויחס המקדמים המובילים הוא $1$: האסימפטוטה האופקית היא $y=1$.`,
        String.raw`$f(x)=1\ \Rightarrow\ x^2=x^2-4x+3$ (עבור $x\ne 1,3$).`,
        String.raw`$4x=3\ \Rightarrow\ x=\dfrac34$.`,
        String.raw`גרף יכול לחתוך אסימפטוטה אופקית: האסימפטוטה מתארת רק את ההתנהגות כאשר $x\to\pm\infty$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה יש שתי נקודות קיצון. מצאו את שיעור ה-$y$ של נקודת הקיצון שנמצאת בין שתי האסימפטוטות האנכיות.`,
      hints: [
        String.raw`גזרו לפי כלל המנה ופשטו את המונה של הנגזרת.`,
        String.raw`$f'(x)=\dfrac{2x(x^2-4x+3)-x^2(2x-4)}{(x^2-4x+3)^2}=\dfrac{-4x^2+6x}{(x^2-4x+3)^2}$.`,
        String.raw`$-4x^2+6x=0$ נותן $x=0$ או $x=1.5$. איזה מהם נמצא בין $1$ ל-$3$?`,
      ],
      check: { kind: 'numeric', answer: -3, verify: `${R10}^2/(${R10}^2-4*${R10}+3)` },
      short: String.raw`$f'(x)=\dfrac{-4x^2+6x}{(x^2-4x+3)^2}=0\ \Rightarrow\ x=0$ או $x=1.5$. בין האסימפטוטות: $f(1.5)=\dfrac{2.25}{-0.75}=-3$.`,
      full: [
        String.raw`$f'(x)=\dfrac{2x(x^2-4x+3)-x^2(2x-4)}{(x^2-4x+3)^2}=\dfrac{2x^3-8x^2+6x-2x^3+4x^2}{(x^2-4x+3)^2}=\dfrac{-4x^2+6x}{(x^2-4x+3)^2}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ -2x(2x-3)=0\ \Rightarrow\ x=0$ או $x=1.5$.`,
        String.raw`הנקודה שבין האסימפטוטות $x=1$ ו-$x=3$ היא $x=1.5$.`,
        String.raw`$f(1.5)=\dfrac{2.25}{2.25-6+3}=\dfrac{2.25}{-0.75}=-3$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מהם תחומי העלייה של הפונקציה?`,
      hints: [String.raw`סימן הנגזרת כסימן $-4x^2+6x$, פרבולה "עצובה" שאפסיה $0$ ו-$1.5$.`, String.raw`אל תשכחו לפצל את התחום בנקודת אי-ההגדרה $x=1$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$0<x<1.5$`, String.raw`$0<x<1$ או $1<x<1.5$`, String.raw`$x<0$ או $x>1.5$`, String.raw`$x<0$ או $1.5<x<3$ או $x>3$`],
        correct: 1,
      },
      short: String.raw`$f'(x)>0$ כאשר $-4x^2+6x>0$, כלומר $0<x<1.5$. בלי $x=1$: עלייה ב-$0<x<1$ או $1<x<1.5$. לכן $(0,0)$ מינימום ו-$(1.5,-3)$ מקסימום.`,
      full: [
        String.raw`המכנה של הנגזרת חיובי בתחום ההגדרה, ולכן סימן $f'$ כסימן $-4x^2+6x$.`,
        String.raw`$-4x^2+6x>0\ \Leftrightarrow\ 0<x<1.5$.`,
        String.raw`תחומי העלייה: $0<x<1$ או $1<x<1.5$. תחומי הירידה: $x<0$ או $1.5<x<3$ או $x>3$.`,
        String.raw`מכאן: $(0,0)$ נקודת מינימום ו-$(1.5,-3)$ נקודת מקסימום.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`עבור אילו ערכי $x$ מתקיים $f(x)\ge 0$?`,
      hints: [String.raw`המונה $x^2$ אי-שלילי תמיד. מה צריך להיות סימן המכנה?`, String.raw`בדקו בנפרד את $x=0$, שבו המונה מתאפס.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x<1$ או $x>3$`, String.raw`$x\le 1$ או $x\ge 3$`, String.raw`$1<x<3$`, String.raw`$x>3$ בלבד`],
        correct: 0,
      },
      short: String.raw`$x^2\ge 0$ תמיד, ולכן דרוש $x^2-4x+3>0$: $x<1$ או $x>3$ (ב-$x=0$ מתקיים $f=0$, והוא כבר בתוך התחום $x<1$).`,
      full: [
        String.raw`המונה $x^2$ אי-שלילי לכל $x$, ולכן סימן הפונקציה נקבע לפי המכנה.`,
        String.raw`$x^2-4x+3>0\ \Leftrightarrow\ (x-1)(x-3)>0\ \Leftrightarrow\ x<1$ או $x>3$.`,
        String.raw`ב-$x=0$: $f(0)=0$, מקיים $f(x)\ge 0$, והוא כלול ב-$x<1$. הנקודות $x=1$, $x=3$ אינן בתחום ההגדרה.`,
        String.raw`פתרון: $x<1$ או $x>3$. בין האסימפטוטות הפונקציה שלילית.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה. סמנו בה את האסימפטוטות, את נקודות הקיצון ואת נקודת החיתוך עם האסימפטוטה האופקית.`,
      hints: [String.raw`שרטטו את שלוש האסימפטוטות וסמנו את הנקודות $(0,0)$, $(1.5,-3)$ ו-$\left(\frac34,1\right)$.`, String.raw`היעזרו בסעיף ה כדי לדעת באילו תחומים הגרף מעל ציר ה-$x$ ובאילו מתחתיו.`],
      check: { kind: 'self' },
      short: String.raw`שלושה ענפים: שמאלי (יורד מ-$y=1$ למינימום $(0,0)$ ועולה ל-$+\infty$ ליד $x=1$), אמצעי שלילי עם מקסימום $(1.5,-3)$, וימני שיורד מ-$+\infty$ לעבר $y=1$ מלמעלה.`,
      full: [
        String.raw`ענף שמאלי ($x<1$): כאשר $x\to -\infty$ הגרף מתקרב ל-$y=1$ מלמטה, יורד עד המינימום $(0,0)$, עולה, חותך את $y=1$ ב-$x=\frac34$ ושואף ל-$+\infty$ כאשר $x\to 1$ משמאל.`,
        String.raw`ענף אמצעי ($1<x<3$): הפונקציה שלילית, עולה מ-$-\infty$ עד המקסימום $(1.5,-3)$ ויורדת ל-$-\infty$ כאשר $x\to 3$ משמאל.`,
        String.raw`ענף ימני ($x>3$): הפונקציה יורדת מ-$+\infty$ ומתקרבת ל-$y=1$ מלמעלה.`,
        String.raw`השוו עם השרטוט שבפתרון.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cir-11',
  level: 3,
  topicId: T,
  subtopicIds: INV_RULES,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x^2+a}{x-b}$, כאשר $a$ ו-$b$ פרמטרים. הישר $x=2$ הוא אסימפטוטה אנכית של גרף הפונקציה (ראו שרטוט), ולפונקציה יש נקודת קיצון ששיעור ה-$x$ שלה הוא $5$.`,
  diagram: { kind: 'plot', xRange: [-6, 10], yRange: [-12, 20], functions: [], asymptotes: [{ x: 2 }], labels: [{ at: [3, 17], text: 'x=2' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-8, 12],
    yRange: [-16, 24],
    functions: [{ expr: '(x^2+5)/(x-2)', label: 'f', domain: [2.25, 12] }, { expr: '(x^2+5)/(x-2)', domain: [-8, 1.6] }],
    asymptotes: [{ x: 2 }],
    points: [{ x: -1, y: -2, label: '(-1, -2)' }, { x: 5, y: 10, label: '(5, 10)' }, { x: 0, y: -2.5 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו ערך הפרמטר $b$?`,
      hints: [String.raw`באסימפטוטה אנכית המכנה מתאפס.`],
      check: { kind: 'choice', options: [String.raw`$b=-2$`, String.raw`$b=5$`, String.raw`$b=2$`, String.raw`$b=0$`], correct: 2 },
      short: String.raw`המכנה $x-b$ מתאפס ב-$x=2$, ולכן $b=2$.`,
      full: [String.raw`$x=2$ אסימפטוטה אנכית, ולכן המכנה מתאפס שם: $2-b=0\ \Rightarrow\ b=2$.`, String.raw`$f(x)=\dfrac{x^2+a}{x-2}$, ותחום ההגדרה הוא $x\ne 2$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את ערך הפרמטר $a$.`,
      hints: [
        String.raw`בנקודת קיצון (פנימית) הנגזרת מתאפסת: $f'(5)=0$.`,
        String.raw`$f'(x)=\dfrac{2x(x-2)-(x^2+a)}{(x-2)^2}=\dfrac{x^2-4x-a}{(x-2)^2}$.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: '2*5*(5-2)-5^2' },
      short: String.raw`$f'(x)=\dfrac{x^2-4x-a}{(x-2)^2}$, ו-$f'(5)=0\ \Rightarrow\ 25-20-a=0\ \Rightarrow\ a=5$.`,
      full: [
        String.raw`$f'(x)=\dfrac{2x\cdot(x-2)-(x^2+a)\cdot 1}{(x-2)^2}=\dfrac{x^2-4x-a}{(x-2)^2}$.`,
        String.raw`נתון קיצון ב-$x=5$, ולכן $f'(5)=0$: $25-20-a=0$.`,
        String.raw`$a=5$, כלומר $f(x)=\dfrac{x^2+5}{x-2}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה יש נקודת קיצון נוספת. מצאו את שיעור ה-$y$ שלה.`,
      hints: [String.raw`פתרו $x^2-4x-5=0$. אחד הפתרונות ידוע.`, String.raw`הפתרון השני הוא $x=-1$. הציבו אותו ב-$f$.`],
      check: { kind: 'numeric', answer: -2, verify: `(${R11}^2+5)/(${R11}-2)` },
      short: String.raw`$x^2-4x-5=(x-5)(x+1)=0$, ולכן הקיצון הנוסף ב-$x=-1$: $f(-1)=\dfrac{6}{-3}=-2$.`,
      full: [
        String.raw`$f'(x)=\dfrac{x^2-4x-5}{(x-2)^2}=0\ \Rightarrow\ (x-5)(x+1)=0$.`,
        String.raw`$x=5$ (הנתון) או $x=-1$.`,
        String.raw`$f(-1)=\dfrac{1+5}{-1-2}=-2$. נקודת הקיצון הנוספת: $(-1,-2)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מהו סוג כל אחת מנקודות הקיצון?`,
      hints: [String.raw`סימן הנגזרת כסימן $x^2-4x-5$: פרבולה "מחייכת" שאפסיה $-1$ ו-$5$.`, String.raw`חשבו גם את $f(5)$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$(-1,-2)$ מינימום, $(5,10)$ מקסימום`,
          String.raw`$(-1,-2)$ מקסימום, $(5,10)$ מינימום`,
          String.raw`$(-1,-2)$ מקסימום, $(5,30)$ מינימום`,
          String.raw`שתיהן נקודות מינימום`,
        ],
        correct: 1,
      },
      short: String.raw`$f'>0$ עבור $x<-1$ ועבור $x>5$, ו-$f'<0$ ביניהם ($x\ne 2$). לכן $(-1,-2)$ מקסימום ו-$(5,10)$ מינימום.`,
      full: [
        String.raw`$f(5)=\dfrac{25+5}{5-2}=10$.`,
        String.raw`סימן $f'$ כסימן $x^2-4x-5$: חיובי עבור $x<-1$ או $x>5$, שלילי עבור $-1<x<2$ או $2<x<5$.`,
        String.raw`ב-$x=-1$ הפונקציה עוברת מעלייה לירידה: $(-1,-2)$ מקסימום.`,
        String.raw`ב-$x=5$ הפונקציה עוברת מירידה לעלייה: $(5,10)$ מינימום.`,
        String.raw`ערך המינימום גדול מערך המקסימום, כי שתי הנקודות נמצאות בענפים שונים של הגרף.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת החיתוך של הגרף עם ציר ה-$y$, והסבירו מדוע הגרף אינו חותך את ציר ה-$x$.`,
      hints: [String.raw`הציבו $x=0$.`, String.raw`האם המונה $x^2+5$ יכול להתאפס?`],
      check: { kind: 'numeric', answer: -2.5, verify: '(0^2+(2*5*(5-2)-5^2))/(0-2)' },
      short: String.raw`$f(0)=\dfrac{5}{-2}=-2.5$. המונה $x^2+5>0$ לכל $x$, ולכן אין חיתוך עם ציר ה-$x$.`,
      full: [
        String.raw`$f(0)=\dfrac{0+5}{0-2}=-2.5$. נקודת החיתוך עם ציר ה-$y$: $(0,-2.5)$.`,
        String.raw`חיתוך עם ציר ה-$x$ דורש $x^2+5=0$, אבל $x^2+5\ge 5>0$ לכל $x$. לכן אין נקודת חיתוך עם ציר ה-$x$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וקבעו בעזרתה: עבור אילו ערכי $k$ אין למשוואה $f(x)=k$ אף פתרון?`,
      hints: [
        String.raw`ליד $x=2$: מימין הפונקציה שואפת ל-$+\infty$ ומשמאל ל-$-\infty$ (המונה חיובי, וסימן המכנה משתנה).`,
        String.raw`הענף השמאלי כולו מתחת למקסימום שלו או בגובהו, והענף הימני כולו מעל המינימום שלו או בגובהו.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$-2<k<10$`, String.raw`$-2\le k\le 10$`, String.raw`$k<-2$ או $k>10$`, String.raw`$-1<k<5$`],
        correct: 0,
      },
      short: String.raw`הענף השמאלי מקבל את הערכים $y\le -2$ והימני את הערכים $y\ge 10$, ולכן אין פתרון עבור $-2<k<10$.`,
      full: [
        String.raw`ענף שמאלי ($x<2$): עולה מ-$-\infty$ עד המקסימום $(-1,-2)$, ואז יורד דרך $(0,-2.5)$ ל-$-\infty$ ליד האסימפטוטה. ערכיו: $y\le -2$.`,
        String.raw`ענף ימני ($x>2$): יורד מ-$+\infty$ עד המינימום $(5,10)$ ואז עולה ל-$+\infty$. ערכיו: $y\ge 10$.`,
        String.raw`לגרף אין אסימפטוטה אופקית, כי מעלת המונה גדולה ממעלת המכנה.`,
        String.raw`הישר $y=k$ אינו חותך את הגרף כאשר $-2<k<10$. עבור $k=-2$ או $k=10$ יש פתרון אחד.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cir-12',
  level: 3,
  topicId: T,
  subtopicIds: INV_MONO,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{ax}{x^2+b}$, כאשר $a$ ו-$b$ פרמטרים ו-$b>0$. הנקודה $A(2,3)$ היא נקודת קיצון של הפונקציה (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-8, 8], yRange: [-5, 5], functions: [], points: [{ x: 2, y: 3, label: 'A' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-12, 12],
    yRange: [-5, 5],
    functions: [{ expr: '12*x/(x^2+4)', label: 'f' }],
    asymptotes: [{ y: 0 }],
    points: [{ x: 2, y: 3, label: 'A' }, { x: -2, y: -3, label: '(-2, -3)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $b$.`,
      hints: [
        String.raw`בנקודת קיצון הנגזרת מתאפסת: $f'(2)=0$.`,
        String.raw`$f'(x)=\dfrac{a(x^2+b)-ax\cdot 2x}{(x^2+b)^2}=\dfrac{a(b-x^2)}{(x^2+b)^2}$.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: '2^2' },
      short: String.raw`$f'(x)=\dfrac{a(b-x^2)}{(x^2+b)^2}$, ו-$f'(2)=0$ (עם $a\ne 0$) נותן $b=2^2=4$.`,
      full: [
        String.raw`$f'(x)=\dfrac{a\cdot(x^2+b)-ax\cdot 2x}{(x^2+b)^2}=\dfrac{ab-ax^2}{(x^2+b)^2}=\dfrac{a(b-x^2)}{(x^2+b)^2}$.`,
        String.raw`$a\ne 0$, כי אחרת $f(x)=0$ לכל $x$ והנקודה $A(2,3)$ לא הייתה על הגרף.`,
        String.raw`$f'(2)=0\ \Rightarrow\ b-4=0\ \Rightarrow\ b=4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את ערך הפרמטר $a$.`,
      hints: [String.raw`הנקודה $A$ נמצאת על הגרף: $f(2)=3$.`],
      check: { kind: 'numeric', answer: 12, verify: '3*(2^2+2^2)/2' },
      short: String.raw`$f(2)=\dfrac{2a}{4+4}=3\ \Rightarrow\ a=12$.`,
      full: [String.raw`$f(2)=3\ \Rightarrow\ \dfrac{2a}{2^2+4}=3\ \Rightarrow\ \dfrac{2a}{8}=3$.`, String.raw`$a=12$, כלומר $f(x)=\dfrac{12x}{x^2+4}$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מהם תחום ההגדרה של הפונקציה והאסימפטוטות של הגרף המקבילות לצירים?`,
      hints: [String.raw`האם המכנה $x^2+4$ יכול להתאפס?`, String.raw`מעלת המונה קטנה ממעלת המכנה.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`תחום: $x\ne\pm 2$. אסימפטוטות: $x=2$, $x=-2$, $y=0$`,
          String.raw`תחום: כל $x$. אין אסימפטוטות`,
          String.raw`תחום: כל $x$. אסימפטוטה: $y=12$`,
          String.raw`תחום: כל $x$. אסימפטוטה: $y=0$ בלבד`,
        ],
        correct: 3,
      },
      short: String.raw`$x^2+4>0$ לכל $x$: הפונקציה מוגדרת לכל $x$ ואין אסימפטוטה אנכית. $f(x)\to 0$ כאשר $x\to\pm\infty$: אסימפטוטה אופקית $y=0$.`,
      full: [
        String.raw`$x^2+4\ge 4>0$ לכל $x$, ולכן המכנה אינו מתאפס: הפונקציה מוגדרת לכל $x$ ואין לה אסימפטוטות אנכיות.`,
        String.raw`$f(x)=\dfrac{\frac{12}{x}}{1+\frac{4}{x^2}}\to\dfrac{0}{1}=0$ כאשר $x\to\pm\infty$, ולכן $y=0$ אסימפטוטה אופקית.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`לפונקציה יש נקודת קיצון נוספת. מצאו את שיעור ה-$y$ שלה, וקבעו את סוג שתי נקודות הקיצון.`,
      hints: [String.raw`$f'(x)=\dfrac{12(4-x^2)}{(x^2+4)^2}$. מתי המונה מתאפס?`, String.raw`אפשר להיעזר גם בכך שהפונקציה אי-זוגית: $f(-x)=-f(x)$.`],
      check: { kind: 'numeric', answer: -3, verify: `12*${R12}/(${R12}^2+4)` },
      short: String.raw`$4-x^2=0\ \Rightarrow\ x=\pm 2$. $f(-2)=\dfrac{-24}{8}=-3$: $(-2,-3)$ מינימום ו-$A(2,3)$ מקסימום.`,
      full: [
        String.raw`$f'(x)=\dfrac{12(4-x^2)}{(x^2+4)^2}=0\ \Rightarrow\ x=2$ או $x=-2$.`,
        String.raw`$f(-2)=\dfrac{12\cdot(-2)}{4+4}=-3$.`,
        String.raw`סימן $f'$ כסימן $4-x^2$: שלילי עבור $x<-2$, חיובי עבור $-2<x<2$, שלילי עבור $x>2$.`,
        String.raw`לכן $(-2,-3)$ נקודת מינימום ו-$A(2,3)$ נקודת מקסימום.`,
        String.raw`בדיקה: $f(-x)=\dfrac{-12x}{x^2+4}=-f(x)$, הפונקציה אי-זוגית והגרף סימטרי ביחס לראשית.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את הערך המינימלי (המוחלט) של הפונקציה בתחום $1\le x\le 6$.`,
      hints: [String.raw`בתחום סגור בודקים את נקודות הקיצון הפנימיות ואת קצות התחום.`, String.raw`בתחום יש רק מקסימום פנימי ($x=2$), ולכן המינימום המוחלט מתקבל באחד הקצוות. השוו בין $f(1)$ ל-$f(6)$.`],
      check: { kind: 'numeric', answer: 1.8, verify: 'min(12*1/(1^2+4), 12*6/(6^2+4))' },
      short: String.raw`$f(1)=\dfrac{12}{5}=2.4$, $f(6)=\dfrac{72}{40}=1.8$, ובפנים רק מקסימום. המינימום המוחלט: $1.8$ (ב-$x=6$).`,
      full: [
        String.raw`בתחום $1\le x\le 6$ הפונקציה עולה עד $x=2$ ויורדת אחריו.`,
        String.raw`לכן המקסימום המוחלט הוא $f(2)=3$, והמינימום המוחלט מתקבל באחד מקצות התחום.`,
        String.raw`$f(1)=\dfrac{12}{1+4}=2.4$ ו-$f(6)=\dfrac{72}{36+4}=1.8$.`,
        String.raw`$1.8<2.4$, ולכן הערך המינימלי בתחום הוא $1.8$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה, וקבעו בעזרתה: עבור אילו ערכי $k$ הישר $y=k$ חותך את הגרף בדיוק בשתי נקודות?`,
      hints: [
        String.raw`הגרף עובר בראשית, עולה למקסימום $(2,3)$ ויורד לעבר $y=0$ מלמעלה. בצד השמאלי התמונה סימטרית ביחס לראשית.`,
        String.raw`בדקו בנפרד את $k=0$, $k=3$ ו-$k=-3$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$-3<k<3$`, String.raw`$0<k<3$ בלבד`, String.raw`$-3<k<0$ או $0<k<3$`, String.raw`$k=3$ או $k=-3$`],
        correct: 2,
      },
      short: String.raw`עבור $0<k<3$ הישר חותך את החלק הימני פעמיים, ועבור $-3<k<0$ את השמאלי פעמיים. ב-$k=0$ וב-$k=\pm 3$ יש נקודה אחת. לכן $-3<k<0$ או $0<k<3$.`,
      full: [
        String.raw`עבור $x>0$: הפונקציה חיובית, עולה מ-$0$ עד $3$ (ב-$x=2$) ויורדת לעבר $0$ בלי להגיע אליו. כל ערך $0<k<3$ מתקבל פעמיים.`,
        String.raw`עבור $x<0$: הפונקציה שלילית, ובאופן סימטרי כל ערך $-3<k<0$ מתקבל פעמיים.`,
        String.raw`$k=0$: רק $x=0$. $k=3$: רק $x=2$. $k=-3$: רק $x=-2$. עבור $k>3$ או $k<-3$ אין נקודות חיתוך.`,
        String.raw`בדיוק שתי נקודות חיתוך: $-3<k<0$ או $0<k<3$.`,
      ],
    },
  ],
};

export const calcInvestigateRational: ExerciseSet = {
  id: 'calc-investigate-rational',
  questionnaire: '35581',
  title: 'חקירת פונקציה רציונלית',
  topicIds: ['differential-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
