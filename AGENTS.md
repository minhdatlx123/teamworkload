# AGENTS.md

## Project Name

TeamWorkload

## Product Vision

TeamWorkload is not a generic task manager.

It is a collaborative workspace operating system for modern remote teams, built around:

* Workspace Tree
* Org Chart
* Role-Based Access Control
* Visual Permission System
* Team Identity
* Future Realtime Collaboration
* Future Google Sheets Sync
* Future AI Workload Insights

The core product direction is:

> Org structure + permissions + workspace navigation + visual identity combined into one system.

Inspirations:

* VSCode Explorer for recursive workspace navigation
* Discord for role/color identity
* ClickUp for workspace hierarchy
* Notion for flexible workspace structure
* Linear for premium product feel and interaction quality

---

## Required Reading Before Coding

# Vietnam Market Rule

TeamWorkload targets the Vietnamese market first.

Before implementing user-facing UI, labels, navigation, dashboard, notification, report, workspace, or onboarding flows, also read:

- `docs/VIETNAM_MARKET_RULES.md`

Prioritize Vietnamese agency/media/content team workflows.

Use Vietnamese labels where appropriate.

Do not assume international-first positioning unless explicitly requested.

# Feature-Specific Architecture Docs

In addition to the base architecture docs, some features have their own architecture documents.

Base docs:

* `docs/ARCHITECTURE.md`
* `docs/DESIGN_SYSTEM.md`

Feature-specific docs:

- `docs/VIETNAM_MARKET_RULES.md`
* `docs/ORG_WORKTREE_SYNC.md`
* `docs/DASHBOARD_ARCHITECTURE.md`
* `docs/NOTIFICATION_ARCHITECTURE.md`

Read the correct feature-specific doc before implementing related work.

### When working on OrgChart, WorkTree, roles, policy, access, or workspace generation

Read:

* `docs/ORG_WORKTREE_SYNC.md`

### When working on Dashboard, reports, dashboard templates, dashboard widgets, or task-data visualization

Read:

* `docs/DASHBOARD_ARCHITECTURE.md`

### When working on notifications, alerts, urgent tasks, due-soon reminders, overdue tasks, mentions, or policy notifications

Read:

* `docs/NOTIFICATION_ARCHITECTURE.md`

Do not use files inside `docs/old-prompts/` unless explicitly asked.

---

## Core Product Module Boundaries

TeamWorkload has separate product modules. Do not merge their responsibilities.

### OrgChart

OrgChart is the people, role, and policy source of truth.

It owns:

* people
* manager/member hierarchy
* roles
* reporting lines
* access policies
* team ownership

### WorkTree

WorkTree is the execution structure.

It owns:

* workspace folders
* brand/client workspaces
* departments
* teams as work areas
* projects
* boards
* docs
* calendars
* analytics areas
* task containers

### Task Tracker

Task Tracker is the work data source.

It owns:

* tasks
* assignees
* priority
* due dates
* status
* completion history
* comments

### Operations Hub

Operations Hub is the daily command center.

It owns:

* daily overview
* AI brief
* reminders
* my tasks
* operations pulse
* project overview
* calendar summary

### Dashboard

Dashboard is the reporting and visualization layer.

It owns:

* dashboard templates
* dashboard creation
* dashboard widgets
* task-progress visualization
* workload visualization
* manager/CEO/founder reports

Dashboard should not become the place where users manually enter task data like Excel.

### Notification System

Notification System is the attention layer.

It owns:

* urgent task alerts
* due-soon reminders
* overdue alerts
* mentions
* workspace invites
* policy change notifications
* report/dashboard notifications

---

## Source of Truth Rules

Follow these rules strictly:

* OrgChart = policy engine
* WorkTree = execution layer
* Task Tracker = work data source
* Dashboard = reporting layer
* Operations Hub = daily overview
* Notification System = attention layer

Do not mix these responsibilities inside one large component or feature folder.

---

## Sync Rules

For MVP, OrgChart to WorkTree sync is one-way:

OrgChart → Generate WorkTree

Do not implement automatic two-way sync unless explicitly requested.

If OrgChart changes later, the future UX should be:

* Preview changes
* Apply changes
* Ignore changes

Do not silently mutate WorkTree from OrgChart changes.

---

## Dashboard Separation Rule

The current mixed operational dashboard content must be treated as Operations Hub.

The real Dashboard module must be separate.

Dashboard should focus on:

* creating dashboards
* choosing templates
* visualizing task/member/team data
* supporting reports for manager/CEO/founder

Do not put Operations Hub content inside the real Dashboard Builder.

---

