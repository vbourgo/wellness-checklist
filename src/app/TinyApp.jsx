import { useEffect, useRef, useState } from 'react';
import { habitById } from '../data/program.js';
import { useIsDesktop } from '../lib/useMedia.js';
import { ChevronRight } from '../components/Icons.jsx';
import HabitDetail from './HabitDetail.jsx';
import MyList from './MyList.jsx';
import Settings from './Settings.jsx';
import Tiers from './Tiers.jsx';
import { LangSwitch } from './ui.jsx';

const TABS = ['list', 'tiers', 'settings'];

const crumb = {
  border: 'none',
  background: 'transparent',
  padding: '10px 0',
  fontSize: 15,
  fontWeight: 600,
  color: 'var(--color-accent-700)',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

// `path` is what follows #/app in the address: a tab, then a level number or a
// habit id. Everything on screen follows from it, so the back button works.
export default function TinyApp({ store, t, lang, setLang, path, go, onExit }) {
  const desktop = useIsDesktop();
  const tab = TABS.includes(path[0]) ? path[0] : 'list';
  const opened = tab === 'settings' ? null : habitById(lang, path[1]);
  const pathTier = Number(path[1]) || opened?.tier.n || 0;

  // The level to scroll to, only when the address names one on arrival or via a
  // level link. Picking a habit on screen must not move the list.
  const [arrivedN, setArrivedN] = useState(pathTier);
  const namedTier = Number(path[1]) || 0;
  useEffect(() => {
    if (tab === 'tiers' && namedTier) setArrivedN(namedTier);
  }, [tab, namedTier]);

  const [openN, setOpenN] = useState(pathTier || 1);
  useEffect(() => {
    if (tab === 'tiers' && pathTier) setOpenN(pathTier);
  }, [tab, pathTier]);

  // On a wide screen the right column is never blank: it falls back to the
  // first habit of what is shown on the left.
  let shown = opened;
  if (!shown && desktop) {
    const fallback =
      tab === 'tiers'
        ? store.program[(openN || 1) - 1].habits[0].id
        : store.list.find((id) => !store.isAdopted(id)) || store.list[0];
    shown = fallback ? habitById(lang, fallback) : null;
  }

  const detailRef = useRef(null);
  const headingRef = useRef(null);
  const openedId = opened?.habit.id;
  useEffect(() => {
    detailRef.current?.scrollTo({ top: 0 });
    if (openedId) headingRef.current?.focus({ preventScroll: true });
  }, [openedId]);

  const openHabit = (id) => go(`app/${tab}/${id}`);
  const covered = !desktop && !!opened;

  const tabs = (
    <nav
      aria-label={t.nav}
      style={{
        display: 'flex',
        gap: 4,
        ...(desktop
          ? {}
          : {
              flex: 'none',
              padding: '8px 12px max(10px, env(safe-area-inset-bottom))',
              background: 'var(--color-neutral-100)',
              borderTop: '1.5px solid var(--color-neutral-300)',
            }),
      }}
    >
      {TABS.map((id) => {
        const active = tab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => go(`app/${id}`)}
            aria-current={active ? 'page' : undefined}
            style={{
              flex: desktop ? 'none' : 1,
              minHeight: 46,
              padding: '8px 16px',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              fontSize: 16,
              fontWeight: active ? 700 : 500,
              cursor: 'pointer',
              background: active ? 'var(--color-accent-200)' : 'transparent',
              color: active ? 'var(--color-accent-800)' : 'var(--color-neutral-700)',
            }}
          >
            {t.tabs[id]}
          </button>
        );
      })}
    </nav>
  );

  const left = (
    <>
      {tab === 'list' && (
        <MyList
          store={store}
          t={t}
          selectedId={desktop ? shown?.habit.id : null}
          openHabit={openHabit}
          openTier={(n) => go(`app/tiers/${n}`)}
          openTiers={() => go('app/tiers')}
        />
      )}
      {tab === 'tiers' && (
        <Tiers
          store={store}
          t={t}
          openN={openN}
          setOpenN={setOpenN}
          focusN={arrivedN}
          selectedId={desktop ? shown?.habit.id : null}
          openHabit={openHabit}
        />
      )}
    </>
  );

  const detail = shown && (
    <HabitDetail
      key={shown.habit.id}
      store={store}
      t={t}
      lang={lang}
      habit={shown.habit}
      tier={shown.tier}
      headingRef={headingRef}
    />
  );

  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <header
        style={{
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          padding: desktop ? '12px 32px' : '8px 14px 8px 24px',
          background: 'var(--color-neutral-100)',
          borderBottom: '1.5px solid var(--color-neutral-300)',
        }}
      >
        <button
          type="button"
          onClick={onExit}
          title={t.back}
          aria-label={`tinywell, ${t.back}`}
          style={{
            border: 'none',
            background: 'transparent',
            padding: '6px 0',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            cursor: 'pointer',
          }}
        >
          tinywell
        </button>
        {desktop && tabs}
        <LangSwitch lang={lang} setLang={setLang} label={t.language} />
      </header>

      <main style={{ flex: 1, minHeight: 0, position: 'relative', display: 'flex' }}>
        {tab === 'settings' ? (
          <div style={{ flex: 1, overflowY: 'auto' }}>
            <Settings store={store} t={t} lang={lang} setLang={setLang} />
          </div>
        ) : (
          <>
            <div
              key={tab}
              style={{
                // The list stays mounted under an open habit, so it keeps its
                // scroll position when you come back.
                visibility: covered ? 'hidden' : 'visible',
                overflowY: 'auto',
                flex: desktop ? '0 0 clamp(400px, 38%, 540px)' : 1,
                borderRight: desktop ? '1.5px solid var(--color-neutral-300)' : 'none',
              }}
            >
              {left}
            </div>
            {desktop && (
              <div
                ref={detailRef}
                style={{ flex: 1, overflowY: 'auto', background: 'var(--color-neutral-100)', padding: '40px clamp(32px, 5vw, 80px) 72px' }}
              >
                {detail}
              </div>
            )}
            {covered && (
              <div
                ref={detailRef}
                style={{ position: 'absolute', inset: 0, overflowY: 'auto', background: 'var(--color-neutral-100)', padding: '8px 24px 48px' }}
              >
                <nav aria-label={t.habit.breadcrumb} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                  <button type="button" onClick={() => go(`app/${tab}`)} style={crumb}>
                    {t.tabs[tab]}
                  </button>
                  <ChevronRight size={14} color="var(--color-neutral-500)" />
                  {tab === 'tiers' && (
                    <>
                      <button type="button" onClick={() => go(`app/tiers/${opened.tier.n}`)} style={crumb}>
                        {t.level(opened.tier.n)}
                      </button>
                      <ChevronRight size={14} color="var(--color-neutral-500)" />
                    </>
                  )}
                  <span
                    aria-current="page"
                    style={{ fontSize: 15, color: 'var(--color-neutral-700)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                  >
                    {opened.habit.title}
                  </span>
                </nav>
                {detail}
              </div>
            )}
          </>
        )}
      </main>

      {!desktop && tabs}
    </div>
  );
}
