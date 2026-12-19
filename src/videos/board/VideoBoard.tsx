/**
 * The video's board: a dark 16:9 canvas drawn at 1280 × 720 and scaled to fit, showing what the
 * timeline says is on it at `time`. The player owns the clock (one animation loop for the whole
 * video); the board re-renders only when an event passes or the viewer seeks, and everything in
 * between moves with CSS (transforms, opacity, stroke offsets), at the playback speed.
 */
import { useContext, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Timeline } from '../timeline.ts';
import { ClockContext, sheetEntry, sheetFormula, RichText, Tex, useAge, useEntrance, useEntrances, type BoardClock } from './kit.tsx';
import { SHEET_PAGE_SECONDS, sheetPages } from '../storyboard.ts';
import { boardAfter, eventsUntil, type BoardState, type Item, type MistakeItem, type SolveItem, type TexItem, type TextItem, type TitleItem } from './model.ts';
import { Scene } from './Scene.tsx';
import './board.css';

export const BOARD_W = 1280;
export const BOARD_H = 720;
/** How long the old page takes to fade out after a clear. */
const LEAVE = 0.45;

export interface VideoBoardProps {
  timeline: Timeline;
  /** Video time, seconds. */
  time: number;
  playing: boolean;
  /** Playback speed (1, 1.25, 1.5). */
  rate: number;
  /** Changes on every seek (from the player); without it, a jump in `time` counts as a seek. */
  seekKey?: number;
}

export function VideoBoard({ timeline, time, playing, rate, seekKey }: VideoBoardProps) {
  const { events } = timeline;
  const count = eventsUntil(events, time);
  const state = useMemo(() => boardAfter(events, count), [events, count]);
  const leavingNow = state.page > 0 && time - state.since < LEAVE;
  const leaving = useMemo(() => (leavingNow ? boardAfter(events, state.start - 1) : null), [leavingNow, events, state.start]);

  // a jump in time (a seek) remounts the board, so every entrance restarts from the right point
  const seen = useRef({ time, seeks: 0 });
  if (time < seen.current.time - 0.05 || time > seen.current.time + 1.5) seen.current.seeks += 1;
  seen.current.time = time;
  const seeks = seekKey ?? seen.current.seeks;

  const timeRef = useRef(time);
  timeRef.current = time;
  const clock = useMemo<BoardClock>(() => ({ now: () => timeRef.current, rate }), [rate]);

  // the canvas is laid out at 1280 × 720 and scaled to the box it is given
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const el = outer.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / BOARD_W);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ClockContext.Provider value={clock}>
      <div ref={outer} className="vb-board" data-playing={playing} style={{ '--vb-rate': rate } as CSSProperties} dir="rtl">
        <div className="vb-canvas" style={{ width: BOARD_W, height: BOARD_H, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}>
          {leaving && <Page key={`${seeks}:leave:${leaving.page}`} state={leaving} timeline={timeline} leaveAt={state.since} />}
          <Page key={`${seeks}:${state.page}`} state={state} timeline={timeline} />
        </div>
      </div>
    </ClockContext.Provider>
  );
}

// ---------------------------------------------------------------------------------------------
// A page: everything between two clears
// ---------------------------------------------------------------------------------------------

function Page({ state, timeline, leaveAt }: { state: BoardState; timeline: Timeline; leaveAt?: number }) {
  const leaveStyle = useEntrance(leaveAt ?? 0);
  const notes = state.items.filter((i) => i.kind !== 'scene' && i.kind !== 'sheet');
  const scene = state.items.find((i) => i.kind === 'scene');
  const sheet = state.items.find((i) => i.kind === 'sheet');
  return (
    <div className={`vb-page${leaveAt !== undefined ? ' vb-a-leave' : ''}`} data-layout={state.layout} style={leaveAt !== undefined ? leaveStyle : undefined} aria-hidden={leaveAt !== undefined || undefined}>
      {sheet ? (
        <Sheet t={sheet.t} subchapter={timeline.subchapter} bullets={timeline.sheet} />
      ) : (
        <>
          <Notes items={notes} />
          {state.layout === 'scene' && <div className="vb-scene-slot">{scene && scene.kind === 'scene' && <Scene key={scene.key} item={scene} />}</div>}
        </>
      )}
    </div>
  );
}

