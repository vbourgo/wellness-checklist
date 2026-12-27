import { useState } from 'react';
import { SOURCES } from '../data/copy.js';
import { ChevronDown, ChevronRight } from '../components/Icons.jsx';
import { useIsPhone } from '../lib/useMedia.js';
import { SiteFooter, SiteNav } from './SiteChrome.jsx';
import { lead, page, pageTitle, primary, secondary, sectionTitle } from './webUi.js';

const SUNS = ['#ffffff', '#fff9e6', '#fff1c4', '#ffeaa6', '#ffe28a', '#ffdb6e', '#ffd254', '#ffca3a'];

// The eight levels as one sun rising from the horizon. Each step is a link.
function Sunrise({ program, t, onPick, phone }) {
  return program.map((tier, i) => {
    const p = i / 7;
    const size = phone ? 32 + i * 4.5 : 46 + i * 13;
    return (
      <button
        key={tier.n}
        type="button"
        onClick={() => onPick(tier.n)}
        aria-label={t.hero.levelLink(tier.n, tier.title)}
        title={tier.title}
        style={{
          position: 'absolute',
          left: `${phone ? 5 + p * 85 : 7 + p * 82}%`,
          bottom: `${phone ? 8 + p ** 1.7 * 62 : 5 + p ** 2.3 * 66}%`,
          width: size,
          height: size,
          transform: 'translateX(-50%)',
          borderRadius: 999,
          border: 'none',
          padding: 0,
          background: SUNS[i],
          color: 'var(--color-text)',
          fontSize: phone ? 15 : 16 + i * 1.6,
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        {tier.n}
      </button>
    );
  });
}

function TierCard({ tier, t, open, onToggle, navigate }) {
  const tp = t.programme;
  return (
    <div id={`tier-${tier.n}`} style={{ borderTop: '1.5px solid var(--color-neutral-300)', scrollMarginTop: 12 }}>
      <h3 style={{ margin: 0 }}>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(14px,2vw,24px)',
            padding: '20px 0',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            textAlign: 'left',
            fontWeight: 400,
          }}
        >
          <span
            style={{
              width: 48,
              height: 48,
              flex: 'none',
              borderRadius: 999,
              display: 'grid',
              placeItems: 'center',
              fontSize: 19,
              fontWeight: 700,
              background: open ? 'var(--color-accent-2)' : 'var(--color-accent-200)',
            }}
          >
            {tier.n}
          </span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: 'block', fontSize: 'clamp(20px,2vw,24px)', fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.015em' }}>
              {tier.title}
            </span>
            <span style={{ display: 'block', fontSize: 16, lineHeight: 1.5, color: 'var(--color-neutral-700)', marginTop: 3 }}>{tier.tagline}</span>
          </span>
          <span style={{ color: 'var(--color-neutral-600)', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 160ms ease' }}>
            <ChevronDown size={22} />
          </span>
        </button>
      </h3>
      {open && (
        <div style={{ paddingBottom: 30 }}>
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,400px),1fr))',
              gap: '0 32px',
            }}
          >
            {tier.habits.map((h) => (
              <li key={h.id}>
                <button
                  type="button"
                  className="row"
                  onClick={() => navigate(`app/tiers/${h.id}`)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '12px 10px',
                    minHeight: 72,
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ flex: 1 }}>
                    <span style={{ display: 'block', fontSize: 17, fontWeight: 600, lineHeight: 1.35 }}>{h.title}</span>
                    <span style={{ display: 'block', fontSize: 15, lineHeight: 1.45, color: 'var(--color-neutral-700)' }}>{h.micro}</span>
                  </span>
                  <ChevronRight size={16} color="var(--color-neutral-500)" />
                </button>
              </li>
            ))}
          </ul>
          <p style={{ ...lead, fontSize: 16, margin: '16px 10px 20px', maxWidth: '72ch' }}>{tier.science}</p>
          <button type="button" onClick={() => navigate(`app/tiers/${tier.n}`)} style={{ ...secondary, marginLeft: 10, minHeight: 46, fontSize: 16 }}>
            {tp.add}
          </button>
        </div>
      )}
    </div>
  );
}

