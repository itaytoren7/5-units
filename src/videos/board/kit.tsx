/**
 * Small pieces the board is drawn with: KaTeX formulas (always left-to-right, isolated from the
 * Hebrew around them), Hebrew text with inline math, and entrance timing.
 *
 * Entrances are CSS animations. Each element is told, when it mounts, how long ago it "happened"
 * on the video clock; a negative animation-delay starts the animation at exactly that point, so a
 * board reached by seeking looks the same as one reached by playing, and a paused board holds still.
 */
import { createContext, useContext, useState, type CSSProperties, type ReactNode } from 'react';
import katex from 'katex';
import { KATEX_OPTIONS, partsToKatex, splitMath } from '../storyboard.ts';

const html = new Map<string, string>();

/** KaTeX HTML for a board formula (with its `[[parts]]`), cached. */
export function texHtml(tex: string): string {
  let out = html.get(tex);
  if (out === undefined) {
    try {
      out = katex.renderToString(partsToKatex(tex), { ...KATEX_OPTIONS, displayMode: false, output: 'html' });
    } catch {
      out = katex.renderToString(tex.replace(/\[\[|\]\]/g, ''), { throwOnError: false, output: 'html' });
    }
    html.set(tex, out);
  }
  return out;
}

export function Tex({ tex, className, style }: { tex: string; className?: string; style?: CSSProperties }) {
  return <span className={`vb-math${className ? ` ${className}` : ''}`} dir="ltr" style={style} dangerouslySetInnerHTML={{ __html: texHtml(tex) }} />;
}

/**
 * Hebrew text that may hold `$math$`; each formula is an isolated left-to-right island. A word
 * glued to a formula (the prefix in ה-$n$, a comma after it) stays on the same line as the formula.
 */
export function RichText({ text }: { text: string }) {
  const runs = splitMath(text);
  const out: ReactNode[] = [];
  runs.forEach((run, i) => {
    if (!run.math) return;
    const before = runs[i - 1] && !runs[i - 1].math ? runs[i - 1].value : '';
    const after = runs[i + 1] && !runs[i + 1].math ? runs[i + 1].value : '';
    const prefix = /\S+$/.exec(before)?.[0] ?? '';
    const suffix = /^[^\s$]+/.exec(after)?.[0] ?? '';
    out.push(<span key={`t${i}`}>{before.slice(0, before.length - prefix.length)}</span>);
    out.push(
      <span key={`m${i}`} className="vb-nowrap">
        {prefix}
        <Tex tex={run.value} />
        {suffix}
      </span>,
    );
    // the text after this formula, minus the glued suffix, is emitted before the next formula
    if (runs[i + 1] && !runs[i + 1].math) runs[i + 1] = { math: false, value: after.slice(suffix.length) };
  });
  const last = runs[runs.length - 1];
  if (!out.length) return <>{text}</>;
  if (last && !last.math) out.push(<span key="end">{last.value}</span>);
  return <>{out}</>;
}

const SUBSCRIPT: Record<string, string> = Object.fromEntries([...'₀₁₂₃₄₅₆₇₈₉ₙₘₖ₊₋'].map((c, i) => [c, '0123456789nmk+-'[i]]));
const SUPERSCRIPT: Record<string, string> = Object.fromEntries([...'⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵐᵏˣ⁺⁻'].map((c, i) => [c, '0123456789nmkx+-'[i]]));

/** The script's plain-text math (aₙ₋₁, qⁿ⁻¹, n·d, m − k) as TeX, for the formula sheet. */
export function plainMathToTex(text: string): string {
  return text
    .replace(/[₀-₉ₙₘₖ₊₋]+/g, (sub) => `_{${[...sub].map((c) => SUBSCRIPT[c] ?? c).join('')}}`)
    .replace(/[⁰¹²³⁴-⁹ⁿᵐᵏˣ⁺⁻]+/g, (sup) => `^{${[...sup].map((c) => SUPERSCRIPT[c] ?? c).join('')}}`)
    .replace(/·/g, '\\cdot ')
    .replace(/−/g, '-')
    .replace(/\[/g, '\\big[')
    .replace(/\]/g, '\\big]');
}

// ---------------------------------------------------------------------------------------------
// The clock the board's entrances are measured against
// ---------------------------------------------------------------------------------------------

