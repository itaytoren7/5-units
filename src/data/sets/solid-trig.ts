import type { Exercise, ExerciseSet, GeoDiagram, Pt } from './types';

/**
 * סט: טריגונומטריה במרחב (שאלון 35582) – תיבה, מנסרה ופירמידה.
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * השרטוטים מסוג geo הם היטל מקביל של הגוף (קו מקווקו = מקצוע נסתר או קו עזר).
 */

const T = 'solid-trigonometry';
const BODY = 'solid-bodies';
const PERP = 'solid-perpendicularity';
const TRI = 'solid-triangle-solving';

type P3 = [number, number, number];
type GeoRest = Omit<GeoDiagram, 'kind' | 'points'>;

const RAD = Math.PI / 180;
const r3 = (value: number) => Number(value.toFixed(3));
/** Oblique projection, the same one the `solid` diagrams use. */
const project = (p: P3): Pt => [r3(p[0] + 0.45 * p[1]), r3(p[2] + 0.3 * p[1])];
/** A geo diagram from points in space. */
function space(points: Record<string, P3>, rest: GeoRest): GeoDiagram {
  const flat: Record<string, Pt> = {};
  for (const name of Object.keys(points)) flat[name] = project(points[name]);
  return { kind: 'geo', points: flat, ...rest };
}
const mid = (p: P3, q: P3): P3 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
const polar = (radius: number, deg: number, z = 0): P3 => [radius * Math.cos(deg * RAD), radius * Math.sin(deg * RAD), z];

const BOX_LABELS = ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"];

/** A right pyramid on the square ABCD (side a, height h), with the centre O of the base. */
function squarePyramid(a: number, h: number): Record<string, P3> {
  return { A: [0, 0, 0], B: [a, 0, 0], C: [a, a, 0], D: [0, a, 0], S: [a / 2, a / 2, h], O: [a / 2, a / 2, 0] };
}
/** Edges of that pyramid; the edges through D are hidden. */
const PYRAMID_EDGES: NonNullable<GeoDiagram['segments']> = [
  ['B', 'C'],
  ['S', 'A'],
  ['S', 'B'],
  { from: 'C', to: 'D', dashed: true },
  { from: 'D', to: 'A', dashed: true },
  { from: 'S', to: 'D', dashed: true },
];

/* ---------- 1 ---------- */

const e1: Exercise = {
  id: 'sot-1',
  level: 1,
  topicId: T,
  subtopicIds: [PERP, BODY],
  intro: String.raw`בתיבה $ABCDA'B'C'D'$ נתון: $AB=8$, $BC=6$, $AA'=5$ (ראו שרטוט; מודגש האלכסון $AC'$ של התיבה).`,
  diagram: {
    kind: 'solid',
    shape: 'box',
    size: [8, 6, 5],
    labels: BOX_LABELS,
    highlightSegments: [['A', "C'"]],
    segmentLabels: [{ from: 'A', to: 'B', text: '8' }, { from: 'B', to: 'C', text: '6' }, { from: 'B', to: "B'", text: '5' }],
  },
  solutionDiagram: {
    kind: 'solid',
    shape: 'box',
    size: [8, 6, 5],
    labels: BOX_LABELS,
    highlightSegments: [['A', "C'"], ['A', 'C'], ['C', "C'"]],
    highlightAngles: [{ at: 'A', from: 'C', to: "C'", label: '26.57°' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית שבין האלכסון $AC'$ לבין מישור הבסיס $ABCD$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`זווית בין ישר למישור היא הזווית שבין הישר לבין ההיטל שלו על המישור. מהו ההיטל של $AC'$ על הבסיס?`,
        String.raw`$C'C$ מאונך לבסיס, ולכן ההיטל הוא $AC$ והזווית המבוקשת היא $\angle C'AC$ במשולש ישר-הזווית $ACC'$.`,
        String.raw`חשבו את $AC$ לפי משפט פיתגורס במלבן $ABCD$, ואז השתמשו ב-$\tan$.`,
      ],
      check: { kind: 'numeric', answer: 26.5650511771, tol: 0.05, verify: 'atan(5/sqrt(8^2+6^2))*180/pi' },
      short: String.raw`ההיטל של $AC'$ על הבסיס הוא $AC=10$, ולכן $\tan\angle C'AC=\dfrac{5}{10}$ ו-$\angle C'AC\approx 26.57^\circ$.`,
      full: [
        String.raw`המקצוע $CC'$ מאונך למישור הבסיס, ולכן ההיטל של $AC'$ על הבסיס הוא $AC$. הזווית המבוקשת היא $\angle C'AC$.`,
        String.raw`במלבן $ABCD$: $AC=\sqrt{8^2+6^2}=10$.`,
        String.raw`במשולש $ACC'$ ($\angle C=90^\circ$): $\tan\angle C'AC=\dfrac{CC'}{AC}=\dfrac{5}{10}=0.5$.`,
        String.raw`$\angle C'AC=\tan^{-1}(0.5)\approx 26.57^\circ$.`,
      ],
    },
  ],
};

/* ---------- 2 ---------- */

const P2 = squarePyramid(10, 12);

const e2: Exercise = {
  id: 'sot-2',
  level: 1,
  topicId: T,
  subtopicIds: [PERP, BODY],
  intro: String.raw`$SABCD$ היא פירמידה ישרה שבסיסה הריבוע $ABCD$. אורך צלע הבסיס הוא $10$, וגובה הפירמידה הוא $SO=12$ ($O$ מרכז הבסיס; ראו שרטוט).`,
  diagram: space(P2, {
    segments: [{ from: 'A', to: 'B', label: '10' }, ...PYRAMID_EDGES, ['S', 'C'], { from: 'S', to: 'O', dashed: true, label: '12' }],
    dots: ['O'],
  }),
  solutionDiagram: space(
    { ...P2, M: mid(P2.B, P2.C) },
    {
      segments: [['A', 'B'], ...PYRAMID_EDGES, ['S', 'C'], { from: 'S', to: 'O', dashed: true }, { from: 'S', to: 'M', accent: true }, { from: 'O', to: 'M', accent: true }],
      angles: [{ at: 'M', from: 'O', to: 'S', label: '67.38°' }, { at: 'O', from: 'M', to: 'S', right: true }],
      dots: ['O', 'M'],
    },
  ),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הזווית שבין הפאה הצדדית $SBC$ לבין מישור הבסיס (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`זווית בין שני מישורים נמדדת בין שני ישרים, אחד בכל מישור, שמאונכים לישר החיתוך באותה נקודה. ישר החיתוך כאן הוא $BC$.`,
        String.raw`סמנו ב-$M$ את אמצע $BC$. $SM\perp BC$ (תיכון לבסיס במשולש שווה-שוקיים) ו-$OM\perp BC$. הזווית היא $\angle SMO$.`,
        String.raw`במשולש ישר-הזווית $SOM$: $OM$ הוא חצי מצלע הבסיס.`,
      ],
      check: { kind: 'numeric', answer: 67.380135052, tol: 0.05, verify: 'atan(12/(10/2))*180/pi' },
      short: String.raw`$M$ אמצע $BC$: הזווית היא $\angle SMO$, $\tan\angle SMO=\dfrac{12}{5}$, ולכן $\angle SMO\approx 67.38^\circ$.`,
      full: [
        String.raw`נסמן ב-$M$ את אמצע $BC$. במשולש שווה-השוקיים $SBC$ התיכון $SM$ הוא גם גובה: $SM\perp BC$.`,
        String.raw`$OM$ מקביל ל-$AB$ ולכן $OM\perp BC$, ו-$OM=\dfrac{10}{2}=5$.`,
        String.raw`שני הישרים מאונכים לישר החיתוך $BC$ בנקודה $M$, ולכן הזווית בין המישורים היא $\angle SMO$.`,
        String.raw`במשולש $SOM$ ($\angle O=90^\circ$): $\tan\angle SMO=\dfrac{SO}{OM}=\dfrac{12}{5}=2.4$, ולכן $\angle SMO\approx 67.38^\circ$.`,
      ],
    },
  ],
};

/* ---------- 3 ---------- */

const P3A: Record<string, P3> = { A: [0, 0, 0], B: [7, 0, 0], C: polar(9, 50), H: [4, 2.6, 0], S: [4, 2.6, 8], T: [4.5, 0, -1.6] };

