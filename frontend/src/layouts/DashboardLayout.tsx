import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  LayoutDashboard,
  Calendar,
  Clock,
  BookOpen,
  Award,
  Briefcase,
  FileText,
  AlertCircle,
  Sparkles,
  LogOut,
  SunMedium,
  MoonStar,
  Menu,
  X,
  User as UserIcon,
  Compass,
  Bus,
  BedDouble,
  Siren,
  Users,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Badge } from '../components/common/Badge';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Navigation items based on role
  const getNavItems = () => {
    const role = user?.role || 'STUDENT';

    if (role === 'ADMIN') {
      return [
        { label: 'Admin Center', href: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'Department Control', href: '/departments', icon: BookOpen },
        { label: 'Grievance Desk', href: '/complaints', icon: AlertCircle },
        { label: 'Campus Map', href: '/campus-map', icon: Compass },
        { label: 'Notice Board', href: '/notices', icon: FileText },
        { label: 'Campus Transport', href: '/transport', icon: Bus },
        { label: 'Hostel Rooms', href: '/hostel', icon: BedDouble },
        { label: 'AI Campus Desk', href: '/ai-assistant', icon: Sparkles },
      ];
    }

    if (role === 'FACULTY' || role === 'HOD') {
      return [
        { label: 'Faculty Dashboard', href: '/faculty/dashboard', icon: LayoutDashboard },
        { label: 'Mark Attendance', href: '/student/attendance', icon: Award },
        { label: 'Assignments', href: '/assignments', icon: FileText },
        { label: 'Class Timetable', href: '/timetable', icon: Clock },
        { label: 'Notices', href: '/notices', icon: FileText },
        { label: 'Campus AI', href: '/ai-assistant', icon: Sparkles },
      ];
    }

    if (role === 'PLACEMENT_OFFICER') {
      return [
        { label: 'Placement Hub', href: '/placement/dashboard', icon: LayoutDashboard },
        { label: 'Placement Drives', href: '/placements', icon: Briefcase },
        { label: 'Student Applications', href: '/placements', icon: FileText },
        { label: 'Alumni Network', href: '/alumni/dashboard', icon: GraduationCap },
        { label: 'Campus AI', href: '/ai-assistant', icon: Sparkles },
      ];
    }

    if (role === 'ALUMNI') {
      return [
        { label: 'Alumni Hub', href: '/alumni/dashboard', icon: LayoutDashboard },
        { label: 'Mentorship Desk', href: '/alumni/dashboard', icon: Users },
        { label: 'Job Referrals Board', href: '/alumni/dashboard', icon: Briefcase },
        { label: 'Campus Events', href: '/events', icon: Calendar },
        { label: 'Campus Gallery', href: '/gallery', icon: Compass },
        { label: 'Central Library', href: '/library', icon: BookOpen },
        { label: 'Campus AI Assistant', href: '/ai-assistant', icon: Sparkles },
      ];
    }

    // Default: STUDENT
    return [
      { label: 'Student Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
      { label: 'My Profile & Skills', href: '/student/profile', icon: UserIcon },
      { label: 'Attendance & Predictor', href: '/student/attendance', icon: Award },
      { label: 'Weekly Timetable', href: '/timetable', icon: Clock },
      { label: 'Exams & SGPA Results', href: '/exams', icon: Calendar },
      { label: 'Assignments', href: '/assignments', icon: FileText },
      { label: 'Placement Portal', href: '/placements', icon: Briefcase },
      { label: 'Central Library', href: '/library', icon: BookOpen },
      { label: 'Submit Grievance', href: '/complaints', icon: AlertCircle },
      { label: 'Campus AI Assistant', href: '/ai-assistant', icon: Sparkles },
    ];
  };

  const navItems = getNavItems();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-transparent text-zinc-900 dark:text-white flex transition-colors">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Transparent White Glass in Light, Pure Black Glass in Dark */}
      <aside
        className={`fixed lg:static top-0 left-0 z-50 h-screen lg:h-auto lg:min-h-screen w-64 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-r border-pink-200/60 dark:border-pink-400/20 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 space-y-6">
          {/* Logo with 3D shadow and Light Pink, White, Dark Black accents */}
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-400 via-pink-500 to-rose-400 flex items-center justify-center text-white shadow-3d-pink group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-base text-zinc-900 dark:text-white flex items-center gap-1">
                  EduNexus
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-200" />
                </span>
                <span className="block text-[9px] uppercase font-bold tracking-wider text-pink-500 dark:text-pink-300">
                  Campus Platform
                </span>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Badge */}
          <div className="p-3.5 rounded-2xl bg-pink-50/70 dark:bg-zinc-950/80 border border-pink-200/70 dark:border-pink-400/20 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-400 to-pink-500 text-white shadow-sm flex items-center justify-center font-bold text-sm">
                {user?.name ? user.name.charAt(0) : 'U'}
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                  {user?.name || 'Student Member'}
                </h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Badge variant="primary" size="sm">
                    {user?.role || 'STUDENT'}
                  </Badge>
                  {user?.usn && <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono">{user.usn}</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-zinc-400 dark:text-zinc-500 px-3 tracking-wider">
              Navigation
            </span>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-pink-100/80 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300 font-bold shadow-2xs border-l-4 border-pink-500 dark:border-pink-400'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-pink-50/60 dark:hover:bg-zinc-900/70 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-pink-200/50 dark:border-zinc-800 space-y-2">
          <Link
            to="/emergency"
            className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-950 hover:bg-black border border-pink-400/40 text-pink-300 hover:text-white transition-all text-xs font-bold shadow-2xs"
          >
            <div className="flex items-center gap-2">
              <Siren className="w-4 h-4 animate-bounce" />
              <span>Emergency SOS</span>
            </div>
            <span className="text-[10px] bg-pink-400 text-black px-1.5 py-0.5 rounded font-black">24/7</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-pink-600 dark:text-pink-300 hover:bg-pink-50 dark:hover:bg-pink-950/30 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 bg-white/75 dark:bg-black/75 backdrop-blur-xl border-b border-pink-200/50 dark:border-pink-400/20 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-pink-50 dark:hover:bg-zinc-900"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="hidden sm:inline-block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Department of {user?.department || 'Information Science & Engineering'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/ai-assistant"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-50/80 dark:bg-zinc-950 border border-pink-300/70 dark:border-pink-400/40 text-pink-600 dark:text-pink-300 text-xs font-bold hover:shadow-glow-pink transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-500 dark:text-pink-300" />
              <span>Ask AI</span>
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
            </Link>

            {/* Dual State Theme Switcher */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="relative p-1 rounded-full bg-white/80 dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 flex items-center gap-1 transition-all hover:border-pink-400 shadow-2xs"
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

            <div className="h-6 w-px bg-pink-200/60 dark:bg-zinc-800" />

            <Link to="/" className="text-xs font-semibold text-pink-600 dark:text-pink-300 hover:underline">
              Public Portal →
            </Link>
          </div>
        </header>

        {/* Injected Content */}
        <main className="flex-1 p-4 sm:p-6 w-full min-w-0 flex flex-col justify-between gap-8">
          <div className="w-full min-w-0">{children}</div>

          {/* Bottom Page Action Bar (visible at bottom when scrolling) */}
          <div className="pt-4 border-t border-pink-200/50 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Basaveshwar Engineering College (Autonomous), Bagalkote • EduNexus Portal
            </span>
            <div className="flex items-center gap-2.5">
              <Link
                to="/emergency"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-950 hover:bg-black border border-pink-400/40 text-pink-300 hover:text-white transition-all text-xs font-bold shadow-2xs"
              >
                <Siren className="w-4 h-4 animate-bounce" />
                <span>Emergency SOS</span>
                <span className="text-[10px] bg-pink-400 text-black px-1.5 py-0.5 rounded font-black">24/7</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-pink-600 dark:text-pink-300 bg-white/80 dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 hover:bg-pink-50 dark:hover:bg-pink-950/30 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out Session</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
