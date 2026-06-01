import { cn } from '../../lib/utils.js';

export function Badge({ variant = 'gray', className, ...props }) {
  return <span className={cn('badge', `badge-${variant}`, className)} {...props} />;
}
