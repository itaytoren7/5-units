import type { Exercise, ExerciseSet } from './types';

/**
 * סט: משוואות טריגונומטריות מתקדמות (שאלון 35581).
 * sin α = sin β, cos α = cos β, a·sin x ± b·cos x = 0, פירוק לגורמים ומשוואה ריבועית ב-sin או ב-cos.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 המשוואה כחלק מבעיה, בסגנון בגרות.
 */

const T = 'trigonometry';
const EQ = ['trig-equations'];

const e1: Exercise = {
  id: 'tea-1',
  level: 1,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $\sin 3x=\sin x$. בשרטוט מוצגים הגרפים של $y=\sin 3x$ ושל $y=\sin x$ בתחום $0\le x\le\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 3.1416], yRange: [-1.3, 1.3], functions: [{ expr: 'sin(3*x)', label: 'sin 3x' }, { expr: 'sin(x)', label: 'sin x', dashed: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הפתרון החיובי הקטן ביותר של המשוואה (ברדיאנים).`,
      hints: [String.raw`מתי לשתי זוויות יש אותו סינוס? יש שתי אפשרויות.`, String.raw`$\sin\alpha=\sin\beta$ כאשר $\alpha=\beta+2\pi k$ או $\alpha=\pi-\beta+2\pi k$.`, String.raw`פתרו את $3x=x+2\pi k$ ואת $3x=\pi-x+2\pi k$, והציבו ערכים שלמים של $k$.`],
      check: { kind: 'numeric', answer: 0.785398163, verify: 'root("sin(3*x)-sin(x)", 0.5, 1)' },
      short: String.raw`$3x=x+2\pi k$ או $3x=\pi-x+2\pi k$, כלומר $x=\pi k$ או $x=\dfrac{\pi}{4}+\dfrac{\pi k}{2}$. החיובי הקטן ביותר: $\dfrac{\pi}{4}\approx 0.785$.`,
      full: [String.raw`$\sin\alpha=\sin\beta$ מתקיים כאשר $\alpha=\beta+2\pi k$ או $\alpha=\pi-\beta+2\pi k$ ($k$ שלם).`, String.raw`אפשרות ראשונה: $3x=x+2\pi k\ \Rightarrow\ 2x=2\pi k\ \Rightarrow\ x=\pi k$.`, String.raw`אפשרות שנייה: $3x=\pi-x+2\pi k\ \Rightarrow\ 4x=\pi+2\pi k\ \Rightarrow\ x=\dfrac{\pi}{4}+\dfrac{\pi k}{2}$.`, String.raw`הפתרונות החיוביים הראשונים: מהמשפחה הראשונה $\pi$, מהשנייה $\dfrac{\pi}{4}$. הקטן ביותר הוא $x=\dfrac{\pi}{4}\approx 0.785$.`, String.raw`בדיקה: $\sin\dfrac{3\pi}{4}=\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'tea-2',
  level: 1,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $\cos 2x=\cos\left(x-\dfrac{\pi}{6}\right)$. בשרטוט מוצגים הגרפים של שני האגפים בתחום $0\le x\le\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 3.1416], yRange: [-1.3, 1.3], functions: [{ expr: 'cos(2*x)', label: 'cos 2x' }, { expr: 'cos(x-pi/6)', label: 'cos(x-π/6)', dashed: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הפתרון הגדול ביותר של המשוואה בתחום $0\le x\le\pi$ (ברדיאנים).`,
      hints: [String.raw`מתי לשתי זוויות יש אותו קוסינוס?`, String.raw`$\cos\alpha=\cos\beta$ כאשר $\alpha=\pm\beta+2\pi k$.`, String.raw`פתרו את $2x=x-\dfrac{\pi}{6}+2\pi k$ ואת $2x=-x+\dfrac{\pi}{6}+2\pi k$, ובדקו אילו פתרונות נמצאים בתחום.`],
      check: { kind: 'numeric', answer: 2.268928028, verify: 'root("cos(2*x)-cos(x-pi/6)", 1.8, 3)' },
      short: String.raw`$x=-\dfrac{\pi}{6}+2\pi k$ או $x=\dfrac{\pi}{18}+\dfrac{2\pi k}{3}$. בתחום: $\dfrac{\pi}{18}$ ו-$\dfrac{13\pi}{18}$; הגדול הוא $\dfrac{13\pi}{18}\approx 2.27$.`,
      full: [String.raw`$\cos\alpha=\cos\beta$ מתקיים כאשר $\alpha=\beta+2\pi k$ או $\alpha=-\beta+2\pi k$.`, String.raw`אפשרות ראשונה: $2x=x-\dfrac{\pi}{6}+2\pi k\ \Rightarrow\ x=-\dfrac{\pi}{6}+2\pi k$. אין פתרון כזה בתחום $[0,\pi]$ (עבור $k=0$ שלילי, עבור $k=1$ גדול מ-$\pi$).`, String.raw`אפשרות שנייה: $2x=-x+\dfrac{\pi}{6}+2\pi k\ \Rightarrow\ 3x=\dfrac{\pi}{6}+2\pi k\ \Rightarrow\ x=\dfrac{\pi}{18}+\dfrac{2\pi k}{3}$.`, String.raw`$k=0$: $x=\dfrac{\pi}{18}$. $k=1$: $x=\dfrac{\pi}{18}+\dfrac{12\pi}{18}=\dfrac{13\pi}{18}$. $k=2$: $x=\dfrac{25\pi}{18}>\pi$.`, String.raw`הפתרון הגדול ביותר בתחום: $x=\dfrac{13\pi}{18}\approx 2.27$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'tea-3',
  level: 1,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $\sqrt3\sin x+\cos x=0$. בשרטוט מוצג הגרף של $y=\sqrt3\sin x+\cos x$ בתחום $0\le x\le 2\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 6.2832], yRange: [-2.4, 2.4], functions: [{ expr: 'sqrt(3)*sin(x)+cos(x)', label: 'y' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הפתרון החיובי הקטן ביותר של המשוואה (ברדיאנים).`,
      hints: [String.raw`האם $\cos x$ יכול להיות $0$ בפתרון של המשוואה? אם לא, מותר לחלק בו.`, String.raw`חלקו את שני האגפים ב-$\cos x$ וקבלו משוואה ב-$\tan x$.`, String.raw`$\tan x=-\dfrac{1}{\sqrt3}$; המחזור של $\tan$ הוא $\pi$.`],
      check: { kind: 'numeric', answer: 2.617993878, verify: 'atan(-1/sqrt(3))+pi' },
      short: String.raw`חלוקה ב-$\cos x$: $\tan x=-\dfrac{1}{\sqrt3}$, $x=-\dfrac{\pi}{6}+\pi k$. החיובי הקטן ביותר: $\dfrac{5\pi}{6}\approx 2.62$.`,
      full: [String.raw`אם $\cos x=0$ אז $\sin x=\pm1$, והמשוואה נותנת $\pm\sqrt3=0$, סתירה. לכן $\cos x\ne0$ ומותר לחלק בו.`, String.raw`$\sqrt3\sin x=-\cos x\ \Rightarrow\ \sqrt3\tan x=-1\ \Rightarrow\ \tan x=-\dfrac{1}{\sqrt3}$.`, String.raw`$\tan\left(-\dfrac{\pi}{6}\right)=-\dfrac{1}{\sqrt3}$, ולכן הפתרון הכללי: $x=-\dfrac{\pi}{6}+\pi k$.`, String.raw`$k=1$ נותן את הפתרון החיובי הקטן ביותר: $x=\dfrac{5\pi}{6}\approx 2.62$.`],
    },
  ],
};

const e4: Exercise = {
  id: 'tea-4',
  level: 1,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $2\cos^2x=\sqrt3\cos x$. בשרטוט מוצגים הגרפים של שני האגפים בתחום $0\le x\le\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 3.1416], yRange: [-2, 2.3], functions: [{ expr: '2*cos(x)^2', label: '2cos²x' }, { expr: 'sqrt(3)*cos(x)', label: '√3·cos x', dashed: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את סכום הפתרונות של המשוואה בתחום $0\le x\le\pi$.`,
      hints: [String.raw`אל תחלקו ב-$\cos x$: כך מאבדים פתרונות.`, String.raw`העבירו הכול לאגף אחד והוציאו $\cos x$ כגורם משותף.`, String.raw`$\cos x\,(2\cos x-\sqrt3)=0$: מכפלה שווה לאפס כאשר אחד הגורמים שווה לאפס.`],
      check: { kind: 'numeric', answer: 2.094395102, verify: 'acos(0)+acos(sqrt(3)/2)' },
      short: String.raw`$\cos x\,(2\cos x-\sqrt3)=0$: $x=\dfrac{\pi}{2}$ או $x=\dfrac{\pi}{6}$. הסכום: $\dfrac{2\pi}{3}\approx 2.09$.`,
      full: [String.raw`$2\cos^2x-\sqrt3\cos x=0\ \Rightarrow\ \cos x\,(2\cos x-\sqrt3)=0$.`, String.raw`גורם ראשון: $\cos x=0$, ובתחום $[0,\pi]$: $x=\dfrac{\pi}{2}$.`, String.raw`גורם שני: $\cos x=\dfrac{\sqrt3}{2}$, ובתחום $[0,\pi]$: $x=\dfrac{\pi}{6}$ (הפתרון $-\dfrac{\pi}{6}+2\pi k$ אינו בתחום).`, String.raw`סכום הפתרונות: $\dfrac{\pi}{2}+\dfrac{\pi}{6}=\dfrac{2\pi}{3}\approx 2.09$.`, String.raw`שימו לב: חלוקה ב-$\cos x$ הייתה מאבדת את הפתרון $x=\dfrac{\pi}{2}$.`],
    },
  ],
};

const e5: Exercise = {
  id: 'tea-5',
  level: 2,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $2\sin^2x-\sin x-1=0$. בשרטוט מוצג הגרף של $y=2\sin^2x-\sin x-1$ בתחום $0\le x\le 2\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 6.2832], yRange: [-1.6, 2.4], functions: [{ expr: '2*sin(x)^2-sin(x)-1', label: 'y' }] },
  solutionDiagram: { kind: 'unitCircle', angles: [{ deg: 90, label: 'π/2', showSin: true }, { deg: 210, label: '7π/6', showSin: true }, { deg: 330, label: '11π/6', showSin: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מסמנים $t=\sin x$. אילו ערכים של $\sin x$ מקיימים את המשוואה?`,
      hints: [String.raw`אחרי ההצבה מתקבלת המשוואה הריבועית $2t^2-t-1=0$.`, String.raw`פתרו בנוסחת השורשים: $t=\dfrac{1\pm\sqrt{1+8}}{4}$.`],
      check: { kind: 'choice', options: [String.raw`$\sin x=1$ או $\sin x=-\dfrac12$`, String.raw`$\sin x=-1$ או $\sin x=\dfrac12$`, String.raw`$\sin x=1$ או $\sin x=\dfrac12$`, String.raw`$\sin x=2$ או $\sin x=-1$`], correct: 0 },
      short: String.raw`$2t^2-t-1=0\ \Rightarrow\ t=\dfrac{1\pm3}{4}$: $\sin x=1$ או $\sin x=-\dfrac12$.`,
      full: [String.raw`הצבת $t=\sin x$: $2t^2-t-1=0$.`, String.raw`$t=\dfrac{1\pm\sqrt{1+8}}{4}=\dfrac{1\pm3}{4}$, כלומר $t=1$ או $t=-\dfrac12$.`, String.raw`שני הערכים בין $-1$ ל-$1$, ולכן שניהם אפשריים: $\sin x=1$ או $\sin x=-\dfrac12$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הפתרון הגדול ביותר של המשוואה בתחום $0\le x\le 2\pi$.`,
      hints: [String.raw`פתרו כל אחת מהמשוואות $\sin x=1$ ו-$\sin x=-\dfrac12$ בתחום.`, String.raw`$\sin x=-\dfrac12$ ברביע השלישי וברביע הרביעי; זווית ההיחוס היא $\dfrac{\pi}{6}$.`],
      check: { kind: 'numeric', answer: 5.759586532, verify: '2*pi+asin((1-sqrt(1+8))/4)' },
      short: String.raw`הפתרונות בתחום: $\dfrac{\pi}{2},\ \dfrac{7\pi}{6},\ \dfrac{11\pi}{6}$. הגדול ביותר: $\dfrac{11\pi}{6}\approx 5.76$.`,
      full: [String.raw`$\sin x=1$: בתחום $x=\dfrac{\pi}{2}$.`, String.raw`$\sin x=-\dfrac12$: זווית ההיחוס $\dfrac{\pi}{6}$, והסינוס שלילי ברביעים השלישי והרביעי: $x=\pi+\dfrac{\pi}{6}=\dfrac{7\pi}{6}$ או $x=2\pi-\dfrac{\pi}{6}=\dfrac{11\pi}{6}$.`, String.raw`הפתרון הגדול ביותר בתחום: $x=\dfrac{11\pi}{6}\approx 5.76$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`כתבו את הפתרון הכללי של המשוואה.`,
      hints: [String.raw`לכל פתרון בתחום $[0,2\pi)$ מוסיפים כפולות שלמות של המחזור $2\pi$.`],
      check: { kind: 'self' },
      short: String.raw`$x=\dfrac{\pi}{2}+2\pi k$ או $x=\dfrac{7\pi}{6}+2\pi k$ או $x=\dfrac{11\pi}{6}+2\pi k$ ($k$ שלם).`,
      full: [String.raw`$\sin x=1\ \Rightarrow\ x=\dfrac{\pi}{2}+2\pi k$.`, String.raw`$\sin x=-\dfrac12\ \Rightarrow\ x=-\dfrac{\pi}{6}+2\pi k$ או $x=\pi+\dfrac{\pi}{6}+2\pi k=\dfrac{7\pi}{6}+2\pi k$.`, String.raw`($-\dfrac{\pi}{6}+2\pi k$ ו-$\dfrac{11\pi}{6}+2\pi k$ הן אותה משפחת פתרונות.) בסך הכול: $x=\dfrac{\pi}{2}+2\pi k$, $x=\dfrac{7\pi}{6}+2\pi k$, $x=\dfrac{11\pi}{6}+2\pi k$, כאשר $k$ שלם.`],
    },
  ],
};

