import { forwardRef, type InputHTMLAttributes } from 'react';
import clsx from 'clsx';
import { Search } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, icon, ...props }, ref) => {
    return (
      <div className="relative w-full">
        {icon && (
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        )}
        <input
          ref={ref}
          className={clsx(
            'w-full py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none',
            'focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10',
            icon ? 'pl-12 pr-4' : 'px-4',
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = 'Input';
