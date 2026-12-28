// Design tokens. Warm cream ground, terracotta for actions, one hue per pillar.
// Emitted as CSS custom properties on the app root so every inline style can
// use var(--…) and the whole tree stays re-themable from this file.

export const cssVars = {
  '--ground': '#fff6e9', // cream, behind everything
  '--card': '#fffdf9', // ivory, for long text and grouped rows
  '--fill': '#f7e6d0', // quiet buttons, segmented control
  '--line': '#ecdac3',
  '--text': '#2b1a12',
  '--muted': '#6f5648',
  '--ring': '#a58b79', // empty checkbox
  '--accent': '#b8431c', // buttons, with white text
  '--accent-ink': '#9c3512', // links
  '--bar': 'rgba(255,246,233,.8)', // translucent bars, always with a blur

  '--r-md': '16px',
  '--r-lg': '28px',
};

// tint: card ground. solid: ticks and rings, dark enough for a white mark.
// ink: text on the tint (AA). mid: second tone in the drawings.
const HUES = [
  { tint: '#ffe7b8', mid: '#ffc65c', solid: '#b45f00', ink: '#7a4000' }, // amber
  { tint: '#dcf2f9', mid: '#7fcfe6', solid: '#00799a', ink: '#00546b' }, // water
  { tint: '#ffe5ec', mid: '#ff9db8', solid: '#c82b5b', ink: '#931a40' }, // rose
  { tint: '#ffdccd', mid: '#ffad8a', solid: '#c5411b', ink: '#8c2b0f' }, // terracotta
  { tint: '#e1f4e4', mid: '#8dd29b', solid: '#1f8039', ink: '#125a27' }, // leaf
  { tint: '#e1ebff', mid: '#94b7fb', solid: '#2460d2', ink: '#1646a0' }, // blue
  { tint: '#eee7fd', mid: '#bfa3f2', solid: '#7846ce', ink: '#532a9c' }, // violet
  { tint: '#dcf3ee', mid: '#7fd0bf', solid: '#007c6b', ink: '#00594d' }, // teal
];

// The sleep module: the end of the day, as warm as the rest. White-ish text only.
export const duskVars = {
  '--p-tint': '#ffe3c4',
  '--p-mid': '#f2994f',
  '--p-solid': '#5b2740',
  '--p-ink': '#6d2b45',
  '--dusk-text': '#fff6e9',
  '--dusk-soft': '#f3d3bf',
};

// Spread on any element: everything inside picks up the pillar's hue.
export const pillarVars = (n) => {
  const h = HUES[n - 1];
  return { '--p-tint': h.tint, '--p-mid': h.mid, '--p-solid': h.solid, '--p-ink': h.ink };
};
