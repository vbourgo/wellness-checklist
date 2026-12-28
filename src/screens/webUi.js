// Shared site styles.
export const GUTTER = 'clamp(20px, 5vw, 56px)';
export const page = { maxWidth: 1160, margin: '0 auto', padding: `0 ${GUTTER}` };
export const narrow = { ...page, maxWidth: 860 };

export const pageTitle = { fontWeight: 700, fontSize: 'clamp(40px, 6vw, 68px)', lineHeight: 1.05, letterSpacing: '-0.04em', margin: 0 };
export const sectionTitle = { fontWeight: 700, fontSize: 'clamp(30px, 4vw, 48px)', lineHeight: 1.08, letterSpacing: '-0.035em', margin: 0 };
export const lead = { fontSize: 'clamp(19px, 1.8vw, 23px)', lineHeight: 1.45, letterSpacing: '-0.01em', color: 'var(--muted)', margin: 0 };
