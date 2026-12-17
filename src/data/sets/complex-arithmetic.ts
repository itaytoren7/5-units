import type { Exercise, ExerciseSet } from './types';

/**
 * סט: מספרים מרוכבים – פעולות (שאלון 35582, שאלה 3).
 * ארבע הפעולות, צמוד, ערך מוחלט, שוויון מרוכבים ושורש ריבועי של מספר מרוכב.
 * 1–4 צעד אחד · 5–8 שלושה סעיפים · 9–12 שאלות בסגנון בגרות.
 * בשרטוט השאלה מסומנים במישור גאוס רק המספרים הנתונים.
 */

const T = 'complex-numbers';
const ARI = 'complex-arithmetic';

const e1: Exercise = {
  id: 'cxa-1',
  level: 1,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`נתונים המספרים המרוכבים $z_1=3+2i$ ו-$z_2=1-4i$ (ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 3, im: 2, label: 'z₁' },
      { re: 1, im: -4, label: 'z₂' },
    ],
    range: 5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 3, im: 2, label: 'z₁' },
      { re: 1, im: -4, label: 'z₂' },
      { re: 11, im: -10, label: 'z₁·z₂', vector: true },
    ],
    range: 12,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את המכפלה $z_1\cdot z_2$.`,
      hints: [
        String.raw`פותחים סוגריים כמו במכפלת שני דו-איברים: כל איבר בכל איבר.`,
        String.raw`זכרו ש-$i^2=-1$, ולכן $2i\cdot(-4i)=-8i^2=+8$. אספו בנפרד את החלק הממשי ואת החלק המדומה.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$11-10i$`, String.raw`$-5-10i$`, String.raw`$3-8i$`, String.raw`$11+10i$`],
        correct: 0,
      },
      short: String.raw`$(3+2i)(1-4i)=3-12i+2i-8i^2=3+8-10i=11-10i$.`,
      full: [
        String.raw`פותחים סוגריים: $(3+2i)(1-4i)=3\cdot 1+3\cdot(-4i)+2i\cdot 1+2i\cdot(-4i)=3-12i+2i-8i^2$.`,
        String.raw`מציבים $i^2=-1$: $-8i^2=8$.`,
        String.raw`אוספים: חלק ממשי $3+8=11$, חלק מדומה $-12+2=-10$.`,
        String.raw`$z_1\cdot z_2=11-10i$.`,
      ],
    },
  ],
};

const e2: Exercise = {
  id: 'cxa-2',
  level: 1,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`נתון המספר המרוכב $z=\dfrac{7+4i}{2-i}$. בשרטוט מסומנים המונה והמכנה.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 7, im: 4, label: '7+4i' },
      { re: 2, im: -1, label: '2−i' },
    ],
    range: 8,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 7, im: 4, label: '7+4i' },
      { re: 2, im: -1, label: '2−i' },
      { re: 2, im: 3, label: 'z', vector: true },
    ],
    range: 8,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`כתבו את $z$ בצורה $x+yi$, ומצאו את החלק המדומה $y$ של $z$.`,
      hints: [
        String.raw`כדי לחלק במספר מרוכב, כופלים את המונה ואת המכנה בצמוד של המכנה.`,
        String.raw`הצמוד של $2-i$ הוא $2+i$, ו-$(2-i)(2+i)=2^2+1^2=5$.`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'im((7+4i)/(2-i))' },
      short: String.raw`$z=\dfrac{(7+4i)(2+i)}{(2-i)(2+i)}=\dfrac{10+15i}{5}=2+3i$, ולכן $y=3$.`,
      full: [
        String.raw`כופלים מונה ומכנה בצמוד המכנה $2+i$: $z=\dfrac{(7+4i)(2+i)}{(2-i)(2+i)}$.`,
        String.raw`מונה: $(7+4i)(2+i)=14+7i+8i+4i^2=14-4+15i=10+15i$.`,
        String.raw`מכנה: $(2-i)(2+i)=4-i^2=5$.`,
        String.raw`$z=\dfrac{10+15i}{5}=2+3i$. החלק המדומה הוא $y=3$.`,
      ],
    },
  ],
};

const e3: Exercise = {
  id: 'cxa-3',
  level: 1,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`נתון המספר המרוכב $z=-5+12i$ (ראו שרטוט).`,
  diagram: {
    kind: 'complex',
    points: [{ re: -5, im: 12, label: 'z', vector: true }],
    range: 14,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: -5, im: 12, label: 'z', vector: true },
      { re: -5, im: -12, label: 'z̄', vector: true },
    ],
    circle: { r: 13, dashed: true },
    range: 15,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הערך המוחלט $|z|$.`,
      hints: [
        String.raw`הערך המוחלט של $z=x+yi$ הוא מרחק הנקודה $(x,y)$ מראשית הצירים.`,
        String.raw`$|z|=\sqrt{x^2+y^2}$. שימו לב: מעלים בריבוע את $12$, לא את $12i$.`,
      ],
      check: { kind: 'numeric', answer: 13, verify: 'sqrt((-5)^2+12^2)' },
      short: String.raw`$|z|=\sqrt{(-5)^2+12^2}=\sqrt{169}=13$.`,
      full: [
        String.raw`עבור $z=x+yi$: $|z|=\sqrt{x^2+y^2}$. כאן $x=-5$, $y=12$.`,
        String.raw`$|z|=\sqrt{(-5)^2+12^2}=\sqrt{25+144}=\sqrt{169}=13$.`,
        String.raw`הערה: גם לצמוד $\bar z=-5-12i$ אותו ערך מוחלט, ומתקיים $z\cdot\bar z=|z|^2=169$.`,
      ],
    },
  ],
};

