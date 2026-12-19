import type { Exercise, ExerciseSet } from './types';

/**
 * סט: נגזרות של eˣ ו-ln x (שאלון 35582, שאלות 4–5).
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * ב-verify: log(x) הוא ln, ו-string(derivative(f, "x")) הוא ביטוי הנגזרת של f.
 */

const T = 'differential-integral';

const e1: Exercise = {
  id: 'c5d-1',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=e^{2x}-4x$. הנקודה $A(0,1)$ נמצאת על גרף הפונקציה (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-1.5, 1.5], yRange: [-1, 7], functions: [{ expr: 'exp(2*x)-4*x', label: 'f' }], points: [{ x: 0, y: 1, label: 'A' }] },
  solutionDiagram: { kind: 'plot', xRange: [-1.5, 1.5], yRange: [-1, 7], functions: [{ expr: 'exp(2*x)-4*x', label: 'f' }, { expr: '1-2*x', dashed: true }], points: [{ x: 0, y: 1, label: 'A' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיפוע המשיק לגרף הפונקציה בנקודה $A$.`,
      hints: [String.raw`שיפוע המשיק הוא ערך הנגזרת בנקודה. $e^{2x}$ היא פונקציה מורכבת.`, String.raw`$\left(e^{u(x)}\right)'=e^{u(x)}\cdot u'(x)$, ולכן $\left(e^{2x}\right)'=2e^{2x}$.`],
      check: { kind: 'numeric', answer: -2.0, verify: 'deriv("exp(2*x)-4*x", 0)' },
      short: String.raw`$f'(x)=2e^{2x}-4$, ולכן $f'(0)=2-4=-2$.`,
      full: [
        String.raw`גוזרים כל מחובר בנפרד: $\left(e^{2x}\right)'=e^{2x}\cdot(2x)'=2e^{2x}$, ו-$(4x)'=4$.`,
        String.raw`$f'(x)=2e^{2x}-4$.`,
        String.raw`$f'(0)=2e^{0}-4=2-4=-2$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'c5d-2',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3\ln x$, המוגדרת עבור $x>0$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-0.3, 2.2], yRange: [-1, 6], functions: [{ expr: 'x^3*log(x)', domain: [0.01, 2.2], label: 'f' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהביטויים הבאים הוא $f'(x)$?`,
      hints: [String.raw`הפונקציה היא מכפלה של שתי פונקציות: $x^3$ ו-$\ln x$.`, String.raw`$(u\cdot v)'=u'v+uv'$, ו-$(\ln x)'=\dfrac1x$. אל תשכחו לצמצם.`],
      check: { kind: 'choice', options: [String.raw`$3x$`, String.raw`$3x^2\ln x+x^3$`, String.raw`$3x^2\ln x+x^2$`, String.raw`$3x^2\ln x+\dfrac1x$`], correct: 2 },
      short: String.raw`$f'(x)=3x^2\cdot\ln x+x^3\cdot\dfrac1x=3x^2\ln x+x^2$.`,
      full: [
        String.raw`$u=x^3$, $u'=3x^2$; $v=\ln x$, $v'=\dfrac1x$.`,
        String.raw`$f'(x)=u'v+uv'=3x^2\ln x+x^3\cdot\dfrac1x$.`,
        String.raw`$x^3\cdot\dfrac1x=x^2$, ולכן $f'(x)=3x^2\ln x+x^2$.`,
        String.raw`הטעויות שבהצעות האחרות: מכפלת הנגזרות $3x^2\cdot\dfrac1x$ (נגזרת של מכפלה אינה מכפלת הנגזרות); שכחת לגזור את $\ln x$ במחובר השני; שכחת הגורם $x^3$ במחובר השני.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'c5d-3',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln(x^2+3)$. הנקודה $A$ נמצאת על גרף הפונקציה, ושיעור ה-$x$ שלה הוא $1$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-3.5, 3.5], yRange: [-0.5, 3.2], functions: [{ expr: 'log(x^2+3)', label: 'f' }], points: [{ x: 1, y: 1.3863, label: 'A' }] },
  solutionDiagram: { kind: 'plot', xRange: [-3.5, 3.5], yRange: [-0.5, 3.2], functions: [{ expr: 'log(x^2+3)', label: 'f' }, { expr: '0.5*(x-1)+log(4)', dashed: true }], points: [{ x: 1, y: 1.3863, label: 'A' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיפוע המשיק לגרף הפונקציה בנקודה $A$.`,
      hints: [String.raw`זו פונקציה מורכבת: $\ln$ של הביטוי $x^2+3$.`, String.raw`$\left(\ln u(x)\right)'=\dfrac{u'(x)}{u(x)}$.`],
      check: { kind: 'numeric', answer: 0.5, verify: 'deriv("log(x^2+3)", 1)' },
      short: String.raw`$f'(x)=\dfrac{2x}{x^2+3}$, ולכן $f'(1)=\dfrac24=\dfrac12$.`,
      full: [
        String.raw`$u=x^2+3$, $u'=2x$.`,
        String.raw`$f'(x)=\dfrac{u'}{u}=\dfrac{2x}{x^2+3}$.`,
        String.raw`$f'(1)=\dfrac{2\cdot1}{1^2+3}=\dfrac24=\dfrac12$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'c5d-4',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{e^x}{x}$, המוגדרת עבור $x>0$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-0.5, 4], yRange: [-1, 12], functions: [{ expr: 'exp(x)/x', domain: [0.08, 4], label: 'f' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהביטויים הבאים הוא $f'(x)$?`,
      hints: [String.raw`הפונקציה היא מנה: המונה $e^x$ והמכנה $x$.`, String.raw`$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$, ו-$(e^x)'=e^x$.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac{e^x(x-1)}{x^2}$`, String.raw`$e^x$`, String.raw`$\dfrac{e^x(x+1)}{x^2}$`, String.raw`$\dfrac{e^x(1-x)}{x^2}$`], correct: 0 },
      short: String.raw`$f'(x)=\dfrac{e^x\cdot x-e^x\cdot1}{x^2}=\dfrac{e^x(x-1)}{x^2}$.`,
      full: [
        String.raw`$u=e^x$, $u'=e^x$; $v=x$, $v'=1$.`,
        String.raw`$f'(x)=\dfrac{u'v-uv'}{v^2}=\dfrac{e^x\cdot x-e^x\cdot1}{x^2}$.`,
        String.raw`מוציאים $e^x$ גורם משותף: $f'(x)=\dfrac{e^x(x-1)}{x^2}$.`,
        String.raw`הטעויות שבהצעות האחרות: מנת הנגזרות $\dfrac{e^x}{1}$; סימן פלוס במונה (כמו בכלל המכפלה); סדר הפוך במונה, $uv'-u'v$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'c5d-5',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-second-derivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=(x^2-3)e^x$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-5, 2], yRange: [-6.5, 3], functions: [{ expr: '(x^2-3)*exp(x)', domain: [-0.9, 0.7], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-5, 2],
    yRange: [-6.5, 3],
    functions: [{ expr: '(x^2-3)*exp(x)', label: 'f' }, { expr: '-3*x-3', dashed: true }],
    points: [{ x: -3, y: 0.2987 }, { x: 1, y: -5.4366 }, { x: 0, y: -3 }, { x: -1, y: 0 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהביטויים הבאים הוא $f'(x)$?`,
      hints: [String.raw`הפונקציה היא מכפלה של $x^2-3$ ושל $e^x$.`, String.raw`$f'(x)=2x\cdot e^x+(x^2-3)\cdot e^x$. הוציאו $e^x$ גורם משותף.`],
      check: { kind: 'choice', options: [String.raw`$2xe^x$`, String.raw`$(x^2-2x-3)e^x$`, String.raw`$2xe^x+x(x^2-3)e^{x-1}$`, String.raw`$(x^2+2x-3)e^x$`], correct: 3 },
      short: String.raw`$f'(x)=2xe^x+(x^2-3)e^x=(x^2+2x-3)e^x$.`,
      full: [
        String.raw`$u=x^2-3$, $u'=2x$; $v=e^x$, $v'=e^x$.`,
        String.raw`$f'(x)=u'v+uv'=2xe^x+(x^2-3)e^x$.`,
        String.raw`מוציאים $e^x$ גורם משותף: $f'(x)=(x^2+2x-3)e^x$.`,
        String.raw`שימו לב: $e^x$ אינה פונקציית חזקה, ולכן הכלל $(x^n)'=nx^{n-1}$ לא חל עליה.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`בשתי נקודות על גרף הפונקציה המשיק מקביל לציר $x$. מצאו את שיעור ה-$x$ **הקטן** מבין שיעורי ה-$x$ של שתי הנקודות.`,
      hints: [String.raw`משיק מקביל לציר $x$ הוא משיק ששיפועו $0$, כלומר $f'(x)=0$.`, String.raw`$e^x>0$ לכל $x$, ולכן נשאר לפתור $x^2+2x-3=0$.`],
      check: { kind: 'numeric', answer: -3.0, verify: 'root(string(derivative("(x^2-3)*exp(x)", "x")), -5, -1)' },
      short: String.raw`$(x^2+2x-3)e^x=0\ \Rightarrow\ (x+3)(x-1)=0$, כלומר $x=-3$ או $x=1$. הקטן: $x=-3$.`,
      full: [
        String.raw`דורשים $f'(x)=0$: $(x^2+2x-3)e^x=0$.`,
        String.raw`$e^x>0$ לכל $x$, ולכן $x^2+2x-3=0$.`,
        String.raw`$(x+3)(x-1)=0$, כלומר $x=-3$ או $x=1$.`,
        String.raw`שיעור ה-$x$ הקטן הוא $-3$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מעבירים משיק לגרף הפונקציה בנקודת החיתוך של הגרף עם ציר $y$. מצאו את שיעור ה-$x$ של נקודת החיתוך של המשיק עם ציר $x$.`,
      hints: [String.raw`נקודת החיתוך עם ציר $y$: מציבים $x=0$ בפונקציה. השיפוע: מציבים $x=0$ בנגזרת.`, String.raw`$f(0)=-3$ ו-$f'(0)=-3$. כתבו את משוואת המשיק והציבו $y=0$.`],
      check: { kind: 'numeric', answer: -1.0, verify: '0 - ((0^2-3)*exp(0))/deriv("(x^2-3)*exp(x)", 0)' },
      short: String.raw`$f(0)=-3$, $f'(0)=-3$; המשיק: $y=-3x-3$, וב-$y=0$: $x=-1$.`,
      full: [
        String.raw`$f(0)=(0-3)e^0=-3$, ולכן נקודת ההשקה היא $(0,-3)$.`,
        String.raw`$f'(0)=(0+0-3)e^0=-3$.`,
        String.raw`משוואת המשיק: $y-(-3)=-3(x-0)$, כלומר $y=-3x-3$.`,
        String.raw`מציבים $y=0$: $-3x-3=0$, ולכן $x=-1$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'c5d-6',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-second-derivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=x\ln x-2x$, המוגדרת עבור $x>0$. בשרטוט מוצג חלק מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1, 9.5], yRange: [-9, 3], functions: [{ expr: 'x*log(x)-2*x', domain: [0.02, 4.5], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1, 9.5],
    yRange: [-9, 3],
    functions: [{ expr: 'x*log(x)-2*x', domain: [0.02, 9.5], label: 'f' }, { expr: 'x-exp(2)', dashed: true }],
    points: [{ x: 7.3891, y: 0, label: 'B' }, { x: 0, y: -7.3891, label: 'C' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהביטויים הבאים הוא $f'(x)$?`,
      hints: [String.raw`את $x\ln x$ גוזרים לפי כלל המכפלה.`, String.raw`$(x\ln x)'=1\cdot\ln x+x\cdot\dfrac1x=\ln x+1$.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac1x-2$`, String.raw`$\ln x-1$`, String.raw`$\ln x-2$`, String.raw`$\ln x+\dfrac1x-2$`], correct: 1 },
      short: String.raw`$f'(x)=\ln x+x\cdot\dfrac1x-2=\ln x-1$.`,
      full: [
        String.raw`$(x\ln x)'=(x)'\cdot\ln x+x\cdot(\ln x)'=\ln x+x\cdot\dfrac1x=\ln x+1$.`,
        String.raw`$(2x)'=2$.`,
        String.raw`$f'(x)=\ln x+1-2=\ln x-1$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`בנקודה $B$ שעל גרף הפונקציה שיפוע המשיק הוא $1$. מצאו את שיעור ה-$x$ של $B$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`פתרו את המשוואה $f'(x)=1$.`, String.raw`$\ln x=2$. עברו לכתיב מעריכי: $\ln x=c\ \Leftrightarrow\ x=e^c$.`],
      check: { kind: 'numeric', answer: 7.389056099, tol: 0.01, verify: 'root("log(x)-1-1", 1, 20)' },
      short: String.raw`$\ln x-1=1\ \Rightarrow\ \ln x=2\ \Rightarrow\ x=e^2\approx7.39$.`,
      full: [
        String.raw`$f'(x)=1$: $\ln x-1=1$.`,
        String.raw`$\ln x=2$, ולכן $x=e^2$.`,
        String.raw`$e^2\approx7.39$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`המשיק בנקודה $B$ יוצר משולש עם הצירים. חשבו את שטח המשולש. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`חשבו את $f(e^2)$, וזכרו ש-$\ln(e^2)=2$.`,
        String.raw`$f(e^2)=0$, כלומר $B$ נמצאת על ציר $x$. המשיק: $y=x-e^2$.`,
        String.raw`המשיק חותך את ציר $y$ ב-$(0,-e^2)$. שני הניצבים של המשולש שווים ל-$e^2$.`,
      ],
      check: { kind: 'numeric', answer: 27.29907502, tol: 0.01, verify: '0.5*exp(2)*abs(exp(2)*log(exp(2))-2*exp(2)-1*exp(2))' },
      short: String.raw`$B(e^2,0)$, המשיק $y=x-e^2$ חותך את ציר $y$ ב-$(0,-e^2)$; $S=\dfrac{e^2\cdot e^2}{2}=\dfrac{e^4}{2}\approx27.30$.`,
      full: [
        String.raw`$f(e^2)=e^2\ln(e^2)-2e^2=2e^2-2e^2=0$, ולכן $B(e^2,0)$ נמצאת על ציר $x$.`,
        String.raw`משוואת המשיק: $y-0=1\cdot(x-e^2)$, כלומר $y=x-e^2$.`,
        String.raw`חיתוך עם ציר $y$ ($x=0$): $C(0,-e^2)$.`,
        String.raw`המשולש $OBC$ ישר זווית, וניצביו $OB=e^2$ ו-$OC=e^2$.`,
        String.raw`$S=\dfrac{e^2\cdot e^2}{2}=\dfrac{e^4}{2}\approx27.30$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'c5d-7',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-external-tangent'],
  intro: String.raw`נתונה הפונקציה $f(x)=e^{2x}$. מראשית הצירים $O$ מעבירים ישר שמשיק לגרף הפונקציה בנקודה $A$. נסמן ב-$t$ את שיעור ה-$x$ של $A$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-1.5, 1.3], yRange: [-1, 8], functions: [{ expr: 'exp(2*x)', label: 'f' }], points: [{ x: 0, y: 0, label: 'O' }] },
  solutionDiagram: { kind: 'plot', xRange: [-1.5, 1.3], yRange: [-1, 8], functions: [{ expr: 'exp(2*x)', label: 'f' }, { expr: '2*e*x', dashed: true }], points: [{ x: 0, y: 0, label: 'O' }, { x: 0.5, y: 2.7183, label: 'A' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהמשוואות הבאות מבטאת את התנאי שהמשיק בנקודה $A$ עובר דרך ראשית הצירים?`,
      hints: [
        String.raw`נקודת ההשקה היא $A(t,e^{2t})$, ושיפוע המשיק בה הוא $f'(t)$.`,
        String.raw`משוואת המשיק: $y-e^{2t}=2e^{2t}(x-t)$. הציבו בה את $(0,0)$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$e^{2t}=2t$`, String.raw`$e^{2t}=e^{2t}\cdot t$`, String.raw`$e^{2t}=2e^{2t}\cdot t$`, String.raw`$2e^{2t}=t$`], correct: 2 },
      short: String.raw`המשיק: $y-e^{2t}=2e^{2t}(x-t)$; הצבת $(0,0)$ נותנת $e^{2t}=2e^{2t}\cdot t$.`,
      full: [
        String.raw`$f'(x)=2e^{2x}$, ולכן שיפוע המשיק ב-$A$ הוא $2e^{2t}$.`,
        String.raw`משוואת המשיק: $y-e^{2t}=2e^{2t}(x-t)$.`,
        String.raw`מציבים $(0,0)$: $-e^{2t}=2e^{2t}\cdot(-t)$, כלומר $e^{2t}=2e^{2t}\cdot t$.`,
        String.raw`דרך אחרת: שיפוע הישר $OA$ הוא $\dfrac{e^{2t}}{t}$, והוא שווה לשיפוע המשיק $2e^{2t}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $t$.`,
      hints: [String.raw`$e^{2t}$ חיובי תמיד, ולכן מותר לחלק בו את שני האגפים.`],
      check: { kind: 'numeric', answer: 0.5, verify: 'root("exp(2*x)-2*exp(2*x)*x", 0, 2)' },
      short: String.raw`מחלקים ב-$e^{2t}>0$: $1=2t$, ולכן $t=\dfrac12$.`,
      full: [String.raw`$e^{2t}=2e^{2t}\cdot t$.`, String.raw`$e^{2t}>0$ לכל $t$, ולכן מחלקים בו: $1=2t$.`, String.raw`$t=\dfrac12$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיפוע המשיק. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו את $t$ שמצאתם בנגזרת.`],
      check: { kind: 'numeric', answer: 5.436563657, tol: 0.01, verify: 'deriv("exp(2*x)", root("exp(2*x)-2*exp(2*x)*x", 0, 2))' },
      short: String.raw`$m=f'\!\left(\tfrac12\right)=2e^{1}=2e\approx5.44$; המשיק הוא $y=2ex$.`,
      full: [
        String.raw`$m=f'\!\left(\tfrac12\right)=2e^{2\cdot\frac12}=2e$.`,
        String.raw`$2e\approx2\cdot2.7183\approx5.44$.`,
        String.raw`בדיקה: נקודת ההשקה היא $A\!\left(\tfrac12,e\right)$, והישר $y=2ex$ אכן עובר דרכה: $2e\cdot\tfrac12=e$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'c5d-8',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-second-derivative'],
  intro: String.raw`נתונה הפונקציה $f(x)=a\ln x+x^2$, המוגדרת עבור $x>0$ ($a$ פרמטר). הנקודה $A$ נמצאת על גרף הפונקציה, ושיעור ה-$x$ שלה הוא $1$. המשיק לגרף הפונקציה בנקודה $A$ מקביל לישר $y=5x+7$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-0.5, 2.6], yRange: [-4, 8], functions: [{ expr: '3*log(x)+x^2', domain: [0.25, 2.3], label: 'f' }], points: [{ x: 1, y: 1, label: 'A' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.5, 2.6],
    yRange: [-4, 8],
    functions: [{ expr: '3*log(x)+x^2', domain: [0.25, 2.3], label: 'f' }, { expr: '5*x-4', dashed: true }, { expr: '5*(x-1.5)+3*log(1.5)+2.25', dashed: true }],
    points: [{ x: 1, y: 1, label: 'A' }, { x: 1.5, y: 3.4664, label: 'B' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`לישרים מקבילים יש שיפועים שווים, ולכן $f'(1)=5$.`, String.raw`$f'(x)=\dfrac ax+2x$.`],
      check: { kind: 'numeric', answer: 3.0, verify: 'root("x/1+2*1-5", -10, 10)' },
      short: String.raw`$f'(x)=\dfrac ax+2x$; $f'(1)=a+2=5$, ולכן $a=3$.`,
      full: [
        String.raw`$f'(x)=a\cdot\dfrac1x+2x=\dfrac ax+2x$.`,
        String.raw`שיפוע הישר $y=5x+7$ הוא $5$, ולכן $f'(1)=5$.`,
        String.raw`$\dfrac a1+2\cdot1=5$, כלומר $a=3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`המשיק בנקודה $A$ חותך את ציר $y$ בנקודה $C$. מצאו את שיעור ה-$y$ של $C$.`,
      hints: [String.raw`חשבו את $f(1)$; זכרו ש-$\ln1=0$.`, String.raw`המשיק עובר דרך $A(1,1)$ ושיפועו $5$.`],
      check: { kind: 'numeric', answer: -4.0, verify: '(3*log(1)+1^2)-5*1' },
      short: String.raw`$f(1)=3\ln1+1=1$; המשיק: $y=5x-4$, ולכן $y_C=-4$.`,
      full: [
        String.raw`$f(1)=3\ln1+1^2=0+1=1$, ולכן $A(1,1)$.`,
        String.raw`משוואת המשיק: $y-1=5(x-1)$, כלומר $y=5x-4$.`,
        String.raw`ב-$x=0$: $y=-4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`על גרף הפונקציה יש נקודה נוספת, $B$, שבה המשיק מקביל לישר $y=5x+7$. מצאו את שיעור ה-$x$ של $B$.`,
      hints: [String.raw`פתרו את המשוואה $f'(x)=5$ בתחום $x>0$.`, String.raw`$\dfrac3x+2x=5$. הכפילו ב-$x$ וקבלו משוואה ריבועית.`],
      check: { kind: 'numeric', answer: 1.5, verify: 'root(concat(string(derivative("3*log(x)+x^2", "x")), "-5"), 1.2, 3)' },
      short: String.raw`$\dfrac3x+2x=5\ \Rightarrow\ 2x^2-5x+3=0\ \Rightarrow\ x=1$ או $x=1.5$; הנקודה הנוספת: $x=1.5$.`,
      full: [
        String.raw`$f'(x)=5$: $\dfrac3x+2x=5$.`,
        String.raw`מכפילים ב-$x$ ($x>0$): $3+2x^2=5x$, כלומר $2x^2-5x+3=0$.`,
        String.raw`$x=\dfrac{5\pm\sqrt{25-24}}{4}$, כלומר $x=1$ או $x=1.5$.`,
        String.raw`$x=1$ היא הנקודה $A$, ולכן שיעור ה-$x$ של $B$ הוא $1.5$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'c5d-9',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-second-derivative', 'calc-foundations'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{e^x}{x^2+3}$, המוגדרת לכל $x$. גרף הפונקציה חותך את ציר $y$ בנקודה $A$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-3.5, 3.6], yRange: [-0.5, 2.6], functions: [{ expr: 'exp(x)/(x^2+3)', label: 'f' }], points: [{ x: 0, y: 0.3333, label: 'A' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3.5, 3.6],
    yRange: [-0.5, 2.6],
    functions: [{ expr: 'exp(x)/(x^2+3)', label: 'f' }, { expr: 'x/3+1/3', dashed: true }],
    shade: [{ between: 'x/3+1/3', from: -1, to: 0 }],
    points: [{ x: 0, y: 0.3333, label: 'A' }, { x: -1, y: 0, label: 'B' }, { x: 1, y: 0.6796 }, { x: 3, y: 1.6738 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהביטויים הבאים הוא $f'(x)$?`,
      hints: [String.raw`גזרו לפי כלל המנה: $u=e^x$, $v=x^2+3$.`, String.raw`המונה של הנגזרת: $e^x(x^2+3)-e^x\cdot2x$. הוציאו $e^x$ גורם משותף.`],
      check: {
        kind: 'choice',
        options: [String.raw`$\dfrac{e^x}{2x}$`, String.raw`$\dfrac{e^x(x^2-2x+3)}{(x^2+3)^2}$`, String.raw`$\dfrac{e^x(x^2+2x+3)}{(x^2+3)^2}$`, String.raw`$\dfrac{e^x(x^2-2x+3)}{x^2+3}$`],
        correct: 1,
      },
      short: String.raw`$f'(x)=\dfrac{e^x(x^2+3)-e^x\cdot2x}{(x^2+3)^2}=\dfrac{e^x(x^2-2x+3)}{(x^2+3)^2}$.`,
      full: [
        String.raw`$u=e^x$, $u'=e^x$; $v=x^2+3$, $v'=2x$.`,
        String.raw`$f'(x)=\dfrac{u'v-uv'}{v^2}=\dfrac{e^x(x^2+3)-e^x\cdot2x}{(x^2+3)^2}$.`,
        String.raw`$f'(x)=\dfrac{e^x(x^2-2x+3)}{(x^2+3)^2}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו שאין לגרף הפונקציה משיק שמקביל לציר $x$, ושהפונקציה עולה לכל $x$.`,
      hints: [String.raw`משיק מקביל לציר $x$ דורש $f'(x)=0$. בדקו את הסימן של כל גורם בנגזרת.`, String.raw`חשבו את הדיסקרימיננטה של $x^2-2x+3$.`],
      check: { kind: 'self' },
      short: String.raw`$e^x>0$, $(x^2+3)^2>0$, ול-$x^2-2x+3$ דיסקרימיננטה $-8<0$ ומקדם מוביל חיובי, ולכן $f'(x)>0$ לכל $x$.`,
      full: [
        String.raw`$e^x>0$ לכל $x$, ו-$(x^2+3)^2>0$ לכל $x$.`,
        String.raw`$x^2-2x+3$: $\Delta=(-2)^2-4\cdot1\cdot3=-8<0$, והמקדם של $x^2$ חיובי, ולכן הביטוי חיובי לכל $x$. (דרך אחרת: $x^2-2x+3=(x-1)^2+2>0$.)`,
        String.raw`לכן $f'(x)>0$ לכל $x$: הנגזרת לא מתאפסת, כלומר אין משיק מקביל לציר $x$.`,
        String.raw`הנגזרת חיובית לכל $x$, ולכן הפונקציה עולה לכל $x$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`המשיק לגרף הפונקציה בנקודה $A$ חותך את ציר $x$ בנקודה $B$. מצאו את שיעור ה-$x$ של $B$.`,
      hints: [String.raw`מצאו את $f(0)$ ואת $f'(0)$.`, String.raw`$f(0)=\dfrac13$ ו-$f'(0)=\dfrac{3}{9}=\dfrac13$. כתבו את משוואת המשיק והציבו $y=0$.`],
      check: { kind: 'numeric', answer: -1.0, verify: '0 - (exp(0)/(0^2+3))/deriv("exp(x)/(x^2+3)", 0)' },
      short: String.raw`$A\!\left(0,\tfrac13\right)$, $f'(0)=\tfrac13$; המשיק: $y=\tfrac13x+\tfrac13$, וב-$y=0$: $x=-1$.`,
      full: [
        String.raw`$f(0)=\dfrac{e^0}{0+3}=\dfrac13$, ולכן $A\!\left(0,\tfrac13\right)$.`,
        String.raw`$f'(0)=\dfrac{e^0\cdot(0-0+3)}{(0+3)^2}=\dfrac39=\dfrac13$.`,
        String.raw`משוואת המשיק: $y=\dfrac13x+\dfrac13$.`,
        String.raw`מציבים $y=0$: $\dfrac13x=-\dfrac13$, ולכן $x=-1$, כלומר $B(-1,0)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המשולש $AOB$ ($O$ ראשית הצירים).`,
      hints: [String.raw`המשולש ישר זווית, והניצבים שלו נמצאים על הצירים.`, String.raw`$OA=\dfrac13$ ו-$OB=1$.`],
      check: { kind: 'numeric', answer: 0.1666666667, verify: '0.5*(exp(0)/3)*abs((exp(0)/3)/deriv("exp(x)/(x^2+3)", 0))' },
      short: String.raw`$S=\dfrac{OA\cdot OB}{2}=\dfrac{\frac13\cdot1}{2}=\dfrac16$.`,
      full: [
        String.raw`$OA=\dfrac13$ (על ציר $y$) ו-$OB=1$ (על ציר $x$), והזווית $AOB$ ישרה.`,
        String.raw`$S=\dfrac{OA\cdot OB}{2}=\dfrac{\frac13\cdot1}{2}=\dfrac16\approx0.17$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`בשתי נקודות על גרף הפונקציה שיפוע המשיק שווה למחצית מערך הפונקציה באותה נקודה, כלומר $f'(x)=\dfrac12f(x)$. מצאו את שיעור ה-$x$ **הגדול** מבין שיעורי ה-$x$ של שתי הנקודות.`,
      hints: [
        String.raw`כתבו את המשוואה $\dfrac{e^x(x^2-2x+3)}{(x^2+3)^2}=\dfrac{e^x}{2(x^2+3)}$.`,
        String.raw`חלקו ב-$e^x$ והכפילו ב-$2(x^2+3)^2$; שניהם חיוביים לכל $x$.`,
        String.raw`מקבלים $2(x^2-2x+3)=x^2+3$.`,
      ],
      check: { kind: 'numeric', answer: 3.0, verify: 'root(concat(string(derivative("exp(x)/(x^2+3)", "x")), "-0.5*exp(x)/(x^2+3)"), 2, 5)' },
      short: String.raw`$2(x^2-2x+3)=x^2+3\ \Rightarrow\ x^2-4x+3=0\ \Rightarrow\ x=1$ או $x=3$. הגדול: $x=3$.`,
      full: [
        String.raw`$\dfrac{e^x(x^2-2x+3)}{(x^2+3)^2}=\dfrac12\cdot\dfrac{e^x}{x^2+3}$.`,
        String.raw`מחלקים ב-$e^x>0$ ומכפילים ב-$2(x^2+3)^2>0$: $2(x^2-2x+3)=x^2+3$.`,
        String.raw`$2x^2-4x+6=x^2+3$, כלומר $x^2-4x+3=0$.`,
        String.raw`$(x-1)(x-3)=0$, כלומר $x=1$ או $x=3$. שיעור ה-$x$ הגדול הוא $3$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'c5d-10',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-second-derivative', 'calc-foundations'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln(x^2-3)$. גרף הפונקציה חותך את ציר $x$ בנקודות $A$ ו-$B$, כאשר $A$ בצד החיובי של ציר $x$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    xRange: [-4.5, 4.5],
    yRange: [-9.5, 3.5],
    functions: [{ expr: 'log(x^2-3)', domain: [1.7335, 4.5], label: 'f' }, { expr: 'log(x^2-3)', domain: [-4.5, -1.7335] }],
    points: [{ x: 2, y: 0, label: 'A' }, { x: -2, y: 0, label: 'B' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4.5, 4.5],
    yRange: [-9.5, 3.5],
    functions: [
      { expr: 'log(x^2-3)', domain: [1.7335, 4.5], label: 'f' },
      { expr: 'log(x^2-3)', domain: [-4.5, -1.7335] },
      { expr: '4*x-8', domain: [-0.3, 2.8], dashed: true },
      { expr: '-4*x-8', domain: [-2.8, 0.3], dashed: true },
    ],
    asymptotes: [{ x: 1.7321 }, { x: -1.7321 }],
    points: [{ x: 2, y: 0, label: 'A' }, { x: -2, y: 0, label: 'B' }, { x: 0, y: -8, label: 'C' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`הביטוי שבתוך ה-$\ln$ חייב להיות חיובי.`, String.raw`פתרו את האי-שוויון הריבועי $x^2-3>0$.`],
      check: { kind: 'choice', options: [String.raw`$x>\sqrt3$`, String.raw`$x\ne\pm\sqrt3$`, String.raw`$-\sqrt3<x<\sqrt3$`, String.raw`$x<-\sqrt3$ או $x>\sqrt3$`], correct: 3 },
      short: String.raw`$x^2-3>0\ \Rightarrow\ x<-\sqrt3$ או $x>\sqrt3$.`,
      full: [
        String.raw`$\ln$ מוגדר רק לביטוי חיובי: $x^2-3>0$.`,
        String.raw`$x^2-3$ היא פרבולה ישרה שמתאפסת ב-$x=\pm\sqrt3$, ולכן היא חיובית מחוץ לשורשים.`,
        String.raw`תחום ההגדרה: $x<-\sqrt3$ או $x>\sqrt3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיפוע המשיק לגרף הפונקציה בנקודה $A$.`,
      hints: [String.raw`מצאו קודם את $A$: פתרו $\ln(x^2-3)=0$, כלומר $x^2-3=1$.`, String.raw`$A(2,0)$, ו-$f'(x)=\dfrac{2x}{x^2-3}$.`],
      check: { kind: 'numeric', answer: 4.0, verify: 'deriv("log(x^2-3)", root("log(x^2-3)", 1.8, 4))' },
      short: String.raw`$x^2-3=1\ \Rightarrow\ A(2,0)$; $f'(x)=\dfrac{2x}{x^2-3}$, ולכן $f'(2)=\dfrac41=4$.`,
      full: [
        String.raw`$\ln(x^2-3)=0\ \Rightarrow\ x^2-3=1\ \Rightarrow\ x=\pm2$. שתי הנקודות בתחום, ולכן $A(2,0)$ ו-$B(-2,0)$.`,
        String.raw`$f'(x)=\dfrac{(x^2-3)'}{x^2-3}=\dfrac{2x}{x^2-3}$.`,
        String.raw`$f'(2)=\dfrac{4}{4-3}=4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`המשיק בנקודה $A$ חותך את ציר $y$ בנקודה $C$. מצאו את שיעור ה-$y$ של $C$.`,
      hints: [String.raw`המשיק עובר דרך $A(2,0)$ ושיפועו $4$.`],
      check: { kind: 'numeric', answer: -8.0, verify: 'log(2^2-3)-deriv("log(x^2-3)", 2)*2' },
      short: String.raw`המשיק: $y=4(x-2)=4x-8$, ולכן $C(0,-8)$.`,
      full: [String.raw`משוואת המשיק: $y-0=4(x-2)$, כלומר $y=4x-8$.`, String.raw`ב-$x=0$: $y=-8$, כלומר $C(0,-8)$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`הסבירו מדוע הפונקציה זוגית, ומצאו את שיפוע המשיק לגרף הפונקציה בנקודה $B$.`,
      hints: [String.raw`פונקציה זוגית מקיימת $f(-x)=f(x)$ לכל $x$ בתחום, והגרף שלה סימטרי ביחס לציר $y$.`, String.raw`אפשר להציב $x=-2$ בנגזרת, או להשתמש בסימטריה: המשיק ב-$B$ הוא השיקוף של המשיק ב-$A$.`],
      check: { kind: 'numeric', answer: -4.0, verify: 'deriv("log(x^2-3)", root("log(x^2-3)", -4, -1.8))' },
      short: String.raw`$f(-x)=\ln((-x)^2-3)=f(x)$ והתחום סימטרי, ולכן $f$ זוגית; $f'(-2)=\dfrac{-4}{1}=-4$.`,
      full: [
        String.raw`התחום סימטרי ביחס ל-$0$, ו-$f(-x)=\ln\left((-x)^2-3\right)=\ln(x^2-3)=f(x)$. לכן הפונקציה זוגית.`,
        String.raw`$f'(-2)=\dfrac{2\cdot(-2)}{(-2)^2-3}=\dfrac{-4}{1}=-4$.`,
        String.raw`זה מתאים לסימטריה: שיקוף ביחס לציר $y$ הופך את סימן השיפוע.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המשולש שנוצר בין המשיק בנקודה $A$, המשיק בנקודה $B$ וציר $x$.`,
      hints: [String.raw`היכן נפגשים שני המשיקים? השתמשו בסימטריה או השוו את המשוואות.`, String.raw`המשיק ב-$B$: $y=-4x-8$. שני המשיקים נפגשים ב-$C(0,-8)$, וקודקודי המשולש הם $A$, $B$, $C$.`],
      check: { kind: 'numeric', answer: 16.0, verify: '0.5*(2-(-2))*abs(log(2^2-3)-deriv("log(x^2-3)", 2)*2)' },
      short: String.raw`המשיקים $y=4x-8$ ו-$y=-4x-8$ נפגשים ב-$C(0,-8)$; $S=\dfrac{AB\cdot OC}{2}=\dfrac{4\cdot8}{2}=16$.`,
      full: [
        String.raw`המשיק ב-$B(-2,0)$: $y=-4(x+2)=-4x-8$.`,
        String.raw`נקודת המפגש של המשיקים: $4x-8=-4x-8\ \Rightarrow\ x=0$, $y=-8$. זו הנקודה $C(0,-8)$.`,
        String.raw`בסיס המשולש: $AB=2-(-2)=4$ על ציר $x$. הגובה לבסיס: המרחק של $C$ מציר $x$, כלומר $8$.`,
        String.raw`$S=\dfrac{4\cdot8}{2}=16$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'c5d-11',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-second-derivative', 'calc-function-relations'],
  intro: String.raw`נתונה הפונקציה $f(x)=(ax+b)e^x$ ($a$ ו-$b$ פרמטרים). הישר $y=3x+1$ משיק לגרף הפונקציה בנקודה שבה $x=0$. בשרטוט מוצגים קטע קצר מגרף הפונקציה והישר $y=3x+1$.`,
  diagram: {
    kind: 'plot',
    xRange: [-3.5, 1.5],
    yRange: [-1.5, 5.2],
    functions: [{ expr: '(2*x+1)*exp(x)', domain: [-0.45, 0.7], label: 'f' }, { expr: '3*x+1', domain: [-0.8, 1.2], dashed: true }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3.5, 1.5],
    yRange: [-1.5, 5.2],
    functions: [{ expr: '(2*x+1)*exp(x)', label: 'f' }, { expr: '3*x+1', dashed: true }, { expr: '-2*exp(-1.5)', dashed: true }],
    points: [{ x: 0, y: 1 }, { x: -1.5, y: -0.4463 }, { x: -0.4821, y: -0.4463 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $b$.`,
      hints: [String.raw`נקודת ההשקה נמצאת גם על המשיק וגם על גרף הפונקציה.`, String.raw`על המשיק: ב-$x=0$, $y=1$. לכן $f(0)=1$.`],
      check: { kind: 'numeric', answer: 1.0, verify: '(3*0+1)/exp(0)' },
      short: String.raw`נקודת ההשקה $(0,1)$; $f(0)=b\cdot e^0=b$, ולכן $b=1$.`,
      full: [String.raw`ב-$x=0$ המשיק עובר ב-$y=3\cdot0+1=1$, ולכן נקודת ההשקה היא $(0,1)$.`, String.raw`$f(0)=(a\cdot0+b)e^0=b$.`, String.raw`$b=1$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $a$.`,
      hints: [String.raw`שיפוע המשיק הוא $3$, ולכן $f'(0)=3$.`, String.raw`לפי כלל המכפלה: $f'(x)=a\cdot e^x+(ax+b)e^x=(ax+a+b)e^x$.`],
      check: { kind: 'numeric', answer: 2.0, verify: '3/exp(0)-(3*0+1)/exp(0)' },
      short: String.raw`$f'(x)=(ax+a+b)e^x$; $f'(0)=a+b=3$, ולכן $a=2$.`,
      full: [
        String.raw`$f'(x)=(ax+b)'\cdot e^x+(ax+b)\cdot(e^x)'=ae^x+(ax+b)e^x=(ax+a+b)e^x$.`,
        String.raw`$f'(0)=(a+b)e^0=a+b$.`,
        String.raw`שיפוע המשיק הוא $3$: $a+b=3$, ומכיוון ש-$b=1$ מקבלים $a=2$. כלומר $f(x)=(2x+1)e^x$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`בנקודה $P$ שעל גרף הפונקציה המשיק מקביל לציר $x$. מצאו את שיעור ה-$x$ של $P$.`,
      hints: [String.raw`פתרו $f'(x)=0$.`, String.raw`$f'(x)=(2x+3)e^x$, ו-$e^x$ לא מתאפס.`],
      check: { kind: 'numeric', answer: -1.5, verify: 'root(string(derivative("(2*x+1)*exp(x)", "x")), -3, 0)' },
      short: String.raw`$f'(x)=(2x+3)e^x=0\ \Rightarrow\ x=-1.5$.`,
      full: [String.raw`$f'(x)=(2x+2+1)e^x=(2x+3)e^x$.`, String.raw`$e^x>0$ לכל $x$, ולכן $f'(x)=0$ רק כאשר $2x+3=0$.`, String.raw`$x=-1.5$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`המשיק בנקודה $P$ והישר $y=3x+1$ נחתכים בנקודה $Q$. מצאו את שיעור ה-$x$ של $Q$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`המשיק ב-$P$ מקביל לציר $x$, ולכן משוואתו $y=f(-1.5)$.`, String.raw`$f(-1.5)=-2e^{-1.5}$. פתרו $3x+1=-2e^{-1.5}$.`],
      check: { kind: 'numeric', answer: -0.4820867734, tol: 0.01, verify: '((2*(-1.5)+1)*exp(-1.5)-1)/3' },
      short: String.raw`המשיק ב-$P$: $y=f(-1.5)=-2e^{-1.5}\approx-0.446$; $3x+1=-2e^{-1.5}\ \Rightarrow\ x\approx-0.48$.`,
      full: [
        String.raw`$f(-1.5)=(2\cdot(-1.5)+1)e^{-1.5}=-2e^{-1.5}\approx-0.446$.`,
        String.raw`המשיק ב-$P$ מקביל לציר $x$, ולכן משוואתו $y=-2e^{-1.5}$.`,
        String.raw`חיתוך עם $y=3x+1$: $3x+1=-2e^{-1.5}$.`,
        String.raw`$x=\dfrac{-2e^{-1.5}-1}{3}\approx\dfrac{-1.446}{3}\approx-0.48$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את $f''(0)$.`,
      hints: [String.raw`גזרו את $f'(x)=(2x+3)e^x$ פעם נוספת, לפי כלל המכפלה.`, String.raw`$f''(x)=2e^x+(2x+3)e^x=(2x+5)e^x$.`],
      check: { kind: 'numeric', answer: 5.0, verify: 'deriv(string(derivative("(2*x+1)*exp(x)", "x")), 0)' },
      short: String.raw`$f''(x)=(2x+5)e^x$, ולכן $f''(0)=5$.`,
      full: [
        String.raw`$f''(x)=(2x+3)'\cdot e^x+(2x+3)\cdot e^x=2e^x+(2x+3)e^x=(2x+5)e^x$.`,
        String.raw`$f''(0)=5e^0=5$.`,
        String.raw`מכיוון ש-$f''(0)>0$, הפונקציה קעורה כלפי מעלה ($\cup$) בסביבת $x=0$, והגרף שם נמצא מעל המשיק $y=3x+1$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'c5d-12',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-derivatives', 'calc-second-derivative', 'calc-function-relations'],
  intro: String.raw`נתונה הפונקציה $f(x)=\ln(e^x+1)$, המוגדרת לכל $x$. גרף הפונקציה חותך את ציר $y$ בנקודה $A$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-4, 4], yRange: [-1, 4.2], functions: [{ expr: 'log(exp(x)+1)', domain: [-0.5, 0.5], label: 'f' }], points: [{ x: 0, y: 0.6931, label: 'A' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 4],
    yRange: [-1, 4.2],
    functions: [{ expr: 'log(exp(x)+1)', label: 'f' }, { expr: 'x/2+log(2)', dashed: true }],
    points: [{ x: 0, y: 0.6931, label: 'A' }, { x: -1.3863, y: 0, label: 'B' }, { x: 1.0986, y: 1.3863, label: 'C' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהביטויים הבאים הוא $f'(x)$?`,
      hints: [String.raw`פונקציה מורכבת: $\ln$ של הביטוי $u=e^x+1$.`, String.raw`$\left(\ln u\right)'=\dfrac{u'}{u}$, ו-$(e^x+1)'=e^x$.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac{e^x}{e^x+1}$`, String.raw`$\dfrac{1}{e^x+1}$`, String.raw`$\dfrac{1}{e^x}+1$`, String.raw`$\dfrac{xe^{x-1}}{e^x+1}$`], correct: 0 },
      short: String.raw`$f'(x)=\dfrac{(e^x+1)'}{e^x+1}=\dfrac{e^x}{e^x+1}$.`,
      full: [
        String.raw`$u=e^x+1$, $u'=e^x$.`,
        String.raw`$f'(x)=\dfrac{u'}{u}=\dfrac{e^x}{e^x+1}$.`,
        String.raw`הטעויות שבהצעות האחרות: שכחת הנגזרת הפנימית; הפיכת כל מחובר בנפרד (אין כלל כזה); גזירת $e^x$ כאילו היא פונקציית חזקה.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו שהשיפוע של כל משיק לגרף הפונקציה גדול מ-$0$ וקטן מ-$1$.`,
      hints: [String.raw`בדקו את הסימן של המונה ושל המכנה של $f'(x)$.`, String.raw`השוו בין המונה $e^x$ לבין המכנה $e^x+1$.`],
      check: { kind: 'self' },
      short: String.raw`$e^x>0$ ו-$e^x+1>0$, ולכן $f'(x)>0$; המונה קטן מהמכנה ($e^x<e^x+1$), ולכן $f'(x)<1$.`,
      full: [
        String.raw`שיפוע המשיק בנקודה הוא $f'(x)=\dfrac{e^x}{e^x+1}$.`,
        String.raw`$e^x>0$ לכל $x$, ולכן גם $e^x+1>0$, והמנה חיובית: $f'(x)>0$.`,
        String.raw`$e^x<e^x+1$ לכל $x$, ושניהם חיוביים, ולכן $\dfrac{e^x}{e^x+1}<1$.`,
        String.raw`דרך אחרת: $f'(x)=1-\dfrac{1}{e^x+1}$, ו-$0<\dfrac{1}{e^x+1}<1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`המשיק לגרף הפונקציה בנקודה $A$ חותך את ציר $x$ בנקודה $B$. מצאו את שיעור ה-$x$ של $B$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$f(0)=\ln(e^0+1)=\ln2$, ו-$f'(0)=\dfrac{1}{1+1}$.`, String.raw`המשיק: $y=\dfrac12x+\ln2$. הציבו $y=0$.`],
      check: { kind: 'numeric', answer: -1.386294361, tol: 0.01, verify: '0 - log(exp(0)+1)/deriv("log(exp(x)+1)", 0)' },
      short: String.raw`$A(0,\ln2)$, $f'(0)=\tfrac12$; המשיק: $y=\tfrac12x+\ln2$, וב-$y=0$: $x=-2\ln2\approx-1.39$.`,
      full: [
        String.raw`$f(0)=\ln(e^0+1)=\ln2$, ולכן $A(0,\ln2)$.`,
        String.raw`$f'(0)=\dfrac{e^0}{e^0+1}=\dfrac12$.`,
        String.raw`משוואת המשיק: $y=\dfrac12x+\ln2$.`,
        String.raw`מציבים $y=0$: $\dfrac12x=-\ln2$, ולכן $x=-2\ln2\approx-1.39$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`בנקודה $C$ שעל גרף הפונקציה שיפוע המשיק הוא $\dfrac34$. מצאו את שיעור ה-$x$ של $C$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`פתרו את המשוואה $\dfrac{e^x}{e^x+1}=\dfrac34$.`, String.raw`הכפילו בהצלבה: $4e^x=3e^x+3$.`],
      check: { kind: 'numeric', answer: 1.098612289, tol: 0.01, verify: 'root(concat(string(derivative("log(exp(x)+1)", "x")), "-3/4"), 0, 3)' },
      short: String.raw`$4e^x=3(e^x+1)\ \Rightarrow\ e^x=3\ \Rightarrow\ x=\ln3\approx1.10$.`,
      full: [
        String.raw`$\dfrac{e^x}{e^x+1}=\dfrac34$.`,
        String.raw`$4e^x=3(e^x+1)=3e^x+3$, ולכן $e^x=3$.`,
        String.raw`$x=\ln3\approx1.10$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את $f''(x)$, וקבעו איזו מהטענות הבאות נכונה.`,
      hints: [String.raw`גזרו את $f'(x)=\dfrac{e^x}{e^x+1}$ לפי כלל המנה.`, String.raw`$f''(x)=\dfrac{e^x(e^x+1)-e^x\cdot e^x}{(e^x+1)^2}$. פשטו את המונה וקבעו את סימנו.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`הפונקציה קעורה כלפי מטה ($\cap$) לכל $x$`,
          String.raw`הפונקציה קעורה כלפי מעלה ($\cup$) עבור $x>0$ וקעורה כלפי מטה ($\cap$) עבור $x<0$`,
          String.raw`הפונקציה קעורה כלפי מעלה ($\cup$) לכל $x$`,
        ],
        correct: 2,
      },
      short: String.raw`$f''(x)=\dfrac{e^x}{(e^x+1)^2}>0$ לכל $x$, ולכן הפונקציה קעורה כלפי מעלה ($\cup$) לכל $x$.`,
      full: [
        String.raw`$u=e^x$, $u'=e^x$; $v=e^x+1$, $v'=e^x$.`,
        String.raw`$f''(x)=\dfrac{e^x(e^x+1)-e^x\cdot e^x}{(e^x+1)^2}=\dfrac{e^{2x}+e^x-e^{2x}}{(e^x+1)^2}=\dfrac{e^x}{(e^x+1)^2}$.`,
        String.raw`המונה והמכנה חיוביים לכל $x$, ולכן $f''(x)>0$ לכל $x$.`,
        String.raw`הפונקציה קעורה כלפי מעלה ($\cup$) לכל $x$, ואין לה נקודות פיתול. זה מתאים לסעיף ב: השיפוע עולה מערכים קרובים ל-$0$ לערכים קרובים ל-$1$.`,
      ],
    },
  ],
};

export const calc582Derivatives: ExerciseSet = {
  id: 'calc582-derivatives',
  questionnaire: '35582',
  title: 'נגזרות של eˣ ו-ln x',
  topicIds: ['differential-integral'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
