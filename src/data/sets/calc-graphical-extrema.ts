import type { Exercise, ExerciseSet } from './types';

/**
 * סט: בעיות קיצון גרפיות (שאלון 35581, שאלה 8).
 * נקודה על גרף: מרחק מינימלי, מלבן ומשולש בעלי שטח מקסימלי, משיק שיוצר משולש מינימלי.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 */

const T = 'differential-calculus';
const GRAPH = ['diff-graphical-extrema'];
const GRAPH_TAN = ['diff-graphical-extrema', 'diff-tangent-on-graph'];
const ROUND = 'אפשר להקליד ביטוי עם sqrt או לעגל לשתי ספרות אחרי הנקודה.';

type Fn = { expr: string; label?: string; domain?: [number, number]; dashed?: boolean };

/** קטע ישר בין שתי נקודות, כפונקציה לתרשים plot. קטע אנכי מצויר כקטע תלול מאוד. */
function seg(x1: number, y1: number, x2: number, y2: number, dashed = false): Fn {
  if (Math.abs(x2 - x1) < 1e-9) {
    const w = 0.002;
    return { expr: `${y1}+(x-(${x1}))*${(y2 - y1) / w}`, domain: [x1, x1 + w], dashed };
  }
  const [ax, ay, bx, by] = x1 < x2 ? [x1, y1, x2, y2] : [x2, y2, x1, y1];
  return { expr: `${ay}+(x-(${ax}))*${(by - ay) / (bx - ax)}`, domain: [ax, bx], dashed };
}

/** שלוש צלעות של מלבן שבסיסו על הישר y=bottom (הצלע התחתונה לא מצוירת כשהיא על ציר ה-x). */
function rect(xa: number, xb: number, bottom: number, top: number): Fn[] {
  const sides = [seg(xa, bottom, xa, top), seg(xb, bottom, xb, top), seg(xa, top, xb, top)];
  return bottom === 0 ? sides : [...sides, seg(xa, bottom, xb, bottom)];
}

/* verify: the optimal value of the variable, recomputed from the derivative of the quantity */
const R5 = "root('2*x+2*(x^2-4.5)*2*x', 0.5, 5)";
const R6 = "root('(12*(x^2+3)-12*x*2*x)/(x^2+3)^2', 0.2, 6)";
const R7 = "root('-sqrt(x)/2+(9-x)/(4*sqrt(x))', 0.5, 8.5)";
const R8 = "root('8*x-8/x^3', 0.2, 5)";
const R9 = "root('2*(x^2+3)*2*x/(4*x)-(x^2+3)^2/(4*x^2)', 0.2, 1.7)";
const R10 = "root('2*(x-5)+2', 0, 10)";
const R11 = "root('2*(12-2*x^2)-2*x*4*x', 0.1, 2.4)";
const R12 = "root('2.5*(5-2*x)', 0.1, 4.9)";

const S3 = Math.sqrt(3);
const S2 = Math.sqrt(2);

