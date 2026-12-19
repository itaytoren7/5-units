import type { Exercise, ExerciseSet } from './types';

/**
 * סט: חקירת פונקציה מעריכית (שאלון 35582, שאלות 4–5).
 * תחום, אסימפטוטות מקבילות לצירים, קיצון, עלייה וירידה, פיתול ושרטוט של פונקציות עם e^x.
 * אסימפטוטות נשאלות רק במקומות שהמיקוד דורש: e^x ושילובים פשוטים, ו-e^{f(x)} כשהמציאה פשוטה.
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * בשרטוטי השאלה מוצג רק קטע קצר מהגרף, הרחק מהנקודות שנשאלות; הגרף המלא בשרטוט הפתרון.
 */

const T = 'differential-integral';
const WINDOW = 'בשרטוט מוצג קטע קצר מגרף הפונקציה.';

const e1: Exercise = {
  id: 'c5e-1',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-investigation'],
  intro: String.raw`נתונה הפונקציה $f(x)=3-2e^x$, המוגדרת לכל $x$. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-5, 2], yRange: [-6, 4], functions: [{ expr: '3-2*exp(x)', domain: [0.3, 1.4], label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-5, 2], yRange: [-6, 4], functions: [{ expr: '3-2*exp(x)', label: 'f' }], asymptotes: [{ y: 3 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי האסימפטוטה האופקית של גרף הפונקציה?`,
      hints: [
        String.raw`אסימפטוטה אופקית מתארת את התנהגות הפונקציה כאשר $x\to\infty$ או כאשר $x\to-\infty$. בדקו כל צד בנפרד.`,
        String.raw`כאשר $x\to-\infty$ מתקיים $e^x\to0$. לאיזה מספר מתקרב אז $3-2e^x$?`,
      ],
      check: { kind: 'choice', options: [String.raw`$y=-2$`, String.raw`$y=3$`, String.raw`$y=1$`, String.raw`אין לגרף אסימפטוטה אופקית`], correct: 1 },
      short: String.raw`כאשר $x\to-\infty$: $e^x\to0$ ולכן $f(x)\to3$. האסימפטוטה היא $y=3$ (משמאל בלבד).`,
      full: [
        String.raw`כאשר $x\to-\infty$: $e^x\to0$, ולכן $f(x)=3-2e^x\to3-0=3$. הישר $y=3$ הוא אסימפטוטה אופקית.`,
        String.raw`כאשר $x\to\infty$: $e^x\to\infty$, ולכן $f(x)\to-\infty$. מצד ימין אין אסימפטוטה אופקית.`,
        String.raw`הטעויות שבהצעות האחרות: $-2$ הוא המקדם של $e^x$ ולא גבול של הפונקציה; $1$ הוא $f(0)$, נקודת החיתוך עם ציר $y$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'c5e-2',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-foundations'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{4}{e^x-5}$. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-3, 4.5], yRange: [-5, 5], functions: [{ expr: '4/(exp(x)-5)', domain: [2.2, 4.5], label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-3, 4.5], yRange: [-5, 5], functions: [{ expr: '4/(exp(x)-5)', label: 'f' }], asymptotes: [{ x: 1.6094 }, { y: -0.8 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`לגרף הפונקציה יש אסימפטוטה אנכית אחת, $x=k$. מצאו את $k$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`אסימפטוטה אנכית יכולה להיות רק בנקודה שבה הפונקציה אינה מוגדרת. מתי המכנה מתאפס?`,
        String.raw`פתרו $e^x=5$ בעזרת $\ln$, ובדקו שהמונה אינו מתאפס באותה נקודה.`,
      ],
      check: { kind: 'numeric', answer: 1.609437912, tol: 0.01, verify: 'root("exp(x)-5", 0, 3)' },
      short: String.raw`המכנה מתאפס כאשר $e^x=5$, כלומר $x=\ln5\approx1.61$, והמונה שונה מאפס. לכן $k=\ln5$.`,
      full: [
        String.raw`תחום ההגדרה: $e^x-5\ne0$, כלומר $x\ne\ln5$.`,
        String.raw`ב-$x=\ln5$ המכנה מתאפס והמונה שווה $4\ne0$, ולכן כאשר $x\to\ln5$ הפונקציה שואפת ל-$\pm\infty$.`,
        String.raw`האסימפטוטה האנכית היא $x=\ln5\approx1.61$.`,
        String.raw`(בנוסף יש לגרף שתי אסימפטוטות אופקיות: $y=0$ כאשר $x\to\infty$, ו-$y=-\dfrac45$ כאשר $x\to-\infty$.)`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'c5e-3',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=4x-e^{2x}$, המוגדרת לכל $x$. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-3, 1.5], yRange: [-12, 2], functions: [{ expr: '4*x-exp(2*x)', domain: [-2.8, -1], label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-3, 1.5], yRange: [-12, 2], functions: [{ expr: '4*x-exp(2*x)', label: 'f' }], points: [{ x: 0.3466, y: -0.6137, label: 'max' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הקיצון של הפונקציה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`גזרו והשוו לאפס. $\left(e^{2x}\right)'=2e^{2x}$.`,
        String.raw`$f'(x)=4-2e^{2x}=0$, כלומר $e^{2x}=2$. הפעילו $\ln$ על שני האגפים.`,
      ],
      check: { kind: 'numeric', answer: 0.3465735903, tol: 0.01, verify: 'root("4-2*exp(2*x)", 0, 1)' },
      short: String.raw`$f'(x)=4-2e^{2x}=0\iff e^{2x}=2\iff x=\dfrac{\ln2}{2}\approx0.35$ (מקסימום).`,
      full: [
        String.raw`$f'(x)=4-2e^{2x}$.`,
        String.raw`$f'(x)=0\ \Rightarrow\ e^{2x}=2\ \Rightarrow\ 2x=\ln2\ \Rightarrow\ x=\dfrac{\ln2}{2}\approx0.35$.`,
        String.raw`סוג הקיצון: $f''(x)=-4e^{2x}<0$ לכל $x$, ולכן זו נקודת מקסימום.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'c5e-4',
  level: 1,
  topicId: T,
  subtopicIds: ['calc-second-derivative', 'calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=x\,e^{2x}$, המוגדרת לכל $x$. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-3.5, 1], yRange: [-1, 4.5], functions: [{ expr: 'x*exp(2*x)', domain: [0.1, 0.8], label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-3.5, 0.6], yRange: [-0.4, 1.2], functions: [{ expr: 'x*exp(2*x)', label: 'f' }], points: [{ x: -1, y: -0.1353, label: 'פיתול' }, { x: -0.5, y: -0.1839, label: 'min' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`באיזה תחום הפונקציה קעורה כלפי מעלה ($\cup$)?`,
      hints: [
        String.raw`קעירות נקבעת לפי הסימן של $f''(x)$. גזרו פעמיים לפי כלל המכפלה.`,
        String.raw`$f'(x)=e^{2x}(1+2x)$. גזרו שוב, הוציאו $e^{2x}$ כגורם משותף ובדקו מתי הסוגריים חיוביים.`,
      ],
      check: { kind: 'choice', options: [String.raw`$x<-1$`, String.raw`$x>-\dfrac12$`, String.raw`$x>-1$`, String.raw`$x>0$`], correct: 2 },
      short: String.raw`$f''(x)=4e^{2x}(x+1)>0\iff x>-1$.`,
      full: [
        String.raw`$f'(x)=1\cdot e^{2x}+x\cdot2e^{2x}=e^{2x}(1+2x)$.`,
        String.raw`$f''(x)=2e^{2x}(1+2x)+e^{2x}\cdot2=e^{2x}(4x+4)=4e^{2x}(x+1)$.`,
        String.raw`$e^{2x}>0$ לכל $x$, ולכן הסימן של $f''$ הוא הסימן של $x+1$: חיובי עבור $x>-1$.`,
        String.raw`הפונקציה קעורה כלפי מעלה עבור $x>-1$ (וב-$x=-1$ יש נקודת פיתול). התחום $x>-\dfrac12$ הוא תחום העלייה, לא תחום הקעירות.`,
      ],
    },
  ],
};

