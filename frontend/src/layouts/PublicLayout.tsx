import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { GlobalSearchModal } from '../components/search/GlobalSearchModal';
import { Sparkles } from 'lucide-react';

export const PublicLayout: React.FC = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-zinc-900 dark:text-white transition-colors relative">
      <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

      <main className="flex-1 w-full overflow-x-hidden">
        <Outlet />
      </main>

      <Footer />

      {/* Global Search Modal */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Floating 3D Campus AI Assistant Widget */}
      <div className="fixed bottom-6 right-6 z-40">
        <Link
          to="/ai-assistant"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-pink-400 via-pink-500 to-black hover:from-pink-500 hover:to-zinc-900 text-white font-bold text-xs shadow-3d-pink hover:shadow-glow-pink transition-all transform hover:scale-105 active:scale-95 border border-pink-200/40 backdrop-blur-md"
        >
          <div className="w-6 h-6 rounded-full bg-white/25 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
          </div>
          <span>Ask EduNexus AI</span>
          <span className="w-2 h-2 rounded-full bg-pink-200 animate-ping" />
        </Link>
      </div>
    </div>
  );
};
