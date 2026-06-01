# ORG_WORKTREE_SYNC.md

## Purpose

This document defines the architecture for syncing OrgChart structure into WorkTree.

Core idea:

- OrgChart = policy and people source of truth
- WorkTree = execution workspace/folder structure

The system should support an agency/company managing multiple brand/client workspaces.

---

## Core Product Model

Structure:

    Organization
    └── Brand Workspace
        ├── OrgChart
        └── WorkTree

Example:

    Organization: Minh Agency

    Brand Workspaces:
    - BUTR — Tiệm bánh
    - Tiệm Nướng Nọ
    - Brand C

Each Brand Workspace has:

- one OrgChart
- one WorkTree
- its own members
- its own policies
- its own tasks
- its own dashboards/reports

---

## Source of Truth Rules

### OrgChart owns

- people
- manager/member hierarchy
- roles
- reporting lines
- access policies
- team ownership

### WorkTree owns

- workspace folders
- departments
- teams as work areas
- projects
- boards
- docs
- calendars
- analytics areas
- task containers

### Dashboard owns

- visual reports
- progress views
- workload summaries
- manager/CEO reporting

### Task Tracker owns

- task data
- status
- priority
- assignee
- due date
- completion history

---

## Sync Rule

The sync direction for MVP is one-way:

    OrgChart → Generate WorkTree

Do not implement automatic two-way sync yet.

Reason:

Two-way sync between OrgChart and WorkTree can create conflicts.

Future behavior:

If OrgChart changes, show:

    OrgChart changed. Apply updates to WorkTree?

Options:

- Preview changes
- Apply changes
- Ignore changes

---

## Create Workspace From OrgChart Flow

User clicks `+` in Workspace Explorer.

Options:

- Blank Workspace
- From OrgChart
- From Template

If user chooses `From OrgChart`:

1. Show list of available OrgCharts / Brand structures.
2. User selects a brand, e.g. BUTR — Tiệm bánh.
3. App previews generated WorkTree.
4. User confirms.
5. App creates WorkTree folders based on OrgChart teams.
6. App applies mock access policies.
7. User can continue editing WorkTree based on permission.

---

## Example

OrgChart:

    BUTR — Tiệm bánh
    └── Owner: Hoàng
        ├── Manager: Lucas
        │   └── Video Team
        │       ├── Cua
        │       └── Hải Dương
        └── Manager: Muối
            ├── Content Team
            └── Design Team

Generated WorkTree:

    BUTR — Tiệm bánh
    ├── Video Team
    │   ├── Sprint Board
    │   ├── Assets
    │   └── Members
    ├── Content Team
    │   ├── Content Calendar
    │   └── SEO Docs
    └── Design Team
        ├── Design Board
        └── Assets

---

## Permission Logic

### Owner / CEO / Founder

Can:

- create brand workspace
- rename brand workspace
- delete/archive brand workspace
- create orgchart
- rename orgchart
- add/remove manager
- set policy
- assign folder access
- manage all teams/projects

### Manager

Can:

- manage assigned department/team
- add member inside assigned team
- create projects/boards/docs inside allowed WorkTree area
- assign tasks
- view team dashboard/report

### Member

Can:

- view assigned folders/tasks
- update own task status
- comment/report

### Viewer

Can:

- read-only access

---

## Permission Helper Rule

Never check role directly inside UI.

Bad:

    if (user.role === "manager") {
      // allow action
    }

Good:

    canCreateWorkspace(user)
    canRenameWorkspace(user, node)
    canManagePolicy(user, workspace)
    canAddChildNode(user, parentNode)
    canAccessNode(user, node)

---

## Frontend Data Models

### OrgChart

    {
      id: "org_butr",
      brandWorkspaceId: "workspace_butr",
      name: "BUTR — Tiệm bánh",
      rootPersonId: "person_hoang",
      nodes: []
    }

### OrgPersonNode

    {
      id: "person_lucas",
      orgChartId: "org_butr",
      userId: "user_lucas",
      name: "Lucas",
      title: "Operations Director",
      role: "manager",
      managerId: "person_hoang",
      teamId: "team_video",
      color: "#F97373",
      icon: "🎬"
    }

### WorkspaceNode

    {
      id: "node_video_team",
      workspaceId: "workspace_butr",
      parentId: "node_butr_root",
      sourceOrgNodeId: "team_video",
      type: "team",
      name: "Video Team",
      icon: "🎬",
      color: "#F97373",
      sortOrder: 1
    }

### AccessPolicy

    {
      id: "policy_video_manager",
      workspaceId: "workspace_butr",
      orgNodeId: "person_lucas",
      workspaceNodeId: "node_video_team",
      permissions: [
        "tasks.create",
        "tasks.edit_all",
        "members.manage",
        "docs.create"
      ]
    }

---

## Generation Algorithm

Function name:

    generateWorkTreeFromOrgChart(orgChart)

Input:

- orgChart
- org people
- teams
- roles/policies

Output:

- workspace root node
- generated team folders
- default boards/docs/assets folders
- mock access policies

Pseudo flow:

1. Create root workspace node from orgChart name.
2. Find manager/team groups.
3. For each team:
   - create team workspace node
   - apply team color/icon
   - create default child nodes:
     - Sprint Board
     - Docs
     - Assets
     - Members
4. For each manager:
   - create access policy for assigned team node
5. For each member:
   - create limited access policy
6. Return generated tree + policies.

---

## Important Product Rule

OrgChart is not just visual.

OrgChart is the policy engine.

WorkTree is not just folders.

WorkTree is the execution layer.