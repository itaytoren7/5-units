import type { Exercise, ExerciseSet } from './types';

/**
 * סט: חזקות, שורשים וחילוק פולינומים (שאלון 35581, אלגברה).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות מדורגות בסגנון בגרות.
 * כל התשובות המספריות מחושבות מחדש בבדיקה הגנרית (sets.test.ts) מתוך `verify`.
 */

const T = 'algebra';
const PR = 'alg-powers-roots';
const PD = 'alg-polynomial-division';

const e1: Exercise = {
  id: 'apd-1',
  level: 1,
  topicId: T,
  subtopicIds: [PR],
  intro: String.raw`נפח קובייה הוא $V$ סמ"ק. שטח כל פאה של הקובייה (בסמ"ר) הוא $V^{\frac{2}{3}}$. נתון $V=125$.`,
  diagram: { kind: 'solid', shape: 'box', size: [3, 3, 3] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את שטח הפאה, כלומר את $125^{\frac{2}{3}}$, ללא מחשבון.`,
      hints: [
        String.raw`מעריך רציונלי: $a^{\frac{m}{n}}=\left(\sqrt[n]{a}\right)^m$.`,
        String.raw`חשבו תחילה את $\sqrt[3]{125}$, ואז העלו בריבוע.`,
      ],
      check: { kind: 'numeric', answer: 25, verify: '125^(2/3)' },
      short: String.raw`$125^{\frac{2}{3}}=\left(\sqrt[3]{125}\right)^2=5^2=25$.`,
      full: [
        String.raw`לפי הגדרת מעריך רציונלי, $125^{\frac{2}{3}}=\left(\sqrt[3]{125}\right)^2$.`,
        String.raw`$\sqrt[3]{125}=5$, כי $5^3=125$. זהו אורך מקצוע הקובייה.`,
        String.raw`$5^2=25$, ולכן שטח הפאה הוא $25$ סמ"ר.`,
        String.raw`דרך נוספת: $125^{\frac{2}{3}}=\left(5^3\right)^{\frac{2}{3}}=5^{3\cdot\frac{2}{3}}=5^2=25$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'apd-2',
  level: 1,
  topicId: T,
  subtopicIds: [PR],
  intro: String.raw`אורכי הצלעות של מלבן הם $\sqrt{72}$ ס"מ ו-$\sqrt{50}$ ס"מ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [8.49, 0], C: [8.49, 7.07], D: [0, 7.07] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [
      { from: 'A', to: 'B', label: '√72' },
      { from: 'B', to: 'C', label: '√50' },
    ],
    angles: [{ at: 'B', from: 'A', to: 'C', right: true }],
    hideNames: ['A', 'B', 'C', 'D'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו היקף המלבן (בס"מ), בצורה הפשוטה ביותר?`,
      hints: [
        String.raw`הוציאו גורם מכל שורש: חפשו בכל מספר את הגורם הריבועי הגדול ביותר ($72=36\cdot 2$).`,
        String.raw`$\sqrt{72}=6\sqrt2$ ו-$\sqrt{50}=5\sqrt2$. שורשים זהים מחברים כמו איברים דומים.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$11\sqrt2$`, String.raw`$2\sqrt{122}$`, String.raw`$22\sqrt2$`, String.raw`$44$`],
        correct: 2,
      },
      short: String.raw`$\sqrt{72}=6\sqrt2$, $\sqrt{50}=5\sqrt2$, ולכן ההיקף הוא $2(6\sqrt2+5\sqrt2)=22\sqrt2$.`,
      full: [
        String.raw`מוציאים גורם מהשורש: $\sqrt{72}=\sqrt{36\cdot 2}=\sqrt{36}\cdot\sqrt2=6\sqrt2$.`,
        String.raw`באותו אופן $\sqrt{50}=\sqrt{25\cdot 2}=5\sqrt2$.`,
        String.raw`סכום שתי צלעות סמוכות: $6\sqrt2+5\sqrt2=11\sqrt2$.`,
        String.raw`ההיקף הוא פעמיים הסכום: $2\cdot 11\sqrt2=22\sqrt2$ ס"מ.`,
        String.raw`שימו לב: $\sqrt{72}+\sqrt{50}\ne\sqrt{122}$. אין חוק שורשים לחיבור.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'apd-3',
  level: 1,
  topicId: T,
  subtopicIds: [PR],
  intro: String.raw`בריבוע $ABCD$ אורך האלכסון $AC$ הוא $10$ ס"מ (ראו שרטוט). אורך צלע הריבוע הוא לכן $\dfrac{10}{\sqrt2}$ ס"מ.`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [7.07, 0], C: [7.07, 7.07], D: [0, 7.07] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'C', label: '10', dashed: true }],
    angles: [{ at: 'B', from: 'A', to: 'C', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`בטלו את השורש במכנה: למה שווה $\dfrac{10}{\sqrt2}$?`,
      hints: [
        String.raw`כפל של מונה ומכנה באותו מספר אינו משנה את ערך השבר.`,
        String.raw`הכפילו מונה ומכנה ב-$\sqrt2$, וזכרו ש-$\sqrt2\cdot\sqrt2=2$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$5\sqrt2$`, String.raw`$10\sqrt2$`, String.raw`$5$`, String.raw`$2\sqrt5$`],
        correct: 0,
      },
      short: String.raw`$\dfrac{10}{\sqrt2}\cdot\dfrac{\sqrt2}{\sqrt2}=\dfrac{10\sqrt2}{2}=5\sqrt2$.`,
      full: [
        String.raw`מכפילים מונה ומכנה ב-$\sqrt2$: $\dfrac{10}{\sqrt2}=\dfrac{10\cdot\sqrt2}{\sqrt2\cdot\sqrt2}$.`,
        String.raw`במכנה: $\sqrt2\cdot\sqrt2=2$, ולכן מתקבל $\dfrac{10\sqrt2}{2}$.`,
        String.raw`מצמצמים ב-$2$: $5\sqrt2$ ס"מ.`,
        String.raw`בדיקה לפי משפט פיתגורס: $\left(5\sqrt2\right)^2+\left(5\sqrt2\right)^2=50+50=100=10^2$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'apd-4',
  level: 1,
  topicId: T,
  subtopicIds: [PD],
  intro: String.raw`נתון הפולינום $p(x)=2x^3-5x^2+x+7$. בשרטוט מוצג קטע קצר מגרף הפונקציה $y=p(x)$.`,
  diagram: {
    kind: 'plot',
    xRange: [-2, 4],
    yRange: [-4, 12],
    functions: [{ expr: '2*x^3-5*x^2+x+7', domain: [-1, 1] }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-2, 4],
    yRange: [-4, 12],
    functions: [{ expr: '2*x^3-5*x^2+x+7', domain: [-1.1, 2.4] }],
    points: [{ x: 2, y: 5, label: '(2, 5)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מחלקים את $p(x)$ ב-$x-2$. מהי השארית?`,
      hints: [
        String.raw`אפשר לבצע חילוק ארוך, אבל יש דרך קצרה: כותבים $p(x)=(x-2)\cdot q(x)+r$ ומציבים ערך נוח של $x$.`,
        String.raw`בהצבת $x=2$ המכפלה $(x-2)\cdot q(x)$ מתאפסת, ולכן $r=p(2)$.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: '2*2^3-5*2^2+2+7' },
      short: String.raw`השארית בחילוק ב-$x-2$ היא $p(2)=16-20+2+7=5$.`,
      full: [
        String.raw`בחילוק בפולינום ליניארי השארית היא מספר: $p(x)=(x-2)\cdot q(x)+r$.`,
        String.raw`מציבים $x=2$: $p(2)=0\cdot q(2)+r$, כלומר $r=p(2)$.`,
        String.raw`$p(2)=2\cdot 8-5\cdot 4+2+7=16-20+2+7=5$.`,
        String.raw`בדיקה בחילוק ארוך: $2x^3-5x^2+x+7=(x-2)(2x^2-x-1)+5$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'apd-5',
  level: 2,
  topicId: T,
  subtopicIds: [PR],
  intro: String.raw`נתון הביטוי $A=\dfrac{\left(a^{\frac{3}{4}}\right)^2\cdot a^{-\frac{1}{2}}}{\sqrt[3]{a}}$, כאשר $a>0$. בשרטוט מוצג קטע קצר מגרף הביטוי $A$ כפונקציה של $a$.`,
  diagram: {
    kind: 'plot',
    xRange: [0, 30],
    yRange: [0, 10],
    functions: [{ expr: 'x^(2/3)', domain: [0.05, 5] }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [0, 30],
    yRange: [0, 10],
    functions: [{ expr: 'x^(2/3)', domain: [0.05, 30], label: 'A' }],
    points: [{ x: 8, y: 4, label: '(8, 4)' }, { x: 27, y: 9, label: '(27, 9)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כתבו את $A$ כחזקה אחת של $a$, כלומר $A=a^k$. מהו $k$?`,
      hints: [
        String.raw`כתבו את השורש כחזקה: $\sqrt[3]{a}=a^{\frac{1}{3}}$.`,
        String.raw`חזקה של חזקה: מכפילים מעריכים. כפל חזקות בעלות אותו בסיס: מחברים מעריכים. חילוק: מחסרים.`,
        String.raw`$k=\dfrac{3}{4}\cdot 2-\dfrac{1}{2}-\dfrac{1}{3}$.`,
      ],
      check: { kind: 'numeric', answer: 0.666666666667, verify: '(3/4)*2 - 1/2 - 1/3' },
      short: String.raw`$A=a^{\frac{3}{2}-\frac{1}{2}-\frac{1}{3}}=a^{\frac{2}{3}}$, כלומר $k=\dfrac{2}{3}$.`,
      full: [
        String.raw`חזקה של חזקה: $\left(a^{\frac{3}{4}}\right)^2=a^{\frac{3}{4}\cdot 2}=a^{\frac{3}{2}}$.`,
        String.raw`כפל חזקות במונה: $a^{\frac{3}{2}}\cdot a^{-\frac{1}{2}}=a^{\frac{3}{2}-\frac{1}{2}}=a^1$.`,
        String.raw`המכנה: $\sqrt[3]{a}=a^{\frac{1}{3}}$.`,
        String.raw`חילוק חזקות: $A=\dfrac{a^1}{a^{\frac{1}{3}}}=a^{1-\frac{1}{3}}=a^{\frac{2}{3}}$, ולכן $k=\dfrac{2}{3}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ערכו של $A$ כאשר $a=27$.`,
      hints: [
        String.raw`הציבו בצורה הפשוטה שמצאתם בסעיף א, לא בביטוי המקורי.`,
        String.raw`$27^{\frac{2}{3}}=\left(\sqrt[3]{27}\right)^2$.`,
      ],
      check: { kind: 'numeric', answer: 9, verify: '(27^(3/4))^2 * 27^(-1/2) / 27^(1/3)' },
      short: String.raw`$A=27^{\frac{2}{3}}=\left(\sqrt[3]{27}\right)^2=3^2=9$.`,
      full: [
        String.raw`לפי סעיף א, $A=a^{\frac{2}{3}}$.`,
        String.raw`מציבים $a=27$: $A=27^{\frac{2}{3}}=\left(\sqrt[3]{27}\right)^2$.`,
        String.raw`$\sqrt[3]{27}=3$, ולכן $A=3^2=9$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור איזה ערך של $a$ מתקיים $A=4$?`,
      hints: [
        String.raw`יש לפתור את המשוואה $a^{\frac{2}{3}}=4$ עבור $a>0$.`,
        String.raw`העלו את שני האגפים בחזקת $\dfrac{3}{2}$ (המעריך ההופכי), כך שבאגף שמאל יישאר $a^1$.`,
      ],
      check: { kind: 'numeric', answer: 8, verify: '4^(3/2)' },
      short: String.raw`$a^{\frac{2}{3}}=4$, ולכן $a=4^{\frac{3}{2}}=\left(\sqrt4\right)^3=8$.`,
      full: [
        String.raw`המשוואה היא $a^{\frac{2}{3}}=4$, עם $a>0$.`,
        String.raw`מעלים את שני האגפים בחזקת $\dfrac{3}{2}$: $\left(a^{\frac{2}{3}}\right)^{\frac{3}{2}}=4^{\frac{3}{2}}$, כלומר $a=4^{\frac{3}{2}}$.`,
        String.raw`$4^{\frac{3}{2}}=\left(\sqrt4\right)^3=2^3=8$.`,
        String.raw`בדיקה: $8^{\frac{2}{3}}=\left(\sqrt[3]{8}\right)^2=2^2=4$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'apd-6',
  level: 2,
  topicId: T,
  subtopicIds: [PR],
  intro: String.raw`במלבן $ABCD$ נתון: $AB=\sqrt5+\sqrt3$ ו-$BC=\sqrt5-\sqrt3$ (ביחידות אורך, ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [3.97, 0], C: [3.97, 0.5], D: [0, 0.5] },
    polygons: [['A', 'B', 'C', 'D']],
    labels: [
      { at: [1.98, 0], text: '√5 + √3', dy: 18 },
      { at: [3.97, 0.25], text: '√5 − √3', dx: 34 },
    ],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [3.97, 0], C: [3.97, 0.5], D: [0, 0.5] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'C', dashed: true, accent: true }],
    labels: [
      { at: [1.98, 0], text: '√5 + √3', dy: 18 },
      { at: [3.97, 0.25], text: '√5 − √3', dx: 34 },
      { at: [1.98, 0.5], text: 'AC = 4', dy: -10 },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את שטח המלבן.`,
      hints: [
        String.raw`השטח הוא המכפלה $(\sqrt5+\sqrt3)(\sqrt5-\sqrt3)$.`,
        String.raw`זוהי מכפלת צמודים: $(a+b)(a-b)=a^2-b^2$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: '(sqrt(5)+sqrt(3))*(sqrt(5)-sqrt(3))' },
      short: String.raw`$(\sqrt5+\sqrt3)(\sqrt5-\sqrt3)=5-3=2$.`,
      full: [
        String.raw`שטח המלבן: $S=AB\cdot BC=(\sqrt5+\sqrt3)(\sqrt5-\sqrt3)$.`,
        String.raw`לפי נוסחת הכפל המקוצר $(a+b)(a-b)=a^2-b^2$: $S=\left(\sqrt5\right)^2-\left(\sqrt3\right)^2$.`,
        String.raw`$S=5-3=2$ יחידות שטח. מכפלת ביטויים צמודים היא מספר ללא שורש.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו היחס $\dfrac{AB}{BC}$, לאחר ביטול השורשים במכנה?`,
      hints: [
        String.raw`הכפילו את המונה ואת המכנה של $\dfrac{\sqrt5+\sqrt3}{\sqrt5-\sqrt3}$ בביטוי הצמוד למכנה.`,
        String.raw`הצמוד למכנה הוא $\sqrt5+\sqrt3$. במכנה מתקבל $2$ (סעיף א), ובמונה $(\sqrt5+\sqrt3)^2$.`,
        String.raw`$(\sqrt5+\sqrt3)^2=5+2\sqrt{15}+3$. אל תשכחו לחלק ב-$2$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$8+2\sqrt{15}$`, String.raw`$4$`, String.raw`$4-\sqrt{15}$`, String.raw`$4+\sqrt{15}$`],
        correct: 3,
      },
      short: String.raw`$\dfrac{(\sqrt5+\sqrt3)^2}{(\sqrt5-\sqrt3)(\sqrt5+\sqrt3)}=\dfrac{8+2\sqrt{15}}{2}=4+\sqrt{15}$.`,
      full: [
        String.raw`$\dfrac{AB}{BC}=\dfrac{\sqrt5+\sqrt3}{\sqrt5-\sqrt3}$. מכפילים מונה ומכנה בצמוד $\sqrt5+\sqrt3$.`,
        String.raw`המכנה: $(\sqrt5-\sqrt3)(\sqrt5+\sqrt3)=5-3=2$.`,
        String.raw`המונה: $(\sqrt5+\sqrt3)^2=5+2\sqrt5\cdot\sqrt3+3=8+2\sqrt{15}$.`,
        String.raw`$\dfrac{AB}{BC}=\dfrac{8+2\sqrt{15}}{2}=4+\sqrt{15}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך האלכסון $AC$.`,
      hints: [
        String.raw`לפי משפט פיתגורס במשולש $ABC$: $AC^2=AB^2+BC^2$.`,
        String.raw`פתחו את שני הריבועים: $(\sqrt5+\sqrt3)^2$ ו-$(\sqrt5-\sqrt3)^2$. מה קורה לאיברים עם $\sqrt{15}$?`,
      ],
      check: { kind: 'numeric', answer: 4, verify: 'sqrt((sqrt(5)+sqrt(3))^2 + (sqrt(5)-sqrt(3))^2)' },
      short: String.raw`$AC^2=(8+2\sqrt{15})+(8-2\sqrt{15})=16$, ולכן $AC=4$.`,
      full: [
        String.raw`הזווית $B$ ישרה, ולכן $AC^2=AB^2+BC^2$.`,
        String.raw`$AB^2=(\sqrt5+\sqrt3)^2=8+2\sqrt{15}$.`,
        String.raw`$BC^2=(\sqrt5-\sqrt3)^2=5-2\sqrt{15}+3=8-2\sqrt{15}$.`,
        String.raw`$AC^2=8+2\sqrt{15}+8-2\sqrt{15}=16$, ולכן $AC=\sqrt{16}=4$ יחידות אורך.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'apd-7',
  level: 2,
  topicId: T,
  subtopicIds: [PR],
  intro: String.raw`נתונים שלושה מספרים: $a=3\sqrt5$, $b=2\sqrt{11}$, $c=4\sqrt3$. בשרטוט מוצג קטע מגרף הפונקציה $y=\sqrt{x}$, שהיא פונקציה עולה.`,
  diagram: {
    kind: 'plot',
    xRange: [0, 60],
    yRange: [0, 9],
    functions: [{ expr: 'sqrt(x)', domain: [0, 30], label: 'y = √x' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [40, 52],
    yRange: [6.2, 7.2],
    functions: [{ expr: 'sqrt(x)', domain: [40, 52], label: 'y = √x' }],
    points: [
      { x: 44, y: 6.633, label: 'b = √44' },
      { x: 45, y: 6.708, label: 'a = √45' },
      { x: 48, y: 6.928, label: 'c = √48' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`בלי מחשבון: איזה מהמספרים הוא הגדול ביותר?`,
      hints: [
        String.raw`קשה להשוות מספרים שהמקדם שלהם מחוץ לשורש. הכניסו את המקדם לתוך השורש.`,
        String.raw`$3\sqrt5=\sqrt{3^2\cdot 5}=\sqrt{45}$. עשו כך גם ל-$b$ ול-$c$ והשוו את המספרים שמתחת לשורש.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$a=3\sqrt5$`, String.raw`$c=4\sqrt3$`, String.raw`$b=2\sqrt{11}$`, String.raw`שלושתם שווים`],
        correct: 1,
      },
      short: String.raw`$a=\sqrt{45}$, $b=\sqrt{44}$, $c=\sqrt{48}$, ולכן $c$ הוא הגדול ביותר.`,
      full: [
        String.raw`מכניסים גורם לשורש: מספר חיובי $k$ נכנס לשורש כ-$k^2$.`,
        String.raw`$a=3\sqrt5=\sqrt{9\cdot 5}=\sqrt{45}$.`,
        String.raw`$b=2\sqrt{11}=\sqrt{4\cdot 11}=\sqrt{44}$, ו-$c=4\sqrt3=\sqrt{16\cdot 3}=\sqrt{48}$.`,
        String.raw`הפונקציה $y=\sqrt{x}$ עולה, ולכן $\sqrt{44}<\sqrt{45}<\sqrt{48}$, כלומר $b<a<c$. הגדול ביותר הוא $c$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`פשטו את הביטוי $\dfrac{\sqrt{150}\cdot\sqrt6}{\sqrt{12}}$.`,
      hints: [
        String.raw`מכפלה ומנה של שורשים: $\sqrt{m}\cdot\sqrt{n}=\sqrt{m\cdot n}$ ו-$\dfrac{\sqrt{m}}{\sqrt{n}}=\sqrt{\dfrac{m}{n}}$.`,
        String.raw`אחדו הכול תחת שורש אחד: $\sqrt{\dfrac{150\cdot 6}{12}}$, צמצמו, ואז הוציאו גורם מהשורש.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$3\sqrt5$`, String.raw`$25\sqrt3$`, String.raw`$5\sqrt3$`, String.raw`$75$`],
        correct: 2,
      },
      short: String.raw`$\sqrt{\dfrac{150\cdot 6}{12}}=\sqrt{75}=\sqrt{25\cdot 3}=5\sqrt3$.`,
      full: [
        String.raw`מאחדים תחת שורש אחד: $\dfrac{\sqrt{150}\cdot\sqrt6}{\sqrt{12}}=\sqrt{\dfrac{150\cdot 6}{12}}$.`,
        String.raw`מצמצמים: $\dfrac{6}{12}=\dfrac{1}{2}$, ולכן מתחת לשורש נשאר $\dfrac{150}{2}=75$.`,
        String.raw`מוציאים גורם: $\sqrt{75}=\sqrt{25\cdot 3}=5\sqrt3$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את המכפלה $(a-b)(a+b)$.`,
      hints: [
        String.raw`$(a-b)(a+b)=a^2-b^2$.`,
        String.raw`$a^2=\left(3\sqrt5\right)^2=9\cdot 5$. חשבו באותו אופן את $b^2$.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: '(3*sqrt(5)-2*sqrt(11))*(3*sqrt(5)+2*sqrt(11))' },
      short: String.raw`$a^2-b^2=45-44=1$.`,
      full: [
        String.raw`לפי נוסחת הכפל המקוצר: $(a-b)(a+b)=a^2-b^2$.`,
        String.raw`$a^2=\left(3\sqrt5\right)^2=3^2\cdot 5=45$, ו-$b^2=\left(2\sqrt{11}\right)^2=2^2\cdot 11=44$.`,
        String.raw`$(a-b)(a+b)=45-44=1$.`,
        String.raw`מסקנה: $a-b=\dfrac{1}{a+b}$ הוא מספר חיובי וקטן, כלומר $a$ גדול מ-$b$ רק במעט, בהתאם לסעיף א.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'apd-8',
  level: 2,
  topicId: T,
  subtopicIds: [PD, 'alg-factor'],
  intro: String.raw`נתון הפולינום $p(x)=x^3+ax^2-4x+12$ ($a$ פרמטר). ידוע ש-$p(x)$ מתחלק ב-$x-2$ ללא שארית. בשרטוט מוצג קטע קצר מגרף הפונקציה $y=p(x)$, סביב נקודת החיתוך שלו עם ציר $x$ בנקודה $(2,0)$.`,
  diagram: {
    kind: 'plot',
    xRange: [-4, 5],
    yRange: [-8, 16],
    functions: [{ expr: 'x^3-3*x^2-4*x+12', domain: [1.7, 2.3] }],
    points: [{ x: 2, y: 0, label: '(2, 0)' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 5],
    yRange: [-8, 16],
    functions: [{ expr: 'x^3-3*x^2-4*x+12', domain: [-2.3, 3.6] }],
    points: [{ x: -2, y: 0, label: '-2' }, { x: 2, y: 0, label: '2' }, { x: 3, y: 0, label: '3' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $a$.`,
      hints: [
        String.raw`אם $p(x)$ מתחלק ב-$x-2$ ללא שארית, אז $p(x)=(x-2)\cdot q(x)$. מה ערכו של $p(2)$?`,
        String.raw`הציבו $x=2$ בפולינום, השוו ל-$0$ ופתרו משוואה ממעלה ראשונה ב-$a$.`,
      ],
      check: { kind: 'numeric', answer: -3, verify: 'root("2^3+x*2^2-4*2+12", -10, 10)' },
      short: String.raw`$p(2)=0$: $8+4a-8+12=0$, ולכן $a=-3$.`,
      full: [
        String.raw`חלוקה ללא שארית פירושה $p(x)=(x-2)\cdot q(x)$, ולכן $p(2)=0$.`,
        String.raw`$p(2)=2^3+a\cdot 2^2-4\cdot 2+12=8+4a-8+12=4a+12$.`,
        String.raw`$4a+12=0$, ולכן $a=-3$.`,
        String.raw`הפולינום הוא $p(x)=x^3-3x^2-4x+12$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`עבור הערך של $a$ שמצאתם, מהי המנה בחילוק $p(x)$ ב-$x-2$?`,
      hints: [
        String.raw`בצעו חילוק ארוך של $x^3-3x^2-4x+12$ ב-$x-2$. האיבר הראשון במנה הוא $\dfrac{x^3}{x}=x^2$.`,
        String.raw`אחרי החיסור הראשון נשאר $-x^2-4x+12$. האיבר הבא במנה הוא $\dfrac{-x^2}{x}=-x$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$x^2-x-6$`, String.raw`$x^2-5x+6$`, String.raw`$x^2+x-6$`, String.raw`$x^2-x+6$`],
        correct: 0,
      },
      short: String.raw`חילוק ארוך: $x^3-3x^2-4x+12=(x-2)(x^2-x-6)$.`,
      full: [
        String.raw`צעד ראשון: $\dfrac{x^3}{x}=x^2$. מחסרים $x^2(x-2)=x^3-2x^2$ ונשאר $-x^2-4x+12$.`,
        String.raw`צעד שני: $\dfrac{-x^2}{x}=-x$. מחסרים $-x(x-2)=-x^2+2x$ ונשאר $-6x+12$.`,
        String.raw`צעד שלישי: $\dfrac{-6x}{x}=-6$. מחסרים $-6(x-2)=-6x+12$ ונשאר $0$.`,
        String.raw`המנה היא $x^2-x-6$, והשארית $0$ כצפוי.`,
        String.raw`בדיקה: $(x-2)(x^2-x-6)=x^3-x^2-6x-2x^2+2x+12=x^3-3x^2-4x+12$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`פתרו את המשוואה $p(x)=0$. הקלידו את הפתרון הקטן ביותר.`,
      hints: [
        String.raw`$p(x)=(x-2)(x^2-x-6)$. מכפלה שווה ל-$0$ כאשר אחד הגורמים שווה ל-$0$.`,
        String.raw`פתרו את המשוואה הריבועית $x^2-x-6=0$.`,
      ],
      check: { kind: 'numeric', answer: -2, verify: 'root("x^3-3*x^2-4*x+12", -3, 0)' },
      short: String.raw`$p(x)=(x-2)(x-3)(x+2)$, הפתרונות הם $-2,\ 2,\ 3$, והקטן ביותר הוא $-2$.`,
      full: [
        String.raw`$p(x)=(x-2)(x^2-x-6)=0$, ולכן $x=2$ או $x^2-x-6=0$.`,
        String.raw`פירוק הטרינום: $x^2-x-6=(x-3)(x+2)$, ולכן $x=3$ או $x=-2$.`,
        String.raw`למשוואה שלושה פתרונות: $x=-2$, $x=2$, $x=3$.`,
        String.raw`הפתרון הקטן ביותר הוא $x=-2$. בדיקה: $p(-2)=-8-12+8+12=0$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'apd-9',
  level: 3,
  topicId: T,
  subtopicIds: [PD, 'alg-factor', 'alg-equations'],
  intro: String.raw`נתון הפולינום $p(x)=x^3+ax^2+bx-6$ ($a$ ו-$b$ פרמטרים). ידוע:

- $p(x)$ מתחלק ב-$x-1$ ללא שארית.
- השארית בחילוק $p(x)$ ב-$x+1$ היא $-4$.

בשרטוט מוצגים קטע קצר מגרף הפונקציה $y=p(x)$ ושתי נקודות שעל הגרף.`,
  diagram: {
    kind: 'plot',
    xRange: [-5, 3],
    yRange: [-8, 6],
    functions: [{ expr: 'x^3+4*x^2+x-6', domain: [-0.5, 0.5] }],
    points: [{ x: 1, y: 0, label: '(1, 0)' }, { x: -1, y: -4, label: '(-1, -4)' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-5, 3],
    yRange: [-8, 6],
    functions: [{ expr: 'x^3+4*x^2+x-6', domain: [-3.6, 1.35] }],
    points: [{ x: -3, y: 0, label: '-3' }, { x: -2, y: 0, label: '-2' }, { x: 1, y: 0, label: '1' }, { x: -1, y: -4, label: '(-1, -4)' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הראו שמהנתונים נובע: $a+b=5$ וגם $a-b=3$.`,
      hints: [
        String.raw`השארית בחילוק $p(x)$ ב-$x-c$ היא $p(c)$.`,
        String.raw`הנתון הראשון אומר $p(1)=0$. הנתון השני אומר $p(-1)=-4$ (שימו לב: $x+1=x-(-1)$).`,
      ],
      check: { kind: 'self' },
      short: String.raw`$p(1)=0$ נותן $a+b-5=0$, ו-$p(-1)=-4$ נותן $a-b-7=-4$.`,
      full: [
        String.raw`השארית בחילוק ב-$x-c$ היא $p(c)$, כי $p(x)=(x-c)\cdot q(x)+r$ ובהצבת $x=c$ נשאר $r$.`,
        String.raw`חלוקה ב-$x-1$ ללא שארית: $p(1)=0$. $p(1)=1+a+b-6=a+b-5$, ולכן $a+b=5$.`,
        String.raw`שארית $-4$ בחילוק ב-$x+1$: $p(-1)=-4$. $p(-1)=-1+a-b-6=a-b-7$.`,
        String.raw`$a-b-7=-4$, ולכן $a-b=3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $a$ ואת $b$. הקלידו את ערכו של $a$.`,
      hints: [
        String.raw`פתרו את המערכת $a+b=5$, $a-b=3$.`,
        String.raw`חברו את שתי המשוואות: $b$ מתבטל.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: '((6-1) + (-4+1+6))/2' },
      short: String.raw`חיבור המשוואות: $2a=8$, ולכן $a=4$ ו-$b=1$.`,
      full: [
        String.raw`מחברים את המשוואות $a+b=5$ ו-$a-b=3$: $2a=8$, ולכן $a=4$.`,
        String.raw`מציבים במשוואה הראשונה: $4+b=5$, ולכן $b=1$.`,
        String.raw`הפולינום הוא $p(x)=x^3+4x^2+x-6$.`,
        String.raw`בדיקה: $p(1)=1+4+1-6=0$ ו-$p(-1)=-1+4-1-6=-4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהי המנה בחילוק $p(x)$ ב-$x-1$?`,
      hints: [
        String.raw`בצעו חילוק ארוך של $x^3+4x^2+x-6$ ב-$x-1$.`,
        String.raw`אחרי הצעד הראשון ($x^2$ במנה) נשאר $5x^2+x-6$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$x^2+3x+6$`, String.raw`$x^2+5x+6$`, String.raw`$x^2+5x-6$`, String.raw`$x^2-5x+6$`],
        correct: 1,
      },
      short: String.raw`חילוק ארוך: $x^3+4x^2+x-6=(x-1)(x^2+5x+6)$.`,
      full: [
        String.raw`צעד ראשון: $\dfrac{x^3}{x}=x^2$. מחסרים $x^3-x^2$ ונשאר $5x^2+x-6$.`,
        String.raw`צעד שני: $\dfrac{5x^2}{x}=5x$. מחסרים $5x^2-5x$ ונשאר $6x-6$.`,
        String.raw`צעד שלישי: $\dfrac{6x}{x}=6$. מחסרים $6x-6$ ונשאר $0$.`,
        String.raw`המנה היא $x^2+5x+6$. בדיקה: $(x-1)(x^2+5x+6)=x^3+5x^2+6x-x^2-5x-6=x^3+4x^2+x-6$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`פשטו את השבר $\dfrac{p(x)}{x^2+x-2}$ (עבור $x\ne 1$ ו-$x\ne -2$).`,
      hints: [
        String.raw`פרקו לגורמים גם את המונה וגם את המכנה.`,
        String.raw`המונה: $p(x)=(x-1)(x^2+5x+6)$, ואת הטרינום אפשר לפרק עוד. המכנה: $x^2+x-2=(x-1)(x+2)$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$x-3$`, String.raw`$x+2$`, String.raw`$x^2+5x+6$`, String.raw`$x+3$`],
        correct: 3,
      },
      short: String.raw`$\dfrac{(x-1)(x+2)(x+3)}{(x-1)(x+2)}=x+3$.`,
      full: [
        String.raw`המונה: $p(x)=(x-1)(x^2+5x+6)$, ו-$x^2+5x+6=(x+2)(x+3)$. לכן $p(x)=(x-1)(x+2)(x+3)$.`,
        String.raw`המכנה: $x^2+x-2=(x-1)(x+2)$ (מכפלה $-2$, סכום $1$).`,
        String.raw`$\dfrac{p(x)}{x^2+x-2}=\dfrac{(x-1)(x+2)(x+3)}{(x-1)(x+2)}$.`,
        String.raw`עבור $x\ne 1$ ו-$x\ne -2$ מותר לצמצם, ומתקבל $x+3$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את המספר $k$ שעבורו הפולינום $p(x)+k$ מתחלק ב-$x-2$ ללא שארית.`,
      hints: [
        String.raw`הפולינום $p(x)+k$ מתחלק ב-$x-2$ ללא שארית כאשר ערכו ב-$x=2$ הוא $0$.`,
        String.raw`חשבו את $p(2)$ ופתרו $p(2)+k=0$.`,
      ],
      check: { kind: 'numeric', answer: -20, verify: '-(2^3+4*2^2+1*2-6)' },
      short: String.raw`$p(2)=8+16+2-6=20$, ולכן $k=-20$.`,
      full: [
        String.raw`התנאי לחלוקה ללא שארית ב-$x-2$: ערך הפולינום ב-$x=2$ הוא $0$, כלומר $p(2)+k=0$.`,
        String.raw`$p(2)=2^3+4\cdot 2^2+2-6=8+16+2-6=20$.`,
        String.raw`$20+k=0$, ולכן $k=-20$.`,
        String.raw`במילים אחרות: השארית בחילוק $p(x)$ ב-$x-2$ היא $20$, וצריך "לבטל" אותה.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'apd-10',
  level: 3,
  topicId: T,
  subtopicIds: ['alg-substitution', PR, 'alg-equations'],
  intro: String.raw`נתונה הפונקציה $f(x)=x-7\sqrt{x}+10$. בשרטוט מוצג קטע קצר מגרף הפונקציה.`,
  diagram: {
    kind: 'plot',
    xRange: [0, 70],
    yRange: [-4, 22],
    functions: [{ expr: 'x-7*sqrt(x)+10', domain: [30, 45] }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [0, 70],
    yRange: [-4, 22],
    functions: [{ expr: 'x-7*sqrt(x)+10', domain: [0, 70], label: 'f' }],
    points: [
      { x: 4, y: 0, label: '4' },
      { x: 25, y: 0, label: '25' },
      { x: 12.25, y: -2.25, label: '(12.25, -2.25)' },
      { x: 64, y: 18, label: '(64, 18)' },
      { x: 0, y: 10, label: '(0, 10)' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`שורש ריבועי מוגדר רק כאשר הביטוי שבתוכו אינו שלילי.`],
      check: {
        kind: 'choice',
        options: [String.raw`כל $x$`, String.raw`$x>0$`, String.raw`$x\ge 0$`, String.raw`$x\ge 10$`],
        correct: 2,
      },
      short: String.raw`הביטוי שבתוך השורש צריך להיות אי-שלילי: $x\ge 0$.`,
      full: [
        String.raw`$\sqrt{x}$ מוגדר רק כאשר $x\ge 0$.`,
        String.raw`אין בפונקציה מכנה או הגבלה נוספת, ו-$x=0$ מותר ($\sqrt0=0$).`,
        String.raw`תחום ההגדרה: $x\ge 0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את נקודות החיתוך של גרף הפונקציה עם ציר $x$. הקלידו את שיעור ה-$x$ הגדול מבין השניים.`,
      hints: [
        String.raw`יש לפתור $x-7\sqrt{x}+10=0$. שימו לב ש-$x=\left(\sqrt{x}\right)^2$.`,
        String.raw`הציבו $t=\sqrt{x}$ (עם $t\ge 0$) וקבלו משוואה ריבועית ב-$t$.`,
        String.raw`אחרי שמצאתם את $t$, חזרו ל-$x$: $x=t^2$.`,
      ],
      check: { kind: 'numeric', answer: 25, verify: 'root("x-7*sqrt(x)+10", 10, 40)' },
      short: String.raw`$t=\sqrt{x}$: $t^2-7t+10=0$, $t=2$ או $t=5$, ולכן $x=4$ או $x=25$. הגדול: $25$.`,
      full: [
        String.raw`מציבים $t=\sqrt{x}$, $t\ge 0$. אז $x=t^2$ והמשוואה היא $t^2-7t+10=0$.`,
        String.raw`פירוק: $(t-2)(t-5)=0$, ולכן $t=2$ או $t=5$. שני הערכים אי-שליליים ולכן מתאימים.`,
        String.raw`חוזרים ל-$x$: $\sqrt{x}=2$ נותן $x=4$, ו-$\sqrt{x}=5$ נותן $x=25$.`,
        String.raw`בדיקה: $f(25)=25-35+10=0$ ו-$f(4)=4-14+10=0$.`,
        String.raw`נקודות החיתוך: $(4,0)$ ו-$(25,0)$. הגדול הוא $x=25$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`פתרו את המשוואה $f(x)=18$.`,
      hints: [
        String.raw`השתמשו באותה הצבה, $t=\sqrt{x}$.`,
        String.raw`מתקבל $t^2-7t-8=0$. בדקו אילו מהפתרונות מקיימים $t\ge 0$.`,
      ],
      check: { kind: 'numeric', answer: 64, verify: 'root("x-7*sqrt(x)+10-18", 30, 100)' },
      short: String.raw`$t^2-7t-8=0$: $t=8$ או $t=-1$. $t=-1$ נפסל ($\sqrt{x}\ge 0$), ולכן $x=64$.`,
      full: [
        String.raw`$x-7\sqrt{x}+10=18$, כלומר $x-7\sqrt{x}-8=0$.`,
        String.raw`מציבים $t=\sqrt{x}$, $t\ge 0$: $t^2-7t-8=0$.`,
        String.raw`פירוק: $(t-8)(t+1)=0$, ולכן $t=8$ או $t=-1$.`,
        String.raw`$t=-1$ נפסל, כי שורש ריבועי אינו שלילי. נשאר $\sqrt{x}=8$, כלומר $x=64$.`,
        String.raw`בדיקה: $f(64)=64-56+10=18$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את הערך הקטן ביותר שהפונקציה מקבלת (בלי לגזור: היעזרו בהצבה $t=\sqrt{x}$).`,
      hints: [
        String.raw`עם $t=\sqrt{x}$ מתקבל $f=t^2-7t+10$, פרבולה "מחייכת" ב-$t$.`,
        String.raw`קודקוד הפרבולה נמצא ב-$t=\dfrac{7}{2}$. ודאו שערך זה מותר ($t\ge 0$) והציבו אותו.`,
      ],
      check: { kind: 'numeric', answer: -2.25, verify: '10 - 7^2/4' },
      short: String.raw`קודקוד הפרבולה $t^2-7t+10$ ב-$t=3.5$: הערך המינימלי הוא $-2.25$ (ב-$x=12.25$).`,
      full: [
        String.raw`עם $t=\sqrt{x}$, $t\ge 0$: $f=t^2-7t+10$.`,
        String.raw`השלמה לריבוע: $t^2-7t+10=\left(t-\dfrac{7}{2}\right)^2-\dfrac{49}{4}+10=\left(t-\dfrac{7}{2}\right)^2-\dfrac{9}{4}$.`,
        String.raw`ריבוע אינו שלילי, ולכן הערך הקטן ביותר הוא $-\dfrac{9}{4}=-2.25$, והוא מתקבל כאשר $t=\dfrac{7}{2}$.`,
        String.raw`$t=3.5\ge 0$ מותר, והוא מתאים ל-$x=3.5^2=12.25$.`,
        String.raw`הערך הקטן ביותר של הפונקציה הוא $-2.25$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`לאילו ערכי $k$ יש למשוואה $f(x)=k$ בדיוק שני פתרונות שונים?`,
      hints: [
        String.raw`לכל $t\ge 0$ מתאים $x$ אחד בדיוק ($x=t^2$). לכן צריך שלמשוואה $t^2-7t+10=k$ יהיו שני פתרונות שונים, ושניהם אי-שליליים.`,
        String.raw`שני פתרונות שונים: $k$ מעל ערך הקודקוד. סכום הפתרונות הוא $7$ (חיובי), ולכן שניהם אי-שליליים כאשר מכפלתם, $10-k$, אינה שלילית.`,
        String.raw`בדקו בנפרד את המקרה $k=10$: אילו ערכי $t$ מתקבלים?`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$-2.25<k\le 10$`, String.raw`$k>-2.25$`, String.raw`$-2.25<k<10$`, String.raw`$k\ge 10$`],
        correct: 0,
      },
      short: String.raw`צריך שני ערכי $t$ שונים ואי-שליליים: $k>-2.25$ וגם $10-k\ge 0$, כלומר $-2.25<k\le 10$.`,
      full: [
        String.raw`עם $t=\sqrt{x}$ המשוואה היא $t^2-7t+(10-k)=0$. לכל פתרון $t\ge 0$ מתאים פתרון אחד $x=t^2$, ופתרון $t<0$ נפסל.`,
        String.raw`שני פתרונות שונים ב-$t$: $\Delta=49-4(10-k)=9+4k>0$, כלומר $k>-2.25$.`,
        String.raw`סכום הפתרונות הוא $7>0$, ולכן לפחות אחד מהם חיובי. שניהם אי-שליליים בדיוק כאשר מכפלתם אינה שלילית: $10-k\ge 0$, כלומר $k\le 10$.`,
        String.raw`המקרה $k=10$: $t^2-7t=0$, $t=0$ או $t=7$, כלומר $x=0$ או $x=49$. שני פתרונות, ולכן $k=10$ נכלל.`,
        String.raw`עבור $k>10$ אחד מערכי $t$ שלילי ונשאר פתרון אחד בלבד. התשובה: $-2.25<k\le 10$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'apd-11',
  level: 3,
  topicId: T,
  subtopicIds: [PR, 'alg-substitution'],
  intro: String.raw`לכל $n$ טבעי מגדירים $a_n=\dfrac{1}{\sqrt{n+1}+\sqrt{n}}$. בשרטוט מוצגים שמונת המספרים $a_1,a_2,\dots,a_8$.`,
  diagram: {
    kind: 'seq',
    terms: [0.4142, 0.3178, 0.2679, 0.2361, 0.2134, 0.1963, 0.1827, 0.1716],
    style: 'bars',
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו: $a_n=\sqrt{n+1}-\sqrt{n}$.`,
      hints: [
        String.raw`בטלו את השורשים במכנה: הכפילו מונה ומכנה בביטוי הצמוד למכנה.`,
        String.raw`הצמוד הוא $\sqrt{n+1}-\sqrt{n}$, ובמכנה מתקבל $(n+1)-n$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`כפל בצמוד: המכנה הופך ל-$(n+1)-n=1$, ונשאר $\sqrt{n+1}-\sqrt{n}$.`,
      full: [
        String.raw`מכפילים מונה ומכנה בצמוד: $a_n=\dfrac{1}{\sqrt{n+1}+\sqrt{n}}\cdot\dfrac{\sqrt{n+1}-\sqrt{n}}{\sqrt{n+1}-\sqrt{n}}$.`,
        String.raw`המכנה: $\left(\sqrt{n+1}\right)^2-\left(\sqrt{n}\right)^2=(n+1)-n=1$.`,
        String.raw`המונה: $\sqrt{n+1}-\sqrt{n}$.`,
        String.raw`לכן $a_n=\dfrac{\sqrt{n+1}-\sqrt{n}}{1}=\sqrt{n+1}-\sqrt{n}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הסכום $a_1+a_2+\dots+a_8$.`,
      hints: [
        String.raw`כתבו כל מחובר לפי סעיף א: $a_1=\sqrt2-\sqrt1$, $a_2=\sqrt3-\sqrt2$, וכן הלאה.`,
        String.raw`רוב האיברים מתבטלים בזוגות. מה נשאר מהמחובר הראשון ומה מהאחרון?`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'sum(map([1,2,3,4,5,6,7,8], f(n) = 1/(sqrt(n+1)+sqrt(n))))' },
      short: String.raw`הסכום "מתקפל": נשאר $\sqrt9-\sqrt1=3-1=2$.`,
      full: [
        String.raw`לפי סעיף א: $a_1=\sqrt2-\sqrt1$, $a_2=\sqrt3-\sqrt2$, $a_3=\sqrt4-\sqrt3$, ... , $a_8=\sqrt9-\sqrt8$.`,
        String.raw`בחיבור, $\sqrt2$ מתבטל עם $-\sqrt2$, $\sqrt3$ עם $-\sqrt3$, וכך הלאה עד $\sqrt8$.`,
        String.raw`נשארים רק $-\sqrt1$ מהמחובר הראשון ו-$\sqrt9$ מהאחרון.`,
        String.raw`הסכום: $\sqrt9-\sqrt1=3-1=2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`כמה מחוברים ראשונים, $a_1+a_2+\dots+a_n$, יש לחבר כדי שהסכום יהיה $9$? מצאו את $n$.`,
      hints: [
        String.raw`באותו אופן כמו בסעיף ב, הסכום של $n$ המחוברים הראשונים הוא $\sqrt{n+1}-1$.`,
        String.raw`פתרו $\sqrt{n+1}-1=9$: בודדו את השורש והעלו בריבוע.`,
      ],
      check: { kind: 'numeric', answer: 99, verify: 'root("sqrt(x+1)-1-9", 1, 200)' },
      short: String.raw`$\sqrt{n+1}-1=9$, $\sqrt{n+1}=10$, $n=99$.`,
      full: [
        String.raw`הסכום מתקפל: $a_1+\dots+a_n=\sqrt{n+1}-\sqrt1=\sqrt{n+1}-1$.`,
        String.raw`דורשים $\sqrt{n+1}-1=9$, כלומר $\sqrt{n+1}=10$.`,
        String.raw`שני האגפים חיוביים, מעלים בריבוע: $n+1=100$, ולכן $n=99$.`,
        String.raw`בדיקה: $\sqrt{100}-1=9$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`כעת $x$ מספר ממשי, $x\ge 0$. פתרו את המשוואה $\sqrt{x+1}-\sqrt{x}=\dfrac{1}{5}$.`,
      hints: [
        String.raw`לפי סעיף א (שנכון לכל $x\ge 0$): $\sqrt{x+1}-\sqrt{x}=\dfrac{1}{\sqrt{x+1}+\sqrt{x}}$. מה נובע מכך על הסכום $\sqrt{x+1}+\sqrt{x}$?`,
        String.raw`יש לכם שתי משוואות: ההפרש שווה ל-$\dfrac{1}{5}$ והסכום שווה ל-$5$. חברו אותן כדי לקבל את $\sqrt{x+1}$.`,
      ],
      check: { kind: 'numeric', answer: 5.76, verify: 'root("sqrt(x+1)-sqrt(x)-1/5", 0, 50)' },
      short: String.raw`הסכום הוא $5$ וההפרש $0.2$, ולכן $\sqrt{x+1}=2.6$ ו-$x=2.6^2-1=5.76$.`,
      full: [
        String.raw`לפי סעיף א, $\sqrt{x+1}-\sqrt{x}=\dfrac{1}{\sqrt{x+1}+\sqrt{x}}$. נתון שההפרש הוא $\dfrac{1}{5}$, ולכן $\sqrt{x+1}+\sqrt{x}=5$.`,
        String.raw`מחברים את שתי המשוואות: $2\sqrt{x+1}=5+\dfrac{1}{5}=5.2$, ולכן $\sqrt{x+1}=2.6$.`,
        String.raw`מעלים בריבוע: $x+1=6.76$, ולכן $x=5.76$.`,
        String.raw`בדיקה: $\sqrt{6.76}-\sqrt{5.76}=2.6-2.4=0.2$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'apd-12',
  level: 3,
  topicId: T,
  subtopicIds: [PD, 'alg-substitution', PR, 'alg-factor'],
  intro: String.raw`נתון הפולינום $f(x)=2x^3+kx^2-13x-6$ ($k$ פרמטר). ידוע:

- השארית בחילוק $f(x)$ ב-$x-1$ היא $-18$.
- $x=3$ הוא פתרון של המשוואה $f(x)=0$.

בשרטוט מוצגים קטע קצר מגרף הפונקציה $y=f(x)$ ושתי נקודות שעל הגרף.`,
  diagram: {
    kind: 'plot',
    xRange: [-3, 4.5],
    yRange: [-26, 12],
    functions: [{ expr: '2*x^3-x^2-13*x-6', domain: [0.7, 1.3] }],
    points: [{ x: 1, y: -18, label: '(1, -18)' }, { x: 3, y: 0, label: '(3, 0)' }],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-3, 4.5],
    yRange: [-26, 12],
    functions: [{ expr: '2*x^3-x^2-13*x-6', domain: [-2.4, 3.25] }],
    points: [
      { x: -2, y: 0, label: '-2' },
      { x: -0.5, y: 0, label: '-0.5' },
      { x: 3, y: 0, label: '3' },
      { x: 1, y: -18, label: '(1, -18)' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $k$ (היעזרו בנתון על השארית).`,
      hints: [
        String.raw`השארית בחילוק $f(x)$ ב-$x-1$ היא $f(1)$.`,
        String.raw`הציבו $x=1$ והשוו ל-$-18$.`,
      ],
      check: { kind: 'numeric', answer: -1, verify: 'root("2*1^3+x*1^2-13*1-6+18", -10, 10)' },
      short: String.raw`$f(1)=2+k-13-6=-18$, ולכן $k=-1$.`,
      full: [
        String.raw`השארית בחילוק ב-$x-1$ היא $f(1)$, ולכן $f(1)=-18$.`,
        String.raw`$f(1)=2+k-13-6=k-17$.`,
        String.raw`$k-17=-18$, ולכן $k=-1$.`,
        String.raw`הפולינום הוא $f(x)=2x^3-x^2-13x-6$. הוא מתיישב עם הנתון השני: $f(3)=54-9-39-6=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`כותבים $f(x)=(x-1)\cdot q(x)-18$. מהו $q(x)$?`,
      hints: [
        String.raw`$q(x)$ הוא המנה בחילוק ארוך של $2x^3-x^2-13x-6$ ב-$x-1$.`,
        String.raw`האיבר הראשון במנה הוא $2x^2$. אחרי החיסור נשאר $x^2-13x-6$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$2x^2-x-12$`, String.raw`$2x^2+x+12$`, String.raw`$2x^2-3x-10$`, String.raw`$2x^2+x-12$`],
        correct: 3,
      },
      short: String.raw`חילוק ארוך: $2x^3-x^2-13x-6=(x-1)(2x^2+x-12)-18$.`,
      full: [
        String.raw`צעד ראשון: $\dfrac{2x^3}{x}=2x^2$. מחסרים $2x^3-2x^2$ ונשאר $x^2-13x-6$.`,
        String.raw`צעד שני: $\dfrac{x^2}{x}=x$. מחסרים $x^2-x$ ונשאר $-12x-6$.`,
        String.raw`צעד שלישי: $\dfrac{-12x}{x}=-12$. מחסרים $-12x+12$ ונשאר $-18$.`,
        String.raw`המנה היא $q(x)=2x^2+x-12$ והשארית $-18$, כנתון.`,
        String.raw`בדיקה: $(x-1)(2x^2+x-12)=2x^3-x^2-13x+12$, ובחיסור $18$ מתקבל $f(x)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`פרקו את $f(x)$ לגורמים ליניאריים (היעזרו בנתון ש-$x=3$ הוא פתרון).`,
      hints: [
        String.raw`אם $x=3$ הוא פתרון של $f(x)=0$, אז $f(x)$ מתחלק ב-$x-3$ ללא שארית.`,
        String.raw`חלקו ב-$x-3$. המנה היא טרינום: פרקו אותו בעזרת נוסחת השורשים.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$(x-3)(2x-1)(x-2)$`,
          String.raw`$(x-3)(2x+1)(x+2)$`,
          String.raw`$(x-3)(2x+2)(x+1)$`,
          String.raw`$(x+3)(2x+1)(x+2)$`,
        ],
        correct: 1,
      },
      short: String.raw`$f(x)=(x-3)(2x^2+5x+2)=(x-3)(2x+1)(x+2)$.`,
      full: [
        String.raw`$f(3)=0$, ולכן $f(x)$ מתחלק ב-$x-3$. חילוק ארוך: $\dfrac{2x^3}{x}=2x^2$, מחסרים $2x^3-6x^2$ ונשאר $5x^2-13x-6$.`,
        String.raw`$\dfrac{5x^2}{x}=5x$, מחסרים $5x^2-15x$ ונשאר $2x-6$. $\dfrac{2x}{x}=2$, מחסרים $2x-6$ ונשאר $0$.`,
        String.raw`$f(x)=(x-3)(2x^2+5x+2)$.`,
        String.raw`שורשי $2x^2+5x+2$: $x=\dfrac{-5\pm\sqrt{25-16}}{4}=\dfrac{-5\pm 3}{4}$, כלומר $x=-\dfrac{1}{2}$ או $x=-2$.`,
        String.raw`לכן $2x^2+5x+2=2\left(x+\dfrac{1}{2}\right)(x+2)=(2x+1)(x+2)$, ו-$f(x)=(x-3)(2x+1)(x+2)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`פתרו את המשוואה $2x^{\frac{3}{2}}-x-13x^{\frac{1}{2}}-6=0$.`,
      hints: [
        String.raw`$x^{\frac{1}{2}}=\sqrt{x}$. הציבו $t=\sqrt{x}$ (עם $t\ge 0$): מה הם $x$ ו-$x^{\frac{3}{2}}$ באמצעות $t$?`,
        String.raw`$x=t^2$ ו-$x^{\frac{3}{2}}=t^3$, ולכן מתקבלת המשוואה $f(t)=0$, שאת פתרונותיה אתם כבר יודעים.`,
        String.raw`רק פתרון אחד מקיים $t\ge 0$.`,
      ],
      check: { kind: 'numeric', answer: 9, verify: 'root("2*x^(3/2)-x-13*x^(1/2)-6", 1, 30)' },
      short: String.raw`$t=\sqrt{x}$ נותן $f(t)=0$: $t=3,\ -\frac{1}{2},\ -2$. רק $t=3$ מתאים, ולכן $x=9$.`,
      full: [
        String.raw`מציבים $t=x^{\frac{1}{2}}=\sqrt{x}$, $t\ge 0$. אז $x=t^2$ ו-$x^{\frac{3}{2}}=\left(x^{\frac{1}{2}}\right)^3=t^3$.`,
        String.raw`המשוואה היא $2t^3-t^2-13t-6=0$, כלומר $f(t)=0$.`,
        String.raw`לפי סעיף ג: $(t-3)(2t+1)(t+2)=0$, ולכן $t=3$, $t=-\dfrac{1}{2}$ או $t=-2$.`,
        String.raw`הפתרונות השליליים נפסלים, כי $\sqrt{x}\ge 0$. נשאר $\sqrt{x}=3$, כלומר $x=9$.`,
        String.raw`בדיקה: $2\cdot 27-9-13\cdot 3-6=54-9-39-6=0$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`פתרו את המשוואה $2x^6-x^4-13x^2-6=0$. הקלידו את הפתרון החיובי (דייקו ל-2 ספרות אחרי הנקודה, או הקלידו ערך מדויק).`,
      hints: [
        String.raw`הציבו $u=x^2$ (עם $u\ge 0$). אז $x^4=u^2$ ו-$x^6=u^3$.`,
        String.raw`מתקבלת שוב המשוואה $f(u)=0$. רק $u=3$ אינו שלילי.`,
      ],
      check: { kind: 'numeric', answer: 1.73205080757, tol: 0.006, verify: 'root("2*x^6-x^4-13*x^2-6", 0, 3)' },
      short: String.raw`$u=x^2$ נותן $f(u)=0$, רק $u=3$ מתאים, ולכן $x=\pm\sqrt3$. החיובי: $\sqrt3\approx 1.73$.`,
      full: [
        String.raw`מציבים $u=x^2$, $u\ge 0$: $2u^3-u^2-13u-6=0$, כלומר $f(u)=0$.`,
        String.raw`לפי סעיף ג, $u=3$, $u=-\dfrac{1}{2}$ או $u=-2$.`,
        String.raw`$x^2$ אינו שלילי, ולכן נשאר רק $x^2=3$, כלומר $x=\sqrt3$ או $x=-\sqrt3$.`,
        String.raw`הפתרון החיובי הוא $x=\sqrt3\approx 1.73$.`,
      ],
    },
  ],
};

export const algPowersDivision: ExerciseSet = {
  id: 'alg-powers-division',
  questionnaire: '35581',
  title: 'חזקות, שורשים וחילוק פולינומים',
  topicIds: ['algebra'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
