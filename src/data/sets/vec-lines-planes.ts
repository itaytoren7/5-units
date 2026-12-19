import type { DiagramSpec, Exercise, ExerciseSet, Pt } from './types';

/**
 * סט: ישרים ומישורים במרחב (שאלון 35582, שאלה 2 – וקטורים במרחב).
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * השרטוטים מסוג geo סכמטיים בלבד (לא בקנה מידה), ואינם מעידים על המצב ההדדי.
 */

const T = 'vectors';
const LINE = 'vec-line';
const PLANE_ST = 'vec-plane';
const ANG = 'vec-angles-line';

/** A plane drawn as a parallelogram (schematic). */
const PLANE: Record<string, Pt> = { K: [0, 0], L: [7, 0], N: [9.5, 3], R: [2.5, 3] };
const PLANE_NAMES = ['K', 'L', 'N', 'R'];

/** Two line segments that do not meet inside the picture: says nothing about their mutual position. */
const TWO_LINES_NEUTRAL: DiagramSpec = {
  kind: 'geo',
  points: { E1: [0.5, 3.6], E2: [5, 4.6], G1: [4.5, 0.6], G2: [9.5, 2.2] },
  segments: [['E1', 'E2'], ['G1', 'G2']],
  hideNames: ['E1', 'E2', 'G1', 'G2'],
  labels: [{ at: 'E2', text: 'ℓ₁', dx: 6, dy: -10 }, { at: 'G2', text: 'ℓ₂', dx: 6, dy: -10 }],
};

/** Two lines meeting at P, with the acute angle between them. */
const twoLinesCrossing = (withAngle: boolean, withP: boolean): DiagramSpec => ({
  kind: 'geo',
  points: { E1: [0.5, 1], E2: [9.5, 4.6], G1: [1, 4.8], G2: [9, 0.8], P: [5, 2.8] },
  segments: [['E1', 'E2'], ['G1', 'G2']],
  angles: withAngle ? [{ at: 'P', from: 'G2', to: 'E2', label: 'α' }] : [],
  hideNames: withP ? ['E1', 'E2', 'G1', 'G2'] : ['E1', 'E2', 'G1', 'G2', 'P'],
  dots: ['P'],
  labels: [{ at: 'E2', text: 'ℓ₁', dx: -4, dy: -12 }, { at: 'G2', text: 'ℓ₂', dx: -4, dy: 16 }],
});

/** A line piercing a plane; optionally with its projection and the angle between the line and the plane. */
const linePiercing = (withAngle: boolean, pName: boolean): DiagramSpec => ({
  kind: 'geo',
  points: { ...PLANE, P: [4.2, 1.5], Tp: [7, 5.2], Q: [3.6, 0.7], H: [7, 1.5] },
  polygons: [PLANE_NAMES],
  segments: withAngle
    ? [['P', 'Tp'], { from: 'P', to: 'Q', dashed: true }, { from: 'Tp', to: 'H', dashed: true }, { from: 'P', to: 'H', accent: true }]
    : [['P', 'Tp'], { from: 'P', to: 'Q', dashed: true }],
  angles: withAngle ? [{ at: 'H', from: 'Tp', to: 'P', right: true }, { at: 'P', from: 'H', to: 'Tp', label: 'α' }] : [],
  hideNames: pName ? [...PLANE_NAMES, 'Tp', 'Q', 'H'] : [...PLANE_NAMES, 'Tp', 'Q', 'H', 'P'],
  dots: ['P'],
  labels: [{ at: 'L', text: 'π', dx: -16, dy: -10 }, { at: 'Tp', text: 'ℓ', dx: 8, dy: 2 }],
});

