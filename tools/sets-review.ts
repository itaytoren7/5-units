/**
 * Review aid for a new exercise set (used by the lead before a commit; not part of the site).
 *
 *   node tools/sets-review.ts <id> q      the sections to solve: every self/choice section and 3
 *                                         numeric ones picked at random (stable per set), questions only
 *   node tools/sets-review.ts <id> a      the writer's answers and short solutions for the same sections
 *   node tools/sets-review.ts <id> map    one line per exercise: level, subtopics, sections, diagram kind
 *                                         and every text written on the question diagram
 */
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Exercise, ExerciseSet } from '../src/data/sets/types.ts';

const [id, mode = 'q'] = process.argv.slice(2);
if (!id) {
  console.error('usage: node tools/sets-review.ts <set id> q|a|map');
  process.exit(1);
}
const module = (await import(pathToFileURL(join(import.meta.dirname, '../src/data/sets', `${id}.ts`)).href)) as Record<string, unknown>;
const set = Object.values(module).find((v): v is ExerciseSet => typeof v === 'object' && v !== null && Array.isArray((v as ExerciseSet).exercises));
if (!set) throw new Error(`${id}: no ExerciseSet exported`);

// a small seeded generator, so "q" and "a" pick the same numeric sections
let seed = [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);

const all = set.exercises.flatMap((e) => e.sections.map((s) => ({ e, s })));
const numeric = all.filter(({ s }) => s.check.kind === 'numeric');
const picked = new Set<string>();
while (picked.size < Math.min(3, numeric.length)) {
  const { e, s } = numeric[Math.floor(rand() * numeric.length)];
  picked.add(`${e.id}/${s.label}`);
}
const chosen = all.filter(({ e, s }) => s.check.kind !== 'numeric' || picked.has(`${e.id}/${s.label}`));

/** Every string written on a diagram (labels, texts), to spot an answer shown in the question. */
function diagramTexts(spec: unknown): string[] {
  const out: string[] = [];
  const walk = (v: unknown, key = '') => {
    if (typeof v === 'string' && key !== 'kind' && key !== 'color' && key !== 'fn' && key !== 'style') out.push(v);
    else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k);
  };
  walk(spec);
  return out;
}

const intro = (e: Exercise) => `\n## ${e.id} (level ${e.level})\n${e.intro}`;
let last = '';
if (mode === 'map') {
  for (const e of set.exercises)
    console.log(`${e.id} L${e.level} [${e.subtopicIds.join(',')}] ${e.sections.map((s) => `${s.label}:${s.check.kind}`).join(' ')} | ${e.diagram.kind}: ${diagramTexts(e.diagram).join(' · ')}`);
} else {
  for (const { e, s } of chosen) {
    if (e.id !== last) console.log(mode === 'q' ? intro(e) : `\n## ${e.id}`);
    last = e.id;
    if (mode === 'q') {
      console.log(`[${s.label}] (${s.check.kind}) ${s.prompt}`);
      if (s.check.kind === 'choice') s.check.options.forEach((o, i) => console.log(`   ${i}) ${o}`));
    } else {
      const c = s.check;
      const answer = c.kind === 'numeric' ? `answer ${c.answer} (verify ${c.verify})` : c.kind === 'choice' ? `correct ${c.correct}` : 'self';
      console.log(`[${s.label}] ${answer}\n   short: ${s.short}`);
    }
  }
}
