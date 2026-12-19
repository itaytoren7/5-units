import type { Exercise, ExerciseSet } from './types';

/**
 * סט: שאלות עם פרמטר α (שאלון 35581).
 * הבעת אורכים ושטחים באמצעות α, הוכחת קשרים בעזרת זהויות, ומציאת α מתנאי נתון.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות מלאות בסגנון בגרות.
 */

const T = 'trigonometry';
const SG = ['trig-triangle-solutions', 'trig-geometry-problems'];
const SGIE = ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities', 'trig-equations'];

const e1: Exercise = {
  id: 'tpa-1',
  level: 1,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במשולש $ABC$ הזווית $C$ ישרה. נתון: $AC=b$, $\angle A=\alpha$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], C: [6, 0], B: [6, 4] }, polygons: [['A', 'C', 'B']], segments: [{ from: 'A', to: 'C', label: 'b' }], angles: [{ at: 'A', from: 'C', to: 'B', label: 'α' }, { at: 'C', from: 'B', to: 'A', right: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $b$ ו-$\alpha$ את שטח המשולש $ABC$.`,
      hints: [String.raw`שטח משולש ישר זווית הוא חצי מכפלת הניצבים. ניצב אחד נתון: $AC=b$.`, String.raw`הניצב $BC$ נמצא מול הזווית $\alpha$, ו-$AC$ לידה. איזו פונקציה מקשרת בין שני הניצבים?`, String.raw`$\tan\alpha=\dfrac{BC}{AC}$, ולכן $BC=b\tan\alpha$.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac12 b^2\sin\alpha\cos\alpha$`, String.raw`$\dfrac12 b^2\tan\alpha$`, String.raw`$\dfrac{b^2}{2\tan\alpha}$`, String.raw`$b^2\tan\alpha$`], correct: 1 },
      short: String.raw`$BC=b\tan\alpha$, ולכן $S=\dfrac12\cdot b\cdot b\tan\alpha=\dfrac12 b^2\tan\alpha$.`,
      full: [String.raw`במשולש ישר הזווית $ABC$: $\tan\alpha=\dfrac{BC}{AC}$, ולכן $BC=b\tan\alpha$.`, String.raw`$S=\dfrac12\cdot AC\cdot BC=\dfrac12\cdot b\cdot b\tan\alpha=\dfrac12 b^2\tan\alpha$.`, String.raw`הביטוי $\dfrac12 b^2\sin\alpha\cos\alpha$ היה מתקבל אילו $b$ היה היתר, ולא הניצב.`],
    },
  ],
};

const e2: Exercise = {
  id: 'tpa-2',
  level: 1,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במשולש $ABC$ נתון: $BC=a$, $\angle A=\alpha$, $\angle B=60^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [7.66, 0], C: [5.16, 4.33] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'B', to: 'C', label: 'a' }], angles: [{ at: 'A', from: 'B', to: 'C', label: 'α' }, { at: 'B', from: 'C', to: 'A', label: '60°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $a$ ו-$\alpha$ את אורך הצלע $AC$.`,
      hints: [String.raw`המשולש אינו ישר זווית. איזה משפט מקשר בין צלע לבין הזווית שמולה?`, String.raw`מול הצלע $BC$ נמצאת הזווית $A$, ומול הצלע $AC$ נמצאת הזווית $B$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin 60^\circ}=\dfrac{BC}{\sin\alpha}$.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac{2a\sin\alpha}{\sqrt3}$`, String.raw`$\dfrac{\sqrt3}{2}\,a\sin\alpha$`, String.raw`$\dfrac{a\sin(120^\circ-\alpha)}{\sin\alpha}$`, String.raw`$\dfrac{\sqrt3\,a}{2\sin\alpha}$`], correct: 3 },
      short: String.raw`משפט הסינוסים: $\dfrac{AC}{\sin60^\circ}=\dfrac{a}{\sin\alpha}$, ולכן $AC=\dfrac{a\sin60^\circ}{\sin\alpha}=\dfrac{\sqrt3\,a}{2\sin\alpha}$.`,
      full: [String.raw`מול הצלע $BC=a$ נמצאת הזווית $A=\alpha$, ומול הצלע $AC$ נמצאת הזווית $B=60^\circ$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin 60^\circ}=\dfrac{a}{\sin\alpha}$.`, String.raw`$AC=\dfrac{a\sin60^\circ}{\sin\alpha}=\dfrac{\sqrt3\,a}{2\sin\alpha}$.`, String.raw`הביטוי $\dfrac{a\sin(120^\circ-\alpha)}{\sin\alpha}$ הוא אורך הצלע $AB$, שנמצאת מול הזווית $C=120^\circ-\alpha$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'tpa-3',
  level: 1,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities-angle'],
  intro: String.raw`במשולש שווה-השוקיים $ABC$ נתון $AB=AC=6$, וזווית הראש היא $\angle BAC=\alpha$. נתון ש-$\alpha$ זווית קהה, וששטח המשולש הוא $9$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [6, 0], C: [-5.196, 3] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '6' }, { from: 'A', to: 'C', label: '6' }], angles: [{ at: 'A', from: 'B', to: 'C', label: 'α' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`ידועות שתי צלעות והזווית שביניהן היא $\alpha$. איזו נוסחת שטח מתאימה?`, String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin\alpha$. הציבו וחלצו את $\sin\alpha$.`, String.raw`לשתי זוויות בין $0^\circ$ ל-$180^\circ$ יש אותו סינוס: $\alpha$ ו-$180^\circ-\alpha$. איזו מהן קהה?`],
      check: { kind: 'numeric', answer: 150, verify: '180-asin(2*9/(6*6))*180/pi' },
      short: String.raw`$\dfrac12\cdot6\cdot6\cdot\sin\alpha=9\ \Rightarrow\ \sin\alpha=\dfrac12$. הזווית קהה, ולכן $\alpha=150^\circ$.`,
      full: [String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin\alpha$, כלומר $9=\dfrac12\cdot6\cdot6\cdot\sin\alpha=18\sin\alpha$.`, String.raw`$\sin\alpha=\dfrac12$.`, String.raw`בתחום $0^\circ<\alpha<180^\circ$ יש שני פתרונות: $\alpha=30^\circ$ או $\alpha=180^\circ-30^\circ=150^\circ$.`, String.raw`נתון ש-$\alpha$ קהה, ולכן $\alpha=150^\circ$.`],
    },
  ],
};

