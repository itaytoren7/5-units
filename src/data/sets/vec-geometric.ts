import type { DiagramSpec, Exercise, ExerciseSet, Pt } from './types';

/**
 * סט: וקטורים גאומטריים (שאלון 35582, שאלה 2 – וקטורים).
 * חיבור, חיסור, כפל בסקלר, קומבינציה ליניארית וחלוקת קטע ביחס נתון, במישור ובמרחב.
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * גופים שיש בהם נקודות פנימיות משורטטים ב-geo בהיטל סכמטי.
 */

const T = 'vectors';
const OPS = 'vec-operations';
const THM = 'vec-theorems';

/** Parallelogram used in several exercises: AB = u, AD = v. */
const PAR: Record<string, Pt> = { A: [0, 0], B: [6, 0], C: [7.5, 3.6], D: [1.5, 3.6] };

/** Triangular prism ABCA'B'C' (schematic projection). */
const PRISM: Record<string, Pt> = { A: [0, 0], B: [6, 0], C: [3.6, 1.8], "A'": [0, 5], "B'": [6, 5], "C'": [3.6, 6.8] };
const PRISM_EDGES: NonNullable<Extract<DiagramSpec, { kind: 'geo' }>['segments']> = [
  { from: 'A', to: 'B', label: 'u' },
  { from: 'A', to: 'C', dashed: true, label: 'v' },
  { from: 'B', to: 'C', dashed: true },
  { from: 'A', to: "A'", label: 'w' },
  ['B', "B'"],
  { from: 'C', to: "C'", dashed: true },
  ["A'", "B'"],
  ["B'", "C'"],
  ["A'", "C'"],
];

/** Pyramid SABCD with a parallelogram base (schematic projection). */
const PYR: Record<string, Pt> = { A: [0, 0], B: [5, 0], C: [7, 1.8], D: [2, 1.8], S: [3.5, 6] };
const PYR_EDGES: NonNullable<Extract<DiagramSpec, { kind: 'geo' }>['segments']> = [
  { from: 'A', to: 'B', label: 'u' },
  ['B', 'C'],
  { from: 'C', to: 'D', dashed: true },
  { from: 'A', to: 'D', dashed: true, label: 'v' },
  { from: 'A', to: 'S', label: 'w' },
  ['S', 'B'],
  ['S', 'C'],
  { from: 'S', to: 'D', dashed: true },
];

const BOX_LABELS = ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"];

