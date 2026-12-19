import { mouthPaths, REST } from './mouth';

export type Who = 'yael' | 'omer';

/**
 * One host from the waist up, drawn once. The origin is the base of the neck: the head and the
 * hair pivot there, the torso hangs below it. Everything that will later move carries a
 * `data-part` so the animation rig can find it and set transforms without touching React.
 *
 * Light comes from the lamp at the upper left of the studio, so every highlight sits at the
 * upper left and every shade at the lower right, for both hosts. No hard outlines: shapes meet
 * through gradients, and the face is slightly asymmetric on purpose.
 */

interface Palette {
  skinHi: string;
  skin: string;
  skinShade: string;
  skinDeep: string;
  lipUp: string;
  lipLow: string;
  lipHi: string;
  hair: string;
  hairHi: string;
  hairDeep: string;
  iris: string;
  irisHi: string;
  shirt: string;
  shirtHi: string;
  shirtDeep: string;
  blush: string;
}

export const PALETTE: Record<Who, Palette> = {
  yael: {
    skinHi: '#f8d9bf', skin: '#eabb98', skinShade: '#cc906a', skinDeep: '#a86e4c',
    lipUp: '#b45d67', lipLow: '#d27e88', lipHi: '#eba7ae',
    hair: '#3b2519', hairHi: '#6d4733', hairDeep: '#1e120c',
    iris: '#6b4828', irisHi: '#ab7c4b',
    shirt: '#2f62d6', shirtHi: '#5d89ec', shirtDeep: '#1a3b90',
    blush: '#e3858b',
  },
  omer: {
    skinHi: '#e4ae88', skin: '#c98f66', skinShade: '#a1684a', skinDeep: '#7b4a31',
    lipUp: '#9a5c54', lipLow: '#b3756b', lipHi: '#c88f85',
    hair: '#201712', hairHi: '#46332b', hairDeep: '#0e0907',
    iris: '#3f2a1c', irisHi: '#7c5437',
    shirt: '#dc7a2f', shirtHi: '#f2a35c', shirtDeep: '#984b15',
    blush: '#d47f66',
  },
};

const f = (n: number) => n.toFixed(2);

/** Point and tangent on a quadratic curve, for laying hairs along an eyebrow or lashes on a lid. */
function quad(p0: [number, number], p1: [number, number], p2: [number, number], t: number): { x: number; y: number; angle: number } {
  const a = (1 - t) * (1 - t);
  const b = 2 * (1 - t) * t;
  const c = t * t;
  const x = a * p0[0] + b * p1[0] + c * p2[0];
  const y = a * p0[1] + b * p1[1] + c * p2[1];
  const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
  const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  return { x, y, angle: Math.atan2(dy, dx) };
}

