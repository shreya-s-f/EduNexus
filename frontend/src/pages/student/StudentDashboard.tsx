import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  TrendingUp,
  FileText,
  Clock,
  Sparkles,
  AlertTriangle,
  BookOpen,
  Trophy,
  Download,
  CheckCircle2,
  Calendar,
  ChevronRight,
  Printer,
  Mail,
  ShieldCheck,
  Building,
  GraduationCap,
  ExternalLink,
  Bell,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Card3D } from '../../components/3d/Card3D';
import { Campus3DOrbit } from '../../components/3d/Campus3DOrbit';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';
import api from '../../services/api';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from 'recharts';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [timetableNotifications, setTimetableNotifications] = useState<any[]>([]);
  const [latestNotices, setLatestNotices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [showGradeCardModal, setShowGradeCardModal] = useState(false);
  const [showBonafideModal, setShowBonafideModal] = useState(false);

  const handlePrintGradeCard = () => {
    addToast('success', 'Grade Card Downloaded', 'Official Autonomous Sem-V Grade Card PDF generated (BEC-AUT-2026-IS045).');
    window.print();
  };

  const handleSendBonafideEmail = () => {
    addToast('success', 'Bonafide Certificate Dispatched', 'Digitally signed bonafide certificate sent to student@edunexus.demo.');
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [dashRes, ttNotifRes, noticesRes] = await Promise.all([
          api.get('/students/dashboard'),
          api.get('/timetable/notifications').catch(() => null),
          api.get('/notices').catch(() => null),
        ]);
        setDashboardData(dashRes.data.data);
        if (ttNotifRes?.data?.data) setTimetableNotifications(ttNotifRes.data.data);
        if (noticesRes?.data?.data) setLatestNotices(noticesRes.data.data.slice(0, 3));
      } catch (err) {
        console.error('Failed to load student dashboard', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const performanceHistory = [
    { semester: 'Sem 1', sgpa: 8.4 },
    { semester: 'Sem 2', sgpa: 8.55 },
    { semester: 'Sem 3', sgpa: 8.7 },
    { semester: 'Sem 4', sgpa: 8.65 },
    { semester: 'Sem 5', sgpa: 8.85 },
    { semester: 'Sem 6 (Proj.)', sgpa: 9.15 },
  ];

  const attendanceBreakdown = [
    { code: '21IS61', subject: 'Software Arch.', percentage: 87.5, attended: 42, total: 48 },
    { code: '21IS62', subject: 'Cloud Native', percentage: 91.7, attended: 44, total: 48 },
    { code: '21IS63', subject: 'AI & Deep Learning', percentage: 86.7, attended: 39, total: 45 },
    { code: '21IS64', subject: 'Crypto & Security', percentage: 68.4, attended: 26, total: 38 }, // Warning
    { code: '21IS65', subject: 'Big Data', percentage: 83.3, attended: 40, total: 48 },
    { code: '21ISL66', subject: 'Cloud Lab', percentage: 91.7, attended: 22, total: 24 },
  ];

  const stats = dashboardData?.stats || {
    attendance: '87.5%',
    attendanceNumeric: 87.5,
    cgpa: '8.72',
    assignments: '5/6',
    certificates: '12',
    projects: '5',
    hackathons: '3',
    credits: 138,
  };

  const student = dashboardData?.student || {
    name: user?.name || 'Rahul Sharma',
    usn: user?.usn || '1EN21IS045',
    department: 'Information Science & Engineering',
    semester: 6,
    section: 'A',
  };

  const todayClasses = [
    {
      time: '09:00 - 10:00 AM',
      code: '21IS61',
      subject: 'Software Architecture & Design Patterns',
      room: 'LH-204',
      faculty: 'Dr. S. M. Patil',
      type: 'Lecture',
      status: 'Completed',
    },
    {
      time: '10:00 - 11:00 AM',
      code: '21IS62',
      subject: 'Full Stack & Cloud Native Web Systems',
      room: 'LH-204',
      faculty: 'Prof. Ananya Rao',
      type: 'Lecture',
      status: 'Live Now',
    },
    {
      time: '11:15 - 01:15 PM',
      code: '21ISL66',
      subject: 'Cloud & DevOps Laboratory',
      room: 'Lab 4 (ISE)',
      faculty: 'Prof. Ananya Rao & Dr. S. M. Patil',
      type: 'Practical Lab',
      status: 'Upcoming',
    },
    {
      time: '02:00 - 03:00 PM',
      code: '21IS63',
      subject: 'AI & Deep Learning Applications',
      room: 'LH-204',
      faculty: 'Dr. B. N. Radhika',
      type: 'Lecture',
      status: 'Upcoming',
    },
    {
      time: '03:00 - 04:00 PM',
      code: '21IS64',
      subject: 'Cryptography & Network Security',
      room: 'LH-204',
      faculty: 'Dr. R. Ramanathan',
      type: 'Lecture',
      status: 'Upcoming',
    },
  ];

  return (
    <div className="w-full space-y-6 lg:space-y-7">
      {/* 3D Welcome Banner with Light Pink, White & Dark Black Glass Gradient */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative overflow-hidden border border-pink-200/40 backdrop-blur-xl">
        <div className="flex items-center gap-5 z-10 max-w-3xl">
          <Campus3DOrbit variant="campus" className="hidden sm:flex shrink-0" />
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" className="bg-white/25 text-white border-white/30">
                Semester {student.semester} • Section {student.section}
              </Badge>
              <span className="text-xs text-white/95 font-mono bg-black/40 px-2.5 py-0.5 rounded-md border border-white/15">
                USN: {student.usn}
              </span>
              <span className="text-xs text-pink-100 font-semibold bg-black/35 px-2.5 py-0.5 rounded-md border border-pink-300/30">
                Autonomous VTU Accredited
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome Back, {student.name}!
            </h1>
            <p className="text-xs sm:text-sm text-pink-50/95 text-justify-clean leading-relaxed">
              Department of {student.department}, Basaveshwar Engineering College (Autonomous), Bagalkote.
              Your Continuous Internal Evaluation (CIE-II) is scheduled to commence on March 16, 2026.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 z-10 shrink-0">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowGradeCardModal(true)}
            className="border-white/50 bg-white/15 text-white hover:bg-white/25 font-bold text-xs backdrop-blur-md"
          >
            <Award className="w-3.5 h-3.5 mr-1" />
            Official Grade Card
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowBonafideModal(true)}
            className="border-white/50 bg-white/15 text-white hover:bg-white/25 font-bold text-xs backdrop-blur-md"
          >
            <FileText className="w-3.5 h-3.5 mr-1" />
            Bonafide Certificate
          </Button>
          <Link to="/ai-assistant">
            <Button
              size="sm"
              variant="pink"
              className="shadow-md font-bold text-xs"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1 animate-pulse" />
              Campus AI
            </Button>
          </Link>
        </div>
      </div>

      {/* Live Timetable Change Notifications & Latest Campus Notices */}
      {(timetableNotifications.length > 0 || latestNotices.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {timetableNotifications.length > 0 && (
            <div className="p-4 rounded-2xl glass-pink border border-pink-300/80 dark:border-pink-400/35 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-pink-700 dark:text-pink-300 flex items-center gap-1.5">
                  <Bell className="w-4 h-4 animate-bounce" />
                  Timetable Change Alert from Faculty
                </span>
                <Link to="/timetable" className="text-[11px] font-bold text-pink-600 dark:text-pink-300 hover:underline">
                  View Timetable →
                </Link>
              </div>
              {timetableNotifications.slice(0, 2).map((n: any) => (
                <p key={n._id} className="text-xs text-zinc-800 dark:text-zinc-200 bg-white/60 dark:bg-black/50 p-2.5 rounded-xl border border-pink-200/50 dark:border-zinc-800">
                  <strong>{n.title}:</strong> {n.message}
                </p>
              ))}
            </div>
          )}

          {latestNotices.length > 0 && (
            <div className="p-4 rounded-2xl glass-panel border border-pink-200/70 dark:border-zinc-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-pink-500" />
                  Latest Faculty & Campus Notices
                </span>
                <Link to="/notices" className="text-[11px] font-bold text-pink-600 dark:text-pink-300 hover:underline">
                  All Notices →
                </Link>
              </div>
              <div className="space-y-1.5">
                {latestNotices.slice(0, 2).map((notice: any) => (
                  <div key={notice._id} className="text-xs text-zinc-700 dark:text-zinc-300 flex items-center justify-between gap-2 bg-pink-50/50 dark:bg-zinc-950 p-2 rounded-xl border border-pink-100 dark:border-zinc-800">
                    <span className="truncate font-semibold">{notice.title}</span>
                    <Badge variant="primary" size="sm">{notice.category}</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Attendance Shortage Smart Warning if applicable */}
      <div className="p-4 rounded-2xl glass-pink text-zinc-900 dark:text-pink-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm shadow-sm">
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="w-5 h-5 text-pink-500 dark:text-pink-300 shrink-0 animate-bounce" />
          <span className="text-justify-clean">
            <strong>Smart Attendance Warning:</strong> Your Cryptography & Network Security (21IS64) attendance is currently <strong>68.4%</strong> (26/38 classes held), below the mandatory autonomous 75% threshold. You need <strong>6 consecutive classes</strong> to regain examination eligibility.
          </span>
        </div>
        <Link to="/student/attendance" className="font-bold text-pink-600 dark:text-pink-300 hover:underline shrink-0">
          Open Attendance Predictor →
        </Link>
      </div>

      {/* 6 Key Stat Cards with Balanced Screen Ratio */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Attendance - Emerald Green */}
        <Card3D glowColor="green" intensity={12}>
          <div className="p-4 sm:p-5 text-center bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 h-full flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto mb-2 font-bold shadow-2xs">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {stats.attendance}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-semibold mt-0.5">Overall Attendance</p>
            </div>
            <span className="inline-block mt-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 rounded-full px-2 py-0.5">
              Eligible for SEE
            </span>
          </div>
        </Card3D>

        {/* CGPA - Crimson Red */}
        <Card3D glowColor="red" intensity={12}>
          <div className="p-4 sm:p-5 text-center bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 h-full flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-pink-50/80 dark:bg-pink-950/40 text-pink-600 dark:text-pink-300 border border-pink-200 dark:border-pink-400/30 flex items-center justify-center mx-auto mb-2 font-bold shadow-2xs">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {stats.cgpa}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-semibold mt-0.5">Cumulative CGPA</p>
            </div>
            <span className="inline-block mt-2 text-[10px] font-bold text-pink-600 dark:text-pink-300 bg-red-50 dark:bg-red-950/40 rounded-full px-2 py-0.5">
              Distinction Rank
            </span>
          </div>
        </Card3D>

        {/* Assignments - Light Blue */}
        <Card3D glowColor="blue" intensity={12}>
          <div className="p-4 sm:p-5 text-center bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 h-full flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-pink-50/70 dark:bg-pink-950/30 text-pink-500 dark:text-pink-300 border border-pink-200 dark:border-pink-400/30 flex items-center justify-center mx-auto mb-2 font-bold shadow-2xs">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {stats.assignments}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-semibold mt-0.5">Course Assignments</p>
            </div>
            <Link to="/assignments" className="inline-block mt-2 text-[10px] font-bold text-pink-500 dark:text-pink-300 bg-sky-50 dark:bg-sky-950/40 rounded-full px-2 py-0.5 hover:underline">
              1 Pending Review →
            </Link>
          </div>
        </Card3D>

        {/* Autonomous Credits - Light Green */}
        <Card3D glowColor="green" intensity={12}>
          <div className="p-4 sm:p-5 text-center bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 h-full flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto mb-2 font-bold shadow-2xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {stats.credits} <span className="text-xs font-medium text-slate-400">/ 160</span>
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-semibold mt-0.5">Degree Credits</p>
            </div>
            <span className="inline-block mt-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 rounded-full px-2 py-0.5">
              86.2% Completed
            </span>
          </div>
        </Card3D>

        {/* Projects Built - Light Blue */}
        <Card3D glowColor="blue" intensity={12}>
          <div className="p-4 sm:p-5 text-center bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 h-full flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-pink-50/70 dark:bg-pink-950/30 text-pink-500 dark:text-pink-300 border border-pink-200 dark:border-pink-400/30 flex items-center justify-center mx-auto mb-2 font-bold shadow-2xs">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {stats.projects}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-semibold mt-0.5">Live Projects</p>
            </div>
            <Link to="/student/profile" className="inline-block mt-2 text-[10px] font-bold text-pink-500 dark:text-pink-300 bg-sky-50 dark:bg-sky-950/40 rounded-full px-2 py-0.5 hover:underline">
              View Portfolio →
            </Link>
          </div>
        </Card3D>

        {/* Hackathons - Crimson Red */}
        <Card3D glowColor="red" intensity={12}>
          <div className="p-4 sm:p-5 text-center bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 h-full flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-pink-50/80 dark:bg-pink-950/40 text-pink-600 dark:text-pink-300 border border-pink-200 dark:border-pink-400/30 flex items-center justify-center mx-auto mb-2 font-bold shadow-2xs">
              <Sparkles className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {stats.hackathons}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-semibold mt-0.5">Hackathons Won</p>
            </div>
            <span className="inline-block mt-2 text-[10px] font-bold text-pink-600 dark:text-pink-300 bg-red-50 dark:bg-red-950/40 rounded-full px-2 py-0.5">
              SIH Winner 🏆
            </span>
          </div>
        </Card3D>
      </div>

      {/* Main Dual-Column Proportional Layout: 8 cols (Analytics) : 4 cols (Schedule & Operations) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left Column (8 cols): Visual Charts & Course Progress */}
        <div className="lg:col-span-8 space-y-6 lg:space-y-8">
          {/* Dual Charts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Academic Performance Chart */}
            <Card3D glowColor="red" intensity={8}>
              <div className="p-5 sm:p-6 space-y-4 bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 h-full flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                      Academic Trajectory (SGPA)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">Semester-wise autonomous performance</p>
                  </div>
                  <Badge variant="success">8.72 CGPA Avg</Badge>
                </div>

                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceHistory}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="semester" stroke="#71717a" fontSize={11} />
                      <YAxis domain={[7.5, 10.0]} stroke="#71717a" fontSize={11} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#000000',
                          borderColor: '#f472b6',
                          color: '#fff',
                          borderRadius: '0.75rem',
                          boxShadow: '0 0 20px rgba(244, 114, 182, 0.35)',
                          fontSize: '12px',
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="sgpa"
                        stroke="#f472b6"
                        strokeWidth={3}
                        dot={{ fill: '#ffffff', stroke: '#f472b6', strokeWidth: 2, r: 5 }}
                        activeDot={{ r: 8, fill: '#ec4899' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-zinc-900">
                  <span>Semester 5 Result: <strong>8.85 SGPA</strong></span>
                  <Link to="/exams" className="text-pink-600 dark:text-pink-300 hover:underline font-bold">
                    View Complete Marks Sheet →
                  </Link>
                </div>
              </div>
            </Card3D>

            {/* Attendance by Subject Bar Chart */}
            <Card3D glowColor="blue" intensity={8}>
              <div className="p-5 sm:p-6 space-y-4 bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 h-full flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                      6th Sem Course Attendance
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">Threshold: 75% for exam hall ticket</p>
                  </div>
                  <Link to="/student/attendance" className="text-xs text-pink-600 dark:text-pink-300 hover:underline font-bold">
                    Predictor →
                  </Link>
                </div>

                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={attendanceBreakdown}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="code" stroke="#71717a" fontSize={10} />
                      <YAxis domain={[0, 100]} stroke="#71717a" fontSize={11} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#000000',
                          borderColor: '#f9a8d4',
                          color: '#fff',
                          borderRadius: '0.75rem',
                          boxShadow: '0 0 20px rgba(244, 114, 182, 0.3)',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="percentage" radius={[6, 6, 0, 0]}>
                        {attendanceBreakdown.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.percentage < 75 ? '#18181b' : '#f472b6'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-zinc-900">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-500 inline-block"></span>
                    21IS64 requires 6 classes
                  </span>
                  <Link to="/student/attendance" className="text-pink-600 dark:text-pink-300 hover:underline font-bold">
                    Apply Medical Leave →
                  </Link>
                </div>
              </div>
            </Card3D>
          </div>

          {/* Active 6th-Sem ISE Courses & Guides */}
          <div className="p-6 bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-red-500" />
                  <span>Enrolled 6th Semester Autonomous Courses</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  Basaveshwar Engineering College • Information Science & Engineering
                </p>
              </div>
              <Link to="/assignments">
                <Button size="sm" variant="outline" className="text-xs font-bold">
                  View Coursework
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {[
                { code: '21IS61', name: 'Software Architecture & Design Patterns', credits: 4, faculty: 'Dr. S. M. Patil', type: 'Core Theory' },
                { code: '21IS62', name: 'Full Stack & Cloud Native Web Systems', credits: 4, faculty: 'Prof. Ananya Rao', type: 'Core Theory' },
                { code: '21IS63', name: 'AI & Deep Learning Applications', credits: 4, faculty: 'Dr. B. N. Radhika', type: 'Professional Elective' },
                { code: '21IS64', name: 'Cryptography & Network Security', credits: 3, faculty: 'Dr. R. Ramanathan', type: 'Core Theory' },
                { code: '21IS65', name: 'Big Data & Distributed Analytics', credits: 3, faculty: 'Dr. K. S. Venkatesh', type: 'Professional Elective' },
                { code: '21ISL66', name: 'Cloud & DevOps Laboratory', credits: 1.5, faculty: 'Prof. Ananya Rao', type: 'Practical Lab' },
              ].map((c) => (
                <div
                  key={c.code}
                  className="p-3.5 rounded-xl border border-slate-100 dark:border-zinc-800/80 bg-slate-50 dark:bg-zinc-950 flex items-center justify-between hover:border-red-500/40 transition-colors"
                >
                  <div className="space-y-0.5 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-bold text-pink-600 dark:text-pink-300 bg-pink-50/80 dark:bg-pink-950/40 px-1.5 py-0.5 rounded">
                        {c.code}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">{c.credits} Credits</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-100 line-clamp-1">{c.name}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-zinc-400">{c.faculty}</p>
                  </div>
                  <Link to="/assignments" className="shrink-0">
                    <Button size="sm" variant="outline" className="text-[10px] px-2 py-1 h-auto">
                      Assignments →
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Today's Schedule & Quick Operation Hub */}
        <div className="lg:col-span-4 space-y-6">
          {/* Today's Real-time Class Timetable */}
          <Card3D glowColor="blue" intensity={8}>
            <div className="p-5 sm:p-6 space-y-4 bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 h-full">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-sky-500" />
                    <span>Today's Class Schedule</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">Monday • Lecture Hall Complex</p>
                </div>
                <Link to="/timetable" className="text-xs text-pink-600 dark:text-pink-300 hover:underline font-bold">
                  Full Week →
                </Link>
              </div>

              <div className="space-y-2.5">
                {todayClasses.map((slot, i) => {
                  const isLive = slot.status === 'Live Now';
                  const isDone = slot.status === 'Completed';

                  return (
                    <div
                      key={i}
                      className={`p-3 rounded-xl border text-xs transition-colors ${
                        isLive
                          ? 'border-sky-500/80 bg-sky-50/70 dark:bg-sky-950/30'
                          : isDone
                          ? 'border-slate-100 dark:border-zinc-900 bg-slate-50/60 dark:bg-zinc-950/60 opacity-70'
                          : 'border-slate-200/80 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-slate-500 dark:text-zinc-400 text-[11px]">{slot.time}</span>
                        {isLive ? (
                          <span className="flex items-center gap-1 font-bold text-[10px] text-pink-500 dark:text-pink-300 bg-sky-100 dark:bg-sky-900/50 px-2 py-0.5 rounded-full animate-pulse">
                            ● In Progress
                          </span>
                        ) : isDone ? (
                          <span className="text-[10px] text-slate-400 font-medium">✓ Attended</span>
                        ) : (
                          <span className="text-[10px] font-mono text-slate-400">{slot.room}</span>
                        )}
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs leading-tight">
                        {slot.subject} ({slot.code})
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                        {slot.faculty} • {slot.room}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card3D>

          {/* Quick Operations Desk */}
          <div className="p-5 sm:p-6 space-y-3.5 bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Quick Student Desk</h3>
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowGradeCardModal(true)}
                className="w-full justify-start text-xs hover:border-emerald-500 text-slate-700 dark:text-zinc-200 font-medium"
              >
                📥 View & Print Official Grade Card
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowBonafideModal(true)}
                className="w-full justify-start text-xs hover:border-sky-500 text-slate-700 dark:text-zinc-200 font-medium"
              >
                📜 Generate Student Bonafide Certificate
              </Button>
              <Link to="/assignments" className="block">
                <Button variant="outline" size="sm" className="w-full justify-start text-xs hover:border-red-500 text-slate-700 dark:text-zinc-200 font-medium">
                  📝 Submit Coursework & Lab Reports
                </Button>
              </Link>
              <Link to="/student/attendance" className="block">
                <Button variant="outline" size="sm" className="w-full justify-start text-xs hover:border-emerald-500 text-slate-700 dark:text-zinc-200 font-medium">
                  📊 Attendance What-If Predictor
                </Button>
              </Link>
              <Link to="/timetable" className="block">
                <Button variant="outline" size="sm" className="w-full justify-start text-xs hover:border-sky-500 text-slate-700 dark:text-zinc-200 font-medium">
                  🗓️ Download Official Autonomous Timetable
                </Button>
              </Link>
              <Link to="/exams" className="block">
                <Button variant="outline" size="sm" className="w-full justify-start text-xs hover:border-red-500 text-slate-700 dark:text-zinc-200 font-medium">
                  📑 Hall Tickets & Re-evaluation Desk
                </Button>
              </Link>
              <Link to="/placements" className="block">
                <Button variant="outline" size="sm" className="w-full justify-start text-xs hover:border-sky-500 text-slate-700 dark:text-zinc-200 font-medium">
                  💼 On-Campus Placement Drives (5 Open)
                </Button>
              </Link>
              <Link to="/complaints" className="block">
                <Button variant="outline" size="sm" className="w-full justify-start text-xs hover:border-red-500 text-slate-700 dark:text-zinc-200 font-medium">
                  ⚠️ Lodge Hostel or Wi-Fi Grievance
                </Button>
              </Link>
              <Link to="/ai-assistant" className="block">
                <Button size="sm" variant="lightblue" className="w-full justify-start text-xs font-bold">
                  ✨ Consult EduNexus Campus AI
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Official Autonomous Grade Card Modal */}
      {showGradeCardModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="w-full max-w-3xl bg-white dark:bg-black rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            {/* College Header */}
            <div className="text-center pb-4 border-b border-slate-200 dark:border-zinc-800 space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-zinc-400">
                B.V.V. Sangha's
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                BASAVESHWAR ENGINEERING COLLEGE (AUTONOMOUS)
              </h2>
              <p className="text-xs text-slate-600 dark:text-zinc-300 font-medium">
                BAGALKOTE - 587102, KARNATAKA, INDIA
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                An Autonomous Institution Permanently Affiliated to VTU Belagavi | Approved by AICTE | NAAC 'A' Accredited
              </p>
              <div className="pt-2">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-black bg-red-600 text-white shadow-sm">
                  AUTONOMOUS GRADE REPORT • SEMESTER V (SEE DEC 2025)
                </span>
              </div>
            </div>

            {/* Student Metadata Table */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 dark:bg-zinc-950 p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block">STUDENT NAME</span>
                <span className="font-black text-slate-900 dark:text-white text-sm">{student.name}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block">UNIVERSITY SEAT NO (USN)</span>
                <span className="font-mono font-black text-pink-600 dark:text-pink-300 text-sm">{student.usn}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block">PROGRAMME & BRANCH</span>
                <span className="font-bold text-slate-800 dark:text-zinc-200">B.E. - Information Science</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block">ACADEMIC YEAR</span>
                <span className="font-bold text-slate-800 dark:text-zinc-200">2025–2026 (Autonomous)</span>
              </div>
            </div>

            {/* Marks Breakdown Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-zinc-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-zinc-900 font-bold text-slate-700 dark:text-zinc-200 border-b border-slate-200 dark:border-zinc-800">
                  <tr>
                    <th className="p-2.5">Course Code</th>
                    <th className="p-2.5">Course Title</th>
                    <th className="p-2.5 text-center">Credits</th>
                    <th className="p-2.5 text-center">CIE (50)</th>
                    <th className="p-2.5 text-center">SEE (50)</th>
                    <th className="p-2.5 text-center">Total (100)</th>
                    <th className="p-2.5 text-center">Grade Point</th>
                    <th className="p-2.5 text-center">Letter Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800 text-slate-700 dark:text-zinc-300">
                  {[
                    { code: '21IS51', title: 'Database Management Systems', credits: 4, cie: 48, see: 44, total: 92, gp: 10, grade: 'S' },
                    { code: '21IS52', title: 'Operating Systems & Systems Programming', credits: 4, cie: 47, see: 45, total: 92, gp: 10, grade: 'S' },
                    { code: '21IS53', title: 'Artificial Intelligence & Machine Learning', credits: 4, cie: 45, see: 42, total: 87, gp: 9, grade: 'A' },
                    { code: '21IS54', title: 'Computer Networks & Security', credits: 3, cie: 43, see: 41, total: 84, gp: 9, grade: 'A' },
                    { code: '21IS55', title: 'Automata Theory & Computability', credits: 3, cie: 41, see: 40, total: 81, gp: 9, grade: 'A' },
                    { code: '21ISL56', title: 'DBMS & Network Laboratory', credits: 1.5, cie: 49, see: 48, total: 97, gp: 10, grade: 'S' },
                    { code: '21ISL57', title: 'AI & Machine Learning Lab', credits: 1.5, cie: 48, see: 46, total: 94, gp: 10, grade: 'S' },
                    { code: '21ISCV58', title: 'Environmental Studies & Cyber Ethics', credits: 1, cie: 46, see: 45, total: 91, gp: 10, grade: 'S' },
                  ].map((row) => (
                    <tr key={row.code} className="hover:bg-slate-50/50 dark:hover:bg-zinc-900/50">
                      <td className="p-2.5 font-mono font-bold text-pink-600 dark:text-pink-300">{row.code}</td>
                      <td className="p-2.5 font-medium">{row.title}</td>
                      <td className="p-2.5 text-center">{row.credits}</td>
                      <td className="p-2.5 text-center font-mono">{row.cie}</td>
                      <td className="p-2.5 text-center font-mono">{row.see}</td>
                      <td className="p-2.5 text-center font-mono font-bold">{row.total}</td>
                      <td className="p-2.5 text-center font-bold text-emerald-600 dark:text-emerald-400">{row.gp}</td>
                      <td className="p-2.5 text-center font-black">
                        <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                          {row.grade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Performance Summary Footnote */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center p-3.5 rounded-2xl bg-gradient-to-r from-red-500/10 via-sky-500/10 to-emerald-500/10 border border-slate-200 dark:border-zinc-800">
              <div>
                <span className="text-[10px] text-slate-500 font-bold block">CREDITS EARNED</span>
                <span className="text-base font-black text-slate-900 dark:text-white">22.0 / 22.0</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-bold block">SEMESTER SGPA</span>
                <span className="text-base font-black text-pink-500 dark:text-pink-300">8.85 / 10.0</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-bold block">CUMULATIVE CGPA</span>
                <span className="text-base font-black text-emerald-600 dark:text-emerald-400">8.72 / 10.0</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-bold block">CLASSIFICATION</span>
                <span className="text-xs font-black text-pink-600 dark:text-pink-300">FIRST CLASS DIST.</span>
              </div>
            </div>

            {/* Verification & Action Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-200 dark:border-zinc-800">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Digitally Authenticated by Controller of Examinations, BEC Bagalkot.</span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={handlePrintGradeCard}
                  className="font-bold text-xs shadow-md shadow-red-500/20"
                >
                  <Printer className="w-3.5 h-3.5 mr-1" />
                  Print / Save PDF
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowGradeCardModal(false)}
                  className="text-xs"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Official Bonafide Certificate Modal */}
      {showBonafideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="w-full max-w-2xl bg-white dark:bg-black rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 space-y-6">
            {/* Official Header */}
            <div className="text-center pb-4 border-b border-slate-200 dark:border-zinc-800 space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
                B.V.V. Sangha's
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                BASAVESHWAR ENGINEERING COLLEGE (AUTONOMOUS)
              </h2>
              <p className="text-xs text-slate-600 dark:text-zinc-300">
                Vidyagiri, Bagalkote - 587102, Karnataka, India
              </p>
              <p className="text-[11px] text-slate-400">
                Approved by AICTE New Delhi • NAAC 'A' Grade Accredited
              </p>
              <div className="pt-2">
                <span className="inline-block px-3 py-1 rounded-md text-xs font-black border border-slate-300 dark:border-zinc-700 uppercase tracking-wider">
                  BONAFIDE CERTIFICATE
                </span>
              </div>
            </div>

            {/* Certificate Body */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-800 dark:text-zinc-200 leading-relaxed text-justify-clean">
              <div className="flex justify-between text-xs text-slate-500 pb-2">
                <span>Ref No: <strong>BEC/BGK/EST/BONAFIDE/2026/045</strong></span>
                <span>Date: <strong>{new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</strong></span>
              </div>

              <p>
                This is to certify that <strong>Mr. Rahul Sharma</strong>, bearing University Seat Number (USN){' '}
                <strong className="text-red-600 font-mono">1EN21IS045</strong>, is a bona fide regular student of Basaveshwar Engineering College (Autonomous), Bagalkote.
              </p>

              <p>
                He is currently pursuing his <strong>Bachelor of Engineering (B.E.)</strong> in the Department of{' '}
                <strong>Information Science & Engineering</strong>, studying in the <strong>6th Semester (Even Semester)</strong> for the academic year <strong>2025–2026</strong>.
              </p>

              <p>
                This certificate is issued on his request for official application purposes (Scholarship / Internship / Passport Verification). To the best of our knowledge, his conduct and character during his period of study in the college have been consistently <strong>EXEMPLARY</strong>.
              </p>
            </div>

            {/* Signature Block */}
            <div className="pt-8 flex justify-between items-end text-xs border-t border-slate-100 dark:border-zinc-800">
              <div className="text-center space-y-1">
                <div className="w-20 h-10 border border-dashed border-slate-300 dark:border-zinc-700 rounded-md mx-auto flex items-center justify-center text-[10px] text-slate-400">
                  College Seal
                </div>
                <span className="font-bold text-slate-600 dark:text-zinc-400 block mt-1">Registrar (Academic)</span>
              </div>

              <div className="text-center space-y-1">
                <span className="font-serif italic text-base font-bold text-red-600 block">Dr. S. S. Injaganeri</span>
                <span className="font-bold text-slate-900 dark:text-white block">PRINCIPAL</span>
                <span className="text-[11px] text-slate-500">Basaveshwar Engineering College</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                size="sm"
                variant="outline"
                onClick={handleSendBonafideEmail}
                className="text-xs font-bold"
              >
                <Mail className="w-3.5 h-3.5 mr-1" />
                Dispatch to Email
              </Button>
              <Button
                size="sm"
                variant="primary"
                onClick={handlePrintGradeCard}
                className="text-xs font-bold shadow-md shadow-red-500/20"
              >
                <Printer className="w-3.5 h-3.5 mr-1" />
                Download / Print
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowBonafideModal(false)}
                className="text-xs"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default StudentDashboard;