const e1: Exercise = {
  id: 'vlp-1',
  level: 1,
  topicId: T,
  subtopicIds: [LINE],
  intro: String.raw`הישר $\ell$ עובר דרך הנקודות $A(2,-1,3)$ ו-$B(5,1,-1)$. הנקודה $C(11,5,k)$ נמצאת על הישר $\ell$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: { E: [0.5, 1.2], G: [9.5, 4.8], A: [2, 1.8], B: [4, 2.6], C: [8, 4.2] },
    segments: [['E', 'G']],
    hideNames: ['E', 'G'],
    dots: ['A', 'B', 'C'],
    labels: [{ at: 'G', text: 'ℓ', dx: 6, dy: -10 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $k$.`,
      hints: [
        String.raw`כתבו הצגה פרמטרית של הישר: נקודה על הישר ועוד $t$ כפול וקטור הכיוון $\overrightarrow{AB}$.`,
        String.raw`$\ell:\ \underline{x}=(2,-1,3)+t(3,2,-4)$. מצאו את $t$ המתאים ל-$C$ מתוך שיעור ה-$x$ (ובדקו בשיעור ה-$y$), ואז הציבו בשיעור ה-$z$.`,
      ],
      check: { kind: 'numeric', answer: -9, verify: '3 + ((11-2)/(5-2))*(-1-3)' },
      short: String.raw`$\ell:\ \underline{x}=(2,-1,3)+t(3,2,-4)$; עבור $C$ מתקבל $t=3$, ולכן $k=3-4\cdot 3=-9$.`,
      full: [
        String.raw`וקטור הכיוון: $\overrightarrow{AB}=(5-2,\ 1-(-1),\ -1-3)=(3,2,-4)$.`,
        String.raw`הצגה פרמטרית: $\ell:\ \underline{x}=(2,-1,3)+t(3,2,-4)$.`,
        String.raw`שיעור ה-$x$ של $C$: $2+3t=11\ \Rightarrow\ t=3$. בדיקה בשיעור ה-$y$: $-1+2\cdot 3=5$, מתאים.`,
        String.raw`שיעור ה-$z$: $k=3-4\cdot 3=-9$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'vlp-2',
  level: 1,
  topicId: T,
  subtopicIds: [PLANE_ST, 'vec-dot-product'],
  intro: String.raw`המישור $\pi$ עובר דרך הנקודה $A(4,1,-2)$ וניצב לישר $\ell:\ \underline{x}=(1,0,2)+t(2,-1,3)$ (ראו שרטוט סכמטי). משוואת המישור היא $2x-y+3z+d=0$.`,
  diagram: {
    kind: 'geo',
    points: { ...PLANE, A: [3, 1], F: [5.5, 1.5], Tp: [5.5, 5.2], Q: [5.5, 0.5], X: [6.8, 1.5] },
    polygons: [PLANE_NAMES],
    segments: [['F', 'Tp'], { from: 'F', to: 'Q', dashed: true }],
    angles: [{ at: 'F', from: 'Tp', to: 'X', right: true }],
    hideNames: [...PLANE_NAMES, 'F', 'Tp', 'Q', 'X'],
    dots: ['A'],
    labels: [{ at: 'L', text: 'π', dx: -16, dy: -10 }, { at: 'Tp', text: 'ℓ', dx: 8, dy: 2 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $d$.`,
      hints: [
        String.raw`מישור שניצב לישר: וקטור הכיוון של הישר הוא וקטור נורמל למישור. לכן המקדמים $2,-1,3$ כבר נתונים.`,
        String.raw`הנקודה $A$ נמצאת במישור, ולכן שיעוריה מקיימים את משוואת המישור. הציבו אותם.`,
      ],
      check: { kind: 'numeric', answer: -1, verify: '-dot([2,-1,3],[4,1,-2])' },
      short: String.raw`הצבת $A$: $2\cdot 4-1+3\cdot(-2)+d=0$, ולכן $d=-1$.`,
      full: [
        String.raw`הישר ניצב למישור, ולכן וקטור הכיוון שלו $(2,-1,3)$ הוא נורמל למישור: $2x-y+3z+d=0$.`,
        String.raw`מציבים את $A(4,1,-2)$: $2\cdot 4-1+3\cdot(-2)+d=0$.`,
        String.raw`$8-1-6+d=0\ \Rightarrow\ d=-1$.`,
        String.raw`משוואת המישור: $2x-y+3z-1=0$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'vlp-3',
  level: 1,
  topicId: T,
  subtopicIds: [ANG, 'vec-dot-product'],
  intro: String.raw`נתונים שני ישרים שנחתכים בנקודה $P(1,0,3)$ (ראו שרטוט סכמטי):

$\ell_1:\ \underline{x}=(1,0,3)+t(2,-1,2)$, $\quad\ell_2:\ \underline{x}=(1,0,3)+s(-1,-2,-2)$.`,
  diagram: twoLinesCrossing(false, true),
  solutionDiagram: twoLinesCrossing(true, true),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית בין שני הישרים (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הזווית בין שני ישרים נקבעת לפי וקטורי הכיוון שלהם, והיא תמיד בין $0^\circ$ ל-$90^\circ$.`,
        String.raw`$\cos\alpha=\dfrac{|\vec u_1\cdot\vec u_2|}{|\vec u_1|\,|\vec u_2|}$. שימו לב לערך המוחלט במונה.`,
      ],
      check: { kind: 'numeric', answer: 63.6122000, tol: 0.05, verify: 'acos(abs(dot([2,-1,2],[-1,-2,-2]))/(norm([2,-1,2])*norm([-1,-2,-2])))*180/pi' },
      short: String.raw`$\cos\alpha=\dfrac{|-4|}{3\cdot 3}=\dfrac49$, ולכן $\alpha\approx 63.61^\circ$.`,
      full: [
        String.raw`וקטורי הכיוון: $\vec u_1=(2,-1,2)$, $\vec u_2=(-1,-2,-2)$.`,
        String.raw`$\vec u_1\cdot\vec u_2=2\cdot(-1)+(-1)\cdot(-2)+2\cdot(-2)=-2+2-4=-4$.`,
        String.raw`$|\vec u_1|=\sqrt{4+1+4}=3$, $|\vec u_2|=\sqrt{1+4+4}=3$.`,
        String.raw`$\cos\alpha=\dfrac{|-4|}{3\cdot 3}=\dfrac49$. בלי הערך המוחלט הייתה מתקבלת הזווית הקהה $116.39^\circ$, שאינה הזווית בין ישרים.`,
        String.raw`$\alpha\approx 63.61^\circ$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'vlp-4',
  level: 1,
  topicId: T,
  subtopicIds: [ANG, PLANE_ST],
  intro: String.raw`הישר $\ell:\ \underline{x}=(0,3,1)+t(2,1,1)$ חותך את המישור $\pi:\ x-y+2z-7=0$ (ראו שרטוט סכמטי).`,
  diagram: linePiercing(false, false),
  solutionDiagram: linePiercing(true, false),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית בין הישר $\ell$ למישור $\pi$ (במעלות).`,
      hints: [
        String.raw`הזווית בין ישר למישור היא הזווית בין הישר להיטל שלו על המישור. היא משלימה ל-$90^\circ$ את הזווית שבין הישר לנורמל.`,
        String.raw`לכן משתמשים בסינוס: $\sin\alpha=\dfrac{|\vec u\cdot\vec n|}{|\vec u|\,|\vec n|}$, כאשר $\vec u=(2,1,1)$ ו-$\vec n=(1,-1,2)$.`,
      ],
      check: { kind: 'numeric', answer: 30, tol: 0.05, verify: 'asin(abs(dot([2,1,1],[1,-1,2]))/(norm([2,1,1])*norm([1,-1,2])))*180/pi' },
      short: String.raw`$\sin\alpha=\dfrac{|3|}{\sqrt6\cdot\sqrt6}=\dfrac12$, ולכן $\alpha=30^\circ$.`,
      full: [
        String.raw`וקטור הכיוון של הישר: $\vec u=(2,1,1)$. נורמל המישור: $\vec n=(1,-1,2)$.`,
        String.raw`$\vec u\cdot\vec n=2-1+2=3$, $|\vec u|=\sqrt{4+1+1}=\sqrt6$, $|\vec n|=\sqrt{1+1+4}=\sqrt6$.`,
        String.raw`$\sin\alpha=\dfrac{|\vec u\cdot\vec n|}{|\vec u|\,|\vec n|}=\dfrac{3}{6}=\dfrac12$.`,
        String.raw`$\alpha=30^\circ$. (מי שמשתמש בקוסינוס מקבל $60^\circ$: זו הזווית בין הישר לנורמל, לא בין הישר למישור.)`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'vlp-5',
  level: 2,
  topicId: T,
  subtopicIds: [LINE, ANG],
  intro: String.raw`נתונים הישרים (השרטוט סכמטי ואינו מעיד על המצב ההדדי):

$\ell_1:\ \underline{x}=(1,2,0)+t(1,-1,2)$, $\quad\ell_2:\ \underline{x}=(4,2,3)+s(1,2,-1)$.`,
  diagram: TWO_LINES_NEUTRAL,
  solutionDiagram: twoLinesCrossing(true, true),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו המצב ההדדי בין שני הישרים?`,
      hints: [
        String.raw`בדקו קודם אם וקטורי הכיוון פרופורציוניים. אם לא, הישרים נחתכים או מצטלבים.`,
        String.raw`השוו שיעורים: $1+t=4+s$, $2-t=2+2s$, $2t=3-s$. פתרו שתי משוואות ובדקו בשלישית.`,
      ],
      check: { kind: 'choice', options: ['מקבילים', 'נחתכים', 'מצטלבים', 'מתלכדים'], correct: 1 },
      short: String.raw`הכיוונים אינם פרופורציוניים, ולמערכת ההשוואה יש פתרון $t=2,\ s=-1$ שמקיים את שלוש המשוואות: הישרים נחתכים.`,
      full: [
        String.raw`$(1,-1,2)$ ו-$(1,2,-1)$ אינם פרופורציוניים ($\tfrac11\ne\tfrac{-1}{2}$), ולכן הישרים אינם מקבילים ואינם מתלכדים.`,
        String.raw`משווים שיעורים: (1) $1+t=4+s$, (2) $2-t=2+2s$, (3) $2t=3-s$.`,
        String.raw`מ-(2): $t=-2s$. הצבה ב-(1): $1-2s=4+s\ \Rightarrow\ s=-1$, $t=2$.`,
        String.raw`בדיקה ב-(3): $2\cdot 2=4$ ו-$3-(-1)=4$. מתקיים.`,
        String.raw`יש נקודה משותפת אחת, ולכן הישרים נחתכים.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הנקודה המשותפת לשני הישרים. הקלידו את שיעור ה-$z$ שלה.`,
      hints: [String.raw`הציבו את ערך הפרמטר שמצאתם באחד הישרים.`, String.raw`$t=2$ בישר $\ell_1$.`],
      check: { kind: 'numeric', answer: 4, verify: '0 + 2*lusolve([[1,-1],[-1,-2]],[4-1,2-2])[1,1]' },
      short: String.raw`$t=2$ ב-$\ell_1$: $P(3,0,4)$, כלומר $z=4$.`,
      full: [
        String.raw`מציבים $t=2$ ב-$\ell_1$: $(1+2,\ 2-2,\ 0+2\cdot 2)=(3,0,4)$.`,
        String.raw`בדיקה ב-$\ell_2$ עם $s=-1$: $(4-1,\ 2-2,\ 3+1)=(3,0,4)$.`,
        String.raw`נקודת החיתוך: $P(3,0,4)$, ושיעור ה-$z$ שלה הוא $4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הזווית בין שני הישרים (במעלות).`,
      hints: [String.raw`$\cos\alpha=\dfrac{|\vec u_1\cdot\vec u_2|}{|\vec u_1|\,|\vec u_2|}$ עם וקטורי הכיוון.`],
      check: { kind: 'numeric', answer: 60, tol: 0.05, verify: 'acos(abs(dot([1,-1,2],[1,2,-1]))/(norm([1,-1,2])*norm([1,2,-1])))*180/pi' },
      short: String.raw`$\cos\alpha=\dfrac{|-3|}{\sqrt6\cdot\sqrt6}=\dfrac12$, ולכן $\alpha=60^\circ$.`,
      full: [
        String.raw`$\vec u_1\cdot\vec u_2=1\cdot 1+(-1)\cdot 2+2\cdot(-1)=-3$.`,
        String.raw`$|\vec u_1|=|\vec u_2|=\sqrt{1+1+4}=\sqrt6$.`,
        String.raw`$\cos\alpha=\dfrac{|-3|}{6}=\dfrac12\ \Rightarrow\ \alpha=60^\circ$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'vlp-6',
  level: 2,
  topicId: T,
  subtopicIds: [LINE],
  intro: String.raw`נתונים הישרים ($k$ פרמטר):

$\ell_1:\ \underline{x}=(2,1,-1)+t(1,2,-3)$, $\quad\ell_2:\ \underline{x}=(4,5,k)+s(-2,-4,6)$.

בשרטוט הסכמטי מוצג הישר $\ell_1$ בלבד.`,
  diagram: {
    kind: 'geo',
    points: { E: [0.5, 1.2], G: [9.5, 4.8], A: [3, 2.2], U: [5.5, 3.2] },
    segments: [['E', 'G'], { from: 'A', to: 'U', accent: true }],
    hideNames: ['E', 'G', 'A', 'U'],
    dots: ['A'],
    labels: [{ at: 'G', text: 'ℓ₁', dx: 6, dy: -10 }, { at: 'A', text: '(2,1,−1)', dx: 0, dy: 18 }, { at: 'U', text: '(1,2,−3)', dx: -10, dy: -14 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מה אפשר לקבוע על שני הישרים, לכל ערך של $k$?`,
      hints: [String.raw`השוו את וקטורי הכיוון: האם אחד מהם הוא כפולה של האחר?`, String.raw`$(-2,-4,6)=-2\cdot(1,2,-3)$.`],
      check: { kind: 'choice', options: ['הישרים נחתכים בנקודה אחת', 'הישרים מצטלבים', 'הישרים מקבילים או מתלכדים', 'הישרים ניצבים זה לזה'], correct: 2 },
      short: String.raw`$(-2,-4,6)=-2(1,2,-3)$: הכיוונים פרופורציוניים, ולכן הישרים מקבילים או מתלכדים.`,
      full: [
        String.raw`$(-2,-4,6)=-2\cdot(1,2,-3)$, כלומר וקטורי הכיוון פרופורציוניים.`,
        String.raw`לשני ישרים בעלי אותו כיוון אין אפשרות להיחתך בנקודה אחת או להצטלב.`,
        String.raw`לכן הישרים מקבילים (אין נקודה משותפת) או מתלכדים (כל הנקודות משותפות). ההכרעה תלויה ב-$k$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את ערך $k$ שעבורו הישרים מתלכדים.`,
      hints: [
        String.raw`ישרים בעלי אותו כיוון מתלכדים אם נקודה אחת של האחד נמצאת על האחר.`,
        String.raw`דרשו שהנקודה $(4,5,k)$ תהיה על $\ell_1$: $2+t=4$, $1+2t=5$, $-1-3t=k$.`,
      ],
      check: { kind: 'numeric', answer: -7, verify: '-1 + ((4-2)/1)*(-3)' },
      short: String.raw`$(4,5,k)$ על $\ell_1$: $t=2$ (מתאים גם ב-$y$), ולכן $k=-1-3\cdot 2=-7$.`,
      full: [
        String.raw`דורשים שהנקודה $(4,5,k)$ של $\ell_2$ תהיה על $\ell_1$.`,
        String.raw`שיעור $x$: $2+t=4\ \Rightarrow\ t=2$. שיעור $y$: $1+2\cdot 2=5$, מתאים.`,
        String.raw`שיעור $z$: $k=-1-3\cdot 2=-7$.`,
        String.raw`עבור $k=-7$ לישרים אותו כיוון ונקודה משותפת, ולכן הם מתלכדים.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון $k=1$. מהו המצב ההדדי בין הישרים?`,
      hints: [String.raw`היעזרו בסעיף ב: רק עבור ערך אחד של $k$ הישרים מתלכדים.`],
      check: { kind: 'choice', options: ['מתלכדים', 'מקבילים (ואינם מתלכדים)', 'מצטלבים', 'נחתכים'], correct: 1 },
      short: String.raw`$k=1\ne -7$: הנקודה $(4,5,1)$ אינה על $\ell_1$, ולכן הישרים מקבילים.`,
      full: [
        String.raw`לפי סעיף א, הישרים מקבילים או מתלכדים.`,
        String.raw`לפי סעיף ב, הם מתלכדים רק כאשר $k=-7$.`,
        String.raw`עבור $k=1$ הנקודה $(4,5,1)$ של $\ell_2$ אינה על $\ell_1$ (על $\ell_1$, כאשר $x=4$ מתקבל $z=-7$). לכן הישרים מקבילים ואינם מתלכדים.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'vlp-7',
  level: 2,
  topicId: T,
  subtopicIds: [PLANE_ST, 'vec-dot-product'],
  intro: String.raw`המישור $\pi$ עובר דרך הנקודות $A(1,0,2)$, $B(3,1,2)$ ו-$C(1,2,-2)$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: { ...PLANE, A: [2.5, 0.8], B: [6.5, 1.2], C: [5, 2.4] },
    polygons: [PLANE_NAMES],
    hideNames: PLANE_NAMES,
    dots: ['A', 'B', 'C'],
    labels: [{ at: 'L', text: 'π', dx: -16, dy: -10 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מההצגות הבאות היא הצגה פרמטרית של המישור $\pi$?`,
      hints: [
        String.raw`הצגה פרמטרית של מישור: נקודה במישור ועוד צירוף של שני וקטורים שאינם מקבילים ומונחים במישור.`,
        String.raw`וקטורים במישור מתקבלים מהפרשי נקודות: $\overrightarrow{AB}$ ו-$\overrightarrow{AC}$, ולא מהנקודות $B$ ו-$C$ עצמן.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\underline{x}=(1,0,2)+t(3,1,2)+s(1,2,-2)$`,
          String.raw`$\underline{x}=(1,0,2)+t(2,1,0)+s(0,2,-4)$`,
          String.raw`$\underline{x}=(2,1,0)+t(1,0,2)+s(0,2,-4)$`,
          String.raw`$\underline{x}=(1,0,2)+t(2,1,0)+s(4,2,0)$`,
        ],
        correct: 1,
      },
      short: String.raw`$\overrightarrow{AB}=(2,1,0)$, $\overrightarrow{AC}=(0,2,-4)$, ולכן $\underline{x}=(1,0,2)+t(2,1,0)+s(0,2,-4)$.`,
      full: [
        String.raw`$\overrightarrow{AB}=(3-1,\ 1-0,\ 2-2)=(2,1,0)$.`,
        String.raw`$\overrightarrow{AC}=(1-1,\ 2-0,\ -2-2)=(0,2,-4)$.`,
        String.raw`שני הווקטורים אינם פרופורציוניים, ולכן הם פורשים את המישור: $\underline{x}=(1,0,2)+t(2,1,0)+s(0,2,-4)$.`,
        String.raw`הטעויות הנפוצות: שימוש בנקודות $B$, $C$ עצמן כווקטורי כיוון; החלפה בין הנקודה לווקטור; ושני וקטורי כיוון מקבילים (שנותנים ישר ולא מישור).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`משוואת המישור $\pi$ ניתנת לכתיבה בצורה $x+by+cz+d=0$. מצאו את המשוואה והקלידו את $d$.`,
      hints: [
        String.raw`מצאו נורמל $\vec n=(a,b,c)$ שמאונך גם ל-$\overrightarrow{AB}$ וגם ל-$\overrightarrow{AC}$.`,
        String.raw`$2a+b=0$ ו-$2b-4c=0$. בחרו $a=1$.`,
        String.raw`אחרי מציאת הנורמל, הציבו את $A$ כדי למצוא את $d$.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: '-dot(cross([2,1,0],[0,2,-4]),[1,0,2])/cross([2,1,0],[0,2,-4])[1]' },
      short: String.raw`$\vec n=(1,-2,-1)$, והצבת $A$ נותנת $x-2y-z+1=0$, כלומר $d=1$.`,
      full: [
        String.raw`נסמן $\vec n=(a,b,c)$. $\vec n\cdot\overrightarrow{AB}=2a+b=0\ \Rightarrow\ b=-2a$.`,
        String.raw`$\vec n\cdot\overrightarrow{AC}=2b-4c=0\ \Rightarrow\ c=\dfrac b2=-a$.`,
        String.raw`בוחרים $a=1$: $\vec n=(1,-2,-1)$, והמישור: $x-2y-z+d=0$.`,
        String.raw`הצבת $A(1,0,2)$: $1-0-2+d=0\ \Rightarrow\ d=1$.`,
        String.raw`$\pi:\ x-2y-z+1=0$. בדיקה: $B$: $3-2-2+1=0$; $C$: $1-4+2+1=0$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הנקודה $D(4,m,1)$ נמצאת במישור $\pi$. מצאו את $m$.`,
      hints: [String.raw`נקודה נמצאת במישור אם שיעוריה מקיימים את משוואת המישור.`],
      check: { kind: 'numeric', answer: 2, verify: '-dot(cross([2,1,0],[0,2,-4]),[4,0,1]-[1,0,2])/cross([2,1,0],[0,2,-4])[2]' },
      short: String.raw`הצבה ב-$x-2y-z+1=0$: $4-2m-1+1=0$, ולכן $m=2$.`,
      full: [
        String.raw`מציבים את $D(4,m,1)$ במשוואה $x-2y-z+1=0$.`,
        String.raw`$4-2m-1+1=0\ \Rightarrow\ 2m=4$.`,
        String.raw`$m=2$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'vlp-8',
  level: 2,
  topicId: T,
  subtopicIds: [PLANE_ST, LINE],
  intro: String.raw`נתונים המישור $\pi:\ x+2y+2z-9=0$ והישר $\ell:\ \underline{x}=(1,-2,3)+t(2,1,-1)$ (השרטוט סכמטי ואינו מעיד על המצב ההדדי).`,
  diagram: {
    kind: 'geo',
    points: { ...PLANE, E: [1.5, 3.8], G: [8, 5.4] },
    polygons: [PLANE_NAMES],
    segments: [['E', 'G']],
    hideNames: [...PLANE_NAMES, 'E', 'G'],
    labels: [{ at: 'L', text: 'π', dx: -16, dy: -10 }, { at: 'G', text: 'ℓ', dx: 6, dy: -10 }],
  },
  solutionDiagram: linePiercing(false, true),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו המצב ההדדי בין הישר $\ell$ למישור $\pi$?`,
      hints: [
        String.raw`חשבו את המכפלה הסקלרית של וקטור הכיוון של הישר בנורמל של המישור.`,
        String.raw`אם המכפלה שונה מאפס, הישר אינו מקביל למישור, ולכן חותך אותו בנקודה אחת.`,
      ],
      check: { kind: 'choice', options: ['הישר מקביל למישור', 'הישר מוכל במישור', 'הישר חותך את המישור בנקודה אחת'], correct: 2 },
      short: String.raw`$(2,1,-1)\cdot(1,2,2)=2\ne 0$, ולכן הישר חותך את המישור בנקודה אחת.`,
      full: [
        String.raw`וקטור הכיוון: $\vec u=(2,1,-1)$. הנורמל: $\vec n=(1,2,2)$.`,
        String.raw`$\vec u\cdot\vec n=2+2-2=2\ne 0$.`,
        String.raw`הישר אינו ניצב לנורמל, כלומר אינו מקביל למישור ואינו מוכל בו. לכן הוא חותך את המישור בנקודה אחת.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את נקודת החיתוך של $\ell$ עם $\pi$. הקלידו את שיעור ה-$x$ שלה.`,
      hints: [
        String.raw`נקודה כללית על הישר: $(1+2t,\ -2+t,\ 3-t)$. הציבו אותה במשוואת המישור.`,
        String.raw`$(1+2t)+2(-2+t)+2(3-t)-9=0$. פתרו עבור $t$ והציבו חזרה בישר.`,
      ],
      check: { kind: 'numeric', answer: 7, verify: '1 + 2*((9-dot([1,2,2],[1,-2,3]))/dot([1,2,2],[2,1,-1]))' },
      short: String.raw`הצבת הנקודה הכללית במישור נותנת $2t-6=0$, $t=3$, ולכן $P(7,1,0)$ ו-$x=7$.`,
      full: [
        String.raw`נקודה כללית על הישר: $(1+2t,\ -2+t,\ 3-t)$.`,
        String.raw`הצבה במישור: $(1+2t)+2(-2+t)+2(3-t)-9=0$.`,
        String.raw`$1+2t-4+2t+6-2t-9=0\ \Rightarrow\ 2t-6=0\ \Rightarrow\ t=3$.`,
        String.raw`$P=(1+6,\ -2+3,\ 3-3)=(7,1,0)$. בדיקה: $7+2+0-9=0$.`,
        String.raw`שיעור ה-$x$ של נקודת החיתוך הוא $7$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון הישר $m:\ \underline{x}=(3,0,1)+s(a,1,-2)$. מצאו את ערך $a$ שעבורו הישר $m$ מקביל למישור $\pi$ (ואינו חותך אותו).`,
      hints: [
        String.raw`ישר מקביל למישור כאשר וקטור הכיוון שלו ניצב לנורמל של המישור.`,
        String.raw`$(a,1,-2)\cdot(1,2,2)=0$. אחר כך ודאו שהנקודה $(3,0,1)$ אינה במישור.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: '-dot([1,2,2],[0,1,-2])/1' },
      short: String.raw`$a+2-4=0$, ולכן $a=2$. הנקודה $(3,0,1)$ אינה במישור ($3+2-9\ne 0$), ולכן הישר מקביל ולא מוכל.`,
      full: [
        String.raw`דורשים $(a,1,-2)\cdot(1,2,2)=0$: $a+2-4=0\ \Rightarrow\ a=2$.`,
        String.raw`עבור $a=2$ הישר מקביל למישור או מוכל בו. בודקים את הנקודה $(3,0,1)$: $3+0+2-9=-4\ne 0$.`,
        String.raw`הנקודה אינה במישור, ולכן הישר $m$ מקביל למישור ואין להם נקודה משותפת.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'vlp-9',
  level: 3,
  topicId: T,
  subtopicIds: [LINE, PLANE_ST, ANG],
  intro: String.raw`נתונים הישרים ($m$ פרמטר; השרטוט סכמטי ואינו מעיד על המצב ההדדי):

$\ell_1:\ \underline{x}=(1,0,2)+t(2,1,-1)$, $\quad\ell_2:\ \underline{x}=(3,4,m)+s(1,-1,2)$.`,
  diagram: TWO_LINES_NEUTRAL,
  solutionDiagram: twoLinesCrossing(true, true),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך $m$ שעבורו שני הישרים נחתכים.`,
      hints: [
        String.raw`השוו שיעורים. שתי המשוואות הראשונות אינן תלויות ב-$m$, ומהן אפשר למצוא את $t$ ואת $s$.`,
        String.raw`$1+2t=3+s$ ו-$t=4-s$. אחרי שמצאתם את $t$ ו-$s$, דרשו שגם שיעורי ה-$z$ יהיו שווים: $2-t=m+2s$.`,
      ],
      check: { kind: 'numeric', answer: -4, verify: '(2 - lusolve([[2,-1],[1,1]],[3-1,4-0])[1,1]) - 2*lusolve([[2,-1],[1,1]],[3-1,4-0])[2,1]' },
      short: String.raw`מ-$x$ ומ-$y$: $t=2$, $s=2$. בשיעור $z$: $2-2=m+4$, ולכן $m=-4$.`,
      full: [
        String.raw`משווים שיעורים: (1) $1+2t=3+s$, (2) $t=4-s$, (3) $2-t=m+2s$.`,
        String.raw`מציבים (2) ב-(1): $1+2(4-s)=3+s\ \Rightarrow\ 9-2s=3+s\ \Rightarrow\ s=2$, ואז $t=2$.`,
        String.raw`כדי שתהיה נקודה משותפת, גם (3) צריכה להתקיים: $2-2=m+2\cdot 2\ \Rightarrow\ m=-4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`עבור ה-$m$ שמצאתם, מצאו את נקודת החיתוך $P$ של הישרים. הקלידו את שיעור ה-$x$ שלה.`,
      hints: [String.raw`הציבו $t=2$ בישר $\ell_1$.`],
      check: { kind: 'numeric', answer: 5, verify: '1 + 2*lusolve([[2,-1],[1,1]],[3-1,4-0])[1,1]' },
      short: String.raw`$t=2$ ב-$\ell_1$: $P(5,2,0)$, כלומר $x=5$.`,
      full: [
        String.raw`מציבים $t=2$ ב-$\ell_1$: $(1+4,\ 0+2,\ 2-2)=(5,2,0)$.`,
        String.raw`בדיקה ב-$\ell_2$ עם $s=2$ ו-$m=-4$: $(3+2,\ 4-2,\ -4+4)=(5,2,0)$.`,
        String.raw`$P(5,2,0)$, ושיעור ה-$x$ הוא $5$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור אותו $m$, מהי משוואת המישור שמכיל את שני הישרים?`,
      hints: [
        String.raw`שני וקטורי הכיוון מונחים במישור, ולכן הנורמל מאונך לשניהם.`,
        String.raw`$\vec n=(a,b,c)$: $2a+b-c=0$ ו-$a-b+2c=0$. חברו את המשוואות.`,
        String.raw`אחרי מציאת הנורמל הציבו נקודה של אחד הישרים, למשל $(1,0,2)$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$x-5y-3z-5=0$`, String.raw`$2x+y-z=0$`, String.raw`$x-5y-3z+5=0$`, String.raw`$x+5y-3z+5=0$`],
        correct: 2,
      },
      short: String.raw`$\vec n=(1,-5,-3)$, והצבת $(1,0,2)$ נותנת $x-5y-3z+5=0$.`,
      full: [
        String.raw`נסמן $\vec n=(a,b,c)$. $\vec n\cdot(2,1,-1)=2a+b-c=0$, $\vec n\cdot(1,-1,2)=a-b+2c=0$.`,
        String.raw`חיבור המשוואות: $3a+c=0\ \Rightarrow\ c=-3a$. הצבה בראשונה: $2a+b+3a=0\ \Rightarrow\ b=-5a$.`,
        String.raw`בוחרים $a=1$: $\vec n=(1,-5,-3)$, והמישור: $x-5y-3z+d=0$.`,
        String.raw`הצבת $(1,0,2)$: $1-6+d=0\ \Rightarrow\ d=5$. המישור: $x-5y-3z+5=0$.`,
        String.raw`בדיקה בנקודה $(3,4,-4)$ של $\ell_2$: $3-20+12+5=0$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון $m=1$. מהו המצב ההדדי בין הישרים?`,
      hints: [String.raw`הישרים אינם מקבילים (הכיוונים אינם פרופורציוניים), ולפי סעיף א הם נחתכים רק עבור ערך אחד של $m$.`],
      check: { kind: 'choice', options: ['נחתכים', 'מקבילים', 'מצטלבים', 'מתלכדים'], correct: 2 },
      short: String.raw`הכיוונים אינם פרופורציוניים ו-$m=1\ne -4$, כלומר אין נקודה משותפת: הישרים מצטלבים.`,
      full: [
        String.raw`$(2,1,-1)$ ו-$(1,-1,2)$ אינם פרופורציוניים, ולכן הישרים אינם מקבילים ואינם מתלכדים.`,
        String.raw`לפי סעיף א, יש נקודה משותפת רק כאשר $m=-4$. עבור $m=1$ המשוואה השלישית אינה מתקיימת: $2-2\ne 1+4$.`,
        String.raw`ישרים שאינם מקבילים ואין להם נקודה משותפת הם ישרים מצטלבים.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את הזווית בין שני הישרים (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הזווית בין ישרים תלויה רק בווקטורי הכיוון, ולכן אינה תלויה ב-$m$.`, String.raw`$\cos\alpha=\dfrac{|\vec u_1\cdot\vec u_2|}{|\vec u_1|\,|\vec u_2|}$.`],
      check: { kind: 'numeric', answer: 80.4059317, tol: 0.05, verify: 'acos(abs(dot([2,1,-1],[1,-1,2]))/(norm([2,1,-1])*norm([1,-1,2])))*180/pi' },
      short: String.raw`$\cos\alpha=\dfrac{|-1|}{\sqrt6\cdot\sqrt6}=\dfrac16$, ולכן $\alpha\approx 80.41^\circ$.`,
      full: [
        String.raw`$\vec u_1\cdot\vec u_2=2\cdot 1+1\cdot(-1)+(-1)\cdot 2=-1$.`,
        String.raw`$|\vec u_1|=|\vec u_2|=\sqrt{4+1+1}=\sqrt6$.`,
        String.raw`$\cos\alpha=\dfrac{|-1|}{6}=\dfrac16$.`,
        String.raw`$\alpha\approx 80.41^\circ$. הזווית זהה לכל $m$, גם כשהישרים מצטלבים.`,
      ],
    },
  ],
};

const BOX_LABELS = ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"];

const e10: Exercise = {
  id: 'vlp-10',
  level: 3,
  topicId: T,
  subtopicIds: [LINE, PLANE_ST, ANG, 'vec-coordinate-system'],
  intro: String.raw`התיבה $ABCDA'B'C'D'$ מונחת במערכת צירים כך ש-$A(0,0,0)$, $B(4,0,0)$, $D(0,4,0)$ ו-$A'(0,0,3)$ (ראו שרטוט; מודגשים המשולש $BDC'$ והאלכסון $A'C$).`,
  diagram: {
    kind: 'solid',
    shape: 'box',
    size: [4, 4, 3],
    labels: BOX_LABELS,
    highlightSegments: [['B', 'D'], ['B', "C'"], ['D', "C'"], ["A'", 'C']],
    segmentLabels: [{ from: 'A', to: 'B', text: '4' }, { from: 'B', to: 'C', text: '4' }, { from: 'C', to: "C'", text: '3' }],
  },
  solutionDiagram: {
    kind: 'solid',
    shape: 'box',
    size: [4, 4, 3],
    labels: BOX_LABELS,
    highlightSegments: [['B', 'D'], ['B', "C'"], ['D', "C'"], ["A'", 'C'], ['A', "B'"]],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מההצגות הבאות היא הצגה פרמטרית של הישר $A'C$?`,
      hints: [String.raw`מצאו את שיעורי $C$, ואז את וקטור הכיוון $\overrightarrow{A'C}$.`, String.raw`$C(4,4,0)$, ולכן $\overrightarrow{A'C}=(4,4,-3)$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\underline{x}=(0,0,3)+t(4,4,0)$`,
          String.raw`$\underline{x}=(4,4,-3)+t(0,0,3)$`,
          String.raw`$\underline{x}=(0,0,3)+t(4,4,3)$`,
          String.raw`$\underline{x}=(0,0,3)+t(4,4,-3)$`,
        ],
        correct: 3,
      },
      short: String.raw`$C(4,4,0)$, $\overrightarrow{A'C}=(4,4,-3)$, ולכן $\underline{x}=(0,0,3)+t(4,4,-3)$.`,
      full: [
        String.raw`$C$ נמצאת בבסיס, מול $A$: $C(4,4,0)$.`,
        String.raw`$\overrightarrow{A'C}=(4-0,\ 4-0,\ 0-3)=(4,4,-3)$.`,
        String.raw`הישר עובר דרך $A'(0,0,3)$: $\underline{x}=(0,0,3)+t(4,4,-3)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הראו שמשוואת המישור $BDC'$ היא $3x+3y-4z-12=0$.`,
      hints: [String.raw`אפשר למצוא נורמל שמאונך ל-$\overrightarrow{BD}$ ול-$\overrightarrow{BC'}$, ואפשר פשוט להציב את שלוש הנקודות במשוואה.`, String.raw`$C'(4,4,3)$, $\overrightarrow{BD}=(-4,4,0)$, $\overrightarrow{BC'}=(0,4,3)$.`],
      check: { kind: 'self' },
      short: String.raw`$\vec n\perp(-4,4,0)$ ו-$\vec n\perp(0,4,3)$ נותנים $\vec n=(3,3,-4)$; הצבת $B$ נותנת $3x+3y-4z-12=0$.`,
      full: [
        String.raw`$C'(4,4,3)$. $\overrightarrow{BD}=(-4,4,0)$, $\overrightarrow{BC'}=(0,4,3)$. נסמן $\vec n=(a,b,c)$.`,
        String.raw`$\vec n\cdot\overrightarrow{BD}=-4a+4b=0\ \Rightarrow\ a=b$.`,
        String.raw`$\vec n\cdot\overrightarrow{BC'}=4b+3c=0\ \Rightarrow\ c=-\dfrac{4b}{3}$. בוחרים $b=3$: $\vec n=(3,3,-4)$.`,
        String.raw`המישור: $3x+3y-4z+d=0$. הצבת $B(4,0,0)$: $12+d=0$, $d=-12$. לכן $3x+3y-4z-12=0$.`,
        String.raw`בדיקה: $D$: $12-12=0$; $C'$: $12+12-12-12=0$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`האלכסון $A'C$ חותך את המישור $BDC'$ בנקודה $P$. מצאו את $P$ והקלידו את שיעור ה-$z$ שלה.`,
      hints: [String.raw`נקודה כללית על $A'C$: $(4t,\ 4t,\ 3-3t)$. הציבו במשוואת המישור.`, String.raw`$12t+12t-4(3-3t)-12=0$.`],
      check: { kind: 'numeric', answer: 1, verify: '3 + (-3)*((12-dot([3,3,-4],[0,0,3]))/dot([3,3,-4],[4,4,-3]))' },
      short: String.raw`$36t-24=0$, $t=\dfrac23$, ולכן $P\left(\dfrac83,\dfrac83,1\right)$ ו-$z=1$.`,
      full: [
        String.raw`נקודה כללית על $A'C$: $(4t,\ 4t,\ 3-3t)$.`,
        String.raw`הצבה במישור: $3\cdot 4t+3\cdot 4t-4(3-3t)-12=0$.`,
        String.raw`$12t+12t-12+12t-12=0\ \Rightarrow\ 36t=24\ \Rightarrow\ t=\dfrac23$.`,
        String.raw`$P=\left(\dfrac83,\ \dfrac83,\ 3-2\right)=\left(\dfrac83,\dfrac83,1\right)$, ושיעור ה-$z$ שלה הוא $1$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את הזווית בין האלכסון $A'C$ למישור $BDC'$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`זווית בין ישר למישור: $\sin\alpha=\dfrac{|\vec u\cdot\vec n|}{|\vec u|\,|\vec n|}$.`, String.raw`$\vec u=(4,4,-3)$, $\vec n=(3,3,-4)$.`],
      check: { kind: 'numeric', answer: 74.6244961, tol: 0.05, verify: 'asin(abs(dot([4,4,-3],[3,3,-4]))/(norm([4,4,-3])*norm([3,3,-4])))*180/pi' },
      short: String.raw`$\sin\alpha=\dfrac{36}{\sqrt{41}\cdot\sqrt{34}}\approx 0.9642$, ולכן $\alpha\approx 74.62^\circ$.`,
      full: [
        String.raw`$\vec u\cdot\vec n=4\cdot 3+4\cdot 3+(-3)\cdot(-4)=36$.`,
        String.raw`$|\vec u|=\sqrt{16+16+9}=\sqrt{41}$, $|\vec n|=\sqrt{9+9+16}=\sqrt{34}$.`,
        String.raw`$\sin\alpha=\dfrac{36}{\sqrt{41}\cdot\sqrt{34}}=\dfrac{36}{\sqrt{1394}}\approx 0.9642$.`,
        String.raw`$\alpha\approx 74.62^\circ$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מהו המצב ההדדי בין הישר $AB'$ למישור $BDC'$?`,
      hints: [String.raw`$B'(4,0,3)$, ולכן וקטור הכיוון של $AB'$ הוא $(4,0,3)$. הכפילו אותו סקלרית בנורמל.`, String.raw`אם המכפלה אפס, בדקו אם נקודה של הישר (למשל $A$) נמצאת במישור.`],
      check: { kind: 'choice', options: ['הישר חותך את המישור בנקודה אחת', 'הישר מקביל למישור ואינו מוכל בו', 'הישר מוכל במישור', 'הישר ניצב למישור'], correct: 1 },
      short: String.raw`$(4,0,3)\cdot(3,3,-4)=0$ והנקודה $A$ אינה במישור ($-12\ne 0$): הישר מקביל למישור.`,
      full: [
        String.raw`$B'(4,0,3)$, ולכן $\overrightarrow{AB'}=(4,0,3)$.`,
        String.raw`$\overrightarrow{AB'}\cdot\vec n=4\cdot 3+0\cdot 3+3\cdot(-4)=0$, כלומר הישר מקביל למישור או מוכל בו.`,
        String.raw`הצבת $A(0,0,0)$ במשוואת המישור: $-12\ne 0$. הנקודה אינה במישור.`,
        String.raw`לכן $AB'$ מקביל למישור $BDC'$ ואינו מוכל בו. (אפשר לראות זאת גם כך: $\overrightarrow{AB'}=\overrightarrow{DC'}$, ו-$DC'$ מונח במישור.)`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'vlp-11',
  level: 3,
  topicId: T,
  subtopicIds: [PLANE_ST, LINE, ANG],
  intro: String.raw`נתונים שני מישורים:

$\pi_1:\ x+2y-z-4=0$

$\pi_2:\ \underline{x}=(1,0,3)+t(1,1,0)+s(1,0,-2)$

בשרטוט הסכמטי מוצג המישור $\pi_2$ בלבד, עם הנקודה ושני הווקטורים שבהצגה הפרמטרית.`,
  diagram: {
    kind: 'geo',
    points: { ...PLANE, A: [3, 0.9], U: [5.8, 0.9], V: [4.4, 2.4] },
    polygons: [PLANE_NAMES],
    segments: [{ from: 'A', to: 'U', accent: true }, { from: 'A', to: 'V', accent: true }],
    hideNames: [...PLANE_NAMES, 'A', 'U', 'V'],
    dots: ['A'],
    labels: [{ at: 'L', text: 'π₂', dx: -16, dy: -10 }, { at: 'A', text: '(1,0,3)', dx: -30, dy: 4 }, { at: 'U', text: '(1,1,0)', dx: 26, dy: 4 }, { at: 'V', text: '(1,0,−2)', dx: 10, dy: -12 }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { K: [0, 0], L: [6, 0], N: [9, 3], R: [3, 3], U: [1.5, 1.5], V: [7.5, 1.5], W: [6.5, 4.8], Z: [0.5, 4.8] },
    polygons: [['K', 'L', 'N', 'R'], ['U', 'V', 'W', 'Z']],
    segments: [{ from: 'U', to: 'V', accent: true }],
    hideNames: ['K', 'L', 'N', 'R', 'U', 'V', 'W', 'Z'],
    labels: [{ at: 'L', text: 'π₁', dx: -14, dy: -10 }, { at: 'W', text: 'π₂', dx: -14, dy: 12 }, { at: 'V', text: 'ℓ', dx: 10, dy: 4 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המישור $\pi_2$?`,
      hints: [
        String.raw`מצאו נורמל $\vec n=(a,b,c)$ שמאונך לשני וקטורי הכיוון של המישור.`,
        String.raw`$a+b=0$ ו-$a-2c=0$. בחרו $c=1$.`,
        String.raw`הציבו את הנקודה $(1,0,3)$ כדי למצוא את המקדם החופשי.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$2x-2y+z-5=0$`, String.raw`$2x-2y+z+5=0$`, String.raw`$2x+2y+z-5=0$`, String.raw`$2x+y-2z+4=0$`],
        correct: 0,
      },
      short: String.raw`$\vec n=(2,-2,1)$, והצבת $(1,0,3)$ נותנת $2x-2y+z-5=0$.`,
      full: [
        String.raw`נסמן $\vec n=(a,b,c)$. $\vec n\cdot(1,1,0)=a+b=0\ \Rightarrow\ b=-a$.`,
        String.raw`$\vec n\cdot(1,0,-2)=a-2c=0\ \Rightarrow\ a=2c$.`,
        String.raw`בוחרים $c=1$: $\vec n=(2,-2,1)$, והמישור: $2x-2y+z+d=0$.`,
        String.raw`הצבת $(1,0,3)$: $2-0+3+d=0\ \Rightarrow\ d=-5$.`,
        String.raw`$\pi_2:\ 2x-2y+z-5=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו המצב ההדדי בין $\pi_1$ ל-$\pi_2$?`,
      hints: [String.raw`השוו את הנורמלים של שני המישורים: האם הם פרופורציוניים?`],
      check: { kind: 'choice', options: ['המישורים מקבילים', 'המישורים מתלכדים', 'המישורים נחתכים לאורך ישר'], correct: 2 },
      short: String.raw`$(1,2,-1)$ ו-$(2,-2,1)$ אינם פרופורציוניים, ולכן המישורים נחתכים לאורך ישר.`,
      full: [
        String.raw`$\vec n_1=(1,2,-1)$, $\vec n_2=(2,-2,1)$.`,
        String.raw`$\dfrac12\ne\dfrac{2}{-2}$, כלומר הנורמלים אינם פרופורציוניים.`,
        String.raw`מישורים שהנורמלים שלהם אינם מקבילים אינם מקבילים ואינם מתלכדים: הם נחתכים לאורך ישר.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הנקודה $E$ נמצאת על ישר החיתוך של שני המישורים, ושיעור ה-$y$ שלה הוא $2$. מצאו את $E$ והקלידו את שיעור ה-$z$ שלה.`,
      hints: [
        String.raw`נקודה על ישר החיתוך מקיימת את שתי משוואות המישורים. הציבו $y=2$ בשתיהן.`,
        String.raw`מתקבל: $x-z=0$ ו-$2x+z=9$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'lusolve([[1,-1],[2,1]],[4-2*2,5+2*2])[2,1]' },
      short: String.raw`עם $y=2$: $x-z=0$ ו-$2x+z=9$, ולכן $x=z=3$ ו-$E(3,2,3)$.`,
      full: [
        String.raw`מציבים $y=2$ ב-$\pi_1$: $x+4-z-4=0\ \Rightarrow\ x=z$.`,
        String.raw`מציבים $y=2$ ב-$\pi_2$: $2x-4+z-5=0\ \Rightarrow\ 2x+z=9$.`,
        String.raw`$2x+x=9\ \Rightarrow\ x=3$, $z=3$.`,
        String.raw`$E(3,2,3)$, ושיעור ה-$z$ שלה הוא $3$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הצגה פרמטרית של ישר החיתוך היא $\ell:\ \underline{x}=(3,0,-1)+t(0,1,p)$. מצאו את $p$.`,
      hints: [
        String.raw`וקטור הכיוון של ישר החיתוך מונח בשני המישורים, ולכן הוא ניצב לשני הנורמלים.`,
        String.raw`דרך אחרת: היעזרו בנקודה $E$ מסעיף ג ובנקודה $(3,0,-1)$, ששתיהן על הישר.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'cross([1,2,-1],[2,-2,1])[3]/cross([1,2,-1],[2,-2,1])[2]' },
      short: String.raw`$(0,1,p)\cdot(1,2,-1)=2-p=0$, ולכן $p=2$.`,
      full: [
        String.raw`וקטור הכיוון $(0,1,p)$ מונח ב-$\pi_1$, ולכן ניצב ל-$\vec n_1$: $(0,1,p)\cdot(1,2,-1)=2-p=0\ \Rightarrow\ p=2$.`,
        String.raw`בדיקה מול $\vec n_2$: $(0,1,2)\cdot(2,-2,1)=-2+2=0$.`,
        String.raw`דרך אחרת: $E(3,2,3)$ והנקודה $(3,0,-1)$ על הישר, והפרשן $(0,2,4)=2\cdot(0,1,2)$.`,
        String.raw`$\ell:\ \underline{x}=(3,0,-1)+t(0,1,2)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הישר $m$ עובר דרך ראשית הצירים וניצב למישור $\pi_1$. חשבו את הזווית בין $m$ למישור $\pi_2$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`ישר שניצב ל-$\pi_1$: וקטור הכיוון שלו הוא הנורמל של $\pi_1$.`,
        String.raw`$\sin\alpha=\dfrac{|\vec u\cdot\vec n_2|}{|\vec u|\,|\vec n_2|}$ עם $\vec u=(1,2,-1)$ ו-$\vec n_2=(2,-2,1)$.`,
      ],
      check: { kind: 'numeric', answer: 24.0948425, tol: 0.05, verify: 'asin(abs(dot([1,2,-1],[2,-2,1]))/(norm([1,2,-1])*norm([2,-2,1])))*180/pi' },
      short: String.raw`$\sin\alpha=\dfrac{|-3|}{\sqrt6\cdot 3}=\dfrac{1}{\sqrt6}$, ולכן $\alpha\approx 24.09^\circ$.`,
      full: [
        String.raw`$m$ ניצב ל-$\pi_1$, ולכן וקטור הכיוון שלו הוא $\vec u=\vec n_1=(1,2,-1)$.`,
        String.raw`$\vec u\cdot\vec n_2=2-4-1=-3$, $|\vec u|=\sqrt6$, $|\vec n_2|=\sqrt{4+4+1}=3$.`,
        String.raw`$\sin\alpha=\dfrac{|-3|}{3\sqrt6}=\dfrac{1}{\sqrt6}\approx 0.4082$.`,
        String.raw`$\alpha\approx 24.09^\circ$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'vlp-12',
  level: 3,
  topicId: T,
  subtopicIds: [LINE, PLANE_ST, ANG, 'vec-dot-product', 'vec-coordinate-system'],
  intro: String.raw`הפירמידה $SABCD$ מונחת במערכת צירים: בסיסה הוא הריבוע $ABCD$, $A(0,0,0)$, $B(6,0,0)$, $C(6,6,0)$, $D(0,6,0)$, וקדקודה $S(3,3,6)$ (ראו שרטוט; מודגשים המקצוע $SC$ והאלכסון $BD$).

המישור $\pi$ עובר דרך הנקודה $B$ וניצב לישר $SC$.`,
  diagram: { kind: 'solid', shape: 'pyramid', size: [4.243, 0, 6], baseSides: 4, labels: ['B', 'C', 'D', 'A', 'S'], highlightSegments: [['S', 'C'], ['B', 'D']], segmentLabels: [{ from: 'A', to: 'B', text: '6' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מההצגות הבאות היא הצגה פרמטרית של הישר $SC$?`,
      hints: [String.raw`וקטור הכיוון הוא $\overrightarrow{CS}$ או כל כפולה שלו.`, String.raw`$\overrightarrow{CS}=(-3,-3,6)=-3\cdot(1,1,-2)$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\underline{x}=(6,6,0)+t(1,1,-2)$`,
          String.raw`$\underline{x}=(6,6,0)+t(3,3,6)$`,
          String.raw`$\underline{x}=(3,3,6)+t(6,6,0)$`,
          String.raw`$\underline{x}=(3,3,6)+t(1,1,2)$`,
        ],
        correct: 0,
      },
      short: String.raw`$\overrightarrow{CS}=(-3,-3,6)\parallel(1,1,-2)$, ולכן $\underline{x}=(6,6,0)+t(1,1,-2)$.`,
      full: [
        String.raw`$\overrightarrow{CS}=(3-6,\ 3-6,\ 6-0)=(-3,-3,6)$.`,
        String.raw`מחלקים ב-$-3$: וקטור כיוון נוח הוא $(1,1,-2)$.`,
        String.raw`הישר עובר דרך $C(6,6,0)$: $\underline{x}=(6,6,0)+t(1,1,-2)$. (עבור $t=-3$ מתקבלת $S$.)`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`משוואת המישור $\pi$ ניתנת לכתיבה בצורה $x+y+cz+d=0$. מצאו את המשוואה והקלידו את $d$.`,
      hints: [String.raw`המישור ניצב ל-$SC$, ולכן וקטור הכיוון של $SC$ הוא נורמל למישור.`, String.raw`$x+y-2z+d=0$. הציבו את $B$.`],
      check: { kind: 'numeric', answer: -6, verify: '-dot([3,3,6]-[6,6,0],[6,0,0])/([3,3,6]-[6,6,0])[1]' },
      short: String.raw`$\vec n=(1,1,-2)$ והצבת $B(6,0,0)$: $6+d=0$, ולכן $d=-6$ ו-$\pi:\ x+y-2z-6=0$.`,
      full: [
        String.raw`$\pi\perp SC$, ולכן $\vec n=(1,1,-2)$: $x+y-2z+d=0$.`,
        String.raw`הצבת $B(6,0,0)$: $6+0-0+d=0\ \Rightarrow\ d=-6$.`,
        String.raw`$\pi:\ x+y-2z-6=0$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו המצב ההדדי בין הישר $BD$ למישור $\pi$?`,
      hints: [String.raw`$B$ נמצאת במישור. בדקו אם גם $D$ נמצאת בו.`, String.raw`ישר ששתי נקודות שלו נמצאות במישור מוכל כולו במישור.`],
      check: { kind: 'choice', options: ['הישר חותך את המישור רק בנקודה B', 'הישר מקביל למישור ואינו מוכל בו', 'הישר מוכל במישור'], correct: 2 },
      short: String.raw`$D(0,6,0)$: $0+6-0-6=0$. גם $B$ וגם $D$ במישור, ולכן $BD$ מוכל ב-$\pi$.`,
      full: [
        String.raw`$B$ במישור לפי הנתון.`,
        String.raw`הצבת $D(0,6,0)$: $0+6-2\cdot 0-6=0$. גם $D$ במישור.`,
        String.raw`ישר ששתי נקודות שלו במישור מוכל במישור. לכן $BD$ מוכל ב-$\pi$.`,
        String.raw`מסקנה: $BD\perp SC$, כי $SC$ ניצב לכל ישר במישור $\pi$. ואכן $(-6,6,0)\cdot(1,1,-2)=0$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`המישור $\pi$ חותך את המקצוע $SC$ בנקודה $P$. מצאו את $P$ והקלידו את שיעור ה-$z$ שלה.`,
      hints: [String.raw`נקודה כללית על $SC$: $(6+t,\ 6+t,\ -2t)$. הציבו במשוואת $\pi$.`, String.raw`$(6+t)+(6+t)+4t-6=0$.`],
      check: { kind: 'numeric', answer: 2, verify: '0 + (-2)*((6-dot([1,1,-2],[6,6,0]))/dot([1,1,-2],[1,1,-2]))' },
      short: String.raw`$6+6t=0$, $t=-1$, ולכן $P(5,5,2)$ ו-$z=2$.`,
      full: [
        String.raw`נקודה כללית על $SC$: $(6+t,\ 6+t,\ -2t)$.`,
        String.raw`הצבה ב-$\pi$: $(6+t)+(6+t)-2(-2t)-6=0\ \Rightarrow\ 6+6t=0\ \Rightarrow\ t=-1$.`,
        String.raw`$P=(5,5,2)$. הנקודה אכן על המקצוע $SC$: $t=-1$ נמצא בין $t=0$ (הנקודה $C$) ל-$t=-3$ (הנקודה $S$).`,
        String.raw`שיעור ה-$z$ של $P$ הוא $2$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את הזווית בין הישר $SB$ למישור $\pi$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$\overrightarrow{SB}=(3,-3,-6)$, כלומר כיוון $(1,-1,-2)$.`, String.raw`$\sin\alpha=\dfrac{|\vec u\cdot\vec n|}{|\vec u|\,|\vec n|}$ עם $\vec n=(1,1,-2)$.`],
      check: { kind: 'numeric', answer: 41.8103149, tol: 0.05, verify: 'asin(abs(dot([6,0,0]-[3,3,6],[1,1,-2]))/(norm([6,0,0]-[3,3,6])*norm([1,1,-2])))*180/pi' },
      short: String.raw`$\sin\alpha=\dfrac{|1-1+4|}{\sqrt6\cdot\sqrt6}=\dfrac23$, ולכן $\alpha\approx 41.81^\circ$.`,
      full: [
        String.raw`$\overrightarrow{SB}=(6-3,\ 0-3,\ 0-6)=(3,-3,-6)$, וקטור כיוון נוח: $\vec u=(1,-1,-2)$.`,
        String.raw`$\vec u\cdot\vec n=1\cdot 1+(-1)\cdot 1+(-2)\cdot(-2)=4$.`,
        String.raw`$|\vec u|=\sqrt{1+1+4}=\sqrt6$, $|\vec n|=\sqrt6$.`,
        String.raw`$\sin\alpha=\dfrac{4}{6}=\dfrac23\ \Rightarrow\ \alpha\approx 41.81^\circ$.`,
      ],
    },
  ],
};

export const vecLinesPlanes: ExerciseSet = {
  id: 'vec-lines-planes',
  questionnaire: '35582',
  title: 'ישרים ומישורים במרחב',
  topicIds: ['vectors'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
