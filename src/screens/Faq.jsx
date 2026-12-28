import { useState } from 'react';
import { pagesFor } from '../data/pages.js';
import { Link, card, filled } from '../app/ui.jsx';
import { ChevronDown } from '../components/Icons.jsx';
import { SiteFooter, SiteNav } from './SiteChrome.jsx';
import { lead, narrow, pageTitle, sectionTitle } from './webUi.js';

export default function Faq({ t, lang, setLang, navigate }) {
  const f = pagesFor(lang).faq;
  const [open, setOpen] = useState('program0');

  return (
    <div style={{ background: 'var(--ground)', minHeight: '100dvh' }}>
      <SiteNav t={t} lang={lang} setLang={setLang} route="faq" navigate={navigate} />
      <main style={{ ...narrow, paddingTop: 'clamp(40px, 6vw, 76px)' }}>
        <h1 style={pageTitle}>{f.title}</h1>
        <p style={{ ...lead, marginTop: 16 }}>{f.sub}</p>

        {f.categories.map((c) => (
          <section key={c.id} style={{ paddingTop: 40 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 12px' }}>{c.label}</h2>
            <div style={{ ...card, overflow: 'hidden' }}>
              {c.faqs.map((item, i) => {
                const id = `${c.id}${i}`;
                const isOpen = open === id;
                return (
                  <div key={id} style={{ margin: '0 22px', borderTop: i ? '1px solid var(--line)' : 'none' }}>
                    <h3 style={{ margin: 0 }}>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? '' : id)}
                        aria-expanded={isOpen}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18, minHeight: 62, padding: '14px 0', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', fontSize: 17, fontWeight: 600, lineHeight: 1.4, outlineOffset: -3 }}
                      >
                        {item.q}
                        <span style={{ color: 'var(--muted)', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 200ms ease' }}>
                          <ChevronDown />
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <p className="enter" style={{ margin: 0, padding: '0 0 22px', lineHeight: 1.6, maxWidth: '66ch' }}>
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <section style={{ padding: 'clamp(56px, 8vw, 96px) 0', textAlign: 'center' }}>
          <h2 style={sectionTitle}>{f.ctaTitle}</h2>
          <p style={{ ...lead, margin: '12px 0 26px' }}>{f.ctaSub}</p>
          <Link to="app" go={navigate} className="press" style={{ ...filled, minHeight: 54, padding: '14px 30px', fontSize: 19 }}>
            {f.ctaBtn}
          </Link>
        </section>
      </main>
      <SiteFooter t={t} navigate={navigate} />
    </div>
  );
}
