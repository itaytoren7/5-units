import type { DiagramSpec, Exercise, ExerciseSet, GeoAngle, GeoSegment, Pt } from './types';

/**
 * סט: מעגל ומשיק למעגל (שאלון 35582, שאלה 1 – גאומטריה אנליטית).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 */

const T = 'analytic-geometry';
const CIR = 'analytic-circle';
const LIN = 'analytic-lines';
const DIST = 'analytic-distance-division';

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

const e1: Exercise = {
  id: 'agc-1',
  level: 1,
  topicId: T,
  subtopicIds: [CIR],
  intro: String.raw`נתון המעגל $x^2+y^2+10x-6y-2=0$ (ראו שרטוט).`,
  diagram: scene({ ax: [-12.5, 3, -4.5, 10.5], circles: [{ center: [-5, 3], radius: 6 }] }),
  solutionDiagram: scene({
    ax: [-12.5, 3, -4.5, 10.5],
    points: { M: [-5, 3], K: [1, 3] },
    circles: [{ center: 'M', radius: 6 }],
    segments: [{ from: 'M', to: 'K', label: 'R = 6', accent: true }],
    labels: [{ at: 'M', text: '(−5, 3)', dx: -6, dy: 18 }],
    noDots: ['K'],
    hide: ['K'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את רדיוס המעגל.`,
      hints: [
        String.raw`העבירו את המשוואה לצורה $(x-a)^2+(y-b)^2=R^2$ בעזרת השלמה לריבוע.`,
        String.raw`$x^2+10x=(x+5)^2-25$ ו-$y^2-6y=(y-3)^2-9$.`,
      ],
      check: { kind: 'numeric', answer: 6, verify: 'sqrt((10/2)^2+(6/2)^2+2)' },
      short: String.raw`$(x+5)^2+(y-3)^2=25+9+2=36$, ולכן $R=6$ (והמרכז $(-5,3)$).`,
      full: [
        String.raw`משלימים לריבוע בכל משתנה: $x^2+10x=(x+5)^2-25$, $\ y^2-6y=(y-3)^2-9$.`,
        String.raw`מציבים: $(x+5)^2-25+(y-3)^2-9-2=0$.`,
        String.raw`$(x+5)^2+(y-3)^2=36$.`,
        String.raw`זהו מעגל שמרכזו $(-5,3)$ ורדיוסו $R=\sqrt{36}=6$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'agc-2',
  level: 1,
  topicId: T,
  subtopicIds: [CIR],
  intro: String.raw`נתונה המשוואה $x^2+y^2+4x-10y+k=0$, כאשר $k$ הוא פרמטר. בשרטוט מוצג המעגל שמתקבל עבור אחד מערכי $k$.`,
  diagram: scene({ ax: [-7.5, 3.5, -1.5, 9.5], circles: [{ center: [-2, 5], radius: 3.2, dashed: true }] }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`עבור אילו ערכים של $k$ המשוואה מתארת מעגל?`,
      hints: [
        String.raw`השלימו לריבוע והעבירו את כל המספרים לאגף ימין. מה צריך לקיים אגף ימין כדי שיהיה $R^2$ של מעגל?`,
        String.raw`מתקבל $(x+2)^2+(y-5)^2=29-k$. דרשו שאגף ימין יהיה חיובי.`,
      ],
      check: { kind: 'choice', options: [String.raw`$k>29$`, String.raw`$k<29$`, String.raw`$k\le 29$`, String.raw`$k<-29$`], correct: 1 },
      short: String.raw`$(x+2)^2+(y-5)^2=29-k$; מעגל מתקבל רק כאשר $29-k>0$, כלומר $k<29$.`,
      full: [
        String.raw`משלימים לריבוע: $(x+2)^2-4+(y-5)^2-25+k=0$.`,
        String.raw`$(x+2)^2+(y-5)^2=29-k$.`,
        String.raw`כדי שהמשוואה תתאר מעגל, אגף ימין צריך להיות $R^2>0$: $\ 29-k>0\ \Rightarrow\ k<29$.`,
        String.raw`עבור $k=29$ מתקבלת נקודה בודדת $(-2,5)$, ועבור $k>29$ אין אף נקודה שמקיימת את המשוואה. לכן התשובה היא $k<29$ בלבד.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'agc-3',
  level: 1,
  topicId: T,
  subtopicIds: [CIR, DIST],
  intro: String.raw`מעגל שמרכזו $M(-1,4)$ עובר דרך הנקודה $A(5,-4)$ (ראו שרטוט). כותבים את משוואת המעגל בצורה $x^2+y^2+Cx+Dy+E=0$.`,
  diagram: scene({ ax: [-12.5, 10.5, -7.5, 15.5], points: { M: [-1, 4], A: [5, -4] }, circles: [{ center: 'M', radius: 10 }], segments: [{ from: 'M', to: 'A', dashed: true }] }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $E$.`,
      hints: [
        String.raw`הרדיוס הוא המרחק בין המרכז $M$ לנקודה $A$ שעל המעגל.`,
        String.raw`כתבו $(x+1)^2+(y-4)^2=R^2$, פתחו סוגריים והעבירו הכול לאגף אחד.`,
      ],
      check: { kind: 'numeric', answer: -83, verify: '(-1)^2+4^2-((5+1)^2+(-4-4)^2)' },
      short: String.raw`$R^2=6^2+8^2=100$; $(x+1)^2+(y-4)^2=100\ \Rightarrow\ x^2+y^2+2x-8y-83=0$, ולכן $E=-83$.`,
      full: [
        String.raw`$R^2=MA^2=(5-(-1))^2+(-4-4)^2=36+64=100$.`,
        String.raw`משוואת המעגל: $(x+1)^2+(y-4)^2=100$.`,
        String.raw`פותחים סוגריים: $x^2+2x+1+y^2-8y+16=100$.`,
        String.raw`$x^2+y^2+2x-8y-83=0$, כלומר $C=2$, $D=-8$ ו-$E=-83$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'agc-4',
  level: 1,
  topicId: T,
  subtopicIds: [CIR, LIN],
  intro: String.raw`נתון המעגל $(x-1)^2+(y-2)^2=40$ והנקודה $A(3,8)$ שעליו (ראו שרטוט).`,
  diagram: scene({ ax: [-7, 9.5, -5.5, 11], points: { A: [3, 8] }, circles: [{ center: [1, 2], radius: Math.sqrt(40) }] }),
  solutionDiagram: scene({
    ax: [-7, 9.5, -5.5, 11],
    points: { A: [3, 8], M: [1, 2], G: [6, 7] },
    circles: [{ center: 'M', radius: Math.sqrt(40) }],
    lines: [{ a: [-3, 10], b: [9, 6], accent: true }],
    segments: [['M', 'A']],
    angles: [{ at: 'A', from: 'M', to: 'G', right: true }],
    noDots: ['G'],
    hide: ['G'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיפוע המשיק למעגל בנקודה $A$.`,
      hints: [
        String.raw`המשיק למעגל מאונך לרדיוס בנקודת ההשקה.`,
        String.raw`מצאו את שיפוע הרדיוס $MA$, כאשר $M(1,2)$ הוא מרכז המעגל. מכפלת שיפועים של ישרים מאונכים היא $-1$.`,
      ],
      check: { kind: 'numeric', answer: -0.333333333, verify: '-(3-1)/(8-2)' },
      short: String.raw`שיפוע הרדיוס $MA$ הוא $\dfrac{8-2}{3-1}=3$, ולכן שיפוע המשיק הוא $-\dfrac13$.`,
      full: [
        String.raw`מרכז המעגל: $M(1,2)$. הנקודה $A$ אכן על המעגל: $(3-1)^2+(8-2)^2=4+36=40$.`,
        String.raw`שיפוע הרדיוס: $m_{MA}=\dfrac{8-2}{3-1}=3$.`,
        String.raw`המשיק מאונך לרדיוס בנקודת ההשקה, ולכן $m\cdot 3=-1$.`,
        String.raw`שיפוע המשיק: $m=-\dfrac13$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'agc-5',
  level: 2,
  topicId: T,
  subtopicIds: [CIR],
  intro: String.raw`נתונות שלוש משוואות:

**I.** $x^2+2y^2-4x-5=0$

**II.** $x^2+y^2-2x+6y+14=0$

**III.** $3x^2+3y^2-12x+18y-9=0$

רק אחת מהן מתארת מעגל (המעגל מוצג בשרטוט).`,
  diagram: scene({ ax: [-3.5, 7.5, -8, 2.5], circles: [{ center: [2, -3], radius: 4 }] }),
  solutionDiagram: scene({
    ax: [-3.5, 7.5, -8, 2.5],
    points: { M: [2, -3], P: [2 - Math.sqrt(7), 0], Q: [2 + Math.sqrt(7), 0], H: [2, 0] },
    circles: [{ center: 'M', radius: 4 }],
    segments: [{ from: 'P', to: 'Q', accent: true }, { from: 'M', to: 'H', dashed: true, label: '3' }, { from: 'M', to: 'Q', label: '4' }],
    angles: [{ at: 'H', from: 'M', to: 'Q', right: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו מהמשוואות מתארת מעגל?`,
      hints: [
        String.raw`במשוואת מעגל המקדמים של $x^2$ ושל $y^2$ שווים, ואחרי השלמה לריבוע אגף ימין חיובי.`,
        String.raw`ב-I המקדמים שונים. ב-II השלימו לריבוע ובדקו את הסימן של אגף ימין. ב-III חלקו קודם ב-$3$.`,
      ],
      check: { kind: 'choice', options: [String.raw`משוואה I`, String.raw`משוואה II`, String.raw`משוואה III`], correct: 2 },
      short: String.raw`ב-I המקדמים של $x^2,y^2$ שונים; ב-II מתקבל $R^2=-4<0$; III היא $(x-2)^2+(y+3)^2=16$: מעגל.`,
      full: [
        String.raw`I: המקדם של $x^2$ הוא $1$ ושל $y^2$ הוא $2$. המקדמים שונים, ולכן זו אינה משוואת מעגל.`,
        String.raw`II: $(x-1)^2-1+(y+3)^2-9+14=0\ \Rightarrow\ (x-1)^2+(y+3)^2=-4$. אגף ימין שלילי, ולכן אין אף נקודה שמקיימת את המשוואה.`,
        String.raw`III: מחלקים ב-$3$: $x^2+y^2-4x+6y-3=0$. משלימים לריבוע: $(x-2)^2-4+(y+3)^2-9-3=0\ \Rightarrow\ (x-2)^2+(y+3)^2=16$.`,
        String.raw`אגף ימין חיובי, ולכן משוואה III מתארת מעגל.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את רדיוס המעגל.`,
      hints: [String.raw`חלקו את המשוואה ב-$3$ והשלימו לריבוע.`, String.raw`$(x-2)^2+(y+3)^2=4+9+3$.`],
      check: { kind: 'numeric', answer: 4, verify: 'sqrt((12/3/2)^2+(18/3/2)^2+9/3)' },
      short: String.raw`$(x-2)^2+(y+3)^2=16$, ולכן $R=4$ (והמרכז $(2,-3)$).`,
      full: [
        String.raw`אחרי חלוקה ב-$3$: $x^2+y^2-4x+6y-3=0$.`,
        String.raw`$(x-2)^2+(y+3)^2=4+9+3=16$.`,
        String.raw`המרכז $M(2,-3)$ והרדיוס $R=4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`המעגל חותך את ציר ה-$x$ בשתי נקודות. חשבו את אורך המיתר שבין שתי הנקודות. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`על ציר ה-$x$ מתקיים $y=0$. הציבו במשוואת המעגל ופתרו.`,
        String.raw`$(x-2)^2+9=16$, כלומר $x=2\pm\sqrt7$. אורך המיתר הוא ההפרש בין שני הפתרונות.`,
      ],
      check: { kind: 'numeric', answer: 5.29150262, tol: 0.01, verify: '2*sqrt((2^2+3^2+3)-3^2)' },
      short: String.raw`$y=0$: $(x-2)^2=7$, $x=2\pm\sqrt7$; אורך המיתר $2\sqrt7\approx 5.29$.`,
      full: [
        String.raw`מציבים $y=0$ ב-$(x-2)^2+(y+3)^2=16$: $(x-2)^2+9=16$.`,
        String.raw`$(x-2)^2=7\ \Rightarrow\ x=2\pm\sqrt7$.`,
        String.raw`אורך המיתר: $(2+\sqrt7)-(2-\sqrt7)=2\sqrt7\approx 5.29$.`,
        String.raw`בדיקה: מרחק המרכז $(2,-3)$ מציר ה-$x$ הוא $3$, ולפי פיתגורס חצי המיתר הוא $\sqrt{4^2-3^2}=\sqrt7$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'agc-6',
  level: 2,
  topicId: T,
  subtopicIds: [CIR, DIST, LIN],
  intro: String.raw`הקטע $AB$ הוא קוטר במעגל, כאשר $A(-2,1)$ ו-$B(6,7)$ (ראו שרטוט).`,
  diagram: scene({ ax: [-4.5, 8.5, -2.5, 10.5], points: { A: [-2, 1], B: [6, 7] }, circles: [{ center: [2, 4], radius: 5 }], segments: [['A', 'B']] }),
  solutionDiagram: scene({
    ax: [-4.5, 8.5, -2.5, 10.5],
    points: { A: [-2, 1], B: [6, 7], M: [2, 4], C: [5, 0] },
    circles: [{ center: 'M', radius: 5 }],
    segments: [['A', 'B'], { from: 'A', to: 'C', accent: true }, { from: 'B', to: 'C', accent: true }],
    angles: [{ at: 'C', from: 'A', to: 'B', right: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את רדיוס המעגל.`,
      hints: [String.raw`הרדיוס הוא חצי מאורך הקוטר.`, String.raw`חשבו את $AB$ בעזרת נוסחת המרחק בין שתי נקודות.`],
      check: { kind: 'numeric', answer: 5, verify: 'sqrt((6+2)^2+(7-1)^2)/2' },
      short: String.raw`$AB=\sqrt{8^2+6^2}=10$, ולכן $R=5$.`,
      full: [String.raw`$AB=\sqrt{(6-(-2))^2+(7-1)^2}=\sqrt{64+36}=10$.`, String.raw`$AB$ קוטר, ולכן $R=\dfrac{AB}{2}=5$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`כותבים את משוואת המעגל בצורה $x^2+y^2+Cx+Dy+E=0$. מצאו את $E$.`,
      hints: [
        String.raw`מרכז המעגל הוא אמצע הקוטר $AB$.`,
        String.raw`המרכז הוא $(2,4)$. כתבו $(x-2)^2+(y-4)^2=25$ ופתחו סוגריים.`,
      ],
      check: { kind: 'numeric', answer: -5, verify: '((-2+6)/2)^2+((1+7)/2)^2-((6+2)^2+(7-1)^2)/4' },
      short: String.raw`המרכז $(2,4)$: $(x-2)^2+(y-4)^2=25\ \Rightarrow\ x^2+y^2-4x-8y-5=0$, ולכן $E=-5$.`,
      full: [
        String.raw`המרכז הוא אמצע הקוטר: $M\left(\dfrac{-2+6}{2},\dfrac{1+7}{2}\right)=(2,4)$.`,
        String.raw`משוואת המעגל: $(x-2)^2+(y-4)^2=25$.`,
        String.raw`$x^2-4x+4+y^2-8y+16-25=0\ \Rightarrow\ x^2+y^2-4x-8y-5=0$.`,
        String.raw`$C=-4$, $D=-8$, $E=-5$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו שהנקודה $C(5,0)$ נמצאת על המעגל, והראו בעזרת שיפועים ש-$\angle ACB=90^\circ$.`,
      hints: [
        String.raw`נקודה נמצאת על המעגל אם שיעוריה מקיימים את משוואת המעגל.`,
        String.raw`חשבו את שיפועי $AC$ ו-$BC$ ובדקו שמכפלתם $-1$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$(5-2)^2+(0-4)^2=25$ – על המעגל; $m_{AC}=-\dfrac17$, $m_{BC}=7$, מכפלתם $-1$ ולכן $\angle ACB=90^\circ$.`,
      full: [
        String.raw`הצבה במשוואת המעגל: $(5-2)^2+(0-4)^2=9+16=25$. השוויון מתקיים, ולכן $C$ על המעגל.`,
        String.raw`$m_{AC}=\dfrac{0-1}{5-(-2)}=-\dfrac17$.`,
        String.raw`$m_{BC}=\dfrac{0-7}{5-6}=7$.`,
        String.raw`$m_{AC}\cdot m_{BC}=-\dfrac17\cdot 7=-1$, ולכן $AC\perp BC$, כלומר $\angle ACB=90^\circ$.`,
        String.raw`זה מתאים למשפט: זווית היקפית שנשענת על קוטר היא זווית ישרה.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'agc-7',
  level: 2,
  topicId: T,
  subtopicIds: [CIR],
  intro: String.raw`נתונה המשוואה $x^2+y^2-2mx+4y+m+6=0$, כאשר $m$ הוא פרמטר. בשרטוט מוצג המעגל שמתקבל עבור $m=4$.`,
  diagram: scene({ ax: [-2, 8.5, -6.5, 2.5], circles: [{ center: [4, -2], radius: Math.sqrt(10) }], labels: [{ at: [4, -2], text: 'm = 4' }] }),
  solutionDiagram: scene({
    ax: [-5.5, 2, -5.5, 2],
    points: { M: [-2, -2], K: [-2, 0], L: [0, -2] },
    circles: [{ center: 'M', radius: 2 }],
    segments: [{ from: 'M', to: 'K', dashed: true, label: '2' }, { from: 'M', to: 'L', dashed: true, label: '2' }],
    labels: [{ at: [-3.6, -4.6], text: 'm = −2' }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`עבור אילו ערכים של $m$ המשוואה מתארת מעגל?`,
      hints: [
        String.raw`השלימו לריבוע: $x^2-2mx=(x-m)^2-m^2$ ו-$y^2+4y=(y+2)^2-4$.`,
        String.raw`מתקבל $(x-m)^2+(y+2)^2=m^2-m-2$. פתרו את אי-השוויון $m^2-m-2>0$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$-1<m<2$`, String.raw`$m<-1$ או $m>2$`, String.raw`$m>2$`, String.raw`$m<-2$ או $m>1$`], correct: 1 },
      short: String.raw`$(x-m)^2+(y+2)^2=m^2-m-2$; דורשים $(m-2)(m+1)>0$, כלומר $m<-1$ או $m>2$.`,
      full: [
        String.raw`$(x-m)^2-m^2+(y+2)^2-4+m+6=0$.`,
        String.raw`$(x-m)^2+(y+2)^2=m^2-m-2$.`,
        String.raw`מעגל מתקבל כאשר $R^2>0$: $\ m^2-m-2>0\ \Rightarrow\ (m-2)(m+1)>0$.`,
        String.raw`פרבולה "מחייכת" שמתאפסת ב-$m=-1$ וב-$m=2$, ולכן היא חיובית עבור $m<-1$ או $m>2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מציבים $m=-2$. מצאו את רדיוס המעגל שמתקבל.`,
      hints: [String.raw`הציבו $m=-2$ בביטוי של $R^2$ שמצאתם בסעיף א.`, String.raw`$R^2=m^2-m-2$.`],
      check: { kind: 'numeric', answer: 2, verify: 'sqrt((-2)^2+2^2-(-2+6))' },
      short: String.raw`$R^2=(-2)^2-(-2)-2=4$, ולכן $R=2$.`,
      full: [
        String.raw`$m=-2$ נמצא בתחום $m<-1$, ולכן מתקבל מעגל.`,
        String.raw`$R^2=m^2-m-2=4+2-2=4\ \Rightarrow\ R=2$.`,
        String.raw`משוואת המעגל: $(x+2)^2+(y+2)^2=4$, ומרכזו $(-2,-2)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו שהמעגל מסעיף ב משיק לשני הצירים.`,
      hints: [
        String.raw`מעגל משיק לישר כאשר מרחק המרכז מהישר שווה לרדיוס.`,
        String.raw`מרחק הנקודה $(-2,-2)$ מציר ה-$x$ הוא $|y|$, ומציר ה-$y$ הוא $|x|$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`מרחק המרכז $(-2,-2)$ מכל אחד מהצירים הוא $2=R$, ולכן המעגל משיק לשניהם.`,
      full: [
        String.raw`המרכז $M(-2,-2)$ והרדיוס $R=2$.`,
        String.raw`מרחק $M$ מציר ה-$x$: $|y_M|=2=R$, ולכן המעגל משיק לציר ה-$x$ (בנקודה $(-2,0)$).`,
        String.raw`מרחק $M$ מציר ה-$y$: $|x_M|=2=R$, ולכן המעגל משיק לציר ה-$y$ (בנקודה $(0,-2)$).`,
        String.raw`דרך נוספת: מציבים $y=0$ ומקבלים $(x+2)^2=0$, פתרון יחיד; מציבים $x=0$ ומקבלים $(y+2)^2=0$, פתרון יחיד.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'agc-8',
  level: 2,
  topicId: T,
  subtopicIds: [CIR, LIN],
  intro: String.raw`נתון המעגל $x^2+y^2-8x+2y-8=0$, שמרכזו $M$. הנקודה $A(7,3)$ נמצאת על המעגל (ראו שרטוט). מעבירים משיק למעגל בנקודה $A$.`,
  diagram: scene({ ax: [-2.5, 12.5, -7, 9.5], points: { A: [7, 3] }, circles: [{ center: [4, -1], radius: 5 }] }),
  solutionDiagram: scene({
    ax: [-2.5, 12.5, -7, 9.5],
    points: { A: [7, 3], M: [4, -1], P: [11, 0] },
    circles: [{ center: 'M', radius: 5 }],
    lines: [{ a: [-1, 9], b: [12.2, -0.9], accent: true }],
    segments: [['M', 'A'], { from: 'M', to: 'P', dashed: true }],
    angles: [{ at: 'A', from: 'M', to: 'P', right: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`משוואת המשיק היא $y=mx+n$. מצאו את $n$.`,
      hints: [
        String.raw`מצאו את מרכז המעגל בעזרת השלמה לריבוע, ואת שיפוע הרדיוס $MA$.`,
        String.raw`$M(4,-1)$ ושיפוע הרדיוס $\dfrac43$. המשיק מאונך לרדיוס ועובר דרך $A(7,3)$.`,
      ],
      check: { kind: 'numeric', answer: 8.25, verify: '3-(-(7-4)/(3+1))*7' },
      short: String.raw`$M(4,-1)$, $m_{MA}=\dfrac43$, שיפוע המשיק $-\dfrac34$: $y-3=-\dfrac34(x-7)$, כלומר $y=-\dfrac34x+8\dfrac14$ ו-$n=8.25$.`,
      full: [
        String.raw`$(x-4)^2-16+(y+1)^2-1-8=0\ \Rightarrow\ (x-4)^2+(y+1)^2=25$. המרכז $M(4,-1)$ והרדיוס $5$.`,
        String.raw`שיפוע הרדיוס: $m_{MA}=\dfrac{3-(-1)}{7-4}=\dfrac43$.`,
        String.raw`המשיק מאונך לרדיוס, ולכן שיפועו $-\dfrac34$.`,
        String.raw`$y-3=-\dfrac34(x-7)\ \Rightarrow\ y=-\dfrac34x+\dfrac{21}{4}+3=-\dfrac34x+\dfrac{33}{4}$.`,
        String.raw`$n=\dfrac{33}{4}=8.25$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`המשיק חותך את ציר ה-$x$ בנקודה $P$. מצאו את שיעור ה-$x$ של $P$.`,
      hints: [String.raw`על ציר ה-$x$ מתקיים $y=0$.`, String.raw`פתרו $0=-\dfrac34x+\dfrac{33}{4}$.`],
      check: { kind: 'numeric', answer: 11, verify: '7+3/((7-4)/(3+1))' },
      short: String.raw`$0=-\dfrac34x+\dfrac{33}{4}\ \Rightarrow\ x=11$, כלומר $P(11,0)$.`,
      full: [String.raw`מציבים $y=0$ במשוואת המשיק: $\dfrac34x=\dfrac{33}{4}$.`, String.raw`$3x=33\ \Rightarrow\ x=11$.`, String.raw`$P(11,0)$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש $MAP$.`,
      hints: [
        String.raw`איזו זווית במשולש $MAP$ ידועה? זכרו ש-$AP$ מונח על המשיק.`,
        String.raw`המשולש ישר זווית ב-$A$, ולכן שטחו $\dfrac{MA\cdot AP}{2}$. חשבו את $AP$ בנוסחת המרחק.`,
      ],
      check: { kind: 'numeric', answer: 12.5, verify: 'abs((7-4)*(0+1)-(11-4)*(3+1))/2' },
      short: String.raw`$\angle MAP=90^\circ$, $MA=5$, $AP=\sqrt{4^2+3^2}=5$; השטח $\dfrac{5\cdot 5}{2}=12.5$.`,
      full: [
        String.raw`הרדיוס $MA$ מאונך למשיק $AP$, ולכן המשולש $MAP$ ישר זווית ב-$A$.`,
        String.raw`$MA=R=5$.`,
        String.raw`$AP=\sqrt{(11-7)^2+(0-3)^2}=\sqrt{16+9}=5$.`,
        String.raw`$S_{MAP}=\dfrac{MA\cdot AP}{2}=\dfrac{5\cdot 5}{2}=12.5$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'agc-9',
  level: 3,
  topicId: T,
  subtopicIds: [CIR, LIN, DIST],
  intro: String.raw`מעגל שמרכזו $M$ עובר דרך שלוש הנקודות $A(-1,5)$, $B(6,6)$ ו-$C(7,-1)$ (ראו שרטוט).`,
  diagram: scene({ ax: [-3.5, 11.5, -4.5, 9], points: { A: [-1, 5], B: [6, 6], C: [7, -1] }, circles: [{ center: [3, 2], radius: 5 }] }),
  solutionDiagram: scene({
    ax: [-3.5, 11.5, -4.5, 9],
    points: { A: [-1, 5], B: [6, 6], C: [7, -1], M: [3, 2], P: [10, 3] },
    circles: [{ center: 'M', radius: 5 }],
    lines: [
      { a: [2, 9], b: [11.2, 2.1], accent: true },
      { a: [5.5, -3], b: [10.9, 4.2], accent: true },
    ],
    segments: [{ from: 'A', to: 'C', dashed: true }, ['M', 'B']],
    angles: [
      { at: 'B', from: 'M', to: 'P', right: true },
      { at: 'C', from: 'M', to: 'P', right: true },
    ],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את משוואת המעגל. הקלידו את רדיוס המעגל.`,
      hints: [
        String.raw`כתבו את משוואת המעגל בצורה $x^2+y^2+ax+by+c=0$ והציבו בה כל אחת משלוש הנקודות.`,
        String.raw`מתקבלות שלוש משוואות: $26-a+5b+c=0$, $\ 72+6a+6b+c=0$, $\ 50+7a-b+c=0$. חסרו משוואות זו מזו כדי להיפטר מ-$c$.`,
        String.raw`אחרי שמצאתם את $a,b,c$, השלימו לריבוע כדי למצוא את המרכז ואת הרדיוס.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: 'sqrt((6+1)^2+(6-5)^2)*sqrt((7-6)^2+(-1-6)^2)*sqrt((7+1)^2+(-1-5)^2)/(2*abs((6+1)*(-1-5)-(7+1)*(6-5)))' },
      short: String.raw`הצבת שלוש הנקודות נותנת $x^2+y^2-6x-4y-12=0$, כלומר $(x-3)^2+(y-2)^2=25$: $M(3,2)$ ו-$R=5$.`,
      full: [
        String.raw`נכתוב $x^2+y^2+ax+by+c=0$ ונציב את הנקודות. $A(-1,5)$: $\ 26-a+5b+c=0$. $B(6,6)$: $\ 72+6a+6b+c=0$. $C(7,-1)$: $\ 50+7a-b+c=0$.`,
        String.raw`מחסרים את הראשונה מהשנייה: $46+7a+b=0$. מחסרים את השלישית מהשנייה: $22-a+7b=0$.`,
        String.raw`מהמשוואה האחרונה $a=22+7b$. מציבים: $46+7(22+7b)+b=0\ \Rightarrow\ 200+50b=0\ \Rightarrow\ b=-4$, ואז $a=-6$.`,
        String.raw`מהמשוואה הראשונה: $c=-26+a-5b=-26-6+20=-12$.`,
        String.raw`משוואת המעגל: $x^2+y^2-6x-4y-12=0$, כלומר $(x-3)^2+(y-2)^2=9+4+12=25$.`,
        String.raw`המרכז $M(3,2)$ והרדיוס $R=5$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו שהקטע $AC$ הוא קוטר במעגל.`,
      hints: [String.raw`מיתר הוא קוטר אם הוא עובר דרך מרכז המעגל.`, String.raw`מצאו את אמצע הקטע $AC$ והשוו למרכז $M$.`],
      check: { kind: 'self' },
      short: String.raw`אמצע $AC$ הוא $\left(\dfrac{-1+7}{2},\dfrac{5-1}{2}\right)=(3,2)=M$, ולכן $AC$ עובר דרך המרכז והוא קוטר.`,
      full: [
        String.raw`אמצע הקטע $AC$: $\left(\dfrac{-1+7}{2},\dfrac{5+(-1)}{2}\right)=(3,2)$.`,
        String.raw`זו בדיוק הנקודה $M$, מרכז המעגל. $A$ ו-$C$ על המעגל והמיתר $AC$ עובר דרך המרכז, ולכן $AC$ קוטר.`,
        String.raw`בדיקה: $AC=\sqrt{8^2+6^2}=10=2R$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מעבירים משיק למעגל בנקודה $B$. משוואת המשיק היא $y=mx+n$. מצאו את $n$.`,
      hints: [String.raw`המשיק מאונך לרדיוס $MB$.`, String.raw`שיפוע $MB$ הוא $\dfrac43$, ולכן שיפוע המשיק $-\dfrac34$. המשיק עובר דרך $B(6,6)$.`],
      check: { kind: 'numeric', answer: 10.5, verify: '6-(-(6-3)/(6-2))*6' },
      short: String.raw`$m_{MB}=\dfrac43$, שיפוע המשיק $-\dfrac34$: $y-6=-\dfrac34(x-6)$, כלומר $y=-\dfrac34x+10.5$.`,
      full: [
        String.raw`$m_{MB}=\dfrac{6-2}{6-3}=\dfrac43$.`,
        String.raw`המשיק מאונך לרדיוס, ולכן שיפועו $-\dfrac34$.`,
        String.raw`$y-6=-\dfrac34(x-6)\ \Rightarrow\ y=-\dfrac34x+4.5+6=-\dfrac34x+10.5$.`,
        String.raw`$n=10.5$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`המשיק למעגל בנקודה $B$ והמשיק למעגל בנקודה $C$ נפגשים בנקודה $P$. מצאו את שיעור ה-$x$ של $P$.`,
      hints: [
        String.raw`מצאו את משוואת המשיק בנקודה $C$ באותה דרך: הוא מאונך לרדיוס $MC$.`,
        String.raw`המשיק ב-$C$: $y+1=\dfrac43(x-7)$. השוו אותו למשיק ב-$B$.`,
      ],
      check: { kind: 'numeric', answer: 10, verify: 'root("-0.75*x+10.5-(4/3*(x-7)-1)", 0, 20)' },
      short: String.raw`המשיק ב-$C$: $y=\dfrac43x-\dfrac{31}{3}$. השוואה עם $y=-\dfrac34x+10.5$ נותנת $x=10$, כלומר $P(10,3)$.`,
      full: [
        String.raw`$m_{MC}=\dfrac{-1-2}{7-3}=-\dfrac34$, ולכן שיפוע המשיק ב-$C$ הוא $\dfrac43$.`,
        String.raw`המשיק ב-$C$: $y+1=\dfrac43(x-7)\ \Rightarrow\ y=\dfrac43x-\dfrac{31}{3}$.`,
        String.raw`משווים: $-\dfrac34x+\dfrac{21}{2}=\dfrac43x-\dfrac{31}{3}$. כופלים ב-$12$: $-9x+126=16x-124$.`,
        String.raw`$25x=250\ \Rightarrow\ x=10$, ואז $y=-7.5+10.5=3$. לכן $P(10,3)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הוכיחו שהמרובע $MBPC$ הוא ריבוע, וחשבו את שטחו.`,
      hints: [
        String.raw`אילו זוויות במרובע ידועות כבר? חשבו על הקשר בין רדיוס למשיק, ועל שיפועי $MB$ ו-$MC$.`,
        String.raw`מרובע עם שלוש זוויות ישרות הוא מלבן. מלבן עם שתי צלעות סמוכות שוות הוא ריבוע.`,
      ],
      check: { kind: 'numeric', answer: 25, verify: 'abs((3*6-6*2)+(6*3-10*6)+(10*(-1)-7*3)+(7*2-3*(-1)))/2' },
      short: String.raw`$\angle B=\angle C=90^\circ$ (רדיוס ומשיק), $\angle M=90^\circ$ כי $\dfrac43\cdot\left(-\dfrac34\right)=-1$, ו-$MB=MC=5$: ריבוע ששטחו $25$.`,
      full: [
        String.raw`$MB\perp BP$ ו-$MC\perp CP$, כי רדיוס מאונך למשיק בנקודת ההשקה. לכן $\angle MBP=\angle MCP=90^\circ$.`,
        String.raw`$m_{MB}\cdot m_{MC}=\dfrac43\cdot\left(-\dfrac34\right)=-1$, ולכן $\angle BMC=90^\circ$.`,
        String.raw`במרובע $MBPC$ שלוש זוויות ישרות, ולכן הוא מלבן.`,
        String.raw`$MB=MC=R=5$: במלבן יש שתי צלעות סמוכות שוות, ולכן הוא ריבוע.`,
        String.raw`שטח הריבוע: $5^2=25$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'agc-10',
  level: 3,
  topicId: T,
  subtopicIds: [CIR, LIN],
  intro: String.raw`נתונה המשוואה $x^2+y^2-6x+2ky+3k+19=0$, כאשר $k$ הוא פרמטר.`,
  diagram: scene({
    ax: [-2.5, 9, -10.5, 2.5],
    circles: [{ center: [3, -6], radius: Math.sqrt(8) }],
    lines: [{ a: [0.8, -10.4], b: [7, 2] }],
    labels: [{ at: [7, 2], text: 'y = 2x − 12', dx: 36, dy: 6 }],
  }),
  solutionDiagram: scene({
    ax: [-3.5, 9, -11, 3],
    points: { M: [3, -6], A: [5, -4], B: [1, -8] },
    circles: [{ center: 'M', radius: Math.sqrt(8) }],
    lines: [
      { a: [-1.5, 2.5], b: [8.5, -7.5], accent: true },
      { a: [-3, -4], b: [3.8, -10.8], accent: true },
    ],
    segments: [{ from: 'A', to: 'B', dashed: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`עבור אילו ערכים של $k$ המשוואה מתארת מעגל?`,
      hints: [
        String.raw`השלימו לריבוע: $(x-3)^2-9+(y+k)^2-k^2+3k+19=0$.`,
        String.raw`דרשו $R^2=k^2-3k-10>0$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$k<-2$ או $k>5$`, String.raw`$-2<k<5$`, String.raw`$k<-5$ או $k>2$`, String.raw`כל $k$`], correct: 0 },
      short: String.raw`$(x-3)^2+(y+k)^2=k^2-3k-10$; דורשים $(k-5)(k+2)>0$, כלומר $k<-2$ או $k>5$.`,
      full: [
        String.raw`$(x-3)^2-9+(y+k)^2-k^2+3k+19=0$.`,
        String.raw`$(x-3)^2+(y+k)^2=k^2-3k-10$.`,
        String.raw`מעגל מתקבל כאשר $k^2-3k-10>0$, כלומר $(k-5)(k+2)>0$.`,
        String.raw`הפתרון: $k<-2$ או $k>5$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון שהמשוואה מתארת מעגל שמרכזו נמצא על הישר $y=2x-12$ (ראו שרטוט). מצאו את $k$.`,
      hints: [String.raw`קראו את שיעורי המרכז מהצורה $(x-3)^2+(y+k)^2=R^2$.`, String.raw`המרכז הוא $(3,-k)$. הציבו אותו במשוואת הישר.`],
      check: { kind: 'numeric', answer: 6, verify: '-(2*3-12)' },
      short: String.raw`המרכז $(3,-k)$ על הישר: $-k=2\cdot 3-12=-6$, ולכן $k=6$ (מתאים לתנאי $k>5$).`,
      full: [
        String.raw`מרכז המעגל הוא $(3,-k)$.`,
        String.raw`המרכז על הישר $y=2x-12$: $\ -k=2\cdot 3-12=-6$.`,
        String.raw`$k=6$. הערך נמצא בתחום $k>5$ מסעיף א, ולכן אכן מתקבל מעגל.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את רדיוס המעגל עבור ה-$k$ שמצאתם. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו את $k$ בביטוי $R^2=k^2-3k-10$.`],
      check: { kind: 'numeric', answer: 2.82842712, tol: 0.01, verify: 'sqrt(3^2+6^2-(3*6+19))' },
      short: String.raw`$R^2=36-18-10=8$, ולכן $R=\sqrt8=2\sqrt2\approx 2.83$.`,
      full: [
        String.raw`$R^2=k^2-3k-10=36-18-10=8$.`,
        String.raw`$R=\sqrt8=2\sqrt2\approx 2.83$.`,
        String.raw`משוואת המעגל: $(x-3)^2+(y+6)^2=8$, ומרכזו $M(3,-6)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הנקודה $A(5,-4)$ נמצאת על המעגל. משוואת המשיק למעגל בנקודה $A$ היא $y=mx+n$. מצאו את $n$.`,
      hints: [String.raw`מצאו את שיפוע הרדיוס $MA$, כאשר $M(3,-6)$.`, String.raw`שיפוע הרדיוס $1$, ולכן שיפוע המשיק $-1$. המשיק עובר דרך $A(5,-4)$.`],
      check: { kind: 'numeric', answer: 1, verify: '-4-(-(5-3)/(-4+6))*5' },
      short: String.raw`$m_{MA}=\dfrac{-4+6}{5-3}=1$, שיפוע המשיק $-1$: $y+4=-(x-5)$, כלומר $y=-x+1$ ו-$n=1$.`,
      full: [
        String.raw`בדיקה ש-$A$ על המעגל: $(5-3)^2+(-4+6)^2=4+4=8$.`,
        String.raw`$m_{MA}=\dfrac{-4-(-6)}{5-3}=1$.`,
        String.raw`המשיק מאונך לרדיוס, ולכן שיפועו $-1$.`,
        String.raw`$y-(-4)=-(x-5)\ \Rightarrow\ y=-x+1$. לכן $n=1$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`ישר נוסף, המקביל למשיק מסעיף ד, משיק למעגל בנקודה $B$. מצאו את שיעור ה-$y$ של $B$.`,
      hints: [
        String.raw`שני משיקים מקבילים מאונכים לאותו קוטר. מה אפשר לומר על $A$, $M$ ו-$B$?`,
        String.raw`$AB$ קוטר, ולכן $M$ הוא אמצע הקטע $AB$.`,
      ],
      check: { kind: 'numeric', answer: -8, verify: '2*(-6)-(-4)' },
      short: String.raw`$AB$ קוטר ו-$M(3,-6)$ אמצעו: $B(2\cdot 3-5,\ 2\cdot(-6)+4)=(1,-8)$, ולכן $y_B=-8$.`,
      full: [
        String.raw`הרדיוס $MB$ מאונך למשיק ב-$B$, והרדיוס $MA$ מאונך למשיק ב-$A$. המשיקים מקבילים, ולכן $MA$ ו-$MB$ על אותו ישר: $AB$ קוטר.`,
        String.raw`$M$ הוא אמצע $AB$: $\ \dfrac{5+x_B}{2}=3\ \Rightarrow\ x_B=1$, $\ \dfrac{-4+y_B}{2}=-6\ \Rightarrow\ y_B=-8$.`,
        String.raw`$B(1,-8)$. בדיקה: $(1-3)^2+(-8+6)^2=8$. המשיק ב-$B$ הוא $y=-x-7$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'agc-11',
  level: 3,
  topicId: T,
  subtopicIds: [CIR, LIN, DIST],
  intro: String.raw`מעגל עובר דרך הנקודות $A(3,10)$ ו-$B(9,4)$, ומרכזו $M$ נמצא על הישר $y=2x-1$ (ראו שרטוט).`,
  diagram: scene({
    ax: [-6.5, 11.5, -5.5, 12.5],
    points: { A: [3, 10], B: [9, 4] },
    circles: [{ center: [2, 3], radius: Math.sqrt(50) }],
    lines: [{ a: [-2, -5], b: [6.5, 12] }],
    labels: [{ at: [-2, -5], text: 'y = 2x − 1', dx: -38, dy: 4 }],
  }),
  solutionDiagram: scene({
    ax: [-6.5, 11.5, -5.5, 12.5],
    points: { A: [3, 10], B: [9, 4], M: [2, 3] },
    circles: [{ center: 'M', radius: Math.sqrt(50) }],
    lines: [
      { a: [-2, -5], b: [6.5, 12], dashed: true },
      { a: [7.9, 11.7], b: [10.2, -4.4], accent: true },
    ],
    segments: [['M', 'A'], ['M', 'B'], ['A', 'B']],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של המרכז $M$.`,
      hints: [
        String.raw`סמנו $M(t,\,2t-1)$. המרכז נמצא במרחק שווה מכל הנקודות שעל המעגל.`,
        String.raw`$MA^2=MB^2$: $\ (t-3)^2+(2t-11)^2=(t-9)^2+(2t-5)^2$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'root("(x-3)^2+(2*x-1-10)^2-(x-9)^2-(2*x-1-4)^2", -10, 10)' },
      short: String.raw`$M(t,2t-1)$ ו-$MA^2=MB^2$: $\ 5t^2-50t+130=5t^2-38t+106$, ולכן $t=2$ ו-$M(2,3)$.`,
      full: [
        String.raw`המרכז על הישר $y=2x-1$, ולכן נסמן $M(t,\,2t-1)$.`,
        String.raw`$MA=MB=R$, ולכן $(t-3)^2+(2t-1-10)^2=(t-9)^2+(2t-1-4)^2$.`,
        String.raw`אגף שמאל: $t^2-6t+9+4t^2-44t+121=5t^2-50t+130$. אגף ימין: $t^2-18t+81+4t^2-20t+25=5t^2-38t+106$.`,
        String.raw`$-50t+130=-38t+106\ \Rightarrow\ 12t=24\ \Rightarrow\ t=2$.`,
        String.raw`$M(2,3)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את רדיוס המעגל. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הרדיוס הוא המרחק מהמרכז לנקודה שעל המעגל, למשל $MA$.`],
      check: { kind: 'numeric', answer: 7.07106781, tol: 0.01, verify: 'sqrt((2-3)^2+(2*2-1-10)^2)' },
      short: String.raw`$R=MA=\sqrt{1^2+7^2}=\sqrt{50}\approx 7.07$; המעגל: $(x-2)^2+(y-3)^2=50$.`,
      full: [
        String.raw`$R^2=MA^2=(3-2)^2+(10-3)^2=1+49=50$.`,
        String.raw`$R=\sqrt{50}=5\sqrt2\approx 7.07$.`,
        String.raw`בדיקה: $MB^2=(9-2)^2+(4-3)^2=49+1=50$. משוואת המעגל: $(x-2)^2+(y-3)^2=50$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מעבירים משיק למעגל בנקודה $B$. משוואת המשיק היא $y=mx+n$. מצאו את $n$.`,
      hints: [String.raw`המשיק מאונך לרדיוס $MB$.`, String.raw`שיפוע $MB$ הוא $\dfrac17$, ולכן שיפוע המשיק $-7$. המשיק עובר דרך $B(9,4)$.`],
      check: { kind: 'numeric', answer: 67, verify: '4-(-(9-2)/(4-3))*9' },
      short: String.raw`$m_{MB}=\dfrac17$, שיפוע המשיק $-7$: $y-4=-7(x-9)$, כלומר $y=-7x+67$ ו-$n=67$.`,
      full: [
        String.raw`$m_{MB}=\dfrac{4-3}{9-2}=\dfrac17$.`,
        String.raw`המשיק מאונך לרדיוס, ולכן שיפועו $-7$.`,
        String.raw`$y-4=-7(x-9)\ \Rightarrow\ y=-7x+63+4=-7x+67$.`,
        String.raw`$n=67$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המשולש $ABM$.`,
      hints: [
        String.raw`המשולש $ABM$ שווה שוקיים ($MA=MB=R$). הגובה לבסיס $AB$ יוצא מ-$M$ אל אמצע $AB$.`,
        String.raw`אמצע $AB$ הוא $(6,7)$. חשבו את $AB$ ואת המרחק מ-$M$ לאמצע $AB$.`,
      ],
      check: { kind: 'numeric', answer: 24, verify: 'abs((3-2)*(4-3)-(9-2)*(10-3))/2' },
      short: String.raw`$AB=\sqrt{72}$, הגובה מ-$M$ לאמצע $AB$ $(6,7)$ הוא $\sqrt{32}$; השטח $\dfrac{\sqrt{72}\cdot\sqrt{32}}{2}=24$.`,
      full: [
        String.raw`$AB=\sqrt{(9-3)^2+(4-10)^2}=\sqrt{72}$.`,
        String.raw`$MA=MB$, ולכן המשולש שווה שוקיים והגובה לבסיס $AB$ הוא גם תיכון: הוא מגיע לאמצע $AB$, הנקודה $E(6,7)$.`,
        String.raw`$ME=\sqrt{(6-2)^2+(7-3)^2}=\sqrt{32}$.`,
        String.raw`$S_{ABM}=\dfrac{AB\cdot ME}{2}=\dfrac{\sqrt{72}\cdot\sqrt{32}}{2}=\dfrac{\sqrt{2304}}{2}=\dfrac{48}{2}=24$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'agc-12',
  level: 3,
  topicId: T,
  subtopicIds: [CIR, LIN, DIST],
  intro: String.raw`מעגל שמרכזו $M$ נמצא ברביע הראשון חותך את ציר ה-$y$ בנקודות $A(0,8)$ ו-$B(0,18)$, ומשיק לציר ה-$x$ בנקודה $T$ (ראו שרטוט).`,
  diagram: scene({ ax: [-9.5, 27, -2.5, 29], points: { A: [0, 8], B: [0, 18], T: [12, 0] }, circles: [{ center: [12, 13], radius: 13 }] }),
  solutionDiagram: scene({
    ax: [-9.5, 27, -2.5, 29],
    points: { A: [0, 8], B: [0, 18], T: [12, 0], M: [12, 13], P: [-7.5, 0] },
    circles: [{ center: 'M', radius: 13 }],
    lines: [{ a: [-8.5, -2.4], b: [4, 27.6], accent: true }],
    segments: [['M', 'B'], { from: 'M', to: 'T', dashed: true }],
    angles: [{ at: 'B', from: 'M', to: 'P', right: true }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$y$ של המרכז $M$.`,
      hints: [
        String.raw`המרכז נמצא במרחק שווה מ-$A$ ומ-$B$, כלומר על האנך האמצעי למיתר $AB$.`,
        String.raw`המיתר $AB$ מונח על ציר ה-$y$, ולכן האנך האמצעי שלו הוא ישר אופקי שעובר דרך אמצע $AB$.`,
      ],
      check: { kind: 'numeric', answer: 13, verify: '(8+18)/2' },
      short: String.raw`$M$ על האנך האמצעי למיתר $AB$, הישר $y=\dfrac{8+18}{2}=13$. לכן $y_M=13$.`,
      full: [
        String.raw`$MA=MB=R$, ולכן $M$ נמצא על האנך האמצעי לקטע $AB$.`,
        String.raw`$AB$ מונח על ציר ה-$y$ ואמצעו $(0,13)$. האנך האמצעי הוא הישר האופקי $y=13$.`,
        String.raw`$y_M=13$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של המרכז $M$.`,
      hints: [
        String.raw`המעגל משיק לציר ה-$x$. מה אפשר לומר על הקשר בין הרדיוס לשיעור ה-$y$ של המרכז?`,
        String.raw`$R=13$. סמנו $M(a,13)$ ודרשו $MA=13$.`,
      ],
      check: { kind: 'numeric', answer: 12, verify: 'sqrt(((8+18)/2)^2-((18-8)/2)^2)' },
      short: String.raw`$R=y_M=13$ (השקה לציר ה-$x$); $MA^2=a^2+5^2=169$, ולכן $a=12$ ו-$M(12,13)$.`,
      full: [
        String.raw`המעגל משיק לציר ה-$x$, ולכן מרחק המרכז מציר ה-$x$ שווה לרדיוס: $R=y_M=13$.`,
        String.raw`נסמן $M(a,13)$. $MA^2=R^2$: $\ (a-0)^2+(13-8)^2=169$.`,
        String.raw`$a^2=144$, והמרכז ברביע הראשון, ולכן $a=12$.`,
        String.raw`$M(12,13)$, ונקודת ההשקה היא $T(12,0)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`כותבים את משוואת המעגל בצורה $x^2+y^2+Cx+Dy+E=0$. מצאו את $E$.`,
      hints: [String.raw`כתבו $(x-12)^2+(y-13)^2=169$ ופתחו סוגריים.`],
      check: { kind: 'numeric', answer: 144, verify: '8*18' },
      short: String.raw`$(x-12)^2+(y-13)^2=169\ \Rightarrow\ x^2+y^2-24x-26y+144=0$, ולכן $E=144$.`,
      full: [
        String.raw`$(x-12)^2+(y-13)^2=169$.`,
        String.raw`$x^2-24x+144+y^2-26y+169-169=0$.`,
        String.raw`$x^2+y^2-24x-26y+144=0$, כלומר $E=144$.`,
        String.raw`בדיקה: בהצבת $x=0$ מתקבל $y^2-26y+144=0$, שפתרונותיו $y=8$ ו-$y=18$ (מכפלתם $144$).`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`המשיק למעגל בנקודה $B$ חותך את ציר ה-$x$ בנקודה $P$. מצאו את שיעור ה-$x$ של $P$.`,
      hints: [
        String.raw`מצאו את שיפוע הרדיוס $MB$, ואז את שיפוע המשיק המאונך לו.`,
        String.raw`המשיק: $y=\dfrac{12}{5}x+18$. הציבו $y=0$.`,
      ],
      check: { kind: 'numeric', answer: -7.5, verify: '-18/((12-0)/(18-13))' },
      short: String.raw`$m_{MB}=-\dfrac{5}{12}$, המשיק: $y=\dfrac{12}{5}x+18$; ב-$y=0$ מתקבל $x=-7.5$.`,
      full: [
        String.raw`$m_{MB}=\dfrac{18-13}{0-12}=-\dfrac{5}{12}$.`,
        String.raw`המשיק מאונך לרדיוס, ולכן שיפועו $\dfrac{12}{5}$. הוא עובר דרך $B(0,18)$: $\ y=\dfrac{12}{5}x+18$.`,
        String.raw`מציבים $y=0$: $\dfrac{12}{5}x=-18\ \Rightarrow\ x=-7.5$.`,
        String.raw`$P(-7.5,0)$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הוכיחו ש-$PB=PT$.`,
      hints: [String.raw`חשבו כל אחד מהאורכים בנפרד.`, String.raw`$PT$ מונח על ציר ה-$x$; את $PB$ חשבו בנוסחת המרחק.`],
      check: { kind: 'self' },
      short: String.raw`$PT=12-(-7.5)=19.5$ ו-$PB=\sqrt{7.5^2+18^2}=\sqrt{380.25}=19.5$, ולכן $PB=PT$.`,
      full: [
        String.raw`$P(-7.5,0)$ ו-$T(12,0)$ על ציר ה-$x$: $\ PT=12-(-7.5)=19.5$.`,
        String.raw`$PB=\sqrt{(0+7.5)^2+(18-0)^2}=\sqrt{56.25+324}=\sqrt{380.25}=19.5$.`,
        String.raw`לכן $PB=PT$.`,
        String.raw`זה מתאים למשפט: שני משיקים למעגל שיוצאים מאותה נקודה שווים זה לזה ($PB$ משיק ב-$B$, ו-$PT$ מונח על ציר ה-$x$ שמשיק ב-$T$).`,
      ],
    },
  ],
};

export const ag582Circle: ExerciseSet = {
  id: 'ag582-circle',
  questionnaire: '35582',
  title: 'מעגל ומשיק למעגל',
  topicIds: ['analytic-geometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
