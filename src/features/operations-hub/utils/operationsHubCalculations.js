import { operationsHubTaskGroups } from '../data/mockOperationsHubData.js';

/**
 * Future data flow:
 * Task Tracker / Members / Workspace Nodes
 * -> operations hub calculations
 * -> daily overview view models
 * -> OperationsHub
 */

export function buildTaskGroups(tasks) {
  const used = new Set();
  const groups = operationsHubTaskGroups.map(group => {
    const items = group.statuses.length
      ? tasks.filter(task => group.statuses.includes(normalizeStatus(task.status))).slice(0, 3)
      : tasks.filter(task => !used.has(task.id) && task.status !== 'Done').slice(0, 2);
    items.forEach(task => used.add(task.id));
    return { ...group, items };
  });

  return groups.map(group => ({
    ...group,
    items: group.items.length ? group.items : tasks.filter(task => task.status !== 'Done').slice(0, 1),
  }));
}

export function buildGoals(data) {
  const total = Math.max(data.tasks.length, 1);
  const done = data.tasks.filter(task => task.status === 'Done').length;
  const review = data.tasks.filter(task => task.status === 'Review').length;
  return [
    {
      id: 'goal-email',
      title: 'Check Emails and Messages',
      meta: 'Team workload · My Projects',
      progress: Math.round((done / total) * 100),
      color: '#287b7b',
    },
    {
      id: 'goal-client',
      title: 'Prepare status update',
      meta: 'Product launch · My Projects',
      progress: Math.max(11, Math.round((review / total) * 100)),
      color: '#bd7b16',
    },
    {
      id: 'goal-docs',
      title: 'Update project documentation',
      meta: 'Team brainstorm · My Projects',
      progress: 63,
      color: '#5A185D',
    },
  ];
}

export function buildProjects(data) {
  return data.projects.map(project => {
    const tasks = data.tasks.filter(task => task.pid === project.id);
    const teammates = new Set(tasks.map(task => task.owner)).size;
    return {
      ...project,
      meta: `${tasks.length} tasks · ${teammates || 1} teammates`,
    };
  });
}

export function buildOperationsPulse(data) {
  const totalTasks = data.tasks.length;
  const done = data.tasks.filter(task => task.status === 'Done').length;
  const blocked = data.tasks.filter(task => task.status === 'Block').length;
  const attention = data.tasks.filter(task => task.status !== 'Done').length;

  return [
    { label: 'Attention', value: attention, color: '#287b7b' },
    { label: 'Projects', value: data.projects.length, color: '#5A185D' },
    { label: 'Done', value: done, color: '#4ade80' },
    { label: 'Blocked', value: blocked, color: '#f87171' },
    { label: 'Members', value: data.members.length, color: '#bd7b16' },
    { label: 'All tasks', value: totalTasks, color: '#5D4037' },
  ];
}

export function dueLabel(deadline) {
  if (!deadline || deadline === '—') return 'Today';
  if (deadline === 'Today') return 'Today';
  return deadline.includes('2026') ? '3 days left' : deadline;
}

export function normalizeStatus(status = '') {
  if (status.includes('Dang') || status.includes('làm') || status.includes('lam')) return 'Dang lam';
  return status;
}
