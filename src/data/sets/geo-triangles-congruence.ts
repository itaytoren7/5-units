import type { Exercise, ExerciseSet, Pt } from './types';

/**
 * סט: משולשים ומרובעים – חפיפה והוכחות (שאלון 35581, שאלה 4 – גאומטריה).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * השרטוט הוא השרטוט הנתון בלבד: אין בו סימון של מה שצריך להוכיח או לחשב.
 */

const T = 'euclidean-geometry';
const PC = 'geo-polygons-congruence';
const TQ = 'geo-triangles-quadrilaterals';

const e1: Exercise = {
  id: 'gtc-1',
  level: 1,
  topicId: T,
  subtopicIds: [TQ],
  intro: String.raw`במשולש שווה שוקיים $ABC$ נתון: $AB=AC=17$, $BC=16$. $AD$ הוא הגובה לבסיס $BC$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { A: [8, 15], B: [0, 0], C: [16, 0], D: [8, 0] },
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'D'], { from: 'A', to: 'B', label: '17' }, { from: 'A', to: 'C', label: '17' }],
    angles: [{ at: 'D', from: 'A', to: 'C', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הגובה $AD$.`,
      hints: [String.raw`במשולש שווה שוקיים, לגובה לבסיס יש תכונה נוספת. מה היא אומרת על הנקודה $D$?`, String.raw`הגובה לבסיס הוא גם תיכון, ולכן $BD=8$. עכשיו השתמשו במשפט פיתגורס במשולש $ABD$.`],
      check: { kind: 'numeric', answer: 15, verify: 'sqrt(17^2-(16/2)^2)' },
      short: String.raw`הגובה לבסיס הוא גם תיכון, ולכן $BD=8$; בפיתגורס $AD=\sqrt{17^2-8^2}=15$.`,
      full: [String.raw`משפט: במשולש שווה שוקיים, הגובה לבסיס הוא גם תיכון לבסיס (וגם חוצה זווית הראש).`, String.raw`לכן $BD=DC=\dfrac{BC}{2}=8$.`, String.raw`המשולש $ABD$ ישר זווית ($\angle ADB=90^\circ$), ולכן לפי משפט פיתגורס: $AD^2=AB^2-BD^2=17^2-8^2=289-64=225$.`, String.raw`$AD=15$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'gtc-2',
  level: 1,
  topicId: T,
  subtopicIds: [PC],
  intro: String.raw`נתונים שני משולשים, $ABC$ ו-$DEF$ (ראו שרטוט). נתון: $AB=DE$, $BC=EF$, וכן $AB<BC$.`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [4, 0], C: [5.5, 5], D: [8, 0], E: [12, 0], F: [13.5, 5] },
    polygons: [['A', 'B', 'C'], ['D', 'E', 'F']],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהנתונים הנוספים הבאים **אינו** מבטיח שהמשולשים חופפים?`,
      hints: [String.raw`עברו על ארבעת משפטי החפיפה: צ.ז.צ., ז.צ.ז., צ.צ.צ., ושתי צלעות והזווית שמול הצלע הגדולה מביניהן.`, String.raw`כשהזווית השווה אינה כלואה בין שתי הצלעות, בדקו מול איזו משתי הצלעות היא נמצאת: מול הגדולה או מול הקטנה.`],
      check: { kind: 'choice', options: [String.raw`$AC=DF$`, String.raw`$\angle C=\angle F$`, String.raw`$\angle B=\angle E$`, String.raw`$\angle A=\angle D$`], correct: 1 },
      short: String.raw`$\angle C$ נמצאת מול הצלע הקטנה $AB$, ולכן שתי צלעות והזווית הזאת אינן מבטיחות חפיפה. שאר הנתונים נותנים צ.צ.צ., צ.ז.צ. ומשפט החפיפה הרביעי.`,
      full: [String.raw`$AC=DF$: שלוש צלעות שוות בהתאמה, ולכן המשולשים חופפים לפי צ.צ.צ.`, String.raw`$\angle B=\angle E$: הזווית כלואה בין הצלעות $AB$ ו-$BC$, ולכן המשולשים חופפים לפי צ.ז.צ.`, String.raw`$\angle A=\angle D$: הזווית $A$ נמצאת מול הצלע $BC$, שהיא הגדולה מבין השתיים ($AB<BC$). לכן המשולשים חופפים לפי משפט החפיפה הרביעי: שתי צלעות והזווית שמול הצלע הגדולה מביניהן.`, String.raw`$\angle C=\angle F$: הזווית $C$ נמצאת מול הצלע $AB$, הקטנה מבין השתיים. אין משפט חפיפה כזה: אפשר לבנות שני משולשים שונים עם אותן שתי צלעות ואותה זווית מול הצלע הקטנה. לכן הנתון הזה אינו מבטיח חפיפה.`],
    },
  ],
};

const e3: Exercise = {
  id: 'gtc-3',
  level: 1,
  topicId: T,
  subtopicIds: [TQ],
  intro: String.raw`במשולש ישר זווית $ABC$ ($\angle ACB=90^\circ$) נתון: $AC=7$, $BC=24$. $CM$ הוא התיכון ליתר $AB$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { C: [0, 0], A: [0, 7], B: [24, 0], M: [12, 3.5] },
    polygons: [['A', 'B', 'C']],
    segments: [['C', 'M'], { from: 'A', to: 'C', label: '7' }, { from: 'C', to: 'B', label: '24' }],
    angles: [{ at: 'C', from: 'B', to: 'A', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך התיכון $CM$.`,
      hints: [String.raw`מצאו קודם את אורך היתר $AB$.`, String.raw`משפט: במשולש ישר זווית, התיכון ליתר שווה למחצית היתר.`],
      check: { kind: 'numeric', answer: 12.5, verify: 'sqrt(7^2+24^2)/2' },
      short: String.raw`$AB=\sqrt{7^2+24^2}=25$, והתיכון ליתר שווה למחצית היתר: $CM=12.5$.`,
      full: [String.raw`לפי משפט פיתגורס במשולש $ABC$: $AB^2=AC^2+BC^2=49+576=625$, ולכן $AB=25$.`, String.raw`משפט: במשולש ישר זווית, התיכון ליתר שווה למחצית היתר.`, String.raw`$CM=\dfrac{AB}{2}=\dfrac{25}{2}=12.5$.`],
    },
  ],
};