const F5 = '6*exp(x)/(exp(x)+2)';
const e5: Exercise = {
  id: 'c5e-5',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-second-derivative', 'calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{6e^x}{e^x+2}$, המוגדרת לכל $x$. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-6, 7], yRange: [-1, 7], functions: [{ expr: F5, domain: [-2, -0.6], label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-6, 7], yRange: [-1, 7], functions: [{ expr: F5, label: 'f' }, { expr: '1.5*(x-log(2))+3', dashed: true }], asymptotes: [{ y: 6 }, { y: 0 }], points: [{ x: 0.6931, y: 3, label: 'פיתול' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהן האסימפטוטות של גרף הפונקציה המקבילות לצירים?`,
      hints: [
        String.raw`המכנה $e^x+2$ חיובי תמיד, ולכן אין אסימפטוטה אנכית. בדקו את שני הצדדים: $x\to\infty$ ו-$x\to-\infty$.`,
        String.raw`עבור $x\to\infty$ חלקו מונה ומכנה ב-$e^x$: $f(x)=\dfrac{6}{1+2e^{-x}}$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$y=0$ ו-$y=6$`, String.raw`$y=6$ בלבד`, String.raw`$y=0$ ו-$y=3$`, String.raw`$y=3$ בלבד`], correct: 0 },
      short: String.raw`$x\to-\infty$: $e^x\to0$ ולכן $f\to0$. $x\to\infty$: $f=\dfrac{6}{1+2e^{-x}}\to6$. האסימפטוטות: $y=0$ ו-$y=6$.`,
      full: [
        String.raw`המכנה $e^x+2>2$ אינו מתאפס, ולכן אין אסימפטוטה אנכית.`,
        String.raw`כאשר $x\to-\infty$: $e^x\to0$, ולכן $f(x)\to\dfrac{6\cdot0}{0+2}=0$. הישר $y=0$ אסימפטוטה אופקית משמאל.`,
        String.raw`כאשר $x\to\infty$: מחלקים מונה ומכנה ב-$e^x$ ומקבלים $f(x)=\dfrac{6}{1+2e^{-x}}\to\dfrac{6}{1+0}=6$. הישר $y=6$ אסימפטוטה אופקית מימין.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הפיתול של הפונקציה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`גזרו לפי כלל המנה. אחרי צמצום מתקבל $f'(x)=\dfrac{12e^x}{(e^x+2)^2}$.`,
        String.raw`גזרו שוב וצמצמו ב-$(e^x+2)$. המונה של $f''$ הוא $12e^x(2-e^x)$.`,
      ],
      check: { kind: 'numeric', answer: 0.6931471806, tol: 0.01, verify: 'root("12*exp(x)*(2-exp(x))/(exp(x)+2)^3", 0, 2)' },
      short: String.raw`$f''(x)=\dfrac{12e^x(2-e^x)}{(e^x+2)^3}=0\iff e^x=2$, כלומר $x=\ln2\approx0.69$.`,
      full: [
        String.raw`$f'(x)=\dfrac{6e^x(e^x+2)-6e^x\cdot e^x}{(e^x+2)^2}=\dfrac{12e^x}{(e^x+2)^2}$.`,
        String.raw`$f''(x)=\dfrac{12e^x(e^x+2)^2-12e^x\cdot2(e^x+2)e^x}{(e^x+2)^4}=\dfrac{12e^x\left[(e^x+2)-2e^x\right]}{(e^x+2)^3}=\dfrac{12e^x(2-e^x)}{(e^x+2)^3}$.`,
        String.raw`$f''(x)=0\iff e^x=2\iff x=\ln2\approx0.69$.`,
        String.raw`עבור $x<\ln2$: $f''>0$ ($\cup$); עבור $x>\ln2$: $f''<0$ ($\cap$). הקעירות מתחלפת, ולכן זו נקודת פיתול: $(\ln2,\,3)$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיפוע המשיק לגרף הפונקציה בנקודת הפיתול.`,
      hints: [String.raw`שיפוע המשיק הוא ערך הנגזרת הראשונה בנקודה.`, String.raw`הציבו $e^x=2$ בביטוי $f'(x)=\dfrac{12e^x}{(e^x+2)^2}$.`],
      check: { kind: 'numeric', answer: 1.5, verify: 'deriv("6*exp(x)/(exp(x)+2)", root("12*exp(x)*(2-exp(x))/(exp(x)+2)^3", 0, 2))' },
      short: String.raw`$f'(\ln2)=\dfrac{12\cdot2}{(2+2)^2}=\dfrac{24}{16}=1.5$.`,
      full: [
        String.raw`$f'(x)=\dfrac{12e^x}{(e^x+2)^2}$, וב-$x=\ln2$ מתקיים $e^x=2$.`,
        String.raw`$f'(\ln2)=\dfrac{12\cdot2}{(2+2)^2}=\dfrac{24}{16}=1.5$.`,
        String.raw`הערה: $f'(x)>0$ לכל $x$, כלומר הפונקציה עולה תמיד, ובנקודת הפיתול השיפוע שלה הוא הגדול ביותר.`,
      ],
    },
  ],
};

const F6 = '(x^2-3)*exp(x)';
const D6 = '(x^2+2*x-3)*exp(x)';
const e6: Exercise = {
  id: 'c5e-6',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=(x^2-3)e^x$, המוגדרת לכל $x$. לפונקציה שתי נקודות קיצון. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-7, 2.6], yRange: [-6.5, 10], functions: [{ expr: F6, domain: [1.75, 2.05], label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-7, 2.6], yRange: [-6.5, 10], functions: [{ expr: F6, label: 'f' }], points: [{ x: -3, y: 0.2987, label: 'max' }, { x: 1, y: -5.4366, label: 'min' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המקסימום של הפונקציה.`,
      hints: [
        String.raw`גזרו לפי כלל המכפלה והוציאו $e^x$ כגורם משותף.`,
        String.raw`$f'(x)=e^x(x^2+2x-3)$. פתרו את המשוואה הריבועית וקבעו את סוג כל נקודה לפי סימן הנגזרת.`,
      ],
      check: { kind: 'numeric', answer: -3, verify: `root("${D6}", -5, -1)` },
      short: String.raw`$f'(x)=e^x(x+3)(x-1)$; הנגזרת עוברת מחיובית לשלילית ב-$x=-3$, ולכן שם המקסימום.`,
      full: [
        String.raw`$f'(x)=2x\cdot e^x+(x^2-3)e^x=e^x(x^2+2x-3)=e^x(x+3)(x-1)$.`,
        String.raw`$e^x>0$, ולכן $f'(x)=0$ כאשר $x=-3$ או $x=1$.`,
        String.raw`סימן הנגזרת: עבור $x<-3$ חיובית, עבור $-3<x<1$ שלילית, עבור $x>1$ חיובית.`,
        String.raw`ב-$x=-3$ הפונקציה עוברת מעלייה לירידה: נקודת מקסימום $\left(-3,\ 6e^{-3}\right)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את ערך הפונקציה בנקודת המינימום. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`נקודת המינימום היא הנקודה שבה הנגזרת עוברת משלילית לחיובית.`, String.raw`המינימום ב-$x=1$. הציבו בפונקציה עצמה, לא בנגזרת.`],
      check: { kind: 'numeric', answer: -5.436563657, tol: 0.01, verify: `(root("${D6}", 0, 3)^2-3)*exp(root("${D6}", 0, 3))` },
      short: String.raw`המינימום ב-$x=1$: $f(1)=(1-3)e=-2e\approx-5.44$.`,
      full: [
        String.raw`ב-$x=1$ הנגזרת עוברת משלילית לחיובית, ולכן זו נקודת מינימום.`,
        String.raw`$f(1)=(1^2-3)\cdot e^1=-2e\approx-5.44$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו תחום הירידה של הפונקציה?`,
      hints: [String.raw`הפונקציה יורדת כאשר $f'(x)<0$.`, String.raw`הסימן של $f'$ הוא הסימן של $(x+3)(x-1)$: פרבולה "מחייכת", שלילית בין השורשים.`],
      check: { kind: 'choice', options: [String.raw`$x<-3$`, String.raw`$-3<x<1$`, String.raw`$-\sqrt3<x<\sqrt3$`, String.raw`$x>1$`], correct: 1 },
      short: String.raw`$f'(x)=e^x(x+3)(x-1)<0\iff-3<x<1$.`,
      full: [
        String.raw`$f'(x)=e^x(x+3)(x-1)$, ו-$e^x>0$ לכל $x$.`,
        String.raw`המכפלה $(x+3)(x-1)$ שלילית בין השורשים: $-3<x<1$. זה תחום הירידה.`,
        String.raw`התחום $-\sqrt3<x<\sqrt3$ הוא התחום שבו הפונקציה שלילית, לא התחום שבו היא יורדת.`,
      ],
    },
  ],
};

