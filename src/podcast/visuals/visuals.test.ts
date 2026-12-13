import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { sanitizeCaptions, type Cue } from '../captions';
import { hasVisuals, loadVisuals, visualSlugs } from './index';
import { buildTimeline, locate, normalizeCueText } from './timeline';
import type { Scene } from './types';

const cue = (start: number, text: string): Cue => ({ start, text, speaker: '', turn: 0 });
const scene = (at: string, steps?: string[]): Scene => ({ at, title: at, steps, render: () => null });

describe('timeline', () => {
  const cues = [cue(0, 'שלום.'), cue(2, 'בדיוק.'), cue(4, 'סדרה "הנדסית".'), cue(6, 'בדיוק.'), cue(8, 'סוף.')];

  it('pins scenes and steps to sentences, searching forward only', () => {
    const timeline = buildTimeline([scene('בדיוק.', ['הנדסית']), scene('בדיוק.')], cues, 10);
    expect(timeline.missing).toEqual([]);
    expect(timeline.scenes.map((s) => [s.start, s.end, s.steps])).toEqual([
      [2, 6, [2, 4]],
      [6, 10, [6]],
    ]);
  });

  it('ignores quotes when matching and reports what it cannot find', () => {
    expect(normalizeCueText('סעיף ב\': "x"')).toBe('סעיף ב: x');
    const timeline = buildTimeline([scene('אין כזה'), scene('סוף.')], cues, 10);
    expect(timeline.missing).toEqual(['אין כזה']);
    expect(timeline.scenes).toHaveLength(1);
  });

  it('locates the scene and step for a moment in the audio', () => {
    const timeline = buildTimeline([scene('בדיוק.', ['הנדסית']), scene('סוף.')], cues, 10);
    expect(locate(timeline, 1).scene).toBe(-1);
    expect(locate(timeline, 3)).toMatchObject({ scene: 0, step: 0, stepLength: 2 });
    expect(locate(timeline, 5)).toMatchObject({ scene: 0, step: 1, stepLength: 4 });
    expect(locate(timeline, 9)).toMatchObject({ scene: 1, step: 0 });
  });
});

describe('episode boards', () => {
  // VISUAL_SLUGS=ep-2a,ep-2b limits the per-episode checks (useful while several episodes are in progress).
  const only = process.env.VISUAL_SLUGS?.split(',').map((slug) => slug.trim()).filter(Boolean);
  const slugs = visualSlugs().filter((slug) => !only || only.includes(slug));

  it('has at least the pilot episode', () => {
    expect(visualSlugs()).toContain('ep-1b');
    expect(hasVisuals('ep-1b')).toBe(true);
    expect(hasVisuals('ep-99z')).toBe(false);
  });

  for (const slug of slugs) {
    describe(slug, () => {
      const captions = sanitizeCaptions(JSON.parse(readFileSync(resolve(__dirname, `../../../public/podcast/episodes/${slug}.captions.json`), 'utf8')));

      it('every scene and step lands on a caption sentence, in order', async () => {
        const visuals = await loadVisuals(slug);
        expect(visuals, `${slug}: module failed to load`).toBeTruthy();
        expect(captions, `${slug}: captions missing`).toBeTruthy();
        const timeline = buildTimeline(visuals!.scenes, captions!.cues, captions!.duration);
        expect(timeline.missing, `${slug}: anchors with no matching sentence`).toEqual([]);
        expect(timeline.scenes).toHaveLength(visuals!.scenes.length);
        for (const timed of timeline.scenes) {
          expect(timed.steps).toHaveLength((timed.scene.steps?.length ?? 0) + 1);
          expect(timed.end, `${slug}: "${timed.scene.title}" has no length`).toBeGreaterThan(timed.start);
        }
      });

      it('every scene draws at every step without errors, and every formula renders', async () => {
        const visuals = await loadVisuals(slug);
        for (const s of visuals!.scenes) {
          const stepCount = (s.steps?.length ?? 0) + 1;
          for (let step = 0; step < stepCount; step += 1) {
            for (const stepTime of [0, 0.7, 30]) {
              for (const reduced of [false, true]) {
                const html = renderToStaticMarkup(s.render({ step, stepTime, stepLength: 5, time: stepTime, reduced }));
                expect(html, `${slug} · "${s.title}" step ${step}: KaTeX error`).not.toContain('katex-error');
                expect(html, `${slug} · "${s.title}" step ${step}: NaN in drawing`).not.toContain('NaN');
              }
            }
          }
        }
      });
    });
  }
});
