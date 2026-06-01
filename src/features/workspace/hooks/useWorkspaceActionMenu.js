import { useCallback, useEffect, useLayoutEffect, useState } from 'react';

const VIEWPORT_PADDING = 8;
const MENU_GAP = 4;
const DEFAULT_MENU_WIDTH = 164;

/**
 * @param {{
 *   anchorRect: DOMRect,
 *   menuRect?: DOMRect,
 *   viewportWidth: number,
 *   viewportHeight: number,
 * }} params
 */
export function getWorkspaceMenuPosition({
  anchorRect,
  menuRect,
  viewportWidth,
  viewportHeight,
}) {
  const menuWidth = menuRect?.width || DEFAULT_MENU_WIDTH;
  const menuHeight = menuRect?.height || 0;
  const maxLeft = Math.max(VIEWPORT_PADDING, viewportWidth - menuWidth - VIEWPORT_PADDING);
  const left = Math.min(
    Math.max(VIEWPORT_PADDING, anchorRect.right - menuWidth),
    maxLeft,
  );
  const belowTop = anchorRect.bottom + MENU_GAP;
  const top = belowTop + menuHeight <= viewportHeight - VIEWPORT_PADDING
    ? belowTop
    : Math.max(VIEWPORT_PADDING, anchorRect.top - menuHeight - MENU_GAP);

  return { top, left };
}

/**
 * Keeps a workspace row menu anchored to its action button while rendering
 * outside the scrollable tree. A missing trigger produces no menu at all.
 *
 * @param {{
 *   anchorRef: { current: HTMLElement | null },
 *   isOpen: boolean,
 *   menuKey: string,
 *   onClose: () => void,
 * }} params
 */
export function useWorkspaceActionMenu({ anchorRef, isOpen, menuKey, onClose }) {
  const [menuElement, setMenuElement] = useState(null);
  const [position, setPosition] = useState(null);
  const menuRef = useCallback(element => setMenuElement(element), []);

  useLayoutEffect(() => {
    if (!isOpen) {
      setPosition(null);
      return undefined;
    }

    function updatePosition() {
      const anchorRect = anchorRef.current?.getBoundingClientRect();

      if (!anchorRect) {
        setPosition(null);
        return;
      }

      const nextPosition = getWorkspaceMenuPosition({
        anchorRect,
        menuRect: menuElement?.getBoundingClientRect(),
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
      });

      setPosition(current => (
        current?.top === nextPosition.top && current?.left === nextPosition.left
          ? current
          : nextPosition
      ));
    }

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [anchorRef, isOpen, menuElement, menuKey]);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handlePointerDown(event) {
      if (anchorRef.current?.contains(event.target) || menuElement?.contains(event.target)) return;
      onClose();
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [anchorRef, isOpen, menuElement, onClose]);

  return { menuRef, position };
}
