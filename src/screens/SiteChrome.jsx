import { SUPPORT_URL } from '../config.js';
import { LangSwitch, filled } from '../app/ui.jsx';
import { useIsPhone } from '../lib/useMedia.js';
import { page } from './webUi.js';

const link = (active) => ({
  fontSize: 16,
  fontWeight: active ? 700 : 500,
  whiteSpace: 'nowrap',
  background: 'transparent',
  border: 'none',
  padding: '10px 0',
  cursor: 'pointer',
  color: active ? 'var(--color-text)' : 'var(--color-neutral-800)',
});

const itemsFor = (t) => [
  { label: t.nav.programme, route: '', anchor: 'program' },
  { label: t.nav.science, route: '', anchor: 'science' },
  { label: t.nav.blog, route: 'blog' },
  { label: t.nav.faq, route: 'faq' },
];

// One nav for every page on the site. Anchor links jump home first when you
// are not on the landing. On a phone the links live in the footer.
export function SiteNav({ t, lang, setLang, route, navigate, onEnterApp }) {
  const phone = useIsPhone();
  return (
    <nav aria-label={t.nav.label} style={{ display: 'flex', alignItems: 'center', gap: 'clamp(10px,2.4vw,30px)', padding: '16px 0' }}>
      <button
        type="button"
        onClick={() => navigate('')}
        style={{ ...link(true), fontWeight: 800, fontSize: 24, letterSpacing: '-0.03em', marginRight: 'auto' }}
      >
        tinywell
      </button>
      {!phone &&
        itemsFor(t).map((it) => (
          <button key={it.label} type="button" onClick={() => navigate(it.route, it.anchor)} style={link(route === it.route && !it.anchor)}>
            {it.label}
          </button>
        ))}
      <LangSwitch lang={lang} setLang={setLang} label={t.app.language} />
      <button type="button" onClick={onEnterApp} style={{ ...filled, whiteSpace: 'nowrap' }}>
        {t.nav.start}
      </button>
    </nav>
  );
}

export function SiteFooter({ t, navigate }) {
  return (
    <footer style={{ ...page, paddingTop: 28, paddingBottom: 44 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 28px', paddingTop: 22, borderTop: '1.5px solid var(--color-neutral-300)' }}>
        {itemsFor(t).map((l) => (
          <button key={l.label} type="button" onClick={() => navigate(l.route, l.anchor)} style={link(false)}>
            {l.label}
          </button>
        ))}
        {SUPPORT_URL && (
          <a href={SUPPORT_URL} target="_blank" rel="noreferrer" style={{ ...link(false), textDecoration: 'none' }}>
            {t.nav.support}
          </a>
        )}
      </div>
      <p style={{ fontSize: 15, color: 'var(--color-neutral-700)', margin: '14px 0 0' }}>{t.footer}</p>
    </footer>
  );
}
