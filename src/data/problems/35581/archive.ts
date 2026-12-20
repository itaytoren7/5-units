import type { Problem, SourceAttribution } from '../types';

/**
 * ארכיון בגרויות – שאלות מבחינות הבגרות בשאלון 035806 (הקודם של 35581), מתוך ויקיספר
 * ("מתמטיקה תיכונית" › "פתרונות מבחני בגרות"), ברישיון CC BY-SA 4.0.
 * נוסח השאלות נשמר (תיקון שגיאות הקלדה, KaTeX, מספור סעיפים מחדש, פנייה בלשון רבים);
 * הרמזים והפתרונות המלאים נכתבו כאן, וכל תשובה מספרית נבדקת באופן בלתי תלוי ב-archive.test.ts.
 * נכללו רק שאלות שכל סעיפיהן בחומר של מיקוד קיץ 2026.
 */

const BOOK_PATH = 'מתמטיקה תיכונית/מתמטיקה לבגרות/פתרונות מבחני בגרות/';

function pageUrl(path: string): string {
  const segments = `${BOOK_PATH}${path}`.replace(/ /g, '_').split('/');
  return `https://he.wikibooks.org/wiki/${segments.map((segment) => encodeURIComponent(segment)).join('/')}`;
}

/** path – the page path under "פתרונות מבחני בגרות/", moed – as in the page title. */
function wikibooks(path: string, moed: string, question: number, note = ''): SourceAttribution {
  return {
    kind: 'wikibooks',
    work: 'ויקיספר: מתמטיקה תיכונית — פתרונות מבחני בגרות',
    section: `${moed}, שאלון 035806, שאלה ${question}${note}`,
    url: pageUrl(path),
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    adapted: true,
  };
}

