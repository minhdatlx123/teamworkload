import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useWorkspaceActionMenu } from '../hooks/useWorkspaceActionMenu.js';
import { sortNodesByOrder } from '../utils/treeUtils.js';
import { getAllowedChildTypes, getNodeTypeConfig } from '../utils/nodeTypeConfig.js';
import {
  canAddChildNode,
  canCustomizeNode,
  canManagePolicies,
  canRenameNode,
} from '../utils/workspacePermissions.js';
import { WorkspaceNodeIcon } from './WorkspaceNodeIcon.jsx';
import {
  WorkspaceCreateMenu,
  WorkspaceNodeActionMenu,
  WorkspaceNodeColorPicker,
  WorkspaceNodeIconPicker,
} from './WorkspaceNodeMenus.jsx';

/**
 * @param {{
 *   node: import('../types/workspaceNode.js').WorkspaceNode,
 *   currentUser: { role: string, accessibleWorkspaceIds?: string[], managedNodeIds?: string[] },
 *   depth?: number,
 *   selectedNodeId: string,
 *   expandedNodeIds: Set<string>,
 *   renamingNodeId: string | null,
 *   activeNodeMenu: { nodeId: string, mode: 'actions' | 'create' | 'color' | 'icon' } | null,
 *   onSelect: (nodeId: string) => void,
 *   onToggle: (nodeId: string) => void,
 *   onOpenMenu: (nodeId: string) => void,
 *   onOpenChildMenu: (nodeId: string) => void,
 *   onOpenColorMenu: (nodeId: string) => void,
 *   onOpenIconMenu: (nodeId: string) => void,
 *   onManagePolicy: (nodeId: string) => void,
 *   onCloseMenu: () => void,
 *   onCreateChild: (parentId: string, type: import('../types/workspaceNode.js').WorkspaceNodeType) => void,
 *   onStartRename: (nodeId: string) => void,
 *   onSaveRename: (nodeId: string, name: string) => void,
 *   onCancelRename: () => void,
 *   onChangeColor: (nodeId: string, color: string) => void,
 *   onChangeIcon: (nodeId: string, icon: string) => void,
 * }} props
 */