function Defs({ id, c }: { id: string; c: Palette }) {
  return (
    <defs>
      <radialGradient id={`${id}-skin`} gradientUnits="userSpaceOnUse" cx={-9} cy={-70} r={66}>
        <stop offset="0" stopColor={c.skinHi} />
        <stop offset="0.42" stopColor={c.skin} />
        <stop offset="1" stopColor={c.skinShade} />
      </radialGradient>
      <linearGradient id={`${id}-shade`} gradientUnits="userSpaceOnUse" x1={-8} y1={0} x2={30} y2={0}>
        <stop offset="0" stopColor={c.skinDeep} stopOpacity="0" />
        <stop offset="1" stopColor={c.skinDeep} stopOpacity="0.45" />
      </linearGradient>
      <linearGradient id={`${id}-neck`} gradientUnits="userSpaceOnUse" x1={0} y1={-26} x2={0} y2={4}>
        <stop offset="0" stopColor={c.skinDeep} />
        <stop offset="0.5" stopColor={c.skinShade} />
        <stop offset="1" stopColor={c.skin} />
      </linearGradient>
      <linearGradient id={`${id}-hand`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={c.skinHi} />
        <stop offset="0.5" stopColor={c.skin} />
        <stop offset="1" stopColor={c.skinShade} />
      </linearGradient>
      <linearGradient id={`${id}-hair`} gradientUnits="userSpaceOnUse" x1={-30} y1={-104} x2={38} y2={-10}>
        <stop offset="0" stopColor={c.hairHi} />
        <stop offset="0.38" stopColor={c.hair} />
        <stop offset="1" stopColor={c.hairDeep} />
      </linearGradient>
      <linearGradient id={`${id}-shirt`} gradientUnits="userSpaceOnUse" x1={-64} y1={0} x2={64} y2={110}>
        <stop offset="0" stopColor={c.shirtHi} />
        <stop offset="0.42" stopColor={c.shirt} />
        <stop offset="1" stopColor={c.shirtDeep} />
      </linearGradient>
      <radialGradient id={`${id}-chest`} gradientUnits="userSpaceOnUse" cx={0} cy={2} r={36}>
        <stop offset="0" stopColor="#000" stopOpacity="0.4" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-iris`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor={c.irisHi} />
        <stop offset="0.55" stopColor={c.iris} />
        <stop offset="0.85" stopColor="#1c1008" />
        <stop offset="1" stopColor="#110904" />
      </radialGradient>
      <linearGradient id={`${id}-sclera`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bfb3a9" />
        <stop offset="0.45" stopColor="#efe8e0" />
        <stop offset="1" stopColor="#f6f1ea" />
      </linearGradient>
      <radialGradient id={`${id}-lip`} cx="0.4" cy="0.28" r="0.75">
        <stop offset="0" stopColor={c.lipHi} />
        <stop offset="1" stopColor={c.lipLow} />
      </radialGradient>
      <radialGradient id={`${id}-blush`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor={c.blush} stopOpacity="0.5" />
        <stop offset="1" stopColor={c.blush} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-soft`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-dark`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#000" stopOpacity="0.3" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-cup`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3b4049" />
        <stop offset="1" stopColor="#15181e" />
      </linearGradient>
      <clipPath id={`${id}-desk`}>
        <rect x={-120} y={-140} width={240} height={240} />
      </clipPath>
    </defs>
  );
}

// ---------------------------------------------------------------------------------------------
// Face parts
// ---------------------------------------------------------------------------------------------

const FACE: Record<Who, string> = {
  yael: 'M 0,-92 C 17.5,-92 28,-80 28.5,-62 C 29,-46 24,-31 13.5,-22 C 9,-18 4.5,-17 0,-17 C -4.5,-17 -9,-18 -13,-22 C -23.5,-31 -28.5,-46 -28,-62 C -27.5,-80 -17,-92 0,-92 Z',
  omer: 'M 0,-92 C 17.5,-92 28,-80 28.5,-62 C 29,-46 26.5,-30 17,-22 C 11,-18 5,-17 0,-17 C -5,-17 -10.5,-18 -16.5,-22 C -26,-30 -28.5,-46 -28,-62 C -27.5,-80 -17,-92 0,-92 Z',
};
const JAW: Record<Who, string> = {
  yael: 'M -27.4,-44 C -26.5,-34 -22,-28 -13,-22 C -9,-18 -4.5,-17 0,-17 C 4.5,-17 9,-18 13.5,-22 C 24,-29 27.6,-36 28.1,-44 Z',
  omer: 'M -27.6,-44 C -27,-34 -24.5,-28 -16.5,-22 C -10.5,-18 -5,-17 0,-17 C 5,-17 11,-18 17,-22 C 26.5,-30 28.3,-36 28.2,-44 Z',
};

function Eye({ id, c, cx, cy, side, lashes }: { id: string; c: Palette; cx: number; cy: number; side: 1 | -1; lashes: boolean }) {
  const w = 6.2;
  const h = 4.3;
  const inX = cx - side * w;
  const inY = cy + 0.5;
  const outX = cx + side * w;
  const outY = cy - 0.4;
  const top = cy - h;
  const upperCurve = `M ${f(inX)},${f(inY)} C ${f(inX + side * w * 0.35)},${f(cy - h)} ${f(outX - side * w * 0.5)},${f(cy - h - 0.3)} ${f(outX)},${f(outY)}`;
  const almond = `${upperCurve} C ${f(outX - side * w * 0.45)},${f(cy + h * 0.72)} ${f(inX + side * w * 0.4)},${f(cy + h * 0.72)} ${f(inX)},${f(inY)} Z`;
  const lowerCurve = `M ${f(outX)},${f(outY)} C ${f(outX - side * w * 0.45)},${f(cy + h * 0.72)} ${f(inX + side * w * 0.4)},${f(cy + h * 0.72)} ${f(inX)},${f(inY)}`;
  const tag = side > 0 ? 'R' : 'L';
  const clip = `${id}-eye${tag}`;
  const ix = cx + side * 0.3;
  const iy = cy + 0.25;
  return (
    <g data-part={`eye${tag}`}>
      <clipPath id={clip}>
        <path d={almond} />
      </clipPath>
      {/* the socket's shadow */}
      <ellipse cx={cx} cy={cy + 0.5} rx={9} ry={6} fill={`url(#${id}-dark)`} opacity={0.3} />
      <path d={almond} fill={`url(#${id}-sclera)`} />
      <g clipPath={`url(#${clip})`}>
        <g data-part={`iris${tag}`}>
          <circle cx={ix} cy={iy} r={4.7} fill={`url(#${id}-iris)`} />
          <circle cx={ix} cy={iy} r={2.05} fill="#0a0604" />
          <circle cx={ix - 1.6} cy={iy - 1.5} r={1.15} fill="#fff" opacity={0.92} />
          <circle cx={ix + 1.4} cy={iy + 1.5} r={0.55} fill="#fff" opacity={0.5} />
        </g>
        {/* the upper lid's shadow on the eyeball */}
        <path d={`${upperCurve} L ${f(outX)},${f(cy - h - 3)} L ${f(inX)},${f(cy - h - 3)} Z`} fill="#000" opacity={0.18} transform="translate(0 1.6)" />
      </g>
      <path d={upperCurve} fill="none" stroke={c.skinDeep} strokeWidth={1.5} strokeLinecap="round" opacity={0.85} />
      <path d={upperCurve} fill="none" stroke={c.skinShade} strokeWidth={0.9} strokeLinecap="round" opacity={0.45} transform="translate(0 -2.7)" />
      <path d={lowerCurve} fill="none" stroke={c.skinHi} strokeWidth={0.9} strokeLinecap="round" opacity={0.55} transform="translate(0 0.7)" />
      {lashes &&
        [0.62, 0.76, 0.9].map((t) => {
          const p = quad([inX, inY], [cx, cy - h - 1.2], [outX, outY], t);
          const a = p.angle - side * 1.05;
          return <line key={t} x1={p.x} y1={p.y} x2={p.x + Math.cos(a) * 2.4} y2={p.y + Math.sin(a) * 2.4} stroke={c.hairDeep} strokeWidth={0.9} strokeLinecap="round" opacity={0.9} />;
        })}
      {/* the blinking lid: a skin-coloured copy of the eye that closes from the top */}
      <g data-part={`lid${tag}`} data-top={f(top)} transform={`translate(0 ${f(top)}) scale(1 0.001) translate(0 ${f(-top)})`}>
        <path d={almond} fill={c.skin} />
        <path d={lowerCurve} fill="none" stroke={c.skinDeep} strokeWidth={1.3} strokeLinecap="round" opacity={0.8} />
      </g>
    </g>
  );
}

function Brow({ c, cx, cy, side, heavy }: { c: Palette; cx: number; cy: number; side: 1 | -1; heavy: boolean }) {
  const p0: [number, number] = [cx - side * 7.5, cy + 1.6];
  const p1: [number, number] = [cx + side * 1.5, cy - (heavy ? 3.6 : 3.1)];
  const p2: [number, number] = [cx + side * 8.6, cy + 0.6];
  const n = heavy ? 11 : 9;
  const hairs = [];
  for (let i = 0; i < n; i += 1) {
    const t = i / (n - 1);
    const p = quad(p0, p1, p2, t);
    // Hairs stand up near the nose and lie along the arc toward the temple.
    const a = p.angle - side * (heavy ? 0.9 - 0.7 * t : 0.55 - 0.45 * t);
    const len = (heavy ? 2.6 : 1.9) - 0.7 * t;
    const wobble = ((i * 7) % 5) * 0.12;
    hairs.push(<line key={i} x1={p.x} y1={p.y + 0.6} x2={p.x + Math.cos(a) * len} y2={p.y + 0.6 + Math.sin(a) * len - wobble} />);
  }
  return (
    <g data-part={`brow${side > 0 ? 'R' : 'L'}`}>
      <path d={`M ${f(p0[0])},${f(p0[1])} Q ${f(p1[0])},${f(p1[1])} ${f(p2[0])},${f(p2[1])}`} fill="none" stroke={c.hair} strokeWidth={heavy ? 2.8 : 1.7} strokeLinecap="round" opacity={heavy ? 0.5 : 0.38} />
      <g stroke={c.hairDeep} strokeWidth={heavy ? 0.9 : 0.65} strokeLinecap="round" opacity={heavy ? 0.6 : 0.45}>
        {hairs}
      </g>
    </g>
  );
}

function Nose({ id, c }: { id: string; c: Palette }) {
  return (
    <g>
      {/* shade on the side away from the lamp, widening toward the tip */}
      <path d="M 0.8,-62 C 3.6,-56 6.6,-50 6.6,-44.6 C 6.6,-41.6 3.8,-39.6 0.6,-39.6 C 2.8,-41.6 3.8,-44 3.2,-47 C 2.2,-52 0.8,-57 -0.2,-62 Z" fill={c.skinDeep} opacity={0.38} />
      {/* light down the bridge */}
      <path d="M -1.2,-60 C -2.2,-54 -2.6,-50 -2.4,-46.5" fill="none" stroke={c.skinHi} strokeWidth={1.6} strokeLinecap="round" opacity={0.45} />
      {/* tip and wings */}
      <ellipse cx={0.3} cy={-43.2} rx={4.2} ry={3} fill={`url(#${id}-soft)`} />
      <path d="M -5.2,-41.6 C -5.6,-43.4 -4,-45 -2.2,-45" fill="none" stroke={c.skinShade} strokeWidth={1} strokeLinecap="round" opacity={0.55} />
      <path d="M 5.8,-41.4 C 6.4,-43.4 5,-45.2 3.2,-45.2" fill="none" stroke={c.skinDeep} strokeWidth={1} strokeLinecap="round" opacity={0.6} />
      <ellipse cx={-3} cy={-40.6} rx={1.5} ry={0.85} fill={c.skinDeep} opacity={0.55} />
      <ellipse cx={3.6} cy={-40.4} rx={1.5} ry={0.85} fill={c.skinDeep} opacity={0.65} />
      <ellipse cx={1} cy={-38.6} rx={4.5} ry={1.3} fill={c.skinDeep} opacity={0.22} />
    </g>
  );
}

function Mouth({ id, c, who }: { id: string; c: Palette; who: Who }) {
  const m = mouthPaths(REST);
  const clip = `${id}-mouth`;
  return (
    <g data-part="mouth" transform={`translate(0 -33) rotate(${who === 'yael' ? -1.4 : 1})`}>
      <clipPath id={clip}>
        <path data-part="cavityClip" d={m.cavity} />
      </clipPath>
      <path data-part="cavity" d={m.cavity} fill="#3a1016" />
      <g clipPath={`url(#${clip})`}>
        <path data-part="teeth" d={m.teethUpper} fill="#f3ede4" />
        <path data-part="tongue" d={m.tongue} fill="#c25a63" />
      </g>
      <path data-part="lipLower" d={m.lower} fill={`url(#${id}-lip)`} />
      <path data-part="lipUpper" d={m.upper} fill={c.lipUp} />
      <path data-part="lipLine" d={m.lipLine} fill="none" stroke="#4a1a20" strokeWidth={0.8} strokeLinecap="round" opacity={0.6} />
      {/* corners, the light above the lip and the shade under it */}
      <circle cx={-9.9} cy={0.3} r={0.75} fill={c.skinDeep} opacity={0.35} />
      <circle cx={9.9} cy={0.1} r={0.75} fill={c.skinDeep} opacity={0.35} />
      <ellipse cx={0} cy={6.8} rx={6} ry={1.4} fill={c.skinDeep} opacity={0.2} />
      <ellipse cx={-0.5} cy={-5} rx={6.5} ry={1} fill={c.skinHi} opacity={0.35} />
      {who === 'omer' && (
        <path data-part="moustache" d="M -11,-2.4 C -6,-5.6 -1.6,-5.2 0,-4 C 1.6,-5.2 6,-5.6 11,-2.4 C 7,-1.4 3,-1.3 0,-1.7 C -3,-1.3 -7,-1.4 -11,-2.4 Z" fill={c.hairDeep} opacity={0.6} />
      )}
    </g>
  );
}

function Headphones({ id, c }: { id: string; c: Palette }) {
  const cup = (x: number) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <rect x={-7} y={-70} width={14} height={24} rx={7} fill={`url(#${id}-cup)`} />
      <ellipse cx={0} cy={-58} rx={4.6} ry={8.4} fill="#3a3f49" />
      <ellipse cx={0} cy={-58} rx={2.8} ry={6.2} fill="#23272e" />
      <rect x={-1.4} y={-64} width={2.8} height={12} rx={1.4} fill={c.shirt} opacity={0.9} />
    </g>
  );
  return (
    <g data-part="headphones">
      <path d="M -34,-60 C -33,-100 33,-100 34,-60" fill="none" stroke="#1d2027" strokeWidth={5.4} strokeLinecap="round" />
      <path d="M -31,-66 C -29,-95 29,-95 31,-66" fill="none" stroke="#4a5160" strokeWidth={1.2} strokeLinecap="round" opacity={0.5} />
      {cup(-35)}
      {cup(35)}
    </g>
  );
}

