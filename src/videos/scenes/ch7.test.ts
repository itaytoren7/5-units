import { describe, expect, it } from 'vitest';
import scenes, { beakerState, compoundState, hourState, pctState, revenueState, riverState, roadState, tableState, tankState, trackState, type Step } from './ch7';

const st = (t: number, step: string, args: Record<string, unknown> = {}): Step => ({ t, step, args });

describe('chapter 7 scenes', () => {
  it('drives movers toward each other until they meet', () => {
    const s = roadState({ length: 300, tick: 50 }, [
      st(1, 'car', { id: 'a', at: 0, speed: 70, dir: 1 }),
      st(2, 'car', { id: 'b', at: 300, speed: 80, dir: -1 }),
      st(3, 'drive', { hours: 2, clock: 't = 2' }),
      st(4, 'dist', { id: 'a', tex: '140' }),
      st(5, 'mark', { at: 140, tex: '140' }),
    ]);
    const [a, b] = s.movers;
    expect(a.segs).toEqual([{ x0: 0, x1: 140, t: 3, delay: 0, dur: 3 }]);
    expect(b.segs[0].x1).toBe(140);
    expect(b.lane).toBe(1);
    expect(s.clock).toMatchObject({ h0: 0, h1: 2, tex: 't = 2' });
    expect(a.dist?.tex).toBe('140');
    expect(s.marks).toHaveLength(1);
  });

  it('lets one mover start early and the clock add up', () => {
    const s = roadState({ length: 60 }, [
      st(0, 'car', { id: 'c', speed: 15 }),
      st(1, 'drive', { hours: 2, only: ['c'], dur: 2.5 }),
      st(2, 'car', { id: 'm', speed: 45 }),
      st(3, 'drive', { hours: 1 }),
    ]);
    expect(s.movers[0].segs.map((g) => g.x1)).toEqual([30, 45]);
    expect(s.movers[1].segs.map((g) => g.x1)).toEqual([45]);
    expect(s.clock).toMatchObject({ h0: 2, h1: 3 });
    expect(roadState({}, [st(0, 'car', { id: 'c' }), st(1, 'drive', { hours: 1 }), st(2, 'reset')]).movers[0].segs).toEqual([]);
  });

  it('runs two runners around the track, a trail only within one lap', () => {
    const props = { length: 400, runners: [{ speed: 6 }, { speed: 4 }] };
    const opp = trackState(props, [st(1, 'run', { seconds: 40, dirs: [1, -1] })]);
    expect(opp.runners.map((r) => r.a1)).toEqual([216, -144]);
    expect(opp.runners.every((r) => r.trail)).toBe(true);
    const same = trackState(props, [st(1, 'run', { seconds: 40, dirs: [1, -1] }), st(2, 'label', { tex: 'x' }), st(3, 'run', { seconds: 200, dirs: [1, 1] })]);
    expect(same.runners.map((r) => r.a1)).toEqual([1080, 720]);
    expect(same.runners.some((r) => r.trail)).toBe(false);
    expect(same.labels).toEqual([]);
  });

  it('fills a table cell by cell and keeps the last highlight', () => {
    const s = tableState({ cols: ['a', 'b'], rows: ['r'] }, [st(1, 'cell', { r: 0, c: 1, tex: 'x' }), st(2, 'cell', { r: 0, c: 1, tex: 'y', role: 'result' }), st(3, 'col', { c: 1 }), st(4, 'plain')]);
    expect(s.cells['0:1']).toEqual({ tex: 'y', role: 'result', t: 2 });
    expect(s.col).toBeUndefined();
  });

  it('keeps river, hour and revenue steps', () => {
    const r = riverState({ v: 10, u: 2 }, [st(1, 'down', { tex: 'v+u' }), st(2, 'times', { down: '2', up: '3' })]);
    expect(r.down?.tex).toBe('v+u');
    expect(r.times).toEqual({ down: '2', up: '3', t: 2 });
    expect(hourState([st(1, 'fill', { minutes: 75 })])[0].minutes).toBe(60);
    expect(revenueState([st(1, 'price', { f: 1.21 }), st(2, 'qty', { f: 0.8 })])).toMatchObject({ price: { f: 1.21 }, qty: { f: 0.8 } });
  });

  it('chains percentage bars, or changes a given amount', () => {
    const s = pctState({ max: 240 }, [st(1, 'bar', { value: 200 }), st(2, 'grow', { to: 240 }), st(3, 'grow', { to: 192 }), st(4, 'grow', { from: 200, to: 160 }), st(5, 'slice', { from: 0, to: 50 })]);
    expect(s.rows.map((r) => [r.from, r.value])).toEqual([[undefined, 200], [200, 240], [240, 192], [200, 160]]);
    expect(s.rows[3].slices).toHaveLength(1);
    expect(pctState({}, [st(1, 'bar', { value: 1 }), st(2, 'reset')]).rows).toEqual([]);
  });

  it('splits compound growth into simple interest and interest on interest', () => {
    const s = compoundState({ base: 10000, rate: 0.05 }, [st(1, 'years', { upto: 0 }), st(2, 'years', { upto: 3 })]);
    expect(s.years.map((y) => y.amount)).toEqual([10000, 10500, 11025, 11576.25]);
    expect(s.years.map((y) => y.extra)).toEqual([0, 0, 25, 76.25]);
    expect(s.years.map((y) => y.delay)).toEqual([0, 0, 0.6, 1.2]);
  });

  it('adds water on top of the salt', () => {
    const s = beakerState([st(1, 'fill', { total: 300, salt: 60 }), st(2, 'add', { water: 100 })]);
    expect(s.total).toBe(400);
    expect(s.layers.map((l) => [l.kind, l.from, l.to])).toEqual([['salt', 0, 60], ['water', 60, 300], ['added', 300, 400]]);
    expect(beakerState([st(1, 'fill', { total: 300, salt: 60 }), st(2, 'add', {}), st(3, 'fill', { total: 300, salt: 60 })]).total).toBe(300);
  });

  it('fills tanks at their rates and stops a full one early', () => {
    const tanks = tankState({ tanks: [{ rate: 1 / 6 }, { rate: 1 / 3 }, { rate: 1 / 2 }] }, [st(1, 'run', { hours: 3, dur: 3 })]);
    expect(tanks.map((k) => k.level)).toEqual([0.5, 1, 1]);
    // the joint tank is full after 2 of the 3 hours
    expect(tanks[2].segs[0].dur).toBeCloseTo(2);
    const staged = tankState({ tanks: [{}] }, [st(1, 'run', { hours: 2, rates: [1 / 6] }), st(2, 'run', { hours: 10, rates: [1 / 15] })]);
    expect(staged[0].segs.map((g) => [g.from, g.to])).toEqual([[0, 1 / 3], [1 / 3, 1]]);
    const reset = tankState({ tanks: [{ rate: 1 }] }, [st(1, 'run', { hours: 1 }), st(2, 'top', { tank: 0, tex: '1' }), st(3, 'reset')]);
    expect(reset[0]).toMatchObject({ level: 0, segs: [], top: undefined });
  });

  it('describes every step in Hebrew for the table', () => {
    for (const def of Object.values(scenes)) for (const step of Object.values(def.steps)) expect(step({ tex: 'x', a: 1 })).toMatch(/[א-ת]/);
  });
});
