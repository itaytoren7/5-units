/**
 * What the board shows at a moment: the timeline's events up to that moment, folded into a list
 * of objects. A pure function of (events, time), so seeking anywhere gives the right board, and
 * the renderer only has to draw it.
 *
 * Every object remembers when it (and each change to it) happened, so the renderer can start its
 * entrance animation at the right point even when the viewer lands in the middle of it.
 */
import type { Role } from '../storyboard.ts';
import type { TimelineEvent } from '../timeline.ts';

export interface Stamp {
  /** When it happened, seconds on the video clock. */
  t: number;
}

export interface TitleItem extends Stamp {
  kind: 'title';
  key: string;
  text: string;
  sub?: string;
}
export interface TextItem extends Stamp {
  kind: 'text';
  key: string;
  id: string;
  text: string;
  role: Role;
  marks: Mark[];
}
export interface Mark extends Stamp {
  /** The part marked; the whole object when absent. */
  n?: number;
  role: Role;
}
export interface TexItem extends Stamp {
  kind: 'tex';
  key: string;
  id: string;
  tex: string;
  role: Role;
  big: boolean;
  /** Parts revealed so far (parts not listed stay hidden). */
  parts: (Stamp & { n: number })[];
  marks: Mark[];
}
export interface SolveLine extends Stamp {
  tex?: string;
  text?: string;
  role: Role;
}
export interface SolveItem extends Stamp {
  kind: 'solve';
  key: string;
  id: string;
  lines: SolveLine[];
  /** The highlighted line: the newest one unless a `focus` action picked another; -1 for none. */
  focus: number;
}
export interface MistakeItem extends Stamp {
  kind: 'mistake';
  key: string;
  id: string;
  tex: string;
  cross?: Stamp;
  fix?: Stamp & { tex: string };
}
export interface SceneStep extends Stamp {
  step: string;
  args: Record<string, unknown>;
}
export interface SceneItem extends Stamp {
  kind: 'scene';
  key: string;
  id: string;
  scene: string;
  props: Record<string, unknown>;
  steps: SceneStep[];
}
export interface SheetItem extends Stamp {
  kind: 'sheet';
  key: string;
}

export type Item = TitleItem | TextItem | TexItem | SolveItem | MistakeItem | SceneItem | SheetItem;

export interface BoardState {
  /** Counts the clears so far; a new page of the board gets a new number. */
  page: number;
  /** When this page began, and the index of its first event. */
  since: number;
  start: number;
  items: Item[];
  /** How the whole page will be laid out, decided from everything that will appear on it (so nothing jumps). */
  layout: 'cover' | 'notes' | 'scene' | 'sheet';
}

