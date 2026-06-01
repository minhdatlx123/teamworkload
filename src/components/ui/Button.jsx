import { cn } from '../../lib/utils.js';

export function Button({ variant = 'primary', size = 'default', className, ...props }) {
  const variantClass = {
    primary: 'btn-primary',
    accent: 'btn-accent',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
    danger: 'btn-danger',
  }[variant];
  const sizeClass = size === 'sm' ? 'btn-sm' : '';
  return <button className={cn('btn', variantClass, sizeClass, className)} {...props} />;
}
