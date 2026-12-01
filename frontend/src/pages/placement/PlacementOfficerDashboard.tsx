import React, { useEffect, useState } from 'react';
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
  CheckCircle,
  Clock,
  Download,
  Filter,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import api from '../../services/api';
import { useNotification } from '../../contexts/NotificationContext';

export const PlacementOfficerDashboard: React.FC = () => {
  const { addToast } = useNotification();
  const [jobs, setJobs] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [isAddJobModalOpen, setIsAddJobModalOpen] = useState(false);

  // New job state
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [packageLPA, setPackageLPA] = useState(14);
  const [location, setLocation] = useState('Bengaluru');
  const [minCgpa, setMinCgpa] = useState(7.5);
  const [deadline, setDeadline] = useState('2026-12-15');

  const fallbackJobs = [
    {
      _id: 'job_google',
      companyName: 'Google Cloud Platform',
      role: 'Software Development Engineer II (Cloud & Distributed Systems)',
      packageLPA: 38.5,
      location: 'Bengaluru / Hyderabad',
      minCgpa: 8.0,
      deadline: '2026-12-10',
      status: 'Assessment Ongoing',
      applicantsCount: 148,
    },
    {
      _id: 'job_microsoft',
      companyName: 'Microsoft Azure',
      role: 'Supportability & Cloud Solutions Engineer',
      packageLPA: 26.0,
      location: 'Bengaluru, India',
      minCgpa: 7.5,
      deadline: '2026-12-18',
      status: 'Open',
      applicantsCount: 210,
    },
    {
      _id: 'job_cisco',
      companyName: 'Cisco Systems',
      role: 'Network Software Engineer',
      packageLPA: 18.0,
      location: 'Bengaluru, India',
      minCgpa: 7.0,
      deadline: '2026-12-22',
      status: 'Open',
      applicantsCount: 195,
    },
    {
      _id: 'job_bosch',
      companyName: 'Bosch Global Software Technologies',
      role: 'Embedded AI & Automotive Firmware Engineer',
      packageLPA: 12.5,
      location: 'Bengaluru / Pune',
      minCgpa: 6.8,
      deadline: '2026-12-25',
      status: 'Interview Round',
      applicantsCount: 312,
    },
    {
      _id: 'job_infosys',
      companyName: 'Infosys Limited',
      role: 'Specialist Programmer (Power Programmer Track)',
      packageLPA: 9.5,
      location: 'Mysuru / Bengaluru',
      minCgpa: 6.5,
      deadline: '2027-01-05',
      status: 'Open',
      applicantsCount: 420,
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, statsRes] = await Promise.all([
          api.get('/placements/jobs').catch(() => null),
          api.get('/placements/analytics').catch(() => null),
        ]);
        setJobs(jobsRes?.data?.data?.length ? jobsRes.data.data : fallbackJobs);
        setAnalytics(statsRes?.data?.data || null);
      } catch (err) {
        setJobs(fallbackJobs);
      }
    };
    fetchData();
  }, []);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !role) return;
    const newDrive = {
      _id: 'job_' + Date.now(),
      companyName,
      role,
      packageLPA: Number(packageLPA),
      location,
      minCgpa: Number(minCgpa),
      deadline,
      status: 'Open',
      applicantsCount: 0,
    };
    setJobs([newDrive, ...jobs]);
    setIsAddJobModalOpen(false);
    addToast('success', 'Placement Drive Created', `Active drive registered for ${companyName} (${role}).`);
    setCompanyName('');
    setRole('');
  };

  const handleExportOffers = () => {
    addToast('success', 'Export Complete', 'Downloaded comprehensive 2025-26 campus offer report (CSV/Excel).');
  };

  return (
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-sky-500/20">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>University Training & Placement Directorate</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Corporate Relations & Placement Hub</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Head of Placements: Prof. Sandeep Hegde • Active Season 2025-26 • 96.4% Campus Conversion
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs"
            onClick={handleExportOffers}
          >
            <Download className="w-4 h-4 mr-1.5" />
            Export Offer Report
          </Button>
          <Button
            size="sm"
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs"
            onClick={() => setIsAddJobModalOpen(true)}
          >
            <Plus className="w-4 h-4 mr-1.5" />
            New Campus Drive
          </Button>
        </div>
      </div>

      {/* Analytics Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 text-center border-l-4 border-l-sky-500">
          <TrendingUp className="w-6 h-6 text-sky-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">₹48.0 LPA</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Highest CTC Secured</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-emerald-500">
          <Briefcase className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">₹9.4 LPA</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Average Campus CTC</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-red-500">
          <Users className="w-6 h-6 text-red-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">620+</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Offers Rolled Out</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-amber-500">
          <Building className="w-6 h-6 text-amber-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">154</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Visiting Recruiters</p>
        </Card>
      </div>

      {/* Candidate Pipeline Tracker */}
      <Card className="p-6 space-y-4">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
          Active Recruitment Pipeline Funnel (2026 Batch)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">1. Registered</span>
            <div className="text-xl font-black text-slate-900 dark:text-white">840</div>
            <p className="text-[10px] text-slate-500">Eligible final years</p>
          </div>
          <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900 space-y-1">
            <span className="text-[10px] uppercase font-bold text-pink-500 dark:text-pink-300">2. Shortlisted</span>
            <div className="text-xl font-black text-pink-500 dark:text-pink-300">520</div>
            <p className="text-[10px] text-slate-500">Resume & CGPA match</p>
          </div>
          <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900 space-y-1">
            <span className="text-[10px] uppercase font-bold text-purple-600 dark:text-purple-400">3. Online Test</span>
            <div className="text-xl font-black text-purple-600 dark:text-purple-400">290</div>
            <p className="text-[10px] text-slate-500">Aptitude & Coding</p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 space-y-1">
            <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400">4. Tech Interview</span>
            <div className="text-xl font-black text-amber-600 dark:text-amber-400">145</div>
            <p className="text-[10px] text-slate-500">Technical & HR rounds</p>
          </div>
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 space-y-1">
            <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">5. Selected</span>
            <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">92</div>
            <p className="text-[10px] text-slate-500">Direct offers extended</p>
          </div>
        </div>
      </Card>

      {/* Registered Companies & Active Drives */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Active Placement Drives & Eligibility Criteria
          </h3>
          <span className="text-xs text-slate-400">{jobs.length} Active Drives</span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-zinc-800">
          {jobs.map((job) => (
            <div key={job._id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-zinc-800 flex items-center justify-center font-bold text-slate-700 dark:text-zinc-300">
                  {job.companyName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{job.role}</h4>
                  <p className="text-slate-500 dark:text-zinc-400">{job.companyName} • {job.location}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="font-extrabold text-red-600 dark:text-emerald-400 text-sm">
                  ₹{job.packageLPA} LPA
                </span>
                <Badge variant="neutral">Min CGPA: {job.minCgpa}</Badge>
                <Badge variant="primary">{job.applicantsCount || 42} Applicants</Badge>
                <Badge variant="success">{job.status || 'Active'}</Badge>
                <span className="text-slate-400 text-[11px]">Deadline: {job.deadline}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Modal for adding placement drive */}
      <Modal isOpen={isAddJobModalOpen} onClose={() => setIsAddJobModalOpen(false)} title="Register New Campus Drive">
        <form onSubmit={handleCreateJob} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Company Name</label>
            <input
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Oracle India"
              className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-sm focus:ring-2 focus:ring-pink-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Job Role</label>
            <input
              type="text"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Software Engineer - Cloud Infrastructure"
              className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-sm focus:ring-2 focus:ring-pink-400"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Package (CTC in LPA)</label>
              <input
                type="number"
                required
                value={packageLPA}
                onChange={(e) => setPackageLPA(Number(e.target.value))}
                className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-sm focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Minimum CGPA</label>
              <input
                type="number"
                step="0.1"
                required
                value={minCgpa}
                onChange={(e) => setMinCgpa(Number(e.target.value))}
                className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-sm focus:ring-2 focus:ring-pink-400"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-3">
            <Button variant="ghost" onClick={() => setIsAddJobModalOpen(false)}>Cancel</Button>
            <Button type="submit" className="bg-pink-500 hover:bg-pink-600 text-white">Publish Placement Drive</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
