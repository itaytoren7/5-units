/**
 * Reads the podcast script (tools/podcast/podcast-script-5-units.md), the single source of truth
 * for every word Yael and Omer say, into chapters → sub-chapters → sections → lines.
 *
 * Pure functions, no imports: the video build runs this file directly with Node, and the tests and
 * the site import it through Vite.
 */

export type Speaker = 'יעל' | 'עומר';

export interface ScriptLine {
  /** Stable within a sub-chapter: `1a.3.2` = sub-chapter 1a, section 3, line 2 (both from 1). */
  id: string;
  speaker: Speaker;
  /** The line as written in the script, Markdown removed. */
  text: string;
}

export interface Section {
  /** 1-based position in the sub-chapter. */
  index: number;
  title: string;
  lines: ScriptLine[];
  /** The bullets of a "דף נוסחאות" section (not spoken). */
  bullets: string[];
}

export interface Subchapter {
  /** As printed in the script: `1א`. */
  id: string;
  /** Latin form for files and URLs: `1a`. */
  slug: string;
  title: string;
  /** The "מטרה:" line under the heading, if any. */
  goal: string;
  sections: Section[];
}

export interface Chapter {
  number: number;
  title: string;
  subchapters: Subchapter[];
}

const HEBREW_LETTERS = 'אבגדהוזחטי';
const LATIN_LETTERS = 'abcdefghij';

export function slugOf(id: string): string {
  const m = /^(\d+)(.)$/.exec(id);
  if (!m) return id;
  const i = HEBREW_LETTERS.indexOf(m[2]);
  return i < 0 ? id : `${m[1]}${LATIN_LETTERS[i]}`;
}

/** Removes Markdown marks the way the podcast generator does, so both read the same words. */
export function cleanText(text: string): string {
  return text
    .replace(/\\([\\`*_{}[\]()#+\-.!|>~])/g, '$1')
    .replace(/\*\*|__/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseScript(markdown: string): Chapter[] {
  const chapters: Chapter[] = [];
  let chapter: Chapter | null = null;
  let sub: Subchapter | null = null;
  let section: Section | null = null;

  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trimEnd();
    let m: RegExpExecArray | null;
    if ((m = /^##\s+פרק\s+(\d+):\s*(.+)$/.exec(line))) {
      chapter = { number: Number(m[1]), title: cleanText(m[2]), subchapters: [] };
      chapters.push(chapter);
      sub = null;
      section = null;
    } else if (/^##\s/.test(line)) {
      // a top-level section that is not a chapter (the NotebookLM instructions)
      chapter = null;
      sub = null;
      section = null;
    } else if ((m = /^###\s+תת-פרק\s+(\d+\S)\s*:\s*(.+)$/.exec(line)) && chapter) {
      sub = { id: m[1], slug: slugOf(m[1]), title: cleanText(m[2]), goal: '', sections: [] };
      chapter.subchapters.push(sub);
      section = null;
    } else if ((m = /^####\s+(.+)$/.exec(line)) && sub) {
      section = { index: sub.sections.length + 1, title: cleanText(m[1]), lines: [], bullets: [] };
      sub.sections.push(section);
    } else if ((m = /^\*\*(יעל|עומר):\*\*\s*(.+)$/.exec(line)) && sub && section) {
      section.lines.push({
        id: `${sub.slug}.${section.index}.${section.lines.length + 1}`,
        speaker: m[1] as Speaker,
        text: cleanText(m[2]),
      });
    } else if ((m = /^-\s+(.+)$/.exec(line)) && section) {
      section.bullets.push(cleanText(m[1]));
    } else if ((m = /^מטרה:\s*(.+)$/.exec(line)) && sub && !section) {
      sub.goal = cleanText(m[1]);
    }
  }
  return chapters;
}

export function findSubchapter(chapters: Chapter[], idOrSlug: string): Subchapter | null {
  for (const chapter of chapters) {
    for (const sub of chapter.subchapters) {
      if (sub.id === idOrSlug || sub.slug === idOrSlug) return sub;
    }
  }
  return null;
}
