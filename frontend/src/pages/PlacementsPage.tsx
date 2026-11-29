import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { Briefcase, TrendingUp, Award, Building, CheckCircle, Calendar, ArrowRight, DollarSign } from 'lucide-react';
import api from '../services/api';
import { JobItem } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

export const PlacementsPage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [resumeUrl, setResumeUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, statsRes] = await Promise.all([
          api.get('/placements/jobs'),
          api.get('/placements/analytics'),
        ]);
        setJobs(jobsRes.data.data || []);
        setAnalytics(statsRes.data.data || {});
      } catch (err) {
        console.error('Failed to load placement data', err);
      }
    };
    fetchData();
  }, []);

  const handleApply = async () => {
    if (!user) {
      addToast('warning', 'Login Required', 'Please log in as a student to apply for placement drives.');
      return;
    }
    if (!selectedJob) return;

    setIsSubmitting(true);
    try {
      await api.post('/placements/jobs/apply', {
        jobId: selectedJob._id,
        resumeUrl: resumeUrl || 'https://edunexus.edu/resumes/default-resume.pdf',
      });
      addToast('success', 'Application Submitted', `Applied for ${selectedJob.role} at ${selectedJob.companyName}!`);
      setIsApplyModalOpen(false);
    } catch (err: any) {
      addToast('error', 'Application Failed', err.response?.data?.message || 'Prerequisites not met.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-10 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 dark:border-zinc-800 pb-8">
        <div className="max-w-3xl space-y-3">
          <Badge variant="primary">Campus Placements & Corporate Relations • BEC Bagalkote</Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Where Ambition Meets Global Industry
          </h1>
          <p className="text-slate-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed text-justify-clean">
            Basaveshwar Engineering College has maintained an unblemished placement track record for six decades.
            Backed by our autonomous curriculum, industry-sponsored incubation labs, and rigorous soft-skills bootcamps,
            over 150 multinational corporations recruit directly from our 93-acre Vidyagiri campus annually.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link to="/campus-map" className="inline-block">
            <Button variant="outline" className="border-red-500 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40">
              📍 Training & Placement Cell Map
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        <Card className="p-6 text-center border-t-4 border-t-red-500 shadow-sm hover:shadow-md transition-shadow">
          <TrendingUp className="w-8 h-8 text-red-500 mx-auto mb-2" />
          <h3 className="text-3xl font-black text-slate-900 dark:text-white">
            {analytics?.highestPackage || '₹48.0 LPA'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-semibold mt-1">Highest Package (Atlassian / Microsoft)</p>
        </Card>
        <Card className="p-6 text-center border-t-4 border-t-sky-500 shadow-sm hover:shadow-md transition-shadow">
          <Award className="w-8 h-8 text-sky-500 mx-auto mb-2" />
          <h3 className="text-3xl font-black text-slate-900 dark:text-white">
            {analytics?.averagePackage || '₹9.4 LPA'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-semibold mt-1">Average CTC Across All Branches</p>
        </Card>
        <Card className="p-6 text-center border-t-4 border-t-emerald-500 shadow-sm hover:shadow-md transition-shadow">
          <Building className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
          <h3 className="text-3xl font-black text-slate-900 dark:text-white">
            {analytics?.totalCompanies || 154}+
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-semibold mt-1">Visiting Corporate Partners</p>
        </Card>
        <Card className="p-6 text-center border-t-4 border-t-amber-500 shadow-sm hover:shadow-md transition-shadow">
          <Briefcase className="w-8 h-8 text-amber-500 mx-auto mb-2" />
          <h3 className="text-3xl font-black text-slate-900 dark:text-white">
            {analytics?.placementPercentage || '96.4%'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 font-semibold mt-1">Placement Success Ratio</p>
        </Card>
      </div>

      {/* Salary Tiers Showcase */}
      <div className="space-y-4">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Campus Recruitment Tiers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-red-500/10 via-rose-500/5 to-transparent border border-red-500/30">
            <span className="px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-black uppercase tracking-wider">
              Super Dream Tier
            </span>
            <h4 className="text-2xl font-black text-slate-900 dark:text-white mt-3">₹25.0 - ₹48.0 LPA</h4>
            <p className="text-xs text-slate-600 dark:text-zinc-300 mt-2 text-justify-clean">
              Exclusive R&D roles in distributed cloud systems, AI/ML compilers, algorithmic trading, and autonomous systems.
            </p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {['Amazon', 'Microsoft', 'Atlassian', 'Cisco', 'Adobe'].map((comp, idx) => (
                <span key={idx} className="text-[11px] px-2 py-0.5 rounded bg-white dark:bg-zinc-800 font-semibold border border-red-200 dark:border-zinc-700">
                  {comp}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-sky-500/10 via-blue-500/5 to-transparent border border-sky-500/30">
            <span className="px-3 py-1 rounded-full bg-sky-600 text-white text-[11px] font-black uppercase tracking-wider">
              Dream Tier
            </span>
            <h4 className="text-2xl font-black text-slate-900 dark:text-white mt-3">₹12.0 - ₹24.0 LPA</h4>
            <p className="text-xs text-slate-600 dark:text-zinc-300 mt-2 text-justify-clean">
              Specialist engineering positions in full-stack architecture, DevOps, embedded automotive firmware, and enterprise analytics.
            </p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {['Oracle', 'SAP Labs', 'Bosch', 'Juniper', 'Robert Bosch'].map((comp, idx) => (
                <span key={idx} className="text-[11px] px-2 py-0.5 rounded bg-white dark:bg-zinc-800 font-semibold border border-sky-200 dark:border-zinc-700">
                  {comp}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/30">
            <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-black uppercase tracking-wider">
              Star Campus Tier
            </span>
            <h4 className="text-2xl font-black text-slate-900 dark:text-white mt-3">₹6.5 - ₹11.5 LPA</h4>
            <p className="text-xs text-slate-600 dark:text-zinc-300 mt-2 text-justify-clean">
              Accelerated high-growth tech associate programs, systems engineering, digital infrastructure, and consulting.
            </p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {['TCS Digital', 'Infosys PP', 'Cognizant Elevate', 'Wipro Turbo'].map((comp, idx) => (
                <span key={idx} className="text-[11px] px-2 py-0.5 rounded bg-white dark:bg-zinc-800 font-semibold border border-emerald-200 dark:border-zinc-700">
                  {comp}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Active Job Opportunities */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Active Placement Drives & Campus Interviews</h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400">Explore open full-time offers and internships currently accepting online applications from eligible students.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job) => (
            <Card key={job._id} hover className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
                      <img src={job.companyLogo} alt={job.companyName} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">{job.role}</h3>
                      <p className="text-xs text-slate-500">{job.companyName} • {job.location}</p>
                    </div>
                  </div>
                  <Badge variant="success">₹{job.packageLPA} LPA</Badge>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                  {job.jobDescription}
                </p>

                <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
                  <div className="flex justify-between">
                    <span>Prerequisites:</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-200">
                      Min CGPA: {job.minCgpa} • Backlogs: {job.maxBacklogs}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Eligible Branches:</span>
                    <span className="font-semibold text-brand-600 dark:text-brand-400">
                      {job.eligibleDepartments?.join(', ')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Application Deadline:</span>
                    <span className="font-semibold text-rose-600 dark:text-rose-400">{job.deadline}</span>
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800">
                <Button
                  onClick={() => {
                    setSelectedJob(job);
                    setIsApplyModalOpen(true);
                  }}
                  className="w-full"
                  size="sm"
                >
                  Apply For Placement Drive
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Apply Modal */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title={selectedJob ? `Apply: ${selectedJob.role}` : 'Job Application'}
      >
        {selectedJob && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-sm space-y-1">
              <p className="font-bold text-slate-900 dark:text-slate-100">{selectedJob.companyName}</p>
              <p className="text-slate-500 text-xs">Offered Package: ₹{selectedJob.packageLPA} LPA</p>
              <p className="text-slate-500 text-xs">Required Minimum CGPA: {selectedJob.minCgpa}</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Student USN / Identification
              </label>
              <input
                type="text"
                disabled
                value={user?.usn || '1EN21IS045'}
                className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Portfolio / Resume Link (PDF or Cloud URL)
              </label>
              <input
                type="url"
                value={resumeUrl}
                onChange={(e) => setResumeUrl(e.target.value)}
                placeholder="https://drive.google.com/file/... or GitHub"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-3">
              <Button variant="ghost" onClick={() => setIsApplyModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleApply} isLoading={isSubmitting}>
                Confirm Application
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
