import type { DiagramSpec, Exercise, ExerciseSet, GeoAngle, GeoSegment, PlotDiagram, Pt } from './types';

/**
 * סט: מקומות גאומטריים – סט מסכם (שאלון 35582, שאלה 1 – גאומטריה אנליטית).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 */

const T = 'analytic-geometry';
const LOCI = 'analytic-loci';
const LIN = 'analytic-lines';
const DIST = 'analytic-distance-division';
const CIR = 'analytic-circle';
const ELL = 'analytic-ellipse';
const PAR = 'analytic-parabola';

type Fn = PlotDiagram['functions'][number];

interface Scene {
  /** Axes window: [x0, x1, y0, y1]. */
  ax: [number, number, number, number];
  points?: Record<string, Pt>;
  circles?: Array<{ center: string | Pt; radius: number; dashed?: boolean }>;
  /** Straight lines given by two end points (the ends are not named). */
  lines?: Array<{ a: Pt; b: Pt; accent?: boolean; dashed?: boolean }>;
  segments?: Array<GeoSegment | [string, string]>;
  angles?: GeoAngle[];
  labels?: Array<{ at: string | Pt; text: string; dx?: number; dy?: number }>;
  /** Points drawn without a dot. */
  noDots?: string[];
  /** Points drawn without their name. */
  hide?: string[];
}

/** A geo diagram on a pair of axes (equal scale, so a circle stays a circle). */
function scene(s: Scene): DiagramSpec {
  const [x0, x1, y0, y1] = s.ax;
  const points: Record<string, Pt> = { x: [x1, 0], y: [0, y1], ax0: [x0, 0], ay0: [0, y0], ...(s.points ?? {}) };
  const hide = ['ax0', 'ay0', ...(s.hide ?? [])];
  const segments: Array<GeoSegment | [string, string]> = [
    ['ax0', 'x'],
    ['ay0', 'y'],
  ];
  (s.lines ?? []).forEach((line, i) => {
    points[`la${i}`] = line.a;
    points[`lb${i}`] = line.b;
    hide.push(`la${i}`, `lb${i}`);
    segments.push({ from: `la${i}`, to: `lb${i}`, accent: line.accent, dashed: line.dashed });
  });
  segments.push(...(s.segments ?? []));
  const skip = new Set(s.noDots ?? []);
  return {
    kind: 'geo',
    points,
    segments,
    circles: s.circles,
    angles: s.angles,
    labels: s.labels,
    hideNames: hide,
    dots: Object.keys(s.points ?? {}).filter((name) => !skip.has(name)),
  };
}

/** A plot window with equal scale on both axes. */
function win(x0: number, x1: number, y0: number): Pick<PlotDiagram, 'xRange' | 'yRange'> {
  return { xRange: [x0, x1], yRange: [y0, y0 + ((x1 - x0) * 206) / 284] };
}

/** The two halves of the ellipse x²/a2 + y²/b2 = 1. */
function ellipse(a2: number, b2: number, dashed = false): Fn[] {
  const a = Math.sqrt(a2);
  return [
    { expr: `sqrt(max(0,${b2}*(1-x^2/${a2})))`, domain: [-a, a], dashed },
    { expr: `-sqrt(max(0,${b2}*(1-x^2/${a2})))`, domain: [-a, a], dashed },
  ];
}

/** The two halves of the circle with centre (cx, 0) and radius r. */
function circleX(cx: number, r: number, dashed = false): Fn[] {
  return [
    { expr: `sqrt(max(0,${r * r}-(x-(${cx}))^2))`, domain: [cx - r, cx + r], dashed },
    { expr: `-sqrt(max(0,${r * r}-(x-(${cx}))^2))`, domain: [cx - r, cx + r], dashed },
  ];
}

/** The two branches of y² = c·x on [0, to]. */
function branches(c: number, to: number): Fn[] {
  return [
    { expr: `sqrt(${c}*x)`, domain: [0, to] },
    { expr: `-sqrt(${c}*x)`, domain: [0, to] },
  ];
}

function pt(x: number, y: number, label?: string) {
  return { x, y, label };
}

/* ---------- 1–4: צעד אחד ---------- */

