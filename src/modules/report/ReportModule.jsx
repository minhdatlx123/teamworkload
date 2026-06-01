import { useCallback, useMemo, useState } from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout/legacy';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { Badge } from '../../components/ui/Badge.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { CardTitle } from '../../components/ui/Card.jsx';
import { BarChart, InteractiveDonut } from '../../components/charts/SimpleCharts.jsx';
import { deptColor, taskStats } from '../../lib/utils.js';

const ResponsiveReportGridLayout = WidthProvider(Responsive);
const REPORT_LAYOUT_STORAGE_KEY = 'teamworkload-report-layouts-v1';
const layoutBreakpoints = ['lg', 'md', 'sm', 'xs'];

const groups = [
  { id: 'daily-check-in', name: 'Daily Check-in' },
  { id: 'weekly-report', name: 'Weekly Report' },
  { id: 'sprint-retro', name: 'Sprint Retro' },
  { id: 'template-bao-cao', name: 'Template Báo Cáo' },
];
const statusLabels = ['Done', 'Dang lam', 'Review', 'Todo', 'Block'];
const statusColors = ['#4ade80', '#f59e0b', '#60a5fa', '#94a3b8', '#f87171'];
const deptLabels = ['Lead', 'Strategy', 'Content', 'Photo', 'Design', 'Edit'];