export interface BoardClock {
  /** The video time right now (read when an element mounts). */
  now: () => number;
  /** Playback speed: all motion on the board runs this much faster. */
  rate: number;
}

export const ClockContext = createContext<BoardClock>({ now: () => 0, rate: 1 });

/** Seconds of entrance animation to skip, fixed when the element mounts. */
export function useAge(t: number): number {
  const { now } = useContext(ClockContext);
  const [age] = useState(() => Math.max(0, now() - t));
  return age;
}

/**
 * Style that starts an element's entrance as if it began at video time `t + delay`.
 * Pass the result to an element with one of the `vb-a-*` animation classes.
 */
export function useEntrance(t: number, delay = 0): CSSProperties {
  const age = useAge(t);
  const { rate } = useContext(ClockContext);
  return { animationDelay: `${((delay - age) / rate).toFixed(3)}s` };
}

/** The same as `useEntrance`, for a list of delays (one hook call for a whole group). */
export function useEntrances(t: number, delays: readonly number[]): CSSProperties[] {
  const age = useAge(t);
  const { rate } = useContext(ClockContext);
  return delays.map((d) => ({ animationDelay: `${((d - age) / rate).toFixed(3)}s` }));
}

/** An absolutely placed label inside a scene, centred on (x, y) in scene units. */
export function Label({
  x,
  y,
  children,
  className,
  style,
}: {
  x: number;
  y: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    // the outer box only places the label; the inner one is free to animate its own transform
    <div className="vb-label" style={{ left: x, top: y }}>
      <div className={className} style={style}>
        {children}
      </div>
    </div>
  );
}

const HEBREW = /[א-ת]/;

