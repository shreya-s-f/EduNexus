import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'blue' | 'green' | 'pink';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className,
}) => {
  const variants = {
    // Light Pink Primary Badge
    primary:
      'bg-pink-50/90 text-pink-700 border-pink-200 dark:bg-pink-950/50 dark:text-pink-300 dark:border-pink-400/35',
    pink:
      'bg-pink-100/90 text-pink-800 border-pink-300 dark:bg-pink-900/40 dark:text-pink-200 dark:border-pink-400/40',
    // Success
    success:
      'bg-emerald-50/90 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/70',
    green:
      'bg-emerald-50/90 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/70',
    // Info -> Light Pink / White Glass
    info:
      'bg-pink-50/80 text-pink-700 border-pink-200 dark:bg-black/70 dark:text-pink-300 dark:border-pink-400/30',
    blue:
      'bg-pink-50/80 text-pink-700 border-pink-200 dark:bg-black/70 dark:text-pink-300 dark:border-pink-400/30',
    // Warning
    warning:
      'bg-amber-50/90 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/70',
    // Danger
    danger:
      'bg-rose-100/90 text-rose-800 border-rose-300 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-700/60',
    // Neutral (White & Pure Black)
    neutral:
      'bg-white/80 text-zinc-700 border-pink-200/60 dark:bg-black/80 dark:text-zinc-300 dark:border-zinc-800',
  };

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5 font-medium rounded-md',
    md: 'text-xs px-2.5 py-1 font-semibold rounded-lg',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 border transition-colors shadow-2xs backdrop-blur-sm',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
};
