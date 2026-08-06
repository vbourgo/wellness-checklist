// Shared web-side styles: the page gutter, the two pill shapes and the
// section kicker, used by the landing and by the Pricing / Blog / FAQ pages.

export const page = { maxWidth: 1200, margin: '0 auto', padding: '0 clamp(20px,5vw,72px)' };

export const filledLink = {
  border: 'none',
  background: 'var(--color-accent)',
  color: 'var(--color-neutral-100)',
  borderRadius: 999,
  padding: '14px 26px',
  fontSize: 15,
  fontWeight: 700,
  fontFamily: 'inherit',
  textDecoration: 'none',
  cursor: 'pointer',
  display: 'inline-block',
};

export const outlineLink = {
  border: '1.5px solid var(--color-neutral-400)',
  background: 'transparent',
  color: 'var(--color-neutral-800)',
  borderRadius: 999,
  padding: '14px 24px',
  fontSize: 15,
  fontWeight: 600,
  fontFamily: 'inherit',
  textDecoration: 'none',
  cursor: 'pointer',
  display: 'inline-block',
};

export const sectionKicker = {
  fontSize: 13,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  fontWeight: 600,
  color: 'var(--color-accent-700)',
  marginBottom: 18,
};

export const pageTitle = {
  fontFamily: 'var(--font-heading)',
  fontWeight: 400,
  fontSize: 'clamp(34px,4.4vw,56px)',
  lineHeight: 1.12,
  letterSpacing: '-0.02em',
  margin: '0 0 18px',
  maxWidth: '20ch',
};

export const lead = {
  fontSize: 17,
  lineHeight: 1.7,
  color: 'var(--color-neutral-700)',
  margin: 0,
  maxWidth: '58ch',
};
