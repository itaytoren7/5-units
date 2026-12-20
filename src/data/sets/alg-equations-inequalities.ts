import type { Exercise, ExerciseSet } from './types';

/**
 * סט: משוואות ואי-שוויונות (שאלון 35581, אלגברה).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות מדורגות בסגנון בגרות.
 * כל התשובות המספריות מחושבות מחדש בבדיקה הגנרית (sets.test.ts) מתוך `verify`.
 */

const T = 'algebra';

const e1: Exercise = {
  id: 'aei-1',
  level: 1,
  topicId: T,
  subtopicIds: ['alg-factor'],
  intro: String.raw`שטחו של מלבן הוא $x^2+3x-10$, ואורך אחת מצלעותיו הוא $x-2$ (נתון $x>2$). ראו שרטוט.`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [7, 0], C: [7, 3], D: [0, 3] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'D', label: 'x − 2' }],
    labels: [{ at: [3.5, 1.5], text: 'S = x² + 3x − 10' }],
    hideNames: ['A', 'B', 'C', 'D'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $x$ את אורך הצלע השנייה של המלבן.`,
      hints: [
        String.raw`שטח מלבן הוא מכפלת הצלעות, ולכן הצלע השנייה היא $\dfrac{x^2+3x-10}{x-2}$.`,
        String.raw`פרקו את הטרינום $x^2+3x-10$ לגורמים: חפשו שני מספרים שמכפלתם $-10$ וסכומם $3$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$x-5$`, String.raw`$x+8$`, String.raw`$x+5$`, String.raw`$x+3$`], correct: 2 },
      short: String.raw`$x^2+3x-10=(x-2)(x+5)$, ולכן הצלע השנייה היא $x+5$.`,
      full: [
        String.raw`הצלע השנייה היא $\dfrac{x^2+3x-10}{x-2}$.`,
        String.raw`פירוק הטרינום: שני מספרים שמכפלתם $-10$ וסכומם $3$ הם $5$ ו-$-2$, ולכן $x^2+3x-10=(x-2)(x+5)$.`,
        String.raw`מכיוון ש-$x>2$, מותר לצמצם ב-$x-2$: $\dfrac{(x-2)(x+5)}{x-2}=x+5$.`,
        String.raw`בדיקה: $(x-2)(x+5)=x^2+5x-2x-10=x^2+3x-10$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'aei-2',
  level: 1,
  topicId: T,
  subtopicIds: ['alg-inequalities'],
  intro: String.raw`נתון האי-שוויון $x^2-2x-8<0$. בשרטוט מוצג קטע קצר מגרף הפונקציה $y=x^2-2x-8$.`,
  diagram: {
    kind: 'plot',
    xRange: [-6, 8],
    yRange: [-11, 6],
    functions: [{ expr: 'x^2-2*x-8', domain: [0.1, 1.9] }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-6, 8],
    yRange: [-11, 6],
    functions: [{ expr: 'x^2-2*x-8', domain: [-2.8, 4.8] }],
    points: [{ x: -2, y: 0, label: '-2' }, { x: 4, y: 0, label: '4' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`פתרו את האי-שוויון.`,
      hints: [
        String.raw`פתרו תחילה את המשוואה $x^2-2x-8=0$.`,
        String.raw`הפרבולה "מחייכת" (המקדם של $x^2$ חיובי). היכן היא נמצאת מתחת לציר $x$: בין השורשים או מחוצה להם?`,
      ],
      check: { kind: 'choice', options: [String.raw`$x<-2$ או $x>4$`, String.raw`$-2<x<4$`, String.raw`$-4<x<2$`, String.raw`$x<4$`], correct: 1 },
      short: String.raw`השורשים הם $-2$ ו-$4$, והפרבולה מחייכת, ולכן היא שלילית בין השורשים: $-2<x<4$.`,
      full: [
        String.raw`פותרים $x^2-2x-8=0$: $(x-4)(x+2)=0$, כלומר $x=4$ או $x=-2$.`,
        String.raw`המקדם של $x^2$ חיובי, ולכן הפרבולה מחייכת: היא מתחת לציר $x$ בין השורשים ומעליו מחוצה להם.`,
        String.raw`האי-שוויון דורש ערכים שליליים, ולכן הפתרון הוא $-2<x<4$.`,
        String.raw`בדיקה: עבור $x=0$ מתקבל $-8<0$, נכון.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'aei-3',
  level: 1,
  topicId: T,
  subtopicIds: ['alg-absolute-equations'],
  intro: String.raw`נתונה המשוואה $|3x-4|=8$. בשרטוט מוצגים קטע קצר מגרף הפונקציה $y=|3x-4|$ והישר $y=8$.`,
  diagram: {
    kind: 'plot',
    xRange: [-4, 6],
    yRange: [-1, 10],
    functions: [{ expr: 'abs(3*x-4)', domain: [0.6, 2.1] }, { expr: '8', dashed: true }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 6],
    yRange: [-1, 10],
    functions: [{ expr: 'abs(3*x-4)', domain: [-1.9, 4.6] }, { expr: '8', dashed: true }],
    points: [{ x: -1.3333, y: 8, label: '-4/3' }, { x: 4, y: 8, label: '4' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`פתרו את המשוואה, וכתבו את **סכום** הפתרונות.`,
      hints: [
        String.raw`אם $|A|=8$ אז $A=8$ או $A=-8$.`,
        String.raw`פתרו את שתי המשוואות $3x-4=8$ ו-$3x-4=-8$, וחברו את הפתרונות.`,
      ],
      check: { kind: 'numeric', answer: 2.66666666667, verify: '(4+8)/3 + (4-8)/3' },
      short: String.raw`$3x-4=\pm 8$, ולכן $x=4$ או $x=-\dfrac43$. הסכום: $\dfrac83$.`,
      full: [
        String.raw`ערך מוחלט שווה ל-$8$ כאשר הביטוי שבתוכו הוא $8$ או $-8$.`,
        String.raw`מקרה ראשון: $3x-4=8$, כלומר $3x=12$ ו-$x=4$.`,
        String.raw`מקרה שני: $3x-4=-8$, כלומר $3x=-4$ ו-$x=-\dfrac43$.`,
        String.raw`סכום הפתרונות: $4+\left(-\dfrac43\right)=\dfrac83\approx 2.67$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'aei-4',
  level: 1,
  topicId: T,
  subtopicIds: ['alg-parameters'],
  intro: String.raw`נתונה המשוואה $mx-3=2x+m$ (הנעלם הוא $x$, ו-$m$ פרמטר). בשרטוט מוצגים הישרים $y=mx-3$ ו-$y=2x+m$ עבור $m=1$.`,
  diagram: {
    kind: 'plot',
    xRange: [-7, 4],
    yRange: [-11, 7],
    functions: [{ expr: 'x-3', label: 'y = mx − 3' }, { expr: '2*x+1', label: 'y = 2x + m' }],
    labels: [{ at: [2.4, 6.2], text: 'm = 1' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-7, 4],
    yRange: [-11, 7],
    functions: [{ expr: '2*x-3', label: 'y = 2x − 3' }, { expr: '2*x+2', label: 'y = 2x + 2' }],
    labels: [{ at: [2.4, 6.2], text: 'm = 2' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`עבור איזה ערך של $m$ אין למשוואה פתרון?`,
      hints: [
        String.raw`העבירו את כל האיברים עם $x$ לאגף אחד והוציאו גורם משותף: $(\ldots)\cdot x=\ldots$`,
        String.raw`למשוואה $a\cdot x=b$ אין פתרון כאשר $a=0$ ו-$b\neq 0$. מבחינה גרפית: שני הישרים מקבילים.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'root("x-2", -5, 5)' },
      short: String.raw`$(m-2)x=m+3$. עבור $m=2$ מתקבל $0\cdot x=5$, ולכן אין פתרון.`,
      full: [
        String.raw`מעבירים אגפים: $mx-2x=m+3$, כלומר $(m-2)x=m+3$.`,
        String.raw`אם $m\neq 2$ מחלקים ב-$m-2$ ומקבלים פתרון יחיד $x=\dfrac{m+3}{m-2}$.`,
        String.raw`אם $m=2$ מתקבל $0\cdot x=5$, שוויון שאינו מתקיים לאף $x$. לכן עבור $m=2$ אין פתרון.`,
        String.raw`משמעות גרפית: עבור $m=2$ הישרים $y=2x-3$ ו-$y=2x+2$ בעלי אותו שיפוע ואינם מתלכדים, כלומר מקבילים ואינם נחתכים.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'aei-5',
  level: 2,
  topicId: T,
  subtopicIds: ['alg-factor', 'alg-equations'],
  intro: String.raw`נתונה המשוואה $\dfrac{x}{x-2}+\dfrac{3}{x+2}=\dfrac{8}{x^2-4}$. בשרטוט מוצג קטע קצר מהגרפים של שני אגפי המשוואה.`,
  diagram: {
    kind: 'plot',
    xRange: [-1, 9],
    yRange: [-1, 5],
    functions: [
      { expr: 'x/(x-2)+3/(x+2)', domain: [3.2, 8.5] },
      { expr: '8/(x^2-4)', domain: [3.2, 8.5] },
    ],
    labels: [{ at: [6, 2.5], text: 'אגף שמאל' }, { at: [6, 0.8], text: 'אגף ימין' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההצבה של המשוואה?`,
      hints: [String.raw`מכנה אינו יכול להתאפס.`, String.raw`פרקו: $x^2-4=(x-2)(x+2)$.`],
      check: { kind: 'choice', options: [String.raw`$x\neq 2$ וגם $x\neq -2$`, String.raw`$x\neq 2$`, String.raw`$x\neq 4$`, String.raw`$x\neq 0$ וגם $x\neq 2$`], correct: 0 },
      short: String.raw`$x^2-4=(x-2)(x+2)$, ולכן $x\neq 2$ וגם $x\neq -2$.`,
      full: [
        String.raw`המכנים הם $x-2$, $x+2$ ו-$x^2-4$.`,
        String.raw`לפי נוסחת הפרש הריבועים, $x^2-4=(x-2)(x+2)$.`,
        String.raw`כל המכנים שונים מאפס כאשר $x\neq 2$ וגם $x\neq -2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מעבירים את כל האיברים לאגף שמאל ומחברים לשבר אחד. לאיזה ביטוי שווה אגף שמאל אחרי צמצום (בתחום ההצבה)?`,
      hints: [
        String.raw`המכנה המשותף הוא $(x-2)(x+2)$.`,
        String.raw`המונה: $x(x+2)+3(x-2)-8$. פתחו סוגריים, כנסו איברים ופרקו את הטרינום שמתקבל.`,
      ],
      check: { kind: 'choice', options: [String.raw`$\dfrac{x-7}{x-2}$`, String.raw`$\dfrac{x+7}{x-2}$`, String.raw`$\dfrac{x-7}{x+2}$`, String.raw`$\dfrac{x+7}{x+2}$`], correct: 3 },
      short: String.raw`$\dfrac{x^2+5x-14}{(x-2)(x+2)}=\dfrac{(x+7)(x-2)}{(x-2)(x+2)}=\dfrac{x+7}{x+2}$.`,
      full: [
        String.raw`$\dfrac{x}{x-2}+\dfrac{3}{x+2}-\dfrac{8}{(x-2)(x+2)}=\dfrac{x(x+2)+3(x-2)-8}{(x-2)(x+2)}$.`,
        String.raw`המונה: $x^2+2x+3x-6-8=x^2+5x-14$.`,
        String.raw`פירוק הטרינום: מכפלה $-14$ וסכום $5$ נותנים $7$ ו-$-2$, ולכן $x^2+5x-14=(x+7)(x-2)$.`,
        String.raw`בתחום ההצבה $x\neq 2$, ולכן מותר לצמצם: $\dfrac{(x+7)(x-2)}{(x-2)(x+2)}=\dfrac{x+7}{x+2}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`פתרו את המשוואה.`,
      hints: [
        String.raw`שבר שווה לאפס כאשר המונה שלו שווה לאפס והמכנה שונה מאפס.`,
        String.raw`אם פתרתם את המשוואה הריבועית $x^2+5x-14=0$, בדקו כל פתרון מול תחום ההצבה.`,
      ],
      check: { kind: 'numeric', answer: -7, verify: 'root("x/(x-2)+3/(x+2)-8/(x^2-4)", -10, -3)' },
      short: String.raw`$x^2+5x-14=0$ נותן $x=2$ או $x=-7$. הפתרון $x=2$ נפסל, ונשאר $x=-7$.`,
      full: [
        String.raw`לפי סעיף ב המשוואה שקולה ל-$\dfrac{x+7}{x+2}=0$ בתחום ההצבה.`,
        String.raw`המונה מתאפס כאשר $x=-7$, והמכנה שם שונה מאפס.`,
        String.raw`בדרך אחרת: $x^2+5x-14=0$ נותן $x=2$ או $x=-7$, אבל $x=2$ אינו בתחום ההצבה ולכן נפסל.`,
        String.raw`בדיקה ב-$x=-7$: אגף שמאל $\dfrac{-7}{-9}+\dfrac{3}{-5}=\dfrac{35-27}{45}=\dfrac{8}{45}$, ואגף ימין $\dfrac{8}{49-4}=\dfrac{8}{45}$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'aei-6',
  level: 2,
  topicId: T,
  subtopicIds: ['alg-equations'],
  intro: String.raw`נתונה מערכת המשוואות $\begin{cases}x-y=2\\ x^2+xy=12\end{cases}$. בשרטוט מוצגים קטעים קצרים מהגרפים של שתי המשוואות.`,
  diagram: {
    kind: 'plot',
    xRange: [-5, 5],
    yRange: [-7, 10],
    functions: [{ expr: '12/x-x', domain: [1.2, 2.3] }, { expr: 'x-2', domain: [-1, 2.3] }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-5, 5],
    yRange: [-7, 10],
    functions: [{ expr: '12/x-x', domain: [1.1, 5] }, { expr: '12/x-x', domain: [-5, -1.55] }, { expr: 'x-2' }],
    points: [{ x: 3, y: 1, label: '(3, 1)' }, { x: -2, y: -4, label: '(-2, -4)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`למערכת שני פתרונות. מצאו את ערכו של $x$ בפתרון שבו $x>0$.`,
      hints: [
        String.raw`בודדו את $y$ מהמשוואה הליניארית והציבו במשוואה השנייה.`,
        String.raw`$y=x-2$, ולכן $x^2+x(x-2)=12$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'root("x^2+x*(x-2)-12", 0, 10)' },
      short: String.raw`הצבת $y=x-2$ נותנת $x^2-x-6=0$, כלומר $x=3$ או $x=-2$. החיובי: $x=3$.`,
      full: [
        String.raw`מהמשוואה הראשונה: $y=x-2$.`,
        String.raw`מציבים בשנייה: $x^2+x(x-2)=12$, כלומר $2x^2-2x-12=0$.`,
        String.raw`מחלקים ב-$2$: $x^2-x-6=0$, ומפרקים: $(x-3)(x+2)=0$.`,
        String.raw`$x=3$ או $x=-2$. הפתרון שבו $x>0$ הוא $x=3$ (ואז $y=1$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הסכום $x+y$ בפתרון השני של המערכת.`,
      hints: [String.raw`בפתרון השני $x=-2$. מצאו את $y$ מתוך $y=x-2$.`],
      check: { kind: 'numeric', answer: -6, verify: '2*root("x^2+x*(x-2)-12", -10, 0)-2' },
      short: String.raw`$x=-2$, $y=-2-2=-4$, ולכן $x+y=-6$.`,
      full: [
        String.raw`בפתרון השני $x=-2$.`,
        String.raw`$y=x-2=-4$.`,
        String.raw`בדיקה במשוואה השנייה: $(-2)^2+(-2)(-4)=4+8=12$.`,
        String.raw`$x+y=-2+(-4)=-6$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'aei-7',
  level: 2,
  topicId: T,
  subtopicIds: ['alg-substitution'],
  intro: String.raw`נתונות שתי משוואות:

(I) $\;x^4-5x^2-36=0$

(II) $\;(x^2-2x)^2-11(x^2-2x)+24=0$

בשרטוט מוצג קטע קצר מגרף הפונקציה $y=x^4-5x^2-36$.`,
  diagram: {
    kind: 'plot',
    xRange: [-4, 4],
    yRange: [-50, 20],
    functions: [{ expr: 'x^4-5*x^2-36', domain: [-1, 1] }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 4],
    yRange: [-50, 20],
    functions: [{ expr: 'x^4-5*x^2-36', domain: [-3.2, 3.2] }],
    points: [{ x: -3, y: 0, label: '-3' }, { x: 3, y: 0, label: '3' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כמה פתרונות ממשיים יש למשוואה (I)?`,
      hints: [
        String.raw`זו משוואה דו-ריבועית. סמנו $t=x^2$ ופתרו משוואה ריבועית ב-$t$.`,
        String.raw`זכרו ש-$t=x^2\ge 0$: ערך שלילי של $t$ אינו נותן פתרונות.`,
      ],
      check: { kind: 'choice', options: [String.raw`$4$`, String.raw`$0$`, String.raw`$3$`, String.raw`$2$`], correct: 3 },
      short: String.raw`$t^2-5t-36=0$ נותן $t=9$ או $t=-4$. רק $t=9$ מתאים, ולכן $x=\pm 3$: שני פתרונות.`,
      full: [
        String.raw`מסמנים $t=x^2$ (ולכן $t\ge 0$). המשוואה: $t^2-5t-36=0$.`,
        String.raw`$(t-9)(t+4)=0$, כלומר $t=9$ או $t=-4$.`,
        String.raw`$t=-4$ נפסל, כי $x^2$ אינו שלילי.`,
        String.raw`$x^2=9$ נותן $x=3$ או $x=-3$. למשוואה שני פתרונות.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`במשוואה (II) מסמנים $t=x^2-2x$. מצאו את הערך **הגדול** מבין שני ערכי $t$ המתקבלים.`,
      hints: [String.raw`אחרי ההצבה מתקבלת המשוואה $t^2-11t+24=0$.`, String.raw`חפשו שני מספרים שמכפלתם $24$ וסכומם $11$.`],
      check: { kind: 'numeric', answer: 8, verify: '(11+sqrt(11^2-4*24))/2' },
      short: String.raw`$t^2-11t+24=(t-3)(t-8)=0$, ולכן $t=3$ או $t=8$. הגדול: $8$.`,
      full: [
        String.raw`מציבים $t=x^2-2x$: $t^2-11t+24=0$.`,
        String.raw`$t_{1,2}=\dfrac{11\pm\sqrt{121-96}}{2}=\dfrac{11\pm 5}{2}$.`,
        String.raw`$t=8$ או $t=3$. הערך הגדול הוא $8$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הפתרון **הגדול ביותר** של משוואה (II).`,
      hints: [
        String.raw`חזרו מ-$t$ אל $x$: לכל ערך של $t$ פתרו $x^2-2x=t$.`,
        String.raw`יש לפתור שתי משוואות ריבועיות: $x^2-2x-3=0$ ו-$x^2-2x-8=0$.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: 'root("(x^2-2*x)^2-11*(x^2-2*x)+24", 3.5, 5)' },
      short: String.raw`$x^2-2x=3$ נותן $x=3,-1$; $x^2-2x=8$ נותן $x=4,-2$. הגדול ביותר: $4$.`,
      full: [
        String.raw`עבור $t=3$: $x^2-2x-3=0$, כלומר $(x-3)(x+1)=0$ ו-$x=3$ או $x=-1$.`,
        String.raw`עבור $t=8$: $x^2-2x-8=0$, כלומר $(x-4)(x+2)=0$ ו-$x=4$ או $x=-2$.`,
        String.raw`למשוואה ארבעה פתרונות: $-2,\,-1,\,3,\,4$.`,
        String.raw`הפתרון הגדול ביותר הוא $x=4$. בדיקה: $x^2-2x=8$, ו-$64-88+24=0$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'aei-8',
  level: 2,
  topicId: T,
  subtopicIds: ['alg-parameter-note', 'alg-inequalities'],
  intro: String.raw`נתונה המשוואה $x^2+mx+m+3=0$ (הנעלם הוא $x$, ו-$m$ פרמטר). בשרטוט מוצג גרף הפונקציה $y=x^2+mx+m+3$ עבור $m=0$.`,
  diagram: {
    kind: 'plot',
    xRange: [-5, 5],
    yRange: [-3, 12],
    functions: [{ expr: 'x^2+3', domain: [-3, 3] }],
    labels: [{ at: [3.6, 11], text: 'm = 0' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-8, 4],
    yRange: [-3, 12],
    functions: [{ expr: 'x^2+6*x+9', domain: [-6.4, 0.4] }],
    points: [{ x: -3, y: 0, label: '-3' }],
    labels: [{ at: [2.6, 11], text: 'm = 6' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הערך **החיובי** של $m$ שעבורו יש למשוואה פתרון יחיד.`,
      hints: [
        String.raw`למשוואה ריבועית יש פתרון יחיד כאשר $\Delta=0$.`,
        String.raw`$\Delta=m^2-4(m+3)$. פתרו $\Delta=0$ ובחרו את הערך החיובי.`,
      ],
      check: { kind: 'numeric', answer: 6, verify: 'root("x^2-4*(x+3)", 0, 20)' },
      short: String.raw`$\Delta=m^2-4m-12=(m-6)(m+2)=0$, ולכן $m=6$ או $m=-2$. החיובי: $m=6$.`,
      full: [
        String.raw`במשוואה $a=1$, $b=m$, $c=m+3$.`,
        String.raw`$\Delta=b^2-4ac=m^2-4(m+3)=m^2-4m-12$.`,
        String.raw`פתרון יחיד כאשר $\Delta=0$: $(m-6)(m+2)=0$, כלומר $m=6$ או $m=-2$.`,
        String.raw`הערך החיובי הוא $m=6$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`עבור אילו ערכי $m$ יש למשוואה שני פתרונות שונים?`,
      hints: [
        String.raw`שני פתרונות שונים כאשר $\Delta>0$.`,
        String.raw`פתרו את האי-שוויון הריבועי $m^2-4m-12>0$: פרבולה מחייכת (במשתנה $m$) חיובית מחוץ לשורשים.`,
      ],
      check: { kind: 'choice', options: [String.raw`$-2<m<6$`, String.raw`$m>6$`, String.raw`$m<-2$ או $m>6$`, String.raw`$m<-6$ או $m>2$`], correct: 2 },
      short: String.raw`$\Delta=(m-6)(m+2)>0$ מחוץ לשורשים: $m<-2$ או $m>6$.`,
      full: [
        String.raw`דורשים $\Delta>0$, כלומר $m^2-4m-12>0$.`,
        String.raw`שורשי הביטוי הם $m=-2$ ו-$m=6$ (מסעיף א).`,
        String.raw`המקדם של $m^2$ חיובי, ולכן הביטוי חיובי מחוץ לשורשים.`,
        String.raw`התשובה: $m<-2$ או $m>6$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור הערך של $m$ שמצאתם בסעיף א, מצאו את פתרון המשוואה.`,
      hints: [String.raw`הציבו $m=6$ במשוואה.`, String.raw`מתקבל ריבוע שלם: $x^2+6x+9=(x+3)^2$.`],
      check: { kind: 'numeric', answer: -3, verify: '-root("x^2-4*(x+3)", 0, 20)/2' },
      short: String.raw`$x^2+6x+9=(x+3)^2=0$, ולכן $x=-3$.`,
      full: [
        String.raw`מציבים $m=6$: $x^2+6x+9=0$.`,
        String.raw`לפי נוסחת הכפל המקוצר: $(x+3)^2=0$.`,
        String.raw`הפתרון היחיד: $x=-3$ (זהו גם $x=-\dfrac{b}{2a}=-\dfrac{6}{2}$).`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'aei-9',
  level: 3,
  topicId: T,
  subtopicIds: ['alg-rational-inequalities', 'alg-equations', 'alg-factor'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{x^2-9}{x^2-4x}$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: {
    kind: 'plot',
    xRange: [-6, 10],
    yRange: [-6, 8],
    functions: [{ expr: '(x^2-9)/(x^2-4*x)', domain: [5.2, 9.5] }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-6, 10],
    yRange: [-6, 8],
    functions: [
      { expr: '(x^2-9)/(x^2-4*x)', domain: [-6, -0.35] },
      { expr: '(x^2-9)/(x^2-4*x)', domain: [0.32, 3.75] },
      { expr: '(x^2-9)/(x^2-4*x)', domain: [4.3, 10] },
    ],
    asymptotes: [{ x: 0 }, { x: 4 }, { y: 1 }],
    points: [{ x: -3, y: 0, label: '-3' }, { x: 3, y: 0, label: '3' }, { x: 2.25, y: 1 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של $f(x)$?`,
      hints: [String.raw`המכנה אינו יכול להתאפס.`, String.raw`הוציאו גורם משותף במכנה: $x^2-4x=x(x-4)$.`],
      check: { kind: 'choice', options: [String.raw`$x\neq 4$`, String.raw`$x\neq 3$ וגם $x\neq -3$`, String.raw`$x\neq 0$`, String.raw`$x\neq 0$ וגם $x\neq 4$`], correct: 3 },
      short: String.raw`$x^2-4x=x(x-4)\neq 0$, ולכן $x\neq 0$ וגם $x\neq 4$.`,
      full: [
        String.raw`המכנה: $x^2-4x=x(x-4)$.`,
        String.raw`הוא מתאפס כאשר $x=0$ או $x=4$.`,
        String.raw`תחום ההגדרה: $x\neq 0$ וגם $x\neq 4$. (הערכים $x=\pm 3$ מאפסים את המונה, וזה מותר.)`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`פתרו את המשוואה $f(x)=1$.`,
      hints: [
        String.raw`כפלו את שני האגפים במכנה (בתחום ההגדרה הוא שונה מאפס).`,
        String.raw`$x^2-9=x^2-4x$. האיבר $x^2$ מתבטל ונשארת משוואה ממעלה ראשונה.`,
      ],
      check: { kind: 'numeric', answer: 2.25, verify: 'root("(x^2-9)/(x^2-4*x)-1", 1, 3.5)' },
      short: String.raw`$x^2-9=x^2-4x$, ולכן $4x=9$ ו-$x=\dfrac94$.`,
      full: [
        String.raw`$\dfrac{x^2-9}{x^2-4x}=1$. כופלים במכנה: $x^2-9=x^2-4x$.`,
        String.raw`$-9=-4x$, כלומר $x=\dfrac94=2.25$.`,
        String.raw`הפתרון בתחום ההגדרה ($x\neq 0,4$), ולכן הוא מתקבל.`,
        String.raw`בדיקה: מונה $\dfrac{81}{16}-9=-\dfrac{63}{16}$, מכנה $\dfrac{81}{16}-9=-\dfrac{63}{16}$, והמנה $1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור אילו ערכי $x$ מתקיים $f(x)\ge 0$?`,
      hints: [
        String.raw`פרקו מונה ומכנה: $f(x)=\dfrac{(x-3)(x+3)}{x(x-4)}$.`,
        String.raw`סמנו על ציר המספרים את הנקודות $-3,\,0,\,3,\,4$ ובדקו את סימן המנה בכל אחד מחמשת התחומים.`,
        String.raw`שימו לב לקצוות: נקודות שמאפסות את המונה נכללות, ונקודות שמאפסות את המכנה אינן נכללות.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$-3\le x<0$ או $3\le x<4$`,
          String.raw`$x\le -3$ או $0<x\le 3$ או $x>4$`,
          String.raw`$x\le -3$ או $0\le x\le 3$ או $x\ge 4$`,
          String.raw`$x\le -3$ או $x\ge 3$`,
        ],
        correct: 1,
      },
      short: String.raw`טבלת סימנים סביב $-3,0,3,4$: $x\le -3$ או $0<x\le 3$ או $x>4$.`,
      full: [
        String.raw`$f(x)=\dfrac{(x-3)(x+3)}{x(x-4)}$. הנקודות שבהן מונה או מכנה מתאפסים: $-3,\,0,\,3,\,4$.`,
        String.raw`בודקים סימן בכל תחום: $x=-4$: $\dfrac{7}{32}>0$. $x=-1$: $\dfrac{-8}{5}<0$. $x=1$: $\dfrac{-8}{-3}>0$. $x=3.5$: $\dfrac{3.25}{-1.75}<0$. $x=5$: $\dfrac{16}{5}>0$.`,
        String.raw`$f$ חיובית בתחומים $x<-3$, $0<x<3$, $x>4$.`,
        String.raw`$f(x)=0$ ב-$x=\pm 3$, ולכן נקודות אלה נכללות. $x=0$ ו-$x=4$ אינן בתחום ההגדרה ואינן נכללות.`,
        String.raw`התשובה: $x\le -3$ או $0<x\le 3$ או $x>4$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`נתונה הפונקציה $g(x)=\sqrt{f(x)}$. כמה מספרים שלמים בתחום $-5\le x\le 5$ שייכים לתחום ההגדרה של $g(x)$?`,
      hints: [
        String.raw`שורש ריבועי מוגדר רק כאשר הביטוי שבתוכו אינו שלילי, כלומר נדרש $f(x)\ge 0$.`,
        String.raw`השתמשו בתשובה לסעיף ג וספרו את השלמים בכל אחד משלושת התחומים, בין $-5$ ל-$5$.`,
      ],
      check: { kind: 'numeric', answer: 7, verify: 'sum(map([-5,-4,-3,-2,-1,1,2,3,5], f(n) = ((n^2-9)/(n^2-4*n) >= 0) ? 1 : 0))' },
      short: String.raw`תחום ההגדרה של $g$ הוא פתרון סעיף ג. השלמים: $-5,-4,-3,1,2,3,5$, סך הכול $7$.`,
      full: [
        String.raw`$g(x)$ מוגדרת כאשר $f(x)$ מוגדרת וגם $f(x)\ge 0$, כלומר $x\le -3$ או $0<x\le 3$ או $x>4$.`,
        String.raw`שלמים בתחום $-5\le x\le -3$: $-5,-4,-3$ (שלושה).`,
        String.raw`שלמים בתחום $0<x\le 3$: $1,2,3$ (שלושה).`,
        String.raw`שלמים בתחום $4<x\le 5$: $5$ (אחד). שימו לב ש-$0$ ו-$4$ אינם נכללים.`,
        String.raw`סך הכול $3+3+1=7$ מספרים שלמים.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'aei-10',
  level: 3,
  topicId: T,
  subtopicIds: ['alg-absolute-equations', 'alg-absolute-inequalities', 'alg-equations'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^2-6x+5$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: {
    kind: 'plot',
    xRange: [-2, 8],
    yRange: [-5, 10],
    functions: [{ expr: 'x^2-6*x+5', domain: [-0.5, 0.8] }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-2, 8],
    yRange: [-5, 10],
    functions: [
      { expr: 'abs(x^2-6*x+5)', domain: [-0.6, 6.6], label: 'y = |f(x)|' },
      { expr: '3', dashed: true },
      { expr: '4', dashed: true },
    ],
    points: [{ x: 2, y: 3 }, { x: 4, y: 3 }, { x: 0.3542, y: 3 }, { x: 5.6458, y: 3 }, { x: 3, y: 4, label: '(3, 4)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כמה פתרונות יש למשוואה $|x^2-6x+5|=3$?`,
      hints: [
        String.raw`פרקו לשני מקרים: $x^2-6x+5=3$ או $x^2-6x+5=-3$.`,
        String.raw`בדקו את הדיסקרימיננטה של כל אחת משתי המשוואות הריבועיות.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: '((-6)^2-4*(5-3) > 0 ? 2 : 0) + ((-6)^2-4*(5+3) > 0 ? 2 : 0)' },
      short: String.raw`$x^2-6x+2=0$ ($\Delta=28$) ו-$x^2-6x+8=0$ ($\Delta=4$): לכל אחת שני פתרונות, סך הכול $4$.`,
      full: [
        String.raw`מקרה ראשון: $x^2-6x+5=3$, כלומר $x^2-6x+2=0$. $\Delta=36-8=28>0$: שני פתרונות.`,
        String.raw`מקרה שני: $x^2-6x+5=-3$, כלומר $x^2-6x+8=0$. $\Delta=36-32=4>0$: שני פתרונות.`,
        String.raw`הפתרונות של שני המקרים שונים זה מזה (ביטוי אינו יכול להיות שווה גם ל-$3$ וגם ל-$-3$).`,
        String.raw`סך הכול $4$ פתרונות.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הפתרון **הגדול ביותר** של המשוואה מסעיף א. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`פתרו את שתי המשוואות: $x^2-6x+2=0$ ו-$x^2-6x+8=0$.`,
        String.raw`$x^2-6x+2=0$ נותנת $x=3\pm\sqrt7$, ו-$x^2-6x+8=0$ נותנת $x=2$ או $x=4$.`,
      ],
      check: { kind: 'numeric', answer: 5.64575131106, tol: 0.006, verify: 'root("abs(x^2-6*x+5)-3", 5, 7)' },
      short: String.raw`הפתרונות: $3\pm\sqrt7$, $2$, $4$. הגדול ביותר: $3+\sqrt7\approx 5.65$.`,
      full: [
        String.raw`$x^2-6x+2=0$: $x=\dfrac{6\pm\sqrt{28}}{2}=3\pm\sqrt7$, כלומר $x\approx 5.65$ או $x\approx 0.35$.`,
        String.raw`$x^2-6x+8=0$: $(x-2)(x-4)=0$, כלומר $x=2$ או $x=4$.`,
        String.raw`ארבעת הפתרונות בסדר עולה: $3-\sqrt7,\;2,\;4,\;3+\sqrt7$.`,
        String.raw`הגדול ביותר: $x=3+\sqrt7\approx 5.65$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הישר $y=k$ חותך את גרף הפונקציה $y=|f(x)|$ בדיוק בשלוש נקודות. מצאו את $k$.`,
      hints: [
        String.raw`גרף $y=|f(x)|$ מתקבל מגרף $f(x)$ על ידי שיקוף החלק שמתחת לציר $x$ אל מעל הציר.`,
        String.raw`שלוש נקודות חיתוך מתקבלות כאשר הישר עובר בדיוק דרך השיקוף של קודקוד הפרבולה.`,
        String.raw`מצאו את קודקוד הפרבולה בעזרת השלמה לריבוע: $f(x)=(x-3)^2-4$.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: 'abs(5-(-6)^2/4)' },
      short: String.raw`$f(x)=(x-3)^2-4$, הקודקוד $(3,-4)$ משתקף ל-$(3,4)$, ולכן $k=4$.`,
      full: [
        String.raw`השלמה לריבוע: $f(x)=x^2-6x+9-4=(x-3)^2-4$. קודקוד הפרבולה: $(3,-4)$.`,
        String.raw`בגרף $y=|f(x)|$ הקטע שבין השורשים $x=1$ ו-$x=5$ משתקף מעל ציר $x$, והקודקוד עובר לנקודה $(3,4)$.`,
        String.raw`עבור $0<k<4$ יש ארבע נקודות חיתוך, עבור $k>4$ שתיים, ועבור $k=0$ שתיים.`,
        String.raw`עבור $k=4$: $f(x)=-4$ נותן רק את $x=3$, ו-$f(x)=4$ נותן $x^2-6x+1=0$ עם שני פתרונות. סך הכול שלוש נקודות, ולכן $k=4$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`אפשר לכתוב $f(x)=(x-3)^2-4$, ולכן האי-שוויון $f(x)<0$ שקול לאי-שוויון $|x-3|<2$. מהו פתרון האי-שוויון?`,
      hints: [
        String.raw`$|A|<2$ פירושו $-2<A<2$.`,
        String.raw`$-2<x-3<2$. הוסיפו $3$ לכל האגפים.`,
      ],
      check: { kind: 'choice', options: [String.raw`$1<x<5$`, String.raw`$x<1$ או $x>5$`, String.raw`$-5<x<-1$`, String.raw`$x<5$`], correct: 0 },
      short: String.raw`$-2<x-3<2$, ולכן $1<x<5$ (התחום שבין שורשי $f$).`,
      full: [
        String.raw`$f(x)<0$ פירושו $(x-3)^2<4$, וזה שקול ל-$|x-3|<2$.`,
        String.raw`$|x-3|<2$ פירושו $-2<x-3<2$.`,
        String.raw`מוסיפים $3$: $1<x<5$.`,
        String.raw`בדיקה: $f(x)=(x-1)(x-5)$, פרבולה מחייכת, שלילית בין השורשים $1$ ו-$5$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'aei-11',
  level: 3,
  topicId: T,
  subtopicIds: ['alg-parameters', 'alg-absolute-equations'],
  intro: String.raw`נתונה מערכת המשוואות $\begin{cases}mx+2y=m+2\\ 8x+my=4\end{cases}$ (הנעלמים הם $x$ ו-$y$, ו-$m$ פרמטר). כל משוואה מתארת ישר. בשרטוט מוצגים שני הישרים עבור $m=1$.`,
  diagram: {
    kind: 'plot',
    xRange: [-3, 4],
    yRange: [-3, 6],
    functions: [{ expr: '(3-x)/2', label: 'x + 2y = 3' }, { expr: '4-8*x', domain: [-0.2, 0.85], label: '8x + y = 4' }],
    labels: [{ at: [3.2, 5.5], text: 'm = 1' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3, 4],
    yRange: [-3, 6],
    functions: [{ expr: '3-2*x', label: '4x + 2y = 6' }, { expr: '1-2*x', label: '8x + 4y = 4' }],
    labels: [{ at: [3.2, 5.5], text: 'm = 4' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`עבור אילו ערכי $m$ יש למערכת פתרון יחיד?`,
      hints: [
        String.raw`כפלו את המשוואה הראשונה ב-$m$ ואת השנייה ב-$2$, וחסרו כדי להיפטר מ-$y$.`,
        String.raw`מתקבל $(m^2-16)x=m^2+2m-8$. פתרון יחיד כאשר המקדם של $x$ שונה מאפס.`,
      ],
      check: { kind: 'choice', options: [String.raw`$m\neq 4$`, String.raw`$m\neq 0$`, String.raw`$m\neq 4$ וגם $m\neq -4$`, String.raw`לכל $m$`], correct: 2 },
      short: String.raw`$(m^2-16)x=m^2+2m-8$: פתרון יחיד כאשר $m^2\neq 16$, כלומר $m\neq\pm 4$.`,
      full: [
        String.raw`כופלים את הראשונה ב-$m$: $m^2x+2my=m^2+2m$. כופלים את השנייה ב-$2$: $16x+2my=8$.`,
        String.raw`מחסרים: $(m^2-16)x=m^2+2m-8$.`,
        String.raw`אם $m^2-16\neq 0$ אפשר לחלק, ומתקבל $x$ יחיד (ואז גם $y$ יחיד).`,
        String.raw`לכן יש פתרון יחיד כאשר $m\neq 4$ וגם $m\neq -4$. מבחינה גרפית: שיפועי הישרים שונים והם נחתכים בנקודה אחת.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`עבור איזה ערך של $m$ **אין** למערכת פתרון?`,
      hints: [
        String.raw`המועמדים הם הערכים שבהם המקדם של $x$ מתאפס: $m=4$ ו-$m=-4$.`,
        String.raw`הציבו כל אחד מהם במערכת המקורית ובדקו: האם שתי המשוואות סותרות זו את זו או זהות?`,
      ],
      check: { kind: 'numeric', answer: 4, verify: 'sqrt(2*8)' },
      short: String.raw`עבור $m=4$: $2x+y=3$ ו-$2x+y=1$, סתירה. לכן $m=4$.`,
      full: [
        String.raw`$m=4$: המערכת היא $4x+2y=6$ ו-$8x+4y=4$, כלומר $2x+y=3$ ו-$2x+y=1$.`,
        String.raw`אותו ביטוי אינו יכול להיות שווה גם ל-$3$ וגם ל-$1$, ולכן אין פתרון.`,
        String.raw`(גם מהמשוואה $(m^2-16)x=m^2+2m-8$: עבור $m=4$ מתקבל $0\cdot x=16$.)`,
        String.raw`משמעות גרפית: שני ישרים מקבילים שאינם מתלכדים. התשובה: $m=4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו המצב ההדדי של שני הישרים עבור $m=-4$?`,
      hints: [String.raw`הציבו $m=-4$ בשתי המשוואות ופשטו כל אחת מהן.`, String.raw`השוו בין שתי המשוואות אחרי חלוקה במקדם משותף.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`הישרים מתלכדים, ולמערכת אינסוף פתרונות`,
          String.raw`הישרים מקבילים ואינם מתלכדים, ולמערכת אין פתרון`,
          String.raw`הישרים נחתכים בנקודה אחת, ולמערכת פתרון יחיד`,
        ],
        correct: 0,
      },
      short: String.raw`עבור $m=-4$ שתי המשוואות הן $2x-y=1$: הישרים מתלכדים, אינסוף פתרונות.`,
      full: [
        String.raw`$m=-4$: המשוואה הראשונה $-4x+2y=-2$, כלומר $2x-y=1$.`,
        String.raw`המשוואה השנייה $8x-4y=4$, כלומר $2x-y=1$.`,
        String.raw`שתי המשוואות מתארות את אותו ישר $y=2x-1$.`,
        String.raw`הישרים מתלכדים, וכל נקודה על הישר היא פתרון: אינסוף פתרונות.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון $m\neq\pm 4$. הביעו באמצעות $m$ את שיעור ה-$x$ של נקודת החיתוך של שני הישרים.`,
      hints: [
        String.raw`$x=\dfrac{m^2+2m-8}{m^2-16}$. פרקו מונה ומכנה לגורמים.`,
        String.raw`$m^2+2m-8=(m+4)(m-2)$ ו-$m^2-16=(m+4)(m-4)$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$\dfrac{m+2}{m+4}$`, String.raw`$\dfrac{m-2}{m+4}$`, String.raw`$\dfrac{m+4}{m-4}$`, String.raw`$\dfrac{m-2}{m-4}$`], correct: 3 },
      short: String.raw`$x=\dfrac{(m+4)(m-2)}{(m+4)(m-4)}=\dfrac{m-2}{m-4}$.`,
      full: [
        String.raw`מסעיף א: $(m^2-16)x=m^2+2m-8$.`,
        String.raw`פירוק: $m^2+2m-8=(m+4)(m-2)$, $m^2-16=(m+4)(m-4)$.`,
        String.raw`מכיוון ש-$m\neq\pm 4$ מותר לחלק ולצמצם ב-$m+4$: $x=\dfrac{m-2}{m-4}$.`,
        String.raw`בדיקה עבור $m=1$: $x=\dfrac{-1}{-3}=\dfrac13$, ואכן הישרים $x+2y=3$ ו-$8x+y=4$ נחתכים ב-$\left(\dfrac13,\dfrac43\right)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`נתון שהמרחק של נקודת החיתוך מציר $y$ הוא $3$. מצאו את הערך **הקטן** מבין ערכי $m$ המתאימים.`,
      hints: [
        String.raw`המרחק של נקודה מציר $y$ הוא $|x|$.`,
        String.raw`פתרו $\left|\dfrac{m-2}{m-4}\right|=3$: המנה שווה ל-$3$ או ל-$-3$.`,
      ],
      check: { kind: 'numeric', answer: 3.5, verify: 'root("abs((x-2)/(x-4))-3", 3, 3.8)' },
      short: String.raw`$\dfrac{m-2}{m-4}=3$ נותן $m=5$; $\dfrac{m-2}{m-4}=-3$ נותן $m=3.5$. הקטן: $3.5$.`,
      full: [
        String.raw`המרחק מציר $y$ הוא $|x|$, ולכן $\left|\dfrac{m-2}{m-4}\right|=3$ (כאשר $m\neq 4$).`,
        String.raw`מקרה ראשון: $\dfrac{m-2}{m-4}=3$, כלומר $m-2=3m-12$, $2m=10$, $m=5$.`,
        String.raw`מקרה שני: $\dfrac{m-2}{m-4}=-3$, כלומר $m-2=-3m+12$, $4m=14$, $m=3.5$.`,
        String.raw`שני הערכים שונים מ-$\pm 4$ ולכן מתקבלים. הקטן מביניהם: $m=3.5$ (ואז $x=\dfrac{1.5}{-0.5}=-3$).`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'aei-12',
  level: 3,
  topicId: T,
  subtopicIds: ['alg-parameter-note', 'alg-inequalities', 'alg-absolute-inequalities', 'alg-equations'],
  intro: String.raw`נתונות הפרבולה $y=x^2-2x+3$ ומשפחת הישרים $y=kx-1$ ($k$ פרמטר). כל הישרים עוברים דרך הנקודה $(0,-1)$. ראו שרטוט.`,
  diagram: {
    kind: 'plot',
    xRange: [-4, 6],
    yRange: [-3, 13],
    functions: [{ expr: 'x^2-2*x+3', domain: [-2.2, 4.2] }],
    points: [{ x: 0, y: -1, label: '(0, -1)' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 6],
    yRange: [-3, 13],
    functions: [
      { expr: 'x^2-2*x+3', domain: [-2.2, 4.2] },
      { expr: '2*x-1', domain: [-1, 6], label: 'k = 2' },
      { expr: '-6*x-1', domain: [-2.3, 0.3], label: 'k = -6' },
      { expr: '3*x-1', domain: [-0.6, 4.6], dashed: true, label: 'k = 3' },
    ],
    points: [{ x: 0, y: -1 }, { x: 2, y: 3 }, { x: -2, y: 11 }, { x: 1, y: 2 }, { x: 4, y: 11 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הראו כי שיעורי ה-$x$ של הנקודות המשותפות לפרבולה ולישר מקיימים $x^2-(k+2)x+4=0$.`,
      hints: [String.raw`בנקודה משותפת ערכי ה-$y$ שווים. השוו בין שני הביטויים.`],
      check: { kind: 'self' },
      short: String.raw`$x^2-2x+3=kx-1$, ואחרי העברת אגפים: $x^2-(k+2)x+4=0$.`,
      full: [
        String.raw`בנקודה משותפת: $x^2-2x+3=kx-1$.`,
        String.raw`מעבירים הכול לאגף שמאל: $x^2-2x-kx+3+1=0$.`,
        String.raw`מוציאים גורם משותף מהאיברים עם $x$: $x^2-(k+2)x+4=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הערך **החיובי** של $k$ שעבורו לישר ולפרבולה נקודה משותפת אחת בלבד (הישר משיק לפרבולה).`,
      hints: [
        String.raw`נקודה משותפת אחת פירושה שלמשוואה מסעיף א יש פתרון יחיד: $\Delta=0$.`,
        String.raw`$\Delta=(k+2)^2-16$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'root("(x+2)^2-4*4", 0, 10)' },
      short: String.raw`$\Delta=(k+2)^2-16=0$, ולכן $k+2=\pm 4$: $k=2$ או $k=-6$. החיובי: $k=2$.`,
      full: [
        String.raw`במשוואה $x^2-(k+2)x+4=0$: $\Delta=(k+2)^2-4\cdot 4=(k+2)^2-16$.`,
        String.raw`דורשים $\Delta=0$: $(k+2)^2=16$, כלומר $k+2=4$ או $k+2=-4$.`,
        String.raw`$k=2$ או $k=-6$. הערך החיובי: $k=2$.`,
        String.raw`בדיקה: עבור $k=2$ המשוואה היא $x^2-4x+4=(x-2)^2=0$, נקודה משותפת אחת $(2,3)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור אילו ערכי $k$ **אין** לישר ולפרבולה נקודות משותפות?`,
      hints: [
        String.raw`אין נקודות משותפות כאשר $\Delta<0$, כלומר $(k+2)^2<16$.`,
        String.raw`$(k+2)^2<16$ שקול ל-$|k+2|<4$, כלומר $-4<k+2<4$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$k<-6$ או $k>2$`, String.raw`$-6<k<2$`, String.raw`$-2<k<6$`, String.raw`$k<2$`], correct: 1 },
      short: String.raw`$\Delta<0$: $|k+2|<4$, כלומר $-6<k<2$.`,
      full: [
        String.raw`אין נקודות משותפות כאשר למשוואה אין פתרון: $\Delta=(k+2)^2-16<0$.`,
        String.raw`$(k+2)^2<16$ שקול ל-$|k+2|<4$.`,
        String.raw`$-4<k+2<4$, ואחרי חיסור $2$: $-6<k<2$.`,
        String.raw`בדיקה: עבור $k=0$ הישר הוא $y=-1$, והפרבולה $y=(x-1)^2+2$ כולה מעל $y=2$, ואכן אין נקודות משותפות.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון $k=3$. הישר חותך את הפרבולה בשתי נקודות. מצאו את שיעור ה-$y$ של נקודת החיתוך שבה $x$ גדול יותר.`,
      hints: [
        String.raw`הציבו $k=3$ במשוואה מסעיף א: $x^2-5x+4=0$.`,
        String.raw`אחרי שמצאתם את $x$, הציבו במשוואת הישר $y=3x-1$.`,
      ],
      check: { kind: 'numeric', answer: 11, verify: '3*((5+sqrt(5^2-4*4))/2)-1' },
      short: String.raw`$x^2-5x+4=0$ נותן $x=1$ או $x=4$. עבור $x=4$: $y=3\cdot 4-1=11$.`,
      full: [
        String.raw`עבור $k=3$: $x^2-5x+4=0$, כלומר $(x-1)(x-4)=0$.`,
        String.raw`$x=1$ או $x=4$. ה-$x$ הגדול יותר הוא $4$.`,
        String.raw`$y=3\cdot 4-1=11$. בדיקה בפרבולה: $16-8+3=11$.`,
        String.raw`נקודות החיתוך: $(1,2)$ ו-$(4,11)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`עבור $k=3$, באילו ערכי $x$ הפרבולה נמצאת **מתחת** לישר?`,
      hints: [
        String.raw`דורשים $x^2-2x+3<3x-1$.`,
        String.raw`אחרי העברת אגפים: $x^2-5x+4<0$. השתמשו בשורשים מסעיף ד.`,
      ],
      check: { kind: 'choice', options: [String.raw`$x<1$ או $x>4$`, String.raw`$x>4$`, String.raw`$1<x<4$`, String.raw`$-4<x<-1$`], correct: 2 },
      short: String.raw`$x^2-5x+4<0$: פרבולה מחייכת שלילית בין השורשים, $1<x<4$.`,
      full: [
        String.raw`הפרבולה מתחת לישר כאשר $x^2-2x+3<3x-1$.`,
        String.raw`מעבירים אגפים: $x^2-5x+4<0$, כלומר $(x-1)(x-4)<0$.`,
        String.raw`הביטוי הוא פרבולה מחייכת עם שורשים $1$ ו-$4$, ולכן הוא שלילי ביניהם.`,
        String.raw`התשובה: $1<x<4$. בדיקה ב-$x=2$: הפרבולה $3$, הישר $5$.`,
      ],
    },
  ],
};

export const algEquationsInequalities: ExerciseSet = {
  id: 'alg-equations-inequalities',
  questionnaire: '35581',
  title: 'משוואות ואי-שוויונות',
  topicIds: ['algebra'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
