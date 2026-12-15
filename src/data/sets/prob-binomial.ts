import type { Exercise, ExerciseSet, GeoDiagram, Pt, TreeNode } from './types';

/**
 * סט: התפלגות בינומית (שאלון 35581, שאלה 3).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * בשרטוט השאלה מופיע רק תחילת העץ (שני הניסויים הראשונים) עם ההסתברויות הנתונות.
 */

const T = 'probability';
const BIN = 'probability-binomial';
const COND = 'probability-conditional';
const DEC = 'דייקו ל-4 ספרות אחרי הנקודה (אפשר להקליד גם שבר).';

/** A tree node: label, probability on the branch leading to it, children, highlight. */
const n = (label: string, p?: string, children?: TreeNode[], highlight?: boolean): TreeNode => ({ label, ...(p ? { p } : {}), ...(children ? { children } : {}), ...(highlight ? { highlight } : {}) });

/** The first two trials of a Bernoulli series; every path continues ("…"). */
const firstTrials = (s: string, f: string, ps?: string, pf?: string): TreeNode[] => [
  n(s, ps, [n(s, ps, [n('…')]), n(f, pf, [n('…')])]),
  n(f, pf, [n(s, ps, [n('…')]), n(f, pf, [n('…')])]),
];

/** A row of k empty slots, one per trial. */
const slots = (k: number, name: string, marks?: string[]): GeoDiagram => ({
  kind: 'geo',
  points: { Z: [-0.2, -1.1], Y: [2 * k + 0.2, 1.3] },
  hideNames: ['Z', 'Y'],
  circles: Array.from({ length: k }, (_, i) => ({ center: [2 * i + 1, 0] as Pt, radius: 0.8 })),
  labels: Array.from({ length: k }, (_, i) => [
    { at: [2 * i + 1, 0] as Pt, text: marks ? marks[i] : '?' },
    { at: [2 * i + 1, -1.1] as Pt, text: `${name} ${i + 1}` },
  ]).flat(),
});