const defaultLayouts = {
  lg: [
    { i: 'kpi-done', x: 0, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-progress', x: 3, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-review', x: 6, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-block', x: 9, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: 'status-donut', x: 0, y: 2, w: 5, h: 5, minW: 4, minH: 4 },
    { i: 'task-dept', x: 5, y: 2, w: 7, h: 5, minW: 5, minH: 4 },
    { i: 'report-daily-check-in', x: 0, y: 7, w: 6, h: 4, minW: 4, minH: 3 },
    { i: 'report-weekly-report', x: 6, y: 7, w: 6, h: 4, minW: 4, minH: 3 },
    { i: 'report-sprint-retro', x: 0, y: 11, w: 6, h: 4, minW: 4, minH: 3 },
    { i: 'report-template-bao-cao', x: 6, y: 11, w: 6, h: 4, minW: 4, minH: 3 },
  ],
  md: [
    { i: 'kpi-done', x: 0, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-progress', x: 3, y: 0, w: 2, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-review', x: 5, y: 0, w: 2, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-block', x: 7, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: 'status-donut', x: 0, y: 2, w: 5, h: 5, minW: 4, minH: 4 },
    { i: 'task-dept', x: 5, y: 2, w: 5, h: 5, minW: 5, minH: 4 },
    { i: 'report-daily-check-in', x: 0, y: 7, w: 5, h: 4, minW: 4, minH: 3 },
    { i: 'report-weekly-report', x: 5, y: 7, w: 5, h: 4, minW: 4, minH: 3 },
    { i: 'report-sprint-retro', x: 0, y: 11, w: 5, h: 4, minW: 4, minH: 3 },
    { i: 'report-template-bao-cao', x: 5, y: 11, w: 5, h: 4, minW: 4, minH: 3 },
  ],
  sm: [
    { i: 'kpi-done', x: 0, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-progress', x: 3, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-review', x: 0, y: 2, w: 3, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-block', x: 3, y: 2, w: 3, h: 2, minW: 2, minH: 2 },
    { i: 'status-donut', x: 0, y: 4, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'task-dept', x: 0, y: 9, w: 6, h: 5, minW: 5, minH: 4 },
    { i: 'report-daily-check-in', x: 0, y: 14, w: 6, h: 4, minW: 4, minH: 3 },
    { i: 'report-weekly-report', x: 0, y: 18, w: 6, h: 4, minW: 4, minH: 3 },
    { i: 'report-sprint-retro', x: 0, y: 22, w: 6, h: 4, minW: 4, minH: 3 },
    { i: 'report-template-bao-cao', x: 0, y: 26, w: 6, h: 4, minW: 4, minH: 3 },
  ],
  xs: [
    { i: 'kpi-done', x: 0, y: 0, w: 2, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-progress', x: 2, y: 0, w: 2, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-review', x: 0, y: 2, w: 2, h: 2, minW: 2, minH: 2 },
    { i: 'kpi-block', x: 2, y: 2, w: 2, h: 2, minW: 2, minH: 2 },
    { i: 'status-donut', x: 0, y: 4, w: 4, h: 5, minW: 4, minH: 4 },
    { i: 'task-dept', x: 0, y: 9, w: 4, h: 5, minW: 4, minH: 4 },
    { i: 'report-daily-check-in', x: 0, y: 14, w: 4, h: 4, minW: 4, minH: 3 },
    { i: 'report-weekly-report', x: 0, y: 18, w: 4, h: 4, minW: 4, minH: 3 },
    { i: 'report-sprint-retro', x: 0, y: 22, w: 4, h: 4, minW: 4, minH: 3 },
    { i: 'report-template-bao-cao', x: 0, y: 26, w: 4, h: 4, minW: 4, minH: 3 },
  ],
};

export function ReportModule({ data, setData }) {
  const [activeStatus, setActiveStatus] = useState(null);
  const [activeDept, setActiveDept] = useState(null);
  const [layouts, setLayouts] = useState(() => loadReportLayouts());
  const stats = taskStats(data.tasks);
  const statusData = [stats.done, stats.inprog, stats.review, stats.todo, stats.block];
  const deptData = useMemo(
    () => deptLabels.map(dept => data.tasks.filter(task => task.dept === dept).length),
    [data.tasks],
  );

  const handleLayoutChange = useCallback((_, nextLayouts) => {
    const normalized = normalizeLayouts(nextLayouts);
    setLayouts(normalized);
    saveReportLayouts(normalized);
  }, []);

  function updateReport(id, field, value) {
    setData(d => ({
      ...d,
      reports: d.reports.map(item => (item.id === id ? { ...item, [field]: value } : item)),
    }));
  }

  function addReport(group) {
    setData(d => ({
      ...d,
      reports: [
        ...d.reports,
        { id: `r${Date.now()}`, group, icon: '•', name: 'Muc moi', desc: 'Mo ta chi tiet...', who: '-' },
      ],
    }));
  }

  function deleteReport(id) {
    setData(d => ({ ...d, reports: d.reports.filter(item => item.id !== id) }));
  }

  const widgets = useMemo(() => [
    {
      id: 'kpi-done',
      content: <KpiWidget label="Da xong" value={stats.done} color="var(--green)" />,
    },
    {
      id: 'kpi-progress',
      content: <KpiWidget label="Dang lam" value={stats.inprog} color="var(--amber)" />,
    },
    {
      id: 'kpi-review',
      content: <KpiWidget label="Cho review" value={stats.review} color="var(--blue)" />,
    },
    {
      id: 'kpi-block',
      content: <KpiWidget label="Bi block" value={stats.block} color="var(--coral)" />,
    },
    {
      id: 'status-donut',
      content: (
        <ReportWidget
          title="Tong Quan Status"
          meta="Click chart de loc nhanh"
          className="report-donut-widget"
          actions={activeStatus && (
            <Button variant="ghost" size="sm" onClick={() => setActiveStatus(null)}>Xoa loc</Button>
          )}
        >
          <InteractiveDonut
            labels={statusLabels}
            data={statusData}
            colors={statusColors}
            activeLabel={activeStatus}
            onSelect={setActiveStatus}
          />
        </ReportWidget>
      ),
    },
    {
      id: 'task-dept',
      content: (
        <ReportWidget
          title="Task Theo Dept"
          meta="Min size khoa de chart khong bi vo"
          className="report-dept-widget"
          actions={activeDept && (
            <Button variant="ghost" size="sm" onClick={() => setActiveDept(null)}>Xoa loc</Button>
          )}
        >
          <BarChart
            labels={deptLabels}
            data={deptData}
            colors={deptLabels.map(deptColor)}
            activeLabel={activeDept}
            onSelect={setActiveDept}
          />
        </ReportWidget>
      ),
    },
    ...groups.map(group => ({
      id: reportGroupId(group),
      content: (
        <ReportGroupWidget
          group={group}
          reports={data.reports.filter(item => item.group === group.name)}
          onAddReport={addReport}
          onUpdateReport={updateReport}
          onDeleteReport={deleteReport}
        />
      ),
    })),
  ], [activeDept, activeStatus, data.reports, deptData, stats.block, stats.done, stats.inprog, stats.review, statusData]);

  return (
    <section className="module report-module">
      <div className="module-header">
        <div>
          <h2 className="module-title">He Thong Bao Cao</h2>
          <p className="module-desc">Chart tu dong cap nhat tu Task Tracker. Keo tha va resize tung card nhu Dashboard.</p>
        </div>
        <div className="chart-filter-stack drag-cancel">
          {activeStatus && <Badge variant="blue">Status: {activeStatus}</Badge>}
          {activeDept && <Badge variant="purple">Dept: {activeDept}</Badge>}
        </div>
      </div>

      <ResponsiveReportGridLayout
        className="report-dashboard-grid"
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
          <div key={widget.id} className="report-grid-item">
            {widget.content}
          </div>
        ))}
      </ResponsiveReportGridLayout>
    </section>
  );
}

