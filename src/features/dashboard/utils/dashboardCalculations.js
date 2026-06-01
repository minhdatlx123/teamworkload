/**
 * Future data flow:
 * Task Tracker / Members / Workspace Nodes
 * -> dashboardCalculations
 * -> widgetRegistry
 * -> DashboardHome / future DashboardCanvas
 */

export function calculateCompletionRate(tasks = []) {
  if (!tasks.length) return 0;
  return Math.round((tasks.filter(task => task.status === 'Done').length / tasks.length) * 100);
}

export function countTasksByStatus(tasks = []) {
  return tasks.reduce((counts, task) => ({
    ...counts,
    [task.status]: (counts[task.status] || 0) + 1,
  }), {});
}