const e3: Exercise = {
  id: 'sot-3',
  level: 1,
  topicId: T,
  subtopicIds: [BODY, TRI],
  intro: String.raw`בסיס הפירמידה $SABC$ הוא המשולש $ABC$, שבו $AB=7$, $AC=9$ ו-$\angle BAC=50^\circ$. גובה הפירמידה הוא $SH=8$ (ראו שרטוט).`,
  diagram: space(P3A, {
    segments: [
      { from: 'A', to: 'B', label: '7' },
      ['B', 'C'],
      { from: 'A', to: 'C', dashed: true },
      ['S', 'A'],
      ['S', 'B'],
      ['S', 'C'],
      { from: 'S', to: 'H', dashed: true, label: '8' },
    ],
    dots: ['H'],
    hideNames: ['T'],
    labels: [{ at: 'T', text: 'AC=9,  ∠BAC=50°' }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את נפח הפירמידה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`נפח פירמידה: $V=\dfrac13\cdot S_{\text{base}}\cdot h$.`,
        String.raw`שטח הבסיס מחושב משתי צלעות והזווית שביניהן: $S=\dfrac12\cdot AB\cdot AC\cdot\sin\angle BAC$.`,
      ],
      check: { kind: 'numeric', answer: 64.347733222, tol: 0.05, verify: '(1/3)*(1/2)*7*9*sin(50*pi/180)*8' },
      short: String.raw`$S_{ABC}=\dfrac12\cdot 7\cdot 9\cdot\sin 50^\circ\approx 24.13$, ולכן $V=\dfrac13\cdot 24.13\cdot 8\approx 64.35$.`,
      full: [
        String.raw`שטח הבסיס: $S_{ABC}=\dfrac12\cdot AB\cdot AC\cdot\sin\angle BAC=\dfrac12\cdot 7\cdot 9\cdot\sin 50^\circ\approx 24.130$.`,
        String.raw`נפח הפירמידה: $V=\dfrac13\cdot S_{ABC}\cdot SH=\dfrac13\cdot 24.130\cdot 8$.`,
        String.raw`$V=84\sin 50^\circ\approx 64.35$.`,
      ],
    },
  ],
};

/* ---------- 4 ---------- */

const R4 = 6 / Math.sqrt(3);
const P4: Record<string, P3> = {
  A: polar(R4, 174),
  B: polar(R4, -66),
  C: polar(R4, 54),
  "A'": polar(R4, 174, 10),
  "B'": polar(R4, -66, 10),
  "C'": polar(R4, 54, 10),
};

const e4: Exercise = {
  id: 'sot-4',
  level: 1,
  topicId: T,
  subtopicIds: [BODY, TRI],
  intro: String.raw`$ABCA'B'C'$ היא מנסרה משולשת ישרה שבסיסה משולש שווה-צלעות. אורך צלע הבסיס הוא $6$, וגובה המנסרה הוא $10$ (ראו שרטוט).`,
  diagram: space(P4, {
    segments: [
      { from: 'A', to: 'B', label: '6' },
      ['B', 'C'],
      { from: 'A', to: 'C', dashed: true },
      ["A'", "B'"],
      ["B'", "C'"],
      ["A'", "C'"],
      ['A', "A'"],
      ['B', "B'"],
      { from: 'C', to: "C'", label: '10' },
    ],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את שטח הפנים הכולל של המנסרה (שטח המעטפת ועוד שטחי שני הבסיסים). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`המעטפת מורכבת משלושה מלבנים חופפים, וכל בסיס הוא משולש שווה-צלעות.`,
        String.raw`שטח משולש שווה-צלעות שצלעו $6$: $\dfrac12\cdot 6\cdot 6\cdot\sin 60^\circ$. שטח כל מלבן: $6\cdot 10$.`,
      ],
      check: { kind: 'numeric', answer: 211.176914536, tol: 0.05, verify: '2*(1/2)*6*6*sin(60*pi/180)+3*6*10' },
      short: String.raw`מעטפת: $3\cdot 6\cdot 10=180$; שני בסיסים: $2\cdot 9\sqrt3=18\sqrt3$; סך הכול $180+18\sqrt3\approx 211.18$.`,
      full: [
        String.raw`שטח בסיס אחד: $\dfrac12\cdot 6\cdot 6\cdot\sin 60^\circ=9\sqrt3\approx 15.588$.`,
        String.raw`שטח המעטפת: שלושה מלבנים שממדיהם $6\times 10$, כלומר $3\cdot 60=180$.`,
        String.raw`שטח הפנים: $180+2\cdot 9\sqrt3=180+18\sqrt3\approx 211.18$.`,
      ],
    },
  ],
};

/* ---------- 5 ---------- */

const H5 = 13 * Math.tan(35 * RAD);

const e5: Exercise = {
  id: 'sot-5',
  level: 2,
  topicId: T,
  subtopicIds: [PERP, BODY],
  intro: String.raw`בתיבה $ABCDA'B'C'D'$ נתון: $AB=12$, $BC=5$. האלכסון $BD'$ של התיבה יוצר זווית של $35^\circ$ עם מישור הבסיס $ABCD$ (ראו שרטוט).`,
  diagram: {
    kind: 'solid',
    shape: 'box',
    size: [12, 5, r3(H5)],
    labels: BOX_LABELS,
    highlightSegments: [['B', "D'"], ['B', 'D']],
    highlightAngles: [{ at: 'B', from: 'D', to: "D'", label: '35°' }],
    segmentLabels: [{ from: 'A', to: 'B', text: '12' }, { from: 'B', to: 'C', text: '5' }],
  },
  solutionDiagram: {
    kind: 'solid',
    shape: 'box',
    size: [12, 5, r3(H5)],
    labels: BOX_LABELS,
    highlightSegments: [['B', "D'"], ['B', "C'"], ["C'", "D'"]],
    highlightAngles: [{ at: 'B', from: "C'", to: "D'", label: '49.13°' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גובה התיבה $DD'$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`ההיטל של $BD'$ על הבסיס הוא $BD$, ולכן הזווית הנתונה היא $\angle D'BD$.`,
        String.raw`חשבו את $BD$ במלבן $ABCD$, ואז $DD'=BD\cdot\tan 35^\circ$.`,
      ],
      check: { kind: 'numeric', answer: 9.10269799673, tol: 0.01, verify: 'sqrt(12^2+5^2)*tan(35*pi/180)' },
      short: String.raw`$BD=13$, ולכן $DD'=13\tan 35^\circ\approx 9.10$.`,
      full: [
        String.raw`$DD'$ מאונך לבסיס, ולכן ההיטל של $BD'$ על הבסיס הוא $BD$ ו-$\angle D'BD=35^\circ$.`,
        String.raw`במלבן $ABCD$: $BD=\sqrt{12^2+5^2}=13$.`,
        String.raw`במשולש $BDD'$ ($\angle D=90^\circ$): $DD'=BD\cdot\tan 35^\circ=13\tan 35^\circ\approx 9.10$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית שבין האלכסון $BD'$ לבין מישור הפאה $BCC'B'$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`איזה מקצוע של התיבה יוצא מ-$D'$ ומאונך לפאה $BCC'B'$?`,
        String.raw`$D'C'$ מאונך לפאה $BCC'B'$, ולכן ההיטל של $BD'$ על הפאה הוא $BC'$, והזווית היא $\angle D'BC'$.`,
        String.raw`במשולש $BC'D'$ ($\angle C'=90^\circ$): $\sin\angle D'BC'=\dfrac{D'C'}{BD'}$. את $BD'$ מוצאים מהמשולש $BDD'$.`,
      ],
      check: { kind: 'numeric', answer: 49.125110912, tol: 0.05, verify: 'asin(12/(sqrt(12^2+5^2)/cos(35*pi/180)))*180/pi' },
      short: String.raw`$BD'=\dfrac{13}{\cos 35^\circ}\approx 15.87$, $\sin\angle D'BC'=\dfrac{12}{15.87}$, ולכן $\angle D'BC'\approx 49.13^\circ$.`,
      full: [
        String.raw`$D'C'$ מאונך לפאה $BCC'B'$ (מקצוע של תיבה), ולכן ההיטל של $BD'$ על הפאה הוא $BC'$. הזווית המבוקשת: $\angle D'BC'$.`,
        String.raw`במשולש $BDD'$: $BD'=\dfrac{BD}{\cos 35^\circ}=\dfrac{13}{\cos 35^\circ}\approx 15.870$.`,
        String.raw`במשולש $BC'D'$ ($\angle C'=90^\circ$), $D'C'=AB=12$: $\sin\angle D'BC'=\dfrac{12}{15.870}\approx 0.7561$.`,
        String.raw`$\angle D'BC'\approx 49.13^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את נפח התיבה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`נפח תיבה הוא מכפלת שלושת ממדיה. השתמשו בגובה שמצאתם בסעיף א (בלי לעגל בדרך).`],
      check: { kind: 'numeric', answer: 546.161879804, tol: 0.5, verify: '12*5*sqrt(12^2+5^2)*tan(35*pi/180)' },
      short: String.raw`$V=12\cdot 5\cdot 13\tan 35^\circ=780\tan 35^\circ\approx 546.16$.`,
      full: [
        String.raw`$V=AB\cdot BC\cdot DD'=12\cdot 5\cdot 13\tan 35^\circ$.`,
        String.raw`$V=780\tan 35^\circ\approx 546.16$.`,
      ],
    },
  ],
};

