# ARCHITECTURE.md

## Purpose

This document defines the frontend architecture rules for TeamWorkload.

The goal is to keep the codebase:

- scalable
- maintainable
- readable
- easy to refactor
- safe for AI-assisted development

TeamWorkload is evolving from a static dashboard into a collaborative workspace operating system.

The architecture must support future features such as:

- Workspace Tree
- Org Chart
- Role/Permission Visualization
- Dynamic Workspace Views
- Google Sheets Sync
- Supabase Database
- Realtime Collaboration
- AI Workload Insights

But this document focuses on frontend structure only.

---

## Current Phase

Current phase:

```txt
Frontend Architecture + Workspace UI Foundation
```

Do not implement yet unless explicitly requested:

- backend
- Supabase
- authentication
- realtime sync
- Google Sheets API
- production RBAC enforcement

---

## Existing Project Structure

The current project may still contain legacy folders:

```txt
src/
├── components/
├── modules/
├── lib/
├── App.jsx
├── main.jsx
├── state.js
└── styles.css
```

These folders are allowed to remain for now.

Do not move or refactor all legacy files unless explicitly requested.

---

## Target Source Structure

New scalable features should be added using this structure:

```txt
src/
├── app/
│   ├── App.jsx
│   ├── providers/
│   └── routes/
│
├── features/
│   ├── workspace/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── org-chart/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── permissions/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── tasks/
│   ├── ai/
│   ├── analytics/
│   └── sheets-import/
│
├── entities/
│   ├── user/
│   ├── workspace/
│   ├── task/
│   ├── role/
│   └── permission/
│
├── shared/
│   ├── ui/
│   ├── hooks/
│   ├── utils/
│   ├── types/
│   ├── constants/
│   └── lib/
│
├── services/
│   ├── api/
│   ├── supabase/
│   └── sheets/
│
├── stores/
└── styles/
```

---

## Migration Rule

Do not migrate everything at once.

Correct migration strategy:

```txt
1. Keep legacy folders working.
2. Add new feature folders.
3. Build new features inside src/features.
4. Replace old UI sections gradually.
5. Migrate legacy components only when necessary.
```

Incorrect strategy:

```txt
Move all components immediately.
Rewrite App.jsx completely.
Refactor global state while adding a new feature.
```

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

- `features` can import from `shared`
- `features` can import from `entities`
- `app` can import from `features`
- `app` can import from `shared`

Not allowed:

- `shared` importing from `features`
- `entities` importing from `features`
- one feature directly mutating another feature's internal state
- UI components owning large business logic

---

## Folder Responsibility

### `app/`

Application shell.

Contains:

- app root
- providers
- routing
- layout composition

Should not contain:

- business logic
- large feature components
- mock data

---

### `features/`

Feature-specific modules.

Examples:

- workspace
- org-chart
- permissions
- tasks
- sheets-import
- analytics
- ai

Each feature may contain:

```txt
components/
data/
hooks/
types/
utils/
```

---

### `entities/`

Core domain models shared across features.

Examples:

- user
- workspace
- task
- role
- permission

Use this when multiple features need the same domain concept.

---

### `shared/`

Reusable app-wide utilities and UI.

Contains:

- reusable UI components
- hooks
- helpers
- constants
- generic types

Shared code must not know about product-specific feature details.

---

### `services/`

External integration layer.

Future examples:

- Supabase client
- Google Sheets API client
- backend API wrapper

Do not add external service logic inside UI components.

---

### `stores/`

Global state only when necessary.

Avoid dumping everything into one global store.

Use global state only for:

- authenticated user
- selected workspace
- app-wide UI preferences
- future server state cache if needed

---

## Component Rules

Components should be:

- small
- readable
- focused
- reusable where appropriate

Avoid:

- 500-line components
- duplicated JSX blocks
- deeply nested inline logic
- mock data inside components
- business rules inside visual components

Preferred pattern:

```txt
components/ → rendering and interaction
hooks/      → state and behavior
data/       → mock data
types/      → domain models
utils/      → pure helper functions
```

---

## State Rules

Separate state into clear categories.

### UI State

Examples:

- expanded node ids
- selected node id
- opened modal
- active tab
- opened context menu
- hover/focus state

Allowed location:

- local component state
- feature-level hooks

---

### Domain State

Examples:

- workspace nodes
- org nodes
- roles
- permissions
- tasks
- members

Allowed location for now:

- feature mock data
- feature hooks

Future location:

- backend/database
- server state store

---

### Server State

Examples:

- Supabase rows
- auth session
- realtime subscription payload
- Google Sheets sync state

Do not implement server state until explicitly requested.

---

## Workspace Tree Architecture

Workspace Tree is the core navigation and identity system.

It must support:

- recursive nesting
- unlimited depth
- expand/collapse
- selected node
- custom icon
- custom color
- future permission visualization
- future database persistence
- future realtime sync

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

Recommended frontend model:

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

- `parentId` prepares the model for future database storage.
- `children` is allowed for frontend recursive rendering.
- Do not use fixed-depth structures.
- Do not place tree mock data inside UI components.

---

## Org Chart Architecture

Org Chart and Workspace Tree are related but not identical.

Org Chart answers:

```txt
Who reports to whom?
```

Workspace Tree answers:

```txt
What can this team access and work on?
```

Do not merge org chart data directly into workspace tree data unless explicitly requested.

Recommended future org model:

```ts
export interface OrgNode {
  id: string;
  userId?: string;
  name: string;
  roleId: string;
  managerId: string | null;
  teamId?: string;
  color?: string;
  icon?: string;
}
```

---

## Permission Architecture

Use RBAC.

RBAC = Role-Based Access Control.

Default role concepts:

- owner
- manager
- member
- viewer

Do not write business logic directly like:

```ts
if (user.role === "manager") {
  // allow action
}
```

Use permission helper functions instead:

```ts
canManageMembers(user, workspace)
canEditTask(user, task)
canDeleteWorkspace(user, workspace)
canManageOrgChart(user, workspace)
canViewAnalytics(user, workspace)
```

Reason:

- role names may change
- custom roles may exist later
- permissions need to become configurable later

Frontend permission guards are for UX only.

Future backend/database security must still enforce permissions.

---

## Dynamic Content Renderer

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

Use a registry pattern when possible:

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

Avoid one giant component with many nested conditionals.

---

## Mock Data Rules

Mock data is allowed during frontend architecture.

Rules:

- keep mock data inside `data/` folders
- do not hide mock data inside components
- shape mock data like future database rows
- include realistic ids
- include realistic `parentId` relationships for tree data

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

## Utility Rules

Utilities should be pure functions when possible.

Good examples:

```ts
findNodeById(nodes, nodeId)
flattenTree(nodes)
buildTreeFromFlatRows(rows)
getNodePath(nodes, nodeId)
sortNodesByOrder(nodes)
```

Do not mix utility logic inside render JSX.

---

## Build Safety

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