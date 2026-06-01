import { describe, expect, it } from 'vitest';
import { mockWorkspaceTree } from '../data/mockWorkspaceTree.js';
import { mockWorkspaceUsers } from '../data/mockWorkspaceUser.js';
import { findNodeById } from './treeUtils.js';
import {
  canAddChildNode,
  canAccessNode,
  canCreateWorkspace,
  canManageMembers,
  canManagePolicies,
  canRenameNode,
  canRenameWorkspace,
} from './workspacePermissions.js';

const butrWorkspace = findNodeById(mockWorkspaceTree, 'workspace_butr_tiem_banh');
const tiemNuongWorkspace = findNodeById(mockWorkspaceTree, 'workspace_tiem_nuong_no');
const butrBoard = findNodeById(mockWorkspaceTree, 'node_butr_sprint_board');
const butrVideoTeam = findNodeById(mockWorkspaceTree, 'node_butr_video_team');

describe('workspacePermissions', () => {
  it('reserves organization workspace creation for the owner', () => {
    expect(canCreateWorkspace(mockWorkspaceUsers.owner)).toBe(true);
    expect(canCreateWorkspace(mockWorkspaceUsers.manager)).toBe(false);
    expect(canAddChildNode(mockWorkspaceUsers.owner, butrWorkspace)).toBe(true);
    expect(canAddChildNode(mockWorkspaceUsers.manager, butrWorkspace)).toBe(false);
  });

  it('reserves root workspace rename and policy actions for the owner', () => {
    expect(canRenameWorkspace(mockWorkspaceUsers.owner, butrWorkspace)).toBe(true);
    expect(canManagePolicies(mockWorkspaceUsers.owner, butrWorkspace)).toBe(true);
    expect(canRenameWorkspace(mockWorkspaceUsers.manager, butrWorkspace)).toBe(false);
    expect(canManagePolicies(mockWorkspaceUsers.manager, butrWorkspace)).toBe(false);
  });

  it('scopes manager mutations to assigned WorkTree areas', () => {
    expect(canAddChildNode(mockWorkspaceUsers.manager, butrWorkspace)).toBe(false);
    expect(canAddChildNode(mockWorkspaceUsers.manager, butrVideoTeam)).toBe(true);
    expect(canAddChildNode(mockWorkspaceUsers.manager, tiemNuongWorkspace)).toBe(false);
    expect(canRenameNode(mockWorkspaceUsers.manager, butrBoard)).toBe(true);
    expect(canManageMembers(mockWorkspaceUsers.manager, butrVideoTeam)).toBe(true);
    expect(canManageMembers(mockWorkspaceUsers.manager, butrWorkspace)).toBe(false);
    expect(canManageMembers(mockWorkspaceUsers.manager, tiemNuongWorkspace)).toBe(false);
  });

  it('keeps access visibility separate from mutation rights', () => {
    expect(canAccessNode(mockWorkspaceUsers.manager, butrWorkspace)).toBe(true);
    expect(canAccessNode(mockWorkspaceUsers.manager, butrVideoTeam)).toBe(true);
    expect(canAccessNode(mockWorkspaceUsers.manager, tiemNuongWorkspace)).toBe(false);
  });

  it('keeps member and viewer mutation guards closed', () => {
    expect(canAddChildNode(mockWorkspaceUsers.member, butrWorkspace)).toBe(false);
    expect(canRenameNode(mockWorkspaceUsers.member, butrBoard)).toBe(false);
    expect(canCreateWorkspace(mockWorkspaceUsers.viewer)).toBe(false);
  });
});
