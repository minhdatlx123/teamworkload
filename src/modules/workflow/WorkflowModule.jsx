import { useState } from 'react';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Dialog } from '../../components/ui/Dialog.jsx';
import { Field, Input, Select, Textarea } from '../../components/ui/Form.jsx';

const tones = ['blue', 'orange', 'green', 'red', 'purple', 'gray'];

export function WorkflowModule({ data, setData }) {
  const [editing, setEditing] = useState(null);
  const phases = [...new Set(data.workflow.map(step => `${step.phase}|${step.name}`))];

  function saveStep() {
    setData(d => ({
      ...d,
      workflow: editing.isNew
        ? [...d.workflow, strip(editing)]
        : d.workflow.map(step => step.id === editing.id ? strip(editing) : step),
    }));
    setEditing(null);
  }

  function deleteStep(id) {
    setData(d => ({ ...d, workflow: d.workflow.filter(step => step.id !== id) }));
    setEditing(null);
  }

  return (
    <section className="module">
      <div className="module-header">
        <div>
          <h2 className="module-title">Quy Trình Làm Việc</h2>
          <p className="module-desc">Hoàng chỉ tham gia đầu và cuối; các bước có thể thêm/sửa/xoá.</p>
        </div>
        <Button onClick={() => setEditing({ id: `w${Date.now()}`, phase: '06', name: 'New', icon: '📌', task: 'Bước mới', sub: '', owner: 'Lucas', tone: 'blue', isNew: true })}>+ Thêm bước</Button>
      </div>

      <Card padded>
        <div className="workflow-list">
          {phases.map(key => {
            const [phase, name] = key.split('|');
            const steps = data.workflow.filter(step => step.phase === phase && step.name === name);
            return (
              <div className="workflow-phase" key={key}>
                <div className="wf-label"><div className="wf-num">{phase}</div><div className="wf-name">{name}</div></div>
                <div className="wf-spine" />
                <div className="wf-cards">
                  {steps.map(step => <WorkflowCard key={step.id} step={step} onEdit={() => setEditing(step)} />)}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card padded className="note-box">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 10, fontSize: 13 }}>
          <div><strong>Hoàng</strong> — Gặp client lấy brief đầu tiên · duyệt final.</div>
          <div><strong>Lucas</strong> — Vận hành ngày-to-ngày · track tiến độ.</div>
          <div><strong>Muối</strong> — Strategy · content plan · internal brief.</div>
          <div><strong>Matthew</strong> — Lead content · assign & QC bài viết.</div>
        </div>
      </Card>

      {editing && (
        <Dialog
          title={editing.isNew ? 'Thêm bước quy trình' : 'Sửa bước quy trình'}
          onClose={() => setEditing(null)}
          footer={<>
            {!editing.isNew && <Button variant="danger" onClick={() => deleteStep(editing.id)}>Xoá</Button>}
            <Button variant="outline" onClick={() => setEditing(null)}>Huỷ</Button>
            <Button onClick={saveStep}>Lưu</Button>
          </>}
        >
          <div className="grid-3">
            <Field label="Phase"><Input value={editing.phase} onChange={e => setEditing({ ...editing, phase: e.target.value })} /></Field>
            <Field label="Tên phase"><Input value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} /></Field>
            <Field label="Icon"><Input value={editing.icon} onChange={e => setEditing({ ...editing, icon: e.target.value })} /></Field>
          </div>
          <Field label="Tên task"><Input value={editing.task} onChange={e => setEditing({ ...editing, task: e.target.value })} /></Field>
          <Field label="Mô tả"><Textarea value={editing.sub} onChange={e => setEditing({ ...editing, sub: e.target.value })} /></Field>
          <div className="grid-2">
            <Field label="Owner"><Input value={editing.owner} onChange={e => setEditing({ ...editing, owner: e.target.value })} /></Field>
            <Field label="Tone"><Select value={editing.tone} onChange={e => setEditing({ ...editing, tone: e.target.value })}>{tones.map(tone => <option key={tone}>{tone}</option>)}</Select></Field>
          </div>
        </Dialog>
      )}
    </section>
  );
}

function WorkflowCard({ step, onEdit }) {
  const variant = step.tone === 'orange' ? 'orange' : step.tone === 'red' ? 'red' : step.tone === 'purple' ? 'purple' : step.tone === 'green' ? 'green' : 'blue';
  return (
    <div className="wf-card">
      <span>{step.icon}</span>
      <div className="wf-info">
        <div className="wf-task">{step.task}</div>
        <div className="wf-sub">{step.sub}</div>
      </div>
      <span className={`badge badge-${variant}`}>{step.owner}</span>
      <Button variant="outline" size="sm" onClick={onEdit}>Sửa</Button>
    </div>
  );
}

function strip(item) {
  const { isNew, ...rest } = item;
  return rest;
}
