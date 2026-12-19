/**
 * The video player: the board, Yael and Omer beside it, captions below, and the controls.
 *
 * One requestAnimationFrame loop reads the audio clock every frame. It moves the time bar and
 * the clock (attributes only), pauses at each "stop and try", drives the hosts (they join this
 * loop), and asks React to render only when something shown changes: a board event, a caption
 * line, a word. The board's own motion is CSS, timed from the same clock and the same speed.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Captions as CaptionsIcon, CaptionsOff, Lightbulb, Maximize, Minimize, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { Button, Segmented } from '../components/ui';
import { formatClock } from '../podcast/catalog';
import { Hosts, type FrameLoop } from '../podcast/hosts/Hosts';
import { RichText } from './board/kit.tsx';
import { eventsUntil, tries as triesOf } from './board/model.ts';
import { VideoBoard } from './board/VideoBoard.tsx';
import { boardNews, captionPieces, conversationOf, lineAt, wordAt } from './catalog.ts';
import type { Timeline, TimelineLine, VideoEntry } from './timeline.ts';
import './player.css';

const RATES = [1, 1.25, 1.5] as const;
type Rate = (typeof RATES)[number];
const SKIP = 5;
const store = {
  rate(): Rate {
    const r = Number(localStorage.getItem('videos.rate'));
    return (RATES as readonly number[]).includes(r) ? (r as Rate) : 1;
  },
  captions(): boolean {
    return localStorage.getItem('videos.captions') !== 'off';
  },
};

/** Where the board is from the hosts' seats: beside them on wide screens, above them on phones. */
function useBoardDirection(): { x: number; y: number } {
  const query = '(max-width: 759px)';
  const [narrow, setNarrow] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setNarrow(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  // the page is right-to-left: the board sits to the right of the hosts' strip
  return useMemo(() => (narrow ? { x: 0, y: -1 } : { x: 1, y: -0.15 }), [narrow]);
}

export function VideoPlayer({
  entry,
  timeline,
  audioUrl,
  next,
  onNext,
  start,
}: {
  entry: VideoEntry;
  timeline: Timeline;
  audioUrl: string;
  next?: VideoEntry;
  onNext?: () => void;
  /** Open at this moment (a link like /videos/1a-1?t=95). */
  start?: number;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [rate, setRate] = useState<Rate>(store.rate);
  const [captionsOn, setCaptionsOn] = useState(store.captions);
  const [trying, setTrying] = useState<{ t: number; hint: string } | null>(null);
  const [hintShown, setHintShown] = useState(false);
  const [seekKey, setSeekKey] = useState(0);
  // the time React renders with: updated only when what is shown changes
  const [time, setTime] = useState(0);

  const tries = useMemo(() => triesOf(timeline.events), [timeline]);
  const conversation = useMemo(() => conversationOf(timeline), [timeline]);
  const news = useMemo(() => boardNews(timeline), [timeline]);
  const board = useBoardDirection();
  const duration = timeline.duration;

  const bar = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const prev = useRef(0);
  const shown = useRef({ events: -1, line: -1, word: -1 });
  const subscribers = useRef(new Set<(now: number) => void>());
  const loop = useCallback<FrameLoop>((tick) => {
    subscribers.current.add(tick);
    return () => {
      subscribers.current.delete(tick);
    };
  }, []);
  const readTime = useCallback(() => audio.current?.currentTime ?? 0, []);

  // full screen (where the browser allows it for a page element; iPhone Safari does not)
  const root = useRef<HTMLDivElement>(null);
  const canFullscreen = typeof document !== 'undefined' && !!document.fullscreenEnabled;
  const [fullscreen, setFullscreen] = useState(false);
  useEffect(() => {
    const on = () => setFullscreen(document.fullscreenElement === root.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);
  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void root.current?.requestFullscreen().catch(() => undefined);
  }, []);

  // the one loop
  useEffect(() => {
    let frame = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const a = audio.current;
      let t = a ? a.currentTime : 0;
      // "stop and try": reaching one pauses the video right there
      if (a && !a.paused) {
        const hit = tries.find((x) => prev.current < x.t && x.t <= t);
        if (hit) {
          a.pause();
          a.currentTime = hit.t;
          t = hit.t;
          setTrying(hit);
          setHintShown(false);
        }
      }
      prev.current = t;
      if (bar.current) {
        bar.current.value = String(t);
        bar.current.style.setProperty('--p', `${(Math.min(1, t / duration) * 100).toFixed(2)}%`);
      }
      if (clock.current) clock.current.textContent = formatClock(t);
      const events = eventsUntil(timeline.events, t);
      const line = lineAt(timeline.lines, t);
      const word = line >= 0 ? wordAt(timeline.lines[line], t) : -1;
      const s = shown.current;
      if (events !== s.events || line !== s.line || word !== s.word) {
        shown.current = { events, line, word };
        setTime(t);
      }
      for (const sub of subscribers.current) sub(now);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [timeline, tries, duration]);

  useEffect(() => {
    if (audio.current) audio.current.playbackRate = rate;
    localStorage.setItem('videos.rate', String(rate));
  }, [rate]);
  useEffect(() => localStorage.setItem('videos.captions', captionsOn ? 'on' : 'off'), [captionsOn]);

  const play = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    setTrying(null);
    setEnded(false);
    setStarted(true);
    a.playbackRate = rate;
    void a.play();
  }, [rate]);
  const pause = useCallback(() => audio.current?.pause(), []);
  const toggle = useCallback(() => (audio.current && !audio.current.paused ? pause() : play()), [play, pause]);
  const seek = useCallback(
    (to: number) => {
      const a = audio.current;
      if (!a) return;
      const t = Math.max(0, Math.min(duration, to));
      a.currentTime = t;
      prev.current = t;
      shown.current = { events: -1, line: -1, word: -1 };
      setSeekKey((k) => k + 1);
      setTime(t);
      setTrying(null);
      setEnded(false);
      setStarted(true);
    },
    [duration],
  );

  // keyboard: space / k plays and pauses, arrows skip, c toggles captions
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (e.altKey || e.ctrlKey || e.metaKey || target?.closest('input, textarea, select, button, [contenteditable="true"]')) return;
      if (e.key === ' ' || e.key === 'k') toggle();
      else if (e.key === 'ArrowRight') seek((audio.current?.currentTime ?? 0) + SKIP);
      else if (e.key === 'ArrowLeft') seek((audio.current?.currentTime ?? 0) - SKIP);
      else if (e.key === 'c') setCaptionsOn((on) => !on);
      else if (e.key === 'f' && canFullscreen) toggleFullscreen();
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggle, seek, canFullscreen, toggleFullscreen]);

  const lineIndex = lineAt(timeline.lines, time);
  const line = lineIndex >= 0 ? timeline.lines[lineIndex] : null;
  const chapter = [...timeline.chapters].reverse().find((c) => c.t <= time + 0.05) ?? timeline.chapters[0];

  return (
    <div ref={root} className="vp" data-captions={captionsOn || undefined}>
      <div className="vp-board">
        <VideoBoard timeline={timeline} time={time} playing={playing} rate={rate} seekKey={seekKey} />
        {!started && (
          <button type="button" className="vp-start" onClick={play} aria-label="ניגון הסרטון">
            <span className="vp-start-icon">
              <Play size={34} fill="currentColor" aria-hidden="true" />
            </span>
          </button>
        )}
        {trying && <TryPanel hint={trying.hint} hintShown={hintShown} onHint={() => setHintShown(true)} onContinue={play} />}
        {ended && <EndPanel next={next} onReplay={() => (seek(0), play())} onNext={onNext} />}
      </div>

      <div className="vp-hosts">
        <Hosts captions={conversation} news={news} board={board} thinking={!!trying} time={time} playing={playing} readTime={readTime} loop={loop} />
      </div>

      {captionsOn && <Caption line={line} word={shown.current.word} />}

      <div className="vp-controls">
        <button type="button" className="vp-play" onClick={toggle} aria-label={playing ? 'השהיה' : 'ניגון'}>
          {playing ? <Pause size={20} fill="currentColor" aria-hidden="true" /> : <Play size={20} fill="currentColor" aria-hidden="true" />}
        </button>
        <span className="vp-time" dir="ltr">
          <span ref={clock}>0:00</span> / {formatClock(duration)}
        </span>
        <div className="vp-bar">
          <input
            ref={bar}
            type="range"
            min={0}
            max={duration}
            step={0.1}
            defaultValue={0}
            aria-label="מיקום בסרטון"
            aria-valuetext={`${formatClock(time)} מתוך ${formatClock(duration)}`}
            onChange={(e) => seek(Number(e.currentTarget.value))}
            style={{ '--p': '0%' } as CSSProperties}
          />
          {timeline.chapters.slice(1).map((c) => (
            <span key={c.t} className="vp-mark" style={{ insetInlineStart: `${(c.t / duration) * 100}%` }} title={c.title} aria-hidden="true" />
          ))}
        </div>
        <Segmented label="מהירות" value={String(rate)} onChange={(v) => setRate(Number(v) as Rate)} options={RATES.map((r) => ({ value: String(r), label: <span dir="ltr">×{r}</span> }))} />
        <button type="button" className="vp-icon" onClick={() => setCaptionsOn((on) => !on)} aria-pressed={captionsOn} aria-label="כתוביות" title="כתוביות">
          {captionsOn ? <CaptionsIcon size={20} aria-hidden="true" /> : <CaptionsOff size={20} aria-hidden="true" />}
        </button>
        {canFullscreen && (
          <button type="button" className="vp-icon" onClick={toggleFullscreen} aria-label={fullscreen ? 'יציאה ממסך מלא' : 'מסך מלא'} title="מסך מלא">
            {fullscreen ? <Minimize size={20} aria-hidden="true" /> : <Maximize size={20} aria-hidden="true" />}
          </button>
        )}
      </div>

      <nav className="vp-chapters" aria-label="חלקי הסרטון">
        {timeline.chapters.map((c) => (
          <button key={c.t} type="button" className="vp-chapter" aria-current={c === chapter || undefined} onClick={() => seek(c.t)}>
            <span className="vp-chapter-time" dir="ltr">
              {formatClock(Math.floor(c.t))}
            </span>
            {c.title}
          </button>
        ))}
      </nav>

      <audio
        ref={audio}
        src={audioUrl}
        preload="auto"
        onLoadedMetadata={() => {
          if (start) seek(start);
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setEnded(true);
        }}
        aria-label={entry.title}
      />
    </div>
  );
}

