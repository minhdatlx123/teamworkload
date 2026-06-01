import { useMemo, useState } from 'react';
import { initialData } from './state.js';
import { OperationsHub } from './features/operations-hub/components/OperationsHub.jsx';
import { DashboardHome } from './features/dashboard/components/DashboardHome.jsx';
import { OrgModule } from './modules/org/OrgModule.tsx';
import { WorkflowModule } from './modules/workflow/WorkflowModule.jsx';
import { TrackerModule } from './modules/tracker/TrackerModule.jsx';
import { ReportModule } from './modules/report/ReportModule.jsx';
import { MembersModule } from './modules/members/MembersModule.jsx';
import { Dialog } from './components/ui/Dialog.jsx';
import { Button } from './components/ui/Button.jsx';
import { Field, Input } from './components/ui/Form.jsx';
import { taskStats } from './lib/utils.js';
import { colors } from './state.js';
import { WorkspaceExplorer } from './features/workspace/components/WorkspaceExplorer.jsx';

const tabs = [
  { id: 'overview', label: 'Tổng quan', icon: '▦' },
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'org', label: 'Cơ Cấu', icon: '◧' },
  { id: 'workflow', label: 'Quy Trình', icon: '↗' },
  { id: 'tracker', label: 'Task Tracker', icon: '□' },
  { id: 'report', label: 'Báo Cáo', icon: '◌' },
  { id: 'members', label: 'Members', icon: '●' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState(initialData);
  const [query, setQuery] = useState('');
  const [panel, setPanel] = useState(null);
  const [quickCreate, setQuickCreate] = useState(null);
  const stats = useMemo(() => taskStats(data.tasks), [data.tasks]);
  const activeLabel = tabs.find(tab => tab.id === activeTab)?.label || 'Dashboard';
  const searchResults = useMemo(() => getSearchResults(data, query), [data, query]);
  const hasFeatureHeader = activeTab === 'overview' || activeTab === 'dashboard';

  function createQuickItem(payload) {
    setData(current => {
      if (payload.type === 'task') {
        return {
          ...current,
          tasks: [...current.tasks, {
            id: `t${Date.now()}`,
            pid: current.projects[0]?.id,
            task: payload.name || 'Task mới',
            brand: current.projects[0]?.client || 'Internal',
            owner: current.members[0]?.name || 'Muối',
            dept: 'Content',
            deadline: '—',
            prio: 'Medium',
            status: 'Todo',
            note: '',
          }],
        };
      }
      if (payload.type === 'member') {
        return {
          ...current,
          members: [...current.members, {
            id: `m${Date.now()}`,
            name: payload.name || 'Thành viên mới',
            role: 'New member',
            dept: 'Content',
            mission: 'Đang cập nhật',
            color: colors[0],
            total: 5,
          }],
        };
      }
      return {
        ...current,
        projects: [...current.projects, { id: `p${Date.now()}`, name: payload.name || 'Dự án mới', client: payload.name || 'Client mới', color: colors[1] }],
      };
    });
    setQuickCreate(null);
    setPanel(null);
  }

  return (
    <div className="app-page">
      <div className="app-shell">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} openSettings={() => setPanel('settings')} />

        <main className="workspace-main">
          {!hasFeatureHeader && <header className="command-bar">
            <div>
              <p className="hello-text">Welcome Back, Muối!</p>
              <h1 className="command-title">{activeLabel}</h1>
            </div>
            <div className="command-actions">
              <button className="notice-pill" type="button" onClick={() => setPanel(panel === 'activity' ? null : 'activity')}>
                <span className="notice-dot" />
                {stats.inprog + stats.review + stats.block} task cần chú ý
              </button>
              <label className="search-box">
                <span>⌕</span>
                <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search..." />
                {query && <button type="button" onClick={() => setQuery('')}>×</button>}
              </label>
              <button className="icon-button" type="button" aria-label="Activity" onClick={() => setPanel(panel === 'activity' ? null : 'activity')}>◔</button>
              <button className="create-button" type="button" onClick={() => setPanel(panel === 'create' ? null : 'create')}>+ Create</button>
              <button className="user-avatar" type="button" onClick={() => setPanel(panel === 'user' ? null : 'user')}>M</button>
            </div>
          </header>}

          {query && <SearchPanel results={searchResults} setActiveTab={setActiveTab} clear={() => setQuery('')} />}
          {panel === 'activity' && <ActivityPanel stats={stats} data={data} />}
          {panel === 'create' && <CreatePanel open={setQuickCreate} />}
          {panel === 'user' && <UserPanel openSettings={() => setPanel('settings')} />}

          {!hasFeatureHeader && <WorkspaceNotice stats={stats} projects={data.projects} members={data.members} />}

          {activeTab === 'overview' && <OperationsHub data={data} setData={setData} />}
          {activeTab === 'dashboard' && <DashboardHome />}
          {activeTab === 'org' && <OrgModule data={data} setData={setData} />}
          {activeTab === 'workflow' && <WorkflowModule data={data} setData={setData} />}
          {activeTab === 'tracker' && <TrackerModule data={data} setData={setData} />}
          {activeTab === 'report' && <ReportModule data={data} setData={setData} />}
          {activeTab === 'members' && <MembersModule data={data} setData={setData} />}
        </main>
      </div>

      {quickCreate && <QuickCreateDialog type={quickCreate} onClose={() => setQuickCreate(null)} onSave={createQuickItem} />}
      {panel === 'settings' && (
        <SettingsDialog
          data={data}
          setData={setData}
          setActiveTab={setActiveTab}
          onClose={() => setPanel(null)}
        />
      )}
    </div>
  );
}

