import type { DiagramSpec, Exercise, ExerciseSet } from './types';

/**
 * סט: הצגה אלגברית ומכפלה סקלרית (שאלון 35582, וקטורים במרחב).
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * השרטוטים מסוג geo סכמטיים בלבד (לא בקנה מידה).
 */

const T = 'vectors';
const SYS = 'vec-coordinate-system';
const DOT = 'vec-dot-product';
const LEN = 'vec-point-distance';
const OPS = 'vec-operations';

/** Two vectors from a common point (schematic). */
const twoVectors = (first: string, second: string, angleLabel?: string): DiagramSpec => ({
  kind: 'geo',
  points: { O: [0, 0], P: [5, 0], Q: [2, 3.46] },
  segments: [{ from: 'O', to: 'P', accent: true }, { from: 'O', to: 'Q', accent: true }],
  angles: angleLabel ? [{ at: 'O', from: 'P', to: 'Q', label: angleLabel }] : [],
  hideNames: ['O', 'P', 'Q'],
  dots: ['O'],
  labels: [{ at: 'P', text: first, dx: 4, dy: 14 }, { at: 'Q', text: second, dx: 12, dy: -4 }],
});

const BOX_LABELS = ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"];

/** Pyramid with a rectangular base (schematic). */
const PYR_POINTS: Record<string, [number, number]> = { A: [0, 0], B: [5, 0], C: [6.6, 1.5], D: [1.6, 1.5], S: [3.3, 5] };

/** Points on the three axes (schematic). */
const AXES_POINTS: Record<string, [number, number]> = { O: [0, 0], A: [-2.4, -1.8], B: [4.6, 0], C: [0, 3.4], X: [-3.4, -2.55], Y: [6, 0], Z: [0, 4.6] };