const e4: Exercise = {
  id: 'cxa-4',
  level: 1,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`$x$ ו-$y$ הם מספרים ממשיים המקיימים $(x+2i)(3-i)=14+yi$. בשרטוט מסומן המספר $3-i$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 3, im: -1, label: '3−i' }],
    range: 5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 3, im: -1, label: '3−i' },
      { re: 4, im: 2, label: 'x+2i' },
      { re: 14, im: 2, label: '14+yi' },
    ],
    range: 15,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $y$.`,
      hints: [
        String.raw`פתחו סוגריים באגף שמאל וכתבו אותו בצורה (חלק ממשי) + (חלק מדומה)$\,i$.`,
        String.raw`שני מספרים מרוכבים שווים רק אם החלקים הממשיים שווים וגם החלקים המדומים שווים. מהשוואת החלקים הממשיים מוצאים את $x$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: '6-(14-2)/3' },
      short: String.raw`$(x+2i)(3-i)=(3x+2)+(6-x)i$. מהשוואה: $3x+2=14\Rightarrow x=4$, ואז $y=6-x=2$.`,
      full: [
        String.raw`פותחים סוגריים: $(x+2i)(3-i)=3x-xi+6i-2i^2=(3x+2)+(6-x)i$.`,
        String.raw`שוויון מרוכבים: $(3x+2)+(6-x)i=14+yi$ מתקיים רק אם $3x+2=14$ וגם $6-x=y$.`,
        String.raw`מהמשוואה הראשונה: $x=4$.`,
        String.raw`מהמשוואה השנייה: $y=6-4=2$.`,
      ],
    },
  ],
};

const e5: Exercise = {
  id: 'cxa-5',
  level: 2,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`נתון המספר המרוכב $z=\dfrac{2+i^{27}}{1-i^{9}}$. בשרטוט מסומנים המספרים $1,\ i,\ -1,\ -i$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 1, im: 0, label: '1' },
      { re: 0, im: 1, label: 'i' },
      { re: -1, im: 0, label: '−1' },
      { re: 0, im: -1, label: '−i' },
    ],
    circle: { r: 1, dashed: true },
    range: 2,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 0, im: 1, label: 'i⁹' },
      { re: 0, im: -1, label: 'i²⁷' },
      { re: 1.5, im: 0.5, label: 'z', vector: true },
    ],
    circle: { r: 1, dashed: true },
    range: 2,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את $i^{27}$.`,
      hints: [
        String.raw`החזקות של $i$ חוזרות על עצמן במחזור של 4: $i,\ -1,\ -i,\ 1$.`,
        String.raw`$i^4=1$. חלקו את 27 ב-4 ובדקו מהי השארית.`,
      ],
      check: { kind: 'choice', options: [String.raw`$i$`, String.raw`$-i$`, String.raw`$1$`, String.raw`$-1$`], correct: 1 },
      short: String.raw`$27=4\cdot 6+3$, ולכן $i^{27}=(i^4)^6\cdot i^3=i^3=-i$.`,
      full: [
        String.raw`$i^1=i,\ i^2=-1,\ i^3=-i,\ i^4=1$, ומכאן המחזור חוזר.`,
        String.raw`$27=4\cdot 6+3$, ולכן $i^{27}=(i^4)^6\cdot i^3=1\cdot i^3$.`,
        String.raw`$i^3=i^2\cdot i=-i$. לכן $i^{27}=-i$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`כתבו את $z$ בצורה $x+yi$, ומצאו את החלק הממשי של $z$.`,
      hints: [
        String.raw`חשבו גם את $i^{9}$ באותה שיטה, והציבו בביטוי.`,
        String.raw`מתקבל $z=\dfrac{2-i}{1-i}$. כפלו מונה ומכנה בצמוד המכנה.`,
      ],
      check: { kind: 'numeric', answer: 1.5, verify: 're((2+i^27)/(1-i^9))' },
      short: String.raw`$i^9=i$, ולכן $z=\dfrac{2-i}{1-i}=\dfrac{(2-i)(1+i)}{2}=\dfrac{3+i}{2}$. החלק הממשי: $\dfrac32$.`,
      full: [
        String.raw`$9=4\cdot 2+1$, ולכן $i^9=i$. מסעיף א: $i^{27}=-i$.`,
        String.raw`$z=\dfrac{2-i}{1-i}$.`,
        String.raw`כופלים בצמוד המכנה $1+i$: מונה $(2-i)(1+i)=2+2i-i-i^2=3+i$, מכנה $(1-i)(1+i)=1+1=2$.`,
        String.raw`$z=\dfrac{3+i}{2}=\dfrac32+\dfrac12 i$. החלק הממשי הוא $\dfrac32$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $|z|$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`אפשר לחשב ישירות מ-$z=\dfrac32+\dfrac12 i$.`,
        String.raw`דרך נוספת: ערך מוחלט של מנה שווה למנת הערכים המוחלטים, $|z|=\dfrac{|2-i|}{|1-i|}$.`,
      ],
      check: { kind: 'numeric', answer: 1.58113883, tol: 0.006, verify: 'abs(2+i^27)/abs(1-i^9)' },
      short: String.raw`$|z|=\dfrac{|2-i|}{|1-i|}=\dfrac{\sqrt5}{\sqrt2}=\dfrac{\sqrt{10}}{2}\approx 1.58$.`,
      full: [
        String.raw`דרך א: $|z|=\sqrt{\left(\dfrac32\right)^2+\left(\dfrac12\right)^2}=\sqrt{\dfrac{10}{4}}=\dfrac{\sqrt{10}}{2}$.`,
        String.raw`דרך ב: $|z|=\dfrac{|2-i|}{|1-i|}=\dfrac{\sqrt{4+1}}{\sqrt{1+1}}=\sqrt{\dfrac52}$, וזה אותו מספר.`,
        String.raw`$|z|=\dfrac{\sqrt{10}}{2}\approx 1.58$.`,
      ],
    },
  ],
};

const e6: Exercise = {
  id: 'cxa-6',
  level: 2,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`המספר המרוכב $z$ מקיים $2z+i\cdot\bar z=5+4i$, כאשר $\bar z$ הוא הצמוד של $z$. בשרטוט מסומן המספר $5+4i$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 5, im: 4, label: '5+4i' }],
    range: 6,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 5, im: 4, label: '5+4i' },
      { re: 2, im: 1, label: 'z', vector: true },
      { re: 2, im: -1, label: 'z̄', vector: true },
    ],
    range: 6,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`סמנו $z=x+yi$ ($x,y$ ממשיים). מצאו את $x$.`,
      hints: [
        String.raw`אם $z=x+yi$ אז $\bar z=x-yi$. הציבו במשוואה ופתחו סוגריים.`,
        String.raw`$i\cdot(x-yi)=xi-yi^2=y+xi$. אספו חלק ממשי וחלק מדומה והשוו לאגף ימין.`,
        String.raw`מתקבלת מערכת: $2x+y=5$ ו-$x+2y=4$.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'det([[5,1],[4,2]])/det([[2,1],[1,2]])' },
      short: String.raw`$2(x+yi)+i(x-yi)=(2x+y)+(x+2y)i=5+4i$, ולכן $2x+y=5$, $x+2y=4$ ומכאן $x=2$.`,
      full: [
        String.raw`מציבים $z=x+yi$, $\bar z=x-yi$: $2(x+yi)+i(x-yi)=2x+2yi+xi-yi^2$.`,
        String.raw`$-yi^2=y$, ולכן אגף שמאל הוא $(2x+y)+(x+2y)i$.`,
        String.raw`שוויון מרוכבים: $2x+y=5$ וגם $x+2y=4$.`,
        String.raw`מהמשוואה הראשונה $y=5-2x$. מציבים בשנייה: $x+10-4x=4\Rightarrow x=2$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $y$ (החלק המדומה של $z$).`,
      hints: [String.raw`הציבו את $x$ שמצאתם באחת משתי המשוואות של המערכת.`],
      check: { kind: 'numeric', answer: 1, verify: 'det([[2,5],[1,4]])/det([[2,1],[1,2]])' },
      short: String.raw`$y=5-2x=5-4=1$, כלומר $z=2+i$.`,
      full: [
        String.raw`$y=5-2x=5-2\cdot 2=1$.`,
        String.raw`$z=2+i$. בדיקה: $2(2+i)+i(2-i)=4+2i+2i+1=5+4i$. ✓`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את החלק הממשי של המנה $\dfrac{z}{\bar z}$.`,
      hints: [
        String.raw`$\dfrac{z}{\bar z}=\dfrac{2+i}{2-i}$. כפלו מונה ומכנה בצמוד המכנה.`,
        String.raw`הצמוד של $\bar z$ הוא $z$ עצמו, ולכן $\dfrac{z}{\bar z}=\dfrac{z^2}{|z|^2}$.`,
      ],
      check: {
        kind: 'numeric',
        answer: 0.6,
        verify: 're(complex(det([[5,1],[4,2]])/3, det([[2,5],[1,4]])/3)/complex(det([[5,1],[4,2]])/3, -det([[2,5],[1,4]])/3))',
      },
      short: String.raw`$\dfrac{2+i}{2-i}=\dfrac{(2+i)^2}{5}=\dfrac{3+4i}{5}$. החלק הממשי: $\dfrac35$.`,
      full: [
        String.raw`$\dfrac{z}{\bar z}=\dfrac{2+i}{2-i}=\dfrac{(2+i)(2+i)}{(2-i)(2+i)}$.`,
        String.raw`מונה: $(2+i)^2=4+4i+i^2=3+4i$. מכנה: $4+1=5$.`,
        String.raw`$\dfrac{z}{\bar z}=\dfrac35+\dfrac45 i$. החלק הממשי הוא $\dfrac35=0.6$.`,
      ],
    },
  ],
};

