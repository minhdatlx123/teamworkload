/**
 * @typedef {Object} WorkspaceNodeTypeConfig
 * @property {string} label
 * @property {string} fallbackIcon
 * @property {string} defaultColor
 * @property {import('../types/workspaceNode.js').WorkspaceNodeType[]} allowedChildTypes
 * @property {boolean} canHaveChildren
 */

/** @type {Record<import('../types/workspaceNode.js').WorkspaceNodeType, WorkspaceNodeTypeConfig>} */
export const workspaceNodeTypeConfig = Object.freeze({
  organization: {
    label: 'Organization',
    fallbackIcon: '🏛️',
    defaultColor: '#5A185D',
    allowedChildTypes: ['brand'],
    canHaveChildren: true,
  },
  workspace: {
    label: 'Workspace',
    fallbackIcon: '🏢',
    defaultColor: '#7C3AED',
    allowedChildTypes: ['department', 'team', 'project', 'board', 'docs', 'calendar', 'analytics'],
    canHaveChildren: true,
  },
  brand: {
    label: 'Brand Workspace',
    fallbackIcon: '🏪',
    defaultColor: '#7C3AED',
    allowedChildTypes: ['department', 'team', 'project', 'board', 'docs', 'calendar', 'analytics'],
    canHaveChildren: true,
  },
  department: {
    label: 'Department',
    fallbackIcon: '📁',
    defaultColor: '#2563EB',
    allowedChildTypes: ['team', 'project', 'board', 'docs'],
    canHaveChildren: true,
  },
  team: {
    label: 'Team',
    fallbackIcon: '👥',
    defaultColor: '#059669',
    allowedChildTypes: ['member', 'project', 'board', 'docs'],
    canHaveChildren: true,
  },
  project: {
    label: 'Project',
    fallbackIcon: '◫',
    defaultColor: '#B7791F',
    allowedChildTypes: ['board', 'docs', 'calendar', 'analytics'],
    canHaveChildren: true,
  },
  board: {
    label: 'Board',
    fallbackIcon: '✅',
    defaultColor: '#DB2777',
    allowedChildTypes: [],
    canHaveChildren: false,
  },
  docs: {
    label: 'Docs',
    fallbackIcon: '📄',
    defaultColor: '#64748B',
    allowedChildTypes: [],
    canHaveChildren: false,
  },
  calendar: {
    label: 'Calendar',
    fallbackIcon: '📅',
    defaultColor: '#2563EB',
    allowedChildTypes: [],
    canHaveChildren: false,
  },
  analytics: {
    label: 'Analytics',
    fallbackIcon: '📊',
    defaultColor: '#7C3AED',
    allowedChildTypes: [],
    canHaveChildren: false,
  },
  member: {
    label: 'Member',
    fallbackIcon: '👤',
    defaultColor: '#64748B',
    allowedChildTypes: [],
    canHaveChildren: false,
  },
});

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNodeType} type
 * @returns {WorkspaceNodeTypeConfig}
 */
export function getNodeTypeConfig(type) {
  return workspaceNodeTypeConfig[type];
}

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNodeType} type
 * @returns {import('../types/workspaceNode.js').WorkspaceNodeType[]}
 */
export function getAllowedChildTypes(type) {
  return getNodeTypeConfig(type)?.allowedChildTypes || [];
}
