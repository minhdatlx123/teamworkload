import { Handle, Position } from '@xyflow/react';
import type { CSSProperties } from 'react';
import type { IndividualNodeData, TeamGroupNodeData } from './orgChartTypes';

export function IndividualNode({ id, data }: { id: string; data: IndividualNodeData }) {
  return (
    <div className="orgchart-node individual-org-node">
      <Handle type="target" position={Position.Top} className="orgchart-handle" />
      <button
        type="button"
        className="org-settings-button nodrag"
        aria-label={`Open settings for ${data.person.name}`}
        onPointerDown={event => event.stopPropagation()}
        onClick={event => {
          event.stopPropagation();
          data.onOpenSettings?.({ kind: 'node', nodeId: id });
        }}
      >
        <GearIcon />
      </button>
      <div className="org-person-avatar" style={{ background: data.person.color }}>
        {data.person.avatar}
      </div>
      <div className="org-person-copy">
        <strong>{data.person.name}</strong>
        <span>{data.person.title}</span>
      </div>
      <button
        type="button"
        className="org-collapse-button nodrag"
        aria-expanded={data.expanded}
        aria-label={`${data.expanded ? 'Collapse' : 'Expand'} ${data.person.name}`}
        onPointerDown={event => event.stopPropagation()}
        onClick={event => {
          event.stopPropagation();
          data.onToggle(id);
        }}
      >
        {data.expanded ? '-' : '+'}
      </button>
      <Handle type="source" position={Position.Bottom} className="orgchart-handle" />
    </div>
  );
}

export function TeamGroupNode({ id, data }: { id: string; data: TeamGroupNodeData }) {
  const isEmpty = data.members.length === 0;
  return (
    <div className={`orgchart-node team-group-node ${isEmpty ? 'empty' : ''} ${data.expanded ? 'expanded' : 'collapsed'}`}>
      <Handle type="target" position={Position.Top} className="orgchart-handle" />
      <div className="team-group-header" style={{ '--team-accent': data.accent } as CSSProperties}>
        <span>{data.teamName}</span>
        <div className="team-header-actions">
          <button
            type="button"
            className="org-settings-button inline nodrag"
            aria-label={`Open settings for ${data.teamName}`}
            onPointerDown={event => event.stopPropagation()}
            onClick={event => {
              event.stopPropagation();
              data.onOpenSettings?.({ kind: 'team', nodeId: id });
            }}
          >
            <GearIcon />
          </button>
          <button
            type="button"
            className="org-collapse-button nodrag"
            aria-expanded={data.expanded}
            aria-label={`${data.expanded ? 'Collapse' : 'Expand'} ${data.teamName}`}
            onPointerDown={event => event.stopPropagation()}
            onClick={event => {
              event.stopPropagation();
              data.onToggle(id);
            }}
          >
            {data.expanded ? '-' : '+'}
          </button>
        </div>
      </div>
      {!isEmpty && (
        <div
          className={`team-member-panel ${data.expanded ? 'is-open' : 'is-closed'}`}
          aria-hidden={!data.expanded}
          inert={data.expanded ? undefined : true}
        >
        <div className="team-member-list">
          {data.members.map(member => (
            <div className="team-member-row" key={member.id}>
              <div className="team-branch-dot" />
              <div className="org-person-avatar small" style={{ background: member.color || data.accent }}>
                {member.avatar}
              </div>
              <div className="org-person-copy">
                <strong>{member.name}</strong>
                <span>{member.title}</span>
              </div>
              <button
                type="button"
                className="org-settings-button inline nodrag"
                aria-label={`Open settings for ${member.name}`}
                onPointerDown={event => event.stopPropagation()}
                onClick={event => {
                  event.stopPropagation();
                  data.onOpenSettings?.({ kind: 'teamMember', nodeId: id, memberId: member.id });
                }}
              >
                <GearIcon />
              </button>
            </div>
          ))}
        </div>
        </div>
      )}
      <Handle type="source" position={Position.Bottom} className="orgchart-handle" />
    </div>
  );
}

function GearIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      <path
        d="M12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Zm8.25 3.75c0 .45-.04.89-.13 1.31l2.03 1.58-1.92 3.32-2.39-.96a8.57 8.57 0 0 1-2.26 1.31l-.36 2.57H11.4l-.36-2.57a8.57 8.57 0 0 1-2.26-1.31l-2.39.96-1.92-3.32 2.03-1.58A6.89 6.89 0 0 1 6.38 12c0-.45.04-.89.13-1.31L4.48 9.11l1.92-3.32 2.39.96a8.57 8.57 0 0 1 2.26-1.31l.36-2.57h3.82l.36 2.57c.82.3 1.58.74 2.26 1.31l2.39-.96 1.92 3.32-2.03 1.58c.08.42.12.86.12 1.31Z"
        fill="currentColor"
      />
    </svg>
  );
}
