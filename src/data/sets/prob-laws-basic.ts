import type { Exercise, ExerciseSet, GeoDiagram, Pt, TreeNode } from './types';

/**
 * סט: חוקי ההסתברות (שאלון 35581, שאלה 3).
 * מרחב מדגם, מאורע משלים, איחוד וחיתוך, חישובים בסיסיים בקוביות, מטבעות וכדורים.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 */

const T = 'probability';
const S = ['probability-basics'];
const FRACTION = 'אפשר לרשום את התשובה כשבר.';

/* ---------- diagram helpers ---------- */

/** Two overlapping circles in a frame; `regions` = [only left, both, only right, outside]. */
function venn(left: string, right: string, regions?: [string, string, string, string]): GeoDiagram {
  const labels: GeoDiagram['labels'] = [
    { at: [-2.9, 2.35], text: left },
    { at: [2.9, 2.35], text: right },
  ];
  if (regions) {
    labels.push({ at: [-2.1, 0], text: regions[0] }, { at: [0, 0], text: regions[1] }, { at: [2.1, 0], text: regions[2] }, { at: [3.9, -2.3], text: regions[3] });
  }
  return {
    kind: 'geo',
    points: { P: [-4.8, -2.9], Q: [4.8, -2.9], R: [4.8, 2.9], U: [-4.8, 2.9] },
    polygons: [['P', 'Q', 'R', 'U']],
    hideNames: ['P', 'Q', 'R', 'U'],
    circles: [
      { center: [-1.2, 0], radius: 2 },
      { center: [1.2, 0], radius: 2 },
    ],
    labels,
  };
}

/** The 36 outcomes of two dice as a grid of dots; `mark` circles the chosen outcomes. */
function diceGrid(mark?: (first: number, second: number) => boolean): GeoDiagram {
  const points: Record<string, Pt> = { Z: [-0.6, -0.4] };
  const dots: string[] = [];
  const circles: NonNullable<GeoDiagram['circles']> = [];
  const labels: NonNullable<GeoDiagram['labels']> = [
    { at: [3.5, -0.4], text: 'קוביה ראשונה' },
    { at: [0.5, 6.8], text: 'קוביה שנייה' },
  ];
  for (let i = 1; i <= 6; i += 1) {
    labels.push({ at: [i, 0.3], text: String(i) }, { at: [0.2, i], text: String(i) });
    for (let j = 1; j <= 6; j += 1) {
      const name = `d${i}${j}`;
      points[name] = [i, j];
      dots.push(name);
      if (mark?.(i, j)) circles.push({ center: [i, j], radius: 0.3 });
    }
  }
  points.Y = [6.6, 6.9];
  return { kind: 'geo', points, dots, circles, labels, hideNames: Object.keys(points) };
}

/** mathjs: the probability that two dice (i, j) satisfy `cond`, by counting the 36 outcomes. */
const twoDice = (cond: string) => `sum(map([1,2,3,4,5,6], f(i) = sum(map([1,2,3,4,5,6], g(j) = (${cond}) ? 1 : 0)))) / 36`;

/** mathjs: the probability that a number k drawn from 1..30 satisfies `cond`. */
const upTo30 = (cond: string) => `sum(map(1:30, f(k) = (${cond}) ? 1 : 0)) / 30`;

const coinTree = (depth: number): TreeNode[] => ['ע', 'פ'].map((label) => (depth > 1 ? { label, children: coinTree(depth - 1) } : { label }));

/* ---------- level 1 ---------- */

