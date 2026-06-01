import { useCallback, useMemo, useState } from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout/legacy';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { CardTitle } from '../../../components/ui/Card.jsx';
import { operationsHubLayouts, operationsHubReminders, operationsHubWeekDays } from '../data/mockOperationsHubData.js';
import { useOperationsHubData } from '../hooks/useOperationsHubData.js';
import { dueLabel } from '../utils/operationsHubCalculations.js';

const ResponsiveReactGridLayout = WidthProvider(Responsive);
const HOME_LAYOUT_STORAGE_KEY = 'teamworkload-home-dashboard-layouts-v1';
const layoutBreakpoints = ['lg', 'md', 'sm', 'xs'];

export function OperationsHub({ data, setData }) {
  const [openGroups, setOpenGroups] = useState({ 'in-progress': true, 'to-do': true, upcoming: true });
  const [newTaskCount, setNewTaskCount] = useState(0);
  const [layouts, setLayouts] = useState(() => loadHomeLayouts());
  const { groupedTasks, goals, projects, pulse } = useOperationsHubData(data);

  const toggleGroup = useCallback((groupId) => {
    setOpenGroups(current => ({ ...current, [groupId]: !current[groupId] }));
  }, []);

  const addTask = useCallback(() => {
    setNewTaskCount(count => count + 1);
    setData?.(current => ({
      ...current,
      tasks: [
        ...current.tasks,
        {
          id: `t${Date.now()}`,
          pid: current.projects[0]?.id,
          task: `New focus task ${newTaskCount + 1}`,
          brand: current.projects[0]?.client || 'Internal',
          owner: current.members[0]?.name || 'Muoi',
          dept: 'Content',
          deadline: 'Today',
          prio: 'Low',
          status: 'Todo',
          note: '',
        },
      ],
    }));
  }, [newTaskCount, setData]);

  const handleLayoutChange = useCallback((_, nextLayouts) => {
    setLayouts(normalizeLayouts(nextLayouts));
    saveHomeLayouts(nextLayouts);
  }, []);

  const widgets = useMemo(() => [
    { id: 'operations-pulse', content: <OperationsPulseWidget pulse={pulse} /> },
    { id: 'target-progress', content: <TargetProgressWidget goals={goals} /> },
    { id: 'chat-snippet', content: <ChatSnippetWidget /> },
    {
      id: 'my-tasks',
      content: (
        <MyTasksWidget
          groups={groupedTasks}
          openGroups={openGroups}
          onToggleGroup={toggleGroup}
          onAddTask={addTask}
        />
      ),
    },
    { id: 'projects', content: <ProjectsWidget projects={projects} /> },
    { id: 'calendar', content: <CalendarWidget members={data.members} /> },
    { id: 'reminders', content: <RemindersWidget reminders={operationsHubReminders} /> },
  ], [addTask, data.members, goals, groupedTasks, openGroups, projects, pulse, toggleGroup]);

  return (
    <section className="module home-module">
      <HomeHeader userName="Muoi" />

      <ResponsiveReactGridLayout
        className="home-dashboard-grid"
        layouts={layouts}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4 }}
        rowHeight={54}
        margin={[14, 14]}
        containerPadding={[0, 0]}
        compactType="vertical"
        draggableHandle=".drag-handle"
        draggableCancel=".drag-cancel, input, textarea, select, button, a"
        resizeHandles={['n', 'e', 's', 'w', 'ne', 'nw', 'se', 'sw']}
        isBounded
        isDraggable
        isResizable
        useCSSTransforms
        onLayoutChange={handleLayoutChange}
      >
        {widgets.map(widget => (
          <div key={widget.id} className="home-grid-item">
            {widget.content}
          </div>
        ))}
      </ResponsiveReactGridLayout>
    </section>
  );
}

function HomeHeader({ userName }) {
  return (
    <header className="home-header">
      <div>
        <p className="home-date">Mon, Jul 7</p>
        <h1>Hello, {userName}</h1>
        <p>How can I help you today?</p>
      </div>
      <div className="home-actions">
        <button type="button" className="home-action ghost">Ask AI</button>
        <button type="button" className="home-action secondary">Get tasks updates</button>
        <button type="button" className="home-action ghost">Connect apps</button>
        <button type="button" className="home-action primary">Create workspace</button>
      </div>
    </header>
  );
}

