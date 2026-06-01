# DESIGN_SYSTEM.md

## App Shell & Overview Polish Rules

- Preserve existing behavior and drag/drop interactions.
- Do not rewrite WorkTree logic.
- Do not change route structure.
- Do not move Overview content into DashboardHome.
- DashboardHome must stay report/template-focused only.
- Redesign should focus on spacing, typography, card hierarchy, sidebar profile entry, and visual consistency.

## Purpose

This document defines the visual and interaction rules for TeamWorkload.

The goal is to keep the product:

- consistent
- readable
- scalable
- premium-feeling
- easy to maintain

TeamWorkload should feel like a modern SaaS workspace, not a generic admin dashboard.

---

## Design Direction

The product should feel:

- soft
- modern
- calm
- productivity-focused
- slightly Gen Z
- premium but not corporate
- customizable but not chaotic

Inspirations:

- Linear for interaction quality
- Notion for calm layout and spacing
- Discord for role/color identity
- VSCode for explorer/tree structure
- ClickUp for workspace hierarchy

---

## Core Visual Principles

1. Content should be easy to scan.
2. Important information must visually stand out.
3. Metadata should be quiet.
4. Colors should guide, not distract.
5. Motion should feel smooth, not playful.
6. UI should avoid heavy enterprise/admin-table feeling.
7. Customization should not create visual chaos.

---

## Radius Scale

Use consistent border radius.

| Token | Value | Usage |
|---|---:|---|
| small | 8px | inputs, compact controls |
| button | 12px | normal buttons |
| card | 18px | dashboard cards |
| panel | 20px | large containers |
| pill | 9999px | badges, status labels |

Avoid random radius values.

---

## Spacing Scale

Use consistent spacing.

| Token | Value |
|---|---:|
| xs | 4px |
| sm | 8px |
| md | 12px |
| lg | 16px |
| xl | 24px |
| 2xl | 32px |
| 3xl | 48px |

Rules:

- use `sm` or `md` for compact internal spacing
- use `lg` or `xl` for card padding
- use `xl` or `2xl` between large sections
- avoid random one-off spacing values

---

## Typography Scale

Use a clear hierarchy.

### Page Title

For main page title.

Should be:

- strongest
- easy to identify
- not overly huge

### Section Title

For panels and major sections.

Should be:

- bold enough to scan
- smaller than page title

### Card Title

For card-level headings.

Should be:

- readable
- slightly stronger than body text

### Body Text

For normal content.

Should be:

- readable
- calm
- not too dense

### Metadata

For secondary information.

Examples:

- timestamps
- task counts
- role hints
- due date labels
- helper text

Metadata must always be visually quieter than titles.

---

## Color System

Main color direction:

- primary purple
- soft purple background
- purple border
- neutral background
- neutral border
- success
- warning
- danger
- muted text

Rules:

- do not hardcode random hex values inside components
- use existing variables/tokens where possible
- keep purple as the main product accent
- use red only for danger/critical states
- use green only for success/healthy states
- use yellow/orange only for warning/attention states

---

## Custom Node Colors

Workspace nodes can have custom colors.

This is a core product feature.

Custom colors may represent:

- team identity
- folder identity
- role identity
- workspace area identity

But custom colors must be applied subtly.

Good usage:

- small color dot
- icon tint
- soft left border
- thin top accent
- very light background tint

Bad usage:

- full saturated background
- neon border
- large glowing blocks
- rainbow sidebar
- every node competing for attention

Risk:

- Christmas Tree UI

Rule:

Node color should help navigation, not dominate the interface.

---

## Icon System

Workspace nodes may use:

- emoji
- lucide icons
- future custom icons

Every node type should have a fallback icon.

Suggested defaults:

| Node Type | Default Icon Idea |
|---|---|
| workspace | building |
| department | folder |
| team | users |
| project | layers |
| board | kanban |
| docs | file-text |
| calendar | calendar |
| analytics | chart |
| member | user |