const e4: Exercise = {
  id: 'tpa-4',
  level: 1,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`במשולש $ABC$ נתון: $AB=3k$, $AC=8k$, $BC=7k$, כאשר $k>0$ פרמטר. מסמנים $\angle BAC=\alpha$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], C: [8, 0], B: [1.5, 2.598] }, polygons: [['A', 'C', 'B']], segments: [{ from: 'A', to: 'B', label: '3k' }, { from: 'A', to: 'C', label: '8k' }, { from: 'B', to: 'C', label: '7k' }], angles: [{ at: 'A', from: 'C', to: 'B', label: 'α' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`ידועות שלוש הצלעות (עד כדי הפרמטר $k$). איזה משפט מקשר בין שלוש צלעות לזווית?`, String.raw`משפט הקוסינוסים: $BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos\alpha$.`, String.raw`אחרי ההצבה $k^2$ מצטמצם, ונשאר ערך מספרי של $\cos\alpha$.`],
      check: { kind: 'numeric', answer: 60, verify: 'acos((3^2+8^2-7^2)/(2*3*8))*180/pi' },
      short: String.raw`$49k^2=9k^2+64k^2-48k^2\cos\alpha\ \Rightarrow\ \cos\alpha=\dfrac12\ \Rightarrow\ \alpha=60^\circ$.`,
      full: [String.raw`משפט הקוסינוסים: $BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos\alpha$.`, String.raw`$49k^2=9k^2+64k^2-2\cdot3k\cdot8k\cdot\cos\alpha\ \Rightarrow\ 48k^2\cos\alpha=24k^2$.`, String.raw`$\cos\alpha=\dfrac12$ (מחלקים ב-$k^2\ne0$), ולכן $\alpha=60^\circ$.`, String.raw`הזווית אינה תלויה ב-$k$: שינוי של $k$ מגדיל או מקטין את המשולש, אך שומר על צורתו.`],
    },
  ],
};

const e5: Exercise = {
  id: 'tpa-5',
  level: 2,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities-angle'],
  intro: String.raw`במקבילית $ABCD$ נתון: $AB=2a$, $AD=a$, והזווית החדה היא $\angle BAD=\alpha$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [8, 0], C: [10.571, 3.064], D: [2.571, 3.064] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'B', label: '2a' }, { from: 'A', to: 'D', label: 'a' }, { from: 'B', to: 'D', dashed: true }, { from: 'A', to: 'C', dashed: true }], angles: [{ at: 'A', from: 'B', to: 'D', label: 'α' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $a$ ו-$\alpha$ את שטח המקבילית.`,
      hints: [String.raw`האלכסון $BD$ מחלק את המקבילית לשני משולשים חופפים.`, String.raw`שטח המשולש $ABD$: $\dfrac12\cdot AB\cdot AD\cdot\sin\alpha$.`],
      check: { kind: 'choice', options: [String.raw`$2a^2\sin\alpha$`, String.raw`$a^2\sin\alpha$`, String.raw`$2a^2\cos\alpha$`, String.raw`$4a^2\sin\alpha$`], correct: 0 },
      short: String.raw`$S=2\cdot\dfrac12\cdot2a\cdot a\cdot\sin\alpha=2a^2\sin\alpha$.`,
      full: [String.raw`שטח המשולש $ABD$: $S_{ABD}=\dfrac12\cdot AB\cdot AD\cdot\sin\alpha=\dfrac12\cdot2a\cdot a\cdot\sin\alpha=a^2\sin\alpha$.`, String.raw`האלכסון מחלק את המקבילית לשני משולשים חופפים, ולכן $S=2a^2\sin\alpha$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הביעו באמצעות $a$ ו-$\alpha$ את $BD^2$.`,
      hints: [String.raw`במשולש $ABD$ ידועות שתי צלעות והזווית שביניהן.`, String.raw`משפט הקוסינוסים: $BD^2=AB^2+AD^2-2\cdot AB\cdot AD\cdot\cos\alpha$.`],
      check: { kind: 'choice', options: [String.raw`$5a^2+4a^2\cos\alpha$`, String.raw`$5a^2-2a^2\cos\alpha$`, String.raw`$5a^2-4a^2\cos\alpha$`, String.raw`$3a^2-4a^2\cos\alpha$`], correct: 2 },
      short: String.raw`$BD^2=4a^2+a^2-2\cdot2a\cdot a\cdot\cos\alpha=5a^2-4a^2\cos\alpha$.`,
      full: [String.raw`משפט הקוסינוסים במשולש $ABD$: $BD^2=AB^2+AD^2-2\cdot AB\cdot AD\cdot\cos\alpha$.`, String.raw`$BD^2=(2a)^2+a^2-2\cdot2a\cdot a\cdot\cos\alpha=5a^2-4a^2\cos\alpha$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון שהאלכסון $AC$ ארוך פי 2 מהאלכסון $BD$. מצאו את $\alpha$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הביעו גם את $AC^2$, בעזרת משפט הקוסינוסים במשולש $ABC$. מהי הזווית $ABC$?`, String.raw`$\angle ABC=180^\circ-\alpha$, ו-$\cos(180^\circ-\alpha)=-\cos\alpha$. לכן $AC^2=5a^2+4a^2\cos\alpha$.`, String.raw`$AC=2BD$ פירושו $AC^2=4BD^2$. מתקבלת משוואה ממעלה ראשונה ב-$\cos\alpha$.`],
      check: { kind: 'numeric', answer: 41.40962211, verify: 'root("sqrt(5+4*cos(x))-2*sqrt(5-4*cos(x))", 0.1, 1.5)*180/pi' },
      short: String.raw`$AC^2=5a^2+4a^2\cos\alpha$; מ-$AC^2=4BD^2$: $5+4\cos\alpha=20-16\cos\alpha$, $\cos\alpha=0.75$, $\alpha\approx41.41^\circ$.`,
      full: [String.raw`זוויות סמוכות במקבילית משלימות ל-$180^\circ$, ולכן $\angle ABC=180^\circ-\alpha$. כמו כן $BC=AD=a$.`, String.raw`משפט הקוסינוסים במשולש $ABC$: $AC^2=4a^2+a^2-4a^2\cos(180^\circ-\alpha)=5a^2+4a^2\cos\alpha$.`, String.raw`$AC=2BD\ \Rightarrow\ AC^2=4BD^2$: $5a^2+4a^2\cos\alpha=4(5a^2-4a^2\cos\alpha)$.`, String.raw`מחלקים ב-$a^2$: $5+4\cos\alpha=20-16\cos\alpha\ \Rightarrow\ 20\cos\alpha=15\ \Rightarrow\ \cos\alpha=0.75$.`, String.raw`$\alpha$ חדה, ולכן $\alpha\approx41.41^\circ$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'tpa-6',
  level: 2,
  topicId: T,
  subtopicIds: SGIE,
  intro: String.raw`במשולש $ABC$ הזווית $C$ ישרה. נתון: היתר $AB=c$ (קבוע), $\angle A=\alpha$. $CD$ הוא הגובה ליתר (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [10, 0], C: [7.192, 4.494], D: [7.192, 0] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: 'c' }, { from: 'C', to: 'D', dashed: true }], angles: [{ at: 'A', from: 'B', to: 'C', label: 'α' }, { at: 'C', from: 'A', to: 'B', right: true }, { at: 'D', from: 'B', to: 'C', right: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו: $CD=\dfrac12\,c\sin 2\alpha$.`,
      hints: [String.raw`הביעו תחילה את $AC$ במשולש $ABC$, ואחר כך את $CD$ במשולש $ACD$.`, String.raw`$AC=c\cos\alpha$, ובמשולש $ACD$: $CD=AC\sin\alpha$.`, String.raw`$\sin 2\alpha=2\sin\alpha\cos\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$AC=c\cos\alpha$, $CD=AC\sin\alpha=c\sin\alpha\cos\alpha=\dfrac12c\sin2\alpha$.`,
      full: [String.raw`במשולש $ABC$ ($\angle C=90^\circ$): $\cos\alpha=\dfrac{AC}{AB}$, ולכן $AC=c\cos\alpha$.`, String.raw`במשולש $ACD$ ($\angle D=90^\circ$): $\sin\alpha=\dfrac{CD}{AC}$, ולכן $CD=AC\sin\alpha=c\sin\alpha\cos\alpha$.`, String.raw`לפי הזהות $\sin2\alpha=2\sin\alpha\cos\alpha$: $CD=\dfrac12c\sin2\alpha$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`עבור איזה ערך של $\alpha$ (במעלות) הגובה $CD$ הוא הארוך ביותר?`,
      hints: [String.raw`$c$ קבוע, ולכן $CD$ גדול ביותר כאשר $\sin2\alpha$ גדול ביותר.`, String.raw`הערך הגדול ביותר של סינוס הוא $1$. לאיזו זווית הוא מתקבל?`],
      check: { kind: 'numeric', answer: 45, verify: 'root("cos(2*x)", 0.1, 1.5)*180/pi' },
      short: String.raw`$\sin2\alpha\le1$, ושוויון כאשר $2\alpha=90^\circ$, כלומר $\alpha=45^\circ$ (ואז $CD=\dfrac c2$).`,
      full: [String.raw`$CD=\dfrac12c\sin2\alpha$ ו-$c$ קבוע, ולכן $CD$ מקסימלי כאשר $\sin2\alpha$ מקסימלי.`, String.raw`$0^\circ<\alpha<90^\circ$, כלומר $0^\circ<2\alpha<180^\circ$. בתחום זה $\sin2\alpha=1$ רק כאשר $2\alpha=90^\circ$.`, String.raw`$\alpha=45^\circ$, והגובה המקסימלי הוא $CD=\dfrac c2$ (המשולש שווה-שוקיים).`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון $CD=\dfrac c4$ וגם $\alpha<45^\circ$. מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`הציבו בנוסחה מסעיף א וקבלו משוואה ב-$\sin2\alpha$.`, String.raw`$\sin2\alpha=\dfrac12$, ו-$0^\circ<2\alpha<90^\circ$.`],
      check: { kind: 'numeric', answer: 15, verify: 'root("sin(x)*cos(x)-1/4", 0.05, 0.7)*180/pi' },
      short: String.raw`$\dfrac12c\sin2\alpha=\dfrac c4\ \Rightarrow\ \sin2\alpha=\dfrac12$; $2\alpha<90^\circ$, לכן $2\alpha=30^\circ$ ו-$\alpha=15^\circ$.`,
      full: [String.raw`$\dfrac12c\sin2\alpha=\dfrac c4\ \Rightarrow\ \sin2\alpha=\dfrac12$.`, String.raw`בתחום $0^\circ<2\alpha<180^\circ$: $2\alpha=30^\circ$ או $2\alpha=150^\circ$, כלומר $\alpha=15^\circ$ או $\alpha=75^\circ$.`, String.raw`נתון $\alpha<45^\circ$, ולכן $\alpha=15^\circ$.`, String.raw`(הפתרון $\alpha=75^\circ$ מתאר את אותו משולש, כשהזוויות החדות מחליפות תפקידים.)`],
    },
  ],
};

const e7: Exercise = {
  id: 'tpa-7',
  level: 2,
  topicId: T,
  subtopicIds: SGIE,
  intro: String.raw`במשולש $ABC$ נתון: $\angle A=\alpha$, $\angle B=2\alpha$, $BC=a$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [8.42, 0], C: [6.71, 4.699] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'B', to: 'C', label: 'a' }], angles: [{ at: 'A', from: 'B', to: 'C', label: 'α' }, { at: 'B', from: 'C', to: 'A', label: '2α' }] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 0], B: [10, 0], C: [7.5, 4.33] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'B', to: 'C', label: 'a' }, { from: 'A', to: 'B', label: '2a', accent: true }, { from: 'A', to: 'C', label: '√3·a' }], angles: [{ at: 'A', from: 'B', to: 'C', label: '30°' }, { at: 'B', from: 'C', to: 'A', label: '60°' }, { at: 'C', from: 'A', to: 'B', right: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו: $AC=2a\cos\alpha$.`,
      hints: [String.raw`מול $BC$ נמצאת הזווית $\alpha$, ומול $AC$ הזווית $2\alpha$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin2\alpha}=\dfrac{a}{\sin\alpha}$, ואחר כך הזהות של $\sin2\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$AC=\dfrac{a\sin2\alpha}{\sin\alpha}=\dfrac{a\cdot2\sin\alpha\cos\alpha}{\sin\alpha}=2a\cos\alpha$.`,
      full: [String.raw`משפט הסינוסים במשולש $ABC$: $\dfrac{AC}{\sin\angle B}=\dfrac{BC}{\sin\angle A}$, כלומר $\dfrac{AC}{\sin2\alpha}=\dfrac{a}{\sin\alpha}$.`, String.raw`$AC=\dfrac{a\sin2\alpha}{\sin\alpha}=\dfrac{a\cdot2\sin\alpha\cos\alpha}{\sin\alpha}$.`, String.raw`$\sin\alpha\ne0$ (זווית במשולש), ולכן מצמצמים: $AC=2a\cos\alpha$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו: $AB=a\,(4\cos^2\alpha-1)$.`,
      hints: [String.raw`$\angle C=180^\circ-3\alpha$, ו-$\sin(180^\circ-3\alpha)=\sin3\alpha$.`, String.raw`כתבו $\sin3\alpha=\sin(2\alpha+\alpha)$ ופתחו לפי נוסחת סינוס של סכום.`, String.raw`$\sin3\alpha=\sin2\alpha\cos\alpha+\cos2\alpha\sin\alpha$; הציבו $\sin2\alpha=2\sin\alpha\cos\alpha$ ו-$\cos2\alpha=2\cos^2\alpha-1$, וחלקו ב-$\sin\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$AB=\dfrac{a\sin3\alpha}{\sin\alpha}$, ו-$\sin3\alpha=\sin\alpha\,(2\cos^2\alpha+2\cos^2\alpha-1)$, לכן $AB=a(4\cos^2\alpha-1)$.`,
      full: [String.raw`$\angle C=180^\circ-\alpha-2\alpha=180^\circ-3\alpha$, ולכן $\sin\angle C=\sin(180^\circ-3\alpha)=\sin3\alpha$.`, String.raw`משפט הסינוסים: $\dfrac{AB}{\sin3\alpha}=\dfrac{a}{\sin\alpha}$, כלומר $AB=\dfrac{a\sin3\alpha}{\sin\alpha}$.`, String.raw`$\sin3\alpha=\sin(2\alpha+\alpha)=\sin2\alpha\cos\alpha+\cos2\alpha\sin\alpha=2\sin\alpha\cos^2\alpha+(2\cos^2\alpha-1)\sin\alpha$.`, String.raw`$\sin3\alpha=\sin\alpha\,(4\cos^2\alpha-1)$.`, String.raw`$AB=\dfrac{a\sin\alpha\,(4\cos^2\alpha-1)}{\sin\alpha}=a\,(4\cos^2\alpha-1)$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון $AB=2a$. מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`הציבו בנוסחה מסעיף ב וקבלו משוואה ב-$\cos^2\alpha$.`, String.raw`$4\cos^2\alpha-1=2$. שימו לב לתחום: סכום הזוויות $3\alpha$ קטן מ-$180^\circ$, ולכן $\alpha<60^\circ$.`],
      check: { kind: 'numeric', answer: 30, verify: 'root("sin(3*x)/sin(x)-2", 0.2, 1)*180/pi' },
      short: String.raw`$4\cos^2\alpha-1=2\ \Rightarrow\ \cos\alpha=\dfrac{\sqrt3}{2}$ (כי $\alpha<60^\circ$), $\alpha=30^\circ$.`,
      full: [String.raw`$a(4\cos^2\alpha-1)=2a\ \Rightarrow\ 4\cos^2\alpha=3\ \Rightarrow\ \cos^2\alpha=\dfrac34$.`, String.raw`$\alpha+2\alpha<180^\circ$, ולכן $0^\circ<\alpha<60^\circ$. בתחום זה $\cos\alpha>0$, ולכן $\cos\alpha=\dfrac{\sqrt3}{2}$.`, String.raw`$\alpha=30^\circ$.`, String.raw`בדיקה: הזוויות הן $30^\circ,60^\circ,90^\circ$, $AC=2a\cos30^\circ=\sqrt3a$, ואכן $a^2+3a^2=(2a)^2$.`],
    },
  ],
};

