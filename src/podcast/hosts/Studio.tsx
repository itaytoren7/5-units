/**
 * The room: a dark, soft wall with acoustic panels, a warm desk lamp at the upper left that lights
 * everything, an ON AIR sign, the desk and what is on it. The hosts are drawn between `Studio`
 * (behind them) and `DeskFront` (in front of them).
 */

export const SCENE = { width: 480, height: 320, deskY: 250 } as const;

export function Studio({ id, onAir }: { id: string; onAir: boolean }) {
  const panels = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 7; col += 1) {
      panels.push({ x: 12 + col * 68, y: 64 + row * 68 });
    }
  }
  return (
    <g data-part="studio">
      <defs>
        <linearGradient id={`${id}-wall`} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={480} y2={250}>
          <stop offset="0" stopColor="#45424c" />
          <stop offset="0.5" stopColor="#2f2d36" />
          <stop offset="1" stopColor="#1f1e25" />
        </linearGradient>
        <radialGradient id={`${id}-lampGlow`} gradientUnits="userSpaceOnUse" cx={72} cy={150} r={300}>
          <stop offset="0" stopColor="#ffb469" stopOpacity="0.34" />
          <stop offset="0.35" stopColor="#ffa959" stopOpacity="0.14" />
          <stop offset="1" stopColor="#ff9d4a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-lampCore`} gradientUnits="userSpaceOnUse" cx={70} cy={150} r={60}>
          <stop offset="0" stopColor="#ffd9a6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd9a6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-panel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f3d47" />
          <stop offset="1" stopColor="#2a2930" />
        </linearGradient>
        <radialGradient id={`${id}-onAirGlow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ff3b30" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#ff3b30" stopOpacity="0.12" />
          <stop offset="1" stopColor="#ff3b30" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-deskTop`} gradientUnits="userSpaceOnUse" x1={0} y1={250} x2={480} y2={300}>
          <stop offset="0" stopColor="#7a5238" />
          <stop offset="0.45" stopColor="#5a3a27" />
          <stop offset="1" stopColor="#3b2518" />
        </linearGradient>
        <linearGradient id={`${id}-deskFront`} gradientUnits="userSpaceOnUse" x1={0} y1={296} x2={0} y2={320}>
          <stop offset="0" stopColor="#2e1c12" />
          <stop offset="1" stopColor="#1c110a" />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={480} height={250} fill={`url(#${id}-wall)`} />
      <g fill={`url(#${id}-panel)`}>
        {panels.map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <rect width={56} height={56} rx={5} />
            <g fill="#232229" opacity={0.75}>
              <rect x={5} y={14} width={46} height={3.5} rx={1.75} />
              <rect x={5} y={30} width={46} height={3.5} rx={1.75} />
              <rect x={5} y={46} width={46} height={3.5} rx={1.75} />
            </g>
            <rect x={1} y={1} width={54} height={2} rx={1} fill="#fff" opacity={0.05} />
          </g>
        ))}
      </g>
      {/* the lamp's light on the wall */}
      <rect x={0} y={0} width={480} height={250} fill={`url(#${id}-lampGlow)`} />
      <rect x={0} y={60} width={200} height={190} fill={`url(#${id}-lampCore)`} />

      {/* ON AIR */}
      <g data-part="onAir" data-on={onAir ? 'true' : undefined} transform="translate(240 34)">
        <ellipse cx={0} cy={0} rx={86} ry={34} fill={`url(#${id}-onAirGlow)`} className="hs-onair-glow" />
        <rect x={-46} y={-14} width={92} height={28} rx={6} fill="#17171c" stroke="#2f2f38" strokeWidth={1.2} />
        <rect x={-42} y={-10} width={84} height={20} rx={4} fill="#0e0e12" />
        <text x={0} y={5.4} textAnchor="middle" className="hs-onair-text" fontSize={14.5} fontWeight={800} letterSpacing={1.8}>
          ON AIR
        </text>
      </g>

      {/* the desk's top, between the hosts and the wall */}
      <rect x={0} y={250} width={480} height={46} fill={`url(#${id}-deskTop)`} />
      <rect x={0} y={250} width={480} height={1.5} fill="#a27656" opacity={0.6} />
    </g>
  );
}

