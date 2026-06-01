import { describe, expect, it } from 'vitest';
import { getWorkspaceMenuPosition } from './useWorkspaceActionMenu.js';

describe('getWorkspaceMenuPosition', () => {
  it('keeps a menu beside its trigger instead of falling back to top-left', () => {
    expect(getWorkspaceMenuPosition({
      anchorRect: { top: 118, right: 280, bottom: 140 },
      viewportWidth: 1024,
      viewportHeight: 768,
    })).toEqual({ top: 144, left: 116 });
  });

  it('moves a menu above the trigger when the lower viewport edge is too close', () => {
    expect(getWorkspaceMenuPosition({
      anchorRect: { top: 700, right: 1000, bottom: 722 },
      menuRect: { width: 164, height: 180 },
      viewportWidth: 1024,
      viewportHeight: 768,
    })).toEqual({ top: 516, left: 836 });
  });
});
