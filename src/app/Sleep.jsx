import { useState } from 'react';
import NightArt from '../components/NightArt.jsx';
import { ChevronRight } from '../components/Icons.jsx';
import { habitById } from '../data/program.js';
import { SLEEP_SOURCES, sleepCopy } from '../data/sleep.js';
import { QUESTIONS, STEP, buildRoutine, firstMissing, isComplete, nightIsPlausible } from '../lib/sleep.js';
import { duskVars } from '../theme.js';
import { Link, card, filled, plainList, quiet } from './ui.jsx';

const wrap = { maxWidth: 680, margin: '0 auto' };
const dusk = { ...duskVars, background: 'var(--p-solid)', color: 'var(--dusk-text)', borderRadius: 28, padding: 'clamp(24px, 5vw, 44px)' };
const title = { fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.028em', margin: 0 };
const soft = { fontSize: 17, lineHeight: 1.5, color: 'var(--dusk-soft)', margin: 0 };
const light = { ...filled, background: 'var(--dusk-text)', color: 'var(--p-ink)' };
const onDusk = { ...filled, background: 'rgba(255,246,233,.14)', color: 'var(--dusk-text)' };
const h2 = { fontSize: 24, fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em', margin: '40px 4px 14px' };
const h3 = { fontSize: 18, fontWeight: 600, lineHeight: 1.3, margin: 0 };
const prose = { fontSize: 16, lineHeight: 1.55, color: 'var(--muted)', margin: '6px 0 0' };

// "réveilles-tu" must not break at its hyphen in a large title.
const unbroken = (text) =>
  text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={part} style={{ whiteSpace: 'nowrap' }}>
        {part}
      </span>
    ) : (
      part
    )
  );

// The way in, above the pillars. Shows the two key times once they are known.
export function SleepCard({ store, lang, go }) {
  const c = sleepCopy(lang);
  const r = isComplete(store.sleep) ? buildRoutine(store.sleep) : null;
  return (
    <Link
      to="app/sommeil"
      go={go}
      className="press dusk"
      style={{ ...dusk, display: 'flex', alignItems: 'center', gap: 'clamp(16px, 4vw, 36px)', padding: '22px 24px', borderRadius: 24, textDecoration: 'none', marginBottom: 'clamp(12px, 1.6vw, 20px)' }}
    >
      <NightArt style={{ width: 'clamp(88px, 16vw, 150px)', flex: 'none' }} />
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontSize: 'clamp(20px, 2.6vw, 26px)', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em' }}>{c.title}</span>
        <span style={{ display: 'block', fontSize: 16, lineHeight: 1.45, color: 'var(--dusk-soft)', marginTop: 8 }}>{r ? c.cardDone(c.h(r.lights), c.h(r.rise)) : c.card}</span>
      </span>
      <ChevronRight size={20} />
    </Link>
  );
}

// `step` is what follows #/app/sommeil/ in the address: a question number, or
// nothing for the way in and the result. The back button walks the questions.
export default function Sleep({ store, lang, go, step }) {
  const c = sleepCopy(lang);
  const answers = store.sleep;
  const missing = firstMissing(answers);
  const asked = /^([1-9]|10)$/.test(step || '') ? Number(step) : 0;

  if (!asked) return isComplete(answers) ? <Result c={c} lang={lang} answers={answers} go={go} /> : <Intro c={c} go={go} missing={missing} />;

  // An address further on than the answers allow falls back to the next question due.
  const n = Math.min(asked, missing + 1);
  const save = (value) => {
    store.setSleep(QUESTIONS[n - 1].id, value);
    go(n < QUESTIONS.length ? `app/sommeil/${n + 1}` : 'app/sommeil');
  };
  return <Question key={n} c={c} n={n} answers={answers} save={save} go={go} />;
}

function Intro({ c, go, missing }) {
  return (
    <div className="enter dusk" style={{ ...dusk, ...wrap, textAlign: 'center' }}>
      <NightArt style={{ width: 200, margin: '0 auto 24px' }} />
      <h1 tabIndex={-1} data-heading style={title}>
        {c.title}
      </h1>
      <p style={{ ...soft, fontSize: 19, margin: '16px auto 26px', maxWidth: '40ch' }}>{c.intro}</p>
      <Link to={`app/sommeil/${missing + 1}`} go={go} className="press" style={light}>
        {missing ? c.resume : c.begin}
      </Link>
      <p style={{ ...soft, fontSize: 15, margin: '26px auto 0', maxWidth: '48ch' }}>{c.introNote}</p>
    </div>
  );
}

