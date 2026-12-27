import { Plus } from '../components/Icons.jsx';
import HabitRow from './HabitRow.jsx';
import { TierSun, filled, ghost } from './ui.jsx';

export const screenTitle = {
  fontFamily: 'var(--font-heading)',
  fontWeight: 700,
  fontSize: 30,
  lineHeight: 1.15,
  letterSpacing: '-0.02em',
  margin: 0,
};

export const screenHint = {
  fontSize: 16,
  lineHeight: 1.55,
  color: 'var(--color-neutral-700)',
  margin: '8px 0 0',
};

export const plainList = { listStyle: 'none', margin: 0, padding: 0 };

export default function MyList({ store, t, selectedId, openHabit, openTier, openTiers }) {
  const tl = t.list;
  const habits = store.program.flatMap((tier) => tier.habits).filter((h) => store.inList(h.id));
  const todo = habits.filter((h) => !store.isAdopted(h.id));
  const adopted = habits.filter((h) => store.isAdopted(h.id));

  const [title, hint] = !habits.length
    ? [tl.headlineEmpty, tl.hintEmpty]
    : todo.length
      ? [tl.headline(todo.length), tl.hint]
      : [tl.headlineDone, tl.hintDone];

  const row = (h) => (
    <HabitRow
      key={h.id}
      habit={h}
      t={t}
      done={store.isAdopted(h.id)}
      selected={selectedId === h.id}
      onToggle={() => store.toggleAdopted(h.id)}
      onOpen={() => openHabit(h.id)}
    />
  );

  return (
    <div style={{ padding: '24px 14px 32px' }}>
      <div style={{ padding: '0 10px' }}>
        <h1 style={screenTitle}>{title}</h1>
        <p style={screenHint}>{hint}</p>
      </div>

      {todo.length > 0 && <ul style={{ ...plainList, marginTop: 18 }}>{todo.map(row)}</ul>}

      {adopted.length > 0 && (
        <>
          <h2 style={{ fontSize: 17, fontWeight: 700, margin: '26px 10px 6px' }}>{tl.adopted}</h2>
          <ul style={plainList}>{adopted.map(row)}</ul>
        </>
      )}

      <div style={{ padding: '20px 10px 0' }}>
        <button type="button" onClick={openTiers} style={todo.length ? ghost : filled}>
          <Plus size={17} />
          {habits.length ? tl.add : tl.browse}
        </button>
      </div>

      <div style={{ margin: '34px 10px 0', paddingTop: 22, borderTop: '1.5px solid var(--color-neutral-300)' }}>
        <h2 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 12px' }}>{tl.levels(store.tiersDone)}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 46px))', gap: 4, justifyContent: 'space-between' }}>
          {store.program.map((tier) => (
            <button
              key={tier.n}
              type="button"
              onClick={() => openTier(tier.n)}
              aria-label={t.levelAria(tier.n, tier.title, store.tierCount(tier.n))}
              title={tier.title}
              style={{
                border: 'none',
                background: 'transparent',
                padding: '4px 0',
                cursor: 'pointer',
                borderRadius: 'var(--radius-sm)',
                display: 'grid',
                justifyItems: 'center',
                gap: 5,
                fontSize: 14,
                fontWeight: 600,
                color: 'var(--color-neutral-700)',
              }}
            >
              <TierSun count={store.tierCount(tier.n)} size={34} />
              {tier.n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
