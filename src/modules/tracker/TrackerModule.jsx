import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Dialog } from '../../components/ui/Dialog.jsx';
import { Field, Input, Select, Textarea } from '../../components/ui/Form.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { deptColor, priorityColor, statusColor, taskStats } from '../../lib/utils.js';
import { colors } from '../../state.js';

const statuses = ['Todo', 'Đang làm', 'Review', 'Done', 'Block'];
const priorities = ['High', 'Medium', 'Low'];

export function TrackerModule({ data, setData }) {
  const [editingProject, setEditingProject] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [collapsed, setCollapsed] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(null);
  const deptOptions = [...new Set(['Lead', 'Strategy', 'Content', 'Photo', 'Design', 'Edit', ...data.departments.map(d => d.dept)])];
  const memberByName = useMemo(() => Object.fromEntries(data.members.map(member => [member.name, member])), [data.members]);

  function updateTask(id, field, value) {
    setData(d => ({ ...d, tasks: d.tasks.map(task => (task.id === id ? { ...task, [field]: value } : task)) }));
  }

  function addRow(project) {
    setData(d => ({
      ...d,
      tasks: [...d.tasks, { id: `t${Date.now()}`, pid: project.id, task: 'Task mới', brand: project.client, owner: d.members[0]?.name || '—', dept: 'Content', deadline: '—', prio: 'Medium', status: 'Todo', note: '' }],
    }));
  }

  function deleteTask(id) {
    setData(d => ({ ...d, tasks: d.tasks.filter(task => task.id !== id) }));
  }

  function saveProject() {
    setData(d => ({
      ...d,
      projects: editingProject.isNew ? [...d.projects, clean(editingProject)] : d.projects.map(p => (p.id === editingProject.id ? clean(editingProject) : p)),
    }));
    setEditingProject(null);
  }

  function deleteProject(id) {
    setData(d => ({ ...d, projects: d.projects.filter(p => p.id !== id), tasks: d.tasks.filter(t => t.pid !== id) }));
  }

  function saveTask() {
    if (!editingTask.pid && data.projects.length === 0) return;
    const fallbackProjectId = editingTask.pid || data.projects[0]?.id;
    const nextTask = clean({ ...editingTask, pid: fallbackProjectId });

    setData(d => ({
      ...d,
      tasks: editingTask.isNew ? [...d.tasks, nextTask] : d.tasks.map(t => (t.id === editingTask.id ? nextTask : t)),
    }));
    setEditingTask(null);
  }

  return (
    <section className="module">
      <div className="module-header">
        <div>
          <h2 className="module-title">Task Tracker</h2>
          <p className="module-desc">Dropdown có màu theo owner, dept, priority và status để nhìn trạng thái nhanh hơn.</p>
        </div>
        <div className="actions">
          <Button variant="outline" onClick={() => setEditingProject({ id: `p${Date.now()}`, name: 'Dự án mới', client: '', color: colors[0], isNew: true })}>+ Thêm dự án</Button>
          <Button disabled={data.projects.length === 0} onClick={() => setEditingTask({ id: `t${Date.now()}`, pid: data.projects[0]?.id, task: 'Task mới', brand: '', owner: data.members[0]?.name, dept: 'Content', deadline: '', prio: 'Medium', status: 'Todo', note: '', isNew: true })}>+ Thêm task</Button>
        </div>
      </div>

      {data.projects.map(project => {
        const tasks = data.tasks.filter(task => task.pid === project.id);
        const stats = taskStats(tasks);
        const isCollapsed = Boolean(collapsed[project.id]);
        const panelId = `project-panel-${project.id}`;
        return (
          <Card key={project.id} className="project">
            <div
              className="project-header"
              role="button"
              tabIndex={0}
              aria-expanded={!isCollapsed}
              aria-controls={panelId}
              onClick={() => setCollapsed(c => ({ ...c, [project.id]: !c[project.id] }))}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setCollapsed(c => ({ ...c, [project.id]: !c[project.id] }));
                }
              }}
            >
              <div className="project-dot" style={{ background: project.color }} />
              <div className="project-name">{project.name}</div>
              <div className="project-meta">
                <Badge variant="green">{stats.done} done</Badge>
                <Badge variant="orange">{stats.inprog} in progress</Badge>
                <Badge variant="gray">{stats.todo} todo</Badge>
                <Button variant="outline" size="sm" onClick={e => { e.stopPropagation(); setEditingProject(project); }}>Sửa</Button>
                <Button variant="danger" size="sm" onClick={e => { e.stopPropagation(); setConfirmDelete({ type: 'project', id: project.id, name: project.name }); }}>Xoá</Button>
              </div>
            </div>
            <div
              id={panelId}
              className={`project-body-panel ${isCollapsed ? 'is-closed' : 'is-open'}`}
              aria-hidden={isCollapsed}
              inert={isCollapsed ? true : undefined}
            >
              <div className="project-body-inner">
                <div className="task-wrap">
                  <table className="task-table">
                    <thead>
                      <tr><th>#</th><th>Task</th><th>Brand</th><th>Phụ trách</th><th>Dept</th><th>Deadline</th><th>Priority</th><th>Status</th><th>Note</th><th></th></tr>
                    </thead>
                    <tbody>
                      {tasks.map((task, index) => (
                        <TaskRow
                          key={task.id}
                          index={index}
                          task={task}
                          members={data.members}
                          memberByName={memberByName}
                          deptOptions={deptOptions}
                          updateTask={updateTask}
                          deleteTask={deleteTask}
                          setConfirmDelete={setConfirmDelete}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>
                <button type="button" className="add-row" onClick={() => addRow(project)}>+ Thêm dòng</button>
              </div>
            </div>
          </Card>
        );
      })}

      {editingProject && <ProjectDialog project={editingProject} onChange={setEditingProject} onSave={saveProject} onClose={() => setEditingProject(null)} />}
      {editingTask && <TaskDialog task={editingTask} data={data} deptOptions={deptOptions} onChange={setEditingTask} onSave={saveTask} onClose={() => setEditingTask(null)} />}

      {confirmDelete && (
        <Dialog
          title="Xác nhận xoá?"
          className="confirm-dialog"
          onClose={() => setConfirmDelete(null)}
          footer={<>
            <Button variant="outline" onClick={() => setConfirmDelete(null)}>Huỷ</Button>
            <Button variant="danger" onClick={() => {
              if (confirmDelete.type === 'project') {
                deleteProject(confirmDelete.id);
              } else {
                deleteTask(confirmDelete.id);
              }
              setConfirmDelete(null);
            }}>Xác nhận</Button>
          </>}
        >
          <div className="confirm-content">
            <div className="confirm-icon">!</div>
            {confirmDelete.type === 'project'
              ? <p>Bạn có chắc muốn xoá dự án <strong>{confirmDelete.name}</strong>? Tất cả task thuộc dự án này cũng sẽ bị xoá.</p>
              : <p>Bạn có chắc muốn xoá task <strong>{confirmDelete.name}</strong>?</p>
            }
          </div>
        </Dialog>
      )}
    </section>
  );
}

