import type { Exercise, ExerciseSet } from './types';

/**
 * סט: משוואות טריגונומטריות בסיסיות (שאלון 35581).
 * sin(ax+b)=c, cos(ax+b)=c, tan(ax+b)=c: פתרון כללי ופתרון בתחום נתון, במעלות וברדיאנים.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות (המשוואה משולבת בבעיה).
 */

const T = 'trigonometry';
const EQ = ['trig-equations'];
const EQG = ['trig-equations', 'trig-graphs'];

const e1: Exercise = {
  id: 'teb-1',
  level: 1,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $\sin x=\dfrac12$, כאשר $x$ במעלות. בשרטוט: הגרף של $y=\sin x$ והישר $y=\dfrac12$ בתחום $0^\circ\le x\le 360^\circ$.`,
  diagram: { kind: 'plot', xRange: [0, 380], yRange: [-1.4, 1.4], functions: [{ expr: 'sin(x*pi/180)', label: 'y=sin x', domain: [0, 360] }, { expr: '0.5', label: 'y=0.5', dashed: true, domain: [0, 360] }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 380], yRange: [-1.4, 1.4], functions: [{ expr: 'sin(x*pi/180)', domain: [0, 360] }, { expr: '0.5', dashed: true, domain: [0, 360] }], points: [{ x: 30, y: 0.5, label: '30°' }, { x: 150, y: 0.5, label: '150°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`למשוואה שני פתרונות בתחום $0^\circ\le x\le 360^\circ$. מצאו את הפתרון הגדול מביניהם (במעלות).`,
      hints: [String.raw`לאיזו זווית חדה הסינוס שווה ל-$\dfrac12$?`, String.raw`$\sin x=\sin\alpha$ נותן שתי משפחות: $x=\alpha+360^\circ k$ או $x=180^\circ-\alpha+360^\circ k$.`],
      check: { kind: 'numeric', answer: 150, verify: '180-asin(1/2)*180/pi' },
      short: String.raw`$\sin x=\sin 30^\circ$, ולכן $x=30^\circ$ או $x=180^\circ-30^\circ=150^\circ$. הגדול: $150^\circ$.`,
      full: [String.raw`$\sin 30^\circ=\dfrac12$, ולכן המשוואה היא $\sin x=\sin 30^\circ$.`, String.raw`פתרון כללי: $x=30^\circ+360^\circ k$ או $x=180^\circ-30^\circ+360^\circ k=150^\circ+360^\circ k$ ($k$ שלם).`, String.raw`בתחום $0^\circ\le x\le 360^\circ$ מתאים רק $k=0$: $x=30^\circ$ או $x=150^\circ$.`, String.raw`הפתרון הגדול הוא $x=150^\circ$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'teb-2',
  level: 1,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $\cos x=-\dfrac{\sqrt2}{2}$, כאשר $x$ ברדיאנים. בשרטוט: הגרף של $y=\cos x$ והישר $y=-\dfrac{\sqrt2}{2}$ בתחום $0\le x\le 2\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 6.6], yRange: [-1.4, 1.4], functions: [{ expr: 'cos(x)', label: 'y=cos x', domain: [0, 6.2832] }, { expr: '-sqrt(2)/2', dashed: true, domain: [0, 6.2832] }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 6.6], yRange: [-1.4, 1.4], functions: [{ expr: 'cos(x)', domain: [0, 6.2832] }, { expr: '-sqrt(2)/2', dashed: true, domain: [0, 6.2832] }], points: [{ x: 2.3562, y: -0.7071, label: '3π/4' }, { x: 3.927, y: -0.7071, label: '5π/4' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הפתרון הקטן ביותר של המשוואה בתחום $0\le x\le 2\pi$ (אפשר להקליד ביטוי עם pi).`,
      hints: [String.raw`$\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$. באילו רביעים הקוסינוס שלילי?`, String.raw`$\cos(\pi-\alpha)=-\cos\alpha$. אחרי שמצאתם זווית אחת $\alpha$: $x=\pm\alpha+2\pi k$.`],
      check: { kind: 'numeric', answer: 2.35619449, verify: 'acos(-sqrt(2)/2)' },
      short: String.raw`$\cos x=\cos\dfrac{3\pi}{4}$, ולכן $x=\pm\dfrac{3\pi}{4}+2\pi k$. בתחום: $\dfrac{3\pi}{4},\ \dfrac{5\pi}{4}$. הקטן: $\dfrac{3\pi}{4}\approx 2.36$.`,
      full: [String.raw`$\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$, ולכן $\cos\left(\pi-\dfrac{\pi}{4}\right)=\cos\dfrac{3\pi}{4}=-\dfrac{\sqrt2}{2}$.`, String.raw`המשוואה היא $\cos x=\cos\dfrac{3\pi}{4}$, והפתרון הכללי: $x=\pm\dfrac{3\pi}{4}+2\pi k$ ($k$ שלם).`, String.raw`בתחום $0\le x\le 2\pi$: $x=\dfrac{3\pi}{4}$ (מ-$k=0$) או $x=-\dfrac{3\pi}{4}+2\pi=\dfrac{5\pi}{4}$ (מ-$k=1$).`, String.raw`הפתרון הקטן ביותר: $x=\dfrac{3\pi}{4}\approx 2.36$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'teb-3',
  level: 1,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $\tan x=\sqrt3$, כאשר $x$ במעלות. בשרטוט: הגרף של $y=\tan x$ והישר $y=\sqrt3$.`,
  diagram: { kind: 'plot', xRange: [-90, 280], yRange: [-4, 4], functions: [{ expr: 'tan(x*pi/180)', label: 'y=tan x', domain: [-85, 85] }, { expr: 'tan(x*pi/180)', domain: [95, 265] }, { expr: 'sqrt(3)', dashed: true }], asymptotes: [{ x: 90 }, { x: 270 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו הפתרון הכללי של המשוואה? ($k$ מספר שלם)`,
      hints: [String.raw`לאיזו זווית חדה הטנגנס שווה ל-$\sqrt3$?`, String.raw`מהו המחזור של הפונקציה $\tan x$? הביטו בשרטוט: כל כמה מעלות הגרף חוזר על עצמו?`],
      check: { kind: 'choice', options: [String.raw`$x=60^\circ+360^\circ k$`, String.raw`$x=60^\circ+180^\circ k$`, String.raw`$x=30^\circ+180^\circ k$`, String.raw`$x=\pm 60^\circ+360^\circ k$`], correct: 1 },
      short: String.raw`$\tan 60^\circ=\sqrt3$ והמחזור של הטנגנס הוא $180^\circ$: $x=60^\circ+180^\circ k$.`,
      full: [String.raw`$\tan 60^\circ=\sqrt3$, ולכן המשוואה היא $\tan x=\tan 60^\circ$.`, String.raw`המחזור של $\tan x$ הוא $180^\circ$, ובכל מחזור הפונקציה עולה ומקבלת כל ערך פעם אחת בלבד.`, String.raw`לכן הפתרון הכללי הוא משפחה אחת: $x=60^\circ+180^\circ k$ ($k$ שלם).`, String.raw`שימו לב: $x=60^\circ+360^\circ k$ מחמיץ פתרונות כמו $240^\circ$, ו-$x=-60^\circ$ אינו פתרון כי $\tan(-60^\circ)=-\sqrt3$.`],
    },
  ],
};

