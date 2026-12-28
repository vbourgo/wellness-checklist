import { useEffect, useRef } from 'react';
import { habitById } from '../data/program.js';
import { sleepCopy } from '../data/sleep.js';
import { useIsDesktop, useIsPhone } from '../lib/useMedia.js';
import { ChevronRight } from '../components/Icons.jsx';
import { pillarVars } from '../theme.js';
import Pillar from './Pillar.jsx';
import Programme from './Programme.jsx';
import Settings from './Settings.jsx';
import Sleep from './Sleep.jsx';
import { LangSwitch, Link } from './ui.jsx';

const TABS = ['programme', 'reglages'];

// `path` is what follows #/app in the address: a tab, then a pillar number or a
// habit id. Everything on screen follows from it, so the back button works.
export default function TinyApp({ store, t, lang, setLang, path, go }) {
  const desktop = useIsDesktop();
  const phone = useIsPhone();
  const sleep = path[0] === 'sommeil'; // a module of the programme, not a tab
  const tab = TABS.includes(path[0]) ? path[0] : TABS[0];
  const opened = tab === 'programme' && !sleep ? habitById(lang, path[1]) : null;
  const pillar = tab === 'programme' && !sleep ? opened?.pillar || store.program[path[1] - 1] : null;

  // Move focus to the new screen's title, for keyboards and screen readers.
  const place = sleep ? path.join('/') : `${tab}/${pillar?.n || ''}/${opened?.habit.id || ''}`;
  const last = useRef(place);
  useEffect(() => {
    if (last.current === place) return;
    last.current = place;
    document.querySelector('[data-heading]')?.focus({ preventScroll: true });
  }, [place]);

  const tabs = (
    <nav aria-label={t.nav} style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
      {TABS.map((id) => {
        const active = tab === id;
        return (
          <Link
            key={id}
            to={`app/${id}`}
            go={go}
            aria-current={active ? 'page' : undefined}
            style={{
              flex: phone ? 1 : 'none',
              minHeight: 44,
              padding: '0 18px',
              display: 'grid',
              placeItems: 'center',
              borderRadius: 999,
              fontWeight: 600,
              fontSize: 16,
              textDecoration: 'none',
              background: active ? 'var(--fill)' : 'transparent',
              color: active ? 'var(--text)' : 'var(--muted)',
            }}
          >
            {t.tabs[id]}
          </Link>
        );
      })}
    </nav>
  );

  const crumbs = (pillar || sleep) && [
    [t.tabs.programme, 'app/programme'],
    sleep ? [sleepCopy(lang).title, ''] : [pillar.title, `app/programme/${pillar.n}`],
    ...(opened ? [[opened.habit.title, '']] : []),
  ];

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--ground)', paddingBottom: phone ? 'calc(76px + env(safe-area-inset-bottom))' : 0, ...(pillar ? pillarVars(pillar.n) : {}) }}>
      <header className="bar" style={{ position: 'sticky', top: 0, zIndex: 2, borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '8px clamp(18px, 3vw, 32px)', display: 'grid', gridTemplateColumns: phone ? '1fr auto' : '1fr auto 1fr', alignItems: 'center' }}>
          <Link to="" go={go} title={t.back} aria-label={`tinywell, ${t.back}`} style={{ justifySelf: 'start', padding: '8px 0', fontSize: 22, fontWeight: 700, letterSpacing: '-0.035em', color: 'inherit', textDecoration: 'none' }}>
            tinywell
          </Link>
          {!phone && tabs}
          <div style={{ justifySelf: 'end' }}>
            <LangSwitch lang={lang} setLang={setLang} label={t.language} />
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1240, margin: '0 auto', padding: `${crumbs ? 10 : 36}px clamp(18px, 3vw, 32px) 64px` }}>
        {crumbs && (
          <nav aria-label={t.habit.breadcrumb} style={{ display: 'flex', alignItems: 'center', gap: 6, minHeight: 44, marginBottom: 8, fontSize: 16 }}>
            {crumbs.map(([label, to], i) => {
              const current = i === crumbs.length - 1;
              const style = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0, flex: i ? `0 ${current ? 5 : 1} auto` : 'none', padding: '10px 0' };
              return [
                i > 0 && <ChevronRight key={`c${i}`} size={13} color="var(--muted)" />,
                current ? (
                  <span key={label} aria-current="page" style={{ ...style, color: 'var(--muted)' }}>
                    {label}
                  </span>
                ) : (
                  <Link key={label} to={to} go={go} style={{ ...style, color: 'var(--accent-ink)', textDecoration: 'none', fontWeight: 500 }}>
                    {label}
                  </Link>
                ),
              ];
            })}
          </nav>
        )}
        {tab === 'reglages' && <Settings store={store} t={t} lang={lang} setLang={setLang} />}
        {pillar && <Pillar key={pillar.n} store={store} t={t} lang={lang} go={go} pillar={pillar} habit={opened?.habit} desktop={desktop} />}
        {sleep && <Sleep store={store} lang={lang} go={go} step={path[1]} />}
        {tab === 'programme' && !pillar && !sleep && <Programme store={store} t={t} lang={lang} go={go} />}
      </main>

      {phone && (
        <div className="bar" style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 2, borderTop: '1px solid var(--line)', padding: '8px 18px max(10px, env(safe-area-inset-bottom))' }}>
          {tabs}
        </div>
      )}
    </div>
  );
}