/** Index of the first event after `time` (events are sorted by time). */
export function eventsUntil(events: readonly TimelineEvent[], time: number): number {
  let lo = 0;
  let hi = events.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (events[mid].t <= time) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** The page layout from all the events of a page (from a clear to the next one). */
export function layoutOf(events: readonly TimelineEvent[]): BoardState['layout'] {
  if (events.some((e) => e.act === 'sheet')) return 'sheet';
  if (events.some((e) => e.act === 'scene')) return 'scene';
  const shown = events.filter((e) => e.act !== 'try' && e.act !== 'clear');
  if (shown.some((e) => e.act === 'title') && shown.every((e) => e.act === 'title' || e.act === 'text')) return 'cover';
  return 'notes';
}

/** The board after the first `count` events. */
export function boardAfter(events: readonly TimelineEvent[], count: number): BoardState {
  let page = 0;
  let start = 0;
  for (let i = 0; i < count; i += 1) {
    if (events[i].act === 'clear') {
      page += 1;
      start = i + 1;
    }
  }
  let end = start;
  while (end < events.length && events[end].act !== 'clear') end += 1;

  const items: Item[] = [];
  const byId = new Map<string, Item>();
  const key = (id: string) => `${page}:${id}`;
  const find = <K extends Item['kind']>(id: string, kind: K) => {
    const item = byId.get(id);
    return item && item.kind === kind ? (item as Extract<Item, { kind: K }>) : undefined;
  };
  const put = (id: string, item: Item) => {
    const old = byId.get(id);
    if (old) items.splice(items.indexOf(old), 1, item);
    else items.push(item);
    byId.set(id, item);
  };

  for (let i = start; i < count; i += 1) {
    const e = events[i];
    const t = e.t;
    switch (e.act) {
      case 'title':
        // a new title replaces the one on the board, in its place
        put('#title', { kind: 'title', key: key(`#title@${t}`), t, text: e.text, sub: e.sub });
        break;
      case 'text':
        put(e.id, { kind: 'text', key: key(e.id), t, id: e.id, text: e.text, role: e.role ?? 'text', marks: [] });
        break;
      case 'tex':
        put(e.id, { kind: 'tex', key: key(e.id), t, id: e.id, tex: e.tex, role: e.role ?? 'text', big: !!e.big, parts: [], marks: [] });
        break;
      case 'part': {
        const item = find(e.id, 'tex');
        if (item) put(e.id, { ...item, parts: [...item.parts, { n: e.n, t }] });
        break;
      }
      case 'mark': {
        const item = byId.get(e.id);
        if (item && (item.kind === 'tex' || item.kind === 'text')) put(e.id, { ...item, marks: [...item.marks, { n: e.n, role: e.role, t }] });
        break;
      }
      case 'scene':
        put(e.id, { kind: 'scene', key: key(`${e.id}@${t}`), t, id: e.id, scene: e.scene, props: e.props ?? {}, steps: [] });
        break;
      case 'step': {
        const item = find(e.id, 'scene');
        if (item) put(e.id, { ...item, steps: [...item.steps, { step: e.step, args: e.args ?? {}, t }] });
        break;
      }
      case 'solve': {
        const line: SolveLine = { t, tex: e.tex, text: e.text, role: e.role ?? 'text' };
        const item = find(e.id, 'solve');
        if (item && items[items.length - 1] === item) put(e.id, { ...item, lines: [...item.lines, line], focus: item.lines.length });
        else if (item) {
          // something was written below the solution since (a mistake, a note): the solution goes on below it
          items.splice(items.indexOf(item), 1, { ...item, focus: -1 });
          const rest: SolveItem = { kind: 'solve', key: key(`${e.id}@${t}`), t, id: e.id, lines: [line], focus: 0 };
          items.push(rest);
          byId.set(e.id, rest);
        } else put(e.id, { kind: 'solve', key: key(e.id), t, id: e.id, lines: [line], focus: 0 });
        break;
      }
      case 'focus': {
        const item = find(e.id, 'solve');
        if (item) put(e.id, { ...item, focus: Math.max(0, Math.min(item.lines.length - 1, e.line - 1)) });
        break;
      }
      case 'mistake':
        put(e.id, { kind: 'mistake', key: key(e.id), t, id: e.id, tex: e.tex });
        break;
      case 'cross': {
        const item = find(e.id, 'mistake');
        if (item) put(e.id, { ...item, cross: { t } });
        break;
      }
      case 'fix': {
        const item = find(e.id, 'mistake');
        if (item) put(e.id, { ...item, fix: { t, tex: e.tex } });
        break;
      }
      case 'sheet':
        put('#sheet', { kind: 'sheet', key: key('#sheet'), t });
        break;
      case 'try':
      case 'clear':
        break;
    }
  }
  return { page, since: start > 0 ? events[start - 1].t : 0, start, items, layout: layoutOf(events.slice(start, end)) };
}

/** The board at a moment. */
export function boardAt(events: readonly TimelineEvent[], time: number): BoardState {
  return boardAfter(events, eventsUntil(events, time));
}

/** The "stop and try" moments, for the player. */
export function tries(events: readonly TimelineEvent[]): { t: number; hint: string }[] {
  return events.flatMap((e) => (e.act === 'try' ? [{ t: e.t, hint: e.hint }] : []));
}
