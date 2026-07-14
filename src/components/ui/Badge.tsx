import clsx from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'discount' | 'new' | 'sale' | 'info';
  className?: string;
}

const variantStyles = {
  discount: 'bg-brand-primary text-white',
  new: 'bg-brand-secondary text-white',
  sale: 'bg-brand-accent text-white',
  info: 'bg-gray-100 text-gray-700',
};

export function Badge({ children, variant = 'discount', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 text-xs font-bold rounded-md',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
