// One drawing per pillar, all from the same kit: flat round shapes in the
// pillar's three tones. Colours come from pillarVars() on a parent.
const S = 'var(--p-solid)';
const M = 'var(--p-mid)';
const W = '#ffffff';
const line = { fill: 'none', stroke: S, strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round' };

const ART = [
  // Sunrise over two hills
  <>
    <circle cx="120" cy="92" r="46" fill={M} />
    <path d="M120 18v14M56 44l9 10M184 44l-9 10" {...line} />
    <path d="M12 180a12 12 0 0 1-11-17C26 122 78 110 122 134s84 30 103 13a9 9 0 0 1 15 7v14a12 12 0 0 1-12 12Z" fill={S} />
    <path d="M12 180a12 12 0 0 1-10-6c44-24 90-20 130-6 38 14 72 12 108-3a12 12 0 0 1-12 15Z" fill={W} opacity=".55" />
  </>,
  // A drop and its ripples
  <>
    <ellipse cx="120" cy="142" rx="92" ry="24" fill={W} opacity=".7" />
    <ellipse cx="120" cy="142" rx="58" ry="14" fill={M} />
    <path d="M120 18c26 34 42 55 42 78a42 42 0 0 1-84 0c0-23 16-44 42-78Z" fill={S} />
    <path d="M98 98a22 22 0 0 0 16 21" {...line} stroke={W} />
  </>,
  // A letter coming out of its envelope
  <>
    <rect x="66" y="16" width="108" height="104" rx="12" fill={W} />
    <path d="M86 42h52M86 60h68" {...line} stroke={M} />
    <path d="M46 78a14 14 0 0 1 14-14h6v30l54 34 54-34V64h6a14 14 0 0 1 14 14v72a14 14 0 0 1-14 14H60a14 14 0 0 1-14-14Z" fill={S} />
    <path d="m50 158 50-42M190 158l-50-42" {...line} stroke={M} strokeWidth="5" />
  </>,
  // Two people talking
  <>
    <path d="M44 28h92a22 22 0 0 1 22 22v36a22 22 0 0 1-22 22H84l-28 24v-24H44a22 22 0 0 1-22-22V50a22 22 0 0 1 22-22Z" fill={S} />
    <path d="M114 70h82a22 22 0 0 1 22 22v30a22 22 0 0 1-22 22h-8v24l-28-24h-46a22 22 0 0 1-22-22V92a22 22 0 0 1 22-22Z" fill={M} />
    <path d="M52 58h52M52 78h26" {...line} stroke={W} />
    <circle cx="132" cy="107" r="6" fill={S} />
    <circle cx="156" cy="107" r="6" fill={S} />
    <circle cx="180" cy="107" r="6" fill={S} />
  </>,
  // A quiet clearing
  <>
    <circle cx="186" cy="44" r="20" fill={W} />
    <path d="M62 160v-54M170 160v-34M116 160V92" {...line} />
    <ellipse cx="62" cy="84" rx="32" ry="40" fill={M} />
    <ellipse cx="170" cy="106" rx="26" ry="32" fill={M} />
    <ellipse cx="116" cy="66" rx="38" ry="48" fill={S} />
    <path d="M18 160h204" {...line} />
  </>,
  // A ball bouncing forward
  <>
    <path d="M18 158h204" {...line} stroke={M} />
    <path d="M22 150C30 60 78 60 86 150c6-64 46-64 54 0 4-30 14-54 34-66" {...line} strokeDasharray="1 15" />
    <circle cx="190" cy="64" r="30" fill={S} />
    <path d="M178 52a17 17 0 0 1 13-7" {...line} stroke={W} strokeWidth="6" />
  </>,
  // A heart held inside another
  <>
    <path d="M120 164C70 132 40 104 40 70a40 40 0 0 1 80-10 40 40 0 0 1 80 10c0 34-30 62-80 94Z" fill={M} />
    <path d="M120 136c-28-18-46-34-46-54a23 23 0 0 1 46-6 23 23 0 0 1 46 6c0 20-18 36-46 54Z" fill={S} />
  </>,
  // Stones stacked one by one
  <>
    <ellipse cx="120" cy="146" rx="74" ry="20" fill={S} />
    <ellipse cx="116" cy="110" rx="54" ry="18" fill={M} />
    <ellipse cx="124" cy="77" rx="40" ry="16" fill={S} />
    <ellipse cx="118" cy="48" rx="26" ry="13" fill={W} />
    <ellipse cx="122" cy="26" rx="14" ry="9" fill={M} />
  </>,
];

export default function PillarArt({ n, style }) {
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true" style={{ display: 'block', width: '100%', height: 'auto', ...style }}>
      {ART[n - 1]}
    </svg>
  );
}
