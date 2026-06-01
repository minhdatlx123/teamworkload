import { useState } from 'react';
import { mockCurrentUser } from '../data/mockWorkspaceUser.js';
import { useWorkspaceTree } from '../hooks/useWorkspaceTree.js';
import { findNodeById, sortNodesByOrder } from '../utils/treeUtils.js';
import { getAllowedChildTypes } from '../utils/nodeTypeConfig.js';
import { canAddChildNode, canCreateWorkspace } from '../utils/workspacePermissions.js';
import { WorkspaceCreateMenu } from './WorkspaceNodeMenus.jsx';
import { WorkspaceTreeNode } from './WorkspaceTreeNode.jsx';

export function WorkspaceExplorer({ currentUser = mockCurrentUser }) {
  const workspaceTree = useWorkspaceTree();
  const [isHeaderMenuOpen, setIsHeaderMenuOpen] = useState(false);
  const [activeNodeMenu, setActiveNodeMenu] = useState(null);
  const canCreateBrandWorkspace = canCreateWorkspace(currentUser);

  function createRootNode(type) {
    if (!canCreateBrandWorkspace) return;

    workspaceTree.createRootNode(type);
    setIsHeaderMenuOpen(false);
  }

  function createChildNode(parentId, type) {
    const parentNode = findNodeById(workspaceTree.nodes, parentId);

    if (!canAddChildNode(currentUser, parentNode)) return;

    workspaceTree.createNode(parentId, type);
    setActiveNodeMenu(null);
  }

  return (
    <div className="workspace-explorer">
      <div className="workspace-explorer-heading">
        <span>Explorer</span>
        <div className="workspace-explorer-tools">
          <span className="workspace-explorer-badge">Mock</span>
          <button
            type="button"
            className="workspace-explorer-add"
            aria-label="Create brand workspace"
            aria-expanded={isHeaderMenuOpen}
            aria-haspopup="menu"
            title={canCreateBrandWorkspace ? 'Create brand workspace' : 'Only workspace owners can create brand workspaces'}
            disabled={!canCreateBrandWorkspace}
            onClick={() => {
              setActiveNodeMenu(null);
              setIsHeaderMenuOpen(isOpen => !isOpen);
            }}
          >
            +
          </button>
          {isHeaderMenuOpen && (
            <WorkspaceCreateMenu
              variant="header"
              allowedTypes={getAllowedChildTypes('organization')}
              onCreate={createRootNode}
              onClose={() => setIsHeaderMenuOpen(false)}
            />
          )}
        </div>
      </div>
      <div className="workspace-explorer-body">
        <div className="workspace-tree" role="tree" aria-label="Workspace explorer">
          {sortNodesByOrder(workspaceTree.nodes).map(node => (
            <WorkspaceTreeNode
              key={node.id}
              node={node}
              currentUser={currentUser}
              selectedNodeId={workspaceTree.selectedNodeId}
              expandedNodeIds={workspaceTree.expandedNodeIds}
              renamingNodeId={workspaceTree.renamingNodeId}
              activeNodeMenu={activeNodeMenu}
              onSelect={workspaceTree.selectNode}
              onToggle={workspaceTree.toggleNode}
              onOpenMenu={nodeId => {
                setIsHeaderMenuOpen(false);
                setActiveNodeMenu(currentMenu => (
                  currentMenu?.nodeId === nodeId && currentMenu.mode === 'actions'
                    ? null
                    : { nodeId, mode: 'actions' }
                ));
              }}
              onOpenChildMenu={nodeId => setActiveNodeMenu({ nodeId, mode: 'create' })}
              onOpenColorMenu={nodeId => setActiveNodeMenu({ nodeId, mode: 'color' })}
              onOpenIconMenu={nodeId => setActiveNodeMenu({ nodeId, mode: 'icon' })}
              onManagePolicy={nodeId => {
                console.info(`Manage Policy placeholder for ${nodeId}`);
                setActiveNodeMenu(null);
              }}
              onCloseMenu={() => setActiveNodeMenu(null)}
              onCreateChild={createChildNode}
              onStartRename={nodeId => {
                setActiveNodeMenu(null);
                workspaceTree.startRenaming(nodeId);
              }}
              onSaveRename={workspaceTree.saveRename}
              onCancelRename={workspaceTree.cancelRename}
              onChangeColor={(nodeId, color) => {
                workspaceTree.changeNodeColor(nodeId, color);
                setActiveNodeMenu(null);
              }}
              onChangeIcon={(nodeId, icon) => {
                workspaceTree.changeNodeIcon(nodeId, icon);
                setActiveNodeMenu(null);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
