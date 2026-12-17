import type { Exercise, ExerciseSet } from './types';

/**
 * סט: הצגה קוטבית ומשפט דה-מואבר (שאלון 35582, שאלה 3).
 * מעבר בין הצגה אלגברית לקוטבית, כפל, חילוק וחזקות בהצגה קוטבית, שורשי יחידה ושורשים של מספר מרוכב,
 * ושילוב עם זהויות טריגונומטריות ועם סדרה הנדסית.
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * כל הזוויות במעלות, בסימון cis. בשרטוט השאלה מסומנים רק הנתונים; השורשים והתוצאות מופיעים בשרטוט הפתרון.
 */

const T = 'complex-numbers';
const ARI = 'complex-arithmetic';
const GAUSS = 'complex-gauss-demoivre';
const GEO = 'complex-geometry';

const R3 = Math.sqrt(3);
const R2 = Math.SQRT2;
const cis = (r: number, deg: number, label?: string, vector?: boolean) => ({
  re: Number((r * Math.cos((deg * Math.PI) / 180)).toFixed(6)),
  im: Number((r * Math.sin((deg * Math.PI) / 180)).toFixed(6)),
  ...(label ? { label } : {}),
  ...(vector ? { vector } : {}),
});

const e1: Exercise = {
  id: 'cxp-1',
  level: 1,
  topicId: T,
  subtopicIds: [GAUSS],
  intro: String.raw`נתון המספר המרוכב $z=-2\sqrt{3}+2i$ (ראו שרטוט). בהצגה קוטבית כותבים $z=r\operatorname{cis}\theta=r(\cos\theta+i\sin\theta)$, כאשר $r>0$ ו-$0^\circ\le\theta<360^\circ$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: -2 * R3, im: 2, label: 'z' }],
    range: 5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [{ re: -2 * R3, im: 2, label: 'z = 4cis150°', vector: true }],
    circle: { r: 4, dashed: true },
    range: 5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי ההצגה הקוטבית של $z$?`,
      hints: [
        String.raw`$r=|z|=\sqrt{x^2+y^2}$, ו-$\tan\theta=\dfrac{y}{x}$.`,
        String.raw`$\tan\theta=\dfrac{2}{-2\sqrt{3}}=-\dfrac{1}{\sqrt{3}}$. למשוואה הזאת שני פתרונות בין $0^\circ$ ל-$360^\circ$; בדקו באיזה רביע נמצא $z$ (חלק ממשי שלילי, חלק מדומה חיובי).`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$4\operatorname{cis}30^\circ$`, String.raw`$4\operatorname{cis}330^\circ$`, String.raw`$4\operatorname{cis}150^\circ$`, String.raw`$4\operatorname{cis}120^\circ$`],
        correct: 2,
      },
      short: String.raw`$r=\sqrt{12+4}=4$, $\tan\theta=-\frac{1}{\sqrt3}$ ו-$z$ ברביע השני, לכן $\theta=150^\circ$: $z=4\operatorname{cis}150^\circ$.`,
      full: [
        String.raw`הערך המוחלט: $r=\sqrt{(-2\sqrt3)^2+2^2}=\sqrt{12+4}=4$.`,
        String.raw`הזווית: $\tan\theta=\dfrac{2}{-2\sqrt3}=-\dfrac{1}{\sqrt3}$, ולכן $\theta=150^\circ$ או $\theta=330^\circ$.`,
        String.raw`החלק הממשי שלילי והחלק המדומה חיובי, כלומר $z$ ברביע השני, ולכן $\theta=150^\circ$.`,
        String.raw`$z=4\operatorname{cis}150^\circ$. בדיקה: $4\cos150^\circ=-2\sqrt3$ ו-$4\sin150^\circ=2$. ✓`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cxp-2',
  level: 1,
  topicId: T,
  subtopicIds: [GAUSS],
  intro: String.raw`נתון המספר המרוכב $z=6\operatorname{cis}240^\circ$ (הזווית במעלות). המספר נמצא על המעגל שמרכזו בראשית ורדיוסו $6$ (ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [{ re: 6, im: 0, label: '6' }],
    circle: { r: 6, dashed: true },
    range: 7.5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 6, im: 0, label: '6' },
      cis(6, 240, 'z = −3 − 3√3·i', true),
    ],
    circle: { r: 6, dashed: true },
    range: 7.5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כתבו את $z$ בהצגה אלגברית $z=x+yi$, ומצאו את החלק המדומה $y$.`,
      hints: [
        String.raw`$r\operatorname{cis}\theta=r\cos\theta+i\cdot r\sin\theta$.`,
        String.raw`$240^\circ=180^\circ+60^\circ$, זווית ברביע השלישי: גם הקוסינוס וגם הסינוס שליליים.`,
      ],
      check: { kind: 'numeric', answer: -5.196152423, verify: '6*sin(240*pi/180)' },
      short: String.raw`$z=6\cos240^\circ+6i\sin240^\circ=-3-3\sqrt3\,i$, ולכן $y=-3\sqrt3\approx-5.20$.`,
      full: [
        String.raw`$z=6(\cos240^\circ+i\sin240^\circ)$.`,
        String.raw`$\cos240^\circ=-\cos60^\circ=-\dfrac12$ ו-$\sin240^\circ=-\sin60^\circ=-\dfrac{\sqrt3}{2}$.`,
        String.raw`$z=6\cdot\left(-\dfrac12\right)+6\cdot\left(-\dfrac{\sqrt3}{2}\right)i=-3-3\sqrt3\,i$.`,
        String.raw`החלק המדומה: $y=-3\sqrt3\approx-5.20$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cxp-3',
  level: 1,
  topicId: T,
  subtopicIds: [GAUSS],
  intro: String.raw`נתונים המספרים המרוכבים $z_1=3\operatorname{cis}200^\circ$ ו-$z_2=2\operatorname{cis}250^\circ$ (הזוויות במעלות; ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [cis(3, 200, 'z₁'), cis(2, 250, 'z₂')],
    range: 4,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [cis(3, 200, 'z₁'), cis(2, 250, 'z₂'), { re: 0, im: 6, label: 'z₁·z₂ = 6i', vector: true }],
    range: 7,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`המכפלה $z_1\cdot z_2$ נכתבת בצורה $r\operatorname{cis}\theta$, כאשר $0^\circ\le\theta<360^\circ$. מצאו את $\theta$ (במעלות).`,
      hints: [
        String.raw`בכפל מספרים בהצגה קוטבית מכפילים את הערכים המוחלטים ומחברים את הזוויות.`,
        String.raw`סכום הזוויות גדול מ-$360^\circ$. הפחיתו סיבוב שלם כדי לחזור לתחום המבוקש.`,
      ],
      check: { kind: 'numeric', answer: 90, verify: 'mod(200+250, 360)' },
      short: String.raw`$z_1z_2=3\cdot2\operatorname{cis}(200^\circ+250^\circ)=6\operatorname{cis}450^\circ=6\operatorname{cis}90^\circ$, כלומר $\theta=90^\circ$.`,
      full: [
        String.raw`$r_1\operatorname{cis}\alpha\cdot r_2\operatorname{cis}\beta=r_1r_2\operatorname{cis}(\alpha+\beta)$.`,
        String.raw`$z_1z_2=3\cdot2\operatorname{cis}(200^\circ+250^\circ)=6\operatorname{cis}450^\circ$.`,
        String.raw`$450^\circ-360^\circ=90^\circ$, ולכן $z_1z_2=6\operatorname{cis}90^\circ$ ו-$\theta=90^\circ$.`,
        String.raw`כלומר המכפלה היא המספר המדומה הטהור $6i$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cxp-4',
  level: 1,
  topicId: T,
  subtopicIds: [GAUSS],
  intro: String.raw`נתון המספר המרוכב $z=\sqrt2\operatorname{cis}75^\circ$ (הזווית במעלות; ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [cis(R2, 75, 'z')],
    range: 2,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [cis(R2, 75, 'z'), cis(16, 240, 'z⁸ = 16cis240°', true)],
    range: 18,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $z^8$ ומצאו את החלק הממשי שלו.`,
      hints: [
        String.raw`משפט דה-מואבר: $(r\operatorname{cis}\theta)^n=r^n\operatorname{cis}(n\theta)$.`,
        String.raw`$(\sqrt2)^8=2^4$, והזווית $8\cdot75^\circ$ גדולה מ-$360^\circ$: הפחיתו סיבוב שלם ואז עברו להצגה אלגברית.`,
      ],
      check: { kind: 'numeric', answer: -8, verify: 're((sqrt(2)*exp(i*75*pi/180))^8)' },
      short: String.raw`$z^8=(\sqrt2)^8\operatorname{cis}600^\circ=16\operatorname{cis}240^\circ=-8-8\sqrt3\,i$, החלק הממשי $-8$.`,
      full: [
        String.raw`לפי משפט דה-מואבר: $z^8=(\sqrt2)^8\operatorname{cis}(8\cdot75^\circ)=16\operatorname{cis}600^\circ$.`,
        String.raw`$600^\circ-360^\circ=240^\circ$, ולכן $z^8=16\operatorname{cis}240^\circ$.`,
        String.raw`$z^8=16\cos240^\circ+16i\sin240^\circ=16\cdot\left(-\dfrac12\right)+16\cdot\left(-\dfrac{\sqrt3}{2}\right)i=-8-8\sqrt3\,i$.`,
        String.raw`החלק הממשי של $z^8$ הוא $-8$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cxp-5',
  level: 2,
  topicId: T,
  subtopicIds: [GAUSS],
  intro: String.raw`נתון המספר המרוכב $z=-1+\sqrt3\,i$ (ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [{ re: -1, im: R3, label: 'z' }],
    range: 3,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: -1, im: R3, label: 'z = 2cis120°' },
      cis(4, 240, 'z²'),
      { re: 8, im: 0, label: 'z³ = 8', vector: true },
    ],
    range: 9,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כתבו את $z$ בהצגה קוטבית $r\operatorname{cis}\theta$, $0^\circ\le\theta<360^\circ$. מצאו את $\theta$ (במעלות).`,
      hints: [
        String.raw`$r=\sqrt{x^2+y^2}$ ו-$\tan\theta=\dfrac yx$. שימו לב לרביע.`,
        String.raw`$\tan\theta=-\sqrt3$, והמספר ברביע השני.`,
      ],
      check: { kind: 'numeric', answer: 120, verify: 'arg(-1+sqrt(3)*i)*180/pi' },
      short: String.raw`$r=\sqrt{1+3}=2$, $\tan\theta=-\sqrt3$ ברביע השני: $\theta=120^\circ$, כלומר $z=2\operatorname{cis}120^\circ$.`,
      full: [
        String.raw`$r=\sqrt{(-1)^2+(\sqrt3)^2}=\sqrt4=2$.`,
        String.raw`$\tan\theta=\dfrac{\sqrt3}{-1}=-\sqrt3$, ולכן $\theta=120^\circ$ או $\theta=300^\circ$.`,
        String.raw`$z$ ברביע השני (ממשי שלילי, מדומה חיובי), ולכן $\theta=120^\circ$.`,
        String.raw`$z=2\operatorname{cis}120^\circ$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $z^5$ ומצאו את החלק הממשי שלו.`,
      hints: [
        String.raw`השתמשו בהצגה הקוטבית מסעיף א ובמשפט דה-מואבר.`,
        String.raw`$z^5=2^5\operatorname{cis}(5\cdot120^\circ)$. הפחיתו $360^\circ$ מהזווית ועברו להצגה אלגברית.`,
      ],
      check: { kind: 'numeric', answer: -16, verify: 're((-1+sqrt(3)*i)^5)' },
      short: String.raw`$z^5=32\operatorname{cis}600^\circ=32\operatorname{cis}240^\circ=-16-16\sqrt3\,i$, החלק הממשי $-16$.`,
      full: [
        String.raw`$z^5=(2\operatorname{cis}120^\circ)^5=2^5\operatorname{cis}600^\circ=32\operatorname{cis}600^\circ$.`,
        String.raw`$600^\circ-360^\circ=240^\circ$: $z^5=32\operatorname{cis}240^\circ$.`,
        String.raw`$z^5=32\cdot\left(-\dfrac12\right)+32\cdot\left(-\dfrac{\sqrt3}{2}\right)i=-16-16\sqrt3\,i$.`,
        String.raw`החלק הממשי הוא $-16$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את ה-$n$ הטבעי הקטן ביותר שעבורו $z^n$ הוא מספר ממשי.`,
      hints: [
        String.raw`מספר מרוכב הוא ממשי כאשר הזווית שלו היא כפולה שלמה של $180^\circ$.`,
        String.raw`הזווית של $z^n$ היא $120^\circ\cdot n$. בדקו $n=1,2,3,\dots$`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'lcm(120, 180)/120' },
      short: String.raw`צריך ש-$120^\circ n$ תהיה כפולה של $180^\circ$; הקטן ביותר הוא $n=3$ ($z^3=8\operatorname{cis}360^\circ=8$).`,
      full: [
        String.raw`$z^n=2^n\operatorname{cis}(120^\circ n)$.`,
        String.raw`$z^n$ ממשי כאשר $\sin(120^\circ n)=0$, כלומר $120^\circ n=180^\circ k$ עבור $k$ שלם, כלומר $2n=3k$.`,
        String.raw`$n=1$: זווית $120^\circ$, לא ממשי. $n=2$: זווית $240^\circ$, לא ממשי. $n=3$: זווית $360^\circ$, ממשי.`,
        String.raw`$n=3$, ואכן $z^3=2^3\operatorname{cis}360^\circ=8$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cxp-6',
  level: 2,
  topicId: T,
  subtopicIds: [GAUSS],
  intro: String.raw`נתונה המשוואה $z^6=1$. פתרונותיה הם שורשי היחידה מסדר $6$, וכולם נמצאים על מעגל היחידה (ראו שרטוט; מסומן הפתרון $z=1$).`,
  diagram: {
    kind: 'complex',
    points: [{ re: 1, im: 0, label: '1' }],
    circle: { r: 1, dashed: true },
    range: 1.5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      cis(1, 0, 'cis0°'),
      cis(1, 60, 'cis60°'),
      cis(1, 120, 'cis120°', true),
      cis(1, 180, 'cis180°'),
      cis(1, 240, 'cis240°'),
      cis(1, 300, 'cis300°'),
    ],
    circle: { r: 1, dashed: true },
    range: 1.5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`אחד מפתרונות המשוואה נמצא ברביע השני (לא על הצירים). מצאו את הזווית שלו במעלות, בתחום $0^\circ\le\theta<360^\circ$.`,
      hints: [
        String.raw`כתבו $1=1\operatorname{cis}(360^\circ k)$ והציבו $z=r\operatorname{cis}\theta$ במשוואה.`,
        String.raw`מתקבל $r=1$ ו-$6\theta=360^\circ k$, כלומר $\theta=60^\circ k$ עבור $k=0,1,\dots,5$. איזו מהזוויות נמצאת בין $90^\circ$ ל-$180^\circ$?`,
      ],
      check: { kind: 'numeric', answer: 120, verify: '2*360/6' },
      short: String.raw`$\theta=60^\circ k$, $k=0,\dots,5$; ברביע השני רק $\theta=120^\circ$.`,
      full: [
        String.raw`מציבים $z=r\operatorname{cis}\theta$: $r^6\operatorname{cis}(6\theta)=1\operatorname{cis}(360^\circ k)$.`,
        String.raw`$r^6=1$ ולכן $r=1$; $6\theta=360^\circ k$ ולכן $\theta=60^\circ k$.`,
        String.raw`עבור $k=0,1,\dots,5$ מקבלים שישה פתרונות שונים: $0^\circ,60^\circ,120^\circ,180^\circ,240^\circ,300^\circ$.`,
        String.raw`ברביע השני ($90^\circ<\theta<180^\circ$) נמצאת רק $\theta=120^\circ$: הפתרון $\operatorname{cis}120^\circ=-\frac12+\frac{\sqrt3}{2}i$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו סכום ששת פתרונות המשוואה?`,
      hints: [
        String.raw`סדרו את הפתרונות בזוגות של מספרים נגדיים: הזוויות של כל זוג נבדלות ב-$180^\circ$.`,
        String.raw`$\operatorname{cis}(\theta+180^\circ)=-\operatorname{cis}\theta$. אפשר גם לראות את הפתרונות כסדרה הנדסית שמנתה $\operatorname{cis}60^\circ$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$1$`, String.raw`$0$`, String.raw`$6$`, String.raw`$-1$`],
        correct: 1,
      },
      short: String.raw`הפתרונות מתחלקים לשלושה זוגות של נגדיים ($\operatorname{cis}\theta$ ו-$\operatorname{cis}(\theta+180^\circ)$), לכן הסכום $0$.`,
      full: [
        String.raw`הפתרונות: $\operatorname{cis}0^\circ,\operatorname{cis}60^\circ,\operatorname{cis}120^\circ,\operatorname{cis}180^\circ,\operatorname{cis}240^\circ,\operatorname{cis}300^\circ$.`,
        String.raw`$\operatorname{cis}(\theta+180^\circ)=-\operatorname{cis}\theta$, ולכן $\operatorname{cis}0^\circ+\operatorname{cis}180^\circ=0$, $\operatorname{cis}60^\circ+\operatorname{cis}240^\circ=0$, $\operatorname{cis}120^\circ+\operatorname{cis}300^\circ=0$.`,
        String.raw`סכום כל הפתרונות הוא $0$.`,
        String.raw`דרך נוספת: הפתרונות הם סדרה הנדסית עם $a_1=1$ ומנה $q=\operatorname{cis}60^\circ$, ולכן הסכום $\dfrac{q^6-1}{q-1}=\dfrac{1-1}{q-1}=0$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`סרטטו את ששת הפתרונות במישור גאוס. איזה מצולע יוצרות הנקודות, ומה אורך הצלע שלו? נמקו.`,
      hints: [
        String.raw`כל הפתרונות על מעגל היחידה, והזווית בין כל שני פתרונות סמוכים שווה.`,
        String.raw`הזווית המרכזית בין שני פתרונות סמוכים היא $60^\circ$. איזה משולש יוצרים שני רדיוסים שהזווית ביניהם $60^\circ$?`,
      ],
      check: { kind: 'self' },
      short: String.raw`הנקודות על מעגל היחידה בהפרשים של $60^\circ$: משושה משוכלל שצלעו $1$ (כל משולש מרכזי שווה צלעות).`,
      full: [
        String.raw`לכל הפתרונות ערך מוחלט $1$, ולכן כולם על מעגל היחידה.`,
        String.raw`הזוויות הן $0^\circ,60^\circ,\dots,300^\circ$: הזווית המרכזית בין כל שני פתרונות סמוכים היא $60^\circ$, ולכן הנקודות מחלקות את המעגל לשש קשתות שוות והן קודקודי משושה משוכלל.`,
        String.raw`המשולש שקודקודיו הראשית ושני פתרונות סמוכים הוא שווה שוקיים (שני רדיוסים באורך $1$) עם זווית ראש $60^\circ$, ולכן הוא שווה צלעות.`,
        String.raw`אורך צלע המשושה הוא $1$. (ראו את שרטוט הפתרון.)`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cxp-7',
  level: 2,
  topicId: T,
  subtopicIds: [GAUSS],
  intro: String.raw`נתונה המשוואה $z^3=-8i$ (ראו שרטוט; מסומן המספר $-8i$). הזוויות במעלות.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 0, im: -8, label: '−8i' }],
    range: 9,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [cis(2, 90, '2cis90° = 2i', true), cis(2, 210, '2cis210°', true), cis(2, 330, '2cis330°', true)],
    circle: { r: 2, dashed: true },
    range: 3,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`לכל פתרונות המשוואה אותו ערך מוחלט. מצאו אותו.`,
      hints: [
        String.raw`כתבו את $-8i$ בהצגה קוטבית: מה הערך המוחלט שלו?`,
        String.raw`אם $z=r\operatorname{cis}\theta$ אז $|z^3|=r^3$. השוו ל-$|-8i|$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'nthRoot(abs(-8*i), 3)' },
      short: String.raw`$|-8i|=8$, ולכן $r^3=8$ ו-$r=2$.`,
      full: [
        String.raw`$-8i$ נמצא על החלק השלילי של הציר המדומה: $-8i=8\operatorname{cis}270^\circ$.`,
        String.raw`מציבים $z=r\operatorname{cis}\theta$: $r^3\operatorname{cis}(3\theta)=8\operatorname{cis}270^\circ$.`,
        String.raw`השוואת ערכים מוחלטים: $r^3=8$, ולכן $r=2$ ($r$ ממשי חיובי).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`אחד הפתרונות נמצא ברביע השלישי. מצאו את הזווית שלו במעלות, בתחום $0^\circ\le\theta<360^\circ$.`,
      hints: [
        String.raw`השוו זוויות: $3\theta=270^\circ+360^\circ k$.`,
        String.raw`$\theta=90^\circ+120^\circ k$ עבור $k=0,1,2$. איזו זווית נמצאת בין $180^\circ$ ל-$270^\circ$?`,
      ],
      check: { kind: 'numeric', answer: 210, verify: '(270+360)/3' },
      short: String.raw`$\theta=90^\circ+120^\circ k$: $90^\circ,210^\circ,330^\circ$; ברביע השלישי $\theta=210^\circ$.`,
      full: [
        String.raw`$3\theta=270^\circ+360^\circ k$, ולכן $\theta=90^\circ+120^\circ k$.`,
        String.raw`$k=0$: $\theta=90^\circ$. $k=1$: $\theta=210^\circ$. $k=2$: $\theta=330^\circ$. (עבור $k=3$ חוזרים ל-$90^\circ$.)`,
        String.raw`הפתרונות: $2\operatorname{cis}90^\circ$, $2\operatorname{cis}210^\circ$, $2\operatorname{cis}330^\circ$.`,
        String.raw`ברביע השלישי ($180^\circ<\theta<270^\circ$): $\theta=210^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את החלק הממשי של הפתרון שנמצא ברביע הרביעי.`,
      hints: [
        String.raw`הפתרון ברביע הרביעי הוא זה שהזווית שלו בין $270^\circ$ ל-$360^\circ$.`,
        String.raw`עברו להצגה אלגברית: $2\operatorname{cis}330^\circ=2\cos330^\circ+2i\sin330^\circ$.`,
      ],
      check: { kind: 'numeric', answer: 1.732050808, verify: '2*cos((270+2*360)/3*pi/180)' },
      short: String.raw`$2\operatorname{cis}330^\circ=\sqrt3-i$, החלק הממשי $\sqrt3\approx1.73$.`,
      full: [
        String.raw`הפתרון ברביע הרביעי: $z=2\operatorname{cis}330^\circ$.`,
        String.raw`$\cos330^\circ=\cos30^\circ=\dfrac{\sqrt3}{2}$, $\sin330^\circ=-\sin30^\circ=-\dfrac12$.`,
        String.raw`$z=2\cdot\dfrac{\sqrt3}{2}+2\cdot\left(-\dfrac12\right)i=\sqrt3-i$. החלק הממשי: $\sqrt3\approx1.73$.`,
        String.raw`שלושת הפתרונות בהצגה אלגברית: $2i$, $-\sqrt3-i$, $\sqrt3-i$. בדיקה לראשון: $(2i)^3=8i^3=-8i$. ✓`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cxp-8',
  level: 2,
  topicId: T,
  subtopicIds: [GAUSS, ARI],
  intro: String.raw`נתון המספר המרוכב $z=\cos\theta+i\sin\theta$, מספר על מעגל היחידה (ראו שרטוט). בשאלה זו מחשבים את $z^3$ בשתי דרכים ומקבלים זהות טריגונומטרית.`,
  diagram: {
    kind: 'complex',
    points: [cis(1, 35, 'z = cisθ', true)],
    circle: { r: 1, dashed: true },
    range: 1.5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`פתחו את $(\cos\theta+i\sin\theta)^3$ לפי הנוסחה $(a+b)^3=a^3+3a^2b+3ab^2+b^3$. מהו החלק הממשי של התוצאה?`,
      hints: [
        String.raw`הציבו $a=\cos\theta$, $b=i\sin\theta$ וחשבו כל איבר בנפרד.`,
        String.raw`$(i\sin\theta)^2=-\sin^2\theta$ ו-$(i\sin\theta)^3=-i\sin^3\theta$. אילו איברים ממשיים?`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\cos^3\theta+3\cos\theta\sin^2\theta$`, String.raw`$3\cos^2\theta\sin\theta-\sin^3\theta$`, String.raw`$\cos^3\theta-\sin^3\theta$`, String.raw`$\cos^3\theta-3\cos\theta\sin^2\theta$`],
        correct: 3,
      },
      short: String.raw`$(\cos\theta+i\sin\theta)^3=\cos^3\theta-3\cos\theta\sin^2\theta+i(3\cos^2\theta\sin\theta-\sin^3\theta)$; החלק הממשי $\cos^3\theta-3\cos\theta\sin^2\theta$.`,
      full: [
        String.raw`$(\cos\theta+i\sin\theta)^3=\cos^3\theta+3\cos^2\theta\cdot i\sin\theta+3\cos\theta\cdot(i\sin\theta)^2+(i\sin\theta)^3$.`,
        String.raw`$(i\sin\theta)^2=i^2\sin^2\theta=-\sin^2\theta$ ו-$(i\sin\theta)^3=i^3\sin^3\theta=-i\sin^3\theta$.`,
        String.raw`מתקבל: $\cos^3\theta-3\cos\theta\sin^2\theta+i\left(3\cos^2\theta\sin\theta-\sin^3\theta\right)$.`,
        String.raw`החלק הממשי: $\cos^3\theta-3\cos\theta\sin^2\theta$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`היעזרו במשפט דה-מואבר ובסעיף א, והוכיחו את הזהות $\cos3\theta=4\cos^3\theta-3\cos\theta$.`,
      hints: [
        String.raw`לפי דה-מואבר, $(\cos\theta+i\sin\theta)^3=\cos3\theta+i\sin3\theta$. השוו חלקים ממשיים.`,
        String.raw`החליפו $\sin^2\theta=1-\cos^2\theta$ בביטוי מסעיף א.`,
      ],
      check: { kind: 'self' },
      short: String.raw`השוואת חלקים ממשיים: $\cos3\theta=\cos^3\theta-3\cos\theta(1-\cos^2\theta)=4\cos^3\theta-3\cos\theta$.`,
      full: [
        String.raw`לפי משפט דה-מואבר: $(\cos\theta+i\sin\theta)^3=\cos3\theta+i\sin3\theta$.`,
        String.raw`שני מספרים מרוכבים שווים רק אם חלקיהם הממשיים שווים, ולכן לפי סעיף א: $\cos3\theta=\cos^3\theta-3\cos\theta\sin^2\theta$.`,
        String.raw`מציבים $\sin^2\theta=1-\cos^2\theta$: $\cos3\theta=\cos^3\theta-3\cos\theta(1-\cos^2\theta)=\cos^3\theta-3\cos\theta+3\cos^3\theta$.`,
        String.raw`$\cos3\theta=4\cos^3\theta-3\cos\theta$. מ.ש.ל.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון $\cos\theta=\dfrac13$. מצאו את החלק הממשי של $z^3$.`,
      hints: [
        String.raw`החלק הממשי של $z^3$ הוא $\cos3\theta$.`,
        String.raw`הציבו $\cos\theta=\frac13$ בזהות מסעיף ב.`,
      ],
      check: { kind: 'numeric', answer: -0.851851852, verify: 'cos(3*acos(1/3))' },
      short: String.raw`$\cos3\theta=4\cdot\frac1{27}-3\cdot\frac13=\frac4{27}-1=-\frac{23}{27}\approx-0.85$.`,
      full: [
        String.raw`$z^3=\cos3\theta+i\sin3\theta$, ולכן החלק הממשי של $z^3$ הוא $\cos3\theta$.`,
        String.raw`לפי סעיף ב: $\cos3\theta=4\cos^3\theta-3\cos\theta=4\cdot\left(\dfrac13\right)^3-3\cdot\dfrac13$.`,
        String.raw`$=\dfrac4{27}-1=-\dfrac{23}{27}\approx-0.85$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cxp-9',
  level: 3,
  topicId: T,
  subtopicIds: [GAUSS, GEO],
  intro: String.raw`נתונה המשוואה $z^4=-8+8\sqrt3\,i$ (ראו שרטוט; מסומן המספר $w=-8+8\sqrt3\,i$). הזוויות במעלות, בתחום $0^\circ\le\theta<360^\circ$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: -8, im: 8 * R3, label: 'w' }],
    range: 17,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [cis(2, 30, '2cis30°', true), cis(2, 120, '2cis120°', true), cis(2, 210, '2cis210°', true), cis(2, 300, '2cis300°', true)],
    circle: { r: 2, dashed: true },
    range: 3,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי ההצגה הקוטבית של $w=-8+8\sqrt3\,i$?`,
      hints: [
        String.raw`$|w|=\sqrt{8^2+(8\sqrt3)^2}$, ו-$\tan\theta=\dfrac{8\sqrt3}{-8}$.`,
        String.raw`$\tan\theta=-\sqrt3$ ו-$w$ ברביע השני.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$16\operatorname{cis}60^\circ$`, String.raw`$16\operatorname{cis}120^\circ$`, String.raw`$16\operatorname{cis}150^\circ$`, String.raw`$8\operatorname{cis}120^\circ$`],
        correct: 1,
      },
      short: String.raw`$|w|=\sqrt{64+192}=16$, $\tan\theta=-\sqrt3$ ברביע השני: $w=16\operatorname{cis}120^\circ$.`,
      full: [
        String.raw`$|w|=\sqrt{(-8)^2+(8\sqrt3)^2}=\sqrt{64+192}=\sqrt{256}=16$.`,
        String.raw`$\tan\theta=\dfrac{8\sqrt3}{-8}=-\sqrt3$, ולכן $\theta=120^\circ$ או $\theta=300^\circ$.`,
        String.raw`$w$ ברביע השני, ולכן $\theta=120^\circ$: $w=16\operatorname{cis}120^\circ$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`פתרו את המשוואה. מצאו את הזווית (במעלות) של הפתרון שנמצא ברביע הראשון.`,
      hints: [
        String.raw`הציבו $z=r\operatorname{cis}\theta$ והשוו ערכים מוחלטים וזוויות: $r^4=16$, $4\theta=120^\circ+360^\circ k$.`,
        String.raw`$\theta=30^\circ+90^\circ k$ עבור $k=0,1,2,3$.`,
      ],
      check: { kind: 'numeric', answer: 30, verify: 'arg(-8+8*sqrt(3)*i)*180/pi/4' },
      short: String.raw`$r=2$, $\theta=30^\circ+90^\circ k$: הפתרונות $2\operatorname{cis}30^\circ,2\operatorname{cis}120^\circ,2\operatorname{cis}210^\circ,2\operatorname{cis}300^\circ$; ברביע הראשון $\theta=30^\circ$.`,
      full: [
        String.raw`$r^4\operatorname{cis}(4\theta)=16\operatorname{cis}120^\circ$.`,
        String.raw`$r^4=16$ ולכן $r=2$. $4\theta=120^\circ+360^\circ k$ ולכן $\theta=30^\circ+90^\circ k$.`,
        String.raw`$k=0,1,2,3$: $\theta=30^\circ,120^\circ,210^\circ,300^\circ$.`,
        String.raw`הפתרונות: $2\operatorname{cis}30^\circ$, $2\operatorname{cis}120^\circ$, $2\operatorname{cis}210^\circ$, $2\operatorname{cis}300^\circ$. ברביע הראשון: $\theta=30^\circ$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`כתבו בהצגה אלגברית את הפתרון שנמצא ברביע השני, ומצאו את החלק הממשי שלו.`,
      hints: [
        String.raw`הפתרון ברביע השני הוא $2\operatorname{cis}120^\circ$.`,
        String.raw`$\cos120^\circ=-\frac12$, $\sin120^\circ=\frac{\sqrt3}{2}$.`,
      ],
      check: { kind: 'numeric', answer: -1, verify: '2*cos((120+360)/4*pi/180)' },
      short: String.raw`$2\operatorname{cis}120^\circ=-1+\sqrt3\,i$, החלק הממשי $-1$.`,
      full: [
        String.raw`הפתרון ברביע השני: $z=2\operatorname{cis}120^\circ$.`,
        String.raw`$z=2\cos120^\circ+2i\sin120^\circ=2\cdot\left(-\dfrac12\right)+2\cdot\dfrac{\sqrt3}{2}i=-1+\sqrt3\,i$.`,
        String.raw`החלק הממשי הוא $-1$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`ארבעת הפתרונות הם קודקודי מרובע במישור גאוס. הסבירו מדוע המרובע הוא ריבוע, וחשבו את שטחו.`,
      hints: [
        String.raw`כל הפתרונות על מעגל שרדיוסו $2$, והזווית בין פתרונות סמוכים היא $90^\circ$.`,
        String.raw`אלכסוני המרובע הם קטרים של המעגל, והם מאונכים זה לזה. שטח מרובע שאלכסוניו מאונכים הוא מחצית מכפלת האלכסונים.`,
      ],
      check: { kind: 'numeric', answer: 8, verify: '(2*nthRoot(16, 4))^2/2' },
      short: String.raw`האלכסונים הם שני קטרים מאונכים באורך $4$, לכן המרובע ריבוע ושטחו $\frac{4\cdot4}{2}=8$.`,
      full: [
        String.raw`לכל הפתרונות ערך מוחלט $2$: הם על מעגל שמרכזו בראשית ורדיוסו $2$.`,
        String.raw`הזוויות $30^\circ,120^\circ,210^\circ,300^\circ$ נבדלות ב-$90^\circ$. פתרונות שזוויותיהם נבדלות ב-$180^\circ$ הם נגדיים, ולכן שני האלכסונים עוברים בראשית: הם קטרים באורך $4$.`,
        String.raw`האלכסונים שווים, חוצים זה את זה ומאונכים זה לזה (זווית $90^\circ$ ביניהם), ולכן המרובע הוא ריבוע.`,
        String.raw`שטח הריבוע: $\dfrac{d_1\cdot d_2}{2}=\dfrac{4\cdot4}{2}=8$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את מכפלת ארבעת הפתרונות, ומצאו את החלק הממשי שלה.`,
      hints: [
        String.raw`בכפל בהצגה קוטבית מכפילים ערכים מוחלטים ומחברים זוויות.`,
        String.raw`הערך המוחלט של המכפלה $2^4$, והזווית $30^\circ+120^\circ+210^\circ+300^\circ$. הפחיתו $360^\circ$.`,
      ],
      check: {
        kind: 'numeric',
        answer: 8,
        verify: 're(2*exp(i*30*pi/180) * 2*exp(i*120*pi/180) * 2*exp(i*210*pi/180) * 2*exp(i*300*pi/180))',
      },
      short: String.raw`המכפלה $16\operatorname{cis}660^\circ=16\operatorname{cis}300^\circ=8-8\sqrt3\,i$, החלק הממשי $8$.`,
      full: [
        String.raw`ערך מוחלט: $2\cdot2\cdot2\cdot2=16$.`,
        String.raw`זווית: $30^\circ+120^\circ+210^\circ+300^\circ=660^\circ$, ו-$660^\circ-360^\circ=300^\circ$.`,
        String.raw`המכפלה: $16\operatorname{cis}300^\circ=16\cdot\dfrac12+16\cdot\left(-\dfrac{\sqrt3}{2}\right)i=8-8\sqrt3\,i$.`,
        String.raw`החלק הממשי הוא $8$. (שימו לב: המכפלה שווה ל-$-w$.)`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cxp-10',
  level: 3,
  topicId: T,
  subtopicIds: [GAUSS, ARI],
  intro: String.raw`נתונה סדרה הנדסית $a_n$ של מספרים מרוכבים: האיבר הראשון $a_1=i$ והמנה $q=1+i$ (ראו שרטוט). הזוויות במעלות.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 0, im: 1, label: 'a₁ = i' },
      { re: 1, im: 1, label: 'q' },
    ],
    range: 2,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 0, im: 1, label: 'a₁' },
      { re: -1, im: 1, label: 'a₂' },
      { re: -2, im: 0, label: 'a₃', vector: true },
      { re: -2, im: -2, label: 'a₄' },
      { re: 0, im: -4, label: 'a₅' },
      { re: 4, im: -4, label: 'a₆' },
    ],
    range: 5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי ההצגה הקוטבית של המנה $q$?`,
      hints: [
        String.raw`$|q|=\sqrt{1^2+1^2}$ ו-$\tan\theta=1$, ברביע הראשון.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$\sqrt2\operatorname{cis}45^\circ$`, String.raw`$2\operatorname{cis}45^\circ$`, String.raw`$\sqrt2\operatorname{cis}90^\circ$`, String.raw`$\operatorname{cis}45^\circ$`],
        correct: 0,
      },
      short: String.raw`$|q|=\sqrt2$, $\tan\theta=1$ ברביע הראשון: $q=\sqrt2\operatorname{cis}45^\circ$.`,
      full: [
        String.raw`$|q|=\sqrt{1^2+1^2}=\sqrt2$.`,
        String.raw`$\tan\theta=\dfrac11=1$ ו-$q$ ברביע הראשון, ולכן $\theta=45^\circ$.`,
        String.raw`$q=\sqrt2\operatorname{cis}45^\circ$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $a_9$ ומצאו את החלק המדומה שלו.`,
      hints: [
        String.raw`$a_n=a_1\cdot q^{n-1}$, ולכן $a_9=i\cdot q^8$.`,
        String.raw`חשבו את $q^8$ לפי משפט דה-מואבר: $(\sqrt2)^8\operatorname{cis}(8\cdot45^\circ)$.`,
      ],
      check: { kind: 'numeric', answer: 16, verify: 'im(i*(1+i)^8)' },
      short: String.raw`$q^8=16\operatorname{cis}360^\circ=16$, ולכן $a_9=16i$; החלק המדומה $16$.`,
      full: [
        String.raw`$a_9=a_1\cdot q^8=i\cdot q^8$.`,
        String.raw`$q^8=(\sqrt2)^8\operatorname{cis}(8\cdot45^\circ)=16\operatorname{cis}360^\circ=16$.`,
        String.raw`$a_9=16i$, והחלק המדומה שלו הוא $16$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את ה-$n$ הקטן ביותר שעבורו $a_n$ הוא מספר ממשי.`,
      hints: [
        String.raw`כתבו גם את $a_1=i$ בהצגה קוטבית: $i=\operatorname{cis}90^\circ$.`,
        String.raw`הזווית של $a_n$ היא $90^\circ+45^\circ(n-1)$. מתי היא כפולה שלמה של $180^\circ$?`,
      ],
      check: { kind: 'numeric', answer: 3, verify: '1 + (180-90)/45' },
      short: String.raw`זווית $a_n$: $90^\circ+45^\circ(n-1)$; היא $180^\circ$ לראשונה כאשר $n=3$ ($a_3=i(1+i)^2=-2$).`,
      full: [
        String.raw`$a_n=\operatorname{cis}90^\circ\cdot(\sqrt2)^{n-1}\operatorname{cis}\big(45^\circ(n-1)\big)=(\sqrt2)^{n-1}\operatorname{cis}\big(90^\circ+45^\circ(n-1)\big)$.`,
        String.raw`$a_n$ ממשי כאשר הזווית כפולה שלמה של $180^\circ$.`,
        String.raw`$n=1$: $90^\circ$ (לא). $n=2$: $135^\circ$ (לא). $n=3$: $180^\circ$ (כן).`,
        String.raw`$n=3$. בדיקה: $a_3=i(1+i)^2=i\cdot2i=-2$. ✓`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`הוכיחו שסכום שמונת האיברים הראשונים בסדרה הוא מספר ממשי, ומצאו אותו.`,
      hints: [
        String.raw`נוסחת הסכום של סדרה הנדסית תקפה גם למספרים מרוכבים: $S_n=\dfrac{a_1(q^n-1)}{q-1}$.`,
        String.raw`$q-1=i$, ואת $q^8$ כבר חישבתם בסעיף ב.`,
      ],
      check: {
        kind: 'numeric',
        answer: 15,
        verify: 're(i*(1 + (1+i) + (1+i)^2 + (1+i)^3 + (1+i)^4 + (1+i)^5 + (1+i)^6 + (1+i)^7))',
      },
      short: String.raw`$S_8=\dfrac{i(q^8-1)}{q-1}=\dfrac{i\cdot15}{i}=15$.`,
      full: [
        String.raw`$S_8=\dfrac{a_1(q^8-1)}{q-1}$.`,
        String.raw`$q^8=16$ (סעיף ב), ו-$q-1=(1+i)-1=i$.`,
        String.raw`$S_8=\dfrac{i\cdot(16-1)}{i}=15$.`,
        String.raw`הסכום הוא המספר הממשי $15$. מ.ש.ל.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את ה-$n$ הקטן ביותר שעבורו $|a_n|>1000$.`,
      hints: [
        String.raw`$|a_n|=|a_1|\cdot|q|^{n-1}=(\sqrt2)^{n-1}$.`,
        String.raw`$(\sqrt2)^{n-1}=2^{\frac{n-1}{2}}$. איזו חזקה של $2$ היא הראשונה שגדולה מ-$1000$?`,
      ],
      check: { kind: 'numeric', answer: 21, verify: 'ceil(log(1000)/log(sqrt(2))) + 1' },
      short: String.raw`$|a_n|=2^{\frac{n-1}{2}}>1000$; $2^{9.5}\approx724$, $2^{10}=1024$, לכן $n-1=20$ ו-$n=21$.`,
      full: [
        String.raw`$|a_n|=|i|\cdot|1+i|^{n-1}=(\sqrt2)^{n-1}=2^{\frac{n-1}{2}}$.`,
        String.raw`דורשים $2^{\frac{n-1}{2}}>1000$. מכיוון ש-$2^{10}=1024>1000$ ו-$2^{9.5}=512\sqrt2\approx724<1000$, צריך $\dfrac{n-1}{2}\ge10$.`,
        String.raw`$n-1\ge20$, כלומר $n\ge21$.`,
        String.raw`$n=21$: $|a_{21}|=1024$, ואילו $|a_{20}|\approx724$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cxp-11',
  level: 3,
  topicId: T,
  subtopicIds: [GAUSS],
  intro: String.raw`נתון $w=\operatorname{cis}72^\circ$ (הזווית במעלות). $w$ הוא אחד מפתרונות המשוואה $z^5=1$, וכל פתרונות המשוואה נמצאים על מעגל היחידה (ראו שרטוט; מסומן הפתרון $z=1$).`,
  diagram: {
    kind: 'complex',
    points: [{ re: 1, im: 0, label: '1' }],
    circle: { r: 1, dashed: true },
    range: 1.5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [cis(1, 0, '1'), cis(1, 72, 'w', true), cis(1, 144, 'w²'), cis(1, 216, 'w³'), cis(1, 288, 'w⁴')],
    circle: { r: 1, dashed: true },
    range: 1.5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו ש-$w^5=1$, והיעזרו בנוסחת הסכום של סדרה הנדסית כדי להוכיח ש-$1+w+w^2+w^3+w^4=0$.`,
      hints: [
        String.raw`$w^5$ לפי משפט דה-מואבר: $\operatorname{cis}(5\cdot72^\circ)$.`,
        String.raw`$1,w,w^2,w^3,w^4$ היא סדרה הנדסית שאיברה הראשון $1$ ומנתה $w\ne1$. כתבו את סכום חמשת איבריה.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$w^5=\operatorname{cis}360^\circ=1$; הסכום הוא $\dfrac{w^5-1}{w-1}=\dfrac{0}{w-1}=0$ (כי $w\ne1$).`,
      full: [
        String.raw`לפי משפט דה-מואבר: $w^5=\operatorname{cis}(5\cdot72^\circ)=\operatorname{cis}360^\circ=1$.`,
        String.raw`$1,w,w^2,w^3,w^4$ הם חמישה איברים של סדרה הנדסית: $a_1=1$, $q=w$.`,
        String.raw`$w\ne1$, ולכן מותר להשתמש בנוסחה: $1+w+w^2+w^3+w^4=\dfrac{1\cdot(w^5-1)}{w-1}$.`,
        String.raw`$w^5-1=0$, ולכן הסכום שווה $0$. מ.ש.ל.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`היעזרו בסעיף א וחשבו את הערך המדויק של $\cos72^\circ+\cos144^\circ$.`,
      hints: [
        String.raw`$w^k=\operatorname{cis}(72^\circ k)$. קחו את החלק הממשי של השוויון מסעיף א.`,
        String.raw`$\cos288^\circ=\cos72^\circ$ ו-$\cos216^\circ=\cos144^\circ$ (כי $\cos(360^\circ-\alpha)=\cos\alpha$).`,
      ],
      check: { kind: 'numeric', answer: -0.5, verify: 'cos(72*pi/180) + cos(144*pi/180)' },
      short: String.raw`חלק ממשי: $1+2\cos72^\circ+2\cos144^\circ=0$, ולכן $\cos72^\circ+\cos144^\circ=-\frac12$.`,
      full: [
        String.raw`$w^2=\operatorname{cis}144^\circ$, $w^3=\operatorname{cis}216^\circ$, $w^4=\operatorname{cis}288^\circ$.`,
        String.raw`החלק הממשי של $1+w+w^2+w^3+w^4=0$: $1+\cos72^\circ+\cos144^\circ+\cos216^\circ+\cos288^\circ=0$.`,
        String.raw`$\cos288^\circ=\cos(360^\circ-72^\circ)=\cos72^\circ$ ו-$\cos216^\circ=\cos(360^\circ-144^\circ)=\cos144^\circ$.`,
        String.raw`$1+2\cos72^\circ+2\cos144^\circ=0$, ולכן $\cos72^\circ+\cos144^\circ=-\dfrac12$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`היעזרו בזהות $\cos2\alpha=2\cos^2\alpha-1$ ובסעיף ב, ומצאו את הערך המדויק של $\cos72^\circ$ (החלק הממשי של $w$).`,
      hints: [
        String.raw`סמנו $c=\cos72^\circ$. אז $\cos144^\circ=2c^2-1$.`,
        String.raw`מתקבלת המשוואה הריבועית $4c^2+2c-1=0$. איזה מהפתרונות מתאים לזווית חדה?`,
      ],
      check: { kind: 'numeric', answer: 0.309016994, verify: 'cos(72*pi/180)' },
      short: String.raw`$c+2c^2-1=-\frac12$ $\Rightarrow$ $4c^2+2c-1=0$, והפתרון החיובי: $\cos72^\circ=\dfrac{\sqrt5-1}{4}\approx0.31$.`,
      full: [
        String.raw`מסמנים $c=\cos72^\circ$. לפי הזהות: $\cos144^\circ=2\cos^272^\circ-1=2c^2-1$.`,
        String.raw`מציבים בסעיף ב: $c+2c^2-1=-\dfrac12$, כלומר $4c^2+2c-1=0$.`,
        String.raw`$c=\dfrac{-2\pm\sqrt{4+16}}{8}=\dfrac{-2\pm2\sqrt5}{8}=\dfrac{-1\pm\sqrt5}{4}$.`,
        String.raw`$72^\circ$ זווית חדה ולכן $c>0$: $\cos72^\circ=\dfrac{\sqrt5-1}{4}\approx0.31$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את הזווית (במעלות, בתחום $0^\circ\le\theta<360^\circ$) של המספר $w^{2027}$.`,
      hints: [
        String.raw`$w^5=1$, ולכן חזקות של $w$ חוזרות על עצמן במחזור של $5$.`,
        String.raw`חלקו את $2027$ ב-$5$ ומצאו את השארית.`,
      ],
      check: { kind: 'numeric', answer: 144, verify: 'mod(2027*72, 360)' },
      short: String.raw`$2027=5\cdot405+2$, לכן $w^{2027}=(w^5)^{405}\cdot w^2=w^2=\operatorname{cis}144^\circ$.`,
      full: [
        String.raw`$2027=5\cdot405+2$.`,
        String.raw`$w^{2027}=(w^5)^{405}\cdot w^2=1^{405}\cdot w^2=w^2$.`,
        String.raw`$w^2=\operatorname{cis}(2\cdot72^\circ)=\operatorname{cis}144^\circ$.`,
        String.raw`הזווית היא $144^\circ$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cxp-12',
  level: 3,
  topicId: T,
  subtopicIds: [GAUSS, ARI],
  intro: String.raw`נתונים המספרים המרוכבים $z_1=1+\sqrt3\,i$ ו-$z_2=1-i$ (ראו שרטוט), ומגדירים $w=\dfrac{z_1^{\,6}}{z_2^{\,4}}$. הזוויות במעלות, בתחום $0^\circ\le\theta<360^\circ$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 1, im: R3, label: 'z₁' },
      { re: 1, im: -1, label: 'z₂' },
    ],
    range: 2.5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [cis(2, 45, 'u = 2cis45°', true), cis(2, 135, '2cis135°'), cis(2, 225, '2cis225°'), cis(2, 315, '2cis315°', true)],
    circle: { r: 2, dashed: true },
    range: 3,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהן ההצגות הקוטביות של $z_1$ ושל $z_2$?`,
      hints: [
        String.raw`לכל מספר חשבו $r=\sqrt{x^2+y^2}$ ו-$\tan\theta=\dfrac yx$, ובדקו את הרביע.`,
        String.raw`$z_2$ ברביע הרביעי: $\tan\theta=-1$ ולכן $\theta=315^\circ$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$z_1=2\operatorname{cis}60^\circ$, $z_2=\sqrt2\operatorname{cis}45^\circ$`, String.raw`$z_1=2\operatorname{cis}30^\circ$, $z_2=\sqrt2\operatorname{cis}315^\circ$`, String.raw`$z_1=2\operatorname{cis}60^\circ$, $z_2=\sqrt2\operatorname{cis}315^\circ$`, String.raw`$z_1=2\operatorname{cis}60^\circ$, $z_2=2\operatorname{cis}315^\circ$`],
        correct: 2,
      },
      short: String.raw`$|z_1|=2$, $\tan\theta=\sqrt3$ ברביע הראשון: $2\operatorname{cis}60^\circ$. $|z_2|=\sqrt2$, $\tan\theta=-1$ ברביע הרביעי: $\sqrt2\operatorname{cis}315^\circ$.`,
      full: [
        String.raw`$|z_1|=\sqrt{1+3}=2$, $\tan\theta_1=\sqrt3$ ו-$z_1$ ברביע הראשון: $\theta_1=60^\circ$. $z_1=2\operatorname{cis}60^\circ$.`,
        String.raw`$|z_2|=\sqrt{1+1}=\sqrt2$, $\tan\theta_2=-1$ ו-$z_2$ ברביע הרביעי: $\theta_2=315^\circ$. $z_2=\sqrt2\operatorname{cis}315^\circ$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו ש-$w$ הוא מספר ממשי, ומצאו אותו.`,
      hints: [
        String.raw`חשבו את $z_1^{\,6}$ ואת $z_2^{\,4}$ לפי משפט דה-מואבר.`,
        String.raw`בחילוק בהצגה קוטבית מחלקים ערכים מוחלטים ומחסרים זוויות.`,
      ],
      check: { kind: 'numeric', answer: -16, verify: 're((1+sqrt(3)*i)^6/(1-i)^4)' },
      short: String.raw`$z_1^{\,6}=64\operatorname{cis}360^\circ=64$, $z_2^{\,4}=4\operatorname{cis}1260^\circ=4\operatorname{cis}180^\circ=-4$, ולכן $w=\dfrac{64}{-4}=-16$.`,
      full: [
        String.raw`$z_1^{\,6}=2^6\operatorname{cis}(6\cdot60^\circ)=64\operatorname{cis}360^\circ=64$.`,
        String.raw`$z_2^{\,4}=(\sqrt2)^4\operatorname{cis}(4\cdot315^\circ)=4\operatorname{cis}1260^\circ$. $1260^\circ-3\cdot360^\circ=180^\circ$, ולכן $z_2^{\,4}=4\operatorname{cis}180^\circ=-4$.`,
        String.raw`$w=\dfrac{64}{-4}=-16$, מספר ממשי. מ.ש.ל.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`פתרו את המשוואה $z^4=w$. מצאו את החלק הממשי של הפתרון $u$ שנמצא ברביע הראשון.`,
      hints: [
        String.raw`כתבו $w=-16=16\operatorname{cis}180^\circ$.`,
        String.raw`$r^4=16$ ו-$4\theta=180^\circ+360^\circ k$, כלומר $r=2$ ו-$\theta=45^\circ+90^\circ k$.`,
      ],
      check: { kind: 'numeric', answer: 1.414213562, verify: 'nthRoot(16, 4)*cos(180/4*pi/180)' },
      short: String.raw`הפתרונות $2\operatorname{cis}(45^\circ+90^\circ k)$; ברביע הראשון $u=2\operatorname{cis}45^\circ=\sqrt2+\sqrt2\,i$, החלק הממשי $\sqrt2\approx1.41$.`,
      full: [
        String.raw`$w=-16=16\operatorname{cis}180^\circ$.`,
        String.raw`$z=r\operatorname{cis}\theta$: $r^4=16\Rightarrow r=2$; $4\theta=180^\circ+360^\circ k\Rightarrow\theta=45^\circ+90^\circ k$.`,
        String.raw`הפתרונות: $2\operatorname{cis}45^\circ$, $2\operatorname{cis}135^\circ$, $2\operatorname{cis}225^\circ$, $2\operatorname{cis}315^\circ$.`,
        String.raw`ברביע הראשון: $u=2\operatorname{cis}45^\circ=2\cdot\dfrac{\sqrt2}{2}+2\cdot\dfrac{\sqrt2}{2}i=\sqrt2+\sqrt2\,i$. החלק הממשי: $\sqrt2\approx1.41$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`שני הפתרונות של $z^4=w$ שחלקם הממשי חיובי הם פתרונות המשוואה $z^2+bz+c=0$, כאשר $b$ ו-$c$ ממשיים. מצאו את $b$.`,
      hints: [
        String.raw`שני הפתרונות הם $2\operatorname{cis}45^\circ$ ו-$2\operatorname{cis}315^\circ$: מספרים צמודים.`,
        String.raw`לפי נוסחאות וייטה: סכום הפתרונות הוא $-b$ ומכפלתם $c$.`,
      ],
      check: { kind: 'numeric', answer: -2.828427125, verify: '-re(2*exp(i*45*pi/180) + 2*exp(i*315*pi/180))' },
      short: String.raw`הפתרונות $\sqrt2\pm\sqrt2\,i$: סכומם $2\sqrt2=-b$, לכן $b=-2\sqrt2\approx-2.83$ (ו-$c=4$).`,
      full: [
        String.raw`הפתרונות שחלקם הממשי חיובי: $2\operatorname{cis}45^\circ=\sqrt2+\sqrt2\,i$ ו-$2\operatorname{cis}315^\circ=\sqrt2-\sqrt2\,i$.`,
        String.raw`סכומם: $2\sqrt2$. מכפלתם: $(\sqrt2)^2+(\sqrt2)^2=4$.`,
        String.raw`לפי נוסחאות וייטה: $-b=2\sqrt2$ ו-$c=4$.`,
        String.raw`$b=-2\sqrt2\approx-2.83$, והמשוואה היא $z^2-2\sqrt2\,z+4=0$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`כמה מבין המספרים $u,u^2,u^3,\dots,u^{12}$ הם מספרים ממשיים?`,
      hints: [
        String.raw`$u^n=2^n\operatorname{cis}(45^\circ n)$.`,
        String.raw`$u^n$ ממשי כאשר $45^\circ n$ היא כפולה שלמה של $180^\circ$, כלומר כאשר $n$ מתחלק ב-$4$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'floor(12*45/180)' },
      short: String.raw`$u^n$ ממשי כאשר $n$ מתחלק ב-$4$: $n=4,8,12$, כלומר $3$ מספרים.`,
      full: [
        String.raw`$u=2\operatorname{cis}45^\circ$, ולכן $u^n=2^n\operatorname{cis}(45^\circ n)$.`,
        String.raw`$u^n$ ממשי כאשר $45^\circ n=180^\circ k$, כלומר $n=4k$.`,
        String.raw`בין $1$ ל-$12$: $n=4,8,12$.`,
        String.raw`$3$ מספרים ממשיים: $u^4=-16$, $u^8=256$, $u^{12}=-4096$.`,
      ],
    },
  ],
};

export const complexPolarDemoivre: ExerciseSet = {
  id: 'complex-polar-demoivre',
  questionnaire: '35582',
  title: 'הצגה קוטבית ומשפט דה-מואבר',
  topicIds: ['complex-numbers'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
