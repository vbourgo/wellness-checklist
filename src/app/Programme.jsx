import PillarArt from '../components/PillarArt.jsx';
import { pillarVars } from '../theme.js';
import { SleepCard } from './Sleep.jsx';
import { Link, PillarRing, largeTitle, muted, plainList } from './ui.jsx';

export default function Programme({ store, t, lang, go }) {
  return (
    <>
      <h1 tabIndex={-1} data-heading style={largeTitle}>
        {t.tabs.programme}
      </h1>
      <p style={{ ...muted, margin: '10px 0 28px', maxWidth: '60ch' }}>
        {t.pillarsDone(store.pillarsDone)} {t.hint}
      </p>
      <SleepCard store={store} lang={lang} go={go} />
      <ul style={{ ...plainList, display: 'grid', gap: 'clamp(12px, 1.6vw, 20px)', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))' }}>
        {store.program.map((pillar) => {
          const count = store.pillarCount(pillar.n);
          return (
            <li key={pillar.n} style={pillarVars(pillar.n)}>
              <Link
                to={`app/programme/${pillar.n}`}
                go={go}
                className="press"
                style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '22px 22px 20px',
                  borderRadius: 24,
                  background: 'var(--p-tint)',
                  color: 'var(--text)',
                  textDecoration: 'none',
                }}
              >
                <PillarArt n={pillar.n} style={{ width: 128 }} />
                <span style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.015em', margin: '20px 0 14px' }}>{pillar.title}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 'auto', fontSize: 16, fontWeight: 600, color: 'var(--p-ink)' }}>
                  <PillarRing count={count} size={28} />
                  {store.isPillarDone(pillar.n) ? t.done : t.count(count)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
