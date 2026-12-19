import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { CaptionsFile } from '../captions';
import { buildTimeline, Director, lineAt } from './director';
import { Host } from './Host';
import { mouthPaths, REST } from './mouth';
import { Performer } from './performer';
import { approach, mouthAttributes, poseAttributes, restPose } from './rig';
import { DeskFront, Studio } from './Studio';

describe('hosts', () => {
  it('draws the studio and both hosts without broken numbers', () => {
    const html = renderToStaticMarkup(
      createElement(
        'svg',
        null,
        createElement(Studio, { id: 't', onAir: true }),
        createElement(Host, { who: 'omer', id: 'to' }),
        createElement(Host, { who: 'yael', id: 'ty' }),
        createElement(DeskFront, { id: 't', onAir: true, speaker: 'yael' }),
      ),
    );
    expect(html).not.toContain('NaN');
    expect(html).not.toContain('Infinity');
    expect(html).not.toContain('undefined');
    for (const part of ['head', 'neck', 'jaw', 'mouth', 'lipLower', 'lidL', 'lidR', 'irisL', 'irisR', 'browL', 'browR', 'hairFront', 'torso', 'armL', 'armR', 'onAir']) {
      expect(html, part).toContain(`data-part="${part}"`);
    }
    // Yael's hair falls behind her, Omer's beard sits on his jaw, and the rig can read where the lids start
    expect(html).toContain('data-part="hairBack"');
    expect(html).toContain('data-part="beard"');
    expect(html).toMatch(/data-part="lidL" data-top="-\d+\.\d\d"/);
  });

  it('closes the mouth at rest and opens it with the jaw', () => {
    const rest = mouthPaths(REST);
    const open = mouthPaths({ ...REST, open: 1 });
    expect(rest.jawDrop).toBe(0);
    expect(open.jawDrop).toBeGreaterThan(4);
    for (const p of [rest, open]) {
      for (const d of [p.upper, p.lower, p.cavity, p.teethUpper, p.tongue, p.lipLine]) expect(d).not.toContain('NaN');
    }
    // rounded lips are narrower than spread lips
    expect(mouthPaths({ ...REST, round: 1 }).upper).not.toBe(mouthPaths({ ...REST, wide: 1 }).upper);
  });

  it('stretches the jaw from the ear line and eases toward a target at any frame rate', () => {
    const attrs = mouthAttributes({ ...REST, open: 1 });
    expect(attrs.jaw.transform).toMatch(/^translate\(0 -55\) scale\(1 1\.1\d\) translate\(0 55\)$/);
    expect(mouthAttributes(REST).jaw.transform).toContain('scale(1 1.00)');
    expect(attrs.lipLower.d).not.toBe(mouthAttributes(REST).lipLower.d);
    // two 8ms steps land where one 16ms step does
    const two = approach(approach(0, 1, 0.008, 0.03), 1, 0.008, 0.03);
    expect(two).toBeCloseTo(approach(0, 1, 0.016, 0.03), 6);
    expect(approach(0, 1, 1, 0.03)).toBeCloseTo(1, 6);
    // a shut lid scales to 1, an open one to (almost) nothing
    const pose = restPose();
    pose.lids.l = 1;
    const t = poseAttributes(pose, { l: -60, r: -60 });
    expect(t.lidL).toBe('translate(0 -60.00) scale(1 1.00) translate(0 60.00)');
    expect(t.lidR).toBe('translate(0 -60.00) scale(1 0.00) translate(0 60.00)');
  });
});

const captions: CaptionsFile = {
  version: 1,
  duration: 12,
  cues: [
    { start: 0.5, speaker: 'יעל', turn: 0, text: 'מתחילים עם סדרה חשבונית.' },
    { start: 3, speaker: 'יעל', turn: 0, text: 'מה ההפרש כאן?' },
    { start: 6, speaker: 'עומר', turn: 1, text: 'בדיוק, ההפרש הוא שלוש.' },
    { start: 9, speaker: 'עומר', turn: 1, text: 'לא נכון, רגע.' },
  ],
  voice: { fps: 25, levels: '9'.repeat(300) },
};