const e7: Exercise = {
  id: 'cxa-7',
  level: 2,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`נתון המספר המרוכב $z=\dfrac{a+3i}{1-i}$, כאשר $a$ פרמטר ממשי. בשרטוט מסומן המכנה $1-i$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 1, im: -1, label: '1−i' }],
    range: 5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 1, im: -1, label: '1−i' },
      { re: 0, im: 3, label: 'z (a=3)' },
      { re: 1, im: 4, label: 'z (a=5)' },
    ],
    range: 5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את ערך $a$ שעבורו $z$ הוא מספר מדומה טהור.`,
      hints: [
        String.raw`כתבו תחילה את $z$ בצורה $x+yi$ (באמצעות $a$): כפלו מונה ומכנה ב-$1+i$.`,
        String.raw`מספר מדומה טהור הוא מספר שהחלק הממשי שלו שווה ל-0 (והחלק המדומה שונה מ-0).`,
      ],
      check: { kind: 'numeric', answer: 3, verify: 'root("re((x+3i)/(1-i))", 0, 10)' },
      short: String.raw`$z=\dfrac{(a+3i)(1+i)}{2}=\dfrac{a-3}{2}+\dfrac{a+3}{2}i$. חלק ממשי 0: $a=3$ (ואז $z=3i$).`,
      full: [
        String.raw`$z=\dfrac{(a+3i)(1+i)}{(1-i)(1+i)}=\dfrac{a+ai+3i+3i^2}{2}=\dfrac{(a-3)+(a+3)i}{2}$.`,
        String.raw`$z=\dfrac{a-3}{2}+\dfrac{a+3}{2}i$.`,
        String.raw`$z$ מדומה טהור כאשר $\dfrac{a-3}{2}=0$, כלומר $a=3$.`,
        String.raw`בדיקה: עבור $a=3$ החלק המדומה הוא $\dfrac{6}{2}=3\ne 0$, ו-$z=3i$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את הערך החיובי של $a$ שעבורו $|z|=\sqrt{17}$.`,
      hints: [
        String.raw`ערך מוחלט של מנה שווה למנת הערכים המוחלטים: $|z|=\dfrac{|a+3i|}{|1-i|}$.`,
        String.raw`$\dfrac{\sqrt{a^2+9}}{\sqrt2}=\sqrt{17}$. העלו בריבוע.`,
      ],
      check: { kind: 'numeric', answer: 5, verify: 'sqrt(17*abs(1-i)^2-3^2)' },
      short: String.raw`$\dfrac{a^2+9}{2}=17\Rightarrow a^2=25$, והערך החיובי הוא $a=5$.`,
      full: [
        String.raw`$|z|=\dfrac{|a+3i|}{|1-i|}=\dfrac{\sqrt{a^2+9}}{\sqrt2}$.`,
        String.raw`$\dfrac{\sqrt{a^2+9}}{\sqrt2}=\sqrt{17}$. מעלים בריבוע: $\dfrac{a^2+9}{2}=17$.`,
        String.raw`$a^2=25$, ולכן $a=\pm5$. הערך החיובי: $a=5$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`עבור הערך של $a$ שמצאתם בסעיף ב, מצאו את החלק המדומה של $z$.`,
      hints: [String.raw`הציבו $a=5$ בצורה $z=\dfrac{a-3}{2}+\dfrac{a+3}{2}i$ שמצאתם בסעיף א.`],
      check: { kind: 'numeric', answer: 4, verify: 'im((sqrt(17*abs(1-i)^2-3^2)+3i)/(1-i))' },
      short: String.raw`$a=5$: $z=\dfrac{2}{2}+\dfrac{8}{2}i=1+4i$. החלק המדומה: $4$.`,
      full: [
        String.raw`מציבים $a=5$: $z=\dfrac{5-3}{2}+\dfrac{5+3}{2}i=1+4i$.`,
        String.raw`החלק המדומה הוא $4$.`,
        String.raw`בדיקה: $|1+4i|=\sqrt{1+16}=\sqrt{17}$. ✓`,
      ],
    },
  ],
};

const e8: Exercise = {
  id: 'cxa-8',
  level: 2,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`המספר המרוכב $w$ מקיים $w^2=5-12i$, והחלק הממשי של $w$ חיובי. בשרטוט מסומן המספר $5-12i$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 5, im: -12, label: '5−12i' }],
    range: 14,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 5, im: -12, label: '5−12i' },
      { re: 3, im: -2, label: 'w', vector: true },
      { re: -3, im: 2, label: '−w', vector: true },
    ],
    range: 14,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את החלק המדומה של $w$.`,
      hints: [
        String.raw`סמנו $w=x+yi$ ($x,y$ ממשיים), העלו בריבוע והשוו ל-$5-12i$.`,
        String.raw`מתקבל: $x^2-y^2=5$ וגם $2xy=-12$. בודדו את $y$ מהמשוואה השנייה והציבו בראשונה.`,
        String.raw`מתקבלת משוואה דו-ריבועית ב-$x$: $x^4-5x^2-36=0$. זכרו ש-$x$ ממשי וחיובי.`,
      ],
      check: { kind: 'numeric', answer: -2, verify: 'im(sqrt(5-12i))' },
      short: String.raw`$x^2-y^2=5$, $xy=-6$ $\Rightarrow$ $x^2=9$, $x=3$, $y=-2$. כלומר $w=3-2i$.`,
      full: [
        String.raw`$w=x+yi$: $w^2=x^2-y^2+2xyi=5-12i$.`,
        String.raw`שוויון מרוכבים: $x^2-y^2=5$ וגם $2xy=-12$, כלומר $y=-\dfrac{6}{x}$.`,
        String.raw`מציבים: $x^2-\dfrac{36}{x^2}=5\Rightarrow x^4-5x^2-36=0\Rightarrow (x^2-9)(x^2+4)=0$.`,
        String.raw`$x$ ממשי, ולכן $x^2=9$. נתון שהחלק הממשי חיובי: $x=3$, ואז $y=-\dfrac63=-2$.`,
        String.raw`$w=3-2i$, והחלק המדומה הוא $-2$. (השורש השני של $5-12i$ הוא $-w=-3+2i$.)`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`חשבו את $|w|$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`אפשר לחשב ישירות מ-$w$ שמצאתם.`,
        String.raw`אפשר גם בלי למצוא את $w$: $|w|^2=|w^2|=|5-12i|$.`,
      ],
      check: { kind: 'numeric', answer: 3.60555128, tol: 0.006, verify: 'sqrt(abs(5-12i))' },
      short: String.raw`$|w|^2=|w^2|=|5-12i|=13$, ולכן $|w|=\sqrt{13}\approx 3.61$.`,
      full: [
        String.raw`דרך א: $|w|=|3-2i|=\sqrt{9+4}=\sqrt{13}$.`,
        String.raw`דרך ב: $|w|^2=|w^2|=|5-12i|=\sqrt{25+144}=13$, ולכן $|w|=\sqrt{13}$.`,
        String.raw`$|w|=\sqrt{13}\approx 3.61$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את החלק הממשי של $\dfrac{w}{\bar w}$.`,
      hints: [
        String.raw`כפלו מונה ומכנה ב-$w$ (הצמוד של $\bar w$).`,
        String.raw`$\dfrac{w}{\bar w}=\dfrac{w^2}{w\cdot\bar w}=\dfrac{w^2}{|w|^2}$, ושני הגדלים האלה כבר ידועים.`,
      ],
      check: { kind: 'numeric', answer: 0.384615385, verify: 're(sqrt(5-12i)/conj(sqrt(5-12i)))' },
      short: String.raw`$\dfrac{w}{\bar w}=\dfrac{w^2}{|w|^2}=\dfrac{5-12i}{13}$. החלק הממשי: $\dfrac{5}{13}$.`,
      full: [
        String.raw`$\dfrac{w}{\bar w}=\dfrac{w\cdot w}{\bar w\cdot w}=\dfrac{w^2}{|w|^2}$.`,
        String.raw`נתון $w^2=5-12i$, ומסעיף ב $|w|^2=13$.`,
        String.raw`$\dfrac{w}{\bar w}=\dfrac{5-12i}{13}=\dfrac{5}{13}-\dfrac{12}{13}i$. החלק הממשי הוא $\dfrac{5}{13}\approx 0.385$.`,
      ],
    },
  ],
};