const e1: Exercise = {
  id: 'vad-1',
  level: 1,
  topicId: T,
  subtopicIds: [SYS, LEN],
  intro: String.raw`במערכת צירים במרחב נתונות הנקודות $A(2,-1,4)$ ו-$B(5,3,-8)$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [6, 2.5] },
    segments: [{ from: 'A', to: 'B', accent: true }],
    dots: ['A', 'B'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הווקטור $\overrightarrow{AB}$.`,
      hints: [
        String.raw`מצאו תחילה את רכיבי הווקטור: $\overrightarrow{AB}=B-A$ (סוף פחות התחלה).`,
        String.raw`אורך הווקטור $(a,b,c)$ הוא $\sqrt{a^2+b^2+c^2}$.`,
      ],
      check: { kind: 'numeric', answer: 13, verify: 'norm([5,3,-8]-[2,-1,4])' },
      short: String.raw`$\overrightarrow{AB}=(3,4,-12)$, ולכן $|\overrightarrow{AB}|=\sqrt{9+16+144}=13$.`,
      full: [
        String.raw`$\overrightarrow{AB}=(5-2,\ 3-(-1),\ -8-4)=(3,4,-12)$.`,
        String.raw`$|\overrightarrow{AB}|=\sqrt{3^2+4^2+(-12)^2}=\sqrt{9+16+144}=\sqrt{169}$.`,
        String.raw`$|\overrightarrow{AB}|=13$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'vad-2',
  level: 1,
  topicId: T,
  subtopicIds: [DOT, SYS],
  intro: String.raw`נתונות הנקודות $A(1,0,2)$, $B(3,1,-1)$ ו-$C(0,4,3)$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [5.5, 0.6], C: [1.2, 4] },
    segments: [{ from: 'A', to: 'B', accent: true }, { from: 'A', to: 'C', accent: true }],
    dots: ['A', 'B', 'C'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את המכפלה הסקלרית $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`,
      hints: [
        String.raw`מצאו את רכיבי שני הווקטורים: $\overrightarrow{AB}=B-A$ ו-$\overrightarrow{AC}=C-A$.`,
        String.raw`$(a_1,a_2,a_3)\cdot(b_1,b_2,b_3)=a_1b_1+a_2b_2+a_3b_3$.`,
      ],
      check: { kind: 'numeric', answer: -1, verify: 'dot([3,1,-1]-[1,0,2],[0,4,3]-[1,0,2])' },
      short: String.raw`$\overrightarrow{AB}=(2,1,-3)$, $\overrightarrow{AC}=(-1,4,1)$, והמכפלה: $-2+4-3=-1$.`,
      full: [
        String.raw`$\overrightarrow{AB}=(3-1,\ 1-0,\ -1-2)=(2,1,-3)$.`,
        String.raw`$\overrightarrow{AC}=(0-1,\ 4-0,\ 3-2)=(-1,4,1)$.`,
        String.raw`$\overrightarrow{AB}\cdot\overrightarrow{AC}=2\cdot(-1)+1\cdot 4+(-3)\cdot 1=-2+4-3=-1$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'vad-3',
  level: 1,
  topicId: T,
  subtopicIds: [DOT],
  intro: String.raw`נתונים הווקטורים $\vec u=(k,3,-2)$ ו-$\vec v=(4,k,7)$, כאשר $k$ פרמטר. נתון שהווקטורים מאונכים זה לזה (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: { O: [0, 0], P: [5, 0], Q: [0, 3.5] },
    segments: [{ from: 'O', to: 'P', accent: true }, { from: 'O', to: 'Q', accent: true }],
    angles: [{ at: 'O', from: 'P', to: 'Q', right: true }],
    hideNames: ['O', 'P', 'Q'],
    dots: ['O'],
    labels: [{ at: 'P', text: 'u', dx: 4, dy: 14 }, { at: 'Q', text: 'v', dx: 12, dy: -4 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $k$.`,
      hints: [
        String.raw`שני וקטורים (שאינם וקטור האפס) מאונכים זה לזה אם ורק אם המכפלה הסקלרית שלהם שווה ל-$0$.`,
        String.raw`כתבו את $\vec u\cdot\vec v$ כביטוי ב-$k$ והשוו ל-$0$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: "root('x*4+3*x+(-2)*7', -10, 10)" },
      short: String.raw`$\vec u\cdot\vec v=4k+3k-14=0$, ולכן $k=2$.`,
      full: [
        String.raw`תנאי הניצבות: $\vec u\cdot\vec v=0$.`,
        String.raw`$\vec u\cdot\vec v=k\cdot 4+3\cdot k+(-2)\cdot 7=7k-14$.`,
        String.raw`$7k-14=0\ \Rightarrow\ k=2$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'vad-4',
  level: 1,
  topicId: T,
  subtopicIds: [DOT],
  intro: String.raw`נתונים הווקטורים $\vec u=(2,1,-1)$ ו-$\vec v=(1,-1,-2)$. הזווית שביניהם מסומנת ב-$\alpha$ (ראו שרטוט סכמטי).`,
  diagram: twoVectors('u', 'v', 'α'),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית $\alpha$ (במעלות).`,
      hints: [
        String.raw`$\cos\alpha=\dfrac{\vec u\cdot\vec v}{|\vec u|\cdot|\vec v|}$.`,
        String.raw`חשבו בנפרד את $\vec u\cdot\vec v$, את $|\vec u|$ ואת $|\vec v|$.`,
      ],
      check: { kind: 'numeric', answer: 60, verify: 'acos(dot([2,1,-1],[1,-1,-2])/(norm([2,1,-1])*norm([1,-1,-2])))*180/pi' },
      short: String.raw`$\cos\alpha=\dfrac{3}{\sqrt6\cdot\sqrt6}=\dfrac12$, ולכן $\alpha=60^\circ$.`,
      full: [
        String.raw`$\vec u\cdot\vec v=2\cdot 1+1\cdot(-1)+(-1)\cdot(-2)=2-1+2=3$.`,
        String.raw`$|\vec u|=\sqrt{4+1+1}=\sqrt6$, $|\vec v|=\sqrt{1+1+4}=\sqrt6$.`,
        String.raw`$\cos\alpha=\dfrac{3}{\sqrt6\cdot\sqrt6}=\dfrac36=\dfrac12$.`,
        String.raw`$\alpha=60^\circ$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'vad-5',
  level: 2,
  topicId: T,
  subtopicIds: [SYS, DOT, LEN],
  intro: String.raw`קודקודי המשולש $ABC$ הם $A(1,1,1)$, $B(3,2,3)$ ו-$C(5,1,4)$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [3.4, 1.3], C: [6, 0] },
    polygons: [['A', 'B', 'C']],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע $AB$.`,
      hints: [String.raw`$\overrightarrow{AB}=B-A$, ואורך הווקטור $(a,b,c)$ הוא $\sqrt{a^2+b^2+c^2}$.`],
      check: { kind: 'numeric', answer: 3, verify: 'norm([3,2,3]-[1,1,1])' },
      short: String.raw`$\overrightarrow{AB}=(2,1,2)$, $|\overrightarrow{AB}|=\sqrt9=3$.`,
      full: [
        String.raw`$\overrightarrow{AB}=(3-1,\ 2-1,\ 3-1)=(2,1,2)$.`,
        String.raw`$|\overrightarrow{AB}|=\sqrt{4+1+4}=\sqrt9=3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית $\sphericalangle BAC$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הזווית $BAC$ היא הזווית בין הווקטורים $\overrightarrow{AB}$ ו-$\overrightarrow{AC}$, ששניהם יוצאים מ-$A$.`,
        String.raw`$\cos\sphericalangle BAC=\dfrac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{|\overrightarrow{AB}|\cdot|\overrightarrow{AC}|}$.`,
      ],
      check: { kind: 'numeric', answer: 21.0394698, tol: 0.02, verify: 'acos(dot([2,1,2],[5,1,4]-[1,1,1])/(norm([2,1,2])*norm([5,1,4]-[1,1,1])))*180/pi' },
      short: String.raw`$\overrightarrow{AC}=(4,0,3)$, $\cos\sphericalangle BAC=\dfrac{14}{3\cdot 5}=\dfrac{14}{15}$, ולכן $\sphericalangle BAC\approx 21.04^\circ$.`,
      full: [
        String.raw`$\overrightarrow{AC}=(5-1,\ 1-1,\ 4-1)=(4,0,3)$, $|\overrightarrow{AC}|=\sqrt{16+0+9}=5$.`,
        String.raw`$\overrightarrow{AB}\cdot\overrightarrow{AC}=2\cdot 4+1\cdot 0+2\cdot 3=14$.`,
        String.raw`$\cos\sphericalangle BAC=\dfrac{14}{3\cdot 5}=\dfrac{14}{15}$.`,
        String.raw`$\sphericalangle BAC\approx 21.04^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש $ABC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`שטח משולש לפי שתי צלעות והזווית שביניהן: $S=\tfrac12\cdot AB\cdot AC\cdot\sin\sphericalangle BAC$.`,
        String.raw`את $\sin\sphericalangle BAC$ אפשר לחשב במדויק מתוך $\cos\sphericalangle BAC=\dfrac{14}{15}$ בעזרת $\sin^2\alpha+\cos^2\alpha=1$.`,
      ],
      check: { kind: 'numeric', answer: 2.69258240, tol: 0.01, verify: 'norm(cross([2,1,2],[4,0,3]))/2' },
      short: String.raw`$\sin\sphericalangle BAC=\dfrac{\sqrt{29}}{15}$, ולכן $S=\tfrac12\cdot 3\cdot 5\cdot\dfrac{\sqrt{29}}{15}=\dfrac{\sqrt{29}}{2}\approx 2.69$.`,
      full: [
        String.raw`$\sin^2\sphericalangle BAC=1-\left(\dfrac{14}{15}\right)^2=\dfrac{225-196}{225}=\dfrac{29}{225}$.`,
        String.raw`זווית במשולש היא בין $0^\circ$ ל-$180^\circ$, ולכן הסינוס חיובי: $\sin\sphericalangle BAC=\dfrac{\sqrt{29}}{15}$.`,
        String.raw`$S=\tfrac12\cdot AB\cdot AC\cdot\sin\sphericalangle BAC=\tfrac12\cdot 3\cdot 5\cdot\dfrac{\sqrt{29}}{15}=\dfrac{\sqrt{29}}{2}$.`,
        String.raw`$S\approx 2.69$ יחידות שטח.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'vad-6',
  level: 2,
  topicId: T,
  subtopicIds: [DOT, OPS],
  intro: String.raw`נתונים שני וקטורים $\vec a$ ו-$\vec b$ במרחב. נתון: $|\vec a|=3$, $|\vec b|=4$, והזווית בין $\vec a$ ל-$\vec b$ היא $60^\circ$ (ראו שרטוט סכמטי).`,
  diagram: twoVectors('b', 'a', '60°'),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\vec a\cdot\vec b$.`,
      hints: [String.raw`$\vec a\cdot\vec b=|\vec a|\cdot|\vec b|\cdot\cos\alpha$, כאשר $\alpha$ הזווית בין הווקטורים.`],
      check: { kind: 'numeric', answer: 6, verify: '3*4*cos(60 deg)' },
      short: String.raw`$\vec a\cdot\vec b=3\cdot 4\cdot\cos 60^\circ=6$.`,
      full: [
        String.raw`$\vec a\cdot\vec b=|\vec a|\cdot|\vec b|\cdot\cos 60^\circ$.`,
        String.raw`$\vec a\cdot\vec b=3\cdot 4\cdot\dfrac12=6$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הווקטור $2\vec a-\vec b$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`אורך של וקטור מחשבים דרך המכפלה הסקלרית שלו בעצמו: $|\vec w|^2=\vec w\cdot\vec w$.`,
        String.raw`פתחו סוגריים: $(2\vec a-\vec b)\cdot(2\vec a-\vec b)=4|\vec a|^2-4\,\vec a\cdot\vec b+|\vec b|^2$.`,
      ],
      check: { kind: 'numeric', answer: 5.29150262, tol: 0.01, verify: 'sqrt(4*3^2-4*3*4*cos(60 deg)+4^2)' },
      short: String.raw`$|2\vec a-\vec b|^2=4\cdot 9-4\cdot 6+16=28$, ולכן $|2\vec a-\vec b|=\sqrt{28}=2\sqrt7\approx 5.29$.`,
      full: [
        String.raw`$|2\vec a-\vec b|^2=(2\vec a-\vec b)\cdot(2\vec a-\vec b)=4\,\vec a\cdot\vec a-4\,\vec a\cdot\vec b+\vec b\cdot\vec b$.`,
        String.raw`$\vec a\cdot\vec a=|\vec a|^2=9$, $\vec b\cdot\vec b=|\vec b|^2=16$, $\vec a\cdot\vec b=6$.`,
        String.raw`$|2\vec a-\vec b|^2=36-24+16=28$.`,
        String.raw`$|2\vec a-\vec b|=\sqrt{28}=2\sqrt7\approx 5.29$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את ערך הפרמטר $t$ שעבורו הווקטור $\vec a+t\vec b$ מאונך לווקטור $\vec a-\vec b$.`,
      hints: [
        String.raw`תנאי הניצבות: $(\vec a+t\vec b)\cdot(\vec a-\vec b)=0$.`,
        String.raw`פתחו סוגריים והציבו את $|\vec a|^2$, את $|\vec b|^2$ ואת $\vec a\cdot\vec b$. מתקבלת משוואה ממעלה ראשונה ב-$t$.`,
      ],
      check: { kind: 'numeric', answer: 0.3, verify: '(3^2-3*4*cos(60 deg))/(4^2-3*4*cos(60 deg))' },
      short: String.raw`$(\vec a+t\vec b)\cdot(\vec a-\vec b)=9-6+6t-16t=3-10t=0$, ולכן $t=0.3$.`,
      full: [
        String.raw`$(\vec a+t\vec b)\cdot(\vec a-\vec b)=|\vec a|^2-\vec a\cdot\vec b+t\,\vec a\cdot\vec b-t|\vec b|^2$.`,
        String.raw`מציבים: $9-6+6t-16t=3-10t$.`,
        String.raw`$3-10t=0\ \Rightarrow\ t=0.3$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'vad-7',
  level: 2,
  topicId: T,
  subtopicIds: [DOT, SYS, OPS],
  intro: String.raw`נתונים הווקטורים $\vec a=(2,1,0)$ ו-$\vec b=(1,0,-1)$. הווקטור $\vec w=(x,y,2)$ מאונך גם ל-$\vec a$ וגם ל-$\vec b$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: { O: [0, 0], P: [4.5, -0.6], Q: [2.2, 1.6], W: [0, 4], P1: [1.2, -0.16], Q1: [0.75, 0.55] },
    segments: [{ from: 'O', to: 'P', accent: true }, { from: 'O', to: 'Q', accent: true }, { from: 'O', to: 'W', accent: true }],
    hideNames: ['O', 'P', 'Q', 'W', 'P1', 'Q1'],
    dots: ['O'],
    labels: [{ at: 'P', text: 'a', dx: 6, dy: 12 }, { at: 'Q', text: 'b', dx: 12, dy: -2 }, { at: 'W', text: 'w', dx: 12, dy: 4 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו הווקטור $\vec w$?`,
      hints: [
        String.raw`שני תנאי ניצבות נותנים שתי משוואות: $\vec w\cdot\vec a=0$ ו-$\vec w\cdot\vec b=0$.`,
        String.raw`$2x+y=0$ ו-$x-2=0$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$(-2,4,2)$`, String.raw`$(2,-4,2)$`, String.raw`$(2,4,2)$`, String.raw`$(1,-2,2)$`], correct: 1 },
      short: String.raw`$\vec w\cdot\vec b=x-2=0$ נותן $x=2$, ו-$\vec w\cdot\vec a=2x+y=0$ נותן $y=-4$: $\vec w=(2,-4,2)$.`,
      full: [
        String.raw`$\vec w\cdot\vec b=x\cdot 1+y\cdot 0+2\cdot(-1)=x-2=0\ \Rightarrow\ x=2$.`,
        String.raw`$\vec w\cdot\vec a=2x+y+0=0\ \Rightarrow\ y=-2x=-4$.`,
        String.raw`$\vec w=(2,-4,2)$. בדיקה: $(2,-4,2)\cdot(2,1,0)=4-4=0$ ו-$(2,-4,2)\cdot(1,0,-1)=2-2=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הווקטור $\vec w$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$|\vec w|=\sqrt{x^2+y^2+2^2}$, עם הערכים שמצאתם בסעיף א.`],
      check: { kind: 'numeric', answer: 4.89897949, tol: 0.01, verify: 'norm([2,-2*2,2])' },
      short: String.raw`$|\vec w|=\sqrt{4+16+4}=\sqrt{24}=2\sqrt6\approx 4.90$.`,
      full: [
        String.raw`$|\vec w|=\sqrt{2^2+(-4)^2+2^2}=\sqrt{24}$.`,
        String.raw`$|\vec w|=2\sqrt6\approx 4.90$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הווקטור $\vec v$ הוא בכיוון של $\vec w$ (באותה מגמה), ואורכו $3\sqrt6$. מצאו את רכיב ה-$y$ של $\vec v$.`,
      hints: [
        String.raw`וקטור באותו כיוון ובאותה מגמה הוא כפולה חיובית: $\vec v=t\vec w$, $t>0$.`,
        String.raw`$|\vec v|=t\cdot|\vec w|$. מצאו את $t$ מתוך האורכים.`,
      ],
      check: { kind: 'numeric', answer: -6, verify: '3*sqrt(6)/norm([2,-4,2])*(-4)' },
      short: String.raw`$t=\dfrac{3\sqrt6}{2\sqrt6}=1.5$, $\vec v=1.5\cdot(2,-4,2)=(3,-6,3)$, ורכיב ה-$y$ הוא $-6$.`,
      full: [
        String.raw`$\vec v=t\vec w$ עם $t>0$, ולכן $|\vec v|=t\cdot|\vec w|$.`,
        String.raw`$3\sqrt6=t\cdot 2\sqrt6\ \Rightarrow\ t=1.5$.`,
        String.raw`$\vec v=1.5\cdot(2,-4,2)=(3,-6,3)$.`,
        String.raw`רכיב ה-$y$ של $\vec v$ הוא $-6$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'vad-8',
  level: 2,
  topicId: T,
  subtopicIds: [SYS, DOT, LEN],
  intro: String.raw`נתונה תיבה $ABCDA'B'C'D'$ שבה $AB=4$, $AD=2$ ו-$AA'=5$. מציבים את התיבה במערכת צירים כך ש-$A$ בראשית, $B$ על החלק החיובי של ציר ה-$x$, $D$ על החלק החיובי של ציר ה-$y$ ו-$A'$ על החלק החיובי של ציר ה-$z$. הנקודה $M$ היא אמצע המקצוע $B'C'$.`,
  diagram: {
    kind: 'solid',
    shape: 'box',
    size: [4, 2, 5],
    labels: BOX_LABELS,
    highlightSegments: [['B', "D'"]],
    segmentLabels: [{ from: 'A', to: 'B', text: '4' }, { from: 'B', to: 'C', text: '2' }, { from: 'C', to: "C'", text: '5' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם שיעורי הנקודה $M$?`,
      hints: [
        String.raw`מצאו תחילה את שיעורי $B'$ ו-$C'$: שתיהן בגובה $z=5$.`,
        String.raw`שיעורי אמצע קטע הם הממוצע של שיעורי הקצוות.`,
      ],
      check: { kind: 'choice', options: [String.raw`$(4,2,2.5)$`, String.raw`$(2,2,5)$`, String.raw`$(4,1,5)$`, String.raw`$(4,1,2.5)$`], correct: 2 },
      short: String.raw`$B'(4,0,5)$, $C'(4,2,5)$, ולכן $M(4,1,5)$.`,
      full: [
        String.raw`$B(4,0,0)$, ולכן $B'(4,0,5)$. $C(4,2,0)$, ולכן $C'(4,2,5)$.`,
        String.raw`$M=\left(\dfrac{4+4}{2},\ \dfrac{0+2}{2},\ \dfrac{5+5}{2}\right)=(4,1,5)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך הקטע $AM$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$A$ בראשית, ולכן $\overrightarrow{AM}$ שווה לשיעורי $M$.`],
      check: { kind: 'numeric', answer: 6.48074070, tol: 0.01, verify: 'norm(([4,0,5]+[4,2,5])/2)' },
      short: String.raw`$\overrightarrow{AM}=(4,1,5)$, $AM=\sqrt{16+1+25}=\sqrt{42}\approx 6.48$.`,
      full: [
        String.raw`$\overrightarrow{AM}=(4,1,5)-(0,0,0)=(4,1,5)$.`,
        String.raw`$AM=\sqrt{4^2+1^2+5^2}=\sqrt{42}\approx 6.48$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הזווית בין הווקטור $\overrightarrow{AM}$ לווקטור $\overrightarrow{BD'}$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`מצאו את שיעורי $D'$ ואת רכיבי $\overrightarrow{BD'}=D'-B$.`,
        String.raw`$\cos\alpha=\dfrac{\overrightarrow{AM}\cdot\overrightarrow{BD'}}{|\overrightarrow{AM}|\cdot|\overrightarrow{BD'}|}$.`,
      ],
      check: { kind: 'numeric', answer: 75.3434684, tol: 0.02, verify: 'acos(dot([4,1,5],[0,2,5]-[4,0,0])/(norm([4,1,5])*norm([0,2,5]-[4,0,0])))*180/pi' },
      short: String.raw`$\overrightarrow{BD'}=(-4,2,5)$, $\cos\alpha=\dfrac{11}{\sqrt{42}\cdot\sqrt{45}}$, ולכן $\alpha\approx 75.34^\circ$.`,
      full: [
        String.raw`$D'(0,2,5)$, $B(4,0,0)$, ולכן $\overrightarrow{BD'}=(-4,2,5)$.`,
        String.raw`$\overrightarrow{AM}\cdot\overrightarrow{BD'}=4\cdot(-4)+1\cdot 2+5\cdot 5=-16+2+25=11$.`,
        String.raw`$|\overrightarrow{AM}|=\sqrt{42}$, $|\overrightarrow{BD'}|=\sqrt{16+4+25}=\sqrt{45}$.`,
        String.raw`$\cos\alpha=\dfrac{11}{\sqrt{42}\cdot\sqrt{45}}\approx 0.2530$, ולכן $\alpha\approx 75.34^\circ$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'vad-9',
  level: 3,
  topicId: T,
  subtopicIds: [SYS, DOT, OPS, LEN],
  intro: String.raw`$ABCD$ היא מקבילית במרחב (הקודקודים לפי הסדר). נתון: $A(1,2,3)$, $B(4,3,1)$, $D(2,0,5)$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [5, 0], C: [4.2, 2.9], D: [-0.8, 2.9] },
    polygons: [['A', 'B', 'C', 'D']],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [5, 0], C: [4.2, 2.9], D: [-0.8, 2.9] },
    polygons: [['A', 'B', 'C', 'D']],
    segments: [{ from: 'A', to: 'C', dashed: true }, { from: 'B', to: 'D', dashed: true }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהם שיעורי הקודקוד $C$?`,
      hints: [
        String.raw`במקבילית $ABCD$ מתקיים $\overrightarrow{DC}=\overrightarrow{AB}$.`,
        String.raw`$C=D+\overrightarrow{AB}$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$(3,5,-1)$`, String.raw`$(-1,-1,7)$`, String.raw`$(3,1.5,3)$`, String.raw`$(5,1,3)$`], correct: 3 },
      short: String.raw`$\overrightarrow{AB}=(3,1,-2)$, $C=D+\overrightarrow{AB}=(5,1,3)$.`,
      full: [
        String.raw`$\overrightarrow{AB}=(4-1,\ 3-2,\ 1-3)=(3,1,-2)$.`,
        String.raw`במקבילית צלעות נגדיות שוות ומקבילות: $\overrightarrow{DC}=\overrightarrow{AB}$.`,
        String.raw`$C=D+\overrightarrow{AB}=(2+3,\ 0+1,\ 5-2)=(5,1,3)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית $\sphericalangle BAD$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`זו הזווית בין $\overrightarrow{AB}$ ל-$\overrightarrow{AD}$.`,
        String.raw`שימו לב לסימן המכפלה הסקלרית: מכפלה שלילית פירושה זווית קהה.`,
      ],
      check: { kind: 'numeric', answer: 105.501360, tol: 0.02, verify: 'acos(dot([4,3,1]-[1,2,3],[2,0,5]-[1,2,3])/(norm([4,3,1]-[1,2,3])*norm([2,0,5]-[1,2,3])))*180/pi' },
      short: String.raw`$\overrightarrow{AD}=(1,-2,2)$, $\cos\sphericalangle BAD=\dfrac{-3}{\sqrt{14}\cdot 3}=-\dfrac{1}{\sqrt{14}}$, ולכן $\sphericalangle BAD\approx 105.50^\circ$.`,
      full: [
        String.raw`$\overrightarrow{AD}=(2-1,\ 0-2,\ 5-3)=(1,-2,2)$.`,
        String.raw`$\overrightarrow{AB}\cdot\overrightarrow{AD}=3\cdot 1+1\cdot(-2)+(-2)\cdot 2=3-2-4=-3$.`,
        String.raw`$|\overrightarrow{AB}|=\sqrt{9+1+4}=\sqrt{14}$, $|\overrightarrow{AD}|=\sqrt{1+4+4}=3$.`,
        String.raw`$\cos\sphericalangle BAD=\dfrac{-3}{3\sqrt{14}}=-\dfrac{1}{\sqrt{14}}$, ולכן $\sphericalangle BAD\approx 105.50^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך האלכסון הארוך של המקבילית. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`האלכסונים הם $AC$ ו-$BD$. חשבו את אורך שניהם והשוו.`,
        String.raw`$\overrightarrow{AC}=C-A$, $\overrightarrow{BD}=D-B$.`,
      ],
      check: { kind: 'numeric', answer: 5.38516481, tol: 0.01, verify: 'max(norm([2,0,5]+[4,3,1]-2*[1,2,3]), norm([2,0,5]-[4,3,1]))' },
      short: String.raw`$AC=\sqrt{17}$, $BD=\sqrt{29}$; הארוך הוא $BD=\sqrt{29}\approx 5.39$.`,
      full: [
        String.raw`$\overrightarrow{AC}=(5-1,\ 1-2,\ 3-3)=(4,-1,0)$, $AC=\sqrt{16+1}=\sqrt{17}\approx 4.12$.`,
        String.raw`$\overrightarrow{BD}=(2-4,\ 0-3,\ 5-1)=(-2,-3,4)$, $BD=\sqrt{4+9+16}=\sqrt{29}\approx 5.39$.`,
        String.raw`האלכסון הארוך הוא $BD$, ואורכו $\sqrt{29}\approx 5.39$. (מתאים לכך שהוא מול הזווית הקהה $BAD$.)`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את הזווית החדה שבין אלכסוני המקבילית (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`חשבו את הזווית בין $\overrightarrow{AC}$ ל-$\overrightarrow{BD}$.`,
        String.raw`אם התקבלה זווית קהה $\beta$, הזווית החדה בין האלכסונים היא $180^\circ-\beta$. אפשר גם לקחת ערך מוחלט של המכפלה הסקלרית.`,
      ],
      check: { kind: 'numeric', answer: 76.9860269, tol: 0.02, verify: 'acos(abs(dot([4,-1,0],[-2,-3,4]))/(norm([4,-1,0])*norm([-2,-3,4])))*180/pi' },
      short: String.raw`$\overrightarrow{AC}\cdot\overrightarrow{BD}=-5$, $\cos\beta=\dfrac{|-5|}{\sqrt{17}\cdot\sqrt{29}}$, ולכן הזווית החדה היא בערך $76.99^\circ$.`,
      full: [
        String.raw`$\overrightarrow{AC}\cdot\overrightarrow{BD}=4\cdot(-2)+(-1)\cdot(-3)+0\cdot 4=-8+3=-5$.`,
        String.raw`הזווית בין הווקטורים: $\cos\beta=\dfrac{-5}{\sqrt{17}\cdot\sqrt{29}}\approx -0.2252$, כלומר $\beta\approx 103.01^\circ$ (קהה).`,
        String.raw`הזווית החדה בין האלכסונים: $180^\circ-103.01^\circ\approx 76.99^\circ$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המקבילית. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`שטח מקבילית: מכפלת שתי צלעות סמוכות בסינוס הזווית שביניהן.`,
        String.raw`מ-$\cos\sphericalangle BAD=-\dfrac{1}{\sqrt{14}}$ מקבלים $\sin\sphericalangle BAD=\sqrt{1-\dfrac{1}{14}}$.`,
      ],
      check: { kind: 'numeric', answer: 10.8166538, tol: 0.01, verify: 'norm(cross([3,1,-2],[1,-2,2]))' },
      short: String.raw`$S=AB\cdot AD\cdot\sin\sphericalangle BAD=\sqrt{14}\cdot 3\cdot\sqrt{\dfrac{13}{14}}=3\sqrt{13}\approx 10.82$.`,
      full: [
        String.raw`$\sin^2\sphericalangle BAD=1-\dfrac{1}{14}=\dfrac{13}{14}$, והסינוס חיובי: $\sin\sphericalangle BAD=\sqrt{\dfrac{13}{14}}$.`,
        String.raw`$S=AB\cdot AD\cdot\sin\sphericalangle BAD=\sqrt{14}\cdot 3\cdot\sqrt{\dfrac{13}{14}}$.`,
        String.raw`$S=3\sqrt{13}\approx 10.82$ יחידות שטח.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'vad-10',
  level: 3,
  topicId: T,
  subtopicIds: [SYS, DOT, OPS],
  intro: String.raw`בסיס הפירמידה $SABCD$ הוא המלבן $ABCD$, שקודקודיו $A(0,0,0)$, $B(4,0,0)$, $C(4,2,0)$ ו-$D(0,2,0)$. קודקוד הפירמידה הוא $S(2,1,h)$, כאשר $h>0$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: PYR_POINTS,
    segments: [['A', 'B'], ['B', 'C'], { from: 'C', to: 'D', dashed: true }, { from: 'D', to: 'A', dashed: true }, ['S', 'A'], ['S', 'B'], ['S', 'C'], { from: 'S', to: 'D', dashed: true }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { ...PYR_POINTS, P: [5.87, 2.28] },
    segments: [['A', 'B'], ['B', 'C'], { from: 'C', to: 'D', dashed: true }, { from: 'D', to: 'A', dashed: true }, ['S', 'A'], ['S', 'B'], ['S', 'C'], { from: 'S', to: 'D', dashed: true }, { from: 'B', to: 'P', accent: true }],
    dots: ['P'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הראו ש-$\overrightarrow{SA}\cdot\overrightarrow{SB}=h^2-3$.`,
      hints: [String.raw`$\overrightarrow{SA}=A-S$ ו-$\overrightarrow{SB}=B-S$. כתבו את רכיביהם בעזרת $h$.`],
      check: { kind: 'self' },
      short: String.raw`$\overrightarrow{SA}=(-2,-1,-h)$, $\overrightarrow{SB}=(2,-1,-h)$, והמכפלה: $-4+1+h^2=h^2-3$.`,
      full: [
        String.raw`$\overrightarrow{SA}=(0-2,\ 0-1,\ 0-h)=(-2,-1,-h)$.`,
        String.raw`$\overrightarrow{SB}=(4-2,\ 0-1,\ 0-h)=(2,-1,-h)$.`,
        String.raw`$\overrightarrow{SA}\cdot\overrightarrow{SB}=(-2)\cdot 2+(-1)\cdot(-1)+(-h)\cdot(-h)=-4+1+h^2=h^2-3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון: $\cos\sphericalangle ASB=\dfrac19$. מצאו את $h$.`,
      hints: [
        String.raw`$\cos\sphericalangle ASB=\dfrac{\overrightarrow{SA}\cdot\overrightarrow{SB}}{|\overrightarrow{SA}|\cdot|\overrightarrow{SB}|}$.`,
        String.raw`$|\overrightarrow{SA}|=|\overrightarrow{SB}|=\sqrt{5+h^2}$, ולכן $\dfrac{h^2-3}{h^2+5}=\dfrac19$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: "root('(x^2-3)/(x^2+5)-1/9', 0, 10)" },
      short: String.raw`$\dfrac{h^2-3}{h^2+5}=\dfrac19\ \Rightarrow\ 8h^2=32\ \Rightarrow\ h=2$.`,
      full: [
        String.raw`$|\overrightarrow{SA}|=\sqrt{4+1+h^2}=\sqrt{5+h^2}$, וגם $|\overrightarrow{SB}|=\sqrt{5+h^2}$.`,
        String.raw`$\cos\sphericalangle ASB=\dfrac{h^2-3}{5+h^2}=\dfrac19$.`,
        String.raw`$9h^2-27=h^2+5\ \Rightarrow\ 8h^2=32\ \Rightarrow\ h^2=4$.`,
        String.raw`נתון $h>0$, ולכן $h=2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור ה-$h$ שמצאתם, חשבו את הזווית $\sphericalangle BSC$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$S(2,1,2)$. מצאו את $\overrightarrow{SB}$ ואת $\overrightarrow{SC}$.`,
        String.raw`$\cos\sphericalangle BSC=\dfrac{\overrightarrow{SB}\cdot\overrightarrow{SC}}{|\overrightarrow{SB}|\cdot|\overrightarrow{SC}|}$.`,
      ],
      check: { kind: 'numeric', answer: 38.9424413, tol: 0.02, verify: 'acos(dot([4,0,0]-[2,1,2],[4,2,0]-[2,1,2])/(norm([4,0,0]-[2,1,2])*norm([4,2,0]-[2,1,2])))*180/pi' },
      short: String.raw`$\overrightarrow{SB}=(2,-1,-2)$, $\overrightarrow{SC}=(2,1,-2)$, $\cos\sphericalangle BSC=\dfrac{7}{3\cdot 3}=\dfrac79$, ולכן $\sphericalangle BSC\approx 38.94^\circ$.`,
      full: [
        String.raw`$\overrightarrow{SB}=(2,-1,-2)$, $\overrightarrow{SC}=(4-2,\ 2-1,\ 0-2)=(2,1,-2)$.`,
        String.raw`$\overrightarrow{SB}\cdot\overrightarrow{SC}=4-1+4=7$.`,
        String.raw`$|\overrightarrow{SB}|=|\overrightarrow{SC}|=\sqrt{4+1+4}=3$.`,
        String.raw`$\cos\sphericalangle BSC=\dfrac79$, ולכן $\sphericalangle BSC\approx 38.94^\circ$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הנקודה $P$ נמצאת על המקצוע $SC$ כך ש-$BP\perp SC$. מצאו את היחס $\dfrac{SP}{SC}$.`,
      hints: [
        String.raw`סמנו $\overrightarrow{SP}=t\cdot\overrightarrow{SC}$. אז $t=\dfrac{SP}{SC}$.`,
        String.raw`$\overrightarrow{BP}=\overrightarrow{BS}+\overrightarrow{SP}=\overrightarrow{BS}+t\cdot\overrightarrow{SC}$.`,
        String.raw`דרשו $\overrightarrow{BP}\cdot\overrightarrow{SC}=0$ ופתרו עבור $t$.`,
      ],
      check: { kind: 'numeric', answer: 0.777777778, verify: '-dot([2,1,2]-[4,0,0],[4,2,0]-[2,1,2])/dot([4,2,0]-[2,1,2],[4,2,0]-[2,1,2])' },
      short: String.raw`$(\overrightarrow{BS}+t\overrightarrow{SC})\cdot\overrightarrow{SC}=-7+9t=0$, ולכן $\dfrac{SP}{SC}=t=\dfrac79$.`,
      full: [
        String.raw`$P$ על $SC$: $\overrightarrow{SP}=t\cdot\overrightarrow{SC}$, $0\le t\le 1$, ו-$t=\dfrac{SP}{SC}$.`,
        String.raw`$\overrightarrow{BP}=\overrightarrow{BS}+t\cdot\overrightarrow{SC}$, כאשר $\overrightarrow{BS}=(-2,1,2)$ ו-$\overrightarrow{SC}=(2,1,-2)$.`,
        String.raw`$\overrightarrow{BP}\cdot\overrightarrow{SC}=\overrightarrow{BS}\cdot\overrightarrow{SC}+t\,|\overrightarrow{SC}|^2=(-4+1-4)+9t=-7+9t$.`,
        String.raw`$-7+9t=0\ \Rightarrow\ t=\dfrac79$. הערך בין $0$ ל-$1$, ולכן $P$ אכן על המקצוע, ו-$\dfrac{SP}{SC}=\dfrac79$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'vad-11',
  level: 3,
  topicId: T,
  subtopicIds: [DOT, OPS],
  intro: String.raw`נתונים שני וקטורים $\vec u$ ו-$\vec v$ במרחב. נתון: $|\vec u|=2$, $|\vec v|=3$, והווקטור $\vec u+2\vec v$ מאונך לווקטור $3\vec u-\vec v$ (ראו שרטוט סכמטי).`,
  diagram: twoVectors('v', 'u'),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\vec u\cdot\vec v$.`,
      hints: [
        String.raw`תנאי הניצבות: $(\vec u+2\vec v)\cdot(3\vec u-\vec v)=0$.`,
        String.raw`פתחו סוגריים: $3|\vec u|^2-\vec u\cdot\vec v+6\,\vec u\cdot\vec v-2|\vec v|^2=0$.`,
      ],
      check: { kind: 'numeric', answer: 1.2, verify: '(2*3^2-3*2^2)/5' },
      short: String.raw`$3\cdot 4+5\,\vec u\cdot\vec v-2\cdot 9=0$, ולכן $\vec u\cdot\vec v=\dfrac65=1.2$.`,
      full: [
        String.raw`$(\vec u+2\vec v)\cdot(3\vec u-\vec v)=3\,\vec u\cdot\vec u-\vec u\cdot\vec v+6\,\vec v\cdot\vec u-2\,\vec v\cdot\vec v$.`,
        String.raw`$=3|\vec u|^2+5\,\vec u\cdot\vec v-2|\vec v|^2=12+5\,\vec u\cdot\vec v-18$.`,
        String.raw`$5\,\vec u\cdot\vec v-6=0\ \Rightarrow\ \vec u\cdot\vec v=\dfrac65=1.2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית בין $\vec u$ ל-$\vec v$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$\cos\alpha=\dfrac{\vec u\cdot\vec v}{|\vec u|\cdot|\vec v|}$.`],
      check: { kind: 'numeric', answer: 78.4630410, tol: 0.02, verify: 'acos(((2*3^2-3*2^2)/5)/(2*3))*180/pi' },
      short: String.raw`$\cos\alpha=\dfrac{1.2}{2\cdot 3}=0.2$, ולכן $\alpha\approx 78.46^\circ$.`,
      full: [
        String.raw`$\cos\alpha=\dfrac{\vec u\cdot\vec v}{|\vec u|\cdot|\vec v|}=\dfrac{1.2}{6}=0.2$.`,
        String.raw`$\alpha\approx 78.46^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $|\vec u-\vec v|$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$|\vec u-\vec v|^2=(\vec u-\vec v)\cdot(\vec u-\vec v)$.`,
        String.raw`$|\vec u-\vec v|^2=|\vec u|^2-2\,\vec u\cdot\vec v+|\vec v|^2$.`,
      ],
      check: { kind: 'numeric', answer: 3.25576412, tol: 0.01, verify: 'sqrt(2^2-2*(2*3^2-3*2^2)/5+3^2)' },
      short: String.raw`$|\vec u-\vec v|^2=4-2.4+9=10.6$, ולכן $|\vec u-\vec v|=\sqrt{10.6}\approx 3.26$.`,
      full: [
        String.raw`$|\vec u-\vec v|^2=|\vec u|^2-2\,\vec u\cdot\vec v+|\vec v|^2$.`,
        String.raw`$=4-2\cdot 1.2+9=10.6$.`,
        String.raw`$|\vec u-\vec v|=\sqrt{10.6}\approx 3.26$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את ערך הפרמטר $t$ שעבורו האורך $|\vec u+t\vec v|$ הוא הקטן ביותר.`,
      hints: [
        String.raw`נוח יותר למזער את ריבוע האורך: $|\vec u+t\vec v|^2$.`,
        String.raw`$|\vec u+t\vec v|^2=|\vec u|^2+2t\,\vec u\cdot\vec v+t^2|\vec v|^2$ היא פונקציה ריבועית של $t$.`,
        String.raw`מינימום של פרבולה "מחייכת" $at^2+bt+c$ מתקבל ב-$t=-\dfrac{b}{2a}$ (או על ידי גזירה והשוואה ל-$0$).`,
      ],
      check: { kind: 'numeric', answer: -0.133333333, verify: "root('18*x+2*(2*3^2-3*2^2)/5', -5, 5)" },
      short: String.raw`$|\vec u+t\vec v|^2=9t^2+2.4t+4$, והמינימום ב-$t=-\dfrac{2.4}{18}=-\dfrac{2}{15}$.`,
      full: [
        String.raw`$f(t)=|\vec u+t\vec v|^2=|\vec u|^2+2t\,\vec u\cdot\vec v+t^2|\vec v|^2=9t^2+2.4t+4$.`,
        String.raw`האורך אי-שלילי, ולכן הוא מינימלי בדיוק כאשר ריבועו מינימלי.`,
        String.raw`$f'(t)=18t+2.4=0\ \Rightarrow\ t=-\dfrac{2.4}{18}=-\dfrac{2}{15}$.`,
        String.raw`המקדם של $t^2$ חיובי, ולכן זו נקודת מינימום: $t=-\dfrac{2}{15}\approx -0.133$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הראו שעבור ה-$t$ שמצאתם בסעיף ד, הווקטור $\vec u+t\vec v$ מאונך לווקטור $\vec v$.`,
      hints: [String.raw`חשבו את $(\vec u+t\vec v)\cdot\vec v=\vec u\cdot\vec v+t|\vec v|^2$ והציבו.`],
      check: { kind: 'self' },
      short: String.raw`$(\vec u+t\vec v)\cdot\vec v=1.2+\left(-\dfrac{2}{15}\right)\cdot 9=1.2-1.2=0$.`,
      full: [
        String.raw`$(\vec u+t\vec v)\cdot\vec v=\vec u\cdot\vec v+t\,|\vec v|^2=1.2+9t$.`,
        String.raw`מציבים $t=-\dfrac{2}{15}$: $1.2-\dfrac{18}{15}=1.2-1.2=0$.`,
        String.raw`המכפלה הסקלרית שווה ל-$0$, ולכן $\vec u+t\vec v\perp\vec v$. (זה מתאים לכך שהקטע הקצר ביותר אל ישר הוא האנך.)`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'vad-12',
  level: 3,
  topicId: T,
  subtopicIds: [SYS, DOT, LEN, OPS],
  intro: String.raw`במערכת צירים במרחב, שראשיתה $O$, נתונות הנקודות $A(4,0,0)$, $B(0,4,0)$ ו-$C(0,0,c)$, כאשר $c>0$ (ראו שרטוט סכמטי).`,
  diagram: {
    kind: 'geo',
    points: AXES_POINTS,
    segments: [{ from: 'O', to: 'X', dashed: true }, { from: 'O', to: 'Y', dashed: true }, { from: 'O', to: 'Z', dashed: true }],
    polygons: [['A', 'B', 'C']],
    hideNames: ['X', 'Y', 'Z'],
    labels: [{ at: 'X', text: 'x', dx: -10, dy: 4 }, { at: 'Y', text: 'y', dx: 10, dy: 4 }, { at: 'Z', text: 'z', dx: 10, dy: -4 }],
  },
  solutionDiagram: {
    kind: 'geo',
    points: { ...AXES_POINTS, M: [1.1, -0.9], G: [0.55, 1.25] },
    segments: [{ from: 'O', to: 'X', dashed: true }, { from: 'O', to: 'Y', dashed: true }, { from: 'O', to: 'Z', dashed: true }, { from: 'C', to: 'M', accent: true }, { from: 'O', to: 'G', accent: true }],
    polygons: [['A', 'B', 'C']],
    hideNames: ['X', 'Y', 'Z'],
    dots: ['M', 'G'],
    labels: [{ at: 'X', text: 'x', dx: -10, dy: 4 }, { at: 'Y', text: 'y', dx: 10, dy: 4 }, { at: 'Z', text: 'z', dx: 10, dy: -4 }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הראו שהמשולש $ABC$ שווה-שוקיים לכל $c>0$.`,
      hints: [String.raw`בטאו את האורכים $CA$ ו-$CB$ בעזרת $c$.`],
      check: { kind: 'self' },
      short: String.raw`$CA=CB=\sqrt{16+c^2}$ לכל $c$, ולכן המשולש שווה-שוקיים.`,
      full: [
        String.raw`$\overrightarrow{CA}=(4,0,-c)$, ולכן $CA=\sqrt{16+c^2}$.`,
        String.raw`$\overrightarrow{CB}=(0,4,-c)$, ולכן $CB=\sqrt{16+c^2}$.`,
        String.raw`$CA=CB$ לכל $c>0$, ולכן המשולש $ABC$ שווה-שוקיים (בסיסו $AB$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון: $\cos\sphericalangle ACB=\dfrac{9}{25}$. מצאו את $c$.`,
      hints: [
        String.raw`$\cos\sphericalangle ACB=\dfrac{\overrightarrow{CA}\cdot\overrightarrow{CB}}{|\overrightarrow{CA}|\cdot|\overrightarrow{CB}|}$.`,
        String.raw`$\overrightarrow{CA}\cdot\overrightarrow{CB}=c^2$, ולכן $\dfrac{c^2}{16+c^2}=\dfrac{9}{25}$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: "root('x^2/(16+x^2)-9/25', 0, 20)" },
      short: String.raw`$\dfrac{c^2}{16+c^2}=\dfrac{9}{25}\ \Rightarrow\ 16c^2=144\ \Rightarrow\ c=3$.`,
      full: [
        String.raw`$\overrightarrow{CA}\cdot\overrightarrow{CB}=4\cdot 0+0\cdot 4+(-c)\cdot(-c)=c^2$.`,
        String.raw`$\cos\sphericalangle ACB=\dfrac{c^2}{\sqrt{16+c^2}\cdot\sqrt{16+c^2}}=\dfrac{c^2}{16+c^2}=\dfrac{9}{25}$.`,
        String.raw`$25c^2=144+9c^2\ \Rightarrow\ 16c^2=144\ \Rightarrow\ c^2=9$.`,
        String.raw`נתון $c>0$, ולכן $c=3$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הנקודה $M$ היא אמצע הצלע $AB$. הראו ש-$CM\perp AB$, וחשבו את שטח המשולש $ABC$ (עבור ה-$c$ שמצאתם). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$M(2,2,0)$. בדקו ש-$\overrightarrow{CM}\cdot\overrightarrow{AB}=0$.`,
        String.raw`$CM$ הוא גובה לצלע $AB$, ולכן $S=\tfrac12\cdot AB\cdot CM$.`,
      ],
      check: { kind: 'numeric', answer: 11.6619038, tol: 0.01, verify: 'norm(cross([4,0,-3],[0,4,-3]))/2' },
      short: String.raw`$\overrightarrow{CM}\cdot\overrightarrow{AB}=-8+8+0=0$; $S=\tfrac12\cdot 4\sqrt2\cdot\sqrt{17}=2\sqrt{34}\approx 11.66$.`,
      full: [
        String.raw`$M=\left(\dfrac{4+0}{2},\dfrac{0+4}{2},0\right)=(2,2,0)$, ולכן $\overrightarrow{CM}=(2,2,-3)$.`,
        String.raw`$\overrightarrow{AB}=(-4,4,0)$, ו-$\overrightarrow{CM}\cdot\overrightarrow{AB}=-8+8+0=0$. לכן $CM\perp AB$.`,
        String.raw`$AB=\sqrt{16+16}=4\sqrt2$, $CM=\sqrt{4+4+9}=\sqrt{17}$.`,
        String.raw`$S=\tfrac12\cdot AB\cdot CM=\tfrac12\cdot 4\sqrt2\cdot\sqrt{17}=2\sqrt{34}\approx 11.66$ יחידות שטח.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הנקודה $G$ היא אמצע הקטע $CM$. חשבו את הזווית $\sphericalangle OGC$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`מצאו את שיעורי $G$ כאמצע של $C(0,0,3)$ ו-$M(2,2,0)$.`,
        String.raw`קודקוד הזווית הוא $G$, ולכן זו הזווית בין $\overrightarrow{GO}$ ל-$\overrightarrow{GC}$.`,
      ],
      check: { kind: 'numeric', answer: 93.3722867, tol: 0.02, verify: 'acos(dot(-([0,0,3]+[2,2,0])/2,[0,0,3]-([0,0,3]+[2,2,0])/2)/(norm(([0,0,3]+[2,2,0])/2)*norm([0,0,3]-([0,0,3]+[2,2,0])/2)))*180/pi' },
      short: String.raw`$G(1,1,1.5)$, $\overrightarrow{GO}=(-1,-1,-1.5)$, $\overrightarrow{GC}=(-1,-1,1.5)$, $\cos\sphericalangle OGC=\dfrac{-0.25}{4.25}=-\dfrac{1}{17}$, ולכן $\sphericalangle OGC\approx 93.37^\circ$.`,
      full: [
        String.raw`$G=\left(\dfrac{0+2}{2},\dfrac{0+2}{2},\dfrac{3+0}{2}\right)=(1,1,1.5)$.`,
        String.raw`$\overrightarrow{GO}=(-1,-1,-1.5)$, $\overrightarrow{GC}=(0-1,\ 0-1,\ 3-1.5)=(-1,-1,1.5)$.`,
        String.raw`$\overrightarrow{GO}\cdot\overrightarrow{GC}=1+1-2.25=-0.25$.`,
        String.raw`$|\overrightarrow{GO}|=|\overrightarrow{GC}|=\sqrt{1+1+2.25}=\sqrt{4.25}$.`,
        String.raw`$\cos\sphericalangle OGC=\dfrac{-0.25}{4.25}=-\dfrac{1}{17}$, ולכן $\sphericalangle OGC\approx 93.37^\circ$.`,
      ],
    },
  ],
};

export const vecAlgebraicDot: ExerciseSet = {
  id: 'vec-algebraic-dot',
  questionnaire: '35582',
  title: 'הצגה אלגברית ומכפלה סקלרית',
  topicIds: ['vectors'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
