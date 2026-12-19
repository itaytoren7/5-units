import type { Exercise, ExerciseSet, GeoDiagram, Pt, TreeNode } from './types';

/**
 * סט: הסתברות, סט מסכם (שאלון 35581, שאלה 3).
 * שאלות שמשלבות עץ, טבלה, התפלגות בינומית והסתברות מותנית.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * בשרטוט השאלה מופיעים רק הנתונים; העץ המלא או הטבלה המלאה מופיעים בשרטוט הפתרון.
 */

const T = 'probability';
const BASICS = 'probability-basics';
const COND = 'probability-conditional';
const TREES = 'probability-trees';
const BIN = 'probability-binomial';
const DEC = 'דייקו ל-4 ספרות אחרי הנקודה (אפשר להקליד גם שבר).';
const FRACTION = 'אפשר לרשום את התשובה כשבר.';
const TOTAL = 'סה״כ';

/* ---------- diagram helpers ---------- */

/** A tree node: label, probability on the branch leading to it, children, highlight. */
const n = (label: string, p?: string, children?: TreeNode[], highlight?: boolean): TreeNode => ({ label, ...(p ? { p } : {}), ...(children ? { children } : {}), ...(highlight ? { highlight } : {}) });

/**
 * A two-way table drawn as a grid, read right to left: the row titles are in the rightmost column,
 * then one column per entry of `cols`, and the totals column on the left. The last row holds the totals.
 * `cells[r][c]` is the text of row r, column c (the last index in each direction is the total); '' leaves a cell empty.
 */
function table(rows: string[], cols: string[], cells: string[][]): GeoDiagram {
  const CW = 2;
  const CH = 1.1;
  const nc = cols.length + 2;
  const nr = rows.length + 2;
  const width = nc * CW;
  const height = nr * CH;
  const points: Record<string, Pt> = {};
  const segments: Array<[string, string]> = [];
  for (let i = 0; i <= nc; i += 1) {
    points[`v${i}a`] = [i * CW, 0];
    points[`v${i}b`] = [i * CW, height];
    segments.push([`v${i}a`, `v${i}b`]);
  }
  for (let j = 0; j <= nr; j += 1) {
    points[`h${j}a`] = [0, j * CH];
    points[`h${j}b`] = [width, j * CH];
    segments.push([`h${j}a`, `h${j}b`]);
  }
  /** Centre of the cell in table row r (0 = header) and table column c (0 = row titles, on the right). */
  const centre = (r: number, c: number): Pt => [width - (c + 0.5) * CW, height - (r + 0.5) * CH];
  const labels: NonNullable<GeoDiagram['labels']> = [];
  [...cols, TOTAL].forEach((text, c) => labels.push({ at: centre(0, c + 1), text }));
  [...rows, TOTAL].forEach((text, r) => labels.push({ at: centre(r + 1, 0), text }));
  cells.forEach((row, r) =>
    row.forEach((text, c) => {
      if (text !== '') labels.push({ at: centre(r + 1, c + 1), text });
    }),
  );
  return { kind: 'geo', points, segments, labels, hideNames: Object.keys(points) };
}

/** A row of k slots, one per trial. */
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

/* ---------- level 1 ---------- */

