export type Status = 'open' | 'done';
export type StatusFilter = Status | 'all';
export type Task = { id: number; title: string; assignee: string; status: Status };

export const tasks: Task[] = [
  { id: 1, title: 'Ship invoice export', assignee: 'Yuki', status: 'open' },
  { id: 2, title: 'Fix flaky signup test', assignee: 'Amine', status: 'done' },
  { id: 3, title: 'Review onboarding copy', assignee: 'Noor', status: 'open' },
  { id: 4, title: 'Upgrade Postgres to 16', assignee: 'Yuki', status: 'done' },
  { id: 5, title: 'Add rate limit to /login', assignee: 'Amine', status: 'open' },
  { id: 6, title: 'Write release notes', assignee: 'Noor', status: 'done' },
];
