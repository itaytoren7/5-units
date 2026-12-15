import type { Exercise, ExerciseSet } from './types';

/**
 * סט: טריגונומטריה במרובעים (שאלון 35581).
 * טרפזים, מקביליות, מעוינים, דלתונים ומרובעים חסומים במעגל, בעזרת פירוק למשולשים ומשפטי הסינוסים והקוסינוסים.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות מלאות בסגנון בגרות.
 */

const T = 'trigonometry';
const TRI = ['trig-triangle-solutions'];
const GEO = ['trig-triangle-solutions', 'trig-geometry-problems'];

const e1: Exercise = {
  id: 'tpg-1',
  level: 1,
  topicId: T,
  subtopicIds: TRI,
  intro: String.raw`במקבילית $ABCD$ נתון: $AB=9$, $AD=6$ ו-$\angle BAD=70^\circ$.`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [9, 0], C: [11.0521, 5.6382], D: [2.0521, 5.6382] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '9' }, { from: 'A', to: 'D', label: '6' }], angles: [{ at: 'A', from: 'B', to: 'D', label: '70°' }] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 0], B: [9, 0], C: [11.0521, 5.6382], D: [2.0521, 5.6382] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '9' }, { from: 'A', to: 'D', label: '6' }, { from: 'B', to: 'D', dashed: true, accent: true }], angles: [{ at: 'A', from: 'B', to: 'D', label: '70°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את שטח המקבילית. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`האלכסון $BD$ מחלק את המקבילית לשני משולשים חופפים.`, String.raw`שטח המשולש $ABD$ הוא $\dfrac12\cdot AB\cdot AD\cdot\sin\angle BAD$.`, String.raw`שטח המקבילית הוא פעמיים שטח המשולש: $AB\cdot AD\cdot\sin\angle BAD$.`],
      check: { kind: 'numeric', answer: 50.7434015224, verify: '2*(1/2)*9*6*sin(70*pi/180)' },
      short: String.raw`שני משולשים חופפים: $S=2\cdot\dfrac12\cdot9\cdot6\cdot\sin70^\circ=54\sin70^\circ\approx50.74$.`,
      full: [String.raw`האלכסון $BD$ מחלק את המקבילית לשני משולשים חופפים, $ABD$ ו-$CDB$.`, String.raw`$S_{ABD}=\dfrac12\cdot AB\cdot AD\cdot\sin\angle BAD=\dfrac12\cdot9\cdot6\cdot\sin70^\circ=27\sin70^\circ$.`, String.raw`$S_{ABCD}=2\cdot27\sin70^\circ=54\sin70^\circ\approx54\cdot0.9397=50.74$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'tpg-2',
  level: 1,
  topicId: T,
  subtopicIds: TRI,
  intro: String.raw`במעוין $ABCD$ אורך הצלע הוא $10$ והזווית החדה היא $\angle BAD=50^\circ$.`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [10, 0], C: [16.4279, 7.6604], D: [6.4279, 7.6604] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '10' }, { from: 'A', to: 'C', dashed: true }], angles: [{ at: 'A', from: 'B', to: 'D', label: '50°' }] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 0], B: [10, 0], C: [16.4279, 7.6604], D: [6.4279, 7.6604], O: [8.2139, 3.8302] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '10' }, { from: 'A', to: 'C', dashed: true, accent: true }, { from: 'B', to: 'D', dashed: true }], angles: [{ at: 'O', from: 'A', to: 'B', right: true }, { at: 'A', from: 'B', to: 'O', label: '25°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך האלכסון הארוך $AC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`אלכסוני המעוין מאונכים זה לזה, חוצים זה את זה וחוצים את זוויות המעוין.`, String.raw`סמנו ב-$O$ את נקודת מפגש האלכסונים. במשולש ישר הזווית $AOB$: $\angle OAB=25^\circ$ והיתר הוא $AB=10$.`, String.raw`$AO=10\cos25^\circ$ ו-$AC=2\cdot AO$.`],
      check: { kind: 'numeric', answer: 18.1261557407, verify: '2*10*cos((50/2)*pi/180)' },
      short: String.raw`במשולש ישר הזווית $AOB$: $AO=10\cos25^\circ$, ולכן $AC=20\cos25^\circ\approx18.13$.`,
      full: [String.raw`נסמן ב-$O$ את נקודת מפגש האלכסונים. במעוין האלכסונים מאונכים זה לזה, חוצים זה את זה וחוצים את הזוויות.`, String.raw`לכן המשולש $AOB$ ישר זווית ($\angle AOB=90^\circ$), ו-$\angle OAB=\dfrac{50^\circ}{2}=25^\circ$.`, String.raw`$\cos25^\circ=\dfrac{AO}{AB}\ \Rightarrow\ AO=10\cos25^\circ\approx9.063$.`, String.raw`$AC=2\cdot AO=20\cos25^\circ\approx18.13$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'tpg-3',
  level: 1,
  topicId: T,
  subtopicIds: TRI,
  intro: String.raw`בדלתון $ABCD$ נתון: $AB=AD=5$, $CB=CD=8$ ו-$\angle ABC=110^\circ$.`,
  diagram: { kind: 'geo', points: { A: [0, 10.7871], B: [3.4845, 7.2013], C: [0, 0], D: [-3.4845, 7.2013] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '5' }, { from: 'B', to: 'C', label: '8' }, { from: 'A', to: 'C', dashed: true }], angles: [{ at: 'B', from: 'A', to: 'C', label: '110°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך האלכסון הראשי $AC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`התבוננו במשולש $ABC$: ידועות בו שתי צלעות והזווית שביניהן.`, String.raw`משפט הקוסינוסים: $AC^2=AB^2+BC^2-2\cdot AB\cdot BC\cdot\cos\angle ABC$.`, String.raw`שימו לב: $\cos110^\circ$ שלילי, ולכן האיבר האחרון מגדיל את הסכום.`],
      check: { kind: 'numeric', answer: 10.7871039425, verify: 'sqrt(5^2+8^2-2*5*8*cos(110*pi/180))' },
      short: String.raw`משפט הקוסינוסים במשולש $ABC$: $AC^2=25+64-80\cos110^\circ\approx116.36$, ולכן $AC\approx10.79$.`,
      full: [String.raw`במשולש $ABC$: $AB=5$, $BC=8$ והזווית שביניהן $110^\circ$.`, String.raw`לפי משפט הקוסינוסים: $AC^2=5^2+8^2-2\cdot5\cdot8\cdot\cos110^\circ=89-80\cos110^\circ$.`, String.raw`$\cos110^\circ\approx-0.3420$, ולכן $AC^2\approx89+27.36=116.36$.`, String.raw`$AC\approx\sqrt{116.36}\approx10.79$.`],
    },
  ],
};

const e4: Exercise = {
  id: 'tpg-4',
  level: 1,
  topicId: T,
  subtopicIds: TRI,
  intro: String.raw`בטרפז שווה-שוקיים $ABCD$ ($AB\parallel DC$, $AD=BC$) נתון: $DC=14$, $AB=8$ ו-$\angle ADC=62^\circ$. $AE$ הוא גובה הטרפז ($E$ על $DC$).`,
  diagram: { kind: 'geo', points: { D: [0, 0], C: [14, 0], B: [11, 5.6422], A: [3, 5.6422], E: [3, 0] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '8' }, { from: 'D', to: 'C', label: '14' }, { from: 'A', to: 'E', dashed: true }], angles: [{ at: 'D', from: 'C', to: 'A', label: '62°' }, { at: 'E', from: 'C', to: 'A', right: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גובה הטרפז $AE$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`בטרפז שווה-שוקיים שני הגבהים מהבסיס הקטן חותכים מהבסיס הגדול שני קטעים שווים בקצוות.`, String.raw`$DE=\dfrac{DC-AB}{2}$.`, String.raw`במשולש ישר הזווית $ADE$: $\tan62^\circ=\dfrac{AE}{DE}$.`],
      check: { kind: 'numeric', answer: 5.64217939604, verify: '((14-8)/2)*tan(62*pi/180)' },
      short: String.raw`$DE=\dfrac{14-8}{2}=3$, ובמשולש $ADE$: $AE=3\tan62^\circ\approx5.64$.`,
      full: [String.raw`נוריד גובה נוסף $BF$ ל-$DC$. המרובע $ABFE$ מלבן, ולכן $EF=AB=8$.`, String.raw`המשולשים $ADE$ ו-$BCF$ חופפים (טרפז שווה-שוקיים), ולכן $DE=FC=\dfrac{14-8}{2}=3$.`, String.raw`במשולש ישר הזווית $ADE$: $\tan62^\circ=\dfrac{AE}{DE}\ \Rightarrow\ AE=3\tan62^\circ$.`, String.raw`$AE\approx3\cdot1.8807=5.64$.`],
    },
  ],
};

const e5: Exercise = {
  id: 'tpg-5',
  level: 2,
  topicId: T,
  subtopicIds: TRI,
  intro: String.raw`במקבילית $ABCD$ נתון: $AB=10$, $AD=7$ ו-$\angle BAD=60^\circ$.`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [10, 0], C: [13.5, 6.0622], D: [3.5, 6.0622] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '10' }, { from: 'A', to: 'D', label: '7' }, { from: 'B', to: 'D', dashed: true }, { from: 'A', to: 'C', dashed: true }], angles: [{ at: 'A', from: 'B', to: 'D', label: '60°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך האלכסון $BD$.`,
      hints: [String.raw`במשולש $ABD$ ידועות שתי צלעות והזווית שביניהן.`, String.raw`משפט הקוסינוסים: $BD^2=AB^2+AD^2-2\cdot AB\cdot AD\cdot\cos60^\circ$.`],
      check: { kind: 'numeric', answer: 8.88819441732, verify: 'sqrt(10^2+7^2-2*10*7*cos(60*pi/180))' },
      short: String.raw`$BD^2=100+49-140\cdot\dfrac12=79$, ולכן $BD=\sqrt{79}\approx8.89$.`,
      full: [String.raw`במשולש $ABD$ לפי משפט הקוסינוסים: $BD^2=10^2+7^2-2\cdot10\cdot7\cdot\cos60^\circ$.`, String.raw`$BD^2=149-140\cdot\dfrac12=79$.`, String.raw`$BD=\sqrt{79}\approx8.89$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך האלכסון $AC$.`,
      hints: [String.raw`זוויות סמוכות במקבילית משלימות ל-$180^\circ$. מהי $\angle ABC$?`, String.raw`במשולש $ABC$: $AB=10$, $BC=AD=7$ ו-$\angle ABC=120^\circ$.`, String.raw`$AC^2=10^2+7^2-2\cdot10\cdot7\cdot\cos120^\circ$, ו-$\cos120^\circ=-\dfrac12$.`],
      check: { kind: 'numeric', answer: 14.7986485869, verify: 'sqrt(10^2+7^2-2*10*7*cos((180-60)*pi/180))' },
      short: String.raw`$\angle ABC=120^\circ$, ולכן $AC^2=149+70=219$ ו-$AC=\sqrt{219}\approx14.80$.`,
      full: [String.raw`זוויות סמוכות במקבילית משלימות ל-$180^\circ$: $\angle ABC=180^\circ-60^\circ=120^\circ$.`, String.raw`צלעות נגדיות במקבילית שוות: $BC=AD=7$.`, String.raw`במשולש $ABC$: $AC^2=10^2+7^2-2\cdot10\cdot7\cdot\cos120^\circ=149+70=219$.`, String.raw`$AC=\sqrt{219}\approx14.80$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הזווית $\angle ABD$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש $ABD$ ידועות כעת שלוש הצלעות והזווית $A$.`, String.raw`משפט הסינוסים: $\dfrac{AD}{\sin\angle ABD}=\dfrac{BD}{\sin60^\circ}$.`, String.raw`$AD$ היא הצלע הקצרה ביותר במשולש $ABD$, ולכן הזווית שמולה חדה.`],
      check: { kind: 'numeric', answer: 43.0039119428, verify: 'acos((10^2+(10^2+7^2-2*10*7*cos(60*pi/180))-7^2)/(2*10*sqrt(10^2+7^2-2*10*7*cos(60*pi/180))))*180/pi' },
      short: String.raw`משפט הסינוסים במשולש $ABD$: $\sin\angle ABD=\dfrac{7\sin60^\circ}{\sqrt{79}}\approx0.6820$, ולכן $\angle ABD\approx43.00^\circ$.`,
      full: [String.raw`במשולש $ABD$ לפי משפט הסינוסים: $\dfrac{AD}{\sin\angle ABD}=\dfrac{BD}{\sin\angle BAD}$.`, String.raw`$\sin\angle ABD=\dfrac{7\cdot\sin60^\circ}{\sqrt{79}}\approx\dfrac{6.0622}{8.8882}\approx0.6820$.`, String.raw`למשוואה שני פתרונות בין $0^\circ$ ל-$180^\circ$: $43.00^\circ$ ו-$137.00^\circ$. הזווית $\angle ABD$ נמצאת מול הצלע הקצרה ביותר במשולש ($AD=7$), ולכן היא חדה.`, String.raw`$\angle ABD\approx43.00^\circ$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'tpg-6',
  level: 2,
  topicId: T,
  subtopicIds: TRI,
  intro: String.raw`בטרפז $ABCD$ ($AB\parallel DC$) נתון: $DC=15$, $AD=7$, $\angle ADC=58^\circ$ ו-$\angle BCD=40^\circ$.`,
  diagram: { kind: 'geo', points: { D: [0, 0], C: [15, 0], B: [7.9253, 5.9363], A: [3.7094, 5.9363] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'D', to: 'C', label: '15' }, { from: 'A', to: 'D', label: '7' }], angles: [{ at: 'D', from: 'C', to: 'A', label: '58°' }, { at: 'C', from: 'B', to: 'D', label: '40°' }] },
  solutionDiagram: { kind: 'geo', points: { D: [0, 0], C: [15, 0], B: [7.9253, 5.9363], A: [3.7094, 5.9363], E: [3.7094, 0], F: [7.9253, 0] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'D', label: '7' }, { from: 'A', to: 'E', dashed: true, accent: true }, { from: 'B', to: 'F', dashed: true, accent: true }], angles: [{ at: 'D', from: 'C', to: 'A', label: '58°' }, { at: 'C', from: 'B', to: 'D', label: '40°' }, { at: 'E', from: 'C', to: 'A', right: true }, { at: 'F', from: 'C', to: 'B', right: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גובה הטרפז.`,
      hints: [String.raw`הורידו גובה $AE$ מ-$A$ לבסיס $DC$.`, String.raw`במשולש ישר הזווית $ADE$ היתר הוא $AD=7$ והזווית $D$ היא $58^\circ$: $\sin58^\circ=\dfrac{AE}{AD}$.`],
      check: { kind: 'numeric', answer: 5.93633667309, verify: '7*sin(58*pi/180)' },
      short: String.raw`במשולש $ADE$: $AE=7\sin58^\circ\approx5.94$.`,
      full: [String.raw`נוריד גובה $AE$ לבסיס $DC$. המשולש $ADE$ ישר זווית, והיתר שלו $AD=7$.`, String.raw`$\sin58^\circ=\dfrac{AE}{AD}\ \Rightarrow\ AE=7\sin58^\circ$.`, String.raw`$AE\approx7\cdot0.8480=5.94$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך השוק $BC$.`,
      hints: [String.raw`הורידו גובה $BF$ מ-$B$ לבסיס $DC$. מה אורכו?`, String.raw`$BF=AE$ (שני גבהים של אותו טרפז). במשולש ישר הזווית $BCF$: $\sin40^\circ=\dfrac{BF}{BC}$.`],
      check: { kind: 'numeric', answer: 9.2353004066, verify: '7*sin(58*pi/180)/sin(40*pi/180)' },
      short: String.raw`$BF=AE=7\sin58^\circ$, ובמשולש $BCF$: $BC=\dfrac{7\sin58^\circ}{\sin40^\circ}\approx9.24$.`,
      full: [String.raw`נוריד גובה $BF$ לבסיס $DC$. שני הגבהים של הטרפז שווים: $BF=AE=7\sin58^\circ\approx5.936$.`, String.raw`במשולש ישר הזווית $BCF$: $\sin40^\circ=\dfrac{BF}{BC}\ \Rightarrow\ BC=\dfrac{BF}{\sin40^\circ}$.`, String.raw`$BC\approx\dfrac{5.936}{0.6428}\approx9.24$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הבסיס הקטן $AB$.`,
      hints: [String.raw`$ABFE$ מלבן, ולכן $AB=EF$.`, String.raw`$EF=DC-DE-FC$.`, String.raw`$DE=7\cos58^\circ$, ו-$FC=\dfrac{BF}{\tan40^\circ}$.`],
      check: { kind: 'numeric', answer: 4.21591459336, tol: 0.01, verify: '15-7*cos(58*pi/180)-7*sin(58*pi/180)/tan(40*pi/180)' },
      short: String.raw`$AB=EF=15-7\cos58^\circ-\dfrac{7\sin58^\circ}{\tan40^\circ}\approx15-3.71-7.07=4.22$.`,
      full: [String.raw`במשולש $ADE$: $DE=7\cos58^\circ\approx3.709$.`, String.raw`במשולש $BCF$: $\tan40^\circ=\dfrac{BF}{FC}\ \Rightarrow\ FC=\dfrac{5.936}{\tan40^\circ}\approx7.075$.`, String.raw`$ABFE$ מלבן (שני גבהים בין ישרים מקבילים), ולכן $AB=EF$.`, String.raw`$AB=DC-DE-FC\approx15-3.709-7.075=4.22$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'tpg-7',
  level: 2,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`המרובע $ABCD$ חסום במעגל. נתון: $AB=7$, $BC=8$, $\angle ABC=110^\circ$ ו-$AD=DC$.`,
  diagram: { kind: 'geo', points: { A: [-2.3941, 6.5778], B: [0, 0], C: [8, 0], D: [7.5, 10.7111] }, polygons: [['A', 'B', 'C', 'D']], circles: [{ center: [4, 5.1805], radius: 6.545 }], segments: [{ from: 'A', to: 'B', label: '7' }, { from: 'B', to: 'C', label: '8' }, { from: 'A', to: 'C', dashed: true }], angles: [{ at: 'B', from: 'C', to: 'A', label: '110°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך האלכסון $AC$.`,
      hints: [String.raw`במשולש $ABC$ ידועות שתי צלעות והזווית שביניהן.`, String.raw`$AC^2=7^2+8^2-2\cdot7\cdot8\cdot\cos110^\circ$.`],
      check: { kind: 'numeric', answer: 12.3006607974, verify: 'sqrt(7^2+8^2-2*7*8*cos(110*pi/180))' },
      short: String.raw`משפט הקוסינוסים במשולש $ABC$: $AC^2=113-112\cos110^\circ\approx151.31$, ולכן $AC\approx12.30$.`,
      full: [String.raw`במשולש $ABC$: $AC^2=7^2+8^2-2\cdot7\cdot8\cdot\cos110^\circ=113-112\cos110^\circ$.`, String.raw`$\cos110^\circ\approx-0.3420$, ולכן $AC^2\approx113+38.31=151.31$.`, String.raw`$AC\approx12.30$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הצלע $AD$.`,
      hints: [String.raw`במרובע חסום במעגל סכום זוויות נגדיות הוא $180^\circ$. מהי $\angle ADC$?`, String.raw`המשולש $ADC$ שווה-שוקיים עם זווית ראש $70^\circ$, ולכן זוויות הבסיס שלו הן $55^\circ$.`, String.raw`משפט הסינוסים במשולש $ADC$: $\dfrac{AD}{\sin55^\circ}=\dfrac{AC}{\sin70^\circ}$ (או: הגובה לבסיס חוצה את זווית הראש).`],
      check: { kind: 'numeric', answer: 10.7227738256, verify: 'sqrt(7^2+8^2-2*7*8*cos(110*pi/180))*sin(55*pi/180)/sin((180-110)*pi/180)' },
      short: String.raw`$\angle ADC=180^\circ-110^\circ=70^\circ$, זוויות הבסיס $55^\circ$, ו-$AD=\dfrac{AC\sin55^\circ}{\sin70^\circ}\approx10.72$.`,
      full: [String.raw`במרובע חסום במעגל סכום זוויות נגדיות הוא $180^\circ$: $\angle ADC=180^\circ-110^\circ=70^\circ$.`, String.raw`$AD=DC$, ולכן במשולש $ADC$: $\angle DAC=\angle DCA=\dfrac{180^\circ-70^\circ}{2}=55^\circ$.`, String.raw`לפי משפט הסינוסים: $\dfrac{AD}{\sin55^\circ}=\dfrac{AC}{\sin70^\circ}\ \Rightarrow\ AD=\dfrac{12.30\cdot\sin55^\circ}{\sin70^\circ}$.`, String.raw`$AD\approx\dfrac{12.30\cdot0.8192}{0.9397}\approx10.72$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המרובע $ABCD$.`,
      hints: [String.raw`האלכסון $AC$ מחלק את המרובע לשני משולשים.`, String.raw`$S_{ABC}=\dfrac12\cdot7\cdot8\cdot\sin110^\circ$ ו-$S_{ADC}=\dfrac12\cdot AD\cdot DC\cdot\sin70^\circ$.`],
      check: { kind: 'numeric', answer: 80.3333253792, verify: '0.5*7*8*sin(110*pi/180)+(7^2+8^2-2*7*8*cos(110*pi/180))/(4*tan(35*pi/180))' },
      short: String.raw`$S=\dfrac12\cdot7\cdot8\cdot\sin110^\circ+\dfrac12\cdot10.72^2\cdot\sin70^\circ\approx26.31+54.02=80.33$.`,
      full: [String.raw`$S_{ABCD}=S_{ABC}+S_{ADC}$.`, String.raw`$S_{ABC}=\dfrac12\cdot7\cdot8\cdot\sin110^\circ=28\sin110^\circ\approx26.31$.`, String.raw`$S_{ADC}=\dfrac12\cdot AD\cdot DC\cdot\sin70^\circ=\dfrac12\cdot10.723^2\cdot\sin70^\circ\approx54.02$.`, String.raw`$S_{ABCD}\approx26.31+54.02=80.33$.`],
    },
  ],
};

const e8: Exercise = {
  id: 'tpg-8',
  level: 2,
  topicId: T,
  subtopicIds: TRI,
  intro: String.raw`בדלתון $ABCD$ נתון: $AB=AD=6$, $CB=CD$, $\angle BAD=100^\circ$ ו-$\angle BCD=50^\circ$.`,
  diagram: { kind: 'geo', points: { A: [0, 13.7134], B: [4.5963, 9.8567], C: [0, 0], D: [-4.5963, 9.8567] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '6' }, { from: 'B', to: 'D', dashed: true }], angles: [{ at: 'A', from: 'D', to: 'B', label: '100°' }, { at: 'C', from: 'B', to: 'D', label: '50°' }] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 13.7134], B: [4.5963, 9.8567], C: [0, 0], D: [-4.5963, 9.8567], M: [0, 9.8567] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '6' }, { from: 'B', to: 'D', dashed: true }, { from: 'A', to: 'C', dashed: true, accent: true }], angles: [{ at: 'M', from: 'B', to: 'A', right: true }, { at: 'A', from: 'M', to: 'B', label: '50°' }, { at: 'C', from: 'B', to: 'M', label: '25°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך האלכסון $BD$.`,
      hints: [String.raw`המשולש $ABD$ שווה-שוקיים עם זווית ראש $100^\circ$.`, String.raw`הגובה מ-$A$ ל-$BD$ חוצה את זווית הראש ואת הבסיס: $\dfrac{BD}{2}=6\sin50^\circ$.`],
      check: { kind: 'numeric', answer: 9.19253331743, verify: 'sqrt(6^2+6^2-2*6*6*cos(100*pi/180))' },
      short: String.raw`במשולש שווה-השוקיים $ABD$: $BD=2\cdot6\cdot\sin50^\circ\approx9.19$.`,
      full: [String.raw`האלכסון הראשי $AC$ של הדלתון מאונך ל-$BD$, חוצה אותו וחוצה את הזוויות $A$ ו-$C$. נסמן ב-$M$ את נקודת המפגש.`, String.raw`במשולש ישר הזווית $ABM$: $\angle BAM=50^\circ$, ולכן $BM=6\sin50^\circ\approx4.596$.`, String.raw`$BD=2\cdot BM=12\sin50^\circ\approx9.19$.`, String.raw`דרך אחרת: משפט הקוסינוסים, $BD^2=36+36-72\cos100^\circ\approx84.50$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הצלע $CB$.`,
      hints: [String.raw`גם המשולש $CBD$ שווה-שוקיים, והאלכסון $AC$ חוצה את הזווית $C$.`, String.raw`במשולש ישר הזווית $CBM$: $\angle BCM=25^\circ$ ו-$BM=\dfrac{BD}{2}$.`, String.raw`$\sin25^\circ=\dfrac{BM}{CB}$.`],
      check: { kind: 'numeric', answer: 10.8756934444, verify: '6*sin(50*pi/180)/sin(25*pi/180)' },
      short: String.raw`במשולש $CBM$: $CB=\dfrac{BM}{\sin25^\circ}=\dfrac{6\sin50^\circ}{\sin25^\circ}\approx10.88$.`,
      full: [String.raw`במשולש ישר הזווית $CBM$: $\angle BCM=\dfrac{50^\circ}{2}=25^\circ$ ו-$BM\approx4.596$.`, String.raw`$\sin25^\circ=\dfrac{BM}{CB}\ \Rightarrow\ CB=\dfrac{4.596}{\sin25^\circ}$.`, String.raw`$CB\approx\dfrac{4.596}{0.4226}\approx10.88$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח הדלתון.`,
      hints: [String.raw`הדלתון מורכב מהמשולשים $ABD$ ו-$CBD$.`, String.raw`$S_{ABD}=\dfrac12\cdot6\cdot6\cdot\sin100^\circ$ ו-$S_{CBD}=\dfrac12\cdot CB^2\cdot\sin50^\circ$.`],
      check: { kind: 'numeric', answer: 63.0306790607, verify: '0.5*(2*6*sin(50*pi/180))*(6*cos(50*pi/180)+6*sin(50*pi/180)/tan(25*pi/180))' },
      short: String.raw`$S=\dfrac12\cdot36\cdot\sin100^\circ+\dfrac12\cdot10.88^2\cdot\sin50^\circ\approx17.73+45.30=63.03$.`,
      full: [String.raw`$S_{ABD}=\dfrac12\cdot6\cdot6\cdot\sin100^\circ=18\sin100^\circ\approx17.73$.`, String.raw`$S_{CBD}=\dfrac12\cdot CB\cdot CD\cdot\sin50^\circ=\dfrac12\cdot10.876^2\cdot\sin50^\circ\approx45.30$.`, String.raw`$S_{ABCD}\approx17.73+45.30=63.03$.`, String.raw`בדיקה: בדלתון האלכסונים מאונכים, ולכן $S=\dfrac12\cdot BD\cdot AC$. $AC=AM+MC=6\cos50^\circ+\dfrac{4.596}{\tan25^\circ}\approx3.857+9.857=13.71$, ו-$\dfrac12\cdot9.193\cdot13.71\approx63.03$.`],
    },
  ],
};

const e9: Exercise = {
  id: 'tpg-9',
  level: 3,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`הטרפז $ABCD$ ($AB\parallel DC$) חסום במעגל שרדיוסו $R=10$. נתון: $\angle ADC=70^\circ$ ו-$\angle ACD=32^\circ$.`,
  diagram: { kind: 'geo', points: { D: [-9.7815, -2.0791], C: [9.7815, -2.0791], B: [6.1566, 7.8801], A: [-6.1566, 7.8801] }, polygons: [['A', 'B', 'C', 'D']], circles: [{ center: [0, 0], radius: 10 }], segments: [{ from: 'A', to: 'C', dashed: true }], angles: [{ at: 'D', from: 'C', to: 'A', label: '70°' }, { at: 'C', from: 'A', to: 'D', label: '32°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו שהטרפז $ABCD$ שווה-שוקיים.`,
      hints: [String.raw`מה ידוע על זוויות נגדיות במרובע חסום במעגל? ומה ידוע על הזוויות שליד שוק של טרפז?`, String.raw`$\angle A+\angle C=180^\circ$ (מרובע חסום) ו-$\angle A+\angle D=180^\circ$ (זוויות חד-צדדיות בין מקבילים).`],
      check: { kind: 'self' },
      short: String.raw`$\angle A+\angle C=180^\circ$ וגם $\angle A+\angle D=180^\circ$, לכן $\angle C=\angle D$: טרפז שזוויות הבסיס שלו שוות הוא שווה-שוקיים.`,
      full: [String.raw`המרובע $ABCD$ חסום במעגל, ולכן סכום זוויות נגדיות הוא $180^\circ$: $\angle DAB+\angle BCD=180^\circ$.`, String.raw`$AB\parallel DC$, ולכן הזוויות החד-צדדיות שליד השוק $AD$ משלימות ל-$180^\circ$: $\angle DAB+\angle ADC=180^\circ$.`, String.raw`משתי המשוואות: $\angle BCD=\angle ADC$.`, String.raw`טרפז שבו זוויות הבסיס שוות הוא טרפז שווה-שוקיים, ולכן $AD=BC$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך האלכסון $AC$.`,
      hints: [String.raw`המעגל חוסם גם את המשולש $ADC$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin\angle ADC}=2R$.`],
      check: { kind: 'numeric', answer: 18.7938524157, verify: '2*10*sin(70*pi/180)' },
      short: String.raw`במשולש $ADC$: $AC=2R\sin70^\circ=20\sin70^\circ\approx18.79$.`,
      full: [String.raw`המעגל הנתון חוסם את המשולש $ADC$ (שלושת קודקודיו על המעגל).`, String.raw`לפי משפט הסינוסים: $\dfrac{AC}{\sin\angle ADC}=2R\ \Rightarrow\ AC=20\sin70^\circ$.`, String.raw`$AC\approx20\cdot0.9397=18.79$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך השוק $AD$.`,
      hints: [String.raw`איזו זווית במשולש $ADC$ נמצאת מול הצלע $AD$?`, String.raw`$AD=2R\sin\angle ACD$.`],
      check: { kind: 'numeric', answer: 10.5983852847, verify: '2*10*sin(32*pi/180)' },
      short: String.raw`מול $AD$ נמצאת $\angle ACD=32^\circ$: $AD=20\sin32^\circ\approx10.60$.`,
      full: [String.raw`במשולש $ADC$ הזווית שמול הצלע $AD$ היא $\angle ACD=32^\circ$.`, String.raw`$\dfrac{AD}{\sin32^\circ}=2R\ \Rightarrow\ AD=20\sin32^\circ$.`, String.raw`$AD\approx20\cdot0.5299=10.60$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את אורך הבסיס $AB$.`,
      hints: [String.raw`לפי סעיף א', $\angle BCD=\angle ADC=70^\circ$. מהי $\angle ACB$?`, String.raw`$\angle ACB=70^\circ-32^\circ=38^\circ$, והמעגל חוסם גם את המשולש $ABC$.`, String.raw`$AB=2R\sin\angle ACB$.`],
      check: { kind: 'numeric', answer: 12.3132295065, verify: '2*10*sin((70-32)*pi/180)' },
      short: String.raw`$\angle ACB=70^\circ-32^\circ=38^\circ$, ולכן $AB=20\sin38^\circ\approx12.31$.`,
      full: [String.raw`הטרפז שווה-שוקיים, ולכן $\angle BCD=\angle ADC=70^\circ$.`, String.raw`$\angle ACB=\angle BCD-\angle ACD=70^\circ-32^\circ=38^\circ$.`, String.raw`המעגל חוסם את המשולש $ABC$, ומול הצלע $AB$ נמצאת $\angle ACB$: $AB=2R\sin38^\circ=20\sin38^\circ$.`, String.raw`$AB\approx20\cdot0.6157=12.31$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח הטרפז.`,
      hints: [String.raw`חסרים הבסיס $DC$ והגובה.`, String.raw`במשולש $ADC$: $\angle DAC=180^\circ-70^\circ-32^\circ=78^\circ$, ולכן $DC=20\sin78^\circ$.`, String.raw`הגובה מ-$A$ ל-$DC$ הוא $AD\cdot\sin70^\circ$.`],
      check: { kind: 'numeric', answer: 158.731023098, verify: '(2*10*sin(38*pi/180)+2*10*sin((180-70-32)*pi/180))/2*(2*10*sin(32*pi/180)*sin(70*pi/180))' },
      short: String.raw`$DC=20\sin78^\circ\approx19.56$, $h=AD\sin70^\circ\approx9.96$, ו-$S=\dfrac{(12.31+19.56)\cdot9.96}{2}\approx158.73$.`,
      full: [String.raw`במשולש $ADC$: $\angle DAC=180^\circ-70^\circ-32^\circ=78^\circ$, ולכן $DC=2R\sin78^\circ=20\sin78^\circ\approx19.563$.`, String.raw`נוריד גובה $AE$ ל-$DC$. במשולש ישר הזווית $ADE$: $AE=AD\cdot\sin70^\circ\approx10.598\cdot0.9397\approx9.959$.`, String.raw`$S=\dfrac{(AB+DC)\cdot AE}{2}\approx\dfrac{(12.313+19.563)\cdot9.959}{2}\approx158.73$.`, String.raw`בדיקה: בטרפז שווה-שוקיים $DC-AB=2\cdot AD\cos70^\circ$, ואכן $19.563-12.313=7.25$ ו-$2\cdot10.598\cdot0.3420\approx7.25$.`],
    },
  ],
};

const e10: Exercise = {
  id: 'tpg-10',
  level: 3,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`במקבילית $ABCD$ נתון: $AB=12$, האלכסון $BD=10$ ו-$\angle ABD=40^\circ$. האלכסונים נפגשים בנקודה $O$.`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [12, 0], C: [16.3396, 6.4279], D: [4.3396, 6.4279], O: [8.1698, 3.2139] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '12' }, { from: 'B', to: 'D', dashed: true }, { from: 'A', to: 'C', dashed: true }], angles: [{ at: 'B', from: 'D', to: 'A', label: '40°' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע $AD$.`,
      hints: [String.raw`במשולש $ABD$ ידועות שתי צלעות והזווית שביניהן.`, String.raw`$AD^2=AB^2+BD^2-2\cdot AB\cdot BD\cdot\cos40^\circ$.`],
      check: { kind: 'numeric', answer: 7.75560014773, verify: 'sqrt(12^2+10^2-2*12*10*cos(40*pi/180))' },
      short: String.raw`משפט הקוסינוסים במשולש $ABD$: $AD^2=244-240\cos40^\circ\approx60.15$, ולכן $AD\approx7.76$.`,
      full: [String.raw`במשולש $ABD$: $AD^2=12^2+10^2-2\cdot12\cdot10\cdot\cos40^\circ=244-240\cos40^\circ$.`, String.raw`$AD^2\approx244-183.85=60.15$.`, String.raw`$AD\approx7.76$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית $\angle BAD$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`משפט הסינוסים במשולש $ABD$: $\dfrac{BD}{\sin\angle BAD}=\dfrac{AD}{\sin40^\circ}$.`, String.raw`למשוואה $\sin\angle BAD=0.8288$ שני פתרונות. איזו צלע היא הארוכה ביותר במשולש $ABD$?`, String.raw`הצלע הארוכה ביותר היא $AB$, ולכן הזווית הגדולה ביותר היא $\angle ADB$; הזווית $\angle BAD$ חייבת להיות חדה.`],
      check: { kind: 'numeric', answer: 55.9761236778, verify: 'acos((12^2+(12^2+10^2-2*12*10*cos(40*pi/180))-10^2)/(2*12*sqrt(12^2+10^2-2*12*10*cos(40*pi/180))))*180/pi' },
      short: String.raw`$\sin\angle BAD=\dfrac{10\sin40^\circ}{7.756}\approx0.8288$, והזווית חדה (היא אינה מול הצלע הארוכה ביותר): $\angle BAD\approx55.98^\circ$.`,
      full: [String.raw`במשולש $ABD$ לפי משפט הסינוסים: $\dfrac{BD}{\sin\angle BAD}=\dfrac{AD}{\sin\angle ABD}$.`, String.raw`$\sin\angle BAD=\dfrac{10\cdot\sin40^\circ}{7.756}\approx0.8288$.`, String.raw`הפתרונות האפשריים: $55.98^\circ$ או $180^\circ-55.98^\circ=124.02^\circ$.`, String.raw`הצלע הארוכה ביותר במשולש היא $AB=12$, ולכן הזווית הגדולה ביותר היא $\angle ADB$. במשולש יש לכל היותר זווית קהה אחת, והיא הגדולה ביותר, ולכן $\angle BAD$ חדה: $\angle BAD\approx55.98^\circ$.`, String.raw`בדיקה במשפט הקוסינוסים: $\cos\angle BAD=\dfrac{12^2+60.15-10^2}{2\cdot12\cdot7.756}\approx0.5595$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המקבילית.`,
      hints: [String.raw`האלכסון $BD$ מחלק את המקבילית לשני משולשים חופפים.`, String.raw`$S_{ABD}=\dfrac12\cdot AB\cdot BD\cdot\sin40^\circ$.`],
      check: { kind: 'numeric', answer: 77.1345131624, verify: '2*0.5*12*10*sin(40*pi/180)' },
      short: String.raw`$S=2\cdot S_{ABD}=2\cdot\dfrac12\cdot12\cdot10\cdot\sin40^\circ=120\sin40^\circ\approx77.13$.`,
      full: [String.raw`$S_{ABD}=\dfrac12\cdot AB\cdot BD\cdot\sin\angle ABD=\dfrac12\cdot12\cdot10\cdot\sin40^\circ=60\sin40^\circ$.`, String.raw`האלכסון מחלק את המקבילית לשני משולשים חופפים: $S_{ABCD}=2\cdot60\sin40^\circ=120\sin40^\circ$.`, String.raw`$S_{ABCD}\approx120\cdot0.6428=77.13$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את אורך האלכסון $AC$.`,
      hints: [String.raw`התבוננו במשולש $ABC$: $BC=AD$, ו-$\angle ABC$ משלימה את $\angle BAD$ ל-$180^\circ$.`, String.raw`$AC^2=AB^2+BC^2-2\cdot AB\cdot BC\cdot\cos\angle ABC$, ו-$\cos(180^\circ-\alpha)=-\cos\alpha$.`],
      check: { kind: 'numeric', answer: 17.5584357875, verify: 'sqrt(2*(12^2+(12^2+10^2-2*12*10*cos(40*pi/180)))-10^2)' },
      short: String.raw`במשולש $ABC$: $\angle ABC=124.02^\circ$, $AC^2=144+60.15-2\cdot12\cdot7.756\cdot\cos124.02^\circ\approx308.30$, ולכן $AC\approx17.56$.`,
      full: [String.raw`במקבילית $BC=AD\approx7.756$ ו-$\angle ABC=180^\circ-\angle BAD\approx124.02^\circ$.`, String.raw`במשולש $ABC$: $AC^2=12^2+7.756^2-2\cdot12\cdot7.756\cdot\cos124.02^\circ$.`, String.raw`$\cos124.02^\circ=-\cos55.98^\circ\approx-0.5595$, ולכן $AC^2\approx144+60.15+104.15=308.30$.`, String.raw`$AC\approx17.56$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את הזווית החדה שבין האלכסונים (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`אלכסוני המקבילית חוצים זה את זה: $AO=\dfrac{AC}{2}$ ו-$BO=\dfrac{BD}{2}$.`, String.raw`במשולש $AOB$ ידועות שלוש הצלעות. מצאו את $\angle AOB$ במשפט הקוסינוסים.`, String.raw`אם $\angle AOB$ קהה, הזווית החדה בין האלכסונים היא $180^\circ-\angle AOB$.`],
      check: { kind: 'numeric', answer: 61.4743571529, verify: 'asin(2*12*10*sin(40*pi/180)/(10*sqrt(2*(12^2+(12^2+10^2-2*12*10*cos(40*pi/180)))-10^2)))*180/pi' },
      short: String.raw`במשולש $AOB$: $AO\approx8.779$, $BO=5$, $AB=12$; $\cos\angle AOB\approx-0.4776$, $\angle AOB\approx118.53^\circ$, והזווית החדה היא $\approx61.47^\circ$.`,
      full: [String.raw`אלכסוני המקבילית חוצים זה את זה: $AO=\dfrac{17.558}{2}\approx8.779$ ו-$BO=\dfrac{10}{2}=5$.`, String.raw`במשולש $AOB$ לפי משפט הקוסינוסים: $\cos\angle AOB=\dfrac{AO^2+BO^2-AB^2}{2\cdot AO\cdot BO}\approx\dfrac{77.07+25-144}{2\cdot8.779\cdot5}\approx-0.4776$.`, String.raw`$\angle AOB\approx118.53^\circ$ (זווית קהה).`, String.raw`הזווית החדה בין האלכסונים היא הזווית הצמודה: $180^\circ-118.53^\circ=61.47^\circ$.`, String.raw`בדיקה: שטח מרובע שווה ל-$\dfrac12\cdot AC\cdot BD\cdot\sin\theta$, כאשר $\theta$ הזווית בין האלכסונים: $\dfrac12\cdot17.558\cdot10\cdot\sin61.47^\circ\approx77.13$, כמו בסעיף ג'.`],
    },
  ],
};

const e11: Exercise = {
  id: 'tpg-11',
  level: 3,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`במעוין $ABCD$ אורך הצלע הוא $10$ ו-$\angle BAD=64^\circ$. הנקודה $E$ נמצאת על הצלע $BC$ כך ש-$BE=4$. הקטע $AE$ חותך את האלכסון $BD$ בנקודה $F$.`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [10, 0], C: [14.3837, 8.9879], D: [4.3837, 8.9879], E: [11.7535, 3.5952], F: [8.3953, 2.568] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '10' }, { from: 'B', to: 'E', label: '4' }, { from: 'A', to: 'E' }, { from: 'B', to: 'D', dashed: true }], angles: [{ at: 'A', from: 'B', to: 'D', label: '64°' }], dots: ['E', 'F'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך האלכסון $AC$.`,
      hints: [String.raw`אלכסוני המעוין מאונכים זה לזה וחוצים את זוויות המעוין.`, String.raw`אם $O$ נקודת מפגש האלכסונים, במשולש ישר הזווית $AOB$: $AO=10\cos32^\circ$.`],
      check: { kind: 'numeric', answer: 16.9609619231, verify: 'sqrt(10^2+10^2-2*10*10*cos((180-64)*pi/180))' },
      short: String.raw`$AC=2\cdot10\cdot\cos32^\circ\approx16.96$.`,
      full: [String.raw`נסמן ב-$O$ את נקודת מפגש האלכסונים. האלכסון $AC$ חוצה את הזווית $A$: $\angle OAB=32^\circ$, והאלכסונים מאונכים.`, String.raw`במשולש ישר הזווית $AOB$: $AO=AB\cos32^\circ=10\cos32^\circ\approx8.480$.`, String.raw`$AC=2\cdot AO\approx16.96$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הקטע $AE$.`,
      hints: [String.raw`מהי הזווית $\angle ABC$ במעוין?`, String.raw`$\angle ABE=180^\circ-64^\circ=116^\circ$. במשולש $ABE$ ידועות שתי צלעות והזווית שביניהן.`],
      check: { kind: 'numeric', answer: 12.2910411171, verify: 'sqrt(10^2+4^2-2*10*4*cos((180-64)*pi/180))' },
      short: String.raw`$\angle ABE=116^\circ$, $AE^2=100+16-80\cos116^\circ\approx151.07$, ולכן $AE\approx12.29$.`,
      full: [String.raw`זוויות סמוכות במעוין משלימות ל-$180^\circ$: $\angle ABC=180^\circ-64^\circ=116^\circ$.`, String.raw`במשולש $ABE$: $AE^2=10^2+4^2-2\cdot10\cdot4\cdot\cos116^\circ=116-80\cos116^\circ$.`, String.raw`$\cos116^\circ\approx-0.4384$, ולכן $AE^2\approx116+35.07=151.07$.`, String.raw`$AE\approx12.29$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הזווית $\angle BAE$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`משפט הסינוסים במשולש $ABE$: $\dfrac{BE}{\sin\angle BAE}=\dfrac{AE}{\sin116^\circ}$.`, String.raw`במשולש $ABE$ יש כבר זווית קהה ($116^\circ$), ולכן $\angle BAE$ חדה.`],
      check: { kind: 'numeric', answer: 17.0079142555, verify: 'atan(4*sin(64*pi/180)/(10+4*cos(64*pi/180)))*180/pi' },
      short: String.raw`$\sin\angle BAE=\dfrac{4\sin116^\circ}{12.291}\approx0.2925$, והזווית חדה: $\angle BAE\approx17.01^\circ$.`,
      full: [String.raw`במשולש $ABE$ לפי משפט הסינוסים: $\dfrac{BE}{\sin\angle BAE}=\dfrac{AE}{\sin\angle ABE}$.`, String.raw`$\sin\angle BAE=\dfrac{4\cdot\sin116^\circ}{12.291}\approx\dfrac{3.595}{12.291}\approx0.2925$.`, String.raw`במשולש $ABE$ הזווית $B$ קהה, ולכן שתי הזוויות האחרות חדות: $\angle BAE\approx17.01^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המרובע $AECD$.`,
      hints: [String.raw`$S_{AECD}=S_{ABCD}-S_{ABE}$.`, String.raw`$S_{ABCD}=10\cdot10\cdot\sin64^\circ$ ו-$S_{ABE}=\dfrac12\cdot10\cdot4\cdot\sin116^\circ$.`],
      check: { kind: 'numeric', answer: 71.9035237039, verify: '10*10*sin(64*pi/180)-0.5*10*4*sin((180-64)*pi/180)' },
      short: String.raw`$S=100\sin64^\circ-20\sin116^\circ=80\sin64^\circ\approx71.90$.`,
      full: [String.raw`שטח המעוין: $S_{ABCD}=AB\cdot AD\cdot\sin64^\circ=100\sin64^\circ\approx89.88$.`, String.raw`שטח המשולש $ABE$: $S_{ABE}=\dfrac12\cdot10\cdot4\cdot\sin116^\circ=20\sin116^\circ\approx17.98$.`, String.raw`$S_{AECD}=S_{ABCD}-S_{ABE}\approx89.88-17.98=71.90$.`, String.raw`הערה: $\sin116^\circ=\sin64^\circ$ (זוויות משלימות ל-$180^\circ$), ולכן השטח הוא בדיוק $80\sin64^\circ$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את אורך הקטע $BF$.`,
      hints: [String.raw`התבוננו במשולש $ABF$: ידועים בו הצלע $AB$ והזווית $\angle BAF$ מסעיף ג'.`, String.raw`האלכסון $BD$ חוצה את הזווית $B$ של המעוין: $\angle ABF=\dfrac{116^\circ}{2}=58^\circ$.`, String.raw`מצאו את $\angle AFB$ מסכום הזוויות במשולש, ואז משפט הסינוסים: $\dfrac{BF}{\sin\angle BAF}=\dfrac{AB}{\sin\angle AFB}$.`],
      check: { kind: 'numeric', answer: 3.02811008133, tol: 0.01, verify: '2*10*sin((64/2)*pi/180)*4/(4+10)' },
      short: String.raw`במשולש $ABF$: $\angle ABF=58^\circ$, $\angle BAF=17.01^\circ$, $\angle AFB=104.99^\circ$; $BF=\dfrac{10\sin17.01^\circ}{\sin104.99^\circ}\approx3.03$.`,
      full: [String.raw`האלכסון $BD$ חוצה את הזווית $B$ של המעוין: $\angle ABF=\dfrac{116^\circ}{2}=58^\circ$.`, String.raw`$\angle BAF=\angle BAE\approx17.01^\circ$, ולכן $\angle AFB=180^\circ-58^\circ-17.01^\circ=104.99^\circ$.`, String.raw`במשולש $ABF$ לפי משפט הסינוסים: $\dfrac{BF}{\sin17.01^\circ}=\dfrac{10}{\sin104.99^\circ}$.`, String.raw`$BF=\dfrac{10\cdot0.2925}{0.9660}\approx3.03$.`, String.raw`בדיקה בדמיון: $BE\parallel AD$, ולכן $\triangle BFE\sim\triangle DFA$ ו-$\dfrac{BF}{FD}=\dfrac{4}{10}$. מכאן $BF=\dfrac{4}{14}\cdot BD=\dfrac{4}{14}\cdot20\sin32^\circ\approx3.03$.`],
    },
  ],
};

const e12: Exercise = {
  id: 'tpg-12',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities-angle'],
  intro: String.raw`המרובע $ABCD$ חסום במעגל. נתון: $AB=6$, $BC=9$, $CD=8$ ו-$DA=5$. מסמנים $\angle ABC=\beta$.`,
  diagram: { kind: 'geo', points: { A: [-4.7731, -1.7373], B: [0.2128, -5.075], C: [4.0497, 3.0661], D: [-3.9493, 3.1944] }, polygons: [['A', 'B', 'C', 'D']], circles: [{ center: [0, 0], radius: 5.0795 }], segments: [{ from: 'A', to: 'B', label: '6' }, { from: 'B', to: 'C', label: '9' }, { from: 'C', to: 'D', label: '8' }, { from: 'D', to: 'A', label: '5' }], angles: [{ at: 'B', from: 'C', to: 'A', label: 'β' }] },
  solutionDiagram: { kind: 'geo', points: { A: [-4.7731, -1.7373], B: [0.2128, -5.075], C: [4.0497, 3.0661], D: [-3.9493, 3.1944] }, polygons: [['A', 'B', 'C', 'D']], circles: [{ center: [0, 0], radius: 5.0795 }], segments: [{ from: 'A', to: 'B', label: '6' }, { from: 'B', to: 'C', label: '9' }, { from: 'C', to: 'D', label: '8' }, { from: 'D', to: 'A', label: '5' }, { from: 'A', to: 'C', dashed: true, accent: true }], angles: [{ at: 'B', from: 'C', to: 'A', label: 'β' }, { at: 'D', from: 'A', to: 'C', label: '180°−β' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו הקשר בין $\cos\angle ADC$ ל-$\cos\beta$?`,
      hints: [String.raw`מה ידוע על סכום זוויות נגדיות במרובע חסום במעגל?`, String.raw`$\angle ADC=180^\circ-\beta$. היעזרו בקשר בין קוסינוסים של זוויות משלימות ל-$180^\circ$.`],
      check: { kind: 'choice', options: [String.raw`$\cos\angle ADC=\cos\beta$`, String.raw`$\cos\angle ADC=-\cos\beta$`, String.raw`$\cos\angle ADC=\sin\beta$`, String.raw`$\cos\angle ADC=1-\cos\beta$`], correct: 1 },
      short: String.raw`$\angle ADC=180^\circ-\beta$ (זוויות נגדיות במרובע חסום), ולכן $\cos\angle ADC=\cos(180^\circ-\beta)=-\cos\beta$.`,
      full: [String.raw`במרובע חסום במעגל סכום זוויות נגדיות הוא $180^\circ$: $\angle ADC=180^\circ-\beta$.`, String.raw`לפי הקשר בין זוויות משלימות ל-$180^\circ$: $\cos(180^\circ-\beta)=-\cos\beta$.`, String.raw`לכן $\cos\angle ADC=-\cos\beta$. (לעומת זאת $\sin\angle ADC=\sin\beta$.)`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $\beta$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`האלכסון $AC$ משותף למשולשים $ABC$ ו-$ADC$.`, String.raw`בטאו את $AC^2$ פעמיים במשפט הקוסינוסים: פעם במשולש $ABC$ ופעם במשולש $ADC$.`, String.raw`השוו: $36+81-108\cos\beta=64+25+80\cos\beta$.`],
      check: { kind: 'numeric', answer: 81.4347188924, verify: 'acos((6^2+9^2-8^2-5^2)/(2*6*9+2*8*5))*180/pi' },
      short: String.raw`$117-108\cos\beta=89+80\cos\beta\ \Rightarrow\ \cos\beta=\dfrac{28}{188}=\dfrac{7}{47}$, ולכן $\beta\approx81.43^\circ$.`,
      full: [String.raw`במשולש $ABC$: $AC^2=6^2+9^2-2\cdot6\cdot9\cdot\cos\beta=117-108\cos\beta$.`, String.raw`במשולש $ADC$: $AC^2=8^2+5^2-2\cdot8\cdot5\cdot\cos(180^\circ-\beta)=89+80\cos\beta$.`, String.raw`השוואה: $117-108\cos\beta=89+80\cos\beta\ \Rightarrow\ 188\cos\beta=28\ \Rightarrow\ \cos\beta=\dfrac{7}{47}\approx0.1489$.`, String.raw`$\beta$ היא זווית במשולש (בין $0^\circ$ ל-$180^\circ$), ולכן יש פתרון יחיד: $\beta\approx81.43^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך האלכסון $AC$.`,
      hints: [String.raw`הציבו את $\cos\beta$ שמצאתם באחד הביטויים ל-$AC^2$.`],
      check: { kind: 'numeric', answer: 10.045640528, verify: 'sqrt(8^2+5^2+2*8*5*(6^2+9^2-8^2-5^2)/(2*6*9+2*8*5))' },
      short: String.raw`$AC^2=117-108\cdot\dfrac{7}{47}\approx100.91$, ולכן $AC\approx10.05$.`,
      full: [String.raw`$AC^2=117-108\cos\beta=117-108\cdot\dfrac{7}{47}\approx117-16.09=100.91$.`, String.raw`$AC\approx10.05$.`, String.raw`בדיקה בביטוי השני: $89+80\cdot\dfrac{7}{47}\approx89+11.91=100.91$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המרובע $ABCD$.`,
      hints: [String.raw`$S_{ABCD}=S_{ABC}+S_{ADC}$.`, String.raw`$\sin(180^\circ-\beta)=\sin\beta$, ולכן $S=\dfrac12\cdot6\cdot9\cdot\sin\beta+\dfrac12\cdot8\cdot5\cdot\sin\beta$.`],
      check: { kind: 'numeric', answer: 46.4758001545, verify: 'sqrt((14-6)*(14-9)*(14-8)*(14-5))' },
      short: String.raw`$S=\dfrac12(54+40)\sin\beta=47\sin81.43^\circ\approx46.48$.`,
      full: [String.raw`$S_{ABC}=\dfrac12\cdot6\cdot9\cdot\sin\beta=27\sin\beta$.`, String.raw`$S_{ADC}=\dfrac12\cdot8\cdot5\cdot\sin(180^\circ-\beta)=20\sin\beta$, כי $\sin(180^\circ-\beta)=\sin\beta$.`, String.raw`$S_{ABCD}=47\sin\beta=47\sin81.43^\circ\approx47\cdot0.9888=46.48$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את רדיוס המעגל החוסם את המרובע.`,
      hints: [String.raw`המעגל חוסם גם את המשולש $ABC$.`, String.raw`משפט הסינוסים במשולש $ABC$: $\dfrac{AC}{\sin\beta}=2R$.`],
      check: { kind: 'numeric', answer: 5.07947257761, tol: 0.01, verify: 'sqrt(6^2+9^2-2*6*9*(7/47))/(2*sqrt(1-(7/47)^2))' },
      short: String.raw`במשולש $ABC$: $R=\dfrac{AC}{2\sin\beta}=\dfrac{10.05}{2\sin81.43^\circ}\approx5.08$.`,
      full: [String.raw`כל קודקודי המרובע על המעגל, ולכן המעגל חוסם גם את המשולש $ABC$.`, String.raw`לפי משפט הסינוסים: $\dfrac{AC}{\sin\beta}=2R$.`, String.raw`$R=\dfrac{10.046}{2\cdot0.9888}\approx5.08$.`],
    },
  ],
};

export const trigPolygons: ExerciseSet = {
  id: 'trig-polygons',
  questionnaire: '35581',
  title: 'טריגונומטריה במרובעים',
  topicIds: [T],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
