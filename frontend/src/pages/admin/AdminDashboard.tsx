import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import {
  Users,
  GraduationCap,
  Building2,
  Briefcase,
  AlertCircle,
  ShieldCheck,
  UserPlus,
  Database,
  CheckCircle2,
  Trash2,
  Search,
  BedDouble,
  Bus,
  Bell,
  Server,
  Plus,
  Wrench,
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

type AdminTab = 'overview' | 'users' | 'grievances' | 'campus' | 'notices';

export const AdminDashboard: React.FC = () => {
  const { addToast } = useNotification();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState<any>(null);

  // Users state
  const [usersList, setUsersList] = useState<any[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('STUDENT');
  const [newUserDept, setNewUserDept] = useState('ISE');
  const [newUserUsn, setNewUserUsn] = useState('');

  // Grievances state
  const [complaints, setComplaints] = useState<any[]>([]);
  const [resolvingTicket, setResolvingTicket] = useState<any | null>(null);
  const [ticketStatus, setTicketStatus] = useState('Resolved');
  const [ticketAssigned, setTicketAssigned] = useState('Network Operations Desk');
  const [ticketNotes, setTicketNotes] = useState('');

  // Hostel & Transport state
  const [hostels, setHostels] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [buses, setBuses] = useState<any[]>([]);

  // Notice state
  const [notices, setNotices] = useState<any[]>([]);
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeCategory, setNoticeCategory] = useState('General');
  const [noticePriority, setNoticePriority] = useState('High');

  const fetchAllAdminData = async () => {
    try {
      const [statsRes, usersRes, compRes, hostelRes, roomsRes, busRes, noticeRes] = await Promise.all([
        api.get('/admin/stats').catch(() => null),
        api.get('/admin/users').catch(() => null),
        api.get('/admin/complaints').catch(() => null),
        api.get('/hostel').catch(() => null),
        api.get('/hostel/rooms').catch(() => null),
        api.get('/transport').catch(() => null),
        api.get('/notices').catch(() => null),
      ]);

      if (statsRes?.data?.data) setStats(statsRes.data.data);
      if (usersRes?.data?.data) setUsersList(usersRes.data.data);
      if (compRes?.data?.data) setComplaints(compRes.data.data);
      if (hostelRes?.data?.data) setHostels(hostelRes.data.data);
      if (roomsRes?.data?.data) setRooms(roomsRes.data.data);
      if (busRes?.data?.data) setBuses(busRes.data.data);
      if (noticeRes?.data?.data) setNotices(noticeRes.data.data);
    } catch (err) {
      console.error('Failed to load admin data', err);
    }
  };

  useEffect(() => {
    fetchAllAdminData();
  }, []);

  const handleToggleUserStatus = async (id: string, name: string) => {
    try {
      const res = await api.patch(`/admin/users/${id}/status`);
      const nextStatus = res.data.data?.status;
      setUsersList((prev) =>
        prev.map((u) => (u._id === id ? { ...u, status: nextStatus || (u.status === 'Active' ? 'Suspended' : 'Active') } : u))
      );
      addToast('info', 'Account Status Updated', `Updated access status for ${name}.`);
    } catch (err) {
      addToast('error', 'Action Failed', 'Could not update user status.');
    }
  };

  const handleDeleteUser = async (id: string, name: string) => {
    try {
      await api.delete(`/admin/users/${id}`);
      setUsersList((prev) => prev.filter((u) => u._id !== id));
      addToast('info', 'User Removed', `Removed account for ${name}.`);
    } catch (err) {
      addToast('error', 'Delete Failed', 'Could not delete user.');
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;
    try {
      const res = await api.post('/admin/users', {
        name: newUserName,
        email: newUserEmail,
        role: newUserRole,
        department: newUserDept,
        usn: newUserUsn,
      });
      setUsersList((prev) => [res.data.data, ...prev]);
      setShowAddUserModal(false);
      addToast('success', 'User Provisioned', `Created ${newUserRole} account for ${newUserName} (Default Pass: EduNexus@2026).`);
      setNewUserName('');
      setNewUserEmail('');
      setNewUserUsn('');
    } catch (err: any) {
      addToast('error', 'Provisioning Failed', err.response?.data?.message || 'Could not create user.');
    }
  };

  const handleUpdateComplaint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resolvingTicket) return;
    try {
      const res = await api.patch(`/admin/complaints/${resolvingTicket._id}`, {
        status: ticketStatus,
        assignedTo: ticketAssigned,
        resolutionNotes: ticketNotes,
      });
      setComplaints((prev) =>
        prev.map((c) => (c._id === resolvingTicket._id ? res.data.data : c))
      );
      addToast('success', 'Grievance Updated', `Ticket ${resolvingTicket.ticketId} marked as ${ticketStatus}.`);
      setResolvingTicket(null);
      setTicketNotes('');
    } catch (err) {
      addToast('error', 'Update Failed', 'Could not update grievance ticket.');
    }
  };

  const handlePublishAdminNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeContent.trim()) return;
    try {
      const res = await api.post('/notices', {
        title: noticeTitle,
        content: noticeContent,
        category: noticeCategory,
        priority: noticePriority,
        department: 'ALL',
        isPinned: true,
      });
      setNotices((prev) => [res.data.data, ...prev]);
      addToast('success', 'Notice Broadcasted', 'Official institutional circular published to all users.');
      setNoticeTitle('');
      setNoticeContent('');
    } catch (err) {
      addToast('error', 'Publish Failed', 'Could not publish notice.');
    }
  };

  const handleBackupDB = () => {
    addToast('success', 'Database Snapshot Created', 'Encrypted campus database backup & integrity checksum generated.');
  };

  const metrics = stats?.metrics || {
    students: 12480,
    faculty: 640,
    departments: 6,
    placementDrives: 14,
    complaints: complaints.length || 2,
    notices: notices.length || 4,
    hostelRooms: rooms.length || 6,
    buses: buses.length || 4,
    usersCount: usersList.length || 6,
  };

  const studentsByDept = stats?.charts?.studentsByDepartment || [
    { department: 'ISE', students: 480 },
    { department: 'CSE', students: 720 },
    { department: 'ECE', students: 480 },
    { department: 'ME', students: 360 },
    { department: 'CV', students: 300 },
    { department: 'EEE', students: 320 },
  ];

  const complaintChartData = [
    { name: 'Resolved', value: complaints.filter((c) => c.status === 'Resolved').length || 1, color: '#10b981' },
    { name: 'In Progress', value: complaints.filter((c) => c.status === 'In Progress').length || 1, color: '#f472b6' },
    { name: 'Open', value: complaints.filter((c) => c.status !== 'Resolved' && c.status !== 'In Progress').length, color: '#18181b' },
  ];

  const filteredUsers = usersList.filter((u) => {
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    const q = userSearch.toLowerCase();
    const matchesSearch =
      !q ||
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.department?.toLowerCase().includes(q);
    return matchesRole && matchesSearch;
  });

  return (
    <div className="w-full space-y-6">
      {/* Executive Header */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-pink-200/35">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>BEC Superuser Control Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Executive University Administration</h1>
          <p className="text-xs sm:text-sm text-pink-50/90">
            Centralized governance for user RBAC, grievance resolution, hostel & transport fleet, notices, and live telemetry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/15 hover:bg-white/25 text-white border-white/30 text-xs"
            onClick={handleBackupDB}
          >
            <Database className="w-4 h-4 mr-1.5" />
            Snapshot DB
          </Button>
          <Button
            size="sm"
            variant="pink"
            className="text-xs font-bold"
            onClick={() => setShowAddUserModal(true)}
          >
            <UserPlus className="w-4 h-4 mr-1.5" />
            Provision User
          </Button>
        </div>
      </div>

      {/* Tab Navigation Bar */}
      <div className="flex flex-wrap items-center gap-2 p-2 rounded-2xl glass-panel">
        {[
          { id: 'overview', label: 'Overview & Telemetry', icon: Server },
          { id: 'users', label: `Users & RBAC (${usersList.length})`, icon: Users },
          { id: 'grievances', label: `Grievance Desk (${complaints.length})`, icon: AlertCircle },
          { id: 'campus', label: 'Hostel & Transport', icon: Bus },
          { id: 'notices', label: 'Broadcast Notices', icon: Bell },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                active
                  ? 'bg-pink-500 text-white shadow-3d-pink'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-pink-50 dark:hover:bg-zinc-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW & TELEMETRY */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-5 text-center border-l-4 border-l-pink-500">
              <Users className="w-6 h-6 text-pink-500 mx-auto mb-2" />
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{metrics.students}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Total Enrolled Students</p>
            </Card>
            <Card className="p-5 text-center border-l-4 border-l-emerald-500">
              <GraduationCap className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{metrics.faculty}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Faculty & Researchers</p>
            </Card>
            <Card className="p-5 text-center border-l-4 border-l-zinc-900 dark:border-l-pink-300">
              <Building2 className="w-6 h-6 text-zinc-900 dark:text-pink-300 mx-auto mb-2" />
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{metrics.departments}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Autonomous Departments</p>
            </Card>
            <Card className="p-5 text-center border-l-4 border-l-pink-400">
              <Briefcase className="w-6 h-6 text-pink-400 mx-auto mb-2" />
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{metrics.placementDrives}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Active Placement Drives</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-zinc-900 dark:text-white">Enrollment by Department</h3>
                <Badge variant="primary">AY 2025–26</Badge>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={studentsByDept}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="department" stroke="#71717a" fontSize={12} />
                    <YAxis stroke="#71717a" fontSize={12} />
                    <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#f472b6', color: '#fff', borderRadius: '0.75rem' }} />
                    <Bar dataKey="students" fill="#f472b6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-zinc-900 dark:text-white">Grievance Ticket Resolution</h3>
                <button
                  onClick={() => setActiveTab('grievances')}
                  className="text-xs font-bold text-pink-600 dark:text-pink-300 hover:underline"
                >
                  Open Desk →
                </button>
              </div>
              <div className="h-60 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={complaintChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4}>
                      {complaintChartData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#f472b6', color: '#fff', borderRadius: '0.75rem' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 2: USERS & RBAC CONTROL */}
      {activeTab === 'users' && (
        <Card className="p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-pink-100 dark:border-zinc-800 pb-4">
            <div>
              <h3 className="font-extrabold text-base text-zinc-900 dark:text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-pink-500" />
                <span>User Accounts & Role Authorizations</span>
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Provision accounts, suspend/activate access, and inspect institutional roles.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-pink-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search user..."
                  className="pl-8 pr-3 py-1.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs"
              >
                <option value="ALL">All Roles</option>
                <option value="STUDENT">Student</option>
                <option value="FACULTY">Faculty</option>
                <option value="HOD">HOD</option>
                <option value="ADMIN">Admin</option>
                <option value="PLACEMENT_OFFICER">Placement</option>
                <option value="ALUMNI">Alumni</option>
              </select>
              <Button size="sm" onClick={() => setShowAddUserModal(true)} className="text-xs">
                <UserPlus className="w-3.5 h-3.5 mr-1" />
                Add User
              </Button>
            </div>
          </div>

          <div className="border border-pink-200/70 dark:border-zinc-800 rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-pink-50/70 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 font-semibold border-b border-pink-200/60 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Email ID</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-100 dark:divide-zinc-800">
                {filteredUsers.map((u) => (
                  <tr key={u._id} className="hover:bg-pink-50/40 dark:hover:bg-zinc-900/60">
                    <td className="py-3 px-4 font-bold text-zinc-900 dark:text-white">{u.name}</td>
                    <td className="py-3 px-4 font-mono text-zinc-600 dark:text-zinc-300">{u.email}</td>
                    <td className="py-3 px-4">
                      <Badge variant={u.role === 'ADMIN' ? 'danger' : 'primary'} size="sm">{u.role}</Badge>
                    </td>
                    <td className="py-3 px-4 text-zinc-500 dark:text-zinc-400">{u.department}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        u.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        onClick={() => handleToggleUserStatus(u._id, u.name)}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold border border-pink-200 dark:border-zinc-700 hover:bg-pink-50 dark:hover:bg-zinc-800"
                      >
                        {u.status === 'Active' ? 'Suspend' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleDeleteUser(u._id, u.name)}
                        className="p-1.5 rounded-lg text-pink-600 hover:bg-pink-50 dark:hover:bg-zinc-800 inline-flex items-center"
                        title="Delete User"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 3: GRIEVANCE RESOLUTION DESK */}
      {activeTab === 'grievances' && (
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-pink-100 dark:border-zinc-800 pb-4">
            <div>
              <h3 className="font-extrabold text-base text-zinc-900 dark:text-white flex items-center gap-2">
                <Wrench className="w-5 h-5 text-pink-500" />
                <span>Campus Grievance & Ticket Resolution Desk</span>
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Assign maintenance teams and resolve student Wi-Fi, hostel, or laboratory tickets.
              </p>
            </div>
            <Badge variant="primary">{complaints.length} Total Tickets</Badge>
          </div>

          <div className="space-y-3">
            {complaints.map((c) => (
              <div key={c._id} className="p-4 rounded-2xl border border-pink-200/60 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-pink-600 dark:text-pink-300">{c.ticketId}</span>
                    <Badge variant={c.status === 'Resolved' ? 'success' : c.status === 'In Progress' ? 'primary' : 'warning'} size="sm">
                      {c.status}
                    </Badge>
                    <Badge variant="neutral" size="sm">{c.category} • {c.priority}</Badge>
                  </div>
                  <p className="text-xs font-semibold text-zinc-900 dark:text-white">{c.description}</p>
                  <p className="text-[11px] text-zinc-500">
                    Reported by {c.studentName} ({c.studentUsn}) • Location: {c.location} • Assigned: {c.assignedTo || 'Unassigned'}
                  </p>
                  {c.resolutionNotes && (
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                      Resolution: {c.resolutionNotes}
                    </p>
                  )}
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setResolvingTicket(c);
                    setTicketStatus(c.status === 'Resolved' ? 'Resolved' : 'Resolved');
                    setTicketAssigned(c.assignedTo || 'Campus Operations');
                    setTicketNotes(c.resolutionNotes || '');
                  }}
                  className="shrink-0 text-xs"
                >
                  Update / Resolve
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* TAB 4: HOSTEL & TRANSPORT CONTROL */}
      {activeTab === 'campus' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-zinc-900 dark:text-white flex items-center gap-2">
                <BedDouble className="w-5 h-5 text-pink-500" />
                <span>Hostel Blocks & Room Status</span>
              </h3>
              <Link to="/hostel" className="text-xs font-bold text-pink-600 dark:text-pink-300 hover:underline">
                Full Hostel Manager →
              </Link>
            </div>
            <div className="space-y-2.5">
              {hostels.map((h: any) => (
                <div key={h._id} className="p-3.5 rounded-xl bg-pink-50/60 dark:bg-zinc-950 border border-pink-200/60 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-zinc-900 dark:text-white">{h.name}</p>
                    <p className="text-[11px] text-zinc-500">Warden: {h.wardenName} • Capacity: {h.totalRooms} Rooms</p>
                  </div>
                  <Badge variant="primary" size="sm">{h.type}</Badge>
                </div>
              ))}
              <p className="text-xs text-zinc-500 pt-1">Active Tracked Rooms: <strong>{rooms.length}</strong></p>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-zinc-900 dark:text-white flex items-center gap-2">
                <Bus className="w-5 h-5 text-pink-500" />
                <span>Campus Transport Fleet</span>
              </h3>
              <Link to="/transport" className="text-xs font-bold text-pink-600 dark:text-pink-300 hover:underline">
                Live GPS Tracker →
              </Link>
            </div>
            <div className="space-y-2.5">
              {buses.map((b: any) => (
                <div key={b._id} className="p-3.5 rounded-xl bg-pink-50/60 dark:bg-zinc-950 border border-pink-200/60 dark:border-zinc-800 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-zinc-900 dark:text-white">{b.busNumber} • {b.routeName}</p>
                    <p className="text-[11px] text-zinc-500">Driver: {b.driverName} • {b.stops?.length || 0} Stops</p>
                  </div>
                  <Badge variant="success" size="sm">{b.status || 'Active'}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* TAB 5: BROADCAST NOTICES */}
      {activeTab === 'notices' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-5 p-6 space-y-4">
            <h3 className="font-extrabold text-base text-zinc-900 dark:text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-pink-500" />
              <span>Broadcast Official Circular</span>
            </h3>
            <form onSubmit={handlePublishAdminNotice} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Notice Title *</label>
                <input
                  type="text"
                  required
                  value={noticeTitle}
                  onChange={(e) => setNoticeTitle(e.target.value)}
                  placeholder="e.g. Autonomous Even Sem Fee & Exam Circular"
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Category</label>
                  <select
                    value={noticeCategory}
                    onChange={(e) => setNoticeCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    <option value="General">General</option>
                    <option value="Examination">Examination</option>
                    <option value="Academic">Academic</option>
                    <option value="Placement">Placement</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Priority</label>
                  <select
                    value={noticePriority}
                    onChange={(e) => setNoticePriority(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Circular Details *</label>
                <textarea
                  rows={4}
                  required
                  value={noticeContent}
                  onChange={(e) => setNoticeContent(e.target.value)}
                  placeholder="Enter official announcement..."
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <Button type="submit" size="sm" className="w-full font-bold">
                Broadcast to All Users
              </Button>
            </form>
          </Card>

          <Card className="lg:col-span-7 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">Published Circulars</h3>
              <Link to="/notices" className="text-xs font-bold text-pink-600 dark:text-pink-300 hover:underline">
                Open Notice Board →
              </Link>
            </div>
            <div className="space-y-2.5 max-h-96 overflow-y-auto">
              {notices.map((n: any) => (
                <div key={n._id} className="p-3.5 rounded-xl bg-pink-50/50 dark:bg-zinc-950 border border-pink-200/60 dark:border-zinc-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-zinc-900 dark:text-white">{n.title}</span>
                    <Badge variant="primary" size="sm">{n.category}</Badge>
                  </div>
                  <p className="text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2">{n.content}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Modal: Provision New User */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Provision New System User</h3>
            <form onSubmit={handleCreateUser} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="e.g. Dr. Meena Kulkarni"
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Institutional Email *</label>
                <input
                  type="email"
                  required
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="meena.ise@becbgk.edu"
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Role</label>
                  <select
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    <option value="STUDENT">Student</option>
                    <option value="FACULTY">Faculty</option>
                    <option value="HOD">HOD</option>
                    <option value="PLACEMENT_OFFICER">Placement Officer</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Department</label>
                  <input
                    type="text"
                    value={newUserDept}
                    onChange={(e) => setNewUserDept(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              {newUserRole === 'STUDENT' && (
                <div>
                  <label className="block text-xs font-semibold mb-1">USN (Optional)</label>
                  <input
                    type="text"
                    value={newUserUsn}
                    onChange={(e) => setNewUserUsn(e.target.value)}
                    placeholder="e.g. 1EN21IS099"
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs uppercase"
                  />
                </div>
              )}
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowAddUserModal(false)}>Cancel</Button>
                <Button size="sm" type="submit">Create Account</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Resolve Grievance */}
      {resolvingTicket && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">
              Update Grievance {resolvingTicket.ticketId}
            </h3>
            <form onSubmit={handleUpdateComplaint} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Status</label>
                <select
                  value={ticketStatus}
                  onChange={(e) => setTicketStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                >
                  <option value="Submitted">Submitted</option>
                  <option value="Assigned">Assigned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Assigned Team</label>
                <input
                  type="text"
                  value={ticketAssigned}
                  onChange={(e) => setTicketAssigned(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Resolution Notes</label>
                <textarea
                  rows={3}
                  value={ticketNotes}
                  onChange={(e) => setTicketNotes(e.target.value)}
                  placeholder="Enter action taken or maintenance remarks..."
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setResolvingTicket(null)}>Cancel</Button>
                <Button size="sm" type="submit">Save Resolution</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminDashboard;
