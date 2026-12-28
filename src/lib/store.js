import { useCallback, useEffect, useMemo, useState } from 'react';
import { programFor } from '../data/program.js';
import { cleanAnswers } from './sleep.js';

const KEY = 'tinywell.v2';
const OLD_KEY = 'tinywell.grove.v1';

// Programme order, so saved progress is always stored the same way.
const ORDER = programFor('en').flatMap((pillar) => pillar.habits.map((h) => h.id));

const known = (ids) => {
  const set = new Set(Array.isArray(ids) ? ids : []);
  return ORDER.filter((id) => set.has(id));
};

const browserLang = () =>
  typeof navigator !== 'undefined' && /^fr\b/i.test(navigator.language || '') ? 'fr' : 'en';

const blank = (lang = browserLang()) => ({ v: 2, lang, adopted: [], sleep: {} });

// Reading `localStorage` itself throws in a sandboxed frame or with cookies
// blocked, so every access goes through here and the app carries on without it.
function storage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function read(key) {
  try {
    const raw = JSON.parse(storage()?.getItem(key));
    return raw && typeof raw === 'object' ? raw : null;
  } catch {
    return null;
  }
}

// The previous version ticked habits per day. Anything ticked at least once
// becomes adopted; the old record is left in place.
function migrate(old) {
  return {
    v: 2,
    lang: old.lang === 'fr' ? 'fr' : 'en',
    adopted: known(Object.values(old.done || {}).flat()),
    sleep: {},
  };
}

function load() {
  const saved = read(KEY);
  if (saved) {
    return {
      v: 2,
      lang: saved.lang === 'fr' ? 'fr' : 'en',
      adopted: known(saved.adopted),
      sleep: cleanAnswers(saved.sleep),
    };
  }
  const old = read(OLD_KEY);
  return old ? migrate(old) : blank();
}

function persist(state) {
  try {
    storage()?.setItem(KEY, JSON.stringify(state));
  } catch {
    /* private mode, quota: the app still works for this session */
  }
}

export function useStore() {
  const [state, setState] = useState(load);
  const { lang, adopted, sleep } = state;

  useEffect(() => persist(state), [state]);

  const program = useMemo(() => programFor(lang), [lang]);

  const setLang = useCallback((next) => setState((s) => ({ ...s, lang: next })), []);

  const toggleAdopted = useCallback(
    (id) =>
      setState((s) => ({
        ...s,
        adopted: s.adopted.includes(id)
          ? s.adopted.filter((x) => x !== id)
          : known([...s.adopted, id]),
      })),
    []
  );

  const setSleep = useCallback(
    (id, value) => setState((s) => ({ ...s, sleep: cleanAnswers({ ...s.sleep, [id]: value }) })),
    []
  );

  const resetAll = useCallback(() => setState((s) => blank(s.lang)), []);

  const isAdopted = (id) => adopted.includes(id);
  const pillarCount = (n) => program[n - 1].habits.filter((h) => isAdopted(h.id)).length;
  const isPillarDone = (n) => pillarCount(n) === program[n - 1].habits.length;

  return {
    lang,
    setLang,
    program,
    adopted,
    isAdopted,
    toggleAdopted,
    sleep,
    setSleep,
    pillarCount,
    isPillarDone,
    pillarsDone: program.filter((pillar) => isPillarDone(pillar.n)).length,
    resetAll,
    exportCsv: ([pillarLabel, habitLabel, adoptedLabel, yes, no]) => {
      const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
      const rows = [[pillarLabel, habitLabel, adoptedLabel]];
      program.forEach((pillar) =>
        pillar.habits.forEach((h) => rows.push([pillar.title, h.title, isAdopted(h.id) ? yes : no]))
      );
      // The BOM lets Excel read the accents.
      return `\uFEFF${rows.map((r) => r.map(cell).join(',')).join('\n')}`;
    },
  };
}
