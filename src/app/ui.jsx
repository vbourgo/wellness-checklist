import { Check } from '../components/Icons.jsx';

export const filled = {
  border: 'none',
  background: 'var(--color-accent)',
  color: 'var(--color-neutral-100)',
  borderRadius: 999,
  padding: '11px 20px',
  fontSize: 14,
  fontWeight: 700,
  fontFamily: 'inherit',
  cursor: 'pointer',
};

export const ghost = {
  border: '1.5px solid var(--color-neutral-300)',
  background: 'transparent',
  color: 'var(--color-neutral-700)',
  borderRadius: 999,
  padding: '11px 18px',
  fontSize: 14,
  fontWeight: 600,
  fontFamily: 'inherit',
  cursor: 'pointer',
};

export const kicker = {
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  color: 'var(--color-accent-700)',
};

export function CheckBox({ done, size = 28, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={done}
      aria-label={label}
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        flex: 'none',
        cursor: 'pointer',
        padding: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 160ms ease, border-color 160ms ease',
        ...(done
          ? { border: 'none', background: 'var(--color-accent)' }
          : { border: '2.75px solid var(--color-neutral-400)', background: 'transparent' }),
      }}
    >
      {done && <Check size={Math.round(size * 0.54)} />}
    </button>
  );
}

// A week's progress ring / circle — conic fill that only ever grows.
export const fillBg = (ratio) =>
  ratio === 0
    ? 'var(--color-neutral-300)'
    : `conic-gradient(var(--color-accent) 0 ${Math.round(ratio * 100)}%,var(--color-neutral-300) 0)`;
