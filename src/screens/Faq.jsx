import { useState } from 'react';
import { pagesFor } from '../data/pages.js';
import { SiteFooter, SiteNav } from './SiteChrome.jsx';
import { filledLink, lead, page, pageTitle, sectionKicker } from './webUi.js';

export default function Faq({ t, lang, setLang, navigate, onEnterApp }) {
  const f = pagesFor(lang).faq;
  const [cat, setCat] = useState(f.categories[0].id);
  const [open, setOpen] = useState(0);

  const current = f.categories.find((c) => c.id === cat) || f.categories[0];

  return (
    <div>
      <div style={page}>
        <SiteNav t={t} lang={lang} setLang={setLang} route="faq" navigate={navigate} onEnterApp={onEnterApp} />

        <section style={{ padding: 'clamp(40px,5vw,72px) 0 40px' }}>
          <div style={sectionKicker}>{t.nav.faq}</div>
          <h1 style={pageTitle}>{f.title}</h1>
          <p style={lead}>{f.sub}</p>
        </section>

        <section style={{ paddingBottom: 24 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {f.categories.map((c) => {
              const active = c.id === cat;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCat(c.id);
                    setOpen(0);
                  }}
                  aria-pressed={active}
                  style={{
                    border: active ? 'none' : '1.5px solid var(--color-neutral-300)',
                    background: active ? 'var(--color-accent)' : 'transparent',
                    color: active ? 'var(--color-neutral-100)' : 'var(--color-neutral-800)',
                    borderRadius: 999,
                    padding: '11px 20px',
                    fontSize: 14,
                    fontWeight: active ? 700 : 600,
                    fontFamily: 'inherit',
                    cursor: 'pointer',
                    transition: 'background 160ms ease, color 160ms ease',
                  }}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', paddingBottom: 64 }}>
          {current.faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                style={{
                  background: isOpen ? 'var(--color-neutral-100)' : 'var(--color-surface)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  boxShadow: isOpen ? 'var(--shadow-md)' : 'none',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    padding: '24px clamp(20px,3vw,32px)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: 'inherit',
                    color: 'inherit',
                  }}
                >
                  <h2
                    style={{
                      flex: 1,
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 400,
                      fontSize: 'clamp(18px,2vw,22px)',
                      lineHeight: 1.3,
                      margin: 0,
                    }}
                  >
                    {item.q}
                  </h2>
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 999,
                      flex: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 18,
                      fontWeight: 600,
                      background: 'var(--color-neutral-200)',
                      color: 'var(--color-neutral-700)',
                    }}
                  >
                    {isOpen ? '–' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <p
                    style={{
                      margin: 0,
                      padding: '0 clamp(20px,3vw,32px) 28px',
                      fontSize: 15.5,
                      lineHeight: 1.75,
                      color: 'var(--color-neutral-800)',
                      maxWidth: '70ch',
                    }}
                  >
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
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
              {f.ctaTitle}
            </h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.75, color: 'var(--color-neutral-700)', margin: '18px 0 28px', maxWidth: '52ch' }}>
              {f.ctaSub}
            </p>
            <button type="button" onClick={onEnterApp} style={filledLink}>
              {f.ctaBtn}
            </button>
          </div>
        </section>
      </div>

      <SiteFooter t={t} navigate={navigate} />
    </div>
  );
}
