import type { Exercise, ExerciseSet } from './types';

/**
 * סט: סדרה הנדסית, איבר כללי וסכום (שאלון 35581, שאלת הסדרות).
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * רק סדרה הנדסית סופית: סדרה אינסופית וכלל נסיגה שייכים לסטים אחרים.
 */

const T = 'sequences';
const GEO = ['seq-geometric'];

const e1: Exercise = {
  id: 'sqg-1',
  level: 1,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בשרטוט מוצגים שלושת האיברים הראשונים של סדרה הנדסית $a_n$: $2,\ 10,\ 50$.`,
  diagram: { kind: 'seq', terms: [2, 10, 50], style: 'bars' },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $a_6$.`,
      hints: [String.raw`בסדרה הנדסית המנה בין כל איבר לאיבר שלפניו קבועה. מצאו אותה משני איברים סמוכים.`, String.raw`האיבר הכללי של סדרה הנדסית: $a_n=a_1\cdot q^{n-1}$. שימו לב שהמעריך הוא $n-1$ ולא $n$.`],
      check: { kind: 'numeric', answer: 6250, verify: '2*(10/2)^(6-1)' },
      short: String.raw`$q=\dfrac{10}{2}=5$, ולכן $a_6=2\cdot5^{5}=6250$.`,
      full: [String.raw`מנת הסדרה: $q=\dfrac{a_2}{a_1}=\dfrac{10}{2}=5$ (בדיקה: $\dfrac{50}{10}=5$).`, String.raw`האיבר הכללי: $a_n=a_1\cdot q^{n-1}=2\cdot5^{n-1}$.`, String.raw`מציבים $n=6$: $a_6=2\cdot5^{5}=2\cdot3125=6250$.`, String.raw`טעות נפוצה: לחשב $2\cdot5^{6}$. מהאיבר הראשון לאיבר השישי כופלים במנה רק חמש פעמים.`],
    },
  ],
};

