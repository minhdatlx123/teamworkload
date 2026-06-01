/**
 * @type {import('../types/dashboardTypes.js').DashboardTemplate[]}
 */
export const mockDashboardTemplates = [
  {
    id: 'template_team_progress',
    name: 'Tiến độ team',
    description: 'Theo dõi tỷ lệ hoàn thành, trạng thái công việc và các việc đang bị block.',
    targetRole: 'manager',
    widgets: ['task_completion_rate', 'tasks_by_status', 'blocked_tasks'],
  },
  {
    id: 'template_workload',
    name: 'Khối lượng công việc',
    description: 'Xem workload theo thành viên và team để cân bằng nguồn lực.',
    targetRole: 'manager',
    widgets: ['workload_by_member', 'tasks_by_team', 'priority_breakdown'],
  },
  {
    id: 'template_deadline_risk',
    name: 'Việc gần deadline',
    description: 'Tổng hợp việc quá hạn, sắp tới hạn và các rủi ro cần xử lý.',
    targetRole: 'manager',
    widgets: ['overdue_tasks', 'upcoming_deadlines', 'blocked_tasks'],
  },
  {
    id: 'template_member_performance',
    name: 'Hiệu suất thành viên',
    description: 'Tổng hợp output hàng tuần và tiến độ theo từng thành viên.',
    targetRole: 'manager',
    widgets: ['weekly_output', 'workload_by_member', 'task_completion_rate'],
  },
  {
    id: 'template_client_brand_report',
    name: 'Báo cáo theo brand/client',
    description: 'Chuẩn bị báo cáo tiến độ dự án rõ ràng cho brand hoặc client.',
    targetRole: 'manager',
    widgets: ['project_health', 'task_completion_rate', 'upcoming_deadlines'],
  },
  {
    id: 'template_founder_overview',
    name: 'Tổng quan cho founder/owner',
    description: 'Theo dõi sức khỏe dự án, workload và rủi ro ở cấp quản lý.',
    targetRole: 'owner',
    widgets: ['project_health', 'workload_by_member', 'overdue_tasks', 'weekly_output'],
  },
];
