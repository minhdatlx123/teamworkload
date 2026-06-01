import { getNodeTypeConfig } from '../utils/nodeTypeConfig.js';

/**
 * @param {{ node: import('../types/workspaceNode.js').WorkspaceNode }} props
 */
export function WorkspaceNodeIcon({ node }) {
  const fallbackIcon = getNodeTypeConfig(node.type)?.fallbackIcon || '•';

  return (
    <span
      className="workspace-node-icon"
      style={{ '--workspace-node-color': node.color }}
      aria-hidden="true"
    >
      <span className="workspace-node-icon-mark">{node.icon || fallbackIcon}</span>
      <span className="workspace-node-color-dot" />
    </span>
  );
}
