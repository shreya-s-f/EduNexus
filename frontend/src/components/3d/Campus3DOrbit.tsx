import React from 'react';
import { GraduationCap, Sparkles, Cpu, BookOpen } from 'lucide-react';

interface Campus3DOrbitProps {
  variant?: 'campus' | 'ai' | 'compact';
  className?: string;
}

export const Campus3DOrbit: React.FC<Campus3DOrbitProps> = ({
  variant = 'campus',
  className = '',
}) => {
  const isCompact = variant === 'compact';
  const sizeClass = isCompact ? 'w-16 h-16' : 'w-28 h-28 sm:w-32 sm:h-32';
  const cubeSize = isCompact ? 34 : 56;
  const half = cubeSize / 2;

  return (
    <div
      className={`relative flex items-center justify-center select-none ${sizeClass} ${className}`}
      style={{ perspective: '900px' }}
    >
      {/* Ambient Light Pink Glow */}
      <div className="absolute inset-0 rounded-full bg-pink-400/25 dark:bg-pink-500/20 blur-2xl animate-pulse-glow" />

      {/* 3D Tilted Orbital Ring */}
      <div
        className="absolute inset-0 rounded-full border-2 border-dashed border-pink-400/50 dark:border-pink-300/40 animate-orbit-3d"
        style={{ transformStyle: 'preserve-3d' }}
      />

      {/* 3D Rotating Campus Cube */}
      <div
        className="relative animate-spin-cube"
        style={{
          width: `${cubeSize}px`,
          height: `${cubeSize}px`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-pink-300/90 to-pink-500/90 dark:from-pink-400/80 dark:to-black/90 border border-white/60 dark:border-pink-300/40 backdrop-blur-md flex items-center justify-center shadow-3d-pink"
          style={{ transform: `translateZ(${half}px)` }}
        >
          {variant === 'ai' ? (
            <Sparkles className={`${isCompact ? 'w-4 h-4' : 'w-6 h-6'} text-white`} />
          ) : (
            <GraduationCap className={`${isCompact ? 'w-4 h-4' : 'w-6 h-6'} text-white`} />
          )}
        </div>
        {/* Back */}
        <div
          className="absolute inset-0 rounded-xl bg-black/85 dark:bg-pink-400/30 border border-pink-300/50 backdrop-blur-md flex items-center justify-center"
          style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
        >
          <Cpu className={`${isCompact ? 'w-4 h-4' : 'w-6 h-6'} text-pink-300`} />
        </div>
        {/* Right */}
        <div
          className="absolute inset-0 rounded-xl bg-white/85 dark:bg-zinc-950/90 border border-pink-300/50 backdrop-blur-md flex items-center justify-center"
          style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
        >
          <BookOpen className={`${isCompact ? 'w-4 h-4' : 'w-6 h-6'} text-pink-500 dark:text-pink-300`} />
        </div>
        {/* Left */}
        <div
          className="absolute inset-0 rounded-xl bg-pink-200/85 dark:bg-zinc-900/90 border border-white/50 dark:border-pink-400/40 backdrop-blur-md"
          style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
        />
        {/* Top */}
        <div
          className="absolute inset-0 rounded-xl bg-pink-100/90 dark:bg-pink-500/20 border border-pink-300/50 backdrop-blur-md"
          style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
        />
        {/* Bottom */}
        <div
          className="absolute inset-0 rounded-xl bg-black/80 dark:bg-black/95 border border-pink-400/30 backdrop-blur-md"
          style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
        />
      </div>
    </div>
  );
};
