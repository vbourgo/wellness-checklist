import { QUESTIONS } from '../data/copy.js';
import { Check } from '../components/Icons.jsx';
import BreathTimer from './BreathTimer.jsx';
import { filled, ghost } from './ui.jsx';

const BREATH_ID = 'w2h2';

// "4-7-8" must not break across lines at its hyphens.
const keepTogether = (text) =>
  text.split(/(\d(?:-\d)+)/).map((part, i) =>
    i % 2 ? (
      <span key={part} style={{ whiteSpace: 'nowrap' }}>
        {part}
      </span>
    ) : (
      part
    )
  );

const h3 = { fontSize: 20, fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.01em', margin: '34px 0 10px' };
const prose = { fontSize: 17, lineHeight: 1.65, margin: 0, color: 'var(--color-neutral-800)' };

export default function HabitDetail({ store, t, lang, habit, tier, headingRef }) {
  const th = t.habit;
  const adopted = store.isAdopted(habit.id);
  const listed = store.inList(habit.id);
  const question = QUESTIONS[lang]?.[habit.id];

  return (
    <article style={{ maxWidth: 680 }}>
      <p style={{ fontSize: 16, color: 'var(--color-neutral-700)', margin: '0 0 8px' }}>
        {t.level(tier.n)}
        {' · '}
        {habit.time}
      </p>
      <h2
        ref={headingRef}
        tabIndex={-1}
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(28px, 3.2vw, 38px)',
          fontWeight: 700,
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
          margin: 0,
        }}
      >
        {keepTogether(habit.title)}
      </h2>
      <p style={{ fontSize: 19, lineHeight: 1.5, color: 'var(--color-neutral-700)', margin: '10px 0 0' }}>{habit.micro}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
        <button
          type="button"
          onClick={() => store.toggleAdopted(habit.id)}
          aria-pressed={adopted}
          title={adopted ? th.undo : undefined}
          style={
            adopted
              ? { ...filled, background: 'var(--color-accent-2)', borderColor: 'var(--color-accent-2)', color: 'var(--color-text)' }
              : filled
          }
        >
          {adopted && <Check size={17} />}
          {adopted ? th.adopted : th.adopt}
        </button>
        <button
          type="button"
          onClick={() => (listed ? store.removeFromList(habit.id) : store.addToList(habit.id))}
          style={ghost}
        >
          {listed ? th.remove : th.add}
        </button>
      </div>

      {habit.id === BREATH_ID && <BreathTimer t={t} />}

      <h3 style={h3}>{th.why}</h3>
      <p style={prose}>{habit.benefit}</p>

      <h3 style={h3}>{th.how}</h3>
      <ol style={{ margin: 0, paddingLeft: 26, display: 'grid', gap: 12 }}>
        {habit.howTo.map((step) => (
          <li key={step} style={{ ...prose, paddingLeft: 6 }}>
            {step}
          </li>
        ))}
      </ol>

      {question && (
        <>
          <h3 style={h3}>{question.q}</h3>
          <p style={prose}>{question.a}</p>
        </>
      )}

      <h3 style={h3}>{th.source}</h3>
      <a href={habit.sourceUrl} target="_blank" rel="noreferrer" style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.5 }}>
        {habit.source}
      </a>
    </article>
  );
}