const e1: Exercise = {
  id: 'vgm-1',
  level: 1,
  topicId: T,
  subtopicIds: [OPS],
  intro: String.raw`במקבילית $ABCD$ האלכסונים נפגשים בנקודה $O$. נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AD}=\underline{v}$.`,
  diagram: {
    kind: 'geo',
    points: { ...PAR, O: [3.75, 1.8] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'B', label: 'u' }, { from: 'A', to: 'D', label: 'v' }, { from: 'A', to: 'C', dashed: true }, { from: 'B', to: 'D', dashed: true }],
    dots: ['O'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את הווקטור $\overrightarrow{OB}$ באמצעות $\underline{u}$ ו-$\underline{v}$.`,
      hints: [
        String.raw`הביעו תחילה את האלכסון $\overrightarrow{DB}$: יוצאים מ-$D$, הולכים ל-$A$ ומשם ל-$B$.`,
        String.raw`אלכסוני מקבילית חוצים זה את זה, ולכן $\overrightarrow{OB}=\dfrac12\overrightarrow{DB}$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\dfrac12\underline{u}+\dfrac12\underline{v}$`,
          String.raw`$\dfrac12\underline{u}-\dfrac12\underline{v}$`,
          String.raw`$\dfrac12\underline{v}-\dfrac12\underline{u}$`,
          String.raw`$\underline{u}-\underline{v}$`,
        ],
        correct: 1,
      },
      short: String.raw`$\overrightarrow{DB}=\underline{u}-\underline{v}$, ו-$O$ אמצע $DB$: $\overrightarrow{OB}=\dfrac12\underline{u}-\dfrac12\underline{v}$.`,
      full: [
        String.raw`$\overrightarrow{DB}=\overrightarrow{DA}+\overrightarrow{AB}=-\underline{v}+\underline{u}=\underline{u}-\underline{v}$.`,
        String.raw`אלכסוני המקבילית חוצים זה את זה, ולכן $O$ אמצע $DB$ ו-$\overrightarrow{OB}=\dfrac12\overrightarrow{DB}$.`,
        String.raw`$\overrightarrow{OB}=\dfrac12(\underline{u}-\underline{v})=\dfrac12\underline{u}-\dfrac12\underline{v}$.`,
        String.raw`שימו לב: $\dfrac12\underline{u}+\dfrac12\underline{v}$ הוא $\overrightarrow{AO}$, ו-$\dfrac12\underline{v}-\dfrac12\underline{u}$ הוא $\overrightarrow{OD}$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'vgm-2',
  level: 1,
  topicId: T,
  subtopicIds: [OPS],
  intro: String.raw`במשולש $ABC$ נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AC}=\underline{v}$. הנקודה $D$ נמצאת על הצלע $BC$ ומחלקת אותה כך ש-$BD:DC=2:3$.`,
  diagram: {
    kind: 'geo',
    points: { A: [2, 5], B: [0, 0], C: [7, 0], D: [2.8, 0] },
    polygons: [['A', 'B', 'C']],
    segments: [{ from: 'A', to: 'B', label: 'u' }, { from: 'A', to: 'C', label: 'v' }, { from: 'A', to: 'D', dashed: true }],
    dots: ['D'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מציגים $\overrightarrow{AD}=x\,\underline{u}+y\,\underline{v}$. מצאו את $x$ (המקדם של $\underline{u}$).`,
      hints: [
        String.raw`$\overrightarrow{AD}=\overrightarrow{AB}+\overrightarrow{BD}$, ו-$\overrightarrow{BD}$ הוא חלק מ-$\overrightarrow{BC}$.`,
        String.raw`$BD:DC=2:3$, ולכן $\overrightarrow{BD}=\dfrac25\overrightarrow{BC}$, כאשר $\overrightarrow{BC}=\underline{v}-\underline{u}$.`,
      ],
      check: { kind: 'numeric', answer: 0.6, verify: '1 - 2/(2+3)' },
      short: String.raw`$\overrightarrow{AD}=\underline{u}+\dfrac25(\underline{v}-\underline{u})=\dfrac35\underline{u}+\dfrac25\underline{v}$, ולכן $x=\dfrac35$.`,
      full: [
        String.raw`$\overrightarrow{BC}=\overrightarrow{BA}+\overrightarrow{AC}=\underline{v}-\underline{u}$.`,
        String.raw`$BD:DC=2:3$, כלומר $BD$ הוא $\dfrac{2}{2+3}=\dfrac25$ מ-$BC$: $\overrightarrow{BD}=\dfrac25(\underline{v}-\underline{u})$.`,
        String.raw`$\overrightarrow{AD}=\overrightarrow{AB}+\overrightarrow{BD}=\underline{u}+\dfrac25\underline{v}-\dfrac25\underline{u}=\dfrac35\underline{u}+\dfrac25\underline{v}$.`,
        String.raw`$x=\dfrac35$. בדיקה: $D$ קרובה יותר ל-$B$, ולכן המקדם של $\underline{u}=\overrightarrow{AB}$ הוא הגדול.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'vgm-3',
  level: 1,
  topicId: T,
  subtopicIds: [OPS, THM],
  intro: String.raw`הווקטורים $\underline{u}$ ו-$\underline{v}$ אינם מקבילים (ראו שרטוט). נתונים הווקטורים $\underline{a}=3\underline{u}-2\underline{v}$ ו-$\underline{b}=-6\underline{u}+k\,\underline{v}$, כאשר $k$ פרמטר.`,
  diagram: {
    kind: 'geo',
    points: { O: [0, 0], U: [3.2, 0], V: [1.1, 2.6] },
    segments: [{ from: 'O', to: 'U', label: 'u', accent: true }, { from: 'O', to: 'V', label: 'v', accent: true }],
    hideNames: ['U', 'V'],
    dots: ['O'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך $k$ שעבורו $\underline{a}$ ו-$\underline{b}$ מקבילים.`,
      hints: [
        String.raw`שני וקטורים מקבילים כאשר אחד מהם הוא כפולה של האחר בסקלר: $\underline{b}=t\,\underline{a}$.`,
        String.raw`השוו מקדמים: $-6=3t$ ו-$k=-2t$ (ההצגה באמצעות $\underline{u},\underline{v}$ יחידה).`,
      ],
      check: { kind: 'numeric', answer: 4, verify: '-2 * (-6/3)' },
      short: String.raw`$\underline{b}=t\underline{a}$: $-6=3t\Rightarrow t=-2$, ולכן $k=-2\cdot(-2)=4$.`,
      full: [
        String.raw`$\underline{a}\parallel\underline{b}$ אם ורק אם קיים סקלר $t$ כך ש-$\underline{b}=t\,\underline{a}$, כלומר $-6\underline{u}+k\underline{v}=3t\,\underline{u}-2t\,\underline{v}$.`,
        String.raw`$\underline{u}$ ו-$\underline{v}$ אינם מקבילים, ולכן ההצגה כקומבינציה ליניארית שלהם יחידה ומשווים מקדמים.`,
        String.raw`מקדמי $\underline{u}$: $-6=3t\ \Rightarrow\ t=-2$.`,
        String.raw`מקדמי $\underline{v}$: $k=-2t=4$. ואכן $\underline{b}=-6\underline{u}+4\underline{v}=-2\underline{a}$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'vgm-4',
  level: 1,
  topicId: T,
  subtopicIds: [OPS],
  intro: String.raw`נתונה תיבה $ABCDA'B'C'D'$. נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AD}=\underline{v}$, $\overrightarrow{AA'}=\underline{w}$.`,
  diagram: {
    kind: 'solid',
    shape: 'box',
    size: [5, 3, 3.5],
    labels: BOX_LABELS,
    highlightSegments: [['B', "D'"]],
    segmentLabels: [{ from: 'A', to: 'B', text: 'u' }, { from: 'A', to: 'D', text: 'v' }, { from: 'A', to: "A'", text: 'w' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את אלכסון התיבה $\overrightarrow{BD'}$ באמצעות $\underline{u}$, $\underline{v}$ ו-$\underline{w}$.`,
      hints: [
        String.raw`בחרו מסלול מ-$B$ ל-$D'$ לאורך מקצועות התיבה, למשל $B\to A\to D\to D'$.`,
        String.raw`$\overrightarrow{BA}=-\underline{u}$, ו-$\overrightarrow{DD'}=\overrightarrow{AA'}$ כי אלה מקצועות מקבילים ושווים.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\underline{u}+\underline{v}+\underline{w}$`,
          String.raw`$\underline{u}-\underline{v}+\underline{w}$`,
          String.raw`$-\underline{u}+\underline{v}+\underline{w}$`,
          String.raw`$-\underline{u}+\underline{v}-\underline{w}$`,
        ],
        correct: 2,
      },
      short: String.raw`$\overrightarrow{BD'}=\overrightarrow{BA}+\overrightarrow{AD}+\overrightarrow{DD'}=-\underline{u}+\underline{v}+\underline{w}$.`,
      full: [
        String.raw`מסלול לאורך המקצועות: $\overrightarrow{BD'}=\overrightarrow{BA}+\overrightarrow{AD}+\overrightarrow{DD'}$.`,
        String.raw`$\overrightarrow{BA}=-\overrightarrow{AB}=-\underline{u}$, $\overrightarrow{AD}=\underline{v}$, $\overrightarrow{DD'}=\overrightarrow{AA'}=\underline{w}$.`,
        String.raw`$\overrightarrow{BD'}=-\underline{u}+\underline{v}+\underline{w}$.`,
        String.raw`לשם השוואה: $\underline{u}+\underline{v}+\underline{w}$ הוא האלכסון $\overrightarrow{AC'}$.`,
      ],
    },
  ],
};

const TRAP: Record<string, Pt> = { A: [0, 0], B: [10, 0], C: [8, 4], D: [2, 4], E: [1, 2], F: [9, 2] };

const e5: Exercise = {
  id: 'vgm-5',
  level: 2,
  topicId: T,
  subtopicIds: [OPS],
  intro: String.raw`בטרפז $ABCD$ ($AB\parallel DC$) נתון $\overrightarrow{DC}=\dfrac35\overrightarrow{AB}$. נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AD}=\underline{v}$. הנקודה $E$ היא אמצע השוק $AD$, והנקודה $F$ היא אמצע השוק $BC$.`,
  diagram: {
    kind: 'geo',
    points: TRAP,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'B', label: 'u' }, { from: 'A', to: 'D', label: 'v' }],
    dots: ['E', 'F'],
  },
  solutionDiagram: {
    kind: 'geo',
    points: TRAP,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'B', label: 'u' }, { from: 'A', to: 'D', label: 'v' }, { from: 'E', to: 'F', accent: true, label: '⅘u' }],
    dots: ['E', 'F'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מציגים $\overrightarrow{BC}=x\,\underline{u}+\underline{v}$. מצאו את $x$.`,
      hints: [
        String.raw`לכו מ-$B$ ל-$C$ דרך $A$ ו-$D$: $\overrightarrow{BC}=\overrightarrow{BA}+\overrightarrow{AD}+\overrightarrow{DC}$.`,
        String.raw`$\overrightarrow{BA}=-\underline{u}$ ו-$\overrightarrow{DC}=\dfrac35\underline{u}$.`,
      ],
      check: { kind: 'numeric', answer: -0.4, verify: '-1 + 3/5' },
      short: String.raw`$\overrightarrow{BC}=-\underline{u}+\underline{v}+\dfrac35\underline{u}=-\dfrac25\underline{u}+\underline{v}$, ולכן $x=-\dfrac25$.`,
      full: [
        String.raw`$\overrightarrow{BC}=\overrightarrow{BA}+\overrightarrow{AD}+\overrightarrow{DC}$.`,
        String.raw`$=-\underline{u}+\underline{v}+\dfrac35\underline{u}=-\dfrac25\underline{u}+\underline{v}$.`,
        String.raw`$x=-\dfrac25=-0.4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הראו ש-$\overrightarrow{EF}=m\,\underline{u}$ ומצאו את $m$.`,
      hints: [
        String.raw`$\overrightarrow{EF}=\overrightarrow{EA}+\overrightarrow{AB}+\overrightarrow{BF}$.`,
        String.raw`$\overrightarrow{EA}=-\dfrac12\underline{v}$ ו-$\overrightarrow{BF}=\dfrac12\overrightarrow{BC}$. השתמשו בסעיף א.`,
      ],
      check: { kind: 'numeric', answer: 0.8, verify: '1 + (-1 + 3/5)/2' },
      short: String.raw`$\overrightarrow{EF}=-\dfrac12\underline{v}+\underline{u}+\dfrac12\left(-\dfrac25\underline{u}+\underline{v}\right)=\dfrac45\underline{u}$, כלומר $m=\dfrac45$.`,
      full: [
        String.raw`$\overrightarrow{EF}=\overrightarrow{EA}+\overrightarrow{AB}+\overrightarrow{BF}$.`,
        String.raw`$E$ אמצע $AD$: $\overrightarrow{EA}=-\dfrac12\underline{v}$. $F$ אמצע $BC$: $\overrightarrow{BF}=\dfrac12\overrightarrow{BC}=-\dfrac15\underline{u}+\dfrac12\underline{v}$.`,
        String.raw`$\overrightarrow{EF}=-\dfrac12\underline{v}+\underline{u}-\dfrac15\underline{u}+\dfrac12\underline{v}=\dfrac45\underline{u}$.`,
        String.raw`המקדם של $\underline{v}$ התאפס, ולכן $\overrightarrow{EF}=\dfrac45\underline{u}$ ו-$m=\dfrac45$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון ש-$AB=15$ ס"מ. הסבירו מדוע $EF\parallel AB$ וחשבו את אורך הקטע $EF$ (בס"מ).`,
      hints: [
        String.raw`וקטור שהוא כפולה בסקלר של וקטור אחר מקביל לו, ואורכו הוא האורך המקורי כפול הערך המוחלט של הסקלר.`,
      ],
      check: { kind: 'numeric', answer: 12, verify: '15 * (1 + (-1 + 3/5)/2)' },
      short: String.raw`$\overrightarrow{EF}=\dfrac45\overrightarrow{AB}$, ולכן $EF\parallel AB$ ו-$EF=\dfrac45\cdot 15=12$ ס"מ.`,
      full: [
        String.raw`מסעיף ב: $\overrightarrow{EF}=\dfrac45\underline{u}=\dfrac45\overrightarrow{AB}$.`,
        String.raw`$\overrightarrow{EF}$ הוא כפולה בסקלר של $\overrightarrow{AB}$, ולכן $EF\parallel AB$ (ו-$E$ אינה על הישר $AB$, כך שאלה ישרים שונים).`,
        String.raw`$|\overrightarrow{EF}|=\dfrac45\,|\overrightarrow{AB}|=\dfrac45\cdot 15=12$ ס"מ.`,
        String.raw`בדיקה: $DC=\dfrac35\cdot 15=9$, וממוצע הבסיסים $\dfrac{15+9}{2}=12$.`,
      ],
    },
  ],
};

const P6: Record<string, Pt> = { ...PAR, P: [2.5, 1.2], M: [0.75, 1.8] };

const e6: Exercise = {
  id: 'vgm-6',
  level: 2,
  topicId: T,
  subtopicIds: [OPS],
  intro: String.raw`במקבילית $ABCD$ נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AD}=\underline{v}$. הנקודה $M$ היא אמצע הצלע $AD$, והנקודה $P$ נמצאת על האלכסון $AC$ כך ש-$AP=\dfrac13AC$.`,
  diagram: {
    kind: 'geo',
    points: P6,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'B', label: 'u' }, { from: 'A', to: 'C', dashed: true }],
    dots: ['P', 'M'],
    labels: [{ at: [0.2, 2.9], text: 'v' }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: P6,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'C', dashed: true }, { from: 'B', to: 'M', accent: true }],
    dots: ['P', 'M'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מציגים $\overrightarrow{BP}=x\,\underline{u}+y\,\underline{v}$. מצאו את $x$.`,
      hints: [
        String.raw`$\overrightarrow{BP}=\overrightarrow{BA}+\overrightarrow{AP}$.`,
        String.raw`$\overrightarrow{AC}=\underline{u}+\underline{v}$, ולכן $\overrightarrow{AP}=\dfrac13\underline{u}+\dfrac13\underline{v}$.`,
      ],
      check: { kind: 'numeric', answer: -0.666666667, verify: '-1 + 1/3' },
      short: String.raw`$\overrightarrow{BP}=-\underline{u}+\dfrac13(\underline{u}+\underline{v})=-\dfrac23\underline{u}+\dfrac13\underline{v}$, ולכן $x=-\dfrac23$.`,
      full: [
        String.raw`$\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}=\underline{u}+\underline{v}$ (במקבילית $\overrightarrow{BC}=\overrightarrow{AD}$).`,
        String.raw`$\overrightarrow{AP}=\dfrac13\overrightarrow{AC}=\dfrac13\underline{u}+\dfrac13\underline{v}$.`,
        String.raw`$\overrightarrow{BP}=\overrightarrow{BA}+\overrightarrow{AP}=-\underline{u}+\dfrac13\underline{u}+\dfrac13\underline{v}=-\dfrac23\underline{u}+\dfrac13\underline{v}$.`,
        String.raw`$x=-\dfrac23$ (ו-$y=\dfrac13$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הביעו את $\overrightarrow{BM}$ באמצעות $\underline{u}$ ו-$\underline{v}$.`,
      hints: [String.raw`$\overrightarrow{BM}=\overrightarrow{BA}+\overrightarrow{AM}$, ו-$M$ אמצע $AD$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\underline{u}+\dfrac12\underline{v}$`,
          String.raw`$-\underline{u}+\dfrac12\underline{v}$`,
          String.raw`$-\dfrac12\underline{u}+\underline{v}$`,
          String.raw`$\underline{u}-\dfrac12\underline{v}$`,
        ],
        correct: 1,
      },
      short: String.raw`$\overrightarrow{BM}=\overrightarrow{BA}+\overrightarrow{AM}=-\underline{u}+\dfrac12\underline{v}$.`,
      full: [
        String.raw`$M$ אמצע $AD$, ולכן $\overrightarrow{AM}=\dfrac12\underline{v}$.`,
        String.raw`$\overrightarrow{BM}=\overrightarrow{BA}+\overrightarrow{AM}=-\underline{u}+\dfrac12\underline{v}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו שהנקודות $B$, $P$ ו-$M$ נמצאות על ישר אחד, וחשבו את היחס $\dfrac{BP}{BM}$.`,
      hints: [
        String.raw`שלוש נקודות על ישר אחד אם שני וקטורים שיוצאים מאותה נקודה, למשל $\overrightarrow{BP}$ ו-$\overrightarrow{BM}$, מקבילים.`,
        String.raw`חפשו סקלר $t$ כך ש-$\overrightarrow{BP}=t\,\overrightarrow{BM}$: השוו את מקדמי $\underline{u}$ ובדקו שגם מקדמי $\underline{v}$ מתאימים.`,
      ],
      check: { kind: 'numeric', answer: 0.666666667, verify: '(-1 + 1/3) / (-1)' },
      short: String.raw`$\overrightarrow{BP}=-\dfrac23\underline{u}+\dfrac13\underline{v}=\dfrac23\left(-\underline{u}+\dfrac12\underline{v}\right)=\dfrac23\overrightarrow{BM}$: הנקודות על ישר אחד ו-$\dfrac{BP}{BM}=\dfrac23$.`,
      full: [
        String.raw`מחפשים $t$ כך ש-$\overrightarrow{BP}=t\,\overrightarrow{BM}$: $-\dfrac23\underline{u}+\dfrac13\underline{v}=-t\,\underline{u}+\dfrac t2\underline{v}$.`,
        String.raw`מקדמי $\underline{u}$: $t=\dfrac23$. מקדמי $\underline{v}$: $\dfrac t2=\dfrac13$, מתקיים עבור אותו $t$.`,
        String.raw`$\overrightarrow{BP}=\dfrac23\overrightarrow{BM}$: הווקטורים מקבילים ויוצאים מאותה נקודה $B$, ולכן $B$, $P$, $M$ על ישר אחד.`,
        String.raw`היחס בין האורכים: $\dfrac{BP}{BM}=\dfrac23$ (כלומר $P$ מחלקת את $BM$ ביחס $2:1$).`,
      ],
    },
  ],
};

const P7: Record<string, Pt> = { ...PRISM, M: [3, 2.5], N: [4.8, 5.9] };

const e7: Exercise = {
  id: 'vgm-7',
  level: 2,
  topicId: T,
  subtopicIds: [OPS],
  intro: String.raw`נתונה מנסרה משולשת $ABCA'B'C'$ (הבסיסים $ABC$ ו-$A'B'C'$). נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AC}=\underline{v}$, $\overrightarrow{AA'}=\underline{w}$. הנקודה $M$ היא אמצע אלכסון הפאה $A'B$, והנקודה $N$ היא אמצע המקצוע $B'C'$.`,
  diagram: {
    kind: 'geo',
    points: P7,
    segments: [...PRISM_EDGES, ["A'", 'B']],
    dots: ['M', 'N'],
  },
  solutionDiagram: {
    kind: 'geo',
    points: P7,
    segments: [...PRISM_EDGES, ["A'", 'B'], { from: 'M', to: 'N', accent: true }, { from: 'A', to: "C'", accent: true, dashed: true }],
    dots: ['M', 'N'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את $\overrightarrow{AN}$ באמצעות $\underline{u}$, $\underline{v}$ ו-$\underline{w}$.`,
      hints: [
        String.raw`$\overrightarrow{AN}=\overrightarrow{AA'}+\overrightarrow{A'B'}+\overrightarrow{B'N}$.`,
        String.raw`$\overrightarrow{B'C'}=\overrightarrow{BC}=\underline{v}-\underline{u}$, ו-$\overrightarrow{B'N}$ הוא חצי ממנו.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\dfrac12\underline{u}+\dfrac12\underline{v}+\underline{w}$`,
          String.raw`$\underline{u}+\dfrac12\underline{v}+\underline{w}$`,
          String.raw`$\dfrac12\underline{u}+\dfrac12\underline{v}+\dfrac12\underline{w}$`,
          String.raw`$\dfrac32\underline{u}-\dfrac12\underline{v}+\underline{w}$`,
        ],
        correct: 0,
      },
      short: String.raw`$\overrightarrow{AN}=\underline{w}+\underline{u}+\dfrac12(\underline{v}-\underline{u})=\dfrac12\underline{u}+\dfrac12\underline{v}+\underline{w}$.`,
      full: [
        String.raw`$\overrightarrow{A'B'}=\overrightarrow{AB}=\underline{u}$ ו-$\overrightarrow{B'C'}=\overrightarrow{BC}=\underline{v}-\underline{u}$.`,
        String.raw`$N$ אמצע $B'C'$: $\overrightarrow{B'N}=\dfrac12(\underline{v}-\underline{u})$.`,
        String.raw`$\overrightarrow{AN}=\overrightarrow{AA'}+\overrightarrow{A'B'}+\overrightarrow{B'N}=\underline{w}+\underline{u}+\dfrac12\underline{v}-\dfrac12\underline{u}=\dfrac12\underline{u}+\dfrac12\underline{v}+\underline{w}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הביעו את $\overrightarrow{MN}$ באמצעות $\underline{u}$, $\underline{v}$ ו-$\underline{w}$.`,
      hints: [
        String.raw`$\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}$.`,
        String.raw`$M$ אמצע $A'B$: $\overrightarrow{AM}=\dfrac12\left(\overrightarrow{AA'}+\overrightarrow{AB}\right)=\dfrac12\underline{u}+\dfrac12\underline{w}$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\dfrac12\underline{u}+\dfrac12\underline{v}$`,
          String.raw`$\dfrac12\underline{v}+\dfrac12\underline{w}$`,
          String.raw`$\underline{u}+\dfrac12\underline{v}+\dfrac32\underline{w}$`,
          String.raw`$\dfrac12\underline{v}-\dfrac12\underline{w}$`,
        ],
        correct: 1,
      },
      short: String.raw`$\overrightarrow{AM}=\dfrac12\underline{u}+\dfrac12\underline{w}$, ולכן $\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}=\dfrac12\underline{v}+\dfrac12\underline{w}$.`,
      full: [
        String.raw`$M$ אמצע $A'B$: $\overrightarrow{AM}=\overrightarrow{AB}+\dfrac12\overrightarrow{BA'}=\underline{u}+\dfrac12(\underline{w}-\underline{u})=\dfrac12\underline{u}+\dfrac12\underline{w}$.`,
        String.raw`$\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}=\left(\dfrac12\underline{u}+\dfrac12\underline{v}+\underline{w}\right)-\left(\dfrac12\underline{u}+\dfrac12\underline{w}\right)$.`,
        String.raw`$\overrightarrow{MN}=\dfrac12\underline{v}+\dfrac12\underline{w}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו ש-$MN$ מקביל לאלכסון הפאה $AC'$, וחשבו את היחס $\dfrac{MN}{AC'}$.`,
      hints: [
        String.raw`הביעו את $\overrightarrow{AC'}$ באמצעות וקטורי הבסיס והשוו ל-$\overrightarrow{MN}$.`,
        String.raw`$\overrightarrow{AC'}=\underline{v}+\underline{w}$. האם $\overrightarrow{MN}$ הוא כפולה שלו בסקלר?`,
      ],
      check: { kind: 'numeric', answer: 0.5, verify: 'norm([0, 1/2, 1/2]) / norm([0, 1, 1])' },
      short: String.raw`$\overrightarrow{AC'}=\underline{v}+\underline{w}$ ו-$\overrightarrow{MN}=\dfrac12(\underline{v}+\underline{w})=\dfrac12\overrightarrow{AC'}$: $MN\parallel AC'$ ו-$\dfrac{MN}{AC'}=\dfrac12$.`,
      full: [
        String.raw`$\overrightarrow{AC'}=\overrightarrow{AC}+\overrightarrow{CC'}=\underline{v}+\underline{w}$.`,
        String.raw`$\overrightarrow{MN}=\dfrac12\underline{v}+\dfrac12\underline{w}=\dfrac12\overrightarrow{AC'}$.`,
        String.raw`$\overrightarrow{MN}$ הוא כפולה בסקלר של $\overrightarrow{AC'}$, ולכן $MN\parallel AC'$ (הנקודה $M$ אינה על הישר $AC'$, כך שהישרים שונים).`,
        String.raw`$\dfrac{MN}{AC'}=\dfrac12$.`,
        String.raw`הסבר גאומטרי: $M$ היא גם אמצע $AB'$ (אלכסוני המקבילית $ABB'A'$), ולכן $MN$ קטע אמצעים במשולש $AB'C'$.`,
      ],
    },
  ],
};

