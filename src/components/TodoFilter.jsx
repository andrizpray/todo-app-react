export function TodoFilter({ filter, onFilterChange, counts }) {
  const filters = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'active', label: 'Active', count: counts.active },
    { key: 'completed', label: 'Completed', count: counts.completed },
  ];

  return (
    <div className="todo-filter">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={`filter-btn ${filter === key ? 'filter-btn--active' : ''}`}
        >
          {label}
          <span className="filter-count">({count})</span>
        </button>
      ))}
    </div>
  );
}
