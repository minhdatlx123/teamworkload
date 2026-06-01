import { useMemo } from 'react';
import {
  buildGoals,
  buildOperationsPulse,
  buildProjects,
  buildTaskGroups,
} from '../utils/operationsHubCalculations.js';

export function useOperationsHubData(data) {
  // Adapter for today's clean legacy state. Future server data can replace this
  // input without moving calculation logic back into OperationsHub.
  const groupedTasks = useMemo(() => buildTaskGroups(data.tasks), [data.tasks]);
  const goals = useMemo(() => buildGoals(data), [data]);
  const projects = useMemo(() => buildProjects(data), [data]);
  const pulse = useMemo(() => buildOperationsPulse(data), [data]);

  return { groupedTasks, goals, projects, pulse };
}
