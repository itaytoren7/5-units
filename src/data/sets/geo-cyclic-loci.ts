import type { Exercise, ExerciseSet } from './types';

/**
 * סט: מרובע חסום ומקומות גאומטריים (שאלון 35581, שאלה 4 – גאומטריה).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * השרטוטים מחושבים: הנקודות נמצאות על המעגל, הזוויות והאורכים תואמים את הנתונים.
 */

const T = 'euclidean-geometry';
const CQ = 'geo-cyclic-quadrilaterals';
const LOCI = 'geo-loci';
const CA = 'geo-circle-angles';
const SIM = 'geo-bisector-similarity';
const SAA = 'geo-similar-altitudes-areas';
const TQ = 'geo-triangles-quadrilaterals';
const CONG = 'geo-polygons-congruence';

type Pts = Record<string, [number, number]>;

const e1: Exercise = {
  id: 'gcl-1',
  level: 1,
  topicId: T,
  subtopicIds: [CQ],
  intro: String.raw`המרובע $ABCD$ חסום במעגל (ראו שרטוט). נתון: $\angle BAD=74^\circ$.`,
  diagram: { kind: 'geo', points: { A: [-1.7101, 4.6985], B: [-4.6985, -1.7101], C: [1.7101, -4.6985], D: [4.8907, -1.0396] }, circles: [{ center: [0, 0], radius: 5 }], polygons: [['A', 'B', 'C', 'D']], angles: [{ at: 'A', from: 'B', to: 'D', label: '74°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גודל הזווית $\angle BCD$ (במעלות).`,
      hints: [String.raw`הזוויות $\angle BAD$ ו-$\angle BCD$ הן זוויות נגדיות במרובע החסום במעגל.`, String.raw`במרובע החסום במעגל, סכום כל שתי זוויות נגדיות הוא $180^\circ$.`],
      check: { kind: 'numeric', answer: 106, verify: '180-74' },
      short: String.raw`במרובע חסום במעגל סכום זוויות נגדיות הוא $180^\circ$: $\angle BCD=180^\circ-74^\circ=106^\circ$.`,
      full: [String.raw`משפט: במרובע החסום במעגל, סכום כל זוג זוויות נגדיות הוא $180^\circ$.`, String.raw`$\angle BAD$ ו-$\angle BCD$ הן זוויות נגדיות במרובע $ABCD$, ולכן $\angle BAD+\angle BCD=180^\circ$.`, String.raw`$\angle BCD=180^\circ-74^\circ=106^\circ$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'gcl-2',
  level: 1,
  topicId: T,
  subtopicIds: [CQ],
  intro: String.raw`בכל אחת מהאפשרויות שלפניכם נתונות ארבע הזוויות של מרובע $ABCD$, לפי הסדר: $\angle A,\ \angle B,\ \angle C,\ \angle D$ (השרטוט להמחשה בלבד).`,
  diagram: { kind: 'geo', points: { A: [0.5, 3.2], B: [4.5, 3.8], C: [5.5, 0], D: [-0.5, 0] }, polygons: [['A', 'B', 'C', 'D']] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהמרובעים אפשר לחסום במעגל?`,
      hints: [String.raw`אילו זוויות במרובע $ABCD$ הן זוויות נגדיות? (שימו לב: $\angle A$ ו-$\angle B$ הן זוויות סמוכות.)`, String.raw`מרובע אפשר לחסום במעגל אם ורק אם סכום זוג זוויות נגדיות שלו הוא $180^\circ$. בדקו את $\angle A+\angle C$.`],
      check: { kind: 'choice', options: [String.raw`$80^\circ,\ 95^\circ,\ 110^\circ,\ 75^\circ$`, String.raw`$65^\circ,\ 105^\circ,\ 115^\circ,\ 75^\circ$`, String.raw`$70^\circ,\ 110^\circ,\ 70^\circ,\ 110^\circ$`, String.raw`$90^\circ,\ 90^\circ,\ 100^\circ,\ 80^\circ$`], correct: 1 },
      short: String.raw`בודקים זוויות נגדיות, $\angle A+\angle C$: רק במרובע $65^\circ,105^\circ,115^\circ,75^\circ$ מתקיים $65^\circ+115^\circ=180^\circ$.`,
      full: [String.raw`משפט הפוך: מרובע שבו סכום זוג זוויות נגדיות הוא $180^\circ$ אפשר לחסום במעגל. ולהפך: אם הסכום אינו $180^\circ$, אי אפשר לחסום את המרובע במעגל.`, String.raw`הזוויות הנגדיות הן $\angle A$ ו-$\angle C$ (וגם $\angle B$ ו-$\angle D$).`, String.raw`אפשרות ראשונה: $80^\circ+110^\circ=190^\circ$. לא.`, String.raw`אפשרות שנייה: $65^\circ+115^\circ=180^\circ$ (וגם $105^\circ+75^\circ=180^\circ$). כן.`, String.raw`אפשרות שלישית: $70^\circ+70^\circ=140^\circ$. לא. כאן דווקא הזוויות הסמוכות משלימות ל-$180^\circ$; זו מקבילית שאינה מלבן, ואותה אי אפשר לחסום במעגל.`, String.raw`אפשרות רביעית: $90^\circ+100^\circ=190^\circ$. לא.`],
    },
  ],
};

const e3: Exercise = {
  id: 'gcl-3',
  level: 1,
  topicId: T,
  subtopicIds: [LOCI],
  intro: String.raw`במשולש $ABC$ הנקודה $M$ היא אמצע הצלע $BC$. האנך האמצעי לצלע $BC$ חותך את הצלע $AC$ בנקודה $D$ (ראו שרטוט). נתון: $AC=17$, $AD=6$.`,
  diagram: { kind: 'geo', points: { A: [2.2727, 15.1423], B: [0, 0], C: [10, 0], M: [5, 0], D: [5, 9.798] }, polygons: [['A', 'B', 'C']], segments: [['M', 'D'], ['B', 'D']], angles: [{ at: 'M', from: 'D', to: 'C', right: true }], labels: [{ at: [3.6364, 12.4702], text: '6', dx: 12, dy: -4 }], dots: ['M', 'D'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $BD$.`,
      hints: [String.raw`הנקודה $D$ נמצאת על האנך האמצעי של הקטע $BC$. מה ידוע על כל נקודה שנמצאת על אנך אמצעי של קטע?`, String.raw`כל נקודה על האנך האמצעי של קטע נמצאת במרחקים שווים מקצות הקטע, ולכן $DB=DC$.`],
      check: { kind: 'numeric', answer: 11, verify: '17-6' },
      short: String.raw`$D$ על האנך האמצעי של $BC$, ולכן $DB=DC=AC-AD=17-6=11$.`,
      full: [String.raw`משפט (האנך האמצעי כמקום גאומטרי): כל נקודה הנמצאת על האנך האמצעי של קטע נמצאת במרחקים שווים מקצות הקטע.`, String.raw`$D$ נמצאת על האנך האמצעי של $BC$, ולכן $DB=DC$.`, String.raw`$D$ על הצלע $AC$, ולכן $DC=AC-AD=17-6=11$.`, String.raw`$BD=11$.`],
    },
  ],
};

const e4Points: Pts = { A: [3, 8], B: [0, 0], C: [11, 0], O: [4.1151, 2.8518], K: [4.1151, 0], L: [1.4449, 3.8531], N: [6.1317, 4.8683] };

const e4: Exercise = {
  id: 'gcl-4',
  level: 1,
  topicId: T,
  subtopicIds: [LOCI],
  intro: String.raw`הנקודה $O$ נמצאת בתוך המשולש $ABC$. מהנקודה $O$ הורידו אנכים לשלוש צלעות המשולש: $OK\perp BC$, $OL\perp AB$, $ON\perp AC$ (ראו שרטוט). נתון: $OK=OL=ON$.`,
  diagram: { kind: 'geo', points: e4Points, polygons: [['A', 'B', 'C']], segments: [{ from: 'O', to: 'K', dashed: true }, { from: 'O', to: 'L', dashed: true }, { from: 'O', to: 'N', dashed: true }], angles: [{ at: 'K', from: 'O', to: 'C', right: true }, { at: 'L', from: 'O', to: 'A', right: true }, { at: 'N', from: 'O', to: 'C', right: true }], dots: ['O'] },
  solutionDiagram: { kind: 'geo', points: e4Points, polygons: [['A', 'B', 'C']], circles: [{ center: 'O', radius: 2.8518 }], segments: [{ from: 'O', to: 'K', dashed: true }, { from: 'O', to: 'L', dashed: true }, { from: 'O', to: 'N', dashed: true }, { from: 'A', to: 'O', accent: true }, { from: 'B', to: 'O', accent: true }, { from: 'C', to: 'O', accent: true }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הנקודה $O$ היא בהכרח:`,
      hints: [String.raw`$OK=OL$ פירושו שהנקודה $O$ נמצאת במרחקים שווים משני שוקי הזווית $\angle ABC$. על איזה קו נמצאות כל הנקודות האלה?`, String.raw`כל נקודה שנמצאת במרחקים שווים משני שוקי זווית נמצאת על חוצה הזווית. הפעילו זאת על כל אחת מזוויות המשולש.`],
      check: { kind: 'choice', options: [String.raw`נקודת מפגש האנכים האמצעיים (מרכז המעגל החוסם את המשולש)`, String.raw`נקודת מפגש התיכונים`, String.raw`נקודת מפגש חוצי הזוויות (מרכז המעגל החסום במשולש)`, String.raw`נקודת מפגש הגבהים`], correct: 2 },
      short: String.raw`נקודה שמרחקיה משני שוקי זווית שווים נמצאת על חוצה הזווית, ולכן $O$ היא מפגש חוצי הזוויות, מרכז המעגל החסום.`,
      full: [String.raw`משפט (חוצה זווית כמקום גאומטרי): כל נקודה הנמצאת במרחקים שווים משני שוקי זווית נמצאת על חוצה הזווית.`, String.raw`$OK=OL$: מרחקי $O$ מהישרים $BC$ ו-$BA$ שווים, ולכן $O$ על חוצה הזווית $\angle ABC$.`, String.raw`$OK=ON$: מרחקי $O$ מהישרים $CB$ ו-$CA$ שווים, ולכן $O$ על חוצה הזווית $\angle ACB$. באותו אופן, מ-$OL=ON$ נובע ש-$O$ על חוצה הזווית $\angle BAC$.`, String.raw`לכן $O$ היא נקודת המפגש של שלושת חוצי הזוויות. המעגל שמרכזו $O$ ורדיוסו $OK$ משיק לשלוש הצלעות (כל רדיוס מאונך לצלע בקצהו), כלומר $O$ היא מרכז המעגל החסום במשולש.`, String.raw`שימו לב להבדל: מפגש האנכים האמצעיים נמצא במרחקים שווים משלושת **הקודקודים**, ולא משלוש הצלעות.`],
    },
  ],
};

const e5: Exercise = {
  id: 'gcl-5',
  level: 2,
  topicId: T,
  subtopicIds: [CQ, CA, TQ],
  intro: String.raw`הטרפז $ABCD$ ($AB\parallel DC$) חסום במעגל. $AC$ ו-$BD$ הם אלכסוני הטרפז (ראו שרטוט). נתון: $\angle ADC=68^\circ$, $\angle ACD=30^\circ$.`,
  diagram: { kind: 'geo', points: { A: [1.8914, 4.6815], B: [8.1086, 4.6815], C: [10, 0], D: [0, 0] }, circles: [{ center: [5, 0.7027], radius: 5.0491 }], polygons: [['A', 'B', 'C', 'D']], segments: [['A', 'C'], ['B', 'D']], angles: [{ at: 'D', from: 'C', to: 'A', label: '68°' }, { at: 'C', from: 'A', to: 'D', label: '30°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי הטרפז $ABCD$ הוא שווה שוקיים ($AD=BC$).`,
      hints: [String.raw`מצאו שני קשרים שבהם מופיעה הזווית $\angle DAB$: אחד נובע מ-$AB\parallel DC$, והאחר מכך שהמרובע חסום במעגל.`, String.raw`$\angle DAB+\angle ADC=180^\circ$ (חד-צדדיות) וגם $\angle DAB+\angle BCD=180^\circ$ (נגדיות במרובע חסום). מה נובע מכך על זוויות הבסיס $DC$?`],
      check: { kind: 'self' },
      short: String.raw`$\angle DAB$ משלימה ל-$180^\circ$ גם את $\angle ADC$ (חד-צדדיות) וגם את $\angle BCD$ (נגדיות במרובע חסום), לכן $\angle ADC=\angle BCD$ והטרפז שווה שוקיים.`,
      full: [String.raw`$AB\parallel DC$, ולכן $\angle DAB+\angle ADC=180^\circ$ (זוויות חד-צדדיות בין ישרים מקבילים).`, String.raw`המרובע $ABCD$ חסום במעגל, ולכן $\angle DAB+\angle BCD=180^\circ$ (סכום זוויות נגדיות במרובע חסום).`, String.raw`משני השוויונות: $\angle ADC=180^\circ-\angle DAB=\angle BCD$.`, String.raw`טרפז שבו הזוויות שליד אותו בסיס שוות הוא טרפז שווה שוקיים, ולכן $AD=BC$. מ.ש.ל.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את גודל הזווית $\angle ABC$ (במעלות).`,
      hints: [String.raw`$\angle ABC$ ו-$\angle ADC$ הן זוויות נגדיות במרובע החסום.`],
      check: { kind: 'numeric', answer: 112, verify: '180-68' },
      short: String.raw`זוויות נגדיות במרובע חסום: $\angle ABC=180^\circ-\angle ADC=180^\circ-68^\circ=112^\circ$.`,
      full: [String.raw`$\angle ABC$ ו-$\angle ADC$ הן זוויות נגדיות במרובע $ABCD$ החסום במעגל, ולכן $\angle ABC+\angle ADC=180^\circ$.`, String.raw`$\angle ABC=180^\circ-68^\circ=112^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את גודל הזווית $\angle ADB$ (במעלות).`,
      hints: [String.raw`מצאו תחילה את $\angle ACB$, בעזרת סעיף א.`, String.raw`$\angle BCD=68^\circ$, ולכן $\angle ACB=68^\circ-30^\circ$. איזו זווית היקפית נוספת נשענת על הקשת $AB$?`],
      check: { kind: 'numeric', answer: 38, verify: '68-30' },
      short: String.raw`$\angle BCD=68^\circ$, לכן $\angle ACB=68^\circ-30^\circ=38^\circ$, ו-$\angle ADB=\angle ACB=38^\circ$ (היקפיות על אותה קשת $AB$).`,
      full: [String.raw`לפי סעיף א, $\angle BCD=\angle ADC=68^\circ$.`, String.raw`$\angle ACB=\angle BCD-\angle ACD=68^\circ-30^\circ=38^\circ$.`, String.raw`הזוויות $\angle ADB$ ו-$\angle ACB$ הן זוויות היקפיות הנשענות על אותה קשת $AB$, ולכן הן שוות.`, String.raw`$\angle ADB=38^\circ$.`],
    },
  ],
};

const e6Points: Pts = { A: [3.3376, 9.17], B: [0, 0], C: [10, 0], D: [6.5451, 4.7553], E: [1.1698, 3.2139], H: [3.3376, 2.4249] };

const e6: Exercise = {
  id: 'gcl-6',
  level: 2,
  topicId: T,
  subtopicIds: [CQ, CA],
  intro: String.raw`במשולש חד-זוויות $ABC$, $BD$ הוא הגובה לצלע $AC$ ו-$CE$ הוא הגובה לצלע $AB$. הגבהים נחתכים בנקודה $H$ (ראו שרטוט). נתון: $\angle BAC=56^\circ$.`,
  diagram: { kind: 'geo', points: e6Points, polygons: [['A', 'B', 'C']], segments: [['B', 'D'], ['C', 'E']], angles: [{ at: 'D', from: 'B', to: 'C', right: true }, { at: 'E', from: 'C', to: 'B', right: true }, { at: 'A', from: 'B', to: 'C', label: '56°' }], labels: [{ at: 'H', text: 'H', dx: 0, dy: 18 }], hideNames: ['H'] },
  solutionDiagram: { kind: 'geo', points: e6Points, polygons: [['A', 'B', 'C']], circles: [{ center: [3.3376, 5.7975], radius: 3.3726, dashed: true }], segments: [['B', 'D'], ['C', 'E'], { from: 'A', to: 'H', dashed: true, accent: true }], angles: [{ at: 'D', from: 'B', to: 'C', right: true }, { at: 'E', from: 'C', to: 'B', right: true }], labels: [{ at: 'H', text: 'H', dx: 0, dy: 18 }], hideNames: ['H'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי את המרובע $ADHE$ אפשר לחסום במעגל.`,
      hints: [String.raw`חפשו במרובע $ADHE$ שתי זוויות נגדיות שסכומן $180^\circ$.`, String.raw`$\angle ADH$ ו-$\angle AEH$ הן זוויות ישרות, כי $BD$ ו-$CE$ גבהים.`],
      check: { kind: 'self' },
      short: String.raw`$\angle ADH=\angle AEH=90^\circ$ (גבהים), לכן סכום הזוויות הנגדיות $\angle ADH+\angle AEH=180^\circ$, והמרובע בר-חסימה.`,
      full: [String.raw`$BD\perp AC$ (גובה), והנקודה $H$ על $BD$, ולכן $\angle ADH=90^\circ$.`, String.raw`$CE\perp AB$ (גובה), והנקודה $H$ על $CE$, ולכן $\angle AEH=90^\circ$.`, String.raw`$\angle ADH$ ו-$\angle AEH$ הן זוויות נגדיות במרובע $ADHE$, וסכומן $90^\circ+90^\circ=180^\circ$.`, String.raw`מרובע שבו סכום זוג זוויות נגדיות הוא $180^\circ$ אפשר לחסום במעגל. מ.ש.ל.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את גודל הזווית $\angle BHC$ (במעלות).`,
      hints: [String.raw`מצאו תחילה את $\angle DHE$ במרובע החסום $ADHE$.`, String.raw`$\angle DHE=180^\circ-\angle DAE$. מה הקשר בין $\angle DHE$ ל-$\angle BHC$?`],
      check: { kind: 'numeric', answer: 124, verify: '180-56' },
      short: String.raw`במרובע החסום $ADHE$: $\angle DHE=180^\circ-56^\circ=124^\circ$, ו-$\angle BHC=\angle DHE=124^\circ$ (קודקודיות).`,
      full: [String.raw`במרובע החסום $ADHE$ הזוויות $\angle DAE$ ו-$\angle DHE$ נגדיות, ולכן $\angle DHE=180^\circ-\angle DAE=180^\circ-56^\circ=124^\circ$.`, String.raw`הישרים $BD$ ו-$CE$ נחתכים ב-$H$, ולכן $\angle BHC$ ו-$\angle DHE$ הן זוויות קודקודיות, והן שוות.`, String.raw`$\angle BHC=124^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מרכז המעגל החוסם את המרובע $ADHE$ הוא:`,
      hints: [String.raw`במעגל הזה $\angle ADH$ היא זווית היקפית של $90^\circ$. על איזה מיתר היא נשענת?`, String.raw`זווית היקפית של $90^\circ$ נשענת על קוטר, ומרכז המעגל הוא אמצע הקוטר.`],
      check: { kind: 'choice', options: [String.raw`אמצע הקטע $DE$`, String.raw`נקודת החיתוך של $AH$ ו-$DE$`, String.raw`הנקודה $H$`, String.raw`אמצע הקטע $AH$`], correct: 3 },
      short: String.raw`$\angle ADH=90^\circ$ היא זווית היקפית הנשענת על $AH$, לכן $AH$ קוטר ומרכז המעגל הוא אמצע $AH$.`,
      full: [String.raw`במעגל החוסם את $ADHE$, הזווית $\angle ADH=90^\circ$ היא זווית היקפית הנשענת על המיתר $AH$.`, String.raw`זווית היקפית בת $90^\circ$ נשענת על קוטר, ולכן $AH$ הוא קוטר של המעגל.`, String.raw`מרכז המעגל הוא אמצע הקוטר, כלומר אמצע הקטע $AH$.`, String.raw`דרך אחרת: במשולשים ישרי הזווית $ADH$ ו-$AEH$ התיכון ליתר $AH$ שווה למחצית היתר, ולכן אמצע $AH$ נמצא במרחקים שווים מ-$A$, $D$, $H$ ו-$E$.`],
    },
  ],
};

const e7Points: Pts = { A: [6.75, 9.9216], B: [0, 0], C: [18, 0], D: [8, 0], E: [9, -7.9373] };

const e7: Exercise = {
  id: 'gcl-7',
  level: 2,
  topicId: T,
  subtopicIds: [CQ, CA, SIM],
  intro: String.raw`המשולש $ABC$ חסום במעגל. חוצה הזווית $\angle BAC$ חותך את הצלע $BC$ בנקודה $D$, ואת המעגל בנקודה $E$ (ראו שרטוט). נתון: $AB=12$, $AC=15$, $AD=10$.`,
  diagram: { kind: 'geo', points: e7Points, circles: [{ center: [9, 1.1339], radius: 9.0711 }], segments: [{ from: 'A', to: 'B', label: '12' }, { from: 'A', to: 'C', label: '15' }, ['B', 'C'], { from: 'A', to: 'D', label: '10' }, ['D', 'E'], ['E', 'C']], dots: ['D'] },
  solutionDiagram: { kind: 'geo', points: e7Points, circles: [{ center: [9, 1.1339], radius: 9.0711 }], segments: [['A', 'B'], ['A', 'C'], ['B', 'C'], ['A', 'E'], { from: 'E', to: 'C', accent: true }], angles: [{ at: 'A', from: 'B', to: 'D' }, { at: 'A', from: 'D', to: 'C' }, { at: 'B', from: 'A', to: 'D' }, { at: 'E', from: 'A', to: 'C' }], dots: ['D'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle ABD\sim\triangle AEC$.`,
      hints: [String.raw`זוג זוויות שוות אחד נובע מכך ש-$AE$ חוצה זווית. את הזוג השני חפשו בין הזוויות ההיקפיות.`, String.raw`$\angle ABC$ ו-$\angle AEC$ הן זוויות היקפיות הנשענות על אותה קשת $AC$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle BAD=\angle EAC$ (חוצה זווית) ו-$\angle ABD=\angle AEC$ (היקפיות על הקשת $AC$), ולכן $\triangle ABD\sim\triangle AEC$ לפי ז.ז.`,
      full: [String.raw`$\angle BAD=\angle EAC$, כי $AE$ חוצה את הזווית $\angle BAC$.`, String.raw`$\angle ABD=\angle AEC$: אלה זוויות היקפיות הנשענות על אותה קשת $AC$ (הזווית $\angle ABD$ היא הזווית $\angle ABC$).`, String.raw`לכן $\triangle ABD\sim\triangle AEC$ לפי משפט דמיון זווית-זווית, בהתאמת הקודקודים $A\to A$, $B\to E$, $D\to C$. מ.ש.ל.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך המיתר $AE$.`,
      hints: [String.raw`כתבו את יחס הצלעות המתאימות בדמיון מסעיף א, לפי סדר הקודקודים.`, String.raw`$\dfrac{AB}{AE}=\dfrac{AD}{AC}$.`],
      check: { kind: 'numeric', answer: 18, verify: '12*15/10' },
      short: String.raw`מהדמיון: $\dfrac{AB}{AE}=\dfrac{AD}{AC}$, כלומר $AE=\dfrac{AB\cdot AC}{AD}=\dfrac{12\cdot 15}{10}=18$.`,
      full: [String.raw`מהדמיון $\triangle ABD\sim\triangle AEC$: $\dfrac{AB}{AE}=\dfrac{AD}{AC}=\dfrac{BD}{EC}$.`, String.raw`מהשוויון הראשון: $AB\cdot AC=AD\cdot AE$.`, String.raw`$12\cdot 15=10\cdot AE\ \Rightarrow\ AE=18$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: $BD=8$. חשבו את אורך המיתר $EC$.`,
      hints: [String.raw`איזו צלע במשולש $ABD$ מתאימה לצלע $EC$ במשולש $AEC$?`, String.raw`$\dfrac{BD}{EC}=\dfrac{AD}{AC}$.`],
      check: { kind: 'numeric', answer: 12, verify: '8*15/10' },
      short: String.raw`$\dfrac{BD}{EC}=\dfrac{AD}{AC}$, כלומר $EC=\dfrac{BD\cdot AC}{AD}=\dfrac{8\cdot 15}{10}=12$.`,
      full: [String.raw`בדמיון $\triangle ABD\sim\triangle AEC$ הצלע $BD$ (מול הזווית $\angle BAD$) מתאימה לצלע $EC$ (מול הזווית $\angle EAC$).`, String.raw`$\dfrac{BD}{EC}=\dfrac{AD}{AC}\ \Rightarrow\ \dfrac{8}{EC}=\dfrac{10}{15}$.`, String.raw`$EC=\dfrac{8\cdot 15}{10}=12$.`, String.raw`בדיקה ביחס השני: $\dfrac{AB}{AE}=\dfrac{12}{18}=\dfrac{2}{3}$, וגם $\dfrac{BD}{EC}=\dfrac{8}{12}=\dfrac{2}{3}$.`],
    },
  ],
};

const e8Points: Pts = { A: [3.4666, 7.7862], B: [0, 0], C: [10, 0], O: [5, 2.4387], M: [1.7333, 3.8931], N: [6.7333, 3.8931] };

const e8: Exercise = {
  id: 'gcl-8',
  level: 2,
  topicId: T,
  subtopicIds: [LOCI, CA],
  intro: String.raw`במשולש חד-זוויות $ABC$ הנקודה $M$ היא אמצע הצלע $AB$ והנקודה $N$ היא אמצע הצלע $AC$. האנך האמצעי לצלע $AB$ והאנך האמצעי לצלע $AC$ נחתכים בנקודה $O$ (ראו שרטוט). נתון: $\angle BAC=64^\circ$.`,
  diagram: { kind: 'geo', points: e8Points, polygons: [['A', 'B', 'C']], segments: [['M', 'O'], ['N', 'O'], { from: 'O', to: 'B', dashed: true }, { from: 'O', to: 'C', dashed: true }], angles: [{ at: 'M', from: 'O', to: 'A', right: true }, { at: 'N', from: 'O', to: 'A', right: true }, { at: 'A', from: 'B', to: 'C', label: '64°' }], labels: [{ at: 'O', text: 'O', dx: 0, dy: 18 }], hideNames: ['O'], dots: ['O', 'M', 'N'] },
  solutionDiagram: { kind: 'geo', points: e8Points, polygons: [['A', 'B', 'C']], circles: [{ center: 'O', radius: 5.563, dashed: true }], segments: [['M', 'O'], ['N', 'O'], { from: 'O', to: 'B', accent: true }, { from: 'O', to: 'C', accent: true }, { from: 'O', to: 'A', accent: true }], labels: [{ at: 'O', text: 'O', dx: 0, dy: 18 }], hideNames: ['O'], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $OB=OC$, והסבירו מדוע נובע מכך שגם האנך האמצעי לצלע $BC$ עובר דרך $O$.`,
      hints: [String.raw`השוו כל אחד מהקטעים $OB$ ו-$OC$ לקטע $OA$.`, String.raw`נקודה על האנך האמצעי של קטע נמצאת במרחקים שווים מקצותיו. ולהפך: נקודה שנמצאת במרחקים שווים מקצות קטע נמצאת על האנך האמצעי שלו.`],
      check: { kind: 'self' },
      short: String.raw`$O$ על האנך האמצעי של $AB$, לכן $OA=OB$; $O$ על האנך האמצעי של $AC$, לכן $OA=OC$. מכאן $OB=OC$, ולכן $O$ על האנך האמצעי של $BC$.`,
      full: [String.raw`$O$ נמצאת על האנך האמצעי של $AB$, ולכן $OA=OB$ (כל נקודה על האנך האמצעי של קטע נמצאת במרחקים שווים מקצותיו).`, String.raw`$O$ נמצאת על האנך האמצעי של $AC$, ולכן $OA=OC$.`, String.raw`מכאן $OB=OA=OC$, כלומר $OB=OC$.`, String.raw`המשפט ההפוך: כל נקודה הנמצאת במרחקים שווים מקצות קטע נמצאת על האנך האמצעי של הקטע. $OB=OC$, ולכן $O$ על האנך האמצעי של $BC$.`, String.raw`מסקנה: שלושת האנכים האמצעיים במשולש נפגשים בנקודה אחת, $O$, והיא מרכז המעגל החוסם את המשולש (רדיוסו $OA=OB=OC$). מ.ש.ל.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את גודל הזווית $\angle OBC$ (במעלות).`,
      hints: [String.raw`$O$ היא מרכז המעגל העובר דרך $A$, $B$ ו-$C$. איזו זווית במעגל הזה היא $\angle BOC$?`, String.raw`$\angle BOC$ היא זווית מרכזית הנשענת על הקשת $BC$, ו-$\angle BAC$ היא זווית היקפית על אותה קשת. אחר כך השתמשו בכך שהמשולש $OBC$ שווה שוקיים.`],
      check: { kind: 'numeric', answer: 26, verify: '(180-2*64)/2' },
      short: String.raw`$\angle BOC=2\cdot 64^\circ=128^\circ$ (מרכזית והיקפית על אותה קשת), והמשולש $OBC$ שווה שוקיים: $\angle OBC=\dfrac{180^\circ-128^\circ}{2}=26^\circ$.`,
      full: [String.raw`לפי סעיף א, $OA=OB=OC$, ולכן $O$ היא מרכז המעגל החוסם את המשולש $ABC$.`, String.raw`במעגל זה $\angle BAC$ היא זווית היקפית הנשענת על הקשת $BC$, ו-$\angle BOC$ היא הזווית המרכזית הנשענת על אותה קשת. לכן $\angle BOC=2\cdot\angle BAC=128^\circ$.`, String.raw`$OB=OC$, ולכן המשולש $OBC$ שווה שוקיים וזוויות הבסיס שלו שוות: $\angle OBC=\angle OCB$.`, String.raw`$\angle OBC=\dfrac{180^\circ-128^\circ}{2}=26^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`אילו הזווית $\angle BAC$ הייתה ישרה (ולא $64^\circ$), היכן הייתה נמצאת נקודת המפגש של האנכים האמצעיים?`,
      hints: [String.raw`במשולש ישר זווית, איזו נקודה נמצאת במרחקים שווים משלושת הקודקודים? היזכרו בתיכון ליתר.`, String.raw`התיכון ליתר במשולש ישר זווית שווה למחצית היתר.`],
      check: { kind: 'choice', options: [String.raw`באמצע הצלע $BC$`, String.raw`בתוך המשולש, קרוב לקודקוד $A$`, String.raw`בקודקוד $A$`, String.raw`מחוץ למשולש, מעבר לצלע $BC$`], correct: 0 },
      short: String.raw`במשולש ישר זווית התיכון ליתר שווה למחצית היתר, ולכן אמצע היתר $BC$ נמצא במרחקים שווים משלושת הקודקודים, והוא מפגש האנכים האמצעיים.`,
      full: [String.raw`מפגש האנכים האמצעיים הוא הנקודה שנמצאת במרחקים שווים משלושת קודקודי המשולש.`, String.raw`אם $\angle BAC=90^\circ$, אז $BC$ הוא היתר. נסמן ב-$P$ את אמצע $BC$. התיכון ליתר שווה למחצית היתר: $PA=\tfrac12 BC=PB=PC$.`, String.raw`לכן $P$ נמצאת במרחקים שווים מ-$A$, $B$ ו-$C$, כלומר היא נמצאת על שלושת האנכים האמצעיים. מפגש האנכים האמצעיים הוא אמצע היתר $BC$.`, String.raw`הערה: במשולש חד-זוויות המפגש בתוך המשולש, במשולש ישר זווית הוא באמצע היתר, ובמשולש קהה-זווית הוא מחוץ למשולש.`],
    },
  ],
};

const e9Points: Pts = { A: [9.0096, 7.9263], B: [0, 0], C: [10.093, 0], D: [6.0064, 5.2842], E: [9.8221, 1.9816] };

const e9: Exercise = {
  id: 'gcl-9',
  level: 3,
  topicId: T,
  subtopicIds: [CQ, SIM, SAA],
  intro: String.raw`במשולש $ABC$ הנקודה $D$ נמצאת על הצלע $AB$ והנקודה $E$ נמצאת על הצלע $AC$, כך ש-$\angle ADE=\angle ACB$ (ראו שרטוט). נתון: $AD=4$, $DB=8$, $AE=6$.`,
  diagram: { kind: 'geo', points: e9Points, segments: [{ from: 'A', to: 'D', label: '4' }, { from: 'D', to: 'B', label: '8' }, ['B', 'C'], ['E', 'C'], ['D', 'E']], angles: [{ at: 'D', from: 'A', to: 'E' }, { at: 'C', from: 'A', to: 'B' }], labels: [{ at: [9.4159, 4.954], text: '6', dx: 12, dy: 0 }] , dots: ['D', 'E'] },
  solutionDiagram: { kind: 'geo', points: e9Points, circles: [{ center: [5.0465, 0.3196], radius: 5.0566, dashed: true }], polygons: [['A', 'B', 'C']], segments: [{ from: 'D', to: 'E', accent: true }], angles: [{ at: 'D', from: 'A', to: 'E' }, { at: 'C', from: 'A', to: 'B' }], dots: ['D', 'E'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי את המרובע $DBCE$ אפשר לחסום במעגל.`,
      hints: [String.raw`אילו זוויות במרובע $DBCE$ נגדיות לזו שבקודקוד $C$?`, String.raw`$\angle BDE$ היא זווית צמודה ל-$\angle ADE$, ולכן $\angle BDE=180^\circ-\angle ADE$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle BDE=180^\circ-\angle ADE=180^\circ-\angle ACB$ (צמודות), לכן $\angle BDE+\angle BCE=180^\circ$ והמרובע בר-חסימה.`,
      full: [String.raw`נסמן $\angle ADE=\angle ACB=\alpha$.`, String.raw`הנקודות $A$, $D$, $B$ על ישר אחד, ולכן $\angle BDE$ ו-$\angle ADE$ הן זוויות צמודות: $\angle BDE=180^\circ-\alpha$.`, String.raw`$\angle BCE$ היא הזווית $\angle ACB$ (כי $E$ על $AC$), ולכן $\angle BCE=\alpha$.`, String.raw`במרובע $DBCE$ הזוויות $\angle BDE$ ו-$\angle BCE$ נגדיות, וסכומן $(180^\circ-\alpha)+\alpha=180^\circ$.`, String.raw`מרובע שבו סכום זוג זוויות נגדיות הוא $180^\circ$ אפשר לחסום במעגל. מ.ש.ל.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $\triangle ADE\sim\triangle ACB$.`,
      hints: [String.raw`לשני המשולשים יש זווית משותפת.`, String.raw`$\angle A$ משותפת ו-$\angle ADE=\angle ACB$ (נתון).`],
      check: { kind: 'self' },
      short: String.raw`$\angle A$ משותפת ו-$\angle ADE=\angle ACB$ (נתון), ולכן $\triangle ADE\sim\triangle ACB$ לפי ז.ז.`,
      full: [String.raw`$\angle DAE=\angle CAB$ (זווית משותפת לשני המשולשים).`, String.raw`$\angle ADE=\angle ACB$ (נתון).`, String.raw`לכן $\triangle ADE\sim\triangle ACB$ לפי משפט דמיון זווית-זווית, בהתאמת הקודקודים $A\to A$, $D\to C$, $E\to B$. מ.ש.ל.`, String.raw`שימו לב לסדר: $D$ מתאימה ל-$C$ ולא ל-$B$, ולכן הקטע $DE$ אינו מקביל ל-$BC$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הקטע $EC$.`,
      hints: [String.raw`מצאו תחילה את $AC$ מיחס הצלעות המתאימות בדמיון.`, String.raw`$\dfrac{AD}{AC}=\dfrac{AE}{AB}$, כאשר $AB=AD+DB$.`],
      check: { kind: 'numeric', answer: 2, verify: '4*(4+8)/6-6' },
      short: String.raw`$\dfrac{AD}{AC}=\dfrac{AE}{AB}$: $AC=\dfrac{4\cdot 12}{6}=8$, ולכן $EC=8-6=2$.`,
      full: [String.raw`$AB=AD+DB=4+8=12$.`, String.raw`מהדמיון $\triangle ADE\sim\triangle ACB$: $\dfrac{AD}{AC}=\dfrac{AE}{AB}=\dfrac{DE}{CB}$.`, String.raw`$\dfrac{4}{AC}=\dfrac{6}{12}\ \Rightarrow\ AC=8$.`, String.raw`$EC=AC-AE=8-6=2$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון כי שטח המשולש $ADE$ הוא $10$. חשבו את שטח המרובע $DBCE$.`,
      hints: [String.raw`מהו יחס הדמיון בין המשולשים $ADE$ ו-$ACB$?`, String.raw`יחס הדמיון הוא $\dfrac{AE}{AB}=\dfrac12$, ויחס השטחים של משולשים דומים שווה לריבוע יחס הדמיון.`],
      check: { kind: 'numeric', answer: 30, verify: '10*((4+8)/6)^2-10' },
      short: String.raw`יחס הדמיון $\dfrac{AE}{AB}=\dfrac12$, לכן יחס השטחים $\dfrac14$: $S_{ABC}=40$ ו-$S_{DBCE}=40-10=30$.`,
      full: [String.raw`יחס הדמיון בין $\triangle ADE$ ל-$\triangle ACB$ הוא $\dfrac{AE}{AB}=\dfrac{6}{12}=\dfrac12$.`, String.raw`יחס השטחים של משולשים דומים שווה לריבוע יחס הדמיון: $\dfrac{S_{ADE}}{S_{ACB}}=\left(\dfrac12\right)^2=\dfrac14$.`, String.raw`$S_{ACB}=4\cdot 10=40$.`, String.raw`$S_{DBCE}=S_{ACB}-S_{ADE}=40-10=30$.`],
    },
  ],
};

const e10Points: Pts = { A: [0, 8], B: [15, 0], C: [0, 0], I: [3, 3] };

const e10: Exercise = {
  id: 'gcl-10',
  level: 3,
  topicId: T,
  subtopicIds: [LOCI, TQ, CONG],
  intro: String.raw`במשולש ישר הזווית $ABC$ ($\angle ACB=90^\circ$) נתון: $AC=8$, $BC=15$. שלושת חוצי הזוויות של המשולש נפגשים בנקודה $I$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: e10Points, segments: [{ from: 'A', to: 'C', label: '8' }, { from: 'C', to: 'B', label: '15' }, ['A', 'B'], { from: 'A', to: 'I', dashed: true }, { from: 'B', to: 'I', dashed: true }, { from: 'C', to: 'I', dashed: true }], angles: [{ at: 'C', from: 'B', to: 'A', right: true }], dots: ['I'] },
  solutionDiagram: { kind: 'geo', points: { ...e10Points, O: [7.5, 4], P: [3, 0], Q: [0, 3], T: [4.4118, 5.6471] }, circles: [{ center: 'I', radius: 3 }], polygons: [['A', 'B', 'C']], segments: [{ from: 'I', to: 'P', dashed: true }, { from: 'I', to: 'Q', dashed: true }, { from: 'I', to: 'T', dashed: true }, { from: 'I', to: 'O', accent: true }], angles: [{ at: 'C', from: 'B', to: 'A', right: true }, { at: 'T', from: 'I', to: 'B', right: true }], dots: ['I', 'O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הסבירו מדוע הנקודה $I$ נמצאת במרחקים שווים משלוש צלעות המשולש.`,
      hints: [String.raw`מה ידוע על המרחקים של נקודה שעל חוצה זווית משני שוקי הזווית?`, String.raw`הפעילו את התכונה פעמיים: פעם לחוצה הזווית $\angle A$ ופעם לחוצה הזווית $\angle B$.`],
      check: { kind: 'self' },
      short: String.raw`נקודה על חוצה זווית נמצאת במרחקים שווים משוקי הזווית. $I$ על חוצה $\angle A$ ועל חוצה $\angle B$, ולכן מרחקיה מ-$AC$, מ-$AB$ ומ-$BC$ שווים.`,
      full: [String.raw`משפט (חוצה זווית כמקום גאומטרי): כל נקודה הנמצאת על חוצה זווית נמצאת במרחקים שווים משני שוקי הזווית.`, String.raw`$I$ על חוצה הזווית $\angle BAC$, ולכן מרחקה מ-$AC$ שווה למרחקה מ-$AB$.`, String.raw`$I$ על חוצה הזווית $\angle ABC$, ולכן מרחקה מ-$AB$ שווה למרחקה מ-$BC$.`, String.raw`לכן שלושת המרחקים שווים. נסמן אותם ב-$r$: זהו רדיוס המעגל החסום במשולש, ש-$I$ היא מרכזו.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את המרחק של הנקודה $I$ מצלעות המשולש (רדיוס המעגל החסום).`,
      hints: [String.raw`חשבו את $AB$. אחר כך חברו את $I$ לשלושת הקודקודים: המשולש מתחלק לשלושה משולשים שהגובה בכל אחד מהם הוא $r$.`, String.raw`$S_{ABC}=S_{AIC}+S_{BIC}+S_{AIB}=\tfrac12 r\,(AC+BC+AB)$.`],
      check: { kind: 'numeric', answer: 3, verify: '8*15/(8+15+sqrt(8^2+15^2))' },
      short: String.raw`$AB=17$, $S_{ABC}=60$, ו-$S_{ABC}=\tfrac12 r(8+15+17)=20r$, ולכן $r=3$.`,
      full: [String.raw`משפט פיתגורס: $AB=\sqrt{8^2+15^2}=\sqrt{289}=17$.`, String.raw`שטח המשולש: $S_{ABC}=\dfrac{AC\cdot BC}{2}=\dfrac{8\cdot 15}{2}=60$.`, String.raw`נחבר את $I$ לקודקודים. המשולש מתחלק לשלושה משולשים, $AIC$, $BIC$ ו-$AIB$, שבכל אחד מהם הגובה מ-$I$ לצלע המשולש $ABC$ הוא $r$ (סעיף א).`, String.raw`$S_{ABC}=\dfrac{8r}{2}+\dfrac{15r}{2}+\dfrac{17r}{2}=20r$.`, String.raw`$20r=60\ \Rightarrow\ r=3$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`שלושת האנכים האמצעיים של המשולש נפגשים בנקודה $O$. חשבו את המרחק של $O$ מהקודקוד $C$.`,
      hints: [String.raw`$O$ נמצאת במרחקים שווים משלושת הקודקודים. היכן נמצאת נקודה כזו במשולש ישר זווית?`, String.raw`התיכון ליתר שווה למחצית היתר, ולכן $O$ היא אמצע היתר $AB$.`],
      check: { kind: 'numeric', answer: 8.5, verify: 'sqrt(8^2+15^2)/2' },
      short: String.raw`במשולש ישר זווית מפגש האנכים האמצעיים הוא אמצע היתר, ולכן $OC=\tfrac12 AB=8.5$.`,
      full: [String.raw`מפגש האנכים האמצעיים הוא הנקודה היחידה שנמצאת במרחקים שווים משלושת הקודקודים (מרכז המעגל החוסם).`, String.raw`במשולש ישר זווית התיכון ליתר שווה למחצית היתר. לכן אמצע היתר $AB$ נמצא במרחקים שווים מ-$A$, $B$ ו-$C$, כלומר $O$ היא אמצע $AB$.`, String.raw`$OC=OA=OB=\dfrac{AB}{2}=\dfrac{17}{2}=8.5$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את המרחק $OI$ בין שתי הנקודות. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הורידו מ-$I$ אנך $IT$ ליתר $AB$. אם תמצאו את $AT$, תוכלו לחשב את $TO$ ואז את $OI$ במשולש ישר הזווית $ITO$.`, String.raw`סמנו ב-$Q$ את רגל האנך מ-$I$ ל-$AC$. המשולשים $AIQ$ ו-$AIT$ חופפים, ולכן $AT=AQ$. המרובע שקודקודיו $C$, $I$ ורגלי האנכים לניצבים הוא ריבוע שצלעו $r$.`, String.raw`$AQ=8-3=5$, ולכן $AT=5$ ו-$TO=AO-AT=8.5-5=3.5$.`],
      check: { kind: 'numeric', answer: 4.609772229, tol: 0.01, verify: 'sqrt((8*15/(8+15+sqrt(8^2+15^2)))^2+(sqrt(8^2+15^2)/2-(8-8*15/(8+15+sqrt(8^2+15^2))))^2)' },
      short: String.raw`$AT=AQ=8-3=5$, $TO=8.5-5=3.5$, ובמשולש ישר הזווית $ITO$: $OI=\sqrt{3^2+3.5^2}=\sqrt{21.25}\approx 4.61$.`,
      full: [String.raw`נסמן ב-$P$, $Q$, $T$ את רגלי האנכים מ-$I$ לצלעות $BC$, $AC$, $AB$ בהתאמה. לפי סעיפים א ו-ב: $IP=IQ=IT=3$.`, String.raw`במרובע $CPIQ$ שלוש זוויות ישרות ($\angle C$, $\angle P$, $\angle Q$), ולכן הוא מלבן; שתי צלעות סמוכות בו שוות ($IP=IQ$), ולכן הוא ריבוע. מכאן $CQ=3$ ו-$AQ=AC-CQ=8-3=5$.`, String.raw`$\triangle AIQ\cong\triangle AIT$: $\angle QAI=\angle TAI$ ($AI$ חוצה זווית), $\angle AQI=\angle ATI=90^\circ$, ו-$AI$ צלע משותפת (ז.ז.צ). לכן $AT=AQ=5$.`, String.raw`$O$ אמצע $AB$, ולכן $AO=8.5$ ו-$TO=AO-AT=8.5-5=3.5$.`, String.raw`במשולש $ITO$: $\angle ITO=90^\circ$, ולפי משפט פיתגורס $OI^2=IT^2+TO^2=3^2+3.5^2=21.25$.`, String.raw`$OI=\sqrt{21.25}\approx 4.61$.`],
    },
  ],
};

const e11Points: Pts = { A: [8, 15], B: [20, 15], C: [28, 0], D: [0, 0], E: [14, 10.5] };

const e11: Exercise = {
  id: 'gcl-11',
  level: 3,
  topicId: T,
  subtopicIds: [CQ, CA, SIM, SAA, TQ],
  intro: String.raw`הטרפז $ABCD$ ($AB\parallel DC$) חסום במעגל. אלכסוני הטרפז, $AC$ ו-$BD$, נחתכים בנקודה $E$ (ראו שרטוט). נתון: $AB=12$, $DC=28$, $AC=25$.`,
  diagram: { kind: 'geo', points: e11Points, circles: [{ center: [14, 2.1667], radius: 14.1667 }], segments: [{ from: 'A', to: 'B', label: '12' }, ['B', 'C'], { from: 'D', to: 'C', label: '28' }, ['D', 'A'], ['A', 'C'], ['B', 'D']], labels: [{ at: 'E', text: 'E', dx: 0, dy: -14 }], hideNames: ['E'] },
  solutionDiagram: { kind: 'geo', points: { ...e11Points, F: [14, 0], G: [14, 15] }, circles: [{ center: [14, 2.1667], radius: 14.1667 }], polygons: [['A', 'B', 'C', 'D']], segments: [['A', 'C'], ['B', 'D'], { from: 'G', to: 'F', dashed: true, accent: true }], angles: [{ at: 'F', from: 'E', to: 'C', right: true }, { at: 'D', from: 'C', to: 'E' }, { at: 'C', from: 'E', to: 'D' }], labels: [{ at: 'E', text: 'E', dx: 14, dy: 0 }], hideNames: ['E'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי המשולש $EDC$ הוא שווה שוקיים ($ED=EC$).`,
      hints: [String.raw`נסו להראות ש-$\angle EDC=\angle ECD$, דרך זווית שלישית השווה לשתיהן.`, String.raw`$\angle BAC=\angle ACD$ (מתחלפות, $AB\parallel DC$), ו-$\angle BAC=\angle BDC$ (היקפיות על הקשת $BC$).`],
      check: { kind: 'self' },
      short: String.raw`$\angle ECD=\angle BAC$ (מתחלפות) ו-$\angle EDC=\angle BAC$ (היקפיות על הקשת $BC$), לכן $\angle EDC=\angle ECD$ ו-$ED=EC$.`,
      full: [String.raw`$AB\parallel DC$, ולכן $\angle BAC=\angle ACD$ (זוויות מתחלפות בין ישרים מקבילים).`, String.raw`$\angle BAC=\angle BDC$: זוויות היקפיות הנשענות על אותה קשת $BC$.`, String.raw`מכאן $\angle ACD=\angle BDC$, כלומר במשולש $EDC$: $\angle ECD=\angle EDC$.`, String.raw`במשולש, מול זוויות שוות מונחות צלעות שוות, ולכן $ED=EC$. מ.ש.ל.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $\triangle ABE\sim\triangle CDE$, וחשבו את אורך הקטע $EC$.`,
      hints: [String.raw`הישרים המקבילים $AB$ ו-$DC$ יוצרים עם האלכסונים זוויות מתחלפות שוות.`, String.raw`מהדמיון: $\dfrac{AE}{EC}=\dfrac{AB}{DC}=\dfrac{12}{28}$. סמנו $EC=x$, ואז $AE=25-x$.`],
      check: { kind: 'numeric', answer: 17.5, verify: '25*28/(12+28)' },
      short: String.raw`דמיון לפי ז.ז (מתחלפות וקודקודיות): $\dfrac{AE}{EC}=\dfrac{12}{28}=\dfrac37$, ו-$AE+EC=25$, לכן $EC=\dfrac{7}{10}\cdot 25=17.5$.`,
      full: [String.raw`$\angle BAE=\angle DCE$ (זוויות מתחלפות, $AB\parallel DC$), ו-$\angle AEB=\angle CED$ (זוויות קודקודיות).`, String.raw`לכן $\triangle ABE\sim\triangle CDE$ לפי משפט דמיון זווית-זווית.`, String.raw`יחס הצלעות המתאימות: $\dfrac{AE}{CE}=\dfrac{BE}{DE}=\dfrac{AB}{CD}=\dfrac{12}{28}=\dfrac{3}{7}$.`, String.raw`נסמן $EC=x$, ואז $AE=25-x$: $\dfrac{25-x}{x}=\dfrac37\ \Rightarrow\ 175-7x=3x\ \Rightarrow\ x=17.5$.`, String.raw`$EC=17.5$ (ו-$AE=7.5$).`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את המרחק של הנקודה $E$ מהבסיס $DC$.`,
      hints: [String.raw`המרחק הוא הגובה לבסיס $DC$ במשולש שווה השוקיים $EDC$.`, String.raw`במשולש שווה שוקיים הגובה לבסיס הוא גם תיכון, ולכן הוא חוצה את $DC$ לשני קטעים באורך $14$.`],
      check: { kind: 'numeric', answer: 10.5, verify: 'sqrt((25*28/(12+28))^2-(28/2)^2)' },
      short: String.raw`הגובה $EF$ לבסיס במשולש שווה השוקיים $EDC$ הוא גם תיכון: $FC=14$, ו-$EF=\sqrt{17.5^2-14^2}=10.5$.`,
      full: [String.raw`נוריד מ-$E$ גובה $EF$ לבסיס $DC$. לפי סעיף א המשולש $EDC$ שווה שוקיים, ולכן הגובה לבסיס הוא גם תיכון: $DF=FC=\dfrac{28}{2}=14$.`, String.raw`במשולש ישר הזווית $EFC$: $EF^2=EC^2-FC^2=17.5^2-14^2=306.25-196=110.25$.`, String.raw`$EF=\sqrt{110.25}=10.5$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח הטרפז $ABCD$.`,
      hints: [String.raw`גובה הטרפז הוא סכום המרחקים של $E$ משני הבסיסים.`, String.raw`יחס הגבהים המתאימים במשולשים דומים שווה ליחס הדמיון: המרחק של $E$ מ-$AB$ הוא $\dfrac37$ מהמרחק של $E$ מ-$DC$.`],
      check: { kind: 'numeric', answer: 300, verify: '(12+28)/2*sqrt((25*28/(12+28))^2-(28/2)^2)*(1+12/28)' },
      short: String.raw`מרחק $E$ מ-$AB$: $\dfrac37\cdot 10.5=4.5$, לכן גובה הטרפז $15$ והשטח $\dfrac{(12+28)\cdot 15}{2}=300$.`,
      full: [String.raw`במשולשים הדומים $ABE$ ו-$CDE$, יחס הגבהים המתאימים (מ-$E$ לצלעות $AB$ ו-$CD$) שווה ליחס הדמיון $\dfrac37$.`, String.raw`נסמן ב-$EG$ את הגובה מ-$E$ ל-$AB$: $EG=\dfrac37\cdot EF=\dfrac37\cdot 10.5=4.5$.`, String.raw`$EG\perp AB$ ו-$EF\perp DC$, ומכיוון ש-$AB\parallel DC$ הנקודות $G$, $E$, $F$ נמצאות על ישר אחד המאונך לשני הבסיסים. לכן גובה הטרפז הוא $GF=EG+EF=4.5+10.5=15$.`, String.raw`$S_{ABCD}=\dfrac{(AB+DC)\cdot GF}{2}=\dfrac{(12+28)\cdot 15}{2}=300$.`],
    },
  ],
};

const e12Points: Pts = { A: [-3.8567, 4.5963], B: [-5.1962, -3], C: [5.1962, -3], D: [0, -6], O: [0, 0], I: [-2.0521, -0.3618] };

const e12: Exercise = {
  id: 'gcl-12',
  level: 3,
  topicId: T,
  subtopicIds: [LOCI, CQ, CA, TQ],
  intro: String.raw`המשולש חד-הזוויות $ABC$ חסום במעגל שמרכזו $O$. נתון: $\angle BAC=60^\circ$. חוצי הזוויות של המשולש נפגשים בנקודה $I$. המשך חוצה הזווית $AI$ חותך את המעגל בנקודה $D$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: e12Points, circles: [{ center: 'O', radius: 6 }], polygons: [['A', 'B', 'C']], segments: [['A', 'D'], ['B', 'I'], ['C', 'I'], ['B', 'D'], ['D', 'C']], angles: [{ at: 'A', from: 'B', to: 'C', label: '60°' }], labels: [{ at: 'I', text: 'I', dx: -12, dy: 14 }, { at: 'O', text: 'O', dx: 12, dy: -4 }], hideNames: ['I', 'O'], dots: ['O', 'I'] },
  solutionDiagram: { kind: 'geo', points: e12Points, circles: [{ center: 'O', radius: 6 }, { center: 'D', radius: 6, dashed: true }], polygons: [['A', 'B', 'C']], segments: [['A', 'D'], ['B', 'I'], ['C', 'I'], { from: 'B', to: 'D', accent: true }, { from: 'D', to: 'C', accent: true }, { from: 'O', to: 'B', accent: true }, { from: 'O', to: 'C', accent: true }, { from: 'O', to: 'D', dashed: true }], labels: [{ at: 'I', text: 'I', dx: -12, dy: 14 }, { at: 'O', text: 'O', dx: 12, dy: -4 }], hideNames: ['I', 'O'], dots: ['O', 'I', 'D'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גודל הזווית $\angle BIC$ (במעלות).`,
      hints: [String.raw`סמנו $\angle ABC=\beta$, $\angle ACB=\gamma$. מה הסכום $\beta+\gamma$?`, String.raw`במשולש $BIC$: $\angle IBC=\dfrac{\beta}{2}$ ו-$\angle ICB=\dfrac{\gamma}{2}$, כי $BI$ ו-$CI$ חוצי זוויות.`],
      check: { kind: 'numeric', answer: 120, verify: '180-(180-60)/2' },
      short: String.raw`$\beta+\gamma=120^\circ$, ובמשולש $BIC$: $\angle BIC=180^\circ-\dfrac{\beta+\gamma}{2}=180^\circ-60^\circ=120^\circ$.`,
      full: [String.raw`נסמן $\angle ABC=\beta$ ו-$\angle ACB=\gamma$. סכום הזוויות במשולש $ABC$: $\beta+\gamma=180^\circ-60^\circ=120^\circ$.`, String.raw`$BI$ ו-$CI$ חוצי זוויות, ולכן $\angle IBC=\dfrac{\beta}{2}$ ו-$\angle ICB=\dfrac{\gamma}{2}$.`, String.raw`סכום הזוויות במשולש $BIC$: $\angle BIC=180^\circ-\dfrac{\beta+\gamma}{2}=180^\circ-60^\circ=120^\circ$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $DB=DC$.`,
      hints: [String.raw`על אילו קשתות נשענות הזוויות ההיקפיות $\angle BAD$ ו-$\angle DAC$?`, String.raw`זוויות היקפיות שוות נשענות על קשתות שוות, ולקשתות שוות מתאימים מיתרים שווים.`],
      check: { kind: 'self' },
      short: String.raw`$\angle BAD=\angle DAC$ (חוצה זווית), ולכן הקשתות $BD$ ו-$DC$ שוות, ומכאן המיתרים: $DB=DC$.`,
      full: [String.raw`$AD$ חוצה את הזווית $\angle BAC$, ולכן $\angle BAD=\angle DAC=30^\circ$.`, String.raw`$\angle BAD$ היא זווית היקפית הנשענת על הקשת $BD$, ו-$\angle DAC$ היא זווית היקפית הנשענת על הקשת $DC$.`, String.raw`במעגל, זוויות היקפיות שוות נשענות על קשתות שוות, ולקשתות שוות מתאימים מיתרים שווים. לכן $DB=DC$. מ.ש.ל.`],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי $DB=DI$.`,
      hints: [String.raw`הראו שבמשולש $DBI$ יש שתי זוויות שוות: $\angle DBI=\angle DIB$.`, String.raw`$\angle DBI=\angle DBC+\angle CBI$, ו-$\angle DBC=\angle DAC$ (היקפיות על הקשת $DC$).`, String.raw`$\angle DIB$ היא זווית חיצונית למשולש $ABI$, ולכן היא שווה ל-$\angle BAI+\angle ABI$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle DBI=\angle DBC+\angle CBI=30^\circ+\dfrac{\beta}{2}$, ו-$\angle DIB=\angle BAI+\angle ABI=30^\circ+\dfrac{\beta}{2}$ (חיצונית למשולש $ABI$). הזוויות שוות, ולכן $DB=DI$.`,
      full: [String.raw`נסמן $\angle ABC=\beta$. $BI$ חוצה זווית, ולכן $\angle ABI=\angle CBI=\dfrac{\beta}{2}$.`, String.raw`$\angle DBC=\angle DAC=30^\circ$: זוויות היקפיות הנשענות על אותה קשת $DC$.`, String.raw`$\angle DBI=\angle DBC+\angle CBI=30^\circ+\dfrac{\beta}{2}$.`, String.raw`הנקודה $I$ נמצאת על הקטע $AD$, ולכן $\angle DIB$ היא זווית חיצונית למשולש $ABI$. זווית חיצונית שווה לסכום שתי הזוויות הפנימיות שאינן צמודות לה: $\angle DIB=\angle BAI+\angle ABI=30^\circ+\dfrac{\beta}{2}$.`, String.raw`במשולש $DBI$: $\angle DBI=\angle DIB$, ומול זוויות שוות מונחות צלעות שוות. לכן $DB=DI$. מ.ש.ל.`],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו כי המשולש $OBD$ שווה צלעות, והסיקו כי הנקודות $B$, $I$, $O$, $C$ נמצאות על מעגל אחד שמרכזו $D$.`,
      hints: [String.raw`$\angle BOD$ היא זווית מרכזית. איזו זווית היקפית נשענת על אותה קשת $BD$?`, String.raw`$\angle BOD=2\cdot\angle BAD=60^\circ$, ו-$OB=OD$ (רדיוסים).`, String.raw`אספו את כל השוויונות: $DB=DC$ (סעיף ב), $DB=DI$ (סעיף ג), $DB=DO$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle BOD=2\cdot 30^\circ=60^\circ$ ו-$OB=OD$, לכן $\triangle OBD$ שווה צלעות ו-$DO=DB$. יחד עם $DB=DC=DI$: ארבע הנקודות במרחק שווה מ-$D$.`,
      full: [String.raw`$\angle BOD$ היא זווית מרכזית הנשענת על הקשת $BD$, ו-$\angle BAD=30^\circ$ היא זווית היקפית על אותה קשת. לכן $\angle BOD=2\cdot 30^\circ=60^\circ$.`, String.raw`$OB=OD$ (רדיוסים), ולכן המשולש $OBD$ שווה שוקיים עם זווית ראש של $60^\circ$. זוויות הבסיס שלו הן $\dfrac{180^\circ-60^\circ}{2}=60^\circ$, כלומר כל זוויותיו $60^\circ$ והוא שווה צלעות.`, String.raw`לכן $DO=DB$.`, String.raw`לפי סעיף ב $DC=DB$, ולפי סעיף ג $DI=DB$. קיבלנו $DB=DI=DO=DC$.`, String.raw`ארבע הנקודות $B$, $I$, $O$, $C$ נמצאות במרחק שווה מהנקודה $D$, ולכן הן נמצאות על מעגל אחד שמרכזו $D$ ורדיוסו $DB$. מ.ש.ל.`, String.raw`הערה: רדיוס המעגל הזה, $DB$, שווה לרדיוס המעגל החוסם את המשולש $ABC$ (כי $DB=OB$).`],
    },
    {
      label: 'ה',
      prompt: String.raw`נתון כי רדיוס המעגל החוסם את המשולש $ABC$ הוא $6$. חשבו את אורך הצלע $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`איזה מרובע הוא $OBDC$, לפי הסעיפים הקודמים?`, String.raw`$OB=BD=DC=CO=6$, ולכן $OBDC$ מעוין: אלכסוניו $OD$ ו-$BC$ מאונכים זה לזה וחוצים זה את זה.`, String.raw`נקודת מפגש האלכסונים מחלקת את $OD=6$ לשני קטעים באורך $3$. השתמשו במשפט פיתגורס.`],
      check: { kind: 'numeric', answer: 10.39230485, tol: 0.01, verify: '2*sqrt(6^2-(6/2)^2)' },
      short: String.raw`$OBDC$ מעוין שצלעו $6$ ואלכסונו $OD=6$: חצי מ-$BC$ הוא $\sqrt{6^2-3^2}=3\sqrt3$, ולכן $BC=6\sqrt3\approx 10.39$.`,
      full: [String.raw`$OB=OC=6$ (רדיוסים), ו-$DB=DC=OB=6$ (סעיפים ב ו-ד). לכן במרובע $OBDC$ כל הצלעות שוות, והוא מעוין.`, String.raw`אלכסוני מעוין מאונכים זה לזה וחוצים זה את זה. נסמן ב-$K$ את נקודת המפגש של $OD$ ו-$BC$: $OK=\dfrac{OD}{2}=\dfrac62=3$, ו-$BK=KC$.`, String.raw`במשולש ישר הזווית $OKB$: $BK^2=OB^2-OK^2=36-9=27$, ולכן $BK=3\sqrt3$.`, String.raw`$BC=2\cdot BK=6\sqrt3\approx 10.39$.`],
    },
  ],
};

export const geoCyclicLoci: ExerciseSet = {
  id: 'geo-cyclic-loci',
  questionnaire: '35581',
  title: 'מרובע חסום ומקומות גאומטריים',
  topicIds: ['euclidean-geometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
