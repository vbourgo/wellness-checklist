// Morning tokens: clear sky, ink blue text, one sun.
// Emitted as CSS custom properties on the app root so every inline style can
// use var(--color-…) and the whole tree stays re-themable from this one object.
// Blue carries text and actions. Yellow is only ever a fill, with ink on top.

export const color = {
  bg: '#f3f9fe',
  surface: '#e3f1fc',
  text: '#10243a',

  // primary: sky, deep enough at the base for white text
  accent: '#0b62b8',
  accent100: '#eaf5fe',
  accent200: '#cfe8fb',
  accent300: '#a6d3f6',
  accent400: '#68b0ea',
  accent500: '#358bd8',
  accent600: '#0b62b8',
  accent700: '#0a549e',
  accent800: '#0a4178',
  accent900: '#0b2d52',

  // second voice: sun, fills only up to 500
  accent2: '#ffca3a',
  accent2_100: '#fff6da',
  accent2_200: '#ffeaae',
  accent2_300: '#ffdf85',
  accent2_400: '#ffd45e',
  accent2_500: '#ffca3a',
  accent2_600: '#a87400',
  accent2_700: '#7a5300',
  accent2_800: '#583c00',
  accent2_900: '#3b2800',

  n100: '#ffffff',
  n200: '#e4edf5',
  n300: '#cddbe8',
  n400: '#7d92a8',
  n500: '#667c93',
  n600: '#506479',
  n700: '#3c4f64',
  n800: '#26384c',
  n900: '#14263a',
};

export const font = {
  heading: '"Onest", system-ui, sans-serif',
  body: '"Onest", system-ui, sans-serif',
};

export const space = { 1: '4.4px', 2: '8.8px', 3: '13.2px', 4: '17.6px', 6: '26.4px', 8: '35.2px' };
export const radius = { sm: '8px', md: '12px', lg: '20px' };
export const shadow = {
  sm: '0 1px 2px rgba(16,60,110,.10)',
  md: '0 3px 10px rgba(16,60,110,.12)',
  lg: '0 12px 32px rgba(16,60,110,.16)',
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
