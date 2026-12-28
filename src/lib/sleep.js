// "My ideal sleep routine": ten answers in, one evening and morning out.
// Pure functions, no text: the words live in data/sleep.js.
//
// Times are minutes from midnight. Evenings are negative, so 23:00 is -60 and
// a night never wraps.

// The order is the order they are asked in.
export const QUESTIONS = [
  { id: 'onset', min: -300, max: 360, start: () => -30 },
  { id: 'wake', min: 240, max: 840, start: (a) => Math.min(840, Math.max(240, a.onset + 480)) },
  { id: 'need', options: ['6', '7', '8', '9', 'unsure'] },
  { id: 'peak', options: ['morning', 'midday', 'evening', 'unsure'] },
  { id: 'start', options: ['fresh', 'slow', 'hard'] },
  { id: 'alarm', min: 240, max: 720, start: () => 420, skip: 'none' },
  { id: 'caffeine', options: ['none', 'morning', 'afternoon', 'evening'] },
  { id: 'lastHour', options: ['screens', 'work', 'active', 'calm'] },
  { id: 'trouble', options: ['falling', 'waking', 'early', 'rising', 'none'] },
  { id: 'bedroom', options: ['light', 'noise', 'heat', 'phone', 'none'] },
];

export const STEP = 15;
const round = (m) => Math.round(m / STEP) * STEP;

// A night between 3 and 14 hours; anything else is a slip of the finger.
export const nightIsPlausible = (onset, wake) => wake - onset >= 180 && wake - onset <= 840;

const valid = (q, v) =>
  q.options ? q.options.includes(v) : v === q.skip || (Number.isInteger(v) && v >= q.min && v <= q.max && v % STEP === 0);

// Keeps only answers this version understands, whatever was saved.
export function cleanAnswers(raw) {
  const out = {};
  QUESTIONS.forEach((q) => {
    const v = raw?.[q.id];
    if (v !== undefined && v !== null && valid(q, v)) out[q.id] = v;
  });
  if ('wake' in out && !('onset' in out && nightIsPlausible(out.onset, out.wake))) delete out.wake;
  return out;
}

// Index of the first unanswered question, or 10 when all are answered.
export const firstMissing = (a) => {
  const i = QUESTIONS.findIndex((q) => !(q.id in a));
  return i < 0 ? QUESTIONS.length : i;
};
export const isComplete = (a) => firstMissing(a) === QUESTIONS.length;

export function buildRoutine(a) {
  const felt = a.need === 'unsure' ? 450 : Number(a.need) * 60;
  const sleep = Math.max(420, felt); // adults: 7 h or more (Watson 2015)

  // Chronotype = middle of the night on free days. Hours slept beyond the need
  // are catch-up sleep and would make anyone look late, so they are left out
  // (same reasoning as the Munich questionnaire, Roenneberg 2003).
  const mid = a.onset + Math.min(a.wake - a.onset, felt) / 2;
  // How the person feels only tips the scales near a limit: 30 minutes at most.
  const nudge = { morning: -15, evening: 15 }[a.peak] || 0;
  const nudge2 = { fresh: -15, hard: 15 }[a.start] || 0;
  const score = mid + nudge + nudge2;
  const type = score < 240 ? 'early' : score < 300 ? 'middle' : 'late';

  // The alarm is the latest possible time. If the body wakes earlier, follow it.
  const natural = round(mid + sleep / 2);
  const rise = a.alarm === 'none' ? natural : Math.min(a.alarm, natural);
  const asleep = rise - sleep;
  const lights = asleep - STEP;

  // How much earlier than their own rhythm this asks them to fall asleep.
  const gap = a.onset - asleep;

  const steps = [
    { id: 'rise', at: rise, habit: 'w1h2' },
    { id: 'light', at: rise + STEP, habit: 'w1h1' },
  ];
  if (a.caffeine !== 'none') steps.push({ id: 'caffeine', at: lights - 540 });
  if (a.trouble === 'falling') steps.push({ id: 'shower', at: lights - 90 });
  steps.push({ id: 'dim', at: lights - 60, habit: 'w1h4' });
  if (a.trouble === 'falling' || a.lastHour === 'work') steps.push({ id: 'note', at: lights - 30 });
  if (a.bedroom === 'phone') steps.push({ id: 'phone', at: lights - STEP, habit: 'w1h3' });
  steps.push({ id: 'lights', at: lights, habit: 'w2h2' });

  return {
    type,
    mid,
    sleep,
    raised: felt < sleep,
    rise,
    asleep,
    lights,
    earlierThanAlarm: a.alarm !== 'none' && rise < a.alarm,
    // Move in small steps only when the goal is far from today's rhythm.
    shift: gap > 30 ? { gap, from: lights + gap, big: gap >= 120 } : null,
    steps,
    tips: [a.trouble, a.bedroom === 'phone' ? 'none' : a.bedroom].filter((x) => x !== 'none'),
  };
}
