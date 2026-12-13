/**
 * Prints the storyboards of a sub-chapter as a readable Markdown table: every line of the script,
 * who says it, and what happens on the board while it is said.
 *
 *   node tools/video/storyboard-table.ts 1a > content/storyboards/1a.md
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { findSubchapter, parseScript } from '../../src/videos/script.ts';
import { SCENE_DEFS } from '../../src/videos/scenes/index.ts';
import { resolveStoryboard, type Action, type Addition, type Storyboard } from '../../src/videos/storyboard.ts';

const ROOT = join(import.meta.dirname, '..', '..');
const slug = process.argv[2] ?? '1a';
const script = parseScript(readFileSync(join(ROOT, 'tools/podcast/podcast-script-5-units.md'), 'utf8'));
const sub = findSubchapter(script, slug);
if (!sub) throw new Error(`no sub-chapter ${slug}`);
const additions = (JSON.parse(readFileSync(join(ROOT, 'content/video-additions.json'), 'utf8')) as { lines: Addition[] }).lines;
const dir = join(ROOT, 'content/storyboards');
const boards = readdirSync(dir)
  .filter((f) => f.startsWith(`${sub.slug}-`) && f.endsWith('.json'))
  .sort()
  .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as Storyboard);

const ROLE: Record<string, string> = { data: 'כחול', result: 'צהוב', accent: 'ירוק', error: 'אדום', omer: 'כתום', muted: 'אפור', text: 'לבן' };
const math = (tex: string) => `\`${tex.replace(/\[\[|\]\]/g, '')}\``;
const color = (role?: string) => (role && ROLE[role] ? ` (${ROLE[role]})` : '');
const textOf = (text: string) => text.replace(/\$([^$]+)\$/g, (_, t: string) => math(t));

/** The scene each id names in the video being printed (a step only knows its scene's id). */
const sceneOf = new Map<string, string>();

function describe(a: Action): string {
  if (a.act === 'scene') sceneOf.set(a.id, a.scene);
  switch (a.act) {
    case 'clear': return 'מנקים את הלוח';
    case 'title': return `כותרת: **${a.text}**${a.sub ? ` (${a.sub})` : ''}`;
    case 'text': return `טקסט${color(a.role)}: ${textOf(a.text)}`;
    case 'tex': return `נוסחה${color(a.role)}: ${math(a.tex)}${a.tex.includes('[[') ? ', האיברים מוסתרים' : ''}`;
    case 'part': return `חושפים איבר ${a.n} בנוסחה`;
    case 'mark': return `מדגישים${a.n ? ` את איבר ${a.n}` : ''}${color(a.role)}`;
    case 'scene': return `הדמיה: ${SCENE_DEFS[a.scene]?.describe(a.props ?? {}) ?? a.scene}`;
    case 'step': return SCENE_DEFS[sceneOf.get(a.id) ?? '']?.steps[a.step]?.(a.args ?? {}) ?? `${a.step} ${JSON.stringify(a.args ?? {})}`;
    case 'solve': return `שורת פתרון${color(a.role)}: ${a.tex ? math(a.tex) : textOf(a.text ?? '')}`;
    case 'focus': return `מדגישים את שורה ${a.line} בפתרון`;
    case 'mistake': return `עומר כותב (כתום), מביט בלוח: ${math(a.tex)}`;
    case 'cross': return 'X אדום על הטעות';
    case 'fix': return `יעל מביטה בעומר ואז בלוח, וכותבת תיקון (צהוב) ליד הטעות: ${math(a.tex)}`;
    case 'try': return `**עצור ונסה**, רמז: ${textOf(a.hint)}`;
    case 'sheet': return 'דף הנוסחאות של התת-פרק';
  }
}

const out: string[] = [`# סטוריבורד ${sub.id}: ${sub.title}`, '', 'נוצר אוטומטית מ-content/storyboards. בעמודה של הלוח, "ב..." = הרגע שבו נאמרת המילה.', ''];
for (const board of boards) {
  const video = resolveStoryboard(board, script, additions);
  out.push(`## סרטון ${board.id}: ${board.title}`, '', `סעיפים: ${board.sections.join(' · ')}`, '');
  out.push('| # | דובר | שורה | על הלוח |', '| --- | --- | --- | --- |');
  let section = '';
  video.lines.forEach((line, i) => {
    if (line.section !== section) {
      section = line.section;
      out.push(`| | | **${section}** | |`);
    }
    const acts = video.actions
      .filter((a) => a.lineId === line.id)
      .map((a) => {
        const when = a.at === -1 ? 'בסוף השורה' : a.at === 0 ? '' : `ב"${line.text.slice(a.at, a.at + 14).split(/[,.?!:]/)[0].trim()}"`;
        return `${when ? `${when}: ` : ''}${describe(a.action)}`;
      });
    const text = line.added ? `_${line.text}_ (תוספת קישור)` : line.text;
    out.push(`| ${i + 1} | ${line.speaker} | ${text.replace(/\|/g, '\\|')} | ${acts.join('<br>').replace(/\|/g, '\\|')} |`);
  });
  if (video.sheet.length) out.push(`| | | **דף נוסחאות** (לא מוקרא, מוצג בסוף) | ${video.sheet.join('<br>')} |`);
  out.push('');
}
process.stdout.write(out.join('\n'));
