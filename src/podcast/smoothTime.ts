import { useEffect, useState } from 'react';

export function reducedMotion(): boolean {
  return document.documentElement.dataset.motion === 'reduced' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * The audio element reports its time only a few times a second. While playing, read it every frame
 * so drawings move smoothly; when paused or seeking, the reported time is exact anyway.
 */
export function useSmoothTime(time: number, playing: boolean, readTime: () => number, enabled: boolean): number {
  const [now, setNow] = useState(time);
  useEffect(() => {
    if (!playing || !enabled) {
      setNow(time);
      return;
    }
    let frame = 0;
    const tick = () => {
      setNow(readTime());
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, enabled, readTime, time]);
  return playing && enabled ? now : time;
}
