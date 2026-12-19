import type { Exercise, ExerciseSet, GeoDiagram, Pt } from './types';

/**
 * סט: טבלאות ותלות בין מאורעות (שאלון 35581, שאלה 3).
 * טבלאות דו-ממדיות באחוזים ובמספרים, השלמת טבלה, הסתברות מותנית מתוך טבלה, ובדיקת תלות ואי-תלות.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 */

const T = 'probability';
const S_TABLE = ['probability-trees'];
const S_COND = ['probability-conditional', 'probability-trees'];
const FRACTION = 'אפשר לרשום את התשובה כשבר.';
const TOTAL = 'סה״כ';

/* ---------- diagram helper ---------- */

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

/* ---------- level 1 ---------- */

const e1: Exercise = {
  id: 'pti-1',
  level: 1,
  topicId: T,
  subtopicIds: S_TABLE,
  intro: String.raw`בבית ספר מסוים $60\%$ מהתלמידים הם בנות. $25\%$ מכלל התלמידים הם בנות שמרכיבות משקפיים, ו-$40\%$ מכלל התלמידים מרכיבים משקפיים. הנתונים רשומים בטבלה שבשרטוט. בוחרים באקראי תלמיד מבית הספר.`,
  diagram: table(['בנות', 'בנים'], ['משקפיים', 'בלי'], [
    ['25%', '', '60%'],
    ['?', '', ''],
    ['40%', '', '100%'],
  ]),
  solutionDiagram: table(['בנות', 'בנים'], ['משקפיים', 'בלי'], [
    ['25%', '35%', '60%'],
    ['15%', '25%', '40%'],
    ['40%', '60%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהתלמיד שנבחר הוא בן שמרכיב משקפיים (המשבצת המסומנת ב-"?").`,
      hints: [
        String.raw`בכל עמודה בטבלה, סכום שתי המשבצות הפנימיות שווה למשבצת "סה״כ" של אותה עמודה.`,
        String.raw`מרכיבי המשקפיים הם $40\%$ מכלל התלמידים, והם מתחלקים לבנות עם משקפיים ולבנים עם משקפיים.`,
      ],
      check: { kind: 'numeric', answer: 0.15, verify: '0.40 - 0.25' },
      short: String.raw`עמודת "משקפיים": $40\%-25\%=15\%$, כלומר $P=0.15$.`,
      full: [
        String.raw`כל תלמיד שמרכיב משקפיים הוא בת עם משקפיים או בן עם משקפיים, ושני המאורעות זרים.`,
        String.raw`נסמן ב-$M$ את המאורע "בן שמרכיב משקפיים". אז $P(M)=0.40-0.25=0.15$.`,
        String.raw`בעזרת אותו עיקרון אפשר להשלים את כל הטבלה (ראו שרטוט הפתרון).`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'pti-2',
  level: 1,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`בבית קפה נבדקו 200 לקוחות: האם הם חברי מועדון הלקוחות, והאם הזמינו קפה או תה (כל לקוח הזמין משקה אחד בלבד). התוצאות, במספרי לקוחות, רשומות בטבלה שבשרטוט. בוחרים באקראי אחד מ-200 הלקוחות.`,
  diagram: table(['חברים', 'לא חברים'], ['קפה', 'תה'], [
    ['60', '30', '90'],
    ['60', '50', '110'],
    ['120', '80', '200'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`ידוע שהלקוח שנבחר הזמין תה. חשבו את ההסתברות שהוא חבר מועדון. ${FRACTION}`,
      hints: [
        String.raw`המידע "הזמין תה" מצמצם את מרחב המדגם: מסתכלים רק על עמודת "תה".`,
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}$. בטבלת מספרים: מספר החברים שהזמינו תה חלקי מספר כל מזמיני התה.`,
      ],
      check: { kind: 'numeric', answer: 0.375, verify: '30 / (30 + 50)' },
      short: String.raw`מתוך 80 מזמיני התה, 30 חברי מועדון: $P=\dfrac{30}{80}=\dfrac38=0.375$.`,
      full: [
        String.raw`נסמן: $A$ = "הלקוח חבר מועדון", $B$ = "הלקוח הזמין תה". מבקשים את $P(A/B)$.`,
        String.raw`בעמודת "תה" יש $30+50=80$ לקוחות, ו-30 מהם חברי מועדון.`,
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{30/200}{80/200}=\dfrac{30}{80}=\dfrac38=0.375$.`,
        String.raw`שימו לב: מחלקים ב-80 (מזמיני התה) ולא ב-200, וגם לא ב-90 (חברי המועדון), כי התנאי הוא "הזמין תה".`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'pti-3',
  level: 1,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`בסקר בין תלמידי שכבה נבדקו שני מאורעות: $A$ = "התלמיד משתתף בחוג ספורט", $B$ = "התלמיד מתנדב בקהילה". תוצאות הסקר, באחוזים מכלל תלמידי השכבה, רשומות בטבלה שבשרטוט.`,
  diagram: table(['ספורט', 'לא ספורט'], ['מתנדב', 'לא מתנדב'], [
    ['12%', '28%', '40%'],
    ['18%', '42%', '60%'],
    ['30%', '70%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`האם המאורעות $A$ ו-$B$ תלויים או בלתי תלויים? בחרו את התשובה הנכונה עם הנימוק הנכון.`,
      hints: [
        String.raw`קראו מהטבלה שלוש הסתברויות: $P(A)$, $P(B)$ ו-$P(A\cap B)$.`,
        String.raw`שני מאורעות הם בלתי תלויים אם ורק אם $P(A\cap B)=P(A)\cdot P(B)$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`תלויים, כי $P(A\cap B)\ne 0$`,
          String.raw`תלויים, כי $P(A)\ne P(B)$`,
          String.raw`בלתי תלויים, כי $P(A\cap B)=P(A)\cdot P(B)$`,
          String.raw`בלתי תלויים, כי $P(A)+P(B)<1$`,
        ],
        correct: 2,
      },
      short: String.raw`$P(A)\cdot P(B)=0.4\cdot 0.3=0.12=P(A\cap B)$, ולכן המאורעות בלתי תלויים.`,
      full: [
        String.raw`מהטבלה: $P(A)=0.4$, $P(B)=0.3$, $P(A\cap B)=0.12$.`,
        String.raw`$P(A)\cdot P(B)=0.4\cdot 0.3=0.12$.`,
        String.raw`מתקיים $P(A\cap B)=P(A)\cdot P(B)$, ולכן $A$ ו-$B$ בלתי תלויים.`,
        String.raw`דרך נוספת: $P(B/A)=\dfrac{0.12}{0.4}=0.3=P(B)$. הידיעה שהתלמיד בחוג ספורט אינה משנה את ההסתברות שהוא מתנדב.`,
        String.raw`שימו לב: $P(A\cap B)\ne 0$ אומר רק שהמאורעות אינם זרים. "זרים" ו"בלתי תלויים" הם מושגים שונים.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'pti-4',
  level: 1,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`מבין הלקוחות של חנות שכונתית, $60\%$ קונים לחם ו-$35\%$ קונים עיתון. ידוע שהמאורעות "הלקוח קונה לחם" ו"הלקוח קונה עיתון" הם **בלתי תלויים**. הנתונים רשומים בטבלה שבשרטוט. בוחרים באקראי לקוח של החנות.`,
  diagram: table(['לחם', 'בלי לחם'], ['עיתון', 'בלי עיתון'], [
    ['?', '', '60%'],
    ['', '', ''],
    ['35%', '', '100%'],
  ]),
  solutionDiagram: table(['לחם', 'בלי לחם'], ['עיתון', 'בלי עיתון'], [
    ['21%', '39%', '60%'],
    ['14%', '26%', '40%'],
    ['35%', '65%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהלקוח קונה גם לחם וגם עיתון (המשבצת המסומנת ב-"?").`,
      hints: [
        String.raw`בדרך כלל אי אפשר למצוא משבצת פנימית רק משני הסכומים שבשוליים. כאן יש נתון נוסף: אי-תלות.`,
        String.raw`עבור מאורעות בלתי תלויים: $P(A\cap B)=P(A)\cdot P(B)$.`,
      ],
      check: { kind: 'numeric', answer: 0.21, verify: '0.60 * 0.35' },
      short: String.raw`אי-תלות: $P(A\cap B)=0.6\cdot 0.35=0.21$.`,
      full: [
        String.raw`נסמן: $A$ = "הלקוח קונה לחם", $B$ = "הלקוח קונה עיתון". נתון: $P(A)=0.6$, $P(B)=0.35$.`,
        String.raw`המאורעות בלתי תלויים, ולכן $P(A\cap B)=P(A)\cdot P(B)=0.6\cdot 0.35=0.21$.`,
        String.raw`מכאן אפשר להשלים את כל הטבלה בחיסור (ראו שרטוט הפתרון).`,
      ],
    },
  ],
};

/* ---------- level 2 ---------- */

const e5: Exercise = {
  id: 'pti-5',
  level: 2,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`במפעל גדול $70\%$ מהעובדים מגיעים לעבודה ברכב פרטי, והשאר מגיעים בדרך אחרת. בבוקר מסוים, $30\%$ **מבין העובדים שאינם מגיעים ברכב פרטי** איחרו לעבודה. בסך הכול איחרו באותו בוקר $23\%$ מכלל העובדים. בוחרים באקראי עובד של המפעל.`,
  diagram: table(['רכב', 'לא רכב'], ['איחר', 'בזמן'], [
    ['', '', '70%'],
    ['', '', ''],
    ['23%', '', '100%'],
  ]),
  solutionDiagram: table(['רכב', 'לא רכב'], ['איחר', 'בזמן'], [
    ['14%', '56%', '70%'],
    ['9%', '21%', '30%'],
    ['23%', '77%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהעובד אינו מגיע ברכב פרטי **וגם** איחר.`,
      hints: [
        String.raw`הנתון $30\%$ אינו משבצת בטבלה: הוא אחוז מתוך העובדים שאינם מגיעים ברכב, ולא מתוך כלל העובדים.`,
        String.raw`איזה חלק מכלל העובדים אינו מגיע ברכב? כפלו אותו ב-$0.3$.`,
      ],
      check: { kind: 'numeric', answer: 0.09, verify: '(1 - 0.70) * 0.30' },
      short: String.raw`$P(\overline{A}\cap B)=P(\overline{A})\cdot P(B/\overline{A})=0.3\cdot 0.3=0.09$.`,
      full: [
        String.raw`נסמן: $A$ = "העובד מגיע ברכב פרטי", $B$ = "העובד איחר". נתון: $P(A)=0.7$, $P(B/\overline{A})=0.3$, $P(B)=0.23$.`,
        String.raw`$P(\overline{A})=1-0.7=0.3$.`,
        String.raw`$P(\overline{A}\cap B)=P(\overline{A})\cdot P(B/\overline{A})=0.3\cdot 0.3=0.09$. זו המשבצת "לא רכב / איחר" בטבלה.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שהעובד מגיע ברכב פרטי **וגם** איחר.`,
      hints: [String.raw`השתמשו בעמודת "איחר": הסכום שלה הוא $23\%$.`, String.raw`$P(A\cap B)=P(B)-P(\overline{A}\cap B)$.`],
      check: { kind: 'numeric', answer: 0.14, verify: '0.23 - (1 - 0.70) * 0.30' },
      short: String.raw`עמודת "איחר": $0.23-0.09=0.14$.`,
      full: [
        String.raw`כל מי שאיחר הגיע ברכב או שלא ברכב: $P(B)=P(A\cap B)+P(\overline{A}\cap B)$.`,
        String.raw`$P(A\cap B)=0.23-0.09=0.14$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע שהעובד שנבחר איחר. חשבו את ההסתברות שהוא מגיע ברכב פרטי. ${FRACTION}`,
      hints: [
        String.raw`התנאי הוא "איחר", ולכן מסתכלים רק על עמודת "איחר".`,
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}$.`,
      ],
      check: { kind: 'numeric', answer: 0.608695652, verify: '(0.23 - (1 - 0.70) * 0.30) / 0.23' },
      short: String.raw`$P(A/B)=\dfrac{0.14}{0.23}=\dfrac{14}{23}\approx 0.609$.`,
      full: [
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{0.14}{0.23}$.`,
        String.raw`$P(A/B)=\dfrac{14}{23}\approx 0.609$.`,
        String.raw`השוואה: $P(A)=0.7$ ואילו $P(A/B)\approx 0.609$. הידיעה שהעובד איחר מקטינה את ההסתברות שהוא מגיע ברכב.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'pti-6',
  level: 2,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`בקורס עזרה ראשונה השתתפו 120 איש, מהם 72 נשים. בסוף הקורס נערך מבחן: 80 משתתפים עברו אותו, מהם 45 נשים. הנתונים רשומים בטבלה שבשרטוט. בוחרים באקראי אחד ממשתתפי הקורס.`,
  diagram: table(['נשים', 'גברים'], ['עברו', 'נכשלו'], [
    ['45', '', '72'],
    ['', '', ''],
    ['80', '', '120'],
  ]),
  solutionDiagram: table(['נשים', 'גברים'], ['עברו', 'נכשלו'], [
    ['45', '27', '72'],
    ['35', '13', '48'],
    ['80', '40', '120'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`השלימו את הטבלה. כמה גברים נכשלו במבחן?`,
      hints: [
        String.raw`התחילו מהשוליים: כמה גברים השתתפו בקורס? כמה גברים עברו את המבחן?`,
        String.raw`מספר הגברים: $120-72$. מספר הגברים שעברו: $80-45$. ההפרש ביניהם הוא מספר הגברים שנכשלו.`,
      ],
      check: { kind: 'numeric', answer: 13, verify: '(120 - 72) - (80 - 45)' },
      short: String.raw`גברים: $120-72=48$. גברים שעברו: $80-45=35$. גברים שנכשלו: $48-35=13$.`,
      full: [
        String.raw`מספר הגברים בקורס: $120-72=48$.`,
        String.raw`מספר הגברים שעברו: $80-45=35$.`,
        String.raw`מספר הגברים שנכשלו: $48-35=13$.`,
        String.raw`בדיקה: נשים שנכשלו $72-45=27$, ובסך הכול נכשלו $27+13=40=120-80$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`ידוע שהמשתתף שנבחר עבר את המבחן. חשבו את ההסתברות שזו אישה. ${FRACTION}`,
      hints: [String.raw`התנאי הוא "עבר את המבחן": מרחב המדגם המצומצם הוא 80 העוברים.`, String.raw`מספר הנשים שעברו חלקי מספר כל העוברים.`],
      check: { kind: 'numeric', answer: 0.5625, verify: '45 / 80' },
      short: String.raw`מתוך 80 העוברים, 45 נשים: $P=\dfrac{45}{80}=\dfrac{9}{16}=0.5625$.`,
      full: [
        String.raw`נסמן: $A$ = "נבחרה אישה", $B$ = "המשתתף עבר את המבחן".`,
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{45/120}{80/120}=\dfrac{45}{80}=\dfrac{9}{16}=0.5625$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע שנבחרה אישה. חשבו את ההסתברות שהיא עברה את המבחן. ${FRACTION}`,
      hints: [
        String.raw`עכשיו התנאי התהפך: מרחב המדגם המצומצם הוא 72 הנשים.`,
        String.raw`$P(B/A)=\dfrac{P(A\cap B)}{P(A)}$. המונה זהה לזה של סעיף ב, המכנה שונה.`,
      ],
      check: { kind: 'numeric', answer: 0.625, verify: '45 / 72' },
      short: String.raw`מתוך 72 הנשים, 45 עברו: $P=\dfrac{45}{72}=\dfrac58=0.625$.`,
      full: [
        String.raw`$P(B/A)=\dfrac{P(A\cap B)}{P(A)}=\dfrac{45/120}{72/120}=\dfrac{45}{72}=\dfrac58=0.625$.`,
        String.raw`שימו לב: $P(A/B)=\dfrac{45}{80}$ ואילו $P(B/A)=\dfrac{45}{72}$. אותה משבצת במונה, אבל מחלקים בסכום של העמודה או של השורה, לפי התנאי.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'pti-7',
  level: 2,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`מבין התיירים שביקרו בעיר מסוימת, $50\%$ ביקרו במוזיאון, $40\%$ ביקרו בשוק, ו-$30\%$ לא ביקרו באף אחד משני המקומות. הנתונים רשומים בטבלה שבשרטוט. בוחרים באקראי תייר שביקר בעיר.`,
  diagram: table(['מוזיאון', 'לא מוזיאון'], ['שוק', 'לא שוק'], [
    ['', '', '50%'],
    ['', '30%', ''],
    ['40%', '', '100%'],
  ]),
  solutionDiagram: table(['מוזיאון', 'לא מוזיאון'], ['שוק', 'לא שוק'], [
    ['20%', '30%', '50%'],
    ['20%', '30%', '50%'],
    ['40%', '60%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהתייר ביקר גם במוזיאון וגם בשוק.`,
      hints: [
        String.raw`התחילו מהשורה "לא מוזיאון": הסכום שלה הוא $100\%-50\%$, ומשבצת אחת בה נתונה.`,
        String.raw`אחרי שמצאתם את המשבצת "לא מוזיאון / שוק", השתמשו בעמודת "שוק", שסכומה $40\%$.`,
      ],
      check: { kind: 'numeric', answer: 0.2, verify: '0.40 - ((1 - 0.50) - 0.30)' },
      short: String.raw`שורת "לא מוזיאון": $0.5-0.3=0.2$. עמודת "שוק": $0.4-0.2=0.2$.`,
      full: [
        String.raw`נסמן: $A$ = "התייר ביקר במוזיאון", $B$ = "התייר ביקר בשוק". נתון: $P(A)=0.5$, $P(B)=0.4$, $P(\overline{A}\cap\overline{B})=0.3$.`,
        String.raw`$P(\overline{A})=1-0.5=0.5$, ולכן $P(\overline{A}\cap B)=0.5-0.3=0.2$.`,
        String.raw`$P(A\cap B)=P(B)-P(\overline{A}\cap B)=0.4-0.2=0.2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`האם המאורעות "ביקר במוזיאון" ו"ביקר בשוק" תלויים?`,
      hints: [String.raw`השוו את $P(A\cap B)$ שמצאתם למכפלה $P(A)\cdot P(B)$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`בלתי תלויים, כי $P(A\cap B)=P(A)\cdot P(B)$`,
          String.raw`תלויים, כי $P(A\cap B)\ne P(A)\cdot P(B)$`,
          String.raw`תלויים, כי יש תיירים שביקרו בשני המקומות`,
          String.raw`בלתי תלויים, כי $P(A)\ne P(B)$`,
        ],
        correct: 0,
      },
      short: String.raw`$P(A)\cdot P(B)=0.5\cdot 0.4=0.2=P(A\cap B)$: בלתי תלויים.`,
      full: [
        String.raw`$P(A)\cdot P(B)=0.5\cdot 0.4=0.2$.`,
        String.raw`מסעיף א: $P(A\cap B)=0.2$. שני הערכים שווים, ולכן המאורעות בלתי תלויים.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע שהתייר **לא** ביקר בשוק. חשבו את ההסתברות שהוא ביקר במוזיאון.`,
      hints: [
        String.raw`מצאו את המשבצת "מוזיאון / לא שוק" ואת הסכום של עמודת "לא שוק".`,
        String.raw`$P(A/\overline{B})=\dfrac{P(A\cap\overline{B})}{P(\overline{B})}$.`,
      ],
      check: { kind: 'numeric', answer: 0.5, verify: '(0.50 - (0.40 - ((1 - 0.50) - 0.30))) / (1 - 0.40)' },
      short: String.raw`$P(A/\overline{B})=\dfrac{0.5-0.2}{0.6}=\dfrac{0.3}{0.6}=0.5$.`,
      full: [
        String.raw`$P(A\cap\overline{B})=P(A)-P(A\cap B)=0.5-0.2=0.3$.`,
        String.raw`$P(\overline{B})=1-0.4=0.6$.`,
        String.raw`$P(A/\overline{B})=\dfrac{0.3}{0.6}=0.5$.`,
        String.raw`התוצאה שווה ל-$P(A)$, וזה מתאים לסעיף ב: כאשר $A$ ו-$B$ בלתי תלויים, גם $A$ ו-$\overline{B}$ בלתי תלויים.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'pti-8',
  level: 2,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`מבין המשתמשים של אפליקציה מסוימת, $40\%$ הם מנויי פרימיום והשאר מנויים רגילים. כל משתמש בוחר תצוגה כהה או תצוגה בהירה. $10\%$ מכלל המשתמשים הם מנויי פרימיום שבחרו בתצוגה בהירה. ידוע שהמאורעות "המשתמש מנוי פרימיום" ו"המשתמש בחר בתצוגה כהה" הם **בלתי תלויים**. בוחרים באקראי משתמש של האפליקציה.`,
  diagram: table(['פרימיום', 'רגיל'], ['כהה', 'בהירה'], [
    ['', '10%', '40%'],
    ['', '', ''],
    ['', '', '100%'],
  ]),
  solutionDiagram: table(['פרימיום', 'רגיל'], ['כהה', 'בהירה'], [
    ['30%', '10%', '40%'],
    ['45%', '15%', '60%'],
    ['75%', '25%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהמשתמש בחר בתצוגה כהה.`,
      hints: [
        String.raw`מצאו קודם את המשבצת "פרימיום / כהה" מתוך שורת "פרימיום".`,
        String.raw`נסמן $P(B)=x$ עבור "תצוגה כהה". מאי-התלות: $P(A\cap B)=0.4\cdot x$.`,
        String.raw`פתרו $0.4x=0.3$.`,
      ],
      check: { kind: 'numeric', answer: 0.75, verify: '(0.40 - 0.10) / 0.40' },
      short: String.raw`$P(A\cap B)=0.4-0.1=0.3$, ומאי-התלות $0.4\cdot P(B)=0.3$, כלומר $P(B)=0.75$.`,
      full: [
        String.raw`נסמן: $A$ = "המשתמש מנוי פרימיום", $B$ = "המשתמש בחר בתצוגה כהה". נתון: $P(A)=0.4$, $P(A\cap\overline{B})=0.1$.`,
        String.raw`$P(A\cap B)=P(A)-P(A\cap\overline{B})=0.4-0.1=0.3$.`,
        String.raw`המאורעות בלתי תלויים: $P(A\cap B)=P(A)\cdot P(B)$, כלומר $0.3=0.4\cdot P(B)$.`,
        String.raw`$P(B)=\dfrac{0.3}{0.4}=0.75$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שהמשתמש הוא מנוי רגיל שבחר בתצוגה בהירה.`,
      hints: [String.raw`השלימו את הטבלה: עמודת "בהירה" מסתכמת ל-$1-P(B)$.`, String.raw`$P(\overline{A}\cap\overline{B})=P(\overline{B})-P(A\cap\overline{B})$.`],
      check: { kind: 'numeric', answer: 0.15, verify: '(1 - (0.40 - 0.10) / 0.40) - 0.10' },
      short: String.raw`$P(\overline{B})=0.25$, ולכן $P(\overline{A}\cap\overline{B})=0.25-0.10=0.15$.`,
      full: [
        String.raw`$P(\overline{B})=1-0.75=0.25$.`,
        String.raw`$P(\overline{A}\cap\overline{B})=P(\overline{B})-P(A\cap\overline{B})=0.25-0.10=0.15$.`,
        String.raw`בדיקה בעזרת אי-תלות: $P(\overline{A})\cdot P(\overline{B})=0.6\cdot 0.25=0.15$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות שמתקיים **בדיוק אחד** משני המאורעות: המשתמש מנוי פרימיום, המשתמש בחר בתצוגה כהה.`,
      hints: [
        String.raw`"בדיוק אחד" מתאים לשתי משבצות בטבלה: "פרימיום / בהירה" ו"רגיל / כהה".`,
        String.raw`$P(\overline{A}\cap B)=P(B)-P(A\cap B)$.`,
      ],
      check: { kind: 'numeric', answer: 0.55, verify: '0.10 + ((0.40 - 0.10) / 0.40 - (0.40 - 0.10))' },
      short: String.raw`$P(A\cap\overline{B})+P(\overline{A}\cap B)=0.10+0.45=0.55$.`,
      full: [
        String.raw`$P(\overline{A}\cap B)=P(B)-P(A\cap B)=0.75-0.30=0.45$.`,
        String.raw`שתי המשבצות זרות, ולכן $P=P(A\cap\overline{B})+P(\overline{A}\cap B)=0.10+0.45=0.55$.`,
      ],
    },
  ],
};

/* ---------- level 3 ---------- */

const e9: Exercise = {
  id: 'pti-9',
  level: 3,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`תושבי עיר מסוימת מתחלקים לצעירים ולמבוגרים: $40\%$ מהתושבים הם צעירים. העירייה השיקה אפליקציה לתשלום חניה. נמצא ש-$75\%$ **מהצעירים** משתמשים באפליקציה, וש**מחצית ממשתמשי האפליקציה** הם צעירים. בוחרים באקראי תושב של העיר.`,
  diagram: table(['צעירים', 'מבוגרים'], ['משתמש', 'לא משתמש'], [
    ['', '', '40%'],
    ['', '', ''],
    ['', '', '100%'],
  ]),
  solutionDiagram: table(['צעירים', 'מבוגרים'], ['משתמש', 'לא משתמש'], [
    ['30%', '10%', '40%'],
    ['30%', '30%', '60%'],
    ['60%', '40%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהתושב משתמש באפליקציה.`,
      hints: [
        String.raw`שני הנתונים על האפליקציה הם הסתברויות מותנות, בכיוונים הפוכים: אחד מתוך הצעירים, והשני מתוך המשתמשים.`,
        String.raw`מהנתון הראשון מצאו את המשבצת "צעיר ומשתמש": $0.4\cdot 0.75$.`,
        String.raw`המשבצת הזאת היא מחצית מהסכום של עמודת "משתמש".`,
      ],
      check: { kind: 'numeric', answer: 0.6, verify: '(0.40 * 0.75) / 0.5' },
      short: String.raw`$P(A\cap B)=0.4\cdot 0.75=0.3$, וזו מחצית מ-$P(B)$: $P(B)=\dfrac{0.3}{0.5}=0.6$.`,
      full: [
        String.raw`נסמן: $A$ = "התושב צעיר", $B$ = "התושב משתמש באפליקציה". נתון: $P(A)=0.4$, $P(B/A)=0.75$, $P(A/B)=0.5$.`,
        String.raw`$P(A\cap B)=P(A)\cdot P(B/A)=0.4\cdot 0.75=0.3$.`,
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}$, כלומר $0.5=\dfrac{0.3}{P(B)}$.`,
        String.raw`$P(B)=\dfrac{0.3}{0.5}=0.6$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`השלימו את הטבלה, וחשבו את ההסתברות שהתושב מבוגר שאינו משתמש באפליקציה.`,
      hints: [
        String.raw`עמודת "משתמש": $0.6$ בסך הכול, מהם $0.3$ צעירים. כמה מבוגרים?`,
        String.raw`שורת "מבוגרים" מסתכמת ל-$1-0.4=0.6$.`,
      ],
      check: { kind: 'numeric', answer: 0.3, verify: '(1 - 0.40) - ((0.40 * 0.75) / 0.5 - 0.40 * 0.75)' },
      short: String.raw`מבוגר ומשתמש: $0.6-0.3=0.3$. מבוגר ולא משתמש: $0.6-0.3=0.3$.`,
      full: [
        String.raw`$P(\overline{A}\cap B)=P(B)-P(A\cap B)=0.6-0.3=0.3$.`,
        String.raw`$P(\overline{A})=1-0.4=0.6$.`,
        String.raw`$P(\overline{A}\cap\overline{B})=P(\overline{A})-P(\overline{A}\cap B)=0.6-0.3=0.3$.`,
        String.raw`המשבצת האחרונה: $P(A\cap\overline{B})=0.4-0.3=0.1$. הטבלה המלאה מופיעה בשרטוט הפתרון.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע שהתושב שנבחר **אינו** משתמש באפליקציה. חשבו את ההסתברות שהוא צעיר.`,
      hints: [String.raw`מסתכלים רק על עמודת "לא משתמש".`, String.raw`$P(A/\overline{B})=\dfrac{P(A\cap\overline{B})}{P(\overline{B})}$.`],
      check: { kind: 'numeric', answer: 0.25, verify: '(0.40 - 0.40 * 0.75) / (1 - (0.40 * 0.75) / 0.5)' },
      short: String.raw`$P(A/\overline{B})=\dfrac{0.1}{0.4}=0.25$.`,
      full: [
        String.raw`$P(A\cap\overline{B})=0.4-0.3=0.1$ ו-$P(\overline{B})=1-0.6=0.4$.`,
        String.raw`$P(A/\overline{B})=\dfrac{0.1}{0.4}=0.25$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`האם המאורעות "התושב צעיר" ו"התושב משתמש באפליקציה" תלויים?`,
      hints: [
        String.raw`אפשר להשוות $P(B/A)$ ל-$P(B)$, או להשוות $P(A\cap B)$ ל-$P(A)\cdot P(B)$.`,
        String.raw`$P(B/A)=0.75$ נתון, ו-$P(B)$ חושב בסעיף א.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`בלתי תלויים, כי $P(A/B)=0.5$`,
          String.raw`תלויים, כי $P(B/A)\ne P(B)$`,
          String.raw`בלתי תלויים, כי $P(A\cap B)=P(\overline{A}\cap B)$`,
          String.raw`תלויים, כי $P(A)\ne P(B)$`,
        ],
        correct: 1,
      },
      short: String.raw`$P(B/A)=0.75\ne 0.6=P(B)$, ולכן המאורעות תלויים.`,
      full: [
        String.raw`$P(B/A)=0.75$ ואילו $P(B)=0.6$.`,
        String.raw`הידיעה שהתושב צעיר משנה את ההסתברות שהוא משתמש באפליקציה, ולכן המאורעות תלויים.`,
        String.raw`בדיקה נוספת: $P(A)\cdot P(B)=0.4\cdot 0.6=0.24\ne 0.3=P(A\cap B)$.`,
        String.raw`שימו לב: השוויון $P(A)= P(B)$ או אי-השוויון ביניהם אינו קשור לתלות.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`ידוע שהתושב שנבחר צעיר **או** משתמש באפליקציה (לפחות אחד מהשניים). חשבו את ההסתברות שהוא גם צעיר וגם משתמש באפליקציה. ${FRACTION}`,
      hints: [
        String.raw`התנאי הוא האיחוד $A\cup B$: שלוש מארבע המשבצות הפנימיות של הטבלה.`,
        String.raw`$P(A\cup B)=1-P(\overline{A}\cap\overline{B})$.`,
        String.raw`המאורע המבוקש, $A\cap B$, מוכל בתנאי, ולכן ההסתברות היא $\dfrac{P(A\cap B)}{P(A\cup B)}$.`,
      ],
      check: { kind: 'numeric', answer: 0.428571429, verify: '(0.40 * 0.75) / (0.40 + (0.40 * 0.75) / 0.5 - 0.40 * 0.75)' },
      short: String.raw`$P(A\cup B)=1-0.3=0.7$, ולכן $P=\dfrac{0.3}{0.7}=\dfrac37\approx 0.429$.`,
      full: [
        String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)=0.4+0.6-0.3=0.7$ (או $1-0.3$, המשלים של "מבוגר שאינו משתמש").`,
        String.raw`המאורע $A\cap B$ מוכל ב-$A\cup B$, ולכן החיתוך שלהם הוא $A\cap B$.`,
        String.raw`$P(A\cap B/A\cup B)=\dfrac{P(A\cap B)}{P(A\cup B)}=\dfrac{0.3}{0.7}=\dfrac37\approx 0.429$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'pti-10',
  level: 3,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`במועדון ספורט 150 חברים, מהם 90 נשים. 40 מהגברים במועדון משחקים טניס. את מספר הנשים שמשחקות טניס נסמן ב-$x$ (ראו טבלה בשרטוט). בוחרים באקראי חבר מועדון. ידוע שהמאורעות "נבחרה אישה" ו"הנבחר משחק טניס" הם **בלתי תלויים**.`,
  diagram: table(['נשים', 'גברים'], ['טניס', 'לא טניס'], [
    ['x', '', '90'],
    ['40', '', ''],
    ['', '', '150'],
  ]),
  solutionDiagram: table(['נשים', 'גברים'], ['טניס', 'לא טניס'], [
    ['60', '30', '90'],
    ['40', '20', '60'],
    ['100', '50', '150'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $x$.`,
      hints: [
        String.raw`בטאו בעזרת $x$ את מספר כל משחקי הטניס במועדון, ואת שלוש ההסתברויות: "אישה", "טניס", "אישה וגם טניס".`,
        String.raw`אי-תלות: $P(A\cap B)=P(A)\cdot P(B)$, כלומר $\dfrac{x}{150}=\dfrac{90}{150}\cdot\dfrac{x+40}{150}$.`,
        String.raw`כפלו את שני האגפים ב-150 ופתרו משוואה ממעלה ראשונה.`,
      ],
      check: { kind: 'numeric', answer: 60, verify: 'root("x/150 - (90/150) * ((x + 40)/150)", 0, 90)', tol: 0.01 },
      short: String.raw`$\dfrac{x}{150}=\dfrac{90}{150}\cdot\dfrac{x+40}{150}$, כלומר $x=0.6(x+40)$ ומכאן $x=60$.`,
      full: [
        String.raw`נסמן: $A$ = "נבחרה אישה", $B$ = "הנבחר משחק טניס". מספר משחקי הטניס הוא $x+40$.`,
        String.raw`$P(A)=\dfrac{90}{150}=0.6$, $P(B)=\dfrac{x+40}{150}$, $P(A\cap B)=\dfrac{x}{150}$.`,
        String.raw`אי-תלות: $\dfrac{x}{150}=0.6\cdot\dfrac{x+40}{150}$. נכפול ב-150: $x=0.6(x+40)$.`,
        String.raw`$x=0.6x+24$, כלומר $0.4x=24$ ולכן $x=60$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`ידוע שנבחר גבר. חשבו את ההסתברות שהוא משחק טניס. ${FRACTION}`,
      hints: [String.raw`כמה גברים יש במועדון?`, String.raw`מספר הגברים שמשחקים טניס חלקי מספר כל הגברים.`],
      check: { kind: 'numeric', answer: 0.666666667, verify: '40 / (150 - 90)' },
      short: String.raw`יש $150-90=60$ גברים, ו-40 מהם משחקים טניס: $P=\dfrac{40}{60}=\dfrac23$.`,
      full: [
        String.raw`מספר הגברים: $150-90=60$.`,
        String.raw`$P(B/\overline{A})=\dfrac{40}{60}=\dfrac23\approx 0.667$.`,
        String.raw`בדיקה מול אי-התלות: $P(B)=\dfrac{60+40}{150}=\dfrac23$ וגם $P(B/A)=\dfrac{60}{90}=\dfrac23$. שיעור משחקי הטניס זהה אצל הנשים, אצל הגברים ובכלל המועדון.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`למועדון הצטרפו 15 נשים חדשות, ואף אחת מהן אינה משחקת טניס. בוחרים באקראי חבר מהמועדון המורחב. ידוע שנבחרה אישה. חשבו את ההסתברות שהיא משחקת טניס. ${FRACTION}`,
      hints: [
        String.raw`עדכנו את הטבלה: מספר הנשים גדל ב-15, ומספר הנשים שמשחקות טניס לא השתנה.`,
        String.raw`מספר הנשים שמשחקות טניס חלקי מספר כל הנשים במועדון המורחב.`,
      ],
      check: { kind: 'numeric', answer: 0.571428571, verify: 'root("x/150 - (90/150) * ((x + 40)/150)", 0, 90) / (90 + 15)' },
      short: String.raw`עכשיו יש $90+15=105$ נשים, ו-60 מהן משחקות טניס: $P=\dfrac{60}{105}=\dfrac47\approx 0.571$.`,
      full: [
        String.raw`במועדון המורחב: $150+15=165$ חברים, $90+15=105$ נשים, ו-60 נשים שמשחקות טניס (כמו קודם).`,
        String.raw`$P(B/A)=\dfrac{60}{105}=\dfrac47\approx 0.571$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`האם במועדון המורחב המאורעות "נבחרה אישה" ו"הנבחר משחק טניס" עדיין בלתי תלויים?`,
      hints: [
        String.raw`חשבו את $P(B)$ במועדון המורחב: מספר משחקי הטניס לא השתנה, אבל מספר החברים גדל.`,
        String.raw`השוו את $P(B/A)$ מסעיף ג ל-$P(B)$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`כן, כי מספר משחקי הטניס לא השתנה`,
          String.raw`כן, כי $P(A\cap B)=P(A)\cdot P(B)$ גם עכשיו`,
          String.raw`לא, כי $P(B/A)\ne P(B)$`,
          String.raw`לא, כי עכשיו יש במועדון יותר נשים מגברים`,
        ],
        correct: 2,
      },
      short: String.raw`$P(B/A)=\dfrac47\approx 0.571$ ואילו $P(B)=\dfrac{100}{165}=\dfrac{20}{33}\approx 0.606$: המאורעות תלויים.`,
      full: [
        String.raw`במועדון המורחב 100 משחקי טניס מתוך 165 חברים: $P(B)=\dfrac{100}{165}=\dfrac{20}{33}\approx 0.606$.`,
        String.raw`מסעיף ג: $P(B/A)=\dfrac47\approx 0.571$.`,
        String.raw`$P(B/A)\ne P(B)$, ולכן המאורעות תלויים: עכשיו שיעור משחקות הטניס בין הנשים נמוך מהשיעור בכלל המועדון.`,
        String.raw`גם קודם היו במועדון יותר נשים מגברים (90 לעומת 60), והמאורעות היו בלתי תלויים. מה שקובע הוא השוואת השיעורים, לא גודל הקבוצות.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'pti-11',
  level: 3,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`במפעל שלוש מכונות, A, B ו-C, שמייצרות את אותו מוצר. מכונה A מייצרת $50\%$ מהמוצרים, מכונה B מייצרת $30\%$ ומכונה C מייצרת $20\%$. $4\%$ **מהמוצרים של מכונה A** פגומים, ו-$5\%$ **מהמוצרים של מכונה B** פגומים. בסך הכול $5\%$ מכלל המוצרים של המפעל פגומים. בוחרים באקראי מוצר של המפעל.`,
  diagram: table(['A', 'B', 'C'], ['פגום', 'תקין'], [
    ['', '', '50%'],
    ['', '', '30%'],
    ['', '', '20%'],
    ['5%', '', '100%'],
  ]),
  solutionDiagram: table(['A', 'B', 'C'], ['פגום', 'תקין'], [
    ['2%', '48%', '50%'],
    ['1.5%', '28.5%', '30%'],
    ['1.5%', '18.5%', '20%'],
    ['5%', '95%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהמוצר יוצר במכונה C **וגם** הוא פגום.`,
      hints: [
        String.raw`מצאו קודם את המשבצות "A ופגום" ו-"B ופגום". זכרו ש-$4\%$ ו-$5\%$ הם אחוזים מתוך המוצרים של כל מכונה, ולא מתוך כלל המוצרים.`,
        String.raw`"A ופגום": $0.5\cdot 0.04$. "B ופגום": $0.3\cdot 0.05$.`,
        String.raw`שלוש המשבצות של עמודת "פגום" מסתכמות ל-$0.05$.`,
      ],
      check: { kind: 'numeric', answer: 0.015, verify: '0.05 - 0.50 * 0.04 - 0.30 * 0.05' },
      short: String.raw`$0.05-0.5\cdot 0.04-0.3\cdot 0.05=0.05-0.02-0.015=0.015$.`,
      full: [
        String.raw`נסמן ב-$A$, $B$, $C$ את המאורעות "המוצר יוצר במכונה A / B / C", וב-$D$ את המאורע "המוצר פגום".`,
        String.raw`$P(A\cap D)=P(A)\cdot P(D/A)=0.5\cdot 0.04=0.02$.`,
        String.raw`$P(B\cap D)=P(B)\cdot P(D/B)=0.3\cdot 0.05=0.015$.`,
        String.raw`כל מוצר פגום יוצר בדיוק באחת המכונות: $P(D)=P(A\cap D)+P(B\cap D)+P(C\cap D)$.`,
        String.raw`$P(C\cap D)=0.05-0.02-0.015=0.015$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`איזה חלק מהמוצרים של מכונה C פגומים? (כלומר: ידוע שהמוצר יוצר במכונה C. חשבו את ההסתברות שהוא פגום.)`,
      hints: [String.raw`התנאי הוא "יוצר במכונה C": מסתכלים רק על שורת C.`, String.raw`$P(D/C)=\dfrac{P(C\cap D)}{P(C)}$.`],
      check: { kind: 'numeric', answer: 0.075, verify: '(0.05 - 0.50 * 0.04 - 0.30 * 0.05) / 0.20' },
      short: String.raw`$P(D/C)=\dfrac{0.015}{0.2}=0.075$, כלומר $7.5\%$.`,
      full: [
        String.raw`$P(D/C)=\dfrac{P(C\cap D)}{P(C)}=\dfrac{0.015}{0.2}=0.075$.`,
        String.raw`כלומר $7.5\%$ מהמוצרים של מכונה C פגומים.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע שהמוצר שנבחר פגום. חשבו את ההסתברות שהוא יוצר במכונה A.`,
      hints: [String.raw`עכשיו התנאי הוא "פגום": מסתכלים רק על עמודת "פגום".`, String.raw`$P(A/D)=\dfrac{P(A\cap D)}{P(D)}$.`],
      check: { kind: 'numeric', answer: 0.4, verify: '(0.50 * 0.04) / 0.05' },
      short: String.raw`$P(A/D)=\dfrac{0.02}{0.05}=0.4$.`,
      full: [
        String.raw`$P(A/D)=\dfrac{P(A\cap D)}{P(D)}=\dfrac{0.02}{0.05}=0.4$.`,
        String.raw`שימו לב: מכונה A מייצרת $50\%$ מהמוצרים, אבל רק $40\%$ מהפגומים, כי שיעור הפגומים בה נמוך מהממוצע.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`אחד משלושת המאורעות "המוצר יוצר במכונה A", "המוצר יוצר במכונה B", "המוצר יוצר במכונה C" הוא בלתי תלוי במאורע "המוצר פגום". איזה מהם?`,
      hints: [
        String.raw`מאורע $X$ בלתי תלוי ב-$D$ אם $P(D/X)=P(D)$.`,
        String.raw`השוו את שיעור הפגומים של כל מכונה ($4\%$, $5\%$, והשיעור שמצאתם בסעיף ב) לשיעור הפגומים הכללי.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`המוצר יוצר במכונה A`, String.raw`המוצר יוצר במכונה B`, String.raw`המוצר יוצר במכונה C`],
        correct: 1,
      },
      short: String.raw`$P(D/B)=0.05=P(D)$, ולכן "יוצר במכונה B" בלתי תלוי ב"פגום".`,
      full: [
        String.raw`$P(D)=0.05$. נשווה: $P(D/A)=0.04$, $P(D/B)=0.05$, $P(D/C)=0.075$.`,
        String.raw`רק עבור מכונה B מתקיים $P(D/B)=P(D)$, ולכן המאורעות "יוצר במכונה B" ו"פגום" בלתי תלויים.`,
        String.raw`בדיקה בכפל: $P(B)\cdot P(D)=0.3\cdot 0.05=0.015=P(B\cap D)$.`,
        String.raw`עבור A: $0.5\cdot 0.05=0.025\ne 0.02$. עבור C: $0.2\cdot 0.05=0.01\ne 0.015$. שני אלה תלויים ב-$D$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`ידוע שהמוצר שנבחר **תקין**. חשבו את ההסתברות שהוא **לא** יוצר במכונה A. ${FRACTION}`,
      hints: [
        String.raw`השלימו את עמודת "תקין": בכל שורה, הסכום פחות המשבצת "פגום".`,
        String.raw`המאורע "לא יוצר ב-A וגם תקין" הוא הסכום של המשבצות "B ותקין" ו-"C ותקין", או $P(\overline{D})-P(A\cap\overline{D})$.`,
      ],
      check: { kind: 'numeric', answer: 0.494736842, verify: '((1 - 0.05) - (0.50 - 0.50 * 0.04)) / (1 - 0.05)' },
      short: String.raw`$P(\overline{A}/\overline{D})=\dfrac{0.95-0.48}{0.95}=\dfrac{0.47}{0.95}=\dfrac{47}{95}\approx 0.495$.`,
      full: [
        String.raw`$P(\overline{D})=1-0.05=0.95$.`,
        String.raw`$P(A\cap\overline{D})=0.5-0.02=0.48$.`,
        String.raw`$P(\overline{A}\cap\overline{D})=0.95-0.48=0.47$ (בדיקה: $0.285+0.185=0.47$).`,
        String.raw`$P(\overline{A}/\overline{D})=\dfrac{0.47}{0.95}=\dfrac{47}{95}\approx 0.495$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'pti-12',
  level: 3,
  topicId: T,
  subtopicIds: S_COND,
  intro: String.raw`בשכבה י"ב בבית ספר גדול, $40\%$ מהתלמידים לומדים פיזיקה ו-$36\%$ מהתלמידים לומדים מדעי המחשב. ידוע ששיעור הלומדים מדעי המחשב **בין תלמידי הפיזיקה** גדול פי 3 משיעור הלומדים מדעי המחשב **בין התלמידים שאינם לומדים פיזיקה**. בוחרים באקראי תלמיד מהשכבה.`,
  diagram: table(['פיזיקה', 'לא פיזיקה'], ['מחשבים', 'לא מחשבים'], [
    ['', '', '40%'],
    ['', '', ''],
    ['36%', '', '100%'],
  ]),
  solutionDiagram: table(['פיזיקה', 'לא פיזיקה'], ['מחשבים', 'לא מחשבים'], [
    ['24%', '16%', '40%'],
    ['12%', '48%', '60%'],
    ['36%', '64%', '100%'],
  ]),
  sections: [
    {
      label: 'א',
      prompt: String.raw`ידוע שהתלמיד שנבחר אינו לומד פיזיקה. חשבו את ההסתברות שהוא לומד מדעי המחשב.`,
      hints: [
        String.raw`סמנו את ההסתברות המבוקשת ב-$p$. אז שיעור הלומדים מדעי המחשב בין תלמידי הפיזיקה הוא $3p$.`,
        String.raw`בטאו בעזרת $p$ את שתי המשבצות של עמודת "מחשבים": $0.4\cdot 3p$ ו-$0.6\cdot p$.`,
        String.raw`סכום העמודה הוא $0.36$: פתרו $1.2p+0.6p=0.36$.`,
      ],
      check: { kind: 'numeric', answer: 0.2, verify: 'root("0.40 * 3 * x + (1 - 0.40) * x - 0.36", 0, 1/3)' },
      short: String.raw`$0.4\cdot 3p+0.6\cdot p=0.36$, כלומר $1.8p=0.36$ ו-$p=0.2$.`,
      full: [
        String.raw`נסמן: $A$ = "התלמיד לומד פיזיקה", $B$ = "התלמיד לומד מדעי המחשב", ו-$p=P(B/\overline{A})$. לפי הנתון $P(B/A)=3p$.`,
        String.raw`$P(A\cap B)=P(A)\cdot P(B/A)=0.4\cdot 3p=1.2p$.`,
        String.raw`$P(\overline{A}\cap B)=P(\overline{A})\cdot P(B/\overline{A})=0.6p$.`,
        String.raw`$P(B)=P(A\cap B)+P(\overline{A}\cap B)$, כלומר $0.36=1.2p+0.6p=1.8p$.`,
        String.raw`$p=\dfrac{0.36}{1.8}=0.2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`השלימו את הטבלה. ידוע שהתלמיד שנבחר לומד מדעי המחשב. חשבו את ההסתברות שהוא לומד פיזיקה. ${FRACTION}`,
      hints: [String.raw`$P(A\cap B)=1.2p$ עם ה-$p$ שמצאתם.`, String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}$.`],
      check: { kind: 'numeric', answer: 0.666666667, verify: '(0.40 * 3 * (0.36 / (0.40 * 3 + 0.60))) / 0.36' },
      short: String.raw`$P(A\cap B)=1.2\cdot 0.2=0.24$, ולכן $P(A/B)=\dfrac{0.24}{0.36}=\dfrac23$.`,
      full: [
        String.raw`$P(A\cap B)=1.2\cdot 0.2=0.24$ ו-$P(\overline{A}\cap B)=0.6\cdot 0.2=0.12$.`,
        String.raw`שאר המשבצות: $P(A\cap\overline{B})=0.4-0.24=0.16$, $P(\overline{A}\cap\overline{B})=0.6-0.12=0.48$.`,
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{0.24}{0.36}=\dfrac23\approx 0.667$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות שהתלמיד לומד **בדיוק אחד** משני המקצועות.`,
      hints: [String.raw`אלה שתי משבצות בטבלה: "פיזיקה / לא מחשבים" ו"לא פיזיקה / מחשבים".`],
      check: { kind: 'numeric', answer: 0.28, verify: '(0.40 - 0.40 * 3 * (0.36 / (0.40 * 3 + 0.60))) + (0.36 - 0.40 * 3 * (0.36 / (0.40 * 3 + 0.60)))' },
      short: String.raw`$P(A\cap\overline{B})+P(\overline{A}\cap B)=0.16+0.12=0.28$.`,
      full: [
        String.raw`רק פיזיקה: $P(A\cap\overline{B})=0.16$. רק מדעי המחשב: $P(\overline{A}\cap B)=0.12$.`,
        String.raw`המאורעות זרים, ולכן $P=0.16+0.12=0.28$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`ידוע שהתלמיד שנבחר לומד **לפחות אחד** משני המקצועות. חשבו את ההסתברות שהוא לומד פיזיקה. ${FRACTION}`,
      hints: [
        String.raw`התנאי הוא $A\cup B$. חשבו את ההסתברות שלו בעזרת המשלים: "אינו לומד אף אחד מהמקצועות".`,
        String.raw`המאורע $A$ מוכל ב-$A\cup B$, ולכן ההסתברות היא $\dfrac{P(A)}{P(A\cup B)}$.`,
      ],
      check: { kind: 'numeric', answer: 0.769230769, verify: '0.40 / (0.40 + 0.36 - 0.40 * 3 * (0.36 / (0.40 * 3 + 0.60)))' },
      short: String.raw`$P(A\cup B)=1-0.48=0.52$, ולכן $P=\dfrac{0.40}{0.52}=\dfrac{10}{13}\approx 0.769$.`,
      full: [
        String.raw`$P(A\cup B)=1-P(\overline{A}\cap\overline{B})=1-0.48=0.52$.`,
        String.raw`כל תלמיד פיזיקה לומד לפחות אחד מהמקצועות, ולכן $A\cap(A\cup B)=A$.`,
        String.raw`$P(A/A\cup B)=\dfrac{P(A)}{P(A\cup B)}=\dfrac{0.40}{0.52}=\dfrac{10}{13}\approx 0.769$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`האם המאורעות "התלמיד לומד פיזיקה" ו"התלמיד לומד מדעי המחשב" תלויים? בחרו את התשובה עם הנימוק הנכון.`,
      hints: [String.raw`השוו את $P(B/A)$ ל-$P(B)$, או את $P(A\cap B)$ למכפלה $P(A)\cdot P(B)$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`תלויים, כי $P(A\cap B)\ne P(A)\cdot P(B)$`,
          String.raw`בלתי תלויים, כי $P(A)+P(B)<1$`,
          String.raw`תלויים, כי $P(A)\ne P(B)$`,
          String.raw`בלתי תלויים, כי יש תלמידים שלומדים רק אחד מהמקצועות`,
        ],
        correct: 0,
      },
      short: String.raw`$P(A)\cdot P(B)=0.4\cdot 0.36=0.144\ne 0.24=P(A\cap B)$: המאורעות תלויים.`,
      full: [
        String.raw`$P(A)\cdot P(B)=0.4\cdot 0.36=0.144$, ואילו $P(A\cap B)=0.24$.`,
        String.raw`הערכים שונים, ולכן המאורעות תלויים.`,
        String.raw`אפשר לראות זאת גם ישירות מהנתון: $P(B/A)=3p=0.6$ ואילו $P(B/\overline{A})=0.2$. אילו המאורעות היו בלתי תלויים, שני השיעורים היו שווים.`,
      ],
    },
  ],
};

export const probTablesIndependence: ExerciseSet = {
  id: 'prob-tables-independence',
  questionnaire: '35581',
  title: 'טבלאות ותלות בין מאורעות',
  topicIds: ['probability'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