function Glasses() {
  const lens = (x: number) => (
    <g key={x}>
      <rect x={x - 8.8} y={-62.6} width={17.6} height={13.2} rx={5} fill="#9ec5ff" fillOpacity={0.07} stroke="#2d3138" strokeWidth={1.6} />
      {/* a soft reflection of the lamp, upper left */}
      <path d={`M ${f(x - 7)},-61.4 L ${f(x - 1.5)},-61.4 L ${f(x - 5.5)},-50.6 L ${f(x - 7.4)},-50.6 Z`} fill="#fff" opacity={0.13} />
      <path d={`M ${f(x - 6.6)},-61.2 L ${f(x - 3.2)},-61.2`} stroke="#fff" strokeWidth={0.9} strokeLinecap="round" opacity={0.35} />
    </g>
  );
  return (
    <g data-part="glasses">
      {lens(-11.2)}
      {lens(11.2)}
      <path d="M -2.4,-57.4 C -1,-59.6 1,-59.6 2.4,-57.4" fill="none" stroke="#2d3138" strokeWidth={1.5} />
      <path d="M 20,-57.8 L 27.5,-59.5 M -20,-57.8 L -27.5,-59.5" fill="none" stroke="#2d3138" strokeWidth={1.4} strokeLinecap="round" />
    </g>
  );
}