const e6: Exercise = {
  id: 'tea-6',
  level: 2,
  topicId: T,
  subtopicIds: ['trig-equations', 'trig-identities'],
  intro: String.raw`נתונה המשוואה $2\sin^2x+3\cos x=0$. בשרטוט מוצג הגרף של $y=2\sin^2x+3\cos x$ בתחום $0\le x\le 2\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 6.2832], yRange: [-3.4, 3.6], functions: [{ expr: '2*sin(x)^2+3*cos(x)', label: 'y' }] },
  solutionDiagram: { kind: 'unitCircle', angles: [{ deg: 120, label: '2π/3', showCos: true }, { deg: 240, label: '4π/3', showCos: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הראו שהמשוואה שקולה למשוואה $2\cos^2x-3\cos x-2=0$.`,
      hints: [String.raw`במשוואה מופיעים גם $\sin$ וגם $\cos$. איזו זהות מקשרת בין $\sin^2x$ ל-$\cos^2x$?`, String.raw`הציבו $\sin^2x=1-\cos^2x$.`],
      check: { kind: 'self' },
      short: String.raw`$2(1-\cos^2x)+3\cos x=0\ \Rightarrow\ 2\cos^2x-3\cos x-2=0$.`,
      full: [String.raw`לפי הזהות $\sin^2x+\cos^2x=1$: $\sin^2x=1-\cos^2x$.`, String.raw`הצבה: $2(1-\cos^2x)+3\cos x=0\ \Rightarrow\ 2-2\cos^2x+3\cos x=0$.`, String.raw`כפל ב-$(-1)$: $2\cos^2x-3\cos x-2=0$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הערך של $\cos x$ שמקיים את המשוואה.`,
      hints: [String.raw`סמנו $t=\cos x$ ופתרו $2t^2-3t-2=0$.`, String.raw`אחד השורשים אינו יכול להיות ערך של קוסינוס. מדוע?`],
      check: { kind: 'numeric', answer: -0.5, verify: '(3-sqrt(3^2+4*2*2))/(2*2)' },
      short: String.raw`$t=\dfrac{3\pm5}{4}$: $t=2$ נפסל כי $-1\le\cos x\le1$, ולכן $\cos x=-\dfrac12$.`,
      full: [String.raw`$t=\cos x$: $2t^2-3t-2=0\ \Rightarrow\ t=\dfrac{3\pm\sqrt{9+16}}{4}=\dfrac{3\pm5}{4}$.`, String.raw`$t=2$ או $t=-\dfrac12$.`, String.raw`$-1\le\cos x\le1$, ולכן $\cos x=2$ נפסל. נשאר $\cos x=-\dfrac12$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הפתרון החיובי הקטן ביותר של המשוואה, וכתבו את הפתרון הכללי.`,
      hints: [String.raw`$\cos x=-\dfrac12$: הקוסינוס שלילי ברביע השני וברביע השלישי.`, String.raw`$\cos\dfrac{\pi}{3}=\dfrac12$, ולכן $\cos\left(\pi-\dfrac{\pi}{3}\right)=-\dfrac12$.`],
      check: { kind: 'numeric', answer: 2.094395102, verify: 'acos((3-sqrt(3^2+4*2*2))/(2*2))' },
      short: String.raw`$x=\pm\dfrac{2\pi}{3}+2\pi k$; החיובי הקטן ביותר: $\dfrac{2\pi}{3}\approx 2.09$.`,
      full: [String.raw`$\cos x=-\dfrac12=\cos\dfrac{2\pi}{3}$.`, String.raw`הפתרון הכללי: $x=\dfrac{2\pi}{3}+2\pi k$ או $x=-\dfrac{2\pi}{3}+2\pi k$ ($k$ שלם).`, String.raw`הפתרונות החיוביים הראשונים: $\dfrac{2\pi}{3}$ ו-$\dfrac{4\pi}{3}$. הקטן ביותר: $x=\dfrac{2\pi}{3}\approx 2.09$.`, String.raw`בדיקה: $2\sin^2\dfrac{2\pi}{3}+3\cos\dfrac{2\pi}{3}=2\cdot\dfrac34-\dfrac32=0$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'tea-7',
  level: 2,
  topicId: T,
  subtopicIds: ['trig-equations', 'trig-identities-angle'],
  intro: String.raw`נתונה המשוואה $\sin 2x=\cos x$. בשרטוט מוצגים הגרפים של $y=\sin 2x$ ושל $y=\cos x$ בתחום $0\le x\le\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 3.1416], yRange: [-1.3, 1.3], functions: [{ expr: 'sin(2*x)', label: 'sin 2x' }, { expr: 'cos(x)', label: 'cos x', dashed: true }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 3.1416], yRange: [-1.3, 1.3], functions: [{ expr: 'sin(2*x)', label: 'sin 2x' }, { expr: 'cos(x)', label: 'cos x', dashed: true }], points: [{ x: 0.5236, y: 0.866, label: 'π/6' }, { x: 1.5708, y: 0, label: 'π/2' }, { x: 2.618, y: -0.866, label: '5π/6' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כדי לפתור בשיטת $\sin\alpha=\sin\beta$ צריך לכתוב את $\cos x$ כסינוס. $\cos x$ שווה ל:`,
      hints: [String.raw`חשבו על זוויות משלימות ל-$90^\circ$, כלומר ל-$\dfrac{\pi}{2}$.`],
      check: { kind: 'choice', options: [String.raw`$\sin\left(\dfrac{\pi}{2}-x\right)$`, String.raw`$\sin(\pi-x)$`, String.raw`$\sin\left(x-\dfrac{\pi}{2}\right)$`, String.raw`$-\sin\left(\dfrac{\pi}{2}-x\right)$`], correct: 0 },
      short: String.raw`זוויות משלימות ל-$\dfrac{\pi}{2}$: $\cos x=\sin\left(\dfrac{\pi}{2}-x\right)$.`,
      full: [String.raw`לפי הקשר בין זוויות משלימות ל-$\dfrac{\pi}{2}$: $\sin\left(\dfrac{\pi}{2}-x\right)=\cos x$.`, String.raw`$\sin(\pi-x)=\sin x$, ו-$\sin\left(x-\dfrac{\pi}{2}\right)=-\cos x$, ולכן האפשרויות האחרות שגויות.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הפתרון הכללי של המשוואה.`,
      hints: [String.raw`המשוואה היא $\sin 2x=\sin\left(\dfrac{\pi}{2}-x\right)$.`, String.raw`$2x=\dfrac{\pi}{2}-x+2\pi k$ או $2x=\pi-\left(\dfrac{\pi}{2}-x\right)+2\pi k$.`],
      check: { kind: 'self' },
      short: String.raw`$x=\dfrac{\pi}{6}+\dfrac{2\pi k}{3}$ או $x=\dfrac{\pi}{2}+2\pi k$ ($k$ שלם).`,
      full: [String.raw`$\sin 2x=\sin\left(\dfrac{\pi}{2}-x\right)$.`, String.raw`אפשרות ראשונה: $2x=\dfrac{\pi}{2}-x+2\pi k\ \Rightarrow\ 3x=\dfrac{\pi}{2}+2\pi k\ \Rightarrow\ x=\dfrac{\pi}{6}+\dfrac{2\pi k}{3}$.`, String.raw`אפשרות שנייה: $2x=\pi-\left(\dfrac{\pi}{2}-x\right)+2\pi k=\dfrac{\pi}{2}+x+2\pi k\ \Rightarrow\ x=\dfrac{\pi}{2}+2\pi k$.`, String.raw`שתי המשפחות נחוצות: למשל $x=\dfrac{\pi}{2}$ שייך רק למשפחה השנייה, ו-$x=\dfrac{\pi}{6}$ רק לראשונה. בדיקה: $\sin\left(2\cdot\dfrac{\pi}{6}\right)=\dfrac{\sqrt3}{2}=\cos\dfrac{\pi}{6}$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את סכום הפתרונות של המשוואה בתחום $0\le x\le\pi$.`,
      hints: [String.raw`הציבו $k=0,1,2$ במשפחה הראשונה ו-$k=0$ בשנייה, ובדקו מי בתחום.`],
      check: { kind: 'numeric', answer: 4.71238898, verify: 'root("sin(2*x)-cos(x)", 0.3, 0.8)+root("sin(2*x)-cos(x)", 1.3, 1.8)+root("sin(2*x)-cos(x)", 2.3, 2.9)' },
      short: String.raw`בתחום: $\dfrac{\pi}{6},\ \dfrac{\pi}{2},\ \dfrac{5\pi}{6}$. הסכום: $\dfrac{3\pi}{2}\approx 4.71$.`,
      full: [String.raw`מהמשפחה $x=\dfrac{\pi}{6}+\dfrac{2\pi k}{3}$: $k=0$ נותן $\dfrac{\pi}{6}$, $k=1$ נותן $\dfrac{5\pi}{6}$, ו-$k=2$ נותן $\dfrac{3\pi}{2}>\pi$.`, String.raw`מהמשפחה $x=\dfrac{\pi}{2}+2\pi k$: $k=0$ נותן $\dfrac{\pi}{2}$.`, String.raw`הסכום: $\dfrac{\pi}{6}+\dfrac{\pi}{2}+\dfrac{5\pi}{6}=\dfrac{3\pi}{2}\approx 4.71$.`, String.raw`בשרטוט אכן רואים שלוש נקודות חיתוך של הגרפים בתחום.`],
    },
  ],
};

const e8: Exercise = {
  id: 'tea-8',
  level: 2,
  topicId: T,
  subtopicIds: ['trig-equations', 'trig-identities'],
  intro: String.raw`נתונה המשוואה $\sin x+\cos x=1$. בשרטוט מוצגים הגרף של $y=\sin x+\cos x$ והישר $y=1$ בתחום $0\le x\le 2\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 6.2832], yRange: [-1.8, 1.8], functions: [{ expr: 'sin(x)+cos(x)', label: 'sin x+cos x' }, { expr: '1', label: 'y=1', dashed: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו: $\sin x+\cos x=\sqrt2\cos\left(x-\dfrac{\pi}{4}\right)$.`,
      hints: [String.raw`פתחו את אגף ימין לפי הנוסחה $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$.`, String.raw`$\cos\dfrac{\pi}{4}=\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$.`],
      check: { kind: 'self' },
      short: String.raw`$\sqrt2\left(\cos x\cdot\dfrac{\sqrt2}{2}+\sin x\cdot\dfrac{\sqrt2}{2}\right)=\cos x+\sin x$.`,
      full: [String.raw`$\cos\left(x-\dfrac{\pi}{4}\right)=\cos x\cos\dfrac{\pi}{4}+\sin x\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}\cos x+\dfrac{\sqrt2}{2}\sin x$.`, String.raw`כפל ב-$\sqrt2$: $\sqrt2\cdot\dfrac{\sqrt2}{2}(\cos x+\sin x)=\cos x+\sin x$.`, String.raw`קיבלנו את אגף שמאל, ולכן הזהות נכונה לכל $x$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`היעזרו בסעיף א ומצאו את הפתרון החיובי הקטן ביותר של המשוואה $\sin x+\cos x=1$.`,
      hints: [String.raw`המשוואה הופכת ל-$\sqrt2\cos\left(x-\dfrac{\pi}{4}\right)=1$.`, String.raw`$\cos\left(x-\dfrac{\pi}{4}\right)=\dfrac{1}{\sqrt2}=\cos\dfrac{\pi}{4}$, ולכן $x-\dfrac{\pi}{4}=\pm\dfrac{\pi}{4}+2\pi k$.`],
      check: { kind: 'numeric', answer: 1.570796327, verify: 'pi/4+acos(1/sqrt(2))' },
      short: String.raw`$\cos\left(x-\dfrac{\pi}{4}\right)=\dfrac{1}{\sqrt2}$: $x=\dfrac{\pi}{2}+2\pi k$ או $x=2\pi k$. החיובי הקטן ביותר: $\dfrac{\pi}{2}\approx 1.57$.`,
      full: [String.raw`$\sqrt2\cos\left(x-\dfrac{\pi}{4}\right)=1\ \Rightarrow\ \cos\left(x-\dfrac{\pi}{4}\right)=\dfrac{1}{\sqrt2}=\cos\dfrac{\pi}{4}$.`, String.raw`$x-\dfrac{\pi}{4}=\dfrac{\pi}{4}+2\pi k\ \Rightarrow\ x=\dfrac{\pi}{2}+2\pi k$.`, String.raw`$x-\dfrac{\pi}{4}=-\dfrac{\pi}{4}+2\pi k\ \Rightarrow\ x=2\pi k$.`, String.raw`הפתרונות החיוביים הראשונים: $\dfrac{\pi}{2}$ ו-$2\pi$. הקטן ביותר: $x=\dfrac{\pi}{2}\approx 1.57$.`, String.raw`בדיקה: $\sin\dfrac{\pi}{2}+\cos\dfrac{\pi}{2}=1+0=1$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`כמה פתרונות יש למשוואה בתחום $0\le x\le 2\pi$?`,
      hints: [String.raw`הציבו ערכים של $k$ בשתי משפחות הפתרונות, ושימו לב שקצות התחום כלולים בו.`],
      check: { kind: 'choice', options: ['1', '2', '3', '4'], correct: 2 },
      short: String.raw`$x=0,\ \dfrac{\pi}{2},\ 2\pi$: שלושה פתרונות.`,
      full: [String.raw`מהמשפחה $x=2\pi k$: $x=0$ ו-$x=2\pi$ (שני קצות התחום כלולים).`, String.raw`מהמשפחה $x=\dfrac{\pi}{2}+2\pi k$: $x=\dfrac{\pi}{2}$.`, String.raw`בסך הכול שלושה פתרונות, כפי שרואים גם בשרטוט: הגרף פוגש את הישר $y=1$ בשלוש נקודות.`],
    },
  ],
};

const e9: Exercise = {
  id: 'tea-9',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-equations', 'trig-graphs'],
  intro: String.raw`נתונות הפונקציות $f(x)=\cos\left(2x-\dfrac{\pi}{3}\right)$ ו-$g(x)=\cos x$ בתחום $0\le x\le\pi$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [0, 3.1416], yRange: [-1.3, 1.3], functions: [{ expr: 'cos(2*x-pi/3)', label: 'f' }, { expr: 'cos(x)', label: 'g', dashed: true }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 3.1416], yRange: [-1.3, 1.3], functions: [{ expr: 'cos(2*x-pi/3)', label: 'f' }, { expr: 'cos(x)', label: 'g', dashed: true }], points: [{ x: 0.3491, y: 0.9397, label: 'π/9' }, { x: 1.0472, y: 0.5, label: 'π/3' }, { x: 2.4435, y: -0.766, label: 'A' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הפתרון הכללי של המשוואה $f(x)=g(x)$.`,
      hints: [String.raw`זו משוואה מהצורה $\cos\alpha=\cos\beta$.`, String.raw`$2x-\dfrac{\pi}{3}=x+2\pi k$ או $2x-\dfrac{\pi}{3}=-x+2\pi k$.`],
      check: { kind: 'self' },
      short: String.raw`$x=\dfrac{\pi}{3}+2\pi k$ או $x=\dfrac{\pi}{9}+\dfrac{2\pi k}{3}$ ($k$ שלם).`,
      full: [String.raw`$\cos\left(2x-\dfrac{\pi}{3}\right)=\cos x$, ולכן $2x-\dfrac{\pi}{3}=\pm x+2\pi k$.`, String.raw`אפשרות ראשונה: $2x-\dfrac{\pi}{3}=x+2\pi k\ \Rightarrow\ x=\dfrac{\pi}{3}+2\pi k$.`, String.raw`אפשרות שנייה: $2x-\dfrac{\pi}{3}=-x+2\pi k\ \Rightarrow\ 3x=\dfrac{\pi}{3}+2\pi k\ \Rightarrow\ x=\dfrac{\pi}{9}+\dfrac{2\pi k}{3}$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`כמה נקודות חיתוך יש לגרפים של $f$ ושל $g$ בתחום $0\le x\le\pi$?`,
      hints: [String.raw`הציבו ערכים של $k$ בכל משפחה ובדקו אילו פתרונות נמצאים בתחום.`],
      check: { kind: 'choice', options: ['2', '3', '4', '5'], correct: 1 },
      short: String.raw`בתחום: $x=\dfrac{\pi}{9},\ \dfrac{\pi}{3},\ \dfrac{7\pi}{9}$, כלומר שלוש נקודות חיתוך.`,
      full: [String.raw`מהמשפחה $x=\dfrac{\pi}{3}+2\pi k$: רק $x=\dfrac{\pi}{3}$ בתחום.`, String.raw`מהמשפחה $x=\dfrac{\pi}{9}+\dfrac{2\pi k}{3}$: $k=0$ נותן $\dfrac{\pi}{9}$, $k=1$ נותן $\dfrac{7\pi}{9}$, ו-$k=2$ נותן $\dfrac{13\pi}{9}>\pi$.`, String.raw`בסך הכול שלוש נקודות חיתוך: $x=\dfrac{\pi}{9},\ \dfrac{\pi}{3},\ \dfrac{7\pi}{9}$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`$A$ היא נקודת החיתוך של הגרפים ששיעור ה-$x$ שלה הוא הגדול ביותר בתחום. מצאו את שיעור ה-$y$ של $A$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`שיעור ה-$x$ של $A$ הוא הגדול מבין הפתרונות שמצאתם בסעיף ב.`, String.raw`הציבו אותו ב-$g(x)=\cos x$ (או ב-$f$; מתקבל אותו ערך).`],
      check: { kind: 'numeric', answer: -0.7660444431, tol: 0.006, verify: 'cos(root("cos(2*x-pi/3)-cos(x)", 2, 2.8))' },
      short: String.raw`$x_A=\dfrac{7\pi}{9}$, $y_A=\cos\dfrac{7\pi}{9}\approx-0.77$.`,
      full: [String.raw`הפתרון הגדול ביותר בתחום: $x_A=\dfrac{7\pi}{9}$ (כלומר $140^\circ$).`, String.raw`$y_A=g\left(\dfrac{7\pi}{9}\right)=\cos\dfrac{7\pi}{9}\approx-0.77$.`, String.raw`בדיקה ב-$f$: $\cos\left(\dfrac{14\pi}{9}-\dfrac{3\pi}{9}\right)=\cos\dfrac{11\pi}{9}=\cos 220^\circ\approx-0.77$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`עבור אילו ערכי $x$ בתחום $0\le x\le\pi$ מתקיים $f(x)>g(x)$?`,
      hints: [String.raw`נקודות החיתוך מחלקות את התחום לקטעים. בכל קטע הסימן של $f(x)-g(x)$ קבוע.`, String.raw`הציבו נקודה אחת מכל קטע, למשל $x=0$, $x=\dfrac{\pi}{6}$, $x=\dfrac{\pi}{2}$, $x=\pi$.`],
      check: { kind: 'choice', options: [String.raw`$\dfrac{\pi}{9}<x<\dfrac{\pi}{3}$ או $\dfrac{7\pi}{9}<x\le\pi$`, String.raw`$0\le x<\dfrac{\pi}{9}$ או $\dfrac{\pi}{3}<x<\dfrac{7\pi}{9}$`, String.raw`$\dfrac{\pi}{9}<x<\dfrac{7\pi}{9}$`, String.raw`$\dfrac{\pi}{3}<x<\dfrac{7\pi}{9}$ בלבד`], correct: 0 },
      short: String.raw`בדיקת נקודה בכל קטע: $f>g$ עבור $\dfrac{\pi}{9}<x<\dfrac{\pi}{3}$ או $\dfrac{7\pi}{9}<x\le\pi$.`,
      full: [String.raw`הקטעים: $\left[0,\dfrac{\pi}{9}\right)$, $\left(\dfrac{\pi}{9},\dfrac{\pi}{3}\right)$, $\left(\dfrac{\pi}{3},\dfrac{7\pi}{9}\right)$, $\left(\dfrac{7\pi}{9},\pi\right]$.`, String.raw`$x=0$: $f=\cos\left(-\dfrac{\pi}{3}\right)=0.5<g=1$.`, String.raw`$x=\dfrac{\pi}{6}$: $f=\cos 0=1>g=\cos\dfrac{\pi}{6}\approx0.87$.`, String.raw`$x=\dfrac{\pi}{2}$: $f=\cos\dfrac{2\pi}{3}=-0.5<g=0$.`, String.raw`$x=\pi$: $f=\cos\dfrac{5\pi}{3}=0.5>g=-1$.`, String.raw`לכן $f(x)>g(x)$ עבור $\dfrac{\pi}{9}<x<\dfrac{\pi}{3}$ או $\dfrac{7\pi}{9}<x\le\pi$.`],
    },
  ],
};

const e10: Exercise = {
  id: 'tea-10',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-equations', 'trig-triangle-solutions', 'trig-identities'],
  intro: String.raw`במשולש $ABC$ נתון: $\angle A=x$, $\angle B=x+60^\circ$, והצלע $AC$ ארוכה פי 2 מהצלע $BC$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [0, 0], C: [10, 0], B: [7.5, 4.3301] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'B', to: 'C', label: 'a' }, { from: 'A', to: 'C', label: '2a' }], angles: [{ at: 'A', from: 'C', to: 'B', label: 'x' }, { at: 'B', from: 'A', to: 'C', label: 'x+60°' }] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 0], C: [10, 0], B: [7.5, 4.3301] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'B', to: 'C', label: '5' }, { from: 'A', to: 'C', label: '10' }, { from: 'A', to: 'B', label: '5√3', accent: true }], angles: [{ at: 'A', from: 'C', to: 'B', label: '30°' }, { at: 'B', from: 'A', to: 'C', right: true }, { at: 'C', from: 'B', to: 'A', label: '60°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הראו ש-$x$ מקיים את המשוואה $\sin(x+60^\circ)=2\sin x$.`,
      hints: [String.raw`איזה משפט מקשר בין צלעות לבין הסינוסים של הזוויות שמולן?`, String.raw`משפט הסינוסים: $\dfrac{BC}{\sin\angle A}=\dfrac{AC}{\sin\angle B}$.`],
      check: { kind: 'self' },
      short: String.raw`משפט הסינוסים: $\dfrac{a}{\sin x}=\dfrac{2a}{\sin(x+60^\circ)}$, ולכן $\sin(x+60^\circ)=2\sin x$.`,
      full: [String.raw`נסמן $BC=a$, ואז $AC=2a$.`, String.raw`מול הצלע $BC$ נמצאת הזווית $A$, ומול הצלע $AC$ נמצאת הזווית $B$.`, String.raw`משפט הסינוסים: $\dfrac{a}{\sin x}=\dfrac{2a}{\sin(x+60^\circ)}$.`, String.raw`כפל בהצלבה וחלוקה ב-$a$: $\sin(x+60^\circ)=2\sin x$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $x$ (במעלות).`,
      hints: [String.raw`פתחו את $\sin(x+60^\circ)$ לפי נוסחת סינוס של סכום.`, String.raw`מתקבלת משוואה מהצורה $a\sin x-b\cos x=0$. חלקו ב-$\cos x$.`, String.raw`$\tan x=\dfrac{\sin 60^\circ}{2-\cos 60^\circ}$; זכרו ש-$x$ זווית במשולש.`],
      check: { kind: 'numeric', answer: 30, verify: 'atan(sin(pi/3)/(2-cos(pi/3)))*180/pi' },
      short: String.raw`$\dfrac12\sin x+\dfrac{\sqrt3}{2}\cos x=2\sin x\ \Rightarrow\ \tan x=\dfrac{\sqrt3}{3}\ \Rightarrow\ x=30^\circ$.`,
      full: [String.raw`$\sin(x+60^\circ)=\sin x\cos 60^\circ+\cos x\sin 60^\circ=\dfrac12\sin x+\dfrac{\sqrt3}{2}\cos x$.`, String.raw`המשוואה: $\dfrac12\sin x+\dfrac{\sqrt3}{2}\cos x=2\sin x\ \Rightarrow\ \dfrac32\sin x-\dfrac{\sqrt3}{2}\cos x=0$.`, String.raw`$\cos x\ne0$ (אחרת גם $\sin x=0$, וזה לא ייתכן), ולכן מחלקים ב-$\cos x$: $\tan x=\dfrac{\sqrt3/2}{3/2}=\dfrac{\sqrt3}{3}$.`, String.raw`הפתרון הכללי: $x=30^\circ+180^\circ k$. $x$ זווית במשולש, וגם $x+(x+60^\circ)<180^\circ$, כלומר $0^\circ<x<60^\circ$. לכן $x=30^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון גם $BC=5$. חשבו את שטח המשולש $ABC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`מצאו את הזווית $C$ מסכום הזוויות במשולש.`, String.raw`$S=\dfrac12\cdot BC\cdot AC\cdot\sin\angle C$.`],
      check: { kind: 'numeric', answer: 21.6506350946, verify: '0.5*5*(2*5)*sin(pi-2*atan(sin(pi/3)/(2-cos(pi/3)))-pi/3)' },
      short: String.raw`$\angle C=180^\circ-30^\circ-90^\circ=60^\circ$, $S=\dfrac12\cdot5\cdot10\cdot\sin60^\circ\approx21.65$.`,
      full: [String.raw`$\angle A=30^\circ$, $\angle B=30^\circ+60^\circ=90^\circ$, ולכן $\angle C=180^\circ-30^\circ-90^\circ=60^\circ$.`, String.raw`$BC=5$ ו-$AC=2\cdot5=10$; הזווית שביניהן היא $C$.`, String.raw`$S=\dfrac12\cdot BC\cdot AC\cdot\sin\angle C=\dfrac12\cdot5\cdot10\cdot\sin60^\circ=\dfrac{25\sqrt3}{2}\approx21.65$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את אורך הצלע $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`ידועות שתי צלעות והזווית שביניהן.`, String.raw`משפט הקוסינוסים: $AB^2=BC^2+AC^2-2\cdot BC\cdot AC\cdot\cos\angle C$.`],
      check: { kind: 'numeric', answer: 8.6602540378, verify: 'sqrt(5^2+10^2-2*5*10*cos(60*pi/180))' },
      short: String.raw`$AB^2=25+100-2\cdot5\cdot10\cdot\cos60^\circ=75$, $AB=5\sqrt3\approx8.66$.`,
      full: [String.raw`משפט הקוסינוסים במשולש $ABC$: $AB^2=BC^2+AC^2-2\cdot BC\cdot AC\cdot\cos\angle C$.`, String.raw`$AB^2=25+100-100\cdot\cos60^\circ=125-50=75$.`, String.raw`$AB=\sqrt{75}=5\sqrt3\approx8.66$.`, String.raw`בדיקה: $\angle B=90^\circ$, ואכן $AB^2+BC^2=75+25=100=AC^2$.`],
    },
  ],
};

const e11: Exercise = {
  id: 'tea-11',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-equations', 'trig-identities', 'trig-graphs'],
  intro: String.raw`נתונה הפונקציה $f(x)=\cos 2x+a\cos x+2$ בתחום $0\le x\le 2\pi$, כאשר $a$ פרמטר. הגרף של $f$ עובר בנקודה $P\left(\dfrac{\pi}{3},\,3\right)$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [0, 6.2832], yRange: [-1, 6.6], functions: [{ expr: 'cos(2*x)+3*cos(x)+2', label: 'f' }], points: [{ x: 1.0472, y: 3, label: 'P' }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 6.2832], yRange: [-1, 6.6], functions: [{ expr: 'cos(2*x)+3*cos(x)+2', label: 'f' }], points: [{ x: 1.0472, y: 3, label: 'P' }, { x: 2.0944, y: 0, label: '2π/3' }, { x: 3.1416, y: 0, label: 'π' }, { x: 4.1888, y: 0, label: '4π/3' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הפרמטר $a$.`,
      hints: [String.raw`נקודה על הגרף מקיימת את משוואת הפונקציה.`, String.raw`הציבו $x=\dfrac{\pi}{3}$ ו-$f=3$: $\cos\dfrac{2\pi}{3}+a\cos\dfrac{\pi}{3}+2=3$.`],
      check: { kind: 'numeric', answer: 3, verify: '(3-2-cos(2*pi/3))/cos(pi/3)' },
      short: String.raw`$-\dfrac12+\dfrac a2+2=3\ \Rightarrow\ a=3$.`,
      full: [String.raw`$f\left(\dfrac{\pi}{3}\right)=3$: $\cos\dfrac{2\pi}{3}+a\cos\dfrac{\pi}{3}+2=3$.`, String.raw`$\cos\dfrac{2\pi}{3}=-\dfrac12$ ו-$\cos\dfrac{\pi}{3}=\dfrac12$, ולכן $-\dfrac12+\dfrac a2+2=3$.`, String.raw`$\dfrac a2=\dfrac32\ \Rightarrow\ a=3$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הציבו את $a$ שמצאתם והראו ש-$f(x)=2\cos^2x+3\cos x+1$.`,
      hints: [String.raw`איזו מהצורות של $\cos 2x$ מכילה רק $\cos x$?`, String.raw`$\cos 2x=2\cos^2x-1$.`],
      check: { kind: 'self' },
      short: String.raw`$f(x)=(2\cos^2x-1)+3\cos x+2=2\cos^2x+3\cos x+1$.`,
      full: [String.raw`$f(x)=\cos 2x+3\cos x+2$.`, String.raw`לפי הזהות $\cos 2x=2\cos^2x-1$: $f(x)=2\cos^2x-1+3\cos x+2$.`, String.raw`$f(x)=2\cos^2x+3\cos x+1$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת החיתוך הראשונה (השמאלית ביותר) של הגרף עם ציר $x$ בתחום.`,
      hints: [String.raw`פתרו $f(x)=0$: סמנו $t=\cos x$ וקבלו משוואה ריבועית.`, String.raw`$2t^2+3t+1=0\ \Rightarrow\ t=-\dfrac12$ או $t=-1$.`, String.raw`פתרו $\cos x=-\dfrac12$ ו-$\cos x=-1$ בתחום $[0,2\pi]$ ובחרו את הפתרון הקטן ביותר.`],
      check: { kind: 'numeric', answer: 2.094395102, verify: 'acos((-3+sqrt(3^2-4*2*1))/(2*2))' },
      short: String.raw`$(2\cos x+1)(\cos x+1)=0$: $\cos x=-\dfrac12$ או $\cos x=-1$. הפתרון הקטן ביותר: $x=\dfrac{2\pi}{3}\approx2.09$.`,
      full: [String.raw`$f(x)=0$: עם $t=\cos x$ מקבלים $2t^2+3t+1=0$.`, String.raw`$t=\dfrac{-3\pm\sqrt{9-8}}{4}=\dfrac{-3\pm1}{4}$, כלומר $t=-\dfrac12$ או $t=-1$.`, String.raw`$\cos x=-\dfrac12$ בתחום: $x=\dfrac{2\pi}{3}$ או $x=\dfrac{4\pi}{3}$.`, String.raw`$\cos x=-1$ בתחום: $x=\pi$.`, String.raw`הקטן מבין הפתרונות: $x=\dfrac{2\pi}{3}\approx2.09$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`כמה נקודות משותפות יש לגרף של $f$ ולציר $x$ בתחום $0\le x\le 2\pi$?`,
      hints: [String.raw`ספרו את כל הפתרונות של $f(x)=0$ בתחום משני הערכים של $\cos x$.`],
      check: { kind: 'choice', options: ['2', '3', '4', '5'], correct: 1 },
      short: String.raw`$x=\dfrac{2\pi}{3},\ \pi,\ \dfrac{4\pi}{3}$: שלוש נקודות.`,
      full: [String.raw`מ-$\cos x=-\dfrac12$: $x=\dfrac{2\pi}{3}$ ו-$x=\dfrac{4\pi}{3}$.`, String.raw`מ-$\cos x=-1$: $x=\pi$ (פתרון יחיד בתחום).`, String.raw`בסך הכול שלוש נקודות: $\left(\dfrac{2\pi}{3},0\right)$, $(\pi,0)$, $\left(\dfrac{4\pi}{3},0\right)$.`],
    },
  ],
};

const e12: Exercise = {
  id: 'tea-12',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-equations', 'trig-triangle-solutions', 'trig-geometry-problems'],
  intro: String.raw`הנקודות $A$, $B$ ו-$C$ נמצאות על מעגל שמרכזו $O$ ורדיוסו 5. נתון: $\angle AOB=2x$ ו-$\angle BOC=x+30^\circ$, כאשר $0^\circ<x<90^\circ$, והמיתרים $AB$ ו-$BC$ **אינם** שווים באורכם. שטח המשולש $AOB$ שווה לשטח המשולש $BOC$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { O: [0, 0], A: [4.6985, -1.7101], B: [0.8682, 4.924], C: [-4.6985, 1.7101] }, circles: [{ center: 'O', radius: 5 }], segments: [{ from: 'O', to: 'A', label: '5' }, ['O', 'B'], ['O', 'C'], ['A', 'B'], ['B', 'C']], angles: [{ at: 'O', from: 'A', to: 'B', label: '2x' }, { at: 'O', from: 'B', to: 'C', label: 'x+30°' }], dots: ['O'] },
  solutionDiagram: { kind: 'geo', points: { O: [0, 0], A: [4.6985, -1.7101], B: [0.8682, 4.924], C: [-4.6985, 1.7101] }, circles: [{ center: 'O', radius: 5 }], segments: [{ from: 'O', to: 'A', label: '5' }, ['O', 'B'], { from: 'O', to: 'C', label: '5' }, ['A', 'B'], ['B', 'C']], angles: [{ at: 'O', from: 'A', to: 'B', label: '100°' }, { at: 'O', from: 'B', to: 'C', label: '80°' }, { at: 'B', from: 'C', to: 'A', right: true }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $x$ את שטחי המשולשים $AOB$ ו-$BOC$, והראו ש-$\sin 2x=\sin(x+30^\circ)$.`,
      hints: [String.raw`בכל אחד מהמשולשים שתי צלעות הן רדיוסים.`, String.raw`$S=\dfrac12ab\sin\gamma$, כאשר $\gamma$ הזווית בין הצלעות $a$ ו-$b$.`],
      check: { kind: 'self' },
      short: String.raw`$S_{AOB}=12.5\sin 2x$, $S_{BOC}=12.5\sin(x+30^\circ)$; השוואת השטחים נותנת $\sin 2x=\sin(x+30^\circ)$.`,
      full: [String.raw`$OA=OB=OC=5$ (רדיוסים).`, String.raw`$S_{AOB}=\dfrac12\cdot5\cdot5\cdot\sin 2x=12.5\sin 2x$.`, String.raw`$S_{BOC}=\dfrac12\cdot5\cdot5\cdot\sin(x+30^\circ)=12.5\sin(x+30^\circ)$.`, String.raw`השטחים שווים: $12.5\sin 2x=12.5\sin(x+30^\circ)$, ולכן $\sin 2x=\sin(x+30^\circ)$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $x$ (במעלות).`,
      hints: [String.raw`$\sin\alpha=\sin\beta$: $\alpha=\beta+360^\circ k$ או $\alpha=180^\circ-\beta+360^\circ k$.`, String.raw`מתקבלים שני ערכים של $x$ בתחום. באחד מהם שתי הזוויות המרכזיות שוות; מה זה אומר על המיתרים?`],
      check: { kind: 'numeric', answer: 50, verify: 'root("sin(2*x*pi/180)-sin((x+30)*pi/180)", 40, 60)' },
      short: String.raw`$x=30^\circ$ (נפסל: אז $AB=BC$) או $x=50^\circ$. לכן $x=50^\circ$.`,
      full: [String.raw`אפשרות ראשונה: $2x=x+30^\circ+360^\circ k\ \Rightarrow\ x=30^\circ+360^\circ k$. בתחום: $x=30^\circ$.`, String.raw`אפשרות שנייה: $2x=180^\circ-(x+30^\circ)+360^\circ k\ \Rightarrow\ 3x=150^\circ+360^\circ k\ \Rightarrow\ x=50^\circ+120^\circ k$. בתחום: $x=50^\circ$.`, String.raw`אם $x=30^\circ$ אז $\angle AOB=\angle BOC=60^\circ$, ולזוויות מרכזיות שוות מתאימים מיתרים שווים: $AB=BC$, בניגוד לנתון.`, String.raw`לכן $x=50^\circ$: $\angle AOB=100^\circ$ ו-$\angle BOC=80^\circ$. (אכן $\sin100^\circ=\sin80^\circ$.)`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך המיתר $AB$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`במשולש $AOB$ ידועות שתי צלעות והזווית שביניהן.`, String.raw`משפט הקוסינוסים: $AB^2=5^2+5^2-2\cdot5\cdot5\cdot\cos\angle AOB$.`],
      check: { kind: 'numeric', answer: 7.6604444312, verify: 'sqrt(5^2+5^2-2*5*5*cos(2*50*pi/180))' },
      short: String.raw`$AB^2=50-50\cos100^\circ\approx58.68$, $AB\approx7.66$.`,
      full: [String.raw`$\angle AOB=2x=100^\circ$, $OA=OB=5$.`, String.raw`משפט הקוסינוסים: $AB^2=25+25-50\cos100^\circ\approx50+8.68=58.68$.`, String.raw`$AB\approx7.66$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`הסבירו מדוע $AC$ הוא קוטר של המעגל, וחשבו את שטח המשולש $ABC$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`חשבו את $\angle AOC=\angle AOB+\angle BOC$.`, String.raw`אם $A$, $O$, $C$ על ישר אחד, המשולש $ABC$ מורכב מהמשולשים $AOB$ ו-$BOC$.`],
      check: { kind: 'numeric', answer: 24.6201938253, verify: '0.5*5*5*sin(2*50*pi/180)+0.5*5*5*sin((50+30)*pi/180)' },
      short: String.raw`$\angle AOC=100^\circ+80^\circ=180^\circ$, לכן $AC$ קוטר. $S_{ABC}=2\cdot12.5\sin100^\circ\approx24.62$.`,
      full: [String.raw`$\angle AOC=\angle AOB+\angle BOC=100^\circ+80^\circ=180^\circ$, ולכן $A$, $O$ ו-$C$ על ישר אחד: $AC$ עובר במרכז המעגל, כלומר הוא קוטר.`, String.raw`המשולש $ABC$ מורכב מהמשולשים $AOB$ ו-$BOC$, ששטחיהם שווים.`, String.raw`$S_{ABC}=12.5\sin100^\circ+12.5\sin80^\circ=25\sin100^\circ\approx24.62$.`, String.raw`בדיקה: זווית היקפית הנשענת על קוטר היא ישרה, ולכן $\angle ABC=90^\circ$; $BC=\sqrt{10^2-7.66^2}\approx6.43$ ו-$\dfrac12\cdot7.66\cdot6.43\approx24.62$.`],
    },
  ],
};

export const trigEquationsAdvanced: ExerciseSet = {
  id: 'trig-equations-advanced',
  questionnaire: '35581',
  title: 'משוואות טריגונומטריות מתקדמות',
  topicIds: [T],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
