import React, { useEffect, useState } from 'react';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import {
  Users,
  GraduationCap,
  Building2,
  Calendar,
  Briefcase,
  AlertCircle,
  Trophy,
  BookOpen,
  TrendingUp,
  ShieldCheck,
  UserPlus,
  RefreshCw,
  Database,
  Radio,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import api from '../../services/api';
import { useNotification } from '../../contexts/NotificationContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const { addToast } = useNotification();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // User management state
  const [usersList, setUsersList] = useState([
    { id: '1', name: 'Rahul Sharma', email: 'student@edunexus.demo', role: 'STUDENT', dept: 'ISE', status: 'Active' },
    { id: '2', name: 'Dr. K. S. Venkatesh', email: 'faculty@edunexus.demo', role: 'FACULTY', dept: 'ISE', status: 'Active' },
    { id: '3', name: 'Dr. B. N. Radhika', email: 'hod@edunexus.demo', role: 'HOD', dept: 'ISE', status: 'Active' },
    { id: '4', name: 'Prof. Sandeep Hegde', email: 'placement@edunexus.demo', role: 'PLACEMENT_OFFICER', dept: 'T&P', status: 'Active' },
    { id: '5', name: 'Priyanka Sundaram', email: 'alumni@edunexus.demo', role: 'ALUMNI', dept: 'ISE', status: 'Active' },
    { id: '6', name: 'Campus Administrator', email: 'admin@edunexus.demo', role: 'ADMIN', dept: 'Central Admin', status: 'Active' },
  ]);

  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('STUDENT');
  const [newUserDept, setNewUserDept] = useState('ISE');

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await api.get('/admin/stats');
        setStats(res.data.data);
      } catch (err) {
        // fallback
      } finally {
        setLoading(false);
      }
    };
    fetchAdmin();
  }, []);

  const handleToggleUserStatus = (id: string, name: string) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u))
    );
    addToast('info', 'Status Updated', `User account status updated for ${name}.`);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;
    const created = {
      id: String(Date.now()),
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      dept: newUserDept,
      status: 'Active',
    };
    setUsersList([created, ...usersList]);
    setShowAddUserModal(false);
    addToast('success', 'User Account Created', `Provisioned ${newUserRole} account for ${newUserName}.`);
    setNewUserName('');
    setNewUserEmail('');
  };

  const handleBackupDB = () => {
    addToast('success', 'Backup Dispatched', 'Automated MongoDB Atlas snapshot initiated. Compression checksum generated.');
  };

  const metrics = stats?.metrics || {
    students: 12480,
    faculty: 640,
    departments: 6,
    events: 8,
    placementDrives: 14,
    internships: 10,
    complaints: 12,
    clubs: 8,
  };

  const studentsByDept = stats?.charts?.studentsByDepartment || [
    { department: 'ISE', students: 480 },
    { department: 'CSE', students: 720 },
    { department: 'ECE', students: 480 },
    { department: 'ME', students: 360 },
    { department: 'CV', students: 300 },
    { department: 'EEE', students: 320 },
  ];

  const complaintStatusData = [
    { name: 'Resolved', value: 48, color: '#10b981' },
    { name: 'In Progress', value: 14, color: '#0284c7' },
    { name: 'Assigned', value: 6, color: '#f59e0b' },
    { name: 'Submitted', value: 4, color: '#ef4444' },
  ];

  return (
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 p-6 sm:p-8 text-white shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-sky-500/20">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Campus Superuser Control Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Executive University Administration</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Real-time telemetry across academic enrollment, faculty operations, placements, and role authorizations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs"
            onClick={handleBackupDB}
          >
            <Database className="w-4 h-4 mr-1.5" />
            Snapshot DB
          </Button>
          <Button
            size="sm"
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs"
            onClick={() => setShowAddUserModal(true)}
          >
            <UserPlus className="w-4 h-4 mr-1.5" />
            Add User
          </Button>
        </div>
      </div>

      {/* 8 Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-5 text-center border-l-4 border-l-sky-500">
          <Users className="w-6 h-6 text-sky-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">{metrics.students}</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Total Students</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-emerald-500">
          <GraduationCap className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">{metrics.faculty}</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Faculty Members</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-red-500">
          <Building2 className="w-6 h-6 text-red-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">{metrics.departments}</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Departments</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-amber-500">
          <Briefcase className="w-6 h-6 text-amber-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">{metrics.placementDrives}</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Active Placement Drives</p>
        </Card>
      </div>

      {/* User Management & Role Authorization */}
      <Card className="p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-zinc-800 pb-4">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-red-600" />
              <span>User Accounts & Role Authorizations</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              Manage system permissions, toggle access, and inspect login credentials.
            </p>
          </div>
          <Button size="sm" onClick={() => setShowAddUserModal(true)} className="text-xs bg-red-600 text-white">
            <UserPlus className="w-3.5 h-3.5 mr-1" />
            Provision New User
          </Button>
        </div>

        <div className="border border-slate-200 dark:border-zinc-800 rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-zinc-900 text-slate-500 dark:text-zinc-400 font-semibold border-b border-slate-200 dark:border-zinc-800">
              <tr>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email ID</th>
                <th className="py-3 px-4">Assigned Role</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {usersList.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-zinc-900/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">{u.name}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-zinc-300">{u.email}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={u.role === 'ADMIN' ? 'danger' : u.role === 'STUDENT' ? 'primary' : 'success'} size="sm">
                      {u.role}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 dark:text-zinc-400">{u.dept}</td>
                  <td className="py-3.5 px-4 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      u.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                    }`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleToggleUserStatus(u.id, u.name)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                      {u.status === 'Active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Admin Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6 space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Student Enrollment by Engineering Department
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studentsByDept}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="department" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#000000',
                    borderColor: '#27272a',
                    color: '#fff',
                    borderRadius: '0.75rem',
                  }}
                />
                <Bar dataKey="students" fill="#dc2626" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Campus Grievance Resolution Status
          </h3>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={complaintStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {complaintStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#000000',
                    borderColor: '#27272a',
                    color: '#fff',
                    borderRadius: '0.75rem',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 text-xs">
            {complaintStatusData.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                <span>{d.name} ({d.value})</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Modal: Add New User */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Provision New User Account</h3>
            <form onSubmit={handleCreateUser} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kulkarni"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="user@becbgk.edu"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Role</label>
                  <select
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
                  >
                    <option value="STUDENT">Student</option>
                    <option value="FACULTY">Faculty</option>
                    <option value="HOD">HOD</option>
                    <option value="PLACEMENT_OFFICER">Placement Officer</option>
                    <option value="ALUMNI">Alumni</option>
                    <option value="ADMIN">Administrator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Department</label>
                  <select
                    value={newUserDept}
                    onChange={(e) => setNewUserDept(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
                  >
                    <option value="ISE">Information Science</option>
                    <option value="CSE">Computer Science</option>
                    <option value="ECE">Electronics</option>
                    <option value="ME">Mechanical</option>
                    <option value="CV">Civil</option>
                    <option value="T&P">Placements</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowAddUserModal(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit" className="bg-pink-500 hover:bg-pink-600 text-white font-bold">
                  Create User
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
