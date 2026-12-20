/**
 * "תרגול אינסופי" – בעיות מילוליות (שאלון 35581, שאלה 1): בעיות אחוזים
 * (בעיות התנועה הוצאו לבקשת המשתמש). הערכים נבחרים כך שהתשובות יוצאות במספרים "של בגרות".
 */
import type { NumericAnswer } from '../lessons/types';
import { fmt, fracTex } from './helpers';
import type { ExerciseGenerator } from './types';

// ---------- local helpers ----------

/** Integers and short decimals are typed exactly; other values keep the default tolerance. */
function answer(label: string, value: number): NumericAnswer {
  const short = Math.abs(value * 100 - Math.round(value * 100)) < 1e-7;
  return short ? { label, value, tolerance: 0.006 } : { label, value };
}

/** Money: accept the value rounded to 2 decimals (the 0.5% default would allow several shekels). */
function money(label: string, value: number): NumericAnswer {
  return { label, value, tolerance: 0.01 };
}

/** '= 2.5' when exact to `digits` decimals, otherwise '\approx 2.33'. */
function eq(value: number, digits = 2): string {
  return Math.abs(value - Number(value.toFixed(digits))) < 1e-9 ? `= ${fmt(value, digits)}` : `\\approx ${fmt(value, digits)}`;
}

// ---------- generators ----------

/** Both vehicles of a story share the grammatical gender, so one set of verb forms serves both. */

const PRICE_ITEMS = ['מעיל', 'טלפון נייד', 'זוג נעליים', 'מכונת קפה'];

