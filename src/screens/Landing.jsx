import { useEffect, useRef, useState } from 'react';
import { SOURCES } from '../data/copy.js';
import { Lock } from '../components/Icons.jsx';
import { useIsNarrow, useIsPhone } from '../lib/useMedia.js';

const page = { maxWidth: 1200, margin: '0 auto', padding: '0 clamp(20px,5vw,72px)' };

const filledLink = {
  border: 'none',
  background: 'var(--color-accent)',
  color: 'var(--color-neutral-100)',
  borderRadius: 999,
  padding: '14px 26px',
  fontSize: 15,
  fontWeight: 700,
  fontFamily: 'inherit',
  textDecoration: 'none',
  cursor: 'pointer',
  display: 'inline-block',
};

const outlineLink = {
  border: '1.5px solid var(--color-neutral-400)',
  background: 'transparent',
  color: 'var(--color-neutral-800)',
  borderRadius: 999,
  padding: '14px 24px',
  fontSize: 15,
  fontWeight: 600,
  fontFamily: 'inherit',
  textDecoration: 'none',
  cursor: 'pointer',
  display: 'inline-block',
};

const sectionKicker = {
  fontSize: 13,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  fontWeight: 600,
  color: 'var(--color-accent-700)',
  marginBottom: 18,
};

const STAT_STYLES = [
  { size: 240, pad: 28, bg: 'var(--color-accent-100)', fg: 'var(--color-accent-700)', big: 'clamp(34px,3.4vw,48px)', shift: 0 },
  { size: 210, pad: 26, bg: 'var(--color-accent-200)', fg: 'var(--color-accent-700)', big: 'clamp(30px,3vw,42px)', shift: 28 },
  { size: 260, pad: 30, bg: 'var(--color-accent-2-300)', fg: 'var(--color-accent-2-800)', big: 'clamp(34px,3.4vw,48px)', shift: 0 },
  { size: 195, pad: 26, bg: 'var(--color-accent-2-100)', fg: 'var(--color-accent-2-700)', big: 'clamp(30px,3vw,42px)', shift: 28 },
];

