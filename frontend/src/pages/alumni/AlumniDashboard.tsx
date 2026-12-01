import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../../services/api';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import {
  GraduationCap,
  Briefcase,
  Users,
  Award,
  Globe,
  Calendar,
  Send,
  CheckCircle2,
  Clock,
  HeartHandshake,
  ExternalLink,
  Plus,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';

export const AlumniDashboard: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const location = useLocation();

  const getTabFromPath = (): 'mentorship' | 'jobs' | 'events' | 'giving' => {
    if (location.pathname.includes('/referrals')) return 'jobs';
    return 'mentorship';
  };

  const [activeTab, setActiveTab] = useState<'mentorship' | 'jobs' | 'events' | 'giving'>(getTabFromPath());

  useEffect(() => {
    if (location.pathname.includes('/referrals')) setActiveTab('jobs');
    else if (location.pathname.includes('/mentorship')) setActiveTab('mentorship');
  }, [location.pathname]);

  // Mentorship requests state
  const [mentorshipRequests, setMentorshipRequests] = useState([
    {
      id: 1,
      studentName: 'Rahul Sharma',
      usn: '1EN21IS045',
      branch: 'Information Science & Engineering',
      semester: '6th Semester',
      topic: 'Transitioning from College to High-Scale Backend Engineering at Google',
      requestedDate: '24 Nov 2026, 6:00 PM IST',
      status: 'Pending',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    },
    {
      id: 2,
      studentName: 'Ananya Rao',
      usn: '1EN21CS018',
      branch: 'Computer Science & Engineering',
      semester: '8th Semester',
      topic: 'Guidance on Distributed Systems & MS in Computer Science in USA',
      requestedDate: '26 Nov 2026, 7:30 PM IST',
      status: 'Pending',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    },
    {
      id: 3,
      studentName: 'Varun Nair',
      usn: '1EN22EC032',
      branch: 'Electronics & Communication',
      semester: '4th Semester',
      topic: 'Embedded AI and Edge Computing Career Roadmap',
      requestedDate: '28 Nov 2026, 5:00 PM IST',
      status: 'Accepted',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    },
  ]);

  // Job referral posts
  const [referralJobs, setReferralJobs] = useState([
    {
      id: 1,
      title: 'Software Development Engineer II (Backend / Go)',
      company: 'Google Cloud Platform',
      location: 'Bengaluru / Hybrid',
      batchEligible: '2024, 2025, 2026 graduates',
      deadline: '15 Dec 2026',
      applicantsCount: 14,
    },
    {
      id: 2,
      title: 'Systems & Distributed Storage Intern',
      company: 'Google',
      location: 'Hyderabad, India',
      batchEligible: '2027 graduates (Pre-final year)',
      deadline: '20 Dec 2026',
      applicantsCount: 38,
    },
    {
      id: 3,
      title: 'Site Reliability & Infrastructure Specialist',
      company: 'Datadog / Partner Tech',
      location: 'Remote',
      batchEligible: '2024, 2025 graduates',
      deadline: '30 Nov 2026',
      applicantsCount: 9,
    },
  ]);

  const [showPostJobModal, setShowPostJobModal] = useState(false);
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newJobCompany, setNewJobCompany] = useState('');
  const [newJobLocation, setNewJobLocation] = useState('');

  useEffect(() => {
    Promise.all([
      api.get('/alumni/mentorship').catch(() => null),
      api.get('/alumni/referrals').catch(() => null),
    ]).then(([mRes, rRes]) => {
      if (mRes?.data?.data?.length) setMentorshipRequests(mRes.data.data);
      if (rRes?.data?.data?.length) setReferralJobs(rRes.data.data);
    });
  }, []);

  const handleAcceptRequest = async (id: number, studentName: string) => {
    try {
      await api.patch(`/alumni/mentorship/${id}`, { status: 'Accepted' });
    } catch {}
    setMentorshipRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: 'Accepted' } : req))
    );
    addToast('success', 'Mentorship Accepted', `Meeting link sent to ${studentName}`);
  };

  const handleDeclineRequest = async (id: number) => {
    try {
      await api.patch(`/alumni/mentorship/${id}`, { status: 'Declined' });
    } catch {}
    setMentorshipRequests((prev) => prev.filter((req) => req.id !== id));
    addToast('info', 'Request Declined', 'Mentorship inquiry removed.');
  };

  const handleCreateReferral = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJobTitle || !newJobCompany) {
      addToast('error', 'Incomplete Details', 'Please provide job role and company name.');
      return;
    }
    try {
      const res = await api.post('/alumni/referrals', {
        title: newJobTitle,
        company: newJobCompany,
        location: newJobLocation || 'Bengaluru, India',
      });
      setReferralJobs([res.data.data, ...referralJobs]);
    } catch {
      const created = {
        id: Date.now(),
        title: newJobTitle,
        company: newJobCompany,
        location: newJobLocation || 'Bengaluru, India',
        batchEligible: '2025, 2026 Graduating Batches',
        deadline: '31 Dec 2026',
        applicantsCount: 0,
      };
      setReferralJobs([created, ...referralJobs]);
    }
    setShowPostJobModal(false);
    setNewJobTitle('');
    setNewJobCompany('');
    setNewJobLocation('');
    addToast('success', 'Referral Posted', 'New alumni job opening is now live for students.');
  };

  return (
    <div className="w-full space-y-6">
      {/* Alumni Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 text-white shadow-3d-pink border border-pink-200/35">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-white text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>BEC Alumni Association (BECAA) • Class of 2018</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome Back, {user?.name || 'Priyanka Sundaram'}!
            </h1>
            <p className="text-pink-50/95 text-sm max-w-2xl leading-relaxed">
              Senior Staff Software Engineer @ Google • B.E. Information Science & Engineering.
              Thank you for mentoring current students and empowering the next generation of engineers.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              size="sm"
              variant="secondary"
              className="bg-white/15 hover:bg-white/25 text-white border-white/30"
              onClick={() => setActiveTab('giving')}
            >
              <HeartHandshake className="w-4 h-4 mr-1.5 text-pink-200" />
              Contribute to Fund
            </Button>
            <Button
              size="sm"
              variant="pink"
              className="font-bold"
              onClick={() => setShowPostJobModal(true)}
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Post Job Referral
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 border-l-4 border-l-sky-500 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
              Global Alumni
            </span>
            <div className="p-2 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-pink-500 dark:text-pink-300">
              <Globe className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 dark:text-white">18,500+</div>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Across 42 countries worldwide</p>
          </div>
        </Card>

        <Card className="p-5 border-l-4 border-l-emerald-500 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
              Active Mentors
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 dark:text-white">420+</div>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Guiding 2,100+ current students</p>
          </div>
        </Card>

        <Card className="p-5 border-l-4 border-l-red-500 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
              Referrals Shared
            </span>
            <div className="p-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-pink-600 dark:text-pink-300">
              <Briefcase className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 dark:text-white">1,280+</div>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Placements via alumni network</p>
          </div>
        </Card>

        <Card className="p-5 border-l-4 border-l-amber-500 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
              Alumni Fund
            </span>
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 dark:text-white">₹45.2 Lakh</div>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Scholarships & incubation grants</p>
          </div>
        </Card>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-zinc-800 pb-2">
        <button
          onClick={() => setActiveTab('mentorship')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'mentorship'
              ? 'bg-sky-500 text-white shadow-xs'
              : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900'
          }`}
        >
          🎓 Mentorship Requests ({mentorshipRequests.filter((r) => r.status === 'Pending').length})
        </button>
        <button
          onClick={() => setActiveTab('jobs')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'jobs'
              ? 'bg-sky-500 text-white shadow-xs'
              : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900'
          }`}
        >
          💼 Job Referrals Board ({referralJobs.length})
        </button>
        <button
          onClick={() => setActiveTab('events')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'events'
              ? 'bg-sky-500 text-white shadow-xs'
              : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900'
          }`}
        >
          🏛️ Alumni Sammelana & Meets
        </button>
        <button
          onClick={() => setActiveTab('giving')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'giving'
              ? 'bg-sky-500 text-white shadow-xs'
              : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900'
          }`}
        >
          ❤️ Campus Giving & Scholarships
        </button>
      </div>

      {/* Tab 1: Mentorship Requests */}
      {activeTab === 'mentorship' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Student 1-on-1 Guidance Requests
            </h2>
            <Badge variant="primary">3 Total Sessions</Badge>
          </div>

          <div className="grid gap-4">
            {mentorshipRequests.map((req) => (
              <Card key={req.id} className="p-5 hover:border-sky-300 dark:hover:border-sky-800 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={req.avatar}
                      alt={req.studentName}
                      className="w-12 h-12 rounded-2xl object-cover border border-slate-200 dark:border-zinc-800 shadow-2xs"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {req.studentName}
                        </h3>
                        <Badge variant="neutral" size="sm">
                          {req.usn}
                        </Badge>
                        <Badge
                          variant={req.status === 'Accepted' ? 'success' : 'warning'}
                          size="sm"
                        >
                          {req.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-zinc-400">
                        {req.branch} • {req.semester}
                      </p>
                      <p className="text-xs font-semibold text-slate-700 dark:text-zinc-200 pt-1">
                        Topic: <span className="text-pink-500 dark:text-pink-300">"{req.topic}"</span>
                      </p>
                      <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-zinc-400 pt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          Proposed: {req.requestedDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:self-center">
                    {req.status === 'Pending' ? (
                      <>
                        <Button
                          size="sm"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white"
                          onClick={() => handleAcceptRequest(req.id, req.studentName)}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                          Accept & Schedule
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                          onClick={() => handleDeclineRequest(req.id)}
                        >
                          Decline
                        </Button>
                      </>
                    ) : (
                      <Button size="sm" variant="outline" className="border-emerald-500 text-emerald-600">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                        Google Meet Confirmed
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Job Referrals Board */}
      {activeTab === 'jobs' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Referrals Shared by You
            </h2>
            <Button size="sm" onClick={() => setShowPostJobModal(true)}>
              <Plus className="w-4 h-4 mr-1" />
              Post New Referral
            </Button>
          </div>

          <div className="grid gap-4">
            {referralJobs.map((job) => (
              <Card key={job.id} className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{job.title}</h3>
                      <Badge variant="primary" size="sm">
                        {job.company}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      Location: {job.location} • Target: {job.batchEligible}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                      Application Deadline: <span className="font-semibold text-red-500">{job.deadline}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-pink-500 dark:text-pink-300">
                        {job.applicantsCount}
                      </span>
                      <p className="text-[10px] text-slate-500 dark:text-zinc-400">Resumes Submitted</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Review Resumes
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Alumni Events */}
      {activeTab === 'events' && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-red-600" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                BEC Global Alumni Sammelana 2026
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
              Join 1,500+ proud BECians on the historic 93-acre Bagalkot campus for the 63rd Annual
              Alumni Convention. Keynote addresses, department laboratory tours, cultural evening, and
              distinguished alumni honors.
            </p>
            <div className="space-y-1 text-xs text-slate-500 dark:text-zinc-400">
              <p>📅 Date: 19th & 20th December 2026</p>
              <p>📍 Venue: BEC Open Air Theatre & Golden Jubilee Auditorium</p>
              <p>🎟️ Registration: Open for all batches (1963 - 2025)</p>
            </div>
            <Button
              className="w-full bg-pink-500 hover:bg-pink-600 text-white"
              onClick={() => addToast('success', 'RSVP Confirmed', 'You are registered for Sammelana 2026!')}
            >
              RSVP for Convention
            </Button>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-sky-600" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Regional Chapters & Meetups
              </h3>
            </div>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Bengaluru Chapter</h4>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">Next Meet: 12 Dec 2026 @ Koramangala Club</p>
                </div>
                <Badge variant="neutral" size="sm">4,200 Members</Badge>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Silicon Valley Chapter (USA)</h4>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">Annual Gala: 18 Jan 2027 @ San Jose, CA</p>
                </div>
                <Badge variant="neutral" size="sm">850 Members</Badge>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Pune & Hyderabad Chapters</h4>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">Quarterly Tech Mixer: Dec 2026</p>
                </div>
                <Badge variant="neutral" size="sm">1,600 Members</Badge>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Tab 4: Giving & Scholarships */}
      {activeTab === 'giving' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-5 border-t-4 border-t-emerald-500 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Rural Meritorious Scholarship</h4>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                Full-tuition scholarships for underprivileged students from North Karnataka rural schools admitted via CET.
              </p>
              <div className="text-xs font-bold text-emerald-600">Fund Target: ₹25,00,000 (84% Achieved)</div>
              <Button
                size="sm"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                onClick={() => addToast('success', 'Pledge Recorded', 'Thank you for supporting rural students!')}
              >
                Pledge ₹10,000
              </Button>
            </Card>

            <Card className="p-5 border-t-4 border-t-sky-500 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">BEC AI & Robotics Center</h4>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                Funding high-performance GPU server clusters and autonomous drone kits for interdisciplinary student research.
              </p>
              <div className="text-xs font-bold text-sky-600">Fund Target: ₹40,00,000 (62% Achieved)</div>
              <Button
                size="sm"
                className="w-full bg-pink-400 hover:bg-pink-500 text-white"
                onClick={() => addToast('success', 'Pledge Recorded', 'Thank you for modernizing campus labs!')}
              >
                Pledge ₹25,000
              </Button>
            </Card>

            <Card className="p-5 border-t-4 border-t-red-500 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Student Hackathon & Travel Grants</h4>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                Covering flights, accommodation, and registration fees for BEC teams competing in national and global hackathons.
              </p>
              <div className="text-xs font-bold text-red-600">Fund Target: ₹10,00,000 (92% Achieved)</div>
              <Button
                size="sm"
                className="w-full bg-pink-500 hover:bg-pink-600 text-white"
                onClick={() => addToast('success', 'Pledge Recorded', 'Thank you for empowering hackathon winners!')}
              >
                Pledge ₹5,000
              </Button>
            </Card>
          </div>
        </div>
      )}

      {/* Modal: Post New Job Referral */}
      {showPostJobModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Post Alumni Referral</h3>
            <form onSubmit={handleCreateReferral} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">
                  Job Role / Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Associate Software Engineer"
                  value={newJobTitle}
                  onChange={(e) => setNewJobTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">
                  Company / Organization
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Google, Microsoft, Infosys"
                  value={newJobCompany}
                  onChange={(e) => setNewJobCompany(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. Bengaluru, Hyderabad, Remote"
                  value={newJobLocation}
                  onChange={(e) => setNewJobLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowPostJobModal(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit">
                  Publish Referral
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
