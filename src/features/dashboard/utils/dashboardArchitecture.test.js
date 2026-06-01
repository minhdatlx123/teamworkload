import { describe, expect, it } from 'vitest';
import { mockDashboardTemplates } from '../data/mockDashboardTemplates.js';
import { calculateCompletionRate, countTasksByStatus } from './dashboardCalculations.js';
import { getDashboardWidgetDefinition } from './widgetRegistry.js';

describe('dashboard architecture', () => {
  it('keeps every Vietnamese-friendly template widget backed by registry metadata', () => {
    const widgetIds = mockDashboardTemplates.flatMap(template => template.widgets);

    expect(widgetIds.every(widgetId => getDashboardWidgetDefinition(widgetId))).toBe(true);
    expect(mockDashboardTemplates.map(template => template.name)).toEqual([
      'Tiến độ team',
      'Khối lượng công việc',
      'Việc gần deadline',
      'Hiệu suất thành viên',
      'Báo cáo theo brand/client',
      'Tổng quan cho founder/owner',
    ]);
  });

  it('derives simple future dashboard metrics from task data', () => {
    const tasks = [
      { id: 'task_1', status: 'Done' },
      { id: 'task_2', status: 'Todo' },
    ];

    expect(calculateCompletionRate(tasks)).toBe(50);
    expect(countTasksByStatus(tasks)).toEqual({ Done: 1, Todo: 1 });
  });
});
