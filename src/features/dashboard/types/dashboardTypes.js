/**
 * @typedef {'owner' | 'manager' | 'member'} DashboardTargetRole
 */

/**
 * @typedef {'task_completion_rate' | 'tasks_by_status' | 'overdue_tasks' | 'blocked_tasks' | 'workload_by_member' | 'tasks_by_team' | 'upcoming_deadlines' | 'priority_breakdown' | 'project_health' | 'weekly_output'} DashboardWidgetType
 */

/**
 * @typedef {Object} DashboardWidget
 * @property {string} id
 * @property {DashboardWidgetType} type
 * @property {string} [title]
 * @property {Record<string, unknown>} [config]
 * @property {{ x: number, y: number, w: number, h: number }} [layout]
 */

/**
 * @typedef {Object} Dashboard
 * @property {string} id
 * @property {string} name
 * @property {string} [workspaceId]
 * @property {string} [templateId]
 * @property {DashboardWidget[]} widgets
 * @property {Record<string, unknown>} [metadata]
 */

/**
 * @typedef {Object} DashboardTemplate
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {DashboardTargetRole} targetRole
 * @property {DashboardWidgetType[]} widgets
 */

/**
 * @typedef {Object} DashboardWidgetDefinition
 * @property {DashboardWidgetType} id
 * @property {string} label
 * @property {string} description
 * @property {string[]} dataSources
 */

export {};