const e2: Exercise = {
  id: 'sqg-2',
  level: 1,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בסדרה הנדסית $a_n$ נתון: $a_1=5$ ו-$a_4=320$. בשרטוט מסומנים שני האיברים הנתונים לפי מקומם בסדרה (הציר האופקי הוא המקום $n$).`,
  diagram: { kind: 'plot', xRange: [0, 5], yRange: [0, 380], functions: [], points: [{ x: 1, y: 5, label: 'a₁ = 5' }, { x: 4, y: 320, label: 'a₄ = 320' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את מנת הסדרה $q$.`,
      hints: [String.raw`כמה פעמים כופלים במנה כדי לעבור מהאיבר הראשון לאיבר הרביעי?`, String.raw`$a_4=a_1\cdot q^{3}$. הציבו את הנתונים ובודדו את $q^3$.`],
      check: { kind: 'numeric', answer: 4, verify: 'nthRoot(320/5, 3)' },
      short: String.raw`$a_4=a_1q^3$, כלומר $q^3=\dfrac{320}{5}=64$ ולכן $q=4$.`,
      full: [String.raw`לפי נוסחת האיבר הכללי: $a_4=a_1\cdot q^{3}$.`, String.raw`מציבים: $320=5q^3$, ולכן $q^3=64$.`, String.raw`למשוואה $q^3=64$ יש פתרון ממשי יחיד: $q=4$.`, String.raw`בדיקה: $5,\ 20,\ 80,\ 320$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'sqg-3',
  level: 1,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בסדרה הנדסית $a_n$ נתון: $a_1=6$ ומנת הסדרה היא $q=2$. בשרטוט מוצגים שלושת האיברים הראשונים של הסדרה.`,
  diagram: { kind: 'seq', terms: [6, 12, 24], style: 'bars' },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את סכום שבעת האיברים הראשונים של הסדרה, $S_7$.`,
      hints: [String.raw`אין צורך לחשב את כל שבעת האיברים ולחבר: יש נוסחה לסכום $n$ האיברים הראשונים של סדרה הנדסית.`, String.raw`$S_n=\dfrac{a_1\left(q^{n}-1\right)}{q-1}$. כאן המעריך הוא $n$, שלא כמו בנוסחת האיבר הכללי.`],
      check: { kind: 'numeric', answer: 762, verify: '6*(2^7-1)/(2-1)' },
      short: String.raw`$S_7=\dfrac{6\left(2^{7}-1\right)}{2-1}=6\cdot127=762$.`,
      full: [String.raw`נוסחת הסכום: $S_n=\dfrac{a_1\left(q^{n}-1\right)}{q-1}$.`, String.raw`מציבים $a_1=6$, $q=2$, $n=7$: $S_7=\dfrac{6\left(2^{7}-1\right)}{2-1}$.`, String.raw`$2^7=128$, ולכן $S_7=6\cdot127=762$.`, String.raw`בדיקה בחיבור ישיר: $6+12+24+48+96+192+384=762$.`],
    },
  ],
};

const e4: Exercise = {
  id: 'sqg-4',
  level: 1,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בסדרה הנדסית $a_n$ נתון: $a_1=7$ ומנת הסדרה היא $q=3$. בשרטוט מוצגים שלושת האיברים הראשונים של הסדרה.`,
  diagram: { kind: 'seq', terms: [7, 21, 63], style: 'bars' },
  sections: [
    {
      label: 'א',
      prompt: String.raw`אחד מאיברי הסדרה הוא $5103$. מצאו את מקומו בסדרה, $n$.`,
      hints: [String.raw`כתבו את האיבר הכללי של הסדרה והשוו אותו ל-$5103$.`, String.raw`מהמשוואה $7\cdot3^{n-1}=5103$ מקבלים $3^{n-1}=729$. איזו חזקה של $3$ שווה ל-$729$?`],
      check: { kind: 'numeric', answer: 7, verify: 'log(5103/7, 3) + 1' },
      short: String.raw`$7\cdot3^{n-1}=5103$, כלומר $3^{n-1}=729=3^6$, ולכן $n=7$.`,
      full: [String.raw`האיבר הכללי: $a_n=7\cdot3^{n-1}$.`, String.raw`דורשים $a_n=5103$: $7\cdot3^{n-1}=5103$, ולכן $3^{n-1}=729$.`, String.raw`$729=3^6$, ולכן $n-1=6$.`, String.raw`$n=7$. טעות נפוצה: לעצור ב-$6$ ולשכוח שהמעריך הוא $n-1$.`],
    },
  ],
};

const e5: Exercise = {
  id: 'sqg-5',
  level: 2,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בסדרה הנדסית $a_n$ נתון: $a_3=20$ ו-$a_6=160$. בשרטוט מסומנים שני האיברים הנתונים לפי מקומם בסדרה (הציר האופקי הוא המקום $n$).`,
  diagram: { kind: 'plot', xRange: [0, 7], yRange: [0, 190], functions: [], points: [{ x: 3, y: 20, label: 'a₃ = 20' }, { x: 6, y: 160, label: 'a₆ = 160' }] },
  solutionDiagram: { kind: 'seq', terms: [5, 10, 20, 40, 80, 160, 320, 640], style: 'bars', highlight: [3, 6] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את מנת הסדרה $q$.`,
      hints: [String.raw`כתבו כל אחד משני הנתונים בעזרת $a_1$ ו-$q$.`, String.raw`$a_1q^2=20$ ו-$a_1q^5=160$. חלקו את המשוואה השנייה בראשונה, וכך $a_1$ יצטמצם.`],
      check: { kind: 'numeric', answer: 2, verify: 'nthRoot(160/20, 3)' },
      short: String.raw`$\dfrac{a_6}{a_3}=q^3=\dfrac{160}{20}=8$, ולכן $q=2$.`,
      full: [String.raw`$a_3=a_1q^2=20$ ו-$a_6=a_1q^5=160$.`, String.raw`מחלקים את המשוואה השנייה בראשונה: $\dfrac{a_1q^5}{a_1q^2}=\dfrac{160}{20}$, כלומר $q^3=8$.`, String.raw`$q=2$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את האיבר הראשון $a_1$.`,
      hints: [String.raw`הציבו את המנה שמצאתם באחת משתי המשוואות.`, String.raw`$a_1\cdot q^2=20$.`],
      check: { kind: 'numeric', answer: 5, verify: '20/nthRoot(160/20, 3)^2' },
      short: String.raw`$a_1\cdot2^2=20$, ולכן $a_1=5$.`,
      full: [String.raw`מציבים $q=2$ במשוואה $a_1q^2=20$: $4a_1=20$.`, String.raw`$a_1=5$.`, String.raw`בדיקה במשוואה השנייה: $a_6=5\cdot2^5=160$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את סכום שמונת האיברים הראשונים של הסדרה.`,
      hints: [String.raw`עכשיו ידועים $a_1$ ו-$q$, ואפשר להציב בנוסחת הסכום.`, String.raw`$S_8=\dfrac{a_1\left(q^{8}-1\right)}{q-1}$.`],
      check: { kind: 'numeric', answer: 1275, verify: '(20/nthRoot(8, 3)^2)*(nthRoot(8, 3)^8-1)/(nthRoot(8, 3)-1)' },
      short: String.raw`$S_8=\dfrac{5\left(2^{8}-1\right)}{2-1}=5\cdot255=1275$.`,
      full: [String.raw`$S_8=\dfrac{a_1\left(q^{8}-1\right)}{q-1}=\dfrac{5\left(2^{8}-1\right)}{2-1}$.`, String.raw`$2^8=256$, ולכן $S_8=5\cdot255=1275$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'sqg-6',
  level: 2,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בשרטוט מוצגים שלושת האיברים הראשונים של סדרה הנדסית $a_n$: $96,\ 48,\ 24$.`,
  diagram: { kind: 'seq', terms: [96, 48, 24], style: 'bars' },
  solutionDiagram: { kind: 'seq', terms: [96, 48, 24, 12, 6, 3, 1.5, 0.75], style: 'bars', highlight: [8] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו נוסחה היא האיבר הכללי של הסדרה?`,
      hints: [String.raw`מצאו את המנה: חלקו איבר באיבר שלפניו (ולא להיפך).`, String.raw`הציבו $n=1$ ו-$n=2$ בכל אחת מהנוסחאות ובדקו אם מתקבלים $96$ ו-$48$.`],
      check: { kind: 'choice', options: [String.raw`$a_n=96\cdot2^{n-1}$`, String.raw`$a_n=96\cdot\left(\dfrac12\right)^{n}$`, String.raw`$a_n=96\cdot\left(\dfrac12\right)^{n-1}$`, String.raw`$a_n=96-48(n-1)$`], correct: 2 },
      short: String.raw`$q=\dfrac{48}{96}=\dfrac12$, ולכן $a_n=96\cdot\left(\dfrac12\right)^{n-1}$.`,
      full: [String.raw`מנת הסדרה: $q=\dfrac{a_2}{a_1}=\dfrac{48}{96}=\dfrac12$.`, String.raw`האיבר הכללי: $a_n=a_1q^{n-1}=96\cdot\left(\dfrac12\right)^{n-1}$.`, String.raw`הנוסחה $96\cdot\left(\dfrac12\right)^{n}$ נותנת $48$ כבר עבור $n=1$, והנוסחה $96-48(n-1)$ נותנת $a_3=0$ ולא $24$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`אחד מאיברי הסדרה הוא $\dfrac34$. מצאו את מקומו בסדרה.`,
      hints: [String.raw`השוו את האיבר הכללי ל-$\dfrac34$ ובודדו את החזקה.`, String.raw`$\left(\dfrac12\right)^{n-1}=\dfrac{3}{4\cdot96}=\dfrac{1}{128}$. כתבו את $128$ כחזקה של $2$.`],
      check: { kind: 'numeric', answer: 8, verify: 'log((3/4)/96, 1/2) + 1' },
      short: String.raw`$\left(\dfrac12\right)^{n-1}=\dfrac{1}{128}=\left(\dfrac12\right)^{7}$, ולכן $n=8$.`,
      full: [String.raw`$96\cdot\left(\dfrac12\right)^{n-1}=\dfrac34$.`, String.raw`מחלקים ב-$96$: $\left(\dfrac12\right)^{n-1}=\dfrac{3}{384}=\dfrac{1}{128}$.`, String.raw`$128=2^7$, ולכן $n-1=7$ ו-$n=8$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את סכום כל איברי הסדרה מהאיבר הראשון ועד האיבר $\dfrac34$ (כולל).`,
      hints: [String.raw`לפי סעיף ב, כמה איברים מחברים?`, String.raw`כאשר $0<q<1$ נוח לכתוב את נוסחת הסכום בצורה $S_n=\dfrac{a_1\left(1-q^{n}\right)}{1-q}$.`],
      check: { kind: 'numeric', answer: 191.25, verify: '96*(1-(1/2)^8)/(1-1/2)' },
      short: String.raw`$S_8=\dfrac{96\left(1-\left(\frac12\right)^{8}\right)}{1-\frac12}=192\cdot\dfrac{255}{256}=191.25$.`,
      full: [String.raw`האיבר $\dfrac34$ הוא האיבר השמיני, ולכן מחשבים את $S_8$.`, String.raw`$S_8=\dfrac{96\left(1-\left(\frac12\right)^{8}\right)}{1-\frac12}=192\cdot\left(1-\dfrac{1}{256}\right)$.`, String.raw`$S_8=192\cdot\dfrac{255}{256}=\dfrac{765}{4}=191.25$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'sqg-7',
  level: 2,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בסדרה הנדסית $a_n$ נתון: $a_1=5$ ו-$a_3=45$. בשרטוט מסומנים שני האיברים הנתונים לפי מקומם בסדרה (הציר האופקי הוא המקום $n$).`,
  diagram: { kind: 'plot', xRange: [0, 4], yRange: [0, 55], functions: [], points: [{ x: 1, y: 5, label: 'a₁ = 5' }, { x: 3, y: 45, label: 'a₃ = 45' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`נתון שכל איברי הסדרה חיוביים. מצאו את מנת הסדרה $q$.`,
      hints: [String.raw`$a_3=a_1q^2$. כמה פתרונות יש למשוואה שמתקבלת?`, String.raw`$q^2=9$ נותן $q=3$ או $q=-3$. איזה מהם מתאים לסדרה שכל איבריה חיוביים?`],
      check: { kind: 'numeric', answer: 3, verify: 'sqrt(45/5)' },
      short: String.raw`$q^2=\dfrac{45}{5}=9$, והאיברים חיוביים, ולכן $q=3$.`,
      full: [String.raw`$a_3=a_1q^2$, כלומר $45=5q^2$ ולכן $q^2=9$.`, String.raw`$q=3$ או $q=-3$.`, String.raw`אם $q=-3$ אז $a_2=-15<0$, בניגוד לנתון. לכן $q=3$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`סכום $n$ האיברים הראשונים של הסדרה (שכל איבריה חיוביים) הוא $1820$. מצאו את $n$.`,
      hints: [String.raw`הציבו את $a_1$ ואת $q$ בנוסחת הסכום והשוו ל-$1820$.`, String.raw`$\dfrac{5\left(3^{n}-1\right)}{2}=1820$. בודדו את $3^n$.`],
      check: { kind: 'numeric', answer: 6, verify: 'log(1820*(3-1)/5 + 1, 3)' },
      short: String.raw`$\dfrac{5\left(3^{n}-1\right)}{2}=1820$, כלומר $3^n=729=3^6$, ולכן $n=6$.`,
      full: [String.raw`$S_n=\dfrac{a_1\left(q^{n}-1\right)}{q-1}=\dfrac{5\left(3^{n}-1\right)}{2}$.`, String.raw`$\dfrac{5\left(3^{n}-1\right)}{2}=1820$, ולכן $3^n-1=728$.`, String.raw`$3^n=729=3^6$, ולכן $n=6$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מוותרים על הנתון שכל האיברים חיוביים. יש סדרה הנדסית נוספת שמקיימת $a_1=5$ ו-$a_3=45$. חשבו את סכום ששת האיברים הראשונים של הסדרה הנוספת.`,
      hints: [String.raw`בסדרה הנוספת המנה היא הפתרון השני של $q^2=9$.`, String.raw`הציבו $q=-3$ בנוסחת הסכום, עם סוגריים: $(-3)^6$ חיובי, והמכנה הוא $-3-1$.`],
      check: { kind: 'numeric', answer: -910, verify: '5*((-sqrt(45/5))^6-1)/(-sqrt(45/5)-1)' },
      short: String.raw`$q=-3$: $S_6=\dfrac{5\left((-3)^{6}-1\right)}{-3-1}=\dfrac{5\cdot728}{-4}=-910$.`,
      full: [String.raw`הסדרה הנוספת מתקבלת עבור $q=-3$: $5,\ -15,\ 45,\ -135,\ 405,\ -1215$.`, String.raw`$S_6=\dfrac{5\left((-3)^{6}-1\right)}{-3-1}=\dfrac{5\cdot(729-1)}{-4}$.`, String.raw`$S_6=\dfrac{3640}{-4}=-910$.`, String.raw`בדיקה: $5-15+45-135+405-1215=-910$.`],
    },
  ],
};

const e8: Exercise = {
  id: 'sqg-8',
  level: 2,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בשרטוט מוצגים שני האיברים הראשונים של סדרה הנדסית $a_n$: $a_1=3$ ו-$a_2=-6$.`,
  diagram: { kind: 'seq', terms: [3, -6] },
  solutionDiagram: { kind: 'seq', terms: [3, -6, 12, -24, 48, -96, 192, -384, 768], style: 'bars', highlight: [6, 9] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $a_6$.`,
      hints: [String.raw`המנה שלילית, ולכן סימני האיברים מתחלפים. מה הסימן של האיברים שבמקומות הזוגיים?`, String.raw`$q=\dfrac{-6}{3}=-2$ ו-$a_6=a_1q^5$. הקפידו על סוגריים: $(-2)^5$.`],
      check: { kind: 'numeric', answer: -96, verify: '3*(-6/3)^5' },
      short: String.raw`$q=-2$, ולכן $a_6=3\cdot(-2)^5=-96$.`,
      full: [String.raw`$q=\dfrac{a_2}{a_1}=\dfrac{-6}{3}=-2$.`, String.raw`$a_6=a_1q^5=3\cdot(-2)^5$.`, String.raw`$(-2)^5=-32$ (חזקה אי-זוגית של מספר שלילי היא שלילית), ולכן $a_6=-96$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את סכום שמונת האיברים הראשונים של הסדרה.`,
      hints: [String.raw`נוסחת הסכום נכונה גם למנה שלילית. הציבו בזהירות.`, String.raw`$S_8=\dfrac{3\left((-2)^{8}-1\right)}{-2-1}$. המונה חיובי והמכנה שלילי.`],
      check: { kind: 'numeric', answer: -255, verify: '3*((-6/3)^8-1)/((-6/3)-1)' },
      short: String.raw`$S_8=\dfrac{3\left((-2)^{8}-1\right)}{-2-1}=\dfrac{3\cdot255}{-3}=-255$.`,
      full: [String.raw`$S_8=\dfrac{a_1\left(q^{8}-1\right)}{q-1}=\dfrac{3\left((-2)^{8}-1\right)}{-2-1}$.`, String.raw`$(-2)^8=256$, ולכן $S_8=\dfrac{3\cdot255}{-3}=-255$.`, String.raw`הסכום שלילי כי האיבר האחרון שמחברים, $a_8=-384$, שלילי וגדול בערכו המוחלט מסכום כל קודמיו.`],
    },
    {
      label: 'ג',
      prompt: String.raw`אחד מאיברי הסדרה הוא $768$. מצאו את מקומו בסדרה.`,
      hints: [String.raw`$3\cdot(-2)^{n-1}=768$. בודדו את החזקה.`, String.raw`$(-2)^{n-1}=256$. התוצאה חיובית, ולכן המעריך $n-1$ זוגי. $256=2^8$.`],
      check: { kind: 'numeric', answer: 9, verify: 'log(768/3, 2) + 1' },
      short: String.raw`$(-2)^{n-1}=256=(-2)^8$, ולכן $n=9$.`,
      full: [String.raw`$a_n=3\cdot(-2)^{n-1}=768$, ולכן $(-2)^{n-1}=256$.`, String.raw`$256=2^8=(-2)^8$, ולכן $n-1=8$.`, String.raw`$n=9$. המקום אי-זוגי, כמצופה מאיבר חיובי בסדרה הזאת.`],
    },
  ],
};

const e9: Exercise = {
  id: 'sqg-9',
  level: 3,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`נועה פתחה תוכנית חיסכון. בחודש הראשון היא הפקידה $64$ שקלים, ובכל חודש שאחריו היא מפקידה סכום גדול פי $1.5$ מהסכום שהפקידה בחודש הקודם. נסמן ב-$a_n$ את הסכום (בשקלים) שנועה מפקידה בחודש ה-$n$. בשרטוט מוצגות ההפקדות בשני החודשים הראשונים.`,
  diagram: { kind: 'seq', terms: [64, 96], style: 'bars' },
  solutionDiagram: { kind: 'seq', terms: [64, 96, 144, 216, 324, 486, 729, 1093.5, 1640.25, 2460.375], style: 'bars', highlight: [10] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כמה שקלים נועה מפקידה בחודש הרביעי?`,
      hints: [String.raw`ההפקדות מהוות סדרה הנדסית. מהם $a_1$ ו-$q$?`, String.raw`$a_4=a_1q^3$ עם $a_1=64$ ו-$q=1.5$.`],
      check: { kind: 'numeric', answer: 216, verify: '64*1.5^3' },
      short: String.raw`$a_4=64\cdot1.5^3=216$ שקלים.`,
      full: [String.raw`כל הפקדה גדולה פי $1.5$ מקודמתה, ולכן ההפקדות הן סדרה הנדסית עם $a_1=64$ ו-$q=1.5$.`, String.raw`$a_4=a_1q^3=64\cdot1.5^3=64\cdot3.375=216$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`באיזה חודש נועה מפקידה $729$ שקלים?`,
      hints: [String.raw`פתרו את המשוואה $64\cdot1.5^{n-1}=729$.`, String.raw`כתבו $1.5=\dfrac32$. אז $\left(\dfrac32\right)^{n-1}=\dfrac{729}{64}$, ו-$729=3^6$, $64=2^6$.`],
      check: { kind: 'numeric', answer: 7, verify: 'log(729/64, 1.5) + 1' },
      short: String.raw`$\left(\dfrac32\right)^{n-1}=\dfrac{729}{64}=\left(\dfrac32\right)^{6}$, ולכן $n=7$.`,
      full: [String.raw`$a_n=64\cdot1.5^{n-1}=729$, ולכן $1.5^{n-1}=\dfrac{729}{64}$.`, String.raw`$\dfrac{729}{64}=\dfrac{3^6}{2^6}=\left(\dfrac32\right)^{6}$, ולכן $n-1=6$.`, String.raw`$n=7$: בחודש השביעי.`],
    },
    {
      label: 'ג',
      prompt: String.raw`כמה שקלים נועה הפקידה בסך הכול בששת החודשים הראשונים?`,
      hints: [String.raw`סך ההפקדות הוא סכום ששת האיברים הראשונים של הסדרה.`, String.raw`$S_6=\dfrac{64\left(1.5^{6}-1\right)}{1.5-1}$.`],
      check: { kind: 'numeric', answer: 1330, verify: '64*(1.5^6-1)/(1.5-1)' },
      short: String.raw`$S_6=\dfrac{64\left(1.5^{6}-1\right)}{0.5}=128\cdot10.390625=1330$ שקלים.`,
      full: [String.raw`$S_6=\dfrac{a_1\left(q^{6}-1\right)}{q-1}=\dfrac{64\left(1.5^{6}-1\right)}{0.5}$.`, String.raw`$1.5^6=11.390625$, ולכן $S_6=128\cdot10.390625=1330$.`, String.raw`בדיקה: $64+96+144+216+324+486=1330$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`באיזה חודש ההפקדה החודשית תהיה לראשונה גדולה מ-$2000$ שקלים?`,
      hints: [String.raw`דורשים $64\cdot1.5^{n-1}>2000$, ומחפשים את ה-$n$ הטבעי הקטן ביותר שמקיים זאת.`, String.raw`$1.5^{n-1}>31.25$. חשבו חזקות של $1.5$ במחשבון (או המשיכו את הסדרה מהאיבר השביעי) עד שעוברים את הסף.`],
      check: { kind: 'numeric', answer: 10, verify: 'ceil(log(2000/64, 1.5)) + 1' },
      short: String.raw`$1.5^{n-1}>31.25$; $1.5^8\approx25.6$ ו-$1.5^9\approx38.4$, ולכן $n-1=9$ ו-$n=10$.`,
      full: [String.raw`$64\cdot1.5^{n-1}>2000$, ולכן $1.5^{n-1}>31.25$.`, String.raw`$1.5^8\approx25.63<31.25$, ואילו $1.5^9\approx38.44>31.25$.`, String.raw`הסדרה עולה, ולכן המעריך הקטן ביותר שמתאים הוא $n-1=9$, כלומר $n=10$.`, String.raw`בדיקה: $a_9=64\cdot1.5^8=1640.25$ ו-$a_{10}=64\cdot1.5^9\approx2460.4$. בחודש העשירי.`],
    },
  ],
};

const e10: Exercise = {
  id: 'sqg-10',
  level: 3,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בסדרה $a_n$, סכום $n$ האיברים הראשונים נתון לכל $n$ טבעי בנוסחה $S_n=5\left(2^{n}-1\right)$. בשרטוט מוצגים שלושת הסכומים הראשונים: $S_1$, $S_2$, $S_3$ (ולא איברי הסדרה).`,
  diagram: { kind: 'seq', terms: [5, 15, 35], style: 'bars' },
  solutionDiagram: { kind: 'seq', terms: [5, 10, 20, 40, 80, 160], style: 'bars' },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $a_3$.`,
      hints: [String.raw`$S_3=a_1+a_2+a_3$ ו-$S_2=a_1+a_2$. מה מקבלים כשמחסרים?`, String.raw`$a_3=S_3-S_2$.`],
      check: { kind: 'numeric', answer: 20, verify: '5*(2^3-1) - 5*(2^2-1)' },
      short: String.raw`$a_3=S_3-S_2=35-15=20$.`,
      full: [String.raw`$S_3=5\left(2^3-1\right)=35$ ו-$S_2=5\left(2^2-1\right)=15$.`, String.raw`$a_3=S_3-S_2=35-15=20$.`, String.raw`טעות נפוצה: לחשוב ש-$S_3$ הוא האיבר השלישי. $S_3$ הוא סכום שלושת האיברים הראשונים.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו שלכל $n$ טבעי $a_n=5\cdot2^{n-1}$, והסבירו מדוע הסדרה הנדסית.`,
      hints: [String.raw`לכל $n\ge2$ מתקיים $a_n=S_n-S_{n-1}$. את $a_1$ בודקים בנפרד: $a_1=S_1$.`, String.raw`$S_n-S_{n-1}=5\cdot2^{n}-5\cdot2^{n-1}$. הוציאו $5\cdot2^{n-1}$ כגורם משותף.`, String.raw`כדי להראות שהסדרה הנדסית, חשבו את המנה $\dfrac{a_{n+1}}{a_n}$ והראו שהיא קבועה.`],
      check: { kind: 'self' },
      short: String.raw`$a_n=S_n-S_{n-1}=5\cdot2^{n}-5\cdot2^{n-1}=5\cdot2^{n-1}$ (וגם $a_1=S_1=5$), והמנה $\dfrac{a_{n+1}}{a_n}=2$ קבועה.`,
      full: [String.raw`עבור $n\ge2$: $a_n=S_n-S_{n-1}=5\left(2^{n}-1\right)-5\left(2^{n-1}-1\right)=5\cdot2^{n}-5\cdot2^{n-1}$.`, String.raw`מוציאים גורם משותף: $a_n=5\cdot2^{n-1}(2-1)=5\cdot2^{n-1}$.`, String.raw`עבור $n=1$: $a_1=S_1=5\left(2^1-1\right)=5$, וגם הנוסחה נותנת $5\cdot2^{0}=5$. לכן הנוסחה נכונה לכל $n$ טבעי.`, String.raw`$\dfrac{a_{n+1}}{a_n}=\dfrac{5\cdot2^{n}}{5\cdot2^{n-1}}=2$. המנה קבועה ואינה תלויה ב-$n$, ולכן הסדרה הנדסית, עם $a_1=5$ ו-$q=2$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`סכום $n$ האיברים הראשונים של הסדרה הוא $2555$. מצאו את $n$.`,
      hints: [String.raw`השוו את הנוסחה הנתונה של $S_n$ ל-$2555$.`, String.raw`$2^n-1=511$.`],
      check: { kind: 'numeric', answer: 9, verify: 'log2(2555/5 + 1)' },
      short: String.raw`$5\left(2^{n}-1\right)=2555$, כלומר $2^n=512=2^9$, ולכן $n=9$.`,
      full: [String.raw`$5\left(2^{n}-1\right)=2555$, ולכן $2^n-1=511$.`, String.raw`$2^n=512=2^9$.`, String.raw`$n=9$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון שעבור $n$ מסוים מתקיים $\dfrac{S_{2n}}{S_n}=33$. מצאו את $n$.`,
      hints: [String.raw`כתבו את $S_{2n}$ לפי הנוסחה: $S_{2n}=5\left(2^{2n}-1\right)$.`, String.raw`$2^{2n}-1=\left(2^{n}\right)^2-1$ הוא הפרש ריבועים: $\left(2^n-1\right)\left(2^n+1\right)$. צמצמו.`],
      check: { kind: 'numeric', answer: 5, verify: 'log2(33 - 1)' },
      short: String.raw`$\dfrac{S_{2n}}{S_n}=\dfrac{2^{2n}-1}{2^{n}-1}=2^n+1=33$, ולכן $2^n=32$ ו-$n=5$.`,
      full: [String.raw`$\dfrac{S_{2n}}{S_n}=\dfrac{5\left(2^{2n}-1\right)}{5\left(2^{n}-1\right)}=\dfrac{2^{2n}-1}{2^{n}-1}$.`, String.raw`לפי הפרש ריבועים: $2^{2n}-1=\left(2^n-1\right)\left(2^n+1\right)$, ולכן המנה שווה ל-$2^n+1$.`, String.raw`$2^n+1=33$, כלומר $2^n=32=2^5$.`, String.raw`$n=5$. בדיקה: $S_5=155$, $S_{10}=5115$, ואכן $\dfrac{5115}{155}=33$.`],
    },
  ],
};

const e11: Exercise = {
  id: 'sqg-11',
  level: 3,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`בסדרה הנדסית סופית האיבר הראשון הוא $15$, האיבר האחרון הוא $1920$, וסכום כל איברי הסדרה הוא $3825$. בשרטוט מוצג האיבר הראשון של הסדרה.`,
  diagram: { kind: 'seq', terms: [15], style: 'bars' },
  solutionDiagram: { kind: 'seq', terms: [15, 30, 60, 120, 240, 480, 960, 1920], style: 'bars', highlight: [6, 7, 8] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את מנת הסדרה $q$.`,
      hints: [String.raw`נסמן ב-$n$ את מספר האיברים. כתבו שתי משוואות: אחת לאיבר האחרון ואחת לסכום.`, String.raw`$a_1q^{n-1}=1920$, ולכן $a_1q^{n}=1920q$. הציבו זאת בנוסחת הסכום $S_n=\dfrac{a_1q^{n}-a_1}{q-1}$.`, String.raw`מתקבלת משוואה ממעלה ראשונה ב-$q$: $\dfrac{1920q-15}{q-1}=3825$.`],
      check: { kind: 'numeric', answer: 2, verify: '(3825 - 15)/(3825 - 1920)' },
      short: String.raw`$S_n=\dfrac{a_nq-a_1}{q-1}$: $\dfrac{1920q-15}{q-1}=3825$, כלומר $1905q=3810$ ו-$q=2$.`,
      full: [String.raw`נסמן ב-$n$ את מספר האיברים. האיבר האחרון: $a_n=15q^{n-1}=1920$, ולכן $15q^{n}=1920q$.`, String.raw`הסכום: $S_n=\dfrac{15\left(q^{n}-1\right)}{q-1}=\dfrac{15q^{n}-15}{q-1}=\dfrac{1920q-15}{q-1}$.`, String.raw`$\dfrac{1920q-15}{q-1}=3825$, ולכן $1920q-15=3825q-3825$.`, String.raw`$1905q=3810$, כלומר $q=2$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`כמה איברים יש בסדרה?`,
      hints: [String.raw`הציבו את המנה במשוואת האיבר האחרון.`, String.raw`$15\cdot2^{n-1}=1920$, ולכן $2^{n-1}=128$.`],
      check: { kind: 'numeric', answer: 8, verify: 'log2(1920/15) + 1' },
      short: String.raw`$2^{n-1}=\dfrac{1920}{15}=128=2^7$, ולכן $n=8$.`,
      full: [String.raw`$15\cdot2^{n-1}=1920$, ולכן $2^{n-1}=128$.`, String.raw`$128=2^7$, ולכן $n-1=7$.`, String.raw`בסדרה $8$ איברים.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את סכום שלושת האיברים האחרונים של הסדרה.`,
      hints: [String.raw`אפשר לחשב את שלושת האיברים ולחבר, ואפשר להיעזר בסכומים: מה נשאר כשמורידים מסכום הסדרה כולה את סכום חמשת האיברים הראשונים?`, String.raw`$a_6+a_7+a_8=S_8-S_5$.`],
      check: { kind: 'numeric', answer: 3360, verify: '1920 + 1920/2 + 1920/2^2' },
      short: String.raw`$a_6+a_7+a_8=480+960+1920=3360$ (או $S_8-S_5=3825-465$).`,
      full: [String.raw`דרך א: הולכים אחורה מהאיבר האחרון ומחלקים במנה: $a_8=1920$, $a_7=960$, $a_6=480$.`, String.raw`$480+960+1920=3360$.`, String.raw`דרך ב: $S_5=\dfrac{15\left(2^{5}-1\right)}{2-1}=465$, ולכן $S_8-S_5=3825-465=3360$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`ממשיכים את הסדרה באותה חוקיות ומוסיפים לה איברים. כמה איברים, לכל הפחות, צריכים להיות בסדרה כדי שסכומה יהיה גדול מ-$100{,}000$?`,
      hints: [String.raw`כתבו את $S_n$ בעזרת $a_1=15$ ו-$q=2$, ודרשו $S_n>100{,}000$.`, String.raw`$15\left(2^{n}-1\right)>100{,}000$, כלומר $2^n>6667.67$. בין אילו שתי חזקות של $2$ נמצא המספר הזה?`],
      check: { kind: 'numeric', answer: 13, verify: 'ceil(log2(100000/15 + 1))' },
      short: String.raw`$15\left(2^{n}-1\right)>100{,}000$, כלומר $2^n>6667.67$; $2^{12}=4096$, $2^{13}=8192$, ולכן $n=13$.`,
      full: [String.raw`$S_n=\dfrac{15\left(2^{n}-1\right)}{2-1}=15\left(2^{n}-1\right)$.`, String.raw`$15\left(2^{n}-1\right)>100{,}000$, ולכן $2^n>\dfrac{100{,}000}{15}+1\approx6667.67$.`, String.raw`$2^{12}=4096<6667.67$ ואילו $2^{13}=8192>6667.67$.`, String.raw`לכן צריך לפחות $13$ איברים. בדיקה: $S_{12}=61{,}425$ ו-$S_{13}=122{,}865$.`],
    },
  ],
};

const e12: Exercise = {
  id: 'sqg-12',
  level: 3,
  topicId: T,
  subtopicIds: GEO,
  intro: String.raw`שלושת האיברים הראשונים של סדרה הנדסית $a_n$ הם $4,\ x,\ x+8$ (בסדר הזה). בשרטוט מוצג האיבר הראשון של הסדרה.`,
  diagram: { kind: 'seq', terms: [4], style: 'bars' },
  solutionDiagram: { kind: 'seq', terms: [4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048], style: 'bars', highlight: [2, 4, 6, 8, 10] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`נתון שכל איברי הסדרה חיוביים. מצאו את $x$.`,
      hints: [String.raw`בסדרה הנדסית המנה קבועה: $\dfrac{a_2}{a_1}=\dfrac{a_3}{a_2}$.`, String.raw`$\dfrac{x}{4}=\dfrac{x+8}{x}$, כלומר $x^2=4(x+8)$. פתרו את המשוואה הריבועית ובדקו איזה פתרון מתאים לנתון.`],
      check: { kind: 'numeric', answer: 8, verify: '(4 + sqrt(4^2 + 4*32))/2' },
      short: String.raw`$x^2=4(x+8)$, כלומר $x^2-4x-32=0$: $x=8$ או $x=-4$. האיברים חיוביים, ולכן $x=8$.`,
      full: [String.raw`המנה קבועה: $\dfrac{x}{4}=\dfrac{x+8}{x}$, ולכן $x^2=4(x+8)$.`, String.raw`$x^2-4x-32=0$, כלומר $(x-8)(x+4)=0$.`, String.raw`$x=8$ או $x=-4$.`, String.raw`עבור $x=-4$ האיבר השני שלילי, בניגוד לנתון. לכן $x=8$, והסדרה מתחילה ב-$4,\ 8,\ 16$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`איזו נוסחה היא האיבר הכללי של הסדרה שמצאתם בסעיף א?`,
      hints: [String.raw`מצאו את המנה מתוך $4,\ 8,\ 16$ והציבו ב-$a_n=a_1q^{n-1}$.`, String.raw`אפשר לפשט: $4=2^2$, ולכן $4\cdot2^{n-1}=2^{2}\cdot2^{n-1}$.`],
      check: { kind: 'choice', options: [String.raw`$a_n=2^{n+1}$`, String.raw`$a_n=4\cdot2^{n}$`, String.raw`$a_n=4n$`, String.raw`$a_n=2^{n-1}$`], correct: 0 },
      short: String.raw`$q=2$, ולכן $a_n=4\cdot2^{n-1}=2^{n+1}$.`,
      full: [String.raw`$q=\dfrac{8}{4}=2$.`, String.raw`$a_n=a_1q^{n-1}=4\cdot2^{n-1}$.`, String.raw`$4\cdot2^{n-1}=2^2\cdot2^{n-1}=2^{n+1}$.`, String.raw`בדיקה: $2^{2}=4$, $2^{3}=8$, $2^{4}=16$. הנוסחה $4n$ מתאימה לשני האיברים הראשונים בלבד.`],
    },
    {
      label: 'ג',
      prompt: String.raw`סכום $n$ האיברים הראשונים של הסדרה מסעיף א הוא $4092$. מצאו את $n$.`,
      hints: [String.raw`הציבו $a_1=4$ ו-$q=2$ בנוסחת הסכום והשוו ל-$4092$.`, String.raw`$4\left(2^{n}-1\right)=4092$, ולכן $2^n=1024$.`],
      check: { kind: 'numeric', answer: 10, verify: 'log2(4092/4 + 1)' },
      short: String.raw`$4\left(2^{n}-1\right)=4092$, כלומר $2^n=1024=2^{10}$, ולכן $n=10$.`,
      full: [String.raw`$S_n=\dfrac{4\left(2^{n}-1\right)}{2-1}=4\left(2^{n}-1\right)$.`, String.raw`$4\left(2^{n}-1\right)=4092$, ולכן $2^n-1=1023$.`, String.raw`$2^n=1024=2^{10}$, ולכן $n=10$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`מבין עשרת האיברים הראשונים של הסדרה מסעיף א, חשבו את סכום האיברים שנמצאים במקומות הזוגיים: $a_2+a_4+a_6+a_8+a_{10}$.`,
      hints: [String.raw`גם האיברים שבמקומות הזוגיים מהווים סדרה הנדסית. מה האיבר הראשון שלה, מה המנה שלה, וכמה איברים יש בה?`, String.raw`מ-$a_2$ ל-$a_4$ כופלים במנה פעמיים, ולכן המנה החדשה היא $q^2=4$. האיבר הראשון הוא $a_2=8$, ויש $5$ איברים.`],
      check: { kind: 'numeric', answer: 2728, verify: '8*((2^2)^5 - 1)/(2^2 - 1)' },
      short: String.raw`סדרה הנדסית עם איבר ראשון $8$, מנה $4$ ו-$5$ איברים: $\dfrac{8\left(4^{5}-1\right)}{4-1}=2728$.`,
      full: [String.raw`האיברים $a_2,a_4,a_6,a_8,a_{10}$ הם $8,\ 32,\ 128,\ 512,\ 2048$: סדרה הנדסית שהאיבר הראשון שלה $8$ ומנתה $q^2=4$.`, String.raw`יש בה $5$ איברים, ולכן הסכום הוא $\dfrac{8\left(4^{5}-1\right)}{4-1}=\dfrac{8\cdot1023}{3}$.`, String.raw`$\dfrac{8184}{3}=2728$.`, String.raw`בדיקה: $8+32+128+512+2048=2728$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`מוותרים על הנתון שכל האיברים חיוביים, ומתבוננים בסדרה שמתקבלת מהערך השני של $x$. חשבו את סכום $99$ האיברים הראשונים שלה.`,
      hints: [String.raw`הציבו את הערך השני של $x$ וכתבו את האיברים הראשונים. מהי המנה?`, String.raw`הסדרה היא $4,\ -4,\ 4,\ -4,\dots$ כל זוג איברים סמוכים מתאפס. כמה זוגות יש ב-$99$ איברים, ומה נשאר?`],
      check: { kind: 'numeric', answer: 4, verify: '4*(1 - (-4/4)^99)/(1 - (-4/4))' },
      short: String.raw`$x=-4$ נותן $4,\ -4,\ 4,\dots$ עם $q=-1$: $98$ האיברים הראשונים מתאפסים בזוגות, ונשאר $S_{99}=4$.`,
      full: [String.raw`עבור $x=-4$ שלושת האיברים הראשונים הם $4,\ -4,\ 4$, ולכן $q=-1$.`, String.raw`האיברים שבמקומות האי-זוגיים שווים ל-$4$, והאיברים שבמקומות הזוגיים שווים ל-$-4$.`, String.raw`ב-$98$ האיברים הראשונים יש $49$ זוגות שסכום כל אחד מהם $0$. נשאר האיבר ה-$99$, ששווה ל-$4$.`, String.raw`אותה תוצאה מהנוסחה: $S_{99}=\dfrac{4\left((-1)^{99}-1\right)}{-1-1}=\dfrac{4\cdot(-2)}{-2}=4$.`],
    },
  ],
};

export const seqGeometricBasic: ExerciseSet = {
  id: 'seq-geometric-basic',
  questionnaire: '35581',
  title: 'סדרה הנדסית: איבר כללי וסכום',
  topicIds: ['sequences'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
