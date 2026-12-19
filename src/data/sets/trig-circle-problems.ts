import type { Exercise, ExerciseSet } from './types';

/**
 * סט: טריגונומטריה במעגל (שאלון 35581).
 * מיתרים, משיקים, זוויות מרכזיות והיקפיות, מעגל חוסם וחסום, קשתות וגזרות עם טריגונומטריה.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות מלאות בסגנון בגרות.
 */

const T = 'trigonometry';
const SG = ['trig-triangle-solutions', 'trig-geometry-problems'];
const SGM = ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-circle-measure'];

const e1: Exercise = {
  id: 'tci-1',
  level: 1,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במעגל שמרכזו $O$ ורדיוסו $10$ נתון מיתר $AB$. הזווית המרכזית שנשענת על המיתר היא $\angle AOB=110^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-8.1915, -5.7358], B: [8.1915, -5.7358] }, circles: [{ center: 'O', radius: 10 }], segments: [{ from: 'O', to: 'A', label: '10' }, ['O', 'B'], ['A', 'B']], angles: [{ at: 'O', from: 'A', to: 'B', label: '110°' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך המיתר $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`המשולש $AOB$ שווה-שוקיים: $OA=OB=10$.`, String.raw`הורידו גובה מ-$O$ למיתר. במשולש שווה-שוקיים הגובה לבסיס הוא גם חוצה זווית הראש וגם תיכון.`, String.raw`מתקבל משולש ישר זווית עם יתר $10$ וזווית $55^\circ$ מול חצי המיתר.`],
      check: { kind: 'numeric', answer: 16.3830409, verify: '2*10*sin(110/2*pi/180)' },
      short: String.raw`הגובה מ-$O$ חוצה את המיתר ואת הזווית: $AB=2\cdot10\cdot\sin55^\circ\approx16.38$.`,
      full: [String.raw`$OA=OB=10$ (רדיוסים), ולכן המשולש $AOB$ שווה-שוקיים.`, String.raw`מורידים גובה $OD$ למיתר $AB$. הוא חוצה את זווית הראש ואת הבסיס: $\angle AOD=55^\circ$, $AD=\dfrac{AB}{2}$.`, String.raw`במשולש ישר הזווית $AOD$: $\sin55^\circ=\dfrac{AD}{10}$, ולכן $AD=10\sin55^\circ$.`, String.raw`$AB=2\cdot10\cdot\sin55^\circ\approx16.38$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'tci-2',
  level: 1,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`מנקודה $P$ שמחוץ למעגל יוצאים שני משיקים למעגל, $PA$ ו-$PB$ ($A$ ו-$B$ נקודות ההשקה). מרכז המעגל $O$, רדיוסו $6$, והזווית שבין המשיקים היא $\angle APB=50^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], P: [14.1972, 0], A: [2.5357, 5.4378], B: [2.5357, -5.4378] }, circles: [{ center: 'O', radius: 6 }], segments: [{ from: 'O', to: 'A', label: '6' }, ['O', 'B'], ['P', 'A'], ['P', 'B']], angles: [{ at: 'P', from: 'A', to: 'B', label: '50°' }, { at: 'A', from: 'O', to: 'P', right: true }, { at: 'B', from: 'P', to: 'O', right: true }], dots: ['O'] },
  solutionDiagram: { kind: 'geo', points: { O: [0, 0], P: [14.1972, 0], A: [2.5357, 5.4378], B: [2.5357, -5.4378] }, circles: [{ center: 'O', radius: 6 }], segments: [{ from: 'O', to: 'A', label: '6' }, ['O', 'B'], { from: 'P', to: 'A', accent: true }, ['P', 'B'], { from: 'O', to: 'P', dashed: true }], angles: [{ at: 'P', from: 'A', to: 'O', label: '25°' }, { at: 'A', from: 'O', to: 'P', right: true }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך המשיק $PA$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`רדיוס מאונך למשיק בנקודת ההשקה: $\angle OAP=90^\circ$.`, String.raw`הקטע $PO$ חוצה את הזווית שבין שני המשיקים.`, String.raw`במשולש ישר הזווית $OAP$: $\angle APO=25^\circ$, הניצב שמול הזווית הוא $OA=6$, והניצב שלידה הוא $PA$.`],
      check: { kind: 'numeric', answer: 12.8670415, verify: '6/tan(50/2*pi/180)' },
      short: String.raw`$\angle APO=25^\circ$, $\angle OAP=90^\circ$: $\tan25^\circ=\dfrac{6}{PA}$, ולכן $PA=\dfrac{6}{\tan25^\circ}\approx12.87$.`,
      full: [String.raw`רדיוס מאונך למשיק בנקודת ההשקה, ולכן $\angle OAP=90^\circ$.`, String.raw`הקטע שמחבר את $P$ עם מרכז המעגל חוצה את הזווית שבין המשיקים: $\angle APO=\dfrac{50^\circ}{2}=25^\circ$.`, String.raw`במשולש ישר הזווית $OAP$: $\tan25^\circ=\dfrac{OA}{PA}=\dfrac{6}{PA}$.`, String.raw`$PA=\dfrac{6}{\tan25^\circ}\approx12.87$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'tci-3',
  level: 1,
  topicId: T,
  subtopicIds: ['trig-circle-measure', 'trig-geometry-problems'],
  intro: String.raw`הנקודות $A$, $B$ ו-$C$ נמצאות על מעגל שמרכזו $O$ ורדיוסו $12$. הזווית ההיקפית $\angle ACB=40^\circ$ נשענת על הקשת $AB$ שאינה מכילה את $C$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-7.7135, -9.1925], B: [7.7135, -9.1925], C: [-2.0838, 11.8177] }, circles: [{ center: 'O', radius: 12 }], segments: [['C', 'A'], ['C', 'B'], { from: 'O', to: 'A', dashed: true, label: '12' }, { from: 'O', to: 'B', dashed: true }], angles: [{ at: 'C', from: 'A', to: 'B', label: '40°' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקשת $AB$ שאינה מכילה את $C$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`אורך קשת נקבע לפי הזווית המרכזית שנשענת עליה, לא לפי הזווית ההיקפית.`, String.raw`זווית מרכזית גדולה פי 2 מזווית היקפית שנשענת על אותה קשת.`, String.raw`אורך קשת: $\ell=\dfrac{\theta}{360^\circ}\cdot2\pi R$, כאשר $\theta$ הזווית המרכזית במעלות.`],
      check: { kind: 'numeric', answer: 16.7551608, verify: '(2*40)/360*2*pi*12' },
      short: String.raw`$\angle AOB=2\cdot40^\circ=80^\circ$, ולכן $\ell=\dfrac{80}{360}\cdot2\pi\cdot12=\dfrac{16\pi}{3}\approx16.76$.`,
      full: [String.raw`הזווית המרכזית $AOB$ והזווית ההיקפית $ACB$ נשענות על אותה קשת, ולכן $\angle AOB=2\cdot40^\circ=80^\circ$.`, String.raw`אורך הקשת: $\ell=\dfrac{80^\circ}{360^\circ}\cdot2\pi\cdot12$.`, String.raw`$\ell=\dfrac{16\pi}{3}\approx16.76$.`],
    },
  ],
};

