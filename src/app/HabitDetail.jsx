import { QUESTIONS } from '../data/copy.js';
import { Check } from '../components/Icons.jsx';
import PillarArt from '../components/PillarArt.jsx';
import BreathTimer from './BreathTimer.jsx';
import { card, filled } from './ui.jsx';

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

const PAD = 'clamp(24px, 4vw, 48px)';
const column = { maxWidth: 640, margin: '0 auto' };
const h3 = { fontSize: 22, fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.015em', margin: '36px 0 10px' };
const prose = { fontSize: 17, lineHeight: 1.6, margin: 0 };

// `art` is the pillar whose drawing opens the sheet, when nothing else on
// screen already shows it.
export default function HabitDetail({ store, t, lang, habit, art }) {
  const th = t.habit;
  const adopted = store.isAdopted(habit.id);
  const question = QUESTIONS[lang]?.[habit.id];

  return (
    <article className="enter" style={{ ...card, borderRadius: 24, overflow: 'hidden' }}>
      <header style={{ background: 'var(--p-tint)', padding: PAD }}>
        <div style={column}>
          {art && <PillarArt n={art} style={{ width: 120, marginBottom: 18 }} />}
          <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--p-ink)', margin: '0 0 8px' }}>{habit.time}</p>
          <h2 tabIndex={-1} data-heading style={{ fontSize: 'clamp(30px, 3.4vw, 42px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em', margin: 0 }}>
            {keepTogether(habit.title)}
          </h2>
          <p style={{ fontSize: 20, lineHeight: 1.45, color: 'var(--p-ink)', margin: '12px 0 24px' }}>{habit.micro}</p>

          <button
            type="button"
            className="press"
            onClick={() => store.toggleAdopted(habit.id)}
            aria-pressed={adopted}
            title={adopted ? th.undo : undefined}
            style={adopted ? { ...filled, background: 'var(--p-solid)' } : filled}
          >
            {adopted && <Check size={17} />}
            {adopted ? th.adopted : th.adopt}
          </button>
        </div>
      </header>

      <div style={{ padding: PAD }}>
        <div style={column}>
          {habit.id === BREATH_ID && <BreathTimer t={t} />}

          <h3 style={habit.id === BREATH_ID ? h3 : { ...h3, marginTop: 0 }}>{th.how}</h3>
          <ol style={{ margin: 0, paddingLeft: 24, display: 'grid', gap: 12 }}>
            {habit.howTo.map((step) => (
              <li key={step} style={{ ...prose, paddingLeft: 6 }}>
                {step}
              </li>
            ))}
          </ol>

          <h3 style={h3}>{th.why}</h3>
          <p style={prose}>{habit.benefit}</p>

          {question && (
            <>
              <h3 style={h3}>{question.q}</h3>
              <p style={prose}>{question.a}</p>
            </>
          )}

          <h3 style={h3}>{th.source}</h3>
          <a href={habit.sourceUrl} target="_blank" rel="noreferrer" style={prose}>
            {habit.source}
          </a>
        </div>
      </div>
    </article>
  );
}