const percentChanges: ExerciseGenerator = {
  id: 'gen-word-percent-changes',
  lessonIds: ['word-percentages'],
  title: 'שינויים באחוזים בזה אחר זה',
  difficulty: 2,
  generate(rng) {
    const variant = rng.int(0, 2);
    if (variant === 1) {
      const up = rng.next() < 0.5;
      const start = up ? rng.pick([800, 1000, 1200, 1500, 2000]) : rng.pick([80, 100, 120, 150]);
      const p = up ? rng.pick([2, 4, 5, 10]) : rng.pick([10, 12, 15, 20]);
      const years = rng.int(2, 4);
      const factor = up ? 1 + p / 100 : 1 - p / 100;
      let value = start;
      for (let i = 0; i < years; i += 1) value = Number((value * factor).toFixed(10));
      const change = ((value - start) / start) * 100;
      const what = up ? 'דירה' : 'מכונית';
      return {
        statement: String.raw`ערכה של ${what} היה $${start}$ אלף ש״ח. בכל שנה ${up ? 'עלה' : 'ירד'} ערכה ב-$${p}\%$ ביחס לערכה בשנה הקודמת. מה יהיה ערכה כעבור $${years}$ שנים (באלפי ש״ח), ובכמה אחוזים ${up ? 'יעלה' : 'ירד'} ערכה בסך הכול?`,
        hints: [
          String.raw`${up ? 'עלייה' : 'ירידה'} ב-$${p}\%$ היא כפל ב-$${fmt(factor)}$, והשינוי של כל שנה מחושב מהערך של השנה הקודמת.`,
          String.raw`אחרי $${years}$ שנים הערך הוא $${start}\cdot${fmt(factor)}^{${years}}$. אחוז השינוי מחושב ביחס לערך ההתחלתי.`,
        ],
        solutionSteps: [
          String.raw`בכל שנה הערך מוכפל ב-$1${up ? '+' : '-'}\frac{${p}}{100}=${fmt(factor)}$, ולכן אחרי $${years}$ שנים: $${start}\cdot${fmt(factor)}^{${years}}${eq(value)}$ אלף ש״ח.`,
          String.raw`אחוז השינוי: $\frac{${fmt(value, 2)}-${start}}{${start}}\cdot100\%${eq(change)}\%$ (או ישירות: $\left(${fmt(factor)}^{${years}}-1\right)\cdot100\%$).`,
          String.raw`כלומר הערך ${up ? 'עלה' : 'ירד'} בכ-$${fmt(Math.abs(change))}\%$ – ${up ? 'יותר' : 'פחות'} מ-$${years}\cdot${p}\%=${years * p}\%$, כי כל שינוי מחושב מערך ${up ? 'גדול' : 'קטן'} יותר.`,
        ],
        finalAnswer: String.raw`הערך כעבור $${years}$ שנים $${eq(value).replace('= ', '')}$ אלף ש״ח; שינוי של $${eq(change).replace('= ', '')}\%$.`,
        answers: [money('הערך הסופי (אלפי ש״ח)', value), answer(`אחוז השינוי הכולל (${up ? 'עלייה' : 'ירידה – מספר שלילי'})`, change)],
        data: { variant, start, p1: up ? p : -p, p2: 0, years },
      };
    }
    const item = rng.pick(PRICE_ITEMS);
    const start = rng.pick([120, 150, 200, 240, 250, 300, 360, 400, 450, 500, 800]);
    if (variant === 2) {
      const p = rng.pick([10, 20, 25, 30, 40, 50, 60, 75, 100]);
      const raised = (start * (100 + p)) / 100;
      const x = (100 * p) / (100 + p);
      return {
        statement: String.raw`המחיר של ${item} היה $${start}$ ש״ח. המחיר הועלה ב-$${p}\%$. מה המחיר אחרי ההעלאה, ובכמה אחוזים יש להוריד את המחיר החדש כדי לחזור למחיר המקורי?`,
        hints: [String.raw`העלאה ב-$${p}\%$ היא כפל ב-$${fmt(1 + p / 100)}$.`, String.raw`ההורדה מחושבת מהמחיר החדש: $${fmt(raised)}\left(1-\frac{x}{100}\right)=${start}$.`],
        solutionSteps: [
          String.raw`אחרי ההעלאה: $${start}\cdot${fmt(1 + p / 100)}=${fmt(raised)}$ ש״ח.`,
          String.raw`נסמן ב-$x$ את אחוז ההורדה. ההורדה מחושבת מהמחיר החדש: $${fmt(raised)}\left(1-\frac{x}{100}\right)=${start}$.`,
          String.raw`$1-\frac{x}{100}=\frac{${start}}{${fmt(raised)}}=${fracTex(100, 100 + p)}$, ולכן $\frac{x}{100}=${fracTex(p, 100 + p)}$ ו-$x=${fracTex(100 * p, 100 + p)}${Number.isInteger(x) ? '' : `\\approx ${fmt(x)}`}$.`,
          String.raw`שימו לב: ההורדה קטנה מ-$${p}\%$, כי היא מחושבת ממחיר גבוה יותר.`,
        ],
        finalAnswer: String.raw`המחיר החדש $${fmt(raised)}$ ש״ח; יש להוריד אותו ב-$${eq(x).replace('= ', '')}\%$.`,
        answers: [money('המחיר אחרי ההעלאה (ש״ח)', raised), answer('אחוז ההורדה הדרוש', x)],
        data: { variant, start, p1: p, p2: 0, years: 0 },
      };
    }
    const percents = [5, 10, 12, 15, 20, 25, 30, 40];
    const p1 = rng.sign() * rng.pick(percents);
    const p2 = rng.sign() * rng.pick(percents);
    const m1 = (100 + p1) / 100;
    const m2 = (100 + p2) / 100;
    const middle = (start * (100 + p1)) / 100;
    const final = (start * (100 + p1) * (100 + p2)) / 10000;
    const change = ((100 + p1) * (100 + p2) - 10000) / 100;
    const verb = (p: number) => (p > 0 ? 'הועלה' : 'הורד');
    const kind = (p: number) => (p > 0 ? 'עלייה' : 'ירידה');
    const summary = change === 0 ? 'המחיר חזר בדיוק למחיר המקורי' : `${change > 0 ? 'עלייה' : 'ירידה'} של $${fmt(Math.abs(change))}\\%$ ביחס למחיר המקורי`;
    return {
      statement: String.raw`המחיר של ${item} היה $${start}$ ש״ח. בתחילת החודש המחיר ${verb(p1)} ב-$${Math.abs(p1)}\%$, ובסוף החודש המחיר החדש ${verb(p2)} ב-$${Math.abs(p2)}\%$. מה המחיר הסופי, ובכמה אחוזים השתנה המחיר הסופי ביחס למחיר המקורי?`,
      hints: [
        String.raw`${kind(p1)} ב-$${Math.abs(p1)}\%$ היא כפל ב-$${fmt(m1)}$, ו${kind(p2)} ב-$${Math.abs(p2)}\%$ היא כפל ב-$${fmt(m2)}$.`,
        'השינוי השני מחושב מהמחיר שאחרי השינוי הראשון, ולא מהמחיר המקורי.',
      ],
      solutionSteps: [
        String.raw`אחרי השינוי הראשון: $${start}\cdot${fmt(m1)}=${fmt(middle)}$ ש״ח.`,
        String.raw`השינוי השני מחושב מהמחיר החדש: $${fmt(middle)}\cdot${fmt(m2)}${eq(final)}$ ש״ח.`,
        String.raw`המכפיל הכולל הוא $${fmt(m1)}\cdot${fmt(m2)}=${fmt(m1 * m2, 4)}$, ולכן אחוז השינוי: $(${fmt(m1 * m2, 4)}-1)\cdot100\%=${fmt(change)}\%$ – ${summary}.`,
      ],
      finalAnswer: String.raw`המחיר הסופי $${eq(final).replace('= ', '')}$ ש״ח; ${summary}.`,
      answers: [money('המחיר הסופי (ש״ח)', final), answer('אחוז השינוי הכולל (ירידה – מספר שלילי)', change)],
      data: { variant, start, p1, p2, years: 0 },
    };
  },
};

export const wordProblemsGenerators: ExerciseGenerator[] = [percentChanges];
