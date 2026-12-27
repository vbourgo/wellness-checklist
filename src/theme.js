// Design tokens. Neutral ground, one blue for actions, one hue per pillar.
// Emitted as CSS custom properties on the app root so every inline style can
// use var(--…) and the whole tree stays re-themable from this file.

export const cssVars = {
  '--bg': '#ffffff',
  '--ground': '#f5f5f7', // page behind white cards
  '--card': '#ffffff',
  '--fill': '#e9e9ed', // quiet buttons, segmented control
  '--line': '#dcdce1',
  '--text': '#1d1d1f',
  '--muted': '#5f5f66',
  '--ring': '#c4c4cb', // empty checkbox
  '--blue': '#0068d1',
  '--blue-ink': '#0058b3',
  '--bar': 'rgba(255,255,255,.78)', // translucent bars, always with a blur

  '--r-md': '16px',
  '--r-lg': '28px',
};

// tint: card ground. solid: ticks and rings, dark enough for a white mark.
// ink: text on the tint (AA). mid: second tone in the drawings.
const HUES = [
  { tint: '#fff0d2', mid: '#ffc65c', solid: '#b45f00', ink: '#7a4000' }, // amber
  { tint: '#dcf2f9', mid: '#7fcfe6', solid: '#00799a', ink: '#00546b' }, // water
  { tint: '#ffe5ec', mid: '#ff9db8', solid: '#c82b5b', ink: '#931a40' }, // rose
  { tint: '#ffe8de', mid: '#ffad8a', solid: '#c5411b', ink: '#8c2b0f' }, // terracotta
  { tint: '#e1f4e4', mid: '#8dd29b', solid: '#1f8039', ink: '#125a27' }, // leaf
  { tint: '#e1ebff', mid: '#94b7fb', solid: '#2460d2', ink: '#1646a0' }, // blue
  { tint: '#eee7fd', mid: '#bfa3f2', solid: '#7846ce', ink: '#532a9c' }, // violet
  { tint: '#dcf3ee', mid: '#7fd0bf', solid: '#007c6b', ink: '#00594d' }, // teal
];

// Spread on any element: everything inside picks up the pillar's hue.
export const pillarVars = (n) => {
  const h = HUES[n - 1];
  return { '--p-tint': h.tint, '--p-mid': h.mid, '--p-solid': h.solid, '--p-ink': h.ink };
};
