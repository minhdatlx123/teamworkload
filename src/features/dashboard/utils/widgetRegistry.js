/**
 * Task Tracker / Members / Workspace Nodes
 * -> dashboardCalculations
 * -> widgetRegistry
 * -> DashboardHome / future DashboardCanvas
 */

/** @type {Record<import('../types/dashboardTypes.js').DashboardWidgetType, import('../types/dashboardTypes.js').DashboardWidgetDefinition>} */
export const dashboardWidgetRegistry = Object.freeze({
  task_completion_rate: createWidget('task_completion_rate', 'Tỷ lệ hoàn thành', ['tasks']),
  tasks_by_status: createWidget('tasks_by_status', 'Công việc theo trạng thái', ['tasks']),
  overdue_tasks: createWidget('overdue_tasks', 'Việc quá hạn', ['tasks']),
  blocked_tasks: createWidget('blocked_tasks', 'Việc đang bị block', ['tasks']),
  workload_by_member: createWidget('workload_by_member', 'Workload theo thành viên', ['tasks', 'members']),
  tasks_by_team: createWidget('tasks_by_team', 'Công việc theo team', ['tasks', 'members']),
  upcoming_deadlines: createWidget('upcoming_deadlines', 'Deadline sắp tới', ['tasks']),
  priority_breakdown: createWidget('priority_breakdown', 'Phân bổ độ ưu tiên', ['tasks']),
  project_health: createWidget('project_health', 'Sức khỏe dự án', ['tasks', 'projects']),
  weekly_output: createWidget('weekly_output', 'Output hàng tuần', ['tasks', 'members']),
});

export function getDashboardWidgetDefinition(widgetId) {
  return dashboardWidgetRegistry[widgetId];
}

function createWidget(id, label, dataSources) {
  return {
    id,
    label,
    description: `${label} được tính tự động từ dữ liệu nguồn.`,
    dataSources,
  };
}
