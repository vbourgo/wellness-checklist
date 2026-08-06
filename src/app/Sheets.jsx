import { CheckBox, filled, ghost, kicker } from './ui.jsx';
import { Lock } from '../components/Icons.jsx';

export function Sheet({ children, onClose, frameRadius = 0 }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(32,30,29,0.42)',
        display: 'flex',
        alignItems: 'flex-end',
        borderRadius: frameRadius,
        zIndex: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          background: 'var(--color-bg)',
          borderTopLeftRadius: 'var(--radius-lg)',
          borderTopRightRadius: 'var(--radius-lg)',
          padding: '26px 26px 30px',
          maxHeight: 640,
          overflowY: 'auto',
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function BreathSheet({ t, breath, onClose }) {
  const tb = t.sheets.breath;
  const phase = breath?.phase || 'in';
  const dur = phase === 'in' ? 4 : phase === 'hold' ? 0.3 : 8;
  const scale = phase === 'out' ? 0.62 : 1;
  const label = phase === 'hold' ? tb.hold : phase === 'out' ? tb.out : tb.in;
  return (
    <div style={{ textAlign: 'center', padding: '8px 0 4px' }}>
      <div style={{ ...kicker, marginBottom: 24 }}>{tb.cycle(breath?.cycle || 1)}</div>
      <div style={{ height: 210, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <div
          style={{
            width: 170,
            height: 170,
            borderRadius: 999,
            background: 'var(--color-accent-2-700)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${scale})`,
            transition: `transform ${dur}s ease-in-out`,
          }}
        >
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 44, color: 'var(--color-neutral-100)' }}>
            {breath?.left ?? 4}
          </div>
        </div>
      </div>
      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 26, marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 14, color: 'var(--color-neutral-700)', lineHeight: 1.6, marginBottom: 24 }}>
        {tb.note}
      </div>
      <button type="button" onClick={onClose} style={{ ...ghost, padding: '11px 22px' }}>
        {tb.stop}
      </button>
    </div>
  );
}

