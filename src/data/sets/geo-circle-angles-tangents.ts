import type { Exercise, ExerciseSet } from './types';

/**
 * סט: זוויות במעגל ומשיקים (שאלון 35581, שאלה 4 – גאומטריה).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * השרטוטים מחושבים: הנקודות נמצאות על המעגלים, המשיקים מאונכים לרדיוסים, והאורכים תואמים את הנתונים.
 */

const T = 'euclidean-geometry';
const CA = 'geo-circle-angles';
const CT = 'geo-circle-tangents';
const TQ = 'geo-triangles-quadrilaterals';
const PC = 'geo-polygons-congruence';
const SIM = 'geo-bisector-similarity';

const e1: Exercise = {
  id: 'gca-1',
  level: 1,
  topicId: T,
  subtopicIds: [CA],
  intro: String.raw`במעגל שמרכזו $O$ ורדיוסו $13$ נתון מיתר $AB$ שאורכו $24$. מהמרכז $O$ מורידים אנך $OM$ למיתר $AB$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-12, -5], B: [12, -5], M: [0, -5] }, circles: [{ center: 'O', radius: 13 }], segments: [{ from: 'O', to: 'A', label: '13' }, ['A', 'B'], ['O', 'M']], angles: [{ at: 'M', from: 'O', to: 'B', right: true }], labels: [{ at: [6, -5], text: 'AB = 24', dy: 14 }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את מרחק המרכז $O$ מהמיתר $AB$, כלומר את אורך הקטע $OM$.`,
      hints: [String.raw`מה עושה האנך מהמרכז למיתר לנקודה $M$ ביחס למיתר?`, String.raw`אנך ממרכז המעגל למיתר חוצה את המיתר, ולכן $AM=12$. השתמשו במשפט פיתגורס במשולש $OMA$.`],
      check: { kind: 'numeric', answer: 5, verify: 'sqrt(13^2-(24/2)^2)' },
      short: String.raw`האנך מהמרכז חוצה את המיתר: $AM=12$. במשולש $OMA$: $OM=\sqrt{13^2-12^2}=5$.`,
      full: [String.raw`משפט: אנך ממרכז המעגל למיתר חוצה את המיתר. לכן $AM=MB=\dfrac{24}{2}=12$.`, String.raw`$OA=13$ (רדיוס), והמשולש $OMA$ ישר זווית ($\angle OMA=90^\circ$).`, String.raw`משפט פיתגורס: $OM^2=OA^2-AM^2=169-144=25$, ולכן $OM=5$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'gca-2',
  level: 1,
  topicId: T,
  subtopicIds: [CA],
  intro: String.raw`$AB$ הוא קוטר במעגל שמרכזו $O$, ו-$C$ נקודה על המעגל (ראו שרטוט). נתון: $\angle CAB=35^\circ$.`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-5, 0], B: [5, 0], C: [1.7101, 4.6985] }, circles: [{ center: 'O', radius: 5 }], segments: [['A', 'B'], ['A', 'C'], ['C', 'B']], angles: [{ at: 'A', from: 'B', to: 'C', label: '35°' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גודל הזווית $\angle ABC$ (במעלות).`,
      hints: [String.raw`הזווית $\angle ACB$ היא זווית היקפית. על איזה מיתר היא נשענת?`, String.raw`זווית היקפית הנשענת על קוטר היא זווית ישרה. השלימו ל-$180^\circ$ במשולש $ABC$.`],
      check: { kind: 'numeric', answer: 55, verify: '180-90-35' },
      short: String.raw`$\angle ACB=90^\circ$ (היקפית הנשענת על קוטר), ולכן $\angle ABC=180^\circ-90^\circ-35^\circ=55^\circ$.`,
      full: [String.raw`$\angle ACB$ היא זווית היקפית הנשענת על הקוטר $AB$, ולכן $\angle ACB=90^\circ$.`, String.raw`סכום הזוויות במשולש $ABC$ הוא $180^\circ$: $\angle ABC=180^\circ-90^\circ-35^\circ=55^\circ$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'gca-3',
  level: 1,
  topicId: T,
  subtopicIds: [CT],
  intro: String.raw`מנקודה $P$ שמחוץ למעגל שמרכזו $O$ יוצאים שני משיקים למעגל, $PA$ ו-$PB$ ($A$ ו-$B$ נקודות ההשקה), ראו שרטוט. נתון: $\angle APB=50^\circ$.`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [1.6905, 3.6252], B: [1.6905, -3.6252], P: [9.4648, 0] }, circles: [{ center: 'O', radius: 4 }], segments: [['P', 'A'], ['P', 'B'], ['O', 'A'], ['O', 'B']], angles: [{ at: 'P', from: 'A', to: 'B', label: '50°' }], dots: ['O', 'A', 'B'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו גודל הזווית המרכזית $\angle AOB$?`,
      hints: [String.raw`מהי הזווית בין רדיוס למשיק בנקודת ההשקה?`, String.raw`במרובע $PAOB$ שתי זוויות ישרות, וסכום הזוויות במרובע הוא $360^\circ$.`],
      check: { kind: 'choice', options: [String.raw`$100^\circ$`, String.raw`$50^\circ$`, String.raw`$65^\circ$`, String.raw`$130^\circ$`], correct: 3 },
      short: String.raw`$\angle OAP=\angle OBP=90^\circ$ (רדיוס מאונך למשיק), ולכן במרובע $PAOB$: $\angle AOB=360^\circ-90^\circ-90^\circ-50^\circ=130^\circ$.`,
      full: [String.raw`משפט: המשיק למעגל מאונך לרדיוס בנקודת ההשקה. לכן $\angle OAP=90^\circ$ ו-$\angle OBP=90^\circ$.`, String.raw`סכום הזוויות במרובע $PAOB$ הוא $360^\circ$.`, String.raw`$\angle AOB=360^\circ-90^\circ-90^\circ-50^\circ=130^\circ$. (באופן כללי: $\angle AOB+\angle APB=180^\circ$.)`],
    },
  ],
};

