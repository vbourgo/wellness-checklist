import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './index.css';
import { cssVars } from './theme.js';
import { useCopy } from './data/copy.js';
import { useStore } from './lib/store.js';
import Landing from './screens/Landing.jsx';
import Blog from './screens/Blog.jsx';
import Faq from './screens/Faq.jsx';
import TinyApp from './app/TinyApp.jsx';

// No router in this project: routes are hashes, so every page is linkable and
// the back button works. `#/app/programme/w3h1` gives ['app', 'programme', 'w3h1'].
const ROUTES = ['', 'app', 'blog', 'faq'];

// Addresses from earlier versions still lead somewhere sensible.
const RENAMED = { list: 'programme', tiers: 'programme', settings: 'reglages' };

const readPath = () => {
  const { hash } = window.location;
  const parts = hash.startsWith('#/') ? hash.slice(2).split('/') : [''];
  if (!ROUTES.includes(parts[0])) return [''];
  if (parts[0] === 'app' && RENAMED[parts[1]]) {
    parts[1] = RENAMED[parts[1]];
    window.history.replaceState(null, '', `#/${parts.join('/')}`);
  }
  return parts;
};

export default function App() {
  const store = useStore();
  const { lang, setLang } = store;
  const t = useCopy(lang);
  const [path, setPath] = useState(readPath);
  const [route, ...rest] = path;
  const key = path.join('/');

  // Going forward starts at the top; the back button returns to where you were.
  const shown = useRef(key);
  const offsets = useRef({});
  const forward = useRef(false);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const onHash = () => setPath(readPath());
    const onScroll = () => {
      offsets.current[shown.current] = window.scrollY;
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useLayoutEffect(() => {
    if (shown.current === key) return;
    shown.current = key;
    window.scrollTo({ top: forward.current ? 0 : offsets.current[key] || 0, behavior: 'instant' });
    forward.current = false;
  }, [key]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const navigate = useCallback((to = '', anchor) => {
    forward.current = readPath().join('/') !== to;
    if (to) window.location.hash = `#/${to}`;
    else if (window.location.hash) window.history.pushState(null, '', window.location.pathname + window.location.search);
    setPath(readPath());
    // Landing anchors still work from another page: go home first, then scroll.
    if (anchor) window.requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' }));
    else if (!forward.current) window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const site = { t, lang, setLang, navigate, program: store.program };

  return (
    <div style={{ ...cssVars, minHeight: '100dvh', color: 'var(--text)' }}>
      {route === 'app' && <TinyApp store={store} t={t.app} lang={lang} setLang={setLang} path={rest} go={navigate} />}
      {route === 'blog' && <Blog {...site} />}
      {route === 'faq' && <Faq {...site} />}
      {route === '' && <Landing {...site} />}
    </div>
  );
}
