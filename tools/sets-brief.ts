/**
 * The brief for a set writer: the catalog entry, the topic's in-scope subtopics and its מיקוד note,
 * the other entries of the same topic (so sets don't overlap), and an example set to follow.
 *
 *   node tools/sets-brief.ts <set id>
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const id = process.argv[2];
if (!id) {
  console.error('usage: node tools/sets-brief.ts <set id>');
  process.exit(1);
}

interface Entry {
  id: string;
  questionnaire: string;
  topicId: string;
  title: string;
  summary: string;
}
const catalog = readFileSync(join(ROOT, 'src/data/sets/catalog.ts'), 'utf8');
const entries: Entry[] = [];
for (const m of catalog.matchAll(/planned\('([^']+)', '(\d+)', '([^']+)', '([^']*)', '([^']*)'\)/g)) entries.push({ id: m[1], questionnaire: m[2], topicId: m[3], title: m[4], summary: m[5] });
for (const m of catalog.matchAll(/\{ id: '([^']+)', title: '([^']*)', questionnaire: '(\d+)', topicId: '([^']+)', summary: '([^']*)'/g)) entries.push({ id: m[1], title: m[2], questionnaire: m[3], topicId: m[4], summary: m[5] });
const order = (e: Entry) => catalog.indexOf(`'${e.id}'`);
entries.sort((a, b) => order(a) - order(b));
const entry = entries.find((e) => e.id === id);
if (!entry) throw new Error(`no catalog entry ${id}`);
const written = (e: Entry) => existsSync(join(ROOT, 'src/data/sets', `${e.id}.ts`));

// the topic in the syllabus of the entry's questionnaire: its note and its subtopics with status in
const syllabus = readFileSync(join(ROOT, 'src/data/syllabus', `${entry.questionnaire}.ts`), 'utf8').split('\n');
const start = syllabus.findIndex((l) => l.includes(`{ id: '${entry.topicId}',`) && l.includes('subtopics'));
const note = /note: '((?:[^'\\]|\\.)*)'/.exec(syllabus[start])?.[1].replace(/\\\\/g, '\\') ?? '';
const subtopics: { id: string; title: string; status: string }[] = [];
for (const line of syllabus.slice(start + 1)) {
  const m = /\{ id: '([^']+)', title: '((?:[^'\\]|\\.)*)'.*status: '([^']+)'/.exec(line);
  if (!m) break;
  subtopics.push({ id: m[1], title: m[2].replace(/\\\\/g, '\\'), status: m[3] });
}

const siblings = entries.filter((e) => e.topicId === entry.topicId && e.questionnaire === entry.questionnaire && e.id !== id);
// example: the nearest written set of the same topic, else of the same questionnaire
const near = (list: Entry[]) => list.filter(written).sort((a, b) => Math.abs(order(a) - order(entry)) - Math.abs(order(b) - order(entry)))[0];
const example = near(siblings) ?? near(entries.filter((e) => e.questionnaire === entry.questionnaire && e.id !== id));

console.log(`Set: ${entry.id} → src/data/sets/${entry.id}.ts
Title: ${entry.title}
Questionnaire: ${entry.questionnaire}   topicId: ${entry.topicId}
Summary: ${entry.summary}

In-scope subtopics of ${entry.topicId} (status in; use only these ids):
${subtopics.filter((s) => s.status === 'in').map((s) => `- ${s.id}: ${s.title}`).join('\n')}
${subtopics.some((s) => s.status !== 'in') ? `\nOut of the exam (never write on these):\n${subtopics.filter((s) => s.status !== 'in').map((s) => `- ${s.id}: ${s.title}`).join('\n')}\n` : ''}
Topic note (מיקוד): ${note || '(none)'}

Other sets of this topic (stay inside your own summary; don't repeat theirs):
${siblings.map((s) => `- ${s.id}${written(s) ? ' (written)' : ''}: ${s.title}: ${s.summary}`).join('\n')}

Example set to follow for style, level and diagrams: src/data/sets/${example?.id}.ts`);
