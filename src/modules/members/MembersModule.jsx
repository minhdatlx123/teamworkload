import { useState } from 'react';
import { Badge } from '../../components/ui/Badge.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Dialog } from '../../components/ui/Dialog.jsx';
import { Field, Input, Select, Textarea } from '../../components/ui/Form.jsx';
import { DonutChart } from '../../components/charts/SimpleCharts.jsx';
import { deptColor, initials } from '../../lib/utils.js';

export function MembersModule({ data, setData }) {
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  function saveMember() {
    setData(d => ({
      ...d,
      members: editing.isNew
        ? [...d.members, strip(editing)]
        : d.members.map(member => (member.id === editing.id ? strip(editing) : member)),
      tasks: d.tasks.map(task => (task.owner === editing.oldName ? { ...task, owner: editing.name } : task)),
    }));
    setEditing(null);
  }

  function toggleComplete(member) {
    setData(d => ({
      ...d,
      members: d.members.map(item =>
        item.id === member.id ? { ...item, completed: !item.completed, deleted: false } : item,
      ),
    }));
  }

  function confirmSoftDelete() {
    setData(d => ({
      ...d,
      members: d.members.map(item =>
        item.id === confirmDelete.id ? { ...item, deleted: true, completed: false } : item,
      ),
    }));
    setConfirmDelete(null);
  }

  return (
    <section className="module">
      <div className="module-header">
        <div>
          <h2 className="module-title">Members</h2>
          <p className="module-desc">Theo dõi workload từng người, đánh dấu hoàn thành hoặc soft-delete bằng modal xác nhận.</p>
        </div>
        <Button onClick={() => setEditing({ id: `m${Date.now()}`, name: '', oldName: '', role: '', dept: data.departments[0]?.dept || 'Content', mission: '', total: 5, color: '#60a5fa', isNew: true })}>+ Thêm thành viên</Button>
      </div>

      <div className="member-grid">
        {data.members.map(member => {
          const done = data.tasks.filter(task => task.owner === member.name && task.status === 'Done').length;
          const active = data.tasks.filter(task => task.owner === member.name && task.status !== 'Done').length;
          const total = Math.max(member.total, done + active, 1);
          const pct = Math.round((done / total) * 100);
          const color = member.color || deptColor(member.dept);
          return (
            <Card className={`member-card ${member.completed ? 'is-completed' : ''} ${member.deleted ? 'is-deleted' : ''}`} key={member.id}>
              <div className="member-actions">
                {member.completed && <Badge variant="green">✓ Hoàn thành</Badge>}
                {member.deleted && <Badge variant="gray">Deleted</Badge>}
                <Button variant="outline" size="sm" onClick={() => setEditing({ ...member, oldName: member.name })}>Sửa</Button>
              </div>
              <div className="member-head">
                <div className="avatar" style={{ background: `${color}1f`, color }}>{initials(member.name)}</div>
                <div>
                  <div className="member-name">{member.name}</div>
                  <div className="member-role">{member.role}</div>
                  <span className="badge badge-blue" style={{ marginTop: 4 }}>{member.dept}</span>
                </div>
              </div>
              <div className="donut-row">
                <DonutChart percent={pct} doneColor={color} restColor="#263041" />
                <div className="progress-legend">
                  <div className="legend-line"><span style={{ width: 8, height: 8, borderRadius: 9, background: color }} />Done <strong>{done}/{total}</strong></div>
                  <div className="legend-line"><span style={{ width: 8, height: 8, borderRadius: 9, background: '#475569' }} />Còn lại <strong>{total - done}</strong></div>
                  <div>Active: {active} task</div>
                </div>
              </div>
              <div className="member-footer-actions">
                <Button variant={member.completed ? 'outline' : 'primary'} size="sm" onClick={() => toggleComplete(member)}>
                  {member.completed ? 'Bỏ hoàn thành' : 'Hoàn thành'}
                </Button>
                <Button variant="danger" size="sm" onClick={() => setConfirmDelete(member)} disabled={member.deleted}>
                  {member.deleted ? 'Deleted' : 'Delete'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {editing && (
        <Dialog
          title={editing.isNew ? 'Thêm thành viên' : 'Chỉnh sửa thành viên'}
          onClose={() => setEditing(null)}
          footer={<>
            <Button variant="outline" onClick={() => setEditing(null)}>Huỷ</Button>
            <Button onClick={saveMember}>Lưu</Button>
          </>}
        >
          <div className="grid-2">
            <Field label="Tên"><Input value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} /></Field>
            <Field label="Chức danh"><Input value={editing.role} onChange={e => setEditing({ ...editing, role: e.target.value })} /></Field>
          </div>
          <div className="grid-2">
            <Field label="Dept"><Select value={editing.dept} onChange={e => setEditing({ ...editing, dept: e.target.value })}>{data.departments.map(d => <option key={d.id} value={d.dept}>{d.name}</option>)}</Select></Field>
            <Field label="Total task plan"><Input type="number" value={editing.total} onChange={e => setEditing({ ...editing, total: Number(e.target.value) })} /></Field>
          </div>
          <Field label="Nhiệm vụ"><Textarea value={editing.mission || ''} onChange={e => setEditing({ ...editing, mission: e.target.value })} /></Field>
        </Dialog>
      )}

      {confirmDelete && (
        <Dialog
          title="Xác nhận xoá?"
          className="confirm-dialog"
          onClose={() => setConfirmDelete(null)}
          footer={<>
            <Button variant="outline" onClick={() => setConfirmDelete(null)}>Huỷ</Button>
            <Button variant="danger" onClick={confirmSoftDelete}>Đánh dấu Deleted</Button>
          </>}
        >
          <div className="confirm-content">
            <div className="confirm-icon">!</div>
            <p>Bạn đang xoá mềm <strong>{confirmDelete.name}</strong>. Thành viên này sẽ không biến mất khỏi hệ thống, nhưng card sẽ được đánh dấu Deleted để dễ audit.</p>
          </div>
        </Dialog>
      )}
    </section>
  );
}

function strip(member) {
  const { isNew, oldName, ...rest } = member;
  return rest;
}
