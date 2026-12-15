import type { Exercise, ExerciseSet } from './types';

/**
 * סט: משפט הסינוסים ומשפט הקוסינוסים (שאלון 35581).
 * פתרון משולש כללי, המקרה הדו-משמעי, רדיוס המעגל החוסם a/sin α = 2R ונוסחת השטח ½ab·sin γ.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות מלאות בסגנון בגרות.
 */

const T = 'trigonometry';
const S = ['trig-triangle-solutions'];
const SG = ['trig-triangle-solutions', 'trig-geometry-problems'];

const e1: Exercise = {
  id: 'tsc-1',
  level: 1,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`במשולש $ABC$ נתון: $BC=9$, $\angle A=48^\circ$, $\angle B=65^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [11.148, 0], C: [7.3444, 8.1568] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'B', to: 'C', label: '9' }], angles: [{ at: 'A', from: 'B', to: 'C', label: '48°' }, { at: 'B', from: 'C', to: 'A', label: '65°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע $AC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`נתונות צלע והזווית שמולה ($BC$ מול $\angle A$). איזה משפט מקשר צלעות לזוויות שמולן?`, String.raw`הצלע $AC$ נמצאת מול הזווית $B$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin B}=\dfrac{BC}{\sin A}$.`],
      check: { kind: 'numeric', answer: 10.97601679, verify: '9*sin(65*pi/180)/sin(48*pi/180)' },
      short: String.raw`משפט הסינוסים: $AC=\dfrac{9\sin 65^\circ}{\sin 48^\circ}\approx 10.98$.`,
      full: [String.raw`במשולש, היחס בין צלע לסינוס הזווית שמולה קבוע: $\dfrac{AC}{\sin B}=\dfrac{BC}{\sin A}$.`, String.raw`$\dfrac{AC}{\sin 65^\circ}=\dfrac{9}{\sin 48^\circ}\ \Rightarrow\ AC=\dfrac{9\sin 65^\circ}{\sin 48^\circ}$.`, String.raw`$AC\approx\dfrac{9\cdot 0.9063}{0.7431}\approx 10.98$.`, String.raw`בדיקת סבירות: $\angle B>\angle A$, ואכן $AC>BC$ (מול זווית גדולה יותר נמצאת צלע ארוכה יותר).`],
    },
  ],
};

const e2: Exercise = {
  id: 'tsc-2',
  level: 1,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`במשולש $ABC$ נתון: $AB=7$, $AC=10$, $\angle A=56^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [7, 0], C: [5.5919, 8.2904] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '7' }, { from: 'A', to: 'C', label: '10' }], angles: [{ at: 'A', from: 'B', to: 'C', label: '56°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`נתונות שתי צלעות והזווית שביניהן. משפט הסינוסים לא מתאים כאן, כי לא ידוע אף זוג של צלע והזווית שמולה.`, String.raw`משפט הקוסינוסים: $BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos A$.`],
      check: { kind: 'numeric', answer: 8.409101826, verify: 'sqrt(7^2+10^2-2*7*10*cos(56*pi/180))' },
      short: String.raw`משפט הקוסינוסים: $BC^2=49+100-140\cos 56^\circ\approx 70.71$, $BC\approx 8.41$.`,
      full: [String.raw`ידועות שתי צלעות והזווית הכלואה ביניהן, ולכן משתמשים במשפט הקוסינוסים: $BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos A$.`, String.raw`$BC^2=7^2+10^2-2\cdot7\cdot10\cdot\cos 56^\circ=149-140\cdot 0.5592\approx 70.71$.`, String.raw`$BC\approx\sqrt{70.71}\approx 8.41$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'tsc-3',
  level: 1,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`במשולש $ABC$ נתון: $AB=5$, $AC=7$, $BC=9$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [5, 0], C: [-0.7, 6.9649] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '5' }, { from: 'A', to: 'C', label: '7' }, { from: 'B', to: 'C', label: '9' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית הגדולה ביותר במשולש (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הזווית הגדולה ביותר נמצאת מול הצלע הארוכה ביותר.`, String.raw`הצלע הארוכה היא $BC$, ולכן מחפשים את $\angle A$.`, String.raw`משפט הקוסינוסים: $\cos A=\dfrac{AB^2+AC^2-BC^2}{2\cdot AB\cdot AC}$.`],
      check: { kind: 'numeric', answer: 95.73917048, verify: 'acos((5^2+7^2-9^2)/(2*5*7))*180/pi' },
      short: String.raw`מול $BC=9$: $\cos A=\dfrac{25+49-81}{70}=-0.1$, ולכן $\angle A\approx 95.74^\circ$.`,
      full: [String.raw`במשולש, מול הצלע הארוכה ביותר נמצאת הזווית הגדולה ביותר. הצלע הארוכה היא $BC=9$, ולכן הזווית המבוקשת היא $\angle A$.`, String.raw`ממשפט הקוסינוסים: $BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos A$, כלומר $\cos A=\dfrac{AB^2+AC^2-BC^2}{2\cdot AB\cdot AC}$.`, String.raw`$\cos A=\dfrac{25+49-81}{2\cdot5\cdot7}=\dfrac{-7}{70}=-0.1$.`, String.raw`הקוסינוס שלילי, ולכן הזווית קהה: $\angle A=\cos^{-1}(-0.1)\approx 95.74^\circ$.`],
    },
  ],
};

const e4: Exercise = {
  id: 'tsc-4',
  level: 1,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`המשולש $ABC$ חסום במעגל. נתון: $BC=12$, $\angle A=40^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [-1.6209, 9.1925], B: [-6, -7.1505], C: [6, -7.1505] }, polygons: [['A', 'B', 'C']], circles: [{ center: [0, 0], radius: 9.3343 }], segments: [{ from: 'B', to: 'C', label: '12' }], angles: [{ at: 'A', from: 'B', to: 'C', label: '40°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את רדיוס המעגל החוסם את המשולש. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`משפט הסינוסים קושר את היחס בין צלע לסינוס הזווית שמולה אל המעגל החוסם.`, String.raw`$\dfrac{BC}{\sin A}=2R$.`],
      check: { kind: 'numeric', answer: 9.334342961, verify: '12/(2*sin(40*pi/180))' },
      short: String.raw`$\dfrac{BC}{\sin A}=2R$, ולכן $R=\dfrac{12}{2\sin 40^\circ}\approx 9.33$.`,
      full: [String.raw`לפי משפט הסינוסים, בכל משולש $\dfrac{a}{\sin\alpha}=2R$, כאשר $R$ הוא רדיוס המעגל החוסם.`, String.raw`הצלע $BC$ נמצאת מול הזווית $A$: $\dfrac{12}{\sin 40^\circ}=2R$.`, String.raw`$R=\dfrac{12}{2\sin 40^\circ}=\dfrac{6}{0.6428}\approx 9.33$.`],
    },
  ],
};

const e5: Exercise = {
  id: 'tsc-5',
  level: 2,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`במשולש $ABC$ נתון: $AB=8$, $AC=11$, והזווית $A$ חדה. שטח המשולש הוא $33$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [8, 0], C: [7.2758, 8.25] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '8' }, { from: 'A', to: 'C', label: '11' }] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 0], B: [8, 0], C: [7.2758, 8.25], H: [7.9388, 0.6969] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '8' }, { from: 'A', to: 'C', label: '11' }, { from: 'B', to: 'C', label: '8.28' }, { from: 'A', to: 'H', dashed: true, accent: true }], angles: [{ at: 'A', from: 'B', to: 'C', label: '48.59°' }, { at: 'H', from: 'C', to: 'A', right: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית $A$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`איזו נוסחת שטח משתמשת בשתי צלעות ובזווית שביניהן?`, String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin A$. הציבו את הנתונים ובודדו את $\sin A$.`],
      check: { kind: 'numeric', answer: 48.59037789, verify: 'asin(2*33/(8*11))*180/pi' },
      short: String.raw`$33=\dfrac12\cdot8\cdot11\cdot\sin A\ \Rightarrow\ \sin A=0.75$, והזווית חדה: $\angle A\approx 48.59^\circ$.`,
      full: [String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin A$, כלומר $33=\dfrac12\cdot8\cdot11\cdot\sin A=44\sin A$.`, String.raw`$\sin A=\dfrac{33}{44}=0.75$.`, String.raw`למשוואה $\sin A=0.75$ שני פתרונות בין $0^\circ$ ל-$180^\circ$: $48.59^\circ$ ו-$131.41^\circ$. נתון שהזווית חדה, ולכן $\angle A\approx 48.59^\circ$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הצלע $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`עכשיו ידועות שתי צלעות והזווית שביניהן.`, String.raw`משפט הקוסינוסים: $BC^2=8^2+11^2-2\cdot8\cdot11\cdot\cos A$.`],
      check: { kind: 'numeric', answer: 8.28172339, verify: 'sqrt(8^2+11^2-2*8*11*sqrt(1-(2*33/(8*11))^2))' },
      short: String.raw`$BC^2=64+121-176\cos 48.59^\circ\approx 68.59$, $BC\approx 8.28$.`,
      full: [String.raw`משפט הקוסינוסים: $BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos A$.`, String.raw`$\cos 48.59^\circ\approx 0.6614$, ולכן $BC^2=64+121-176\cdot 0.6614\approx 68.59$.`, String.raw`$BC\approx 8.28$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הגובה לצלע $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`השטח ידוע, וגם אורך הצלע $BC$.`, String.raw`$S=\dfrac12\cdot BC\cdot h$, ולכן $h=\dfrac{2S}{BC}$.`],
      check: { kind: 'numeric', answer: 7.96935576, verify: '2*33/sqrt(8^2+11^2-2*8*11*cos(asin(0.75)))' },
      short: String.raw`$h=\dfrac{2S}{BC}=\dfrac{66}{8.28}\approx 7.97$.`,
      full: [String.raw`שטח המשולש שווה גם למחצית מכפלת הצלע $BC$ בגובה אליה: $S=\dfrac12\cdot BC\cdot h$.`, String.raw`$h=\dfrac{2S}{BC}=\dfrac{66}{8.2817}$.`, String.raw`$h\approx 7.97$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'tsc-6',
  level: 2,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`רוצים לבנות משולש $ABC$ שבו $AB=10$, $BC=7$ ו-$\angle A=35^\circ$. בשרטוט מוצגות הצלע $AB$ והקרן שיוצאת מ-$A$, שעליה נמצא הקודקוד $C$.`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [8.1915, 5.7358], P: [14.5, 0] }, segments: [{ from: 'A', to: 'B', label: '10' }, ['A', 'P']], angles: [{ at: 'A', from: 'P', to: 'B', label: '35°' }], hideNames: ['P'] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 0], B: [8.1915, 5.7358], P: [14.5, 0], 'C₁': [4.1789, 0], 'C₂': [12.2041, 0] }, segments: [{ from: 'A', to: 'B', label: '10' }, ['A', 'P'], { from: 'B', to: 'C₁', label: '7', accent: true }, { from: 'B', to: 'C₂', label: '7', accent: true }], angles: [{ at: 'A', from: 'P', to: 'B', label: '35°' }], hideNames: ['P'], dots: ['C₁', 'C₂'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\sin C$. דייקו ל-3 ספרות אחרי הנקודה.`,
      hints: [String.raw`ידועים צלע והזווית שמולה: $BC$ מול $\angle A$.`, String.raw`משפט הסינוסים: $\dfrac{AB}{\sin C}=\dfrac{BC}{\sin A}$.`],
      check: { kind: 'numeric', answer: 0.8193949091, verify: '10*sin(35*pi/180)/7' },
      short: String.raw`$\dfrac{10}{\sin C}=\dfrac{7}{\sin 35^\circ}\ \Rightarrow\ \sin C=\dfrac{10\sin 35^\circ}{7}\approx 0.819$.`,
      full: [String.raw`משפט הסינוסים: $\dfrac{AB}{\sin C}=\dfrac{BC}{\sin A}$ (הצלע $AB$ מול $\angle C$, הצלע $BC$ מול $\angle A$).`, String.raw`$\sin C=\dfrac{AB\cdot\sin A}{BC}=\dfrac{10\cdot\sin 35^\circ}{7}$.`, String.raw`$\sin C\approx\dfrac{10\cdot 0.5736}{7}\approx 0.819$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`כמה משולשים שונים מקיימים את הנתונים?`,
      hints: [String.raw`למשוואה $\sin C=0.819$ יש שני פתרונות בין $0^\circ$ ל-$180^\circ$: זווית חדה והזווית המשלימה אותה ל-$180^\circ$.`, String.raw`בדקו לכל אחד מהפתרונות אם $\angle A+\angle C<180^\circ$.`],
      check: { kind: 'choice', options: [String.raw`שני משולשים: $\angle C\approx 55.02^\circ$ או $\angle C\approx 124.98^\circ$`, String.raw`משולש אחד: $\angle C\approx 55.02^\circ$`, String.raw`משולש אחד: $\angle C\approx 124.98^\circ$`, String.raw`אין משולש כזה`], correct: 0 },
      short: String.raw`$\angle C\approx 55.02^\circ$ או $180^\circ-55.02^\circ=124.98^\circ$; בשני המקרים $\angle A+\angle C<180^\circ$, ולכן יש שני משולשים.`,
      full: [String.raw`$\sin C\approx 0.819$ נותן $\angle C\approx 55.02^\circ$ או $\angle C\approx 180^\circ-55.02^\circ=124.98^\circ$.`, String.raw`אפשרות ראשונה: $35^\circ+55.02^\circ=90.02^\circ<180^\circ$, ולכן קיים משולש כזה.`, String.raw`אפשרות שנייה: $35^\circ+124.98^\circ=159.98^\circ<180^\circ$, ולכן גם משולש כזה קיים.`, String.raw`זהו המקרה הדו-משמעי: נתונות שתי צלעות והזווית שמול הקצרה שבהן ($BC<AB$), ולכן ייתכנו שני משולשים. בשרטוט: מעגל שמרכזו $B$ ורדיוסו $7$ חותך את הקרן בשתי נקודות.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הצלע $AC$ במשולש שבו הזווית $C$ קהה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו קודם את הזווית $B$ במשולש הזה.`, String.raw`$\angle B=180^\circ-35^\circ-124.98^\circ$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin B}=\dfrac{BC}{\sin A}$.`],
      check: { kind: 'numeric', answer: 4.178914411, verify: '10*cos(35*pi/180)-sqrt(7^2-(10*sin(35*pi/180))^2)' },
      short: String.raw`$\angle B\approx 20.02^\circ$, ולכן $AC=\dfrac{7\sin 20.02^\circ}{\sin 35^\circ}\approx 4.18$.`,
      full: [String.raw`במשולש שבו $\angle C\approx 124.98^\circ$: $\angle B=180^\circ-35^\circ-124.98^\circ=20.02^\circ$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin B}=\dfrac{BC}{\sin A}\ \Rightarrow\ AC=\dfrac{7\sin 20.02^\circ}{\sin 35^\circ}$.`, String.raw`$AC\approx\dfrac{7\cdot 0.3424}{0.5736}\approx 4.18$.`, String.raw`להשוואה: במשולש השני ($\angle C\approx 55.02^\circ$, $\angle B\approx 89.98^\circ$) מתקבל $AC\approx 12.20$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'tsc-7',
  level: 2,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`במשולש $ABC$ נתון: $AB=6$, $BC=9$, $\angle A=70^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [2.0521, 5.6382], C: [9.0672, 0] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '6' }, { from: 'B', to: 'C', label: '9' }], angles: [{ at: 'A', from: 'C', to: 'B', label: '70°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית $C$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`ידועים צלע והזווית שמולה: $BC$ מול $\angle A$.`, String.raw`משפט הסינוסים: $\dfrac{AB}{\sin C}=\dfrac{BC}{\sin A}$.`, String.raw`$\sin C=\dfrac{6\sin 70^\circ}{9}$. בדקו איזה מהפתרונות אפשרי במשולש.`],
      check: { kind: 'numeric', answer: 38.78955642, verify: 'asin(6*sin(70*pi/180)/9)*180/pi' },
      short: String.raw`$\sin C=\dfrac{6\sin 70^\circ}{9}\approx 0.6265$, ולכן $\angle C\approx 38.79^\circ$ (הזווית הקהה נפסלת).`,
      full: [String.raw`משפט הסינוסים: $\dfrac{AB}{\sin C}=\dfrac{BC}{\sin A}\ \Rightarrow\ \sin C=\dfrac{6\cdot\sin 70^\circ}{9}\approx\dfrac{6\cdot 0.9397}{9}\approx 0.6265$.`, String.raw`הפתרונות בין $0^\circ$ ל-$180^\circ$: $\angle C\approx 38.79^\circ$ או $\angle C\approx 141.21^\circ$.`, String.raw`$70^\circ+141.21^\circ>180^\circ$, ולכן האפשרות השנייה נפסלת.`, String.raw`$\angle C\approx 38.79^\circ$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מדוע כאן, בלי לחשב דבר, אפשר לדעת מראש שהזווית $C$ חדה?`,
      hints: [String.raw`השוו בין הצלעות $AB$ ו-$BC$ ובין הזוויות שמולן.`, String.raw`במשולש, מול צלע קצרה יותר נמצאת זווית קטנה יותר.`],
      check: { kind: 'choice', options: [String.raw`כי $AB<BC$, ולכן $\angle C<\angle A=70^\circ$`, String.raw`כי $\sin C<1$`, String.raw`כי הזווית $A$ חדה, ולכן כל זוויות המשולש חדות`, String.raw`כי $AB<BC$, ולכן $\angle C>\angle A$`], correct: 0 },
      short: String.raw`$AB<BC$, ומול צלע קצרה יותר נמצאת זווית קטנה יותר: $\angle C<\angle A=70^\circ$, ולכן $C$ חדה.`,
      full: [String.raw`הצלע $AB=6$ נמצאת מול $\angle C$, והצלע $BC=9$ מול $\angle A$.`, String.raw`במשולש, מול צלע קצרה יותר נמצאת זווית קטנה יותר. $AB<BC$, ולכן $\angle C<\angle A=70^\circ$.`, String.raw`מכאן ש-$\angle C$ חדה, ויש משולש אחד בלבד. המקרה הדו-משמעי ייתכן רק כאשר הזווית הנתונה נמצאת מול הצלע הקצרה מבין השתיים.`, String.raw`שימו לב: $\sin C<1$ לא מספיק (גם לזווית קהה יש סינוס קטן מ-$1$), וזווית חדה אחת במשולש לא מחייבת שכל הזוויות חדות.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש $ABC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`לנוסחת השטח דרושות שתי צלעות והזווית שביניהן. בין $AB$ ל-$BC$ נמצאת הזווית $B$.`, String.raw`$\angle B=180^\circ-70^\circ-38.79^\circ$, ו-$S=\dfrac12\cdot AB\cdot BC\cdot\sin B$.`],
      check: { kind: 'numeric', answer: 25.5611156, verify: '0.5*6*sin(70*pi/180)*(6*cos(70*pi/180)+sqrt(9^2-(6*sin(70*pi/180))^2))' },
      short: String.raw`$\angle B\approx 71.21^\circ$, $S=\dfrac12\cdot6\cdot9\cdot\sin 71.21^\circ\approx 25.56$.`,
      full: [String.raw`$\angle B=180^\circ-70^\circ-38.79^\circ=71.21^\circ$.`, String.raw`הזווית $B$ כלואה בין הצלעות $AB$ ו-$BC$, ולכן $S=\dfrac12\cdot AB\cdot BC\cdot\sin B$.`, String.raw`$S=\dfrac12\cdot6\cdot9\cdot\sin 71.21^\circ\approx 27\cdot 0.9467\approx 25.56$.`],
    },
  ],
};

const e8: Exercise = {
  id: 'tsc-8',
  level: 2,
  topicId: T,
  subtopicIds: S,
  intro: String.raw`המשולש $ABC$ חסום במעגל שמרכזו $O$ ורדיוסו $R=6$. נתון: $\angle A=50^\circ$, $\angle B=72^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-1.4515, 5.8218], B: [-4.5963, -3.8567], C: [4.5963, -3.8567] }, polygons: [['A', 'B', 'C']], circles: [{ center: 'O', radius: 6 }], segments: [{ from: 'O', to: 'C', dashed: true, label: '6' }], angles: [{ at: 'A', from: 'B', to: 'C', label: '50°' }, { at: 'B', from: 'C', to: 'A', label: '72°' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`איך משפט הסינוסים קושר צלע, את הזווית שמולה ואת רדיוס המעגל החוסם?`, String.raw`$\dfrac{BC}{\sin A}=2R$.`],
      check: { kind: 'numeric', answer: 9.192533317, verify: '2*6*sin(50*pi/180)' },
      short: String.raw`$BC=2R\sin A=12\sin 50^\circ\approx 9.19$.`,
      full: [String.raw`לפי משפט הסינוסים: $\dfrac{BC}{\sin A}=2R$.`, String.raw`$BC=2R\sin A=2\cdot6\cdot\sin 50^\circ$.`, String.raw`$BC\approx 12\cdot 0.7660\approx 9.19$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו שבכל משולש שזוויותיו $\alpha$, $\beta$, $\gamma$ ורדיוס המעגל החוסם אותו $R$, השטח הוא $S=2R^2\sin\alpha\sin\beta\sin\gamma$.`,
      hints: [String.raw`התחילו מהנוסחה $S=\dfrac12ab\sin\gamma$.`, String.raw`הביעו את $a$ ואת $b$ באמצעות $R$ והזוויות שמולן: $a=2R\sin\alpha$, $b=2R\sin\beta$.`],
      check: { kind: 'self' },
      short: String.raw`$S=\dfrac12ab\sin\gamma=\dfrac12\cdot2R\sin\alpha\cdot2R\sin\beta\cdot\sin\gamma=2R^2\sin\alpha\sin\beta\sin\gamma$.`,
      full: [String.raw`נסמן ב-$a$ וב-$b$ את הצלעות שמול $\alpha$ ומול $\beta$. הזווית שביניהן היא $\gamma$, ולכן $S=\dfrac12ab\sin\gamma$.`, String.raw`לפי משפט הסינוסים: $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=2R$, כלומר $a=2R\sin\alpha$ ו-$b=2R\sin\beta$.`, String.raw`הצבה: $S=\dfrac12\cdot2R\sin\alpha\cdot2R\sin\beta\cdot\sin\gamma=2R^2\sin\alpha\sin\beta\sin\gamma$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש $ABC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו את הזווית השלישית: $\angle C=180^\circ-50^\circ-72^\circ$.`, String.raw`הציבו בנוסחה מסעיף ב, או חשבו את $AC=2R\sin B$ והשתמשו ב-$S=\dfrac12\cdot BC\cdot AC\cdot\sin C$.`],
      check: { kind: 'numeric', answer: 44.48496693, verify: '0.5*(2*6*sin(50*pi/180))*(2*6*sin(72*pi/180))*sin((180-50-72)*pi/180)' },
      short: String.raw`$\angle C=58^\circ$, $S=2\cdot36\cdot\sin 50^\circ\sin 72^\circ\sin 58^\circ\approx 44.48$.`,
      full: [String.raw`$\angle C=180^\circ-50^\circ-72^\circ=58^\circ$.`, String.raw`לפי סעיף ב: $S=2R^2\sin A\sin B\sin C=2\cdot36\cdot\sin 50^\circ\cdot\sin 72^\circ\cdot\sin 58^\circ$.`, String.raw`$S\approx 72\cdot 0.7660\cdot 0.9511\cdot 0.8480\approx 44.48$.`, String.raw`בדיקה בדרך אחרת: $AC=12\sin 72^\circ\approx 11.41$, ו-$\dfrac12\cdot 9.19\cdot 11.41\cdot\sin 58^\circ\approx 44.48$.`],
    },
  ],
};

const e9: Exercise = {
  id: 'tsc-9',
  level: 3,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במשולש $ABC$ נתון: $AB=12$, $AC=9$, $\angle A=60^\circ$. $AD$ הוא חוצה הזווית $A$ (הנקודה $D$ על הצלע $BC$), ראו שרטוט.`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [12, 0], C: [4.5, 7.7942], D: [7.7143, 4.4538] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '12' }, { from: 'A', to: 'C', label: '9' }, { from: 'A', to: 'D', dashed: true }], angles: [{ at: 'A', from: 'B', to: 'D', label: '30°' }, { at: 'A', from: 'D', to: 'C', label: '30°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש $ABC$ ידועות שתי צלעות והזווית שביניהן.`, String.raw`משפט הקוסינוסים: $BC^2=12^2+9^2-2\cdot12\cdot9\cdot\cos 60^\circ$.`],
      check: { kind: 'numeric', answer: 10.81665383, verify: 'sqrt(12^2+9^2-2*12*9*cos(60*pi/180))' },
      short: String.raw`$BC^2=144+81-216\cdot\dfrac12=117$, $BC=\sqrt{117}\approx 10.82$.`,
      full: [String.raw`משפט הקוסינוסים במשולש $ABC$: $BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos A$.`, String.raw`$BC^2=144+81-2\cdot12\cdot9\cdot\dfrac12=225-108=117$.`, String.raw`$BC=\sqrt{117}\approx 10.82$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית $B$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`עכשיו ידוע זוג של צלע והזווית שמולה: $BC$ ו-$\angle A$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin B}=\dfrac{BC}{\sin A}$.`, String.raw`$AC$ היא הצלע הקצרה ביותר במשולש, ולכן הזווית $B$ שמולה חדה.`],
      check: { kind: 'numeric', answer: 46.10211375, verify: 'acos((12^2+117-9^2)/(2*12*sqrt(117)))*180/pi' },
      short: String.raw`$\sin B=\dfrac{9\sin 60^\circ}{\sqrt{117}}\approx 0.7206$, ו-$B$ חדה (מול הצלע הקצרה): $\angle B\approx 46.10^\circ$.`,
      full: [String.raw`משפט הסינוסים: $\dfrac{AC}{\sin B}=\dfrac{BC}{\sin A}\ \Rightarrow\ \sin B=\dfrac{9\cdot\sin 60^\circ}{\sqrt{117}}\approx 0.7206$.`, String.raw`הפתרונות האפשריים: $46.10^\circ$ או $133.90^\circ$.`, String.raw`$AC=9$ היא הצלע הקצרה ביותר במשולש, ולכן מולה הזווית הקטנה ביותר, והיא בהכרח חדה. לכן $\angle B\approx 46.10^\circ$.`, String.raw`בדיקה במשפט הקוסינוסים: $\cos B=\dfrac{144+117-81}{2\cdot12\cdot\sqrt{117}}\approx 0.6934$, ואכן $\angle B\approx 46.10^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך חוצה הזווית $AD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`התבוננו במשולש $ABD$: ידועות בו הצלע $AB$ ושתי זוויות.`, String.raw`$\angle BAD=30^\circ$, ולכן $\angle ADB=180^\circ-30^\circ-\angle B$.`, String.raw`משפט הסינוסים במשולש $ABD$: $\dfrac{AD}{\sin B}=\dfrac{AB}{\sin\angle ADB}$.`],
      check: { kind: 'numeric', answer: 8.907689867, verify: '2*12*9*cos(30*pi/180)/(12+9)' },
      short: String.raw`במשולש $ABD$: $\angle ADB\approx 103.90^\circ$, $AD=\dfrac{12\sin 46.10^\circ}{\sin 103.90^\circ}\approx 8.91$.`,
      full: [String.raw`$AD$ חוצה את הזווית $A$, ולכן $\angle BAD=30^\circ$.`, String.raw`במשולש $ABD$: $\angle ADB=180^\circ-30^\circ-46.10^\circ=103.90^\circ$.`, String.raw`משפט הסינוסים במשולש $ABD$: $\dfrac{AD}{\sin B}=\dfrac{AB}{\sin\angle ADB}\ \Rightarrow\ AD=\dfrac{12\cdot\sin 46.10^\circ}{\sin 103.90^\circ}$.`, String.raw`$AD\approx\dfrac{12\cdot 0.7206}{0.9707}\approx 8.91$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המשולש $ADC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש $ADC$ ידועות עכשיו שתי צלעות והזווית שביניהן.`, String.raw`$S_{ADC}=\dfrac12\cdot AC\cdot AD\cdot\sin 30^\circ$.`],
      check: { kind: 'numeric', answer: 20.0423022, verify: '0.5*12*9*sin(60*pi/180)*9/(12+9)' },
      short: String.raw`$S_{ADC}=\dfrac12\cdot9\cdot8.91\cdot\sin 30^\circ\approx 20.04$.`,
      full: [String.raw`במשולש $ADC$: $AC=9$, $AD\approx 8.908$, והזווית שביניהן $\angle DAC=30^\circ$.`, String.raw`$S_{ADC}=\dfrac12\cdot AC\cdot AD\cdot\sin 30^\circ=\dfrac12\cdot9\cdot 8.908\cdot\dfrac12$.`, String.raw`$S_{ADC}\approx 20.04$.`, String.raw`בדיקה: $S_{ABD}=\dfrac12\cdot12\cdot 8.908\cdot\dfrac12\approx 26.72$, והסכום $46.77$ שווה ל-$S_{ABC}=\dfrac12\cdot12\cdot9\cdot\sin 60^\circ\approx 46.77$.`],
    },
  ],
};

