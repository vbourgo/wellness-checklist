import { useId } from 'react';
import { Check } from '../components/Icons.jsx';

const button = {
  borderRadius: 'var(--radius-md)',
  minHeight: 46,
  padding: '10px 20px',
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.25,
  fontFamily: 'inherit',
  cursor: 'pointer',
  textDecoration: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
};

export const filled = {
  ...button,
  border: '1.5px solid var(--color-accent)',
  background: 'var(--color-accent)',
  color: 'var(--color-neutral-100)',
};

export const ghost = {
  ...button,
  border: '1.5px solid var(--color-neutral-400)',
  background: 'transparent',
  color: 'var(--color-text)',
};

// 28px mark inside a 46px target, so it is easy to hit with a thumb.
export function CheckBox({ done, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={done}
      aria-label={label}
      style={{
        width: 46,
        height: 46,
        flex: 'none',
        display: 'grid',
        placeItems: 'center',
        padding: 0,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <span
        style={{
          width: 28,
          height: 28,
          borderRadius: 999,
          display: 'grid',
          placeItems: 'center',
          color: 'var(--color-text)',
          background: done ? 'var(--color-accent-2)' : 'var(--color-neutral-100)',
          border: `2.5px solid ${done ? 'var(--color-accent-2)' : 'var(--color-neutral-400)'}`,
          transition: 'background 160ms ease, border-color 160ms ease',
        }}
      >
        {done && <Check size={15} />}
      </span>
    </button>
  );
}

// A level's progress: the sun rises by a quarter with each adopted habit and
// fills the whole sky once the four are ticked.
export function TierSun({ count, size = 40 }) {
  const id = useId();
  const done = count >= 4;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" style={{ display: 'block', flex: 'none' }}>
      <defs>
        <clipPath id={id}>
          <circle cx="20" cy="20" r="20" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="40" height="40" fill="var(--color-accent-200)" />
        <circle
          cx="20"
          r={done ? 20 : 13}
          fill="var(--color-accent-2)"
          style={{ cy: done ? 20 : 53 - count * 10, transition: 'cy 420ms ease-out, r 420ms ease-out' }}
        />
      </g>
      {done && (
        <path
          d="M28 14.5 17.5 25l-5-5"
          fill="none"
          stroke="var(--color-text)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export function LangSwitch({ lang, setLang, label }) {
  return (
    <div role="group" aria-label={label} style={{ display: 'flex', gap: 2 }}>
      {['fr', 'en'].map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={active}
            aria-label={l === 'fr' ? 'Français' : 'English'}
            style={{
              minWidth: 42,
              minHeight: 42,
              border: 'none',
              borderRadius: 'var(--radius-md)',
              background: active ? 'var(--color-accent-200)' : 'transparent',
              color: active ? 'var(--color-accent-800)' : 'var(--color-neutral-800)',
              fontSize: 15,
              fontWeight: active ? 700 : 500,
              cursor: 'pointer',
            }}
          >
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