export default function Landing({ t, lang, setLang, program, onEnterApp, navigate }) {
  const [open, setOpen] = useState(1);
  const phone = useIsPhone();

  const pick = (n) => {
    setOpen(n);
    window.requestAnimationFrame(() => document.getElementById(`tier-${n}`)?.scrollIntoView());
  };

  const suns = <Sunrise program={program} t={t} onPick={pick} phone={phone} />;

  return (
    <div>
      <header
        style={{
          background: 'linear-gradient(180deg, var(--color-accent-300), var(--color-accent-200) 45%, var(--color-accent-100))',
          borderBottom: '3px solid var(--color-accent-400)',
        }}
      >
        <div style={{ ...page, position: 'relative', minHeight: phone ? 0 : 'min(760px, max(640px, 92vh))' }}>
          <SiteNav t={t} lang={lang} setLang={setLang} route="" navigate={navigate} onEnterApp={onEnterApp} />
          {!phone && suns}
          <div style={{ position: 'relative', maxWidth: 600, padding: phone ? '36px 0 12px' : 'clamp(28px,5vh,64px) 0 0' }}>
            <h1 style={{ ...pageTitle, fontSize: 'clamp(42px,6vw,76px)', lineHeight: 1, maxWidth: 'none' }}>
              {t.hero.l1} {t.hero.l2}
            </h1>
            <p style={{ ...lead, color: 'var(--color-neutral-800)', maxWidth: '46ch' }}>{t.hero.sub}</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 26 }}>
              <button type="button" onClick={onEnterApp} style={primary}>
                {t.hero.cta}
              </button>
              <button type="button" onClick={() => navigate('', 'program')} style={{ ...secondary, borderColor: 'var(--color-accent-800)' }}>
                {t.hero.ctaAlt}
              </button>
            </div>
          </div>
          {phone && <div style={{ position: 'relative', height: 220 }}>{suns}</div>}
        </div>
      </header>

      <main style={page}>
        <dl
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
            gap: '26px 32px',
            margin: 0,
            padding: '44px 0 clamp(56px,7vw,88px)',
          }}
        >
          {t.stats.map((s) => (
            <div key={s.label} style={{ display: 'flex', flexDirection: 'column-reverse', justifyContent: 'flex-end' }}>
              <dt style={{ fontSize: 16, lineHeight: 1.45, color: 'var(--color-neutral-700)', maxWidth: '26ch' }}>{s.label}</dt>
              <dd style={{ margin: 0, fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.25 }}>{s.n}</dd>
            </div>
          ))}
        </dl>

        <section id="program" style={{ scrollMarginTop: 24 }}>
          <h2 style={sectionTitle}>{t.programme.h2}</h2>
          <p style={{ ...lead, marginBottom: 30 }}>{t.programme.sub}</p>
          <div style={{ borderBottom: '1.5px solid var(--color-neutral-300)' }}>
            {program.map((tier) => (
              <TierCard
                key={tier.n}
                tier={tier}
                t={t}
                open={open === tier.n}
                onToggle={() => setOpen(open === tier.n ? 0 : tier.n)}
                navigate={navigate}
              />
            ))}
          </div>
        </section>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,270px),1fr))',
            gap: '28px 40px',
            padding: 'clamp(48px,6vw,72px) 0',
          }}
        >
          {t.mechanics.map((m) => (
            <div key={m.h}>
              <h3 style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.01em', margin: '0 0 6px' }}>{m.h}</h3>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--color-neutral-700)', margin: 0 }}>{m.p}</p>
            </div>
          ))}
        </section>

        <section
          id="science"
          style={{
            display: 'grid',
            gridTemplateColumns: phone ? 'minmax(0,1fr)' : 'minmax(0,7fr) minmax(0,5fr)',
            gap: '32px clamp(24px,5vw,80px)',
            background: 'var(--color-neutral-100)',
            borderRadius: 'var(--radius-lg)',
            padding: 'clamp(26px,4vw,56px)',
            scrollMarginTop: 24,
          }}
        >
          <div>
            <h2 style={sectionTitle}>{t.science.h2}</h2>
            <p style={lead}>{t.science.p}</p>
          </div>
          <div>
            <h3 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 8px' }}>{t.science.sourcesLabel}</h3>
            {SOURCES.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'block', fontSize: 16, lineHeight: 1.5, padding: '9px 0' }}
                dangerouslySetInnerHTML={{ __html: s.label }}
              />
            ))}
          </div>
        </section>

        <section style={{ padding: 'clamp(56px,7vw,96px) 0 clamp(40px,5vw,64px)' }}>
          <h2 style={sectionTitle}>{t.closing.h2}</h2>
          <p style={{ ...lead, marginBottom: 24 }}>{t.closing.p}</p>
          <button type="button" onClick={onEnterApp} style={primary}>
            {t.hero.cta}
          </button>
        </section>
      </main>

      <SiteFooter t={t} navigate={navigate} />
    </div>
  );
}