const e4: Exercise = {
  id: 'teb-4',
  level: 1,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $\cos(x-20^\circ)=\dfrac{\sqrt3}{2}$, כאשר $x$ במעלות. בשרטוט: הגרף של $y=\cos(x-20^\circ)$ והישר $y=\dfrac{\sqrt3}{2}$ בתחום $0^\circ\le x\le 360^\circ$.`,
  diagram: { kind: 'plot', xRange: [0, 380], yRange: [-1.4, 1.4], functions: [{ expr: 'cos((x-20)*pi/180)', domain: [0, 360] }, { expr: 'sqrt(3)/2', dashed: true, domain: [0, 360] }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 380], yRange: [-1.4, 1.4], functions: [{ expr: 'cos((x-20)*pi/180)', domain: [0, 360] }, { expr: 'sqrt(3)/2', dashed: true, domain: [0, 360] }], points: [{ x: 50, y: 0.866, label: '50°' }, { x: 350, y: 0.866, label: '350°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הפתרון הקטן ביותר של המשוואה בתחום $0^\circ\le x\le 360^\circ$ (במעלות).`,
      hints: [String.raw`התייחסו ל-$x-20^\circ$ כאל זווית אחת. לאיזו זווית חדה הקוסינוס שווה ל-$\dfrac{\sqrt3}{2}$?`, String.raw`$x-20^\circ=\pm 30^\circ+360^\circ k$. בודדו את $x$ ובדקו אילו פתרונות נמצאים בתחום.`],
      check: { kind: 'numeric', answer: 50, verify: 'acos(sqrt(3)/2)*180/pi+20' },
      short: String.raw`$x-20^\circ=\pm 30^\circ+360^\circ k$, כלומר $x=50^\circ+360^\circ k$ או $x=-10^\circ+360^\circ k$. בתחום: $50^\circ,\ 350^\circ$. הקטן: $50^\circ$.`,
      full: [String.raw`$\cos 30^\circ=\dfrac{\sqrt3}{2}$, ולכן $\cos(x-20^\circ)=\cos 30^\circ$.`, String.raw`$x-20^\circ=30^\circ+360^\circ k$ או $x-20^\circ=-30^\circ+360^\circ k$.`, String.raw`מוסיפים $20^\circ$: $x=50^\circ+360^\circ k$ או $x=-10^\circ+360^\circ k$.`, String.raw`בתחום $0^\circ\le x\le 360^\circ$: $x=50^\circ$ ($k=0$) או $x=350^\circ$ ($k=1$ במשפחה השנייה). הקטן ביותר: $x=50^\circ$.`],
    },
  ],
};

const e5: Exercise = {
  id: 'teb-5',
  level: 2,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $\sin(2x-30^\circ)=\dfrac{\sqrt2}{2}$, כאשר $x$ במעלות. בשרטוט: הגרף של $y=\sin(2x-30^\circ)$ והישר $y=\dfrac{\sqrt2}{2}$ בתחום $0^\circ\le x\le 360^\circ$.`,
  diagram: { kind: 'plot', xRange: [0, 380], yRange: [-1.4, 1.4], functions: [{ expr: 'sin((2*x-30)*pi/180)', domain: [0, 360] }, { expr: 'sqrt(2)/2', dashed: true, domain: [0, 360] }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 380], yRange: [-1.4, 1.4], functions: [{ expr: 'sin((2*x-30)*pi/180)', domain: [0, 360] }, { expr: 'sqrt(2)/2', dashed: true, domain: [0, 360] }], points: [{ x: 37.5, y: 0.7071, label: '37.5°' }, { x: 82.5, y: 0.7071, label: '82.5°' }, { x: 217.5, y: 0.7071, label: '217.5°' }, { x: 262.5, y: 0.7071, label: '262.5°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו הפתרון הכללי של המשוואה? ($k$ מספר שלם)`,
      hints: [String.raw`$\sin 45^\circ=\dfrac{\sqrt2}{2}$. כתבו שתי משפחות עבור הזווית $2x-30^\circ$.`, String.raw`$2x-30^\circ=45^\circ+360^\circ k$ או $2x-30^\circ=135^\circ+360^\circ k$. כשמחלקים ב-2, מחלקים גם את $360^\circ k$.`],
      check: { kind: 'choice', options: [String.raw`$x=37.5^\circ+360^\circ k$ או $x=82.5^\circ+360^\circ k$`, String.raw`$x=7.5^\circ+180^\circ k$ או $x=52.5^\circ+180^\circ k$`, String.raw`$x=37.5^\circ+180^\circ k$ או $x=82.5^\circ+180^\circ k$`, String.raw`$x=37.5^\circ+180^\circ k$ בלבד`], correct: 2 },
      short: String.raw`$2x-30^\circ=45^\circ+360^\circ k$ או $135^\circ+360^\circ k$, ולכן $x=37.5^\circ+180^\circ k$ או $x=82.5^\circ+180^\circ k$.`,
      full: [String.raw`$\sin(2x-30^\circ)=\sin 45^\circ$.`, String.raw`משפחה ראשונה: $2x-30^\circ=45^\circ+360^\circ k$, כלומר $2x=75^\circ+360^\circ k$ ו-$x=37.5^\circ+180^\circ k$.`, String.raw`משפחה שנייה: $2x-30^\circ=180^\circ-45^\circ+360^\circ k=135^\circ+360^\circ k$, כלומר $2x=165^\circ+360^\circ k$ ו-$x=82.5^\circ+180^\circ k$.`, String.raw`הפתרון הכללי: $x=37.5^\circ+180^\circ k$ או $x=82.5^\circ+180^\circ k$ ($k$ שלם).`],
    },
    {
      label: 'ב',
      prompt: String.raw`כמה פתרונות יש למשוואה בתחום $0^\circ\le x\le 360^\circ$?`,
      hints: [String.raw`הציבו $k=0,1,2,\dots$ בכל אחת מהמשפחות ובדקו אילו ערכים נמצאים בתחום.`, String.raw`המחזור של $\sin(2x-30^\circ)$ הוא $180^\circ$, ולכן בתחום יש שני מחזורים שלמים.`],
      check: { kind: 'numeric', answer: 4, verify: 'floor((360-(asin(sqrt(2)/2)*180/pi+30)/2)/180)+1+floor((360-(180-asin(sqrt(2)/2)*180/pi+30)/2)/180)+1' },
      short: String.raw`$37.5^\circ,\ 217.5^\circ$ מהמשפחה הראשונה ו-$82.5^\circ,\ 262.5^\circ$ מהשנייה: 4 פתרונות.`,
      full: [String.raw`משפחה ראשונה, $x=37.5^\circ+180^\circ k$: עבור $k=0,1$ מקבלים $37.5^\circ,\ 217.5^\circ$; עבור $k=2$ מקבלים $397.5^\circ$, מחוץ לתחום.`, String.raw`משפחה שנייה, $x=82.5^\circ+180^\circ k$: עבור $k=0,1$ מקבלים $82.5^\circ,\ 262.5^\circ$; עבור $k=2$ מקבלים $442.5^\circ$, מחוץ לתחום.`, String.raw`ערכי $k$ שליליים נותנים זוויות שליליות.`, String.raw`בסך הכול 4 פתרונות בתחום.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את סכום כל הפתרונות של המשוואה בתחום $0^\circ\le x\le 360^\circ$ (במעלות).`,
      hints: [String.raw`חברו את ארבעת הפתרונות שמצאתם בסעיף ב.`],
      check: { kind: 'numeric', answer: 600, verify: '2*(asin(sqrt(2)/2)*180/pi+30)/2+180+2*(180-asin(sqrt(2)/2)*180/pi+30)/2+180' },
      short: String.raw`$37.5^\circ+82.5^\circ+217.5^\circ+262.5^\circ=600^\circ$.`,
      full: [String.raw`הפתרונות בתחום: $37.5^\circ,\ 82.5^\circ,\ 217.5^\circ,\ 262.5^\circ$.`, String.raw`$37.5+82.5=120$ ו-$217.5+262.5=480$.`, String.raw`הסכום: $120^\circ+480^\circ=600^\circ$.`],
    },
  ],
};

