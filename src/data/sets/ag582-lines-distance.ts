import type { Exercise, ExerciseSet, PlotDiagram } from './types';

/**
 * סט: ישרים, מרחקים וחלוקת קטע (שאלון 35582, שאלה 1 – גאומטריה אנליטית).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 */

const T = 'analytic-geometry';
const LINES = 'analytic-lines';
const DIST = 'analytic-distance-division';

type XY = [number, number];
type Fn = PlotDiagram['functions'][number];

/** A y-range that gives the same scale on both axes (the plot area is 284×206 px), so right angles look right. */
function win(x0: number, x1: number, y0: number): Pick<PlotDiagram, 'xRange' | 'yRange'> {
  return { xRange: [x0, x1], yRange: [y0, y0 + ((x1 - x0) * 206) / 284] };
}

/** The segment between two points (not vertical) as a plotted function. */
function seg(p: XY, q: XY, dashed = false): Fn {
  const m = (q[1] - p[1]) / (q[0] - p[0]);
  return { expr: `${m}*(x-(${p[0]}))+(${p[1]})`, domain: [Math.min(p[0], q[0]), Math.max(p[0], q[0])], dashed };
}

function pt(x: number, y: number, label?: string) {
  return { x, y, label };
}

const e1: Exercise = {
  id: 'agl-1',
  level: 1,
  topicId: T,
  subtopicIds: [LINES],
  intro: String.raw`נתונות הנקודות $A(-2,5)$ ו-$B(4,-7)$ (ראו שרטוט).`,
  diagram: { kind: 'plot', ...win(-10, 10, -8.5), functions: [], points: [pt(-2, 5, 'A(−2, 5)'), pt(4, -7, 'B(4, −7)')] },
  solutionDiagram: { kind: 'plot', ...win(-10, 10, -8.5), functions: [{ expr: '-2*x+1', domain: [-2.6, 4.6] }], points: [pt(-2, 5, 'A'), pt(4, -7, 'B'), pt(0, 1, '(0, 1)')] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת הישר $AB$?`,
      hints: [
        String.raw`שיפוע ישר דרך שתי נקודות: $m=\dfrac{y_2-y_1}{x_2-x_1}$.`,
        String.raw`אחרי שמצאתם את $m$, הציבו אחת הנקודות ב-$y-y_1=m(x-x_1)$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$y=2x+9$`, String.raw`$y=-\dfrac12x+4$`, String.raw`$y=-2x+1$`, String.raw`$y=-2x-1$`], correct: 2 },
      short: String.raw`$m=\dfrac{-7-5}{4-(-2)}=-2$, ולכן $y-5=-2(x+2)$, כלומר $y=-2x+1$.`,
      full: [
        String.raw`שיפוע הישר: $m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{-7-5}{4-(-2)}=\dfrac{-12}{6}=-2$.`,
        String.raw`משוואת ישר לפי שיפוע ונקודה ($A$): $y-5=-2\bigl(x-(-2)\bigr)$, כלומר $y-5=-2x-4$.`,
        String.raw`$y=-2x+1$.`,
        String.raw`בדיקה בנקודה $B$: $-2\cdot 4+1=-7$ – מתקיים.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'agl-2',
  level: 1,
  topicId: T,
  subtopicIds: [LINES],
  intro: String.raw`נתונים הישר $y=\dfrac34x+2$ והנקודה $P(6,-1)$ (ראו שרטוט). דרך $P$ מעבירים ישר המאונך לישר הנתון.`,
  diagram: { kind: 'plot', ...win(-6, 12, -3), functions: [{ expr: '0.75*x+2', domain: [-5.5, 9.5] }], points: [pt(6, -1, 'P(6, −1)')] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-6, 12, -3),
    functions: [{ expr: '0.75*x+2', domain: [-5.5, 9.5] }, { expr: '-4/3*x+7', domain: [-1.5, 7], dashed: true }],
    points: [pt(6, -1, 'P'), pt(0, 7, '(0, 7)')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת החיתוך של הישר המאונך עם ציר ה-$y$.`,
      hints: [
        String.raw`מכפלת השיפועים של שני ישרים מאונכים (שאינם מקבילים לצירים) היא $-1$.`,
        String.raw`שיפוע המאונך הוא $-\dfrac43$. כתבו את משוואתו דרך $P$ והציבו $x=0$.`,
      ],
      check: { kind: 'numeric', answer: 7, verify: '-1 + (-1/(3/4))*(0-6)' },
      short: String.raw`שיפוע המאונך $-\dfrac43$, משוואתו $y=-\dfrac43x+7$, ולכן החיתוך עם ציר ה-$y$ הוא ב-$y=7$.`,
      full: [
        String.raw`שיפוע הישר הנתון הוא $\dfrac34$. שיפוע המאונך לו: $m=-\dfrac{1}{3/4}=-\dfrac43$.`,
        String.raw`המאונך עובר דרך $P(6,-1)$: $y-(-1)=-\dfrac43(x-6)$, כלומר $y=-\dfrac43x+8-1=-\dfrac43x+7$.`,
        String.raw`מציבים $x=0$: $y=7$. נקודת החיתוך עם ציר ה-$y$ היא $(0,7)$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'agl-3',
  level: 1,
  topicId: T,
  subtopicIds: [LINES],
  intro: String.raw`נתונים הישר $5x-12y+7=0$ והנקודה $P(4,-1)$ (ראו שרטוט).`,
  diagram: { kind: 'plot', ...win(-5, 8, -4), functions: [{ expr: '(5*x+7)/12', domain: [-4.6, 7.6] }], points: [pt(4, -1, 'P(4, −1)')] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-5, 8, -4),
    functions: [{ expr: '(5*x+7)/12', domain: [-4.6, 7.6] }, seg([4, -1], [4 - 15 / 13, -1 + 36 / 13], true)],
    points: [pt(4, -1, 'P')],
    labels: [{ at: [4.2, 0.6], text: 'd = 3' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את מרחק הנקודה $P$ מהישר.`,
      hints: [
        String.raw`מרחק הנקודה $(x_0,y_0)$ מהישר $Ax+By+C=0$ הוא $d=\dfrac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.`,
        String.raw`כאן $A=5$, $B=-12$, $C=7$. שימו לב לסימן של $B$ בהצבה.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'abs(5*4-12*(-1)+7)/sqrt(5^2+12^2)' },
      short: String.raw`$d=\dfrac{|5\cdot 4-12\cdot(-1)+7|}{\sqrt{5^2+12^2}}=\dfrac{39}{13}=3$.`,
      full: [
        String.raw`הישר נתון בצורה $Ax+By+C=0$ עם $A=5$, $B=-12$, $C=7$.`,
        String.raw`מציבים בנוסחת המרחק: $d=\dfrac{|5\cdot 4+(-12)\cdot(-1)+7|}{\sqrt{5^2+(-12)^2}}=\dfrac{|20+12+7|}{\sqrt{169}}$.`,
        String.raw`$d=\dfrac{39}{13}=3$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'agl-4',
  level: 1,
  topicId: T,
  subtopicIds: [DIST],
  intro: String.raw`נתונות הנקודות $A(-4,1)$ ו-$B(11,11)$. הנקודה $P$ נמצאת על הקטע $AB$ ומחלקת אותו כך ש-$AP:PB=2:3$.`,
  diagram: { kind: 'plot', ...win(-6, 14, -2), functions: [seg([-4, 1], [11, 11])], points: [pt(-4, 1, 'A(−4, 1)'), pt(11, 11, 'B(11, 11)')] },
  solutionDiagram: { kind: 'plot', ...win(-6, 14, -2), functions: [seg([-4, 1], [11, 11])], points: [pt(-4, 1, 'A'), pt(11, 11, 'B'), pt(2, 5, 'P(2, 5)')] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם שיעורי הנקודה $P$?`,
      hints: [
        String.raw`נקודה המחלקת את הקטע שקצותיו $(x_1,y_1)$, $(x_2,y_2)$ ביחס $k:l$ (מהנקודה הראשונה): $x=\dfrac{l\,x_1+k\,x_2}{k+l}$, ובאותו אופן ל-$y$.`,
        String.raw`כאן $k=2$, $l=3$. אפשר גם לחשוב כך: $P$ נמצאת ב-$\dfrac25$ מהדרך מ-$A$ ל-$B$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$(5,7)$`, String.raw`$(2,5)$`, String.raw`$(3.5,6)$`, String.raw`$\left(6,7\tfrac23\right)$`], correct: 1 },
      short: String.raw`$x_P=\dfrac{3\cdot(-4)+2\cdot 11}{5}=2$, $y_P=\dfrac{3\cdot 1+2\cdot 11}{5}=5$, כלומר $P(2,5)$.`,
      full: [
        String.raw`$AP:PB=2:3$, ולכן בנוסחת חלוקת קטע $k=2$ (ליד $B$) ו-$l=3$ (ליד $A$).`,
        String.raw`$x_P=\dfrac{3\cdot(-4)+2\cdot 11}{2+3}=\dfrac{-12+22}{5}=2$.`,
        String.raw`$y_P=\dfrac{3\cdot 1+2\cdot 11}{2+3}=\dfrac{3+22}{5}=5$.`,
        String.raw`$P(2,5)$. בדיקה: $P$ קרובה יותר ל-$A$, כמצופה מהיחס $2:3$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'agl-5',
  level: 2,
  topicId: T,
  subtopicIds: [LINES],
  intro: String.raw`נתון הישר $\ell_1:\ 8x-15y+30=0$. הישר $\ell_2$ מקביל ל-$\ell_1$ ועובר דרך הנקודה $A(5,-2)$ (ראו שרטוט).`,
  diagram: { kind: 'plot', ...win(-6, 12, -6), functions: [{ expr: '(8*x+30)/15', domain: [-5.5, 11.5] }], points: [pt(5, -2, 'A(5, −2)')], labels: [{ at: [9.5, 6.3], text: 'ℓ₁' }] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-6, 12, -6),
    functions: [{ expr: '(8*x+30)/15', domain: [-5.5, 11.5] }, { expr: '(8*x-70)/15', domain: [-1.5, 11.5] }, seg([5, -2], [5 - 800 / 289, -2 + 1500 / 289], true)],
    points: [pt(5, -2, 'A'), pt(8.75, 0, '(8.75, 0)')],
    labels: [{ at: [9.5, 6.3], text: 'ℓ₁' }, { at: [10.8, -0.2], text: 'ℓ₂' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך של $\ell_2$ עם ציר ה-$x$.`,
      hints: [
        String.raw`לישרים מקבילים אותו שיפוע, ולכן אפשר לכתוב את $\ell_2$ בצורה $8x-15y+C=0$.`,
        String.raw`הציבו את $A(5,-2)$ כדי למצוא את $C$, ואחר כך הציבו $y=0$.`,
      ],
      check: { kind: 'numeric', answer: 8.75, verify: '(8*5-15*(-2))/8' },
      short: String.raw`$\ell_2:\ 8x-15y-70=0$; עבור $y=0$ מקבלים $x=\dfrac{70}{8}=8.75$.`,
      full: [
        String.raw`$\ell_2\parallel\ell_1$, ולכן משוואתו מהצורה $8x-15y+C=0$ (אותם מקדמים של $x$ ו-$y$).`,
        String.raw`מציבים $A(5,-2)$: $8\cdot 5-15\cdot(-2)+C=0\ \Rightarrow\ 70+C=0\ \Rightarrow\ C=-70$.`,
        String.raw`$\ell_2:\ 8x-15y-70=0$. מציבים $y=0$: $8x=70$, כלומר $x=8.75$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את המרחק בין הישרים $\ell_1$ ו-$\ell_2$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`המרחק בין שני ישרים מקבילים שווה למרחק של נקודה כלשהי על אחד מהם מהישר האחר.`,
        String.raw`הנקודה $A$ נמצאת על $\ell_2$. חשבו את מרחקה מ-$\ell_1$ בנוסחת מרחק נקודה מישר.`,
      ],
      check: { kind: 'numeric', answer: 5.882352941, tol: 0.006, verify: 'abs(8*5-15*(-2)+30)/sqrt(8^2+15^2)' },
      short: String.raw`מרחק $A$ מ-$\ell_1$: $\dfrac{|40+30+30|}{\sqrt{64+225}}=\dfrac{100}{17}\approx 5.88$.`,
      full: [
        String.raw`$A(5,-2)$ נמצאת על $\ell_2$, ולכן המרחק בין הישרים שווה למרחק $A$ מ-$\ell_1$.`,
        String.raw`$d=\dfrac{|8\cdot 5-15\cdot(-2)+30|}{\sqrt{8^2+15^2}}=\dfrac{|40+30+30|}{\sqrt{289}}=\dfrac{100}{17}$.`,
        String.raw`$d\approx 5.88$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'agl-6',
  level: 2,
  topicId: T,
  subtopicIds: [LINES, DIST],
  intro: String.raw`נתונים הישר $\ell:\ y=\dfrac12x+1$ והנקודה $P(1,9)$ (ראו שרטוט). מהנקודה $P$ מורידים אנך לישר $\ell$, והוא פוגש אותו בנקודה $H$.`,
  diagram: { kind: 'plot', ...win(-6, 10, -1), functions: [{ expr: '0.5*x+1', domain: [-3.5, 9.5], label: 'ℓ' }], points: [pt(1, 9, 'P(1, 9)')] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-6, 10, -1),
    functions: [{ expr: '0.5*x+1', domain: [-3.5, 9.5], label: 'ℓ' }, seg([1, 9], [4, 3], true)],
    points: [pt(1, 9, 'P'), pt(4, 3, 'H(4, 3)')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת האנך $PH$?`,
      hints: [String.raw`שיפוע האנך הוא ההופכי הנגדי של שיפוע $\ell$.`, String.raw`שיפוע האנך הוא $-2$. הציבו את $P$ ב-$y-y_1=m(x-x_1)$.`],
      check: { kind: 'choice', options: [String.raw`$y=-2x+11$`, String.raw`$y=2x+7$`, String.raw`$y=-\dfrac12x+9\dfrac12$`, String.raw`$y=\dfrac12x+8\dfrac12$`], correct: 0 },
      short: String.raw`שיפוע האנך $-2$, ולכן $y-9=-2(x-1)$, כלומר $y=-2x+11$.`,
      full: [
        String.raw`שיפוע $\ell$ הוא $\dfrac12$, ולכן שיפוע האנך לו הוא $-\dfrac{1}{1/2}=-2$.`,
        String.raw`האנך עובר דרך $P(1,9)$: $y-9=-2(x-1)$.`,
        String.raw`$y=-2x+11$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $H$.`,
      hints: [String.raw`$H$ היא נקודת החיתוך של האנך עם הישר $\ell$.`, String.raw`השוו: $\dfrac12x+1=-2x+11$.`],
      check: { kind: 'numeric', answer: 4, verify: '((9+2*1)-1)/(0.5+2)' },
      short: String.raw`$\dfrac12x+1=-2x+11\ \Rightarrow\ 2.5x=10\ \Rightarrow\ x=4$, כלומר $H(4,3)$.`,
      full: [
        String.raw`$H$ נמצאת גם על $\ell$ וגם על האנך, ולכן משווים את שתי המשוואות: $\dfrac12x+1=-2x+11$.`,
        String.raw`$2.5x=10\ \Rightarrow\ x=4$.`,
        String.raw`$y=\dfrac12\cdot 4+1=3$, ולכן $H(4,3)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את מרחק הנקודה $P$ מהישר $\ell$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`מרחק נקודה מישר הוא אורך האנך מהנקודה לישר, כלומר אורך הקטע $PH$.`,
        String.raw`$d=\sqrt{(x_P-x_H)^2+(y_P-y_H)^2}$. אפשר גם להשתמש בנוסחת מרחק נקודה מישר עבור $x-2y+2=0$.`,
      ],
      check: { kind: 'numeric', answer: 6.708203932, tol: 0.006, verify: 'abs(0.5*1-9+1)/sqrt(0.5^2+1)' },
      short: String.raw`$PH=\sqrt{(4-1)^2+(3-9)^2}=\sqrt{45}=3\sqrt5\approx 6.71$.`,
      full: [
        String.raw`המרחק של $P$ מ-$\ell$ הוא אורך האנך $PH$, כאשר $P(1,9)$ ו-$H(4,3)$.`,
        String.raw`$PH=\sqrt{(4-1)^2+(3-9)^2}=\sqrt{9+36}=\sqrt{45}=3\sqrt5\approx 6.71$.`,
        String.raw`בדיקה בנוסחה: $\ell$ בצורה כללית הוא $x-2y+2=0$, ולכן $d=\dfrac{|1-18+2|}{\sqrt{1+4}}=\dfrac{15}{\sqrt5}=3\sqrt5$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'agl-7',
  level: 2,
  topicId: T,
  subtopicIds: [DIST],
  intro: String.raw`נתונות הנקודות $A(-5,-4)$ ו-$P(4,8)$. הנקודה $P$ נמצאת על הקטע $AB$ ומחלקת אותו כך ש-$AP:PB=3:2$ (בשרטוט מוצג הישר שעליו נמצא הקטע).`,
  diagram: { kind: 'plot', ...win(-12, 20, -6), functions: [{ expr: '4/3*(x+5)-4', domain: [-5, 12.5] }], points: [pt(-5, -4, 'A(−5, −4)'), pt(4, 8, 'P(4, 8)')] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-12, 20, -6),
    functions: [seg([-5, -4], [10, 16])],
    points: [pt(-5, -4, 'A'), pt(4, 8, 'P'), pt(10, 16, 'B(10, 16)'), pt(2.5, 6, 'Q')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם שיעורי הנקודה $B$?`,
      hints: [
        String.raw`סמנו $B(x,y)$ והציבו בנוסחת חלוקת קטע: $x_P=\dfrac{2x_A+3x_B}{5}$, ובאותו אופן ל-$y$.`,
        String.raw`$4=\dfrac{2\cdot(-5)+3x}{5}$ ו-$8=\dfrac{2\cdot(-4)+3y}{5}$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$(17.5,26)$`, String.raw`$(13,20)$`, String.raw`$(8.5,14)$`, String.raw`$(10,16)$`], correct: 3 },
      short: String.raw`$4=\dfrac{-10+3x}{5}\Rightarrow x=10$, $8=\dfrac{-8+3y}{5}\Rightarrow y=16$, כלומר $B(10,16)$.`,
      full: [
        String.raw`נסמן $B(x,y)$. $P$ מחלקת את $AB$ ביחס $AP:PB=3:2$, ולכן $x_P=\dfrac{2x_A+3x_B}{3+2}$ ו-$y_P=\dfrac{2y_A+3y_B}{3+2}$.`,
        String.raw`$4=\dfrac{2\cdot(-5)+3x}{5}\ \Rightarrow\ 20=-10+3x\ \Rightarrow\ x=10$.`,
        String.raw`$8=\dfrac{2\cdot(-4)+3y}{5}\ \Rightarrow\ 40=-8+3y\ \Rightarrow\ y=16$.`,
        String.raw`$B(10,16)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הקטע $PB$.`,
      hints: [String.raw`חשבו את המרחק בין $P$ ל-$B$ בנוסחת המרחק בין שתי נקודות.`, String.raw`דרך אחרת: $AP=15$, ו-$PB=\dfrac23AP$.`],
      check: { kind: 'numeric', answer: 10, verify: 'sqrt((4+5)^2+(8+4)^2)*2/3' },
      short: String.raw`$PB=\sqrt{(10-4)^2+(16-8)^2}=\sqrt{100}=10$.`,
      full: [
        String.raw`$P(4,8)$, $B(10,16)$.`,
        String.raw`$PB=\sqrt{(10-4)^2+(16-8)^2}=\sqrt{36+64}=10$.`,
        String.raw`בדיקה: $AP=\sqrt{9^2+12^2}=15$, ואכן $AP:PB=15:10=3:2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`$Q$ היא אמצע הקטע $AB$. חשבו את אורך הקטע $PQ$.`,
      hints: [String.raw`אמצע קטע: $\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right)$.`, String.raw`$Q(2.5,6)$. חשבו את המרחק בינה לבין $P(4,8)$.`],
      check: { kind: 'numeric', answer: 2.5, verify: '(3/5-1/2)*sqrt((4+5)^2+(8+4)^2)*5/3' },
      short: String.raw`$Q(2.5,6)$, ולכן $PQ=\sqrt{1.5^2+2^2}=2.5$.`,
      full: [
        String.raw`$Q=\left(\dfrac{-5+10}{2},\dfrac{-4+16}{2}\right)=(2.5,6)$.`,
        String.raw`$PQ=\sqrt{(4-2.5)^2+(8-6)^2}=\sqrt{2.25+4}=\sqrt{6.25}=2.5$.`,
        String.raw`בדיקה: $AB=25$, $AQ=12.5$ ו-$AP=15$, ולכן $PQ=15-12.5=2.5$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'agl-8',
  level: 2,
  topicId: T,
  subtopicIds: [LINES],
  intro: String.raw`נתונים שני ישרים, $k$ פרמטר: $\ell_1:\ y=kx-5$ ו-$\ell_2:\ y=\dfrac{k-5}{4}x+12$. הישר $\ell_1$ עובר דרך $(0,-5)$ והישר $\ell_2$ עובר דרך $(0,12)$ לכל ערך של $k$ (ראו שרטוט).`,
  diagram: { kind: 'plot', ...win(-14, 14, -6.5), functions: [], points: [pt(0, -5, '(0, −5)'), pt(0, 12, '(0, 12)')] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-14, 14, -6.5),
    functions: [{ expr: '4*x-5', domain: [-0.3, 4.6] }, { expr: '-x/4+12', domain: [-10, 13] }],
    points: [pt(0, -5), pt(0, 12), pt(4, 11, '(4, 11)')],
    labels: [{ at: [-7, 11.5], text: 'k = 4' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`עבור איזה ערך של $k$ הישרים מקבילים?`,
      hints: [String.raw`ישרים מקבילים כאשר השיפועים שלהם שווים (ונקודות החיתוך עם ציר ה-$y$ שונות).`, String.raw`פתרו: $k=\dfrac{k-5}{4}$.`],
      check: { kind: 'numeric', answer: -1.666666667, verify: 'root("x-(x-5)/4", -5, 5)' },
      short: String.raw`$k=\dfrac{k-5}{4}\ \Rightarrow\ 4k=k-5\ \Rightarrow\ k=-\dfrac53$.`,
      full: [
        String.raw`שיפוע $\ell_1$ הוא $k$, ושיפוע $\ell_2$ הוא $\dfrac{k-5}{4}$.`,
        String.raw`תנאי ההקבלה: $k=\dfrac{k-5}{4}\ \Rightarrow\ 4k=k-5\ \Rightarrow\ 3k=-5\ \Rightarrow\ k=-\dfrac53$.`,
        String.raw`הישרים אינם מתלכדים, כי הם חותכים את ציר ה-$y$ בנקודות שונות ($-5$ ו-$12$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`יש שני ערכים של $k$ שעבורם הישרים מאונכים זה לזה. מצאו את הגדול שבהם.`,
      hints: [String.raw`תנאי הניצבות: מכפלת השיפועים שווה ל-$-1$.`, String.raw`$k\cdot\dfrac{k-5}{4}=-1$. הכפילו ב-$4$ ופתרו משוואה ריבועית.`],
      check: { kind: 'numeric', answer: 4, verify: '(5+sqrt(5^2-4*4))/2' },
      short: String.raw`$k(k-5)=-4\ \Rightarrow\ k^2-5k+4=0\ \Rightarrow\ k=1$ או $k=4$. הגדול: $k=4$.`,
      full: [
        String.raw`תנאי הניצבות: $k\cdot\dfrac{k-5}{4}=-1$.`,
        String.raw`$k(k-5)=-4\ \Rightarrow\ k^2-5k+4=0\ \Rightarrow\ (k-1)(k-4)=0$.`,
        String.raw`$k=1$ או $k=4$. הערך הגדול הוא $k=4$ (בדיקה: השיפועים $4$ ו-$-\dfrac14$, ומכפלתם $-1$).`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור הערך של $k$ שמצאתם בסעיף ב, מצאו את שיעור ה-$x$ של נקודת החיתוך של הישרים.`,
      hints: [String.raw`הציבו $k=4$ בשתי המשוואות והשוו ביניהן.`, String.raw`$4x-5=-\dfrac14x+12$.`],
      check: { kind: 'numeric', answer: 4, verify: '(12+5)/(4-(4-5)/4)' },
      short: String.raw`$4x-5=-\dfrac14x+12\ \Rightarrow\ \dfrac{17}{4}x=17\ \Rightarrow\ x=4$ (הנקודה $(4,11)$).`,
      full: [
        String.raw`עבור $k=4$: $\ell_1:\ y=4x-5$ ו-$\ell_2:\ y=-\dfrac14x+12$.`,
        String.raw`משווים: $4x-5=-\dfrac14x+12\ \Rightarrow\ \dfrac{17}{4}x=17\ \Rightarrow\ x=4$.`,
        String.raw`$y=4\cdot 4-5=11$. נקודת החיתוך היא $(4,11)$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'agl-9',
  level: 3,
  topicId: T,
  subtopicIds: [LINES, DIST],
  intro: String.raw`קודקודי המשולש $ABC$ הם $A(2,9)$, $B(-3,-1)$ ו-$C(9,3)$ (ראו שרטוט). $AD$ הוא הגובה לצלע $BC$ ($D$ על $BC$).`,
  diagram: {
    kind: 'plot',
    ...win(-6, 12, -2.5),
    functions: [seg([-3, -1], [9, 3]), seg([-3, -1], [2, 9]), seg([2, 9], [9, 3])],
    points: [pt(2, 9, 'A(2, 9)'), pt(-3, -1, 'B(−3, −1)'), pt(9, 3, 'C(9, 3)')],
  },
  solutionDiagram: {
    kind: 'plot',
    ...win(-6, 12, -2.5),
    functions: [seg([-3, -1], [9, 3]), seg([-3, -1], [2, 9]), seg([2, 9], [9, 3]), seg([2, 9], [4.5, 1.5], true)],
    points: [pt(2, 9, 'A'), pt(-3, -1, 'B'), pt(9, 3, 'C'), pt(4.5, 1.5, 'D(4.5, 1.5)')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת הישר $BC$?`,
      hints: [String.raw`חשבו את השיפוע לפי $B$ ו-$C$, והציבו אחת מהן.`, String.raw`$m_{BC}=\dfrac{3-(-1)}{9-(-3)}=\dfrac13$.`],
      check: { kind: 'choice', options: [String.raw`$y=3x+8$`, String.raw`$y=\dfrac13x$`, String.raw`$y=\dfrac13x+1$`, String.raw`$y=-\dfrac13x-2$`], correct: 1 },
      short: String.raw`$m_{BC}=\dfrac{4}{12}=\dfrac13$, ולכן $y+1=\dfrac13(x+3)$, כלומר $y=\dfrac13x$.`,
      full: [
        String.raw`$m_{BC}=\dfrac{3-(-1)}{9-(-3)}=\dfrac{4}{12}=\dfrac13$.`,
        String.raw`דרך $B(-3,-1)$: $y+1=\dfrac13(x+3)\ \Rightarrow\ y=\dfrac13x$.`,
        String.raw`בצורה כללית: $x-3y=0$. בדיקה ב-$C$: $9-3\cdot 3=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $D$.`,
      hints: [
        String.raw`הגובה $AD$ מאונך ל-$BC$ ועובר דרך $A$. מצאו את משוואתו.`,
        String.raw`שיפוע הגובה $-3$, ומשוואתו $y=-3x+15$. $D$ היא נקודת החיתוך שלו עם $BC$.`,
      ],
      check: { kind: 'numeric', answer: 4.5, verify: '(9+3*2)/(3+1/3)' },
      short: String.raw`הגובה: $y=-3x+15$. $\dfrac13x=-3x+15\ \Rightarrow\ x=4.5$, כלומר $D(4.5,1.5)$.`,
      full: [
        String.raw`$AD\perp BC$, ולכן $m_{AD}=-\dfrac{1}{1/3}=-3$.`,
        String.raw`משוואת $AD$ דרך $A(2,9)$: $y-9=-3(x-2)\ \Rightarrow\ y=-3x+15$.`,
        String.raw`חיתוך עם $BC$: $\dfrac13x=-3x+15\ \Rightarrow\ \dfrac{10}{3}x=15\ \Rightarrow\ x=4.5$.`,
        String.raw`$y=\dfrac13\cdot 4.5=1.5$, ולכן $D(4.5,1.5)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הגובה $AD$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`אורך הגובה הוא מרחק הנקודה $A$ מהישר $BC$.`, String.raw`השתמשו בנוסחת מרחק נקודה מישר עבור $x-3y=0$, או במרחק בין $A$ ל-$D$.`],
      check: { kind: 'numeric', answer: 7.90569415, tol: 0.006, verify: 'abs(2-3*9)/sqrt(1^2+3^2)' },
      short: String.raw`$AD=\dfrac{|2-3\cdot 9|}{\sqrt{1+9}}=\dfrac{25}{\sqrt{10}}\approx 7.91$.`,
      full: [
        String.raw`$BC:\ x-3y=0$, ו-$A(2,9)$.`,
        String.raw`$AD=\dfrac{|2-3\cdot 9|}{\sqrt{1^2+3^2}}=\dfrac{25}{\sqrt{10}}\approx 7.91$.`,
        String.raw`בדיקה לפי מרחק בין נקודות: $AD=\sqrt{(4.5-2)^2+(1.5-9)^2}=\sqrt{6.25+56.25}=\sqrt{62.5}\approx 7.91$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המשולש $ABC$.`,
      hints: [String.raw`$S=\dfrac12\cdot BC\cdot AD$.`, String.raw`$BC=\sqrt{12^2+4^2}=\sqrt{160}=4\sqrt{10}$.`],
      check: { kind: 'numeric', answer: 50, verify: 'abs(2*(-1-3)+(-3)*(3-9)+9*(9-(-1)))/2' },
      short: String.raw`$BC=4\sqrt{10}$, $AD=\dfrac{25}{\sqrt{10}}$, ולכן $S=\dfrac12\cdot 4\sqrt{10}\cdot\dfrac{25}{\sqrt{10}}=50$.`,
      full: [
        String.raw`$BC=\sqrt{(9+3)^2+(3+1)^2}=\sqrt{144+16}=\sqrt{160}=4\sqrt{10}$.`,
        String.raw`הגובה לצלע $BC$ הוא $AD=\dfrac{25}{\sqrt{10}}$ (סעיף ג).`,
        String.raw`$S_{ABC}=\dfrac12\cdot BC\cdot AD=\dfrac12\cdot 4\sqrt{10}\cdot\dfrac{25}{\sqrt{10}}=50$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הנקודה $D$ מחלקת את הצלע $BC$. חשבו את היחס $\dfrac{BD}{DC}$.`,
      hints: [
        String.raw`שלוש הנקודות על ישר אחד, ולכן יחס האורכים שווה ליחס הפרשי שיעורי ה-$x$.`,
        String.raw`$\dfrac{BD}{DC}=\dfrac{x_D-x_B}{x_C-x_D}$.`,
      ],
      check: { kind: 'numeric', answer: 1.666666667, verify: '((9+3*2)/(3+1/3)+3)/(9-(9+3*2)/(3+1/3))' },
      short: String.raw`$\dfrac{BD}{DC}=\dfrac{4.5-(-3)}{9-4.5}=\dfrac{7.5}{4.5}=\dfrac53$.`,
      full: [
        String.raw`$B$, $D$, $C$ על ישר אחד ו-$D$ בין $B$ ל-$C$, ולכן $\dfrac{BD}{DC}=\dfrac{x_D-x_B}{x_C-x_D}$.`,
        String.raw`$\dfrac{BD}{DC}=\dfrac{4.5-(-3)}{9-4.5}=\dfrac{7.5}{4.5}=\dfrac53$.`,
        String.raw`כלומר $D$ מחלקת את $BC$ ביחס $BD:DC=5:3$. בדיקה בנוסחת חלוקת קטע: $x=\dfrac{3\cdot(-3)+5\cdot 9}{8}=4.5$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'agl-10',
  level: 3,
  topicId: T,
  subtopicIds: [LINES, DIST],
  intro: String.raw`במשולש $ABC$ נתונים הקודקודים $A(-2,1)$ ו-$B(6,5)$. הקודקוד $C$ נמצא ברביע הראשון, על הישר $y=3x-3$ (בשרטוט מוצגים הצלע $AB$ וקטע מהישר). שטח המשולש $ABC$ הוא $20$.`,
  diagram: {
    kind: 'plot',
    ...win(-7, 11, -2.5),
    functions: [seg([-2, 1], [6, 5]), { expr: '3*x-3', domain: [0.2, 4.5], dashed: true }],
    points: [pt(-2, 1, 'A(−2, 1)'), pt(6, 5, 'B(6, 5)')],
    labels: [{ at: [6.2, 10], text: 'y = 3x − 3' }],
  },
  solutionDiagram: {
    kind: 'plot',
    ...win(-7, 11, -2.5),
    functions: [seg([-2, 1], [6, 5]), seg([-2, 1], [4, 9]), seg([4, 9], [6, 5]), seg([-0.6, 6.7], [5.4, 9.7], true)],
    points: [pt(-2, 1, 'A'), pt(6, 5, 'B'), pt(4, 9, 'C(4, 9)'), pt(0, 7, 'E')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת הישר $AB$?`,
      hints: [String.raw`$m_{AB}=\dfrac{5-1}{6-(-2)}$.`, String.raw`$y-1=\dfrac12(x+2)$. הכפילו ב-$2$ והעבירו אגפים.`],
      check: { kind: 'choice', options: [String.raw`$x-2y+4=0$`, String.raw`$2x-y+5=0$`, String.raw`$x+2y=0$`, String.raw`$x-2y-4=0$`], correct: 0 },
      short: String.raw`$m=\dfrac48=\dfrac12$, $y-1=\dfrac12(x+2)$, כלומר $x-2y+4=0$.`,
      full: [
        String.raw`$m_{AB}=\dfrac{5-1}{6-(-2)}=\dfrac48=\dfrac12$.`,
        String.raw`$y-1=\dfrac12(x+2)\ \Rightarrow\ 2y-2=x+2\ \Rightarrow\ x-2y+4=0$.`,
        String.raw`בדיקה ב-$B$: $6-10+4=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הגובה לצלע $AB$ במשולש $ABC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$S=\dfrac12\cdot AB\cdot h$. חשבו את $AB$.`, String.raw`$AB=\sqrt{8^2+4^2}=4\sqrt5$, ולכן $20=\dfrac12\cdot 4\sqrt5\cdot h$.`],
      check: { kind: 'numeric', answer: 4.472135955, tol: 0.006, verify: '2*20/sqrt((6+2)^2+(5-1)^2)' },
      short: String.raw`$AB=4\sqrt5$, ולכן $h=\dfrac{2\cdot 20}{4\sqrt5}=2\sqrt5\approx 4.47$.`,
      full: [
        String.raw`$AB=\sqrt{(6+2)^2+(5-1)^2}=\sqrt{64+16}=\sqrt{80}=4\sqrt5$.`,
        String.raw`$S=\dfrac12\cdot AB\cdot h\ \Rightarrow\ 20=\dfrac12\cdot 4\sqrt5\cdot h$.`,
        String.raw`$h=\dfrac{40}{4\sqrt5}=\dfrac{10}{\sqrt5}=2\sqrt5\approx 4.47$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הקודקוד $C$.`,
      hints: [
        String.raw`$C$ על הישר $y=3x-3$, ולכן אפשר לסמן $C(t,3t-3)$.`,
        String.raw`מרחק $C$ מהישר $AB$ שווה לגובה: $\dfrac{|t-2(3t-3)+4|}{\sqrt5}=2\sqrt5$.`,
        String.raw`מקבלים $|10-5t|=10$. בדקו איזה מהפתרונות נותן נקודה ברביע הראשון.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: 'root("abs(x-2*(3*x-3)+4)/sqrt(5)-2*20/sqrt(80)", 2, 10)' },
      short: String.raw`$C(t,3t-3)$: $\dfrac{|10-5t|}{\sqrt5}=2\sqrt5\Rightarrow t=0$ או $t=4$. ברביע הראשון: $C(4,9)$.`,
      full: [
        String.raw`נסמן $C(t,3t-3)$. מרחק $C$ מהישר $AB:\ x-2y+4=0$ הוא הגובה לצלע $AB$, כלומר $2\sqrt5$.`,
        String.raw`$\dfrac{|t-2(3t-3)+4|}{\sqrt{1+4}}=2\sqrt5\ \Rightarrow\ |10-5t|=10$.`,
        String.raw`$10-5t=10\Rightarrow t=0$, או $10-5t=-10\Rightarrow t=4$.`,
        String.raw`עבור $t=0$ מקבלים $(0,-3)$, שאינה ברביע הראשון. עבור $t=4$ מקבלים $C(4,9)$ – ברביע הראשון.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`דרך $C$ מעבירים ישר המקביל ל-$AB$. הוא חותך את ציר ה-$y$ בנקודה $E$. מצאו את שיעור ה-$y$ של $E$.`,
      hints: [String.raw`לישר המקביל אותו שיפוע כמו ל-$AB$: $\dfrac12$.`, String.raw`$y-9=\dfrac12(x-4)$. הציבו $x=0$.`],
      check: { kind: 'numeric', answer: 7, verify: '(3*4-3) - (5-1)/(6+2)*4' },
      short: String.raw`$y-9=\dfrac12(x-4)\ \Rightarrow\ y=\dfrac12x+7$, ולכן $E(0,7)$.`,
      full: [
        String.raw`שיפוע הישר המקביל ל-$AB$ הוא $\dfrac12$.`,
        String.raw`דרך $C(4,9)$: $y-9=\dfrac12(x-4)\ \Rightarrow\ y=\dfrac12x+7$.`,
        String.raw`עבור $x=0$: $y=7$, כלומר $E(0,7)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הסבירו, בלי לחשב שטח, מדוע שטח המשולש $ABE$ שווה לשטח המשולש $ABC$.`,
      hints: [String.raw`לשני המשולשים צלע משותפת. מה אפשר לומר על הגבהים אליה?`, String.raw`$E$ ו-$C$ נמצאות על ישר המקביל ל-$AB$.`],
      check: { kind: 'self' },
      short: String.raw`$CE\parallel AB$, ולכן ל-$C$ ול-$E$ אותו מרחק מ-$AB$: אותו בסיס ואותו גובה, ולכן אותו שטח.`,
      full: [
        String.raw`לשני המשולשים הצלע $AB$ משותפת, ונבחר בה כבסיס.`,
        String.raw`הנקודות $C$ ו-$E$ נמצאות על ישר המקביל ל-$AB$. המרחק בין ישרים מקבילים קבוע, ולכן מרחק $E$ מ-$AB$ שווה למרחק $C$ מ-$AB$.`,
        String.raw`לכן הגבהים לבסיס $AB$ שווים, ו-$S_{ABE}=\dfrac12\cdot AB\cdot h=S_{ABC}=20$.`,
        String.raw`בדיקה: מרחק $E(0,7)$ מהישר $x-2y+4=0$ הוא $\dfrac{|0-14+4|}{\sqrt5}=\dfrac{10}{\sqrt5}=2\sqrt5$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'agl-11',
  level: 3,
  topicId: T,
  subtopicIds: [LINES, DIST],
  intro: String.raw`$ABCD$ מקבילית. נתונים הקודקודים $A(1,2)$ ו-$B(7,4)$, והאלכסונים $AC$ ו-$BD$ נפגשים בנקודה $M(5,6)$ (ראו שרטוט).`,
  diagram: {
    kind: 'plot',
    ...win(-3, 14, -1),
    functions: [seg([1, 2], [7, 4])],
    points: [pt(1, 2, 'A(1, 2)'), pt(7, 4, 'B(7, 4)'), pt(5, 6, 'M(5, 6)')],
  },
  solutionDiagram: {
    kind: 'plot',
    ...win(-3, 14, -1),
    functions: [seg([1, 2], [7, 4]), seg([7, 4], [9, 10]), seg([3, 8], [9, 10]), seg([1, 2], [3, 8]), seg([1, 2], [9, 10], true), seg([3, 8], [7, 4], true)],
    points: [pt(1, 2, 'A'), pt(7, 4, 'B'), pt(9, 10, 'C(9, 10)'), pt(3, 8, 'D(3, 8)'), pt(5, 6, 'M'), pt(3, 4, 'P')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם שיעורי הקודקודים $C$ ו-$D$?`,
      hints: [String.raw`האלכסונים במקבילית חוצים זה את זה.`, String.raw`$M$ היא אמצע $AC$ וגם אמצע $BD$: $x_M=\dfrac{x_A+x_C}{2}$ וכן הלאה.`],
      check: { kind: 'choice', options: [String.raw`$C(3,8),\ D(9,10)$`, String.raw`$C(4,4),\ D(-2,2)$`, String.raw`$C(9,10),\ D(3,8)$`, String.raw`$C(3,4),\ D(6,5)$`], correct: 2 },
      short: String.raw`$M$ אמצע האלכסונים: $C=(2\cdot 5-1,\,2\cdot 6-2)=(9,10)$, $D=(2\cdot 5-7,\,2\cdot 6-4)=(3,8)$.`,
      full: [
        String.raw`במקבילית האלכסונים חוצים זה את זה, ולכן $M$ היא אמצע $AC$ ואמצע $BD$.`,
        String.raw`$5=\dfrac{1+x_C}{2}\Rightarrow x_C=9$, $6=\dfrac{2+y_C}{2}\Rightarrow y_C=10$. כלומר $C(9,10)$.`,
        String.raw`$5=\dfrac{7+x_D}{2}\Rightarrow x_D=3$, $6=\dfrac{4+y_D}{2}\Rightarrow y_D=8$. כלומר $D(3,8)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו שהמקבילית $ABCD$ היא מעוין.`,
      hints: [String.raw`מקבילית שאלכסוניה מאונכים זה לזה היא מעוין. אפשר גם להראות ששתי צלעות סמוכות שוות.`, String.raw`חשבו את השיפועים של $AC$ ושל $BD$ ובדקו את מכפלתם.`],
      check: { kind: 'self' },
      short: String.raw`$m_{AC}=1$, $m_{BD}=-1$, מכפלתם $-1$: האלכסונים מאונכים, ולכן המקבילית היא מעוין.`,
      full: [
        String.raw`$m_{AC}=\dfrac{10-2}{9-1}=1$ ו-$m_{BD}=\dfrac{8-4}{3-7}=-1$.`,
        String.raw`$m_{AC}\cdot m_{BD}=-1$, ולכן $AC\perp BD$.`,
        String.raw`מקבילית שאלכסוניה מאונכים זה לזה היא מעוין.`,
        String.raw`דרך נוספת: $AB=\sqrt{6^2+2^2}=\sqrt{40}$ ו-$AD=\sqrt{2^2+6^2}=\sqrt{40}$ – צלעות סמוכות שוות.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המעוין.`,
      hints: [String.raw`שטח מעוין שווה למחצית מכפלת האלכסונים.`, String.raw`$AC=\sqrt{8^2+8^2}$ ו-$BD=\sqrt{4^2+4^2}$.`],
      check: { kind: 'numeric', answer: 32, verify: 'abs((7-1)*(2*6-4-2)-(4-2)*(2*5-7-1))' },
      short: String.raw`$AC=8\sqrt2$, $BD=4\sqrt2$, ולכן $S=\dfrac12\cdot 8\sqrt2\cdot 4\sqrt2=32$.`,
      full: [
        String.raw`$AC=\sqrt{(9-1)^2+(10-2)^2}=\sqrt{128}=8\sqrt2$.`,
        String.raw`$BD=\sqrt{(3-7)^2+(8-4)^2}=\sqrt{32}=4\sqrt2$.`,
        String.raw`$S=\dfrac12\cdot AC\cdot BD=\dfrac12\cdot 8\sqrt2\cdot 4\sqrt2=32$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את המרחק בין הצלעות המקבילות $AB$ ו-$DC$ (גובה המעוין). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`זהו מרחק הנקודה $D$ (או $C$) מהישר $AB$.`, String.raw`משוואת $AB$: $x-3y+5=0$. דרך אחרת: שטח המעוין שווה לצלע כפול הגובה.`],
      check: { kind: 'numeric', answer: 5.059644256, tol: 0.006, verify: 'abs((2*5-7)-3*(2*6-4)+5)/sqrt(1^2+3^2)' },
      short: String.raw`$AB:\ x-3y+5=0$; מרחק $D(3,8)$ ממנו: $\dfrac{|3-24+5|}{\sqrt{10}}=\dfrac{16}{\sqrt{10}}\approx 5.06$.`,
      full: [
        String.raw`$m_{AB}=\dfrac{4-2}{7-1}=\dfrac13$, ולכן $y-2=\dfrac13(x-1)$, כלומר $AB:\ x-3y+5=0$.`,
        String.raw`המרחק בין $AB$ ל-$DC$ שווה למרחק $D(3,8)$ מהישר $AB$: $d=\dfrac{|3-3\cdot 8+5|}{\sqrt{1+9}}=\dfrac{16}{\sqrt{10}}\approx 5.06$.`,
        String.raw`בדיקה: $S=AB\cdot d=\sqrt{40}\cdot\dfrac{16}{\sqrt{10}}=2\cdot 16=32$, כמו בסעיף ג.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הנקודה $P$ נמצאת על האלכסון $AC$ ומחלקת אותו כך ש-$AP:PC=1:3$. חשבו את מרחק $P$ מהישר $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו את $P$ בנוסחת חלוקת קטע ביחס $1:3$.`, String.raw`$P(3,4)$. הציבו בנוסחת מרחק נקודה מהישר $x-3y+5=0$.`],
      check: { kind: 'numeric', answer: 1.264911064, tol: 0.006, verify: 'abs((1+(2*5-1-1)/4)-3*(2+(2*6-2-2)/4)+5)/sqrt(10)' },
      short: String.raw`$P=\left(\dfrac{3\cdot 1+9}{4},\dfrac{3\cdot 2+10}{4}\right)=(3,4)$, והמרחק $\dfrac{|3-12+5|}{\sqrt{10}}=\dfrac{4}{\sqrt{10}}\approx 1.26$.`,
      full: [
        String.raw`$x_P=\dfrac{3\cdot 1+1\cdot 9}{4}=3$, $y_P=\dfrac{3\cdot 2+1\cdot 10}{4}=4$, כלומר $P(3,4)$.`,
        String.raw`מרחק $P$ מהישר $AB:\ x-3y+5=0$: $d=\dfrac{|3-3\cdot 4+5|}{\sqrt{10}}=\dfrac{4}{\sqrt{10}}\approx 1.26$.`,
        String.raw`הערה: זהו רבע ממרחק $C$ מ-$AB$ ($\dfrac{16}{\sqrt{10}}$), כי $AP=\dfrac14AC$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'agl-12',
  level: 3,
  topicId: T,
  subtopicIds: [LINES, DIST],
  intro: String.raw`המשולש $ABC$ ישר זווית, $\angle ABC=90^\circ$. נתונים הקודקודים $A(-4,3)$ ו-$B(2,-1)$, והקודקוד $C$ נמצא על הישר $x+y=16$ (בשרטוט מוצגים הניצב $AB$ וקטע מהישר).`,
  diagram: {
    kind: 'plot',
    ...win(-7, 13, -2),
    functions: [seg([-4, 3], [2, -1]), { expr: '16-x', domain: [4.5, 12.5], dashed: true }],
    points: [pt(-4, 3, 'A(−4, 3)'), pt(2, -1, 'B(2, −1)')],
    labels: [{ at: [10.3, 8.2], text: 'x + y = 16' }],
  },
  solutionDiagram: {
    kind: 'plot',
    ...win(-7, 13, -2),
    functions: [seg([-4, 3], [2, -1]), seg([2, -1], [8, 8]), seg([-4, 3], [8, 8]), seg([-4, 3], [2, 12], true), seg([2, 12], [8, 8], true), seg([2, -1], [-4 + 48 / 13, 3 + 20 / 13], true)],
    points: [pt(-4, 3, 'A'), pt(2, -1, 'B'), pt(8, 8, 'C(8, 8)'), pt(2, 12, 'D(2, 12)'), pt(-4 + 48 / 13, 3 + 20 / 13, 'E')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת הישר $BC$?`,
      hints: [String.raw`$\angle ABC=90^\circ$, ולכן $BC\perp AB$.`, String.raw`$m_{AB}=-\dfrac23$, ולכן $m_{BC}=\dfrac32$. הציבו את $B$.`],
      check: { kind: 'choice', options: [String.raw`$y=-\dfrac23x+\dfrac13$`, String.raw`$y=-\dfrac32x+2$`, String.raw`$y=\dfrac23x-\dfrac73$`, String.raw`$y=\dfrac32x-4$`], correct: 3 },
      short: String.raw`$m_{AB}=-\dfrac23\Rightarrow m_{BC}=\dfrac32$, ולכן $y+1=\dfrac32(x-2)$, כלומר $y=\dfrac32x-4$.`,
      full: [
        String.raw`$m_{AB}=\dfrac{-1-3}{2-(-4)}=-\dfrac46=-\dfrac23$.`,
        String.raw`$BC\perp AB$, ולכן $m_{BC}=\dfrac32$.`,
        String.raw`דרך $B(2,-1)$: $y+1=\dfrac32(x-2)\ \Rightarrow\ y=\dfrac32x-4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הקודקוד $C$.`,
      hints: [String.raw`$C$ היא נקודת החיתוך של הישר $BC$ עם הישר $x+y=16$.`, String.raw`הציבו $y=\dfrac32x-4$ במשוואה $x+y=16$.`],
      check: { kind: 'numeric', answer: 8, verify: 'root("x + (3/2*(x-2)-1) - 16", 0, 20)' },
      short: String.raw`$x+\dfrac32x-4=16\ \Rightarrow\ 2.5x=20\ \Rightarrow\ x=8$, כלומר $C(8,8)$.`,
      full: [
        String.raw`$C$ על $BC$ ועל הישר $x+y=16$. מציבים $y=\dfrac32x-4$: $x+\dfrac32x-4=16$.`,
        String.raw`$2.5x=20\ \Rightarrow\ x=8$, ו-$y=16-8=8$.`,
        String.raw`$C(8,8)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`$BE$ הוא הגובה ליתר $AC$. חשבו את אורך $BE$.`,
      hints: [String.raw`אורך הגובה הוא מרחק $B$ מהישר $AC$. מצאו את משוואת $AC$ בצורה כללית.`, String.raw`$m_{AC}=\dfrac{5}{12}$, והישר הוא $5x-12y+56=0$.`],
      check: { kind: 'numeric', answer: 6, verify: 'abs(5*2-12*(-1)+56)/sqrt(5^2+12^2)' },
      short: String.raw`$AC:\ 5x-12y+56=0$, ולכן $BE=\dfrac{|10+12+56|}{13}=\dfrac{78}{13}=6$.`,
      full: [
        String.raw`$m_{AC}=\dfrac{8-3}{8-(-4)}=\dfrac{5}{12}$. דרך $A$: $y-3=\dfrac{5}{12}(x+4)\ \Rightarrow\ 12y-36=5x+20\ \Rightarrow\ 5x-12y+56=0$.`,
        String.raw`$BE$ הוא מרחק $B(2,-1)$ מהישר $AC$: $BE=\dfrac{|5\cdot 2-12\cdot(-1)+56|}{\sqrt{25+144}}=\dfrac{78}{13}=6$.`,
        String.raw`בדיקה דרך השטח: $AB=\sqrt{52}$, $BC=\sqrt{117}$, $AC=13$; $\dfrac12\cdot\sqrt{52}\cdot\sqrt{117}=39=\dfrac12\cdot 13\cdot 6$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הנקודה $E$ מחלקת את היתר $AC$. חשבו את היחס $\dfrac{AE}{EC}$.`,
      hints: [String.raw`המשולשים $ABE$ ו-$CBE$ ישרי זווית ב-$E$. השתמשו במשפט פיתגורס בכל אחד מהם.`, String.raw`$AE=\sqrt{AB^2-BE^2}$ ו-$EC=\sqrt{BC^2-BE^2}$.`],
      check: { kind: 'numeric', answer: 0.444444444, verify: 'sqrt((2+4)^2+(-1-3)^2-(abs(5*2-12*(-1)+56)/13)^2)/sqrt((8-2)^2+(8+1)^2-(abs(5*2-12*(-1)+56)/13)^2)' },
      short: String.raw`$AE=\sqrt{52-36}=4$, $EC=\sqrt{117-36}=9$, ולכן $\dfrac{AE}{EC}=\dfrac49$.`,
      full: [
        String.raw`$AB^2=6^2+4^2=52$ ו-$BC^2=6^2+9^2=117$.`,
        String.raw`במשולש ישר הזווית $ABE$: $AE=\sqrt{AB^2-BE^2}=\sqrt{52-36}=4$.`,
        String.raw`במשולש ישר הזווית $CBE$: $EC=\sqrt{BC^2-BE^2}=\sqrt{117-36}=9$.`,
        String.raw`$\dfrac{AE}{EC}=\dfrac49$ (בדיקה: $AE+EC=13=AC$).`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`$D$ היא נקודה כך שהמרובע $ABCD$ הוא מלבן. מהם שיעורי $D$?`,
      hints: [String.raw`במלבן האלכסונים $AC$ ו-$BD$ חוצים זה את זה.`, String.raw`מצאו את אמצע $AC$; הוא גם אמצע $BD$.`],
      check: { kind: 'choice', options: [String.raw`$(14,4)$`, String.raw`$(2,12)$`, String.raw`$(4,11)$`, String.raw`$(-10,-6)$`], correct: 1 },
      short: String.raw`אמצע $AC$ הוא $(2,5.5)$, והוא אמצע $BD$: $D=(2\cdot 2-2,\,2\cdot 5.5+1)=(2,12)$.`,
      full: [
        String.raw`אמצע האלכסון $AC$: $\left(\dfrac{-4+8}{2},\dfrac{3+8}{2}\right)=(2,5.5)$.`,
        String.raw`במלבן האלכסונים חוצים זה את זה, ולכן זו גם אמצע $BD$: $2=\dfrac{2+x_D}{2}\Rightarrow x_D=2$, $5.5=\dfrac{-1+y_D}{2}\Rightarrow y_D=12$.`,
        String.raw`$D(2,12)$. בדיקה: $m_{AD}=\dfrac{12-3}{2+4}=\dfrac32=m_{BC}$, ולכן $AD\parallel BC$.`,
      ],
    },
  ],
};

export const ag582LinesDistance: ExerciseSet = {
  id: 'ag582-lines-distance',
  questionnaire: '35582',
  title: 'ישרים, מרחקים וחלוקת קטע',
  topicIds: ['analytic-geometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