const e10: Exercise = {
  id: 'tsc-10',
  level: 3,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`נתונים: $\angle B=40^\circ$, $AB=13$, $AC=10$. יש שני משולשים שונים $ABC$ שמקיימים את הנתונים: באחד הזווית $C$ חדה, ובאחר היא קהה. בשרטוט מוצגות הצלע $AB$ והקרן שיוצאת מ-$B$, שעליה נמצא הקודקוד $C$.`,
  diagram: { kind: 'geo', points: { B: [0, 0], A: [9.9586, 8.3562], P: [18, 0] }, segments: [{ from: 'B', to: 'A', label: '13' }, ['B', 'P']], angles: [{ at: 'B', from: 'P', to: 'A', label: '40°' }], hideNames: ['P'] },
  solutionDiagram: { kind: 'geo', points: { B: [0, 0], A: [9.9586, 8.3562], P: [18, 0], 'C₁': [15.4516, 0], 'C₂': [4.4656, 0], H: [9.9586, 0] }, segments: [{ from: 'B', to: 'A', label: '13' }, ['B', 'P'], { from: 'A', to: 'C₁', label: '10', accent: true }, { from: 'A', to: 'C₂', label: '10', accent: true }, { from: 'A', to: 'H', dashed: true }], angles: [{ at: 'B', from: 'P', to: 'A', label: '40°' }, { at: 'H', from: 'P', to: 'A', right: true }], hideNames: ['P'], dots: ['C₁', 'C₂'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית $C$ במשולש שבו היא קהה (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`ידועים צלע והזווית שמולה: $AC$ מול $\angle B$.`, String.raw`משפט הסינוסים: $\dfrac{AB}{\sin C}=\dfrac{AC}{\sin B}$.`, String.raw`לזווית חדה ולזווית המשלימה אותה ל-$180^\circ$ יש אותו סינוס.`],
      check: { kind: 'numeric', answer: 123.3191419, verify: '180-asin(13*sin(40*pi/180)/10)*180/pi' },
      short: String.raw`$\sin C=\dfrac{13\sin 40^\circ}{10}\approx 0.8356$: $\angle C\approx 56.68^\circ$ או $\angle C\approx 123.32^\circ$. הקהה: $123.32^\circ$.`,
      full: [String.raw`משפט הסינוסים: $\dfrac{AB}{\sin C}=\dfrac{AC}{\sin B}\ \Rightarrow\ \sin C=\dfrac{13\cdot\sin 40^\circ}{10}\approx 0.8356$.`, String.raw`הזווית החדה: $\angle C\approx 56.68^\circ$. הזווית הקהה: $\angle C\approx 180^\circ-56.68^\circ=123.32^\circ$.`, String.raw`שתי האפשרויות מתאימות למשולש, כי $40^\circ+123.32^\circ<180^\circ$.`, String.raw`במשולש שבו $C$ קהה: $\angle C\approx 123.32^\circ$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את רדיוס המעגל החוסם את המשולש $ABC$, והסבירו מדוע הוא זהה בשני המשולשים. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$\dfrac{a}{\sin\alpha}=2R$ לכל זוג של צלע והזווית שמולה.`, String.raw`בחרו בזוג שמשותף לשני המשולשים: $AC$ ו-$\angle B$.`],
      check: { kind: 'numeric', answer: 7.778619134, verify: '10/(2*sin(40*pi/180))' },
      short: String.raw`$2R=\dfrac{AC}{\sin B}=\dfrac{10}{\sin 40^\circ}$, $R\approx 7.78$. $AC$ ו-$\angle B$ משותפים לשני המשולשים, ולכן $R$ זהה.`,
      full: [String.raw`לפי משפט הסינוסים: $\dfrac{AC}{\sin B}=2R$.`, String.raw`$R=\dfrac{10}{2\sin 40^\circ}=\dfrac{5}{0.6428}\approx 7.78$.`, String.raw`הצלע $AC=10$ והזווית $\angle B=40^\circ$ זהות בשני המשולשים, ולכן גם $R$ זהה בשניהם.`, String.raw`אפשר לראות זאת גם מהזוג השני: $\dfrac{AB}{\sin C}=2R$, ו-$\sin 56.68^\circ=\sin 123.32^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההפרש בין שטחי שני המשולשים. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`בכל אחד מהמשולשים מצאו את הזווית $A$, הזווית שבין הצלעות $AB$ ו-$AC$.`, String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin A=65\sin A$.`, String.raw`הזוויות הן $\angle A\approx 83.32^\circ$ ו-$\angle A\approx 16.68^\circ$.`],
      check: { kind: 'numeric', answer: 45.90098929, verify: '13*sin(40*pi/180)*sqrt(10^2-(13*sin(40*pi/180))^2)' },
      short: String.raw`$S_1=65\sin 83.32^\circ\approx 64.56$, $S_2=65\sin 16.68^\circ\approx 18.66$. ההפרש: $\approx 45.90$.`,
      full: [String.raw`כאשר $\angle C\approx 56.68^\circ$: $\angle A=180^\circ-40^\circ-56.68^\circ=83.32^\circ$, ו-$S_1=\dfrac12\cdot13\cdot10\cdot\sin 83.32^\circ\approx 64.56$.`, String.raw`כאשר $\angle C\approx 123.32^\circ$: $\angle A=180^\circ-40^\circ-123.32^\circ=16.68^\circ$, ו-$S_2=\dfrac12\cdot13\cdot10\cdot\sin 16.68^\circ\approx 18.66$.`, String.raw`ההפרש: $S_1-S_2\approx 64.56-18.66=45.90$.`, String.raw`בדיקה: ההפרש הוא שטח המשולש שווה-השוקיים שקודקודיו $A$ ושני המקומות האפשריים של $C$: שוקיים $10$ וזווית ראש $83.32^\circ-16.68^\circ=66.64^\circ$, כלומר $\dfrac12\cdot10\cdot10\cdot\sin 66.64^\circ\approx 45.90$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`משנים את אורך הצלע $AC$, בלי לשנות את $AB=13$ ואת $\angle B=40^\circ$. מהו האורך הקטן ביותר של $AC$ שעבורו קיים משולש $ABC$? דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`כתבו את $\sin C$ באמצעות $AC$. אילו ערכים יכול סינוס של זווית לקבל?`, String.raw`$\sin C=\dfrac{13\sin 40^\circ}{AC}\le 1$.`],
      check: { kind: 'numeric', answer: 8.356238926, verify: '13*sin(40*pi/180)' },
      short: String.raw`$\sin C=\dfrac{13\sin 40^\circ}{AC}\le1\ \Rightarrow\ AC\ge13\sin 40^\circ\approx 8.36$ (אז $\angle C=90^\circ$).`,
      full: [String.raw`לפי משפט הסינוסים: $\sin C=\dfrac{AB\cdot\sin B}{AC}=\dfrac{13\sin 40^\circ}{AC}$.`, String.raw`סינוס של זווית אינו גדול מ-$1$, ולכן $\dfrac{13\sin 40^\circ}{AC}\le 1$, כלומר $AC\ge 13\sin 40^\circ$.`, String.raw`האורך הקטן ביותר: $AC=13\sin 40^\circ\approx 8.36$. במקרה הזה $\sin C=1$, כלומר $\angle C=90^\circ$, ויש משולש אחד בלבד.`, String.raw`משמעות גאומטרית: זהו המרחק של $A$ מהקרן (הגובה מ-$A$). אם $AC$ קצר ממנו, הצלע $AC$ אינה מגיעה אל הקרן ואין משולש.`],
    },
  ],
};