const e4: Exercise = {
  id: 'tci-4',
  level: 1,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במשולש שווה-השוקיים $ABC$ ($AB=AC$) נתון: $BC=12$, וזוויות הבסיס הן $50^\circ$. מעגל שמרכזו $O$ חסום במשולש, ומשיק לבסיס $BC$ בנקודה $D$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { B: [-6, 0], C: [6, 0], A: [0, 7.1505], O: [0, 2.7978], D: [0, 0] }, polygons: [['A', 'B', 'C']], circles: [{ center: 'O', radius: 2.7978 }], segments: [{ from: 'B', to: 'C', label: '12' }], angles: [{ at: 'B', from: 'C', to: 'A', label: '50°' }], dots: ['O', 'D'] },
  solutionDiagram: { kind: 'geo', points: { B: [-6, 0], C: [6, 0], A: [0, 7.1505], O: [0, 2.7978], D: [0, 0] }, polygons: [['A', 'B', 'C']], circles: [{ center: 'O', radius: 2.7978 }], segments: [{ from: 'B', to: 'D', label: '6' }, { from: 'B', to: 'O', dashed: true }, { from: 'O', to: 'D', accent: true }], angles: [{ at: 'B', from: 'D', to: 'O', label: '25°' }, { at: 'D', from: 'O', to: 'B', right: true }], dots: ['O', 'D'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את רדיוס המעגל החסום. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מרכז המעגל החסום במשולש הוא נקודת המפגש של חוצי הזוויות.`, String.raw`המשולש שווה-שוקיים, ולכן $D$ היא אמצע הבסיס: $BD=6$. הרדיוס $OD$ מאונך ל-$BC$.`, String.raw`במשולש ישר הזווית $OBD$: $\angle OBD=25^\circ$, ו-$\tan25^\circ=\dfrac{OD}{BD}$.`],
      check: { kind: 'numeric', answer: 2.79784595, tol: 0.01, verify: '(12/2)*tan(50/2*pi/180)' },
      short: String.raw`$BO$ חוצה את הזווית $B$, $BD=6$, $OD\perp BC$: $r=6\tan25^\circ\approx2.80$.`,
      full: [String.raw`מרכז המעגל החסום נמצא על חוצי הזוויות של המשולש, ולכן $\angle OBD=\dfrac{50^\circ}{2}=25^\circ$.`, String.raw`המשולש שווה-שוקיים, ולכן חוצה זווית הראש הוא גם התיכון והגובה לבסיס. המרכז $O$ נמצא עליו, ונקודת ההשקה $D$ היא אמצע $BC$: $BD=6$.`, String.raw`רדיוס מאונך למשיק בנקודת ההשקה: $OD\perp BC$.`, String.raw`במשולש ישר הזווית $OBD$: $\tan25^\circ=\dfrac{OD}{6}$, ולכן $r=OD=6\tan25^\circ\approx2.80$.`],
    },
  ],
};

const e5: Exercise = {
  id: 'tci-5',
  level: 2,
  topicId: T,
  subtopicIds: SGM,
  intro: String.raw`במעגל שמרכזו $O$ ורדיוסו $10$ נתון מיתר $AB$ שאורכו $16$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-8, -6], B: [8, -6] }, circles: [{ center: 'O', radius: 10 }], segments: [{ from: 'A', to: 'B', label: '16' }, { from: 'O', to: 'A', label: '10' }, ['O', 'B']], dots: ['O'] },
  solutionDiagram: { kind: 'geo', points: { O: [0, 0], A: [-8, -6], B: [8, -6], D: [0, -6] }, circles: [{ center: 'O', radius: 10 }], segments: [{ from: 'A', to: 'D', label: '8' }, ['D', 'B'], { from: 'O', to: 'A', label: '10' }, ['O', 'B'], { from: 'O', to: 'D', dashed: true, label: '6' }], angles: [{ at: 'O', from: 'A', to: 'B', label: '106.26°' }, { at: 'D', from: 'O', to: 'A', right: true }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית המרכזית $\angle AOB$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הורידו גובה מ-$O$ למיתר. הוא חוצה את המיתר ואת הזווית המרכזית.`, String.raw`במשולש ישר הזווית שמתקבל: היתר $10$, והניצב שמול חצי הזווית הוא $8$.`],
      check: { kind: 'numeric', answer: 106.260205, verify: '2*asin((16/2)/10)*180/pi' },
      short: String.raw`$\sin\dfrac{\angle AOB}{2}=\dfrac{8}{10}$, ולכן $\angle AOB=2\cdot53.13^\circ\approx106.26^\circ$.`,
      full: [String.raw`מורידים גובה $OD$ למיתר. המשולש $AOB$ שווה-שוקיים, ולכן $AD=8$ ו-$\angle AOD=\dfrac12\angle AOB$.`, String.raw`במשולש ישר הזווית $AOD$: $\sin\angle AOD=\dfrac{8}{10}=0.8$, ולכן $\angle AOD\approx53.13^\circ$.`, String.raw`$\angle AOB=2\cdot53.13^\circ\approx106.26^\circ$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הקשת הקטנה $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`אורך קשת: $\ell=\dfrac{\theta}{360^\circ}\cdot2\pi R$, כאשר $\theta$ הזווית המרכזית.`, String.raw`הציבו את הזווית מסעיף א בלי לעגל אותה יותר מדי.`],
      check: { kind: 'numeric', answer: 18.5459044, verify: '2*asin((16/2)/10)*10' },
      short: String.raw`$\ell=\dfrac{106.26}{360}\cdot2\pi\cdot10\approx18.55$.`,
      full: [String.raw`הזווית המרכזית שנשענת על הקשת הקטנה היא $\angle AOB\approx106.26^\circ$.`, String.raw`$\ell=\dfrac{106.26^\circ}{360^\circ}\cdot2\pi\cdot10\approx18.55$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח החלק של העיגול שכלוא בין המיתר $AB$ לבין הקשת הקטנה $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`השטח המבוקש הוא ההפרש בין שטח הגזרה $AOB$ לבין שטח המשולש $AOB$.`, String.raw`שטח גזרה: $\dfrac{\theta}{360^\circ}\cdot\pi R^2$. שטח המשולש: חצי מכפלת המיתר במרחק שלו מהמרכז, או $\dfrac12R^2\sin\theta$.`, String.raw`המרחק של המיתר מהמרכז: $OD=\sqrt{10^2-8^2}=6$.`],
      check: { kind: 'numeric', answer: 44.7295218, verify: '2*asin((16/2)/10)/2*10^2 - 16*sqrt(10^2-(16/2)^2)/2' },
      short: String.raw`גזרה פחות משולש: $\dfrac{106.26}{360}\cdot100\pi-\dfrac12\cdot16\cdot6\approx92.73-48=44.73$.`,
      full: [String.raw`שטח הגזרה $AOB$: $\dfrac{106.26^\circ}{360^\circ}\cdot\pi\cdot10^2\approx92.73$.`, String.raw`המרחק של המיתר מהמרכז: $OD=\sqrt{10^2-8^2}=6$, ולכן $S_{AOB}=\dfrac12\cdot16\cdot6=48$.`, String.raw`השטח המבוקש: $92.73-48\approx44.73$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'tci-6',
  level: 2,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במעגל שמרכזו $O$ ורדיוסו $7$ נתון מיתר $AB$. הישר $AT$ משיק למעגל בנקודה $A$, והזווית שבין המשיק למיתר היא $\angle TAB=38^\circ$. הנקודה $C$ נמצאת על הקשת הגדולה $AB$ כך ש-$AC=BC$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [0, -7], T: [7.5, -7], S: [-5, -7], B: [6.7921, -1.6935], C: [-4.3096, 5.5161] }, circles: [{ center: 'O', radius: 7 }], segments: [['S', 'T'], ['A', 'B'], { from: 'O', to: 'A', label: '7' }, { from: 'A', to: 'C', dashed: true }, { from: 'B', to: 'C', dashed: true }], angles: [{ at: 'A', from: 'T', to: 'B', label: '38°' }], hideNames: ['S'], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הזווית המרכזית $\angle AOB$ (במעלות).`,
      hints: [String.raw`רדיוס מאונך למשיק בנקודת ההשקה: $\angle OAT=90^\circ$.`, String.raw`$\angle OAB=90^\circ-38^\circ$, והמשולש $AOB$ שווה-שוקיים.`],
      check: { kind: 'numeric', answer: 76, verify: '180-2*(90-38)' },
      short: String.raw`$\angle OAB=90^\circ-38^\circ=52^\circ$, והמשולש $AOB$ שווה-שוקיים: $\angle AOB=180^\circ-2\cdot52^\circ=76^\circ$.`,
      full: [String.raw`רדיוס מאונך למשיק בנקודת ההשקה: $\angle OAT=90^\circ$, ולכן $\angle OAB=90^\circ-38^\circ=52^\circ$.`, String.raw`$OA=OB$ (רדיוסים), ולכן $\angle OBA=52^\circ$.`, String.raw`$\angle AOB=180^\circ-2\cdot52^\circ=76^\circ$.`, String.raw`אפשר גם ישירות: זווית בין משיק למיתר שווה לזווית ההיקפית שנשענת על המיתר, והזווית המרכזית גדולה ממנה פי 2.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך המיתר $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש שווה-השוקיים $AOB$ ידועות השוקיים וזווית הראש.`, String.raw`הגובה מ-$O$ חוצה את המיתר ואת הזווית המרכזית: $\dfrac{AB}{2}=7\sin38^\circ$.`],
      check: { kind: 'numeric', answer: 8.61926065, tol: 0.01, verify: '2*7*sin(38*pi/180)' },
      short: String.raw`$AB=2\cdot7\cdot\sin\dfrac{76^\circ}{2}=14\sin38^\circ\approx8.62$.`,
      full: [String.raw`הגובה מ-$O$ למיתר $AB$ חוצה את הזווית המרכזית: מתקבל משולש ישר זווית עם יתר $7$ וזווית $38^\circ$.`, String.raw`$\dfrac{AB}{2}=7\sin38^\circ$.`, String.raw`$AB=14\sin38^\circ\approx8.62$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך המיתר $AC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו תחילה את הזווית ההיקפית $\angle ACB$. על איזו קשת היא נשענת?`, String.raw`$\angle ACB=\dfrac12\angle AOB=38^\circ$. המשולש $ABC$ שווה-שוקיים, ולכן זוויות הבסיס שלו הן $71^\circ$.`, String.raw`משפט הסינוסים במשולש $ABC$: $\dfrac{AC}{\sin71^\circ}=\dfrac{AB}{\sin38^\circ}$.`],
      check: { kind: 'numeric', answer: 13.2372601, verify: '2*7*sin(38*pi/180)*sin((180-38)/2*pi/180)/sin(38*pi/180)' },
      short: String.raw`$\angle ACB=38^\circ$, $\angle ABC=71^\circ$; משפט הסינוסים: $AC=\dfrac{AB\sin71^\circ}{\sin38^\circ}=14\sin71^\circ\approx13.24$.`,
      full: [String.raw`הזווית ההיקפית $ACB$ נשענת על הקשת הקטנה $AB$, ולכן $\angle ACB=\dfrac12\cdot76^\circ=38^\circ$.`, String.raw`$AC=BC$, ולכן $\angle ABC=\angle BAC=\dfrac{180^\circ-38^\circ}{2}=71^\circ$.`, String.raw`משפט הסינוסים במשולש $ABC$: $\dfrac{AC}{\sin71^\circ}=\dfrac{AB}{\sin38^\circ}$.`, String.raw`$AC=\dfrac{14\sin38^\circ\cdot\sin71^\circ}{\sin38^\circ}=14\sin71^\circ\approx13.24$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'tci-7',
  level: 2,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במשולש $ABC$ נתון: $BC=10$, $\angle B=60^\circ$, $\angle C=40^\circ$. מעגל שמרכזו $O$ חסום במשולש, ומשיק לצלע $BC$ בנקודה $D$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { B: [0, 0], C: [10, 0], A: [3.2635, 5.6526], O: [3.8666, 2.2324], D: [3.8666, 0] }, polygons: [['A', 'B', 'C']], circles: [{ center: 'O', radius: 2.2324 }], segments: [{ from: 'B', to: 'C', label: '10' }, { from: 'B', to: 'O', dashed: true }, { from: 'C', to: 'O', dashed: true }], angles: [{ at: 'B', from: 'C', to: 'A', label: '60°' }, { at: 'C', from: 'A', to: 'B', label: '40°' }], dots: ['O', 'D'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הזווית $\angle BOC$ (במעלות).`,
      hints: [String.raw`מרכז המעגל החסום הוא נקודת המפגש של חוצי הזוויות של המשולש.`, String.raw`$\angle OBC=30^\circ$ ו-$\angle OCB=20^\circ$. השלימו ל-$180^\circ$ במשולש $BOC$.`],
      check: { kind: 'numeric', answer: 130, verify: '180-60/2-40/2' },
      short: String.raw`$BO$ ו-$CO$ חוצי זוויות: $\angle BOC=180^\circ-30^\circ-20^\circ=130^\circ$.`,
      full: [String.raw`מרכז המעגל החסום נמצא על חוצי הזוויות, ולכן $\angle OBC=30^\circ$ ו-$\angle OCB=20^\circ$.`, String.raw`סכום הזוויות במשולש $BOC$: $\angle BOC=180^\circ-30^\circ-20^\circ=130^\circ$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את רדיוס המעגל החסום. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הרדיוס $OD$ מאונך ל-$BC$. הביעו את $BD$ ואת $DC$ באמצעות $r$.`, String.raw`במשולש $OBD$: $BD=\dfrac{r}{\tan30^\circ}$. במשולש $OCD$: $DC=\dfrac{r}{\tan20^\circ}$.`, String.raw`$BD+DC=10$.`],
      check: { kind: 'numeric', answer: 2.23237794, tol: 0.01, verify: '10/(1/tan(60/2*pi/180)+1/tan(40/2*pi/180))' },
      short: String.raw`$\dfrac{r}{\tan30^\circ}+\dfrac{r}{\tan20^\circ}=10$, ולכן $r=\dfrac{10}{\frac{1}{\tan30^\circ}+\frac{1}{\tan20^\circ}}\approx2.23$.`,
      full: [String.raw`רדיוס מאונך למשיק בנקודת ההשקה: $OD\perp BC$, $OD=r$.`, String.raw`במשולש ישר הזווית $OBD$: $\tan30^\circ=\dfrac{r}{BD}$, ולכן $BD=\dfrac{r}{\tan30^\circ}$.`, String.raw`במשולש ישר הזווית $OCD$: $DC=\dfrac{r}{\tan20^\circ}$.`, String.raw`$BD+DC=BC$: $r\left(\dfrac{1}{\tan30^\circ}+\dfrac{1}{\tan20^\circ}\right)=10$, כלומר $r\cdot4.4795\approx10$.`, String.raw`$r\approx2.23$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את המרחק של מרכז המעגל מהקודקוד $B$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש ישר הזווית $OBD$ הקטע $BO$ הוא היתר.`, String.raw`$\sin30^\circ=\dfrac{OD}{BO}$. אפשר גם בלי $r$: משפט הסינוסים במשולש $BOC$.`],
      check: { kind: 'numeric', answer: 4.46475588, tol: 0.01, verify: '10*sin(40/2*pi/180)/sin((180-60/2-40/2)*pi/180)' },
      short: String.raw`$BO=\dfrac{r}{\sin30^\circ}=2r\approx4.46$ (או משפט הסינוסים: $BO=\dfrac{10\sin20^\circ}{\sin130^\circ}$).`,
      full: [String.raw`במשולש ישר הזווית $OBD$: $\sin30^\circ=\dfrac{OD}{BO}=\dfrac{r}{BO}$.`, String.raw`$BO=\dfrac{r}{\sin30^\circ}=2r\approx2\cdot2.2324\approx4.46$.`, String.raw`בדיקה במשפט הסינוסים במשולש $BOC$: $\dfrac{BO}{\sin20^\circ}=\dfrac{10}{\sin130^\circ}$, ולכן $BO\approx4.46$.`],
    },
  ],
};

const e8: Exercise = {
  id: 'tci-8',
  level: 2,
  topicId: T,
  subtopicIds: SGM,
  intro: String.raw`המשולש $ABC$ חסום במעגל שמרכזו $O$. המיתר $AB$, שאורכו $10$, מחלק את היקף המעגל לשתי קשתות שהיחס בין אורכיהן הוא $2:7$. הקודקוד $C$ נמצא על הקשת הגדולה (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-5, -5.9588], B: [5, -5.9588], C: [-1.3507, 7.6604] }, polygons: [['A', 'B', 'C']], circles: [{ center: 'O', radius: 7.7786 }], segments: [{ from: 'A', to: 'B', label: '10' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הזווית $\angle ACB$ (במעלות).`,
      hints: [String.raw`היחס בין אורכי הקשתות שווה ליחס בין הזוויות המרכזיות שנשענות עליהן, וסכום הזוויות הוא $360^\circ$.`, String.raw`הזווית ההיקפית $ACB$ נשענת על הקשת הקטנה, והיא חצי מהזווית המרכזית.`],
      check: { kind: 'numeric', answer: 40, verify: '360*2/(2+7)/2' },
      short: String.raw`הקשת הקטנה: $\dfrac{2}{9}\cdot360^\circ=80^\circ$; הזווית ההיקפית: $\angle ACB=40^\circ$.`,
      full: [String.raw`הזווית המרכזית שנשענת על הקשת הקטנה: $\angle AOB=\dfrac{2}{2+7}\cdot360^\circ=80^\circ$.`, String.raw`$C$ על הקשת הגדולה, ולכן הזווית ההיקפית $ACB$ נשענת על הקשת הקטנה: $\angle ACB=\dfrac12\cdot80^\circ=40^\circ$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את רדיוס המעגל החוסם. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש שווה-השוקיים $AOB$ ידועים הבסיס $AB=10$ וזווית הראש $80^\circ$.`, String.raw`הגובה מ-$O$ חוצה את המיתר ואת הזווית: $\sin40^\circ=\dfrac{5}{R}$.`],
      check: { kind: 'numeric', answer: 7.77861913, tol: 0.01, verify: '(10/2)/sin(360*2/(2+7)/2*pi/180)' },
      short: String.raw`$\sin40^\circ=\dfrac{5}{R}$, ולכן $R=\dfrac{5}{\sin40^\circ}\approx7.78$.`,
      full: [String.raw`במשולש $AOB$: $OA=OB=R$, $\angle AOB=80^\circ$.`, String.raw`הגובה מ-$O$ למיתר חוצה אותו ואת הזווית המרכזית: $\sin40^\circ=\dfrac{5}{R}$.`, String.raw`$R=\dfrac{5}{\sin40^\circ}\approx7.78$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם: $\angle CAB=75^\circ$. חשבו את שטח המשולש $ABC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו את הזווית השלישית של המשולש.`, String.raw`$\angle ABC=180^\circ-75^\circ-40^\circ=65^\circ$. משפט הסינוסים נותן את $AC$: $\dfrac{AC}{\sin65^\circ}=\dfrac{10}{\sin40^\circ}$.`, String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin\angle CAB$.`],
      check: { kind: 'numeric', answer: 68.096062, verify: '(1/2)*10*(10*sin((180-75-40)*pi/180)/sin(40*pi/180))*sin(75*pi/180)' },
      short: String.raw`$\angle ABC=65^\circ$, $AC=\dfrac{10\sin65^\circ}{\sin40^\circ}\approx14.10$, $S=\dfrac12\cdot10\cdot14.10\cdot\sin75^\circ\approx68.10$.`,
      full: [String.raw`$\angle ABC=180^\circ-75^\circ-40^\circ=65^\circ$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin65^\circ}=\dfrac{AB}{\sin40^\circ}$, ולכן $AC=\dfrac{10\sin65^\circ}{\sin40^\circ}\approx14.10$.`, String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin75^\circ=\dfrac12\cdot10\cdot14.10\cdot\sin75^\circ\approx68.10$.`],
    },
  ],
};

const e9: Exercise = {
  id: 'tci-9',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-circle-measure', 'trig-identities', 'trig-equations'],
  intro: String.raw`מנקודה $P$ שמחוץ למעגל יוצאים שני משיקים, $PA$ ו-$PB$ ($A$ ו-$B$ נקודות ההשקה). מרכז המעגל $O$ ורדיוסו $R$. מסמנים $\angle APO=\alpha$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], P: [10.4607, 0], A: [3.4415, 4.9149], B: [3.4415, -4.9149] }, circles: [{ center: 'O', radius: 6 }], segments: [{ from: 'O', to: 'A', label: 'R' }, ['O', 'B'], ['P', 'A'], ['P', 'B'], { from: 'O', to: 'P', dashed: true }, { from: 'A', to: 'B', dashed: true }], angles: [{ at: 'P', from: 'A', to: 'O', label: 'α' }, { at: 'A', from: 'O', to: 'P', right: true }, { at: 'B', from: 'P', to: 'O', right: true }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $R$ ו-$\alpha$ את שטח המרובע $PAOB$.`,
      hints: [String.raw`המרובע מורכב משני משולשים ישרי זווית חופפים, $OAP$ ו-$OBP$.`, String.raw`במשולש $OAP$: $\tan\alpha=\dfrac{OA}{PA}$, ולכן $PA=\dfrac{R}{\tan\alpha}$.`],
      check: { kind: 'choice', options: [String.raw`$R^2\tan\alpha$`, String.raw`$\dfrac{R^2}{2\tan\alpha}$`, String.raw`$\dfrac{R^2}{\tan\alpha}$`, String.raw`$\dfrac{R^2}{\sin\alpha}$`], correct: 2 },
      short: String.raw`$PA=\dfrac{R}{\tan\alpha}$, ולכן $S_{PAOB}=2\cdot\dfrac12\cdot R\cdot\dfrac{R}{\tan\alpha}=\dfrac{R^2}{\tan\alpha}$.`,
      full: [String.raw`רדיוס מאונך למשיק בנקודת ההשקה: $\angle OAP=\angle OBP=90^\circ$.`, String.raw`במשולש $OAP$: $\tan\alpha=\dfrac{R}{PA}$, ולכן $PA=\dfrac{R}{\tan\alpha}$.`, String.raw`$S_{OAP}=\dfrac12\cdot OA\cdot PA=\dfrac{R^2}{2\tan\alpha}$.`, String.raw`המשולשים $OAP$ ו-$OBP$ חופפים, ולכן $S_{PAOB}=2\cdot\dfrac{R^2}{2\tan\alpha}=\dfrac{R^2}{\tan\alpha}$.`, String.raw`הביטוי $\dfrac{R^2}{2\tan\alpha}$ הוא שטח של משולש אחד בלבד.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו ששטח המשולש $AOB$ הוא $\dfrac12R^2\sin2\alpha$.`,
      hints: [String.raw`מצאו את הזווית $\angle AOB$ באמצעות $\alpha$.`, String.raw`במשולש $OAP$: $\angle AOP=90^\circ-\alpha$, ולכן $\angle AOB=180^\circ-2\alpha$.`, String.raw`$S=\dfrac12\cdot OA\cdot OB\cdot\sin\angle AOB$, ו-$\sin(180^\circ-x)=\sin x$.`],
      check: { kind: 'self' },
      short: String.raw`$\angle AOB=180^\circ-2\alpha$, ולכן $S_{AOB}=\dfrac12R^2\sin(180^\circ-2\alpha)=\dfrac12R^2\sin2\alpha$.`,
      full: [String.raw`במשולש ישר הזווית $OAP$: $\angle AOP=90^\circ-\alpha$. באותו אופן $\angle BOP=90^\circ-\alpha$.`, String.raw`$\angle AOB=2(90^\circ-\alpha)=180^\circ-2\alpha$.`, String.raw`$S_{AOB}=\dfrac12\cdot OA\cdot OB\cdot\sin\angle AOB=\dfrac12R^2\sin(180^\circ-2\alpha)$.`, String.raw`$\sin(180^\circ-2\alpha)=\sin2\alpha$, ולכן $S_{AOB}=\dfrac12R^2\sin2\alpha$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון ששטח המרובע $PAOB$ גדול פי 2 משטח המשולש $AOB$. מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`כתבו את התנאי כמשוואה: $\dfrac{R^2}{\tan\alpha}=2\cdot\dfrac12R^2\sin2\alpha$.`, String.raw`כתבו $\dfrac{1}{\tan\alpha}=\dfrac{\cos\alpha}{\sin\alpha}$ ו-$\sin2\alpha=2\sin\alpha\cos\alpha$.`, String.raw`$\alpha$ חדה, ולכן $\cos\alpha\ne0$ ומותר לחלק בו. נשארת משוואה ב-$\sin^2\alpha$.`],
      check: { kind: 'numeric', answer: 45, verify: 'root("cos(x)/sin(x)-2*(1/2)*sin(2*x)", 0.2, 1.2)*180/pi' },
      short: String.raw`$\dfrac{\cos\alpha}{\sin\alpha}=2\sin\alpha\cos\alpha\ \Rightarrow\ \sin^2\alpha=\dfrac12\ \Rightarrow\ \alpha=45^\circ$.`,
      full: [String.raw`התנאי: $\dfrac{R^2}{\tan\alpha}=2\cdot\dfrac12R^2\sin2\alpha$, כלומר $\dfrac{\cos\alpha}{\sin\alpha}=\sin2\alpha$.`, String.raw`$\dfrac{\cos\alpha}{\sin\alpha}=2\sin\alpha\cos\alpha$.`, String.raw`$\alpha$ זווית חדה במשולש ישר זווית, ולכן $\cos\alpha\ne0$. מחלקים: $\dfrac{1}{\sin\alpha}=2\sin\alpha$, כלומר $\sin^2\alpha=\dfrac12$.`, String.raw`$\sin\alpha>0$, ולכן $\sin\alpha=\dfrac{\sqrt2}{2}$ ו-$\alpha=45^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון $R=6$, ו-$\alpha$ היא הזווית שמצאתם בסעיף ג. חשבו את השטח שכלוא בין שני המשיקים לבין הקשת הקטנה $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`השטח המבוקש הוא שטח המרובע $PAOB$ פחות שטח הגזרה $AOB$.`, String.raw`הזווית המרכזית של הגזרה: $\angle AOB=180^\circ-2\alpha=90^\circ$.`],
      check: { kind: 'numeric', answer: 7.72566612, tol: 0.01, verify: '6^2/tan(45*pi/180) - (180-2*45)/360*pi*6^2' },
      short: String.raw`$S_{PAOB}=\dfrac{36}{\tan45^\circ}=36$, גזרה של $90^\circ$: $9\pi$. השטח: $36-9\pi\approx7.73$.`,
      full: [String.raw`$S_{PAOB}=\dfrac{R^2}{\tan\alpha}=\dfrac{36}{\tan45^\circ}=36$ (המרובע הוא ריבוע שצלעו $6$).`, String.raw`$\angle AOB=180^\circ-2\cdot45^\circ=90^\circ$, ולכן שטח הגזרה $AOB$: $\dfrac{90^\circ}{360^\circ}\cdot\pi\cdot6^2=9\pi$.`, String.raw`השטח המבוקש: $36-9\pi\approx7.73$.`],
    },
  ],
};

const e10: Exercise = {
  id: 'tci-10',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-circle-measure', 'trig-identities', 'trig-equations'],
  intro: String.raw`$AB$ הוא קוטר במעגל שמרכזו $O$ ורדיוסו $R$. הנקודה $C$ נמצאת על המעגל, ו-$\angle CAB=\alpha$. המשיק למעגל בנקודה $B$ חותך את המשך המיתר $AC$ בנקודה $D$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-5, 0], B: [5, 0], C: [-0.8682, 4.924], D: [5, 11.9175] }, circles: [{ center: 'O', radius: 5 }], segments: [['A', 'B'], ['A', 'D'], ['B', 'D'], ['B', 'C']], angles: [{ at: 'A', from: 'B', to: 'D', label: 'α' }, { at: 'B', from: 'D', to: 'A', right: true }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $R$ ו-$\alpha$ את אורך המיתר $AC$.`,
      hints: [String.raw`זווית היקפית שנשענת על קוטר היא ישרה.`, String.raw`במשולש $ABC$: $\angle ACB=90^\circ$, היתר הוא $AB=2R$, ו-$AC$ הוא הניצב שליד $\alpha$.`],
      check: { kind: 'choice', options: [String.raw`$2R\sin\alpha$`, String.raw`$2R\cos\alpha$`, String.raw`$R\cos\alpha$`, String.raw`$\dfrac{2R}{\cos\alpha}$`], correct: 1 },
      short: String.raw`$\angle ACB=90^\circ$ (נשענת על קוטר), ולכן $AC=AB\cos\alpha=2R\cos\alpha$.`,
      full: [String.raw`הזווית ההיקפית $ACB$ נשענת על הקוטר $AB$, ולכן $\angle ACB=90^\circ$.`, String.raw`במשולש ישר הזווית $ABC$: $\cos\alpha=\dfrac{AC}{AB}=\dfrac{AC}{2R}$.`, String.raw`$AC=2R\cos\alpha$.`, String.raw`הביטוי $\dfrac{2R}{\cos\alpha}$ הוא אורך הקטע $AD$, והביטוי $2R\sin\alpha$ הוא אורך המיתר $BC$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו: $CD=\dfrac{2R\sin^2\alpha}{\cos\alpha}$.`,
      hints: [String.raw`המשיק מאונך לקוטר בנקודת ההשקה, ולכן המשולש $ABD$ ישר זווית.`, String.raw`במשולש $ABD$: $AD=\dfrac{2R}{\cos\alpha}$, ו-$CD=AD-AC$.`, String.raw`עשו מכנה משותף והשתמשו בזהות $1-\cos^2\alpha=\sin^2\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$AD=\dfrac{2R}{\cos\alpha}$, $CD=AD-AC=\dfrac{2R}{\cos\alpha}-2R\cos\alpha=\dfrac{2R(1-\cos^2\alpha)}{\cos\alpha}=\dfrac{2R\sin^2\alpha}{\cos\alpha}$.`,
      full: [String.raw`רדיוס מאונך למשיק בנקודת ההשקה, ולכן $\angle ABD=90^\circ$.`, String.raw`במשולש ישר הזווית $ABD$: $\cos\alpha=\dfrac{AB}{AD}$, ולכן $AD=\dfrac{2R}{\cos\alpha}$.`, String.raw`$CD=AD-AC=\dfrac{2R}{\cos\alpha}-2R\cos\alpha=\dfrac{2R-2R\cos^2\alpha}{\cos\alpha}$.`, String.raw`$CD=\dfrac{2R(1-\cos^2\alpha)}{\cos\alpha}=\dfrac{2R\sin^2\alpha}{\cos\alpha}$.`, String.raw`דרך נוספת: במשולש ישר הזווית $BCD$, $\angle CBD=\alpha$ ו-$BC=2R\sin\alpha$, ולכן $CD=BC\tan\alpha$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון ששטח המשולש $BCD$ גדול פי 3 משטח המשולש $ABC$. מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`לשני המשולשים יש גובה משותף, $BC$, שמאונך לישר $AD$.`, String.raw`יחס השטחים שווה ליחס הבסיסים: $CD=3\cdot AC$.`, String.raw`$\dfrac{2R\sin^2\alpha}{\cos\alpha}=3\cdot2R\cos\alpha$. חלקו ב-$\cos^2\alpha$ כדי לקבל משוואה ב-$\tan\alpha$.`],
      check: { kind: 'numeric', answer: 60, verify: 'root("2*sin(x)^2/cos(x)-3*2*cos(x)", 0.3, 1.4)*180/pi' },
      short: String.raw`$CD=3AC\ \Rightarrow\ \sin^2\alpha=3\cos^2\alpha\ \Rightarrow\ \tan\alpha=\sqrt3\ \Rightarrow\ \alpha=60^\circ$.`,
      full: [String.raw`$BC\perp AD$, ולכן $BC$ הוא גובה בשני המשולשים: $S_{ABC}=\dfrac12\cdot AC\cdot BC$, $S_{BCD}=\dfrac12\cdot CD\cdot BC$.`, String.raw`$S_{BCD}=3S_{ABC}$ פירושו $CD=3\cdot AC$.`, String.raw`$\dfrac{2R\sin^2\alpha}{\cos\alpha}=6R\cos\alpha\ \Rightarrow\ \sin^2\alpha=3\cos^2\alpha$.`, String.raw`$\alpha$ חדה, ולכן $\cos\alpha\ne0$: $\tan^2\alpha=3$, ו-$\tan\alpha=\sqrt3$ (הטנגנס של זווית חדה חיובי).`, String.raw`$\alpha=60^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון $R=5$, ו-$\alpha$ היא הזווית שמצאתם בסעיף ג. חשבו את אורך הקשת הקטנה $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`איזו זווית מרכזית נשענת על הקשת $BC$?`, String.raw`הזווית ההיקפית $CAB=\alpha$ נשענת על הקשת $BC$, ולכן $\angle BOC=2\alpha=120^\circ$.`],
      check: { kind: 'numeric', answer: 10.4719755, verify: '(2*60)/360*2*pi*5' },
      short: String.raw`$\angle BOC=2\alpha=120^\circ$, ולכן $\ell=\dfrac{120}{360}\cdot2\pi\cdot5=\dfrac{10\pi}{3}\approx10.47$.`,
      full: [String.raw`הזווית ההיקפית $CAB$ והזווית המרכזית $BOC$ נשענות על אותה קשת $BC$, ולכן $\angle BOC=2\cdot60^\circ=120^\circ$.`, String.raw`$\ell=\dfrac{120^\circ}{360^\circ}\cdot2\pi\cdot5=\dfrac{10\pi}{3}\approx10.47$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`עבור אותם נתונים ($R=5$ ו-$\alpha$ מסעיף ג), חשבו את השטח שכלוא בין הקטעים $BD$ ו-$CD$ לבין הקשת הקטנה $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`השטח המבוקש הוא החלק של המשולש $ABD$ שנמצא מחוץ לעיגול.`, String.raw`החלק של המשולש $ABD$ שבתוך העיגול מורכב מהמשולש $AOC$ ומהגזרה $BOC$.`, String.raw`$S_{ABD}=\dfrac12\cdot AB\cdot BD$ עם $BD=2R\tan\alpha$; $S_{AOC}=\dfrac12R^2\sin\angle AOC$ עם $\angle AOC=180^\circ-120^\circ$.`],
      check: { kind: 'numeric', answer: 49.5972841, verify: '(1/2)*(2*5)*(2*5*tan(60*pi/180)) - (1/2)*5^2*sin((180-2*60)*pi/180) - (2*60)/360*pi*5^2' },
      short: String.raw`$S_{ABD}-S_{AOC}-S_{\widehat{BOC}}=50\sqrt3-\dfrac{25\sqrt3}{4}-\dfrac{25\pi}{3}\approx49.60$.`,
      full: [String.raw`$BD=AB\tan\alpha=10\tan60^\circ=10\sqrt3$, ולכן $S_{ABD}=\dfrac12\cdot10\cdot10\sqrt3=50\sqrt3\approx86.60$.`, String.raw`$\angle AOC=180^\circ-120^\circ=60^\circ$, ולכן $S_{AOC}=\dfrac12\cdot5^2\cdot\sin60^\circ=\dfrac{25\sqrt3}{4}\approx10.83$.`, String.raw`שטח הגזרה $BOC$: $\dfrac{120^\circ}{360^\circ}\cdot\pi\cdot5^2=\dfrac{25\pi}{3}\approx26.18$.`, String.raw`החלק של המשולש $ABD$ שבתוך העיגול הוא המשולש $AOC$ יחד עם הגזרה $BOC$. לכן השטח המבוקש: $86.60-10.83-26.18\approx49.60$.`],
    },
  ],
};

const e11: Exercise = {
  id: 'tci-11',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-circle-measure', 'trig-equations'],
  intro: String.raw`נתונה גזרה $AOB$ של מעגל שמרכזו $O$ ורדיוסו $R$. הזווית המרכזית של הגזרה היא $\angle AOB=2\alpha$ ($0^\circ<\alpha<90^\circ$). מעגל שמרכזו $M$ ורדיוסו $r$ חסום בגזרה: הוא משיק לרדיוס $OA$ בנקודה $E$, לרדיוס $OB$ בנקודה $F$, ולקשת $AB$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [10.3923, 6], B: [10.3923, -6], M: [8, 0], E: [6, 3.4641], F: [6, -3.4641] }, circles: [{ center: 'O', radius: 12, dashed: true }, { center: 'M', radius: 4 }], segments: [{ from: 'O', to: 'A', label: 'R' }, ['O', 'B'], { from: 'O', to: 'M', dashed: true }], angles: [{ at: 'O', from: 'M', to: 'A', label: 'α' }], dots: ['O', 'M', 'E', 'F'] },
  solutionDiagram: { kind: 'geo', points: { O: [0, 0], A: [10.3923, 6], B: [10.3923, -6], M: [8, 0], E: [6, 3.4641], F: [6, -3.4641], K: [12, 0] }, circles: [{ center: 'O', radius: 12, dashed: true }, { center: 'M', radius: 4 }], segments: [{ from: 'O', to: 'A', label: 'R' }, ['O', 'B'], { from: 'O', to: 'M', dashed: true, label: 'R−r' }, { from: 'M', to: 'K', dashed: true, label: 'r' }, { from: 'M', to: 'E', accent: true, label: 'r' }, { from: 'E', to: 'F', dashed: true }], angles: [{ at: 'O', from: 'M', to: 'A', label: 'α' }, { at: 'E', from: 'M', to: 'O', right: true }], dots: ['O', 'M', 'E', 'F', 'K'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו: $r=\dfrac{R\sin\alpha}{1+\sin\alpha}$.`,
      hints: [String.raw`המעגל הקטן משיק לשני הרדיוסים, ולכן מרכזו $M$ נמצא על חוצה הזווית $AOB$.`, String.raw`נקודת ההשקה של שני המעגלים נמצאת על הישר $OM$, ולכן $OM=R-r$.`, String.raw`במשולש ישר הזווית $OEM$: $\sin\alpha=\dfrac{ME}{OM}=\dfrac{r}{R-r}$.`],
      check: { kind: 'self' },
      short: String.raw`$OM=R-r$, $ME=r$, $ME\perp OA$: $\sin\alpha=\dfrac{r}{R-r}$, ומכאן $r=\dfrac{R\sin\alpha}{1+\sin\alpha}$.`,
      full: [String.raw`$ME\perp OA$ ו-$MF\perp OB$ (רדיוס מאונך למשיק), ו-$ME=MF=r$. לכן $M$ נמצאת במרחק שווה משני שוקי הזווית, כלומר על חוצה הזווית: $\angle EOM=\alpha$.`, String.raw`כששני מעגלים משיקים, נקודת ההשקה נמצאת על הישר שמחבר את המרכזים. המעגל הקטן משיק לקשת מבפנים, ולכן $OM=R-r$.`, String.raw`במשולש ישר הזווית $OEM$: $\sin\alpha=\dfrac{ME}{OM}=\dfrac{r}{R-r}$.`, String.raw`$r=(R-r)\sin\alpha\ \Rightarrow\ r(1+\sin\alpha)=R\sin\alpha\ \Rightarrow\ r=\dfrac{R\sin\alpha}{1+\sin\alpha}$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון: $R=12$ והזווית המרכזית של הגזרה היא $60^\circ$. חשבו את $r$.`,
      hints: [String.raw`שימו לב: הזווית המרכזית היא $2\alpha$, ולא $\alpha$.`, String.raw`$\alpha=30^\circ$. הציבו בנוסחה מסעיף א.`],
      check: { kind: 'numeric', answer: 4, verify: '12*sin(60/2*pi/180)/(1+sin(60/2*pi/180))' },
      short: String.raw`$\alpha=30^\circ$: $r=\dfrac{12\cdot0.5}{1+0.5}=4$.`,
      full: [String.raw`$2\alpha=60^\circ$, ולכן $\alpha=30^\circ$.`, String.raw`$r=\dfrac{R\sin\alpha}{1+\sin\alpha}=\dfrac{12\cdot\sin30^\circ}{1+\sin30^\circ}=\dfrac{6}{1.5}=4$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור הנתונים של סעיף ב, חשבו את שטח החלק של הגזרה שנמצא מחוץ לעיגול החסום. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`העיגול החסום נמצא כולו בתוך הגזרה, ולכן מחסרים: שטח הגזרה פחות שטח העיגול.`, String.raw`שטח הגזרה: $\dfrac{60^\circ}{360^\circ}\cdot\pi\cdot12^2$.`],
      check: { kind: 'numeric', answer: 25.1327412, verify: '60/360*pi*12^2 - pi*(12*sin(60/2*pi/180)/(1+sin(60/2*pi/180)))^2' },
      short: String.raw`$\dfrac{60}{360}\cdot144\pi-\pi\cdot4^2=24\pi-16\pi=8\pi\approx25.13$.`,
      full: [String.raw`שטח הגזרה: $\dfrac{60^\circ}{360^\circ}\cdot\pi\cdot12^2=24\pi$.`, String.raw`שטח העיגול החסום: $\pi r^2=16\pi$.`, String.raw`השטח המבוקש: $24\pi-16\pi=8\pi\approx25.13$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`עבור הנתונים של סעיף ב, חשבו את אורך הקטע $EF$ שמחבר את נקודות ההשקה שעל הרדיוסים. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו תחילה את $OE$ במשולש ישר הזווית $OEM$.`, String.raw`$OE=OM\cos\alpha=(R-r)\cos\alpha$, ו-$OE=OF$ (שני משיקים מאותה נקודה).`, String.raw`במשולש שווה-השוקיים $EOF$ זווית הראש היא $60^\circ$. מה אפשר לומר על משולש כזה?`],
      check: { kind: 'numeric', answer: 6.92820323, tol: 0.01, verify: '2*(12-12*sin(pi/6)/(1+sin(pi/6)))*cos(pi/6)*sin(60/2*pi/180)' },
      short: String.raw`$OE=OF=8\cos30^\circ=4\sqrt3$, $\angle EOF=60^\circ$: המשולש שווה-צלעות, $EF=4\sqrt3\approx6.93$.`,
      full: [String.raw`$OM=R-r=12-4=8$.`, String.raw`במשולש ישר הזווית $OEM$: $OE=OM\cos30^\circ=8\cdot\dfrac{\sqrt3}{2}=4\sqrt3$.`, String.raw`$OE=OF$ (שני משיקים למעגל מאותה נקודה), ו-$\angle EOF=60^\circ$, ולכן המשולש $EOF$ שווה-צלעות.`, String.raw`$EF=4\sqrt3\approx6.93$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`בגזרה אחרת רדיוס המעגל החסום הוא $r=\dfrac38R$. מצאו את הזווית המרכזית של הגזרה (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו $r=\dfrac38R$ בנוסחה מסעיף א וצמצמו ב-$R$.`, String.raw`$\dfrac{\sin\alpha}{1+\sin\alpha}=\dfrac38$ היא משוואה ממעלה ראשונה ב-$\sin\alpha$.`, String.raw`אל תשכחו: הזווית המרכזית היא $2\alpha$.`],
      check: { kind: 'numeric', answer: 73.7397953, verify: '2*asin((3/8)/(1-3/8))*180/pi' },
      short: String.raw`$8\sin\alpha=3+3\sin\alpha\ \Rightarrow\ \sin\alpha=0.6$, $\alpha\approx36.87^\circ$, והזווית המרכזית $2\alpha\approx73.74^\circ$.`,
      full: [String.raw`$\dfrac{R\sin\alpha}{1+\sin\alpha}=\dfrac38R\ \Rightarrow\ \dfrac{\sin\alpha}{1+\sin\alpha}=\dfrac38$.`, String.raw`$8\sin\alpha=3+3\sin\alpha\ \Rightarrow\ 5\sin\alpha=3\ \Rightarrow\ \sin\alpha=0.6$.`, String.raw`$\alpha$ חדה, ולכן $\alpha\approx36.87^\circ$.`, String.raw`הזווית המרכזית: $2\alpha\approx73.74^\circ$.`],
    },
  ],
};

