import { CheckBox } from './ui.jsx';

// One habit in a list. The tick and the row are two separate buttons: the row
// opens the habit, the tick adopts it.
export default function HabitRow({ habit, t, done, selected, onToggle, onOpen, trailing }) {
  return (
    <li
      className="row"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        padding: '4px 10px 4px 6px',
        borderRadius: 'var(--radius-md)',
        background: selected ? 'var(--color-accent-200)' : undefined,
      }}
    >
      <CheckBox done={done} onClick={onToggle} label={t.habit.tick(habit.title)} />
      <button
        type="button"
        onClick={onOpen}
        aria-current={selected || undefined}
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: 60,
          padding: '8px 6px',
          border: 'none',
          background: 'transparent',
          textAlign: 'left',
          cursor: 'pointer',
          borderRadius: 'var(--radius-sm)',
        }}
      >
        <span style={{ display: 'block', fontSize: 17, fontWeight: 600, lineHeight: 1.35 }}>{habit.title}</span>
        <span style={{ display: 'block', fontSize: 15, lineHeight: 1.45, color: 'var(--color-neutral-700)', marginTop: 2 }}>
          {habit.micro}
        </span>
      </button>
      {trailing}
    </li>
  );
}
