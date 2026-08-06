// Lucide glyphs, inlined. stroke-width 2.75, no fills.

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function Check({ size = 15, color = '#fff' }) {
  return (
    <svg width={size} height={size} {...base} stroke={color} style={{ display: 'block' }}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Lock({ size = 18 }) {
  return (
    <svg width={size} height={size} {...base} style={{ display: 'block' }}>
      <rect width="18" height="11" x="3" y="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export function ChevronRight({ size = 18, color = 'var(--color-neutral-500)' }) {
  return (
    <svg width={size} height={size} {...base} style={{ display: 'block', color, flex: 'none' }}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