describe('director', () => {
  it('reads the questions, the agreement and the turns out of the captions', () => {
    const timeline = buildTimeline(captions);
    expect(timeline.lines.map((l) => l.speaker)).toEqual(['yael', 'yael', 'omer', 'omer']);
    expect(timeline.lines.map((l) => l.question)).toEqual([false, true, false, false]);
    expect(timeline.lines.map((l) => l.reaction)).toEqual([null, null, 'agree', 'disagree']);
    expect(timeline.lines.map((l) => l.opensTurn)).toEqual([true, false, true, false]);
    expect(timeline.lines[1].end).toBe(6);
    expect(timeline.lines[3].end).toBe(12);
    expect(lineAt(timeline, 0)).toBe(-1);
    expect(lineAt(timeline, 4)).toBe(1);
    expect(buildTimeline(null).lines).toEqual([]);
  });

  it('announces the line that ended and the turn that is coming', () => {
    const director = new Director(buildTimeline(captions));
    const early = director.frame(4, true);
    expect(early.speaker).toBe('yael');
    expect(early.nextSpeaker).toBe('omer');
    expect(early.untilTurn).toBeCloseTo(2);
    expect(early.ended).toBeNull();
    const after = director.frame(6.1, true);
    expect(after.speaker).toBe('omer');
    expect(after.ended?.question).toBe(true);
    expect(director.frame(6.2, true).ended).toBeNull();
    // paused: nobody speaks
    expect(director.frame(6.3, false).speaker).toBeNull();
  });
});

