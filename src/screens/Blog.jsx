import { pagesFor } from '../data/pages.js';
import { SiteFooter, SiteNav } from './SiteChrome.jsx';
import { lead, page, pageTitle } from './webUi.js';

export default function Blog({ t, lang, setLang, navigate, onEnterApp }) {
  const b = pagesFor(lang).blog;

  return (
    <div>
      <div style={page}>
        <SiteNav t={t} lang={lang} setLang={setLang} route="blog" navigate={navigate} onEnterApp={onEnterApp} />
        <main>
          <header style={{ padding: 'clamp(36px,5vw,64px) 0 44px' }}>
            <h1 style={pageTitle}>{b.title}</h1>
            <p style={lead}>{b.sub}</p>
          </header>

          {b.posts.map((post, i) => (
            <article key={post.id} style={{ borderTop: '1.5px solid var(--color-neutral-300)', padding: '32px 0 36px' }}>
              <h2
                style={{
                  fontWeight: 700,
                  fontSize: i === 0 ? 'clamp(26px,3vw,38px)' : 'clamp(22px,2.2vw,28px)',
                  lineHeight: 1.18,
                  letterSpacing: '-0.02em',
                  margin: '0 0 12px',
                  maxWidth: '30ch',
                }}
              >
                {post.title}
              </h2>
              <p style={{ fontSize: 17, lineHeight: 1.65, margin: 0, maxWidth: '66ch' }}>{post.excerpt}</p>
              <p style={{ fontSize: 15, color: 'var(--color-neutral-700)', margin: '12px 0 0' }}>{post.author}</p>
              <p style={{ fontSize: 16, lineHeight: 1.6, margin: '18px 0 0', maxWidth: '66ch' }}>
                <strong>{b.related}</strong>
                <br />
                <a href={`#/app/tiers/${post.habitId}`}>{post.related}</a>
              </p>
            </article>
          ))}
        </main>
      </div>
      <SiteFooter t={t} navigate={navigate} />
    </div>
  );
}
