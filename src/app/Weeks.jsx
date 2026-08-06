import { ChevronRight, Check } from '../components/Icons.jsx';
import { fillBg } from './ui.jsx';

export default function Weeks({ store, t, openWeek }) {
  const { program, weekFill, currentWeek, isLockedWeek, isPro } = store;
  const tw = t.weeks;

  return (
    <div style={{ padding: '12px 26px 30px' }}>
      <h1
        style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 400,
          fontSize: 31,
          lineHeight: 1.14,
          margin: '0 0 8px',
        }}
      >
        {tw.title}
      </h1>
      <p
        style={{
          fontSize: 14,
          color: 'var(--color-neutral-700)',
          lineHeight: 1.65,
          margin: '0 0 22px',
        }}
      >
        {isPro ? tw.notePro : tw.noteFree}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {program.map((w) => {
          const ratio = weekFill(w.n);
          const cur = w.n === currentWeek;
          const locked = isLockedWeek(w.n);
          const sub =
            ratio === 1
              ? tw.full(w.n)
              : cur
                ? tw.here(w.n)
                : locked
                  ? tw.lockedSub(w.n)
                  : tw.plain(w.n);
          return (
            <button
              key={w.n}
              type="button"
              onClick={() => openWeek(w.n)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 13,
                padding: 13,
                border: 'none',
                borderRadius: 999,
                cursor: 'pointer',
                fontFamily: 'inherit',
                width: '100%',
                textAlign: 'left',
                background: cur ? 'var(--color-neutral-100)' : 'transparent',
                boxShadow: cur ? 'var(--shadow-sm)' : 'none',
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 999,
                  background: fillBg(ratio),
                  flex: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {ratio === 1 && <Check size={17} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15.5, fontWeight: 700, lineHeight: 1.3 }}>{w.title}</div>
                <div
                  style={{
                    fontSize: 13,
                    color: cur ? 'var(--color-accent-700)' : 'var(--color-neutral-600)',
                    marginTop: 2,
                  }}
                >
                  {sub}
                </div>
              </div>
              <ChevronRight />
            </button>
          );
        })}
      </div>
    </div>
  );
}
