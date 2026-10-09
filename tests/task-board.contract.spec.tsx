import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TaskBoard } from '../src/TaskBoard';

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
    if (String(args[0]).includes('Maximum update depth exceeded')) {
      throw new Error('The task board entered an update loop.');
    }
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

function taskTitles(): string[] {
  return within(screen.getByRole('list', { name: 'Tasks' }))
    .getAllByRole('listitem')
    .map((item) => item.querySelector('span')?.textContent ?? '');
}

describe('public task board behavior', () => {
  it('shows all six tasks on initial load', () => {
    render(<TaskBoard />);

    expect(taskTitles()).toHaveLength(6);
    expect(screen.getByText('6 of 6 tasks')).toBeInTheDocument();
  });

  it('filters to open tasks and remains responsive', async () => {
    render(<TaskBoard />);
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));

    expect(taskTitles()).toEqual([
      'Ship invoice export',
      'Review onboarding copy',
      'Add rate limit to /login',
    ]);
    expect(screen.getByText('3 of 6 tasks')).toBeInTheDocument();
  });

  it('filters by task title or assignee', async () => {
    render(<TaskBoard />);
    await userEvent.type(screen.getByLabelText('Search tasks'), 'yuki');

    expect(taskTitles()).toEqual(['Ship invoice export', 'Upgrade Postgres to 16']);
  });

  it('combines status and search filters', async () => {
    render(<TaskBoard />);
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    await userEvent.type(screen.getByLabelText('Search tasks'), 'amine');

    expect(taskTitles()).toEqual(['Add rate limit to /login']);
  });
});
