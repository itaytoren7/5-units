import type { Exercise, ExerciseSet } from './types';

/**
 * סט: חישוב שטחים, בסיס (שאלון 35581).
 * שטח בין גרף לציר x (פונקציה חיובית, שלילית ומחליפה סימן) ושטח בין גרף לישר.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 */

const T = 'integral-calculus';

const e1: Exercise = {
  id: 'cab-1',
  level: 1,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=3x^2+2$. בשרטוט מסומן השטח המוגבל בין גרף הפונקציה, ציר ה-$x$ והישרים $x=1$ ו-$x=2$.`,
  diagram: { kind: 'plot', xRange: [-0.5, 2.6], yRange: [-1, 18], functions: [{ expr: '3*x^2+2', label: 'f' }], shade: [{ between: '3*x^2+2', from: 1, to: 2 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המסומן.`,
      hints: [String.raw`הפונקציה חיובית לכל $x$, ולכן השטח שווה לאינטגרל המסוים של $f$ בין $x=1$ ל-$x=2$.`, String.raw`פונקציה קדומה של $3x^2+2$ היא $x^3+2x$. הציבו את הגבול העליון והחסירו את ההצבה של הגבול התחתון.`],
      check: { kind: 'numeric', answer: 9, verify: "integrate('3*x^2+2', 1, 2)" },
      short: String.raw`$S=\displaystyle\int_1^2(3x^2+2)\,dx=\Big[x^3+2x\Big]_1^2=12-3=9$.`,
      full: [
        String.raw`$f(x)=3x^2+2>0$ לכל $x$, ולכן הגרף מעל ציר ה-$x$ והשטח הוא $S=\displaystyle\int_1^2(3x^2+2)\,dx$.`,
        String.raw`פונקציה קדומה: $F(x)=x^3+2x$.`,
        String.raw`$S=F(2)-F(1)=(8+4)-(1+2)=9$ יחידות שטח.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cab-2',
  level: 1,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=6x-x^2$. גרף הפונקציה חותך את ציר ה-$x$ בראשית הצירים ובנקודה $A(6,0)$. בשרטוט מסומן השטח המוגבל בין גרף הפונקציה לציר ה-$x$.`,
  diagram: { kind: 'plot', xRange: [-1, 7], yRange: [-3, 10], functions: [{ expr: '6*x-x^2', label: 'f' }], shade: [{ between: '6*x-x^2', from: 0, to: 6 }], points: [{ x: 6, y: 0, label: 'A' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המסומן.`,
      hints: [String.raw`גבולות האינטגרל הם שיעורי ה-$x$ של נקודות החיתוך עם ציר ה-$x$: $0$ ו-$6$. בתחום הזה הגרף מעל הציר.`, String.raw`פונקציה קדומה של $6x-x^2$ היא $3x^2-\dfrac{x^3}{3}$.`],
      check: { kind: 'numeric', answer: 36, verify: "integrate('6*x-x^2', 0, 6)" },
      short: String.raw`$S=\displaystyle\int_0^6(6x-x^2)\,dx=\Big[3x^2-\dfrac{x^3}{3}\Big]_0^6=108-72=36$.`,
      full: [
        String.raw`בתחום $0<x<6$ מתקיים $f(x)=x(6-x)>0$, ולכן $S=\displaystyle\int_0^6(6x-x^2)\,dx$.`,
        String.raw`פונקציה קדומה: $F(x)=3x^2-\dfrac{x^3}{3}$.`,
        String.raw`$S=F(6)-F(0)=\left(108-\dfrac{216}{3}\right)-0=108-72=36$ יחידות שטח.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cab-3',
  level: 1,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-8$. גרף הפונקציה חותך את ציר ה-$x$ בנקודה $A(2,0)$. בשרטוט מסומן השטח המוגבל בין גרף הפונקציה, ציר ה-$x$ וציר ה-$y$.`,
  diagram: { kind: 'plot', xRange: [-1, 2.8], yRange: [-10, 8], functions: [{ expr: 'x^3-8', label: 'f' }], shade: [{ between: 'x^3-8', from: 0, to: 2 }], points: [{ x: 2, y: 0, label: 'A' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המסומן.`,
      hints: [String.raw`שימו לב: בתחום $0\le x\le 2$ הגרף נמצא מתחת לציר ה-$x$, ולכן האינטגרל המסוים של $f$ שלילי. שטח הוא תמיד חיובי.`, String.raw`$S=-\displaystyle\int_0^2(x^3-8)\,dx=\displaystyle\int_0^2(8-x^3)\,dx$.`],
      check: { kind: 'numeric', answer: 12, verify: "-integrate('x^3-8', 0, 2)" },
      short: String.raw`הגרף מתחת לציר, לכן $S=\displaystyle\int_0^2(8-x^3)\,dx=\Big[8x-\dfrac{x^4}{4}\Big]_0^2=16-4=12$.`,
      full: [
        String.raw`בתחום $0\le x<2$ מתקיים $x^3<8$, כלומר $f(x)<0$ והגרף מתחת לציר ה-$x$.`,
        String.raw`כשהגרף מתחת לציר, השטח הוא מינוס האינטגרל: $S=-\displaystyle\int_0^2(x^3-8)\,dx=\displaystyle\int_0^2(8-x^3)\,dx$.`,
        String.raw`$S=\Big[8x-\dfrac{x^4}{4}\Big]_0^2=(16-4)-0=12$ יחידות שטח. (האינטגרל עצמו שווה $-12$.)`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cab-4',
  level: 1,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונים הפונקציה $f(x)=x^2$ והישר $y=2x$. הגרפים נחתכים בראשית הצירים ובנקודה $A(2,4)$. בשרטוט מסומן השטח המוגבל בין גרף הפונקציה לישר.`,
  diagram: { kind: 'plot', xRange: [-1, 3], yRange: [-1, 7], functions: [{ expr: 'x^2', label: 'f' }, { expr: '2*x', label: 'y=2x' }], shade: [{ between: ['2*x', 'x^2'], from: 0, to: 2 }], points: [{ x: 2, y: 4, label: 'A' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את השטח המסומן.`,
      hints: [String.raw`שטח בין שני גרפים: אינטגרל של (העליון פחות התחתון) בין שיעורי ה-$x$ של נקודות החיתוך.`, String.raw`בתחום $0<x<2$ הישר מעל הפרבולה, ולכן $S=\displaystyle\int_0^2(2x-x^2)\,dx$.`],
      check: { kind: 'numeric', answer: 1.33333333333, verify: "integrate('2*x-x^2', 0, 2)" },
      short: String.raw`$S=\displaystyle\int_0^2(2x-x^2)\,dx=\Big[x^2-\dfrac{x^3}{3}\Big]_0^2=4-\dfrac83=\dfrac43$.`,
      full: [
        String.raw`בתחום $0<x<2$ הישר מעל הפרבולה (למשל ב-$x=1$: $2>1$).`,
        String.raw`$S=\displaystyle\int_0^2\left(2x-x^2\right)dx=\Big[x^2-\dfrac{x^3}{3}\Big]_0^2$.`,
        String.raw`$S=\left(4-\dfrac83\right)-0=\dfrac43\approx 1.33$ יחידות שטח.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cab-5',
  level: 2,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^2-2x$ בתחום $0\le x\le 4$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-0.5, 4.6], yRange: [-2, 9], functions: [{ expr: 'x^2-2*x', label: 'f', domain: [0, 4] }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.5, 4.6], yRange: [-2, 9], functions: [{ expr: 'x^2-2*x', label: 'f', domain: [0, 4] }], shade: [{ between: 'x^2-2*x', from: 0, to: 2 }, { between: 'x^2-2*x', from: 2, to: 4 }], points: [{ x: 2, y: 0, label: '2' }], labels: [{ at: [1, -1.6], text: 'S₁' }, { at: [3.4, 1.5], text: 'S₂' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מלבד ראשית הצירים, גרף הפונקציה חותך את ציר ה-$x$ בנקודה נוספת. מצאו את שיעור ה-$x$ שלה.`,
      hints: [String.raw`פתרו את המשוואה $x^2-2x=0$.`, String.raw`הוציאו גורם משותף: $x(x-2)=0$.`],
      check: { kind: 'numeric', answer: 2, verify: "root('x^2-2*x', 1, 3)" },
      short: String.raw`$x(x-2)=0$, ולכן הנקודה הנוספת היא $(2,0)$.`,
      full: [
        String.raw`$x^2-2x=0\ \Rightarrow\ x(x-2)=0$.`,
        String.raw`$x=0$ או $x=2$. הנקודה הנוספת היא $(2,0)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $\displaystyle\int_0^4 f(x)\,dx$.`,
      hints: [String.raw`פונקציה קדומה של $x^2-2x$ היא $\dfrac{x^3}{3}-x^2$.`, String.raw`הציבו $x=4$ ו-$x=0$ והחסירו.`],
      check: { kind: 'numeric', answer: 5.33333333333, verify: "integrate('x^2-2*x', 0, 4)" },
      short: String.raw`$\Big[\dfrac{x^3}{3}-x^2\Big]_0^4=\dfrac{64}{3}-16=\dfrac{16}{3}$.`,
      full: [
        String.raw`פונקציה קדומה: $F(x)=\dfrac{x^3}{3}-x^2$.`,
        String.raw`$\displaystyle\int_0^4 f(x)\,dx=F(4)-F(0)=\dfrac{64}{3}-16=\dfrac{16}{3}\approx 5.33$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח הכולל המוגבל בין גרף הפונקציה, ציר ה-$x$ והישר $x=4$ (סכום השטחים שמתחת לציר ומעליו).`,
      hints: [String.raw`הפונקציה מחליפה סימן ב-$x=2$: היא שלילית בתחום $0<x<2$ וחיובית בתחום $2<x\le 4$. האינטגרל מסעיף ב אינו השטח.`, String.raw`פצלו בנקודת החיתוך: $S=-\displaystyle\int_0^2 f(x)\,dx+\displaystyle\int_2^4 f(x)\,dx$.`],
      check: { kind: 'numeric', answer: 8, verify: "-integrate('x^2-2*x', 0, 2)+integrate('x^2-2*x', 2, 4)" },
      short: String.raw`מפצלים ב-$x=2$: $S_1=\dfrac43$ (מתחת לציר), $S_2=\dfrac{20}{3}$ (מעל הציר), ולכן $S=8$.`,
      full: [
        String.raw`בתחום $0<x<2$: $f(x)=x(x-2)<0$. בתחום $2<x\le4$: $f(x)>0$. לכן מחשבים כל חלק בנפרד.`,
        String.raw`$\displaystyle\int_0^2 f(x)\,dx=F(2)-F(0)=\dfrac83-4=-\dfrac43$, ולכן $S_1=\dfrac43$.`,
        String.raw`$S_2=\displaystyle\int_2^4 f(x)\,dx=F(4)-F(2)=\dfrac{16}{3}-\left(-\dfrac43\right)=\dfrac{20}{3}$.`,
        String.raw`$S=S_1+S_2=\dfrac43+\dfrac{20}{3}=8$ יחידות שטח. האינטגרל מסעיף ב שווה $S_2-S_1=\dfrac{16}{3}$, כי החלק שמתחת לציר נספר בו בסימן מינוס.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cab-6',
  level: 2,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{8}{x^2}-2$ בתחום $x>0$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [0, 9], yRange: [-3, 8], functions: [{ expr: '8/x^2-2', label: 'f', domain: [0.9, 8.6] }], asymptotes: [{ x: 1 }, { x: 8 }], labels: [{ at: [1.5, 7.3], text: 'x=1' }, { at: [7.4, 7.3], text: 'x=8' }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 9], yRange: [-3, 8], functions: [{ expr: '8/x^2-2', label: 'f', domain: [0.9, 8.6] }], shade: [{ between: '8/x^2-2', from: 1, to: 2 }, { between: '8/x^2-2', from: 2, to: 8 }], points: [{ x: 2, y: 0, label: '2' }], labels: [{ at: [1.6, 2.6], text: 'S₁' }, { at: [5, -0.9], text: 'S₂' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך של גרף הפונקציה עם ציר ה-$x$.`,
      hints: [String.raw`פתרו $\dfrac{8}{x^2}-2=0$ בתחום $x>0$.`, String.raw`$\dfrac{8}{x^2}=2$, כלומר $x^2=4$.`],
      check: { kind: 'numeric', answer: 2, verify: "root('8/x^2-2', 1, 4)" },
      short: String.raw`$x^2=4$ ובתחום $x>0$ מתקבל $x=2$.`,
      full: [
        String.raw`$\dfrac{8}{x^2}=2\ \Rightarrow\ x^2=4$.`,
        String.raw`בתחום $x>0$: $x=2$. נקודת החיתוך היא $(2,0)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`איזה מהביטויים הבאים שווה לשטח הכולל המוגבל בין גרף הפונקציה, ציר ה-$x$ והישרים $x=1$ ו-$x=8$?`,
      hints: [String.raw`בדקו את סימן הפונקציה משני צידי נקודת החיתוך עם ציר ה-$x$.`, String.raw`בחלק שבו הגרף מתחת לציר האינטגרל שלילי, ולכן מחסירים אותו (או לוקחים ערך מוחלט).`],
      check: { kind: 'choice', options: [String.raw`$\displaystyle\int_1^8 f(x)\,dx$`, String.raw`$\displaystyle\int_1^2 f(x)\,dx+\displaystyle\int_2^8 f(x)\,dx$`, String.raw`$\displaystyle\int_1^2 f(x)\,dx-\displaystyle\int_2^8 f(x)\,dx$`, String.raw`$\displaystyle\int_2^8 f(x)\,dx-\displaystyle\int_1^2 f(x)\,dx$`], correct: 2 },
      short: String.raw`$f>0$ בתחום $1\le x<2$ ו-$f<0$ בתחום $2<x\le 8$, ולכן $S=\displaystyle\int_1^2 f\,dx-\displaystyle\int_2^8 f\,dx$.`,
      full: [
        String.raw`ב-$x=1$: $f(1)=6>0$. ב-$x=4$: $f(4)=\dfrac12-2<0$. הפונקציה חיובית משמאל ל-$x=2$ ושלילית מימינו.`,
        String.raw`בתחום $1\le x\le 2$ השטח הוא $\displaystyle\int_1^2 f(x)\,dx$. בתחום $2\le x\le 8$ השטח הוא $-\displaystyle\int_2^8 f(x)\,dx$.`,
        String.raw`$S=\displaystyle\int_1^2 f(x)\,dx-\displaystyle\int_2^8 f(x)\,dx$. שני הביטויים הראשונים שווים זה לזה ונותנים את האינטגרל, לא את השטח.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח הכולל הזה.`,
      hints: [String.raw`כתבו $\dfrac{8}{x^2}=8x^{-2}$. פונקציה קדומה של $x^{-2}$ היא $-x^{-1}$.`, String.raw`$F(x)=-\dfrac{8}{x}-2x$. חשבו $F(2)-F(1)$ ו-$F(8)-F(2)$.`],
      check: { kind: 'numeric', answer: 11, verify: "integrate('8/x^2-2', 1, 2)-integrate('8/x^2-2', 2, 8)" },
      short: String.raw`$F(x)=-\dfrac8x-2x$: $S_1=F(2)-F(1)=2$, $S_2=-(F(8)-F(2))=9$, ולכן $S=11$.`,
      full: [
        String.raw`פונקציה קדומה: $\displaystyle\int\left(8x^{-2}-2\right)dx=-8x^{-1}-2x+C$, כלומר $F(x)=-\dfrac{8}{x}-2x$.`,
        String.raw`$F(1)=-10$, $F(2)=-8$, $F(8)=-1-16=-17$.`,
        String.raw`$S_1=F(2)-F(1)=-8-(-10)=2$.`,
        String.raw`$\displaystyle\int_2^8 f(x)\,dx=F(8)-F(2)=-17-(-8)=-9$, ולכן $S_2=9$.`,
        String.raw`$S=S_1+S_2=2+9=11$ יחידות שטח.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cab-7',
  level: 2,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונים הפונקציה $f(x)=\dfrac12x^2-2x+3$ והישר $y=3$. הגרפים נחתכים בנקודה $A$ שעל ציר ה-$y$ ובנקודה נוספת $B$. בשרטוט מסומן השטח המוגבל בין גרף הפונקציה לישר.`,
  diagram: { kind: 'plot', xRange: [-1.5, 5.5], yRange: [-1, 7], functions: [{ expr: '0.5*x^2-2*x+3', label: 'f' }, { expr: '3', label: 'y=3' }], shade: [{ between: ['3', '0.5*x^2-2*x+3'], from: 0, to: 4 }], labels: [{ at: [-0.3, 3.5], text: 'A' }, { at: [4.3, 3.5], text: 'B' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $B$.`,
      hints: [String.raw`השוו בין הפונקציה לישר: $\dfrac12x^2-2x+3=3$.`, String.raw`$\dfrac12x^2-2x=0$, כלומר $\dfrac12x(x-4)=0$.`],
      check: { kind: 'numeric', answer: 4, verify: "root('0.5*x^2-2*x+3-3', 2, 6)" },
      short: String.raw`$\dfrac12x(x-4)=0$: $x=0$ היא הנקודה $A$, ולכן $x_B=4$.`,
      full: [
        String.raw`$\dfrac12x^2-2x+3=3\ \Rightarrow\ \dfrac12x^2-2x=0\ \Rightarrow\ \dfrac12x(x-4)=0$.`,
        String.raw`$x=0$ (הנקודה $A(0,3)$) או $x=4$. לכן $B(4,3)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המסומן.`,
      hints: [String.raw`בתחום שבין נקודות החיתוך הישר מעל הפרבולה. האינטגרל הוא של ההפרש $3-f(x)$.`, String.raw`$S=\displaystyle\int_0^4\left(2x-\dfrac12x^2\right)dx$, ופונקציה קדומה היא $x^2-\dfrac{x^3}{6}$.`],
      check: { kind: 'numeric', answer: 5.33333333333, verify: "integrate('3-(0.5*x^2-2*x+3)', 0, 4)" },
      short: String.raw`$S=\displaystyle\int_0^4\left(2x-\dfrac12x^2\right)dx=\Big[x^2-\dfrac{x^3}{6}\Big]_0^4=16-\dfrac{32}{3}=\dfrac{16}{3}$.`,
      full: [
        String.raw`בתחום $0<x<4$ הישר מעל הפרבולה (למשל $f(2)=1<3$).`,
        String.raw`$S=\displaystyle\int_0^4\left(3-f(x)\right)dx=\displaystyle\int_0^4\left(2x-\dfrac12x^2\right)dx$.`,
        String.raw`$S=\Big[x^2-\dfrac{x^3}{6}\Big]_0^4=16-\dfrac{64}{6}=\dfrac{16}{3}\approx 5.33$ יחידות שטח.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cab-8',
  level: 2,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=x^3-x^2-2x$ (ראו שרטוט). גרף הפונקציה חותך את ציר ה-$x$ בשלוש נקודות.`,
  diagram: { kind: 'plot', xRange: [-1.6, 2.6], yRange: [-3, 2.5], functions: [{ expr: 'x^3-x^2-2*x', label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-1.6, 2.6], yRange: [-3, 2.5], functions: [{ expr: 'x^3-x^2-2*x', label: 'f' }], shade: [{ between: 'x^3-x^2-2*x', from: -1, to: 0 }, { between: 'x^3-x^2-2*x', from: 0, to: 2 }], points: [{ x: -1, y: 0, label: '-1' }, { x: 2, y: 0, label: '2' }], labels: [{ at: [-0.55, 0.9], text: 'S₁' }, { at: [1.1, -0.8], text: 'S₂' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את נקודות החיתוך של הגרף עם ציר ה-$x$. באילו תחומים הפונקציה חיובית?`,
      hints: [String.raw`פרקו לגורמים: $x^3-x^2-2x=x(x^2-x-2)$.`, String.raw`$f(x)=x(x+1)(x-2)$. בדקו את הסימן בכל אחד מהתחומים שבין השורשים.`],
      check: { kind: 'choice', options: [String.raw`$-1<x<0$ או $x>2$`, String.raw`$x<-1$ או $0<x<2$`, String.raw`$-2<x<0$ או $x>1$`, String.raw`$0<x<2$ בלבד`], correct: 0 },
      short: String.raw`$f(x)=x(x+1)(x-2)$, שורשים $-1,0,2$; הפונקציה חיובית כאשר $-1<x<0$ או $x>2$.`,
      full: [
        String.raw`$f(x)=x(x^2-x-2)=x(x+1)(x-2)$. נקודות החיתוך: $(-1,0)$, $(0,0)$, $(2,0)$.`,
        String.raw`בדיקת סימן: $f(-2)=-8<0$, $f(-0.5)=0.625>0$, $f(1)=-2<0$, $f(3)=12>0$.`,
        String.raw`הפונקציה חיובית בתחומים $-1<x<0$ ו-$x>2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המוגבל בין גרף הפונקציה לציר ה-$x$ שנמצא מעל ציר ה-$x$.`,
      hints: [String.raw`השטח שמעל הציר נמצא בין שני השורשים שביניהם הפונקציה חיובית.`, String.raw`$S_1=\displaystyle\int_{-1}^0\left(x^3-x^2-2x\right)dx$, ופונקציה קדומה היא $\dfrac{x^4}{4}-\dfrac{x^3}{3}-x^2$.`],
      check: { kind: 'numeric', answer: 0.416666666667, verify: "integrate('x^3-x^2-2*x', -1, 0)" },
      short: String.raw`$S_1=\Big[\dfrac{x^4}{4}-\dfrac{x^3}{3}-x^2\Big]_{-1}^0=0-\left(\dfrac14+\dfrac13-1\right)=\dfrac{5}{12}$.`,
      full: [
        String.raw`הפונקציה חיובית בתחום $-1<x<0$, ולכן $S_1=\displaystyle\int_{-1}^0 f(x)\,dx$.`,
        String.raw`פונקציה קדומה: $F(x)=\dfrac{x^4}{4}-\dfrac{x^3}{3}-x^2$.`,
        String.raw`$F(-1)=\dfrac14+\dfrac13-1=-\dfrac{5}{12}$, $F(0)=0$.`,
        String.raw`$S_1=F(0)-F(-1)=\dfrac{5}{12}\approx 0.42$ יחידות שטח.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח הכולל המוגבל בין גרף הפונקציה לציר ה-$x$.`,
      hints: [String.raw`יש שני שטחים: אחד מעל הציר (סעיף ב) ואחד מתחתיו, בתחום $0<x<2$.`, String.raw`$S_2=-\displaystyle\int_0^2 f(x)\,dx$. חברו אותו ל-$S_1$.`],
      check: { kind: 'numeric', answer: 3.08333333333, verify: "integrate('x^3-x^2-2*x', -1, 0)-integrate('x^3-x^2-2*x', 0, 2)" },
      short: String.raw`$S_2=-\displaystyle\int_0^2 f\,dx=\dfrac83$, ולכן $S=\dfrac{5}{12}+\dfrac83=\dfrac{37}{12}$.`,
      full: [
        String.raw`בתחום $0<x<2$ הפונקציה שלילית, ולכן $S_2=-\displaystyle\int_0^2 f(x)\,dx$.`,
        String.raw`$F(2)=\dfrac{16}{4}-\dfrac83-4=-\dfrac83$, ולכן $\displaystyle\int_0^2 f(x)\,dx=-\dfrac83$ ו-$S_2=\dfrac83$.`,
        String.raw`$S=S_1+S_2=\dfrac{5}{12}+\dfrac{32}{12}=\dfrac{37}{12}\approx 3.08$ יחידות שטח.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cab-9',
  level: 3,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=-x^2+6x-5$. גרף הפונקציה חותך את ציר ה-$x$ בנקודות $A$ ו-$B$ ($A$ משמאל ל-$B$). הישר $y=x-1$ עובר דרך $A$ וחותך את גרף הפונקציה בנקודה נוספת $C$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-0.5, 6.2], yRange: [-3, 5.5], functions: [{ expr: '-x^2+6*x-5', label: 'f' }, { expr: 'x-1', label: 'y=x-1' }], labels: [{ at: [0.7, 0.5], text: 'A' }, { at: [5.3, 0.5], text: 'B' }, { at: [4.35, 3.1], text: 'C' }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.5, 6.2], yRange: [-3, 5.5], functions: [{ expr: '-x^2+6*x-5', label: 'f' }, { expr: 'x-1', label: 'y=x-1' }], shade: [{ between: ['-x^2+6*x-5', 'x-1'], from: 1, to: 4 }, { between: 'x-1', from: 1, to: 4 }, { between: '-x^2+6*x-5', from: 4, to: 5 }], points: [{ x: 1, y: 0, label: 'A(1,0)' }, { x: 5, y: 0, label: 'B(5,0)' }, { x: 4, y: 3, label: 'C(4,3)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $B$.`,
      hints: [String.raw`פתרו $-x^2+6x-5=0$.`, String.raw`$x^2-6x+5=0$, כלומר $(x-1)(x-5)=0$.`],
      check: { kind: 'numeric', answer: 5, verify: "root('-x^2+6*x-5', 3, 7)" },
      short: String.raw`$(x-1)(x-5)=0$, לכן $A(1,0)$ ו-$B(5,0)$: $x_B=5$.`,
      full: [
        String.raw`$-x^2+6x-5=0\ \Rightarrow\ x^2-6x+5=0\ \Rightarrow\ (x-1)(x-5)=0$.`,
        String.raw`$x=1$ או $x=5$. לכן $A(1,0)$, $B(5,0)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המוגבל בין גרף הפונקציה לציר ה-$x$.`,
      hints: [String.raw`בין $A$ ל-$B$ הפרבולה מעל ציר ה-$x$.`, String.raw`$S=\displaystyle\int_1^5\left(-x^2+6x-5\right)dx$, ופונקציה קדומה היא $-\dfrac{x^3}{3}+3x^2-5x$.`],
      check: { kind: 'numeric', answer: 10.6666666667, verify: "integrate('-x^2+6*x-5', 1, 5)" },
      short: String.raw`$S=\Big[-\dfrac{x^3}{3}+3x^2-5x\Big]_1^5=\dfrac{25}{3}-\left(-\dfrac73\right)=\dfrac{32}{3}$.`,
      full: [
        String.raw`בתחום $1<x<5$ מתקיים $f(x)=-(x-1)(x-5)>0$, ולכן $S=\displaystyle\int_1^5 f(x)\,dx$.`,
        String.raw`פונקציה קדומה: $F(x)=-\dfrac{x^3}{3}+3x^2-5x$.`,
        String.raw`$F(5)=-\dfrac{125}{3}+75-25=\dfrac{25}{3}$, $F(1)=-\dfrac13+3-5=-\dfrac73$.`,
        String.raw`$S=\dfrac{25}{3}+\dfrac73=\dfrac{32}{3}\approx 10.67$ יחידות שטח.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $C$.`,
      hints: [String.raw`השוו: $-x^2+6x-5=x-1$.`, String.raw`$x^2-5x+4=0$. אחד הפתרונות הוא שיעור ה-$x$ של $A$.`],
      check: { kind: 'numeric', answer: 4, verify: "root('-x^2+6*x-5-(x-1)', 2, 6)" },
      short: String.raw`$x^2-5x+4=0$, כלומר $x=1$ (הנקודה $A$) או $x=4$; לכן $C(4,3)$.`,
      full: [
        String.raw`$-x^2+6x-5=x-1\ \Rightarrow\ x^2-5x+4=0\ \Rightarrow\ (x-1)(x-4)=0$.`,
        String.raw`$x=1$ היא הנקודה $A$. הנקודה הנוספת: $x=4$, $y=4-1=3$, כלומר $C(4,3)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המוגבל בין גרף הפונקציה לישר $y=x-1$.`,
      hints: [String.raw`בין $A$ ל-$C$ הפרבולה מעל הישר. האינטגרל הוא של ההפרש $f(x)-(x-1)$.`, String.raw`$S=\displaystyle\int_1^4\left(-x^2+5x-4\right)dx$.`],
      check: { kind: 'numeric', answer: 4.5, verify: "integrate('-x^2+6*x-5-(x-1)', 1, 4)" },
      short: String.raw`$S=\displaystyle\int_1^4(-x^2+5x-4)\,dx=\Big[-\dfrac{x^3}{3}+\dfrac{5x^2}{2}-4x\Big]_1^4=\dfrac83+\dfrac{11}{6}=4.5$.`,
      full: [
        String.raw`בתחום $1<x<4$: $f(x)-(x-1)=-(x-1)(x-4)>0$, כלומר הפרבולה מעל הישר.`,
        String.raw`$S=\displaystyle\int_1^4\left(-x^2+5x-4\right)dx=\Big[-\dfrac{x^3}{3}+\dfrac{5x^2}{2}-4x\Big]_1^4$.`,
        String.raw`בגבול העליון: $-\dfrac{64}{3}+40-16=\dfrac83$. בגבול התחתון: $-\dfrac13+\dfrac52-4=-\dfrac{11}{6}$.`,
        String.raw`$S=\dfrac83+\dfrac{11}{6}=\dfrac{27}{6}=4.5$ יחידות שטח.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הישר מחלק את השטח מסעיף ב לשני חלקים. חשבו את שטח החלק שמתחת לישר (המוגבל בין הישר, גרף הפונקציה וציר ה-$x$).`,
      hints: [String.raw`שני החלקים יחד הם השטח מסעיף ב, ואחד מהם הוא השטח מסעיף ד.`, String.raw`החסירו את השטח מסעיף ד מהשטח מסעיף ב.`],
      check: { kind: 'numeric', answer: 6.16666666667, verify: "integrate('x-1', 1, 4)+integrate('-x^2+6*x-5', 4, 5)" },
      short: String.raw`$\dfrac{32}{3}-\dfrac92=\dfrac{37}{6}\approx 6.17$.`,
      full: [
        String.raw`השטח מסעיף ב מורכב מהחלק שמעל הישר (סעיף ד) ומהחלק שמתחת לישר.`,
        String.raw`$S=\dfrac{32}{3}-\dfrac{9}{2}=\dfrac{64-27}{6}=\dfrac{37}{6}\approx 6.17$ יחידות שטח.`,
        String.raw`בדיקה בדרך ישירה: מתחת לישר בתחום $1\le x\le 4$ יש משולש ששטחו $\dfrac{3\cdot 3}{2}=4.5$, ובתחום $4\le x\le 5$ השטח שמתחת לפרבולה הוא $\displaystyle\int_4^5 f(x)\,dx=\dfrac{25}{3}-\dfrac{20}{3}=\dfrac53$. סך הכול $4.5+\dfrac53=\dfrac{37}{6}$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cab-10',
  level: 3,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{16}{(2x+1)^2}-1$ בתחום $x\ge 0$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-0.4, 4.4], yRange: [-2, 16], functions: [{ expr: '16/(2*x+1)^2-1', label: 'f', domain: [0, 4.2] }], asymptotes: [{ x: 3.5 }], labels: [{ at: [3.5, 14.5], text: 'x=3.5' }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.4, 4.4], yRange: [-2, 16], functions: [{ expr: '16/(2*x+1)^2-1', label: 'f', domain: [0, 4.2] }], shade: [{ between: '16/(2*x+1)^2-1', from: 0, to: 1.5 }, { between: '16/(2*x+1)^2-1', from: 1.5, to: 3.5 }], asymptotes: [{ x: 3.5 }], points: [{ x: 1.5, y: 0, label: '1.5' }], labels: [{ at: [0.45, 2.5], text: 'S₁' }, { at: [2.6, -1.3], text: 'S₂' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהפונקציות הבאות היא פונקציה קדומה של $f(x)$?`,
      hints: [String.raw`כתבו $\dfrac{16}{(2x+1)^2}=16(2x+1)^{-2}$. בגזירת $(2x+1)^{-1}$ מתקבל $-2(2x+1)^{-2}$.`, String.raw`$\displaystyle\int(2x+1)^{-2}\,dx=-\dfrac{1}{2}(2x+1)^{-1}+C$: מחלקים גם בנגזרת הפנימית.`],
      check: { kind: 'choice', options: [String.raw`$F(x)=-\dfrac{16}{2x+1}-x$`, String.raw`$F(x)=-\dfrac{8}{2x+1}-x$`, String.raw`$F(x)=\dfrac{8}{2x+1}-x$`, String.raw`$F(x)=-\dfrac{16}{3(2x+1)^3}-x$`], correct: 1 },
      short: String.raw`$\displaystyle\int 16(2x+1)^{-2}\,dx=\dfrac{16}{-1\cdot 2}(2x+1)^{-1}=-\dfrac{8}{2x+1}$, ולכן $F(x)=-\dfrac{8}{2x+1}-x$.`,
      full: [
        String.raw`$\displaystyle\int 16(2x+1)^{-2}\,dx=16\cdot\dfrac{(2x+1)^{-1}}{(-1)\cdot 2}+C=-\dfrac{8}{2x+1}+C$.`,
        String.raw`$F(x)=-\dfrac{8}{2x+1}-x$.`,
        String.raw`בדיקה בגזירה: $F'(x)=8(2x+1)^{-2}\cdot 2-1=\dfrac{16}{(2x+1)^2}-1$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך של גרף הפונקציה עם ציר ה-$x$.`,
      hints: [String.raw`פתרו $\dfrac{16}{(2x+1)^2}=1$ בתחום $x\ge 0$.`, String.raw`$(2x+1)^2=16$, ובתחום הנתון $2x+1>0$.`],
      check: { kind: 'numeric', answer: 1.5, verify: "root('16/(2*x+1)^2-1', 0, 4)" },
      short: String.raw`$(2x+1)^2=16$ ו-$2x+1>0$, לכן $2x+1=4$ ו-$x=1.5$.`,
      full: [
        String.raw`$\dfrac{16}{(2x+1)^2}=1\ \Rightarrow\ (2x+1)^2=16$.`,
        String.raw`בתחום $x\ge0$ מתקיים $2x+1>0$, ולכן $2x+1=4$, כלומר $x=1.5$. נקודת החיתוך: $(1.5,0)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל בין גרף הפונקציה, ציר ה-$x$ וציר ה-$y$.`,
      hints: [String.raw`בתחום $0\le x<1.5$ הפונקציה חיובית.`, String.raw`$S_1=\displaystyle\int_0^{1.5}f(x)\,dx=F(1.5)-F(0)$, עם הפונקציה הקדומה מסעיף א.`],
      check: { kind: 'numeric', answer: 4.5, verify: "integrate('16/(2*x+1)^2-1', 0, 1.5)" },
      short: String.raw`$S_1=F(1.5)-F(0)=(-2-1.5)-(-8)=4.5$.`,
      full: [
        String.raw`$f(0)=15>0$, והפונקציה חיובית עד נקודת החיתוך $x=1.5$. לכן $S_1=\displaystyle\int_0^{1.5}f(x)\,dx$.`,
        String.raw`$F(1.5)=-\dfrac{8}{4}-1.5=-3.5$, $F(0)=-8$.`,
        String.raw`$S_1=-3.5-(-8)=4.5$ יחידות שטח.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המוגבל בין גרף הפונקציה, ציר ה-$x$ והישר $x=3.5$.`,
      hints: [String.raw`מימין לנקודת החיתוך הפונקציה שלילית, כלומר הגרף מתחת לציר ה-$x$.`, String.raw`$S_2=-\displaystyle\int_{1.5}^{3.5}f(x)\,dx$.`],
      check: { kind: 'numeric', answer: 1, verify: "-integrate('16/(2*x+1)^2-1', 1.5, 3.5)" },
      short: String.raw`$\displaystyle\int_{1.5}^{3.5}f\,dx=F(3.5)-F(1.5)=-4.5-(-3.5)=-1$, ולכן $S_2=1$.`,
      full: [
        String.raw`בתחום $x>1.5$: $(2x+1)^2>16$, ולכן $f(x)<0$ והגרף מתחת לציר.`,
        String.raw`$F(3.5)=-\dfrac{8}{8}-3.5=-4.5$, $F(1.5)=-3.5$.`,
        String.raw`$\displaystyle\int_{1.5}^{3.5}f(x)\,dx=-4.5-(-3.5)=-1$, ולכן $S_2=1$ יחידת שטח.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את $\displaystyle\int_0^{3.5}f(x)\,dx$. (שימו לב לקשר בין התוצאה לשטחים מסעיפים ג ו-ד.)`,
      hints: [String.raw`אפשר לחשב ישירות $F(3.5)-F(0)$.`, String.raw`האינטגרל שווה לשטח שמעל הציר פחות השטח שמתחתיו.`],
      check: { kind: 'numeric', answer: 3.5, verify: "integrate('16/(2*x+1)^2-1', 0, 3.5)" },
      short: String.raw`$F(3.5)-F(0)=-4.5-(-8)=3.5$, וזה בדיוק $S_1-S_2=4.5-1$.`,
      full: [
        String.raw`$\displaystyle\int_0^{3.5}f(x)\,dx=F(3.5)-F(0)=-4.5-(-8)=3.5$.`,
        String.raw`הקשר לשטחים: $\displaystyle\int_0^{3.5}f\,dx=\displaystyle\int_0^{1.5}f\,dx+\displaystyle\int_{1.5}^{3.5}f\,dx=S_1-S_2=4.5-1=3.5$.`,
        String.raw`האינטגרל אינו השטח הכולל: השטח הכולל הוא $S_1+S_2=5.5$, כי את החלק שמתחת לציר מחברים ולא מחסירים.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cab-11',
  level: 3,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונים הפונקציה $f(x)=x^3-2x^2$ והישר $y=3x$. הגרפים נחתכים בשלוש נקודות, אחת מהן היא ראשית הצירים (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-1.8, 3.6], yRange: [-6, 12], functions: [{ expr: 'x^3-2*x^2', label: 'f' }, { expr: '3*x', label: 'y=3x' }] },
  solutionDiagram: { kind: 'plot', xRange: [-1.8, 3.6], yRange: [-6, 12], functions: [{ expr: 'x^3-2*x^2', label: 'f' }, { expr: '3*x', label: 'y=3x' }], shade: [{ between: ['x^3-2*x^2', '3*x'], from: -1, to: 0 }, { between: ['3*x', 'x^3-2*x^2'], from: 0, to: 3 }], points: [{ x: -1, y: -3, label: '(-1,-3)' }, { x: 3, y: 9, label: '(3,9)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך השמאלית ביותר של שני הגרפים.`,
      hints: [String.raw`השוו: $x^3-2x^2=3x$, והעבירו הכול לאגף אחד.`, String.raw`$x(x^2-2x-3)=0$.`],
      check: { kind: 'numeric', answer: -1, verify: "root('x^3-2*x^2-3*x', -1.5, -0.5)" },
      short: String.raw`$x(x+1)(x-3)=0$: $x=-1,\,0,\,3$. השמאלית ביותר: $x=-1$.`,
      full: [
        String.raw`$x^3-2x^2-3x=0\ \Rightarrow\ x(x^2-2x-3)=0\ \Rightarrow\ x(x+1)(x-3)=0$.`,
        String.raw`$x=-1$, $x=0$ או $x=3$. הנקודה השמאלית ביותר: $x=-1$ (הנקודה $(-1,-3)$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת החיתוך הימנית ביותר.`,
      hints: [String.raw`הציבו את שיעור ה-$x$ הגדול ביותר שמצאתם במשוואת הישר.`],
      check: { kind: 'numeric', answer: 9, verify: "3*root('x^3-2*x^2-3*x', 2, 4)" },
      short: String.raw`$x=3$, ולכן $y=3\cdot 3=9$.`,
      full: [
        String.raw`הנקודה הימנית ביותר: $x=3$.`,
        String.raw`$y=3\cdot 3=9$ (בדיקה בפונקציה: $27-18=9$). הנקודה היא $(3,9)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מה נכון לגבי מיקום הגרפים בין נקודות החיתוך?`,
      hints: [String.raw`הציבו ערך אחד מכל תחום, למשל $x=-0.5$ ו-$x=1$, והשוו בין $f(x)$ לבין $3x$.`, String.raw`אפשר לבדוק את סימן ההפרש $f(x)-3x=x(x+1)(x-3)$.`],
      check: { kind: 'choice', options: [String.raw`בתחום $-1<x<0$ גרף הפונקציה מעל הישר, ובתחום $0<x<3$ הישר מעל גרף הפונקציה`, String.raw`בתחום $-1<x<0$ הישר מעל גרף הפונקציה, ובתחום $0<x<3$ גרף הפונקציה מעל הישר`, String.raw`בשני התחומים הישר מעל גרף הפונקציה`, String.raw`בשני התחומים גרף הפונקציה מעל הישר`], correct: 0 },
      short: String.raw`$f(x)-3x=x(x+1)(x-3)$: חיובי בתחום $-1<x<0$ (הפונקציה למעלה) ושלילי בתחום $0<x<3$ (הישר למעלה).`,
      full: [
        String.raw`$x=-0.5$: $f(-0.5)=-0.125-0.5=-0.625$, והישר: $-1.5$. הפונקציה מעל הישר.`,
        String.raw`$x=1$: $f(1)=-1$, והישר: $3$. הישר מעל הפונקציה.`,
        String.raw`לכן בתחום $-1<x<0$ הפונקציה למעלה, ובתחום $0<x<3$ הישר למעלה.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המוגבל בין גרף הפונקציה לישר בתחום $-1\le x\le 0$.`,
      hints: [String.raw`בתחום הזה הפונקציה מעל הישר: $S_1=\displaystyle\int_{-1}^0\left(f(x)-3x\right)dx$.`, String.raw`פונקציה קדומה של $x^3-2x^2-3x$ היא $\dfrac{x^4}{4}-\dfrac{2x^3}{3}-\dfrac{3x^2}{2}$.`],
      check: { kind: 'numeric', answer: 0.583333333333, verify: "integrate('x^3-2*x^2-3*x', -1, 0)" },
      short: String.raw`$S_1=\Big[\dfrac{x^4}{4}-\dfrac{2x^3}{3}-\dfrac{3x^2}{2}\Big]_{-1}^0=0-\left(-\dfrac{7}{12}\right)=\dfrac{7}{12}$.`,
      full: [
        String.raw`$S_1=\displaystyle\int_{-1}^0\left(x^3-2x^2-3x\right)dx$, עם $G(x)=\dfrac{x^4}{4}-\dfrac{2x^3}{3}-\dfrac{3x^2}{2}$.`,
        String.raw`$G(-1)=\dfrac14+\dfrac23-\dfrac32=-\dfrac{7}{12}$, $G(0)=0$.`,
        String.raw`$S_1=G(0)-G(-1)=\dfrac{7}{12}\approx 0.58$ יחידות שטח.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את השטח הכולל המוגבל בין גרף הפונקציה לישר. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`נותר לחשב את השטח בתחום $0\le x\le 3$, שבו הישר למעלה.`, String.raw`$S_2=\displaystyle\int_0^3\left(3x-f(x)\right)dx=-\left(G(3)-G(0)\right)$, ואז $S=S_1+S_2$.`],
      check: { kind: 'numeric', answer: 11.8333333333, tol: 0.005, verify: "integrate('x^3-2*x^2-3*x', -1, 0)-integrate('x^3-2*x^2-3*x', 0, 3)" },
      short: String.raw`$S_2=-G(3)=\dfrac{45}{4}$, ולכן $S=\dfrac{7}{12}+\dfrac{45}{4}=\dfrac{71}{6}\approx 11.83$.`,
      full: [
        String.raw`בתחום $0<x<3$ הישר למעלה: $S_2=\displaystyle\int_0^3\left(3x-x^3+2x^2\right)dx=-\left(G(3)-G(0)\right)$.`,
        String.raw`$G(3)=\dfrac{81}{4}-18-\dfrac{27}{2}=-\dfrac{45}{4}$, ולכן $S_2=\dfrac{45}{4}$.`,
        String.raw`$S=S_1+S_2=\dfrac{7}{12}+\dfrac{135}{12}=\dfrac{142}{12}=\dfrac{71}{6}\approx 11.83$ יחידות שטח.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cab-12',
  level: 3,
  topicId: T,
  subtopicIds: ['int-definite-areas', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=2x^2-10x+8$. גרף הפונקציה חותך את ציר ה-$y$ בנקודה $A$ ואת ציר ה-$x$ בנקודות $B$ ו-$C$ ($B$ משמאל ל-$C$). דרך $A$ עובר ישר המקביל לציר ה-$x$, והוא חותך את גרף הפונקציה בנקודה נוספת $D$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-0.8, 5.8], yRange: [-6, 11], functions: [{ expr: '2*x^2-10*x+8', label: 'f' }, { expr: '8', dashed: true }], labels: [{ at: [-0.3, 8.8], text: 'A' }, { at: [0.75, 0.8], text: 'B' }, { at: [4.3, 0.8], text: 'C' }, { at: [5.3, 8.8], text: 'D' }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.8, 5.8], yRange: [-6, 11], functions: [{ expr: '2*x^2-10*x+8', label: 'f' }, { expr: '8', label: 'y=8', dashed: true }], shade: [{ between: '2*x^2-10*x+8', from: 0, to: 1 }, { between: '2*x^2-10*x+8', from: 1, to: 4 }, { between: '2*x^2-10*x+8', from: 4, to: 5 }], points: [{ x: 0, y: 8, label: 'A(0,8)' }, { x: 1, y: 0, label: 'B(1,0)' }, { x: 4, y: 0, label: 'C(4,0)' }, { x: 5, y: 8, label: 'D(5,8)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $C$.`,
      hints: [String.raw`פתרו $2x^2-10x+8=0$.`, String.raw`חלקו ב-$2$: $x^2-5x+4=0$.`],
      check: { kind: 'numeric', answer: 4, verify: "root('2*x^2-10*x+8', 2.5, 6)" },
      short: String.raw`$x^2-5x+4=(x-1)(x-4)=0$, לכן $B(1,0)$ ו-$C(4,0)$: $x_C=4$.`,
      full: [
        String.raw`$2x^2-10x+8=0\ \Rightarrow\ x^2-5x+4=0\ \Rightarrow\ (x-1)(x-4)=0$.`,
        String.raw`$x=1$ או $x=4$. לכן $B(1,0)$, $C(4,0)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את השטח המוגבל בין גרף הפונקציה, ציר ה-$x$ וציר ה-$y$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`השטח נמצא בין $x=0$ לבין הנקודה $B$, ושם הגרף מעל ציר ה-$x$.`, String.raw`$S_1=\displaystyle\int_0^1\left(2x^2-10x+8\right)dx$, ופונקציה קדומה היא $\dfrac{2x^3}{3}-5x^2+8x$.`],
      check: { kind: 'numeric', answer: 3.66666666667, tol: 0.005, verify: "integrate('2*x^2-10*x+8', 0, 1)" },
      short: String.raw`$S_1=\Big[\dfrac{2x^3}{3}-5x^2+8x\Big]_0^1=\dfrac23-5+8=\dfrac{11}{3}\approx 3.67$.`,
      full: [
        String.raw`בתחום $0\le x<1$: $f(x)=2(x-1)(x-4)>0$, ולכן $S_1=\displaystyle\int_0^1 f(x)\,dx$.`,
        String.raw`פונקציה קדומה: $F(x)=\dfrac{2x^3}{3}-5x^2+8x$.`,
        String.raw`$S_1=F(1)-F(0)=\dfrac23-5+8=\dfrac{11}{3}\approx 3.67$ יחידות שטח.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המוגבל בין גרף הפונקציה לציר ה-$x$ (בין $B$ ל-$C$).`,
      hints: [String.raw`בין $B$ ל-$C$ הגרף מתחת לציר ה-$x$, ולכן האינטגרל שלילי.`, String.raw`$S_2=-\displaystyle\int_1^4 f(x)\,dx=-\left(F(4)-F(1)\right)$.`],
      check: { kind: 'numeric', answer: 9, verify: "-integrate('2*x^2-10*x+8', 1, 4)" },
      short: String.raw`$F(4)-F(1)=-\dfrac{16}{3}-\dfrac{11}{3}=-9$, ולכן $S_2=9$.`,
      full: [
        String.raw`בתחום $1<x<4$: $f(x)<0$, ולכן $S_2=-\displaystyle\int_1^4 f(x)\,dx$.`,
        String.raw`$F(4)=\dfrac{128}{3}-80+32=-\dfrac{16}{3}$, $F(1)=\dfrac{11}{3}$.`,
        String.raw`$\displaystyle\int_1^4 f(x)\,dx=-\dfrac{16}{3}-\dfrac{11}{3}=-9$, ולכן $S_2=9$ יחידות שטח.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המוגבל בין גרף הפונקציה לישר $AD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו את $A$: $f(0)=8$, ולכן משוואת הישר היא $y=8$. מצאו את $D$ מהמשוואה $f(x)=8$.`, String.raw`$2x^2-10x=0$ נותן $x=0$ ו-$x=5$. בין הנקודות הישר מעל הפרבולה: $S=\displaystyle\int_0^5\left(8-f(x)\right)dx$.`],
      check: { kind: 'numeric', answer: 41.6666666667, tol: 0.005, verify: "integrate('8-(2*x^2-10*x+8)', 0, 5)" },
      short: String.raw`הישר $y=8$, $D(5,8)$: $S=\displaystyle\int_0^5(10x-2x^2)\,dx=\Big[5x^2-\dfrac{2x^3}{3}\Big]_0^5=125-\dfrac{250}{3}=\dfrac{125}{3}\approx 41.67$.`,
      full: [
        String.raw`$A(0,8)$, ולכן הישר המקביל לציר ה-$x$ דרך $A$ הוא $y=8$.`,
        String.raw`נקודת החיתוך הנוספת: $2x^2-10x+8=8\ \Rightarrow\ 2x(x-5)=0$, כלומר $D(5,8)$.`,
        String.raw`בתחום $0<x<5$ הישר מעל הפרבולה: $S=\displaystyle\int_0^5\left(8-(2x^2-10x+8)\right)dx=\displaystyle\int_0^5\left(10x-2x^2\right)dx$.`,
        String.raw`$S=\Big[5x^2-\dfrac{2x^3}{3}\Big]_0^5=125-\dfrac{250}{3}=\dfrac{125}{3}\approx 41.67$ יחידות שטח.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את השטח הכולל המוגבל בין גרף הפונקציה, ציר ה-$x$, ציר ה-$y$ והישר $x=5$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`יש שלושה חלקים: מ-$0$ עד $B$ (מעל הציר), מ-$B$ עד $C$ (מתחת לציר), ומ-$C$ עד $x=5$ (מעל הציר).`, String.raw`שניים מהחלקים כבר חישבתם. נותר $S_3=\displaystyle\int_4^5 f(x)\,dx=F(5)-F(4)$.`],
      check: { kind: 'numeric', answer: 16.3333333333, tol: 0.005, verify: "integrate('2*x^2-10*x+8', 0, 1)-integrate('2*x^2-10*x+8', 1, 4)+integrate('2*x^2-10*x+8', 4, 5)" },
      short: String.raw`$S_3=F(5)-F(4)=-\dfrac53+\dfrac{16}{3}=\dfrac{11}{3}$, ולכן $S=\dfrac{11}{3}+9+\dfrac{11}{3}=\dfrac{49}{3}\approx 16.33$.`,
      full: [
        String.raw`הפונקציה מחליפה סימן ב-$x=1$ וב-$x=4$, ולכן מפצלים לשלושה חלקים: $S=S_1+S_2+S_3$.`,
        String.raw`$S_3=\displaystyle\int_4^5 f(x)\,dx=F(5)-F(4)$, כאשר $F(5)=\dfrac{250}{3}-125+40=-\dfrac53$ ו-$F(4)=-\dfrac{16}{3}$. לכן $S_3=\dfrac{11}{3}$.`,
        String.raw`$S=\dfrac{11}{3}+9+\dfrac{11}{3}=\dfrac{49}{3}\approx 16.33$ יחידות שטח.`,
        String.raw`הערה: $S_1=S_3$ בגלל הסימטריה של הפרבולה סביב הישר $x=2.5$.`,
      ],
    },
  ],
};

export const calcAreasBasic: ExerciseSet = {
  id: 'calc-areas-basic',
  questionnaire: '35581',
  title: 'חישוב שטחים: בסיס',
  topicIds: ['integral-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
