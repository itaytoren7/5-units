/**
 * Chapter 4 scenes: drawings (state and steps are in src/videos/scenes/ch4.ts). Every 3D scene is
 * a list of pieces in scene units; `PieceFrame` draws such a list, and chapter 5 uses it too.
 */
import type { CSSProperties, ReactNode } from 'react';
import './ch4.css';
import { Label, RichText, Tex, useEntrance } from '../kit.tsx';
import { Frame, type SceneRenderer } from '../sceneKit.tsx';
import { SPACE_SCENES, spaceState, type Piece } from '../../scenes/ch4.ts';

function Moving({ p, children }: { p: Piece; children: ReactNode }) {
  const style = useEntrance(p.t, p.delay);
  if (!p.move) return <>{children}</>;
  const vars = { '--dx': `${p.move.dx.toFixed(1)}px`, '--dy': `${p.move.dy.toFixed(1)}px` } as CSSProperties;
  return (
    <g className="vb-a-move" style={{ ...style, ...vars }}>
      {children}
    </g>
  );
}

function SvgPiece({ p }: { p: Piece }) {
  const style = useEntrance(p.t, p.delay + (p.move ? 0.05 : 0));
  let el: ReactNode = null;
  if (p.kind === 'line') {
    const draw = p.draw !== false && !p.dashed;
    el = (
      <path
        d={p.d}
        pathLength={draw ? 1 : undefined}
        className={`vb-stroke ${draw ? 'vb-a-draw' : 'vb-a-fade'}`}
        data-role={p.role}
        data-dashed={p.dashed || undefined}
        data-hi={p.hi || undefined}
        style={{ ...style, strokeWidth: p.width }}
      />
    );
  } else if (p.kind === 'area') el = <path d={p.d} className="vb-area vb-a-fade" data-role={p.role} style={{ ...style, fillOpacity: p.opacity ?? 0.2 }} />;
  else if (p.kind === 'dot') el = <circle cx={p.x} cy={p.y} r={p.r ?? 6} className="vb-dot vb-a-pop" data-role={p.role} data-ring={p.ring || undefined} style={style} />;
  return (
    <g className="vb-ch4-p" data-dim={p.dim || undefined}>
      {p.move ? <Moving p={p}>{el}</Moving> : el}
    </g>
  );
}

function LabelPiece({ p }: { p: Piece }) {
  const style = useEntrance(p.t, p.delay);
  const anim = p.move ? 'move' : (p.anim ?? 'in');
  const vars = p.move ? ({ '--dx': `${p.move.dx.toFixed(1)}px`, '--dy': `${p.move.dy.toFixed(1)}px` } as CSSProperties) : undefined;
  return (
    <Label x={p.x ?? 0} y={p.y ?? 0} className={`vb-scene-label vb-a-${anim}`} style={{ ...style, ...vars, fontSize: p.size }}>
      <span data-role={p.role} className="vb-ch4-p" data-dim={p.dim || undefined}>
        {p.tex !== undefined ? <Tex tex={p.tex} /> : <RichText text={p.text ?? ''} />}
      </span>
    </Label>
  );
}

const ORDER: Record<Piece['kind'], number> = { area: 0, line: 1, dot: 2, label: 3 };

/** Draws a list of pieces: areas under lines under dots, labels on top. */
export function PieceFrame({ pieces }: { pieces: Piece[] }) {
  const svg = pieces
    .filter((p) => p.kind !== 'label')
    .sort((a, b) => ORDER[a.kind] - ORDER[b.kind])
    .map((p) => <SvgPiece key={p.key} p={p} />);
  const labels = pieces.filter((p) => p.kind === 'label').map((p) => <LabelPiece key={p.key} p={p} />);
  return <Frame svg={svg} labels={labels} />;
}

const Space: SceneRenderer = ({ item }) => <PieceFrame pieces={spaceState(item.scene, item.props, item.steps, item.t)} />;

const renderers: Record<string, SceneRenderer> = Object.fromEntries(SPACE_SCENES.map((name) => [name, Space]));
export default renderers;
