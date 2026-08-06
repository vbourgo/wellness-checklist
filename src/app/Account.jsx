import { habitById } from '../data/program.js';

const rowStyle = {
  background: 'var(--color-surface)',
  borderRadius: 'var(--radius-md)',
  padding: 16,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  border: 'none',
  width: '100%',
  fontFamily: 'inherit',
  cursor: 'pointer',
  textAlign: 'left',
};

export default function Account({ store, t, lang, setLang, openSheet }) {
  const { state, isPro, dayNumber, keptPct, circlesFull, cues, toggleCue, resetAll, exportCsv } =
    store;
  const ty = t.you;

  // The stack is what you have actually kept most often, not a wishlist.
  const counts = {};
  Object.values(state.done).forEach((ids) =>
    ids.forEach((id) => {
      counts[id] = (counts[id] || 0) + 1;
    })
  );
  const top = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, n]) => {
      const found = habitById(lang, id);
      return found ? { id, name: found.habit.title, n } : null;
    })
    .filter(Boolean);

  const download = () => {
    const blob = new Blob([exportCsv()], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tinywell-record.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div
        style={{
          background: 'var(--color-accent-2-700)',
          padding: '24px 26px 32px',
          color: 'var(--color-neutral-100)',
          borderBottomLeftRadius: 'var(--radius-lg)',
          borderBottomRightRadius: 'var(--radius-lg)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 999,
              background: 'var(--color-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 23,
              fontWeight: 700,
              flex: 'none',
            }}
          >
            {ty.name.slice(0, 1)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 26, lineHeight: 1.15 }}>
              {ty.name}
            </div>
            <div style={{ fontSize: 14, color: 'var(--color-accent-2-100)' }}>
              {isPro ? ty.planPro : ty.planFree}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {[
            [dayNumber, ty.daysIn],
            [`${keptPct}%`, ty.kept],
            [`${circlesFull}/8`, ty.circles],
          ].map(([v, label]) => (
            <div key={label}>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 28, lineHeight: 1 }}>
                {v}
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-accent-2-100)', marginTop: 3 }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '32px 26px 14px' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 24, lineHeight: 1.2, margin: '0 0 8px' }}>
          {ty.stackTitle}
        </h2>
        <div style={{ fontSize: 14, color: 'var(--color-neutral-700)', lineHeight: 1.65 }}>
          {ty.stackSub}
        </div>
      </div>
      <div style={{ padding: '0 17px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {top.map((h, i) => (
          <div
            key={h.id}
            style={{
              background: 'var(--color-neutral-100)',
              borderRadius: 'var(--radius-md)',
              padding: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 13,
            }}
          >
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 17, color: 'var(--color-accent)', width: 18 }}>
              {i + 1}
            </span>
            <div style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>{h.name}</div>
            <span style={{ fontSize: 13, color: 'var(--color-neutral-600)' }}>×{h.n}</span>
          </div>
        ))}
        {top.length < 5 && (
          <div
            style={{
              background: 'transparent',
              border: '1.5px dashed var(--color-neutral-400)',
              borderRadius: 'var(--radius-md)',
              padding: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 13,
            }}
          >
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 17, color: 'var(--color-neutral-400)', width: 18 }}>
              {top.length + 1}
            </span>
            <div style={{ flex: 1, fontSize: 15, fontWeight: 600, color: 'var(--color-neutral-600)' }}>
              {isPro ? ty.stackEmptyPro : ty.stackEmptyFree}
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: '32px 26px 14px' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 24, lineHeight: 1.2, margin: 0 }}>
          {ty.cuesTitle}
        </h2>
      </div>
      <div style={{ padding: '0 17px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {['morning', 'evening', 'brief'].map((k) => {
          const [name, note] = ty.cues[k];
          const on = cues[k];
          return (
            <button
              key={k}
              type="button"
              onClick={() => toggleCue(k)}
              aria-pressed={on}
              style={{
                background: 'var(--color-neutral-100)',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                padding: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 13,
                cursor: 'pointer',
                fontFamily: 'inherit',
                textAlign: 'left',
                width: '100%',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text)' }}>{name}</div>
                <div style={{ fontSize: 13, color: 'var(--color-neutral-600)', lineHeight: 1.5, marginTop: 2 }}>
                  {note}
                </div>
              </div>
              <div
                style={{
                  width: 46,
                  height: 26,
                  borderRadius: 999,
                  background: on ? 'var(--color-accent)' : 'var(--color-neutral-300)',
                  position: 'relative',
                  flex: 'none',
                  transition: 'background 160ms ease',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 3,
                    left: on ? 23 : 3,
                    width: 20,
                    height: 20,
                    borderRadius: 999,
                    background: 'var(--color-neutral-100)',
                    transition: 'left 160ms ease',
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ padding: '32px 17px 34px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button type="button" onClick={() => openSheet('paywall')} style={rowStyle}>
          <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text)' }}>{ty.plan}</span>
          <span style={{ fontSize: 13, color: 'var(--color-neutral-700)' }}>
            {isPro ? ty.planShortPro : ty.planShortFree} →
          </span>
        </button>
        <button type="button" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} style={rowStyle}>
          <span style={{ fontSize: 15, fontWeight: 600 }}>{ty.language}</span>
          <span style={{ fontSize: 13, color: 'var(--color-neutral-700)' }}>{ty.languageValue} →</span>
        </button>
        <button type="button" onClick={download} style={rowStyle}>
          <span style={{ fontSize: 15, fontWeight: 600 }}>{ty.exportRow}</span>
          <span style={{ fontSize: 13, color: 'var(--color-neutral-700)' }}>CSV →</span>
        </button>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(ty.resetConfirm)) resetAll();
          }}
          style={rowStyle}
        >
          <span style={{ fontSize: 15, fontWeight: 600 }}>{ty.reset}</span>
          <span style={{ fontSize: 13, color: 'var(--color-neutral-700)' }}>→</span>
        </button>
        <div style={{ fontSize: 13, color: 'var(--color-neutral-600)', lineHeight: 1.65, padding: '8px 8px 0' }}>
          {ty.note}
        </div>
      </div>
    </div>
  );
}