const e9: Exercise = {
  id: 'cxa-9',
  level: 3,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`נתונה המשוואה $z^2-(3+i)z+(4+3i)=0$, כאשר $z$ מספר מרוכב. בשרטוט מסומנים המקדמים $3+i$ ו-$4+3i$.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 3, im: 1, label: '3+i' },
      { re: 4, im: 3, label: '4+3i' },
    ],
    range: 5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 3, im: 1, label: '3+i' },
      { re: 4, im: 3, label: '4+3i' },
      { re: 2, im: -1, label: 'z₁', vector: true },
      { re: 1, im: 2, label: 'z₂', vector: true },
    ],
    range: 5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`חשבו את הדיסקרימיננטה $\Delta=b^2-4ac$ של המשוואה.`,
      hints: [
        String.raw`כאן $a=1$, $b=-(3+i)$, $c=4+3i$. נוסחת השורשים תקפה גם כשהמקדמים מרוכבים.`,
        String.raw`$(3+i)^2=9+6i+i^2=8+6i$.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$-8-6i$`, String.raw`$-6-6i$`, String.raw`$24+18i$`, String.raw`$-8+18i$`],
        correct: 0,
      },
      short: String.raw`$\Delta=(3+i)^2-4(4+3i)=8+6i-16-12i=-8-6i$.`,
      full: [
        String.raw`$\Delta=b^2-4ac=(3+i)^2-4\cdot 1\cdot(4+3i)$.`,
        String.raw`$(3+i)^2=9+6i+i^2=8+6i$.`,
        String.raw`$4(4+3i)=16+12i$.`,
        String.raw`$\Delta=8+6i-16-12i=-8-6i$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`המספר $u$ מקיים $u^2=\Delta$, והחלק הממשי של $u$ חיובי. מצאו את החלק המדומה של $u$.`,
      hints: [
        String.raw`סמנו $u=x+yi$ והשוו את $u^2$ ל-$\Delta$: חלק ממשי מול חלק ממשי, חלק מדומה מול חלק מדומה.`,
        String.raw`$x^2-y^2=-8$ וגם $2xy=-6$. הציבו $y=-\dfrac3x$.`,
      ],
      check: { kind: 'numeric', answer: -3, verify: 'im(sqrt((3+i)^2-4*(4+3i)))' },
      short: String.raw`$x^2-y^2=-8$, $xy=-3$ $\Rightarrow$ $x^2=1$, $x=1$, $y=-3$. כלומר $u=1-3i$.`,
      full: [
        String.raw`$u=x+yi$: $x^2-y^2+2xyi=-8-6i$, ולכן $x^2-y^2=-8$ וגם $2xy=-6$.`,
        String.raw`$y=-\dfrac3x$. מציבים: $x^2-\dfrac{9}{x^2}=-8\Rightarrow x^4+8x^2-9=0\Rightarrow(x^2-1)(x^2+9)=0$.`,
        String.raw`$x$ ממשי, ולכן $x^2=1$. החלק הממשי חיובי: $x=1$, $y=-3$.`,
        String.raw`$u=1-3i$, והחלק המדומה הוא $-3$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`נסמן ב-$z_1$ את פתרון המשוואה שהחלק הממשי שלו גדול יותר, וב-$z_2$ את הפתרון האחר. מצאו את החלק המדומה של $z_1$.`,
      hints: [
        String.raw`$z_{1,2}=\dfrac{-b\pm u}{2a}=\dfrac{(3+i)\pm u}{2}$, כאשר $u$ הוא השורש של $\Delta$ שמצאתם.`,
        String.raw`חשבו את שני הפתרונות ובדקו למי מהם חלק ממשי גדול יותר.`,
      ],
      check: { kind: 'numeric', answer: -1, verify: 'im(((3+i)+sqrt((3+i)^2-4*(4+3i)))/2)' },
      short: String.raw`$z=\dfrac{(3+i)\pm(1-3i)}{2}$: $z_1=2-i$, $z_2=1+2i$. החלק המדומה של $z_1$: $-1$.`,
      full: [
        String.raw`$z=\dfrac{(3+i)\pm(1-3i)}{2}$.`,
        String.raw`עם סימן פלוס: $\dfrac{4-2i}{2}=2-i$.`,
        String.raw`עם סימן מינוס: $\dfrac{2+4i}{2}=1+2i$.`,
        String.raw`החלק הממשי הגדול יותר הוא $2$, ולכן $z_1=2-i$ ו-$z_2=1+2i$. החלק המדומה של $z_1$ הוא $-1$.`,
        String.raw`בדיקה: $z_1+z_2=3+i$ ו-$z_1z_2=(2-i)(1+2i)=2+4i-i+2=4+3i$. ✓`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את $|z_1-z_2|$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`חסרו תחילה את המספרים, ורק אחר כך חשבו ערך מוחלט.`,
        String.raw`שימו לב: $z_1-z_2$ הוא בדיוק $u$, השורש של הדיסקרימיננטה.`,
      ],
      check: { kind: 'numeric', answer: 3.16227766, tol: 0.006, verify: 'abs(sqrt((3+i)^2-4*(4+3i)))' },
      short: String.raw`$z_1-z_2=1-3i$, ולכן $|z_1-z_2|=\sqrt{1+9}=\sqrt{10}\approx 3.16$.`,
      full: [
        String.raw`$z_1-z_2=(2-i)-(1+2i)=1-3i$.`,
        String.raw`$|z_1-z_2|=\sqrt{1^2+(-3)^2}=\sqrt{10}\approx 3.16$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`חשבו את המנה $\dfrac{z_1}{z_2}$.`,
      hints: [
        String.raw`כפלו מונה ומכנה בצמוד של $z_2$.`,
        String.raw`$\dfrac{2-i}{1+2i}=\dfrac{(2-i)(1-2i)}{1+4}$.`,
      ],
      check: { kind: 'choice', options: [String.raw`$i$`, String.raw`$-i$`, String.raw`$\dfrac45-i$`, String.raw`$-1$`], correct: 1 },
      short: String.raw`$\dfrac{2-i}{1+2i}=\dfrac{(2-i)(1-2i)}{5}=\dfrac{-5i}{5}=-i$.`,
      full: [
        String.raw`$\dfrac{z_1}{z_2}=\dfrac{2-i}{1+2i}=\dfrac{(2-i)(1-2i)}{(1+2i)(1-2i)}$.`,
        String.raw`מונה: $2-4i-i+2i^2=2-2-5i=-5i$. מכנה: $1+4=5$.`,
        String.raw`$\dfrac{z_1}{z_2}=-i$: מספר מדומה טהור שערכו המוחלט 1, ולכן $|z_1|=|z_2|$.`,
      ],
    },
  ],
};