const e6: Exercise = {
  id: 'teb-6',
  level: 2,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $\cos\left(3x+\dfrac{\pi}{4}\right)=-\dfrac12$, כאשר $x$ ברדיאנים. בשרטוט: הגרף של $y=\cos\left(3x+\dfrac{\pi}{4}\right)$ והישר $y=-\dfrac12$ בתחום $0\le x\le\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 3.3], yRange: [-1.4, 1.4], functions: [{ expr: 'cos(3*x+pi/4)', domain: [0, 3.1416] }, { expr: '-0.5', dashed: true, domain: [0, 3.1416] }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 3.3], yRange: [-1.4, 1.4], functions: [{ expr: 'cos(3*x+pi/4)', domain: [0, 3.1416] }, { expr: '-0.5', dashed: true, domain: [0, 3.1416] }], points: [{ x: 0.4363, y: -0.5, label: '5π/36' }, { x: 1.1345, y: -0.5, label: '13π/36' }, { x: 2.5307, y: -0.5, label: '29π/36' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הפתרון הכללי של המשוואה.`,
      hints: [String.raw`$\cos\dfrac{\pi}{3}=\dfrac12$, ולכן $\cos\dfrac{2\pi}{3}=-\dfrac12$.`, String.raw`$3x+\dfrac{\pi}{4}=\pm\dfrac{2\pi}{3}+2\pi k$. העבירו את $\dfrac{\pi}{4}$ אגף וחלקו ב-3 את כל האגף, כולל $2\pi k$.`],
      check: { kind: 'self' },
      short: String.raw`$3x+\dfrac{\pi}{4}=\pm\dfrac{2\pi}{3}+2\pi k$, ולכן $x=\dfrac{5\pi}{36}+\dfrac{2\pi k}{3}$ או $x=-\dfrac{11\pi}{36}+\dfrac{2\pi k}{3}$.`,
      full: [String.raw`$\cos\dfrac{2\pi}{3}=-\dfrac12$, ולכן $\cos\left(3x+\dfrac{\pi}{4}\right)=\cos\dfrac{2\pi}{3}$.`, String.raw`$3x+\dfrac{\pi}{4}=\dfrac{2\pi}{3}+2\pi k$ או $3x+\dfrac{\pi}{4}=-\dfrac{2\pi}{3}+2\pi k$.`, String.raw`משפחה ראשונה: $3x=\dfrac{2\pi}{3}-\dfrac{\pi}{4}+2\pi k=\dfrac{5\pi}{12}+2\pi k$, ולכן $x=\dfrac{5\pi}{36}+\dfrac{2\pi k}{3}$.`, String.raw`משפחה שנייה: $3x=-\dfrac{2\pi}{3}-\dfrac{\pi}{4}+2\pi k=-\dfrac{11\pi}{12}+2\pi k$, ולכן $x=-\dfrac{11\pi}{36}+\dfrac{2\pi k}{3}$.`, String.raw`הפתרון הכללי: $x=\dfrac{5\pi}{36}+\dfrac{2\pi k}{3}$ או $x=-\dfrac{11\pi}{36}+\dfrac{2\pi k}{3}$ ($k$ שלם).`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הפתרון החיובי הקטן ביותר של המשוואה (אפשר להקליד ביטוי עם pi).`,
      hints: [String.raw`בדקו בכל משפחה מהו הפתרון החיובי הראשון, והשוו.`, String.raw`במשפחה השנייה $k=0$ נותן ערך שלילי; הציבו $k=1$.`],
      check: { kind: 'numeric', answer: 0.436332313, verify: 'min((acos(-1/2)-pi/4)/3, (-acos(-1/2)-pi/4)/3+2*pi/3)' },
      short: String.raw`מהמשפחה הראשונה $\dfrac{5\pi}{36}$, מהשנייה $\dfrac{13\pi}{36}$. הקטן: $\dfrac{5\pi}{36}\approx 0.44$.`,
      full: [String.raw`משפחה ראשונה, $k=0$: $x=\dfrac{5\pi}{36}$ (חיובי).`, String.raw`משפחה שנייה, $k=0$: $x=-\dfrac{11\pi}{36}$ (שלילי); $k=1$: $x=-\dfrac{11\pi}{36}+\dfrac{24\pi}{36}=\dfrac{13\pi}{36}$.`, String.raw`$\dfrac{5\pi}{36}<\dfrac{13\pi}{36}$, ולכן הפתרון החיובי הקטן ביותר הוא $x=\dfrac{5\pi}{36}\approx 0.44$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`כמה פתרונות יש למשוואה בתחום $0\le x\le\pi$?`,
      hints: [String.raw`כתבו את $\pi$ כ-$\dfrac{36\pi}{36}$ ואת קפיצת המחזור כ-$\dfrac{2\pi}{3}=\dfrac{24\pi}{36}$.`, String.raw`הוסיפו $\dfrac{24\pi}{36}$ לכל פתרון חיובי ראשון, כל עוד נשארים בתחום.`],
      check: { kind: 'numeric', answer: 3, verify: 'floor((pi-(acos(-1/2)-pi/4)/3)/(2*pi/3))+1+floor((pi-((-acos(-1/2)-pi/4)/3+2*pi/3))/(2*pi/3))+1' },
      short: String.raw`$\dfrac{5\pi}{36},\ \dfrac{29\pi}{36}$ מהמשפחה הראשונה ו-$\dfrac{13\pi}{36}$ מהשנייה: 3 פתרונות.`,
      full: [String.raw`משפחה ראשונה: $\dfrac{5\pi}{36}$, $\dfrac{5\pi}{36}+\dfrac{24\pi}{36}=\dfrac{29\pi}{36}$; הבא, $\dfrac{53\pi}{36}$, גדול מ-$\pi$.`, String.raw`משפחה שנייה: $\dfrac{13\pi}{36}$; הבא, $\dfrac{37\pi}{36}$, גדול מ-$\pi=\dfrac{36\pi}{36}$.`, String.raw`בתחום $0\le x\le\pi$ יש 3 פתרונות: $\dfrac{5\pi}{36},\ \dfrac{13\pi}{36},\ \dfrac{29\pi}{36}$.`],
    },
  ],
};

const e7: Exercise = {
  id: 'teb-7',
  level: 2,
  topicId: T,
  subtopicIds: EQ,
  intro: String.raw`נתונה המשוואה $\tan\left(2x-\dfrac{\pi}{3}\right)=1$, כאשר $x$ ברדיאנים. בשרטוט: הגרף של $y=\tan\left(2x-\dfrac{\pi}{3}\right)$ והישר $y=1$ בתחום $0\le x\le 2\pi$.`,
  diagram: { kind: 'plot', xRange: [0, 6.6], yRange: [-4, 4], functions: [{ expr: 'tan(2*x-pi/3)', domain: [0, 1.25] }, { expr: 'tan(2*x-pi/3)', domain: [1.37, 2.82] }, { expr: 'tan(2*x-pi/3)', domain: [2.94, 4.39] }, { expr: 'tan(2*x-pi/3)', domain: [4.51, 5.96] }, { expr: 'tan(2*x-pi/3)', domain: [6.08, 6.2832] }, { expr: '1', dashed: true, domain: [0, 6.2832] }], asymptotes: [{ x: 1.309 }, { x: 2.8798 }, { x: 4.4506 }, { x: 6.0214 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו הפתרון הכללי של המשוואה? ($k$ מספר שלם)`,
      hints: [String.raw`$\tan\dfrac{\pi}{4}=1$, והמחזור של הטנגנס הוא $\pi$.`, String.raw`$2x-\dfrac{\pi}{3}=\dfrac{\pi}{4}+\pi k$. העבירו אגף וחלקו ב-2 את כל האגף.`],
      check: { kind: 'choice', options: [String.raw`$x=\dfrac{7\pi}{24}+\pi k$`, String.raw`$x=\dfrac{7\pi}{24}+\dfrac{\pi k}{2}$`, String.raw`$x=-\dfrac{\pi}{24}+\dfrac{\pi k}{2}$`, String.raw`$x=\dfrac{7\pi}{12}+\dfrac{\pi k}{2}$`], correct: 1 },
      short: String.raw`$2x-\dfrac{\pi}{3}=\dfrac{\pi}{4}+\pi k$, ולכן $2x=\dfrac{7\pi}{12}+\pi k$ ו-$x=\dfrac{7\pi}{24}+\dfrac{\pi k}{2}$.`,
      full: [String.raw`$\tan\left(2x-\dfrac{\pi}{3}\right)=\tan\dfrac{\pi}{4}$.`, String.raw`במשוואת טנגנס יש משפחה אחת, עם מחזור $\pi$: $2x-\dfrac{\pi}{3}=\dfrac{\pi}{4}+\pi k$.`, String.raw`$2x=\dfrac{\pi}{4}+\dfrac{\pi}{3}+\pi k=\dfrac{7\pi}{12}+\pi k$.`, String.raw`מחלקים ב-2: $x=\dfrac{7\pi}{24}+\dfrac{\pi k}{2}$ ($k$ שלם).`],
    },
    {
      label: 'ב',
      prompt: String.raw`כמה פתרונות יש למשוואה בתחום $0\le x\le 2\pi$?`,
      hints: [String.raw`כתבו $\dfrac{\pi}{2}=\dfrac{12\pi}{24}$ ו-$2\pi=\dfrac{48\pi}{24}$, והציבו $k=0,1,2,\dots$`],
      check: { kind: 'numeric', answer: 4, verify: 'floor((2*pi-(atan(1)+pi/3)/2)/(pi/2))+1' },
      short: String.raw`$\dfrac{7\pi}{24},\ \dfrac{19\pi}{24},\ \dfrac{31\pi}{24},\ \dfrac{43\pi}{24}$: 4 פתרונות.`,
      full: [String.raw`$x=\dfrac{7\pi}{24}+\dfrac{12\pi k}{24}$.`, String.raw`$k=0$: $\dfrac{7\pi}{24}$; $k=1$: $\dfrac{19\pi}{24}$; $k=2$: $\dfrac{31\pi}{24}$; $k=3$: $\dfrac{43\pi}{24}$.`, String.raw`$k=4$ נותן $\dfrac{55\pi}{24}>\dfrac{48\pi}{24}=2\pi$, ו-$k=-1$ נותן $-\dfrac{5\pi}{24}<0$.`, String.raw`בתחום יש 4 פתרונות (פתרון אחד בכל מחזור שאורכו $\dfrac{\pi}{2}$).`],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הפתרון הגדול ביותר של המשוואה בתחום $0\le x\le 2\pi$ (אפשר להקליד ביטוי עם pi).`,
      hints: [String.raw`זהו הפתרון האחרון ברשימה שמצאתם בסעיף ב.`],
      check: { kind: 'numeric', answer: 5.628686838, verify: '(atan(1)+pi/3)/2+floor((2*pi-(atan(1)+pi/3)/2)/(pi/2))*pi/2' },
      short: String.raw`$k=3$: $x=\dfrac{7\pi}{24}+\dfrac{3\pi}{2}=\dfrac{43\pi}{24}\approx 5.63$.`,
      full: [String.raw`הפתרונות בתחום: $\dfrac{7\pi}{24},\ \dfrac{19\pi}{24},\ \dfrac{31\pi}{24},\ \dfrac{43\pi}{24}$.`, String.raw`הגדול ביותר מתקבל עבור $k=3$: $x=\dfrac{7\pi}{24}+\dfrac{36\pi}{24}=\dfrac{43\pi}{24}$.`, String.raw`בקירוב: $\dfrac{43\pi}{24}\approx 5.63$, ואכן קטן מ-$2\pi\approx 6.28$.`],
    },
  ],
};

const e8: Exercise = {
  id: 'teb-8',
  level: 2,
  topicId: T,
  subtopicIds: EQG,
  intro: String.raw`נתונה המשוואה $5\sin(x+20^\circ)=3$, כאשר $x$ במעלות. בשרטוט: הגרף של $y=5\sin(x+20^\circ)$ והישר $y=3$ בתחום $0^\circ\le x\le 360^\circ$.`,
  diagram: { kind: 'plot', xRange: [0, 380], yRange: [-6.5, 6.5], functions: [{ expr: '5*sin((x+20)*pi/180)', domain: [0, 360] }, { expr: '3', label: 'y=3', dashed: true, domain: [0, 360] }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 380], yRange: [-6.5, 6.5], functions: [{ expr: '5*sin((x+20)*pi/180)', domain: [0, 360] }, { expr: '3', dashed: true, domain: [0, 360] }], points: [{ x: 16.87, y: 3, label: '16.87°' }, { x: 123.13, y: 3, label: '123.13°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את הפתרון החיובי הקטן ביותר של המשוואה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`בודדו תחילה את הסינוס: $\sin(x+20^\circ)=\dfrac35$.`, String.raw`במחשבון (במצב מעלות): $\sin^{-1}(0.6)\approx 36.87^\circ$. זו הזווית $x+20^\circ$.`],
      check: { kind: 'numeric', answer: 16.8698976458, tol: 0.01, verify: 'asin(3/5)*180/pi-20' },
      short: String.raw`$\sin(x+20^\circ)=0.6$, $x+20^\circ=36.87^\circ$, ולכן $x\approx 16.87^\circ$.`,
      full: [String.raw`מחלקים ב-5: $\sin(x+20^\circ)=0.6$.`, String.raw`$\sin^{-1}(0.6)\approx 36.87^\circ$, ולכן $x+20^\circ=36.87^\circ+360^\circ k$ או $x+20^\circ=180^\circ-36.87^\circ+360^\circ k=143.13^\circ+360^\circ k$.`, String.raw`$x=16.87^\circ+360^\circ k$ או $x=123.13^\circ+360^\circ k$.`, String.raw`הפתרון החיובי הקטן ביותר: $x\approx 16.87^\circ$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הפתרון הנוסף של המשוואה בתחום $0^\circ\le x\le 360^\circ$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`המחשבון נותן רק זווית אחת. מהי הזווית השנייה בין $0^\circ$ ל-$180^\circ$ שיש לה אותו סינוס?`, String.raw`$x+20^\circ=180^\circ-36.87^\circ$.`],
      check: { kind: 'numeric', answer: 123.1301023542, tol: 0.01, verify: '180-asin(3/5)*180/pi-20' },
      short: String.raw`$x+20^\circ=180^\circ-36.87^\circ=143.13^\circ$, ולכן $x\approx 123.13^\circ$.`,
      full: [String.raw`$\sin\alpha=\sin(180^\circ-\alpha)$, ולכן גם $x+20^\circ=180^\circ-36.87^\circ=143.13^\circ$ פותר את המשוואה.`, String.raw`$x=143.13^\circ-20^\circ=123.13^\circ$.`, String.raw`הוספת $360^\circ$ לכל אחד מהפתרונות מוציאה מהתחום, ולכן בתחום יש בדיוק שני פתרונות: $16.87^\circ$ ו-$123.13^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור אילו ערכים של הפרמטר $c$ יש פתרון למשוואה $5\sin(x+20^\circ)=c$?`,
      hints: [String.raw`אילו ערכים יכול לקבל $\sin(x+20^\circ)$?`, String.raw`הביטו בשרטוט: בין אילו ערכי $y$ נמצא הגרף של $y=5\sin(x+20^\circ)$?`],
      check: { kind: 'choice', options: [String.raw`$-1\le c\le 1$`, String.raw`$-5\le c\le 5$`, String.raw`$0\le c\le 5$`, String.raw`לכל $c$`], correct: 1 },
      short: String.raw`$-1\le\sin(x+20^\circ)\le 1$, ולכן $-5\le 5\sin(x+20^\circ)\le 5$: יש פתרון רק כאשר $-5\le c\le 5$.`,
      full: [String.raw`המשוואה שקולה ל-$\sin(x+20^\circ)=\dfrac{c}{5}$.`, String.raw`הסינוס מקבל את כל הערכים בין $-1$ ל-$1$, ורק אותם.`, String.raw`לכן יש פתרון אם ורק אם $-1\le\dfrac{c}{5}\le 1$, כלומר $-5\le c\le 5$.`, String.raw`לדוגמה, עבור $c=6$ מקבלים $\sin(x+20^\circ)=1.2$, ואין פתרון: הישר $y=6$ עובר מעל הגרף.`],
    },
  ],
};

