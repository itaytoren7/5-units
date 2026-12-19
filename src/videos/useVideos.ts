import { useEffect, useState } from 'react';
import { videoAssetUrl, videosIndexUrl } from './catalog.ts';
import type { Timeline, VideoEntry } from './timeline.ts';

export type Loaded<T> = { status: 'loading' } | { status: 'ready'; value: T } | { status: 'error' };

const indexes = new Map<boolean, Promise<VideoEntry[]>>();

/** The list of videos (fetched once per visit); `preview` = the boards-only previews. */
export function useVideos(preview = false): Loaded<VideoEntry[]> {
  const [state, setState] = useState<Loaded<VideoEntry[]>>({ status: 'loading' });
  useEffect(() => {
    let alive = true;
    let index = indexes.get(preview);
    if (!index) {
      index = fetch(videosIndexUrl(preview))
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((data: { videos?: VideoEntry[] }) => data.videos ?? [])
        .catch((error: unknown) => {
          indexes.delete(preview);
          throw error;
        });
      indexes.set(preview, index);
    }
    index.then(
      (value) => alive && setState({ status: 'ready', value }),
      () => alive && setState({ status: 'error' }),
    );
    return () => {
      alive = false;
    };
  }, [preview]);
  return state;
}

/** One video's timeline. */
export function useTimeline(entry: VideoEntry | undefined): Loaded<Timeline> {
  const [state, setState] = useState<Loaded<Timeline>>({ status: 'loading' });
  const file = entry?.timeline;
  useEffect(() => {
    if (!file) return;
    let alive = true;
    setState({ status: 'loading' });
    fetch(videoAssetUrl(file))
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((value: Timeline) => alive && setState({ status: 'ready', value }))
      .catch(() => alive && setState({ status: 'error' }));
    return () => {
      alive = false;
    };
  }, [file]);
  return state;
}