const e1: Exercise = {
  id: 'pbx-1',
  level: 1,
  topicId: T,
  subtopicIds: [TREES, BIN],
  intro: String.raw`מנויי מכון כושר מוינו לפי שעת האימון (בוקר או ערב) ולפי השימוש בבריכה. הנתונים, באחוזים מכלל המנויים, רשומים בטבלה שבשרטוט. בוחרים באקראי $4$ מנויים (מספר המנויים גדול מאוד, ולכן אפשר להניח שהבחירות בלתי תלויות).`,
  diagram: table(['בוקר', 'ערב'], ['בריכה', 'בלי בריכה'], [
    ['10%', '25%', '35%'],
    ['20%', '45%', '65%'],
    ['30%', '70%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות ש**בדיוק** אחד מארבעת המנויים שנבחרו משתמש בבריכה. ${DEC}`,
      hints: [
        String.raw`מהי ההסתברות שמנוי אקראי משתמש בבריכה? קראו אותה משורת "סה״כ" בטבלה.`,
        String.raw`$4$ בחירות בלתי תלויות עם $p=0.3$: התפלגות בינומית. נוסחת ברנולי: $P_n(k)=\dbinom{n}{k}p^k(1-p)^{n-k}$.`,
      ],
      check: { kind: 'numeric', answer: 0.4116, tol: 0.0005, verify: 'nCr(4,1) * (0.10 + 0.20) * (0.25 + 0.45)^3' },
      short: String.raw`מהטבלה $p=0.3$, ולכן $P_4(1)=4\cdot 0.3\cdot 0.7^3=0.4116$.`,
      full: [
        String.raw`מהטבלה: ההסתברות שמנוי אקראי משתמש בבריכה היא $p=0.10+0.20=0.3$, וההסתברות שאינו משתמש היא $0.7$.`,
        String.raw`הבחירות בלתי תלויות, ולכן מספר המשתמשים בבריכה מתפלג בינומית עם $n=4$, $p=0.3$.`,
        String.raw`$P_4(1)=\dbinom{4}{1}\cdot 0.3^1\cdot 0.7^3=4\cdot 0.3\cdot 0.343=0.4116$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'pbx-2',
  level: 1,
  topicId: T,
  subtopicIds: [COND, TREES],
  intro: String.raw`תוכנת תרגום מקבלת טקסטים בשתי שפות: $30\%$ מהטקסטים בצרפתית והשאר בספרדית. ההסתברות שבתרגום של טקסט בצרפתית תהיה שגיאה היא $0.1$, וההסתברות שבתרגום של טקסט בספרדית תהיה שגיאה היא $0.2$. בוחרים באקראי טקסט שתורגם.`,
  diagram: {
    kind: 'tree',
    branches: [
      n('צרפתית', '0.3', [n('שגיאה', '0.1'), n('בלי שגיאה')]),
      n('ספרדית', undefined, [n('שגיאה', '0.2'), n('בלי שגיאה')]),
    ],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [
      n('צרפתית', '0.3', [n('שגיאה', '0.1', undefined, true), n('בלי שגיאה', '0.9')]),
      n('ספרדית', '0.7', [n('שגיאה', '0.2', undefined, true), n('בלי שגיאה', '0.8')]),
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`ידוע שבתרגום של הטקסט שנבחר יש שגיאה. חשבו את ההסתברות שהטקסט בצרפתית. ${FRACTION}`,
      hints: [
        String.raw`אילו מסלולים בעץ מסתיימים ב"שגיאה"? חשבו את ההסתברות של כל אחד מהם.`,
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}$: במונה המסלול "צרפתית ושגיאה", במכנה סכום שני מסלולי ה"שגיאה".`,
      ],
      check: { kind: 'numeric', answer: 0.176470588, verify: '0.3*0.1 / (0.3*0.1 + (1-0.3)*0.2)' },
      short: String.raw`$\dfrac{0.3\cdot 0.1}{0.3\cdot 0.1+0.7\cdot 0.2}=\dfrac{0.03}{0.17}=\dfrac{3}{17}\approx 0.1765$.`,
      full: [
        String.raw`ההסתברות שהטקסט בספרדית: $1-0.3=0.7$.`,
        String.raw`מסלול "צרפתית ושגיאה": $0.3\cdot 0.1=0.03$. מסלול "ספרדית ושגיאה": $0.7\cdot 0.2=0.14$.`,
        String.raw`ההסתברות לשגיאה: $0.03+0.14=0.17$.`,
        String.raw`ההסתברות המותנית: $\dfrac{0.03}{0.17}=\dfrac{3}{17}\approx 0.1765$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'pbx-3',
  level: 1,
  topicId: T,
  subtopicIds: [COND, TREES],
  intro: String.raw`במסעדה $60\%$ מהסועדים מזמינים קינוח ו-$35\%$ מהסועדים מזמינים קפה. נתון שהמאורעות "הסועד מזמין קינוח" ו"הסועד מזמין קפה" הם **בלתי תלויים**. הנתונים רשומים בטבלה שבשרטוט. בוחרים באקראי סועד.`,
  diagram: table(['קינוח', 'בלי קינוח'], ['קפה', 'בלי קפה'], [
    ['', '?', '60%'],
    ['', '', ''],
    ['35%', '', '100%'],
  ]),
  solutionDiagram: table(['קינוח', 'בלי קינוח'], ['קפה', 'בלי קפה'], [
    ['21%', '39%', '60%'],
    ['14%', '26%', '40%'],
    ['35%', '65%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהסועד שנבחר מזמין קינוח ואינו מזמין קפה (המשבצת המסומנת ב-"?").`,
      hints: [
        String.raw`כאשר $A$ ו-$B$ בלתי תלויים מתקיים $P(A\cap B)=P(A)\cdot P(B)$. כך אפשר למלא משבצת פנימית בטבלה.`,
        String.raw`מצאו את ההסתברות ל"קינוח וגם קפה", והחסירו אותה מההסתברות ל"קינוח".`,
      ],
      check: { kind: 'numeric', answer: 0.39, verify: '0.60 - 0.60*0.35' },
      short: String.raw`אי-תלות: $P(\text{both})=0.6\cdot 0.35=0.21$, ולכן המשבצת היא $0.6-0.21=0.39$.`,
      full: [
        String.raw`נסמן: $A$ "מזמין קינוח", $B$ "מזמין קפה". $P(A)=0.6$, $P(B)=0.35$.`,
        String.raw`המאורעות בלתי תלויים, ולכן $P(A\cap B)=0.6\cdot 0.35=0.21$.`,
        String.raw`שורת "קינוח": $P(A\cap\overline{B})=P(A)-P(A\cap B)=0.6-0.21=0.39$.`,
        String.raw`דרך נוספת: אם $A$ ו-$B$ בלתי תלויים, גם $A$ ו-$\overline{B}$ בלתי תלויים, ולכן $0.6\cdot 0.65=0.39$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'pbx-4',
  level: 1,
  topicId: T,
  subtopicIds: [TREES, BASICS],
  intro: String.raw`נועה ניגשת למבחן מעשי. בכל ניסיון ההסתברות שתעבור היא $0.2$, בלי תלות בניסיונות הקודמים. היא ניגשת שוב ושוב עד שהיא עוברת, ולכל היותר $3$ פעמים.`,
  diagram: {
    kind: 'tree',
    branches: [
      n('עברה', '0.2'),
      n('נכשלה', undefined, [n('עברה', '0.2'), n('נכשלה', undefined, [n('עברה', '0.2'), n('נכשלה')])]),
    ],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [
      n('עברה', '0.2'),
      n('נכשלה', '0.8', [n('עברה', '0.2'), n('נכשלה', '0.8', [n('עברה', '0.2', undefined, true), n('נכשלה', '0.8')], true)], true),
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שנועה תעבור את המבחן **בדיוק בניסיון השלישי**.`,
      hints: [
        String.raw`מה צריך לקרות בניסיון הראשון ובניסיון השני כדי שיהיה ניסיון שלישי?`,
        String.raw`זהו מסלול אחד בעץ: נכשלה, נכשלה, עברה. כופלים את ההסתברויות לאורך המסלול.`,
      ],
      check: { kind: 'numeric', answer: 0.128, verify: '(1-0.2)^2 * 0.2' },
      short: String.raw`מסלול אחד: נכשלה, נכשלה, עברה: $0.8\cdot 0.8\cdot 0.2=0.128$.`,
      full: [
        String.raw`ההסתברות להיכשל בניסיון בודד: $1-0.2=0.8$.`,
        String.raw`כדי לעבור בדיוק בניסיון השלישי צריך להיכשל בשני הראשונים ולעבור בשלישי.`,
        String.raw`הניסיונות בלתי תלויים, ולכן $P=0.8\cdot 0.8\cdot 0.2=0.128$.`,
        String.raw`שימו לב: זו אינה נוסחת ברנולי, כי הסדר קבוע (אין מקדם בינומי).`,
      ],
    },
  ],
};

/* ---------- level 2 ---------- */

const e5: Exercise = {
  id: 'pbx-5',
  level: 2,
  topicId: T,
  subtopicIds: [TREES, COND, BIN],
  intro: String.raw`קוראי ספרייה עירונית מוינו לפי גיל (מבוגרים או צעירים) ולפי סוג הספרים שהם קוראים (דיגיטלי או מודפס; כל קורא קורא סוג אחד בלבד). $55\%$ מהקוראים הם מבוגרים, $35\%$ מכלל הקוראים הם מבוגרים שקוראים ספרים דיגיטליים, ו-$50\%$ מכלל הקוראים קוראים ספרים דיגיטליים. בוחרים באקראי קורא.`,
  diagram: table(['מבוגרים', 'צעירים'], ['דיגיטלי', 'מודפס'], [
    ['35%', '', '55%'],
    ['', '', ''],
    ['50%', '', '100%'],
  ]),
  solutionDiagram: table(['מבוגרים', 'צעירים'], ['דיגיטלי', 'מודפס'], [
    ['35%', '20%', '55%'],
    ['15%', '30%', '45%'],
    ['50%', '50%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהקורא שנבחר הוא צעיר שקורא ספרים מודפסים.`,
      hints: [
        String.raw`השלימו את הטבלה: בכל שורה ובכל עמודה סכום המשבצות הפנימיות שווה ל"סה״כ".`,
        String.raw`מצאו קודם את אחוז הצעירים ($100\%-55\%$) ואת אחוז הצעירים שקוראים דיגיטלי ($50\%-35\%$).`,
      ],
      check: { kind: 'numeric', answer: 0.3, verify: '(1 - 0.55) - (0.50 - 0.35)' },
      short: String.raw`צעירים $45\%$, צעירים דיגיטלי $15\%$, ולכן צעירים מודפס $45\%-15\%=30\%$.`,
      full: [
        String.raw`צעירים: $100\%-55\%=45\%$.`,
        String.raw`צעירים שקוראים דיגיטלי: $50\%-35\%=15\%$.`,
        String.raw`צעירים שקוראים מודפס: $45\%-15\%=30\%$, כלומר $P=0.3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`ידוע שהקורא שנבחר קורא ספרים מודפסים. חשבו את ההסתברות שהוא מבוגר.`,
      hints: [
        String.raw`המידע "קורא מודפס" מצמצם את מרחב המדגם לעמודת "מודפס".`,
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}$: מבוגרים שקוראים מודפס חלקי כל קוראי המודפס.`,
      ],
      check: { kind: 'numeric', answer: 0.4, verify: '(0.55 - 0.35) / (1 - 0.50)' },
      short: String.raw`$\dfrac{0.55-0.35}{1-0.5}=\dfrac{0.20}{0.50}=0.4$.`,
      full: [
        String.raw`מבוגרים שקוראים מודפס: $55\%-35\%=20\%$.`,
        String.raw`קוראי מודפס: $100\%-50\%=50\%$.`,
        String.raw`$P=\dfrac{0.20}{0.50}=0.4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`בוחרים באקראי $3$ קוראים (הבחירות בלתי תלויות). חשבו את ההסתברות ש**לפחות** אחד מהם הוא צעיר שקורא ספרים מודפסים.`,
      hints: [
        String.raw`עברו למאורע המשלים: אף אחד משלושת הקוראים אינו צעיר שקורא מודפס.`,
        String.raw`לפי סעיף א', ההסתברות שקורא בודד אינו כזה היא $1-0.3=0.7$. העלו בחזקת $3$.`,
      ],
      check: { kind: 'numeric', answer: 0.657, verify: '1 - (1 - ((1 - 0.55) - (0.50 - 0.35)))^3' },
      short: String.raw`משלים: $1-0.7^3=1-0.343=0.657$.`,
      full: [
        String.raw`לפי סעיף א', $p=0.3$ ולכן ההסתברות שקורא בודד אינו צעיר שקורא מודפס היא $0.7$.`,
        String.raw`ההסתברות שאף אחד מהשלושה אינו כזה: $0.7^3=0.343$.`,
        String.raw`$P=1-0.343=0.657$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'pbx-6',
  level: 2,
  topicId: T,
  subtopicIds: [TREES, COND, BIN],
  intro: String.raw`במפעל כל מוצר עובר בדיקה. ההסתברות שמוצר יעבור את הבדיקה הראשונה היא $0.8$. מוצר שנכשל בבדיקה הראשונה מתוקן ונבדק שוב, וההסתברות שיעבור את הבדיקה השנייה היא $0.6$. מוצר **מאושר** אם עבר את הבדיקה הראשונה או את השנייה; מוצר שנכשל בשתיהן נפסל.`,
  diagram: {
    kind: 'tree',
    branches: [
      n('עבר בדיקה 1', '0.8'),
      n('נכשל בבדיקה 1', undefined, [n('עבר בדיקה 2', '0.6'), n('נכשל בבדיקה 2')]),
    ],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [
      n('עבר בדיקה 1', '0.8', undefined, true),
      n('נכשל בבדיקה 1', '0.2', [n('עבר בדיקה 2', '0.6', undefined, true), n('נכשל בבדיקה 2', '0.4')]),
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שמוצר אקראי מאושר.`,
      hints: [
        String.raw`יש שני מסלולים שמסתיימים באישור: "עבר בבדיקה הראשונה" ו"נכשל בראשונה ועבר בשנייה".`,
        String.raw`אפשר גם דרך המשלים: מוצר נפסל רק אם נכשל בשתי הבדיקות.`,
      ],
      check: { kind: 'numeric', answer: 0.92, verify: '0.8 + (1-0.8)*0.6' },
      short: String.raw`$0.8+0.2\cdot 0.6=0.92$ (או $1-0.2\cdot 0.4$).`,
      full: [
        String.raw`ההסתברות להיכשל בבדיקה הראשונה: $1-0.8=0.2$.`,
        String.raw`מסלול "נכשל ואז עבר": $0.2\cdot 0.6=0.12$.`,
        String.raw`$P=0.8+0.12=0.92$.`,
        String.raw`בדיקה דרך המשלים: $1-0.2\cdot 0.4=1-0.08=0.92$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נבחר מוצר מאושר. חשבו את ההסתברות שהוא עבר כבר את הבדיקה הראשונה. ${FRACTION}`,
      hints: [
        String.raw`זו הסתברות מותנית: התנאי הוא "המוצר מאושר".`,
        String.raw`מוצר שעבר את הבדיקה הראשונה הוא בוודאי מאושר, ולכן החיתוך הוא המאורע "עבר בבדיקה הראשונה".`,
      ],
      check: { kind: 'numeric', answer: 0.869565217, verify: '0.8 / (0.8 + (1-0.8)*0.6)' },
      short: String.raw`$\dfrac{0.8}{0.92}=\dfrac{20}{23}\approx 0.8696$.`,
      full: [
        String.raw`$P(\text{I}/\text{OK})=\dfrac{P(\text{I}\cap\text{OK})}{P(\text{OK})}$, כאשר $\text{I}$ הוא "עבר בבדיקה הראשונה" ו-$\text{OK}$ הוא "מאושר".`,
        String.raw`כל מוצר שעבר את הבדיקה הראשונה מאושר, ולכן המונה הוא $0.8$.`,
        String.raw`$P=\dfrac{0.8}{0.92}=\dfrac{20}{23}\approx 0.8696$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`בוחרים באקראי $5$ מוצרים (בלי תלות ביניהם). חשבו את ההסתברות ש**לפחות** $4$ מהם מאושרים. ${DEC}`,
      hints: [
        String.raw`מספר המוצרים המאושרים מתפלג בינומית עם $n=5$ ו-$p$ מסעיף א'.`,
        String.raw`"לפחות $4$" פירושו בדיוק $4$ או בדיוק $5$: $P_5(4)+P_5(5)$.`,
      ],
      check: { kind: 'numeric', answer: 0.945638707, tol: 0.0005, verify: 'nCr(5,4) * (0.8 + 0.2*0.6)^4 * (1 - (0.8 + 0.2*0.6)) + (0.8 + 0.2*0.6)^5' },
      short: String.raw`$5\cdot 0.92^4\cdot 0.08+0.92^5\approx 0.2866+0.6591=0.9456$.`,
      full: [
        String.raw`$n=5$, $p=0.92$, $1-p=0.08$.`,
        String.raw`$P_5(4)=\dbinom{5}{4}\cdot 0.92^4\cdot 0.08=5\cdot 0.71639\cdot 0.08\approx 0.28656$.`,
        String.raw`$P_5(5)=0.92^5\approx 0.65908$.`,
        String.raw`$P\approx 0.28656+0.65908=0.9456$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'pbx-7',
  level: 2,
  topicId: T,
  subtopicIds: [BIN, COND, BASICS],
  intro: String.raw`בלוח בקרה $3$ נורות. בכל הפעלה כל נורה דולקת בהסתברות $0.5$ או כבויה בהסתברות $0.5$, בלי תלות בנורות האחרות. מגדירים שני מאורעות:

$A$: יש בלוח גם נורה דולקת וגם נורה כבויה.

$B$: לכל היותר נורה אחת כבויה.`,
  diagram: slots(3, 'נורה'),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $P(A)$.`,
      hints: [
        String.raw`מהו המאורע המשלים של $A$?`,
        String.raw`המשלים: כל הנורות דולקות או כל הנורות כבויות. לכל אחת מהאפשרויות הסתברות $0.5^3$.`,
      ],
      check: { kind: 'numeric', answer: 0.75, verify: '1 - 2 * 0.5^3' },
      short: String.raw`משלים: $1-2\cdot 0.5^3=1-\dfrac{2}{8}=\dfrac{3}{4}$.`,
      full: [
        String.raw`$\overline{A}$: שלוש הנורות באותו מצב (כולן דולקות או כולן כבויות).`,
        String.raw`$P(\overline{A})=0.5^3+0.5^3=\dfrac{2}{8}=\dfrac14$.`,
        String.raw`$P(A)=1-\dfrac14=\dfrac34$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $P(A\cap B)$.`,
      hints: [
        String.raw`תארו במילים את החיתוך: יש נורה דולקת ויש נורה כבויה, וגם לכל היותר אחת כבויה.`,
        String.raw`החיתוך הוא "בדיוק נורה אחת כבויה". השתמשו בנוסחת ברנולי עם $n=3$, $k=1$, $p=0.5$.`,
      ],
      check: { kind: 'numeric', answer: 0.375, verify: 'nCr(3,1) * 0.5 * 0.5^2' },
      short: String.raw`$A\cap B$ הוא "בדיוק נורה אחת כבויה": $\dbinom{3}{1}\cdot 0.5^3=\dfrac38$.`,
      full: [
        String.raw`$B$ כולל שני מקרים: אין נורה כבויה, או בדיוק נורה אחת כבויה.`,
        String.raw`במקרה "אין נורה כבויה" כל הנורות דולקות, ולכן $A$ אינו מתקיים. במקרה "בדיוק אחת כבויה" $A$ מתקיים.`,
        String.raw`לכן $A\cap B$ הוא "בדיוק נורה אחת כבויה": $P=\dbinom{3}{1}\cdot 0.5^1\cdot 0.5^2=\dfrac38=0.375$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`האם המאורעות $A$ ו-$B$ תלויים?`,
      hints: [
        String.raw`חשבו את $P(B)$ ובדקו אם $P(A\cap B)=P(A)\cdot P(B)$.`,
        String.raw`$P(B)=P_3(0)+P_3(1)$, כאשר סופרים נורות כבויות.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`בלתי תלויים, כי $P(A\cap B)=P(A)\cdot P(B)$`,
          String.raw`תלויים, כי $P(A\cap B)\neq P(A)\cdot P(B)$`,
          String.raw`תלויים, כי $P(A\cap B)\neq 0$`,
          String.raw`בלתי תלויים, כי $P(A)+P(B)>1$`,
        ],
        correct: 0,
      },
      short: String.raw`$P(B)=\dfrac18+\dfrac38=\dfrac12$, ו-$\dfrac34\cdot\dfrac12=\dfrac38=P(A\cap B)$: בלתי תלויים.`,
      full: [
        String.raw`$P(B)=P_3(0)+P_3(1)=0.5^3+3\cdot 0.5^3=\dfrac18+\dfrac38=\dfrac12$.`,
        String.raw`$P(A)\cdot P(B)=\dfrac34\cdot\dfrac12=\dfrac38$.`,
        String.raw`לפי סעיף ב', $P(A\cap B)=\dfrac38$. המכפלה שווה להסתברות החיתוך, ולכן המאורעות בלתי תלויים.`,
        String.raw`שימו לב: חיתוך לא ריק ($P(A\cap B)\neq 0$) פירושו שהמאורעות אינם זרים; זה לא קובע אם הם תלויים.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'pbx-8',
  level: 2,
  topicId: T,
  subtopicIds: [TREES, COND],
  intro: String.raw`בשכבה $40$ תלמידים. הטבלה שבשרטוט מציגה את מספר התלמידים לפי מין ולפי ההשתתפות בטיול השנתי.`,
  diagram: table(['בנות', 'בנים'], ['בטיול', 'לא בטיול'], [
    ['16', '8', '24'],
    ['9', '7', '16'],
    ['25', '15', '40'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`בוחרים באקראי תלמיד מהשכבה, וידוע שהוא משתתף בטיול. חשבו את ההסתברות שנבחרה בת.`,
      hints: [
        String.raw`מרחב המדגם מצטמצם לעמודת "בטיול".`,
        String.raw`מספר הבנות בטיול חלקי מספר כל המשתתפים בטיול.`,
      ],
      check: { kind: 'numeric', answer: 0.64, verify: '16 / (16 + 9)' },
      short: String.raw`$\dfrac{16}{25}=0.64$.`,
      full: [
        String.raw`בטיול משתתפים $16+9=25$ תלמידים, מהם $16$ בנות.`,
        String.raw`$P=\dfrac{16}{25}=0.64$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`בוחרים באקראי $2$ תלמידים מהשכבה, זה אחר זה **ללא החזרה**. חשבו את ההסתברות ששניהם משתתפים בטיול. ${FRACTION}`,
      hints: [
        String.raw`אחרי שנבחר תלמיד אחד שמשתתף בטיול, כמה תלמידים נשארו בשכבה וכמה מהם משתתפים בטיול?`,
        String.raw`מסלול בעץ דו-שלבי ללא החזרה: $\dfrac{25}{40}\cdot\dfrac{24}{39}$.`,
      ],
      check: { kind: 'numeric', answer: 0.384615385, verify: '(16+9)/40 * (16+9-1)/39' },
      short: String.raw`$\dfrac{25}{40}\cdot\dfrac{24}{39}=\dfrac{5}{13}\approx 0.3846$.`,
      full: [
        String.raw`בחירה ראשונה: $\dfrac{25}{40}$.`,
        String.raw`אם הראשון משתתף בטיול, נשארו $39$ תלמידים ומהם $24$ משתתפים: $\dfrac{24}{39}$.`,
        String.raw`$P=\dfrac{25}{40}\cdot\dfrac{24}{39}=\dfrac{600}{1560}=\dfrac{5}{13}\approx 0.3846$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`בוחרים באקראי $2$ תלמידים מהשכבה, זה אחר זה ללא החזרה. חשבו את ההסתברות ש**לפחות** אחד מהם הוא בן שאינו משתתף בטיול. ${FRACTION}`,
      hints: [
        String.raw`עברו למאורע המשלים: אף אחד משני התלמידים אינו בן שלא משתתף בטיול.`,
        String.raw`יש $40-7=33$ תלמידים שאינם "בן שלא בטיול". המשלים: $\dfrac{33}{40}\cdot\dfrac{32}{39}$.`,
      ],
      check: { kind: 'numeric', answer: 0.323076923, verify: '1 - (40-7)/40 * (40-7-1)/39' },
      short: String.raw`$1-\dfrac{33}{40}\cdot\dfrac{32}{39}=1-\dfrac{44}{65}=\dfrac{21}{65}\approx 0.3231$.`,
      full: [
        String.raw`בנים שאינם בטיול: $7$. שאר התלמידים: $40-7=33$.`,
        String.raw`המשלים, "שני הנבחרים מתוך ה-$33$": $\dfrac{33}{40}\cdot\dfrac{32}{39}=\dfrac{1056}{1560}=\dfrac{44}{65}$.`,
        String.raw`$P=1-\dfrac{44}{65}=\dfrac{21}{65}\approx 0.3231$.`,
        String.raw`הבחירה היא ללא החזרה, ולכן הבחירות תלויות ואי אפשר להשתמש כאן בנוסחת ברנולי.`,
      ],
    },
  ],
};

/* ---------- level 3 ---------- */

const e9: Exercise = {
  id: 'pbx-9',
  level: 3,
  topicId: T,
  subtopicIds: [TREES, COND, BIN],
  intro: String.raw`במוקד שירות $40\%$ מהפניות מנותבות לבוט, והשאר לנציג אנושי. ההסתברות שהבוט יפתור פנייה היא $p$, וההסתברות שנציג אנושי יפתור פנייה היא $2p$. נתון שההסתברות שפנייה אקראית נפתרת היא $0.64$.`,
  diagram: {
    kind: 'tree',
    branches: [
      n('בוט', '0.4', [n('נפתרה', 'p'), n('לא נפתרה')]),
      n('נציג', undefined, [n('נפתרה', '2p'), n('לא נפתרה')]),
    ],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [
      n('בוט', '0.4', [n('נפתרה', '0.4', undefined, true), n('לא נפתרה', '0.6')]),
      n('נציג', '0.6', [n('נפתרה', '0.8', undefined, true), n('לא נפתרה', '0.2')]),
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $p$.`,
      hints: [
        String.raw`בטאו באמצעות $p$ את ההסתברות של כל אחד משני המסלולים שמסתיימים ב"נפתרה".`,
        String.raw`$0.4\cdot p+0.6\cdot 2p=0.64$.`,
      ],
      check: { kind: 'numeric', answer: 0.4, verify: "root('0.4*x + (1-0.4)*2*x - 0.64', 0, 0.5)" },
      short: String.raw`$0.4p+1.2p=0.64\Rightarrow 1.6p=0.64\Rightarrow p=0.4$.`,
      full: [
        String.raw`ההסתברות שפנייה מנותבת לנציג: $1-0.4=0.6$.`,
        String.raw`מסלול "בוט ונפתרה": $0.4p$. מסלול "נציג ונפתרה": $0.6\cdot 2p=1.2p$.`,
        String.raw`$0.4p+1.2p=0.64\Rightarrow 1.6p=0.64\Rightarrow p=0.4$.`,
        String.raw`כלומר הבוט פותר בהסתברות $0.4$ והנציג בהסתברות $0.8$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נבחרה פנייה שנפתרה. חשבו את ההסתברות שהיא נותבה לבוט.`,
      hints: [
        String.raw`הסתברות מותנית: התנאי הוא "נפתרה", והסתברותו נתונה.`,
        String.raw`$\dfrac{P(\text{bot}\cap\text{solved})}{P(\text{solved})}=\dfrac{0.4\cdot p}{0.64}$.`,
      ],
      check: { kind: 'numeric', answer: 0.25, verify: '0.4 * (0.64 / (0.4 + 0.6*2)) / 0.64' },
      short: String.raw`$\dfrac{0.4\cdot 0.4}{0.64}=\dfrac{0.16}{0.64}=0.25$.`,
      full: [
        String.raw`מסלול "בוט ונפתרה": $0.4\cdot 0.4=0.16$.`,
        String.raw`$P=\dfrac{0.16}{0.64}=0.25$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נבחרה פנייה ש**לא** נפתרה. חשבו את ההסתברות שהיא נותבה לנציג אנושי. ${FRACTION}`,
      hints: [
        String.raw`ההסתברות שפנייה לא נפתרת היא $1-0.64$.`,
        String.raw`מסלול "נציג ולא נפתרה": $0.6\cdot(1-2p)$. חלקו בהסתברות של "לא נפתרה".`,
      ],
      check: { kind: 'numeric', answer: 0.333333333, verify: '0.6 * (1 - 2 * 0.64 / (0.4 + 0.6*2)) / (1 - 0.64)' },
      short: String.raw`$\dfrac{0.6\cdot 0.2}{0.36}=\dfrac{0.12}{0.36}=\dfrac13$.`,
      full: [
        String.raw`ההסתברות שנציג לא פותר פנייה: $1-0.8=0.2$. מסלול "נציג ולא נפתרה": $0.6\cdot 0.2=0.12$.`,
        String.raw`ההסתברות שפנייה לא נפתרת: $1-0.64=0.36$ (בדיקה: $0.4\cdot 0.6+0.12=0.36$).`,
        String.raw`$P=\dfrac{0.12}{0.36}=\dfrac13$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`בוחרים באקראי $5$ פניות (בלי תלות ביניהן). חשבו את ההסתברות ש**בדיוק** $4$ מהן נפתרו. ${DEC}`,
      hints: [
        String.raw`מהי הסתברות ה"הצלחה" בניסוי בודד? היא נתונה בשאלה.`,
        String.raw`נוסחת ברנולי עם $n=5$, $k=4$ והסתברות הצלחה $0.64$.`,
      ],
      check: { kind: 'numeric', answer: 0.301989888, tol: 0.0005, verify: 'nCr(5,4) * 0.64^4 * (1-0.64)' },
      short: String.raw`$5\cdot 0.64^4\cdot 0.36\approx 0.3020$.`,
      full: [
        String.raw`ה"הצלחה" היא "הפנייה נפתרה", בהסתברות $0.64$; כישלון בהסתברות $0.36$.`,
        String.raw`$P_5(4)=\dbinom{5}{4}\cdot 0.64^4\cdot 0.36=5\cdot 0.16777\cdot 0.36\approx 0.3020$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`נבחרו באקראי $5$ פניות, וידוע ש**לפחות** $4$ מהן נפתרו. חשבו את ההסתברות שכל $5$ הפניות נפתרו. ${DEC}`,
      hints: [
        String.raw`המאורע "כל $5$ נפתרו" מוכל במאורע "לפחות $4$ נפתרו", ולכן החיתוך הוא "כל $5$ נפתרו".`,
        String.raw`$P=\dfrac{P_5(5)}{P_5(4)+P_5(5)}$.`,
      ],
      check: { kind: 'numeric', answer: 0.262295082, tol: 0.0005, verify: '0.64^5 / (nCr(5,4) * 0.64^4 * (1-0.64) + 0.64^5)' },
      short: String.raw`$\dfrac{0.64^5}{5\cdot 0.64^4\cdot 0.36+0.64^5}=\dfrac{0.64}{1.8+0.64}=\dfrac{16}{61}\approx 0.2623$.`,
      full: [
        String.raw`$P_5(5)=0.64^5\approx 0.10737$.`,
        String.raw`$P(\text{at least }4)=P_5(4)+P_5(5)\approx 0.30199+0.10737=0.40936$.`,
        String.raw`$P=\dfrac{0.10737}{0.40936}\approx 0.2623$.`,
        String.raw`דרך מדויקת: מצמצמים ב-$0.64^4$ ומקבלים $\dfrac{0.64}{5\cdot 0.36+0.64}=\dfrac{0.64}{2.44}=\dfrac{16}{61}$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'pbx-10',
  level: 3,
  topicId: T,
  subtopicIds: [TREES, COND, BIN],
  intro: String.raw`בחברה גדולה מגדירים לגבי עובד אקראי שני מאורעות: $A$ "העובד מגיע לעבודה ברכבת", $B$ "העובד עובד מהבית יום בשבוע". נתון: $P(A)=0.55$, $P(B)=0.4$. מסמנים $P(A\cap B)=x$ (ראו טבלה).

נתון גם: ההסתברות שעובד מגיע ברכבת, אם ידוע שהוא עובד מהבית יום בשבוע, גדולה פי $2$ מההסתברות שעובד אינו מגיע ברכבת וגם אינו עובד מהבית.`,
  diagram: table(['רכבת', 'לא רכבת'], ['מהבית', 'לא מהבית'], [
    ['x', '', '0.55'],
    ['', '', ''],
    ['0.4', '', '1'],
  ]),
  solutionDiagram: table(['רכבת', 'לא רכבת'], ['מהבית', 'לא מהבית'], [
    ['0.2', '0.35', '0.55'],
    ['0.2', '0.25', '0.45'],
    ['0.4', '0.6', '1'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $x$.`,
      hints: [
        String.raw`השלימו את הטבלה באמצעות $x$: מה רשום במשבצת "לא רכבת, לא מהבית"?`,
        String.raw`$P(\overline{A}\cap\overline{B})=0.45-(0.4-x)=0.05+x$, ו-$P(A/B)=\dfrac{x}{0.4}$.`,
        String.raw`פתרו את המשוואה $\dfrac{x}{0.4}=2(0.05+x)$.`,
      ],
      check: { kind: 'numeric', answer: 0.2, verify: "root('x/0.4 - 2*((1-0.55) - (0.4 - x))', 0, 0.4)" },
      short: String.raw`$\dfrac{x}{0.4}=2(0.05+x)\Rightarrow 2.5x=0.1+2x\Rightarrow x=0.2$.`,
      full: [
        String.raw`עמודת "מהבית": $P(\overline{A}\cap B)=0.4-x$.`,
        String.raw`שורת "לא רכבת": $P(\overline{A})=0.45$, ולכן $P(\overline{A}\cap\overline{B})=0.45-(0.4-x)=0.05+x$.`,
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{x}{0.4}=2.5x$.`,
        String.raw`לפי הנתון: $2.5x=2(0.05+x)\Rightarrow 2.5x=0.1+2x\Rightarrow 0.5x=0.1\Rightarrow x=0.2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נבחר עובד שמגיע ברכבת. חשבו את ההסתברות שהוא עובד מהבית יום בשבוע. ${FRACTION}`,
      hints: [
        String.raw`עכשיו התנאי הוא $A$, ולא $B$: מחלקים בסה״כ של שורת "רכבת".`,
        String.raw`$P(B/A)=\dfrac{P(A\cap B)}{P(A)}$.`,
      ],
      check: { kind: 'numeric', answer: 0.363636364, verify: "root('x/0.4 - 2*((1-0.55) - (0.4 - x))', 0, 0.4) / 0.55" },
      short: String.raw`$P(B/A)=\dfrac{0.2}{0.55}=\dfrac{4}{11}\approx 0.3636$.`,
      full: [
        String.raw`$P(B/A)=\dfrac{P(A\cap B)}{P(A)}=\dfrac{0.2}{0.55}$.`,
        String.raw`$=\dfrac{20}{55}=\dfrac{4}{11}\approx 0.3636$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`האם המאורעות $A$ ו-$B$ תלויים?`,
      hints: [
        String.raw`השוו בין $P(A/B)$ לבין $P(A)$, או בין $P(A\cap B)$ לבין $P(A)\cdot P(B)$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`תלויים, כי $P(A\cap B)\neq P(A)\cdot P(B)$`,
          String.raw`בלתי תלויים, כי $P(A\cap B)=P(\overline{A}\cap B)$`,
          String.raw`בלתי תלויים, כי $P(A\cap B)=P(A)\cdot P(B)$`,
          String.raw`תלויים, כי $P(A)\neq P(B)$`,
        ],
        correct: 0,
      },
      short: String.raw`$P(A)\cdot P(B)=0.55\cdot 0.4=0.22\neq 0.2$: המאורעות תלויים.`,
      full: [
        String.raw`$P(A)\cdot P(B)=0.55\cdot 0.4=0.22$.`,
        String.raw`$P(A\cap B)=0.2\neq 0.22$, ולכן המאורעות תלויים.`,
        String.raw`דרך נוספת: $P(A/B)=\dfrac{0.2}{0.4}=0.5\neq P(A)=0.55$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`נבחר עובד שמקיים **לפחות** אחד משני המאורעות. חשבו את ההסתברות שהוא מקיים את שניהם. ${FRACTION}`,
      hints: [
        String.raw`התנאי הוא $A\cup B$. חשבו את $P(A\cup B)$ מהטבלה (או דרך המשלים).`,
        String.raw`$A\cap B$ מוכל ב-$A\cup B$, ולכן $P=\dfrac{P(A\cap B)}{P(A\cup B)}$.`,
      ],
      check: { kind: 'numeric', answer: 0.266666667, verify: "root('x/0.4 - 2*((1-0.55) - (0.4 - x))', 0, 0.4) / (0.55 + 0.4 - root('x/0.4 - 2*((1-0.55) - (0.4 - x))', 0, 0.4))" },
      short: String.raw`$P(A\cup B)=0.55+0.4-0.2=0.75$, ולכן $\dfrac{0.2}{0.75}=\dfrac{4}{15}\approx 0.2667$.`,
      full: [
        String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)=0.55+0.4-0.2=0.75$ (או $1-0.25$).`,
        String.raw`החיתוך של $A\cap B$ עם $A\cup B$ הוא $A\cap B$.`,
        String.raw`$P=\dfrac{0.2}{0.75}=\dfrac{4}{15}\approx 0.2667$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`בוחרים באקראי $4$ עובדים (הבחירות בלתי תלויות). חשבו את ההסתברות ש**לפחות** $2$ מהם אינם מגיעים ברכבת וגם אינם עובדים מהבית. ${DEC}`,
      hints: [
        String.raw`הסתברות ה"הצלחה" היא $P(\overline{A}\cap\overline{B})=0.05+x$.`,
        String.raw`"לפחות $2$" דרך המשלים: $1-P_4(0)-P_4(1)$, עם $p=0.25$.`,
      ],
      check: { kind: 'numeric', answer: 0.26171875, tol: 0.0005, verify: '1 - (1-0.25)^4 - nCr(4,1) * 0.25 * (1-0.25)^3' },
      short: String.raw`$p=0.25$: $1-0.75^4-4\cdot 0.25\cdot 0.75^3=1-0.3164-0.4219\approx 0.2617$.`,
      full: [
        String.raw`$p=P(\overline{A}\cap\overline{B})=0.05+0.2=0.25$, $1-p=0.75$, $n=4$.`,
        String.raw`$P_4(0)=0.75^4\approx 0.31641$.`,
        String.raw`$P_4(1)=4\cdot 0.25\cdot 0.75^3\approx 0.42188$.`,
        String.raw`$P=1-0.31641-0.42188\approx 0.2617$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'pbx-11',
  level: 3,
  topicId: T,
  subtopicIds: [BIN, TREES, COND],
  intro: String.raw`בשלב המיון של חידון טלוויזיוני כל מועמד נשאל $3$ שאלות. מועמד עונה נכון על כל שאלה בהסתברות $0.7$, בלי תלות בשאלות האחרות.

- מועמד שענה נכון על כל $3$ השאלות עולה לגמר.
- מועמד שענה נכון על **בדיוק** $2$ שאלות נשאל שאלה נוספת (גם עליה הוא עונה נכון בהסתברות $0.7$), ועולה לגמר רק אם ענה עליה נכון.
- כל מועמד אחר מודח.`,
  diagram: {
    kind: 'tree',
    root: '3 שאלות',
    branches: [
      n('3 נכונות'),
      n('בדיוק 2 נכונות', undefined, [n('נכון', '0.7'), n('טעה')]),
      n('פחות מ-2 נכונות'),
    ],
  },
  solutionDiagram: {
    kind: 'tree',
    root: '3 שאלות',
    branches: [
      n('3 נכונות', '0.343', undefined, true),
      n('בדיוק 2 נכונות', '0.441', [n('נכון', '0.7', undefined, true), n('טעה', '0.3')]),
      n('פחות מ-2 נכונות', '0.216'),
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שמועמד יענה נכון על **בדיוק** $2$ מתוך $3$ השאלות.`,
      hints: [
        String.raw`$3$ שאלות בלתי תלויות עם אותה הסתברות הצלחה: התפלגות בינומית.`,
        String.raw`$P_3(2)=\dbinom{3}{2}\cdot 0.7^2\cdot 0.3$.`,
      ],
      check: { kind: 'numeric', answer: 0.441, verify: 'nCr(3,2) * 0.7^2 * (1-0.7)' },
      short: String.raw`$P_3(2)=3\cdot 0.49\cdot 0.3=0.441$.`,
      full: [
        String.raw`$n=3$, $k=2$, $p=0.7$.`,
        String.raw`$P_3(2)=\dbinom{3}{2}\cdot 0.7^2\cdot 0.3=3\cdot 0.49\cdot 0.3=0.441$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שמועמד יעלה לגמר. ${DEC}`,
      hints: [
        String.raw`יש שני מסלולים לגמר: "$3$ נכונות", או "בדיוק $2$ נכונות ואז תשובה נכונה לשאלה הנוספת".`,
        String.raw`$P=0.7^3+P_3(2)\cdot 0.7$.`,
      ],
      check: { kind: 'numeric', answer: 0.6517, tol: 0.0005, verify: '0.7^3 + nCr(3,2) * 0.7^2 * 0.3 * 0.7' },
      short: String.raw`$0.7^3+0.441\cdot 0.7=0.343+0.3087=0.6517$.`,
      full: [
        String.raw`$P_3(3)=0.7^3=0.343$.`,
        String.raw`מסלול "בדיוק $2$ ואז נכון": $0.441\cdot 0.7=0.3087$.`,
        String.raw`המסלולים זרים, ולכן $P=0.343+0.3087=0.6517$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מועמד עלה לגמר. חשבו את ההסתברות שהוא ענה נכון על כל $3$ השאלות הראשונות. ${FRACTION}`,
      hints: [
        String.raw`הסתברות מותנית: התנאי הוא "עלה לגמר".`,
        String.raw`מי שענה נכון על $3$ השאלות בוודאי עלה לגמר, ולכן במונה $0.343$ ובמכנה התשובה של סעיף ב'.`,
      ],
      check: { kind: 'numeric', answer: 0.526315789, verify: '0.7^3 / (0.7^3 + nCr(3,2) * 0.7^2 * 0.3 * 0.7)' },
      short: String.raw`$\dfrac{0.343}{0.6517}=\dfrac{10}{19}\approx 0.5263$.`,
      full: [
        String.raw`$P=\dfrac{P(3\text{ correct})}{P(\text{final})}=\dfrac{0.343}{0.6517}$.`,
        String.raw`מצמצמים ב-$0.343$: $\dfrac{1}{1+3\cdot 0.3}=\dfrac{1}{1.9}=\dfrac{10}{19}\approx 0.5263$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מועמד **לא** עלה לגמר. חשבו את ההסתברות שהוא נשאל שאלה נוספת. ${DEC}`,
      hints: [
        String.raw`מי שנשאל שאלה נוספת ולא עלה לגמר ענה נכון על בדיוק $2$ שאלות וטעה בשאלה הנוספת.`,
        String.raw`$P=\dfrac{0.441\cdot 0.3}{1-0.6517}$.`,
      ],
      check: { kind: 'numeric', answer: 0.379844961, tol: 0.0005, verify: 'nCr(3,2) * 0.7^2 * 0.3 * (1-0.7) / (1 - (0.7^3 + nCr(3,2) * 0.7^2 * 0.3 * 0.7))' },
      short: String.raw`$\dfrac{0.441\cdot 0.3}{1-0.6517}=\dfrac{0.1323}{0.3483}\approx 0.3798$.`,
      full: [
        String.raw`ההסתברות לא לעלות לגמר: $1-0.6517=0.3483$.`,
        String.raw`מסלול "בדיוק $2$ נכונות ואז טעות": $0.441\cdot 0.3=0.1323$.`,
        String.raw`$P=\dfrac{0.1323}{0.3483}\approx 0.3798$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`למיון הגיעו $3$ מועמדים, ואין תלות ביניהם. חשבו את ההסתברות ש**לפחות** $2$ מהם יעלו לגמר. ${DEC}`,
      hints: [
        String.raw`זו התפלגות בינומית חדשה: $n=3$ מועמדים, וה"הצלחה" היא "עלה לגמר" בהסתברות מסעיף ב'.`,
        String.raw`$P_3(2)+P_3(3)$ עם $p=0.6517$.`,
      ],
      check: { kind: 'numeric', answer: 0.720567889, tol: 0.0005, verify: 'nCr(3,2) * (0.7^3 + 3*0.7^2*0.3*0.7)^2 * (1 - (0.7^3 + 3*0.7^2*0.3*0.7)) + (0.7^3 + 3*0.7^2*0.3*0.7)^3' },
      short: String.raw`$p=0.6517$: $3p^2(1-p)+p^3\approx 0.4438+0.2768=0.7206$.`,
      full: [
        String.raw`$n=3$, $p=0.6517$, $1-p=0.3483$.`,
        String.raw`$P_3(2)=3\cdot 0.6517^2\cdot 0.3483\approx 0.44378$.`,
        String.raw`$P_3(3)=0.6517^3\approx 0.27679$.`,
        String.raw`$P\approx 0.44378+0.27679=0.7206$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'pbx-12',
  level: 3,
  topicId: T,
  subtopicIds: [TREES, COND, BIN],
  intro: String.raw`בקופסה $6$ כדורים: $4$ לבנים ו-$2$ שחורים. ב**משחק** אחד מוציאים באקראי $2$ כדורים זה אחר זה ללא החזרה. המשתתף **זוכה** במשחק אם שני הכדורים באותו צבע. בסוף כל משחק מחזירים את שני הכדורים לקופסה.`,
  diagram: {
    kind: 'tree',
    branches: [
      n('לבן', '4/6', [n('לבן'), n('שחור')]),
      n('שחור', '2/6', [n('לבן'), n('שחור')]),
    ],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [
      n('לבן', '4/6', [n('לבן', '3/5', undefined, true), n('שחור', '2/5')]),
      n('שחור', '2/6', [n('לבן', '4/5'), n('שחור', '1/5', undefined, true)]),
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות לזכות במשחק אחד. ${FRACTION}`,
      hints: [
        String.raw`אחרי הוצאת הכדור הראשון נשארו $5$ כדורים, וההרכב תלוי בצבע שהוצא.`,
        String.raw`שני מסלולים: לבן-לבן ושחור-שחור. חברו את ההסתברויות שלהם.`,
      ],
      check: { kind: 'numeric', answer: 0.466666667, verify: '4/6 * 3/5 + 2/6 * 1/5' },
      short: String.raw`$\dfrac46\cdot\dfrac35+\dfrac26\cdot\dfrac15=\dfrac{12}{30}+\dfrac{2}{30}=\dfrac{7}{15}$.`,
      full: [
        String.raw`לבן-לבן: $\dfrac46\cdot\dfrac35=\dfrac{12}{30}$.`,
        String.raw`שחור-שחור: $\dfrac26\cdot\dfrac15=\dfrac{2}{30}$.`,
        String.raw`$P=\dfrac{14}{30}=\dfrac{7}{15}\approx 0.4667$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`משתתף זכה במשחק. חשבו את ההסתברות ששני הכדורים שהוציא לבנים. ${FRACTION}`,
      hints: [
        String.raw`התנאי הוא "זכה". איזה חלק מההסתברות לזכות שייך למסלול לבן-לבן?`,
        String.raw`$P=\dfrac{12/30}{14/30}$.`,
      ],
      check: { kind: 'numeric', answer: 0.857142857, verify: '(4/6 * 3/5) / (4/6 * 3/5 + 2/6 * 1/5)' },
      short: String.raw`$\dfrac{12/30}{14/30}=\dfrac{6}{7}\approx 0.8571$.`,
      full: [
        String.raw`$P(\text{WW}/\text{win})=\dfrac{P(\text{WW})}{P(\text{win})}$, כאשר $\text{WW}$ הוא "שני הכדורים לבנים".`,
        String.raw`$=\dfrac{12/30}{14/30}=\dfrac{12}{14}=\dfrac67\approx 0.8571$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`משתתף משחק $4$ משחקים. חשבו את ההסתברות שיזכה ב**בדיוק** $2$ מהם. ${DEC}`,
      hints: [
        String.raw`הכדורים מוחזרים בסוף כל משחק, ולכן המשחקים בלתי תלויים ולכולם אותה הסתברות זכייה.`,
        String.raw`נוסחת ברנולי עם $n=4$, $k=2$, $p=\dfrac{7}{15}$.`,
      ],
      check: { kind: 'numeric', answer: 0.371674074, tol: 0.0005, verify: 'nCr(4,2) * (4/6*3/5 + 2/6*1/5)^2 * (1 - (4/6*3/5 + 2/6*1/5))^2' },
      short: String.raw`$6\cdot\left(\dfrac{7}{15}\right)^2\cdot\left(\dfrac{8}{15}\right)^2=\dfrac{18816}{50625}\approx 0.3717$.`,
      full: [
        String.raw`$n=4$, $k=2$, $p=\dfrac{7}{15}$, $1-p=\dfrac{8}{15}$.`,
        String.raw`$P_4(2)=\dbinom{4}{2}\cdot\left(\dfrac{7}{15}\right)^2\cdot\left(\dfrac{8}{15}\right)^2=6\cdot\dfrac{49}{225}\cdot\dfrac{64}{225}$.`,
        String.raw`$=\dfrac{18816}{50625}\approx 0.3717$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`משתתף שיחק $4$ משחקים, וידוע שזכה ב**לפחות** אחד מהם. חשבו את ההסתברות שזכה במשחק הראשון. ${DEC}`,
      hints: [
        String.raw`מי שזכה במשחק הראשון בוודאי זכה בלפחות משחק אחד. מהו אם כן החיתוך של שני המאורעות?`,
        String.raw`$P=\dfrac{P(\text{win in game }1)}{P(\text{at least one win})}=\dfrac{7/15}{1-(8/15)^4}$.`,
      ],
      check: { kind: 'numeric', answer: 0.507747856, tol: 0.0005, verify: '(4/6*3/5 + 2/6*1/5) / (1 - (1 - (4/6*3/5 + 2/6*1/5))^4)' },
      short: String.raw`$\dfrac{7/15}{1-(8/15)^4}\approx\dfrac{0.46667}{0.91909}\approx 0.5077$.`,
      full: [
        String.raw`ההסתברות לזכות בלפחות משחק אחד מתוך $4$: $1-\left(\dfrac{8}{15}\right)^4\approx 1-0.08091=0.91909$.`,
        String.raw`המאורע "זכה במשחק הראשון" מוכל במאורע "זכה בלפחות משחק אחד", ולכן הסתברות החיתוך היא $\dfrac{7}{15}\approx 0.46667$.`,
        String.raw`$P\approx\dfrac{0.46667}{0.91909}\approx 0.5077$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מהו המספר **הקטן ביותר** של משחקים שצריך לשחק כדי שההסתברות לזכות בלפחות משחק אחד תהיה גדולה מ-$0.95$?`,
      hints: [
        String.raw`ההסתברות לזכות בלפחות משחק אחד מתוך $n$ היא $1-\left(\dfrac{8}{15}\right)^n$.`,
        String.raw`דרשו $\left(\dfrac{8}{15}\right)^n<0.05$ והציבו $n=1,2,3,\dots$ (או השתמשו ב-$\ln$; זכרו ש-$\ln\dfrac{8}{15}<0$ הופך את כיוון אי-השוויון).`,
      ],
      check: { kind: 'numeric', answer: 5, tol: 0.01, verify: 'ceil(log(1 - 0.95) / log(1 - (4/6*3/5 + 2/6*1/5)))' },
      short: String.raw`$\left(\dfrac{8}{15}\right)^n<0.05$: עבור $n=4$ מתקבל $0.0809$, עבור $n=5$ מתקבל $0.0432$. לכן $n=5$.`,
      full: [
        String.raw`דורשים $1-\left(\dfrac{8}{15}\right)^n>0.95$, כלומר $\left(\dfrac{8}{15}\right)^n<0.05$.`,
        String.raw`$n\cdot\ln\dfrac{8}{15}<\ln 0.05$. מחלקים במספר שלילי והופכים את הכיוון: $n>\dfrac{\ln 0.05}{\ln(8/15)}\approx 4.77$.`,
        String.raw`המספר השלם הקטן ביותר: $n=5$.`,
        String.raw`בדיקה: $\left(\dfrac{8}{15}\right)^4\approx 0.0809>0.05$, ו-$\left(\dfrac{8}{15}\right)^5\approx 0.0432<0.05$.`,
      ],
    },
  ],
};

export const probBagrutMix: ExerciseSet = {
  id: 'prob-bagrut-mix',
  questionnaire: '35581',
  title: 'הסתברות: סט מסכם',
  topicIds: ['probability'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
