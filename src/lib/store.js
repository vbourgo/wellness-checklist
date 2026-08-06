import { useCallback, useEffect, useMemo, useState } from 'react';
import { programFor } from '../data/program.js';

const KEY = 'tinywell.grove.v1';

export const dateKey = (d = new Date()) => {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

export const addDays = (key, n) => {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d + n);
  return dateKey(dt);
};

export const daysBetween = (from, to) => {
  const [y1, m1, d1] = from.split('-').map(Number);
  const [y2, m2, d2] = to.split('-').map(Number);
  const a = Date.UTC(y1, m1 - 1, d1);
  const b = Date.UTC(y2, m2 - 1, d2);
  return Math.round((b - a) / 86400000);
};

const blank = () => ({
  v: 1,
  lang: 'en',
  plan: 'free',
  startDate: dateKey(),
  done: {},
  evening: {},
  cues: { morning: true, evening: true, brief: false },
  nudge: false,
});

// Reading `localStorage` itself throws in a sandboxed frame or with cookies
// blocked, so every access goes through here and the app carries on without it.
function store() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function load() {
  try {
    const raw = JSON.parse(store()?.getItem(KEY));
    if (!raw || typeof raw !== 'object') return blank();
    return { ...blank(), ...raw, cues: { ...blank().cues, ...(raw.cues || {}) } };
  } catch {
    return blank();
  }
}

function persist(state) {
  try {
    store()?.setItem(KEY, JSON.stringify(state));
  } catch {
    /* private mode, quota — the app still works for this session */
  }
}

// The one habit carried forward from the previous week, so the day is never
// only about the newest thing.
const carriedId = (week) => (week > 1 ? `w${week - 1}h1` : null);

export function useStore() {
  const [state, setState] = useState(load);
  const today = dateKey();

  useEffect(() => persist(state), [state]);

  const patch = useCallback((p) => setState((s) => ({ ...s, ...(typeof p === 'function' ? p(s) : p) })), []);

  const program = useMemo(() => programFor(state.lang), [state.lang]);

  const dayNumber = Math.max(1, daysBetween(state.startDate, today) + 1);
  const naturalWeek = Math.min(8, Math.ceil(dayNumber / 7));
  const isPro = state.plan === 'pro';
  // Free stops recording after week 2 — everything stays readable, nothing gets ticked.
  const currentWeek = isPro ? naturalWeek : Math.min(2, naturalWeek);

  const doneToday = state.done[today] || [];

  const todayHabits = useMemo(() => {
    const week = program[currentWeek - 1];
    const carried = carriedId(currentWeek);
    const rows = [];
    if (carried) {
      const prev = program[currentWeek - 2];
      const h = prev.habits.find((x) => x.id === carried);
      if (h) rows.push({ ...h, carriedFrom: prev.n });
    }
    week.habits.forEach((h) => rows.push({ ...h, carriedFrom: null }));
    return rows;
  }, [program, currentWeek]);

  // "Circles only ever fill": a habit counts for its week once it has been
  // recorded on any day, ever.
  const everDone = useMemo(() => {
    const set = new Set();
    Object.values(state.done).forEach((ids) => ids.forEach((id) => set.add(id)));
    return set;
  }, [state.done]);

  const weekFill = useCallback(
    (n) => {
      const w = program[n - 1];
      return w.habits.filter((h) => everDone.has(h.id)).length / w.habits.length;
    },
    [program, everDone]
  );

  const isLockedWeek = useCallback((n) => n > 2 && !isPro, [isPro]);

  const toggle = useCallback(
    (id) => {
      setState((s) => {
        const list = s.done[today] || [];
        const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
        const done = { ...s.done };
        if (next.length) done[today] = next;
        else delete done[today];
        return { ...s, done };
      });
    },
    [today]
  );

  const markDone = useCallback(
    (id) => {
      setState((s) => {
        const list = s.done[today] || [];
        if (list.includes(id)) return s;
        return { ...s, done: { ...s.done, [today]: [...list, id] } };
      });
    },
    [today]
  );

  // Last seven days, oldest first, as a fraction of that day's five habits.
  const lastSeven = useMemo(() => {
    const out = [];
    for (let i = 6; i >= 0; i -= 1) {
      const key = addDays(today, -i);
      const n = (state.done[key] || []).length;
      out.push({ key, ratio: Math.min(1, n / Math.max(1, todayHabits.length)), isToday: i === 0 });
    }
    return out;
  }, [state.done, today, todayHabits.length]);

  const keptPct = useMemo(() => {
    const span = Math.min(dayNumber, 14);
    let recorded = 0;
    for (let i = 0; i < span; i += 1) recorded += (state.done[addDays(today, -i)] || []).length;
    const expected = span * Math.max(1, todayHabits.length);
    return Math.round((recorded / expected) * 100);
  }, [state.done, today, dayNumber, todayHabits.length]);

  const circlesFull = useMemo(
    () => program.filter((w) => weekFill(w.n) === 1).length,
    [program, weekFill]
  );

  const eveningToday = state.evening[today] || null;

  return {
    state,
    patch,
    lang: state.lang,
    setLang: (lang) => patch({ lang }),
    plan: state.plan,
    isPro,
    setPlan: (plan) => patch({ plan }),
    today,
    dayNumber,
    naturalWeek,
    currentWeek,
    program,
    todayHabits,
    doneToday,
    isDoneToday: (id) => doneToday.includes(id),
    everDone,
    toggle,
    markDone,
    weekFill,
    isLockedWeek,
    lastSeven,
    keptPct,
    circlesFull,
    eveningToday,
    saveEvening: (grat) => patch((s) => ({ evening: { ...s.evening, [today]: grat } })),
    cues: state.cues,
    toggleCue: (k) => patch((s) => ({ cues: { ...s.cues, [k]: !s.cues[k] } })),
    nudge: state.nudge,
    toggleNudge: () => patch((s) => ({ nudge: !s.nudge })),
    resetAll: () => setState({ ...blank(), lang: state.lang }),
    exportCsv: () => {
      const rows = [['date', 'habit_id']];
      Object.keys(state.done)
        .sort()
        .forEach((d) => state.done[d].forEach((id) => rows.push([d, id])));
      return rows.map((r) => r.join(',')).join('\n');
    },
  };
}
