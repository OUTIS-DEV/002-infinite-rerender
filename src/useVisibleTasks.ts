import { useEffect, useState } from 'react';
import type { StatusFilter, Task } from './data';

type Criteria = { status: StatusFilter; query: string };

function matches(task: Task, criteria: Criteria): boolean {
  const statusOk = criteria.status === 'all' || task.status === criteria.status;
  const text = `${task.title} ${task.assignee}`.toLowerCase();
  return statusOk && text.includes(criteria.query);
}

export function useVisibleTasks(tasks: Task[], status: StatusFilter, query: string): Task[] {
  const [visible, setVisible] = useState<Task[]>(tasks);
  const criteria: Criteria = { status, query: query.trim().toLowerCase() };

  useEffect(() => {
    if (criteria.status === 'all' && criteria.query === '') {
      setVisible(tasks);
      return;
    }
    setVisible(tasks.filter((task) => matches(task, criteria)));
  }, [tasks, criteria]);

  return visible;
}
