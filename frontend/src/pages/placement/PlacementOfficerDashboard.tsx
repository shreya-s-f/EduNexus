import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import {
  Briefcase,
  TrendingUp,
  Users,
  Building,
  Plus,
  Trash2,
  ExternalLink,
  Search,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import api from '../../services/api';
import { useNotification } from '../../contexts/NotificationContext';

type PlacementTab = 'hub' | 'drives' | 'applications';

export const PlacementOfficerDashboard: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToast } = useNotification();

  const getTabFromPath = (): PlacementTab => {
    if (location.pathname.includes('/drives')) return 'drives';
    if (location.pathname.includes('/applications')) return 'applications';
    return 'hub';
  };

  const [activeTab, setActiveTab] = useState<PlacementTab>(getTabFromPath());
  const [jobs, setJobs] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [isAddJobModalOpen, setIsAddJobModalOpen] = useState(false);

  // Filters
  const [appSearch, setAppSearch] = useState('');
  const [appStatusFilter, setAppStatusFilter] = useState('ALL');

  // New job state
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [packageLPA, setPackageLPA] = useState('14');
  const [locationStr, setLocationStr] = useState('Bengaluru');
  const [minCgpa, setMinCgpa] = useState('7.5');
  const [deadline, setDeadline] = useState('2026-12-28');
  const [jobDescription, setJobDescription] = useState('');

  useEffect(() => {
    setActiveTab(getTabFromPath());
  }, [location.pathname]);

  const fetchPlacementData = async () => {
    try {
      const [jobsRes, statsRes, appsRes] = await Promise.all([
        api.get('/placements/jobs').catch(() => null),
        api.get('/placements/analytics').catch(() => null),
        api.get('/placements/applications').catch(() => null),
      ]);
      if (jobsRes?.data?.data) setJobs(jobsRes.data.data);
      if (statsRes?.data?.data) setAnalytics(statsRes.data.data);
      if (appsRes?.data?.data) setApplications(appsRes.data.data);
    } catch (err) {
      console.error('Failed to load placement data', err);
    }
  };

  useEffect(() => {
    fetchPlacementData();
  }, []);

  const handleTabSwitch = (tab: PlacementTab) => {
    setActiveTab(tab);
    if (tab === 'hub') navigate('/placement/dashboard');
    if (tab === 'drives') navigate('/placement/drives');
    if (tab === 'applications') navigate('/placement/applications');
  };

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !role.trim()) return;
    try {
      const res = await api.post('/placements/jobs', {
        companyName: companyName.trim(),
        role: role.trim(),
        packageLPA: Number(packageLPA),
        location: locationStr,
        minCgpa: Number(minCgpa),
        deadline,
        jobDescription,
      });
      setJobs((prev) => [res.data.data, ...prev]);
      setIsAddJobModalOpen(false);
      addToast('success', 'Placement Drive Published', `${companyName} (${role}) is now open for eligible students!`);
      setCompanyName('');
      setRole('');
      setJobDescription('');
    } catch (err: any) {
      addToast('error', 'Failed', err.response?.data?.message || 'Could not publish drive.');
    }
  };

  const handleDeleteJob = async (id: string, company: string) => {
    try {
      await api.delete(`/placements/jobs/${id}`);
      setJobs((prev) => prev.filter((j) => j._id !== id));
      addToast('info', 'Drive Closed', `Removed ${company} drive.`);
    } catch (err) {
      addToast('error', 'Failed', 'Could not remove drive.');
    }
  };

  const handleUpdateAppStatus = async (id: string, status: string, name: string) => {
    try {
      await api.patch(`/placements/applications/${id}`, { status });
      setApplications((prev) => prev.map((a) => (a._id === id ? { ...a, status } : a)));
      addToast('success', 'Status Updated', `${name}'s application marked as ${status}.`);
    } catch (err) {
      addToast('error', 'Failed', 'Could not update application status.');
    }
  };

  const filteredApps = applications.filter((a) => {
    const matchesStatus = appStatusFilter === 'ALL' || a.status === appStatusFilter;
    const q = appSearch.toLowerCase();
    const matchesQuery =
      !q ||
      a.studentName?.toLowerCase().includes(q) ||
      a.studentUsn?.toLowerCase().includes(q) ||
      a.companyName?.toLowerCase().includes(q) ||
      a.jobRole?.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="w-full space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-pink-200/35">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Training & Placement Directorate • BEC Bagalkote</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Placement Officer Command Hub</h1>
          <p className="text-xs sm:text-sm text-pink-50/90">
            Coordinate corporate recruitment drives, shortlist student applicants, and track placement offers across all branches.
          </p>
        </div>

        <Button size="sm" variant="pink" onClick={() => setIsAddJobModalOpen(true)} className="font-bold shrink-0">
          <Plus className="w-4 h-4 mr-1.5" />
          Launch New Drive
        </Button>
      </div>

      {/* Tab Switcher */}
      <div className="flex flex-wrap items-center gap-2 p-2 rounded-2xl glass-panel">
        {[
          { id: 'hub', label: 'Placement Hub & Analytics', icon: TrendingUp },
          { id: 'drives', label: `Placement Drives (${jobs.length})`, icon: Briefcase },
          { id: 'applications', label: `Student Applications (${applications.length})`, icon: Users },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabSwitch(tab.id as PlacementTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isActive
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

      {/* TAB 1: HUB & ANALYTICS */}
      {activeTab === 'hub' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-5 text-center border-l-4 border-l-pink-500">
              <Building className="w-6 h-6 text-pink-500 mx-auto mb-2" />
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{analytics?.totalCompanies || 154}+</h3>
              <p className="text-xs text-zinc-500 mt-1">Visiting Companies</p>
            </Card>
            <Card className="p-5 text-center border-l-4 border-l-emerald-500">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{analytics?.studentsPlaced || 620}</h3>
              <p className="text-xs text-zinc-500 mt-1">Students Placed</p>
            </Card>
            <Card className="p-5 text-center border-l-4 border-l-zinc-900 dark:border-l-pink-300">
              <TrendingUp className="w-6 h-6 text-zinc-900 dark:text-pink-300 mx-auto mb-2" />
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{analytics?.highestPackage || '₹48.0 LPA'}</h3>
              <p className="text-xs text-zinc-500 mt-1">Highest Package</p>
            </Card>
            <Card className="p-5 text-center border-l-4 border-l-pink-400">
              <Briefcase className="w-6 h-6 text-pink-400 mx-auto mb-2" />
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{analytics?.placementPercentage || '96.4%'}</h3>
              <p className="text-xs text-zinc-500 mt-1">Placement Ratio</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 space-y-4">
              <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">Top Campus Recruiters</h3>
              <div className="space-y-2.5">
                {(analytics?.topRecruiters || []).map((rec: any, idx: number) => (
                  <div key={idx} className="p-3 rounded-xl bg-pink-50/50 dark:bg-zinc-950 border border-pink-200/60 dark:border-zinc-800 flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-900 dark:text-white">{rec.name}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="neutral" size="sm">{rec.offers} Offers</Badge>
                      <Badge variant="primary" size="sm">{rec.highestPackage}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">Package Tier Distribution</h3>
              <div className="space-y-3">
                {(analytics?.packageDistribution || []).map((tier: any, idx: number) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-zinc-700 dark:text-zinc-300">{tier.tier}</span>
                      <span className="text-pink-600 dark:text-pink-300 font-bold">{tier.count} Offers</span>
                    </div>
                    <div className="h-2 rounded-full bg-pink-100 dark:bg-zinc-900 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-400 to-pink-500 rounded-full"
                        style={{ width: `${Math.min(100, Math.round((tier.count / 280) * 100))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 2: PLACEMENT DRIVES MANAGEMENT */}
      {activeTab === 'drives' && (
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-pink-100 dark:border-zinc-800 pb-4">
            <div>
              <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">Active Corporate Recruitment Drives</h3>
              <p className="text-xs text-zinc-500">All drives created here are immediately visible to eligible students.</p>
            </div>
            <Button size="sm" onClick={() => setIsAddJobModalOpen(true)}>
              <Plus className="w-3.5 h-3.5 mr-1" />
              Add Drive
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {jobs.map((job) => (
              <div key={job._id} className="p-4 rounded-2xl border border-pink-200/70 dark:border-zinc-800 bg-white/75 dark:bg-zinc-950 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-pink-600 dark:text-pink-300">{job.companyName}</p>
                    <h4 className="font-extrabold text-sm text-zinc-900 dark:text-white">{job.role}</h4>
                    <p className="text-[11px] text-zinc-500 mt-0.5">{job.location} • Min CGPA: {job.minCgpa} • Deadline: {job.deadline}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant="success" size="sm">₹{job.packageLPA} LPA</Badge>
                    <button
                      onClick={() => handleDeleteJob(job._id, job.companyName)}
                      className="p-1.5 rounded-lg text-pink-600 hover:bg-pink-50 dark:hover:bg-zinc-900"
                      title="Close Drive"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-pink-100 dark:border-zinc-800 text-xs">
                  <span className="text-zinc-500">Applicants: <strong>{job.applicantsCount || 0}</strong></span>
                  <Badge variant="primary" size="sm">{job.status || 'Open'}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* TAB 3: STUDENT APPLICATIONS TRACKER */}
      {activeTab === 'applications' && (
        <Card className="p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-pink-100 dark:border-zinc-800 pb-4">
            <div>
              <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">Student Placement Applications</h3>
              <p className="text-xs text-zinc-500">Review resumes, shortlist candidates, schedule interviews, and issue selections.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-pink-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={appSearch}
                  onChange={(e) => setAppSearch(e.target.value)}
                  placeholder="Search USN, student, company..."
                  className="pl-8 pr-3 py-1.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <select
                value={appStatusFilter}
                onChange={(e) => setAppStatusFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
              >
                <option value="ALL">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interview Scheduled">Interview Scheduled</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="border border-pink-200/70 dark:border-zinc-800 rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-pink-50/70 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 font-semibold border-b border-pink-200/60 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Student & USN</th>
                  <th className="py-3 px-4">Dept & CGPA</th>
                  <th className="py-3 px-4">Company & Role</th>
                  <th className="py-3 px-4">Resume</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Update Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-100 dark:divide-zinc-800">
                {filteredApps.map((app) => (
                  <tr key={app._id} className="hover:bg-pink-50/40 dark:hover:bg-zinc-900/60">
                    <td className="py-3 px-4">
                      <p className="font-bold text-zinc-900 dark:text-white">{app.studentName}</p>
                      <p className="font-mono text-[11px] text-pink-600 dark:text-pink-300">{app.studentUsn}</p>
                    </td>
                    <td className="py-3 px-4 text-zinc-600 dark:text-zinc-300">
                      {app.studentDepartment} • <strong>{app.studentCgpa}</strong>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-bold text-zinc-900 dark:text-white">{app.companyName}</p>
                      <p className="text-[11px] text-zinc-500">{app.jobRole}</p>
                    </td>
                    <td className="py-3 px-4">
                      <a href={app.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-pink-600 dark:text-pink-300 font-semibold hover:underline">
                        <ExternalLink className="w-3 h-3" /> CV
                      </a>
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant={
                          app.status === 'Selected'
                            ? 'success'
                            : app.status === 'Rejected'
                            ? 'danger'
                            : app.status === 'Shortlisted' || app.status === 'Interview Scheduled'
                            ? 'primary'
                            : 'neutral'
                        }
                        size="sm"
                      >
                        {app.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <select
                        value={app.status}
                        onChange={(e) => handleUpdateAppStatus(app._id, e.target.value, app.studentName)}
                        className="px-2.5 py-1 rounded-lg border border-pink-200 dark:border-zinc-700 bg-white dark:bg-black text-[11px] font-semibold"
                      >
                        <option value="Applied">Applied</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Interview Scheduled">Interview Scheduled</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Add Placement Drive Modal */}
      <Modal
        isOpen={isAddJobModalOpen}
        onClose={() => setIsAddJobModalOpen(false)}
        title="Launch New Campus Placement Drive"
      >
        <form onSubmit={handleCreateJob} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Company Name *</label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Atlassian"
                className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Job Role *</label>
              <input
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Software Engineer"
                className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">CTC (LPA)</label>
              <input
                type="number"
                step="0.5"
                value={packageLPA}
                onChange={(e) => setPackageLPA(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Min CGPA</label>
              <input
                type="number"
                step="0.1"
                value={minCgpa}
                onChange={(e) => setMinCgpa(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Deadline</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Location</label>
            <input
              type="text"
              value={locationStr}
              onChange={(e) => setLocationStr(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Job Description</label>
            <textarea
              rows={3}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Role responsibilities & interview rounds..."
              className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" size="sm" type="button" onClick={() => setIsAddJobModalOpen(false)}>Cancel</Button>
            <Button size="sm" type="submit">Publish Drive</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default PlacementOfficerDashboard;