function WeekCard({ week, t, open, onToggle, unlocked, onStart }) {
  const tp = t.programme;
  const locked = !unlocked;
  return (
    <div
      style={{
        background: locked ? 'var(--color-surface)' : 'var(--color-neutral-100)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        boxShadow: open ? 'var(--shadow-md)' : 'none',
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 18,
          padding: '26px clamp(20px,3vw,32px)',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          fontFamily: 'inherit',
          color: 'inherit',
        }}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 999,
            flex: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-heading)',
            fontWeight: 400,
            fontSize: 20,
            background: locked ? 'var(--color-neutral-200)' : 'var(--color-accent)',
            color: locked ? 'var(--color-neutral-600)' : 'var(--color-neutral-100)',
          }}
        >
          {locked ? <Lock size={18} /> : week.n}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: locked ? 'var(--color-neutral-600)' : 'var(--color-accent-700)',
              }}
            >
              {tp.weekLabel(week.n)}
            </span>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-neutral-600)' }}>
              {tp.habits}
            </span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                borderRadius: 999,
                padding: '4px 10px',
                background: week.free ? 'var(--color-accent-200)' : 'var(--color-neutral-200)',
                color: week.free ? 'var(--color-accent-800)' : 'var(--color-neutral-700)',
              }}
            >
              {week.free ? tp.free : tp.pro}
            </span>
          </div>
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 400,
              fontSize: 'clamp(20px,2.2vw,25px)',
              lineHeight: 1.2,
              margin: '0 0 8px',
            }}
          >
            {week.title}
          </h3>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-neutral-700)', margin: '0 0 12px', maxWidth: '52ch' }}>
            {week.tagline}
          </p>
          <span
            style={{
              display: 'inline-block',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--color-accent-2-700)',
              background: 'var(--color-accent-2-100)',
              borderRadius: 999,
              padding: '6px 14px',
            }}
          >
            {week.theme}
          </span>
        </div>

        <div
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
          {open ? '–' : '+'}
        </div>
      </button>

      {open && (
        <div>
          <div
            style={{
              background: 'var(--color-accent-2-100)',
              padding: '20px clamp(20px,3vw,32px)',
              display: 'flex',
              gap: 14,
              alignItems: 'flex-start',
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: 'var(--color-accent-2-700)',
                flex: 'none',
                paddingTop: 2,
              }}
            >
              {tp.sci}
            </span>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.7, color: 'var(--color-accent-2-800)', maxWidth: '70ch' }}>
              {week.science}
            </p>
          </div>

          {unlocked ? (
            <div style={{ padding: '8px clamp(20px,3vw,32px) 28px' }}>
              {week.habits.map((h) => (
                <div
                  key={h.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '14px 0',
                    borderBottom: '1.5px solid var(--color-neutral-200)',
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 999,
                      border: '2.75px solid var(--color-neutral-400)',
                      flex: 'none',
                    }}
                  />
                  <span style={{ fontSize: 15, lineHeight: 1.5, flex: 1 }}>{h.title}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-neutral-600)', flex: 'none' }}>
                    {h.time}
                  </span>
                </div>
              ))}
              <button type="button" onClick={onStart} style={{ ...filledLink, marginTop: 22, padding: '13px 24px', fontSize: 14.5 }}>
                {tp.start}
              </button>
            </div>
          ) : (
            <div style={{ padding: '36px clamp(20px,3vw,32px) 40px', textAlign: 'center' }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 999,
                  background: 'var(--color-accent-200)',
                  color: 'var(--color-accent-800)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 18px',
                }}
              >
                <Lock size={22} />
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 22, lineHeight: 1.25, marginBottom: 8 }}>
                {tp.unlock(week.n)}
              </div>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: 'var(--color-neutral-700)', margin: '0 auto 20px', maxWidth: '44ch' }}>
                {tp.unlockBody}
              </p>
              <a href="#join" style={filledLink}>
                {tp.trial}
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Landing({ t, lang, setLang, program, isPro, onEnterApp, appSlot }) {
  const [openW, setOpenW] = useState(1);
  const [q, setQ] = useState(0);
  const [signed, setSigned] = useState(false);
  const timer = useRef(null);
  const narrow = useIsNarrow();
  const phone = useIsPhone();

  useEffect(() => {
    timer.current = setInterval(() => setQ((i) => (i + 1) % t.quotes.length), 7000);
    return () => clearInterval(timer.current);
  }, [t.quotes.length]);

  const goQuote = (i) => {
    clearInterval(timer.current);
    setQ(i);
    timer.current = setInterval(() => setQ((x) => (x + 1) % t.quotes.length), 7000);
  };

  const startApp = (e) => {
    if (e) e.preventDefault();
    onEnterApp();
  };

  return (
    <div>
      <div style={page}>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 'clamp(16px,3vw,32px)', padding: '22px 0', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 23, marginRight: 'auto' }}>
            tinywell
          </span>
          {!narrow && (
            <>
              <a href="#program" style={{ fontSize: 14.5, fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap', color: 'var(--color-accent-700)' }}>
                {t.nav.programme}
              </a>
              <a href="#science" style={{ fontSize: 14.5, fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap', color: 'var(--color-accent-700)' }}>
                {t.nav.science}
              </a>
              <a href="#join" style={{ fontSize: 14.5, fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap', color: 'var(--color-accent-700)' }}>
                {t.nav.pricing}
              </a>
            </>
          )}
          <div style={{ display: 'flex', gap: 4 }}>
            {['en', 'fr'].map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                style={{
                  border: 'none',
                  background: lang === l ? 'var(--color-neutral-200)' : 'transparent',
                  color: lang === l ? 'var(--color-neutral-800)' : 'var(--color-neutral-600)',
                  borderRadius: 999,
                  padding: '7px 12px',
                  fontSize: 12.5,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  fontFamily: 'inherit',
                  cursor: 'pointer',
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <button type="button" onClick={startApp} style={{ ...filledLink, padding: '11px 20px', fontSize: 14 }}>
            {t.nav.start}
          </button>
        </nav>

        <section style={{ position: 'relative', padding: 'clamp(48px,7vw,112px) 0 84px' }}>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: 0,
              top: -200,
              width: 'min(420px,60vw)',
              aspectRatio: '1',
              borderRadius: 999,
              background: 'var(--color-accent-2-200)',
              zIndex: -1,
              pointerEvents: 'none',
            }}
          />
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 400,
              fontSize: 'clamp(40px,5.8vw,76px)',
              lineHeight: 1.08,
              margin: 0,
              letterSpacing: '-0.028em',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <span style={{ display: 'block' }}>{t.hero.l1}</span>
            <span style={{ display: 'block' }}>{t.hero.l2}</span>
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.65, maxWidth: '58ch', margin: '32px 0 0', position: 'relative', zIndex: 1 }}>
            {t.hero.sub}
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginTop: 28, position: 'relative', zIndex: 1 }}>
            <button type="button" onClick={startApp} style={filledLink}>
              {t.hero.cta}
            </button>
            <a href="#program" style={outlineLink}>
              {t.hero.ctaAlt}
            </a>
          </div>
        </section>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))',
            gap: 'var(--space-4)',
            justifyItems: 'center',
            padding: '0 0 96px',
          }}
        >
          {t.stats.map((s, i) => {
            const st = STAT_STYLES[i];
            return (
              <div
                key={s.label}
                style={{
                  width: `min(${st.size}px,100%)`,
                  aspectRatio: '1',
                  borderRadius: 999,
                  background: st.bg,
                  display: 'grid',
                  placeContent: 'center',
                  textAlign: 'center',
                  padding: st.pad,
                  boxSizing: 'border-box',
                  transform: st.shift ? `translateY(${st.shift}px)` : 'none',
                }}
              >
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: st.big, lineHeight: 1.1, color: st.fg }}>
                  {s.n}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    lineHeight: 1.35,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    color: 'var(--color-neutral-700)',
                    marginTop: 10,
                    maxWidth: '17ch',
                  }}
                >
                  {s.label}
                </div>
              </div>
            );
          })}
        </section>

        <section id="program" style={{ padding: '56px 0 40px', scrollMarginTop: 24 }}>
          <div style={sectionKicker}>{t.programme.kicker}</div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 400,
              fontSize: 'clamp(30px,3.6vw,44px)',
              lineHeight: 1.16,
              margin: '0 0 18px',
              maxWidth: '24ch',
            }}
          >
            {t.programme.h2}
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--color-neutral-700)', margin: '0 0 40px', maxWidth: '56ch' }}>
            {t.programme.sub}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {program.map((w) => (
              <WeekCard
                key={w.n}
                week={w}
                t={t}
                open={openW === w.n}
                unlocked={w.free || isPro}
                onToggle={() => setOpenW(openW === w.n ? 0 : w.n)}
                onStart={startApp}
              />
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
              gap: 'var(--space-4)',
              paddingTop: 40,
            }}
          >
            {t.mechanics.map((m) => (
              <div key={m.h}>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 400,
                    fontSize: 20,
                    lineHeight: 1.25,
                    margin: '0 0 8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span style={{ width: 16, height: 16, borderRadius: 999, background: 'var(--color-accent)', flex: 'none' }} />
                  {m.h}
                </h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.7, color: 'var(--color-neutral-700)', margin: 0 }}>{m.p}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="science"
          style={{
            display: 'grid',
            gridTemplateColumns: phone ? '1fr' : 'minmax(0,7fr) minmax(0,5fr)',
            gap: 'var(--space-6) clamp(24px,5vw,96px)',
            alignItems: 'center',
            padding: '56px 0 88px',
            scrollMarginTop: 24,
          }}
        >
          <div>
            <div style={sectionKicker}>{t.science.kicker}</div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 32, lineHeight: 1.28, margin: 0 }}>
              {t.science.h2}
            </h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.75, color: 'var(--color-neutral-700)', margin: '20px 0 0', maxWidth: '48ch' }}>
              {t.science.p}
            </p>
          </div>
          <div style={{ background: 'var(--color-neutral-100)', borderRadius: 'calc(2 * var(--radius-lg))', padding: 32 }}>
            <div
              style={{
                fontSize: 13,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontWeight: 600,
                color: 'var(--color-neutral-600)',
                marginBottom: 16,
              }}
            >
              {t.science.sourcesLabel}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {SOURCES.map((s, i) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: 14.5,
                    lineHeight: 1.55,
                    fontWeight: 600,
                    textDecoration: 'none',
                    color: 'var(--color-accent-700)',
                    borderBottom: i < SOURCES.length - 1 ? '1.5px solid var(--color-accent-200)' : 'none',
                    paddingBottom: 10,
                  }}
                  dangerouslySetInnerHTML={{ __html: s.label }}
                />
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: '16px 0 88px' }}>
          <div style={{ minHeight: 210, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
            <blockquote
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 400,
                fontSize: 'clamp(24px,2.6vw,32px)',
                lineHeight: 1.4,
                maxWidth: '32ch',
                margin: 0,
              }}
            >
              {t.quotes[q][0]}
            </blockquote>
            <div style={{ fontSize: 15.5, lineHeight: 1.75, color: 'var(--color-neutral-700)', marginTop: 28 }}>
              {t.quotes[q][1]}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            {t.quotes.map((quote, i) => (
              <button
                key={quote[1]}
                type="button"
                onClick={() => goQuote(i)}
                aria-label={`${i + 1}`}
                style={{
                  width: i === q ? 28 : 10,
                  height: 10,
                  borderRadius: 999,
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  transition: 'width 200ms ease, background 200ms ease',
                  background: i === q ? 'var(--color-accent)' : 'var(--color-neutral-300)',
                }}
              />
            ))}
          </div>
        </section>
      </div>

      <section id="app" style={{ background: 'var(--color-surface)', padding: '72px 0 0', scrollMarginTop: 0 }}>
        <div style={page}>
          <div style={sectionKicker}>{t.appSection.kicker}</div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 400,
              fontSize: 'clamp(30px,3.6vw,44px)',
              lineHeight: 1.16,
              margin: '0 0 16px',
              maxWidth: '20ch',
            }}
          >
            {t.appSection.h2}
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--color-neutral-700)', margin: '0 0 28px', maxWidth: '56ch' }}>
            {t.appSection.p}
          </p>
          {appSlot ? (
            <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 64 }}>{appSlot}</div>
          ) : (
            <div style={{ paddingBottom: 64 }}>
              <button type="button" onClick={startApp} style={filledLink}>
                {t.appSection.open}
              </button>
            </div>
          )}
        </div>
      </section>

      <footer style={{ ...page, padding: '56px clamp(20px,5vw,72px)', fontSize: 13, lineHeight: 1.75, color: 'var(--color-neutral-600)' }}>
        <div
          id="join"
          style={{
            background: 'var(--color-accent-2-100)',
            borderRadius: 'calc(2 * var(--radius-lg))',
            padding: '56px clamp(24px,4vw,64px)',
            marginBottom: 48,
            scrollMarginTop: 24,
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 26, lineHeight: 1.3, margin: 0, color: 'var(--color-text)' }}>
            {t.join.h3}
          </h3>
          <p style={{ fontSize: 15.5, lineHeight: 1.75, color: 'var(--color-neutral-700)', margin: '18px 0 0', maxWidth: '58ch' }}>
            {t.join.p}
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
              placeholder={t.join.placeholder}
              aria-label={t.join.placeholder}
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
        {t.footer}
      </footer>
    </div>
  );
}
