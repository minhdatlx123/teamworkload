import { useDashboardData } from '../hooks/useDashboardData.js';

export function DashboardHome() {
  const { templates } = useDashboardData();

  return (
    <section className="module dashboard-builder-home">
      <header className="dashboard-builder-hero">
        <div>
          <p className="dashboard-builder-eyebrow">Báo cáo và dữ liệu</p>
          <h1>Dashboard</h1>
          <p>Tạo báo cáo trực quan từ dữ liệu task và team.</p>
        </div>
        <button type="button" className="dashboard-builder-create">+ Tạo dashboard</button>
      </header>

      <section className="dashboard-template-section" aria-labelledby="dashboard-template-title">
        <div className="dashboard-template-heading">
          <div>
            <h2 id="dashboard-template-title">Mẫu dashboard</h2>
            <p>Chọn một mẫu phù hợp với nhu cầu vận hành và báo cáo.</p>
          </div>
          <span>Sắp ra mắt</span>
        </div>

        <div className="dashboard-template-grid">
          {templates.map(template => (
            <article className="dashboard-template-card" key={template.id}>
              <div className="dashboard-template-card-head">
                <strong>{template.name}</strong>
                <span>{template.targetRole}</span>
              </div>
              <p>{template.description}</p>
              <small>{template.widgets.length} widget gợi ý</small>
            </article>
          ))}
        </div>
      </section>

      <div className="dashboard-builder-note">
        Dashboard sẽ sync dữ liệu từ Task Tracker, Thành viên, Cơ cấu và WorkTree.
      </div>
    </section>
  );
}