export function EveningSheet({ t, grat, setGrat, onSave, onClose }) {
  const te = t.sheets.evening;
  return (
    <div>
      <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 26, lineHeight: 1.2, margin: '0 0 8px' }}>
        {te.title}
      </h2>
      <p style={{ fontSize: 14, color: 'var(--color-neutral-700)', lineHeight: 1.65, margin: '0 0 20px' }}>
        {te.sub}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
        {[0, 1, 2].map((i) => (
          <input
            key={i}
            value={grat[i] || ''}
            onChange={(e) => {
              const next = grat.slice();
              next[i] = e.target.value;
              setGrat(next);
            }}
            placeholder={te.placeholders[i]}
            aria-label={te.placeholders[i]}
            style={{
              border: '1.5px solid var(--color-neutral-300)',
              background: 'var(--color-neutral-100)',
              borderRadius: 999,
              padding: '14px 20px',
              fontSize: 15,
              fontFamily: 'inherit',
              color: 'var(--color-text)',
              outline: 'none',
              width: '100%',
              boxSizing: 'border-box',
            }}
          />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="button"
          onClick={onSave}
          style={{ ...filled, background: 'var(--color-accent-2-700)', padding: '13px 24px', fontSize: 14.5 }}
        >
          {te.save}
        </button>
        <button type="button" onClick={onClose} style={{ ...ghost, padding: '13px 20px', fontSize: 14.5 }}>
          {te.later}
        </button>
      </div>
    </div>
  );
}

export function ScienceSheet({ t, habit, onClose }) {
  const ts = t.sheets.sci;
  if (!habit) return null;
  return (
    <div>
      <div style={{ ...kicker, marginBottom: 12 }}>{ts.kicker}</div>
      <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 24, lineHeight: 1.25, margin: '0 0 14px' }}>
        {habit.title}
      </h2>
      <p style={{ fontSize: 15, color: 'var(--color-neutral-800)', lineHeight: 1.75, margin: '0 0 18px' }}>
        {habit.benefit}
      </p>
      <a
        href={habit.sourceUrl}
        target="_blank"
        rel="noreferrer"
        style={{
          fontSize: 14,
          fontWeight: 700,
          textDecoration: 'none',
          color: 'var(--color-accent-700)',
          borderBottom: '1.5px solid var(--color-accent-300)',
          paddingBottom: 2,
        }}
      >
        {habit.source}
      </a>

      <div
        style={{
          marginTop: 26,
          background: 'var(--color-neutral-100)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px 22px',
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'var(--color-neutral-600)',
            marginBottom: 12,
          }}
        >
          {ts.howTo}
        </div>
        <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {(habit.howTo || []).map((step, i) => (
            <li key={i} style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--color-neutral-800)' }}>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div style={{ marginTop: 26 }}>
        <button type="button" onClick={onClose} style={{ ...filled, padding: '13px 24px', fontSize: 14.5 }}>
          {ts.got}
        </button>
      </div>
    </div>
  );
}

export function WeekSheet({ t, week, locked, isDone, onToggle, onScience, onPaywall, onClose }) {
  const tw = t.sheets.week;
  if (!week) return null;
  return (
    <div>
      <div style={{ ...kicker, marginBottom: 10 }}>
        {`${t.weeks.plain(week.n)} · ${week.theme}`}
      </div>
      <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 27, lineHeight: 1.18, margin: '0 0 10px' }}>
        {week.title}
      </h2>
      <p style={{ fontSize: 14.5, color: 'var(--color-neutral-700)', lineHeight: 1.7, margin: '0 0 20px' }}>
        {week.tagline}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
        {week.habits.map((h) => {
          const done = isDone(h.id);
          return (
            <div
              key={h.id}
              style={{
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-md)',
                padding: '15px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <CheckBox done={done} size={24} onClick={() => onToggle(h.id)} label={h.title} />
              <button
                type="button"
                onClick={() => onScience(h)}
                style={{
                  flex: 1,
                  fontSize: 14.5,
                  fontWeight: 600,
                  lineHeight: 1.4,
                  color: done || locked ? 'var(--color-neutral-700)' : 'var(--color-text)',
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  textAlign: 'left',
                  fontFamily: 'inherit',
                  cursor: 'pointer',
                }}
              >
                {h.title}
              </button>
            </div>
          );
        })}
      </div>

      {locked && (
        <div
          style={{
            background: 'var(--color-accent-2-700)',
            borderRadius: 'var(--radius-lg)',
            padding: 22,
            color: 'var(--color-neutral-100)',
            marginBottom: 18,
          }}
        >
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 20, lineHeight: 1.25, marginBottom: 8 }}>
            {tw.lockTitle}
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--color-accent-2-100)', marginBottom: 16 }}>
            {tw.lockBody}
          </div>
          <button
            type="button"
            onClick={onPaywall}
            style={{
              border: 'none',
              background: 'var(--color-neutral-100)',
              color: 'var(--color-accent-2-800)',
              borderRadius: 999,
              padding: '12px 22px',
              fontSize: 14,
              fontWeight: 700,
              fontFamily: 'inherit',
              cursor: 'pointer',
            }}
          >
            {tw.lockCta}
          </button>
        </div>
      )}

      <button type="button" onClick={onClose} style={{ ...ghost, padding: '12px 22px' }}>
        {t.sheets.close}
      </button>
    </div>
  );
}

export function PaywallSheet({ t, isPro, onGoPro, onGoFree, onClose }) {
  const tp = t.sheets.paywall;
  return (
    <div>
      <div style={{ ...kicker, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Lock size={14} />
        {tp.kicker}
      </div>
      <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 27, lineHeight: 1.18, margin: '0 0 10px' }}>
        {tp.title}
      </h2>
      <p style={{ fontSize: 14.5, color: 'var(--color-neutral-700)', lineHeight: 1.7, margin: '0 0 20px' }}>
        {tp.body}
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {isPro ? (
          <button type="button" onClick={onGoFree} style={{ ...ghost, padding: '13px 20px', fontSize: 14.5 }}>
            {tp.backToFree}
          </button>
        ) : (
          <button type="button" onClick={onGoPro} style={{ ...filled, padding: '13px 24px', fontSize: 14.5 }}>
            {tp.start}
          </button>
        )}
        <button type="button" onClick={onClose} style={{ ...ghost, padding: '13px 20px', fontSize: 14.5 }}>
          {tp.later}
        </button>
      </div>
    </div>
  );
}
