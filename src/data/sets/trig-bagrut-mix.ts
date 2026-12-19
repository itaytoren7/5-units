import type { Exercise, ExerciseSet } from './types';

/**
 * סט: טריגונומטריה במישור, סט מסכם (שאלון 35581).
 * שתים-עשרה שאלות בסגנון שאלה 5, שמשלבות את כלי הפרק: משולשים ישרי זווית, משפטי הסינוסים והקוסינוסים,
 * שטחים, זהויות, פרמטר α, מעגלים ומשוואות בתוך בעיה.
 * 1–4 סעיף פתיחה · 5–8 שניים-שלושה סעיפים · 9–12 שאלות מלאות בסגנון בגרות.
 */

const T = 'trigonometry';
const SG = ['trig-triangle-solutions', 'trig-geometry-problems'];

const e1: Exercise = {
  id: 'tbm-1',
  level: 1,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במשולש $ABC$ נתון: $AB=7$, $BC=10$, $\angle ABC=48^\circ$. הנקודה $D$ נמצאת על הצלע $BC$ כך ש-$BD=4$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { B: [0, 0], C: [10, 0], A: [4.684, 5.202], D: [4, 0] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '7' }, { from: 'B', to: 'D', label: '4' }, { from: 'A', to: 'D', dashed: true }], angles: [{ at: 'B', from: 'C', to: 'A', label: '48°' }], dots: ['D'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $AD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`באיזה משולש נמצא הקטע $AD$, ומה ידוע במשולש הזה?`, String.raw`במשולש $ABD$ ידועות שתי צלעות ($AB=7$, $BD=4$) והזווית שביניהן ($48^\circ$).`, String.raw`משפט הקוסינוסים: $AD^2=AB^2+BD^2-2\cdot AB\cdot BD\cdot\cos48^\circ$.`],
      check: { kind: 'numeric', answer: 5.2467786349, verify: 'sqrt(7^2+4^2-2*7*4*cos(48*pi/180))' },
      short: String.raw`משפט הקוסינוסים במשולש $ABD$: $AD^2=49+16-56\cos48^\circ\approx27.53$, ולכן $AD\approx5.25$.`,
      full: [String.raw`הקטע $AD$ הוא צלע במשולש $ABD$, שבו $AB=7$, $BD=4$ והזווית שביניהן $\angle ABD=48^\circ$.`, String.raw`משפט הקוסינוסים: $AD^2=AB^2+BD^2-2\cdot AB\cdot BD\cdot\cos48^\circ=49+16-56\cos48^\circ$.`, String.raw`$AD^2\approx65-37.47=27.53$.`, String.raw`$AD\approx5.25$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'tbm-2',
  level: 1,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במעגל שמרכזו $O$ ורדיוסו $8$ נתון מיתר $AB$. $M$ היא אמצע המיתר, ומרחק המיתר מהמרכז הוא $OM=5$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [-6.245, -5], B: [6.245, -5], M: [0, -5] }, circles: [{ center: 'O', radius: 8 }], segments: [['A', 'B'], { from: 'O', to: 'A', label: '8' }, ['O', 'B'], { from: 'O', to: 'M', label: '5', dashed: true }], angles: [{ at: 'M', from: 'B', to: 'O', right: true }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית המרכזית $\angle AOB$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`קטע המחבר את מרכז המעגל עם אמצע מיתר מאונך למיתר. איזה משולש ישר זווית מתקבל?`, String.raw`במשולש $OMA$: היתר $OA=8$ והניצב $OM=5$ נמצא ליד הזווית $\angle AOM$.`, String.raw`$\cos\angle AOM=\dfrac58$, והמשולש $AOB$ שווה-שוקיים, ולכן $OM$ חוצה את $\angle AOB$.`],
      check: { kind: 'numeric', answer: 102.63562509, verify: '2*acos(5/8)*180/pi' },
      short: String.raw`$\cos\angle AOM=\dfrac58\ \Rightarrow\ \angle AOM\approx51.32^\circ$, ולכן $\angle AOB=2\cdot51.32^\circ\approx102.64^\circ$.`,
      full: [String.raw`$M$ אמצע המיתר, ולכן $OM\perp AB$. המשולש $OMA$ ישר זווית ($\angle M=90^\circ$).`, String.raw`$\cos\angle AOM=\dfrac{OM}{OA}=\dfrac58$, ולכן $\angle AOM\approx51.32^\circ$.`, String.raw`$OA=OB$ (רדיוסים), ולכן במשולש שווה-השוקיים $AOB$ הגובה $OM$ הוא גם חוצה זווית הראש.`, String.raw`$\angle AOB=2\cdot\angle AOM\approx102.64^\circ$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'tbm-3',
  level: 1,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities-angle'],
  intro: String.raw`במשולש שווה-השוקיים $ABC$ נתון: $AB=AC=b$, וזווית הבסיס היא $\angle ABC=\alpha$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { B: [0, 0], C: [6, 0], A: [3, 4.5] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: 'b' }, { from: 'A', to: 'C', label: 'b' }], angles: [{ at: 'B', from: 'C', to: 'A', label: 'α' }, { at: 'C', from: 'A', to: 'B', label: 'α' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $b$ ו-$\alpha$ את שטח המשולש $ABC$.`,
      hints: [String.raw`ידועות שתי השוקיים. איזו זווית נמצאת ביניהן?`, String.raw`זווית הראש היא $\angle BAC=180^\circ-2\alpha$, ו-$S=\dfrac12\cdot AB\cdot AC\cdot\sin\angle BAC$.`, String.raw`$\sin(180^\circ-x)=\sin x$.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac12 b^2\sin\alpha$`, String.raw`$b^2\sin2\alpha$`, String.raw`$\dfrac12 b^2\sin2\alpha$`, String.raw`$\dfrac12 b^2\cos2\alpha$`], correct: 2 },
      short: String.raw`$\angle BAC=180^\circ-2\alpha$, ולכן $S=\dfrac12b^2\sin(180^\circ-2\alpha)=\dfrac12b^2\sin2\alpha$.`,
      full: [String.raw`סכום הזוויות במשולש $180^\circ$, ולכן זווית הראש: $\angle BAC=180^\circ-2\alpha$.`, String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin\angle BAC=\dfrac12b^2\sin(180^\circ-2\alpha)$.`, String.raw`$\sin(180^\circ-2\alpha)=\sin2\alpha$, ולכן $S=\dfrac12b^2\sin2\alpha$.`, String.raw`הביטוי $\dfrac12b^2\sin\alpha$ מתקבל אם מציבים בטעות את זווית הבסיס במקום את הזווית שבין השוקיים.`],
    },
  ],
};

const e4: Exercise = {
  id: 'tbm-4',
  level: 1,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-equations'],
  intro: String.raw`במלבן $ABCD$ האלכסונים נפגשים בנקודה $O$. אורך כל אלכסון הוא $12$, ושטח המלבן הוא $36$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [-5.796, -1.553], B: [5.796, -1.553], C: [5.796, 1.553], D: [-5.796, 1.553], O: [0, 0] }, polygons: [['A', 'B', 'C', 'D']], segments: [['A', 'C'], ['B', 'D']], dots: ['O'] },
  solutionDiagram: { kind: 'geo', points: { A: [-5.796, -1.553], B: [5.796, -1.553], C: [5.796, 1.553], D: [-5.796, 1.553], O: [0, 0] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'O', to: 'A', label: '6' }, { from: 'O', to: 'B', label: '6' }, ['O', 'C'], ['O', 'D']], angles: [{ at: 'O', from: 'B', to: 'C', label: '30°' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הזווית החדה שבין האלכסונים (במעלות).`,
      hints: [String.raw`האלכסונים במלבן שווים וחוצים זה את זה. לאילו משולשים הם מחלקים את המלבן, ומה אורכי השוקיים שלהם?`, String.raw`מתקבלים ארבעה משולשים שווי-שוקיים ששוקיהם $6$. אם הזווית בין האלכסונים היא $\theta$, זוויות הראש הן $\theta$ ו-$180^\circ-\theta$.`, String.raw`שטח כל משולש הוא $\dfrac12\cdot6\cdot6\cdot\sin\theta$ (כי $\sin(180^\circ-\theta)=\sin\theta$). סכום הארבעה הוא $36$.`],
      check: { kind: 'numeric', answer: 30, verify: 'asin(36/(4*0.5*(12/2)^2))*180/pi' },
      short: String.raw`$4\cdot\dfrac12\cdot6\cdot6\cdot\sin\theta=36\ \Rightarrow\ \sin\theta=\dfrac12$, והזווית החדה היא $\theta=30^\circ$.`,
      full: [String.raw`האלכסונים במלבן שווים וחוצים זה את זה, ולכן $OA=OB=OC=OD=6$.`, String.raw`נסמן ב-$\theta$ את הזווית החדה שבין האלכסונים. זוויות הראש של ארבעת המשולשים הן $\theta$, $180^\circ-\theta$, $\theta$, $180^\circ-\theta$.`, String.raw`$\sin(180^\circ-\theta)=\sin\theta$, ולכן שטח כל אחד מהמשולשים הוא $\dfrac12\cdot6\cdot6\cdot\sin\theta=18\sin\theta$.`, String.raw`$4\cdot18\sin\theta=36\ \Rightarrow\ \sin\theta=\dfrac12$.`, String.raw`הפתרונות בין $0^\circ$ ל-$180^\circ$ הם $30^\circ$ ו-$150^\circ$; אלה שתי הזוויות שבין האלכסונים, והחדה היא $30^\circ$.`],
    },
  ],
};

const e5: Exercise = {
  id: 'tbm-5',
  level: 2,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במשולש $ABC$ נתון: $AB=11$, $\angle BAC=40^\circ$, $\angle ACB=65^\circ$. הנקודה $D$ נמצאת על הצלע $AC$ כך ש-$BD=BC$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], C: [11.724, 0], B: [8.427, 7.071], D: [5.129, 0] }, polygons: [['A', 'C', 'B']], segments: [{ from: 'A', to: 'B', label: '11' }, ['B', 'D']], angles: [{ at: 'A', from: 'C', to: 'B', label: '40°' }, { at: 'C', from: 'B', to: 'A', label: '65°' }], dots: ['D'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש $ABC$ ידועות צלע והזווית שמולה, ועוד זווית.`, String.raw`משפט הסינוסים: $\dfrac{BC}{\sin40^\circ}=\dfrac{AB}{\sin65^\circ}$.`],
      check: { kind: 'numeric', answer: 7.8016142062, verify: '11*sin(40*pi/180)/sin(65*pi/180)' },
      short: String.raw`משפט הסינוסים: $BC=\dfrac{11\sin40^\circ}{\sin65^\circ}\approx7.80$.`,
      full: [String.raw`מול הצלע $AB=11$ נמצאת הזווית $C=65^\circ$, ומול הצלע $BC$ נמצאת הזווית $A=40^\circ$.`, String.raw`משפט הסינוסים: $\dfrac{BC}{\sin40^\circ}=\dfrac{11}{\sin65^\circ}$.`, String.raw`$BC=\dfrac{11\sin40^\circ}{\sin65^\circ}\approx7.80$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הקטע $DC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`המשולש $BDC$ שווה-שוקיים ($BD=BC$). מהן זוויות הבסיס שלו?`, String.raw`$\angle BDC=\angle BCD=65^\circ$. הורידו גובה מ-$B$ לבסיס $DC$: הוא חוצה את הבסיס.`, String.raw`$DC=2\cdot BC\cdot\cos65^\circ$.`],
      check: { kind: 'numeric', answer: 6.5942092692, verify: '2*(11*sin(40*pi/180)/sin(65*pi/180))*cos(65*pi/180)' },
      short: String.raw`במשולש שווה-השוקיים $BDC$ זוויות הבסיס $65^\circ$, ולכן $DC=2\cdot BC\cdot\cos65^\circ\approx6.59$.`,
      full: [String.raw`$BD=BC$, ולכן המשולש $BDC$ שווה-שוקיים שבסיסו $DC$, וזוויות הבסיס שלו: $\angle BDC=\angle BCD=65^\circ$.`, String.raw`הגובה מ-$B$ לבסיס $DC$ חוצה אותו. במשולש ישר הזווית שנוצר: חצי הבסיס הוא $BC\cdot\cos65^\circ$.`, String.raw`$DC=2\cdot BC\cdot\cos65^\circ\approx2\cdot7.80\cdot\cos65^\circ\approx6.59$.`, String.raw`דרך אחרת: $\angle DBC=180^\circ-2\cdot65^\circ=50^\circ$, ולפי משפט הסינוסים $DC=\dfrac{BC\sin50^\circ}{\sin65^\circ}\approx6.59$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש $ABD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש $ABD$ ידועות $AB$ והזווית $A$. איזו צלע נוספת דרושה לנוסחת השטח?`, String.raw`$AD=AC-DC$. את $AC$ מוצאים במשפט הסינוסים: מול $AC$ נמצאת הזווית $\angle ABC=75^\circ$.`, String.raw`$S_{ABD}=\dfrac12\cdot AB\cdot AD\cdot\sin40^\circ$.`],
      check: { kind: 'numeric', answer: 18.13407549, verify: '0.5*11*(11*sin(75*pi/180)/sin(65*pi/180)-2*(11*sin(40*pi/180)/sin(65*pi/180))*cos(65*pi/180))*sin(40*pi/180)' },
      short: String.raw`$AC=\dfrac{11\sin75^\circ}{\sin65^\circ}\approx11.72$, $AD\approx11.72-6.59=5.13$, $S_{ABD}=\dfrac12\cdot11\cdot5.13\cdot\sin40^\circ\approx18.13$.`,
      full: [String.raw`$\angle ABC=180^\circ-40^\circ-65^\circ=75^\circ$.`, String.raw`משפט הסינוסים במשולש $ABC$: $AC=\dfrac{11\sin75^\circ}{\sin65^\circ}\approx11.72$.`, String.raw`$AD=AC-DC\approx11.72-6.59=5.13$.`, String.raw`$S_{ABD}=\dfrac12\cdot AB\cdot AD\cdot\sin40^\circ\approx\dfrac12\cdot11\cdot5.13\cdot\sin40^\circ\approx18.13$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'tbm-6',
  level: 2,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`$AB$ הוא קוטר במעגל שמרכזו $O$, ואורכו $10$. הנקודות $C$ ו-$D$ נמצאות על המעגל, מאותו צד של הקוטר, כך ש-$\angle CAB=32^\circ$ ו-$\angle DAB=60^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [-5, 0], B: [5, 0], O: [0, 0], C: [2.192, 4.494], D: [-2.5, 4.33] }, circles: [{ center: 'O', radius: 5 }], polygons: [['A', 'B', 'C', 'D']], segments: [['A', 'C']], angles: [{ at: 'A', from: 'B', to: 'C', label: '32°' }], labels: [{ at: 'A', text: '∠DAB=60°', dx: -34, dy: 26 }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך המיתר $AC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מהי הזווית $\angle ACB$? היא נשענת על הקוטר.`, String.raw`זווית היקפית הנשענת על קוטר היא ישרה, ולכן המשולש $ACB$ ישר זווית והיתר שלו $AB=10$.`, String.raw`$\cos32^\circ=\dfrac{AC}{AB}$.`],
      check: { kind: 'numeric', answer: 8.4804809616, verify: '10*cos(32*pi/180)' },
      short: String.raw`$\angle ACB=90^\circ$ (נשענת על קוטר), ולכן $AC=10\cos32^\circ\approx8.48$.`,
      full: [String.raw`זווית היקפית הנשענת על קוטר היא בת $90^\circ$, ולכן $\angle ACB=90^\circ$.`, String.raw`במשולש ישר הזווית $ACB$: $\cos32^\circ=\dfrac{AC}{AB}$.`, String.raw`$AC=10\cos32^\circ\approx8.48$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך המיתר $CD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מהי הזווית $\angle CAD$?`, String.raw`$\angle CAD=60^\circ-32^\circ=28^\circ$. המשולש $ACD$ חסום במעגל שרדיוסו $5$.`, String.raw`משפט הסינוסים: $\dfrac{CD}{\sin\angle CAD}=2R$.`],
      check: { kind: 'numeric', answer: 4.6947156279, verify: 'sqrt((10*cos(60*pi/180))^2+(10*cos(32*pi/180))^2-2*(10*cos(60*pi/180))*(10*cos(32*pi/180))*cos(28*pi/180))' },
      short: String.raw`$\angle CAD=28^\circ$, ובמשולש $ACD$ החסום במעגל: $CD=2R\sin28^\circ=10\sin28^\circ\approx4.69$.`,
      full: [String.raw`$\angle CAD=\angle DAB-\angle CAB=60^\circ-32^\circ=28^\circ$.`, String.raw`המשולש $ACD$ חסום במעגל שרדיוסו $R=5$. לפי משפט הסינוסים: $\dfrac{CD}{\sin\angle CAD}=2R$.`, String.raw`$CD=10\sin28^\circ\approx4.69$.`, String.raw`דרך אחרת: $\angle ADB=90^\circ$, ולכן $AD=10\cos60^\circ=5$; משפט הקוסינוסים במשולש $ACD$: $CD^2=5^2+8.48^2-2\cdot5\cdot8.48\cdot\cos28^\circ\approx22.04$, $CD\approx4.69$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המרובע $ABCD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`האלכסון $AC$ מחלק את המרובע לשני משולשים: $ABC$ ו-$ACD$.`, String.raw`$S_{ABC}=\dfrac12\cdot AB\cdot AC\cdot\sin32^\circ$. למשולש $ACD$ דרוש $AD$: גם $\angle ADB$ נשענת על הקוטר.`, String.raw`$AD=10\cos60^\circ=5$, ו-$S_{ACD}=\dfrac12\cdot AC\cdot AD\cdot\sin28^\circ$.`],
      check: { kind: 'numeric', answer: 32.423212783, verify: '0.5*5^2*(sin(2*32*pi/180)+sin(2*28*pi/180)+sin((180-2*60)*pi/180))' },
      short: String.raw`$S_{ABC}=\dfrac12\cdot10\cdot8.48\cdot\sin32^\circ\approx22.47$, $AD=5$, $S_{ACD}=\dfrac12\cdot8.48\cdot5\cdot\sin28^\circ\approx9.95$; סך הכול $\approx32.42$.`,
      full: [String.raw`$S_{ABC}=\dfrac12\cdot AB\cdot AC\cdot\sin32^\circ\approx\dfrac12\cdot10\cdot8.48\cdot\sin32^\circ\approx22.47$.`, String.raw`$\angle ADB=90^\circ$ (נשענת על קוטר), ולכן במשולש $ADB$: $AD=10\cos60^\circ=5$.`, String.raw`$S_{ACD}=\dfrac12\cdot AC\cdot AD\cdot\sin28^\circ\approx\dfrac12\cdot8.48\cdot5\cdot\sin28^\circ\approx9.95$.`, String.raw`$S_{ABCD}=S_{ABC}+S_{ACD}\approx22.47+9.95=32.42$.`, String.raw`בדיקה בדרך אחרת: הזוויות המרכזיות הן $\angle BOC=64^\circ$, $\angle COD=56^\circ$, $\angle DOA=60^\circ$, ולכן $S=\dfrac12\cdot5^2\cdot(\sin64^\circ+\sin56^\circ+\sin60^\circ)\approx32.42$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'tbm-7',
  level: 2,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities', 'trig-equations'],
  intro: String.raw`במעוין $ABCD$ אורך הצלע הוא $a$, והזווית החדה היא $\angle BAD=2\alpha$. האלכסונים $AC$ ו-$BD$ נפגשים בנקודה $O$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [6, 0], C: [9.857, 4.596], D: [3.857, 4.596], O: [4.928, 2.298] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: 'a' }, { from: 'A', to: 'C', dashed: true }, { from: 'B', to: 'D', dashed: true }], angles: [{ at: 'A', from: 'B', to: 'C', label: 'α' }, { at: 'A', from: 'C', to: 'D', label: 'α' }, { at: 'O', from: 'B', to: 'C', right: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $a$ ו-$\alpha$ את אורכי האלכסונים $AC$ ו-$BD$.`,
      hints: [String.raw`האלכסונים במעוין מאונכים זה לזה, חוצים זה את זה וחוצים את זוויות המעוין.`, String.raw`במשולש ישר הזווית $AOB$: היתר $AB=a$ והזווית $\angle OAB=\alpha$.`, String.raw`$AO=a\cos\alpha$, $BO=a\sin\alpha$, וכל אלכסון הוא פעמיים חציו.`],
      check: { kind: 'choice', options: [String.raw`$AC=2a\sin\alpha,\ BD=2a\cos\alpha$`, String.raw`$AC=2a\cos\alpha,\ BD=2a\sin\alpha$`, String.raw`$AC=a\cos\alpha,\ BD=a\sin\alpha$`, String.raw`$AC=2a\cos2\alpha,\ BD=2a\sin2\alpha$`], correct: 1 },
      short: String.raw`במשולש $AOB$: $AO=a\cos\alpha$, $BO=a\sin\alpha$, ולכן $AC=2a\cos\alpha$, $BD=2a\sin\alpha$.`,
      full: [String.raw`האלכסונים במעוין מאונכים וחוצים את הזוויות, ולכן במשולש $AOB$: $\angle AOB=90^\circ$, $\angle OAB=\alpha$, והיתר $AB=a$.`, String.raw`$AO=a\cos\alpha$ ו-$BO=a\sin\alpha$.`, String.raw`האלכסונים חוצים זה את זה: $AC=2\cdot AO=2a\cos\alpha$, $BD=2\cdot BO=2a\sin\alpha$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו: $(AC+BD)^2=4a^2\left(1+\sin2\alpha\right)$.`,
      hints: [String.raw`הציבו את הביטויים מסעיף א ופתחו סוגריים.`, String.raw`$(\cos\alpha+\sin\alpha)^2=\cos^2\alpha+2\sin\alpha\cos\alpha+\sin^2\alpha$. אילו שתי זהויות מפשטות את הביטוי?`],
      check: { kind: 'self' },
      short: String.raw`$(AC+BD)^2=4a^2(\cos\alpha+\sin\alpha)^2=4a^2(1+2\sin\alpha\cos\alpha)=4a^2(1+\sin2\alpha)$.`,
      full: [String.raw`$AC+BD=2a\cos\alpha+2a\sin\alpha=2a(\cos\alpha+\sin\alpha)$.`, String.raw`$(AC+BD)^2=4a^2\left(\cos^2\alpha+2\sin\alpha\cos\alpha+\sin^2\alpha\right)$.`, String.raw`$\sin^2\alpha+\cos^2\alpha=1$ ו-$2\sin\alpha\cos\alpha=\sin2\alpha$.`, String.raw`לכן $(AC+BD)^2=4a^2\left(1+\sin2\alpha\right)$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון שסכום אורכי האלכסונים הוא $\sqrt6\,a$. מצאו את הזווית החדה של המעוין (במעלות).`,
      hints: [String.raw`העלו את הנתון בריבוע והשוו לביטוי מסעיף ב.`, String.raw`$6a^2=4a^2(1+\sin2\alpha)$, ומכאן $\sin2\alpha=\dfrac12$.`, String.raw`הזווית המבוקשת היא $2\alpha$ עצמה, והיא חדה.`],
      check: { kind: 'numeric', answer: 30, verify: 'asin(sqrt(6)^2/4-1)*180/pi' },
      short: String.raw`$6a^2=4a^2(1+\sin2\alpha)\ \Rightarrow\ \sin2\alpha=\dfrac12$; $2\alpha$ חדה, ולכן $\angle BAD=2\alpha=30^\circ$.`,
      full: [String.raw`$AC+BD=\sqrt6\,a$, ולכן $(AC+BD)^2=6a^2$.`, String.raw`לפי סעיף ב: $4a^2(1+\sin2\alpha)=6a^2\ \Rightarrow\ 1+\sin2\alpha=\dfrac32\ \Rightarrow\ \sin2\alpha=\dfrac12$.`, String.raw`$2\alpha=30^\circ$ או $2\alpha=150^\circ$. נתון ש-$\angle BAD=2\alpha$ היא הזווית החדה, ולכן $2\alpha=30^\circ$.`, String.raw`הזווית החדה של המעוין היא $30^\circ$ (ו-$\alpha=15^\circ$).`],
    },
  ],
};

const e8: Exercise = {
  id: 'tbm-8',
  level: 2,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities', 'trig-equations'],
  intro: String.raw`במשולש $ABC$ נתון: $AB=5$, $AC=8$. מסמנים $\angle ACB=\gamma$, ונתון ש-$\angle ABC=\gamma+30^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { B: [0, 0], C: [8.783, 0], A: [2.171, 4.504] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '5' }, { from: 'A', to: 'C', label: '8' }], angles: [{ at: 'C', from: 'A', to: 'B', label: 'γ' }, { at: 'B', from: 'C', to: 'A', label: 'γ+30°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו: $\tan\gamma=\dfrac{5}{16-5\sqrt3}$.`,
      hints: [String.raw`מול $AB$ נמצאת הזווית $\gamma$, ומול $AC$ נמצאת הזווית $\gamma+30^\circ$. איזה משפט מקשר ביניהן?`, String.raw`משפט הסינוסים: $\dfrac{5}{\sin\gamma}=\dfrac{8}{\sin(\gamma+30^\circ)}$. פתחו את $\sin(\gamma+30^\circ)$ לפי נוסחת סינוס של סכום.`, String.raw`מתקבלת משוואה מהצורה $p\sin\gamma=q\cos\gamma$; חלקו ב-$\cos\gamma$.`],
      check: { kind: 'self' },
      short: String.raw`$8\sin\gamma=5\sin(\gamma+30^\circ)=\dfrac{5\sqrt3}{2}\sin\gamma+\dfrac52\cos\gamma$, ולכן $(16-5\sqrt3)\sin\gamma=5\cos\gamma$ ו-$\tan\gamma=\dfrac{5}{16-5\sqrt3}$.`,
      full: [String.raw`משפט הסינוסים במשולש $ABC$: $\dfrac{AB}{\sin\gamma}=\dfrac{AC}{\sin(\gamma+30^\circ)}$, כלומר $8\sin\gamma=5\sin(\gamma+30^\circ)$.`, String.raw`$\sin(\gamma+30^\circ)=\sin\gamma\cos30^\circ+\cos\gamma\sin30^\circ=\dfrac{\sqrt3}{2}\sin\gamma+\dfrac12\cos\gamma$.`, String.raw`$8\sin\gamma=\dfrac{5\sqrt3}{2}\sin\gamma+\dfrac52\cos\gamma$. כופלים ב-2: $(16-5\sqrt3)\sin\gamma=5\cos\gamma$.`, String.raw`$\cos\gamma\ne0$ (אילו $\cos\gamma=0$ היה מתקבל גם $\sin\gamma=0$), ולכן מחלקים ב-$\cos\gamma$: $\tan\gamma=\dfrac{5}{16-5\sqrt3}$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $\gamma$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`חשבו את ערכו של $\dfrac{5}{16-5\sqrt3}$ במחשבון.`, String.raw`$\gamma$ היא זווית במשולש וה-$\tan$ שלה חיובי, ולכן היא חדה ויש פתרון יחיד.`],
      check: { kind: 'numeric', answer: 34.26357108, verify: 'root("8*sin(x)-5*sin(x+pi/6)", 0.1, 1.4)*180/pi' },
      short: String.raw`$\tan\gamma=\dfrac{5}{16-5\sqrt3}\approx0.6812$, ולכן $\gamma\approx34.26^\circ$.`,
      full: [String.raw`$16-5\sqrt3\approx7.340$, ולכן $\tan\gamma\approx0.6812$.`, String.raw`$\gamma$ זווית במשולש, $0^\circ<\gamma<180^\circ$, ו-$\tan\gamma>0$, ולכן $\gamma$ חדה: $\gamma\approx34.26^\circ$.`, String.raw`בדיקה: $\angle B\approx64.26^\circ$, ואכן $\dfrac{5}{\sin34.26^\circ}\approx8.88\approx\dfrac{8}{\sin64.26^\circ}$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הצלע $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו תחילה את הזווית $\angle BAC$.`, String.raw`$\angle BAC=180^\circ-\gamma-(\gamma+30^\circ)=150^\circ-2\gamma$.`, String.raw`משפט הסינוסים: $\dfrac{BC}{\sin\angle BAC}=\dfrac{5}{\sin\gamma}$.`],
      check: { kind: 'numeric', answer: 8.7828108886, verify: '5*sin(5*pi/6-2*atan(5/(16-5*sqrt(3))))/sin(atan(5/(16-5*sqrt(3))))' },
      short: String.raw`$\angle BAC=150^\circ-2\gamma\approx81.47^\circ$, ולכן $BC=\dfrac{5\sin81.47^\circ}{\sin34.26^\circ}\approx8.78$.`,
      full: [String.raw`$\angle BAC=180^\circ-\gamma-(\gamma+30^\circ)=150^\circ-2\gamma\approx81.47^\circ$.`, String.raw`משפט הסינוסים: $\dfrac{BC}{\sin\angle BAC}=\dfrac{AB}{\sin\gamma}$.`, String.raw`$BC=\dfrac{5\sin81.47^\circ}{\sin34.26^\circ}\approx8.78$.`],
    },
  ],
};

const e9: Exercise = {
  id: 'tbm-9',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities', 'trig-identities-angle', 'trig-equations'],
  intro: String.raw`$ABC$ משולש שווה-צלעות שאורך צלעו $a$. הנקודה $D$ נמצאת על הצלע $BC$, ונתון $\angle BAD=\alpha$, כאשר $0^\circ<\alpha<60^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { B: [0, 0], C: [6, 0], A: [3, 5.196], D: [2.6, 0] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: 'a' }, ['A', 'D']], angles: [{ at: 'A', from: 'B', to: 'D', label: 'α' }, { at: 'B', from: 'C', to: 'A', label: '60°' }], dots: ['D'] },
  solutionDiagram: { kind: 'geo', points: { B: [0, 0], C: [6, 0], A: [3, 5.196], D: [2, 0] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '6' }, { from: 'A', to: 'D', label: '≈5.29', accent: true }, { from: 'B', to: 'D', label: '2' }, { from: 'D', to: 'C', label: '4' }], angles: [{ at: 'A', from: 'B', to: 'D', label: '≈19.11°' }], dots: ['D'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $a$ ו-$\alpha$ את אורך הקטע $AD$.`,
      hints: [String.raw`במשולש $ABD$ ידועות הצלע $AB=a$ ושתי זוויות: $\alpha$ ו-$60^\circ$.`, String.raw`$\angle ADB=180^\circ-60^\circ-\alpha=120^\circ-\alpha$, ו-$\sin(120^\circ-\alpha)=\sin(60^\circ+\alpha)$.`, String.raw`משפט הסינוסים: $\dfrac{AD}{\sin60^\circ}=\dfrac{AB}{\sin\angle ADB}$.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac{a\sin\alpha}{\sin(60^\circ+\alpha)}$`, String.raw`$\dfrac{\sqrt3\,a}{2\sin(60^\circ+\alpha)}$`, String.raw`$\dfrac{\sqrt3\,a}{2\sin\alpha}$`, String.raw`$\dfrac{2a\sin(60^\circ+\alpha)}{\sqrt3}$`], correct: 1 },
      short: String.raw`$\angle ADB=120^\circ-\alpha$; משפט הסינוסים: $AD=\dfrac{a\sin60^\circ}{\sin(120^\circ-\alpha)}=\dfrac{\sqrt3\,a}{2\sin(60^\circ+\alpha)}$.`,
      full: [String.raw`במשולש שווה-צלעות כל הזוויות $60^\circ$, ולכן במשולש $ABD$: $\angle B=60^\circ$ ו-$\angle ADB=180^\circ-60^\circ-\alpha=120^\circ-\alpha$.`, String.raw`משפט הסינוסים במשולש $ABD$: $\dfrac{AD}{\sin60^\circ}=\dfrac{a}{\sin(120^\circ-\alpha)}$.`, String.raw`$\sin(120^\circ-\alpha)=\sin\left(180^\circ-(60^\circ+\alpha)\right)=\sin(60^\circ+\alpha)$.`, String.raw`$AD=\dfrac{a\sin60^\circ}{\sin(60^\circ+\alpha)}=\dfrac{\sqrt3\,a}{2\sin(60^\circ+\alpha)}$.`, String.raw`הביטוי $\dfrac{a\sin\alpha}{\sin(60^\circ+\alpha)}$ הוא אורך הקטע $BD$, שנמצא מול הזווית $\alpha$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו: $\dfrac{BD}{DC}=\dfrac{\sin\alpha}{\sin(60^\circ-\alpha)}$.`,
      hints: [String.raw`הביעו את $BD$ במשולש $ABD$ ואת $DC$ במשולש $ADC$, בשניהם בעזרת משפט הסינוסים.`, String.raw`במשולש $ADC$: $\angle DAC=60^\circ-\alpha$, $\angle C=60^\circ$, $AC=a$, ו-$\angle ADC=60^\circ+\alpha$.`, String.raw`בשני הביטויים המכנה הוא $\sin(60^\circ+\alpha)$, ולכן הוא מצטמצם במנה.`],
      check: { kind: 'self' },
      short: String.raw`$BD=\dfrac{a\sin\alpha}{\sin(60^\circ+\alpha)}$, $DC=\dfrac{a\sin(60^\circ-\alpha)}{\sin(60^\circ+\alpha)}$, ובחילוק מתקבל $\dfrac{\sin\alpha}{\sin(60^\circ-\alpha)}$.`,
      full: [String.raw`משפט הסינוסים במשולש $ABD$: $\dfrac{BD}{\sin\alpha}=\dfrac{a}{\sin(120^\circ-\alpha)}$, ולכן $BD=\dfrac{a\sin\alpha}{\sin(60^\circ+\alpha)}$.`, String.raw`במשולש $ADC$: $\angle DAC=60^\circ-\alpha$, $\angle C=60^\circ$, ולכן $\angle ADC=180^\circ-60^\circ-(60^\circ-\alpha)=60^\circ+\alpha$.`, String.raw`משפט הסינוסים במשולש $ADC$: $\dfrac{DC}{\sin(60^\circ-\alpha)}=\dfrac{a}{\sin(60^\circ+\alpha)}$, ולכן $DC=\dfrac{a\sin(60^\circ-\alpha)}{\sin(60^\circ+\alpha)}$.`, String.raw`$\dfrac{BD}{DC}=\dfrac{a\sin\alpha}{\sin(60^\circ+\alpha)}\cdot\dfrac{\sin(60^\circ+\alpha)}{a\sin(60^\circ-\alpha)}=\dfrac{\sin\alpha}{\sin(60^\circ-\alpha)}$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון $DC=2\cdot BD$. חשבו את $\alpha$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`לפי סעיף ב: $\sin(60^\circ-\alpha)=2\sin\alpha$.`, String.raw`פתחו: $\sin(60^\circ-\alpha)=\sin60^\circ\cos\alpha-\cos60^\circ\sin\alpha$, ואספו את $\sin\alpha$ באגף אחד.`, String.raw`מתקבל $\dfrac{\sqrt3}{2}\cos\alpha=\dfrac52\sin\alpha$; חלקו ב-$\cos\alpha$.`],
      check: { kind: 'numeric', answer: 19.106605351, verify: 'root("sin(pi/3-x)-2*sin(x)", 0.05, 1)*180/pi' },
      short: String.raw`$\sin(60^\circ-\alpha)=2\sin\alpha\ \Rightarrow\ \dfrac{\sqrt3}{2}\cos\alpha=\dfrac52\sin\alpha\ \Rightarrow\ \tan\alpha=\dfrac{\sqrt3}{5}$, $\alpha\approx19.11^\circ$.`,
      full: [String.raw`$\dfrac{BD}{DC}=\dfrac12$, ולפי סעיף ב: $\dfrac{\sin\alpha}{\sin(60^\circ-\alpha)}=\dfrac12$, כלומר $\sin(60^\circ-\alpha)=2\sin\alpha$.`, String.raw`$\sin60^\circ\cos\alpha-\cos60^\circ\sin\alpha=2\sin\alpha\ \Rightarrow\ \dfrac{\sqrt3}{2}\cos\alpha-\dfrac12\sin\alpha=2\sin\alpha$.`, String.raw`$\dfrac{\sqrt3}{2}\cos\alpha=\dfrac52\sin\alpha$. $\alpha$ חדה, ולכן $\cos\alpha\ne0$; מחלקים ב-$\cos\alpha$: $\tan\alpha=\dfrac{\sqrt3}{5}\approx0.3464$.`, String.raw`בתחום $0^\circ<\alpha<60^\circ$: $\alpha\approx19.11^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון $a=6$, ועדיין $DC=2\cdot BD$. חשבו את אורך הקטע $AD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`אפשר להציב בביטוי מסעיף א, ואפשר לעבוד ישירות: מהו $BD$ כאשר $BC=6$?`, String.raw`$BD=2$, ובמשולש $ABD$ ידועות שתי צלעות והזווית שביניהן ($60^\circ$).`, String.raw`משפט הקוסינוסים: $AD^2=6^2+2^2-2\cdot6\cdot2\cdot\cos60^\circ$.`],
      check: { kind: 'numeric', answer: 5.291502622, verify: 'sqrt(6^2+(6/3)^2-2*6*(6/3)*cos(pi/3))' },
      short: String.raw`$BD=2$, ומשפט הקוסינוסים במשולש $ABD$: $AD^2=36+4-12=28$, $AD=\sqrt{28}\approx5.29$.`,
      full: [String.raw`$BD+DC=6$ ו-$DC=2\cdot BD$, ולכן $BD=2$, $DC=4$.`, String.raw`משפט הקוסינוסים במשולש $ABD$: $AD^2=AB^2+BD^2-2\cdot AB\cdot BD\cdot\cos60^\circ=36+4-24\cdot\dfrac12=28$.`, String.raw`$AD=\sqrt{28}\approx5.29$.`, String.raw`בדיקה בעזרת סעיף א: $AD=\dfrac{\sqrt3\cdot6}{2\sin(60^\circ+19.11^\circ)}\approx\dfrac{5.196}{0.9820}\approx5.29$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`לאותם נתונים, חשבו את רדיוס המעגל החוסם את המשולש $ABD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`איזה משפט מקשר בין צלע, הזווית שמולה ורדיוס המעגל החוסם?`, String.raw`במשולש $ABD$ מול הצלע $AD$ נמצאת הזווית $B=60^\circ$: $\dfrac{AD}{\sin60^\circ}=2R$.`],
      check: { kind: 'numeric', answer: 3.055050463, verify: 'sqrt(6^2+(6/3)^2-2*6*(6/3)*cos(pi/3))/(2*sin(pi/3))' },
      short: String.raw`$R=\dfrac{AD}{2\sin60^\circ}=\dfrac{\sqrt{28}}{\sqrt3}\approx3.06$.`,
      full: [String.raw`במשולש $ABD$ מול הצלע $AD$ נמצאת הזווית $\angle B=60^\circ$.`, String.raw`משפט הסינוסים: $\dfrac{AD}{\sin60^\circ}=2R$.`, String.raw`$R=\dfrac{\sqrt{28}}{2\cdot\frac{\sqrt3}{2}}=\dfrac{\sqrt{28}}{\sqrt3}\approx3.06$.`, String.raw`הערה: גם במשולש $ADC$ מול $AD$ נמצאת זווית של $60^\circ$, ולכן לשני המעגלים החוסמים אותו רדיוס.`],
    },
  ],
};

const e10: Exercise = {
  id: 'tbm-10',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities-angle'],
  intro: String.raw`במשולש $ABC$ נתון: $AB=8$, $AC=12$. $AD$ הוא התיכון לצלע $BC$, ואורכו $AD=7$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { B: [0, 0], C: [14.832, 0], D: [7.416, 0], A: [4.719, 6.46] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '8' }, { from: 'A', to: 'C', label: '12' }, { from: 'A', to: 'D', label: '7' }], dots: ['D'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`סמנו $BD=DC=m$ ו-$\angle ADB=\theta$. מהי אז הזווית $\angle ADC$?`, String.raw`כתבו את משפט הקוסינוסים פעמיים: במשולש $ABD$ (לצלע $AB$) ובמשולש $ADC$ (לצלע $AC$), וזכרו ש-$\cos(180^\circ-\theta)=-\cos\theta$.`, String.raw`חברו את שתי המשוואות: האיבר עם $\cos\theta$ מתבטל, ונשארת משוואה ב-$m^2$.`],
      check: { kind: 'numeric', answer: 14.832396974, verify: '2*sqrt((8^2+12^2-2*7^2)/2)' },
      short: String.raw`$64=49+m^2-14m\cos\theta$, $144=49+m^2+14m\cos\theta$; בחיבור: $208=98+2m^2$, $m=\sqrt{55}$, $BC=2\sqrt{55}\approx14.83$.`,
      full: [String.raw`נסמן $BD=DC=m$, $\angle ADB=\theta$. הזוויות $ADB$ ו-$ADC$ צמודות, ולכן $\angle ADC=180^\circ-\theta$.`, String.raw`משפט הקוסינוסים במשולש $ABD$: $8^2=7^2+m^2-2\cdot7\cdot m\cdot\cos\theta$.`, String.raw`משפט הקוסינוסים במשולש $ADC$: $12^2=7^2+m^2-2\cdot7\cdot m\cdot\cos(180^\circ-\theta)=7^2+m^2+14m\cos\theta$.`, String.raw`מחברים את המשוואות: $64+144=98+2m^2\ \Rightarrow\ m^2=55\ \Rightarrow\ m=\sqrt{55}$.`, String.raw`$BC=2m=2\sqrt{55}\approx14.83$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית $\angle ADB$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`כעת ידועות שלוש הצלעות של המשולש $ABD$.`, String.raw`$\cos\theta=\dfrac{AD^2+BD^2-AB^2}{2\cdot AD\cdot BD}$, עם $BD=\sqrt{55}$.`],
      check: { kind: 'numeric', answer: 67.340299949, verify: 'acos((7^2+(8^2+12^2-2*7^2)/2-8^2)/(2*7*sqrt((8^2+12^2-2*7^2)/2)))*180/pi' },
      short: String.raw`$\cos\theta=\dfrac{49+55-64}{2\cdot7\cdot\sqrt{55}}\approx0.3853$, ולכן $\angle ADB\approx67.34^\circ$.`,
      full: [String.raw`במשולש $ABD$: $AB=8$, $AD=7$, $BD=\sqrt{55}$.`, String.raw`$\cos\theta=\dfrac{AD^2+BD^2-AB^2}{2\cdot AD\cdot BD}=\dfrac{49+55-64}{14\sqrt{55}}=\dfrac{40}{14\sqrt{55}}\approx0.3853$.`, String.raw`$\angle ADB\approx67.34^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש $ABC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`התיכון מחלק את המשולש לשני משולשים שווי שטח. מדוע?`, String.raw`$S_{ABD}=\dfrac12\cdot AD\cdot BD\cdot\sin\theta$, ו-$S_{ADC}=\dfrac12\cdot AD\cdot DC\cdot\sin(180^\circ-\theta)$.`],
      check: { kind: 'numeric', answer: 47.906158268, verify: '0.5*8*12*sin(acos((8^2+12^2-4*(8^2+12^2-2*7^2)/2)/(2*8*12)))' },
      short: String.raw`$S_{ABC}=2\cdot\dfrac12\cdot7\cdot\sqrt{55}\cdot\sin67.34^\circ\approx47.91$.`,
      full: [String.raw`$S_{ABD}=\dfrac12\cdot AD\cdot BD\cdot\sin\theta=\dfrac12\cdot7\cdot\sqrt{55}\cdot\sin67.34^\circ\approx23.95$.`, String.raw`$S_{ADC}=\dfrac12\cdot AD\cdot DC\cdot\sin(180^\circ-\theta)$. מכיוון ש-$DC=BD$ ו-$\sin(180^\circ-\theta)=\sin\theta$, מתקבל $S_{ADC}=S_{ABD}$.`, String.raw`$S_{ABC}=2\cdot S_{ABD}=7\sqrt{55}\cdot\sin67.34^\circ\approx47.91$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את הזווית $\angle BAC$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש $ABC$ ידועות עכשיו שלוש הצלעות.`, String.raw`$\cos\angle BAC=\dfrac{AB^2+AC^2-BC^2}{2\cdot AB\cdot AC}$, עם $BC^2=220$. שימו לב לסימן של הקוסינוס.`],
      check: { kind: 'numeric', answer: 93.583321698, verify: 'acos((8^2+12^2-4*(8^2+12^2-2*7^2)/2)/(2*8*12))*180/pi' },
      short: String.raw`$\cos\angle BAC=\dfrac{64+144-220}{192}=-0.0625$, ולכן $\angle BAC\approx93.58^\circ$ (זווית קהה).`,
      full: [String.raw`$BC^2=(2\sqrt{55})^2=220$.`, String.raw`משפט הקוסינוסים במשולש $ABC$: $\cos\angle BAC=\dfrac{8^2+12^2-220}{2\cdot8\cdot12}=\dfrac{-12}{192}=-0.0625$.`, String.raw`הקוסינוס שלילי, ולכן הזווית קהה: $\angle BAC\approx93.58^\circ$.`, String.raw`בדיקה: $S=\dfrac12\cdot8\cdot12\cdot\sin93.58^\circ\approx47.91$, כמו בסעיף ג.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את רדיוס המעגל החוסם את המשולש $ABC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`איזה משפט מקשר בין צלע, הזווית שמולה ורדיוס המעגל החוסם?`, String.raw`$\dfrac{BC}{\sin\angle BAC}=2R$.`],
      check: { kind: 'numeric', answer: 7.4307258242, verify: '2*sqrt((8^2+12^2-2*7^2)/2)/(2*sin(acos((8^2+12^2-4*(8^2+12^2-2*7^2)/2)/(2*8*12))))' },
      short: String.raw`$R=\dfrac{BC}{2\sin\angle BAC}=\dfrac{14.83}{2\sin93.58^\circ}\approx7.43$.`,
      full: [String.raw`משפט הסינוסים: $\dfrac{BC}{\sin\angle BAC}=2R$.`, String.raw`$R=\dfrac{2\sqrt{55}}{2\sin93.58^\circ}=\dfrac{\sqrt{55}}{\sin93.58^\circ}\approx\dfrac{7.416}{0.9980}\approx7.43$.`],
    },
  ],
};

const e11: Exercise = {
  id: 'tbm-11',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities', 'trig-equations'],
  intro: String.raw`במשולש $ABC$ הזווית $C$ ישרה. נתון: $AC=b$, $\angle BAC=2\alpha$, כאשר $0^\circ<\alpha<45^\circ$. $AD$ הוא חוצה הזווית $BAC$ ($D$ על הצלע $BC$) (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { C: [0, 0], B: [5.035, 0], D: [2.184, 0], A: [0, 6] }, polygons: [['A', 'C', 'B']], segments: [{ from: 'A', to: 'C', label: 'b' }, ['A', 'D']], angles: [{ at: 'C', from: 'B', to: 'A', right: true }, { at: 'A', from: 'C', to: 'D', label: 'α' }, { at: 'A', from: 'D', to: 'B', label: 'α' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $b$ ו-$\alpha$ את $CD$ ואת $BC$.`,
      hints: [String.raw`שני הקטעים הם ניצבים במשולשים ישרי זווית שבהם $AC=b$ הוא הניצב השני.`, String.raw`במשולש $ACD$ הזווית ליד $A$ היא $\alpha$; במשולש $ACB$ היא $2\alpha$.`],
      check: { kind: 'choice', options: [String.raw`$CD=b\tan\alpha,\ BC=2b\tan\alpha$`, String.raw`$CD=b\sin\alpha,\ BC=b\sin2\alpha$`, String.raw`$CD=b\tan\alpha,\ BC=b\tan2\alpha$`, String.raw`$CD=\dfrac{b}{\tan\alpha},\ BC=\dfrac{b}{\tan2\alpha}$`], correct: 2 },
      short: String.raw`במשולש $ACD$: $CD=b\tan\alpha$; במשולש $ACB$: $BC=b\tan2\alpha$.`,
      full: [String.raw`במשולש $ACD$ ($\angle C=90^\circ$, $\angle CAD=\alpha$): $\tan\alpha=\dfrac{CD}{AC}$, ולכן $CD=b\tan\alpha$.`, String.raw`במשולש $ACB$ ($\angle C=90^\circ$, $\angle CAB=2\alpha$): $\tan2\alpha=\dfrac{BC}{AC}$, ולכן $BC=b\tan2\alpha$.`, String.raw`שימו לב: $\tan2\alpha\ne2\tan\alpha$, ולכן $D$ אינה אמצע $BC$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו: $\dfrac{BD}{DC}=\dfrac{1}{\cos2\alpha}$.`,
      hints: [String.raw`$BD=BC-CD=b(\tan2\alpha-\tan\alpha)$. כתבו כל טנגנס כמנה של סינוס וקוסינוס ועשו מכנה משותף.`, String.raw`במונה מתקבל $\sin2\alpha\cos\alpha-\cos2\alpha\sin\alpha$. איזו זהות מתאימה לו?`, String.raw`$\sin2\alpha\cos\alpha-\cos2\alpha\sin\alpha=\sin(2\alpha-\alpha)=\sin\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$BD=b(\tan2\alpha-\tan\alpha)=\dfrac{b\sin\alpha}{\cos2\alpha\cos\alpha}$ ו-$DC=\dfrac{b\sin\alpha}{\cos\alpha}$, ולכן $\dfrac{BD}{DC}=\dfrac{1}{\cos2\alpha}$.`,
      full: [String.raw`$BD=BC-CD=b\tan2\alpha-b\tan\alpha=b\left(\dfrac{\sin2\alpha}{\cos2\alpha}-\dfrac{\sin\alpha}{\cos\alpha}\right)$.`, String.raw`מכנה משותף: $BD=b\cdot\dfrac{\sin2\alpha\cos\alpha-\cos2\alpha\sin\alpha}{\cos2\alpha\cos\alpha}$.`, String.raw`לפי נוסחת סינוס של הפרש: $\sin2\alpha\cos\alpha-\cos2\alpha\sin\alpha=\sin(2\alpha-\alpha)=\sin\alpha$. לכן $BD=\dfrac{b\sin\alpha}{\cos2\alpha\cos\alpha}$.`, String.raw`$DC=b\tan\alpha=\dfrac{b\sin\alpha}{\cos\alpha}$.`, String.raw`$\dfrac{BD}{DC}=\dfrac{b\sin\alpha}{\cos2\alpha\cos\alpha}\cdot\dfrac{\cos\alpha}{b\sin\alpha}=\dfrac{1}{\cos2\alpha}$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון $BD=2\cdot DC$. מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`הציבו את הנתון בקשר שהוכחתם בסעיף ב.`, String.raw`$\dfrac{1}{\cos2\alpha}=2$, כלומר $\cos2\alpha=\dfrac12$. זכרו ש-$0^\circ<2\alpha<90^\circ$.`],
      check: { kind: 'numeric', answer: 30, verify: 'acos(1/2)/2*180/pi' },
      short: String.raw`$\dfrac{1}{\cos2\alpha}=2\ \Rightarrow\ \cos2\alpha=\dfrac12\ \Rightarrow\ 2\alpha=60^\circ$, $\alpha=30^\circ$.`,
      full: [String.raw`$\dfrac{BD}{DC}=2$, ולפי סעיף ב: $\dfrac{1}{\cos2\alpha}=2\ \Rightarrow\ \cos2\alpha=\dfrac12$.`, String.raw`$0^\circ<\alpha<45^\circ$, ולכן $0^\circ<2\alpha<90^\circ$, ובתחום זה הפתרון היחיד הוא $2\alpha=60^\circ$.`, String.raw`$\alpha=30^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון $b=6$, ו-$\alpha$ הוא הערך שמצאתם בסעיף ג. חשבו את שטח המשולש $ABD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$AC$ מאונך לישר $BC$, ולכן הוא הגובה לצלע $BD$ במשולש $ABD$.`, String.raw`$BD=6\tan60^\circ-6\tan30^\circ$, ו-$S_{ABD}=\dfrac12\cdot BD\cdot AC$.`],
      check: { kind: 'numeric', answer: 20.784609691, verify: '0.5*6*(6*tan(pi/3)-6*tan(pi/6))' },
      short: String.raw`$BD=6\tan60^\circ-6\tan30^\circ=4\sqrt3$, ולכן $S_{ABD}=\dfrac12\cdot4\sqrt3\cdot6=12\sqrt3\approx20.78$.`,
      full: [String.raw`$BC=6\tan60^\circ=6\sqrt3$ ו-$CD=6\tan30^\circ=2\sqrt3$, ולכן $BD=4\sqrt3\approx6.93$ (ואכן $BD=2\cdot DC$).`, String.raw`$AC\perp BC$, ולכן $AC$ הוא הגובה לצלע $BD$ במשולש $ABD$ (הגובה נופל מחוץ למשולש).`, String.raw`$S_{ABD}=\dfrac12\cdot BD\cdot AC=\dfrac12\cdot4\sqrt3\cdot6=12\sqrt3\approx20.78$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`לאותם נתונים, חשבו את רדיוס המעגל החוסם את המשולש $ABD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו במשולש $ABD$ צלע ואת הזווית שמולה.`, String.raw`$\angle ABD=90^\circ-2\alpha=30^\circ$, ומולה הצלע $AD=\dfrac{6}{\cos30^\circ}$.`, String.raw`משפט הסינוסים: $\dfrac{AD}{\sin\angle ABD}=2R$.`],
      check: { kind: 'numeric', answer: 6.9282032303, verify: '(6/cos(pi/6))/(2*sin(pi/2-pi/3))' },
      short: String.raw`$AD=\dfrac{6}{\cos30^\circ}=4\sqrt3$, $\angle ABD=30^\circ$, ולכן $R=\dfrac{4\sqrt3}{2\sin30^\circ}=4\sqrt3\approx6.93$.`,
      full: [String.raw`במשולש $ACD$: $\cos30^\circ=\dfrac{AC}{AD}$, ולכן $AD=\dfrac{6}{\cos30^\circ}=4\sqrt3$.`, String.raw`במשולש $ABC$: $\angle ABC=90^\circ-2\alpha=30^\circ$, וזו גם הזווית $\angle ABD$.`, String.raw`משפט הסינוסים במשולש $ABD$: $\dfrac{AD}{\sin\angle ABD}=2R\ \Rightarrow\ R=\dfrac{4\sqrt3}{2\cdot\frac12}=4\sqrt3\approx6.93$.`, String.raw`הערה: $\angle BAD=\angle ABD=30^\circ$, ולכן המשולש $ABD$ שווה-שוקיים ו-$AD=BD=4\sqrt3$, בהתאמה לסעיף ד.`],
    },
  ],
};

const e12: Exercise = {
  id: 'tbm-12',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities', 'trig-equations'],
  intro: String.raw`במשולש $ABC$ הזווית $A$ ישרה. נתון: $\angle ABC=\alpha$, כאשר $0^\circ<\alpha<45^\circ$. $AM$ הוא התיכון ליתר ו-$AD$ הוא הגובה ליתר. מסמנים $BM=MC=m$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { B: [0, 0], C: [10, 0], M: [5, 0], A: [8.214, 3.83], D: [8.214, 0] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'B', to: 'M', label: 'm' }, { from: 'M', to: 'C', label: 'm' }, ['A', 'M'], { from: 'A', to: 'D', dashed: true }], angles: [{ at: 'B', from: 'C', to: 'A', label: 'α' }, { at: 'A', from: 'B', to: 'C', right: true }, { at: 'D', from: 'A', to: 'M', right: true }], dots: ['M'] },
  solutionDiagram: { kind: 'geo', points: { B: [0, 0], C: [20, 0], M: [10, 0], A: [15, 8.66], D: [15, 0], K: [15, 4.33] }, polygons: [['A', 'B', 'C']], segments: [['A', 'M'], { from: 'A', to: 'D', dashed: true }, { from: 'B', to: 'K', accent: true }, { from: 'C', to: 'K', accent: true }, { from: 'B', to: 'D', label: '15' }, { from: 'D', to: 'C', label: '5' }], angles: [{ at: 'B', from: 'C', to: 'A', label: '30°' }, { at: 'K', from: 'B', to: 'C', label: '≈123°' }], dots: ['M', 'K'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $m$ ו-$\alpha$ את אורך הגובה $AD$.`,
      hints: [String.raw`התיכון ליתר במשולש ישר זווית שווה לחצי היתר. מה אפשר לומר על המשולש $AMB$?`, String.raw`$AM=BM=m$, ולכן $\angle MAB=\alpha$, והזווית החיצונית $\angle AMD=2\alpha$.`, String.raw`במשולש ישר הזווית $ADM$: היתר $AM=m$ והזווית $\angle AMD=2\alpha$.`],
      check: { kind: 'choice', options: [String.raw`$m\sin\alpha$`, String.raw`$2m\sin2\alpha$`, String.raw`$m\cos2\alpha$`, String.raw`$m\sin2\alpha$`], correct: 3 },
      short: String.raw`$AM=m$ (תיכון ליתר), $\angle AMD=2\alpha$ (זווית חיצונית למשולש $AMB$), ולכן $AD=m\sin2\alpha$.`,
      full: [String.raw`התיכון ליתר במשולש ישר זווית שווה לחצי היתר: $AM=BM=MC=m$.`, String.raw`המשולש $AMB$ שווה-שוקיים, ולכן $\angle MAB=\angle MBA=\alpha$.`, String.raw`$\angle AMD$ היא זווית חיצונית למשולש $AMB$: $\angle AMD=\alpha+\alpha=2\alpha$. (מכיוון ש-$\alpha<45^\circ$, הזווית $2\alpha$ חדה והנקודה $D$ נמצאת בין $M$ ל-$C$.)`, String.raw`במשולש ישר הזווית $ADM$: $\sin2\alpha=\dfrac{AD}{AM}$, ולכן $AD=m\sin2\alpha$.`, String.raw`דרך אחרת: $AB=2m\cos\alpha$, ובמשולש $ABD$: $AD=AB\sin\alpha=2m\sin\alpha\cos\alpha=m\sin2\alpha$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו ששטח המשולש $AMD$ הוא $\dfrac14m^2\sin4\alpha$, וששטח המשולש $ABC$ הוא $m^2\sin2\alpha$.`,
      hints: [String.raw`המשולש $AMD$ ישר זווית, וניצביו הם $AD$ ו-$MD$.`, String.raw`$MD=m\cos2\alpha$, ולכן $S_{AMD}=\dfrac12\cdot m\sin2\alpha\cdot m\cos2\alpha$. איזו זהות מצמצמת את המכפלה $\sin2\alpha\cos2\alpha$?`, String.raw`במשולש $ABC$ הגובה לצלע $BC=2m$ הוא $AD$.`],
      check: { kind: 'self' },
      short: String.raw`$S_{AMD}=\dfrac12\cdot m\sin2\alpha\cdot m\cos2\alpha=\dfrac14m^2\sin4\alpha$; $S_{ABC}=\dfrac12\cdot2m\cdot m\sin2\alpha=m^2\sin2\alpha$.`,
      full: [String.raw`במשולש ישר הזווית $ADM$: $\cos2\alpha=\dfrac{MD}{AM}$, ולכן $MD=m\cos2\alpha$.`, String.raw`$S_{AMD}=\dfrac12\cdot AD\cdot MD=\dfrac12m^2\sin2\alpha\cos2\alpha$.`, String.raw`לפי זהות הזווית הכפולה, $\sin4\alpha=2\sin2\alpha\cos2\alpha$, ולכן $S_{AMD}=\dfrac14m^2\sin4\alpha$.`, String.raw`$S_{ABC}=\dfrac12\cdot BC\cdot AD=\dfrac12\cdot2m\cdot m\sin2\alpha=m^2\sin2\alpha$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון ששטח המשולש $AMD$ הוא רבע משטח המשולש $ABC$. מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`כתבו את המשוואה $\dfrac14m^2\sin4\alpha=\dfrac14m^2\sin2\alpha$ וצמצמו.`, String.raw`$\sin4\alpha=\sin2\alpha$. הציבו $\sin4\alpha=2\sin2\alpha\cos2\alpha$, העבירו אגפים והוציאו גורם משותף.`, String.raw`$\sin2\alpha\,(2\cos2\alpha-1)=0$. איזה מהגורמים יכול להתאפס בתחום $0^\circ<\alpha<45^\circ$?`],
      check: { kind: 'numeric', answer: 30, verify: 'root("sin(4*x)/4-sin(2*x)/4", 0.2, pi/4)*180/pi' },
      short: String.raw`$\sin4\alpha=\sin2\alpha\ \Rightarrow\ \sin2\alpha(2\cos2\alpha-1)=0$; $\sin2\alpha\ne0$, לכן $\cos2\alpha=\dfrac12$, $\alpha=30^\circ$.`,
      full: [String.raw`$\dfrac14m^2\sin4\alpha=\dfrac14\cdot m^2\sin2\alpha$, ולכן $\sin4\alpha=\sin2\alpha$.`, String.raw`$2\sin2\alpha\cos2\alpha-\sin2\alpha=0\ \Rightarrow\ \sin2\alpha\,(2\cos2\alpha-1)=0$.`, String.raw`בתחום $0^\circ<2\alpha<90^\circ$ מתקיים $\sin2\alpha>0$, ולכן $2\cos2\alpha-1=0$, כלומר $\cos2\alpha=\dfrac12$.`, String.raw`$2\alpha=60^\circ$, ולכן $\alpha=30^\circ$.`, String.raw`(אפשר גם לפתור $\sin4\alpha=\sin2\alpha$ ישירות: $4\alpha=2\alpha+360^\circ k$ או $4\alpha=180^\circ-2\alpha+360^\circ k$; בתחום רק $\alpha=30^\circ$.)`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון $m=10$, ו-$\alpha$ הוא הערך שמצאתם בסעיף ג. חשבו את שטח המשולש $ABD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`המשולש $ABD$ ישר זווית. מהם ניצביו?`, String.raw`$BD=BM+MD=m+m\cos2\alpha$, ו-$AD=m\sin2\alpha$.`],
      check: { kind: 'numeric', answer: 64.95190528, verify: '0.5*(10+10*cos(pi/3))*(10*sin(pi/3))' },
      short: String.raw`$BD=10+10\cos60^\circ=15$, $AD=10\sin60^\circ=5\sqrt3$, $S_{ABD}=\dfrac12\cdot15\cdot5\sqrt3\approx64.95$.`,
      full: [String.raw`$MD=m\cos2\alpha=10\cos60^\circ=5$, ולכן $BD=BM+MD=15$.`, String.raw`$AD=m\sin2\alpha=10\sin60^\circ=5\sqrt3\approx8.66$.`, String.raw`$S_{ABD}=\dfrac12\cdot BD\cdot AD=\dfrac12\cdot15\cdot5\sqrt3=37.5\sqrt3\approx64.95$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`הנקודה $K$ היא אמצע הגובה $AD$. לאותם נתונים, חשבו את הזווית $\angle BKC$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו את שלוש הצלעות של המשולש $BKC$. הצלע $BC$ ידועה.`, String.raw`$KD=\dfrac12AD$, $BD=15$, $DC=5$. את $BK$ ו-$CK$ מוצאים במשפט פיתגורס במשולשים $BDK$ ו-$CDK$.`, String.raw`משפט הקוסינוסים במשולש $BKC$: $\cos\angle BKC=\dfrac{BK^2+CK^2-BC^2}{2\cdot BK\cdot CK}$.`],
      check: { kind: 'numeric', answer: 123.0044916, verify: '180-atan((10*sin(pi/3)/2)/(10+10*cos(pi/3)))*180/pi-atan((10*sin(pi/3)/2)/(10-10*cos(pi/3)))*180/pi' },
      short: String.raw`$KD=2.5\sqrt3$, $BK^2=243.75$, $CK^2=43.75$, $BC=20$: $\cos\angle BKC=\dfrac{243.75+43.75-400}{2\sqrt{243.75\cdot43.75}}\approx-0.5447$, $\angle BKC\approx123.00^\circ$.`,
      full: [String.raw`$KD=\dfrac12AD=2.5\sqrt3\approx4.33$, $BD=15$, $DC=BC-BD=20-15=5$.`, String.raw`במשולש ישר הזווית $BDK$: $BK^2=15^2+KD^2=225+18.75=243.75$, $BK\approx15.61$.`, String.raw`במשולש ישר הזווית $CDK$: $CK^2=5^2+KD^2=25+18.75=43.75$, $CK\approx6.61$.`, String.raw`משפט הקוסינוסים במשולש $BKC$: $\cos\angle BKC=\dfrac{BK^2+CK^2-BC^2}{2\cdot BK\cdot CK}=\dfrac{243.75+43.75-400}{2\cdot15.61\cdot6.61}\approx-0.5447$.`, String.raw`הקוסינוס שלילי, ולכן הזווית קהה: $\angle BKC\approx123.00^\circ$.`, String.raw`בדיקה: $\tan\angle KBD=\dfrac{4.33}{15}$, $\tan\angle KCD=\dfrac{4.33}{5}$, ולכן $\angle BKC\approx180^\circ-16.10^\circ-40.89^\circ\approx123.00^\circ$.`],
    },
  ],
};

export const trigBagrutMix: ExerciseSet = {
  id: 'trig-bagrut-mix',
  questionnaire: '35581',
  title: 'טריגונומטריה במישור: סט מסכם',
  topicIds: [T],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
