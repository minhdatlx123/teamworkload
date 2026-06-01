import { useCallback, useMemo, useState } from 'react';
import {
  Background,
  BackgroundVariant,
  Controls,
  MarkerType,
  MiniMap,
  ReactFlow,
  useEdgesState,
  useNodesState,
  type Edge,
  type ReactFlowInstance,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { IndividualNode, TeamGroupNode } from './OrgChartNodes';
import { orgChartNodes, orgChartRelations } from './orgChartMockData';
import type { OrgEditTarget, OrgNode, OrgRelation, OrgTeamMember } from './orgChartTypes';

const nodeTypes = {
  individualNode: IndividualNode,
  teamGroupNode: TeamGroupNode,
  teamNode: TeamGroupNode,
};

const staticNodePositions: Record<string, { x: number; y: number }> = {
  ceo: { x: 600, y: 0 },
  'ops-lead': { x: 300, y: 160 },
  'strategy-lead': { x: 900, y: 160 },
  'video-team': { x: 100, y: 380 },
  'content-team': { x: 550, y: 380 },
  'design-team': { x: 1000, y: 380 },
};

const nodeSizes = {
  individualNode: { width: 250, height: 74 },
  teamGroupNode: { width: 270, height: 202 },
  teamNode: { width: 260, height: 50 },
};

const colorOptions = [
  { id: 'red', label: 'Red', value: '#f87171' },
  { id: 'blue', label: 'Blue', value: '#60a5fa' },
  { id: 'green', label: 'Green', value: '#4ade80' },
  { id: 'purple', label: 'Purple', value: '#5A185D' },
];

const managerNodeIds = ['ops-lead', 'strategy-lead'];
const preferredTeamNodeIds = ['video-team', 'content-team', 'design-team'];

const initialNodes = createStaticInitialNodes(orgChartNodes);
const initialEdges = createReportingEdges(orgChartRelations);

const initialAddForm = {
  name: '',
  role: '',
  destinationType: 'manager' as 'manager' | 'team',
  managerId: 'ops-lead',
  teamId: 'video-team',
  color: colorOptions[3].value,
  notes: '',
};

const initialSettingsForm = {
  name: '',
  role: '',
  notes: '',
  color: colorOptions[3].value,
};

const initialTeamForm = {
  name: '',
  accent: colorOptions[1].value,
};

export function OrgModule() {
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [flowInstance, setFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isCreateTeamModalOpen, setIsCreateTeamModalOpen] = useState(false);
  const [isTeamMenuOpen, setIsTeamMenuOpen] = useState(false);
  const [addForm, setAddForm] = useState(initialAddForm);
  const [teamForm, setTeamForm] = useState(initialTeamForm);
  const [settingsTarget, setSettingsTarget] = useState<OrgEditTarget | null>(null);
  const [settingsForm, setSettingsForm] = useState(initialSettingsForm);
  const [formError, setFormError] = useState('');

  const toggleNode = useCallback((nodeId: string) => {
    setCollapsed(current => {
      const next = new Set(current);
      if (next.has(nodeId)) next.delete(nodeId);
      else next.add(nodeId);
      return next;
    });
  }, []);

  const managerOptions = useMemo(() => managerNodeIds
    .map(nodeId => nodes.find(node => node.id === nodeId && node.type === 'individualNode'))
    .filter(Boolean) as OrgNode[],
  [nodes]);

  const teamNodes = useMemo(
    () => nodes
      .filter(isTeamNode)
      .sort((a, b) => getTeamSortIndex(a.id) - getTeamSortIndex(b.id)),
    [nodes],
  );

  const reportingRelations = useMemo(
    () => edges.map(edge => ({ id: edge.id, source: edge.source, target: edge.target })),
    [edges],
  );

  const visibleNodeIds = useMemo(
    () => getVisibleNodeIds(reportingRelations, 'ceo', collapsed),
    [collapsed, reportingRelations],
  );

  const openSettings = useCallback((target: OrgEditTarget) => {
    const entity = readEditableEntity(nodes, target);
    if (!entity) return;

    setSettingsTarget(target);
    setSettingsForm({
      name: entity.name,
      role: entity.role,
      notes: entity.notes || '',
      color: entity.color || colorOptions[3].value,
    });
    setFormError('');
    setIsAddModalOpen(false);
    setIsTeamMenuOpen(false);
  }, [nodes]);

  const visibleNodes = useMemo(() => nodes.map(node => ({
    ...node,
    hidden: !visibleNodeIds.has(node.id),
    data: {
      ...node.data,
      expanded: !collapsed.has(node.id),
      onToggle: toggleNode,
      onOpenSettings: openSettings,
    },
  })), [collapsed, nodes, openSettings, toggleNode, visibleNodeIds]);

  const visibleEdges = useMemo(() => edges.map(edge => ({
    ...edge,
    hidden: !visibleNodeIds.has(edge.source) || !visibleNodeIds.has(edge.target),
  })), [edges, visibleNodeIds]);

  const updateAddForm = useCallback((key: keyof typeof initialAddForm, value: string) => {
    setAddForm(current => ({ ...current, [key]: value }));
    setFormError('');
  }, []);

  const updateSettingsForm = useCallback((key: keyof typeof initialSettingsForm, value: string) => {
    setSettingsForm(current => ({ ...current, [key]: value }));
    setFormError('');
  }, []);

  const openAddModal = useCallback(() => {
    setAddForm({
      ...initialAddForm,
      managerId: managerOptions[0]?.id || 'ops-lead',
      teamId: teamNodes[0]?.id || 'video-team',
    });
    setFormError('');
    setSettingsTarget(null);
    setIsCreateTeamModalOpen(false);
    setIsTeamMenuOpen(false);
    setIsAddModalOpen(true);
  }, [managerOptions, teamNodes]);

  const closeAddModal = useCallback(() => {
    setIsAddModalOpen(false);
    setAddForm(initialAddForm);
    setFormError('');
  }, []);

  const openCreateTeamModal = useCallback(() => {
    setTeamForm(initialTeamForm);
    setFormError('');
    setSettingsTarget(null);
    setIsAddModalOpen(false);
    setIsTeamMenuOpen(false);
    setIsCreateTeamModalOpen(true);
  }, []);

  const closeCreateTeamModal = useCallback(() => {
    setIsCreateTeamModalOpen(false);
    setTeamForm(initialTeamForm);
    setFormError('');
  }, []);

  const closeSettingsModal = useCallback(() => {
    setSettingsTarget(null);
    setSettingsForm(initialSettingsForm);
    setFormError('');
  }, []);

  const focusTeamNode = useCallback((teamId: string) => {
    const node = nodes.find(item => item.id === teamId);
    if (!node || !flowInstance) return;

    const size = getNodeSize(node);
    flowInstance.setCenter(
      node.position.x + size.width / 2,
      node.position.y + size.height / 2,
      { zoom: 0.9, duration: 520 },
    );
    setIsTeamMenuOpen(false);
  }, [flowInstance, nodes]);

  const focusPosition = useCallback((position: { x: number; y: number }, type: keyof typeof nodeSizes) => {
    window.setTimeout(() => {
      const size = nodeSizes[type];
      flowInstance?.setCenter(
        position.x + size.width / 2,
        position.y + size.height / 2,
        { zoom: 0.88, duration: 520 },
      );
    }, 0);
  }, [flowInstance]);

  const addEmployee = useCallback(() => {
    const name = addForm.name.trim();
    const role = addForm.role.trim();
    if (!name) {
      setFormError('Employee Name is required.');
      return;
    }
    if (!role) {
      setFormError('Role/Position is required.');
      return;
    }

    if (addForm.destinationType === 'team') {
      const teamNode = nodes.find(node => node.id === addForm.teamId && isTeamNode(node));
      if (!teamNode || !('members' in teamNode.data)) {
        setFormError('Please choose a valid team.');
        return;
      }

      const newMember: OrgTeamMember = {
        id: `team-member-${Date.now()}`,
        name,
        title: role,
        avatar: name[0]?.toUpperCase() || 'N',
        color: addForm.color,
        notes: addForm.notes.trim(),
      };

      setNodes(currentNodes => currentNodes.map(node => {
        if (node.id !== teamNode.id || !isTeamNode(node) || !('members' in node.data)) return node;
        return {
          ...node,
          data: {
            ...node.data,
            members: [...node.data.members, newMember],
          },
        };
      }));
      closeAddModal();
      focusTeamNode(teamNode.id);
      return;
    }

    const parentNode = nodes.find(node => node.id === addForm.managerId && node.type === 'individualNode');
    if (!parentNode) {
      setFormError('Please choose a valid manager.');
      return;
    }

    const newNodeId = `employee-${Date.now()}`;
    const basePosition = {
      x: parentNode.position.x,
      y: parentNode.position.y + 200,
    };
    const nextPosition = findNonOverlappingPosition(nodes, basePosition, 'individualNode');

    const newNode: OrgNode = {
      id: newNodeId,
      type: 'individualNode',
      position: nextPosition,
      data: {
        expanded: true,
        onToggle: toggleNode,
        onOpenSettings: openSettings,
        notes: addForm.notes.trim(),
        person: {
          id: newNodeId,
          name,
          title: role,
          avatar: name[0]?.toUpperCase() || 'N',
          color: addForm.color,
          notes: addForm.notes.trim(),
        },
      },
    };

    setNodes(currentNodes => [...currentNodes, newNode]);
    setEdges(currentEdges => [...currentEdges, createReportingEdge(`edge-${addForm.managerId}-${newNodeId}`, addForm.managerId, newNodeId)]);
    closeAddModal();
    focusPosition(nextPosition, 'individualNode');
  }, [addForm, closeAddModal, focusPosition, focusTeamNode, nodes, openSettings, setEdges, setNodes, toggleNode]);

  const createTeam = useCallback(() => {
    const teamName = teamForm.name.trim();
    if (!teamName) {
      setFormError('Team Name is required.');
      return;
    }

    const parentNode = nodes.find(node => node.id === 'strategy-lead') || nodes.find(node => node.id === 'ops-lead');
    if (!parentNode) {
      setFormError('No manager node is available for the new team.');
      return;
    }

    const newTeamId = `team-${Date.now()}`;
    const basePosition = {
      x: parentNode.position.x,
      y: parentNode.position.y + 260,
    };
    const nextPosition = findNonOverlappingPosition(nodes, basePosition, 'teamNode');
    const newTeamNode: OrgNode = {
      id: newTeamId,
      type: 'teamNode',
      position: nextPosition,
      data: {
        teamName,
        accent: teamForm.accent,
        expanded: true,
        onToggle: toggleNode,
        onOpenSettings: openSettings,
        notes: '',
        members: [],
      },
    };

    setNodes(currentNodes => [...currentNodes, newTeamNode]);
    setEdges(currentEdges => [...currentEdges, createReportingEdge(`edge-${parentNode.id}-${newTeamId}`, parentNode.id, newTeamId)]);
    closeCreateTeamModal();
    focusPosition(nextPosition, 'teamNode');
  }, [closeCreateTeamModal, focusPosition, nodes, openSettings, setEdges, setNodes, teamForm, toggleNode]);

  const saveSettings = useCallback(() => {
    if (!settingsTarget) return;
    const name = settingsForm.name.trim();
    const role = settingsForm.role.trim();
    if (!name) {
      setFormError('Update Name is required.');
      return;
    }
    if (!role) {
      setFormError('Update Role/Position is required.');
      return;
    }

    setNodes(currentNodes => currentNodes.map(node => {
      if (settingsTarget.kind === 'node' && node.id === settingsTarget.nodeId && node.type === 'individualNode' && 'person' in node.data) {
        return {
          ...node,
          data: {
            ...node.data,
            notes: settingsForm.notes,
            person: {
              ...node.data.person,
              name,
              title: role,
              avatar: name[0]?.toUpperCase() || node.data.person.avatar,
              color: settingsForm.color,
              notes: settingsForm.notes,
            },
          },
        };
      }

      if (settingsTarget.kind === 'team' && node.id === settingsTarget.nodeId && isTeamNode(node) && 'teamName' in node.data) {
        return {
          ...node,
          data: {
            ...node.data,
            teamName: name,
            accent: settingsForm.color,
            notes: settingsForm.notes,
          },
        };
      }

      if (settingsTarget.kind === 'teamMember' && node.id === settingsTarget.nodeId && isTeamNode(node) && 'members' in node.data) {
        return {
          ...node,
          data: {
            ...node.data,
            members: node.data.members.map(member => member.id === settingsTarget.memberId
              ? {
                ...member,
                name,
                title: role,
                avatar: name[0]?.toUpperCase() || member.avatar,
                color: settingsForm.color,
                notes: settingsForm.notes,
              }
              : member),
          },
        };
      }

      return node;
    }));
    closeSettingsModal();
  }, [closeSettingsModal, setNodes, settingsForm, settingsTarget]);

  const deleteSettingsTarget = useCallback(() => {
    if (!settingsTarget) return;

    if (settingsTarget.kind === 'teamMember') {
      setNodes(currentNodes => currentNodes.map(node => {
        if (node.id !== settingsTarget.nodeId || !isTeamNode(node) || !('members' in node.data)) return node;
        return {
          ...node,
          data: {
            ...node.data,
            members: node.data.members.filter(member => member.id !== settingsTarget.memberId),
          },
        };
      }));
      closeSettingsModal();
      return;
    }

    const rootNodeId = settingsTarget.nodeId;
    const idsToRemove = collectNodeAndDescendants(rootNodeId, edges);
    setNodes(currentNodes => currentNodes.filter(node => !idsToRemove.has(node.id)));
    setEdges(currentEdges => currentEdges.filter(edge => !idsToRemove.has(edge.source) && !idsToRemove.has(edge.target)));
    closeSettingsModal();
  }, [closeSettingsModal, edges, setEdges, setNodes, settingsTarget]);

  const selectedDestinationOptions = addForm.destinationType === 'manager' ? managerOptions : teamNodes;
  const selectedDestinationId = addForm.destinationType === 'manager' ? addForm.managerId : addForm.teamId;

  return (
    <section className="module orgchart-module">
      <div className="module-header orgchart-header">
        <div>
          <h2 className="module-title">Orgchart</h2>
          <p className="module-desc">Static top-down hierarchy with manager reports, team membership, and node lifecycle controls.</p>
        </div>

        <div className="orgchart-actions">
          <button type="button" className="org-toolbar-primary" onClick={openAddModal}>Add</button>
          <div className="org-team-menu-wrap">
            <button
              type="button"
              className="org-toolbar-secondary"
              aria-expanded={isTeamMenuOpen}
              aria-controls="org-team-dropdown"
              onClick={() => setIsTeamMenuOpen(current => !current)}
            >
              Team
            </button>
            {isTeamMenuOpen && (
              <div id="org-team-dropdown" className="org-team-dropdown flex flex-row space-x-2 whitespace-nowrap overflow-x-auto">
                <button
                  type="button"
                  className="org-create-team-trigger flex items-center justify-center px-2.5 py-1 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-gray-600 transition-colors"
                  aria-label="Create Team"
                  onClick={openCreateTeamModal}
                >
                  + Team
                </button>
                {teamNodes.map(team => (
                  <button
                    type="button"
                    key={team.id}
                    className="org-team-dropdown-item"
                    onClick={() => focusTeamNode(team.id)}
                  >
                    {getNodeLabel(team)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="orgchart-canvas">
        <ReactFlow
          nodes={visibleNodes}
          edges={visibleEdges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onInit={setFlowInstance}
          fitView
          fitViewOptions={{ padding: 0.18 }}
          minZoom={0.35}
          maxZoom={1.25}
          colorMode="light"
          nodesDraggable
          nodesConnectable={false}
          nodesFocusable
          edgesFocusable
          elementsSelectable
        >
          <Background
            id="orgchart-grid"
            variant={BackgroundVariant.Lines}
            gap={32}
            color="rgba(210, 196, 183, 0.38)"
          />
          <MiniMap
            pannable
            zoomable
            nodeColor={node => isTeamNode(node as OrgNode) ? '#5D4037' : '#5A185D'}
            maskColor="rgba(250, 248, 245, 0.72)"
          />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>

      {isAddModalOpen && (
        <div className="org-modal-backdrop" role="presentation" onMouseDown={closeAddModal}>
          <div
            className="org-modal-box org-add-member-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="org-add-member-title"
            onMouseDown={event => event.stopPropagation()}
          >
            <div className="org-modal-header">
              <div>
                <p className="org-modal-eyebrow">Member node</p>
                <h3 id="org-add-member-title">Add New Member</h3>
              </div>
              <button type="button" className="org-modal-close" onClick={closeAddModal} aria-label="Close modal">
                x
              </button>
            </div>

            <label className="org-modal-label" htmlFor="org-member-name">Employee Name</label>
            <input
              id="org-member-name"
              className="org-modal-input"
              value={addForm.name}
              onChange={event => updateAddForm('name', event.target.value)}
              placeholder="e.g. Annie Jacobs"
              autoFocus
            />

            <label className="org-modal-label" htmlFor="org-member-role">Role/Position</label>
            <input
              id="org-member-role"
              className="org-modal-input"
              value={addForm.role}
              onChange={event => updateAddForm('role', event.target.value)}
              placeholder="e.g. Marketing Expert"
            />

            <div className="org-modal-label">Destination Type</div>
            <div className="org-destination-toggle" role="radiogroup" aria-label="Destination Type">
              <button
                type="button"
                className={addForm.destinationType === 'manager' ? 'active' : ''}
                onClick={() => updateAddForm('destinationType', 'manager')}
              >
                Direct Report to Manager
              </button>
              <button
                type="button"
                className={addForm.destinationType === 'team' ? 'active' : ''}
                onClick={() => updateAddForm('destinationType', 'team')}
              >
                Inside a Team
              </button>
            </div>

            <label className="org-modal-label" htmlFor="org-member-destination">Target Destination</label>
            <select
              id="org-member-destination"
              className="org-modal-input org-modal-select"
              value={selectedDestinationId}
              onChange={event => updateAddForm(addForm.destinationType === 'manager' ? 'managerId' : 'teamId', event.target.value)}
            >
              {selectedDestinationOptions.map(option => (
                <option key={option.id} value={option.id}>{getNodeLabel(option)}</option>
              ))}
            </select>

            <div className="org-modal-label">Theme Color</div>
            <div className="org-color-row">
              {colorOptions.map(color => (
                <button
                  type="button"
                  key={color.id}
                  className={addForm.color === color.value ? 'org-color-pill active' : 'org-color-pill'}
                  style={{ background: color.value }}
                  aria-label={`Use ${color.label} color`}
                  onClick={() => updateAddForm('color', color.value)}
                />
              ))}
            </div>

            <div className="org-modal-note-block">
              <label className="org-modal-label" htmlFor="org-member-notes">Add Node Comments/Notes</label>
              <textarea
                id="org-member-notes"
                className="org-modal-input org-modal-textarea"
                value={addForm.notes}
                onChange={event => updateAddForm('notes', event.target.value)}
                placeholder="Add Node Comments/Notes"
              />
            </div>

            {formError && <p className="org-modal-error">{formError}</p>}

            <div className="org-modal-actions">
              <button type="button" className="org-modal-cancel" onClick={closeAddModal}>
                Cancel
              </button>
              <button type="button" className="org-modal-primary" onClick={addEmployee}>
                Add Employee
              </button>
            </div>
          </div>
        </div>
      )}

      {isCreateTeamModalOpen && (
        <div className="org-modal-backdrop" role="presentation" onMouseDown={closeCreateTeamModal}>
          <div
            className="org-modal-box org-create-team-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="org-create-team-title"
            onMouseDown={event => event.stopPropagation()}
          >
            <div className="org-modal-header">
              <div>
                <p className="org-modal-eyebrow">Team node</p>
                <h3 id="org-create-team-title">Add New Team</h3>
              </div>
              <button type="button" className="org-modal-close" onClick={closeCreateTeamModal} aria-label="Close modal">
                x
              </button>
            </div>

            <label className="org-modal-label" htmlFor="org-team-name">Team Name</label>
            <input
              id="org-team-name"
              className="org-modal-input"
              value={teamForm.name}
              onChange={event => {
                setTeamForm(current => ({ ...current, name: event.target.value }));
                setFormError('');
              }}
              placeholder="e.g. Growth Team"
              autoFocus
            />

            <div className="org-modal-label">Team Accent Color</div>
            <div className="org-color-row">
              {colorOptions.map(color => (
                <button
                  type="button"
                  key={color.id}
                  className={teamForm.accent === color.value ? 'org-color-pill active' : 'org-color-pill'}
                  style={{ background: color.value }}
                  aria-label={`Use ${color.label} color`}
                  onClick={() => {
                    setTeamForm(current => ({ ...current, accent: color.value }));
                    setFormError('');
                  }}
                />
              ))}
            </div>

            {formError && <p className="org-modal-error">{formError}</p>}

            <div className="org-modal-actions">
              <button type="button" className="org-modal-cancel" onClick={closeCreateTeamModal}>
                Cancel
              </button>
              <button type="button" className="org-modal-primary" onClick={createTeam}>
                Create Team
              </button>
            </div>
          </div>
        </div>
      )}

      {settingsTarget && (
        <div className="org-modal-backdrop" role="presentation" onMouseDown={closeSettingsModal}>
          <div
            className="org-modal-box org-settings-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="org-settings-title"
            onMouseDown={event => event.stopPropagation()}
          >
            <div className="org-modal-header">
              <div>
                <p className="org-modal-eyebrow">Node settings</p>
                <h3 id="org-settings-title">Edit / Delete Member</h3>
              </div>
              <button type="button" className="org-modal-close" onClick={closeSettingsModal} aria-label="Close modal">
                x
              </button>
            </div>

            <label className="org-modal-label" htmlFor="org-update-name">Update Name</label>
            <input
              id="org-update-name"
              className="org-modal-input"
              value={settingsForm.name}
              onChange={event => updateSettingsForm('name', event.target.value)}
              placeholder="Update Name"
              autoFocus
            />

            <label className="org-modal-label" htmlFor="org-update-role">Update Role/Position</label>
            <input
              id="org-update-role"
              className="org-modal-input"
              value={settingsForm.role}
              onChange={event => updateSettingsForm('role', event.target.value)}
              placeholder="Update Role/Position"
            />

            <div className="org-modal-label">Node Styling</div>
            <div className="org-color-row">
              {colorOptions.map(color => (
                <button
                  type="button"
                  key={color.id}
                  className={settingsForm.color === color.value ? 'org-color-pill active' : 'org-color-pill'}
                  style={{ background: color.value }}
                  aria-label={`Use ${color.label} color`}
                  onClick={() => updateSettingsForm('color', color.value)}
                />
              ))}
            </div>

            <label className="org-modal-label" htmlFor="org-update-notes">Node Comments/Notes</label>
            <textarea
              id="org-update-notes"
              className="org-modal-input org-modal-textarea"
              value={settingsForm.notes}
              onChange={event => updateSettingsForm('notes', event.target.value)}
              placeholder="Node Comments/Notes"
            />

            {formError && <p className="org-modal-error">{formError}</p>}

            <div className="org-modal-actions split">
              <button type="button" className="org-modal-danger" onClick={deleteSettingsTarget}>
                Delete/Remove
              </button>
              <button type="button" className="org-modal-primary" onClick={saveSettings}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function createStaticInitialNodes(nodes: OrgNode[]): OrgNode[] {
  return nodes.map(node => ({
    ...node,
    position: staticNodePositions[node.id] || node.position,
  }));
}

function createReportingEdges(relations: OrgRelation[]): Edge[] {
  return relations.map(relation => createReportingEdge(relation.id, relation.source, relation.target));
}

function createReportingEdge(id: string, source: string, target: string): Edge {
  return {
    id,
    source,
    target,
    type: 'step',
    data: { kind: 'reporting' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#5D4037' },
    style: { stroke: '#5D4037', strokeWidth: 1.6 },
  };
}

function getVisibleNodeIds(relations: OrgRelation[], rootId: string, collapsed: Set<string>) {
  const childrenByParent = new Map<string, string[]>();
  relations.forEach(relation => {
    if (!childrenByParent.has(relation.source)) childrenByParent.set(relation.source, []);
    childrenByParent.get(relation.source)?.push(relation.target);
  });

  const visible = new Set<string>();
  const visit = (nodeId: string) => {
    visible.add(nodeId);
    if (collapsed.has(nodeId)) return;
    childrenByParent.get(nodeId)?.forEach(visit);
  };

  visit(rootId);
  return visible;
}

function getNodeLabel(node: OrgNode) {
  if (isTeamNode(node) && 'teamName' in node.data) return node.data.teamName;
  if ('person' in node.data) return node.data.person.name;
  return node.id;
}

function readEditableEntity(nodes: OrgNode[], target: OrgEditTarget) {
  const node = nodes.find(item => item.id === target.nodeId);
  if (!node) return null;

  if (target.kind === 'node' && node.type === 'individualNode' && 'person' in node.data) {
    return {
      name: node.data.person.name,
      role: node.data.person.title,
      color: node.data.person.color,
      notes: node.data.person.notes || node.data.notes,
    };
  }

  if (target.kind === 'team' && isTeamNode(node) && 'teamName' in node.data) {
    return {
      name: node.data.teamName,
      role: 'Team Container',
      color: node.data.accent,
      notes: node.data.notes,
    };
  }

  if (target.kind === 'teamMember' && isTeamNode(node) && 'members' in node.data) {
    const member = node.data.members.find(item => item.id === target.memberId);
    if (!member) return null;
    return {
      name: member.name,
      role: member.title,
      color: member.color,
      notes: member.notes,
    };
  }

  return null;
}

function collectNodeAndDescendants(rootNodeId: string, edges: Edge[]) {
  const ids = new Set([rootNodeId]);
  let changed = true;

  while (changed) {
    changed = false;
    edges.forEach(edge => {
      if (ids.has(edge.source) && !ids.has(edge.target)) {
        ids.add(edge.target);
        changed = true;
      }
    });
  }

  return ids;
}

function findNonOverlappingPosition(nodes: OrgNode[], basePosition: { x: number; y: number }, type: keyof typeof nodeSizes) {
  const xOffsets = [0, -340, 340, -680, 680, -1020, 1020];
  const size = nodeSizes[type];

  for (let row = 0; row < 12; row += 1) {
    const y = basePosition.y + (row * 130);
    for (const xOffset of xOffsets) {
      const candidate = { x: basePosition.x + xOffset, y };
      if (!positionCollides(candidate, size, nodes)) return candidate;
    }
  }

  return { x: basePosition.x, y: basePosition.y + 1560 };
}

function positionCollides(position: { x: number; y: number }, size: { width: number; height: number }, nodes: OrgNode[]) {
  const padding = 28;
  return nodes.some(node => {
    const otherSize = getNodeSize(node);
    return !(
      position.x + size.width + padding < node.position.x
      || position.x > node.position.x + otherSize.width + padding
      || position.y + size.height + padding < node.position.y
      || position.y > node.position.y + otherSize.height + padding
    );
  });
}

function isTeamNode(node: OrgNode) {
  return node.type === 'teamGroupNode' || node.type === 'teamNode';
}

function getTeamSortIndex(nodeId: string) {
  const index = preferredTeamNodeIds.indexOf(nodeId);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

function getNodeSize(node: OrgNode) {
  if (node.type === 'teamNode' && 'members' in node.data && node.data.members.length === 0) return nodeSizes.teamNode;
  return nodeSizes[node.type || 'individualNode'];
}