function TaskRow({ index, task, members, memberByName, deptOptions, updateTask, deleteTask, setConfirmDelete }) {
  return (
    <tr>
      <td>{index + 1}</td>
      <td><input className="cell-input" value={task.task} onChange={e => updateTask(task.id, 'task', e.target.value)} /></td>
      <td><input className="cell-input" value={task.brand} onChange={e => updateTask(task.id, 'brand', e.target.value)} /></td>
      <td>
        <ColorDropdown
          value={task.owner}
          options={members.map(member => ({ label: member.name, value: member.name, color: member.color }))}
          colorFor={value => memberByName[value]?.color || deptColor(task.dept)}
          onChange={value => updateTask(task.id, 'owner', value)}
        />
      </td>
      <td><ColorDropdown value={task.dept} options={deptOptions} colorFor={deptColor} onChange={value => updateTask(task.id, 'dept', value)} /></td>
      <td><input className="cell-input" value={task.deadline} onChange={e => updateTask(task.id, 'deadline', e.target.value)} /></td>
      <td><ColorDropdown value={task.prio} options={priorities} colorFor={priorityColor} onChange={value => updateTask(task.id, 'prio', value)} /></td>
      <td><ColorDropdown value={task.status} options={statuses} colorFor={statusColor} onChange={value => updateTask(task.id, 'status', value)} /></td>
      <td><input className="cell-input" value={task.note} onChange={e => updateTask(task.id, 'note', e.target.value)} /></td>
      <td><Button variant="ghost" size="sm" onClick={() => deleteTask(task.id, task.task)}>×</Button></td>
    </tr>
  );
}

