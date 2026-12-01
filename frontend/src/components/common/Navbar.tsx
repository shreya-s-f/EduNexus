import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  GraduationCap,
  Search,
  SunMedium,
  MoonStar,
  Menu,
  X,
  User as UserIcon,
  Sparkles,
  Siren,
  Radio,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Button } from './Button';
import { Badge } from './Badge';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Departments', href: '/departments' },
    { label: 'Placements', href: '/placements' },
    { label: 'Events', href: '/events' },
    { label: 'Clubs', href: '/clubs' },
    { label: 'Campus Map', href: '/campus-map' },
  ];

  const getDashboardPath = (role?: string) => {
    switch (role) {
      case 'ADMIN':
        return '/admin/dashboard';
      case 'FACULTY':
        return '/faculty/dashboard';
      case 'HOD':
        return '/hod/dashboard';
      case 'PLACEMENT_OFFICER':
        return '/placement/dashboard';
      case 'ALUMNI':
        return '/alumni/dashboard';
      default:
        return '/student/dashboard';
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-pink-200/50 dark:border-pink-400/20 transition-colors">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo with 3D depth and Light Pink, White & Dark Black accents */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-pink-400 via-pink-500 to-rose-400 flex items-center justify-center text-white shadow-3d-pink group-hover:scale-105 group-hover:rotate-3 transition-transform border border-white/40">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-zinc-900 dark:text-white flex items-center gap-1.5">
                EduNexus
                <span className="w-2 h-2 rounded-full bg-pink-400 shadow-glow-pink animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-pink-200" />
              </span>
              <p className="text-[10px] uppercase font-bold tracking-widest text-pink-500 dark:text-pink-300">
                Your Campus, Connected.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/60 dark:bg-black/70 backdrop-blur-xl p-1.5 rounded-2xl border border-pink-200/60 dark:border-zinc-800">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-pink-400/20 dark:bg-pink-400/20 text-pink-600 dark:text-pink-300 shadow-sm border border-pink-300/60 dark:border-pink-400/40'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-pink-50/70 dark:hover:bg-zinc-900/70'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Search */}
            <button
              onClick={onOpenSearch}
              aria-label="Global Campus Search"
              className="p-2.5 rounded-xl text-zinc-500 hover:text-pink-600 dark:text-zinc-400 dark:hover:text-pink-300 hover:bg-pink-50/70 dark:hover:bg-zinc-900/70 transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* AI Assistant shortcut - Light Pink & Black glass styling */}
            <Link
              to="/ai-assistant"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-50/80 dark:bg-black/70 backdrop-blur-md border border-pink-300/70 dark:border-pink-400/40 text-pink-600 dark:text-pink-300 text-xs font-bold transition-all hover:scale-105 shadow-2xs hover:shadow-glow-pink"
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-500 dark:text-pink-300 animate-pulse" />
              <span>Campus AI</span>
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
            </Link>

            {/* Emergency SOS Shortcut */}
            <Link
              to="/emergency"
              className="group relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-950/90 hover:bg-black border border-pink-400/40 text-pink-300 hover:text-white transition-all shadow-xs hover:shadow-glow-pink"
              title="24/7 Campus Emergency SOS & Medical Helpline"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-400"></span>
              </span>
              <Siren className="w-4 h-4 animate-bounce group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-black tracking-wider uppercase">SOS</span>
            </Link>

            {/* Dual-State Theme Toggle Switch */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Light and Dark Mode"
              className="relative p-1 rounded-full bg-white/70 dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 flex items-center gap-1 transition-all hover:border-pink-400 shadow-2xs"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <div
                className={`p-1 rounded-full transition-all duration-300 ${
                  theme === 'light'
                    ? 'bg-pink-400 text-white shadow-sm rotate-0 scale-105'
                    : 'text-zinc-400 dark:text-zinc-500 hover:text-pink-300'
                }`}
              >
                <SunMedium className="w-3.5 h-3.5" />
              </div>
              <div
                className={`p-1 rounded-full transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-pink-400 text-black shadow-sm rotate-0 scale-105'
                    : 'text-zinc-400 dark:text-zinc-500 hover:text-pink-500'
                }`}
              >
                <MoonStar className="w-3.5 h-3.5" />
              </div>
            </button>

            {/* Auth / Profile CTA */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link to={getDashboardPath(user.role)}>
                  <Button size="sm" className="gap-2">
                    <UserIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">{user.name.split(' ')[0]}</span>
                    <Badge variant="neutral" size="sm" className="ml-1 bg-white/20 text-white border-transparent">
                      {user.role}
                    </Badge>
                  </Button>
                </Link>
                <button
                  onClick={logout}
                  className="text-xs font-semibold text-slate-500 hover:text-red-600 dark:hover:text-red-400 p-2 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/register" className="hidden sm:block">
                  <Button size="sm">Register</Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden p-4 border-t border-slate-200 dark:border-zinc-800 bg-white/95 dark:bg-black/95 backdrop-blur-xl space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-zinc-900"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/ai-assistant"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-zinc-900"
          >
            <Sparkles className="w-4 h-4" />
            <span>EduNexus AI Assistant</span>
          </Link>
          <Link
            to="/emergency"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
          >
            <Siren className="w-4 h-4 animate-bounce" />
            <span>Campus Emergency SOS 24/7</span>
          </Link>
        </div>
      )}
    </header>
  );
};