function YaelHairBack({ id, c }: { id: string; c: Palette }) {
  return (
    <g data-part="hairBack">
      <path
        d="M -33,-72 C -36,-97 -14,-104 0,-104 C 14,-104 36,-97 33,-72 C 36,-50 40,-24 46,2 C 52,22 54,36 50,44 C 42,48 30,44 24,36 C 20,28 18,10 17,-10 L -17,-10 C -18,10 -20,28 -24,36 C -30,44 -42,48 -50,44 C -54,36 -52,22 -46,2 C -40,-24 -36,-50 -33,-72 Z"
        fill={`url(#${id}-hair)`}
      />
      <g fill="none" stroke={c.hairHi} strokeLinecap="round" opacity={0.28}>
        <path d="M -38,-40 C -41,-10 -44,16 -42,36" strokeWidth={1.3} />
        <path d="M 37,-44 C 40,-14 44,12 45,34" strokeWidth={1.1} />
        <path d="M -31,-60 C -34,-30 -36,0 -33,30" strokeWidth={0.9} />
        <path d="M 30,-56 C 32,-26 34,4 31,30" strokeWidth={0.8} />
      </g>
      <g fill="none" stroke={c.hairDeep} strokeLinecap="round" opacity={0.35}>
        <path d="M -22,-4 C -24,12 -27,26 -30,38" strokeWidth={1.4} />
        <path d="M 22,-4 C 24,12 27,26 30,38" strokeWidth={1.4} />
      </g>
    </g>
  );
}

