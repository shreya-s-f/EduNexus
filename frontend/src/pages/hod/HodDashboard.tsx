import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import {
  Users,
  GraduationCap,
  Award,
  TrendingUp,
  Building2,
  BookOpen,
  Send,
  Plus,
  Sparkles,
  Server,
  Clock,
  CheckCircle2,
  XCircle,
  FileText,
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';

export const HodDashboard: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [data, setData] = useState<any>(null);

  // Broadcaster modal state
  const [showCircularModal, setShowCircularModal] = useState(false);
  const [circularTitle, setCircularTitle] = useState('');
  const [circularContent, setCircularContent] = useState('');
  const [circularAudience, setCircularAudience] = useState('ISE');
  const [circularPriority, setCircularPriority] = useState('High');

  // Faculty roster & workload state
  const [facultyList, setFacultyList] = useState([
    { name: 'Dr. B. N. Radhika', designation: 'Professor & HOD', spec: 'AI & Natural Language Processing', exp: '22 Years', load: '12 Hrs/Wk' },
    { name: 'Dr. K. S. Venkatesh', designation: 'Associate Professor', spec: 'Distributed DBMS, Cloud Systems', exp: '14 Years', load: '16 Hrs/Wk' },
    { name: 'Dr. S. M. Patil', designation: 'Associate Professor', spec: 'Software Architecture & Design Patterns', exp: '15 Years', load: '16 Hrs/Wk' },
    { name: 'Prof. Ananya Rao', designation: 'Assistant Professor', spec: 'Cloud Native Systems & DevOps', exp: '9 Years', load: '18 Hrs/Wk' },
    { name: 'Dr. R. Ramanathan', designation: 'Professor', spec: 'Cryptography & Network Security', exp: '18 Years', load: '14 Hrs/Wk' },
  ]);

  // Student Duty / Medical Leave Approvals
  const [leaveRequests, setLeaveRequests] = useState([
    { id: 'lv_1', studentName: 'Rahul Sharma', usn: '1EN21IS045', division: 'Div A', subject: '21IS64 - Cryptography', dates: '2026-11-28 to 2026-11-30', reason: 'On-Duty (Smart India Hackathon)', status: 'Pending' },
    { id: 'lv_2', studentName: 'Ananya Rao', usn: '1EN21IS046', division: 'Div A', subject: '21IS61 - Software Arch.', dates: '2026-11-29', reason: 'Medical Checkup', status: 'Pending' },
    { id: 'lv_3', studentName: 'Karthik Gowda', usn: '1EN21IS061', division: 'Div B', subject: '21IS63 - AI & DL', dates: '2026-11-25 to 2026-11-26', reason: 'VTU Inter-Collegiate Sports', status: 'Approved' },
  ]);

  useEffect(() => {
    const fetchHod = async () => {
      try {
        const res = await api.get('/hod/dashboard');
        setData(res.data.data);
      } catch (err) {
        // fallback
      }
    };
    fetchHod();
  }, []);

  const handleBroadcastCircular = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!circularTitle.trim()) return;
    try {
      await api.post('/notices', {
        title: circularTitle.trim(),
        content: circularContent.trim() || `Official circular from HOD, Department of Information Science & Engineering (${circularAudience}).`,
        category: 'Academic',
        priority: circularPriority,
        department: circularAudience,
        isPinned: circularPriority === 'High',
      });
      setShowCircularModal(false);
      addToast('success', 'Department Circular Published', `"${circularTitle}" is now live on the Notice Board for all students & faculty.`);
      setCircularTitle('');
      setCircularContent('');
    } catch (err) {
      addToast('error', 'Failed', 'Could not publish circular.');
    }
  };

  const handleLeaveAction = (id: string, action: 'Approved' | 'Rejected', name: string) => {
    setLeaveRequests((prev) => prev.map((l) => (l.id === id ? { ...l, status: action } : l)));
    addToast(action === 'Approved' ? 'success' : 'info', `Leave ${action}`, `${action} leave request for ${name}.`);
  };

  const dept = data?.department;
  const stats = data?.stats || {
    totalFaculty: 24,
    totalStudents: 480,
    averageAttendance: '88.4%',
    averageCgpa: '8.42',
    activeLabs: 6,
    placementRate: '94.2%',
  };

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-pink-200/35">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HOD Administrative Control Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{dept?.name || 'Information Science & Engineering'}</h1>
          <p className="text-xs sm:text-sm text-pink-50/90">
            Head of Department: {user?.name || 'Dr. B. N. Radhika'} • Established {dept?.establishedYear || 1963} • Autonomous Program (Divisions A, B & C)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/faculty/attendance">
            <Button size="sm" variant="secondary" className="bg-white/15 hover:bg-white/25 text-white border-white/30 text-xs">
              <Award className="w-4 h-4 mr-1.5" />
              Mark Attendance
            </Button>
          </Link>
          <Link to="/timetable">
            <Button size="sm" variant="secondary" className="bg-white/15 hover:bg-white/25 text-white border-white/30 text-xs">
              <Clock className="w-4 h-4 mr-1.5" />
              Edit Timetable
            </Button>
          </Link>
          <Button
            size="sm"
            variant="pink"
            className="font-bold text-xs"
            onClick={() => setShowCircularModal(true)}
          >
            <Send className="w-4 h-4 mr-1.5" />
            Broadcast Circular
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 text-center border-l-4 border-l-pink-500">
          <Users className="w-6 h-6 text-pink-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{stats.totalStudents}</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Students (Div A, B & C)</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-emerald-500">
          <GraduationCap className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{stats.totalFaculty}</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Full-Time Faculty Members</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-zinc-900 dark:border-l-pink-300">
          <Award className="w-6 h-6 text-zinc-900 dark:text-pink-300 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{stats.averageAttendance}</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Average Dept Attendance</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-pink-400">
          <TrendingUp className="w-6 h-6 text-pink-400 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{stats.placementRate}</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Placement Conversion Rate</p>
        </Card>
      </div>

      {/* Quick Action Shortcuts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link to="/notes" className="p-4 rounded-2xl glass-panel hover:border-pink-400 transition-all flex items-center gap-3">
          <BookOpen className="w-5 h-5 text-pink-500 shrink-0" />
          <div>
            <p className="text-xs font-extrabold text-zinc-900 dark:text-white">Study Notes</p>
            <p className="text-[11px] text-zinc-500">Upload module PDFs</p>
          </div>
        </Link>
        <Link to="/assignments" className="p-4 rounded-2xl glass-panel hover:border-pink-400 transition-all flex items-center gap-3">
          <FileText className="w-5 h-5 text-pink-500 shrink-0" />
          <div>
            <p className="text-xs font-extrabold text-zinc-900 dark:text-white">Assignments</p>
            <p className="text-[11px] text-zinc-500">Publish & grade tasks</p>
          </div>
        </Link>
        <Link to="/timetable" className="p-4 rounded-2xl glass-panel hover:border-pink-400 transition-all flex items-center gap-3">
          <Clock className="w-5 h-5 text-pink-500 shrink-0" />
          <div>
            <p className="text-xs font-extrabold text-zinc-900 dark:text-white">Class Timetable</p>
            <p className="text-[11px] text-zinc-500">Edit Div A/B/C slots</p>
          </div>
        </Link>
        <Link to="/notices" className="p-4 rounded-2xl glass-panel hover:border-pink-400 transition-all flex items-center gap-3">
          <Send className="w-5 h-5 text-pink-500 shrink-0" />
          <div>
            <p className="text-xs font-extrabold text-zinc-900 dark:text-white">Notice Board</p>
            <p className="text-[11px] text-zinc-500">Modify & pin circulars</p>
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Faculty Team Roster */}
        <Card className="lg:col-span-7 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-pink-100 dark:border-zinc-800 pb-3">
            <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">Department Faculty Workload & Specialization</h3>
            <Badge variant="primary">{facultyList.length} Active Leads</Badge>
          </div>
          <div className="divide-y divide-pink-100 dark:divide-zinc-800">
            {facultyList.map((f, i) => (
              <div key={i} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
                <div>
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{f.name}</h4>
                  <p className="text-zinc-500 dark:text-zinc-400">{f.designation} • {f.spec}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="neutral">{f.exp}</Badge>
                  <Badge variant="primary">{f.load}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Student Leave & Condonation Endorsements */}
        <Card className="lg:col-span-5 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-pink-100 dark:border-zinc-800 pb-3">
            <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">Leave & Condonation Approvals</h3>
            <Badge variant="warning">{leaveRequests.filter((l) => l.status === 'Pending').length} Pending</Badge>
          </div>
          <div className="space-y-3">
            {leaveRequests.map((l) => (
              <div key={l.id} className="p-3.5 rounded-xl bg-pink-50/50 dark:bg-zinc-950 border border-pink-200/60 dark:border-zinc-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-900 dark:text-white">{l.studentName} ({l.usn})</span>
                  <Badge variant={l.status === 'Approved' ? 'success' : l.status === 'Rejected' ? 'danger' : 'warning'} size="sm">
                    {l.status}
                  </Badge>
                </div>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  {l.division} • {l.subject} • {l.dates}
                </p>
                <p className="text-[11px] font-medium text-pink-600 dark:text-pink-300">Reason: {l.reason}</p>
                {l.status === 'Pending' && (
                  <div className="flex items-center gap-2 pt-1">
                    <Button size="sm" variant="outline" onClick={() => handleLeaveAction(l.id, 'Approved', l.studentName)} className="flex-1 text-[11px] py-1 h-auto border-emerald-400 text-emerald-600">
                      <CheckCircle2 className="w-3 h-3 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleLeaveAction(l.id, 'Rejected', l.studentName)} className="flex-1 text-[11px] py-1 h-auto">
                      <XCircle className="w-3 h-3 mr-1" /> Reject
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Department Labs & Centers of Excellence */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-5 border-t-4 border-t-pink-400 space-y-2">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-pink-500" />
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Cloud & Virtualization Lab</h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">45 High-Spec Workstations • NVIDIA Tesla GPU cluster • 10 Gbps link</p>
          <Badge variant="success" size="sm">Fully Operational</Badge>
        </Card>

        <Card className="p-5 border-t-4 border-t-emerald-500 space-y-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-500" />
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white">AI & Deep Learning Center</h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">40 RTX 4090 Workstations • High-speed NAS cluster • LLM Research Rig</p>
          <Badge variant="success" size="sm">Active Sessions</Badge>
        </Card>

        <Card className="p-5 border-t-4 border-t-zinc-900 dark:border-t-pink-300 space-y-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-zinc-900 dark:text-pink-300" />
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white">IoT & Edge Computing Studio</h4>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Raspberry Pi 5 mesh • ESP32 sensor testbeds • Logic analyzers</p>
          <Badge variant="success" size="sm">In Use for Mini Projects</Badge>
        </Card>
      </div>

      {/* Modal: Broadcast Circular */}
      {showCircularModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Broadcast Department Circular</h3>
            <form onSubmit={handleBroadcastCircular} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Circular Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Schedule for CIE-II Project Review & Lab Viva"
                  value={circularTitle}
                  onChange={(e) => setCircularTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Circular Details
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter instructions for students and faculty..."
                  value={circularContent}
                  onChange={(e) => setCircularContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Audience
                  </label>
                  <select
                    value={circularAudience}
                    onChange={(e) => setCircularAudience(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
                  >
                    <option value="ISE">ISE Department</option>
                    <option value="ALL">All Campus</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Priority
                  </label>
                  <select
                    value={circularPriority}
                    onChange={(e) => setCircularPriority(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowCircularModal(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit" className="font-bold">
                  Publish to Notice Board
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default HodDashboard;
