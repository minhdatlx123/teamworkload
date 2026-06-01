import { deptColor, initials } from '../../lib/utils.js';

const memberPositions = {
  m1: { x: 520, y: 20 },
  m3: { x: 150, y: 210 },
  m4: { x: 520, y: 410 },
  m2: { x: 900, y: 210 },
  m5: { x: 160, y: 610 },
  m6: { x: 430, y: 650 },
  m7: { x: 700, y: 650 },
  m8: { x: 1010, y: 500 },
  m9: { x: 1040, y: 660 },
  m10: { x: 1230, y: 610 },
  m11: { x: 1270, y: 760 },
  m12: { x: 580, y: 820 },
  m13: { x: 850, y: 840 },
};

const functionalPositions = {
  'fn-acceptance': { x: 520, y: 210 },
  'fn-briefing': { x: 330, y: 350 },
  'fn-review': { x: 780, y: 410 },
  'fn-approval': { x: 900, y: 60 },
  'fn-error': { x: 1040, y: 365 },
};

const fallbackFunctionalNodes = [
  { id: 'fn-acceptance', label: 'Acceptance', kind: 'acceptance', detail: 'Brief accepted before planning', owner: 'Hoang' },
  { id: 'fn-briefing', label: 'Internal brief', kind: 'reload', detail: 'Strategy is translated into team tasks', owner: 'Strategy' },
  { id: 'fn-review', label: 'Review loop', kind: 'review', detail: 'Content and design quality control', owner: 'Content' },
  { id: 'fn-approval', label: 'Final approval', kind: 'approval', detail: 'Ready to publish or send client', owner: 'Lucas' },
  { id: 'fn-error', label: 'Correction', kind: 'error', detail: 'Blocked or rework item returns here', owner: 'Team' },
];

const fallbackEdges = [
  { id: 'flow-m1-acceptance', source: 'm1', target: 'fn-acceptance', label: 'client brief' },
  { id: 'flow-acceptance-m3', source: 'fn-acceptance', target: 'm3', label: 'strategy' },
  { id: 'flow-m3-briefing', source: 'm3', target: 'fn-briefing', label: 'plan' },
  { id: 'flow-briefing-m4', source: 'fn-briefing', target: 'm4', label: 'assign' },
  { id: 'flow-m4-review', source: 'm4', target: 'fn-review', label: 'qc' },
  { id: 'flow-review-m2', source: 'fn-review', target: 'm2', label: 'operate' },
  { id: 'flow-m2-approval', source: 'm2', target: 'fn-approval', label: 'handoff' },
  { id: 'flow-approval-m1', source: 'fn-approval', target: 'm1', label: 'approve' },
  { id: 'flow-review-error', source: 'fn-review', target: 'fn-error', label: 'rework' },
  { id: 'flow-error-m4', source: 'fn-error', target: 'm4', label: 'fix' },
];

export function buildMemberFlow(data) {
  const members = data.members || [];
  const tasks = data.tasks || [];
  const functionalNodes = data.memberFlow?.functionalNodes || fallbackFunctionalNodes;
  const memberIds = new Set(members.map(member => member.id));
  const functionalIds = new Set(functionalNodes.map(node => node.id));
  const validIds = new Set([...memberIds, ...functionalIds]);

  const nodes = [
    ...members.map((member, index) => {
      const stats = getMemberStats(member, tasks);
      return {
        id: member.id,
        type: 'memberNode',
        position: memberPositions[member.id] || fallbackMemberPosition(index),
        data: {
          member,
          stats,
          initials: initials(member.name),
          email: emailFor(member.name),
          access: accessFor(member),
          accent: member.color || deptColor(member.dept),
        },
      };
    }),
    ...functionalNodes.map((node, index) => ({
      id: node.id,
      type: 'functionalNode',
      position: functionalPositions[node.id] || fallbackFunctionalPosition(index),
      data: node,
    })),
  ];

  const edges = (data.memberFlow?.edges || fallbackEdges)
    .filter(edge => validIds.has(edge.source) && validIds.has(edge.target))
    .map(edge => ({
      ...edge,
      type: 'smoothstep',
      animated: edge.target === 'fn-error',
      markerEnd: { type: 'arrowclosed', color: edge.target === 'fn-error' ? '#D32F2F' : '#7a665c' },
      style: {
        stroke: edge.target === 'fn-error' ? '#D32F2F' : '#7a665c',
        strokeWidth: 1.8,
        strokeDasharray: edge.target === 'fn-error' ? '5 5' : '7 7',
      },
      labelStyle: { fill: '#5D4037', fontWeight: 700, fontSize: 11 },
      labelBgStyle: { fill: '#FAF8F5', fillOpacity: 0.92 },
    }));

  return { nodes, edges };
}

export function syncMemberFlowNodes(currentNodes, seedNodes, handlers) {
  const currentById = new Map(currentNodes.map(node => [node.id, node]));
  return seedNodes.map(seed => {
    const current = currentById.get(seed.id);
    return {
      ...seed,
      selected: current?.selected,
      dragging: current?.dragging,
      position: current?.position || seed.position,
      data: {
        ...seed.data,
        onEdit: handlers.onEdit,
        onShare: handlers.onShare,
      },
    };
  });
}

export function syncMemberFlowEdges(currentEdges, seedEdges) {
  const currentById = new Map(currentEdges.map(edge => [edge.id, edge]));
  const currentCustom = currentEdges.filter(edge => edge.data?.custom);
  const synced = seedEdges.map(seed => currentById.get(seed.id) || seed);
  const syncedIds = new Set(synced.map(edge => edge.id));
  return [...synced, ...currentCustom.filter(edge => !syncedIds.has(edge.id))];
}

function getMemberStats(member, tasks) {
  const owned = tasks.filter(task => task.owner === member.name);
  const done = owned.filter(task => task.status === 'Done').length;
  const blocked = owned.filter(task => task.status === 'Block').length;
  return {
    total: Math.max(member.total || 0, owned.length),
    active: owned.filter(task => task.status !== 'Done').length,
    done,
    blocked,
  };
}

function accessFor(member) {
  if (member.id === 'm1') return 'Owner';
  if (['m2', 'm3', 'm4'].includes(member.id)) return 'Editor';
  return 'Viewer';
}

function emailFor(name = 'member') {
  const slug = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/(^\.|\.$)/g, '') || 'member';
  return `${slug}@agency.local`;
}

function fallbackMemberPosition(index) {
  return {
    x: 120 + (index % 5) * 260,
    y: 560 + Math.floor(index / 5) * 150,
  };
}

function fallbackFunctionalPosition(index) {
  return {
    x: 420 + (index % 4) * 250,
    y: 190 + Math.floor(index / 4) * 180,
  };
}