const YAEL_CAP = 'M -29,-62 C -33,-88 -20,-100 0,-100 C 20,-100 33,-88 29,-62 C 27,-76 20,-83 8,-82 C 0,-81 -6,-78 -12,-76 C -20,-74 -26,-70 -29,-62 Z';

function YaelHairFront({ id, c }: { id: string; c: Palette }) {
  return (
    <g data-part="hairFront">
      {/* the shadow the bangs cast on the forehead */}
      <path d={YAEL_CAP} fill={c.skinDeep} opacity={0.22} transform="translate(0.5 2.2)" />
      <path d={YAEL_CAP} fill={`url(#${id}-hair)`} />
      {/* locks framing the face */}
      <path d="M -29,-62 C -31.5,-52 -31,-40 -27.5,-28 C -26.5,-40 -27,-50 -27,-60 Z" fill={`url(#${id}-hair)`} />
      <path d="M 29,-62 C 31.5,-52 31,-40 28,-30 C 27,-42 27.5,-52 27,-60 Z" fill={`url(#${id}-hair)`} />
      <g fill="none" stroke={c.hairHi} strokeLinecap="round" opacity={0.42}>
        <path d="M -12,-77 C -4,-84 6,-86 16,-82" strokeWidth={1.2} />
        <path d="M -20,-74 C -14,-82 -6,-88 4,-90" strokeWidth={0.9} />
        <path d="M 10,-83 C 18,-80 24,-74 26,-66" strokeWidth={0.8} />
      </g>
    </g>
  );
}

