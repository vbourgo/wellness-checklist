import { useState } from 'react';
import { pagesFor } from '../data/pages.js';
import { SiteFooter, SiteNav } from './SiteChrome.jsx';
import { filledLink, lead, page, pageTitle, sectionKicker } from './webUi.js';

const tagChip = {
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  borderRadius: 999,
  padding: '5px 12px',
  background: 'var(--color-accent-2-100)',
  color: 'var(--color-accent-2-700)',
};

function Meta({ post }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
      <span style={tagChip}>{post.tag}</span>
      <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--color-neutral-600)' }}>
        {post.readTime}
      </span>
    </div>
  );
}

function Related({ label, text }) {
  return (
    <div
      style={{
        marginTop: 20,
        paddingTop: 18,
        borderTop: '1.5px solid var(--color-neutral-200)',
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          color: 'var(--color-neutral-600)',
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--color-neutral-800)' }}>{text}</div>
    </div>
  );
}

export default function Blog({ t, lang, setLang, navigate, onEnterApp }) {
  const b = pagesFor(lang).blog;
  const [signed, setSigned] = useState(false);
  const [featured, ...rest] = b.posts;

  return (
    <div>
      <div style={page}>
        <SiteNav t={t} lang={lang} setLang={setLang} route="blog" navigate={navigate} onEnterApp={onEnterApp} />

        <section style={{ padding: 'clamp(40px,5vw,72px) 0 48px' }}>
          <div style={sectionKicker}>{t.nav.blog}</div>
          <h1 style={pageTitle}>{b.title}</h1>
          <p style={lead}>{b.sub}</p>
        </section>

        <section style={{ paddingBottom: 40 }}>
          <article
            style={{
              background: 'var(--color-neutral-100)',
              borderRadius: 'var(--radius-lg)',
              padding: 'clamp(28px,4vw,48px)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ ...sectionKicker, marginBottom: 14 }}>{b.featured}</div>
            <Meta post={featured} />
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 400,
                fontSize: 'clamp(26px,3vw,38px)',
                lineHeight: 1.18,
                margin: '0 0 16px',
                maxWidth: '26ch',
              }}
            >
              {featured.title}
            </h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.75, color: 'var(--color-neutral-700)', margin: 0, maxWidth: '62ch' }}>
              {featured.excerpt}
            </p>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--color-neutral-600)', marginTop: 20 }}>
              {featured.author}
            </div>
            <Related label={b.related} text={featured.related} />
          </article>
        </section>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
            gap: 'var(--space-4)',
            paddingBottom: 72,
          }}
        >
          {rest.map((post) => (
            <article
              key={post.id}
              style={{
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                padding: 'clamp(22px,2.4vw,30px)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Meta post={post} />
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 400,
                  fontSize: 'clamp(20px,2.2vw,24px)',
                  lineHeight: 1.22,
                  margin: '0 0 12px',
                }}
              >
                {post.title}
              </h3>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-neutral-700)', margin: 0, flex: 1 }}>
                {post.excerpt}
              </p>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-neutral-600)', marginTop: 18 }}>
                {post.author}
              </div>
              <Related label={b.related} text={post.related} />
            </article>
          ))}
        </section>

        <section style={{ paddingBottom: 24 }}>
          <div
            style={{
              background: 'var(--color-accent-2-100)',
              borderRadius: 'calc(2 * var(--radius-lg))',
              padding: '56px clamp(24px,4vw,64px)',
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 26, lineHeight: 1.3, margin: 0 }}>
              {b.newsletterTitle}
            </h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.75, color: 'var(--color-neutral-700)', margin: '18px 0 0', maxWidth: '58ch' }}>
              {b.newsletterSub}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSigned(true);
              }}
              style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'stretch', maxWidth: 480, marginTop: 28, flexWrap: 'wrap' }}
            >
              <input
                type="email"
                required
                placeholder={b.newsletterPlaceholder}
                aria-label={b.newsletterPlaceholder}
                style={{
                  flex: '1 1 220px',
                  minWidth: 0,
                  border: '1.5px solid var(--color-neutral-300)',
                  background: 'var(--color-neutral-100)',
                  borderRadius: 999,
                  padding: '14px 20px',
                  fontSize: 15,
                  fontFamily: 'inherit',
                  color: 'var(--color-text)',
                  outline: 'none',
                }}
              />
              <button type="submit" style={{ ...filledLink, padding: '14px 24px' }}>
                {t.join.cta}
              </button>
            </form>
            {signed && (
              <div style={{ marginTop: 14, fontSize: 14, fontWeight: 600, color: 'var(--color-accent-700)' }}>
                {t.join.thanks}
              </div>
            )}
          </div>
        </section>
      </div>

      <SiteFooter t={t} navigate={navigate} />
    </div>
  );
}
