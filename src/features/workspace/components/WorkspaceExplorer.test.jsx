import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { mockWorkspaceUsers } from '../data/mockWorkspaceUser.js';
import { WorkspaceExplorer } from './WorkspaceExplorer.jsx';

afterEach(() => {
  cleanup();
});

describe('WorkspaceExplorer node actions', () => {
  it('creates a new brand workspace from the explorer header menu', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Create brand workspace' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'New Brand Workspace' }));

    expect(screen.getByRole('treeitem', { name: 'New Brand Workspace' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('treeitem', { name: 'New Brand Workspace' })).toHaveAttribute('aria-level', '1');
    expect(screen.queryByRole('treeitem', { name: 'Minh Agency' })).not.toBeInTheDocument();
  });

  it('shows only the brand workspace option in the header create menu', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Create brand workspace' }));

    expect(screen.getByRole('menuitem', { name: 'New Brand Workspace' })).toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: 'New Department' })).not.toBeInTheDocument();
  });

  it('adds a selected child node and expands its parent', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Media Department' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Add child' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Team' }));

    expect(screen.getByRole('treeitem', { name: 'Media Department' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('treeitem', { name: 'New Team' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('treeitem', { name: 'New Team' }).style.getPropertyValue('--workspace-node-color')).toBe('#059669');
  });

  it('saves a long inline rename with Enter and exposes the full name as a title', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Sprint Board' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Rename' }));

    const input = screen.getByRole('textbox', { name: 'Rename Sprint Board' });
    const longName = 'Video Department Weekly Production Planning Board';

    expect(input).toHaveFocus();
    fireEvent.change(input, { target: { value: longName } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(screen.getByRole('treeitem', { name: longName })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByTitle(longName)).toBeInTheDocument();
  });

  it('restores the prior name when Escape cancels an inline rename', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Assets' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Rename' }));

    const input = screen.getByRole('textbox', { name: 'Rename Assets' });
    fireEvent.change(input, { target: { value: 'Cancelled rename' } });
    fireEvent.keyDown(input, { key: 'Escape' });

    expect(screen.getByRole('treeitem', { name: 'Assets' })).toBeInTheDocument();
    expect(screen.queryByRole('treeitem', { name: 'Cancelled rename' })).not.toBeInTheDocument();
  });

  it('keeps row and caret expansion interactions to one toggle per click', () => {
    render(<WorkspaceExplorer />);

    const mediaDepartment = screen.getByRole('treeitem', { name: 'Media Department' });

    fireEvent.click(mediaDepartment);
    expect(mediaDepartment).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Collapse Media Department' }));
    expect(mediaDepartment).toHaveAttribute('aria-expanded', 'false');
  });

  it('restores the prior name when an empty rename loses focus', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Assets' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Rename' }));

    const input = screen.getByRole('textbox', { name: 'Rename Assets' });
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.blur(input);

    expect(screen.getByRole('treeitem', { name: 'Assets' })).toBeInTheDocument();
  });

  it('updates a node color from the preset picker', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Sprint Board' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Change color' }));

    const blueOption = screen.getByRole('menuitemradio', { name: 'Set Sprint Board color to Blue' });
    expect(blueOption).toHaveAttribute('aria-checked', 'false');

    fireEvent.click(blueOption);

    expect(screen.getByRole('treeitem', { name: 'Sprint Board' }).style.getPropertyValue('--workspace-node-color')).toBe('#2563EB');
  });

  it('updates a node icon from the preset picker', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Sprint Board' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Change icon' }));

    const analyticsOption = screen.getByRole('menuitemradio', { name: 'Set Sprint Board icon to Analytics' });
    expect(analyticsOption).toHaveAttribute('aria-checked', 'false');

    fireEvent.click(analyticsOption);

    expect(screen.getByRole('treeitem', { name: 'Sprint Board' })).toHaveTextContent('📊');
  });

  it('limits department child creation to valid node types', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Media Department' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Add child' }));

    expect(screen.getByRole('menuitem', { name: 'Team' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Project' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Board' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Docs' })).toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: 'Analytics' })).not.toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: 'Calendar' })).not.toBeInTheDocument();
  });

  it('hides Add child for leaf nodes', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Sprint Board' }));

    expect(screen.queryByRole('menuitem', { name: 'Add child' })).not.toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus();
  });

  it('lets the owner rename and manage policy for a brand workspace', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for BUTR — Tiệm bánh' }));

    expect(screen.getByRole('menuitem', { name: 'Rename' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Manage Policy' })).toBeInTheDocument();
  });

  it('renders nested row menus outside the scrollable tree to avoid clipping', () => {
    render(<WorkspaceExplorer />);

    const actionButton = screen.getByRole('button', { name: 'Open actions for Sprint Board' });
    actionButton.getBoundingClientRect = () => ({
      top: 118,
      right: 280,
      bottom: 140,
      left: 258,
      width: 22,
      height: 22,
    });
    fireEvent.click(actionButton);

    const portal = screen.getByRole('menu', { name: 'Actions for Sprint Board' }).parentElement;
    expect(portal).toHaveClass('workspace-node-menu-portal');
    expect(portal).toHaveStyle({ top: '144px', left: '116px' });
  });

  it('closes a row action menu on outside click and Escape', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Sprint Board' }));
    expect(screen.getByRole('menu', { name: 'Actions for Sprint Board' })).toBeInTheDocument();

    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole('menu', { name: 'Actions for Sprint Board' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Sprint Board' }));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu', { name: 'Actions for Sprint Board' })).not.toBeInTheDocument();
  });

  it('anchors the action menu for a newly created top-level workspace', () => {
    render(<WorkspaceExplorer />);

    fireEvent.click(screen.getByRole('button', { name: 'Create brand workspace' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'New Brand Workspace' }));

    const actionButton = screen.getByRole('button', { name: 'Open actions for New Brand Workspace' });
    actionButton.getBoundingClientRect = () => ({
      top: 210,
      right: 310,
      bottom: 232,
      left: 288,
      width: 22,
      height: 22,
    });
    fireEvent.click(actionButton);

    expect(screen.getByRole('menu', { name: 'Actions for New Brand Workspace' }).parentElement).toHaveStyle({
      top: '236px',
      left: '146px',
    });
  });

  it('hides unauthorized root workspace actions from a manager', () => {
    render(<WorkspaceExplorer currentUser={mockWorkspaceUsers.manager} />);

    expect(screen.getByRole('button', { name: 'Create brand workspace' })).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Open actions for BUTR — Tiệm bánh' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Open actions for Tiệm Nướng Nọ' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Open actions for Video Team' }));

    expect(screen.getByRole('menuitem', { name: 'Add child' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Rename' })).toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: 'Manage Policy' })).not.toBeInTheDocument();
  });
});
