# DASHBOARD_ARCHITECTURE.md

## Purpose

This document defines the architecture for the Dashboard module.

Dashboard must be separate from Operations Hub.

---

## Product Separation

### Operations Hub

Operations Hub is the daily working overview.

It can contain:

- Operations Pulse
- Target Progress
- AI Brief
- My Tasks
- Reminders
- Projects
- Calendar

Operations Hub answers:

    What is happening today?

---

### Dashboard

Dashboard is a reporting and visualization builder.

It should allow users to:

- create dashboards
- choose templates
- visualize task progress
- visualize workload
- track team/member progress
- generate manager/CEO reports
- sync with task tracker data

Dashboard answers:

    What does the data say?

---

## Data Flow

    Task Tracker
    → task data

    Members / OrgChart
    → people/team/role data

    WorkTree
    → workspace/project/folder structure

    Dashboard Calculations
    → metrics

    Dashboard Widgets
    → visual components

    Reports
    → written summary based on dashboard data

---

## Dashboard Module Structure

    src/features/dashboard/
    ├── components/
    │   ├── DashboardHome.jsx
    │   ├── DashboardTemplateGallery.jsx
    │   ├── DashboardCanvas.jsx
    │   ├── DashboardWidget.jsx
    │   └── widgets/
    │       ├── TeamProgressWidget.jsx
    │       ├── WorkloadWidget.jsx
    │       ├── DeadlineRiskWidget.jsx
    │       ├── MemberPerformanceWidget.jsx
    │       └── ProjectHealthWidget.jsx
    │
    ├── data/
    │   ├── mockDashboardTemplates.js
    │   └── mockDashboardData.js
    │
    ├── hooks/
    │   └── useDashboardData.js
    │
    ├── types/
    │   └── dashboardTypes.js
    │
    └── utils/
        ├── dashboardCalculations.js
        └── widgetRegistry.js

---

## Dashboard Template Model

    {
      id: "template_team_progress",
      name: "Team Progress Dashboard",
      description: "Track completion rate, blocked tasks, and team output.",
      targetRole: "manager",
      widgets: [
        "task_completion_rate",
        "tasks_by_status",
        "overdue_tasks",
        "blocked_tasks"
      ]
    }

---

## Dashboard Model

    {
      id: "dashboard_butr_weekly",
      workspaceId: "workspace_butr",
      name: "BUTR Weekly Report",
      templateId: "template_client_report",
      createdBy: "user_hoang",
      widgets: [],
      filters: {
        workspaceId: "workspace_butr",
        teamId: null,
        dateRange: "this_week"
      }
    }

---

## Widget Model

    {
      id: "widget_completion_rate",
      type: "task_completion_rate",
      title: "Completion Rate",
      dataSource: "tasks",
      filters: {
        status: ["done", "in_progress", "blocked"]
      },
      layout: {
        x: 0,
        y: 0,
        w: 4,
        h: 2
      }
    }

---

## Template Types

Initial templates:

1. Team Progress Dashboard
2. Workload Dashboard
3. Deadline Risk Dashboard
4. Member Performance Dashboard
5. Client/Brand Report Dashboard
6. Founder Overview Dashboard

---

## Widget Types

Initial widget types:

- task_completion_rate
- tasks_by_status
- overdue_tasks
- blocked_tasks
- workload_by_member
- tasks_by_team
- upcoming_deadlines
- priority_breakdown
- project_health
- weekly_output

---

## Dashboard Calculation Rules

Dashboard must not manually store calculated numbers if they can be derived.

Good:

    calculateCompletionRate(tasks)

Bad:

    store completionRate manually everywhere

Utility examples:

- calculateCompletionRate(tasks)
- countTasksByStatus(tasks)
- getOverdueTasks(tasks, today)
- getTasksDueSoon(tasks, days)
- groupTasksByMember(tasks)
- groupTasksByTeam(tasks)
- calculateWorkloadScore(memberTasks)

---

## Dashboard Builder MVP Flow

1. User opens Dashboards.
2. User clicks Create Dashboard.
3. User chooses template.
4. User chooses data source:
   - workspace
   - brand/client
   - team
   - project
5. App creates dashboard from template.
6. Widgets render using mock task data.
7. Later, widgets sync with real task tracker data.

---

## Vietnamese Market Naming

The current mixed daily overview page should be called:

    Tổng quan

The real dashboard builder/reporting module should be called:

    Dashboard

Dashboard templates should use Vietnamese-friendly names such as:

- Tiến độ team
- Khối lượng công việc
- Việc gần deadline
- Hiệu suất thành viên
- Báo cáo theo brand/client
- Tổng quan cho founder/owner

## Important Rule

Dashboard is a view layer.

Task Tracker is the work data source.

Dashboard should not become the place where users manually enter task data like Excel.

Users should not need to write formulas.

They choose templates and data source.

The app calculates and visualizes automatically.