import { getNodeTypeConfig } from './nodeTypeConfig';

const MANAGER_RENAME_TYPES = new Set([
  'department',
  'team',
  'project',
  'board',
  'docs',
  'calendar',
  'analytics',
]);

function isOwner(currentUser) {
  return currentUser?.role === 'owner';
}

function isManager(currentUser) {
  return currentUser?.role === 'manager';
}

function managesNode(currentUser, node) {
  return currentUser?.managedNodeIds?.includes(node?.id) ?? false;
}

export function isWorkspaceRootNode(node) {
  return node?.type === 'brand' || node?.type === 'workspace';
}

export function canCreateWorkspace(currentUser) {
  return isOwner(currentUser);
}

export function canRenameWorkspace(currentUser, node) {
  return isOwner(currentUser) && isWorkspaceRootNode(node);
}

export function canManagePolicies(currentUser, node) {
  return isOwner(currentUser) && isWorkspaceRootNode(node);
}

export function canManageMembers(currentUser, node) {
  return isOwner(currentUser) || (isManager(currentUser) && managesNode(currentUser, node));
}

export function canAddChildNode(currentUser, node) {
  if (!node || !getNodeTypeConfig(node.type).canHaveChildren) {
    return false;
  }

  if (node.type === 'organization') {
    return canCreateWorkspace(currentUser);
  }

  return isOwner(currentUser) || (isManager(currentUser) && managesNode(currentUser, node));
}

export function canRenameNode(currentUser, node) {
  if (!node || node.type === 'organization') {
    return false;
  }

  if (isWorkspaceRootNode(node)) {
    return canRenameWorkspace(currentUser, node);
  }

  return (
    isOwner(currentUser) ||
    (isManager(currentUser) && managesNode(currentUser, node) && MANAGER_RENAME_TYPES.has(node.type))
  );
}

export function canCustomizeNode(currentUser, node) {
  if (!node) {
    return false;
  }

  return isOwner(currentUser) || (isManager(currentUser) && managesNode(currentUser, node));
}

export function canAccessNode(currentUser, node) {
  if (!node) return false;
  if (isOwner(currentUser) || node.type === 'organization') return true;

  return currentUser?.accessibleWorkspaceIds?.includes(node.workspaceId) ?? false;
}