describe('performer', () => {
  function run(seconds: number, playing: boolean, who: 'yael' | 'omer' = 'yael', calm = false) {
    const director = new Director(buildTimeline(captions));
    const performer = new Performer(who);
    const frames = [];
    for (let t = 0; t < seconds; t += 1 / 60) {
      const scene = director.frame(t, playing);
      // syllables: the voice swells three times a second
      const level = 0.5 + 0.5 * Math.sin(t * Math.PI * 6);
      const levelAhead = 0.5 + 0.5 * Math.sin((t + 0.15) * Math.PI * 6);
      performer.update({ scene, viseme: { open: 0.8, wide: 0.2, round: 0, teeth: 0 }, level, levelAhead, dt: 1 / 60, calm });
      frames.push(JSON.parse(JSON.stringify(performer.pose)));
    }
    return frames;
  }

  it('blinks, breathes and keeps every value in range, and replays the same way twice', () => {
    const frames = run(10, true);
    const again = run(10, true);
    expect(frames).toEqual(again);
    const lids = frames.map((p) => p.lids.l);
    expect(Math.max(...lids)).toBeGreaterThan(0.95);
    expect(Math.min(...lids)).toBe(0);
    for (const p of frames) {
      expect(p.lids.l).toBeGreaterThanOrEqual(0);
      expect(p.lids.l).toBeLessThanOrEqual(1);
      expect(Math.abs(p.head.x)).toBeLessThan(6);
      expect(Math.abs(p.head.rot)).toBeLessThan(6);
      expect(Math.abs(p.gaze.x)).toBeLessThan(3);
    }
    const rises = frames.map((p) => p.torso.rise);
    expect(Math.max(...rises) - Math.min(...rises)).toBeGreaterThan(0.5);
  });

  it('opens the mouth and leans in only while speaking', () => {
    const frames = run(8, true);
    const at = (t: number) => frames[Math.round(t * 60)];
    // Yael speaks from 0.5 to 6, Omer from 6
    expect(at(2).mouth.open).toBeGreaterThan(0.6);
    expect(at(2).head.x).toBeLessThan(-1.5);
    expect(at(7.9).mouth.open).toBeLessThan(0.05);
    expect(at(7.9).head.x).toBeGreaterThan(at(2).head.x);
    // paused: mouth shut, but still breathing
    const paused = run(6, false);
    expect(Math.max(...paused.map((p) => p.mouth.open))).toBeLessThan(0.01);
    expect(Math.max(...paused.map((p) => p.torso.rise))).toBeGreaterThan(0.5);
  });

  it('reacts to the words: a question raises the brows, agreement smiles, disagreement frowns', () => {
    const yael = run(12, true, 'yael');
    const omer = run(12, true, 'omer');
    const at = (frames: typeof yael, t: number) => frames[Math.round(t * 60)];
    // Yael's question ("מה ההפרש כאן?") ends at 6: her brows go up and her head tilts toward Omer
    expect(at(yael, 5.9).brows.l).toBeLessThan(-1);
    expect(at(yael, 5.9).head.rot).toBeLessThan(at(yael, 4).head.rot - 1);
    expect(at(omer, 5.9).brows.l).toBeGreaterThan(-0.5);
    // Omer agrees ("בדיוק") from 6: Yael, listening, smiles and nods
    expect(Math.max(...yael.slice(6.4 * 60, 8 * 60).map((p) => p.mouth.smile))).toBeGreaterThan(0.5);
    expect(Math.max(...yael.slice(6.4 * 60, 8 * 60).map((p) => p.head.y))).toBeGreaterThan(1);
    // Omer disagrees ("לא נכון") from 9: Yael frowns, Omer shakes his head
    expect(Math.max(...yael.slice(9.4 * 60, 10.5 * 60).map((p) => p.brows.l))).toBeGreaterThan(0.8);
    const shake = omer.slice(9.3 * 60, 10 * 60).map((p) => p.head.x);
    expect(Math.max(...shake) - Math.min(...shake)).toBeGreaterThan(2);
    // the hair trails the head and never drifts away from it
    const lag = yael.map((p) => p.hair.x - p.head.x);
    expect(Math.max(...lag.map(Math.abs))).toBeGreaterThan(0.2);
    expect(Math.max(...lag.map(Math.abs))).toBeLessThan(4);
  });

  it('gestures with the free hand while speaking, and keeps still under reduced motion', () => {
    // Omer speaks from 6 to 12; his free hand is the right one
    const frames = run(12, true, 'omer');
    const speaking = frames.slice(6 * 60);
    const lifts = speaking.map((p) => p.arms.r.lift);
    expect(Math.max(...lifts)).toBeGreaterThan(5);
    expect(Math.min(...speaking.map((p) => p.arms.r.turn))).toBeLessThan(-15);
    // Yael's free hand is her left; her right keeps the pen
    const yael = run(6, true, 'yael');
    expect(Math.max(...yael.map((p) => p.arms.l.lift))).toBeGreaterThan(5);
    expect(Math.max(...yael.map((p) => p.arms.r.lift))).toBeLessThan(8);
    // every hand ends up back on the desk between gestures
    expect(Math.min(...lifts)).toBeLessThan(0.5);
    const calm = run(12, true, 'omer', true);
    expect(Math.max(...calm.map((p) => Math.abs(p.arms.r.lift) + Math.abs(p.head.x)))).toBeLessThan(0.01);
    expect(Math.max(...calm.map((p) => p.mouth.open))).toBeGreaterThan(0.6);
  });

  describe('beside a board (videos)', () => {
    const board = { x: 1, y: -0.15 };
    const idle = { t: 0, playing: false, speaker: null, line: null, untilEnd: Infinity, untilTurn: Infinity, nextSpeaker: null, ended: null };
    function step(p: Performer, frames: number, extra: { thinking?: boolean; speaking?: boolean } = {}) {
      const scene = extra.speaking ? { ...idle, playing: true, speaker: p.who } : idle;
      for (let i = 0; i < frames; i += 1)
        p.update({ scene, viseme: { open: 0, wide: 0, round: 0, teeth: 0 }, level: 0, levelAhead: 0, dt: 1 / 60, calm: false, board, thinking: extra.thinking });
    }

    it('the speaker looks at the board when something new appears on it', () => {
      const p = new Performer('yael');
      step(p, 30, { speaking: true });
      p.notice('show', true, false);
      step(p, 12, { speaking: true });
      expect(p.pose.gaze.x).toBeGreaterThan(1.5);
    });

    it('a mistake: Omer looks at the board; a fix: Yael looks at Omer, then at the board', () => {
      const omer = new Performer('omer');
      step(omer, 30);
      omer.notice('mistake', false, false);
      step(omer, 12);
      expect(omer.pose.gaze.x).toBeGreaterThan(1.5);

      const yael = new Performer('yael');
      step(yael, 30);
      yael.notice('fix', true, false);
      step(yael, 12);
      // Omer sits to her left on screen
      expect(yael.pose.gaze.x).toBeLessThan(-1.2);
      step(yael, 30);
      expect(yael.pose.gaze.x).toBeGreaterThan(1.5);
    });

    it('while the viewer tries an exercise, Omer keeps his eyes on the question, mouth shut, still blinking', () => {
      const omer = new Performer('omer');
      const lids: number[] = [];
      let onBoard = 0;
      for (let i = 0; i < 60 * 12; i += 1) {
        step(omer, 1, { thinking: true });
        lids.push(omer.pose.lids.l);
        if (omer.pose.gaze.x > 1.2) onBoard += 1;
      }
      expect(onBoard / lids.length).toBeGreaterThan(0.6);
      expect(Math.max(...lids)).toBeGreaterThan(0.9);
      expect(omer.pose.mouth.open).toBeLessThan(0.05);
    });

    it('without a board, board news changes nothing', () => {
      const a = new Performer('omer');
      const b = new Performer('omer');
      a.notice('mistake', false, false);
      for (const p of [a, b]) for (let i = 0; i < 60; i += 1) p.update({ scene: idle, viseme: { open: 0, wide: 0, round: 0, teeth: 0 }, level: 0, levelAhead: 0, dt: 1 / 60, calm: false });
      expect(a.pose).toEqual(b.pose);
    });
  });
});