/** The column of text, formulas and solutions; shrinks to fit when a page grows long. */
function Notes({ items }: { items: Item[] }) {
  const column = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);
  useLayoutEffect(() => {
    const c = column.current;
    const i = inner.current;
    if (!c || !i) return;
    // formulas never wrap, so a wide one (or a long page) shrinks the whole column instead
    const tall = i.offsetHeight > c.clientHeight ? c.clientHeight / i.offsetHeight : 1;
    const wide = i.scrollWidth > i.clientWidth ? i.clientWidth / i.scrollWidth : 1;
    const next = Math.max(0.5, Math.min(tall, wide));
    if (Math.abs(next - fit) > 0.01) setFit(next);
  });
  return (
    <div ref={column} className="vb-notes">
      <div ref={inner} className="vb-notes-inner" style={{ transform: fit < 1 ? `scale(${fit})` : undefined }}>
        {items.map((item) => (
          <ItemView key={item.key} item={item} />
        ))}
      </div>
    </div>
  );
}

function ItemView({ item }: { item: Item }) {
  switch (item.kind) {
    case 'title':
      return <TitleView item={item} />;
    case 'text':
      return <TextView item={item} />;
    case 'tex':
      return <TexView item={item} />;
    case 'solve':
      return <SolveView item={item} />;
    case 'mistake':
      return <MistakeView item={item} />;
    default:
      return null;
  }
}

function TitleView({ item }: { item: TitleItem }) {
  const style = useEntrance(item.t);
  return (
    <div className="vb-title vb-a-in" style={style}>
      {item.sub && <div className="vb-title-sub">{item.sub}</div>}
      <div className="vb-title-text">{item.text}</div>
    </div>
  );
}

function TextView({ item }: { item: TextItem }) {
  const style = useEntrance(item.t);
  const whole = item.marks.filter((m) => m.n === undefined).at(-1);
  return (
    <p className="vb-text vb-a-in" data-role={whole?.role ?? item.role} data-marked={whole ? true : undefined} style={style}>
      <RichText text={item.text} />
    </p>
  );
}

/** A formula. Parts not yet said stay hidden (their space kept, so nothing shifts when they appear). */
function TexView({ item }: { item: TexItem }) {
  const style = useEntrance(item.t);
  const root = useRef<HTMLDivElement>(null);
  const age = useAge(item.t);
  const { rate } = useContext(ClockContext);
  const mountedAt = item.t + age;
  const whole = item.marks.filter((m) => m.n === undefined).at(-1);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    for (const p of item.parts) {
      for (const part of el.querySelectorAll<HTMLElement>(`.vb-part-${p.n}`)) {
        if (part.dataset.shown) continue;
        part.dataset.shown = 'true';
        // a part revealed before the board was drawn (after a seek) skips most of its entrance
        const skip = Math.max(0, mountedAt - p.t);
        part.style.animationDelay = `${(-skip / rate).toFixed(3)}s`;
      }
    }
    for (const m of item.marks) {
      if (m.n === undefined) continue;
      for (const part of el.querySelectorAll<HTMLElement>(`.vb-part-${m.n}`)) part.dataset.role = m.role;
    }
  }, [item.parts, item.marks, mountedAt, rate]);

  return (
    <div ref={root} className="vb-tex vb-a-in" data-role={whole?.role ?? item.role} data-big={item.big || undefined} data-marked={whole ? true : undefined} style={style}>
      <Tex tex={item.tex} />
    </div>
  );
}

/** A solution, line by line; the line being said is lit, earlier lines step back. */
function SolveView({ item }: { item: SolveItem }) {
  return (
    <div className="vb-solve">
      {item.lines.map((line, i) => (
        <SolveLineView key={i} tex={line.tex} text={line.text} role={line.role} t={line.t} current={i === item.focus} />
      ))}
    </div>
  );
}

function SolveLineView({ tex, text, role, t, current }: { tex?: string; text?: string; role: string; t: number; current: boolean }) {
  const style = useEntrance(t);
  return (
    <div className="vb-solve-line" data-role={role} data-current={current || undefined}>
      <span className="vb-a-write" style={style}>
        {tex ? <Tex tex={tex} /> : <RichText text={text ?? ''} />}
      </span>
    </div>
  );
}

