import { useCallback, useEffect, useState } from 'react';
import './index.css';
import { cssVars } from './theme.js';
import { useCopy } from './data/copy.js';
import { useStore } from './lib/store.js';
import { useIsPhone } from './lib/useMedia.js';
import Landing from './screens/Landing.jsx';
import Pricing from './screens/Pricing.jsx';
import Blog from './screens/Blog.jsx';
import Faq from './screens/Faq.jsx';
import TinyApp from './app/TinyApp.jsx';

// No router in this project: routes are hashes, so every page is linkable and
// the back button works.
const ROUTES = ['', 'app', 'pricing', 'blog', 'faq'];

const routeFromHash = () => {
  if (typeof window === 'undefined') return '';
  const r = window.location.hash.replace(/^#\/?/, '');
  return ROUTES.includes(r) ? r : '';
};

export default function App() {
  const store = useStore();
  const t = useCopy(store.lang);
  const phone = useIsPhone();
  const [route, setRoute] = useState(routeFromHash);

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = store.lang;
  }, [store.lang]);

  // Landing anchors still work from another page: go home first, then scroll.
  const navigate = useCallback((to = '', anchor) => {
    const target = ROUTES.includes(to) ? to : '';
    if (routeFromHash() !== target) {
      if (target) window.location.hash = `#/${target}`;
      else {
        window.location.hash = '';
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      setRoute(target);
    }
    if (anchor) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, []);

  const enterApp = useCallback(() => {
    // On a wide screen the landing already runs the app inline, so the CTA
    // scrolls to it rather than swapping the page out.
    if (!phone && routeFromHash() === '') {
      const el = document.getElementById('app');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('app');
  }, [phone, navigate]);

  const appProps = {
    store,
    t: t.app,
    lang: store.lang,
    setLang: store.setLang,
  };

  const siteProps = {
    t,
    lang: store.lang,
    setLang: store.setLang,
    navigate,
    onEnterApp: enterApp,
  };

  if (route === 'app') {
    // Full-screen app. On a phone it fills the viewport; on a wide screen it
    // keeps the 390px column so the design reads as it was drawn.
    return (
      <div
        style={{
          ...cssVars,
          minHeight: '100dvh',
          background: phone ? 'var(--color-bg)' : 'var(--color-surface)',
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: phone ? 'stretch' : 'center',
          padding: phone ? 0 : '32px 20px',
        }}
      >
        <div
          style={{
            width: phone ? '100%' : 390,
            height: phone ? '100dvh' : 'min(844px, calc(100dvh - 64px))',
          }}
        >
          <TinyApp {...appProps} mode={phone ? 'fullscreen' : 'embedded'} onExit={() => navigate('')} />
        </div>
      </div>
    );
  }

  return (
    // No background here on purpose: the hero's decorative circle sits at
    // z-index -1 and needs the body's ground to show through.
    <div style={{ ...cssVars, minHeight: '100vh', fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}>
      {route === 'pricing' && (
        <Pricing {...siteProps} isPro={store.isPro} onGoPro={() => store.setPlan('pro')} />
      )}
      {route === 'blog' && <Blog {...siteProps} />}
      {route === 'faq' && <Faq {...siteProps} />}
      {route === '' && (
        <Landing
          {...siteProps}
          program={store.program}
          isPro={store.isPro}
          appSlot={
            phone ? null : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
                <TinyApp {...appProps} mode="embedded" onExit={null} />
                <button
                  type="button"
                  onClick={() => navigate('app')}
                  style={{
                    border: '1.5px solid var(--color-neutral-400)',
                    background: 'transparent',
                    color: 'var(--color-neutral-800)',
                    borderRadius: 999,
                    padding: '11px 20px',
                    fontSize: 14,
                    fontWeight: 600,
                    fontFamily: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  {t.appSection.fullscreen}
                </button>
              </div>
            )
          }
        />
      )}
    </div>
  );
}