/** The script's plain math as TeX, for a run of the formula sheet (functions upright, arrows, dots). */
function sheetMath(text: string): string {
  // a parenthesis set apart by a space in the script ("Sₙ − Sₙ₋₁ (n ≥ 2)") is a condition: keep it apart
  // the root's operand: a word, or a bracket with brackets inside ("√((x2−x1)² + (y2−y1)²)")
  const operand = '([A-Za-z0-9]+|\\((?:[^()]|\\([^()]*\\))*\\))';
  const unwrap = (x: string) => x.replace(/^\((.*)\)$/, '$1');
  const pre = text
    .trim()
    .replace(/([^\s=+\-−·×<>≤≥≠,(}/⇒⇔∫ᵇ]) \(/g, '$1\u0001(')
    // integral bounds: ∫ₐᵇ (ₐ and ᵇ have no TeX of their own below)
    .replace(/∫ₐᵇ\s*/g, '\\int_{a}^{b} ')
    .replace(/∫\s*/g, '\\int ')
    // ln1 is ln of 1; x1, M0, PF1, Ax0 → a digit subscript
    .replace(/\b(ln|log)(\d)/g, '$1 $2')
    .replace(/\b([a-zA-Z]{1,2})(\d)\b/g, (m, a: string, d: string) => (a === 'ln' ? m : `${a}_${d}`))
    // caret powers: a^(m+n), e^(x·ln a) → braces; log_10 → braces
    .replace(/\^\(((?:[^()]|\([^()]*\))*)\)/g, '^{$1}')
    .replace(/_(\d{2,})/g, '_{$1}');
  return plainMathToTex(pre)
    .replace(/\u0001/g, '\\quad ')
    // function names upright, also glued to a one-letter argument ("2sinx·cosx", "arcsin a")
    .replace(/(?<![A-Za-z\\])(arcsin|arccos|arctan|log|ln|sin|cos|tan)(?=[A-Za-z]?(?![A-Za-z]))/g, '\\$1 ')
    // cis, Re, Im upright, also glued to a number ("2cis120°", "Rez")
    .replace(/(?<![A-Za-z\\])cis(?![a-z])/g, '\\operatorname{cis} ')
    .replace(/(?<![A-Za-z\\])(Re|Im)(?=[a-z(]|\s|$)/g, '\\operatorname{$1}')
    // roots: ⁿ√R → n-th root, ∛R → cube root, √x and √(…) → square root
    .replace(new RegExp(`\\^\\{([^}]+)\\}√${operand}`, 'g'), (_, n: string, x: string) => `\\sqrt[${n}]{${unwrap(x)}}`)
    .replace(new RegExp(`∛${operand}`, 'g'), (_, x: string) => `\\sqrt[3]{${unwrap(x)}}`)
    .replace(new RegExp(`√${operand}`, 'g'), (_, x: string) => `\\sqrt{${unwrap(x)}}`)
    .replace(/→/g, '\\;\\to\\; ')
    .replace(/…/g, '\\ldots ')
    // % starts a comment in TeX
    .replace(/%/g, '\\%');
}

/** Hebrew text of a sheet entry, its Latin and number runs made inline math (ב-$n$, $t$, √$x$, 35.3°). */
function prose(text: string): string {
  return text.replace(
    /(?:[⁰¹²³⁴-⁹ⁿ]?√|∛)?[A-Za-z0-9ₙₘₖ₀-₉₊₋⁰¹²³⁴-⁹ⁿᵐᵏ⁺⁻]+(?:\.\d+)?°?(?:[−+·/=][A-Za-z0-9ₙₘₖ₀-₉₊₋⁰¹²³⁴-⁹ⁿᵐᵏ⁺⁻]+)*/g,
    (m) => `$${sheetMath(m)}$`,
  );
}

/**
 * Hebrew words inside a formula ("P(אף פעם)", "P(בדיוק k מתוך n)") as TeX: "לא A" is the complement
 * Ā; other Hebrew is `\text{}`, one span per Hebrew run (so its letters read right to left), with the
 * runs and the math between them in reverse order — the formula around them runs left to right.
 */
function hebrewInMath(arg: string): string {
  const s = arg.trim().replace(/לא ([A-Za-z])(?![A-Za-z])/g, '\\overline{$1}');
  if (!HEBREW.test(s)) return sheetMath(s);
  return s
    .split(/([א-ת][א-ת\s]*[א-ת]|[א-ת])/)
    .map((run) => run.trim())
    .filter(Boolean)
    .reverse()
    .map((run) => (HEBREW.test(run) ? `\\text{${run}}` : sheetMath(run)))
    .join('\\ ');
}

const HOLE = /[\uE000-\uE0FF]/;

/**
 * A formula-sheet bullet split into its label (Hebrew before the first ": ") and the entry. A colon
 * inside the math ("AP:PB", "Ax+By+C=0: d = \u2026") is not a label.
 */
export function sheetEntry(bullet: string): { label: string; formula: string } {
  const colon = bullet.search(/:\s/);
  const head = colon > 0 ? bullet.slice(0, colon) : '';
  const label = HEBREW.test(head) && !/[=<>]/.test(head) ? head : '';
  return { label, formula: label ? bullet.slice(colon + 1).trim() : bullet };
}

/**
 * A run of math words as an island. Punctuation that ends the run (a comma, a semicolon, a colon)
 * stays outside it. A bracket opened or closed in the Hebrew around it ("(גם ב-x − k)",
 * "= 1/t (t זמן …)", "(כל ארגומנט > 0); ln A = …") belongs to the Hebrew: the island is cut at the
 * unmatched bracket, so the bracket mirrors with the sentence, and the math after a closing one is
 * an island again.
 */
function island(run: string): string {
  const opens: number[] = [];
  let close = -1;
  for (let i = 0; i < run.length && close < 0; i += 1) {
    if (run[i] === '(') opens.push(i);
    else if (run[i] === ')') {
      if (opens.length) opens.pop();
      else close = i;
    }
  }
  if (close >= 0 && !(opens.length && opens[0] < close)) {
    const closing = /^\)[,;:.]*/.exec(run.slice(close))![0];
    const after = run.slice(close + closing.length).trim();
    return `${island(run.slice(0, close).trimEnd())}${closing}${after ? ` ${island(after)}` : ''}`;
  }
  if (opens.length) {
    const rest = run.slice(opens[0]);
    const before = run.slice(0, opens[0]).trimEnd();
    return `${before ? `${island(before)} ` : ''}${prose(rest)}`;
  }
  const tail = /[,;:.]*$/.exec(run)?.[0] ?? '';
  const body = run.slice(0, run.length - tail.length);
  return `${body ? `$${sheetMath(body)}$` : ''}${tail}`;
}

/**
 * A formula-sheet entry (after its label) as board text: Hebrew with `$math$` islands, so it flows
 * right to left like every other text on the board, and a prefix (ב-, מ-) stays glued to its math.
 * Runs of math words become one island ("aₙ₊₁ − aₙ = d", "s1 + s2 ="); a lone variable or number
 * inside a Hebrew phrase is an island of its own within the phrase ("(t זמן …)", "ב-k שעות").
 * Hebrew that is part of a formula — an argument "P(אף פעם)", a bracket raised to a power
 * "(חצי מיתר)²", a subscript "f_עליונה" — stays inside its island.
 */
export function sheetFormula(text: string): string {
  // Hebrew inside a formula is set aside as a one-character hole (no Hebrew, no space), so its word
  // counts as math; the holes are filled with TeX at the end
  const holes: string[] = [];
  const hole = (tex: string) => String.fromCharCode(0xe000 + holes.push(tex) - 1);
  const source = text
    .replace(/([A-Za-z])\(([^()]*[א-ת][^()]*)\)/g, (_, f: string, arg: string) => `${f}(${hole(hebrewInMath(arg))})`)
    .replace(/\(([^()]*[א-ת][^()]*)\)(?=[²³ⁿ])/g, (_, arg: string) => `(${hole(hebrewInMath(arg))})`)
    .replace(/_([א-ת]+)/g, (_, w: string) => `_{${hole(`\\text{${w}}`)}}`);
  // split Hebrew prefixes off math ("ב-(1", "מ-A:") so the math joins the formula around it
  const words = source
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((w) => {
      const m = /^([א-ת]{1,3}-)([^א-ת]+)$/.exec(w);
      return m ? [m[1], m[2]] : [w];
    });
  // a clause ends at "; " or ": " — the next clause is its own island, so the clauses of a line read
  // right to left like the sentence around them ("ln x מוגדר רק ל-x > 0; ln1 = 0")
  // (not inside a bracket: "(8% ⇒ 1.08; −20% ⇒ 0.8)" is one island)
  const groups: { math: boolean; words: string[]; closed: boolean }[] = [];
  let depth = 0;
  for (const word of words) {
    // a word without Hebrew is math (1, +, …, (2n−1)), unless it is only punctuation or a bare prefix
    const math = !HEBREW.test(word) && /[^,.;:\-–—'"]/.test(word);
    depth = Math.max(0, depth + (word.match(/\(/g)?.length ?? 0) - (word.match(/\)/g)?.length ?? 0));
    const closed = depth === 0 && /[;:]$/.test(word);
    const last = groups[groups.length - 1];
    if (last && last.math === math && !last.closed) {
      last.words.push(word);
      last.closed = closed;
    } else groups.push({ math, words: [word], closed });
  }
  // a lone math word inside Hebrew ("(t", "15", "k") is part of the sentence: its brackets then mirror
  // with the Hebrew; an equation, a power ("a^x:") or a lone operator stays an island
  groups.forEach((g, i) => {
    // (a function value "Q(t)" is a formula too: its brackets must not mirror)
    const word = g.words[0];
    const formula = /[=<>≤≥≠×·+−/→^_]/.test(word) || HOLE.test(word) || /^[A-Za-z]+\([^()]*\)[,.;:]?$/.test(word);
    const alone = g.math && g.words.length === 1 && !formula;
    if (alone && (groups[i - 1]?.math === false || groups[i + 1]?.math === false)) g.math = false;
  });
  for (let i = groups.length - 1; i > 0; i -= 1) {
    const prev = groups[i - 1];
    if (groups[i].math === prev.math && !(prev.math && prev.closed)) {
      prev.words.push(...groups[i].words);
      prev.closed = groups[i].closed;
      groups.splice(i, 1);
    }
  }
  let out = '';
  groups.forEach(({ math, words: ws }, i) => {
    const prev = groups[i - 1];
    // a prefix word (ב-) is written right against what follows it
    const sep = !prev ? '' : prev.words[prev.words.length - 1].endsWith('-') ? '' : ' ';
    out += sep + (math ? island(ws.join(' ')) : prose(ws.join(' ').replace(/([א-ת]-) /g, '$1')));
  });
  return out.replace(/[\uE000-\uE0FF]/g, (c) => holes[c.charCodeAt(0) - 0xe000]);
}
