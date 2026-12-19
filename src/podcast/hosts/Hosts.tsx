import { useEffect, useId, useRef, useState } from 'react';
import { fetchCaptions, voiceLevel, voiceShape, type CaptionsFile, type Viseme } from '../captions';
import { reducedMotion } from '../smoothTime';
import { buildTimeline, Director } from './director';
import { Host, type Who } from './Host';
import { Performer, type BoardNews } from './performer';
import { HostRig } from './rig';
import { DeskFront, SCENE, Studio } from './Studio';
import './hosts.css';

/** A frame loop someone else runs (the video player's): register a callback, get an unsubscribe. */
export type FrameLoop = (tick: (now: number) => void) => () => void;

export interface HostsProps {
  /** The podcast: captions fetched from here. */
  captionsUrl?: string;
  /** Or the conversation given directly (the videos build it from their timeline). */
  captions?: CaptionsFile | null;
  /** Things happening on a board beside the hosts, which they react to (videos). */
  news?: readonly { t: number; kind: BoardNews }[];
  /** Where that board is, as a direction on screen (x right, y down). */
  board?: { x: number; y: number };
  /** The viewer is trying an exercise: the hosts wait, Omer thinks it over. */
  thinking?: boolean;
  time: number;
  playing: boolean;
  readTime: () => number;
  /** Join this loop instead of running one (one loop for a whole video). */
  loop?: FrameLoop;
}

/** Where each host sits: the base of the neck, in scene coordinates. */
export const SEATS = { omer: { x: 135, y: 150 }, yael: { x: 345, y: 150 } } as const;

/** The mouth moves a little ahead of the sound, as it does in life. Seconds. */
const MOUTH_LEAD = 0.04;
/** A hand starts rising this long before the loud syllable it lands on. Seconds. */
const GESTURE_LEAD = 0.15;

const WHO: Who[] = ['omer', 'yael'];

/**
 * Yael and Omer at the studio desk. React draws the scene once; a single requestAnimationFrame
 * loop then drives both hosts, reading the audio clock every frame: the director reads the
 * captions, each performer decides its pose, each rig draws it. In a video the player owns that
 * loop (`loop`), and the hosts also react to the board beside them (`news`, `board`, `thinking`).
 */
export function Hosts({ captionsUrl, captions: given, news, board, thinking = false, time, playing, readTime, loop }: HostsProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const stageRef = useRef<HTMLDivElement>(null);
  const omerRef = useRef<SVGGElement>(null);
  const yaelRef = useRef<SVGGElement>(null);
  const deskRef = useRef<SVGGElement>(null);
  const [fetched, setFetched] = useState<CaptionsFile | null>(null);
  const captions = given !== undefined ? given : fetched;

  // The loop reads these through refs so it never has to restart when they change.
  const live = useRef({ time, playing, readTime, board, thinking, news });
  live.current = { time, playing, readTime, board, thinking, news };

  useEffect(() => {
    setFetched(null);
    if (!captionsUrl) return;
    let alive = true;
    fetchCaptions(captionsUrl).then((result) => alive && setFetched(result));
    return () => {
      alive = false;
    };
  }, [captionsUrl]);

  useEffect(() => {
    const stage = stageRef.current;
    const roots = { omer: omerRef.current, yael: yaelRef.current };
    const desk = deskRef.current;
    if (!stage || !roots.omer || !roots.yael || !desk) return;
    const rigs: Record<Who, HostRig> = { omer: new HostRig(roots.omer), yael: new HostRig(roots.yael) };
    const performers: Record<Who, Performer> = { omer: new Performer('omer'), yael: new Performer('yael') };
    const lights: Record<Who, Element[]> = {
      omer: [desk.querySelector('[data-part="micR"]'), desk.querySelector('[data-part="plateL"]')].filter((el): el is Element => el !== null),
      yael: [desk.querySelector('[data-part="micL"]'), desk.querySelector('[data-part="plateR"]')].filter((el): el is Element => el !== null),
    };
    const director = new Director(buildTimeline(captions));
    const viseme: Viseme = { open: 0, wide: 0, round: 0, teeth: 0 };
    const calm = reducedMotion();
    let shown: Who | null = null;
    let last = performance.now();
    let lastT = -1;
    let newsIndex = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const { playing: isPlaying, readTime: clock, time: paused, board: boardAt, thinking: isThinking, news: events = [] } = live.current;
      const t = (isPlaying ? clock() : paused) + MOUTH_LEAD;
      // a seek: nobody should glide across it, and board news before the new moment is old news
      if (Math.abs(t - lastT) > 1.5) {
        for (const who of WHO) performers[who].reset();
        newsIndex = 0;
        while (newsIndex < events.length && events[newsIndex].t <= t) newsIndex += 1;
      }
      lastT = t;

      const scene = director.frame(t, isPlaying);
      for (; newsIndex < events.length && events[newsIndex].t <= t; newsIndex += 1) {
        if (!isPlaying) continue;
        for (const who of WHO) performers[who].notice(events[newsIndex].kind, scene.speaker === who, calm);
      }
      if (scene.speaker !== shown) {
        for (const who of WHO) {
          for (const el of lights[who]) {
            if (who === scene.speaker) el.setAttribute('data-on', 'true');
            else el.removeAttribute('data-on');
          }
        }
        if (scene.speaker) stage.dataset.speaker = scene.speaker;
        else delete stage.dataset.speaker;
        shown = scene.speaker;
      }

      const level = scene.speaker ? voiceLevel(captions?.voice, t) : 0;
      const levelAhead = scene.speaker ? voiceLevel(captions?.voice, t + GESTURE_LEAD) : 0;
      if (scene.speaker) voiceShape(captions?.voice, t, viseme);
      for (const who of WHO) {
        performers[who].update({ scene, viseme, level, levelAhead, dt, calm, board: boardAt, thinking: isThinking });
        rigs[who].apply(performers[who].pose);
      }
    };
    let frame = 0;
    const own = (now: number) => {
      frame = requestAnimationFrame(own);
      tick(now);
    };
    const leave = loop ? loop(tick) : null;
    if (!loop) frame = requestAnimationFrame(own);
    return () => {
      if (leave) leave();
      else cancelAnimationFrame(frame);
      for (const who of WHO) {
        performers[who].reset();
        rigs[who].apply(performers[who].pose);
      }
    };
  }, [captions, loop]);

  return (
    <div ref={stageRef} className="hs-stage" data-playing={playing ? 'true' : undefined} aria-hidden="true">
      <svg className="hs-svg" viewBox={`0 0 ${SCENE.width} ${SCENE.height}`} direction="ltr">
        <Studio id={uid} onAir={playing} />
        <g ref={omerRef} transform={`translate(${SEATS.omer.x} ${SEATS.omer.y})`}>
          <Host who="omer" id={`${uid}o`} />
        </g>
        <g ref={yaelRef} transform={`translate(${SEATS.yael.x} ${SEATS.yael.y})`}>
          <Host who="yael" id={`${uid}y`} />
        </g>
        <g ref={deskRef}>
          <DeskFront id={uid} onAir={playing} speaker={null} />
        </g>
      </svg>
    </div>
  );
}