function OperationsHubWidget({ title, meta, actions, className = '', children }) {
  return (
    <section className={`home-widget-card ${className}`}>
      <div className="home-card-head drag-handle">
        <div>
          <CardTitle>{title}</CardTitle>
          {meta && <small className="widget-meta">{meta}</small>}
        </div>
        {actions && <div className="home-card-tools drag-cancel">{actions}</div>}
      </div>
      <div className="home-widget-body">
        {children}
      </div>
    </section>
  );
}

function OperationsPulseWidget({ pulse }) {
  return (
    <OperationsHubWidget title="Operations Pulse" meta="Live workload snapshot" className="operations-pulse-widget">
      <div className="pulse-metric-grid">
        {pulse.map(metric => (
          <div className="pulse-metric" key={metric.label}>
            <span style={{ background: metric.color }} />
            <strong>{metric.value}</strong>
            <small>{metric.label}</small>
          </div>
        ))}
      </div>
    </OperationsHubWidget>
  );
}

export function MyTasksWidget({ groups, openGroups, onToggleGroup, onAddTask }) {
  return (
    <OperationsHubWidget
      title="My Tasks"
      meta="Accordion queue"
      className="my-tasks-card"
      actions={(
        <>
          <button type="button" aria-label="Add task">+</button>
          <button type="button" aria-label="Expand">↗</button>
          <button type="button" aria-label="More">...</button>
        </>
      )}
    >
      <div className="task-accordion">
        {groups.map(group => {
          const isOpen = Boolean(openGroups[group.id]);
          const panelId = `task-group-panel-${group.id}`;

          return (
          <div className="task-group" key={group.id}>
            <button
              type="button"
              className="task-group-trigger"
              aria-controls={panelId}
              aria-expanded={isOpen}
              onClick={() => onToggleGroup(group.id)}
            >
              <span>{isOpen ? '⌄' : '›'}</span>
              <strong>{group.label}</strong>
              <small>{group.items.length} tasks</small>
            </button>

            <div
              id={panelId}
              className={`task-group-panel ${isOpen ? 'is-open' : 'is-closed'}`}
              aria-hidden={!isOpen}
              inert={isOpen ? undefined : true}
            >
              <div className="task-group-body">
                {group.items.map(task => <TaskRow key={task.id} task={task} />)}
              </div>
            </div>
          </div>
          );
        })}
      </div>

      <button type="button" className="add-task-trigger" onClick={onAddTask}>+ Add task</button>
    </OperationsHubWidget>
  );
}

export function TaskRow({ task }) {
  const priority = task.prio === 'High' ? 'High' : 'Low';
  const taskMeta = [task.owner, task.status].filter(Boolean).join(' · ');

  return (
    <div className="home-task-row" tabIndex={0} role="group" aria-label={`Task: ${task.task}`}>
      <label className="task-check">
        <input type="checkbox" defaultChecked={task.status === 'Done'} />
        <span />
      </label>
      <div className="task-copy">
        <div className="task-title">{task.task}</div>
        {taskMeta && <div className="task-meta">{taskMeta}</div>}
      </div>
      <span className={`micro-tag priority-${priority.toLowerCase()}`}>{priority}</span>
      <span className="due-badge">{dueLabel(task.deadline)}</span>
      <div className="task-row-actions" aria-label="Task quick actions">
        <TaskActionButton label="View task details" icon="view" />
        <TaskActionButton label="Comment on task" icon="comment" />
        <TaskActionButton label="Edit task" icon="edit" />
        <TaskActionButton label="More task actions" icon="more" />
      </div>
    </div>
  );
}

function TaskActionButton({ label, icon }) {
  return (
    <button type="button" className="task-row-action" aria-label={label}>
      <TaskActionIcon icon={icon} />
    </button>
  );
}

function TaskActionIcon({ icon }) {
  const paths = {
    view: <><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.5" /></>,
    comment: <><path d="M5 5.5h14v9H8.5L5 18V5.5Z" /><path d="M8 9h8M8 12h5" /></>,
    edit: <><path d="M4 20h4l10.5-10.5-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></>,
    more: <><circle cx="6" cy="12" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="18" cy="12" r="1.4" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {paths[icon]}
      </g>
    </svg>
  );
}