const e10: Exercise = {
  id: 'cxa-10',
  level: 3,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`נתונה המשוואה $z\cdot\bar z+3(z-\bar z)=13+12i$, כאשר $z$ מספר מרוכב ו-$\bar z$ הצמוד שלו. בשרטוט מסומן המספר $13+12i$.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 13, im: 12, label: '13+12i' }],
    range: 15,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 3, im: 2, label: 'z₁', vector: true },
      { re: -3, im: 2, label: 'z₂', vector: true },
    ],
    circle: { r: 3.6056, dashed: true },
    range: 5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את החלק המדומה של כל פתרון $z$ של המשוואה.`,
      hints: [
        String.raw`סמנו $z=x+yi$. מהו $z\cdot\bar z$? ומהו $z-\bar z$?`,
        String.raw`$z\cdot\bar z=x^2+y^2$ (מספר ממשי), ו-$z-\bar z=2yi$ (מספר מדומה). השוו חלקים מדומים.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: '12/(3*2)' },
      short: String.raw`$x^2+y^2+6yi=13+12i$. מהשוואת החלקים המדומים: $6y=12$, $y=2$.`,
      full: [
        String.raw`$z=x+yi$, $\bar z=x-yi$: $z\cdot\bar z=x^2+y^2$ ו-$z-\bar z=2yi$.`,
        String.raw`המשוואה: $(x^2+y^2)+6yi=13+12i$.`,
        String.raw`שוויון החלקים המדומים: $6y=12$, ולכן $y=2$ בכל פתרון.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`למשוואה שני פתרונות: $z_1$ ברביע הראשון ו-$z_2$ ברביע השני. מצאו את החלק הממשי של $z_2$.`,
      hints: [
        String.raw`השוו עכשיו את החלקים הממשיים: $x^2+y^2=13$, עם ה-$y$ שמצאתם.`,
        String.raw`ברביע השני החלק הממשי שלילי.`,
      ],
      check: { kind: 'numeric', answer: -3, verify: '-sqrt(13-(12/(3*2))^2)' },
      short: String.raw`$x^2+4=13\Rightarrow x=\pm3$: $z_1=3+2i$, $z_2=-3+2i$. החלק הממשי של $z_2$: $-3$.`,
      full: [
        String.raw`שוויון החלקים הממשיים: $x^2+y^2=13$. מציבים $y=2$: $x^2=9$, $x=\pm3$.`,
        String.raw`$z_1=3+2i$ (רביע ראשון), $z_2=-3+2i$ (רביע שני).`,
        String.raw`החלק הממשי של $z_2$ הוא $-3$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את המכפלה $z_1\cdot z_2$.`,
      hints: [
        String.raw`פתחו סוגריים: $(3+2i)(-3+2i)$.`,
        String.raw`שימו לב ש-$z_2=-\bar z_1$, ולכן $z_1z_2=-z_1\bar z_1=-|z_1|^2$.`,
      ],
      check: { kind: 'numeric', answer: -13, verify: 're((3+12/6*i)*(-3+12/6*i))' },
      short: String.raw`$(3+2i)(-3+2i)=-9+6i-6i+4i^2=-13$ (מספר ממשי).`,
      full: [
        String.raw`$(3+2i)(-3+2i)=-9+6i-6i+4i^2$.`,
        String.raw`$=-9-4=-13$.`,
        String.raw`הסבר: $z_2=-\bar z_1$, ולכן $z_1z_2=-z_1\bar z_1=-|z_1|^2=-13$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את החלק הממשי של $\dfrac{z_1}{z_2}$.`,
      hints: [
        String.raw`כפלו מונה ומכנה בצמוד של $z_2$, שהוא $-3-2i$.`,
        String.raw`המכנה שמתקבל הוא $|z_2|^2=13$, והמונה הוא $-(3+2i)^2$.`,
      ],
      check: { kind: 'numeric', answer: -0.384615385, verify: 're((3+2i)/(-3+2i))' },
      short: String.raw`$\dfrac{3+2i}{-3+2i}=\dfrac{(3+2i)(-3-2i)}{13}=\dfrac{-5-12i}{13}$. החלק הממשי: $-\dfrac{5}{13}$.`,
      full: [
        String.raw`$\dfrac{z_1}{z_2}=\dfrac{(3+2i)(-3-2i)}{(-3+2i)(-3-2i)}$.`,
        String.raw`מכנה: $(-3)^2+2^2=13$.`,
        String.raw`מונה: $-(3+2i)^2=-(9+12i-4)=-5-12i$.`,
        String.raw`$\dfrac{z_1}{z_2}=-\dfrac{5}{13}-\dfrac{12}{13}i$. החלק הממשי הוא $-\dfrac{5}{13}\approx-0.385$.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`הוכיחו, בלי להסתמך על החישוב מסעיף ד, ש-$\left|\dfrac{z_1}{z_2}\right|=1$.`,
      hints: [
        String.raw`ערך מוחלט של מנה שווה למנת הערכים המוחלטים.`,
        String.raw`השוו בין $|z_1|$ ל-$|z_2|$: שני המספרים נבדלים רק בסימן של החלק הממשי.`,
      ],
      check: { kind: 'self' },
      short: String.raw`$|z_1|=|z_2|=\sqrt{13}$, ולכן $\left|\dfrac{z_1}{z_2}\right|=\dfrac{|z_1|}{|z_2|}=1$.`,
      full: [
        String.raw`$|z_1|=\sqrt{3^2+2^2}=\sqrt{13}$ ו-$|z_2|=\sqrt{(-3)^2+2^2}=\sqrt{13}$.`,
        String.raw`לפי תכונת הערך המוחלט: $\left|\dfrac{z_1}{z_2}\right|=\dfrac{|z_1|}{|z_2|}=\dfrac{\sqrt{13}}{\sqrt{13}}=1$.`,
        String.raw`(אכן, מסעיף ד: $\sqrt{\left(\dfrac{5}{13}\right)^2+\left(\dfrac{12}{13}\right)^2}=\sqrt{\dfrac{169}{169}}=1$.)`,
      ],
    },
  ],
};

/** Givens of exercise 11 as a real 4×4 system in (Re z, Im z, Re w, Im w). */
const E11_SOL = 'lusolve([[1,0,1,0],[0,1,0,-1],[0,-2,-1,0],[2,0,0,-1]],[5,3,-5,6])';
const e11Part = (k: number) => `subset(${E11_SOL}, index(${k},1))`;
const E11_Z = `complex(${e11Part(1)}, ${e11Part(2)})`;
const E11_W = `complex(${e11Part(3)}, ${e11Part(4)})`;

const e11: Exercise = {
  id: 'cxa-11',
  level: 3,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`המספרים המרוכבים $z$ ו-$w$ מקיימים את מערכת המשוואות
$$z+\bar w=5+3i\qquad\text{,}\qquad 2i\cdot z-w=-5+6i$$
כאשר $\bar w$ הוא הצמוד של $w$. בשרטוט מסומנים המספרים שבאגפי ימין.`,
  diagram: {
    kind: 'complex',
    points: [
      { re: 5, im: 3, label: '5+3i' },
      { re: -5, im: 6, label: '−5+6i' },
    ],
    range: 7,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 2, im: 1, label: 'z', vector: true },
      { re: 3, im: -2, label: 'w', vector: true },
      { re: 4, im: -1, label: 't' },
      { re: -4, im: 1, label: '−t' },
    ],
    range: 5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מצאו את $z$.`,
      hints: [
        String.raw`בגלל הצמוד אי אפשר לחבר את המשוואות כמו שהן. סמנו $z=x+yi$ ו-$w=u+vi$ וכתבו ארבע משוואות ממשיות.`,
        String.raw`מהמשוואה הראשונה: $x+u=5$, $y-v=3$. מהשנייה ($2i(x+yi)=-2y+2xi$): $-2y-u=-5$, $2x-v=6$.`,
        String.raw`הביעו את $u$ ואת $v$ באמצעות $x$, ואז את $y$, והציבו במשוואה שנותרה.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$z=2+i$`, String.raw`$z=1+2i$`, String.raw`$z=2-i$`, String.raw`$z=3-2i$`],
        correct: 0,
      },
      short: String.raw`ארבע משוואות ממשיות: $x+u=5$, $y-v=3$, $2y+u=5$, $2x-v=6$ $\Rightarrow$ $x=2$, $y=1$, כלומר $z=2+i$.`,
      full: [
        String.raw`$z=x+yi$, $w=u+vi$, $\bar w=u-vi$.`,
        String.raw`משוואה ראשונה: $(x+u)+(y-v)i=5+3i$, ולכן $x+u=5$ וגם $y-v=3$.`,
        String.raw`משוואה שנייה: $2i(x+yi)-(u+vi)=(-2y-u)+(2x-v)i=-5+6i$, ולכן $2y+u=5$ וגם $2x-v=6$.`,
        String.raw`$u=5-x$, $v=2x-6$, ולכן $y=v+3=2x-3$.`,
        String.raw`מציבים ב-$2y+u=5$: $2(2x-3)+5-x=5\Rightarrow 3x=6\Rightarrow x=2$, ואז $y=1$.`,
        String.raw`$z=2+i$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את החלק המדומה של $w$.`,
      hints: [String.raw`הציבו את $x$ שמצאתם ב-$v=2x-6$ (או את $z$ במשוואה השנייה של המערכת).`],
      check: { kind: 'numeric', answer: -2, verify: e11Part(4) },
      short: String.raw`$u=5-x=3$, $v=2x-6=-2$, כלומר $w=3-2i$. החלק המדומה: $-2$.`,
      full: [
        String.raw`$u=5-x=5-2=3$ ו-$v=2x-6=-2$.`,
        String.raw`$w=3-2i$, והחלק המדומה הוא $-2$.`,
        String.raw`בדיקה: $z+\bar w=(2+i)+(3+2i)=5+3i$ ✓ ; $2iz-w=(-2+4i)-(3-2i)=-5+6i$ ✓.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`חשבו את $|z\cdot w|$. דייקו ל-2 ספרות אחרי הנקודה.`,
      hints: [
        String.raw`אפשר לכפול ואז לחשב ערך מוחלט.`,
        String.raw`קצר יותר: ערך מוחלט של מכפלה שווה למכפלת הערכים המוחלטים, $|zw|=|z|\cdot|w|$.`,
      ],
      check: { kind: 'numeric', answer: 8.06225775, tol: 0.006, verify: `abs(${E11_Z}*${E11_W})` },
      short: String.raw`$|zw|=|z|\cdot|w|=\sqrt5\cdot\sqrt{13}=\sqrt{65}\approx 8.06$.`,
      full: [
        String.raw`$|z|=\sqrt{2^2+1^2}=\sqrt5$, $|w|=\sqrt{3^2+(-2)^2}=\sqrt{13}$.`,
        String.raw`$|z\cdot w|=|z|\cdot|w|=\sqrt{65}\approx 8.06$.`,
        String.raw`בדיקה בדרך ישירה: $zw=(2+i)(3-2i)=6-4i+3i+2=8-i$, ו-$|8-i|=\sqrt{64+1}=\sqrt{65}$. ✓`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`המספר $t$ מקיים $t^2=z\cdot w+7(1-i)$, והחלק הממשי של $t$ חיובי. מצאו את החלק המדומה של $t$.`,
      hints: [
        String.raw`חשבו תחילה את אגף ימין: $zw=8-i$, ולכן $t^2=15-8i$.`,
        String.raw`סמנו $t=p+qi$: $p^2-q^2=15$ וגם $2pq=-8$.`,
        String.raw`הציבו $q=-\dfrac4p$ ופתרו משוואה דו-ריבועית ב-$p$.`,
      ],
      check: { kind: 'numeric', answer: -1, verify: `im(sqrt(${E11_Z}*${E11_W}+7*(1-i)))` },
      short: String.raw`$t^2=15-8i$: $p^2-q^2=15$, $pq=-4$ $\Rightarrow$ $p=4$, $q=-1$. כלומר $t=4-i$.`,
      full: [
        String.raw`$zw=8-i$, ולכן $t^2=8-i+7-7i=15-8i$.`,
        String.raw`$t=p+qi$: $p^2-q^2=15$ וגם $2pq=-8$, כלומר $q=-\dfrac4p$.`,
        String.raw`$p^2-\dfrac{16}{p^2}=15\Rightarrow p^4-15p^2-16=0\Rightarrow(p^2-16)(p^2+1)=0$.`,
        String.raw`$p$ ממשי, ולכן $p^2=16$. החלק הממשי חיובי: $p=4$, $q=-1$.`,
        String.raw`$t=4-i$, והחלק המדומה הוא $-1$. בדיקה: $(4-i)^2=16-8i-1=15-8i$. ✓`,
      ],
    },
  ],
};

const e12: Exercise = {
  id: 'cxa-12',
  level: 3,
  topicId: T,
  subtopicIds: [ARI],
  intro: String.raw`נתונה המשוואה $z^2+bz+c=0$, כאשר $b$ ו-$c$ פרמטרים **ממשיים**. ידוע שהמספר $z_1=2-3i$ הוא פתרון של המשוואה (ראו שרטוט). נסמן ב-$z_2$ את הפתרון השני.`,
  diagram: {
    kind: 'complex',
    points: [{ re: 2, im: -3, label: 'z₁', vector: true }],
    range: 5,
  },
  solutionDiagram: {
    kind: 'complex',
    points: [
      { re: 2, im: -3, label: 'z₁', vector: true },
      { re: 2, im: 3, label: 'z₂', vector: true },
    ],
    circle: { r: 3.6056, dashed: true },
    range: 5,
  },
  sections: [
    {
      label: 'א',
      prompt: String.raw`מהו הפתרון השני $z_2$?`,
      hints: [
        String.raw`המקדמים ממשיים. מה אפשר לומר על שני הפתרונות הלא-ממשיים של משוואה ריבועית כזאת?`,
        String.raw`בנוסחת השורשים $\dfrac{-b\pm\sqrt{\Delta}}{2}$ עם $\Delta<0$, שני הפתרונות נבדלים רק בסימן של החלק המדומה.`,
      ],
      check: {
        kind: 'choice',
        options: [String.raw`$-2+3i$`, String.raw`$2+3i$`, String.raw`$-2-3i$`, String.raw`$3-2i$`],
        correct: 1,
      },
      short: String.raw`במשוואה ריבועית עם מקדמים ממשיים, הפתרונות הלא-ממשיים צמודים זה לזה: $z_2=\bar z_1=2+3i$.`,
      full: [
        String.raw`הפתרונות הם $\dfrac{-b\pm\sqrt{\Delta}}{2}$. המקדמים ממשיים, ולכן $\Delta$ ממשי.`,
        String.raw`נתון פתרון לא ממשי, ולכן $\Delta<0$ ו-$\sqrt{\Delta}=\pm\sqrt{|\Delta|}\,i$.`,
        String.raw`שני הפתרונות הם $-\dfrac b2\pm\dfrac{\sqrt{|\Delta|}}{2}i$: אותו חלק ממשי וחלקים מדומים נגדיים, כלומר מספרים צמודים.`,
        String.raw`$z_2=\bar z_1=2+3i$.`,
      ],
    },
    {
      label: 'ב',
      prompt: String.raw`מצאו את $b$.`,
      hints: [
        String.raw`נוסחאות וייטה: $z_1+z_2=-b$ ו-$z_1\cdot z_2=c$.`,
        String.raw`סכום של מספר וצמודו שווה לפעמיים החלק הממשי.`,
      ],
      check: { kind: 'numeric', answer: -4, verify: '-re((2-3i)+conj(2-3i))' },
      short: String.raw`$z_1+z_2=(2-3i)+(2+3i)=4=-b$, ולכן $b=-4$.`,
      full: [
        String.raw`לפי נוסחאות וייטה: $z_1+z_2=-b$.`,
        String.raw`$z_1+z_2=(2-3i)+(2+3i)=4$.`,
        String.raw`$-b=4$, ולכן $b=-4$.`,
      ],
    },
    {
      label: 'ג',
      prompt: String.raw`מצאו את $c$.`,
      hints: [
        String.raw`$c=z_1\cdot z_2$.`,
        String.raw`מכפלת מספר בצמודו: $z\cdot\bar z=|z|^2$.`,
      ],
      check: { kind: 'numeric', answer: 13, verify: 'abs(2-3i)^2' },
      short: String.raw`$c=z_1z_2=z_1\bar z_1=|z_1|^2=4+9=13$.`,
      full: [
        String.raw`לפי נוסחאות וייטה: $c=z_1\cdot z_2=(2-3i)(2+3i)$.`,
        String.raw`$(2-3i)(2+3i)=4-9i^2=4+9=13$.`,
        String.raw`$c=13$. המשוואה היא $z^2-4z+13=0$.`,
      ],
    },
    {
      label: 'ד',
      prompt: String.raw`חשבו את ערך הביטוי $\dfrac{z_1}{z_2}+\dfrac{z_2}{z_1}$.`,
      hints: [
        String.raw`עשו מכנה משותף: $\dfrac{z_1^2+z_2^2}{z_1z_2}$.`,
        String.raw`$z_1^2+z_2^2=(z_1+z_2)^2-2z_1z_2$, ואת הסכום והמכפלה כבר מצאתם.`,
      ],
      check: { kind: 'numeric', answer: -0.769230769, verify: 're((2-3i)/conj(2-3i)+conj(2-3i)/(2-3i))' },
      short: String.raw`$\dfrac{(z_1+z_2)^2-2z_1z_2}{z_1z_2}=\dfrac{16-26}{13}=-\dfrac{10}{13}$.`,
      full: [
        String.raw`$\dfrac{z_1}{z_2}+\dfrac{z_2}{z_1}=\dfrac{z_1^2+z_2^2}{z_1z_2}$.`,
        String.raw`$z_1^2+z_2^2=(z_1+z_2)^2-2z_1z_2=4^2-2\cdot 13=-10$.`,
        String.raw`$\dfrac{-10}{13}=-\dfrac{10}{13}\approx-0.769$.`,
        String.raw`הערה: התוצאה ממשית, כי שני המחוברים צמודים זה לזה.`,
      ],
    },
    {
      label: 'ה',
      prompt: String.raw`$p$ ו-$q$ הם מספרים ממשיים המקיימים $p\cdot z_1+q\cdot z_2=10+3i$. מצאו את $p$.`,
      hints: [
        String.raw`הציבו $z_1=2-3i$, $z_2=2+3i$ ואספו חלק ממשי וחלק מדומה.`,
        String.raw`$2(p+q)+3(q-p)i=10+3i$. השוו חלקים ממשיים וחלקים מדומים.`,
      ],
      check: { kind: 'numeric', answer: 2, verify: 'det([[10,2],[3,3]])/det([[2,2],[-3,3]])' },
      short: String.raw`$2(p+q)=10$ ו-$3(q-p)=3$, כלומר $p+q=5$, $q-p=1$ $\Rightarrow$ $p=2$ (ו-$q=3$).`,
      full: [
        String.raw`$p(2-3i)+q(2+3i)=(2p+2q)+(-3p+3q)i$.`,
        String.raw`שוויון מרוכבים ($p,q$ ממשיים): $2p+2q=10$ וגם $-3p+3q=3$.`,
        String.raw`כלומר $p+q=5$ ו-$q-p=1$. מחסרים: $2p=4$, $p=2$ (ואז $q=3$).`,
        String.raw`בדיקה: $2(2-3i)+3(2+3i)=4-6i+6+9i=10+3i$. ✓`,
      ],
    },
  ],
};

export const complexArithmetic: ExerciseSet = {
  id: 'complex-arithmetic',
  questionnaire: '35582',
  title: 'מספרים מרוכבים: פעולות',
  topicIds: ['complex-numbers'],
  exercises: [e1, e2, e3, e4, e5, e6, e7, e8, e9, e10, e11, e12],
};