const D7 = 'exp(2*x)-4*exp(x)+3';
const e7: Exercise = {
  id: 'c5e-7',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-function-relations', 'calc-second-derivative'],
  intro: String.raw`הפונקציה $f(x)$ מוגדרת לכל $x$, והנגזרת שלה היא $f'(x)=e^{2x}-4e^x+3$. בשרטוט מוצג גרף **הנגזרת** $f'(x)$.`,
  diagram: { kind: 'plot', xRange: [-3.5, 1.8], yRange: [-2, 6], functions: [{ expr: D7, label: "f'" }] },
  solutionDiagram: { kind: 'plot', xRange: [-3.5, 1.8], yRange: [-2, 6], functions: [{ expr: D7, label: "f'" }], points: [{ x: 0, y: 0, label: 'max של f' }, { x: 1.0986, y: 0, label: 'min של f' }, { x: 0.6931, y: -1, label: 'פיתול של f' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מה יש לפונקציה $f(x)$ בנקודה שבה $x=0$?`,
      hints: [
        String.raw`בדקו ש-$f'(0)=0$, ואז בדקו את סימן הנגזרת משני צידי $x=0$.`,
        String.raw`פרקו: $f'(x)=(e^x-1)(e^x-3)$. מה הסימן של כל גורם קצת לפני $x=0$ וקצת אחריו?`,
      ],
      check: { kind: 'choice', options: [String.raw`נקודת מינימום`, String.raw`נקודת פיתול`, String.raw`אין שם נקודה מיוחדת`, String.raw`נקודת מקסימום`], correct: 3 },
      short: String.raw`$f'(x)=(e^x-1)(e^x-3)$ עוברת ב-$x=0$ מחיובית לשלילית, ולכן ל-$f$ יש שם מקסימום.`,
      full: [
        String.raw`מסמנים $t=e^x$: $t^2-4t+3=(t-1)(t-3)$, ולכן $f'(x)=(e^x-1)(e^x-3)$.`,
        String.raw`$f'(0)=(1-1)(1-3)=0$.`,
        String.raw`עבור $x<0$: $e^x<1$, שני הגורמים שליליים ו-$f'>0$. עבור $x$ קצת גדול מ-$0$: $e^x-1>0$ ו-$e^x-3<0$, ולכן $f'<0$.`,
        String.raw`הנגזרת עוברת מחיובית לשלילית, כלומר $f$ עוברת מעלייה לירידה: נקודת מקסימום.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת המינימום של $f(x)$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`נקודת מינימום של $f$ היא נקודה שבה $f'$ מתאפסת ועוברת משלילית לחיובית.`, String.raw`הגורם $e^x-3$ מתאפס כאשר $e^x=3$.`],
      check: { kind: 'numeric', answer: 1.098612289, tol: 0.01, verify: `root("${D7}", 0.5, 2)` },
      short: String.raw`$e^x=3\Rightarrow x=\ln3\approx1.10$; שם $f'$ עוברת משלילית לחיובית.`,
      full: [
        String.raw`$f'(x)=(e^x-1)(e^x-3)=0$ כאשר $x=0$ או $x=\ln3$.`,
        String.raw`עבור $0<x<\ln3$: $f'<0$. עבור $x>\ln3$: שני הגורמים חיוביים ו-$f'>0$.`,
        String.raw`לכן ב-$x=\ln3\approx1.10$ יש ל-$f$ נקודת מינימום.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הפיתול של $f(x)$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`נקודת פיתול של $f$ היא נקודת קיצון של $f'$. גזרו את $f'$.`,
        String.raw`$f''(x)=2e^{2x}-4e^x=2e^x(e^x-2)$.`,
      ],
      check: { kind: 'numeric', answer: 0.6931471806, tol: 0.01, verify: 'root("2*exp(2*x)-4*exp(x)", 0, 2)' },
      short: String.raw`$f''(x)=2e^x(e^x-2)=0\iff x=\ln2\approx0.69$, ו-$f''$ מחליפה שם סימן.`,
      full: [
        String.raw`$f''(x)=\left(e^{2x}-4e^x+3\right)'=2e^{2x}-4e^x=2e^x(e^x-2)$.`,
        String.raw`$f''(x)=0\iff e^x=2\iff x=\ln2\approx0.69$.`,
        String.raw`עבור $x<\ln2$: $f''<0$ ($\cap$); עבור $x>\ln2$: $f''>0$ ($\cup$). הקעירות מתחלפת, ולכן זו נקודת פיתול של $f$.`,
        String.raw`בשרטוט: זו בדיוק נקודת המינימום של גרף הנגזרת.`,
      ],
    },
  ],
};

const F8 = 'exp(2*x-x^2)';
const e8: Exercise = {
  id: 'c5e-8',
  level: 2,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-second-derivative', 'calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=e^{2x-x^2}$, המוגדרת לכל $x$. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-2, 4], yRange: [-0.5, 3.2], functions: [{ expr: F8, domain: [-0.7, -0.15], label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-2, 4], yRange: [-0.5, 3.2], functions: [{ expr: F8, label: 'f' }], points: [{ x: 1, y: 2.7183, label: 'max' }, { x: 0.2929, y: 1.6487, label: 'פיתול' }, { x: 1.7071, y: 1.6487, label: 'פיתול' }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי האסימפטוטה האופקית של גרף הפונקציה?`,
      hints: [
        String.raw`לאן שואף המעריך $2x-x^2$ כאשר $x\to\infty$ וכאשר $x\to-\infty$?`,
        String.raw`בשני הצדדים $2x-x^2\to-\infty$. לאן שואף $e^t$ כאשר $t\to-\infty$?`,
      ],
      check: { kind: 'choice', options: [String.raw`$y=0$`, String.raw`$y=1$`, String.raw`$y=e$`, String.raw`אין לגרף אסימפטוטה אופקית`], correct: 0 },
      short: String.raw`כאשר $x\to\pm\infty$ המעריך $2x-x^2\to-\infty$, ולכן $f(x)\to0$: האסימפטוטה היא $y=0$.`,
      full: [
        String.raw`$2x-x^2=-x(x-2)$ היא פרבולה "בוכה", ולכן כאשר $x\to\infty$ וגם כאשר $x\to-\infty$ המעריך שואף ל-$-\infty$.`,
        String.raw`כאשר $t\to-\infty$ מתקיים $e^t\to0$, ולכן $f(x)\to0$ בשני הצדדים.`,
        String.raw`הישר $y=0$ (ציר $x$) הוא אסימפטוטה אופקית משני הצדדים. אסימפטוטה אנכית אין, כי הפונקציה מוגדרת לכל $x$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הערך המקסימלי של הפונקציה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`$\left(e^{u(x)}\right)'=e^{u(x)}\cdot u'(x)$.`, String.raw`$f'(x)=(2-2x)e^{2x-x^2}$. מתי הנגזרת מתאפסת, ומה ערך הפונקציה שם?`],
      check: { kind: 'numeric', answer: 2.718281828, tol: 0.01, verify: 'exp(2*root("(2-2*x)*exp(2*x-x^2)", 0, 2.5)-root("(2-2*x)*exp(2*x-x^2)", 0, 2.5)^2)' },
      short: String.raw`$f'(x)=(2-2x)e^{2x-x^2}=0\iff x=1$, והערך המקסימלי הוא $f(1)=e^{1}=e\approx2.72$.`,
      full: [
        String.raw`$f'(x)=e^{2x-x^2}\cdot(2-2x)$.`,
        String.raw`$e^{2x-x^2}>0$, ולכן $f'(x)=0\iff x=1$.`,
        String.raw`עבור $x<1$: $f'>0$ (עולה); עבור $x>1$: $f'<0$ (יורדת). לכן ב-$x=1$ מקסימום.`,
        String.raw`$f(1)=e^{2-1}=e\approx2.72$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה שתי נקודות פיתול. מצאו את שיעור ה-$x$ של **השמאלית** מביניהן. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`גזרו את $f'(x)=(2-2x)e^{2x-x^2}$ לפי כלל המכפלה.`,
        String.raw`$f''(x)=e^{2x-x^2}\left[(2-2x)^2-2\right]$. פתרו $(2-2x)^2=2$.`,
      ],
      check: { kind: 'numeric', answer: 0.2928932188, tol: 0.01, verify: 'root("((2-2*x)^2-2)*exp(2*x-x^2)", 0, 1)' },
      short: String.raw`$f''(x)=e^{2x-x^2}\left[(2-2x)^2-2\right]=0\iff x=1\pm\dfrac{\sqrt2}{2}$; השמאלית: $x=1-\dfrac{\sqrt2}{2}\approx0.29$.`,
      full: [
        String.raw`$f''(x)=-2\cdot e^{2x-x^2}+(2-2x)\cdot(2-2x)e^{2x-x^2}=e^{2x-x^2}\left[(2-2x)^2-2\right]$.`,
        String.raw`$f''(x)=0\iff(2-2x)^2=2\iff2-2x=\pm\sqrt2\iff x=1\pm\dfrac{\sqrt2}{2}$.`,
        String.raw`הביטוי $(2-2x)^2-2=4x^2-8x+2$ הוא פרבולה "מחייכת" שמחליפה סימן בשני השורשים, ולכן שתיהן נקודות פיתול.`,
        String.raw`השמאלית: $x=1-\dfrac{\sqrt2}{2}\approx0.29$.`,
      ],
    },
  ],
};

