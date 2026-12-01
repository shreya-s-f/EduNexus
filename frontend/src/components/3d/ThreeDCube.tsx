import React from 'react';
import { GraduationCap, Sparkles, Trophy, Zap, Shield, Globe } from 'lucide-react';

interface ThreeDCubeProps {
  size?: number;
}

export const ThreeDCube: React.FC<ThreeDCubeProps> = ({ size = 180 }) => {
  const half = size / 2;

  return (
    <div
      className="perspective-1000 flex items-center justify-center p-8 select-none"
      style={{ perspective: '1200px' }}
    >
      <div
        className="relative animate-spin-cube preserve-3d transition-transform duration-700"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      >
        {/* Face 1: FRONT - Light Pink Glass */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-4 border border-pink-200/80 shadow-3d-pink backdrop-blur-md backface-hidden"
          style={{
            transform: `translateZ(${half}px)`,
            background: 'linear-gradient(135deg, rgba(244, 114, 182, 0.90), rgba(249, 168, 212, 0.88))',
          }}
        >
          <GraduationCap className="w-8 h-8 text-white mb-2" />
          <span className="text-white font-extrabold text-sm uppercase tracking-wider text-center">
            Excellence
          </span>
          <span className="text-pink-50 text-[10px] font-semibold mt-1">NAAC &apos;A&apos; Grade</span>
        </div>

        {/* Face 2: BACK - Pure Dark Black with Light Pink */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-4 border border-pink-400/50 shadow-3d-pink backdrop-blur-md backface-hidden"
          style={{
            transform: `rotateY(180deg) translateZ(${half}px)`,
            background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95), rgba(24, 24, 27, 0.92))',
          }}
        >
          <Trophy className="w-8 h-8 text-pink-300 mb-2" />
          <span className="text-white font-extrabold text-sm uppercase tracking-wider text-center">
            Placements
          </span>
          <span className="text-pink-300 text-[10px] font-semibold mt-1">150+ Recruiters</span>
        </div>

        {/* Face 3: RIGHT - Crisp White Glass */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-4 border border-pink-300/60 shadow-float backdrop-blur-md backface-hidden"
          style={{
            transform: `rotateY(90deg) translateZ(${half}px)`,
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.94), rgba(253, 242, 248, 0.92))',
          }}
        >
          <Zap className="w-8 h-8 text-pink-500 mb-2" />
          <span className="text-zinc-900 font-extrabold text-sm uppercase tracking-wider text-center">
            AI Campus
          </span>
          <span className="text-pink-600 text-[10px] font-semibold mt-1">Smart RAG Engine</span>
        </div>

        {/* Face 4: LEFT - Translucent Rose-Black */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-4 border border-pink-300/40 shadow-3d-pink backdrop-blur-md backface-hidden"
          style={{
            transform: `rotateY(-90deg) translateZ(${half}px)`,
            background: 'linear-gradient(135deg, rgba(24, 24, 27, 0.88), rgba(236, 72, 153, 0.55))',
          }}
        >
          <Globe className="w-8 h-8 text-pink-200 mb-2" />
          <span className="text-white font-extrabold text-sm uppercase tracking-wider text-center">
            93 Acres
          </span>
          <span className="text-pink-100 text-[10px] font-semibold mt-1">Vidyagiri, BGK</span>
        </div>

        {/* Face 5: TOP - Deep Jet Black with Light Pink Accent */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-4 border border-pink-400/50 backface-hidden"
          style={{
            transform: `rotateX(90deg) translateZ(${half}px)`,
            background: '#000000',
          }}
        >
          <Sparkles className="w-8 h-8 text-pink-400 mb-2" />
          <span className="text-pink-300 font-extrabold text-sm uppercase tracking-wider text-center">
            EduNexus
          </span>
          <span className="text-zinc-400 text-[10px] font-semibold mt-1">Autonomous</span>
        </div>

        {/* Face 6: BOTTOM - Soft Pink White */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-4 border border-pink-200 backface-hidden"
          style={{
            transform: `rotateX(-90deg) translateZ(${half}px)`,
            background: 'linear-gradient(135deg, rgba(252, 231, 243, 0.96), rgba(255, 255, 255, 0.96))',
          }}
        >
          <Shield className="w-8 h-8 text-pink-500 mb-2" />
          <span className="text-zinc-900 font-extrabold text-sm uppercase tracking-wider text-center">
            Estd. 1963
          </span>
          <span className="text-pink-600 text-[10px] font-semibold mt-1">B.V.V. Sangha</span>
        </div>
      </div>
    </div>
  );
};