function ColorDropdown({ value, options, colorFor, onChange }) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState({});
  const rootRef = useRef(null);
  const menuRef = useRef(null);
  const normalized = options.map(option => (
    typeof option === 'string'
      ? { label: option, value: option, color: colorFor(option) }
      : { ...option, color: option.color || colorFor(option.value) }
  ));
  const active = normalized.find(option => option.value === value) || normalized[0];
  const activeColor = active?.color || '#94a3b8';

  useLayoutEffect(() => {
    if (!open || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const menuHeight = Math.min(260, normalized.length * 40 + 14);
    const menuWidth = Math.max(rect.width, 156);
    const openUp = window.innerHeight - rect.bottom < menuHeight + 12 && rect.top > menuHeight;
    const left = Math.min(Math.max(12, rect.left), Math.max(12, window.innerWidth - menuWidth - 12));
    setMenuStyle({
      left,
      top: openUp ? rect.top - menuHeight - 6 : rect.bottom + 6,
      width: menuWidth,
      maxHeight: menuHeight,
    });
  }, [open, normalized.length]);

  useEffect(() => {
    if (!open) return;
    const close = event => {
      if (!rootRef.current?.contains(event.target) && !menuRef.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    document.addEventListener('mousedown', close);
    return () => {
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
      document.removeEventListener('mousedown', close);
    };
  }, [open]);

  function choose(option) {
    onChange(option.value);
    setOpen(false);
  }

  return (
    <div ref={rootRef} className="color-dropdown" style={{ '--select-color': activeColor }}>
      <button
        type="button"
        className="color-dropdown-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={event => { event.stopPropagation(); setOpen(current => !current); }}
      >
        <span className="select-dot" />
        <span>{active?.label || value}</span>
        <span className="dropdown-arrow">⌄</span>
      </button>
      {open && createPortal(
        <div ref={menuRef} className="color-dropdown-menu floating" role="listbox" style={menuStyle}>
          {normalized.map(option => (
            <button
              key={option.value}
              type="button"
              className={`color-dropdown-option ${option.value === value ? 'active' : ''}`}
              style={{ '--option-color': option.color }}
              onMouseDown={event => event.preventDefault()}
              onClick={() => choose(option)}
            >
              <span className="option-dot" />
              <span>{option.label}</span>
            </button>
          ))}
        </div>,
        document.body,
      )}
    </div>
  );
}

function ProjectDialog({ project, onChange, onSave, onClose }) {
  return (
    <Dialog title="Dự án" onClose={onClose} footer={<><Button variant="outline" onClick={onClose}>Huỷ</Button><Button onClick={onSave}>Lưu</Button></>}>
      <Field label="Tên dự án"><Input value={project.name} onChange={e => onChange({ ...project, name: e.target.value })} /></Field>
      <Field label="Client"><Input value={project.client} onChange={e => onChange({ ...project, client: e.target.value })} /></Field>
      <Field label="Màu"><Select value={project.color} onChange={e => onChange({ ...project, color: e.target.value })}>{colors.map(c => <option key={c}>{c}</option>)}</Select></Field>
    </Dialog>
  );
}

function TaskDialog({ task, data, deptOptions, onChange, onSave, onClose }) {
  return (
    <Dialog title="Task" onClose={onClose} footer={<><Button variant="outline" onClick={onClose}>Huỷ</Button><Button onClick={onSave}>Lưu</Button></>}>
      <Field label="Task"><Input value={task.task} onChange={e => onChange({ ...task, task: e.target.value })} /></Field>
      <div className="grid-2">
        <Field label="Dự án"><Select value={task.pid} onChange={e => onChange({ ...task, pid: e.target.value })}>{data.projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</Select></Field>
        <Field label="Brand"><Input value={task.brand} onChange={e => onChange({ ...task, brand: e.target.value })} /></Field>
      </div>
      <div className="grid-2">
        <Field label="PIC"><Select value={task.owner} onChange={e => onChange({ ...task, owner: e.target.value })}>{data.members.map(m => <option key={m.id}>{m.name}</option>)}</Select></Field>
        <Field label="Dept"><Select value={task.dept} onChange={e => onChange({ ...task, dept: e.target.value })}>{deptOptions.map(d => <option key={d}>{d}</option>)}</Select></Field>
      </div>
      <div className="grid-3">
        <Field label="Deadline"><Input value={task.deadline} onChange={e => onChange({ ...task, deadline: e.target.value })} /></Field>
        <Field label="Priority"><Select value={task.prio} onChange={e => onChange({ ...task, prio: e.target.value })}>{priorities.map(p => <option key={p}>{p}</option>)}</Select></Field>
        <Field label="Status"><Select value={task.status} onChange={e => onChange({ ...task, status: e.target.value })}>{statuses.map(s => <option key={s}>{s}</option>)}</Select></Field>
      </div>
      <Field label="Note"><Textarea value={task.note} onChange={e => onChange({ ...task, note: e.target.value })} /></Field>
    </Dialog>
  );
}

function clean(item) {
  const { isNew, ...rest } = item;
  return rest;
}
