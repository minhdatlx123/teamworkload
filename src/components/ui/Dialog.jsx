import { Button } from './Button.jsx';

export function Dialog({ title, children, footer, onClose, className = '' }) {
  return (
    <div className="dialog-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}>
      <div className={`dialog ${className}`}>
        <div className="dialog-header">
          <h3 className="dialog-title">{title}</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>×</Button>
        </div>
        {children}
        {footer && <div className="dialog-footer">{footer}</div>}
      </div>
    </div>
  );
}
