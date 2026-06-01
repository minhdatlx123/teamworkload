export const mockWorkspaceUsers = Object.freeze({
  owner: Object.freeze({
    id: 'user_minh_owner',
    name: 'Minh',
    role: 'owner',
    accessibleWorkspaceIds: Object.freeze([
      'workspace_butr_tiem_banh',
      'workspace_tiem_nuong_no',
      'workspace_brand_c',
    ]),
    managedNodeIds: Object.freeze([]),
  }),
  manager: Object.freeze({
    id: 'user_butr_manager',
    name: 'BUTR Manager',
    role: 'manager',
    accessibleWorkspaceIds: Object.freeze(['workspace_butr_tiem_banh']),
    managedNodeIds: Object.freeze([
      'node_butr_video_department',
      'node_butr_video_team',
      'node_butr_sprint_board',
      'node_butr_assets',
      'node_butr_video_members',
    ]),
  }),
  member: Object.freeze({
    id: 'user_content_member',
    name: 'Content Member',
    role: 'member',
    accessibleWorkspaceIds: Object.freeze(['workspace_butr_tiem_banh']),
    managedNodeIds: Object.freeze([]),
  }),
  viewer: Object.freeze({
    id: 'user_client_viewer',
    name: 'Client Viewer',
    role: 'viewer',
    accessibleWorkspaceIds: Object.freeze(['workspace_tiem_nuong_no']),
    managedNodeIds: Object.freeze([]),
  }),
});

export const mockCurrentUser = mockWorkspaceUsers.owner;
