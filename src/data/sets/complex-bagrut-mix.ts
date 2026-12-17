import type { DiagramSpec, Exercise, ExerciseSet, Pt } from './types';

/**
 * סט: מספרים מרוכבים, סט מסכם (שאלון 35582, שאלה 3).
 * שילוב של פעולות, הצגה קוטבית ודה-מואבר, שורשים, משמעות גאומטרית ומקומות גאומטריים,
 * יחד עם סדרות הנדסיות, זהויות טריגונומטריות וגאומטריה אנליטית.
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * בשרטוט השאלה מסומנים רק הנתונים; נקודה או מקום גאומטרי שמבקשים למצוא מופיעים רק בשרטוט הפתרון.
 */

const T = 'complex-numbers';
const ARI = 'complex-arithmetic';
const GAU = 'complex-gauss-demoivre';
const GEO = 'complex-geometry';

/** שרטוט במישור גאוס עם צירים מקווקווים, לצורות שאינן סביב הראשית. */
const plane = (
  x: [number, number],
  y: [number, number],
  rest: Omit<Extract<DiagramSpec, { kind: 'geo' }>, 'kind'>,
): DiagramSpec => {
  const axes: Record<string, Pt> = { XA: [x[0], 0], XB: [x[1], 0], YA: [0, y[0]], YB: [0, y[1]] };
  return {
    ...rest,
    kind: 'geo',
    points: { ...axes, ...rest.points },
    segments: [{ from: 'XA', to: 'XB', dashed: true }, { from: 'YA', to: 'YB', dashed: true }, ...(rest.segments ?? [])],
    labels: [{ at: 'XB', text: 'Re', dy: -10 }, { at: 'YB', text: 'Im', dx: 14 }, ...(rest.labels ?? [])],
    hideNames: ['XA', 'XB', 'YA', 'YB', ...(rest.hideNames ?? [])],
  };
};

