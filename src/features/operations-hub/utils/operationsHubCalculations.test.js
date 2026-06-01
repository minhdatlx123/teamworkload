import { describe, expect, it } from 'vitest';
import {
  buildOperationsPulse,
  buildProjects,
  buildTaskGroups,
} from './operationsHubCalculations.js';

const sourceData = {
  members: [{ id: 'member_1', name: 'Minh' }],
  projects: [{ id: 'project_1', name: 'Launch', client: 'BUTR' }],
  tasks: [
    {
      id: 'task_1',
      pid: 'project_1',
      task: 'Prepare launch assets',
      owner: 'Minh',
      status: 'Todo',
    },
  ],
};

describe('operations hub calculations', () => {
  it('builds daily overview view models from current task-tracker-shaped data', () => {
    expect(buildTaskGroups(sourceData.tasks)).toHaveLength(3);
    expect(buildProjects(sourceData)[0].meta).toBe('1 tasks · 1 teammates');
    expect(buildOperationsPulse(sourceData)).toContainEqual({
      label: 'All tasks',
      value: 1,
      color: '#5D4037',
    });
  });
});