const e1: Exercise = {
  id: 'plb-1',
  level: 1,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`מטילים מטבע הוגן (עץ או פלי) וקוביית משחק הוגנת. בשרטוט מוצג מרחב המדגם: כל נקודה היא תוצאה אפשרית אחת של הניסוי.`,
  diagram: (() => {
    const points: Record<string, Pt> = { Z: [-1.2, -0.2], Y: [6.6, 2.6] };
    const dots: string[] = [];
    const labels: NonNullable<GeoDiagram['labels']> = [
      { at: [-0.3, 2], text: 'עץ' },
      { at: [-0.3, 1], text: 'פלי' },
    ];
    for (let i = 1; i <= 6; i += 1) {
      labels.push({ at: [i, 0.2], text: String(i) });
      for (let j = 1; j <= 2; j += 1) {
        points[`c${i}${j}`] = [i, j];
        dots.push(`c${i}${j}`);
      }
    }
    return { kind: 'geo', points, dots, labels, hideNames: Object.keys(points) } satisfies GeoDiagram;
  })(),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהמטבע ייפול על "עץ" וגם בקוביה יתקבל מספר זוגי. ${FRACTION}`,
      hints: [
        String.raw`כמה תוצאות יש במרחב המדגם? כל תוצאה היא זוג: צד של המטבע ומספר בקוביה.`,
        String.raw`כל התוצאות שוות הסתברות, ולכן ההסתברות היא מספר התוצאות המתאימות חלקי מספר כל התוצאות. ספרו את התוצאות שבהן המטבע "עץ" והמספר זוגי.`,
      ],
      check: { kind: 'numeric', answer: 0.25, verify: '3 / (2 * 6)' },
      short: String.raw`במרחב המדגם $2\cdot 6=12$ תוצאות שוות הסתברות, ו-3 מהן מתאימות: $P=\dfrac{3}{12}=\dfrac14$.`,
      full: [
        String.raw`מרחב המדגם: לכל אחד מ-2 צדי המטבע מתאימות 6 תוצאות של הקוביה, ולכן יש $2\cdot 6=12$ תוצאות, וכולן שוות הסתברות.`,
        String.raw`התוצאות המתאימות למאורע: (עץ, 2), (עץ, 4), (עץ, 6). יש 3 כאלה.`,
        String.raw`$P=\dfrac{3}{12}=\dfrac14=0.25$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'plb-2',
  level: 1,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`בכד יש 5 כדורים אדומים, 4 כדורים כחולים ו-3 כדורים ירוקים (ראו שרטוט). מוציאים מהכד כדור אחד באקראי.`,
  diagram: (() => {
    const points: Record<string, Pt> = { Z: [-2.6, 0.4], Y: [5.6, 3.6] };
    const dots: string[] = [];
    const rows: Array<[number, number]> = [
      [3, 5],
      [2, 4],
      [1, 3],
    ];
    for (const [y, count] of rows) {
      for (let i = 1; i <= count; i += 1) {
        points[`b${y}${i}`] = [i, y];
        dots.push(`b${y}${i}`);
      }
    }
    return {
      kind: 'geo',
      points,
      dots,
      hideNames: Object.keys(points),
      labels: [
        { at: [-1, 3], text: 'אדומים' },
        { at: [-1, 2], text: 'כחולים' },
        { at: [-1, 1], text: 'ירוקים' },
      ],
    } satisfies GeoDiagram;
  })(),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהכדור שהוצא **אינו** ירוק.`,
      hints: [
        String.raw`המאורע "הכדור אינו ירוק" הוא המאורע המשלים של "הכדור ירוק".`,
        String.raw`$P(\overline{A})=1-P(A)$. חשבו קודם את ההסתברות להוציא כדור ירוק.`,
      ],
      check: { kind: 'numeric', answer: 0.75, verify: '1 - 3 / (5 + 4 + 3)' },
      short: String.raw`מאורע משלים: $P=1-\dfrac{3}{12}=\dfrac{9}{12}=\dfrac34$.`,
      full: [
        String.raw`בכד $5+4+3=12$ כדורים, ולכל כדור אותה הסתברות לצאת.`,
        String.raw`נסמן ב-$A$ את המאורע "הכדור ירוק": $P(A)=\dfrac{3}{12}=\dfrac14$.`,
        String.raw`המאורע "הכדור אינו ירוק" הוא המשלים: $P(\overline{A})=1-P(A)=1-\dfrac14=\dfrac34$.`,
        String.raw`בדיקה בספירה ישירה: 9 כדורים אינם ירוקים (5 אדומים ו-4 כחולים), ואכן $\dfrac{9}{12}=\dfrac34$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'plb-3',
  level: 1,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`מטילים מטבע הוגן שלוש פעמים. בשרטוט מוצגות כל התוצאות האפשריות (ע = עץ, פ = פלי): כל מסלול מהשורש עד לקצה הוא תוצאה אחת של הניסוי.`,
  diagram: { kind: 'tree', branches: coinTree(3) },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהתוצאה "עץ" תתקבל **לפחות פעמיים**.`,
      hints: [
        String.raw`כמה מסלולים יש בסך הכול? לכולם אותה הסתברות.`,
        String.raw`"לפחות פעמיים" פירושו בדיוק פעמיים או שלוש פעמים. ספרו את המסלולים המתאימים.`,
      ],
      check: { kind: 'numeric', answer: 0.5, verify: '(nCr(3, 2) + nCr(3, 3)) / 2^3' },
      short: String.raw`במרחב המדגם $2^3=8$ תוצאות, ו-4 מהן מתאימות (שלוש עם שני "עץ" ואחת עם שלושה): $P=\dfrac48=\dfrac12$.`,
      full: [
        String.raw`בכל הטלה 2 תוצאות אפשריות, ולכן במרחב המדגם $2\cdot 2\cdot 2=8$ תוצאות שוות הסתברות.`,
        String.raw`בדיוק שני "עץ": (עץ, עץ, פלי), (עץ, פלי, עץ), (פלי, עץ, עץ). שלוש תוצאות.`,
        String.raw`שלושה "עץ": (עץ, עץ, עץ). תוצאה אחת.`,
        String.raw`בסך הכול $3+1=4$ תוצאות מתאימות, ולכן $P=\dfrac48=\dfrac12$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'plb-4',
  level: 1,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`$A$ ו-$B$ הם שני מאורעות באותו מרחב מדגם (ראו שרטוט). נתון: $P(A)=0.5$, $P(B)=0.4$ ו-$P(A\cap B)=0.15$.`,
  diagram: venn('A', 'B'),
  solutionDiagram: venn('A', 'B', ['0.35', '0.15', '0.25', '0.25']),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $P(A\cup B)$.`,
      hints: [
        String.raw`אם מחברים את $P(A)$ ואת $P(B)$, איזה חלק נספר פעמיים?`,
        String.raw`נוסחת האיחוד: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`,
      ],
      check: { kind: 'numeric', answer: 0.75, verify: '0.5 + 0.4 - 0.15' },
      short: String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)=0.5+0.4-0.15=0.75$.`,
      full: [
        String.raw`בסכום $P(A)+P(B)$ החיתוך $A\cap B$ נספר פעמיים (פעם בתוך $A$ ופעם בתוך $B$), ולכן מחסירים אותו פעם אחת.`,
        String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)=0.5+0.4-0.15=0.75$.`,
      ],
    },
  ],
};

/* ---------- level 2 ---------- */

const e5: Exercise = {
  id: 'plb-5',
  level: 2,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`מטילים שתי קוביות משחק הוגנות. בשרטוט מוצג מרחב המדגם: כל נקודה מייצגת זוג תוצאות (קוביה ראשונה, קוביה שנייה). ${FRACTION}`,
  diagram: diceGrid(),
  solutionDiagram: diceGrid((i, j) => i + j === 8),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שסכום התוצאות בשתי הקוביות יהיה 8.`,
      hints: [
        String.raw`במרחב המדגם $6\cdot 6=36$ תוצאות שוות הסתברות. שימו לב: $(2,6)$ ו-$(6,2)$ הן שתי תוצאות שונות.`,
        String.raw`רשמו את כל הזוגות שסכומם 8, החל מ-$(2,6)$.`,
      ],
      check: { kind: 'numeric', answer: 0.138888889, verify: twoDice('i + j == 8') },
      short: String.raw`הזוגות $(2,6),(3,5),(4,4),(5,3),(6,2)$: 5 תוצאות מתוך 36, ולכן $P=\dfrac{5}{36}\approx 0.139$.`,
      full: [
        String.raw`במרחב המדגם $6\cdot 6=36$ תוצאות שוות הסתברות.`,
        String.raw`הזוגות שסכומם 8: $(2,6),(3,5),(4,4),(5,3),(6,2)$. יש 5 כאלה (בשרטוט הפתרון הם מסומנים בעיגול).`,
        String.raw`$P=\dfrac{5}{36}\approx 0.139$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שסכום התוצאות יהיה **לפחות** 10.`,
      hints: [
        String.raw`"לפחות 10" פירושו שהסכום הוא 10, 11 או 12.`,
        String.raw`ספרו את הזוגות לכל סכום בנפרד וחברו: המאורעות "הסכום 10", "הסכום 11" ו-"הסכום 12" זרים זה לזה.`,
      ],
      check: { kind: 'numeric', answer: 0.166666667, verify: twoDice('i + j >= 10') },
      short: String.raw`סכום 10: 3 זוגות, סכום 11: 2 זוגות, סכום 12: זוג אחד. $P=\dfrac{6}{36}=\dfrac16$.`,
      full: [
        String.raw`סכום 10: $(4,6),(5,5),(6,4)$, שלושה זוגות.`,
        String.raw`סכום 11: $(5,6),(6,5)$, שני זוגות. סכום 12: $(6,6)$, זוג אחד.`,
        String.raw`המאורעות זרים, ולכן מחברים: $3+2+1=6$ תוצאות מתאימות.`,
        String.raw`$P=\dfrac{6}{36}=\dfrac16\approx 0.167$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות שבשתי הקוביות יתקבלו תוצאות **שונות** זו מזו.`,
      hints: [
        String.raw`מהו המאורע המשלים של "התוצאות שונות"? קל יותר לספור אותו.`,
        String.raw`יש 6 תוצאות שבהן שתי הקוביות מראות אותו מספר. השתמשו ב-$P(\overline{A})=1-P(A)$.`,
      ],
      check: { kind: 'numeric', answer: 0.833333333, verify: twoDice('i != j') },
      short: String.raw`המשלים הוא "אותה תוצאה בשתי הקוביות" (6 זוגות): $P=1-\dfrac{6}{36}=\dfrac56$.`,
      full: [
        String.raw`המאורע המשלים: שתי הקוביות מראות אותו מספר. הזוגות: $(1,1),(2,2),\dots,(6,6)$, כלומר 6 תוצאות.`,
        String.raw`הסתברות המשלים: $\dfrac{6}{36}=\dfrac16$.`,
        String.raw`$P=1-\dfrac16=\dfrac56\approx 0.833$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'plb-6',
  level: 2,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`בשכבה 80 תלמידים. 45 מהם משתתפים בחוג ספורט, 30 משתתפים בחוג מוזיקה, ו-12 משתתפים בשני החוגים (ראו שרטוט). בוחרים באקראי תלמיד אחד מהשכבה.`,
  diagram: venn('ספורט', 'מוזיקה'),
  solutionDiagram: venn('ספורט', 'מוזיקה', ['33', '12', '18', '17']),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהתלמיד משתתף **לפחות באחד** מהחוגים.`,
      hints: [
        String.raw`"לפחות באחד מהחוגים" הוא האיחוד של שני המאורעות. מי נספר פעמיים בסכום $45+30$?`,
        String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$, כאשר כל הסתברות היא מספר התלמידים המתאימים חלקי 80.`,
      ],
      check: { kind: 'numeric', answer: 0.7875, verify: '(45 + 30 - 12) / 80' },
      short: String.raw`$P=\dfrac{45+30-12}{80}=\dfrac{63}{80}=0.7875$.`,
      full: [
        String.raw`נסמן: $A$ = "משתתף בחוג ספורט", $B$ = "משתתף בחוג מוזיקה". $P(A)=\dfrac{45}{80}$, $P(B)=\dfrac{30}{80}$, $P(A\cap B)=\dfrac{12}{80}$.`,
        String.raw`$P(A\cup B)=\dfrac{45}{80}+\dfrac{30}{80}-\dfrac{12}{80}=\dfrac{63}{80}=0.7875$.`,
        String.raw`12 התלמידים שבשני החוגים נספרו גם ב-45 וגם ב-30, ולכן הפחתנו אותם פעם אחת.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שהתלמיד אינו משתתף באף אחד מהחוגים.`,
      hints: [String.raw`זהו המאורע המשלים של המאורע מסעיף א.`, String.raw`$P(\overline{A\cup B})=1-P(A\cup B)$.`],
      check: { kind: 'numeric', answer: 0.2125, verify: '1 - (45 + 30 - 12) / 80' },
      short: String.raw`משלים של האיחוד: $P=1-\dfrac{63}{80}=\dfrac{17}{80}=0.2125$.`,
      full: [
        String.raw`"אינו משתתף באף חוג" הוא המשלים של "משתתף לפחות בחוג אחד".`,
        String.raw`$P=1-P(A\cup B)=1-\dfrac{63}{80}=\dfrac{17}{80}=0.2125$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות שהתלמיד משתתף **בדיוק באחד** מהחוגים.`,
      hints: [
        String.raw`כמה תלמידים משתתפים רק בספורט? כמה רק במוזיקה?`,
        String.raw`אפשר גם להחסיר מהאיחוד את החיתוך: $P(A\cup B)-P(A\cap B)$.`,
      ],
      check: { kind: 'numeric', answer: 0.6375, verify: '((45 - 12) + (30 - 12)) / 80' },
      short: String.raw`רק ספורט: $33$, רק מוזיקה: $18$. $P=\dfrac{33+18}{80}=\dfrac{51}{80}=0.6375$.`,
      full: [
        String.raw`רק ספורט: $45-12=33$ תלמידים. רק מוזיקה: $30-12=18$ תלמידים.`,
        String.raw`שני המאורעות זרים, ולכן $P=\dfrac{33+18}{80}=\dfrac{51}{80}=0.6375$.`,
        String.raw`דרך נוספת: $P(A\cup B)-P(A\cap B)=\dfrac{63}{80}-\dfrac{12}{80}=\dfrac{51}{80}$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'plb-7',
  level: 2,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`בכד 30 כדורים, הממוספרים מ-1 עד 30 (ראו שרטוט). מוציאים באקראי כדור אחד. נסמן: $A$ = "המספר שעל הכדור מתחלק ב-3", $B$ = "המספר שעל הכדור מתחלק ב-4". ${FRACTION}`,
  diagram: (() => {
    const labels: NonNullable<GeoDiagram['labels']> = [];
    for (let k = 1; k <= 30; k += 1) labels.push({ at: [((k - 1) % 10) + 1, 3 - Math.floor((k - 1) / 10)], text: String(k) });
    return {
      kind: 'geo',
      points: { P: [0.2, 0.3], Q: [10.8, 0.3], R: [10.8, 3.7], U: [0.2, 3.7] },
      polygons: [['P', 'Q', 'R', 'U']],
      hideNames: ['P', 'Q', 'R', 'U'],
      labels,
    } satisfies GeoDiagram;
  })(),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $P(A\cap B)$.`,
      hints: [
        String.raw`$A\cap B$: המספר מתחלק גם ב-3 וגם ב-4.`,
        String.raw`מספר שמתחלק גם ב-3 וגם ב-4 מתחלק ב-12. אילו מספרים כאלה יש עד 30?`,
      ],
      check: { kind: 'numeric', answer: 0.0666666667, verify: upTo30('mod(k, 3) == 0 and mod(k, 4) == 0') },
      short: String.raw`המספרים המתחלקים ב-12 עד 30 הם 12 ו-24: $P(A\cap B)=\dfrac{2}{30}=\dfrac{1}{15}$.`,
      full: [
        String.raw`מספר שמתחלק גם ב-3 וגם ב-4 מתחלק ב-12.`,
        String.raw`בין 1 ל-30 יש שני מספרים כאלה: 12 ו-24.`,
        String.raw`$P(A\cap B)=\dfrac{2}{30}=\dfrac{1}{15}\approx 0.067$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $P(A\cup B)$.`,
      hints: [
        String.raw`כמה מספרים עד 30 מתחלקים ב-3? כמה מתחלקים ב-4?`,
        String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$, עם החיתוך מסעיף א.`,
      ],
      check: { kind: 'numeric', answer: 0.5, verify: upTo30('mod(k, 3) == 0 or mod(k, 4) == 0') },
      short: String.raw`$P(A)=\dfrac{10}{30}$, $P(B)=\dfrac{7}{30}$, ולכן $P(A\cup B)=\dfrac{10+7-2}{30}=\dfrac{15}{30}=\dfrac12$.`,
      full: [
        String.raw`מתחלקים ב-3: $3,6,\dots,30$, כלומר 10 מספרים. $P(A)=\dfrac{10}{30}$.`,
        String.raw`מתחלקים ב-4: $4,8,12,16,20,24,28$, כלומר 7 מספרים. $P(B)=\dfrac{7}{30}$.`,
        String.raw`$P(A\cup B)=\dfrac{10}{30}+\dfrac{7}{30}-\dfrac{2}{30}=\dfrac{15}{30}=\dfrac12$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות שהמספר מתחלק ב-3 אך **אינו** מתחלק ב-4, כלומר את $P(A\cap\overline{B})$.`,
      hints: [
        String.raw`המאורע $A$ מתחלק לשני חלקים זרים: המספרים ב-$A$ שגם ב-$B$, והמספרים ב-$A$ שאינם ב-$B$.`,
        String.raw`$P(A\cap\overline{B})=P(A)-P(A\cap B)$.`,
      ],
      check: { kind: 'numeric', answer: 0.266666667, verify: upTo30('mod(k, 3) == 0 and mod(k, 4) != 0') },
      short: String.raw`$P(A\cap\overline{B})=P(A)-P(A\cap B)=\dfrac{10}{30}-\dfrac{2}{30}=\dfrac{8}{30}=\dfrac{4}{15}$.`,
      full: [
        String.raw`מתוך 10 המספרים שמתחלקים ב-3, שניים (12 ו-24) מתחלקים גם ב-4.`,
        String.raw`נשארים $10-2=8$ מספרים: $3,6,9,15,18,21,27,30$.`,
        String.raw`$P(A\cap\overline{B})=\dfrac{8}{30}=\dfrac{4}{15}\approx 0.267$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'plb-8',
  level: 2,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`$A$ ו-$B$ הם שני מאורעות באותו מרחב מדגם (ראו שרטוט). נתון: $P(A)=0.5$, $P(\overline{B})=0.6$ ו-$P(A\cup B)=0.8$.`,
  diagram: venn('A', 'B'),
  solutionDiagram: venn('A', 'B', ['0.4', '0.1', '0.3', '0.2']),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $P(B)$.`,
      hints: [String.raw`$\overline{B}$ הוא המאורע המשלים של $B$.`, String.raw`$P(B)=1-P(\overline{B})$.`],
      check: { kind: 'numeric', answer: 0.4, verify: '1 - 0.6' },
      short: String.raw`$P(B)=1-P(\overline{B})=1-0.6=0.4$.`,
      full: [String.raw`מאורע ומשלימו: $P(B)+P(\overline{B})=1$.`, String.raw`$P(B)=1-0.6=0.4$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $P(A\cap B)$.`,
      hints: [
        String.raw`באיזו נוסחה מופיעים יחד $P(A)$, $P(B)$, $P(A\cup B)$ ו-$P(A\cap B)$?`,
        String.raw`הציבו בנוסחת האיחוד $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ ובודדו את החיתוך.`,
      ],
      check: { kind: 'numeric', answer: 0.1, verify: '0.5 + (1 - 0.6) - 0.8' },
      short: String.raw`מנוסחת האיחוד: $P(A\cap B)=P(A)+P(B)-P(A\cup B)=0.5+0.4-0.8=0.1$.`,
      full: [
        String.raw`נוסחת האיחוד: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`,
        String.raw`מציבים: $0.8=0.5+0.4-P(A\cap B)$.`,
        String.raw`$P(A\cap B)=0.9-0.8=0.1$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות ש-$B$ מתרחש ו-$A$ אינו מתרחש, כלומר את $P(\overline{A}\cap B)$.`,
      hints: [
        String.raw`התבוננו בשרטוט: העיגול של $B$ מורכב מהחיתוך ומהחלק של $B$ שמחוץ ל-$A$.`,
        String.raw`$P(\overline{A}\cap B)=P(B)-P(A\cap B)$.`,
      ],
      check: { kind: 'numeric', answer: 0.3, verify: '(1 - 0.6) - (0.5 + (1 - 0.6) - 0.8)' },
      short: String.raw`$P(\overline{A}\cap B)=P(B)-P(A\cap B)=0.4-0.1=0.3$.`,
      full: [
        String.raw`המאורע $B$ הוא איחוד של שני מאורעות זרים: $A\cap B$ ו-$\overline{A}\cap B$.`,
        String.raw`לכן $P(B)=P(A\cap B)+P(\overline{A}\cap B)$.`,
        String.raw`$P(\overline{A}\cap B)=0.4-0.1=0.3$.`,
        String.raw`בדיקה: $P(A)+P(\overline{A}\cap B)=0.5+0.3=0.8=P(A\cup B)$.`,
      ],
    },
  ],
};

/* ---------- level 3 ---------- */

const e9: Exercise = {
  id: 'plb-9',
  level: 3,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`מטילים שתי קוביות משחק הוגנות (ראו שרטוט של מרחב המדגם). נסמן: $A$ = "מכפלת שתי התוצאות היא מספר זוגי", $B$ = "סכום שתי התוצאות גדול מ-8". ${FRACTION}`,
  diagram: diceGrid(),
  solutionDiagram: diceGrid((i, j) => i + j > 8),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $P(A)$.`,
      hints: [
        String.raw`מתי מכפלה של שני מספרים שלמים היא אי-זוגית?`,
        String.raw`המאורע המשלים $\overline{A}$ הוא "שתי התוצאות אי-זוגיות". ספרו אותו, ואז $P(A)=1-P(\overline{A})$.`,
      ],
      check: { kind: 'numeric', answer: 0.75, verify: twoDice('mod(i * j, 2) == 0') },
      short: String.raw`המשלים: שתי התוצאות אי-זוגיות, $3\cdot 3=9$ זוגות. $P(A)=1-\dfrac{9}{36}=\dfrac34$.`,
      full: [
        String.raw`מכפלה היא אי-זוגית רק כאשר שני הגורמים אי-זוגיים. לכן $\overline{A}$ = "שתי התוצאות אי-זוגיות".`,
        String.raw`לכל קוביה 3 תוצאות אי-זוגיות ($1,3,5$), ולכן ב-$\overline{A}$ יש $3\cdot 3=9$ תוצאות: $P(\overline{A})=\dfrac{9}{36}=\dfrac14$.`,
        String.raw`$P(A)=1-\dfrac14=\dfrac34$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $P(B)$.`,
      hints: [String.raw`"גדול מ-8" פירושו שהסכום הוא 9, 10, 11 או 12.`, String.raw`ספרו את הזוגות לכל סכום: לסכום 9 יש 4 זוגות.`],
      check: { kind: 'numeric', answer: 0.277777778, verify: twoDice('i + j > 8') },
      short: String.raw`סכום 9, 10, 11, 12: $4+3+2+1=10$ זוגות. $P(B)=\dfrac{10}{36}=\dfrac{5}{18}$.`,
      full: [
        String.raw`סכום 9: $(3,6),(4,5),(5,4),(6,3)$, ארבעה זוגות.`,
        String.raw`סכום 10: $(4,6),(5,5),(6,4)$. סכום 11: $(5,6),(6,5)$. סכום 12: $(6,6)$.`,
        String.raw`בסך הכול $4+3+2+1=10$ תוצאות (מסומנות בעיגול בשרטוט הפתרון).`,
        String.raw`$P(B)=\dfrac{10}{36}=\dfrac{5}{18}\approx 0.278$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $P(A\cap B)$.`,
      hints: [
        String.raw`עברו על התוצאות של $B$ מסעיף ב, ובדקו באילו מהן המכפלה זוגית.`,
        String.raw`קל יותר לחפש בין התוצאות של $B$ את אלה שבהן שתי התוצאות אי-זוגיות, ולהוריד אותן.`,
      ],
      check: { kind: 'numeric', answer: 0.25, verify: twoDice('mod(i * j, 2) == 0 and i + j > 8') },
      short: String.raw`מבין 10 התוצאות של $B$ רק ב-$(5,5)$ המכפלה אי-זוגית: $P(A\cap B)=\dfrac{9}{36}=\dfrac14$.`,
      full: [
        String.raw`ב-$B$ יש 10 תוצאות (סעיף ב). מחפשים בהן את התוצאות שבהן שני המספרים אי-זוגיים.`,
        String.raw`התוצאה היחידה כזו היא $(5,5)$: בשאר התוצאות מופיע 4 או 6.`,
        String.raw`לכן ב-$A\cap B$ יש $10-1=9$ תוצאות, ו-$P(A\cap B)=\dfrac{9}{36}=\dfrac14$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את ההסתברות שלפחות אחד מהמאורעות $A$, $B$ יתרחש.`,
      hints: [
        String.raw`"לפחות אחד מהמאורעות" הוא האיחוד $A\cup B$.`,
        String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$, עם התוצאות של הסעיפים הקודמים.`,
      ],
      check: { kind: 'numeric', answer: 0.777777778, verify: twoDice('mod(i * j, 2) == 0 or i + j > 8') },
      short: String.raw`$P(A\cup B)=\dfrac{27}{36}+\dfrac{10}{36}-\dfrac{9}{36}=\dfrac{28}{36}=\dfrac79$.`,
      full: [
        String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)=\dfrac{27}{36}+\dfrac{10}{36}-\dfrac{9}{36}=\dfrac{28}{36}=\dfrac79\approx 0.778$.`,
        String.raw`בדיקה דרך המשלים: אף אחד מהמאורעות אינו מתרחש כאשר שתי התוצאות אי-זוגיות והסכום לכל היותר 8. יש 9 זוגות אי-זוגיים, ורק $(5,5)$ נותן סכום גדול מ-8, ולכן נשארים 8 זוגות: $1-\dfrac{8}{36}=\dfrac{28}{36}$.`,
      ],
    },
  ],
};

const urn = (red: string, blue: string, green: string): GeoDiagram => ({
  kind: 'geo',
  points: { P: [-4, 3], Q: [-4, -2], R: [4, -2], U: [4, 3] },
  segments: [
    ['P', 'Q'],
    ['Q', 'R'],
    ['R', 'U'],
  ],
  hideNames: ['P', 'Q', 'R', 'U'],
  labels: [
    { at: [-2.5, 1], text: 'אדומים' },
    { at: [0, 1], text: 'כחולים' },
    { at: [2.5, 1], text: 'ירוקים' },
    { at: [-2.5, 0], text: red },
    { at: [0, 0], text: blue },
    { at: [2.5, 0], text: green },
  ],
});

const e10: Exercise = {
  id: 'plb-10',
  level: 3,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`בכד יש כדורים אדומים, כחולים וירוקים בלבד. מספר הכדורים הכחולים גדול ב-4 ממספר הכדורים האדומים, ומספר הכדורים הירוקים גדול פי 2 ממספר הכדורים האדומים (בשרטוט $x$ מסמן את מספר הכדורים האדומים). מוציאים מהכד כדור אחד באקראי. ההסתברות שהכדור כחול היא $0.3$.`,
  diagram: urn('x', 'x + 4', '2x'),
  solutionDiagram: urn('14', '18', '28'),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את מספר הכדורים האדומים בכד.`,
      hints: [
        String.raw`הביעו באמצעות $x$ את מספר הכדורים הכחולים ואת מספר כל הכדורים בכד.`,
        String.raw`ההסתברות להוציא כדור כחול היא מספר הכחולים חלקי מספר כל הכדורים: $\dfrac{x+4}{4x+4}=0.3$.`,
      ],
      check: { kind: 'numeric', answer: 14, verify: "root('(x + 4) / (x + (x + 4) + 2 * x) - 0.3', 1, 100)" },
      short: String.raw`$\dfrac{x+4}{4x+4}=0.3$, ומכאן $x=14$ כדורים אדומים.`,
      full: [
        String.raw`נסמן ב-$x$ את מספר האדומים. כחולים: $x+4$. ירוקים: $2x$. בסך הכול: $x+(x+4)+2x=4x+4$.`,
        String.raw`$P=\dfrac{x+4}{4x+4}=0.3$.`,
        String.raw`$x+4=0.3(4x+4)=1.2x+1.2$, ולכן $0.2x=2.8$ ו-$x=14$.`,
        String.raw`בכד 14 אדומים, 18 כחולים ו-28 ירוקים, בסך הכול 60. בדיקה: $\dfrac{18}{60}=0.3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שהכדור שהוצא אינו ירוק. ${FRACTION}`,
      hints: [String.raw`מצאו את מספר הירוקים ואת מספר כל הכדורים, והשתמשו במאורע המשלים.`, String.raw`$P=1-\dfrac{28}{60}$.`],
      check: { kind: 'numeric', answer: 0.533333333, verify: '1 - 2 * 14 / (4 * 14 + 4)' },
      short: String.raw`$P=1-\dfrac{28}{60}=\dfrac{32}{60}=\dfrac{8}{15}$.`,
      full: [
        String.raw`בכד 60 כדורים, מהם $2\cdot 14=28$ ירוקים: ההסתברות לכדור ירוק היא $\dfrac{28}{60}$.`,
        String.raw`מאורע משלים: $P=1-\dfrac{28}{60}=\dfrac{32}{60}=\dfrac{8}{15}\approx 0.533$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`על חלק מהכדורים מצויר כוכב: על חצי מהכדורים האדומים, על שליש מהכדורים הכחולים ועל רבע מהכדורים הירוקים. חשבו את ההסתברות שהכדור שהוצא הוא אדום **או** שמצויר עליו כוכב.`,
      hints: [
        String.raw`כמה כדורים עם כוכב יש בכד? כמה מהם אדומים?`,
        String.raw`נוסחת האיחוד: מחברים את ההסתברות לכדור אדום ואת ההסתברות לכדור עם כוכב, ומחסירים את ההסתברות לכדור אדום עם כוכב.`,
      ],
      check: { kind: 'numeric', answer: 0.45, verify: '(14 + (14 + 4) / 3 + 2 * 14 / 4) / (4 * 14 + 4)' },
      short: String.raw`כוכב: $7+6+7=20$ כדורים, מהם 7 אדומים. $P=\dfrac{14+20-7}{60}=\dfrac{27}{60}=0.45$.`,
      full: [
        String.raw`כדורים עם כוכב: $\dfrac12\cdot 14=7$ אדומים, $\dfrac13\cdot 18=6$ כחולים, $\dfrac14\cdot 28=7$ ירוקים. בסך הכול 20.`,
        String.raw`נסמן: $R$ = "הכדור אדום", $K$ = "על הכדור מצויר כוכב". $P(R)=\dfrac{14}{60}$, $P(K)=\dfrac{20}{60}$, $P(R\cap K)=\dfrac{7}{60}$.`,
        String.raw`$P(R\cup K)=\dfrac{14}{60}+\dfrac{20}{60}-\dfrac{7}{60}=\dfrac{27}{60}=0.45$.`,
        String.raw`בדיקה בספירה: כל 14 האדומים, ועוד $6+7=13$ כדורים עם כוכב שאינם אדומים, כלומר 27 כדורים.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מוסיפים לכד המקורי $k$ כדורים אדומים. כעת ההסתברות להוציא באקראי כדור אדום היא $0.5$. מצאו את $k$.`,
      hints: [
        String.raw`אחרי ההוספה משתנים גם מספר האדומים וגם מספר כל הכדורים.`,
        String.raw`פתרו את המשוואה $\dfrac{14+k}{60+k}=0.5$.`,
      ],
      check: { kind: 'numeric', answer: 32, verify: "root('(14 + x) / (4 * 14 + 4 + x) - 0.5', 0, 200)" },
      short: String.raw`$\dfrac{14+k}{60+k}=\dfrac12$, ולכן $28+2k=60+k$ ו-$k=32$.`,
      full: [
        String.raw`אחרי ההוספה: $14+k$ אדומים מתוך $60+k$ כדורים.`,
        String.raw`$\dfrac{14+k}{60+k}=\dfrac12$, ולכן $2(14+k)=60+k$.`,
        String.raw`$28+2k=60+k$, ומכאן $k=32$.`,
        String.raw`בדיקה: $46$ אדומים מתוך $92$ כדורים, ואכן $\dfrac{46}{92}=0.5$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'plb-11',
  level: 3,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`מטילים מטבע הוגן ארבע פעמים, ורושמים את התוצאות לפי הסדר (עץ או פלי). נסמן: $A$ = "התקבל עץ בדיוק פעמיים", $B$ = "בהטלה הראשונה ובהטלה האחרונה התקבלה אותה תוצאה". ${FRACTION}`,
  diagram: {
    kind: 'geo',
    points: { Z: [-0.2, -1.1], Y: [8.2, 1.3] },
    hideNames: ['Z', 'Y'],
    circles: [1, 3, 5, 7].map((x) => ({ center: [x, 0] as Pt, radius: 0.8 })),
    labels: [1, 3, 5, 7].flatMap((x, index) => [
      { at: [x, 0] as Pt, text: '?' },
      { at: [x, -1.1] as Pt, text: `הטלה ${index + 1}` },
    ]),
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כמה תוצאות יש במרחב המדגם של הניסוי?`,
      hints: [String.raw`תוצאה של הניסוי היא סדרה של ארבע תוצאות, למשל (עץ, פלי, פלי, עץ).`, String.raw`בכל הטלה 2 אפשרויות, והמספרים נכפלים.`],
      check: { kind: 'numeric', answer: 16, verify: '2^4' },
      short: String.raw`בכל הטלה 2 אפשרויות: $2^4=16$ תוצאות שוות הסתברות.`,
      full: [String.raw`בכל אחת מארבע ההטלות יש 2 תוצאות אפשריות.`, String.raw`מספר הסדרות: $2\cdot 2\cdot 2\cdot 2=2^4=16$, ולכל סדרה אותה הסתברות, $\dfrac{1}{16}$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שיתקבל "פלי" **לפחות פעם אחת**.`,
      hints: [String.raw`מהו המאורע המשלים של "לפחות פלי אחד"?`, String.raw`המשלים הוא "עץ בכל ארבע ההטלות", וזו תוצאה אחת בלבד.`],
      check: { kind: 'numeric', answer: 0.9375, verify: '1 - 1 / 2^4' },
      short: String.raw`המשלים הוא (עץ, עץ, עץ, עץ), תוצאה אחת: $P=1-\dfrac{1}{16}=\dfrac{15}{16}$.`,
      full: [
        String.raw`המאורע המשלים של "לפחות פלי אחד" הוא "אין אף פלי", כלומר עץ בכל ארבע ההטלות.`,
        String.raw`זו תוצאה אחת מתוך 16, ולכן הסתברותה $\dfrac{1}{16}$.`,
        String.raw`$P=1-\dfrac{1}{16}=\dfrac{15}{16}=0.9375$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $P(A)$.`,
      hints: [
        String.raw`רשמו באופן שיטתי את כל הסדרות שבהן יש בדיוק שני "עץ" (ושני "פלי").`,
        String.raw`בחרו באילו שתי הטלות מתוך הארבע התקבל עץ: הטלות 1 ו-2, 1 ו-3, 1 ו-4, 2 ו-3, 2 ו-4, 3 ו-4.`,
      ],
      check: { kind: 'numeric', answer: 0.375, verify: 'nCr(4, 2) / 2^4' },
      short: String.raw`יש 6 סדרות עם בדיוק שני "עץ": $P(A)=\dfrac{6}{16}=\dfrac38$.`,
      full: [
        String.raw`קובעים באילו שתי הטלות התקבל עץ: (1,2), (1,3), (1,4), (2,3), (2,4), (3,4). שש אפשרויות.`,
        String.raw`הסדרות: (עץ, עץ, פלי, פלי), (עץ, פלי, עץ, פלי), (עץ, פלי, פלי, עץ), (פלי, עץ, עץ, פלי), (פלי, עץ, פלי, עץ), (פלי, פלי, עץ, עץ).`,
        String.raw`$P(A)=\dfrac{6}{16}=\dfrac38=0.375$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את $P(A\cap B)$.`,
      hints: [
        String.raw`מבין הסדרות של $A$ שרשמתם בסעיף ג, באילו ההטלה הראשונה וההטלה האחרונה זהות?`,
        String.raw`אם הראשונה והאחרונה הן "עץ", שתי האמצעיות חייבות להיות "פלי", ולהפך.`,
      ],
      check: { kind: 'numeric', answer: 0.125, verify: '2 / 2^4' },
      short: String.raw`רק (עץ, פלי, פלי, עץ) ו-(פלי, עץ, עץ, פלי): $P(A\cap B)=\dfrac{2}{16}=\dfrac18$.`,
      full: [
        String.raw`אם ההטלה הראשונה והאחרונה הן עץ, כבר יש שני "עץ", ולכן האמצעיות הן פלי: (עץ, פלי, פלי, עץ).`,
        String.raw`אם הראשונה והאחרונה הן פלי, שתי האמצעיות חייבות להיות עץ: (פלי, עץ, עץ, פלי).`,
        String.raw`שתי תוצאות מתוך 16: $P(A\cap B)=\dfrac{2}{16}=\dfrac18=0.125$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את $P(A\cup B)$.`,
      hints: [
        String.raw`חשבו קודם את $P(B)$: ההטלה הראשונה והאחרונה זהות, ושתי האמצעיות חופשיות.`,
        String.raw`$P(B)=\dfrac{8}{16}$. הציבו בנוסחת האיחוד $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`,
      ],
      check: { kind: 'numeric', answer: 0.75, verify: '(nCr(4, 2) + 2 * 2^2 - 2) / 2^4' },
      short: String.raw`$P(B)=\dfrac{8}{16}$, ולכן $P(A\cup B)=\dfrac{6+8-2}{16}=\dfrac{12}{16}=\dfrac34$.`,
      full: [
        String.raw`$B$: לזוג (ראשונה, אחרונה) 2 אפשרויות (שתיהן עץ או שתיהן פלי), ולשתי ההטלות האמצעיות $2\cdot 2=4$ אפשרויות. בסך הכול $2\cdot 4=8$ תוצאות, $P(B)=\dfrac{8}{16}=\dfrac12$.`,
        String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)=\dfrac{6}{16}+\dfrac{8}{16}-\dfrac{2}{16}=\dfrac{12}{16}=\dfrac34$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`נסמן: $C$ = "התקבל עץ לפחות שלוש פעמים". איזו מהטענות הבאות נכונה?`,
      hints: [
        String.raw`שני מאורעות הם זרים אם אין אף תוצאה ששייכת לשניהם, כלומר החיתוך שלהם ריק.`,
        String.raw`בדקו כל טענה: האם יש סדרה ששייכת לשני המאורעות? ולגבי משלים: האם כל סדרה שאינה ב-$A$ נמצאת ב-$C$?`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$A$ ו-$B$ הם מאורעות זרים`, String.raw`$B$ ו-$C$ הם מאורעות זרים`, String.raw`$A$ ו-$C$ הם מאורעות זרים`, String.raw`$C$ הוא המאורע המשלים של $A$`],
        correct: 2,
      },
      short: String.raw`סדרה אינה יכולה להכיל גם בדיוק שני "עץ" וגם לפחות שלושה, ולכן $A\cap C$ ריק: $A$ ו-$C$ זרים.`,
      full: [
        String.raw`$A$ ו-$B$ אינם זרים: בסעיף ד מצאנו שתי תוצאות משותפות, $P(A\cap B)=\dfrac18\ne 0$.`,
        String.raw`$B$ ו-$C$ אינם זרים: הסדרה (עץ, עץ, עץ, עץ) שייכת לשניהם.`,
        String.raw`$A$ ו-$C$ זרים: בסדרה אחת מספר ה"עץ" אינו יכול להיות גם בדיוק 2 וגם לפחות 3, ולכן $P(A\cap C)=0$.`,
        String.raw`$C$ אינו המשלים של $A$: למשל הסדרה (פלי, פלי, פלי, פלי) אינה ב-$A$ וגם אינה ב-$C$. ($P(A)+P(C)=\dfrac{6}{16}+\dfrac{5}{16}\ne 1$.)`,
      ],
    },
  ],
};

const dieFaces = (below?: string[]): GeoDiagram => ({
  kind: 'geo',
  points: { Z: [0.2, -1.4], Y: [11.8, 1.2] },
  hideNames: ['Z', 'Y'],
  circles: [1, 2, 3, 4, 5, 6].map((face) => ({ center: [2 * face - 1, 0] as Pt, radius: 0.7 })),
  labels: [1, 2, 3, 4, 5, 6].flatMap((face) => [{ at: [2 * face - 1, 0] as Pt, text: String(face) }, ...(below ? [{ at: [2 * face - 1, -1.2] as Pt, text: below[face - 1] }] : [])]),
});

const e12: Exercise = {
  id: 'plb-12',
  level: 3,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`קוביית משחק **אינה הוגנת**: ההסתברות לקבל 6 גדולה פי 3 מההסתברות לקבל 1, ולכל אחת מהתוצאות $1,2,3,4,5$ אותה הסתברות (ראו שרטוט של התוצאות האפשריות). מטילים את הקוביה. נסמן: $A$ = "התקבל מספר זוגי", $B$ = "התקבל מספר גדול מ-3". ${FRACTION}`,
  diagram: dieFaces(),
  solutionDiagram: dieFaces(['1/8', '1/8', '1/8', '1/8', '1/8', '3/8']),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ההסתברות לקבל 6 בהטלה אחת.`,
      hints: [
        String.raw`סמנו ב-$p$ את ההסתברות לקבל 1. מהן ההסתברויות של שאר התוצאות?`,
        String.raw`סכום ההסתברויות של כל התוצאות במרחב המדגם הוא 1: $5p+3p=1$.`,
      ],
      check: { kind: 'numeric', answer: 0.375, verify: "3 * root('5 * x + 3 * x - 1', 0, 1)" },
      short: String.raw`$5p+3p=1$, ולכן $p=\dfrac18$ וההסתברות ל-6 היא $3p=\dfrac38$.`,
      full: [
        String.raw`נסמן ב-$p$ את ההסתברות של כל אחת מהתוצאות $1,2,3,4,5$. ההסתברות ל-6 היא $3p$.`,
        String.raw`סכום כל ההסתברויות במרחב המדגם הוא 1: $5p+3p=1$, ולכן $p=\dfrac18$.`,
        String.raw`ההסתברות לקבל 6: $3p=\dfrac38=0.375$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $P(A)$.`,
      hints: [
        String.raw`שימו לב: התוצאות אינן שוות הסתברות, ולכן אי אפשר לחלק "מספר תוצאות מתאימות" ב-6.`,
        String.raw`חברו את ההסתברויות של התוצאות $2$, $4$ ו-$6$.`,
      ],
      check: { kind: 'numeric', answer: 0.625, verify: '(1 + 1 + 3) / (5 + 3)' },
      short: String.raw`$P(A)=P(2)+P(4)+P(6)=\dfrac18+\dfrac18+\dfrac38=\dfrac58$.`,
      full: [
        String.raw`במרחב מדגם שתוצאותיו אינן שוות הסתברות, הסתברות של מאורע היא סכום ההסתברויות של התוצאות שבו.`,
        String.raw`$A=\{2,4,6\}$, ולכן $P(A)=\dfrac18+\dfrac18+\dfrac38=\dfrac58=0.625$.`,
        String.raw`(בקוביה הוגנת היינו מקבלים $\dfrac12$; כאן ה-6 "כבד" יותר.)`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $P(A\cup B)$.`,
      hints: [
        String.raw`מצאו את $P(B)$ ואת $P(A\cap B)$: אילו תוצאות שייכות לשני המאורעות?`,
        String.raw`$B=\{4,5,6\}$ ו-$A\cap B=\{4,6\}$. הציבו בנוסחת האיחוד.`,
      ],
      check: { kind: 'numeric', answer: 0.75, verify: '((1 + 1 + 3) + (1 + 1 + 3) - (1 + 3)) / (5 + 3)' },
      short: String.raw`$P(B)=\dfrac58$, $P(A\cap B)=\dfrac48$, ולכן $P(A\cup B)=\dfrac58+\dfrac58-\dfrac48=\dfrac68=\dfrac34$.`,
      full: [
        String.raw`$B=\{4,5,6\}$: $P(B)=\dfrac18+\dfrac18+\dfrac38=\dfrac58$.`,
        String.raw`$A\cap B=\{4,6\}$: $P(A\cap B)=\dfrac18+\dfrac38=\dfrac48$.`,
        String.raw`$P(A\cup B)=P(A)+P(B)-P(A\cap B)=\dfrac58+\dfrac58-\dfrac48=\dfrac68=\dfrac34$.`,
        String.raw`בדיקה ישירה: $A\cup B=\{2,4,5,6\}$, ו-$\dfrac18+\dfrac18+\dfrac18+\dfrac38=\dfrac68$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מטילים את הקוביה פעמיים. חשבו את ההסתברות שיתקבל 6 **לפחות באחת** מההטלות.`,
      hints: [
        String.raw`המאורע המשלים הוא "בשתי ההטלות לא התקבל 6".`,
        String.raw`ההטלות אינן משפיעות זו על זו, ולכן ההסתברות שלא יתקבל 6 בשתיהן היא $\dfrac58\cdot\dfrac58$.`,
      ],
      check: { kind: 'numeric', answer: 0.609375, verify: '1 - (1 - 3/8)^2' },
      short: String.raw`משלים: אין 6 בשתי ההטלות, $\left(\dfrac58\right)^2=\dfrac{25}{64}$. $P=1-\dfrac{25}{64}=\dfrac{39}{64}$.`,
      full: [
        String.raw`ההסתברות שבהטלה אחת לא יתקבל 6: $1-\dfrac38=\dfrac58$.`,
        String.raw`ההטלות בלתי תלויות, ולכן ההסתברות שלא יתקבל 6 באף אחת משתי ההטלות היא $\dfrac58\cdot\dfrac58=\dfrac{25}{64}$.`,
        String.raw`מאורע משלים: $P=1-\dfrac{25}{64}=\dfrac{39}{64}\approx 0.609$.`,
      ],
    },
  ],
};

export const probLawsBasic: ExerciseSet = {
  id: 'prob-laws-basic',
  questionnaire: '35581',
  title: 'חוקי ההסתברות',
  topicIds: ['probability'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