const e11: Exercise = {
  id: 'tsc-11',
  level: 3,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`שתי תחנות תצפית, $A$ ו-$B$, נמצאות על קו חוף ישר, במרחק $400$ מטר זו מזו. סירה נמצאת בים בנקודה $C$. נמדדו הזוויות $\angle CAB=62^\circ$ ו-$\angle CBA=75^\circ$. מזח נמצא בנקודה $D$ על קו החוף, בין $A$ ל-$B$, במרחק $150$ מטר מ-$A$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [400, 0], C: [265.97, 500.21], D: [150, 0] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'C', to: 'D', dashed: true }, { from: 'A', to: 'D', label: '150' }, { from: 'D', to: 'B', label: '250' }], angles: [{ at: 'A', from: 'B', to: 'C', label: '62°' }, { at: 'B', from: 'C', to: 'A', label: '75°' }], dots: ['D'] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 0], B: [400, 0], C: [265.97, 500.21], D: [150, 0], H: [265.97, 0] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'C', to: 'D', dashed: true, label: '513.48' }, { from: 'C', to: 'H', dashed: true, accent: true, label: '500.21' }, { from: 'A', to: 'C', label: '566.53' }], angles: [{ at: 'A', from: 'B', to: 'C', label: '62°' }, { at: 'B', from: 'C', to: 'A', label: '75°' }, { at: 'H', from: 'B', to: 'C', right: true }, { at: 'D', from: 'C', to: 'A', label: '103.05°' }], dots: ['D', 'H'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את המרחק $AC$ בין התחנה $A$ לסירה (במטרים). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו את הזווית השלישית של המשולש $ABC$.`, String.raw`$\angle ACB=180^\circ-62^\circ-75^\circ=43^\circ$, והיא מול הצלע הידועה $AB$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin 75^\circ}=\dfrac{AB}{\sin 43^\circ}$.`],
      check: { kind: 'numeric', answer: 566.5267736, verify: '400*sin(75*pi/180)/sin((180-62-75)*pi/180)' },
      short: String.raw`$\angle ACB=43^\circ$, $AC=\dfrac{400\sin 75^\circ}{\sin 43^\circ}\approx 566.53$ מטר.`,
      full: [String.raw`$\angle ACB=180^\circ-62^\circ-75^\circ=43^\circ$.`, String.raw`משפט הסינוסים במשולש $ABC$: $\dfrac{AC}{\sin\angle CBA}=\dfrac{AB}{\sin\angle ACB}$.`, String.raw`$AC=\dfrac{400\cdot\sin 75^\circ}{\sin 43^\circ}\approx\dfrac{400\cdot 0.9659}{0.6820}\approx 566.53$ מטר.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את מרחק הסירה מקו החוף (במטרים). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`המרחק מקו החוף הוא אורך הגובה מ-$C$ לישר $AB$.`, String.raw`במשולש ישר הזווית שיוצר הגובה עם $AC$: הגובה שווה ל-$AC\cdot\sin 62^\circ$.`],
      check: { kind: 'numeric', answer: 500.213451, verify: '400*sin(75*pi/180)*sin(62*pi/180)/sin(43*pi/180)' },
      short: String.raw`הגובה מ-$C$: $h=AC\cdot\sin 62^\circ\approx 566.53\cdot 0.8829\approx 500.21$ מטר.`,
      full: [String.raw`מרחק הסירה מקו החוף הוא אורך האנך $CH$ מ-$C$ לישר $AB$.`, String.raw`במשולש ישר הזווית $ACH$: $\sin 62^\circ=\dfrac{CH}{AC}$, ולכן $CH=AC\cdot\sin 62^\circ$.`, String.raw`$CH\approx 566.53\cdot 0.8829\approx 500.21$ מטר.`, String.raw`בדיקה דרך השטח: $S=\dfrac12\cdot AB\cdot AC\cdot\sin 62^\circ=\dfrac12\cdot AB\cdot CH$ נותן אותה תוצאה.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את המרחק $CD$ בין הסירה למזח (במטרים). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`התבוננו במשולש $ACD$: אילו צלעות וזוויות ידועות בו?`, String.raw`ידועות $AC$, $AD=150$ והזווית שביניהן, $62^\circ$.`, String.raw`משפט הקוסינוסים: $CD^2=AC^2+AD^2-2\cdot AC\cdot AD\cdot\cos 62^\circ$.`],
      check: { kind: 'numeric', answer: 513.480401, verify: 'sqrt((400*sin(75*pi/180)/sin(43*pi/180))^2+150^2-2*150*(400*sin(75*pi/180)/sin(43*pi/180))*cos(62*pi/180))' },
      short: String.raw`משפט הקוסינוסים במשולש $ACD$: $CD^2=566.53^2+150^2-2\cdot566.53\cdot150\cos 62^\circ$, $CD\approx 513.48$ מטר.`,
      full: [String.raw`במשולש $ACD$: $AC\approx 566.53$, $AD=150$, והזווית שביניהן $\angle CAD=62^\circ$.`, String.raw`משפט הקוסינוסים: $CD^2=AC^2+AD^2-2\cdot AC\cdot AD\cdot\cos 62^\circ$.`, String.raw`$CD^2\approx 320952.6+22500-2\cdot566.53\cdot150\cdot 0.4695\approx 263662.2$.`, String.raw`$CD\approx 513.48$ מטר.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את הזווית $\angle ADC$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש $ACD$ ידועות עכשיו שלוש הצלעות.`, String.raw`משפט הקוסינוסים נותן את הזווית בלי דו-משמעות: $\cos\angle ADC=\dfrac{AD^2+CD^2-AC^2}{2\cdot AD\cdot CD}$.`, String.raw`אם משתמשים במשפט הסינוסים, צריך להחליט אם הזווית חדה או קהה: $AC$ היא הצלע הארוכה במשולש $ACD$.`],
      check: { kind: 'numeric', answer: 103.0527129, verify: '180-atan(400*sin(75*pi/180)*sin(62*pi/180)/sin(43*pi/180)/(400*sin(75*pi/180)*cos(62*pi/180)/sin(43*pi/180)-150))*180/pi' },
      short: String.raw`$\cos\angle ADC=\dfrac{150^2+513.48^2-566.53^2}{2\cdot150\cdot513.48}\approx -0.2258$, ולכן $\angle ADC\approx 103.05^\circ$.`,
      full: [String.raw`משפט הקוסינוסים במשולש $ACD$: $AC^2=AD^2+CD^2-2\cdot AD\cdot CD\cdot\cos\angle ADC$.`, String.raw`$\cos\angle ADC=\dfrac{150^2+513.48^2-566.53^2}{2\cdot150\cdot513.48}\approx\dfrac{-34790}{154044}\approx -0.2258$.`, String.raw`הקוסינוס שלילי, ולכן הזווית קהה: $\angle ADC\approx 103.05^\circ$.`, String.raw`אילו השתמשנו במשפט הסינוסים: $\sin\angle ADC=\dfrac{AC\cdot\sin 62^\circ}{CD}\approx 0.9742$, כלומר $76.95^\circ$ או $103.05^\circ$. הזווית החדה נפסלת: עקב הגובה מ-$C$ נמצא במרחק $AC\cdot\cos 62^\circ\approx 265.97$ מ-$A$, מעבר ל-$D$, ולכן $\angle ADC$ קהה.`],
    },
  ],
};

