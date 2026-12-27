import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROGRAM, programFor } from '../data/program.js';

const KEY = 'tinywell.v2';
const OLD_KEY = 'tinywell.grove.v1';

// Programme order, used to keep the list and the export stable.
const ORDER = PROGRAM.flatMap((tier) => tier.habits.map((h) => h.id));
const FIRST_TIER = PROGRAM[0].habits.map((h) => h.id);

const known = (ids) => {
  const set = new Set(Array.isArray(ids) ? ids : []);
  return ORDER.filter((id) => set.has(id));
};

const browserLang = () =>
  typeof navigator !== 'undefined' && /^fr\b/i.test(navigator.language || '') ? 'fr' : 'en';

const blank = (lang = browserLang()) => ({ v: 2, lang, list: FIRST_TIER, adopted: [] });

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
  const adopted = known(Object.values(old.done || {}).flat());
  return {
    v: 2,
    lang: old.lang === 'fr' ? 'fr' : 'en',
    list: known([...FIRST_TIER, ...adopted]),
    adopted,
  };
}

function load() {
  const saved = read(KEY);
  if (saved) {
    return {
      v: 2,
      lang: saved.lang === 'fr' ? 'fr' : 'en',
      list: known(saved.list),
      adopted: known(saved.adopted),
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
  const { lang, list, adopted } = state;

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

  const addToList = useCallback(
    (ids) => setState((s) => ({ ...s, list: known([...s.list, ...[].concat(ids)]) })),
    []
  );

  // Taking a habit off the list never unticks it.
  const removeFromList = useCallback(
    (id) => setState((s) => ({ ...s, list: s.list.filter((x) => x !== id) })),
    []
  );

  const resetAll = useCallback(() => setState((s) => blank(s.lang)), []);

  const isAdopted = (id) => adopted.includes(id);
  const inList = (id) => list.includes(id);
  const tierCount = (n) => program[n - 1].habits.filter((h) => isAdopted(h.id)).length;
  const isTierDone = (n) => tierCount(n) === program[n - 1].habits.length;

  return {
    lang,
    setLang,
    program,
    list,
    adopted,
    isAdopted,
    inList,
    toggleAdopted,
    addToList,
    removeFromList,
    tierCount,
    isTierDone,
    tiersDone: program.filter((tier) => isTierDone(tier.n)).length,
    resetAll,
    exportCsv: ([tierLabel, habitLabel, adoptedLabel, yes, no]) => {
      const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
      const rows = [[tierLabel, habitLabel, adoptedLabel]];
      program.forEach((tier) =>
        tier.habits.forEach((h) => rows.push([tier.n, h.title, isAdopted(h.id) ? yes : no]))
      );
      // The BOM lets Excel read the accents.
      return `\uFEFF${rows.map((r) => r.map(cell).join(',')).join('\n')}`;
    },
  };
}
