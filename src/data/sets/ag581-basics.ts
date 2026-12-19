import type { DiagramSpec, Exercise, ExerciseSet, GeoAngle, GeoSegment, Pt } from './types';

/**
 * סט: גאומטריה אנליטית – נקודות, ישרים ומעגל שמרכזו בראשית (שאלון 35581).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * בלי משוואת מעגל כללית ובלי נוסחת מרחק נקודה מישר (אלה שייכים ל-35582).
 */

const T = 'analytic-geometry';
const SEG = 'ag-segments';
const LIN = 'ag-lines';
const CIR = 'ag-circle-origin';

interface Scene {
  /** Axes window: [x0, x1, y0, y1]. */
  ax: [number, number, number, number];
  points?: Record<string, Pt>;
  circles?: Array<{ center: string | Pt; radius: number; dashed?: boolean }>;
  /** Straight lines given by two end points (the ends are not named). */
  lines?: Array<{ a: Pt; b: Pt; accent?: boolean; dashed?: boolean }>;
  segments?: Array<GeoSegment | [string, string]>;
  polygons?: string[][];
  angles?: GeoAngle[];
  labels?: Array<{ at: string | Pt; text: string; dx?: number; dy?: number }>;
}

/** A geo diagram on a pair of axes (equal scale, so right angles look right and a circle stays a circle). */
function scene(s: Scene): DiagramSpec {
  const [x0, x1, y0, y1] = s.ax;
  const points: Record<string, Pt> = { x: [x1, 0], y: [0, y1], ax0: [x0, 0], ay0: [0, y0], ...(s.points ?? {}) };
  const hide = ['ax0', 'ay0'];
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
  return {
    kind: 'geo',
    points,
    segments,
    polygons: s.polygons,
    circles: s.circles,
    angles: s.angles,
    labels: s.labels,
    hideNames: hide,
    dots: Object.keys(s.points ?? {}),
  };
}