function Question({ c, n, answers, save, go }) {
  const q = QUESTIONS[n - 1];
  const text = c.questions[q.id];
  return (
    <div className="enter dusk" style={{ ...dusk, ...wrap }}>
      <p style={{ ...soft, fontSize: 16, fontWeight: 600 }}>{c.progress(n)}</p>
      <div aria-hidden="true" style={{ height: 6, borderRadius: 6, background: 'rgba(255,246,233,.18)', margin: '10px 0 28px', overflow: 'hidden' }}>
        <div style={{ width: `${n * 10}%`, height: '100%', borderRadius: 6, background: '#ffc65c' }} />
      </div>
      <h1 id="sleep-q" tabIndex={-1} data-heading style={title}>
        {unbroken(text.q)}
      </h1>
      {text.note && <p style={{ ...soft, marginTop: 10 }}>{text.note}</p>}

      {q.options ? (
        <div role="group" aria-labelledby="sleep-q" style={{ display: 'grid', gap: 10, marginTop: 26 }}>
          {q.options.map((o) => {
            const chosen = answers[q.id] === o;
            return (
              <button
                key={o}
                type="button"
                className="press"
                aria-pressed={chosen}
                onClick={() => save(o)}
                style={{ ...(chosen ? light : onDusk), width: '100%', minHeight: 58, justifyContent: 'flex-start', textAlign: 'left', borderRadius: 18 }}
              >
                {text.options[o]}
              </button>
            );
          })}
        </div>
      ) : (
        <TimePicker c={c} q={q} text={text} answers={answers} save={save} />
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginTop: 22 }}>
        <Link to={n > 1 ? `app/sommeil/${n - 1}` : 'app/programme'} go={go} style={{ ...soft, padding: '10px 0', textDecoration: 'none' }}>
          {n > 1 ? c.back : c.programme}
        </Link>
        {isComplete(answers) && (
          <Link to="app/sommeil" go={go} style={{ ...soft, padding: '10px 0', textDecoration: 'none' }}>
            {c.see}
          </Link>
        )}
      </div>
    </div>
  );
}

