import React from 'react';
import { cn } from '@/lib/utils';

export interface StatusBadgeProps {
  label: string;
  variant?: 'live' | 'coordinate' | 'neutral' | 'spec';
  pulse?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  variant = 'live',
  pulse = true,
  className,
}) => {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 px-2.5 py-1 text-xs font-mono tracking-wider border rounded-[2px]',
        variant === 'live' &&
          'bg-graphite-850 border-white/10 text-offwhite-100',
        variant === 'coordinate' &&
          'bg-transparent border-white/15 text-muted-400',
        variant === 'neutral' &&
          'bg-graphite-800 border-white/10 text-offwhite-200',
        variant === 'spec' &&
          'bg-lime-900/30 border-lime-500/30 text-lime-400',
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-500"></span>
        </span>
      )}
      <span>{label}</span>
    </div>
  );
};