/* ---------- 6 ---------- */

const P6 = squarePyramid(10, Math.sqrt(119));

const e6: Exercise = {
  id: 'sot-6',
  level: 2,
  topicId: T,
  subtopicIds: [PERP, BODY, TRI],
  intro: String.raw`$SABCD$ היא פירמידה ישרה שבסיסה הריבוע $ABCD$. אורך צלע הבסיס הוא $10$, ואורך כל מקצוע צדדי הוא $13$ (ראו שרטוט).`,
  diagram: space(
    { A: P6.A, B: P6.B, C: P6.C, D: P6.D, S: P6.S },
    { segments: [{ from: 'A', to: 'B', label: '10' }, ...PYRAMID_EDGES, { from: 'S', to: 'C', label: '13' }] },
  ),
  solutionDiagram: space(P6, {
    segments: [['A', 'B'], ...PYRAMID_EDGES, { from: 'S', to: 'C', accent: true }, { from: 'S', to: 'O', dashed: true }, { from: 'A', to: 'C', dashed: true }],
    angles: [{ at: 'C', from: 'O', to: 'S', label: '57.05°' }, { at: 'S', from: 'B', to: 'C', label: '45.24°' }],
    dots: ['O'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גובה הפירמידה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הגובה יורד מ-$S$ אל מרכז הריבוע $O$. באיזה משולש ישר-זווית נמצאים הגובה והמקצוע הצדדי?`,
        String.raw`במשולש $SOC$: $OC$ הוא חצי מאלכסון הריבוע, כלומר $OC=\dfrac{10\sqrt2}{2}=5\sqrt2$.`,
      ],
      check: { kind: 'numeric', answer: 10.9087121146, tol: 0.01, verify: 'sqrt(13^2-(10*sqrt(2)/2)^2)' },
      short: String.raw`$OC=5\sqrt2$, ולכן $SO=\sqrt{13^2-50}=\sqrt{119}\approx 10.91$.`,
      full: [
        String.raw`בפירמידה ישרה הגובה יורד אל מרכז הבסיס $O$ (מפגש האלכסונים).`,
        String.raw`אלכסון הריבוע: $AC=10\sqrt2$, ולכן $OC=5\sqrt2$.`,
        String.raw`במשולש $SOC$ ($\angle O=90^\circ$): $SO=\sqrt{SC^2-OC^2}=\sqrt{169-50}=\sqrt{119}\approx 10.91$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית שבין מקצוע צדדי לבין מישור הבסיס (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`ההיטל של $SC$ על הבסיס הוא $OC$.`,
        String.raw`הזווית היא $\angle SCO$, ו-$\cos\angle SCO=\dfrac{OC}{SC}$.`,
      ],
      check: { kind: 'numeric', answer: 57.0485426721, tol: 0.05, verify: 'acos((10*sqrt(2)/2)/13)*180/pi' },
      short: String.raw`$\cos\angle SCO=\dfrac{5\sqrt2}{13}$, ולכן $\angle SCO\approx 57.05^\circ$.`,
      full: [
        String.raw`$SO$ מאונך לבסיס, ולכן ההיטל של $SC$ על הבסיס הוא $OC$, והזווית המבוקשת היא $\angle SCO$.`,
        String.raw`$\cos\angle SCO=\dfrac{OC}{SC}=\dfrac{5\sqrt2}{13}\approx 0.5439$.`,
        String.raw`$\angle SCO\approx 57.05^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את זווית הראש $\angle BSC$ של הפאה הצדדית $SBC$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`במשולש $SBC$ ידועות שלוש הצלעות: $SB=SC=13$, $BC=10$.`,
        String.raw`משפט הקוסינוסים: $BC^2=SB^2+SC^2-2\cdot SB\cdot SC\cdot\cos\angle BSC$.`,
      ],
      check: { kind: 'numeric', answer: 45.2397298961, tol: 0.05, verify: 'acos((13^2+13^2-10^2)/(2*13*13))*180/pi' },
      short: String.raw`$\cos\angle BSC=\dfrac{169+169-100}{2\cdot 169}=\dfrac{238}{338}$, ולכן $\angle BSC\approx 45.24^\circ$.`,
      full: [
        String.raw`במשולש $SBC$: $SB=SC=13$, $BC=10$.`,
        String.raw`לפי משפט הקוסינוסים: $\cos\angle BSC=\dfrac{13^2+13^2-10^2}{2\cdot 13\cdot 13}=\dfrac{238}{338}\approx 0.7041$.`,
        String.raw`$\angle BSC\approx 45.24^\circ$.`,
        String.raw`דרך אחרת: הגובה לבסיס במשולש שווה-השוקיים חוצה את זווית הראש, ולכן $\sin\dfrac{\angle BSC}{2}=\dfrac{5}{13}$.`,
      ],
    },
  ],
};

/* ---------- 7 ---------- */

const P7: Record<string, P3> = { A: [0, 0, 0], B: [6, 0, 0], C: [6, 8, 0], S: [0, 0, 6] };

const e7: Exercise = {
  id: 'sot-7',
  level: 2,
  topicId: T,
  subtopicIds: [PERP, BODY],
  intro: String.raw`בפירמידה $SABC$ המקצוע $SA$ מאונך למישור הבסיס $ABC$. הבסיס הוא משולש ישר-זווית, $\angle ABC=90^\circ$. נתון: $SA=6$, $AB=6$, $BC=8$ (ראו שרטוט).`,
  diagram: space(P7, {
    segments: [
      { from: 'S', to: 'A', label: '6' },
      { from: 'A', to: 'B', label: '6' },
      { from: 'B', to: 'C', label: '8' },
      { from: 'A', to: 'C', dashed: true },
      ['S', 'B'],
      ['S', 'C'],
    ],
    angles: [{ at: 'A', from: 'B', to: 'S', right: true }, { at: 'B', from: 'A', to: 'C', right: true }],
  }),
  solutionDiagram: space(P7, {
    segments: [
      ['S', 'A'],
      ['A', 'B'],
      ['B', 'C'],
      { from: 'A', to: 'C', dashed: true },
      { from: 'S', to: 'B', accent: true },
      { from: 'S', to: 'C', accent: true },
    ],
    angles: [{ at: 'B', from: 'S', to: 'C', right: true }, { at: 'S', from: 'B', to: 'C', label: '43.31°' }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי $BC\perp SB$.`,
      hints: [
        String.raw`$SA$ מאונך למישור $ABC$. מהו ההיטל של המשופע $SB$ על המישור הזה?`,
        String.raw`משפט שלושת האנכים: ישר במישור שמאונך להיטל של משופע, מאונך גם למשופע עצמו.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$AB$ הוא ההיטל של $SB$ על מישור $ABC$, ו-$BC\perp AB$; לפי משפט שלושת האנכים $BC\perp SB$.`,
      full: [
        String.raw`נתון $SA\perp ABC$, ולכן $SB$ הוא משופע למישור $ABC$ ו-$AB$ הוא ההיטל שלו על המישור.`,
        String.raw`נתון $\angle ABC=90^\circ$, כלומר $BC\perp AB$, ו-$BC$ ישר במישור $ABC$ שעובר דרך עקב המשופע $B$.`,
        String.raw`לפי משפט שלושת האנכים, ישר במישור שמאונך להיטל מאונך גם למשופע: $BC\perp SB$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך המקצוע $SC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$SA$ מאונך לכל ישר במישור $ABC$, בפרט ל-$AC$. המשולש $SAC$ ישר-זווית.`,
        String.raw`מצאו קודם את $AC$ במשולש $ABC$, ואז פיתגורס במשולש $SAC$. (אפשר גם דרך המשולש $SBC$ מסעיף א.)`,
      ],
      check: { kind: 'numeric', answer: 11.6619037897, tol: 0.01, verify: 'sqrt(6^2+(6^2+8^2))' },
      short: String.raw`$AC=10$, ולכן $SC=\sqrt{6^2+10^2}=\sqrt{136}\approx 11.66$.`,
      full: [
        String.raw`במשולש $ABC$ ($\angle B=90^\circ$): $AC=\sqrt{6^2+8^2}=10$.`,
        String.raw`$SA\perp ABC$, ולכן $SA\perp AC$. במשולש $SAC$: $SC=\sqrt{SA^2+AC^2}=\sqrt{36+100}=\sqrt{136}\approx 11.66$.`,
        String.raw`בדיקה דרך המשולש $SBC$ ($\angle B=90^\circ$ לפי סעיף א): $SB=\sqrt{6^2+6^2}=\sqrt{72}$, $SC=\sqrt{72+64}=\sqrt{136}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הזווית שבין המקצוע $SC$ לבין מישור הפאה $SAB$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`חפשו ישר שיוצא מ-$C$ ומאונך למישור $SAB$. ישר מאונך למישור אם הוא מאונך לשני ישרים נחתכים במישור.`,
        String.raw`$BC\perp AB$ ו-$BC\perp SA$, ולכן $BC\perp SAB$. ההיטל של $SC$ על המישור $SAB$ הוא $SB$.`,
        String.raw`הזווית היא $\angle CSB$ במשולש ישר-הזווית $SBC$: $\tan\angle CSB=\dfrac{BC}{SB}$.`,
      ],
      check: { kind: 'numeric', answer: 43.3138566583, tol: 0.05, verify: 'atan(8/sqrt(6^2+6^2))*180/pi' },
      short: String.raw`$BC\perp SAB$, ההיטל של $SC$ הוא $SB=\sqrt{72}$, $\tan\angle CSB=\dfrac{8}{\sqrt{72}}$, ולכן $\angle CSB\approx 43.31^\circ$.`,
      full: [
        String.raw`$BC\perp AB$ (נתון) ו-$BC\perp SA$ (כי $SA$ מאונך לכל ישר במישור $ABC$). $AB$ ו-$SA$ נחתכים, ולכן $BC\perp SAB$.`,
        String.raw`לכן $B$ הוא ההיטל של $C$ על המישור $SAB$, וההיטל של $SC$ הוא $SB$. הזווית המבוקשת היא $\angle CSB$.`,
        String.raw`$SB=\sqrt{SA^2+AB^2}=\sqrt{72}\approx 8.485$.`,
        String.raw`במשולש $SBC$ ($\angle B=90^\circ$): $\tan\angle CSB=\dfrac{BC}{SB}=\dfrac{8}{\sqrt{72}}\approx 0.9428$, ולכן $\angle CSB\approx 43.31^\circ$.`,
      ],
    },
  ],
};

/* ---------- 8 ---------- */

const AC8 = 16 * Math.cos(25 * RAD);
const H8 = AC8 * Math.tan(30 * RAD);
const B8: P3 = polar(8, -25);
const D8: P3 = polar(8, 25);
const P8: Record<string, P3> = {
  A: [0, 0, 0],
  B: B8,
  C: [B8[0] + D8[0], 0, 0],
  D: D8,
  "A'": [0, 0, H8],
  "B'": [B8[0], B8[1], H8],
  "C'": [B8[0] + D8[0], 0, H8],
  "D'": [D8[0], D8[1], H8],
  T: [7, 0, -3],
};

const e8: Exercise = {
  id: 'sot-8',
  level: 2,
  topicId: T,
  subtopicIds: [BODY, PERP, TRI],
  intro: String.raw`$ABCDA'B'C'D'$ היא מנסרה ישרה שבסיסה המעוין $ABCD$. אורך צלע המעוין הוא $8$ ו-$\angle BAD=50^\circ$. האלכסון $AC'$ של המנסרה יוצר זווית של $30^\circ$ עם מישור הבסיס (ראו שרטוט).`,
  diagram: space(P8, {
    segments: [
      { from: 'A', to: 'B', label: '8' },
      ['B', 'C'],
      { from: 'C', to: 'D', dashed: true },
      { from: 'D', to: 'A', dashed: true },
      ["A'", "B'"],
      ["B'", "C'"],
      ["C'", "D'"],
      ["D'", "A'"],
      ['A', "A'"],
      ['B', "B'"],
      ['C', "C'"],
      { from: 'D', to: "D'", dashed: true },
      { from: 'A', to: 'C', dashed: true },
      { from: 'A', to: "C'", accent: true },
    ],
    angles: [{ at: 'A', from: 'C', to: "C'", label: '30°' }],
    hideNames: ['T'],
    labels: [{ at: 'T', text: '∠BAD=50°' }],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך האלכסון $AC$ של המעוין. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`במעוין האלכסון חוצה את הזווית, והאלכסונים מאונכים זה לזה וחוצים זה את זה.`,
        String.raw`$\angle BAC=25^\circ$, ולכן חצי האלכסון הוא $8\cos 25^\circ$. (אפשר גם משפט הקוסינוסים במשולש $ABC$, שבו $\angle ABC=130^\circ$.)`,
      ],
      check: { kind: 'numeric', answer: 14.5009245926, tol: 0.01, verify: 'sqrt(8^2+8^2-2*8*8*cos(130*pi/180))' },
      short: String.raw`$AC=2\cdot 8\cos 25^\circ\approx 14.50$.`,
      full: [
        String.raw`האלכסון $AC$ חוצה את $\angle BAD$, ולכן $\angle BAC=25^\circ$.`,
        String.raw`האלכסונים מאונכים וחוצים זה את זה. אם $O$ מפגש האלכסונים, במשולש $AOB$: $AO=8\cos 25^\circ$.`,
        String.raw`$AC=2\cdot 8\cos 25^\circ\approx 14.50$.`,
        String.raw`בדיקה במשפט הקוסינוסים במשולש $ABC$ ($\angle ABC=180^\circ-50^\circ=130^\circ$): $AC^2=64+64-128\cos 130^\circ\approx 210.28$, $AC\approx 14.50$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את גובה המנסרה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`המנסרה ישרה, ולכן $CC'$ מאונך לבסיס וההיטל של $AC'$ על הבסיס הוא $AC$.`,
        String.raw`במשולש $ACC'$: $\angle C'AC=30^\circ$ ו-$CC'=AC\cdot\tan 30^\circ$.`,
      ],
      check: { kind: 'numeric', answer: 8.37211271703, tol: 0.01, verify: '2*8*cos(25*pi/180)*tan(30*pi/180)' },
      short: String.raw`$CC'=AC\cdot\tan 30^\circ\approx 14.50\cdot 0.5774\approx 8.37$.`,
      full: [
        String.raw`$CC'\perp ABCD$, ולכן ההיטל של $AC'$ על הבסיס הוא $AC$, ו-$\angle C'AC=30^\circ$.`,
        String.raw`במשולש $ACC'$ ($\angle C=90^\circ$): $CC'=AC\cdot\tan 30^\circ=14.501\cdot\tan 30^\circ\approx 8.37$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח הפנים הכולל של המנסרה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`שטח הפנים: שני בסיסים (מעוינים) ועוד מעטפת של ארבעה מלבנים חופפים.`,
        String.raw`שטח המעוין: $8\cdot 8\cdot\sin 50^\circ$. שטח המעטפת: היקף הבסיס כפול הגובה.`,
      ],
      check: { kind: 'numeric', answer: 365.961295664, tol: 0.5, verify: '2*8^2*sin(50*pi/180)+4*8*2*8*cos(25*pi/180)*tan(30*pi/180)' },
      short: String.raw`$2\cdot 64\sin 50^\circ+32\cdot 8.372\approx 98.05+267.91=365.96$.`,
      full: [
        String.raw`שטח המעוין (שני משולשים חופפים): $S_{ABCD}=2\cdot\dfrac12\cdot 8\cdot 8\cdot\sin 50^\circ=64\sin 50^\circ\approx 49.027$.`,
        String.raw`שטח המעטפת: היקף הבסיס כפול הגובה, $4\cdot 8\cdot 8.3721\approx 267.907$.`,
        String.raw`שטח הפנים: $2\cdot 49.027+267.907\approx 365.96$.`,
      ],
    },
  ],
};

/* ---------- 9 ---------- */

const H9 = 4 * Math.tan(62 * RAD);
const P9 = squarePyramid(8, H9);
const M9 = mid(P9.B, P9.C);
const T9 = 32 / (H9 * H9 + 32);
/** The foot of the perpendicular from B to SC. */
const K9: P3 = [8 - 4 * T9, 8 - 4 * T9, H9 * T9];

const e9: Exercise = {
  id: 'sot-9',
  level: 3,
  topicId: T,
  subtopicIds: [PERP, BODY, TRI],
  intro: String.raw`$SABCD$ היא פירמידה ישרה שבסיסה הריבוע $ABCD$, ואורך צלע הבסיס הוא $8$. $O$ מרכז הבסיס ו-$M$ אמצע $BC$. הזווית שבין הפאה הצדדית $SBC$ לבין מישור הבסיס היא $62^\circ$ (ראו שרטוט).`,
  diagram: space(
    { ...P9, M: M9 },
    {
      segments: [{ from: 'A', to: 'B', label: '8' }, ...PYRAMID_EDGES, ['S', 'C'], { from: 'S', to: 'O', dashed: true }, { from: 'O', to: 'M', dashed: true }, ['S', 'M']],
      angles: [{ at: 'M', from: 'O', to: 'S', label: '62°' }],
      dots: ['O', 'M'],
    },
  ),
  solutionDiagram: space(
    { ...P9, K: K9 },
    {
      segments: [['A', 'B'], ...PYRAMID_EDGES, ['S', 'C'], { from: 'B', to: 'D', dashed: true }, { from: 'B', to: 'K', accent: true }, { from: 'D', to: 'K', accent: true }],
      angles: [{ at: 'K', from: 'B', to: 'D', label: '102.73°' }],
      hideNames: ['O'],
      dots: ['K'],
    },
  ),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גובה הפירמידה $SO$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$SM\perp BC$ ו-$OM\perp BC$, ולכן הזווית הנתונה היא $\angle SMO=62^\circ$.`,
        String.raw`במשולש $SOM$: $OM=4$ ו-$SO=OM\cdot\tan 62^\circ$.`,
      ],
      check: { kind: 'numeric', answer: 7.52290586139, tol: 0.01, verify: '(8/2)*tan(62*pi/180)' },
      short: String.raw`$\angle SMO=62^\circ$, $OM=4$, ולכן $SO=4\tan 62^\circ\approx 7.52$.`,
      full: [
        String.raw`$SM$ תיכון לבסיס במשולש שווה-השוקיים $SBC$, ולכן $SM\perp BC$. גם $OM\perp BC$. לכן הזווית בין הפאה לבסיס היא $\angle SMO=62^\circ$.`,
        String.raw`$OM=\dfrac{AB}{2}=4$.`,
        String.raw`במשולש $SOM$ ($\angle O=90^\circ$): $SO=OM\cdot\tan 62^\circ=4\tan 62^\circ\approx 7.52$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הזווית שבין המקצוע הצדדי $SC$ לבין מישור הבסיס (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`ההיטל של $SC$ על הבסיס הוא $OC$, חצי מאלכסון הריבוע.`,
        String.raw`$OC=4\sqrt2$ ו-$\tan\angle SCO=\dfrac{SO}{OC}$.`,
      ],
      check: { kind: 'numeric', answer: 53.0586388885, tol: 0.05, verify: 'atan((8/2)*tan(62*pi/180)/(8*sqrt(2)/2))*180/pi' },
      short: String.raw`$\tan\angle SCO=\dfrac{4\tan 62^\circ}{4\sqrt2}=\dfrac{\tan 62^\circ}{\sqrt2}$, ולכן $\angle SCO\approx 53.06^\circ$.`,
      full: [
        String.raw`$SO$ מאונך לבסיס, ולכן הזווית בין $SC$ לבסיס היא $\angle SCO$.`,
        String.raw`$OC=\dfrac{8\sqrt2}{2}=4\sqrt2\approx 5.657$.`,
        String.raw`$\tan\angle SCO=\dfrac{SO}{OC}=\dfrac{7.5229}{5.657}\approx 1.3299$, ולכן $\angle SCO\approx 53.06^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח הפנים הכולל של הפירמידה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`שטח הפנים: שטח הבסיס ועוד ארבע פאות צדדיות חופפות. הגובה של כל פאה הוא $SM$.`,
        String.raw`במשולש $SOM$: $SM=\dfrac{OM}{\cos 62^\circ}$.`,
      ],
      check: { kind: 'numeric', answer: 200.323485964, tol: 0.3, verify: '8^2+4*(1/2)*8*((8/2)/cos(62*pi/180))' },
      short: String.raw`$SM=\dfrac{4}{\cos 62^\circ}\approx 8.52$; שטח הפנים $64+4\cdot\dfrac12\cdot 8\cdot 8.52\approx 200.32$.`,
      full: [
        String.raw`במשולש $SOM$: $SM=\dfrac{OM}{\cos 62^\circ}=\dfrac{4}{\cos 62^\circ}\approx 8.5202$.`,
        String.raw`שטח פאה צדדית: $\dfrac12\cdot BC\cdot SM=\dfrac12\cdot 8\cdot 8.5202\approx 34.081$.`,
        String.raw`שטח המעטפת: $4\cdot 34.081\approx 136.32$. שטח הבסיס: $8^2=64$.`,
        String.raw`שטח הפנים: $64+136.32\approx 200.32$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`$K$ היא נקודה על המקצוע $SC$ כך ש-$BK\perp SC$. חשבו את אורך $BK$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$BK$ הוא גובה לצלע $SC$ במשולש $SBC$. את שטח המשולש הזה כבר חישבתם בדרך אחרת.`,
        String.raw`$S_{SBC}=\dfrac12\cdot BC\cdot SM=\dfrac12\cdot SC\cdot BK$. את $SC$ מוצאים במשולש $SOC$.`,
      ],
      check: { kind: 'numeric', answer: 7.24166209383, tol: 0.01, verify: '8*((8/2)/cos(62*pi/180))/sqrt(((8/2)*tan(62*pi/180))^2+(8*sqrt(2)/2)^2)' },
      short: String.raw`$SC=\sqrt{SO^2+OC^2}\approx 9.412$, ו-$BK=\dfrac{BC\cdot SM}{SC}=\dfrac{8\cdot 8.520}{9.412}\approx 7.24$.`,
      full: [
        String.raw`במשולש $SOC$: $SC=\sqrt{SO^2+OC^2}=\sqrt{7.5229^2+32}\approx 9.4124$.`,
        String.raw`שטח המשולש $SBC$ בשתי דרכים: $\dfrac12\cdot BC\cdot SM=\dfrac12\cdot SC\cdot BK$.`,
        String.raw`$BK=\dfrac{BC\cdot SM}{SC}=\dfrac{8\cdot 8.5202}{9.4124}\approx 7.24$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את הזווית $\angle BKD$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`המשולשים $SBC$ ו-$SDC$ חופפים. מה אפשר לומר על $DK$?`,
        String.raw`$DK=BK$ (וגם $DK\perp SC$). במשולש $BKD$ ידועות שלוש הצלעות: $BD$ הוא אלכסון הריבוע.`,
        String.raw`משפט הקוסינוסים: $\cos\angle BKD=\dfrac{BK^2+DK^2-BD^2}{2\cdot BK\cdot DK}$.`,
      ],
      check: {
        kind: 'numeric',
        answer: 102.732736423,
        tol: 0.1,
        verify: 'acos(1-(8*sqrt(2))^2/(2*(8*((8/2)/cos(62*pi/180))/sqrt(((8/2)*tan(62*pi/180))^2+(8*sqrt(2)/2)^2))^2))*180/pi',
      },
      short: String.raw`$DK=BK\approx 7.2417$, $BD=8\sqrt2$: $\cos\angle BKD=\dfrac{2\cdot 7.2417^2-128}{2\cdot 7.2417^2}\approx -0.2204$, ולכן $\angle BKD\approx 102.73^\circ$.`,
      full: [
        String.raw`המשולשים $SBC$ ו-$SDC$ חופפים (צ.צ.צ: $SB=SD$, $BC=DC$, $SC$ משותפת), ולכן $\angle SCB=\angle SCD$.`,
        String.raw`המשולשים $BCK$ ו-$DCK$ חופפים (צ.ז.צ: $BC=DC$, $\angle KCB=\angle KCD$, $CK$ משותפת). לכן $DK=BK\approx 7.2417$ ו-$DK\perp SC$.`,
        String.raw`$BD=8\sqrt2$, כלומר $BD^2=128$.`,
        String.raw`משפט הקוסינוסים במשולש $BKD$: $\cos\angle BKD=\dfrac{BK^2+DK^2-BD^2}{2\cdot BK\cdot DK}=\dfrac{2\cdot 52.442-128}{2\cdot 52.442}\approx -0.2204$.`,
        String.raw`$\angle BKD\approx 102.73^\circ$. (זו הזווית שבין שתי הפאות הצדדיות הסמוכות $SBC$ ו-$SDC$, כי $BK$ ו-$DK$ מאונכים לישר החיתוך $SC$.)`,
      ],
    },
  ],
};

/* ---------- 10 ---------- */

const P10: Record<string, P3> = {
  A: [0, 0, 0],
  B: [20, 0, 0],
  C: [20, 15, 0],
  D: [0, 15, 0],
  "A'": [0, 0, 16],
  "B'": [20, 0, 16],
  "C'": [20, 15, 16],
  "D'": [0, 15, 16],
  E: [7.2, 9.6, 0],
};
const BOX10: NonNullable<GeoDiagram['segments']> = [
  { from: 'B', to: 'C', label: '15' },
  { from: 'C', to: 'D', dashed: true },
  { from: 'D', to: 'A', dashed: true },
  ["A'", "B'"],
  ["B'", "C'"],
  ["C'", "D'"],
  ["D'", "A'"],
  ['A', "A'"],
  ['B', "B'"],
  { from: 'D', to: "D'", dashed: true },
];

const e10: Exercise = {
  id: 'sot-10',
  level: 3,
  topicId: T,
  subtopicIds: [PERP, BODY],
  intro: String.raw`בתיבה $ABCDA'B'C'D'$ נתון: $AB=20$, $AD=15$, $AA'=16$. $E$ היא נקודה על האלכסון $BD$ של הבסיס כך ש-$AE\perp BD$ (ראו שרטוט; מודגש המשולש $A'BD$).`,
  diagram: space(P10, {
    segments: [
      { from: 'A', to: 'B', label: '20' },
      ...BOX10,
      { from: 'C', to: "C'", label: '16' },
      { from: 'B', to: 'D', accent: true },
      { from: "A'", to: 'B', accent: true },
      { from: "A'", to: 'D', accent: true },
      { from: 'A', to: 'E', dashed: true },
    ],
    angles: [{ at: 'E', from: 'A', to: 'B', right: true }],
    dots: ['E'],
  }),
  solutionDiagram: space(P10, {
    segments: [
      ['A', 'B'],
      ...BOX10,
      ['C', "C'"],
      { from: 'B', to: 'D', accent: true },
      { from: "A'", to: 'B', accent: true },
      { from: "A'", to: 'D', accent: true },
      { from: 'A', to: 'E', dashed: true },
      { from: "A'", to: 'E', accent: true },
    ],
    angles: [{ at: 'E', from: 'A', to: "A'", label: '53.13°' }],
    dots: ['E'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך $AE$.`,
      hints: [
        String.raw`$AE$ הוא הגובה ליתר במשולש ישר-הזווית $ABD$.`,
        String.raw`חשבו את שטח המשולש $ABD$ בשתי דרכים: $\dfrac12\cdot AB\cdot AD=\dfrac12\cdot BD\cdot AE$.`,
      ],
      check: { kind: 'numeric', answer: 12, verify: '20*15/sqrt(20^2+15^2)' },
      short: String.raw`$BD=25$, ו-$AE=\dfrac{AB\cdot AD}{BD}=\dfrac{300}{25}=12$.`,
      full: [
        String.raw`במשולש $ABD$ ($\angle A=90^\circ$): $BD=\sqrt{20^2+15^2}=25$.`,
        String.raw`שטח המשולש בשתי דרכים: $\dfrac12\cdot 20\cdot 15=\dfrac12\cdot 25\cdot AE$.`,
        String.raw`$AE=\dfrac{300}{25}=12$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו כי $A'E\perp BD$.`,
      hints: [
        String.raw`$AA'$ מאונך לבסיס. מהו ההיטל של $A'E$ על מישור הבסיס?`,
        String.raw`השתמשו במשפט שלושת האנכים עם ההיטל $AE$ והישר $BD$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$AE$ הוא ההיטל של המשופע $A'E$ על הבסיס, ו-$BD\perp AE$; לפי משפט שלושת האנכים $BD\perp A'E$.`,
      full: [
        String.raw`$AA'$ מאונך למישור הבסיס $ABCD$ (מקצוע צדדי של תיבה), ולכן $A'E$ הוא משופע לבסיס ו-$AE$ הוא ההיטל שלו.`,
        String.raw`$BD$ הוא ישר במישור הבסיס שעובר דרך עקב המשופע $E$, ונתון $BD\perp AE$.`,
        String.raw`לפי משפט שלושת האנכים, ישר במישור שמאונך להיטל מאונך גם למשופע: $A'E\perp BD$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הזווית שבין המישור $A'BD$ לבין מישור הבסיס $ABCD$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`ישר החיתוך של שני המישורים הוא $BD$. אילו שני ישרים, אחד בכל מישור, מאונכים ל-$BD$ באותה נקודה?`,
        String.raw`$AE\perp BD$ ו-$A'E\perp BD$, ולכן הזווית היא $\angle A'EA$ במשולש ישר-הזווית $A'AE$.`,
      ],
      check: { kind: 'numeric', answer: 53.1301023542, tol: 0.05, verify: 'atan(16/(20*15/sqrt(20^2+15^2)))*180/pi' },
      short: String.raw`הזווית היא $\angle A'EA$: $\tan\angle A'EA=\dfrac{16}{12}$, ולכן $\angle A'EA\approx 53.13^\circ$.`,
      full: [
        String.raw`ישר החיתוך של המישורים הוא $BD$. $AE\perp BD$ (במישור הבסיס) ו-$A'E\perp BD$ (במישור $A'BD$, לפי סעיף ב), ושניהם בנקודה $E$.`,
        String.raw`לכן הזווית בין המישורים היא $\angle A'EA$.`,
        String.raw`במשולש $A'AE$ ($\angle A=90^\circ$): $\tan\angle A'EA=\dfrac{AA'}{AE}=\dfrac{16}{12}$.`,
        String.raw`$\angle A'EA\approx 53.13^\circ$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המשולש $A'BD$.`,
      hints: [
        String.raw`לפי סעיף ב, $A'E$ הוא גובה לצלע $BD$ במשולש $A'BD$.`,
        String.raw`$A'E$ הוא היתר במשולש $A'AE$.`,
      ],
      check: { kind: 'numeric', answer: 250, verify: '(1/2)*sqrt(20^2+15^2)*sqrt(16^2+(20*15/sqrt(20^2+15^2))^2)' },
      short: String.raw`$A'E=\sqrt{16^2+12^2}=20$, ולכן $S=\dfrac12\cdot 25\cdot 20=250$.`,
      full: [
        String.raw`במשולש $A'AE$: $A'E=\sqrt{AA'^2+AE^2}=\sqrt{256+144}=20$.`,
        String.raw`$A'E\perp BD$, ולכן $S_{A'BD}=\dfrac12\cdot BD\cdot A'E=\dfrac12\cdot 25\cdot 20=250$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מתבוננים בפירמידה $AA'BD$. חשבו את אורך הגובה של הפירמידה שיורד מהקדקוד $A$ אל הפאה $A'BD$.`,
      hints: [
        String.raw`חשבו את נפח הפירמידה פעם אחת עם הבסיס $ABD$ והגובה $AA'$.`,
        String.raw`אותו נפח שווה גם ל-$\dfrac13\cdot S_{A'BD}\cdot d$, כאשר $d$ הגובה המבוקש.`,
      ],
      check: { kind: 'numeric', answer: 9.6, verify: '3*((1/3)*(1/2)*20*15*16)/((1/2)*sqrt(20^2+15^2)*sqrt(16^2+(20*15/sqrt(20^2+15^2))^2))' },
      short: String.raw`$V=\dfrac13\cdot 150\cdot 16=800=\dfrac13\cdot 250\cdot d$, ולכן $d=9.6$.`,
      full: [
        String.raw`עם הבסיס $ABD$: $S_{ABD}=\dfrac12\cdot 20\cdot 15=150$, והגובה הוא $AA'=16$. לכן $V=\dfrac13\cdot 150\cdot 16=800$.`,
        String.raw`עם הבסיס $A'BD$ והגובה $d$ מ-$A$: $V=\dfrac13\cdot 250\cdot d$.`,
        String.raw`$\dfrac{250d}{3}=800\ \Rightarrow\ d=\dfrac{2400}{250}=9.6$.`,
        String.raw`בדיקה: הגובה הזה נמצא במשולש $A'AE$, והוא הגובה ליתר שלו: $\dfrac{AA'\cdot AE}{A'E}=\dfrac{16\cdot 12}{20}=9.6$.`,
      ],
    },
  ],
};

/* ---------- 11 ---------- */

const R11 = 6 / Math.sqrt(3);
const H11 = 3 * Math.sqrt(3);
const P11: Record<string, P3> = { A: polar(R11, 195), B: polar(R11, -45), C: polar(R11, 75), O: [0, 0, 0], S: [0, 0, H11] };
const TETRA_EDGES: NonNullable<GeoDiagram['segments']> = [['B', 'C'], { from: 'A', to: 'C', dashed: true }, ['S', 'A'], ['S', 'B'], ['S', 'C'], { from: 'S', to: 'O', dashed: true }];

const e11: Exercise = {
  id: 'sot-11',
  level: 3,
  topicId: T,
  subtopicIds: [PERP, BODY, TRI],
  intro: String.raw`$SABC$ היא פירמידה ישרה שבסיסה משולש שווה-צלעות $ABC$ שאורך צלעו $a$. $SO$ הוא גובה הפירמידה ($O$ מרכז המעגל החוסם את הבסיס). הזווית שבין מקצוע צדדי לבין מישור הבסיס היא $\alpha$ (ראו שרטוט).`,
  diagram: space(P11, {
    segments: [{ from: 'A', to: 'B', label: 'a' }, ...TETRA_EDGES, { from: 'A', to: 'O', dashed: true }],
    angles: [{ at: 'A', from: 'O', to: 'S', label: 'α' }],
    dots: ['O'],
  }),
  solutionDiagram: space(
    { ...P11, M: mid(P11.B, P11.C) },
    {
      segments: [['A', 'B'], ...TETRA_EDGES, { from: 'A', to: 'O', dashed: true }, { from: 'O', to: 'M', accent: true }, { from: 'S', to: 'M', accent: true }],
      angles: [{ at: 'A', from: 'O', to: 'S', label: 'α' }, { at: 'M', from: 'O', to: 'S', label: '71.57°' }],
      dots: ['O', 'M'],
    },
  ),
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $a$ ו-$\alpha$ את גובה הפירמידה $SO$.`,
      hints: [
        String.raw`ההיטל של $SA$ על הבסיס הוא $AO$, ולכן $\angle SAO=\alpha$ ו-$SO=AO\cdot\tan\alpha$.`,
        String.raw`$AO$ הוא רדיוס המעגל החוסם את המשולש $ABC$. לפי משפט הסינוסים: $\dfrac{a}{\sin 60^\circ}=2R$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$SO=\dfrac{a\sqrt3\tan\alpha}{2}$`, String.raw`$SO=\dfrac{a\tan\alpha}{\sqrt3}$`, String.raw`$SO=\dfrac{a\tan\alpha}{2\sqrt3}$`, String.raw`$SO=\dfrac{a}{\sqrt3\tan\alpha}$`],
        correct: 1,
      },
      short: String.raw`$AO=R=\dfrac{a}{2\sin 60^\circ}=\dfrac{a}{\sqrt3}$, ולכן $SO=AO\cdot\tan\alpha=\dfrac{a\tan\alpha}{\sqrt3}$.`,
      full: [
        String.raw`$SO$ מאונך לבסיס, ולכן ההיטל של $SA$ על הבסיס הוא $AO$ ו-$\angle SAO=\alpha$.`,
        String.raw`$AO$ הוא רדיוס המעגל החוסם את $ABC$. לפי משפט הסינוסים: $2R=\dfrac{a}{\sin 60^\circ}$, כלומר $AO=R=\dfrac{a}{\sqrt3}$.`,
        String.raw`במשולש $SAO$ ($\angle O=90^\circ$): $SO=AO\cdot\tan\alpha=\dfrac{a\tan\alpha}{\sqrt3}$.`,
        String.raw`טעויות נפוצות: שימוש בגובה המשולש $\dfrac{a\sqrt3}{2}$ או ברדיוס המעגל החסום $\dfrac{a}{2\sqrt3}$ במקום ב-$AO$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הביעו באמצעות $a$ ו-$\alpha$ את נפח הפירמידה.`,
      hints: [
        String.raw`שטח משולש שווה-צלעות: $\dfrac12\cdot a\cdot a\cdot\sin 60^\circ=\dfrac{\sqrt3}{4}a^2$.`,
        String.raw`$V=\dfrac13\cdot S_{ABC}\cdot SO$. הציבו את הביטוי מסעיף א וצמצמו את $\sqrt3$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$V=\dfrac{a^3\tan\alpha}{4}$`, String.raw`$V=\dfrac{\sqrt3\,a^3\tan\alpha}{12}$`, String.raw`$V=\dfrac{a^3\tan\alpha}{24}$`, String.raw`$V=\dfrac{a^3\tan\alpha}{12}$`],
        correct: 3,
      },
      short: String.raw`$V=\dfrac13\cdot\dfrac{\sqrt3}{4}a^2\cdot\dfrac{a\tan\alpha}{\sqrt3}=\dfrac{a^3\tan\alpha}{12}$.`,
      full: [
        String.raw`שטח הבסיס: $S_{ABC}=\dfrac12\cdot a\cdot a\cdot\sin 60^\circ=\dfrac{\sqrt3}{4}a^2$.`,
        String.raw`$V=\dfrac13\cdot S_{ABC}\cdot SO=\dfrac13\cdot\dfrac{\sqrt3}{4}a^2\cdot\dfrac{a\tan\alpha}{\sqrt3}$.`,
        String.raw`$\sqrt3$ מצטמצם: $V=\dfrac{a^3\tan\alpha}{12}$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון: $a=6$ ונפח הפירמידה הוא $27$. חשבו את $\alpha$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הציבו בנוסחת הנפח מסעיף ב וקבלו משוואה ב-$\tan\alpha$.`,
        String.raw`$\dfrac{6^3\tan\alpha}{12}=27$.`,
      ],
      check: { kind: 'numeric', answer: 56.309932474, tol: 0.05, verify: 'atan((3*27/((1/2)*6*6*sin(60*pi/180)))/(6/(2*sin(60*pi/180))))*180/pi' },
      short: String.raw`$18\tan\alpha=27\ \Rightarrow\ \tan\alpha=1.5$, ולכן $\alpha\approx 56.31^\circ$.`,
      full: [
        String.raw`$V=\dfrac{a^3\tan\alpha}{12}=\dfrac{216\tan\alpha}{12}=18\tan\alpha$.`,
        String.raw`$18\tan\alpha=27\ \Rightarrow\ \tan\alpha=1.5$.`,
        String.raw`$\alpha$ זווית חדה (זווית בין ישר למישור), ולכן $\alpha=\tan^{-1}(1.5)\approx 56.31^\circ$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`עבור הנתונים של סעיף ג, חשבו את הזווית שבין הפאה הצדדית $SBC$ לבין מישור הבסיס (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`סמנו ב-$M$ את אמצע $BC$. הזווית בין הפאה לבסיס היא $\angle SMO$.`,
        String.raw`$OM$ הוא רדיוס המעגל החסום במשולש שווה-הצלעות, והוא חצי מ-$AO$ (מפגש התיכונים מחלק כל תיכון ביחס $2:1$).`,
        String.raw`$\tan\angle SMO=\dfrac{SO}{OM}$, עם $SO=AO\cdot\tan\alpha$.`,
      ],
      check: { kind: 'numeric', answer: 71.5650511771, tol: 0.05, verify: 'atan((3*27/((sqrt(3)/4)*6^2))/((6*sqrt(3)/2)/3))*180/pi' },
      short: String.raw`$OM=\dfrac{AO}{2}$, ולכן $\tan\angle SMO=\dfrac{SO}{OM}=2\tan\alpha=3$ ו-$\angle SMO\approx 71.57^\circ$.`,
      full: [
        String.raw`נסמן ב-$M$ את אמצע $BC$. $SM\perp BC$ (תיכון לבסיס במשולש שווה-שוקיים) ו-$AM\perp BC$, ולכן $OM\perp BC$. הזווית המבוקשת היא $\angle SMO$.`,
        String.raw`$AO=\dfrac{6}{\sqrt3}=2\sqrt3$, ולכן $SO=AO\cdot\tan\alpha=2\sqrt3\cdot 1.5=3\sqrt3$.`,
        String.raw`$O$ הוא גם מפגש התיכונים, ולכן $OM=\dfrac{AO}{2}=\sqrt3$.`,
        String.raw`במשולש $SOM$ ($\angle O=90^\circ$): $\tan\angle SMO=\dfrac{SO}{OM}=\dfrac{3\sqrt3}{\sqrt3}=3$.`,
        String.raw`$\angle SMO\approx 71.57^\circ$.`,
      ],
    },
  ],
};

/* ---------- 12 ---------- */

const AC12 = (9 * Math.sin(50 * RAD)) / Math.sin(60 * RAD);
const H12 = 9 * Math.tan(48 * RAD);
const B12 = polar(9, -35);
const C12 = polar(AC12, 35);
const P12: Record<string, P3> = {
  A: [0, 0, 0],
  B: B12,
  C: C12,
  "A'": [0, 0, H12],
  "B'": [B12[0], B12[1], H12],
  "C'": [C12[0], C12[1], H12],
  T: [5, 0, -3.4],
};
const PRISM12: NonNullable<GeoDiagram['segments']> = [
  ['B', 'C'],
  { from: 'A', to: 'C', dashed: true },
  ["A'", "B'"],
  ["B'", "C'"],
  ["A'", "C'"],
  ['A', "A'"],
  ['B', "B'"],
  ['C', "C'"],
];

const e12: Exercise = {
  id: 'sot-12',
  level: 3,
  topicId: T,
  subtopicIds: [TRI, BODY, PERP],
  intro: String.raw`$ABCA'B'C'$ היא מנסרה ישרה שבסיסה המשולש $ABC$. נתון: $AB=9$, $\angle BAC=70^\circ$, $\angle ABC=50^\circ$. האלכסון $A'B$ של הפאה הצדדית $ABB'A'$ יוצר זווית של $48^\circ$ עם מישור הבסיס (ראו שרטוט).`,
  diagram: space(P12, {
    segments: [{ from: 'A', to: 'B', label: '9' }, ...PRISM12, ["A'", 'B']],
    angles: [{ at: 'B', from: 'A', to: "A'", label: '48°' }],
    hideNames: ['T'],
    labels: [{ at: 'T', text: '∠BAC=70°,  ∠ABC=50°' }],
  }),
  solutionDiagram: space(P12, {
    segments: [['A', 'B'], ...PRISM12.slice(1), { from: "A'", to: 'B', accent: true }, { from: 'B', to: 'C', accent: true }, { from: "A'", to: 'C', accent: true, dashed: true }],
    angles: [{ at: "A'", from: 'B', to: 'C', label: '43.62°' }],
    hideNames: ['T'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע $BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`מצאו את הזווית השלישית של המשולש $ABC$.`,
        String.raw`משפט הסינוסים: $\dfrac{BC}{\sin\angle BAC}=\dfrac{AB}{\sin\angle ACB}$.`,
      ],
      check: { kind: 'numeric', answer: 9.76557217619, tol: 0.01, verify: '9*sin(70*pi/180)/sin((180-70-50)*pi/180)' },
      short: String.raw`$\angle ACB=60^\circ$, ולכן $BC=\dfrac{9\sin 70^\circ}{\sin 60^\circ}\approx 9.77$.`,
      full: [
        String.raw`$\angle ACB=180^\circ-70^\circ-50^\circ=60^\circ$.`,
        String.raw`לפי משפט הסינוסים במשולש $ABC$: $\dfrac{BC}{\sin 70^\circ}=\dfrac{9}{\sin 60^\circ}$.`,
        String.raw`$BC=\dfrac{9\sin 70^\circ}{\sin 60^\circ}\approx 9.77$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את גובה המנסרה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`המנסרה ישרה: $AA'$ מאונך לבסיס, ולכן ההיטל של $A'B$ על הבסיס הוא $AB$.`,
        String.raw`במשולש $A'AB$: $\angle A'BA=48^\circ$ ו-$AA'=AB\cdot\tan 48^\circ$.`,
      ],
      check: { kind: 'numeric', answer: 9.99551263346, tol: 0.01, verify: '9*tan(48*pi/180)' },
      short: String.raw`$\angle A'BA=48^\circ$, ולכן $AA'=9\tan 48^\circ\approx 10.00$.`,
      full: [
        String.raw`$AA'\perp ABC$, ולכן ההיטל של $A'B$ על הבסיס הוא $AB$, והזווית הנתונה היא $\angle A'BA=48^\circ$.`,
        String.raw`במשולש $A'AB$ ($\angle A=90^\circ$): $AA'=AB\cdot\tan 48^\circ=9\tan 48^\circ\approx 9.9955$.`,
        String.raw`בעיגול ל-2 ספרות אחרי הנקודה: $AA'\approx 10.00$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את נפח המנסרה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`נפח מנסרה: שטח הבסיס כפול הגובה.`,
        String.raw`שטח הבסיס: $S_{ABC}=\dfrac12\cdot AB\cdot BC\cdot\sin\angle ABC$. השתמשו בערכים לא מעוגלים.`,
      ],
      check: { kind: 'numeric', answer: 336.487741305, tol: 0.5, verify: '(1/2)*9*(9*sin(70*pi/180)/sin(60*pi/180))*sin(50*pi/180)*9*tan(48*pi/180)' },
      short: String.raw`$S_{ABC}=\dfrac12\cdot 9\cdot 9.7656\cdot\sin 50^\circ\approx 33.664$, ולכן $V=33.664\cdot 9.9955\approx 336.49$.`,
      full: [
        String.raw`שטח הבסיס: $S_{ABC}=\dfrac12\cdot AB\cdot BC\cdot\sin 50^\circ=\dfrac12\cdot 9\cdot 9.7656\cdot\sin 50^\circ\approx 33.664$.`,
        String.raw`$V=S_{ABC}\cdot AA'=33.664\cdot 9.9955\approx 336.49$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את הזווית $\angle BA'C$ (במעלות). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`במשולש $A'BC$ צריך שלוש צלעות. $BC$ ידועה; $A'B$ ו-$A'C$ הם יתרים במשולשים ישרי-זווית.`,
        String.raw`$A'B=\dfrac{9}{\cos 48^\circ}$. ל-$A'C$ צריך קודם את $AC$ (משפט הסינוסים בבסיס), ואז פיתגורס במשולש $A'AC$.`,
        String.raw`משפט הקוסינוסים במשולש $A'BC$: $\cos\angle BA'C=\dfrac{A'B^2+A'C^2-BC^2}{2\cdot A'B\cdot A'C}$.`,
      ],
      check: {
        kind: 'numeric',
        answer: 43.6241901816,
        tol: 0.1,
        verify: 'acos(((9/cos(48*pi/180))^2+((9*sin(50*pi/180)/sin(60*pi/180))^2+(9*tan(48*pi/180))^2)-(9*sin(70*pi/180)/sin(60*pi/180))^2)/(2*(9/cos(48*pi/180))*sqrt((9*sin(50*pi/180)/sin(60*pi/180))^2+(9*tan(48*pi/180))^2)))*180/pi',
      },
      short: String.raw`$A'B\approx 13.450$, $A'C\approx 12.778$, $BC\approx 9.766$; לפי משפט הקוסינוסים $\cos\angle BA'C\approx 0.7239$, ולכן $\angle BA'C\approx 43.62^\circ$.`,
      full: [
        String.raw`במשולש $A'AB$: $A'B=\dfrac{AB}{\cos 48^\circ}=\dfrac{9}{\cos 48^\circ}\approx 13.450$.`,
        String.raw`משפט הסינוסים בבסיס: $AC=\dfrac{9\sin 50^\circ}{\sin 60^\circ}\approx 7.961$.`,
        String.raw`$AA'\perp AC$, ולכן במשולש $A'AC$: $A'C=\sqrt{AC^2+AA'^2}=\sqrt{7.961^2+9.9955^2}\approx 12.778$.`,
        String.raw`משפט הקוסינוסים במשולש $A'BC$: $\cos\angle BA'C=\dfrac{13.450^2+12.778^2-9.766^2}{2\cdot 13.450\cdot 12.778}\approx 0.7239$.`,
        String.raw`$\angle BA'C\approx 43.62^\circ$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המשולש $A'BC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`ידועות שתי צלעות והזווית שביניהן.`,
        String.raw`$S_{A'BC}=\dfrac12\cdot A'B\cdot A'C\cdot\sin\angle BA'C$.`,
      ],
      check: { kind: 'numeric', answer: 59.2897765082, tol: 0.15, verify: '(1/2)*(9*sin(70*pi/180)/sin(60*pi/180))*sqrt((9*tan(48*pi/180))^2+(9*sin(50*pi/180))^2)' },
      short: String.raw`$S_{A'BC}=\dfrac12\cdot 13.450\cdot 12.778\cdot\sin 43.62^\circ\approx 59.29$.`,
      full: [
        String.raw`$S_{A'BC}=\dfrac12\cdot A'B\cdot A'C\cdot\sin\angle BA'C=\dfrac12\cdot 13.450\cdot 12.778\cdot\sin 43.624^\circ\approx 59.29$.`,
        String.raw`בדיקה בדרך אחרת: אם $F$ עקב הגובה מ-$A$ ל-$BC$ בבסיס, אז $AF=AB\cdot\sin 50^\circ\approx 6.894$, ולפי משפט שלושת האנכים $A'F\perp BC$.`,
        String.raw`$A'F=\sqrt{AA'^2+AF^2}=\sqrt{9.9955^2+6.894^2}\approx 12.142$, ו-$S_{A'BC}=\dfrac12\cdot BC\cdot A'F=\dfrac12\cdot 9.7656\cdot 12.142\approx 59.29$.`,
      ],
    },
  ],
};

export const solidTrig: ExerciseSet = {
  id: 'solid-trig',
  questionnaire: '35582',
  title: 'טריגונומטריה במרחב',
  topicIds: [T],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