const e12: Exercise = {
  id: 'tci-12',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities', 'trig-equations'],
  intro: String.raw`$AD$ הוא קוטר במעגל שמרכזו $O$ ורדיוסו $R$. המיתרים $AB$ ו-$AC$ נמצאים משני צדי הקוטר, כך ש-$\angle BAD=\alpha$ ו-$\angle CAD=2\alpha$, כאשר $0^\circ<\alpha<45^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-10, 0], D: [10, 0], B: [7.1934, 6.9466], C: [0.349, -9.9939] }, circles: [{ center: 'O', radius: 10 }], segments: [['A', 'D'], ['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D'], { from: 'B', to: 'C', dashed: true }], angles: [{ at: 'A', from: 'D', to: 'B', label: 'α' }, { at: 'A', from: 'C', to: 'D', label: '2α' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $R$ ו-$\alpha$ את שטח המשולש $ABD$.`,
      hints: [String.raw`זווית היקפית שנשענת על קוטר היא ישרה: $\angle ABD=90^\circ$.`, String.raw`$AB=2R\cos\alpha$ ו-$BD=2R\sin\alpha$.`, String.raw`אחרי שמכפילים, השתמשו בזהות $2\sin\alpha\cos\alpha=\sin2\alpha$.`],
      check: { kind: 'choice', options: [String.raw`$2R^2\sin2\alpha$`, String.raw`$R^2\sin2\alpha$`, String.raw`$\dfrac12R^2\sin2\alpha$`, String.raw`$R^2\sin\alpha$`], correct: 1 },
      short: String.raw`$\angle ABD=90^\circ$: $S=\dfrac12\cdot2R\cos\alpha\cdot2R\sin\alpha=R^2\sin2\alpha$.`,
      full: [String.raw`הזווית $ABD$ נשענת על הקוטר $AD$, ולכן $\angle ABD=90^\circ$.`, String.raw`במשולש ישר הזווית $ABD$ היתר הוא $AD=2R$: $AB=2R\cos\alpha$, $BD=2R\sin\alpha$.`, String.raw`$S_{ABD}=\dfrac12\cdot AB\cdot BD=2R^2\sin\alpha\cos\alpha=R^2\sin2\alpha$.`, String.raw`הביטוי $\dfrac12R^2\sin2\alpha$ הוא שטח המשולש $BOD$ (שוקיים $R$ וזווית ראש $2\alpha$), שהוא רק חצי מהמשולש $ABD$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הביעו באמצעות $R$ ו-$\alpha$ את אורך המיתר $BC$.`,
      hints: [String.raw`איזו זווית היקפית נשענת על המיתר $BC$?`, String.raw`$\angle BAC=\alpha+2\alpha=3\alpha$, והמעגל חוסם את המשולש $ABC$.`, String.raw`משפט הסינוסים במשולש $ABC$: $\dfrac{BC}{\sin\angle BAC}=2R$.`],
      check: { kind: 'choice', options: [String.raw`$2R\cos3\alpha$`, String.raw`$R\sin3\alpha$`, String.raw`$2R\sin\alpha+2R\sin2\alpha$`, String.raw`$2R\sin3\alpha$`], correct: 3 },
      short: String.raw`$\angle BAC=3\alpha$, ולפי משפט הסינוסים $BC=2R\sin3\alpha$.`,
      full: [String.raw`המיתרים משני צדי הקוטר, ולכן $\angle BAC=\angle BAD+\angle CAD=3\alpha$.`, String.raw`המשולש $ABC$ חסום במעגל שרדיוסו $R$. לפי משפט הסינוסים: $\dfrac{BC}{\sin3\alpha}=2R$.`, String.raw`$BC=2R\sin3\alpha$.`, String.raw`הביטוי $2R\sin\alpha+2R\sin2\alpha$ הוא $BD+DC$, אורך הקו השבור דרך $D$, והוא ארוך מהמיתר $BC$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון ששטח המשולש $ACD$ גדול פי $1.2$ משטח המשולש $ABD$. מצאו את $\alpha$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הביעו את שטח המשולש $ACD$ באותה דרך כמו בסעיף א, עם הזווית $2\alpha$.`, String.raw`$S_{ACD}=R^2\sin4\alpha$. המשוואה: $\sin4\alpha=1.2\sin2\alpha$.`, String.raw`$\sin4\alpha=2\sin2\alpha\cos2\alpha$. בתחום הנתון $\sin2\alpha\ne0$, ולכן מותר לחלק בו.`],
      check: { kind: 'numeric', answer: 26.5650512, verify: 'root("sin(4*x)-1.2*sin(2*x)", 0.2, 0.7)*180/pi' },
      short: String.raw`$\sin4\alpha=1.2\sin2\alpha\ \Rightarrow\ 2\cos2\alpha=1.2\ \Rightarrow\ \cos2\alpha=0.6$, $2\alpha\approx53.13^\circ$, $\alpha\approx26.57^\circ$.`,
      full: [String.raw`$\angle ACD=90^\circ$ (נשענת על קוטר), ולכן $AC=2R\cos2\alpha$, $CD=2R\sin2\alpha$ ו-$S_{ACD}=2R^2\sin2\alpha\cos2\alpha=R^2\sin4\alpha$.`, String.raw`התנאי: $R^2\sin4\alpha=1.2\cdot R^2\sin2\alpha$, כלומר $\sin4\alpha=1.2\sin2\alpha$.`, String.raw`$2\sin2\alpha\cos2\alpha=1.2\sin2\alpha$. בתחום $0^\circ<\alpha<45^\circ$ מתקיים $\sin2\alpha>0$, ולכן מחלקים: $\cos2\alpha=0.6$.`, String.raw`$0^\circ<2\alpha<90^\circ$, ולכן $2\alpha\approx53.13^\circ$ ו-$\alpha\approx26.57^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון $R=10$, ו-$\alpha$ היא הזווית שמצאתם בסעיף ג. חשבו את שטח המרובע $ABDC$.`,
      hints: [String.raw`הקוטר $AD$ מחלק את המרובע לשני המשולשים $ABD$ ו-$ACD$.`, String.raw`$S=R^2\sin2\alpha+R^2\sin4\alpha$. מסעיף ג: $\cos2\alpha=0.6$, ולכן $\sin2\alpha=0.8$.`],
      check: { kind: 'numeric', answer: 176, verify: '10^2*(sin(acos(1.2/2))+sin(2*acos(1.2/2)))' },
      short: String.raw`$\sin2\alpha=0.8$, $\sin4\alpha=2\cdot0.8\cdot0.6=0.96$: $S=100\cdot(0.8+0.96)=176$.`,
      full: [String.raw`$S_{ABDC}=S_{ABD}+S_{ACD}=R^2\sin2\alpha+R^2\sin4\alpha$.`, String.raw`$\cos2\alpha=0.6$ ו-$2\alpha$ חדה, ולכן $\sin2\alpha=\sqrt{1-0.6^2}=0.8$.`, String.raw`$\sin4\alpha=2\sin2\alpha\cos2\alpha=2\cdot0.8\cdot0.6=0.96$.`, String.raw`$S_{ABDC}=100\cdot0.8+100\cdot0.96=176$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`עבור אותם נתונים ($R=10$ ו-$\alpha$ מסעיף ג), חשבו את אורך המיתר $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`השתמשו בביטוי מסעיף ב.`, String.raw`$3\alpha\approx3\cdot26.565^\circ=79.695^\circ$.`],
      check: { kind: 'numeric', answer: 19.6773982, verify: '2*10*sin(3*acos(1.2/2)/2)' },
      short: String.raw`$BC=2R\sin3\alpha=20\sin79.70^\circ\approx19.68$.`,
      full: [String.raw`$BC=2R\sin3\alpha$, ו-$3\alpha\approx79.695^\circ$.`, String.raw`$BC=20\sin79.695^\circ\approx19.68$.`],
    },
  ],
};

export const trigCircleProblems: ExerciseSet = {
  id: 'trig-circle-problems',
  questionnaire: '35581',
  title: 'טריגונומטריה במעגל',
  topicIds: [T],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