export function WorkspaceTreeNode({
  node,
  currentUser,
  depth = 0,
  selectedNodeId,
  expandedNodeIds,
  renamingNodeId,
  activeNodeMenu,
  onSelect,
  onToggle,
  onOpenMenu,
  onOpenChildMenu,
  onOpenColorMenu,
  onOpenIconMenu,
  onManagePolicy,
  onCloseMenu,
  onCreateChild,
  onStartRename,
  onSaveRename,
  onCancelRename,
  onChangeColor,
  onChangeIcon,
}) {
  const children = sortNodesByOrder(node.children);
  const hasChildren = children.length > 0;
  const isExpanded = hasChildren && expandedNodeIds.has(node.id);
  const isSelected = selectedNodeId === node.id;
  const nodeTypeConfig = getNodeTypeConfig(node.type);
  const allowedChildTypes = getAllowedChildTypes(node.type);
  const allowAddChild = canAddChildNode(currentUser, node);
  const allowRename = canRenameNode(currentUser, node);
  const allowCustomize = canCustomizeNode(currentUser, node);
  const allowManagePolicy = canManagePolicies(currentUser, node);
  const hasNodeActions = allowAddChild || allowRename || allowCustomize || allowManagePolicy;
  const actionButtonRef = useRef(null);

  function activateNode() {
    onSelect(node.id);

    if (hasChildren) {
      onToggle(node.id);
    }
  }

  function handleRowKeyDown(event) {
    if (event.target !== event.currentTarget) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;

    event.preventDefault();
    activateNode();
  }

  function handleToggle(event) {
    event.stopPropagation();
    onToggle(node.id);
  }

  function handleOpenMenu(event) {
    event.stopPropagation();
    onOpenMenu(node.id);
  }

  return (
    <div className="workspace-tree-node">
      <div
        role="treeitem"
        tabIndex={0}
        className={`workspace-tree-row ${isSelected ? 'is-selected' : ''} ${node.type === 'organization' ? 'is-organization' : ''} ${node.type === 'brand' ? 'is-workspace-root' : ''}`}
        aria-selected={isSelected}
        aria-expanded={hasChildren ? isExpanded : undefined}
        aria-level={depth + 1}
        aria-label={node.name}
        style={{
          '--workspace-node-depth': depth,
          '--workspace-node-color': node.color,
        }}
        onClick={activateNode}
        onKeyDown={handleRowKeyDown}
      >
        {hasChildren ? (
          <button
            type="button"
            className="workspace-tree-toggle"
            aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${node.name}`}
            aria-expanded={isExpanded}
            onClick={handleToggle}
          >
            <span aria-hidden="true">›</span>
          </button>
        ) : (
          <span className="workspace-tree-toggle-spacer" aria-hidden="true" />
        )}
        <span className="workspace-tree-content">
          <WorkspaceNodeIcon node={node} />
          {renamingNodeId === node.id ? (
            <WorkspaceRenameInput
              node={node}
              onSave={onSaveRename}
              onCancel={onCancelRename}
            />
          ) : (
            <span className="workspace-tree-label" title={node.name}>{node.name}</span>
          )}
        </span>
        {hasNodeActions ? (
          <button
            ref={actionButtonRef}
            type="button"
            className="workspace-tree-row-action"
            aria-label={`Open actions for ${node.name}`}
            aria-expanded={activeNodeMenu?.nodeId === node.id}
            aria-haspopup="menu"
            title={`Actions for ${node.name}`}
            onClick={handleOpenMenu}
          >
            ...
          </button>
        ) : (
          <span className="workspace-tree-row-action-spacer" aria-hidden="true" />
        )}
      </div>

      {activeNodeMenu?.nodeId === node.id && (
        <WorkspaceNodeMenuPortal anchorRef={actionButtonRef} mode={activeNodeMenu.mode} onClose={onCloseMenu}>
          {activeNodeMenu.mode === 'actions' ? (
            <WorkspaceNodeActionMenu
              node={node}
              onAddChild={allowAddChild && nodeTypeConfig.canHaveChildren ? () => onOpenChildMenu(node.id) : undefined}
              onRename={allowRename ? () => onStartRename(node.id) : undefined}
              onChangeColor={allowCustomize ? () => onOpenColorMenu(node.id) : undefined}
              onChangeIcon={allowCustomize ? () => onOpenIconMenu(node.id) : undefined}
              onManagePolicy={allowManagePolicy ? () => onManagePolicy(node.id) : undefined}
              onClose={onCloseMenu}
            />
          ) : activeNodeMenu.mode === 'create' ? (
            <WorkspaceCreateMenu
              allowedTypes={allowedChildTypes}
              onCreate={type => onCreateChild(node.id, type)}
              onClose={onCloseMenu}
            />
          ) : activeNodeMenu.mode === 'color' ? (
            <WorkspaceNodeColorPicker
              node={node}
              onChangeColor={color => onChangeColor(node.id, color)}
              onClose={onCloseMenu}
            />
          ) : (
            <WorkspaceNodeIconPicker
              node={node}
              onChangeIcon={icon => onChangeIcon(node.id, icon)}
              onClose={onCloseMenu}
            />
          )}
        </WorkspaceNodeMenuPortal>
      )}

      {hasChildren && (
        <div
          className={`workspace-tree-branch ${isExpanded ? 'is-expanded' : ''}`}
          aria-hidden={!isExpanded}
          inert={!isExpanded}
        >
          <div className="workspace-tree-children" role="group">
            {children.map(childNode => (
              <WorkspaceTreeNode
                key={childNode.id}
                node={childNode}
                currentUser={currentUser}
                depth={depth + 1}
                selectedNodeId={selectedNodeId}
                expandedNodeIds={expandedNodeIds}
                renamingNodeId={renamingNodeId}
                activeNodeMenu={activeNodeMenu}
                onSelect={onSelect}
                onToggle={onToggle}
                onOpenMenu={onOpenMenu}
                onOpenChildMenu={onOpenChildMenu}
                onOpenColorMenu={onOpenColorMenu}
                onOpenIconMenu={onOpenIconMenu}
                onManagePolicy={onManagePolicy}
                onCloseMenu={onCloseMenu}
                onCreateChild={onCreateChild}
                onStartRename={onStartRename}
                onSaveRename={onSaveRename}
                onCancelRename={onCancelRename}
                onChangeColor={onChangeColor}
                onChangeIcon={onChangeIcon}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Menus render outside the scrollable tree so nested rows and collapsed
 * branches cannot clip the popover.
 *
 * @param {{
 *   anchorRef: { current: HTMLElement | null },
 *   mode: 'actions' | 'create' | 'color' | 'icon',
 *   onClose: () => void,
 *   children: import('react').ReactNode,
 * }} props
 */
function WorkspaceNodeMenuPortal({ anchorRef, mode, onClose, children }) {
  const { menuRef, position } = useWorkspaceActionMenu({
    anchorRef,
    isOpen: true,
    menuKey: mode,
    onClose,
  });

  if (typeof document === 'undefined' || !position) return null;

  return createPortal(
    <div ref={menuRef} className="workspace-node-menu-portal" style={position}>
      {children}
    </div>,
    document.body,
  );
}

/**
 * @param {{
 *   node: import('../types/workspaceNode.js').WorkspaceNode,
 *   onSave: (nodeId: string, name: string) => void,
 *   onCancel: () => void,
 * }} props
 */
function WorkspaceRenameInput({ node, onSave, onCancel }) {
  const [name, setName] = useState(node.name);

  function saveRename() {
    onSave(node.id, name);
  }

  function handleKeyDown(event) {
    event.stopPropagation();

    if (event.key === 'Enter') {
      event.preventDefault();
      saveRename();
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      onCancel();
    }
  }

  return (
    <input
      autoFocus
      className="workspace-tree-rename-input"
      value={name}
      aria-label={`Rename ${node.name}`}
      onClick={event => event.stopPropagation()}
      onChange={event => setName(event.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={saveRename}
    />
  );
}