const e4: Exercise = {
  id: 'gca-4',
  level: 1,
  topicId: T,
  subtopicIds: [CT, CA],
  intro: String.raw`הנקודות $A$, $B$ ו-$C$ נמצאות על מעגל. דרך $A$ עובר משיק למעגל, ו-$D$ נקודה על המשיק, כך ש-$D$ ו-$C$ נמצאות משני צידי המיתר $AB$ (ראו שרטוט). נתון: $\angle DAB=64^\circ$.`,
  diagram: { kind: 'geo', points: { A: [0, -5], B: [3.94, 3.0782], C: [-4.6985, 1.7101], D: [6.5, -5], G: [-5, -5] }, circles: [{ center: [0, 0], radius: 5 }], segments: [['G', 'D'], ['A', 'B'], ['A', 'C'], ['C', 'B']], angles: [{ at: 'A', from: 'D', to: 'B', label: '64°' }], hideNames: ['G'], dots: ['A'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו גודל הזווית $\angle ACB$?`,
      hints: [String.raw`$\angle DAB$ היא זווית בין משיק למיתר $AB$.`, String.raw`זווית בין משיק למיתר שווה לזווית ההיקפית הנשענת על אותו מיתר מצידו האחר.`],
      check: { kind: 'choice', options: [String.raw`$32^\circ$`, String.raw`$116^\circ$`, String.raw`$64^\circ$`, String.raw`$26^\circ$`], correct: 2 },
      short: String.raw`זווית בין משיק למיתר שווה לזווית ההיקפית הנשענת על המיתר מצידו האחר: $\angle ACB=\angle DAB=64^\circ$.`,
      full: [String.raw`$\angle DAB$ היא זווית בין המשיק $AD$ למיתר $AB$.`, String.raw`משפט: זווית בין משיק למיתר שווה לזווית ההיקפית הנשענת על המיתר הזה מצידו האחר.`, String.raw`$\angle ACB$ היא זווית היקפית הנשענת על המיתר $AB$, והקודקוד $C$ נמצא מצידו האחר של $AB$ ביחס ל-$D$. לכן $\angle ACB=\angle DAB=64^\circ$.`, String.raw`שימו לב: $32^\circ$ מתקבל אם מחלקים בטעות ב-$2$ (כמו ביחס בין זווית היקפית למרכזית), ו-$116^\circ$ היא הזווית שבין המיתר להמשך המשיק מהצד האחר.`],
    },
  ],
};

const e5: Exercise = {
  id: 'gca-5',
  level: 2,
  topicId: T,
  subtopicIds: [CA],
  intro: String.raw`במעגל שמרכזו $O$ ורדיוסו $10$ נתונים שני מיתרים מקבילים, $AB$ ו-$CD$, הנמצאים משני צידי המרכז (ראו שרטוט). נתון: $AB=16$, $CD=12$.`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-8, -6], B: [8, -6], C: [-6, 8], D: [6, 8] }, circles: [{ center: 'O', radius: 10 }], segments: [{ from: 'A', to: 'B', label: '16' }, { from: 'C', to: 'D', label: '12' }], dots: ['O'] },
  solutionDiagram: { kind: 'geo', points: { O: [0, 0], A: [-8, -6], B: [8, -6], C: [-6, 8], D: [6, 8], E: [0, -6], F: [0, 8] }, circles: [{ center: 'O', radius: 10 }], segments: [['A', 'B'], ['C', 'D'], { from: 'E', to: 'F', dashed: true }, { from: 'O', to: 'B', label: '10' }, { from: 'O', to: 'D', label: '10' }], angles: [{ at: 'E', from: 'O', to: 'B', right: true }, { at: 'F', from: 'O', to: 'D', right: true }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את מרחק המרכז $O$ מהמיתר $AB$.`,
      hints: [String.raw`הורידו אנך מ-$O$ למיתר $AB$. מה ידוע על נקודת הפגישה שלו עם המיתר?`, String.raw`האנך חוצה את המיתר, ולכן נוצר משולש ישר זווית שיתרו $10$ ואחד מניצביו $8$.`],
      check: { kind: 'numeric', answer: 6, verify: 'sqrt(10^2-(16/2)^2)' },
      short: String.raw`האנך מהמרכז חוצה את המיתר: חצי המיתר $8$, ולכן המרחק הוא $\sqrt{10^2-8^2}=6$.`,
      full: [String.raw`נוריד אנך $OE$ למיתר $AB$. אנך ממרכז המעגל למיתר חוצה את המיתר, ולכן $EB=8$.`, String.raw`$OB=10$ (רדיוס). במשולש ישר הזווית $OEB$: $OE^2=10^2-8^2=36$.`, String.raw`$OE=6$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את המרחק בין שני המיתרים.`,
      hints: [String.raw`חשבו באותה דרך את מרחק המרכז מהמיתר $CD$.`, String.raw`המיתרים מקבילים ונמצאים משני צידי המרכז, ולכן המרחק ביניהם הוא סכום שני המרחקים מהמרכז.`],
      check: { kind: 'numeric', answer: 14, verify: 'sqrt(10^2-(16/2)^2)+sqrt(10^2-(12/2)^2)' },
      short: String.raw`מרחק $O$ מ-$CD$ הוא $\sqrt{10^2-6^2}=8$. המיתרים משני צידי המרכז, ולכן המרחק ביניהם $6+8=14$.`,
      full: [String.raw`נוריד אנך $OF$ למיתר $CD$. האנך חוצה את המיתר: $FD=6$, ולכן $OF=\sqrt{10^2-6^2}=8$.`, String.raw`$AB\parallel CD$, ולכן ישר המאונך ל-$AB$ מאונך גם ל-$CD$. דרך $O$ עובר אנך אחד בלבד ל-$AB$, ומכאן שהנקודות $E$, $O$, $F$ נמצאות על ישר אחד.`, String.raw`המיתרים נמצאים משני צידי המרכז, ולכן $O$ בין $E$ ל-$F$: $EF=OE+OF=6+8=14$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`במעגל נתון מיתר נוסף, $PQ$, שמרחקו מהמרכז $O$ הוא $7$. איזו מהטענות הבאות נכונה?`,
      hints: [String.raw`השוו את מרחקי שלושת המיתרים מהמרכז.`, String.raw`באותו מעגל, ככל שמיתר קרוב יותר למרכז, הוא ארוך יותר.`],
      check: { kind: 'choice', options: [String.raw`$CD<PQ<AB$`, String.raw`$PQ<CD<AB$`, String.raw`$CD<AB<PQ$`, String.raw`אי אפשר לדעת בלי לדעת את כיוון המיתר $PQ$`], correct: 0 },
      short: String.raw`מיתר קרוב יותר למרכז ארוך יותר. המרחקים: $AB$ – $6$, $PQ$ – $7$, $CD$ – $8$, ולכן $CD<PQ<AB$.`,
      full: [String.raw`משפט: במעגל, מבין שני מיתרים, המיתר הקרוב יותר למרכז הוא הארוך יותר.`, String.raw`מרחקי המיתרים מהמרכז: $AB$ – $6$, $PQ$ – $7$, $CD$ – $8$.`, String.raw`$6<7<8$, ולכן $AB>PQ>CD$, כלומר $CD<PQ<AB$.`, String.raw`בדיקה בחישוב: $PQ=2\sqrt{10^2-7^2}=2\sqrt{51}\approx 14.28$, ואכן $12<14.28<16$. אורך המיתר תלוי רק במרחקו מהמרכז ולא בכיוונו.`],
    },
  ],
};

const e6: Exercise = {
  id: 'gca-6',
  level: 2,
  topicId: T,
  subtopicIds: [CA, TQ],
  intro: String.raw`$AB$ הוא מיתר במעגל שמרכזו $O$, ו-$C$ נקודה על הקשת הגדולה $AB$ (ראו שרטוט). נתון: $\angle OAB=28^\circ$.`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-4.4147, -2.3474], B: [4.4147, -2.3474], C: [0, 5] }, circles: [{ center: 'O', radius: 5 }], segments: [['O', 'A'], ['O', 'B'], ['A', 'B'], ['A', 'C'], ['C', 'B']], angles: [{ at: 'A', from: 'B', to: 'O', label: '28°' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גודל הזווית המרכזית $\angle AOB$ (במעלות).`,
      hints: [String.raw`איזה משולש הוא $AOB$?`, String.raw`$OA=OB$ (רדיוסים), ולכן זוויות הבסיס שוות: $\angle OBA=28^\circ$.`],
      check: { kind: 'numeric', answer: 124, verify: '180-2*28' },
      short: String.raw`$OA=OB$, ולכן $\angle OBA=28^\circ$ ו-$\angle AOB=180^\circ-2\cdot 28^\circ=124^\circ$.`,
      full: [String.raw`$OA=OB$ (רדיוסים), ולכן המשולש $AOB$ שווה שוקיים.`, String.raw`זוויות הבסיס שוות: $\angle OBA=\angle OAB=28^\circ$.`, String.raw`$\angle AOB=180^\circ-28^\circ-28^\circ=124^\circ$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את גודל הזווית ההיקפית $\angle ACB$ (במעלות).`,
      hints: [String.raw`$\angle ACB$ ו-$\angle AOB$ נשענות על אותה קשת $AB$.`, String.raw`זווית היקפית שווה למחצית הזווית המרכזית הנשענת על אותה קשת.`],
      check: { kind: 'numeric', answer: 62, verify: '(180-2*28)/2' },
      short: String.raw`זווית היקפית שווה למחצית הזווית המרכזית הנשענת על אותה קשת: $\angle ACB=\dfrac{124^\circ}{2}=62^\circ$.`,
      full: [String.raw`$\angle ACB$ היא זווית היקפית ו-$\angle AOB$ היא זווית מרכזית, ושתיהן נשענות על הקשת הקטנה $AB$.`, String.raw`משפט: זווית היקפית שווה למחצית הזווית המרכזית הנשענת על אותה קשת.`, String.raw`$\angle ACB=\dfrac{124^\circ}{2}=62^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: $AC=BC$. חשבו את גודל הזווית $\angle OAC$ (במעלות).`,
      hints: [String.raw`מצאו קודם את $\angle CAB$ במשולש שווה השוקיים $ABC$.`, String.raw`$\angle CAB=\dfrac{180^\circ-62^\circ}{2}$, ו-$\angle OAC=\angle CAB-\angle OAB$.`],
      check: { kind: 'numeric', answer: 31, verify: '(180-(180-2*28)/2)/2-28' },
      short: String.raw`במשולש שווה השוקיים $ABC$: $\angle CAB=\dfrac{180^\circ-62^\circ}{2}=59^\circ$, ולכן $\angle OAC=59^\circ-28^\circ=31^\circ$.`,
      full: [String.raw`$AC=BC$, ולכן המשולש $ABC$ שווה שוקיים וזוויות הבסיס שלו שוות: $\angle CAB=\angle CBA=\dfrac{180^\circ-62^\circ}{2}=59^\circ$.`, String.raw`המשולש $ABC$ חד זוויות, ולכן המרכז $O$ נמצא בתוכו והקרן $AO$ עוברת בין $AB$ ל-$AC$: $\angle CAB=\angle OAB+\angle OAC$.`, String.raw`$\angle OAC=59^\circ-28^\circ=31^\circ$.`, String.raw`בדיקה: במשולש שווה השוקיים $AOC$ ($OA=OC$) זוויות הבסיס $31^\circ$, ולכן $\angle AOC=118^\circ$, וזה אכן כפליים מהזווית ההיקפית $\angle ABC=59^\circ$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'gca-7',
  level: 2,
  topicId: T,
  subtopicIds: [CT, PC, TQ],
  intro: String.raw`מנקודה $P$ שמחוץ למעגל שמרכזו $O$ יוצאים שני משיקים למעגל, $PA$ ו-$PB$ ($A$ ו-$B$ נקודות ההשקה). הקטע $PO$ חותך את המיתר $AB$ בנקודה $M$ (ראו שרטוט). נתון: רדיוס המעגל $5$, ו-$PO=13$.`,
  diagram: { kind: 'geo', points: { O: [0, 0], P: [13, 0], A: [1.9231, 4.6154], B: [1.9231, -4.6154], M: [1.9231, 0] }, circles: [{ center: 'O', radius: 5 }], segments: [['P', 'A'], ['P', 'B'], { from: 'O', to: 'A', label: '5' }, ['O', 'B'], ['O', 'P'], ['A', 'B']], labels: [{ at: 'M', text: 'M', dx: 12, dy: 14 }, { at: [8, 0], text: 'PO = 13', dy: 16 }], hideNames: ['M'], dots: ['O', 'A', 'B'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך המשיק $PA$.`,
      hints: [String.raw`מהי הזווית $\angle OAP$?`, String.raw`המשיק מאונך לרדיוס בנקודת ההשקה, ולכן המשולש $OAP$ ישר זווית שיתרו $PO$.`],
      check: { kind: 'numeric', answer: 12, verify: 'sqrt(13^2-5^2)' },
      short: String.raw`$\angle OAP=90^\circ$ (רדיוס מאונך למשיק), ולכן $PA=\sqrt{13^2-5^2}=12$.`,
      full: [String.raw`המשיק מאונך לרדיוס בנקודת ההשקה: $\angle OAP=90^\circ$.`, String.raw`משפט פיתגורס במשולש $OAP$: $PA^2=PO^2-OA^2=169-25=144$.`, String.raw`$PA=12$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $PO\perp AB$ וכי $AM=MB$.`,
      hints: [String.raw`הוכיחו קודם שהמשולשים $PAO$ ו-$PBO$ חופפים.`, String.raw`מהחפיפה $\angle APO=\angle BPO$. מה ידוע על חוצה זווית הראש במשולש שווה שוקיים?`],
      check: { kind: 'self' },
      short: String.raw`$\triangle PAO\cong\triangle PBO$ (צ.צ.צ.), ולכן $PM$ חוצה את זווית הראש במשולש שווה השוקיים $PAB$, ומכאן שהוא גם גובה וגם תיכון.`,
      full: [String.raw`$PA=PB$ (שני משיקים למעגל היוצאים מאותה נקודה שווים זה לזה).`, String.raw`$OA=OB$ (רדיוסים), ו-$PO$ צלע משותפת. לכן $\triangle PAO\cong\triangle PBO$ לפי צ.צ.צ.`, String.raw`מהחפיפה: $\angle APO=\angle BPO$, כלומר $PM$ חוצה את הזווית $\angle APB$.`, String.raw`המשולש $PAB$ שווה שוקיים ($PA=PB$), ו-$PM$ חוצה את זווית הראש שלו. במשולש שווה שוקיים חוצה זווית הראש הוא גם גובה לבסיס וגם תיכון לבסיס.`, String.raw`לכן $PM\perp AB$, כלומר $PO\perp AB$, וגם $AM=MB$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך המיתר $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`לפי סעיף ב, $AM$ הוא הגובה ליתר במשולש ישר הזווית $OAP$.`, String.raw`חשבו את שטח המשולש $OAP$ בשתי דרכים: $\dfrac{OA\cdot PA}{2}=\dfrac{PO\cdot AM}{2}$.`],
      check: { kind: 'numeric', answer: 9.230769231, tol: 0.01, verify: '2*5*sqrt(13^2-5^2)/13' },
      short: String.raw`$AM$ גובה ליתר במשולש $OAP$: $AM=\dfrac{5\cdot 12}{13}=\dfrac{60}{13}$, ולכן $AB=2\cdot AM=\dfrac{120}{13}\approx 9.23$.`,
      full: [String.raw`לפי סעיף ב $AM\perp PO$, ולכן $AM$ הוא הגובה ליתר $PO$ במשולש ישר הזווית $OAP$.`, String.raw`שטח המשולש $OAP$ בשתי דרכים: $\dfrac{OA\cdot PA}{2}=\dfrac{PO\cdot AM}{2}$, כלומר $5\cdot 12=13\cdot AM$.`, String.raw`$AM=\dfrac{60}{13}$.`, String.raw`לפי סעיף ב $AM=MB$, ולכן $AB=2\cdot\dfrac{60}{13}=\dfrac{120}{13}\approx 9.23$.`],
    },
  ],
};

const e8: Exercise = {
  id: 'gca-8',
  level: 2,
  topicId: T,
  subtopicIds: [CT, TQ],
  intro: String.raw`שני מעגלים, שמרכזיהם $M$ ו-$N$ ורדיוסיהם $9$ ו-$4$ בהתאמה, משיקים זה לזה מבחוץ בנקודה $T$. ישר משיק לשני המעגלים: למעגל שמרכזו $M$ בנקודה $A$, ולמעגל שמרכזו $N$ בנקודה $B$. המשיק המשותף לשני המעגלים בנקודה $T$ חותך את $AB$ בנקודה $K$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { M: [0, 9], N: [12, 4], A: [0, 0], B: [12, 0], T: [8.3077, 5.5385], K: [6, 0], X: [-4, 0], Y: [17, 0] }, circles: [{ center: 'M', radius: 9 }, { center: 'N', radius: 4 }], segments: [['X', 'Y'], { from: 'M', to: 'A', label: '9' }, { from: 'N', to: 'B', label: '4' }, ['M', 'N'], ['K', 'T'], ['T', 'A'], ['T', 'B']], labels: [{ at: 'T', text: 'T', dx: 4, dy: -14 }], hideNames: ['X', 'Y', 'T'], dots: ['M', 'N', 'T'] },
  solutionDiagram: { kind: 'geo', points: { M: [0, 9], N: [12, 4], A: [0, 0], B: [12, 0], T: [8.3077, 5.5385], K: [6, 0], H: [0, 4], X: [-4, 0], Y: [17, 0] }, circles: [{ center: 'M', radius: 9 }, { center: 'N', radius: 4 }], segments: [['X', 'Y'], ['M', 'A'], ['N', 'B'], { from: 'M', to: 'N', label: '13' }, { from: 'N', to: 'H', dashed: true, label: '12' }, ['K', 'T'], ['T', 'A'], ['T', 'B']], angles: [{ at: 'H', from: 'M', to: 'N', right: true }, { at: 'A', from: 'M', to: 'B', right: true }, { at: 'B', from: 'N', to: 'A', right: true }, { at: 'T', from: 'A', to: 'B', right: true }], labels: [{ at: 'T', text: 'T', dx: 4, dy: -14 }], hideNames: ['X', 'Y', 'T'], dots: ['M', 'N', 'T'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $AB$.`,
      hints: [String.raw`מהו אורך קטע המרכזים $MN$ כששני מעגלים משיקים מבחוץ?`, String.raw`$MA$ ו-$NB$ מאונכים למשיק $AB$. הורידו מ-$N$ אנך $NH$ לרדיוס $MA$.`, String.raw`במשולש ישר הזווית $MHN$: $MN=13$ ו-$MH=9-4=5$.`],
      check: { kind: 'numeric', answer: 12, verify: 'sqrt((9+4)^2-(9-4)^2)' },
      short: String.raw`$MN=9+4=13$. האנך מ-$N$ ל-$MA$ יוצר מלבן $ABNH$ ומשולש ישר זווית $MHN$ שבו $MH=5$: $AB=NH=\sqrt{13^2-5^2}=12$.`,
      full: [String.raw`כששני מעגלים משיקים, נקודת ההשקה נמצאת על קטע המרכזים. בהשקה מבחוץ: $MN=MT+TN=9+4=13$.`, String.raw`$MA\perp AB$ ו-$NB\perp AB$ (רדיוס מאונך למשיק בנקודת ההשקה), ולכן $MA\parallel NB$.`, String.raw`נוריד מ-$N$ אנך $NH$ ל-$MA$. במרובע $ABNH$ שלוש זוויות ישרות, ולכן הוא מלבן: $AH=NB=4$ ו-$NH=AB$.`, String.raw`$MH=MA-AH=9-4=5$.`, String.raw`משפט פיתגורס במשולש $MHN$: $NH^2=13^2-5^2=144$, ולכן $AB=NH=12$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $\angle ATB=90^\circ$.`,
      hints: [String.raw`מהנקודה $K$ יוצאים שני משיקים לכל אחד מהמעגלים. אילו קטעים שווים?`, String.raw`$KA=KT$ וגם $KB=KT$. סמנו את זוויות הבסיס במשולשים שווי השוקיים $AKT$ ו-$BKT$ ב-$\alpha$ וב-$\beta$.`, String.raw`כתבו את סכום הזוויות במשולש $ATB$ בעזרת $\alpha$ ו-$\beta$.`],
      check: { kind: 'self' },
      short: String.raw`$KA=KT=KB$ (שני משיקים מנקודה). עם זוויות בסיס $\alpha$ ו-$\beta$ במשולשים $AKT$, $BKT$: $2\alpha+2\beta=180^\circ$, ולכן $\angle ATB=\alpha+\beta=90^\circ$.`,
      full: [String.raw`$KA$ ו-$KT$ הם שני משיקים למעגל שמרכזו $M$ היוצאים מהנקודה $K$, ולכן $KA=KT$.`, String.raw`$KB$ ו-$KT$ הם שני משיקים למעגל שמרכזו $N$ היוצאים מ-$K$, ולכן $KB=KT$.`, String.raw`המשולש $AKT$ שווה שוקיים: נסמן $\angle KAT=\angle KTA=\alpha$. המשולש $BKT$ שווה שוקיים: נסמן $\angle KBT=\angle KTB=\beta$.`, String.raw`$K$ נמצאת על הקטע $AB$, ולכן $\angle ATB=\angle KTA+\angle KTB=\alpha+\beta$.`, String.raw`סכום הזוויות במשולש $ATB$: $\alpha+(\alpha+\beta)+\beta=180^\circ$, כלומר $2\alpha+2\beta=180^\circ$.`, String.raw`לכן $\angle ATB=\alpha+\beta=90^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הקטע $KT$.`,
      hints: [String.raw`היעזרו בשוויונות שמצאתם בסעיף ב.`, String.raw`$KA=KT=KB$, ולכן $K$ היא אמצע $AB$.`],
      check: { kind: 'numeric', answer: 6, verify: 'sqrt((9+4)^2-(9-4)^2)/2' },
      short: String.raw`$KA=KT=KB$, ולכן $KT=\dfrac{AB}{2}=6$.`,
      full: [String.raw`בסעיף ב הוכחנו: $KA=KT$ ו-$KB=KT$.`, String.raw`לכן $KA=KB$, כלומר $K$ היא אמצע הקטע $AB$: $KA=\dfrac{12}{2}=6$.`, String.raw`$KT=KA=6$. (זה מתאים למשפט: במשולש ישר זווית התיכון ליתר שווה למחצית היתר.)`],
    },
  ],
};

const e9: Exercise = {
  id: 'gca-9',
  level: 3,
  topicId: T,
  subtopicIds: [CT, CA, SIM, TQ],
  intro: String.raw`המשולש $ABC$ חסום במעגל שמרכזו $O$. המשיק למעגל בנקודה $A$ מקביל למיתר $BC$. המשיק למעגל בנקודה $B$ חותך את המשיק בנקודה $A$ בנקודה $K$, ו-$E$ נקודה על המשיק בנקודה $A$, מעברה האחר של $A$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [0, 13], B: [-12, -5], C: [12, -5], K: [-19.5, 13], E: [10, 13], M: [0, -5] }, circles: [{ center: 'O', radius: 13 }], segments: [['K', 'E'], ['K', 'B'], ['A', 'B'], ['A', 'C'], ['B', 'C'], ['A', 'M']], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $AB=AC$.`,
      hints: [String.raw`$\angle KAB$ היא זווית בין משיק למיתר. לאיזו זווית היקפית היא שווה?`, String.raw`$\angle KAB=\angle ACB$ (זווית בין משיק למיתר), ו-$\angle KAB=\angle ABC$ (זוויות מתחלפות בין ישרים מקבילים).`],
      check: { kind: 'self' },
      short: String.raw`$\angle KAB=\angle ACB$ (זווית בין משיק למיתר) ו-$\angle KAB=\angle ABC$ (מתחלפות, $KE\parallel BC$), ולכן $\angle ABC=\angle ACB$ ו-$AB=AC$.`,
      full: [String.raw`$\angle KAB$ היא זווית בין המשיק $KA$ למיתר $AB$, ולכן היא שווה לזווית ההיקפית הנשענת על $AB$ מצידו האחר: $\angle KAB=\angle ACB$.`, String.raw`$KE\parallel BC$ (נתון), ו-$AB$ חותך את שני הישרים. $\angle KAB$ ו-$\angle ABC$ הן זוויות מתחלפות, ולכן $\angle KAB=\angle ABC$.`, String.raw`מכאן $\angle ABC=\angle ACB$.`, String.raw`במשולש, מול זוויות שוות מונחות צלעות שוות, ולכן $AB=AC$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הישר $AO$ חותך את המיתר $BC$ בנקודה $M$. הוכיחו כי $AM\perp BC$ וכי $BM=MC$.`,
      hints: [String.raw`מה הזווית בין הרדיוס $OA$ למשיק $KE$?`, String.raw`ישר המאונך לאחד משני ישרים מקבילים מאונך גם לאחר. אחר כך היעזרו במשפט על אנך מהמרכז למיתר.`],
      check: { kind: 'self' },
      short: String.raw`$OA\perp KE$ (רדיוס מאונך למשיק) ו-$KE\parallel BC$, ולכן $AM\perp BC$. $OM$ אנך מהמרכז למיתר $BC$, ולכן הוא חוצה אותו.`,
      full: [String.raw`$OA\perp KE$, כי המשיק מאונך לרדיוס בנקודת ההשקה.`, String.raw`$KE\parallel BC$ (נתון). ישר המאונך לאחד משני ישרים מקבילים מאונך גם לאחר, ולכן הישר $AO$ מאונך ל-$BC$: $AM\perp BC$.`, String.raw`הנקודה $O$ נמצאת על הישר $AM$, ולכן $OM$ הוא אנך ממרכז המעגל למיתר $BC$.`, String.raw`אנך ממרכז המעגל למיתר חוצה את המיתר, ולכן $BM=MC$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון: רדיוס המעגל $13$, $BC=24$, והמרכז $O$ נמצא בתוך המשולש $ABC$. חשבו את אורך הקטע $AM$.`,
      hints: [String.raw`$AM=AO+OM$. את $OM$ אפשר למצוא במשולש $OMB$.`, String.raw`$BM=12$ ו-$OB=13$, ולכן $OM=\sqrt{13^2-12^2}$.`],
      check: { kind: 'numeric', answer: 18, verify: '13+sqrt(13^2-(24/2)^2)' },
      short: String.raw`$BM=12$, $OM=\sqrt{13^2-12^2}=5$, ולכן $AM=AO+OM=13+5=18$.`,
      full: [String.raw`לפי סעיף ב: $BM=\dfrac{24}{2}=12$ ו-$\angle OMB=90^\circ$.`, String.raw`$OB=13$ (רדיוס). משפט פיתגורס במשולש $OMB$: $OM=\sqrt{13^2-12^2}=5$.`, String.raw`המרכז $O$ נמצא בתוך המשולש, ולכן $O$ נמצאת בין $A$ ל-$M$: $AM=AO+OM=13+5=18$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את אורך הצלע $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`המשולש $AMB$ ישר זווית.`, String.raw`$AB^2=AM^2+BM^2=18^2+12^2$.`],
      check: { kind: 'numeric', answer: 21.63330765, tol: 0.01, verify: 'sqrt((13+sqrt(13^2-(24/2)^2))^2+(24/2)^2)' },
      short: String.raw`במשולש ישר הזווית $AMB$: $AB=\sqrt{18^2+12^2}=\sqrt{468}\approx 21.63$.`,
      full: [String.raw`לפי סעיף ב $\angle AMB=90^\circ$.`, String.raw`משפט פיתגורס במשולש $AMB$: $AB^2=AM^2+BM^2=18^2+12^2=468$.`, String.raw`$AB=\sqrt{468}=6\sqrt{13}\approx 21.63$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את אורך הקטע $KA$.`,
      hints: [String.raw`מה ידוע על $KA$ ו-$KB$? ומהן זוויות הבסיס במשולש $KAB$?`, String.raw`המשולשים $KAB$ ו-$ABC$ שניהם שווי שוקיים, עם אותן זוויות בסיס. הוכיחו שהם דומים.`, String.raw`מהדמיון: $\dfrac{KA}{AB}=\dfrac{AB}{BC}$.`],
      check: { kind: 'numeric', answer: 19.5, verify: '((13+sqrt(13^2-(24/2)^2))^2+(24/2)^2)/24' },
      short: String.raw`$\triangle KAB\sim\triangle ABC$ (ז.ז.: זוויות הבסיס בשניהם שוות ל-$\angle ACB$), ולכן $KA=\dfrac{AB^2}{BC}=\dfrac{468}{24}=19.5$.`,
      full: [String.raw`$KA=KB$ (שני משיקים למעגל היוצאים מאותה נקודה), ולכן במשולש $KAB$: $\angle KAB=\angle KBA$.`, String.raw`בסעיף א ראינו: $\angle KAB=\angle ACB$ וגם $\angle ABC=\angle ACB$. לכן $\angle KAB=\angle ABC$ ו-$\angle KBA=\angle ACB$.`, String.raw`מכאן $\triangle KAB\sim\triangle ABC$ לפי ז.ז. (הקודקודים המתאימים: $K\leftrightarrow A$, $A\leftrightarrow B$, $B\leftrightarrow C$).`, String.raw`יחס הצלעות המתאימות: $\dfrac{KA}{AB}=\dfrac{AB}{BC}$, כלומר $KA=\dfrac{AB^2}{BC}$.`, String.raw`$KA=\dfrac{468}{24}=19.5$.`],
    },
  ],
};

const e10: Exercise = {
  id: 'gca-10',
  level: 3,
  topicId: T,
  subtopicIds: [CA, PC, TQ],
  intro: String.raw`$AB$ הוא קוטר במעגל שמרכזו $O$, ו-$C$ נקודה על המעגל. חוצה הזווית $\angle ACB$ חותך את המעגל בנקודה $D$. מהנקודה $D$ מורידים אנך $DE$ להמשך הצלע $CA$ ($E$ על המשך $CA$ מעבר ל-$A$) ואנך $DF$ לצלע $CB$ ($F$ על הקטע $CB$), ראו שרטוט. נתון: $AC=6$, $BC=8$.`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-5, 0], B: [5, 0], C: [-1.4, 4.8], D: [0, -5], E: [-5.6, -0.8], F: [4.2, 0.6] }, circles: [{ center: 'O', radius: 5 }], segments: [['A', 'B'], { from: 'C', to: 'A', label: '6' }, { from: 'C', to: 'B', label: '8' }, ['A', 'E'], ['C', 'D'], ['D', 'E'], ['D', 'F'], ['A', 'D'], ['B', 'D']], angles: [{ at: 'E', from: 'D', to: 'A', right: true }, { at: 'F', from: 'D', to: 'B', right: true }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $AD=BD$.`,
      hints: [String.raw`$\angle ACD$ ו-$\angle BCD$ הן זוויות היקפיות שוות. על אילו קשתות הן נשענות?`, String.raw`זוויות היקפיות שוות נשענות על קשתות שוות, ולקשתות שוות מתאימים מיתרים שווים.`],
      check: { kind: 'self' },
      short: String.raw`$\angle ACD=\angle BCD$ (חוצה זווית): זוויות היקפיות שוות נשענות על קשתות שוות $AD$ ו-$BD$, ולקשתות שוות מיתרים שווים, ולכן $AD=BD$.`,
      full: [String.raw`$CD$ חוצה את $\angle ACB$, ולכן $\angle ACD=\angle BCD$.`, String.raw`$\angle ACD$ היא זווית היקפית הנשענת על הקשת $AD$, ו-$\angle BCD$ היא זווית היקפית הנשענת על הקשת $BD$.`, String.raw`במעגל, זוויות היקפיות שוות נשענות על קשתות שוות, ולכן הקשתות $AD$ ו-$BD$ שוות.`, String.raw`במעגל, לקשתות שוות מתאימים מיתרים שווים, ולכן $AD=BD$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את גודל הזווית $\angle ABD$ (במעלות).`,
      hints: [String.raw`$\angle ADB$ נשענת על הקוטר $AB$.`, String.raw`המשולש $ADB$ ישר זווית ושווה שוקיים.`],
      check: { kind: 'numeric', answer: 45, verify: '(180-90)/2' },
      short: String.raw`$\angle ADB=90^\circ$ (נשענת על קוטר) ו-$AD=BD$, ולכן $\angle ABD=\dfrac{180^\circ-90^\circ}{2}=45^\circ$.`,
      full: [String.raw`$\angle ADB$ היא זווית היקפית הנשענת על הקוטר $AB$, ולכן $\angle ADB=90^\circ$.`, String.raw`לפי סעיף א $AD=BD$, ולכן המשולש $ADB$ שווה שוקיים וזוויות הבסיס שלו שוות: $\angle ABD=\angle BAD$.`, String.raw`$\angle ABD=\dfrac{180^\circ-90^\circ}{2}=45^\circ$.`, String.raw`דרך אחרת: $\angle ACB=90^\circ$ (נשענת על קוטר), ולכן $\angle ACD=45^\circ$; $\angle ABD=\angle ACD$ כי שתיהן היקפיות הנשענות על הקשת $AD$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך המיתר $AD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו קודם את הקוטר $AB$ מהמשולש $ACB$.`, String.raw`$\angle ACB=90^\circ$, ולכן $AB=\sqrt{6^2+8^2}=10$. במשולש $ADB$: $AD^2+BD^2=AB^2$ ו-$AD=BD$.`],
      check: { kind: 'numeric', answer: 7.071067812, tol: 0.01, verify: 'sqrt((6^2+8^2)/2)' },
      short: String.raw`$AB=\sqrt{6^2+8^2}=10$. במשולש ישר הזווית ושווה השוקיים $ADB$: $2AD^2=100$, ולכן $AD=\sqrt{50}=5\sqrt2\approx 7.07$.`,
      full: [String.raw`$\angle ACB=90^\circ$ (היקפית הנשענת על קוטר). משפט פיתגורס במשולש $ACB$: $AB=\sqrt{6^2+8^2}=10$.`, String.raw`במשולש $ADB$: $\angle ADB=90^\circ$ ו-$AD=BD$, ולכן $AD^2+AD^2=10^2$.`, String.raw`$AD^2=50\ \Rightarrow\ AD=5\sqrt2\approx 7.07$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו כי $\triangle DEA\cong\triangle DFB$.`,
      hints: [String.raw`הוכיחו קודם ש-$DE=DF$, בעזרת חפיפת המשולשים $CED$ ו-$CFD$.`, String.raw`במשולשים $DEA$ ו-$DFB$: $DE=DF$, $DA=DB$, וזווית ישרה מול הצלע הגדולה (היתר).`],
      check: { kind: 'self' },
      short: String.raw`$\triangle CED\cong\triangle CFD$ (ז.ז.צ.), לכן $DE=DF$. יחד עם $DA=DB$ ועם הזוויות הישרות שמול היתרים: $\triangle DEA\cong\triangle DFB$ (משפט החפיפה הרביעי).`,
      full: [String.raw`במשולשים $CED$ ו-$CFD$: $\angle ECD=\angle FCD$ ($CD$ חוצה זווית), $\angle CED=\angle CFD=90^\circ$ (נתון), ו-$CD$ צלע משותפת. לכן $\triangle CED\cong\triangle CFD$ לפי ז.ז.צ.`, String.raw`מהחפיפה: $DE=DF$ (וגם $CE=CF$).`, String.raw`במשולשים $DEA$ ו-$DFB$: $DE=DF$, $DA=DB$ (סעיף א), ו-$\angle DEA=\angle DFB=90^\circ$.`, String.raw`הזווית הישרה נמצאת מול היתר ($DA$ ו-$DB$), שהוא הצלע הגדולה במשולש ישר זווית. לכן $\triangle DEA\cong\triangle DFB$ לפי משפט החפיפה הרביעי (שתי צלעות והזווית שמול הצלע הגדולה מביניהן).`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את אורך המיתר $CD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מהחפיפה בסעיף ד: $AE=BF$. סמנו $AE=BF=x$ ובטאו את $CE$ ואת $CF$.`, String.raw`$CE=6+x$ ו-$CF=8-x$, ו-$CE=CF$ (מחפיפת המשולשים $CED$ ו-$CFD$).`, String.raw`במשולש $CED$: $\angle CED=90^\circ$ ו-$\angle ECD=45^\circ$.`],
      check: { kind: 'numeric', answer: 9.899494937, tol: 0.01, verify: 'sqrt(2)*(6+8)/2' },
      short: String.raw`$AE=BF=x$ ו-$CE=CF$: $6+x=8-x$, לכן $x=1$ ו-$CE=7$. המשולש $CED$ ישר זווית עם זווית $45^\circ$, ולכן $CD=7\sqrt2\approx 9.90$.`,
      full: [String.raw`מהחפיפה $\triangle DEA\cong\triangle DFB$: $AE=BF$. נסמן $AE=BF=x$.`, String.raw`$E$ על המשך $CA$ מעבר ל-$A$, ולכן $CE=CA+AE=6+x$. $F$ על הקטע $CB$, ולכן $CF=CB-BF=8-x$.`, String.raw`מהחפיפה $\triangle CED\cong\triangle CFD$ (סעיף ד): $CE=CF$, כלומר $6+x=8-x$, ולכן $x=1$ ו-$CE=7$.`, String.raw`$\angle ACB=90^\circ$ ו-$CD$ חוצה אותה, ולכן $\angle ECD=45^\circ$. במשולש $CED$ גם $\angle CED=90^\circ$, ולכן $\angle CDE=45^\circ$ והמשולש שווה שוקיים: $DE=CE=7$.`, String.raw`משפט פיתגורס: $CD=\sqrt{7^2+7^2}=7\sqrt2\approx 9.90$.`],
    },
  ],
};

const e11: Exercise = {
  id: 'gca-11',
  level: 3,
  topicId: T,
  subtopicIds: [CT, CA, PC, TQ],
  intro: String.raw`שני מעגלים, שמרכזיהם $M$ ו-$N$ ורדיוסיהם $15$ ו-$13$ בהתאמה, נחתכים בנקודות $A$ ו-$B$. המרכזים נמצאים משני צידי המיתר המשותף $AB$, וקטע המרכזים $MN$ חותך את $AB$ בנקודה $E$. דרך $A$ עובר ישר המקביל ל-$MN$; הוא חותך את המעגל שמרכזו $M$ בנקודה נוספת $C$, ואת המעגל שמרכזו $N$ בנקודה נוספת $D$ (ראו שרטוט). נתון: $AB=24$.`,
  diagram: { kind: 'geo', points: { M: [-9, 0], N: [5, 0], A: [0, 12], B: [0, -12], E: [0, 0], C: [-18, 12], D: [10, 12] }, circles: [{ center: 'M', radius: 15 }, { center: 'N', radius: 13 }], segments: [['M', 'N'], ['A', 'B'], ['C', 'D']], labels: [{ at: 'E', text: 'E', dx: 12, dy: 14 }], hideNames: ['E'], dots: ['M', 'N'] },
  solutionDiagram: { kind: 'geo', points: { M: [-9, 0], N: [5, 0], A: [0, 12], B: [0, -12], E: [0, 0], C: [-18, 12], D: [10, 12] }, circles: [{ center: 'M', radius: 15 }, { center: 'N', radius: 13 }], segments: [['M', 'N'], { from: 'A', to: 'B', label: '24' }, ['C', 'D'], { from: 'C', to: 'B', accent: true }, { from: 'D', to: 'B', accent: true }, ['M', 'A'], ['N', 'A']], angles: [{ at: 'E', from: 'N', to: 'A', right: true }, { at: 'A', from: 'C', to: 'B', right: true }], labels: [{ at: 'E', text: 'E', dx: 12, dy: 14 }], hideNames: ['E'], dots: ['M', 'N'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $MN\perp AB$ וכי $AE=EB$.`,
      hints: [String.raw`חברו את המרכזים עם $A$ ועם $B$, והוכיחו ש-$\triangle MAN\cong\triangle MBN$.`, String.raw`מהחפיפה $\angle AMN=\angle BMN$, כלומר $ME$ חוצה את זווית הראש במשולש שווה השוקיים $AMB$.`],
      check: { kind: 'self' },
      short: String.raw`$\triangle MAN\cong\triangle MBN$ (צ.צ.צ.), ולכן $ME$ חוצה את זווית הראש במשולש שווה השוקיים $AMB$, ומכאן שהוא גם גובה וגם תיכון: $MN\perp AB$, $AE=EB$.`,
      full: [String.raw`$MA=MB$ (רדיוסים במעגל שמרכזו $M$), $NA=NB$ (רדיוסים במעגל שמרכזו $N$), ו-$MN$ צלע משותפת. לכן $\triangle MAN\cong\triangle MBN$ לפי צ.צ.צ.`, String.raw`מהחפיפה: $\angle AMN=\angle BMN$, כלומר $ME$ חוצה את הזווית $\angle AMB$.`, String.raw`המשולש $AMB$ שווה שוקיים ($MA=MB$), ו-$ME$ חוצה את זווית הראש שלו. במשולש שווה שוקיים חוצה זווית הראש הוא גם גובה וגם תיכון לבסיס.`, String.raw`לכן $ME\perp AB$, כלומר $MN\perp AB$, וגם $AE=EB$. (זהו המשפט: קטע המרכזים של שני מעגלים נחתכים חוצה את המיתר המשותף ומאונך לו.)`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך קטע המרכזים $MN$.`,
      hints: [String.raw`$AE=12$. חשבו את $ME$ ואת $NE$ בשני משולשים ישרי זווית.`, String.raw`$ME=\sqrt{15^2-12^2}$, $NE=\sqrt{13^2-12^2}$, והמרכזים משני צידי $AB$.`],
      check: { kind: 'numeric', answer: 14, verify: 'sqrt(15^2-(24/2)^2)+sqrt(13^2-(24/2)^2)' },
      short: String.raw`$AE=12$: $ME=\sqrt{15^2-12^2}=9$, $NE=\sqrt{13^2-12^2}=5$, ולכן $MN=9+5=14$.`,
      full: [String.raw`לפי סעיף א: $AE=\dfrac{24}{2}=12$ ו-$\angle AEM=\angle AEN=90^\circ$.`, String.raw`במשולש $AEM$: $MA=15$, ולכן $ME=\sqrt{15^2-12^2}=\sqrt{81}=9$.`, String.raw`במשולש $AEN$: $NA=13$, ולכן $NE=\sqrt{13^2-12^2}=\sqrt{25}=5$.`, String.raw`המרכזים נמצאים משני צידי $AB$, ולכן $E$ בין $M$ ל-$N$: $MN=ME+EN=9+5=14$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי $BC$ הוא קוטר במעגל שמרכזו $M$.`,
      hints: [String.raw`מהי הזווית $\angle CAB$? היעזרו בכך ש-$CD\parallel MN$ ו-$MN\perp AB$.`, String.raw`$\angle CAB=90^\circ$ היא זווית היקפית במעגל שמרכזו $M$. על איזה מיתר נשענת זווית היקפית ישרה?`],
      check: { kind: 'self' },
      short: String.raw`$CD\parallel MN$ ו-$MN\perp AB$, ולכן $\angle CAB=90^\circ$. זווית היקפית ישרה נשענת על קוטר, ולכן $BC$ קוטר.`,
      full: [String.raw`$MN\perp AB$ (סעיף א) ו-$CD\parallel MN$ (נתון). ישר המאונך לאחד משני ישרים מקבילים מאונך גם לאחר, ולכן $AB\perp CD$, כלומר $\angle CAB=90^\circ$.`, String.raw`הנקודות $A$, $B$, $C$ נמצאות על המעגל שמרכזו $M$, ולכן $\angle CAB$ היא זווית היקפית במעגל זה, הנשענת על המיתר $BC$.`, String.raw`משפט: זווית היקפית בת $90^\circ$ נשענת על קוטר. לכן $BC$ הוא קוטר במעגל שמרכזו $M$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את אורך הקטע $CD$.`,
      hints: [String.raw`לפי סעיף ג $BC=30$. חשבו את $AC$ במשולש ישר הזווית $CAB$.`, String.raw`באותה דרך $BD$ הוא קוטר במעגל שמרכזו $N$, ולכן $BD=26$. הנקודה $A$ נמצאת בין $C$ ל-$D$.`],
      check: { kind: 'numeric', answer: 28, verify: 'sqrt((2*15)^2-24^2)+sqrt((2*13)^2-24^2)' },
      short: String.raw`$BC=30$ ו-$BD=26$ קטרים: $AC=\sqrt{30^2-24^2}=18$, $AD=\sqrt{26^2-24^2}=10$, ולכן $CD=28$.`,
      full: [String.raw`$BC$ קוטר במעגל שמרכזו $M$, ולכן $BC=2\cdot 15=30$. במשולש ישר הזווית $CAB$: $AC=\sqrt{30^2-24^2}=\sqrt{324}=18$.`, String.raw`באותו אופן $\angle DAB=90^\circ$ היא זווית היקפית במעגל שמרכזו $N$, ולכן $BD$ קוטר בו: $BD=2\cdot 13=26$.`, String.raw`במשולש ישר הזווית $DAB$: $AD=\sqrt{26^2-24^2}=\sqrt{100}=10$.`, String.raw`המרכזים משני צידי $AB$, ולכן $C$ ו-$D$ משני צידי $A$: $CD=CA+AD=18+10=28$.`, String.raw`שימו לב: $CD=2\cdot MN$. זה לא מקרה: $MN$ הוא קטע אמצעים במשולש $CBD$ ($M$ אמצע $BC$ ו-$N$ אמצע $BD$).`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המשולש $BCD$.`,
      hints: [String.raw`איזה קטע הוא הגובה לצלע $CD$ במשולש $BCD$?`, String.raw`$AB\perp CD$, ולכן $S=\dfrac{CD\cdot AB}{2}$.`],
      check: { kind: 'numeric', answer: 336, verify: '(sqrt((2*15)^2-24^2)+sqrt((2*13)^2-24^2))*24/2' },
      short: String.raw`$BA$ הוא הגובה ל-$CD$: $S=\dfrac{CD\cdot AB}{2}=\dfrac{28\cdot 24}{2}=336$.`,
      full: [String.raw`$AB\perp CD$ (סעיף ג), ולכן $BA$ הוא הגובה לצלע $CD$ במשולש $BCD$.`, String.raw`$S_{BCD}=\dfrac{CD\cdot AB}{2}=\dfrac{28\cdot 24}{2}=336$.`],
    },
  ],
};

const e12: Exercise = {
  id: 'gca-12',
  level: 3,
  topicId: T,
  subtopicIds: [CT, CA, SIM],
  intro: String.raw`מעגל קטן, שמרכזו $M$ ורדיוסו $6$, משיק מבפנים בנקודה $T$ למעגל גדול, שמרכזו $O$ ורדיוסו $10$. $AB$ הוא מיתר במעגל הגדול. המיתרים $TA$ ו-$TB$ של המעגל הגדול חותכים את המעגל הקטן בנקודות $C$ ו-$D$ בהתאמה (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { T: [0, 0], O: [10, 0], M: [6, 0], A: [2, 6], B: [18, 6], C: [1.2, 3.6], D: [10.8, 3.6], E: [6, 6] }, circles: [{ center: 'O', radius: 10 }, { center: 'M', radius: 6 }], segments: [['T', 'A'], ['T', 'B'], ['A', 'B'], ['C', 'D'], ['T', 'O'], { from: 'T', to: 'E', dashed: true }], labels: [{ at: 'E', text: 'E', dy: -12 }, { at: 'C', text: 'C', dx: -12, dy: 2 }, { at: 'D', text: 'D', dx: 10, dy: 14 }], hideNames: ['E', 'C', 'D'], dots: ['O', 'M', 'T'] },
  solutionDiagram: { kind: 'geo', points: { T: [0, 0], O: [10, 0], M: [6, 0], A: [2, 6], B: [18, 6], C: [1.2, 3.6], D: [10.8, 3.6], E: [6, 6], X: [0, 8], Y: [0, -4] }, circles: [{ center: 'O', radius: 10 }, { center: 'M', radius: 6 }], segments: [['T', 'A'], ['T', 'B'], ['A', 'B'], ['C', 'D'], ['T', 'O'], { from: 'T', to: 'E', accent: true }, { from: 'X', to: 'Y', dashed: true }, { from: 'M', to: 'C', dashed: true }, { from: 'O', to: 'A', dashed: true }, { from: 'M', to: 'E', dashed: true }], labels: [{ at: 'E', text: 'E', dy: -12 }, { at: 'C', text: 'C', dx: -12, dy: 2 }, { at: 'D', text: 'D', dx: 10, dy: 14 }], hideNames: ['E', 'C', 'D', 'Y'], dots: ['O', 'M', 'T'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו המרחק $OM$ בין מרכזי המעגלים?`,
      hints: [String.raw`כששני מעגלים משיקים, נקודת ההשקה והמרכזים נמצאים על ישר אחד.`, String.raw`בהשקה מבפנים המרכז $M$ נמצא על הרדיוס $OT$, ולכן $OM=OT-MT$.`],
      check: { kind: 'choice', options: [String.raw`$16$`, String.raw`$4$`, String.raw`$8$`, String.raw`$2$`], correct: 1 },
      short: String.raw`בהשקה מבפנים המרכזים ונקודת ההשקה על ישר אחד, ו-$OM=OT-MT=10-6=4$.`,
      full: [String.raw`כששני מעגלים משיקים, נקודת ההשקה נמצאת על הישר העובר דרך המרכזים.`, String.raw`בהשקה מבפנים המרכז $M$ של המעגל הקטן נמצא על הרדיוס $OT$ של המעגל הגדול, ולכן $OT=OM+MT$.`, String.raw`$OM=OT-MT=10-6=4$. (הסכום $16$ הוא המרחק בין המרכזים בהשקה מבחוץ.)`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $CD\parallel AB$.`,
      hints: [String.raw`העבירו את המשיק המשותף לשני המעגלים בנקודה $T$, וסמנו עליו נקודה $X$ מהצד של $A$.`, String.raw`$\angle XTA$ היא זווית בין משיק למיתר בשני המעגלים גם יחד: במעגל הגדול המיתר הוא $TA$, ובקטן המיתר הוא $TC$.`, String.raw`$\angle XTA=\angle TBA$ וגם $\angle XTA=\angle TDC$. אילו זוויות אלה ביחס לישרים $CD$ ו-$AB$?`],
      check: { kind: 'self' },
      short: String.raw`עם המשיק המשותף $TX$: $\angle XTA=\angle TBA$ (במעגל הגדול) ו-$\angle XTA=\angle TDC$ (בקטן). לכן $\angle TDC=\angle TBA$, זוויות מתאימות שוות, ו-$CD\parallel AB$.`,
      full: [String.raw`שני המעגלים משיקים בנקודה $T$, ולכן יש להם משיק משותף בנקודה זו (הישר המאונך לישר המרכזים $TO$ בנקודה $T$). נסמן עליו נקודה $X$ מהצד של $A$.`, String.raw`במעגל הגדול: $\angle XTA$ היא זווית בין המשיק $TX$ למיתר $TA$, ולכן היא שווה לזווית ההיקפית הנשענת על $TA$ מצידו האחר: $\angle XTA=\angle TBA$.`, String.raw`במעגל הקטן: הנקודה $C$ נמצאת על הקטע $TA$, ולכן $\angle XTC$ היא אותה זווית $\angle XTA$. זוהי זווית בין המשיק $TX$ למיתר $TC$, ולכן $\angle XTC=\angle TDC$.`, String.raw`מכאן $\angle TDC=\angle TBA$.`, String.raw`אלה זוויות מתאימות בין הישרים $CD$ ו-$AB$ והחותך $TB$. זוויות מתאימות שוות, ולכן $CD\parallel AB$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את היחס $\dfrac{TC}{TA}$.`,
      hints: [String.raw`חברו את $M$ עם $C$ ואת $O$ עם $A$. אילו משולשים שווי שוקיים נוצרו?`, String.raw`למשולשים שווי השוקיים $MTC$ ו-$OTA$ אותה זווית בסיס בקודקוד $T$, ולכן הם דומים.`, String.raw`$\dfrac{TC}{TA}=\dfrac{TM}{TO}$.`],
      check: { kind: 'numeric', answer: 0.6, verify: '6/10' },
      short: String.raw`המשולשים שווי השוקיים $MTC$ ו-$OTA$ חולקים את זווית הבסיס ב-$T$, ולכן הם דומים (ז.ז.) ו-$\dfrac{TC}{TA}=\dfrac{TM}{TO}=\dfrac{6}{10}=0.6$.`,
      full: [String.raw`$MT=MC=6$ (רדיוסים במעגל הקטן), ולכן במשולש $MTC$: $\angle MCT=\angle MTC$.`, String.raw`$OT=OA=10$ (רדיוסים במעגל הגדול), ולכן במשולש $OTA$: $\angle OAT=\angle OTA$.`, String.raw`הנקודות $T$, $M$, $O$ על ישר אחד, ו-$C$ על הקטע $TA$, ולכן $\angle MTC$ ו-$\angle OTA$ הן אותה זווית.`, String.raw`מכאן $\angle MCT=\angle OAT$, ולכן $\triangle MTC\sim\triangle OTA$ לפי ז.ז.`, String.raw`$\dfrac{TC}{TA}=\dfrac{TM}{TO}=\dfrac{6}{10}=0.6$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון: $AB=16$. חשבו את אורך המיתר $CD$.`,
      hints: [String.raw`לפי סעיף ב $CD\parallel AB$. אילו משולשים דומים נוצרים?`, String.raw`$\triangle TCD\sim\triangle TAB$, ולכן $\dfrac{CD}{AB}=\dfrac{TC}{TA}$.`],
      check: { kind: 'numeric', answer: 9.6, verify: '16*6/10' },
      short: String.raw`$CD\parallel AB$, ולכן $\triangle TCD\sim\triangle TAB$ ו-$CD=0.6\cdot 16=9.6$.`,
      full: [String.raw`$CD\parallel AB$ (סעיף ב), ולכן $\angle TCD=\angle TAB$ ו-$\angle TDC=\angle TBA$ (זוויות מתאימות).`, String.raw`מכאן $\triangle TCD\sim\triangle TAB$ לפי ז.ז.`, String.raw`$\dfrac{CD}{AB}=\dfrac{TC}{TA}=0.6$ (סעיף ג).`, String.raw`$CD=0.6\cdot 16=9.6$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`נתון גם כי המיתר $AB$ משיק למעגל הקטן בנקודה $E$. הוכיחו כי $TE$ חוצה את הזווית $\angle ATB$.`,
      hints: [String.raw`חברו את $M$ עם $E$. מה הזווית בין $ME$ ל-$AB$, ומה הזווית בין $ME$ ל-$CD$?`, String.raw`$ME$ נמצא על אנך ממרכז המעגל הקטן למיתר $CD$. אנך מהמרכז למיתר חוצה גם את הקשת המתאימה למיתר.`, String.raw`הקשתות $CE$ ו-$ED$ שוות. מה אפשר לומר על הזוויות ההיקפיות הנשענות עליהן?`],
      check: { kind: 'self' },
      short: String.raw`$ME\perp AB$ ו-$CD\parallel AB$, לכן $ME\perp CD$ ו-$E$ אמצע הקשת $CD$ במעגל הקטן. על קשתות שוות נשענות זוויות היקפיות שוות: $\angle CTE=\angle ETD$.`,
      full: [String.raw`$ME\perp AB$, כי $AB$ משיק למעגל הקטן ב-$E$ והמשיק מאונך לרדיוס בנקודת ההשקה.`, String.raw`$CD\parallel AB$ (סעיף ב), ולכן הישר $ME$ מאונך גם ל-$CD$.`, String.raw`$CD$ הוא מיתר במעגל הקטן, והישר $ME$ הוא אנך ממרכז המעגל למיתר זה. אנך ממרכז המעגל למיתר חוצה את המיתר ואת הקשת המתאימה לו, ולכן הנקודה $E$, שנמצאת על המעגל הקטן, היא אמצע הקשת $CD$: הקשתות $CE$ ו-$ED$ שוות.`, String.raw`$\angle CTE$ ו-$\angle ETD$ הן זוויות היקפיות במעגל הקטן הנשענות על הקשתות השוות $CE$ ו-$ED$, ולכן $\angle CTE=\angle ETD$.`, String.raw`$C$ על $TA$ ו-$D$ על $TB$, ולכן $\angle ATE=\angle ETB$, כלומר $TE$ חוצה את $\angle ATB$.`],
    },
  ],
};

export const geoCircleAnglesTangents: ExerciseSet = {
  id: 'geo-circle-angles-tangents',
  questionnaire: '35581',
  title: 'זוויות במעגל ומשיקים',
  topicIds: ['euclidean-geometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