export const archiveProblems: Problem[] = [
  // ───────────────────────────── שאלה 1 – שאלות מילוליות ─────────────────────────────

  // ───────────────────────────── שאלה 2 – סדרות ─────────────────────────────
  {
    id: '35581-2-101',
    questionnaire: '35581',
    slot: 2,
    title: 'בגרות קיץ תשע״ז: סדרה שהיא הפרש של שתי סדרות הנדסיות',
    topicId: 'sequences',
    subtopicIds: ['seq-geometric'],
    difficulty: 3,
    estimatedMinutes: 25,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/קיץ, תשע"ז/035806/תרגיל 2', 'קיץ, תשע"ז', 2),
    sections: [
      {
        id: '35581-2-101-a',
        label: 'א',
        statement: String.raw`נתונה הסדרה $a_n=\frac{(2^n+1)(2^n-1)}{2^n}$.

$b_n$ ו-$c_n$ הן סדרות הנדסיות שכל איבריהן חיוביים, המקיימות לכל $n$ טבעי: $a_n=b_n-c_n$.

נתון: $b_6=64$, $c_3=\frac{1}{8}$.

מצאו את $b_1$ ואת המנה של הסדרה $b_n$.`,
        hints: [
          String.raw`פשטו: $(2^n+1)(2^n-1)=4^n-1$, ולכן $a_n=2^n-\frac{1}{2^n}$.`,
          String.raw`מהקשר $b_n=a_n+c_n$ חשבו את $b_3$ בעזרת הנתון $c_3$.`,
          String.raw`בסדרה הנדסית $\frac{b_6}{b_3}=q^3$.`,
        ],
        solutionSteps: [
          String.raw`לפי נוסחת הכפל המקוצר $(2^n+1)(2^n-1)=(2^n)^2-1=4^n-1$, ולכן $a_n=\frac{4^n-1}{2^n}=2^n-\frac{1}{2^n}$.`,
          String.raw`מ-$a_n=b_n-c_n$ נובע $b_n=a_n+c_n$. עבור $n=3$: $b_3=a_3+c_3=\left(8-\frac{1}{8}\right)+\frac{1}{8}=8$.`,
          String.raw`בסדרה הנדסית $b_6=b_3q^3$, ולכן $q^3=\frac{64}{8}=8$, כלומר $q=2$.`,
          String.raw`$b_1=\frac{b_3}{q^2}=\frac{8}{4}=2$, ולכן $b_n=2\cdot2^{n-1}=2^n$.`,
        ],
        finalAnswer: String.raw`$b_1=2$, והמנה $q=2$.`,
      },
      {
        id: '35581-2-101-b',
        label: 'ב',
        statement: String.raw`מצאו את $c_1$ ואת המנה של הסדרה $c_n$.`,
        hints: [
          String.raw`חשבו את $c_6=b_6-a_6$.`,
          String.raw`$\frac{c_6}{c_3}$ שווה לחזקה השלישית של המנה.`,
        ],
        solutionSteps: [
          String.raw`$a_6=2^6-\frac{1}{2^6}=64-\frac{1}{64}$, ולכן $c_6=b_6-a_6=64-\left(64-\frac{1}{64}\right)=\frac{1}{64}$.`,
          String.raw`נסמן ב-$r$ את מנת הסדרה $c_n$: $r^3=\frac{c_6}{c_3}=\frac{1/64}{1/8}=\frac{1}{8}$, ולכן $r=\frac{1}{2}$.`,
          String.raw`$c_1=\frac{c_3}{r^2}=\frac{1/8}{1/4}=\frac{1}{2}$, כלומר $c_n=\left(\frac{1}{2}\right)^n$.`,
          String.raw`בדיקה: $b_n-c_n=2^n-\frac{1}{2^n}=a_n$ לכל $n$.`,
        ],
        finalAnswer: String.raw`$c_1=\frac{1}{2}$, והמנה $r=\frac{1}{2}$.`,
      },
      {
        id: '35581-2-101-c',
        label: 'ג',
        statement: String.raw`את סכום $n$ האיברים הראשונים בסדרה $a_n$ נסמן ב-$A_n$, את סכום $n$ האיברים הראשונים בסדרה $b_n$ נסמן ב-$B_n$, ואת סכום $n$ האיברים הראשונים בסדרה $c_n$ נסמן ב-$C_n$.

הראו ש-$C_n=B_n-A_n$.`,
        hints: [
          String.raw`כתבו את $A_n$ כסכום של ההפרשים $b_k-c_k$.`,
          String.raw`סדרו מחדש את המחוברים: כל האיברים $b_k$ יחד וכל האיברים $c_k$ יחד.`,
        ],
        solutionSteps: [
          String.raw`$A_n=a_1+a_2+\dots+a_n=(b_1-c_1)+(b_2-c_2)+\dots+(b_n-c_n)$.`,
          String.raw`נקבץ: $A_n=(b_1+b_2+\dots+b_n)-(c_1+c_2+\dots+c_n)=B_n-C_n$.`,
          String.raw`לכן $C_n=B_n-A_n$ לכל $n$ טבעי.`,
        ],
        finalAnswer: String.raw`$A_n=B_n-C_n$, ולכן $C_n=B_n-A_n$.`,
      },
      {
        id: '35581-2-101-d',
        label: 'ד',
        statement: String.raw`עבור אילו ערכי $n$ מתקיים אי-השוויון $0.9<B_n-A_n<1$?`,
        hints: [
          String.raw`לפי סעיף ג, $B_n-A_n=C_n$ – סכום של סדרה הנדסית.`,
          String.raw`$C_n=\frac{c_1(1-r^n)}{1-r}$ עם $c_1=r=\frac{1}{2}$.`,
          String.raw`$C_n=1-\left(\frac{1}{2}\right)^n$. התנאי $C_n<1$ מתקיים תמיד; נשאר לפתור $\left(\frac{1}{2}\right)^n<0.1$.`,
        ],
        solutionSteps: [
          String.raw`לפי סעיף ג: $B_n-A_n=C_n$.`,
          String.raw`לפי נוסחת הסכום של סדרה הנדסית: $C_n=\frac{\frac12\left(1-\left(\frac12\right)^n\right)}{1-\frac12}=1-\frac{1}{2^n}$.`,
          String.raw`$C_n<1$ מתקיים לכל $n$, כי $\frac{1}{2^n}>0$.`,
          String.raw`$C_n>0.9$ שקול ל-$\frac{1}{2^n}<0.1$, כלומר ל-$2^n>10$.`,
          String.raw`$2^3=8<10$ ו-$2^4=16>10$, והסדרה $2^n$ עולה, ולכן אי-השוויון מתקיים בדיוק עבור $n\ge4$.`,
        ],
        finalAnswer: String.raw`לכל $n$ טבעי המקיים $n\ge4$.`,
      },
    ],
  },

  // ───────────────────────────── שאלה 3 – הסתברות ─────────────────────────────
  {
    id: '35581-3-101',
    questionnaire: '35581',
    slot: 3,
    title: 'בגרות חורף תשע״ד: חוג לריקודי עם וחוג לתאטרון',
    topicId: 'probability',
    subtopicIds: ['probability-conditional', 'probability-binomial'],
    difficulty: 2,
    estimatedMinutes: 20,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/חורף, תשע"ד/035806/תרגיל 3', 'חורף, תשע"ד', 3),
    sections: [
      {
        id: '35581-3-101-a',
        label: 'א',
        statement: String.raw`בעיר מסוימת יש תושבים המשתתפים בחוג לריקודי עם, יש תושבים המשתתפים בחוג לתאטרון ויש תושבים המשתתפים בשני החוגים.

נמצא כי המאורע ״תושב העיר משתתף בחוג לריקודי עם״ והמאורע ״תושב העיר משתתף בחוג לתאטרון״ הם מאורעות בלתי תלויים.

מספר התושבים שמשתתפים בחוג לריקודי עם גדול פי 2 ממספר התושבים שמשתתפים בחוג לתאטרון.

מבין התושבים שמשתתפים בחוג לתאטרון, 60% משתתפים בחוג לריקודי עם.

מהו אחוז התושבים בעיר שמשתתפים בחוג לריקודי עם וגם בחוג לתאטרון?`,
        hints: [
          String.raw`סמנו: R – משתתף בריקודי עם, T – משתתף בתאטרון. הנתון האחרון הוא $P(R|T)=0.6$.`,
          String.raw`במאורעות בלתי תלויים $P(R|T)=P(R)$.`,
          String.raw`מ-$P(R)=2P(T)$ מצאו את $P(T)$, ואז $P(R\cap T)=P(R)\cdot P(T)$.`,
        ],
        solutionSteps: [
          String.raw`נסמן ב-R את המאורע ״משתתף בחוג לריקודי עם״ וב-T את המאורע ״משתתף בחוג לתאטרון״. נתון: $P(R)=2P(T)$ ו-$P(R|T)=0.6$.`,
          String.raw`R ו-T בלתי תלויים, ולכן $P(R)=P(R|T)=0.6$.`,
          String.raw`מכאן $P(T)=\frac{P(R)}{2}=0.3$.`,
          String.raw`$P(R\cap T)=P(R)\cdot P(T)=0.6\cdot0.3=0.18$ (ובאותה מידה $P(R\cap T)=P(T)\cdot P(R|T)=0.3\cdot0.6$).`,
        ],
        finalAnswer: String.raw`18% מתושבי העיר.`,
        numericAnswer: 18,
      },
      {
        id: '35581-3-101-b',
        label: 'ב',
        statement: String.raw`יום אחד נערך בעיר כנס שהשתתפו בו כל התושבים המשתתפים בחוג לריקודי עם, ורק הם. עיתונאי ראיין 6 משתתפים בכנס שנבחרו באקראי.

מהי ההסתברות שלפחות 2 מהם משתתפים בחוג לתאטרון?`,
        hints: [
          String.raw`בכנס נמצאים רק משתתפי ריקודי העם, ולכן ההסתברות שמשתתף בכנס משתתף גם בתאטרון היא $P(T|R)$.`,
          String.raw`בגלל אי-התלות $P(T|R)=P(T)=0.3$. מספר המשתתפים בתאטרון מבין 6 המרואיינים מתפלג בינומית.`,
          String.raw`השתמשו במאורע המשלים: $P(X\ge2)=1-P(X=0)-P(X=1)$.`,
        ],
        solutionSteps: [
          String.raw`משתתף בכנס הוא תושב שמשתתף בחוג לריקודי עם. ההסתברות שהוא משתתף גם בחוג לתאטרון: $P(T|R)=\frac{P(R\cap T)}{P(R)}=\frac{0.18}{0.6}=0.3$ (כצפוי מאי-התלות).`,
          String.raw`נסמן ב-X את מספר המרואיינים שמשתתפים בחוג לתאטרון. מספר המשתתפים בכנס גדול, ולכן אפשר להתייחס לבחירות כבלתי תלויות: X מתפלג בינומית עם $n=6$, $p=0.3$.`,
          String.raw`לפי נוסחת ברנולי: $P(X=0)=0.7^6=0.117649$ ו-$P(X=1)=\binom{6}{1}\cdot0.3\cdot0.7^5=0.302526$.`,
          String.raw`$P(X\ge2)=1-0.117649-0.302526=0.579825$.`,
        ],
        finalAnswer: String.raw`$P(X\ge2)=0.579825\approx0.58$`,
        numericAnswer: 0.579825,
      },
    ],
  },
  {
    id: '35581-3-102',
    questionnaire: '35581',
    slot: 3,
    title: 'בגרות חורף תשע״ה: קבוצות לריאיון ברדיו ובטלוויזיה',
    topicId: 'probability',
    subtopicIds: ['probability-binomial', 'probability-conditional'],
    difficulty: 2,
    estimatedMinutes: 20,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/חורף, תשע"ה/035806/תרגיל 3', 'חורף, תשע"ה', 3),
    sections: [
      {
        id: '35581-3-102-a',
        label: 'א',
        statement: String.raw`ביישוב גדול $\frac{1}{3}$ מהתושבים הם נשים, והשאר הם גברים.

מבין התושבים בוחרים באקראי שתי קבוצות:
קבוצה של 4 אנשים (נשים / גברים) לריאיון ברדיו,
וקבוצה של 4 אנשים (נשים / גברים) לריאיון בטלוויזיה.

מהי ההסתברות שבכל קבוצה יש בדיוק 2 גברים?`,
        hints: [
          String.raw`היישוב גדול, ולכן כל בחירה היא ניסוי בלתי תלוי שבו ההסתברות לבחור גבר היא $\frac{2}{3}$.`,
          String.raw`חשבו לפי נוסחת ברנולי את ההסתברות שבקבוצה אחת של 4 יש בדיוק 2 גברים.`,
          String.raw`שתי הקבוצות נבחרות באופן בלתי תלוי – כפלו את ההסתברויות.`,
        ],
        solutionSteps: [
          String.raw`היישוב גדול, ולכן אפשר להתייחס לבחירות כבלתי תלויות: בכל בחירה ההסתברות לגבר היא $p=\frac{2}{3}$ ולאישה $\frac{1}{3}$.`,
          String.raw`נסמן ב-X את מספר הגברים בקבוצה של 4. לפי נוסחת ברנולי: $P(X=2)=\binom{4}{2}\left(\frac{2}{3}\right)^2\left(\frac{1}{3}\right)^2=6\cdot\frac{4}{9}\cdot\frac{1}{9}=\frac{24}{81}=\frac{8}{27}$.`,
          String.raw`שתי הקבוצות בלתי תלויות, ולכן ההסתברות שבכל אחת מהן בדיוק 2 גברים היא $\left(\frac{8}{27}\right)^2=\frac{64}{729}\approx0.0878$.`,
        ],
        finalAnswer: String.raw`$\frac{64}{729}\approx0.0878$`,
        numericAnswer: 64 / 729,
      },
      {
        id: '35581-3-102-b',
        label: 'ב',
        statement: String.raw`ידוע כי בקבוצה שנבחרה לריאיון ברדיו היו לכל היותר 2 גברים. מהי ההסתברות שהיו בקבוצה זו בדיוק 2 גברים?`,
        hints: [
          String.raw`זו הסתברות מותנית: $P(X=2\mid X\le2)=\frac{P(X=2)}{P(X\le2)}$, כי המאורע $X=2$ מוכל במאורע $X\le2$.`,
          String.raw`חשבו את $P(X=0)$ ואת $P(X=1)$ לפי נוסחת ברנולי.`,
        ],
        solutionSteps: [
          String.raw`נדרש $P(X=2\mid X\le2)=\frac{P(X=2\cap X\le2)}{P(X\le2)}=\frac{P(X=2)}{P(X\le2)}$.`,
          String.raw`$P(X=0)=\left(\frac13\right)^4=\frac{1}{81}$, $P(X=1)=\binom41\cdot\frac23\cdot\left(\frac13\right)^3=\frac{8}{81}$, ומסעיף א $P(X=2)=\frac{24}{81}$.`,
          String.raw`$P(X\le2)=\frac{1+8+24}{81}=\frac{33}{81}$.`,
          String.raw`$P(X=2\mid X\le2)=\frac{24/81}{33/81}=\frac{24}{33}=\frac{8}{11}\approx0.727$.`,
        ],
        finalAnswer: String.raw`$\frac{8}{11}\approx0.727$`,
        numericAnswer: 8 / 11,
      },
    ],
  },
  {
    id: '35581-3-103',
    questionnaire: '35581',
    slot: 3,
    title: 'בגרות קיץ תשע״ז: קלנועיות בבית אבות',
    topicId: 'probability',
    subtopicIds: ['probability-binomial', 'probability-conditional'],
    difficulty: 3,
    estimatedMinutes: 25,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/קיץ, תשע"ז/035806/תרגיל 3', 'קיץ, תשע"ז', 3),
    sections: [
      {
        id: '35581-3-103-a',
        label: 'א',
        statement: String.raw`בבית אבות גדול יש לכמה מן הדיירים קלנועית, ולשאר אין.

אם בוחרים באקראי 9 דיירים מבית האבות הזה, ההסתברות של-4 מהם בדיוק יש קלנועית גדולה פי 24 מן ההסתברות של-6 מהם בדיוק יש קלנועית.

מהי ההסתברות שלדייר שנבחר באקראי יש קלנועית?`,
        hints: [
          String.raw`סמנו ב-$p$ את ההסתברות שלדייר יש קלנועית, ורשמו לפי נוסחת ברנולי את $P(X=4)$ ואת $P(X=6)$ עבור $n=9$.`,
          String.raw`$\binom94=126$ ו-$\binom96=84$. אחרי חלוקה ב-$p^4(1-p)^3$ נשארת משוואה פשוטה ב-$p$.`,
          String.raw`מתקבל $(1-p)^2=16p^2$; זכרו ש-$0<p<1$.`,
        ],
        solutionSteps: [
          String.raw`נסמן ב-$p$ את ההסתברות שלדייר יש קלנועית, וב-X את מספר בעלי הקלנועית מבין 9 הנבחרים. בית האבות גדול, ולכן X מתפלג בינומית: $P(X=k)=\binom{9}{k}p^k(1-p)^{9-k}$.`,
          String.raw`הנתון: $\binom94p^4(1-p)^5=24\binom96p^6(1-p)^3$, כלומר $126p^4(1-p)^5=24\cdot84\,p^6(1-p)^3$.`,
          String.raw`נחלק ב-$126p^4(1-p)^3>0$: $(1-p)^2=\frac{2016}{126}p^2=16p^2$.`,
          String.raw`מאחר ש-$0<p<1$, גם $1-p>0$ וגם $4p>0$, ולכן מ-$(1-p)^2=(4p)^2$ נובע $1-p=4p$, כלומר $p=\frac{1}{5}=0.2$.`,
        ],
        finalAnswer: String.raw`$p=0.2$`,
        numericAnswer: 0.2,
      },
      {
        id: '35581-3-103-b',
        label: 'ב',
        statement: String.raw`בוחרים באקראי 6 דיירים מבית האבות. ידוע שלפחות ל-3 מהם יש קלנועית. מהי ההסתברות של-4 מהם בדיוק יש קלנועית?`,
        hints: [
          String.raw`סמנו ב-Y את מספר בעלי הקלנועית מבין 6 ($n=6$, $p=0.2$). דרוש $P(Y=4\mid Y\ge3)$.`,
          String.raw`$P(Y\ge3)=P(Y=3)+P(Y=4)+P(Y=5)+P(Y=6)$.`,
        ],
        solutionSteps: [
          String.raw`נסמן ב-Y את מספר בעלי הקלנועית מבין 6 הנבחרים: התפלגות בינומית עם $n=6$, $p=0.2$. המאורע $Y=4$ מוכל במאורע $Y\ge3$, ולכן $P(Y=4\mid Y\ge3)=\frac{P(Y=4)}{P(Y\ge3)}$.`,
          String.raw`$P(Y=3)=\binom63\cdot0.2^3\cdot0.8^3=0.08192$ ו-$P(Y=4)=\binom64\cdot0.2^4\cdot0.8^2=0.01536$.`,
          String.raw`$P(Y=5)=\binom65\cdot0.2^5\cdot0.8=0.001536$ ו-$P(Y=6)=0.2^6=0.000064$.`,
          String.raw`$P(Y\ge3)=0.08192+0.01536+0.001536+0.000064=0.09888$.`,
          String.raw`$P(Y=4\mid Y\ge3)=\frac{0.01536}{0.09888}=\frac{16}{103}\approx0.155$.`,
        ],
        finalAnswer: String.raw`$\frac{16}{103}\approx0.155$`,
        numericAnswer: 16 / 103,
      },
      {
        id: '35581-3-103-c',
        label: 'ג',
        statement: String.raw`בוחרים באקראי דיירים מבית האבות, בזה אחר זה, עד של-3 מהם בדיוק יש קלנועית. מהי ההסתברות שייבחרו בדרך זו בדיוק 6 דיירים?`,
        hints: [
          String.raw`נבחרים בדיוק 6 דיירים אם לדייר השישי יש קלנועית, ובין חמשת הקודמים יש בדיוק 2 בעלי קלנועית.`,
          String.raw`חשבו לפי נוסחת ברנולי את ההסתברות לבדיוק 2 מתוך 5, וכפלו בהסתברות שלדייר השישי יש קלנועית.`,
        ],
        solutionSteps: [
          String.raw`הבחירה נעצרת אחרי הדייר השישי בדיוק כאשר לדייר השישי יש קלנועית ומבין חמשת הראשונים יש קלנועית לבדיוק 2 (עם פחות מ-2 היינו ממשיכים, ועם 3 היינו נעצרים קודם).`,
          String.raw`ההסתברות שמבין 5 הראשונים בדיוק ל-2 יש קלנועית: $\binom52\cdot0.2^2\cdot0.8^3=10\cdot0.04\cdot0.512=0.2048$.`,
          String.raw`הבחירות בלתי תלויות, ולכן ההסתברות המבוקשת היא $0.2048\cdot0.2=0.04096$.`,
        ],
        finalAnswer: String.raw`$0.04096$`,
        numericAnswer: 0.04096,
      },
    ],
  },
  {
    id: '35581-3-104',
    questionnaire: '35581',
    slot: 3,
    title: 'בגרות קיץ תשע״ד מועד ב: מסלולי הטיול השנתי',
    topicId: 'probability',
    subtopicIds: ['probability-conditional', 'probability-trees', 'probability-basics'],
    difficulty: 2,
    estimatedMinutes: 20,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/קיץ ב, תשע"ד/035806/תרגיל 3', 'קיץ ב, תשע"ד', 3),
    sections: [
      {
        id: '35581-3-104-a',
        label: 'א',
        statement: String.raw`בעיר גדולה כל אחד מתלמידי כיתות י״ב בשנה מסוימת בוחר באחד משני המסלולים לטיול שנתי: מסלול א׳ או מסלול ב׳.

נמצא:
75% מן התלמידים שבחרו במסלול א׳ הן בנות.
10% מן הבנות בחרו במסלול ב׳.
40% מן התלמידים הם בנות.

בוחרים באקראי תלמיד י״ב (בן / בת). מהי ההסתברות שהוא בחר במסלול א׳?`,
        hints: [
          String.raw`סמנו: G – התלמיד הוא בת, A – התלמיד בחר במסלול א׳. הנתונים: $P(G\mid A)=0.75$, $P(\bar A\mid G)=0.1$, $P(G)=0.4$.`,
          String.raw`חשבו את $P(G\cap A)=P(G)\cdot P(A\mid G)$.`,
          String.raw`$P(G\mid A)=\frac{P(G\cap A)}{P(A)}$ – בודדו את $P(A)$.`,
        ],
        solutionSteps: [
          String.raw`נסמן ב-G את המאורע ״התלמיד הוא בת״ וב-A את המאורע ״התלמיד בחר במסלול א׳״. נתון: $P(G)=0.4$, $P(\bar A\mid G)=0.1$, $P(G\mid A)=0.75$.`,
          String.raw`90% מהבנות בחרו במסלול א׳, כלומר $P(A\mid G)=0.9$, ולכן $P(G\cap A)=0.4\cdot0.9=0.36$.`,
          String.raw`לפי הגדרת ההסתברות המותנית: $P(G\mid A)=\frac{P(G\cap A)}{P(A)}$, כלומר $0.75=\frac{0.36}{P(A)}$.`,
          String.raw`$P(A)=\frac{0.36}{0.75}=0.48$.`,
        ],
        finalAnswer: String.raw`$P(A)=0.48$`,
        numericAnswer: 0.48,
      },
      {
        id: '35581-3-104-b',
        label: 'ב',
        statement: String.raw`כאשר בוחרים באקראי תלמיד י״ב (בן / בת), האם המאורע ״התלמיד הוא בת״ והמאורע ״התלמיד (בן / בת) בחר במסלול א׳״ הם מאורעות בלתי תלויים? נמקו.`,
        hints: [
          String.raw`שני מאורעות בלתי תלויים אם ורק אם $P(G\cap A)=P(G)\cdot P(A)$.`,
          String.raw`השוו את $P(G\cap A)=0.36$ ל-$0.4\cdot0.48$.`,
        ],
        solutionSteps: [
          String.raw`שני מאורעות בלתי תלויים אם ורק אם $P(G\cap A)=P(G)\cdot P(A)$.`,
          String.raw`$P(G)\cdot P(A)=0.4\cdot0.48=0.192$, ואילו מסעיף א $P(G\cap A)=0.36$.`,
          String.raw`$0.36\ne0.192$, ולכן המאורעות תלויים. (באופן שקול: $P(A\mid G)=0.9\ne P(A)=0.48$ – בת בוחרת במסלול א׳ בהסתברות גבוהה יותר מתלמיד כלשהו.)`,
        ],
        finalAnswer: String.raw`המאורעות תלויים, כי $P(G\cap A)=0.36\ne P(G)\cdot P(A)=0.192$.`,
      },
      {
        id: '35581-3-104-c',
        label: 'ג',
        statement: String.raw`בחרו באקראי כמה בנות מבין התלמידים. נמצא שההסתברות שלפחות אחת מהן בחרה במסלול א׳ היא 0.99. (הבחירות של המסלולים על ידי הבנות שנבחרו הן בלתי תלויות.)

כמה בנות נבחרו?`,
        hints: [
          String.raw`המאורע המשלים ל״לפחות אחת בחרה במסלול א׳״ הוא ״כולן בחרו במסלול ב׳״.`,
          String.raw`בת בוחרת במסלול ב׳ בהסתברות 0.1, ולכן $n$ בנות בוחרות כולן במסלול ב׳ בהסתברות $0.1^n$.`,
        ],
        solutionSteps: [
          String.raw`נסמן ב-$n$ את מספר הבנות שנבחרו. המשלים של ״לפחות אחת בחרה במסלול א׳״ הוא ״כל $n$ הבנות בחרו במסלול ב׳״.`,
          String.raw`כל בת בחרה במסלול ב׳ בהסתברות 0.1, והבחירות בלתי תלויות, ולכן ההסתברות שכולן בחרו במסלול ב׳ היא $0.1^n$.`,
          String.raw`$1-0.1^n=0.99$, כלומר $0.1^n=0.01=0.1^2$, ולכן $n=2$.`,
        ],
        finalAnswer: String.raw`נבחרו 2 בנות.`,
        numericAnswer: 2,
      },
    ],
  },
  {
    id: '35581-3-105',
    questionnaire: '35581',
    slot: 3,
    title: 'בגרות קיץ תשע״ה מועד ב: הרגלי האכילה של סטודנטים',
    topicId: 'probability',
    subtopicIds: ['probability-binomial', 'probability-conditional', 'probability-trees'],
    difficulty: 2,
    estimatedMinutes: 25,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/קיץ ב, תשע"ה/035806/תרגיל 3', 'קיץ ב, תשע"ה', 3),
    sections: [
      {
        id: '35581-3-105-a',
        label: 'א',
        statement: String.raw`חוקר עורך מחקר על הרגלי האכילה של סטודנטים באוניברסיטה גדולה במשך יום לימודים.

חלק מהסטודנטים מביאים תמיד אוכל מהבית, והשאר אינם מביאים אוכל מהבית.
כל הסטודנטים שמביאים אוכל מהבית אוכלים אותו במשך היום ואינם אוכלים בקפטריה.
הסטודנטים שאינם מביאים אוכל מהבית אוכלים בקפטריה או אינם אוכלים במשך היום.

נמצא כי אם בוחרים באקראי 4 סטודנטים, ההסתברות שבדיוק 2 מהם מביאים אוכל מהבית גדולה פי 6 מההסתברות שבדיוק 1 מהם מביא אוכל מהבית.

מהו אחוז הסטודנטים שמביאים אוכל מהבית?`,
        hints: [
          String.raw`סמנו ב-$p$ את ההסתברות שסטודנט מביא אוכל מהבית, ורשמו לפי נוסחת ברנולי עם $n=4$ את $P(X=2)$ ואת $P(X=1)$.`,
          String.raw`$6p^2(1-p)^2=6\cdot4p(1-p)^3$. חלקו ב-$6p(1-p)^2$.`,
        ],
        solutionSteps: [
          String.raw`נסמן ב-$p$ את ההסתברות שסטודנט מביא אוכל מהבית, וב-X את מספר מביאי האוכל מבין 4 הנבחרים. האוניברסיטה גדולה, ולכן X מתפלג בינומית עם $n=4$.`,
          String.raw`הנתון: $\binom42p^2(1-p)^2=6\cdot\binom41p(1-p)^3$, כלומר $6p^2(1-p)^2=24p(1-p)^3$.`,
          String.raw`נחלק ב-$6p(1-p)^2>0$: $p=4(1-p)$, ולכן $5p=4$ ו-$p=0.8$.`,
        ],
        finalAnswer: String.raw`80% מהסטודנטים מביאים אוכל מהבית.`,
        numericAnswer: 80,
      },
      {
        id: '35581-3-105-b',
        label: 'ב',
        statement: String.raw`החוקר בחר באקראי 8 סטודנטים באוניברסיטה. מהי ההסתברות שלפחות אחד מהם מביא אוכל מהבית, אבל לא כולם?`,
        hints: [
          String.raw`נסמן ב-Y את מספר מביאי האוכל מבין 8 ($n=8$, $p=0.8$). דרוש $P(1\le Y\le7)$.`,
          String.raw`השתמשו במשלים: $1-P(Y=0)-P(Y=8)$.`,
        ],
        solutionSteps: [
          String.raw`נסמן ב-Y את מספר מביאי האוכל מהבית מבין 8 הנבחרים: התפלגות בינומית עם $n=8$, $p=0.8$.`,
          String.raw`המאורע ״לפחות אחד, אבל לא כולם״ הוא $1\le Y\le7$, והמשלים שלו הוא $Y=0$ או $Y=8$.`,
          String.raw`$P(Y=0)=0.2^8=0.00000256$ ו-$P(Y=8)=0.8^8=0.16777216$.`,
          String.raw`$P(1\le Y\le7)=1-0.00000256-0.16777216=0.83222528\approx0.832$.`,
        ],
        finalAnswer: String.raw`$0.83222528\approx0.832$`,
        numericAnswer: 0.83222528,
      },
      {
        id: '35581-3-105-c',
        label: 'ג',
        statement: String.raw`נמצא כי 60% מהסטודנטים שאינם מביאים אוכל מהבית אינם אוכלים במשך היום. מהו אחוז הסטודנטים באוניברסיטה שאוכלים בקפטריה?`,
        hints: [
          String.raw`בנו עץ: שלב ראשון – מביא / לא מביא אוכל מהבית; שלב שני (רק למי שלא מביא) – אוכל בקפטריה / לא אוכל במשך היום.`,
          String.raw`40% מאלה שאינם מביאים אוכל אוכלים בקפטריה, ומביאי האוכל אינם אוכלים בקפטריה.`,
        ],
        solutionSteps: [
          String.raw`מסעיף א: 20% מהסטודנטים אינם מביאים אוכל מהבית.`,
          String.raw`מבין אלה, 60% אינם אוכלים במשך היום, והשאר – $100\%-60\%=40\%$ – אוכלים בקפטריה (אלה שתי האפשרויות היחידות שלהם).`,
          String.raw`מי שמביא אוכל מהבית אינו אוכל בקפטריה, ולכן ההסתברות שסטודנט אוכל בקפטריה היא $0.2\cdot0.4=0.08$, כלומר 8% מהסטודנטים.`,
        ],
        finalAnswer: String.raw`8% מהסטודנטים אוכלים בקפטריה.`,
        numericAnswer: 8,
      },
      {
        id: '35581-3-105-d',
        label: 'ד',
        statement: String.raw`מהי ההסתברות לבחור סטודנט שמביא אוכל מהבית מבין הסטודנטים שאוכלים במשך היום?`,
        hints: [
          String.raw`מי אוכל במשך היום? כל מביאי האוכל מהבית, ובנוסף אלה שאוכלים בקפטריה.`,
          String.raw`סמנו H – מביא אוכל מהבית, E – אוכל במשך היום, וחשבו $P(H\mid E)=\frac{P(H\cap E)}{P(E)}$.`,
        ],
        solutionSteps: [
          String.raw`נסמן: H – הסטודנט מביא אוכל מהבית, E – הסטודנט אוכל במשך היום. כל מי שמביא אוכל מהבית אוכל אותו במשך היום, ולכן $P(H\cap E)=P(H)=0.8$.`,
          String.raw`הסטודנטים שאוכלים במשך היום הם מביאי האוכל (0.8) ואוכלי הקפטריה (0.08, סעיף ג), ולכן $P(E)=0.8+0.08=0.88$.`,
          String.raw`$P(H\mid E)=\frac{0.8}{0.88}=\frac{10}{11}\approx0.909$.`,
        ],
        finalAnswer: String.raw`$\frac{10}{11}\approx0.909$`,
        numericAnswer: 10 / 11,
      },
    ],
  },
  {
    id: '35581-3-106',
    questionnaire: '35581',
    slot: 3,
    title: 'בגרות קיץ תשע״ד מועד ג: עובדים בעלי השכלה גבוהה',
    topicId: 'probability',
    subtopicIds: ['probability-binomial', 'probability-conditional'],
    difficulty: 2,
    estimatedMinutes: 20,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני (או אקסטרני)/קיץ ג, תשע"ד/035806/תרגיל 3', 'קיץ ג, תשע"ד', 3),
    sections: [
      {
        id: '35581-3-106-a',
        label: 'א',
        statement: String.raw`מבין העובדים בחברה גדולה בוחרים באקראי 4 עובדים. ההסתברות שלכל היותר ל-3 עובדים יש השכלה גבוהה היא $\frac{255}{256}$.

לאיזה אחוז מהעובדים יש השכלה גבוהה?`,
        hints: [
          String.raw`המשלים של ״לכל היותר ל-3 מתוך 4״ הוא ״לכל ה-4״.`,
          String.raw`$p^4=1-\frac{255}{256}=\frac{1}{256}$.`,
        ],
        solutionSteps: [
          String.raw`נסמן ב-$p$ את ההסתברות שלעובד יש השכלה גבוהה, וב-X את מספר בעלי ההשכלה הגבוהה מבין 4 הנבחרים. החברה גדולה, ולכן X מתפלג בינומית עם $n=4$.`,
          String.raw`$P(X\le3)=1-P(X=4)=1-p^4$, ולכן $1-p^4=\frac{255}{256}$, כלומר $p^4=\frac{1}{256}$.`,
          String.raw`$0<p<1$ ו-$4^4=256$, ולכן $p=\frac{1}{4}$.`,
        ],
        finalAnswer: String.raw`ל-25% מהעובדים יש השכלה גבוהה.`,
        numericAnswer: 25,
      },
      {
        id: '35581-3-106-b',
        label: 'ב',
        statement: String.raw`מהי ההסתברות שמבין 4 עובדים שבוחרים באקראי, ל-3 אין השכלה גבוהה?`,
        hints: [
          String.raw`ל-3 בדיוק מתוך 4 אין השכלה גבוהה בדיוק כאשר לעובד אחד יש השכלה גבוהה.`,
          String.raw`נוסחת ברנולי עם $n=4$, $p=\frac14$, $k=1$.`,
        ],
        solutionSteps: [
          String.raw`ל-3 מתוך 4 אין השכלה גבוהה בדיוק כאשר לעובד אחד בלבד יש השכלה גבוהה, כלומר $X=1$.`,
          String.raw`$P(X=1)=\binom41\cdot\frac14\cdot\left(\frac34\right)^3=4\cdot\frac14\cdot\frac{27}{64}=\frac{27}{64}$.`,
          String.raw`$\frac{27}{64}=0.421875$.`,
        ],
        finalAnswer: String.raw`$\frac{27}{64}\approx0.422$`,
        numericAnswer: 27 / 64,
      },
      {
        id: '35581-3-106-c',
        label: 'ג',
        statement: String.raw`40% מעובדי החברה הן נשים. ל-$\frac{1}{4}$ מהנשים יש השכלה גבוהה.

מבין העובדים שיש להם השכלה גבוהה בחרו באקראי שני עובדים. מהי ההסתברות ששני העובדים הם נשים?`,
        hints: [
          String.raw`סמנו W – העובד הוא אישה, H – לעובד השכלה גבוהה. חשבו $P(W\cap H)=0.4\cdot\frac14$.`,
          String.raw`$P(W\mid H)=\frac{P(W\cap H)}{P(H)}$, ומסעיף א $P(H)=\frac14$.`,
          String.raw`החברה גדולה, ולכן שתי הבחירות בלתי תלויות – העלו בריבוע.`,
        ],
        solutionSteps: [
          String.raw`נסמן: W – העובד הוא אישה, H – לעובד השכלה גבוהה. $P(W)=0.4$ ו-$P(H\mid W)=\frac14$, ולכן $P(W\cap H)=0.4\cdot\frac14=0.1$.`,
          String.raw`מסעיף א $P(H)=0.25$, ולכן ההסתברות שעובד בעל השכלה גבוהה הוא אישה: $P(W\mid H)=\frac{0.1}{0.25}=0.4$.`,
          String.raw`שני העובדים נבחרים מבין בעלי ההשכלה הגבוהה בחברה גדולה, ולכן הבחירות בלתי תלויות, וההסתברות ששניהם נשים היא $0.4\cdot0.4=0.16$.`,
        ],
        finalAnswer: String.raw`$0.16$`,
        numericAnswer: 0.16,
      },
    ],
  },
  // ───────────────────────────── שאלה 4 – גאומטריה במישור ─────────────────────────────
  {
    id: '35581-4-101',
    questionnaire: '35581',
    slot: 4,
    title: 'בגרות חורף תש״ע: מרובע חסום ומשולשים חופפים',
    topicId: 'euclidean-geometry',
    subtopicIds: ['geo-cyclic-quadrilaterals', 'geo-circle-angles', 'geo-bisector-similarity', 'geo-similar-altitudes-areas', 'geo-thales-midline', 'geo-polygons-congruence'],
    difficulty: 3,
    estimatedMinutes: 25,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/חורף, תש"ע (ניסוי)/035806/תרגיל 4', 'חורף, תש"ע (ניסוי)', 4),
    figureSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" stroke="currentColor" fill="none" stroke-width="2">
  <circle cx="160" cy="148" r="72" stroke-width="1.5" />
  <polygon points="124,85.65 196,85.65 232,148 88,148" />
  <line x1="124" y1="85.65" x2="160" y2="23.29" />
  <line x1="196" y1="85.65" x2="160" y2="23.29" />
  <line x1="160" y1="148" x2="196" y2="85.65" stroke-width="1.5" />
  <circle cx="160" cy="148" r="2.5" fill="currentColor" />
  <g fill="currentColor" stroke="none" font-size="16" font-family="sans-serif">
    <text x="106" y="82">A</text>
    <text x="202" y="82">B</text>
    <text x="238" y="160">C</text>
    <text x="72" y="160">D</text>
    <text x="155" y="17">E</text>
    <text x="154" y="168">O</text>
    <text x="182" y="142" font-size="14">α</text>
  </g>
</svg>`,
    sections: [
      {
        id: '35581-4-101-a',
        label: 'א',
        statement: String.raw`במעגל שמרכזו O חסום מרובע ABCD. DC הוא קוטר. המשכי הצלעות DA ו-CB נפגשים בנקודה E (ראו שרטוט).

נתון: $OB\parallel DE$, $\angle BOC=\alpha$.

הביעו באמצעות $\alpha$ את $\angle ABO$.`,
        hints: [
          String.raw`$OB\parallel DE$ והישר DC חותך אותם: מצאו את $\angle ADC$ (זוויות מתאימות).`,
          String.raw`במרובע חסום במעגל סכום כל זוג זוויות נגדיות הוא $180^\circ$: מצאו את $\angle ABC$.`,
          String.raw`המשולש OBC שווה שוקיים ($OB=OC$): מצאו את $\angle OBC$, ואז $\angle ABO=\angle ABC-\angle OBC$.`,
        ],
        solutionSteps: [
          String.raw`$OB\parallel DE$ והישר DC חותך אותם, ולכן $\angle ADC=\angle BOC=\alpha$ (זוויות מתאימות בין ישרים מקבילים).`,
          String.raw`המרובע ABCD חסום במעגל, ולכן סכום הזוויות הנגדיות B ו-D הוא $180^\circ$: $\angle ABC=180^\circ-\alpha$.`,
          String.raw`במשולש OBC: $OB=OC$ (רדיוסים), ולכן $\angle OBC=\angle OCB=\frac{180^\circ-\alpha}{2}=90^\circ-\frac{\alpha}{2}$.`,
          String.raw`הקרן BO נמצאת בתוך הזווית ABC, ולכן $\angle ABO=\angle ABC-\angle OBC=180^\circ-\alpha-\left(90^\circ-\frac{\alpha}{2}\right)=90^\circ-\frac{\alpha}{2}$.`,
        ],
        finalAnswer: String.raw`$\angle ABO=90^\circ-\frac{\alpha}{2}$`,
      },
      {
        id: '35581-4-101-b',
        label: 'ב',
        statement: String.raw`נתון כי שטח המשולש OBC שווה לשטח המשולש BEA. הוכיחו: $\triangle OBC\cong\triangle BEA$.`,
        hints: [
          String.raw`הוכיחו תחילה שהמשולשים דומים: $\angle EBA$ משלימה את $\angle ABC$ ל-$180^\circ$, ו-$\angle BEA$ היא הזווית E במשולש DEC.`,
          String.raw`היחס בין שטחי משולשים דומים שווה לריבוע יחס הדמיון.`,
          String.raw`שטחים שווים, ולכן יחס הדמיון 1 – והצלעות המתאימות שוות.`,
        ],
        solutionSteps: [
          String.raw`E נמצאת על המשך הצלע CB, ולכן $\angle EBA=180^\circ-\angle ABC=180^\circ-(180^\circ-\alpha)=\alpha=\angle BOC$.`,
          String.raw`במשולש DEC: $\angle EDC=\alpha$ (סעיף א) ו-$\angle ECD=\angle BCO=90^\circ-\frac{\alpha}{2}$, ולכן $\angle BEA=180^\circ-\alpha-\left(90^\circ-\frac{\alpha}{2}\right)=90^\circ-\frac{\alpha}{2}=\angle OBC$.`,
          String.raw`לפי משפט הדמיון ז.ז: $\triangle OBC\sim\triangle BEA$, כאשר O מתאים ל-B, B מתאים ל-E ו-C מתאים ל-A.`,
          String.raw`היחס בין שטחי משולשים דומים שווה לריבוע יחס הדמיון $k$. השטחים שווים, ולכן $k^2=1$, כלומר $k=1$.`,
          String.raw`ביחס דמיון 1 הצלעות המתאימות שוות: $OB=BE$, $BC=EA$, $OC=BA$, ולכן $\triangle OBC\cong\triangle BEA$ (צ.צ.צ).`,
        ],
        finalAnswer: String.raw`$\triangle OBC\sim\triangle BEA$ (ז.ז) ויחס השטחים 1, ולכן יחס הדמיון 1 ו-$\triangle OBC\cong\triangle BEA$.`,
      },
      {
        id: '35581-4-101-c',
        label: 'ג',
        statement: String.raw`מצאו את גודל הזווית $\alpha$.`,
        hints: [
          String.raw`O אמצע הקוטר DC ו-$OB\parallel DE$: מה אפשר לומר על הנקודה B בקטע CE?`,
          String.raw`מהחפיפה בסעיף ב: $BE=OB$.`,
          String.raw`השוו את BC לרדיוסים OB ו-OC.`,
        ],
        solutionSteps: [
          String.raw`במשולש DEC הנקודה O היא אמצע הצלע DC, ו-$OB\parallel DE$. ישר היוצא מאמצע צלע במשולש ומקביל לצלע שנייה חוצה את הצלע השלישית, ולכן B אמצע CE: $BC=BE$.`,
          String.raw`מהחפיפה $\triangle OBC\cong\triangle BEA$ (סעיף ב): $BE=OB$.`,
          String.raw`לכן $BC=BE=OB=OC$ (OB ו-OC רדיוסים), והמשולש OBC שווה צלעות.`,
          String.raw`כל זווית במשולש שווה צלעות היא $60^\circ$, ולכן $\alpha=\angle BOC=60^\circ$.`,
        ],
        finalAnswer: String.raw`$\alpha=60^\circ$`,
        numericAnswer: 60,
      },
    ],
  },
  {
    id: '35581-4-102',
    questionnaire: '35581',
    slot: 4,
    title: 'בגרות קיץ תשע״ז: טרפז ישר זווית ומעגל',
    topicId: 'euclidean-geometry',
    subtopicIds: ['geo-circle-tangents', 'geo-circle-angles', 'geo-thales-midline', 'geo-polygons-congruence', 'geo-triangles-quadrilaterals'],
    difficulty: 3,
    estimatedMinutes: 25,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/קיץ, תשע"ז/035806/תרגיל 4', 'קיץ, תשע"ז', 4),
    figureSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" stroke="currentColor" fill="none" stroke-width="2">
  <circle cx="160" cy="130" r="100" stroke-width="1.5" />
  <polygon points="60,50 100,50 220,210 60,210" />
  <line x1="60" y1="130" x2="160" y2="130" stroke-width="1.5" />
  <line x1="60" y1="130" x2="100" y2="210" stroke-width="1.5" stroke-dasharray="5 3" />
  <line x1="60" y1="130" x2="220" y2="210" stroke-width="1.5" stroke-dasharray="5 3" />
  <polyline points="60,198 72,198 72,210" stroke-width="1" />
  <circle cx="160" cy="130" r="2.5" fill="currentColor" />
  <circle cx="60" cy="130" r="2.5" fill="currentColor" />
  <g fill="currentColor" stroke="none" font-size="16" font-family="sans-serif">
    <text x="44" y="48">A</text>
    <text x="104" y="44">B</text>
    <text x="224" y="228">C</text>
    <text x="44" y="228">D</text>
    <text x="42" y="135">E</text>
    <text x="96" y="228">F</text>
    <text x="164" y="124">O</text>
  </g>
</svg>`,
    sections: [
      {
        id: '35581-4-102-a',
        label: 'א',
        statement: String.raw`נתון מעגל שמרכזו O. ABCD הוא טרפז ישר זווית ($\angle ADC=90^\circ$, $AB\parallel DC$).

הצלע AD משיקה למעגל בנקודה E, והנקודות B ו-C נמצאות על המעגל כך ש-BC הוא קוטר.

הצלע DC חותכת את המעגל בנקודה F, כמתואר בשרטוט.

הוכיחו: $\angle BCD=2\angle DEF$.`,
        hints: [
          String.raw`OE רדיוס לנקודת ההשקה, ולכן $OE\perp AD$. מה אפשר לומר על OE ו-DC?`,
          String.raw`המשולש OEC שווה שוקיים. בעזרת זוויות מתחלפות הראו ש-CE חוצה את $\angle BCD$.`,
          String.raw`הזווית בין המשיק ED למיתר EF שווה לזווית ההיקפית הנשענת על המיתר EF מצדו השני: $\angle DEF=\angle ECF$.`,
        ],
        solutionSteps: [
          String.raw`OE רדיוס לנקודת ההשקה, ולכן $OE\perp AD$. גם $DC\perp AD$ (נתון $\angle ADC=90^\circ$), ולכן $OE\parallel DC$ (שני ישרים המאונכים לאותו ישר).`,
          String.raw`$OE=OC$ (רדיוסים), ולכן במשולש OEC: $\angle OEC=\angle OCE$.`,
          String.raw`$OE\parallel DC$ והישר EC חותך אותם, ולכן $\angle OEC=\angle ECD$ (זוויות מתחלפות). מכאן $\angle OCE=\angle ECD$; O נמצאת על BC, ולכן CE חוצה את $\angle BCD$: $\angle BCD=2\angle ECD$.`,
          String.raw`הזווית בין המשיק ED למיתר EF שווה לזווית ההיקפית הנשענת על המיתר EF מצדו השני: $\angle DEF=\angle ECF$.`,
          String.raw`F נמצאת על הצלע DC, ולכן $\angle ECF=\angle ECD$. מכאן $\angle BCD=2\angle ECD=2\angle DEF$.`,
        ],
        finalAnswer: String.raw`$\angle BCD=2\angle ECD=2\angle ECF=2\angle DEF$.`,
      },
      {
        id: '35581-4-102-b',
        label: 'ב',
        statement: String.raw`הוכיחו: $\triangle ABE\cong\triangle DFE$.`,
        hints: [
          String.raw`O אמצע BC ו-$OE\parallel AB\parallel DC$: מה אפשר לומר על הנקודה E?`,
          String.raw`$\angle BFC$ נשענת על הקוטר BC. איזה מרובע הוא ABFD?`,
          String.raw`השתמשו במשפט החפיפה צ.ז.צ.`,
        ],
        solutionSteps: [
          String.raw`O אמצע הקוטר BC, ו-$OE\parallel AB\parallel DC$ (סעיף א). ישר היוצא מאמצע שוק בטרפז ומקביל לבסיסים חוצה את השוק השנייה, ולכן E אמצע AD: $AE=DE$.`,
          String.raw`$\angle BFC=90^\circ$ (זווית היקפית הנשענת על קוטר), ולכן $BF\perp DC$.`,
          String.raw`במרובע ABFD: $\angle ADF=90^\circ$, $\angle DFB=90^\circ$, ו-$\angle DAB=180^\circ-\angle ADC=90^\circ$ (זוויות חד-צדדיות בין המקבילים AB ו-DC). לכן ABFD מלבן, ו-$AB=DF$.`,
          String.raw`במשולשים ABE ו-DFE: $AE=DE$, $\angle BAE=\angle FDE=90^\circ$, $AB=DF$. לפי משפט החפיפה צ.ז.צ: $\triangle ABE\cong\triangle DFE$.`,
        ],
        finalAnswer: String.raw`$\triangle ABE\cong\triangle DFE$ (צ.ז.צ: $AE=DE$, $\angle A=\angle D=90^\circ$, $AB=DF$).`,
      },
      {
        id: '35581-4-102-c',
        label: 'ג',
        statement: String.raw`הוכיחו: $BC=DF+DC$.`,
        hints: [
          String.raw`OE הוא קטע אמצעים בטרפז ABCD.`,
          String.raw`קטע אמצעים בטרפז שווה למחצית סכום הבסיסים, ו-OE הוא רדיוס – מחצית הקוטר BC.`,
        ],
        solutionSteps: [
          String.raw`O אמצע BC ו-E אמצע AD (סעיף ב), ולכן OE קטע אמצעים בטרפז ABCD: $OE=\frac{AB+DC}{2}$.`,
          String.raw`OE רדיוס ו-BC קוטר, ולכן $OE=\frac{BC}{2}$.`,
          String.raw`מכאן $BC=AB+DC$, ומסעיף ב $AB=DF$, ולכן $BC=DF+DC$.`,
        ],
        finalAnswer: String.raw`$BC=2\cdot OE=AB+DC=DF+DC$.`,
      },
    ],
  },

  // ───────────────────────────── שאלה 5 – טריגונומטריה במישור ─────────────────────────────
  {
    id: '35581-5-101',
    questionnaire: '35581',
    slot: 5,
    title: 'בגרות קיץ תשע״ז: תיכונים במשולש שווה שוקיים ומעגל',
    topicId: 'trigonometry',
    subtopicIds: ['trig-triangle-solutions', 'trig-geometry-problems', 'trig-circle-measure', 'geo-thales-midline'],
    difficulty: 2,
    estimatedMinutes: 20,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/קיץ, תשע"ז/035806/תרגיל 5', 'קיץ, תשע"ז', 5),
    figureSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" stroke="currentColor" fill="none" stroke-width="2">
  <polygon points="34.34,190 160,70 285.66,190" />
  <line x1="34.34" y1="190" x2="222.83" y2="130" stroke-width="1.5" />
  <line x1="285.66" y1="190" x2="97.17" y2="130" stroke-width="1.5" />
  <line x1="160" y1="70" x2="160" y2="190" stroke-width="1.5" />
  <circle cx="160" cy="150" r="40" stroke-width="1.5" />
  <circle cx="160" cy="150" r="2.5" fill="currentColor" />
  <g fill="currentColor" stroke="none" font-size="16" font-family="sans-serif">
    <text x="18" y="206">A</text>
    <text x="154" y="62">B</text>
    <text x="290" y="206">C</text>
    <text x="155" y="210">D</text>
    <text x="80" y="126">E</text>
    <text x="228" y="126">F</text>
    <text x="165" y="173">O</text>
  </g>
</svg>`,
    sections: [
      {
        id: '35581-5-101-a',
        label: 'א',
        statement: String.raw`ABC הוא משולש שווה שוקיים ($AB=BC$). AF, CE ו-BD הם התיכונים במשולש, הנחתכים בנקודה O (ראו שרטוט).

הוכיחו: $S_{\triangle BOE}=S_{\triangle COD}$.`,
        hints: [
          String.raw`תיכון במשולש מחלק אותו לשני משולשים שווי שטח (בסיסים שווים ואותו גובה).`,
          String.raw`סמנו $S_{AOE}=S_{BOE}=x$, $S_{BOF}=S_{COF}=y$, $S_{COD}=S_{AOD}=z$, והסבירו מדוע כל זוג שווה.`,
          String.raw`גם התיכונים CE ו-AF מחלקים כל אחד את המשולש ABC לשני חלקים שווי שטח.`,
        ],
        solutionSteps: [
          String.raw`OE תיכון במשולש AOB (E אמצע AB), ולכן $S_{AOE}=S_{BOE}$ – בסיסים שווים $AE=EB$ ואותו גובה מ-O. נסמן שטח זה ב-$x$. באותו אופן $S_{BOF}=S_{COF}=y$ ו-$S_{COD}=S_{AOD}=z$.`,
          String.raw`התיכון CE מחלק את המשולש ABC לשני משולשים שווי שטח: $S_{ACE}=S_{BCE}$, כלומר $x+2z=x+2y$, ולכן $y=z$.`,
          String.raw`התיכון AF מחלק את המשולש ABC לשני משולשים שווי שטח: $S_{ABF}=S_{ACF}$, כלומר $2x+y=y+2z$, ולכן $x=z$.`,
          String.raw`מכאן $x=y=z$, ובפרט $S_{\triangle BOE}=x=z=S_{\triangle COD}$.`,
        ],
        finalAnswer: String.raw`ששת המשולשים שהתיכונים יוצרים שווי שטח, ובפרט $S_{\triangle BOE}=S_{\triangle COD}$.`,
      },
      {
        id: '35581-5-101-b',
        label: 'ב',
        statement: String.raw`מעגל שמרכזו O משיק לצלע AC בנקודה D. נתון כי שטח העיגול שווה לשטח המשולש AOC.

חשבו את גודל הזווית ACE.`,
        hints: [
          String.raw`BD תיכון לבסיס במשולש שווה שוקיים, ולכן הוא גם גובה: $OD\perp AC$, ו-$OD=r$.`,
          String.raw`$S_{AOC}=\frac{AC\cdot OD}{2}=\pi r^2$. הביעו את DC באמצעות $r$.`,
          String.raw`במשולש ישר הזווית ODC: $\tan\angle OCD=\frac{OD}{DC}$.`,
        ],
        solutionSteps: [
          String.raw`במשולש שווה שוקיים התיכון לבסיס BD הוא גם גובה, ולכן $BD\perp AC$. O נמצאת על BD, ו-OD הוא רדיוס המעגל לנקודת ההשקה D: $OD=r$.`,
          String.raw`$S_{\triangle AOC}=\frac{AC\cdot OD}{2}=\frac{AC\cdot r}{2}$. לפי הנתון $\frac{AC\cdot r}{2}=\pi r^2$, ולכן $AC=2\pi r$ ו-$DC=\frac{AC}{2}=\pi r$.`,
          String.raw`O נמצאת על התיכון CE, ולכן $\angle ACE=\angle OCD$. במשולש ישר הזווית ODC ($\angle ODC=90^\circ$): $\tan\angle OCD=\frac{OD}{DC}=\frac{r}{\pi r}=\frac{1}{\pi}$.`,
          String.raw`$\angle ACE=\arctan\frac{1}{\pi}\approx17.66^\circ$.`,
        ],
        finalAnswer: String.raw`$\angle ACE\approx17.66^\circ$ (כלומר $\tan\angle ACE=\frac{1}{\pi}$).`,
        numericAnswer: 17.65678715141286,
      },
      {
        id: '35581-5-101-c',
        label: 'ג',
        statement: String.raw`הביעו את אורך הקטע OE באמצעות רדיוס המעגל.`,
        hints: [
          String.raw`חשבו את OC במשולש ODC לפי משפט פיתגורס.`,
          String.raw`נקודת מפגש התיכונים מחלקת כל תיכון ביחס $2:1$ החל מהקודקוד: $CO=2\cdot OE$.`,
        ],
        solutionSteps: [
          String.raw`במשולש ישר הזווית ODC: $OC=\sqrt{OD^2+DC^2}=\sqrt{r^2+\pi^2r^2}=r\sqrt{1+\pi^2}$.`,
          String.raw`נקודת מפגש התיכונים מחלקת כל תיכון ביחס $2:1$ החל מהקודקוד, ולכן על התיכון CE: $CO=2\cdot OE$.`,
          String.raw`$OE=\frac{OC}{2}=\frac{\sqrt{1+\pi^2}}{2}\,r\approx1.65r$.`,
        ],
        finalAnswer: String.raw`$OE=\frac{\sqrt{1+\pi^2}}{2}\,r\approx1.65r$`,
      },
    ],
  },

  // ───────────────────────────── שאלה 6 – חדו״א של פולינום, מנה ושורש ─────────────────────────────
  {
    id: '35581-6-101',
    questionnaire: '35581',
    slot: 6,
    title: 'בגרות חורף תש״ע: חקירת פונקציה רציונלית עם פרמטר',
    topicId: 'differential-calculus',
    subtopicIds: ['diff-investigation', 'diff-rules', 'diff-second-derivative', 'diff-function-relations'],
    difficulty: 3,
    estimatedMinutes: 30,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/חורף, תש"ע (ניסוי)/035806/תרגיל 7', 'חורף, תש"ע (ניסוי)', 7),
    sections: [
      {
        id: '35581-6-101-a',
        label: 'א',
        statement: String.raw`נתונה הפונקציה $f(x)=\frac{(x-b)^2}{x^2-4}$, $b>2$.

מצאו (הביעו באמצעות $b$ במידת הצורך) את תחום ההגדרה של הפונקציה, ואת האסימפטוטות שלה המקבילות לצירים.`,
        hints: [
          String.raw`המכנה מתאפס ב-$x=\pm2$.`,
          String.raw`בדקו שהמונה אינו מתאפס ב-$x=\pm2$ (כי $b>2$) – לכן אלה אסימפטוטות אנכיות.`,
          String.raw`מעלות המונה והמכנה שוות: האסימפטוטה האופקית היא מנת המקדמים המובילים.`,
        ],
        solutionSteps: [
          String.raw`תחום ההגדרה: $x^2-4\ne0$, כלומר $x\ne2$ ו-$x\ne-2$.`,
          String.raw`ב-$x=2$ המונה הוא $(2-b)^2>0$, וב-$x=-2$ המונה הוא $(2+b)^2>0$ (כי $b>2$). המכנה מתאפס שם והמונה לא, ולכן $x=2$ ו-$x=-2$ אסימפטוטות אנכיות.`,
          String.raw`$f(x)=\frac{x^2-2bx+b^2}{x^2-4}$: מעלת המונה שווה למעלת המכנה, ולכן כאשר $x\to\pm\infty$ הפונקציה שואפת ל-$\frac{1}{1}=1$, ו-$y=1$ אסימפטוטה אופקית.`,
        ],
        finalAnswer: String.raw`תחום: $x\ne\pm2$; אסימפטוטות: $x=2$, $x=-2$, $y=1$.`,
      },
      {
        id: '35581-6-101-b',
        label: 'ב',
        statement: String.raw`מצאו את השיעורים של נקודות החיתוך של גרף הפונקציה עם הצירים.`,
        hints: [
          String.raw`חיתוך עם ציר y: הציבו $x=0$.`,
          String.raw`חיתוך עם ציר x: שבר מתאפס כאשר המונה מתאפס (בנקודה שבתחום ההגדרה).`,
        ],
        solutionSteps: [
          String.raw`ציר y: $f(0)=\frac{b^2}{-4}=-\frac{b^2}{4}$, כלומר הנקודה $\left(0,-\frac{b^2}{4}\right)$.`,
          String.raw`ציר x: $(x-b)^2=0$, כלומר $x=b$. מאחר ש-$b>2$, הנקודה $x=b$ בתחום ההגדרה.`,
          String.raw`נקודת החיתוך עם ציר x: $(b,0)$.`,
        ],
        finalAnswer: String.raw`$\left(0,-\frac{b^2}{4}\right)$ ו-$(b,0)$.`,
      },
      {
        id: '35581-6-101-c',
        label: 'ג',
        statement: String.raw`מצאו את השיעורים של נקודות הקיצון של הפונקציה, וקבעו את סוגן.`,
        hints: [
          String.raw`גזרו לפי כלל המנה, והוציאו מהמונה את הגורם המשותף $2(x-b)$.`,
          String.raw`$f'(x)=\frac{2(x-b)(bx-4)}{(x^2-4)^2}$. שימו לב ש-$0<\frac{4}{b}<2$.`,
          String.raw`קבעו את סימן $f'$ לפי סימן המכפלה $(x-b)(bx-4)$, וזכרו את הנקודות שאינן בתחום ההגדרה.`,
        ],
        solutionSteps: [
          String.raw`לפי כלל המנה: $f'(x)=\frac{2(x-b)(x^2-4)-(x-b)^2\cdot2x}{(x^2-4)^2}=\frac{2(x-b)\left[x^2-4-x(x-b)\right]}{(x^2-4)^2}=\frac{2(x-b)(bx-4)}{(x^2-4)^2}$.`,
          String.raw`$f'(x)=0$ כאשר $x=b$ או $x=\frac{4}{b}$. מאחר ש-$b>2$: $0<\frac4b<2<b$, ושתי הנקודות בתחום ההגדרה.`,
          String.raw`המכנה חיובי, ולכן סימן $f'$ כסימן $(x-b)(bx-4)$: חיובי עבור $x<\frac4b$ ($x\ne-2$) ועבור $x>b$, ושלילי עבור $\frac4b<x<b$ ($x\ne2$).`,
          String.raw`ב-$x=\frac4b$ הנגזרת עוברת מחיובית לשלילית – מקסימום: $f\left(\frac4b\right)=\frac{\left(\frac{4-b^2}{b}\right)^2}{\frac{16-4b^2}{b^2}}=\frac{(4-b^2)^2}{4(4-b^2)}=\frac{4-b^2}{4}$.`,
          String.raw`ב-$x=b$ הנגזרת עוברת משלילית לחיובית – מינימום: $f(b)=0$.`,
        ],
        finalAnswer: String.raw`מקסימום $\left(\frac4b,\ \frac{4-b^2}{4}\right)$; מינימום $(b,0)$.`,
      },
      {
        id: '35581-6-101-d',
        label: 'ד',
        statement: String.raw`סרטטו סקיצה של גרף הפונקציה.`,
        hints: [
          String.raw`סמנו את האסימפטוטות, את נקודות החיתוך ואת נקודות הקיצון.`,
          String.raw`בדקו את התנהגות הפונקציה ליד כל אסימפטוטה אנכית לפי סימני המונה והמכנה.`,
        ],
        solutionSteps: [
          String.raw`עבור $x<-2$: הפונקציה עולה מ-$y=1$ (מעליו, כי $f(x)-1=\frac{b^2+4-2bx}{x^2-4}>0$ שם) ושואפת ל-$+\infty$ כאשר $x\to-2^-$.`,
          String.raw`עבור $-2<x<2$: המכנה שלילי והמונה חיובי, ולכן הגרף מתחת לציר x. הוא עולה מ-$-\infty$ (ליד $x=-2^+$) דרך $\left(0,-\frac{b^2}{4}\right)$ עד המקסימום $\left(\frac4b,\frac{4-b^2}{4}\right)$, ויורד ל-$-\infty$ כאשר $x\to2^-$.`,
          String.raw`עבור $x>2$: הגרף יורד מ-$+\infty$ (ליד $x=2^+$) עד המינימום $(b,0)$ שעל ציר x, ואחר כך עולה ושואף ל-$y=1$ מלמטה.`,
        ],
        finalAnswer: String.raw`שלושה ענפים: שמאלי עולה מ-$y=1$ ל-$+\infty$; אמצעי מתחת לציר x עם מקסימום $\left(\frac4b,\frac{4-b^2}{4}\right)$; ימני יורד מ-$+\infty$ למינימום $(b,0)$ ועולה אל $y=1$.`,
      },
      {
        id: '35581-6-101-e',
        label: 'ה',
        statement: String.raw`על פי הסקיצה של גרף הפונקציה, מצאו את התחום שבו פונקציית הנגזרת $f'(x)$ שלילית וגם פונקציית הנגזרת השנייה $f''(x)$ שלילית, אם ידוע כי ל-$f(x)$ יש נקודת פיתול אחת בלבד. נמקו.`,
        hints: [
          String.raw`$f'<0$ בתחומי הירידה: $\frac4b<x<2$ ו-$2<x<b$.`,
          String.raw`$f''<0$ היכן שהגרף קעור כלפי מטה. בענף הימני: ליד המינימום הגרף קעור כלפי מעלה, ובהמשך הוא מתקרב ל-$y=1$ מלמטה – היכן חייבת להיות נקודת הפיתול?`,
          String.raw`אם נקודת הפיתול היחידה נמצאת ב-$x>b$, אז בענף האמצעי אין נקודת פיתול.`,
        ],
        solutionSteps: [
          String.raw`$f'(x)<0$ בתחומי הירידה (סעיף ג): $\frac4b<x<2$ ו-$2<x<b$.`,
          String.raw`בענף הימני: סביב המינימום $(b,0)$ הגרף קעור כלפי מעלה, ואילו עבור $x$ גדול הוא עולה ומתקרב לאסימפטוטה $y=1$ מלמטה – כלומר קעור כלפי מטה. לכן בענף הימני יש נקודת פיתול, ימינה מ-$x=b$.`,
          String.raw`לפונקציה נקודת פיתול אחת בלבד, ולכן אין נקודות פיתול נוספות: בתחום $2<x<b$ הגרף קעור כלפי מעלה ($f''>0$), כמו סביב המינימום.`,
          String.raw`גם בענף האמצעי ($-2<x<2$) אין נקודת פיתול. הגרף שם יורד ל-$-\infty$ בשני הקצוות ויש לו מקסימום, ולכן הוא קעור כלפי מטה בכל הענף: $f''<0$ ב-$-2<x<2$.`,
          String.raw`החיתוך של $f'<0$ עם $f''<0$: $\frac4b<x<2$.`,
        ],
        finalAnswer: String.raw`$\frac{4}{b}<x<2$`,
      },
    ],
  },
  {
    id: '35581-6-102',
    questionnaire: '35581',
    slot: 6,
    title: 'בגרות חורף תשע״ז: פונקציה רציונלית עם ״חור״ ושטח',
    topicId: 'differential-calculus',
    subtopicIds: ['diff-investigation', 'diff-rules', 'diff-absolute', 'alg-rational-inequalities', 'int-polynomial-rational', 'int-definite-areas'],
    difficulty: 3,
    estimatedMinutes: 30,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/חורף, תשע"ז/035806/תרגיל 6', 'חורף, תשע"ז', 6),
    sections: [
      {
        id: '35581-6-102-a',
        label: 'א',
        statement: String.raw`נתונה הפונקציה $f(x)=\frac{ax^2+4x}{x^2+3x+b}$, כאשר $a$ ו-$b$ הם פרמטרים.

נתון: $x=1$ ו-$y=1$ הן אסימפטוטות של הפונקציה.

מצאו את $a$ ואת $b$.`,
        hints: [
          String.raw`אסימפטוטה אנכית $x=1$: המכנה מתאפס ב-$x=1$ (והמונה לא).`,
          String.raw`אסימפטוטה אופקית: מעלות המונה והמכנה שוות, ולכן הפונקציה שואפת למנת המקדמים המובילים.`,
        ],
        solutionSteps: [
          String.raw`$x=1$ אסימפטוטה אנכית, ולכן המכנה מתאפס ב-$x=1$: $1+3+b=0$, כלומר $b=-4$.`,
          String.raw`מעלת המונה ומעלת המכנה הן 2, ולכן כאשר $x\to\pm\infty$ הפונקציה שואפת ל-$\frac{a}{1}=a$. האסימפטוטה האופקית היא $y=1$, ולכן $a=1$.`,
          String.raw`בדיקה: עבור $a=1$ המונה ב-$x=1$ הוא $1+4=5\ne0$, ולכן $x=1$ אכן אסימפטוטה אנכית. מכאן $f(x)=\frac{x^2+4x}{x^2+3x-4}$.`,
        ],
        finalAnswer: String.raw`$a=1$, $b=-4$`,
      },
      {
        id: '35581-6-102-b',
        label: 'ב',
        statement: String.raw`מצאו את תחום ההגדרה של הפונקציה, ואת נקודות החיתוך של גרף הפונקציה עם הצירים (אם יש כאלה).

האם יש לפונקציה אסימפטוטות נוספות המאונכות לצירים (מלבד $x=1$ ו-$y=1$)? הסבירו.`,
        hints: [
          String.raw`פרקו: $x^2+3x-4=(x+4)(x-1)$ ו-$x^2+4x=x(x+4)$.`,
          String.raw`נקודה שבה המונה והמכנה מתאפסים יחד אינה בתחום ההגדרה – בדקו לאן הפונקציה שואפת לידה.`,
          String.raw`שימו לב: $x=-4$ אינו בתחום ההגדרה, ולכן אינו יכול להיות נקודת חיתוך עם ציר x.`,
        ],
        solutionSteps: [
          String.raw`$x^2+3x-4=(x+4)(x-1)$, ולכן תחום ההגדרה: $x\ne1$ ו-$x\ne-4$.`,
          String.raw`בתחום ההגדרה $f(x)=\frac{x(x+4)}{(x+4)(x-1)}=\frac{x}{x-1}$.`,
          String.raw`נקודות חיתוך: $f(x)=0$ רק כאשר $x=0$ (גם $x=-4$ מאפס את המונה, אך אינו בתחום ההגדרה). הנקודה היחידה היא $(0,0)$, שהיא גם נקודת החיתוך עם ציר y.`,
          String.raw`ליד $x=-4$: $f(x)=\frac{x}{x-1}\to\frac{-4}{-5}=0.8$, כלומר הפונקציה אינה שואפת לאינסוף, ולכן $x=-4$ אינו אסימפטוטה – בגרף יש ״חור״ בנקודה $(-4,\,0.8)$.`,
          String.raw`לכן אין אסימפטוטות נוספות: האנכית היחידה $x=1$, והאופקית היחידה $y=1$ (אותו גבול ב-$+\infty$ וב-$-\infty$).`,
        ],
        finalAnswer: String.raw`תחום: $x\ne1$, $x\ne-4$; חיתוך: $(0,0)$ בלבד; אין אסימפטוטות נוספות ($x=-4$ הוא ״חור״ בנקודה $(-4,\,0.8)$).`,
      },
      {
        id: '35581-6-102-c',
        label: 'ג',
        statement: String.raw`מצאו את תחומי העלייה והירידה של הפונקציה (אם יש כאלה).`,
        hints: [
          String.raw`גזרו את הצורה המצומצמת $\frac{x}{x-1}$ (בתחום ההגדרה).`,
          String.raw`$f'(x)=\frac{-1}{(x-1)^2}$ – מה הסימן שלה?`,
        ],
        solutionSteps: [
          String.raw`בתחום ההגדרה $f(x)=\frac{x}{x-1}$, ולכן לפי כלל המנה: $f'(x)=\frac{(x-1)-x}{(x-1)^2}=\frac{-1}{(x-1)^2}$.`,
          String.raw`$f'(x)<0$ לכל $x$ בתחום ההגדרה, ואין נקודות קיצון.`,
          String.raw`הפונקציה יורדת בכל אחד מהתחומים $x<-4$, $-4<x<1$ ו-$x>1$, ואין לה תחומי עלייה.`,
        ],
        finalAnswer: String.raw`יורדת ב-$x<-4$, ב-$-4<x<1$ וב-$x>1$; אין תחומי עלייה.`,
      },
      {
        id: '35581-6-102-d',
        label: 'ד',
        statement: String.raw`סרטטו סקיצה של גרף הפונקציה.`,
        hints: [
          String.raw`$\frac{x}{x-1}=1+\frac{1}{x-1}$ – היפרבולה שהאסימפטוטות שלה $x=1$ ו-$y=1$.`,
          String.raw`אל תשכחו את ה״חור״ בנקודה $(-4,\,0.8)$.`,
        ],
        solutionSteps: [
          String.raw`עבור $x\ne-4$: $f(x)=1+\frac{1}{x-1}$ – היפרבולה שמרכזה $(1,1)$.`,
          String.raw`עבור $x<1$: הגרף יורד מ-$y=1$ (מתחתיו) ושואף ל-$-\infty$ כאשר $x\to1^-$; הוא עובר בראשית, ובנקודה $(-4,\,0.8)$ יש ״חור״ (עיגול ריק).`,
          String.raw`עבור $x>1$: הגרף יורד מ-$+\infty$ (ליד $x=1^+$) ושואף ל-$y=1$ מלמעלה.`,
        ],
        finalAnswer: String.raw`ענף שמאלי יורד מ-$y=1$ ל-$-\infty$ דרך $(0,0)$, עם ״חור״ ב-$(-4,\,0.8)$; ענף ימני יורד מ-$+\infty$ אל $y=1$.`,
      },
      {
        id: '35581-6-102-e',
        label: 'ה',
        statement: String.raw`עבור אילו ערכי $x$ מתקיים $|f(x)|=-f(x)$? נמקו.`,
        hints: [
          String.raw`$|t|=-t$ בדיוק כאשר $t\le0$.`,
          String.raw`פתרו $\frac{x}{x-1}\le0$ בתחום ההגדרה, או קראו מהסקיצה היכן הגרף אינו מעל ציר x.`,
        ],
        solutionSteps: [
          String.raw`לכל מספר $t$: $|t|=-t$ אם ורק אם $t\le0$. לכן מחפשים את התחום שבו $f(x)\le0$.`,
          String.raw`בתחום ההגדרה $f(x)=\frac{x}{x-1}$. השבר מתאפס ב-$x=0$, ושלילי כאשר המונה והמכנה בעלי סימנים שונים: $0<x<1$.`,
          String.raw`בשאר התחום ($x<0$, $x\ne-4$, או $x>1$) הפונקציה חיובית – בהתאם לסקיצה, שבה הגרף נמצא על ציר x או מתחתיו רק בקטע $0\le x<1$.`,
        ],
        finalAnswer: String.raw`$0\le x<1$`,
      },
      {
        id: '35581-6-102-f',
        label: 'ו',
        statement: String.raw`נגדיר $g(x)=f^2(x)\cdot f'(x)$. הראו כי השטח המוגבל על ידי ציר ה-x, על ידי גרף הפונקציה $g(x)$ ועל ידי הישר $x=0.5$ הוא $\frac{1}{3}$. נמקו את תשובתכם.`,
        hints: [
          String.raw`$g(x)=0$ רק כאשר $f(x)=0$, כלומר ב-$x=0$: התחום המוגבל הוא בין $x=0$ ל-$x=0.5$.`,
          String.raw`בקטע $0\le x\le0.5$: $f^2\ge0$ ו-$f'<0$, ולכן $g\le0$ – השטח הוא $-\int_0^{0.5}g(x)\,dx$.`,
          String.raw`$f^2(x)\cdot f'(x)$ היא הנגזרת של $\frac{f^3(x)}{3}$.`,
        ],
        solutionSteps: [
          String.raw`$f'(x)\ne0$ לכל $x$, ולכן $g(x)=0$ רק כאשר $f(x)=0$, כלומר ב-$x=0$. התחום המוגבל הוא בין $x=0$ לבין הישר $x=0.5$.`,
          String.raw`בקטע $0\le x\le0.5$: $f^2(x)\ge0$ ו-$f'(x)<0$, ולכן $g(x)\le0$ – הגרף מתחת לציר x, והשטח הוא $S=-\int_0^{0.5}g(x)\,dx$.`,
          String.raw`לפי כלל השרשרת $\left(\frac{f^3(x)}{3}\right)'=f^2(x)\cdot f'(x)=g(x)$, ולכן $\frac{f^3(x)}{3}$ היא פונקציה קדומה של $g$.`,
          String.raw`$f(0)=0$ ו-$f(0.5)=\frac{0.5}{-0.5}=-1$, ולכן $S=-\left[\frac{f^3(x)}{3}\right]_0^{0.5}=-\left(\frac{(-1)^3}{3}-0\right)=\frac13$.`,
        ],
        finalAnswer: String.raw`$S=\frac{1}{3}$`,
        numericAnswer: 1 / 3,
      },
    ],
  },
  {
    id: '35581-6-103',
    questionnaire: '35581',
    slot: 6,
    title: 'בגרות חורף תשע״ז: הפונקציה x/√(x²−a²) והנגזרת שלה',
    topicId: 'differential-calculus',
    subtopicIds: ['diff-investigation', 'diff-rules', 'diff-function-relations', 'diff-intersections-monotonicity'],
    difficulty: 3,
    estimatedMinutes: 30,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/חורף, תשע"ז/035806/תרגיל 7', 'חורף, תשע"ז', 7),
    sections: [
      {
        id: '35581-6-103-a',
        label: 'א',
        statement: String.raw`נתונה הפונקציה $f(x)=\frac{x}{\sqrt{x^2-a^2}}$, כאשר $a$ הוא פרמטר.

ענו על הסעיפים א–ה עבור $a>0$. הביעו את תשובותיכם באמצעות $a$ במידת הצורך. (סעיף שאינו בחומר של 2026 הושמט.)

מצאו את תחום ההגדרה של הפונקציה.`,
        hints: [
          String.raw`הביטוי שבתוך השורש חייב להיות אי-שלילי, והשורש נמצא במכנה.`,
          String.raw`פתרו $x^2-a^2>0$.`,
        ],
        solutionSteps: [
          String.raw`$\sqrt{x^2-a^2}$ מוגדר כאשר $x^2-a^2\ge0$, והוא במכנה, ולכן צריך $x^2-a^2>0$.`,
          String.raw`$x^2>a^2$, ומאחר ש-$a>0$: $|x|>a$.`,
          String.raw`תחום ההגדרה: $x<-a$ או $x>a$.`,
        ],
        finalAnswer: String.raw`$x<-a$ או $x>a$`,
      },
      {
        id: '35581-6-103-b',
        label: 'ב',
        statement: String.raw`מצאו את האסימפטוטות של הפונקציה המאונכות לצירים.`,
        hints: [
          String.raw`אסימפטוטות אנכיות – בקצוות התחום שבהם המכנה מתאפס: $x=\pm a$.`,
          String.raw`לאסימפטוטות אופקיות חשבו בנפרד את הגבולות ב-$+\infty$ וב-$-\infty$; זכרו ש-$\sqrt{x^2}=|x|$.`,
        ],
        solutionSteps: [
          String.raw`כאשר $x\to a^+$ המונה שואף ל-$a>0$ והמכנה ל-$0^+$, ולכן $f(x)\to+\infty$. כאשר $x\to-a^-$ המונה שואף ל-$-a<0$, ולכן $f(x)\to-\infty$. האסימפטוטות האנכיות: $x=a$ ו-$x=-a$.`,
          String.raw`עבור $|x|>a$: $f(x)=\frac{x}{|x|\sqrt{1-\frac{a^2}{x^2}}}$.`,
          String.raw`כאשר $x\to+\infty$: $\frac{x}{|x|}=1$ ו-$\sqrt{1-\frac{a^2}{x^2}}\to1$, ולכן $f(x)\to1$. כאשר $x\to-\infty$: $\frac{x}{|x|}=-1$, ולכן $f(x)\to-1$.`,
          String.raw`האסימפטוטות האופקיות: $y=1$ (בצד ימין) ו-$y=-1$ (בצד שמאל).`,
        ],
        finalAnswer: String.raw`$x=a$, $x=-a$, $y=1$, $y=-1$`,
      },
      {
        id: '35581-6-103-c',
        label: 'ג',
        statement: String.raw`מצאו את תחומי העלייה והירידה של הפונקציה (אם יש כאלה).`,
        hints: [
          String.raw`גזרו לפי כלל המנה; $\left(\sqrt{x^2-a^2}\right)'=\frac{x}{\sqrt{x^2-a^2}}$.`,
          String.raw`הכפילו מונה ומכנה ב-$\sqrt{x^2-a^2}$ וקבלו $f'(x)=\frac{-a^2}{(x^2-a^2)\sqrt{x^2-a^2}}$.`,
        ],
        solutionSteps: [
          String.raw`לפי כלל המנה: $f'(x)=\frac{\sqrt{x^2-a^2}-x\cdot\frac{x}{\sqrt{x^2-a^2}}}{x^2-a^2}$.`,
          String.raw`נכפיל מונה ומכנה ב-$\sqrt{x^2-a^2}$: $f'(x)=\frac{x^2-a^2-x^2}{(x^2-a^2)\sqrt{x^2-a^2}}=\frac{-a^2}{(x^2-a^2)\sqrt{x^2-a^2}}$.`,
          String.raw`המכנה חיובי בכל תחום ההגדרה והמונה שלילי, ולכן $f'(x)<0$: הפונקציה יורדת ב-$x<-a$ וב-$x>a$, ואין לה תחומי עלייה.`,
        ],
        finalAnswer: String.raw`יורדת ב-$x<-a$ וב-$x>a$; אין תחומי עלייה.`,
      },
      {
        id: '35581-6-103-d',
        label: 'ד',
        statement: String.raw`סרטטו סקיצה של גרף הפונקציה $f(x)$.`,
        hints: [
          String.raw`הפונקציה אי-זוגית: $f(-x)=-f(x)$, ולכן הגרף סימטרי ביחס לראשית.`,
          String.raw`השתמשו באסימפטוטות ובכך שהפונקציה יורדת בכל ענף.`,
        ],
        solutionSteps: [
          String.raw`$f(-x)=\frac{-x}{\sqrt{x^2-a^2}}=-f(x)$, ולכן הגרף סימטרי ביחס לראשית הצירים. אין נקודות חיתוך עם הצירים ($x=0$ אינו בתחום, ו-$f(x)\ne0$).`,
          String.raw`ענף ימני ($x>a$): יורד מ-$+\infty$ (ליד $x=a^+$) ושואף ל-$y=1$ מלמעלה, כי $x>\sqrt{x^2-a^2}$ ולכן $f(x)>1$.`,
          String.raw`ענף שמאלי ($x<-a$): יורד מ-$y=-1$ (מתחתיו, $f(x)<-1$) ושואף ל-$-\infty$ כאשר $x\to-a^-$.`,
        ],
        finalAnswer: String.raw`שני ענפים יורדים, סימטריים ביחס לראשית: ימני מ-$+\infty$ אל $y=1$, שמאלי מ-$y=-1$ אל $-\infty$.`,
      },
      {
        id: '35581-6-103-e',
        label: 'ה',
        statement: String.raw`רשמו את האסימפטוטות המאונכות לצירים של גרף הנגזרת $f'(x)$, וסרטטו סקיצה של גרף הנגזרת $f'(x)$.`,
        hints: [
          String.raw`$f'(x)=\frac{-a^2}{\left(\sqrt{x^2-a^2}\right)^3}$, ותחום ההגדרה שלה זהה לתחום של $f$.`,
          String.raw`בדקו את הגבולות כאשר $x\to\pm a$ וכאשר $x\to\pm\infty$. שימו לב ש-$f'$ זוגית ושלילית.`,
        ],
        solutionSteps: [
          String.raw`$f'(x)=\frac{-a^2}{\left(\sqrt{x^2-a^2}\right)^3}$, מוגדרת עבור $|x|>a$.`,
          String.raw`כאשר $x\to a^+$ או $x\to-a^-$ המכנה שואף ל-$0^+$, ולכן $f'(x)\to-\infty$: אסימפטוטות אנכיות $x=a$ ו-$x=-a$.`,
          String.raw`כאשר $x\to\pm\infty$ המכנה שואף לאינסוף, ולכן $f'(x)\to0$: אסימפטוטה אופקית $y=0$.`,
          String.raw`$f'(-x)=f'(x)$ ו-$f'(x)<0$: הגרף כולו מתחת לציר x וסימטרי ביחס לציר y. בענף הימני הוא עולה מ-$-\infty$ (ליד $x=a$) אל $y=0$, ובענף השמאלי יורד מ-$y=0$ אל $-\infty$ (ליד $x=-a$).`,
        ],
        finalAnswer: String.raw`אסימפטוטות: $x=a$, $x=-a$, $y=0$; הגרף מתחת לציר x וסימטרי ביחס לציר y.`,
      },
      {
        id: '35581-6-103-f',
        label: 'ו',
        statement: String.raw`ענו על סעיף זה עבור $a=0$: מצאו את תחום ההגדרה של $f(x)$, וסרטטו סקיצה של גרף הפונקציה $f(x)$.`,
        hints: [
          String.raw`עבור $a=0$: $f(x)=\frac{x}{\sqrt{x^2}}$, ו-$\sqrt{x^2}=|x|$.`,
          String.raw`פשטו את $\frac{x}{|x|}$ בנפרד עבור $x>0$ ועבור $x<0$.`,
        ],
        solutionSteps: [
          String.raw`עבור $a=0$: $f(x)=\frac{x}{\sqrt{x^2}}=\frac{x}{|x|}$. המכנה מתאפס רק ב-$x=0$, ולכן תחום ההגדרה: $x\ne0$.`,
          String.raw`עבור $x>0$: $f(x)=\frac{x}{x}=1$; עבור $x<0$: $f(x)=\frac{x}{-x}=-1$.`,
          String.raw`הגרף: הקרן האופקית $y=1$ עבור $x>0$ והקרן $y=-1$ עבור $x<0$, עם עיגולים ריקים בנקודות $(0,1)$ ו-$(0,-1)$.`,
        ],
        finalAnswer: String.raw`תחום: $x\ne0$; $f(x)=1$ עבור $x>0$ ו-$f(x)=-1$ עבור $x<0$.`,
      },
    ],
  },
  {
    id: '35581-6-104',
    questionnaire: '35581',
    slot: 6,
    title: 'בגרות קיץ תשע״ז: פונקציית שורש והזזה שלה',
    topicId: 'differential-calculus',
    subtopicIds: ['diff-investigation', 'diff-rules', 'diff-intersections-monotonicity', 'int-definite-areas'],
    difficulty: 3,
    estimatedMinutes: 30,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/קיץ, תשע"ז/035806/תרגיל 6', 'קיץ, תשע"ז', 6),
    sections: [
      {
        id: '35581-6-104-a',
        label: 'א',
        statement: String.raw`נתונה הפונקציה $f(x)=\frac{x-5}{\sqrt{x^2-10x+24}}$.

מצאו את תחום ההגדרה של הפונקציה $f(x)$, ואת נקודות החיתוך של גרף הפונקציה עם הצירים (אם יש כאלה).`,
        hints: [
          String.raw`פרקו: $x^2-10x+24=(x-4)(x-6)$. הביטוי שבשורש נמצא במכנה, ולכן הוא חייב להיות חיובי.`,
          String.raw`המונה מתאפס ב-$x=5$ – האם הנקודה בתחום ההגדרה?`,
        ],
        solutionSteps: [
          String.raw`הביטוי שבשורש נמצא במכנה, ולכן צריך $x^2-10x+24>0$, כלומר $(x-4)(x-6)>0$: $x<4$ או $x>6$.`,
          String.raw`חיתוך עם ציר y: $x=0$ בתחום, ו-$f(0)=\frac{-5}{\sqrt{24}}=-\frac{5}{2\sqrt6}\approx-1.02$.`,
          String.raw`חיתוך עם ציר x: המונה מתאפס רק ב-$x=5$, שאינו בתחום ההגדרה – אין נקודות חיתוך עם ציר x.`,
        ],
        finalAnswer: String.raw`תחום: $x<4$ או $x>6$; נקודת חיתוך יחידה: $\left(0,-\frac{5}{\sqrt{24}}\right)$.`,
      },
      {
        id: '35581-6-104-b',
        label: 'ב',
        statement: String.raw`מצאו את האסימפטוטות של הפונקציה $f(x)$ המאונכות לצירים.`,
        hints: [
          String.raw`אסימפטוטות אנכיות – בקצוות התחום שבהם המכנה מתאפס: $x=4$ ו-$x=6$.`,
          String.raw`לגבולות באינסוף: $\sqrt{x^2-10x+24}=|x|\sqrt{1-\frac{10}{x}+\frac{24}{x^2}}$.`,
        ],
        solutionSteps: [
          String.raw`כאשר $x\to4^-$ המונה שואף ל-$-1$ והמכנה ל-$0^+$, ולכן $f(x)\to-\infty$. כאשר $x\to6^+$ המונה שואף ל-$1$, ולכן $f(x)\to+\infty$. האסימפטוטות האנכיות: $x=4$ ו-$x=6$.`,
          String.raw`$f(x)=\frac{x\left(1-\frac5x\right)}{|x|\sqrt{1-\frac{10}{x}+\frac{24}{x^2}}}$.`,
          String.raw`כאשר $x\to+\infty$: $\frac{x}{|x|}=1$, ולכן $f(x)\to1$. כאשר $x\to-\infty$: $\frac{x}{|x|}=-1$, ולכן $f(x)\to-1$.`,
          String.raw`האסימפטוטות האופקיות: $y=1$ ו-$y=-1$.`,
        ],
        finalAnswer: String.raw`$x=4$, $x=6$, $y=1$, $y=-1$`,
      },
      {
        id: '35581-6-104-c',
        label: 'ג',
        statement: String.raw`מצאו את תחומי העלייה והירידה של הפונקציה $f(x)$ (אם יש כאלה).`,
        hints: [
          String.raw`$\left(\sqrt{x^2-10x+24}\right)'=\frac{2x-10}{2\sqrt{x^2-10x+24}}=\frac{x-5}{\sqrt{x^2-10x+24}}$.`,
          String.raw`אחרי כפל מונה ומכנה בשורש מתקבל במונה $(x^2-10x+24)-(x-5)^2=-1$.`,
        ],
        solutionSteps: [
          String.raw`נסמן $q(x)=x^2-10x+24$. לפי כלל המנה: $f'(x)=\frac{\sqrt{q}-(x-5)\cdot\frac{x-5}{\sqrt q}}{q}$.`,
          String.raw`נכפיל מונה ומכנה ב-$\sqrt q$: $f'(x)=\frac{q-(x-5)^2}{q\sqrt q}=\frac{x^2-10x+24-x^2+10x-25}{q\sqrt q}=\frac{-1}{q\sqrt q}$.`,
          String.raw`$q>0$ בכל תחום ההגדרה, ולכן $f'(x)<0$: הפונקציה יורדת ב-$x<4$ וב-$x>6$, ואין לה תחומי עלייה.`,
        ],
        finalAnswer: String.raw`יורדת ב-$x<4$ וב-$x>6$; אין תחומי עלייה.`,
      },
      {
        id: '35581-6-104-d',
        label: 'ד',
        statement: String.raw`סרטטו סקיצה של גרף הפונקציה $f(x)$.`,
        hints: [
          String.raw`סמנו את האסימפטוטות ואת נקודת החיתוך עם ציר y.`,
          String.raw`שימו לב ש-$x^2-10x+24=(x-5)^2-1$; השוו את $|x-5|$ לשורש כדי לדעת מאיזה צד הגרף מתקרב לאסימפטוטות האופקיות.`,
        ],
        solutionSteps: [
          String.raw`ענף שמאלי ($x<4$): יורד מ-$y=-1$ (כאשר $x\to-\infty$), עובר בנקודה $\left(0,-\frac{5}{\sqrt{24}}\right)$ ושואף ל-$-\infty$ כאשר $x\to4^-$.`,
          String.raw`ענף ימני ($x>6$): יורד מ-$+\infty$ (ליד $x=6^+$) ושואף ל-$y=1$.`,
          String.raw`$x^2-10x+24=(x-5)^2-1<(x-5)^2$, ולכן $|f(x)|=\frac{|x-5|}{\sqrt{(x-5)^2-1}}>1$: הענף השמאלי כולו מתחת ל-$y=-1$, והימני כולו מעל $y=1$.`,
        ],
        finalAnswer: String.raw`ענף שמאלי יורד מ-$y=-1$ (מתחתיו) אל $-\infty$ ליד $x=4$; ענף ימני יורד מ-$+\infty$ ליד $x=6$ אל $y=1$ (מעליו).`,
      },
      {
        id: '35581-6-104-e',
        label: 'ה',
        statement: String.raw`נתונה הפונקציה $g(x)$ המקיימת $g(x)=f(x+5)$.

הוכיחו ש-$g(x)$ היא פונקציה אי-זוגית, וסרטטו סקיצה של גרף הפונקציה $g(x)$.`,
        hints: [
          String.raw`הציבו $x+5$ במקום $x$ ופשטו: $(x+5)^2-10(x+5)+24=x^2-1$.`,
          String.raw`$g(x)=\frac{x}{\sqrt{x^2-1}}$. בדקו שתחום ההגדרה סימטרי ושמתקיים $g(-x)=-g(x)$.`,
          String.raw`גרף $g$ הוא גרף $f$ מוזז 5 יחידות שמאלה.`,
        ],
        solutionSteps: [
          String.raw`$g(x)=f(x+5)=\frac{x}{\sqrt{(x+5)^2-10(x+5)+24}}=\frac{x}{\sqrt{x^2+10x+25-10x-50+24}}=\frac{x}{\sqrt{x^2-1}}$.`,
          String.raw`תחום ההגדרה של $g$: $x^2>1$, כלומר $x<-1$ או $x>1$ – תחום סימטרי ביחס ל-0.`,
          String.raw`לכל $x$ בתחום: $g(-x)=\frac{-x}{\sqrt{x^2-1}}=-g(x)$, ולכן $g$ אי-זוגית.`,
          String.raw`הסקיצה: גרף $f$ מוזז 5 יחידות שמאלה – אסימפטוטות $x=-1$, $x=1$, $y=1$, $y=-1$; ענף ימני יורד מ-$+\infty$ אל $y=1$, וענף שמאלי, הסימטרי לו ביחס לראשית, יורד מ-$y=-1$ אל $-\infty$.`,
        ],
        finalAnswer: String.raw`$g(x)=\frac{x}{\sqrt{x^2-1}}$, תחום סימטרי $|x|>1$ ו-$g(-x)=-g(x)$; הגרף הוא גרף $f$ מוזז 5 יחידות שמאלה.`,
      },
      {
        id: '35581-6-104-f',
        label: 'ו',
        statement: String.raw`הסבירו מדוע לכל $1<a<b$ מתקיים השוויון $\int_a^b g(x)\,dx=\int_{a+5}^{b+5}f(x)\,dx$.`,
        hints: [
          String.raw`גרף $g$ הוא גרף $f$ מוזז 5 יחידות שמאלה: הנקודה $(x,\,g(x))$ על גרף $g$ מתאימה לנקודה $(x+5,\,f(x+5))$ על גרף $f$.`,
          String.raw`בדקו ששני הקטעים נמצאים בתחומי ההגדרה ושהפונקציות חיוביות בהם, כך שכל אינטגרל הוא שטח.`,
          String.raw`אפשר גם בעזרת פונקציה קדומה: אם $F'=f$, מהי הנגזרת של $F(x+5)$?`,
        ],
        solutionSteps: [
          String.raw`עבור $1<a<b$ הקטע $[a,b]$ נמצא בתחום ההגדרה של $g$ ($x>1$), והקטע $[a+5,b+5]$ בתחום ההגדרה של $f$ ($x>6$). בשני הקטעים הפונקציות חיוביות, ולכן כל אינטגרל שווה לשטח שבין הגרף, ציר x והישרים המתאימים.`,
          String.raw`$g(x)=f(x+5)$, ולכן גרף $g$ מתקבל מגרף $f$ בהזזה של 5 יחידות שמאלה. בהזזה זו התחום שמתחת לגרף $f$ בין $x=a+5$ ל-$x=b+5$ עובר בדיוק לתחום שמתחת לגרף $g$ בין $x=a$ ל-$x=b$.`,
          String.raw`הזזה אינה משנה שטח, ולכן שני השטחים – ושני האינטגרלים – שווים.`,
          String.raw`ובאופן אלגברי: אם $F$ פונקציה קדומה של $f$, אז לפי כלל השרשרת $\left(F(x+5)\right)'=f(x+5)=g(x)$, ולכן $\int_a^b g(x)\,dx=F(b+5)-F(a+5)=\int_{a+5}^{b+5}f(x)\,dx$.`,
        ],
        finalAnswer: String.raw`$g$ היא הזזה של $f$ ב-5 יחידות שמאלה, והשטח שמתחת לגרף $f$ בין $a+5$ ל-$b+5$ עובר בהזזה לשטח שמתחת לגרף $g$ בין $a$ ל-$b$; לכן האינטגרלים שווים.`,
      },
    ],
  },
  {
    id: '35581-6-105',
    questionnaire: '35581',
    slot: 6,
    title: 'בגרות קיץ תשע״ו: שבר עם שורש שמתברר כישר',
    topicId: 'differential-calculus',
    subtopicIds: ['diff-intersections-monotonicity', 'alg-powers-roots', 'alg-factor', 'int-definite-areas', 'int-antiderivative-point', 'alg-inequalities'],
    difficulty: 2,
    estimatedMinutes: 25,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/קיץ מועד א, תשע"ו/035806/תרגיל 7', 'קיץ מועד א, תשע"ו', 7),
    sections: [
      {
        id: '35581-6-105-a',
        label: 'א',
        statement: String.raw`נתונה הפונקציה $f(x)=\frac{ax^3+2ax}{\sqrt{x^4+4x^2+4}}$, כאשר $a$ הוא פרמטר גדול מ-0.

מצאו את תחום ההגדרה של הפונקציה $f(x)$.`,
        hints: [
          String.raw`זהו את הביטוי שבשורש כריבוע: $x^4+4x^2+4=(x^2+2)^2$.`,
          String.raw`האם הביטוי שבשורש יכול להתאפס או להיות שלילי?`,
        ],
        solutionSteps: [
          String.raw`לפי נוסחת הכפל המקוצר: $x^4+4x^2+4=(x^2)^2+2\cdot2\cdot x^2+2^2=(x^2+2)^2$.`,
          String.raw`$(x^2+2)^2\ge4>0$ לכל $x$, ולכן השורש מוגדר ושונה מאפס לכל $x$.`,
          String.raw`תחום ההגדרה: כל $x$ ממשי.`,
        ],
        finalAnswer: String.raw`כל $x$ ממשי.`,
      },
      {
        id: '35581-6-105-b',
        label: 'ב',
        statement: String.raw`האם הפונקציה $f(x)$ היא זוגית או אי-זוגית? נמקו.`,
        hints: [
          String.raw`חשבו את $f(-x)$ והשוו ל-$f(x)$ ול-$-f(x)$.`,
          String.raw`במונה יש רק חזקות אי-זוגיות של $x$, ובמכנה רק חזקות זוגיות.`,
        ],
        solutionSteps: [
          String.raw`תחום ההגדרה (כל $x$) סימטרי ביחס ל-0.`,
          String.raw`$f(-x)=\frac{a(-x)^3+2a(-x)}{\sqrt{(-x)^4+4(-x)^2+4}}=\frac{-ax^3-2ax}{\sqrt{x^4+4x^2+4}}=-f(x)$.`,
          String.raw`לכן $f$ אי-זוגית. היא אינה זוגית, כי למשל $f(1)=\frac{3a}{3}=a$ ואילו $f(-1)=-a\ne a$.`,
        ],
        finalAnswer: String.raw`$f$ אי-זוגית: $f(-x)=-f(x)$ לכל $x$.`,
      },
      {
        id: '35581-6-105-c',
        label: 'ג',
        statement: String.raw`השטח המוגבל על ידי גרף הפונקציה $f(x)$, על ידי ציר ה-x ועל ידי הישרים $x=1$ ו-$x=-1$ שווה ל-4. מצאו את הערך של $a$.`,
        hints: [
          String.raw`פשטו: $\sqrt{(x^2+2)^2}=x^2+2$, ו-$ax^3+2ax=ax(x^2+2)$.`,
          String.raw`מתקבל $f(x)=ax$ – ישר. חשבו את השטח כאינטגרל של פולינום (או כשני משולשים).`,
          String.raw`הפונקציה אי-זוגית ומחליפה סימן ב-0: השטח הוא $2\int_0^1ax\,dx$ (ולא $\int_{-1}^1 f(x)\,dx$, ששווה 0).`,
        ],
        solutionSteps: [
          String.raw`$\sqrt{x^4+4x^2+4}=\sqrt{(x^2+2)^2}=x^2+2$ (כי $x^2+2>0$), ולכן $f(x)=\frac{ax(x^2+2)}{x^2+2}=ax$.`,
          String.raw`$a>0$, ולכן $f(x)<0$ עבור $-1\le x<0$ ו-$f(x)>0$ עבור $0<x\le1$. בגלל האי-זוגיות שני חלקי השטח שווים.`,
          String.raw`$S=2\int_0^1ax\,dx=2\left[\frac{ax^2}{2}\right]_0^1=a$.`,
          String.raw`נתון $S=4$, ולכן $a=4$.`,
        ],
        finalAnswer: String.raw`$a=4$`,
        numericAnswer: 4,
      },
      {
        id: '35581-6-105-d',
        label: 'ד',
        statement: String.raw`נתון כי הפונקציה $g(x)$ מקיימת $f(x)=g'(x)$. אחת מנקודות החיתוך בין הגרפים של הפונקציות $f(x)$ ו-$g(x)$ היא נקודה שבה $x=0$.

הראו כי הפונקציה $g(x)$ מקיימת $g(x)=2x^2$.`,
        hints: [
          String.raw`מסעיף ג: $f(x)=4x$, ולכן $g$ היא פונקציה קדומה של $4x$.`,
          String.raw`בנקודת החיתוך $g(0)=f(0)$ – מצאו את קבוע האינטגרציה.`,
        ],
        solutionSteps: [
          String.raw`מסעיף ג: $f(x)=4x$. מאחר ש-$g'(x)=f(x)=4x$, מתקיים $g(x)=\int4x\,dx=2x^2+C$.`,
          String.raw`הגרפים נחתכים בנקודה שבה $x=0$, ולכן $g(0)=f(0)=0$.`,
          String.raw`$2\cdot0^2+C=0$, כלומר $C=0$, ולכן $g(x)=2x^2$.`,
        ],
        finalAnswer: String.raw`$g(x)=2x^2$`,
      },
      {
        id: '35581-6-105-e',
        label: 'ה',
        statement: String.raw`מצאו את התחום שבו מתקיים $f(x)>g(x)$.`,
        hints: [
          String.raw`פתרו את אי-השוויון $4x>2x^2$.`,
          String.raw`העבירו אגפים: $2x^2-4x<0$, כלומר $2x(x-2)<0$.`,
        ],
        solutionSteps: [
          String.raw`$f(x)>g(x)$ שקול ל-$4x>2x^2$, כלומר ל-$2x^2-4x<0$.`,
          String.raw`שורשי $2x(x-2)=0$ הם $x=0$ ו-$x=2$. הפרבולה $2x^2-4x$ פתוחה כלפי מעלה, ולכן שלילית בין השורשים.`,
          String.raw`לכן $f(x)>g(x)$ בתחום $0<x<2$ – שם הישר $y=4x$ מעל הפרבולה $y=2x^2$.`,
        ],
        finalAnswer: String.raw`$0<x<2$`,
      },
    ],
  },
  {
    id: '35581-6-106',
    questionnaire: '35581',
    slot: 6,
    title: 'בגרות קיץ תשע״ו: (1+1/x) בחזקת n וגרפי הנגזרת',
    topicId: 'differential-calculus',
    subtopicIds: ['diff-function-relations', 'diff-rules', 'diff-second-derivative', 'diff-investigation'],
    difficulty: 3,
    estimatedMinutes: 35,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/קיץ מועד א, תשע"ו/035806/תרגיל 8', 'קיץ מועד א, תשע"ו', 8),
    figureSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" stroke="currentColor" fill="none" stroke-width="2">
  <g stroke-width="1">
    <line x1="4" y1="120" x2="154" y2="120" />
    <line x1="80.5" y1="8" x2="80.5" y2="232" />
    <line x1="164" y1="120" x2="316" y2="120" />
    <line x1="240.5" y1="8" x2="240.5" y2="232" />
    <line x1="160" y1="4" x2="160" y2="236" stroke-dasharray="3 3" />
  </g>
  <path d="M8.0,139.7 L9.5,140.2 L11.0,140.8 L12.5,141.4 L14.0,142.0 L15.5,142.6 L17.0,143.2 L18.6,143.9 L20.1,144.5 L21.6,145.2 L23.1,146.0 L24.6,146.7 L26.1,147.5 L27.6,148.3 L29.1,149.1 L30.6,149.9 L32.1,150.7 L33.6,151.6 L35.1,152.4 L36.7,153.3 L38.2,154.2 L39.7,155.1 L41.2,155.9 L42.7,156.7 L44.2,157.5 L45.7,158.3 L47.2,158.9 L48.7,159.4 L50.2,159.7 L51.7,159.8 L53.2,159.6 L54.7,158.9 L56.3,157.6 L57.4,156.1 L58.3,154.6 L59.0,153.0 L59.5,151.5 L60.0,150.0 L60.5,148.4 L60.9,146.8 L61.3,145.2 L61.6,143.6 L61.9,142.0 L62.2,140.5 L62.5,138.9 L62.8,137.4 L63.0,135.8 L63.3,134.1 L63.5,132.6 L63.8,131.1 L64.0,129.5 L64.2,128.0 L64.5,126.4 L64.7,124.8 L65.0,123.3 L65.3,121.7 L65.8,120.2 L66.6,121.7 L66.8,123.2 L67.0,125.0 L67.1,126.8 L67.2,128.5 L67.3,130.4 L67.4,131.9 L67.5,133.6 L67.6,135.4 L67.7,137.3 L67.8,139.3 L67.9,141.5 L67.9,143.7 L68.0,145.3 L68.1,146.9 L68.1,148.5 L68.2,150.2 L68.2,151.9 L68.3,153.7 L68.3,155.4 L68.4,157.3 L68.5,159.1 L68.5,161.0 L68.6,162.8 L68.6,164.7 L68.7,166.7 L68.8,168.6 L68.8,170.5 L68.9,172.5 L68.9,174.4 L69.0,176.4 L69.0,178.3 L69.1,180.3 L69.2,182.2 L69.2,184.1 L69.3,186.0 L69.3,187.9 L69.4,189.8 L69.5,191.7 L69.5,193.5 L69.6,195.4 L69.6,197.2 L69.7,198.9 L69.7,200.7 L69.8,202.4 L69.9,204.1 L69.9,205.8 L70.0,207.4 L70.0,209.0 L70.1,210.5 L70.1,212.0 L70.2,214.3 L70.3,216.4 L70.4,218.5 L70.5,220.5 L70.6,222.4 L70.7,224.2 L70.8,225.9 L70.8,227.6 L70.9,228.0" />
  <path d="M109.2,228.0 L110.0,226.5 L110.7,224.9 L111.4,223.4 L112.1,221.8 L112.9,220.3 L113.6,218.7 L114.3,217.2 L115.0,215.6 L115.8,214.0 L116.5,212.5 L117.2,211.0 L117.9,209.4 L118.7,207.9 L119.4,206.4 L120.1,204.8 L120.9,203.3 L121.7,201.8 L122.4,200.3 L123.2,198.7 L124.0,197.2 L124.8,195.7 L125.6,194.1 L126.4,192.6 L127.2,191.1 L128.1,189.6 L129.0,188.0 L129.9,186.5 L130.8,185.0 L131.7,183.5 L132.7,182.0 L133.7,180.4 L134.7,178.9 L135.7,177.3 L136.8,175.8 L137.9,174.3 L139.0,172.7 L140.2,171.2 L141.4,169.7 L142.6,168.2 L144.0,166.7 L145.3,165.2 L146.7,163.7 L148.1,162.2 L149.6,160.7 L151.1,159.2 L152.7,157.9 L153.0,157.6" />
  <path d="M168.0,140.8 L169.5,141.3 L171.0,141.8 L172.5,142.2 L174.0,142.7 L175.5,143.2 L177.0,143.8 L178.6,144.3 L180.1,144.8 L181.6,145.3 L183.1,145.9 L184.6,146.4 L186.1,147.0 L187.6,147.5 L189.1,148.1 L190.6,148.6 L192.1,149.1 L193.6,149.6 L195.1,150.1 L196.7,150.5 L198.2,150.9 L199.7,151.3 L201.2,151.5 L202.7,151.7 L204.2,151.8 L205.7,151.7 L207.2,151.5 L208.7,151.0 L210.2,150.3 L211.7,149.2 L213.2,147.7 L214.4,146.2 L215.4,144.7 L216.3,143.1 L217.0,141.6 L217.7,140.0 L218.3,138.5 L218.9,136.9 L219.4,135.4 L219.9,133.8 L220.4,132.3 L220.9,130.8 L221.3,129.2 L221.8,127.7 L222.3,126.2 L222.8,124.6 L223.4,123.1 L224.1,121.5 L225.6,120.0 L227.1,119.3 L227.5,117.7 L227.7,116.2 L227.9,114.6 L228.1,113.0 L228.2,111.4 L228.3,109.7 L228.4,108.2 L228.5,106.5 L228.6,104.7 L228.6,102.7 L228.7,100.6 L228.8,99.1 L228.8,97.5 L228.9,95.9 L229.0,94.2 L229.0,92.4 L229.1,90.5 L229.1,88.6 L229.2,86.6 L229.2,84.5 L229.3,82.4 L229.4,80.3 L229.4,78.0 L229.5,75.8 L229.5,73.5 L229.6,71.2 L229.7,68.8 L229.7,66.4 L229.8,64.0 L229.8,61.6 L229.9,59.1 L229.9,56.7 L230.0,54.3 L230.1,51.9 L230.1,49.5 L230.2,47.1 L230.2,44.7 L230.3,42.4 L230.3,40.1 L230.4,37.9 L230.5,35.7 L230.5,33.5 L230.6,31.4 L230.6,29.3 L230.7,27.3 L230.8,25.4 L230.8,23.5 L230.9,21.7 L230.9,19.9 L231.0,18.2 L231.0,16.5 L231.1,14.9 L231.2,13.4 L231.2,12.0" />
  <path d="M276.9,228.0 L277.8,226.5 L278.6,225.0 L279.5,223.5 L280.3,222.0 L281.2,220.4 L282.0,218.9 L282.8,217.4 L283.7,215.8 L284.5,214.3 L285.4,212.8 L286.2,211.3 L287.0,209.8 L287.9,208.2 L288.8,206.7 L289.7,205.2 L290.5,203.6 L291.4,202.1 L292.3,200.6 L293.2,199.1 L294.1,197.5 L295.1,196.0 L296.0,194.5 L297.0,193.0 L298.0,191.4 L299.0,189.9 L300.0,188.4 L301.0,186.9 L302.1,185.4 L303.1,183.9 L304.2,182.3 L305.4,180.8 L306.5,179.3 L307.7,177.8 L308.9,176.3 L310.2,174.8 L311.5,173.2 L312.9,171.7 L313.0,171.6" />
  <g fill="currentColor" stroke="none" font-size="14" font-family="sans-serif">
    <text x="30" y="40" font-size="16">I</text>
    <text x="186" y="40" font-size="16">II</text>
    <text x="145" y="112">x</text>
    <text x="305" y="112">x</text>
    <text x="85" y="18">y</text>
    <text x="245" y="18">y</text>
    <text x="96" y="40">f′(x)</text>
    <text x="256" y="40">f′(x)</text>
  </g>
</svg>`,
    sections: [
      {
        id: '35581-6-106-a',
        label: 'א',
        statement: String.raw`נתונה הפונקציה $f(x)=\left(1+\frac{1}{x}\right)^n$, $x\ne0$, כאשר $n$ הוא מספר טבעי גדול מ-1.

מצאו את האסימפטוטות של הפונקציה $f(x)$ המאונכות לצירים.`,
        hints: [
          String.raw`כאשר $x\to\pm\infty$: $\frac1x\to0$.`,
          String.raw`כאשר $x\to0$: $\left|1+\frac1x\right|\to\infty$, ולכן גם $\left|\left(1+\frac1x\right)^n\right|\to\infty$.`,
        ],
        solutionSteps: [
          String.raw`כאשר $x\to\pm\infty$: $1+\frac1x\to1$, ולכן $f(x)\to1^n=1$: אסימפטוטה אופקית $y=1$.`,
          String.raw`כאשר $x\to0$: $\left|1+\frac1x\right|\to\infty$, ו-$n\ge2$, ולכן $|f(x)|\to\infty$: אסימפטוטה אנכית $x=0$.`,
          String.raw`אין אסימפטוטות אנכיות נוספות, כי $f$ מוגדרת ורציפה לכל $x\ne0$.`,
        ],
        finalAnswer: String.raw`$x=0$ ו-$y=1$`,
      },
      {
        id: '35581-6-106-b',
        label: 'ב',
        statement: String.raw`הראו כי עבור $n$ אי-זוגי $f'(x)\le0$ לכל $x\ne0$.`,
        hints: [
          String.raw`גזרו לפי כלל השרשרת: $f'(x)=n\left(1+\frac1x\right)^{n-1}\cdot\left(-\frac{1}{x^2}\right)$.`,
          String.raw`כאשר $n$ אי-זוגי, $n-1$ זוגי – מה הסימן של $\left(1+\frac1x\right)^{n-1}$?`,
        ],
        solutionSteps: [
          String.raw`לפי כלל השרשרת: $f'(x)=n\left(1+\frac1x\right)^{n-1}\cdot\left(-\frac{1}{x^2}\right)=-\frac{n}{x^2}\left(1+\frac1x\right)^{n-1}$.`,
          String.raw`כאשר $n$ אי-זוגי, $n-1$ זוגי, ולכן $\left(1+\frac1x\right)^{n-1}\ge0$ לכל $x\ne0$.`,
          String.raw`גם $\frac{n}{x^2}>0$, ולכן $f'(x)=-\frac{n}{x^2}\left(1+\frac1x\right)^{n-1}\le0$ לכל $x\ne0$ (שוויון רק ב-$x=-1$).`,
        ],
        finalAnswer: String.raw`$f'(x)=-\frac{n}{x^2}\left(1+\frac1x\right)^{n-1}\le0$, כי החזקה $n-1$ זוגית.`,
      },
      {
        id: '35581-6-106-c',
        label: 'ג',
        statement: String.raw`לפניכם שני גרפים, I ו-II (בגרפים מוצגות כל נקודות הקיצון). אחד הגרפים מייצג סקיצה של פונקציית הנגזרת $f'(x)$ עבור $n$ זוגי, והגרף האחר מייצג סקיצה של פונקציית הנגזרת $f'(x)$ עבור $n$ אי-זוגי. היעזרו בגרפים I ו-II, וענו על הסעיפים ג, ד ו-ה.

עבור $n$ אי-זוגי: מצאו כמה נקודות קיצון (אם יש כאלה) יש לפונקציה $f(x)$, וכמה נקודות פיתול יש לה. נמקו.`,
        hints: [
          String.raw`לפי סעיף ב, עבור $n$ אי-זוגי $f'\le0$ – איזה משני הגרפים אינו עולה מעל ציר x?`,
          String.raw`נקודת קיצון של $f$: $f'$ מחליפה סימן. נקודת פיתול של $f$: $f'$ עוברת מעלייה לירידה או להפך, כלומר נקודת קיצון של $f'$.`,
          String.raw`ספרו בגרף I את נקודות הקיצון של $f'$.`,
        ],
        solutionSteps: [
          String.raw`לפי סעיף ב, עבור $n$ אי-זוגי $f'(x)\le0$ לכל $x$, ולכן הגרף של $f'$ הוא גרף I – הוא אינו עולה מעל ציר x (רק נוגע בו בנקודה אחת).`,
          String.raw`נקודות קיצון של $f$: $f'$ אינה מחליפה סימן (היא שלילית משני צדי נקודת ההשקה), ולכן אין ל-$f$ נקודות קיצון.`,
          String.raw`נקודות הפיתול של $f$ הן הנקודות שבהן $f'$ עוברת מעלייה לירידה או להפך, כלומר נקודות הקיצון של $f'$. בגרף I יש ל-$f'$ שתי נקודות קיצון: מינימום, ומקסימום בנקודת ההשקה בציר x.`,
          String.raw`לכן ל-$f$ יש שתי נקודות פיתול. (בחישוב: $f''(x)=\frac{n}{x^4}\left(1+\frac1x\right)^{n-2}(2x+n+1)$, והיא מחליפה סימן ב-$x=-\frac{n+1}{2}$ וב-$x=-1$.)`,
        ],
        finalAnswer: String.raw`אין נקודות קיצון; יש 2 נקודות פיתול.`,
      },
      {
        id: '35581-6-106-d',
        label: 'ד',
        statement: String.raw`עבור $n$ זוגי: מצאו כמה נקודות קיצון (אם יש כאלה) יש לפונקציה $f(x)$ ומצאו כמה נקודות פיתול יש לה. נמקו. סרטטו סקיצה של גרף הפונקציה $f(x)$.`,
        hints: [
          String.raw`עבור $n$ זוגי הגרף של $f'$ הוא גרף II. היכן $f'$ מחליפה סימן?`,
          String.raw`ספרו את נקודות הקיצון של $f'$ בגרף II – הן נקודות הפיתול של $f$.`,
          String.raw`לסקיצה: $f(-1)=0$, ו-$f(x)\ge0$ לכל $x$ (חזקה זוגית).`,
        ],
        solutionSteps: [
          String.raw`עבור $n$ זוגי הגרף של $f'$ הוא גרף II (זה שעולה מעל ציר x).`,
          String.raw`בגרף II הנגזרת שלילית עבור $x<-1$ וחיובית עבור $-1<x<0$, ולכן ל-$f$ יש נקודת קיצון אחת – מינימום ב-$x=-1$: $f(-1)=0^n=0$. עבור $x>0$ הנגזרת שלילית, ואין שם קיצון.`,
          String.raw`בגרף II יש ל-$f'$ נקודת קיצון אחת (מינימום, משמאל ל-$x=-1$), ולכן ל-$f$ יש נקודת פיתול אחת.`,
          String.raw`סקיצה: עבור $x<0$ הגרף יורד מ-$y=1$ (מתחתיו) עד המינימום $(-1,0)$ – קעור כלפי מטה עד נקודת הפיתול וכלפי מעלה אחריה – ואז עולה ל-$+\infty$ כאשר $x\to0^-$. עבור $x>0$ הגרף יורד מ-$+\infty$ ושואף ל-$y=1$ מלמעלה, והוא קעור כלפי מעלה.`,
        ],
        finalAnswer: String.raw`נקודת קיצון אחת – מינימום $(-1,0)$; נקודת פיתול אחת.`,
      },
      {
        id: '35581-6-106-e',
        label: 'ה',
        statement: String.raw`נתונות הפונקציות $h(x)=\left(1+\frac{1}{x}\right)^4$ ו-$g(x)=\left(1+\frac{1}{x}\right)^3$. מהו הסימן של המכפלה $g''(x)\cdot h''(x)$ עבור $x>0$? נמקו.`,
        hints: [
          String.raw`$h$ היא $f$ עם $n=4$ (זוגי – גרף II), ו-$g$ היא $f$ עם $n=3$ (אי-זוגי – גרף I).`,
          String.raw`בשני הגרפים, עבור $x>0$, הנגזרת עולה. מה זה אומר על הנגזרת השנייה?`,
        ],
        solutionSteps: [
          String.raw`$h$ היא הפונקציה $f$ עבור $n=4$ (זוגי), ולכן $h'$ מתוארת בגרף II; $g$ היא $f$ עבור $n=3$ (אי-זוגי), ולכן $g'$ מתוארת בגרף I.`,
          String.raw`בשני הגרפים, בתחום $x>0$, הנגזרת עולה (מ-$-\infty$ אל 0), ולכן הנגזרת השנייה חיובית שם: $h''(x)>0$ ו-$g''(x)>0$.`,
          String.raw`לכן עבור $x>0$: $g''(x)\cdot h''(x)>0$. (בדיקה: בנוסחה לנגזרת השנייה מסעיף ג, עבור $x>0$ כל הגורמים חיוביים.)`,
        ],
        finalAnswer: String.raw`המכפלה חיובית לכל $x>0$.`,
      },
    ],
  },

  // ───────────────────────────── שאלה 7 – חדו״א של פונקציות טריגונומטריות ─────────────────────────────
  {
    id: '35581-7-101',
    questionnaire: '35581',
    slot: 7,
    title: 'בגרות קיץ תשע״א: חקירת הפונקציה cos(x²−2x)',
    topicId: 'differential-calculus',
    subtopicIds: ['diff-rules', 'diff-investigation', 'trig-equations', 'diff-function-relations', 'int-antiderivative-point', 'int-definite-areas'],
    difficulty: 3,
    estimatedMinutes: 30,
    verified: false,
    source: 'open-source',
    attribution: wikibooks('אינטרני/קיץ א, תשע"א/035006/תרגיל 4', 'קיץ א, תשע"א (ניסוי)', 8, ' (בוויקיספר הדף "תרגיל 8" מפנה לדף של שאלון 035006, תרגיל 4)'),
    sections: [
      {
        id: '35581-7-101-a',
        label: 'א',
        statement: String.raw`נתונה הפונקציה $f(x)=\cos(x^2-2x)$ בתחום $-0.5\le x\le2.5$.

בתחום הנתון מצאו את השיעורים של נקודות הקיצון של הפונקציה, וקבעו את סוגן.`,
        hints: [
          String.raw`גזרו לפי כלל השרשרת: $f'(x)=-\sin(x^2-2x)\cdot(2x-2)$.`,
          String.raw`$f'(x)=0$ כאשר $x=1$ או $\sin(x^2-2x)=0$, כלומר $x^2-2x=\pi k$. בתחום הנתון $-1\le x^2-2x\le1.25$ – אילו ערכי $k$ אפשריים?`,
          String.raw`בדקו את סימן הנגזרת בין הנקודות החשודות, וזכרו את נקודות הקצה.`,
        ],
        solutionSteps: [
          String.raw`לפי כלל השרשרת: $f'(x)=-\sin(x^2-2x)\cdot(2x-2)$.`,
          String.raw`$f'(x)=0$: או $2x-2=0$, כלומר $x=1$; או $\sin(x^2-2x)=0$, כלומר $x^2-2x=\pi k$ ($k$ שלם).`,
          String.raw`בתחום $-0.5\le x\le2.5$ מתקיים $-1\le x^2-2x\le1.25$ (המינימום $-1$ ב-$x=1$, והערך בשני הקצוות $1.25$). בקטע זה הכפולה היחידה של $\pi$ היא 0, ולכן $x^2-2x=0$, כלומר $x=0$ או $x=2$.`,
          String.raw`סימן הנגזרת: ב-$-0.5\le x<0$: $0<x^2-2x\le1.25<\pi$, לכן $\sin(x^2-2x)>0$, ו-$2x-2<0$, כך ש-$f'>0$. ב-$0<x<1$: $-1\le x^2-2x<0$, לכן $\sin<0$, ו-$2x-2<0$, כך ש-$f'<0$.`,
          String.raw`ב-$1<x<2$: $\sin(x^2-2x)<0$ ו-$2x-2>0$, כך ש-$f'>0$. ב-$2<x\le2.5$: $\sin(x^2-2x)>0$ ו-$2x-2>0$, כך ש-$f'<0$.`,
          String.raw`ערכי הפונקציה: $f(0)=f(2)=\cos0=1$, $f(1)=\cos(-1)=\cos1\approx0.54$, $f(-0.5)=f(2.5)=\cos1.25\approx0.32$.`,
          String.raw`לכן: מקסימום ב-$(0,1)$ וב-$(2,1)$; מינימום ב-$(1,\cos1)\approx(1,\,0.54)$; מינימום קצה ב-$(-0.5,\,\cos1.25)$ וב-$(2.5,\,\cos1.25)$, כאשר $\cos1.25\approx0.32$.`,
        ],
        finalAnswer: String.raw`מקסימום: $(0,1)$, $(2,1)$; מינימום: $(1,\cos1)\approx(1,\,0.54)$; מינימום קצה: $(-0.5,\,0.32)$, $(2.5,\,0.32)$ (בקירוב).`,
      },
      {
        id: '35581-7-101-b',
        label: 'ב',
        statement: String.raw`בתחום הנתון סרטטו סקיצה של גרף הפונקציה.`,
        hints: [
          String.raw`סמנו את נקודות הקיצון מסעיף א ואת תחומי העלייה והירידה.`,
          String.raw`שימו לב: $x^2-2x=(x-1)^2-1$, ולכן הגרף סימטרי ביחס לישר $x=1$.`,
        ],
        solutionSteps: [
          String.raw`$f(x)=\cos\left((x-1)^2-1\right)$, ולכן $f(1+t)=f(1-t)$: הגרף סימטרי ביחס לישר $x=1$.`,
          String.raw`מהנקודה $(-0.5,\,0.32)$ הגרף עולה עד המקסימום $(0,1)$, יורד עד המינימום $(1,\,0.54)$, עולה עד המקסימום $(2,1)$ ויורד עד $(2.5,\,0.32)$.`,
          String.raw`בתחום הנתון $-1\le x^2-2x\le1.25<\frac{\pi}{2}$, ולכן כל ערכי הפונקציה חיוביים: הגרף כולו מעל ציר x, וחותך את ציר y ב-$(0,1)$.`,
        ],
        finalAnswer: String.raw`גרף בצורת ״M״ הסימטרי ביחס ל-$x=1$: עולה ל-$(0,1)$, יורד ל-$(1,\cos1)$, עולה ל-$(2,1)$ ויורד ל-$(2.5,\cos1.25)$; כולו מעל ציר x.`,
      },
      {
        id: '35581-7-101-c',
        label: 'ג',
        statement: String.raw`בתחום $0\le x\le2$ מצאו את השטח המוגבל על ידי הגרף של פונקציית הנגזרת $f'(x)$ ועל ידי ציר ה-x. תוכלו להיעזר בסקיצה של פונקציית הנגזרת $f'(x)$.

בתשובתכם דייקו עד שתי ספרות אחרי הנקודה העשרונית.`,
        hints: [
          String.raw`מסעיף א: $f'<0$ ב-$0<x<1$ ו-$f'>0$ ב-$1<x<2$, ו-$f'$ מתאפסת ב-0, 1 ו-2.`,
          String.raw`אין צורך לחשב אינטגרל של פונקציה טריגונומטרית: $f$ היא פונקציה קדומה של $f'$, ולכן $\int_a^b f'(x)\,dx=f(b)-f(a)$.`,
          String.raw`השטח הוא $\int_0^1\left(-f'(x)\right)dx+\int_1^2 f'(x)\,dx$.`,
        ],
        solutionSteps: [
          String.raw`מסעיף א: $f'(x)\le0$ ב-$0\le x\le1$ (הגרף של $f'$ מתחת לציר x) ו-$f'(x)\ge0$ ב-$1\le x\le2$ (מעל הציר), ו-$f'$ מתאפסת ב-$x=0,1,2$.`,
          String.raw`לכן השטח הוא $S=\int_0^1\left(-f'(x)\right)dx+\int_1^2 f'(x)\,dx$.`,
          String.raw`$f$ היא פונקציה קדומה של $f'$, ולכן $\int_0^1\left(-f'(x)\right)dx=f(0)-f(1)=1-\cos1$ ו-$\int_1^2 f'(x)\,dx=f(2)-f(1)=1-\cos1$.`,
          String.raw`$S=2(1-\cos1)=2-2\cos1\approx0.92$.`,
        ],
        finalAnswer: String.raw`$S=2-2\cos1\approx0.92$`,
        numericAnswer: 0.9193953882637205,
      },
    ],
  },
];