/** The caption: the line as written in the script, the words said so far brighter. */
function Caption({ line, word }: { line: TimelineLine | null; word: number }) {
  const pieces = useMemo(() => (line ? captionPieces(line) : []), [line]);
  return (
    <p className="vp-caption" aria-live="off">
      {line && (
        <>
          <span className="vp-speaker" data-who={line.speaker === 'יעל' ? 'yael' : 'omer'}>
            {line.speaker}:
          </span>{' '}
          {pieces.map((p, i) => {
            const said = p.word <= word;
            return p.ltr ? (
              <bdi key={i} dir="ltr" data-said={said || undefined}>
                {p.text}
              </bdi>
            ) : (
              <span key={i} data-said={said || undefined}>
                {p.text}
              </span>
            );
          })}
        </>
      )}
    </p>
  );
}

function TryPanel({ hint, hintShown, onHint, onContinue }: { hint: string; hintShown: boolean; onHint: () => void; onContinue: () => void }) {
  const go = useRef<HTMLButtonElement>(null);
  useEffect(() => go.current?.focus({ preventScroll: true }), []);
  return (
    <div className="vp-try" role="dialog" aria-label="עצור ונסה">
      <div className="vp-try-title">עצור ונסה</div>
      <p className="vp-try-text">נסו לפתור לבד, ואז המשיכו לראות את הפתרון.</p>
      {hintShown && (
        <div className="vp-try-hint">
          <span className="vp-try-hint-label">רמז:</span> <RichText text={hint} />
        </div>
      )}
      <div className="vp-try-actions">
        <button ref={go} type="button" className="btn btn-primary" onClick={onContinue}>
          <Play size={16} fill="currentColor" aria-hidden="true" />
          המשך
        </button>
        {!hintShown && (
          <button type="button" className="btn" onClick={onHint}>
            <Lightbulb size={16} aria-hidden="true" />
            רמז
          </button>
        )}
      </div>
    </div>
  );
}

function EndPanel({ next, onReplay, onNext }: { next?: VideoEntry; onReplay: () => void; onNext?: () => void }) {
  return (
    <div className="vp-end">
      {next && onNext && (
        <Button variant="primary" onClick={onNext} icon={<SkipForward size={16} aria-hidden="true" />}>
          לסרטון הבא: {next.title}
        </Button>
      )}
      <Button onClick={onReplay} icon={<RotateCcw size={16} aria-hidden="true" />}>
        לצפות שוב
      </Button>
    </div>
  );
}
