import type { Exercise, ExerciseSet, GeoDiagram, Pt } from './types';

/**
 * סט: וקטורים – סט מסכם (שאלון 35582, שאלה 2 – וקטורים וגופים במרחב).
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * השרטוטים הם היטל מקביל של הגוף (קו מקווקו = מקצוע נסתר או קו עזר).
 */

const T = 'vectors';
const OPS = 'vec-operations';
const DOT = 'vec-dot-product';
const SYS = 'vec-coordinate-system';
const LINE = 'vec-line';
const PLANE = 'vec-plane';
const PD = 'vec-point-distance';
const DIST = 'vec-distances';
const ANGL = 'vec-angles-line';
const ANGP = 'vec-planes-angle';
const THM = 'vec-theorems';

type P3 = [number, number, number];
type GeoRest = Omit<GeoDiagram, 'kind' | 'points'>;
type Segments = NonNullable<GeoDiagram['segments']>;

const r3 = (value: number) => Number(value.toFixed(3));
/** Oblique projection, the same one the `solid` diagrams use. */
const project = (p: P3): Pt => [r3(p[0] + 0.45 * p[1]), r3(p[2] + 0.3 * p[1])];
/** A geo diagram from points in space. */
function space(points: Record<string, P3>, rest: GeoRest): GeoDiagram {
  const flat: Record<string, Pt> = {};
  for (const name of Object.keys(points)) flat[name] = project(points[name]);
  return { kind: 'geo', points: flat, ...rest };
}

/** A box with A at the origin: AB = a (x), AD = b (y), AA' = c (z). */
function box(a: number, b: number, c: number): Record<string, P3> {
  return { A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0], "A'": [0, 0, c], "B'": [a, 0, c], "C'": [a, b, c], "D'": [0, b, c] };
}
/** Edges of that box; the edges through D are hidden. */
const BOX_EDGES: Segments = [
  ['A', 'B'],
  ['B', 'C'],
  ['A', "A'"],
  ['B', "B'"],
  ['C', "C'"],
  ["A'", "B'"],
  ["B'", "C'"],
  ["C'", "D'"],
  ["D'", "A'"],
  { from: 'A', to: 'D', dashed: true },
  { from: 'D', to: 'C', dashed: true },
  { from: 'D', to: "D'", dashed: true },
];

/* ---------- 1 ---------- */

const BOX1: Record<string, P3> = { ...box(4, 3, 2), M: [2, 3, 2] };

const e1: Exercise = {
  id: 'vbx-1',
  level: 1,
  topicId: T,
  subtopicIds: [OPS, DOT],
  intro: String.raw`נתונה תיבה $ABCDA'B'C'D'$. נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AD}=\underline{v}$, $\overrightarrow{AA'}=\underline{w}$, ונתון $|\underline{u}|=4$, $|\underline{v}|=3$, $|\underline{w}|=2$. הנקודה $M$ היא אמצע המקצוע $C'D'$ (ראו שרטוט).`,
  diagram: space(BOX1, {
    segments: [...BOX_EDGES, { from: 'A', to: 'M', dashed: true, accent: true }, { from: 'A', to: 'C', dashed: true, accent: true }],
    dots: ['M'],
    labels: [{ at: [2, 0], text: 'u', dy: 14 }, { at: project([0, 1.5, 0]), text: 'v', dx: -10, dy: -4 }, { at: [0, 1], text: 'w', dx: -12 }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את המכפלה הסקלרית $\overrightarrow{AM}\cdot\overrightarrow{AC}$.`,
      hints: [
        String.raw`הביעו את $\overrightarrow{AM}$ ואת $\overrightarrow{AC}$ בעזרת $\underline{u},\underline{v},\underline{w}$.`,
        String.raw`בתיבה שלושת הווקטורים מאונכים זה לזה, ולכן $\underline{u}\cdot\underline{v}=\underline{u}\cdot\underline{w}=\underline{v}\cdot\underline{w}=0$.`,
        String.raw`$\overrightarrow{AM}=\tfrac12\underline{u}+\underline{v}+\underline{w}$, $\overrightarrow{AC}=\underline{u}+\underline{v}$. פתחו סוגריים.`,
      ],
      check: { kind: 'numeric', answer: 17, verify: 'dot([4/2,3,2],[4,3,0])' },
      short: String.raw`$\left(\tfrac12\underline{u}+\underline{v}+\underline{w}\right)\cdot(\underline{u}+\underline{v})=\tfrac12|\underline{u}|^2+|\underline{v}|^2=8+9=17$.`,
      full: [
        String.raw`$\overrightarrow{AM}=\overrightarrow{AD}+\overrightarrow{DD'}+\overrightarrow{D'M}=\underline{v}+\underline{w}+\tfrac12\underline{u}$ (כי $\overrightarrow{D'C'}=\underline{u}$ ו-$M$ אמצע $C'D'$).`,
        String.raw`$\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}=\underline{u}+\underline{v}$.`,
        String.raw`בתיבה המקצועות היוצאים מקדקוד אחד מאונכים זה לזה, ולכן כל המכפלות המעורבות מתאפסות.`,
        String.raw`$\overrightarrow{AM}\cdot\overrightarrow{AC}=\tfrac12\underline{u}\cdot\underline{u}+\underline{v}\cdot\underline{v}=\tfrac12\cdot 16+9=17$.`,
      ],
    },
  ],
};

/* ---------- 2 ---------- */

const PYR2: Record<string, P3> = { A: [0, 0, 0], B: [6, 0, 0], C: [6, 8, 0], D: [0, 8, 0], S: [3, 4, 5] };
const PYR2_EDGES: Segments = [
  ['A', 'B'],
  ['B', 'C'],
  ['S', 'A'],
  ['S', 'B'],
  ['S', 'C'],
  { from: 'A', to: 'D', dashed: true },
  { from: 'D', to: 'C', dashed: true },
  { from: 'S', to: 'D', dashed: true },
];

const e2: Exercise = {
  id: 'vbx-2',
  level: 1,
  topicId: T,
  subtopicIds: [ANGL, SYS],
  intro: String.raw`הפירמידה $SABCD$ מונחת במערכת צירים: בסיסה הוא המלבן $ABCD$, $A(0,0,0)$, $B(6,0,0)$, $C(6,8,0)$, $D(0,8,0)$, וקדקודה $S(3,4,5)$ (ראו שרטוט).`,
  diagram: space(PYR2, { segments: PYR2_EDGES }),
  solutionDiagram: space(
    { ...PYR2, O: [3, 4, 0] },
    {
      segments: [...PYR2_EDGES, { from: 'S', to: 'O', dashed: true, label: '5' }, { from: 'A', to: 'O', dashed: true, label: '5' }],
      angles: [{ at: 'O', from: 'S', to: 'A', right: true }, { at: 'A', from: 'O', to: 'S', label: '45°' }],
      dots: ['O'],
    },
  ),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית בין הישר $SA$ למישור הבסיס $ABCD$ (במעלות).`,
      hints: [
        String.raw`מישור הבסיס הוא $z=0$, והנורמל שלו $(0,0,1)$.`,
        String.raw`זווית בין ישר למישור: $\sin\alpha=\dfrac{|\vec d\cdot\vec n|}{|\vec d|\,|\vec n|}$, כאשר $\vec d=\overrightarrow{AS}$.`,
      ],
      check: { kind: 'numeric', answer: 45, tol: 0.05, verify: 'asin(abs(dot([3-0,4-0,5-0],[0,0,1]))/norm([3,4,5]))*180/pi' },
      short: String.raw`$\overrightarrow{AS}=(3,4,5)$, $\vec n=(0,0,1)$: $\sin\alpha=\dfrac{5}{\sqrt{50}}=\dfrac{1}{\sqrt2}$, ולכן $\alpha=45^\circ$.`,
      full: [
        String.raw`וקטור הכיוון של הישר: $\overrightarrow{AS}=(3,4,5)$, $|\overrightarrow{AS}|=\sqrt{9+16+25}=\sqrt{50}$.`,
        String.raw`מישור הבסיס הוא $z=0$, ולכן הנורמל שלו $\vec n=(0,0,1)$.`,
        String.raw`$\sin\alpha=\dfrac{|\overrightarrow{AS}\cdot\vec n|}{|\overrightarrow{AS}|\,|\vec n|}=\dfrac{5}{\sqrt{50}}=\dfrac{1}{\sqrt2}$.`,
        String.raw`$\alpha=45^\circ$. (בדיקה גאומטרית: היטל $S$ על הבסיס הוא $O(3,4,0)$, $AO=5=SO$, והמשולש $SOA$ ישר זווית ושווה שוקיים.)`,
      ],
    },
  ],
};

/* ---------- 3 ---------- */