## Notification Scope Rule

Notifications should protect focus, not create noise.

Good notifications:

* urgent task assigned
* task due soon
* task overdue
* comment mention
* policy changed
* report/dashboard ready

Bad notifications:

* every tiny UI change
* every hover/click
* every minor reorder
* spammy status updates



---

## Current Project Phase

The project is currently in the frontend architecture phase.

Focus now:

1. Workspace Tree
2. Org Identity System
3. Permission Visualization
4. Dynamic Content Renderer
5. Mock Data Architecture

Do not implement these yet unless explicitly requested:

* Supabase
* Authentication
* Realtime sync
* Google Sheets API
* Backend database persistence
* Production RBAC enforcement

---

## Development Rules

Before making changes:

1. Inspect the current project structure.
2. Identify the smallest safe change.
3. Identify affected files.
4. Explain the planned changes.
5. Avoid touching unrelated files.
6. Do not rewrite the whole app.

After making changes:

1. Run `npm run build`.
2. Run `npm run lint` if available.
3. Fix TypeScript/build errors.
4. Return:

   * changed files
   * summary
   * manual test steps
   * risks/notes

---

## Strict Forbidden Rules

Do not:

* rewrite the whole app
* move large folders without explicit permission
* create duplicate components
* create duplicate types
* create duplicate mock data
* create random global state
* hardcode roles as business logic
* hardcode permissions as business logic
* hardcode fixed tree depth
* hardcode team colors as permission logic
* mix UI state, domain logic, and mock data inside one large component
* add new dependencies without strong reason
* implement backend/auth/realtime before frontend architecture is stable
* change existing UI behavior unless the task asks for it

---

## Source Structure Rules

Current legacy folders may still exist:

* `src/components`
* `src/modules`
* `src/lib`
* `src/state.js`

These are legacy for now.

New large features must go inside:

```txt
src/features/
```

Reusable shared UI or utilities must go inside:

```txt
src/shared/
```

Recommended structure for new features:

```txt
src/features/workspace/
├── components/
├── data/
├── hooks/
├── types/
└── utils/

src/features/permissions/
├── data/
├── types/
└── utils/

src/features/org-chart/
├── components/
├── data/
├── hooks/
├── types/
└── utils/
```

Do not migrate old files unless explicitly requested.

---

## Layer Rules

Dependency direction:

```txt
shared
↓
entities
↓
features
↓
app
```

Allowed:

* features can import shared utilities/UI
* features can import entity types
* app can import features

Not allowed:

* shared imports features
* entities imports features
* one feature directly mutates another feature state
* UI components directly own large business logic

---

## Workspace Tree Rules

The Workspace Tree is the core product structure.

It must support:

* recursive nesting
* unlimited depth
* expand/collapse
* active selected node
* custom icon
* custom color
* role/permission visualization
* future database persistence
* future realtime sync

Never assume the tree is only 2 or 3 levels deep.

Correct mental model:

```txt
Workspace
└── Department
    └── Team
        └── Project
            └── Board
```

Incorrect mental model:

```txt
workspace.departments[0].teams[0].projects[0]
```

Use recursive node structures instead.

---

## Workspace Node Model

Use a future-database-friendly model.

Recommended shape:

```ts
export type WorkspaceNodeType =
  | "workspace"
  | "department"
  | "team"
  | "project"
  | "board"
  | "docs"
  | "calendar"
  | "analytics"
  | "member";

export interface WorkspaceNode {
  id: string;
  workspaceId: string;
  parentId: string | null;
  type: WorkspaceNodeType;
  name: string;
  icon?: string;
  color?: string;
  sortOrder: number;
  children?: WorkspaceNode[];
  metadata?: Record<string, unknown>;
}
```

Rules:

* `parentId` prepares the model for database storage.
* `children` is allowed for frontend recursive rendering.
* Do not use fixed-depth structures.
* Do not store tree mock data directly inside UI components.

---

## State Management Rules

Separate state clearly.

### UI State

Examples:

* expanded node ids
* selected node id
* opened context menu
* modal open/close
* hovered item

Allowed location:

* local component state
* feature-level hooks

### Domain State

Examples:

* workspace nodes
* org nodes
* roles
* permissions
* tasks
* members

Allowed location:

* feature mock data now
* stores/services later
* backend later

### Future Server State

Examples:

* Supabase data
* auth session
* realtime subscriptions
* Google Sheets sync state

Do not implement this until explicitly requested.

---

## Permission Architecture Rules

Use RBAC.

RBAC = Role-Based Access Control.

Default roles:

* owner
* manager
* member
* viewer

But do not write business logic directly like this:

