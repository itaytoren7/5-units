/** Draws a board scene by its name, from the chapter that defines it. */
import type { SceneItem } from './model.ts';
import ch1 from './scenes/ch1.tsx';
import ch2 from './scenes/ch2.tsx';
import ch3 from './scenes/ch3.tsx';
import ch4 from './scenes/ch4.tsx';
import ch5 from './scenes/ch5.tsx';
import ch6 from './scenes/ch6.tsx';
import ch7 from './scenes/ch7.tsx';
import ch8 from './scenes/ch8.tsx';
import ch9 from './scenes/ch9.tsx';
import ch10 from './scenes/ch10.tsx';

const RENDERERS = { ...ch1, ...ch2, ...ch3, ...ch4, ...ch5, ...ch6, ...ch7, ...ch8, ...ch9, ...ch10 };

export function Scene({ item }: { item: SceneItem }) {
  const Draw = RENDERERS[item.scene];
  return Draw ? <Draw item={item} /> : null;
}
