import type { Exercise, ExerciseSet } from './types';

/**
 * סט: חוקי חזקות ולוגריתמים (שאלון 35582) — טכניקה אלגברית, בלי נגזרות ואינטגרלים.
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * ב-verify: log(x) הוא ln, ו-log(x, 2) הוא לוגריתם בבסיס 2.
 */

const T = 'exponential-logarithms';
const P = ['exp-powers-roots'];
const L = ['log-functions'];
const PE = ['exp-powers-roots', 'exp-functions'];
const EL = ['exp-functions', 'log-functions'];

const e1: Exercise = {
  id: 'elt-1',
  level: 1,
  topicId: T,
  subtopicIds: P,
  intro: String.raw`נתון הביטוי $\dfrac{27^{\frac23}\cdot9^{-\frac12}}{3^{-2}}$. בשרטוט מוצג גרף הפונקציה $y=3^x$.`,
  diagram: { kind: 'plot', xRange: [-2.5, 2.2], yRange: [-0.5, 10], functions: [{ expr: '3^x', label: 'y = 3^x' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ערך הביטוי, בלי מחשבון.`,
      hints: [
        String.raw`כל המספרים בביטוי הם חזקות של $3$. כתבו $27=3^3$ ו-$9=3^2$.`,
        String.raw`חזקה של חזקה: $\left(3^3\right)^{\frac23}=3^2$ ו-$\left(3^2\right)^{-\frac12}=3^{-1}$.`,
        String.raw`במכפלה מחברים מעריכים ובמנה מחסרים: $3^{2+(-1)-(-2)}$.`,
      ],
      check: { kind: 'numeric', answer: 27, verify: '27^(2/3)*9^(-1/2)/3^(-2)' },
      short: String.raw`הכול בבסיס $3$: $\dfrac{3^2\cdot3^{-1}}{3^{-2}}=3^{2-1+2}=3^3=27$.`,
      full: [
        String.raw`$27^{\frac23}=\left(3^3\right)^{\frac23}=3^{3\cdot\frac23}=3^2$.`,
        String.raw`$9^{-\frac12}=\left(3^2\right)^{-\frac12}=3^{-1}$.`,
        String.raw`המונה: $3^2\cdot3^{-1}=3^{2+(-1)}=3^1$.`,
        String.raw`המנה: $\dfrac{3^1}{3^{-2}}=3^{1-(-2)}=3^3=27$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'elt-2',
  level: 1,
  topicId: T,
  subtopicIds: P,
  intro: String.raw`שטח המלבן $ABCD$ הוא $8$ סמ"ר, ואורך הצלע $BC$ הוא $\sqrt5-1$ ס"מ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [6.47, 0], C: [6.47, 1.24], D: [0, 1.24] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'B', to: 'C', label: '√5 − 1' }],
    angles: [{ at: 'B', from: 'A', to: 'C', right: true }],
    labels: [{ at: [3.2, 0.62], text: 'S = 8' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו אורך הצלע $AB$ (בס"מ), לאחר ביטול השורש במכנה?`,
      hints: [
        String.raw`שטח מלבן הוא מכפלת צלעותיו, ולכן $AB=\dfrac{8}{\sqrt5-1}$.`,
        String.raw`כדי לבטל את השורש במכנה מכפילים מונה ומכנה בביטוי הצמוד, $\sqrt5+1$.`,
        String.raw`$(\sqrt5-1)(\sqrt5+1)=5-1=4$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$2\sqrt5-2$`, String.raw`$8\sqrt5+8$`, String.raw`$2\sqrt5+2$`, String.raw`$\dfrac{\sqrt5+1}{2}$`],
        correct: 2,
      },
      short: String.raw`$AB=\dfrac{8}{\sqrt5-1}\cdot\dfrac{\sqrt5+1}{\sqrt5+1}=\dfrac{8(\sqrt5+1)}{4}=2\sqrt5+2$.`,
      full: [
        String.raw`$AB\cdot BC=8$, ולכן $AB=\dfrac{8}{\sqrt5-1}$.`,
        String.raw`מכפילים מונה ומכנה בצמוד $\sqrt5+1$: $AB=\dfrac{8(\sqrt5+1)}{(\sqrt5-1)(\sqrt5+1)}$.`,
        String.raw`במכנה, לפי נוסחת הכפל המקוצר: $(\sqrt5)^2-1^2=5-1=4$.`,
        String.raw`$AB=\dfrac{8(\sqrt5+1)}{4}=2(\sqrt5+1)=2\sqrt5+2$ ס"מ (בערך $6.47$).`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'elt-3',
  level: 1,
  topicId: T,
  subtopicIds: L,
  intro: String.raw`נתון הביטוי $\log_6 12+\log_6 18-\log_6 6$. בשרטוט מוצג גרף הפונקציה $y=\log_6 x$.`,
  diagram: { kind: 'plot', xRange: [-0.5, 8], yRange: [-2, 2], functions: [{ expr: 'log(x, 6)', domain: [0.03, 8], label: 'y = log₆x' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ערך הביטוי, בלי מחשבון.`,
      hints: [
        String.raw`סכום לוגריתמים באותו בסיס הוא לוגריתם של מכפלה, והפרש הוא לוגריתם של מנה.`,
        String.raw`$\log_6\dfrac{12\cdot18}{6}=\log_6 36$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'log(12, 6)+log(18, 6)-log(6, 6)' },
      short: String.raw`$\log_6\dfrac{12\cdot18}{6}=\log_6 36=2$.`,
      full: [
        String.raw`$\log_a x+\log_a y=\log_a(xy)$: $\log_6 12+\log_6 18=\log_6(12\cdot18)=\log_6 216$.`,
        String.raw`$\log_a x-\log_a y=\log_a\dfrac{x}{y}$: $\log_6 216-\log_6 6=\log_6\dfrac{216}{6}=\log_6 36$.`,
        String.raw`$6^2=36$, ולכן $\log_6 36=2$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'elt-4',
  level: 1,
  topicId: T,
  subtopicIds: L,
  intro: String.raw`בשרטוט מוצגים הגרפים של $y=\log_2 x$ ושל $y=\log_8 x$.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 10],
    yRange: [-3, 4],
    functions: [
      { expr: 'log(x, 2)', domain: [0.13, 10], label: 'y = log₂x' },
      { expr: 'log(x, 8)', domain: [0.01, 10], label: 'y = log₈x' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\log_8 32$, בלי מחשבון.`,
      hints: [
        String.raw`$8$ ו-$32$ אינם חזקות שלמות זה של זה, אבל שניהם חזקות של $2$.`,
        String.raw`מעבר בסיס: $\log_8 32=\dfrac{\log_2 32}{\log_2 8}$.`,
      ],
      check: { kind: 'numeric', answer: 1.666666667, verify: 'log(32, 8)' },
      short: String.raw`מעבר לבסיס $2$: $\log_8 32=\dfrac{\log_2 32}{\log_2 8}=\dfrac53$.`,
      full: [
        String.raw`נוסחת מעבר הבסיס: $\log_a b=\dfrac{\log_c b}{\log_c a}$. בוחרים $c=2$.`,
        String.raw`$\log_2 32=5$ כי $2^5=32$, ו-$\log_2 8=3$ כי $2^3=8$.`,
        String.raw`$\log_8 32=\dfrac53$.`,
        String.raw`בדיקה: $8^{\frac53}=\left(2^3\right)^{\frac53}=2^5=32$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'elt-5',
  level: 2,
  topicId: T,
  subtopicIds: PE,
  intro: String.raw`פתרו את המשוואות המעריכיות שבסעיפים. בשרטוט מוצגים הגרפים של $y=2^x$ ושל $y=4^x$.`,
  diagram: {
    kind: 'plot',
    xRange: [-2.5, 2.5],
    yRange: [-0.5, 12],
    functions: [
      { expr: '2^x', label: 'y = 2^x' },
      { expr: '4^x', label: 'y = 4^x' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`פתרו את המשוואה $4^{x+1}=8^{2x-3}$.`,
      hints: [
        String.raw`כתבו את שני האגפים כחזקות של אותו בסיס.`,
        String.raw`$4=2^2$ ו-$8=2^3$, ולכן $2^{2(x+1)}=2^{3(2x-3)}$.`,
        String.raw`כשהבסיסים שווים, משווים מעריכים: $2x+2=6x-9$.`,
      ],
      check: { kind: 'numeric', answer: 2.75, verify: 'root("4^(x+1)-8^(2*x-3)", 2, 3.5)' },
      short: String.raw`בבסיס $2$: $2x+2=6x-9$, ולכן $x=\dfrac{11}{4}$.`,
      full: [
        String.raw`$4^{x+1}=\left(2^2\right)^{x+1}=2^{2x+2}$.`,
        String.raw`$8^{2x-3}=\left(2^3\right)^{2x-3}=2^{6x-9}$.`,
        String.raw`$2^{2x+2}=2^{6x-9}$, ולכן $2x+2=6x-9$.`,
        String.raw`$4x=11$, כלומר $x=\dfrac{11}{4}=2.75$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`למשוואה $4^x-6\cdot2^x+8=0$ יש שני פתרונות. מצאו את סכומם.`,
      hints: [
        String.raw`$4^x=\left(2^x\right)^2$. איזו הצבה הופכת את המשוואה לריבועית?`,
        String.raw`הציבו $t=2^x$ (כאשר $t>0$): $t^2-6t+8=0$.`,
        String.raw`מצאו את שני ערכי $t$, ולכל אחד מהם פתרו $2^x=t$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'root("4^x-6*2^x+8", 0.5, 1.5)+root("4^x-6*2^x+8", 1.5, 2.5)' },
      short: String.raw`$t=2^x$: $t^2-6t+8=0$, $t=2$ או $t=4$, כלומר $x=1$ או $x=2$. הסכום $3$.`,
      full: [
        String.raw`מציבים $t=2^x$, $t>0$. אז $4^x=t^2$ והמשוואה היא $t^2-6t+8=0$.`,
        String.raw`$(t-2)(t-4)=0$, ולכן $t=2$ או $t=4$. שני הערכים חיוביים ולכן מתאימים.`,
        String.raw`$2^x=2\ \Rightarrow\ x=1$; $\ 2^x=4\ \Rightarrow\ x=2$.`,
        String.raw`סכום הפתרונות: $1+2=3$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`פתרו את המשוואה $\sqrt[3]{4^x}=8\sqrt2$.`,
      hints: [
        String.raw`כתבו כל אגף כחזקה של $2$ עם מעריך רציונלי.`,
        String.raw`$\sqrt[3]{4^x}=\left(2^{2x}\right)^{\frac13}=2^{\frac{2x}{3}}$, ו-$8\sqrt2=2^3\cdot2^{\frac12}$.`,
        String.raw`$\dfrac{2x}{3}=\dfrac72$.`,
      ],
      check: { kind: 'numeric', answer: 5.25, verify: '3*log(8*sqrt(2), 4)' },
      short: String.raw`$2^{\frac{2x}{3}}=2^{\frac72}$, ולכן $x=\dfrac{21}{4}$.`,
      full: [
        String.raw`אגף שמאל: $\sqrt[3]{4^x}=\left(4^x\right)^{\frac13}=\left(2^{2x}\right)^{\frac13}=2^{\frac{2x}{3}}$.`,
        String.raw`אגף ימין: $8\sqrt2=2^3\cdot2^{\frac12}=2^{\frac72}$.`,
        String.raw`משווים מעריכים: $\dfrac{2x}{3}=\dfrac72$.`,
        String.raw`$x=\dfrac72\cdot\dfrac32=\dfrac{21}{4}=5.25$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'elt-6',
  level: 2,
  topicId: T,
  subtopicIds: L,
  intro: String.raw`נתונה המשוואה $\log_2(x-1)+\log_2(x+5)=4$. בשרטוט מוצג גרף הפונקציה $y=\log_2 x$.`,
  diagram: { kind: 'plot', xRange: [-0.5, 9], yRange: [-3, 4], functions: [{ expr: 'log(x, 2)', domain: [0.13, 9], label: 'y = log₂x' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההצבה של המשוואה?`,
      hints: [
        String.raw`לוגריתם מוגדר רק למספר חיובי. אילו שני תנאים צריכים להתקיים יחד?`,
        String.raw`$x-1>0$ וגם $x+5>0$. מהו החיתוך של שני התנאים?`,
      ],
      check: { kind: 'choice', options: [String.raw`$x>-5$`, String.raw`$x>1$`, String.raw`$x<-5$ או $x>1$`, String.raw`כל $x$`], correct: 1 },
      short: String.raw`$x-1>0$ וגם $x+5>0$, כלומר $x>1$.`,
      full: [
        String.raw`התנאי ל-$\log_2(x-1)$: $x-1>0$, כלומר $x>1$.`,
        String.raw`התנאי ל-$\log_2(x+5)$: $x+5>0$, כלומר $x>-5$.`,
        String.raw`שני התנאים צריכים להתקיים יחד ("וגם"), ולכן התחום הוא $x>1$.`,
        String.raw`שימו לב: התחום $x<-5$ או $x>1$ מתאים לביטוי $\log_2\big((x-1)(x+5)\big)$, אבל לא למשוואה הנתונה, שבה כל לוגריתם צריך להיות מוגדר בנפרד.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`פתרו את המשוואה.`,
      hints: [
        String.raw`אחדו את שני הלוגריתמים ללוגריתם אחד, של מכפלה.`,
        String.raw`$\log_2\big((x-1)(x+5)\big)=4$, ולכן $(x-1)(x+5)=2^4$.`,
        String.raw`פתרו את המשוואה הריבועית ובדקו כל פתרון מול תחום ההצבה.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'root("log(x-1, 2)+log(x+5, 2)-4", 1.5, 6)' },
      short: String.raw`$(x-1)(x+5)=16\ \Rightarrow\ x^2+4x-21=0$, $x=3$ או $x=-7$. רק $x=3$ בתחום.`,
      full: [
        String.raw`$\log_2(x-1)+\log_2(x+5)=\log_2\big((x-1)(x+5)\big)=4$.`,
        String.raw`לפי הגדרת הלוגריתם: $(x-1)(x+5)=2^4=16$.`,
        String.raw`$x^2+4x-5=16$, כלומר $x^2+4x-21=0$, ולכן $(x+7)(x-3)=0$.`,
        String.raw`$x=-7$ אינו בתחום $x>1$ ונפסל. הפתרון: $x=3$.`,
        String.raw`בדיקה: $\log_2 2+\log_2 8=1+3=4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`למשוואה $\ln^2x-3\ln x-4=0$ יש שני פתרונות. מצאו את מכפלתם. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הציבו $t=\ln x$ וקבלו משוואה ריבועית.`,
        String.raw`$t^2-3t-4=0$, ולכן $t=4$ או $t=-1$. כאן $t$ יכול להיות גם שלילי.`,
        String.raw`$x_1=e^4$ ו-$x_2=e^{-1}$. במכפלת חזקות מחברים מעריכים.`,
      ],
      check: {
        kind: 'numeric',
        answer: 20.08553692,
        tol: 0.01,
        verify: 'root("log(x)^2-3*log(x)-4", 0.1, 1)*root("log(x)^2-3*log(x)-4", 20, 100)',
      },
      short: String.raw`$t=\ln x$: $t=4$ או $t=-1$, כלומר $x=e^4$ או $x=e^{-1}$. המכפלה: $e^3\approx20.09$.`,
      full: [
        String.raw`תחום ההצבה: $x>0$. מציבים $t=\ln x$: $t^2-3t-4=0$.`,
        String.raw`$(t-4)(t+1)=0$, ולכן $t=4$ או $t=-1$.`,
        String.raw`$\ln x=4\ \Rightarrow\ x=e^4$; $\ \ln x=-1\ \Rightarrow\ x=e^{-1}$. שני הפתרונות חיוביים, ולכן בתחום.`,
        String.raw`המכפלה: $e^4\cdot e^{-1}=e^{4-1}=e^3\approx20.09$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'elt-7',
  level: 2,
  topicId: T,
  subtopicIds: EL,
  intro: String.raw`פתרו את אי-השוויונות המעריכיים שבסעיפים. בשרטוט מוצגים קטעים מהגרפים של $y=2^x$ ושל $y=5^{x-3}$ (לסעיף ג).`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 4.5],
    yRange: [-1, 18],
    functions: [
      { expr: '2^x', domain: [0, 4], label: 'y = 2^x' },
      { expr: '5^(x-3)', domain: [0, 4], label: 'y = 5^(x−3)' },
    ],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-0.5, 6.5],
    yRange: [-5, 90],
    functions: [
      { expr: '2^x', domain: [0, 6.4], label: 'y = 2^x' },
      { expr: '5^(x-3)', domain: [0, 5.8], label: 'y = 5^(x−3)' },
    ],
    points: [{ x: 5.269, y: 38.55, label: 'x ≈ 5.27' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו פתרון אי-השוויון $\left(\dfrac13\right)^{2x-1}>27$?`,
      hints: [
        String.raw`כתבו את שני האגפים כחזקות של $3$.`,
        String.raw`$\left(\dfrac13\right)^{2x-1}=3^{-(2x-1)}$ ו-$27=3^3$. הבסיס $3$ גדול מ-$1$, ולכן כיוון אי-השוויון נשמר במעריכים.`,
        String.raw`$-2x+1>3$. שימו לב לכיוון אי-השוויון כשמחלקים במספר שלילי.`,
      ],
      check: { kind: 'choice', options: [String.raw`$x>-1$`, String.raw`$x>2$`, String.raw`$x<2$`, String.raw`$x<-1$`], correct: 3 },
      short: String.raw`$3^{-2x+1}>3^3\ \Rightarrow\ -2x+1>3\ \Rightarrow\ x<-1$.`,
      full: [
        String.raw`$\left(\dfrac13\right)^{2x-1}=\left(3^{-1}\right)^{2x-1}=3^{-2x+1}$, ו-$27=3^3$.`,
        String.raw`$3^{-2x+1}>3^3$. הפונקציה $3^x$ עולה, ולכן $-2x+1>3$.`,
        String.raw`$-2x>2$. מחלקים ב-$-2$ והופכים את כיוון אי-השוויון: $x<-1$.`,
        String.raw`דרך אחרת: נשארים בבסיס $\dfrac13$, $27=\left(\dfrac13\right)^{-3}$. הבסיס קטן מ-$1$, ולכן הכיוון מתהפך: $2x-1<-3$, ושוב $x<-1$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`פתרון אי-השוויון $e^{2x}-5e^x+4<0$ הוא מהצורה $a<x<b$. מצאו את $b$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הציבו $t=e^x$ וקבלו אי-שוויון ריבועי.`,
        String.raw`$t^2-5t+4<0$ מתקיים בין השורשים: $1<t<4$.`,
        String.raw`$1<e^x<4$. הוציאו $\ln$ משלושת האגפים (הפונקציה $\ln$ עולה).`,
      ],
      check: { kind: 'numeric', answer: 1.386294361, tol: 0.01, verify: 'root("exp(2*x)-5*exp(x)+4", 0.5, 3)' },
      short: String.raw`$t=e^x$: $1<t<4$, כלומר $0<x<\ln4$. לכן $b=\ln4\approx1.39$.`,
      full: [
        String.raw`מציבים $t=e^x$, $t>0$: $t^2-5t+4<0$.`,
        String.raw`$(t-1)(t-4)<0$. זו פרבולה "מחייכת", והיא שלילית בין השורשים: $1<t<4$.`,
        String.raw`$1<e^x<4$. הפונקציה $\ln$ עולה, ולכן $\ln1<x<\ln4$, כלומר $0<x<\ln4$.`,
        String.raw`$a=0$ ו-$b=\ln4=2\ln2\approx1.39$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו המספר השלם הקטן ביותר שמקיים את אי-השוויון $2^x<5^{x-3}$?`,
      hints: [
        String.raw`הבסיסים שונים ואי אפשר לעבור לבסיס משותף פשוט. הוציאו $\ln$ משני האגפים.`,
        String.raw`$x\ln2<(x-3)\ln5$. העבירו את האיברים עם $x$ לאגף אחד.`,
        String.raw`$x(\ln5-\ln2)>3\ln5$. מה הסימן של $\ln5-\ln2$?`,
      ],
      check: { kind: 'numeric', answer: 6, verify: 'ceil(3*log(5)/(log(5)-log(2)))' },
      short: String.raw`$x\ln2<(x-3)\ln5\ \Rightarrow\ x>\dfrac{3\ln5}{\ln5-\ln2}\approx5.27$, ולכן השלם הקטן ביותר הוא $6$.`,
      full: [
        String.raw`שני האגפים חיוביים ו-$\ln$ פונקציה עולה, ולכן $\ln\left(2^x\right)<\ln\left(5^{x-3}\right)$.`,
        String.raw`לפי חוק החזקה בלוגריתם: $x\ln2<(x-3)\ln5=x\ln5-3\ln5$.`,
        String.raw`$3\ln5<x\ln5-x\ln2=x(\ln5-\ln2)$.`,
        String.raw`$\ln5-\ln2=\ln2.5>0$, ולכן מחלקים בלי להפוך את הכיוון: $x>\dfrac{3\ln5}{\ln2.5}\approx\dfrac{4.8283}{0.9163}\approx5.27$.`,
        String.raw`המספר השלם הקטן ביותר שגדול מ-$5.27$ הוא $6$. בדיקה: $2^6=64<5^3=125$, ואילו $2^5=32>5^2=25$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'elt-8',
  level: 2,
  topicId: T,
  subtopicIds: L,
  intro: String.raw`פתרו את אי-השוויונות הלוגריתמיים שבסעיפים. בשרטוט מוצגים הגרפים של $y=\log_3 x$ (פונקציה עולה) ושל $y=\log_{0.5}x$ (פונקציה יורדת).`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 9.5],
    yRange: [-3.5, 3.5],
    functions: [
      { expr: 'log(x, 3)', domain: [0.03, 9.5], label: 'y = log₃x' },
      { expr: 'log(x, 0.5)', domain: [0.09, 9.5], label: 'y = log₀.₅x' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו פתרון אי-השוויון $\log_3(2x-5)<2$?`,
      hints: [
        String.raw`התחילו בתחום ההצבה: $2x-5>0$.`,
        String.raw`כתבו $2=\log_3 9$. הבסיס $3$ גדול מ-$1$, ולכן כיוון אי-השוויון נשמר: $2x-5<9$.`,
        String.raw`הפתרון הוא החיתוך של התחום עם $x<7$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\dfrac52<x<7$`, String.raw`$x<7$`, String.raw`$x>7$`, String.raw`$\dfrac52<x<\dfrac{11}{2}$`],
        correct: 0,
      },
      short: String.raw`תחום: $x>\dfrac52$. $2x-5<3^2=9\ \Rightarrow\ x<7$. הפתרון: $\dfrac52<x<7$.`,
      full: [
        String.raw`תחום ההצבה: $2x-5>0$, כלומר $x>\dfrac52$.`,
        String.raw`$\log_3(2x-5)<2=\log_3 9$. הפונקציה $\log_3$ עולה, ולכן $2x-5<9$.`,
        String.raw`$2x<14$, כלומר $x<7$.`,
        String.raw`חיתוך עם התחום: $\dfrac52<x<7$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו פתרון אי-השוויון $\log_{0.5}(x+1)\ge-3$?`,
      hints: [
        String.raw`תחום ההצבה: $x+1>0$.`,
        String.raw`$-3=\log_{0.5}\left(0.5^{-3}\right)=\log_{0.5}8$.`,
        String.raw`הבסיס $0.5$ קטן מ-$1$, ולכן הפונקציה יורדת וכיוון אי-השוויון מתהפך.`,
      ],
      check: { kind: 'choice', options: [String.raw`$x\ge7$`, String.raw`$x\le7$`, String.raw`$-1<x\le7$`, String.raw`$x>-1$`], correct: 2 },
      short: String.raw`תחום: $x>-1$. בסיס קטן מ-$1$ הופך כיוון: $x+1\le0.5^{-3}=8$. הפתרון: $-1<x\le7$.`,
      full: [
        String.raw`תחום ההצבה: $x+1>0$, כלומר $x>-1$.`,
        String.raw`$0.5^{-3}=2^3=8$, ולכן $-3=\log_{0.5}8$ ואי-השוויון הוא $\log_{0.5}(x+1)\ge\log_{0.5}8$.`,
        String.raw`הפונקציה $\log_{0.5}$ יורדת (ראו שרטוט), ולכן כיוון אי-השוויון מתהפך: $x+1\le8$, כלומר $x\le7$.`,
        String.raw`חיתוך עם התחום: $-1<x\le7$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`פתרון אי-השוויון $\ln(x^2-3)>\ln(2x)$ הוא מהצורה $x>a$. מצאו את $a$.`,
      hints: [
        String.raw`תחום ההצבה: $x^2-3>0$ וגם $2x>0$.`,
        String.raw`הפונקציה $\ln$ עולה, ולכן $x^2-3>2x$.`,
        String.raw`פתרו $x^2-2x-3>0$ וחתכו עם התחום $x>\sqrt3$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'root("x^2-3-2*x", 2, 5)' },
      short: String.raw`תחום: $x>\sqrt3$. $x^2-2x-3>0\ \Rightarrow\ x<-1$ או $x>3$. החיתוך: $x>3$, כלומר $a=3$.`,
      full: [
        String.raw`תחום ההצבה: $2x>0$, כלומר $x>0$; וגם $x^2-3>0$, כלומר $x>\sqrt3$ או $x<-\sqrt3$. יחד: $x>\sqrt3$.`,
        String.raw`$\ln$ פונקציה עולה, ולכן $x^2-3>2x$, כלומר $x^2-2x-3>0$.`,
        String.raw`$(x-3)(x+1)>0$: פרבולה "מחייכת", חיובית מחוץ לשורשים: $x<-1$ או $x>3$.`,
        String.raw`חיתוך עם התחום $x>\sqrt3\approx1.73$: נשאר $x>3$. לכן $a=3$.`,
      ],
    },
  ],
};

const F9 = 'log(x+2, 2)';
const G9 = '1+log(4-x, 2)';

const e9: Exercise = {
  id: 'elt-9',
  level: 3,
  topicId: T,
  subtopicIds: L,
  intro: String.raw`נתונות הפונקציות $f(x)=\log_2(x+2)$ ו-$g(x)=1+\log_2(4-x)$. בשרטוט מוצג קטע קצר מהגרף של כל אחת מהפונקציות.`,
  diagram: {
    kind: 'plot',
    xRange: [-3, 5],
    yRange: [-3, 5],
    functions: [
      { expr: F9, domain: [-1.5, 1], label: 'f' },
      { expr: G9, domain: [-1.5, 1], label: 'g' },
    ],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3, 5],
    yRange: [-3, 5],
    functions: [
      { expr: F9, domain: [-1.9, 3.9], label: 'f' },
      { expr: G9, domain: [-1.9, 3.9], label: 'g' },
    ],
    asymptotes: [{ x: -2 }, { x: 4 }],
    points: [{ x: 2, y: 2, label: '(2, 2)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו התחום שבו שתי הפונקציות מוגדרות?`,
      hints: [String.raw`לכל פונקציה: הביטוי שבתוך הלוגריתם חייב להיות חיובי.`, String.raw`$x+2>0$ וגם $4-x>0$.`],
      check: { kind: 'choice', options: [String.raw`$x>-2$`, String.raw`$x<4$`, String.raw`$x<-2$ או $x>4$`, String.raw`$-2<x<4$`], correct: 3 },
      short: String.raw`$x+2>0$ וגם $4-x>0$, כלומר $-2<x<4$.`,
      full: [
        String.raw`$f$ מוגדרת כאשר $x+2>0$, כלומר $x>-2$.`,
        String.raw`$g$ מוגדרת כאשר $4-x>0$, כלומר $x<4$.`,
        String.raw`שתיהן מוגדרות בחיתוך: $-2<x<4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך של הגרפים.`,
      hints: [
        String.raw`פתרו $f(x)=g(x)$. כתבו את $1$ כלוגריתם בבסיס $2$.`,
        String.raw`$1=\log_2 2$, ולכן $g(x)=\log_2\big(2(4-x)\big)$.`,
        String.raw`$x+2=2(4-x)$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'root("log(x+2, 2)-1-log(4-x, 2)", 0, 3)' },
      short: String.raw`$\log_2(x+2)=\log_2(8-2x)\ \Rightarrow\ x+2=8-2x\ \Rightarrow\ x=2$.`,
      full: [
        String.raw`$g(x)=\log_2 2+\log_2(4-x)=\log_2\big(2(4-x)\big)=\log_2(8-2x)$.`,
        String.raw`$\log_2(x+2)=\log_2(8-2x)$. לוגריתמים באותו בסיס שווים רק כשהביטויים שבתוכם שווים: $x+2=8-2x$.`,
        String.raw`$3x=6$, כלומר $x=2$. הפתרון בתחום $-2<x<4$.`,
        String.raw`בדיקה: $f(2)=\log_2 4=2$ ו-$g(2)=1+\log_2 2=2$. נקודת החיתוך: $(2,2)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לאילו ערכי $x$ מתקיים $f(x)>g(x)$?`,
      hints: [
        String.raw`השתמשו בצורה $g(x)=\log_2(8-2x)$ מסעיף ב.`,
        String.raw`הבסיס $2$ גדול מ-$1$, ולכן $x+2>8-2x$.`,
        String.raw`אל תשכחו לחתוך את התוצאה עם התחום מסעיף א.`,
      ],
      check: { kind: 'choice', options: [String.raw`$-2<x<2$`, String.raw`$2<x<4$`, String.raw`$x>2$`, String.raw`$x<2$`], correct: 1 },
      short: String.raw`$x+2>8-2x\ \Rightarrow\ x>2$, ובחיתוך עם התחום: $2<x<4$.`,
      full: [
        String.raw`$\log_2(x+2)>\log_2(8-2x)$.`,
        String.raw`הפונקציה $\log_2$ עולה, ולכן $x+2>8-2x$, כלומר $x>2$.`,
        String.raw`אי-השוויון מוגדר רק בתחום $-2<x<4$, ולכן הפתרון הוא $2<x<4$.`,
        String.raw`הסבר נוסף: $f$ עולה ו-$g$ יורדת, ולכן אחרי נקודת החיתוך $x=2$ הגרף של $f$ נמצא מעל הגרף של $g$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את $x$ שעבורו $f(x)$ גדול מ-$g(x)$ ב-$2$ בדיוק.`,
      hints: [
        String.raw`פתרו $f(x)-g(x)=2$.`,
        String.raw`$\log_2(x+2)-\log_2(4-x)=3$. הפרש לוגריתמים הוא לוגריתם של מנה.`,
        String.raw`$\dfrac{x+2}{4-x}=2^3$.`,
      ],
      check: { kind: 'numeric', answer: 3.333333333, verify: 'root("log(x+2, 2)-1-log(4-x, 2)-2", 2.5, 3.9)' },
      short: String.raw`$\log_2\dfrac{x+2}{4-x}=3\ \Rightarrow\ x+2=8(4-x)\ \Rightarrow\ x=\dfrac{10}{3}$.`,
      full: [
        String.raw`$f(x)-g(x)=\log_2(x+2)-1-\log_2(4-x)=2$, ולכן $\log_2(x+2)-\log_2(4-x)=3$.`,
        String.raw`$\log_2\dfrac{x+2}{4-x}=3$, ולכן $\dfrac{x+2}{4-x}=2^3=8$.`,
        String.raw`בתחום $4-x>0$, ולכן מכפילים: $x+2=32-8x$.`,
        String.raw`$9x=30$, כלומר $x=\dfrac{10}{3}\approx3.33$. הערך נמצא בתחום $2<x<4$, כצפוי מסעיף ג.`,
      ],
    },
  ],
};

const F10 = '9^x-4*3^(x+1)+27';

const e10: Exercise = {
  id: 'elt-10',
  level: 3,
  topicId: T,
  subtopicIds: EL,
  intro: String.raw`נתונה הפונקציה $f(x)=9^x-4\cdot3^{x+1}+27$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-3.5, 3], yRange: [-12, 34], functions: [{ expr: F10, domain: [-3.3, -0.4], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3.5, 3],
    yRange: [-12, 34],
    functions: [{ expr: F10, domain: [-3.5, 2.3], label: 'f' }],
    asymptotes: [{ y: 27 }],
    points: [
      { x: 0, y: 16, label: '(0, 16)' },
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 1.631, y: -9, label: 'min' },
      { x: 2.262, y: 27 },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת החיתוך של גרף הפונקציה עם ציר ה-$y$.`,
      hints: [String.raw`הציבו $x=0$.`, String.raw`$9^0=1$ ו-$3^{0+1}=3$.`],
      check: { kind: 'numeric', answer: 16, verify: '9^0-4*3^(0+1)+27' },
      short: String.raw`$f(0)=1-4\cdot3+27=16$.`,
      full: [String.raw`על ציר ה-$y$ מתקיים $x=0$.`, String.raw`$f(0)=9^0-4\cdot3^1+27=1-12+27=16$. הנקודה: $(0,16)$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`גרף הפונקציה חותך את ציר ה-$x$ בשתי נקודות. מצאו את שיעור ה-$x$ של הנקודה הימנית מביניהן.`,
      hints: [
        String.raw`פתרו $f(x)=0$. שימו לב ש-$3^{x+1}=3\cdot3^x$ וש-$9^x=\left(3^x\right)^2$.`,
        String.raw`הציבו $t=3^x$: $t^2-12t+27=0$.`,
        String.raw`$t=3$ או $t=9$. חזרו ל-$x$ ובחרו את הפתרון הגדול.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'root("9^x-4*3^(x+1)+27", 1.5, 3)' },
      short: String.raw`$t=3^x$: $t^2-12t+27=0$, $t=3$ או $t=9$, כלומר $x=1$ או $x=2$. הנקודה הימנית: $x=2$.`,
      full: [
        String.raw`$4\cdot3^{x+1}=4\cdot3\cdot3^x=12\cdot3^x$, ו-$9^x=\left(3^x\right)^2$.`,
        String.raw`מציבים $t=3^x$, $t>0$: $t^2-12t+27=0$.`,
        String.raw`$(t-3)(t-9)=0$, ולכן $t=3$ או $t=9$.`,
        String.raw`$3^x=3\ \Rightarrow\ x=1$; $\ 3^x=9\ \Rightarrow\ x=2$.`,
        String.raw`נקודות החיתוך: $(1,0)$ ו-$(2,0)$. הימנית היא ב-$x=2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לאילו ערכי $x$ הפונקציה שלילית?`,
      hints: [
        String.raw`פתרו $t^2-12t+27<0$ עבור $t=3^x$.`,
        String.raw`$3<t<9$, כלומר $3^1<3^x<3^2$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$1<x<2$`, String.raw`$x<1$ או $x>2$`, String.raw`$3<x<9$`, String.raw`$0<x<2$`], correct: 0 },
      short: String.raw`$3<3^x<9$, והבסיס גדול מ-$1$, ולכן $1<x<2$.`,
      full: [
        String.raw`$f(x)<0$ שקול ל-$t^2-12t+27<0$, כאשר $t=3^x$.`,
        String.raw`$(t-3)(t-9)<0$: פרבולה "מחייכת", שלילית בין השורשים: $3<t<9$.`,
        String.raw`$3^1<3^x<3^2$. הפונקציה $3^x$ עולה, ולכן $1<x<2$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הישר $y=27$ חותך את גרף הפונקציה בנקודה אחת. מצאו את שיעור ה-$x$ שלה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`פתרו $f(x)=27$. מה קורה ל-$27$ בשני האגפים?`,
        String.raw`$9^x=12\cdot3^x$. מותר לחלק ב-$3^x$, כי הוא חיובי לכל $x$.`,
        String.raw`$3^x=12$, ולכן $x=\log_3 12$. עברו לבסיס $e$ כדי לחשב במחשבון.`,
      ],
      check: { kind: 'numeric', answer: 2.261859507, tol: 0.01, verify: 'root("9^x-4*3^(x+1)+27-27", 2, 3)' },
      short: String.raw`$9^x=12\cdot3^x\ \Rightarrow\ 3^x=12\ \Rightarrow\ x=\log_3 12=\dfrac{\ln12}{\ln3}\approx2.26$.`,
      full: [
        String.raw`$9^x-12\cdot3^x+27=27$, ולכן $9^x-12\cdot3^x=0$.`,
        String.raw`$3^x\left(3^x-12\right)=0$. מכיוון ש-$3^x>0$ לכל $x$, נשאר $3^x=12$.`,
        String.raw`$x=\log_3 12$. מעבר בסיס: $x=\dfrac{\ln12}{\ln3}\approx\dfrac{2.4849}{1.0986}\approx2.26$.`,
        String.raw`יש רק פתרון אחד, ולכן הישר חותך את הגרף בנקודה אחת. (כאשר $x\to-\infty$ הגרף מתקרב לישר $y=27$ מלמטה, בלי לחתוך אותו.)`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את הערך הקטן ביותר שהפונקציה מקבלת, בלי לגזור. (הדרכה: היעזרו בהצבה $t=3^x$ ובקודקוד של פרבולה.)`,
      hints: [
        String.raw`אחרי ההצבה מתקבל $y=t^2-12t+27$, פרבולה "מחייכת" במשתנה $t$.`,
        String.raw`קודקוד הפרבולה נמצא ב-$t=-\dfrac{b}{2a}=6$. האם יש $x$ שעבורו $3^x=6$?`,
      ],
      check: { kind: 'numeric', answer: -9, verify: '27-12^2/4' },
      short: String.raw`$y=t^2-12t+27=(t-6)^2-9$, והמינימום $-9$ מתקבל כאשר $3^x=6$.`,
      full: [
        String.raw`עם $t=3^x$: $f=t^2-12t+27$, כאשר $t$ מקבל כל ערך חיובי.`,
        String.raw`השלמה לריבוע: $t^2-12t+27=(t-6)^2-36+27=(t-6)^2-9$.`,
        String.raw`$(t-6)^2\ge0$, ולכן $f\ge-9$, ושוויון מתקבל כאשר $t=6$.`,
        String.raw`$t=6$ חיובי, ולכן יש $x$ מתאים: $3^x=6$, כלומר $x=\log_3 6\approx1.63$ (בין שתי נקודות החיתוך עם ציר ה-$x$, כצפוי).`,
        String.raw`הערך הקטן ביותר של הפונקציה הוא $-9$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'elt-11',
  level: 3,
  topicId: T,
  subtopicIds: EL,
  intro: String.raw`מסמנים $a=\log_2 3$. בשרטוט מוצג גרף הפונקציה $y=\log_2 x$ והנקודה $(3,a)$ שעליו.`,
  diagram: {
    kind: 'plot',
    xRange: [-0.5, 9],
    yRange: [-3, 4],
    functions: [{ expr: 'log(x, 2)', domain: [0.13, 9], label: 'y = log₂x' }],
    points: [{ x: 3, y: 1.585, label: '(3, a)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את $\log_{12}18$ באמצעות $a$.`,
      hints: [
        String.raw`עברו לבסיס $2$: $\log_{12}18=\dfrac{\log_2 18}{\log_2 12}$.`,
        String.raw`פרקו לגורמים: $18=2\cdot3^2$ ו-$12=2^2\cdot3$.`,
        String.raw`$\log_2\left(2\cdot3^2\right)=\log_2 2+2\log_2 3$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\dfrac{2+a}{1+2a}$`, String.raw`$\dfrac{1+a^2}{2+a}$`, String.raw`$\dfrac{1+2a}{2+a}$`, String.raw`$\dfrac{3a}{2}$`],
        correct: 2,
      },
      short: String.raw`$\log_{12}18=\dfrac{\log_2(2\cdot3^2)}{\log_2(2^2\cdot3)}=\dfrac{1+2a}{2+a}$.`,
      full: [
        String.raw`מעבר לבסיס $2$: $\log_{12}18=\dfrac{\log_2 18}{\log_2 12}$.`,
        String.raw`המונה: $\log_2 18=\log_2\left(2\cdot3^2\right)=\log_2 2+2\log_2 3=1+2a$.`,
        String.raw`המכנה: $\log_2 12=\log_2\left(2^2\cdot3\right)=2\log_2 2+\log_2 3=2+a$.`,
        String.raw`$\log_{12}18=\dfrac{1+2a}{2+a}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו: $\log_6 2=\dfrac{1}{1+a}$.`,
      hints: [String.raw`עברו לבסיס $2$.`, String.raw`$\log_6 2=\dfrac{\log_2 2}{\log_2 6}$, ו-$6=2\cdot3$.`],
      check: { kind: 'self' },
      short: String.raw`$\log_6 2=\dfrac{\log_2 2}{\log_2 6}=\dfrac{1}{\log_2 2+\log_2 3}=\dfrac{1}{1+a}$.`,
      full: [
        String.raw`מעבר לבסיס $2$: $\log_6 2=\dfrac{\log_2 2}{\log_2 6}=\dfrac{1}{\log_2 6}$.`,
        String.raw`$\log_2 6=\log_2(2\cdot3)=\log_2 2+\log_2 3=1+a$.`,
        String.raw`לכן $\log_6 2=\dfrac{1}{1+a}$. מ.ש.ל.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`פתרו את המשוואה $3^x=2^{x+1}$: הביעו את הפתרון באמצעות $a$, וחשבו את ערכו. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הוציאו $\log_2$ משני האגפים.`,
        String.raw`$x\log_2 3=x+1$, כלומר $ax=x+1$.`,
        String.raw`$x(a-1)=1$.`,
      ],
      check: { kind: 'numeric', answer: 1.709511291, tol: 0.01, verify: 'root("3^x-2^(x+1)", 1, 3)' },
      short: String.raw`$ax=x+1\ \Rightarrow\ x=\dfrac{1}{a-1}\approx1.71$.`,
      full: [
        String.raw`מוציאים $\log_2$ משני האגפים: $\log_2\left(3^x\right)=\log_2\left(2^{x+1}\right)$.`,
        String.raw`$x\log_2 3=x+1$, כלומר $ax=x+1$.`,
        String.raw`$x(a-1)=1$. מכיוון ש-$a=\log_2 3>\log_2 2=1$, מתקיים $a-1\ne0$ ולכן $x=\dfrac{1}{a-1}$.`,
        String.raw`$a=\dfrac{\ln3}{\ln2}\approx1.58496$, ולכן $x\approx\dfrac{1}{0.58496}\approx1.71$.`,
        String.raw`בדיקה: $3^{1.71}\approx6.54$ ו-$2^{2.71}\approx6.54$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`למשוואה $\log_2 x+3\log_x 2=4$ יש שני פתרונות. מצאו את הגדול מביניהם.`,
      hints: [
        String.raw`מה הקשר בין $\log_x 2$ ל-$\log_2 x$? השתמשו במעבר בסיס.`,
        String.raw`$\log_x 2=\dfrac{1}{\log_2 x}$. הציבו $t=\log_2 x$.`,
        String.raw`$t+\dfrac3t=4$. הכפילו ב-$t$ ופתרו משוואה ריבועית.`,
      ],
      check: { kind: 'numeric', answer: 8, verify: 'root("log(x, 2)+3/log(x, 2)-4", 5, 20)' },
      short: String.raw`$t=\log_2 x$: $t+\dfrac3t=4\ \Rightarrow\ t=1$ או $t=3$, כלומר $x=2$ או $x=8$. הגדול: $8$.`,
      full: [
        String.raw`תחום ההצבה: $x>0$ ו-$x\ne1$ (בסיס של לוגריתם).`,
        String.raw`מעבר בסיס: $\log_x 2=\dfrac{\log_2 2}{\log_2 x}=\dfrac{1}{\log_2 x}$.`,
        String.raw`מציבים $t=\log_2 x$ ($t\ne0$): $t+\dfrac3t=4$. מכפילים ב-$t$: $t^2-4t+3=0$.`,
        String.raw`$(t-1)(t-3)=0$, ולכן $t=1$ או $t=3$.`,
        String.raw`$\log_2 x=1\ \Rightarrow\ x=2$; $\ \log_2 x=3\ \Rightarrow\ x=8$. שניהם בתחום, והגדול הוא $x=8$.`,
        String.raw`בדיקה ל-$x=8$: $\log_2 8+3\log_8 2=3+3\cdot\dfrac13=4$.`,
      ],
    },
  ],
};

const F12 = 'exp(x)-12*exp(-x)';

const e12: Exercise = {
  id: 'elt-12',
  level: 3,
  topicId: T,
  subtopicIds: EL,
  intro: String.raw`נתונה הפונקציה $f(x)=e^x-12e^{-x}$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: { kind: 'plot', xRange: [-1, 3], yRange: [-14, 16], functions: [{ expr: F12, domain: [2, 2.6], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-1, 3],
    yRange: [-14, 16],
    functions: [{ expr: F12, domain: [-0.2, 2.75], label: 'f' }],
    points: [
      { x: 1.2425, y: 0, label: '½ln12' },
      { x: 1.3863, y: 1, label: 'ln4' },
      { x: 1.0986, y: -1, label: 'ln3' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך של גרף הפונקציה עם ציר ה-$x$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`פתרו $e^x-12e^{-x}=0$. הכפילו את המשוואה ב-$e^x$ (ביטוי חיובי).`,
        String.raw`$e^{2x}=12$.`,
      ],
      check: { kind: 'numeric', answer: 1.242453325, tol: 0.01, verify: 'root("exp(x)-12*exp(-x)", 0, 3)' },
      short: String.raw`$e^{2x}=12\ \Rightarrow\ x=\dfrac{\ln12}{2}\approx1.24$.`,
      full: [
        String.raw`$e^x-12e^{-x}=0$. מכפילים ב-$e^x>0$: $e^{2x}-12=0$.`,
        String.raw`$e^{2x}=12$, ולכן $2x=\ln12$.`,
        String.raw`$x=\dfrac{\ln12}{2}\approx\dfrac{2.4849}{2}\approx1.24$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`פתרו את המשוואה $f(x)=1$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הציבו $t=e^x$. אז $e^{-x}=\dfrac1t$.`,
        String.raw`$t-\dfrac{12}{t}=1$. הכפילו ב-$t$: $t^2-t-12=0$.`,
        String.raw`זכרו ש-$t=e^x$ חייב להיות חיובי.`,
      ],
      check: { kind: 'numeric', answer: 1.386294361, tol: 0.01, verify: 'root("exp(x)-12*exp(-x)-1", 0, 3)' },
      short: String.raw`$t=e^x$: $t^2-t-12=0$, $t=4$ (הערך $t=-3$ נפסל), ולכן $x=\ln4\approx1.39$.`,
      full: [
        String.raw`מציבים $t=e^x$, $t>0$: $t-\dfrac{12}{t}=1$.`,
        String.raw`מכפילים ב-$t$: $t^2-12=t$, כלומר $t^2-t-12=0$.`,
        String.raw`$(t-4)(t+3)=0$, ולכן $t=4$ או $t=-3$. הערך $t=-3$ נפסל, כי $e^x>0$.`,
        String.raw`$e^x=4$, ולכן $x=\ln4\approx1.39$.`,
        String.raw`בדיקה: $f(\ln4)=4-\dfrac{12}{4}=1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו פתרון אי-השוויון $f(x)\le1$?`,
      hints: [
        String.raw`המשיכו מההצבה של סעיף ב: $t-\dfrac{12}{t}\le1$, כאשר $t>0$.`,
        String.raw`מכיוון ש-$t>0$ מותר להכפיל ב-$t$ בלי להפוך כיוון: $t^2-t-12\le0$, כלומר $-3\le t\le4$.`,
        String.raw`יחד עם $t>0$: $0<e^x\le4$. לאילו ערכי $x$ זה מתקיים?`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$x\ge\ln4$`, String.raw`$x\le\ln4$`, String.raw`$0<x\le\ln4$`, String.raw`$-\ln3\le x\le\ln4$`],
        correct: 1,
      },
      short: String.raw`$t^2-t-12\le0$ עם $t>0$ נותן $0<e^x\le4$, כלומר $x\le\ln4$.`,
      full: [
        String.raw`עם $t=e^x>0$: $t-\dfrac{12}{t}\le1$. מכפילים ב-$t$ (חיובי, הכיוון נשמר): $t^2-t-12\le0$.`,
        String.raw`$(t-4)(t+3)\le0$, ולכן $-3\le t\le4$.`,
        String.raw`יחד עם $t>0$: $0<t\le4$, כלומר $0<e^x\le4$.`,
        String.raw`האי-שוויון $e^x>0$ מתקיים לכל $x$ (גם לערכי $x$ שליליים), ו-$e^x\le4$ מתקיים כאשר $x\le\ln4$.`,
        String.raw`הפתרון: $x\le\ln4$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו שלכל $x$ מתקיים $f(\ln12-x)=-f(x)$.`,
      hints: [
        String.raw`הציבו $\ln12-x$ במקום $x$ בפונקציה, והשתמשו בחוקי חזקות.`,
        String.raw`$e^{\ln12-x}=\dfrac{e^{\ln12}}{e^x}=12e^{-x}$.`,
        String.raw`$e^{-(\ln12-x)}=\dfrac{e^x}{e^{\ln12}}=\dfrac{e^x}{12}$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$f(\ln12-x)=12e^{-x}-12\cdot\dfrac{e^x}{12}=12e^{-x}-e^x=-f(x)$.`,
      full: [
        String.raw`$f(\ln12-x)=e^{\ln12-x}-12e^{-(\ln12-x)}$.`,
        String.raw`האיבר הראשון: $e^{\ln12-x}=e^{\ln12}\cdot e^{-x}=12e^{-x}$ (כי $e^{\ln12}=12$).`,
        String.raw`האיבר השני: $12e^{x-\ln12}=12\cdot\dfrac{e^x}{e^{\ln12}}=12\cdot\dfrac{e^x}{12}=e^x$.`,
        String.raw`$f(\ln12-x)=12e^{-x}-e^x=-\left(e^x-12e^{-x}\right)=-f(x)$. מ.ש.ל.`,
        String.raw`משמעות: הגרף סימטרי ביחס לנקודה $\left(\dfrac{\ln12}{2},0\right)$, נקודת החיתוך מסעיף א.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`היעזרו בסעיפים ב ו-ד ופתרו את המשוואה $f(x)=-1$, בלי לפתור משוואה ריבועית. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`מסעיף ב: $f(\ln4)=1$. מה אומר סעיף ד על $f(\ln12-\ln4)$?`,
        String.raw`$f(\ln12-\ln4)=-f(\ln4)=-1$. פשטו את $\ln12-\ln4$ לפי חוקי הלוגריתמים.`,
      ],
      check: { kind: 'numeric', answer: 1.098612289, tol: 0.01, verify: 'root("exp(x)-12*exp(-x)+1", 0, 3)' },
      short: String.raw`$f(\ln12-\ln4)=-f(\ln4)=-1$, ולכן $x=\ln\dfrac{12}{4}=\ln3\approx1.10$.`,
      full: [
        String.raw`מסעיף ב: $f(\ln4)=1$.`,
        String.raw`מסעיף ד, עם $x=\ln4$: $f(\ln12-\ln4)=-f(\ln4)=-1$.`,
        String.raw`$\ln12-\ln4=\ln\dfrac{12}{4}=\ln3$, ולכן $x=\ln3\approx1.10$ פותר את המשוואה.`,
        String.raw`זה הפתרון היחיד: $e^x$ עולה וגם $-12e^{-x}$ עולה, ולכן $f$ עולה ומקבלת כל ערך פעם אחת לכל היותר.`,
        String.raw`בדיקה: $f(\ln3)=3-\dfrac{12}{3}=-1$.`,
      ],
    },
  ],
};

export const explogTechnique: ExerciseSet = {
  id: 'explog-technique',
  questionnaire: '35582',
  title: 'חוקי חזקות ולוגריתמים',
  topicIds: ['exponential-logarithms'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