const e8: Exercise = {
  id: 'tpa-8',
  level: 2,
  topicId: T,
  subtopicIds: SG,
  intro: String.raw`$ABCD$ טרפז שווה-שוקיים ($AB\parallel DC$, $AB>DC$). נתון: $AD=DC=CB=a$, וזווית הבסיס היא $\angle DAB=\alpha$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [9.226, 0], C: [7.113, 4.532], D: [2.113, 4.532] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'D', label: 'a' }, { from: 'D', to: 'C', label: 'a' }, { from: 'C', to: 'B', label: 'a' }], angles: [{ at: 'A', from: 'B', to: 'D', label: 'α' }, { at: 'B', from: 'C', to: 'A', label: 'α' }] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 0], B: [11, 0], C: [8, 4], D: [3, 4], E: [3, 0], F: [8, 0] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'D', to: 'E', dashed: true, label: 'a·sin α' }, { from: 'C', to: 'F', dashed: true }, { from: 'A', to: 'E', label: 'a·cos α', accent: true }, { from: 'F', to: 'B', label: 'a·cos α', accent: true }], angles: [{ at: 'E', from: 'B', to: 'D', right: true }, { at: 'F', from: 'B', to: 'C', right: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $a$ ו-$\alpha$ את אורך הבסיס הגדול $AB$.`,
      hints: [String.raw`הורידו גבהים $DE$ ו-$CF$ לבסיס $AB$. הם מחלקים את $AB$ לשלושה קטעים.`, String.raw`$EF=DC=a$, ובמשולש $ADE$: $AE=a\cos\alpha$.`],
      check: { kind: 'choice', options: [String.raw`$a\,(1+2\sin\alpha)$`, String.raw`$a\,(1+\cos\alpha)$`, String.raw`$a\,(1+2\cos\alpha)$`, String.raw`$2a\cos\alpha$`], correct: 2 },
      short: String.raw`$AB=AE+EF+FB=a\cos\alpha+a+a\cos\alpha=a(1+2\cos\alpha)$.`,
      full: [String.raw`מורידים גבהים $DE$ ו-$CF$ לבסיס $AB$. המרובע $EFCD$ מלבן, ולכן $EF=DC=a$.`, String.raw`במשולש ישר הזווית $ADE$: $\cos\alpha=\dfrac{AE}{AD}$, ולכן $AE=a\cos\alpha$. באותו אופן $FB=a\cos\alpha$.`, String.raw`$AB=AE+EF+FB=a+2a\cos\alpha=a(1+2\cos\alpha)$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו ששטח הטרפז הוא $S=a^2\sin\alpha\,(1+\cos\alpha)$.`,
      hints: [String.raw`שטח טרפז: סכום הבסיסים כפול הגובה, חלקי 2.`, String.raw`הגובה: במשולש $ADE$, $DE=a\sin\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$S=\dfrac{(a+a+2a\cos\alpha)\cdot a\sin\alpha}{2}=a^2\sin\alpha(1+\cos\alpha)$.`,
      full: [String.raw`במשולש $ADE$: $\sin\alpha=\dfrac{DE}{AD}$, ולכן הגובה הוא $DE=a\sin\alpha$.`, String.raw`סכום הבסיסים: $AB+DC=a(1+2\cos\alpha)+a=2a(1+\cos\alpha)$.`, String.raw`$S=\dfrac{(AB+DC)\cdot DE}{2}=\dfrac{2a(1+\cos\alpha)\cdot a\sin\alpha}{2}=a^2\sin\alpha\,(1+\cos\alpha)$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון שהיקף הטרפז הוא $5.2a$. מצאו את $\alpha$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`ההיקף הוא סכום ארבע הצלעות: שלוש באורך $a$ ועוד $AB$.`, String.raw`$3a+a(1+2\cos\alpha)=5.2a$. חלקו ב-$a$ וחלצו את $\cos\alpha$.`],
      check: { kind: 'numeric', answer: 53.13010235, verify: 'root("3+1+2*cos(x)-5.2", 0.1, 1.5)*180/pi' },
      short: String.raw`$4a+2a\cos\alpha=5.2a\ \Rightarrow\ \cos\alpha=0.6\ \Rightarrow\ \alpha\approx53.13^\circ$.`,
      full: [String.raw`$P=AD+DC+CB+AB=3a+a(1+2\cos\alpha)=4a+2a\cos\alpha$.`, String.raw`$4a+2a\cos\alpha=5.2a\ \Rightarrow\ 2\cos\alpha=1.2\ \Rightarrow\ \cos\alpha=0.6$.`, String.raw`$\alpha$ זווית חדה (זווית הבסיס הגדול בטרפז שווה-שוקיים), ולכן $\alpha\approx53.13^\circ$.`],
    },
  ],
};

const e9: Exercise = {
  id: 'tpa-9',
  level: 3,
  topicId: T,
  subtopicIds: SGIE,
  intro: String.raw`$ABCD$ ריבוע שאורך צלעו $a$. הנקודה $E$ נמצאת על הצלע $BC$ והנקודה $F$ על הצלע $CD$, כך ש-$\angle BAE=\angle DAF=\alpha$, כאשר $0^\circ<\alpha<45^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [6, 0], C: [6, 6], D: [0, 6], E: [6, 2.424], F: [2.424, 6] }, polygons: [['A', 'B', 'C', 'D']], segments: [['A', 'E'], ['A', 'F'], ['E', 'F'], { from: 'A', to: 'B', label: 'a' }], angles: [{ at: 'A', from: 'B', to: 'E', label: 'α' }, { at: 'A', from: 'F', to: 'D', label: 'α' }] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 0], B: [6, 0], C: [6, 6], D: [0, 6], E: [6, 3.464], F: [3.464, 6] }, polygons: [['A', 'B', 'C', 'D']], segments: [['A', 'E'], ['A', 'F'], { from: 'E', to: 'F', accent: true, label: '≈3.59' }, { from: 'A', to: 'B', label: '6' }], angles: [{ at: 'A', from: 'B', to: 'E', label: '30°' }, { at: 'A', from: 'E', to: 'F', label: '30°' }, { at: 'A', from: 'F', to: 'D', label: '30°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $a$ ו-$\alpha$ את $AE$ ואת הזווית $\angle EAF$, והסבירו מדוע $AE=AF$.`,
      hints: [String.raw`המשולשים $ABE$ ו-$ADF$ ישרי זווית, ובשניהם ניצב באורך $a$ ליד הזווית $\alpha$.`, String.raw`$\cos\alpha=\dfrac{AB}{AE}$. הזווית $\angle BAD$ היא $90^\circ$ ומורכבת משלוש זוויות.`],
      check: { kind: 'self' },
      short: String.raw`$AE=AF=\dfrac{a}{\cos\alpha}$, $\angle EAF=90^\circ-2\alpha$.`,
      full: [String.raw`במשולש $ABE$ ($\angle B=90^\circ$): $\cos\alpha=\dfrac{AB}{AE}$, ולכן $AE=\dfrac{a}{\cos\alpha}$.`, String.raw`במשולש $ADF$ ($\angle D=90^\circ$): $\cos\alpha=\dfrac{AD}{AF}$, ולכן $AF=\dfrac{a}{\cos\alpha}$. מכאן $AE=AF$.`, String.raw`$\angle BAD=90^\circ$, ולכן $\angle EAF=90^\circ-\alpha-\alpha=90^\circ-2\alpha$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו ששטח המשולש $AEF$ הוא $S=\dfrac{a^2}{2}\left(1-\tan^2\alpha\right)$.`,
      hints: [String.raw`$S=\dfrac12\cdot AE\cdot AF\cdot\sin\angle EAF$.`, String.raw`$\sin(90^\circ-2\alpha)=\cos2\alpha$.`, String.raw`$\cos2\alpha=\cos^2\alpha-\sin^2\alpha$; חלקו כל מחובר ב-$\cos^2\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$S=\dfrac12\cdot\dfrac{a^2}{\cos^2\alpha}\cdot\cos2\alpha=\dfrac{a^2}{2}\cdot\dfrac{\cos^2\alpha-\sin^2\alpha}{\cos^2\alpha}=\dfrac{a^2}{2}(1-\tan^2\alpha)$.`,
      full: [String.raw`$S=\dfrac12\cdot AE\cdot AF\cdot\sin\angle EAF=\dfrac12\cdot\dfrac{a}{\cos\alpha}\cdot\dfrac{a}{\cos\alpha}\cdot\sin(90^\circ-2\alpha)$.`, String.raw`$\sin(90^\circ-2\alpha)=\cos2\alpha$, ולכן $S=\dfrac{a^2\cos2\alpha}{2\cos^2\alpha}$.`, String.raw`$\cos2\alpha=\cos^2\alpha-\sin^2\alpha$, ולכן $\dfrac{\cos2\alpha}{\cos^2\alpha}=1-\dfrac{\sin^2\alpha}{\cos^2\alpha}=1-\tan^2\alpha$.`, String.raw`$S=\dfrac{a^2}{2}\left(1-\tan^2\alpha\right)$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור איזה ערך של $\alpha$ (במעלות) המשולש $AEF$ שווה-צלעות?`,
      hints: [String.raw`המשולש $AEF$ שווה-שוקיים ($AE=AF$). מה צריכה להיות זווית הראש שלו כדי שיהיה שווה-צלעות?`, String.raw`$\angle EAF=60^\circ$, כלומר $90^\circ-2\alpha=60^\circ$.`],
      check: { kind: 'numeric', answer: 15, verify: '(90-60)/2' },
      short: String.raw`משולש שווה-שוקיים עם זווית ראש $60^\circ$ הוא שווה-צלעות: $90^\circ-2\alpha=60^\circ$, $\alpha=15^\circ$.`,
      full: [String.raw`$AE=AF$, ולכן המשולש $AEF$ שווה-שוקיים וזווית הראש שלו היא $\angle EAF=90^\circ-2\alpha$.`, String.raw`משולש שווה-שוקיים הוא שווה-צלעות אם ורק אם זווית הראש שלו $60^\circ$ (אז גם זוויות הבסיס הן $60^\circ$).`, String.raw`$90^\circ-2\alpha=60^\circ\ \Rightarrow\ \alpha=15^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון ששטח המשולש $AEF$ הוא שליש משטח הריבוע. מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`שטח הריבוע הוא $a^2$. השוו את הביטוי מסעיף ב ל-$\dfrac{a^2}{3}$.`, String.raw`$\dfrac12(1-\tan^2\alpha)=\dfrac13$; חלצו את $\tan^2\alpha$ וזכרו ש-$0^\circ<\alpha<45^\circ$.`],
      check: { kind: 'numeric', answer: 30, verify: 'root("(1-tan(x)^2)/2-1/3", 0.1, 0.75)*180/pi' },
      short: String.raw`$\dfrac{a^2}{2}(1-\tan^2\alpha)=\dfrac{a^2}{3}\ \Rightarrow\ \tan^2\alpha=\dfrac13\ \Rightarrow\ \tan\alpha=\dfrac{1}{\sqrt3}$, $\alpha=30^\circ$.`,
      full: [String.raw`$\dfrac{a^2}{2}\left(1-\tan^2\alpha\right)=\dfrac{a^2}{3}$. מחלקים ב-$a^2$ וכופלים ב-2: $1-\tan^2\alpha=\dfrac23$.`, String.raw`$\tan^2\alpha=\dfrac13$.`, String.raw`$0^\circ<\alpha<45^\circ$, ולכן $\tan\alpha>0$: $\tan\alpha=\dfrac{1}{\sqrt3}$.`, String.raw`$\alpha=30^\circ$ (ואכן $30^\circ<45^\circ$).`],
    },
    {
      label: 'ה',
      prompt: String.raw`נתון $a=6$, ו-$\alpha$ הוא הערך שמצאתם בסעיף ד. חשבו את אורך הקטע $EF$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש $AEF$ ידועות שתי צלעות ($AE=AF$) והזווית שביניהן.`, String.raw`משפט הקוסינוסים: $EF^2=AE^2+AF^2-2\cdot AE\cdot AF\cdot\cos\angle EAF$, עם $AE=\dfrac{6}{\cos30^\circ}$ ו-$\angle EAF=30^\circ$.`],
      check: { kind: 'numeric', answer: 3.586301889, verify: 'sqrt(2*(6/cos(pi/6))^2*(1-cos(pi/2-2*pi/6)))' },
      short: String.raw`$AE=AF=\dfrac{6}{\cos30^\circ}=4\sqrt3$, $\angle EAF=30^\circ$: $EF^2=96(1-\cos30^\circ)\approx12.86$, $EF\approx3.59$.`,
      full: [String.raw`$AE=AF=\dfrac{6}{\cos30^\circ}=\dfrac{12}{\sqrt3}=4\sqrt3\approx6.93$, ו-$\angle EAF=90^\circ-60^\circ=30^\circ$.`, String.raw`משפט הקוסינוסים במשולש $AEF$: $EF^2=48+48-2\cdot48\cdot\cos30^\circ=96\,(1-\cos30^\circ)\approx12.86$.`, String.raw`$EF\approx3.59$.`, String.raw`בדיקה בדרך אחרת: $BE=DF=6\tan30^\circ\approx3.46$, לכן $CE=CF\approx2.54$, ובמשולש ישר הזווית $ECF$: $EF=\sqrt2\cdot2.54\approx3.59$.`],
    },
  ],
};

const e10: Exercise = {
  id: 'tpa-10',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-identities', 'trig-sum-identities'],
  intro: String.raw`במשולש $ABC$ נתון: $BC=a$, $\angle A=60^\circ$, $\angle B=60^\circ+\alpha$, $\angle C=60^\circ-\alpha$, כאשר $0^\circ<\alpha<60^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], C: [6.902, 0], B: [1.987, 3.442] }, polygons: [['A', 'C', 'B']], segments: [{ from: 'B', to: 'C', label: 'a' }], angles: [{ at: 'A', from: 'C', to: 'B', label: '60°' }, { at: 'B', from: 'A', to: 'C', label: '60°+α' }, { at: 'C', from: 'B', to: 'A', label: '60°−α' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $a$ ו-$\alpha$ את אורכי הצלעות $AC$ ו-$AB$.`,
      hints: [String.raw`מול $BC$ נמצאת הזווית $60^\circ$. מה נמצא מול $AC$ ומול $AB$?`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin(60^\circ+\alpha)}=\dfrac{AB}{\sin(60^\circ-\alpha)}=\dfrac{a}{\sin60^\circ}$.`],
      check: { kind: 'self' },
      short: String.raw`$AC=\dfrac{a\sin(60^\circ+\alpha)}{\sin60^\circ}$, $AB=\dfrac{a\sin(60^\circ-\alpha)}{\sin60^\circ}$.`,
      full: [String.raw`מול הצלע $BC$ הזווית $A=60^\circ$, מול $AC$ הזווית $B=60^\circ+\alpha$, ומול $AB$ הזווית $C=60^\circ-\alpha$.`, String.raw`משפט הסינוסים: $\dfrac{AC}{\sin(60^\circ+\alpha)}=\dfrac{a}{\sin60^\circ}\ \Rightarrow\ AC=\dfrac{a\sin(60^\circ+\alpha)}{\sin60^\circ}$.`, String.raw`באותו אופן: $AB=\dfrac{a\sin(60^\circ-\alpha)}{\sin60^\circ}$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו: $AB+AC=2a\cos\alpha$.`,
      hints: [String.raw`חברו את שני הביטויים מסעיף א. במונה מתקבל סכום של שני סינוסים.`, String.raw`$\sin p+\sin q=2\sin\dfrac{p+q}{2}\cos\dfrac{p-q}{2}$ (או פתחו כל סינוס לפי נוסחאות סכום והפרש).`],
      check: { kind: 'self' },
      short: String.raw`$\sin(60^\circ+\alpha)+\sin(60^\circ-\alpha)=2\sin60^\circ\cos\alpha$, ולכן $AB+AC=\dfrac{a\cdot2\sin60^\circ\cos\alpha}{\sin60^\circ}=2a\cos\alpha$.`,
      full: [String.raw`$AB+AC=\dfrac{a\left[\sin(60^\circ+\alpha)+\sin(60^\circ-\alpha)\right]}{\sin60^\circ}$.`, String.raw`לפי הזהות לסכום סינוסים, עם $p=60^\circ+\alpha$ ו-$q=60^\circ-\alpha$: $\dfrac{p+q}{2}=60^\circ$, $\dfrac{p-q}{2}=\alpha$.`, String.raw`$\sin(60^\circ+\alpha)+\sin(60^\circ-\alpha)=2\sin60^\circ\cos\alpha$.`, String.raw`$AB+AC=\dfrac{a\cdot2\sin60^\circ\cos\alpha}{\sin60^\circ}=2a\cos\alpha$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון שהיקף המשולש הוא $2.6a$. מצאו את $\alpha$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`ההיקף הוא $BC+(AB+AC)$. היעזרו בסעיף ב.`, String.raw`$a+2a\cos\alpha=2.6a$.`],
      check: { kind: 'numeric', answer: 36.86989765, verify: 'root("1+2*cos(x)-2.6", 0.05, 1)*180/pi' },
      short: String.raw`$a+2a\cos\alpha=2.6a\ \Rightarrow\ \cos\alpha=0.8\ \Rightarrow\ \alpha\approx36.87^\circ$.`,
      full: [String.raw`$P=BC+AB+AC=a+2a\cos\alpha$.`, String.raw`$a+2a\cos\alpha=2.6a\ \Rightarrow\ 2\cos\alpha=1.6\ \Rightarrow\ \cos\alpha=0.8$.`, String.raw`בתחום $0^\circ<\alpha<60^\circ$: $\alpha\approx36.87^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו ששטח המשולש $ABC$ הוא $S=\dfrac{a^2\left(3-4\sin^2\alpha\right)}{4\sqrt3}$.`,
      hints: [String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin60^\circ$, עם הביטויים מסעיף א.`, String.raw`פתחו את המכפלה $\sin(60^\circ+\alpha)\sin(60^\circ-\alpha)$ לפי נוסחאות סכום והפרש: מתקבל הפרש ריבועים.`, String.raw`$\sin(60^\circ+\alpha)\sin(60^\circ-\alpha)=\dfrac34\cos^2\alpha-\dfrac14\sin^2\alpha$, ואז $\cos^2\alpha=1-\sin^2\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$S=\dfrac{a^2\sin(60^\circ+\alpha)\sin(60^\circ-\alpha)}{2\sin60^\circ}$, והמכפלה שווה $\dfrac34-\sin^2\alpha$; לכן $S=\dfrac{a^2(3-4\sin^2\alpha)}{4\sqrt3}$.`,
      full: [String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin60^\circ=\dfrac12\cdot\dfrac{a^2\sin(60^\circ+\alpha)\sin(60^\circ-\alpha)}{\sin^260^\circ}\cdot\sin60^\circ=\dfrac{a^2\sin(60^\circ+\alpha)\sin(60^\circ-\alpha)}{2\sin60^\circ}$.`, String.raw`$\sin(60^\circ\pm\alpha)=\dfrac{\sqrt3}{2}\cos\alpha\pm\dfrac12\sin\alpha$, ולכן המכפלה היא הפרש ריבועים: $\dfrac34\cos^2\alpha-\dfrac14\sin^2\alpha$.`, String.raw`מציבים $\cos^2\alpha=1-\sin^2\alpha$: $\dfrac34-\dfrac34\sin^2\alpha-\dfrac14\sin^2\alpha=\dfrac34-\sin^2\alpha=\dfrac{3-4\sin^2\alpha}{4}$.`, String.raw`$2\sin60^\circ=\sqrt3$, ולכן $S=\dfrac{a^2(3-4\sin^2\alpha)}{4\sqrt3}$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`נתון $a=10$, ו-$\alpha$ הוא הערך שמצאתם בסעיף ג. חשבו את שטח המשולש. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`בסעיף ג מצאתם $\cos\alpha=0.8$. מהו $\sin^2\alpha$?`, String.raw`$\sin^2\alpha=1-0.8^2=0.36$. הציבו בנוסחה מסעיף ד.`],
      check: { kind: 'numeric', answer: 22.5166605, verify: '0.5*(10*sin(pi/3+acos((2.6-1)/2))/sin(pi/3))*(10*sin(pi/3-acos((2.6-1)/2))/sin(pi/3))*sin(pi/3)' },
      short: String.raw`$\sin^2\alpha=1-0.64=0.36$, $S=\dfrac{100\,(3-1.44)}{4\sqrt3}=\dfrac{156}{4\sqrt3}\approx22.52$.`,
      full: [String.raw`$\cos\alpha=0.8$, ולכן $\sin^2\alpha=1-0.64=0.36$.`, String.raw`$S=\dfrac{10^2\,(3-4\cdot0.36)}{4\sqrt3}=\dfrac{156}{4\sqrt3}=\dfrac{39}{\sqrt3}\approx22.52$.`, String.raw`בדיקה: $AC=\dfrac{10\sin96.87^\circ}{\sin60^\circ}\approx11.46$, $AB=\dfrac{10\sin23.13^\circ}{\sin60^\circ}\approx4.54$, ו-$\dfrac12\cdot11.46\cdot4.54\cdot\sin60^\circ\approx22.52$.`],
    },
  ],
};

const e11: Exercise = {
  id: 'tpa-11',
  level: 3,
  topicId: T,
  subtopicIds: SGIE,
  intro: String.raw`במשולש $ABC$ נתון: $\angle B=\alpha$, $\angle C=2\alpha$, כאשר $0^\circ<\alpha<45^\circ$. $AD$ הוא הגובה לצלע $BC$, ואורכו $h$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { B: [0, 0], D: [9.404, 0], C: [12.777, 0], A: [9.404, 5] }, polygons: [['B', 'C', 'A']], segments: [{ from: 'A', to: 'D', dashed: true, label: 'h' }], angles: [{ at: 'B', from: 'C', to: 'A', label: 'α' }, { at: 'C', from: 'A', to: 'B', label: '2α' }, { at: 'D', from: 'C', to: 'A', right: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $h$ ו-$\alpha$ את $BD$, את $DC$ ואת $AC$.`,
      hints: [String.raw`הגובה יוצר שני משולשים ישרי זווית: $ABD$ ו-$ACD$. בשניהם $AD=h$ הוא הניצב שמול הזווית הנתונה.`, String.raw`במשולש $ABD$: $\tan\alpha=\dfrac{h}{BD}$. במשולש $ACD$: $\tan2\alpha=\dfrac{h}{DC}$ ו-$\sin2\alpha=\dfrac{h}{AC}$.`],
      check: { kind: 'self' },
      short: String.raw`$BD=\dfrac{h}{\tan\alpha}$, $DC=\dfrac{h}{\tan2\alpha}$, $AC=\dfrac{h}{\sin2\alpha}$.`,
      full: [String.raw`במשולש $ABD$ ($\angle D=90^\circ$): $\tan\alpha=\dfrac{AD}{BD}$, ולכן $BD=\dfrac{h}{\tan\alpha}$.`, String.raw`במשולש $ACD$ ($\angle D=90^\circ$): $\tan2\alpha=\dfrac{AD}{DC}$, ולכן $DC=\dfrac{h}{\tan2\alpha}$.`, String.raw`באותו משולש: $\sin2\alpha=\dfrac{AD}{AC}$, ולכן $AC=\dfrac{h}{\sin2\alpha}$.`, String.raw`($2\alpha<90^\circ$, ולכן שתי זוויות הבסיס חדות והנקודה $D$ נמצאת בין $B$ ל-$C$.)`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו: $BD-DC=AC$.`,
      hints: [String.raw`כתבו $\dfrac{1}{\tan\alpha}=\dfrac{\cos\alpha}{\sin\alpha}$ ו-$\dfrac{1}{\tan2\alpha}=\dfrac{\cos2\alpha}{\sin2\alpha}$, ועשו מכנה משותף.`, String.raw`במונה מתקבל $\sin2\alpha\cos\alpha-\cos2\alpha\sin\alpha$. איזו זהות זו?`, String.raw`$\sin2\alpha\cos\alpha-\cos2\alpha\sin\alpha=\sin(2\alpha-\alpha)=\sin\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$BD-DC=h\cdot\dfrac{\sin2\alpha\cos\alpha-\cos2\alpha\sin\alpha}{\sin\alpha\sin2\alpha}=h\cdot\dfrac{\sin\alpha}{\sin\alpha\sin2\alpha}=\dfrac{h}{\sin2\alpha}=AC$.`,
      full: [String.raw`$BD-DC=\dfrac{h}{\tan\alpha}-\dfrac{h}{\tan2\alpha}=h\left(\dfrac{\cos\alpha}{\sin\alpha}-\dfrac{\cos2\alpha}{\sin2\alpha}\right)$.`, String.raw`מכנה משותף: $BD-DC=h\cdot\dfrac{\sin2\alpha\cos\alpha-\cos2\alpha\sin\alpha}{\sin\alpha\sin2\alpha}$.`, String.raw`לפי נוסחת סינוס של הפרש: $\sin2\alpha\cos\alpha-\cos2\alpha\sin\alpha=\sin(2\alpha-\alpha)=\sin\alpha$.`, String.raw`$BD-DC=h\cdot\dfrac{\sin\alpha}{\sin\alpha\sin2\alpha}=\dfrac{h}{\sin2\alpha}=AC$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון $BD=4\cdot DC$. מצאו את $\alpha$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו את הביטויים מסעיף א: $\dfrac{h}{\tan\alpha}=\dfrac{4h}{\tan2\alpha}$, כלומר $\tan2\alpha=4\tan\alpha$.`, String.raw`$\tan2\alpha=\dfrac{\sin2\alpha}{\cos2\alpha}=\dfrac{2\tan\alpha}{1-\tan^2\alpha}$.`, String.raw`$\tan\alpha\ne0$, ולכן מותר לחלק בו: $\dfrac{2}{1-\tan^2\alpha}=4$.`],
      check: { kind: 'numeric', answer: 35.26438968, verify: 'root("tan(2*x)-4*tan(x)", 0.3, 0.75)*180/pi' },
      short: String.raw`$\tan2\alpha=4\tan\alpha\ \Rightarrow\ \dfrac{2}{1-\tan^2\alpha}=4\ \Rightarrow\ \tan^2\alpha=\dfrac12$, $\alpha\approx35.26^\circ$.`,
      full: [String.raw`$BD=4DC\ \Rightarrow\ \dfrac{h}{\tan\alpha}=\dfrac{4h}{\tan2\alpha}\ \Rightarrow\ \tan2\alpha=4\tan\alpha$.`, String.raw`$\tan2\alpha=\dfrac{2\sin\alpha\cos\alpha}{\cos^2\alpha-\sin^2\alpha}$; מחלקים מונה ומכנה ב-$\cos^2\alpha$: $\tan2\alpha=\dfrac{2\tan\alpha}{1-\tan^2\alpha}$.`, String.raw`$\dfrac{2\tan\alpha}{1-\tan^2\alpha}=4\tan\alpha$. בתחום $\tan\alpha\ne0$, ולכן $\dfrac{2}{1-\tan^2\alpha}=4\ \Rightarrow\ 1-\tan^2\alpha=\dfrac12\ \Rightarrow\ \tan^2\alpha=\dfrac12$.`, String.raw`$\tan\alpha>0$ בתחום, ולכן $\tan\alpha=\dfrac{1}{\sqrt2}$ ו-$\alpha\approx35.26^\circ$ (ואכן $\alpha<45^\circ$).`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון גם $h=6$. חשבו את שטח המשולש $ABC$ עבור הערך של $\alpha$ שמצאתם בסעיף ג. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$S=\dfrac12\cdot BC\cdot h$, ו-$BC=BD+DC$.`, String.raw`$BD=\dfrac{6}{\tan\alpha}=6\sqrt2$, ו-$DC=\dfrac{BD}{4}$.`],
      check: { kind: 'numeric', answer: 31.81980515, verify: '0.5*6*(6/tan(atan(1/sqrt(2)))+6/tan(2*atan(1/sqrt(2))))' },
      short: String.raw`$BD=6\sqrt2\approx8.49$, $DC=\dfrac{BD}{4}\approx2.12$, $BC\approx10.61$, $S=\dfrac12\cdot10.61\cdot6\approx31.82$.`,
      full: [String.raw`$\tan\alpha=\dfrac{1}{\sqrt2}$, ולכן $BD=\dfrac{6}{\tan\alpha}=6\sqrt2\approx8.49$.`, String.raw`$DC=\dfrac{BD}{4}=\dfrac{6\sqrt2}{4}\approx2.12$.`, String.raw`$BC=BD+DC=\dfrac54\cdot6\sqrt2=7.5\sqrt2\approx10.61$.`, String.raw`$S=\dfrac12\cdot BC\cdot AD=\dfrac12\cdot7.5\sqrt2\cdot6=22.5\sqrt2\approx31.82$.`],
    },
  ],
};

const e12: Exercise = {
  id: 'tpa-12',
  level: 3,
  topicId: T,
  subtopicIds: SGIE,
  intro: String.raw`במרובע $ABCD$ האלכסון $AC$ חוצה את הזווית $A$: $\angle BAC=\angle CAD=\alpha$. נתון: $AC=d$, $\angle ABC=90^\circ$, $\angle ACD=90^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], B: [6.553, 0], C: [6.553, 4.589], D: [3.34, 9.177] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'C', label: 'd' }], angles: [{ at: 'A', from: 'B', to: 'C', label: 'α' }, { at: 'A', from: 'C', to: 'D', label: 'α' }, { at: 'B', from: 'C', to: 'A', right: true }, { at: 'C', from: 'D', to: 'A', right: true }] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 0], B: [4, 0], C: [4, 6.928], D: [-8, 13.856] }, polygons: [['A', 'B', 'C', 'D']], segments: [{ from: 'A', to: 'C', label: '8' }, { from: 'A', to: 'B', label: '4' }, { from: 'A', to: 'D', label: '16' }, { from: 'B', to: 'D', dashed: true, accent: true, label: '≈18.33' }], angles: [{ at: 'A', from: 'B', to: 'C', label: '60°' }, { at: 'A', from: 'C', to: 'D', label: '60°' }, { at: 'B', from: 'C', to: 'A', right: true }, { at: 'C', from: 'D', to: 'A', right: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $d$ ו-$\alpha$ את אורכי הצלעות $AB$, $BC$, $CD$ ו-$AD$.`,
      hints: [String.raw`יש כאן שני משולשים ישרי זווית. במשולש $ABC$ הקטע $AC$ הוא היתר; במשולש $ACD$ הוא ניצב.`, String.raw`במשולש $ACD$ הזווית הישרה היא ב-$C$, ולכן היתר הוא $AD$: $\cos\alpha=\dfrac{AC}{AD}$ ו-$\tan\alpha=\dfrac{CD}{AC}$.`],
      check: { kind: 'self' },
      short: String.raw`$AB=d\cos\alpha$, $BC=d\sin\alpha$, $CD=d\tan\alpha$, $AD=\dfrac{d}{\cos\alpha}$.`,
      full: [String.raw`במשולש $ABC$ ($\angle B=90^\circ$, היתר $AC=d$): $AB=d\cos\alpha$, $BC=d\sin\alpha$.`, String.raw`במשולש $ACD$ ($\angle C=90^\circ$, $AC=d$ ניצב ליד הזווית $\alpha$): $\tan\alpha=\dfrac{CD}{AC}$, ולכן $CD=d\tan\alpha$.`, String.raw`באותו משולש: $\cos\alpha=\dfrac{AC}{AD}$, ולכן $AD=\dfrac{d}{\cos\alpha}$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו ששטח המרובע $ABCD$ הוא $S=\dfrac12\,d^2\tan\alpha\left(1+\cos^2\alpha\right)$.`,
      hints: [String.raw`שטח המרובע הוא סכום שטחי המשולשים $ABC$ ו-$ACD$; בכל אחד מהם השטח הוא חצי מכפלת הניצבים.`, String.raw`$S=\dfrac12d^2\sin\alpha\cos\alpha+\dfrac12d^2\tan\alpha$. כדי להוציא $\tan\alpha$ כגורם משותף, כתבו $\sin\alpha=\tan\alpha\cos\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$S=\dfrac12d^2\sin\alpha\cos\alpha+\dfrac12d^2\tan\alpha$, ו-$\sin\alpha\cos\alpha=\tan\alpha\cos^2\alpha$; לכן $S=\dfrac12d^2\tan\alpha(1+\cos^2\alpha)$.`,
      full: [String.raw`$S_{ABC}=\dfrac12\cdot AB\cdot BC=\dfrac12d^2\sin\alpha\cos\alpha$.`, String.raw`$S_{ACD}=\dfrac12\cdot AC\cdot CD=\dfrac12d^2\tan\alpha$.`, String.raw`$\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$, ולכן $\sin\alpha=\tan\alpha\cos\alpha$ ו-$\sin\alpha\cos\alpha=\tan\alpha\cos^2\alpha$.`, String.raw`$S=S_{ABC}+S_{ACD}=\dfrac12d^2\tan\alpha\cos^2\alpha+\dfrac12d^2\tan\alpha=\dfrac12d^2\tan\alpha\left(1+\cos^2\alpha\right)$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון $AB+AD=2.5d$. מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`הציבו את הביטויים מסעיף א וחלקו ב-$d$: $\cos\alpha+\dfrac{1}{\cos\alpha}=2.5$.`, String.raw`סמנו $t=\cos\alpha$ וכפלו ב-$t$: מתקבלת משוואה ריבועית.`, String.raw`$2t^2-5t+2=0$. אחד השורשים אינו יכול להיות ערך של קוסינוס.`],
      check: { kind: 'numeric', answer: 60, verify: 'root("cos(x)+1/cos(x)-2.5", 0.1, 1.4)*180/pi' },
      short: String.raw`$\cos\alpha+\dfrac{1}{\cos\alpha}=2.5\ \Rightarrow\ 2\cos^2\alpha-5\cos\alpha+2=0$: $\cos\alpha=\dfrac12$ ($\cos\alpha=2$ נפסל), $\alpha=60^\circ$.`,
      full: [String.raw`$d\cos\alpha+\dfrac{d}{\cos\alpha}=2.5d\ \Rightarrow\ \cos\alpha+\dfrac{1}{\cos\alpha}=2.5$.`, String.raw`מסמנים $t=\cos\alpha$ וכופלים ב-$2t$: $2t^2+2=5t\ \Rightarrow\ 2t^2-5t+2=0$.`, String.raw`$t=\dfrac{5\pm\sqrt{25-16}}{4}=\dfrac{5\pm3}{4}$, כלומר $t=2$ או $t=\dfrac12$.`, String.raw`$\cos\alpha\le1$, ולכן $t=2$ נפסל. $\cos\alpha=\dfrac12$, ו-$\alpha$ זווית חדה במשולש ישר זווית, ולכן $\alpha=60^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון גם $d=8$. חשבו את אורך האלכסון $BD$ עבור הערך של $\alpha$ שמצאתם. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש $ABD$ ידועות הצלעות $AB$ ו-$AD$. מהי הזווית שביניהן?`, String.raw`$\angle BAD=2\alpha=120^\circ$, $AB=8\cos60^\circ=4$, $AD=\dfrac{8}{\cos60^\circ}=16$. השתמשו במשפט הקוסינוסים.`],
      check: { kind: 'numeric', answer: 18.33030278, verify: 'sqrt((8*cos(pi/3))^2+(8/cos(pi/3))^2-2*(8*cos(pi/3))*(8/cos(pi/3))*cos(2*pi/3))' },
      short: String.raw`$AB=4$, $AD=16$, $\angle BAD=120^\circ$: $BD^2=16+256-2\cdot4\cdot16\cdot\cos120^\circ=336$, $BD\approx18.33$.`,
      full: [String.raw`$AB=8\cos60^\circ=4$, $AD=\dfrac{8}{\cos60^\circ}=16$, ו-$\angle BAD=2\alpha=120^\circ$.`, String.raw`משפט הקוסינוסים במשולש $ABD$: $BD^2=AB^2+AD^2-2\cdot AB\cdot AD\cdot\cos120^\circ$.`, String.raw`$BD^2=16+256-2\cdot4\cdot16\cdot\left(-\dfrac12\right)=272+64=336$.`, String.raw`$BD=\sqrt{336}\approx18.33$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המרובע $ABCD$ לאותם נתונים ($d=8$ והערך של $\alpha$ שמצאתם). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו בנוסחה מסעיף ב: $\tan60^\circ=\sqrt3$, $\cos^260^\circ=\dfrac14$.`],
      check: { kind: 'numeric', answer: 69.2820323, verify: '0.5*(8*cos(pi/3))*(8*sin(pi/3))+0.5*8*(8*tan(pi/3))' },
      short: String.raw`$S=\dfrac12\cdot64\cdot\sqrt3\cdot\left(1+\dfrac14\right)=40\sqrt3\approx69.28$.`,
      full: [String.raw`$S=\dfrac12d^2\tan\alpha\left(1+\cos^2\alpha\right)=\dfrac12\cdot64\cdot\tan60^\circ\cdot\left(1+\cos^260^\circ\right)$.`, String.raw`$S=32\cdot\sqrt3\cdot1.25=40\sqrt3\approx69.28$.`, String.raw`בדיקה: $S_{ABC}=\dfrac12\cdot4\cdot4\sqrt3=8\sqrt3$, $S_{ACD}=\dfrac12\cdot8\cdot8\sqrt3=32\sqrt3$, והסכום $40\sqrt3$.`],
    },
  ],
};

export const trigParameterAlpha: ExerciseSet = {
  id: 'trig-parameter-alpha',
  questionnaire: '35581',
  title: 'שאלות עם פרמטר α',
  topicIds: [T],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
