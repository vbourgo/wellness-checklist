import { useState } from 'react';
import PillarArt from '../components/PillarArt.jsx';
import HabitDetail from './HabitDetail.jsx';
import HabitRow from './HabitRow.jsx';
import { PillarRing, card, muted, plainList } from './ui.jsx';

// One pillar and its four habits. On a wide screen the chosen habit sits to the
// right; on a phone it takes the whole screen.
export default function Pillar({ store, t, lang, go, pillar, habit, desktop }) {
  // Chosen once per visit: ticking a habit must not swap the text being read.
  const [fallbackId] = useState(() => (pillar.habits.find((h) => !store.isAdopted(h.id)) || pillar.habits[0]).id);
  const shown = habit || (desktop ? pillar.habits.find((h) => h.id === fallbackId) : null);
  const count = store.pillarCount(pillar.n);

  const detail = shown && <HabitDetail key={shown.id} store={store} t={t} lang={lang} habit={shown} art={desktop ? null : pillar.n} />;
  if (!desktop && habit) return detail;

  const list = (
    <>
      <div style={{ background: 'var(--p-tint)', borderRadius: 24, padding: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 22px' }}>
        <PillarArt n={pillar.n} style={{ width: 112, flex: 'none' }} />
        <div style={{ flex: '1 1 190px' }}>
          <h1 tabIndex={-1} data-heading={habit ? undefined : ''} style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.025em', margin: 0 }}>
            {pillar.title}
          </h1>
          <p aria-live="polite" style={{ display: 'flex', alignItems: 'center', gap: 9, margin: '12px 0 0', fontSize: 16, fontWeight: 600, color: 'var(--p-ink)' }}>
            <PillarRing count={count} size={26} />
            {store.isPillarDone(pillar.n) ? t.done : t.count(count)}
          </p>
        </div>
      </div>
      <p style={{ ...muted, margin: '20px 4px' }}>{pillar.tagline}</p>
      <ul style={{ ...plainList, ...card, overflow: 'hidden' }}>
        {pillar.habits.map((h, i) => (
          <HabitRow
            key={h.id}
            habit={h}
            t={t}
            go={go}
            first={i === 0}
            done={store.isAdopted(h.id)}
            selected={desktop && shown?.id === h.id}
            onToggle={() => store.toggleAdopted(h.id)}
          />
        ))}
      </ul>
    </>
  );

  if (!desktop) return <div style={{ maxWidth: 640, margin: '0 auto' }}>{list}</div>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(360px, 5fr) minmax(0, 7fr)', gap: 28, alignItems: 'start' }}>
      <div style={{ position: 'sticky', top: 84 }}>{list}</div>
      {detail}
    </div>
  );
}
