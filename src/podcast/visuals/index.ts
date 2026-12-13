import type { EpisodeVisuals } from './types';

/**
 * Scenes live in `episodes/<slug>.tsx` (e.g. `ep-1b.tsx`) and are loaded only when that episode is
 * opened, so the podcast page stays light. An episode without a file simply has no board.
 */
const modules = import.meta.glob<{ default: EpisodeVisuals }>('./episodes/ep-*.tsx');

function keyFor(slug: string): string {
  return `./episodes/${slug}.tsx`;
}

export function hasVisuals(slug: string): boolean {
  return keyFor(slug) in modules;
}

export function visualSlugs(): string[] {
  return Object.keys(modules).map((key) => key.replace('./episodes/', '').replace('.tsx', ''));
}

const cache = new Map<string, Promise<EpisodeVisuals | null>>();

export function loadVisuals(slug: string): Promise<EpisodeVisuals | null> {
  const loader = modules[keyFor(slug)];
  if (!loader) return Promise.resolve(null);
  let pending = cache.get(slug);
  if (!pending) {
    pending = loader()
      .then((module) => module.default)
      .catch(() => {
        cache.delete(slug);
        return null;
      });
    cache.set(slug, pending);
  }
  return pending;
}