```ts
if (user.role === "manager") {
  // allow action
}
```

Use permission helpers instead:

```ts
canManageMembers(user, workspace)
canEditTask(user, task)
canDeleteWorkspace(user, workspace)
canManageOrgChart(user, workspace)
canViewAnalytics(user, workspace)
```

Reason:

* role names may change
* custom roles may exist later
* permissions need to become configurable later

---

## Permission Keys

Use permission keys like:

```ts
export type PermissionKey =
  | "workspace.delete"
  | "workspace.invite_members"
  | "workspace.manage_roles"
  | "members.view"
  | "members.manage"
  | "tasks.view"
  | "tasks.create"
  | "tasks.edit_all"
  | "tasks.edit_own"
  | "tasks.delete"
  | "org.view"
  | "org.manage"
  | "analytics.view"
  | "settings.manage";
```

Frontend permission guards are for UX only.

Future backend/database security must still enforce permissions.

---

## Org Chart Rules

Org Chart and Workspace Tree are related but not identical.

Org Chart answers:

> Who reports to whom?

Workspace Tree answers:

> What can this team access and work on?

Do not merge org chart data directly into workspace tree data unless the task explicitly asks.

Org chart should support:

* owner
* manager
* member
* viewer
* team grouping
* color/icon identity
* future permission mapping

---

## Dynamic Content Renderer Rules

The Workspace Tree is navigation.

The main content area should render based on selected node type.

Examples:

```txt
workspace node  -> Workspace Overview
team node       -> Team View
board node      -> Board View
docs node       -> Docs View
calendar node   -> Calendar View
analytics node  -> Analytics View
member node     -> Member View
```

Use a view registry pattern when possible:

```ts
const viewRegistry = {
  workspace: WorkspaceOverview,
  team: TeamView,
  board: BoardView,
  docs: DocsView,
  calendar: CalendarView,
  analytics: AnalyticsView,
  member: MemberView,
};
```

Do not hardcode many conditional branches inside one huge component if avoidable.

---

## Design System Rules

Follow `docs/DESIGN_SYSTEM.md`.

General direction:

* soft SaaS
* modern productivity
* subtle purple accent
* clean hierarchy
* premium but not corporate
* customizable but not chaotic

Avoid:

* rainbow UI
* random gradients
* random border radius
* random shadows
* random spacing
* overly saturated node colors
* visual noise

Custom node colors are allowed, but must be subtle.

Good usage:

* small color dot
* icon tint
* soft left border
* very light background tint

Bad usage:

* full neon background
* high-saturation cards everywhere
* every tree node screaming for attention

---

## Component Rules

Components should be:

* small
* readable
* reusable
* focused on one responsibility

Avoid:

* 500-line components
* duplicated JSX blocks
* deeply nested inline logic
* business logic inside visual components
* mock data inside visual components

Preferred pattern:

```txt
components/
→ rendering and interaction

hooks/
→ state and behavior

data/
→ mock data

types/
→ TypeScript/domain models

utils/
→ pure helper functions
```

---

## Mock Data Rules

Mock data is allowed during frontend architecture.

But:

* keep mock data inside `data/` folders
* do not hide mock data inside components
* shape mock data like future database rows
* include realistic ids
* include realistic parentId relationships for tree data

Example:

```ts
{
  id: "node_video_team",
  workspaceId: "workspace_main",
  parentId: "node_content_department",
  type: "team",
  name: "Video Team",
  icon: "🎬",
  color: "#F97373",
  sortOrder: 1
}
```

---

## Build Safety Rules

Every implementation must keep the app buildable.

Run:

```bash
npm run build
```

Run if available:

```bash
npm run lint
```

If build fails:

1. Fix it.
2. Explain the cause.
3. Do not leave the project broken.

---

## Task Output Format

At the end of every implementation, return:

```txt
Changed files:
- ...

Summary:
- ...

Manual test steps:
1. ...
2. ...

Risks/notes:
- ...
```

---

## Current Priority Order

Follow this order unless explicitly changed:

1. Workspace Tree Foundation
2. Node Identity System
3. Org Structure Layer
4. Permission Visualization
5. Dynamic Content Renderer
6. Google Sheets Mock Import Flow
7. Database Design
8. Supabase Integration
9. Realtime Collaboration
10. AI Workload Layer

---

## Important Product Warning

Do not turn TeamWorkload into a random collection of features.

Every new feature must support at least one of these:

* workspace structure
* team identity
* permission clarity
* workload visibility
* collaboration flow
* future spreadsheet sync
* future AI insight

If a feature does not support the core product direction, do not add it.