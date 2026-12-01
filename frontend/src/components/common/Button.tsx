import React from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'lightblue' | 'lightgreen' | 'pink';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center font-semibold transition-all duration-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none active:translate-y-0.5';

  const variants = {
    // Primary: Light Pink & Rose Luxury 3D Button
    primary:
      'bg-gradient-to-r from-pink-400 via-pink-500 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white shadow-3d-pink hover:shadow-glow-pink focus:ring-pink-400 border border-pink-300/40',
    pink:
      'bg-gradient-to-r from-pink-300 via-pink-400 to-rose-400 hover:from-pink-400 hover:to-pink-500 text-black font-bold shadow-3d-pink hover:shadow-glow-pink focus:ring-pink-300 border border-white/40',
    // Secondary: Crisp White Glass in Light, Pure Black Glass in Dark
    secondary:
      'bg-white/80 hover:bg-pink-50/80 text-zinc-900 border border-pink-200/80 shadow-sm backdrop-blur-md dark:bg-black/80 dark:hover:bg-zinc-950 dark:text-white dark:border-pink-400/25 hover:border-pink-400 focus:ring-pink-300',
    // Remapped secondary accent variants to cohesive Light Pink / Dark Black
    lightblue:
      'bg-gradient-to-r from-pink-300 via-pink-400 to-pink-500 hover:from-pink-400 hover:to-pink-600 text-white shadow-3d-pink hover:shadow-glow-pink focus:ring-pink-300 border border-pink-200/40',
    lightgreen:
      'bg-gradient-to-r from-zinc-900 to-black hover:from-black hover:to-zinc-900 text-pink-300 shadow-card border border-pink-400/40 focus:ring-pink-400',
    // Outline: Minimal transparent border with light pink hover
    outline:
      'border border-pink-300/80 hover:border-pink-500 hover:bg-pink-50/60 text-zinc-900 bg-white/50 backdrop-blur-md dark:border-zinc-700 dark:hover:border-pink-400 dark:hover:bg-pink-500/10 dark:text-white dark:bg-black/40 focus:ring-pink-400',
    // Ghost
    ghost:
      'hover:bg-pink-50/70 text-zinc-700 dark:hover:bg-zinc-900/80 dark:text-zinc-200 focus:ring-pink-300',
    // Danger
    danger:
      'bg-zinc-950 hover:bg-black text-pink-300 border border-pink-400/50 shadow-md shadow-pink-500/15 focus:ring-pink-400',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-6 py-3 gap-2.5',
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};
