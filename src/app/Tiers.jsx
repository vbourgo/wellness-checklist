import { useEffect, useRef } from 'react';
import { ChevronDown } from '../components/Icons.jsx';
import HabitRow from './HabitRow.jsx';
import { plainList, screenHint, screenTitle } from './MyList.jsx';
import { TierSun, ghost } from './ui.jsx';

export default function Tiers({ store, t, openN, setOpenN, focusN, selectedId, openHabit }) {
  const tt = t.tiers;
  const sections = useRef({});

  // Arriving on a given level brings it into view.
  useEffect(() => {
    if (focusN > 1) sections.current[focusN]?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [focusN]);

  return (
    <div style={{ padding: '24px 14px 32px' }}>
      <div style={{ padding: '0 10px 18px' }}>
        <h1 style={screenTitle}>{tt.title}</h1>
        <p style={screenHint}>{tt.hint}</p>
      </div>

      {store.program.map((tier) => {
        const open = openN === tier.n;
        const count = store.tierCount(tier.n);
        const done = store.isTierDone(tier.n);
        const allIn = tier.habits.every((h) => store.inList(h.id));
        return (
          <section
            key={tier.n}
            ref={(el) => {
              sections.current[tier.n] = el;
            }}
            style={{ borderTop: '1.5px solid var(--color-neutral-300)' }}
          >
            <h2 style={{ margin: 0 }}>
              <button
                type="button"
                onClick={() => setOpenN(open ? 0 : tier.n)}
                aria-expanded={open}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '14px 10px',
                  border: 'none',
                  background: 'transparent',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontWeight: 400,
                }}
              >
                <TierSun count={count} size={42} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'block', fontSize: 15, color: 'var(--color-neutral-700)' }}>
                    {t.level(tier.n)}
                    {' · '}
                    <span style={{ fontWeight: done ? 700 : 400, color: done ? 'var(--color-text)' : undefined }}>
                      {done ? t.levelDone : t.levelCount(count)}
                    </span>
                  </span>
                  <span style={{ display: 'block', fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>{tier.title}</span>
                </span>
                <span
                  style={{
                    color: 'var(--color-neutral-600)',
                    transform: open ? 'rotate(180deg)' : 'none',
                    transition: 'transform 160ms ease',
                  }}
                >
                  <ChevronDown />
                </span>
              </button>
            </h2>

            {open && (
              <div style={{ paddingBottom: 20 }}>
                <p style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--color-neutral-700)', margin: '0 10px 8px' }}>
                  {tier.tagline}
                </p>
                <ul style={plainList}>
                  {tier.habits.map((h) => {
                    const listed = store.inList(h.id);
                    return (
                      <HabitRow
                        key={h.id}
                        habit={h}
                        t={t}
                        done={store.isAdopted(h.id)}
                        selected={selectedId === h.id}
                        onToggle={() => store.toggleAdopted(h.id)}
                        onOpen={() => openHabit(h.id)}
                        trailing={
                          <button
                            type="button"
                            onClick={() => (listed ? store.removeFromList(h.id) : store.addToList(h.id))}
                            aria-label={listed ? tt.removeOne(h.title) : tt.addOne(h.title)}
                            style={{
                              flex: 'none',
                              width: 84,
                              minHeight: 46,
                              padding: '4px 6px',
                              border: 'none',
                              background: 'transparent',
                              borderRadius: 'var(--radius-sm)',
                              cursor: 'pointer',
                              fontSize: 14,
                              lineHeight: 1.25,
                              fontWeight: listed ? 500 : 700,
                              textAlign: 'right',
                              color: listed ? 'var(--color-neutral-700)' : 'var(--color-accent-700)',
                            }}
                          >
                            {listed ? tt.inList : tt.add}
                          </button>
                        }
                      />
                    );
                  })}
                </ul>
                <div style={{ padding: '12px 10px 0' }}>
                  {allIn ? (
                    <span style={{ fontSize: 15, color: 'var(--color-neutral-700)' }}>{tt.allIn}</span>
                  ) : (
                    <button type="button" onClick={() => store.addToList(tier.habits.map((h) => h.id))} style={ghost}>
                      {tt.addAll}
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