const e1: Exercise = {
  id: 'agx-1',
  level: 1,
  topicId: T,
  subtopicIds: [LOCI, LIN],
  intro: String.raw`נתונות הנקודות $A(-1,4)$ ו-$B(5,-2)$ (ראו שרטוט).`,
  diagram: { kind: 'plot', ...win(-6, 10, -5), functions: [], points: [pt(-1, 4, 'A(−1, 4)'), pt(5, -2, 'B(5, −2)')] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-6, 10, -5),
    functions: [
      { expr: 'x-1', domain: [-3.5, 7.2] },
      { expr: '-x+3', domain: [-1, 5], dashed: true },
    ],
    points: [pt(-1, 4, 'A'), pt(5, -2, 'B'), pt(2, 1, '(2, 1)')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המקום הגאומטרי של כל הנקודות $P(x,y)$ שמרחקן מ-$A$ שווה למרחקן מ-$B$?`,
      hints: [
        String.raw`כתבו את התנאי $PA=PB$ בעזרת נוסחת המרחק, והעלו בריבוע את שני האגפים.`,
        String.raw`$(x+1)^2+(y-4)^2=(x-5)^2+(y+2)^2$. פתחו סוגריים: האיברים $x^2$ ו-$y^2$ מצטמצמים ונשארת משוואת ישר.`,
      ],
      check: { kind: 'choice', options: [String.raw`$y=-x+3$`, String.raw`$y=x+1$`, String.raw`$y=x-1$`, String.raw`$y=-x+1$`], correct: 2 },
      short: String.raw`$PA^2=PB^2$ נותן $12x-12y-12=0$, כלומר הישר $y=x-1$ (האנך האמצעי ל-$AB$).`,
      full: [
        String.raw`התנאי: $PA=PB$, כלומר $(x+1)^2+(y-4)^2=(x-5)^2+(y+2)^2$.`,
        String.raw`פותחים סוגריים: $x^2+2x+1+y^2-8y+16=x^2-10x+25+y^2+4y+4$.`,
        String.raw`מצמצמים: $2x-8y+17=-10x+4y+29$, כלומר $12x-12y-12=0$.`,
        String.raw`המקום הגאומטרי הוא הישר $y=x-1$.`,
        String.raw`בדיקה: זהו האנך האמצעי לקטע $AB$. אמצע $AB$ הוא $(2,1)$ והוא על הישר; שיפוע $AB$ הוא $-1$, ומכפלת השיפועים $-1\cdot 1=-1$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'agx-2',
  level: 1,
  topicId: T,
  subtopicIds: [LOCI, CIR, DIST],
  intro: String.raw`נתונים המעגל $x^2+y^2=36$ והנקודה $A(10,0)$. הנקודה $P$ נעה על המעגל, ו-$M$ היא אמצע הקטע $AP$ (ראו שרטוט).`,
  diagram: scene({
    ax: [-8, 12, -8, 8],
    points: { A: [10, 0], P: [-3.6, 4.8], M: [3.2, 2.4] },
    circles: [{ center: [0, 0], radius: 6 }],
    segments: [['A', 'P']],
  }),
  solutionDiagram: scene({
    ax: [-8, 12, -8, 8],
    points: { A: [10, 0], P: [-3.6, 4.8], M: [3.2, 2.4], K: [5, 0] },
    circles: [
      { center: [0, 0], radius: 6 },
      { center: 'K', radius: 3, dashed: true },
    ],
    segments: [['A', 'P']],
    hide: ['K'],
    labels: [{ at: 'K', text: '(5, 0)', dx: 0, dy: 18 }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המקום הגאומטרי של הנקודות $M$?`,
      hints: [
        String.raw`סמנו $M(x,y)$ ובטאו את שיעורי $P$ בעזרת $x$ ו-$y$ לפי נוסחת אמצע קטע.`,
        String.raw`$x=\dfrac{x_P+10}{2}$ ו-$y=\dfrac{y_P}{2}$, ולכן $P(2x-10,\,2y)$. הנקודה $P$ על המעגל: הציבו את שיעוריה במשוואת המעגל.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$(x-5)^2+y^2=36$`, String.raw`$(x-5)^2+y^2=9$`, String.raw`$x^2+y^2=9$`, String.raw`$(x-10)^2+y^2=9$`],
        correct: 1,
      },
      short: String.raw`$P(2x-10,2y)$ על המעגל: $(2x-10)^2+4y^2=36$, כלומר $(x-5)^2+y^2=9$.`,
      full: [
        String.raw`נסמן $M(x,y)$. $M$ אמצע $AP$: $x=\dfrac{x_P+10}{2}$, $y=\dfrac{y_P+0}{2}$.`,
        String.raw`מכאן $x_P=2x-10$ ו-$y_P=2y$.`,
        String.raw`$P$ על המעגל $x^2+y^2=36$: $(2x-10)^2+(2y)^2=36$.`,
        String.raw`מחלקים ב-$4$: $(x-5)^2+y^2=9$.`,
        String.raw`המקום הגאומטרי הוא מעגל שמרכזו $(5,0)$ (אמצע הקטע שבין $A$ למרכז המעגל הנתון) ורדיוסו $3$ (מחצית הרדיוס הנתון).`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'agx-3',
  level: 1,
  topicId: T,
  subtopicIds: [LOCI, LIN],
  intro: String.raw`נתון הישר $3x+4y=10$ (ראו שרטוט). המקום הגאומטרי של כל הנקודות שמרחקן מהישר הנתון הוא $3$ מורכב משני ישרים, שמשוואותיהם מהצורה $3x+4y=c$.`,
  diagram: { kind: 'plot', ...win(-8, 12, -6), functions: [{ expr: '(10-3*x)/4', domain: [-7.5, 11.5] }], labels: [{ at: [-4.6, 7.4], text: '3x + 4y = 10' }] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-8, 12, -6),
    functions: [
      { expr: '(10-3*x)/4', domain: [-7.5, 11.5] },
      { expr: '(25-3*x)/4', domain: [-2.5, 11.5], dashed: true },
      { expr: '(-5-3*x)/4', domain: [-7.5, 6], dashed: true },
    ],
    labels: [
      { at: [8.6, 2.4], text: 'c = 25' },
      { at: [-5, -0.6], text: 'c = −5' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הערך הגדול מבין שני הערכים של $c$.`,
      hints: [
        String.raw`מרחק נקודה $(x,y)$ מהישר $3x+4y-10=0$ הוא $\dfrac{|3x+4y-10|}{\sqrt{3^2+4^2}}$.`,
        String.raw`דרשו שהמרחק יהיה $3$: $|3x+4y-10|=15$. לערך המוחלט יש שתי אפשרויות.`,
      ],
      check: { kind: 'numeric', answer: 25, verify: '10+3*sqrt(3^2+4^2)' },
      short: String.raw`$\dfrac{|3x+4y-10|}{5}=3\Rightarrow 3x+4y=25$ או $3x+4y=-5$. הערך הגדול: $c=25$.`,
      full: [
        String.raw`נסמן נקודה במקום הגאומטרי ב-$(x,y)$. מרחקה מהישר $3x+4y-10=0$: $d=\dfrac{|3x+4y-10|}{\sqrt{9+16}}=\dfrac{|3x+4y-10|}{5}$.`,
        String.raw`דורשים $d=3$: $|3x+4y-10|=15$.`,
        String.raw`אפשרות ראשונה: $3x+4y-10=15$, כלומר $3x+4y=25$.`,
        String.raw`אפשרות שנייה: $3x+4y-10=-15$, כלומר $3x+4y=-5$.`,
        String.raw`המקום הגאומטרי הוא שני ישרים מקבילים לישר הנתון, משני צדדיו. הערך הגדול הוא $c=25$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'agx-4',
  level: 1,
  topicId: T,
  subtopicIds: [LOCI, CIR, DIST],
  intro: String.raw`נתונות הנקודות $A(-3,2)$ ו-$B(5,8)$ (ראו שרטוט). המקום הגאומטרי של כל הנקודות $P$ שעבורן $\angle APB=90^\circ$ הוא מעגל (בלי הנקודות $A$ ו-$B$ עצמן).`,
  diagram: scene({
    ax: [-6, 8, -1.5, 11.5],
    points: { A: [-3, 2], B: [5, 8] },
    labels: [
      { at: 'A', text: '(−3, 2)', dx: -4, dy: 18 },
      { at: 'B', text: '(5, 8)', dx: 4, dy: 18 },
    ],
  }),
  solutionDiagram: scene({
    ax: [-6, 8, -1.5, 11.5],
    points: { A: [-3, 2], B: [5, 8], M: [1, 5], P: [1, 10] },
    circles: [{ center: 'M', radius: 5 }],
    segments: [{ from: 'A', to: 'B', dashed: true }, ['A', 'P'], ['P', 'B']],
    angles: [{ at: 'P', from: 'A', to: 'B', right: true }],
    labels: [{ at: 'M', text: '(1, 5)', dx: 10, dy: 16 }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את רדיוס המעגל.`,
      hints: [
        String.raw`זווית היקפית של $90^\circ$ נשענת על קוטר. מהו הקוטר של המעגל כאן?`,
        String.raw`הקטע $AB$ הוא קוטר: חשבו את אורכו בנוסחת המרחק וחלקו ב-$2$.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: 'sqrt((5-(-3))^2+(8-2)^2)/2' },
      short: String.raw`$AB$ קוטר: $AB=\sqrt{8^2+6^2}=10$, ולכן $R=5$.`,
      full: [
        String.raw`זווית היקפית בת $90^\circ$ נשענת על קוטר, ולכן כל נקודה $P$ שעבורה $\angle APB=90^\circ$ נמצאת על המעגל שקוטרו $AB$.`,
        String.raw`$AB=\sqrt{(5-(-3))^2+(8-2)^2}=\sqrt{64+36}=10$.`,
        String.raw`$R=\dfrac{AB}{2}=5$.`,
        String.raw`מרכז המעגל הוא אמצע $AB$, $(1,5)$, ומשוואתו $(x-1)^2+(y-5)^2=25$.`,
      ],
    },
  ],
};

/* ---------- 5–8: שניים-שלושה סעיפים ---------- */

const e5: Exercise = {
  id: 'agx-5',
  level: 2,
  topicId: T,
  subtopicIds: [LOCI, CIR, DIST],
  intro: String.raw`נתונות הנקודות $A(-2,0)$ ו-$B(4,0)$ (ראו שרטוט). מתבוננים במקום הגאומטרי של כל הנקודות $P(x,y)$ שמרחקן מ-$A$ גדול פי $2$ ממרחקן מ-$B$.`,
  diagram: scene({
    ax: [-4, 12, -6, 6],
    points: { A: [-2, 0], B: [4, 0] },
    labels: [
      { at: 'A', text: '(−2, 0)', dx: 0, dy: 18 },
      { at: 'B', text: '(4, 0)', dx: 0, dy: 18 },
    ],
  }),
  solutionDiagram: scene({
    ax: [-4, 12, -6, 6],
    points: { A: [-2, 0], B: [4, 0], M: [6, 0], C: [2, 0], D: [10, 0] },
    circles: [{ center: 'M', radius: 4 }],
    labels: [
      { at: 'M', text: '(6, 0)', dx: 0, dy: 18 },
      { at: 'D', text: '(10, 0)', dx: 4, dy: 18 },
      { at: 'C', text: '(2, 0)', dx: -6, dy: 18 },
    ],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המקום הגאומטרי?`,
      hints: [
        String.raw`התנאי הוא $PA=2\cdot PB$. כתבו אותו בנוסחת המרחק והעלו בריבוע (שימו לב: $2^2=4$).`,
        String.raw`$(x+2)^2+y^2=4\left[(x-4)^2+y^2\right]$. פתחו סוגריים, העבירו אגפים וחלקו ב-$3$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$x^2+y^2-12x+20=0$`, String.raw`$x^2+y^2-20x+28=0$`, String.raw`$x^2+y^2+12x+20=0$`, String.raw`$x=1$`],
        correct: 0,
      },
      short: String.raw`$(x+2)^2+y^2=4[(x-4)^2+y^2]$ מצטמצם ל-$x^2+y^2-12x+20=0$.`,
      full: [
        String.raw`התנאי: $PA=2PB$, כלומר $PA^2=4PB^2$.`,
        String.raw`$(x+2)^2+y^2=4\left[(x-4)^2+y^2\right]$.`,
        String.raw`$x^2+4x+4+y^2=4x^2-32x+64+4y^2$.`,
        String.raw`$0=3x^2+3y^2-36x+60$, ולאחר חלוקה ב-$3$: $x^2+y^2-12x+20=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`המקום הגאומטרי הוא מעגל. מצאו את רדיוסו.`,
      hints: [String.raw`השלימו לריבוע את האיברים עם $x$.`, String.raw`$x^2-12x=(x-6)^2-36$.`],
      check: { kind: 'numeric', answer: 4, verify: '((2*4-(-2))/(2-1)-(2*4+(-2))/(2+1))/2' },
      short: String.raw`$(x-6)^2+y^2=16$: מרכז $(6,0)$ ורדיוס $R=4$.`,
      full: [
        String.raw`$x^2-12x+y^2+20=0$.`,
        String.raw`משלימים לריבוע: $(x-6)^2-36+y^2+20=0$, כלומר $(x-6)^2+y^2=16$.`,
        String.raw`זהו מעגל שמרכזו $(6,0)$ ורדיוסו $R=4$.`,
        String.raw`בדיקה: המעגל חותך את ציר ה-$x$ ב-$(2,0)$ וב-$(10,0)$. עבור $(2,0)$: $PA=4$, $PB=2$; עבור $(10,0)$: $PA=12$, $PB=6$. בשני המקרים $PA=2PB$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו המרחק הגדול ביותר האפשרי בין הנקודה $A$ לנקודה שעל המקום הגאומטרי?`,
      hints: [
        String.raw`הנקודה $A$ נמצאת מחוץ למעגל. הנקודה הרחוקה ביותר ממנה על המעגל נמצאת על הישר שעובר דרך $A$ ודרך המרכז, מעברו השני של המרכז.`,
        String.raw`המרחק הגדול ביותר הוא מרחק $A$ מהמרכז ועוד הרדיוס.`,
      ],
      check: { kind: 'numeric', answer: 12, verify: '(6-(-2))+sqrt(6^2-20)' },
      short: String.raw`מרחק $A$ מהמרכז $(6,0)$ הוא $8$, ולכן המרחק הגדול ביותר הוא $8+4=12$ (בנקודה $(10,0)$).`,
      full: [
        String.raw`מרכז המעגל $M(6,0)$ ורדיוסו $4$. $AM=6-(-2)=8>4$, כלומר $A$ מחוץ למעגל.`,
        String.raw`הנקודה הרחוקה ביותר מ-$A$ על המעגל נמצאת על המשך הקטע $AM$ מעבר ל-$M$: זו הנקודה $(10,0)$.`,
        String.raw`המרחק: $AM+R=8+4=12$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'agx-6',
  level: 2,
  topicId: T,
  subtopicIds: [LOCI, ELL, CIR, DIST],
  intro: String.raw`הנקודה $P$ נעה על המעגל $x^2+y^2=64$. מהנקודה $P$ מורידים אנך לציר ה-$x$, והוא פוגש את הציר בנקודה $Q$. הנקודה $M$ נמצאת על הקטע $PQ$ ומקיימת $QM:MP=3:1$ (ראו שרטוט).`,
  diagram: scene({
    ax: [-10, 10, -10, 10],
    points: { P: [-5.6, 5.713], Q: [-5.6, 0], M: [-5.6, 4.285] },
    circles: [{ center: [0, 0], radius: 8 }],
    segments: [['P', 'Q']],
  }),
  solutionDiagram: {
    kind: 'plot',
    ...win(-12, 12, -8.7),
    functions: [{ expr: 'x', domain: [-2, 8] }, ...ellipse(64, 36), ...circleX(0, 8, true)],
    points: [pt(4.8, 4.8, 'M'), pt(4.8, 6.4, 'P'), pt(4.8, 0, 'Q')],
    labels: [{ at: [8.6, 8], text: 'y = x' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המקום הגאומטרי של הנקודות $M$?`,
      hints: [
        String.raw`סמנו $M(x,y)$. שיעור ה-$x$ של $P$ שווה לזה של $M$. מה הקשר בין שיעורי ה-$y$ שלהן?`,
        String.raw`$y_M=\dfrac34y_P$, כלומר $P\left(x,\dfrac43y\right)$. הציבו את שיעורי $P$ במשוואת המעגל.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\dfrac{x^2}{64}+\dfrac{y^2}{48}=1$`, String.raw`$\dfrac{x^2}{36}+\dfrac{y^2}{64}=1$`, String.raw`$x^2+y^2=36$`, String.raw`$\dfrac{x^2}{64}+\dfrac{y^2}{36}=1$`],
        correct: 3,
      },
      short: String.raw`$P\left(x,\dfrac43y\right)$ על המעגל: $x^2+\dfrac{16}{9}y^2=64$, כלומר האליפסה $\dfrac{x^2}{64}+\dfrac{y^2}{36}=1$.`,
      full: [
        String.raw`נסמן $M(x,y)$. הקטע $PQ$ מאונך לציר ה-$x$, ולכן $x_P=x_Q=x$ ו-$y_Q=0$.`,
        String.raw`$QM:MP=3:1$, ולכן $QM=\dfrac34QP$, כלומר $y=\dfrac34y_P$ ומכאן $y_P=\dfrac43y$.`,
        String.raw`הנקודה $P\left(x,\dfrac43y\right)$ על המעגל: $x^2+\dfrac{16}{9}y^2=64$.`,
        String.raw`מחלקים ב-$64$: $\dfrac{x^2}{64}+\dfrac{y^2}{36}=1$. המקום הגאומטרי הוא אליפסה קנונית עם $a=8$, $b=6$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`באחד המצבים הנקודה $M$ נמצאת ברביע הראשון, במרחקים שווים משני הצירים. מצאו את שיעור ה-$x$ של $M$ במצב הזה.`,
      hints: [
        String.raw`נקודה ברביע הראשון שמרחקיה משני הצירים שווים נמצאת על הישר $y=x$.`,
        String.raw`הציבו $y=x$ במשוואת המקום הגאומטרי: $\dfrac{x^2}{64}+\dfrac{x^2}{36}=1$.`,
      ],
      check: { kind: 'numeric', answer: 4.8, verify: 'sqrt(1/(1/64+(4/3)^2/64))' },
      short: String.raw`$y=x$: $\dfrac{x^2}{64}+\dfrac{x^2}{36}=1\Rightarrow x^2=\dfrac{2304}{100}\Rightarrow x=4.8$.`,
      full: [
        String.raw`מרחקי $M$ מהצירים הם $|x|$ ו-$|y|$. ברביע הראשון התנאי הוא $y=x$.`,
        String.raw`מציבים במשוואת האליפסה: $\dfrac{x^2}{64}+\dfrac{x^2}{36}=1$.`,
        String.raw`מכנה משותף $576$: $9x^2+16x^2=576\Rightarrow x^2=\dfrac{576}{25}$.`,
        String.raw`$x=\dfrac{24}{5}=4.8$, כלומר $M(4.8,\,4.8)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הקטע $MP$ במצב שתואר בסעיף ב.`,
      hints: [String.raw`מצאו את שיעור ה-$y$ של $P$: לפי סעיף א, $y_P=\dfrac43y_M$.`, String.raw`$M$ ו-$P$ נמצאות על אותו ישר אנכי, ולכן $MP=y_P-y_M$.`],
      check: { kind: 'numeric', answer: 1.6, verify: 'sqrt(64-1/(1/64+(4/3)^2/64))/4' },
      short: String.raw`$y_P=\dfrac43\cdot 4.8=6.4$, ולכן $MP=6.4-4.8=1.6$.`,
      full: [
        String.raw`$y_P=\dfrac43y_M=\dfrac43\cdot 4.8=6.4$, כלומר $P(4.8,\,6.4)$.`,
        String.raw`בדיקה: $P$ על המעגל, $4.8^2+6.4^2=23.04+40.96=64$.`,
        String.raw`$MP=y_P-y_M=6.4-4.8=1.6$ (ואכן $QM:MP=4.8:1.6=3:1$).`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'agx-7',
  level: 2,
  topicId: T,
  subtopicIds: [LOCI, PAR, CIR, LIN],
  intro: String.raw`נתונה הפרבולה $y^2=8x$. הנקודה $F$ היא מוקד הפרבולה (ראו שרטוט). מעגל שמרכזו $F$ משיק למדריך של הפרבולה.`,
  diagram: { kind: 'plot', ...win(-5, 9, -5.08), functions: branches(8, 3.2), points: [pt(2, 0, 'F')] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-5, 9, -5.08),
    functions: [{ expr: 'x+2', domain: [-3.5, 3] }, ...branches(8, 3.2), ...circleX(2, 4)],
    points: [pt(2, 0, 'F'), pt(2, 4, 'A(2, 4)'), pt(-2, 0, 'B')],
    asymptotes: [{ x: -2 }],
    labels: [{ at: [-3.4, -4.4], text: 'x = −2' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המעגל?`,
      hints: [
        String.raw`בפרבולה $y^2=2px$ המוקד הוא $\left(\dfrac p2,0\right)$ והמדריך הוא $x=-\dfrac p2$.`,
        String.raw`רדיוס המעגל שווה למרחק המרכז מהישר שהמעגל משיק לו.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$(x-2)^2+y^2=4$`, String.raw`$(x-4)^2+y^2=16$`, String.raw`$(x-2)^2+y^2=16$`, String.raw`$(x+2)^2+y^2=16$`],
        correct: 2,
      },
      short: String.raw`$p=4$: $F(2,0)$, מדריך $x=-2$, $R=2-(-2)=4$, ולכן $(x-2)^2+y^2=16$.`,
      full: [
        String.raw`$2p=8$, ולכן $p=4$. המוקד $F(2,0)$ והמדריך $x=-2$.`,
        String.raw`המעגל משיק למדריך, ולכן רדיוסו שווה למרחק המרכז $F$ מהמדריך: $R=2-(-2)=4$.`,
        String.raw`משוואת המעגל: $(x-2)^2+y^2=16$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`המעגל והפרבולה נחתכים בנקודה $A$ שברביע הראשון. מצאו את שיעור ה-$y$ של $A$.`,
      hints: [String.raw`הציבו $y^2=8x$ במשוואת המעגל.`, String.raw`מתקבל $x^2+4x-12=0$. זכרו שבפרבולה $x\ge 0$.`],
      check: { kind: 'numeric', answer: 4, verify: 'sqrt(8*(-4+sqrt(4^2+4*12))/2)' },
      short: String.raw`$(x-2)^2+8x=16\Rightarrow x^2+4x-12=0\Rightarrow x=2$, ולכן $y=\sqrt{16}=4$.`,
      full: [
        String.raw`מציבים $y^2=8x$ במשוואת המעגל: $(x-2)^2+8x=16$.`,
        String.raw`$x^2-4x+4+8x-16=0\Rightarrow x^2+4x-12=0\Rightarrow (x+6)(x-2)=0$.`,
        String.raw`$x=-6$ נפסל (בפרבולה $x\ge0$), ולכן $x=2$.`,
        String.raw`$y^2=16$, וברביע הראשון $y=4$. כלומר $A(2,4)$.`,
        String.raw`הערה: לפי הגדרת הפרבולה, מרחק $A$ מהמוקד שווה למרחקה מהמדריך: $2+2=4=R$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`המשיק לפרבולה בנקודה $A$ חותך את ציר ה-$x$ בנקודה $B$. חשבו את שטח המשולש $ABF$.`,
      hints: [
        String.raw`משוואת המשיק לפרבולה $y^2=2px$ בנקודה $(x_0,y_0)$ שעליה: $y\,y_0=p(x+x_0)$.`,
        String.raw`מצאו את $B$ (הציבו $y=0$). בסיס המשולש $BF$ מונח על ציר ה-$x$, והגובה אליו הוא שיעור ה-$y$ של $A$.`,
      ],
      check: { kind: 'numeric', answer: 8, verify: '(2-(-2))*4/2' },
      short: String.raw`המשיק: $4y=4(x+2)$, כלומר $y=x+2$ ו-$B(-2,0)$. $S=\dfrac{BF\cdot y_A}{2}=\dfrac{4\cdot4}{2}=8$.`,
      full: [
        String.raw`המשיק בנקודה $A(2,4)$: $y\cdot 4=4(x+2)$, כלומר $y=x+2$.`,
        String.raw`חיתוך עם ציר ה-$x$: $0=x+2\Rightarrow B(-2,0)$.`,
        String.raw`$BF=2-(-2)=4$, והגובה לצלע $BF$ הוא $y_A=4$.`,
        String.raw`$S_{ABF}=\dfrac{4\cdot 4}{2}=8$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'agx-8',
  level: 2,
  topicId: T,
  subtopicIds: [LOCI, ELL, DIST],
  intro: String.raw`נתונים הנקודה $F(3,0)$ והישר $x=12$ (ראו שרטוט). מתבוננים במקום הגאומטרי של כל הנקודות $P(x,y)$ שמרחקן מהנקודה $F$ שווה למחצית מרחקן מהישר $x=12$.`,
  diagram: { kind: 'plot', ...win(-9, 15, -8.7), functions: [], points: [pt(3, 0, 'F(3, 0)')], asymptotes: [{ x: 12 }], labels: [{ at: [13.4, 7.6], text: 'x = 12' }] },
  solutionDiagram: {
    kind: 'plot',
    ...win(-9, 15, -8.7),
    functions: ellipse(36, 27),
    points: [pt(3, 0, 'F'), pt(-3, 0, 'F′'), pt(3, 4.5, 'P(3, 4.5)')],
    asymptotes: [{ x: 12 }],
    labels: [{ at: [13.4, 7.6], text: 'x = 12' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המקום הגאומטרי?`,
      hints: [
        String.raw`מרחק הנקודה $P(x,y)$ מהישר האנכי $x=12$ הוא $|x-12|$.`,
        String.raw`התנאי: $\sqrt{(x-3)^2+y^2}=\dfrac12|x-12|$. העלו בריבוע וכפלו ב-$4$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\dfrac{x^2}{36}+\dfrac{y^2}{27}=1$`, String.raw`$\dfrac{x^2}{36}+\dfrac{y^2}{9}=1$`, String.raw`$y^2=-18x+135$`, String.raw`$\dfrac{x^2}{144}+\dfrac{y^2}{135}=1$`],
        correct: 0,
      },
      short: String.raw`$4[(x-3)^2+y^2]=(x-12)^2$ מצטמצם ל-$3x^2+4y^2=108$, כלומר $\dfrac{x^2}{36}+\dfrac{y^2}{27}=1$.`,
      full: [
        String.raw`התנאי: $PF=\dfrac12 d$, כאשר $d=|x-12|$ הוא מרחק $P$ מהישר. כלומר $\sqrt{(x-3)^2+y^2}=\dfrac12|x-12|$.`,
        String.raw`מעלים בריבוע וכופלים ב-$4$: $4(x^2-6x+9)+4y^2=x^2-24x+144$.`,
        String.raw`$4x^2-24x+36+4y^2=x^2-24x+144\Rightarrow 3x^2+4y^2=108$.`,
        String.raw`מחלקים ב-$108$: $\dfrac{x^2}{36}+\dfrac{y^2}{27}=1$. המקום הגאומטרי הוא אליפסה קנונית.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הנקודה $P$ נמצאת על המקום הגאומטרי, ברביע הראשון, ושיעור ה-$x$ שלה הוא $3$. מצאו את שיעור ה-$y$ של $P$.`,
      hints: [String.raw`הציבו $x=3$ במשוואה שמצאתם.`, String.raw`אפשר גם בלי המשוואה: $P$ נמצאת בדיוק מעל $F$, ולכן $PF=y_P$, ומרחק $P$ מהישר $x=12$ הוא $9$.`],
      check: { kind: 'numeric', answer: 4.5, verify: '(12-3)/2' },
      short: String.raw`$\dfrac{9}{36}+\dfrac{y^2}{27}=1\Rightarrow y^2=\dfrac{81}{4}\Rightarrow y=4.5$.`,
      full: [
        String.raw`מציבים $x=3$: $\dfrac{9}{36}+\dfrac{y^2}{27}=1\Rightarrow \dfrac{y^2}{27}=\dfrac34\Rightarrow y^2=\dfrac{81}{4}$.`,
        String.raw`ברביע הראשון $y=\dfrac92=4.5$, כלומר $P(3,\,4.5)$.`,
        String.raw`בדיקה מול התנאי: $PF=4.5$, ומרחק $P$ מהישר $x=12$ הוא $12-3=9$. אכן $4.5=\dfrac12\cdot 9$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את סכום המרחקים של הנקודה $P$ מסעיף ב משני המוקדים של המקום הגאומטרי.`,
      hints: [String.raw`מצאו את $c$ מהקשר $c^2=a^2-b^2$. היכן נמצאים המוקדים?`, String.raw`באליפסה סכום המרחקים של כל נקודה משני המוקדים הוא $2a$. אפשר גם לחשב את שני המרחקים ישירות.`],
      check: { kind: 'numeric', answer: 12, verify: 'sqrt((3-3)^2+((12-3)/2)^2)+sqrt((3+3)^2+((12-3)/2)^2)' },
      short: String.raw`$a^2=36$, ולכן הסכום הוא $2a=12$ (ואכן $4.5+7.5=12$).`,
      full: [
        String.raw`$a^2=36$, $b^2=27$, ולכן $c^2=36-27=9$ ו-$c=3$. המוקדים: $(3,0)$ (זו הנקודה $F$) ו-$(-3,0)$.`,
        String.raw`לפי הגדרת האליפסה, סכום המרחקים של כל נקודה שעליה משני המוקדים הוא $2a=12$.`,
        String.raw`בדיקה ישירה: המרחק מ-$(3,0)$ הוא $4.5$, והמרחק מ-$(-3,0)$ הוא $\sqrt{6^2+4.5^2}=\sqrt{56.25}=7.5$. הסכום: $12$.`,
      ],
    },
  ],
};

/* ---------- 9–12: שאלות בסגנון בגרות ---------- */

const e9: Exercise = {
  id: 'agx-9',
  level: 3,
  topicId: T,
  subtopicIds: [LOCI, CIR, LIN, DIST],
  intro: String.raw`נתון המעגל $x^2+y^2=100$, שמרכזו $O$ בראשית הצירים, ונתונה הנקודה $A(8,0)$ שבתוך המעגל. מעבירים דרך $A$ מיתרים של המעגל. הנקודה $M$ היא אמצע של מיתר כזה (בשרטוט מוצג אחד המיתרים).`,
  diagram: scene({
    ax: [-12, 12, -12, 12],
    points: { O: [0, 0], A: [8, 0], C: [9.524, -3.048], D: [3.276, 9.448], M: [6.4, 3.2] },
    circles: [{ center: 'O', radius: 10 }],
    segments: [['C', 'D']],
    hide: ['C', 'D'],
    noDots: ['C', 'D'],
  }),
  solutionDiagram: scene({
    ax: [-12, 12, -12, 12],
    points: { O: [0, 0], A: [8, 0], C: [9.831, 1.831], D: [-1.831, -9.831], M: [4, -4], K: [4, 0], U: [8, 6], V: [8, -6] },
    circles: [
      { center: 'O', radius: 10 },
      { center: 'K', radius: 4, dashed: true },
    ],
    segments: [{ from: 'C', to: 'D', accent: true }, { from: 'O', to: 'M', dashed: true }, ['U', 'V']],
    angles: [{ at: 'M', from: 'O', to: 'A', right: true }],
    hide: ['C', 'D', 'K', 'U', 'V'],
    noDots: ['C', 'D', 'U', 'V'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המקום הגאומטרי של אמצעי המיתרים $M$?`,
      hints: [
        String.raw`קטע שמחבר את מרכז המעגל עם אמצע מיתר מאונך למיתר. לכן $OM\perp AM$.`,
        String.raw`סמנו $M(x,y)$. שיפוע $OM$ הוא $\dfrac yx$ ושיפוע $AM$ הוא $\dfrac{y}{x-8}$. מכפלת השיפועים היא $-1$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$x^2+y^2=16$`, String.raw`$x^2+y^2-8x=0$`, String.raw`$x^2+y^2-16x=0$`, String.raw`$x^2+y^2+8x=0$`],
        correct: 1,
      },
      short: String.raw`$OM\perp AM$: $\dfrac yx\cdot\dfrac{y}{x-8}=-1$, כלומר $x^2+y^2-8x=0$.`,
      full: [
        String.raw`נסמן $M(x,y)$. הקטע ממרכז המעגל לאמצע מיתר מאונך למיתר, והמיתר עובר דרך $A$, ולכן $OM\perp AM$.`,
        String.raw`$m_{OM}=\dfrac{y}{x}$, $m_{AM}=\dfrac{y}{x-8}$.`,
        String.raw`$\dfrac{y}{x}\cdot\dfrac{y}{x-8}=-1\Rightarrow y^2=-x(x-8)$.`,
        String.raw`$x^2+y^2-8x=0$. (גם הנקודות $O$ ו-$A$ עצמן מקיימות את המשוואה: $A$ היא אמצע המיתר המאונך לציר ה-$x$, ו-$O$ היא אמצע הקוטר שעל ציר ה-$x$.)`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`המקום הגאומטרי הוא מעגל. מצאו את רדיוסו.`,
      hints: [String.raw`השלימו לריבוע: $x^2-8x=(x-4)^2-16$.`],
      check: { kind: 'numeric', answer: 4, verify: 'sqrt((8/2)^2-0)' },
      short: String.raw`$(x-4)^2+y^2=16$: מרכז $(4,0)$ ורדיוס $4$ (מעגל שקוטרו $OA$).`,
      full: [
        String.raw`$x^2-8x+y^2=0\Rightarrow (x-4)^2-16+y^2=0\Rightarrow (x-4)^2+y^2=16$.`,
        String.raw`מרכז המעגל $(4,0)$ ורדיוסו $4$.`,
        String.raw`זה מתאים לתנאי $\angle OMA=90^\circ$: המקום הגאומטרי הוא המעגל שקוטרו $OA$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`אחד המיתרים שעוברים דרך $A$ מונח על ישר ששיפועו $1$. מצאו את שיעור ה-$y$ של אמצע המיתר הזה.`,
      hints: [
        String.raw`משוואת הישר: $y=x-8$. אמצע המיתר נמצא גם על הישר וגם על המקום הגאומטרי מסעיף א.`,
        String.raw`הציבו $y=x-8$ ב-$x^2+y^2-8x=0$. אחד הפתרונות הוא הנקודה $A$ עצמה.`,
      ],
      check: { kind: 'numeric', answer: -4, verify: '-8/(1+1^2)' },
      short: String.raw`$y=x-8$ ב-$x^2+y^2-8x=0$: $x^2-12x+32=0$, $x=4$ (ו-$x=8$ היא $A$), ולכן $M(4,-4)$.`,
      full: [
        String.raw`הישר דרך $A(8,0)$ בשיפוע $1$: $y=x-8$.`,
        String.raw`מציבים במשוואת המקום הגאומטרי: $x^2+(x-8)^2-8x=0\Rightarrow 2x^2-24x+64=0\Rightarrow x^2-12x+32=0$.`,
        String.raw`$x=8$ (הנקודה $A$) או $x=4$.`,
        String.raw`אמצע המיתר: $x=4$, $y=4-8=-4$. כלומר $M(4,-4)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את אורך המיתר מסעיף ג. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`במשולש ישר-הזווית שקודקודיו $O$, אמצע המיתר וקצה המיתר, היתר הוא רדיוס המעגל.`,
        String.raw`חצי המיתר: $\sqrt{R^2-OM^2}$, כאשר $OM^2=4^2+4^2=32$.`,
      ],
      check: { kind: 'numeric', answer: 16.4924225, verify: '2*sqrt(100-(abs(0-0-8)/sqrt(1^2+1^2))^2)' },
      short: String.raw`$OM^2=32$, חצי מיתר $\sqrt{100-32}=\sqrt{68}$, והמיתר $2\sqrt{68}=4\sqrt{17}\approx 16.49$.`,
      full: [
        String.raw`$OM=\sqrt{4^2+(-4)^2}=\sqrt{32}$ (זהו גם מרחק $O$ מהישר $x-y-8=0$: $\dfrac{8}{\sqrt2}$).`,
        String.raw`$OM$ מאונך למיתר, ולכן לפי משפט פיתגורס חצי המיתר הוא $\sqrt{R^2-OM^2}=\sqrt{100-32}=\sqrt{68}$.`,
        String.raw`אורך המיתר: $2\sqrt{68}=4\sqrt{17}\approx 16.49$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מבין כל המיתרים שעוברים דרך $A$, מהו אורך המיתר הקצר ביותר?`,
      hints: [
        String.raw`אורך מיתר הוא $2\sqrt{R^2-OM^2}$: המיתר קצר יותר ככל ש-$OM$ גדול יותר.`,
        String.raw`$M$ נמצאת על המעגל שקוטרו $OA$, ולכן $OM$ הגדול ביותר הוא הקוטר $OA=8$ (כאשר $M=A$).`,
      ],
      check: { kind: 'numeric', answer: 12, verify: '2*sqrt(100-8^2)' },
      short: String.raw`המיתר הקצר ביותר מאונך ל-$OA$ ואמצעו $A$: $2\sqrt{100-64}=12$.`,
      full: [
        String.raw`אורך מיתר שאמצעו $M$: $2\sqrt{100-OM^2}$. האורך קטן ביותר כאשר $OM$ גדול ביותר.`,
        String.raw`$M$ נעה על המעגל שקוטרו $OA$, ו-$O$ נמצאת עליו. המרחק הגדול ביותר בין שתי נקודות במעגל הוא קוטר, ולכן $OM$ מקסימלי כאשר $M=A$: $OM=8$.`,
        String.raw`במקרה הזה המיתר הוא הישר $x=8$ (מאונך ל-$OA$), ואורכו $2\sqrt{100-64}=2\cdot 6=12$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'agx-10',
  level: 3,
  topicId: T,
  subtopicIds: [LOCI, ELL, CIR, LIN],
  intro: String.raw`האליפסה $\dfrac{x^2}{a^2}+\dfrac{y^2}{8}=1$ עוברת דרך הנקודה $P(3,2)$. מעגל שמרכזו בראשית הצירים $O$ עובר גם הוא דרך $P$ (בשרטוט מוצג חלק מהאליפסה).`,
  diagram: {
    kind: 'plot',
    ...win(-7, 7, -5.08),
    functions: [{ expr: 'sqrt(max(0,8*(1-x^2/18)))', domain: [-2.2, 3.3] }],
    points: [pt(3, 2, 'P(3, 2)')],
  },
  solutionDiagram: {
    kind: 'plot',
    ...win(-7, 7, -5.08),
    functions: [{ expr: '6.5-1.5*x', domain: [1, 6.8] }, ...ellipse(18, 8), ...circleX(0, Math.sqrt(13), true)],
    points: [pt(3, 2, 'P'), pt(-3, 2), pt(-3, -2), pt(3, -2)],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a^2$.`,
      hints: [String.raw`נקודה שנמצאת על האליפסה מקיימת את משוואתה. הציבו את שיעורי $P$.`],
      check: { kind: 'numeric', answer: 18, verify: '3^2/(1-2^2/8)' },
      short: String.raw`$\dfrac{9}{a^2}+\dfrac48=1\Rightarrow \dfrac{9}{a^2}=\dfrac12\Rightarrow a^2=18$.`,
      full: [
        String.raw`מציבים $P(3,2)$: $\dfrac{9}{a^2}+\dfrac{4}{8}=1$.`,
        String.raw`$\dfrac{9}{a^2}=\dfrac12\Rightarrow a^2=18$.`,
        String.raw`משוואת האליפסה: $\dfrac{x^2}{18}+\dfrac{y^2}{8}=1$, כלומר $4x^2+9y^2=72$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`המעגל והאליפסה נחתכים בארבע נקודות, שהן קודקודי מלבן. חשבו את שטח המלבן.`,
      hints: [
        String.raw`מצאו את משוואת המעגל: רדיוסו הוא המרחק $OP$.`,
        String.raw`פתרו את המערכת $x^2+y^2=13$, $4x^2+9y^2=72$ (הציבו $x^2=13-y^2$). אפשר גם להיעזר בסימטריה של שתי הצורות ביחס לשני הצירים.`,
      ],
      check: { kind: 'numeric', answer: 24, verify: '4*sqrt(13-(72-4*13)/5)*sqrt((72-4*13)/5)' },
      short: String.raw`המעגל $x^2+y^2=13$; נקודות החיתוך $(\pm3,\pm2)$, ולכן השטח $6\cdot 4=24$.`,
      full: [
        String.raw`$OP^2=3^2+2^2=13$, ולכן משוואת המעגל $x^2+y^2=13$.`,
        String.raw`מציבים $x^2=13-y^2$ ב-$4x^2+9y^2=72$: $52-4y^2+9y^2=72\Rightarrow y^2=4$, ואז $x^2=9$.`,
        String.raw`נקודות החיתוך: $(3,2)$, $(-3,2)$, $(-3,-2)$, $(3,-2)$.`,
        String.raw`צלעות המלבן מקבילות לצירים ואורכיהן $6$ ו-$4$. השטח: $24$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מעבירים בנקודה $P$ משיק למעגל. מצאו את שיעור ה-$y$ של נקודת החיתוך של המשיק עם ציר ה-$y$.`,
      hints: [String.raw`משיק למעגל מאונך לרדיוס בנקודת ההשקה. מהו שיפוע הרדיוס $OP$?`, String.raw`שיפוע $OP$ הוא $\dfrac23$, ולכן שיפוע המשיק $-\dfrac32$. כתבו את משוואת המשיק דרך $P$ והציבו $x=0$.`],
      check: { kind: 'numeric', answer: 6.5, verify: '2+(3/2)*3' },
      short: String.raw`שיפוע המשיק $-\dfrac32$: $y-2=-\dfrac32(x-3)$, כלומר $y=-\dfrac32x+\dfrac{13}{2}$; חיתוך ב-$y=6.5$.`,
      full: [
        String.raw`שיפוע הרדיוס $OP$: $\dfrac{2-0}{3-0}=\dfrac23$.`,
        String.raw`המשיק מאונך לרדיוס, ולכן שיפועו $-\dfrac32$.`,
        String.raw`$y-2=-\dfrac32(x-3)\Rightarrow y=-\dfrac32x+\dfrac{13}{2}$ (כלומר $3x+2y=13$).`,
        String.raw`עבור $x=0$: $y=6.5$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`כמה נקודות משותפות יש למשיק מסעיף ג ולאליפסה?`,
      hints: [String.raw`הציבו את משוואת המשיק במשוואת האליפסה, וקבלו משוואה ריבועית ב-$x$.`, String.raw`מספר הנקודות המשותפות נקבע לפי סימן הדיסקרימיננטה: $\Delta>0$ שתי נקודות, $\Delta=0$ נקודה אחת, $\Delta<0$ אין נקודות.`],
      check: { kind: 'choice', options: [String.raw`אין נקודות משותפות`, String.raw`נקודה אחת: הישר משיק גם לאליפסה`, String.raw`שתי נקודות`], correct: 2 },
      short: String.raw`הצבה נותנת $97x^2-702x+1233=0$ עם $\Delta=14400>0$: שתי נקודות משותפות.`,
      full: [
        String.raw`מציבים $y=\dfrac{13-3x}{2}$ ב-$4x^2+9y^2=72$: $4x^2+\dfrac{9(13-3x)^2}{4}=72$.`,
        String.raw`כופלים ב-$4$: $16x^2+9(169-78x+9x^2)=288$, כלומר $97x^2-702x+1233=0$.`,
        String.raw`$\Delta=702^2-4\cdot 97\cdot 1233=492804-478404=14400>0$.`,
        String.raw`יש שני פתרונות ($x=3$, שהיא $P$, ו-$x=\dfrac{411}{97}$), ולכן לישר ולאליפסה שתי נקודות משותפות. הישר משיק למעגל אבל חותך את האליפסה.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מתבוננים במעגלים $x^2+y^2=R^2$ ($R>0$). לאילו ערכים של $R$ יש למעגל ולאליפסה בדיוק ארבע נקודות משותפות?`,
      hints: [
        String.raw`חזרו על הפתרון של סעיף ב עם $R^2$ במקום $13$: בטאו את $x^2$ ואת $y^2$ של נקודות החיתוך בעזרת $R^2$.`,
        String.raw`$y^2=\dfrac{72-4R^2}{5}$ ו-$x^2=\dfrac{9R^2-72}{5}$. יש ארבע נקודות שונות רק כאשר שני הביטויים חיוביים.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$8<R<18$`, String.raw`$R>2\sqrt2$`, String.raw`$2\sqrt2<R<3\sqrt2$`, String.raw`$2\sqrt2\le R\le 3\sqrt2$`],
        correct: 2,
      },
      short: String.raw`$x^2=\dfrac{9R^2-72}{5}>0$ ו-$y^2=\dfrac{72-4R^2}{5}>0$: $8<R^2<18$, כלומר $2\sqrt2<R<3\sqrt2$.`,
      full: [
        String.raw`מציבים $x^2=R^2-y^2$ ב-$4x^2+9y^2=72$: $4R^2+5y^2=72\Rightarrow y^2=\dfrac{72-4R^2}{5}$.`,
        String.raw`$x^2=R^2-y^2=\dfrac{9R^2-72}{5}$.`,
        String.raw`מתקבלות ארבע נקודות שונות $(\pm x,\pm y)$ רק כאשר $x^2>0$ וגם $y^2>0$: $R^2>8$ וגם $R^2<18$.`,
        String.raw`$2\sqrt2<R<3\sqrt2$, כלומר הרדיוס בין $b$ ל-$a$.`,
        String.raw`בקצוות: עבור $R=2\sqrt2=b$ המעגל נוגע באליפסה רק ב-$(0,\pm b)$, ועבור $R=3\sqrt2=a$ רק ב-$(\pm a,0)$: שתי נקודות משותפות בלבד.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'agx-11',
  level: 3,
  topicId: T,
  subtopicIds: [LOCI, PAR, LIN, DIST],
  intro: String.raw`נתונה הפרבולה $y^2=12x$, שמוקדה $F$. מתבוננים בכל הישרים ששיפועם $1$, כלומר בישרים $y=x+b$ (בשרטוט מוצג אחד מהם).`,
  diagram: {
    kind: 'plot',
    ...win(-4, 34, -8),
    functions: [{ expr: 'x-4', domain: [-3, 23], label: 'y = x + b' }, ...branches(12, 30)],
    points: [pt(3, 0, 'F')],
  },
  solutionDiagram: {
    kind: 'plot',
    ...win(-4, 34, -8),
    functions: [{ expr: 'x-9', domain: [1.5, 28.5] }, ...branches(12, 30), { expr: '6', domain: [3, 34], dashed: true }, { expr: 'x+3', domain: [-3.5, 15], dashed: true }],
    points: [pt(3, 0, 'F'), pt(27, 18, 'A'), pt(3, -6, 'B'), pt(15, 6, 'M'), pt(3, 6, '(3, 6)')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`לאיזה ערך של $b$ הישר $y=x+b$ משיק לפרבולה?`,
      hints: [String.raw`מהישר: $x=y-b$. הציבו בפרבולה וקבלו משוואה ריבועית ב-$y$.`, String.raw`$y^2-12y+12b=0$. הישר משיק כאשר $\Delta=0$.`],
      check: { kind: 'numeric', answer: 3, verify: '12^2/(4*12)' },
      short: String.raw`$y^2-12y+12b=0$, $\Delta=144-48b=0\Rightarrow b=3$.`,
      full: [
        String.raw`מהישר $x=y-b$. מציבים בפרבולה: $y^2=12(y-b)$, כלומר $y^2-12y+12b=0$.`,
        String.raw`$\Delta=144-48b$. הישר משיק כאשר $\Delta=0$: $b=3$.`,
        String.raw`מסקנה לשאר הסעיפים: הישר חותך את הפרבולה בשתי נקודות כאשר $\Delta>0$, כלומר $b<3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`עבור $b=-9$ הישר חותך את הפרבולה בנקודות $A$ ו-$B$. חשבו את אורך המיתר $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו $b=-9$ במשוואה הריבועית מסעיף א ומצאו את שיעורי ה-$y$ של $A$ ושל $B$.`, String.raw`$y^2-12y-108=0$: $y=18$ או $y=-6$. מצאו את שיעורי ה-$x$ מהישר $x=y+9$ וחשבו מרחק.`],
      check: { kind: 'numeric', answer: 33.941125497, verify: 'sqrt(1+1^2)*sqrt(12^2+4*12*9)' },
      short: String.raw`$A(27,18)$, $B(3,-6)$: $AB=\sqrt{24^2+24^2}=24\sqrt2\approx 33.94$.`,
      full: [
        String.raw`עבור $b=-9$: $y^2-12y-108=0\Rightarrow y=\dfrac{12\pm\sqrt{144+432}}{2}=\dfrac{12\pm 24}{2}$.`,
        String.raw`$y=18$ או $y=-6$. מהישר $x=y+9$: $A(27,18)$, $B(3,-6)$.`,
        String.raw`$AB=\sqrt{(27-3)^2+(18+6)^2}=\sqrt{2\cdot 24^2}=24\sqrt2\approx 33.94$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`כל ישר $y=x+b$ שחותך את הפרבולה בשתי נקודות יוצר מיתר. מהו המקום הגאומטרי של אמצעי המיתרים האלה?`,
      hints: [
        String.raw`שיעורי ה-$y$ של קצות המיתר הם שני הפתרונות של $y^2-12y+12b=0$. מהו סכומם (נוסחאות וייטה)?`,
        String.raw`שיעור ה-$y$ של האמצע הוא $6$ לכל $b$. כדי למצוא אילו נקודות על הישר $y=6$ מתקבלות, בטאו את שיעור ה-$x$ של האמצע בעזרת $b$ וזכרו ש-$b<3$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`הישר $y=6$ כולו`, String.raw`חלק הישר $y=6$ שבו $x>3$`, String.raw`חלק הישר $y=6$ שבו $x>0$`, String.raw`הישר $y=x-6$`],
        correct: 1,
      },
      short: String.raw`$y_M=\dfrac{y_1+y_2}{2}=6$ ו-$x_M=6-b$ עם $b<3$: חלק הישר $y=6$ שבו $x>3$.`,
      full: [
        String.raw`שיעורי ה-$y$ של קצות המיתר הם פתרונות $y^2-12y+12b=0$, ולכן $y_1+y_2=12$.`,
        String.raw`$y_M=\dfrac{y_1+y_2}{2}=6$, בלי תלות ב-$b$.`,
        String.raw`האמצע נמצא על הישר $y=x+b$, ולכן $x_M=y_M-b=6-b$.`,
        String.raw`יש שתי נקודות חיתוך רק כאשר $b<3$ (סעיף א), ולכן $x_M=6-b>3$.`,
        String.raw`המקום הגאומטרי: חלק הישר $y=6$ שבו $x>3$ (קרן בלי נקודת הקצה $(3,6)$, שהיא נקודת ההשקה של הישר $y=x+3$).`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המשולש $FAB$, כאשר $A$ ו-$B$ הן הנקודות מסעיף ב.`,
      hints: [String.raw`מצאו את המוקד $F$. הגובה לצלע $AB$ הוא מרחק $F$ מהישר $y=x-9$.`, String.raw`$F(3,0)$, והישר הוא $x-y-9=0$: $d=\dfrac{|3-0-9|}{\sqrt2}$.`],
      check: { kind: 'numeric', answer: 72, verify: '0.5*(sqrt(2)*sqrt(12^2+4*12*9))*abs(12/4-0-9)/sqrt(2)' },
      short: String.raw`$F(3,0)$, $d=\dfrac{6}{\sqrt2}=3\sqrt2$, $S=\dfrac12\cdot 24\sqrt2\cdot 3\sqrt2=72$.`,
      full: [
        String.raw`$2p=12\Rightarrow p=6$, ולכן $F(3,0)$.`,
        String.raw`מרחק $F$ מהישר $x-y-9=0$: $d=\dfrac{|3-0-9|}{\sqrt{1+1}}=\dfrac{6}{\sqrt2}=3\sqrt2$.`,
        String.raw`$S_{FAB}=\dfrac12\cdot AB\cdot d=\dfrac12\cdot 24\sqrt2\cdot 3\sqrt2=72$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'agx-12',
  level: 3,
  topicId: T,
  subtopicIds: [LOCI, ELL, LIN, DIST],
  intro: String.raw`קטע $AB$ שאורכו $15$ נע כך שהקצה $A$ נמצא תמיד על ציר ה-$x$ והקצה $B$ נמצא תמיד על ציר ה-$y$. הנקודה $P$ נמצאת על הקטע ומקיימת $AP=5$ (בשרטוט מוצג אחד ממצבי הקטע).`,
  diagram: scene({
    ax: [-3, 16, -3, 11],
    points: { A: [13, 0], B: [0, 7.483], P: [8.667, 2.494] },
    segments: [['A', 'B']],
  }),
  solutionDiagram: {
    kind: 'plot',
    ...win(-13, 17, -8.5),
    functions: [{ expr: '7-x/2', domain: [-6, 16] }, ...ellipse(100, 25), { expr: '9-0.75*x', domain: [0, 12], dashed: true }],
    points: [pt(8, 3, 'C(8, 3)'), pt(6, 4, 'D'), pt(12, 0, 'A'), pt(0, 9, 'B')],
    labels: [{ at: [-3.4, 10.6], text: 'x + 2y = 14' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המקום הגאומטרי של הנקודות $P$?`,
      hints: [
        String.raw`סמנו $A(t,0)$, $B(0,s)$. מאורך הקטע: $t^2+s^2=225$.`,
        String.raw`$AP=5$ ו-$PB=10$, כלומר $P$ מחלקת את $AB$ ביחס $1:2$ (מ-$A$). בטאו את שיעורי $P(x,y)$ בעזרת $t$ ו-$s$.`,
        String.raw`$x=\dfrac{2t}{3}$, $y=\dfrac{s}{3}$. חלצו את $t$ ואת $s$ והציבו ב-$t^2+s^2=225$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\dfrac{x^2}{100}+\dfrac{y^2}{25}=1$`, String.raw`$\dfrac{x^2}{25}+\dfrac{y^2}{100}=1$`, String.raw`$x^2+y^2=25$`, String.raw`$\dfrac{x^2}{225}+\dfrac{y^2}{25}=1$`],
        correct: 0,
      },
      short: String.raw`$P\left(\dfrac{2t}{3},\dfrac s3\right)$, $t=\dfrac{3x}{2}$, $s=3y$: $\dfrac{9x^2}{4}+9y^2=225$, כלומר $\dfrac{x^2}{100}+\dfrac{y^2}{25}=1$.`,
      full: [
        String.raw`נסמן $A(t,0)$ ו-$B(0,s)$. אורך הקטע $15$: $t^2+s^2=225$.`,
        String.raw`$AP=5$, $PB=10$, ולכן $P$ מחלקת את $AB$ ביחס $AP:PB=1:2$.`,
        String.raw`לפי נוסחת חלוקת קטע: $x=\dfrac{2\cdot t+1\cdot 0}{3}=\dfrac{2t}{3}$, $y=\dfrac{2\cdot 0+1\cdot s}{3}=\dfrac{s}{3}$.`,
        String.raw`מכאן $t=\dfrac{3x}{2}$ ו-$s=3y$. מציבים: $\dfrac{9x^2}{4}+9y^2=225$.`,
        String.raw`מחלקים ב-$225$: $\dfrac{x^2}{100}+\dfrac{y^2}{25}=1$. המקום הגאומטרי הוא אליפסה קנונית עם $a=10$, $b=5$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את המרחק בין שני המוקדים של המקום הגאומטרי. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$c^2=a^2-b^2$, והמרחק בין המוקדים הוא $2c$.`],
      check: { kind: 'numeric', answer: 17.320508076, verify: '2*sqrt((15-5)^2-5^2)' },
      short: String.raw`$c=\sqrt{100-25}=5\sqrt3$, והמרחק $2c=10\sqrt3\approx 17.32$.`,
      full: [
        String.raw`$a^2=100$, $b^2=25$, ולכן $c^2=75$ ו-$c=5\sqrt3$.`,
        String.raw`המוקדים: $(\pm5\sqrt3,0)$. המרחק ביניהם: $2c=10\sqrt3\approx 17.32$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הישר $x+2y=14$ חותך את המקום הגאומטרי בנקודות $C$ ו-$D$, כאשר שיעור ה-$x$ של $C$ גדול משיעור ה-$x$ של $D$. מצאו את שיעור ה-$x$ של $C$.`,
      hints: [String.raw`מהישר: $x=14-2y$. הציבו במשוואה $x^2+4y^2=100$.`, String.raw`מתקבל $y^2-7y+12=0$. לכל $y$ מצאו את $x$ ובחרו את הנקודה עם ה-$x$ הגדול.`],
      check: { kind: 'numeric', answer: 8, verify: '14-2*(56-sqrt(56^2-4*8*96))/(2*8)' },
      short: String.raw`$(14-2y)^2+4y^2=100\Rightarrow y^2-7y+12=0$: $C(8,3)$, $D(6,4)$. התשובה: $8$.`,
      full: [
        String.raw`כופלים את משוואת האליפסה ב-$100$: $x^2+4y^2=100$.`,
        String.raw`מציבים $x=14-2y$: $196-56y+4y^2+4y^2=100\Rightarrow 8y^2-56y+96=0\Rightarrow y^2-7y+12=0$.`,
        String.raw`$y=3$ או $y=4$. עבור $y=3$: $x=8$; עבור $y=4$: $x=6$.`,
        String.raw`$C(8,3)$ ו-$D(6,4)$. שיעור ה-$x$ של $C$ הוא $8$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`ברגע מסוים הנקודה $P$ נמצאת בנקודה $C$ מסעיף ג. מצאו את שיעור ה-$x$ של הקצה $A$ ברגע הזה.`,
      hints: [String.raw`השתמשו בקשר בין שיעורי $P$ לשיעורי $A$ ו-$B$ מסעיף א.`, String.raw`$t=\dfrac{3x}{2}$, כאשר $x$ הוא שיעור ה-$x$ של $P$.`],
      check: { kind: 'numeric', answer: 12, verify: '3*(14-2*(56-sqrt(56^2-4*8*96))/(2*8))/2' },
      short: String.raw`$t=\dfrac{3x_P}{2}=\dfrac{3\cdot 8}{2}=12$, כלומר $A(12,0)$ (ו-$B(0,9)$).`,
      full: [
        String.raw`מסעיף א: $t=\dfrac{3x}{2}$ ו-$s=3y$.`,
        String.raw`עבור $P=C(8,3)$: $t=12$, $s=9$. כלומר $A(12,0)$, $B(0,9)$.`,
        String.raw`בדיקה: $AB=\sqrt{144+81}=15$, ו-$AP=\sqrt{(12-8)^2+3^2}=5$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הישר $x+2y=k$ מקביל לישר מסעיף ג ומשיק למקום הגאומטרי, ונתון $k>0$. מצאו את $k$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`חזרו על ההצבה מסעיף ג עם $x=k-2y$ במקום $x=14-2y$.`, String.raw`מתקבל $8y^2-4ky+k^2-100=0$. תנאי השקה: $\Delta=0$.`],
      check: { kind: 'numeric', answer: 14.142135624, verify: '2*sqrt(100*(1/2)^2+25)' },
      short: String.raw`$8y^2-4ky+k^2-100=0$, $\Delta=16k^2-32(k^2-100)=0\Rightarrow k^2=200$, $k=10\sqrt2\approx 14.14$.`,
      full: [
        String.raw`מציבים $x=k-2y$ ב-$x^2+4y^2=100$: $k^2-4ky+4y^2+4y^2=100$, כלומר $8y^2-4ky+k^2-100=0$.`,
        String.raw`תנאי השקה: $\Delta=(4k)^2-4\cdot 8\cdot(k^2-100)=0$.`,
        String.raw`$16k^2-32k^2+3200=0\Rightarrow k^2=200$.`,
        String.raw`$k>0$, ולכן $k=10\sqrt2\approx 14.14$. (זה מתאים לסעיף ג: $14<10\sqrt2$, ולכן הישר $x+2y=14$ חותך את האליפסה בשתי נקודות קרובות.)`,
      ],
    },
  ],
};

export const ag582LociMix: ExerciseSet = {
  id: 'ag582-loci-mix',
  questionnaire: '35582',
  title: 'מקומות גאומטריים: סט מסכם',
  topicIds: ['analytic-geometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
