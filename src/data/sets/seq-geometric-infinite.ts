import type { Exercise, ExerciseSet } from './types';

/**
 * סט: סדרה הנדסית אינסופית וכלל נסיגה (שאלון 35581, שאלת הסדרות).
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * הסדרה החשבונית מחוץ למיקוד: אף תרגיל כאן אינו נשען עליה.
 */

const T = 'sequences';
const GEO = ['seq-geometric'];
const BOTH = ['seq-general', 'seq-geometric'];

const e1: Exercise = {
  id: 'sgi-1',
  level: 1,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`נתונה סדרה הנדסית אינסופית שהאיבר הראשון שלה $a_1=12$ ומנתה $q=\dfrac13$. בשרטוט מוצגים ארבעת האיברים הראשונים של הסדרה.`,
  diagram: { kind: 'seq', terms: [12, 4, 4 / 3, 4 / 9], style: 'bars', labels: false },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את סכום כל איברי הסדרה.`,
      hints: [String.raw`המנה נמצאת בין $-1$ ל-$1$, ולכן האיברים הולכים ומתקרבים לאפס ולסדרה יש סכום.`, String.raw`סכום סדרה הנדסית אינסופית מתכנסת: $S=\dfrac{a_1}{1-q}$.`],
      check: { kind: 'numeric', answer: 18, verify: '12/(1-1/3)' },
      short: String.raw`$-1<q<1$, ולכן $S=\dfrac{a_1}{1-q}=\dfrac{12}{1-\frac13}=18$.`,
      full: [String.raw`בודקים את תנאי ההתכנסות: $q=\dfrac13$ מקיים $-1<q<1$, ולכן לסדרה האינסופית יש סכום.`, String.raw`מציבים בנוסחה: $S=\dfrac{a_1}{1-q}=\dfrac{12}{1-\frac13}=\dfrac{12}{\frac23}$.`, String.raw`$S=12\cdot\dfrac32=18$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'sgi-2',
  level: 1,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`נתונה סדרה הנדסית אינסופית שהאיבר הראשון שלה $a_1=6$ ומנתה $q$. בשרטוט מוצג האיבר הראשון של הסדרה.`,
  diagram: { kind: 'seq', terms: [6] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`עבור איזה מערכי $q$ הבאים יש לסדרה האינסופית סכום (הסדרה מתכנסת)?`,
      hints: [String.raw`לסדרה הנדסית אינסופית יש סכום רק כאשר האיברים שלה הולכים ומתקרבים לאפס.`, String.raw`התנאי הוא $-1<q<1$, כלומר $|q|<1$. הסימן של $q$ אינו משנה, רק הגודל שלו.`],
      check: { kind: 'choice', options: [String.raw`$q=-1.2$`, String.raw`$q=1$`, String.raw`$q=-0.9$`, String.raw`$q=1.05$`], correct: 2 },
      short: String.raw`התנאי לסכום הוא $-1<q<1$. רק $q=-0.9$ מקיים אותו.`,
      full: [String.raw`לסדרה הנדסית אינסופית יש סכום אם ורק אם $-1<q<1$.`, String.raw`$q=-1.2$: $|q|=1.2>1$, האיברים גדלים בערכם המוחלט, ואין סכום.`, String.raw`$q=1$: כל האיברים שווים ל-$6$, והסכום גדל בלי גבול.`, String.raw`$q=1.05$: $|q|>1$, אין סכום.`, String.raw`$q=-0.9$: $|q|=0.9<1$, ולכן יש סכום. מנה שלילית אינה מפריעה להתכנסות.`],
    },
  ],
};

const e3: Exercise = {
  id: 'sgi-3',
  level: 1,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בסדרה הנדסית אינסופית מתכנסת האיבר הראשון הוא $a_1=8$, וסכום כל איברי הסדרה הוא $20$. בשרטוט מוצג האיבר הראשון של הסדרה.`,
  diagram: { kind: 'seq', terms: [8], style: 'bars' },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את מנת הסדרה $q$.`,
      hints: [String.raw`כתבו את נוסחת הסכום של סדרה הנדסית אינסופית והציבו בה את שני הנתונים.`, String.raw`$\dfrac{8}{1-q}=20$. בודדו את $1-q$.`],
      check: { kind: 'numeric', answer: 0.6, verify: '1-8/20' },
      short: String.raw`$\dfrac{8}{1-q}=20$, לכן $1-q=0.4$ ו-$q=0.6$.`,
      full: [String.raw`נוסחת הסכום: $S=\dfrac{a_1}{1-q}$. מציבים: $20=\dfrac{8}{1-q}$.`, String.raw`$1-q=\dfrac{8}{20}=0.4$.`, String.raw`$q=0.6$. בדיקה: $-1<0.6<1$, כלומר הסדרה אכן מתכנסת.`],
    },
  ],
};

