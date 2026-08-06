import { useIsNarrow } from '../lib/useMedia.js';
import { filledLink, page } from './webUi.js';

const linkStyle = (active) => ({
  fontSize: 14.5,
  fontWeight: active ? 700 : 600,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  background: 'transparent',
  border: 'none',
  padding: 0,
  fontFamily: 'inherit',
  cursor: 'pointer',
  color: active ? 'var(--color-accent-800)' : 'var(--color-accent-700)',
});

// One nav for every page on the site. Anchor links jump home first when you
// are not on the landing.
export function SiteNav({ t, lang, setLang, route, navigate, onEnterApp }) {
  const narrow = useIsNarrow();
  const items = [
    { label: t.nav.programme, route: '', anchor: 'program' },
    { label: t.nav.science, route: '', anchor: 'science' },
    { label: t.nav.blog, route: 'blog' },
    { label: t.nav.pricing, route: 'pricing' },
  ];

  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'clamp(14px,2.6vw,30px)',
        padding: '22px 0',
        flexWrap: 'wrap',
      }}
    >
      <button
        type="button"
        onClick={() => navigate('')}
        style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 400,
          fontSize: 23,
          marginRight: 'auto',
          background: 'transparent',
          border: 'none',
          padding: 0,
          color: 'var(--color-text)',
          cursor: 'pointer',
        }}
      >
        tinywell
      </button>

      {!narrow &&
        items.map((it) => (
          <button
            key={it.label}
            type="button"
            onClick={() => navigate(it.route, it.anchor)}
            style={linkStyle(route === it.route && !it.anchor)}
          >
            {it.label}
          </button>
        ))}

      <div style={{ display: 'flex', gap: 4 }}>
        {['en', 'fr'].map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            style={{
              border: 'none',
              background: lang === l ? 'var(--color-neutral-200)' : 'transparent',
              color: lang === l ? 'var(--color-neutral-800)' : 'var(--color-neutral-600)',
              borderRadius: 999,
              padding: '7px 12px',
              fontSize: 12.5,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              fontFamily: 'inherit',
              cursor: 'pointer',
            }}
          >
            {l}
          </button>
        ))}
      </div>

      <button type="button" onClick={onEnterApp} style={{ ...filledLink, padding: '11px 20px', fontSize: 14 }}>
        {t.nav.start}
      </button>
    </nav>
  );
}

export function SiteFooter({ t, navigate, children }) {
  const links = [
    { label: t.nav.programme, route: '', anchor: 'program' },
    { label: t.nav.science, route: '', anchor: 'science' },
    { label: t.nav.blog, route: 'blog' },
    { label: t.nav.pricing, route: 'pricing' },
    { label: t.nav.faq, route: 'faq' },
  ];
  return (
    <footer
      style={{
        ...page,
        padding: '56px clamp(20px,5vw,72px)',
        fontSize: 13,
        lineHeight: 1.75,
        color: 'var(--color-neutral-600)',
      }}
    >
      {children}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '14px 26px',
          paddingBottom: 20,
          borderBottom: '1.5px solid var(--color-neutral-300)',
          marginBottom: 20,
        }}
      >
        {links.map((l) => (
          <button
            key={l.label}
            type="button"
            onClick={() => navigate(l.route, l.anchor)}
            style={{ ...linkStyle(false), fontSize: 14 }}
          >
            {l.label}
          </button>
        ))}
      </div>
      {t.footer}
    </footer>
  );
}