const e3: Exercise = {
  id: 'vbx-3',
  level: 1,
  topicId: T,
  subtopicIds: [DOT, SYS],
  intro: String.raw`התיבה $ABCDA'B'C'D'$ מונחת במערכת צירים כך ש-$A(0,0,0)$, $B(6,0,0)$, $D(0,3,0)$ ו-$A'(0,0,9)$. הנקודה $E$ נמצאת על המקצוע $CC'$, ו-$CE=k$ (ראו שרטוט סכמטי; מיקום $E$ בשרטוט אינו מדויק).`,
  diagram: space(
    { ...box(6, 3, 9), E: [6, 3, 5.2] },
    { segments: [...BOX_EDGES, { from: 'A', to: 'E', dashed: true, accent: true }, { from: 'B', to: "D'", dashed: true, accent: true }], dots: ['E'] },
  ),
  solutionDiagram: space(
    { ...box(6, 3, 9), E: [6, 3, 3] },
    {
      segments: [...BOX_EDGES, { from: 'A', to: 'E', dashed: true, accent: true }, { from: 'B', to: "D'", dashed: true, accent: true }, { from: 'C', to: 'E', label: '3' }],
      dots: ['E'],
    },
  ),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $k$ שעבורו הישר $AE$ מאונך לישר $BD'$.`,
      hints: [
        String.raw`כתבו את שיעורי $E$ בעזרת $k$: הנקודה נמצאת מעל $C(6,3,0)$ בגובה $k$.`,
        String.raw`שני ישרים מאונכים כאשר המכפלה הסקלרית של וקטורי הכיוון שלהם היא אפס: $\overrightarrow{AE}\cdot\overrightarrow{BD'}=0$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'root("dot([6,3,x],[0-6,3-0,9-0])", 0, 9)' },
      short: String.raw`$\overrightarrow{AE}=(6,3,k)$, $\overrightarrow{BD'}=(-6,3,9)$: $-36+9+9k=0$, ולכן $k=3$.`,
      full: [
        String.raw`$C(6,3,0)$, ולכן $E(6,3,k)$ ו-$\overrightarrow{AE}=(6,3,k)$.`,
        String.raw`$D'(0,3,9)$, ולכן $\overrightarrow{BD'}=(0-6,\ 3-0,\ 9-0)=(-6,3,9)$.`,
        String.raw`תנאי הניצבות: $\overrightarrow{AE}\cdot\overrightarrow{BD'}=-36+9+9k=0$.`,
        String.raw`$9k=27\ \Rightarrow\ k=3$ (ואכן $0\le k\le 9$, כלומר $E$ על המקצוע).`,
      ],
    },
  ],
};

/* ---------- 4 ---------- */

const TET4: Record<string, Pt> = { A: [0, 0], B: [6, -0.6], C: [8.2, 1.8], S: [4.2, 6], H: [4.6, 0.5], X: [5.8, 0.7] };

const e4: Exercise = {
  id: 'vbx-4',
  level: 1,
  topicId: T,
  subtopicIds: [DIST, PLANE],
  intro: String.raw`בפירמידה $SABC$ הבסיס $ABC$ מונח במישור $\pi:\ 2x+y-2z+3=0$, ושטחו $9$. קדקוד הפירמידה הוא $S(4,3,1)$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: TET4,
    segments: [['A', 'B'], ['B', 'C'], { from: 'A', to: 'C', dashed: true }, ['S', 'A'], ['S', 'B'], ['S', 'C'], { from: 'S', to: 'H', dashed: true }],
    angles: [{ at: 'H', from: 'S', to: 'X', right: true }],
    hideNames: ['H', 'X'],
    dots: ['H'],
  },
  solutionDiagram: {
    kind: 'geo',
    points: TET4,
    segments: [['A', 'B'], ['B', 'C'], { from: 'A', to: 'C', dashed: true }, ['S', 'A'], ['S', 'B'], ['S', 'C'], { from: 'S', to: 'H', dashed: true, accent: true, label: '4' }],
    angles: [{ at: 'H', from: 'S', to: 'X', right: true }],
    hideNames: ['H', 'X'],
    dots: ['H'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את נפח הפירמידה $SABC$.`,
      hints: [
        String.raw`נפח פירמידה: $V=\dfrac13\cdot S_{ABC}\cdot h$. מהו הגובה $h$?`,
        String.raw`הגובה הוא מרחק הקדקוד $S$ ממישור הבסיס $\pi$: $h=\dfrac{|2x_0+y_0-2z_0+3|}{\sqrt{2^2+1^2+2^2}}$.`,
      ],
      check: { kind: 'numeric', answer: 12, verify: '1/3*9*abs(dot([2,1,-2],[4,3,1])+3)/norm([2,1,-2])' },
      short: String.raw`$h=\dfrac{|8+3-2+3|}{3}=4$, ולכן $V=\dfrac13\cdot 9\cdot 4=12$.`,
      full: [
        String.raw`גובה הפירמידה הוא מרחק $S$ ממישור הבסיס: $h=\dfrac{|2\cdot 4+3-2\cdot 1+3|}{\sqrt{4+1+4}}=\dfrac{12}{3}=4$.`,
        String.raw`$V=\dfrac13\cdot S_{ABC}\cdot h=\dfrac13\cdot 9\cdot 4=12$.`,
      ],
    },
  ],
};

/* ---------- 5 ---------- */

const S3 = Math.sqrt(3);
const TET5: Record<string, P3> = {
  A: [0, 0, 0],
  B: [2, 0, 0],
  C: [1, S3, 0],
  D: [1, S3 / 3, 2 * Math.sqrt(2 / 3)],
  M: [1.5, S3 / 2, 0],
  N: [0.5, S3 / 6, Math.sqrt(2 / 3)],
};
const TET5_EDGES: Segments = [['A', 'B'], ['B', 'C'], { from: 'A', to: 'C', dashed: true }, ['D', 'A'], ['D', 'B'], ['D', 'C']];

const e5: Exercise = {
  id: 'vbx-5',
  level: 2,
  topicId: T,
  subtopicIds: [OPS, DOT, ANGL],
  intro: String.raw`$ABCD$ הוא ארבעון משוכלל (פירמידה משולשת שכל מקצועותיה שווים) שאורך מקצועו $2$. נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AC}=\underline{v}$, $\overrightarrow{AD}=\underline{w}$. הנקודה $M$ היא אמצע $BC$ והנקודה $N$ היא אמצע $AD$ (ראו שרטוט).`,
  diagram: space(TET5, {
    segments: [...TET5_EDGES, { from: 'M', to: 'N', dashed: true, accent: true }],
    dots: ['M', 'N'],
    labels: [{ at: [1, 0], text: 'u', dy: 14 }, { at: project([0.5, S3 / 2, 0]), text: 'v', dx: 2, dy: 12 }, { at: 'N', text: 'w', dx: -24, dy: -12 }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את $\overrightarrow{MN}$ בעזרת $\underline{u},\underline{v},\underline{w}$.`,
      hints: [String.raw`$\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}$.`, String.raw`$\overrightarrow{AN}=\tfrac12\underline{w}$, ו-$\overrightarrow{AM}=\tfrac12(\underline{u}+\underline{v})$ (וקטור לאמצע קטע).`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\tfrac12\underline{u}+\tfrac12\underline{v}-\tfrac12\underline{w}$`,
          String.raw`$\underline{w}-\tfrac12\underline{u}-\tfrac12\underline{v}$`,
          String.raw`$\tfrac12\underline{w}-\tfrac12\underline{u}-\tfrac12\underline{v}$`,
          String.raw`$\tfrac12\underline{w}-\tfrac12\underline{u}+\tfrac12\underline{v}$`,
        ],
        correct: 2,
      },
      short: String.raw`$\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}=\tfrac12\underline{w}-\tfrac12\underline{u}-\tfrac12\underline{v}$.`,
      full: [
        String.raw`$N$ אמצע $AD$: $\overrightarrow{AN}=\tfrac12\underline{w}$.`,
        String.raw`$M$ אמצע $BC$: $\overrightarrow{AM}=\tfrac12\left(\overrightarrow{AB}+\overrightarrow{AC}\right)=\tfrac12\underline{u}+\tfrac12\underline{v}$.`,
        String.raw`$\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}=\tfrac12\underline{w}-\tfrac12\underline{u}-\tfrac12\underline{v}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הקטע $MN$.`,
      hints: [
        String.raw`$|\overrightarrow{MN}|^2=\overrightarrow{MN}\cdot\overrightarrow{MN}$. מהן המכפלות $\underline{u}\cdot\underline{v}$, $\underline{u}\cdot\underline{w}$, $\underline{v}\cdot\underline{w}$?`,
        String.raw`כל הפאות משולשים שווי צלעות, ולכן הזווית בין כל שניים מהווקטורים היא $60^\circ$ והמכפלה היא $2\cdot 2\cdot\cos 60^\circ=2$.`,
        String.raw`$|\overrightarrow{MN}|^2=\tfrac14\left(\underline{w}-\underline{u}-\underline{v}\right)^2$. פתחו את הריבוע.`,
      ],
      check: { kind: 'numeric', answer: 1.414213562, verify: 'norm([0.5-1.5, sqrt(3)/6-sqrt(3)/2, sqrt(2/3)-0])' },
      short: String.raw`$|\overrightarrow{MN}|^2=\tfrac14(4+4+4-4-4+4)=2$, ולכן $MN=\sqrt2\approx 1.41$.`,
      full: [
        String.raw`$|\underline{u}|=|\underline{v}|=|\underline{w}|=2$, והזווית בין כל שניים מהם $60^\circ$, ולכן $\underline{u}\cdot\underline{v}=\underline{u}\cdot\underline{w}=\underline{v}\cdot\underline{w}=2\cdot 2\cdot\tfrac12=2$.`,
        String.raw`$\left(\underline{w}-\underline{u}-\underline{v}\right)^2=|\underline{w}|^2+|\underline{u}|^2+|\underline{v}|^2-2\underline{w}\cdot\underline{u}-2\underline{w}\cdot\underline{v}+2\underline{u}\cdot\underline{v}=12-4-4+4=8$.`,
        String.raw`$|\overrightarrow{MN}|^2=\tfrac14\cdot 8=2$.`,
        String.raw`$MN=\sqrt2\approx 1.41$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הזווית בין הישר $MN$ לישר $AB$ (במעלות).`,
      hints: [
        String.raw`חשבו את $\overrightarrow{MN}\cdot\underline{u}$ בעזרת ההצגה מסעיף א.`,
        String.raw`זווית בין ישרים היא חדה (או ישרה): $\cos\alpha=\dfrac{|\overrightarrow{MN}\cdot\underline{u}|}{|\overrightarrow{MN}|\,|\underline{u}|}$.`,
      ],
      check: {
        kind: 'numeric',
        answer: 45,
        tol: 0.05,
        verify: 'acos(abs(dot([0.5-1.5, sqrt(3)/6-sqrt(3)/2, sqrt(2/3)],[2,0,0]))/(norm([0.5-1.5, sqrt(3)/6-sqrt(3)/2, sqrt(2/3)])*2))*180/pi',
      },
      short: String.raw`$\overrightarrow{MN}\cdot\underline{u}=\tfrac12(2-4-2)=-2$; $\cos\alpha=\dfrac{2}{\sqrt2\cdot 2}=\dfrac{1}{\sqrt2}$, ולכן $\alpha=45^\circ$.`,
      full: [
        String.raw`$\overrightarrow{MN}\cdot\underline{u}=\tfrac12\left(\underline{w}\cdot\underline{u}-\underline{u}\cdot\underline{u}-\underline{v}\cdot\underline{u}\right)=\tfrac12(2-4-2)=-2$.`,
        String.raw`$|\overrightarrow{MN}|=\sqrt2$, $|\underline{u}|=2$.`,
        String.raw`$\cos\alpha=\dfrac{|-2|}{\sqrt2\cdot 2}=\dfrac{1}{\sqrt2}$ (ערך מוחלט, כי זווית בין ישרים אינה קהה).`,
        String.raw`$\alpha=45^\circ$.`,
      ],
    },
  ],
};