const E8_BASE: Record<string, Pt> = { O: [0, 0], U: [1.6, 0], V: [0.4, 1.2], A: [2.8, -1.2], B: [2.8, 3.6] };

const e8: Exercise = {
  id: 'vgm-8',
  level: 2,
  topicId: T,
  subtopicIds: [OPS, THM],
  intro: String.raw`הווקטורים $\underline{u}$ ו-$\underline{v}$ במישור אינם מקבילים. נתונים הווקטורים $\underline{a}=2\underline{u}-\underline{v}$, $\underline{b}=\underline{u}+3\underline{v}$ ו-$\underline{c}=7\underline{u}+7\underline{v}$. מציגים את $\underline{c}$ כקומבינציה ליניארית $\underline{c}=x\,\underline{a}+y\,\underline{b}$.`,
  diagram: {
    kind: 'geo',
    points: E8_BASE,
    segments: [
      { from: 'O', to: 'U', label: 'u', accent: true },
      { from: 'O', to: 'V', label: 'v', accent: true },
      { from: 'O', to: 'A', label: 'a' },
      { from: 'O', to: 'B', label: 'b' },
    ],
    hideNames: ['U', 'V', 'A', 'B'],
    dots: ['O'],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { ...E8_BASE, A2: [5.6, -2.4], C: [14, 8.4] },
    segments: [
      { from: 'O', to: 'A2', label: '2a' },
      { from: 'A2', to: 'C', label: '3b' },
      { from: 'O', to: 'C', label: 'c', accent: true },
    ],
    hideNames: ['U', 'V', 'A', 'B', 'A2', 'C'],
    dots: ['O'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $x$.`,
      hints: [
        String.raw`הציבו את $\underline{a}$ ו-$\underline{b}$ ב-$x\underline{a}+y\underline{b}$ ואספו את מקדמי $\underline{u}$ ואת מקדמי $\underline{v}$.`,
        String.raw`מהשוואת מקדמים מתקבלת המערכת $2x+y=7$, $-x+3y=7$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'subset(lusolve([[2, 1], [-1, 3]], [7, 7]), index(1, 1))' },
      short: String.raw`$2x+y=7$, $-x+3y=7$ $\Rightarrow$ $x=2$.`,
      full: [
        String.raw`$x\underline{a}+y\underline{b}=x(2\underline{u}-\underline{v})+y(\underline{u}+3\underline{v})=(2x+y)\underline{u}+(-x+3y)\underline{v}$.`,
        String.raw`$\underline{u},\underline{v}$ אינם מקבילים, ולכן ההצגה יחידה ומשווים מקדמים ל-$7\underline{u}+7\underline{v}$: $2x+y=7$ ו-$-x+3y=7$.`,
        String.raw`מהמשוואה הראשונה $y=7-2x$. מציבים בשנייה: $-x+21-6x=7\ \Rightarrow\ 7x=14\ \Rightarrow\ x=2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $y$.`,
      hints: [String.raw`הציבו את $x$ שמצאתם באחת המשוואות של המערכת.`],
      check: { kind: 'numeric', answer: 3, verify: 'subset(lusolve([[2, 1], [-1, 3]], [7, 7]), index(2, 1))' },
      short: String.raw`$y=7-2\cdot 2=3$, כלומר $\underline{c}=2\underline{a}+3\underline{b}$.`,
      full: [
        String.raw`$y=7-2x=7-4=3$.`,
        String.raw`בדיקה: $2\underline{a}+3\underline{b}=4\underline{u}-2\underline{v}+3\underline{u}+9\underline{v}=7\underline{u}+7\underline{v}=\underline{c}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את ערך $t$ שעבורו הווקטור $\underline{a}+t\,\underline{b}$ מקביל ל-$\underline{v}$.`,
      hints: [
        String.raw`כתבו את $\underline{a}+t\underline{b}$ כקומבינציה של $\underline{u}$ ו-$\underline{v}$.`,
        String.raw`וקטור (שונה מאפס) מקביל ל-$\underline{v}$ כאשר המקדם של $\underline{u}$ בהצגה שלו הוא $0$.`,
      ],
      check: { kind: 'numeric', answer: -2, verify: '-2 / 1' },
      short: String.raw`$\underline{a}+t\underline{b}=(2+t)\underline{u}+(3t-1)\underline{v}$; נדרש $2+t=0$, כלומר $t=-2$.`,
      full: [
        String.raw`$\underline{a}+t\underline{b}=2\underline{u}-\underline{v}+t\underline{u}+3t\underline{v}=(2+t)\underline{u}+(3t-1)\underline{v}$.`,
        String.raw`כדי שהווקטור יהיה כפולה של $\underline{v}$ בלבד, המקדם של $\underline{u}$ צריך להתאפס: $2+t=0\ \Rightarrow\ t=-2$.`,
        String.raw`בדיקה: $\underline{a}-2\underline{b}=-7\underline{v}$, וקטור שונה מאפס ומקביל ל-$\underline{v}$.`,
      ],
    },
  ],
};

const P9: Record<string, Pt> = { ...PAR, E: [6.5, 1.2], F: [4.875, 0.9] };

const e9: Exercise = {
  id: 'vgm-9',
  level: 3,
  topicId: T,
  subtopicIds: [OPS, THM],
  intro: String.raw`במקבילית $ABCD$ נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AD}=\underline{v}$. הנקודה $E$ נמצאת על הצלע $BC$ כך ש-$BE:EC=1:2$. הקטע $AE$ והאלכסון $BD$ נחתכים בנקודה $F$.`,
  diagram: {
    kind: 'geo',
    points: P9,
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'B', label: 'u' }, { from: 'A', to: 'D', label: 'v' }, ['A', 'E'], ['B', 'D']],
    dots: ['E', 'F'],
    hideNames: ['F'],
    labels: [{ at: 'F', text: 'F', dx: -4, dy: -14 }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { ...P9, G: [6, 3.6] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [['A', 'E'], ['B', 'D'], { from: 'F', to: 'G', accent: true }],
    dots: ['E', 'F', 'G'],
    hideNames: ['F'],
    labels: [{ at: 'F', text: 'F', dx: -4, dy: -14 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את $\overrightarrow{AE}$ ואת $\overrightarrow{BD}$ באמצעות $\underline{u}$ ו-$\underline{v}$.`,
      hints: [
        String.raw`$\overrightarrow{AE}=\overrightarrow{AB}+\overrightarrow{BE}$, ו-$BE$ הוא שליש מ-$BC$.`,
        String.raw`$\overrightarrow{BD}=\overrightarrow{BA}+\overrightarrow{AD}$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\overrightarrow{AE}=\underline{u}+\dfrac12\underline{v}$, $\ \overrightarrow{BD}=\underline{v}-\underline{u}$`,
          String.raw`$\overrightarrow{AE}=\underline{u}+\dfrac13\underline{v}$, $\ \overrightarrow{BD}=\underline{u}-\underline{v}$`,
          String.raw`$\overrightarrow{AE}=\underline{u}+\dfrac13\underline{v}$, $\ \overrightarrow{BD}=\underline{v}-\underline{u}$`,
          String.raw`$\overrightarrow{AE}=\dfrac13\underline{u}+\underline{v}$, $\ \overrightarrow{BD}=\underline{v}-\underline{u}$`,
        ],
        correct: 2,
      },
      short: String.raw`$\overrightarrow{AE}=\underline{u}+\dfrac13\underline{v}$, $\overrightarrow{BD}=\underline{v}-\underline{u}$.`,
      full: [
        String.raw`$BE:EC=1:2$, ולכן $\overrightarrow{BE}=\dfrac13\overrightarrow{BC}=\dfrac13\underline{v}$ (במקבילית $\overrightarrow{BC}=\overrightarrow{AD}$).`,
        String.raw`$\overrightarrow{AE}=\overrightarrow{AB}+\overrightarrow{BE}=\underline{u}+\dfrac13\underline{v}$.`,
        String.raw`$\overrightarrow{BD}=\overrightarrow{BA}+\overrightarrow{AD}=-\underline{u}+\underline{v}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נסמן $\overrightarrow{AF}=t\,\overrightarrow{AE}$ ו-$\overrightarrow{BF}=s\,\overrightarrow{BD}$. מצאו את $t$.`,
      hints: [
        String.raw`הביעו את $\overrightarrow{AF}$ בשתי דרכים: פעם כ-$t\,\overrightarrow{AE}$ ופעם כ-$\overrightarrow{AB}+s\,\overrightarrow{BD}$.`,
        String.raw`$t\underline{u}+\dfrac t3\underline{v}=(1-s)\underline{u}+s\,\underline{v}$. ההצגה יחידה, ולכן משווים מקדמים.`,
      ],
      check: { kind: 'numeric', answer: 0.75, verify: 'subset(lusolve([[1, 1], [1/3, -1]], [1, 0]), index(1, 1))' },
      short: String.raw`$t=1-s$ ו-$\dfrac t3=s$ $\Rightarrow$ $t=\dfrac34$ (ו-$s=\dfrac14$).`,
      full: [
        String.raw`דרך אחת: $\overrightarrow{AF}=t\,\overrightarrow{AE}=t\,\underline{u}+\dfrac t3\underline{v}$.`,
        String.raw`דרך שנייה: $\overrightarrow{AF}=\overrightarrow{AB}+\overrightarrow{BF}=\underline{u}+s(\underline{v}-\underline{u})=(1-s)\underline{u}+s\,\underline{v}$.`,
        String.raw`$\underline{u},\underline{v}$ אינם מקבילים, ולכן ההצגה יחידה: $t=1-s$ וגם $\dfrac t3=s$.`,
        String.raw`מציבים $s=\dfrac t3$: $t=1-\dfrac t3\ \Rightarrow\ \dfrac43t=1\ \Rightarrow\ t=\dfrac34$, ו-$s=\dfrac14$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את היחס $\dfrac{BF}{FD}$.`,
      hints: [String.raw`$\overrightarrow{BF}=s\,\overrightarrow{BD}$, ולכן $FD$ הוא $(1-s)$ מהאלכסון.`],
      check: { kind: 'numeric', answer: 0.333333333, verify: 'subset(lusolve([[1, 1], [1/3, -1]], [1, 0]), index(2, 1)) / (1 - subset(lusolve([[1, 1], [1/3, -1]], [1, 0]), index(2, 1)))' },
      short: String.raw`$s=\dfrac14$: $BF=\dfrac14BD$, $FD=\dfrac34BD$, ולכן $\dfrac{BF}{FD}=\dfrac13$.`,
      full: [
        String.raw`מסעיף ב: $s=\dfrac14$, כלומר $BF=\dfrac14BD$.`,
        String.raw`$FD=BD-BF=\dfrac34BD$.`,
        String.raw`$\dfrac{BF}{FD}=\dfrac{1/4}{3/4}=\dfrac13$.`,
        String.raw`בדיקה גאומטרית: המשולשים $BFE$ ו-$DFA$ דומים ($BE\parallel AD$), ויחס הדמיון הוא $\dfrac{BE}{AD}=\dfrac13$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הנקודה $G$ נמצאת על הצלע $DC$ ומקיימת $\overrightarrow{DG}=k\,\overrightarrow{DC}$. מצאו את $k$ שעבורו $FG\parallel BC$.`,
      hints: [
        String.raw`$\overrightarrow{FG}=\overrightarrow{AG}-\overrightarrow{AF}$, כאשר $\overrightarrow{AG}=\underline{v}+k\,\underline{u}$.`,
        String.raw`$\overrightarrow{BC}=\underline{v}$. כדי ש-$\overrightarrow{FG}$ יהיה מקביל ל-$\underline{v}$, המקדם של $\underline{u}$ בו צריך להתאפס.`,
      ],
      check: { kind: 'numeric', answer: 0.75, verify: 'subset(lusolve([[1, 1], [1/3, -1]], [1, 0]), index(1, 1)) * 1' },
      short: String.raw`$\overrightarrow{AF}=\dfrac34\underline{u}+\dfrac14\underline{v}$, $\overrightarrow{FG}=\left(k-\dfrac34\right)\underline{u}+\dfrac34\underline{v}$, ולכן $k=\dfrac34$.`,
      full: [
        String.raw`$\overrightarrow{AF}=\dfrac34\overrightarrow{AE}=\dfrac34\underline{u}+\dfrac14\underline{v}$.`,
        String.raw`$\overrightarrow{AG}=\overrightarrow{AD}+\overrightarrow{DG}=\underline{v}+k\,\underline{u}$ (כי $\overrightarrow{DC}=\underline{u}$).`,
        String.raw`$\overrightarrow{FG}=\overrightarrow{AG}-\overrightarrow{AF}=\left(k-\dfrac34\right)\underline{u}+\dfrac34\underline{v}$.`,
        String.raw`$FG\parallel BC$ פירושו ש-$\overrightarrow{FG}$ כפולה של $\underline{v}$, ולכן $k-\dfrac34=0$, כלומר $k=\dfrac34$.`,
      ],
    },
  ],
};

const P10: Record<string, Pt> = { ...PYR, M: [5.25, 3.9], E: [4.625, 1.5] };

const e10: Exercise = {
  id: 'vgm-10',
  level: 3,
  topicId: T,
  subtopicIds: [OPS, THM],
  intro: String.raw`נתונה פירמידה $SABCD$ שבסיסה $ABCD$ מקבילית. נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AD}=\underline{v}$, $\overrightarrow{AS}=\underline{w}$. הנקודה $M$ היא אמצע המקצוע $SC$, והנקודה $E$ נמצאת על המקצוע $SB$ כך ש-$SE=\dfrac34SB$. המישור שעובר דרך $A$, $E$ ו-$M$ חותך את המקצוע $SD$ בנקודה $F$.`,
  diagram: {
    kind: 'geo',
    points: P10,
    segments: PYR_EDGES,
    dots: ['M', 'E'],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { ...P10, F: [2.6, 3.48], K: [3.5, 2.6] },
    segments: [
      ...PYR_EDGES,
      { from: 'A', to: 'E', accent: true },
      { from: 'E', to: 'M', accent: true },
      { from: 'M', to: 'F', accent: true },
      { from: 'F', to: 'A', accent: true },
      { from: 'A', to: 'M', dashed: true },
      { from: 'E', to: 'F', dashed: true },
    ],
    dots: ['M', 'E', 'F', 'K'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את $\overrightarrow{AM}$ באמצעות $\underline{u}$, $\underline{v}$ ו-$\underline{w}$.`,
      hints: [
        String.raw`$\overrightarrow{AC}=\underline{u}+\underline{v}$, ו-$M$ אמצע הקטע $SC$.`,
        String.raw`וקטור לאמצע קטע הוא ממוצע הווקטורים לקצותיו: $\overrightarrow{AM}=\dfrac12\left(\overrightarrow{AS}+\overrightarrow{AC}\right)$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\dfrac12\underline{u}+\dfrac12\underline{v}+\underline{w}$`,
          String.raw`$\underline{u}+\underline{v}+\dfrac12\underline{w}$`,
          String.raw`$\dfrac12\underline{u}+\dfrac12\underline{v}+\dfrac12\underline{w}$`,
          String.raw`$\dfrac12\underline{u}+\dfrac12\underline{v}-\dfrac12\underline{w}$`,
        ],
        correct: 2,
      },
      short: String.raw`$\overrightarrow{AM}=\dfrac12\left(\overrightarrow{AS}+\overrightarrow{AC}\right)=\dfrac12\underline{u}+\dfrac12\underline{v}+\dfrac12\underline{w}$.`,
      full: [
        String.raw`$\overrightarrow{AC}=\underline{u}+\underline{v}$, ולכן $\overrightarrow{SC}=\overrightarrow{AC}-\overrightarrow{AS}=\underline{u}+\underline{v}-\underline{w}$.`,
        String.raw`$\overrightarrow{AM}=\overrightarrow{AS}+\dfrac12\overrightarrow{SC}=\underline{w}+\dfrac12(\underline{u}+\underline{v}-\underline{w})$.`,
        String.raw`$\overrightarrow{AM}=\dfrac12\underline{u}+\dfrac12\underline{v}+\dfrac12\underline{w}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הביעו את $\overrightarrow{AE}$ באמצעות $\underline{u}$, $\underline{v}$ ו-$\underline{w}$.`,
      hints: [String.raw`$\overrightarrow{AE}=\overrightarrow{AS}+\overrightarrow{SE}$, ו-$\overrightarrow{SE}=\dfrac34\overrightarrow{SB}=\dfrac34(\underline{u}-\underline{w})$.`],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\dfrac34\underline{u}+\dfrac14\underline{w}$`,
          String.raw`$\dfrac14\underline{u}+\dfrac34\underline{w}$`,
          String.raw`$\dfrac34\underline{u}-\dfrac34\underline{w}$`,
          String.raw`$\dfrac34\underline{u}+\underline{w}$`,
        ],
        correct: 0,
      },
      short: String.raw`$\overrightarrow{AE}=\underline{w}+\dfrac34(\underline{u}-\underline{w})=\dfrac34\underline{u}+\dfrac14\underline{w}$.`,
      full: [
        String.raw`$\overrightarrow{SB}=\overrightarrow{AB}-\overrightarrow{AS}=\underline{u}-\underline{w}$.`,
        String.raw`$\overrightarrow{AE}=\overrightarrow{AS}+\dfrac34\overrightarrow{SB}=\underline{w}+\dfrac34\underline{u}-\dfrac34\underline{w}=\dfrac34\underline{u}+\dfrac14\underline{w}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נסמן $\overrightarrow{SF}=t\,\overrightarrow{SD}$. מצאו את $t$.`,
      hints: [
        String.raw`$\overrightarrow{AF}=\underline{w}+t(\underline{v}-\underline{w})=t\,\underline{v}+(1-t)\underline{w}$.`,
        String.raw`$F$ במישור $AEM$, ולכן $\overrightarrow{AF}=x\,\overrightarrow{AE}+y\,\overrightarrow{AM}$ עבור סקלרים $x,y$ מתאימים.`,
        String.raw`השוו את מקדמי $\underline{u}$, $\underline{v}$, $\underline{w}$ (שלושה וקטורים שאינם במישור אחד, ולכן ההצגה יחידה) ופתרו שלוש משוואות בנעלמים $x,y,t$.`,
      ],
      check: { kind: 'numeric', answer: 0.6, verify: 'subset(lusolve([[3/4, 1/2, 0], [0, 1/2, -1], [1/4, 1/2, 1]], [0, 0, 1]), index(3, 1))' },
      short: String.raw`$t\underline{v}+(1-t)\underline{w}=x\left(\dfrac34\underline{u}+\dfrac14\underline{w}\right)+y\cdot\dfrac12(\underline{u}+\underline{v}+\underline{w})$ $\Rightarrow$ $x=-\dfrac45$, $y=\dfrac65$, $t=\dfrac35$.`,
      full: [
        String.raw`$\overrightarrow{AF}=\overrightarrow{AS}+t\,\overrightarrow{SD}=\underline{w}+t(\underline{v}-\underline{w})=t\,\underline{v}+(1-t)\underline{w}$.`,
        String.raw`$F$ נמצאת במישור $AEM$, ולכן $\overrightarrow{AF}=x\,\overrightarrow{AE}+y\,\overrightarrow{AM}=\left(\dfrac34x+\dfrac12y\right)\underline{u}+\dfrac12y\,\underline{v}+\left(\dfrac14x+\dfrac12y\right)\underline{w}$.`,
        String.raw`$\underline{u},\underline{v},\underline{w}$ אינם במישור אחד, ולכן משווים מקדמים: $\dfrac34x+\dfrac12y=0$, $\ \dfrac12y=t$, $\ \dfrac14x+\dfrac12y=1-t$.`,
        String.raw`מהמשוואה הראשונה $\dfrac12y=-\dfrac34x$, ולכן $t=-\dfrac34x$.`,
        String.raw`מציבים בשלישית: $\dfrac14x-\dfrac34x=1+\dfrac34x\ \Rightarrow\ -\dfrac54x=1\ \Rightarrow\ x=-\dfrac45$.`,
        String.raw`$t=-\dfrac34\cdot\left(-\dfrac45\right)=\dfrac35$ (ו-$y=\dfrac65$). כלומר $SF=\dfrac35SD$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`אלכסוני המרובע $AEMF$, הקטעים $AM$ ו-$EF$, נחתכים בנקודה $K$. חשבו את היחס $\dfrac{AK}{AM}$.`,
      hints: [
        String.raw`סמנו $\overrightarrow{AK}=m\,\overrightarrow{AM}$, וגם $\overrightarrow{AK}=\overrightarrow{AE}+r\,\overrightarrow{EF}=(1-r)\overrightarrow{AE}+r\,\overrightarrow{AF}$.`,
        String.raw`הציבו $\overrightarrow{AE}=\dfrac34\underline{u}+\dfrac14\underline{w}$, $\overrightarrow{AF}=\dfrac35\underline{v}+\dfrac25\underline{w}$ והשוו מקדמים.`,
      ],
      check: { kind: 'numeric', answer: 0.666666667, verify: 'subset(lusolve([[1/2, 3/4], [1/2, -3/5]], [3/4, 0]), index(1, 1))' },
      short: String.raw`$\dfrac m2=\dfrac34(1-r)$ ו-$\dfrac m2=\dfrac35r$ $\Rightarrow$ $r=\dfrac59$, $m=\dfrac23$: $\dfrac{AK}{AM}=\dfrac23$.`,
      full: [
        String.raw`מסעיף ג: $\overrightarrow{AF}=\dfrac35\underline{v}+\dfrac25\underline{w}$.`,
        String.raw`$K$ על $AM$: $\overrightarrow{AK}=m\,\overrightarrow{AM}=\dfrac m2\underline{u}+\dfrac m2\underline{v}+\dfrac m2\underline{w}$.`,
        String.raw`$K$ על $EF$: $\overrightarrow{AK}=(1-r)\overrightarrow{AE}+r\,\overrightarrow{AF}=\dfrac34(1-r)\underline{u}+\dfrac35r\,\underline{v}+\left(\dfrac14(1-r)+\dfrac25r\right)\underline{w}$.`,
        String.raw`מקדמי $\underline{u}$ ו-$\underline{v}$: $\dfrac m2=\dfrac34(1-r)$ ו-$\dfrac m2=\dfrac35r$. מכאן $\dfrac34-\dfrac34r=\dfrac35r\ \Rightarrow\ \dfrac{27}{20}r=\dfrac34\ \Rightarrow\ r=\dfrac59$.`,
        String.raw`$m=\dfrac65r=\dfrac23$. בדיקה במקדמי $\underline{w}$: $\dfrac m2=\dfrac13$ ו-$\dfrac14\cdot\dfrac49+\dfrac25\cdot\dfrac59=\dfrac19+\dfrac29=\dfrac13$.`,
        String.raw`$\dfrac{AK}{AM}=\dfrac23$.`,
      ],
    },
  ],
};

const P11: Record<string, Pt> = { A: [2.5, 5.5], B: [0, 0], C: [8, 0], D: [0.8333, 1.8333], E: [5.25, 2.75], P: [2.625, 1.375] };

const e11: Exercise = {
  id: 'vgm-11',
  level: 3,
  topicId: T,
  subtopicIds: [OPS, THM],
  intro: String.raw`במשולש $ABC$ נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AC}=\underline{v}$. הנקודה $D$ נמצאת על הצלע $AB$ כך ש-$AD:DB=2:1$, והנקודה $E$ היא אמצע הצלע $AC$. הקטעים $BE$ ו-$CD$ נחתכים בנקודה $P$.`,
  diagram: {
    kind: 'geo',
    points: P11,
    polygons: [['A', 'B', 'C']],
    segments: [['B', 'E'], ['C', 'D']],
    dots: ['D', 'E', 'P'],
    hideNames: ['P'],
    labels: [{ at: 'P', text: 'P', dx: 0, dy: -14 }, { at: [0.9, 3.4], text: 'u' }, { at: [6.3, 3.4], text: 'v' }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { ...P11, Q: [2.6667, 0] },
    polygons: [['A', 'B', 'C']],
    segments: [['B', 'E'], ['C', 'D'], { from: 'A', to: 'Q', accent: true }],
    dots: ['D', 'E', 'P', 'Q'],
    hideNames: ['P'],
    labels: [{ at: 'P', text: 'P', dx: 12, dy: -6 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את $\overrightarrow{BE}$ ואת $\overrightarrow{CD}$ באמצעות $\underline{u}$ ו-$\underline{v}$.`,
      hints: [
        String.raw`$\overrightarrow{AE}=\dfrac12\underline{v}$ ו-$\overrightarrow{AD}=\dfrac23\underline{u}$.`,
        String.raw`$\overrightarrow{BE}=\overrightarrow{AE}-\overrightarrow{AB}$ ו-$\overrightarrow{CD}=\overrightarrow{AD}-\overrightarrow{AC}$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\overrightarrow{BE}=\dfrac12\underline{v}-\underline{u}$, $\ \overrightarrow{CD}=\dfrac23\underline{u}-\underline{v}$`,
          String.raw`$\overrightarrow{BE}=\dfrac12\underline{v}-\underline{u}$, $\ \overrightarrow{CD}=\dfrac13\underline{u}-\underline{v}$`,
          String.raw`$\overrightarrow{BE}=\underline{u}-\dfrac12\underline{v}$, $\ \overrightarrow{CD}=\underline{v}-\dfrac23\underline{u}$`,
          String.raw`$\overrightarrow{BE}=\dfrac12\underline{v}+\underline{u}$, $\ \overrightarrow{CD}=\dfrac23\underline{u}+\underline{v}$`,
        ],
        correct: 0,
      },
      short: String.raw`$\overrightarrow{BE}=\dfrac12\underline{v}-\underline{u}$, $\overrightarrow{CD}=\dfrac23\underline{u}-\underline{v}$.`,
      full: [
        String.raw`$E$ אמצע $AC$: $\overrightarrow{AE}=\dfrac12\underline{v}$. $AD:DB=2:1$: $\overrightarrow{AD}=\dfrac23\underline{u}$.`,
        String.raw`$\overrightarrow{BE}=\overrightarrow{BA}+\overrightarrow{AE}=-\underline{u}+\dfrac12\underline{v}$.`,
        String.raw`$\overrightarrow{CD}=\overrightarrow{CA}+\overrightarrow{AD}=-\underline{v}+\dfrac23\underline{u}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נסמן $\overrightarrow{BP}=s\,\overrightarrow{BE}$ ו-$\overrightarrow{CP}=r\,\overrightarrow{CD}$. מצאו את $s$.`,
      hints: [
        String.raw`הביעו את $\overrightarrow{AP}$ בשתי דרכים: $\overrightarrow{AB}+s\,\overrightarrow{BE}$ ו-$\overrightarrow{AC}+r\,\overrightarrow{CD}$.`,
        String.raw`$(1-s)\underline{u}+\dfrac s2\underline{v}=\dfrac{2r}{3}\underline{u}+(1-r)\underline{v}$. השוו מקדמים.`,
      ],
      check: { kind: 'numeric', answer: 0.5, verify: 'subset(lusolve([[1, 2/3], [1/2, 1]], [1, 1]), index(1, 1))' },
      short: String.raw`$1-s=\dfrac23r$ ו-$\dfrac s2=1-r$ $\Rightarrow$ $r=\dfrac34$, $s=\dfrac12$.`,
      full: [
        String.raw`דרך $B$: $\overrightarrow{AP}=\underline{u}+s\left(\dfrac12\underline{v}-\underline{u}\right)=(1-s)\underline{u}+\dfrac s2\underline{v}$.`,
        String.raw`דרך $C$: $\overrightarrow{AP}=\underline{v}+r\left(\dfrac23\underline{u}-\underline{v}\right)=\dfrac{2r}{3}\underline{u}+(1-r)\underline{v}$.`,
        String.raw`ההצגה באמצעות $\underline{u},\underline{v}$ יחידה: $1-s=\dfrac{2r}{3}$ וגם $\dfrac s2=1-r$.`,
        String.raw`מהשנייה $s=2-2r$. מציבים בראשונה: $1-2+2r=\dfrac{2r}{3}\ \Rightarrow\ \dfrac43r=1\ \Rightarrow\ r=\dfrac34$.`,
        String.raw`$s=2-2\cdot\dfrac34=\dfrac12$. כלומר $P$ היא אמצע $BE$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מציגים $\overrightarrow{AP}=x\,\underline{u}+y\,\underline{v}$. מצאו את $y$.`,
      hints: [String.raw`הציבו את $s$ שמצאתם ב-$\overrightarrow{AP}=(1-s)\underline{u}+\dfrac s2\underline{v}$.`],
      check: { kind: 'numeric', answer: 0.25, verify: 'subset(lusolve([[1, 2/3], [1/2, 1]], [1, 1]), index(1, 1)) / 2' },
      short: String.raw`$\overrightarrow{AP}=\dfrac12\underline{u}+\dfrac14\underline{v}$, ולכן $y=\dfrac14$.`,
      full: [
        String.raw`$\overrightarrow{AP}=(1-s)\underline{u}+\dfrac s2\underline{v}$ עם $s=\dfrac12$.`,
        String.raw`$\overrightarrow{AP}=\dfrac12\underline{u}+\dfrac14\underline{v}$, כלומר $x=\dfrac12$ ו-$y=\dfrac14$.`,
        String.raw`בדיקה בדרך השנייה ($r=\dfrac34$): $\dfrac{2r}{3}=\dfrac12$ ו-$1-r=\dfrac14$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`המשך הקטע $AP$ חותך את הצלע $BC$ בנקודה $Q$. חשבו את היחס $\dfrac{BQ}{QC}$.`,
      hints: [
        String.raw`$Q$ על הישר $AP$: $\overrightarrow{AQ}=m\,\overrightarrow{AP}$. $Q$ על $BC$: $\overrightarrow{AQ}=\underline{u}+n(\underline{v}-\underline{u})=(1-n)\underline{u}+n\,\underline{v}$.`,
        String.raw`השוו מקדמים: $\dfrac m2=1-n$ ו-$\dfrac m4=n$. הערך $n$ הוא החלק ש-$BQ$ מהווה מ-$BC$.`,
      ],
      check: { kind: 'numeric', answer: 0.5, verify: 'subset(lusolve([[1/2, 1], [1/4, -1]], [1, 0]), index(2, 1)) / (1 - subset(lusolve([[1/2, 1], [1/4, -1]], [1, 0]), index(2, 1)))' },
      short: String.raw`$\dfrac m2+\dfrac m4=1\Rightarrow m=\dfrac43$, $\overrightarrow{AQ}=\dfrac23\underline{u}+\dfrac13\underline{v}$, כלומר $BQ=\dfrac13BC$ ו-$\dfrac{BQ}{QC}=\dfrac12$.`,
      full: [
        String.raw`$\overrightarrow{AQ}=m\,\overrightarrow{AP}=\dfrac m2\underline{u}+\dfrac m4\underline{v}$.`,
        String.raw`$Q$ על $BC$: $\overrightarrow{AQ}=\overrightarrow{AB}+n\,\overrightarrow{BC}=(1-n)\underline{u}+n\,\underline{v}$.`,
        String.raw`השוואת מקדמים: $\dfrac m2=1-n$, $\dfrac m4=n$. מחברים: $\dfrac34m=1\ \Rightarrow\ m=\dfrac43$, ולכן $n=\dfrac13$.`,
        String.raw`$\overrightarrow{BQ}=\dfrac13\overrightarrow{BC}$, כלומר $BQ=\dfrac13BC$ ו-$QC=\dfrac23BC$.`,
        String.raw`$\dfrac{BQ}{QC}=\dfrac12$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את היחס $\dfrac{AP}{PQ}$.`,
      hints: [String.raw`בסעיף ד מצאתם $\overrightarrow{AQ}=m\,\overrightarrow{AP}$. מכאן $\overrightarrow{PQ}=(m-1)\overrightarrow{AP}$.`],
      check: { kind: 'numeric', answer: 3, verify: '1 / (subset(lusolve([[1/2, 1], [1/4, -1]], [1, 0]), index(1, 1)) - 1)' },
      short: String.raw`$\overrightarrow{AQ}=\dfrac43\overrightarrow{AP}$, ולכן $PQ=\dfrac13AP$ ו-$\dfrac{AP}{PQ}=3$.`,
      full: [
        String.raw`$\overrightarrow{AQ}=\dfrac43\overrightarrow{AP}$.`,
        String.raw`$\overrightarrow{PQ}=\overrightarrow{AQ}-\overrightarrow{AP}=\dfrac13\overrightarrow{AP}$.`,
        String.raw`$\dfrac{AP}{PQ}=3$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'vgm-12',
  level: 3,
  topicId: T,
  subtopicIds: [OPS, THM],
  intro: String.raw`נתונה תיבה $ABCDA'B'C'D'$. נסמן $\overrightarrow{AB}=\underline{u}$, $\overrightarrow{AD}=\underline{v}$, $\overrightarrow{AA'}=\underline{w}$. הנקודה $M$ היא אמצע האלכסון $BD$ של הבסיס, והנקודה $G$ נמצאת על הקטע $A'M$ כך ש-$A'G=2\cdot GM$.`,
  diagram: {
    kind: 'solid',
    shape: 'box',
    size: [5, 3.4, 3.6],
    labels: BOX_LABELS,
    highlightSegments: [['B', 'D'], ["A'", 'B'], ["A'", 'D']],
    segmentLabels: [{ from: 'A', to: 'B', text: 'u' }, { from: 'A', to: 'D', text: 'v' }, { from: 'A', to: "A'", text: 'w' }],
  },
  solutionDiagram: {
    kind: 'solid',
    shape: 'box',
    size: [5, 3.4, 3.6],
    labels: BOX_LABELS,
    highlightSegments: [['B', 'D'], ["A'", 'B'], ["A'", 'D'], ['A', "C'"]],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו את $\overrightarrow{A'M}$ באמצעות $\underline{u}$, $\underline{v}$ ו-$\underline{w}$.`,
      hints: [
        String.raw`$M$ אמצע $BD$: $\overrightarrow{AM}=\dfrac12\left(\overrightarrow{AB}+\overrightarrow{AD}\right)$.`,
        String.raw`$\overrightarrow{A'M}=\overrightarrow{AM}-\overrightarrow{AA'}$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\dfrac12\underline{u}+\dfrac12\underline{v}+\underline{w}$`,
          String.raw`$\dfrac12\underline{u}-\dfrac12\underline{v}-\underline{w}$`,
          String.raw`$\underline{u}+\underline{v}-\underline{w}$`,
          String.raw`$\dfrac12\underline{u}+\dfrac12\underline{v}-\underline{w}$`,
        ],
        correct: 3,
      },
      short: String.raw`$\overrightarrow{AM}=\dfrac12\underline{u}+\dfrac12\underline{v}$, ולכן $\overrightarrow{A'M}=\dfrac12\underline{u}+\dfrac12\underline{v}-\underline{w}$.`,
      full: [
        String.raw`$M$ אמצע $BD$: $\overrightarrow{AM}=\dfrac12\left(\overrightarrow{AB}+\overrightarrow{AD}\right)=\dfrac12\underline{u}+\dfrac12\underline{v}$.`,
        String.raw`$\overrightarrow{A'M}=\overrightarrow{A'A}+\overrightarrow{AM}=-\underline{w}+\dfrac12\underline{u}+\dfrac12\underline{v}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מציגים $\overrightarrow{AG}=x\,\underline{u}+y\,\underline{v}+z\,\underline{w}$. מצאו את $z$.`,
      hints: [
        String.raw`$A'G=2\cdot GM$, ולכן $\overrightarrow{A'G}=\dfrac23\overrightarrow{A'M}$.`,
        String.raw`$\overrightarrow{AG}=\overrightarrow{AA'}+\dfrac23\overrightarrow{A'M}$.`,
      ],
      check: { kind: 'numeric', answer: 0.333333333, verify: '1 + (2/(2+1)) * (-1)' },
      short: String.raw`$\overrightarrow{AG}=\underline{w}+\dfrac23\left(\dfrac12\underline{u}+\dfrac12\underline{v}-\underline{w}\right)=\dfrac13\underline{u}+\dfrac13\underline{v}+\dfrac13\underline{w}$, ולכן $z=\dfrac13$.`,
      full: [
        String.raw`$A'G:GM=2:1$, ולכן $\overrightarrow{A'G}=\dfrac23\overrightarrow{A'M}=\dfrac13\underline{u}+\dfrac13\underline{v}-\dfrac23\underline{w}$.`,
        String.raw`$\overrightarrow{AG}=\overrightarrow{AA'}+\overrightarrow{A'G}=\underline{w}+\dfrac13\underline{u}+\dfrac13\underline{v}-\dfrac23\underline{w}$.`,
        String.raw`$\overrightarrow{AG}=\dfrac13\underline{u}+\dfrac13\underline{v}+\dfrac13\underline{w}$, כלומר $z=\dfrac13$ (וגם $x=y=\dfrac13$).`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו שהנקודה $G$ נמצאת על אלכסון התיבה $AC'$, וחשבו את היחס $\dfrac{AG}{GC'}$.`,
      hints: [
        String.raw`הביעו את $\overrightarrow{AC'}$ באמצעות $\underline{u},\underline{v},\underline{w}$ והשוו ל-$\overrightarrow{AG}$.`,
        String.raw`$\overrightarrow{AC'}=\underline{u}+\underline{v}+\underline{w}$. אם $\overrightarrow{AG}=p\,\overrightarrow{AC'}$ אז $GC'$ הוא $(1-p)$ מהאלכסון.`,
      ],
      check: { kind: 'numeric', answer: 0.5, verify: '(1 + (2/(2+1)) * (-1)) / (1 - (1 + (2/(2+1)) * (-1)))' },
      short: String.raw`$\overrightarrow{AG}=\dfrac13(\underline{u}+\underline{v}+\underline{w})=\dfrac13\overrightarrow{AC'}$: $G$ על $AC'$, $AG=\dfrac13AC'$, ולכן $\dfrac{AG}{GC'}=\dfrac12$.`,
      full: [
        String.raw`$\overrightarrow{AC'}=\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CC'}=\underline{u}+\underline{v}+\underline{w}$.`,
        String.raw`$\overrightarrow{AG}=\dfrac13\underline{u}+\dfrac13\underline{v}+\dfrac13\underline{w}=\dfrac13\overrightarrow{AC'}$.`,
        String.raw`$\overrightarrow{AG}$ ו-$\overrightarrow{AC'}$ מקבילים ויוצאים מאותה נקודה $A$, ולכן $A$, $G$, $C'$ על ישר אחד; המקדם $\dfrac13$ בין $0$ ל-$1$, ולכן $G$ על הקטע $AC'$.`,
        String.raw`$AG=\dfrac13AC'$ ו-$GC'=\dfrac23AC'$, ולכן $\dfrac{AG}{GC'}=\dfrac12$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הנקודה $Q$ נמצאת על המקצוע $CC'$ ומקיימת $\overrightarrow{CQ}=k\,\overrightarrow{CC'}$. מצאו את $k$ שעבורו הווקטור $\overrightarrow{GQ}$ מקביל למישור הבסיס $ABCD$.`,
      hints: [
        String.raw`$\overrightarrow{AQ}=\underline{u}+\underline{v}+k\,\underline{w}$, ו-$\overrightarrow{GQ}=\overrightarrow{AQ}-\overrightarrow{AG}$.`,
        String.raw`וקטור מקביל למישור $ABCD$ כאשר הוא קומבינציה ליניארית של $\underline{u}$ ו-$\underline{v}$ בלבד, כלומר המקדם של $\underline{w}$ הוא $0$.`,
      ],
      check: { kind: 'numeric', answer: 0.333333333, verify: '1 + (2/(2+1)) * (-1)' },
      short: String.raw`$\overrightarrow{GQ}=\dfrac23\underline{u}+\dfrac23\underline{v}+\left(k-\dfrac13\right)\underline{w}$, ולכן $k=\dfrac13$.`,
      full: [
        String.raw`$\overrightarrow{AQ}=\overrightarrow{AC}+\overrightarrow{CQ}=\underline{u}+\underline{v}+k\,\underline{w}$.`,
        String.raw`$\overrightarrow{GQ}=\overrightarrow{AQ}-\overrightarrow{AG}=\dfrac23\underline{u}+\dfrac23\underline{v}+\left(k-\dfrac13\right)\underline{w}$.`,
        String.raw`המישור $ABCD$ נפרש על ידי $\underline{u}$ ו-$\underline{v}$. הווקטור מקביל לו רק אם המקדם של $\underline{w}$ מתאפס (ההצגה באמצעות $\underline{u},\underline{v},\underline{w}$ יחידה).`,
        String.raw`$k-\dfrac13=0\ \Rightarrow\ k=\dfrac13$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`עבור ה-$k$ שמצאתם, הוכיחו ש-$GQ\parallel AC$ וחשבו את היחס $\dfrac{GQ}{AC}$.`,
      hints: [String.raw`$\overrightarrow{AC}=\underline{u}+\underline{v}$. השוו ל-$\overrightarrow{GQ}$ שקיבלתם בסעיף ד.`],
      check: { kind: 'numeric', answer: 0.666666667, verify: 'norm([1 - 1/3, 1 - 1/3, 0]) / norm([1, 1, 0])' },
      short: String.raw`$\overrightarrow{GQ}=\dfrac23(\underline{u}+\underline{v})=\dfrac23\overrightarrow{AC}$: $GQ\parallel AC$ ו-$\dfrac{GQ}{AC}=\dfrac23$.`,
      full: [
        String.raw`עבור $k=\dfrac13$: $\overrightarrow{GQ}=\dfrac23\underline{u}+\dfrac23\underline{v}$.`,
        String.raw`$\overrightarrow{AC}=\underline{u}+\underline{v}$, ולכן $\overrightarrow{GQ}=\dfrac23\overrightarrow{AC}$.`,
        String.raw`$\overrightarrow{GQ}$ כפולה בסקלר של $\overrightarrow{AC}$, ולכן $GQ\parallel AC$ ($G$ אינה במישור הבסיס, כך שהישרים שונים).`,
        String.raw`$\dfrac{GQ}{AC}=\dfrac23$.`,
      ],
    },
  ],
};

export const vecGeometric: ExerciseSet = {
  id: 'vec-geometric',
  questionnaire: '35582',
  title: 'וקטורים גאומטריים',
  topicIds: ['vectors'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
