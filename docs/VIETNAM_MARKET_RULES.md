# VIETNAM_MARKET_RULES.md

## Purpose

TeamWorkload is targeting the Vietnamese market first.

The product should be designed for Vietnamese users, especially:

* agency teams
* media teams
* content teams
* brand teams
* small remote teams
* freelance groups working with multiple clients/brands

Do not assume international-first positioning unless explicitly requested.

---

## Product Positioning

TeamWorkload is not a generic task manager.

Vietnamese positioning:

```
Workload là workspace quản lý team, task và báo cáo dành cho agency/brand team Việt Nam.
```

Core product idea:

```
Cơ cấu team
→ phân quyền
→ tạo workspace theo brand/project
→ giao task
→ theo dõi tiến độ
→ dashboard báo cáo
→ notification việc gấp/gần deadline
```

---

## Target Workflow in Vietnam

Many Vietnamese small teams currently work with:

* Google Sheets
* Zalo
* Messenger
* Google Drive
* Notion
* Trello
* manual reports
* Excel-style tracking

TeamWorkload should reduce the chaos of those workflows.

The product should feel useful for teams that manage multiple brands or clients.

Example users:

* content manager
* media manager
* video editor
* designer
* account executive
* founder/owner
* team lead
* freelancer team

---

## Language Rule

Use Vietnamese labels where appropriate.

Do not force English-first UI.

However, some SaaS terms can stay English if Vietnamese translation feels awkward or less clear.

Acceptable hybrid labels:

* Dashboard
* Workspace
* Task Tracker
* AI Brief
* Report
* Template

Prefer Vietnamese for common navigation labels:

* Tổng quan
* Cơ cấu
* Quy trình
* Công việc
* Báo cáo
* Thành viên
* Cài đặt
* Tạo mới
* Thêm
* Đổi tên
* Phân quyền
* Quản lý thành viên

---

## Navigation Naming

Recommended sidebar labels:

```
Tổng quan
Cơ cấu
WorkTree
Task Tracker
Dashboard
Báo cáo
Thành viên
Cài đặt
```

Meaning:

* Tổng quan = daily operations overview / old mixed dashboard
* Cơ cấu = OrgChart / team structure / role and policy
* WorkTree = workspace execution tree
* Task Tracker = task source of truth
* Dashboard = dashboard builder / visual reporting
* Báo cáo = written reports
* Thành viên = members
* Cài đặt = settings

Do not use "Operations Hub" in the UI unless explicitly requested.

Use "Tổng quan" instead.

---

## Dashboard Separation Rule

The current mixed overview page should be called:

```
Tổng quan
```

It is not the real Dashboard Builder.

The real Dashboard module should be called:

```
Dashboard
```

Dashboard should allow users to:

* create dashboards
* choose dashboard templates
* visualize task/member/team progress
* sync data from Task Tracker
* support manager/CEO/founder reports

Dashboard should not contain daily mixed content like:

* My Tasks
* Reminders
* Calendar summary
* AI daily brief
* Operations Pulse

Those belong to Tổng quan.

---

## OrgChart / WorkTree Naming

OrgChart can be shown as:

```
Cơ cấu
```

WorkTree can remain:

```
WorkTree
```

Because WorkTree is a product-specific concept.

Cơ cấu owns:

* people
* roles
* reporting lines
* policy
* access permissions

WorkTree owns:

* brand workspace folders
* departments
* teams
* projects
* boards
* docs
* task containers

---

## Brand Workspace Rule

The product should support Vietnamese agency workflows where one company/team manages multiple brands or clients.

Example WorkTree:

```
BUTR — Tiệm bánh
├── Video Department
├── Content Department
└── Media Department

Tiệm Nướng Nọ
├── Video Department
└── Content Department

Brand C
├── Creative Team
└── Reports
```

The visible WorkTree should show brand/client workspaces directly.

Do not force a visible root node like "Minh Agency" unless explicitly needed.

"Minh Agency" can be account/organization context, but not necessarily a visible WorkTree node.

---

## Tone and UX

The UI should feel:

* modern
* clean
* Vietnamese-user friendly
* not overly corporate
* not childish
* not too enterprise-heavy
* simple enough for non-technical team leads

Avoid:

* too much English jargon
* corporate enterprise wording
* complicated permission wording
* confusing BI/database language in UI

Use practical Vietnamese wording.

Good examples:

* Việc gấp
* Gần tới hạn
* Quá hạn
* Cần chú ý
* Tiến độ team
* Báo cáo tuần
* Phân quyền
* Thành viên
* Quản lý team
* Tạo workspace
* Tạo dashboard

---

## Notification Language

Notification labels should be Vietnamese-first.

Examples:

* Việc gấp vừa được giao
* Task gần tới hạn
* Task quá hạn
* Bạn được nhắc trong bình luận
* Quyền truy cập đã thay đổi
* Báo cáo đã sẵn sàng

Keep the wording short and useful.

---

## Report / Dashboard Templates for Vietnam

Suggested dashboard templates:

* Tiến độ team
* Khối lượng công việc
* Việc gần deadline
* Hiệu suất thành viên
* Báo cáo theo brand/client
* Tổng quan cho founder/owner

These should map to the dashboard architecture later.

---

## Important Rule

Build for Vietnamese agency/media/content teams first.

Do not optimize for international enterprise users yet.

Do not add international complexity unless explicitly requested.

Focus on:

* clear Vietnamese workflow
* simple permissions
* brand/client workspace model
* task progress
* reports
* notifications
* Google Sheets-friendly workflows
