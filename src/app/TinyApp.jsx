import { useEffect, useRef, useState } from 'react';
import Today from './Today.jsx';
import Weeks from './Weeks.jsx';
import Coach from './Coach.jsx';
import Account from './Account.jsx';
import {
  BreathSheet,
  EveningSheet,
  PaywallSheet,
  ScienceSheet,
  Sheet,
  WeekSheet,
} from './Sheets.jsx';

const PHASES = [
  ['in', 4],
  ['hold', 7],
  ['out', 8],
];

export default function TinyApp({ store, t, lang, setLang, mode = 'embedded', onExit }) {
  const [tab, setTab] = useState('today');
  const [sheet, setSheet] = useState(null); // {type, habit, weekN}
  const [breath, setBreath] = useState(null);
  const [grat, setGrat] = useState(store.eveningToday || ['', '', '']);
  const [messages, setMessages] = useState([{ role: 'coach', text: t.coach.welcome }]);
  const timer = useRef(null);
  const reply = useRef(null);

  useEffect(
    () => () => {
      clearInterval(timer.current);
      clearTimeout(reply.current);
    },
    []
  );

  // The coach greeting follows the language, as long as nothing has been asked.
  useEffect(() => {
    setMessages((m) => (m.length === 1 ? [{ role: 'coach', text: t.coach.welcome }] : m));
  }, [t]);

  const closeSheet = () => {
    clearInterval(timer.current);
    setSheet(null);
    setBreath(null);
  };

  const startBreath = () => {
    clearInterval(timer.current);
    let cycle = 1;
    let pi = 0;
    let left = PHASES[0][1];
    setSheet({ type: 'breath' });
    setBreath({ cycle, phase: 'in', left });
    timer.current = setInterval(() => {
      left -= 1;
      if (left <= 0) {
        pi += 1;
        if (pi >= PHASES.length) {
          pi = 0;
          cycle += 1;
        }
        if (cycle > 4) {
          clearInterval(timer.current);
          store.markDone('w2h2');
          setSheet(null);
          setBreath(null);
          return;
        }
        left = PHASES[pi][1];
      }
      setBreath({ cycle, phase: PHASES[pi][0], left });
    }, 1000);
  };

  const openWeek = (n) => setSheet({ type: 'week', weekN: n });
  const openScience = (habit) => setSheet({ type: 'sci', habit });

  const toggleInWeek = (weekN, id) => {
    if (store.isLockedWeek(weekN)) setSheet({ type: 'paywall' });
    else store.toggle(id);
  };

  const ask = (p) => {
    if (!store.isPro) {
      setSheet({ type: 'paywall' });
      return;
    }
    setMessages((m) => [...m, { role: 'you', text: p.q }]);
    clearTimeout(reply.current);
    reply.current = setTimeout(
      () => setMessages((m) => [...m, { role: 'coach', text: p.a }]),
      550
    );
  };

  const openSheet = (type) => {
    if (type === 'evening') setGrat(store.eveningToday || ['', '', '']);
    setSheet({ type });
  };

  const fullscreen = mode === 'fullscreen';
  const frameRadius = fullscreen ? 0 : 44;
  const openWeekData = sheet?.weekN ? store.program[sheet.weekN - 1] : null;
  const weekLocked = sheet?.weekN ? store.isLockedWeek(sheet.weekN) : false;

  return (
    <div
      style={{
        width: fullscreen ? '100%' : 390,
        height: fullscreen ? '100%' : 844,
        maxWidth: '100%',
        background: 'var(--color-bg)',
        borderRadius: frameRadius,
        boxShadow: fullscreen ? 'none' : 'var(--shadow-lg)',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        color: 'var(--color-text)',
        fontFamily: 'var(--font-body)',
      }}
    >
      <div
        style={{
          flex: 'none',
          padding: '16px 26px 8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <button
          type="button"
          onClick={onExit}
          title={t.back}
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 400,
            fontSize: 22,
            background: 'transparent',
            border: 'none',
            padding: 0,
            color: 'var(--color-text)',
            cursor: onExit ? 'pointer' : 'default',
          }}
        >
          tinywell
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-neutral-600)' }}>
            {t.day(store.dayNumber)}
          </span>
          <button
            type="button"
            onClick={() => setTab('you')}
            aria-label={t.tabs.you}
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              background: 'var(--color-accent-2-700)',
              color: 'var(--color-neutral-100)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              fontWeight: 700,
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            {t.you.name.slice(0, 1)}
          </button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        {tab === 'today' && (
          <Today
            store={store}
            t={t}
            lang={lang}
            openSheet={openSheet}
            openScience={openScience}
            startBreath={startBreath}
          />
        )}
        {tab === 'weeks' && <Weeks store={store} t={t} openWeek={openWeek} />}
        {tab === 'coach' && (
          <Coach store={store} t={t} lang={lang} messages={messages} ask={ask} />
        )}
        {tab === 'you' && (
          <Account store={store} t={t} lang={lang} setLang={setLang} openSheet={openSheet} />
        )}
      </div>

      <div
        style={{
          flex: 'none',
          display: 'flex',
          padding: fullscreen ? '12px 14px max(26px, env(safe-area-inset-bottom))' : '12px 14px 26px',
          gap: 4,
          background: 'var(--color-bg)',
        }}
      >
        {['today', 'weeks', 'coach', 'you'].map((id) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '10px 0',
                border: 'none',
                borderRadius: 999,
                fontSize: 13,
                fontWeight: active ? 700 : 600,
                fontFamily: 'inherit',
                cursor: 'pointer',
                background: active ? 'var(--color-neutral-100)' : 'transparent',
                color: active ? 'var(--color-accent-700)' : 'var(--color-neutral-600)',
                boxShadow: active ? 'var(--shadow-sm)' : 'none',
                transition: 'background 160ms ease, color 160ms ease',
              }}
            >
              {t.tabs[id]}
            </button>
          );
        })}
      </div>

      {sheet && (
        <Sheet onClose={closeSheet} frameRadius={frameRadius}>
          {sheet.type === 'breath' && <BreathSheet t={t} breath={breath} onClose={closeSheet} />}
          {sheet.type === 'evening' && (
            <EveningSheet
              t={t}
              grat={grat}
              setGrat={setGrat}
              onSave={() => {
                store.saveEvening(grat);
                setSheet(null);
              }}
              onClose={closeSheet}
            />
          )}
          {sheet.type === 'sci' && (
            <ScienceSheet t={t} habit={sheet.habit} onClose={closeSheet} />
          )}
          {sheet.type === 'week' && (
            <WeekSheet
              t={t}
              week={openWeekData}
              locked={weekLocked}
              isDone={(id) => store.everDone.has(id)}
              onToggle={(id) => toggleInWeek(sheet.weekN, id)}
              onScience={openScience}
              onPaywall={() => setSheet({ type: 'paywall' })}
              onClose={closeSheet}
            />
          )}
          {sheet.type === 'paywall' && (
            <PaywallSheet
              t={t}
              isPro={store.isPro}
              onGoPro={() => {
                store.setPlan('pro');
                setSheet(null);
              }}
              onGoFree={() => {
                store.setPlan('free');
                setSheet(null);
              }}
              onClose={closeSheet}
            />
          )}
        </Sheet>
      )}
    </div>
  );
}