const OMER_CAP = 'M -28.5,-62 C -31,-86 -16,-98 0,-98 C 16,-98 31,-86 28.5,-62 C 26,-72 18,-79.5 0,-80 C -18,-79.5 -26,-72 -28.5,-62 Z';

function OmerHair({ id, c }: { id: string; c: Palette }) {
  const curls = [];
  for (let i = 0; i <= 10; i += 1) {
    const a = Math.PI + (Math.PI * i) / 10;
    const r = 27 + ((i * 5) % 3) * 0.8;
    curls.push({ x: Math.cos(a) * r, y: -72 + Math.sin(a) * r * 0.95, s: 6.4 + ((i * 3) % 4) * 0.5 });
  }
  const inner = [];
  for (let i = 0; i <= 8; i += 1) {
    const a = Math.PI + (Math.PI * i) / 8;
    inner.push({ x: Math.cos(a) * 21, y: -74 + Math.sin(a) * 20, s: 5.2 });
  }
  return (
    <g data-part="hairFront">
      <path d={OMER_CAP} fill={c.skinDeep} opacity={0.3} transform="translate(0.5 2.5)" />
      <path d={OMER_CAP} fill={`url(#${id}-hair)`} />
      <g fill={c.hairDeep}>
        {inner.map((k, i) => (
          <circle key={i} cx={k.x} cy={k.y} r={k.s} />
        ))}
      </g>
      <g fill={`url(#${id}-hair)`}>
        {curls.map((k, i) => (
          <circle key={i} cx={k.x} cy={k.y} r={k.s} />
        ))}
      </g>
      <g fill={c.hairHi} opacity={0.35}>
        {curls.slice(1, 6).map((k, i) => (
          <circle key={i} cx={k.x - 1.6} cy={k.y - 1.8} r={k.s * 0.35} />
        ))}
      </g>
    </g>
  );
}