const e4: Exercise = {
  id: 'sgi-4',
  level: 1,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`$a_n$ היא סדרה הנדסית שהאיבר הראשון שלה $a_1=3$ ומנתה $q=-2$. מגדירים סדרה חדשה: $b_n=a_n^2$. בשרטוט מוצגים ארבעת האיברים הראשונים של $a_n$.`,
  diagram: { kind: 'seq', terms: [3, -6, 12, -24] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הסדרה $b_n$ היא סדרה הנדסית. מצאו את מנתה.`,
      hints: [String.raw`מנת הסדרה $b_n$ היא $\dfrac{b_{n+1}}{b_n}$. כתבו את המנה הזו בעזרת איברי $a_n$.`, String.raw`$\dfrac{b_{n+1}}{b_n}=\dfrac{a_{n+1}^2}{a_n^2}=\left(\dfrac{a_{n+1}}{a_n}\right)^2$.`],
      check: { kind: 'numeric', answer: 4, verify: '(-2)^2' },
      short: String.raw`$\dfrac{b_{n+1}}{b_n}=\left(\dfrac{a_{n+1}}{a_n}\right)^2=q^2=(-2)^2=4$.`,
      full: [String.raw`$\dfrac{b_{n+1}}{b_n}=\dfrac{a_{n+1}^2}{a_n^2}=\left(\dfrac{a_{n+1}}{a_n}\right)^2$.`, String.raw`ב-$a_n$ המנה $\dfrac{a_{n+1}}{a_n}$ קבועה ושווה ל-$q=-2$, ולכן $\dfrac{b_{n+1}}{b_n}=(-2)^2=4$.`, String.raw`בדיקה באיברים: $b_1=9,\ b_2=36,\ b_3=144$, וכל איבר גדול פי $4$ מקודמו.`, String.raw`מסקנה כללית: סדרת הריבועים של סדרה הנדסית שמנתה $q$ היא סדרה הנדסית שמנתה $q^2$.`],
    },
  ],
};

const e5: Exercise = {
  id: 'sgi-5',
  level: 2,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`נתונה סדרה הנדסית אינסופית שהאיבר הראשון שלה $a_1=24$ ומנתה $q=\dfrac12$. בשרטוט מוצגים ששת האיברים הראשונים של הסדרה, בלי ערכיהם; האיברים שבמקומות האי-זוגיים מודגשים.`,
  diagram: { kind: 'seq', terms: [24, 12, 6, 3, 1.5, 0.75], style: 'bars', labels: false, highlight: [1, 3, 5] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את סכום כל איברי הסדרה.`,
      hints: [String.raw`$S=\dfrac{a_1}{1-q}$, כי $-1<q<1$.`],
      check: { kind: 'numeric', answer: 48, verify: '24/(1-1/2)' },
      short: String.raw`$S=\dfrac{24}{1-\frac12}=48$.`,
      full: [String.raw`$q=\dfrac12$ מקיים $-1<q<1$, ולכן יש סכום.`, String.raw`$S=\dfrac{a_1}{1-q}=\dfrac{24}{\frac12}=48$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את סכום כל האיברים שנמצאים במקומות האי-זוגיים: $a_1+a_3+a_5+\dots$`,
      hints: [String.raw`האיברים $a_1,a_3,a_5,\dots$ מהווים בעצמם סדרה הנדסית אינסופית. מהו האיבר הראשון שלה ומהי מנתה?`, String.raw`מ-$a_1$ ל-$a_3$ כופלים פעמיים ב-$q$, ולכן המנה של הסדרה החדשה היא $q^2$.`],
      check: { kind: 'numeric', answer: 32, verify: '24/(1-(1/2)^2)' },
      short: String.raw`סדרה הנדסית שהאיבר הראשון שלה $24$ ומנתה $q^2=\dfrac14$: $\dfrac{24}{1-\frac14}=32$.`,
      full: [String.raw`$\dfrac{a_3}{a_1}=\dfrac{a_5}{a_3}=q^2=\dfrac14$, ולכן האיברים שבמקומות האי-זוגיים מהווים סדרה הנדסית שמנתה $\dfrac14$ והאיבר הראשון שלה $a_1=24$.`, String.raw`$-1<\dfrac14<1$, ולכן יש סכום: $\dfrac{24}{1-\frac14}=\dfrac{24}{\frac34}=32$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`פי כמה גדול סכום האיברים שבמקומות האי-זוגיים מסכום האיברים שבמקומות הזוגיים?`,
      hints: [String.raw`סכום האיברים שבמקומות הזוגיים הוא מה שנשאר מהסכום הכולל אחרי שמורידים את תוצאת סעיף ב.`, String.raw`אפשר גם לשים לב שכל איבר במקום זוגי הוא $q$ כפול האיבר שלפניו: $a_2=q\cdot a_1$, $a_4=q\cdot a_3$ וכן הלאה.`],
      check: { kind: 'numeric', answer: 2, verify: '(24/(1-1/4))/(24/(1-1/2)-24/(1-1/4))' },
      short: String.raw`סכום הזוגיים: $48-32=16$. היחס: $\dfrac{32}{16}=2$, כלומר $\dfrac1q$.`,
      full: [String.raw`סכום האיברים שבמקומות הזוגיים: $48-32=16$.`, String.raw`דרך נוספת: $a_2+a_4+a_6+\dots$ היא סדרה הנדסית שהאיבר הראשון שלה $12$ ומנתה $\dfrac14$, וסכומה $\dfrac{12}{\frac34}=16$.`, String.raw`היחס: $\dfrac{32}{16}=2$.`, String.raw`הסבר: כל איבר במקום זוגי שווה ל-$q$ כפול האיבר שלפניו, ולכן סכום הזוגיים שווה ל-$q$ כפול סכום האי-זוגיים, והיחס המבוקש הוא $\dfrac1q=2$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'sgi-6',
  level: 2,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`$a_n$ היא סדרה הנדסית אינסופית שהאיבר הראשון שלה $a_1=6$ ומנתה $q=-\dfrac13$. בשרטוט מוצגים ארבעת האיברים הראשונים של הסדרה.`,
  diagram: { kind: 'seq', terms: [6, -2, 2 / 3, -2 / 9], labels: false },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את סכום כל איברי הסדרה $a_n$.`,
      hints: [String.raw`שימו לב לסימן: $1-q=1-\left(-\dfrac13\right)$.`],
      check: { kind: 'numeric', answer: 4.5, verify: '6/(1-(-1/3))' },
      short: String.raw`$S=\dfrac{6}{1+\frac13}=\dfrac{6}{\frac43}=4.5$.`,
      full: [String.raw`$q=-\dfrac13$ מקיים $-1<q<1$, ולכן יש סכום.`, String.raw`$S=\dfrac{a_1}{1-q}=\dfrac{6}{1-\left(-\frac13\right)}=\dfrac{6}{\frac43}=6\cdot\dfrac34=4.5$.`, String.raw`הסכום קטן מהאיבר הראשון, כי האיברים מחליפים סימן לסירוגין.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את סכום הריבועים של כל איברי הסדרה: $a_1^2+a_2^2+a_3^2+\dots$`,
      hints: [String.raw`סדרת הריבועים היא סדרה הנדסית. מהו האיבר הראשון שלה ומהי מנתה?`, String.raw`האיבר הראשון הוא $a_1^2=36$ והמנה היא $q^2=\dfrac19$.`],
      check: { kind: 'numeric', answer: 40.5, verify: '6^2/(1-(-1/3)^2)' },
      short: String.raw`סדרת הריבועים: איבר ראשון $36$, מנה $\dfrac19$. הסכום: $\dfrac{36}{1-\frac19}=40.5$.`,
      full: [String.raw`$\dfrac{a_{n+1}^2}{a_n^2}=q^2=\dfrac19$, ולכן סדרת הריבועים הנדסית, והאיבר הראשון שלה $a_1^2=36$.`, String.raw`$-1<\dfrac19<1$, ולכן יש סכום: $\dfrac{36}{1-\frac19}=\dfrac{36}{\frac89}=36\cdot\dfrac98=40.5$.`, String.raw`טעות נפוצה: להעלות בריבוע את תוצאת סעיף א. $4.5^2=20.25\ne40.5$: סכום הריבועים אינו ריבוע הסכום.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מגדירים $c_n=\dfrac{1}{a_n}$. איזו מהטענות נכונה לגבי הסדרה האינסופית $c_n$?`,
      hints: [String.raw`מצאו את המנה $\dfrac{c_{n+1}}{c_n}$ בעזרת $a_n$ ו-$a_{n+1}$.`, String.raw`$\dfrac{c_{n+1}}{c_n}=\dfrac{a_n}{a_{n+1}}=\dfrac1q$. בדקו אם המנה הזו מקיימת את תנאי ההתכנסות.`],
      check: { kind: 'choice', options: [String.raw`היא הנדסית שמנתה $-3$, ואין לה סכום`, String.raw`היא הנדסית שמנתה $-3$, וסכומה $\dfrac{1}{24}$`, String.raw`היא הנדסית שמנתה $-\dfrac13$, וסכומה $\dfrac18$`, String.raw`היא אינה סדרה הנדסית`], correct: 0 },
      short: String.raw`$\dfrac{c_{n+1}}{c_n}=\dfrac1q=-3$. מכיוון ש-$|-3|>1$, לסדרה אין סכום.`,
      full: [String.raw`$\dfrac{c_{n+1}}{c_n}=\dfrac{1}{a_{n+1}}:\dfrac{1}{a_n}=\dfrac{a_n}{a_{n+1}}=\dfrac1q=-3$. המנה קבועה, ולכן $c_n$ הנדסית שמנתה $-3$.`, String.raw`האיברים: $\dfrac16,\ -\dfrac12,\ \dfrac32,\ -\dfrac92,\dots$ הם גדלים בערכם המוחלט.`, String.raw`המנה אינה בין $-1$ ל-$1$, ולכן לסדרה האינסופית אין סכום. הצבה בנוסחה $\dfrac{c_1}{1-q}$ נותנת $\dfrac{1}{24}$, אבל הנוסחה תקפה רק כאשר $-1<q<1$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'sgi-7',
  level: 2,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`נתונה סדרה הנדסית אינסופית: $1,\ (2x-3),\ (2x-3)^2,\ (2x-3)^3,\dots$, כאשר $x$ פרמטר. בשרטוט מוצגים ארבעת האיברים הראשונים של הסדרה, כביטויים ב-$x$.`,
  diagram: {
    kind: 'geo',
    points: { P1: [0, 0], P2: [3, 0], P3: [6, 0], P4: [9, 0], P5: [11, 0] },
    hideNames: ['P1', 'P2', 'P3', 'P4', 'P5'],
    dots: ['P1', 'P2', 'P3', 'P4'],
    labels: [
      { at: 'P1', text: '1', dy: -16 },
      { at: 'P2', text: '(2x−3)', dy: -16 },
      { at: 'P3', text: '(2x−3)²', dy: -16 },
      { at: 'P4', text: '(2x−3)³', dy: -16 },
      { at: 'P5', text: '…' },
    ],
  },
  solutionDiagram: {
    kind: 'plot',
    xRange: [0, 3],
    yRange: [-3.5, 3.5],
    functions: [{ expr: '2*x-3', label: 'q=2x-3' }],
    asymptotes: [{ y: 1 }, { y: -1 }],
    points: [
      { x: 1, y: -1, label: 'x=1' },
      { x: 2, y: 1, label: 'x=2' },
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`עבור אילו ערכי $x$ יש לסדרה סכום?`,
      hints: [String.raw`מנת הסדרה היא $q=2x-3$. מהו התנאי על $q$ כדי שלסדרה אינסופית יהיה סכום?`, String.raw`פתרו את האי-שוויון הכפול $-1<2x-3<1$.`],
      check: { kind: 'choice', options: [String.raw`$1<x<2$`, String.raw`$x<2$`, String.raw`$-1<x<1$`, String.raw`$1\le x\le2$`], correct: 0 },
      short: String.raw`$-1<2x-3<1$, לכן $2<2x<4$, כלומר $1<x<2$.`,
      full: [String.raw`המנה: $q=\dfrac{2x-3}{1}=2x-3$.`, String.raw`תנאי ההתכנסות: $-1<q<1$, כלומר $-1<2x-3<1$.`, String.raw`מוסיפים $3$ לכל האגפים: $2<2x<4$, ומחלקים ב-$2$: $1<x<2$.`, String.raw`הקצוות אינם כלולים: עבור $x=2$ המנה היא $1$ והסדרה היא $1,1,1,\dots$; עבור $x=1$ המנה היא $-1$ והסדרה היא $1,-1,1,\dots$. בשני המקרים אין סכום.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את סכום הסדרה עבור $x=1.75$.`,
      hints: [String.raw`מצאו קודם את המנה עבור $x=1.75$.`, String.raw`$q=2\cdot1.75-3=0.5$, והאיבר הראשון הוא $1$.`],
      check: { kind: 'numeric', answer: 2, verify: '1/(1-(2*1.75-3))' },
      short: String.raw`$q=0.5$, ולכן $S=\dfrac{1}{1-0.5}=2$.`,
      full: [String.raw`$x=1.75$ נמצא בתחום $1<x<2$, ולכן יש סכום.`, String.raw`$q=2\cdot1.75-3=0.5$.`, String.raw`$S=\dfrac{a_1}{1-q}=\dfrac{1}{1-0.5}=2$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את ערך $x$ שעבורו סכום הסדרה הוא $4$.`,
      hints: [String.raw`בטאו את הסכום בעזרת $x$: $S=\dfrac{1}{1-(2x-3)}$.`, String.raw`$\dfrac{1}{4-2x}=4$. פתרו ובדקו שהפתרון נמצא בתחום שמצאתם בסעיף א.`],
      check: { kind: 'numeric', answer: 1.875, verify: '(4-1/4)/2' },
      short: String.raw`$\dfrac{1}{4-2x}=4$, לכן $4-2x=\dfrac14$ ו-$x=\dfrac{15}{8}=1.875$.`,
      full: [String.raw`$S=\dfrac{1}{1-q}=\dfrac{1}{1-(2x-3)}=\dfrac{1}{4-2x}$.`, String.raw`דורשים $\dfrac{1}{4-2x}=4$, כלומר $4-2x=\dfrac14$.`, String.raw`$2x=\dfrac{15}{4}$, ולכן $x=\dfrac{15}{8}=1.875$.`, String.raw`בדיקה: $1<1.875<2$, והמנה היא $q=0.75$. אכן $\dfrac{1}{1-0.75}=4$.`],
    },
  ],
};

const e8: Exercise = {
  id: 'sgi-8',
  level: 2,
  topicId: T,
  subtopicIds: BOTH,
  intro: String.raw`הסדרה האינסופית $a_n$ נתונה בנוסחה לפי מקום: $a_n=5\cdot3^{2-n}$. בשרטוט מוצגים חמשת האיברים הראשונים של הסדרה, בלי ערכיהם; האיבר הרביעי והאיבר החמישי מודגשים.`,
  diagram: { kind: 'seq', terms: [15, 5, 5 / 3, 5 / 9, 5 / 27], style: 'bars', labels: false, highlight: [4, 5] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה כלל נסיגה מגדיר את אותה סדרה (לכל $n$ טבעי)?`,
      hints: [String.raw`חשבו את $a_1$ מהנוסחה, ואת המנה $\dfrac{a_{n+1}}{a_n}$.`, String.raw`$a_{n+1}=5\cdot3^{2-(n+1)}=5\cdot3^{1-n}$. חלקו ב-$a_n=5\cdot3^{2-n}$.`],
      check: { kind: 'choice', options: [String.raw`$a_1=5,\ a_{n+1}=\dfrac13a_n$`, String.raw`$a_1=15,\ a_{n+1}=\dfrac13a_n$`, String.raw`$a_1=15,\ a_{n+1}=3a_n$`, String.raw`$a_1=45,\ a_{n+1}=\dfrac13a_n$`], correct: 1 },
      short: String.raw`$a_1=5\cdot3^{1}=15$ ו-$\dfrac{a_{n+1}}{a_n}=3^{-1}=\dfrac13$, ולכן $a_1=15,\ a_{n+1}=\dfrac13a_n$.`,
      full: [String.raw`$a_1=5\cdot3^{2-1}=15$.`, String.raw`$\dfrac{a_{n+1}}{a_n}=\dfrac{5\cdot3^{1-n}}{5\cdot3^{2-n}}=3^{(1-n)-(2-n)}=3^{-1}=\dfrac13$.`, String.raw`המנה קבועה, ולכן הסדרה הנדסית וכלל הנסיגה שלה: $a_1=15,\ a_{n+1}=\dfrac13a_n$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את סכום כל איברי הסדרה.`,
      hints: [String.raw`לפי סעיף א זו סדרה הנדסית שמנתה בין $-1$ ל-$1$.`],
      check: { kind: 'numeric', answer: 22.5, verify: '5*3^(2-1)/(1-3^(-1))' },
      short: String.raw`$S=\dfrac{15}{1-\frac13}=22.5$.`,
      full: [String.raw`$a_1=15$, $q=\dfrac13$, ו-$-1<q<1$.`, String.raw`$S=\dfrac{15}{1-\frac13}=\dfrac{15}{\frac23}=22.5$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את סכום כל איברי הסדרה החל מהאיבר הרביעי: $a_4+a_5+a_6+\dots$`,
      hints: [String.raw`גם האיברים $a_4,a_5,a_6,\dots$ מהווים סדרה הנדסית אינסופית, עם אותה מנה. מה האיבר הראשון שלה?`, String.raw`$a_4=5\cdot3^{2-4}=\dfrac59$. הציבו בנוסחת הסכום האינסופי.`],
      check: { kind: 'numeric', answer: 0.833333333, verify: '5*3^(2-4)/(1-1/3)' },
      short: String.raw`סדרה הנדסית שהאיבר הראשון שלה $a_4=\dfrac59$ ומנתה $\dfrac13$: $\dfrac{\frac59}{\frac23}=\dfrac56$.`,
      full: [String.raw`$a_4=5\cdot3^{-2}=\dfrac59$.`, String.raw`הסדרה $a_4,a_5,a_6,\dots$ הנדסית שמנתה $\dfrac13$, ולכן סכומה $\dfrac{a_4}{1-q}=\dfrac{\frac59}{\frac23}=\dfrac59\cdot\dfrac32=\dfrac56\approx0.83$.`, String.raw`בדיקה בדרך אחרת: $a_1+a_2+a_3=15+5+\dfrac53=21\dfrac23$, ו-$22.5-21\dfrac23=\dfrac56$.`],
    },
  ],
};

const e9: Exercise = {
  id: 'sgi-9',
  level: 3,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`אורך הצלע של הריבוע $ABCD$ הוא $8$ ס״מ. מחברים את אמצעי הצלעות שלו ומקבלים ריבוע שני, $EFGH$. מחברים את אמצעי הצלעות של הריבוע השני ומקבלים ריבוע שלישי, וכך ממשיכים בלי סוף. בשרטוט מוצגים שלושת הריבועים הראשונים.`,
  diagram: {
    kind: 'geo',
    points: { A: [0, 0], B: [8, 0], C: [8, 8], D: [0, 8], E: [4, 0], F: [8, 4], G: [4, 8], H: [0, 4], P: [6, 2], Q: [6, 6], R: [2, 6], S: [2, 2] },
    polygons: [
      ['A', 'B', 'C', 'D'],
      ['E', 'F', 'G', 'H'],
      ['P', 'Q', 'R', 'S'],
    ],
    hideNames: ['P', 'Q', 'R', 'S'],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך הצלע של הריבוע השני, $EFGH$ (בס״מ).`,
      hints: [String.raw`הצלע $EF$ היא יתר במשולש ישר-זווית $EBF$.`, String.raw`$EB=BF=4$. השתמשו במשפט פיתגורס.`],
      check: { kind: 'numeric', answer: 5.656854249, verify: 'sqrt((8/2)^2+(8/2)^2)' },
      short: String.raw`$EF=\sqrt{4^2+4^2}=\sqrt{32}=4\sqrt2\approx5.66$ ס״מ.`,
      full: [String.raw`$E$ ו-$F$ אמצעי הצלעות $AB$ ו-$BC$, ולכן $EB=BF=4$ ס״מ, והזווית $B$ ישרה.`, String.raw`לפי משפט פיתגורס במשולש $EBF$: $EF=\sqrt{4^2+4^2}=\sqrt{32}=4\sqrt2\approx5.66$ ס״מ.`],
    },
    {
      label: 'ב',
      prompt: String.raw`נסמן ב-$x$ את אורך הצלע של ריבוע כלשהו בתהליך. הוכיחו שאורך הצלע של הריבוע שאחריו הוא $\dfrac{x}{\sqrt2}$, והסיקו ששטחי הריבועים מהווים סדרה הנדסית. מצאו את מנתה.`,
      hints: [String.raw`חזרו על החישוב של סעיף א, עם $\dfrac x2$ במקום $4$.`, String.raw`אם הצלע קטנה פי $\sqrt2$, פי כמה קטן השטח?`],
      check: { kind: 'self' },
      short: String.raw`הצלע הבאה: $\sqrt{\left(\frac x2\right)^2+\left(\frac x2\right)^2}=\dfrac{x}{\sqrt2}$. השטח הבא: $\dfrac{x^2}{2}$, ולכן מנת סדרת השטחים היא $\dfrac12$.`,
      full: [String.raw`בריבוע שאורך צלעו $x$, אמצעי שתי צלעות סמוכות יוצרים עם הקודקוד שביניהן משולש ישר-זווית שניצביו $\dfrac x2$ ו-$\dfrac x2$.`, String.raw`היתר שלו הוא צלע הריבוע הבא: $\sqrt{\dfrac{x^2}{4}+\dfrac{x^2}{4}}=\sqrt{\dfrac{x^2}{2}}=\dfrac{x}{\sqrt2}$.`, String.raw`שטח הריבוע הוא $x^2$, ושטח הריבוע הבא הוא $\left(\dfrac{x}{\sqrt2}\right)^2=\dfrac{x^2}{2}$.`, String.raw`היחס בין שטח ריבוע לשטח הריבוע שלפניו הוא $\dfrac12$, והוא אינו תלוי ב-$x$. לכן השטחים מהווים סדרה הנדסית שמנתה $\dfrac12$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את סכום השטחים של כל הריבועים שבתהליך (בסמ״ר).`,
      hints: [String.raw`השטח הראשון הוא $8^2=64$, ומנת סדרת השטחים היא $\dfrac12$.`, String.raw`המנה בין $-1$ ל-$1$, ולכן $S=\dfrac{a_1}{1-q}$.`],
      check: { kind: 'numeric', answer: 128, verify: '8^2/(1-1/2)' },
      short: String.raw`$S=\dfrac{64}{1-\frac12}=128$ סמ״ר.`,
      full: [String.raw`סדרת השטחים: $64,\ 32,\ 16,\dots$ האיבר הראשון $64$ והמנה $\dfrac12$.`, String.raw`$-1<\dfrac12<1$, ולכן יש סכום: $S=\dfrac{64}{1-\frac12}=128$ סמ״ר.`, String.raw`הסכום הוא פי $2$ משטח הריבוע הראשון.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את סכום ההיקפים של כל הריבועים שבתהליך (בס״מ). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`גם ההיקפים מהווים סדרה הנדסית. המנה שלה היא היחס בין צלעות, לא בין שטחים.`, String.raw`ההיקף הראשון $32$ והמנה $\dfrac{1}{\sqrt2}$. בדקו שהמנה קטנה מ-$1$.`],
      check: { kind: 'numeric', answer: 109.254834, verify: '4*8/(1-1/sqrt(2))' },
      short: String.raw`היקפים: איבר ראשון $32$, מנה $\dfrac{1}{\sqrt2}$. $S=\dfrac{32}{1-\frac{1}{\sqrt2}}=64+32\sqrt2\approx109.25$ ס״מ.`,
      full: [String.raw`היקף ריבוע הוא $4$ כפול הצלע. הצלע קטנה בכל שלב פי $\sqrt2$, ולכן ההיקפים מהווים סדרה הנדסית שמנתה $\dfrac{1}{\sqrt2}\approx0.707$.`, String.raw`ההיקף הראשון: $4\cdot8=32$ ס״מ.`, String.raw`$-1<\dfrac{1}{\sqrt2}<1$, ולכן יש סכום: $S=\dfrac{32}{1-\frac{1}{\sqrt2}}=\dfrac{32\sqrt2}{\sqrt2-1}$.`, String.raw`מכפילים מונה ומכנה ב-$\sqrt2+1$: $S=32\sqrt2\left(\sqrt2+1\right)=64+32\sqrt2\approx109.25$ ס״מ.`],
    },
  ],
};

const e10: Exercise = {
  id: 'sgi-10',
  level: 3,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`$a_n$ היא סדרה הנדסית אינסופית מתכנסת שמנתה $q$. סכום כל איברי הסדרה הוא $24$, וסכום הריבועים של כל איברי הסדרה הוא $192$. בשרטוט מוצג האיבר הראשון של הסדרה, בלי ערכו.`,
  diagram: { kind: 'seq', terms: [12], style: 'bars', labels: false },
  solutionDiagram: { kind: 'seq', terms: [12, 6, 3, 1.5, 0.75, 0.375], style: 'bars', highlight: [3, 6] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את מנת הסדרה $q$.`,
      hints: [String.raw`כתבו שתי משוואות: אחת לסכום הסדרה, ואחת לסכום סדרת הריבועים (שהאיבר הראשון שלה $a_1^2$ ומנתה $q^2$).`, String.raw`$\dfrac{a_1}{1-q}=24$ ו-$\dfrac{a_1^2}{1-q^2}=192$. פרקו: $1-q^2=(1-q)(1+q)$.`, String.raw`חלקו את המשוואה השנייה בראשונה, וקבלו $\dfrac{a_1}{1+q}=8$.`],
      check: { kind: 'numeric', answer: 0.5, verify: '(24-192/24)/(24+192/24)' },
      short: String.raw`מחילוק המשוואות: $\dfrac{a_1}{1+q}=8$. מכאן $24(1-q)=8(1+q)$ ו-$q=\dfrac12$.`,
      full: [String.raw`סכום הסדרה: $\dfrac{a_1}{1-q}=24$.`, String.raw`סדרת הריבועים הנדסית, האיבר הראשון שלה $a_1^2$ ומנתה $q^2$ (גם היא בין $-1$ ל-$1$). לכן $\dfrac{a_1^2}{1-q^2}=192$.`, String.raw`כותבים $\dfrac{a_1^2}{1-q^2}=\dfrac{a_1}{1-q}\cdot\dfrac{a_1}{1+q}$, ולכן $24\cdot\dfrac{a_1}{1+q}=192$, כלומר $\dfrac{a_1}{1+q}=8$.`, String.raw`מהמשוואה הראשונה $a_1=24(1-q)$, ומהאחרונה $a_1=8(1+q)$. משווים: $24-24q=8+8q$.`, String.raw`$32q=16$, ולכן $q=\dfrac12$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $a_1$.`,
      hints: [String.raw`הציבו את $q$ שמצאתם באחת המשוואות.`],
      check: { kind: 'numeric', answer: 12, verify: '24*(1-(24-192/24)/(24+192/24))' },
      short: String.raw`$a_1=24(1-q)=24\cdot\dfrac12=12$.`,
      full: [String.raw`$a_1=24(1-q)=24\cdot\left(1-\dfrac12\right)=12$.`, String.raw`בדיקה: $\dfrac{12}{1-\frac12}=24$ ו-$\dfrac{144}{1-\frac14}=192$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את סכום כל האיברים שמקומם מתחלק ב-$3$: $a_3+a_6+a_9+\dots$`,
      hints: [String.raw`האיברים $a_3,a_6,a_9,\dots$ מהווים סדרה הנדסית. כמה פעמים כופלים ב-$q$ כדי לעבור מ-$a_3$ ל-$a_6$?`, String.raw`האיבר הראשון הוא $a_3=a_1q^2$ והמנה היא $q^3$.`],
      check: { kind: 'numeric', answer: 3.428571429, verify: '12*(1/2)^2/(1-(1/2)^3)' },
      short: String.raw`איבר ראשון $a_3=3$, מנה $q^3=\dfrac18$: $\dfrac{3}{1-\frac18}=\dfrac{24}{7}\approx3.43$.`,
      full: [String.raw`$a_3=a_1q^2=12\cdot\dfrac14=3$.`, String.raw`$\dfrac{a_6}{a_3}=\dfrac{a_9}{a_6}=q^3=\dfrac18$, ולכן זו סדרה הנדסית שמנתה $\dfrac18$.`, String.raw`הסכום: $\dfrac{3}{1-\frac18}=\dfrac{3}{\frac78}=\dfrac{24}{7}\approx3.43$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`מגדירים $b_n=a_n\cdot a_{n+1}$. הוכיחו ש-$b_n$ היא סדרה הנדסית, ומצאו את מנתה.`,
      hints: [String.raw`חשבו את המנה $\dfrac{b_{n+1}}{b_n}$ וצמצמו.`, String.raw`$\dfrac{b_{n+1}}{b_n}=\dfrac{a_{n+1}\cdot a_{n+2}}{a_n\cdot a_{n+1}}=\dfrac{a_{n+2}}{a_n}$.`],
      check: { kind: 'self' },
      short: String.raw`$\dfrac{b_{n+1}}{b_n}=\dfrac{a_{n+2}}{a_n}=q^2=\dfrac14$, מנה קבועה, ולכן $b_n$ הנדסית.`,
      full: [String.raw`$\dfrac{b_{n+1}}{b_n}=\dfrac{a_{n+1}\cdot a_{n+2}}{a_n\cdot a_{n+1}}=\dfrac{a_{n+2}}{a_n}$ (איברי $a_n$ שונים מאפס, ולכן מותר לצמצם).`, String.raw`$a_{n+2}=a_n\cdot q^2$, ולכן $\dfrac{b_{n+1}}{b_n}=q^2=\dfrac14$.`, String.raw`המנה קבועה ואינה תלויה ב-$n$, ולכן $b_n$ סדרה הנדסית שמנתה $\dfrac14$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את סכום כל איברי הסדרה $b_n$.`,
      hints: [String.raw`מצאו את $b_1=a_1\cdot a_2$, והשתמשו במנה שמצאתם בסעיף ד.`],
      check: { kind: 'numeric', answer: 96, verify: '12*(12/2)/(1-(1/2)^2)' },
      short: String.raw`$b_1=12\cdot6=72$, מנה $\dfrac14$: $\dfrac{72}{1-\frac14}=96$.`,
      full: [String.raw`$a_2=a_1q=6$, ולכן $b_1=a_1\cdot a_2=12\cdot6=72$.`, String.raw`מנת $b_n$ היא $\dfrac14$, בין $-1$ ל-$1$, ולכן יש סכום.`, String.raw`$S=\dfrac{72}{1-\frac14}=\dfrac{72}{\frac34}=96$.`],
    },
  ],
};

const e11: Exercise = {
  id: 'sgi-11',
  level: 3,
  topicId: T,
  subtopicIds: BOTH,
  intro: String.raw`כדור משוחרר מגובה $5$ מטר מעל הרצפה. אחרי כל פגיעה ברצפה הכדור עולה לגובה שהוא $60\%$ מהגובה שממנו ירד, ושוב יורד. נסמן $h_1=5$, ונסמן ב-$h_{n+1}$ את הגובה המרבי (במטרים) שאליו מגיע הכדור אחרי הפגיעה ה-$n$ ברצפה. מניחים שהתהליך נמשך בלי סוף. בשרטוט מוצגים $h_1$ ו-$h_2$.`,
  diagram: { kind: 'seq', terms: [5, 3], style: 'bars' },
  solutionDiagram: { kind: 'seq', terms: [5, 3, 1.8, 1.08, 0.648, 0.3888], style: 'bars', highlight: [4] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזה מהבאים מתאר נכון את הסדרה $h_n$, גם בכלל נסיגה וגם בנוסחה לפי מקום?`,
      hints: [String.raw`כל גובה הוא $60\%$ מהגובה שלפניו. כתבו זאת כקשר בין $h_{n+1}$ ל-$h_n$.`, String.raw`בנוסחה לפי מקום של סדרה הנדסית המעריך הוא $n-1$: ב-$h_1$ עוד לא כפלנו במנה אף פעם.`],
      check: { kind: 'choice', options: [String.raw`$h_{n+1}=0.6h_n$, $h_n=5\cdot0.6^{n}$`, String.raw`$h_{n+1}=0.4h_n$, $h_n=5\cdot0.4^{n-1}$`, String.raw`$h_{n+1}=h_n-0.6$, $h_n=5-0.6(n-1)$`, String.raw`$h_{n+1}=0.6h_n$, $h_n=5\cdot0.6^{n-1}$`], correct: 3 },
      short: String.raw`$h_1=5$, $h_{n+1}=0.6h_n$: סדרה הנדסית שמנתה $0.6$, ולכן $h_n=5\cdot0.6^{n-1}$.`,
      full: [String.raw`״$60\%$ מהגובה הקודם״ פירושו כפל ב-$0.6$: $h_{n+1}=0.6h_n$, עם $h_1=5$.`, String.raw`זו סדרה הנדסית שהאיבר הראשון שלה $5$ ומנתה $0.6$, ולכן $h_n=h_1q^{n-1}=5\cdot0.6^{n-1}$.`, String.raw`בדיקה: $h_2=5\cdot0.6=3$, כמו בשרטוט. הנוסחה $5\cdot0.6^{n}$ נותנת $h_1=3$, וזה אינו מתאים.`],
    },
    {
      label: 'ב',
      prompt: String.raw`לאיזה גובה מרבי (במטרים) מגיע הכדור אחרי הפגיעה השלישית ברצפה?`,
      hints: [String.raw`לפי הסימון, הגובה אחרי הפגיעה ה-$n$ הוא $h_{n+1}$. איזה איבר מבקשים כאן?`, String.raw`מבקשים את $h_4=5\cdot0.6^{3}$.`],
      check: { kind: 'numeric', answer: 1.08, verify: '5*0.6^3' },
      short: String.raw`אחרי הפגיעה השלישית: $h_4=5\cdot0.6^3=1.08$ מטר.`,
      full: [String.raw`אחרי הפגיעה הראשונה הגובה הוא $h_2$, אחרי השנייה $h_3$, ואחרי השלישית $h_4$.`, String.raw`$h_4=5\cdot0.6^{4-1}=5\cdot0.216=1.08$ מטר.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הדרך הכוללת (במטרים) שהכדור עובר, מרגע השחרור ועד שהוא נעצר.`,
      hints: [String.raw`את הגובה $h_1$ הכדור עובר פעם אחת (רק בירידה). כל גובה אחר הוא עובר פעמיים: בעלייה ובירידה.`, String.raw`הדרך היא $h_1+2\left(h_2+h_3+h_4+\dots\right)$. הסוגריים הם סדרה הנדסית אינסופית שהאיבר הראשון שלה $h_2=3$.`],
      check: { kind: 'numeric', answer: 20, verify: '5+2*(5*0.6)/(1-0.6)' },
      short: String.raw`$5+2\cdot\dfrac{3}{1-0.6}=5+2\cdot7.5=20$ מטר.`,
      full: [String.raw`הדרך: ירידה של $h_1$, ואחריה עלייה וירידה של $h_2$, עלייה וירידה של $h_3$, וכן הלאה: $h_1+2\left(h_2+h_3+\dots\right)$.`, String.raw`$h_2+h_3+h_4+\dots$ היא סדרה הנדסית אינסופית שהאיבר הראשון שלה $3$ ומנתה $0.6$ (בין $-1$ ל-$1$), וסכומה $\dfrac{3}{1-0.6}=7.5$.`, String.raw`הדרך הכוללת: $5+2\cdot7.5=20$ מטר.`, String.raw`טעות נפוצה: לחשב $2\cdot\dfrac{5}{1-0.6}=25$. כך סופרים גם עלייה לגובה $5$, שלא הייתה.`],
    },
    {
      label: 'ד',
      prompt: String.raw`מאיזה גובה (במטרים) צריך לשחרר את הכדור כדי שאורך הדרך הכוללת שיעבור יהיה $30$ מטר?`,
      hints: [String.raw`סמנו את גובה השחרור ב-$H$ וחזרו על החישוב של סעיף ג עם $H$ במקום $5$.`, String.raw`הדרך היא $H+2\cdot\dfrac{0.6H}{1-0.6}$. פשטו והשוו ל-$30$.`],
      check: { kind: 'numeric', answer: 7.5, verify: '30/(1+2*0.6/(1-0.6))' },
      short: String.raw`הדרך היא $H+2\cdot\dfrac{0.6H}{0.4}=4H$. $4H=30$, ולכן $H=7.5$ מטר.`,
      full: [String.raw`כשמשחררים מגובה $H$, הגבהים הם $H,\ 0.6H,\ 0.6^2H,\dots$`, String.raw`הדרך הכוללת: $H+2\cdot\dfrac{0.6H}{1-0.6}=H+2\cdot1.5H=4H$.`, String.raw`$4H=30$, ולכן $H=7.5$ מטר.`, String.raw`בדיקה מול סעיף ג: עבור $H=5$ מתקבל $4\cdot5=20$.`],
    },
  ],
};

const e12: Exercise = {
  id: 'sgi-12',
  level: 3,
  topicId: T,
  subtopicIds: BOTH,
  intro: String.raw`הסדרה האינסופית $a_n$ מוגדרת לכל $n$ טבעי על ידי כלל הנסיגה $a_1=64$, $a_{n+1}=\dfrac14a_n$. מגדירים שתי סדרות חדשות: $b_n=\sqrt{a_n}$ ו-$c_n=a_n-b_n$. בשרטוט מוצגים שני האיברים הראשונים של $a_n$.`,
  diagram: { kind: 'seq', terms: [64, 16], style: 'bars' },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו נוסחה לפי מקום מתאימה לסדרה $a_n$?`,
      hints: [String.raw`לפי כלל הנסיגה כל איבר הוא רבע מקודמו. איזה סוג סדרה זה?`, String.raw`$a_n=a_1q^{n-1}$. בדקו את התשובה בעזרת $a_1$ ו-$a_2$.`],
      check: { kind: 'choice', options: [String.raw`$a_n=64\cdot\left(\dfrac14\right)^{n}$`, String.raw`$a_n=4^{4-n}$`, String.raw`$a_n=64-48(n-1)$`, String.raw`$a_n=4^{n-4}$`], correct: 1 },
      short: String.raw`סדרה הנדסית: $a_n=64\cdot\left(\dfrac14\right)^{n-1}=4^3\cdot4^{1-n}=4^{4-n}$.`,
      full: [String.raw`$\dfrac{a_{n+1}}{a_n}=\dfrac14$ קבוע, ולכן הסדרה הנדסית: $a_1=64$, $q=\dfrac14$.`, String.raw`$a_n=64\cdot\left(\dfrac14\right)^{n-1}$.`, String.raw`כותבים בבסיס $4$: $64=4^3$ ו-$\left(\dfrac14\right)^{n-1}=4^{1-n}$, ולכן $a_n=4^{3+1-n}=4^{4-n}$.`, String.raw`בדיקה: $a_1=4^3=64$, $a_2=4^2=16$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו ש-$b_n$ היא סדרה הנדסית, ומצאו את האיבר הראשון שלה ואת מנתה.`,
      hints: [String.raw`חשבו את המנה $\dfrac{b_{n+1}}{b_n}$ בעזרת כלל הנסיגה של $a_n$.`, String.raw`$\dfrac{b_{n+1}}{b_n}=\dfrac{\sqrt{a_{n+1}}}{\sqrt{a_n}}=\sqrt{\dfrac{a_{n+1}}{a_n}}$.`],
      check: { kind: 'self' },
      short: String.raw`$\dfrac{b_{n+1}}{b_n}=\sqrt{\dfrac{a_{n+1}}{a_n}}=\sqrt{\dfrac14}=\dfrac12$, מנה קבועה. $b_1=\sqrt{64}=8$.`,
      full: [String.raw`כל איברי $a_n$ חיוביים (האיבר הראשון חיובי והמנה חיובית), ולכן $b_n=\sqrt{a_n}$ מוגדרת וחיובית.`, String.raw`$\dfrac{b_{n+1}}{b_n}=\dfrac{\sqrt{a_{n+1}}}{\sqrt{a_n}}=\sqrt{\dfrac{a_{n+1}}{a_n}}=\sqrt{\dfrac14}=\dfrac12$.`, String.raw`המנה קבועה ואינה תלויה ב-$n$, ולכן $b_n$ סדרה הנדסית שמנתה $\dfrac12$.`, String.raw`האיבר הראשון: $b_1=\sqrt{a_1}=\sqrt{64}=8$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את סכום כל איברי הסדרה $b_n$.`,
      hints: [String.raw`השתמשו באיבר הראשון ובמנה שמצאתם בסעיף ב.`],
      check: { kind: 'numeric', answer: 16, verify: 'sqrt(64)/(1-sqrt(1/4))' },
      short: String.raw`$\dfrac{8}{1-\frac12}=16$.`,
      full: [String.raw`$b_1=8$, והמנה $\dfrac12$ נמצאת בין $-1$ ל-$1$, ולכן יש סכום.`, String.raw`$S=\dfrac{8}{1-\frac12}=16$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`האם $c_n$ היא סדרה הנדסית?`,
      hints: [String.raw`חשבו את שלושת האיברים הראשונים של $c_n$.`, String.raw`$c_1=64-8$, $c_2=16-4$, $c_3=4-2$. השוו את $\dfrac{c_2}{c_1}$ ל-$\dfrac{c_3}{c_2}$.`],
      check: { kind: 'choice', options: [String.raw`כן, ומנתה $\dfrac14$`, String.raw`כן, ומנתה $\dfrac12$`, String.raw`לא, כי $\dfrac{c_2}{c_1}\ne\dfrac{c_3}{c_2}$`], correct: 2 },
      short: String.raw`$c_1=56,\ c_2=12,\ c_3=2$. $\dfrac{12}{56}=\dfrac{3}{14}$ אבל $\dfrac{2}{12}=\dfrac16$, ולכן הסדרה אינה הנדסית.`,
      full: [String.raw`$c_1=a_1-b_1=64-8=56$, $c_2=16-4=12$, $c_3=4-2=2$.`, String.raw`$\dfrac{c_2}{c_1}=\dfrac{12}{56}=\dfrac{3}{14}$, ואילו $\dfrac{c_3}{c_2}=\dfrac{2}{12}=\dfrac16$.`, String.raw`המנות שונות, ולכן $c_n$ אינה סדרה הנדסית. הפרש של שתי סדרות הנדסיות עם מנות שונות אינו סדרה הנדסית.`],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את סכום כל איברי הסדרה $c_n$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$c_n$ אינה הנדסית, אבל כל איבר שלה הוא הפרש של איבר מ-$a_n$ ואיבר מ-$b_n$.`, String.raw`סכום איברי $c_n$ שווה לסכום איברי $a_n$ פחות סכום איברי $b_n$. שני הסכומים קיימים.`],
      check: { kind: 'numeric', answer: 69.3333333333, verify: '64/(1-1/4)-sqrt(64)/(1-sqrt(1/4))' },
      short: String.raw`$\dfrac{64}{1-\frac14}-16=85\dfrac13-16=69\dfrac13\approx69.33$.`,
      full: [String.raw`$c_1+c_2+c_3+\dots=(a_1-b_1)+(a_2-b_2)+\dots=(a_1+a_2+\dots)-(b_1+b_2+\dots)$. מותר להפריד, כי לשתי הסדרות יש סכום.`, String.raw`סכום $a_n$: $\dfrac{64}{1-\frac14}=\dfrac{64}{\frac34}=\dfrac{256}{3}=85\dfrac13$.`, String.raw`סכום $b_n$: $16$ (סעיף ג).`, String.raw`סכום $c_n$: $\dfrac{256}{3}-16=\dfrac{208}{3}\approx69.33$.`],
    },
  ],
};

export const seqGeometricInfinite: ExerciseSet = {
  id: 'seq-geometric-infinite',
  questionnaire: '35581',
  title: 'סדרה הנדסית אינסופית וכלל נסיגה',
  topicIds: ['sequences'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