function Sidebar({ activeTab, setActiveTab, openSettings }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">✣</div>
        <div>
          <div className="sidebar-title">Workload</div>
          <div className="sidebar-subtitle">Agency OS</div>
        </div>
      </div>
      <div className="sidebar-section-label">Main</div>
      <nav className="sidebar-nav">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`sidebar-link ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="sidebar-link-icon">{tab.icon}</span>
              <span className="sidebar-link-label">{tab.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="sidebar-section-label">Workspace</div>
      <WorkspaceExplorer />
      <div className="sidebar-footer">
        <button className="sidebar-link ghost" type="button" onClick={openSettings}><span>⚙</span> Settings</button>
      </div>
    </aside>
  );
}

function WorkspaceNotice({ stats, projects, members }) {
  const completed = members.filter(member => member.completed).length;
  return (
    <section className="workspace-notice">
      <div>
        <div className="notice-title">Operations pulse</div>
        <p>{projects.length} project đang chạy · {stats.done} done · {stats.inprog} in progress</p>
      </div>
      <div className="notice-metrics">
        <span>{stats.review} review</span>
        <span>{stats.block} blocked</span>
        <span>{completed} completed members</span>
      </div>
    </section>
  );
}

function getSearchResults(data, query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tasks = data.tasks.filter(item => [item.task, item.brand, item.owner, item.status].join(' ').toLowerCase().includes(q)).slice(0, 5).map(item => ({ label: item.task, sub: `${item.owner} · ${item.status}`, tab: 'tracker' }));
  const members = data.members.filter(item => [item.name, item.role, item.dept].join(' ').toLowerCase().includes(q)).slice(0, 5).map(item => ({ label: item.name, sub: `${item.role} · ${item.dept}`, tab: 'members' }));
  const projects = data.projects.filter(item => [item.name, item.client].join(' ').toLowerCase().includes(q)).slice(0, 5).map(item => ({ label: item.name, sub: item.client, tab: 'tracker' }));
  return [...tasks, ...members, ...projects].slice(0, 8);
}

function SearchPanel({ results, setActiveTab, clear }) {
  return (
    <div className="floating-panel search-panel">
      <strong>Search results</strong>
      {results.length === 0 && <p>Không tìm thấy kết quả phù hợp.</p>}
      {results.map((item, index) => (
        <button key={`${item.label}-${index}`} onClick={() => { setActiveTab(item.tab); clear(); }}>
          <span>{item.label}</span>
          <small>{item.sub}</small>
        </button>
      ))}
    </div>
  );
}

function ActivityPanel({ stats, data }) {
  return (
    <div className="floating-panel activity-panel">
      <strong>Activity</strong>
      <p>{stats.inprog} task đang làm, {stats.review} task chờ review, {stats.block} task bị block.</p>
      <p>{data.projects.length} project và {data.members.length} member đang trong workspace.</p>
    </div>
  );
}

function CreatePanel({ open }) {
  return (
    <div className="floating-panel create-panel">
      <strong>Create new</strong>
      <button onClick={() => open('task')}>+ Task</button>
      <button onClick={() => open('project')}>+ Project</button>
      <button onClick={() => open('member')}>+ Member</button>
    </div>
  );
}

function UserPanel({ openSettings }) {
  return (
    <div className="floating-panel user-panel">
      <strong>Muối</strong>
      <p>Strategy Planner</p>
      <button onClick={openSettings}>Workspace settings</button>
      <button>View profile</button>
    </div>
  );
}

function QuickCreateDialog({ type, onClose, onSave }) {
  const [name, setName] = useState('');
  const label = type === 'task' ? 'Task' : type === 'member' ? 'Member' : 'Project';
  return (
    <Dialog
      title={`Tạo ${label}`}
      className="frost-dialog"
      onClose={onClose}
      footer={<><Button variant="outline" onClick={onClose}>Huỷ</Button><Button onClick={() => onSave({ type, name })}>Tạo</Button></>}
    >
      <Field label={`Tên ${label}`}><Input value={name} onChange={event => setName(event.target.value)} placeholder={`Nhập tên ${label.toLowerCase()}`} /></Field>
    </Dialog>
  );
}

function SettingsDialog({ data, setData, setActiveTab, onClose }) {
  return (
    <Dialog
      title="Workspace settings"
      className="frost-dialog"
      onClose={onClose}
      footer={<><Button variant="outline" onClick={onClose}>Đóng</Button></>}
    >
      <div className="settings-grid">
        <button onClick={() => setActiveTab('overview')}>Về Tổng quan</button>
        <button onClick={() => setActiveTab('members')}>Quản lý Members</button>
        <button onClick={() => setActiveTab('tracker')}>Mở Task Tracker</button>
        <button onClick={() => setData(initialData)}>Reset demo data</button>
      </div>
      <div className="settings-summary">
        <strong>Workspace summary</strong>
        <span>{data.projects.length} projects</span>
        <span>{data.members.length} members</span>
        <span>{data.tasks.length} tasks</span>
      </div>
    </Dialog>
  );
}
