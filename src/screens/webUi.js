// Shared site styles: the page gutter, titles and the two button shapes.
import { filled, ghost } from '../app/ui.jsx';

export const page = { maxWidth: 1160, margin: '0 auto', padding: '0 clamp(20px,5vw,56px)' };

export const primary = { ...filled, minHeight: 52, padding: '12px 26px', fontSize: 17 };
export const secondary = { ...ghost, minHeight: 52, padding: '12px 24px', fontSize: 17 };

export const pageTitle = {
  fontWeight: 800,
  fontSize: 'clamp(36px,4.8vw,60px)',
  lineHeight: 1.06,
  letterSpacing: '-0.035em',
  margin: '0 0 18px',
  maxWidth: '18ch',
};

export const sectionTitle = {
  fontWeight: 800,
  fontSize: 'clamp(28px,3.4vw,42px)',
  lineHeight: 1.12,
  letterSpacing: '-0.03em',
  margin: '0 0 14px',
};

export const lead = {
  fontSize: 18,
  lineHeight: 1.6,
  color: 'var(--color-neutral-700)',
  margin: 0,
  maxWidth: '56ch',
};
