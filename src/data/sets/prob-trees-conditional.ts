import type { Exercise, ExerciseSet, TreeNode } from './types';

/**
 * סט: עצים והסתברות מותנית (שאלון 35581, שאלה 3).
 * 1–4 צעד אחד · 5–8 שניים-שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * בשרטוט השאלה מופיעות על הענפים רק ההסתברויות הנתונות; העץ המלא מופיע בשרטוט הפתרון.
 */

const T = 'probability';
const FRAC = 'אפשר להקליד שבר (למשל 3/7) או מספר עשרוני מדויק ל-4 ספרות אחרי הנקודה.';

/** A tree node: label, probability on the branch leading to it, children, highlight. */
const n = (label: string, p?: string, children?: TreeNode[], highlight?: boolean): TreeNode => ({ label, ...(p ? { p } : {}), ...(children ? { children } : {}), ...(highlight ? { highlight } : {}) });

const e1: Exercise = {
  id: 'ptc-1',
  level: 1,
  topicId: T,
  subtopicIds: ['probability-trees'],
  intro: String.raw`בקופסה $12$ סוללות: $8$ תקינות ו-$4$ פגומות. מוציאים מהקופסה באקראי שתי סוללות, זו אחר זו, **בלי החזרה** (ראו עץ).`,
  diagram: {
    kind: 'tree',
    branches: [n('תקינה', '8/12', [n('תקינה', '?'), n('פגומה')]), n('פגומה', '4/12', [n('תקינה'), n('פגומה')])],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n('תקינה', '8/12', [n('תקינה', '7/11', undefined, true), n('פגומה', '4/11')], true), n('פגומה', '4/12', [n('תקינה', '8/11'), n('פגומה', '3/11')])],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות ששתי הסוללות שהוצאו תקינות. ${FRAC}`,
      hints: [
        String.raw`אחרי שהוצאה סוללה תקינה אחת ולא הוחזרה, כמה סוללות נשארו בקופסה, וכמה מהן תקינות?`,
        String.raw`לאורך מסלול בעץ כופלים את ההסתברויות שעל הענפים.`,
      ],
      check: { kind: 'numeric', answer: 0.424242424, tol: 0.0005, verify: '(8/12)*(7/11)' },
      short: String.raw`כופלים לאורך המסלול: $\dfrac{8}{12}\cdot\dfrac{7}{11}=\dfrac{14}{33}\approx 0.4242$.`,
      full: [
        String.raw`בהוצאה הראשונה: $P=\dfrac{8}{12}$ לסוללה תקינה.`,
        String.raw`אם הראשונה תקינה, נשארו $11$ סוללות ומהן $7$ תקינות, ולכן ההסתברות שגם השנייה תקינה היא $\dfrac{7}{11}$.`,
        String.raw`$P=\dfrac{8}{12}\cdot\dfrac{7}{11}=\dfrac{56}{132}=\dfrac{14}{33}\approx 0.4242$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'ptc-2',
  level: 1,
  topicId: T,
  subtopicIds: ['probability-trees'],
  intro: String.raw`כדורסלן זורק שתי זריקות עונשין. ההסתברות שיקלע בזריקה הראשונה היא $0.7$. אם קלע בראשונה, ההסתברות שיקלע בשנייה היא $0.8$. אם החטיא בראשונה, ההסתברות שיקלע בשנייה היא $0.6$ (ראו עץ).`,
  diagram: {
    kind: 'tree',
    branches: [n('קלע', '0.7', [n('קלע', '0.8'), n('החטיא')]), n('החטיא', '', [n('קלע', '0.6'), n('החטיא')])],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n('קלע', '0.7', [n('קלע', '0.8', undefined, true), n('החטיא', '0.2')]), n('החטיא', '0.3', [n('קלע', '0.6', undefined, true), n('החטיא', '0.4')])],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהכדורסלן יקלע בזריקה השנייה.`,
      hints: [
        String.raw`יש שני מסלולים בעץ שמסתיימים בקליעה בזריקה השנייה. מהם?`,
        String.raw`כופלים לאורך כל מסלול, ומחברים את התוצאות של שני המסלולים. אל תשכחו ש-$P$ להחטאה בראשונה היא $1-0.7$.`,
      ],
      check: { kind: 'numeric', answer: 0.74, verify: '0.7*0.8 + (1-0.7)*0.6' },
      short: String.raw`שני מסלולים: $0.7\cdot 0.8+0.3\cdot 0.6=0.56+0.18=0.74$.`,
      full: [
        String.raw`ההסתברות להחטיא בזריקה הראשונה: $1-0.7=0.3$.`,
        String.raw`מסלול "קלע, קלע": $0.7\cdot 0.8=0.56$.`,
        String.raw`מסלול "החטיא, קלע": $0.3\cdot 0.6=0.18$.`,
        String.raw`המסלולים זרים, ולכן מחברים: $P=0.56+0.18=0.74$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'ptc-3',
  level: 1,
  topicId: T,
  subtopicIds: ['probability-conditional'],
  intro: String.raw`ההסתברות שבבוקר מסוים ירד גשם היא $0.4$. ההסתברות שבאותו בוקר ירד גשם **וגם** האוטובוס יאחר היא $0.1$ (ראו עץ).`,
  diagram: {
    kind: 'tree',
    branches: [n('גשם', '0.4', [n('מאחר', '?'), n('לא מאחר')]), n('אין גשם', '0.6')],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n('גשם', '0.4', [n('מאחר', '0.25', undefined, true), n('לא מאחר', '0.75')]), n('אין גשם', '0.6')],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`ידוע שבבוקר ירד גשם. חשבו את ההסתברות שהאוטובוס יאחר.`,
      hints: [
        String.raw`זו הסתברות מותנית: $P(B/A)$, כאשר $A$ הוא "ירד גשם" ו-$B$ הוא "האוטובוס מאחר".`,
        String.raw`$P(B/A)=\dfrac{P(A\cap B)}{P(A)}$. בעץ: מכפלת שני הענפים במסלול "גשם, מאחר" שווה ל-$0.1$.`,
      ],
      check: { kind: 'numeric', answer: 0.25, verify: '0.1/0.4' },
      short: String.raw`$P(B/A)=\dfrac{P(A\cap B)}{P(A)}=\dfrac{0.1}{0.4}=0.25$.`,
      full: [
        String.raw`נסמן: $A$ ירד גשם, $B$ האוטובוס מאחר. נתון $P(A)=0.4$ ו-$P(A\cap B)=0.1$.`,
        String.raw`לפי הגדרת ההסתברות המותנית: $P(B/A)=\dfrac{P(A\cap B)}{P(A)}=\dfrac{0.1}{0.4}=0.25$.`,
        String.raw`בעץ: זו ההסתברות שעל הענף השני במסלול "גשם, מאחר", כי $0.4\cdot 0.25=0.1$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'ptc-4',
  level: 1,
  topicId: T,
  subtopicIds: ['probability-trees'],
  intro: String.raw`בכובע $10$ פתקים: $4$ פתקים זוכים ו-$6$ פתקים שאינם זוכים. מוציאים פתק באקראי, רושמים את סוגו, **מחזירים** אותו לכובע ומוציאים שוב פתק באקראי (ראו עץ).`,
  diagram: {
    kind: 'tree',
    branches: [n('זוכה', '0.4', [n('זוכה'), n('לא זוכה')]), n('לא זוכה', '0.6', [n('זוכה'), n('לא זוכה')])],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n('זוכה', '0.4', [n('זוכה', '0.4'), n('לא זוכה', '0.6', undefined, true)]), n('לא זוכה', '0.6', [n('זוכה', '0.4', undefined, true), n('לא זוכה', '0.6')])],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות ש**בדיוק אחד** משני הפתקים שהוצאו הוא פתק זוכה.`,
      hints: [
        String.raw`ההוצאה היא עם החזרה, ולכן ההסתברויות בשלב השני זהות לאלה שבשלב הראשון.`,
        String.raw`יש שני מסלולים מתאימים: "זוכה, לא זוכה" ו"לא זוכה, זוכה". חשבו כל אחד וחברו.`,
      ],
      check: { kind: 'numeric', answer: 0.48, verify: '(4/10)*(6/10) + (6/10)*(4/10)' },
      short: String.raw`שני מסלולים: $0.4\cdot 0.6+0.6\cdot 0.4=0.48$.`,
      full: [
        String.raw`עם החזרה, בכל הוצאה: $P=\dfrac{4}{10}=0.4$ לפתק זוכה ו-$0.6$ לפתק שאינו זוכה.`,
        String.raw`מסלול "זוכה, לא זוכה": $0.4\cdot 0.6=0.24$.`,
        String.raw`מסלול "לא זוכה, זוכה": $0.6\cdot 0.4=0.24$.`,
        String.raw`$P=0.24+0.24=0.48$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'ptc-5',
  level: 2,
  topicId: T,
  subtopicIds: ['probability-trees', 'probability-conditional'],
  intro: String.raw`במגירה $8$ גרביים בודדים: $5$ שחורים ו-$3$ לבנים. יואב מוציא מהמגירה באקראי שני גרביים, זה אחר זה, **בלי החזרה** (ראו עץ). ${FRAC}`,
  diagram: {
    kind: 'tree',
    branches: [n('שחור', '5/8', [n('שחור'), n('לבן')]), n('לבן', '3/8', [n('שחור'), n('לבן')])],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n('שחור', '5/8', [n('שחור', '4/7'), n('לבן', '3/7')]), n('לבן', '3/8', [n('שחור', '5/7'), n('לבן', '2/7')])],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות ששני הגרביים שהוצאו הם באותו צבע.`,
      hints: [
        String.raw`"אותו צבע" פירושו שניהם שחורים או שניהם לבנים. השלימו את ההסתברויות בשלב השני: אחרי ההוצאה הראשונה נשארו $7$ גרביים.`,
        String.raw`$P=\dfrac58\cdot\dfrac47+\dfrac38\cdot\dfrac27$.`,
      ],
      check: { kind: 'numeric', answer: 0.464285714, tol: 0.0005, verify: '(5/8)*(4/7) + (3/8)*(2/7)' },
      short: String.raw`$\dfrac58\cdot\dfrac47+\dfrac38\cdot\dfrac27=\dfrac{20+6}{56}=\dfrac{13}{28}\approx 0.4643$.`,
      full: [
        String.raw`שניהם שחורים: $\dfrac58\cdot\dfrac47=\dfrac{20}{56}$.`,
        String.raw`שניהם לבנים: $\dfrac38\cdot\dfrac27=\dfrac{6}{56}$.`,
        String.raw`$P=\dfrac{20}{56}+\dfrac{6}{56}=\dfrac{26}{56}=\dfrac{13}{28}\approx 0.4643$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שהגרב **השני** שהוצא הוא שחור.`,
      hints: [
        String.raw`הגרב השני יכול להיות שחור בשני מסלולים: אחרי גרב שחור או אחרי גרב לבן.`,
        String.raw`$P=\dfrac58\cdot\dfrac47+\dfrac38\cdot\dfrac57$.`,
      ],
      check: { kind: 'numeric', answer: 0.625, verify: '(5/8)*(4/7) + (3/8)*(5/7)' },
      short: String.raw`$\dfrac58\cdot\dfrac47+\dfrac38\cdot\dfrac57=\dfrac{35}{56}=\dfrac58=0.625$.`,
      full: [
        String.raw`מסלול "שחור, שחור": $\dfrac58\cdot\dfrac47=\dfrac{20}{56}$.`,
        String.raw`מסלול "לבן, שחור": $\dfrac38\cdot\dfrac57=\dfrac{15}{56}$.`,
        String.raw`$P=\dfrac{20}{56}+\dfrac{15}{56}=\dfrac{35}{56}=\dfrac58$. שימו לב: זו בדיוק ההסתברות שהגרב הראשון שחור.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע שהגרב השני שהוצא הוא שחור. חשבו את ההסתברות שגם הגרב הראשון שהוצא היה שחור.`,
      hints: [
        String.raw`זו הסתברות מותנית: התנאי הוא "השני שחור" (סעיף ב), והחיתוך הוא "שניהם שחורים".`,
        String.raw`מחלקים את ההסתברות ששניהם שחורים, $\dfrac{20}{56}$, בהסתברות שהשני שחור, $\dfrac{35}{56}$.`,
      ],
      check: { kind: 'numeric', answer: 0.571428571, tol: 0.0005, verify: '((5/8)*(4/7)) / ((5/8)*(4/7) + (3/8)*(5/7))' },
      short: String.raw`$\dfrac{20/56}{35/56}=\dfrac{20}{35}=\dfrac47\approx 0.5714$.`,
      full: [
        String.raw`התנאי: הגרב השני שחור, והסתברותו $\dfrac{35}{56}$ (סעיף ב).`,
        String.raw`החיתוך: הראשון שחור וגם השני שחור, והסתברותו $\dfrac58\cdot\dfrac47=\dfrac{20}{56}$.`,
        String.raw`$P=\dfrac{20/56}{35/56}=\dfrac{20}{35}=\dfrac47\approx 0.5714$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'ptc-6',
  level: 2,
  topicId: T,
  subtopicIds: ['probability-conditional', 'probability-trees'],
  intro: String.raw`$20\%$ מהודעות הדואר שמגיעות לתיבה מסוימת הן הודעות זבל. מסנן אוטומטי מסמן $90\%$ מהודעות הזבל, אך בטעות הוא מסמן גם $5\%$ מההודעות התקינות (ראו עץ). בוחרים באקראי הודעה שהגיעה לתיבה. ${FRAC}`,
  diagram: {
    kind: 'tree',
    branches: [n('זבל', '0.2', [n('סומנה', '0.9'), n('לא סומנה')]), n('תקינה', '', [n('סומנה', '0.05'), n('לא סומנה')])],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n('זבל', '0.2', [n('סומנה', '0.9', undefined, true), n('לא סומנה', '0.1')]), n('תקינה', '0.8', [n('סומנה', '0.05', undefined, true), n('לא סומנה', '0.95')])],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שההודעה סומנה על ידי המסנן.`,
      hints: [
        String.raw`הודעה מסומנת יכולה להיות הודעת זבל או הודעה תקינה. אלה שני מסלולים בעץ.`,
        String.raw`$P=0.2\cdot 0.9+0.8\cdot 0.05$.`,
      ],
      check: { kind: 'numeric', answer: 0.22, verify: '0.2*0.9 + (1-0.2)*0.05' },
      short: String.raw`$0.2\cdot 0.9+0.8\cdot 0.05=0.18+0.04=0.22$.`,
      full: [
        String.raw`ההסתברות שההודעה תקינה: $1-0.2=0.8$.`,
        String.raw`"זבל וסומנה": $0.2\cdot 0.9=0.18$. "תקינה וסומנה": $0.8\cdot 0.05=0.04$.`,
        String.raw`$P=0.18+0.04=0.22$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`ידוע שההודעה סומנה. חשבו את ההסתברות שהיא הודעת זבל.`,
      hints: [
        String.raw`כאן "הופכים" את כיוון העץ: התנאי הוא התוצאה של השלב השני. זו נוסחת בייס.`,
        String.raw`מחלקים את הסתברות המסלול "זבל וסומנה" בהסתברות הכוללת של "סומנה" מסעיף א.`,
      ],
      check: { kind: 'numeric', answer: 0.818181818, tol: 0.0005, verify: '(0.2*0.9) / (0.2*0.9 + 0.8*0.05)' },
      short: String.raw`$\dfrac{0.18}{0.22}=\dfrac{9}{11}\approx 0.8182$.`,
      full: [
        String.raw`נסמן: $A$ הודעת זבל, $B$ ההודעה סומנה. מחפשים את $P(A/B)$.`,
        String.raw`$P(A\cap B)=0.2\cdot 0.9=0.18$ ו-$P(B)=0.22$ (סעיף א).`,
        String.raw`$P(A/B)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{0.18}{0.22}=\dfrac{9}{11}\approx 0.8182$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע שההודעה **לא** סומנה. חשבו את ההסתברות שהיא בכל זאת הודעת זבל.`,
      hints: [
        String.raw`ההסתברות שהודעה לא סומנה היא המשלים של התוצאה מסעיף א.`,
        String.raw`המסלול המתאים הוא "זבל ולא סומנה": $0.2\cdot 0.1$. חלקו אותו בהסתברות ש"לא סומנה".`,
      ],
      check: { kind: 'numeric', answer: 0.0256410256, tol: 0.0002, verify: '(0.2*(1-0.9)) / (1 - (0.2*0.9 + 0.8*0.05))' },
      short: String.raw`$\dfrac{0.2\cdot 0.1}{1-0.22}=\dfrac{0.02}{0.78}=\dfrac{1}{39}\approx 0.0256$.`,
      full: [
        String.raw`$P(\overline{B})=1-0.22=0.78$.`,
        String.raw`"זבל ולא סומנה": $P(A\cap\overline{B})=0.2\cdot(1-0.9)=0.02$.`,
        String.raw`$P(A/\overline{B})=\dfrac{0.02}{0.78}=\dfrac{1}{39}\approx 0.0256$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'ptc-7',
  level: 2,
  topicId: T,
  subtopicIds: ['probability-trees', 'probability-conditional'],
  intro: String.raw`בכד I יש $3$ כדורים לבנים ו-$2$ כדורים שחורים. בכד II יש $2$ כדורים לבנים ו-$4$ כדורים שחורים. מוציאים באקראי כדור אחד מכד I ומעבירים אותו לכד II. לאחר מכן מוציאים באקראי כדור אחד מכד II (ראו עץ). ${FRAC}`,
  diagram: {
    kind: 'tree',
    branches: [n('הועבר לבן', '3/5', [n('הוצא לבן'), n('הוצא שחור')]), n('הועבר שחור', '2/5', [n('הוצא לבן'), n('הוצא שחור')])],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n('הועבר לבן', '3/5', [n('הוצא לבן', '3/7', undefined, true), n('הוצא שחור', '4/7')]), n('הועבר שחור', '2/5', [n('הוצא לבן', '2/7', undefined, true), n('הוצא שחור', '5/7')])],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהכדור שהוצא מכד II הוא לבן.`,
      hints: [
        String.raw`אחרי ההעברה יש בכד II שבעה כדורים. ההרכב שלו תלוי בצבע הכדור שהועבר.`,
        String.raw`אם הועבר לבן, בכד II יש $3$ לבנים מתוך $7$. אם הועבר שחור, יש $2$ לבנים מתוך $7$.`,
      ],
      check: { kind: 'numeric', answer: 0.371428571, tol: 0.0005, verify: '(3/5)*(3/7) + (2/5)*(2/7)' },
      short: String.raw`$\dfrac35\cdot\dfrac37+\dfrac25\cdot\dfrac27=\dfrac{9+4}{35}=\dfrac{13}{35}\approx 0.3714$.`,
      full: [
        String.raw`אם הועבר כדור לבן (הסתברות $\dfrac35$): בכד II יש $3$ לבנים ו-$4$ שחורים, ולכן $P=\dfrac37$ ללבן.`,
        String.raw`אם הועבר כדור שחור (הסתברות $\dfrac25$): בכד II יש $2$ לבנים ו-$5$ שחורים, ולכן $P=\dfrac27$ ללבן.`,
        String.raw`$P=\dfrac35\cdot\dfrac37+\dfrac25\cdot\dfrac27=\dfrac{9}{35}+\dfrac{4}{35}=\dfrac{13}{35}\approx 0.3714$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`ידוע שהכדור שהוצא מכד II הוא לבן. חשבו את ההסתברות שהכדור שהועבר מכד I היה לבן.`,
      hints: [
        String.raw`התנאי הוא התוצאה של השלב השני, ושואלים על השלב הראשון: נוסחת בייס.`,
        String.raw`מחלקים את הסתברות המסלול "הועבר לבן, הוצא לבן" בתוצאה של סעיף א.`,
      ],
      check: { kind: 'numeric', answer: 0.692307692, tol: 0.0005, verify: '((3/5)*(3/7)) / ((3/5)*(3/7) + (2/5)*(2/7))' },
      short: String.raw`$\dfrac{9/35}{13/35}=\dfrac{9}{13}\approx 0.6923$.`,
      full: [
        String.raw`המסלול "הועבר לבן, הוצא לבן": $\dfrac35\cdot\dfrac37=\dfrac{9}{35}$.`,
        String.raw`ההסתברות שהוצא לבן: $\dfrac{13}{35}$ (סעיף א).`,
        String.raw`$P=\dfrac{9/35}{13/35}=\dfrac{9}{13}\approx 0.6923$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נסמן: $A$ "הועבר כדור לבן", $B$ "מכד II הוצא כדור לבן". איזו מהטענות הבאות נכונה?`,
      hints: [
        String.raw`מאורעות הם בלתי תלויים אם $P(B/A)=P(B)$.`,
        String.raw`$P(B/A)$ היא ההסתברות שעל הענף "הוצא לבן" אחרי "הועבר לבן". השוו אותה לתוצאה של סעיף א.`,
      ],
      check: {
        kind: 'choice',
        options: [
          String.raw`המאורעות בלתי תלויים, כי ההוצאות נעשות משני כדים שונים.`,
          String.raw`המאורעות תלויים, כי $P(B/A)=\dfrac37$ ואילו $P(B)=\dfrac{13}{35}$.`,
          String.raw`המאורעות בלתי תלויים, כי $P(A\cap B)=P(A)\cdot P(B/A)$.`,
          String.raw`המאורעות תלויים, כי $P(A)\ne P(B)$.`,
        ],
        correct: 1,
      },
      short: String.raw`$P(B/A)=\dfrac37=\dfrac{15}{35}\ne\dfrac{13}{35}=P(B)$, ולכן המאורעות תלויים.`,
      full: [
        String.raw`$P(B/A)=\dfrac37$: אם הועבר לבן, בכד II יש $3$ לבנים מתוך $7$.`,
        String.raw`$P(B)=\dfrac{13}{35}$ (סעיף א), ואילו $\dfrac37=\dfrac{15}{35}$.`,
        String.raw`$P(B/A)\ne P(B)$, ולכן המאורעות תלויים: הכדור שהועבר משנה את הרכב כד II.`,
        String.raw`השוויון $P(A\cap B)=P(A)\cdot P(B/A)$ נכון תמיד ואינו מעיד על אי-תלות, וההשוואה בין $P(A)$ ל-$P(B)$ אינה קשורה לתלות.`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'ptc-8',
  level: 2,
  topicId: T,
  subtopicIds: ['probability-trees', 'probability-conditional'],
  intro: String.raw`על מדף $9$ ספרים: $5$ ספרי מתח ו-$4$ ספרי מדע. נועה בוחרת מהמדף באקראי שלושה ספרים, זה אחר זה, **בלי החזרה** (ראו עץ). ${FRAC}`,
  diagram: {
    kind: 'tree',
    branches: [
      n('מתח', '5/9', [n('מתח', '', [n('מתח'), n('מדע')]), n('מדע', '', [n('מתח'), n('מדע')])]),
      n('מדע', '4/9', [n('מתח', '', [n('מתח'), n('מדע')]), n('מדע', '', [n('מתח'), n('מדע')])]),
    ],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [
      n('מתח', '5/9', [n('מתח', '4/8', [n('מתח', '3/7'), n('מדע', '4/7', undefined, true)]), n('מדע', '4/8', [n('מתח', '4/7', undefined, true), n('מדע', '3/7')])]),
      n('מדע', '4/9', [n('מתח', '5/8', [n('מתח', '4/7', undefined, true), n('מדע', '3/7')]), n('מדע', '3/8', [n('מתח', '5/7'), n('מדע', '2/7')])]),
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות ששלושת הספרים שנבחרו הם ספרי מתח.`,
      hints: [
        String.raw`בכל בחירה קטן מספר הספרים שעל המדף ב-$1$, וגם מספר ספרי המתח קטן ב-$1$.`,
        String.raw`$P=\dfrac59\cdot\dfrac48\cdot\dfrac37$.`,
      ],
      check: { kind: 'numeric', answer: 0.119047619, tol: 0.0005, verify: '(5/9)*(4/8)*(3/7)' },
      short: String.raw`$\dfrac59\cdot\dfrac48\cdot\dfrac37=\dfrac{60}{504}=\dfrac{5}{42}\approx 0.1190$.`,
      full: [
        String.raw`ספר ראשון מתח: $\dfrac59$. ספר שני מתח (נשארו $4$ מתוך $8$): $\dfrac48$. ספר שלישי מתח (נשארו $3$ מתוך $7$): $\dfrac37$.`,
        String.raw`$P=\dfrac59\cdot\dfrac48\cdot\dfrac37=\dfrac{60}{504}=\dfrac{5}{42}\approx 0.1190$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שבין שלושת הספרים שנבחרו יש **בדיוק** ספר מדע אחד.`,
      hints: [
        String.raw`ספר המדע יכול להיבחר ראשון, שני או שלישי: שלושה מסלולים בעץ.`,
        String.raw`חשבו את המסלול "מתח, מתח, מדע": $\dfrac59\cdot\dfrac48\cdot\dfrac47$. בדקו שלשני המסלולים האחרים אותה הסתברות.`,
      ],
      check: { kind: 'numeric', answer: 0.476190476, tol: 0.0005, verify: '(5/9)*(4/8)*(4/7) + (5/9)*(4/8)*(4/7) + (4/9)*(5/8)*(4/7)' },
      short: String.raw`שלושה מסלולים, כל אחד $\dfrac{80}{504}$: $P=\dfrac{240}{504}=\dfrac{10}{21}\approx 0.4762$.`,
      full: [
        String.raw`"מתח, מתח, מדע": $\dfrac59\cdot\dfrac48\cdot\dfrac47=\dfrac{80}{504}$.`,
        String.raw`"מתח, מדע, מתח": $\dfrac59\cdot\dfrac48\cdot\dfrac47=\dfrac{80}{504}$.`,
        String.raw`"מדע, מתח, מתח": $\dfrac49\cdot\dfrac58\cdot\dfrac47=\dfrac{80}{504}$.`,
        String.raw`$P=3\cdot\dfrac{80}{504}=\dfrac{240}{504}=\dfrac{10}{21}\approx 0.4762$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע שבין שלושת הספרים שנבחרו יש **לפחות** ספר מדע אחד. חשבו את ההסתברות שיש ביניהם בדיוק ספר מדע אחד.`,
      hints: [
        String.raw`"לפחות ספר מדע אחד" הוא המאורע המשלים של "שלושתם ספרי מתח" (סעיף א).`,
        String.raw`המאורע "בדיוק אחד" מוכל במאורע "לפחות אחד", ולכן החיתוך הוא "בדיוק אחד". חלקו את התוצאה של סעיף ב ב-$1-\dfrac{5}{42}$.`,
      ],
      check: { kind: 'numeric', answer: 0.540540541, tol: 0.0005, verify: '(3*(5/9)*(4/8)*(4/7)) / (1 - (5/9)*(4/8)*(3/7))' },
      short: String.raw`$\dfrac{10/21}{1-5/42}=\dfrac{20/42}{37/42}=\dfrac{20}{37}\approx 0.5405$.`,
      full: [
        String.raw`ההסתברות ללפחות ספר מדע אחד: $1-\dfrac{5}{42}=\dfrac{37}{42}$ (המשלים של סעיף א).`,
        String.raw`החיתוך של "בדיוק אחד" עם "לפחות אחד" הוא "בדיוק אחד": $\dfrac{10}{21}=\dfrac{20}{42}$.`,
        String.raw`$P=\dfrac{20/42}{37/42}=\dfrac{20}{37}\approx 0.5405$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'ptc-9',
  level: 3,
  topicId: T,
  subtopicIds: ['probability-trees', 'probability-conditional', 'probability-basics'],
  intro: String.raw`בקלמר $4$ עטים אדומים ו-$x$ עטים כחולים. מוציאים מהקלמר באקראי שני עטים, זה אחר זה, **בלי החזרה** (ראו עץ). ההסתברות ששני העטים שהוצאו אדומים היא $\dfrac{2}{15}$. ${FRAC}`,
  diagram: {
    kind: 'tree',
    branches: [n('אדום', '4/(4+x)', [n('אדום'), n('כחול')]), n('כחול', 'x/(4+x)', [n('אדום'), n('כחול')])],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n('אדום', '4/10', [n('אדום', '3/9'), n('כחול', '6/9', undefined, true)]), n('כחול', '6/10', [n('אדום', '4/9', undefined, true), n('כחול', '5/9')])],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $x$.`,
      hints: [
        String.raw`בטאו באמצעות $x$ את ההסתברות ששני העטים אדומים: בקלמר $4+x$ עטים, ואחרי הוצאת עט אדום נשארו $3+x$ עטים ומהם $3$ אדומים.`,
        String.raw`$\dfrac{4}{4+x}\cdot\dfrac{3}{3+x}=\dfrac{2}{15}$. כפלו בהצלבה וקבלו משוואה ריבועית.`,
        String.raw`$(4+x)(3+x)=90$. רק הפתרון החיובי מתאים.`,
      ],
      check: { kind: 'numeric', answer: 6, verify: "root('12/((4+x)*(3+x)) - 2/15', 0, 30)" },
      short: String.raw`$\dfrac{4}{4+x}\cdot\dfrac{3}{3+x}=\dfrac{2}{15}\Rightarrow(4+x)(3+x)=90\Rightarrow x=6$.`,
      full: [
        String.raw`עט ראשון אדום: $\dfrac{4}{4+x}$. עט שני אדום: $\dfrac{3}{3+x}$.`,
        String.raw`$\dfrac{12}{(4+x)(3+x)}=\dfrac{2}{15}\Rightarrow(4+x)(3+x)=90$.`,
        String.raw`$x^2+7x+12=90\Rightarrow x^2+7x-78=0\Rightarrow(x-6)(x+13)=0$.`,
        String.raw`$x=6$ או $x=-13$. מספר עטים הוא חיובי, ולכן $x=6$. בקלמר $10$ עטים.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות ששני העטים שהוצאו הם בצבעים שונים.`,
      hints: [
        String.raw`שני מסלולים: "אדום, כחול" ו"כחול, אדום". בקלמר $4$ אדומים ו-$6$ כחולים.`,
        String.raw`$P=\dfrac{4}{10}\cdot\dfrac69+\dfrac{6}{10}\cdot\dfrac49$.`,
      ],
      check: { kind: 'numeric', answer: 0.533333333, tol: 0.0005, verify: '(4/10)*(6/9) + (6/10)*(4/9)' },
      short: String.raw`$\dfrac{4}{10}\cdot\dfrac69+\dfrac{6}{10}\cdot\dfrac49=\dfrac{48}{90}=\dfrac{8}{15}\approx 0.5333$.`,
      full: [
        String.raw`"אדום, כחול": $\dfrac{4}{10}\cdot\dfrac{6}{9}=\dfrac{24}{90}$.`,
        String.raw`"כחול, אדום": $\dfrac{6}{10}\cdot\dfrac{4}{9}=\dfrac{24}{90}$.`,
        String.raw`$P=\dfrac{48}{90}=\dfrac{8}{15}\approx 0.5333$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע שלפחות אחד משני העטים שהוצאו כחול. חשבו את ההסתברות ששניהם כחולים.`,
      hints: [
        String.raw`"לפחות אחד כחול" הוא המשלים של "שניהם אדומים", והסתברות זו נתונה.`,
        String.raw`ההסתברות ששניהם כחולים היא $\dfrac{6}{10}\cdot\dfrac59$. חלקו אותה ב-$1-\dfrac{2}{15}$.`,
      ],
      check: { kind: 'numeric', answer: 0.384615385, tol: 0.0005, verify: '((6/10)*(5/9)) / (1 - 2/15)' },
      short: String.raw`$\dfrac{6/10\cdot 5/9}{1-2/15}=\dfrac{1/3}{13/15}=\dfrac{5}{13}\approx 0.3846$.`,
      full: [
        String.raw`התנאי: לפחות אחד כחול, $P=1-\dfrac{2}{15}=\dfrac{13}{15}$.`,
        String.raw`"שניהם כחולים" מוכל בתנאי, והסתברותו $\dfrac{6}{10}\cdot\dfrac{5}{9}=\dfrac{30}{90}=\dfrac13$.`,
        String.raw`$P=\dfrac{1/3}{13/15}=\dfrac{15}{39}=\dfrac{5}{13}\approx 0.3846$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`שני העטים שהוצאו היו בצבעים שונים. בלי להחזיר אותם, מוציאים מהקלמר באקראי עט שלישי. חשבו את ההסתברות שהעט השלישי אדום.`,
      hints: [
        String.raw`אין צורך בנוסחה: בדקו אילו עטים נשארו בקלמר אחרי שהוצאו עט אדום אחד ועט כחול אחד.`,
        String.raw`נשארו $8$ עטים: $3$ אדומים ו-$5$ כחולים.`,
      ],
      check: { kind: 'numeric', answer: 0.375, verify: '(4-1)/(10-2)' },
      short: String.raw`נשארו $8$ עטים ומהם $3$ אדומים: $P=\dfrac38=0.375$.`,
      full: [
        String.raw`הוצאו עט אדום אחד ועט כחול אחד (הסדר אינו משנה את מה שנשאר).`,
        String.raw`בקלמר נשארו $4-1=3$ אדומים ו-$6-1=5$ כחולים, בסך הכול $8$ עטים.`,
        String.raw`$P=\dfrac38=0.375$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'ptc-10',
  level: 3,
  topicId: T,
  subtopicIds: ['probability-trees', 'probability-conditional'],
  intro: String.raw`קבוצת כדורעף משחקת שלושה משחקים בטורניר, ובכל משחק היא מנצחת או מפסידה. ההסתברות שתנצח במשחק הראשון היא $0.6$. בכל משחק נוסף: אם ניצחה במשחק הקודם, ההסתברות שתנצח היא $0.7$, ואם הפסידה במשחק הקודם, ההסתברות שתנצח היא $0.4$ (ראו עץ: נ = ניצחון, ה = הפסד). ${FRAC}`,
  diagram: {
    kind: 'tree',
    branches: [
      n('נ', '0.6', [n('נ', '0.7', [n('נ', '0.7'), n('ה')]), n('ה', '', [n('נ', '0.4'), n('ה')])]),
      n('ה', '', [n('נ', '0.4', [n('נ', '0.7'), n('ה')]), n('ה', '', [n('נ', '0.4'), n('ה')])]),
    ],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [
      n('נ', '0.6', [n('נ', '0.7', [n('נ', '0.7'), n('ה', '0.3', undefined, true)]), n('ה', '0.3', [n('נ', '0.4', undefined, true), n('ה', '0.6')])]),
      n('ה', '0.4', [n('נ', '0.4', [n('נ', '0.7', undefined, true), n('ה', '0.3')]), n('ה', '0.6', [n('נ', '0.4'), n('ה', '0.6')])]),
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהקבוצה תנצח בשלושת המשחקים.`,
      hints: [
        String.raw`מסלול אחד בעץ: ניצחון, ניצחון, ניצחון. אחרי כל ניצחון ההסתברות לניצחון נוסף היא $0.7$.`,
      ],
      check: { kind: 'numeric', answer: 0.294, verify: '0.6*0.7*0.7' },
      short: String.raw`$0.6\cdot 0.7\cdot 0.7=0.294$.`,
      full: [
        String.raw`ניצחון במשחק הראשון: $0.6$. ניצחון בשני אחרי ניצחון: $0.7$. ניצחון בשלישי אחרי ניצחון: $0.7$.`,
        String.raw`$P=0.6\cdot 0.7\cdot 0.7=0.294$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות שהקבוצה תנצח במשחק השלישי.`,
      hints: [
        String.raw`ההסתברות לנצח במשחק השלישי תלויה רק בתוצאת המשחק השני. חשבו קודם את ההסתברות לנצח במשחק השני.`,
        String.raw`נסמן ב-$q$ את ההסתברות לנצח במשחק השני: $q=0.6\cdot 0.7+0.4\cdot 0.4$. ההסתברות לנצח בשלישי היא $q\cdot 0.7+(1-q)\cdot 0.4$.`,
      ],
      check: { kind: 'numeric', answer: 0.574, verify: '0.6*0.7*0.7 + 0.6*0.3*0.4 + 0.4*0.4*0.7 + 0.4*0.6*0.4' },
      short: String.raw`ניצחון בשני: $0.58$. ניצחון בשלישי: $0.58\cdot 0.7+0.42\cdot 0.4=0.574$.`,
      full: [
        String.raw`ניצחון במשחק השני: $0.6\cdot 0.7+0.4\cdot 0.4=0.42+0.16=0.58$, ולכן הפסד בשני: $0.42$.`,
        String.raw`ניצחון במשחק השלישי: $0.58\cdot 0.7+0.42\cdot 0.4=0.406+0.168=0.574$.`,
        String.raw`דרך אחרת: מחברים את ארבעת המסלולים שמסתיימים בניצחון: $0.294+0.072+0.112+0.096=0.574$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את ההסתברות שהקבוצה תנצח ב**בדיוק** שניים משלושת המשחקים.`,
      hints: [
        String.raw`שלושה מסלולים: ההפסד היחיד יכול להיות במשחק הראשון, השני או השלישי.`,
        String.raw`שימו לב שהמסלולים אינם שווי הסתברות, כי ההסתברות בכל משחק תלויה בתוצאת המשחק הקודם. חשבו כל מסלול בנפרד.`,
      ],
      check: { kind: 'numeric', answer: 0.31, verify: '0.6*0.7*0.3 + 0.6*0.3*0.4 + 0.4*0.4*0.7' },
      short: String.raw`$0.6\cdot 0.7\cdot 0.3+0.6\cdot 0.3\cdot 0.4+0.4\cdot 0.4\cdot 0.7=0.126+0.072+0.112=0.31$.`,
      full: [
        String.raw`"נ, נ, ה": $0.6\cdot 0.7\cdot 0.3=0.126$.`,
        String.raw`"נ, ה, נ": $0.6\cdot 0.3\cdot 0.4=0.072$.`,
        String.raw`"ה, נ, נ": $0.4\cdot 0.4\cdot 0.7=0.112$.`,
        String.raw`$P=0.126+0.072+0.112=0.31$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`ידוע שהקבוצה ניצחה בבדיוק שניים משלושת המשחקים. חשבו את ההסתברות שהיא הפסידה במשחק הראשון.`,
      hints: [
        String.raw`התנאי הוא המאורע מסעיף ג. איזה מסלול מתוך השלושה מתאים להפסד במשחק הראשון?`,
        String.raw`מחלקים את הסתברות המסלול "ה, נ, נ" ב-$0.31$.`,
      ],
      check: { kind: 'numeric', answer: 0.361290323, tol: 0.0005, verify: '(0.4*0.4*0.7) / (0.6*0.7*0.3 + 0.6*0.3*0.4 + 0.4*0.4*0.7)' },
      short: String.raw`$\dfrac{0.112}{0.31}=\dfrac{56}{155}\approx 0.3613$.`,
      full: [
        String.raw`התנאי: בדיוק שני ניצחונות, $P=0.31$ (סעיף ג).`,
        String.raw`החיתוך: הפסד בראשון וגם בדיוק שני ניצחונות, כלומר המסלול "ה, נ, נ": $0.112$.`,
        String.raw`$P=\dfrac{0.112}{0.31}=\dfrac{56}{155}\approx 0.3613$.`,
      ],
    },
  ],
};

const e11: Exercise = {
  id: 'ptc-11',
  level: 3,
  topicId: T,
  subtopicIds: ['probability-conditional', 'probability-trees'],
  intro: String.raw`במבחן אמריקאי לכל שאלה $4$ תשובות אפשריות, ורק אחת מהן נכונה. תלמיד יודע את התשובה לשאלה בהסתברות $p$, ואז הוא עונה נכון. אם אינו יודע את התשובה, הוא מנחש באקראי אחת מארבע התשובות (ראו עץ). ההסתברות שהתלמיד יענה נכון על שאלה היא $0.7$. ${FRAC}`,
  diagram: {
    kind: 'tree',
    branches: [n('יודע', 'p', [n('נכון', '1')]), n('מנחש', '1-p', [n('נכון', '1/4'), n('לא נכון', '3/4')])],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [n('יודע', '0.6', [n('נכון', '1', undefined, true)]), n('מנחש', '0.4', [n('נכון', '1/4', undefined, true), n('לא נכון', '3/4')])],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $p$.`,
      hints: [
        String.raw`תשובה נכונה מתקבלת בשני מסלולים: "יודע" או "מנחש ומצליח". בטאו את ההסתברות הכוללת באמצעות $p$.`,
        String.raw`$p\cdot 1+(1-p)\cdot\dfrac14=0.7$.`,
      ],
      check: { kind: 'numeric', answer: 0.6, verify: "root('x + (1-x)/4 - 0.7', 0, 1)" },
      short: String.raw`$p+\dfrac{1-p}{4}=0.7\Rightarrow 3p=1.8\Rightarrow p=0.6$.`,
      full: [
        String.raw`"יודע ועונה נכון": $p\cdot 1$. "מנחש ועונה נכון": $(1-p)\cdot\dfrac14$.`,
        String.raw`$p+\dfrac{1-p}{4}=0.7$. כופלים ב-$4$: $4p+1-p=2.8$.`,
        String.raw`$3p=1.8\Rightarrow p=0.6$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`ידוע שהתלמיד ענה נכון על שאלה מסוימת. חשבו את ההסתברות שהוא ידע את התשובה.`,
      hints: [
        String.raw`נוסחת בייס: מחלקים את הסתברות המסלול "יודע ועונה נכון" בהסתברות הכוללת לתשובה נכונה.`,
        String.raw`ההסתברות הכוללת לתשובה נכונה נתונה: $0.7$.`,
      ],
      check: { kind: 'numeric', answer: 0.857142857, tol: 0.0005, verify: '0.6 / (0.6 + (1-0.6)/4)' },
      short: String.raw`$\dfrac{0.6}{0.7}=\dfrac67\approx 0.8571$.`,
      full: [
        String.raw`"יודע ועונה נכון": $0.6\cdot 1=0.6$.`,
        String.raw`"עונה נכון": $0.7$.`,
        String.raw`$P=\dfrac{0.6}{0.7}=\dfrac67\approx 0.8571$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`התלמיד ענה על שתי שאלות, ואין תלות בין השאלות. ידוע שהוא ענה נכון על שתיהן. חשבו את ההסתברות שלפחות אחת משתי התשובות הנכונות הייתה ניחוש.`,
      hints: [
        String.raw`קל יותר לחשב את המשלים: ההסתברות שהוא ידע את שתי התשובות, בהינתן ששתיהן נכונות.`,
        String.raw`השאלות בלתי תלויות, ולכן ההסתברות לענות נכון על שתיהן היא $0.7^2$, וההסתברות לדעת את שתי התשובות היא $0.6^2$.`,
        String.raw`$P=1-\dfrac{0.6^2}{0.7^2}$.`,
      ],
      check: { kind: 'numeric', answer: 0.265306122, tol: 0.0005, verify: '1 - (0.6^2)/(0.7^2)' },
      short: String.raw`$1-\dfrac{0.36}{0.49}=\dfrac{13}{49}\approx 0.2653$.`,
      full: [
        String.raw`ההסתברות לענות נכון על שתי השאלות: $0.7\cdot 0.7=0.49$.`,
        String.raw`ההסתברות לדעת את שתי התשובות (ואז שתיהן נכונות): $0.6\cdot 0.6=0.36$.`,
        String.raw`בהינתן ששתיהן נכונות, ההסתברות שידע את שתיהן: $\dfrac{0.36}{0.49}=\dfrac{36}{49}$.`,
        String.raw`המשלים: לפחות אחת הייתה ניחוש, $P=1-\dfrac{36}{49}=\dfrac{13}{49}\approx 0.2653$.`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'ptc-12',
  level: 3,
  topicId: T,
  subtopicIds: ['probability-trees', 'probability-conditional'],
  intro: String.raw`בתיבה א' $2$ מטבעות זהב ו-$3$ מטבעות כסף. בתיבה ב' $4$ מטבעות זהב ומטבע כסף אחד. בוחרים תיבה: את תיבה א' בהסתברות $0.4$ ואת תיבה ב' בהסתברות $0.6$. מהתיבה שנבחרה מוציאים באקראי שני מטבעות, זה אחר זה, **בלי החזרה** (ראו עץ: ז = זהב, כ = כסף).`,
  diagram: {
    kind: 'tree',
    branches: [
      n("תיבה א'", '0.4', [n('ז', '', [n('ז'), n('כ')]), n('כ', '', [n('ז'), n('כ')])]),
      n("תיבה ב'", '0.6', [n('ז', '', [n('ז'), n('כ')]), n('כ', '', [n('ז')])]),
    ],
  },
  solutionDiagram: {
    kind: 'tree',
    branches: [
      n("תיבה א'", '0.4', [n('ז', '2/5', [n('ז', '1/4', undefined, true), n('כ', '3/4')]), n('כ', '3/5', [n('ז', '2/4'), n('כ', '2/4')])]),
      n("תיבה ב'", '0.6', [n('ז', '4/5', [n('ז', '3/4', undefined, true), n('כ', '1/4')]), n('כ', '1/5', [n('ז', '1')])]),
    ],
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את ההסתברות שהמטבע הראשון שהוצא הוא מטבע זהב.`,
      hints: [
        String.raw`שני מסלולים: "תיבה א' ואז זהב" ו"תיבה ב' ואז זהב".`,
        String.raw`$P=0.4\cdot\dfrac25+0.6\cdot\dfrac45$.`,
      ],
      check: { kind: 'numeric', answer: 0.64, verify: '0.4*(2/5) + 0.6*(4/5)' },
      short: String.raw`$0.4\cdot\dfrac25+0.6\cdot\dfrac45=0.16+0.48=0.64$.`,
      full: [
        String.raw`בתיבה א': $P=\dfrac25$ לזהב. בתיבה ב': $P=\dfrac45$ לזהב.`,
        String.raw`$P=0.4\cdot\dfrac25+0.6\cdot\dfrac45=0.16+0.48=0.64$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את ההסתברות ששני המטבעות שהוצאו הם מטבעות זהב.`,
      hints: [
        String.raw`בכל תיבה, אחרי הוצאת מטבע זהב נשארו $4$ מטבעות, ומספר מטבעות הזהב קטן ב-$1$.`,
        String.raw`$P=0.4\cdot\dfrac25\cdot\dfrac14+0.6\cdot\dfrac45\cdot\dfrac34$.`,
      ],
      check: { kind: 'numeric', answer: 0.4, verify: '0.4*(2/5)*(1/4) + 0.6*(4/5)*(3/4)' },
      short: String.raw`$0.4\cdot\dfrac25\cdot\dfrac14+0.6\cdot\dfrac45\cdot\dfrac34=0.04+0.36=0.4$.`,
      full: [
        String.raw`תיבה א': $0.4\cdot\dfrac25\cdot\dfrac14=0.04$.`,
        String.raw`תיבה ב': $0.6\cdot\dfrac45\cdot\dfrac34=0.36$.`,
        String.raw`$P=0.04+0.36=0.4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`ידוע ששני המטבעות שהוצאו הם מטבעות זהב. חשבו את ההסתברות שנבחרה תיבה ב'.`,
      hints: [
        String.raw`נוסחת בייס: התנאי הוא המאורע מסעיף ב.`,
        String.raw`מחלקים את הסתברות המסלול "תיבה ב', זהב, זהב" בהסתברות הכוללת מסעיף ב.`,
      ],
      check: { kind: 'numeric', answer: 0.9, verify: '(0.6*(4/5)*(3/4)) / (0.4*(2/5)*(1/4) + 0.6*(4/5)*(3/4))' },
      short: String.raw`$\dfrac{0.36}{0.4}=0.9$.`,
      full: [
        String.raw`המסלול "תיבה ב', זהב, זהב": $0.36$.`,
        String.raw`ההסתברות ששני המטבעות זהב: $0.4$ (סעיף ב).`,
        String.raw`$P=\dfrac{0.36}{0.4}=0.9$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`ידוע שהמטבע הראשון שהוצא הוא מטבע זהב. חשבו את ההסתברות שגם המטבע השני הוא מטבע זהב.`,
      hints: [
        String.raw`לא ידוע מאיזו תיבה הוצא המטבע, ולכן אי אפשר לקרוא את התשובה מענף אחד בעץ. השתמשו בהגדרת ההסתברות המותנית.`,
        String.raw`מחלקים את התוצאה של סעיף ב בתוצאה של סעיף א.`,
      ],
      check: { kind: 'numeric', answer: 0.625, verify: '(0.4*(2/5)*(1/4) + 0.6*(4/5)*(3/4)) / (0.4*(2/5) + 0.6*(4/5))' },
      short: String.raw`$\dfrac{0.4}{0.64}=\dfrac58=0.625$.`,
      full: [
        String.raw`התנאי: הראשון זהב, $P=0.64$ (סעיף א).`,
        String.raw`החיתוך: הראשון זהב וגם השני זהב, $P=0.4$ (סעיף ב).`,
        String.raw`$P=\dfrac{0.4}{0.64}=\dfrac58=0.625$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`משנים את הניסוי: אחרי הוצאת המטבע הראשון **מחזירים** אותו לתיבה שממנה הוצא, ומוציאים שוב מטבע מאותה תיבה. חשבו את ההסתברות ששני המטבעות שהוצאו הם מטבעות זהב.`,
      hints: [
        String.raw`עם החזרה, הרכב התיבה אינו משתנה בין ההוצאה הראשונה לשנייה.`,
        String.raw`$P=0.4\cdot\left(\dfrac25\right)^2+0.6\cdot\left(\dfrac45\right)^2$.`,
      ],
      check: { kind: 'numeric', answer: 0.448, verify: '0.4*(2/5)^2 + 0.6*(4/5)^2' },
      short: String.raw`$0.4\cdot\dfrac{4}{25}+0.6\cdot\dfrac{16}{25}=0.064+0.384=0.448$.`,
      full: [
        String.raw`תיבה א': $0.4\cdot\dfrac25\cdot\dfrac25=0.064$.`,
        String.raw`תיבה ב': $0.6\cdot\dfrac45\cdot\dfrac45=0.384$.`,
        String.raw`$P=0.064+0.384=0.448$. עם החזרה ההסתברות גדולה יותר מאשר בלי החזרה ($0.4$), כי מטבע הזהב שהוצא חוזר לתיבה.`,
      ],
    },
  ],
};

export const probTreesConditional: ExerciseSet = {
  id: 'prob-trees-conditional',
  questionnaire: '35581',
  title: 'עצים והסתברות מותנית',
  topicIds: ['probability'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
