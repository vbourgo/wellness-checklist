// Grove design tokens — Sage primary on Sand paper.
// Emitted as CSS custom properties on the app root so every inline style can
// use var(--color-…) and the whole tree stays re-themable from this one object.

export const color = {
  bg: '#e8d9bd',
  surface: '#dbc8a4',
  text: '#201e1d',

  // primary — sage
  accent: '#7a8a5e',
  accent100: '#f0fae1',
  accent200: '#e1eecc',
  accent300: '#ccdbb2',
  accent400: '#aebf92',
  accent500: '#8fa073',
  accent600: '#728157',
  accent700: '#56633f',
  accent800: '#3d472b',
  accent900: '#272e1b',

  // second voice — terracotta
  accent2: '#c67139',
  accent2_100: '#fff2eb',
  accent2_200: '#ffe1d0',
  accent2_300: '#ffc6a5',
  accent2_400: '#f6a06b',
  accent2_500: '#d67f48',
  accent2_600: '#b2622d',
  accent2_700: '#8c491a',
  accent2_800: '#643312',
  accent2_900: '#402310',

  n100: '#f5eee1',
  n200: '#e6dcc7',
  n300: '#dcd3c4',
  n400: '#c0b6a5',
  n500: '#a19786',
  n600: '#82796a',
  n700: '#645c50',
  n800: '#474238',
  n900: '#2e2b25',
};

export const font = {
  heading: '"Caprasimo", system-ui, sans-serif', // weight 400 only, never below ~18px
  body: '"Figtree", system-ui, sans-serif',
};

export const space = { 1: '4.4px', 2: '8.8px', 3: '13.2px', 4: '17.6px', 6: '26.4px', 8: '35.2px' };
export const radius = { sm: '8px', md: '16px', lg: '28px', pill: '999px' };
export const shadow = {
  sm: '0 1px 2px rgba(46,43,37,.14)',
  md: '0 3px 10px rgba(46,43,37,.16)',
  lg: '0 12px 32px rgba(46,43,37,.22)',
};

export const cssVars = {
  '--color-bg': color.bg,
  '--color-surface': color.surface,
  '--color-text': color.text,

  '--color-accent': color.accent,
  '--color-accent-100': color.accent100,
  '--color-accent-200': color.accent200,
  '--color-accent-300': color.accent300,
  '--color-accent-400': color.accent400,
  '--color-accent-500': color.accent500,
  '--color-accent-600': color.accent600,
  '--color-accent-700': color.accent700,
  '--color-accent-800': color.accent800,
  '--color-accent-900': color.accent900,

  '--color-accent-2': color.accent2,
  '--color-accent-2-100': color.accent2_100,
  '--color-accent-2-200': color.accent2_200,
  '--color-accent-2-300': color.accent2_300,
  '--color-accent-2-400': color.accent2_400,
  '--color-accent-2-500': color.accent2_500,
  '--color-accent-2-600': color.accent2_600,
  '--color-accent-2-700': color.accent2_700,
  '--color-accent-2-800': color.accent2_800,
  '--color-accent-2-900': color.accent2_900,

  '--color-neutral-100': color.n100,
  '--color-neutral-200': color.n200,
  '--color-neutral-300': color.n300,
  '--color-neutral-400': color.n400,
  '--color-neutral-500': color.n500,
  '--color-neutral-600': color.n600,
  '--color-neutral-700': color.n700,
  '--color-neutral-800': color.n800,
  '--color-neutral-900': color.n900,

  '--font-heading': font.heading,
  '--font-body': font.body,

  '--space-1': space[1],
  '--space-2': space[2],
  '--space-3': space[3],
  '--space-4': space[4],
  '--space-6': space[6],
  '--space-8': space[8],

  '--radius-sm': radius.sm,
  '--radius-md': radius.md,
  '--radius-lg': radius.lg,

  '--shadow-sm': shadow.sm,
  '--shadow-md': shadow.md,
  '--shadow-lg': shadow.lg,
};

// Shared inline-style helpers — the three shapes that repeat everywhere.
export const pillFilled = {
  border: 'none',
  background: 'var(--color-accent)',
  color: 'var(--color-neutral-100)',
  borderRadius: '999px',
  padding: '14px 26px',
  fontSize: 15,
  fontWeight: 700,
  fontFamily: 'inherit',
  textDecoration: 'none',
  cursor: 'pointer',
  display: 'inline-block',
};

export const pillOutline = {
  border: '1.5px solid var(--color-neutral-400)',
  background: 'transparent',
  color: 'var(--color-neutral-800)',
  borderRadius: '999px',
  padding: '14px 24px',
  fontSize: 15,
  fontWeight: 600,
  fontFamily: 'inherit',
  textDecoration: 'none',
  cursor: 'pointer',
  display: 'inline-block',
};

export const kicker = {
  fontSize: 13,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  fontWeight: 600,
  color: 'var(--color-accent-700)',
};
