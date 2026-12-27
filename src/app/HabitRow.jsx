import { ChevronRight } from '../components/Icons.jsx';
import { CheckBox, Link } from './ui.jsx';

// One habit in a pillar. The tick and the row are separate: the row opens the
// habit, the tick adopts it.
export default function HabitRow({ habit, t, go, done, selected, first, onToggle }) {
  return (
    <li
      className="row"
      style={{ display: 'flex', alignItems: 'center', paddingLeft: 8, background: selected ? 'var(--p-tint)' : undefined }}
    >
      <CheckBox done={done} onClick={onToggle} label={t.habit.tick(habit.title)} />
      <Link
        to={`app/programme/${habit.id}`}
        go={go}
        aria-current={selected || undefined}
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: 76,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginLeft: 6,
          padding: '13px 16px 13px 4px',
          borderTop: first ? 'none' : '1px solid var(--line)',
          color: 'inherit',
          textDecoration: 'none',
          outlineOffset: -3,
        }}
      >
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontWeight: 600, lineHeight: 1.3 }}>{habit.title}</span>
          <span style={{ display: 'block', fontSize: 15, lineHeight: 1.4, color: 'var(--muted)', marginTop: 3 }}>{habit.micro}</span>
        </span>
        <ChevronRight size={16} color="var(--muted)" />
      </Link>
    </li>
  );
}