const e12: Exercise = {
  id: 'tsc-12',
  level: 3,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`משולש חד-זוויות $ABC$ חסום במעגל שמרכזו $O$ ורדיוסו $10$. נתון: $BC=16$, $AB=18$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [0.2524, 9.9968], B: [-8, -6], C: [8, -6] }, polygons: [['A', 'B', 'C']], circles: [{ center: 'O', radius: 10 }], segments: [{ from: 'B', to: 'C', label: '16' }, { from: 'A', to: 'B', label: '18' }, { from: 'O', to: 'C', dashed: true, label: '10' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית $A$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הצלע $BC$ נמצאת מול הזווית $A$, ורדיוס המעגל החוסם ידוע.`, String.raw`$\dfrac{BC}{\sin A}=2R$.`],
      check: { kind: 'numeric', answer: 53.13010235, verify: 'asin(16/(2*10))*180/pi' },
      short: String.raw`$\sin A=\dfrac{BC}{2R}=\dfrac{16}{20}=0.8$, והמשולש חד-זוויות: $\angle A\approx 53.13^\circ$.`,
      full: [String.raw`לפי משפט הסינוסים: $\dfrac{BC}{\sin A}=2R$, כלומר $\sin A=\dfrac{16}{20}=0.8$.`, String.raw`הפתרונות האפשריים: $53.13^\circ$ או $126.87^\circ$. המשולש חד-זוויות, ולכן $\angle A\approx 53.13^\circ$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית $B$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו קודם את הזווית $C$, שנמצאת מול הצלע הידועה $AB$.`, String.raw`$\sin C=\dfrac{AB}{2R}=\dfrac{18}{20}$, והזווית $C$ חדה.`, String.raw`$\angle B=180^\circ-\angle A-\angle C$.`],
      check: { kind: 'numeric', answer: 62.71183041, verify: '180-asin(16/20)*180/pi-asin(18/20)*180/pi' },
      short: String.raw`$\sin C=0.9\ \Rightarrow\ \angle C\approx 64.16^\circ$ (חדה), ולכן $\angle B\approx 180^\circ-53.13^\circ-64.16^\circ=62.71^\circ$.`,
      full: [String.raw`הצלע $AB$ נמצאת מול הזווית $C$: $\dfrac{AB}{\sin C}=2R\ \Rightarrow\ \sin C=\dfrac{18}{20}=0.9$.`, String.raw`הפתרונות האפשריים: $64.16^\circ$ או $115.84^\circ$. המשולש חד-זוויות, ולכן $\angle C\approx 64.16^\circ$.`, String.raw`$\angle B=180^\circ-53.13^\circ-64.16^\circ=62.71^\circ$. גם היא חדה, כנדרש.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הצלע $AC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הצלע $AC$ נמצאת מול הזווית $B$.`, String.raw`$AC=2R\sin B$.`],
      check: { kind: 'numeric', answer: 17.77423831, verify: '(21.6+sqrt(21.6^2-4*(18^2-16^2)))/2' },
      short: String.raw`$AC=2R\sin B=20\sin 62.71^\circ\approx 17.77$.`,
      full: [String.raw`לפי משפט הסינוסים: $\dfrac{AC}{\sin B}=2R$.`, String.raw`$AC=20\cdot\sin 62.71^\circ\approx 20\cdot 0.8887\approx 17.77$.`, String.raw`בדיקה במשפט הקוסינוסים ($\cos A=0.6$): $AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos A\approx 324+315.92-383.92=256=16^2$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המשולש $ABC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`בחרו שתי צלעות ידועות ואת הזווית שביניהן.`, String.raw`בין $AB$ ל-$AC$ נמצאת הזווית $A$, ו-$\sin A=0.8$.`],
      check: { kind: 'numeric', answer: 127.9745158, verify: '0.5*18*(16/20)*(21.6+sqrt(21.6^2-4*(18^2-16^2)))/2' },
      short: String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin A=\dfrac12\cdot18\cdot17.774\cdot0.8\approx 127.97$.`,
      full: [String.raw`הזווית $A$ כלואה בין הצלעות $AB$ ו-$AC$, ולכן $S=\dfrac12\cdot AB\cdot AC\cdot\sin A$.`, String.raw`$S=\dfrac12\cdot18\cdot 17.774\cdot 0.8\approx 127.97$.`, String.raw`בדיקה בדרך אחרת: $S=\dfrac12\cdot AB\cdot BC\cdot\sin B=\dfrac12\cdot18\cdot16\cdot\sin 62.71^\circ\approx 127.97$.`],
    },
  ],
};

export const trigSineCosineLaws: ExerciseSet = {
  id: 'trig-sine-cosine-laws',
  questionnaire: '35581',
  title: 'משפט הסינוסים ומשפט הקוסינוסים',
  topicIds: [T],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