const e1: Exercise = {
  id: 'cxx-1',
  level: 1,
  topicId: T,
  subtopicIds: [GAU, ARI],
  intro: String.raw`נתון המספר המרוכב $z=1-i$ (ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [{ re: 1, im: -1, label: 'z', vector: true }],
    range: 2,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 1, im: -1, label: 'z' },
      { re: 0, im: 8, label: 'z⁶ = 8i', vector: true },
    ],
    range: 9,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $z^6$ ומצאו את החלק המדומה שלו.`,
      hints: [
        String.raw`פתיחת סוגריים שש פעמים ארוכה מדי. עברו להצגה קוטבית: מהם הערך המוחלט והזווית של $1-i$?`,
        String.raw`$1-i=\sqrt2\operatorname{cis}315^\circ$. לפי משפט דה-מואבר: $(r\operatorname{cis}\theta)^n=r^n\operatorname{cis}(n\theta)$.`,
      ],
      check: { kind: 'numeric', answer: 8, verify: 'im((1-i)^6)' },
      short: String.raw`$z=\sqrt2\operatorname{cis}315^\circ$, לכן $z^6=8\operatorname{cis}1890^\circ=8\operatorname{cis}90^\circ=8i$. החלק המדומה הוא $8$.`,
      full: [
        String.raw`ערך מוחלט: $|z|=\sqrt{1^2+(-1)^2}=\sqrt2$.`,
        String.raw`זווית: $\tan\theta=\dfrac{-1}{1}=-1$, והמספר ברביע הרביעי, לכן $\theta=315^\circ$. כלומר $z=\sqrt2\operatorname{cis}315^\circ$.`,
        String.raw`לפי משפט דה-מואבר: $z^6=(\sqrt2)^6\operatorname{cis}(6\cdot315^\circ)=8\operatorname{cis}1890^\circ$.`,
        String.raw`מפחיתים סיבובים שלמים: $1890^\circ-5\cdot360^\circ=90^\circ$, לכן $z^6=8\operatorname{cis}90^\circ=8i$.`,
        String.raw`החלק המדומה של $z^6$ הוא $8$ (והחלק הממשי הוא $0$).`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cxx-2',
  level: 1,
  topicId: T,
  subtopicIds: [GEO, GAU],
  intro: String.raw`נתון המספר המרוכב $z=3\operatorname{cis}40^\circ$ (הזווית במעלות; ראו שרטוט). מגדירים $w=i\cdot\bar z$, כאשר $\bar z$ הוא הצמוד של $z$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 2.298, im: 1.928, label: 'z', vector: true }],
    circle: { r: 3, dashed: true },
    range: 3.6,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 2.298, im: 1.928, label: 'z', vector: true },
      { re: 2.298, im: -1.928, label: 'z̄', vector: true },
      { re: 1.928, im: 2.298, label: 'w', vector: true },
    ],
    circle: { r: 3, dashed: true },
    range: 3.6,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי ההצגה הקוטבית של $w$?`,
      hints: [
        String.raw`מה קורה לזווית של מספר כשעוברים לצמוד שלו? חשבו על שיקוף ביחס לציר הממשי.`,
        String.raw`$\bar z=3\operatorname{cis}(-40^\circ)$ ו-$i=\operatorname{cis}90^\circ$. בכפל הערכים המוחלטים מוכפלים והזוויות מתחברות.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$3\operatorname{cis}130^\circ$`,
          String.raw`$3\operatorname{cis}50^\circ$`,
          String.raw`$3\operatorname{cis}310^\circ$`,
          String.raw`$3\operatorname{cis}230^\circ$`,
        ],
        correct: 1,
      },
      short: String.raw`$\bar z=3\operatorname{cis}(-40^\circ)$ והכפל ב-$i=\operatorname{cis}90^\circ$ מוסיף $90^\circ$: $w=3\operatorname{cis}50^\circ$.`,
      full: [
        String.raw`הצמוד הוא שיקוף ביחס לציר הממשי: הערך המוחלט נשמר והזווית מחליפה סימן. $\bar z=3\operatorname{cis}(-40^\circ)$.`,
        String.raw`$i=1\cdot\operatorname{cis}90^\circ$, לכן הכפל ב-$i$ הוא סיבוב ב-$90^\circ$ נגד כיוון השעון.`,
        String.raw`$w=i\cdot\bar z=1\cdot3\operatorname{cis}(90^\circ-40^\circ)=3\operatorname{cis}50^\circ$.`,
        String.raw`שימו לב: $3\operatorname{cis}130^\circ$ מתקבל אם שוכחים את הצמוד ומחשבים $i\cdot z$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cxx-3',
  level: 1,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`נתונה סדרה הנדסית של מספרים מרוכבים, שבה $a_1=2+i$ ו-$a_2=5i$ (ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 2, im: 1, label: 'a₁' },
      { re: 0, im: 5, label: 'a₂' },
    ],
    range: 6,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 2, im: 1, label: 'a₁', vector: true },
      { re: 0, im: 5, label: 'a₂', vector: true },
      { re: -10, im: 5, label: 'a₃', vector: true },
    ],
    range: 11,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $a_3$, והקלידו את החלק הממשי שלו.`,
      hints: [
        String.raw`בסדרה הנדסית המנה היא $q=\dfrac{a_2}{a_1}$, גם כשהאיברים מרוכבים.`,
        String.raw`כדי לחלק ב-$2+i$ כופלים מונה ומכנה בצמוד $2-i$. אחר כך $a_3=a_2\cdot q$.`,
      ],
      check: { kind: 'numeric', answer: -10, verify: 're(5i*(5i/(2+i)))' },
      short: String.raw`$q=\dfrac{5i}{2+i}=1+2i$, ולכן $a_3=5i(1+2i)=-10+5i$. החלק הממשי הוא $-10$.`,
      full: [
        String.raw`המנה: $q=\dfrac{a_2}{a_1}=\dfrac{5i}{2+i}$.`,
        String.raw`כופלים בצמוד המכנה: $q=\dfrac{5i(2-i)}{(2+i)(2-i)}=\dfrac{10i-5i^2}{4+1}=\dfrac{5+10i}{5}=1+2i$.`,
        String.raw`$a_3=a_2\cdot q=5i(1+2i)=5i+10i^2=-10+5i$.`,
        String.raw`החלק הממשי של $a_3$ הוא $-10$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cxx-4',
  level: 1,
  topicId: T,
  subtopicIds: [GEO, ARI],
  intro: String.raw`נתון המקום הגאומטרי של כל המספרים המרוכבים $z=x+yi$ שעבורם $z^2$ הוא מספר מדומה טהור או אפס, כלומר החלק הממשי של $z^2$ שווה ל-$0$. לדוגמה, המספר $3+i$ (ראו שרטוט) אינו שייך למקום הגאומטרי, כי $(3+i)^2=8+6i$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 3, im: 1, label: '3+i', vector: true }],
    range: 4,
  },
  solutionDiagram: plane([-4, 4], [-4, 4], {
    points: { P: [-3.5, -3.5], Q: [3.5, 3.5], R: [-3.5, 3.5], S: [3.5, -3.5] },
    segments: [
      { from: 'P', to: 'Q', accent: true },
      { from: 'R', to: 'S', accent: true },
    ],
    labels: [
      { at: 'Q', text: 'y = x', dx: -34, dy: 4 },
      { at: 'R', text: 'y = −x', dx: 38, dy: 4 },
    ],
    hideNames: ['P', 'Q', 'R', 'S'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו המקום הגאומטרי במישור גאוס?`,
      hints: [
        String.raw`הציבו $z=x+yi$ וחשבו את $z^2$. מהו החלק הממשי של התוצאה?`,
        String.raw`$z^2=x^2-y^2+2xyi$. הדרישה היא $x^2-y^2=0$. פרקו לגורמים.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`שני הצירים: הציר הממשי והציר המדומה`,
          String.raw`הישר $y=x$ בלבד`,
          String.raw`מעגל שמרכזו בראשית הצירים`,
          String.raw`שני הישרים $y=x$ ו-$y=-x$`,
        ],
        correct: 3,
      },
      short: String.raw`$\operatorname{Re}(z^2)=x^2-y^2=0$, כלומר $(x-y)(x+y)=0$: שני הישרים $y=x$ ו-$y=-x$.`,
      full: [
        String.raw`מציבים $z=x+yi$: $z^2=(x+yi)^2=x^2+2xyi+y^2i^2=(x^2-y^2)+2xyi$.`,
        String.raw`החלק הממשי של $z^2$ הוא $x^2-y^2$. הדרישה: $x^2-y^2=0$.`,
        String.raw`מפרקים: $(x-y)(x+y)=0$, לכן $y=x$ או $y=-x$.`,
        String.raw`המקום הגאומטרי הוא שני הישרים $y=x$ ו-$y=-x$ (חוצי הרביעים).`,
        String.raw`דרך נוספת: הזווית של $z^2$ היא פי $2$ מהזווית של $z$. כדי ש-$z^2$ יהיה על הציר המדומה, הזווית של $z$ צריכה להיות $45^\circ$, $135^\circ$, $225^\circ$ או $315^\circ$. (שני הצירים מתקבלים בטעות אם דורשים שהחלק המדומה $2xy$ יתאפס.)`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cxx-5',
  level: 2,
  topicId: T,
  subtopicIds: [ARI, GAU],
  intro: String.raw`נתונה המשוואה $z^2-2\sqrt3\,z+4=0$, כאשר $z$ מספר מרוכב. נסמן ב-$z_1$ את הפתרון שהחלק המדומה שלו חיובי, וב-$z_2$ את הפתרון האחר. בשרטוט מסומנים על הציר הממשי המספרים $2\sqrt3$ ו-$4$ שבמשוואה. הזוויות במעלות.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 3.464, im: 0, label: '2√3' },
      { re: 4, im: 0, label: '4' },
    ],
    range: 4.6,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 1.732, im: 1, label: 'z₁', vector: true },
      { re: 1.732, im: -1, label: 'z₂', vector: true },
    ],
    circle: { r: 2, dashed: true },
    range: 2.6,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`פתרו את המשוואה, ומצאו את החלק המדומה של $z_1$.`,
      hints: [
        String.raw`השתמשו בנוסחת השורשים. מה מקבלים כשהדיסקרימיננטה שלילית?`,
        String.raw`$\Delta=(2\sqrt3)^2-4\cdot4=-4$, ו-$\sqrt{-4}=\pm2i$.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: 'sqrt(4*4-(2*sqrt(3))^2)/2' },
      short: String.raw`$\Delta=12-16=-4$, לכן $z=\dfrac{2\sqrt3\pm2i}{2}=\sqrt3\pm i$. החלק המדומה של $z_1$ הוא $1$.`,
      full: [
        String.raw`הדיסקרימיננטה: $\Delta=(-2\sqrt3)^2-4\cdot1\cdot4=12-16=-4$.`,
        String.raw`$\sqrt{-4}=\pm2i$, לכן $z=\dfrac{2\sqrt3\pm2i}{2}=\sqrt3\pm i$.`,
        String.raw`$z_1=\sqrt3+i$ ו-$z_2=\sqrt3-i$ (מספרים צמודים, כי מקדמי המשוואה ממשיים).`,
        String.raw`החלק המדומה של $z_1$ הוא $1$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`כתבו את $z_1$ בהצגה קוטבית $r\operatorname{cis}\theta$, $0^\circ\le\theta<360^\circ$. מצאו את $\theta$ (במעלות).`,
      hints: [
        String.raw`$r=|z_1|=\sqrt{x^2+y^2}$ ו-$\tan\theta=\dfrac{y}{x}$. באיזה רביע נמצא $z_1$?`,
        String.raw`$\tan\theta=\dfrac{1}{\sqrt3}$ והמספר ברביע הראשון.`,
      ],
      check: { kind: 'numeric', answer: 30, verify: 'arg((2*sqrt(3)+sqrt((2*sqrt(3))^2-16+0i))/2)*180/pi' },
      short: String.raw`$|z_1|=\sqrt{3+1}=2$ ו-$\tan\theta=\dfrac{1}{\sqrt3}$ ברביע הראשון: $z_1=2\operatorname{cis}30^\circ$, כלומר $\theta=30^\circ$.`,
      full: [
        String.raw`$z_1=\sqrt3+i$. ערך מוחלט: $r=\sqrt{(\sqrt3)^2+1^2}=\sqrt4=2$.`,
        String.raw`$\tan\theta=\dfrac{1}{\sqrt3}$, והמספר ברביע הראשון, לכן $\theta=30^\circ$.`,
        String.raw`$z_1=2\operatorname{cis}30^\circ$, ובהתאם $z_2=2\operatorname{cis}(-30^\circ)=2\operatorname{cis}330^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $z_1^{\,6}+z_2^{\,6}$.`,
      hints: [
        String.raw`השתמשו בהצגות הקוטביות של $z_1$ ושל $z_2$ ובמשפט דה-מואבר.`,
        String.raw`$z_1^{\,6}=2^6\operatorname{cis}180^\circ$ ו-$z_2^{\,6}=2^6\operatorname{cis}(-180^\circ)$. מהו כל אחד מהם?`,
      ],
      check: { kind: 'numeric', answer: -128, verify: 're((sqrt(3)+i)^6+(sqrt(3)-i)^6)' },
      short: String.raw`$z_1^{\,6}=64\operatorname{cis}180^\circ=-64$ וגם $z_2^{\,6}=64\operatorname{cis}(-180^\circ)=-64$, לכן הסכום הוא $-128$.`,
      full: [
        String.raw`לפי דה-מואבר: $z_1^{\,6}=(2\operatorname{cis}30^\circ)^6=2^6\operatorname{cis}180^\circ=64\cdot(-1)=-64$.`,
        String.raw`באותו אופן: $z_2^{\,6}=(2\operatorname{cis}(-30^\circ))^6=64\operatorname{cis}(-180^\circ)=-64$.`,
        String.raw`$z_1^{\,6}+z_2^{\,6}=-64+(-64)=-128$.`,
        String.raw`הערה: $z_2^{\,6}$ הוא הצמוד של $z_1^{\,6}$, ולכן הסכום חייב להיות ממשי: פעמיים החלק הממשי של $z_1^{\,6}$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cxx-6',
  level: 2,
  topicId: T,
  subtopicIds: [GEO, GAU],
  intro: String.raw`המספר המרוכב $z$ נע על המעגל $|z|=2$ (ראו שרטוט). מגדירים $w=(1+i)\cdot z+3$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 3, im: 0, label: '3' },
      { re: 1, im: 1, label: '1+i', vector: true },
    ],
    circle: { r: 2 },
    range: 4,
  },
  solutionDiagram: plane([-3, 6.5], [-3.5, 3.5], {
    points: { M: [3, 0], W: [5.828, 0], Z: [1.414, -1.414], O: [0, 0] },
    circles: [
      { center: [0, 0], radius: 2, dashed: true },
      { center: 'M', radius: 2.828 },
    ],
    segments: [{ from: 'O', to: 'Z', dashed: true }],
    labels: [
      { at: 'M', text: '3', dy: 14 },
      { at: 'W', text: 'w', dx: 10, dy: -10 },
      { at: 'Z', text: 'z', dx: 8, dy: 12 },
    ],
    hideNames: ['M', 'W', 'Z', 'O'],
    dots: ['M', 'W', 'Z'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו המקום הגאומטרי של הנקודות המייצגות את $w$?`,
      hints: [
        String.raw`בודדו: $w-3=(1+i)\cdot z$. מה אפשר לומר על $|w-3|$?`,
        String.raw`$|w-3|=|1+i|\cdot|z|$. חשבו את $|1+i|$, וזכרו ש-$|w-a|=R$ מתאר מעגל שמרכזו $a$ ורדיוסו $R$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`מעגל שמרכזו $3$ ורדיוסו $2\sqrt2$`,
          String.raw`מעגל שמרכזו $3$ ורדיוסו $2$`,
          String.raw`מעגל שמרכזו $3+3i$ ורדיוסו $2\sqrt2$`,
          String.raw`מעגל שמרכזו בראשית ורדיוסו $2\sqrt2$`,
        ],
        correct: 0,
      },
      short: String.raw`$|w-3|=|1+i|\cdot|z|=\sqrt2\cdot2=2\sqrt2$: מעגל שמרכזו $3$ ורדיוסו $2\sqrt2$.`,
      full: [
        String.raw`$w-3=(1+i)\cdot z$, לכן $|w-3|=|1+i|\cdot|z|$.`,
        String.raw`$|1+i|=\sqrt2$ ו-$|z|=2$, לכן $|w-3|=2\sqrt2$.`,
        String.raw`המשמעות הגאומטרית: המרחק של $w$ מהנקודה $3$ קבוע ושווה ל-$2\sqrt2$. זהו מעגל שמרכזו $3$ ורדיוסו $2\sqrt2$.`,
        String.raw`הסבר נוסף: הכפל ב-$1+i=\sqrt2\operatorname{cis}45^\circ$ מסובב את המעגל $|z|=2$ ב-$45^\circ$ ומגדיל אותו פי $\sqrt2$ (המרכז נשאר בראשית), וחיבור $3$ מזיז את המרכז לנקודה $3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו הערך הגדול ביותר של $|w|$? דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$|w|$ הוא המרחק של $w$ מהראשית. איזו נקודה על המעגל שמצאתם רחוקה ביותר מהראשית?`,
        String.raw`הנקודה הרחוקה ביותר נמצאת על הישר העובר דרך הראשית ודרך מרכז המעגל, מעבר למרכז: המרחק הוא מרחק המרכז מהראשית ועוד הרדיוס.`,
      ],
      check: { kind: 'numeric', answer: 5.82842712, verify: 'abs(3)+abs(1+i)*2' },
      short: String.raw`מרחק המרכז מהראשית ועוד הרדיוס: $3+2\sqrt2\approx5.83$.`,
      full: [
        String.raw`$|w|$ הוא המרחק של הנקודה $w$ מהראשית.`,
        String.raw`מרכז המעגל, הנקודה $3$, נמצא במרחק $3$ מהראשית, והרדיוס הוא $2\sqrt2$.`,
        String.raw`הנקודה הרחוקה ביותר מהראשית נמצאת על המשך הקטע מהראשית אל המרכז: $w=3+2\sqrt2$ (על הציר הממשי).`,
        String.raw`$|w|_{\max}=3+2\sqrt2\approx5.83$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור איזה $z$ מתקבל הערך הגדול ביותר של $|w|$? מצאו את הזווית של $z$ במעלות, בתחום $0^\circ\le\theta<360^\circ$.`,
      hints: [
        String.raw`בסעיף ב מצאתם את $w$ שבו מתקבל המקסימום. הציבו אותו בהגדרה $w=(1+i)z+3$ ובודדו את $z$.`,
        String.raw`$(1+i)\cdot z=2\sqrt2$. חלקו ב-$1+i=\sqrt2\operatorname{cis}45^\circ$: בחילוק הזוויות מתחסרות.`,
      ],
      check: { kind: 'numeric', answer: 315, verify: 'mod(arg(((abs(3)+abs(1+i)*2)-3)/(1+i))*180/pi+360, 360)' },
      short: String.raw`$(1+i)z=2\sqrt2$, לכן $z=\dfrac{2\sqrt2\operatorname{cis}0^\circ}{\sqrt2\operatorname{cis}45^\circ}=2\operatorname{cis}(-45^\circ)=2\operatorname{cis}315^\circ$. הזווית היא $315^\circ$.`,
      full: [
        String.raw`המקסימום מתקבל ב-$w=3+2\sqrt2$, כלומר $(1+i)\cdot z=w-3=2\sqrt2$.`,
        String.raw`בהצגה קוטבית: $2\sqrt2=2\sqrt2\operatorname{cis}0^\circ$ ו-$1+i=\sqrt2\operatorname{cis}45^\circ$.`,
        String.raw`$z=\dfrac{2\sqrt2\operatorname{cis}0^\circ}{\sqrt2\operatorname{cis}45^\circ}=2\operatorname{cis}(-45^\circ)=2\operatorname{cis}315^\circ$.`,
        String.raw`בהצגה אלגברית $z=\sqrt2-\sqrt2\,i$, ואכן $|z|=2$. הזווית המבוקשת היא $315^\circ$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cxx-7',
  level: 2,
  topicId: T,
  subtopicIds: [ARI, GAU],
  intro: String.raw`המספרים המרוכבים $z_1,z_2,z_3,\dots$ יוצרים סדרה הנדסית שמנתה $q$. נתון $z_1=2$ ו-$z_3=8i$ (ראו שרטוט), ונתון שהחלק הממשי של $q$ חיובי.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 2, im: 0, label: 'z₁' },
      { re: 0, im: 8, label: 'z₃' },
    ],
    range: 9,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 2, im: 0, label: 'z₁', vector: true },
      { re: 2.828, im: 2.828, label: 'z₂', vector: true },
      { re: 0, im: 8, label: 'z₃', vector: true },
    ],
    range: 9,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $|q|$.`,
      hints: [
        String.raw`בסדרה הנדסית $z_3=z_1\cdot q^2$. מהו $q^2$?`,
        String.raw`$q^2=4i$, ולכן $|q|^2=|4i|$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'sqrt(abs(8i/2))' },
      short: String.raw`$q^2=\dfrac{z_3}{z_1}=4i$, לכן $|q|^2=4$ ו-$|q|=2$.`,
      full: [
        String.raw`בסדרה הנדסית: $z_3=z_1\cdot q^2$, לכן $q^2=\dfrac{8i}{2}=4i$.`,
        String.raw`$|q^2|=|q|^2$, לכן $|q|^2=|4i|=4$.`,
        String.raw`$|q|=2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $z_2$, והקלידו את החלק הממשי שלו. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`צריך למצוא את $q$ מתוך $q^2=4i$. כתבו את $4i$ בהצגה קוטבית.`,
        String.raw`$4i=4\operatorname{cis}90^\circ$, לכן $q=2\operatorname{cis}45^\circ$ או $q=2\operatorname{cis}225^\circ$. לאיזה מהם חלק ממשי חיובי?`,
      ],
      check: { kind: 'numeric', answer: 2.82842712, verify: 're(2*sqrt(8i/2))' },
      short: String.raw`$q^2=4\operatorname{cis}90^\circ$ ו-$\operatorname{Re}q>0$, לכן $q=2\operatorname{cis}45^\circ=\sqrt2+\sqrt2\,i$ ו-$z_2=2q=2\sqrt2+2\sqrt2\,i$. החלק הממשי: $2\sqrt2\approx2.83$.`,
      full: [
        String.raw`$q^2=4i=4\operatorname{cis}90^\circ$.`,
        String.raw`השורשים הריבועיים: $q=2\operatorname{cis}45^\circ$ או $q=2\operatorname{cis}(45^\circ+180^\circ)=2\operatorname{cis}225^\circ$.`,
        String.raw`החלק הממשי של $q$ חיובי, לכן $q=2\operatorname{cis}45^\circ=2\left(\dfrac{\sqrt2}{2}+\dfrac{\sqrt2}{2}i\right)=\sqrt2+\sqrt2\,i$.`,
        String.raw`$z_2=z_1\cdot q=2(\sqrt2+\sqrt2\,i)=2\sqrt2+2\sqrt2\,i$.`,
        String.raw`החלק הממשי של $z_2$ הוא $2\sqrt2\approx2.83$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $z_5$.`,
      hints: [
        String.raw`$z_5=z_1\cdot q^4$. אפשר להיעזר ב-$q^2$ שכבר ידוע.`,
        String.raw`$q^4=(q^2)^2=(4i)^2$.`,
      ],
      check: { kind: 'numeric', answer: -32, verify: 're(2*sqrt(8i/2)^4)' },
      short: String.raw`$z_5=z_1\cdot q^4=2\cdot(4i)^2=2\cdot(-16)=-32$.`,
      full: [
        String.raw`$z_5=z_1\cdot q^4$.`,
        String.raw`$q^4=(q^2)^2=(4i)^2=16i^2=-16$.`,
        String.raw`$z_5=2\cdot(-16)=-32$.`,
        String.raw`בדיקה בהצגה קוטבית: $q^4=(2\operatorname{cis}45^\circ)^4=16\operatorname{cis}180^\circ=-16$. כל מעבר לאיבר הבא מסובב ב-$45^\circ$ ומכפיל את המרחק מהראשית ב-$2$, ואחרי ארבעה מעברים מגיעים לצד השלילי של הציר הממשי.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cxx-8',
  level: 2,
  topicId: T,
  subtopicIds: [GAU, ARI],
  intro: String.raw`נתון המספר המרוכב $z=1+\cos2\alpha+i\sin2\alpha$, כאשר $0^\circ<\alpha<90^\circ$. במישור גאוס $z$ מתקבל מחיבור המספר $1$ והמספר $\operatorname{cis}2\alpha$ שעל מעגל היחידה (בשרטוט מסומנים שני המחוברים, עבור זווית $\alpha$ כלשהי).`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 1, im: 0, label: '1', vector: true },
      { re: 0.342, im: 0.94, label: 'cis2α', vector: true },
    ],
    circle: { r: 1, dashed: true },
    range: 2.2,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 1, im: 0, label: '1', vector: true },
      { re: 0.5, im: 0.866, label: 'cis60°', vector: true },
      { re: 1.5, im: 0.866, label: 'z = √3·cis30°', vector: true },
    ],
    circle: { r: 1, dashed: true },
    range: 2.2,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו שההצגה הקוטבית של $z$ היא $z=2\cos\alpha\cdot\operatorname{cis}\alpha$.`,
      hints: [
        String.raw`היעזרו בזהויות של זווית כפולה כדי לכתוב את $1+\cos2\alpha$ ואת $\sin2\alpha$ בעזרת $\sin\alpha$ ו-$\cos\alpha$.`,
        String.raw`$1+\cos2\alpha=2\cos^2\alpha$ ו-$\sin2\alpha=2\sin\alpha\cos\alpha$. הוציאו גורם משותף, ובדקו שהגורם שלפני ה-$\operatorname{cis}$ חיובי.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$z=2\cos^2\alpha+2i\sin\alpha\cos\alpha=2\cos\alpha(\cos\alpha+i\sin\alpha)$, ו-$2\cos\alpha>0$ בתחום הנתון, לכן זו הצגה קוטבית.`,
      full: [
        String.raw`לפי $\cos2\alpha=2\cos^2\alpha-1$: $1+\cos2\alpha=2\cos^2\alpha$.`,
        String.raw`לפי $\sin2\alpha=2\sin\alpha\cos\alpha$: $z=2\cos^2\alpha+2i\sin\alpha\cos\alpha$.`,
        String.raw`מוציאים גורם משותף $2\cos\alpha$: $z=2\cos\alpha(\cos\alpha+i\sin\alpha)=2\cos\alpha\cdot\operatorname{cis}\alpha$.`,
        String.raw`בתחום $0^\circ<\alpha<90^\circ$ מתקיים $2\cos\alpha>0$, לכן זו אכן הצגה קוטבית: $|z|=2\cos\alpha$ והזווית של $z$ היא $\alpha$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון $|z|=\sqrt3$. מצאו את $\alpha$ (במעלות).`,
      hints: [
        String.raw`לפי סעיף א, $|z|=2\cos\alpha$.`,
        String.raw`פתרו $2\cos\alpha=\sqrt3$ בתחום $0^\circ<\alpha<90^\circ$.`,
      ],
      check: { kind: 'numeric', answer: 30, verify: 'acos(sqrt(3)/2)*180/pi' },
      short: String.raw`$2\cos\alpha=\sqrt3$, לכן $\cos\alpha=\dfrac{\sqrt3}{2}$ ו-$\alpha=30^\circ$.`,
      full: [
        String.raw`לפי סעיף א: $|z|=2\cos\alpha$.`,
        String.raw`$2\cos\alpha=\sqrt3$, לכן $\cos\alpha=\dfrac{\sqrt3}{2}$.`,
        String.raw`בתחום $0^\circ<\alpha<90^\circ$ הפתרון היחיד הוא $\alpha=30^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור ה-$\alpha$ שמצאתם, חשבו את $z^6$.`,
      hints: [
        String.raw`כתבו את $z$ בהצגה קוטבית עם המספרים שמצאתם, והשתמשו במשפט דה-מואבר.`,
        String.raw`$z=\sqrt3\operatorname{cis}30^\circ$, לכן $z^6=(\sqrt3)^6\operatorname{cis}180^\circ$.`,
      ],
      check: { kind: 'numeric', answer: -27, verify: 're((1+cos(60 deg)+i*sin(60 deg))^6)' },
      short: String.raw`$z=\sqrt3\operatorname{cis}30^\circ$, לכן $z^6=(\sqrt3)^6\operatorname{cis}180^\circ=-27$.`,
      full: [
        String.raw`עבור $\alpha=30^\circ$: $z=2\cos30^\circ\cdot\operatorname{cis}30^\circ=\sqrt3\operatorname{cis}30^\circ$.`,
        String.raw`לפי דה-מואבר: $z^6=(\sqrt3)^6\operatorname{cis}(6\cdot30^\circ)=27\operatorname{cis}180^\circ$.`,
        String.raw`$\operatorname{cis}180^\circ=-1$, לכן $z^6=-27$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cxx-9',
  level: 3,
  topicId: T,
  subtopicIds: [GAU, GEO],
  intro: String.raw`נתונה המשוואה $(z-3)^3=-8$, כאשר $z$ מספר מרוכב. בשרטוט מסומנים המספרים $3$ ו-$-8$. הזוויות במעלות, בתחום $0^\circ\le\theta<360^\circ$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 3, im: 0, label: '3' },
      { re: -8, im: 0, label: '−8' },
    ],
    range: 9,
  },
  solutionDiagram: plane([-1, 6], [-3, 3], {
    points: { M: [3, 0], A: [4, 1.732], B: [1, 0], C: [4, -1.732] },
    polygons: [['A', 'B', 'C']],
    circles: [{ center: 'M', radius: 2, dashed: true }],
    labels: [
      { at: 'M', text: '3', dx: 10, dy: 14 },
      { at: 'A', text: '4+√3i', dx: 26, dy: -8 },
      { at: 'B', text: '1', dx: -10, dy: 14 },
      { at: 'C', text: '4−√3i', dx: 26, dy: 12 },
    ],
    hideNames: ['M', 'A', 'B', 'C'],
    dots: ['M', 'A', 'B', 'C'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מציבים $u=z-3$ ומקבלים את המשוואה $u^3=-8$. מהן הזוויות של שלושת הפתרונות $u$?`,
      hints: [
        String.raw`כתבו את $-8$ בהצגה קוטבית. מהי הזווית של מספר ממשי שלילי?`,
        String.raw`$-8=8\operatorname{cis}180^\circ$. הזוויות של השורשים מסדר $3$ הן $\dfrac{180^\circ+360^\circ k}{3}$ עבור $k=0,1,2$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$0^\circ,\ 120^\circ,\ 240^\circ$`,
          String.raw`$30^\circ,\ 150^\circ,\ 270^\circ$`,
          String.raw`$60^\circ,\ 180^\circ,\ 300^\circ$`,
          String.raw`$90^\circ,\ 210^\circ,\ 330^\circ$`,
        ],
        correct: 2,
      },
      short: String.raw`$-8=8\operatorname{cis}180^\circ$, לכן $u=2\operatorname{cis}\dfrac{180^\circ+360^\circ k}{3}$: הזוויות $60^\circ,180^\circ,300^\circ$.`,
      full: [
        String.raw`$-8=8\operatorname{cis}180^\circ$.`,
        String.raw`$u=\sqrt[3]{8}\operatorname{cis}\dfrac{180^\circ+360^\circ k}{3}=2\operatorname{cis}(60^\circ+120^\circ k)$, עבור $k=0,1,2$.`,
        String.raw`הזוויות הן $60^\circ$, $180^\circ$ ו-$300^\circ$.`,
        String.raw`הזוויות $0^\circ,120^\circ,240^\circ$ מתאימות למשוואה $u^3=8$ (מספר חיובי), ולא ל-$u^3=-8$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`אחד מפתרונות המשוואה $(z-3)^3=-8$ הוא מספר ממשי. מצאו אותו.`,
      hints: [
        String.raw`איזה מהפתרונות $u$ הוא ממשי? זכרו ש-$z=u+3$.`,
        String.raw`$u=2\operatorname{cis}180^\circ=-2$.`,
      ],
      check: { kind: 'numeric', answer: 1, verify: '3+nthRoot(-8,3)' },
      short: String.raw`$u=2\operatorname{cis}180^\circ=-2$, לכן $z=u+3=1$.`,
      full: [
        String.raw`הפתרון $u=2\operatorname{cis}180^\circ=-2$ הוא ממשי.`,
        String.raw`$z=u+3=-2+3=1$.`,
        String.raw`בדיקה: $(1-3)^3=(-2)^3=-8$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הפתרון $z$ שנמצא ברביע הראשון, והקלידו את החלק המדומה שלו. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`כתבו את $u=2\operatorname{cis}60^\circ$ בהצגה אלגברית, ואז הוסיפו $3$.`,
        String.raw`$2\operatorname{cis}60^\circ=2\cos60^\circ+2i\sin60^\circ=1+\sqrt3\,i$.`,
      ],
      check: { kind: 'numeric', answer: 1.73205081, verify: 'im(3+abs(-8)^(1/3)*(cos(60 deg)+i*sin(60 deg)))' },
      short: String.raw`$u=2\operatorname{cis}60^\circ=1+\sqrt3\,i$, לכן $z=4+\sqrt3\,i$. החלק המדומה: $\sqrt3\approx1.73$.`,
      full: [
        String.raw`$u=2\operatorname{cis}60^\circ=2\left(\dfrac12+\dfrac{\sqrt3}{2}i\right)=1+\sqrt3\,i$.`,
        String.raw`$z=u+3=4+\sqrt3\,i$ (ברביע הראשון).`,
        String.raw`הפתרון השלישי: $u=2\operatorname{cis}300^\circ=1-\sqrt3\,i$, כלומר $z=4-\sqrt3\,i$ (ברביע הרביעי).`,
        String.raw`החלק המדומה של הפתרון שברביע הראשון הוא $\sqrt3\approx1.73$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`שלושת הפתרונות $z$ הם קודקודי משולש במישור גאוס. הוכיחו שהמשולש שווה-צלעות, וכתבו (בעזרת ערך מוחלט) את משוואת המעגל החוסם אותו.`,
      hints: [
        String.raw`התבוננו תחילה בשלושת הפתרונות $u$: מה משותף לערכים המוחלטים שלהם, ומה ההפרש בין הזוויות שלהם?`,
        String.raw`המעבר מ-$u$ ל-$z=u+3$ הוא הזזה ב-$3$ ימינה. הזזה שומרת על מרחקים, ומעבירה את המרכז מהראשית לנקודה $3$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`לשלושת ה-$u$ ערך מוחלט $2$ וזוויות בהפרשים של $120^\circ$: משולש שווה-צלעות החסום במעגל $|u|=2$. ההזזה ב-$3$ שומרת על הצורה, והמעגל החוסם הוא $|z-3|=2$.`,
      full: [
        String.raw`לשלושת הפתרונות $u$ אותו ערך מוחלט, $|u|=2$, לכן הם על מעגל שמרכזו בראשית ורדיוסו $2$.`,
        String.raw`ההפרש בין זוויות של פתרונות סמוכים הוא $120^\circ$, לכן שלוש הנקודות מחלקות את המעגל לשלוש קשתות שוות. מיתרים הנשענים על קשתות שוות שווים, ולכן המשולש שווה-צלעות.`,
        String.raw`$z=u+3$: כל נקודה זזה $3$ יחידות ימינה. הזזה שומרת על מרחקים, ולכן גם המשולש של הפתרונות $z$ שווה-צלעות.`,
        String.raw`מרכז המעגל החוסם זז מהראשית לנקודה $3$, והרדיוס נשאר $2$. משוואת המעגל החוסם: $|z-3|=2$.`,
        String.raw`אפשר לראות זאת גם ישירות מהמשוואה: $|z-3|^3=|-8|=8$, ולכן $|z-3|=2$ לכל פתרון.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המשולש. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`מצאו את אורך הצלע: המרחק בין שני הפתרונות הצמודים הוא $|z_1-z_2|$.`,
        String.raw`אורך הצלע הוא $2\sqrt3$. שטח משולש שווה-צלעות שצלעו $a$ הוא $\dfrac{\sqrt3}{4}a^2$.`,
      ],
      check: { kind: 'numeric', answer: 5.19615242, verify: '3*sqrt(3)/4*abs(-8)^(2/3)' },
      short: String.raw`צלע: $|(4+\sqrt3\,i)-(4-\sqrt3\,i)|=2\sqrt3$. שטח: $\dfrac{\sqrt3}{4}\cdot(2\sqrt3)^2=3\sqrt3\approx5.20$.`,
      full: [
        String.raw`אורך הצלע שבין $4+\sqrt3\,i$ ל-$4-\sqrt3\,i$: $|2\sqrt3\,i|=2\sqrt3$.`,
        String.raw`שטח משולש שווה-צלעות שצלעו $a$: $S=\dfrac{\sqrt3}{4}a^2$.`,
        String.raw`$S=\dfrac{\sqrt3}{4}\cdot(2\sqrt3)^2=\dfrac{\sqrt3}{4}\cdot12=3\sqrt3\approx5.20$.`,
        String.raw`דרך נוספת: בסיס $2\sqrt3$ (הצלע האנכית $x=4$) וגובה מהקודקוד $1$ אל הישר $x=4$ שאורכו $3$: $\dfrac{2\sqrt3\cdot3}{2}=3\sqrt3$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`חשבו את מכפלת שלושת פתרונות המשוואה.`,
      hints: [
        String.raw`התחילו ממכפלת שני הפתרונות הצמודים: $z\cdot\bar z=|z|^2$.`,
        String.raw`$(4+\sqrt3\,i)(4-\sqrt3\,i)=16+3$.`,
      ],
      check: { kind: 'numeric', answer: 19, verify: 're((3+2*exp(i*pi/3))*(3+2*exp(i*pi))*(3+2*exp(-i*pi/3)))' },
      short: String.raw`$(4+\sqrt3\,i)(4-\sqrt3\,i)=16+3=19$, והפתרון השלישי הוא $1$: המכפלה היא $19$.`,
      full: [
        String.raw`שני הפתרונות שאינם ממשיים צמודים זה לזה, לכן מכפלתם היא $|4+\sqrt3\,i|^2=4^2+(\sqrt3)^2=19$.`,
        String.raw`הפתרון השלישי הוא $1$, לכן מכפלת שלושת הפתרונות היא $19\cdot1=19$.`,
        String.raw`בדיקה: פותחים את המשוואה, $(z-3)^3+8=z^3-9z^2+27z-19=0$. במשוואה ממעלה שלישית שהמקדם המוביל שלה $1$, מכפלת הפתרונות שווה לנגדי של האיבר החופשי: $-(-19)=19$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cxx-10',
  level: 3,
  topicId: T,
  subtopicIds: [ARI, GAU, GEO],
  intro: String.raw`נתונה סדרה הנדסית $a_n$ של מספרים מרוכבים שמנתה $q$. נתון $a_1=1+i$ ו-$a_4=-8+8i$ (ראו שרטוט). הזוויות במעלות.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 1, im: 1, label: 'a₁' },
      { re: -8, im: 8, label: 'a₄' },
    ],
    range: 9,
  },
  solutionDiagram: plane([-9, 3.5], [-5, 9], {
    points: { A1: [1, 1], A2: [2, -2], A3: [-4, -4], A4: [-8, 8] },
    segments: [
      { from: 'A1', to: 'A2', accent: true },
      { from: 'A2', to: 'A3', accent: true },
      { from: 'A3', to: 'A4', accent: true },
    ],
    labels: [
      { at: 'A1', text: 'a₁', dx: 12, dy: -8 },
      { at: 'A2', text: 'a₂', dx: 12, dy: 12 },
      { at: 'A3', text: 'a₃', dx: -12, dy: 14 },
      { at: 'A4', text: 'a₄', dx: -12, dy: -8 },
    ],
    hideNames: ['A1', 'A2', 'A3', 'A4'],
    dots: ['A1', 'A2', 'A3', 'A4'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו $q^3$?`,
      hints: [
        String.raw`בסדרה הנדסית $a_4=a_1\cdot q^3$.`,
        String.raw`חשבו את המנה $\dfrac{-8+8i}{1+i}$: כפלו מונה ומכנה ב-$1-i$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$-8i$`, String.raw`$8i$`, String.raw`$-8$`, String.raw`$8+8i$`],
        correct: 1,
      },
      short: String.raw`$q^3=\dfrac{a_4}{a_1}=\dfrac{(-8+8i)(1-i)}{2}=\dfrac{16i}{2}=8i$.`,
      full: [
        String.raw`$a_4=a_1\cdot q^3$, לכן $q^3=\dfrac{-8+8i}{1+i}$.`,
        String.raw`כופלים בצמוד המכנה: $\dfrac{(-8+8i)(1-i)}{(1+i)(1-i)}=\dfrac{-8+8i+8i-8i^2}{2}=\dfrac{16i}{2}$.`,
        String.raw`$q^3=8i$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`יש שלושה ערכים אפשריים למנה $q$. מצאו את הערך שנמצא ברביע השני, והקלידו את החלק הממשי שלו. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`פתרו את המשוואה $q^3=8i$: כתבו את $8i$ בהצגה קוטבית.`,
        String.raw`$8i=8\operatorname{cis}90^\circ$, לכן $q=2\operatorname{cis}(30^\circ+120^\circ k)$ עבור $k=0,1,2$. איזו זווית נמצאת ברביע השני?`,
      ],
      check: { kind: 'numeric', answer: -1.73205081, verify: 're(((-8+8i)/(1+i))^(1/3)*exp(i*2*pi/3))' },
      short: String.raw`$q=2\operatorname{cis}(30^\circ+120^\circ k)$. ברביע השני: $q=2\operatorname{cis}150^\circ=-\sqrt3+i$. החלק הממשי: $-\sqrt3\approx-1.73$.`,
      full: [
        String.raw`$8i=8\operatorname{cis}90^\circ$.`,
        String.raw`$q=\sqrt[3]{8}\operatorname{cis}\dfrac{90^\circ+360^\circ k}{3}=2\operatorname{cis}(30^\circ+120^\circ k)$, עבור $k=0,1,2$.`,
        String.raw`שלושת הערכים: $2\operatorname{cis}30^\circ=\sqrt3+i$, $\ 2\operatorname{cis}150^\circ=-\sqrt3+i$, $\ 2\operatorname{cis}270^\circ=-2i$.`,
        String.raw`ברביע השני נמצא $q=-\sqrt3+i$, והחלק הממשי שלו הוא $-\sqrt3\approx-1.73$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מכאן ואילך נתון ש-$q$ הוא מספר מדומה טהור. חשבו את סכום ארבעת האיברים הראשונים בסדרה, והקלידו את החלק הממשי של הסכום.`,
      hints: [
        String.raw`מבין שלושת הערכים שמצאתם, המדומה הטהור הוא $q=-2i$.`,
        String.raw`חשבו את $a_2$ ואת $a_3$ על ידי כפל ב-$-2i$ וחברו, או השתמשו בנוסחה $S_4=\dfrac{a_1(q^4-1)}{q-1}$.`,
      ],
      check: { kind: 'numeric', answer: -9, verify: 're(sum(map([0,1,2,3], f(n)=(1+i)*(-2i)^n)))' },
      short: String.raw`$q=-2i$: $a_2=2-2i$, $a_3=-4-4i$, $a_4=-8+8i$. הסכום הוא $-9+3i$, והחלק הממשי שלו $-9$.`,
      full: [
        String.raw`המנה המדומה הטהורה היא $q=2\operatorname{cis}270^\circ=-2i$.`,
        String.raw`$a_2=(1+i)(-2i)=-2i-2i^2=2-2i$.`,
        String.raw`$a_3=(2-2i)(-2i)=-4i+4i^2=-4-4i$, ו-$a_4=(-4-4i)(-2i)=8i+8i^2=-8+8i$ (מתאים לנתון).`,
        String.raw`$S_4=(1+i)+(2-2i)+(-4-4i)+(-8+8i)=-9+3i$.`,
        String.raw`בדיקה בנוסחת הסכום: $q^4=(-2i)^4=16$, לכן $S_4=\dfrac{(1+i)\cdot15}{-2i-1}=\dfrac{15(1+i)(-1+2i)}{5}=3(-3+i)=-9+3i$. החלק הממשי הוא $-9$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את המרחק בין הנקודות המייצגות את $a_1$ ואת $a_2$ במישור גאוס. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`המרחק בין שתי נקודות במישור גאוס הוא הערך המוחלט של הפרש המספרים.`,
        String.raw`$a_2-a_1=(2-2i)-(1+i)$.`,
      ],
      check: { kind: 'numeric', answer: 3.16227766, verify: 'abs((1+i)*(-2i)-(1+i))' },
      short: String.raw`$|a_2-a_1|=|1-3i|=\sqrt{1+9}=\sqrt{10}\approx3.16$.`,
      full: [
        String.raw`$a_2-a_1=(2-2i)-(1+i)=1-3i$.`,
        String.raw`$|a_2-a_1|=\sqrt{1^2+(-3)^2}=\sqrt{10}\approx3.16$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מחברים בקטעים את הנקודות $a_1,a_2,a_3,a_4,a_5$ לפי הסדר, ומתקבל קו שבור בן ארבעה קטעים. הראו שאורכי הקטעים יוצרים סדרה הנדסית, וחשבו את אורך הקו השבור. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`בטאו את $a_{n+1}-a_n$ בעזרת $a_n$ ו-$q$. מה היחס בין אורכי שני קטעים עוקבים?`,
        String.raw`$a_{n+1}-a_n=a_n(q-1)$, לכן $\dfrac{|a_{n+2}-a_{n+1}|}{|a_{n+1}-a_n|}=\dfrac{|a_{n+1}|}{|a_n|}=|q|=2$.`,
        String.raw`סכמו סדרה הנדסית של ארבעה איברים, שאיברה הראשון $\sqrt{10}$ ומנתה $2$.`,
      ],
      check: {
        kind: 'numeric',
        answer: 47.4341649,
        verify: 'sum(map([0,1,2,3], f(n)=abs((1+i)*(-2i)^(n+1)-(1+i)*(-2i)^n)))',
      },
      short: String.raw`$|a_{n+1}-a_n|=|a_n|\cdot|q-1|$, ולכן אורכי הקטעים הם סדרה הנדסית שמנתה $|q|=2$: $\sqrt{10}(1+2+4+8)=15\sqrt{10}\approx47.43$.`,
      full: [
        String.raw`$a_{n+1}-a_n=a_nq-a_n=a_n(q-1)$, לכן אורך הקטע ה-$n$ הוא $d_n=|a_n|\cdot|q-1|$.`,
        String.raw`$\dfrac{d_{n+1}}{d_n}=\dfrac{|a_{n+1}|}{|a_n|}=|q|=|-2i|=2$. היחס קבוע, ולכן אורכי הקטעים יוצרים סדרה הנדסית שמנתה $2$.`,
        String.raw`האיבר הראשון הוא $d_1=|a_2-a_1|=\sqrt{10}$ (סעיף ד).`,
        String.raw`סכום ארבעת הקטעים: $\dfrac{\sqrt{10}(2^4-1)}{2-1}=15\sqrt{10}\approx47.43$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cxx-11',
  level: 3,
  topicId: T,
  subtopicIds: [GEO, ARI, GAU],
  intro: String.raw`נתון המקום הגאומטרי של כל המספרים המרוכבים $z=x+yi$ המקיימים $|z-6|=2|z|$: המרחק של $z$ מהנקודה $6$ גדול פי $2$ ממרחקו מהראשית $O$. בשרטוט מסומנים הראשית והמספר $6$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 0, im: 0, label: 'O' },
      { re: 6, im: 0, label: '6' },
    ],
    range: 7,
  },
  solutionDiagram: plane([-7, 7], [-5, 5], {
    points: { M: [-2, 0], P: [0, 3.464], T: [6, 0], A: [2, 0] },
    circles: [{ center: 'M', radius: 4 }],
    segments: [
      { from: 'M', to: 'P', label: '4' },
      { from: 'P', to: 'T', accent: true },
    ],
    angles: [{ at: 'P', from: 'M', to: 'T', right: true }],
    labels: [
      { at: 'M', text: '−2', dy: 14 },
      { at: 'P', text: 'z₁ = 2√3i', dx: 34, dy: -12 },
      { at: 'T', text: '6', dy: 14 },
      { at: 'A', text: '2', dx: 8, dy: 14 },
    ],
    hideNames: ['M', 'P', 'T', 'A'],
    dots: ['M', 'P', 'T', 'A'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו שהמקום הגאומטרי הוא המעגל $(x+2)^2+y^2=16$.`,
      hints: [
        String.raw`הציבו $z=x+yi$ וכתבו את שני הערכים המוחלטים בעזרת שורשים. העלו את שני האגפים בריבוע.`,
        String.raw`מקבלים $(x-6)^2+y^2=4(x^2+y^2)$. פתחו, כנסו איברים וחלקו ב-$3$, ואז השלימו לריבוע.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$(x-6)^2+y^2=4(x^2+y^2)$ נותן $x^2+y^2+4x-12=0$, ובהשלמה לריבוע $(x+2)^2+y^2=16$: מעגל שמרכזו $-2$ ורדיוסו $4$.`,
      full: [
        String.raw`$|z-6|=\sqrt{(x-6)^2+y^2}$ ו-$|z|=\sqrt{x^2+y^2}$.`,
        String.raw`שני האגפים אי-שליליים, לכן אפשר להעלות בריבוע: $(x-6)^2+y^2=4(x^2+y^2)$.`,
        String.raw`פותחים: $x^2-12x+36+y^2=4x^2+4y^2$, כלומר $3x^2+3y^2+12x-36=0$.`,
        String.raw`מחלקים ב-$3$: $x^2+y^2+4x-12=0$.`,
        String.raw`משלימים לריבוע: $(x+2)^2-4+y^2-12=0$, כלומר $(x+2)^2+y^2=16$. זהו מעגל שמרכזו $(-2,0)$ ורדיוסו $4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את המספר הממשי החיובי השייך למקום הגאומטרי.`,
      hints: [
        String.raw`מספר ממשי נמצא על הציר הממשי: הציבו $y=0$ במשוואת המעגל.`,
        String.raw`$(x+2)^2=16$ נותן שני ערכים של $x$. בחרו את החיובי.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'root("abs(x-6)-2*abs(x)", 0, 6)' },
      short: String.raw`$y=0$: $(x+2)^2=16$, לכן $x=2$ או $x=-6$. החיובי הוא $2$ (ואכן $|2-6|=4=2\cdot|2|$).`,
      full: [
        String.raw`מציבים $y=0$: $(x+2)^2=16$.`,
        String.raw`$x+2=\pm4$, לכן $x=2$ או $x=-6$.`,
        String.raw`המספר הממשי החיובי הוא $z=2$.`,
        String.raw`בדיקה בתנאי המקורי: $|2-6|=4$ ו-$2\cdot|2|=4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`$z_1$ הוא המספר המדומה הטהור השייך למקום הגאומטרי שהחלק המדומה שלו חיובי, ו-$m$ הוא המספר שמייצג את מרכז המעגל. כתבו את ההפרש $z_1-m$ בהצגה קוטבית, ומצאו את הזווית שלו (במעלות).`,
      hints: [
        String.raw`מספר מדומה טהור נמצא על הציר המדומה: הציבו $x=0$ במשוואת המעגל כדי למצוא את $z_1$.`,
        String.raw`$z_1=2\sqrt3\,i$ ו-$m=-2$, לכן $z_1-m=2+2\sqrt3\,i$. מהם הערך המוחלט והזווית שלו?`,
      ],
      check: { kind: 'numeric', answer: 60, verify: 'arg(i*sqrt(16-(0+2)^2)-(-2))*180/pi' },
      short: String.raw`$x=0$: $y^2=12$, לכן $z_1=2\sqrt3\,i$. $z_1-m=2+2\sqrt3\,i=4\operatorname{cis}60^\circ$: הזווית היא $60^\circ$.`,
      full: [
        String.raw`מציבים $x=0$: $4+y^2=16$, לכן $y^2=12$ ו-$y=\pm2\sqrt3$. החלק המדומה חיובי: $z_1=2\sqrt3\,i$.`,
        String.raw`מרכז המעגל: $m=-2$. ההפרש: $z_1-m=2+2\sqrt3\,i$ (הווקטור מהמרכז אל $z_1$).`,
        String.raw`ערך מוחלט: $\sqrt{4+12}=4$, כצפוי, שכן זהו רדיוס המעגל.`,
        String.raw`$\tan\theta=\dfrac{2\sqrt3}{2}=\sqrt3$ והמספר ברביע הראשון, לכן $\theta=60^\circ$: $z_1-m=4\operatorname{cis}60^\circ$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מעבירים משיק למעגל בנקודה $z_1$. המשיק חותך את הציר הממשי בנקודה המייצגת את המספר $t$. מצאו את $t$.`,
      hints: [
        String.raw`המשיק מאונך לרדיוס בנקודת ההשקה. מהו שיפוע הרדיוס מהמרכז אל $z_1$?`,
        String.raw`שיפוע הרדיוס הוא $\tan60^\circ=\sqrt3$, לכן שיפוע המשיק הוא $-\dfrac{1}{\sqrt3}$. כתבו את משוואת המשיק דרך $(0,2\sqrt3)$ והציבו $y=0$.`,
      ],
      check: { kind: 'numeric', answer: 6, verify: 'root("(x-0)*(0-(-2))+(0-2*sqrt(3))*(2*sqrt(3)-0)", 0, 10)' },
      short: String.raw`שיפוע הרדיוס $\sqrt3$, שיפוע המשיק $-\dfrac{1}{\sqrt3}$: $y=-\dfrac{1}{\sqrt3}x+2\sqrt3$. עבור $y=0$ מקבלים $x=6$, כלומר $t=6$.`,
      full: [
        String.raw`שיפוע הרדיוס מ-$(-2,0)$ אל $(0,2\sqrt3)$: $\dfrac{2\sqrt3-0}{0-(-2)}=\sqrt3$.`,
        String.raw`המשיק מאונך לרדיוס, לכן שיפועו $-\dfrac{1}{\sqrt3}$.`,
        String.raw`משוואת המשיק דרך $(0,2\sqrt3)$: $y=-\dfrac{1}{\sqrt3}x+2\sqrt3$.`,
        String.raw`חיתוך עם הציר הממשי, $y=0$: $\dfrac{x}{\sqrt3}=2\sqrt3$, לכן $x=6$.`,
        String.raw`$t=6$: המשיק עובר בדיוק דרך הנקודה $6$ שבהגדרת המקום הגאומטרי.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המשולש שקודקודיו הם מרכז המעגל, הנקודה $z_1$ והנקודה $t$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`שניים מהקודקודים נמצאים על הציר הממשי. מהו הגובה לצלע הזאת?`,
        String.raw`הבסיס הוא הקטע שבין $-2$ ל-$6$, והגובה הוא החלק המדומה של $z_1$.`,
      ],
      check: { kind: 'numeric', answer: 13.8564065, verify: '0.5*abs(im(conj(2*sqrt(3)*i-(-2))*(6-(-2))))' },
      short: String.raw`בסיס על הציר הממשי באורך $6-(-2)=8$ וגובה $2\sqrt3$: $S=\dfrac{8\cdot2\sqrt3}{2}=8\sqrt3\approx13.86$.`,
      full: [
        String.raw`הקודקודים: $(-2,0)$, $(0,2\sqrt3)$ ו-$(6,0)$.`,
        String.raw`הצלע שבין $(-2,0)$ ל-$(6,0)$ מונחת על הציר הממשי, ואורכה $8$.`,
        String.raw`הגובה לצלע זו הוא המרחק של $z_1$ מהציר הממשי: $2\sqrt3$.`,
        String.raw`$S=\dfrac{8\cdot2\sqrt3}{2}=8\sqrt3\approx13.86$.`,
        String.raw`דרך נוספת: המשולש ישר-זווית ב-$z_1$ (רדיוס ומשיק). הניצבים: הרדיוס $4$ וקטע המשיק $|6-2\sqrt3\,i|=\sqrt{36+12}=4\sqrt3$, ולכן $S=\dfrac{4\cdot4\sqrt3}{2}=8\sqrt3$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cxx-12',
  level: 3,
  topicId: T,
  subtopicIds: [GAU, ARI, GEO],
  intro: String.raw`נתון $z=\operatorname{cis}\theta=\cos\theta+i\sin\theta$, כאשר $0^\circ<\theta<180^\circ$, ומגדירים $w=\dfrac{1+z}{1-z}$. בשרטוט מסומנים על מעגל היחידה המספרים $1$, $-1$ ו-$z$ (עבור זווית $\theta$ כלשהי). הזוויות במעלות.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 1, im: 0, label: '1' },
      { re: -1, im: 0, label: '−1' },
      { re: 0.643, im: 0.766, label: 'z', vector: true },
    ],
    circle: { r: 1 },
    range: 1.5,
  },
  solutionDiagram: {
    kind: 'geo',
    points: { A: [1, 0], B: [-1, 0], Z: [0.5, 0.866], O: [0, 0] },
    polygons: [['A', 'B', 'Z']],
    circles: [{ center: 'O', radius: 1, dashed: true }],
    angles: [{ at: 'Z', from: 'B', to: 'A', right: true }],
    labels: [
      { at: 'A', text: '1', dx: 12, dy: 4 },
      { at: 'B', text: '−1', dx: -14, dy: 4 },
      { at: 'Z', text: 'z = cis60°', dx: 30, dy: -10 },
    ],
    hideNames: ['A', 'B', 'Z', 'O'],
    dots: ['A', 'B', 'Z'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו ש-$w=\dfrac{\sin\theta}{1-\cos\theta}\cdot i$, ובפרט ש-$w$ הוא מספר מדומה טהור.`,
      hints: [
        String.raw`כדי לחלק ב-$1-z$ כפלו מונה ומכנה בצמוד שלו, $1-\bar z$.`,
        String.raw`$z$ על מעגל היחידה, לכן $z\cdot\bar z=1$. במונה מקבלים $z-\bar z$, ובמכנה $|1-z|^2$.`,
        String.raw`$z-\bar z=2i\sin\theta$ ו-$|1-z|^2=(1-\cos\theta)^2+\sin^2\theta$. פשטו בעזרת $\sin^2\theta+\cos^2\theta=1$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`כופלים ב-$1-\bar z$: המונה $z-\bar z=2i\sin\theta$ (כי $z\bar z=1$) והמכנה $|1-z|^2=2-2\cos\theta$, לכן $w=\dfrac{\sin\theta}{1-\cos\theta}\,i$.`,
      full: [
        String.raw`כופלים מונה ומכנה בצמוד המכנה: $w=\dfrac{(1+z)(1-\bar z)}{(1-z)(1-\bar z)}$.`,
        String.raw`המונה: $(1+z)(1-\bar z)=1-\bar z+z-z\bar z$. מכיוון ש-$|z|=1$, $z\bar z=1$, ונשאר $z-\bar z=2i\sin\theta$.`,
        String.raw`המכנה: $(1-z)(1-\bar z)=|1-z|^2=(1-\cos\theta)^2+\sin^2\theta=1-2\cos\theta+\cos^2\theta+\sin^2\theta=2-2\cos\theta$.`,
        String.raw`$w=\dfrac{2i\sin\theta}{2(1-\cos\theta)}=\dfrac{\sin\theta}{1-\cos\theta}\cdot i$. (המכנה שונה מאפס כי $\theta\neq0^\circ$.)`,
        String.raw`המקדם של $i$ ממשי, ובתחום $0^\circ<\theta<180^\circ$ הוא חיובי, לכן $w$ מדומה טהור.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`לאיזה ביטוי שווה $\dfrac{\sin\theta}{1-\cos\theta}$ לכל $\theta$ בתחום?`,
      hints: [
        String.raw`כתבו $\theta=2\cdot\dfrac{\theta}{2}$ והשתמשו בזהויות של זווית כפולה.`,
        String.raw`$\sin\theta=2\sin\dfrac{\theta}{2}\cos\dfrac{\theta}{2}$ ו-$1-\cos\theta=2\sin^2\dfrac{\theta}{2}$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`$\tan\dfrac{\theta}{2}$`,
          String.raw`$2\cot\theta$`,
          String.raw`$\cot\dfrac{\theta}{2}$`,
          String.raw`$\tan\theta$`,
        ],
        correct: 2,
      },
      short: String.raw`$\dfrac{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}}{2\sin^2\frac{\theta}{2}}=\cot\dfrac{\theta}{2}$, כלומר $w=i\cot\dfrac{\theta}{2}$.`,
      full: [
        String.raw`לפי $\sin2\alpha=2\sin\alpha\cos\alpha$ עם $\alpha=\dfrac{\theta}{2}$: $\sin\theta=2\sin\dfrac{\theta}{2}\cos\dfrac{\theta}{2}$.`,
        String.raw`לפי $\cos2\alpha=1-2\sin^2\alpha$: $1-\cos\theta=2\sin^2\dfrac{\theta}{2}$.`,
        String.raw`$\dfrac{\sin\theta}{1-\cos\theta}=\dfrac{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}}{2\sin^2\frac{\theta}{2}}=\dfrac{\cos\frac{\theta}{2}}{\sin\frac{\theta}{2}}=\cot\dfrac{\theta}{2}$.`,
        String.raw`לכן $w=i\cdot\cot\dfrac{\theta}{2}$. (הביטוי $\tan\dfrac{\theta}{2}$ שווה ל-$\dfrac{\sin\theta}{1+\cos\theta}$, עם סימן פלוס במכנה.)`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון $\theta=120^\circ$. חשבו את החלק המדומה של $w$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הציבו $\theta=120^\circ$ בתוצאה של סעיף א או של סעיף ב.`,
        String.raw`$w=i\cot60^\circ$.`,
      ],
      check: { kind: 'numeric', answer: 0.577350269, verify: 'im((1+exp(i*2*pi/3))/(1-exp(i*2*pi/3)))' },
      short: String.raw`$w=i\cot60^\circ=\dfrac{\sqrt3}{3}\,i$. החלק המדומה: $\dfrac{\sqrt3}{3}\approx0.58$.`,
      full: [
        String.raw`לפי סעיף ב: $w=i\cot\dfrac{120^\circ}{2}=i\cot60^\circ$.`,
        String.raw`$\cot60^\circ=\dfrac{1}{\tan60^\circ}=\dfrac{1}{\sqrt3}=\dfrac{\sqrt3}{3}$.`,
        String.raw`בדיקה לפי סעיף א: $\dfrac{\sin120^\circ}{1-\cos120^\circ}=\dfrac{\frac{\sqrt3}{2}}{1+\frac12}=\dfrac{\sqrt3}{3}$.`,
        String.raw`החלק המדומה של $w$ הוא $\dfrac{\sqrt3}{3}\approx0.58$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מתבוננים במשולש שקודקודיו הם הנקודות המייצגות את $1$, את $-1$ ואת $z$. מה נובע מכך ש-$w$ מדומה טהור?`,
      hints: [
        String.raw`$1+z=z-(-1)$ הוא הווקטור מהנקודה $-1$ אל $z$, ו-$1-z$ הוא הווקטור מ-$z$ אל $1$. מה אומרת המנה שלהם על הזווית שביניהם?`,
        String.raw`הזווית של מנה היא הפרש הזוויות. למספר מדומה טהור זווית של $90^\circ$ או $270^\circ$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`המשולש ישר-זווית, והזווית הישרה בקודקוד $z$`,
          String.raw`המשולש ישר-זווית, והזווית הישרה בקודקוד $1$`,
          String.raw`המשולש שווה-צלעות`,
          String.raw`המשולש שווה-שוקיים, וקודקוד הראש שלו ב-$z$`,
        ],
        correct: 0,
      },
      short: String.raw`הזווית בין הווקטורים $z-(-1)$ ו-$1-z$ היא $\arg w=90^\circ$, לכן הצלעות היוצאות מ-$z$ מאונכות: זווית ישרה ב-$z$ (זווית היקפית הנשענת על קוטר).`,
      full: [
        String.raw`$1+z=z-(-1)$ מייצג את הווקטור מ-$-1$ אל $z$, ו-$1-z$ מייצג את הווקטור מ-$z$ אל $1$.`,
        String.raw`$\arg w=\arg(1+z)-\arg(1-z)$ היא הזווית בין שני הווקטורים. $w$ מדומה טהור עם מקדם חיובי, לכן $\arg w=90^\circ$.`,
        String.raw`שני הווקטורים מאונכים, כלומר הצלעות של המשולש הנפגשות בקודקוד $z$ מאונכות זו לזו.`,
        String.raw`המשולש ישר-זווית, והזווית הישרה בקודקוד $z$. זה מתאים למשפט: הקטע שבין $-1$ ל-$1$ הוא קוטר של מעגל היחידה, וזווית היקפית הנשענת על קוטר היא ישרה.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`נתון ש-$w$ הוא פתרון של המשוואה $u^4=9$. מצאו את $\theta$ (במעלות).`,
      hints: [
        String.raw`הציבו $w=i\cot\dfrac{\theta}{2}$ במשוואה. מהו $i^4$?`,
        String.raw`מקבלים $\cot^4\dfrac{\theta}{2}=9$. בתחום הנתון $0^\circ<\dfrac{\theta}{2}<90^\circ$, ולכן $\cot\dfrac{\theta}{2}$ חיובי.`,
      ],
      check: { kind: 'numeric', answer: 60, verify: '2*acot(9^(1/4))*180/pi' },
      short: String.raw`$w^4=i^4\cot^4\dfrac{\theta}{2}=\cot^4\dfrac{\theta}{2}=9$, לכן $\cot\dfrac{\theta}{2}=\sqrt3$, $\dfrac{\theta}{2}=30^\circ$ ו-$\theta=60^\circ$.`,
      full: [
        String.raw`$w^4=\left(i\cot\dfrac{\theta}{2}\right)^4=i^4\cdot\cot^4\dfrac{\theta}{2}=\cot^4\dfrac{\theta}{2}$, כי $i^4=1$.`,
        String.raw`$\cot^4\dfrac{\theta}{2}=9$, לכן $\cot^2\dfrac{\theta}{2}=3$ (ריבוע של מספר ממשי אינו שלילי).`,
        String.raw`$0^\circ<\dfrac{\theta}{2}<90^\circ$, לכן $\cot\dfrac{\theta}{2}>0$ ו-$\cot\dfrac{\theta}{2}=\sqrt3$, כלומר $\tan\dfrac{\theta}{2}=\dfrac{1}{\sqrt3}$.`,
        String.raw`$\dfrac{\theta}{2}=30^\circ$, לכן $\theta=60^\circ$. (אז $w=\sqrt3\,i$, אחד מארבעת הפתרונות $\pm\sqrt3,\ \pm\sqrt3\,i$ של $u^4=9$.)`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`עבור ה-$\theta$ שמצאתם בסעיף ה, חשבו את שטח המשולש שקודקודיו $1$, $-1$ ו-$z$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`הצלע שבין $-1$ ל-$1$ מונחת על הציר הממשי. מהו הגובה אליה?`,
        String.raw`הגובה הוא החלק המדומה של $z$, כלומר $\sin60^\circ$.`,
      ],
      check: { kind: 'numeric', answer: 0.866025404, verify: '0.5*abs(im(conj(1-(-1))*(exp(i*pi/3)-(-1))))' },
      short: String.raw`בסיס $2$ וגובה $\sin60^\circ=\dfrac{\sqrt3}{2}$: $S=\dfrac{2\cdot\frac{\sqrt3}{2}}{2}=\dfrac{\sqrt3}{2}\approx0.87$.`,
      full: [
        String.raw`$z=\operatorname{cis}60^\circ=\dfrac12+\dfrac{\sqrt3}{2}i$.`,
        String.raw`הצלע שבין $-1$ ל-$1$ מונחת על הציר הממשי, ואורכה $2$. הגובה אליה הוא החלק המדומה של $z$: $\dfrac{\sqrt3}{2}$.`,
        String.raw`$S=\dfrac{2\cdot\frac{\sqrt3}{2}}{2}=\dfrac{\sqrt3}{2}\approx0.87$.`,
        String.raw`דרך נוספת, לפי סעיף ד: הניצבים הם $|z-1|=1$ ו-$|z+1|=\sqrt3$, ולכן $S=\dfrac{1\cdot\sqrt3}{2}=\dfrac{\sqrt3}{2}$.`,
      ],
    },
  ],
};

export const complexBagrutMix: ExerciseSet = {
  id: 'complex-bagrut-mix',
  questionnaire: '35582',
  title: 'מספרים מרוכבים: סט מסכם',
  topicIds: ['complex-numbers'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
