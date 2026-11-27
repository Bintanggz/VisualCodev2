import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeaderProps {
  index: string;
  tag: string;
  title: string;
  highlightWord?: string;
  description?: string;
  meta?: {
    label: string;
    value: string;
    status: string;
    highlightValue?: boolean;
  };
  className?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  tag,
  title,
  highlightWord,
  description,
  meta,
  className,
  align = 'left',
}) => {
  const header = (
    <div
      className={cn(
        'space-y-4 max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : '',
        className
      )}
    >
      {/* Category Monospace Stamp */}
      <div className="flex items-center gap-2.5">
        <span className="w-1.5 h-1.5 bg-lime-500 rounded-[1px]" />
        <span className="font-mono text-xs uppercase tracking-widest text-lime-400 font-medium">
          [{index} // {tag}]
        </span>
      </div>

      {/* Main Monumental Heading */}
      <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-[-0.03em] text-offwhite-100 leading-[1.05]">
        {title}{' '}
        {highlightWord && (
          <span className="text-lime-500 underline decoration-1 underline-offset-8">
            {highlightWord}
          </span>
        )}
      </h2>

      {/* Editorial Descriptive Narrative */}
      {description && (
        <p className="font-body text-base sm:text-lg text-muted-400 leading-relaxed font-light">
          {description}
        </p>
      )}
    </div>
  );

  if (!meta) return header;

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-white/10">
      {header}
      <div className="hidden lg:block text-right font-mono text-[11px] text-muted-500 uppercase tracking-wider space-y-1">
        <div>{meta.label}</div>
        <div className={meta.highlightValue ? 'text-lime-400' : 'text-offwhite-200'}>
          {meta.value}
        </div>
        <div>{meta.status}</div>
      </div>
    </div>
  );
};