function TimePicker({ c, q, text, answers, save }) {
  const saved = answers[q.id];
  const [value, setValue] = useState(Number.isInteger(saved) ? saved : q.start(answers));
  const move = (by) => setValue((v) => Math.min(q.max, Math.max(q.min, v + by)));

  const night = q.id === 'wake' ? value - answers.onset : null;
  const ok = night === null || nightIsPlausible(answers.onset, value);
  const nightText = night !== null && (night <= 0 ? c.noNight : ok ? c.night(c.d(night)) : c.badNight(c.d(night)));

  const round = { ...onDusk, width: 54, height: 54, padding: 0, flex: 'none', fontSize: 28, fontWeight: 400 };
  return (
    <div style={{ marginTop: 28 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <button type="button" className="press" onClick={() => move(-STEP)} aria-label={c.earlier} style={round}>
          −
        </button>
        <span aria-hidden="true" style={{ fontSize: 'clamp(42px, 12vw, 64px)', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.1, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
          {c.h(value)}
        </span>
        <button type="button" className="press" onClick={() => move(STEP)} aria-label={c.later} style={round}>
          +
        </button>
      </div>
      <input
        type="range"
        min={q.min}
        max={q.max}
        step={STEP}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-labelledby="sleep-q"
        aria-valuetext={c.h(value)}
        style={{ display: 'block', width: '100%', height: 44, margin: '14px 0 0', accentColor: '#ffc65c', cursor: 'pointer' }}
      />
      {nightText && (
        <p aria-live="polite" style={{ ...soft, color: ok ? 'var(--dusk-soft)' : '#ffc65c', textAlign: 'center' }}>
          {nightText}
        </p>
      )}
      <div style={{ display: 'grid', gap: 10, marginTop: 22 }}>
        <button type="button" className="press" disabled={!ok} onClick={() => save(value)} style={{ ...light, minHeight: 54, opacity: ok ? 1 : 0.5, cursor: ok ? 'pointer' : 'default' }}>
          {c.next}
        </button>
        {q.skip && (
          <button type="button" className="press" aria-pressed={saved === q.skip} onClick={() => save(q.skip)} style={{ ...onDusk, minHeight: 54 }}>
            {text.skip}
          </button>
        )}
      </div>
    </div>
  );
}

function Result({ c, lang, answers, go }) {
  const r = buildRoutine(answers);
  const type = c.types[r.type];
  const notes = [r.raised && c.raised, r.earlierThanAlarm && c.earlierThanAlarm(c.h(answers.alarm))].filter(Boolean);
  const sources = SLEEP_SOURCES.filter((s) => !s.only || s.only(r));

  return (
    <div className="enter" style={{ ...wrap, ...duskVars }}>
      <section className="dusk" style={dusk}>
        <p style={{ ...soft, fontSize: 16, fontWeight: 600 }}>{c.title}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap-reverse', alignItems: 'center', justifyContent: 'space-between', gap: '12px 24px', marginTop: 12 }}>
          <div style={{ flex: '1 1 260px' }}>
            <h1 tabIndex={-1} data-heading style={{ ...title, fontSize: 'clamp(34px, 5vw, 50px)' }}>
              {type.name}
            </h1>
            <p style={{ ...soft, marginTop: 12 }}>{type.text}</p>
          </div>
          <NightArt style={{ width: 150, flex: 'none' }} />
        </div>
        <dl style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '26px 0 0' }}>
          {[
            [c.lightsOut, r.lights],
            [c.wakeUp, r.rise],
          ].map(([label, at]) => (
            <div key={label} style={{ background: 'rgba(255,246,233,.12)', borderRadius: 20, padding: '16px 18px' }}>
              <dt style={{ ...soft, fontSize: 16 }}>{label}</dt>
              <dd style={{ margin: '2px 0 0', fontSize: 'clamp(28px, 7vw, 40px)', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.15, whiteSpace: 'nowrap' }}>{c.h(at)}</dd>
            </div>
          ))}
        </dl>
        <p style={{ ...soft, marginTop: 16 }}>{c.aim(c.d(r.sleep))}</p>
        {notes.map((note) => (
          <p key={note} style={{ ...soft, marginTop: 10 }}>
            {note}
          </p>
        ))}
      </section>

      {r.shift && (
        <section style={{ background: '#ffe3c4', borderRadius: 24, padding: 24, marginTop: 18 }}>
          <h2 style={{ ...h2, margin: 0 }}>{c.shiftTitle}</h2>
          <p style={{ margin: '10px 0 0' }}>{c.shift(c.h(answers.onset), c.h(r.shift.from), c.h(r.lights))}</p>
          {r.shift.big && <p style={{ margin: '10px 0 0' }}>{c.shiftBig}</p>}
        </section>
      )}

      <h2 style={h2}>{c.routine}</h2>
      <ol style={{ ...plainList, ...card, borderRadius: 24, padding: '4px 22px' }}>
        {r.steps.map((s, i) => {
          const step = c.steps[s.id];
          const linked = s.habit && habitById(lang, s.habit)?.habit;
          return (
            <li key={s.id} style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 18px', padding: '18px 0', borderTop: i ? '1px solid var(--line)' : 'none' }}>
              <span style={{ flex: '0 0 84px', fontSize: 19, fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.02em', color: 'var(--p-ink)' }}>{c.h(s.at)}</span>
              <div style={{ flex: '1 1 210px' }}>
                <h3 style={h3}>{step.title}</h3>
                <p style={prose}>{step.text(r, answers, s.at)}</p>
                {linked && (
                  <p style={prose}>
                    {c.habit}{' '}
                    <Link to={`app/programme/${linked.id}`} go={go}>
                      {linked.title}
                    </Link>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {r.tips.length > 0 && (
        <>
          <h2 style={h2}>{c.tipsTitle}</h2>
          <div style={{ ...card, borderRadius: 24, padding: '4px 22px' }}>
            {r.tips.map((id, i) => (
              <div key={id} style={{ padding: '18px 0', borderTop: i ? '1px solid var(--line)' : 'none' }}>
                <h3 style={h3}>{c.tips[id].title}</h3>
                <p style={prose}>{c.tips[id].text}</p>
              </div>
            ))}
          </div>
        </>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '28px 0 0' }}>
        <Link to="app/sommeil/1" go={go} className="press" style={quiet}>
          {c.edit}
        </Link>
      </div>

      <section style={{ padding: '0 4px' }}>
        <h2 style={{ ...h2, margin: '40px 0 0' }}>{c.doctorTitle}</h2>
        <p style={prose}>{c.doctor}</p>
        <h2 style={{ ...h2, margin: '32px 0 0' }}>{c.howTitle}</h2>
        <p style={prose}>{c.how(c.h(Math.round(r.mid)))}</p>
        <p style={prose}>{c.limits}</p>
        <h2 style={{ ...h2, margin: '32px 0 8px' }}>{c.sourcesTitle}</h2>
        <ul style={{ ...plainList, display: 'grid', gap: 10 }}>
          {sources.map((s) => (
            <li key={s.url} style={{ fontSize: 16, lineHeight: 1.45, color: 'var(--muted)' }}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>{' '}
              ({s[lang] || s.en})
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
