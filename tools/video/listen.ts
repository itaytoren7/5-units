/**
 * An automatic first listen for pronunciation: each synthesized line goes to a Gemini model with
 * the text it should say, and the model reports the words it heard said wrong (a Latin letter read
 * in English, "a-n" read as "a minus n", a number misread, a word skipped). The report guides the
 * pronunciation dictionary; a human listen still has the last word.
 *
 *   npm run listen:video 1a            report for every line of 1א (only lines already synthesized)
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tokenize } from '../../src/videos/align.ts';
import { parseScript } from '../../src/videos/script.ts';
import { resolveStoryboard, type Addition, type Storyboard } from '../../src/videos/storyboard.ts';
import { cachedTts, geminiTts, spokenWords, type Pronunciation } from './tts.ts';

const ROOT = join(import.meta.dirname, '..', '..');
const MODEL = 'gemini-3.8-flash';
const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const target = process.argv[2] ?? '1a';
const key = process.env.GEMINI_API_KEY;
if (!key) {
  console.error('Set GEMINI_API_KEY.');
  process.exit(1);
}

const json = <T>(path: string) => JSON.parse(readFileSync(path, 'utf8')) as T;
const script = parseScript(readFileSync(join(ROOT, 'tools/podcast/podcast-script-5-units.md'), 'utf8'));
const additions = json<{ lines: Addition[] }>(join(ROOT, 'content/video-additions.json')).lines;
const dictionary = json<{ entries: Pronunciation[] }>(join(ROOT, 'content/pronunciation.json')).entries;
const dir = join(ROOT, 'content/storyboards');
const slug = target.split('-')[0];
const boards = readdirSync(dir)
  .filter((f) => f.endsWith('.json') && (target.includes('-') ? f === `${target}.json` : f.startsWith(`${slug}-`)))
  .sort()
  .map((f) => json<Storyboard>(join(dir, f)));
const cache = cachedTts(geminiTts(''), join(ROOT, 'tools/video/.cache'));

const PROMPT = `You are checking Hebrew text-to-speech for a high-school math video. The audio should say this line (in Hebrew, with math terms):

"""LINE"""

Listen carefully. Report only real problems a Hebrew-speaking student would notice:
- a math term read wrongly: Latin letters read in English when a Hebrew teacher would say them differently, "a-n" or "S-n" read as "a minus n" instead of "a n" (a with subscript n), "3n" read oddly, a fraction or decimal misread
- a number read wrong (wrong value or wrong gender/form that sounds clearly wrong)
- a Hebrew word mispronounced, skipped, repeated or added
Do not report differences in punctuation, small pauses, or style.

Answer as JSON: {"heard": "<what was said, written in Hebrew letters as pronounced, including how each Latin letter and symbol sounded>", "problems": [{"word": "<word from the line>", "heard": "<how it sounded>", "fix": "<how it should be said, in Hebrew letters>"}]}`;

interface Report {
  line: string;
  speaker: string;
  text: string;
  heard: string;
  problems: { word: string; heard: string; fix: string }[];
}

const reports: Report[] = [];
for (const board of boards) {
  const video = resolveStoryboard(board, script, additions);
  for (const line of video.lines) {
    const spoken = spokenWords(tokenize(line.text).map((w) => w.text), dictionary).join(' ');
    const path = cache.pathFor(spoken, line.speaker);
    if (!existsSync(path)) continue;
    const body = {
      contents: [{ role: 'user', parts: [{ text: PROMPT.replace('LINE', line.text) }, { inlineData: { mimeType: 'audio/wav', data: readFileSync(path).toString('base64') } }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0 },
    };
    // a dropped connection is tried again (a few times, a little later each time)
    let response: Response | undefined;
    for (let attempt = 1; !response; attempt += 1) {
      try {
        response = await fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) });
      } catch (error) {
        if (attempt >= 5) throw error;
        console.error(`${line.id}: ${(error as Error).message}; retrying in ${5 * attempt}s`);
        await new Promise((r) => setTimeout(r, 5000 * attempt));
      }
    }
    if (!response.ok) {
      console.error(`${line.id}: HTTP ${response.status} ${(await response.text()).slice(0, 200)}`);
      continue;
    }
    const payload = (await response.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    const text = payload.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '{}';
    let parsed: { heard?: string; problems?: Report['problems'] } = {};
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { heard: text, problems: [] };
    }
    const report = { line: line.id, speaker: line.speaker, text: line.text, heard: parsed.heard ?? '', problems: parsed.problems ?? [] };
    reports.push(report);
    console.log(`${line.id}: ${report.problems.length ? report.problems.map((p) => `${p.word} → heard "${p.heard}", say "${p.fix}"`).join(' | ') : 'ok'}`);
  }
}
const out = join(ROOT, 'tools/video/.cache', `listen-${target}.json`);
writeFileSync(out, JSON.stringify(reports, null, 1));
console.log(`\n${reports.filter((r) => r.problems.length).length} of ${reports.length} lines with problems. Full report: ${out}`);
