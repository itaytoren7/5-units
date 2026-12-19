import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchCaptions, type CaptionsFile } from './captions';
import type { Episode } from './catalog';
import { reducedMotion, useSmoothTime } from './smoothTime';
import { loadVisuals } from './visuals';
import { TitleCard } from './visuals/kit';
import { buildTimeline, locate } from './visuals/timeline';
import type { EpisodeVisuals, SceneView } from './visuals/types';
import './visuals/visuals.css';

export interface BoardProps {
  episode: Episode;
  chapterTitle: string;
  captionsUrl: string | undefined;
  time: number;
  playing: boolean;
  readTime: () => number;
  onSeek: (seconds: number) => void;
}

/**
 * The visual track of an episode: a sequence of scenes, each pinned to a sentence of the captions.
 * The picture follows the audio clock, so it never drifts from the voices.
 */
export function Board({ episode, chapterTitle, captionsUrl, time, playing, readTime, onSeek }: BoardProps) {
  const [visuals, setVisuals] = useState<EpisodeVisuals | null | undefined>(undefined);
  const [captions, setCaptions] = useState<CaptionsFile | null | undefined>(undefined);
  const reduced = reducedMotion();

  useEffect(() => {
    let alive = true;
    setVisuals(undefined);
    loadVisuals(episode.slug).then((result) => alive && setVisuals(result));
    return () => {
      alive = false;
    };
  }, [episode.slug]);

  useEffect(() => {
    let alive = true;
    setCaptions(undefined);
    if (!captionsUrl) {
      setCaptions(null);
      return;
    }
    fetchCaptions(captionsUrl).then((result) => alive && setCaptions(result));
    return () => {
      alive = false;
    };
  }, [captionsUrl]);

  const timeline = useMemo(() => {
    if (!visuals || !captions) return null;
    return buildTimeline(visuals.scenes, captions.cues, captions.duration || episode.duration || 0);
  }, [visuals, captions, episode.duration]);

  const now = useSmoothTime(time, playing, readTime, !reduced);
  const position = timeline ? locate(timeline, now) : null;

  if (visuals === undefined || captions === undefined) {
    return <div className="vz-board" data-state="loading" aria-busy="true" />;
  }
  if (!visuals || !captions || !timeline || !position) return null;

  const scenes = timeline.scenes;
  const current = position.scene >= 0 ? scenes[position.scene] : null;
  const total = timeline.scenes.at(-1)?.end || episode.duration || 1;
  const firstStart = scenes[0]?.start ?? 0;
  const view: SceneView = { step: position.step, stepTime: position.stepTime, stepLength: position.stepLength, time: position.time, reduced };

  const goTo = (index: number) => {
    if (index < 0) onSeek(0);
    else if (scenes[index]) onSeek(scenes[index].start + 0.01);
  };

  return (
    <section className="vz-board" aria-label="לוח: המחשה של הפרק" aria-roledescription="מצגת">
      <header className="vz-head">
        <button type="button" className="vz-nav" onClick={() => goTo(position.scene - 1)} disabled={position.scene < 0} aria-label="לסצנה הקודמת">
          <ChevronRight size={20} aria-hidden="true" />
        </button>
        <div className="vz-head-text" aria-live="polite">
          <span className="vz-head-count">{current ? `${position.scene + 1}/${scenes.length}` : episode.label}</span>
          <span className="vz-head-title">{current ? current.scene.title : 'פתיחה'}</span>
        </div>
        <button type="button" className="vz-nav" onClick={() => goTo(position.scene + 1)} disabled={position.scene >= scenes.length - 1} aria-label="לסצנה הבאה">
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
      </header>

      <div key={current ? current.index : 'intro'} className="vz-scene">
        {current ? current.scene.render(view) : <TitleCard label={`תת-פרק ${episode.label}`} title={episode.title} chapter={chapterTitle} />}
      </div>

      <nav className="vz-track" aria-label="סצנות" dir="ltr">
        {firstStart > 0.5 && (
          <button type="button" className="vz-seg" style={{ flexGrow: firstStart / total }} onClick={() => goTo(-1)} aria-label="פתיחה" data-state={position.scene < 0 ? 'current' : 'past'}>
            <i style={{ width: position.scene < 0 ? `${Math.min(100, (now / Math.max(firstStart, 0.1)) * 100)}%` : '100%' }} />
          </button>
        )}
        {scenes.map((scene, index) => {
          const state = index < position.scene ? 'past' : index === position.scene ? 'current' : 'future';
          const fill = state === 'past' ? 100 : state === 'current' ? Math.min(100, ((now - scene.start) / Math.max(0.1, scene.end - scene.start)) * 100) : 0;
          return (
            <button
              key={index}
              type="button"
              className="vz-seg"
              style={{ flexGrow: (scene.end - scene.start) / total }}
              onClick={() => goTo(index)}
              aria-label={`סצנה ${index + 1}: ${scene.scene.title}`}
              aria-current={state === 'current' ? 'step' : undefined}
              data-state={state}
              data-start={scene.start}
              data-end={scene.end}
              data-steps={scene.steps.join(',')}
              title={scene.scene.title}
            >
              <i style={{ width: `${fill}%` }} />
            </button>
          );
        })}
      </nav>
    </section>
  );
}
