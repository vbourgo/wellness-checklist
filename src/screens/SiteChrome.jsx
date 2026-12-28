import { SUPPORT_URL } from '../config.js';
import { LangSwitch, Link, filled } from '../app/ui.jsx';
import { useIsPhone } from '../lib/useMedia.js';
import { page } from './webUi.js';

const link = (active) => ({
  fontSize: 16,
  fontWeight: active ? 600 : 400,
  whiteSpace: 'nowrap',
  padding: '10px 0',
  color: 'var(--text)',
  textDecoration: 'none',
});

function SiteLinks({ t, route, navigate }) {
  return (
    <>
      {/* The programme lives on the landing: go home first, then scroll. */}
      <Link to="" go={() => navigate('', 'program')} style={link(false)}>
        {t.nav.programme}
      </Link>
      {['blog', 'faq'].map((id) => (
        <Link key={id} to={id} go={navigate} aria-current={route === id ? 'page' : undefined} style={link(route === id)}>
          {t.nav[id]}
        </Link>
      ))}
    </>
  );
}

// One bar for every page on the site. On a phone the links live in the footer.
export function SiteNav({ t, lang, setLang, route, navigate }) {
  const phone = useIsPhone();
  return (
    <header className="bar" style={{ position: 'sticky', top: 0, zIndex: 2 }}>
      <nav aria-label={t.nav.label} style={{ ...page, display: 'flex', alignItems: 'center', gap: 'clamp(10px, 2.4vw, 30px)', minHeight: 62 }}>
        <Link to="" go={navigate} style={{ ...link(true), fontWeight: 700, fontSize: 22, letterSpacing: '-0.035em', marginRight: 'auto' }}>
          tinywell
        </Link>
        {!phone && <SiteLinks t={t} route={route} navigate={navigate} />}
        <LangSwitch lang={lang} setLang={setLang} label={t.app.language} />
        <Link to="app" go={navigate} className="press" style={{ ...filled, minHeight: 42, padding: '8px 18px', fontSize: 16, whiteSpace: 'nowrap' }}>
          {t.nav.start}
        </Link>
      </nav>
    </header>
  );
}

export function SiteFooter({ t, navigate }) {
  return (
    <footer style={{ ...page, paddingTop: 20, paddingBottom: 32 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '4px 32px', paddingTop: 14, borderTop: '1px solid var(--line)' }}>
        <div style={{ display: 'flex', gap: 24 }}>
          <SiteLinks t={t} navigate={navigate} />
          {SUPPORT_URL && (
            <a href={SUPPORT_URL} target="_blank" rel="noreferrer" style={link(false)}>
              {t.nav.support}
            </a>
          )}
        </div>
        <p style={{ fontSize: 15, color: 'var(--muted)', margin: 0 }}>{t.footer}</p>
      </div>
    </footer>
  );
}
