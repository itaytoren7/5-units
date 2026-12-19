import type { Exercise, ExerciseSet } from './types';

/**
 * סט: חישוב שטחים, מתקדם (שאלון 35581).
 * שטח בין שני גרפים, שטחים מורכבים, שטח עם משיק, פרמטר שנקבע לפי שטח, ואינטגרל של נגזרת.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 */

const T = 'integral-calculus';

const e1: Exercise = {
  id: 'caa-1',
  level: 1,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונות הפונקציות $f(x)=x^2-2x$ ו-$g(x)=4x-x^2$. הגרפים שלהן נחתכים בנקודות שבהן $x=0$ ו-$x=3$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-1, 4.5],
    functions: [
      { expr: 'x^2-2*x', label: 'f', domain: [-0.8, 3.6] },
      { expr: '4*x-x^2', label: 'g', domain: [-0.5, 4.3] },
    ],
    shade: [{ between: ['4*x-x^2', 'x^2-2*x'], from: 0, to: 3 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המוגבל בין שני הגרפים.`,
      hints: [
        String.raw`בשטח בין שני גרפים מחשבים אינטגרל של (העליון פחות התחתון). איזה גרף עליון בתחום $0<x<3$? בדקו למשל ב-$x=1$.`,
        String.raw`אין צורך לפצל את השטח בגלל ציר ה-$x$: ההפרש $g(x)-f(x)$ חיובי בכל התחום.`,
        String.raw`$S=\displaystyle\int_0^3\left(6x-2x^2\right)dx$.`,
      ],
      check: { kind: 'numeric', answer: 9, verify: "integrate('(4*x-x^2)-(x^2-2*x)', 0, 3)" },
      short: String.raw`$S=\displaystyle\int_0^3\left(g(x)-f(x)\right)dx=\Big[3x^2-\dfrac23x^3\Big]_0^3=27-18=9$.`,
      full: [
        String.raw`ב-$x=1$: $f(1)=-1$ ו-$g(1)=3$, ולכן בתחום $0<x<3$ הגרף של $g$ עליון.`,
        String.raw`$g(x)-f(x)=(4x-x^2)-(x^2-2x)=6x-2x^2$.`,
        String.raw`$S=\displaystyle\int_0^3\left(6x-2x^2\right)dx=\Big[3x^2-\dfrac23x^3\Big]_0^3$.`,
        String.raw`$S=\left(27-18\right)-0=9$. חלק מהשטח נמצא מתחת לציר ה-$x$, אבל זה לא משנה: מחשבים את ההפרש בין הגרפים, והוא חיובי.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'caa-2',
  level: 1,
  topicId: T,
  subtopicIds: ['int-antiderivative-point', 'int-definite-areas'],
  intro: String.raw`בשרטוט מוצג גרף הנגזרת $f'(x)$ של פונקציה $f(x)$. בתחום $1\le x\le 4$ הנגזרת חיובית, והשטח המוגבל על ידי גרף הנגזרת, ציר ה-$x$ והישרים $x=1$ ו-$x=4$ שווה ל-$9$. נתון: $f(1)=2$.`,
  diagram: {
    kind: 'plot',
    xRange: [0, 5],
    functions: [{ expr: '-x^2+5*x-2.5', label: "f'", domain: [0.6, 4.4] }],
    shade: [{ between: '-x^2+5*x-2.5', from: 1, to: 4 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $f(4)$.`,
      hints: [
        String.raw`כאשר הנגזרת חיובית, השטח שבין הגרף שלה לציר ה-$x$ שווה לאינטגרל המסוים $\displaystyle\int_1^4 f'(x)\,dx$.`,
        String.raw`פונקציה קדומה של $f'(x)$ היא $f(x)$, ולכן $\displaystyle\int_1^4 f'(x)\,dx=f(4)-f(1)$.`,
      ],
      check: { kind: 'numeric', answer: 11, verify: "2+integrate('-x^2+5*x-2.5', 1, 4)" },
      short: String.raw`$\displaystyle\int_1^4 f'(x)\,dx=f(4)-f(1)=9$, ולכן $f(4)=2+9=11$.`,
      full: [
        String.raw`הנגזרת חיובית בתחום, ולכן השטח שווה לאינטגרל: $\displaystyle\int_1^4 f'(x)\,dx=9$.`,
        String.raw`$f(x)$ היא פונקציה קדומה של $f'(x)$, ולכן $\displaystyle\int_1^4 f'(x)\,dx=f(4)-f(1)$.`,
        String.raw`$f(4)-2=9$, ולכן $f(4)=11$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'caa-3',
  level: 1,
  topicId: T,
  subtopicIds: ['int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^2+1$. הישר $y=4x-3$ משיק לגרף הפונקציה בנקודה $A(2,5)$. בשרטוט מסומן השטח המוגבל על ידי גרף הפונקציה, המשיק וציר ה-$y$.`,
  diagram: {
    kind: 'plot',
    xRange: [-1, 3],
    functions: [
      { expr: 'x^2+1', label: 'f', domain: [-1, 2.6] },
      { expr: '4*x-3', domain: [-0.3, 2.6], dashed: true },
    ],
    shade: [{ between: ['x^2+1', '4*x-3'], from: 0, to: 2 }],
    points: [{ x: 2, y: 5, label: 'A' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המסומן.`,
      hints: [
        String.raw`השטח נמצא בין $x=0$ (ציר ה-$y$) לבין נקודת ההשקה $x=2$. הגרף של $f$ נמצא מעל המשיק.`,
        String.raw`$S=\displaystyle\int_0^2\left(x^2+1-(4x-3)\right)dx=\int_0^2\left(x^2-4x+4\right)dx$.`,
      ],
      check: { kind: 'numeric', answer: 2.666666667, verify: "integrate('x^2+1-(4*x-3)', 0, 2)" },
      short: String.raw`$S=\displaystyle\int_0^2\left(x^2-4x+4\right)dx=\Big[\dfrac{x^3}{3}-2x^2+4x\Big]_0^2=\dfrac83$.`,
      full: [
        String.raw`גבולות השטח: ציר ה-$y$ ($x=0$) ונקודת ההשקה ($x=2$). הפרבולה נמצאת מעל המשיק שלה.`,
        String.raw`$f(x)-(4x-3)=x^2+1-4x+3=x^2-4x+4$.`,
        String.raw`$S=\displaystyle\int_0^2\left(x^2-4x+4\right)dx=\Big[\dfrac{x^3}{3}-2x^2+4x\Big]_0^2$.`,
        String.raw`$S=\dfrac83-8+8=\dfrac83\approx 2.67$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'caa-4',
  level: 1,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=3x^2$. השטח המוגבל על ידי גרף הפונקציה, ציר ה-$x$ והישרים $x=1$ ו-$x=a$ שווה ל-$26$. נתון: $a>1$.`,
  diagram: {
    kind: 'plot',
    xRange: [0, 4],
    functions: [{ expr: '3*x^2', label: 'f', domain: [0, 3.6] }],
    points: [{ x: 1, y: 0, label: '1' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [
        String.raw`בטאו את השטח בעזרת $a$: חשבו את $\displaystyle\int_1^a 3x^2\,dx$.`,
        String.raw`מתקבל $a^3-1$. השוו ל-$26$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: "root('x^3-1^3-26', 1, 6)" },
      short: String.raw`$\displaystyle\int_1^a 3x^2\,dx=a^3-1=26$, ולכן $a^3=27$ ו-$a=3$.`,
      full: [
        String.raw`הפונקציה חיובית בתחום, ולכן השטח הוא $S=\displaystyle\int_1^a 3x^2\,dx$.`,
        String.raw`$\displaystyle\int_1^a 3x^2\,dx=\Big[x^3\Big]_1^a=a^3-1$.`,
        String.raw`$a^3-1=26$, כלומר $a^3=27$, ולכן $a=3$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'caa-5',
  level: 2,
  topicId: T,
  subtopicIds: ['int-definite-areas'],
  intro: String.raw`נתונים הפונקציה $f(x)=\dfrac12x^2$ והישר $y=-x+4$. ברביע הראשון הם נחתכים בנקודה $A$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 5],
    yRange: [-0.5, 5],
    functions: [
      { expr: '0.5*x^2', label: 'f', domain: [0, 3] },
      { expr: '-x+4', domain: [0, 4] },
    ],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.5, 5],
    yRange: [-0.5, 5],
    functions: [
      { expr: '0.5*x^2', label: 'f', domain: [0, 3] },
      { expr: '-x+4', domain: [0, 4] },
    ],
    shade: [
      { between: '0.5*x^2', from: 0, to: 2 },
      { between: '-x+4', from: 2, to: 4 },
      { between: ['-x+4', '0.5*x^2'], from: 0, to: 2 },
    ],
    points: [{ x: 2, y: 2, label: 'A' }],
    labels: [
      { at: [2.3, 0.6], text: 'S₁' },
      { at: [0.6, 2], text: 'S₂' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $A$.`,
      hints: [String.raw`השוו בין הפונקציה לישר: $\dfrac12x^2=-x+4$.`, String.raw`מתקבלת המשוואה $x^2+2x-8=0$. בחרו את הפתרון החיובי.`],
      check: { kind: 'numeric', answer: 2, verify: "root('0.5*x^2-(-x+4)', 0, 4)" },
      short: String.raw`$\dfrac12x^2=-x+4\Rightarrow x^2+2x-8=0\Rightarrow x=2$ (הפתרון $x=-4$ לא ברביע הראשון).`,
      full: [
        String.raw`$\dfrac12x^2=-x+4$. כופלים ב-$2$: $x^2+2x-8=0$.`,
        String.raw`$(x+4)(x-2)=0$, ולכן $x=-4$ או $x=2$.`,
        String.raw`ברביע הראשון $x>0$, ולכן $x_A=2$ (ואז $y_A=2$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, הישר וציר ה-$x$.`,
      hints: [
        String.raw`השטח מורכב משני חלקים: עד הנקודה $A$ הגבול העליון הוא הפרבולה, ואחריה הגבול העליון הוא הישר.`,
        String.raw`הישר חותך את ציר ה-$x$ ב-$x=4$.`,
        String.raw`$S=\displaystyle\int_0^2\dfrac12x^2\,dx+\int_2^4(-x+4)\,dx$.`,
      ],
      check: { kind: 'numeric', answer: 3.333333333, verify: "integrate('0.5*x^2', 0, 2)+integrate('-x+4', 2, 4)" },
      short: String.raw`$S=\displaystyle\int_0^2\dfrac12x^2\,dx+\int_2^4(-x+4)\,dx=\dfrac43+2=\dfrac{10}{3}$.`,
      full: [
        String.raw`הפרבולה עוברת בראשית, והישר חותך את ציר ה-$x$ כאשר $-x+4=0$, כלומר ב-$x=4$.`,
        String.raw`בתחום $0\le x\le 2$ השטח נמצא מתחת לפרבולה: $\displaystyle\int_0^2\dfrac12x^2\,dx=\Big[\dfrac{x^3}{6}\Big]_0^2=\dfrac86=\dfrac43$.`,
        String.raw`בתחום $2\le x\le 4$ השטח נמצא מתחת לישר: $\displaystyle\int_2^4(-x+4)\,dx=\Big[-\dfrac{x^2}{2}+4x\Big]_2^4=8-6=2$ (זה משולש שבסיסו $2$ וגובהו $2$).`,
        String.raw`$S=\dfrac43+2=\dfrac{10}{3}\approx 3.33$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, הישר וציר ה-$y$ (ברביע הראשון).`,
      hints: [String.raw`בתחום $0<x<2$ הישר נמצא מעל הפרבולה.`, String.raw`$S=\displaystyle\int_0^2\left(-x+4-\dfrac12x^2\right)dx$.`],
      check: { kind: 'numeric', answer: 4.666666667, verify: "integrate('-x+4-0.5*x^2', 0, 2)" },
      short: String.raw`$S=\displaystyle\int_0^2\left(-x+4-\dfrac12x^2\right)dx=\Big[-\dfrac{x^2}{2}+4x-\dfrac{x^3}{6}\Big]_0^2=\dfrac{14}{3}$.`,
      full: [
        String.raw`ב-$x=0$ הישר בגובה $4$ והפרבולה בגובה $0$, ולכן בתחום $0<x<2$ הישר עליון.`,
        String.raw`$S=\displaystyle\int_0^2\left(-x+4-\dfrac12x^2\right)dx=\Big[-\dfrac{x^2}{2}+4x-\dfrac{x^3}{6}\Big]_0^2$.`,
        String.raw`$S=-2+8-\dfrac43=\dfrac{14}{3}\approx 4.67$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'caa-6',
  level: 2,
  topicId: T,
  subtopicIds: ['int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=4-x^2$. בנקודה $A(1,3)$ שעל גרף הפונקציה מעבירים משיק לגרף (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 3],
    yRange: [-0.5, 4.5],
    functions: [{ expr: '4-x^2', label: 'f', domain: [-0.5, 2.1] }],
    points: [{ x: 1, y: 3, label: 'A' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.5, 3],
    yRange: [-0.5, 4.5],
    functions: [
      { expr: '4-x^2', label: 'f', domain: [-0.5, 2.1] },
      { expr: '-2*x+5', domain: [0.3, 2.6], dashed: true },
    ],
    shade: [
      { between: ['-2*x+5', '4-x^2'], from: 1, to: 2 },
      { between: '-2*x+5', from: 2, to: 2.5 },
    ],
    points: [
      { x: 1, y: 3, label: 'A' },
      { x: 2.5, y: 0, label: '2.5' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיפוע המשיק לגרף הפונקציה בנקודה $A$.`,
      hints: [String.raw`שיפוע המשיק שווה לערך הנגזרת בנקודת ההשקה.`, String.raw`$f'(x)=-2x$. הציבו $x=1$.`],
      check: { kind: 'numeric', answer: -2, verify: "deriv('4-x^2', 1)" },
      short: String.raw`$f'(x)=-2x$, ולכן $m=f'(1)=-2$.`,
      full: [String.raw`$f'(x)=-2x$.`, String.raw`$m=f'(1)=-2\cdot 1=-2$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`המשיק חותך את ציר ה-$x$ בנקודה $B$. מצאו את שיעור ה-$x$ של $B$.`,
      hints: [String.raw`כתבו את משוואת המשיק: ישר ששיפועו $-2$ ועובר בנקודה $(1,3)$.`, String.raw`משוואת המשיק היא $y=-2x+5$. הציבו $y=0$.`],
      check: { kind: 'numeric', answer: 2.5, verify: "1-(4-1^2)/deriv('4-x^2', 1)" },
      short: String.raw`המשיק: $y-3=-2(x-1)$, כלומר $y=-2x+5$. כאשר $y=0$ מתקבל $x=2.5$.`,
      full: [
        String.raw`$y-3=-2(x-1)$, ולכן $y=-2x+5$.`,
        String.raw`חיתוך עם ציר ה-$x$: $0=-2x+5$, ולכן $x=2.5$. הנקודה היא $B(2.5,0)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, המשיק וציר ה-$x$.`,
      hints: [
        String.raw`מצאו היכן גרף הפונקציה חותך את ציר ה-$x$ מימין לנקודה $A$. שימו לב שזו לא הנקודה $B$.`,
        String.raw`השטח המבוקש הוא השטח שמתחת למשיק (משולש) פחות השטח שמתחת לפרבולה.`,
        String.raw`$S=\displaystyle\int_1^{2.5}(-2x+5)\,dx-\int_1^2\left(4-x^2\right)dx$.`,
      ],
      check: { kind: 'numeric', answer: 0.5833333333, verify: "integrate('-2*x+5', 1, 2.5)-integrate('4-x^2', 1, 2)" },
      short: String.raw`משולש מתחת למשיק ($\dfrac94$) פחות השטח מתחת לפרבולה בין $1$ ל-$2$ ($\dfrac53$): $S=\dfrac94-\dfrac53=\dfrac{7}{12}$.`,
      full: [
        String.raw`הפרבולה חותכת את ציר ה-$x$ כאשר $4-x^2=0$, ומימין לנקודה $A$ זה קורה ב-$x=2$. המשיק חותך את הציר ב-$x=2.5$.`,
        String.raw`השטח מתחת למשיק, בין $x=1$ ל-$x=2.5$, הוא משולש ישר-זווית: $\dfrac{1.5\cdot 3}{2}=\dfrac94$.`,
        String.raw`השטח מתחת לפרבולה, בין $x=1$ ל-$x=2$: $\displaystyle\int_1^2\left(4-x^2\right)dx=\Big[4x-\dfrac{x^3}{3}\Big]_1^2=\left(8-\dfrac83\right)-\left(4-\dfrac13\right)=\dfrac53$.`,
        String.raw`$S=\dfrac94-\dfrac53=\dfrac{27-20}{12}=\dfrac{7}{12}\approx 0.58$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'caa-7',
  level: 2,
  topicId: T,
  subtopicIds: ['int-antiderivative-point', 'int-definite-areas'],
  intro: String.raw`נתונה הנגזרת של פונקציה $f(x)$: $f'(x)=4-2x$. בשרטוט מוצג גרף הנגזרת, ומסומן השטח המוגבל על ידי גרף הנגזרת והצירים. נתון: $f(0)=5$.`,
  diagram: {
    kind: 'plot',
    xRange: [-1, 4],
    functions: [{ expr: '4-2*x', label: "f'", domain: [-0.6, 3.2] }],
    shade: [{ between: '4-2*x', from: 0, to: 2 }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.5, 5.5],
    functions: [{ expr: '4*x-x^2+5', label: 'f', domain: [-1.2, 5.2] }],
    shade: [{ between: '4*x-x^2+5', from: 0, to: 5 }],
    points: [
      { x: 2, y: 9, label: '(2,9)' },
      { x: 5, y: 0, label: '5' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המסומן (בין גרף הנגזרת לצירים).`,
      hints: [String.raw`מצאו היכן גרף הנגזרת חותך את ציר ה-$x$: $4-2x=0$.`, String.raw`$S=\displaystyle\int_0^2(4-2x)\,dx$. אפשר גם לחשב שטח של משולש.`],
      check: { kind: 'numeric', answer: 4, verify: "integrate('4-2*x', 0, root('4-2*x', 0, 4))" },
      short: String.raw`$S=\displaystyle\int_0^2(4-2x)\,dx=\Big[4x-x^2\Big]_0^2=4$.`,
      full: [
        String.raw`$4-2x=0$ כאשר $x=2$, ולכן השטח נמצא בין $x=0$ ל-$x=2$.`,
        String.raw`$S=\displaystyle\int_0^2(4-2x)\,dx=\Big[4x-x^2\Big]_0^2=8-4=4$.`,
        String.raw`בדיקה: זה משולש ישר-זווית שניצביו $2$ ו-$4$, ושטחו $\dfrac{2\cdot 4}{2}=4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`היעזרו בסעיף א ומצאו את $f(2)$, בלי למצוא את הביטוי של $f(x)$.`,
      hints: [String.raw`$\displaystyle\int_0^2 f'(x)\,dx=f(2)-f(0)$.`, String.raw`האינטגרל הזה הוא השטח מסעיף א, ולכן $f(2)-5=4$.`],
      check: { kind: 'numeric', answer: 9, verify: "5+integrate('4-2*x', 0, 2)" },
      short: String.raw`$f(2)-f(0)=\displaystyle\int_0^2 f'(x)\,dx=4$, ולכן $f(2)=5+4=9$.`,
      full: [
        String.raw`$f(x)$ היא פונקציה קדומה של $f'(x)$, ולכן $\displaystyle\int_0^2 f'(x)\,dx=f(2)-f(0)$.`,
        String.raw`לפי סעיף א האינטגרל שווה ל-$4$ (הנגזרת חיובית בתחום, ולכן האינטגרל שווה לשטח).`,
        String.raw`$f(2)-5=4$, ולכן $f(2)=9$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $f(x)$, וחשבו את השטח המוגבל על ידי גרף הפונקציה $f(x)$ והצירים ברביע הראשון.`,
      hints: [
        String.raw`$f(x)=\displaystyle\int(4-2x)\,dx=4x-x^2+C$. מצאו את $C$ מהנתון $f(0)=5$.`,
        String.raw`מצאו היכן $f(x)=0$ עבור $x>0$: $-x^2+4x+5=0$.`,
        String.raw`$S=\displaystyle\int_0^5\left(4x-x^2+5\right)dx$.`,
      ],
      check: { kind: 'numeric', answer: 33.33333333, verify: "integrate('4*x-x^2+5', 0, root('4*x-x^2+5', 2, 10))" },
      short: String.raw`$f(x)=4x-x^2+5$, חיתוך עם ציר ה-$x$ ב-$x=5$, ו-$S=\displaystyle\int_0^5\left(4x-x^2+5\right)dx=\dfrac{100}{3}$.`,
      full: [
        String.raw`$f(x)=\displaystyle\int(4-2x)\,dx=4x-x^2+C$. מהנתון $f(0)=5$ מתקבל $C=5$, ולכן $f(x)=4x-x^2+5$.`,
        String.raw`חיתוך עם ציר ה-$x$: $-x^2+4x+5=0$, כלומר $(x-5)(x+1)=0$. ברביע הראשון $x=5$.`,
        String.raw`בתחום $0\le x\le 5$ הפונקציה חיובית, ולכן $S=\displaystyle\int_0^5\left(4x-x^2+5\right)dx=\Big[2x^2-\dfrac{x^3}{3}+5x\Big]_0^5$.`,
        String.raw`$S=50-\dfrac{125}{3}+25=\dfrac{100}{3}\approx 33.33$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'caa-8',
  level: 2,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=4x-x^2$ (ראו שרטוט). הישר $y=mx$, כאשר $0<m<4$, חותך את גרף הפונקציה בראשית הצירים ובנקודה נוספת.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 4.5],
    yRange: [-0.5, 4.5],
    functions: [{ expr: '4*x-x^2', label: 'f', domain: [-0.1, 4.1] }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.5, 4.5],
    yRange: [-0.5, 4.5],
    functions: [
      { expr: '4*x-x^2', label: 'f', domain: [-0.1, 4.1] },
      { expr: '2*x', label: 'y=2x', domain: [0, 2.2] },
    ],
    shade: [
      { between: ['4*x-x^2', '2*x'], from: 0, to: 2 },
      { between: '2*x', from: 0, to: 2 },
      { between: '4*x-x^2', from: 2, to: 4 },
    ],
    points: [{ x: 2, y: 4 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה וציר ה-$x$.`,
      hints: [String.raw`מצאו את נקודות החיתוך של הגרף עם ציר ה-$x$: $4x-x^2=0$.`, String.raw`$S=\displaystyle\int_0^4\left(4x-x^2\right)dx$.`],
      check: { kind: 'numeric', answer: 10.66666667, verify: "integrate('4*x-x^2', 0, 4)" },
      short: String.raw`$S=\displaystyle\int_0^4\left(4x-x^2\right)dx=\Big[2x^2-\dfrac{x^3}{3}\Big]_0^4=\dfrac{32}{3}$.`,
      full: [
        String.raw`$4x-x^2=x(4-x)=0$, ולכן $x=0$ או $x=4$. בין הנקודות האלה הפונקציה חיובית.`,
        String.raw`$S=\displaystyle\int_0^4\left(4x-x^2\right)dx=\Big[2x^2-\dfrac{x^3}{3}\Big]_0^4=32-\dfrac{64}{3}=\dfrac{32}{3}\approx 10.67$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`השטח המוגבל בין גרף הפונקציה לישר $y=mx$ שווה ל-$\dfrac43$. מצאו את $m$.`,
      hints: [
        String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך הנוספת בעזרת $m$: $4x-x^2=mx$.`,
        String.raw`נקודת החיתוך היא ב-$x=4-m$. סמנו $t=4-m$, ואז ההפרש בין הגרפים הוא $tx-x^2$.`,
        String.raw`$\displaystyle\int_0^t\left(tx-x^2\right)dx=\dfrac{t^3}{6}$. השוו ל-$\dfrac43$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: "root('(4-x)^3/2-(4-x)^3/3-4/3', 0, 4)" },
      short: String.raw`החיתוך ב-$x=4-m$, והשטח הוא $\dfrac{(4-m)^3}{6}=\dfrac43$. לכן $(4-m)^3=8$ ו-$m=2$.`,
      full: [
        String.raw`$4x-x^2=mx$, כלומר $x(4-m-x)=0$, ולכן $x=0$ או $x=4-m$. נסמן $t=4-m$ ($t>0$ כי $m<4$).`,
        String.raw`בתחום $0<x<t$ הפרבולה נמצאת מעל הישר, וההפרש הוא $4x-x^2-mx=tx-x^2$.`,
        String.raw`$S=\displaystyle\int_0^t\left(tx-x^2\right)dx=\Big[\dfrac{tx^2}{2}-\dfrac{x^3}{3}\Big]_0^t=\dfrac{t^3}{2}-\dfrac{t^3}{3}=\dfrac{t^3}{6}$.`,
        String.raw`$\dfrac{t^3}{6}=\dfrac43$, ולכן $t^3=8$ ו-$t=2$. מכאן $m=4-2=2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הישר מסעיף ב מחלק את השטח מסעיף א לשני חלקים. חשבו את השטח של החלק שמוגבל על ידי הישר, גרף הפונקציה וציר ה-$x$.`,
      hints: [String.raw`שני החלקים יחד הם השטח מסעיף א.`, String.raw`החסירו מהשטח הכולל את השטח שבין הפרבולה לישר.`],
      check: { kind: 'numeric', answer: 9.333333333, verify: "integrate('4*x-x^2', 0, 4)-integrate('4*x-x^2-2*x', 0, 2)" },
      short: String.raw`$S=\dfrac{32}{3}-\dfrac43=\dfrac{28}{3}$.`,
      full: [
        String.raw`השטח שבין הפרבולה לציר ה-$x$ ($\dfrac{32}{3}$) מורכב מהשטח שבין הפרבולה לישר ($\dfrac43$) ומהחלק המבוקש.`,
        String.raw`$S=\dfrac{32}{3}-\dfrac43=\dfrac{28}{3}\approx 9.33$.`,
        String.raw`בדיקה בחישוב ישיר: הישר $y=2x$ חותך את הפרבולה ב-$x=2$, ולכן $S=\displaystyle\int_0^2 2x\,dx+\int_2^4\left(4x-x^2\right)dx=4+\dfrac{16}{3}=\dfrac{28}{3}$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'caa-9',
  level: 3,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3$. בנקודה $A(1,1)$ שעל גרף הפונקציה מעבירים משיק לגרף (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-2.6, 2],
    yRange: [-9, 4],
    functions: [{ expr: 'x^3', label: 'f', domain: [-2.08, 1.55] }],
    points: [{ x: 1, y: 1, label: 'A' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-2.6, 2],
    yRange: [-9, 4],
    functions: [
      { expr: 'x^3', label: 'f', domain: [-2.08, 1.55] },
      { expr: '3*x-2', domain: [-2.3, 1.8], dashed: true },
    ],
    shade: [{ between: ['x^3', '3*x-2'], from: -2, to: 1 }],
    points: [
      { x: 1, y: 1, label: 'A' },
      { x: -2, y: -8, label: 'B' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המשיק לגרף הפונקציה בנקודה $A$?`,
      hints: [String.raw`שיפוע המשיק הוא $f'(1)$.`, String.raw`$f'(x)=3x^2$, ולכן השיפוע $3$. הישר עובר בנקודה $(1,1)$.`],
      check: { kind: 'choice', options: [String.raw`$y=3x+2$`, String.raw`$y=3x-2$`, String.raw`$y=x$`, String.raw`$y=3x-3$`], correct: 1 },
      short: String.raw`$f'(1)=3$, ולכן $y-1=3(x-1)$, כלומר $y=3x-2$.`,
      full: [String.raw`$f'(x)=3x^2$, ולכן $m=f'(1)=3$.`, String.raw`$y-1=3(x-1)$, כלומר $y=3x-2$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`המשיק חותך את גרף הפונקציה בנקודה נוספת, $B$. מצאו את שיעור ה-$x$ של $B$.`,
      hints: [
        String.raw`השוו: $x^3=3x-2$, כלומר $x^3-3x+2=0$.`,
        String.raw`$x=1$ הוא פתרון ידוע (נקודת ההשקה), ולכן אפשר לחלק את הפולינום ב-$(x-1)$.`,
        String.raw`$x^3-3x+2=(x-1)(x^2+x-2)$.`,
      ],
      check: { kind: 'numeric', answer: -2, verify: "root('x^3-(3*x-2)', -3, 0)" },
      short: String.raw`$x^3-3x+2=(x-1)^2(x+2)=0$, ולכן הנקודה הנוספת היא ב-$x=-2$.`,
      full: [
        String.raw`$x^3=3x-2$, כלומר $x^3-3x+2=0$.`,
        String.raw`$x=1$ הוא פתרון, ולכן $x^3-3x+2=(x-1)(x^2+x-2)$.`,
        String.raw`$x^2+x-2=(x-1)(x+2)$, ולכן $x^3-3x+2=(x-1)^2(x+2)$.`,
        String.raw`הפתרונות: $x=1$ (נקודת ההשקה, פתרון כפול) ו-$x=-2$. לכן $B(-2,-8)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל בין גרף הפונקציה למשיק.`,
      hints: [String.raw`השטח נמצא בין $x=-2$ ל-$x=1$. איזה גרף עליון שם? בדקו ב-$x=0$.`, String.raw`$S=\displaystyle\int_{-2}^{1}\left(x^3-3x+2\right)dx$.`],
      check: { kind: 'numeric', answer: 6.75, verify: "integrate('x^3-(3*x-2)', root('x^3-(3*x-2)', -3, 0), 1)" },
      short: String.raw`$S=\displaystyle\int_{-2}^{1}\left(x^3-3x+2\right)dx=\Big[\dfrac{x^4}{4}-\dfrac{3x^2}{2}+2x\Big]_{-2}^{1}=\dfrac34+6=6.75$.`,
      full: [
        String.raw`ב-$x=0$: $f(0)=0$ והמשיק בגובה $-2$, ולכן בתחום $-2<x<1$ גרף הפונקציה עליון.`,
        String.raw`$S=\displaystyle\int_{-2}^{1}\left(x^3-(3x-2)\right)dx=\Big[\dfrac{x^4}{4}-\dfrac{3x^2}{2}+2x\Big]_{-2}^{1}$.`,
        String.raw`בגבול העליון: $\dfrac14-\dfrac32+2=\dfrac34$. בגבול התחתון: $4-6-4=-6$.`,
        String.raw`$S=\dfrac34-(-6)=6.75$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, המשיק וציר ה-$x$ (ברביע הראשון).`,
      hints: [
        String.raw`מצאו היכן המשיק חותך את ציר ה-$x$.`,
        String.raw`המשיק חותך את הציר ב-$x=\dfrac23$. השטח המבוקש הוא השטח שמתחת לגרף בין $0$ ל-$1$, פחות המשולש שמתחת למשיק.`,
      ],
      check: { kind: 'numeric', answer: 0.08333333333, verify: "integrate('x^3', 0, 1)-integrate('3*x-2', 2/3, 1)" },
      short: String.raw`$S=\displaystyle\int_0^1x^3\,dx-\dfrac{\frac13\cdot 1}{2}=\dfrac14-\dfrac16=\dfrac{1}{12}$.`,
      full: [
        String.raw`המשיק חותך את ציר ה-$x$ כאשר $3x-2=0$, כלומר ב-$x=\dfrac23$. גרף הפונקציה חותך את הציר בראשית.`,
        String.raw`השטח מתחת לגרף הפונקציה בין $x=0$ ל-$x=1$: $\displaystyle\int_0^1x^3\,dx=\Big[\dfrac{x^4}{4}\Big]_0^1=\dfrac14$.`,
        String.raw`מתחת למשיק, בין $x=\dfrac23$ ל-$x=1$, יש משולש ישר-זווית שבסיסו $\dfrac13$ וגובהו $1$: שטחו $\dfrac16$.`,
        String.raw`$S=\dfrac14-\dfrac16=\dfrac{1}{12}\approx 0.08$.`,
      ],
    },
  ],
};

const F10 = '8*x/(x^2+1)^2';

const e10: Exercise = {
  id: 'caa-10',
  level: 3,
  topicId: T,
  subtopicIds: ['int-polynomial-rational', 'int-composite', 'int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{8x}{\left(x^2+1\right)^2}$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-4.5, 4.5], functions: [{ expr: F10, label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4.5, 4.5],
    functions: [{ expr: F10, label: 'f' }],
    shade: [
      { between: F10, from: 0, to: 3 },
      { between: F10, from: -3, to: 0 },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהפונקציות הבאות היא פונקציה קדומה של $f(x)$?`,
      hints: [
        String.raw`המונה הוא כפולה של נגזרת הביטוי שבסוגריים: $\left(x^2+1\right)'=2x$, ולכן $8x=4\cdot 2x$.`,
        String.raw`$\displaystyle\int\dfrac{u'}{u^2}\,dx=-\dfrac1u+C$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$F(x)=\dfrac{4}{x^2+1}$`, String.raw`$F(x)=-\dfrac{8}{x^2+1}$`, String.raw`$F(x)=-\dfrac{4}{x^2+1}$`, String.raw`$F(x)=-\dfrac{4}{\left(x^2+1\right)^3}$`],
        correct: 2,
      },
      short: String.raw`$f(x)=4\cdot\dfrac{2x}{\left(x^2+1\right)^2}$, ולכן $F(x)=-\dfrac{4}{x^2+1}$.`,
      full: [
        String.raw`נסמן $u=x^2+1$, ואז $u'=2x$ ו-$f(x)=4\cdot\dfrac{u'}{u^2}$.`,
        String.raw`$\displaystyle\int\dfrac{u'}{u^2}\,dx=-\dfrac1u+C$, ולכן $F(x)=-\dfrac{4}{x^2+1}$.`,
        String.raw`בדיקה בגזירה: $\left(-4\left(x^2+1\right)^{-1}\right)'=4\left(x^2+1\right)^{-2}\cdot 2x=\dfrac{8x}{\left(x^2+1\right)^2}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, ציר ה-$x$ והישר $x=1$.`,
      hints: [String.raw`הגרף חותך את ציר ה-$x$ רק בראשית, ולכן השטח נמצא בין $x=0$ ל-$x=1$.`, String.raw`$S=F(1)-F(0)$, כאשר $F(x)=-\dfrac{4}{x^2+1}$.`],
      check: { kind: 'numeric', answer: 2, verify: `integrate('${F10}', 0, 1)` },
      short: String.raw`$S=\Big[-\dfrac{4}{x^2+1}\Big]_0^1=-2-(-4)=2$.`,
      full: [
        String.raw`$f(x)=0$ רק כאשר $x=0$, ובתחום $0<x\le 1$ הפונקציה חיובית.`,
        String.raw`$S=\displaystyle\int_0^1 f(x)\,dx=\Big[-\dfrac{4}{x^2+1}\Big]_0^1=-\dfrac42-\left(-\dfrac41\right)=-2+4=2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח הכולל המוגבל על ידי גרף הפונקציה, ציר ה-$x$ והישרים $x=-3$ ו-$x=3$.`,
      hints: [
        String.raw`בתחום $x<0$ הפונקציה שלילית, ולכן צריך לחשב כל חלק בנפרד.`,
        String.raw`$f(-x)=-f(x)$: הגרף סימטרי ביחס לראשית, ולכן שני החלקים שווים בשטחם.`,
        String.raw`$S=2\displaystyle\int_0^3 f(x)\,dx$.`,
      ],
      check: { kind: 'numeric', answer: 7.2, verify: `integrate('${F10}', 0, 3)-integrate('${F10}', -3, 0)` },
      short: String.raw`$S=2\Big[-\dfrac{4}{x^2+1}\Big]_0^3=2\left(4-0.4\right)=7.2$ (האינטגרל מ-$-3$ עד $3$ עצמו שווה ל-$0$).`,
      full: [
        String.raw`בתחום $0<x\le 3$ הפונקציה חיובית: $S_1=\displaystyle\int_0^3 f(x)\,dx=\Big[-\dfrac{4}{x^2+1}\Big]_0^3=-\dfrac{4}{10}+4=3.6$.`,
        String.raw`בתחום $-3\le x<0$ הפונקציה שלילית: $\displaystyle\int_{-3}^0 f(x)\,dx=-4-\left(-\dfrac{4}{10}\right)=-3.6$, ולכן $S_2=3.6$.`,
        String.raw`$S=S_1+S_2=7.2$.`,
        String.raw`שימו לב: $\displaystyle\int_{-3}^{3} f(x)\,dx=0$, כי החלקים מתקזזים. שטח תמיד מחשבים לכל חלק בנפרד.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`השטח המוגבל על ידי גרף הפונקציה, ציר ה-$x$ והישר $x=a$ ($a>0$) שווה ל-$3.2$. מצאו את $a$.`,
      hints: [String.raw`בטאו את השטח בעזרת $a$: $S=F(a)-F(0)$.`, String.raw`$4-\dfrac{4}{a^2+1}=3.2$.`],
      check: { kind: 'numeric', answer: 2, verify: "root('(-4/(x^2+1))-(-4/(0^2+1))-3.2', 0, 10)" },
      short: String.raw`$4-\dfrac{4}{a^2+1}=3.2\Rightarrow a^2+1=5\Rightarrow a=2$.`,
      full: [
        String.raw`$S=\displaystyle\int_0^a f(x)\,dx=\Big[-\dfrac{4}{x^2+1}\Big]_0^a=4-\dfrac{4}{a^2+1}$.`,
        String.raw`$4-\dfrac{4}{a^2+1}=3.2$, ולכן $\dfrac{4}{a^2+1}=0.8$ ו-$a^2+1=5$.`,
        String.raw`$a^2=4$, ומכיוון ש-$a>0$ מתקבל $a=2$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הסבירו מדוע לכל $b>0$, השטח המוגבל על ידי גרף הפונקציה, ציר ה-$x$ והישר $x=b$ קטן מ-$4$.`,
      hints: [String.raw`היעזרו בביטוי לשטח שמצאתם בסעיף ד.`, String.raw`$S=4-\dfrac{4}{b^2+1}$. מה הסימן של השבר?`],
      check: { kind: 'self' },
      short: String.raw`$S=4-\dfrac{4}{b^2+1}$, והשבר $\dfrac{4}{b^2+1}$ חיובי לכל $b$, ולכן $S<4$.`,
      full: [
        String.raw`כמו בסעיף ד, השטח הוא $S=4-\dfrac{4}{b^2+1}$.`,
        String.raw`לכל $b$ מתקיים $b^2+1>0$, ולכן $\dfrac{4}{b^2+1}>0$.`,
        String.raw`מחסירים מ-$4$ מספר חיובי, ולכן $S<4$. ככל ש-$b$ גדל, השטח מתקרב ל-$4$ אבל לא מגיע אליו.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'caa-11',
  level: 3,
  topicId: T,
  subtopicIds: ['int-antiderivative-point', 'int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הנגזרת של פונקציה $f(x)$: $f'(x)=12x-6x^2$. גרף הפונקציה $f(x)$ משיק לציר ה-$x$ בנקודת המינימום שלו. בשרטוט מוצג קטע קצר מגרף הנגזרת.`,
  diagram: { kind: 'plot', xRange: [-1, 3.5], yRange: [-8, 8], functions: [{ expr: '12*x-6*x^2', label: "f'", domain: [0.5, 1.5] }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1.5, 3.5],
    yRange: [-2, 10],
    functions: [
      { expr: '6*x^2-2*x^3', label: 'f', domain: [-1.1, 3.2] },
      { expr: '8', label: 'y=8', dashed: true },
    ],
    shade: [
      { between: '6*x^2-2*x^3', from: 0, to: 3 },
      { between: ['8', '6*x^2-2*x^3'], from: -1, to: 2 },
    ],
    points: [
      { x: 2, y: 8, label: 'max' },
      { x: 0, y: 0, label: 'min' },
      { x: -1, y: 8 },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המקסימום של $f(x)$.`,
      hints: [String.raw`נקודות הקיצון של $f$ נמצאות היכן ש-$f'(x)=0$.`, String.raw`$6x(2-x)=0$. בדקו באיזו נקודה הנגזרת עוברת מחיובית לשלילית.`],
      check: { kind: 'numeric', answer: 2, verify: "root('12*x-6*x^2', 1, 3)" },
      short: String.raw`$f'(x)=6x(2-x)=0$ ב-$x=0$ וב-$x=2$. ב-$x=2$ הנגזרת עוברת מחיובית לשלילית: מקסימום.`,
      full: [
        String.raw`$f'(x)=12x-6x^2=6x(2-x)=0$, ולכן $x=0$ או $x=2$.`,
        String.raw`סימן הנגזרת: עבור $x<0$ שלילית, עבור $0<x<2$ חיובית, עבור $x>2$ שלילית.`,
        String.raw`לכן ב-$x=0$ יש מינימום וב-$x=2$ יש מקסימום.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $f(x)$, וחשבו את ערך הפונקציה בנקודת המקסימום.`,
      hints: [
        String.raw`$f(x)=\displaystyle\int\left(12x-6x^2\right)dx=6x^2-2x^3+C$.`,
        String.raw`הגרף משיק לציר ה-$x$ בנקודת המינימום, כלומר $f(0)=0$.`,
      ],
      check: { kind: 'numeric', answer: 8, verify: "0+integrate('12*x-6*x^2', 0, 2)" },
      short: String.raw`$f(x)=6x^2-2x^3+C$, ומ-$f(0)=0$ מתקבל $C=0$. $f(2)=24-16=8$.`,
      full: [
        String.raw`$f(x)=\displaystyle\int\left(12x-6x^2\right)dx=6x^2-2x^3+C$.`,
        String.raw`נקודת המינימום היא ב-$x=0$, והגרף משיק שם לציר ה-$x$, ולכן $f(0)=0$. מכאן $C=0$.`,
        String.raw`$f(x)=6x^2-2x^3$, ו-$f(2)=6\cdot 4-2\cdot 8=8$. נקודת המקסימום היא $(2,8)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה $f(x)$ וציר ה-$x$.`,
      hints: [String.raw`מצאו את נקודות החיתוך עם ציר ה-$x$: $6x^2-2x^3=2x^2(3-x)=0$.`, String.raw`$S=\displaystyle\int_0^3\left(6x^2-2x^3\right)dx$.`],
      check: { kind: 'numeric', answer: 13.5, verify: "integrate('6*x^2-2*x^3', 0, root('6*x^2-2*x^3', 2.5, 4))" },
      short: String.raw`$S=\displaystyle\int_0^3\left(6x^2-2x^3\right)dx=\Big[2x^3-\dfrac{x^4}{2}\Big]_0^3=54-40.5=13.5$.`,
      full: [
        String.raw`$6x^2-2x^3=2x^2(3-x)=0$, ולכן $x=0$ או $x=3$. בתחום $0<x<3$ הפונקציה חיובית.`,
        String.raw`$S=\displaystyle\int_0^3\left(6x^2-2x^3\right)dx=\Big[2x^3-\dfrac{x^4}{2}\Big]_0^3$.`,
        String.raw`$S=54-\dfrac{81}{2}=13.5$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`בנקודת המקסימום מעבירים משיק לגרף הפונקציה $f(x)$. חשבו את השטח המוגבל על ידי המשיק, גרף הפונקציה וציר ה-$y$ (ברביע הראשון).`,
      hints: [String.raw`בנקודת קיצון המשיק מקביל לציר ה-$x$. מה המשוואה שלו?`, String.raw`המשיק הוא $y=8$, והשטח נמצא בין $x=0$ ל-$x=2$: $S=\displaystyle\int_0^2\left(8-6x^2+2x^3\right)dx$.`],
      check: { kind: 'numeric', answer: 8, verify: "integrate('(6*2^2-2*2^3)-(6*x^2-2*x^3)', 0, 2)" },
      short: String.raw`המשיק הוא $y=8$, ו-$S=\displaystyle\int_0^2\left(8-6x^2+2x^3\right)dx=\Big[8x-2x^3+\dfrac{x^4}{2}\Big]_0^2=8$.`,
      full: [
        String.raw`בנקודת המקסימום $(2,8)$ שיפוע המשיק הוא $0$, ולכן המשיק הוא הישר $y=8$.`,
        String.raw`בתחום $0\le x\le 2$ המשיק נמצא מעל הגרף, ולכן $S=\displaystyle\int_0^2\left(8-\left(6x^2-2x^3\right)\right)dx=\Big[8x-2x^3+\dfrac{x^4}{2}\Big]_0^2$.`,
        String.raw`$S=16-16+8=8$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`המשיק מסעיף ד חותך את גרף הפונקציה בנקודה נוספת. חשבו את השטח המוגבל בין המשיק לגרף הפונקציה (בין נקודת החיתוך לנקודת ההשקה).`,
      hints: [
        String.raw`פתרו $6x^2-2x^3=8$, כלומר $x^3-3x^2+4=0$. הפתרון $x=2$ ידוע (נקודת ההשקה).`,
        String.raw`$x^3-3x^2+4=(x-2)^2(x+1)$, ולכן נקודת החיתוך הנוספת היא ב-$x=-1$.`,
        String.raw`$S=\displaystyle\int_{-1}^{2}\left(8-6x^2+2x^3\right)dx$.`,
      ],
      check: { kind: 'numeric', answer: 13.5, verify: "integrate('8-(6*x^2-2*x^3)', root('8-(6*x^2-2*x^3)', -3, 0), 2)" },
      short: String.raw`החיתוך הנוסף ב-$x=-1$, ו-$S=\Big[8x-2x^3+\dfrac{x^4}{2}\Big]_{-1}^{2}=8-(-5.5)=13.5$.`,
      full: [
        String.raw`$6x^2-2x^3=8$. מחלקים ב-$-2$ ומסדרים: $x^3-3x^2+4=0$.`,
        String.raw`$x=2$ הוא פתרון, ולכן $x^3-3x^2+4=(x-2)(x^2-x-2)=(x-2)^2(x+1)$. נקודת החיתוך הנוספת היא ב-$x=-1$.`,
        String.raw`בתחום $-1<x<2$ המשיק נמצא מעל הגרף (למשל $f(0)=0<8$), ולכן $S=\displaystyle\int_{-1}^{2}\left(8-6x^2+2x^3\right)dx=\Big[8x-2x^3+\dfrac{x^4}{2}\Big]_{-1}^{2}$.`,
        String.raw`בגבול העליון: $16-16+8=8$. בגבול התחתון: $-8+2+\dfrac12=-5.5$.`,
        String.raw`$S=8-(-5.5)=13.5$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'caa-12',
  level: 3,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{8}{x^2}$ בתחום $x>0$. הנקודה $A(2,2)$ נמצאת על גרף הפונקציה (ראו שרטוט). השטח המוגבל על ידי גרף הפונקציה, ציר ה-$x$ והישרים $x=1$ ו-$x=a$ ($a>1$) שווה ל-$6$.`,
  diagram: {
    kind: 'plot',
    xRange: [0, 5.5],
    yRange: [-0.5, 9],
    functions: [{ expr: '8/x^2', label: 'f', domain: [0.95, 5.5] }],
    points: [
      { x: 2, y: 2, label: 'A' },
      { x: 1, y: 0, label: '1' },
    ],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [0, 5.5],
    yRange: [-0.5, 9],
    functions: [
      { expr: '8/x^2', label: 'f', domain: [0.95, 5.5] },
      { expr: '-2*x+6', domain: [1.2, 3.2], dashed: true },
    ],
    shade: [
      { between: ['8/x^2', '-2*x+6'], from: 2, to: 3 },
      { between: '8/x^2', from: 3, to: 4 },
    ],
    points: [
      { x: 2, y: 2, label: 'A' },
      { x: 3, y: 0, label: '3' },
      { x: 4, y: 0, label: '4' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`כתבו $f(x)=8x^{-2}$ ומצאו פונקציה קדומה.`, String.raw`$\displaystyle\int_1^a\dfrac{8}{x^2}\,dx=\Big[-\dfrac8x\Big]_1^a=8-\dfrac8a$. השוו ל-$6$.`],
      check: { kind: 'numeric', answer: 4, verify: "root('(-8/x)-(-8/1)-6', 1, 20)" },
      short: String.raw`$\Big[-\dfrac8x\Big]_1^a=8-\dfrac8a=6$, ולכן $\dfrac8a=2$ ו-$a=4$.`,
      full: [
        String.raw`$\displaystyle\int 8x^{-2}\,dx=\dfrac{8x^{-1}}{-1}+C=-\dfrac8x+C$.`,
        String.raw`הפונקציה חיובית, ולכן $S=\displaystyle\int_1^a\dfrac{8}{x^2}\,dx=\Big[-\dfrac8x\Big]_1^a=-\dfrac8a+8$.`,
        String.raw`$8-\dfrac8a=6$, ולכן $\dfrac8a=2$ ו-$a=4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הישר $x=k$ מחלק את השטח הנתון (בין $x=1$ ל-$x=a$) לשני שטחים שווים. מצאו את $k$.`,
      hints: [String.raw`כל אחד משני החלקים שווה ל-$3$.`, String.raw`$\displaystyle\int_1^k\dfrac{8}{x^2}\,dx=8-\dfrac8k=3$.`],
      check: { kind: 'numeric', answer: 1.6, verify: "root('(-8/x)-(-8/1)-6/2', 1, 4)" },
      short: String.raw`$8-\dfrac8k=3\Rightarrow\dfrac8k=5\Rightarrow k=1.6$.`,
      full: [
        String.raw`השטח הכולל הוא $6$, ולכן השטח שבין $x=1$ ל-$x=k$ שווה ל-$3$.`,
        String.raw`$\displaystyle\int_1^k\dfrac{8}{x^2}\,dx=\Big[-\dfrac8x\Big]_1^k=8-\dfrac8k=3$.`,
        String.raw`$\dfrac8k=5$, ולכן $k=\dfrac85=1.6$. שימו לב ש-$k$ אינו אמצע הקטע: הפונקציה יורדת, ולכן רוב השטח נמצא קרוב ל-$x=1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`בנקודה $A$ מעבירים משיק לגרף הפונקציה. מצאו את שיעור ה-$x$ של נקודת החיתוך של המשיק עם ציר ה-$x$.`,
      hints: [String.raw`$f'(x)=-\dfrac{16}{x^3}$. חשבו את $f'(2)$.`, String.raw`המשיק: $y-2=-2(x-2)$. הציבו $y=0$.`],
      check: { kind: 'numeric', answer: 3, verify: "2-(8/2^2)/deriv('8/x^2', 2)" },
      short: String.raw`$f'(2)=-2$, המשיק הוא $y=-2x+6$, והוא חותך את ציר ה-$x$ ב-$x=3$.`,
      full: [
        String.raw`$f(x)=8x^{-2}$, ולכן $f'(x)=-16x^{-3}=-\dfrac{16}{x^3}$ ו-$f'(2)=-\dfrac{16}{8}=-2$.`,
        String.raw`משוואת המשיק: $y-2=-2(x-2)$, כלומר $y=-2x+6$.`,
        String.raw`$0=-2x+6$, ולכן $x=3$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המוגבל על ידי גרף הפונקציה, המשיק, ציר ה-$x$ והישר $x=a$.`,
      hints: [
        String.raw`גרף הפונקציה נמצא מעל המשיק. השטח נמצא מימין לנקודה $A$: עד $x=3$ הוא מוגבל מלמטה על ידי המשיק, ומשם עד $x=4$ על ידי ציר ה-$x$.`,
        String.raw`אפשר לחשב את כל השטח שמתחת לגרף בין $x=2$ ל-$x=4$, ולהחסיר את המשולש שמתחת למשיק.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: "integrate('8/x^2', 2, 4)-integrate('-2*x+6', 2, 3)" },
      short: String.raw`$S=\displaystyle\int_2^4\dfrac{8}{x^2}\,dx-\dfrac{1\cdot 2}{2}=2-1=1$.`,
      full: [
        String.raw`השטח מתחת לגרף הפונקציה בין $x=2$ ל-$x=4$: $\displaystyle\int_2^4\dfrac{8}{x^2}\,dx=\Big[-\dfrac8x\Big]_2^4=-2+4=2$.`,
        String.raw`מתחת למשיק, בין $x=2$ ל-$x=3$, יש משולש ישר-זווית שבסיסו $1$ וגובהו $2$: שטחו $1$.`,
        String.raw`$S=2-1=1$.`,
        String.raw`אותה תוצאה בפיצול: $\displaystyle\int_2^3\left(\dfrac{8}{x^2}+2x-6\right)dx+\int_3^4\dfrac{8}{x^2}\,dx=\dfrac13+\dfrac23=1$.`,
      ],
    },
  ],
};

export const calcAreasAdvanced: ExerciseSet = {
  id: 'calc-areas-advanced',
  questionnaire: '35581',
  title: 'חישוב שטחים: מתקדם',
  topicIds: ['integral-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
