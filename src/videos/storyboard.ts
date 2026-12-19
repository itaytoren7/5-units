/**
 * A storyboard pins board actions to the lines of the script. It is the only layer the videos add:
 * the script itself is never edited. Each beat names its line by a short quote from it (so the
 * storyboard survives edits elsewhere in the script), and each action may name a word in that
 * line, so a formula can appear term by term as it is said.
 *
 * Pure TypeScript, imported by the video build (Node), the tests and the player.
 */
import { findSubchapter, type Chapter, type ScriptLine, type Speaker } from './script.ts';
import { SCENE_DEFS } from './scenes/index.ts';

/** Colour roles, the same in every video: givens blue, results yellow, emphasis green, errors red. */
export type Role = 'text' | 'data' | 'result' | 'accent' | 'error' | 'omer' | 'muted';
export const ROLES: readonly Role[] = ['text', 'data', 'result', 'accent', 'error', 'omer', 'muted'];

/**
 * Board actions. `id` names an object on the board so later actions can reach it. Text may hold
 * inline math between dollar signs; `tex` is KaTeX, where `[[...]]` marks a part that stays hidden
 * until a `part` action reveals it (parts are numbered from 1, left to right).
 */
export type Action =
  | { act: 'clear' }
  | { act: 'title'; text: string; sub?: string }
  | { act: 'text'; id: string; text: string; role?: Role }
  | { act: 'tex'; id: string; tex: string; role?: Role; big?: boolean }
  | { act: 'part'; id: string; n: number }
  | { act: 'mark'; id: string; role: Role; n?: number }
  | { act: 'scene'; id: string; scene: string; props?: Record<string, unknown> }
  | { act: 'step'; id: string; step: string; args?: Record<string, unknown> }
  | { act: 'solve'; id: string; tex?: string; text?: string; role?: Role }
  | { act: 'focus'; id: string; line: number }
  | { act: 'mistake'; id: string; tex: string }
  | { act: 'cross'; id: string }
  | { act: 'fix'; id: string; tex: string }
  | { act: 'try'; hint: string }
  | { act: 'sheet' };

export type Timed = Action & {
  /** A word or phrase of the line; the action fires as it is said. Omit for the line's start. */
  word?: string;
  /** Fire as the line ends instead (after the last word). */
  end?: boolean;
};

export interface Beat {
  /** A quote from the line, unique within the video. */
  line: string;
  do: Timed[];
}

export interface Storyboard {
  /** `1a-1`: sub-chapter slug and the video's number in it. */
  id: string;
  subchapter: string;
  title: string;
  /** Section titles from the script, in order; the video speaks every line of them. */
  sections: string[];
  beats: Beat[];
}

/** A line added by the videos (never written into the script): at most one sentence, at a video's start or end. */
export interface Addition {
  video: string;
  where: 'start' | 'end';
  speaker: Speaker;
  text: string;
}

/** Scenes the board knows how to draw, with the steps each accepts (defined per chapter in ./scenes). */
export const SCENES: Record<string, readonly string[]> = Object.fromEntries(Object.entries(SCENE_DEFS).map(([name, def]) => [name, Object.keys(def.steps)]));

export interface ResolvedLine extends ScriptLine {
  /** Section title, or `קישור` for an added line. */
  section: string;
  added: boolean;
}

export interface ResolvedAction {
  lineId: string;
  /** Character offset in the line where the action fires; `-1` = after the line ends. */
  at: number;
  action: Action;
}

export interface ResolvedVideo {
  id: string;
  subchapter: string;
  title: string;
  lines: ResolvedLine[];
  actions: ResolvedAction[];
  /** Section titles with the first line of each, for the chapter marks on the time bar. */
  chapters: { title: string; lineId: string }[];
  /** Bullets of the sub-chapter's formula sheet, when the video shows it. */
  sheet: string[];
}

export class StoryboardError extends Error {}

function stripAction(t: Timed): Action {
  const { word: _word, end: _end, ...action } = t;
  void _word;
  void _end;
  return action as Action;
}

