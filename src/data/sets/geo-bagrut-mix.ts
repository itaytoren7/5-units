import type { Exercise, ExerciseSet, Pt } from './types';

/**
 * סט: גאומטריה – סט מסכם (שאלון 35581, שאלה 4 – גאומטריה).
 * 1–2 צעד אחד · 3–6 שניים-שלושה סעיפים · 7–12 שאלות בסגנון בגרות שמשלבות את כלי הפרק.
 * בכל השרטוטים הקואורדינטות מחושבות מהנתונים: זוויות ישרות ישרות באמת והאורכים ביחס נכון.
 */

const T = 'euclidean-geometry';
const PC = 'geo-polygons-congruence';
const TQ = 'geo-triangles-quadrilaterals';
const TH = 'geo-thales-midline';
const SIM = 'geo-bisector-similarity';
const AR = 'geo-similar-altitudes-areas';
const RP = 'geo-right-triangle-proportions';
const CA = 'geo-circle-angles';
const CT = 'geo-circle-tangents';
const CQ = 'geo-cyclic-quadrilaterals';
const CP = 'geo-circle-proportions';
const LOC = 'geo-loci';

const r4 = (x: number): number => Math.round(x * 10000) / 10000;
const rad = (deg: number): number => (deg * Math.PI) / 180;

/* ---------- 1 ---------- */

const e1Points: Record<string, Pt> = {
  A: [0, -5],
  B: [r4(5 * Math.cos(rad(2))), r4(5 * Math.sin(rad(2)))],
  C: [r4(5 * Math.cos(rad(136))), r4(5 * Math.sin(rad(136)))],
  T: [6.5, -5],
  S: [-5, -5],
};

const e1: Exercise = {
  id: 'gbx-1',
  level: 1,
  topicId: T,
  subtopicIds: [CT, CA],
  intro: String.raw`המשולש $ABC$ חסום במעגל, ו-$CA=CB$. הישר $AT$ משיק למעגל בנקודה $A$ (ראו שרטוט). נתון: $\angle TAB=46^\circ$.`,
  diagram: {
    kind: 'geo',
    points: e1Points,
    circles: [{ center: [0, 0], radius: 5 }],
    polygons: [['A', 'B', 'C']],
    segments: [['S', 'T']],
    angles: [{ at: 'A', from: 'T', to: 'B', label: '46°' }],
    hideNames: ['S'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גודל הזווית $\angle ABC$ (במעלות).`,
      hints: [String.raw`הזווית $TAB$ היא זווית בין משיק למיתר. לאיזו זווית היקפית היא שווה?`, String.raw`$\angle ACB=\angle TAB$. עכשיו השתמשו בכך שהמשולש $ABC$ שווה שוקיים.`],
      check: { kind: 'numeric', answer: 67, verify: '(180-46)/2' },
      short: String.raw`$\angle ACB=\angle TAB=46^\circ$ (זווית בין משיק למיתר), ובמשולש שווה השוקיים: $\angle ABC=\dfrac{180^\circ-46^\circ}{2}=67^\circ$.`,
      full: [String.raw`זווית בין משיק למיתר שווה לזווית ההיקפית הנשענת על המיתר מצידו האחר, ולכן $\angle ACB=\angle TAB=46^\circ$.`, String.raw`נתון $CA=CB$, ולכן המשולש $ABC$ שווה שוקיים וזוויות הבסיס שלו שוות: $\angle ABC=\angle BAC$.`, String.raw`סכום הזוויות במשולש $180^\circ$: $\angle ABC=\dfrac{180^\circ-46^\circ}{2}=67^\circ$.`],
    },
  ],
};

/* ---------- 2 ---------- */

const e2Points: Record<string, Pt> = {
  P: [0, 0],
  A: [-4, 0],
  B: [5, 0],
  D: [r4(6 * Math.cos(rad(70))), r4(6 * Math.sin(rad(70)))],
  C: [r4((-10 / 3) * Math.cos(rad(70))), r4((-10 / 3) * Math.sin(rad(70)))],
};
// Circle through A, B, D: the center is on x = 0.5.
const e2k = (() => {
  const [dx, dy] = e2Points.D;
  return ((dx - 0.5) ** 2 + dy ** 2 - 20.25) / (2 * dy);
})();

const e2: Exercise = {
  id: 'gbx-2',
  level: 1,
  topicId: T,
  subtopicIds: [CQ, AR, CA],
  intro: String.raw`המיתרים $AB$ ו-$CD$ נחתכים בנקודה $P$ שבתוך המעגל (ראו שרטוט). נתון: $AP=4$, $PD=6$, ושטח המשולש $APC$ הוא $8$.`,
  diagram: {
    kind: 'geo',
    points: e2Points,
    circles: [{ center: [0.5, r4(e2k)], radius: r4(Math.sqrt(20.25 + e2k * e2k)) }],
    segments: [{ from: 'A', to: 'P', label: '4' }, ['P', 'B'], ['C', 'P'], { from: 'P', to: 'D', label: '6' }, ['A', 'C'], ['D', 'B']],
    dots: ['P'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו שטח המשולש $DPB$?`,
      hints: [String.raw`חפשו במשולשים $APC$ ו-$DPB$ שתי זוויות שוות: זוויות קודקודיות וזוויות היקפיות הנשענות על אותה קשת.`, String.raw`$\triangle APC\sim\triangle DPB$, ויחס הדמיון הוא $\dfrac{AP}{DP}$. מה היחס בין שטחי משולשים דומים?`],
      check: { kind: 'choice', options: [String.raw`$12$`, String.raw`$27$`, String.raw`$18$`, String.raw`$\dfrac{32}{9}$`], correct: 2 },
      short: String.raw`$\triangle APC\sim\triangle DPB$ (ז.ז.) ביחס $\dfrac{4}{6}=\dfrac{2}{3}$, ולכן יחס השטחים $\dfrac{4}{9}$ ו-$S_{DPB}=8\cdot\dfrac{9}{4}=18$.`,
      full: [String.raw`$\angle CAB=\angle CDB$ (זוויות היקפיות הנשענות על אותה קשת $CB$), כלומר $\angle CAP=\angle BDP$.`, String.raw`$\angle APC=\angle DPB$ (זוויות קודקודיות).`, String.raw`לכן $\triangle APC\sim\triangle DPB$ לפי משפט הדמיון ז.ז. הצלעות $AP$ ו-$DP$ מתאימות (שתיהן מול הזוויות השוות $\angle ACP=\angle DBP$), ויחס הדמיון הוא $\dfrac{AP}{DP}=\dfrac{4}{6}=\dfrac{2}{3}$.`, String.raw`יחס השטחים של משולשים דומים שווה לריבוע יחס הדמיון: $\dfrac{S_{APC}}{S_{DPB}}=\dfrac{4}{9}$.`, String.raw`$S_{DPB}=8\cdot\dfrac{9}{4}=18$. (התשובה $12$ מתקבלת אם שוכחים להעלות את היחס בריבוע.)`],
    },
  ],
};

/* ---------- 3 ---------- */

const e3Points: Record<string, Pt> = {
  A: [0, 0],
  B: [6, 0],
  D: [6, r4(Math.sqrt(45))],
  C: [r4((4 / 9) * 6), r4((4 / 9) * Math.sqrt(45))],
};

