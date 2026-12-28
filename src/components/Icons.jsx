// Lucide glyphs, inlined. No fills.

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const glyph = (paths) =>
  function Glyph({ size = 18, color }) {
    return (
      <svg width={size} height={size} {...base} style={{ display: 'block', flex: 'none', color }}>
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    );
  };

export const Check = glyph(['M20 6 9 17l-5-5']);
export const ChevronRight = glyph(['m9 18 6-6-6-6']);
export const ChevronDown = glyph(['m6 9 6 6 6-6']);
export const ChevronLeft = glyph(['m15 18-6-6 6-6']);
