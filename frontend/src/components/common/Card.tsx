import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glass?: boolean;
  borderGlow?: 'pink' | 'red' | 'blue' | 'green' | 'none';
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
  glass = true,
  borderGlow = 'none',
  ...props
}) => {
  const glowStyles = {
    pink: 'border-pink-300/80 dark:border-pink-400/35 shadow-3d-pink/20',
    red: 'border-pink-300/80 dark:border-pink-400/35 shadow-3d-pink/20',
    blue: 'border-pink-200/80 dark:border-pink-300/30 shadow-3d-pink/15',
    green: 'border-emerald-300/80 dark:border-emerald-800/60 shadow-3d-green/20',
    none: 'border-pink-200/50 dark:border-zinc-800/80',
  };

  return (
    <div
      className={cn(
        'rounded-2xl border transition-all duration-300',
        glass
          ? 'glass-panel'
          : 'bg-white/90 dark:bg-black/90 shadow-soft',
        glowStyles[borderGlow],
        hover &&
          'hover:-translate-y-1 hover:shadow-3d-pink hover:border-pink-400 dark:hover:border-pink-400/60',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
