import { habitById } from '../data/program.js';
import { pagesFor } from '../data/pages.js';
import { Link } from '../app/ui.jsx';
import { pillarVars } from '../theme.js';
import { SiteFooter, SiteNav } from './SiteChrome.jsx';
import { lead, narrow, pageTitle } from './webUi.js';

export default function Blog({ t, lang, setLang, navigate }) {
  const b = pagesFor(lang).blog;

  return (
    <div style={{ background: 'var(--ground)', minHeight: '100dvh' }}>
      <SiteNav t={t} lang={lang} setLang={setLang} route="blog" navigate={navigate} />
      <main style={{ ...narrow, paddingTop: 'clamp(40px, 6vw, 76px)', paddingBottom: 56 }}>
        <h1 style={pageTitle}>{b.title}</h1>
        <p style={{ ...lead, margin: '16px 0 40px' }}>{b.sub}</p>

        {b.posts.map((post) => {
          const { habit, pillar } = habitById(lang, post.habitId);
          return (
            <article key={post.habitId} style={{ ...pillarVars(pillar.n), background: 'var(--p-tint)', borderRadius: 24, padding: 'clamp(24px, 4vw, 40px)', marginBottom: 18 }}>
              <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--p-ink)', margin: '0 0 8px' }}>{pillar.title}</p>
              <h2 style={{ fontWeight: 700, fontSize: 'clamp(24px, 2.8vw, 32px)', lineHeight: 1.15, letterSpacing: '-0.025em', margin: '0 0 14px' }}>{post.title}</h2>
              <p style={{ lineHeight: 1.6, margin: 0 }}>{post.excerpt}</p>
              <p style={{ fontSize: 15, color: 'var(--muted)', margin: '12px 0 20px' }}>{post.author}</p>
              <p style={{ margin: 0 }}>
                {b.related}{' '}
                <Link to={`app/programme/${habit.id}`} go={navigate}>
                  {habit.title}
                </Link>
              </p>
            </article>
          );
        })}
      </main>
      <SiteFooter t={t} navigate={navigate} />
    </div>
  );
}
