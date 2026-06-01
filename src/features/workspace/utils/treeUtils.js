/**
 * @param {import('../types/workspaceNode.js').WorkspaceNode[]} nodes
 * @returns {import('../types/workspaceNode.js').WorkspaceNode[]}
 */
export function sortNodesByOrder(nodes = []) {
  return [...nodes].sort((firstNode, secondNode) => (
    firstNode.sortOrder - secondNode.sortOrder || firstNode.name.localeCompare(secondNode.name)
  ));
}

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNode[]} nodes
 * @returns {import('../types/workspaceNode.js').WorkspaceNode[]}
 */
export function flattenTree(nodes = []) {
  return sortNodesByOrder(nodes).flatMap(node => [
    node,
    ...flattenTree(node.children),
  ]);
}

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNode[]} nodes
 * @param {string} nodeId
 * @returns {import('../types/workspaceNode.js').WorkspaceNode | undefined}
 */
export function findNodeById(nodes, nodeId) {
  return flattenTree(nodes).find(node => node.id === nodeId);
}

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNode[]} nodes
 * @param {string} nodeId
 * @returns {import('../types/workspaceNode.js').WorkspaceNode[]}
 */
export function getNodePath(nodes, nodeId) {
  for (const node of sortNodesByOrder(nodes)) {
    if (node.id === nodeId) return [node];
    const childPath = getNodePath(node.children || [], nodeId);
    if (childPath.length) return [node, ...childPath];
  }

  return [];
}

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNode[]} nodes
 * @param {string} parentId
 * @param {import('../types/workspaceNode.js').WorkspaceNode} newNode
 * @returns {import('../types/workspaceNode.js').WorkspaceNode[]}
 */
export function addNodeToTree(nodes, parentId, newNode) {
  return nodes.map(node => {
    if (node.id === parentId) {
      return {
        ...node,
        children: sortNodesByOrder([...(node.children || []), newNode]),
      };
    }

    if (!node.children?.length) return node;

    return {
      ...node,
      children: addNodeToTree(node.children, parentId, newNode),
    };
  });
}

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNode[]} nodes
 * @param {import('../types/workspaceNode.js').WorkspaceNode} newNode
 * @returns {import('../types/workspaceNode.js').WorkspaceNode[]}
 */
export function addRootNodeToTree(nodes, newNode) {
  return sortNodesByOrder([...nodes, newNode]);
}

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNode[]} nodes
 * @param {string} nodeId
 * @param {Partial<import('../types/workspaceNode.js').WorkspaceNode>} updates
 * @returns {import('../types/workspaceNode.js').WorkspaceNode[]}
 */
export function updateNodeInTree(nodes, nodeId, updates) {
  return nodes.map(node => {
    const nextNode = node.id === nodeId ? { ...node, ...updates } : node;

    if (!nextNode.children?.length) return nextNode;

    return {
      ...nextNode,
      children: updateNodeInTree(nextNode.children, nodeId, updates),
    };
  });
}

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNode[]} nodes
 * @param {string} nodeId
 * @param {string} color
 * @returns {import('../types/workspaceNode.js').WorkspaceNode[]}
 */
export function updateNodeColor(nodes, nodeId, color) {
  return updateNodeInTree(nodes, nodeId, { color });
}

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNode[]} nodes
 * @param {string} nodeId
 * @param {string} icon
 * @returns {import('../types/workspaceNode.js').WorkspaceNode[]}
 */
export function updateNodeIcon(nodes, nodeId, icon) {
  return updateNodeInTree(nodes, nodeId, { icon });
}

/**
 * Placeholder utility for a future confirmed delete interaction.
 *
 * @param {import('../types/workspaceNode.js').WorkspaceNode[]} nodes
 * @param {string} nodeId
 * @returns {import('../types/workspaceNode.js').WorkspaceNode[]}
 */
export function removeNodeFromTree(nodes, nodeId) {
  return nodes
    .filter(node => node.id !== nodeId)
    .map(node => ({
      ...node,
      children: node.children ? removeNodeFromTree(node.children, nodeId) : undefined,
    }));
}

/**
 * @param {import('../types/workspaceNode.js').WorkspaceNodeType} type
 * @param {string | number} uniquePart
 * @returns {string}
 */
export function generateNodeId(type, uniquePart) {
  return `node_${type}_${uniquePart}`;
}
