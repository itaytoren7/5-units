/** Chapter 5 scenes: drawings (state and steps are in src/videos/scenes/ch5.ts), drawn as pieces like chapter 4. */
import type { SceneRenderer } from '../sceneKit.tsx';
import { COMPLEX_SCENES, complexState } from '../../scenes/ch5.ts';
import { PieceFrame } from './ch4.tsx';

const Complex: SceneRenderer = ({ item }) => <PieceFrame pieces={complexState(item.scene, item.props, item.steps, item.t)} />;

const renderers: Record<string, SceneRenderer> = Object.fromEntries(COMPLEX_SCENES.map((name) => [name, Complex]));
export default renderers;