function TargetProgressWidget({ goals }) {
  return (
    <OperationsHubWidget title="Target Progress" meta="Completion by initiative" className="my-goals-card">
      <div className="home-goal-list">
        {goals.map(goal => (
          <div className="home-goal-row" key={goal.id}>
            <div>
              <strong>{goal.title}</strong>
              <small>{goal.meta}</small>
            </div>
            <div className="goal-progress-wrap">
              <div className="goal-progress-track">
                <div style={{ width: `${goal.progress}%`, background: goal.color }} />
              </div>
              <span>{goal.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    </OperationsHubWidget>
  );
}

function ProjectsWidget({ projects }) {
  return (
    <OperationsHubWidget
      title="Projects"
      meta="Active workspaces"
      className="projects-widget"
      actions={<button type="button" className="tiny-filter">Recents⌄</button>}
    >
      <div className="project-micro-grid">
        <button type="button" className="new-project-slot">+<span>Create new project</span></button>
        {projects.map(project => (
          <div className="project-mini-card" key={project.id}>
            <span className="project-gem" style={{ background: project.color }} />
            <div>
              <strong>{project.name}</strong>
              <small>{project.meta}</small>
            </div>
          </div>
        ))}
      </div>
    </OperationsHubWidget>
  );
}

function CalendarWidget({ members }) {
  return (
    <OperationsHubWidget
      title="Calendar"
      meta="7-day focus lane"
      className="calendar-widget"
      actions={<button type="button" className="tiny-filter">July⌄</button>}
    >
      <div className="week-strip">
        {operationsHubWeekDays.map(day => (
          <button key={`${day.day}-${day.date}`} type="button" className={day.date === '27' ? 'active' : ''}>
            <span>{day.day}</span>
            <strong>{day.date}</strong>
          </button>
        ))}
      </div>
      <div className="event-card">
        <div>
          <strong>Meeting with VP</strong>
          <small>Today · 10:00 - 11:00 am</small>
          <button type="button" className="meet-link">Google Meet</button>
        </div>
        <div className="avatar-stack">
          {members.slice(0, 4).map(member => (
            <span key={member.id} style={{ background: member.color }}>{member.name[0]}</span>
          ))}
          <b>+2</b>
        </div>
      </div>
    </OperationsHubWidget>
  );
}

function ChatSnippetWidget() {
  return (
    <OperationsHubWidget title="Prodify AI" meta="Live assistant brief" className="chat-snippet-widget">
      <div className="chat-snippet-card assistant-brief-card">
        <div className="assistant-brief-head">
          <span className="chat-orb">AI</span>
          <span className="assistant-brief-status">
            <span className="assistant-live-dot" />
            Updated just now
          </span>
        </div>
        <div className="assistant-brief-copy">
          <strong>Morning brief is ready</strong>
          <p>3 blockers need owner confirmation before publishing.</p>
        </div>
      </div>
      <div className="chat-chip-row">
        <button type="button">Summarize</button>
        <button type="button">Assign</button>
      </div>
    </OperationsHubWidget>
  );
}

function RemindersWidget({ reminders }) {
  return (
    <OperationsHubWidget title="Reminders" meta="Daily follow-ups" className="reminders-widget">
      <div className="reminder-date">⌃ Today · {reminders.length}</div>
      <div className="reminder-list">
        {reminders.map(item => (
          <div className="reminder-row" key={item}>
            <span>{item}</span>
            <div>
              <button type="button" aria-label="Notify">♧</button>
              <button type="button" aria-label="Delete">⌫</button>
            </div>
          </div>
        ))}
      </div>
    </OperationsHubWidget>
  );
}

function loadHomeLayouts() {
  if (typeof window === 'undefined') return operationsHubLayouts;

  try {
    const stored = window.localStorage.getItem(HOME_LAYOUT_STORAGE_KEY);
    return stored ? normalizeLayouts(JSON.parse(stored)) : operationsHubLayouts;
  } catch {
    return operationsHubLayouts;
  }
}

function saveHomeLayouts(nextLayouts) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(HOME_LAYOUT_STORAGE_KEY, JSON.stringify(normalizeLayouts(nextLayouts)));
  } catch {
    // Layout persistence is nice-to-have; the dashboard must keep working without storage.
  }
}

function normalizeLayouts(layouts = {}) {
  return layoutBreakpoints.reduce((normalized, breakpoint) => {
    const savedLayout = layouts[breakpoint] || [];
    normalized[breakpoint] = operationsHubLayouts[breakpoint].map(defaultItem => {
      const savedItem = savedLayout.find(item => item.i === defaultItem.i);
      return {
        ...defaultItem,
        ...savedItem,
        minW: defaultItem.minW,
        minH: defaultItem.minH,
      };
    });
    return normalized;
  }, {});
}
