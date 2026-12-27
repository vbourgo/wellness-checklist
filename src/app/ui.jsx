import { Check } from '../components/Icons.jsx';

const button = {
  borderRadius: 999,
  minHeight: 46,
  padding: '11px 22px',
  border: 'none',
  fontSize: 17,
  fontWeight: 600,
  lineHeight: 1.25,
  cursor: 'pointer',
  textDecoration: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
};

export const filled = { ...button, background: 'var(--accent)', color: '#fff' };
export const quiet = { ...button, background: 'var(--fill)', color: 'var(--text)' };

export const largeTitle = { fontSize: 'clamp(34px, 4.6vw, 48px)', fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.03em', margin: 0 };
export const muted = { fontSize: 17, lineHeight: 1.5, color: 'var(--muted)', margin: 0 };
export const plainList = { listStyle: 'none', margin: 0, padding: 0 };
export const card = { background: 'var(--card)', borderRadius: 'var(--r-md)' };

// A real link, so it can be opened in a new tab, that moves inside the app.
export function Link({ to, go, children, ...props }) {
  return (
    <a
      href={`#/${to}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        go(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

// 28px mark inside a 48px target, so it is easy to hit with a thumb.
export function CheckBox({ done, onClick, label }) {
  return (
    <button
      type="button"
      className="press"
      onClick={onClick}
      aria-pressed={done}
      aria-label={label}
      style={{ width: 48, height: 48, flex: 'none', display: 'grid', placeItems: 'center', padding: 0, border: 'none', background: 'transparent', cursor: 'pointer', borderRadius: 999 }}
    >
      <span
        style={{
          width: 28,
          height: 28,
          borderRadius: 999,
          display: 'grid',
          placeItems: 'center',
          color: '#fff',
          background: done ? 'var(--p-solid)' : 'transparent',
          border: `2px solid ${done ? 'var(--p-solid)' : 'var(--ring)'}`,
          transition: 'background 200ms ease, border-color 200ms ease',
        }}
      >
        {done && <Check size={15} />}
      </span>
    </button>
  );
}

// A pillar's progress: a quarter turn per adopted habit, a full disc at four.
export function PillarRing({ count, size = 30 }) {
  const done = count >= 4;
  const length = 2 * Math.PI * 12;
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true" style={{ display: 'block', flex: 'none' }}>
      <circle cx="15" cy="15" r="12" fill={done ? 'var(--p-solid)' : 'none'} stroke="var(--p-solid)" strokeOpacity={done ? 1 : 0.22} strokeWidth="4" />
      <circle
        cx="15"
        cy="15"
        r="12"
        fill="none"
        stroke="var(--p-solid)"
        strokeWidth="4"
        strokeLinecap="round"
        transform="rotate(-90 15 15)"
        style={{ strokeDasharray: length, strokeDashoffset: length * (1 - count / 4), opacity: count ? 1 : 0, transition: 'stroke-dashoffset 420ms ease' }}
      />
      {done && <path d="m10 15.4 3.4 3.4 6.8-7" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

// Segmented control.
export function LangSwitch({ lang, setLang, label }) {
  return (
    <div role="group" aria-label={label} style={{ display: 'flex', padding: 3, borderRadius: 999, background: 'var(--fill)', flex: 'none' }}>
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
              minHeight: 36,
              padding: '0 10px',
              border: 'none',
              borderRadius: 999,
              background: active ? 'var(--card)' : 'transparent',
              boxShadow: active ? '0 1px 3px rgba(0,0,0,.14)' : 'none',
              color: active ? 'var(--text)' : 'var(--muted)',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background 200ms ease',
            }}
          >
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