const e9: Exercise = {
  id: 'teb-9',
  level: 3,
  topicId: T,
  subtopicIds: EQG,
  intro: String.raw`נתונה הפונקציה $f(x)=2\sin\left(2x-\dfrac{\pi}{3}\right)+1$ בתחום $0\le x\le\pi$ ($x$ ברדיאנים). הישר $y=2$ חותך את גרף הפונקציה בנקודות $A$ ו-$B$ (ראו שרטוט).`,
  diagram: { kind: 'plot', xRange: [0, 3.4], yRange: [-1.6, 3.6], functions: [{ expr: '2*sin(2*x-pi/3)+1', label: 'f', domain: [0, 3.1416] }, { expr: '2', label: 'y=2', dashed: true, domain: [0, 3.1416] }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 3.4], yRange: [-1.6, 3.6], functions: [{ expr: '2*sin(2*x-pi/3)+1', label: 'f', domain: [0, 3.1416] }, { expr: '2', dashed: true, domain: [0, 3.1416] }], points: [{ x: 0.7854, y: 2, label: 'A(π/4, 2)' }, { x: 1.8326, y: 2, label: 'B(7π/12, 2)' }, { x: 0.2618, y: 0, label: 'π/12' }, { x: 2.3562, y: 0, label: '3π/4' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת החיתוך של גרף הפונקציה עם ציר $y$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הציבו $x=0$.`, String.raw`$\sin\left(-\dfrac{\pi}{3}\right)=-\sin\dfrac{\pi}{3}=-\dfrac{\sqrt3}{2}$.`],
      check: { kind: 'numeric', answer: -0.732050808, tol: 0.01, verify: '2*sin(2*0-pi/3)+1' },
      short: String.raw`$f(0)=2\sin\left(-\dfrac{\pi}{3}\right)+1=1-\sqrt3\approx -0.73$.`,
      full: [String.raw`$f(0)=2\sin\left(-\dfrac{\pi}{3}\right)+1$.`, String.raw`הסינוס אי-זוגי: $\sin\left(-\dfrac{\pi}{3}\right)=-\dfrac{\sqrt3}{2}$.`, String.raw`$f(0)=2\cdot\left(-\dfrac{\sqrt3}{2}\right)+1=1-\sqrt3\approx -0.73$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`גרף הפונקציה חותך את ציר $x$ בשתי נקודות בתחום. מצאו את שיעור ה-$x$ של הנקודה הימנית (אפשר להקליד ביטוי עם pi).`,
      hints: [String.raw`פתרו $f(x)=0$: בודדו את הסינוס.`, String.raw`$\sin\left(2x-\dfrac{\pi}{3}\right)=-\dfrac12$. זוויות שהסינוס שלהן $-\dfrac12$: $-\dfrac{\pi}{6}$ ו-$\dfrac{7\pi}{6}$ (ועוד $2\pi k$).`, String.raw`קבלו שתי משפחות עבור $x$ ובחרו את הפתרונות שבתחום $0\le x\le\pi$.`],
      check: { kind: 'numeric', answer: 2.35619449, verify: '(pi-asin(-1/2)+pi/3)/2' },
      short: String.raw`$\sin\left(2x-\dfrac{\pi}{3}\right)=-\dfrac12$ נותן $x=\dfrac{\pi}{12}+\pi k$ או $x=\dfrac{3\pi}{4}+\pi k$. הנקודה הימנית: $x=\dfrac{3\pi}{4}$.`,
      full: [String.raw`$2\sin\left(2x-\dfrac{\pi}{3}\right)+1=0$, ולכן $\sin\left(2x-\dfrac{\pi}{3}\right)=-\dfrac12=\sin\left(-\dfrac{\pi}{6}\right)$.`, String.raw`משפחה ראשונה: $2x-\dfrac{\pi}{3}=-\dfrac{\pi}{6}+2\pi k$, כלומר $2x=\dfrac{\pi}{6}+2\pi k$ ו-$x=\dfrac{\pi}{12}+\pi k$.`, String.raw`משפחה שנייה: $2x-\dfrac{\pi}{3}=\pi+\dfrac{\pi}{6}+2\pi k=\dfrac{7\pi}{6}+2\pi k$, כלומר $2x=\dfrac{3\pi}{2}+2\pi k$ ו-$x=\dfrac{3\pi}{4}+\pi k$.`, String.raw`בתחום $0\le x\le\pi$: $x=\dfrac{\pi}{12}$ ו-$x=\dfrac{3\pi}{4}$.`, String.raw`הנקודה הימנית: $x=\dfrac{3\pi}{4}\approx 2.36$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הקטע $AB$ (אפשר להקליד ביטוי עם pi).`,
      hints: [String.raw`פתרו $f(x)=2$ כדי למצוא את שיעורי ה-$x$ של $A$ ושל $B$.`, String.raw`$\sin\left(2x-\dfrac{\pi}{3}\right)=\dfrac12$, ולכן $2x-\dfrac{\pi}{3}=\dfrac{\pi}{6}+2\pi k$ או $\dfrac{5\pi}{6}+2\pi k$.`, String.raw`הקטע $AB$ מקביל לציר $x$, ולכן אורכו הוא הפרש שיעורי ה-$x$.`],
      check: { kind: 'numeric', answer: 1.047197551, verify: '(pi-asin(1/2)+pi/3)/2-(asin(1/2)+pi/3)/2' },
      short: String.raw`$f(x)=2$ כאשר $x=\dfrac{\pi}{4}$ או $x=\dfrac{7\pi}{12}$, ולכן $AB=\dfrac{7\pi}{12}-\dfrac{\pi}{4}=\dfrac{\pi}{3}\approx 1.05$.`,
      full: [String.raw`$2\sin\left(2x-\dfrac{\pi}{3}\right)+1=2$, ולכן $\sin\left(2x-\dfrac{\pi}{3}\right)=\dfrac12=\sin\dfrac{\pi}{6}$.`, String.raw`משפחה ראשונה: $2x-\dfrac{\pi}{3}=\dfrac{\pi}{6}+2\pi k$, כלומר $x=\dfrac{\pi}{4}+\pi k$.`, String.raw`משפחה שנייה: $2x-\dfrac{\pi}{3}=\dfrac{5\pi}{6}+2\pi k$, כלומר $2x=\dfrac{7\pi}{6}+2\pi k$ ו-$x=\dfrac{7\pi}{12}+\pi k$.`, String.raw`בתחום: $A\left(\dfrac{\pi}{4},2\right)$ ו-$B\left(\dfrac{7\pi}{12},2\right)$.`, String.raw`$AB=\dfrac{7\pi}{12}-\dfrac{3\pi}{12}=\dfrac{4\pi}{12}=\dfrac{\pi}{3}\approx 1.05$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`באיזה תחום הפונקציה חיובית (בתוך $0\le x\le\pi$)?`,
      hints: [String.raw`היעזרו בנקודות החיתוך עם ציר $x$ מסעיף ב ובסימן של $f(0)$ מסעיף א.`, String.raw`הפונקציה רציפה, ולכן היא מחליפה סימן רק בנקודות האפס שלה.`],
      check: { kind: 'choice', options: [String.raw`$0\le x<\dfrac{\pi}{12}$ או $\dfrac{3\pi}{4}<x\le\pi$`, String.raw`$\dfrac{\pi}{4}<x<\dfrac{7\pi}{12}$`, String.raw`$\dfrac{\pi}{12}<x<\dfrac{3\pi}{4}$`, String.raw`$\dfrac{\pi}{6}<x<\dfrac{2\pi}{3}$`], correct: 2 },
      short: String.raw`$f(0)<0$ והאפסים הם $\dfrac{\pi}{12}$ ו-$\dfrac{3\pi}{4}$, ולכן $f(x)>0$ כאשר $\dfrac{\pi}{12}<x<\dfrac{3\pi}{4}$.`,
      full: [String.raw`נקודות האפס בתחום: $x=\dfrac{\pi}{12}$ ו-$x=\dfrac{3\pi}{4}$. הן מחלקות את התחום לשלושה קטעים.`, String.raw`בקטע הראשון: $f(0)=1-\sqrt3<0$, ולכן הפונקציה שלילית עבור $0\le x<\dfrac{\pi}{12}$.`, String.raw`בקטע האמצעי: למשל $f\left(\dfrac{\pi}{4}\right)=2>0$ (הנקודה $A$), ולכן הפונקציה חיובית עבור $\dfrac{\pi}{12}<x<\dfrac{3\pi}{4}$.`, String.raw`בקטע האחרון: $f(\pi)=2\sin\left(2\pi-\dfrac{\pi}{3}\right)+1=1-\sqrt3<0$, ולכן הפונקציה שלילית.`, String.raw`תשובה: $\dfrac{\pi}{12}<x<\dfrac{3\pi}{4}$.`],
    },
  ],
};

const e10: Exercise = {
  id: 'teb-10',
  level: 3,
  topicId: T,
  subtopicIds: EQG,
  intro: String.raw`עומק המים בכניסה לנמל (במטרים) משתנה במהלך היממה לפי $h(t)=6+2\cos\left(\dfrac{\pi t}{6}-\dfrac{\pi}{3}\right)$, כאשר $t$ הוא הזמן בשעות שעברו מחצות, $0\le t\le 24$ (הזווית ברדיאנים). בשרטוט: גרף העומק כפונקציה של הזמן.`,
  diagram: { kind: 'plot', xRange: [0, 25], yRange: [0, 9.5], functions: [{ expr: '6+2*cos(pi*x/6-pi/3)', label: 'h', domain: [0, 24] }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 25], yRange: [0, 9.5], functions: [{ expr: '6+2*cos(pi*x/6-pi/3)', label: 'h', domain: [0, 24] }, { expr: '5', label: 'y=5', dashed: true, domain: [0, 24] }], shade: [{ between: ['5', '6+2*cos(pi*x/6-pi/3)'], from: 6, to: 10 }, { between: ['5', '6+2*cos(pi*x/6-pi/3)'], from: 18, to: 22 }], points: [{ x: 6, y: 5, label: '6' }, { x: 10, y: 5, label: '10' }, { x: 18, y: 5, label: '18' }, { x: 22, y: 5, label: '22' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו עומק המים בחצות ($t=0$), במטרים?`,
      hints: [String.raw`הציבו $t=0$.`, String.raw`הקוסינוס זוגי: $\cos\left(-\dfrac{\pi}{3}\right)=\cos\dfrac{\pi}{3}=\dfrac12$.`],
      check: { kind: 'numeric', answer: 7, verify: '6+2*cos(pi*0/6-pi/3)' },
      short: String.raw`$h(0)=6+2\cos\left(-\dfrac{\pi}{3}\right)=6+2\cdot\dfrac12=7$ מטרים.`,
      full: [String.raw`$h(0)=6+2\cos\left(-\dfrac{\pi}{3}\right)$.`, String.raw`$\cos\left(-\dfrac{\pi}{3}\right)=\cos\dfrac{\pi}{3}=\dfrac12$.`, String.raw`$h(0)=6+1=7$ מטרים.`],
    },
    {
      label: 'ב',
      prompt: String.raw`כמה שעות אחרי חצות העומק מגיע לראשונה לערכו המקסימלי?`,
      hints: [String.raw`העומק מקסימלי כאשר הקוסינוס שווה ל-1.`, String.raw`$\cos\alpha=1$ כאשר $\alpha=2\pi k$. פתרו $\dfrac{\pi t}{6}-\dfrac{\pi}{3}=2\pi k$.`],
      check: { kind: 'numeric', answer: 2, verify: '(acos(1)+pi/3)/(pi/6)' },
      short: String.raw`$\dfrac{\pi t}{6}-\dfrac{\pi}{3}=2\pi k$ נותן $t=2+12k$; לראשונה ב-$t=2$ (עומק 8 מטרים).`,
      full: [String.raw`הערך הגדול ביותר של הקוסינוס הוא 1, ואז $h=6+2=8$ מטרים.`, String.raw`$\cos\left(\dfrac{\pi t}{6}-\dfrac{\pi}{3}\right)=1$, ולכן $\dfrac{\pi t}{6}-\dfrac{\pi}{3}=2\pi k$.`, String.raw`$\dfrac{\pi t}{6}=\dfrac{\pi}{3}+2\pi k$; כופלים ב-$\dfrac{6}{\pi}$: $t=2+12k$.`, String.raw`בתחום $0\le t\le 24$: $t=2$ ו-$t=14$. לראשונה: $t=2$, כלומר בשעה 02:00.`],
    },
    {
      label: 'ג',
      prompt: String.raw`כמה שעות אחרי חצות עומק המים הוא לראשונה בדיוק 5 מטרים?`,
      hints: [String.raw`פתרו $h(t)=5$: בודדו את הקוסינוס.`, String.raw`$\cos\left(\dfrac{\pi t}{6}-\dfrac{\pi}{3}\right)=-\dfrac12$, ולכן $\dfrac{\pi t}{6}-\dfrac{\pi}{3}=\pm\dfrac{2\pi}{3}+2\pi k$.`, String.raw`כפלו ב-$\dfrac{6}{\pi}$ כדי לבודד את $t$, ורשמו את כל הפתרונות שבין 0 ל-24.`],
      check: { kind: 'numeric', answer: 6, verify: '(acos((5-6)/2)+pi/3)/(pi/6)' },
      short: String.raw`$\cos(\dots)=-\dfrac12$ נותן $t=6+12k$ או $t=-2+12k$; בתחום: $6, 10, 18, 22$. לראשונה ב-$t=6$.`,
      full: [String.raw`$6+2\cos\left(\dfrac{\pi t}{6}-\dfrac{\pi}{3}\right)=5$, ולכן $\cos\left(\dfrac{\pi t}{6}-\dfrac{\pi}{3}\right)=-\dfrac12=\cos\dfrac{2\pi}{3}$.`, String.raw`משפחה ראשונה: $\dfrac{\pi t}{6}-\dfrac{\pi}{3}=\dfrac{2\pi}{3}+2\pi k$, כלומר $\dfrac{\pi t}{6}=\pi+2\pi k$ ו-$t=6+12k$.`, String.raw`משפחה שנייה: $\dfrac{\pi t}{6}-\dfrac{\pi}{3}=-\dfrac{2\pi}{3}+2\pi k$, כלומר $\dfrac{\pi t}{6}=-\dfrac{\pi}{3}+2\pi k$ ו-$t=-2+12k$.`, String.raw`בתחום $0\le t\le 24$: $t=6,\ 18$ מהמשפחה הראשונה ו-$t=10,\ 22$ מהשנייה.`, String.raw`לראשונה: $t=6$, כלומר בשעה 06:00.`],
    },
    {
      label: 'ד',
      prompt: String.raw`אונייה יכולה להיכנס לנמל רק כאשר עומק המים הוא 5 מטרים לפחות. כמה שעות בסך הכול במהלך היממה ($0\le t\le 24$) האונייה אינה יכולה להיכנס לנמל?`,
      hints: [String.raw`בסעיף ג מצאתם את כל הזמנים שבהם העומק בדיוק 5 מטרים. בין אילו מהם העומק קטן מ-5?`, String.raw`בדקו נקודה בתוך כל קטע, למשל $t=8$: $h(8)=6+2\cos\pi=4$.`],
      check: { kind: 'numeric', answer: 8, verify: '(24/(2*pi/(pi/6)))*((2*pi-acos((5-6)/2)+pi/3)/(pi/6)-(acos((5-6)/2)+pi/3)/(pi/6))' },
      short: String.raw`העומק קטן מ-5 כאשר $6<t<10$ וכאשר $18<t<22$: $4+4=8$ שעות.`,
      full: [String.raw`העומק שווה ל-5 מטרים בזמנים $t=6,\ 10,\ 18,\ 22$.`, String.raw`בין $t=6$ ל-$t=10$: $h(8)=6+2\cos\left(\dfrac{8\pi}{6}-\dfrac{\pi}{3}\right)=6+2\cos\pi=4<5$, ולכן בכל הקטע העומק קטן מ-5.`, String.raw`בין $t=10$ ל-$t=18$: $h(14)=6+2\cos(2\pi)=8>5$, ולכן העומק מספיק. כך גם לפני $t=6$ (למשל $h(2)=8$) ואחרי $t=22$ ($h(24)=h(0)=7$, כי המחזור הוא 12 שעות).`, String.raw`בין $t=18$ ל-$t=22$: $h(20)=h(8)=4<5$.`, String.raw`האונייה אינה יכולה להיכנס במשך $(10-6)+(22-18)=8$ שעות.`],
    },
  ],
};

const e11: Exercise = {
  id: 'teb-11',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-equations', 'trig-triangle-solutions'],
  intro: String.raw`במשולש שווה-שוקיים $ABC$ נתון $AB=AC=10$, וזווית הראש היא $\angle BAC=2\alpha$. שטח המשולש הוא 25. (השרטוט להמחשה בלבד, ואינו בקנה מידה.)`,
  diagram: { kind: 'geo', points: { A: [0, 6.43], B: [-7.66, 0], C: [7.66, 0] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '10' }, { from: 'A', to: 'C', label: '10' }], angles: [{ at: 'A', from: 'B', to: 'C', label: '2α' }] },
  solutionDiagram: { kind: 'geo', points: { A: [0, 2.588], B: [-9.659, 0], C: [9.659, 0], D: [0, 0] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '10' }, { from: 'A', to: 'C', label: '10' }, { from: 'A', to: 'D', dashed: true }], angles: [{ at: 'A', from: 'B', to: 'D', label: '75°' }, { at: 'D', from: 'A', to: 'C', right: true }], labels: [{ at: [0, 0], text: 'BC ≈ 19.32', dy: 16 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הראו ש-$\sin 2\alpha=\dfrac12$.`,
      hints: [String.raw`שטח משולש לפי שתי צלעות והזווית שביניהן: $S=\dfrac12\cdot b\cdot c\cdot\sin\gamma$.`],
      check: { kind: 'self' },
      short: String.raw`$S=\dfrac12\cdot 10\cdot 10\cdot\sin 2\alpha=50\sin 2\alpha=25$, ולכן $\sin 2\alpha=\dfrac12$.`,
      full: [String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin\angle BAC=\dfrac12\cdot 10\cdot 10\cdot\sin 2\alpha=50\sin 2\alpha$.`, String.raw`נתון $S=25$, ולכן $50\sin 2\alpha=25$.`, String.raw`מחלקים ב-50: $\sin 2\alpha=\dfrac12$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`למשוואה מסעיף א יש שני פתרונות שמתאימים לזווית במשולש. מצאו את הערך הקטן מבין שני הערכים האפשריים של $\alpha$ (במעלות).`,
      hints: [String.raw`$2\alpha$ היא זווית במשולש, ולכן $0^\circ<2\alpha<180^\circ$.`, String.raw`$2\alpha=30^\circ$ או $2\alpha=180^\circ-30^\circ$.`],
      check: { kind: 'numeric', answer: 15, verify: 'asin(2*25/(10*10))*180/pi/2' },
      short: String.raw`$2\alpha=30^\circ$ או $2\alpha=150^\circ$, כלומר $\alpha=15^\circ$ או $\alpha=75^\circ$. הקטן: $15^\circ$.`,
      full: [String.raw`$\sin 2\alpha=\sin 30^\circ$, ולכן $2\alpha=30^\circ+360^\circ k$ או $2\alpha=150^\circ+360^\circ k$.`, String.raw`זווית במשולש מקיימת $0^\circ<2\alpha<180^\circ$, ולכן מתאים רק $k=0$: $2\alpha=30^\circ$ או $2\alpha=150^\circ$.`, String.raw`$\alpha=15^\circ$ או $\alpha=75^\circ$. הערך הקטן: $\alpha=15^\circ$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון בנוסף שהבסיס $BC$ ארוך מהשוק $AB$. מצאו את $\alpha$ (במעלות).`,
      hints: [String.raw`במשולש, מול הצלע הגדולה יותר נמצאת הזווית הגדולה יותר.`, String.raw`חשבו את זוויות הבסיס בכל אחד משני המקרים והשוו אותן לזווית הראש.`],
      check: { kind: 'numeric', answer: 75, verify: '(180-asin(2*25/(10*10))*180/pi)/2' },
      short: String.raw`$BC>AB$ רק אם זווית הראש גדולה מזווית הבסיס; זה מתקיים עבור $2\alpha=150^\circ$, כלומר $\alpha=75^\circ$.`,
      full: [String.raw`$BC$ נמצאת מול זווית הראש $2\alpha$, והשוק $AB$ נמצאת מול זווית הבסיס $\angle C=\dfrac{180^\circ-2\alpha}{2}=90^\circ-\alpha$.`, String.raw`אם $2\alpha=30^\circ$: זוויות הבסיס הן $75^\circ>30^\circ$, ולכן $BC<AB$. לא מתאים.`, String.raw`אם $2\alpha=150^\circ$: זוויות הבסיס הן $15^\circ<150^\circ$, ולכן $BC>AB$. מתאים.`, String.raw`לכן $2\alpha=150^\circ$ ו-$\alpha=75^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את אורך הבסיס $BC$ (עבור $\alpha$ שמצאתם בסעיף ג). דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`הגובה לבסיס במשולש שווה-שוקיים הוא גם חוצה זווית הראש וגם תיכון.`, String.raw`במשולש ישר-הזווית שנוצר: $\sin\alpha=\dfrac{BC/2}{AB}$.`],
      check: { kind: 'numeric', answer: 19.3185165258, tol: 0.01, verify: '2*10*sin((180-asin(2*25/(10*10))*180/pi)/2*pi/180)' },
      short: String.raw`$BC=2\cdot 10\cdot\sin 75^\circ\approx 19.32$.`,
      full: [String.raw`מורידים גובה $AD$ לבסיס. במשולש שווה-שוקיים הוא חוצה את זווית הראש ואת הבסיס: $\angle BAD=\alpha=75^\circ$, $BD=\dfrac{BC}{2}$.`, String.raw`במשולש ישר-הזווית $ABD$: $\sin 75^\circ=\dfrac{BD}{AB}=\dfrac{BD}{10}$, ולכן $BD=10\sin 75^\circ\approx 9.659$.`, String.raw`$BC=2\cdot BD=20\sin 75^\circ\approx 19.32$.`, String.raw`בדיקה: הגובה $AD=10\cos 75^\circ\approx 2.588$, והשטח $\dfrac12\cdot 19.32\cdot 2.588\approx 25$.`],
    },
  ],
};

const e12: Exercise = {
  id: 'teb-12',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-equations', 'trig-unit-circle'],
  intro: String.raw`נקודה $P$ נעה על מעגל היחידה נגד כיוון השעון. $t$ שניות אחרי תחילת התנועה, הזווית בין הקרן $OP$ לכיוון החיובי של ציר $x$ היא $\theta=30t+15$ מעלות, כאשר $0\le t\le 12$ (הקפה שלמה אחת). בשרטוט: מקום הנקודה ברגע $t=0$.`,
  diagram: { kind: 'unitCircle', angles: [{ deg: 15, label: '15°' }] },
  solutionDiagram: { kind: 'unitCircle', angles: [{ deg: 30, label: 't=0.5', showSin: true }, { deg: 150, label: 't=4.5', showSin: true }, { deg: 210, label: 't=6.5', showCos: true }, { deg: 225, label: 't=7' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כעבור כמה שניות שיעור ה-$y$ של $P$ שווה לראשונה ל-$\dfrac12$?`,
      hints: [String.raw`שיעור ה-$y$ של נקודה על מעגל היחידה הוא $\sin\theta$.`, String.raw`פתרו $\sin(30t+15)^\circ=\dfrac12$: $30t+15=30+360k$ או $30t+15=150+360k$.`],
      check: { kind: 'numeric', answer: 0.5, verify: '(asin(1/2)*180/pi-15)/30' },
      short: String.raw`$\sin(30t+15)^\circ=\dfrac12$ נותן $30t+15=30$ או $150$, כלומר $t=0.5$ או $t=4.5$. לראשונה: $t=0.5$.`,
      full: [String.raw`$y_P=\sin\theta$, ולכן פותרים $\sin(30t+15)^\circ=\dfrac12=\sin 30^\circ$.`, String.raw`משפחה ראשונה: $30t+15=30+360k$, כלומר $t=0.5+12k$.`, String.raw`משפחה שנייה: $30t+15=150+360k$, כלומר $t=4.5+12k$.`, String.raw`בתחום $0\le t\le 12$: $t=0.5$ ו-$t=4.5$. לראשונה: כעבור $0.5$ שניות.`],
    },
    {
      label: 'ב',
      prompt: String.raw`באיזה רגע $t$ שיעור ה-$x$ של $P$ שווה ל-$-\dfrac{\sqrt3}{2}$ והנקודה נמצאת מתחת לציר $x$?`,
      hints: [String.raw`שיעור ה-$x$ הוא $\cos\theta$. $\cos 150^\circ=-\dfrac{\sqrt3}{2}$.`, String.raw`$30t+15=\pm 150+360k$. מצאו את שני הרגעים שבתחום.`, String.raw`בדקו באיזה רביע נמצאת הנקודה בכל אחד מהרגעים: מתחת לציר $x$ הסינוס שלילי.`],
      check: { kind: 'numeric', answer: 6.5, verify: '(360-acos(-sqrt(3)/2)*180/pi-15)/30' },
      short: String.raw`$\cos\theta=-\dfrac{\sqrt3}{2}$ כאשר $\theta=150^\circ$ ($t=4.5$) או $\theta=210^\circ$ ($t=6.5$). מתחת לציר $x$: $\theta=210^\circ$, $t=6.5$.`,
      full: [String.raw`$x_P=\cos\theta$, ולכן פותרים $\cos(30t+15)^\circ=-\dfrac{\sqrt3}{2}=\cos 150^\circ$.`, String.raw`$30t+15=150+360k$, כלומר $t=4.5+12k$; או $30t+15=-150+360k$, כלומר $t=-5.5+12k$.`, String.raw`בתחום $0\le t\le 12$: $t=4.5$ (אז $\theta=150^\circ$) ו-$t=6.5$ (אז $\theta=210^\circ$).`, String.raw`$\theta=150^\circ$ ברביע השני, מעל ציר $x$; $\theta=210^\circ$ ברביע השלישי, מתחת לציר $x$.`, String.raw`תשובה: $t=6.5$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`שיפוע הישר $OP$ שווה ל-1 בשני רגעים במהלך ההקפה. מצאו את המאוחר מביניהם.`,
      hints: [String.raw`שיפוע הישר $OP$ הוא $\tan\theta$.`, String.raw`$\tan(30t+15)^\circ=1$, ולכן $30t+15=45+180k$.`],
      check: { kind: 'numeric', answer: 7, verify: '(atan(1)*180/pi+180-15)/30' },
      short: String.raw`$\tan(30t+15)^\circ=1$ נותן $30t+15=45+180k$, כלומר $t=1+6k$: $t=1$ או $t=7$. המאוחר: $t=7$.`,
      full: [String.raw`שיפוע הישר שעובר בראשית ובנקודה $P(\cos\theta,\sin\theta)$ הוא $\dfrac{\sin\theta}{\cos\theta}=\tan\theta$.`, String.raw`$\tan(30t+15)^\circ=1=\tan 45^\circ$, ולכן $30t+15=45+180k$.`, String.raw`$30t=30+180k$, כלומר $t=1+6k$.`, String.raw`בתחום $0\le t\le 12$: $t=1$ ($\theta=45^\circ$) ו-$t=7$ ($\theta=225^\circ$). המאוחר: $t=7$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`במשך כמה שניות במהלך ההקפה שיעור ה-$y$ של $P$ גדול מ-$\dfrac12$?`,
      hints: [String.raw`היעזרו בשני הרגעים שבהם $y_P=\dfrac12$ (סעיף א).`, String.raw`בין $\theta=30^\circ$ ל-$\theta=150^\circ$ הנקודה נמצאת מעל הישר $y=\dfrac12$.`],
      check: { kind: 'numeric', answer: 4, verify: '(180-asin(1/2)*180/pi-15)/30-(asin(1/2)*180/pi-15)/30' },
      short: String.raw`$y_P>\dfrac12$ כאשר $30^\circ<\theta<150^\circ$, כלומר $0.5<t<4.5$: במשך 4 שניות.`,
      full: [String.raw`$y_P=\dfrac12$ ברגעים $t=0.5$ ($\theta=30^\circ$) ו-$t=4.5$ ($\theta=150^\circ$).`, String.raw`במהלך ההקפה $\theta$ עולה מ-$15^\circ$ עד $375^\circ$. $\sin\theta>\dfrac12$ כאשר $30^\circ<\theta<150^\circ$ (למשל $\sin 90^\circ=1$).`, String.raw`בסוף ההקפה $\theta$ נעה בין $360^\circ$ ל-$375^\circ$, ושם $\sin\theta\le\sin 15^\circ<\dfrac12$, ולכן אין קטע נוסף.`, String.raw`משך הזמן: $4.5-0.5=4$ שניות.`],
    },
  ],
};

export const trigEquationsBasic: ExerciseSet = {
  id: 'trig-equations-basic',
  questionnaire: '35581',
  title: 'משוואות טריגונומטריות בסיסיות',
  topicIds: ['trigonometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