const e1: Exercise = {
  id: 'agb-1',
  level: 1,
  topicId: T,
  subtopicIds: [SEG],
  intro: String.raw`נתונות הנקודות $A(-3,2)$ ו-$B(5,8)$ (ראו שרטוט).`,
  diagram: scene({ ax: [-5, 7, -1.5, 10], points: { A: [-3, 2], B: [5, 8] }, segments: [['A', 'B']] }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הקטע $AB$.`,
      hints: [
        String.raw`המרחק בין שתי נקודות: $d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.`,
        String.raw`ההפרש בשיעורי ה-$x$ הוא $5-(-3)=8$, וההפרש בשיעורי ה-$y$ הוא $8-2=6$.`,
      ],
      check: { kind: 'numeric', answer: 10, verify: 'sqrt((5-(-3))^2+(8-2)^2)' },
      short: String.raw`$AB=\sqrt{8^2+6^2}=\sqrt{100}=10$.`,
      full: [
        String.raw`נוסחת המרחק: $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.`,
        String.raw`$x_B-x_A=5-(-3)=8$, $\ y_B-y_A=8-2=6$.`,
        String.raw`$AB=\sqrt{8^2+6^2}=\sqrt{64+36}=\sqrt{100}=10$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'agb-2',
  level: 1,
  topicId: T,
  subtopicIds: [SEG],
  intro: String.raw`הנקודה $M(1,-2)$ היא אמצע הקטע $AB$. נתון: $A(-4,3)$ (ראו שרטוט).`,
  diagram: scene({ ax: [-6, 8, -9, 5], points: { A: [-4, 3], M: [1, -2] }, segments: [['A', 'M']] }),
  solutionDiagram: scene({ ax: [-6, 8, -9, 5], points: { A: [-4, 3], M: [1, -2], B: [6, -7] }, segments: [['A', 'B']] }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם שיעורי הנקודה $B$?`,
      hints: [
        String.raw`אמצע קטע: $x_M=\dfrac{x_A+x_B}{2}$, $\ y_M=\dfrac{y_A+y_B}{2}$.`,
        String.raw`הציבו את הידוע: $1=\dfrac{-4+x_B}{2}$ ו-$-2=\dfrac{3+y_B}{2}$, ופתרו כל משוואה בנפרד.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$B(-1.5,\ 0.5)$`, String.raw`$B(-9,\ 8)$`, String.raw`$B(5,\ -5)$`, String.raw`$B(6,\ -7)$`],
        correct: 3,
      },
      short: String.raw`$x_B=2\cdot 1-(-4)=6$, $\ y_B=2\cdot(-2)-3=-7$, כלומר $B(6,-7)$.`,
      full: [
        String.raw`לפי נוסחת אמצע קטע: $1=\dfrac{-4+x_B}{2}$, ולכן $-4+x_B=2$ ו-$x_B=6$.`,
        String.raw`באותו אופן: $-2=\dfrac{3+y_B}{2}$, ולכן $3+y_B=-4$ ו-$y_B=-7$.`,
        String.raw`$B(6,-7)$.`,
        String.raw`בדיקה: אמצע הקטע שבין $(-4,3)$ ל-$(6,-7)$ הוא $\left(\dfrac{2}{2},\dfrac{-4}{2}\right)=(1,-2)$ – מתקיים.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'agb-3',
  level: 1,
  topicId: T,
  subtopicIds: [LIN],
  intro: String.raw`נתון הישר $\ell$: $y=-\dfrac12x+5$. דרך הנקודה $P(4,-3)$ עובר ישר המקביל ל-$\ell$ (ראו שרטוט). משוואת הישר המקביל היא $y=mx+b$.`,
  diagram: scene({ ax: [-4, 12, -6, 8], points: { P: [4, -3] }, lines: [{ a: [-3, 6.5], b: [11, -0.5] }], labels: [{ at: [8, 1], text: 'ℓ', dy: -10 }] }),
  solutionDiagram: scene({
    ax: [-4, 12, -6, 8],
    points: { P: [4, -3] },
    lines: [
      { a: [-3, 6.5], b: [11, -0.5] },
      { a: [-3, 0.5], b: [9, -5.5], accent: true },
    ],
    labels: [{ at: [8, 1], text: 'ℓ', dy: -10 }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $b$.`,
      hints: [
        String.raw`לישרים מקבילים יש אותו שיפוע.`,
        String.raw`הציבו $m=-\dfrac12$ ואת הנקודה $P$ ב-$y-y_1=m(x-x_1)$.`,
      ],
      check: { kind: 'numeric', answer: -1, verify: '-3-(-1/2)*4' },
      short: String.raw`$m=-\dfrac12$, ולכן $y+3=-\dfrac12(x-4)$, כלומר $y=-\dfrac12x-1$ ו-$b=-1$.`,
      full: [
        String.raw`הישרים מקבילים, ולכן שיפוע הישר המבוקש שווה לשיפוע של $\ell$: $m=-\dfrac12$.`,
        String.raw`משוואת ישר לפי שיפוע ונקודה: $y-(-3)=-\dfrac12(x-4)$.`,
        String.raw`$y+3=-\dfrac12x+2$, ולכן $y=-\dfrac12x-1$.`,
        String.raw`$b=-1$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'agb-4',
  level: 1,
  topicId: T,
  subtopicIds: [CIR],
  intro: String.raw`מעגל שמרכזו בראשית הצירים $O$ עובר דרך הנקודה $A(-5,12)$ (ראו שרטוט).`,
  diagram: scene({ ax: [-16, 16, -15, 15], points: { O: [0, 0], A: [-5, 12] }, circles: [{ center: 'O', radius: 13 }], segments: [{ from: 'O', to: 'A', dashed: true }] }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת המעגל?`,
      hints: [
        String.raw`משוואת מעגל שמרכזו בראשית: $x^2+y^2=R^2$.`,
        String.raw`נקודה שעל המעגל מקיימת את המשוואה. הציבו את שיעורי $A$ כדי למצוא את $R^2$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$x^2+y^2=13$`, String.raw`$x^2+y^2=169$`, String.raw`$x^2+y^2=17$`, String.raw`$x^2+y^2=49$`],
        correct: 1,
      },
      short: String.raw`$R^2=(-5)^2+12^2=169$, ולכן $x^2+y^2=169$.`,
      full: [
        String.raw`משוואת מעגל שמרכזו בראשית ורדיוסו $R$: $x^2+y^2=R^2$.`,
        String.raw`הנקודה $A(-5,12)$ על המעגל: $R^2=(-5)^2+12^2=25+144=169$.`,
        String.raw`משוואת המעגל: $x^2+y^2=169$ (הרדיוס הוא $R=13$; באגף ימין כתוב $R^2$ ולא $R$).`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'agb-5',
  level: 2,
  topicId: T,
  subtopicIds: [LIN, SEG],
  intro: String.raw`הישר $\ell$ עובר דרך הנקודות $A(-2,6)$ ו-$B(4,-3)$ (ראו שרטוט).`,
  diagram: scene({ ax: [-4, 6, -4.5, 7.5], points: { A: [-2, 6], B: [4, -3] }, segments: [['A', 'B']] }),
  solutionDiagram: scene({
    ax: [-4, 6, -4.5, 7.5],
    points: { A: [-2, 6], B: [4, -3], P: [2, 0], Q: [0, 3] },
    segments: [['A', 'B'], { from: 'P', to: 'Q', accent: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את שיפוע הישר $\ell$.`,
      hints: [String.raw`$m=\dfrac{y_2-y_1}{x_2-x_1}$.`, String.raw`שימו לב לסימנים: $x_B-x_A=4-(-2)$.`],
      check: { kind: 'numeric', answer: -1.5, verify: '(-3-6)/(4-(-2))' },
      short: String.raw`$m=\dfrac{-3-6}{4-(-2)}=\dfrac{-9}{6}=-\dfrac32$.`,
      full: [String.raw`$m=\dfrac{y_B-y_A}{x_B-x_A}=\dfrac{-3-6}{4-(-2)}$.`, String.raw`$m=\dfrac{-9}{6}=-\dfrac32$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הישר $\ell$ חותך את ציר ה-$x$ בנקודה $P$. מצאו את שיעור ה-$x$ של $P$.`,
      hints: [
        String.raw`כתבו תחילה את משוואת הישר לפי השיפוע ואחת הנקודות.`,
        String.raw`בנקודת חיתוך עם ציר ה-$x$ מתקיים $y=0$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: '-2-6/((-3-6)/(4+2))' },
      short: String.raw`משוואת הישר: $y=-\dfrac32x+3$. הצבת $y=0$ נותנת $x=2$.`,
      full: [
        String.raw`לפי שיפוע ונקודה ($A$): $y-6=-\dfrac32(x+2)$, כלומר $y=-\dfrac32x+3$.`,
        String.raw`בחיתוך עם ציר ה-$x$: $0=-\dfrac32x+3$.`,
        String.raw`$\dfrac32x=3$, ולכן $x=2$. כלומר $P(2,0)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הישר $\ell$ חותך את ציר ה-$y$ בנקודה $Q$. חשבו את אורך הקטע $PQ$.`,
      hints: [
        String.raw`בנקודת חיתוך עם ציר ה-$y$ מתקיים $x=0$.`,
        String.raw`$Q(0,3)$. כעת השתמשו בנוסחת המרחק בין $P$ ל-$Q$.`,
      ],
      check: { kind: 'numeric', answer: 3.60555127546, verify: 'sqrt((-2-6/((-3-6)/(4+2)))^2+(6+2*(-3-6)/(4+2))^2)' },
      short: String.raw`$Q(0,3)$, $P(2,0)$, ולכן $PQ=\sqrt{2^2+3^2}=\sqrt{13}\approx 3.61$.`,
      full: [
        String.raw`הצבת $x=0$ במשוואה $y=-\dfrac32x+3$ נותנת $y=3$, כלומר $Q(0,3)$.`,
        String.raw`$PQ=\sqrt{(2-0)^2+(0-3)^2}=\sqrt{4+9}$.`,
        String.raw`$PQ=\sqrt{13}\approx 3.61$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'agb-6',
  level: 2,
  topicId: T,
  subtopicIds: [LIN],
  intro: String.raw`נתונים שני ישרים: $\ell_1$: $y=2x-3$ ו-$\ell_2$: $y=-\dfrac12x+2$ (ראו שרטוט).`,
  diagram: scene({
    ax: [-4, 7, -5, 6],
    lines: [
      { a: [-0.75, -4.5], b: [4.25, 5.5] },
      { a: [-3.5, 3.75], b: [6.5, -1.25] },
    ],
    labels: [
      { at: [4.25, 5.5], text: 'ℓ₁', dx: 12 },
      { at: [6.5, -1.25], text: 'ℓ₂', dy: -10 },
    ],
  }),
  solutionDiagram: scene({
    ax: [-4, 7, -5, 6],
    points: { K: [2, 1], E: [0, -3], F: [0, 2] },
    lines: [
      { a: [-0.75, -4.5], b: [4.25, 5.5] },
      { a: [-3.5, 3.75], b: [6.5, -1.25] },
    ],
    polygons: [['K', 'E', 'F']],
    angles: [{ at: 'K', from: 'E', to: 'F', right: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו המצב ההדדי של שני הישרים?`,
      hints: [
        String.raw`השוו את השיפועים: שיפועים שווים – ישרים מקבילים.`,
        String.raw`חשבו את מכפלת השיפועים. מה מתקיים כשהמכפלה היא $-1$?`,
      ],
      check: { kind: 'choice', options: ['הישרים מקבילים', 'הישרים נחתכים, אך אינם מאונכים', 'הישרים מאונכים זה לזה'], correct: 2 },
      short: String.raw`$m_1\cdot m_2=2\cdot\left(-\dfrac12\right)=-1$, ולכן הישרים מאונכים.`,
      full: [
        String.raw`$m_1=2$, $\ m_2=-\dfrac12$. השיפועים שונים, ולכן הישרים אינם מקבילים – הם נחתכים.`,
        String.raw`$m_1\cdot m_2=2\cdot\left(-\dfrac12\right)=-1$.`,
        String.raw`מכפלת השיפועים היא $-1$, ולכן הישרים מאונכים זה לזה.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הישרים נחתכים בנקודה $K$. מצאו את שיעור ה-$x$ של $K$.`,
      hints: [String.raw`בנקודת החיתוך ערכי ה-$y$ של שני הישרים שווים.`, String.raw`פתרו: $2x-3=-\dfrac12x+2$.`],
      check: { kind: 'numeric', answer: 2, verify: '(2+3)/(2+1/2)' },
      short: String.raw`$2x-3=-\dfrac12x+2$ נותן $x=2$ (ו-$y=1$).`,
      full: [
        String.raw`משווים: $2x-3=-\dfrac12x+2$.`,
        String.raw`$2.5x=5$, ולכן $x=2$.`,
        String.raw`$y=2\cdot 2-3=1$, כלומר $K(2,1)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש שיוצרים שני הישרים עם ציר ה-$y$.`,
      hints: [
        String.raw`מצאו היכן כל ישר חותך את ציר ה-$y$ (הציבו $x=0$).`,
        String.raw`הצלע שעל ציר ה-$y$ היא הבסיס, והגובה אליה הוא המרחק של $K$ מציר ה-$y$, כלומר שיעור ה-$x$ של $K$.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: '0.5*(2-(-3))*(2+3)/(2+1/2)' },
      short: String.raw`הבסיס על ציר ה-$y$ בין $(0,-3)$ ל-$(0,2)$ אורכו $5$, הגובה $x_K=2$, והשטח $\dfrac{5\cdot 2}{2}=5$.`,
      full: [
        String.raw`$\ell_1$ חותך את ציר ה-$y$ ב-$(0,-3)$, ו-$\ell_2$ חותך אותו ב-$(0,2)$.`,
        String.raw`אורך הצלע שעל ציר ה-$y$: $2-(-3)=5$.`,
        String.raw`הגובה לצלע זו מהקדקוד $K(2,1)$ הוא מרחקו מציר ה-$y$: $2$.`,
        String.raw`$S=\dfrac{5\cdot 2}{2}=5$ יחידות שטח.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'agb-7',
  level: 2,
  topicId: T,
  subtopicIds: [SEG, LIN],
  intro: String.raw`קדקודי המשולש $ABC$ הם $A(1,1)$, $B(7,3)$ ו-$C(3,5)$ (ראו שרטוט).`,
  diagram: scene({ ax: [-1, 9, -1, 7], points: { A: [1, 1], B: [7, 3], C: [3, 5] }, polygons: [['A', 'B', 'C']] }),
  solutionDiagram: scene({ ax: [-1, 9, -1, 7], points: { A: [1, 1], B: [7, 3], C: [3, 5] }, polygons: [['A', 'B', 'C']], angles: [{ at: 'C', from: 'A', to: 'B', right: true }] }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע $AC$.`,
      hints: [String.raw`$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.`],
      check: { kind: 'numeric', answer: 4.472135955, verify: 'sqrt((3-1)^2+(5-1)^2)' },
      short: String.raw`$AC=\sqrt{2^2+4^2}=\sqrt{20}\approx 4.47$.`,
      full: [String.raw`$AC=\sqrt{(3-1)^2+(5-1)^2}=\sqrt{4+16}$.`, String.raw`$AC=\sqrt{20}=2\sqrt5\approx 4.47$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`איזה משולש הוא $ABC$?`,
      hints: [
        String.raw`חשבו גם את $BC$ ואת $AB$ והשוו בין אורכי הצלעות.`,
        String.raw`כדי לבדוק זווית ישרה, חשבו את שיפועי הצלעות $AC$ ו-$BC$ ואת מכפלתם.`,
      ],
      check: {
        kind: 'choice',
        options: ['ישר זווית ושווה שוקיים', 'שווה שוקיים שאינו ישר זווית', 'ישר זווית שאינו שווה שוקיים', 'שווה צלעות'],
        correct: 0,
      },
      short: String.raw`$AC=BC=\sqrt{20}$, וגם $m_{AC}\cdot m_{BC}=2\cdot\left(-\dfrac12\right)=-1$: ישר זווית ($\angle C=90^\circ$) ושווה שוקיים.`,
      full: [
        String.raw`$BC=\sqrt{(7-3)^2+(3-5)^2}=\sqrt{16+4}=\sqrt{20}$, ולכן $AC=BC$ – המשולש שווה שוקיים.`,
        String.raw`$AB=\sqrt{(7-1)^2+(3-1)^2}=\sqrt{40}\ne\sqrt{20}$, ולכן המשולש אינו שווה צלעות.`,
        String.raw`$m_{AC}=\dfrac{5-1}{3-1}=2$, $\ m_{BC}=\dfrac{3-5}{7-3}=-\dfrac12$.`,
        String.raw`$m_{AC}\cdot m_{BC}=-1$, ולכן $AC\perp BC$ והזווית $C$ ישרה.`,
        String.raw`המשולש ישר זווית ושווה שוקיים.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש $ABC$.`,
      hints: [String.raw`במשולש ישר זווית השטח הוא מחצית מכפלת הניצבים.`, String.raw`הניצבים הם $AC$ ו-$BC$.`],
      check: { kind: 'numeric', answer: 10, verify: '0.5*sqrt((3-1)^2+(5-1)^2)*sqrt((7-3)^2+(3-5)^2)' },
      short: String.raw`$S=\dfrac{AC\cdot BC}{2}=\dfrac{\sqrt{20}\cdot\sqrt{20}}{2}=10$.`,
      full: [
        String.raw`הזווית $C$ ישרה, ולכן $AC$ ו-$BC$ הם הניצבים.`,
        String.raw`$S=\dfrac{AC\cdot BC}{2}=\dfrac{\sqrt{20}\cdot\sqrt{20}}{2}=\dfrac{20}{2}$.`,
        String.raw`$S=10$ יחידות שטח.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'agb-8',
  level: 2,
  topicId: T,
  subtopicIds: [CIR, LIN, SEG],
  intro: String.raw`נתון המעגל $x^2+y^2=25$, שמרכזו בראשית הצירים $O$. הישר $y=x+1$ חותך את המעגל בנקודות $A$ ו-$B$; הנקודה $A$ נמצאת ברביע הראשון (ראו שרטוט).`,
  diagram: scene({
    ax: [-7, 7, -7, 7],
    points: { O: [0, 0], A: [3, 4], B: [-4, -3] },
    circles: [{ center: 'O', radius: 5 }],
    lines: [{ a: [-6, -5], b: [5, 6] }],
  }),
  solutionDiagram: scene({
    ax: [-7, 7, -7, 7],
    points: { O: [0, 0], A: [3, 4], B: [-4, -3], M: [-0.5, 0.5] },
    circles: [{ center: 'O', radius: 5 }],
    lines: [{ a: [-6, -5], b: [5, 6] }],
    segments: [{ from: 'O', to: 'M', accent: true }],
    angles: [{ at: 'M', from: 'O', to: 'A', right: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הנקודה $A$.`,
      hints: [
        String.raw`נקודת חיתוך מקיימת את שתי המשוואות. הציבו $y=x+1$ במשוואת המעגל.`,
        String.raw`מתקבלת המשוואה $x^2+(x+1)^2=25$. פתרו ובחרו את הפתרון המתאים לרביע הראשון.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: '(-2+sqrt(2^2-4*2*(1-25)))/(2*2)' },
      short: String.raw`$x^2+(x+1)^2=25$ נותן $x^2+x-12=0$, כלומר $x=3$ או $x=-4$; ברביע הראשון $x_A=3$.`,
      full: [
        String.raw`מציבים $y=x+1$ במשוואת המעגל: $x^2+(x+1)^2=25$.`,
        String.raw`$x^2+x^2+2x+1=25$, כלומר $2x^2+2x-24=0$, ואחרי חלוקה ב-$2$: $x^2+x-12=0$.`,
        String.raw`$(x-3)(x+4)=0$, ולכן $x=3$ או $x=-4$.`,
        String.raw`עבור $x=3$: $y=4$; עבור $x=-4$: $y=-3$. ברביע הראשון: $A(3,4)$, ולכן $x_A=3$ (ו-$B(-4,-3)$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך המיתר $AB$.`,
      hints: [String.raw`מצאו את שיעורי שתי נקודות החיתוך.`, String.raw`$A(3,4)$, $B(-4,-3)$. השתמשו בנוסחת המרחק.`],
      check: { kind: 'numeric', answer: 9.89949493661, verify: 'sqrt(2)*sqrt(2^2-4*2*(1-25))/2' },
      short: String.raw`$AB=\sqrt{7^2+7^2}=\sqrt{98}=7\sqrt2\approx 9.90$.`,
      full: [
        String.raw`$A(3,4)$, $B(-4,-3)$.`,
        String.raw`$AB=\sqrt{(3-(-4))^2+(4-(-3))^2}=\sqrt{49+49}$.`,
        String.raw`$AB=\sqrt{98}=7\sqrt2\approx 9.90$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`$M$ היא אמצע המיתר $AB$. הוכיחו כי $OM\perp AB$.`,
      hints: [
        String.raw`מצאו את $M$ לפי נוסחת אמצע קטע.`,
        String.raw`חשבו את שיפוע $OM$ והכפילו אותו בשיפוע הישר $AB$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$M\left(-\dfrac12,\dfrac12\right)$, $m_{OM}=-1$, $m_{AB}=1$, והמכפלה $-1$ – לכן $OM\perp AB$.`,
      full: [
        String.raw`$M\left(\dfrac{3+(-4)}{2},\dfrac{4+(-3)}{2}\right)=\left(-\dfrac12,\dfrac12\right)$.`,
        String.raw`שיפוע $OM$: $m_{OM}=\dfrac{\frac12-0}{-\frac12-0}=-1$.`,
        String.raw`שיפוע $AB$ הוא שיפוע הישר $y=x+1$: $m_{AB}=1$.`,
        String.raw`$m_{OM}\cdot m_{AB}=-1\cdot 1=-1$, ולכן $OM\perp AB$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'agb-9',
  level: 3,
  topicId: T,
  subtopicIds: [LIN, SEG],
  intro: String.raw`במקבילית $ABCD$ נתונים הקדקודים $A(-4,-1)$, $B(4,3)$ ו-$C(6,8)$ (ראו שרטוט; הקדקוד $D$ אינו מסומן).`,
  diagram: scene({ ax: [-6, 8, -3, 10], points: { A: [-4, -1], B: [4, 3], C: [6, 8] }, segments: [['A', 'B'], ['B', 'C']] }),
  solutionDiagram: scene({
    ax: [-6, 8, -3, 10],
    points: { A: [-4, -1], B: [4, 3], C: [6, 8], D: [-2, 4], M: [1, 3.5] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [
      { from: 'A', to: 'C', dashed: true },
      { from: 'B', to: 'D', dashed: true },
    ],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת הישר $AB$?`,
      hints: [
        String.raw`חשבו את השיפוע לפי שתי הנקודות.`,
        String.raw`$m=\dfrac{3-(-1)}{4-(-4)}$. הציבו אותו יחד עם אחת הנקודות ב-$y-y_1=m(x-x_1)$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$y=2x+7$`, String.raw`$y=\dfrac12x+1$`, String.raw`$y=\dfrac12x-1$`, String.raw`$y=-\dfrac12x-3$`],
        correct: 1,
      },
      short: String.raw`$m=\dfrac{4}{8}=\dfrac12$, ולכן $y+1=\dfrac12(x+4)$, כלומר $y=\dfrac12x+1$.`,
      full: [
        String.raw`$m_{AB}=\dfrac{3-(-1)}{4-(-4)}=\dfrac48=\dfrac12$.`,
        String.raw`לפי שיפוע ונקודה ($A$): $y-(-1)=\dfrac12\bigl(x-(-4)\bigr)$.`,
        String.raw`$y+1=\dfrac12x+2$, ולכן $y=\dfrac12x+1$.`,
        String.raw`בדיקה בנקודה $B$: $\dfrac12\cdot 4+1=3$ – מתקיים.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הצלע $CD$ מונחת על ישר שמשוואתו $y=mx+b$. מצאו את $b$.`,
      hints: [
        String.raw`במקבילית צלעות נגדיות מקבילות: $CD\parallel AB$.`,
        String.raw`שיפוע $CD$ הוא $\dfrac12$, והישר עובר דרך $C(6,8)$.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: '8-(3-(-1))/(4-(-4))*6' },
      short: String.raw`$CD\parallel AB$, ולכן $y-8=\dfrac12(x-6)$, כלומר $y=\dfrac12x+5$ ו-$b=5$.`,
      full: [
        String.raw`$CD\parallel AB$ (צלעות נגדיות במקבילית), ולכן $m_{CD}=m_{AB}=\dfrac12$.`,
        String.raw`הישר עובר דרך $C(6,8)$: $y-8=\dfrac12(x-6)$.`,
        String.raw`$y=\dfrac12x-3+8=\dfrac12x+5$, ולכן $b=5$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הקדקוד $D$.`,
      hints: [
        String.raw`$D$ היא נקודת החיתוך של הישר $CD$ עם הישר $AD$.`,
        String.raw`$AD\parallel BC$. מצאו את שיפוע $BC$ ואת משוואת הישר $AD$ (דרך $A$).`,
        String.raw`פתרו: $\dfrac12x+5=\dfrac52x+9$.`,
      ],
      check: { kind: 'numeric', answer: -2, verify: '-4+6-4' },
      short: String.raw`$AD$: $y=\dfrac52x+9$; חיתוך עם $y=\dfrac12x+5$ נותן $x=-2$, כלומר $D(-2,4)$.`,
      full: [
        String.raw`$m_{BC}=\dfrac{8-3}{6-4}=\dfrac52$. מכיוון ש-$AD\parallel BC$, גם $m_{AD}=\dfrac52$.`,
        String.raw`משוואת $AD$ (דרך $A$): $y+1=\dfrac52(x+4)$, כלומר $y=\dfrac52x+9$.`,
        String.raw`חיתוך עם $CD$: $\dfrac12x+5=\dfrac52x+9$, ולכן $-2x=4$ ו-$x=-2$.`,
        String.raw`$y=\dfrac12\cdot(-2)+5=4$, כלומר $D(-2,4)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הראו כי אלכסוני המרובע $ABCD$ חוצים זה את זה.`,
      hints: [
        String.raw`אלכסונים חוצים זה את זה אם יש להם נקודת אמצע משותפת.`,
        String.raw`חשבו את אמצע $AC$ ואת אמצע $BD$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`אמצע $AC$ הוא $(1,3.5)$ וגם אמצע $BD$ הוא $(1,3.5)$ – האלכסונים חוצים זה את זה.`,
      full: [
        String.raw`אמצע $AC$: $\left(\dfrac{-4+6}{2},\dfrac{-1+8}{2}\right)=(1,\ 3.5)$.`,
        String.raw`אמצע $BD$: $\left(\dfrac{4+(-2)}{2},\dfrac{3+4}{2}\right)=(1,\ 3.5)$.`,
        String.raw`לשני האלכסונים אותה נקודת אמצע, ולכן הם חוצים זה את זה.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מהו המרובע $ABCD$?`,
      hints: [
        String.raw`מעוין: צלעות סמוכות שוות. מלבן: צלעות סמוכות מאונכות.`,
        String.raw`השוו בין $AB$ ל-$BC$, וחשבו את $m_{AB}\cdot m_{BC}$.`,
      ],
      check: { kind: 'choice', options: ['מלבן שאינו ריבוע', 'מעוין שאינו ריבוע', 'ריבוע', 'מקבילית שאינה מלבן ואינה מעוין'], correct: 3 },
      short: String.raw`$AB=\sqrt{80}\ne BC=\sqrt{29}$ וגם $m_{AB}\cdot m_{BC}=\dfrac54\ne -1$: מקבילית שאינה מלבן ואינה מעוין.`,
      full: [
        String.raw`$AB=\sqrt{8^2+4^2}=\sqrt{80}$, $\ BC=\sqrt{2^2+5^2}=\sqrt{29}$.`,
        String.raw`$AB\ne BC$, ולכן המקבילית אינה מעוין (וגם אינה ריבוע).`,
        String.raw`$m_{AB}\cdot m_{BC}=\dfrac12\cdot\dfrac52=\dfrac54\ne -1$, ולכן $AB$ ו-$BC$ אינן מאונכות, והמקבילית אינה מלבן.`,
        String.raw`המרובע הוא מקבילית שאינה מלבן ואינה מעוין.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'agb-10',
  level: 3,
  topicId: T,
  subtopicIds: [LIN, SEG],
  intro: String.raw`קדקודי המשולש $ABC$ הם $A(-2,0)$, $B(8,0)$ ו-$C(6,4)$. הצלע $AB$ מונחת על ציר ה-$x$ (ראו שרטוט).`,
  diagram: scene({ ax: [-4, 10, -2, 6], points: { A: [-2, 0], B: [8, 0], C: [6, 4] }, polygons: [['A', 'B', 'C']] }),
  solutionDiagram: scene({
    ax: [-4, 10, -2, 6],
    points: { A: [-2, 0], B: [8, 0], C: [6, 4], M: [3, 0], N: [2, 2] },
    polygons: [['A', 'B', 'C']],
    segments: [
      { from: 'C', to: 'M', dashed: true },
      { from: 'M', to: 'N', accent: true },
    ],
    angles: [{ at: 'C', from: 'A', to: 'B', right: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי המשולש $ABC$ ישר זווית.`,
      hints: [
        String.raw`שתי צלעות מאונכות אם מכפלת שיפועיהן היא $-1$.`,
        String.raw`חשבו את שיפועי $AC$ ו-$BC$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$m_{AC}=\dfrac12$, $m_{BC}=-2$, והמכפלה $-1$ – לכן $\angle C=90^\circ$.`,
      full: [
        String.raw`$m_{AC}=\dfrac{4-0}{6-(-2)}=\dfrac48=\dfrac12$.`,
        String.raw`$m_{BC}=\dfrac{4-0}{6-8}=\dfrac{4}{-2}=-2$.`,
        String.raw`$m_{AC}\cdot m_{BC}=\dfrac12\cdot(-2)=-1$, ולכן $AC\perp BC$.`,
        String.raw`הזווית $C$ ישרה, והמשולש $ABC$ ישר זווית.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את שטח המשולש $ABC$.`,
      hints: [
        String.raw`הצלע $AB$ על ציר ה-$x$, ולכן נוח לבחור אותה כבסיס.`,
        String.raw`הגובה ל-$AB$ הוא המרחק של $C$ מציר ה-$x$, כלומר שיעור ה-$y$ של $C$.`,
      ],
      check: { kind: 'numeric', answer: 20, verify: '0.5*(8-(-2))*4' },
      short: String.raw`בסיס $AB=10$, גובה $y_C=4$: $S=\dfrac{10\cdot 4}{2}=20$.`,
      full: [
        String.raw`$AB=8-(-2)=10$ (שתי הנקודות על ציר ה-$x$).`,
        String.raw`הגובה מ-$C$ לצלע $AB$ הוא מרחק $C$ מציר ה-$x$: $4$.`,
        String.raw`$S=\dfrac{10\cdot 4}{2}=20$ יחידות שטח.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`$CM$ הוא התיכון לצלע $AB$. חשבו את אורך התיכון $CM$.`,
      hints: [String.raw`תיכון מחבר קדקוד עם אמצע הצלע שמולו.`, String.raw`$M$ היא אמצע $AB$: $M(3,0)$.`],
      check: { kind: 'numeric', answer: 5, verify: 'sqrt((6-(-2+8)/2)^2+(4-0)^2)' },
      short: String.raw`$M(3,0)$, ולכן $CM=\sqrt{3^2+4^2}=5$.`,
      full: [
        String.raw`$M$ היא אמצע $AB$: $M\left(\dfrac{-2+8}{2},0\right)=(3,0)$.`,
        String.raw`$CM=\sqrt{(6-3)^2+(4-0)^2}=\sqrt{9+16}=5$.`,
        String.raw`הערה: $CM=\dfrac12AB$ – התיכון ליתר במשולש ישר זווית שווה למחצית היתר.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`דרך $M$ עובר ישר המקביל ל-$BC$, והוא חותך את הצלע $AC$ בנקודה $N$. מצאו את שיעור ה-$x$ של $N$.`,
      hints: [
        String.raw`שיפוע הישר שווה לשיפוע $BC$, והוא עובר דרך $M(3,0)$.`,
        String.raw`כתבו גם את משוואת הישר $AC$, והשוו בין שתי המשוואות.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: '(2*3+0-1)/(1/2+2)' },
      short: String.raw`הישר: $y=-2x+6$; $AC$: $y=\dfrac12x+1$; החיתוך ב-$x=2$, כלומר $N(2,2)$.`,
      full: [
        String.raw`הישר דרך $M(3,0)$ בשיפוע $m_{BC}=-2$: $y=-2(x-3)=-2x+6$.`,
        String.raw`הישר $AC$ (שיפוע $\dfrac12$, דרך $A$): $y=\dfrac12(x+2)=\dfrac12x+1$.`,
        String.raw`חיתוך: $\dfrac12x+1=-2x+6$, ולכן $2.5x=5$ ו-$x=2$.`,
        String.raw`$y=\dfrac12\cdot 2+1=2$, כלומר $N(2,2)$ – זו בדיוק אמצע הצלע $AC$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המשולש $AMN$.`,
      hints: [String.raw`גם כאן יש צלע על ציר ה-$x$: $AM$.`, String.raw`הגובה ל-$AM$ הוא שיעור ה-$y$ של $N$.`],
      check: { kind: 'numeric', answer: 5, verify: '0.5*((-2+8)/2-(-2))*((2*3+0-1)/(1/2+2)/2+1)' },
      short: String.raw`בסיס $AM=5$, גובה $y_N=2$: $S=\dfrac{5\cdot 2}{2}=5$.`,
      full: [
        String.raw`$AM=3-(-2)=5$, והצלע $AM$ על ציר ה-$x$.`,
        String.raw`הגובה מ-$N(2,2)$ ל-$AM$ הוא $y_N=2$.`,
        String.raw`$S_{AMN}=\dfrac{5\cdot 2}{2}=5$ יחידות שטח – רבע משטח המשולש $ABC$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'agb-11',
  level: 3,
  topicId: T,
  subtopicIds: [CIR, LIN, SEG],
  intro: String.raw`מעגל שמרכזו בראשית הצירים $O$ עובר דרך הנקודה $A(2,4)$ (ראו שרטוט).`,
  diagram: scene({ ax: [-6, 12, -6, 7], points: { O: [0, 0], A: [2, 4] }, circles: [{ center: 'O', radius: Math.sqrt(20) }], segments: [['O', 'A']] }),
  solutionDiagram: scene({
    ax: [-6, 12, -6, 7],
    points: { O: [0, 0], A: [2, 4], D: [-2, -4], B: [10, 0], C: [0, 5] },
    circles: [{ center: 'O', radius: Math.sqrt(20) }],
    segments: [['D', 'A'], { from: 'B', to: 'C', accent: true }],
    angles: [{ at: 'A', from: 'O', to: 'B', right: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`משוואת המעגל היא $x^2+y^2=R^2$. מצאו את $R^2$.`,
      hints: [String.raw`הנקודה $A$ על המעגל, ולכן שיעוריה מקיימים את המשוואה.`],
      check: { kind: 'numeric', answer: 20, verify: '2^2+4^2' },
      short: String.raw`$R^2=2^2+4^2=20$, כלומר $x^2+y^2=20$.`,
      full: [String.raw`מציבים את $A(2,4)$: $R^2=2^2+4^2=4+16=20$.`, String.raw`משוואת המעגל: $x^2+y^2=20$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הישר $OA$ חותך את המעגל בנקודה נוספת, $D$. מהם שיעורי $D$?`,
      hints: [
        String.raw`מצאו את משוואת הישר $OA$ (ישר העובר דרך הראשית).`,
        String.raw`הציבו $y=2x$ במשוואת המעגל ופתרו.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$D(-4,\ -2)$`, String.raw`$D(2,\ -4)$`, String.raw`$D(-2,\ -4)$`, String.raw`$D(-2,\ 4)$`],
        correct: 2,
      },
      short: String.raw`$OA$: $y=2x$. הצבה: $5x^2=20$, $x=\pm 2$; הנקודה הנוספת היא $D(-2,-4)$.`,
      full: [
        String.raw`שיפוע $OA$: $\dfrac{4-0}{2-0}=2$, והישר עובר דרך הראשית: $y=2x$.`,
        String.raw`מציבים במשוואת המעגל: $x^2+(2x)^2=20$, כלומר $5x^2=20$ ו-$x^2=4$.`,
        String.raw`$x=2$ (זו הנקודה $A$) או $x=-2$, ואז $y=2\cdot(-2)=-4$.`,
        String.raw`$D(-2,-4)$. (כל ארבע הנקודות שבתשובות נמצאות על המעגל, אבל רק זו נמצאת גם על הישר $y=2x$.)`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`דרך $A$ מעבירים ישר $t$ המאונך לרדיוס $OA$ (זהו המשיק למעגל בנקודה $A$). מהי משוואת הישר $t$?`,
      hints: [
        String.raw`מכפלת השיפועים של ישרים מאונכים היא $-1$.`,
        String.raw`שיפוע $OA$ הוא $2$, ולכן שיפוע $t$ הוא $-\dfrac12$. הישר עובר דרך $A(2,4)$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$y=-\dfrac12x+5$`, String.raw`$y=-2x+8$`, String.raw`$y=\dfrac12x+3$`, String.raw`$y=-\dfrac12x+4$`],
        correct: 0,
      },
      short: String.raw`$m_t=-\dfrac12$, ולכן $y-4=-\dfrac12(x-2)$, כלומר $y=-\dfrac12x+5$.`,
      full: [
        String.raw`$m_{OA}=2$. מהתנאי $m_t\cdot m_{OA}=-1$ נקבל $m_t=-\dfrac12$.`,
        String.raw`לפי שיפוע ונקודה ($A$): $y-4=-\dfrac12(x-2)$.`,
        String.raw`$y=-\dfrac12x+1+4=-\dfrac12x+5$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הישר $t$ חותך את ציר ה-$x$ בנקודה $B$ ואת ציר ה-$y$ בנקודה $C$. חשבו את שטח המשולש $OBC$.`,
      hints: [
        String.raw`מצאו את $B$ (הציבו $y=0$) ואת $C$ (הציבו $x=0$).`,
        String.raw`המשולש $OBC$ ישר זווית ב-$O$, והניצבים שלו מונחים על הצירים.`,
      ],
      check: { kind: 'numeric', answer: 25, verify: '0.5*(2+2*4)*(4+2/2)' },
      short: String.raw`$B(10,0)$, $C(0,5)$, ולכן $S=\dfrac{10\cdot 5}{2}=25$.`,
      full: [
        String.raw`חיתוך עם ציר ה-$x$: $0=-\dfrac12x+5$, ולכן $x=10$ ו-$B(10,0)$.`,
        String.raw`חיתוך עם ציר ה-$y$: $y=5$, ולכן $C(0,5)$.`,
        String.raw`הצירים מאונכים זה לזה, ולכן $OB=10$ ו-$OC=5$ הם ניצבים.`,
        String.raw`$S_{OBC}=\dfrac{10\cdot 5}{2}=25$ יחידות שטח.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את אורך הקטע $BC$.`,
      hints: [String.raw`השתמשו בנוסחת המרחק בין $B(10,0)$ ל-$C(0,5)$.`],
      check: { kind: 'numeric', answer: 11.1803398875, verify: 'sqrt((2+2*4)^2+(4+2/2)^2)' },
      short: String.raw`$BC=\sqrt{10^2+5^2}=\sqrt{125}=5\sqrt5\approx 11.18$.`,
      full: [
        String.raw`$BC=\sqrt{(10-0)^2+(0-5)^2}=\sqrt{100+25}=\sqrt{125}$.`,
        String.raw`$BC=5\sqrt5\approx 11.18$.`,
        String.raw`בדיקה: $OA$ הוא הגובה ל-$BC$ במשולש $OBC$, ואכן $\dfrac{BC\cdot OA}{2}=\dfrac{\sqrt{125}\cdot\sqrt{20}}{2}=\dfrac{50}{2}=25$, כמו בסעיף ד.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'agb-12',
  level: 3,
  topicId: T,
  subtopicIds: [LIN, SEG],
  intro: String.raw`$ABCD$ הוא מעוין. נתונים שני קדקודים נגדיים: $A(-2,1)$ ו-$C(6,5)$. הקדקוד $B$ נמצא על הישר $y=1$ (ראו שרטוט). תזכורת: אלכסוני המעוין מאונכים זה לזה וחוצים זה את זה.`,
  diagram: scene({
    ax: [-4, 8, -1, 7],
    points: { A: [-2, 1], C: [6, 5] },
    lines: [{ a: [-3.5, 1], b: [7.5, 1], dashed: true }],
    segments: [{ from: 'A', to: 'C', dashed: true }],
    labels: [{ at: [7.5, 1], text: 'y = 1', dy: 14 }],
  }),
  solutionDiagram: scene({
    ax: [-4, 8, -1, 7],
    points: { A: [-2, 1], B: [3, 1], C: [6, 5], D: [1, 5], M: [2, 3] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [
      { from: 'A', to: 'C', dashed: true },
      { from: 'B', to: 'D', dashed: true },
    ],
    angles: [{ at: 'M', from: 'B', to: 'C', right: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי משוואת הישר שעליו מונח האלכסון $BD$?`,
      hints: [
        String.raw`האלכסון $BD$ עובר דרך אמצע $AC$ ומאונך ל-$AC$.`,
        String.raw`מצאו את אמצע $AC$ ואת שיפוע $AC$; שיפוע $BD$ הוא ההופכי הנגדי.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$y=\dfrac12x+2$`, String.raw`$y=2x-1$`, String.raw`$y=-2x+17$`, String.raw`$y=-2x+7$`],
        correct: 3,
      },
      short: String.raw`אמצע $AC$: $M(2,3)$; $m_{AC}=\dfrac12$, ולכן $m_{BD}=-2$ ו-$y-3=-2(x-2)$, כלומר $y=-2x+7$.`,
      full: [
        String.raw`אמצע $AC$: $M\left(\dfrac{-2+6}{2},\dfrac{1+5}{2}\right)=(2,3)$.`,
        String.raw`$m_{AC}=\dfrac{5-1}{6-(-2)}=\dfrac48=\dfrac12$.`,
        String.raw`$BD\perp AC$, ולכן $m_{BD}=-2$.`,
        String.raw`$BD$ עובר דרך $M$: $y-3=-2(x-2)$, כלומר $y=-2x+7$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של הקדקוד $B$.`,
      hints: [String.raw`$B$ נמצא גם על האלכסון $BD$ וגם על הישר $y=1$.`, String.raw`הציבו $y=1$ במשוואה $y=-2x+7$.`],
      check: { kind: 'numeric', answer: 3, verify: '(-2+6)/2+((1+5)/2-1)/2' },
      short: String.raw`$1=-2x+7$ נותן $x=3$, כלומר $B(3,1)$.`,
      full: [String.raw`$B$ הוא נקודת החיתוך של $y=-2x+7$ עם $y=1$.`, String.raw`$1=-2x+7$, ולכן $2x=6$ ו-$x=3$.`, String.raw`$B(3,1)$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מהם שיעורי הקדקוד $D$?`,
      hints: [
        String.raw`אלכסוני המעוין חוצים זה את זה, ולכן $M$ היא גם אמצע $BD$.`,
        String.raw`$2=\dfrac{3+x_D}{2}$ ו-$3=\dfrac{1+y_D}{2}$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$D(5,\ 1)$`, String.raw`$D(1,\ 5)$`, String.raw`$D(-1,\ 5)$`, String.raw`$D(2.5,\ 2)$`],
        correct: 1,
      },
      short: String.raw`$M(2,3)$ היא אמצע $BD$: $x_D=4-3=1$, $y_D=6-1=5$, כלומר $D(1,5)$.`,
      full: [
        String.raw`$M(2,3)$ היא אמצע $BD$, ו-$B(3,1)$.`,
        String.raw`$2=\dfrac{3+x_D}{2}$, ולכן $x_D=1$.`,
        String.raw`$3=\dfrac{1+y_D}{2}$, ולכן $y_D=5$.`,
        String.raw`$D(1,5)$. בדיקה: $D$ על הישר $y=-2x+7$, כי $-2\cdot 1+7=5$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את אורך צלע המעוין.`,
      hints: [String.raw`כל צלעות המעוין שוות. בחרו צלע נוחה לחישוב.`, String.raw`$A$ ו-$B$ נמצאות שתיהן על הישר $y=1$.`],
      check: { kind: 'numeric', answer: 5, verify: '(-2+6)/2+((1+5)/2-1)/2-(-2)' },
      short: String.raw`$AB=3-(-2)=5$ (ואכן גם $BC=\sqrt{3^2+4^2}=5$).`,
      full: [
        String.raw`$A(-2,1)$ ו-$B(3,1)$ באותו גובה, ולכן $AB=3-(-2)=5$.`,
        String.raw`בדיקה: $BC=\sqrt{(6-3)^2+(5-1)^2}=\sqrt{9+16}=5$ – הצלעות שוות, כנדרש במעוין.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המעוין.`,
      hints: [
        String.raw`שטח מעוין שווה למחצית מכפלת האלכסונים.`,
        String.raw`אפשרות אחרת: הצלע $AB$ אופקית, והגובה אליה הוא ההפרש בשיעורי ה-$y$ בין הישר $CD$ לישר $AB$.`,
      ],
      check: { kind: 'numeric', answer: 20, verify: '0.5*sqrt((6+2)^2+(5-1)^2)*2*sqrt((3-2)^2+(1-3)^2)' },
      short: String.raw`$AC=\sqrt{80}$, $BD=\sqrt{20}$, ולכן $S=\dfrac{\sqrt{80}\cdot\sqrt{20}}{2}=\dfrac{40}{2}=20$.`,
      full: [
        String.raw`$AC=\sqrt{8^2+4^2}=\sqrt{80}$.`,
        String.raw`$BD=\sqrt{(3-1)^2+(1-5)^2}=\sqrt{20}$.`,
        String.raw`$S=\dfrac{AC\cdot BD}{2}=\dfrac{\sqrt{80}\cdot\sqrt{20}}{2}=\dfrac{\sqrt{1600}}{2}=\dfrac{40}{2}=20$ יחידות שטח.`,
        String.raw`בדיקה בדרך אחרת: הבסיס $AB=5$ אופקי, והגובה אליו הוא $5-1=4$, ולכן $S=5\cdot 4=20$.`,
      ],
    },
  ],
};

export const ag581Basics: ExerciseSet = {
  id: 'ag581-basics',
  questionnaire: '35581',
  title: 'גאומטריה אנליטית: נקודות, ישרים ומעגל',
  topicIds: ['analytic-geometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
