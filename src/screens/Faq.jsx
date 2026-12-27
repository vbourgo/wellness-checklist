import { useState } from 'react';
import { pagesFor } from '../data/pages.js';
import { ChevronDown } from '../components/Icons.jsx';
import { SiteFooter, SiteNav } from './SiteChrome.jsx';
import { lead, page, pageTitle, primary, sectionTitle } from './webUi.js';

export default function Faq({ t, lang, setLang, navigate, onEnterApp }) {
  const f = pagesFor(lang).faq;
  const [open, setOpen] = useState('program0');

  return (
    <div>
      <div style={page}>
        <SiteNav t={t} lang={lang} setLang={setLang} route="faq" navigate={navigate} onEnterApp={onEnterApp} />
        <main>
          <header style={{ padding: 'clamp(36px,5vw,64px) 0 20px' }}>
            <h1 style={pageTitle}>{f.title}</h1>
            <p style={lead}>{f.sub}</p>
          </header>

          {f.categories.map((c) => (
            <section key={c.id} style={{ paddingTop: 36, maxWidth: 820 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 10px' }}>{c.label}</h2>
              {c.faqs.map((item, i) => {
                const id = `${c.id}${i}`;
                const isOpen = open === id;
                return (
                  <div key={id} style={{ borderTop: '1.5px solid var(--color-neutral-300)' }}>
                    <h3 style={{ margin: 0 }}>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? '' : id)}
                        aria-expanded={isOpen}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 18,
                          minHeight: 60,
                          padding: '14px 0',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontSize: 18,
                          fontWeight: 600,
                          lineHeight: 1.4,
                        }}
                      >
                        {item.q}
                        <span style={{ color: 'var(--color-neutral-600)', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 160ms ease' }}>
                          <ChevronDown />
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <p style={{ margin: 0, padding: '0 0 24px', fontSize: 17, lineHeight: 1.65, color: 'var(--color-neutral-800)', maxWidth: '68ch' }}>
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </section>
          ))}

          <section style={{ padding: 'clamp(56px,7vw,88px) 0 48px' }}>
            <h2 style={sectionTitle}>{f.ctaTitle}</h2>
            <p style={{ ...lead, marginBottom: 24 }}>{f.ctaSub}</p>
            <button type="button" onClick={onEnterApp} style={primary}>
              {f.ctaBtn}
            </button>
          </section>
        </main>
      </div>
      <SiteFooter t={t} navigate={navigate} />
    </div>
  );
}
