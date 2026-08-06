import { CheckBox, fillBg, filled, ghost, kicker } from './ui.jsx';

const DAY_LETTERS = {
  en: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  fr: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
};

export default function Today({ store, t, lang, openSheet, openScience, startBreath }) {
  const {
    program,
    currentWeek,
    todayHabits,
    isDoneToday,
    toggle,
    weekFill,
    circlesFull,
    lastSeven,
    eveningToday,
    dayNumber,
    nudge,
    toggleNudge,
  } = store;

  const week = program[currentWeek - 1];
  const doneCount = todayHabits.filter((h) => isDoneToday(h.id)).length;
  const left = todayHabits.length - doneCount;
  const liveId = todayHabits.find((h) => !isDoneToday(h.id))?.id;
  const eveningDone = !!eveningToday;
  const tt = t.today;

  const primaryFor = (h) => {
    if (h.id === 'w2h2') return { label: tt.start, run: startBreath };
    if (h.id === 'w3h1') return { label: tt.eveningCta, run: () => openSheet('evening') };
    return { label: tt.markDone, run: () => toggle(h.id) };
  };

  return (
    <div>
      <div style={{ padding: '12px 26px 26px' }}>
        <div style={{ ...kicker, marginBottom: 12 }}>{tt.kicker(week.n, week.theme)}</div>
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 400,
            fontSize: 33,
            lineHeight: 1.14,
            margin: '0 0 24px',
          }}
        >
          {tt.headline(left, todayHabits.length)}
        </h1>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(8,1fr)',
            gap: 5,
            marginBottom: 12,
          }}
        >
          {program.map((w) => (
            <div
              key={w.n}
              title={`${w.n} — ${w.title}`}
              style={{ aspectRatio: '1', borderRadius: 999, background: fillBg(weekFill(w.n)) }}
            />
          ))}
        </div>
        <div style={{ fontSize: 14, color: 'var(--color-neutral-700)', lineHeight: 1.6 }}>
          {tt.circlesNote(circlesFull)}
        </div>
      </div>

      <div style={{ padding: '0 17px', display: 'flex', flexDirection: 'column', gap: 9 }}>
        {todayHabits.map((h) => {
          const done = isDoneToday(h.id);
          const live = h.id === liveId;
          const primary = primaryFor(h);
          return (
            <div
              key={h.id}
              style={
                live
                  ? {
                      background: 'var(--color-neutral-100)',
                      borderRadius: 'var(--radius-lg)',
                      padding: 22,
                      boxShadow: 'var(--shadow-md)',
                    }
                  : {
                      background: 'var(--color-surface)',
                      borderRadius: 'var(--radius-lg)',
                      padding: 17,
                      opacity: done ? 0.62 : 1,
                    }
              }
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 13 }}>
                <CheckBox done={done} onClick={() => toggle(h.id)} label={h.title} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: live ? 19 : 15.5,
                      lineHeight: 1.3,
                      fontFamily: live ? 'var(--font-heading)' : 'inherit',
                      fontWeight: live ? 400 : 700,
                      color: done ? 'var(--color-neutral-700)' : 'var(--color-text)',
                    }}
                  >
                    {h.title}
                  </div>
                  <div
                    style={{
                      fontSize: 13.5,
                      color: 'var(--color-neutral-700)',
                      lineHeight: 1.6,
                      marginTop: 3,
                    }}
                  >
                    {h.carriedFrom ? `${h.micro} — ${tt.carried(h.carriedFrom)}` : h.micro}
                  </div>
                  {live && (
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                      <button type="button" onClick={primary.run} style={filled}>
                        {primary.label}
                      </button>
                      <button type="button" onClick={() => openScience(h)} style={ghost}>
                        {tt.scienceBtn}
                      </button>
                    </div>
                  )}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--color-neutral-600)',
                    flex: 'none',
                    paddingTop: 2,
                  }}
                >
                  {done ? tt.doneLabel : h.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ padding: '26px 17px 8px' }}>
        <div
          style={{
            background: eveningDone ? 'var(--color-accent-2-800)' : 'var(--color-accent-2-700)',
            borderRadius: 'var(--radius-lg)',
            padding: 26,
            color: 'var(--color-neutral-100)',
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: 'var(--color-accent-2-200)',
              marginBottom: 12,
            }}
          >
            {eveningDone ? tt.eveningKickerDone : tt.eveningKicker}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 400,
              fontSize: 24,
              lineHeight: 1.2,
              marginBottom: 12,
            }}
          >
            {eveningDone ? tt.eveningTitleDone(dayNumber) : tt.eveningTitle}
          </div>
          <div
            style={{
              fontSize: 14,
              lineHeight: 1.65,
              color: 'var(--color-accent-2-100)',
              marginBottom: 18,
            }}
          >
            {eveningDone
              ? eveningToday.filter(Boolean).join(' · ') || tt.eveningBodyDone
              : tt.eveningBody}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => openSheet('evening')}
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
              {eveningDone ? tt.eveningCtaDone : tt.eveningCta}
            </button>
            {!eveningDone && (
              <button
                type="button"
                onClick={toggleNudge}
                style={{
                  border: '1.5px solid var(--color-accent-2-200)',
                  background: 'transparent',
                  color: 'var(--color-neutral-100)',
                  borderRadius: 999,
                  padding: '12px 18px',
                  fontSize: 14,
                  fontWeight: 600,
                  fontFamily: 'inherit',
                  cursor: 'pointer',
                  opacity: nudge ? 0.75 : 1,
                }}
              >
                {nudge ? tt.nudgeSet : tt.nudge}
              </button>
            )}
          </div>
        </div>
      </div>

      <div style={{ padding: '22px 26px 30px' }}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'var(--color-neutral-600)',
            marginBottom: 14,
          }}
        >
          {tt.sevenLabel}
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7,1fr)',
            gap: 6,
            marginBottom: 12,
          }}
        >
          {lastSeven.map((d) => {
            const letters = DAY_LETTERS[lang] || DAY_LETTERS.en;
            const [y, m, dd] = d.key.split('-').map(Number);
            const label = letters[new Date(y, m - 1, dd).getDay()];
            const bg =
              d.ratio === 1
                ? 'var(--color-accent)'
                : d.ratio > 0
                  ? 'var(--color-accent-300)'
                  : d.isToday
                    ? 'var(--color-neutral-200)'
                    : 'var(--color-neutral-200)';
            return (
              <div
                key={d.key}
                style={{
                  aspectRatio: '0.8',
                  borderRadius: 14,
                  background: bg,
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  paddingBottom: 6,
                  fontSize: 11,
                  fontWeight: 700,
                  color: d.ratio === 1 ? 'var(--color-neutral-100)' : 'var(--color-accent-800)',
                }}
              >
                {label}
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: 13.5, color: 'var(--color-neutral-700)', lineHeight: 1.65 }}>
          {tt.sevenNote}
        </div>
      </div>
    </div>
  );
}