const F9 = '4*exp(x)-exp(2*x)';
const D9 = '4*exp(x)-2*exp(2*x)';
const S9 = '4*exp(x)-4*exp(2*x)';
const e9: Exercise = {
  id: 'c5e-9',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-second-derivative', 'calc-derivatives', 'calc-foundations'],
  intro: String.raw`נתונה הפונקציה $f(x)=4e^x-e^{2x}$, המוגדרת לכל $x$. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-4, 2.2], yRange: [-9, 5], functions: [{ expr: F9, domain: [1.5, 1.72], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 2.2],
    yRange: [-9, 5],
    functions: [{ expr: F9, label: 'f' }, { expr: '2*x+3', dashed: true }],
    points: [{ x: 0.6931, y: 4, label: 'max' }, { x: 0, y: 3, label: 'פיתול' }, { x: 1.3863, y: 0, label: 'A' }, { x: -1.5, y: 0, label: 'B' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`גרף הפונקציה חותך את ציר $x$ בנקודה $A$. מצאו את שיעור ה-$x$ של $A$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`פתרו $f(x)=0$. הוציאו $e^x$ כגורם משותף.`, String.raw`$e^x(4-e^x)=0$, ו-$e^x$ אינו מתאפס.`],
      check: { kind: 'numeric', answer: 1.386294361, tol: 0.01, verify: `root("${F9}", 1, 2)` },
      short: String.raw`$e^x(4-e^x)=0\iff e^x=4\iff x=\ln4\approx1.39$.`,
      full: [
        String.raw`$f(x)=e^x(4-e^x)=0$.`,
        String.raw`$e^x>0$ לכל $x$, ולכן $4-e^x=0$, כלומר $e^x=4$.`,
        String.raw`$x=\ln4\approx1.39$, והנקודה היא $A(\ln4,\,0)$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מה נכון לגבי האסימפטוטות האופקיות של גרף הפונקציה?`,
      hints: [
        String.raw`בדקו כל צד בנפרד. כאשר $x\to-\infty$ גם $e^x$ וגם $e^{2x}$ שואפים ל-$0$.`,
        String.raw`עבור $x\to\infty$ השתמשו בצורה $f(x)=e^x(4-e^x)$: גורם אחד שואף ל-$\infty$ והשני ל-$-\infty$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$y=4$ היא אסימפטוטה אופקית`, String.raw`$y=0$ היא אסימפטוטה רק כאשר $x\to\infty$`, String.raw`$y=0$ היא אסימפטוטה רק כאשר $x\to-\infty$`, String.raw`$y=0$ היא אסימפטוטה משני הצדדים`],
        correct: 2,
      },
      short: String.raw`$x\to-\infty$: $f\to0$. $x\to\infty$: $f=e^x(4-e^x)\to-\infty$. לכן $y=0$ אסימפטוטה משמאל בלבד.`,
      full: [
        String.raw`כאשר $x\to-\infty$: $e^x\to0$ ו-$e^{2x}\to0$, ולכן $f(x)\to0$. הישר $y=0$ אסימפטוטה אופקית משמאל.`,
        String.raw`כאשר $x\to\infty$: $f(x)=e^x(4-e^x)$, כאשר $e^x\to\infty$ ו-$4-e^x\to-\infty$, ולכן $f(x)\to-\infty$. אין אסימפטוטה מימין.`,
        String.raw`המספר $4$ הוא הערך המקסימלי של הפונקציה (סעיף ג), לא אסימפטוטה.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את הערך המקסימלי של הפונקציה.`,
      hints: [String.raw`גזרו, הוציאו גורם משותף והשוו לאפס.`, String.raw`$f'(x)=4e^x-2e^{2x}=2e^x(2-e^x)$.`],
      check: { kind: 'numeric', answer: 4, verify: `4*exp(root("${D9}", 0, 2))-exp(2*root("${D9}", 0, 2))` },
      short: String.raw`$f'(x)=2e^x(2-e^x)=0\iff x=\ln2$, ו-$f(\ln2)=4\cdot2-2^2=4$.`,
      full: [
        String.raw`$f'(x)=4e^x-2e^{2x}=2e^x(2-e^x)$.`,
        String.raw`$f'(x)=0\iff e^x=2\iff x=\ln2$.`,
        String.raw`עבור $x<\ln2$: $f'>0$ (עולה); עבור $x>\ln2$: $f'<0$ (יורדת). לכן ב-$x=\ln2$ מקסימום.`,
        String.raw`$f(\ln2)=4\cdot2-2^2=4$ (כי $e^{2\ln2}=\left(e^{\ln2}\right)^2=4$).`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מצאו את שיעור ה-$y$ של נקודת הפיתול של הפונקציה.`,
      hints: [String.raw`גזרו את $f'(x)=4e^x-2e^{2x}$ והשוו לאפס.`, String.raw`$f''(x)=4e^x-4e^{2x}=4e^x(1-e^x)$.`],
      check: { kind: 'numeric', answer: 3, tol: 0.001, verify: `4*exp(root("${S9}", -1, 1))-exp(2*root("${S9}", -1, 1))` },
      short: String.raw`$f''(x)=4e^x(1-e^x)=0\iff x=0$, ו-$f(0)=4-1=3$: נקודת הפיתול $(0,3)$.`,
      full: [
        String.raw`$f''(x)=4e^x-4e^{2x}=4e^x(1-e^x)$.`,
        String.raw`$f''(x)=0\iff e^x=1\iff x=0$.`,
        String.raw`עבור $x<0$: $f''>0$ ($\cup$); עבור $x>0$: $f''<0$ ($\cap$). הקעירות מתחלפת, ולכן זו נקודת פיתול.`,
        String.raw`$f(0)=4\cdot1-1=3$. נקודת הפיתול: $(0,3)$, והיא גם נקודת החיתוך עם ציר $y$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`המשיק לגרף הפונקציה בנקודת הפיתול חותך את ציר $x$ בנקודה $B$. מצאו את שיעור ה-$x$ של $B$.`,
      hints: [String.raw`שיפוע המשיק הוא $f'$ בנקודת הפיתול. כתבו את משוואת המשיק והציבו $y=0$.`, String.raw`$f'(0)=4-2=2$, והמשיק עובר דרך $(0,3)$.`],
      check: { kind: 'numeric', answer: -1.5, tol: 0.001, verify: `root("${S9}", -1, 1)-(4*exp(root("${S9}", -1, 1))-exp(2*root("${S9}", -1, 1)))/deriv("${F9}", root("${S9}", -1, 1))` },
      short: String.raw`$f'(0)=2$, המשיק: $y=2x+3$, ו-$y=0$ נותן $x=-1.5$.`,
      full: [
        String.raw`שיפוע המשיק: $f'(0)=4e^0-2e^0=2$.`,
        String.raw`משוואת המשיק דרך $(0,3)$: $y=2x+3$.`,
        String.raw`חיתוך עם ציר $x$: $0=2x+3\Rightarrow x=-1.5$. הנקודה היא $B(-1.5,\,0)$.`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה על סמך הסעיפים הקודמים.`,
      hints: [String.raw`סמנו את הנקודות שמצאתם: $A$, נקודת המקסימום ונקודת הפיתול, ואת האסימפטוטה משמאל.`, String.raw`משמאל הגרף "נצמד" לציר $x$ מלמעלה (כי $f(x)>0$ עבור $x<\ln4$), ומימין ל-$A$ הוא יורד ל-$-\infty$.`],
      check: { kind: 'self' },
      short: String.raw`הגרף עולה מהאסימפטוטה $y=0$, עובר בפיתול $(0,3)$, מגיע למקסימום $(\ln2,4)$, יורד, חותך את ציר $x$ ב-$(\ln4,0)$ וממשיך ל-$-\infty$.`,
      full: [
        String.raw`סימן הפונקציה: $f(x)=e^x(4-e^x)>0$ עבור $x<\ln4$ ושלילית עבור $x>\ln4$.`,
        String.raw`משמאל הגרף מתקרב לציר $x$ מלמעלה; הוא עולה וקעור כלפי מעלה עד נקודת הפיתול $(0,3)$.`,
        String.raw`מ-$(0,3)$ הגרף ממשיך לעלות, אבל קעור כלפי מטה, עד המקסימום $(\ln2,\,4)$.`,
        String.raw`אחרי המקסימום הגרף יורד, חותך את ציר $x$ ב-$A(\ln4,0)$ ושואף ל-$-\infty$. ראו את שרטוט הפתרון.`,
      ],
    },
  ],
};

const F10 = '(x-1)*exp(-x/2)';
const A10 = 'root("1-(3+x)/2", -5, 5)';
const e10: Exercise = {
  id: 'c5e-10',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-second-derivative', 'calc-derivatives'],
  intro: String.raw`נתונה הפונקציה $f(x)=(x+a)\,e^{-\frac{x}{2}}$, המוגדרת לכל $x$; $a$ הוא פרמטר. ידוע כי לפונקציה יש נקודת קיצון ב-$x=3$. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-3, 9], yRange: [-13, 2], functions: [{ expr: F10, domain: [-2.5, -1], label: 'f' }] },
  solutionDiagram: { kind: 'plot', xRange: [-1, 11], yRange: [-2.2, 1], functions: [{ expr: F10, label: 'f' }], points: [{ x: 3, y: 0.4463, label: 'max' }, { x: 5, y: 0.3283, label: 'פיתול' }, { x: 1, y: 0 }] },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך הפרמטר $a$.`,
      hints: [
        String.raw`בנקודת קיצון הנגזרת מתאפסת: $f'(3)=0$. גזרו לפי כלל המכפלה; $\left(e^{-\frac x2}\right)'=-\dfrac12e^{-\frac x2}$.`,
        String.raw`$f'(x)=e^{-\frac x2}\left[1-\dfrac{x+a}{2}\right]$. הציבו $x=3$ והשוו לאפס.`,
      ],
      check: { kind: 'numeric', answer: -1, verify: A10 },
      short: String.raw`$f'(x)=e^{-\frac x2}\left[1-\dfrac{x+a}{2}\right]$; $f'(3)=0\Rightarrow\dfrac{3+a}{2}=1\Rightarrow a=-1$.`,
      full: [
        String.raw`$f'(x)=1\cdot e^{-\frac x2}+(x+a)\cdot\left(-\dfrac12\right)e^{-\frac x2}=e^{-\frac x2}\left[1-\dfrac{x+a}{2}\right]$.`,
        String.raw`$f'(3)=0$, ו-$e^{-\frac32}\ne0$, ולכן $1-\dfrac{3+a}{2}=0$.`,
        String.raw`$3+a=2\Rightarrow a=-1$. הפונקציה היא $f(x)=(x-1)e^{-\frac x2}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`הציבו את $a$ שמצאתם. מצאו את ערך הפונקציה בנקודת הקיצון וקבעו את סוג הקיצון. הקלידו את ערך הפונקציה, ודייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`אחרי ההצבה: $f'(x)=\dfrac{(3-x)}{2}e^{-\frac x2}$. מה סימן הנגזרת משני צידי $x=3$?`, String.raw`הציבו $x=3$ ב-$f(x)=(x-1)e^{-\frac x2}$.`],
      check: { kind: 'numeric', answer: 0.4462603203, tol: 0.01, verify: `(3+${A10})*exp(-3/2)` },
      short: String.raw`$f(3)=2e^{-1.5}\approx0.45$; הנגזרת עוברת מחיובית לשלילית, ולכן זו נקודת מקסימום.`,
      full: [
        String.raw`עם $a=-1$: $f'(x)=e^{-\frac x2}\left[1-\dfrac{x-1}{2}\right]=\dfrac{3-x}{2}\,e^{-\frac x2}$.`,
        String.raw`עבור $x<3$: $f'>0$ (עולה); עבור $x>3$: $f'<0$ (יורדת). לכן ב-$x=3$ נקודת מקסימום.`,
        String.raw`$f(3)=(3-1)e^{-\frac32}=2e^{-1.5}\approx0.45$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את שיעור ה-$x$ של נקודת הפיתול של הפונקציה.`,
      hints: [String.raw`גזרו את $f'(x)=\dfrac{3-x}{2}\,e^{-\frac x2}$ לפי כלל המכפלה.`, String.raw`$f''(x)=e^{-\frac x2}\left[-\dfrac12-\dfrac{3-x}{4}\right]$. כנסו את הסוגריים לשבר אחד.`],
      check: { kind: 'numeric', answer: 5, verify: 'root("exp(-x/2)*(-1/2-(3-x)/4)", 3, 8)' },
      short: String.raw`$f''(x)=\dfrac{x-5}{4}\,e^{-\frac x2}=0\iff x=5$, ו-$f''$ מחליפה שם סימן.`,
      full: [
        String.raw`$f''(x)=-\dfrac12\,e^{-\frac x2}+\dfrac{3-x}{2}\cdot\left(-\dfrac12\right)e^{-\frac x2}=e^{-\frac x2}\left[-\dfrac12-\dfrac{3-x}{4}\right]$.`,
        String.raw`$-\dfrac12-\dfrac{3-x}{4}=\dfrac{-2-3+x}{4}=\dfrac{x-5}{4}$, ולכן $f''(x)=\dfrac{x-5}{4}\,e^{-\frac x2}$.`,
        String.raw`$f''(x)=0\iff x=5$. עבור $x<5$: $f''<0$; עבור $x>5$: $f''>0$. הקעירות מתחלפת, ולכן זו נקודת פיתול: $\left(5,\ 4e^{-2.5}\right)$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`באיזה תחום הפונקציה **יורדת** וגם **קעורה כלפי מטה** ($\cap$)?`,
      hints: [String.raw`צריך שיתקיימו יחד $f'(x)<0$ ו-$f''(x)<0$.`, String.raw`$f'<0$ עבור $x>3$, ו-$f''<0$ עבור $x<5$. מהו החיתוך?`],
      check: { kind: 'choice', options: [String.raw`$x>5$`, String.raw`$x<3$`, String.raw`$x<5$`, String.raw`$3<x<5$`], correct: 3 },
      short: String.raw`יורדת: $x>3$. קעורה כלפי מטה: $x<5$. שניהם יחד: $3<x<5$.`,
      full: [
        String.raw`$f'(x)=\dfrac{3-x}{2}\,e^{-\frac x2}<0\iff x>3$: תחום הירידה.`,
        String.raw`$f''(x)=\dfrac{x-5}{4}\,e^{-\frac x2}<0\iff x<5$: תחום הקעירות כלפי מטה.`,
        String.raw`שני התנאים מתקיימים יחד עבור $3<x<5$. (עבור $x>5$ הפונקציה יורדת אבל קעורה כלפי מעלה.)`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מצאו את נקודות החיתוך של גרף הפונקציה עם הצירים, ושרטטו סקיצה של הגרף.`,
      hints: [String.raw`חיתוך עם ציר $y$: הציבו $x=0$. חיתוך עם ציר $x$: $e^{-\frac x2}$ אינו מתאפס.`, String.raw`עבור $x>1$ הפונקציה חיובית. בדקו בהצבה (למשל $x=10$, $x=20$) מה קורה לערכים כאשר $x$ גדל.`],
      check: { kind: 'self' },
      short: String.raw`חיתוכים: $(0,-1)$ ו-$(1,0)$. הגרף עולה עד המקסימום $(3,\,2e^{-1.5})$, יורד, ומחליף קעירות ב-$x=5$.`,
      full: [
        String.raw`ציר $y$: $f(0)=(0-1)e^0=-1$, הנקודה $(0,-1)$.`,
        String.raw`ציר $x$: $(x-1)e^{-\frac x2}=0\iff x=1$, הנקודה $(1,0)$.`,
        String.raw`עבור $x<1$ הפונקציה שלילית, ועבור $x>1$ חיובית.`,
        String.raw`הגרף עולה עבור $x<3$ עד המקסימום $(3,\,0.45)$ ויורד עבור $x>3$; קעור כלפי מטה עד $x=5$ וקעור כלפי מעלה אחריו.`,
        String.raw`עבור $x>3$ הפונקציה יורדת ונשארת חיובית; הצבה מראה שהערכים הולכים וקטנים ($f(10)\approx0.06$, $f(20)\approx0.0009$). ראו את שרטוט הפתרון.`,
      ],
    },
  ],
};

const F11 = 'exp(2*x)/(exp(x)-1)';
const D11 = 'exp(2*x)*(exp(x)-2)/(exp(x)-1)^2';
const e11: Exercise = {
  id: 'c5e-11',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-derivatives', 'calc-foundations'],
  intro: String.raw`נתונה הפונקציה $f(x)=\dfrac{e^{2x}}{e^x-1}$. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-4, 2.6], yRange: [-8, 12], functions: [{ expr: F11, domain: [1.6, 2.3], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 2.6],
    yRange: [-8, 12],
    functions: [{ expr: F11, domain: [-4, -0.02] }, { expr: F11, domain: [0.02, 2.6], label: 'f' }, { expr: '4', dashed: true }],
    asymptotes: [{ x: 0 }, { y: 0 }],
    points: [{ x: 0.6931, y: 4, label: 'min' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו תחום ההגדרה של הפונקציה?`,
      hints: [String.raw`המכנה חייב להיות שונה מאפס.`, String.raw`מתי $e^x=1$?`],
      check: { kind: 'choice', options: [String.raw`$x\ne1$`, String.raw`$x>0$`, String.raw`$x\ne0$`, String.raw`כל $x$`], correct: 2 },
      short: String.raw`$e^x-1\ne0\iff e^x\ne1\iff x\ne0$.`,
      full: [
        String.raw`המונה $e^{2x}$ מוגדר לכל $x$. התנאי היחיד: $e^x-1\ne0$.`,
        String.raw`$e^x=1\iff x=0$, ולכן תחום ההגדרה הוא $x\ne0$.`,
        String.raw`שימו לב: עבור $x<0$ המכנה שלילי אבל הפונקציה מוגדרת (אין כאן שורש או $\ln$).`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהן האסימפטוטות של גרף הפונקציה המקבילות לצירים?`,
      hints: [
        String.raw`אנכית: בדקו מה קורה כאשר $x\to0$. אופקית: בדקו בנפרד $x\to-\infty$ ו-$x\to\infty$.`,
        String.raw`כאשר $x\to-\infty$ המונה שואף ל-$0$ והמכנה ל-$-1$. כאשר $x\to\infty$ חלקו מונה ומכנה ב-$e^x$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$x=0$ ו-$y=0$`, String.raw`$x=0$ בלבד`, String.raw`$x=0$ ו-$y=1$`, String.raw`$x=1$ ו-$y=0$`], correct: 0 },
      short: String.raw`$x\to0$: מונה $\to1$, מכנה $\to0$, לכן $x=0$ אנכית. $x\to-\infty$: $f\to\dfrac{0}{-1}=0$, לכן $y=0$ אופקית (משמאל).`,
      full: [
        String.raw`כאשר $x\to0$: המונה שואף ל-$1$ והמכנה ל-$0$, ולכן $f(x)\to\pm\infty$. הישר $x=0$ (ציר $y$) אסימפטוטה אנכית.`,
        String.raw`כאשר $x\to-\infty$: $e^{2x}\to0$ ו-$e^x-1\to-1$, ולכן $f(x)\to0$. הישר $y=0$ אסימפטוטה אופקית משמאל.`,
        String.raw`כאשר $x\to\infty$: $f(x)=\dfrac{e^x}{1-e^{-x}}$, המונה שואף ל-$\infty$ והמכנה ל-$1$, ולכן $f(x)\to\infty$. אין אסימפטוטה אופקית מימין.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה נקודת קיצון אחת. מצאו את ערך הפונקציה בנקודה זו.`,
      hints: [
        String.raw`גזרו לפי כלל המנה והוציאו $e^{2x}$ כגורם משותף במונה.`,
        String.raw`$f'(x)=\dfrac{e^{2x}(e^x-2)}{(e^x-1)^2}$. מתי המונה מתאפס?`,
      ],
      check: { kind: 'numeric', answer: 4, verify: `exp(2*root("${D11}", 0.3, 2))/(exp(root("${D11}", 0.3, 2))-1)` },
      short: String.raw`$f'(x)=\dfrac{e^{2x}(e^x-2)}{(e^x-1)^2}=0\iff x=\ln2$, ו-$f(\ln2)=\dfrac{4}{2-1}=4$ (מינימום).`,
      full: [
        String.raw`$f'(x)=\dfrac{2e^{2x}(e^x-1)-e^{2x}\cdot e^x}{(e^x-1)^2}=\dfrac{e^{2x}\left(2e^x-2-e^x\right)}{(e^x-1)^2}=\dfrac{e^{2x}(e^x-2)}{(e^x-1)^2}$.`,
        String.raw`$e^{2x}>0$, ולכן $f'(x)=0\iff e^x=2\iff x=\ln2$ (נמצא בתחום ההגדרה).`,
        String.raw`$f(\ln2)=\dfrac{2^2}{2-1}=4$.`,
        String.raw`עבור $0<x<\ln2$: $f'<0$; עבור $x>\ln2$: $f'>0$. לכן $(\ln2,\,4)$ היא נקודת מינימום.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מהם תחומי הירידה של הפונקציה?`,
      hints: [String.raw`המכנה של $f'$ חיובי וגם $e^{2x}>0$, ולכן הסימן של $f'$ נקבע לפי $e^x-2$.`, String.raw`אל תשכחו שהפונקציה אינה מוגדרת ב-$x=0$: כותבים את תחומי הירידה משני צידי האסימפטוטה בנפרד.`],
      check: { kind: 'choice', options: [String.raw`$x<\ln2$`, String.raw`$0<x<\ln2$ בלבד`, String.raw`$x>\ln2$`, String.raw`$x<0$ או $0<x<\ln2$`], correct: 3 },
      short: String.raw`$f'(x)<0\iff e^x<2\iff x<\ln2$, ובלי $x=0$: יורדת עבור $x<0$ ועבור $0<x<\ln2$.`,
      full: [
        String.raw`$f'(x)=\dfrac{e^{2x}(e^x-2)}{(e^x-1)^2}$. הגורמים $e^{2x}$ ו-$(e^x-1)^2$ חיוביים בתחום ההגדרה.`,
        String.raw`$f'(x)<0\iff e^x<2\iff x<\ln2$.`,
        String.raw`ב-$x=0$ הפונקציה אינה מוגדרת, ולכן תחומי הירידה הם $x<0$ או $0<x<\ln2$. תחום העלייה: $x>\ln2$.`,
        String.raw`הכתיבה "$x<\ln2$" אינה מדויקת, כי היא כוללת את $x=0$ שאינו בתחום.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`עבור אילו ערכי $k$ למשוואה $f(x)=k$ **אין** פתרון?`,
      hints: [
        String.raw`מצאו אילו ערכים הפונקציה מקבלת בכל ענף: עבור $x<0$ ועבור $x>0$.`,
        String.raw`עבור $x<0$ הפונקציה שלילית ויורדת מ-$0$ (לא כולל) ל-$-\infty$. עבור $x>0$ הערך הקטן ביותר הוא המינימום.`,
      ],
      check: { kind: 'choice', options: [String.raw`$0<k<4$`, String.raw`$0\le k<4$`, String.raw`$k<4$`, String.raw`$0\le k\le4$`], correct: 1 },
      short: String.raw`עבור $x<0$ מתקבלים כל הערכים $y<0$, ועבור $x>0$ כל הערכים $y\ge4$. לכן אין פתרון כאשר $0\le k<4$.`,
      full: [
        String.raw`ענף שמאלי ($x<0$): מונה חיובי ומכנה שלילי, ולכן $f<0$. הפונקציה יורדת מהאסימפטוטה $y=0$ (שאינה מושגת) אל $-\infty$ ליד $x=0$. מתקבלים כל הערכים $y<0$.`,
        String.raw`ענף ימני ($x>0$): הפונקציה יורדת מ-$+\infty$ עד המינימום $4$ ואז עולה ל-$\infty$. מתקבלים כל הערכים $y\ge4$.`,
        String.raw`לכן למשוואה $f(x)=k$ אין פתרון כאשר $0\le k<4$.`,
        String.raw`$k=0$ כלול (המונה $e^{2x}$ אינו מתאפס), ו-$k=4$ אינו כלול (מתקבל במינימום).`,
      ],
    },
    {
      label: 'ו',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה.`,
      hints: [String.raw`שרטטו קודם את האסימפטוטות וסמנו את נקודת המינימום.`, String.raw`לגרף שני ענפים: אחד מתחת לציר $x$ (עבור $x<0$) ואחד מעל הישר $y=4$ או עליו (עבור $x>0$).`],
      check: { kind: 'self' },
      short: String.raw`שני ענפים: משמאל לציר $y$ הגרף שלילי ויורד מ-$y=0$ ל-$-\infty$; מימין הוא יורד מ-$+\infty$ למינימום $(\ln2,4)$ ואז עולה.`,
      full: [
        String.raw`אסימפטוטות: $x=0$ (אנכית) ו-$y=0$ (אופקית, משמאל). אין חיתוך עם הצירים: $e^{2x}\ne0$ ו-$x=0$ אינו בתחום.`,
        String.raw`ענף שמאלי: מתקרב לציר $x$ מלמטה כאשר $x\to-\infty$, ויורד ל-$-\infty$ כאשר $x\to0^-$.`,
        String.raw`ענף ימני: יורד מ-$+\infty$ ליד $x=0^+$ עד המינימום $(\ln2,\,4)$, ואז עולה ל-$\infty$.`,
        String.raw`ראו את שרטוט הפתרון (הישר המקווקו $y=4$ עובר דרך נקודת המינימום).`,
      ],
    },
  ],
};

const F12 = 'x*exp(-x^2/2)';
const D12 = '(1-x^2)*exp(-x^2/2)';
const e12: Exercise = {
  id: 'c5e-12',
  level: 3,
  topicId: T,
  subtopicIds: ['calc-investigation', 'calc-second-derivative', 'calc-function-relations', 'calc-foundations'],
  intro: String.raw`נתונה הפונקציה $f(x)=x\,e^{-\frac{x^2}{2}}$, המוגדרת לכל $x$. ${WINDOW}`,
  diagram: { kind: 'plot', xRange: [-4, 4], yRange: [-1, 1], functions: [{ expr: F12, domain: [2.6, 3.8], label: 'f' }] },
  solutionDiagram: {
    kind: 'plot',
    xRange: [-4, 4],
    yRange: [-1, 1],
    functions: [{ expr: F12, label: 'f' }],
    points: [{ x: 1, y: 0.6065, label: 'max' }, { x: -1, y: -0.6065, label: 'min' }, { x: 1.7321, y: 0.3865, label: 'פיתול' }, { x: -1.7321, y: -0.3865, label: 'פיתול' }, { x: 0, y: 0, label: 'פיתול' }],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו כי הפונקציה אי-זוגית.`,
      hints: [String.raw`פונקציה אי-זוגית מקיימת $f(-x)=-f(x)$ לכל $x$ בתחום.`, String.raw`הציבו $-x$ במקום $x$; שימו לב ש-$(-x)^2=x^2$.`],
      check: { kind: 'self' },
      short: String.raw`$f(-x)=(-x)e^{-\frac{(-x)^2}{2}}=-x\,e^{-\frac{x^2}{2}}=-f(x)$.`,
      full: [
        String.raw`תחום ההגדרה הוא כל $x$, ולכן הוא סימטרי ביחס ל-$0$.`,
        String.raw`$f(-x)=(-x)\cdot e^{-\frac{(-x)^2}{2}}=-x\cdot e^{-\frac{x^2}{2}}=-f(x)$.`,
        String.raw`לכן הפונקציה אי-זוגית, והגרף שלה סימטרי ביחס לראשית הצירים.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את ערך הפונקציה בנקודת המקסימום שלה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`גזרו לפי כלל המכפלה; $\left(e^{-\frac{x^2}{2}}\right)'=-x\,e^{-\frac{x^2}{2}}$.`,
        String.raw`$f'(x)=(1-x^2)e^{-\frac{x^2}{2}}$. הנגזרת מתאפסת ב-$x=\pm1$; קבעו איזו מהן מקסימום.`,
      ],
      check: { kind: 'numeric', answer: 0.6065306597, tol: 0.01, verify: `root("${D12}", 0, 2)*exp(-root("${D12}", 0, 2)^2/2)` },
      short: String.raw`$f'(x)=(1-x^2)e^{-\frac{x^2}{2}}$; מקסימום ב-$x=1$: $f(1)=e^{-0.5}=\dfrac{1}{\sqrt e}\approx0.61$.`,
      full: [
        String.raw`$f'(x)=1\cdot e^{-\frac{x^2}{2}}+x\cdot(-x)e^{-\frac{x^2}{2}}=(1-x^2)e^{-\frac{x^2}{2}}$.`,
        String.raw`$f'(x)=0\iff x=\pm1$.`,
        String.raw`סימן הנגזרת כסימן $1-x^2$: שלילית עבור $x<-1$, חיובית עבור $-1<x<1$, שלילית עבור $x>1$.`,
        String.raw`לכן ב-$x=1$ מקסימום, $f(1)=e^{-\frac12}\approx0.61$, וב-$x=-1$ מינימום, $f(-1)=-e^{-\frac12}$ (מתאים לאי-זוגיות).`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`לפונקציה שלוש נקודות פיתול. מצאו את שיעור ה-$x$ של **הימנית** מביניהן. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [String.raw`גזרו את $f'(x)=(1-x^2)e^{-\frac{x^2}{2}}$ לפי כלל המכפלה.`, String.raw`$f''(x)=(x^3-3x)e^{-\frac{x^2}{2}}=x(x^2-3)e^{-\frac{x^2}{2}}$.`],
      check: { kind: 'numeric', answer: 1.732050808, tol: 0.01, verify: 'root("(-2*x-x*(1-x^2))*exp(-x^2/2)", 1, 3)' },
      short: String.raw`$f''(x)=x(x^2-3)e^{-\frac{x^2}{2}}=0\iff x=0,\ \pm\sqrt3$; הימנית: $x=\sqrt3\approx1.73$.`,
      full: [
        String.raw`$f''(x)=-2x\cdot e^{-\frac{x^2}{2}}+(1-x^2)\cdot(-x)e^{-\frac{x^2}{2}}=\left(x^3-3x\right)e^{-\frac{x^2}{2}}=x(x^2-3)e^{-\frac{x^2}{2}}$.`,
        String.raw`$f''(x)=0\iff x=0$ או $x=\pm\sqrt3$.`,
        String.raw`סימן $f''$: שלילית עבור $x<-\sqrt3$, חיובית עבור $-\sqrt3<x<0$, שלילית עבור $0<x<\sqrt3$, חיובית עבור $x>\sqrt3$.`,
        String.raw`הסימן מתחלף בכל אחת משלוש הנקודות, ולכן כולן נקודות פיתול. הימנית: $x=\sqrt3\approx1.73$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`נסמן $g(x)=f'(x)$. באילו תחומים הפונקציה $g(x)$ **יורדת**?`,
      hints: [String.raw`$g$ יורדת כאשר $g'(x)<0$, ו-$g'(x)=f''(x)$.`, String.raw`השתמשו בטבלת הסימנים של $f''(x)=x(x^2-3)e^{-\frac{x^2}{2}}$ מסעיף ג.`],
      check: {
        kind: 'choice',
        options: [String.raw`$x<-1$ או $x>1$`, String.raw`$x<-\sqrt3$ או $0<x<\sqrt3$`, String.raw`$-\sqrt3<x<0$ או $x>\sqrt3$`, String.raw`$-1<x<1$`],
        correct: 1,
      },
      short: String.raw`$g'=f''<0$ עבור $x<-\sqrt3$ או $0<x<\sqrt3$: אלה התחומים שבהם $f$ קעורה כלפי מטה.`,
      full: [
        String.raw`$g'(x)=f''(x)$, ולכן $g$ יורדת בדיוק בתחומים שבהם $f''(x)<0$, כלומר שבהם $f$ קעורה כלפי מטה.`,
        String.raw`לפי סעיף ג: $f''(x)<0$ עבור $x<-\sqrt3$ או $0<x<\sqrt3$.`,
        String.raw`התחומים $x<-1$ או $x>1$ הם התחומים שבהם $f$ עצמה יורדת ($f'<0$), לא התחומים שבהם $f'$ יורדת.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`שרטטו סקיצה של גרף הפונקציה $f(x)$, והסבירו כמה פתרונות יש למשוואה $f(x)=\dfrac12$.`,
      hints: [String.raw`חקרו את החצי הימני ($x\ge0$) והשלימו את השמאלי בעזרת הסימטריה ביחס לראשית.`, String.raw`עבור $x>0$ הפונקציה חיובית: עולה מ-$0$ עד המקסימום ואז יורדת ונשארת חיובית. השוו את $\dfrac12$ לערך המקסימלי.`],
      check: { kind: 'self' },
      short: String.raw`הגרף עובר בראשית, מקסימום $(1,\,e^{-0.5})$, מינימום $(-1,\,-e^{-0.5})$. מכיוון ש-$0<\dfrac12<e^{-0.5}\approx0.61$, למשוואה שני פתרונות.`,
      full: [
        String.raw`חיתוך עם הצירים: רק בראשית $(0,0)$, כי $e^{-\frac{x^2}{2}}\ne0$. עבור $x>0$ הפונקציה חיובית, ועבור $x<0$ שלילית.`,
        String.raw`עבור $x\ge0$: הגרף עולה מ-$(0,0)$ עד המקסימום $(1,\,0.61)$, ואז יורד ונשאר חיובי; ב-$x=\sqrt3$ הקעירות מתחלפת.`,
        String.raw`עבור $x<0$ משלימים לפי הסימטריה ביחס לראשית: מינימום $(-1,\,-0.61)$ ופיתול ב-$x=-\sqrt3$.`,
        String.raw`המשוואה $f(x)=\dfrac12$: עבור $x\le0$ אין פתרון ($f\le0$). עבור $0<x<1$ הפונקציה עולה מ-$0$ ל-$0.61$ ועוברת פעם אחת דרך $\dfrac12$.`,
        String.raw`עבור $x>1$ הפונקציה יורדת מ-$0.61$ ומקבלת ערכים קטנים מ-$\dfrac12$ (למשל $f(2)=2e^{-2}\approx0.27$), ולכן עוברת שוב דרך $\dfrac12$ פעם אחת. בסך הכול שני פתרונות.`,
      ],
    },
  ],
};

export const calc582InvestigateExp: ExerciseSet = {
  id: 'calc582-investigate-exp',
  questionnaire: '35582',
  title: 'חקירת פונקציה מעריכית',
  topicIds: ['differential-integral'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
