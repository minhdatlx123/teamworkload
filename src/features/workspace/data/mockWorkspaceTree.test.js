import { describe, expect, it } from 'vitest';
import { mockWorkspaceOrganization, mockWorkspaceTree } from './mockWorkspaceTree.js';

const requiredDepartmentNames = [
  'Video Department',
  'Content Department',
  'Media Department',
];

describe('mockWorkspaceTree agency model', () => {
  it('keeps organization metadata separate from visible brand roots', () => {
    expect(mockWorkspaceOrganization.name).toBe('Minh Agency');
    expect(mockWorkspaceTree.map(node => node.name)).toEqual([
      'BUTR — Tiệm bánh',
      'Tiệm Nướng Nọ',
      'Brand C',
    ]);
    expect(mockWorkspaceTree.every(node => node.type === 'brand' && node.parentId === null)).toBe(true);
  });

  it('gives every mock brand the shared agency department foundation', () => {
    for (const workspace of mockWorkspaceTree) {
      const childNames = workspace.children.map(node => node.name);

      expect(childNames).toEqual(expect.arrayContaining(requiredDepartmentNames));
      expect(workspace.metadata.brandWorkspaceId).toBe(workspace.id);
      expect(workspace.metadata.sourceOrgChartId).toBeTruthy();
    }
  });
});
