import { PROMPTS } from '../data/copy.js';

export default function Coach({ store, t, lang, messages, ask }) {
  const { isPro } = store;
  const tc = t.coach;
  const prompts = PROMPTS[lang] || PROMPTS.en;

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
        {tc.title}
      </h1>
      <p
        style={{
          fontSize: 14,
          color: 'var(--color-neutral-700)',
          lineHeight: 1.65,
          margin: '0 0 20px',
        }}
      >
        {isPro ? tc.notePro : tc.noteFree}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={
              m.role === 'you'
                ? {
                    alignSelf: 'flex-end',
                    background: 'var(--color-accent)',
                    color: 'var(--color-neutral-100)',
                    borderRadius: 'var(--radius-md)',
                    padding: '14px 17px',
                    fontSize: 14.5,
                    lineHeight: 1.6,
                    maxWidth: '84%',
                  }
                : {
                    alignSelf: 'flex-start',
                    background: 'var(--color-neutral-100)',
                    color: 'var(--color-text)',
                    borderRadius: 'var(--radius-md)',
                    padding: '14px 17px',
                    fontSize: 14.5,
                    lineHeight: 1.65,
                    maxWidth: '92%',
                  }
            }
          >
            {m.text}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {prompts.map((p) => (
          <button
            key={p.q}
            type="button"
            onClick={() => ask(p)}
            style={{
              border: '1.5px solid var(--color-neutral-300)',
              background: 'transparent',
              color: 'var(--color-neutral-800)',
              borderRadius: 999,
              padding: '11px 17px',
              fontSize: 13.5,
              fontWeight: 600,
              fontFamily: 'inherit',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            {p.q}
          </button>
        ))}
      </div>
    </div>
  );
}