function OmerBeard({ c }: { c: Palette }) {
  return (
    <g data-part="beard">
      <path
        d="M -27,-50 C -27,-36 -22,-24 -14,-18.5 C -8,-14.5 8,-14.5 14,-18.5 C 22,-24 27,-36 27,-50 C 25,-40 22,-32 16,-28 C 10,-25 -10,-25 -16,-28 C -22,-32 -25,-40 -27,-50 Z"
        fill={c.hairDeep}
        opacity={0.66}
      />
      <path d="M -24,-44 C -23,-34 -18,-26 -11,-22 C -5,-19 5,-19 11,-22 C 18,-26 23,-34 24,-44 C 21,-36 17,-30 12,-27.5 C 7,-25.5 -7,-25.5 -12,-27.5 C -17,-30 -21,-36 -24,-44 Z" fill={c.hair} opacity={0.4} />
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// Body
// ---------------------------------------------------------------------------------------------

/**
 * A hand resting on the desk, seen from above, fingers along +x (flipped with `dir`). One smooth
 * silhouette with grooves between the fingers reads as a hand at this size; separate fingers read
 * as toes.
 */
function Hand({ id, c, x, y, dir, rot = 0, curl = 0.35, pen = false }: { id: string; c: Palette; x: number; y: number; dir: 1 | -1; rot?: number; curl?: number; pen?: boolean }) {
  // Palm 0..14 along x, fingers from 14 to the tips. Curled fingers are shorter and bend down.
  const len = pen ? 6 : 10 - 2.5 * curl;
  const tip = 14 + len;
  const bend = 2.2 * curl;
  const outline = `M 0,-7.4 C 3,-9.2 9,-9.4 13.5,-8.2 L ${f(tip - 1)},${f(-7.2 + bend * 0.4)} C ${f(tip + 1.6)},${f(-6 + bend)} ${f(tip + 1.6)},${f(6.6 + bend)} ${f(tip - 1.5)},${f(7.6 + bend)} L 13.5,8.2 C 9,9.2 3,9 0,7.4 Z`;
  return (
    <g data-part={`hand${dir > 0 ? 'R' : 'L'}`} transform={`translate(${x} ${y}) rotate(${rot}) scale(${dir} 1)`}>
      <ellipse cx={10} cy={8.6} rx={16} ry={3.4} fill="#000" opacity={0.22} />
      <path d={outline} fill={`url(#${id}-hand)`} />
      {/* grooves between the fingers, and the knuckle line */}
      <g fill="none" stroke={c.skinDeep} strokeLinecap="round" strokeWidth={0.9} opacity={0.5}>
        <path d={`M 15.5,-3.6 L ${f(tip - 0.6)},${f(-3.2 + bend * 0.6)}`} />
        <path d={`M 15.5,0.2 L ${f(tip)},${f(0.6 + bend * 0.8)}`} />
        <path d={`M 15.5,4 L ${f(tip - 0.8)},${f(4.4 + bend)}`} />
      </g>
      <path d="M 14,-7.6 C 15,-3 15,3 14.2,7.8" fill="none" stroke={c.skinShade} strokeWidth={1.8} strokeLinecap="round" opacity={0.4} />
      <path d="M 2,-5.6 C 5,-6.8 9,-6.8 12,-5.6" fill="none" stroke={c.skinHi} strokeWidth={1.2} strokeLinecap="round" opacity={0.35} />
      {/* thumb */}
      <g transform={pen ? 'translate(9 -3) rotate(-26)' : 'translate(3 6.2) rotate(40)'}>
        <rect x={-1} y={-2.3} width={9.5} height={4.6} rx={2.3} fill={`url(#${id}-hand)`} />
        <path d="M 7.5,-1.4 C 8.2,0 8.2,0.8 7.5,1.6" fill="none" stroke={c.skinShade} strokeWidth={0.9} strokeLinecap="round" opacity={0.5} />
      </g>
      {pen && (
        <g transform="translate(16 -2) rotate(-40)">
          <rect x={-22} y={-1.4} width={30} height={2.8} rx={1.4} fill="#2b3038" />
          <rect x={-22} y={-1.4} width={30} height={1} rx={0.5} fill="#5b626e" opacity={0.8} />
          <path d="M 8,-1.4 L 12.5,0 L 8,1.4 Z" fill="#b9bec7" />
        </g>
      )}
    </g>
  );
}

const TORSO = 'M -14,2 C -28,4 -44,10 -50,22 C -55,32 -57,62 -58,100 L 58,100 C 57,62 55,32 50,22 C 44,10 28,4 14,2 C 10,8 -10,8 -14,2 Z';

function Body({ id, c, who }: { id: string; c: Palette; who: Who }) {
  return (
    <g data-part="body">
      {/* everything below the desk's far edge is hidden by the desk */}
      <g data-part="torso" clipPath={`url(#${id}-desk)`}>
        <path d={TORSO} fill={`url(#${id}-shirt)`} />
        <path d={TORSO} fill={`url(#${id}-shade)`} opacity={0.5} />
        <ellipse cx={0} cy={6} rx={34} ry={15} fill={`url(#${id}-chest)`} opacity={0.6} />
        <path d="M -15.5,-1 C -8,6 8,6 15.5,-1 C 12,9 -12,9 -15.5,-1 Z" fill={c.shirtDeep} opacity={0.85} />
        <path d="M -44,26 L -58,100" fill="none" stroke={`url(#${id}-shirt)`} strokeWidth={21} strokeLinecap="round" />
        <path d="M 44,26 L 58,100" fill="none" stroke={`url(#${id}-shirt)`} strokeWidth={21} strokeLinecap="round" />
        <path d="M 44,26 L 58,100" fill="none" stroke={c.shirtDeep} strokeWidth={21} strokeLinecap="round" opacity={0.35} />
        <path d="M -44,26 L -58,100" fill="none" stroke={c.shirtDeep} strokeWidth={21} strokeLinecap="round" opacity={0.12} />
        <g fill="none" stroke={c.shirtDeep} strokeLinecap="round" opacity={0.3}>
          <path d="M -18,30 C -14,50 -16,70 -20,92" strokeWidth={1.4} />
          <path d="M 22,34 C 20,52 24,74 28,94" strokeWidth={1.2} />
        </g>
        <path d="M -34,30 C -31,46 -33,66 -37,86" fill="none" stroke={c.shirtHi} strokeWidth={1.6} strokeLinecap="round" opacity={0.25} />
      </g>
      {/* forearms resting on the desk, hands on top */}
      <g data-part="armL">
        <path d="M -60,101 C -52,109 -44,113 -34,113" fill="none" stroke="#000" strokeWidth={18} strokeLinecap="round" opacity={0.12} transform="translate(0 3)" />
        <path d="M -60,100 C -52,108 -44,112 -34,112" fill="none" stroke={`url(#${id}-shirt)`} strokeWidth={18} strokeLinecap="round" />
        <path d="M -37,104 C -34,109 -34,114 -36,119" fill="none" stroke={c.shirtDeep} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
        <Hand id={id} c={c} x={-30} y={111} dir={1} rot={who === 'omer' ? -4 : 3} curl={who === 'omer' ? 0.5 : 0.35} />
      </g>
      <g data-part="armR">
        <path d="M 60,100 C 52,108 44,112 34,112" fill="none" stroke={`url(#${id}-shirt)`} strokeWidth={18} strokeLinecap="round" />
        <path d="M 60,100 C 52,108 44,112 34,112" fill="none" stroke={c.shirtDeep} strokeWidth={18} strokeLinecap="round" opacity={0.3} />
        <path d="M 37,104 C 34,109 34,114 36,119" fill="none" stroke={c.shirtDeep} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
        {who === 'yael' ? <Hand id={id} c={c} x={30} y={110} dir={-1} rot={6} curl={1} pen /> : <Hand id={id} c={c} x={30} y={110} dir={-1} rot={-3} curl={0.55} />}
      </g>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// The host
// ---------------------------------------------------------------------------------------------

export function Host({ who, id }: { who: Who; id: string }) {
  const c = PALETTE[who];
  const yael = who === 'yael';
  return (
    <g data-part="host" data-who={who}>
      <Defs id={id} c={c} />
      <Body id={id} c={c} who={who} />
      {yael && <YaelHairBack id={id} c={c} />}
      {/* neck, darkest right under the chin */}
      <g data-part="neck">
        <rect x={-11.5} y={-28} width={23} height={34} rx={6} fill={`url(#${id}-neck)`} />
        <path d="M -11,-26 C -4,-20 4,-20 11,-26 L 11,-14 C 4,-8 -4,-8 -11,-14 Z" fill={c.skinDeep} opacity={0.35} />
      </g>

      <g data-part="head">
        <ellipse cx={-29} cy={-55} rx={4.6} ry={7.6} fill={c.skinShade} />
        <ellipse cx={29} cy={-55} rx={4.6} ry={7.6} fill={c.skinShade} />
        <path d={FACE[who]} fill={`url(#${id}-skin)`} />
        <path d={FACE[who]} fill={`url(#${id}-shade)`} />
        <ellipse cx={-7} cy={-78} rx={13} ry={7} fill={`url(#${id}-soft)`} />
        <ellipse cx={-15} cy={-49} rx={8} ry={5} fill={`url(#${id}-soft)`} />

        <g data-part="jaw">
          <path d={JAW[who]} fill={`url(#${id}-skin)`} />
          <path d={JAW[who]} fill={`url(#${id}-shade)`} />
          <ellipse cx={-1} cy={-21.5} rx={4.5} ry={1.6} fill={`url(#${id}-soft)`} />
          {!yael && <OmerBeard c={c} />}
        </g>

        <ellipse cx={-16} cy={-42} rx={7.5} ry={4.6} fill={`url(#${id}-blush)`} opacity={yael ? 1 : 0.45} />
        <ellipse cx={16.5} cy={-41.5} rx={7.5} ry={4.6} fill={`url(#${id}-blush)`} opacity={yael ? 0.8 : 0.35} />
        <Nose id={id} c={c} />

        <Eye id={id} c={c} cx={-11.2} cy={-55.6} side={-1} lashes={yael} />
        <Eye id={id} c={c} cx={11.4} cy={-55.2} side={1} lashes={yael} />
        <Brow c={c} cx={-11.4} cy={-67.6} side={-1} heavy={!yael} />
        <Brow c={c} cx={11.6} cy={-67.1} side={1} heavy={!yael} />

        <Mouth id={id} c={c} who={who} />

        {yael ? <YaelHairFront id={id} c={c} /> : <OmerHair id={id} c={c} />}
        {!yael && <Glasses />}
        <Headphones id={id} c={c} />
      </g>
    </g>
  );
}
