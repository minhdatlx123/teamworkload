import { getNodeTypeConfig } from '../utils/nodeTypeConfig.js';

const nodeColorPresets = [
  ['Purple', '#7C3AED'],
  ['Blue', '#2563EB'],
  ['Green', '#059669'],
  ['Amber', '#B7791F'],
  ['Red', '#DC2626'],
  ['Pink', '#DB2777'],
  ['Neutral', '#64748B'],
];

const nodeIconPresets = [
  ['Workspace', '🏢'],
  ['Owner', '👑'],
  ['Video', '🎬'],
  ['Media', '📢'],
  ['Content', '✍️'],
  ['Engineering', '⚙️'],
  ['Analytics', '📊'],
  ['Docs', '📄'],
  ['Calendar', '📅'],
  ['Board', '✅'],
];

/**
 * @param {{
 *   variant?: 'header' | 'child',
 *   allowedTypes: import('../types/workspaceNode.js').WorkspaceNodeType[],
 *   onCreate: (type: import('../types/workspaceNode.js').WorkspaceNodeType) => void,
 *   onClose: () => void,
 * }} props
 */
export function WorkspaceCreateMenu({ variant = 'child', allowedTypes, onCreate, onClose }) {
  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
    }
  }

  return (
    <div
      className={`workspace-node-menu workspace-node-menu-${variant}`}
      role="menu"
      aria-label={variant === 'header' ? 'Create brand workspace' : 'Choose child node type'}
      onClick={event => event.stopPropagation()}
      onKeyDown={handleKeyDown}
    >
      {allowedTypes.map((type, index) => {
        const label = getNodeTypeConfig(type).label;

        return (
          <button
            key={type}
            type="button"
            role="menuitem"
            className="workspace-node-menu-item"
            autoFocus={index === 0}
            onClick={() => onCreate(type)}
          >
            {variant === 'header' ? `New ${label}` : label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * @param {{
 *   node: import('../types/workspaceNode.js').WorkspaceNode,
 *   onAddChild?: () => void,
 *   onRename?: () => void,
 *   onChangeColor?: () => void,
 *   onChangeIcon?: () => void,
 *   onManagePolicy?: () => void,
 *   onClose: () => void,
 * }} props
 */
export function WorkspaceNodeActionMenu({
  node,
  onAddChild,
  onRename,
  onChangeColor,
  onChangeIcon,
  onManagePolicy,
  onClose,
}) {
  const actions = [
    onAddChild && ['Add child', onAddChild],
    onRename && ['Rename', onRename],
    onChangeColor && ['Change color', onChangeColor],
    onChangeIcon && ['Change icon', onChangeIcon],
    onManagePolicy && ['Manage Policy', onManagePolicy],
  ].filter(Boolean);

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
    }
  }

  return (
    <div
      className="workspace-node-menu workspace-node-menu-actions"
      role="menu"
      aria-label={`Actions for ${node.name}`}
      onClick={event => event.stopPropagation()}
      onKeyDown={handleKeyDown}
    >
      {actions.map(([label, onClick], index) => (
        <button
          key={label}
          type="button"
          role="menuitem"
          className="workspace-node-menu-item"
          autoFocus={index === 0}
          onClick={onClick}
        >
          {label}
        </button>
      ))}
      <button type="button" role="menuitem" className="workspace-node-menu-item" disabled>
        Duplicate
      </button>
      <button type="button" role="menuitem" className="workspace-node-menu-item" disabled>
        Delete
      </button>
    </div>
  );
}

/**
 * @param {{
 *   node: import('../types/workspaceNode.js').WorkspaceNode,
 *   onChangeColor: (color: string) => void,
 *   onClose: () => void,
 * }} props
 */
export function WorkspaceNodeColorPicker({ node, onChangeColor, onClose }) {
  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
    }
  }

  return (
    <div
      className="workspace-node-menu workspace-node-color-picker"
      role="menu"
      aria-label={`Choose color for ${node.name}`}
      onClick={event => event.stopPropagation()}
      onKeyDown={handleKeyDown}
    >
      <div className="workspace-node-color-picker-title">Node color</div>
      <div className="workspace-node-color-grid">
        {nodeColorPresets.map(([label, color], index) => {
          const isSelected = node.color === color;

          return (
            <button
              key={color}
              type="button"
              role="menuitemradio"
              className={`workspace-node-color-option ${isSelected ? 'is-selected' : ''}`}
              style={{ '--workspace-node-color-option': color }}
              aria-label={`Set ${node.name} color to ${label}`}
              aria-checked={isSelected}
              title={label}
              autoFocus={index === 0}
              onClick={() => onChangeColor(color)}
            >
              <span aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * @param {{
 *   node: import('../types/workspaceNode.js').WorkspaceNode,
 *   onChangeIcon: (icon: string) => void,
 *   onClose: () => void,
 * }} props
 */
export function WorkspaceNodeIconPicker({ node, onChangeIcon, onClose }) {
  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
    }
  }

  return (
    <div
      className="workspace-node-menu workspace-node-icon-picker"
      role="menu"
      aria-label={`Choose icon for ${node.name}`}
      onClick={event => event.stopPropagation()}
      onKeyDown={handleKeyDown}
    >
      <div className="workspace-node-icon-picker-title">Node icon</div>
      <div className="workspace-node-icon-grid">
        {nodeIconPresets.map(([label, icon], index) => {
          const isSelected = node.icon === icon;

          return (
            <button
              key={label}
              type="button"
              role="menuitemradio"
              className={`workspace-node-icon-option ${isSelected ? 'is-selected' : ''}`}
              aria-label={`Set ${node.name} icon to ${label}`}
              aria-checked={isSelected}
              title={label}
              autoFocus={index === 0}
              onClick={() => onChangeIcon(icon)}
            >
              <span aria-hidden="true">{icon}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
