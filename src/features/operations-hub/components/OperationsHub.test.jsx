import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MyTasksWidget, TaskRow } from './OperationsHub.jsx';

const baseTask = {
  id: 't-test',
  task: 'Polish task row interactions',
  owner: 'Muoi',
  status: 'Review',
  prio: 'High',
  deadline: '2026-06-01',
};

afterEach(() => {
  cleanup();
});

describe('TaskRow', () => {
  it('keeps the task title, priority, deadline, and metadata visible', () => {
    render(<TaskRow task={baseTask} />);

    expect(screen.getByRole('group', { name: 'Task: Polish task row interactions' })).toBeInTheDocument();
    expect(screen.getByText('Polish task row interactions')).toBeInTheDocument();
    expect(screen.getByText('High')).toBeInTheDocument();
    expect(screen.getByText('3 days left')).toBeInTheDocument();
    expect(screen.getByText('Muoi · Review')).toBeInTheDocument();
  });

  it('exposes premium row actions without removing existing checkbox behavior', () => {
    render(<TaskRow task={{ ...baseTask, status: 'Done' }} />);

    expect(screen.getByRole('checkbox')).toBeChecked();
    expect(screen.getByRole('button', { name: 'View task details' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Comment on task' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Edit task' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'More task actions' })).toBeInTheDocument();
  });
});

describe('MyTasksWidget accordion', () => {
  it('keeps task groups accessible while toggling animated panel classes', () => {
    const groups = [
      {
        id: 'in-progress',
        label: 'IN PROGRESS',
        items: [baseTask],
      },
    ];
    let openGroups = { 'in-progress': true };
    const onToggleGroup = (groupId) => {
      openGroups = { ...openGroups, [groupId]: !openGroups[groupId] };
      rerender(
        <MyTasksWidget
          groups={groups}
          openGroups={openGroups}
          onToggleGroup={onToggleGroup}
          onAddTask={() => {}}
        />,
      );
    };

    const { container, rerender } = render(
      <MyTasksWidget
        groups={groups}
        openGroups={openGroups}
        onToggleGroup={onToggleGroup}
        onAddTask={() => {}}
      />,
    );

    const trigger = screen.getByRole('button', { name: /IN PROGRESS/i });
    const panel = container.querySelector('#task-group-panel-in-progress');

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(panel).toHaveClass('task-group-panel', 'is-open');

    fireEvent.click(trigger);

    expect(screen.getByRole('button', { name: /IN PROGRESS/i })).toHaveAttribute('aria-expanded', 'false');
    expect(container.querySelector('#task-group-panel-in-progress')).toHaveClass('task-group-panel', 'is-closed');
  });
});
