/**
 * @typedef {'organization' | 'workspace' | 'brand' | 'department' | 'team' | 'project' | 'board' | 'docs' | 'calendar' | 'analytics' | 'member'} WorkspaceNodeType
 */

/**
 * @typedef {Object} WorkspaceNode
 * @property {string} id
 * @property {string} workspaceId
 * @property {string | null} parentId
 * @property {string} [sourceOrgNodeId]
 * @property {WorkspaceNodeType} type
 * @property {string} name
 * @property {string} [icon]
 * @property {string} [color]
 * @property {number} sortOrder
 * @property {WorkspaceNode[]} [children]
 * @property {Record<string, unknown>} [metadata]
 */

export const WORKSPACE_NODE_TYPES = Object.freeze([
  'organization',
  'workspace',
  'brand',
  'department',
  'team',
  'project',
  'board',
  'docs',
  'calendar',
  'analytics',
  'member',
]);
