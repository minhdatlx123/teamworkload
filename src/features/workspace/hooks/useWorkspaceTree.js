import { useRef, useState } from 'react';
import { mockWorkspaceTree } from '../data/mockWorkspaceTree.js';
import {
  addNodeToTree,
  addRootNodeToTree,
  findNodeById,
  generateNodeId,
  updateNodeColor,
  updateNodeIcon,
  updateNodeInTree,
} from '../utils/treeUtils.js';
import { getAllowedChildTypes, getNodeTypeConfig } from '../utils/nodeTypeConfig.js';

const initialExpandedNodeIds = new Set([
  'workspace_butr_tiem_banh',
  'node_butr_video_department',
  'node_butr_video_team',
]);

export function useWorkspaceTree() {
  const [nodes, setNodes] = useState(mockWorkspaceTree);
  const [selectedNodeId, setSelectedNodeId] = useState('workspace_butr_tiem_banh');
  const [expandedNodeIds, setExpandedNodeIds] = useState(initialExpandedNodeIds);
  const [renamingNodeId, setRenamingNodeId] = useState(null);
  const nodeSequence = useRef(Date.now());

  function selectNode(nodeId) {
    setSelectedNodeId(nodeId);
  }

  function toggleNode(nodeId) {
    setExpandedNodeIds(currentNodeIds => {
      const nextNodeIds = new Set(currentNodeIds);

      if (nextNodeIds.has(nodeId)) {
        nextNodeIds.delete(nodeId);
      } else {
        nextNodeIds.add(nodeId);
      }

      return nextNodeIds;
    });
  }

  function createNode(parentId, type) {
    const parentNode = findNodeById(nodes, parentId);
    const nodeTypeConfig = getNodeTypeConfig(type);

    if (!parentNode || !nodeTypeConfig || !getAllowedChildTypes(parentNode.type).includes(type)) return;

    nodeSequence.current += 1;

    const children = parentNode.children || [];
    const id = generateNodeId(type, nodeSequence.current);
    const newNode = {
      id,
      workspaceId: type === 'brand' || type === 'workspace' ? id : parentNode.workspaceId,
      parentId: parentNode.id,
      type,
      name: `New ${nodeTypeConfig.label}`,
      icon: nodeTypeConfig.fallbackIcon,
      color: nodeTypeConfig.defaultColor,
      sortOrder: children.reduce((maxOrder, childNode) => Math.max(maxOrder, childNode.sortOrder), 0) + 1,
    };

    setNodes(currentNodes => addNodeToTree(currentNodes, parentNode.id, newNode));
    setExpandedNodeIds(currentNodeIds => new Set([...currentNodeIds, parentNode.id]));
    setSelectedNodeId(newNode.id);
  }

  function createRootNode(type) {
    const nodeTypeConfig = getNodeTypeConfig(type);

    if (!nodeTypeConfig || !getAllowedChildTypes('organization').includes(type)) return;

    nodeSequence.current += 1;

    const id = generateNodeId(type, nodeSequence.current);
    const newNode = {
      id,
      workspaceId: id,
      parentId: null,
      type,
      name: `New ${nodeTypeConfig.label}`,
      icon: nodeTypeConfig.fallbackIcon,
      color: nodeTypeConfig.defaultColor,
      sortOrder: nodes.reduce((maxOrder, node) => Math.max(maxOrder, node.sortOrder), 0) + 1,
      metadata: {
        brandWorkspaceId: id,
        clientType: 'brand',
        sourceOrgChartId: null,
      },
    };

    setNodes(currentNodes => addRootNodeToTree(currentNodes, newNode));
    setExpandedNodeIds(currentNodeIds => new Set([...currentNodeIds, newNode.id]));
    setSelectedNodeId(newNode.id);
  }

  function startRenaming(nodeId) {
    setSelectedNodeId(nodeId);
    setRenamingNodeId(nodeId);
  }

  function saveRename(nodeId, name) {
    const nextName = name.trim();

    if (nextName) {
      setNodes(currentNodes => updateNodeInTree(currentNodes, nodeId, { name: nextName }));
    }

    setRenamingNodeId(null);
  }

  function cancelRename() {
    setRenamingNodeId(null);
  }

  function changeNodeColor(nodeId, color) {
    setNodes(currentNodes => updateNodeColor(currentNodes, nodeId, color));
  }

  function changeNodeIcon(nodeId, icon) {
    setNodes(currentNodes => updateNodeIcon(currentNodes, nodeId, icon));
  }

  return {
    nodes,
    selectedNodeId,
    expandedNodeIds,
    renamingNodeId,
    selectNode,
    toggleNode,
    createNode,
    createRootNode,
    startRenaming,
    saveRename,
    cancelRename,
    changeNodeColor,
    changeNodeIcon,
  };
}
