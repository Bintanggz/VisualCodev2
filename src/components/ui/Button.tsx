import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'mono-link';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  asLink?: boolean;
  href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      icon,
      iconPosition = 'right',
      asLink = false,
      href,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-900 disabled:opacity-50 disabled:pointer-events-none active:translate-y-0 cursor-pointer select-none';

    const variants = {
      primary:
        'bg-lime-500 text-graphite-900 font-display font-semibold border border-lime-500 hover:bg-lime-400 hover:-translate-y-0.5 hover:shadow-[2px_2px_0px_0px_#101211] active:translate-y-0 active:shadow-none',
      outline:
        'bg-transparent text-offwhite-100 font-mono text-xs uppercase tracking-wider border border-white/20 hover:border-lime-500 hover:text-lime-500 hover:bg-lime-500/5',
      ghost:
        'bg-transparent text-muted-400 hover:text-offwhite-100 font-mono text-xs uppercase tracking-wider hover:bg-white/5',
      'mono-link':
        'bg-transparent text-offwhite-100 hover:text-lime-500 font-mono text-xs uppercase tracking-wider p-0 h-auto border-b border-white/30 hover:border-lime-500 pb-0.5 transition-colors',
    };

    const sizes = {
      sm: 'text-xs py-1.5 px-3 rounded-[2px] gap-1.5',
      md: 'text-sm py-2.5 px-5 rounded-[2px] gap-2',
      lg: 'text-base py-3.5 px-7 rounded-[2px] gap-2.5',
    };

    const combinedClassName = cn(
      baseStyles,
      variants[variant],
      variant !== 'mono-link' && sizes[size],
      className
    );

    const content = (
      <>
        {icon && iconPosition === 'left' && <span className="inline-flex shrink-0">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'right' && <span className="inline-flex shrink-0">{icon}</span>}
      </>
    );

    if (asLink && href) {
      return (
        <a href={href} className={combinedClassName}>
          {content}
        </a>
      );
    }

    return (
      <button ref={ref} className={combinedClassName} {...props}>
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