const e1: Exercise = {
  id: 'pbn-1',
  level: 1,
  topicId: T,
  subtopicIds: [BIN],
  intro: String.raw`ההסתברות שזרע מזן מסוים ינבט היא $0.7$, ואין תלות בין הזרעים. זורעים $5$ זרעים (בעץ מוצגים שני הזרעים הראשונים בלבד).`,
  diagram: { kind: 'tree', branches: firstTrials('נבט', 'לא נבט', '0.7', '0.3') },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות ש**בדיוק** $3$ מתוך $5$ הזרעים ינבטו. ${DEC}`,
      hints: [
        String.raw`זו סדרה של $5$ ניסויים בלתי תלויים עם אותה הסתברות הצלחה, כלומר התפלגות בינומית עם $n=5$, $p=0.7$.`,
        String.raw`נוסחת ברנולי: $P_n(k)=\dbinom{n}{k}p^k(1-p)^{n-k}$. כאן $k=3$.`,
      ],
      check: { kind: 'numeric', answer: 0.3087, tol: 0.0005, verify: 'nCr(5,3) * 0.7^3 * (1-0.7)^2' },
      short: String.raw`נוסחת ברנולי: $\dbinom{5}{3}\cdot 0.7^3\cdot 0.3^2=10\cdot 0.343\cdot 0.09=0.3087$.`,
      full: [
        String.raw`$n=5$, $k=3$, $p=0.7$, $1-p=0.3$.`,
        String.raw`מספר הדרכים לבחור אילו $3$ זרעים ינבטו: $\dbinom{5}{3}=\dfrac{5\cdot 4}{2}=10$.`,
        String.raw`ההסתברות של כל סדרה כזו: $0.7^3\cdot 0.3^2=0.343\cdot 0.09=0.03087$.`,
        String.raw`$P_5(3)=10\cdot 0.03087=0.3087$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'pbn-2',
  level: 1,
  topicId: T,
  subtopicIds: [BIN, 'probability-basics'],
  intro: String.raw`מטילים קוביית משחק הוגנת $4$ פעמים.`,
  diagram: slots(4, 'הטלה'),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהמספר $6$ יתקבל **לפחות פעם אחת**. ${DEC}`,
      hints: [
        String.raw`מהו המאורע המשלים של "לפחות פעם אחת $6$"?`,
        String.raw`המשלים הוא "אף פעם לא התקבל $6$", כלומר בכל אחת מ-$4$ ההטלות התקבלה תוצאה אחרת, בהסתברות $\dfrac56$ לכל הטלה.`,
      ],
      check: { kind: 'numeric', answer: 0.517746914, tol: 0.0005, verify: '1 - (1 - 1/6)^4' },
      short: String.raw`משלים: $1-\left(\dfrac56\right)^4=1-\dfrac{625}{1296}=\dfrac{671}{1296}\approx 0.5177$.`,
      full: [
        String.raw`ההסתברות שבהטלה אחת לא יתקבל $6$: $1-\dfrac16=\dfrac56$.`,
        String.raw`ההטלות בלתי תלויות, ולכן ההסתברות שלא יתקבל $6$ באף אחת מ-$4$ ההטלות: $\left(\dfrac56\right)^4=\dfrac{625}{1296}$.`,
        String.raw`$P=1-\dfrac{625}{1296}=\dfrac{671}{1296}\approx 0.5177$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'pbn-3',
  level: 1,
  topicId: T,
  subtopicIds: [BIN],
  intro: String.raw`בחידון $6$ שאלות. על כל שאלה עונים "נכון" (✓) או "לא נכון" (✗). תלמידה ענתה נכון על **בדיוק** $2$ שאלות.`,
  diagram: slots(6, 'שאלה'),
  solutionDiagram: slots(6, 'שאלה', ['✓', '✗', '✗', '✓', '✗', '✗']),
  sections: [
    {
      label: 'א',
      prompt: String.raw`בכמה סדרות שונות של תשובות (✓/✗ לפי סדר השאלות) יש בדיוק $2$ תשובות נכונות?`,
      hints: [
        String.raw`סדרה נקבעת לפי הבחירה: אילו $2$ שאלות מתוך ה-$6$ הן השאלות שנענו נכון.`,
        String.raw`מספר הדרכים לבחור $k$ מקומות מתוך $n$ הוא $\dbinom{n}{k}=\dfrac{n!}{k!\,(n-k)!}$.`,
      ],
      check: { kind: 'numeric', answer: 15, verify: 'nCr(6,2)' },
      short: String.raw`בוחרים $2$ מקומות מתוך $6$: $\dbinom{6}{2}=\dfrac{6\cdot 5}{2}=15$.`,
      full: [
        String.raw`כל סדרה מתאימה נקבעת על ידי בחירת $2$ השאלות שנענו נכון (שאר ה-$4$ נענו לא נכון). בשרטוט הפתרון מוצגת סדרה אחת כזו.`,
        String.raw`$\dbinom{6}{2}=\dfrac{6!}{2!\cdot 4!}=\dfrac{6\cdot 5}{2}=15$.`,
        String.raw`זהו המקדם שמופיע בנוסחת ברנולי כאשר $n=6$, $k=2$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'pbn-4',
  level: 1,
  topicId: T,
  subtopicIds: [BIN],
  intro: String.raw`מכשיר מבצע $3$ ניסיונות שידור בלתי תלויים. ההסתברות שניסיון בודד יצליח היא $p$. נתון שההסתברות ש**לפחות** ניסיון אחד יצליח היא $0.784$.`,
  diagram: { kind: 'tree', branches: firstTrials('הצליח', 'נכשל', 'p', '1-p') },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $p$.`,
      hints: [
        String.raw`עברו למאורע המשלים: מה ההסתברות שכל שלושת הניסיונות ייכשלו?`,
        String.raw`$(1-p)^3=1-0.784$. הוציאו שורש שלישי.`,
      ],
      check: { kind: 'numeric', answer: 0.4, verify: "root('1 - (1-x)^3 - 0.784', 0, 1)" },
      short: String.raw`$(1-p)^3=0.216$, לכן $1-p=0.6$ ו-$p=0.4$.`,
      full: [
        String.raw`המשלים של "לפחות הצלחה אחת" הוא "שלושה כישלונות": $(1-p)^3=1-0.784=0.216$.`,
        String.raw`$1-p=\sqrt[3]{0.216}=0.6$.`,
        String.raw`$p=0.4$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'pbn-5',
  level: 2,
  topicId: T,
  subtopicIds: [BIN],
  intro: String.raw`בקו ייצור גדול $10\%$ מהנורות פגומות. בוחרים באקראי $6$ נורות מקו הייצור (אפשר להניח שאין תלות בין הנורות). ${DEC}`,
  diagram: { kind: 'tree', branches: firstTrials('פגומה', 'תקינה', '0.1', '0.9') },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שאף אחת מ-$6$ הנורות אינה פגומה.`,
      hints: [String.raw`כל אחת מ-$6$ הנורות צריכה להיות תקינה, בהסתברות $0.9$ לכל נורה.`],
      check: { kind: 'numeric', answer: 0.531441, tol: 0.0005, verify: '(1-0.1)^6' },
      short: String.raw`$0.9^6=0.531441\approx 0.5314$.`,
      full: [String.raw`ההסתברות שנורה תקינה: $1-0.1=0.9$.`, String.raw`אין תלות בין הנורות, ולכן $P=0.9^6=0.531441$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שבדיוק נורה אחת מתוך ה-$6$ פגומה.`,
      hints: [String.raw`הנורה הפגומה יכולה להיות כל אחת מ-$6$ הנורות.`, String.raw`נוסחת ברנולי עם $n=6$, $k=1$, $p=0.1$.`],
      check: { kind: 'numeric', answer: 0.354294, tol: 0.0005, verify: 'nCr(6,1) * 0.1 * 0.9^5' },
      short: String.raw`$\dbinom{6}{1}\cdot 0.1\cdot 0.9^5=6\cdot 0.1\cdot 0.59049=0.354294\approx 0.3543$.`,
      full: [
        String.raw`$n=6$, $k=1$, $p=0.1$.`,
        String.raw`$P_6(1)=\dbinom{6}{1}\cdot 0.1^1\cdot 0.9^5=6\cdot 0.1\cdot 0.59049$.`,
        String.raw`$P_6(1)=0.354294\approx 0.3543$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות ש**לפחות** $2$ נורות מתוך ה-$6$ פגומות.`,
      hints: [
        String.raw`חישוב ישיר דורש חמישה מחוברים ($k=2,3,4,5,6$). מה המשלים?`,
        String.raw`המשלים של "לפחות $2$" הוא "$0$ או $1$", ואת שתי ההסתברויות האלה כבר חישבתם.`,
      ],
      check: { kind: 'numeric', answer: 0.114265, tol: 0.0005, verify: '1 - 0.9^6 - nCr(6,1) * 0.1 * 0.9^5' },
      short: String.raw`משלים: $1-P_6(0)-P_6(1)=1-0.531441-0.354294=0.114265\approx 0.1143$.`,
      full: [
        String.raw`המשלים של "לפחות $2$ פגומות" הוא "אין פגומות או פגומה אחת בדיוק".`,
        String.raw`$P_6(0)+P_6(1)=0.531441+0.354294=0.885735$.`,
        String.raw`$P=1-0.885735=0.114265\approx 0.1143$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'pbn-6',
  level: 2,
  topicId: T,
  subtopicIds: [BIN, COND],
  intro: String.raw`קַשָּׁת פוגע במטרה בהסתברות $0.6$ בכל ירייה, ואין תלות בין היריות. הקשת יורה $5$ חיצים. ${DEC}`,
  diagram: { kind: 'tree', branches: firstTrials('פגע', 'החטיא', '0.6', '0.4') },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהקשת יפגע במטרה בדיוק $4$ פעמים.`,
      hints: [String.raw`נוסחת ברנולי עם $n=5$, $k=4$, $p=0.6$.`],
      check: { kind: 'numeric', answer: 0.2592, tol: 0.0005, verify: 'nCr(5,4) * 0.6^4 * 0.4' },
      short: String.raw`$\dbinom{5}{4}\cdot 0.6^4\cdot 0.4=5\cdot 0.1296\cdot 0.4=0.2592$.`,
      full: [String.raw`$n=5$, $k=4$, $p=0.6$, $1-p=0.4$.`, String.raw`$P_5(4)=\dbinom{5}{4}\cdot 0.6^4\cdot 0.4^1=5\cdot 0.1296\cdot 0.4=0.2592$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שהקשת יפגע במטרה **לפחות** $4$ פעמים.`,
      hints: [String.raw`"לפחות $4$" מתוך $5$ פירושו $4$ פגיעות או $5$ פגיעות.`, String.raw`$P_5(5)=0.6^5$. חברו ל-$P_5(4)$ מסעיף א.`],
      check: { kind: 'numeric', answer: 0.33696, tol: 0.0005, verify: 'nCr(5,4) * 0.6^4 * 0.4 + 0.6^5' },
      short: String.raw`$P_5(4)+P_5(5)=0.2592+0.07776=0.33696\approx 0.3370$.`,
      full: [String.raw`$P_5(5)=0.6^5=0.07776$.`, String.raw`המאורעות "בדיוק $4$" ו"בדיוק $5$" זרים, ולכן מחברים: $0.2592+0.07776=0.33696$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע שהקשת פגע במטרה לפחות $4$ פעמים. חשבו את ההסתברות שהוא פגע בכל $5$ היריות.`,
      hints: [
        String.raw`הסתברות מותנית: $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$. מהו כאן החיתוך?`,
        String.raw`"פגע $5$ פעמים" מוכל ב"פגע לפחות $4$ פעמים", ולכן החיתוך הוא "פגע $5$ פעמים".`,
      ],
      check: { kind: 'numeric', answer: 0.230769231, tol: 0.0005, verify: '0.6^5 / (nCr(5,4) * 0.6^4 * 0.4 + 0.6^5)' },
      short: String.raw`$\dfrac{P_5(5)}{P_5(4)+P_5(5)}=\dfrac{0.07776}{0.33696}=\dfrac{3}{13}\approx 0.2308$.`,
      full: [
        String.raw`התנאי: "לפחות $4$ פגיעות", $P=0.33696$ (סעיף ב).`,
        String.raw`החיתוך של "$5$ פגיעות" עם "לפחות $4$ פגיעות" הוא "$5$ פגיעות": $P=0.6^5=0.07776$.`,
        String.raw`$P=\dfrac{0.07776}{0.33696}=\dfrac{3}{13}\approx 0.2308$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'pbn-7',
  level: 2,
  topicId: T,
  subtopicIds: [BIN],
  intro: String.raw`בכל כרטיס גירוד יש זכייה בהסתברות $0.3$, ואין תלות בין הכרטיסים.`,
  diagram: { kind: 'tree', branches: firstTrials('זכייה', 'אין זכייה', '0.3', '0.7') },
  sections: [
    {
      label: 'א',
      prompt: String.raw`קונים $3$ כרטיסים. חשבו את ההסתברות שלפחות באחד מהם יש זכייה.`,
      hints: [String.raw`המשלים: באף אחד מ-$3$ הכרטיסים אין זכייה.`],
      check: { kind: 'numeric', answer: 0.657, tol: 0.0005, verify: '1 - (1-0.3)^3' },
      short: String.raw`$1-0.7^3=1-0.343=0.657$.`,
      full: [String.raw`ההסתברות שבכרטיס אין זכייה: $0.7$.`, String.raw`$P=1-0.7^3=1-0.343=0.657$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו המספר **הקטן ביותר** של כרטיסים שיש לקנות, כדי שההסתברות ללפחות זכייה אחת תהיה גדולה מ-$0.9$?`,
      hints: [
        String.raw`כשקונים $n$ כרטיסים, ההסתברות ללפחות זכייה אחת היא $1-0.7^n$.`,
        String.raw`הדרישה $1-0.7^n>0.9$ שקולה ל-$0.7^n<0.1$. הציבו ערכים של $n$ בזה אחר זה במחשבון.`,
      ],
      check: { kind: 'numeric', answer: 7, tol: 0.01, verify: 'ceil(log(1 - 0.9) / log(1 - 0.3))' },
      short: String.raw`צריך $0.7^n<0.1$: $0.7^6\approx 0.1176$ (לא מספיק), $0.7^7\approx 0.0824$, ולכן $n=7$.`,
      full: [
        String.raw`$1-0.7^n>0.9\iff 0.7^n<0.1$.`,
        String.raw`מציבים: $0.7^5\approx 0.1681$, $0.7^6\approx 0.1176$, $0.7^7\approx 0.0824$.`,
        String.raw`$0.7^n$ קטֵן כאשר $n$ גדל, ולכן הערך הקטן ביותר שמקיים את הדרישה הוא $n=7$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`קונים את מספר הכרטיסים שמצאתם בסעיף ב. חשבו את ההסתברות שבדיוק ב-$2$ מהם יש זכייה. ${DEC}`,
      hints: [String.raw`נוסחת ברנולי עם $n=7$, $k=2$, $p=0.3$.`],
      check: { kind: 'numeric', answer: 0.3176523, tol: 0.0005, verify: 'nCr(7,2) * 0.3^2 * 0.7^5' },
      short: String.raw`$\dbinom{7}{2}\cdot 0.3^2\cdot 0.7^5=21\cdot 0.09\cdot 0.16807\approx 0.3177$.`,
      full: [
        String.raw`$\dbinom{7}{2}=\dfrac{7\cdot 6}{2}=21$.`,
        String.raw`$P_7(2)=21\cdot 0.3^2\cdot 0.7^5=21\cdot 0.09\cdot 0.16807$.`,
        String.raw`$P_7(2)\approx 0.3177$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'pbn-8',
  level: 2,
  topicId: T,
  subtopicIds: [BIN],
  intro: String.raw`שחקנית שחמט משחקת $5$ משחקים נגד מחשב. ההסתברות שתנצח במשחק בודד היא $p$ ($0<p<1$), ואין תלות בין המשחקים. נתון: ההסתברות שתנצח בדיוק ב-$3$ משחקים גדולה **פי $4$** מההסתברות שתנצח בדיוק ב-$2$ משחקים.`,
  diagram: { kind: 'tree', branches: firstTrials('ניצחה', 'לא ניצחה', 'p', '1-p') },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $p$.`,
      hints: [
        String.raw`כתבו את $P_5(3)$ ואת $P_5(2)$ בעזרת $p$ לפי נוסחת ברנולי, ובנו משוואה מהנתון.`,
        String.raw`$\dbinom{5}{3}=\dbinom{5}{2}=10$. אחרי צמצום ב-$10p^2(1-p)^2$ נשארת משוואה ממעלה ראשונה.`,
      ],
      check: { kind: 'numeric', answer: 0.8, verify: "root('10*x^3*(1-x)^2 - 4*10*x^2*(1-x)^3', 0.1, 0.95)" },
      short: String.raw`$10p^3(1-p)^2=4\cdot 10p^2(1-p)^3\Rightarrow p=4(1-p)\Rightarrow p=0.8$.`,
      full: [
        String.raw`$P_5(3)=10p^3(1-p)^2$ ו-$P_5(2)=10p^2(1-p)^3$.`,
        String.raw`הנתון: $10p^3(1-p)^2=4\cdot 10p^2(1-p)^3$.`,
        String.raw`מכיוון ש-$0<p<1$, מותר לחלק ב-$10p^2(1-p)^2\ne 0$: $p=4(1-p)$.`,
        String.raw`$5p=4$, ולכן $p=0.8$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שהשחקנית תנצח בכל $5$ המשחקים. ${DEC}`,
      hints: [String.raw`חמישה ניצחונות ברצף, כל אחד בהסתברות $p$ שמצאתם.`],
      check: { kind: 'numeric', answer: 0.32768, tol: 0.0005, verify: "root('x^3*(1-x)^2 - 4*x^2*(1-x)^3', 0.1, 0.95)^5" },
      short: String.raw`$0.8^5=0.32768\approx 0.3277$.`,
      full: [String.raw`$p=0.8$ (סעיף א).`, String.raw`$P_5(5)=0.8^5=0.32768$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות שהשחקנית תנצח **לכל היותר** ב-$3$ משחקים. ${DEC}`,
      hints: [
        String.raw`המשלים של "לכל היותר $3$" הוא "$4$ או $5$".`,
        String.raw`$P=1-P_5(4)-P_5(5)$, כאשר $P_5(4)=5\cdot 0.8^4\cdot 0.2$.`,
      ],
      check: { kind: 'numeric', answer: 0.26272, tol: 0.0005, verify: '1 - nCr(5,4) * (4/5)^4 * (1/5) - (4/5)^5' },
      short: String.raw`$1-P_5(4)-P_5(5)=1-0.4096-0.32768=0.26272\approx 0.2627$.`,
      full: [
        String.raw`$P_5(4)=\dbinom{5}{4}\cdot 0.8^4\cdot 0.2=5\cdot 0.4096\cdot 0.2=0.4096$.`,
        String.raw`$P_5(5)=0.32768$ (סעיף ב).`,
        String.raw`$P=1-0.4096-0.32768=0.26272\approx 0.2627$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'pbn-9',
  level: 3,
  topicId: T,
  subtopicIds: [BIN, COND, 'probability-trees'],
  intro: String.raw`במפעל שתי מכונות למילוי בקבוקים. מכונה א' ממלאת $60\%$ מהבקבוקים, ו-$5\%$ מהבקבוקים שהיא ממלאת הם בקבוקים חסרים. מכונה ב' ממלאת את שאר הבקבוקים, ו-$10\%$ מהבקבוקים שהיא ממלאת חסרים (ראו עץ). ${DEC}`,
  diagram: {
    kind: 'tree',
    branches: [n("מכונה א'", '0.6', [n('חסר', '0.05'), n('מלא')]), n("מכונה ב'", '', [n('חסר', '0.1'), n('מלא')])],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n("מכונה א'", '0.6', [n('חסר', '0.05', undefined, true), n('מלא', '0.95')]), n("מכונה ב'", '0.4', [n('חסר', '0.1', undefined, true), n('מלא', '0.9')])],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`בוחרים באקראי בקבוק מתוצרת המפעל. חשבו את ההסתברות שהבקבוק חסר.`,
      hints: [String.raw`יש שני מסלולים בעץ שמסתיימים ב"חסר".`, String.raw`$P=0.6\cdot 0.05+0.4\cdot 0.1$.`],
      check: { kind: 'numeric', answer: 0.07, tol: 0.0005, verify: '0.6*0.05 + (1-0.6)*0.1' },
      short: String.raw`$0.6\cdot 0.05+0.4\cdot 0.1=0.03+0.04=0.07$.`,
      full: [
        String.raw`מכונה ב' ממלאת $1-0.6=0.4$ מהבקבוקים.`,
        String.raw`מסלול "מכונה א', חסר": $0.6\cdot 0.05=0.03$. מסלול "מכונה ב', חסר": $0.4\cdot 0.1=0.04$.`,
        String.raw`$P=0.03+0.04=0.07$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נבחר בקבוק והתברר שהוא חסר. חשבו את ההסתברות שמילאה אותו מכונה ב'.`,
      hints: [String.raw`$P=\dfrac{P(\text{B}\cap \text{D})}{P(\text{D})}$, כאשר $\text{D}$ הוא המאורע "הבקבוק חסר" ו-$\text{B}$ הוא "מילאה אותו מכונה ב'".`],
      check: { kind: 'numeric', answer: 0.571428571, tol: 0.0005, verify: '(1-0.6)*0.1 / (0.6*0.05 + (1-0.6)*0.1)' },
      short: String.raw`$\dfrac{0.04}{0.07}=\dfrac47\approx 0.5714$.`,
      full: [String.raw`החיתוך "מכונה ב' וגם חסר": $0.04$. התנאי "חסר": $0.07$.`, String.raw`$P=\dfrac{0.04}{0.07}=\dfrac47\approx 0.5714$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`בוחרים באקראי $5$ בקבוקים מתוצרת המפעל (אין תלות בין הבקבוקים). חשבו את ההסתברות שבדיוק אחד מהם חסר.`,
      hints: [
        String.raw`עכשיו כל בקבוק הוא ניסוי ברנולי: "חסר" בהסתברות שמצאתם בסעיף א.`,
        String.raw`נוסחת ברנולי עם $n=5$, $k=1$, $p=0.07$.`,
      ],
      check: { kind: 'numeric', answer: 0.2618182035, tol: 0.0005, verify: 'nCr(5,1) * (0.6*0.05 + 0.4*0.1) * (1 - (0.6*0.05 + 0.4*0.1))^4' },
      short: String.raw`$\dbinom{5}{1}\cdot 0.07\cdot 0.93^4\approx 0.2618$.`,
      full: [
        String.raw`$p=0.07$, $1-p=0.93$, $n=5$, $k=1$.`,
        String.raw`$P_5(1)=5\cdot 0.07\cdot 0.93^4=0.35\cdot 0.74805\ldots$`,
        String.raw`$P_5(1)\approx 0.2618$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את ההסתברות שלפחות אחד מ-$5$ הבקבוקים חסר.`,
      hints: [String.raw`המשלים: כל $5$ הבקבוקים מלאים.`],
      check: { kind: 'numeric', answer: 0.3043116307, tol: 0.0005, verify: '1 - (1 - (0.6*0.05 + 0.4*0.1))^5' },
      short: String.raw`$1-0.93^5\approx 1-0.6957=0.3043$.`,
      full: [String.raw`ההסתברות שכל $5$ הבקבוקים מלאים: $0.93^5\approx 0.6957$.`, String.raw`$P=1-0.93^5\approx 0.3043$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`בודקים את $5$ הבקבוקים בזה אחר זה. ידוע שבדיוק אחד מהם חסר. חשבו את ההסתברות שהבקבוק החסר הוא הבקבוק **הראשון** שנבדק.`,
      hints: [
        String.raw`החיתוך: "הראשון חסר וארבעת האחרים מלאים". זו סדרה אחת מסוימת.`,
        String.raw`$P=\dfrac{0.07\cdot 0.93^4}{5\cdot 0.07\cdot 0.93^4}$.`,
      ],
      check: { kind: 'numeric', answer: 0.2, tol: 0.0005, verify: '(0.07 * 0.93^4) / (nCr(5,1) * 0.07 * 0.93^4)' },
      short: String.raw`סדרה אחת מתוך $5$ סדרות שוות הסתברות: $\dfrac{0.07\cdot 0.93^4}{5\cdot 0.07\cdot 0.93^4}=\dfrac15=0.2$.`,
      full: [
        String.raw`התנאי: "בדיוק בקבוק אחד חסר", $P=5\cdot 0.07\cdot 0.93^4$ (סעיף ג).`,
        String.raw`החיתוך: "הראשון חסר והאחרים מלאים", $P=0.07\cdot 0.93^4$.`,
        String.raw`$P=\dfrac{0.07\cdot 0.93^4}{5\cdot 0.07\cdot 0.93^4}=\dfrac15$. התוצאה אינה תלויה ב-$p$: לכל $5$ המקומות האפשריים של הבקבוק החסר אותה הסתברות.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'pbn-10',
  level: 3,
  topicId: T,
  subtopicIds: [BIN, COND],
  intro: String.raw`במשחק מסובבים גלגל מזל. ההסתברות לזכות בסיבוב בודד היא $p$, ואין תלות בין הסיבובים. נתון: $p<0.5$, וההסתברות לזכות **בדיוק פעם אחת** בשני סיבובים היא $0.48$. ${DEC}`,
  diagram: {
    kind: 'tree',
    branches: [n('זכה', 'p', [n('זכה', 'p'), n('לא זכה', '1-p')]), n('לא זכה', '1-p', [n('זכה', 'p'), n('לא זכה', '1-p')])],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n('זכה', '0.4', [n('זכה', '0.4'), n('לא זכה', '0.6', undefined, true)]), n('לא זכה', '0.6', [n('זכה', '0.4', undefined, true), n('לא זכה', '0.6')])],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $p$.`,
      hints: [
        String.raw`שני מסלולים בעץ מתאימים לזכייה אחת בדיוק: "זכה, לא זכה" ו"לא זכה, זכה".`,
        String.raw`$2p(1-p)=0.48$. פתרו את המשוואה הריבועית ובחרו את הפתרון שמקיים $p<0.5$.`,
      ],
      check: { kind: 'numeric', answer: 0.4, verify: "root('2*x*(1-x) - 0.48', 0, 0.5)" },
      short: String.raw`$2p(1-p)=0.48\Rightarrow p^2-p+0.24=0\Rightarrow p=0.4$ או $p=0.6$; לפי $p<0.5$: $p=0.4$.`,
      full: [
        String.raw`$P_2(1)=\dbinom{2}{1}p(1-p)=2p(1-p)=0.48$.`,
        String.raw`$p(1-p)=0.24\Rightarrow p^2-p+0.24=0$.`,
        String.raw`$p=\dfrac{1\pm\sqrt{1-0.96}}{2}=\dfrac{1\pm 0.2}{2}$, כלומר $p=0.6$ או $p=0.4$.`,
        String.raw`נתון $p<0.5$, ולכן $p=0.4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`שחקן מסובב את הגלגל $5$ פעמים. חשבו את ההסתברות שיזכה בדיוק פעמיים.`,
      hints: [String.raw`נוסחת ברנולי עם $n=5$, $k=2$ ו-$p$ שמצאתם.`],
      check: { kind: 'numeric', answer: 0.3456, tol: 0.0005, verify: 'nCr(5,2) * 0.4^2 * 0.6^3' },
      short: String.raw`$\dbinom{5}{2}\cdot 0.4^2\cdot 0.6^3=10\cdot 0.16\cdot 0.216=0.3456$.`,
      full: [String.raw`$n=5$, $k=2$, $p=0.4$, $1-p=0.6$.`, String.raw`$P_5(2)=10\cdot 0.16\cdot 0.216=0.3456$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות שהשחקן יזכה **לכל היותר** פעמיים ב-$5$ הסיבובים.`,
      hints: [String.raw`"לכל היותר פעמיים" פירושו $0$, $1$ או $2$ זכיות.`, String.raw`$P=0.6^5+5\cdot 0.4\cdot 0.6^4+P_5(2)$.`],
      check: { kind: 'numeric', answer: 0.68256, tol: 0.0005, verify: '0.6^5 + nCr(5,1)*0.4*0.6^4 + nCr(5,2)*0.4^2*0.6^3' },
      short: String.raw`$P_5(0)+P_5(1)+P_5(2)=0.07776+0.2592+0.3456=0.68256\approx 0.6826$.`,
      full: [
        String.raw`$P_5(0)=0.6^5=0.07776$.`,
        String.raw`$P_5(1)=5\cdot 0.4\cdot 0.6^4=5\cdot 0.4\cdot 0.1296=0.2592$.`,
        String.raw`$P_5(2)=0.3456$ (סעיף ב).`,
        String.raw`$P=0.07776+0.2592+0.3456=0.68256$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`ידוע שהשחקן זכה לכל היותר פעמיים ב-$5$ הסיבובים. חשבו את ההסתברות שהוא זכה בסיבוב **הראשון**.`,
      hints: [
        String.raw`החיתוך: "זכה בסיבוב הראשון וגם זכה לכל היותר פעמיים בסך הכול". מה צריך לקרות ב-$4$ הסיבובים האחרים?`,
        String.raw`אם זכה בראשון, ב-$4$ הסיבובים הנותרים מותרת לכל היותר זכייה אחת: $0.4\cdot\left[P_4(0)+P_4(1)\right]$.`,
        String.raw`חלקו את הסתברות החיתוך בתוצאת סעיף ג.`,
      ],
      check: { kind: 'numeric', answer: 0.278481013, tol: 0.0005, verify: '0.4 * (0.6^4 + nCr(4,1)*0.4*0.6^3) / (0.6^5 + nCr(5,1)*0.4*0.6^4 + nCr(5,2)*0.4^2*0.6^3)' },
      short: String.raw`$\dfrac{0.4\cdot(0.6^4+4\cdot 0.4\cdot 0.6^3)}{0.68256}=\dfrac{0.19008}{0.68256}=\dfrac{22}{79}\approx 0.2785$.`,
      full: [
        String.raw`התנאי: "לכל היותר $2$ זכיות", $P=0.68256$ (סעיף ג).`,
        String.raw`החיתוך: זכייה בסיבוב הראשון ($0.4$), ולכל היותר זכייה אחת ב-$4$ הסיבובים האחרים: $P_4(0)+P_4(1)=0.6^4+4\cdot 0.4\cdot 0.6^3=0.1296+0.3456=0.4752$.`,
        String.raw`הסיבוב הראשון אינו תלוי באחרים, ולכן הסתברות החיתוך: $0.4\cdot 0.4752=0.19008$.`,
        String.raw`$P=\dfrac{0.19008}{0.68256}=\dfrac{22}{79}\approx 0.2785$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'pbn-11',
  level: 3,
  topicId: T,
  subtopicIds: [BIN, COND],
  intro: String.raw`נציגת מכירות מתקשרת ללקוחות. כל שיחה מסתיימת במכירה בהסתברות $0.25$, ואין תלות בין השיחות. ביום מסוים הנציגה מבצעת $4$ שיחות. ${DEC}`,
  diagram: { kind: 'tree', branches: firstTrials('מכירה', 'אין מכירה', '0.25', '0.75') },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שבדיוק שיחה אחת מתוך ה-$4$ תסתיים במכירה.`,
      hints: [String.raw`נוסחת ברנולי עם $n=4$, $k=1$, $p=0.25$.`],
      check: { kind: 'numeric', answer: 0.421875, tol: 0.0005, verify: 'nCr(4,1) * 0.25 * 0.75^3' },
      short: String.raw`$4\cdot 0.25\cdot 0.75^3=0.421875\approx 0.4219$.`,
      full: [String.raw`$n=4$, $k=1$, $p=0.25$, $1-p=0.75$.`, String.raw`$P_4(1)=4\cdot 0.25\cdot 0.75^3=0.75^3=0.421875$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שלפחות $2$ שיחות מתוך ה-$4$ יסתיימו במכירה.`,
      hints: [String.raw`המשלים של "לפחות $2$" הוא "$0$ או $1$".`, String.raw`$P=1-0.75^4-P_4(1)$.`],
      check: { kind: 'numeric', answer: 0.26171875, tol: 0.0005, verify: '1 - 0.75^4 - nCr(4,1) * 0.25 * 0.75^3' },
      short: String.raw`$1-P_4(0)-P_4(1)=1-0.31640625-0.421875=0.26171875\approx 0.2617$.`,
      full: [
        String.raw`$P_4(0)=0.75^4=0.31640625$.`,
        String.raw`$P_4(1)=0.421875$ (סעיף א).`,
        String.raw`$P=1-0.31640625-0.421875=0.26171875\approx 0.2617$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`בסוף היום דיווחה הנציגה שהייתה לה לפחות מכירה אחת. חשבו את ההסתברות שהייתה לה בדיוק מכירה אחת.`,
      hints: [
        String.raw`התנאי הוא "לפחות מכירה אחת", והסתברותו $1-P_4(0)$.`,
        String.raw`"בדיוק אחת" מוכל ב"לפחות אחת", ולכן החיתוך הוא "בדיוק אחת": $P=\dfrac{P_4(1)}{1-P_4(0)}$.`,
      ],
      check: { kind: 'numeric', answer: 0.617142857, tol: 0.0005, verify: 'nCr(4,1) * 0.25 * 0.75^3 / (1 - 0.75^4)' },
      short: String.raw`$\dfrac{P_4(1)}{1-P_4(0)}=\dfrac{0.421875}{0.68359375}=\dfrac{108}{175}\approx 0.6171$.`,
      full: [
        String.raw`התנאי: "לפחות מכירה אחת", $P=1-0.75^4=0.68359375$.`,
        String.raw`החיתוך: "בדיוק מכירה אחת", $P=0.421875$.`,
        String.raw`$P=\dfrac{0.421875}{0.68359375}=\dfrac{108}{175}\approx 0.6171$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`ביום אחר הנציגה מבצעת $n$ שיחות ($n\ge 2$), באותה הסתברות למכירה. נתון שההסתברות לבדיוק מכירה אחת **שווה** להסתברות לבדיוק שתי מכירות. מצאו את $n$.`,
      hints: [
        String.raw`כתבו את $P_n(1)$ ואת $P_n(2)$ לפי נוסחת ברנולי. זכרו: $\dbinom{n}{1}=n$ ו-$\dbinom{n}{2}=\dfrac{n(n-1)}{2}$.`,
        String.raw`$n\cdot 0.25\cdot 0.75^{n-1}=\dfrac{n(n-1)}{2}\cdot 0.25^2\cdot 0.75^{n-2}$. חלקו את שני האגפים ב-$n\cdot 0.25\cdot 0.75^{n-2}$.`,
      ],
      check: { kind: 'numeric', answer: 7, tol: 0.01, verify: "root('x*0.25*0.75^(x-1) - x*(x-1)/2*0.25^2*0.75^(x-2)', 2, 20)" },
      short: String.raw`אחרי צמצום: $0.75=\dfrac{n-1}{2}\cdot 0.25$, ולכן $n-1=6$ ו-$n=7$.`,
      full: [
        String.raw`$P_n(1)=n\cdot 0.25\cdot 0.75^{n-1}$ ו-$P_n(2)=\dfrac{n(n-1)}{2}\cdot 0.25^2\cdot 0.75^{n-2}$.`,
        String.raw`משווים ומחלקים ב-$n\cdot 0.25\cdot 0.75^{n-2}\ne 0$: $0.75=\dfrac{n-1}{2}\cdot 0.25$.`,
        String.raw`$n-1=\dfrac{2\cdot 0.75}{0.25}=6$, ולכן $n=7$.`,
        String.raw`בדיקה: $P_7(1)=7\cdot 0.25\cdot 0.75^6\approx 0.3115$ ו-$P_7(2)=21\cdot 0.0625\cdot 0.75^5\approx 0.3115$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'pbn-12',
  level: 3,
  topicId: T,
  subtopicIds: [BIN, COND],
  intro: String.raw`במשחק, **סיבוב** הוא $4$ הטלות של מטבע הוגן. סיבוב נקרא "מוצלח" אם התקבל בו "עץ" **לפחות** $3$ פעמים. משחקים $4$ סיבובים (בסך הכול $16$ הטלות). בשרטוט מוצגות ההטלות של סיבוב אחד. ${DEC}`,
  diagram: slots(4, 'הטלה'),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שסיבוב בודד יהיה מוצלח.`,
      hints: [String.raw`בתוך סיבוב: התפלגות בינומית עם $n=4$, $p=0.5$. "לפחות $3$" פירושו $3$ או $4$.`, String.raw`$P=\dbinom{4}{3}\cdot 0.5^4+0.5^4$.`],
      check: { kind: 'numeric', answer: 0.3125, tol: 0.0005, verify: 'nCr(4,3) * 0.5^3 * 0.5 + 0.5^4' },
      short: String.raw`$P_4(3)+P_4(4)=\dfrac{4}{16}+\dfrac{1}{16}=\dfrac{5}{16}=0.3125$.`,
      full: [
        String.raw`$P_4(3)=\dbinom{4}{3}\cdot 0.5^3\cdot 0.5=\dfrac{4}{16}$.`,
        String.raw`$P_4(4)=0.5^4=\dfrac{1}{16}$.`,
        String.raw`$P=\dfrac{5}{16}=0.3125$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שבדיוק $2$ מתוך $4$ הסיבובים יהיו מוצלחים.`,
      hints: [
        String.raw`עכשיו כל סיבוב הוא ניסוי ברנולי אחד: "מוצלח" בהסתברות שמצאתם בסעיף א.`,
        String.raw`נוסחת ברנולי עם $n=4$, $k=2$, $p=\dfrac{5}{16}$.`,
      ],
      check: { kind: 'numeric', answer: 0.276947021, tol: 0.0005, verify: 'nCr(4,2) * (5/16)^2 * (1 - 5/16)^2' },
      short: String.raw`$\dbinom{4}{2}\cdot\left(\dfrac{5}{16}\right)^2\cdot\left(\dfrac{11}{16}\right)^2=\dfrac{18150}{65536}\approx 0.2769$.`,
      full: [
        String.raw`הסיבובים בלתי תלויים, ולכל סיבוב הסתברות $\dfrac{5}{16}$ להיות מוצלח ו-$\dfrac{11}{16}$ לא להיות מוצלח.`,
        String.raw`$P=6\cdot\dfrac{25}{256}\cdot\dfrac{121}{256}=\dfrac{18150}{65536}$.`,
        String.raw`$P\approx 0.2769$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות שלפחות סיבוב אחד מתוך ה-$4$ יהיה מוצלח.`,
      hints: [String.raw`המשלים: אף אחד מ-$4$ הסיבובים אינו מוצלח.`],
      check: { kind: 'numeric', answer: 0.776596069, tol: 0.0005, verify: '1 - (1 - 5/16)^4' },
      short: String.raw`$1-\left(\dfrac{11}{16}\right)^4=1-\dfrac{14641}{65536}\approx 0.7766$.`,
      full: [String.raw`ההסתברות שאף סיבוב אינו מוצלח: $\left(\dfrac{11}{16}\right)^4=\dfrac{14641}{65536}\approx 0.2234$.`, String.raw`$P\approx 1-0.2234=0.7766$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`ידוע שהסיבוב הראשון **לא** היה מוצלח. חשבו את ההסתברות שבדיוק $2$ מתוך $4$ הסיבובים היו מוצלחים.`,
      hints: [
        String.raw`אם הראשון לא מוצלח, שני הסיבובים המוצלחים נמצאים בין $3$ הסיבובים האחרים.`,
        String.raw`הסיבובים בלתי תלויים, ולכן ההסתברות המבוקשת היא $P_3(2)$ עם $p=\dfrac{5}{16}$.`,
      ],
      check: { kind: 'numeric', answer: 0.201416016, tol: 0.0005, verify: '((11/16) * nCr(3,2) * (5/16)^2 * (11/16)) / (11/16)' },
      short: String.raw`$\dfrac{\frac{11}{16}\cdot P_3(2)}{\frac{11}{16}}=3\cdot\left(\dfrac{5}{16}\right)^2\cdot\dfrac{11}{16}=\dfrac{825}{4096}\approx 0.2014$.`,
      full: [
        String.raw`התנאי: "הראשון לא מוצלח", $P=\dfrac{11}{16}$.`,
        String.raw`החיתוך: "הראשון לא מוצלח, ובדיוק $2$ מתוך $3$ האחרים מוצלחים": $\dfrac{11}{16}\cdot\dbinom{3}{2}\left(\dfrac{5}{16}\right)^2\cdot\dfrac{11}{16}$.`,
        String.raw`מחלקים בתנאי: $P=3\cdot\dfrac{25}{256}\cdot\dfrac{11}{16}=\dfrac{825}{4096}\approx 0.2014$.`,
        String.raw`התוצאה קטנה מתוצאת סעיף ב ($0.2769$): הידיעה שהסיבוב הראשון לא היה מוצלח מקטינה את הסיכוי ל-$2$ סיבובים מוצלחים.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מחליפים את המטבע במטבע **לא הוגן**, שבו ההסתברות ל"עץ" בכל הטלה היא $p$. נתון שההסתברות לקבל "עץ" בכל $4$ ההטלות של סיבוב היא $0.0256$. חשבו את ההסתברות שסיבוב בודד יהיה מוצלח עם המטבע החדש.`,
      hints: [
        String.raw`$p^4=0.0256$. מצאו את $p$ (שורש רביעי, או שורש ריבועי פעמיים).`,
        String.raw`עם $p=0.4$: $P=\dbinom{4}{3}\cdot p^3(1-p)+p^4$.`,
      ],
      check: { kind: 'numeric', answer: 0.1792, tol: 0.0005, verify: "nCr(4,3) * root('x^4 - 0.0256', 0, 1)^3 * (1 - root('x^4 - 0.0256', 0, 1)) + 0.0256" },
      short: String.raw`$p=\sqrt[4]{0.0256}=0.4$, ולכן $4\cdot 0.4^3\cdot 0.6+0.4^4=0.1536+0.0256=0.1792$.`,
      full: [
        String.raw`$p^4=0.0256\Rightarrow p^2=0.16\Rightarrow p=0.4$ (כי $p>0$).`,
        String.raw`$P_4(3)=4\cdot 0.4^3\cdot 0.6=4\cdot 0.064\cdot 0.6=0.1536$.`,
        String.raw`$P_4(4)=0.0256$ (נתון).`,
        String.raw`$P=0.1536+0.0256=0.1792$.`,
      ],
    },
  ],
};

export const probBinomial: ExerciseSet = {
  id: 'prob-binomial',
  questionnaire: '35581',
  title: 'התפלגות בינומית',
  topicIds: ['probability'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