const e1: Exercise = {
  id: 'cgx-1',
  level: 1,
  topicId: T,
  subtopicIds: GRAPH,
  intro: String.raw`נתונה הפונקציה $f(x)=x^2+1$ ונתונה הנקודה $A(3,1)$. $P$ היא נקודה כלשהי על גרף הפונקציה (ראו שרטוט). רוצים למצוא את הנקודה $P$ הקרובה ביותר ל-$A$, והצעד הראשון הוא לבטא את ריבוע המרחק $AP$ כפונקציה של שיעור ה-$x$ של $P$.`,
  diagram: { kind: 'plot', xRange: [-2.5, 4], yRange: [-0.5, 6], functions: [{ expr: 'x^2+1', label: 'f', domain: [-2.2, 2.2] }, seg(1.7, 3.89, 3, 1, true)], points: [{ x: 3, y: 1, label: 'A' }, { x: 1.7, y: 3.89, label: 'P' }] },
  solutionDiagram: { kind: 'plot', xRange: [-2.5, 4], yRange: [-0.5, 6], functions: [{ expr: 'x^2+1', label: 'f', domain: [-2.2, 2.2] }, seg(1, 2, 3, 1, true)], points: [{ x: 3, y: 1, label: 'A' }, { x: 1, y: 2, label: 'P(1, 2)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`נסמן $P(x,\,x^2+1)$. איזו פונקציה מתארת את ריבוע המרחק $AP$?`,
      hints: [String.raw`ריבוע המרחק בין שתי נקודות הוא $(x_P-x_A)^2+(y_P-y_A)^2$.`, String.raw`$y_P-y_A=(x^2+1)-1$. פשטו לפני שמעלים בריבוע.`],
      check: { kind: 'choice', options: [String.raw`$g(x)=(x-3)^2+(x^2+1)^2$`, String.raw`$g(x)=(x-3)^2+x^2$`, String.raw`$g(x)=(x-3)^2+x^4$`, String.raw`$g(x)=(x+3)^2+x^4$`], correct: 2 },
      short: String.raw`$d^2=(x-3)^2+\big((x^2+1)-1\big)^2=(x-3)^2+x^4$.`,
      full: [
        String.raw`$P(x,\,x^2+1)$ ו-$A(3,1)$, ולכן $d^2=(x-3)^2+\big((x^2+1)-1\big)^2$.`,
        String.raw`הפרש שיעורי ה-$y$ הוא $x^2$, ולכן $g(x)=(x-3)^2+x^4$.`,
        String.raw`טעות נפוצה: לשכוח להחסיר את $y_A=1$ ולכתוב $(x^2+1)^2$.`,
        String.raw`המשך הפתרון (לא נדרש כאן): $g'(x)=2(x-3)+4x^3=0$ כאשר $x=1$, כי $4x^3+2x-6=(x-1)(4x^2+4x+6)$ ולגורם הריבועי אין שורשים. הנקודה הקרובה ביותר היא $P(1,2)$, והמרחק המינימלי הוא $\sqrt{5}$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cgx-2',
  level: 1,
  topicId: T,
  subtopicIds: GRAPH,
  intro: String.raw`נתונות הפונקציות $f(x)=x^2+3$ ו-$g(x)=2x$. ישר המקביל לציר ה-$y$ חותך את גרף $f$ בנקודה $A$ ואת גרף $g$ בנקודה $B$ (ראו שרטוט). גרף $f$ נמצא מעל גרף $g$ לכל $x$, ולכן אורך הקטע הוא $AB=f(x)-g(x)=x^2-2x+3$.`,
  diagram: { kind: 'plot', xRange: [-2, 4], yRange: [-4, 13], functions: [{ expr: 'x^2+3', label: 'f', domain: [-2, 3.1] }, { expr: '2*x', label: 'g' }, seg(2.4, 4.8, 2.4, 8.76)], points: [{ x: 2.4, y: 8.76, label: 'A' }, { x: 2.4, y: 4.8, label: 'B' }] },
  solutionDiagram: { kind: 'plot', xRange: [-2, 4], yRange: [-4, 13], functions: [{ expr: 'x^2+3', label: 'f', domain: [-2, 3.1] }, { expr: '2*x', label: 'g' }, seg(1, 2, 1, 4)], points: [{ x: 1, y: 4, label: 'A(1, 4)' }, { x: 1, y: 2, label: 'B(1, 2)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הישר שעבורו אורך הקטע $AB$ מינימלי.`,
      hints: [String.raw`נסמן $h(x)=x^2-2x+3$. גזרו והשוו לאפס.`, String.raw`$h'(x)=2x-2$.`],
      check: { kind: 'numeric', answer: 1, verify: "root('2*x-2', -3, 5)" },
      short: String.raw`$h'(x)=2x-2=0$ כאשר $x=1$; $h''(x)=2>0$, ולכן זו נקודת מינימום.`,
      full: [
        String.raw`$h(x)=AB=x^2-2x+3$, ולכן $h'(x)=2x-2$.`,
        String.raw`$h'(x)=0\ \Rightarrow\ x=1$.`,
        String.raw`$h''(x)=2>0$, ולכן ב-$x=1$ יש מינימום.`,
        String.raw`עבור $x=1$: $A(1,4)$, $B(1,2)$, והאורך המינימלי הוא $AB=2$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cgx-3',
  level: 1,
  topicId: T,
  subtopicIds: GRAPH,
  intro: String.raw`נתון הישר $y=12-3x$. $P$ היא נקודה על הישר ברביע הראשון. מהנקודה $P$ מורידים אנכים לצירים: $A$ על ציר ה-$x$ ו-$B$ על ציר ה-$y$, כך שנוצר מלבן $OAPB$ ($O$ ראשית הצירים; ראו שרטוט). נסמן ב-$x$ את שיעור ה-$x$ של $P$, ולכן שטח המלבן הוא $S(x)=x(12-3x)$ עבור $0<x<4$.`,
  diagram: { kind: 'plot', xRange: [-0.6, 5], yRange: [-1, 13.5], functions: [{ expr: '12-3*x', domain: [-0.3, 4.2] }, ...rect(0, 1, 0, 9)], shade: [{ between: '9', from: 0, to: 1 }], points: [{ x: 1, y: 9, label: 'P' }, { x: 1, y: 0, label: 'A' }, { x: 0, y: 9, label: 'B' }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.6, 5], yRange: [-1, 13.5], functions: [{ expr: '12-3*x', domain: [-0.3, 4.2] }, ...rect(0, 2, 0, 6)], shade: [{ between: '6', from: 0, to: 2 }], points: [{ x: 2, y: 6, label: 'P(2, 6)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $P$ שעבורה שטח המלבן מקסימלי.`,
      hints: [String.raw`פתחו סוגריים: $S(x)=12x-3x^2$, וגזרו.`, String.raw`$S'(x)=12-6x$.`],
      check: { kind: 'numeric', answer: 2, verify: "root('(12-3*x)+x*(-3)', 0.1, 3.9)" },
      short: String.raw`$S'(x)=12-6x=0$ כאשר $x=2$; $S''(x)=-6<0$, ולכן זו נקודת מקסימום.`,
      full: [
        String.raw`$S(x)=x(12-3x)=12x-3x^2$, ולכן $S'(x)=12-6x$.`,
        String.raw`$S'(x)=0\ \Rightarrow\ x=2$, והערך נמצא בתחום $0<x<4$.`,
        String.raw`$S''(x)=-6<0$, ולכן זו נקודת מקסימום.`,
        String.raw`הנקודה היא $P(2,6)$, והשטח המקסימלי הוא $S(2)=2\cdot 6=12$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cgx-4',
  level: 1,
  topicId: T,
  subtopicIds: GRAPH,
  intro: String.raw`נתונה הפרבולה $f(x)=6x-x^2$. $P$ היא נקודה על הפרבולה ברביע הראשון, ו-$A$ היא הנקודה על ציר ה-$x$ שנמצאת בדיוק מתחת ל-$P$ (ראו שרטוט). נסמן ב-$x$ את שיעור ה-$x$ של $P$, $0<x<6$. שטח המשולש ישר הזווית $OAP$ ($O$ ראשית הצירים) הוא $S(x)=\dfrac12\cdot x\cdot(6x-x^2)=3x^2-\dfrac12x^3$.`,
  diagram: { kind: 'plot', xRange: [-0.8, 7], yRange: [-1.2, 10.5], functions: [{ expr: '6*x-x^2', label: 'f', domain: [-0.15, 6.15] }, seg(0, 0, 1.5, 6.75), seg(1.5, 0, 1.5, 6.75)], shade: [{ between: '4.5*x', from: 0, to: 1.5 }], points: [{ x: 1.5, y: 6.75, label: 'P' }, { x: 1.5, y: 0, label: 'A' }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.8, 7], yRange: [-1.2, 10.5], functions: [{ expr: '6*x-x^2', label: 'f', domain: [-0.15, 6.15] }, seg(0, 0, 4, 8), seg(4, 0, 4, 8)], shade: [{ between: '2*x', from: 0, to: 4 }], points: [{ x: 4, y: 8, label: 'P(4, 8)' }, { x: 4, y: 0, label: 'A' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $P$ שעבורה שטח המשולש $OAP$ מקסימלי.`,
      hints: [String.raw`גזרו את $S(x)=3x^2-\dfrac12x^3$ והשוו לאפס.`, String.raw`$S'(x)=6x-\dfrac32x^2=\dfrac32x(4-x)$. איזה מהפתרונות נמצא בתחום $0<x<6$?`],
      check: { kind: 'numeric', answer: 4, verify: "root('6*x-1.5*x^2', 1, 5.9)" },
      short: String.raw`$S'(x)=\dfrac32x(4-x)=0$ בתחום רק כאשר $x=4$; הנגזרת עוברת מחיובית לשלילית, ולכן זו נקודת מקסימום.`,
      full: [
        String.raw`$S'(x)=6x-\dfrac32x^2=\dfrac32x(4-x)$.`,
        String.raw`$S'(x)=0$ כאשר $x=0$ או $x=4$. בתחום $0<x<6$ נמצא רק $x=4$.`,
        String.raw`נימוק: $S'(2)=6>0$ ו-$S'(5)=-7.5<0$, כלומר השטח עולה עד $x=4$ ויורד אחריו, ולכן זו נקודת מקסימום.`,
        String.raw`הנקודה היא $P(4,8)$, והשטח המקסימלי הוא $S(4)=\dfrac12\cdot 4\cdot 8=16$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cgx-5',
  level: 2,
  topicId: T,
  subtopicIds: GRAPH,
  intro: String.raw`נתונה הפרבולה $f(x)=x^2$ ונתונה הנקודה $A(0,\,4.5)$ על ציר ה-$y$. $P$ היא נקודה על הפרבולה ברביע הראשון (ראו שרטוט). נסמן ב-$x$ את שיעור ה-$x$ של $P$, $x>0$.`,
  diagram: { kind: 'plot', xRange: [-3.2, 3.2], yRange: [-0.6, 8], functions: [{ expr: 'x^2', label: 'f', domain: [-2.75, 2.75] }, seg(0, 4.5, 1.1, 1.21, true)], points: [{ x: 0, y: 4.5, label: 'A' }, { x: 1.1, y: 1.21, label: 'P' }] },
  solutionDiagram: { kind: 'plot', xRange: [-3.2, 3.2], yRange: [-0.6, 8], functions: [{ expr: 'x^2', label: 'f', domain: [-2.75, 2.75] }, seg(0, 4.5, 2, 4, true)], points: [{ x: 0, y: 4.5, label: 'A' }, { x: 2, y: 4, label: 'P(2, 4)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו פונקציה מתארת את ריבוע המרחק $AP$?`,
      hints: [String.raw`$P(x,\,x^2)$ ו-$A(0,\,4.5)$. השתמשו בנוסחת המרחק בין שתי נקודות.`, String.raw`$d^2=x^2+(x^2-4.5)^2$. פתחו סוגריים וכנסו איברים.`],
      check: { kind: 'choice', options: [String.raw`$g(x)=x^4-8x^2+20.25$`, String.raw`$g(x)=x^4-9x^2+20.25$`, String.raw`$g(x)=x^4+x^2+20.25$`, String.raw`$g(x)=x^4-8x^2+4.5$`], correct: 0 },
      short: String.raw`$d^2=x^2+(x^2-4.5)^2=x^4-9x^2+20.25+x^2=x^4-8x^2+20.25$.`,
      full: [
        String.raw`$d^2=(x-0)^2+(x^2-4.5)^2$.`,
        String.raw`$(x^2-4.5)^2=x^4-9x^2+20.25$.`,
        String.raw`$g(x)=x^2+x^4-9x^2+20.25=x^4-8x^2+20.25$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $P$ שעבורה המרחק $AP$ מינימלי.`,
      hints: [String.raw`המרחק מינימלי בדיוק כאשר ריבוע המרחק מינימלי. גזרו את $g(x)$.`, String.raw`$g'(x)=4x^3-16x=4x(x^2-4)$, וזכרו ש-$x>0$.`],
      check: { kind: 'numeric', answer: 2, verify: R5 },
      short: String.raw`$g'(x)=4x(x^2-4)=0$ ועבור $x>0$ מתקבל $x=2$; הנגזרת עוברת משלילית לחיובית, ולכן זו נקודת מינימום.`,
      full: [
        String.raw`$g'(x)=4x^3-16x=4x(x-2)(x+2)$.`,
        String.raw`$g'(x)=0$ כאשר $x=0$, $x=2$ או $x=-2$. בתחום $x>0$ נמצא רק $x=2$.`,
        String.raw`נימוק: $g'(1)=-12<0$ ו-$g'(3)=60>0$, ולכן ב-$x=2$ יש מינימום, והוא המינימום המוחלט בתחום $x>0$.`,
        String.raw`הנקודה היא $P(2,4)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את המרחק המינימלי $AP$. (${ROUND})`,
      hints: [String.raw`הציבו את ה-$x$ שמצאתם ב-$g(x)$, ואל תשכחו להוציא שורש.`],
      check: { kind: 'numeric', answer: 2.061552813, tol: 0.005, verify: `sqrt(${R5}^2+(${R5}^2-4.5)^2)` },
      short: String.raw`$g(2)=16-32+20.25=4.25$, ולכן $AP=\sqrt{4.25}=\dfrac{\sqrt{17}}{2}\approx 2.06$.`,
      full: [
        String.raw`$g(2)=2^4-8\cdot 2^2+20.25=16-32+20.25=4.25$.`,
        String.raw`$AP=\sqrt{4.25}=\dfrac{\sqrt{17}}{2}\approx 2.06$.`,
        String.raw`בדיקת סבירות: המרחק מ-$A$ לקודקוד הפרבולה $(0,0)$ הוא $4.5$, גדול בהרבה, כלומר הקודקוד אינו הנקודה הקרובה ביותר.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cgx-6',
  level: 2,
  topicId: T,
  subtopicIds: GRAPH,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{6}{x^2+3}$, שהגרף שלה סימטרי ביחס לציר ה-$y$ ונמצא כולו מעל ציר ה-$x$. מלבן $ABCD$ חסום בין הגרף לציר ה-$x$: הקודקודים $A$ ו-$B$ על ציר ה-$x$, והקודקודים $C$ ו-$D$ על גרף הפונקציה (ראו שרטוט). נסמן ב-$x$ את שיעור ה-$x$ של הקודקוד $C$, $x>0$.`,
  diagram: { kind: 'plot', xRange: [-5.5, 5.5], yRange: [-0.4, 2.5], functions: [{ expr: '6/(x^2+3)', label: 'f', domain: [-5.3, 5.3] }, ...rect(-0.8, 0.8, 0, 6 / 3.64)], shade: [{ between: String(6 / 3.64), from: -0.8, to: 0.8 }], points: [{ x: 0.8, y: 6 / 3.64, label: 'C' }, { x: -0.8, y: 6 / 3.64, label: 'D' }, { x: -0.8, y: 0, label: 'A' }, { x: 0.8, y: 0, label: 'B' }] },
  solutionDiagram: { kind: 'plot', xRange: [-5.5, 5.5], yRange: [-0.4, 2.5], functions: [{ expr: '6/(x^2+3)', label: 'f', domain: [-5.3, 5.3] }, ...rect(-S3, S3, 0, 1)], shade: [{ between: '1', from: -S3, to: S3 }], points: [{ x: S3, y: 1, label: 'C(√3, 1)' }, { x: -S3, y: 1, label: 'D' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו פונקציה מתארת את שטח המלבן?`,
      hints: [String.raw`מהסימטריה: אם $C\big(x,\,f(x)\big)$ אז $D\big(-x,\,f(x)\big)$. מהו רוחב המלבן?`, String.raw`רוחב המלבן $2x$ וגובהו $f(x)$.`],
      check: { kind: 'choice', options: [String.raw`$S(x)=\dfrac{6x}{x^2+3}$`, String.raw`$S(x)=\dfrac{12x}{x^2+3}$`, String.raw`$S(x)=\dfrac{12}{x^2+3}$`, String.raw`$S(x)=\dfrac{12x}{2x^2+3}$`], correct: 1 },
      short: String.raw`רוחב $2x$ וגובה $\dfrac{6}{x^2+3}$: $S(x)=\dfrac{12x}{x^2+3}$, $x>0$.`,
      full: [
        String.raw`$C\left(x,\,\dfrac{6}{x^2+3}\right)$ ומהסימטריה $D\left(-x,\,\dfrac{6}{x^2+3}\right)$, ולכן $AB=DC=2x$.`,
        String.raw`גובה המלבן הוא שיעור ה-$y$ של $C$: $BC=\dfrac{6}{x^2+3}$.`,
        String.raw`$S(x)=2x\cdot\dfrac{6}{x^2+3}=\dfrac{12x}{x^2+3}$, עבור $x>0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $x$ שעבורו שטח המלבן מקסימלי. (${ROUND})`,
      hints: [String.raw`גזרו את $S(x)$ לפי כלל המנה.`, String.raw`$S'(x)=\dfrac{12(x^2+3)-12x\cdot 2x}{(x^2+3)^2}=\dfrac{36-12x^2}{(x^2+3)^2}$.`],
      check: { kind: 'numeric', answer: 1.732050808, tol: 0.005, verify: R6 },
      short: String.raw`$S'(x)=\dfrac{36-12x^2}{(x^2+3)^2}=0$ כאשר $x^2=3$, כלומר $x=\sqrt3\approx 1.73$; הנגזרת עוברת מחיובית לשלילית, ולכן זו נקודת מקסימום.`,
      full: [
        String.raw`לפי כלל המנה: $S'(x)=\dfrac{12(x^2+3)-12x\cdot 2x}{(x^2+3)^2}=\dfrac{36-12x^2}{(x^2+3)^2}$.`,
        String.raw`המכנה חיובי תמיד, ולכן $S'(x)=0\ \Rightarrow\ 36-12x^2=0\ \Rightarrow\ x^2=3\ \Rightarrow\ x=\sqrt3$ (כי $x>0$).`,
        String.raw`נימוק: סימן הנגזרת כסימן המונה $36-12x^2$: חיובי עבור $0<x<\sqrt3$ ושלילי עבור $x>\sqrt3$, ולכן זו נקודת מקסימום.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המקסימלי של המלבן. (${ROUND})`,
      hints: [String.raw`הציבו $x=\sqrt3$ ב-$S(x)$.`],
      check: { kind: 'numeric', answer: 3.464101615, tol: 0.005, verify: `12*${R6}/(${R6}^2+3)` },
      short: String.raw`$S(\sqrt3)=\dfrac{12\sqrt3}{3+3}=2\sqrt3\approx 3.46$.`,
      full: [
        String.raw`$S(\sqrt3)=\dfrac{12\sqrt3}{(\sqrt3)^2+3}=\dfrac{12\sqrt3}{6}=2\sqrt3\approx 3.46$.`,
        String.raw`מידות המלבן: רוחב $2\sqrt3$ וגובה $f(\sqrt3)=1$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cgx-7',
  level: 2,
  topicId: T,
  subtopicIds: GRAPH,
  intro: String.raw`נתונה הפונקציה $f(x)=\sqrt{x}$ ונתונה הנקודה $B(9,0)$. $P$ היא נקודה על גרף הפונקציה, ו-$Q$ היא הנקודה על ציר ה-$x$ שנמצאת בדיוק מתחת ל-$P$ (ראו שרטוט). נסמן ב-$x$ את שיעור ה-$x$ של $P$, $0<x<9$.`,
  diagram: { kind: 'plot', xRange: [-0.8, 10.5], yRange: [-0.6, 3.6], functions: [{ expr: 'sqrt(x)', label: 'f', domain: [0, 10.2] }, seg(6, 0, 6, Math.sqrt(6)), seg(6, Math.sqrt(6), 9, 0)], shade: [{ between: seg(6, Math.sqrt(6), 9, 0).expr, from: 6, to: 9 }], points: [{ x: 6, y: Math.sqrt(6), label: 'P' }, { x: 6, y: 0, label: 'Q' }, { x: 9, y: 0, label: 'B' }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.8, 10.5], yRange: [-0.6, 3.6], functions: [{ expr: 'sqrt(x)', label: 'f', domain: [0, 10.2] }, seg(3, 0, 3, S3), seg(3, S3, 9, 0)], shade: [{ between: seg(3, S3, 9, 0).expr, from: 3, to: 9 }], points: [{ x: 3, y: S3, label: 'P(3, √3)' }, { x: 3, y: 0, label: 'Q' }, { x: 9, y: 0, label: 'B' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו פונקציה מתארת את שטח המשולש $PQB$?`,
      hints: [String.raw`המשולש ישר זווית ב-$Q$. מהם אורכי הניצבים $QB$ ו-$PQ$?`, String.raw`$QB=9-x$ ו-$PQ=\sqrt{x}$.`],
      check: { kind: 'choice', options: [String.raw`$S(x)=(9-x)\sqrt{x}$`, String.raw`$S(x)=\dfrac12\,x\sqrt{x}$`, String.raw`$S(x)=\dfrac12(9-x)\sqrt{x}$`, String.raw`$S(x)=\dfrac12(9-\sqrt{x})\,x$`], correct: 2 },
      short: String.raw`ניצבים $QB=9-x$ ו-$PQ=\sqrt{x}$: $S(x)=\dfrac12(9-x)\sqrt{x}$.`,
      full: [
        String.raw`$P(x,\sqrt{x})$, $Q(x,0)$, $B(9,0)$. הזווית ב-$Q$ ישרה, כי $PQ$ מאונך לציר ה-$x$.`,
        String.raw`$QB=9-x$ (כי $x<9$) ו-$PQ=\sqrt{x}$.`,
        String.raw`$S(x)=\dfrac12\cdot QB\cdot PQ=\dfrac12(9-x)\sqrt{x}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $x$ שעבורו שטח המשולש מקסימלי.`,
      hints: [String.raw`גזרו לפי כלל המכפלה: $\left(\sqrt{x}\right)'=\dfrac{1}{2\sqrt{x}}$.`, String.raw`$S'(x)=\dfrac12\left(-\sqrt{x}+\dfrac{9-x}{2\sqrt{x}}\right)$. עשו מכנה משותף.`, String.raw`$S'(x)=\dfrac{9-3x}{4\sqrt{x}}$.`],
      check: { kind: 'numeric', answer: 3, verify: R7 },
      short: String.raw`$S'(x)=\dfrac{9-3x}{4\sqrt{x}}=0$ כאשר $x=3$; הנגזרת עוברת מחיובית לשלילית, ולכן זו נקודת מקסימום.`,
      full: [
        String.raw`$S'(x)=\dfrac12\left(-1\cdot\sqrt{x}+(9-x)\cdot\dfrac{1}{2\sqrt{x}}\right)$.`,
        String.raw`מכנה משותף: $S'(x)=\dfrac12\cdot\dfrac{-2x+9-x}{2\sqrt{x}}=\dfrac{9-3x}{4\sqrt{x}}$.`,
        String.raw`$S'(x)=0\ \Rightarrow\ 9-3x=0\ \Rightarrow\ x=3$.`,
        String.raw`נימוק: המכנה חיובי, והמונה $9-3x$ חיובי עבור $x<3$ ושלילי עבור $x>3$, ולכן זו נקודת מקסימום.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את השטח המקסימלי של המשולש. (${ROUND})`,
      hints: [String.raw`הציבו $x=3$ ב-$S(x)$.`],
      check: { kind: 'numeric', answer: 5.196152423, tol: 0.005, verify: `(9-${R7})*sqrt(${R7})/2` },
      short: String.raw`$S(3)=\dfrac12\cdot 6\cdot\sqrt3=3\sqrt3\approx 5.20$.`,
      full: [String.raw`$S(3)=\dfrac12(9-3)\sqrt3=3\sqrt3\approx 5.20$.`, String.raw`בקצוות התחום ($x\to 0$ או $x\to 9$) השטח שואף ל-$0$, ולכן זהו המקסימום המוחלט.`],
    },
  ],
};

const e8: Exercise = {
  id: 'cgx-8',
  level: 2,
  topicId: T,
  subtopicIds: GRAPH_TAN,
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{1}{x}$ בתחום $x>0$. בנקודה $P\left(t,\dfrac1t\right)$ שעל הגרף מעבירים משיק לגרף. המשיק חותך את ציר ה-$x$ בנקודה $A$ ואת ציר ה-$y$ בנקודה $B$ (ראו שרטוט). משוואת המשיק היא $y=-\dfrac{1}{t^2}\,x+\dfrac{2}{t}$.`,
  diagram: { kind: 'plot', xRange: [-0.5, 5], yRange: [-0.5, 5], functions: [{ expr: '1/x', label: 'f', domain: [0.21, 4.9] }, seg(0, 2 / 0.6, 1.2, 0)], points: [{ x: 0.6, y: 1 / 0.6, label: 'P' }, { x: 1.2, y: 0, label: 'A' }, { x: 0, y: 2 / 0.6, label: 'B' }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.5, 5], yRange: [-0.5, 5], functions: [{ expr: '1/x', label: 'f', domain: [0.21, 4.9] }, seg(0, 2, 2, 0)], points: [{ x: 1, y: 1, label: 'P(1, 1)' }, { x: 2, y: 0, label: 'A(2, 0)' }, { x: 0, y: 2, label: 'B(0, 2)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם שיעורי הנקודות $A$ ו-$B$?`,
      hints: [String.raw`ב-$B$ מציבים $x=0$ במשוואת המשיק, וב-$A$ מציבים $y=0$.`, String.raw`עבור $A$: $\dfrac{1}{t^2}\,x=\dfrac{2}{t}$.`],
      check: { kind: 'choice', options: [String.raw`$A(t,0)$, $\;B\left(0,\dfrac1t\right)$`, String.raw`$A(2t,0)$, $\;B\left(0,\dfrac2t\right)$`, String.raw`$A\left(\dfrac{t}{2},0\right)$, $\;B\left(0,\dfrac2t\right)$`, String.raw`$A(2t,0)$, $\;B(0,2t)$`], correct: 1 },
      short: String.raw`$x=0\Rightarrow y=\dfrac2t$; $\;y=0\Rightarrow x=\dfrac2t\cdot t^2=2t$. לכן $A(2t,0)$, $B\left(0,\dfrac2t\right)$.`,
      full: [
        String.raw`חיתוך עם ציר ה-$y$: $x=0\ \Rightarrow\ y=\dfrac2t$, ולכן $B\left(0,\dfrac2t\right)$.`,
        String.raw`חיתוך עם ציר ה-$x$: $0=-\dfrac{1}{t^2}\,x+\dfrac2t\ \Rightarrow\ x=\dfrac2t\cdot t^2=2t$, ולכן $A(2t,0)$.`,
        String.raw`הערה: שטח המשולש $OAB$ הוא $\dfrac12\cdot 2t\cdot\dfrac2t=2$ לכל $t$, כלומר השטח קבוע, אבל אורך הקטע $AB$ משתנה.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $t$ שעבורו אורך הקטע $AB$ מינימלי.`,
      hints: [String.raw`לפי משפט פיתגורס במשולש $OAB$: $AB^2=(2t)^2+\left(\dfrac2t\right)^2$. מספיק למצוא מינימום של ריבוע האורך.`, String.raw`נסמן $g(t)=4t^2+\dfrac{4}{t^2}$. אז $g'(t)=8t-\dfrac{8}{t^3}$.`],
      check: { kind: 'numeric', answer: 1, verify: R8 },
      short: String.raw`$g(t)=4t^2+\dfrac{4}{t^2}$, $\;g'(t)=8t-\dfrac{8}{t^3}=0$ כאשר $t^4=1$, כלומר $t=1$; הנגזרת עוברת משלילית לחיובית, ולכן זו נקודת מינימום.`,
      full: [
        String.raw`$AB^2=OA^2+OB^2=4t^2+\dfrac{4}{t^2}$. נסמן $g(t)=4t^2+4t^{-2}$, $t>0$.`,
        String.raw`$g'(t)=8t-8t^{-3}=8t-\dfrac{8}{t^3}$.`,
        String.raw`$g'(t)=0\ \Rightarrow\ t^4=1\ \Rightarrow\ t=1$ (כי $t>0$).`,
        String.raw`נימוק: $g'(0.5)=4-64<0$ ו-$g'(2)=16-1>0$, ולכן ב-$t=1$ יש מינימום.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את האורך המינימלי של הקטע $AB$. (${ROUND})`,
      hints: [String.raw`הציבו $t=1$ ב-$g(t)$ והוציאו שורש.`],
      check: { kind: 'numeric', answer: 2.828427125, tol: 0.005, verify: `sqrt((2*${R8})^2+(2/${R8})^2)` },
      short: String.raw`$g(1)=4+4=8$, ולכן $AB=\sqrt8=2\sqrt2\approx 2.83$.`,
      full: [String.raw`עבור $t=1$: $A(2,0)$, $B(0,2)$ ונקודת ההשקה היא $P(1,1)$.`, String.raw`$AB=\sqrt{2^2+2^2}=\sqrt8=2\sqrt2\approx 2.83$.`],
    },
  ],
};

const e9: Exercise = {
  id: 'cgx-9',
  level: 3,
  topicId: T,
  subtopicIds: GRAPH_TAN,
  intro: String.raw`נתונה הפרבולה $f(x)=3-x^2$. $P$ היא נקודה על הפרבולה ברביע הראשון, ושיעור ה-$x$ שלה הוא $t$, $0<t<\sqrt3$. בנקודה $P$ מעבירים משיק לפרבולה. המשיק חותך את ציר ה-$x$ בנקודה $A$ ואת ציר ה-$y$ בנקודה $B$, ונוצר המשולש $OAB$ ($O$ ראשית הצירים; ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-1.5, 3.4], yRange: [-0.8, 6.8], functions: [{ expr: '3-x^2', label: 'f', domain: [-1.4, 1.9] }, seg(0, 5.25, 1.75, 0)], shade: [{ between: seg(0, 5.25, 1.75, 0).expr, from: 0, to: 1.75 }], points: [{ x: 1.5, y: 0.75, label: 'P' }, { x: 1.75, y: 0, label: 'A' }, { x: 0, y: 5.25, label: 'B' }] },
  solutionDiagram: { kind: 'plot', xRange: [-1.5, 3.4], yRange: [-0.8, 6.8], functions: [{ expr: '3-x^2', label: 'f', domain: [-1.4, 1.9] }, seg(0, 4, 2, 0)], shade: [{ between: seg(0, 4, 2, 0).expr, from: 0, to: 2 }], points: [{ x: 1, y: 2, label: 'P(1, 2)' }, { x: 2, y: 0, label: 'A(2, 0)' }, { x: 0, y: 4, label: 'B(0, 4)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המשיק לפרבולה בנקודה $P$?`,
      hints: [String.raw`שיפוע המשיק הוא $f'(t)$, והמשיק עובר דרך $P(t,\,3-t^2)$.`, String.raw`$f'(t)=-2t$, ולכן $y-(3-t^2)=-2t(x-t)$.`],
      check: { kind: 'choice', options: [String.raw`$y=-2tx+3-t^2$`, String.raw`$y=-2tx+t^2+3$`, String.raw`$y=-2tx+3-3t^2$`, String.raw`$y=2tx+t^2+3$`], correct: 1 },
      short: String.raw`$f'(t)=-2t$: $\;y=-2t(x-t)+3-t^2=-2tx+t^2+3$.`,
      full: [
        String.raw`$f'(x)=-2x$, ולכן שיפוע המשיק ב-$P$ הוא $-2t$.`,
        String.raw`$y-(3-t^2)=-2t(x-t)$.`,
        String.raw`$y=-2tx+2t^2+3-t^2=-2tx+t^2+3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`איזו פונקציה מתארת את שטח המשולש $OAB$?`,
      hints: [String.raw`מצאו את נקודות החיתוך של המשיק עם הצירים.`, String.raw`$B(0,\,t^2+3)$ ו-$A\left(\dfrac{t^2+3}{2t},\,0\right)$.`],
      check: { kind: 'choice', options: [String.raw`$S(t)=\dfrac{(t^2+3)^2}{2t}$`, String.raw`$S(t)=\dfrac{t^2+3}{4t}$`, String.raw`$S(t)=\dfrac{(3-t^2)^2}{4t}$`, String.raw`$S(t)=\dfrac{(t^2+3)^2}{4t}$`], correct: 3 },
      short: String.raw`$OB=t^2+3$, $\;OA=\dfrac{t^2+3}{2t}$, ולכן $S(t)=\dfrac12\cdot OA\cdot OB=\dfrac{(t^2+3)^2}{4t}$.`,
      full: [
        String.raw`$x=0\ \Rightarrow\ y=t^2+3$, ולכן $B(0,\,t^2+3)$.`,
        String.raw`$y=0\ \Rightarrow\ 2tx=t^2+3\ \Rightarrow\ x=\dfrac{t^2+3}{2t}$, ולכן $A\left(\dfrac{t^2+3}{2t},\,0\right)$.`,
        String.raw`שני השיעורים חיוביים (כי $t>0$), ולכן $S(t)=\dfrac12\cdot\dfrac{t^2+3}{2t}\cdot(t^2+3)=\dfrac{(t^2+3)^2}{4t}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $t$ שעבורו שטח המשולש $OAB$ מינימלי.`,
      hints: [String.raw`גזרו את $S(t)$ לפי כלל המנה (ולפי כלל ההרכבה במונה).`, String.raw`$S'(t)=\dfrac{2(t^2+3)\cdot 2t\cdot 4t-4(t^2+3)^2}{16t^2}$. הוציאו את $(t^2+3)$ כגורם משותף.`, String.raw`$S'(t)=\dfrac{3(t^2+3)(t^2-1)}{4t^2}$.`],
      check: { kind: 'numeric', answer: 1, verify: R9 },
      short: String.raw`$S'(t)=\dfrac{3(t^2+3)(t^2-1)}{4t^2}=0$ כאשר $t=1$; הנגזרת עוברת משלילית לחיובית, ולכן זו נקודת מינימום.`,
      full: [
        String.raw`$S'(t)=\dfrac{2(t^2+3)\cdot 2t\cdot 4t-(t^2+3)^2\cdot 4}{(4t)^2}$.`,
        String.raw`$S'(t)=\dfrac{4(t^2+3)\big(4t^2-(t^2+3)\big)}{16t^2}=\dfrac{(t^2+3)(3t^2-3)}{4t^2}=\dfrac{3(t^2+3)(t^2-1)}{4t^2}$.`,
        String.raw`$t^2+3>0$ תמיד, ולכן $S'(t)=0\ \Rightarrow\ t^2=1\ \Rightarrow\ t=1$ (בתחום $0<t<\sqrt3$).`,
        String.raw`נימוק: סימן הנגזרת כסימן $t^2-1$: שלילי עבור $0<t<1$ וחיובי עבור $1<t<\sqrt3$, ולכן זו נקודת מינימום.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המינימלי של המשולש $OAB$.`,
      hints: [String.raw`הציבו $t=1$ ב-$S(t)$.`],
      check: { kind: 'numeric', answer: 4, verify: `(${R9}^2+3)^2/(4*${R9})` },
      short: String.raw`$S(1)=\dfrac{(1+3)^2}{4}=4$.`,
      full: [String.raw`$S(1)=\dfrac{(1^2+3)^2}{4\cdot 1}=\dfrac{16}{4}=4$.`, String.raw`בדיקה: המשיק הוא $y=-2x+4$, ולכן $A(2,0)$, $B(0,4)$ ו-$S=\dfrac12\cdot 2\cdot 4=4$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`הוכיחו כי כאשר שטח המשולש מינימלי, נקודת ההשקה $P$ היא אמצע הקטע $AB$.`,
      hints: [String.raw`מצאו את שיעורי $A$, $B$ ו-$P$ עבור ה-$t$ שמצאתם.`, String.raw`אמצע קטע: ממוצע שיעורי ה-$x$ וממוצע שיעורי ה-$y$ של הקצוות.`],
      check: { kind: 'self' },
      short: String.raw`עבור $t=1$: $A(2,0)$, $B(0,4)$, ואמצע $AB$ הוא $\left(\dfrac{2+0}{2},\dfrac{0+4}{2}\right)=(1,2)=P$.`,
      full: [
        String.raw`עבור $t=1$: $P(1,\,3-1^2)=(1,2)$.`,
        String.raw`המשיק: $y=-2x+4$, ולכן $A(2,0)$ ו-$B(0,4)$.`,
        String.raw`אמצע הקטע $AB$: $\left(\dfrac{2+0}{2},\,\dfrac{0+4}{2}\right)=(1,2)$.`,
        String.raw`זו בדיוק הנקודה $P$, ולכן $P$ היא אמצע $AB$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cgx-10',
  level: 3,
  topicId: T,
  subtopicIds: GRAPH_TAN,
  intro: String.raw`נתונה הפונקציה $f(x)=\sqrt{2x+1}$, המוגדרת עבור $x\ge-\dfrac12$, ונתונה הנקודה $A(5,0)$. $P$ היא נקודה על גרף הפונקציה (ראו שרטוט). נסמן ב-$x$ את שיעור ה-$x$ של $P$.`,
  diagram: { kind: 'plot', xRange: [-1.2, 7.5], yRange: [-0.8, 4.6], functions: [{ expr: 'sqrt(2*x+1)', label: 'f', domain: [-0.5, 7.3] }, seg(1.5, 2, 5, 0, true)], points: [{ x: 5, y: 0, label: 'A' }, { x: 1.5, y: 2, label: 'P' }] },
  solutionDiagram: { kind: 'plot', xRange: [-1.2, 7.5], yRange: [-0.8, 4.6], functions: [{ expr: 'sqrt(2*x+1)', label: 'f', domain: [-0.5, 7.3] }, seg(4, 3, 5, 0), { expr: '3+(x-4)/3', domain: [1, 7], dashed: true }], points: [{ x: 5, y: 0, label: 'A' }, { x: 4, y: 3, label: 'P(4, 3)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $P$ שעבורה המרחק $AP$ מינימלי.`,
      hints: [String.raw`בטאו את ריבוע המרחק: $d^2=(x-5)^2+\left(\sqrt{2x+1}\right)^2$.`, String.raw`$g(x)=x^2-8x+26$. גזרו והשוו לאפס, ובדקו שהפתרון בתחום ההגדרה.`],
      check: { kind: 'numeric', answer: 4, verify: R10 },
      short: String.raw`$g(x)=(x-5)^2+2x+1=x^2-8x+26$, $\;g'(x)=2x-8=0$ כאשר $x=4$; $g''(x)=2>0$, ולכן זו נקודת מינימום.`,
      full: [
        String.raw`$P\left(x,\sqrt{2x+1}\right)$, ולכן $d^2=(x-5)^2+(2x+1)=x^2-10x+25+2x+1$.`,
        String.raw`$g(x)=x^2-8x+26$, עבור $x\ge-\dfrac12$. המרחק חיובי, ולכן הוא מינימלי כאשר $g(x)$ מינימלי.`,
        String.raw`$g'(x)=2x-8=0\ \Rightarrow\ x=4$, והערך בתחום.`,
        String.raw`$g''(x)=2>0$, ולכן זו נקודת מינימום (קודקוד של פרבולה "מחייכת" שנמצא בתוך התחום, ולכן זה המינימום המוחלט).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את המרחק המינימלי $AP$. (${ROUND})`,
      hints: [String.raw`הציבו $x=4$ ב-$g(x)$ והוציאו שורש.`],
      check: { kind: 'numeric', answer: 3.16227766, tol: 0.005, verify: `sqrt((${R10}-5)^2+2*${R10}+1)` },
      short: String.raw`$g(4)=16-32+26=10$, ולכן $AP=\sqrt{10}\approx 3.16$.`,
      full: [String.raw`$g(4)=4^2-8\cdot 4+26=10$.`, String.raw`$AP=\sqrt{10}\approx 3.16$, והנקודה היא $P(4,3)$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי עבור הנקודה $P$ שמצאתם, הקטע $AP$ מאונך למשיק לגרף הפונקציה בנקודה $P$.`,
      hints: [String.raw`שני ישרים מאונכים זה לזה כאשר מכפלת השיפועים שלהם היא $-1$.`, String.raw`$f'(x)=\dfrac{2}{2\sqrt{2x+1}}=\dfrac{1}{\sqrt{2x+1}}$. חשבו את $f'(4)$ ואת שיפוע הישר $AP$.`],
      check: { kind: 'self' },
      short: String.raw`$f'(4)=\dfrac13$, ושיפוע $AP$ הוא $\dfrac{3-0}{4-5}=-3$. המכפלה היא $-1$, ולכן הישרים מאונכים.`,
      full: [
        String.raw`$f'(x)=\dfrac{1}{2\sqrt{2x+1}}\cdot 2=\dfrac{1}{\sqrt{2x+1}}$, ולכן שיפוע המשיק ב-$P(4,3)$ הוא $f'(4)=\dfrac{1}{\sqrt9}=\dfrac13$.`,
        String.raw`שיפוע הישר $AP$: $m_{AP}=\dfrac{3-0}{4-5}=-3$.`,
        String.raw`$\dfrac13\cdot(-3)=-1$, ולכן $AP$ מאונך למשיק.`,
        String.raw`זו תכונה כללית: הקטע הקצר ביותר מנקודה אל גרף מאונך למשיק בנקודה הקרובה (כשהיא אינה נקודת קצה).`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מחליפים את $A$ בנקודה $A(a,0)$ שעל ציר ה-$x$. מצאו את הערך הגדול ביותר של $a$ שעבורו הנקודה על הגרף הקרובה ביותר ל-$A$ היא נקודת הקצה $\left(-\dfrac12,\,0\right)$.`,
      hints: [String.raw`כעת $g(x)=(x-a)^2+2x+1$. היכן הקודקוד של הפרבולה הזו?`, String.raw`$g'(x)=2(x-a)+2=0$ כאשר $x=a-1$. מה קורה כאשר הקודקוד אינו בתוך התחום $x\ge-\dfrac12$?`, String.raw`אם $a-1\le-\dfrac12$, הפונקציה $g$ עולה בכל התחום, והמינימום מתקבל בקצה.`],
      check: { kind: 'numeric', answer: 0.5, verify: "root('(x-1)+1/2', -3, 3)" },
      short: String.raw`קודקוד $g$ ב-$x=a-1$. המינימום בקצה כאשר $a-1\le-\dfrac12$, כלומר $a\le\dfrac12$; הערך הגדול ביותר הוא $a=\dfrac12$.`,
      full: [
        String.raw`$g(x)=(x-a)^2+2x+1$, ולכן $g'(x)=2(x-a)+2=2(x-a+1)$.`,
        String.raw`$g'(x)=0$ כאשר $x=a-1$, ו-$g'(x)>0$ לכל $x>a-1$.`,
        String.raw`אם $a-1\le-\dfrac12$, אז $g'(x)\ge 0$ בכל התחום $x\ge-\dfrac12$: $g$ עולה, והמינימום מתקבל בנקודת הקצה $\left(-\dfrac12,0\right)$.`,
        String.raw`אם $a-1>-\dfrac12$, המינימום מתקבל בנקודה פנימית $x=a-1$, ולא בקצה.`,
        String.raw`התנאי הוא $a\le\dfrac12$, ולכן הערך הגדול ביותר הוא $a=\dfrac12$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cgx-11',
  level: 3,
  topicId: T,
  subtopicIds: ['diff-graphical-extrema', 'diff-intersections-monotonicity'],
  intro: String.raw`נתונות הפרבולות $f(x)=12-x^2$ ו-$g(x)=x^2$. בשטח הכלוא בין שתי הפרבולות חוסמים מלבן $ABCD$ שצלעותיו מקבילות לצירים: הקודקודים $A$ ו-$B$ על גרף $g$, והקודקודים $C$ ו-$D$ על גרף $f$ (ראו שרטוט). נסמן ב-$x$ את שיעור ה-$x$ של הקודקודים $B$ ו-$C$, $x>0$.`,
  diagram: { kind: 'plot', xRange: [-3.6, 3.6], yRange: [-1.2, 13.5], functions: [{ expr: '12-x^2', label: 'f', domain: [-3.2, 3.2] }, { expr: 'x^2', label: 'g', domain: [-3.2, 3.2] }, ...rect(-0.9, 0.9, 0.81, 11.19)], shade: [{ between: ['11.19', '0.81'], from: -0.9, to: 0.9 }], points: [{ x: -0.9, y: 0.81, label: 'A' }, { x: 0.9, y: 0.81, label: 'B' }, { x: 0.9, y: 11.19, label: 'C' }, { x: -0.9, y: 11.19, label: 'D' }] },
  solutionDiagram: { kind: 'plot', xRange: [-3.6, 3.6], yRange: [-1.2, 13.5], functions: [{ expr: '12-x^2', label: 'f', domain: [-3.2, 3.2] }, { expr: 'x^2', label: 'g', domain: [-3.2, 3.2] }, ...rect(-S2, S2, 2, 10)], shade: [{ between: ['10', '2'], from: -S2, to: S2 }], points: [{ x: S2, y: 2, label: 'B(√2, 2)' }, { x: S2, y: 10, label: 'C(√2, 10)' }, { x: Math.sqrt(6), y: 6, label: '(√6, 6)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך של שתי הפרבולות ברביע הראשון. (${ROUND})`,
      hints: [String.raw`השוו: $12-x^2=x^2$.`],
      check: { kind: 'numeric', answer: 2.449489743, tol: 0.005, verify: "root('(12-x^2)-x^2', 0, 5)" },
      short: String.raw`$12-x^2=x^2\Rightarrow x^2=6\Rightarrow x=\sqrt6\approx 2.45$. לכן תחום הבעיה הוא $0<x<\sqrt6$.`,
      full: [
        String.raw`$12-x^2=x^2\ \Rightarrow\ 2x^2=12\ \Rightarrow\ x^2=6$.`,
        String.raw`ברביע הראשון $x=\sqrt6\approx 2.45$, ונקודת החיתוך היא $(\sqrt6,\,6)$.`,
        String.raw`בתחום $-\sqrt6<x<\sqrt6$ מתקיים $f(x)>g(x)$, ולכן בבעיה $0<x<\sqrt6$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`איזו פונקציה מתארת את שטח המלבן $ABCD$?`,
      hints: [String.raw`שתי הפרבולות סימטריות ביחס לציר ה-$y$, ולכן רוחב המלבן הוא $2x$.`, String.raw`גובה המלבן הוא $BC=f(x)-g(x)$.`],
      check: { kind: 'choice', options: [String.raw`$S(x)=2x(12-2x^2)$`, String.raw`$S(x)=2x(12-x^2)$`, String.raw`$S(x)=x(12-2x^2)$`, String.raw`$S(x)=2x\cdot 12$`], correct: 0 },
      short: String.raw`רוחב $2x$ וגובה $f(x)-g(x)=12-2x^2$: $S(x)=2x(12-2x^2)=24x-4x^3$.`,
      full: [
        String.raw`$B(x,\,x^2)$, $C(x,\,12-x^2)$, ומהסימטריה $A(-x,\,x^2)$, $D(-x,\,12-x^2)$.`,
        String.raw`$AB=2x$ ו-$BC=(12-x^2)-x^2=12-2x^2$.`,
        String.raw`$S(x)=2x(12-2x^2)=24x-4x^3$, עבור $0<x<\sqrt6$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $x$ שעבורו שטח המלבן מקסימלי. (${ROUND})`,
      hints: [String.raw`$S'(x)=24-12x^2$.`],
      check: { kind: 'numeric', answer: 1.414213562, tol: 0.005, verify: R11 },
      short: String.raw`$S'(x)=24-12x^2=0$ כאשר $x^2=2$, כלומר $x=\sqrt2\approx 1.41$; $S''(x)=-24x<0$, ולכן זו נקודת מקסימום.`,
      full: [
        String.raw`$S(x)=24x-4x^3$, ולכן $S'(x)=24-12x^2$.`,
        String.raw`$S'(x)=0\ \Rightarrow\ x^2=2\ \Rightarrow\ x=\sqrt2$ (בתחום $0<x<\sqrt6$).`,
        String.raw`$S''(x)=-24x$, ו-$S''(\sqrt2)<0$, ולכן זו נקודת מקסימום.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המקסימלי של המלבן. (${ROUND})`,
      hints: [String.raw`הציבו $x=\sqrt2$: רוחב $2\sqrt2$, וגובה $12-2\cdot 2$.`],
      check: { kind: 'numeric', answer: 22.627416998, tol: 0.005, verify: `2*${R11}*(12-2*${R11}^2)` },
      short: String.raw`$S(\sqrt2)=2\sqrt2\cdot(12-4)=16\sqrt2\approx 22.63$.`,
      full: [String.raw`רוחב: $2\sqrt2$. גובה: $12-2\cdot(\sqrt2)^2=8$.`, String.raw`$S(\sqrt2)=2\sqrt2\cdot 8=16\sqrt2\approx 22.63$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את $x$ שעבורו **היקף** המלבן מקסימלי.`,
      hints: [String.raw`$P(x)=2\cdot 2x+2\cdot(12-2x^2)$.`, String.raw`$P(x)=-4x^2+4x+24$, ולכן $P'(x)=-8x+4$.`],
      check: { kind: 'numeric', answer: 0.5, verify: "root('2*2+2*(-4*x)', 0.1, 2.4)" },
      short: String.raw`$P(x)=4x+24-4x^2$, $\;P'(x)=4-8x=0$ כאשר $x=\dfrac12$; $P''(x)=-8<0$, ולכן זו נקודת מקסימום. המלבן בעל ההיקף המקסימלי אינו המלבן בעל השטח המקסימלי.`,
      full: [
        String.raw`$P(x)=2\cdot AB+2\cdot BC=4x+2(12-2x^2)=-4x^2+4x+24$.`,
        String.raw`$P'(x)=-8x+4=0\ \Rightarrow\ x=\dfrac12$, והערך בתחום $0<x<\sqrt6$.`,
        String.raw`$P''(x)=-8<0$, ולכן זו נקודת מקסימום. ההיקף המקסימלי: $P\left(\dfrac12\right)=-1+2+24=25$.`,
        String.raw`מסקנה: ההיקף מקסימלי עבור $x=\dfrac12$ והשטח מקסימלי עבור $x=\sqrt2$. אלה שני מלבנים שונים.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cgx-12',
  level: 3,
  topicId: T,
  subtopicIds: ['diff-graphical-extrema', 'diff-intersections-monotonicity', 'diff-tangent-on-graph'],
  intro: String.raw`נתונות הפרבולה $f(x)=6x-x^2$ והישר $y=x$. הישר חותך את הפרבולה בראשית הצירים $O$ ובנקודה נוספת $B$. $P$ היא נקודה על הפרבולה שנמצאת בין $O$ ל-$B$, ושיעור ה-$x$ שלה הוא $t$ (ראו שרטוט). הישר המקביל לציר ה-$y$ שעובר דרך $P$ חותך את הישר $y=x$ בנקודה $Q$.`,
  diagram: { kind: 'plot', xRange: [-0.8, 6.8], yRange: [-1.2, 10.5], functions: [{ expr: '6*x-x^2', label: 'f', domain: [-0.15, 6.15] }, { expr: 'x', domain: [-0.5, 6.3] }, seg(0, 0, 1.2, 5.76), seg(1.2, 5.76, 5, 5), seg(1.2, 1.2, 1.2, 5.76, true)], shade: [{ between: [seg(0, 0, 1.2, 5.76).expr, 'x'], from: 0, to: 1.2 }, { between: [seg(1.2, 5.76, 5, 5).expr, 'x'], from: 1.2, to: 5 }], points: [{ x: 1.2, y: 5.76, label: 'P' }, { x: 1.2, y: 1.2, label: 'Q' }, { x: 5, y: 5, label: 'B' }] },
  solutionDiagram: { kind: 'plot', xRange: [-0.8, 6.8], yRange: [-1.2, 10.5], functions: [{ expr: '6*x-x^2', label: 'f', domain: [-0.15, 6.15] }, { expr: 'x', domain: [-0.5, 6.3] }, seg(0, 0, 2.5, 8.75), seg(2.5, 8.75, 5, 5), { expr: 'x+6.25', domain: [0.3, 4.2], dashed: true }], shade: [{ between: [seg(0, 0, 2.5, 8.75).expr, 'x'], from: 0, to: 2.5 }, { between: [seg(2.5, 8.75, 5, 5).expr, 'x'], from: 2.5, to: 5 }], points: [{ x: 2.5, y: 8.75, label: 'P(2.5, 8.75)' }, { x: 5, y: 5, label: 'B(5, 5)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $B$.`,
      hints: [String.raw`השוו: $6x-x^2=x$.`],
      check: { kind: 'numeric', answer: 5, verify: "root('6*x-x^2-x', 1, 6)" },
      short: String.raw`$6x-x^2=x\Rightarrow x(5-x)=0$, ולכן $B(5,5)$ ותחום הבעיה הוא $0<t<5$.`,
      full: [String.raw`$6x-x^2=x\ \Rightarrow\ 5x-x^2=0\ \Rightarrow\ x(5-x)=0$.`, String.raw`$x=0$ (הנקודה $O$) או $x=5$, ולכן $B(5,5)$.`, String.raw`$P$ בין $O$ ל-$B$, ולכן $0<t<5$. בתחום הזה הפרבולה מעל הישר.`],
    },
    {
      label: 'ב',
      prompt: String.raw`איזו פונקציה מתארת את שטח המשולש $OPB$?`,
      hints: [String.raw`הקטע $PQ$ מחלק את המשולש $OPB$ לשני משולשים שבסיסם המשותף הוא $PQ$.`, String.raw`$PQ=f(t)-t=5t-t^2$, וסכום הגבהים ל-$PQ$ בשני המשולשים הוא המרחק האופקי בין $O$ ל-$B$, כלומר $5$.`],
      check: { kind: 'choice', options: [String.raw`$S(t)=\dfrac12(5t-t^2)$`, String.raw`$S(t)=5(5t-t^2)$`, String.raw`$S(t)=\dfrac52(5t-t^2)$`, String.raw`$S(t)=\dfrac52(6t-t^2)$`], correct: 2 },
      short: String.raw`$PQ=5t-t^2$; $\;S=\dfrac12\cdot PQ\cdot t+\dfrac12\cdot PQ\cdot(5-t)=\dfrac52(5t-t^2)$.`,
      full: [
        String.raw`$P(t,\,6t-t^2)$ ו-$Q(t,\,t)$, ולכן $PQ=6t-t^2-t=5t-t^2$ (חיובי בתחום $0<t<5$).`,
        String.raw`במשולש $OPQ$ הגובה לצלע $PQ$ הוא המרחק האופקי מ-$O$ לישר $x=t$, כלומר $t$. במשולש $BPQ$ הגובה לצלע $PQ$ הוא $5-t$.`,
        String.raw`$S(t)=\dfrac12\cdot PQ\cdot t+\dfrac12\cdot PQ\cdot(5-t)=\dfrac12\cdot PQ\cdot 5$.`,
        String.raw`$S(t)=\dfrac52(5t-t^2)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $t$ שעבורו שטח המשולש $OPB$ מקסימלי.`,
      hints: [String.raw`$S'(t)=\dfrac52(5-2t)$.`],
      check: { kind: 'numeric', answer: 2.5, verify: R12 },
      short: String.raw`$S'(t)=\dfrac52(5-2t)=0$ כאשר $t=2.5$; $S''(t)=-5<0$, ולכן זו נקודת מקסימום.`,
      full: [String.raw`$S(t)=\dfrac52(5t-t^2)$, ולכן $S'(t)=\dfrac52(5-2t)$.`, String.raw`$S'(t)=0\ \Rightarrow\ t=2.5$, והערך בתחום $0<t<5$.`, String.raw`$S''(t)=-5<0$, ולכן זו נקודת מקסימום.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את השטח המקסימלי של המשולש $OPB$.`,
      hints: [String.raw`הציבו $t=2.5$ ב-$S(t)$.`],
      check: { kind: 'numeric', answer: 15.625, verify: `2.5*(5*${R12}-${R12}^2)` },
      short: String.raw`$S(2.5)=\dfrac52\cdot(12.5-6.25)=15.625$.`,
      full: [String.raw`$5t-t^2=12.5-6.25=6.25$ עבור $t=2.5$.`, String.raw`$S(2.5)=\dfrac52\cdot 6.25=15.625$, והנקודה היא $P(2.5,\,8.75)$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שיפוע המשיק לפרבולה בנקודה $P$ שמצאתם, והסבירו מה אפשר להסיק ממנו על המשיק ועל הישר $OB$.`,
      hints: [String.raw`$f'(x)=6-2x$. הציבו את ה-$t$ שמצאתם.`, String.raw`השוו את השיפוע שקיבלתם לשיפוע הישר $y=x$.`],
      check: { kind: 'numeric', answer: 1, verify: `deriv('6*x-x^2', ${R12})` },
      short: String.raw`$f'(2.5)=6-5=1$, שווה לשיפוע הישר $y=x$. המשיק ב-$P$ מקביל ל-$OB$.`,
      full: [
        String.raw`$f'(x)=6-2x$, ולכן $f'(2.5)=1$.`,
        String.raw`שיפוע הישר $OB$ ($y=x$) הוא גם $1$, ולכן המשיק בנקודה $P$ מקביל ל-$OB$.`,
        String.raw`הסבר: שטח המשולש הוא $\dfrac12\cdot OB\cdot h$, כאשר $h$ הוא מרחק $P$ מהישר $OB$. הבסיס $OB$ קבוע, ולכן השטח מקסימלי כאשר $P$ היא הנקודה הרחוקה ביותר מהישר, וזו הנקודה שבה המשיק מקביל לישר.`,
      ],
    },
  ],
};

export const calcGraphicalExtrema: ExerciseSet = {
  id: 'calc-graphical-extrema',
  questionnaire: '35581',
  title: 'בעיות קיצון גרפיות',
  topicIds: ['differential-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
