import { useRef, useState } from 'react';
import { tasks, type StatusFilter } from './data';
import { useVisibleTasks } from './useVisibleTasks';

const filters: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'done', label: 'Done' },
];

export function TaskBoard() {
  const [status, setStatus] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');
  const visible = useVisibleTasks(tasks, status, query);
  const renders = useRef(0);
  renders.current += 1;

  return (
    <section className="board">
      <div className="toolbar">
        <div className="chips" role="group" aria-label="Filter by status">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              aria-pressed={status === filter.value}
              onClick={() => setStatus(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <label className="search">
          <span>Search tasks</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title or person" />
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="empty">No tasks match.</p>
      ) : (
        <ul aria-label="Tasks">
          {visible.map((task) => (
            <li key={task.id}>
              <span>{task.title}</span>
              <small>{task.assignee}</small>
              <em className={task.status}>{task.status}</em>
            </li>
          ))}
        </ul>
      )}

      <footer>
        <span>{visible.length} of {tasks.length} tasks</span>
        <span className="dev-badge">renders: {renders.current}</span>
      </footer>
    </section>
  );
}