/** Omer's mistake in his colour, a red X over it, Yael's fix in yellow beside it; the mistake then steps back. */
function MistakeView({ item }: { item: MistakeItem }) {
  return (
    <div className="vb-mistake">
      {/* drawn again when the fix arrives, so its dimming is timed from the fix (the rest has finished by then) */}
      <Wrong key={item.fix ? 'fixed' : 'open'} item={item} />
      {item.fix && <Fix t={item.fix.t} tex={item.fix.tex} />}
    </div>
  );
}

function Wrong({ item }: { item: MistakeItem }) {
  const write = useEntrance(item.t);
  const dim = useEntrance(item.fix?.t ?? item.t, 1.6);
  return (
    <div className={`vb-wrong${item.fix ? ' vb-a-dim' : ''}`} style={item.fix ? dim : undefined}>
      <span className="vb-a-write vb-wrong-tex" style={write}>
        <Tex tex={item.tex} />
      </span>
      {item.cross && <Cross t={item.cross.t} />}
    </div>
  );
}

function Cross({ t }: { t: number }) {
  const first = useEntrance(t);
  const second = useEntrance(t, 0.18);
  return (
    <svg className="vb-cross" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <line x1="6" y1="10" x2="94" y2="90" pathLength={1} className="vb-a-draw" style={first} />
      <line x1="94" y1="10" x2="6" y2="90" pathLength={1} className="vb-a-draw" style={second} />
    </svg>
  );
}

function Fix({ t, tex }: { t: number; tex: string }) {
  const style = useEntrance(t);
  return (
    <div className="vb-fix vb-a-in" style={style}>
      <span className="vb-fix-arrow" aria-hidden="true">
        ←
      </span>
      <Tex tex={tex} />
    </div>
  );
}

/** The sub-chapter's formula sheet, closing the last video. */
function Sheet({ t, subchapter, bullets }: { t: number; subchapter: string; bullets: string[] }) {
  // a long sheet shrinks to fit the board, like the notes column
  const box = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);
  useLayoutEffect(() => {
    const el = box.current;
    const page = el?.parentElement;
    if (!el || !page) return;
    const style = getComputedStyle(page);
    const room = page.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const next = Math.max(0.55, Math.min(1, room / el.offsetHeight));
    if (Math.abs(next - fit) > 0.01) setFit(next);
  });
  // a long sheet comes in pages, each on the board for its own stretch of the video's end
  const pages = useMemo(() => sheetPages(bullets), [bullets]);
  const leave = useEntrances(t, pages.map((_, p) => (p + 1) * SHEET_PAGE_SECONDS));
  const most = Math.max(...pages.map((page) => page.length));
  return (
    <div ref={box} className="vb-sheet" data-size={most >= 8 ? 'l' : most >= 6 ? 'm' : undefined} style={{ transform: fit < 1 ? `scale(${fit})` : undefined }}>
      <SheetLine t={t} delay={0} className="vb-sheet-title">
        דף נוסחאות – {subchapter}
      </SheetLine>
      <div className="vb-sheet-pages">
        {pages.map((page, p) => (
          <ul key={p} className={p < pages.length - 1 ? 'vb-a-leave' : undefined} style={p < pages.length - 1 ? leave[p] : undefined}>
            {page.map((b, i) => {
              const { label, formula } = sheetEntry(b);
              return (
                <SheetLine key={i} t={t} delay={p * SHEET_PAGE_SECONDS + 0.5 + i * 0.35} as="li">
                  {label && (
                    <span className="vb-sheet-label">
                      <RichText text={label.replace(/\b([a-zA-Z])\b/g, '$$$1$$')} />
                    </span>
                  )}
                  <SheetFormula text={formula} />
                </SheetLine>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}

function SheetFormula({ text }: { text: string }) {
  return (
    <span className="vb-sheet-body">
      <RichText text={sheetFormula(text)} />
    </span>
  );
}

function SheetLine({ t, delay, className, as = 'div', children }: { t: number; delay: number; className?: string; as?: 'div' | 'li'; children: ReactNode }) {
  const style = useEntrance(t, delay);
  const Tag = as;
  return (
    <Tag className={`vb-a-in${className ? ` ${className}` : ''}`} style={style}>
      {children}
    </Tag>
  );
}
