import { useCallback, useEffect, useState } from 'react';
import './index.css';
import { cssVars } from './theme.js';
import { useCopy } from './data/copy.js';
import { useStore } from './lib/store.js';
import { useIsPhone } from './lib/useMedia.js';
import Landing from './screens/Landing.jsx';
import TinyApp from './app/TinyApp.jsx';

const APP_HASH = '#/app';

export default function App() {
  const store = useStore();
  const t = useCopy(store.lang);
  const phone = useIsPhone();
  const [inApp, setInApp] = useState(
    () => typeof window !== 'undefined' && window.location.hash === APP_HASH
  );

  useEffect(() => {
    const onHash = () => setInApp(window.location.hash === APP_HASH);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = store.lang;
  }, [store.lang]);

  const enterApp = useCallback(() => {
    if (phone) {
      window.location.hash = APP_HASH;
      setInApp(true);
    } else {
      const el = document.getElementById('app');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [phone]);

  const exitApp = useCallback(() => {
    if (window.location.hash === APP_HASH) {
      window.location.hash = '';
      // Drop the empty hash so the URL stays clean.
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setInApp(false);
  }, []);

  const appProps = {
    store,
    t: t.app,
    lang: store.lang,
    setLang: store.setLang,
  };

  if (inApp) {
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
          <TinyApp {...appProps} mode={phone ? 'fullscreen' : 'embedded'} onExit={exitApp} />
        </div>
      </div>
    );
  }

  return (
    // No background here on purpose: the hero's decorative circle sits at
    // z-index -1 and needs the body's ground to show through.
    <div style={{ ...cssVars, minHeight: '100vh', fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}>
      <Landing
        t={t}
        lang={store.lang}
        setLang={store.setLang}
        program={store.program}
        isPro={store.isPro}
        onEnterApp={enterApp}
        appSlot={
          phone ? null : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
              <TinyApp {...appProps} mode="embedded" onExit={null} />
              <button
                type="button"
                onClick={() => {
                  window.location.hash = APP_HASH;
                  setInApp(true);
                }}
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
    </div>
  );
}