function ReportWidget({ title, meta, actions, className = '', children }) {
  return (
    <section className={`report-widget-card ${className}`}>
      <div className="report-widget-head drag-handle">
        <div>
          <CardTitle>{title}</CardTitle>
          {meta && <small className="widget-meta">{meta}</small>}
        </div>
        {actions && <div className="report-widget-tools drag-cancel">{actions}</div>}
      </div>
      <div className="report-widget-body">
        {children}
      </div>
    </section>
  );
}

function KpiWidget({ label, value, color }) {
  return (
    <ReportWidget title={label} className="report-kpi-widget">
      <div className="report-kpi-value" style={{ color }}>{value}</div>
      <div className="report-kpi-label">{label}</div>
    </ReportWidget>
  );
}

function ReportGroupWidget({ group, reports, onAddReport, onUpdateReport, onDeleteReport }) {
  return (
    <ReportWidget
      title={group.name}
      className="report-list-widget"
      actions={(
        <Badge variant={group.name.includes('Daily') ? 'green' : group.name.includes('Weekly') ? 'orange' : 'blue'}>
          {group.name.includes('Daily') ? 'Hang ngay' : group.name.includes('Weekly') ? 'Thu 6' : 'Tuy chinh'}
        </Badge>
      )}
    >
      <div className="report-list-scroll">
        {reports.map(item => (
          <div className="report-item drag-cancel" key={item.id}>
            <input className="report-icon-input" value={item.icon} onChange={e => onUpdateReport(item.id, 'icon', e.target.value)} />
            <div>
              <input className="report-input report-name" value={item.name} onChange={e => onUpdateReport(item.id, 'name', e.target.value)} />
              <input className="report-input report-desc" value={item.desc} onChange={e => onUpdateReport(item.id, 'desc', e.target.value)} />
            </div>
            <input className="report-input" value={item.who} onChange={e => onUpdateReport(item.id, 'who', e.target.value)} />
            <Button variant="ghost" size="sm" onClick={() => onDeleteReport(item.id)}>x</Button>
          </div>
        ))}
      </div>
      <button type="button" className="add-row drag-cancel" onClick={() => onAddReport(group.name)}>+ Them muc</button>
    </ReportWidget>
  );
}

function reportGroupId(group) {
  return `report-${group.id}`;
}

function loadReportLayouts() {
  if (typeof window === 'undefined') return defaultLayouts;

  try {
    const stored = window.localStorage.getItem(REPORT_LAYOUT_STORAGE_KEY);
    return stored ? normalizeLayouts(JSON.parse(stored)) : defaultLayouts;
  } catch {
    return defaultLayouts;
  }
}

function saveReportLayouts(nextLayouts) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(REPORT_LAYOUT_STORAGE_KEY, JSON.stringify(normalizeLayouts(nextLayouts)));
  } catch {
    // Layout persistence is optional; reports still work without localStorage.
  }
}

function normalizeLayouts(layouts = {}) {
  return layoutBreakpoints.reduce((normalized, breakpoint) => {
    const savedLayout = layouts[breakpoint] || [];
    normalized[breakpoint] = defaultLayouts[breakpoint].map(defaultItem => {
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