Rules:

- icons should be small and aligned
- icons should not shift layout on hover
- icon color may follow node identity color
- do not use too many unrelated icon styles

---

## Motion System

Use subtle motion.

Recommended durations:

| Token | Duration |
|---|---:|
| fast | 150ms |
| normal | 200ms |
| slow | 250ms |

Recommended easing:

- ease-out
- ease-in-out

Use motion for:

- hover
- active state
- expand/collapse
- dropdowns
- panels
- small feedback states

Avoid:

- childish bounce
- excessive spring
- slow animations
- distracting background animation
- animation that delays user action

---

## Hover, Active, Focus

Every interactive component should have:

- hover state
- active state if selectable
- focus-visible state for keyboard users
- no layout jump

Workspace Tree nodes must have:

- hover background
- active selected state
- icon/color transition
- expand/collapse animation
- visible focus state

---

## Buttons

Use clear hierarchy.

### Primary Button

For the main action on screen.

Examples:

- New Task
- Create Workspace
- Import Sheet

Only one primary CTA should dominate a section.

### Secondary Button

For useful but less important actions.

### Ghost Button

For low-emphasis utilities.

### Danger Button

For destructive actions.

Rules:

- do not make every button visually loud
- primary action should be obvious
- secondary actions should not compete with primary action

---

## Cards and Panels

Cards should use:

- consistent radius
- consistent padding
- subtle border
- soft shadow or background layering

Avoid:

- harsh table borders
- too many divider lines
- dense admin-dashboard look
- inconsistent card sizes

Cards should feel calm and readable.

---

## Badges

Badges should be:

- pill-shaped
- compact
- readable
- semantically colored

Examples:

- role badge
- status badge
- permission badge
- priority badge

Rules:

- keep text short
- avoid too many badges in one row
- do not use saturated backgrounds unless needed

---

## Workspace Tree Visual Rules

Tree nodes should be:

- compact but readable
- easy to scan
- visually nested
- clear when expanded
- clear when selected

Indentation should be consistent.

Node row should include:

- expand/collapse affordance if it has children
- icon
- label
- optional badge/count
- optional action menu on hover

Do not show too many actions by default.

Use hidden actions on hover when appropriate.

---

## Org Chart Visual Rules

Org chart should communicate hierarchy clearly.

Role/team identity may use:

- color
- icon
- badge
- label

Avoid making org chart look like a rainbow graph.

Keep it clean and structured.

---

## Empty States

Empty states should feel intentional.

Example:

> No tasks yet  
> Create your first task to start tracking work.

Good empty states include:

- short title
- helpful description
- optional CTA

Avoid blank empty panels.

---

## Loading States

Use lightweight loading states.

Good:

- skeleton cards
- subtle spinner
- muted loading text

Bad:

- huge full-screen loader for small data
- layout jumping after loading

---

## Error States

Error states should explain what happened and what user can do.

Example:

> Could not load workspace.  
> Try again.

Do not show raw technical errors to normal users.

---

## Responsive Rules

Dashboard should not break on smaller screens.

Rules:

- avoid fixed widths unless necessary
- right panel may collapse
- tree/sidebar may become drawer later
- content should remain readable

---

## Localization / Vietnamese UI

The UI should prioritize Vietnamese users first.

Use Vietnamese labels for common navigation and actions where appropriate.

Examples:
- Tổng quan
- Cơ cấu
- Công việc
- Báo cáo
- Thành viên
- Cài đặt
- Tạo mới
- Đổi tên
- Phân quyền

Common SaaS words can remain English if clearer:
- Dashboard
- Workspace
- Task Tracker
- WorkTree

## Design Risks

Main risks:

1. Too many colors
2. Too many icons
3. Inconsistent spacing
4. Random radius values
5. Dashboard becoming visual noise
6. Tree becoming too dense
7. Permission UI becoming scary/enterprise
8. Realtime indicators becoming distracting

The product should feel powerful but calm.