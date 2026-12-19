import type { DiagramSpec, Exercise, ExerciseSet, Pt } from './types';

/**
 * סט: משמעויות גאומטריות (שאלון 35582, שאלה 3).
 * המשמעות הגאומטרית של הפעולות, מרחקים וזוויות במישור גאוס, ומקומות גאומטריים.
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * בשרטוט השאלה מסומנים רק המספרים הנתונים; מקום גאומטרי או נקודה שמבקשים למצוא מופיעים רק בשרטוט הפתרון.
 */

const T = 'complex-numbers';
const ARI = 'complex-arithmetic';
const GAU = 'complex-gauss-demoivre';
const GEO = 'complex-geometry';

/** שרטוט פתרון במישור גאוס עם צירים, לצורות שאינן סביב הראשית. */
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
  id: 'cxg-1',
  level: 1,
  topicId: T,
  subtopicIds: [GEO],
  intro: String.raw`במישור גאוס מסומנות הנקודות המייצגות את המספרים $z_1=-2+3i$ ו-$z_2=4-5i$ (ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [
      { re: -2, im: 3, label: 'z₁' },
      { re: 4, im: -5, label: 'z₂' },
    ],
    range: 6,
  },
  solutionDiagram: plane([-3, 5], [-6, 4], {
    points: { 'z₁': [-2, 3], 'z₂': [4, -5] },
    segments: [{ from: 'z₁', to: 'z₂', label: '|z₁−z₂|', accent: true }],
    dots: ['z₁', 'z₂'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את המרחק בין שתי הנקודות.`,
      hints: [
        String.raw`המרחק בין הנקודות המייצגות את $z_1$ ואת $z_2$ במישור גאוס שווה ל-$|z_1-z_2|$.`,
        String.raw`חשבו תחילה את ההפרש $z_1-z_2$, ואז את הערך המוחלט שלו: $|a+bi|=\sqrt{a^2+b^2}$.`,
      ],
      check: { kind: 'numeric', answer: 10, verify: 'abs((-2+3i)-(4-5i))' },
      short: String.raw`המרחק הוא $|z_1-z_2|=|-6+8i|=\sqrt{36+64}=10$.`,
      full: [
        String.raw`המשמעות הגאומטרית של $|z_1-z_2|$ היא המרחק בין הנקודות המייצגות את $z_1$ ואת $z_2$.`,
        String.raw`מחשבים את ההפרש: $z_1-z_2=(-2-4)+(3-(-5))i=-6+8i$.`,
        String.raw`מחשבים ערך מוחלט: $|-6+8i|=\sqrt{(-6)^2+8^2}=\sqrt{100}=10$.`,
        String.raw`המרחק בין הנקודות הוא $10$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cxg-2',
  level: 1,
  topicId: T,
  subtopicIds: [GEO],
  intro: String.raw`נתון מספר מרוכב $z\neq 0$, ונתון $w=i\cdot z$. בשרטוט מסומן לדוגמה המספר $z=4+i$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 4, im: 1, label: 'z', vector: true }],
    range: 5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 4, im: 1, label: 'z', vector: true },
      { re: -1, im: 4, label: 'i·z', vector: true },
    ],
    range: 5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`איזו פעולה גאומטרית מעבירה את הנקודה המייצגת את $z$ אל הנקודה המייצגת את $w$?`,
      hints: [
        String.raw`נסו על הדוגמה: חשבו את $i\cdot(4+i)$ וסמנו את התוצאה במישור גאוס. מה קרה לאורך הווקטור ומה קרה לכיוונו?`,
        String.raw`בכפל מספרים מרוכבים הערכים המוחלטים מוכפלים והארגומנטים מתחברים. מהם הערך המוחלט והארגומנט של $i$?`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`סיבוב ב-$90^\circ$ סביב הראשית, עם כיוון השעון`,
          String.raw`סיבוב ב-$90^\circ$ סביב הראשית, נגד כיוון השעון`,
          String.raw`שיקוף ביחס לציר המדומה`,
          String.raw`שיקוף ביחס לישר $y=x$`,
        ],
        correct: 1,
      },
      short: String.raw`$|i|=1$ ו-$\arg i=90^\circ$, לכן הכפל ב-$i$ שומר על המרחק מהראשית ומוסיף $90^\circ$ לארגומנט: סיבוב ב-$90^\circ$ נגד כיוון השעון.`,
      full: [
        String.raw`בכפל מספרים מרוכבים: $|i\cdot z|=|i|\cdot|z|$ ו-$\arg(i\cdot z)=\arg i+\arg z$.`,
        String.raw`$|i|=1$, לכן $|w|=|z|$: המרחק מהראשית לא משתנה.`,
        String.raw`$\arg i=90^\circ$, לכן $\arg w=\arg z+90^\circ$: הווקטור מסתובב ב-$90^\circ$ בכיוון החיובי, כלומר נגד כיוון השעון.`,
        String.raw`בדיקה על הדוגמה: $i(4+i)=4i+i^2=-1+4i$. הנקודה $(4,1)$ עברה ל-$(-1,4)$, וזה אכן סיבוב ב-$90^\circ$ נגד כיוון השעון (שיקוף ב-$y=x$ היה נותן $(1,4)$).`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cxg-3',
  level: 1,
  topicId: T,
  subtopicIds: [GEO],
  intro: String.raw`נתון המקום הגאומטרי של כל המספרים המרוכבים $z$ המקיימים $|z-2+3i|=4$.`,
  diagram: { kind: 'complex', points: [], range: 8 },
  solutionDiagram: plane([-3, 7], [-8, 2], {
    points: { C: [2, -3], P: [6, -3] },
    circles: [{ center: 'C', radius: 4 }],
    segments: [{ from: 'C', to: 'P', label: '4', accent: true }],
    labels: [{ at: 'C', text: '2−3i', dy: 16 }],
    hideNames: ['C', 'P'],
    dots: ['C'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו המקום הגאומטרי במישור גאוס?`,
      hints: [
        String.raw`כתבו את התנאי בצורה $|z-a|=r$. שימו לב לסימנים: $z-2+3i=z-(\,\cdot\,)$.`,
        String.raw`$|z-a|$ הוא המרחק בין $z$ ל-$a$. מהו אוסף כל הנקודות שמרחקן מנקודה קבועה שווה למספר קבוע?`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`מעגל שמרכזו $(-2,3)$ ורדיוסו $4$`,
          String.raw`מעגל שמרכזו $(2,-3)$ ורדיוסו $16$`,
          String.raw`מעגל שמרכזו $(2,-3)$ ורדיוסו $4$`,
          String.raw`מעגל שמרכזו $(2,3)$ ורדיוסו $4$`,
        ],
        correct: 2,
      },
      short: String.raw`$|z-(2-3i)|=4$: כל הנקודות שמרחקן מ-$2-3i$ הוא $4$, כלומר מעגל שמרכזו $(2,-3)$ ורדיוסו $4$.`,
      full: [
        String.raw`כותבים את התנאי בצורה $|z-a|=r$: $z-2+3i=z-(2-3i)$, לכן התנאי הוא $|z-(2-3i)|=4$.`,
        String.raw`$|z-(2-3i)|$ הוא המרחק בין הנקודה המייצגת את $z$ לנקודה $(2,-3)$.`,
        String.raw`כל הנקודות שמרחקן מ-$(2,-3)$ שווה ל-$4$ יוצרות מעגל שמרכזו $(2,-3)$ ורדיוסו $4$.`,
        String.raw`בדרך אלגברית: מציבים $z=x+yi$ ומקבלים $\sqrt{(x-2)^2+(y+3)^2}=4$, כלומר $(x-2)^2+(y+3)^2=16$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cxg-4',
  level: 1,
  topicId: T,
  subtopicIds: [GEO],
  intro: String.raw`נתונים המספרים $z_1=3+i$ ו-$z_2=1+2i$. $O$ היא ראשית הצירים (ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 3, im: 1, label: 'z₁', vector: true },
      { re: 1, im: 2, label: 'z₂', vector: true },
    ],
    range: 4,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את גודל הזווית $\angle z_1Oz_2$ שבין שני הווקטורים (במעלות).`,
      hints: [
        String.raw`בחילוק מספרים מרוכבים הארגומנטים מתחסרים: $\arg\dfrac{z_2}{z_1}=\arg z_2-\arg z_1$.`,
        String.raw`חשבו את המנה $\dfrac{z_2}{z_1}$ (כפל בצמוד של המכנה) ומצאו את הארגומנט שלה.`,
      ],
      check: { kind: 'numeric', answer: 45, verify: 'arg((1+2i)/(3+i))*180/pi' },
      short: String.raw`$\dfrac{z_2}{z_1}=\dfrac{1+2i}{3+i}=\dfrac{1}{2}+\dfrac{1}{2}i$, והארגומנט שלו $45^\circ$. לכן הזווית היא $45^\circ$.`,
      full: [
        String.raw`הזווית בין הווקטורים היא הפרש הארגומנטים, $\arg z_2-\arg z_1$, והוא שווה ל-$\arg\dfrac{z_2}{z_1}$.`,
        String.raw`מחשבים: $\dfrac{1+2i}{3+i}=\dfrac{(1+2i)(3-i)}{(3+i)(3-i)}=\dfrac{3-i+6i-2i^2}{10}=\dfrac{5+5i}{10}=\dfrac{1}{2}+\dfrac{1}{2}i$.`,
        String.raw`המנה נמצאת ברביע הראשון ו-$\tan\theta=\dfrac{1/2}{1/2}=1$, לכן $\theta=45^\circ$.`,
        String.raw`$\angle z_1Oz_2=45^\circ$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cxg-5',
  level: 2,
  topicId: T,
  subtopicIds: [GEO, ARI],
  intro: String.raw`נתונים המספרים $z_1=4+2i$ ו-$z_2=1+3i$. הראשית $O$ והנקודות המייצגות את $z_1$ ואת $z_2$ הן שלושה קודקודים של מקבילית, שבה $Oz_1$ ו-$Oz_2$ הן צלעות סמוכות (בשרטוט מוצגות שתי הצלעות).`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 4, im: 2, label: 'z₁', vector: true },
      { re: 1, im: 3, label: 'z₂', vector: true },
    ],
    range: 6,
  },
  solutionDiagram: plane([-1, 6], [-1, 6], {
    points: { O: [0, 0], 'z₁': [4, 2], 'z₁+z₂': [5, 5], 'z₂': [1, 3] },
    polygons: [['O', 'z₁', 'z₁+z₂', 'z₂']],
    segments: [
      { from: 'O', to: 'z₁+z₂', accent: true },
      { from: 'z₁', to: 'z₂', dashed: true },
    ],
    dots: ['z₁', 'z₂', 'z₁+z₂'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את אורך האלכסון של המקבילית היוצא מהראשית.`,
      hints: [
        String.raw`לפי כלל המקבילית, הקודקוד הרביעי מייצג את הסכום $z_1+z_2$.`,
        String.raw`אורך האלכסון היוצא מהראשית הוא $|z_1+z_2|$.`,
      ],
      check: { kind: 'numeric', answer: 7.07106781, tol: 0.006, verify: 'abs((4+2i)+(1+3i))' },
      short: String.raw`הקודקוד הרביעי הוא $z_1+z_2=5+5i$, ואורך האלכסון $|5+5i|=5\sqrt{2}\approx 7.07$.`,
      full: [
        String.raw`חיבור מספרים מרוכבים הוא חיבור וקטורים: הקודקוד הרביעי של המקבילית מייצג את $z_1+z_2$.`,
        String.raw`$z_1+z_2=(4+1)+(2+3)i=5+5i$.`,
        String.raw`אורך האלכסון: $|5+5i|=\sqrt{25+25}=\sqrt{50}=5\sqrt{2}\approx 7.07$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את אורך האלכסון השני של המקבילית.`,
      hints: [
        String.raw`האלכסון השני מחבר את הנקודות המייצגות את $z_1$ ואת $z_2$.`,
        String.raw`המרחק בין שתי נקודות במישור גאוס הוא הערך המוחלט של ההפרש: $|z_1-z_2|$.`,
      ],
      check: { kind: 'numeric', answer: 3.16227766, tol: 0.006, verify: 'abs((4+2i)-(1+3i))' },
      short: String.raw`$|z_1-z_2|=|3-i|=\sqrt{10}\approx 3.16$.`,
      full: [
        String.raw`האלכסון השני מחבר את $z_1$ עם $z_2$, ואורכו $|z_1-z_2|$.`,
        String.raw`$z_1-z_2=(4-1)+(2-3)i=3-i$.`,
        String.raw`$|3-i|=\sqrt{9+1}=\sqrt{10}\approx 3.16$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המקבילית.`,
      hints: [
        String.raw`שטח מקבילית שווה למכפלת שתי צלעות סמוכות בסינוס הזווית שביניהן.`,
        String.raw`אורכי הצלעות הם $|z_1|$ ו-$|z_2|$. את הזווית שביניהן מוצאים מהארגומנט של המנה $\dfrac{z_2}{z_1}$.`,
        String.raw`$\dfrac{z_2}{z_1}=\dfrac{(1+3i)(4-2i)}{20}$. פשטו ומצאו את הארגומנט.`,
      ],
      check: { kind: 'numeric', answer: 10, verify: 'abs(4+2i)*abs(1+3i)*sin(arg((1+3i)/(4+2i)))' },
      short: String.raw`$\dfrac{z_2}{z_1}=\dfrac{1}{2}+\dfrac{1}{2}i$, לכן הזווית בין הצלעות $45^\circ$, והשטח $\sqrt{20}\cdot\sqrt{10}\cdot\sin 45^\circ=10$.`,
      full: [
        String.raw`אורכי הצלעות: $|z_1|=\sqrt{16+4}=\sqrt{20}$, $|z_2|=\sqrt{1+9}=\sqrt{10}$.`,
        String.raw`הזווית בין הצלעות היא $\arg\dfrac{z_2}{z_1}$: $\dfrac{1+3i}{4+2i}=\dfrac{(1+3i)(4-2i)}{20}=\dfrac{4-2i+12i+6}{20}=\dfrac{10+10i}{20}=\dfrac{1}{2}+\dfrac{1}{2}i$.`,
        String.raw`הארגומנט של $\dfrac{1}{2}+\dfrac{1}{2}i$ הוא $45^\circ$.`,
        String.raw`שטח המקבילית: $S=|z_1|\cdot|z_2|\cdot\sin 45^\circ=\sqrt{20}\cdot\sqrt{10}\cdot\dfrac{\sqrt{2}}{2}=\sqrt{200}\cdot\dfrac{\sqrt{2}}{2}=\dfrac{\sqrt{400}}{2}=10$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cxg-6',
  level: 2,
  topicId: T,
  subtopicIds: [GEO],
  intro: String.raw`נתונים המספרים $a=1+2i$ ו-$b=5-2i$ (ראו שרטוט). נתון המקום הגאומטרי של כל המספרים המרוכבים $z$ המקיימים $|z-a|=|z-b|$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 1, im: 2, label: 'a' },
      { re: 5, im: -2, label: 'b' },
    ],
    range: 6,
  },
  solutionDiagram: plane([-1, 7], [-4, 4], {
    points: { a: [1, 2], b: [5, -2], O: [0, 0], P: [0, -3], Q: [6.5, 3.5], H: [1.5, -1.5], M: [3, 0] },
    segments: [
      { from: 'a', to: 'b', dashed: true },
      { from: 'P', to: 'Q', accent: true },
      { from: 'O', to: 'H', dashed: true },
    ],
    angles: [{ at: 'H', from: 'O', to: 'Q', right: true }],
    labels: [{ at: 'Q', text: 'y=x−3', dx: -34, dy: -6 }],
    hideNames: ['P', 'Q', 'M'],
    dots: ['a', 'b', 'H', 'M'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו המקום הגאומטרי?`,
      hints: [
        String.raw`$|z-a|$ הוא המרחק בין $z$ ל-$a$, ו-$|z-b|$ הוא המרחק בין $z$ ל-$b$.`,
        String.raw`מהו אוסף כל הנקודות שנמצאות במרחקים שווים משתי נקודות נתונות?`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`האנך האמצעי לקטע $ab$`,
          String.raw`מעגל שהקטע $ab$ הוא קוטר שלו`,
          String.raw`הישר העובר דרך הנקודות $a$ ו-$b$`,
          String.raw`מעגל שמרכזו באמצע הקטע $ab$ ורדיוסו $|a-b|$`,
        ],
        correct: 0,
      },
      short: String.raw`הנקודות שמרחקן מ-$a$ שווה למרחקן מ-$b$ הן נקודות האנך האמצעי לקטע $ab$.`,
      full: [
        String.raw`התנאי $|z-a|=|z-b|$ אומר: המרחק של $z$ מ-$a$ שווה למרחק של $z$ מ-$b$.`,
        String.raw`לפי משפט מגאומטריה, כל הנקודות שנמצאות במרחקים שווים מקצות קטע נמצאות על האנך האמצעי לקטע, וכל נקודה על האנך האמצעי מקיימת זאת.`,
        String.raw`לכן המקום הגאומטרי הוא האנך האמצעי לקטע $ab$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את המספר הממשי $z$ הנמצא על המקום הגאומטרי.`,
      hints: [
        String.raw`הציבו $z=x+yi$ בתנאי, העלו בריבוע ופשטו כדי לקבל את משוואת הישר.`,
        String.raw`מספר ממשי נמצא על הציר הממשי, כלומר $y=0$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'root("abs(x-(1+2i))-abs(x-(5-2i))", 0, 10)' },
      short: String.raw`משוואת המקום הגאומטרי היא $y=x-3$; עבור $y=0$ מקבלים $z=3$.`,
      full: [
        String.raw`מציבים $z=x+yi$: $(x-1)^2+(y-2)^2=(x-5)^2+(y+2)^2$.`,
        String.raw`פותחים: $x^2-2x+1+y^2-4y+4=x^2-10x+25+y^2+4y+4$.`,
        String.raw`מפשטים: $8x-8y-24=0$, כלומר $y=x-3$.`,
        String.raw`מספר ממשי מקיים $y=0$, לכן $x=3$ ו-$z=3$. (זו גם נקודת האמצע של הקטע $ab$: $\dfrac{a+b}{2}=3$.)`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מבין כל המספרים $z$ שעל המקום הגאומטרי, מהו הערך המוחלט $|z|$ הקטן ביותר? דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$|z|$ הוא המרחק של $z$ מהראשית. מחפשים את הנקודה על הישר הקרובה ביותר לראשית.`,
        String.raw`המרחק הקצר ביותר מנקודה לישר הוא אורך האנך. השתמשו בנוסחת מרחק נקודה מישר עבור הישר $x-y-3=0$ והנקודה $(0,0)$.`,
      ],
      check: {
        kind: 'numeric',
        answer: 2.12132034,
        tol: 0.006,
        verify: 'abs(re(conj((5-2i)-(1+2i))*((1+2i)+(5-2i))/2))/abs((5-2i)-(1+2i))',
      },
      short: String.raw`המרחק מהראשית לישר $x-y-3=0$: $\dfrac{|0-0-3|}{\sqrt{2}}=\dfrac{3}{\sqrt{2}}\approx 2.12$.`,
      full: [
        String.raw`$|z|$ הוא המרחק מהראשית, לכן הערך הקטן ביותר הוא מרחק הראשית מהישר $y=x-3$.`,
        String.raw`כותבים את הישר בצורה $x-y-3=0$ ומציבים בנוסחת המרחק: $d=\dfrac{|1\cdot 0-1\cdot 0-3|}{\sqrt{1^2+(-1)^2}}=\dfrac{3}{\sqrt{2}}$.`,
        String.raw`$|z|_{\min}=\dfrac{3}{\sqrt{2}}=\dfrac{3\sqrt{2}}{2}\approx 2.12$.`,
        String.raw`הערך מתקבל בנקודה $H$ שבשרטוט, עקב האנך מהראשית: $z=1.5-1.5i$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cxg-7',
  level: 2,
  topicId: T,
  subtopicIds: [GEO, ARI],
  intro: String.raw`הנקודות $A$ ו-$B$ במישור גאוס מייצגות את המספרים $a=1+i$ ו-$b=5+3i$ (ראו שרטוט). מסובבים את הנקודה $B$ סביב הנקודה $A$ ב-$90^\circ$ נגד כיוון השעון, ומקבלים את הנקודה $C$, המייצגת את המספר $c$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 1, im: 1, label: 'A' },
      { re: 5, im: 3, label: 'B' },
    ],
    range: 8,
  },
  solutionDiagram: plane([-3, 6], [-1, 8], {
    points: { A: [1, 1], B: [5, 3], D: [3, 7], C: [-1, 5] },
    polygons: [['A', 'B', 'D', 'C']],
    segments: [{ from: 'B', to: 'C', dashed: true }],
    angles: [{ at: 'A', from: 'B', to: 'C', right: true }],
    dots: ['A', 'B', 'C', 'D'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את המספר $c$. הקלידו את החלק המדומה שלו.`,
      hints: [
        String.raw`הווקטור מ-$A$ ל-$B$ מיוצג על ידי המספר $b-a$. מה קורה לווקטור כשמכפילים את המספר המייצג אותו ב-$i$?`,
        String.raw`הווקטור מ-$A$ ל-$C$ הוא הווקטור מ-$A$ ל-$B$ לאחר סיבוב ב-$90^\circ$: $c-a=i\cdot(b-a)$.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: 'im((1+i)+i*((5+3i)-(1+i)))' },
      short: String.raw`$c=a+i(b-a)=1+i+i(4+2i)=-1+5i$, והחלק המדומה הוא $5$.`,
      full: [
        String.raw`הווקטור $\overrightarrow{AB}$ מיוצג על ידי $b-a=(5+3i)-(1+i)=4+2i$.`,
        String.raw`כפל ב-$i$ מסובב וקטור ב-$90^\circ$ נגד כיוון השעון, לכן $\overrightarrow{AC}$ מיוצג על ידי $i(4+2i)=4i+2i^2=-2+4i$.`,
        String.raw`$c=a+(c-a)=(1+i)+(-2+4i)=-1+5i$.`,
        String.raw`החלק המדומה של $c$ הוא $5$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את שטח המשולש $ABC$.`,
      hints: [
        String.raw`סיבוב שומר על אורך. מה אפשר לומר על הצלעות $AB$ ו-$AC$ ועל הזווית שביניהן?`,
        String.raw`המשולש ישר-זווית ושווה-שוקיים, והשטח שלו הוא $\dfrac{1}{2}\cdot AB\cdot AC=\dfrac{1}{2}|b-a|^2$.`,
      ],
      check: { kind: 'numeric', answer: 10, verify: '0.5*abs((5+3i)-(1+i))^2' },
      short: String.raw`$AB=AC=|4+2i|=\sqrt{20}$ ו-$\angle BAC=90^\circ$, לכן $S=\dfrac{1}{2}\cdot 20=10$.`,
      full: [
        String.raw`$AB=|b-a|=|4+2i|=\sqrt{16+4}=\sqrt{20}$.`,
        String.raw`סיבוב שומר על אורך, לכן $AC=AB=\sqrt{20}$, וזווית הסיבוב היא $\angle BAC=90^\circ$.`,
        String.raw`$S_{ABC}=\dfrac{1}{2}\cdot AB\cdot AC=\dfrac{1}{2}\cdot\sqrt{20}\cdot\sqrt{20}=10$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הנקודה $D$ מייצגת את המספר $d$, והמרובע $ABDC$ הוא ריבוע. מצאו את $d$. הקלידו את החלק הממשי שלו.`,
      hints: [
        String.raw`בריבוע $ABDC$ הצלע $BD$ מקבילה ושווה לצלע $AC$.`,
        String.raw`לכן $d-b=c-a$, כלומר $d=b+c-a$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 're((5+3i)+i*((5+3i)-(1+i)))' },
      short: String.raw`$d=b+(c-a)=(5+3i)+(-2+4i)=3+7i$, והחלק הממשי הוא $3$.`,
      full: [
        String.raw`$AB$ ו-$AC$ הן צלעות סמוכות, שוות ומאונכות, לכן הקודקוד הרביעי של הריבוע מתקבל מכלל המקבילית: $\overrightarrow{BD}=\overrightarrow{AC}$.`,
        String.raw`$d=b+(c-a)=(5+3i)+(-2+4i)=3+7i$.`,
        String.raw`בדיקה: $|d-c|=|4+2i|=\sqrt{20}$, כאורך שאר הצלעות.`,
        String.raw`החלק הממשי של $d$ הוא $3$.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cxg-8',
  level: 2,
  topicId: T,
  subtopicIds: [GEO],
  intro: String.raw`המספר המרוכב $z$ מקיים $|z-(3+4i)|=2$. בשרטוט מסומן המספר $3+4i$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 3, im: 4, label: '3+4i' }],
    range: 7,
  },
  solutionDiagram: plane([-1, 6], [-1, 7], {
    points: { O: [0, 0], M: [3, 4], N: [1.8, 2.4], F: [4.2, 5.6], T: [1.04, 4.4] },
    circles: [{ center: 'M', radius: 2 }],
    segments: [
      { from: 'O', to: 'F', accent: true },
      { from: 'O', to: 'T', dashed: true },
      { from: 'M', to: 'T', dashed: true, label: '2' },
    ],
    angles: [{ at: 'T', from: 'O', to: 'M', right: true }],
    dots: ['M', 'N', 'F', 'T'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו הערך הקטן ביותר של $|z|$?`,
      hints: [
        String.raw`המקום הגאומטרי של $z$ הוא מעגל. מהם מרכזו ורדיוסו? $|z|$ הוא מרחק הנקודה מהראשית.`,
        String.raw`הנקודה על מעגל הקרובה ביותר לראשית נמצאת על הישר המחבר את הראשית עם מרכז המעגל. חשבו את מרחק המרכז מהראשית.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'abs(3+4i)-2' },
      short: String.raw`מעגל שמרכזו $M(3,4)$ ורדיוסו $2$; $OM=5$, לכן $|z|_{\min}=5-2=3$.`,
      full: [
        String.raw`המקום הגאומטרי הוא מעגל שמרכזו $M(3,4)$ ורדיוסו $2$.`,
        String.raw`מרחק המרכז מהראשית: $OM=|3+4i|=\sqrt{9+16}=5$. הראשית מחוץ למעגל, כי $5>2$.`,
        String.raw`הנקודה הקרובה ביותר לראשית נמצאת על הקטע $OM$, במרחק רדיוס מהמרכז: $|z|_{\min}=OM-r=5-2=3$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מהו הערך הגדול ביותר של $|z|$?`,
      hints: [
        String.raw`הנקודה הרחוקה ביותר מהראשית נמצאת על המשך הישר $OM$, מעבר למרכז.`,
      ],
      check: { kind: 'numeric', answer: 7, verify: 'abs(3+4i)+2' },
      short: String.raw`$|z|_{\max}=OM+r=5+2=7$.`,
      full: [
        String.raw`הנקודה הרחוקה ביותר מהראשית נמצאת על המשך הקטע $OM$, במרחק רדיוס מעבר למרכז.`,
        String.raw`$|z|_{\max}=OM+r=5+2=7$.`,
        String.raw`המספר עצמו: $z=\dfrac{7}{5}(3+4i)=4.2+5.6i$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מהו הערך הגדול ביותר של $\arg z$ (במעלות, בתחום $0^\circ\le\arg z<360^\circ$)? דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`$\arg z$ הוא הזווית שבין הקרן $Oz$ לכיוון החיובי של הציר הממשי. איזו קרן מהראשית שפוגשת את המעגל יוצרת את הזווית הגדולה ביותר?`,
        String.raw`הקרן המתאימה משיקה למעגל. במשולש שקודקודיו הראשית, המרכז $M$ ונקודת ההשקה יש זווית ישרה בנקודת ההשקה.`,
        String.raw`הזווית בין $OM$ למשיק מקיימת $\sin\alpha=\dfrac{r}{OM}$. הוסיפו אותה לארגומנט של $3+4i$.`,
      ],
      check: { kind: 'numeric', answer: 76.7083472, tol: 0.006, verify: '(arg(3+4i)+asin(2/abs(3+4i)))*180/pi' },
      short: String.raw`הארגומנט המקסימלי מתקבל במשיק מהראשית: $\arg(3+4i)+\sin^{-1}\dfrac{2}{5}\approx 53.13^\circ+23.58^\circ=76.71^\circ$.`,
      full: [
        String.raw`המעגל כולו ברביע הראשון (מרכז $(3,4)$, רדיוס $2$). הארגומנט הגדול ביותר מתקבל בנקודה $T$ שבה הקרן מהראשית משיקה למעגל, מהצד של הציר המדומה.`,
        String.raw`הארגומנט של המרכז: $\tan\theta=\dfrac{4}{3}$, לכן $\theta\approx 53.13^\circ$.`,
        String.raw`במשולש $OTM$ הזווית ב-$T$ ישרה (רדיוס מאונך למשיק), $MT=2$ ו-$OM=5$. לכן $\sin\angle TOM=\dfrac{2}{5}$ ו-$\angle TOM\approx 23.58^\circ$.`,
        String.raw`$\arg z_{\max}=53.13^\circ+23.58^\circ=76.71^\circ$.`,
      ],
    },
  ],
};

const HEX: Array<[number, number]> = [
  [3.4641, 2],
  [0, 4],
  [-3.4641, 2],
  [-3.4641, -2],
  [0, -4],
  [3.4641, -2],
];

const e9: Exercise = {
  id: 'cxg-9',
  level: 3,
  topicId: T,
  subtopicIds: [GEO, GAU],
  intro: String.raw`קודקודי משושה משוכלל, שמרכזו בראשית הצירים, מייצגים במישור גאוס את המספרים $z_1,z_2,\dots,z_6$, המסודרים נגד כיוון השעון. נתון $z_1=2\sqrt{3}+2i$ (ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [{ re: 3.4641, im: 2, label: 'z₁' }],
    range: 5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: HEX.map(([re, im], k) => ({ re, im, label: `z${'₁₂₃₄₅₆'[k]}`, vector: k === 0 })),
    circle: { r: 4, dashed: true },
    range: 5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $z_2$. הקלידו את החלק המדומה שלו.`,
      hints: [
        String.raw`כל קודקוד של המשושה מתקבל מהקודם לו בסיבוב סביב הראשית. באיזו זווית?`,
        String.raw`סיבוב ב-$60^\circ$ נגד כיוון השעון הוא כפל ב-$\cos 60^\circ+i\sin 60^\circ$. אפשר גם לכתוב את $z_1$ בהצגה קוטבית ולהוסיף $60^\circ$ לארגומנט.`,
      ],
      check: { kind: 'numeric', answer: 4, verify: 'im((2*sqrt(3)+2i)*(cos(pi/3)+i*sin(pi/3)))' },
      short: String.raw`$z_1=4(\cos 30^\circ+i\sin 30^\circ)$, וסיבוב ב-$60^\circ$ נותן $z_2=4(\cos 90^\circ+i\sin 90^\circ)=4i$. החלק המדומה: $4$.`,
      full: [
        String.raw`$|z_1|=\sqrt{(2\sqrt{3})^2+2^2}=\sqrt{16}=4$, ו-$\tan\theta=\dfrac{2}{2\sqrt{3}}=\dfrac{1}{\sqrt{3}}$ ברביע הראשון, לכן $\theta=30^\circ$: $z_1=4(\cos 30^\circ+i\sin 30^\circ)$.`,
        String.raw`במשושה משוכלל שמרכזו בראשית, הזווית המרכזית בין קודקודים סמוכים היא $\dfrac{360^\circ}{6}=60^\circ$.`,
        String.raw`לכן $z_2$ מתקבל מ-$z_1$ בסיבוב של $60^\circ$ נגד כיוון השעון: $z_2=4(\cos 90^\circ+i\sin 90^\circ)=4i$.`,
        String.raw`החלק המדומה של $z_2$ הוא $4$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`כל ששת הקודקודים הם פתרונות של משוואה מהצורה $z^6=a$. מצאו את $a$.`,
      hints: [
        String.raw`ששת הפתרונות של $z^6=a$ נמצאים על מעגל שמרכזו בראשית, ברווחים שווים של $60^\circ$. מספיק להציב קודקוד אחד.`,
        String.raw`$a=z_1^6$. חשבו בעזרת משפט דה-מואבר.`,
      ],
      check: { kind: 'numeric', answer: -4096, verify: 're((2*sqrt(3)+2i)^6)' },
      short: String.raw`$a=z_1^6=4^6(\cos 180^\circ+i\sin 180^\circ)=-4096$.`,
      full: [
        String.raw`$z_1$ הוא פתרון, לכן $a=z_1^6$.`,
        String.raw`לפי משפט דה-מואבר: $z_1^6=4^6\big(\cos(6\cdot 30^\circ)+i\sin(6\cdot 30^\circ)\big)=4096(\cos 180^\circ+i\sin 180^\circ)=-4096$.`,
        String.raw`שאר הקודקודים הם $z_k=4\big(\cos(30^\circ+60^\circ(k-1))+i\sin(30^\circ+60^\circ(k-1))\big)$, והעלאה בחזקת $6$ מוסיפה לארגומנט כפולה של $360^\circ$, לכן גם הם מקיימים $z^6=-4096$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו שגם הצמוד $\overline{z_1}$ הוא קודקוד של המשושה, וקבעו איזה קודקוד הוא.`,
      hints: [
        String.raw`מהי המשמעות הגאומטרית של מעבר ממספר לצמוד שלו?`,
        String.raw`הצמוד מתקבל משיקוף ביחס לציר הממשי: הערך המוחלט נשמר והארגומנט מחליף סימן. מה הארגומנט של $\overline{z_1}$?`,
      ],
      check: { kind: 'self' },
      short: String.raw`$\overline{z_1}=4(\cos(-30^\circ)+i\sin(-30^\circ))$ מתקבל מ-$z_1$ בסיבוב של $60^\circ$ עם כיוון השעון, לכן $\overline{z_1}=z_6$.`,
      full: [
        String.raw`$\overline{z_1}=2\sqrt{3}-2i$ הוא השיקוף של $z_1$ ביחס לציר הממשי: $|\overline{z_1}|=4$ ו-$\arg\overline{z_1}=-30^\circ$ (כלומר $330^\circ$).`,
        String.raw`הארגומנטים של הקודקודים הם $30^\circ,90^\circ,150^\circ,210^\circ,270^\circ,330^\circ$, וכולם בעלי ערך מוחלט $4$.`,
        String.raw`$330^\circ=30^\circ+5\cdot 60^\circ$, לכן $\overline{z_1}=z_6$.`,
        String.raw`דרך נוספת: $a=-4096$ ממשי, לכן אם $z^6=a$ אז גם $\left(\overline{z}\right)^6=\overline{z^6}=\overline{a}=a$, והצמוד של כל פתרון הוא פתרון.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את היקף המשושה.`,
      hints: [
        String.raw`אורך צלע הוא המרחק בין שני קודקודים סמוכים, למשל $|z_2-z_1|$.`,
        String.raw`המשולש שקודקודיו $O$, $z_1$, $z_2$ הוא שווה-שוקיים עם זווית ראש של $60^\circ$. איזה משולש זה?`,
      ],
      check: {
        kind: 'numeric',
        answer: 24,
        verify: '6*abs((2*sqrt(3)+2i)*(cos(pi/3)+i*sin(pi/3))-(2*sqrt(3)+2i))',
      },
      short: String.raw`צלע: $|z_2-z_1|=|-2\sqrt{3}+2i|=4$, לכן ההיקף $6\cdot 4=24$.`,
      full: [
        String.raw`$z_2-z_1=4i-(2\sqrt{3}+2i)=-2\sqrt{3}+2i$.`,
        String.raw`אורך הצלע: $|z_2-z_1|=\sqrt{12+4}=4$. (אפשר גם: המשולש $Oz_1z_2$ שווה-שוקיים עם זווית ראש $60^\circ$, לכן הוא שווה-צלעות וצלעו $4$.)`,
        String.raw`היקף המשושה: $6\cdot 4=24$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את שטח המשושה. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`חלקו את המשושה לשישה משולשים חופפים שקודקודם המשותף בראשית.`,
        String.raw`שטח כל משולש: $\dfrac{1}{2}\cdot|z_1|\cdot|z_2|\cdot\sin 60^\circ$.`,
      ],
      check: { kind: 'numeric', answer: 41.5692194, tol: 0.006, verify: '6*0.5*abs(2*sqrt(3)+2i)^2*sin(pi/3)' },
      short: String.raw`$S=6\cdot\dfrac{1}{2}\cdot 4\cdot 4\cdot\sin 60^\circ=24\sqrt{3}\approx 41.57$.`,
      full: [
        String.raw`המשושה מורכב משישה משולשים חופפים, כמו $Oz_1z_2$: שתי צלעות באורך $4$ וזווית של $60^\circ$ ביניהן.`,
        String.raw`שטח משולש אחד: $\dfrac{1}{2}\cdot 4\cdot 4\cdot\sin 60^\circ=8\cdot\dfrac{\sqrt{3}}{2}=4\sqrt{3}$.`,
        String.raw`שטח המשושה: $6\cdot 4\sqrt{3}=24\sqrt{3}\approx 41.57$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cxg-10',
  level: 3,
  topicId: T,
  subtopicIds: [GEO],
  intro: String.raw`נתונים שני מקומות גאומטריים במישור גאוס:

- מקום גאומטרי I: כל המספרים $z$ המקיימים $\arg(z-2)=45^\circ$.
- מקום גאומטרי II: כל המספרים $z$ המקיימים $|z-(2+4i)|=r$, כאשר $r>0$.

בשרטוט מסומנים המספרים $2$ ו-$m=2+4i$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 2, im: 0, label: '2' },
      { re: 2, im: 4, label: 'm' },
    ],
    range: 8,
  },
  solutionDiagram: plane([-2, 8], [-1, 8], {
    points: { A: [2, 0], M: [2, 4], 'z₁': [3, 1], 'z₂': [5, 3], E: [7.5, 5.5], T: [4, 2] },
    circles: [
      { center: 'M', radius: 3.1623 },
      { center: 'M', radius: 2.8284, dashed: true },
    ],
    segments: [
      { from: 'A', to: 'E', accent: true },
      { from: 'M', to: 'z₁' },
      { from: 'M', to: 'z₂' },
      { from: 'M', to: 'T', dashed: true },
    ],
    angles: [{ at: 'T', from: 'M', to: 'E', right: true }],
    labels: [{ at: 'A', text: '2', dy: 16 }],
    hideNames: ['A', 'E'],
    dots: ['M', 'z₁', 'z₂', 'T'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו מקום גאומטרי I?`,
      hints: [
        String.raw`$z-2$ מייצג את הווקטור היוצא מהנקודה $(2,0)$ אל הנקודה $z$. התנאי קובע את הכיוון של הווקטור הזה.`,
        String.raw`הציבו $z=x+yi$: $z-2=(x-2)+yi$. הארגומנט הוא $45^\circ$ רק כאשר $y=x-2$ וגם המספר ברביע הראשון.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`הישר $y=x-2$ כולו`,
          String.raw`קרן היוצאת מהראשית בזווית $45^\circ$, לא כולל הראשית`,
          String.raw`קרן היוצאת מהנקודה $(-2,0)$ ששיפועה $1$, לא כולל נקודת המוצא`,
          String.raw`קרן היוצאת מהנקודה $(2,0)$ ששיפועה $1$, לא כולל נקודת המוצא`,
        ],
        correct: 3,
      },
      short: String.raw`הווקטור מ-$(2,0)$ אל $z$ יוצר זווית $45^\circ$ עם הכיוון החיובי של הציר הממשי: הקרן $y=x-2$, $x>2$.`,
      full: [
        String.raw`$z-2$ מייצג את הווקטור מהנקודה $(2,0)$ אל $z$. התנאי $\arg(z-2)=45^\circ$ קובע שהווקטור הזה יוצר זווית של $45^\circ$ עם הכיוון החיובי של הציר הממשי.`,
        String.raw`אלגברית: $z-2=(x-2)+yi$, והארגומנט $45^\circ$ פירושו $\dfrac{y}{x-2}=\tan 45^\circ=1$ עם $x-2>0$ ו-$y>0$.`,
        String.raw`לכן המקום הגאומטרי הוא הקרן $y=x-2$ עבור $x>2$. הנקודה $(2,0)$ עצמה אינה שייכת, כי למספר $0$ אין ארגומנט.`,
        String.raw`החלק של הישר שבו $x<2$ אינו שייך: שם $\arg(z-2)=225^\circ$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`נתון $r=\sqrt{10}$. שני מספרים, $z_1$ ו-$z_2$, שייכים לשני המקומות הגאומטריים, ו-$|z_1|<|z_2|$. מצאו את $z_2$. הקלידו את החלק הממשי שלו.`,
      hints: [
        String.raw`מקום גאומטרי II הוא מעגל: $(x-2)^2+(y-4)^2=10$.`,
        String.raw`הציבו $y=x-2$ במשוואת המעגל ופתרו משוואה ריבועית. בדקו שהפתרונות מקיימים $x>2$.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: 'root("abs(x+(x-2)*i-(2+4i))-sqrt(10)", 4, 8)' },
      short: String.raw`$(x-2)^2+(x-6)^2=10$ נותן $x=3$ או $x=5$: $z_1=3+i$, $z_2=5+3i$. החלק הממשי של $z_2$: $5$.`,
      full: [
        String.raw`מקום גאומטרי II הוא מעגל שמרכזו $M(2,4)$ ורדיוסו $\sqrt{10}$: $(x-2)^2+(y-4)^2=10$.`,
        String.raw`מציבים $y=x-2$: $(x-2)^2+(x-6)^2=10$.`,
        String.raw`$2x^2-16x+40=10$, כלומר $x^2-8x+15=0$, ולכן $x=3$ או $x=5$. שני הערכים מקיימים $x>2$.`,
        String.raw`המספרים: $3+i$ ו-$5+3i$. $|3+i|=\sqrt{10}<|5+3i|=\sqrt{34}$, לכן $z_1=3+i$ ו-$z_2=5+3i$.`,
        String.raw`החלק הממשי של $z_2$ הוא $5$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את שטח המשולש שקודקודיו $m$, $z_1$ ו-$z_2$.`,
      hints: [
        String.raw`המשולש שווה-שוקיים: שתיים מצלעותיו הן רדיוסים. בחרו את $z_1z_2$ כבסיס.`,
        String.raw`אורך הבסיס הוא $|z_2-z_1|$. הגובה לבסיס הוא מרחק המרכז $M(2,4)$ מהישר $x-y-2=0$.`,
      ],
      check: {
        kind: 'numeric',
        answer: 4,
        verify: '0.5*2*sqrt(10-(abs(2-4-2)/sqrt(2))^2)*abs(2-4-2)/sqrt(2)',
      },
      short: String.raw`בסיס $|z_2-z_1|=|2+2i|=2\sqrt{2}$, גובה (מרחק $M$ מהישר) $\dfrac{4}{\sqrt{2}}=2\sqrt{2}$, שטח $\dfrac{1}{2}\cdot 2\sqrt{2}\cdot 2\sqrt{2}=4$.`,
      full: [
        String.raw`הבסיס: $|z_2-z_1|=|(5+3i)-(3+i)|=|2+2i|=\sqrt{8}=2\sqrt{2}$.`,
        String.raw`הגובה לבסיס הוא מרחק $M(2,4)$ מהישר $x-y-2=0$: $d=\dfrac{|2-4-2|}{\sqrt{2}}=\dfrac{4}{\sqrt{2}}=2\sqrt{2}$.`,
        String.raw`$S=\dfrac{1}{2}\cdot 2\sqrt{2}\cdot 2\sqrt{2}=4$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`עבור איזה ערך של $r$ המעגל (מקום גאומטרי II) משיק לקרן (מקום גאומטרי I)? דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`מעגל משיק לישר כאשר מרחק המרכז מהישר שווה לרדיוס.`,
        String.raw`את מרחק המרכז מהישר $x-y-2=0$ כבר חישבתם בסעיף ג. בדקו שנקודת ההשקה אכן נמצאת על הקרן ($x>2$).`,
      ],
      check: { kind: 'numeric', answer: 2.82842712, tol: 0.006, verify: 'abs(2-4-2)/sqrt(2)' },
      short: String.raw`בהשקה הרדיוס שווה למרחק המרכז מהישר: $r=2\sqrt{2}\approx 2.83$ (נקודת ההשקה $4+2i$ נמצאת על הקרן).`,
      full: [
        String.raw`המעגל משיק לישר $y=x-2$ כאשר $r$ שווה למרחק המרכז מהישר: $r=2\sqrt{2}$.`,
        String.raw`בדיקה אלגברית: $(x-2)^2+(x-6)^2=8$ נותן $x^2-8x+16=0$, כלומר $(x-4)^2=0$ ופתרון יחיד $x=4$.`,
        String.raw`נקודת ההשקה $z=4+2i$ מקיימת $x>2$, ולכן היא על הקרן.`,
        String.raw`$r=2\sqrt{2}\approx 2.83$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'cxg-11',
  level: 3,
  topicId: T,
  subtopicIds: [GEO, ARI],
  intro: String.raw`נתון $w=\dfrac{z-6}{z-2i}$, כאשר $z=x+yi$ מספר מרוכב, $z\neq 2i$ ו-$z\neq 6$. נתון ש-$w$ הוא מספר מדומה טהור (החלק הממשי שלו $0$). בשרטוט מסומנים המספרים $6$ ו-$2i$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 6, im: 0, label: '6' },
      { re: 0, im: 2, label: '2i' },
    ],
    range: 7,
  },
  solutionDiagram: plane([-1, 7], [-3, 5], {
    points: { A: [6, 0], B: [0, 2], C: [3, 1], O: [0, 0], F: [6, 2], P: [4, 4] },
    circles: [{ center: 'C', radius: 3.1623 }],
    segments: [
      { from: 'A', to: 'B', dashed: true },
      { from: 'O', to: 'F', accent: true },
      { from: 'P', to: 'A' },
      { from: 'P', to: 'B' },
      { from: 'P', to: 'C', dashed: true },
    ],
    angles: [{ at: 'P', from: 'B', to: 'A', right: true }],
    labels: [
      { at: 'A', text: '6', dy: 16 },
      { at: 'B', text: '2i', dx: -14 },
      { at: 'F', text: '6+2i', dx: 22 },
      { at: 'P', text: '4+4i', dy: -12 },
    ],
    hideNames: ['A', 'B', 'C', 'F', 'P'],
    dots: ['A', 'B', 'C', 'F', 'P'],
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`הוכיחו שהנקודות המייצגות את $z$ נמצאות על המעגל $x^2+y^2-6x-2y=0$.`,
      hints: [
        String.raw`הציבו $z=x+yi$ וכפלו מונה ומכנה בצמוד של המכנה.`,
        String.raw`המכנה נעשה ממשי וחיובי, לכן מספיק לדרוש שהחלק הממשי של המונה $\big((x-6)+yi\big)\big(x-(y-2)i\big)$ יהיה $0$.`,
      ],
      check: { kind: 'self' },
      short: String.raw`החלק הממשי של המונה לאחר כפל בצמוד הוא $x(x-6)+y(y-2)$, ולכן $x^2+y^2-6x-2y=0$.`,
      full: [
        String.raw`$w=\dfrac{(x-6)+yi}{x+(y-2)i}$. כופלים מונה ומכנה בצמוד של המכנה, $x-(y-2)i$.`,
        String.raw`המכנה: $x^2+(y-2)^2$, ממשי וחיובי (כי $z\neq 2i$).`,
        String.raw`המונה: $\big((x-6)+yi\big)\big(x-(y-2)i\big)=x(x-6)+y(y-2)+\big(xy-(x-6)(y-2)\big)i$.`,
        String.raw`$w$ מדומה טהור, לכן החלק הממשי מתאפס: $x(x-6)+y(y-2)=0$, כלומר $x^2+y^2-6x-2y=0$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את רדיוס המעגל. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`השלימו לריבוע בנפרד את האיברים עם $x$ ואת האיברים עם $y$.`,
        String.raw`$x^2-6x=(x-3)^2-9$ ו-$y^2-2y=(y-1)^2-1$.`,
      ],
      check: { kind: 'numeric', answer: 3.16227766, tol: 0.006, verify: 'abs(6-2i)/2' },
      short: String.raw`$(x-3)^2+(y-1)^2=10$: מרכז $(3,1)$, רדיוס $\sqrt{10}\approx 3.16$.`,
      full: [
        String.raw`משלימים לריבוע: $(x-3)^2-9+(y-1)^2-1=0$.`,
        String.raw`$(x-3)^2+(y-1)^2=10$.`,
        String.raw`המרכז $(3,1)$ והרדיוס $\sqrt{10}\approx 3.16$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`איזה הסבר גאומטרי מתאים לתוצאה?`,
      hints: [
        String.raw`$z-6$ הוא הווקטור מהנקודה $6$ אל $z$, ו-$z-2i$ הוא הווקטור מהנקודה $2i$ אל $z$. מה הארגומנט של מספר מדומה טהור?`,
        String.raw`הארגומנט של מנה הוא הזווית בין שני הווקטורים. אם הוא $\pm 90^\circ$, מאיזו זווית רואים מ-$z$ את הקטע שקצותיו $6$ ו-$2i$?`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`המרחק של $z$ מ-$6$ שווה למרחקו מ-$2i$, לכן $z$ על האנך האמצעי לקטע`,
          String.raw`מהנקודה $z$ רואים את הקטע שקצותיו $6$ ו-$2i$ בזווית ישרה, לכן $z$ על המעגל שהקטע הוא קוטר שלו`,
          String.raw`הנקודות $z$, $6$ ו-$2i$ נמצאות על ישר אחד`,
          String.raw`המרחק של $z$ מאמצע הקטע שווה לאורך הקטע כולו`,
        ],
        correct: 1,
      },
      short: String.raw`$\arg w=\pm 90^\circ$ הוא הזווית בין הווקטורים $z-6$ ו-$z-2i$, כלומר זווית היקפית ישרה, ולכן הקטע שקצותיו $6$ ו-$2i$ הוא קוטר.`,
      full: [
        String.raw`מספר מדומה טהור (שונה מ-$0$) הוא בעל ארגומנט $90^\circ$ או $270^\circ$.`,
        String.raw`$\arg w=\arg(z-6)-\arg(z-2i)$ הוא הזווית בין הווקטור מ-$2i$ אל $z$ לווקטור מ-$6$ אל $z$. לכן הזווית בקודקוד $z$ במשולש שקודקודיו $z$, $6$, $2i$ היא $90^\circ$.`,
        String.raw`נקודה שממנה רואים קטע בזווית ישרה נמצאת על המעגל שהקטע הוא קוטר שלו (המשפט ההפוך לזווית היקפית הנשענת על קוטר).`,
        String.raw`התאמה לסעיף ב: אמצע הקטע הוא $\dfrac{6+2i}{2}=3+i$, כלומר $(3,1)$, ואורך הקטע $|6-2i|=\sqrt{40}=2\sqrt{10}$, לכן הרדיוס $\sqrt{10}$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`מבין כל המספרים $z$ המתאימים, מהו הערך הגדול ביותר של $|z|$? דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`בדקו: האם הראשית נמצאת על המעגל?`,
        String.raw`הנקודה על מעגל הרחוקה ביותר מנקודה אחרת שעל המעגל היא הקצה השני של הקוטר העובר דרכה.`,
      ],
      check: { kind: 'numeric', answer: 6.32455532, tol: 0.006, verify: '2*abs((6+2i)/2)' },
      short: String.raw`הראשית על המעגל, לכן הנקודה הרחוקה ביותר ממנה היא הקצה השני של הקוטר: $z=6+2i$, $|z|=2\sqrt{10}\approx 6.32$.`,
      full: [
        String.raw`מציבים $(0,0)$ במשוואת המעגל: $0+0-0-0=0$. הראשית נמצאת על המעגל.`,
        String.raw`המרחק הגדול ביותר בין שתי נקודות על מעגל הוא הקוטר, לכן $|z|_{\max}=2r=2\sqrt{10}\approx 6.32$.`,
        String.raw`הוא מתקבל בקצה השני של הקוטר היוצא מהראשית: $z=2\cdot(3+i)=6+2i$.`,
        String.raw`בדיקה: $w=\dfrac{6+2i-6}{6+2i-2i}=\dfrac{2i}{6}=\dfrac{1}{3}i$, אכן מדומה טהור.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מהו השטח הגדול ביותר של משולש שקודקודיו הם $6$, $2i$ ו-$z$?`,
      hints: [
        String.raw`הצלע שקצותיה $6$ ו-$2i$ קבועה. השטח גדל ככל שהגובה אליה גדל.`,
        String.raw`הצלע הקבועה היא קוטר של המעגל. מהו המרחק הגדול ביותר של נקודה על מעגל מקוטר שלו?`,
      ],
      check: { kind: 'numeric', answer: 10, verify: '0.5*abs(6-2i)*abs(6-2i)/2' },
      short: String.raw`הבסיס הוא הקוטר $2\sqrt{10}$, והגובה המקסימלי הוא הרדיוס $\sqrt{10}$: $S=\dfrac{1}{2}\cdot 2\sqrt{10}\cdot\sqrt{10}=10$.`,
      full: [
        String.raw`הבסיס הקבוע של המשולש הוא הקטע שקצותיו $6$ ו-$2i$, שאורכו $|6-2i|=2\sqrt{10}$. זהו קוטר של המעגל.`,
        String.raw`הגובה לבסיס הוא מרחק הנקודה $z$ מהקוטר. המרחק הגדול ביותר של נקודה על מעגל מקוטר שלו הוא הרדיוס, $\sqrt{10}$.`,
        String.raw`$S_{\max}=\dfrac{1}{2}\cdot 2\sqrt{10}\cdot\sqrt{10}=10$.`,
        String.raw`השטח הזה מתקבל, למשל, עבור $z=4+4i$ (הרדיוס אליו מאונך לקוטר).`,
      ],
    },
  ],
};

const SPIRAL: Record<string, Pt> = {
  'z₁': [8, 0],
  'z₂': [4, 4],
  'z₃': [0, 4],
  'z₄': [-2, 2],
  'z₅': [-2, 0],
  'z₆': [-1, -1],
  'z₇': [0, -1],
  'z₈': [0.5, -0.5],
  'z₉': [0.5, 0],
};
const SPIRAL_NAMES = Object.keys(SPIRAL);

const e12: Exercise = {
  id: 'cxg-12',
  level: 3,
  topicId: T,
  subtopicIds: [GEO, GAU],
  intro: String.raw`נתון $q=\dfrac{1+i}{2}$, ונתונה סדרה הנדסית של מספרים מרוכבים שבה $z_1=8$ ו-$z_{n+1}=q\cdot z_n$ לכל $n$ טבעי. $O$ היא ראשית הצירים. בשרטוט מסומנים $z_1$ ו-$q$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 8, im: 0, label: 'z₁' },
      { re: 0.5, im: 0.5, label: 'q' },
    ],
    range: 9,
  },
  solutionDiagram: plane([-3, 9], [-2, 5], {
    points: { O: [0, 0], ...SPIRAL },
    segments: [
      ...SPIRAL_NAMES.slice(0, -1).map((name, k) => ({ from: name, to: SPIRAL_NAMES[k + 1], accent: true })),
      ...SPIRAL_NAMES.slice(1, 5).map((name) => ({ from: 'O', to: name, dashed: true })),
    ],
    angles: [{ at: 'z₂', from: 'O', to: 'z₁', right: true }],
    hideNames: ['z₆', 'z₇', 'z₈', 'z₉'],
    dots: SPIRAL_NAMES.slice(0, 5),
  }),
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהי המשמעות הגאומטרית של המעבר מ-$z_n$ ל-$z_{n+1}$?`,
      hints: [
        String.raw`בכפל ב-$q$ הערך המוחלט מוכפל ב-$|q|$ והארגומנט גדל ב-$\arg q$.`,
        String.raw`חשבו: $|q|=\dfrac{|1+i|}{2}$ ו-$\arg q=\arg(1+i)$.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`סיבוב ב-$45^\circ$ נגד כיוון השעון סביב הראשית, והמרחק מהראשית קטן פי $2$`,
          String.raw`סיבוב ב-$90^\circ$ נגד כיוון השעון סביב הראשית, והמרחק מהראשית קטן פי $\sqrt{2}$`,
          String.raw`סיבוב ב-$45^\circ$ נגד כיוון השעון סביב הראשית, והמרחק מהראשית קטן פי $\sqrt{2}$`,
          String.raw`סיבוב ב-$45^\circ$ עם כיוון השעון סביב הראשית, והמרחק מהראשית גדל פי $\sqrt{2}$`,
        ],
        correct: 2,
      },
      short: String.raw`$|q|=\dfrac{\sqrt{2}}{2}=\dfrac{1}{\sqrt{2}}$ ו-$\arg q=45^\circ$: סיבוב ב-$45^\circ$ נגד כיוון השעון וקיצור המרחק מהראשית פי $\sqrt{2}$.`,
      full: [
        String.raw`$|q|=\dfrac{|1+i|}{2}=\dfrac{\sqrt{2}}{2}=\dfrac{1}{\sqrt{2}}$.`,
        String.raw`$\arg q=\arg(1+i)=45^\circ$ (חילוק במספר ממשי חיובי לא משנה את הארגומנט).`,
        String.raw`$|z_{n+1}|=|q|\cdot|z_n|=\dfrac{|z_n|}{\sqrt{2}}$ ו-$\arg z_{n+1}=\arg z_n+45^\circ$.`,
        String.raw`כלומר: סיבוב ב-$45^\circ$ נגד כיוון השעון סביב הראשית, והמרחק מהראשית קטן פי $\sqrt{2}$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את האיבר הראשון בסדרה אחרי $z_1$ שהוא מספר ממשי. הקלידו את ערכו.`,
      hints: [
        String.raw`$\arg z_1=0^\circ$, וכל צעד מוסיף $45^\circ$. מתי הארגומנט חוזר להיות כפולה של $180^\circ$?`,
        String.raw`אחרי $4$ צעדים הארגומנט הוא $180^\circ$. חשבו את $|z_5|=8\cdot|q|^4$.`,
      ],
      check: { kind: 'numeric', answer: -2, verify: 're(8*((1+i)/2)^4)' },
      short: String.raw`$\arg z_n=45^\circ(n-1)$ שווה ל-$180^\circ$ לראשונה כאשר $n=5$: $z_5=8\cdot\left(\dfrac{1}{\sqrt{2}}\right)^4\cdot(\cos 180^\circ+i\sin 180^\circ)=-2$.`,
      full: [
        String.raw`$z_n=z_1\cdot q^{n-1}$, לכן $\arg z_n=45^\circ(n-1)$ ו-$|z_n|=8\cdot\left(\dfrac{1}{\sqrt{2}}\right)^{n-1}$.`,
        String.raw`מספר ממשי הוא בעל ארגומנט שהוא כפולה של $180^\circ$. עבור $n>1$ זה קורה לראשונה כאשר $45^\circ(n-1)=180^\circ$, כלומר $n=5$.`,
        String.raw`$|z_5|=8\cdot\left(\dfrac{1}{\sqrt{2}}\right)^4=8\cdot\dfrac{1}{4}=2$.`,
        String.raw`$z_5=2(\cos 180^\circ+i\sin 180^\circ)=-2$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`הוכיחו שלכל $n$ טבעי המשולש $Oz_nz_{n+1}$ הוא ישר-זווית ושווה-שוקיים, וקבעו באיזה קודקוד הזווית הישרה.`,
      hints: [
        String.raw`בטאו את שלוש הצלעות בעזרת $|z_n|$: $|z_{n+1}|=|q|\cdot|z_n|$ ו-$|z_{n+1}-z_n|=|q-1|\cdot|z_n|$.`,
        String.raw`חשבו את $|q-1|$ והשוו ל-$|q|$. אחר כך בדקו את משפט פיתגורס ההפוך.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$|q-1|=|q|=\dfrac{1}{\sqrt{2}}$, לכן $|z_{n+1}-z_n|=|z_{n+1}|=\dfrac{|z_n|}{\sqrt{2}}$, וסכום ריבועיהם $|z_n|^2$: זווית ישרה בקודקוד $z_{n+1}$.`,
      full: [
        String.raw`הצלע $Oz_{n+1}$: $|z_{n+1}|=|q|\cdot|z_n|=\dfrac{|z_n|}{\sqrt{2}}$.`,
        String.raw`הצלע $z_nz_{n+1}$: $|z_{n+1}-z_n|=|z_n(q-1)|=|z_n|\cdot|q-1|$, ו-$q-1=\dfrac{-1+i}{2}$, לכן $|q-1|=\dfrac{\sqrt{2}}{2}=\dfrac{1}{\sqrt{2}}$.`,
        String.raw`שתי הצלעות שוות: $Oz_{n+1}=z_nz_{n+1}=\dfrac{|z_n|}{\sqrt{2}}$, והמשולש שווה-שוקיים.`,
        String.raw`$\left(\dfrac{|z_n|}{\sqrt{2}}\right)^2+\left(\dfrac{|z_n|}{\sqrt{2}}\right)^2=|z_n|^2=(Oz_n)^2$. לפי משפט פיתגורס ההפוך, הזווית שמול הצלע $Oz_n$ ישרה, כלומר הזווית בקודקוד $z_{n+1}$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את שטח המשולש $Oz_1z_2$.`,
      hints: [
        String.raw`לפי סעיף ג, הניצבים הם $Oz_2$ ו-$z_1z_2$, והם שווים.`,
        String.raw`$S=\dfrac{1}{2}|z_2|^2$, ו-$z_2=q\cdot z_1$.`,
      ],
      check: { kind: 'numeric', answer: 16, verify: '0.5*abs(im(conj(8)*8*(1+i)/2))' },
      short: String.raw`$z_2=4+4i$, הניצבים באורך $|z_2|=4\sqrt{2}$, לכן $S=\dfrac{1}{2}\cdot 32=16$.`,
      full: [
        String.raw`$z_2=q\cdot z_1=\dfrac{1+i}{2}\cdot 8=4+4i$, ו-$|z_2|=\sqrt{32}=4\sqrt{2}$.`,
        String.raw`לפי סעיף ג, שני הניצבים שווים ל-$|z_2|$.`,
        String.raw`$S_1=\dfrac{1}{2}\cdot 4\sqrt{2}\cdot 4\sqrt{2}=16$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`מסמנים ב-$S_n$ את שטח המשולש $Oz_nz_{n+1}$. חשבו את הסכום $S_1+S_2+\dots+S_8$ (שמונת המשולשים משלימים סיבוב שלם סביב הראשית).`,
      hints: [
        String.raw`בטאו את $S_n$ בעזרת $|z_{n+1}|$. מה היחס בין $S_{n+1}$ ל-$S_n$?`,
        String.raw`$S_n=\dfrac{1}{2}|z_{n+1}|^2$, לכן $\dfrac{S_{n+1}}{S_n}=|q|^2=\dfrac{1}{2}$: השטחים הם סדרה הנדסית.`,
        String.raw`השתמשו בנוסחת הסכום של סדרה הנדסית עם $a_1=16$, מנה $\dfrac{1}{2}$ ו-$8$ איברים.`,
      ],
      check: {
        kind: 'numeric',
        answer: 31.875,
        verify: 'sum(map([0,1,2,3,4,5,6,7], f(n) = 0.5*abs(im(conj(8*((1+i)/2)^n)*8*((1+i)/2)^(n+1)))))',
      },
      short: String.raw`השטחים הם סדרה הנדסית עם $S_1=16$ ומנה $\dfrac{1}{2}$: הסכום $\dfrac{16\left(1-\left(\frac{1}{2}\right)^8\right)}{1-\frac{1}{2}}=31.875$.`,
      full: [
        String.raw`לפי סעיף ג: $S_n=\dfrac{1}{2}|z_{n+1}|^2$.`,
        String.raw`$\dfrac{S_{n+1}}{S_n}=\dfrac{|z_{n+2}|^2}{|z_{n+1}|^2}=|q|^2=\dfrac{1}{2}$, לכן השטחים יוצרים סדרה הנדסית שאיברה הראשון $S_1=16$ ומנתה $\dfrac{1}{2}$.`,
        String.raw`סכום $8$ האיברים הראשונים: $\dfrac{16\left(1-\left(\frac{1}{2}\right)^8\right)}{1-\frac{1}{2}}=32\cdot\left(1-\dfrac{1}{256}\right)=32\cdot\dfrac{255}{256}$.`,
        String.raw`$S_1+S_2+\dots+S_8=\dfrac{255}{8}=31.875$.`,
      ],
    },
  ],
};

export const complexGeometryLoci: ExerciseSet = {
  id: 'complex-geometry-loci',
  questionnaire: '35582',
  title: 'משמעויות גאומטריות',
  topicIds: ['complex-numbers'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