/* ---------- 6 ---------- */

const PRISM6: Record<string, P3> = { A: [0, 0, 0], B: [3, 0, 0], C: [0, 3, 0], "A'": [0, 0, 6], "B'": [3, 0, 6], "C'": [0, 3, 6] };
const PRISM6_EDGES: Segments = [
  ['A', 'B'],
  ['A', "A'"],
  ['B', "B'"],
  ["A'", "B'"],
  ["A'", "C'"],
  ["B'", "C'"],
  { from: 'A', to: 'C', dashed: true },
  { from: 'B', to: 'C', dashed: true },
  { from: 'C', to: "C'", dashed: true },
];

const e6: Exercise = {
  id: 'vbx-6',
  level: 2,
  topicId: T,
  subtopicIds: [PLANE, DIST, ANGL, SYS],
  intro: String.raw`המנסרה המשולשת הישרה $ABCA'B'C'$ מונחת במערכת צירים: $A(0,0,0)$, $B(3,0,0)$, $C(0,3,0)$, $A'(0,0,6)$, $B'(3,0,6)$, $C'(0,3,6)$ (ראו שרטוט; מודגש המשולש $A'BC$).`,
  diagram: space(PRISM6, {
    segments: [...PRISM6_EDGES, { from: "A'", to: 'B', accent: true }, { from: "A'", to: 'C', dashed: true, accent: true }],
  }),
  solutionDiagram: space(PRISM6, {
    segments: [...PRISM6_EDGES, { from: "A'", to: 'B', accent: true }, { from: "A'", to: 'C', dashed: true, accent: true }, { from: 'B', to: "C'", dashed: true }],
    labels: [{ at: "C'", text: 'd = 2', dx: 30, dy: 14 }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המישור $A'BC$?`,
      hints: [
        String.raw`מצאו נורמל $\vec n=(a,b,c)$ שמאונך ל-$\overrightarrow{BC}$ ול-$\overrightarrow{BA'}$.`,
        String.raw`$\overrightarrow{BC}=(-3,3,0)$ נותן $a=b$; $\overrightarrow{BA'}=(-3,0,6)$ נותן $a=2c$. אחר כך הציבו נקודה כדי למצוא את המקדם החופשי.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$2x+2y+z-6=0$`, String.raw`$2x+2y+z-3=0$`, String.raw`$x+y+2z-6=0$`, String.raw`$2x+2y-z-6=0$`],
        correct: 0,
      },
      short: String.raw`$\vec n=(2,2,1)$, והצבת $B(3,0,0)$ נותנת $2x+2y+z-6=0$.`,
      full: [
        String.raw`$\overrightarrow{BC}=(-3,3,0)$, $\overrightarrow{BA'}=(-3,0,6)$. נסמן $\vec n=(a,b,c)$.`,
        String.raw`$\vec n\cdot\overrightarrow{BC}=-3a+3b=0\ \Rightarrow\ b=a$.`,
        String.raw`$\vec n\cdot\overrightarrow{BA'}=-3a+6c=0\ \Rightarrow\ a=2c$. בוחרים $c=1$: $\vec n=(2,2,1)$.`,
        String.raw`$2x+2y+z+d=0$; הצבת $B(3,0,0)$: $6+d=0$, $d=-6$. המישור: $2x+2y+z-6=0$.`,
        String.raw`בדיקה: $C(0,3,0)$: $6-6=0$; $A'(0,0,6)$: $6-6=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את מרחק הקדקוד $C'$ מהמישור $A'BC$.`,
      hints: [String.raw`הציבו את $C'(0,3,6)$ בנוסחת מרחק נקודה ממישור.`, String.raw`$d=\dfrac{|2\cdot 0+2\cdot 3+6-6|}{\sqrt{2^2+2^2+1^2}}$.`],
      check: { kind: 'numeric', answer: 2, verify: 'abs(dot(cross([-3,3,0],[-3,0,6]),[0-3,3-0,6-0]))/norm(cross([-3,3,0],[-3,0,6]))' },
      short: String.raw`$d=\dfrac{|0+6+6-6|}{3}=2$.`,
      full: [String.raw`$|\vec n|=\sqrt{4+4+1}=3$.`, String.raw`$d=\dfrac{|2\cdot 0+2\cdot 3+6-6|}{3}=\dfrac63=2$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הזווית בין הישר $BC'$ למישור $A'BC$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`וקטור הכיוון של הישר: $\overrightarrow{BC'}=(-3,3,6)$.`,
        String.raw`זווית בין ישר למישור: $\sin\alpha=\dfrac{|\vec d\cdot\vec n|}{|\vec d|\,|\vec n|}$ (סינוס, לא קוסינוס).`,
      ],
      check: {
        kind: 'numeric',
        answer: 15.79316905,
        tol: 0.05,
        verify: 'asin(abs(dot(cross([-3,3,0],[-3,0,6]),[0-3,3-0,6-0]))/(norm(cross([-3,3,0],[-3,0,6]))*norm([-3,3,6])))*180/pi',
      },
      short: String.raw`$\sin\alpha=\dfrac{|(-3,3,6)\cdot(2,2,1)|}{\sqrt{54}\cdot 3}=\dfrac{6}{3\sqrt{54}}\approx 0.2722$, ולכן $\alpha\approx 15.79^\circ$.`,
      full: [
        String.raw`$\overrightarrow{BC'}=(0-3,\ 3-0,\ 6-0)=(-3,3,6)$, $|\overrightarrow{BC'}|=\sqrt{9+9+36}=\sqrt{54}$.`,
        String.raw`$\overrightarrow{BC'}\cdot\vec n=-6+6+6=6$, $|\vec n|=3$.`,
        String.raw`$\sin\alpha=\dfrac{6}{3\sqrt{54}}=\dfrac{2}{\sqrt{54}}\approx 0.2722$.`,
        String.raw`$\alpha\approx 15.79^\circ$. (בדיקה: $B$ במישור, ולכן $\sin\alpha=\dfrac{d}{BC'}=\dfrac{2}{\sqrt{54}}$, בהתאמה לסעיף ב.)`,
      ],
    },
  ],
};

/* ---------- 7 ---------- */

const CUBE7 = box(6, 6, 6);

const e7: Exercise = {
  id: 'vbx-7',
  level: 2,
  topicId: T,
  subtopicIds: [OPS, SYS, DOT, DIST],
  intro: String.raw`הקובייה $ABCDA'B'C'D'$ מונחת במערכת צירים כך ש-$A(0,0,0)$, $B(6,0,0)$, $D(0,6,0)$ ו-$A'(0,0,6)$. הנקודה $P$ נמצאת על האלכסון $AC'$ ומחלקת אותו ביחס $AP:PC'=1:2$ (ראו שרטוט; מודגש האלכסון $AC'$).`,
  diagram: space(CUBE7, { segments: [...BOX_EDGES, { from: 'A', to: "C'", dashed: true, accent: true }] }),
  solutionDiagram: space(
    { ...CUBE7, P: [2, 2, 2], O: [3, 3, 0] },
    {
      segments: [
        ...BOX_EDGES,
        { from: 'A', to: "C'", dashed: true },
        { from: 'B', to: 'D', dashed: true },
        { from: 'P', to: 'B', accent: true },
        { from: 'P', to: 'D', accent: true },
        { from: 'P', to: 'O', dashed: true, accent: true },
      ],
      dots: ['P', 'O'],
    },
  ),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם שיעורי הנקודה $P$?`,
      hints: [String.raw`$AP:PC'=1:2$ פירושו $\overrightarrow{AP}=\tfrac13\overrightarrow{AC'}$.`, String.raw`$C'(6,6,6)$.`],
      check: { kind: 'choice', options: [String.raw`$(4,4,4)$`, String.raw`$(2,2,2)$`, String.raw`$(3,3,3)$`, String.raw`$(2,2,4)$`], correct: 1 },
      short: String.raw`$\overrightarrow{AP}=\tfrac13\overrightarrow{AC'}=\tfrac13(6,6,6)$, ולכן $P(2,2,2)$.`,
      full: [
        String.raw`$C'(6,6,6)$, ולכן $\overrightarrow{AC'}=(6,6,6)$.`,
        String.raw`$AP:PC'=1:2$, כלומר $AP$ הוא שליש מהאלכסון: $\overrightarrow{AP}=\tfrac13(6,6,6)=(2,2,2)$.`,
        String.raw`$A$ בראשית, ולכן $P(2,2,2)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית $\angle BPD$ (במעלות).`,
      hints: [String.raw`הזווית $\angle BPD$ היא הזווית בין הווקטורים $\overrightarrow{PB}$ ו-$\overrightarrow{PD}$.`, String.raw`$\cos\angle BPD=\dfrac{\overrightarrow{PB}\cdot\overrightarrow{PD}}{|\overrightarrow{PB}|\,|\overrightarrow{PD}|}$ (בלי ערך מוחלט: זווית במשולש יכולה להיות קהה).`],
      check: { kind: 'numeric', answer: 120, tol: 0.05, verify: 'acos(dot([6-2,0-2,0-2],[0-2,6-2,0-2])/(norm([4,-2,-2])*norm([-2,4,-2])))*180/pi' },
      short: String.raw`$\overrightarrow{PB}=(4,-2,-2)$, $\overrightarrow{PD}=(-2,4,-2)$: $\cos=\dfrac{-12}{24}=-\dfrac12$, ולכן $\angle BPD=120^\circ$.`,
      full: [
        String.raw`$\overrightarrow{PB}=(6-2,\ 0-2,\ 0-2)=(4,-2,-2)$, $\overrightarrow{PD}=(0-2,\ 6-2,\ 0-2)=(-2,4,-2)$.`,
        String.raw`$\overrightarrow{PB}\cdot\overrightarrow{PD}=-8-8+4=-12$.`,
        String.raw`$|\overrightarrow{PB}|=|\overrightarrow{PD}|=\sqrt{16+4+4}=\sqrt{24}$.`,
        String.raw`$\cos\angle BPD=\dfrac{-12}{24}=-\dfrac12\ \Rightarrow\ \angle BPD=120^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את מרחק הנקודה $P$ מהישר $BD$.`,
      hints: [
        String.raw`המשולש $BPD$ שווה שוקיים ($PB=PD$). היכן נמצא עקב הגובה מ-$P$ לצלע $BD$?`,
        String.raw`עקב הגובה הוא אמצע $BD$, הנקודה $O(3,3,0)$. חשבו את $|PO|$.`,
      ],
      check: { kind: 'numeric', answer: 2.449489743, verify: 'sqrt(norm([6-2,0-2,0-2])^2-(dot([6-2,0-2,0-2],[0-6,6-0,0])/norm([-6,6,0]))^2)' },
      short: String.raw`$PB=PD$, ולכן עקב האנך הוא אמצע $BD$, $O(3,3,0)$: $PO=|(1,1,-2)|=\sqrt6\approx 2.45$.`,
      full: [
        String.raw`$PB=PD=\sqrt{24}$, ולכן במשולש שווה השוקיים $BPD$ הגובה לבסיס $BD$ הוא גם תיכון.`,
        String.raw`אמצע $BD$: $O\left(\tfrac{6+0}{2},\tfrac{0+6}{2},0\right)=(3,3,0)$.`,
        String.raw`$\overrightarrow{PO}=(1,1,-2)$. בדיקת ניצבות: $\overrightarrow{PO}\cdot\overrightarrow{BD}=(1,1,-2)\cdot(-6,6,0)=0$.`,
        String.raw`המרחק: $|PO|=\sqrt{1+1+4}=\sqrt6\approx 2.45$.`,
      ],
    },
  ],
};

/* ---------- 8 ---------- */

const BOX8 = box(3, 3, 12);

const e8: Exercise = {
  id: 'vbx-8',
  level: 2,
  topicId: T,
  subtopicIds: [LINE, ANGL, DIST, PLANE],
  intro: String.raw`$ABCDA'B'C'D'$ היא מנסרה ישרה שבסיסה ריבוע. המנסרה מונחת במערכת צירים כך ש-$A(0,0,0)$, $B(3,0,0)$, $D(0,3,0)$ ו-$A'(0,0,12)$ (ראו שרטוט; מודגשים אלכסון הבסיס $AC$ ואלכסון המנסרה $BD'$).`,
  diagram: space(BOX8, { segments: [...BOX_EDGES, { from: 'A', to: 'C', dashed: true, accent: true }, { from: 'B', to: "D'", dashed: true, accent: true }] }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו המצב ההדדי של הישרים $AC$ ו-$BD'$?`,
      hints: [
        String.raw`כתבו הצגה פרמטרית לכל ישר: $AC:\ \underline{x}=t(1,1,0)$, $BD':\ \underline{x}=(3,0,0)+s(-3,3,12)$.`,
        String.raw`בדקו אם וקטורי הכיוון פרופורציוניים, ואם לא, אם יש לישרים נקודה משותפת.`,
      ],
      check: { kind: 'choice', options: ['נחתכים', 'מקבילים', 'מתלכדים', 'מצטלבים'], correct: 3 },
      short: String.raw`הכיוונים $(1,1,0)$ ו-$(-3,3,12)$ אינם פרופורציוניים, ואין נקודה משותפת ($z=0$ נותן $s=0$, כלומר $B$, שאינה על $AC$): מצטלבים.`,
      full: [
        String.raw`$C(3,3,0)$, $D'(0,3,12)$. $AC:\ \underline{x}=t(1,1,0)$; $BD':\ \underline{x}=(3,0,0)+s(-3,3,12)$.`,
        String.raw`$(1,1,0)$ ו-$(-3,3,12)$ אינם כפולה זה של זה, ולכן הישרים אינם מקבילים ואינם מתלכדים.`,
        String.raw`חיתוך: משוויון שיעורי $z$: $0=12s\ \Rightarrow\ s=0$, כלומר הנקודה $B(3,0,0)$. היא אינה על $AC$ (שם $x=y$).`,
        String.raw`הישרים אינם מקבילים ואינם נחתכים, ולכן הם מצטלבים.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית בין הישרים $AC$ ו-$BD'$ (במעלות).`,
      hints: [String.raw`זווית בין ישרים מצטלבים מחשבים מווקטורי הכיוון, בדיוק כמו בין ישרים נחתכים.`, String.raw`חשבו $(1,1,0)\cdot(-3,3,12)$.`],
      check: { kind: 'numeric', answer: 90, tol: 0.05, verify: 'acos(abs(dot([3-0,3-0,0],[0-3,3-0,12-0]))/(norm([3,3,0])*norm([-3,3,12])))*180/pi' },
      short: String.raw`$(1,1,0)\cdot(-3,3,12)=-3+3+0=0$, ולכן הישרים מאונכים: $90^\circ$.`,
      full: [
        String.raw`$(1,1,0)\cdot(-3,3,12)=-3+3+0=0$.`,
        String.raw`מכפלה סקלרית אפס פירושה שהכיוונים מאונכים, ולכן הזווית בין הישרים $90^\circ$ (אף שאינם נחתכים).`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את המרחק בין הישרים $AC$ ו-$BD'$.`,
      hints: [
        String.raw`בנו מישור שמכיל את $AC$ ומקביל ל-$BD'$. המרחק בין הישרים שווה למרחק של נקודה על $BD'$ מהמישור הזה.`,
        String.raw`הנורמל של המישור מאונך ל-$(1,1,0)$ ול-$(-3,3,12)$; אפשר לבחור $(2,-2,1)$.`,
        String.raw`המישור עובר דרך $A(0,0,0)$: $2x-2y+z=0$. חשבו את מרחק $B(3,0,0)$ ממנו.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'abs(dot(cross([3,3,0],[-3,3,12]),[3-0,0,0]))/norm(cross([3,3,0],[-3,3,12]))' },
      short: String.raw`המישור דרך $AC$ המקביל ל-$BD'$: $2x-2y+z=0$; מרחק $B(3,0,0)$ ממנו: $\dfrac{6}{3}=2$.`,
      full: [
        String.raw`נורמל $\vec n=(a,b,c)$: $\vec n\cdot(1,1,0)=a+b=0\ \Rightarrow\ b=-a$; $\vec n\cdot(-3,3,12)=-3a+3b+12c=0\ \Rightarrow\ -6a+12c=0\ \Rightarrow\ a=2c$.`,
        String.raw`בוחרים $c=1$: $\vec n=(2,-2,1)$, $|\vec n|=3$.`,
        String.raw`המישור מכיל את $A(0,0,0)$: $2x-2y+z=0$. הוא מכיל את $AC$ ומקביל ל-$BD'$.`,
        String.raw`המרחק בין הישרים הוא מרחק $B(3,0,0)$ (נקודה על $BD'$) מהמישור: $d=\dfrac{|2\cdot 3-0+0|}{3}=2$.`,
      ],
    },
  ],
};

/* ---------- 9 ---------- */

const PYR9: Record<string, P3> = { A: [0, 0, 0], B: [6, 0, 0], C: [6, 3, 0], D: [0, 3, 0], S: [0, 0, 6], M: [3, 1.5, 3] };
const PYR9_EDGES: Segments = [
  ['A', 'B'],
  ['B', 'C'],
  ['S', 'A'],
  ['S', 'B'],
  ['S', 'C'],
  { from: 'A', to: 'D', dashed: true },
  { from: 'D', to: 'C', dashed: true },
  { from: 'S', to: 'D', dashed: true },
];

const e9: Exercise = {
  id: 'vbx-9',
  level: 3,
  topicId: T,
  subtopicIds: [SYS, DOT, PLANE, DIST, ANGP, THM],
  intro: String.raw`בפירמידה $SABCD$ הבסיס $ABCD$ הוא מלבן, והמקצוע $SA$ מאונך לבסיס. הפירמידה מונחת במערכת צירים: $A(0,0,0)$, $B(6,0,0)$, $C(6,3,0)$, $D(0,3,0)$ ו-$S(0,0,h)$, כאשר $h>0$. הנקודה $M$ היא אמצע המקצוע $SC$ (ראו שרטוט סכמטי).`,
  diagram: space(PYR9, {
    segments: [...PYR9_EDGES, { from: 'A', to: 'M', dashed: true, accent: true }],
    angles: [{ at: 'A', from: 'B', to: 'S', right: true }],
    dots: ['M'],
  }),
  solutionDiagram: space(PYR9, {
    segments: [...PYR9_EDGES, { from: 'A', to: 'M', dashed: true, accent: true }, { from: 'S', to: 'A', label: '6' }, { from: 'A', to: 'B', label: '6' }],
    angles: [{ at: 'A', from: 'B', to: 'S', right: true }, { at: 'B', from: 'C', to: 'S', right: true }],
    dots: ['M'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו שלכל $h$ מתקיים $BC\perp SB$.`,
      hints: [String.raw`כתבו את $\overrightarrow{BC}$ ואת $\overrightarrow{BS}$ בשיעורים.`, String.raw`הראו שהמכפלה הסקלרית שלהם שווה לאפס ואינה תלויה ב-$h$.`],
      check: { kind: 'self' },
      short: String.raw`$\overrightarrow{BC}=(0,3,0)$, $\overrightarrow{BS}=(-6,0,h)$, והמכפלה $0+0+0=0$ לכל $h$.`,
      full: [
        String.raw`$\overrightarrow{BC}=(6-6,\ 3-0,\ 0)=(0,3,0)$.`,
        String.raw`$\overrightarrow{BS}=(0-6,\ 0-0,\ h-0)=(-6,0,h)$.`,
        String.raw`$\overrightarrow{BC}\cdot\overrightarrow{BS}=0\cdot(-6)+3\cdot 0+0\cdot h=0$ לכל $h$, ולכן $BC\perp SB$.`,
        String.raw`הסבר גאומטרי: $BC\perp AB$ (מלבן) ו-$BC\perp SA$ (כי $SA$ מאונך לבסיס), ולכן $BC$ מאונך למישור $SAB$ ובפרט לישר $SB$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון ש-$AM\perp SB$. מצאו את $h$.`,
      hints: [
        String.raw`מצאו את שיעורי $M$, אמצע $SC$, בעזרת $h$.`,
        String.raw`$M\left(3,\ 1.5,\ \tfrac h2\right)$. דרשו $\overrightarrow{AM}\cdot\overrightarrow{SB}=0$.`,
      ],
      check: { kind: 'numeric', answer: 6, verify: 'root("dot([(0+6)/2,(0+3)/2,x/2],[6,0,-x])", 1, 20)' },
      short: String.raw`$\overrightarrow{AM}=\left(3,1.5,\tfrac h2\right)$, $\overrightarrow{SB}=(6,0,-h)$: $18-\tfrac{h^2}{2}=0$, ולכן $h=6$.`,
      full: [
        String.raw`$M$ אמצע $SC$: $M\left(\tfrac{0+6}{2},\tfrac{0+3}{2},\tfrac{h+0}{2}\right)=\left(3,\ 1.5,\ \tfrac h2\right)$.`,
        String.raw`$\overrightarrow{AM}=\left(3,\ 1.5,\ \tfrac h2\right)$, $\overrightarrow{SB}=(6,0,-h)$.`,
        String.raw`$\overrightarrow{AM}\cdot\overrightarrow{SB}=18+0-\tfrac{h^2}{2}=0\ \Rightarrow\ h^2=36$.`,
        String.raw`$h>0$, ולכן $h=6$ ו-$S(0,0,6)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהי משוואת המישור $SBC$ (עבור $h$ שמצאתם)?`,
      hints: [String.raw`מצאו נורמל שמאונך ל-$\overrightarrow{BC}=(0,3,0)$ ול-$\overrightarrow{BS}=(-6,0,6)$.`, String.raw`מהתנאי הראשון רכיב ה-$y$ של הנורמל הוא $0$; מהשני רכיבי $x$ ו-$z$ שווים.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x+y+z-6=0$`, String.raw`$x+z-6=0$`, String.raw`$2y+z-6=0$`, String.raw`$x-z+6=0$`],
        correct: 1,
      },
      short: String.raw`$\vec n=(1,0,1)$, והצבת $B(6,0,0)$ נותנת $x+z-6=0$.`,
      full: [
        String.raw`$\vec n=(a,b,c)$: $\vec n\cdot(0,3,0)=3b=0\ \Rightarrow\ b=0$.`,
        String.raw`$\vec n\cdot(-6,0,6)=-6a+6c=0\ \Rightarrow\ a=c$. בוחרים $\vec n=(1,0,1)$.`,
        String.raw`$x+z+d=0$; הצבת $B(6,0,0)$: $d=-6$. המישור: $x+z-6=0$.`,
        String.raw`בדיקה: $C(6,3,0)$: $6+0-6=0$; $S(0,0,6)$: $0+6-6=0$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את מרחק הקדקוד $D$ מהמישור $SBC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו את $D(0,3,0)$ בנוסחת מרחק נקודה ממישור, עם המישור $x+z-6=0$.`],
      check: { kind: 'numeric', answer: 4.242640687, verify: 'abs(dot(cross([0,3,0],[-6,0,6]),[0-6,3-0,0]))/norm(cross([0,3,0],[-6,0,6]))' },
      short: String.raw`$d=\dfrac{|0+0-6|}{\sqrt2}=3\sqrt2\approx 4.24$.`,
      full: [
        String.raw`$d=\dfrac{|1\cdot 0+0\cdot 3+1\cdot 0-6|}{\sqrt{1^2+0^2+1^2}}=\dfrac{6}{\sqrt2}=3\sqrt2\approx 4.24$.`,
        String.raw`הערה: $AD\parallel BC$, ולכן $AD$ מקביל למישור $SBC$, ומרחק $A$ מהמישור זהה.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את הזווית בין המישורים $SBC$ ו-$SCD$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`מצאו נורמל למישור $SCD$ בעזרת $\overrightarrow{DC}=(6,0,0)$ ו-$\overrightarrow{DS}=(0,-3,6)$.`,
        String.raw`הנורמל של $SCD$ הוא $(0,2,1)$.`,
        String.raw`$\cos\alpha=\dfrac{|(1,0,1)\cdot(0,2,1)|}{\sqrt2\cdot\sqrt5}$.`,
      ],
      check: {
        kind: 'numeric',
        answer: 71.56505118,
        tol: 0.05,
        verify: 'acos(abs(dot(cross([0,3,0],[-6,0,6]),cross([6,0,0],[0,-3,6])))/(norm(cross([0,3,0],[-6,0,6]))*norm(cross([6,0,0],[0,-3,6]))))*180/pi',
      },
      short: String.raw`נורמל $SCD$: $(0,2,1)$; $\cos\alpha=\dfrac{1}{\sqrt2\cdot\sqrt5}=\dfrac{1}{\sqrt{10}}$, ולכן $\alpha\approx 71.57^\circ$.`,
      full: [
        String.raw`נורמל ל-$SCD$, $\vec m=(a,b,c)$: $\vec m\cdot(6,0,0)=6a=0\ \Rightarrow\ a=0$; $\vec m\cdot(0,-3,6)=-3b+6c=0\ \Rightarrow\ b=2c$. בוחרים $\vec m=(0,2,1)$.`,
        String.raw`$(1,0,1)\cdot(0,2,1)=1$; $|(1,0,1)|=\sqrt2$, $|(0,2,1)|=\sqrt5$.`,
        String.raw`$\cos\alpha=\dfrac{|1|}{\sqrt2\cdot\sqrt5}=\dfrac{1}{\sqrt{10}}\approx 0.3162$.`,
        String.raw`$\alpha\approx 71.57^\circ$.`,
      ],
    },
  ],
};

/* ---------- 10 ---------- */

const H10 = 3 * Math.sqrt(2);
function prism10(height: number): Record<string, P3> {
  return { A: [0, 0, 0], B: [6, 0, 0], C: [3, 3 * S3, 0], "A'": [0, 0, height], "B'": [6, 0, height], "C'": [3, 3 * S3, height] };
}
const PRISM10_EDGES: Segments = [
  ['A', 'B'],
  ['A', "A'"],
  ['B', "B'"],
  ["A'", "B'"],
  ["A'", "C'"],
  ["B'", "C'"],
  { from: 'A', to: 'C', dashed: true },
  { from: 'B', to: 'C', dashed: true },
  { from: 'C', to: "C'", dashed: true },
];

const e10: Exercise = {
  id: 'vbx-10',
  level: 3,
  topicId: T,
  subtopicIds: [OPS, DOT, ANGL],
  intro: String.raw`$ABCA'B'C'$ היא מנסרה משולשת ישרה שבסיסה $ABC$ משולש שווה צלעות שאורך צלעו $6$. נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AC}=\underline{v}$, $\overrightarrow{AA'}=\underline{w}$ (ראו שרטוט סכמטי; מודגשים האלכסונים $AB'$ ו-$BC'$ של הפאות הצדדיות).`,
  diagram: space(prism10(5.4), {
    segments: [...PRISM10_EDGES, { from: 'A', to: "B'", accent: true }, { from: 'B', to: "C'", dashed: true, accent: true }],
    labels: [{ at: [3, 0], text: 'u', dy: 14 }, { at: project([1.5, 1.5 * S3, 0]), text: 'v', dx: 4, dy: 12 }, { at: [0, 2.7], text: 'w', dx: -12 }],
  }),
  solutionDiagram: space(
    { ...prism10(H10), G: [3, S3, H10] },
    {
      segments: [...PRISM10_EDGES, { from: 'A', to: "B'", accent: true }, { from: 'B', to: "C'" }, { from: 'A', to: 'G', dashed: true, accent: true }],
      dots: ['G'],
    },
  ),
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את $\overrightarrow{AB'}$ ואת $\overrightarrow{BC'}$ בעזרת $\underline{u},\underline{v},\underline{w}$.`,
      hints: [String.raw`$\overrightarrow{AB'}=\overrightarrow{AB}+\overrightarrow{BB'}$, ובמנסרה $\overrightarrow{BB'}=\overrightarrow{CC'}=\underline{w}$.`, String.raw`$\overrightarrow{BC'}=\overrightarrow{BA}+\overrightarrow{AC}+\overrightarrow{CC'}$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\overrightarrow{AB'}=\underline{u}+\underline{w}$, $\ \overrightarrow{BC'}=\underline{u}-\underline{v}+\underline{w}$`,
          String.raw`$\overrightarrow{AB'}=\underline{u}+\underline{w}$, $\ \overrightarrow{BC'}=\underline{v}+\underline{w}$`,
          String.raw`$\overrightarrow{AB'}=\underline{u}+\underline{w}$, $\ \overrightarrow{BC'}=\underline{v}-\underline{u}+\underline{w}$`,
          String.raw`$\overrightarrow{AB'}=\underline{u}-\underline{w}$, $\ \overrightarrow{BC'}=\underline{v}-\underline{u}+\underline{w}$`,
        ],
        correct: 2,
      },
      short: String.raw`$\overrightarrow{AB'}=\underline{u}+\underline{w}$, $\overrightarrow{BC'}=-\underline{u}+\underline{v}+\underline{w}$.`,
      full: [
        String.raw`$\overrightarrow{AB'}=\overrightarrow{AB}+\overrightarrow{BB'}=\underline{u}+\underline{w}$.`,
        String.raw`$\overrightarrow{BC'}=\overrightarrow{BA}+\overrightarrow{AC}+\overrightarrow{CC'}=-\underline{u}+\underline{v}+\underline{w}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון ש-$AB'\perp BC'$. מצאו את גובה המנסרה $|\underline{w}|$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`המנסרה ישרה, ולכן $\underline{w}\cdot\underline{u}=\underline{w}\cdot\underline{v}=0$. הבסיס שווה צלעות, ולכן $\underline{u}\cdot\underline{v}=6\cdot 6\cdot\cos 60^\circ$.`,
        String.raw`פתחו את $(\underline{u}+\underline{w})\cdot(\underline{v}-\underline{u}+\underline{w})=0$.`,
        String.raw`מתקבל $\underline{u}\cdot\underline{v}-|\underline{u}|^2+|\underline{w}|^2=0$.`,
      ],
      check: { kind: 'numeric', answer: 4.242640687, verify: 'root("6*6*cos(60 deg)-6^2+x^2", 1, 10)' },
      short: String.raw`$(\underline{u}+\underline{w})\cdot(\underline{v}-\underline{u}+\underline{w})=18-36+|\underline{w}|^2=0$, ולכן $|\underline{w}|=\sqrt{18}=3\sqrt2\approx 4.24$.`,
      full: [
        String.raw`$\underline{u}\cdot\underline{v}=6\cdot 6\cdot\cos 60^\circ=18$, $|\underline{u}|^2=36$, $\underline{w}\cdot\underline{u}=\underline{w}\cdot\underline{v}=0$.`,
        String.raw`$\overrightarrow{AB'}\cdot\overrightarrow{BC'}=(\underline{u}+\underline{w})\cdot(\underline{v}-\underline{u}+\underline{w})=\underline{u}\cdot\underline{v}-|\underline{u}|^2+\underline{u}\cdot\underline{w}+\underline{w}\cdot\underline{v}-\underline{w}\cdot\underline{u}+|\underline{w}|^2$.`,
        String.raw`$=18-36+|\underline{w}|^2=|\underline{w}|^2-18$.`,
        String.raw`מהניצבות: $|\underline{w}|^2=18\ \Rightarrow\ |\underline{w}|=3\sqrt2\approx 4.24$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הנקודה $G$ היא מפגש התיכונים של הבסיס העליון $A'B'C'$. חשבו את אורך הקטע $AG$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`מפגש התיכונים של משולש $A'B'C'$: $\overrightarrow{A'G}=\tfrac13\left(\overrightarrow{A'B'}+\overrightarrow{A'C'}\right)$.`,
        String.raw`$\overrightarrow{AG}=\underline{w}+\tfrac13\underline{u}+\tfrac13\underline{v}$. חשבו את $|\overrightarrow{AG}|^2$.`,
      ],
      check: { kind: 'numeric', answer: 5.477225575, verify: 'norm([(0+6+3)/3, (0+0+3*sqrt(3))/3, sqrt(18)])' },
      short: String.raw`$\overrightarrow{AG}=\underline{w}+\tfrac13(\underline{u}+\underline{v})$; $|\overrightarrow{AG}|^2=18+\tfrac19(36+36+36)=30$, ולכן $AG=\sqrt{30}\approx 5.48$.`,
      full: [
        String.raw`$\overrightarrow{A'G}=\tfrac13\left(\overrightarrow{A'B'}+\overrightarrow{A'C'}\right)=\tfrac13(\underline{u}+\underline{v})$, ולכן $\overrightarrow{AG}=\underline{w}+\tfrac13\underline{u}+\tfrac13\underline{v}$.`,
        String.raw`$|\underline{u}+\underline{v}|^2=36+2\cdot 18+36=108$.`,
        String.raw`$\underline{w}$ מאונך ל-$\underline{u}$ ול-$\underline{v}$, ולכן $|\overrightarrow{AG}|^2=|\underline{w}|^2+\tfrac19|\underline{u}+\underline{v}|^2=18+12=30$.`,
        String.raw`$AG=\sqrt{30}\approx 5.48$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את הזווית בין הישר $AG$ לישר $AB'$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`חשבו את $\overrightarrow{AG}\cdot\overrightarrow{AB'}=\left(\underline{w}+\tfrac13\underline{u}+\tfrac13\underline{v}\right)\cdot(\underline{u}+\underline{w})$.`,
        String.raw`$|\overrightarrow{AB'}|^2=|\underline{u}|^2+|\underline{w}|^2=54$.`,
      ],
      check: {
        kind: 'numeric',
        answer: 26.56505118,
        tol: 0.05,
        verify: 'acos(abs(dot([3, sqrt(3), sqrt(18)],[6,0,sqrt(18)]))/(norm([3, sqrt(3), sqrt(18)])*norm([6,0,sqrt(18)])))*180/pi',
      },
      short: String.raw`$\overrightarrow{AG}\cdot\overrightarrow{AB'}=18+12+6=36$; $\cos\alpha=\dfrac{36}{\sqrt{30}\cdot\sqrt{54}}=\dfrac{2}{\sqrt5}$, ולכן $\alpha\approx 26.57^\circ$.`,
      full: [
        String.raw`$\overrightarrow{AG}\cdot\overrightarrow{AB'}=|\underline{w}|^2+\tfrac13|\underline{u}|^2+\tfrac13\underline{v}\cdot\underline{u}=18+12+6=36$ (המכפלות עם $\underline{w}$ מתאפסות).`,
        String.raw`$|\overrightarrow{AB'}|=\sqrt{36+18}=\sqrt{54}$, $|\overrightarrow{AG}|=\sqrt{30}$.`,
        String.raw`$\cos\alpha=\dfrac{36}{\sqrt{30\cdot 54}}=\dfrac{36}{18\sqrt5}=\dfrac{2}{\sqrt5}\approx 0.8944$.`,
        String.raw`$\alpha\approx 26.57^\circ$.`,
      ],
    },
  ],
};

/* ---------- 11 ---------- */

const TET11: Record<string, Pt> = { A: [0, 0], B: [3.2, -1], C: [8, 1.6], L: [3.9, 7.8], S: [3, 6], H: [6.4, -2], X: [5.2, -1.62] };

const e11: Exercise = {
  id: 'vbx-11',
  level: 3,
  topicId: T,
  subtopicIds: [PLANE, LINE, ANGL, DIST, PD, DOT],
  intro: String.raw`נתונות הנקודות $A(1,2,2)$, $B(3,0,3)$ ו-$C(5,4,-2)$, והישר $\ell:\ \underline{x}=(1,2,2)+t(1,0,1)$ העובר דרך $A$. הנקודה $S$ נמצאת על $\ell$, וכל שיעוריה חיוביים. $SABC$ היא פירמידה שבסיסה המשולש $ABC$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: { A: TET11.A, B: TET11.B, C: TET11.C, L: TET11.L },
    polygons: [['A', 'B', 'C']],
    segments: [['A', 'L']],
    hideNames: ['L'],
    labels: [{ at: 'L', text: 'ℓ', dx: 10, dy: 4 }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: TET11,
    segments: [
      ['A', 'B'],
      ['B', 'C'],
      { from: 'A', to: 'C', dashed: true },
      ['A', 'L'],
      ['S', 'B'],
      ['S', 'C'],
      { from: 'B', to: 'H', dashed: true },
      { from: 'S', to: 'H', dashed: true, accent: true, label: '6' },
      { from: 'H', to: 'C', dashed: true, accent: true },
    ],
    angles: [{ at: 'H', from: 'S', to: 'X', right: true }, { at: 'A', from: 'H', to: 'S', label: '45°' }],
    hideNames: ['L', 'X'],
    dots: ['S', 'H'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את שטח המשולש $ABC$.`,
      hints: [String.raw`חשבו את $\overrightarrow{AB}\cdot\overrightarrow{AC}$. מה אפשר להסיק על הזווית $A$?`, String.raw`המשולש ישר זווית ב-$A$, ולכן $S=\tfrac12\cdot AB\cdot AC$.`],
      check: { kind: 'numeric', answer: 9, verify: '0.5*sqrt(norm([3-1,0-2,3-2])^2*norm([5-1,4-2,-2-2])^2-dot([3-1,0-2,3-2],[5-1,4-2,-2-2])^2)' },
      short: String.raw`$\overrightarrow{AB}\cdot\overrightarrow{AC}=(2,-2,1)\cdot(4,2,-4)=0$, $AB=3$, $AC=6$: $S=\tfrac12\cdot 3\cdot 6=9$.`,
      full: [
        String.raw`$\overrightarrow{AB}=(2,-2,1)$, $\overrightarrow{AC}=(4,2,-4)$.`,
        String.raw`$\overrightarrow{AB}\cdot\overrightarrow{AC}=8-4-4=0$, ולכן $\angle BAC=90^\circ$.`,
        String.raw`$AB=\sqrt{4+4+1}=3$, $AC=\sqrt{16+4+16}=6$.`,
        String.raw`$S_{ABC}=\tfrac12\cdot 3\cdot 6=9$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהי משוואת המישור $ABC$?`,
      hints: [String.raw`מצאו נורמל שמאונך ל-$(2,-2,1)$ ול-$(4,2,-4)$ (אפשר לצמצם את השני ל-$(2,1,-2)$).`, String.raw`אחרי שמצאתם נורמל, הציבו את $A(1,2,2)$ כדי למצוא את המקדם החופשי.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x+2y+2z-9=0$`, String.raw`$x+2y+2z+9=0$`, String.raw`$2x-2y+z=0$`, String.raw`$x+2y-2z-1=0$`],
        correct: 0,
      },
      short: String.raw`$\vec n=(1,2,2)$, והצבת $A$ נותנת $x+2y+2z-9=0$.`,
      full: [
        String.raw`$\vec n=(a,b,c)$: $2a-2b+c=0$ וגם $2a+b-2c=0$.`,
        String.raw`חיסור המשוואות: $-3b+3c=0\ \Rightarrow\ b=c$; הצבה: $2a-c=0\ \Rightarrow\ c=2a$. בוחרים $a=1$: $\vec n=(1,2,2)$.`,
        String.raw`$x+2y+2z+d=0$; הצבת $A(1,2,2)$: $1+4+4+d=0$, $d=-9$.`,
        String.raw`המישור: $x+2y+2z-9=0$. בדיקה: $B$: $3+0+6-9=0$; $C$: $5+8-4-9=0$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הזווית בין הישר $\ell$ למישור $ABC$ (במעלות).`,
      hints: [String.raw`$\sin\alpha=\dfrac{|\vec d\cdot\vec n|}{|\vec d|\,|\vec n|}$, עם $\vec d=(1,0,1)$ ו-$\vec n=(1,2,2)$.`],
      check: { kind: 'numeric', answer: 45, tol: 0.05, verify: 'asin(abs(dot([1,0,1],cross([3-1,0-2,3-2],[5-1,4-2,-2-2])))/(norm([1,0,1])*norm(cross([3-1,0-2,3-2],[5-1,4-2,-2-2]))))*180/pi' },
      short: String.raw`$\sin\alpha=\dfrac{|1+0+2|}{\sqrt2\cdot 3}=\dfrac{1}{\sqrt2}$, ולכן $\alpha=45^\circ$.`,
      full: [
        String.raw`$\vec d\cdot\vec n=(1,0,1)\cdot(1,2,2)=3$; $|\vec d|=\sqrt2$, $|\vec n|=3$.`,
        String.raw`$\sin\alpha=\dfrac{3}{3\sqrt2}=\dfrac{1}{\sqrt2}$.`,
        String.raw`$\alpha=45^\circ$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון שנפח הפירמידה $SABC$ הוא $18$. מצאו את $S$, ורשמו כתשובה את שיעור ה-$x$ שלה.`,
      hints: [
        String.raw`מהנפח ומשטח הבסיס מצאו את גובה הפירמידה: $V=\tfrac13\cdot S_{ABC}\cdot h$.`,
        String.raw`$h=6$. נקודה כללית על $\ell$: $S(1+t,\ 2,\ 2+t)$. כתבו את מרחקה מהמישור $ABC$ בעזרת $t$.`,
        String.raw`$\dfrac{|3t|}{3}=6$. בחרו את הפתרון שעבורו כל שיעורי $S$ חיוביים.`,
      ],
      check: { kind: 'numeric', answer: 7, verify: '1+root("1/3*9*abs(dot([1,2,2],[1+x,2,2+x])-9)/norm([1,2,2])-18", 0, 20)' },
      short: String.raw`$h=\dfrac{3\cdot 18}{9}=6$; מרחק $S(1+t,2,2+t)$ מהמישור הוא $|t|=6$; שיעורים חיוביים: $t=6$, $S(7,2,8)$, כלומר $x=7$.`,
      full: [
        String.raw`$18=\tfrac13\cdot 9\cdot h\ \Rightarrow\ h=6$. הגובה הוא מרחק $S$ מהמישור $ABC$.`,
        String.raw`$S(1+t,\ 2,\ 2+t)$. מרחקה מהמישור: $\dfrac{|(1+t)+4+2(2+t)-9|}{3}=\dfrac{|3t|}{3}=|t|$.`,
        String.raw`$|t|=6\ \Rightarrow\ t=6$ או $t=-6$.`,
        String.raw`$t=-6$ נותן $(-5,2,-4)$, שיעורים שליליים; $t=6$ נותן $S(7,2,8)$. שיעור ה-$x$ הוא $7$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`$H$ היא עקב הגובה מ-$S$ למישור $ABC$. מצאו את $H$, וחשבו את אורך הקטע $HC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הגובה מונח על הישר שעובר דרך $S$ וכיוונו הנורמל למישור: $\underline{x}=(7,2,8)+r(1,2,2)$.`,
        String.raw`הציבו את הישר במשוואת המישור כדי למצוא את $r$, ואחר כך את $H$.`,
      ],
      check: { kind: 'numeric', answer: 8.485281374, verify: 'norm([7,2,8]-(dot([7,2,8],[1,2,2])-9)/dot([1,2,2],[1,2,2])*[1,2,2]-[5,4,-2])' },
      short: String.raw`הישר $(7,2,8)+r(1,2,2)$ פוגש את המישור ב-$r=-2$: $H(5,-2,4)$; $\overrightarrow{HC}=(0,6,-6)$, $HC=6\sqrt2\approx 8.49$.`,
      full: [
        String.raw`הישר דרך $S$ המאונך למישור: $(7+r,\ 2+2r,\ 8+2r)$.`,
        String.raw`הצבה במישור: $(7+r)+2(2+2r)+2(8+2r)-9=0\ \Rightarrow\ 18+9r=0\ \Rightarrow\ r=-2$.`,
        String.raw`$H(5,-2,4)$. בדיקה: $5-4+8-9=0$.`,
        String.raw`$\overrightarrow{HC}=(5-5,\ 4-(-2),\ -2-4)=(0,6,-6)$, $HC=\sqrt{36+36}=6\sqrt2\approx 8.49$.`,
        String.raw`בדיקה: $AH=|(4,-4,2)|=6=SH$, בהתאמה לזווית $45^\circ$ מסעיף ג; ו-$\overrightarrow{AH}=2\overrightarrow{AB}$, כלומר $H$ על המשך $AB$.`,
      ],
    },
  ],
};

/* ---------- 12 ---------- */

const BOX12: Record<string, P3> = { ...box(4, 4, 8), K: [4, 4, 4] };

const e12: Exercise = {
  id: 'vbx-12',
  level: 3,
  topicId: T,
  subtopicIds: [PLANE, LINE, DIST, ANGP, SYS],
  intro: String.raw`התיבה $ABCDA'B'C'D'$ מונחת במערכת צירים כך ש-$A(0,0,0)$, $B(4,0,0)$, $D(0,4,0)$ ו-$A'(0,0,8)$. הנקודה $K$ היא אמצע המקצוע $CC'$ (ראו שרטוט; מודגש המשולש $BDK$).`,
  diagram: space(BOX12, {
    segments: [...BOX_EDGES, { from: 'B', to: 'D', dashed: true, accent: true }, { from: 'B', to: 'K', accent: true }, { from: 'D', to: 'K', dashed: true, accent: true }],
    dots: ['K'],
  }),
  solutionDiagram: space(
    { ...BOX12, P: [3, 3, 2], O: [2, 2, 0] },
    {
      segments: [
        ...BOX_EDGES,
        { from: 'B', to: 'D', dashed: true, accent: true },
        { from: 'B', to: 'K', accent: true },
        { from: 'D', to: 'K', dashed: true, accent: true },
        { from: 'A', to: "C'", dashed: true },
        { from: "A'", to: 'C', dashed: true },
        { from: 'O', to: 'K', dashed: true, accent: true },
      ],
      dots: ['K', 'P', 'O'],
    },
  ),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המישור $BDK$?`,
      hints: [String.raw`$K(4,4,4)$. מצאו נורמל שמאונך ל-$\overrightarrow{BD}=(-4,4,0)$ ול-$\overrightarrow{BK}=(0,4,4)$.`, String.raw`מהתנאי הראשון $a=b$, ומהשני $c=-b$.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x+y+z-4=0$`, String.raw`$x+y-z+4=0$`, String.raw`$x+y-2z-4=0$`, String.raw`$x+y-z-4=0$`],
        correct: 3,
      },
      short: String.raw`$\vec n=(1,1,-1)$, והצבת $B(4,0,0)$ נותנת $x+y-z-4=0$.`,
      full: [
        String.raw`$C(4,4,0)$, $C'(4,4,8)$, ולכן $K(4,4,4)$.`,
        String.raw`$\overrightarrow{BD}=(-4,4,0)$, $\overrightarrow{BK}=(0,4,4)$. $\vec n=(a,b,c)$: $-4a+4b=0\ \Rightarrow\ a=b$; $4b+4c=0\ \Rightarrow\ c=-b$.`,
        String.raw`בוחרים $\vec n=(1,1,-1)$. הצבת $B(4,0,0)$: $4+d=0$, $d=-4$.`,
        String.raw`המישור: $x+y-z-4=0$. בדיקה: $D$: $0+4-0-4=0$; $K$: $4+4-4-4=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו שאלכסון התיבה $AC'$ מקביל למישור $BDK$ ואינו מוכל בו.`,
      hints: [String.raw`ישר מקביל למישור (או מוכל בו) כאשר וקטור הכיוון שלו מאונך לנורמל של המישור.`, String.raw`כדי לשלול הכלה, הציבו נקודה אחת של הישר (למשל $A$) במשוואת המישור.`],
      check: { kind: 'self' },
      short: String.raw`$\overrightarrow{AC'}\cdot\vec n=(4,4,8)\cdot(1,1,-1)=0$, ו-$A(0,0,0)$ אינה במישור ($-4\neq 0$): מקביל ולא מוכל.`,
      full: [
        String.raw`$\overrightarrow{AC'}=(4,4,8)$.`,
        String.raw`$\overrightarrow{AC'}\cdot\vec n=4+4-8=0$, ולכן הישר $AC'$ מקביל למישור או מוכל בו.`,
        String.raw`הצבת $A(0,0,0)$ במשוואת המישור: $0+0-0-4=-4\neq 0$, ולכן $A$ אינה במישור והישר אינו מוכל בו.`,
        String.raw`הסבר גאומטרי: אם $O$ אמצע $AC$ (וגם אמצע $BD$), אז $OK$ קטע אמצעים במשולש $ACC'$, ולכן $OK\parallel AC'$, ו-$OK$ מוכל במישור $BDK$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את המרחק בין הישר $AC'$ למישור $BDK$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הישר מקביל למישור, ולכן מספיק לחשב את המרחק של נקודה אחת שלו מהמישור.`, String.raw`בחרו את $A(0,0,0)$.`],
      check: { kind: 'numeric', answer: 2.309401077, verify: 'abs(dot(cross([-4,4,0],[0,4,4]),[0-4,0,0]))/norm(cross([-4,4,0],[0,4,4]))' },
      short: String.raw`מרחק $A(0,0,0)$ מהמישור: $\dfrac{|-4|}{\sqrt3}=\dfrac{4}{\sqrt3}\approx 2.31$.`,
      full: [
        String.raw`כל נקודות הישר $AC'$ באותו מרחק מהמישור, ולכן נחשב את מרחק $A$.`,
        String.raw`$d=\dfrac{|0+0-0-4|}{\sqrt{1+1+1}}=\dfrac{4}{\sqrt3}\approx 2.31$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את הזווית בין המישור $BDK$ למישור הבסיס $ABCD$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הנורמל של הבסיס ($z=0$) הוא $(0,0,1)$.`, String.raw`$\cos\alpha=\dfrac{|(1,1,-1)\cdot(0,0,1)|}{\sqrt3\cdot 1}$.`],
      check: { kind: 'numeric', answer: 54.73561032, tol: 0.05, verify: 'acos(abs(dot(cross([-4,4,0],[0,4,4]),[0,0,1]))/norm(cross([-4,4,0],[0,4,4])))*180/pi' },
      short: String.raw`$\cos\alpha=\dfrac{|-1|}{\sqrt3}$, ולכן $\alpha\approx 54.74^\circ$.`,
      full: [
        String.raw`$\vec n_1=(1,1,-1)$, $\vec n_2=(0,0,1)$.`,
        String.raw`$\cos\alpha=\dfrac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\,|\vec n_2|}=\dfrac{1}{\sqrt3}\approx 0.5774$.`,
        String.raw`$\alpha\approx 54.74^\circ$. (בדיקה גאומטרית: $\tan\alpha=\dfrac{CK}{OC}=\dfrac{4}{2\sqrt2}=\sqrt2$.)`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`האלכסון $A'C$ חותך את המישור $BDK$ בנקודה $P$. חשבו את היחס $\dfrac{A'P}{PC}$.`,
      hints: [
        String.raw`כתבו הצגה פרמטרית של $A'C$: $\underline{x}=(0,0,8)+s(4,4,-8)$, כך ש-$s=0$ ב-$A'$ ו-$s=1$ ב-$C$.`,
        String.raw`הציבו במשוואת המישור ומצאו את $s$. היחס המבוקש הוא $\dfrac{s}{1-s}$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'root("4*x+4*x-(8-8*x)-4", 0, 1)/(1-root("4*x+4*x-(8-8*x)-4", 0, 1))' },
      short: String.raw`$(4s,4s,8-8s)$ במישור: $16s-12=0$, $s=\tfrac34$, $P(3,3,2)$; $\dfrac{A'P}{PC}=\dfrac{3/4}{1/4}=3$.`,
      full: [
        String.raw`$\overrightarrow{A'C}=(4,4,-8)$. נקודה על האלכסון: $(4s,\ 4s,\ 8-8s)$, $0\le s\le 1$.`,
        String.raw`הצבה במישור $x+y-z-4=0$: $4s+4s-(8-8s)-4=0\ \Rightarrow\ 16s=12\ \Rightarrow\ s=\tfrac34$.`,
        String.raw`$P(3,3,2)$. בדיקה: $3+3-2-4=0$.`,
        String.raw`$A'P=\tfrac34\,A'C$ ו-$PC=\tfrac14\,A'C$, ולכן $\dfrac{A'P}{PC}=3$.`,
      ],
    },
  ],
};

export const vecBagrutMix: ExerciseSet = {
  id: 'vec-bagrut-mix',
  questionnaire: '35582',
  title: 'וקטורים: סט מסכם',
  topicIds: ['vectors'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