const e4: Exercise = {
  id: 'gtc-4',
  level: 1,
  topicId: T,
  subtopicIds: [TQ],
  intro: String.raw`במרובע $ABCD$ האלכסונים $AC$ ו-$BD$ נפגשים בנקודה $O$ (בשרטוט מוצגים האלכסונים בלבד). נתון: האלכסונים חוצים זה את זה, וגם שווים זה לזה באורכם.`,
  diagram: {
    kind: 'geo',
    points: { A: [-5, 0], C: [5, 0], B: [3, -4], D: [-3, 4], O: [0, 0] },
    segments: [['A', 'C'], ['B', 'D']],
    dots: ['A', 'B', 'C', 'D', 'O'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו הסוג המדויק ביותר של המרובע $ABCD$ שנובע **בהכרח** מהנתונים?`,
      hints: [String.raw`מה נובע מכך שהאלכסונים חוצים זה את זה?`, String.raw`המרובע הוא מקבילית. איזו מקבילית היא בעלת אלכסונים שווים?`],
      check: { kind: 'choice', options: [String.raw`מעוין`, String.raw`ריבוע`, String.raw`טרפז שווה שוקיים`, String.raw`מלבן`], correct: 3 },
      short: String.raw`אלכסונים שחוצים זה את זה: מקבילית; מקבילית שאלכסוניה שווים היא מלבן.`,
      full: [String.raw`משפט: מרובע שאלכסוניו חוצים זה את זה הוא מקבילית.`, String.raw`משפט: מקבילית שאלכסוניה שווים זה לזה היא מלבן. לכן $ABCD$ מלבן.`, String.raw`מעוין וריבוע דורשים גם אלכסונים מאונכים זה לזה, וזה לא נתון. בטרפז שווה שוקיים האלכסונים שווים, אבל אינם חוצים זה את זה.`],
    },
  ],
};

const e5Points = { A: [10, 8.391], B: [0, 0], C: [20, 0], D: [5.1555, 0], E: [14.8445, 0] } satisfies Record<string, Pt>;

const e5: Exercise = {
  id: 'gtc-5',
  level: 2,
  topicId: T,
  subtopicIds: [PC, TQ],
  intro: String.raw`במשולש שווה שוקיים $ABC$ ($AB=AC$), הנקודות $D$ ו-$E$ נמצאות על הבסיס $BC$ כך ש-$BD=CE$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e5Points,
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'D'], ['A', 'E']],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle ABD\cong\triangle ACE$.`,
      hints: [String.raw`מה ידוע על זוויות הבסיס במשולש שווה שוקיים?`, String.raw`יש שני זוגות של צלעות שוות, והזווית הכלואה ביניהן שווה: צ.ז.צ.`],
      check: { kind: 'self' },
      short: String.raw`$AB=AC$, $\angle B=\angle C$ (זוויות בסיס), $BD=CE$, ולכן $\triangle ABD\cong\triangle ACE$ (צ.ז.צ.).`,
      full: [String.raw`$AB=AC$ (נתון).`, String.raw`$\angle ABD=\angle ACE$ (במשולש שווה שוקיים זוויות הבסיס שוות).`, String.raw`$BD=CE$ (נתון).`, String.raw`לכן $\triangle ABD\cong\triangle ACE$ לפי משפט החפיפה צ.ז.צ.`],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון גם: $\angle BAC=100^\circ$, $\angle BAD=20^\circ$. חשבו את גודל הזווית $ADE$ (במעלות).`,
      hints: [String.raw`חשבו קודם את זווית הבסיס $B$.`, String.raw`$\angle ADE$ היא זווית חיצונית למשולש $ABD$.`],
      check: { kind: 'numeric', answer: 60, verify: '(180-100)/2+20' },
      short: String.raw`$\angle B=40^\circ$, ו-$\angle ADE$ חיצונית למשולש $ABD$: $\angle ADE=40^\circ+20^\circ=60^\circ$.`,
      full: [String.raw`סכום הזוויות במשולש $ABC$ הוא $180^\circ$ וזוויות הבסיס שוות, ולכן $\angle B=\angle C=\dfrac{180^\circ-100^\circ}{2}=40^\circ$.`, String.raw`$\angle ADE$ היא זווית חיצונית למשולש $ABD$, ולכן היא שווה לסכום שתי הזוויות הפנימיות שאינן צמודות לה.`, String.raw`$\angle ADE=\angle B+\angle BAD=40^\circ+20^\circ=60^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`עם הנתונים של סעיף ב, מהו סוג המשולש $ADE$?`,
      hints: [String.raw`מהחפיפה של סעיף א: מה אפשר לומר על $AD$ ו-$AE$?`, String.raw`משולש שווה שוקיים שאחת מזוויותיו $60^\circ$ הוא...`],
      check: { kind: 'choice', options: [String.raw`שווה צלעות`, String.raw`שווה שוקיים שאינו שווה צלעות`, String.raw`ישר זווית`, String.raw`שונה צלעות`], correct: 0 },
      short: String.raw`$AD=AE$ מהחפיפה ו-$\angle ADE=60^\circ$, ולכן כל הזוויות $60^\circ$ והמשולש שווה צלעות.`,
      full: [String.raw`מהחפיפה $\triangle ABD\cong\triangle ACE$: $AD=AE$ (צלעות מתאימות), ולכן המשולש $ADE$ שווה שוקיים.`, String.raw`זוויות הבסיס שלו שוות: $\angle AED=\angle ADE=60^\circ$.`, String.raw`$\angle DAE=180^\circ-60^\circ-60^\circ=60^\circ$ (בדיקה: $\angle CAE=\angle BAD=20^\circ$ מהחפיפה, ו-$100^\circ-20^\circ-20^\circ=60^\circ$).`, String.raw`משולש ששלוש זוויותיו $60^\circ$ הוא שווה צלעות.`],
    },
  ],
};

const e6Points = { A: [19, 12], B: [0, 0], C: [9, -12], D: [28, 0], E: [19, 0], F: [9, 0] } satisfies Record<string, Pt>;

const e6: Exercise = {
  id: 'gtc-6',
  level: 2,
  topicId: T,
  subtopicIds: [PC, TQ],
  intro: String.raw`$ABCD$ מקבילית. מהקודקודים $A$ ו-$C$ הורידו אנכים לאלכסון $BD$: $AE\perp BD$ ו-$CF\perp BD$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e6Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['B', 'D'], ['A', 'E'], ['C', 'F']],
    angles: [{ at: 'E', from: 'A', to: 'D', right: true }, { at: 'F', from: 'C', to: 'B', right: true }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e6Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['B', 'D'], ['A', 'E'], ['C', 'F'], { from: 'A', to: 'F', dashed: true, accent: true }, { from: 'C', to: 'E', dashed: true, accent: true }],
    angles: [{ at: 'E', from: 'A', to: 'D', right: true }, { at: 'F', from: 'C', to: 'B', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle AED\cong\triangle CFB$.`,
      hints: [String.raw`אילו צלעות שוות במקבילית? אילו זוויות שוות נוצרות בין הצלעות המקבילות $AD$ ו-$BC$ והחותך $BD$?`, String.raw`$AD=BC$, $\angle ADE=\angle CBF$ (מתחלפות), ובשני המשולשים זווית ישרה. אם שתי זוויות שוות, גם השלישית שווה.`],
      check: { kind: 'self' },
      short: String.raw`$AD=BC$ (צלעות נגדיות), $\angle ADE=\angle CBF$ (מתחלפות), $\angle AED=\angle CFB=90^\circ$ ולכן גם $\angle DAE=\angle BCF$; חפיפה לפי ז.צ.ז.`,
      full: [String.raw`$AD=BC$ (צלעות נגדיות במקבילית שוות זו לזו).`, String.raw`$AD\parallel BC$ (צלעות נגדיות במקבילית), ולכן $\angle ADE=\angle CBF$ (זוויות מתחלפות בין ישרים מקבילים, החותך $BD$).`, String.raw`$\angle AED=\angle CFB=90^\circ$ (נתון: $AE\perp BD$, $CF\perp BD$).`, String.raw`סכום הזוויות במשולש $180^\circ$, ולכן גם הזוויות השלישיות שוות: $\angle DAE=\angle BCF$.`, String.raw`לכן $\triangle AED\cong\triangle CFB$ לפי ז.צ.ז. (הצלע $AD=BC$ והזוויות שלידה).`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי המרובע $AECF$ הוא מקבילית.`,
      hints: [String.raw`מה נובע מהחפיפה לגבי $AE$ ו-$CF$?`, String.raw`שני ישרים המאונכים לאותו ישר מקבילים זה לזה. מרובע שיש בו זוג צלעות נגדיות שוות ומקבילות הוא מקבילית.`],
      check: { kind: 'self' },
      short: String.raw`$AE=CF$ (מהחפיפה) ו-$AE\parallel CF$ (שניהם מאונכים ל-$BD$), ולכן $AECF$ מקבילית (זוג צלעות נגדיות שוות ומקבילות).`,
      full: [String.raw`$AE=CF$ (צלעות מתאימות במשולשים החופפים $AED$ ו-$CFB$).`, String.raw`$AE\perp BD$ ו-$CF\perp BD$, ולכן $AE\parallel CF$ (שני ישרים המאונכים לאותו ישר מקבילים זה לזה).`, String.raw`במרובע $AECF$ הצלעות הנגדיות $AE$ ו-$CF$ שוות ומקבילות.`, String.raw`משפט: מרובע שיש בו זוג צלעות נגדיות שוות ומקבילות הוא מקבילית. לכן $AECF$ מקבילית.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: $AD=15$, $AE=12$, $BD=28$. חשבו את שטח המקבילית $AECF$.`,
      hints: [String.raw`חשבו את $DE$ במשולש ישר הזווית $AED$, ואז את $EF$.`, String.raw`$BF=DE$ מהחפיפה, ולכן $EF=BD-2\cdot DE$.`, String.raw`האלכסון $EF$ מחלק את המקבילית $AECF$ לשני משולשים חופפים, ו-$AE$ הוא הגובה ל-$EF$ במשולש $AEF$.`],
      check: { kind: 'numeric', answer: 120, verify: '(28-2*sqrt(15^2-12^2))*12' },
      short: String.raw`$DE=\sqrt{15^2-12^2}=9=BF$, $EF=28-18=10$, והשטח $2\cdot\dfrac{EF\cdot AE}{2}=10\cdot 12=120$.`,
      full: [String.raw`במשולש ישר הזווית $AED$, לפי משפט פיתגורס: $DE^2=AD^2-AE^2=225-144=81$, ולכן $DE=9$.`, String.raw`מהחפיפה של סעיף א: $BF=DE=9$.`, String.raw`$EF=BD-BF-DE=28-9-9=10$.`, String.raw`האלכסון $EF$ מחלק את המקבילית $AECF$ לשני משולשים חופפים, $AEF$ ו-$CFE$. במשולש $AEF$ הזווית $AEF$ ישרה, ולכן $S_{AEF}=\dfrac{EF\cdot AE}{2}=\dfrac{10\cdot 12}{2}=60$.`, String.raw`$S_{AECF}=2\cdot 60=120$.`],
    },
  ],
};

const e7Points = { A: [0, 12], B: [5, 12], C: [14, 0], D: [0, 0] } satisfies Record<string, Pt>;

const e7: Exercise = {
  id: 'gtc-7',
  level: 2,
  topicId: T,
  subtopicIds: [PC, TQ],
  intro: String.raw`$ABCD$ טרפז ישר זווית ($AB\parallel DC$, $\angle A=\angle D=90^\circ$). נתון: $AB=5$, $DC=14$, $BC=15$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e7Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'B', label: '5' }, { from: 'D', to: 'C', label: '14' }, { from: 'B', to: 'C', label: '15' }],
    angles: [{ at: 'A', from: 'D', to: 'B', right: true }, { at: 'D', from: 'C', to: 'A', right: true }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { ...e7Points, E: [5, 0] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'B', to: 'E', dashed: true, accent: true, label: '12' }, { from: 'B', to: 'D', dashed: true }, { from: 'E', to: 'C', label: '9' }, { from: 'B', to: 'C', label: '15' }],
    angles: [{ at: 'E', from: 'C', to: 'B', right: true }, { at: 'A', from: 'D', to: 'B', right: true }, { at: 'D', from: 'C', to: 'A', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גובה הטרפז $AD$.`,
      hints: [String.raw`הורידו גובה מ-$B$ לבסיס $DC$. איזה מרובע נוצר?`, String.raw`אם $BE\perp DC$, אז $ABED$ מלבן, $DE=5$ ו-$EC=9$. השתמשו בפיתגורס במשולש $BEC$.`],
      check: { kind: 'numeric', answer: 12, verify: 'sqrt(15^2-(14-5)^2)' },
      short: String.raw`מורידים גובה $BE$: $ABED$ מלבן, $EC=14-5=9$, ו-$AD=BE=\sqrt{15^2-9^2}=12$.`,
      full: [String.raw`נוריד גובה $BE$ לבסיס $DC$. במרובע $ABED$ שלוש זוויות ישרות ($\angle A$, $\angle D$, $\angle BED$), ולכן הוא מלבן.`, String.raw`במלבן צלעות נגדיות שוות: $DE=AB=5$ ו-$BE=AD$.`, String.raw`$EC=DC-DE=14-5=9$.`, String.raw`במשולש ישר הזווית $BEC$, לפי משפט פיתגורס: $BE^2=BC^2-EC^2=225-81=144$, ולכן $BE=12$.`, String.raw`$AD=BE=12$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את שטח הטרפז.`,
      hints: [String.raw`שטח טרפז: סכום הבסיסים כפול הגובה, חלקי $2$.`],
      check: { kind: 'numeric', answer: 114, verify: '(5+14)*sqrt(15^2-(14-5)^2)/2' },
      short: String.raw`$S=\dfrac{(AB+DC)\cdot AD}{2}=\dfrac{(5+14)\cdot 12}{2}=114$.`,
      full: [String.raw`שטח טרפז שווה למחצית מכפלת סכום הבסיסים בגובה.`, String.raw`$S=\dfrac{(AB+DC)\cdot AD}{2}=\dfrac{(5+14)\cdot 12}{2}=114$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך האלכסון $BD$.`,
      hints: [String.raw`חפשו משולש ישר זווית שהאלכסון $BD$ הוא היתר שלו.`, String.raw`במשולש $ABD$: $\angle A=90^\circ$, $AB=5$, $AD=12$.`],
      check: { kind: 'numeric', answer: 13, verify: 'sqrt(5^2+15^2-(14-5)^2)' },
      short: String.raw`במשולש ישר הזווית $ABD$: $BD=\sqrt{5^2+12^2}=13$.`,
      full: [String.raw`המשולש $ABD$ ישר זווית ($\angle A=90^\circ$), וניצביו $AB=5$ ו-$AD=12$.`, String.raw`לפי משפט פיתגורס: $BD^2=AB^2+AD^2=25+144=169$.`, String.raw`$BD=13$.`],
    },
  ],
};

const e8Points = { A: [0, 9], B: [-12, 0], C: [0, -16], D: [12, 0], M: [0, 0] } satisfies Record<string, Pt>;

const e8: Exercise = {
  id: 'gtc-8',
  level: 2,
  topicId: T,
  subtopicIds: [PC, TQ],
  intro: String.raw`$ABCD$ דלתון: $AB=AD$ ו-$CB=CD$. האלכסונים $AC$ ו-$BD$ נפגשים בנקודה $M$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e8Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'C'], ['B', 'D']],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e8Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'C'], ['B', 'D'], { from: 'A', to: 'B', label: '15' }, { from: 'B', to: 'C', label: '20' }, { from: 'B', to: 'M', label: '12' }],
    angles: [{ at: 'M', from: 'D', to: 'A', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle ABC\cong\triangle ADC$, והסיקו שהאלכסון $AC$ חוצה את הזווית $BAD$.`,
      hints: [String.raw`לשני המשולשים יש צלע משותפת.`, String.raw`שלוש צלעות שוות בהתאמה: צ.צ.צ. בחפיפה, זוויות מתאימות שוות.`],
      check: { kind: 'self' },
      short: String.raw`$AB=AD$, $CB=CD$, $AC$ משותפת, ולכן $\triangle ABC\cong\triangle ADC$ (צ.צ.צ.); מכאן $\angle BAC=\angle DAC$.`,
      full: [String.raw`$AB=AD$ (נתון).`, String.raw`$CB=CD$ (נתון).`, String.raw`$AC=AC$ (צלע משותפת).`, String.raw`לכן $\triangle ABC\cong\triangle ADC$ לפי משפט החפיפה צ.צ.צ.`, String.raw`מהחפיפה: $\angle BAC=\angle DAC$ (זוויות מתאימות במשולשים חופפים), כלומר $AC$ חוצה את הזווית $BAD$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`איזו מהטענות הבאות **אינה** נכונה בהכרח בדלתון $ABCD$?`,
      hints: [String.raw`הסתכלו על המשולש שווה השוקיים $ABD$. מה התפקיד של $AM$ בו, לפי סעיף א?`, String.raw`במשולש שווה שוקיים חוצה זווית הראש הוא גם תיכון לבסיס וגם גובה לבסיס. מי מהאלכסונים נחצה?`],
      check: { kind: 'choice', options: [String.raw`$AC\perp BD$`, String.raw`$BM=MD$`, String.raw`$AM=MC$`, String.raw`$\angle ABC=\angle ADC$`], correct: 2 },
      short: String.raw`$AM$ חוצה זווית הראש במשולש שווה השוקיים $ABD$, ולכן הוא גם גובה וגם תיכון: $AC\perp BD$, $BM=MD$. האלכסון $AC$ עצמו אינו נחצה בהכרח.`,
      full: [String.raw`במשולש $ABD$: $AB=AD$, ולפי סעיף א $AM$ חוצה את זווית הראש $BAD$.`, String.raw`משפט: במשולש שווה שוקיים, חוצה זווית הראש הוא גם תיכון לבסיס וגם גובה לבסיס. לכן $BM=MD$ ו-$AC\perp BD$.`, String.raw`$\angle ABC=\angle ADC$ נובע מהחפיפה $\triangle ABC\cong\triangle ADC$ (זוויות מתאימות).`, String.raw`לעומת זאת, $AM=MC$ אינו נובע מהנתונים: האלכסון הראשי חוצה את האלכסון המשני, ולא להפך. אם גם $AM=MC$, הדלתון הוא מעוין.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: $AB=15$, $CB=20$, $BD=24$. חשבו את שטח הדלתון.`,
      hints: [String.raw`לפי סעיף ב, $BM=12$ והאלכסונים מאונכים. חשבו את $AM$ ואת $CM$.`, String.raw`שטח מרובע שאלכסוניו מאונכים זה לזה שווה למחצית מכפלת האלכסונים.`],
      check: { kind: 'numeric', answer: 300, verify: '(sqrt(15^2-(24/2)^2)+sqrt(20^2-(24/2)^2))*24/2' },
      short: String.raw`$BM=12$, $AM=\sqrt{15^2-12^2}=9$, $CM=\sqrt{20^2-12^2}=16$, $AC=25$, ו-$S=\dfrac{AC\cdot BD}{2}=\dfrac{25\cdot 24}{2}=300$.`,
      full: [String.raw`$BM=MD=\dfrac{BD}{2}=12$ ו-$AC\perp BD$ (סעיף ב).`, String.raw`במשולש ישר הזווית $AMB$: $AM^2=AB^2-BM^2=225-144=81$, ולכן $AM=9$.`, String.raw`במשולש ישר הזווית $CMB$: $CM^2=CB^2-BM^2=400-144=256$, ולכן $CM=16$.`, String.raw`$AC=AM+MC=9+16=25$.`, String.raw`שטח הדלתון הוא סכום שטחי המשולשים $ABD$ ו-$CBD$, שהגבהים שלהם לצלע $BD$ הם $AM$ ו-$CM$: $S=\dfrac{BD\cdot AM}{2}+\dfrac{BD\cdot CM}{2}=\dfrac{AC\cdot BD}{2}=\dfrac{25\cdot 24}{2}=300$.`],
    },
  ],
};

const e9Points = { A: [0, 20], B: [20, 20], C: [20, 0], D: [0, 0], E: [20, 5], F: [5, 0], G: [12.8, 10.4] } satisfies Record<string, Pt>;

const e9: Exercise = {
  id: 'gtc-9',
  level: 3,
  topicId: T,
  subtopicIds: [PC, TQ],
  intro: String.raw`$ABCD$ ריבוע. הנקודה $E$ נמצאת על הצלע $BC$ והנקודה $F$ נמצאת על הצלע $CD$, כך ש-$BE=CF$. הקטעים $AE$ ו-$BF$ נחתכים בנקודה $G$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e9Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'E'], ['B', 'F']],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e9Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'E'], ['B', 'F'], { from: 'B', to: 'G', label: '12', accent: true }, { from: 'G', to: 'E', label: '9' }],
    angles: [{ at: 'G', from: 'B', to: 'E', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle ABE\cong\triangle BCF$.`,
      hints: [String.raw`מה ידוע על הצלעות ועל הזוויות של ריבוע?`, String.raw`$AB=BC$, $\angle ABE=\angle BCF=90^\circ$, $BE=CF$.`],
      check: { kind: 'self' },
      short: String.raw`$AB=BC$ (צלעות הריבוע), $\angle ABE=\angle BCF=90^\circ$, $BE=CF$ (נתון), ולכן חפיפה לפי צ.ז.צ.`,
      full: [String.raw`$AB=BC$ (כל צלעות הריבוע שוות).`, String.raw`$\angle ABE=\angle BCF=90^\circ$ (זוויות הריבוע ישרות).`, String.raw`$BE=CF$ (נתון).`, String.raw`לכן $\triangle ABE\cong\triangle BCF$ לפי משפט החפיפה צ.ז.צ.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $AE\perp BF$.`,
      hints: [String.raw`מהחפיפה: איזו זווית במשולש $BCF$ שווה לזווית $BAE$?`, String.raw`$\angle CBF=\angle BAE$. במשולש $ABE$ סכום שתי הזוויות החדות הוא $90^\circ$. עכשיו הסתכלו על המשולש $BGE$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle GBE=\angle BAE$ (מהחפיפה) ו-$\angle BAE+\angle AEB=90^\circ$, ולכן במשולש $BGE$: $\angle GBE+\angle GEB=90^\circ$ ו-$\angle BGE=90^\circ$.`,
      full: [String.raw`מהחפיפה $\triangle ABE\cong\triangle BCF$: $\angle BAE=\angle CBF$ (זוויות מתאימות).`, String.raw`במשולש $ABE$: $\angle ABE=90^\circ$, ולכן $\angle BAE+\angle AEB=90^\circ$ (סכום הזוויות במשולש $180^\circ$).`, String.raw`במשולש $BGE$: $\angle GBE=\angle CBF=\angle BAE$ ו-$\angle GEB=\angle AEB$ (אותן זוויות).`, String.raw`לכן $\angle GBE+\angle GEB=90^\circ$, ומסכום הזוויות במשולש $BGE$: $\angle BGE=180^\circ-90^\circ=90^\circ$.`, String.raw`כלומר $AE\perp BF$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: צלע הריבוע היא $20$, ו-$BE=15$. חשבו את $BG$.`,
      hints: [String.raw`לפי סעיף ב, $BG$ הוא הגובה ליתר $AE$ במשולש ישר הזווית $ABE$.`, String.raw`חשבו את $AE$ בפיתגורס, ואז את שטח המשולש $ABE$ בשתי דרכים.`],
      check: { kind: 'numeric', answer: 12, verify: '20*15/sqrt(20^2+15^2)' },
      short: String.raw`$AE=\sqrt{20^2+15^2}=25$, ומשוויון שטחים במשולש $ABE$: $BG=\dfrac{AB\cdot BE}{AE}=\dfrac{20\cdot 15}{25}=12$.`,
      full: [String.raw`במשולש ישר הזווית $ABE$, לפי משפט פיתגורס: $AE^2=AB^2+BE^2=400+225=625$, ולכן $AE=25$.`, String.raw`לפי סעיף ב $BG\perp AE$, כלומר $BG$ הוא הגובה ליתר במשולש $ABE$.`, String.raw`שטח המשולש $ABE$ בשתי דרכים: $\dfrac{AB\cdot BE}{2}=\dfrac{AE\cdot BG}{2}$.`, String.raw`$20\cdot 15=25\cdot BG\ \Rightarrow\ BG=12$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המרובע $GECF$.`,
      hints: [String.raw`המרובע $GECF$ הוא מה שנשאר מהמשולש $BCF$ אחרי שמורידים ממנו את המשולש $BGE$.`, String.raw`המשולש $BGE$ ישר זווית ב-$G$: $GE=\sqrt{BE^2-BG^2}$.`],
      check: { kind: 'numeric', answer: 96, verify: '20*15/2 - (20*15/sqrt(20^2+15^2))*sqrt(15^2-(20*15/sqrt(20^2+15^2))^2)/2' },
      short: String.raw`$S_{BCF}=\dfrac{20\cdot 15}{2}=150$, $GE=\sqrt{15^2-12^2}=9$, $S_{BGE}=\dfrac{12\cdot 9}{2}=54$, ולכן $S_{GECF}=150-54=96$.`,
      full: [String.raw`$S_{BCF}=\dfrac{BC\cdot CF}{2}=\dfrac{20\cdot 15}{2}=150$ (משולש ישר זווית, $CF=BE=15$).`, String.raw`במשולש ישר הזווית $BGE$ ($\angle BGE=90^\circ$): $GE^2=BE^2-BG^2=225-144=81$, ולכן $GE=9$.`, String.raw`$S_{BGE}=\dfrac{BG\cdot GE}{2}=\dfrac{12\cdot 9}{2}=54$.`, String.raw`$S_{GECF}=S_{BCF}-S_{BGE}=150-54=96$.`],
    },
  ],
};

const e10Points = { A: [15, 20], B: [0, 0], C: [30, 0], D: [19.2, 14.4], E: [10.8, 14.4], H: [15, 11.25] } satisfies Record<string, Pt>;

const e10: Exercise = {
  id: 'gtc-10',
  level: 3,
  topicId: T,
  subtopicIds: [PC, TQ],
  intro: String.raw`במשולש שווה שוקיים $ABC$ ($AB=AC$), $BD$ הוא הגובה לשוק $AC$ ו-$CE$ הוא הגובה לשוק $AB$. הגבהים נפגשים בנקודה $H$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e10Points,
    polygons: [['A', 'B', 'C']],
    segments: [['B', 'D'], ['C', 'E']],
    angles: [{ at: 'D', from: 'B', to: 'C', right: true }, { at: 'E', from: 'B', to: 'C', right: true }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e10Points,
    polygons: [['A', 'B', 'C']],
    segments: [['B', 'D'], ['C', 'E'], { from: 'A', to: 'H', dashed: true, accent: true }, { from: 'D', to: 'C', label: '18' }, { from: 'B', to: 'C', label: '30' }],
    angles: [{ at: 'D', from: 'B', to: 'C', right: true }, { at: 'E', from: 'B', to: 'C', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle BEC\cong\triangle CDB$.`,
      hints: [String.raw`לשני המשולשים צלע משותפת, ובשניהם זווית ישרה.`, String.raw`$\angle EBC=\angle DCB$ (זוויות בסיס). כששתי זוויות שוות, גם השלישית שווה, ואז אפשר להשתמש ב-ז.צ.ז. עם הצלע $BC$.`],
      check: { kind: 'self' },
      short: String.raw`$BC$ משותפת, $\angle EBC=\angle DCB$ (זוויות בסיס), $\angle BEC=\angle CDB=90^\circ$ ולכן גם $\angle ECB=\angle DBC$; חפיפה לפי ז.צ.ז.`,
      full: [String.raw`$\angle EBC=\angle DCB$ (זוויות הבסיס במשולש שווה שוקיים שוות).`, String.raw`$\angle BEC=\angle CDB=90^\circ$ (נתון: $CE$ ו-$BD$ גבהים).`, String.raw`סכום הזוויות במשולש $180^\circ$, ולכן גם הזוויות השלישיות שוות: $\angle ECB=\angle DBC$.`, String.raw`$BC=CB$ (צלע משותפת), והיא הצלע שבין שתי הזוויות בכל אחד מהמשולשים.`, String.raw`לכן $\triangle BEC\cong\triangle CDB$ לפי משפט החפיפה ז.צ.ז.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $HB=HC$.`,
      hints: [String.raw`הסתכלו על המשולש $HBC$. אילו זוויות שלו שוות, לפי סעיף א?`, String.raw`משולש שיש בו שתי זוויות שוות הוא שווה שוקיים.`],
      check: { kind: 'self' },
      short: String.raw`$\angle HBC=\angle HCB$ (מסעיף א), ולכן במשולש $HBC$ מול זוויות שוות צלעות שוות: $HB=HC$.`,
      full: [String.raw`מסעיף א: $\angle DBC=\angle ECB$.`, String.raw`הנקודה $H$ נמצאת על $BD$ ועל $CE$, ולכן $\angle HBC=\angle DBC$ ו-$\angle HCB=\angle ECB$. מכאן $\angle HBC=\angle HCB$.`, String.raw`משפט: במשולש, מול זוויות שוות מונחות צלעות שוות. לכן במשולש $HBC$: $HB=HC$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי $AH$ חוצה את הזווית $BAC$.`,
      hints: [String.raw`חפשו שני משולשים חופפים שהצלע $AH$ משותפת להם.`, String.raw`במשולשים $ABH$ ו-$ACH$: $AB=AC$, $HB=HC$, $AH$ משותפת.`],
      check: { kind: 'self' },
      short: String.raw`$AB=AC$, $HB=HC$, $AH$ משותפת, ולכן $\triangle ABH\cong\triangle ACH$ (צ.צ.צ.) ו-$\angle BAH=\angle CAH$.`,
      full: [String.raw`$AB=AC$ (נתון).`, String.raw`$HB=HC$ (סעיף ב).`, String.raw`$AH=AH$ (צלע משותפת).`, String.raw`לכן $\triangle ABH\cong\triangle ACH$ לפי צ.צ.צ., ומכאן $\angle BAH=\angle CAH$ (זוויות מתאימות), כלומר $AH$ חוצה את $\angle BAC$.`, String.raw`דרך אחרת: מסעיף א $CE=BD$, ולכן $HE=CE-HC=BD-HB=HD$. במשולשים ישרי הזווית $AEH$ ו-$ADH$: $AH$ משותפת (היתר, הצלע הגדולה), $HE=HD$ ו-$\angle AEH=\angle ADH=90^\circ$, ולכן הם חופפים לפי משפט החפיפה הרביעי (שתי צלעות והזווית שמול הגדולה מביניהן).`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון גם: $AB=AC=25$, $BC=30$. חשבו את אורך הגובה $BD$.`,
      hints: [String.raw`חשבו קודם את הגובה לבסיס $BC$ ואת שטח המשולש.`, String.raw`הגובה לבסיס הוא גם תיכון, ולכן אורכו $\sqrt{25^2-15^2}$. אחר כך: $S=\dfrac{AC\cdot BD}{2}$.`],
      check: { kind: 'numeric', answer: 24, verify: '30*sqrt(25^2-(30/2)^2)/25' },
      short: String.raw`הגובה לבסיס: $\sqrt{25^2-15^2}=20$, $S=\dfrac{30\cdot 20}{2}=300$, ולכן $BD=\dfrac{2\cdot 300}{25}=24$.`,
      full: [String.raw`נסמן ב-$M$ את אמצע $BC$. במשולש שווה שוקיים התיכון לבסיס הוא גם גובה, ולכן $AM\perp BC$ ו-$BM=15$.`, String.raw`לפי משפט פיתגורס במשולש $ABM$: $AM^2=25^2-15^2=400$, ולכן $AM=20$.`, String.raw`$S_{ABC}=\dfrac{BC\cdot AM}{2}=\dfrac{30\cdot 20}{2}=300$.`, String.raw`מצד שני, $S_{ABC}=\dfrac{AC\cdot BD}{2}=\dfrac{25\cdot BD}{2}$.`, String.raw`$\dfrac{25\cdot BD}{2}=300\ \Rightarrow\ BD=24$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את $HB$.`,
      hints: [String.raw`חשבו את $DC$ במשולש ישר הזווית $BDC$.`, String.raw`סמנו $HD=x$. אז $HB=24-x$, ולפי סעיף ב גם $HC=24-x$.`, String.raw`במשולש ישר הזווית $HDC$: $HC^2=HD^2+DC^2$.`],
      check: { kind: 'numeric', answer: 18.75, verify: '30*sqrt(25^2-15^2)/25 - root("(24-x)^2-x^2-(30^2-24^2)",0,24)' },
      short: String.raw`$DC=\sqrt{30^2-24^2}=18$; עם $HD=x$: $(24-x)^2=x^2+18^2$, $x=5.25$, ולכן $HB=24-5.25=18.75$.`,
      full: [String.raw`במשולש ישר הזווית $BDC$: $DC^2=BC^2-BD^2=900-576=324$, ולכן $DC=18$.`, String.raw`נסמן $HD=x$. אז $HB=BD-HD=24-x$, ולפי סעיף ב $HC=HB=24-x$.`, String.raw`המשולש $HDC$ ישר זווית ($\angle HDC=90^\circ$), ולכן לפי משפט פיתגורס: $(24-x)^2=x^2+18^2$.`, String.raw`$576-48x+x^2=x^2+324\ \Rightarrow\ 48x=252\ \Rightarrow\ x=5.25$.`, String.raw`$HB=24-5.25=18.75$.`],
    },
  ],
};

const e11Points = { A: [0, 0], B: [20, 0], C: [22.8, 9.6], D: [2.8, 9.6], E: [12.8, 9.6] } satisfies Record<string, Pt>;

const e11: Exercise = {
  id: 'gtc-11',
  level: 3,
  topicId: T,
  subtopicIds: [PC, TQ],
  intro: String.raw`$ABCD$ מקבילית שבה $AB=2\cdot AD$. הנקודה $E$ היא אמצע הצלע $DC$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e11Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'E'], ['B', 'E']],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e11Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'E', label: '16' }, { from: 'B', to: 'E', label: '12' }, { from: 'A', to: 'B', label: '20' }],
    angles: [{ at: 'E', from: 'A', to: 'B', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $AE$ חוצה את הזווית $DAB$.`,
      hints: [String.raw`השוו בין $DE$ ל-$AD$.`, String.raw`$DE=\dfrac{DC}{2}=\dfrac{AB}{2}=AD$, ולכן המשולש $ADE$ שווה שוקיים. חפשו גם זוויות מתחלפות בין $DC$ ל-$AB$.`],
      check: { kind: 'self' },
      short: String.raw`$DE=\dfrac{DC}{2}=\dfrac{AB}{2}=AD$, ולכן $\angle DAE=\angle DEA$; ו-$\angle DEA=\angle EAB$ (מתחלפות), ולכן $\angle DAE=\angle EAB$.`,
      full: [String.raw`$DC=AB$ (צלעות נגדיות במקבילית שוות).`, String.raw`$DE=\dfrac{DC}{2}$ ($E$ אמצע $DC$), ולכן $DE=\dfrac{AB}{2}=AD$ (נתון: $AB=2\cdot AD$).`, String.raw`המשולש $ADE$ שווה שוקיים ($DA=DE$), ולכן $\angle DAE=\angle DEA$ (זוויות בסיס).`, String.raw`$DC\parallel AB$ (צלעות נגדיות במקבילית), ולכן $\angle DEA=\angle EAB$ (זוויות מתחלפות, החותך $AE$).`, String.raw`מכאן $\angle DAE=\angle EAB$, כלומר $AE$ חוצה את הזווית $DAB$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $\angle AEB=90^\circ$.`,
      hints: [String.raw`באותה דרך כמו בסעיף א, מה אפשר לומר על $BE$?`, String.raw`$BE$ חוצה את $\angle ABC$. מהו סכום שתי זוויות סמוכות במקבילית?`],
      check: { kind: 'self' },
      short: String.raw`גם $BE$ חוצה זווית ($CE=CB$); $\angle DAB+\angle ABC=180^\circ$, ולכן $\angle EAB+\angle EBA=90^\circ$ ו-$\angle AEB=90^\circ$.`,
      full: [String.raw`$CE=\dfrac{DC}{2}=\dfrac{AB}{2}=AD=BC$ (צלעות נגדיות במקבילית שוות), ולכן המשולש $BCE$ שווה שוקיים ו-$\angle CBE=\angle CEB$.`, String.raw`$\angle CEB=\angle EBA$ (זוויות מתחלפות בין $DC\parallel AB$), ולכן $\angle CBE=\angle EBA$: $BE$ חוצה את הזווית $ABC$.`, String.raw`$\angle DAB+\angle ABC=180^\circ$ (זוויות סמוכות במקבילית, חד-צדדיות בין $AD\parallel BC$).`, String.raw`$\angle EAB+\angle EBA=\dfrac{\angle DAB}{2}+\dfrac{\angle ABC}{2}=\dfrac{180^\circ}{2}=90^\circ$.`, String.raw`מסכום הזוויות במשולש $AEB$: $\angle AEB=180^\circ-90^\circ=90^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: $AE=16$, $BE=12$. חשבו את היקף המקבילית.`,
      hints: [String.raw`לפי סעיף ב, המשולש $AEB$ ישר זווית. מצאו את $AB$.`, String.raw`$AB=20$ ו-$AD=\dfrac{AB}{2}$. היקף המקבילית הוא $2\cdot(AB+AD)$.`],
      check: { kind: 'numeric', answer: 60, verify: '2*(sqrt(16^2+12^2)+sqrt(16^2+12^2)/2)' },
      short: String.raw`$AB=\sqrt{16^2+12^2}=20$, $AD=10$, וההיקף $2\cdot(20+10)=60$.`,
      full: [String.raw`המשולש $AEB$ ישר זווית ($\angle AEB=90^\circ$), ולכן לפי משפט פיתגורס: $AB^2=AE^2+BE^2=256+144=400$, כלומר $AB=20$.`, String.raw`$AD=\dfrac{AB}{2}=10$ (נתון).`, String.raw`במקבילית צלעות נגדיות שוות, ולכן ההיקף הוא $2\cdot(AB+AD)=2\cdot 30=60$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המקבילית.`,
      hints: [String.raw`חשבו את שטח המשולש $AEB$.`, String.raw`למשולש $AEB$ ולמקבילית אותו בסיס $AB$ ואותו גובה לבסיס הזה. מה היחס בין השטחים?`],
      check: { kind: 'numeric', answer: 192, verify: '2*(16*12/2)' },
      short: String.raw`$S_{AEB}=\dfrac{16\cdot 12}{2}=96$, ושטח המקבילית כפול ממנו (אותו בסיס ואותו גובה): $192$.`,
      full: [String.raw`$S_{AEB}=\dfrac{AE\cdot BE}{2}=\dfrac{16\cdot 12}{2}=96$ (משולש ישר זווית, $AE$ ו-$BE$ ניצבים).`, String.raw`נסמן ב-$h$ את המרחק בין הישרים המקבילים $AB$ ו-$DC$. הנקודה $E$ נמצאת על $DC$, ולכן הגובה מ-$E$ ל-$AB$ במשולש $AEB$ הוא $h$: $S_{AEB}=\dfrac{AB\cdot h}{2}$.`, String.raw`שטח המקבילית הוא $AB\cdot h=2\cdot S_{AEB}=2\cdot 96=192$.`, String.raw`בדיקה: $h=\dfrac{2\cdot 96}{20}=9.6$, ו-$20\cdot 9.6=192$.`],
    },
  ],
};

const e12Points = { A: [0, 0], B: [16, 0], C: [16, 8], D: [0, 8], O: [8, 4], E: [10, 0], F: [6, 8] } satisfies Record<string, Pt>;

const e12: Exercise = {
  id: 'gtc-12',
  level: 3,
  topicId: T,
  subtopicIds: [PC, TQ],
  intro: String.raw`$ABCD$ מלבן, ו-$O$ היא אמצע האלכסון $AC$. דרך $O$ עובר ישר המאונך ל-$AC$; הוא חותך את הצלע $AB$ בנקודה $E$ ואת הצלע $DC$ בנקודה $F$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e12Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'C'], ['E', 'F'], ['E', 'C'], ['A', 'F']],
    angles: [{ at: 'O', from: 'C', to: 'F', right: true }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e12Points,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'C'], ['E', 'F'], { from: 'E', to: 'C', label: 'x', accent: true }, ['A', 'F'], { from: 'A', to: 'E', label: 'x' }, { from: 'E', to: 'B', label: '16-x' }, { from: 'B', to: 'C', label: '8' }],
    angles: [{ at: 'O', from: 'C', to: 'F', right: true }, { at: 'B', from: 'C', to: 'A', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle AOE\cong\triangle COF$.`,
      hints: [String.raw`$AB\parallel DC$. אילו זוויות שוות נוצרות עם החותך $AC$?`, String.raw`$AO=OC$, $\angle OAE=\angle OCF$ (מתחלפות), $\angle AOE=\angle COF$ (קודקודיות).`],
      check: { kind: 'self' },
      short: String.raw`$AO=OC$ (נתון), $\angle OAE=\angle OCF$ (מתחלפות, $AB\parallel DC$), $\angle AOE=\angle COF$ (קודקודיות), ולכן חפיפה לפי ז.צ.ז.`,
      full: [String.raw`$AO=OC$ (נתון: $O$ אמצע $AC$).`, String.raw`$AB\parallel DC$ (צלעות נגדיות במלבן), ולכן $\angle OAE=\angle OCF$ (זוויות מתחלפות, החותך $AC$).`, String.raw`$\angle AOE=\angle COF$ (זוויות קודקודיות; שתיהן גם ישרות, כי $EF\perp AC$).`, String.raw`לכן $\triangle AOE\cong\triangle COF$ לפי משפט החפיפה ז.צ.ז.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי המרובע $AECF$ הוא מעוין.`,
      hints: [String.raw`מה נובע מהחפיפה לגבי $OE$ ו-$OF$? מה זה אומר על האלכסונים של $AECF$?`, String.raw`מרובע שאלכסוניו חוצים זה את זה הוא מקבילית; מקבילית שאלכסוניה מאונכים זה לזה היא מעוין.`],
      check: { kind: 'self' },
      short: String.raw`$OE=OF$ (מהחפיפה) ו-$AO=OC$, ולכן האלכסונים של $AECF$ חוצים זה את זה (מקבילית); הם גם מאונכים, ולכן $AECF$ מעוין.`,
      full: [String.raw`מהחפיפה של סעיף א: $OE=OF$ (צלעות מתאימות).`, String.raw`האלכסונים של המרובע $AECF$ הם $AC$ ו-$EF$. הם נפגשים ב-$O$, ו-$AO=OC$, $EO=OF$, כלומר הם חוצים זה את זה.`, String.raw`משפט: מרובע שאלכסוניו חוצים זה את זה הוא מקבילית. לכן $AECF$ מקבילית.`, String.raw`$EF\perp AC$ (נתון). משפט: מקבילית שאלכסוניה מאונכים זה לזה היא מעוין. לכן $AECF$ מעוין.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: $AB=16$, $BC=8$. חשבו את אורך צלע המעוין.`,
      hints: [String.raw`סמנו $AE=x$. מה אורך $EC$? מה אורך $EB$?`, String.raw`$EC=x$ (צלעות המעוין שוות) ו-$EB=16-x$. המשולש $EBC$ ישר זווית.`],
      check: { kind: 'numeric', answer: 10, verify: 'root("x^2-(16-x)^2-8^2",0,16)' },
      short: String.raw`$AE=EC=x$, $EB=16-x$, ובמשולש $EBC$: $x^2=(16-x)^2+8^2$, ולכן $x=10$.`,
      full: [String.raw`נסמן $AE=x$. כל צלעות המעוין שוות, ולכן $EC=x$.`, String.raw`$EB=AB-AE=16-x$.`, String.raw`המשולש $EBC$ ישר זווית ($\angle B=90^\circ$, זווית של מלבן), ולכן לפי משפט פיתגורס: $x^2=(16-x)^2+8^2$.`, String.raw`$x^2=256-32x+x^2+64\ \Rightarrow\ 32x=320\ \Rightarrow\ x=10$.`, String.raw`צלע המעוין היא $10$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את אורך האלכסון $EF$ של המעוין. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`חשבו את האלכסון $AC$ של המלבן, ואת $AO$.`, String.raw`המשולש $AOE$ ישר זווית ב-$O$: $OE^2=AE^2-AO^2$, ו-$EF=2\cdot OE$.`],
      check: { kind: 'numeric', answer: 8.94427191, tol: 0.01, verify: '2*sqrt(root("x^2-(16-x)^2-8^2",0,16)^2-(sqrt(16^2+8^2)/2)^2)' },
      short: String.raw`$AC=\sqrt{16^2+8^2}=\sqrt{320}$, $AO^2=80$, $OE=\sqrt{100-80}=\sqrt{20}$, ולכן $EF=2\sqrt{20}=4\sqrt5\approx 8.94$.`,
      full: [String.raw`במשולש ישר הזווית $ABC$: $AC^2=AB^2+BC^2=256+64=320$.`, String.raw`$AO=\dfrac{AC}{2}$, ולכן $AO^2=\dfrac{320}{4}=80$.`, String.raw`המשולש $AOE$ ישר זווית ($\angle AOE=90^\circ$), ולכן $OE^2=AE^2-AO^2=100-80=20$, כלומר $OE=\sqrt{20}=2\sqrt5$.`, String.raw`$EF=2\cdot OE=4\sqrt5\approx 8.94$.`, String.raw`בדיקה בעזרת שטח המעוין: $S=AE\cdot BC=10\cdot 8=80$ (בסיס כפול גובה), וגם $S=\dfrac{AC\cdot EF}{2}=\dfrac{\sqrt{320}\cdot 4\sqrt5}{2}=80$.`],
    },
  ],
};

export const geoTrianglesCongruence: ExerciseSet = {
  id: 'geo-triangles-congruence',
  questionnaire: '35581',
  title: 'משולשים ומרובעים: חפיפה והוכחות',
  topicIds: ['euclidean-geometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
