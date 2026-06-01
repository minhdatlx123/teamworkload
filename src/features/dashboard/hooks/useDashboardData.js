import { mockDashboards } from '../data/mockDashboardData.js';
import { mockDashboardTemplates } from '../data/mockDashboardTemplates.js';

export function useDashboardData() {
  return {
    dashboards: mockDashboards,
    templates: mockDashboardTemplates,
  };
}