const e3: Exercise = {
  id: 'gbx-3',
  level: 2,
  topicId: T,
  subtopicIds: [CA, CT, RP],
  intro: String.raw`$AB$ הוא קוטר במעגל. הישר $BD$ משיק למעגל בנקודה $B$. הקטע $AD$ חותך את המעגל בנקודה $C$ (ראו שרטוט). נתון: $AC=4$, $CD=5$.`,
  diagram: {
    kind: 'geo',
    points: e3Points,
    circles: [{ center: [3, 0], radius: 3 }],
    segments: [['A', 'B'], ['B', 'D'], { from: 'A', to: 'C', label: '4' }, { from: 'C', to: 'D', label: '5' }, ['B', 'C']],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e3Points,
    circles: [{ center: [3, 0], radius: 3 }],
    segments: [['A', 'B'], ['B', 'D'], ['A', 'D'], { from: 'B', to: 'C', accent: true }],
    angles: [{ at: 'B', from: 'A', to: 'D', right: true }, { at: 'C', from: 'B', to: 'D', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי המשולש $ABD$ ישר זווית, וכי $BC$ הוא הגובה ליתר שלו.`,
      hints: [String.raw`מה ידוע על הזווית בין משיק לרדיוס (או לקוטר) בנקודת ההשקה?`, String.raw`על מה נשענת הזווית ההיקפית $ACB$?`],
      check: { kind: 'self' },
      short: String.raw`$\angle ABD=90^\circ$ (משיק מאונך לקוטר בנקודת ההשקה), ו-$\angle ACB=90^\circ$ (זווית היקפית הנשענת על קוטר), ולכן $BC\perp AD$.`,
      full: [String.raw`המשיק למעגל מאונך לרדיוס (ולכן גם לקוטר) בנקודת ההשקה: $BD\perp AB$, כלומר $\angle ABD=90^\circ$. לכן המשולש $ABD$ ישר זווית, והיתר שלו הוא $AD$.`, String.raw`$\angle ACB=90^\circ$, כי זו זווית היקפית הנשענת על הקוטר $AB$.`, String.raw`הנקודה $C$ נמצאת על $AD$, ולכן $BC\perp AD$: הקטע $BC$ הוא הגובה ליתר $AD$ במשולש $ABD$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את רדיוס המעגל.`,
      hints: [String.raw`$AC$ הוא ההיטל של הניצב $AB$ על היתר $AD$.`, String.raw`$AB^2=AC\cdot AD$, והרדיוס הוא חצי מ-$AB$.`],
      check: { kind: 'numeric', answer: 3, verify: 'sqrt(4*(4+5))/2' },
      short: String.raw`$AB^2=AC\cdot AD=4\cdot 9=36$, לכן $AB=6$ והרדיוס $3$.`,
      full: [String.raw`במשולש ישר הזווית $ABD$ הגובה ליתר הוא $BC$, וההיטל של הניצב $AB$ על היתר הוא $AC$.`, String.raw`ניצב הוא הממוצע ההנדסי של היתר ושל היטלו על היתר: $AB^2=AC\cdot AD=4\cdot(4+5)=36$, ולכן $AB=6$.`, String.raw`$AB$ הוא קוטר, ולכן הרדיוס הוא $\dfrac{6}{2}=3$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך המשיק $BD$ (דייקו ל-2 ספרות אחרי הנקודה).`,
      hints: [String.raw`ההיטל של הניצב $BD$ על היתר הוא $CD$.`, String.raw`$BD^2=DC\cdot DA$. אפשר גם בעזרת משפט פיתגורס במשולש $ABD$.`],
      check: { kind: 'numeric', answer: 6.708203932, verify: 'sqrt(5*(4+5))' },
      short: String.raw`$BD^2=DC\cdot DA=5\cdot 9=45$, ולכן $BD=\sqrt{45}=3\sqrt5\approx 6.71$.`,
      full: [String.raw`ההיטל של הניצב $BD$ על היתר $AD$ הוא $DC=5$, והיתר הוא $AD=9$.`, String.raw`$BD^2=DC\cdot DA=5\cdot 9=45$, ולכן $BD=\sqrt{45}=3\sqrt5\approx 6.71$.`, String.raw`בדיקה במשפט פיתגורס: $AB^2+BD^2=36+45=81=AD^2$. (זה גם משפט המשיק והחותך מהנקודה $D$: $DB^2=DC\cdot DA$.)`],
    },
  ],
};

/* ---------- 4 ---------- */

const e4Points: Record<string, Pt> = { C: [0, 0], A: [0, 6], B: [12, 0], O: [4, 4], M: [0, 4], N: [4, 0] };

const e4: Exercise = {
  id: 'gbx-4',
  level: 2,
  topicId: T,
  subtopicIds: [CT, SIM, LOC, TQ],
  intro: String.raw`במשולש ישר זווית $ABC$ ($\angle ACB=90^\circ$) נתון: $AC=6$, $BC=12$. מעגל שמרכזו $O$ נמצא על היתר $AB$ משיק לניצב $AC$ בנקודה $M$ ולניצב $BC$ בנקודה $N$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e4Points,
    circles: [{ center: 'O', radius: 4 }],
    polygons: [['A', 'B', 'C']],
    segments: [['O', 'M'], ['O', 'N'], { from: 'A', to: 'C', label: '6' }, { from: 'C', to: 'B', label: '12' }],
    angles: [{ at: 'C', from: 'A', to: 'B', right: true }],
    dots: ['O'],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e4Points,
    circles: [{ center: 'O', radius: 4 }],
    polygons: [['A', 'B', 'C']],
    segments: [{ from: 'O', to: 'M', label: '4' }, { from: 'O', to: 'N', label: '4' }, { from: 'C', to: 'O', dashed: true, accent: true }],
    angles: [{ at: 'M', from: 'O', to: 'C', right: true }, { at: 'N', from: 'O', to: 'C', right: true }],
    dots: ['O'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי המרובע $OMCN$ הוא ריבוע.`,
      hints: [String.raw`מה הזווית בין רדיוס למשיק בנקודת ההשקה?`, String.raw`מרובע עם שלוש זוויות ישרות הוא מלבן. מה חסר כדי שיהיה ריבוע?`],
      check: { kind: 'self' },
      short: String.raw`שלוש זוויות ישרות ($M$, $N$, $C$) נותנות מלבן, ו-$OM=ON$ (רדיוסים) הן צלעות סמוכות שוות, ולכן ריבוע.`,
      full: [String.raw`רדיוס מאונך למשיק בנקודת ההשקה: $OM\perp AC$ ו-$ON\perp BC$, כלומר $\angle OMC=\angle ONC=90^\circ$.`, String.raw`נתון $\angle MCN=\angle ACB=90^\circ$. מרובע שיש בו שלוש זוויות ישרות הוא מלבן, ולכן $OMCN$ מלבן.`, String.raw`$OM=ON$ (רדיוסים באותו מעגל). מלבן שבו שתי צלעות סמוכות שוות הוא ריבוע, ולכן $OMCN$ ריבוע.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את רדיוס המעגל.`,
      hints: [String.raw`סמנו את הרדיוס ב-$r$. אז $MC=r$ ו-$AM=6-r$.`, String.raw`$OM\parallel BC$, ולכן $\triangle AMO\sim\triangle ACB$. כתבו את הפרופורציה $\dfrac{AM}{AC}=\dfrac{MO}{CB}$.`],
      check: { kind: 'numeric', answer: 4, verify: '6*12/(6+12)' },
      short: String.raw`$\triangle AMO\sim\triangle ACB$: $\dfrac{6-r}{6}=\dfrac{r}{12}$, ולכן $r=4$.`,
      full: [String.raw`נסמן את הרדיוס ב-$r$. מסעיף א, $OMCN$ ריבוע, ולכן $MC=OM=r$ ו-$AM=6-r$.`, String.raw`$OM\perp AC$ וגם $BC\perp AC$, ולכן $OM\parallel BC$. מכאן $\angle AMO=\angle ACB=90^\circ$, והזווית $A$ משותפת, ולכן $\triangle AMO\sim\triangle ACB$ (ז.ז.).`, String.raw`$\dfrac{AM}{AC}=\dfrac{MO}{CB}$, כלומר $\dfrac{6-r}{6}=\dfrac{r}{12}$.`, String.raw`$12(6-r)=6r\ \Rightarrow\ 72=18r\ \Rightarrow\ r=4$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו היחס $\dfrac{AO}{OB}$?`,
      hints: [String.raw`הנקודה $O$ נמצאת במרחקים שווים משני שוקי הזווית $C$. על איזה ישר היא נמצאת?`, String.raw`$CO$ הוא חוצה הזווית $ACB$. השתמשו במשפט חוצה הזווית במשולש $ABC$.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{1}{4}$`, String.raw`$\dfrac{2}{3}$`, String.raw`$2$`], correct: 0 },
      short: String.raw`$O$ במרחקים שווים משוקי הזווית $C$, לכן $CO$ חוצה זווית, ולפי משפט חוצה הזווית $\dfrac{AO}{OB}=\dfrac{AC}{CB}=\dfrac{6}{12}=\dfrac{1}{2}$.`,
      full: [String.raw`$OM=ON$, ואלה המרחקים של $O$ מהישרים $CA$ ו-$CB$. נקודה שנמצאת במרחקים שווים משני שוקי זווית נמצאת על חוצה הזווית, ולכן $CO$ חוצה את $\angle ACB$. (אפשר גם: $CO$ הוא אלכסון בריבוע $OMCN$, ואלכסון בריבוע חוצה את זוויותיו.)`, String.raw`משפט חוצה הזווית במשולש $ABC$: חוצה הזווית $C$ מחלק את הצלע $AB$ ביחס הצלעות הכולאות את הזווית: $\dfrac{AO}{OB}=\dfrac{AC}{CB}$.`, String.raw`$\dfrac{AO}{OB}=\dfrac{6}{12}=\dfrac{1}{2}$.`, String.raw`בדיקה בעזרת משפט תאלס ($OM\parallel BC$): $\dfrac{AO}{OB}=\dfrac{AM}{MC}=\dfrac{2}{4}=\dfrac{1}{2}$.`],
    },
  ],
};

/* ---------- 5 ---------- */

const e5 = (() => {
  const op = Math.sqrt(41);
  const c = 5 / op; // cos of the angle MOP
  const s = 4 / op;
  const M: Pt = [5 * c, 5 * s];
  const A: Pt = [M[0] + 12 * s, M[1] - 12 * c];
  const B: Pt = [M[0] - 12 * s, M[1] + 12 * c];
  const f = (p: Pt): Pt => [r4(p[0]), r4(p[1])];
  const g = (p: Pt): Pt => [r4(p[0]), r4(-p[1])];
  const points: Record<string, Pt> = { O: [0, 0], P: [r4(op), 0], M: f(M), N: g(M), A: f(A), B: f(B), C: g(A), D: g(B) };
  return points;
})();

const e5x: Exercise = {
  id: 'gbx-5',
  level: 2,
  topicId: T,
  subtopicIds: [CA, PC, CP, TQ],
  intro: String.raw`במעגל שמרכזו $O$ ורדיוסו $13$ נתונים שני מיתרים שווים, $AB=CD=24$, הנחתכים בנקודה $P$. $M$ היא אמצע המיתר $AB$ ו-$N$ היא אמצע המיתר $CD$ (ראו שרטוט). נתון: $PA=8$.`,
  diagram: {
    kind: 'geo',
    points: e5,
    circles: [{ center: 'O', radius: 13 }],
    segments: [['A', 'B'], ['C', 'D'], ['O', 'M'], ['O', 'N'], ['O', 'P']],
    dots: ['O', 'P', 'M', 'N'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle OMP\cong\triangle ONP$, והסיקו כי $PA=PC$.`,
      hints: [String.raw`מה ידוע על קטע המחבר את מרכז המעגל עם אמצע מיתר? ומה ידוע על מרחקי מיתרים שווים מהמרכז?`, String.raw`שני המשולשים ישרי זווית, יש להם יתר משותף $OP$ וניצבים שווים $OM=ON$.`],
      check: { kind: 'self' },
      short: String.raw`$OM\perp AB$, $ON\perp CD$, $OM=ON$ (מיתרים שווים במרחק שווה מהמרכז) ו-$OP$ משותפת, לכן המשולשים חופפים; $PM=PN$ ו-$AM=CN=12$, ולכן $PA=PC$.`,
      full: [String.raw`קטע המחבר את מרכז המעגל עם אמצע מיתר מאונך למיתר: $OM\perp AB$ ו-$ON\perp CD$. לכן $\angle OMP=\angle ONP=90^\circ$.`, String.raw`מיתרים שווים נמצאים במרחקים שווים מהמרכז: $OM=ON$.`, String.raw`$OP$ צלע משותפת, והיא היתר בשני המשולשים, כלומר הצלע הגדולה, והיא מול הזווית הישרה.`, String.raw`לכן $\triangle OMP\cong\triangle ONP$ לפי משפט החפיפה צ.צ.ז. (שתי צלעות והזווית שמול הגדולה שבהן).`, String.raw`מהחפיפה: $PM=PN$. בנוסף $AM=\dfrac{AB}{2}=12$ ו-$CN=\dfrac{CD}{2}=12$.`, String.raw`$PA=AM-PM$ ו-$PC=CN-PN$, ולכן $PA=PC$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את מרחק המיתר $AB$ ממרכז המעגל.`,
      hints: [String.raw`המרחק הוא $OM$. חברו את $O$ עם $A$.`, String.raw`במשולש ישר הזווית $OMA$: $OA=13$, $AM=12$.`],
      check: { kind: 'numeric', answer: 5, verify: 'sqrt(13^2-(24/2)^2)' },
      short: String.raw`במשולש $OMA$: $OM=\sqrt{13^2-12^2}=5$.`,
      full: [String.raw`$OM\perp AB$, ולכן $OM$ הוא מרחק המיתר מהמרכז, והמשולש $OMA$ ישר זווית.`, String.raw`$OA=13$ (רדיוס) ו-$AM=\dfrac{24}{2}=12$.`, String.raw`משפט פיתגורס: $OM=\sqrt{13^2-12^2}=\sqrt{25}=5$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $OP$ (דייקו ל-2 ספרות אחרי הנקודה).`,
      hints: [String.raw`מצאו קודם את $PM$.`, String.raw`$PM=AM-PA=4$, ובמשולש ישר הזווית $OMP$ ידועים שני הניצבים.`],
      check: { kind: 'numeric', answer: 6.403124237, verify: 'sqrt(13^2-(24/2)^2+(24/2-8)^2)' },
      short: String.raw`$PM=12-8=4$, ולכן $OP=\sqrt{5^2+4^2}=\sqrt{41}\approx 6.40$.`,
      full: [String.raw`$PM=AM-PA=12-8=4$.`, String.raw`במשולש ישר הזווית $OMP$: $OP^2=OM^2+PM^2=25+16=41$.`, String.raw`$OP=\sqrt{41}\approx 6.40$.`, String.raw`בדיקה במשפט המיתרים הנחתכים: $PA\cdot PB=8\cdot 16=128$, והקוטר שעובר דרך $P$ מתחלק לקטעים $13-\sqrt{41}$ ו-$13+\sqrt{41}$, שמכפלתם $169-41=128$.`],
    },
  ],
};

/* ---------- 6 ---------- */

const e6h = Math.sqrt(32);
const e6r = r4(36 / (2 * e6h));
const e6Points: Record<string, Pt> = { P: [-9, 0], B: [0, 0], A: [-2, r4(e6h)], C: [2, r4(e6h)] };

const e6: Exercise = {
  id: 'gbx-6',
  level: 2,
  topicId: T,
  subtopicIds: [CT, CA, SIM],
  intro: String.raw`מהנקודה $P$ יוצאים שני משיקים למעגל, $PA$ ו-$PB$ ($A$ ו-$B$ נקודות ההשקה). $C$ נקודה על המעגל כך ש-$AC\parallel PB$ (ראו שרטוט). נתון: $PA=9$, $AB=6$.`,
  diagram: {
    kind: 'geo',
    points: e6Points,
    circles: [{ center: [0, e6r], radius: e6r }],
    segments: [{ from: 'P', to: 'A', label: '9' }, ['P', 'B'], { from: 'A', to: 'B', label: '6' }, ['A', 'C'], ['B', 'C']],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $BA=BC$.`,
      hints: [String.raw`הזווית $PBA$ היא זווית בין משיק למיתר. לאיזו זווית במשולש $ABC$ היא שווה?`, String.raw`השתמשו גם בנתון $AC\parallel PB$: מצאו זוג זוויות מתחלפות.`],
      check: { kind: 'self' },
      short: String.raw`$\angle PBA=\angle ACB$ (משיק ומיתר) וגם $\angle PBA=\angle BAC$ (מתחלפות), ולכן $\angle ACB=\angle BAC$ ו-$BA=BC$.`,
      full: [String.raw`זווית בין משיק למיתר שווה לזווית ההיקפית הנשענת על המיתר מצידו האחר: $\angle PBA=\angle ACB$.`, String.raw`$AC\parallel PB$, ולכן $\angle PBA=\angle BAC$ (זוויות מתחלפות בין ישרים מקבילים, החותך הוא $AB$).`, String.raw`מכאן $\angle ACB=\angle BAC$.`, String.raw`במשולש $ABC$, מול זוויות שוות נמצאות צלעות שוות, ולכן $BA=BC$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $\triangle PAB\sim\triangle BAC$.`,
      hints: [String.raw`מה ידוע על שני משיקים למעגל היוצאים מאותה נקודה?`, String.raw`שני המשולשים שווי שוקיים. הראו שזוויות הבסיס שלהם שוות.`],
      check: { kind: 'self' },
      short: String.raw`$PA=PB$, ולכן $\angle PAB=\angle PBA$; מסעיף א $\angle PBA=\angle BAC=\angle BCA$, ולכן הדמיון לפי ז.ז.`,
      full: [String.raw`שני משיקים למעגל היוצאים מאותה נקודה שווים באורכם: $PA=PB$. לכן במשולש $PAB$: $\angle PAB=\angle PBA$.`, String.raw`בסעיף א ראינו: $\angle PBA=\angle BAC$ וגם $\angle PBA=\angle BCA$.`, String.raw`לכן $\angle PAB=\angle BAC$ וגם $\angle PBA=\angle BCA$.`, String.raw`$\triangle PAB\sim\triangle BAC$ לפי משפט הדמיון ז.ז. (ההתאמה: $P\leftrightarrow B$, $A\leftrightarrow A$, $B\leftrightarrow C$).`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $AC$.`,
      hints: [String.raw`כתבו את הפרופורציה מהדמיון לפי סדר הקודקודים: $\dfrac{PA}{BA}=\dfrac{AB}{AC}$.`],
      check: { kind: 'numeric', answer: 4, verify: '6^2/9' },
      short: String.raw`$\dfrac{PA}{BA}=\dfrac{AB}{AC}$, כלומר $AB^2=PA\cdot AC$ ו-$AC=\dfrac{36}{9}=4$.`,
      full: [String.raw`מהדמיון $\triangle PAB\sim\triangle BAC$: $\dfrac{PA}{BA}=\dfrac{AB}{AC}$.`, String.raw`$\dfrac{9}{6}=\dfrac{6}{AC}\ \Rightarrow\ AC=\dfrac{36}{9}=4$.`],
    },
  ],
};

/* ---------- 7 ---------- */

const e7Points: Record<string, Pt> = { B: [0, 0], C: [12, 0], A: [6, 8], D: [6, 0], E: [7.68, 5.76] };

const e7: Exercise = {
  id: 'gbx-7',
  level: 3,
  topicId: T,
  subtopicIds: [CA, TQ, CP, CQ, AR],
  intro: String.raw`במשולש שווה שוקיים $ABC$ נתון: $AB=AC=10$, $BC=12$. מעגל שקוטרו $AB$ חותך את הבסיס $BC$ בנקודה $D$ ואת השוק $AC$ בנקודה $E$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e7Points,
    circles: [{ center: [3, 4], radius: 5 }],
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'D'], ['D', 'E']],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e7Points,
    circles: [{ center: [3, 4], radius: 5 }],
    polygons: [['A', 'B', 'C']],
    segments: [{ from: 'A', to: 'D', label: '8' }, { from: 'D', to: 'E', accent: true }, { from: 'B', to: 'D', label: '6' }, { from: 'D', to: 'C', label: '6' }],
    angles: [{ at: 'D', from: 'A', to: 'C', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $BD=DC$.`,
      hints: [String.raw`על מה נשענת הזווית ההיקפית $ADB$?`, String.raw`$AD$ הוא גובה לבסיס במשולש שווה שוקיים.`],
      check: { kind: 'self' },
      short: String.raw`$\angle ADB=90^\circ$ (נשענת על הקוטר $AB$), ולכן $AD$ גובה לבסיס במשולש שווה שוקיים, והוא גם תיכון: $BD=DC$.`,
      full: [String.raw`$\angle ADB=90^\circ$, כי זו זווית היקפית הנשענת על הקוטר $AB$. לכן $AD\perp BC$.`, String.raw`המשולש $ABC$ שווה שוקיים ($AB=AC$), ו-$AD$ הוא הגובה לבסיס $BC$.`, String.raw`במשולש שווה שוקיים הגובה לבסיס הוא גם תיכון לבסיס, ולכן $BD=DC$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $AD$.`,
      hints: [String.raw`$BD=\dfrac{BC}{2}$, והמשולש $ADB$ ישר זווית.`],
      check: { kind: 'numeric', answer: 8, verify: 'sqrt(10^2-(12/2)^2)' },
      short: String.raw`$BD=6$, ולכן $AD=\sqrt{10^2-6^2}=8$.`,
      full: [String.raw`מסעיף א: $BD=DC=\dfrac{12}{2}=6$.`, String.raw`במשולש ישר הזווית $ADB$: $AD=\sqrt{AB^2-BD^2}=\sqrt{100-36}=8$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $CE$.`,
      hints: [String.raw`מהנקודה $C$ יוצאים שני חותכים למעגל. אילו?`, String.raw`$CD\cdot CB=CE\cdot CA$.`],
      check: { kind: 'numeric', answer: 7.2, verify: '(12/2)*12/10' },
      short: String.raw`שני חותכים מהנקודה $C$: $CD\cdot CB=CE\cdot CA$, כלומר $6\cdot 12=CE\cdot 10$ ו-$CE=7.2$.`,
      full: [String.raw`הנקודה $C$ נמצאת מחוץ למעגל. הישר $CB$ חותך את המעגל בנקודות $D$ ו-$B$, והישר $CA$ חותך אותו בנקודות $E$ ו-$A$.`, String.raw`משפט שני החותכים: $CD\cdot CB=CE\cdot CA$.`, String.raw`$6\cdot 12=CE\cdot 10\ \Rightarrow\ CE=7.2$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו כי $\triangle CDE\sim\triangle CAB$.`,
      hints: [String.raw`המרובע $ABDE$ חסום במעגל. מה ידוע על זוויות נגדיות בו?`, String.raw`$\angle CDE=180^\circ-\angle BDE=\angle BAE$.`],
      check: { kind: 'self' },
      short: String.raw`$ABDE$ מרובע חסום, לכן $\angle CDE=180^\circ-\angle BDE=\angle BAC$; הזווית $C$ משותפת, ולכן הדמיון לפי ז.ז.`,
      full: [String.raw`הנקודות $A$, $B$, $D$, $E$ נמצאות על המעגל, ולכן המרובע $ABDE$ חסום במעגל. סכום זוויות נגדיות במרובע חסום הוא $180^\circ$: $\angle BDE+\angle BAE=180^\circ$.`, String.raw`$\angle CDE+\angle BDE=180^\circ$ (זוויות צמודות). לכן $\angle CDE=\angle BAE=\angle BAC$.`, String.raw`$\angle DCE=\angle ACB$ (אותה זווית).`, String.raw`לכן $\triangle CDE\sim\triangle CAB$ לפי משפט הדמיון ז.ז. (ההתאמה: $C\leftrightarrow C$, $D\leftrightarrow A$, $E\leftrightarrow B$).`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המרובע $ABDE$.`,
      hints: [String.raw`שטח המרובע הוא שטח המשולש $ABC$ פחות שטח המשולש $CDE$.`, String.raw`יחס הדמיון הוא $\dfrac{CD}{CA}=\dfrac{6}{10}$, ויחס השטחים הוא ריבוע יחס הדמיון.`],
      check: { kind: 'numeric', answer: 30.72, verify: '(12*sqrt(10^2-(12/2)^2)/2)*(1-((12/2)/10)^2)' },
      short: String.raw`$S_{ABC}=48$, יחס השטחים $\left(\dfrac{6}{10}\right)^2=0.36$, לכן $S_{CDE}=17.28$ ו-$S_{ABDE}=48-17.28=30.72$.`,
      full: [String.raw`$S_{ABC}=\dfrac{BC\cdot AD}{2}=\dfrac{12\cdot 8}{2}=48$.`, String.raw`יחס הדמיון בין $\triangle CDE$ ל-$\triangle CAB$: $\dfrac{CD}{CA}=\dfrac{6}{10}=0.6$. (ואכן גם $\dfrac{CE}{CB}=\dfrac{7.2}{12}=0.6$.)`, String.raw`יחס השטחים שווה לריבוע יחס הדמיון: $\dfrac{S_{CDE}}{S_{CAB}}=0.36$, ולכן $S_{CDE}=0.36\cdot 48=17.28$.`, String.raw`$S_{ABDE}=S_{ABC}-S_{CDE}=48-17.28=30.72$.`],
    },
  ],
};

/* ---------- 8 ---------- */

const e8Points: Record<string, Pt> = { A: [0, 0], B: [15, 0], C: [5.4, 7.2], D: [5.4, 0], E: [9, 4.5], F: [5.4, 2.7] };

const e8: Exercise = {
  id: 'gbx-8',
  level: 3,
  topicId: T,
  subtopicIds: [RP, SIM, AR, TQ],
  intro: String.raw`במשולש ישר זווית $ABC$ ($\angle ACB=90^\circ$) נתון: $AC=9$, $AB=15$. $CD$ הוא הגובה ליתר $AB$. $AE$ הוא חוצה הזווית $BAC$ ($E$ על הניצב $BC$), והוא חותך את הגובה $CD$ בנקודה $F$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e8Points,
    polygons: [['A', 'B', 'C']],
    segments: [['C', 'D'], ['A', 'E']],
    angles: [{ at: 'C', from: 'A', to: 'B', right: true }, { at: 'D', from: 'C', to: 'B', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הגובה $CD$.`,
      hints: [String.raw`מצאו קודם את $BC$ במשפט פיתגורס.`, String.raw`שטח המשולש בשתי דרכים: $AC\cdot BC=AB\cdot CD$. אפשר גם: $AD=\dfrac{AC^2}{AB}$ ואז פיתגורס.`],
      check: { kind: 'numeric', answer: 7.2, verify: '9*sqrt(15^2-9^2)/15' },
      short: String.raw`$BC=12$, ומשטח המשולש: $CD=\dfrac{AC\cdot BC}{AB}=\dfrac{9\cdot 12}{15}=7.2$.`,
      full: [String.raw`משפט פיתגורס: $BC=\sqrt{15^2-9^2}=\sqrt{144}=12$.`, String.raw`שטח המשולש בשתי דרכים: $\dfrac{AC\cdot BC}{2}=\dfrac{AB\cdot CD}{2}$, ולכן $CD=\dfrac{9\cdot 12}{15}=7.2$.`, String.raw`דרך אחרת: $AC^2=AD\cdot AB$ נותן $AD=\dfrac{81}{15}=5.4$, $DB=9.6$, ו-$CD^2=AD\cdot DB=51.84$, כלומר $CD=7.2$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $CE$.`,
      hints: [String.raw`$AE$ חוצה זווית במשולש $ABC$. באיזה יחס הוא מחלק את $BC$?`, String.raw`$\dfrac{CE}{EB}=\dfrac{AC}{AB}=\dfrac{9}{15}$ ו-$CE+EB=12$.`],
      check: { kind: 'numeric', answer: 4.5, verify: 'sqrt(15^2-9^2)*9/(9+15)' },
      short: String.raw`משפט חוצה הזווית: $\dfrac{CE}{EB}=\dfrac{9}{15}=\dfrac{3}{5}$, ולכן $CE=\dfrac{3}{8}\cdot 12=4.5$.`,
      full: [String.raw`משפט חוצה הזווית במשולש $ABC$: $\dfrac{CE}{EB}=\dfrac{AC}{AB}=\dfrac{9}{15}=\dfrac{3}{5}$.`, String.raw`נסמן $CE=3k$, $EB=5k$. אז $8k=BC=12$, ולכן $k=1.5$.`, String.raw`$CE=3\cdot 1.5=4.5$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו כי $CE=CF$.`,
      hints: [String.raw`סמנו $\angle CAE=\angle EAB=\alpha$ ובטאו בעזרת $\alpha$ את הזוויות $CEA$ ו-$AFD$.`, String.raw`המשולשים $ACE$ ו-$ADF$ ישרי זווית. הזווית $CFE$ קודקודית ל-$AFD$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle CEF=90^\circ-\alpha$ (במשולש $ACE$) ו-$\angle CFE=\angle AFD=90^\circ-\alpha$ (במשולש $ADF$), ולכן המשולש $CEF$ שווה שוקיים: $CE=CF$.`,
      full: [String.raw`נסמן $\angle CAE=\angle EAB=\alpha$ ($AE$ חוצה זווית).`, String.raw`במשולש $ACE$: $\angle ACE=90^\circ$, ולכן $\angle CEA=90^\circ-\alpha$.`, String.raw`במשולש $ADF$: $\angle ADF=90^\circ$ ($CD$ גובה), ולכן $\angle AFD=90^\circ-\alpha$.`, String.raw`$\angle CFE=\angle AFD$ (זוויות קודקודיות), ולכן $\angle CFE=90^\circ-\alpha=\angle CEF$.`, String.raw`במשולש $CEF$, מול זוויות שוות נמצאות צלעות שוות, ולכן $CE=CF$. (ואכן, משפט חוצה הזווית במשולש $ACD$ נותן $\dfrac{CF}{FD}=\dfrac{9}{5.4}$, כלומר $CF=4.5$.)`],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו כי $\triangle ACF\sim\triangle ABE$.`,
      hints: [String.raw`זוג אחד של זוויות שוות נובע מחוצה הזווית.`, String.raw`הראו ש-$\angle ACD=\angle ABC$: שתיהן משלימות את הזווית $A$ ל-$90^\circ$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle CAF=\angle BAE$ (חוצה זווית) ו-$\angle ACF=90^\circ-\angle A=\angle ABE$, ולכן הדמיון לפי ז.ז.`,
      full: [String.raw`$\angle CAF=\angle BAE$, כי $AE$ חוצה את הזווית $BAC$.`, String.raw`במשולש ישר הזווית $ADC$: $\angle ACD=90^\circ-\angle CAD$. במשולש ישר הזווית $ABC$: $\angle ABC=90^\circ-\angle CAB$. זו אותה זווית $A$, ולכן $\angle ACF=\angle ABE$.`, String.raw`לכן $\triangle ACF\sim\triangle ABE$ לפי משפט הדמיון ז.ז. (ההתאמה: $A\leftrightarrow A$, $C\leftrightarrow B$, $F\leftrightarrow E$).`],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את היחס בין שטח המשולש $ACF$ לשטח המשולש $ABE$ (אפשר לענות כשבר).`,
      hints: [String.raw`מהו יחס הדמיון? אילו צלעות מתאימות ידועות?`, String.raw`יחס הדמיון הוא $\dfrac{AC}{AB}$, ויחס השטחים הוא הריבוע שלו.`],
      check: { kind: 'numeric', answer: 0.36, verify: '(9/15)^2' },
      short: String.raw`יחס הדמיון $\dfrac{AC}{AB}=\dfrac{9}{15}=\dfrac{3}{5}$, ולכן יחס השטחים $\dfrac{9}{25}=0.36$.`,
      full: [String.raw`בדמיון $\triangle ACF\sim\triangle ABE$ הצלעות $AC$ ו-$AB$ מתאימות, ולכן יחס הדמיון הוא $\dfrac{AC}{AB}=\dfrac{9}{15}=\dfrac{3}{5}$.`, String.raw`יחס השטחים של משולשים דומים שווה לריבוע יחס הדמיון: $\dfrac{S_{ACF}}{S_{ABE}}=\left(\dfrac{3}{5}\right)^2=\dfrac{9}{25}=0.36$.`, String.raw`בדיקה: $\dfrac{CF}{BE}=\dfrac{4.5}{7.5}=\dfrac{3}{5}$, כמצופה.`],
    },
  ],
};

/* ---------- 9 ---------- */

const e9Points: Record<string, Pt> = { C: [0, 0], A: [0, 12], B: [16, 0], M: [8, 6], N: [8, 0], K: [3.5, 0] };

const e9: Exercise = {
  id: 'gbx-9',
  level: 3,
  topicId: T,
  subtopicIds: [CQ, CP, TH, RP, AR, LOC],
  intro: String.raw`במשולש ישר זווית $ABC$ ($\angle ACB=90^\circ$) נתון: $AC=12$, $BC=16$. $M$ היא אמצע היתר $AB$. האנך האמצעי ליתר $AB$ חותך את הניצב $BC$ בנקודה $K$. $N$ היא אמצע הניצב $BC$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: e9Points,
    polygons: [['A', 'B', 'C']],
    segments: [['M', 'K'], ['M', 'N']],
    angles: [{ at: 'C', from: 'A', to: 'B', right: true }, { at: 'M', from: 'K', to: 'B', right: true }],
    dots: ['M', 'N', 'K'],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e9Points,
    polygons: [['A', 'B', 'C']],
    circles: [{ center: [1.75, 6], radius: 6.25, dashed: true }],
    segments: [['M', 'K'], { from: 'M', to: 'N', accent: true }, { from: 'A', to: 'K', dashed: true }],
    angles: [{ at: 'C', from: 'A', to: 'B', right: true }, { at: 'M', from: 'K', to: 'B', right: true }, { at: 'N', from: 'M', to: 'B', right: true }],
    dots: ['M', 'N', 'K'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי המרובע $ACKM$ הוא בר-חסימה במעגל.`,
      hints: [String.raw`מצאו שתי זוויות נגדיות במרובע שסכומן $180^\circ$.`, String.raw`$\angle ACK=90^\circ$ (נתון) ו-$\angle AMK=90^\circ$ (אנך אמצעי).`],
      check: { kind: 'self' },
      short: String.raw`$\angle ACK+\angle AMK=90^\circ+90^\circ=180^\circ$: סכום זוג זוויות נגדיות הוא $180^\circ$, ולכן המרובע בר-חסימה.`,
      full: [String.raw`$\angle ACK=\angle ACB=90^\circ$ (נתון).`, String.raw`$MK$ הוא האנך האמצעי ל-$AB$, ולכן $MK\perp AB$ ו-$\angle AMK=90^\circ$.`, String.raw`במרובע $ACKM$ הזוויות $C$ ו-$M$ נגדיות, וסכומן $180^\circ$.`, String.raw`מרובע שבו סכום זוג זוויות נגדיות הוא $180^\circ$ הוא בר-חסימה במעגל. (קוטר המעגל הוא $AK$.)`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $BK$.`,
      hints: [String.raw`חשבו את $AB$ ואת $BM$.`, String.raw`מהנקודה $B$ יוצאים שני חותכים למעגל החוסם את $ACKM$: $BK\cdot BC=BM\cdot BA$. (אפשר גם בעזרת הדמיון $\triangle BMK\sim\triangle BCA$.)`],
      check: { kind: 'numeric', answer: 12.5, verify: '(sqrt(12^2+16^2)/2)*sqrt(12^2+16^2)/16' },
      short: String.raw`$AB=20$, $BM=10$; שני חותכים מ-$B$: $BK\cdot 16=10\cdot 20$, ולכן $BK=12.5$.`,
      full: [String.raw`משפט פיתגורס: $AB=\sqrt{12^2+16^2}=20$, ולכן $BM=10$.`, String.raw`הנקודה $B$ נמצאת מחוץ למעגל החוסם את $ACKM$. הישר $BC$ חותך את המעגל ב-$K$ וב-$C$, והישר $BA$ חותך אותו ב-$M$ וב-$A$.`, String.raw`משפט שני החותכים: $BK\cdot BC=BM\cdot BA$, כלומר $BK\cdot 16=10\cdot 20$.`, String.raw`$BK=\dfrac{200}{16}=12.5$.`, String.raw`בדיקה: $K$ על האנך האמצעי ל-$AB$, ולכן $KA=KB$. ואכן $KC=16-12.5=3.5$ ו-$KA=\sqrt{12^2+3.5^2}=12.5$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`הסבירו מדוע $MN\perp BC$, וחשבו את $MN$.`,
      hints: [String.raw`$M$ ו-$N$ הן אמצעי שתי צלעות במשולש $ABC$.`, String.raw`קטע אמצעים מקביל לצלע השלישית ושווה למחציתה.`],
      check: { kind: 'numeric', answer: 6, verify: '12/2' },
      short: String.raw`$MN$ קטע אמצעים במשולש $ABC$: $MN\parallel AC$ ו-$MN=\dfrac{AC}{2}=6$; $AC\perp BC$, ולכן $MN\perp BC$.`,
      full: [String.raw`$M$ אמצע $AB$ ו-$N$ אמצע $BC$, ולכן $MN$ הוא קטע אמצעים במשולש $ABC$.`, String.raw`קטע אמצעים מקביל לצלע השלישית ושווה למחציתה: $MN\parallel AC$ ו-$MN=\dfrac{12}{2}=6$.`, String.raw`$AC\perp BC$ ו-$MN\parallel AC$, ולכן $MN\perp BC$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את $KN$ בעזרת המשולש $KMB$.`,
      hints: [String.raw`המשולש $KMB$ ישר זווית ($\angle KMB=90^\circ$). מהו $MN$ במשולש הזה?`, String.raw`$MN$ הוא הגובה ליתר $KB$, ולכן $MN^2=KN\cdot NB$.`],
      check: { kind: 'numeric', answer: 4.5, verify: '(12/2)^2/(16/2)' },
      short: String.raw`במשולש ישר הזווית $KMB$, $MN$ הוא הגובה ליתר: $MN^2=KN\cdot NB$, כלומר $36=KN\cdot 8$ ו-$KN=4.5$.`,
      full: [String.raw`$\angle KMB=90^\circ$ (אנך אמצעי), ולכן המשולש $KMB$ ישר זווית והיתר שלו הוא $KB$.`, String.raw`מסעיף ג, $MN\perp BC$, כלומר $MN$ הוא הגובה ליתר $KB$.`, String.raw`הגובה ליתר הוא הממוצע ההנדסי של היטלי הניצבים על היתר: $MN^2=KN\cdot NB$.`, String.raw`$NB=\dfrac{16}{2}=8$, ולכן $36=KN\cdot 8$ ו-$KN=4.5$.`, String.raw`בדיקה: $KN=BK-NB=12.5-8=4.5$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`מהו היחס בין שטח המשולש $KMB$ לשטח המשולש $ACB$?`,
      hints: [String.raw`המשולשים $KMB$ ו-$ACB$ דומים: לשניהם זווית ישרה והזווית $B$ משותפת.`, String.raw`יחס הדמיון הוא $\dfrac{BM}{BC}$ (ניצב מול ניצב מתאים), ויחס השטחים הוא הריבוע שלו.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac{5}{8}$`, String.raw`$\dfrac{25}{36}$`, String.raw`$\dfrac{9}{16}$`, String.raw`$\dfrac{25}{64}$`], correct: 3 },
      short: String.raw`$\triangle KMB\sim\triangle ACB$ (ז.ז.) ביחס $\dfrac{BM}{BC}=\dfrac{10}{16}=\dfrac{5}{8}$, ולכן יחס השטחים $\dfrac{25}{64}$.`,
      full: [String.raw`$\angle KMB=\angle ACB=90^\circ$ והזווית $B$ משותפת, ולכן $\triangle KMB\sim\triangle ACB$ לפי ז.ז. (ההתאמה: $K\leftrightarrow A$, $M\leftrightarrow C$, $B\leftrightarrow B$).`, String.raw`יחס הדמיון: $\dfrac{BM}{BC}=\dfrac{10}{16}=\dfrac{5}{8}$.`, String.raw`יחס השטחים שווה לריבוע יחס הדמיון: $\dfrac{S_{KMB}}{S_{ACB}}=\left(\dfrac{5}{8}\right)^2=\dfrac{25}{64}$.`, String.raw`בדיקה: $S_{KMB}=\dfrac{KB\cdot MN}{2}=\dfrac{12.5\cdot 6}{2}=37.5$, $S_{ACB}=\dfrac{12\cdot 16}{2}=96$, ו-$\dfrac{37.5}{96}=\dfrac{25}{64}$.`],
    },
  ],
};

/* ---------- 10 ---------- */

const e10 = (() => {
  const tx = 6.75;
  const ty = Math.sqrt(144 - tx * tx);
  const s = (13 - tx) / ty; // center = T + s * (ty, -tx)
  const center: Pt = [13, r4(ty - s * tx)];
  const radius = r4(12 * s);
  const points: Record<string, Pt> = {
    P: [0, 0],
    A: [8, 0],
    B: [18, 0],
    T: [tx, r4(ty)],
    M: [r4(tx + 0.6 * (8 - tx)), r4(0.4 * ty)],
    N: [r4(tx + 0.4 * (18 - tx)), r4(0.6 * ty)],
  };
  return { center, radius, points };
})();

const e10x: Exercise = {
  id: 'gbx-10',
  level: 3,
  topicId: T,
  subtopicIds: [CP, CT, CA, SIM, TQ],
  intro: String.raw`מהנקודה $P$ שמחוץ למעגל יוצאים משיק $PT$ ($T$ נקודת ההשקה) וחותך, שחותך את המעגל בנקודות $A$ ו-$B$ ($A$ בין $P$ ל-$B$). חוצה הזווית $TPB$ חותך את המיתר $TA$ בנקודה $M$ ואת המיתר $TB$ בנקודה $N$ (ראו שרטוט). נתון: $PA=8$, $AB=10$, $TA=10$.`,
  diagram: {
    kind: 'geo',
    points: e10.points,
    circles: [{ center: e10.center, radius: e10.radius }],
    segments: [['P', 'T'], { from: 'P', to: 'A', label: '8' }, { from: 'A', to: 'B', label: '10' }, ['T', 'A'], ['T', 'B'], { from: 'P', to: 'N', dashed: true }],
    dots: ['M', 'N'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך המשיק $PT$.`,
      hints: [String.raw`משפט המשיק והחותך מנקודה חיצונית.`, String.raw`$PT^2=PA\cdot PB$, כאשר $PB=PA+AB$.`],
      check: { kind: 'numeric', answer: 12, verify: 'sqrt(8*(8+10))' },
      short: String.raw`$PT^2=PA\cdot PB=8\cdot 18=144$, ולכן $PT=12$.`,
      full: [String.raw`$PB=PA+AB=8+10=18$.`, String.raw`משפט המשיק והחותך: $PT^2=PA\cdot PB=8\cdot 18=144$.`, String.raw`$PT=12$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $\triangle PTA\sim\triangle PBT$.`,
      hints: [String.raw`זווית אחת משותפת לשני המשולשים.`, String.raw`הזווית $PTA$ היא זווית בין משיק למיתר $TA$. לאיזו זווית היקפית היא שווה?`],
      check: { kind: 'self' },
      short: String.raw`הזווית $P$ משותפת ו-$\angle PTA=\angle PBT$ (זווית בין משיק למיתר), ולכן הדמיון לפי ז.ז.`,
      full: [String.raw`$\angle TPA=\angle BPT$ (אותה זווית).`, String.raw`זווית בין משיק למיתר שווה לזווית ההיקפית הנשענת על המיתר מצידו האחר: $\angle PTA=\angle TBA=\angle PBT$.`, String.raw`לכן $\triangle PTA\sim\triangle PBT$ לפי משפט הדמיון ז.ז. (ההתאמה: $P\leftrightarrow P$, $T\leftrightarrow B$, $A\leftrightarrow T$).`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $TB$.`,
      hints: [String.raw`כתבו פרופורציה מהדמיון שבסעיף ב, עם הצלעות $TA$ ו-$BT$.`, String.raw`$\dfrac{TA}{BT}=\dfrac{PT}{PB}$.`],
      check: { kind: 'numeric', answer: 15, verify: '10*(8+10)/sqrt(8*(8+10))' },
      short: String.raw`$\dfrac{TA}{BT}=\dfrac{PT}{PB}=\dfrac{12}{18}$, ולכן $TB=\dfrac{10\cdot 18}{12}=15$.`,
      full: [String.raw`מהדמיון $\triangle PTA\sim\triangle PBT$: $\dfrac{PT}{PB}=\dfrac{TA}{BT}=\dfrac{PA}{PT}$.`, String.raw`$\dfrac{12}{18}=\dfrac{10}{TB}\ \Rightarrow\ TB=15$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את $TM$.`,
      hints: [String.raw`$PM$ הוא חוצה זווית במשולש $PTA$.`, String.raw`$\dfrac{TM}{MA}=\dfrac{PT}{PA}=\dfrac{12}{8}$ ו-$TM+MA=10$.`],
      check: { kind: 'numeric', answer: 6, verify: '10*sqrt(8*(8+10))/(sqrt(8*(8+10))+8)' },
      short: String.raw`משפט חוצה הזווית במשולש $PTA$: $\dfrac{TM}{MA}=\dfrac{12}{8}=\dfrac{3}{2}$, ולכן $TM=\dfrac{3}{5}\cdot 10=6$.`,
      full: [String.raw`$PM$ חוצה את הזווית $P$ במשולש $PTA$, ולכן לפי משפט חוצה הזווית: $\dfrac{TM}{MA}=\dfrac{PT}{PA}=\dfrac{12}{8}=\dfrac{3}{2}$.`, String.raw`נסמן $TM=3k$, $MA=2k$. אז $5k=TA=10$ ו-$k=2$.`, String.raw`$TM=6$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`הוכיחו כי המשולש $TMN$ שווה שוקיים.`,
      hints: [String.raw`אפשר לחשב את $TN$ בעזרת משפט חוצה הזווית במשולש $PTB$.`, String.raw`דרך בלי חישוב: $\angle TMN$ היא זווית חיצונית למשולש $PTM$, ו-$\angle TNM$ היא זווית חיצונית למשולש $PNB$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle TMN=\angle MPT+\angle PTM$ ו-$\angle TNM=\angle NPB+\angle PBN$; המחוברים שווים בזוגות, לכן $\angle TMN=\angle TNM$ ו-$TM=TN$ ($=6$).`,
      full: [String.raw`$\angle TMN$ היא זווית חיצונית למשולש $PTM$, ולכן $\angle TMN=\angle MPT+\angle PTM$.`, String.raw`$\angle TNM$ היא זווית חיצונית למשולש $PNB$, ולכן $\angle TNM=\angle NPB+\angle PBN$.`, String.raw`$\angle MPT=\angle NPB$ ($PN$ חוצה את הזווית $TPB$), ו-$\angle PTM=\angle PBN$ (זווית בין משיק למיתר, כמו בסעיף ב).`, String.raw`לכן $\angle TMN=\angle TNM$, ובמשולש $TMN$ מול זוויות שוות נמצאות צלעות שוות: $TM=TN$.`, String.raw`בדיקה בחישוב: במשולש $PTB$, $\dfrac{TN}{NB}=\dfrac{PT}{PB}=\dfrac{12}{18}=\dfrac{2}{3}$, ולכן $TN=\dfrac{2}{5}\cdot 15=6=TM$.`],
    },
  ],
};

/* ---------- 11 ---------- */

const e11 = (() => {
  const ax = (16 + 7.8 * 7.8 - 81) / (2 * 7.8);
  const ay = Math.sqrt(16 - ax * ax);
  const t = 7.5 / 4.8;
  const ex = ax + t * (2.4 - ax);
  const ey = ay - t * ay;
  const k = (3.9 * 3.9 - ey * ey) / (2 * ey) * -1; // center (3.9, k): |center-B| = |center-E|
  const points: Record<string, Pt> = { B: [0, 0], C: [7.8, 0], A: [r4(ax), r4(ay)], D: [2.4, 0], E: [r4(ex), r4(ey)] };
  return { points, center: [3.9, r4(k)] as Pt, radius: r4(Math.sqrt(3.9 * 3.9 + k * k)) };
})();

const e11x: Exercise = {
  id: 'gbx-11',
  level: 3,
  topicId: T,
  subtopicIds: [CQ, CA, SIM, CP],
  intro: String.raw`המשולש $ABC$ חסום במעגל. חוצה הזווית $BAC$ חותך את הצלע $BC$ בנקודה $D$ ואת המעגל בנקודה $E$ (ראו שרטוט). נתון: $AB=4$, $AC=9$, $AD=4.8$.`,
  diagram: {
    kind: 'geo',
    points: e11.points,
    circles: [{ center: e11.center, radius: e11.radius }],
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'E'], ['E', 'B'], ['E', 'C'], { from: 'A', to: 'B', label: '4' }, { from: 'A', to: 'C', label: '9' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $\triangle ABD\sim\triangle AEC$.`,
      hints: [String.raw`זוג אחד של זוויות שוות נובע מחוצה הזווית.`, String.raw`הזוויות $ABC$ ו-$AEC$ הן זוויות היקפיות. על איזו קשת הן נשענות?`],
      check: { kind: 'self' },
      short: String.raw`$\angle BAD=\angle EAC$ (חוצה זווית) ו-$\angle ABD=\angle AEC$ (היקפיות על הקשת $AC$), ולכן הדמיון לפי ז.ז.`,
      full: [String.raw`$\angle BAD=\angle EAC$, כי $AE$ חוצה את הזווית $BAC$.`, String.raw`$\angle ABC=\angle AEC$ (זוויות היקפיות הנשענות על אותה קשת $AC$), כלומר $\angle ABD=\angle AEC$.`, String.raw`לכן $\triangle ABD\sim\triangle AEC$ לפי משפט הדמיון ז.ז. (ההתאמה: $A\leftrightarrow A$, $B\leftrightarrow E$, $D\leftrightarrow C$).`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $AE$.`,
      hints: [String.raw`כתבו פרופורציה מהדמיון שבסעיף א עם הצלעות $AB$, $AE$, $AD$, $AC$.`, String.raw`$\dfrac{AB}{AE}=\dfrac{AD}{AC}$, כלומר $AD\cdot AE=AB\cdot AC$.`],
      check: { kind: 'numeric', answer: 7.5, verify: '4*9/4.8' },
      short: String.raw`$\dfrac{AB}{AE}=\dfrac{AD}{AC}$, לכן $AE=\dfrac{AB\cdot AC}{AD}=\dfrac{36}{4.8}=7.5$.`,
      full: [String.raw`מהדמיון $\triangle ABD\sim\triangle AEC$: $\dfrac{AB}{AE}=\dfrac{AD}{AC}$.`, String.raw`$AD\cdot AE=AB\cdot AC$, כלומר $4.8\cdot AE=4\cdot 9=36$.`, String.raw`$AE=7.5$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $BD$.`,
      hints: [String.raw`$DE=AE-AD$. המיתרים $AE$ ו-$BC$ נחתכים בנקודה $D$.`, String.raw`$BD\cdot DC=AD\cdot DE$. קשר נוסף בין $BD$ ל-$DC$ נותן משפט חוצה הזווית: $\dfrac{BD}{DC}=\dfrac{4}{9}$.`, String.raw`סמנו $BD=4k$, $DC=9k$ והציבו במכפלה.`],
      check: { kind: 'numeric', answer: 2.4, verify: 'sqrt(4.8*(4*9/4.8-4.8)*4/9)' },
      short: String.raw`$DE=2.7$; $BD\cdot DC=AD\cdot DE=12.96$ ו-$\dfrac{BD}{DC}=\dfrac{4}{9}$: $36k^2=12.96$, $k=0.6$, ולכן $BD=2.4$.`,
      full: [String.raw`$DE=AE-AD=7.5-4.8=2.7$.`, String.raw`משפט המיתרים הנחתכים (המיתרים $AE$ ו-$BC$ נחתכים ב-$D$): $BD\cdot DC=AD\cdot DE=4.8\cdot 2.7=12.96$.`, String.raw`משפט חוצה הזווית במשולש $ABC$: $\dfrac{BD}{DC}=\dfrac{AB}{AC}=\dfrac{4}{9}$. נסמן $BD=4k$, $DC=9k$ ($k>0$).`, String.raw`$4k\cdot 9k=12.96\ \Rightarrow\ k^2=0.36\ \Rightarrow\ k=0.6$.`, String.raw`$BD=4\cdot 0.6=2.4$ (ו-$DC=5.4$, $BC=7.8$).`],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו כי $EB^2=ED\cdot EA$.`,
      hints: [String.raw`חפשו שני משולשים דומים שהצלע $EB$ משותפת להם.`, String.raw`$\angle EBC=\angle EAC$ (היקפיות על הקשת $EC$), ו-$\angle EAC=\angle BAE$. הסתכלו על המשולשים $EBD$ ו-$EAB$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle EBD=\angle EAC=\angle EAB$ והזווית $E$ משותפת, ולכן $\triangle EBD\sim\triangle EAB$ ו-$\dfrac{EB}{EA}=\dfrac{ED}{EB}$.`,
      full: [String.raw`$\angle EBC=\angle EAC$ (זוויות היקפיות הנשענות על אותה קשת $EC$).`, String.raw`$\angle EAC=\angle EAB$ ($AE$ חוצה זווית). לכן $\angle EBD=\angle EAB$.`, String.raw`$\angle BED=\angle AEB$ (אותה זווית).`, String.raw`לכן $\triangle EBD\sim\triangle EAB$ לפי ז.ז. (ההתאמה: $E\leftrightarrow E$, $B\leftrightarrow A$, $D\leftrightarrow B$).`, String.raw`מהדמיון: $\dfrac{EB}{EA}=\dfrac{ED}{EB}$, ולכן $EB^2=ED\cdot EA$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את $EB$.`,
      hints: [String.raw`הציבו בסעיף ד את $ED$ ואת $EA$ שמצאתם.`],
      check: { kind: 'numeric', answer: 4.5, verify: 'sqrt((4*9/4.8-4.8)*(4*9/4.8))' },
      short: String.raw`$EB^2=ED\cdot EA=2.7\cdot 7.5=20.25$, ולכן $EB=4.5$.`,
      full: [String.raw`$ED=2.7$ ו-$EA=7.5$.`, String.raw`$EB^2=ED\cdot EA=2.7\cdot 7.5=20.25$.`, String.raw`$EB=4.5$. (גם $EC=4.5$: הזוויות ההיקפיות $BAE$ ו-$EAC$ שוות, ולכן המיתרים $EB$ ו-$EC$ שווים.)`],
    },
  ],
};

/* ---------- 12 ---------- */

const e12Points: Record<string, Pt> = { D: [0, 0], C: [14, 0], E: [6, 0], A: [3, 4], B: [17, 4], P: [10, r4(16 / 11)], H: [3, 0] };
const e12Circle = { center: [10, 6.125] as Pt, radius: r4(Math.sqrt(16 + 6.125 * 6.125)) };

const e12: Exercise = {
  id: 'gbx-12',
  level: 3,
  topicId: T,
  subtopicIds: [CQ, TQ, PC, SIM, AR],
  intro: String.raw`$ABCD$ מקבילית. המעגל העובר דרך הקודקודים $A$, $B$ ו-$C$ חותך את הצלע $DC$ בנקודה $E$ (בין $D$ ל-$C$). האלכסונים $AC$ ו-$BE$ של המרובע $ABCE$ נחתכים בנקודה $P$ (ראו שרטוט).`,
  diagram: {
    kind: 'geo',
    points: { D: e12Points.D, C: e12Points.C, E: e12Points.E, A: e12Points.A, B: e12Points.B, P: e12Points.P },
    circles: [e12Circle],
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'E'], ['A', 'C'], ['B', 'E']],
  },
  solutionDiagram: {
    kind: 'geo',
    points: e12Points,
    circles: [e12Circle],
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'E', label: '5' }, ['A', 'C'], ['B', 'E'], { from: 'A', to: 'H', dashed: true, accent: true, label: '4' }],
    angles: [{ at: 'H', from: 'A', to: 'E', right: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $AE=BC$.`,
      hints: [String.raw`איזה מרובע הוא $ABCE$? זכרו ש-$AB\parallel DC$.`, String.raw`$ABCE$ טרפז החסום במעגל. הראו ש-$\angle BAE=\angle ABC$: שתיהן משלימות את $\angle BCE$ ל-$180^\circ$.`],
      check: { kind: 'self' },
      short: String.raw`$ABCE$ טרפז ($AB\parallel EC$) החסום במעגל: $\angle BAE=180^\circ-\angle BCE=\angle ABC$, זוויות הבסיס שוות, ולכן הטרפז שווה שוקיים ו-$AE=BC$.`,
      full: [String.raw`$ABCD$ מקבילית, ולכן $AB\parallel DC$. הנקודה $E$ על $DC$, ולכן $AB\parallel EC$ והמרובע $ABCE$ הוא טרפז.`, String.raw`המרובע $ABCE$ חסום במעגל, ולכן סכום זוויות נגדיות בו הוא $180^\circ$: $\angle BAE+\angle BCE=180^\circ$.`, String.raw`$AB\parallel EC$, ולכן $\angle ABC+\angle BCE=180^\circ$ (זוויות חד-צדדיות בין ישרים מקבילים).`, String.raw`מכאן $\angle BAE=\angle ABC$: בטרפז $ABCE$ זוויות הבסיס $AB$ שוות.`, String.raw`טרפז שבו זוויות הבסיס שוות הוא טרפז שווה שוקיים, ולכן $AE=BC$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי המשולש $ADE$ שווה שוקיים.`,
      hints: [String.raw`מה ידוע על צלעות נגדיות במקבילית?`],
      check: { kind: 'self' },
      short: String.raw`$AD=BC$ (צלעות נגדיות במקבילית) ו-$AE=BC$ (סעיף א), ולכן $AD=AE$.`,
      full: [String.raw`צלעות נגדיות במקבילית שוות: $AD=BC$.`, String.raw`בסעיף א הוכחנו: $AE=BC$.`, String.raw`לכן $AD=AE$, והמשולש $ADE$ שווה שוקיים (הבסיס שלו $DE$).`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון: $AD=5$, $DE=6$, $AB=14$. חשבו את שטח המקבילית $ABCD$.`,
      hints: [String.raw`הורידו גובה מ-$A$ לצלע $DC$. מה תפקידו במשולש שווה השוקיים $ADE$?`, String.raw`הגובה לבסיס $DE$ הוא גם תיכון, ולכן הוא מחלק את $DE$ לשני קטעים באורך $3$. חשבו אותו במשפט פיתגורס.`],
      check: { kind: 'numeric', answer: 56, verify: '14*sqrt(5^2-(6/2)^2)' },
      short: String.raw`הגובה $AH$ במשולש $ADE$ הוא גם תיכון: $AH=\sqrt{5^2-3^2}=4$, ושטח המקבילית $DC\cdot AH=14\cdot 4=56$.`,
      full: [String.raw`נוריד גובה $AH$ לצלע $DC$. במשולש שווה השוקיים $ADE$ הגובה לבסיס $DE$ הוא גם תיכון, ולכן $DH=HE=3$.`, String.raw`במשולש ישר הזווית $AHD$: $AH=\sqrt{AD^2-DH^2}=\sqrt{25-9}=4$.`, String.raw`$AH$ הוא גם גובה המקבילית לצלע $DC$, ו-$DC=AB=14$.`, String.raw`$S_{ABCD}=DC\cdot AH=14\cdot 4=56$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את היחס בין שטח המשולש $ABP$ לשטח המשולש $CEP$ (אפשר לענות כשבר).`,
      hints: [String.raw`$AB\parallel EC$. אילו זוויות שוות יש במשולשים $ABP$ ו-$CEP$?`, String.raw`$\triangle ABP\sim\triangle CEP$, ויחס הדמיון הוא $\dfrac{AB}{CE}$, כאשר $CE=DC-DE$.`],
      check: { kind: 'numeric', answer: 3.0625, verify: '(14/(14-6))^2' },
      short: String.raw`$CE=14-6=8$; $\triangle ABP\sim\triangle CEP$ ביחס $\dfrac{14}{8}=\dfrac{7}{4}$, ולכן יחס השטחים $\dfrac{49}{16}=3.0625$.`,
      full: [String.raw`$CE=DC-DE=14-6=8$.`, String.raw`$AB\parallel EC$, ולכן $\angle BAP=\angle ECP$ ו-$\angle ABP=\angle CEP$ (זוויות מתחלפות). לכן $\triangle ABP\sim\triangle CEP$ לפי ז.ז.`, String.raw`יחס הדמיון: $\dfrac{AB}{CE}=\dfrac{14}{8}=\dfrac{7}{4}$.`, String.raw`יחס השטחים שווה לריבוע יחס הדמיון: $\dfrac{S_{ABP}}{S_{CEP}}=\dfrac{49}{16}=3.0625$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את מרחק הנקודה $P$ מהצלע $AB$ (דייקו ל-2 ספרות אחרי הנקודה).`,
      hints: [String.raw`המרחקים של $P$ מ-$AB$ ומ-$EC$ הם גבהים מתאימים במשולשים הדומים, וסכומם הוא גובה המקבילית.`, String.raw`יחס הגבהים שווה ליחס הדמיון $7:4$, וסכומם $4$.`],
      check: { kind: 'numeric', answer: 2.545454545, verify: 'sqrt(5^2-(6/2)^2)*14/(14+(14-6))' },
      short: String.raw`הגבהים מ-$P$ במשולשים הדומים מתחלקים ביחס $7:4$ וסכומם $4$, ולכן המרחק מ-$AB$ הוא $4\cdot\dfrac{7}{11}=\dfrac{28}{11}\approx 2.55$.`,
      full: [String.raw`נסמן ב-$h_1$ את מרחק $P$ מ-$AB$ וב-$h_2$ את מרחק $P$ מ-$EC$. אלה גבהים מתאימים במשולשים הדומים $ABP$ ו-$CEP$.`, String.raw`יחס גבהים מתאימים במשולשים דומים שווה ליחס הדמיון: $\dfrac{h_1}{h_2}=\dfrac{7}{4}$.`, String.raw`$AB\parallel EC$, ולכן $h_1+h_2$ שווה למרחק בין הישרים, שהוא גובה המקבילית: $h_1+h_2=4$.`, String.raw`$h_1=4\cdot\dfrac{7}{7+4}=\dfrac{28}{11}\approx 2.55$.`],
    },
  ],
};

export const geoBagrutMix: ExerciseSet = {
  id: 'geo-bagrut-mix',
  questionnaire: '35581',
  title: 'גאומטריה: סט מסכם',
  topicIds: ['euclidean-geometry'],
  exercises: [e1, e2, e3, e4, e5x, e6, e7, e8, e9, e10x, e11x, e12],
};
