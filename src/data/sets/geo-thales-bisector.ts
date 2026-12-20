import type { Exercise, ExerciseSet, Pt } from './types';

/**
 * סט: תאלס, קטע אמצעים וחוצה זווית (שאלון 35581, שאלה 4 – גאומטריה).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * השרטוט הוא השרטוט הנתון בלבד: אין בו סימון של מה שצריך להוכיח או לחשב.
 */

const T = 'euclidean-geometry';
const TM = 'geo-thales-midline';
const BS = 'geo-bisector-similarity';
const EB = 'geo-external-bisector';
const TQ = 'geo-triangles-quadrilaterals';

const e1: Exercise = {
  id: 'gtb-1',
  level: 1,
  topicId: T,
  subtopicIds: [TM],
  intro: String.raw`במשולש $ABC$ הנקודה $D$ נמצאת על הצלע $AB$ והנקודה $E$ נמצאת על הצלע $AC$, כך ש-$DE\parallel BC$ (ראו שרטוט). נתון: $AD=6$, $DB=9$, $AE=8$.`,
  diagram: {
    kind: 'geo',
    points: { A: [7.02, 13.25], B: [0, 0], C: [22, 0], D: [4.21, 7.95], E: [13.01, 7.95] },
    polygons: [['A', 'B', 'C']],
    segments: [['D', 'E'], { from: 'A', to: 'D', label: '6' }, { from: 'D', to: 'B', label: '9' }, { from: 'A', to: 'E', label: '8' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $EC$.`,
      hints: [String.raw`ישר שמקביל לאחת מצלעות המשולש חותך את שתי הצלעות האחרות. איזה משפט מקשר בין הקטעים שנוצרים?`, String.raw`לפי משפט תאלס: $\dfrac{AD}{DB}=\dfrac{AE}{EC}$.`],
      check: { kind: 'numeric', answer: 12, verify: '8*9/6' },
      short: String.raw`משפט תאלס: $\dfrac{AD}{DB}=\dfrac{AE}{EC}$, כלומר $\dfrac{6}{9}=\dfrac{8}{EC}$, ולכן $EC=12$.`,
      full: [String.raw`$DE\parallel BC$ (נתון).`, String.raw`משפט תאלס: שני ישרים מקבילים החותכים שוקי זווית מקצים עליהן קטעים פרופורציוניים. לכן $\dfrac{AD}{DB}=\dfrac{AE}{EC}$.`, String.raw`נציב: $\dfrac{6}{9}=\dfrac{8}{EC}$.`, String.raw`$EC=\dfrac{8\cdot 9}{6}=12$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'gtb-2',
  level: 1,
  topicId: T,
  subtopicIds: [TM],
  intro: String.raw`בטרפז $ABCD$ ($AB\parallel DC$) הנקודה $E$ היא אמצע השוק $AD$ והנקודה $F$ היא אמצע השוק $BC$ (ראו שרטוט). נתון: $AB=7$, $EF=12$.`,
  diagram: {
    kind: 'geo',
    points: { A: [3, 8], B: [10, 8], C: [17, 0], D: [0, 0], E: [1.5, 4], F: [13.5, 4] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'B', label: '7' }, { from: 'E', to: 'F', label: '12' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הבסיס $DC$.`,
      hints: [String.raw`$EF$ מחבר את אמצעי השוקיים של הטרפז. איך קוראים לקטע כזה, ומה ידוע על אורכו?`, String.raw`קטע אמצעים בטרפז שווה למחצית סכום הבסיסים: $EF=\dfrac{AB+DC}{2}$.`],
      check: { kind: 'numeric', answer: 17, verify: '2*12-7' },
      short: String.raw`קטע אמצעים בטרפז שווה למחצית סכום הבסיסים: $12=\dfrac{7+DC}{2}$, ולכן $DC=17$.`,
      full: [String.raw`$E$ ו-$F$ הם אמצעי השוקיים, ולכן $EF$ הוא קטע אמצעים בטרפז $ABCD$.`, String.raw`משפט: קטע אמצעים בטרפז מקביל לבסיסים ושווה למחצית סכומם. לכן $EF=\dfrac{AB+DC}{2}$.`, String.raw`נציב: $12=\dfrac{7+DC}{2}$, כלומר $24=7+DC$.`, String.raw`$DC=17$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'gtb-3',
  level: 1,
  topicId: T,
  subtopicIds: [TM, TQ],
  intro: String.raw`במשולש $ABC$ התיכונים $AD$ ו-$BE$ נפגשים בנקודה $M$ (ראו שרטוט). נתון: $AD=18$.`,
  diagram: {
    kind: 'geo',
    points: { A: [3, 15.59], B: [0, 0], C: [24, 0], D: [12, 0], E: [13.5, 7.79], M: [9, 5.2] },
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'D'], ['B', 'E']],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $AM$.`,
      hints: [String.raw`באיזה יחס מחלקת נקודת מפגש התיכונים כל תיכון?`, String.raw`החלק הארוך הוא זה שקרוב לקודקוד: $AM:MD=2:1$, ולכן $AM=\dfrac23 AD$.`],
      check: { kind: 'numeric', answer: 12, verify: '18*2/3' },
      short: String.raw`מפגש התיכונים מחלק כל תיכון ביחס $2:1$ מהקודקוד, ולכן $AM=\dfrac23\cdot 18=12$.`,
      full: [String.raw`משפט: שלושת התיכונים במשולש נפגשים בנקודה אחת, והיא מחלקת כל תיכון ביחס $2:1$, כשהחלק הארוך קרוב לקודקוד.`, String.raw`לכן $AM:MD=2:1$, כלומר $AM=\dfrac{2}{3}AD$.`, String.raw`$AM=\dfrac23\cdot 18=12$ (ו-$MD=6$).`],
    },
  ],
};

const e4: Exercise = {
  id: 'gtb-4',
  level: 1,
  topicId: T,
  subtopicIds: [BS],
  intro: String.raw`במשולש $ABC$ נתון: $AB=12$, $AC=18$, $BC=20$. $AD$ הוא חוצה הזווית $BAC$ (הנקודה $D$ על הצלע $BC$, ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { A: [5.5, 10.665], B: [0, 0], C: [20, 0], D: [8, 0] },
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'D'], { from: 'A', to: 'B', label: '12' }, { from: 'A', to: 'C', label: '18' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו אורך הקטע $BD$?`,
      hints: [String.raw`חוצה זווית במשולש מחלק את הצלע שמול הזווית. באיזה יחס?`, String.raw`$\dfrac{BD}{DC}=\dfrac{AB}{AC}=\dfrac{12}{18}$, ו-$BD+DC=20$. שימו לב איזה קטע צמוד לאיזו צלע.`],
      check: { kind: 'choice', options: [String.raw`$10$`, String.raw`$12$`, String.raw`$8$`, String.raw`$13\tfrac13$`], correct: 2 },
      short: String.raw`משפט חוצה הזווית: $\dfrac{BD}{DC}=\dfrac{AB}{AC}=\dfrac{2}{3}$, ולכן $BD=\dfrac{2}{5}\cdot 20=8$.`,
      full: [String.raw`משפט חוצה הזווית: חוצה זווית פנימית במשולש מחלק את הצלע שמול הזווית לשני קטעים, שהיחס ביניהם שווה ליחס הצלעות הכולאות את הזווית (בהתאמה).`, String.raw`לכן $\dfrac{BD}{DC}=\dfrac{AB}{AC}=\dfrac{12}{18}=\dfrac{2}{3}$.`, String.raw`נסמן $BD=2t$, $DC=3t$. מ-$BD+DC=BC$: $5t=20$, כלומר $t=4$.`, String.raw`$BD=8$ (ו-$DC=12$).`, String.raw`התשובה $10$ מתקבלת מהטעות "חוצה זווית הוא גם תיכון" (נכון רק כש-$AB=AC$), והתשובה $12$ מהיפוך היחס: הקטע $BD$ צמוד לצלע $AB$, הקצרה יותר, ולכן הוא הקצר.`],
    },
  ],
};

const e5: Exercise = {
  id: 'gtb-5',
  level: 2,
  topicId: T,
  subtopicIds: [TM],
  intro: String.raw`נתון קטע $AB$ שאורכו $24$. הנקודה $C$ מחלקת את הקטע $AB$ **חלוקה פנימית** ביחס $AC:CB=5:3$. הנקודה $D$ נמצאת על המשך $AB$ (מעבר ל-$B$) ומחלקת את הקטע $AB$ **חלוקה חיצונית** באותו יחס: $AD:DB=5:3$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], C: [15, 0], B: [24, 0], D: [60, 0] },
    segments: [['A', 'B'], ['B', 'D']],
    labels: [{ at: [12, 0], text: 'AB = 24', dy: 26 }],
    dots: ['A', 'B', 'C', 'D'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $AC$.`,
      hints: [String.raw`בחלוקה פנימית הנקודה נמצאת על הקטע, ולכן $AC+CB=AB$.`, String.raw`סמנו $AC=5t$, $CB=3t$.`],
      check: { kind: 'numeric', answer: 15, verify: '24*5/(5+3)' },
      short: String.raw`$AC=5t$, $CB=3t$, $8t=24$, ולכן $t=3$ ו-$AC=15$.`,
      full: [String.raw`נסמן $AC=5t$, $CB=3t$.`, String.raw`$C$ נמצאת על הקטע $AB$, ולכן $AC+CB=AB$: $5t+3t=24$, כלומר $t=3$.`, String.raw`$AC=5\cdot 3=15$ (ו-$CB=9$).`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הקטע $BD$.`,
      hints: [String.raw`בחלוקה חיצונית הנקודה נמצאת מחוץ לקטע. בטאו את $AD$ בעזרת $AB$ ו-$BD$.`, String.raw`סמנו $BD=x$. אז $AD=24+x$, ו-$\dfrac{24+x}{x}=\dfrac{5}{3}$.`],
      check: { kind: 'numeric', answer: 36, verify: 'root("(24+x)/x-5/3",1,200)' },
      short: String.raw`$BD=x$, $AD=24+x$: $\dfrac{24+x}{x}=\dfrac53$, ולכן $x=36$.`,
      full: [String.raw`נסמן $BD=x$. הנקודה $D$ נמצאת על המשך $AB$ מעבר ל-$B$, ולכן $AD=AB+BD=24+x$.`, String.raw`נתון $\dfrac{AD}{DB}=\dfrac{5}{3}$, כלומר $\dfrac{24+x}{x}=\dfrac{5}{3}$.`, String.raw`$3(24+x)=5x\ \Rightarrow\ 72=2x\ \Rightarrow\ x=36$.`, String.raw`$BD=36$ (ו-$AD=60$; בדיקה: $60:36=5:3$).`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את המרחק בין שתי נקודות החלוקה, כלומר את אורך הקטע $CD$.`,
      hints: [String.raw`הנקודה $B$ נמצאת בין $C$ ל-$D$.`, String.raw`$CD=CB+BD$.`],
      check: { kind: 'numeric', answer: 45, verify: '(24-24*5/(5+3))+root("(24+x)/x-5/3",1,200)' },
      short: String.raw`$CD=CB+BD=9+36=45$.`,
      full: [String.raw`מסעיף א: $CB=AB-AC=24-15=9$.`, String.raw`מסעיף ב: $BD=36$.`, String.raw`$B$ נמצאת בין $C$ ל-$D$, ולכן $CD=CB+BD=9+36=45$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'gtb-6',
  level: 2,
  topicId: T,
  subtopicIds: [EB, BS],
  intro: String.raw`במשולש $ABC$ נתון: $AB=12$, $AC=8$, $BC=10$. הנקודה $F$ נמצאת על המשך הצלע $BA$ (מעבר ל-$A$). חוצה הזווית החיצונית $CAF$ חותך את המשך הצלע $BC$ בנקודה $E$. $AD$ הוא חוצה הזווית הפנימית $BAC$ (הנקודה $D$ על $BC$). ראו שרטוט.`,
  diagram: {
    kind: 'geo',
    points: { A: [9, 7.937], B: [0, 0], C: [10, 0], D: [6, 0], E: [30, 0], F: [12.15, 10.715] },
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'D'], ['A', 'E'], ['C', 'E'], ['A', 'F'], { from: 'A', to: 'B', label: '12' }, { from: 'A', to: 'C', label: '8' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $CE$.`,
      hints: [String.raw`חוצה זווית חיצונית מחלק את הצלע שמול הזווית חלוקה חיצונית. באיזה יחס?`, String.raw`$\dfrac{BE}{CE}=\dfrac{AB}{AC}$. סמנו $CE=x$, ואז $BE=10+x$.`],
      check: { kind: 'numeric', answer: 20, verify: 'root("(10+x)/x-12/8",1,200)' },
      short: String.raw`משפט חוצה זווית חיצונית: $\dfrac{BE}{CE}=\dfrac{AB}{AC}$, כלומר $\dfrac{10+x}{x}=\dfrac{12}{8}$, ולכן $CE=20$.`,
      full: [String.raw`משפט חוצה זווית חיצונית: חוצה זווית חיצונית במשולש (שחותך את המשך הצלע שמול הזווית) מחלק את הצלע הזאת חלוקה חיצונית, ביחס הצלעות הכולאות את הזווית הפנימית: $\dfrac{BE}{CE}=\dfrac{AB}{AC}$.`, String.raw`נסמן $CE=x$. הנקודה $E$ על המשך $BC$ מעבר ל-$C$, ולכן $BE=10+x$.`, String.raw`$\dfrac{10+x}{x}=\dfrac{12}{8}=\dfrac32\ \Rightarrow\ 2(10+x)=3x\ \Rightarrow\ x=20$.`, String.raw`$CE=20$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הקטע $DE$.`,
      hints: [String.raw`מצאו קודם את $DC$ בעזרת משפט חוצה הזווית הפנימית.`, String.raw`$\dfrac{BD}{DC}=\dfrac{12}{8}$ ו-$BD+DC=10$. אחר כך $DE=DC+CE$.`],
      check: { kind: 'numeric', answer: 24, verify: '10*8/(12+8)+root("(10+x)/x-12/8",1,200)' },
      short: String.raw`$\dfrac{BD}{DC}=\dfrac32$, ולכן $DC=4$; $DE=DC+CE=4+20=24$.`,
      full: [String.raw`משפט חוצה הזווית הפנימית: $\dfrac{BD}{DC}=\dfrac{AB}{AC}=\dfrac{12}{8}=\dfrac{3}{2}$.`, String.raw`נסמן $BD=3t$, $DC=2t$: $5t=10$, $t=2$, ולכן $DC=4$ (ו-$BD=6$).`, String.raw`$C$ נמצאת בין $D$ ל-$E$, ולכן $DE=DC+CE=4+20=24$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`במשולש אחר, $PQR$, מעבירים את חוצה הזווית החיצונית שליד הקודקוד $P$. באיזה מקרה הוא **אינו** חותך את הישר $QR$?`,
      hints: [String.raw`לפי המשפט, נקודת החיתוך $E$ מקיימת $\dfrac{QE}{RE}=\dfrac{PQ}{PR}$. האם ייתכן ש-$QE=RE$ כאשר $E$ מחוץ לקטע $QR$?`, String.raw`אם היחס הוא $1$ אין נקודה מתאימה על המשך הצלע. מה אפשר לומר אז על חוצה הזווית החיצונית ועל הישר $QR$?`],
      check: { kind: 'choice', options: [String.raw`כאשר $PQ=PR$`, String.raw`כאשר $\angle QPR=90^\circ$`, String.raw`כאשר $QR$ היא הצלע הגדולה במשולש`, String.raw`אין מקרה כזה: הוא תמיד חותך את הישר $QR$`], correct: 0 },
      short: String.raw`כאשר $PQ=PR$ חוצה הזווית החיצונית מקביל לבסיס $QR$, ולכן אינו חותך אותו.`,
      full: [String.raw`נניח ש-$PQ=PR$. הזווית החיצונית שליד $P$ שווה לסכום שתי הזוויות הפנימיות שאינן צמודות לה: $\angle Q+\angle R=2\angle R$ (זוויות הבסיס שוות).`, String.raw`חוצה הזווית החיצונית יוצר לכן עם הצלע $PR$ זווית ששווה ל-$\angle R$. אלה זוויות מתחלפות שוות בין החוצה ובין הישר $QR$, ולכן החוצה מקביל ל-$QR$ ואינו חותך אותו.`, String.raw`זה מתאים למשפט: נקודת חיתוך $E$ הייתה צריכה לקיים $\dfrac{QE}{RE}=\dfrac{PQ}{PR}=1$, אבל לנקודה שמחוץ לקטע $QR$ המרחקים מ-$Q$ ומ-$R$ שונים זה מזה.`, String.raw`כאשר $PQ\ne PR$ היחס שונה מ-$1$ והחוצה חותך את המשך $QR$ (בצד של הצלע הקצרה), בלי קשר לגודל הזווית $P$ או לשאלה איזו צלע גדולה.`],
    },
  ],
};

const e7Points = {
  A: [0, 0], B: [8, -4], C: [14, 0], D: [5, 5.539],
  K: [4, -2], L: [11, -2], M: [9.5, 2.77], N: [2.5, 2.77],
} satisfies Record<string, Pt>;

const e7: Exercise = {
  id: 'gtb-7',
  level: 2,
  topicId: T,
  subtopicIds: [TM, TQ],
  intro: String.raw`במרובע $ABCD$ הנקודות $K$, $L$, $M$, $N$ הן אמצעי הצלעות $AB$, $BC$, $CD$, $DA$ בהתאמה (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e7Points,
    polygons: [['A', 'B', 'C', 'D'], ['K', 'L', 'M', 'N']],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e7Points,
    polygons: [['A', 'B', 'C', 'D'], ['K', 'L', 'M', 'N']],
    segments: [{ from: 'A', to: 'C', dashed: true, accent: true }, { from: 'B', to: 'D', dashed: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי המרובע $KLMN$ הוא מקבילית.`,
      hints: [String.raw`העבירו את האלכסון $AC$. הוא מחלק את המרובע לשני משולשים.`, String.raw`$KL$ הוא קטע אמצעים במשולש $ABC$, ו-$NM$ הוא קטע אמצעים במשולש $ACD$. מה נובע לגבי כל אחד מהם ביחס ל-$AC$?`],
      check: { kind: 'self' },
      short: String.raw`$KL$ ו-$NM$ קטעי אמצעים במשולשים $ABC$ ו-$ACD$: שניהם מקבילים ל-$AC$ ושווים למחציתו, ולכן $KLMN$ מקבילית.`,
      full: [String.raw`בניית עזר: נעביר את האלכסון $AC$.`, String.raw`במשולש $ABC$: $K$ אמצע $AB$ ו-$L$ אמצע $BC$ (נתון), ולכן $KL$ קטע אמצעים. משפט: קטע אמצעים במשולש מקביל לצלע השלישית ושווה למחציתה. לכן $KL\parallel AC$ ו-$KL=\dfrac{AC}{2}$.`, String.raw`במשולש $ACD$: $N$ אמצע $DA$ ו-$M$ אמצע $CD$ (נתון), ולכן $NM$ קטע אמצעים: $NM\parallel AC$ ו-$NM=\dfrac{AC}{2}$.`, String.raw`מכאן $KL\parallel NM$ (שני ישרים המקבילים לישר שלישי מקבילים זה לזה) ו-$KL=NM$.`, String.raw`משפט: מרובע שבו זוג צלעות נגדיות מקבילות ושוות הוא מקבילית. לכן $KLMN$ מקבילית.`],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון גם: $AC=14$, $BD=10$. חשבו את היקף המקבילית $KLMN$.`,
      hints: [String.raw`$KL$ שווה למחצית $AC$. למחצית של איזה אלכסון שווה $LM$?`, String.raw`$LM$ הוא קטע אמצעים במשולש $BCD$, ולכן $LM=\dfrac{BD}{2}$.`],
      check: { kind: 'numeric', answer: 24, verify: '2*(14/2)+2*(10/2)' },
      short: String.raw`$KL=NM=\dfrac{AC}{2}=7$, $LM=KN=\dfrac{BD}{2}=5$, וההיקף $2\cdot 7+2\cdot 5=24$ (סכום האלכסונים).`,
      full: [String.raw`מסעיף א: $KL=NM=\dfrac{AC}{2}=7$.`, String.raw`במשולש $BCD$: $L$ אמצע $BC$ ו-$M$ אמצע $CD$, ולכן $LM$ קטע אמצעים ו-$LM=\dfrac{BD}{2}=5$. במקבילית צלעות נגדיות שוות, ולכן גם $KN=5$.`, String.raw`ההיקף: $7+5+7+5=24$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם שהאלכסונים $AC$ ו-$BD$ מאונכים זה לזה (ואורכיהם כמו בסעיף ב). מהו הסוג המדויק ביותר של המרובע $KLMN$?`,
      hints: [String.raw`$KL\parallel AC$ ו-$LM\parallel BD$. מה הזווית בין $KL$ ל-$LM$?`, String.raw`הזווית $KLM$ ישרה. האם הצלעות הסמוכות $KL$ ו-$LM$ שוות?`],
      check: { kind: 'choice', options: [String.raw`מעוין`, String.raw`ריבוע`, String.raw`מקבילית שאינה מלבן ואינה מעוין`, String.raw`מלבן`], correct: 3 },
      short: String.raw`$KL\parallel AC$, $LM\parallel BD$ ו-$AC\perp BD$, ולכן $\angle KLM=90^\circ$: מלבן. הוא אינו ריבוע כי $KL=7\ne 5=LM$.`,
      full: [String.raw`$KL\parallel AC$ ו-$LM\parallel BD$ (קטעי אמצעים).`, String.raw`$AC\perp BD$ (נתון). ישרים המקבילים לשני ישרים מאונכים מאונכים זה לזה, ולכן $KL\perp LM$, כלומר $\angle KLM=90^\circ$.`, String.raw`משפט: מקבילית שיש בה זווית ישרה היא מלבן. לכן $KLMN$ מלבן.`, String.raw`$KL=7$ ו-$LM=5$: צלעות סמוכות אינן שוות, ולכן המלבן אינו ריבוע (וגם אינו מעוין).`],
    },
  ],
};

const e8Points = {
  A: [6.875, 7.262], B: [0, 0], C: [20, 0], D: [4.125, 4.357], E: [12.125, 4.357], F: [8, 0],
} satisfies Record<string, Pt>;

const e8: Exercise = {
  id: 'gtb-8',
  level: 2,
  topicId: T,
  subtopicIds: [TM],
  intro: String.raw`במשולש $ABC$ הנקודה $D$ נמצאת על הצלע $AB$ והנקודה $E$ נמצאת על הצלע $AC$ (ראו שרטוט). נתון: $AD=4$, $DB=6$, $AE=6$, $EC=9$.`,
  diagram: {
    kind: 'geo',
    points: { A: e8Points.A, B: e8Points.B, C: e8Points.C, D: e8Points.D, E: e8Points.E },
    polygons: [['A', 'B', 'C']],
    segments: [['D', 'E'], { from: 'A', to: 'D', label: '4' }, { from: 'D', to: 'B', label: '6' }, { from: 'A', to: 'E', label: '6' }, { from: 'E', to: 'C', label: '9' }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e8Points,
    polygons: [['A', 'B', 'C']],
    segments: [['D', 'E'], { from: 'E', to: 'F', accent: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $DE\parallel BC$.`,
      hints: [String.raw`השוו את היחסים $\dfrac{AD}{DB}$ ו-$\dfrac{AE}{EC}$.`, String.raw`היחסים שווים. איזה משפט מסיק מכך שהישרים מקבילים?`],
      check: { kind: 'self' },
      short: String.raw`$\dfrac{AD}{DB}=\dfrac46=\dfrac23$ ו-$\dfrac{AE}{EC}=\dfrac69=\dfrac23$, ולכן $DE\parallel BC$ לפי המשפט ההפוך למשפט תאלס.`,
      full: [String.raw`$\dfrac{AD}{DB}=\dfrac{4}{6}=\dfrac{2}{3}$ (נתון).`, String.raw`$\dfrac{AE}{EC}=\dfrac{6}{9}=\dfrac{2}{3}$ (נתון).`, String.raw`לכן $\dfrac{AD}{DB}=\dfrac{AE}{EC}$.`, String.raw`המשפט ההפוך למשפט תאלס: שני ישרים החותכים שוקי זווית ומקצים עליהן קטעים פרופורציוניים הם ישרים מקבילים. לכן $DE\parallel BC$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון גם: $BC=20$. חשבו את אורך הקטע $DE$.`,
      hints: [String.raw`היחס בין $DE$ ל-$BC$ אינו $\dfrac{AD}{DB}$. איזה יחס מתאים?`, String.raw`הרחבת משפט תאלס: $\dfrac{DE}{BC}=\dfrac{AD}{AB}$, כאשר $AB=AD+DB$.`],
      check: { kind: 'numeric', answer: 8, verify: '20*4/(4+6)' },
      short: String.raw`הרחבת משפט תאלס: $\dfrac{DE}{BC}=\dfrac{AD}{AB}=\dfrac{4}{10}$, ולכן $DE=8$.`,
      full: [String.raw`$DE\parallel BC$ (הוכח בסעיף א).`, String.raw`הרחבת משפט תאלס: ישר המקביל לצלע במשולש יוצר משולש שצלעותיו פרופורציוניות לצלעות המשולש המקורי: $\dfrac{AD}{AB}=\dfrac{AE}{AC}=\dfrac{DE}{BC}$.`, String.raw`$AB=AD+DB=10$, ולכן $\dfrac{DE}{20}=\dfrac{4}{10}$.`, String.raw`$DE=8$. (טעות נפוצה: להציב $\dfrac{AD}{DB}=\dfrac46$ ולקבל $13\tfrac13$.)`],
    },
    {
      label: 'ג',
      prompt: String.raw`דרך הנקודה $E$ מעבירים ישר המקביל ל-$AB$, והוא חותך את הצלע $BC$ בנקודה $F$. חשבו את אורך הקטע $FC$.`,
      hints: [String.raw`הפעם הזווית שאת שוקיה חותכים המקבילים היא הזווית $C$.`, String.raw`לפי משפט תאלס ($EF\parallel AB$): $\dfrac{CF}{FB}=\dfrac{CE}{EA}=\dfrac{9}{6}$, ו-$CF+FB=20$.`],
      check: { kind: 'numeric', answer: 12, verify: '20*9/(6+9)' },
      short: String.raw`משפט תאלס עם $EF\parallel AB$: $\dfrac{CF}{FB}=\dfrac{CE}{EA}=\dfrac32$, ולכן $FC=\dfrac35\cdot 20=12$.`,
      full: [String.raw`$EF\parallel AB$ (נתון), והישרים חותכים את שוקי הזווית $C$.`, String.raw`לפי משפט תאלס: $\dfrac{CF}{FB}=\dfrac{CE}{EA}=\dfrac{9}{6}=\dfrac{3}{2}$.`, String.raw`נסמן $CF=3t$, $FB=2t$: $5t=20$, $t=4$, ולכן $FC=12$ ו-$FB=8$.`, String.raw`בדיקה: במרובע $DEFB$ מתקיים $DE\parallel BF$ ו-$EF\parallel DB$, ולכן הוא מקבילית ו-$BF=DE=8$, כמו שהתקבל.`],
    },
  ],
};

const e9Points = {
  A: [9.2, 14.4], B: [0, 0], C: [10, 0], D: [9.6, 7.2], E: [4.6, 7.2], M: [6.4, 4.8], F: [3.2, 2.4], G: [8.2, 2.4],
} satisfies Record<string, Pt>;

const e9: Exercise = {
  id: 'gtb-9',
  level: 3,
  topicId: T,
  subtopicIds: [TM, TQ],
  intro: String.raw`במשולש $ABC$ התיכונים $BD$ ו-$CE$ נפגשים בנקודה $M$ ($D$ אמצע $AC$, $E$ אמצע $AB$). הנקודה $F$ היא אמצע הקטע $BM$ והנקודה $G$ היא אמצע הקטע $CM$ (ראו שרטוט).

בסעיפים א–ב אין להשתמש במשפט על מפגש התיכונים.`,
  diagram: {
    kind: 'geo',
    points: e9Points,
    polygons: [['A', 'B', 'C'], ['D', 'E', 'F', 'G']],
    segments: [['B', 'D'], ['C', 'E']],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e9Points,
    polygons: [['A', 'B', 'C'], ['D', 'E', 'F', 'G']],
    segments: [['B', 'D'], ['C', 'E'], { from: 'E', to: 'D', label: '5', accent: true }, { from: 'M', to: 'D', label: '4' }, { from: 'M', to: 'E', label: '3' }],
    angles: [{ at: 'M', from: 'D', to: 'E', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי המרובע $DEFG$ הוא מקבילית.`,
      hints: [String.raw`$ED$ מחבר אמצעים של שתי צלעות במשולש $ABC$. באיזה משולש $FG$ מחבר אמצעים של שתי צלעות?`, String.raw`$ED$ קטע אמצעים במשולש $ABC$ ו-$FG$ קטע אמצעים במשולש $MBC$. שניהם מקבילים ל-$BC$ ושווים למחציתה.`],
      check: { kind: 'self' },
      short: String.raw`$ED$ קטע אמצעים ב-$\triangle ABC$ ו-$FG$ קטע אמצעים ב-$\triangle MBC$: שניהם מקבילים ל-$BC$ ושווים ל-$\dfrac{BC}{2}$, ולכן $DEFG$ מקבילית.`,
      full: [String.raw`במשולש $ABC$: $E$ אמצע $AB$ ו-$D$ אמצע $AC$ (נתון), ולכן $ED$ קטע אמצעים: $ED\parallel BC$ ו-$ED=\dfrac{BC}{2}$.`, String.raw`במשולש $MBC$: $F$ אמצע $BM$ ו-$G$ אמצע $CM$ (נתון), ולכן $FG$ קטע אמצעים: $FG\parallel BC$ ו-$FG=\dfrac{BC}{2}$.`, String.raw`מכאן $ED\parallel FG$ (שניהם מקבילים ל-$BC$) ו-$ED=FG$.`, String.raw`משפט: מרובע שבו זוג צלעות נגדיות מקבילות ושוות הוא מקבילית. לכן $DEFG$ מקבילית.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו, בעזרת סעיף א, כי $BM=2\cdot MD$.`,
      hints: [String.raw`מהם האלכסונים של המקבילית $DEFG$, ובאיזו נקודה הם נפגשים?`, String.raw`האלכסונים $DF$ ו-$EG$ נפגשים ב-$M$ וחוצים זה את זה, ולכן $FM=MD$. מה ידוע על $BF$ ו-$FM$?`],
      check: { kind: 'self' },
      short: String.raw`אלכסוני המקבילית חוצים זה את זה: $FM=MD$; ו-$BF=FM$ ($F$ אמצע $BM$). לכן $BM=BF+FM=2MD$.`,
      full: [String.raw`האלכסונים של המקבילית $DEFG$ הם $DF$ ו-$EG$. הנקודות $F$, $M$, $D$ נמצאות על התיכון $BD$, והנקודות $G$, $M$, $E$ על התיכון $CE$, ולכן האלכסונים נפגשים בנקודה $M$.`, String.raw`משפט: במקבילית האלכסונים חוצים זה את זה. לכן $FM=MD$ (וגם $GM=ME$).`, String.raw`$BF=FM$ (נתון: $F$ אמצע $BM$).`, String.raw`לכן $BF=FM=MD$, ו-$BM=BF+FM=2\cdot MD$.`, String.raw`באותו אופן $CM=2\cdot ME$. זו ההוכחה למשפט: מפגש התיכונים מחלק כל תיכון ביחס $2:1$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: $BD=12$, $CE=9$, $BC=10$. חשבו את אורך האלכסון $DF$ של המקבילית.`,
      hints: [String.raw`לפי סעיף ב, התיכון $BD$ מחולק לשלושה קטעים שווים: $BF=FM=MD$.`, String.raw`$DF=FM+MD=\dfrac23 BD$.`],
      check: { kind: 'numeric', answer: 8, verify: '12/3+(12*2/3)/2' },
      short: String.raw`$BF=FM=MD=\dfrac{12}{3}=4$, ולכן $DF=FM+MD=8$.`,
      full: [String.raw`מסעיף ב: $BF=FM=MD$, ולכן כל אחד מהם שווה ל-$\dfrac{BD}{3}=\dfrac{12}{3}=4$.`, String.raw`$DF=FM+MD=4+4=8$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו כי המקבילית $DEFG$ היא מעוין.`,
      hints: [String.raw`חשבו את $ME$, את $MD$ ואת $ED$, ובדקו איזה משולש הוא $MED$.`, String.raw`$ME=3$, $MD=4$, $ED=5$, ו-$3^2+4^2=5^2$. מה נובע לגבי הזווית בין האלכסונים של המקבילית?`],
      check: { kind: 'self' },
      short: String.raw`$ME=3$, $MD=4$, $ED=5$ ו-$3^2+4^2=5^2$, ולכן $\angle EMD=90^\circ$: האלכסונים מאונכים, והמקבילית היא מעוין.`,
      full: [String.raw`$MD=\dfrac{BD}{3}=4$ (סעיף ג). באותו אופן $CM=2ME$, ולכן $ME=\dfrac{CE}{3}=3$.`, String.raw`$ED=\dfrac{BC}{2}=5$ (קטע אמצעים במשולש $ABC$).`, String.raw`במשולש $MED$: $ME^2+MD^2=9+16=25=ED^2$. לפי המשפט ההפוך למשפט פיתגורס, $\angle EMD=90^\circ$.`, String.raw`כלומר האלכסונים $DF$ ו-$EG$ של המקבילית מאונכים זה לזה.`, String.raw`משפט: מקבילית שאלכסוניה מאונכים זה לזה היא מעוין. לכן $DEFG$ מעוין.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המשולש $ABC$.`,
      hints: [String.raw`מסעיף ד נובע ש-$CE\perp BD$. מהו הגובה לצלע $BD$ במשולש $BDC$?`, String.raw`$S_{BDC}=\dfrac{BD\cdot CM}{2}$, והתיכון $BD$ מחלק את המשולש $ABC$ לשני משולשים שווי שטח.`],
      check: { kind: 'numeric', answer: 72, verify: '2*(12*(9*2/3)/2)' },
      short: String.raw`$CM=6$ הוא הגובה ל-$BD$ במשולש $BDC$: $S_{BDC}=\dfrac{12\cdot 6}{2}=36$, והתיכון חוצה את השטח: $S_{ABC}=72$.`,
      full: [String.raw`מסעיף ד: $CE\perp BD$, ולכן $CM$ הוא הגובה לצלע $BD$ במשולש $BDC$.`, String.raw`$CM=\dfrac23 CE=6$.`, String.raw`$S_{BDC}=\dfrac{BD\cdot CM}{2}=\dfrac{12\cdot 6}{2}=36$.`, String.raw`$BD$ תיכון במשולש $ABC$. תיכון מחלק את המשולש לשני משולשים שווי שטח (בסיסים שווים $AD=DC$ וגובה משותף מ-$B$), ולכן $S_{ABD}=S_{BDC}$.`, String.raw`$S_{ABC}=2\cdot 36=72$.`],
    },
  ],
};

const e10Points = { A: [0, 6], B: [0, 0], C: [8, 0], D: [3, 0], E: [3, 3.75] } satisfies Record<string, Pt>;

const e10: Exercise = {
  id: 'gtb-10',
  level: 3,
  topicId: T,
  subtopicIds: [BS, TM, TQ],
  intro: String.raw`במשולש ישר זווית $ABC$ ($\angle ABC=90^\circ$) נתון: $AB=6$, $BC=8$. $AD$ הוא חוצה הזווית $BAC$ (הנקודה $D$ על הצלע $BC$). דרך הנקודה $D$ מעבירים ישר המקביל ל-$AB$, והוא חותך את הצלע $AC$ בנקודה $E$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e10Points,
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'D'], ['D', 'E'], { from: 'A', to: 'B', label: '6' }],
    labels: [{ at: [4, 0], text: 'BC = 8', dy: 26 }],
    angles: [{ at: 'B', from: 'C', to: 'A', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $BD$.`,
      hints: [String.raw`כדי להשתמש במשפט חוצה הזווית צריך את שתי הצלעות שכולאות את הזווית $A$. מצאו את $AC$.`, String.raw`$AC=10$, ולכן $\dfrac{BD}{DC}=\dfrac{AB}{AC}=\dfrac{6}{10}$, ו-$BD+DC=8$.`],
      check: { kind: 'numeric', answer: 3, verify: '8*6/(6+sqrt(6^2+8^2))' },
      short: String.raw`$AC=10$ (פיתגורס); משפט חוצה הזווית: $\dfrac{BD}{DC}=\dfrac{6}{10}=\dfrac35$, ולכן $BD=\dfrac38\cdot 8=3$.`,
      full: [String.raw`לפי משפט פיתגורס במשולש $ABC$: $AC=\sqrt{6^2+8^2}=10$.`, String.raw`משפט חוצה הזווית: $\dfrac{BD}{DC}=\dfrac{AB}{AC}=\dfrac{6}{10}=\dfrac{3}{5}$.`, String.raw`נסמן $BD=3t$, $DC=5t$: $8t=8$, $t=1$.`, String.raw`$BD=3$ (ו-$DC=5$).`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך חוצה הזווית $AD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`באיזה משולש ישר זווית $AD$ הוא היתר?`, String.raw`במשולש $ABD$: $AD^2=AB^2+BD^2$.`],
      check: { kind: 'numeric', answer: 6.70820393, tol: 0.01, verify: 'sqrt(6^2+(8*6/(6+sqrt(6^2+8^2)))^2)' },
      short: String.raw`במשולש ישר הזווית $ABD$: $AD=\sqrt{6^2+3^2}=\sqrt{45}=3\sqrt5\approx 6.71$.`,
      full: [String.raw`המשולש $ABD$ ישר זווית ($\angle ABD=90^\circ$).`, String.raw`לפי משפט פיתגורס: $AD^2=AB^2+BD^2=36+9=45$.`, String.raw`$AD=\sqrt{45}=3\sqrt5\approx 6.71$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הקטע $AE$.`,
      hints: [String.raw`$DE\parallel AB$, והישרים חותכים את שוקי הזווית $C$.`, String.raw`לפי משפט תאלס: $\dfrac{AE}{EC}=\dfrac{BD}{DC}=\dfrac35$, ו-$AE+EC=10$.`],
      check: { kind: 'numeric', answer: 3.75, verify: 'sqrt(6^2+8^2)*(8*6/(6+sqrt(6^2+8^2)))/8' },
      short: String.raw`משפט תאלס ($DE\parallel AB$): $\dfrac{AE}{EC}=\dfrac{BD}{DC}=\dfrac35$, ולכן $AE=\dfrac38\cdot 10=3.75$.`,
      full: [String.raw`$DE\parallel AB$ (נתון), והישרים $DE$ ו-$AB$ חותכים את שוקי הזווית $C$.`, String.raw`לפי משפט תאלס: $\dfrac{AE}{EC}=\dfrac{BD}{DC}=\dfrac{3}{5}$.`, String.raw`נסמן $AE=3k$, $EC=5k$: $8k=AC=10$, $k=1.25$.`, String.raw`$AE=3.75$ (ו-$EC=6.25$).`],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו כי המשולש $ADE$ שווה שוקיים.`,
      hints: [String.raw`חפשו זוויות מתחלפות בין המקבילים $DE$ ו-$AB$, כשהחותך הוא $AD$.`, String.raw`$\angle EDA=\angle DAB$ (מתחלפות) ו-$\angle DAB=\angle DAE$ (חוצה זווית). מה נובע במשולש $ADE$?`],
      check: { kind: 'self' },
      short: String.raw`$\angle EDA=\angle DAB$ (מתחלפות, $DE\parallel AB$) $=\angle DAE$ (חוצה זווית), ולכן $AE=ED$.`,
      full: [String.raw`$\angle EDA=\angle DAB$ (זוויות מתחלפות בין הישרים המקבילים $DE\parallel AB$, שנחתכים על ידי $AD$).`, String.raw`$\angle DAB=\angle DAE$ (נתון: $AD$ חוצה את הזווית $BAC$).`, String.raw`לכן $\angle EDA=\angle DAE$ (כלל המעבר).`, String.raw`משפט: במשולש, מול זוויות שוות נמצאות צלעות שוות. לכן במשולש $ADE$: $AE=ED$, והמשולש שווה שוקיים.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המשולש $ADE$.`,
      hints: [String.raw`מסעיף ד: $ED=AE$. בחרו את $ED$ כבסיס. מה הגובה אליו מהקודקוד $A$?`, String.raw`$DE\parallel AB$ ו-$AB\perp BC$, ולכן המרחק מ-$A$ לישר $DE$ שווה ל-$BD$.`],
      check: { kind: 'numeric', answer: 5.625, verify: '(sqrt(6^2+8^2)*3/8)*(8*6/(6+sqrt(6^2+8^2)))/2' },
      short: String.raw`$ED=AE=3.75$, והגובה מ-$A$ ל-$ED$ הוא המרחק בין המקבילים, $BD=3$: $S=\dfrac{3.75\cdot 3}{2}=5.625$.`,
      full: [String.raw`מסעיף ד: $ED=AE=3.75$.`, String.raw`$AB\perp BC$ ו-$DE\parallel AB$, ולכן גם $DE\perp BC$. הקטע $BD$ מאונך לשני הישרים המקבילים $AB$ ו-$DE$, ולכן המרחק ביניהם הוא $BD=3$.`, String.raw`לכן הגובה מהקודקוד $A$ לישר $DE$ במשולש $ADE$ שווה ל-$3$.`, String.raw`$S_{ADE}=\dfrac{ED\cdot 3}{2}=\dfrac{3.75\cdot 3}{2}=5.625$.`, String.raw`בדיקה: $S_{ADC}=\dfrac{DC\cdot AB}{2}=15$, ו-$\dfrac{S_{ADE}}{S_{ADC}}=\dfrac{AE}{AC}=\dfrac{3.75}{10}$ (גובה משותף מ-$D$), כלומר $S_{ADE}=15\cdot 0.375=5.625$.`],
    },
  ],
};

const e11Points = {
  A: [7, 5.657], B: [0, 0], C: [5, 0], D: [3, 0], E: [15, 0], F: [9.1, 7.354],
} satisfies Record<string, Pt>;

const e11: Exercise = {
  id: 'gtb-11',
  level: 3,
  topicId: T,
  subtopicIds: [EB, BS, TQ],
  intro: String.raw`במשולש $ABC$ נתון: $AB=9$, $AC=6$. הנקודה $D$ נמצאת על הצלע $BC$ כך ש-$BD=3$, $DC=2$. הנקודה $E$ נמצאת על המשך הצלע $BC$ (מעבר ל-$C$) כך ש-$CE=10$. הנקודה $F$ נמצאת על המשך הצלע $BA$ (מעבר ל-$A$). ראו שרטוט.`,
  diagram: {
    kind: 'geo',
    points: e11Points,
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'D'], ['A', 'E'], ['C', 'E'], ['A', 'F'], { from: 'A', to: 'B', label: '9' }, { from: 'A', to: 'C', label: '6' }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { ...e11Points, M: [9, 0] },
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'D'], ['A', 'E'], ['C', 'E'], ['A', 'F'], { from: 'A', to: 'M', accent: true, label: '6' }],
    angles: [{ at: 'A', from: 'E', to: 'D', right: true }],
    dots: ['M'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $AD$ חוצה את הזווית $BAC$.`,
      hints: [String.raw`השוו את היחס $\dfrac{BD}{DC}$ ליחס $\dfrac{AB}{AC}$.`, String.raw`השתמשו במשפט ההפוך למשפט חוצה הזווית.`],
      check: { kind: 'self' },
      short: String.raw`$\dfrac{BD}{DC}=\dfrac32=\dfrac96=\dfrac{AB}{AC}$, ולכן $AD$ חוצה את $\angle BAC$ (המשפט ההפוך למשפט חוצה הזווית).`,
      full: [String.raw`$\dfrac{BD}{DC}=\dfrac{3}{2}$ ו-$\dfrac{AB}{AC}=\dfrac{9}{6}=\dfrac{3}{2}$ (נתון), ולכן $\dfrac{BD}{DC}=\dfrac{AB}{AC}$.`, String.raw`המשפט ההפוך למשפט חוצה הזווית: ישר העובר דרך קודקוד של משולש ומחלק את הצלע שמול הקודקוד חלוקה פנימית ביחס שתי הצלעות האחרות (בהתאמה), חוצה את זווית המשולש שבאותו קודקוד.`, String.raw`לכן $AD$ חוצה את הזווית $BAC$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $AE$ חוצה את הזווית החיצונית $CAF$.`,
      hints: [String.raw`חשבו את $BE$, והשוו את היחס $\dfrac{BE}{CE}$ ליחס $\dfrac{AB}{AC}$.`, String.raw`$BE=BC+CE=15$. השתמשו במשפט ההפוך למשפט חוצה זווית חיצונית.`],
      check: { kind: 'self' },
      short: String.raw`$BE=15$, $\dfrac{BE}{CE}=\dfrac{15}{10}=\dfrac32=\dfrac{AB}{AC}$, ולכן $AE$ חוצה את הזווית החיצונית $CAF$ (המשפט ההפוך).`,
      full: [String.raw`$BC=BD+DC=5$, ו-$E$ על המשך $BC$ מעבר ל-$C$, ולכן $BE=BC+CE=5+10=15$.`, String.raw`$\dfrac{BE}{CE}=\dfrac{15}{10}=\dfrac{3}{2}=\dfrac{AB}{AC}$.`, String.raw`כלומר $E$ מחלקת את הצלע $BC$ חלוקה חיצונית ביחס הצלעות $AB:AC$.`, String.raw`המשפט ההפוך למשפט חוצה זווית חיצונית: ישר העובר דרך קודקוד של משולש ומחלק את הצלע שמול הקודקוד חלוקה חיצונית ביחס שתי הצלעות האחרות (בהתאמה), חוצה את הזווית החיצונית שליד אותו קודקוד.`, String.raw`לכן $AE$ חוצה את הזווית החיצונית $CAF$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי $\angle DAE=90^\circ$.`,
      hints: [String.raw`הזוויות $BAC$ ו-$CAF$ צמודות. מה סכומן?`, String.raw`סמנו $\angle BAD=\angle DAC=\alpha$ ו-$\angle CAE=\angle EAF=\beta$. אז $2\alpha+2\beta=180^\circ$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle DAC=\alpha$, $\angle CAE=\beta$ ו-$2\alpha+2\beta=180^\circ$ (זוויות צמודות), ולכן $\angle DAE=\alpha+\beta=90^\circ$.`,
      full: [String.raw`נסמן $\angle BAD=\angle DAC=\alpha$ ($AD$ חוצה זווית, סעיף א) ו-$\angle CAE=\angle EAF=\beta$ ($AE$ חוצה זווית, סעיף ב).`, String.raw`הזוויות $BAC$ ו-$CAF$ צמודות ($F$ על המשך $BA$), ולכן סכומן $180^\circ$: $2\alpha+2\beta=180^\circ$.`, String.raw`מכאן $\alpha+\beta=90^\circ$.`, String.raw`$\angle DAE=\angle DAC+\angle CAE=\alpha+\beta=90^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`הנקודה $M$ היא אמצע הקטע $DE$. חשבו את אורך הקטע $AM$.`,
      hints: [String.raw`לפי סעיף ג, המשולש $DAE$ ישר זווית. מה התפקיד של $AM$ במשולש הזה?`, String.raw`$AM$ הוא התיכון ליתר $DE$, ולכן הוא שווה למחצית היתר. $DE=DC+CE$.`],
      check: { kind: 'numeric', answer: 6, verify: '(2+10)/2' },
      short: String.raw`$DE=2+10=12$, ו-$AM$ תיכון ליתר במשולש ישר הזווית $DAE$: $AM=\dfrac{DE}{2}=6$.`,
      full: [String.raw`$DE=DC+CE=2+10=12$.`, String.raw`המשולש $DAE$ ישר זווית ($\angle DAE=90^\circ$, סעיף ג) ו-$DE$ הוא היתר שלו. $M$ אמצע $DE$, ולכן $AM$ הוא התיכון ליתר.`, String.raw`משפט: במשולש ישר זווית, התיכון ליתר שווה למחצית היתר.`, String.raw`$AM=\dfrac{DE}{2}=6$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את המכפלה $MB\cdot MC$, והשוו אותה ל-$MA^2$.`,
      hints: [String.raw`$MD=ME=6$. מקמו את הנקודות $B$, $D$, $C$, $M$ על הישר לפי הסדר.`, String.raw`$MB=MD+DB$ ו-$MC=MD-DC$.`],
      check: { kind: 'numeric', answer: 36, verify: '((2+10)/2+3)*((2+10)/2-2)' },
      short: String.raw`$MB=6+3=9$, $MC=6-2=4$, ולכן $MB\cdot MC=36=MA^2$.`,
      full: [String.raw`$M$ אמצע $DE$, ולכן $MD=6$. מכיוון ש-$DC=2<6$, סדר הנקודות על הישר הוא $B$, $D$, $C$, $M$, $E$.`, String.raw`$MB=MD+DB=6+3=9$.`, String.raw`$MC=MD-DC=6-2=4$.`, String.raw`$MB\cdot MC=9\cdot 4=36$, ו-$MA^2=6^2=36$. כלומר $MA^2=MB\cdot MC$.`],
    },
  ],
};

const e12Points = {
  A: [2, 9], B: [8, 9], C: [14, 0], D: [0, 0],
  E: [1, 4.5], F: [11, 4.5], P: [8, 4.5], Q: [4, 4.5],
  O: [5.6, 6.3], G: [1.4, 6.3], H: [9.8, 6.3],
} satisfies Record<string, Pt>;

const e12: Exercise = {
  id: 'gtb-12',
  level: 3,
  topicId: T,
  subtopicIds: [TM, TQ],
  intro: String.raw`בטרפז $ABCD$ ($AB\parallel DC$) נתון: $AB=6$, $DC=14$. האלכסונים $AC$ ו-$BD$ נפגשים בנקודה $O$. הנקודה $E$ היא אמצע השוק $AD$ והנקודה $F$ היא אמצע השוק $BC$. הקטע $EF$ חותך את האלכסון $BD$ בנקודה $Q$ ואת האלכסון $AC$ בנקודה $P$. דרך הנקודה $O$ עובר ישר המקביל לבסיסים, והוא חותך את השוק $AD$ בנקודה $G$ ואת השוק $BC$ בנקודה $H$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e12Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'C'], ['B', 'D'], ['E', 'F'], ['G', 'H'], { from: 'A', to: 'B', label: '6' }, { from: 'D', to: 'C', label: '14' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $EF$.`,
      hints: [String.raw`$EF$ מחבר את אמצעי השוקיים של הטרפז.`, String.raw`קטע אמצעים בטרפז שווה למחצית סכום הבסיסים.`],
      check: { kind: 'numeric', answer: 10, verify: '(6+14)/2' },
      short: String.raw`$EF$ קטע אמצעים בטרפז: $EF=\dfrac{6+14}{2}=10$.`,
      full: [String.raw`$E$ ו-$F$ אמצעי השוקיים (נתון), ולכן $EF$ קטע אמצעים בטרפז.`, String.raw`משפט: קטע אמצעים בטרפז מקביל לבסיסים ושווה למחצית סכומם.`, String.raw`$EF=\dfrac{AB+DC}{2}=\dfrac{6+14}{2}=10$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי הנקודה $P$ היא אמצע האלכסון $AC$.`,
      hints: [String.raw`התבוננו במשולש $ADC$. מה ידוע על הנקודה $E$ ועל הישר $EP$?`, String.raw`$E$ אמצע $AD$ ו-$EP\parallel DC$. איזה משפט מתאים לקטע שיוצא מאמצע צלע ומקביל לצלע אחרת?`],
      check: { kind: 'self' },
      short: String.raw`במשולש $ADC$: $E$ אמצע $AD$ ו-$EP\parallel DC$, ולכן $EP$ חוצה את הצלע השלישית: $AP=PC$.`,
      full: [String.raw`$EF\parallel DC$ (קטע אמצעים בטרפז מקביל לבסיסים), ולכן $EP\parallel DC$.`, String.raw`במשולש $ADC$: $E$ אמצע הצלע $AD$ (נתון), ו-$EP\parallel DC$.`, String.raw`משפט: קטע שיוצא מאמצע צלע אחת במשולש ומקביל לצלע שנייה, חוצה את הצלע השלישית (והוא קטע אמצעים).`, String.raw`לכן $P$ אמצע $AC$, כלומר $AP=PC$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הקטע $PQ$.`,
      hints: [String.raw`$EP$ הוא קטע אמצעים במשולש $ADC$. באיזה משולש $EQ$ הוא קטע אמצעים?`, String.raw`$EP=\dfrac{DC}{2}$ ו-$EQ=\dfrac{AB}{2}$ (במשולש $ABD$), ו-$PQ=EP-EQ$.`],
      check: { kind: 'numeric', answer: 4, verify: '14/2-6/2' },
      short: String.raw`$EP=\dfrac{DC}{2}=7$ (משולש $ADC$), $EQ=\dfrac{AB}{2}=3$ (משולש $ABD$), ולכן $PQ=7-3=4$.`,
      full: [String.raw`מסעיף ב: $EP$ קטע אמצעים במשולש $ADC$, ולכן $EP=\dfrac{DC}{2}=7$.`, String.raw`במשולש $ABD$: $E$ אמצע $AD$ ו-$EQ\parallel AB$ (כי $EF\parallel AB$), ולכן $Q$ אמצע $BD$ ו-$EQ$ קטע אמצעים: $EQ=\dfrac{AB}{2}=3$.`, String.raw`$Q$ נמצאת בין $E$ ל-$P$ (כי $EQ<EP$), ולכן $PQ=EP-EQ=7-3=4$.`, String.raw`באופן כללי: הקטע שמחבר את אמצעי האלכסונים בטרפז שווה למחצית הפרש הבסיסים.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון גם: $AC=15$. חשבו את אורך הקטע $OP$.`,
      hints: [String.raw`מצאו את היחס $AO:OC$ בעזרת המקבילים $AB\parallel DC$.`, String.raw`$\dfrac{AO}{OC}=\dfrac{AB}{DC}=\dfrac{3}{7}$, ולכן $AO=\dfrac{3}{10}AC$. $AP=\dfrac{AC}{2}$, ו-$OP=AP-AO$.`],
      check: { kind: 'numeric', answer: 3, verify: '15/2-15*6/(6+14)' },
      short: String.raw`$\dfrac{AO}{OC}=\dfrac{AB}{DC}=\dfrac37$, ולכן $AO=4.5$; $AP=7.5$, ו-$OP=7.5-4.5=3$.`,
      full: [String.raw`$AB\parallel DC$, והישרים $AC$ ו-$BD$ נחתכים ב-$O$. לפי הרחבת משפט תאלס (שני ישרים מקבילים שחותכים שני ישרים נחתכים, משני צידי נקודת החיתוך): $\dfrac{AO}{OC}=\dfrac{BO}{OD}=\dfrac{AB}{DC}=\dfrac{6}{14}=\dfrac{3}{7}$.`, String.raw`נסמן $AO=3t$, $OC=7t$: $10t=15$, $t=1.5$, ולכן $AO=4.5$.`, String.raw`מסעיף ב: $AP=\dfrac{AC}{2}=7.5$.`, String.raw`$O$ נמצאת בין $A$ ל-$P$ (כי $AO<AP$), ולכן $OP=AP-AO=7.5-4.5=3$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את אורך הקטע $GH$.`,
      hints: [String.raw`חשבו בנפרד את $GO$ (במשולש $ADC$) ואת $OH$ (במשולש $BDC$).`, String.raw`$GO\parallel DC$ במשולש $ADC$, ולכן $\dfrac{GO}{DC}=\dfrac{AO}{AC}=\dfrac{3}{10}$. באותו אופן $\dfrac{OH}{DC}=\dfrac{BO}{BD}$.`],
      check: { kind: 'numeric', answer: 8.4, verify: '2*14*6/(6+14)' },
      short: String.raw`$\dfrac{GO}{DC}=\dfrac{AO}{AC}=\dfrac{3}{10}$ ו-$\dfrac{OH}{DC}=\dfrac{BO}{BD}=\dfrac{3}{10}$, ולכן $GO=OH=4.2$ ו-$GH=8.4$.`,
      full: [String.raw`מסעיף ד: $\dfrac{AO}{OC}=\dfrac{BO}{OD}=\dfrac37$, ולכן $\dfrac{AO}{AC}=\dfrac{3}{10}$ וגם $\dfrac{BO}{BD}=\dfrac{3}{10}$.`, String.raw`במשולש $ADC$: $GO\parallel DC$. לפי הרחבת משפט תאלס: $\dfrac{GO}{DC}=\dfrac{AO}{AC}=\dfrac{3}{10}$, ולכן $GO=0.3\cdot 14=4.2$.`, String.raw`במשולש $BDC$: $OH\parallel DC$. באותו אופן: $\dfrac{OH}{DC}=\dfrac{BO}{BD}=\dfrac{3}{10}$, ולכן $OH=4.2$.`, String.raw`$GH=GO+OH=8.4$. (שימו לב: $GO=OH$, כלומר $O$ היא אמצע $GH$.)`],
    },
  ],
};

export const geoThalesBisector: ExerciseSet = {
  id: 'geo-thales-bisector',
  questionnaire: '35581',
  title: 'תאלס, קטע אמצעים וחוצה זווית',
  topicIds: ['euclidean-geometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
