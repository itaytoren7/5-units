import type { Exercise, ExerciseSet, Pt } from './types';

/**
 * סט: דמיון משולשים (שאלון 35581, שאלה 4 – גאומטריה).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * השרטוט הוא השרטוט הנתון בלבד: אין בו סימון של מה שצריך להוכיח או לחשב.
 */

const T = 'euclidean-geometry';
const BS = 'geo-bisector-similarity';
const SA = 'geo-similar-altitudes-areas';
const SP = 'geo-similar-polygons';
const TQ = 'geo-triangles-quadrilaterals';

const e1: Exercise = {
  id: 'gsm-1',
  level: 1,
  topicId: T,
  subtopicIds: [BS],
  intro: String.raw`נתונים שני משולשים (ראו שרטוט). במשולש $ABC$: $AB=4$, $BC=6$, $AC=8$. במשולש $DEF$: $DE=12$, $EF=6$, $DF=9$.`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [4, 0], C: [5.5, 5.809], D: [9, 0], E: [21, 0], F: [16.875, 4.357] },
    polygons: [['A', 'B', 'C'], ['D', 'E', 'F']],
    segments: [
      { from: 'A', to: 'B', label: '4' },
      { from: 'B', to: 'C', label: '6' },
      { from: 'A', to: 'C', label: '8' },
      { from: 'D', to: 'E', label: '12' },
      { from: 'E', to: 'F', label: '6' },
      { from: 'D', to: 'F', label: '9' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהטענות הבאות נכונה? (שימו לב לסדר הקודקודים.)`,
      hints: [String.raw`סדרו את הצלעות של כל משולש מהקטנה לגדולה, ובדקו אם שלושת היחסים שווים.`, String.raw`$\dfrac{4}{6}=\dfrac{6}{9}=\dfrac{8}{12}$, ולכן $AB$ מתאימה ל-$EF$, $BC$ ל-$DF$ ו-$AC$ ל-$DE$. קודקודים מתאימים נמצאים מול צלעות מתאימות.`],
      check: { kind: 'choice', options: [String.raw`$\triangle ABC\sim\triangle DEF$`, String.raw`$\triangle ABC\sim\triangle EFD$`, String.raw`$\triangle ABC\sim\triangle FDE$`, String.raw`המשולשים אינם דומים`], correct: 1 },
      short: String.raw`$\dfrac{AB}{EF}=\dfrac{BC}{FD}=\dfrac{AC}{ED}=\dfrac23$, ולכן לפי צ.צ.צ. $\triangle ABC\sim\triangle EFD$.`,
      full: [String.raw`נסדר את הצלעות מהקטנה לגדולה. במשולש $ABC$: $AB=4$, $BC=6$, $AC=8$. במשולש $DEF$: $EF=6$, $DF=9$, $DE=12$.`, String.raw`$\dfrac{AB}{EF}=\dfrac46=\dfrac23$, $\dfrac{BC}{DF}=\dfrac69=\dfrac23$, $\dfrac{AC}{DE}=\dfrac{8}{12}=\dfrac23$.`, String.raw`שלוש הצלעות פרופורציוניות, ולכן המשולשים דומים לפי משפט הדמיון צ.צ.צ.`, String.raw`סדר הקודקודים: קודקודים מתאימים נמצאים מול צלעות מתאימות. $A$ מול $BC$, ו-$BC$ מתאימה ל-$DF$, שמולה $E$. $B$ מול $AC$, שמתאימה ל-$DE$, שמולה $F$. $C$ מול $AB$, שמתאימה ל-$EF$, שמולה $D$.`, String.raw`לכן $\triangle ABC\sim\triangle EFD$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'gsm-2',
  level: 1,
  topicId: T,
  subtopicIds: [SA],
  intro: String.raw`נתון: $\triangle ABC\sim\triangle DEF$. $AH$ הוא הגובה לצלע $BC$, ו-$DG$ הוא הגובה לצלע $EF$ (ראו שרטוט). נתון: $BC=10$, $EF=15$, $AH=6$.`,
  diagram: {
    kind: 'geo',
    points: { B: [0, 0], C: [10, 0], A: [3, 6], H: [3, 0], E: [13, 0], F: [28, 0], D: [17.5, 9], G: [17.5, 0] },
    polygons: [['A', 'B', 'C'], ['D', 'E', 'F']],
    segments: [{ from: 'A', to: 'H', label: '6', dashed: true }, { from: 'D', to: 'G', dashed: true }],
    angles: [{ at: 'H', from: 'A', to: 'C', right: true }, { at: 'G', from: 'D', to: 'F', right: true }],
    labels: [{ at: [5, 0], text: '10', dy: 16 }, { at: [20.5, 0], text: '15', dy: 16 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הגובה $DG$.`,
      hints: [String.raw`מהו יחס הדמיון בין המשולשים?`, String.raw`משפט: במשולשים דומים, יחס הגבהים המתאימים שווה ליחס הדמיון.`],
      check: { kind: 'numeric', answer: 9, verify: '6*15/10' },
      short: String.raw`יחס הגבהים המתאימים שווה ליחס הדמיון: $\dfrac{DG}{AH}=\dfrac{EF}{BC}=\dfrac32$, ולכן $DG=9$.`,
      full: [String.raw`$BC$ ו-$EF$ הן צלעות מתאימות, ולכן יחס הדמיון הוא $\dfrac{EF}{BC}=\dfrac{15}{10}=\dfrac32$.`, String.raw`משפט: במשולשים דומים, יחס הגבהים המתאימים שווה ליחס הדמיון. $AH$ ו-$DG$ הם גבהים לצלעות מתאימות.`, String.raw`$\dfrac{DG}{AH}=\dfrac32\ \Rightarrow\ DG=\dfrac32\cdot 6=9$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'gsm-3',
  level: 1,
  topicId: T,
  subtopicIds: [SA],
  intro: String.raw`נתון: $\triangle ABC\sim\triangle DEF$ (ראו שרטוט). נתון: $AB=6$, $DE=9$, ושטח המשולש $ABC$ הוא $20$.`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [6, 0], C: [2, 6.667], D: [9, 0], E: [18, 0], F: [12, 10] },
    polygons: [['A', 'B', 'C'], ['D', 'E', 'F']],
    segments: [{ from: 'A', to: 'B', label: '6' }, { from: 'D', to: 'E', label: '9' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את שטח המשולש $DEF$.`,
      hints: [String.raw`יחס השטחים של משולשים דומים אינו שווה ליחס הדמיון.`, String.raw`משפט: יחס השטחים של משולשים דומים שווה לריבוע יחס הדמיון.`],
      check: { kind: 'numeric', answer: 45, verify: '20*(9/6)^2' },
      short: String.raw`יחס השטחים הוא ריבוע יחס הדמיון: $\dfrac{S_{DEF}}{S_{ABC}}=\left(\dfrac96\right)^2=\dfrac94$, ולכן $S_{DEF}=45$.`,
      full: [String.raw`$AB$ ו-$DE$ הן צלעות מתאימות, ולכן יחס הדמיון הוא $\dfrac{DE}{AB}=\dfrac96=\dfrac32$.`, String.raw`משפט: יחס השטחים של משולשים דומים שווה לריבוע יחס הדמיון.`, String.raw`$\dfrac{S_{DEF}}{S_{ABC}}=\left(\dfrac32\right)^2=\dfrac94$.`, String.raw`$S_{DEF}=\dfrac94\cdot 20=45$.`],
    },
  ],
};

const pentagon: Pt[] = [[0, 0], [4, 0], [5.5, 3], [2, 5.5], [-1.5, 3]];
const bigPentagon: Pt[] = pentagon.map(([x, y]) => [1.25 * x + 10, 1.25 * y] as Pt);

const e4: Exercise = {
  id: 'gsm-4',
  level: 1,
  topicId: T,
  subtopicIds: [SP],
  intro: String.raw`שני המחומשים שבשרטוט, $\mathrm{I}$ ו-$\mathrm{II}$, דומים זה לזה. שטח המחומש $\mathrm{I}$ הוא $32$, ושטח המחומש $\mathrm{II}$ הוא $50$. היקף המחומש $\mathrm{I}$ הוא $24$.`,
  diagram: {
    kind: 'geo',
    points: {
      P1: pentagon[0], P2: pentagon[1], P3: pentagon[2], P4: pentagon[3], P5: pentagon[4],
      Q1: bigPentagon[0], Q2: bigPentagon[1], Q3: bigPentagon[2], Q4: bigPentagon[3], Q5: bigPentagon[4],
    },
    polygons: [['P1', 'P2', 'P3', 'P4', 'P5'], ['Q1', 'Q2', 'Q3', 'Q4', 'Q5']],
    hideNames: ['P1', 'P2', 'P3', 'P4', 'P5', 'Q1', 'Q2', 'Q3', 'Q4', 'Q5'],
    labels: [{ at: [2, 2.5], text: 'I' }, { at: [12.5, 3.1], text: 'II' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את היקף המחומש $\mathrm{II}$.`,
      hints: [String.raw`מצאו קודם את יחס הדמיון מתוך יחס השטחים.`, String.raw`יחס השטחים של מצולעים דומים הוא ריבוע יחס הדמיון, ויחס ההיקפים שווה ליחס הדמיון.`],
      check: { kind: 'numeric', answer: 30, verify: '24*sqrt(50/32)' },
      short: String.raw`$k^2=\dfrac{50}{32}=\dfrac{25}{16}$, ולכן $k=\dfrac54$; יחס ההיקפים שווה ל-$k$: $24\cdot\dfrac54=30$.`,
      full: [String.raw`משפט: יחס השטחים של מצולעים דומים שווה לריבוע יחס הדמיון. נסמן את יחס הדמיון ב-$k$: $k^2=\dfrac{50}{32}=\dfrac{25}{16}$.`, String.raw`$k=\dfrac54$ (יחס דמיון הוא מספר חיובי).`, String.raw`משפט: יחס ההיקפים של מצולעים דומים שווה ליחס הדמיון.`, String.raw`היקף המחומש $\mathrm{II}$ הוא $24\cdot\dfrac54=30$.`],
    },
  ],
};

const e5: Exercise = {
  id: 'gsm-5',
  level: 2,
  topicId: T,
  subtopicIds: [BS, SA],
  intro: String.raw`בטרפז $ABCD$ ($AB\parallel DC$) האלכסונים $AC$ ו-$BD$ נפגשים בנקודה $O$ (ראו שרטוט). נתון: $AB=9$, $DC=15$.`,
  diagram: {
    kind: 'geo',
    points: { D: [0, 0], C: [15, 0], A: [3.074, 10.667], B: [12.074, 10.667], O: [7.546, 6.667] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'C'], ['B', 'D'], { from: 'A', to: 'B', label: '9' }, { from: 'D', to: 'C', label: '15' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle AOB\sim\triangle COD$.`,
      hints: [String.raw`חפשו שני זוגות של זוויות שוות.`, String.raw`$AB\parallel DC$, והאלכסון $AC$ חותך את שני הישרים המקבילים: אילו זוויות מתחלפות נוצרות?`],
      check: { kind: 'self' },
      short: String.raw`$\angle OAB=\angle OCD$ (מתחלפות בין מקבילים), $\angle AOB=\angle COD$ (קודקודיות), ולכן $\triangle AOB\sim\triangle COD$ (ז.ז.).`,
      full: [String.raw`$\angle OAB=\angle OCD$ (זוויות מתחלפות בין הישרים המקבילים $AB\parallel DC$, והחותך $AC$).`, String.raw`$\angle AOB=\angle COD$ (זוויות קודקודיות).`, String.raw`לכן $\triangle AOB\sim\triangle COD$ לפי משפט הדמיון ז.ז.`],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון גם: $AC=16$. חשבו את אורך הקטע $AO$.`,
      hints: [String.raw`כתבו את יחס הצלעות המתאימות: $\dfrac{AO}{CO}=\dfrac{AB}{CD}$.`, String.raw`$\dfrac{AO}{OC}=\dfrac{9}{15}=\dfrac35$. סמנו $AO=3t$, $OC=5t$ והשתמשו ב-$AO+OC=16$.`],
      check: { kind: 'numeric', answer: 6, verify: '16*9/(9+15)' },
      short: String.raw`$\dfrac{AO}{OC}=\dfrac{AB}{DC}=\dfrac35$, ולכן $AO=\dfrac38\cdot 16=6$.`,
      full: [String.raw`מהדמיון $\triangle AOB\sim\triangle COD$: $\dfrac{AO}{CO}=\dfrac{AB}{CD}=\dfrac{9}{15}=\dfrac35$.`, String.raw`נסמן $AO=3t$, $OC=5t$. $AO+OC=AC$, ולכן $8t=16$, כלומר $t=2$.`, String.raw`$AO=3\cdot 2=6$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: שטח המשולש $AOB$ הוא $18$. חשבו את שטח המשולש $COD$.`,
      hints: [String.raw`המשולשים דומים. מה הקשר בין יחס השטחים ליחס הדמיון?`, String.raw`$\dfrac{S_{COD}}{S_{AOB}}=\left(\dfrac{DC}{AB}\right)^2$.`],
      check: { kind: 'numeric', answer: 50, verify: '18*(15/9)^2' },
      short: String.raw`יחס השטחים הוא ריבוע יחס הדמיון: $S_{COD}=18\cdot\left(\dfrac{15}{9}\right)^2=50$.`,
      full: [String.raw`יחס הדמיון בין $\triangle COD$ ל-$\triangle AOB$ הוא $\dfrac{DC}{AB}=\dfrac{15}{9}=\dfrac53$.`, String.raw`משפט: יחס השטחים של משולשים דומים שווה לריבוע יחס הדמיון. $\dfrac{S_{COD}}{S_{AOB}}=\left(\dfrac53\right)^2=\dfrac{25}{9}$.`, String.raw`$S_{COD}=\dfrac{25}{9}\cdot 18=50$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'gsm-6',
  level: 2,
  topicId: T,
  subtopicIds: [BS, SA],
  intro: String.raw`במשולש $ABC$ נתון: $AB=10$, $AC=8$. הנקודה $D$ נמצאת על הצלע $AB$ כך ש-$AD=4$, והנקודה $E$ נמצאת על הצלע $AC$ כך ש-$AE=5$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { B: [0, 0], C: [9, 0], A: [6.5, 7.599], D: [3.9, 4.56], E: [8.0625, 2.85] },
    polygons: [['A', 'B', 'C']],
    segments: [['D', 'E']],
    labels: [{ at: [5.2, 6.08], text: '4', dx: -12 }, { at: [7.28, 5.22], text: '5', dx: 12 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle ADE\sim\triangle ACB$.`,
      hints: [String.raw`לשני המשולשים יש זווית משותפת. בדקו את היחס בין הצלעות שכולאות אותה.`, String.raw`השוו בין $\dfrac{AD}{AC}$ לבין $\dfrac{AE}{AB}$. שימו לב: $AD$ מתאימה ל-$AC$, ולא ל-$AB$.`],
      check: { kind: 'self' },
      short: String.raw`$\dfrac{AD}{AC}=\dfrac48=\dfrac12$, $\dfrac{AE}{AB}=\dfrac{5}{10}=\dfrac12$, והזווית $A$ משותפת, ולכן $\triangle ADE\sim\triangle ACB$ (צ.ז.צ.).`,
      full: [String.raw`$\dfrac{AD}{AC}=\dfrac48=\dfrac12$ (נתון).`, String.raw`$\dfrac{AE}{AB}=\dfrac{5}{10}=\dfrac12$ (נתון).`, String.raw`$\angle DAE=\angle CAB$ (זווית משותפת), והיא כלואה בין הצלעות האלה בשני המשולשים.`, String.raw`שתי צלעות פרופורציוניות והזווית שביניהן שווה, ולכן $\triangle ADE\sim\triangle ACB$ לפי משפט הדמיון צ.ז.צ.`],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון גם: $BC=9$. חשבו את אורך הקטע $DE$.`,
      hints: [String.raw`איזו צלע במשולש $ACB$ מתאימה ל-$DE$?`, String.raw`$\dfrac{DE}{CB}$ שווה ליחס הדמיון $\dfrac12$.`],
      check: { kind: 'numeric', answer: 4.5, verify: '9*4/8' },
      short: String.raw`$\dfrac{DE}{CB}=\dfrac{AD}{AC}=\dfrac12$, ולכן $DE=4.5$.`,
      full: [String.raw`מהדמיון $\triangle ADE\sim\triangle ACB$: $DE$ מתאימה ל-$CB$ (שתיהן מול הזווית $A$).`, String.raw`$\dfrac{DE}{CB}=\dfrac{AD}{AC}=\dfrac12$.`, String.raw`$DE=\dfrac12\cdot 9=4.5$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`איזה חלק משטח המשולש $ABC$ מהווה שטח המרובע $DBCE$? כתבו את התשובה כשבר.`,
      hints: [String.raw`מצאו קודם איזה חלק משטח המשולש $ABC$ מהווה שטח המשולש $ADE$.`, String.raw`$\dfrac{S_{ADE}}{S_{ACB}}=\left(\dfrac12\right)^2$, ושטח המרובע הוא ההפרש בין שני השטחים.`],
      check: { kind: 'numeric', answer: 0.75, verify: '1-(4/8)^2' },
      short: String.raw`$\dfrac{S_{ADE}}{S_{ABC}}=\left(\dfrac12\right)^2=\dfrac14$, ולכן המרובע הוא $1-\dfrac14=\dfrac34$ משטח המשולש.`,
      full: [String.raw`יחס השטחים של משולשים דומים שווה לריבוע יחס הדמיון: $\dfrac{S_{ADE}}{S_{ABC}}=\left(\dfrac12\right)^2=\dfrac14$.`, String.raw`$S_{DBCE}=S_{ABC}-S_{ADE}=S_{ABC}-\dfrac14 S_{ABC}=\dfrac34 S_{ABC}$.`, String.raw`שטח המרובע הוא $\dfrac34$ משטח המשולש $ABC$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'gsm-7',
  level: 2,
  topicId: T,
  subtopicIds: [BS, SA],
  intro: String.raw`במרובע $ABCD$ העבירו את האלכסון $AC$ (ראו שרטוט). נתון: $AB=9$, $BC=6$, $AC=12$, $CD=8$, $AD=16$.`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [7.875, -4.357], C: [12, 0], D: [14, 7.746] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [
      { from: 'A', to: 'C', label: '12' },
      { from: 'A', to: 'B', label: '9' },
      { from: 'B', to: 'C', label: '6' },
      { from: 'C', to: 'D', label: '8' },
      { from: 'A', to: 'D', label: '16' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle ABC\sim\triangle ACD$.`,
      hints: [String.raw`ידועות כל הצלעות של שני המשולשים. סדרו אותן מהקטנה לגדולה.`, String.raw`בדקו ש-$\dfrac{BC}{CD}=\dfrac{AB}{AC}=\dfrac{AC}{AD}$. שימו לב שהצלע $AC$ משתתפת בשני המשולשים, בכל אחד בתפקיד אחר.`],
      check: { kind: 'self' },
      short: String.raw`$\dfrac{AB}{AC}=\dfrac{9}{12}$, $\dfrac{BC}{CD}=\dfrac68$, $\dfrac{AC}{AD}=\dfrac{12}{16}$: כל היחסים שווים ל-$\dfrac34$, ולכן $\triangle ABC\sim\triangle ACD$ (צ.צ.צ.).`,
      full: [String.raw`$\dfrac{AB}{AC}=\dfrac{9}{12}=\dfrac34$.`, String.raw`$\dfrac{BC}{CD}=\dfrac68=\dfrac34$.`, String.raw`$\dfrac{AC}{AD}=\dfrac{12}{16}=\dfrac34$.`, String.raw`שלוש הצלעות של המשולש $ABC$ פרופורציוניות לשלוש הצלעות של המשולש $ACD$, ולכן $\triangle ABC\sim\triangle ACD$ לפי משפט הדמיון צ.צ.צ.`],
    },
    {
      label: 'ב',
      prompt: String.raw`איזו מהטענות הבאות נובעת מהדמיון שהוכחתם?`,
      hints: [String.raw`במשולשים דומים, זוויות מתאימות שוות. רשמו את שלושת זוגות הזוויות המתאימות לפי סדר הקודקודים.`, String.raw`$\angle BAC=\angle CAD$, $\angle ABC=\angle ACD$, $\angle ACB=\angle ADC$. מה אומר השוויון הראשון על האלכסון $AC$?`],
      check: { kind: 'choice', options: [String.raw`$AB\parallel DC$`, String.raw`$BC\parallel AD$`, String.raw`$AC$ חוצה את הזווית $BCD$`, String.raw`$AC$ חוצה את הזווית $BAD$`], correct: 3 },
      short: String.raw`מהדמיון $\angle BAC=\angle CAD$ (זוויות מתאימות), ולכן $AC$ חוצה את הזווית $BAD$.`,
      full: [String.raw`לפי סדר הקודקודים ב-$\triangle ABC\sim\triangle ACD$: $A\leftrightarrow A$, $B\leftrightarrow C$, $C\leftrightarrow D$.`, String.raw`זוויות מתאימות במשולשים דומים שוות: $\angle BAC=\angle CAD$, $\angle ABC=\angle ACD$, $\angle ACB=\angle ADC$.`, String.raw`מהשוויון $\angle BAC=\angle CAD$ נובע ש-$AC$ חוצה את הזווית $BAD$.`, String.raw`שאר הטענות אינן נובעות: $AB\parallel DC$ דורש $\angle BAC=\angle ACD$, אבל $\angle ACD=\angle ABC$, והיא שונה מ-$\angle BAC$ כי במשולש $ABC$ הצלעות שמולן, $AC=12$ ו-$BC=6$, אינן שוות. באותו אופן $BC\parallel AD$ דורש $\angle ACB=\angle CAD=\angle BAC$, אבל $AB\ne BC$. ו-$AC$ חוצה את $\angle BCD$ דורש $\angle ACB=\angle ACD=\angle ABC$, אבל $AB\ne AC$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`פי כמה גדול שטח המשולש $ACD$ משטח המשולש $ABC$? כתבו את התשובה כשבר.`,
      hints: [String.raw`מהו יחס הדמיון בין המשולש הגדול לקטן?`, String.raw`יחס הדמיון הוא $\dfrac{AC}{AB}=\dfrac43$, ויחס השטחים הוא הריבוע שלו.`],
      check: { kind: 'numeric', answer: 1.777777778, verify: '(12/9)^2' },
      short: String.raw`יחס הדמיון הוא $\dfrac{AC}{AB}=\dfrac43$, ולכן $\dfrac{S_{ACD}}{S_{ABC}}=\dfrac{16}{9}$.`,
      full: [String.raw`יחס הדמיון בין $\triangle ACD$ ל-$\triangle ABC$ הוא $\dfrac{AC}{AB}=\dfrac{12}{9}=\dfrac43$.`, String.raw`יחס השטחים של משולשים דומים שווה לריבוע יחס הדמיון: $\dfrac{S_{ACD}}{S_{ABC}}=\left(\dfrac43\right)^2=\dfrac{16}{9}$.`, String.raw`שטח המשולש $ACD$ גדול פי $\dfrac{16}{9}$ משטח המשולש $ABC$.`],
    },
  ],
};

const e8: Exercise = {
  id: 'gsm-8',
  level: 2,
  topicId: T,
  subtopicIds: [SP],
  intro: String.raw`במלבן $ABCD$ נתון: $AB=18$, $BC=12$. הנקודה $E$ נמצאת על הצלע $AB$ והנקודה $F$ על הצלע $DC$, כך ש-$EF\parallel BC$ (ראו שרטוט). נתון שהמלבן $EBCF$ דומה למלבן $ABCD$, כך שהצלע הארוכה של האחד מתאימה לצלע הארוכה של האחר.`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 12], B: [18, 12], C: [18, 0], D: [0, 0], E: [10, 12], F: [10, 0] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['E', 'F'], { from: 'B', to: 'C', label: '12' }],
    labels: [{ at: [9, 0], text: '18', dy: 16 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $EB$.`,
      hints: [String.raw`מהי הצלע הארוכה של המלבן $EBCF$? היא נתונה.`, String.raw`הצלע הארוכה של $EBCF$ היא $BC=12$, והיא מתאימה ל-$AB=18$. הצלע הקצרה $EB$ מתאימה ל-$BC=12$: $\dfrac{EB}{BC}=\dfrac{BC}{AB}$.`],
      check: { kind: 'numeric', answer: 8, verify: '12^2/18' },
      short: String.raw`$\dfrac{EB}{BC}=\dfrac{BC}{AB}$, ולכן $EB=\dfrac{12^2}{18}=8$.`,
      full: [String.raw`במלבן $ABCD$ הצלע הארוכה היא $AB=18$ והקצרה היא $BC=12$.`, String.raw`במלבן $EBCF$ הצלע הארוכה היא $BC=12$ (כי $EB<AB$, והדמיון מחייב ש-$EB$ תהיה הצלע הקצרה), והצלע הקצרה היא $EB$.`, String.raw`במצולעים דומים הצלעות המתאימות פרופורציוניות: $\dfrac{EB}{BC}=\dfrac{BC}{AB}$.`, String.raw`$\dfrac{EB}{12}=\dfrac{12}{18}\ \Rightarrow\ EB=\dfrac{144}{18}=8$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את היחס בין שטח המלבן $EBCF$ לשטח המלבן $ABCD$. כתבו את התשובה כשבר.`,
      hints: [String.raw`מהו יחס הדמיון בין המלבנים?`, String.raw`יחס הדמיון הוא $\dfrac{BC}{AB}=\dfrac23$, ויחס השטחים של מצולעים דומים הוא הריבוע שלו.`],
      check: { kind: 'numeric', answer: 0.444444444, verify: '(12^2/18*12)/(18*12)' },
      short: String.raw`יחס הדמיון הוא $\dfrac{12}{18}=\dfrac23$, ולכן יחס השטחים הוא $\left(\dfrac23\right)^2=\dfrac49$.`,
      full: [String.raw`יחס הדמיון בין $EBCF$ ל-$ABCD$ הוא $\dfrac{BC}{AB}=\dfrac{12}{18}=\dfrac23$.`, String.raw`משפט: יחס השטחים של מצולעים דומים שווה לריבוע יחס הדמיון. לכן יחס השטחים הוא $\left(\dfrac23\right)^2=\dfrac49$.`, String.raw`בדיקה ישירה: $S_{EBCF}=8\cdot 12=96$, $S_{ABCD}=18\cdot 12=216$, ו-$\dfrac{96}{216}=\dfrac49$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`האם גם המלבן $AEFD$ דומה למלבן $ABCD$?`,
      hints: [String.raw`חשבו את אורכי הצלעות של המלבן $AEFD$.`, String.raw`$AE=10$, $EF=12$. במלבנים כל הזוויות שוות, אבל לדמיון של מצולעים צריך גם צלעות פרופורציוניות. השוו את יחס הצלע הקצרה לארוכה בשני המלבנים.`],
      check: { kind: 'choice', options: [String.raw`כן, כי כל הזוויות בשני המלבנים שוות ל-$90^\circ$`, String.raw`כן, ויחס הדמיון הוא $\dfrac56$`, String.raw`לא, כי הצלעות אינן פרופורציוניות`], correct: 2 },
      short: String.raw`$AE=10$, $EF=12$: $\dfrac{10}{12}=\dfrac56\ne\dfrac{12}{18}=\dfrac23$, ולכן המלבנים אינם דומים.`,
      full: [String.raw`$AE=AB-EB=18-8=10$, ו-$EF=BC=12$ (צלעות נגדיות במלבן $EBCF$).`, String.raw`מצולעים דומים הם מצולעים שזוויותיהם שוות בהתאמה **וגם** צלעותיהם פרופורציוניות. שוויון הזוויות לבדו מספיק רק במשולשים.`, String.raw`במלבן $AEFD$ היחס בין הצלע הקצרה לארוכה הוא $\dfrac{10}{12}=\dfrac56$. במלבן $ABCD$ היחס הוא $\dfrac{12}{18}=\dfrac23$.`, String.raw`$\dfrac56\ne\dfrac23$, ולכן הצלעות אינן פרופורציוניות והמלבנים אינם דומים.`],
    },
  ],
};

const e9: Exercise = {
  id: 'gsm-9',
  level: 3,
  topicId: T,
  subtopicIds: [BS, SA, TQ],
  intro: String.raw`במשולש $ABC$ נתון: $BC=12$, והגובה $AH$ לצלע $BC$ הוא באורך $8$. הריבוע $DEFG$ חסום במשולש: $D$ על הצלע $AB$, $E$ על הצלע $AC$, והצלע $GF$ מונחת על $BC$ (ראו שרטוט). הגובה $AH$ חותך את $DE$ בנקודה $K$.`,
  diagram: {
    kind: 'geo',
    points: { B: [0, 0], C: [12, 0], A: [4, 8], H: [4, 0], D: [2.4, 4.8], E: [7.2, 4.8], F: [7.2, 0], G: [2.4, 0], K: [4, 4.8] },
    polygons: [['A', 'B', 'C'], ['D', 'E', 'F', 'G']],
    segments: [{ from: 'A', to: 'H', dashed: true }],
    angles: [{ at: 'H', from: 'A', to: 'C', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle ADE\sim\triangle ABC$.`,
      hints: [String.raw`מה ידוע על צלעות נגדיות בריבוע?`, String.raw`$DE\parallel GF$, כלומר $DE\parallel BC$. חפשו זוויות מתאימות בין מקבילים.`],
      check: { kind: 'self' },
      short: String.raw`$DE\parallel BC$ (צלעות נגדיות בריבוע), ולכן $\angle ADE=\angle ABC$ (מתאימות); הזווית $A$ משותפת, ולכן $\triangle ADE\sim\triangle ABC$ (ז.ז.).`,
      full: [String.raw`$DE\parallel GF$ (צלעות נגדיות בריבוע מקבילות), ו-$GF$ מונחת על $BC$, ולכן $DE\parallel BC$.`, String.raw`$\angle ADE=\angle ABC$ (זוויות מתאימות בין הישרים המקבילים $DE\parallel BC$, והחותך $AB$).`, String.raw`$\angle DAE=\angle BAC$ (זווית משותפת).`, String.raw`לכן $\triangle ADE\sim\triangle ABC$ לפי משפט הדמיון ז.ז.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך צלע הריבוע.`,
      hints: [String.raw`סמנו את צלע הריבוע ב-$x$. מהו אורך $AK$, הגובה לצלע $DE$ במשולש $ADE$?`, String.raw`$AK=8-x$. במשולשים דומים יחס הגבהים המתאימים שווה ליחס הצלעות המתאימות: $\dfrac{AK}{AH}=\dfrac{DE}{BC}$.`],
      check: { kind: 'numeric', answer: 4.8, verify: 'root("(8-x)/8-x/12",0,8)' },
      short: String.raw`$AK=8-x$, ומיחס הגבהים: $\dfrac{8-x}{8}=\dfrac{x}{12}$, ולכן $x=4.8$.`,
      full: [String.raw`נסמן את צלע הריבוע ב-$x$: $DE=x$.`, String.raw`$AH\perp BC$ ו-$DE\parallel BC$, ולכן $AK\perp DE$: $AK$ הוא הגובה לצלע $DE$ במשולש $ADE$.`, String.raw`$KH=DG=x$ (המרחק בין הישרים המקבילים $DE$ ו-$BC$ הוא צלע הריבוע), ולכן $AK=AH-KH=8-x$.`, String.raw`משפט: במשולשים דומים, יחס הגבהים המתאימים שווה ליחס הדמיון. לכן $\dfrac{AK}{AH}=\dfrac{DE}{BC}$, כלומר $\dfrac{8-x}{8}=\dfrac{x}{12}$.`, String.raw`$12(8-x)=8x\ \Rightarrow\ 96=20x\ \Rightarrow\ x=4.8$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש $ADE$.`,
      hints: [String.raw`חשבו את שטח המשולש $ABC$ ואת יחס הדמיון.`, String.raw`יחס הדמיון הוא $\dfrac{4.8}{12}=\dfrac25$, ויחס השטחים הוא הריבוע שלו.`],
      check: { kind: 'numeric', answer: 7.68, verify: '12*8/2*(root("(8-x)/8-x/12",0,8)/12)^2' },
      short: String.raw`$S_{ABC}=48$, יחס הדמיון $\dfrac25$, ולכן $S_{ADE}=48\cdot\dfrac{4}{25}=7.68$.`,
      full: [String.raw`$S_{ABC}=\dfrac{BC\cdot AH}{2}=\dfrac{12\cdot 8}{2}=48$.`, String.raw`יחס הדמיון בין $\triangle ADE$ ל-$\triangle ABC$ הוא $\dfrac{DE}{BC}=\dfrac{4.8}{12}=\dfrac25$.`, String.raw`יחס השטחים שווה לריבוע יחס הדמיון: $\dfrac{S_{ADE}}{S_{ABC}}=\dfrac{4}{25}$.`, String.raw`$S_{ADE}=\dfrac{4}{25}\cdot 48=7.68$.`, String.raw`בדיקה ישירה: $S_{ADE}=\dfrac{DE\cdot AK}{2}=\dfrac{4.8\cdot 3.2}{2}=7.68$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את סכום השטחים של המשולשים $BDG$ ו-$CEF$.`,
      hints: [String.raw`המשולש $ABC$ מורכב מארבעה חלקים: הריבוע ושלושה משולשים.`, String.raw`$S_{BDG}+S_{CEF}=S_{ABC}-S_{DEFG}-S_{ADE}$.`],
      check: { kind: 'numeric', answer: 17.28, verify: '12*8/2-root("(8-x)/8-x/12",0,8)^2-12*8/2*(root("(8-x)/8-x/12",0,8)/12)^2' },
      short: String.raw`$48-4.8^2-7.68=48-23.04-7.68=17.28$.`,
      full: [String.raw`שטח הריבוע: $S_{DEFG}=4.8^2=23.04$.`, String.raw`המשולש $ABC$ מורכב מהריבוע $DEFG$ ומהמשולשים $ADE$, $BDG$ ו-$CEF$.`, String.raw`$S_{BDG}+S_{CEF}=S_{ABC}-S_{DEFG}-S_{ADE}=48-23.04-7.68=17.28$.`, String.raw`בדיקה: לשני המשולשים גובה $4.8$ (צלע הריבוע), וסכום הבסיסים שלהם הוא $BG+FC=12-4.8=7.2$. לכן סכום השטחים הוא $\dfrac{7.2\cdot 4.8}{2}=17.28$.`],
    },
  ],
};

const e10: Exercise = {
  id: 'gsm-10',
  level: 3,
  topicId: T,
  subtopicIds: [BS, SA, TQ],
  intro: String.raw`במקבילית $ABCD$ הנקודה $E$ נמצאת על הצלע $AD$ כך ש-$AE=2\cdot ED$. הקטע $BE$ חותך את האלכסון $AC$ בנקודה $F$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { B: [0, 0], C: [12, 0], A: [0.82, 10], D: [12.82, 10], E: [8.82, 10], F: [5.292, 6] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'C'], ['B', 'E']],
    dots: ['E'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle AFE\sim\triangle CFB$.`,
      hints: [String.raw`מה ידוע על צלעות נגדיות במקבילית?`, String.raw`$AD\parallel BC$ והאלכסון $AC$ חותך אותן: יש זוויות מתחלפות שוות. בנוסף יש זוויות קודקודיות ב-$F$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle FAE=\angle FCB$ (מתחלפות, $AD\parallel BC$), $\angle AFE=\angle CFB$ (קודקודיות), ולכן $\triangle AFE\sim\triangle CFB$ (ז.ז.).`,
      full: [String.raw`$AD\parallel BC$ (צלעות נגדיות במקבילית מקבילות).`, String.raw`$\angle FAE=\angle FCB$ (זוויות מתחלפות בין הישרים המקבילים $AD\parallel BC$, והחותך $AC$).`, String.raw`$\angle AFE=\angle CFB$ (זוויות קודקודיות).`, String.raw`לכן $\triangle AFE\sim\triangle CFB$ לפי משפט הדמיון ז.ז.`],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון: $AC=15$. חשבו את אורך הקטע $AF$.`,
      hints: [String.raw`איזה חלק מ-$AD$ הוא $AE$? ומה הקשר בין $AD$ ל-$BC$?`, String.raw`$AE=\dfrac23 AD=\dfrac23 BC$, ולכן יחס הדמיון הוא $\dfrac{AF}{CF}=\dfrac{AE}{CB}=\dfrac23$.`],
      check: { kind: 'numeric', answer: 6, verify: '15*2/(2+3)' },
      short: String.raw`$\dfrac{AF}{FC}=\dfrac{AE}{BC}=\dfrac23$, ולכן $AF=\dfrac25\cdot 15=6$.`,
      full: [String.raw`$AE=2\cdot ED$, ולכן $AE=\dfrac23 AD$.`, String.raw`$AD=BC$ (צלעות נגדיות במקבילית שוות), ולכן $\dfrac{AE}{BC}=\dfrac23$.`, String.raw`מהדמיון: $\dfrac{AF}{CF}=\dfrac{AE}{CB}=\dfrac23$.`, String.raw`נסמן $AF=2t$, $FC=3t$. $AF+FC=AC$, ולכן $5t=15$, $t=3$, ו-$AF=6$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: שטח המשולש $AFE$ הוא $16$. חשבו את שטח המשולש $CFB$.`,
      hints: [String.raw`יחס השטחים של משולשים דומים הוא ריבוע יחס הדמיון.`],
      check: { kind: 'numeric', answer: 36, verify: '16*(3/2)^2' },
      short: String.raw`$\dfrac{S_{CFB}}{S_{AFE}}=\left(\dfrac32\right)^2=\dfrac94$, ולכן $S_{CFB}=36$.`,
      full: [String.raw`יחס הדמיון בין $\triangle CFB$ ל-$\triangle AFE$ הוא $\dfrac{CB}{AE}=\dfrac32$.`, String.raw`יחס השטחים שווה לריבוע יחס הדמיון: $\dfrac{S_{CFB}}{S_{AFE}}=\dfrac94$.`, String.raw`$S_{CFB}=\dfrac94\cdot 16=36$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המשולש $ABF$.`,
      hints: [String.raw`המשולשים $ABF$ ו-$AFE$ אינם דומים, אבל יש להם גובה משותף. מאיזה קודקוד?`, String.raw`לשני המשולשים אותו גובה מ-$A$ לישר $BE$, ולכן יחס השטחים שווה ליחס הבסיסים $\dfrac{BF}{FE}$. את היחס הזה מקבלים מהדמיון.`],
      check: { kind: 'numeric', answer: 24, verify: '16*3/2' },
      short: String.raw`גובה משותף מ-$A$ ל-$BE$: $\dfrac{S_{ABF}}{S_{AFE}}=\dfrac{BF}{FE}=\dfrac32$, ולכן $S_{ABF}=24$.`,
      full: [String.raw`מהדמיון $\triangle AFE\sim\triangle CFB$: $\dfrac{FE}{FB}=\dfrac23$, כלומר $\dfrac{BF}{FE}=\dfrac32$.`, String.raw`הבסיסים $BF$ ו-$FE$ של המשולשים $ABF$ ו-$AFE$ מונחים על אותו ישר $BE$, והקודקוד $A$ משותף. לכן לשני המשולשים אותו גובה (מ-$A$ לישר $BE$).`, String.raw`למשולשים בעלי גובה שווה, יחס השטחים שווה ליחס הבסיסים: $\dfrac{S_{ABF}}{S_{AFE}}=\dfrac{BF}{FE}=\dfrac32$.`, String.raw`$S_{ABF}=\dfrac32\cdot 16=24$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המקבילית $ABCD$.`,
      hints: [String.raw`איזה משולש מורכב מהמשולשים $ABF$ ו-$CFB$?`, String.raw`$S_{ABC}=S_{ABF}+S_{CFB}$, והאלכסון של מקבילית מחלק אותה לשני משולשים חופפים.`],
      check: { kind: 'numeric', answer: 120, verify: '2*(16*3/2+16*(3/2)^2)' },
      short: String.raw`$S_{ABC}=24+36=60$, והאלכסון מחלק את המקבילית לשני משולשים חופפים: $S_{ABCD}=120$.`,
      full: [String.raw`$F$ נמצאת על $AC$, ולכן $S_{ABC}=S_{ABF}+S_{CFB}=24+36=60$.`, String.raw`האלכסון $AC$ מחלק את המקבילית לשני משולשים חופפים ($\triangle ABC\cong\triangle CDA$, צ.צ.צ.), ולכן שטחיהם שווים.`, String.raw`$S_{ABCD}=2\cdot S_{ABC}=120$.`],
    },
  ],
};

const e11: Exercise = {
  id: 'gsm-11',
  level: 3,
  topicId: T,
  subtopicIds: [BS, SA, TQ],
  intro: String.raw`במשולש חד זוויות $ABC$, $BD$ הוא הגובה לצלע $AC$ ו-$CE$ הוא הגובה לצלע $AB$. העבירו את הקטע $DE$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], C: [14, 0], B: [9, 12], D: [9, 0], E: [5.04, 6.72] },
    polygons: [['A', 'B', 'C']],
    segments: [['B', 'D'], ['C', 'E'], ['D', 'E']],
    angles: [{ at: 'D', from: 'B', to: 'C', right: true }, { at: 'E', from: 'C', to: 'B', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle ABD\sim\triangle ACE$.`,
      hints: [String.raw`בכל אחד מהמשולשים יש זווית ישרה.`, String.raw`הזווית $A$ משותפת לשני המשולשים, ובשניהם יש זווית של $90^\circ$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle A$ משותפת, $\angle ADB=\angle AEC=90^\circ$, ולכן $\triangle ABD\sim\triangle ACE$ (ז.ז.).`,
      full: [String.raw`$\angle ADB=90^\circ$ ($BD$ גובה לצלע $AC$), ו-$\angle AEC=90^\circ$ ($CE$ גובה לצלע $AB$). לכן $\angle ADB=\angle AEC$.`, String.raw`$\angle BAD=\angle CAE$ (זווית משותפת).`, String.raw`לכן $\triangle ABD\sim\triangle ACE$ לפי משפט הדמיון ז.ז.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $\triangle ADE\sim\triangle ABC$.`,
      hints: [String.raw`אין כאן שני זוגות של זוויות שוות שקל למצוא. נסו משפט דמיון אחר.`, String.raw`מהדמיון של סעיף א: $\dfrac{AD}{AE}=\dfrac{AB}{AC}$. החליפו בין האיברים הפנימיים של הפרופורציה, והשתמשו בזווית המשותפת $A$.`],
      check: { kind: 'self' },
      short: String.raw`מסעיף א: $\dfrac{AD}{AE}=\dfrac{AB}{AC}$, כלומר $\dfrac{AD}{AB}=\dfrac{AE}{AC}$; הזווית $A$ משותפת, ולכן $\triangle ADE\sim\triangle ABC$ (צ.ז.צ.).`,
      full: [String.raw`מהדמיון $\triangle ABD\sim\triangle ACE$, צלעות מתאימות פרופורציוניות: $\dfrac{AD}{AE}=\dfrac{AB}{AC}$.`, String.raw`נחליף בין האיברים הפנימיים של הפרופורציה: $\dfrac{AD}{AB}=\dfrac{AE}{AC}$.`, String.raw`$\angle DAE=\angle BAC$ (זווית משותפת), והיא כלואה בין הצלעות $AD$, $AE$ במשולש $ADE$ ובין הצלעות $AB$, $AC$ במשולש $ABC$.`, String.raw`שתי צלעות פרופורציוניות והזווית שביניהן שווה, ולכן $\triangle ADE\sim\triangle ABC$ לפי משפט הדמיון צ.ז.צ.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון: $AB=15$, $AD=9$, $BC=13$. חשבו את אורך הקטע $DE$.`,
      hints: [String.raw`מהו יחס הדמיון בין $\triangle ADE$ ל-$\triangle ABC$?`, String.raw`$\dfrac{DE}{BC}=\dfrac{AD}{AB}=\dfrac{9}{15}$.`],
      check: { kind: 'numeric', answer: 7.8, verify: '13*9/15' },
      short: String.raw`$\dfrac{DE}{BC}=\dfrac{AD}{AB}=\dfrac35$, ולכן $DE=\dfrac35\cdot 13=7.8$.`,
      full: [String.raw`מהדמיון $\triangle ADE\sim\triangle ABC$: יחס הדמיון הוא $\dfrac{AD}{AB}=\dfrac{9}{15}=\dfrac35$.`, String.raw`$DE$ מתאימה ל-$BC$ (שתיהן מול הזווית $A$), ולכן $\dfrac{DE}{BC}=\dfrac35$.`, String.raw`$DE=\dfrac35\cdot 13=7.8$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המרובע $BCDE$.`,
      hints: [String.raw`חשבו קודם את שטח המשולש $ABC$. לשם כך צריך את $BD$ ואת $AC$.`, String.raw`בפיתגורס: $BD=12$ (במשולש $ABD$) ו-$DC=5$ (במשולש $BDC$), ולכן $AC=14$ ו-$S_{ABC}=84$.`, String.raw`$S_{ADE}=\left(\dfrac35\right)^2\cdot S_{ABC}$, ושטח המרובע הוא ההפרש.`],
      check: { kind: 'numeric', answer: 53.76, verify: '(9+sqrt(13^2-(15^2-9^2)))*sqrt(15^2-9^2)/2*(1-(9/15)^2)' },
      short: String.raw`$BD=12$, $DC=5$, $AC=14$, $S_{ABC}=84$; $S_{ADE}=\dfrac{9}{25}\cdot 84=30.24$, ולכן $S_{BCDE}=84-30.24=53.76$.`,
      full: [String.raw`במשולש ישר הזווית $ABD$, לפי משפט פיתגורס: $BD^2=AB^2-AD^2=225-81=144$, ולכן $BD=12$.`, String.raw`במשולש ישר הזווית $BDC$: $DC^2=BC^2-BD^2=169-144=25$, ולכן $DC=5$.`, String.raw`$AC=AD+DC=9+5=14$, ו-$S_{ABC}=\dfrac{AC\cdot BD}{2}=\dfrac{14\cdot 12}{2}=84$.`, String.raw`יחס השטחים של משולשים דומים שווה לריבוע יחס הדמיון: $S_{ADE}=\left(\dfrac35\right)^2\cdot 84=\dfrac{9}{25}\cdot 84=30.24$.`, String.raw`$S_{BCDE}=S_{ABC}-S_{ADE}=84-30.24=53.76$.`],
    },
  ],
};

const e12: Exercise = {
  id: 'gsm-12',
  level: 3,
  topicId: T,
  subtopicIds: [SP, BS, SA],
  intro: String.raw`בטרפז $ABCD$ ($AB\parallel DC$) נתון: $AB=12$, $DC=27$. הנקודה $E$ נמצאת על השוק $AD$ והנקודה $F$ על השוק $BC$, כך ש-$EF\parallel AB$. נתון שהטרפז $ABFE$ דומה לטרפז $EFCD$ (לפי סדר הקודקודים הזה). המשכי השוקיים $DA$ ו-$CB$ נפגשים בנקודה $P$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { D: [0, 0], C: [27, 0], A: [7.5, 10], B: [19.5, 10], E: [4.5, 6], F: [22.5, 6], P: [13.5, 18] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['E', 'F'], { from: 'A', to: 'P', dashed: true }, { from: 'B', to: 'P', dashed: true }, { from: 'A', to: 'B', label: '12' }, { from: 'D', to: 'C', label: '27' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $EF$.`,
      hints: [String.raw`רשמו את הצלעות המתאימות לפי סדר הקודקודים: $AB$ מתאימה ל-$EF$, ו-$FE$ מתאימה ל-$CD$.`, String.raw`$\dfrac{AB}{EF}=\dfrac{EF}{DC}$, ולכן $EF^2=AB\cdot DC$.`],
      check: { kind: 'numeric', answer: 18, verify: 'sqrt(12*27)' },
      short: String.raw`$\dfrac{AB}{EF}=\dfrac{EF}{DC}$, ולכן $EF^2=12\cdot 27=324$ ו-$EF=18$.`,
      full: [String.raw`לפי סדר הקודקודים בדמיון $ABFE\sim EFCD$: $A\leftrightarrow E$, $B\leftrightarrow F$, $F\leftrightarrow C$, $E\leftrightarrow D$.`, String.raw`לכן הצלע $AB$ מתאימה ל-$EF$, והצלע $FE$ מתאימה ל-$CD$.`, String.raw`במצולעים דומים הצלעות המתאימות פרופורציוניות: $\dfrac{AB}{EF}=\dfrac{FE}{CD}$.`, String.raw`$EF^2=AB\cdot CD=12\cdot 27=324$, ולכן $EF=18$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון גם: היקף הטרפז $ABFE$ הוא $40$. חשבו את היקף הטרפז $EFCD$.`,
      hints: [String.raw`מהו יחס הדמיון בין שני הטרפזים?`, String.raw`יחס הדמיון הוא $\dfrac{EF}{AB}=\dfrac32$, ויחס ההיקפים של מצולעים דומים שווה ליחס הדמיון.`],
      check: { kind: 'numeric', answer: 60, verify: '40*sqrt(12*27)/12' },
      short: String.raw`יחס ההיקפים שווה ליחס הדמיון $\dfrac{EF}{AB}=\dfrac32$, ולכן ההיקף הוא $40\cdot\dfrac32=60$.`,
      full: [String.raw`יחס הדמיון בין הטרפז $EFCD$ לטרפז $ABFE$ הוא $\dfrac{EF}{AB}=\dfrac{18}{12}=\dfrac32$.`, String.raw`משפט: יחס ההיקפים של מצולעים דומים שווה ליחס הדמיון.`, String.raw`היקף הטרפז $EFCD$ הוא $40\cdot\dfrac32=60$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי $\triangle PAB\sim\triangle PDC$.`,
      hints: [String.raw`$AB\parallel DC$. אילו זוויות מתאימות נוצרות עם החותך $PD$?`],
      check: { kind: 'self' },
      short: String.raw`$\angle PAB=\angle PDC$ (מתאימות, $AB\parallel DC$), $\angle P$ משותפת, ולכן $\triangle PAB\sim\triangle PDC$ (ז.ז.).`,
      full: [String.raw`$\angle PAB=\angle PDC$ (זוויות מתאימות בין הישרים המקבילים $AB\parallel DC$, והחותך $PD$).`, String.raw`$\angle APB=\angle DPC$ (זווית משותפת).`, String.raw`לכן $\triangle PAB\sim\triangle PDC$ לפי משפט הדמיון ז.ז.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון גם: שטח הטרפז $ABCD$ הוא $195$. חשבו את שטח המשולש $PAB$.`,
      hints: [String.raw`מהו היחס בין שטח המשולש $PDC$ לשטח המשולש $PAB$?`, String.raw`$\dfrac{S_{PDC}}{S_{PAB}}=\left(\dfrac{27}{12}\right)^2=\dfrac{81}{16}$, ושטח הטרפז הוא ההפרש $S_{PDC}-S_{PAB}$.`],
      check: { kind: 'numeric', answer: 48, verify: '195/((27/12)^2-1)' },
      short: String.raw`$S_{PDC}=\dfrac{81}{16}S_{PAB}$, ולכן $195=\dfrac{65}{16}S_{PAB}$ ו-$S_{PAB}=48$.`,
      full: [String.raw`יחס הדמיון בין $\triangle PDC$ ל-$\triangle PAB$ הוא $\dfrac{DC}{AB}=\dfrac{27}{12}=\dfrac94$.`, String.raw`יחס השטחים שווה לריבוע יחס הדמיון: $\dfrac{S_{PDC}}{S_{PAB}}=\dfrac{81}{16}$. נסמן $S_{PAB}=S$, ואז $S_{PDC}=\dfrac{81}{16}S$.`, String.raw`$S_{ABCD}=S_{PDC}-S_{PAB}=\dfrac{81}{16}S-S=\dfrac{65}{16}S$.`, String.raw`$\dfrac{65}{16}S=195\ \Rightarrow\ S=\dfrac{195\cdot 16}{65}=48$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח הטרפז $ABFE$.`,
      hints: [String.raw`אפשר להשתמש בדמיון הטרפזים: מהו יחס השטחים שלהם, ומהו סכום השטחים?`, String.raw`$\dfrac{S_{ABFE}}{S_{EFCD}}=\left(\dfrac23\right)^2=\dfrac49$, וסכום השטחים הוא $195$.`],
      check: { kind: 'numeric', answer: 60, verify: '195*12^2/(12^2+12*27)' },
      short: String.raw`$\dfrac{S_{ABFE}}{S_{EFCD}}=\dfrac49$ וסכומם $195$, ולכן $S_{ABFE}=\dfrac{4}{13}\cdot 195=60$.`,
      full: [String.raw`יחס הדמיון בין $ABFE$ ל-$EFCD$ הוא $\dfrac{AB}{EF}=\dfrac{12}{18}=\dfrac23$.`, String.raw`משפט: יחס השטחים של מצולעים דומים שווה לריבוע יחס הדמיון. $\dfrac{S_{ABFE}}{S_{EFCD}}=\dfrac49$.`, String.raw`נסמן $S_{ABFE}=4t$, $S_{EFCD}=9t$. סכום השטחים הוא שטח הטרפז $ABCD$: $13t=195$, ולכן $t=15$.`, String.raw`$S_{ABFE}=4\cdot 15=60$.`, String.raw`בדיקה בדרך אחרת: $\triangle PAB\sim\triangle PEF$ (ז.ז., כי $AB\parallel EF$) ביחס $\dfrac{EF}{AB}=\dfrac32$, ולכן $S_{PEF}=\dfrac94\cdot 48=108$ ו-$S_{ABFE}=108-48=60$.`],
    },
  ],
};

export const geoSimilarity: ExerciseSet = {
  id: 'geo-similarity',
  questionnaire: '35581',
  title: 'דמיון משולשים',
  topicIds: ['euclidean-geometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
