import React, { useEffect, useState } from 'react';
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
  FileText,
  CheckCircle2,
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';

export const HodDashboard: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Broadcaster modal state
  const [showCircularModal, setShowCircularModal] = useState(false);
  const [circularTitle, setCircularTitle] = useState('');
  const [circularAudience, setCircularAudience] = useState('All ISE Students & Faculty');
  const [circularPriority, setCircularPriority] = useState('High');

  useEffect(() => {
    const fetchHod = async () => {
      try {
        const res = await api.get('/hod/dashboard');
        setData(res.data.data);
      } catch (err) {
        // fallback
      } finally {
        setLoading(false);
      }
    };
    fetchHod();
  }, []);

  const handleBroadcastCircular = (e: React.FormEvent) => {
    e.preventDefault();
    if (!circularTitle) return;
    setShowCircularModal(false);
    addToast('success', 'Department Circular Broadcasted', `"${circularTitle}" broadcasted to ${circularAudience}.`);
    setCircularTitle('');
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
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-sky-500/20">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HOD Administrative Control Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{dept?.name || 'Information Science & Engineering'}</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Head of Department: {user?.name || 'Dr. B. N. Radhika'} • Established {dept?.establishedYear || 1963} • Autonomous Program
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="sm"
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold"
            onClick={() => setShowCircularModal(true)}
          >
            <Send className="w-4 h-4 mr-1.5" />
            Broadcast Circular
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 text-center border-l-4 border-l-sky-500">
          <Users className="w-6 h-6 text-sky-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">{stats.totalStudents}</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Total Enrolled Students</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-emerald-500">
          <GraduationCap className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">{stats.totalFaculty}</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Full-Time Faculty Members</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-red-500">
          <Award className="w-6 h-6 text-red-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">{stats.averageAttendance}</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Average Dept Attendance</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-amber-500">
          <TrendingUp className="w-6 h-6 text-amber-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">{stats.placementRate}</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Placement Conversion Rate</p>
        </Card>
      </div>

      {/* Faculty Team Roster */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-3">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Department Faculty Workload & Specialization</h3>
          <Badge variant="primary">24 Active Faculty</Badge>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-zinc-800">
          {[
            { name: 'Dr. B. N. Radhika', designation: 'Professor & HOD', spec: 'AI & Natural Language Processing', exp: '22 Years', load: '12 Hrs/Wk' },
            { name: 'Dr. K. S. Venkatesh', designation: 'Associate Professor', spec: 'Distributed DBMS, Cloud Systems', exp: '14 Years', load: '16 Hrs/Wk' },
            { name: 'Dr. R. Ramanathan', designation: 'Professor', spec: 'Computer Networks, Cryptography', exp: '18 Years', load: '14 Hrs/Wk' },
            { name: 'Prof. Sneha Deshmukh', designation: 'Assistant Professor', spec: 'Automata & Theoretical Computing', exp: '8 Years', load: '18 Hrs/Wk' },
            { name: 'Prof. Vikram Malhotra', designation: 'Assistant Professor', spec: 'Software Architecture, DevOps', exp: '10 Years', load: '16 Hrs/Wk' },
          ].map((f, i) => (
            <div key={i} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{f.name}</h4>
                <p className="text-slate-500 dark:text-zinc-400">{f.designation} • {f.spec}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="neutral">{f.exp} Experience</Badge>
                <Badge variant="primary">{f.load}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Department Labs & Centers of Excellence */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-5 border-t-4 border-t-sky-500 space-y-2">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-sky-500" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Cloud & Virtualization Lab</h4>
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-400">45 High-Spec Workstations • NVIDIA Tesla GPU cluster • 10 Gbps link</p>
          <Badge variant="success" size="sm">Fully Operational</Badge>
        </Card>

        <Card className="p-5 border-t-4 border-t-emerald-500 space-y-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-500" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">AI & Deep Learning Center</h4>
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-400">40 RTX 4090 Workstations • High-speed NAS cluster • LLM Research Rig</p>
          <Badge variant="success" size="sm">Active Sessions</Badge>
        </Card>

        <Card className="p-5 border-t-4 border-t-red-500 space-y-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-red-500" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">IoT & Edge Computing Studio</h4>
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-400">Raspberry Pi 5 mesh • ESP32 sensor testbeds • Logic analyzers</p>
          <Badge variant="success" size="sm">In Use for Mini Projects</Badge>
        </Card>
      </div>

      {/* Modal: Broadcast Circular */}
      {showCircularModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Broadcast Department Circular</h3>
            <form onSubmit={handleBroadcastCircular} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">
                  Circular Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Schedule for CIE-II Project Review & Lab Viva"
                  value={circularTitle}
                  onChange={(e) => setCircularTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">
                  Target Audience
                </label>
                <select
                  value={circularAudience}
                  onChange={(e) => setCircularAudience(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
                >
                  <option value="All ISE Students & Faculty">All ISE Students & Faculty (All Semesters)</option>
                  <option value="6th Semester Students Only">6th Semester Students Only</option>
                  <option value="Department Faculty Members">Department Faculty Members</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">
                  Priority Flag
                </label>
                <select
                  value={circularPriority}
                  onChange={(e) => setCircularPriority(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
                >
                  <option value="High">High (Immediate Push Alert)</option>
                  <option value="Medium">Medium (Notice Board)</option>
                  <option value="Low">Low (Informational)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowCircularModal(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit" className="bg-pink-500 hover:bg-pink-600 text-white font-bold">
                  Publish to Department
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
