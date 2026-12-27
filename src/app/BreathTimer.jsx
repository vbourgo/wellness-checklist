import { useEffect, useState } from 'react';
import { filled, ghost } from './ui.jsx';

// One 4-7-8 cycle, second by second.
const PHASES = [
  ['in', 4],
  ['hold', 7],
  ['out', 8],
];
const CYCLE = 19;
const CYCLES = 4;

const at = (second) => {
  let s = second % CYCLE;
  for (const [phase, length] of PHASES) {
    if (s < length) return { phase, left: length - s, length };
    s -= length;
  }
  return null;
};

export default function BreathTimer({ t }) {
  const tb = t.breath;
  const [second, setSecond] = useState(null); // null: not running
  const [finished, setFinished] = useState(false);
  const running = second !== null;

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setSecond((s) => (s === null ? s : s + 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (second !== null && second >= CYCLE * CYCLES) {
      setSecond(null);
      setFinished(true);
    }
  }, [second]);

  const now = running ? at(second) : null;
  const big = now && now.phase !== 'out';

  return (
    <section
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        flexWrap: 'wrap',
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-lg)',
        padding: 20,
        margin: '24px 0 0',
      }}
    >
      <div style={{ width: 96, height: 96, display: 'grid', placeItems: 'center', flex: 'none' }}>
        <div
          style={{
            gridArea: '1 / 1',
            width: 96,
            height: 96,
            borderRadius: 999,
            background: 'var(--color-accent-2)',
            transform: `scale(${big ? 1 : 0.6})`,
            transition: `transform ${now && now.phase !== 'hold' ? now.length : 0.4}s ease-in-out`,
          }}
        />
        {now && <div style={{ gridArea: '1 / 1', position: 'relative', fontSize: 30, fontWeight: 700 }}>{now.left}</div>}
      </div>
      <div style={{ flex: '1 1 160px' }}>
        <div aria-live="polite" style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.3 }}>
          {now ? tb[now.phase] : finished ? tb.done : tb.title}
        </div>
        <div style={{ fontSize: 15, color: 'var(--color-neutral-700)', margin: '2px 0 12px' }}>
          {now ? tb.cycle(Math.floor(second / CYCLE) + 1) : tb.note}
        </div>
        <button
          type="button"
          onClick={() => {
            setFinished(false);
            setSecond(running ? null : 0);
          }}
          style={running ? ghost : filled}
        >
          {running ? tb.stop : finished ? tb.again : tb.start}
        </button>
      </div>
    </section>
  );
}
