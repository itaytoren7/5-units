/**
 * A board scene as the storyboards see it: which steps it takes, and how it and each step read in
 * the storyboard table (content/storyboards/<slug>.md). Pure TypeScript: the build, the tests and
 * the table tool import it in Node. The drawing is in src/videos/board/scenes/chN.tsx.
 */
export type Args = Record<string, unknown>;

export interface SceneDef {
  /** What appears with the scene, in Hebrew, for the table. */
  describe: (props: Args) => string;
  /** The steps it accepts, each with how it reads in the table. */
  steps: Record<string, (args: Args) => string>;
}

/** Inline code in the table (math). */
export const md = (tex: string) => `\`${tex.replace(/\[\[|\]\]/g, '')}\``;
export const list = (v: unknown) => (Array.isArray(v) ? v.join(', ') : String(v));
/** Board text with `$math$` as table text. */
export const mdText = (text: string) => text.replace(/\$([^$]+)\$/g, (_, t: string) => md(t));
