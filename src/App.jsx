import { useCallback, useEffect, useState } from 'react';
import './index.css';
import { cssVars } from './theme.js';
import { useCopy } from './data/copy.js';
import { useStore } from './lib/store.js';
import Landing from './screens/Landing.jsx';
import Blog from './screens/Blog.jsx';
import Faq from './screens/Faq.jsx';
import TinyApp from './app/TinyApp.jsx';

// No router in this project: routes are hashes, so every page is linkable and
// the back button works. `#/app/tiers/w3h1` gives ['app', 'tiers', 'w3h1'].
const ROUTES = ['', 'app', 'blog', 'faq'];

const pathFromHash = () => {
  const parts = window.location.hash.startsWith('#/') ? window.location.hash.slice(2).split('/') : [''];
  return ROUTES.includes(parts[0]) ? parts : [''];
};

export default function App() {
  const store = useStore();
  const { lang, setLang } = store;
  const t = useCopy(lang);
  const [path, setPath] = useState(pathFromHash);
  const [route, ...rest] = path;

  useEffect(() => {
    const onHash = () => setPath(pathFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Landing anchors still work from another page: go home first, then scroll.
  const navigate = useCallback((to = '', anchor) => {
    const before = pathFromHash()[0];
    if (to) {
      window.location.hash = `#/${to}`;
    } else if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setPath(pathFromHash());
    if (anchor) {
      window.requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView());
    } else if (before !== to.split('/')[0] || !to) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const ground = { ...cssVars, fontFamily: 'var(--font-body)', color: 'var(--color-text)' };

  if (route === 'app') {
    return (
      <div style={ground}>
        <TinyApp store={store} t={t.app} lang={lang} setLang={setLang} path={rest} go={navigate} onExit={() => navigate('')} />
      </div>
    );
  }

  const siteProps = { t, lang, setLang, navigate, onEnterApp: () => navigate('app') };

  return (
    <div style={{ ...ground, minHeight: '100vh' }}>
      {route === 'blog' && <Blog {...siteProps} />}
      {route === 'faq' && <Faq {...siteProps} />}
      {route === '' && <Landing {...siteProps} program={store.program} />}
    </div>
  );
}
