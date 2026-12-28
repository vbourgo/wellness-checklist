import { Link, filled } from '../app/ui.jsx';
import Sunrise from '../components/Sunrise.jsx';
import PillarCarousel from './PillarCarousel.jsx';
import { SiteFooter, SiteNav } from './SiteChrome.jsx';
import { lead, page, pageTitle } from './webUi.js';

export default function Landing({ t, lang, setLang, navigate, program }) {
  return (
    <>
      <SiteNav t={t} lang={lang} setLang={setLang} route="" navigate={navigate} />
      <main>
        <section style={{ textAlign: 'center', background: 'linear-gradient(var(--ground) 10%, #ffe3c4 60%, #ffd2a8)', marginBottom: 'clamp(28px, 4vw, 48px)' }}>
          <div style={{ ...page, paddingTop: 'clamp(48px, 6.4vw, 88px)', paddingBottom: 'clamp(28px, 3vw, 40px)' }}>
            <h1 style={{ ...pageTitle, fontSize: 'clamp(46px, 7.2vw, 86px)', lineHeight: 1, letterSpacing: '-0.05em' }}>
              {t.hero.l1}
              <br />
              {t.hero.l2}
            </h1>
            <p style={{ ...lead, maxWidth: '36ch', margin: '24px auto 30px' }}>{t.hero.sub}</p>
            <Link to="app" go={navigate} className="press" style={{ ...filled, minHeight: 54, padding: '14px 30px', fontSize: 19 }}>
              {t.hero.cta}
            </Link>
          </div>
          <Sunrise />
        </section>

        <dl style={{ ...page, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(140px, 100%), 1fr))', gap: '30px 24px', textAlign: 'center' }}>
          {t.stats.map((s) => (
            <div key={s.n} style={{ display: 'flex', flexDirection: 'column-reverse', justifyContent: 'flex-end' }}>
              <dt style={{ fontSize: 16, lineHeight: 1.4, color: 'var(--muted)', marginTop: 6 }}>{s.label}</dt>
              <dd style={{ margin: 0, fontSize: 'clamp(30px, 3.4vw, 42px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.035em' }}>{s.n}</dd>
            </div>
          ))}
        </dl>

        <PillarCarousel t={t} program={program} navigate={navigate} />
      </main>
      <SiteFooter t={t} navigate={navigate} />
    </>
  );
}
