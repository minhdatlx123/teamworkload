import { cn } from '../../lib/utils.js';

export function Card({ className, padded = false, ...props }) {
  return <div className={cn('card', padded && 'card-pad', className)} {...props} />;
}

export function CardTitle({ children }) {
  return <p className="card-title">{children}</p>;
}