function Mic({ x, dir, on }: { x: number; dir: 1 | -1; on: boolean }) {
  // The arm rises from the desk and leans the microphone toward the host's mouth.
  const headX = x - dir * 22;
  const headY = 116;
  return (
    <g data-part={`mic${dir > 0 ? 'R' : 'L'}`} data-on={on ? 'true' : undefined}>
      <ellipse cx={x} cy={254} rx={11} ry={3} fill="#1b1d22" />
      <ellipse cx={x} cy={253} rx={9} ry={2.2} fill="#2c2f36" />
      <path d={`M ${x},253 L ${x - dir * 4},200 L ${headX + dir * 4},${headY + 10}`} fill="none" stroke="#2a2d34" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${x},253 L ${x - dir * 4},200 L ${headX + dir * 4},${headY + 10}`} fill="none" stroke="#50545d" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
      <circle cx={x - dir * 4} cy={200} r={3.4} fill="#3a3e46" />
      <g transform={`translate(${headX} ${headY}) rotate(${-dir * 28})`}>
        <rect x={-6} y={-13} width={12} height={26} rx={6} fill="#2b2e35" />
        <rect x={-6} y={-13} width={12} height={12} rx={6} fill="#4a4e57" />
        <g stroke="#1b1d22" strokeWidth={0.8} opacity={0.8}>
          <line x1={-4} y1={-9} x2={4} y2={-9} />
          <line x1={-5} y1={-6} x2={5} y2={-6} />
          <line x1={-5} y1={-3} x2={5} y2={-3} />
        </g>
        <circle cx={0} cy={7} r={1.5} className="hs-mic-light" />
      </g>
      {/* pop filter in front of the microphone */}
      <g transform={`translate(${headX - dir * 15} ${headY - 2})`}>
        <circle r={12.5} fill="#000" opacity={0.3} />
        <circle r={12.5} fill="#9aa3b0" fillOpacity={0.14} stroke="#1f2228" strokeWidth={2.2} />
        <g stroke="#cfd6e0" strokeWidth={0.5} opacity={0.35}>
          {[-8, -4, 0, 4, 8].map((v) => (
            <line key={`v${v}`} x1={v} y1={-11.5} x2={v} y2={11.5} />
          ))}
          {[-8, -4, 0, 4, 8].map((v) => (
            <line key={`h${v}`} x1={-11.5} y1={v} x2={11.5} y2={v} />
          ))}
        </g>
      </g>
    </g>
  );
}

function Lamp() {
  return (
    <g data-part="lamp">
      <ellipse cx={30} cy={256} rx={15} ry={4} fill="#000" opacity={0.35} />
      <ellipse cx={30} cy={253.5} rx={14} ry={4} fill="#2a2d33" />
      <ellipse cx={30} cy={252.5} rx={11} ry={2.6} fill="#3d4148" />
      <path d="M 30,252 L 27,182 L 50,146" fill="none" stroke="#2a2d33" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 30,252 L 27,182 L 50,146" fill="none" stroke="#5a5f68" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
      <circle cx={27} cy={182} r={3.6} fill="#3d4148" />
      {/* the shade, open toward the hosts */}
      <g transform="translate(50 146) rotate(34)">
        <path d="M -12,-10 L 12,-10 L 20,16 L -20,16 Z" fill="#2a2d33" />
        <path d="M -12,-10 L 12,-10 L 20,16 L -20,16 Z" fill="#5c6069" opacity={0.35} />
        <path d="M -20,16 L 20,16 L 18,20 L -18,20 Z" fill="#ffd9a3" />
        <ellipse cx={0} cy={18} rx={19} ry={3.5} fill="#ffe6bf" opacity={0.9} />
      </g>
    </g>
  );
}

export function DeskFront({ id, onAir, speaker }: { id: string; onAir: boolean; speaker: 'yael' | 'omer' | null }) {
  return (
    <g data-part="deskFront">
      <defs>
        <linearGradient id={`${id}-mug`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f2eadf" />
          <stop offset="0.55" stopColor="#d9cfc2" />
          <stop offset="1" stopColor="#a8998a" />
        </linearGradient>
      </defs>
      <Lamp />
      <Mic x={222} dir={1} on={onAir && speaker === 'omer'} />
      <Mic x={258} dir={-1} on={onAir && speaker === 'yael'} />

      {/* notepad in front of Yael, and the mug beside her */}
      <g transform="translate(300 262) rotate(-7)">
        <rect x={-2} y={2} width={44} height={30} rx={2} fill="#000" opacity={0.25} />
        <rect width={44} height={30} rx={2} fill="#f1ece2" />
        <g stroke="#b9b3a7" strokeWidth={0.7}>
          <line x1={5} y1={8} x2={39} y2={8} />
          <line x1={5} y1={14} x2={39} y2={14} />
          <line x1={5} y1={20} x2={39} y2={20} />
          <line x1={5} y1={26} x2={28} y2={26} />
        </g>
        <path d="M 8,9.5 C 12,7 16,12 20,9 C 23,7.5 26,10 30,8.5" fill="none" stroke="#3b4a9a" strokeWidth={0.8} opacity={0.7} />
      </g>
      <g transform="translate(432 262)">
        <ellipse cx={4} cy={26} rx={17} ry={4} fill="#000" opacity={0.3} />
        <path d="M 12,6 C 20,5 22,13 20,18 C 18,22 14,23 12,22" fill="none" stroke="#cfc5b8" strokeWidth={3.4} strokeLinecap="round" />
        <rect x={-11} y={0} width={23} height={26} rx={3.5} fill={`url(#${id}-mug)`} />
        <ellipse cx={0.5} cy={0.5} rx={11.5} ry={3} fill="#e9e2d7" />
        <ellipse cx={0.5} cy={0.8} rx={9.5} ry={2.2} fill="#4a2e1c" />
        <g fill="none" stroke="#fff" strokeWidth={1.1} strokeLinecap="round" opacity={0.18}>
          <path d="M -3,-4 C -1,-8 -5,-11 -3,-15" />
          <path d="M 3,-3 C 5,-7 1,-10 3,-14" />
        </g>
      </g>

      {/* the desk's front face, with each host's name */}
      <rect x={0} y={296} width={480} height={24} fill={`url(#${id}-deskFront)`} />
      <rect x={0} y={296} width={480} height={1.2} fill="#000" opacity={0.5} />
      <g className="hs-plates">
        <g data-part="plateL" data-on={speaker === 'omer' ? 'true' : undefined} transform="translate(135 308)">
          <rect x={-26} y={-8} width={52} height={16} rx={3} />
          <text x={0} y={4} textAnchor="middle" direction="rtl" fontSize={10.5} fontWeight={700}>
            עומר
          </text>
        </g>
        <g data-part="plateR" data-on={speaker === 'yael' ? 'true' : undefined} transform="translate(345 308)">
          <rect x={-26} y={-8} width={52} height={16} rx={3} />
          <text x={0} y={4} textAnchor="middle" direction="rtl" fontSize={10.5} fontWeight={700}>
            יעל
          </text>
        </g>
      </g>
    </g>
  );
}
