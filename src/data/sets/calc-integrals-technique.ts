import type { Exercise, ExerciseSet } from './types';

/**
 * סט: אינטגרל לא מסוים (שאלון 35581).
 * פונקציה קדומה של פולינום ושל c·f′/(f)ⁿ, אינטגרל מסוים, ומציאת פונקציה לפי נגזרת ונקודה.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות. בלי חישובי שטחים (הם בסטים נפרדים).
 */

const T = 'integral-calculus';

const e1: Exercise = {
  id: 'cint-1',
  level: 1,
  topicId: T,
  subtopicIds: ['int-indefinite', 'int-polynomial-rational'],
  intro: String.raw`נתונה הפונקציה $f(x)=(2x-1)(3x+2)$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-2, 2], yRange: [-4, 14], functions: [{ expr: '(2*x-1)*(3*x+2)', label: 'f', domain: [-1.7, 1.5] }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהפונקציות הבאות היא פונקציה קדומה של $f(x)$?`,
      hints: [
        String.raw`אין כלל לאינטגרל של מכפלה. פתחו קודם סוגריים וקבלו פולינום.`,
        String.raw`$f(x)=6x^2+x-2$. לכל איבר: $\displaystyle\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$F(x)=(x^2-x)\left(\dfrac{3x^2}{2}+2x\right)$`,
          String.raw`$F(x)=2x^3+x^2-2x$`,
          String.raw`$F(x)=2x^3+\dfrac{x^2}{2}-2x$`,
          String.raw`$F(x)=12x+1$`,
        ],
        correct: 2,
      },
      short: String.raw`פותחים סוגריים: $f(x)=6x^2+x-2$, ולכן $F(x)=2x^3+\dfrac{x^2}{2}-2x$.`,
      full: [
        String.raw`פותחים סוגריים: $(2x-1)(3x+2)=6x^2+4x-3x-2=6x^2+x-2$.`,
        String.raw`מחשבים איבר איבר: $\displaystyle\int(6x^2+x-2)\,dx=6\cdot\dfrac{x^3}{3}+\dfrac{x^2}{2}-2x+C=2x^3+\dfrac{x^2}{2}-2x+C$.`,
        String.raw`בדיקה בגזירה: $\left(2x^3+\dfrac{x^2}{2}-2x\right)'=6x^2+x-2=f(x)$.`,
        String.raw`שימו לב: מכפלת הפונקציות הקדומות של שני הגורמים אינה פונקציה קדומה של המכפלה.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cint-2',
  level: 1,
  topicId: T,
  subtopicIds: ['int-polynomial-rational', 'int-indefinite'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{12}{(3x+1)^2}$ בתחום $x>-\dfrac13$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-0.5, 2.5], yRange: [0, 13], functions: [{ expr: '12/(3*x+1)^2', label: 'f', domain: [0, 2.4] }], asymptotes: [{ x: -1 / 3 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהפונקציות הבאות היא פונקציה קדומה של $f(x)$?`,
      hints: [
        String.raw`רשמו $f(x)=12(3x+1)^{-2}$. מה קורה לחזקה באינטגרל?`,
        String.raw`$\displaystyle\int(ax+b)^n\,dx=\dfrac{(ax+b)^{n+1}}{a(n+1)}+C$. כאן $a=3$ ו-$n=-2$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$F(x)=-\dfrac{12}{3x+1}$`,
          String.raw`$F(x)=-\dfrac{4}{3x+1}$`,
          String.raw`$F(x)=\dfrac{4}{3x+1}$`,
          String.raw`$F(x)=-\dfrac{4}{(3x+1)^3}$`,
        ],
        correct: 1,
      },
      short: String.raw`החזקה עולה מ-$-2$ ל-$-1$, ומחלקים ב-$-1$ ובנגזרת הפנימית $3$: $F(x)=-\dfrac{4}{3x+1}$.`,
      full: [
        String.raw`$f(x)=12(3x+1)^{-2}$.`,
        String.raw`$\displaystyle\int 12(3x+1)^{-2}\,dx=12\cdot\dfrac{(3x+1)^{-1}}{3\cdot(-1)}+C=-4(3x+1)^{-1}+C=-\dfrac{4}{3x+1}+C$.`,
        String.raw`בדיקה בגזירה: $\left(-\dfrac{4}{3x+1}\right)'=-4\cdot(-1)\cdot(3x+1)^{-2}\cdot 3=\dfrac{12}{(3x+1)^2}$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cint-3',
  level: 1,
  topicId: T,
  subtopicIds: ['int-polynomial-rational', 'int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=3x^2-4x+1$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-0.5, 3.5], yRange: [-2, 18], functions: [{ expr: '3*x^2-4*x+1', label: 'f', domain: [-0.4, 3.2] }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\displaystyle\int_1^3(3x^2-4x+1)\,dx$.`,
      hints: [
        String.raw`מצאו פונקציה קדומה $F(x)$, ואז חשבו $F(3)-F(1)$.`,
        String.raw`$F(x)=x^3-2x^2+x$.`,
      ],
      check: { kind: 'numeric', answer: 12, verify: "integrate('3*x^2-4*x+1', 1, 3)" },
      short: String.raw`$\Big[x^3-2x^2+x\Big]_1^3=12-0=12$.`,
      full: [
        String.raw`פונקציה קדומה: $F(x)=3\cdot\dfrac{x^3}{3}-4\cdot\dfrac{x^2}{2}+x=x^3-2x^2+x$.`,
        String.raw`$F(3)=27-18+3=12$ ו-$F(1)=1-2+1=0$.`,
        String.raw`$\displaystyle\int_1^3 f(x)\,dx=F(3)-F(1)=12-0=12$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cint-4',
  level: 1,
  topicId: T,
  subtopicIds: ['int-antiderivative-point', 'int-polynomial-rational'],
  intro: String.raw`נגזרת הפונקציה $f(x)$ היא $f'(x)=4x-3$ (בשרטוט מופיע גרף הנגזרת). גרף הפונקציה $f(x)$ עובר דרך הנקודה $(2,\,5)$.`,
  diagram: { kind: 'plot', xRange: [-2, 3], yRange: [-10, 8], functions: [{ expr: '4*x-3', label: "f'", domain: [-1.6, 2.6] }] },
  solutionDiagram: { kind: 'plot', xRange: [-2, 3], yRange: [0, 12], functions: [{ expr: '2*x^2-3*x+3', label: 'f', domain: [-1.3, 2.7] }], points: [{ x: 2, y: 5, label: '(2,5)' }, { x: -1, y: 8, label: '(-1,8)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $f(-1)$.`,
      hints: [
        String.raw`$f(x)=\displaystyle\int f'(x)\,dx$. אל תשכחו את קבוע האינטגרציה $C$.`,
        String.raw`$f(x)=2x^2-3x+C$. הציבו את הנקודה $(2,5)$ כדי למצוא את $C$, ורק אז הציבו $x=-1$.`,
      ],
      check: { kind: 'numeric', answer: 8, verify: "5 - integrate('4*x-3', -1, 2)" },
      short: String.raw`$f(x)=2x^2-3x+C$, מהנקודה $C=3$, ולכן $f(-1)=2+3+3=8$.`,
      full: [
        String.raw`$f(x)=\displaystyle\int(4x-3)\,dx=2x^2-3x+C$.`,
        String.raw`הצבת הנקודה $(2,5)$: $2\cdot 4-3\cdot 2+C=5$, כלומר $2+C=5$ ו-$C=3$.`,
        String.raw`$f(x)=2x^2-3x+3$.`,
        String.raw`$f(-1)=2\cdot 1+3+3=8$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cint-5',
  level: 2,
  topicId: T,
  subtopicIds: ['int-polynomial-rational', 'int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=3x^2-6x-4$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-1.5, 4.5], yRange: [-9, 25], functions: [{ expr: '3*x^2-6*x-4', label: 'f', domain: [-1.2, 4.2] }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\displaystyle\int_0^2 f(x)\,dx$.`,
      hints: [String.raw`מצאו פונקציה קדומה $F(x)$ וחשבו $F(2)-F(0)$.`, String.raw`$F(x)=x^3-3x^2-4x$.`],
      check: { kind: 'numeric', answer: -12, verify: "integrate('3*x^2-6*x-4', 0, 2)" },
      short: String.raw`$\Big[x^3-3x^2-4x\Big]_0^2=8-12-8=-12$.`,
      full: [
        String.raw`פונקציה קדומה: $F(x)=x^3-3x^2-4x$.`,
        String.raw`$F(2)=8-12-8=-12$ ו-$F(0)=0$.`,
        String.raw`$\displaystyle\int_0^2 f(x)\,dx=-12-0=-12$. האינטגרל שלילי, כי בתחום $0\le x\le 2$ גרף הפונקציה נמצא מתחת לציר ה-$x$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון $k>0$ כך ש-$\displaystyle\int_0^k f(x)\,dx=0$. מצאו את $k$.`,
      hints: [
        String.raw`חשבו את האינטגרל בעזרת אותה פונקציה קדומה, עם הגבול העליון $k$, וקבלו משוואה ב-$k$.`,
        String.raw`$k^3-3k^2-4k=0$. הוציאו $k$ מחוץ לסוגריים ופתרו משוואה ריבועית.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: "root('x^3-3*x^2-4*x', 1, 10)" },
      short: String.raw`$k^3-3k^2-4k=0$, כלומר $k(k-4)(k+1)=0$, ומכיוון ש-$k>0$ מתקבל $k=4$.`,
      full: [
        String.raw`$\displaystyle\int_0^k f(x)\,dx=\Big[x^3-3x^2-4x\Big]_0^k=k^3-3k^2-4k$.`,
        String.raw`המשוואה: $k^3-3k^2-4k=0$, כלומר $k(k^2-3k-4)=0$.`,
        String.raw`$k^2-3k-4=(k-4)(k+1)$, ולכן הפתרונות הם $k=0$, $k=4$, $k=-1$.`,
        String.raw`נתון $k>0$, ולכן $k=4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`היעזרו בסעיפים הקודמים ומצאו את $\displaystyle\int_2^4 f(x)\,dx$.`,
      hints: [
        String.raw`אפשר לפצל אינטגרל מסוים: $\displaystyle\int_0^4 f(x)\,dx=\int_0^2 f(x)\,dx+\int_2^4 f(x)\,dx$.`,
        String.raw`לפי סעיף ב $\displaystyle\int_0^4 f(x)\,dx=0$, ולפי סעיף א $\displaystyle\int_0^2 f(x)\,dx=-12$.`,
      ],
      check: { kind: 'numeric', answer: 12, verify: "integrate('3*x^2-6*x-4', 2, 4)" },
      short: String.raw`$\displaystyle\int_2^4 f\,dx=\int_0^4 f\,dx-\int_0^2 f\,dx=0-(-12)=12$.`,
      full: [
        String.raw`תכונת האינטגרל המסוים: $\displaystyle\int_0^4 f(x)\,dx=\int_0^2 f(x)\,dx+\int_2^4 f(x)\,dx$.`,
        String.raw`מציבים את התוצאות: $0=-12+\displaystyle\int_2^4 f(x)\,dx$.`,
        String.raw`$\displaystyle\int_2^4 f(x)\,dx=12$.`,
        String.raw`בדיקה ישירה: $F(4)-F(2)=(64-48-16)-(-12)=12$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cint-6',
  level: 2,
  topicId: T,
  subtopicIds: ['int-polynomial-rational', 'int-antiderivative-point', 'int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{6x}{(x^2+1)^2}$, המוגדרת לכל $x$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-4, 4], yRange: [-2.5, 2.5], functions: [{ expr: '6*x/(x^2+1)^2', label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-6, 6], yRange: [0, 5], functions: [{ expr: '4-3/(x^2+1)', label: 'F' }], asymptotes: [{ y: 4 }], points: [{ x: 0, y: 1, label: '(0,1)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהפונקציות הבאות היא פונקציה קדומה של $f(x)$?`,
      hints: [
        String.raw`המונה הוא כמעט הנגזרת של הביטוי שבסוגריים במכנה: $(x^2+1)'=2x$.`,
        String.raw`רשמו $f(x)=3\cdot\dfrac{2x}{(x^2+1)^2}$ והשתמשו ב-$\displaystyle\int\dfrac{u'}{u^2}\,dx=-\dfrac1u+C$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$F(x)=\dfrac{3}{x^2+1}$`,
          String.raw`$F(x)=-\dfrac{6}{x^2+1}$`,
          String.raw`$F(x)=\dfrac{3x^2}{(x^2+1)^3}$`,
          String.raw`$F(x)=-\dfrac{3}{x^2+1}$`,
        ],
        correct: 3,
      },
      short: String.raw`$f(x)=3\cdot\dfrac{u'}{u^2}$ עבור $u=x^2+1$, ולכן $F(x)=-\dfrac{3}{x^2+1}$.`,
      full: [
        String.raw`מסמנים $u=x^2+1$, ואז $u'=2x$ ו-$f(x)=\dfrac{6x}{(x^2+1)^2}=3\cdot\dfrac{u'}{u^2}$.`,
        String.raw`$\displaystyle\int\dfrac{u'}{u^2}\,dx=\int u^{-2}\cdot u'\,dx=\dfrac{u^{-1}}{-1}+C=-\dfrac1u+C$.`,
        String.raw`$\displaystyle\int f(x)\,dx=-\dfrac{3}{x^2+1}+C$.`,
        String.raw`בדיקה בגזירה: $\left(-\dfrac{3}{x^2+1}\right)'=3(x^2+1)^{-2}\cdot 2x=\dfrac{6x}{(x^2+1)^2}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $\displaystyle\int_0^1 f(x)\,dx$.`,
      hints: [String.raw`הציבו את הגבולות בפונקציה הקדומה מסעיף א. שימו לב לסימנים.`],
      check: { kind: 'numeric', answer: 1.5, verify: "integrate('6*x/(x^2+1)^2', 0, 1)" },
      short: String.raw`$\left[-\dfrac{3}{x^2+1}\right]_0^1=-\dfrac32-(-3)=\dfrac32$.`,
      full: [
        String.raw`$\displaystyle\int_0^1 f(x)\,dx=\left[-\dfrac{3}{x^2+1}\right]_0^1$.`,
        String.raw`בגבול העליון: $-\dfrac{3}{1+1}=-\dfrac32$. בגבול התחתון: $-\dfrac{3}{0+1}=-3$.`,
        String.raw`$-\dfrac32-(-3)=\dfrac32$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`$F(x)$ היא הפונקציה הקדומה של $f(x)$ שהגרף שלה עובר דרך הנקודה $(0,\,1)$. לגרף של $F(x)$ יש אסימפטוטה אופקית $y=m$. מצאו את $m$.`,
      hints: [
        String.raw`מצאו קודם את קבוע האינטגרציה $C$ מהנקודה $(0,1)$.`,
        String.raw`$F(x)=-\dfrac{3}{x^2+1}+4$. לאיזה ערך שואף השבר כאשר $x$ גדל מאוד (או קטן מאוד)?`,
      ],
      check: { kind: 'numeric', answer: 4, verify: '1 + 3/(0^2+1)' },
      short: String.raw`$-3+C=1$, כלומר $C=4$ ו-$F(x)=4-\dfrac{3}{x^2+1}$. כאשר $x\to\pm\infty$ השבר שואף ל-$0$, ולכן $m=4$.`,
      full: [
        String.raw`$F(x)=-\dfrac{3}{x^2+1}+C$.`,
        String.raw`הצבת הנקודה $(0,1)$: $-\dfrac{3}{1}+C=1$, כלומר $C=4$.`,
        String.raw`$F(x)=4-\dfrac{3}{x^2+1}$.`,
        String.raw`כאשר $x\to\infty$ או $x\to-\infty$ המכנה $x^2+1$ גדל ללא גבול, והשבר $\dfrac{3}{x^2+1}$ שואף ל-$0$. לכן $F(x)\to 4$, והאסימפטוטה האופקית היא $y=4$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cint-7',
  level: 2,
  topicId: T,
  subtopicIds: ['int-antiderivative-point', 'int-polynomial-rational'],
  intro: String.raw`נגזרת הפונקציה $f(x)$ היא $f'(x)=2x-\dfrac{32}{x^3}$, והפונקציה מוגדרת בתחום $x>0$. גרף הפונקציה $f(x)$ עובר דרך הנקודה $(1,\,20)$. בשרטוט מוצג קטע קצר מגרף הנגזרת.`,
  diagram: { kind: 'plot', xRange: [0, 4.5], yRange: [-2, 8], functions: [{ expr: '2*x-32/x^3', label: "f'", domain: [2.7, 3.7] }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 5], yRange: [0, 26], functions: [{ expr: 'x^2+16/x^2+3', label: 'f', domain: [0.9, 4.5] }], points: [{ x: 2, y: 11, label: '(2,11)' }, { x: 1, y: 20, label: '(1,20)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הפונקציה $f(x)$.`,
      hints: [
        String.raw`רשמו $\dfrac{32}{x^3}=32x^{-3}$ וחשבו אינטגרל לכל איבר בנפרד.`,
        String.raw`$\displaystyle\int 32x^{-3}\,dx=32\cdot\dfrac{x^{-2}}{-2}=-\dfrac{16}{x^2}$. אחרי האינטגרל הציבו את הנקודה $(1,20)$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$f(x)=x^2+\dfrac{16}{x^2}+3$`,
          String.raw`$f(x)=x^2-\dfrac{16}{x^2}+35$`,
          String.raw`$f(x)=x^2+\dfrac{16}{x^2}$`,
          String.raw`$f(x)=x^2+\dfrac{8}{x^4}+11$`,
        ],
        correct: 0,
      },
      short: String.raw`$f(x)=x^2+\dfrac{16}{x^2}+C$, ומהנקודה: $1+16+C=20$, כלומר $C=3$.`,
      full: [
        String.raw`$f'(x)=2x-32x^{-3}$.`,
        String.raw`$f(x)=\displaystyle\int(2x-32x^{-3})\,dx=x^2-32\cdot\dfrac{x^{-2}}{-2}+C=x^2+\dfrac{16}{x^2}+C$.`,
        String.raw`הצבת הנקודה $(1,20)$: $1+16+C=20$, כלומר $C=3$.`,
        String.raw`$f(x)=x^2+\dfrac{16}{x^2}+3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הקיצון של $f(x)$.`,
      hints: [String.raw`בנקודת קיצון $f'(x)=0$. הנגזרת כבר נתונה.`, String.raw`$2x=\dfrac{32}{x^3}$, כלומר $x^4=16$. זכרו ש-$x>0$.`],
      check: { kind: 'numeric', answer: 2, verify: "root('2*x-32/x^3', 1, 4)" },
      short: String.raw`$2x-\dfrac{32}{x^3}=0$, כלומר $x^4=16$, ובתחום $x>0$: $x=2$.`,
      full: [
        String.raw`$f'(x)=0$: $2x=\dfrac{32}{x^3}$.`,
        String.raw`כופלים ב-$x^3$ (שונה מ-$0$): $2x^4=32$, כלומר $x^4=16$.`,
        String.raw`בתחום $x>0$ הפתרון היחיד הוא $x=2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`קבעו את סוג נקודת הקיצון, וחשבו את שיעור ה-$y$ שלה.`,
      hints: [
        String.raw`בדקו את סימן $f'(x)$ משני צדי הנקודה, למשל ב-$x=1$ וב-$x=3$.`,
        String.raw`הציבו את שיעור ה-$x$ שמצאתם בפונקציה $f(x)$ מסעיף א.`,
      ],
      check: { kind: 'numeric', answer: 11, verify: "20 + integrate('2*x-32/x^3', 1, 2)" },
      short: String.raw`$f'(1)<0$ ו-$f'(3)>0$, ולכן זו נקודת מינימום: $f(2)=4+4+3=11$.`,
      full: [
        String.raw`$f'(1)=2-32=-30<0$, ולכן הפונקציה יורדת משמאל לנקודה.`,
        String.raw`$f'(3)=6-\dfrac{32}{27}>0$, ולכן הפונקציה עולה מימין לנקודה.`,
        String.raw`הפונקציה עוברת מירידה לעלייה, ולכן ב-$x=2$ יש נקודת מינימום.`,
        String.raw`$f(2)=4+\dfrac{16}{4}+3=11$. נקודת המינימום היא $(2,\,11)$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cint-8',
  level: 2,
  topicId: T,
  subtopicIds: ['int-composite', 'int-definite-areas'],
  intro: String.raw`נתונה הפונקציה $f(x)=(2x-1)^3$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-0.5, 2], yRange: [-5, 12], functions: [{ expr: '(2*x-1)^3', label: 'f', domain: [-0.35, 1.62] }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהפונקציות הבאות היא פונקציה קדומה של $f(x)$?`,
      hints: [
        String.raw`אין צורך לפתוח סוגריים. הביטוי הפנימי ליניארי, ולכן מעלים את החזקה ב-$1$ ומחלקים גם בחזקה החדשה וגם בנגזרת הפנימית.`,
        String.raw`$\displaystyle\int(ax+b)^n\,dx=\dfrac{(ax+b)^{n+1}}{a(n+1)}+C$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$F(x)=\dfrac{(2x-1)^4}{4}$`,
          String.raw`$F(x)=\dfrac{(2x-1)^4}{8}$`,
          String.raw`$F(x)=\dfrac{(2x-1)^4}{2}$`,
          String.raw`$F(x)=6(2x-1)^2$`,
        ],
        correct: 1,
      },
      short: String.raw`מחלקים בחזקה החדשה $4$ ובנגזרת הפנימית $2$: $F(x)=\dfrac{(2x-1)^4}{8}$.`,
      full: [
        String.raw`$\displaystyle\int(2x-1)^3\,dx=\dfrac{(2x-1)^4}{2\cdot 4}+C=\dfrac{(2x-1)^4}{8}+C$.`,
        String.raw`בדיקה בגזירה: $\left(\dfrac{(2x-1)^4}{8}\right)'=\dfrac{4(2x-1)^3\cdot 2}{8}=(2x-1)^3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $\displaystyle\int_{0.5}^{1.5}(2x-1)^3\,dx$.`,
      hints: [String.raw`הציבו את הגבולות בפונקציה הקדומה מסעיף א. מה ערך הסוגריים ב-$x=0.5$?`],
      check: { kind: 'numeric', answer: 2, verify: "integrate('(2*x-1)^3', 0.5, 1.5)" },
      short: String.raw`$\left[\dfrac{(2x-1)^4}{8}\right]_{0.5}^{1.5}=\dfrac{2^4}{8}-0=2$.`,
      full: [
        String.raw`ב-$x=1.5$: $2x-1=2$, ולכן $F(1.5)=\dfrac{2^4}{8}=2$.`,
        String.raw`ב-$x=0.5$: $2x-1=0$, ולכן $F(0.5)=0$.`,
        String.raw`$\displaystyle\int_{0.5}^{1.5}(2x-1)^3\,dx=2-0=2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון $a>0.5$ כך ש-$\displaystyle\int_{0.5}^{a}(2x-1)^3\,dx=32$. מצאו את $a$.`,
      hints: [
        String.raw`חשבו את האינטגרל עם הגבול העליון $a$ וקבלו משוואה.`,
        String.raw`$\dfrac{(2a-1)^4}{8}=32$, כלומר $(2a-1)^4=256$. זכרו ש-$a>0.5$, כלומר $2a-1>0$.`,
      ],
      check: { kind: 'numeric', answer: 2.5, verify: "root('(2*x-1)^4/8-32', 0.5, 5)" },
      short: String.raw`$\dfrac{(2a-1)^4}{8}=32$, כלומר $(2a-1)^4=256$ ו-$2a-1=4$, ולכן $a=2.5$.`,
      full: [
        String.raw`$\displaystyle\int_{0.5}^{a}(2x-1)^3\,dx=\dfrac{(2a-1)^4}{8}-0=\dfrac{(2a-1)^4}{8}$.`,
        String.raw`$\dfrac{(2a-1)^4}{8}=32$, כלומר $(2a-1)^4=256=4^4$.`,
        String.raw`$2a-1=4$ או $2a-1=-4$. מכיוון ש-$a>0.5$ מתקיים $2a-1>0$, ולכן $2a-1=4$.`,
        String.raw`$a=2.5$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cint-9',
  level: 3,
  topicId: T,
  subtopicIds: ['int-antiderivative-point', 'int-polynomial-rational', 'int-definite-areas'],
  intro: String.raw`נגזרת הפונקציה $f(x)$ היא $f'(x)=6x^2-6x-12$, והפונקציה מוגדרת לכל $x$. שיעור ה-$y$ של נקודת המינימום של $f(x)$ הוא $-15$. בשרטוט מוצג קטע קצר מגרף הנגזרת.`,
  diagram: { kind: 'plot', xRange: [-2.5, 3.5], yRange: [-16, 6], functions: [{ expr: '6*x^2-6*x-12', label: "f'", domain: [0.1, 1.1] }] },
  solutionDiagram: { kind: 'plot', xRange: [-3, 4], yRange: [-18, 15], functions: [{ expr: '2*x^3-3*x^2-12*x+5', label: 'f', domain: [-2.5, 3.5] }], points: [{ x: -1, y: 12, label: '(-1,12)' }, { x: 2, y: -15, label: '(2,-15)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המינימום של $f(x)$.`,
      hints: [
        String.raw`פתרו $f'(x)=0$. מתקבלות שתי נקודות חשודות.`,
        String.raw`$x=-1$ או $x=2$. קבעו באיזו מהן הנגזרת עוברת משלילית לחיובית.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: "root('6*x^2-6*x-12', 0, 5)" },
      short: String.raw`$6(x-2)(x+1)=0$. הנגזרת שלילית בין $-1$ ל-$2$ וחיובית אחרי $2$, ולכן המינימום ב-$x=2$.`,
      full: [
        String.raw`$6x^2-6x-12=0$, כלומר $x^2-x-2=0$ ו-$(x-2)(x+1)=0$. לכן $x=-1$ או $x=2$.`,
        String.raw`$f'(x)$ היא פרבולה ישרה (מקדם $x^2$ חיובי): חיובית עבור $x<-1$, שלילית עבור $-1<x<2$, וחיובית עבור $x>2$.`,
        String.raw`ב-$x=-1$ הפונקציה עוברת מעלייה לירידה (מקסימום), וב-$x=2$ מירידה לעלייה (מינימום).`,
        String.raw`נקודת המינימום ב-$x=2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הפונקציה $f(x)$, וחשבו את שיעור ה-$y$ של נקודת החיתוך של הגרף שלה עם ציר ה-$y$.`,
      hints: [
        String.raw`$f(x)=\displaystyle\int f'(x)\,dx=2x^3-3x^2-12x+C$.`,
        String.raw`נקודת המינימום היא $(2,\,-15)$. הציבו אותה כדי למצוא את $C$.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: "-15 - integrate('6*x^2-6*x-12', 0, 2)" },
      short: String.raw`$f(x)=2x^3-3x^2-12x+C$, ומ-$f(2)=-15$: $-20+C=-15$, כלומר $C=5$ ו-$f(0)=5$.`,
      full: [
        String.raw`$f(x)=\displaystyle\int(6x^2-6x-12)\,dx=2x^3-3x^2-12x+C$.`,
        String.raw`נקודת המינימום היא $(2,-15)$: $2\cdot 8-3\cdot 4-12\cdot 2+C=-15$, כלומר $16-12-24+C=-15$.`,
        String.raw`$-20+C=-15$, ולכן $C=5$ ו-$f(x)=2x^3-3x^2-12x+5$.`,
        String.raw`חיתוך עם ציר ה-$y$: $f(0)=5$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שיעור ה-$y$ של נקודת המקסימום של $f(x)$.`,
      hints: [String.raw`נקודת המקסימום ב-$x=-1$ (ראו סעיף א). הציבו בפונקציה שמצאתם.`],
      check: { kind: 'numeric', answer: 12, verify: "-15 + integrate('6*x^2-6*x-12', 2, -1)" },
      short: String.raw`$f(-1)=-2-3+12+5=12$.`,
      full: [
        String.raw`לפי סעיף א נקודת המקסימום ב-$x=-1$.`,
        String.raw`$f(-1)=2\cdot(-1)-3\cdot 1-12\cdot(-1)+5=-2-3+12+5=12$.`,
        String.raw`נקודת המקסימום היא $(-1,\,12)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את $\displaystyle\int_0^2 f(x)\,dx$.`,
      hints: [
        String.raw`כעת מחשבים אינטגרל של $f(x)$ עצמה, לא של הנגזרת.`,
        String.raw`פונקציה קדומה של $f$: $\dfrac{x^4}{2}-x^3-6x^2+5x$.`,
      ],
      check: { kind: 'numeric', answer: -14, verify: "integrate('2*x^3-3*x^2-12*x+5', 0, 2)" },
      short: String.raw`$\left[\dfrac{x^4}{2}-x^3-6x^2+5x\right]_0^2=8-8-24+10=-14$.`,
      full: [
        String.raw`$\displaystyle\int(2x^3-3x^2-12x+5)\,dx=\dfrac{x^4}{2}-x^3-6x^2+5x+C$.`,
        String.raw`ב-$x=2$: $\dfrac{16}{2}-8-24+10=-14$. ב-$x=0$: $0$.`,
        String.raw`$\displaystyle\int_0^2 f(x)\,dx=-14-0=-14$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cint-10',
  level: 3,
  topicId: T,
  subtopicIds: ['int-polynomial-rational', 'int-antiderivative-point', 'int-definite-areas'],
  intro: String.raw`נגזרת הפונקציה $f(x)$ היא $f'(x)=-\dfrac{8x}{(x^2+3)^2}$, והפונקציה מוגדרת לכל $x$. הישר $y=1$ הוא אסימפטוטה אופקית של גרף הפונקציה $f(x)$. בשרטוט מוצג קטע קצר מגרף הנגזרת.`,
  diagram: { kind: 'plot', xRange: [-4, 4], yRange: [-1.2, 1.2], functions: [{ expr: '-8*x/(x^2+3)^2', label: "f'", domain: [1.6, 3.2] }] },
  solutionDiagram: { kind: 'plot', xRange: [-6, 6], yRange: [0, 3], functions: [{ expr: '4/(x^2+3)+1', label: 'f' }], asymptotes: [{ y: 1 }], points: [{ x: 0, y: 7 / 3, label: '(0, 7/3)' }, { x: 1, y: 2, label: '(1,2)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהביטויים הבאים הוא $\displaystyle\int f'(x)\,dx$?`,
      hints: [
        String.raw`$(x^2+3)'=2x$. רשמו את המונה כמכפלה של מספר ב-$2x$.`,
        String.raw`$f'(x)=-4\cdot\dfrac{u'}{u^2}$ עבור $u=x^2+3$, ו-$\displaystyle\int\dfrac{u'}{u^2}\,dx=-\dfrac1u+C$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$-\dfrac{4}{x^2+3}+C$`,
          String.raw`$\dfrac{8}{x^2+3}+C$`,
          String.raw`$\dfrac{4}{x^2+3}+C$`,
          String.raw`$\dfrac{4}{(x^2+3)^3}+C$`,
        ],
        correct: 2,
      },
      short: String.raw`$f'(x)=-4\cdot\dfrac{u'}{u^2}$ עבור $u=x^2+3$, ולכן $\displaystyle\int f'(x)\,dx=\dfrac{4}{x^2+3}+C$.`,
      full: [
        String.raw`מסמנים $u=x^2+3$, $u'=2x$. אז $-\dfrac{8x}{(x^2+3)^2}=-4\cdot\dfrac{2x}{(x^2+3)^2}=-4\cdot\dfrac{u'}{u^2}$.`,
        String.raw`$\displaystyle\int\dfrac{u'}{u^2}\,dx=-\dfrac1u+C$.`,
        String.raw`$\displaystyle\int f'(x)\,dx=-4\cdot\left(-\dfrac{1}{x^2+3}\right)+C=\dfrac{4}{x^2+3}+C$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הפונקציה $f(x)$, וחשבו את $f(1)$.`,
      hints: [
        String.raw`$f(x)=\dfrac{4}{x^2+3}+C$. לאיזה ערך שואפת הפונקציה כאשר $x\to\pm\infty$?`,
        String.raw`השבר שואף ל-$0$, ולכן האסימפטוטה האופקית היא $y=C$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: '1 + 4/(1^2+3)' },
      short: String.raw`כאשר $x\to\pm\infty$ מתקיים $f(x)\to C$, ולכן $C=1$, $f(x)=\dfrac{4}{x^2+3}+1$ ו-$f(1)=2$.`,
      full: [
        String.raw`$f(x)=\dfrac{4}{x^2+3}+C$.`,
        String.raw`כאשר $x\to\infty$ או $x\to-\infty$ השבר $\dfrac{4}{x^2+3}$ שואף ל-$0$, ולכן $f(x)\to C$. האסימפטוטה האופקית היא $y=C$.`,
        String.raw`נתון שהאסימפטוטה היא $y=1$, ולכן $C=1$ ו-$f(x)=\dfrac{4}{x^2+3}+1$.`,
        String.raw`$f(1)=\dfrac{4}{4}+1=2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את נקודת הקיצון של $f(x)$ וקבעו את סוגה. רשמו את שיעור ה-$y$ שלה (אפשר לעגל לשתי ספרות אחרי הנקודה).`,
      hints: [
        String.raw`$f'(x)=0$ כאשר המונה מתאפס. המכנה חיובי תמיד.`,
        String.raw`סימן $f'(x)$ הפוך לסימן של $x$.`,
      ],
      check: { kind: 'numeric', answer: 2.33333333333, tol: 0.006, verify: "1 + 4/(root('-8*x/(x^2+3)^2', -1, 2)^2+3)" },
      short: String.raw`$f'(x)=0$ רק ב-$x=0$, והנגזרת עוברת שם מחיובית לשלילית: מקסימום $\left(0,\,\dfrac73\right)$, כלומר $y\approx 2.33$.`,
      full: [
        String.raw`$f'(x)=0$ כאשר $-8x=0$, כלומר $x=0$.`,
        String.raw`המכנה $(x^2+3)^2$ חיובי תמיד, ולכן סימן הנגזרת הוא כסימן $-8x$: חיובי עבור $x<0$ ושלילי עבור $x>0$.`,
        String.raw`הפונקציה עולה עבור $x<0$ ויורדת עבור $x>0$, ולכן ב-$x=0$ יש נקודת מקסימום.`,
        String.raw`$f(0)=\dfrac43+1=\dfrac73\approx 2.33$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את $\displaystyle\int_0^1 f'(x)\,dx$ (אפשר לעגל לשתי ספרות אחרי הנקודה).`,
      hints: [
        String.raw`$f(x)$ היא פונקציה קדומה של $f'(x)$.`,
        String.raw`$\displaystyle\int_0^1 f'(x)\,dx=f(1)-f(0)$, ושני הערכים כבר חושבו.`,
      ],
      check: { kind: 'numeric', answer: -0.333333333333, tol: 0.006, verify: "integrate('-8*x/(x^2+3)^2', 0, 1)" },
      short: String.raw`$\displaystyle\int_0^1 f'(x)\,dx=f(1)-f(0)=2-\dfrac73=-\dfrac13$.`,
      full: [
        String.raw`$f(x)$ היא פונקציה קדומה של $f'(x)$, ולכן $\displaystyle\int_0^1 f'(x)\,dx=f(1)-f(0)$.`,
        String.raw`לפי הסעיפים הקודמים $f(1)=2$ ו-$f(0)=\dfrac73$.`,
        String.raw`$\displaystyle\int_0^1 f'(x)\,dx=2-\dfrac73=-\dfrac13\approx -0.33$.`,
        String.raw`התוצאה שלילית, כי בתחום $0<x<1$ הנגזרת שלילית (הפונקציה יורדת).`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הוכיחו שלכל $x$ מתקיים $1<f(x)\le\dfrac73$.`,
      hints: [String.raw`מהו הערך הקטן ביותר של המכנה $x^2+3$? ומה סימן השבר $\dfrac{4}{x^2+3}$?`],
      check: { kind: 'self' },
      short: String.raw`$x^2+3\ge 3>0$, ולכן $0<\dfrac{4}{x^2+3}\le\dfrac43$, ומכאן $1<f(x)\le\dfrac73$.`,
      full: [
        String.raw`לכל $x$ מתקיים $x^2\ge 0$, ולכן $x^2+3\ge 3$.`,
        String.raw`המונה והמכנה חיוביים, ולכן $\dfrac{4}{x^2+3}>0$. מכיוון שהמכנה לפחות $3$: $\dfrac{4}{x^2+3}\le\dfrac43$.`,
        String.raw`מוסיפים $1$ לכל האגפים: $1<\dfrac{4}{x^2+3}+1\le\dfrac73$, כלומר $1<f(x)\le\dfrac73$.`,
        String.raw`השוויון מתקבל רק ב-$x=0$ (נקודת המקסימום), והערך $1$ אינו מתקבל (הגרף מתקרב לאסימפטוטה ואינו נוגע בה).`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cint-11',
  level: 3,
  topicId: T,
  subtopicIds: ['int-antiderivative-point', 'int-polynomial-rational', 'int-definite-areas'],
  intro: String.raw`הנגזרת השנייה של הפונקציה $f(x)$ היא $f''(x)=12x-6$. הישר $y=2x+3$ משיק לגרף הפונקציה $f(x)$ בנקודה $A$ ששיעור ה-$x$ שלה הוא $1$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [-1, 3], yRange: [0, 10], functions: [{ expr: '2*x+3', label: 'y=2x+3', domain: [-0.8, 2.8] }], points: [{ x: 1, y: 5, label: 'A' }] },
  solutionDiagram: { kind: 'plot', xRange: [-1, 3], yRange: [0, 10], functions: [{ expr: '2*x^3-3*x^2+2*x+4', label: 'f', domain: [-0.7, 1.75] }, { expr: '2*x+3', dashed: true, domain: [-0.8, 2.8] }], points: [{ x: 1, y: 5, label: 'A' }, { x: 0, y: 4, label: '(0,4)' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $f'(x)$.`,
      hints: [
        String.raw`$f'(x)=\displaystyle\int f''(x)\,dx$, עם קבוע אינטגרציה.`,
        String.raw`שיפוע המשיק בנקודה $A$ הוא $f'(1)$. מהו שיפוע הישר $y=2x+3$?`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$f'(x)=6x^2-6x$`, String.raw`$f'(x)=6x^2-6x+5$`, String.raw`$f'(x)=6x^2-6x+2$`, String.raw`$f'(x)=12x^2-6x-4$`],
        correct: 2,
      },
      short: String.raw`$f'(x)=6x^2-6x+C_1$, ושיפוע המשיק נותן $f'(1)=2$, כלומר $C_1=2$.`,
      full: [
        String.raw`$f'(x)=\displaystyle\int(12x-6)\,dx=6x^2-6x+C_1$.`,
        String.raw`שיפוע המשיק $y=2x+3$ הוא $2$, ולכן $f'(1)=2$.`,
        String.raw`$6-6+C_1=2$, כלומר $C_1=2$.`,
        String.raw`$f'(x)=6x^2-6x+2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הפונקציה $f(x)$, וחשבו את שיעור ה-$y$ של נקודת החיתוך של הגרף שלה עם ציר ה-$y$.`,
      hints: [
        String.raw`נקודת ההשקה $A$ נמצאת גם על המשיק. מצאו את שיעור ה-$y$ שלה.`,
        String.raw`$f(x)=2x^3-3x^2+2x+C_2$, והגרף עובר דרך $A(1,\,5)$.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: "(2*1+3) - integrate('6*x^2-6*x+2', 0, 1)" },
      short: String.raw`$A(1,5)$, $f(x)=2x^3-3x^2+2x+C_2$, ומ-$f(1)=5$: $C_2=4$. לכן $f(0)=4$.`,
      full: [
        String.raw`נקודת ההשקה על המשיק: $y=2\cdot 1+3=5$, כלומר $A(1,5)$.`,
        String.raw`$f(x)=\displaystyle\int(6x^2-6x+2)\,dx=2x^3-3x^2+2x+C_2$.`,
        String.raw`$f(1)=5$: $2-3+2+C_2=5$, כלומר $C_2=4$.`,
        String.raw`$f(x)=2x^3-3x^2+2x+4$, והחיתוך עם ציר ה-$y$: $f(0)=4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו שהפונקציה $f(x)$ עולה לכל $x$.`,
      hints: [String.raw`הראו ש-$f'(x)>0$ לכל $x$.`, String.raw`בדקו את הדיסקרימיננטה של $6x^2-6x+2$ ואת סימן המקדם של $x^2$.`],
      check: { kind: 'self' },
      short: String.raw`ל-$f'(x)=6x^2-6x+2$ יש $\Delta=36-48<0$ ומקדם $x^2$ חיובי, ולכן $f'(x)>0$ לכל $x$.`,
      full: [
        String.raw`$f'(x)=6x^2-6x+2$.`,
        String.raw`הדיסקרימיננטה: $\Delta=(-6)^2-4\cdot 6\cdot 2=36-48=-12<0$, ולכן לנגזרת אין נקודות אפס.`,
        String.raw`מקדם $x^2$ חיובי, ולכן הפרבולה כולה מעל ציר ה-$x$: $f'(x)>0$ לכל $x$.`,
        String.raw`נגזרת חיובית לכל $x$, ולכן $f(x)$ עולה לכל $x$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את $\displaystyle\int_0^1 f(x)\,dx$.`,
      hints: [String.raw`פונקציה קדומה של $f$: $\dfrac{x^4}{2}-x^3+x^2+4x$.`],
      check: { kind: 'numeric', answer: 4.5, verify: "integrate('2*x^3-3*x^2+2*x+4', 0, 1)" },
      short: String.raw`$\left[\dfrac{x^4}{2}-x^3+x^2+4x\right]_0^1=\dfrac12-1+1+4=4.5$.`,
      full: [
        String.raw`$\displaystyle\int(2x^3-3x^2+2x+4)\,dx=\dfrac{x^4}{2}-x^3+x^2+4x+C$.`,
        String.raw`ב-$x=1$: $\dfrac12-1+1+4=4.5$. ב-$x=0$: $0$.`,
        String.raw`$\displaystyle\int_0^1 f(x)\,dx=4.5$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cint-12',
  level: 3,
  topicId: T,
  subtopicIds: ['int-polynomial-rational', 'int-antiderivative-point', 'int-definite-areas', 'int-indefinite'],
  intro: String.raw`נתונה הפונקציה $f(x)=3x^2+ax-9$, כאשר $a$ פרמטר. נתון: $\displaystyle\int_0^2 f(x)\,dx=2$. $F(x)$ היא פונקציה קדומה של $f(x)$, והגרף שלה עובר דרך הנקודה $A(2,\,9)$. בשרטוט מוצג קטע קצר מגרף הפונקציה $F(x)$.`,
  diagram: { kind: 'plot', xRange: [-1, 4], yRange: [0, 18], functions: [{ expr: 'x^3+3*x^2-9*x+7', label: 'F', domain: [1.6, 2.4] }], points: [{ x: 2, y: 9, label: 'A' }] },
  solutionDiagram: { kind: 'plot', xRange: [-5, 3], yRange: [0, 40], functions: [{ expr: 'x^3+3*x^2-9*x+7', label: 'F', domain: [-4.4, 2.6] }, { expr: '-9*x+7', dashed: true, domain: [-3.5, 0.7] }], points: [{ x: 0, y: 7, label: '(0,7)' }, { x: -3, y: 34, label: '(-3,34)' }, { x: 2, y: 9, label: 'A' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a$.`,
      hints: [
        String.raw`חשבו את האינטגרל המסוים כאשר $a$ נשאר כפרמטר, והשוו ל-$2$.`,
        String.raw`$\left[x^3+\dfrac{a x^2}{2}-9x\right]_0^2=8+2a-18$.`,
      ],
      check: { kind: 'numeric', answer: 6, verify: '(2 - (2^3 - 9*2)) / (2^2/2)' },
      short: String.raw`$\left[x^3+\dfrac{ax^2}{2}-9x\right]_0^2=2a-10=2$, ולכן $a=6$.`,
      full: [
        String.raw`$\displaystyle\int(3x^2+ax-9)\,dx=x^3+\dfrac{ax^2}{2}-9x+C$.`,
        String.raw`$\displaystyle\int_0^2 f(x)\,dx=\left(8+\dfrac{4a}{2}-18\right)-0=2a-10$.`,
        String.raw`$2a-10=2$, ולכן $a=6$ ו-$f(x)=3x^2+6x-9$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הפונקציה $F(x)$.`,
      hints: [String.raw`$F(x)=x^3+3x^2-9x+C$. הציבו את הנקודה $A(2,9)$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$F(x)=x^3+3x^2-9x+9$`,
          String.raw`$F(x)=x^3+6x^2-9x-5$`,
          String.raw`$F(x)=6x+6$`,
          String.raw`$F(x)=x^3+3x^2-9x+7$`,
        ],
        correct: 3,
      },
      short: String.raw`$F(x)=x^3+3x^2-9x+C$, ומ-$F(2)=9$: $2+C=9$, כלומר $C=7$.`,
      full: [
        String.raw`$F(x)=\displaystyle\int(3x^2+6x-9)\,dx=x^3+3x^2-9x+C$.`,
        String.raw`הצבת $A(2,9)$: $8+12-18+C=9$, כלומר $2+C=9$ ו-$C=7$.`,
        String.raw`$F(x)=x^3+3x^2-9x+7$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מעבירים משיק לגרף של $F(x)$ בנקודת החיתוך שלו עם ציר ה-$y$. מצאו את שיפוע המשיק.`,
      hints: [String.raw`שיפוע המשיק לגרף של $F$ הוא $F'(x)$. מהי הנגזרת של פונקציה קדומה של $f$?`, String.raw`$F'(x)=f(x)$, ולכן השיפוע הוא $f(0)$.`],
      check: { kind: 'numeric', answer: -9, verify: "deriv('x^3+3*x^2-9*x+7', 0)" },
      short: String.raw`$F'(x)=f(x)$, ולכן השיפוע הוא $f(0)=-9$.`,
      full: [
        String.raw`נקודת החיתוך עם ציר ה-$y$: $x=0$, $F(0)=7$, כלומר $(0,7)$.`,
        String.raw`$F$ היא פונקציה קדומה של $f$, ולכן $F'(x)=f(x)=3x^2+6x-9$.`,
        String.raw`שיפוע המשיק: $F'(0)=f(0)=-9$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`המשיק מסעיף ג פוגש את הגרף של $F(x)$ בנקודה נוספת. מצאו את שיעור ה-$x$ שלה.`,
      hints: [
        String.raw`משוואת המשיק: $y=-9x+7$. השוו אותה ל-$F(x)$.`,
        String.raw`$x^3+3x^2-9x+7=-9x+7$, כלומר $x^3+3x^2=0$.`,
      ],
      check: { kind: 'numeric', answer: -3, verify: "root('x^3+3*x^2-9*x+7-(-9*x+7)', -5, -1)" },
      short: String.raw`משיק: $y=-9x+7$. מהשוואה: $x^2(x+3)=0$, והנקודה הנוספת ב-$x=-3$.`,
      full: [
        String.raw`המשיק עובר דרך $(0,7)$ ושיפועו $-9$: $y=-9x+7$.`,
        String.raw`$x^3+3x^2-9x+7=-9x+7$, כלומר $x^3+3x^2=0$.`,
        String.raw`$x^2(x+3)=0$, ולכן $x=0$ (נקודת ההשקה) או $x=-3$.`,
        String.raw`הנקודה הנוספת: $x=-3$, $y=-9\cdot(-3)+7=34$, כלומר $(-3,\,34)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הוכיחו שהנקודה הנוספת מסעיף ד היא נקודת מקסימום של $F(x)$.`,
      hints: [String.raw`נקודות הקיצון של $F$ הן הנקודות שבהן $F'(x)=f(x)=0$.`, String.raw`$f(x)=3(x+3)(x-1)$. בדקו את סימן $f(x)$ משני צדי $x=-3$.`],
      check: { kind: 'self' },
      short: String.raw`$F'(x)=f(x)=3(x+3)(x-1)$ מתאפסת ב-$x=-3$ ועוברת שם מחיובית לשלילית, ולכן $(-3,\,34)$ היא נקודת מקסימום.`,
      full: [
        String.raw`$F'(x)=f(x)=3x^2+6x-9=3(x^2+2x-3)=3(x+3)(x-1)$.`,
        String.raw`$F'(-3)=0$, ולכן $x=-3$ חשודה לקיצון.`,
        String.raw`$f(x)$ היא פרבולה ישרה עם נקודות אפס $-3$ ו-$1$: חיובית עבור $x<-3$ ושלילית עבור $-3<x<1$.`,
        String.raw`$F$ עוברת ב-$x=-3$ מעלייה לירידה, ולכן $(-3,\,34)$ היא נקודת מקסימום של $F(x)$.`,
      ],
    },
  ],
};

export const calcIntegralsTechnique: ExerciseSet = {
  id: 'calc-integrals-technique',
  questionnaire: '35581',
  title: 'אינטגרל לא מסוים',
  topicIds: ['integral-calculus'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
