import { useState } from 'react';
import { Check } from '../components/Icons.jsx';
import { pagesFor } from '../data/pages.js';
import { SiteFooter, SiteNav } from './SiteChrome.jsx';
import { filledLink, lead, outlineLink, page, pageTitle, sectionKicker } from './webUi.js';

export default function Pricing({ t, lang, setLang, navigate, onEnterApp, onGoPro, isPro }) {
  const [billing, setBilling] = useState('monthly');
  const p = pagesFor(lang).pricing;
  const annual = billing === 'annual';

  const choose = (plan) => {
    if (plan.id !== 'free') onGoPro();
    onEnterApp();
  };

  return (
    <div>
      <div style={page}>
        <SiteNav t={t} lang={lang} setLang={setLang} route="pricing" navigate={navigate} onEnterApp={onEnterApp} />

        <section style={{ padding: 'clamp(40px,5vw,72px) 0 40px' }}>
          <div style={sectionKicker}>{p.kicker}</div>
          <h1 style={pageTitle}>{p.title}</h1>
          <p style={lead}>{p.sub}</p>

          <div
            style={{
              display: 'inline-flex',
              gap: 4,
              background: 'var(--color-neutral-200)',
              borderRadius: 999,
              padding: 4,
              marginTop: 32,
            }}
          >
            {[
              ['monthly', p.monthly],
              ['annual', p.annual],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setBilling(id)}
                aria-pressed={billing === id}
                style={{
                  border: 'none',
                  borderRadius: 999,
                  padding: '10px 20px',
                  fontSize: 13.5,
                  fontWeight: billing === id ? 700 : 600,
                  fontFamily: 'inherit',
                  cursor: 'pointer',
                  background: billing === id ? 'var(--color-neutral-100)' : 'transparent',
                  color: billing === id ? 'var(--color-accent-700)' : 'var(--color-neutral-700)',
                  boxShadow: billing === id ? 'var(--shadow-sm)' : 'none',
                  transition: 'background 160ms ease, color 160ms ease',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
            gap: 'var(--space-4)',
            alignItems: 'start',
            paddingBottom: 56,
          }}
        >
          {p.plans
            .filter((plan) => (annual ? plan.id !== 'pro' : plan.id !== 'annual'))
            .map((plan) => (
              <div
                key={plan.id}
                style={{
                  background: plan.highlight ? 'var(--color-neutral-100)' : 'var(--color-surface)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'clamp(24px,3vw,32px)',
                  boxShadow: plan.highlight ? 'var(--shadow-md)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 18,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                      color: plan.highlight ? 'var(--color-accent-700)' : 'var(--color-neutral-600)',
                    }}
                  >
                    {plan.name}
                  </span>
                  {plan.highlight && (
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        borderRadius: 999,
                        padding: '4px 10px',
                        background: 'var(--color-accent-200)',
                        color: 'var(--color-accent-800)',
                      }}
                    >
                      {p.popular}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 'clamp(34px,3.4vw,44px)', lineHeight: 1 }}>
                    {plan.price}
                  </span>
                  <span style={{ fontSize: 14, color: 'var(--color-neutral-600)', fontWeight: 600 }}>
                    {plan.period}
                  </span>
                </div>

                <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--color-neutral-700)', margin: 0, maxWidth: '38ch' }}>
                  {plan.desc}
                </p>

                <button
                  type="button"
                  onClick={() => choose(plan)}
                  style={{
                    ...(plan.highlight ? filledLink : outlineLink),
                    width: '100%',
                    textAlign: 'center',
                    padding: '14px 20px',
                  }}
                >
                  {isPro && plan.id !== 'free' ? t.appSection.open : plan.cta}
                </button>

                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {plan.features.map((f, i) => (
                    <div
                      key={f.text}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 12,
                        padding: '12px 0',
                        borderBottom:
                          i < plan.features.length - 1 ? '1.5px solid var(--color-neutral-200)' : 'none',
                      }}
                    >
                      <span
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: 999,
                          flex: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginTop: 1,
                          background: f.ok ? 'var(--color-accent)' : 'transparent',
                          border: f.ok ? 'none' : '2.75px solid var(--color-neutral-300)',
                        }}
                      >
                        {f.ok && <Check size={12} />}
                      </span>
                      <span
                        style={{
                          fontSize: 14.5,
                          lineHeight: 1.55,
                          color: f.ok ? 'var(--color-text)' : 'var(--color-neutral-500)',
                        }}
                      >
                        {f.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </section>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
            gap: 'var(--space-4)',
            paddingBottom: 72,
          }}
        >
          {p.trust.map((item) => (
            <div key={item.title}>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 400,
                  fontSize: 19,
                  lineHeight: 1.25,
                  margin: '0 0 8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <span style={{ width: 16, height: 16, borderRadius: 999, background: 'var(--color-accent)', flex: 'none' }} />
                {item.title}
              </h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: 'var(--color-neutral-700)', margin: 0 }}>
                {item.sub}
              </p>
            </div>
          ))}
        </section>

        <section style={{ paddingBottom: 24 }}>
          <div
            style={{
              background: 'var(--color-accent-2-100)',
              borderRadius: 'calc(2 * var(--radius-lg))',
              padding: '48px clamp(24px,4vw,64px)',
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 26, lineHeight: 1.3, margin: 0 }}>
              {pagesFor(lang).faq.ctaTitle}
            </h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.75, color: 'var(--color-neutral-700)', margin: '18px 0 28px', maxWidth: '52ch' }}>
              {pagesFor(lang).faq.ctaSub}
            </p>
            <button type="button" onClick={() => navigate('faq')} style={outlineLink}>
              {t.nav.faq}
            </button>
          </div>
        </section>
      </div>

      <SiteFooter t={t} navigate={navigate} />
    </div>
  );
}
