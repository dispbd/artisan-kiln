import type { TileId } from '@/lib/tiles';
import { TILE_MAP } from '@/lib/tiles';

interface Props {
  tileId: TileId;
  size?: number;
  className?: string;
}

function WavePattern() {
  return (
    <>
      <path
        d="M0 28 Q15 16 30 28 Q45 40 60 28 Q75 16 90 28 Q105 40 120 28"
        stroke="rgba(120,190,255,0.65)"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M0 50 Q15 38 30 50 Q45 62 60 50 Q75 38 90 50 Q105 62 120 50"
        stroke="rgba(120,190,255,0.5)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M0 72 Q15 60 30 72 Q45 84 60 72 Q75 60 90 72 Q105 84 120 72"
        stroke="rgba(80,160,230,0.4)"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M0 94 Q15 82 30 94 Q45 106 60 94 Q75 82 90 94 Q105 106 120 94"
        stroke="rgba(80,160,230,0.3)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

function FernPattern() {
  return (
    <>
      <line
        x1="60" y1="105" x2="60" y2="18"
        stroke="rgba(120,220,140,0.6)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse cx="42" cy="44" rx="17" ry="6" fill="rgba(100,200,120,0.55)" transform="rotate(-40 42 44)" />
      <ellipse cx="38" cy="64" rx="17" ry="6" fill="rgba(100,200,120,0.52)" transform="rotate(-35 38 64)" />
      <ellipse cx="40" cy="84" rx="15" ry="5" fill="rgba(80,180,100,0.46)" transform="rotate(-28 40 84)" />
      <ellipse cx="78" cy="44" rx="17" ry="6" fill="rgba(100,200,120,0.55)" transform="rotate(40 78 44)" />
      <ellipse cx="82" cy="64" rx="17" ry="6" fill="rgba(100,200,120,0.52)" transform="rotate(35 82 64)" />
      <ellipse cx="80" cy="84" rx="15" ry="5" fill="rgba(80,180,100,0.46)" transform="rotate(28 80 84)" />
    </>
  );
}

function DotPattern() {
  const dots: [number, number, number, number][] = [
    [22, 22, 10, 0.7],
    [62, 18,  7, 0.5],
    [98, 26,  9, 0.65],
    [14, 58,  7, 0.5],
    [50, 56, 12, 0.72],
    [88, 52,  8, 0.58],
    [28, 94,  9, 0.65],
    [68, 90,  7, 0.5],
    [104, 88, 10, 0.7],
  ];
  return (
    <>
      {dots.map(([cx, cy, r, opacity], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={`rgba(220,130,80,${opacity})`} />
      ))}
    </>
  );
}

function StarPattern() {
  const star = (cx: number, cy: number, r: number): string => {
    const points: string[] = [];
    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      const radius = i % 2 === 0 ? r : r * 0.42;
      points.push(`${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`);
    }
    return points.join(' ');
  };
  return (
    <>
      <polygon points={star(60, 56, 38)} fill="rgba(255,215,60,0.72)" />
      <polygon points={star(20, 20, 12)} fill="rgba(255,215,60,0.4)" />
      <polygon points={star(100, 25, 10)} fill="rgba(255,215,60,0.35)" />
      <polygon points={star(15, 96, 9)}  fill="rgba(255,215,60,0.3)" />
      <polygon points={star(105, 95, 11)} fill="rgba(255,215,60,0.38)" />
    </>
  );
}

export default function TileIcon({ tileId, size, className }: Props) {
  const tile = TILE_MAP[tileId];
  return (
    <svg
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      className={className}
      aria-label={tile.name}
    >
      <rect width="120" height="120" fill={tile.bgColor} />
      {tileId === 'ocean-wave'     && <WavePattern />}
      {tileId === 'forest-fern'    && <FernPattern />}
      {tileId === 'terracotta-dot' && <DotPattern />}
      {tileId === 'yellow-star'    && <StarPattern />}
    </svg>
  );
}
