import type { Exercise, ExerciseSet } from './types';

/**
 * סט: זהויות טריגונומטריות (שאלון 35581).
 * tan=sin/cos, sin²+cos²=1, סכום והפרש זוויות, זווית כפולה; פישוט ביטויים והוכחת זהויות.
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 */

const T = 'trigonometry';
const ID = ['trig-identities'];

const e1: Exercise = {
  id: 'tid-1',
  level: 1,
  topicId: T,
  subtopicIds: ID,
  intro: String.raw`$x$ זווית חדה. על מעגל היחידה מסומנים $\sin x$ ו-$\cos x$ (ראו שרטוט).`,
  diagram: { kind: 'unitCircle', angles: [{ deg: 40, label: 'x', showSin: true, showCos: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`פשטו את הביטוי $\dfrac{\sin x}{\tan x}$.`,
      hints: [String.raw`כתבו את $\tan x$ באמצעות $\sin x$ ו-$\cos x$.`, String.raw`$\tan x=\dfrac{\sin x}{\cos x}$; חילוק בשבר הוא כפל בשבר ההופכי.`],
      check: { kind: 'choice', options: [String.raw`$\sin x$`, String.raw`$\cos x$`, String.raw`$\dfrac{1}{\cos x}$`, String.raw`$\dfrac{\sin^2 x}{\cos x}$`], correct: 1 },
      short: String.raw`$\dfrac{\sin x}{\tan x}=\sin x\cdot\dfrac{\cos x}{\sin x}=\cos x$.`,
      full: [String.raw`לפי הזהות $\tan x=\dfrac{\sin x}{\cos x}$.`, String.raw`$\dfrac{\sin x}{\tan x}=\sin x:\dfrac{\sin x}{\cos x}=\sin x\cdot\dfrac{\cos x}{\sin x}$.`, String.raw`$x$ חדה, ולכן $\sin x\ne 0$ ואפשר לצמצם: התוצאה היא $\cos x$.`],
    },
  ],
};

const e2: Exercise = {
  id: 'tid-2',
  level: 1,
  topicId: T,
  subtopicIds: ID,
  intro: String.raw`על מעגל היחידה מסומנות הזוויות $30^\circ$, $45^\circ$ ו-$75^\circ$ (ראו שרטוט). שימו לב: $75^\circ=45^\circ+30^\circ$.`,
  diagram: { kind: 'unitCircle', angles: [{ deg: 30, label: '30°' }, { deg: 45, label: '45°' }, { deg: 75, label: '75°', showSin: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הערך המדויק של $\sin 75^\circ$ בעזרת הזהות לסינוס של סכום זוויות.`,
      hints: [String.raw`$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$.`, String.raw`הציבו $\alpha=45^\circ$, $\beta=30^\circ$ והשתמשו בערכים של הזוויות המיוחדות.`],
      check: { kind: 'numeric', answer: 0.965925826, verify: 'sin(pi/4)*cos(pi/6)+cos(pi/4)*sin(pi/6)' },
      short: String.raw`$\sin 75^\circ=\sin45^\circ\cos30^\circ+\cos45^\circ\sin30^\circ=\dfrac{\sqrt6+\sqrt2}{4}\approx 0.966$.`,
      full: [String.raw`$\sin 75^\circ=\sin(45^\circ+30^\circ)=\sin45^\circ\cos30^\circ+\cos45^\circ\sin30^\circ$.`, String.raw`מציבים: $\dfrac{\sqrt2}{2}\cdot\dfrac{\sqrt3}{2}+\dfrac{\sqrt2}{2}\cdot\dfrac12=\dfrac{\sqrt6}{4}+\dfrac{\sqrt2}{4}$.`, String.raw`$\sin 75^\circ=\dfrac{\sqrt6+\sqrt2}{4}\approx 0.966$.`],
    },
  ],
};

const e3: Exercise = {
  id: 'tid-3',
  level: 1,
  topicId: T,
  subtopicIds: ID,
  intro: String.raw`על מעגל היחידה מסומנות הזוויות $22.5^\circ$ ו-$45^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'unitCircle', angles: [{ deg: 22.5, label: '22.5°', showSin: true, showCos: true }, { deg: 45, label: '45°' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו בלי מחשבון את הערך המדויק של $\cos^2 22.5^\circ-\sin^2 22.5^\circ$.`,
      hints: [String.raw`לאיזו זהות של זווית כפולה הביטוי מתאים?`, String.raw`$\cos 2\alpha=\cos^2\alpha-\sin^2\alpha$.`],
      check: { kind: 'numeric', answer: 0.707106781, verify: 'cos(22.5*pi/180)^2-sin(22.5*pi/180)^2' },
      short: String.raw`$\cos^2 22.5^\circ-\sin^2 22.5^\circ=\cos 45^\circ=\dfrac{\sqrt2}{2}\approx 0.707$.`,
      full: [String.raw`הזהות לקוסינוס של זווית כפולה: $\cos 2\alpha=\cos^2\alpha-\sin^2\alpha$.`, String.raw`כאן $\alpha=22.5^\circ$, ולכן הביטוי שווה ל-$\cos(2\cdot 22.5^\circ)=\cos 45^\circ$.`, String.raw`$\cos 45^\circ=\dfrac{\sqrt2}{2}\approx 0.707$.`],
    },
  ],
};

const e4: Exercise = {
  id: 'tid-4',
  level: 1,
  topicId: T,
  subtopicIds: ID,
  intro: String.raw`$x$ זווית כלשהי. נתון הביטוי $(\sin x+\cos x)^2-\sin 2x$.`,
  diagram: { kind: 'unitCircle', angles: [{ deg: 115, label: 'x', showSin: true, showCos: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`פשטו את הביטוי ומצאו את ערכו (הערך אינו תלוי ב-$x$).`,
      hints: [String.raw`פתחו סוגריים לפי נוסחת הכפל המקוצר $(a+b)^2=a^2+2ab+b^2$.`, String.raw`השתמשו ב-$\sin^2x+\cos^2x=1$ וב-$\sin 2x=2\sin x\cos x$.`],
      check: { kind: 'numeric', answer: 1, verify: '(sin(2)+cos(2))^2-sin(2*2)' },
      short: String.raw`$(\sin x+\cos x)^2=1+2\sin x\cos x=1+\sin 2x$, ולכן הביטוי שווה ל-$1$.`,
      full: [String.raw`$(\sin x+\cos x)^2=\sin^2x+2\sin x\cos x+\cos^2x$.`, String.raw`$\sin^2x+\cos^2x=1$ ו-$2\sin x\cos x=\sin 2x$, ולכן $(\sin x+\cos x)^2=1+\sin 2x$.`, String.raw`מחסרים $\sin 2x$: $1+\sin 2x-\sin 2x=1$.`],
    },
  ],
};

const e5: Exercise = {
  id: 'tid-5',
  level: 2,
  topicId: T,
  subtopicIds: ID,
  intro: String.raw`$\alpha$ ו-$\beta$ זוויות חדות. נתון: $\sin\alpha=\dfrac{5}{13}$, $\cos\beta=\dfrac35$ (ראו שרטוט).`,
  diagram: { kind: 'unitCircle', angles: [{ deg: 22.62, label: 'α', showSin: true }, { deg: 53.13, label: 'β', showCos: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\sin(\alpha+\beta)$.`,
      hints: [String.raw`מצאו קודם את $\cos\alpha$ ואת $\sin\beta$ בעזרת $\sin^2\theta+\cos^2\theta=1$.`, String.raw`$\cos\alpha=\dfrac{12}{13}$, $\sin\beta=\dfrac45$ (שתי הזוויות חדות, ולכן הערכים חיוביים).`, String.raw`$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$.`],
      check: { kind: 'numeric', answer: 0.969230769, verify: 'sin(asin(5/13)+acos(3/5))' },
      short: String.raw`$\cos\alpha=\dfrac{12}{13}$, $\sin\beta=\dfrac45$; $\sin(\alpha+\beta)=\dfrac{5}{13}\cdot\dfrac35+\dfrac{12}{13}\cdot\dfrac45=\dfrac{63}{65}\approx 0.969$.`,
      full: [String.raw`$\cos^2\alpha=1-\dfrac{25}{169}=\dfrac{144}{169}$, ו-$\alpha$ חדה, ולכן $\cos\alpha=\dfrac{12}{13}$.`, String.raw`$\sin^2\beta=1-\dfrac{9}{25}=\dfrac{16}{25}$, ו-$\beta$ חדה, ולכן $\sin\beta=\dfrac45$.`, String.raw`$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta=\dfrac{5}{13}\cdot\dfrac35+\dfrac{12}{13}\cdot\dfrac45$.`, String.raw`$=\dfrac{15}{65}+\dfrac{48}{65}=\dfrac{63}{65}\approx 0.969$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $\cos(\alpha-\beta)$.`,
      hints: [String.raw`$\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$ (שימו לב לסימן הפלוס).`],
      check: { kind: 'numeric', answer: 0.861538462, verify: 'cos(asin(5/13)-acos(3/5))' },
      short: String.raw`$\cos(\alpha-\beta)=\dfrac{12}{13}\cdot\dfrac35+\dfrac{5}{13}\cdot\dfrac45=\dfrac{56}{65}\approx 0.862$.`,
      full: [String.raw`$\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$.`, String.raw`$=\dfrac{12}{13}\cdot\dfrac35+\dfrac{5}{13}\cdot\dfrac45=\dfrac{36}{65}+\dfrac{20}{65}=\dfrac{56}{65}\approx 0.862$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`קבעו בלי למצוא את הזוויות: האם הזווית $\alpha+\beta$ חדה, ישרה או קהה?`,
      hints: [String.raw`הסימן של $\cos(\alpha+\beta)$ מבחין בין זווית חדה לזווית קהה.`, String.raw`$\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$.`],
      check: { kind: 'choice', options: ['חדה', 'ישרה', 'קהה'], correct: 0 },
      short: String.raw`$\cos(\alpha+\beta)=\dfrac{36}{65}-\dfrac{20}{65}=\dfrac{16}{65}>0$, ולכן $\alpha+\beta$ חדה.`,
      full: [String.raw`$\alpha+\beta$ היא סכום של שתי זוויות חדות, ולכן $0^\circ<\alpha+\beta<180^\circ$.`, String.raw`$\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta=\dfrac{36}{65}-\dfrac{20}{65}=\dfrac{16}{65}$.`, String.raw`הקוסינוס חיובי, ובתחום $0^\circ$ עד $180^\circ$ זה קורה רק לזווית חדה. לכן $\alpha+\beta$ חדה.`],
    },
  ],
};

const e6: Exercise = {
  id: 'tid-6',
  level: 2,
  topicId: T,
  subtopicIds: ['trig-identities', 'trig-unit-circle'],
  intro: String.raw`נתון $\cos\alpha=-\dfrac13$, כאשר $90^\circ<\alpha<180^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'unitCircle', angles: [{ deg: 109.47, label: 'α', showCos: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\cos 2\alpha$.`,
      hints: [String.raw`יש זהות לזווית כפולה שמשתמשת רק ב-$\cos\alpha$.`, String.raw`$\cos 2\alpha=2\cos^2\alpha-1$.`],
      check: { kind: 'numeric', answer: -0.777777778, verify: 'cos(2*acos(-1/3))' },
      short: String.raw`$\cos 2\alpha=2\cos^2\alpha-1=2\cdot\dfrac19-1=-\dfrac79\approx -0.778$.`,
      full: [String.raw`$\cos 2\alpha=\cos^2\alpha-\sin^2\alpha=\cos^2\alpha-(1-\cos^2\alpha)=2\cos^2\alpha-1$.`, String.raw`$\cos 2\alpha=2\cdot\left(-\dfrac13\right)^2-1=\dfrac29-1=-\dfrac79\approx -0.778$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $\sin 2\alpha$.`,
      hints: [String.raw`מצאו קודם את $\sin\alpha$. מה הסימן שלו ברביע השני?`, String.raw`$\sin\alpha=\sqrt{1-\cos^2\alpha}$ (חיובי ברביע השני), ואז $\sin 2\alpha=2\sin\alpha\cos\alpha$.`],
      check: { kind: 'numeric', answer: -0.628539361, verify: 'sin(2*acos(-1/3))' },
      short: String.raw`$\sin\alpha=\dfrac{2\sqrt2}{3}$; $\sin 2\alpha=2\cdot\dfrac{2\sqrt2}{3}\cdot\left(-\dfrac13\right)=-\dfrac{4\sqrt2}{9}\approx -0.629$.`,
      full: [String.raw`$\sin^2\alpha=1-\cos^2\alpha=1-\dfrac19=\dfrac89$.`, String.raw`$\alpha$ ברביע השני, ולכן $\sin\alpha>0$: $\sin\alpha=\sqrt{\dfrac89}=\dfrac{2\sqrt2}{3}$.`, String.raw`$\sin 2\alpha=2\sin\alpha\cos\alpha=2\cdot\dfrac{2\sqrt2}{3}\cdot\left(-\dfrac13\right)=-\dfrac{4\sqrt2}{9}\approx -0.629$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`באיזה רביע של מעגל היחידה נמצאת הנקודה המתאימה לזווית $2\alpha$?`,
      hints: [String.raw`בדקו את הסימנים של $\sin 2\alpha$ ושל $\cos 2\alpha$ שמצאתם.`, String.raw`באיזה רביע גם שיעור ה-$x$ וגם שיעור ה-$y$ שליליים?`],
      check: { kind: 'choice', options: ['הרביע הראשון', 'הרביע השני', 'הרביע השלישי', 'הרביע הרביעי'], correct: 2 },
      short: String.raw`$\sin 2\alpha<0$ וגם $\cos 2\alpha<0$, ולכן $2\alpha$ ברביע השלישי.`,
      full: [String.raw`שיעורי הנקודה המתאימה לזווית $2\alpha$ הם $(\cos 2\alpha,\ \sin 2\alpha)=\left(-\dfrac79,\ -\dfrac{4\sqrt2}{9}\right)$.`, String.raw`שני השיעורים שליליים, ולכן הנקודה ברביע השלישי.`, String.raw`בדיקה: $90^\circ<\alpha<180^\circ$ נותן $180^\circ<2\alpha<360^\circ$, והרביע השלישי אכן בתחום הזה.`],
    },
  ],
};

const e7: Exercise = {
  id: 'tid-7',
  level: 2,
  topicId: T,
  subtopicIds: ID,
  intro: String.raw`נתונה הזהות $\dfrac{1-\cos 2x}{\sin 2x}=\tan x$, לכל $x$ שעבורו $\sin 2x\ne 0$. בשרטוט מוצג גרף הפונקציה $y=\tan x$ בתחום $-\dfrac{\pi}{2}<x<\dfrac{\pi}{2}$.`,
  diagram: { kind: 'plot', xRange: [-1.7, 1.7], yRange: [-4, 4], functions: [{ expr: 'tan(x)', label: 'y=tan x', domain: [-1.4, 1.4] }], asymptotes: [{ x: -1.5708 }, { x: 1.5708 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו את הזהות.`,
      hints: [String.raw`החליפו את $\cos 2x$ בצורה שתבטל את ה-$1$ שבמונה.`, String.raw`$\cos 2x=1-2\sin^2x$ ו-$\sin 2x=2\sin x\cos x$.`],
      check: { kind: 'self' },
      short: String.raw`$\dfrac{1-(1-2\sin^2x)}{2\sin x\cos x}=\dfrac{2\sin^2x}{2\sin x\cos x}=\dfrac{\sin x}{\cos x}=\tan x$.`,
      full: [String.raw`במונה: $\cos 2x=1-2\sin^2x$, ולכן $1-\cos 2x=2\sin^2x$.`, String.raw`במכנה: $\sin 2x=2\sin x\cos x$.`, String.raw`$\dfrac{1-\cos 2x}{\sin 2x}=\dfrac{2\sin^2x}{2\sin x\cos x}$. מכיוון ש-$\sin 2x\ne 0$, גם $\sin x\ne 0$ ואפשר לצמצם ב-$2\sin x$.`, String.raw`מתקבל $\dfrac{\sin x}{\cos x}=\tan x$, כנדרש.`],
    },
    {
      label: 'ב',
      prompt: String.raw`היעזרו בזהות וחשבו את הערך המדויק של $\tan 15^\circ$.`,
      hints: [String.raw`הציבו $x=15^\circ$; אז $2x=30^\circ$.`, String.raw`$\cos 30^\circ=\dfrac{\sqrt3}{2}$, $\sin 30^\circ=\dfrac12$.`],
      check: { kind: 'numeric', answer: 0.267949192, verify: '(1-cos(pi/6))/sin(pi/6)' },
      short: String.raw`$\tan 15^\circ=\dfrac{1-\cos 30^\circ}{\sin 30^\circ}=\dfrac{1-\frac{\sqrt3}{2}}{\frac12}=2-\sqrt3\approx 0.268$.`,
      full: [String.raw`מציבים $x=15^\circ$ בזהות: $\tan 15^\circ=\dfrac{1-\cos 30^\circ}{\sin 30^\circ}$.`, String.raw`$=\dfrac{1-\frac{\sqrt3}{2}}{\frac12}=2\left(1-\dfrac{\sqrt3}{2}\right)=2-\sqrt3$.`, String.raw`$\tan 15^\circ=2-\sqrt3\approx 0.268$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`$x$ זווית חדה ונתון $\cos 2x=0.28$. חשבו את $\tan x$.`,
      hints: [String.raw`כדי להשתמש בזהות צריך גם את $\sin 2x$.`, String.raw`$x$ חדה, ולכן $0^\circ<2x<180^\circ$ ו-$\sin 2x>0$: $\sin 2x=\sqrt{1-\cos^2 2x}$.`],
      check: { kind: 'numeric', answer: 0.75, verify: '(1-0.28)/sqrt(1-0.28^2)' },
      short: String.raw`$\sin 2x=\sqrt{1-0.28^2}=0.96$; $\tan x=\dfrac{1-0.28}{0.96}=0.75$.`,
      full: [String.raw`$\sin^2 2x=1-\cos^2 2x=1-0.0784=0.9216$.`, String.raw`$x$ חדה, ולכן $0^\circ<2x<180^\circ$ ו-$\sin 2x>0$: $\sin 2x=0.96$.`, String.raw`לפי הזהות: $\tan x=\dfrac{1-\cos 2x}{\sin 2x}=\dfrac{0.72}{0.96}=0.75$.`],
    },
  ],
};

const e8: Exercise = {
  id: 'tid-8',
  level: 2,
  topicId: T,
  subtopicIds: ID,
  intro: String.raw`נתון $\sin x+\cos x=1.2$, כאשר $0^\circ<x<45^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'unitCircle', angles: [{ deg: 13.05, label: 'x', showSin: true, showCos: true }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $\sin 2x$.`,
      hints: [String.raw`העלו את שני אגפי הנתון בריבוע.`, String.raw`$(\sin x+\cos x)^2=\sin^2x+\cos^2x+2\sin x\cos x=1+\sin 2x$.`],
      check: { kind: 'numeric', answer: 0.44, verify: '1.2^2-1' },
      short: String.raw`$(\sin x+\cos x)^2=1+\sin 2x=1.44$, ולכן $\sin 2x=0.44$.`,
      full: [String.raw`מעלים בריבוע: $(\sin x+\cos x)^2=1.2^2=1.44$.`, String.raw`אגף שמאל: $\sin^2x+2\sin x\cos x+\cos^2x=1+\sin 2x$.`, String.raw`$1+\sin 2x=1.44$, ולכן $\sin 2x=0.44$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $(\cos x-\sin x)^2$.`,
      hints: [String.raw`פתחו סוגריים כמו בסעיף א; מה משתנה?`, String.raw`$(\cos x-\sin x)^2=1-\sin 2x$.`],
      check: { kind: 'numeric', answer: 0.56, verify: '2-1.2^2' },
      short: String.raw`$(\cos x-\sin x)^2=1-\sin 2x=1-0.44=0.56$.`,
      full: [String.raw`$(\cos x-\sin x)^2=\cos^2x-2\sin x\cos x+\sin^2x=1-\sin 2x$.`, String.raw`$=1-0.44=0.56$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $\cos 2x$. דייקו ל-3 ספרות אחרי הנקודה.`,
      hints: [String.raw`$\cos 2x=\cos^2x-\sin^2x$; פרקו לגורמים לפי הפרש ריבועים.`, String.raw`$\cos 2x=(\cos x-\sin x)(\cos x+\sin x)$. בתחום הנתון $\cos x>\sin x$, ולכן $\cos x-\sin x>0$.`],
      check: { kind: 'numeric', answer: 0.897997773, verify: '1.2*sqrt(2-1.2^2)' },
      short: String.raw`$\cos x-\sin x=\sqrt{0.56}$, ולכן $\cos 2x=1.2\cdot\sqrt{0.56}\approx 0.898$.`,
      full: [String.raw`$\cos 2x=\cos^2x-\sin^2x=(\cos x-\sin x)(\cos x+\sin x)$.`, String.raw`בתחום $0^\circ<x<45^\circ$ מתקיים $\cos x>\sin x$, ולכן $\cos x-\sin x=+\sqrt{0.56}\approx 0.748$.`, String.raw`$\cos 2x=\sqrt{0.56}\cdot 1.2\approx 0.898$.`, String.raw`בדיקה: $\sin^2 2x+\cos^2 2x=0.44^2+0.56\cdot 1.44=0.1936+0.8064=1$.`],
    },
  ],
};

const e9: Exercise = {
  id: 'tid-9',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-identities', 'trig-identities-angle', 'trig-triangle-solutions'],
  intro: String.raw`במשולש שווה-שוקיים $ABC$ נתון $AB=AC=10$. זווית הבסיס היא $\alpha$, ונתון $\sin\alpha=0.6$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { B: [0, 0], C: [16, 0], A: [8, 6] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '10' }, { from: 'A', to: 'C', label: '10' }], angles: [{ at: 'B', from: 'C', to: 'A', label: 'α' }, { at: 'C', from: 'A', to: 'B', label: 'α' }] },
  solutionDiagram: { kind: 'geo', points: { B: [0, 0], C: [16, 0], A: [8, 6], O: [8, -2.3333] }, polygons: [['A', 'B', 'C']], segments: [{ from: 'A', to: 'B', label: '10' }, { from: 'A', to: 'C', label: '10' }, { from: 'B', to: 'C', label: '16' }, { from: 'O', to: 'B', dashed: true, accent: true, label: 'R' }], circles: [{ center: 'O', radius: 8.3333, dashed: true }], angles: [{ at: 'B', from: 'C', to: 'A', label: 'α' }, { at: 'A', from: 'B', to: 'C', label: '180°−2α' }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו: $\sin\sphericalangle BAC=\sin 2\alpha$.`,
      hints: [String.raw`הביעו את זווית הראש באמצעות $\alpha$ לפי סכום הזוויות במשולש.`, String.raw`$\sin(180^\circ-\theta)=\sin\theta$.`],
      check: { kind: 'self' },
      short: String.raw`$\sphericalangle BAC=180^\circ-2\alpha$, ו-$\sin(180^\circ-2\alpha)=\sin 2\alpha$.`,
      full: [String.raw`במשולש שווה-שוקיים זוויות הבסיס שוות: $\sphericalangle B=\sphericalangle C=\alpha$.`, String.raw`סכום הזוויות במשולש $180^\circ$, ולכן $\sphericalangle BAC=180^\circ-2\alpha$.`, String.raw`זוויות משלימות ל-$180^\circ$: $\sin(180^\circ-2\alpha)=\sin 2\alpha$, כנדרש.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את שטח המשולש $ABC$.`,
      hints: [String.raw`$S=\dfrac12\cdot AB\cdot AC\cdot\sin\sphericalangle BAC$.`, String.raw`לפי סעיף א, $S=50\sin 2\alpha=50\cdot 2\sin\alpha\cos\alpha$. מצאו את $\cos\alpha$ ($\alpha$ חדה).`],
      check: { kind: 'numeric', answer: 48, verify: '0.5*10*10*sin(pi-2*asin(0.6))' },
      short: String.raw`$\cos\alpha=0.8$; $S=50\sin 2\alpha=50\cdot 2\cdot 0.6\cdot 0.8=48$.`,
      full: [String.raw`$S=\dfrac12\cdot 10\cdot 10\cdot\sin\sphericalangle BAC=50\sin 2\alpha$.`, String.raw`זווית בסיס במשולש שווה-שוקיים היא חדה, ולכן $\cos\alpha=\sqrt{1-0.6^2}=0.8$.`, String.raw`$\sin 2\alpha=2\sin\alpha\cos\alpha=2\cdot 0.6\cdot 0.8=0.96$.`, String.raw`$S=50\cdot 0.96=48$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את אורך הבסיס $BC$.`,
      hints: [String.raw`משפט הסינוסים: $\dfrac{BC}{\sin\sphericalangle BAC}=\dfrac{AC}{\sin\alpha}$.`, String.raw`$BC=\dfrac{10\sin 2\alpha}{\sin\alpha}=20\cos\alpha$.`],
      check: { kind: 'numeric', answer: 16, verify: '10*sin(pi-2*asin(0.6))/0.6' },
      short: String.raw`$BC=\dfrac{10\sin 2\alpha}{\sin\alpha}=20\cos\alpha=20\cdot 0.8=16$.`,
      full: [String.raw`לפי משפט הסינוסים: $\dfrac{BC}{\sin\sphericalangle BAC}=\dfrac{AC}{\sin\sphericalangle B}$, כלומר $\dfrac{BC}{\sin 2\alpha}=\dfrac{10}{\sin\alpha}$.`, String.raw`$BC=\dfrac{10\cdot 2\sin\alpha\cos\alpha}{\sin\alpha}=20\cos\alpha$.`, String.raw`$BC=20\cdot 0.8=16$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את רדיוס המעגל החוסם את המשולש $ABC$.`,
      hints: [String.raw`לפי משפט הסינוסים, היחס בין צלע לסינוס הזווית שמולה שווה ל-$2R$.`, String.raw`$\dfrac{AC}{\sin\alpha}=2R$.`],
      check: { kind: 'numeric', answer: 8.33333333333, verify: '(2*10*cos(asin(0.6)))/(2*sin(2*asin(0.6)))' },
      short: String.raw`$2R=\dfrac{AC}{\sin\alpha}=\dfrac{10}{0.6}$, ולכן $R=\dfrac{25}{3}\approx 8.33$.`,
      full: [String.raw`משפט הסינוסים: $\dfrac{AC}{\sin\sphericalangle B}=2R$.`, String.raw`$2R=\dfrac{10}{0.6}=\dfrac{50}{3}$, ולכן $R=\dfrac{25}{3}\approx 8.33$.`, String.raw`בדיקה בעזרת הבסיס: $\dfrac{BC}{\sin 2\alpha}=\dfrac{16}{0.96}=\dfrac{50}{3}$, אותו ערך של $2R$.`],
    },
  ],
};

const e10: Exercise = {
  id: 'tid-10',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-identities', 'trig-equations', 'trig-graphs'],
  intro: String.raw`נתונה הפונקציה $f(x)=\sin^4x-\cos^4x$ בתחום $0\le x\le\pi$ ($x$ ברדיאנים).`,
  diagram: { kind: 'unitCircle', angles: [{ deg: 50, label: 'x', showSin: true, showCos: true }] },
  solutionDiagram: { kind: 'plot', xRange: [0, 3.1416], yRange: [-1.3, 1.3], functions: [{ expr: '-cos(2*x)', label: 'f(x)=−cos 2x' }, { expr: '0.5', dashed: true, label: 'y=½' }], points: [{ x: 1.0472, y: 0.5, label: 'π/3' }, { x: 2.0944, y: 0.5, label: '2π/3' }, { x: 1.5708, y: 1, label: 'מקסימום' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו שלכל $x$ מתקיים $f(x)=-\cos 2x$.`,
      hints: [String.raw`$\sin^4x-\cos^4x$ הוא הפרש ריבועים של $\sin^2x$ ו-$\cos^2x$.`, String.raw`$a^2-b^2=(a-b)(a+b)$, ואחד הגורמים שווה ל-$1$.`],
      check: { kind: 'self' },
      short: String.raw`$f(x)=(\sin^2x-\cos^2x)(\sin^2x+\cos^2x)=-(\cos^2x-\sin^2x)\cdot 1=-\cos 2x$.`,
      full: [String.raw`$\sin^4x-\cos^4x=(\sin^2x)^2-(\cos^2x)^2=(\sin^2x-\cos^2x)(\sin^2x+\cos^2x)$.`, String.raw`$\sin^2x+\cos^2x=1$, ולכן $f(x)=\sin^2x-\cos^2x$.`, String.raw`$\cos 2x=\cos^2x-\sin^2x$, ולכן $\sin^2x-\cos^2x=-\cos 2x$.`, String.raw`מכאן $f(x)=-\cos 2x$, כנדרש.`],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את הערך המדויק של $f\!\left(\dfrac{\pi}{8}\right)$.`,
      hints: [String.raw`השתמשו בצורה שהוכחתם בסעיף א.`, String.raw`$2\cdot\dfrac{\pi}{8}=\dfrac{\pi}{4}$.`],
      check: { kind: 'numeric', answer: -0.707106781, verify: 'sin(pi/8)^4-cos(pi/8)^4' },
      short: String.raw`$f\!\left(\dfrac{\pi}{8}\right)=-\cos\dfrac{\pi}{4}=-\dfrac{\sqrt2}{2}\approx -0.707$.`,
      full: [String.raw`לפי סעיף א: $f\!\left(\dfrac{\pi}{8}\right)=-\cos\left(2\cdot\dfrac{\pi}{8}\right)=-\cos\dfrac{\pi}{4}$.`, String.raw`$\cos\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$, ולכן $f\!\left(\dfrac{\pi}{8}\right)=-\dfrac{\sqrt2}{2}\approx -0.707$.`],
    },
    {
      label: 'ג',
      prompt: String.raw`לישר $y=\dfrac12$ ולגרף הפונקציה $f$ יש שתי נקודות משותפות בתחום הנתון. מצאו את שיעור ה-$x$ של הנקודה השמאלית מביניהן.`,
      hints: [String.raw`פתרו $-\cos 2x=\dfrac12$, כלומר $\cos 2x=-\dfrac12$.`, String.raw`כאשר $0\le x\le\pi$ מתקיים $0\le 2x\le 2\pi$. לאילו זוויות בתחום הזה הקוסינוס שווה ל-$-\dfrac12$?`, String.raw`$2x=\dfrac{2\pi}{3}$ או $2x=\dfrac{4\pi}{3}$.`],
      check: { kind: 'numeric', answer: 1.047197551, verify: 'root("sin(x)^4-cos(x)^4-0.5", 0.5, 1.5)' },
      short: String.raw`$\cos 2x=-\dfrac12$ נותן $2x=\dfrac{2\pi}{3},\ \dfrac{4\pi}{3}$; השמאלית: $x=\dfrac{\pi}{3}\approx 1.047$.`,
      full: [String.raw`$f(x)=\dfrac12$ פירושו $-\cos 2x=\dfrac12$, כלומר $\cos 2x=-\dfrac12$.`, String.raw`הפתרון הכללי: $2x=\pm\dfrac{2\pi}{3}+2\pi k$, כלומר $x=\pm\dfrac{\pi}{3}+\pi k$.`, String.raw`בתחום $0\le x\le\pi$: $x=\dfrac{\pi}{3}$ (מ-$k=0$) ו-$x=\dfrac{2\pi}{3}$ (מ-$-\dfrac{\pi}{3}+\pi$).`, String.raw`הנקודה השמאלית: $x=\dfrac{\pi}{3}\approx 1.047$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את ה-$x$ בתחום הנתון שעבורו $f$ מקבלת את ערכה הגדול ביותר, וציינו מהו הערך הזה. (הקלידו את $x$.)`,
      hints: [String.raw`מהו הערך הקטן ביותר ש-$\cos 2x$ יכול לקבל?`, String.raw`$-\cos 2x$ מקסימלי כאשר $\cos 2x=-1$, כלומר $2x=\pi+2\pi k$.`],
      check: { kind: 'numeric', answer: 1.570796327, verify: 'acos(-1)/2' },
      short: String.raw`$f$ מקסימלית כאשר $\cos 2x=-1$: $2x=\pi$, $x=\dfrac{\pi}{2}\approx 1.571$, והערך הוא $f=1$.`,
      full: [String.raw`$-1\le\cos 2x\le 1$, ולכן $-1\le f(x)\le 1$; הערך הגדול ביותר האפשרי הוא $1$.`, String.raw`הוא מתקבל כאשר $\cos 2x=-1$, כלומר $2x=\pi+2\pi k$, $x=\dfrac{\pi}{2}+\pi k$.`, String.raw`בתחום $0\le x\le\pi$: $x=\dfrac{\pi}{2}$.`, String.raw`בדיקה בפונקציה המקורית: $f\!\left(\dfrac{\pi}{2}\right)=1^4-0^4=1$.`],
    },
  ],
};

const e11: Exercise = {
  id: 'tid-11',
  level: 3,
  topicId: T,
  subtopicIds: ID,
  intro: String.raw`נתון הביטוי $A(x)=\dfrac{\cos x+\sin x}{\cos x-\sin x}$, המוגדר לכל $x$ שעבורו $\cos x\ne\sin x$. בשרטוט מסומנות על מעגל היחידה זווית $x$ והזווית $45^\circ+x$.`,
  diagram: { kind: 'unitCircle', angles: [{ deg: 20, label: 'x' }, { deg: 65, label: '45°+x' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו: $\sin(45^\circ+x)=\dfrac{\sqrt2}{2}(\cos x+\sin x)$ וגם $\cos(45^\circ+x)=\dfrac{\sqrt2}{2}(\cos x-\sin x)$.`,
      hints: [String.raw`השתמשו בזהויות לסינוס ולקוסינוס של סכום זוויות.`, String.raw`$\sin 45^\circ=\cos 45^\circ=\dfrac{\sqrt2}{2}$; הוציאו גורם משותף.`],
      check: { kind: 'self' },
      short: String.raw`פותחים לפי $\sin(\alpha+\beta)$ ו-$\cos(\alpha+\beta)$ ומוציאים $\dfrac{\sqrt2}{2}$ כגורם משותף.`,
      full: [String.raw`$\sin(45^\circ+x)=\sin45^\circ\cos x+\cos45^\circ\sin x=\dfrac{\sqrt2}{2}\cos x+\dfrac{\sqrt2}{2}\sin x=\dfrac{\sqrt2}{2}(\cos x+\sin x)$.`, String.raw`$\cos(45^\circ+x)=\cos45^\circ\cos x-\sin45^\circ\sin x=\dfrac{\sqrt2}{2}\cos x-\dfrac{\sqrt2}{2}\sin x=\dfrac{\sqrt2}{2}(\cos x-\sin x)$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הסיקו מסעיף א: $A(x)=\tan(45^\circ+x)$.`,
      hints: [String.raw`$\tan\theta=\dfrac{\sin\theta}{\cos\theta}$, עם $\theta=45^\circ+x$.`, String.raw`חלקו את שתי התוצאות של סעיף א זו בזו; מה מצטמצם?`],
      check: { kind: 'self' },
      short: String.raw`$\tan(45^\circ+x)=\dfrac{\sin(45^\circ+x)}{\cos(45^\circ+x)}=\dfrac{\frac{\sqrt2}{2}(\cos x+\sin x)}{\frac{\sqrt2}{2}(\cos x-\sin x)}=A(x)$.`,
      full: [String.raw`$\tan(45^\circ+x)=\dfrac{\sin(45^\circ+x)}{\cos(45^\circ+x)}$.`, String.raw`מציבים את תוצאות סעיף א: $\dfrac{\frac{\sqrt2}{2}(\cos x+\sin x)}{\frac{\sqrt2}{2}(\cos x-\sin x)}$.`, String.raw`מצמצמים ב-$\dfrac{\sqrt2}{2}$ ומקבלים $\dfrac{\cos x+\sin x}{\cos x-\sin x}=A(x)$. (התנאי $\cos x\ne\sin x$ מבטיח ש-$\cos(45^\circ+x)\ne 0$.)`],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את הערך המדויק של $A(15^\circ)$.`,
      hints: [String.raw`השתמשו בסעיף ב במקום להציב ישירות.`, String.raw`$A(15^\circ)=\tan 60^\circ$.`],
      check: { kind: 'numeric', answer: 1.732050808, verify: '(cos(15*pi/180)+sin(15*pi/180))/(cos(15*pi/180)-sin(15*pi/180))' },
      short: String.raw`$A(15^\circ)=\tan(45^\circ+15^\circ)=\tan 60^\circ=\sqrt3\approx 1.732$.`,
      full: [String.raw`לפי סעיף ב: $A(15^\circ)=\tan(45^\circ+15^\circ)=\tan 60^\circ$.`, String.raw`$\tan 60^\circ=\dfrac{\sin 60^\circ}{\cos 60^\circ}=\dfrac{\sqrt3/2}{1/2}=\sqrt3\approx 1.732$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`נתון $\tan x=\dfrac12$. חשבו את $A(x)$.`,
      hints: [String.raw`אין צורך למצוא את $x$. איך אפשר להפוך את $\sin x$ ו-$\cos x$ שבביטוי ל-$\tan x$?`, String.raw`חלקו את המונה ואת המכנה ב-$\cos x$.`],
      check: { kind: 'numeric', answer: 3, verify: '(cos(atan(0.5))+sin(atan(0.5)))/(cos(atan(0.5))-sin(atan(0.5)))' },
      short: String.raw`מחלקים מונה ומכנה ב-$\cos x$: $A(x)=\dfrac{1+\tan x}{1-\tan x}=\dfrac{1.5}{0.5}=3$.`,
      full: [String.raw`$\tan x$ מוגדר, ולכן $\cos x\ne 0$ ומותר לחלק את המונה ואת המכנה ב-$\cos x$.`, String.raw`$A(x)=\dfrac{\frac{\cos x}{\cos x}+\frac{\sin x}{\cos x}}{\frac{\cos x}{\cos x}-\frac{\sin x}{\cos x}}=\dfrac{1+\tan x}{1-\tan x}$.`, String.raw`$A(x)=\dfrac{1+\frac12}{1-\frac12}=\dfrac{1.5}{0.5}=3$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`הוכיחו שלכל $x$ שעבורו $\cos 2x\ne 0$ מתקיים $A(x)=\dfrac{1+\sin 2x}{\cos 2x}$.`,
      hints: [String.raw`הרחיבו את השבר: כפלו מונה ומכנה ב-$\cos x+\sin x$.`, String.raw`במונה מתקבל $(\cos x+\sin x)^2$, ובמכנה הפרש ריבועים $\cos^2x-\sin^2x$.`],
      check: { kind: 'self' },
      short: String.raw`$A(x)=\dfrac{(\cos x+\sin x)^2}{\cos^2x-\sin^2x}=\dfrac{1+2\sin x\cos x}{\cos 2x}=\dfrac{1+\sin 2x}{\cos 2x}$.`,
      full: [String.raw`$\cos 2x=(\cos x-\sin x)(\cos x+\sin x)\ne 0$, ולכן $\cos x+\sin x\ne 0$ ומותר להרחיב את השבר ב-$\cos x+\sin x$: $A(x)=\dfrac{(\cos x+\sin x)^2}{(\cos x-\sin x)(\cos x+\sin x)}$.`, String.raw`מונה: $(\cos x+\sin x)^2=\cos^2x+\sin^2x+2\sin x\cos x=1+\sin 2x$.`, String.raw`מכנה: $(\cos x-\sin x)(\cos x+\sin x)=\cos^2x-\sin^2x=\cos 2x$.`, String.raw`לכן $A(x)=\dfrac{1+\sin 2x}{\cos 2x}$, כנדרש.`],
    },
  ],
};

const RECT = { A: [-4.096, -2.868], B: [4.096, -2.868], C: [4.096, 2.868], D: [-4.096, 2.868], O: [0, 0] } as const;

const e12: Exercise = {
  id: 'tid-12',
  level: 3,
  topicId: T,
  subtopicIds: ['trig-identities', 'trig-geometry-problems', 'trig-equations'],
  intro: String.raw`מלבן $ABCD$ חסום במעגל שמרכזו $O$ ורדיוסו 5, כך שהאלכסון $AC$ הוא קוטר של המעגל. הזווית בין האלכסון $AC$ לצלע $AB$ היא $\alpha$, כאשר $0^\circ<\alpha<90^\circ$ (ראו שרטוט).`,
  diagram: { kind: 'geo', points: { A: [...RECT.A], B: [...RECT.B], C: [...RECT.C], D: [...RECT.D], O: [...RECT.O] }, polygons: [['A', 'B', 'C', 'D']], circles: [{ center: 'O', radius: 5 }], segments: [{ from: 'A', to: 'C', label: '10' }], angles: [{ at: 'A', from: 'B', to: 'C', label: 'α' }, { at: 'B', from: 'C', to: 'A', right: true }], dots: ['O'] },
  solutionDiagram: { kind: 'geo', points: { A: [-4.3301, -2.5], B: [4.3301, -2.5], C: [4.3301, 2.5], D: [-4.3301, 2.5], O: [0, 0] }, polygons: [['A', 'B', 'C', 'D']], circles: [{ center: 'O', radius: 5 }], segments: [{ from: 'A', to: 'C', label: '10' }, { from: 'A', to: 'B', label: '10cos α', accent: true }, { from: 'B', to: 'C', label: '10sin α', accent: true }], angles: [{ at: 'A', from: 'B', to: 'C', label: '30°' }, { at: 'B', from: 'C', to: 'A', right: true }], dots: ['O'] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הביעו באמצעות $\alpha$ את אורכי הצלעות $AB$ ו-$BC$.`,
      hints: [String.raw`המשולש $ABC$ ישר-זווית ($\sphericalangle B=90^\circ$), והיתר שלו הוא הקוטר.`, String.raw`$AC=10$; $AB$ הוא הניצב שליד $\alpha$, ו-$BC$ הניצב שמול $\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`במשולש ישר-הזווית $ABC$ עם יתר $AC=10$: $AB=10\cos\alpha$, $BC=10\sin\alpha$.`,
      full: [String.raw`$AC$ קוטר, ולכן $AC=2\cdot 5=10$.`, String.raw`$\sphericalangle ABC=90^\circ$ (זווית של מלבן), ולכן המשולש $ABC$ ישר-זווית והיתר שלו $AC$.`, String.raw`$\cos\alpha=\dfrac{AB}{AC}$, ולכן $AB=10\cos\alpha$.`, String.raw`$\sin\alpha=\dfrac{BC}{AC}$, ולכן $BC=10\sin\alpha$.`],
    },
    {
      label: 'ב',
      prompt: String.raw`הוכיחו ששטח המלבן הוא $S=50\sin 2\alpha$.`,
      hints: [String.raw`שטח מלבן הוא מכפלת שתי צלעות סמוכות.`, String.raw`$2\sin\alpha\cos\alpha=\sin 2\alpha$.`],
      check: { kind: 'self' },
      short: String.raw`$S=10\cos\alpha\cdot 10\sin\alpha=50\cdot 2\sin\alpha\cos\alpha=50\sin 2\alpha$.`,
      full: [String.raw`$S=AB\cdot BC=10\cos\alpha\cdot 10\sin\alpha=100\sin\alpha\cos\alpha$.`, String.raw`$100\sin\alpha\cos\alpha=50\cdot(2\sin\alpha\cos\alpha)=50\sin 2\alpha$, כנדרש.`],
    },
    {
      label: 'ג',
      prompt: String.raw`נתון ששטח המלבן הוא $25\sqrt3$. מצאו את $\alpha$ במעלות, אם ידוע ש-$AB>BC$.`,
      hints: [String.raw`פתרו $50\sin 2\alpha=25\sqrt3$. שימו לב ש-$0^\circ<2\alpha<180^\circ$, ולכן יש שני פתרונות.`, String.raw`$\sin 2\alpha=\dfrac{\sqrt3}{2}$ נותן $2\alpha=60^\circ$ או $2\alpha=120^\circ$.`, String.raw`$AB>BC$ פירושו $\cos\alpha>\sin\alpha$, כלומר $\alpha<45^\circ$.`],
      check: { kind: 'numeric', answer: 30, verify: '0.5*asin(25*sqrt(3)/50)*180/pi' },
      short: String.raw`$\sin 2\alpha=\dfrac{\sqrt3}{2}$: $\alpha=30^\circ$ או $\alpha=60^\circ$; מ-$AB>BC$ נובע $\alpha=30^\circ$.`,
      full: [String.raw`$50\sin 2\alpha=25\sqrt3$, ולכן $\sin 2\alpha=\dfrac{\sqrt3}{2}$.`, String.raw`$0^\circ<\alpha<90^\circ$ נותן $0^\circ<2\alpha<180^\circ$, ובתחום הזה: $2\alpha=60^\circ$ או $2\alpha=180^\circ-60^\circ=120^\circ$.`, String.raw`כלומר $\alpha=30^\circ$ או $\alpha=60^\circ$.`, String.raw`$AB>BC$ פירושו $10\cos\alpha>10\sin\alpha$, וזה מתקיים עבור $\alpha<45^\circ$. לכן $\alpha=30^\circ$.`],
    },
    {
      label: 'ד',
      prompt: String.raw`עבור ה-$\alpha$ שמצאתם בסעיף ג, חשבו את היקף המלבן. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$P=2(AB+BC)=20(\cos\alpha+\sin\alpha)$.`],
      check: { kind: 'numeric', answer: 27.3205080757, verify: '20*(cos(0.5*asin(sqrt(3)/2))+sin(0.5*asin(sqrt(3)/2)))' },
      short: String.raw`$P=20(\cos30^\circ+\sin30^\circ)=10\sqrt3+10\approx 27.32$.`,
      full: [String.raw`$AB=10\cos30^\circ=5\sqrt3$, $BC=10\sin30^\circ=5$.`, String.raw`$P=2(AB+BC)=2(5\sqrt3+5)=10\sqrt3+10\approx 27.32$.`],
    },
    {
      label: 'ה',
      prompt: String.raw`מהו השטח הגדול ביותר האפשרי למלבן החסום במעגל הנתון? נמקו בעזרת הנוסחה מסעיף ב.`,
      hints: [String.raw`מהו הערך הגדול ביותר ש-$\sin 2\alpha$ יכול לקבל?`, String.raw`$\sin 2\alpha=1$ כאשר $2\alpha=90^\circ$.`],
      check: { kind: 'numeric', answer: 50, verify: '0.5*10^2*sin(2*45*pi/180)' },
      short: String.raw`$\sin 2\alpha\le 1$, ולכן $S\le 50$; השוויון מתקבל ב-$\alpha=45^\circ$ (ריבוע). השטח המרבי: $50$.`,
      full: [String.raw`$S=50\sin 2\alpha$, ו-$\sin 2\alpha\le 1$ לכל $\alpha$. לכן $S\le 50$.`, String.raw`השוויון מתקבל כאשר $\sin 2\alpha=1$, כלומר $2\alpha=90^\circ$, $\alpha=45^\circ$ (ערך שנמצא בתחום).`, String.raw`אז $AB=BC=10\cos45^\circ=5\sqrt2$: המלבן הוא ריבוע, ושטחו $(5\sqrt2)^2=50$.`],
    },
  ],
};

export const trigIdentities: ExerciseSet = {
  id: 'trig-identities',
  questionnaire: '35581',
  title: 'זהויות טריגונומטריות',
  topicIds: ['trigonometry'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
