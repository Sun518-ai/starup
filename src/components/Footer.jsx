const FILTERS = [
  { key: 'all', label: 'All', href: '#/' },
  { key: 'active', label: 'Active', href: '#/active' },
  { key: 'completed', label: 'Completed', href: '#/completed' },
]

export default function Footer({
  remaining,
  filter,
  hasCompleted,
  onClearCompleted,
}) {
  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{remaining}</strong> {remaining === 1 ? 'item' : 'items'} left
      </span>
      <ul className="filters">
        {FILTERS.map((f) => (
          <li key={f.key}>
            <a href={f.href} className={filter === f.key ? 'selected' : ''}>
              {f.label}
            </a>
          </li>
        ))}
      </ul>
      {hasCompleted && (
        <button className="clear-completed" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  )
}