/** The number of `[[...]]` parts in a formula. */
export function partCount(tex: string): number {
  return (tex.match(/\[\[/g) ?? []).length;
}

/** KaTeX source for a formula with parts: each `[[x]]` becomes a classed group the board can hide, reveal and colour. */
export function partsToKatex(tex: string): string {
  let n = 0;
  return tex.replace(/\[\[([\s\S]*?)\]\]/g, (_, inner: string) => `\\htmlClass{vb-part vb-part-${++n}}{${inner}}`);
}

/** KaTeX options for board formulas: `\htmlClass` is the only "trusted" command they may use. */
export const KATEX_OPTIONS = {
  throwOnError: true,
  strict: 'ignore',
  trust: (context: { command: string }) => context.command === '\\htmlClass',
} as const;

/** How long each page of the end-of-video formula sheet stays on the board. */
export const SHEET_PAGE_SECONDS = 9;
const SHEET_PAGE_CHARS = 600;
const SHEET_PAGE_ENTRIES = 10;

/**
 * The formula sheet cut into pages that fit the board: one page when it is short, else pages of
 * about equal text length (in order). 10א's 13 entries become two pages of 6–7.
 */
export function sheetPages(bullets: string[]): string[][] {
  const chars = bullets.reduce((n, b) => n + b.length, 0);
  const count = Math.max(Math.ceil(chars / SHEET_PAGE_CHARS), Math.ceil(bullets.length / SHEET_PAGE_ENTRIES), 1);
  if (count === 1) return [bullets];
  const pages: string[][] = [[]];
  let done = 0;
  for (const b of bullets) {
    // start the next page once this one holds its share of the text
    if (pages.length < count && pages[pages.length - 1].length && done + b.length / 2 > (chars * pages.length) / count) pages.push([]);
    pages[pages.length - 1].push(b);
    done += b.length;
  }
  return pages;
}

/** Splits board text into plain runs and `$...$` math runs. */
export function splitMath(text: string): { math: boolean; value: string }[] {
  return text
    .split(/(\$[^$]+\$)/)
    .filter(Boolean)
    .map((run) => (run.startsWith('$') && run.endsWith('$') && run.length > 2 ? { math: true, value: run.slice(1, -1) } : { math: false, value: run }));
}

/**
 * Checks a storyboard against the script and pins every action to a line and a character offset.
 * Throws `StoryboardError` listing every problem found, so one run shows them all.
 */
export function resolveStoryboard(board: Storyboard, chapters: Chapter[], additions: Addition[] = []): ResolvedVideo {
  const problems: string[] = [];
  const sub = findSubchapter(chapters, board.subchapter);
  if (!sub) throw new StoryboardError(`${board.id}: no sub-chapter ${board.subchapter} in the script`);

  const lines: ResolvedLine[] = [];
  const chapterMarks: ResolvedVideo['chapters'] = [];
  let sheet: string[] = [];
  const mine = additions.filter((a) => a.video === board.id);
  const added = (where: 'start' | 'end') =>
    mine
      .filter((a) => a.where === where)
      .forEach((a, i) => lines.push({ id: `${board.id}.add.${where}${i + 1}`, speaker: a.speaker, text: a.text, section: 'קישור', added: true }));

  added('start');
  for (const title of board.sections) {
    const section = sub.sections.find((s) => s.title === title);
    if (!section) {
      problems.push(`section "${title}" is not in ${sub.id}`);
      continue;
    }
    if (section.bullets.length && !section.lines.length) sheet = section.bullets;
    if (section.lines.length) chapterMarks.push({ title: section.title, lineId: section.lines[0].id });
    for (const line of section.lines) lines.push({ ...line, section: section.title, added: false });
  }
  added('end');

  const actions: ResolvedAction[] = [];
  const defined = new Map<string, Action['act']>();
  const parts = new Map<string, number>();
  let lastLine = -1;
  for (const beat of board.beats) {
    const matches = lines.flatMap((l, i) => (l.text.includes(beat.line) ? [i] : []));
    if (matches.length !== 1) {
      problems.push(`"${beat.line}" matches ${matches.length} lines (needs exactly 1)`);
      continue;
    }
    const index = matches[0];
    if (index < lastLine) problems.push(`"${beat.line}" comes before the previous beat's line`);
    lastLine = index;
    const line = lines[index];
    let cursor = 0;
    for (const timed of beat.do) {
      const action = stripAction(timed);
      let at = 0;
      if (timed.end) at = -1;
      else if (timed.word) {
        const found = line.text.indexOf(timed.word, cursor);
        if (found < 0) problems.push(`"${timed.word}" is not in the line "${beat.line}" (after offset ${cursor})`);
        else {
          // the next word is searched from here, so words are taken in order and two actions on the same word fire together
          at = found;
          cursor = found;
        }
      }
      const where = `${line.id} ${action.act}${'id' in action ? ` ${action.id}` : ''}`;
      // what each action needs from the board so far
      switch (action.act) {
        case 'tex':
        case 'text':
        case 'scene':
        case 'mistake':
          if (defined.has(action.id) && action.act !== 'text') problems.push(`${where}: id already used`);
          defined.set(action.id, action.act);
          if (action.act === 'tex') parts.set(action.id, partCount(action.tex));
          if (action.act === 'scene' && !SCENES[action.scene]) problems.push(`${where}: unknown scene "${action.scene}"`);
          break;
        case 'solve':
          if (!action.tex && !action.text) problems.push(`${where}: a solution line needs tex or text`);
          // a solution sharing an id with a scene or formula would replace it on the board
          if (defined.has(action.id) && defined.get(action.id) !== 'solve') problems.push(`${where}: id already used by a ${defined.get(action.id)}`);
          defined.set(action.id, 'solve');
          break;
        case 'part': {
          const count = parts.get(action.id);
          if (count === undefined) problems.push(`${where}: no formula with this id yet`);
          else if (action.n < 1 || action.n > count) problems.push(`${where}: part ${action.n} of ${count}`);
          break;
        }
        case 'mark':
        case 'focus':
          if (!defined.has(action.id)) problems.push(`${where}: nothing with this id yet`);
          break;
        case 'step': {
          const kind = defined.get(action.id);
          if (kind !== 'scene') problems.push(`${where}: no scene with this id yet`);
          else {
            const scene = board.beats.flatMap((b) => b.do).find((d) => d.act === 'scene' && d.id === action.id) as { scene: string } | undefined;
            if (scene && !SCENES[scene.scene]?.includes(action.step)) problems.push(`${where}: scene ${scene.scene} has no step "${action.step}"`);
          }
          break;
        }
        case 'cross':
        case 'fix':
          if (defined.get(action.id) !== 'mistake') problems.push(`${where}: no mistake with this id yet`);
          break;
        case 'try':
          if (!action.hint) problems.push(`${where}: "try" needs a hint`);
          break;
        case 'clear':
          defined.clear();
          parts.clear();
          break;
        default:
          break;
      }
      if ('role' in action && action.role && !ROLES.includes(action.role)) problems.push(`${where}: unknown role "${action.role}"`);
      actions.push({ lineId: line.id, at, action });
    }
  }
  if (problems.length) throw new StoryboardError(`${board.id}:\n  ${problems.join('\n  ')}`);
  return { id: board.id, subchapter: sub.id, title: board.title, lines, actions, chapters: chapterMarks, sheet };
}
