import React, { useEffect, useState } from 'react';
import {
  FileText,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  Upload,
  Send,
  Sparkles,
  Award,
  BookOpen,
  Filter,
  Code,
  Github,
  Plus,
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card3D } from '../components/3d/Card3D';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import api from '../services/api';

interface AssignmentItem {
  _id: string;
  title: string;
  description: string;
  department: string;
  semester: number;
  subjectCode: string;
  subjectName: string;
  facultyName: string;
  facultyEmail: string;
  dueDate: string;
  totalMarks: number;
  instructions?: string;
}

interface SubmissionItem {
  _id?: string;
  assignmentId: string;
  assignmentTitle: string;
  subjectCode: string;
  studentUsn: string;
  studentName: string;
  submissionDate: string;
  contentOrUrl: string;
  status: 'pending' | 'submitted' | 'late' | 'evaluated';
  marksAwarded?: number;
  feedback?: string;
  evaluatedBy?: string;
  evaluatedAt?: string;
}

export const AssignmentsPage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();

  const [assignments, setAssignments] = useState<AssignmentItem[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'ALL' | 'PENDING' | 'SUBMITTED' | 'EVALUATED'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Submission modal state
  const [submittingAssignment, setSubmittingAssignment] = useState<AssignmentItem | null>(null);
  const [submissionUrl, setSubmissionUrl] = useState('');
  const [submissionNotes, setSubmissionNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Feedback modal state
  const [viewingFeedback, setViewingFeedback] = useState<SubmissionItem | null>(null);

  // Faculty/HOD Create Assignment Modal
  const canCreateAssignment = user?.role === 'FACULTY' || user?.role === 'HOD' || user?.role === 'ADMIN';
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newAssignForm, setNewAssignForm] = useState({
    title: '',
    subjectCode: '21IS61',
    subjectName: 'Software Architecture & Design Patterns',
    description: '',
    dueDate: '2026-12-15',
    totalMarks: '25',
  });
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssignForm.title.trim()) return;
    setIsCreating(true);
    try {
      await api.post('/assignments', {
        ...newAssignForm,
        department: 'ISE',
        semester: 6,
        totalMarks: Number(newAssignForm.totalMarks) || 25,
        dueDate: new Date(newAssignForm.dueDate).toISOString(),
      });
      addToast('success', 'Assignment Published', `"${newAssignForm.title}" published for students.`);
      setShowCreateModal(false);
      setNewAssignForm({ ...newAssignForm, title: '', description: '' });
      await fetchAssignmentsAndSubmissions();
    } catch (err) {
      addToast('error', 'Failed', 'Could not publish assignment.');
    } finally {
      setIsCreating(false);
    }
  };

  // Fallback BEC 6th Sem ISE Assignments
  const fallbackAssignments: AssignmentItem[] = [
    {
      _id: 'assign_1',
      title: 'Microservices Architecture & Event-Driven Systems Analysis',
      description:
        'Design and document an asynchronous event-driven e-commerce order processing pipeline using RabbitMQ / Apache Kafka and Docker Compose. Include C4 architecture diagrams and circuit breaker patterns.',
      department: 'ISE',
      semester: 6,
      subjectCode: '21IS61',
      subjectName: 'Software Architecture & Design Patterns',
      facultyName: 'Dr. S. M. Patil',
      facultyEmail: 'faculty@edunexus.demo',
      dueDate: '2026-03-24T23:59:59.000Z',
      totalMarks: 25,
      instructions:
        'Submit GitHub repository link containing design document PDF, Docker Compose setup, and README explaining saga orchestration vs choreography.',
    },
    {
      _id: 'assign_2',
      title: 'Cloud-Native Container Orchestration & CI/CD Pipeline',
      description:
        'Construct a resilient Kubernetes deployment manifest for a multi-tier web application with Horizontal Pod Autoscaler (HPA), Ingress routing, and GitHub Actions CI/CD.',
      department: 'ISE',
      semester: 6,
      subjectCode: '21IS62',
      subjectName: 'Full Stack & Cloud Native Web Systems',
      facultyName: 'Prof. Ananya Rao',
      facultyEmail: 'ananya.ise@becbgk.edu',
      dueDate: '2026-03-28T23:59:59.000Z',
      totalMarks: 25,
      instructions:
        'Upload verified K8s YAML manifests, Helm chart directory, and screenshot proof of successful rolling deployment on Minikube / EKS.',
    },
    {
      _id: 'assign_3',
      title: 'Transformer Multi-Head Self-Attention Implementation',
      description:
        'Implement multi-head scaled dot-product self-attention from scratch in PyTorch without using torch.nn.MultiheadAttention. Train on a small translation sequence corpus and evaluate attention heatmaps.',
      department: 'ISE',
      semester: 6,
      subjectCode: '21IS63',
      subjectName: 'AI & Deep Learning Applications',
      facultyName: 'Dr. B. N. Radhika',
      facultyEmail: 'radhika.ise@becbgk.edu',
      dueDate: '2026-04-02T23:59:59.000Z',
      totalMarks: 25,
      instructions:
        'Submit Jupyter Notebook (.ipynb) with inline loss curves and Seaborn attention matrix visualizations.',
    },
    {
      _id: 'assign_4',
      title: 'Elliptic Curve Cryptography (ECC) & Zero-Knowledge Verification',
      description:
        'Implement an end-to-end ECC key generation and digital signature verification script (secp256k1) and explore basic Schnorr non-interactive zero-knowledge identification.',
      department: 'ISE',
      semester: 6,
      subjectCode: '21IS64',
      subjectName: 'Cryptography & Network Security',
      facultyName: 'Dr. R. Ramanathan',
      facultyEmail: 'ramanathan.ise@becbgk.edu',
      dueDate: '2026-04-08T23:59:59.000Z',
      totalMarks: 25,
      instructions:
        'Submit source code repository with unit tests proving signature validity, tampering resistance, and performance benchmarks.',
    },
    {
      _id: 'assign_5',
      title: 'PySpark Streaming Real-Time Telemetry Pipeline',
      description:
        'Set up Apache Spark structured streaming to ingest IoT sensor JSON data, compute rolling 10-minute average anomalies, and sink high-threshold alerts to Cassandra/PostgreSQL.',
      department: 'ISE',
      semester: 6,
      subjectCode: '21IS65',
      subjectName: 'Big Data & Distributed Analytics',
      facultyName: 'Dr. K. S. Venkatesh',
      facultyEmail: 'venkatesh.ise@becbgk.edu',
      dueDate: '2026-04-14T23:59:59.000Z',
      totalMarks: 25,
      instructions:
        'Submit PySpark job file, sample input dataset, and terminal execution log showing windowed aggregation watermarking.',
    },
    {
      _id: 'assign_6',
      title: 'Mini-Project Phase-II: Architectural Prototype & SRS Evaluation',
      description:
        'Autonomous College Smart Navigation System — System Requirement Specification (SRS), wireframes, high-level component diagrams, and working prototype demo.',
      department: 'ISE',
      semester: 6,
      subjectCode: '21ISMP68',
      subjectName: 'Mini Project & Seminar',
      facultyName: 'Dr. S. M. Patil',
      facultyEmail: 'faculty@edunexus.demo',
      dueDate: '2026-04-20T23:59:59.000Z',
      totalMarks: 50,
      instructions:
        'Submit SRS document compliant with IEEE Std 830-1998 along with video demonstration link and live staging deployment URL.',
    },
  ];

  const fallbackSubmissions: SubmissionItem[] = [
    {
      _id: 'sub_1',
      assignmentId: 'assign_1',
      assignmentTitle: 'Microservices Architecture & Event-Driven Systems Analysis',
      subjectCode: '21IS61',
      studentUsn: user?.usn || '1EN21IS045',
      studentName: user?.name || 'Rahul Sharma',
      submissionDate: '2026-03-01',
      contentOrUrl: 'https://github.com/rahul-sharma/microservices-event-pipeline-demo',
      status: 'evaluated',
      marksAwarded: 24,
      feedback:
        'Excellent C4 diagram modeling and saga orchestration breakdown. Very clean Docker Compose configuration with circuit breaker resilience.',
      evaluatedBy: 'Dr. S. M. Patil',
      evaluatedAt: '2026-03-02',
    },
    {
      _id: 'sub_2',
      assignmentId: 'assign_2',
      assignmentTitle: 'Cloud-Native Container Orchestration & CI/CD Pipeline',
      subjectCode: '21IS62',
      studentUsn: user?.usn || '1EN21IS045',
      studentName: user?.name || 'Rahul Sharma',
      submissionDate: '2026-03-02',
      contentOrUrl: 'https://github.com/rahul-sharma/k8s-cloudnative-deployment',
      status: 'submitted',
      feedback: 'Submitted on time. Currently under evaluation by Prof. Ananya Rao.',
    },
  ];

  const fetchAssignmentsAndSubmissions = async () => {
    setLoading(true);
    try {
      const [assignRes, subRes] = await Promise.allSettled([
        api.get('/assignments?department=ISE&semester=6'),
        api.get('/assignments/my-submissions'),
      ]);

      if (assignRes.status === 'fulfilled' && assignRes.value.data.data?.length > 0) {
        setAssignments(assignRes.value.data.data);
      } else {
        setAssignments(fallbackAssignments);
      }

      if (subRes.status === 'fulfilled' && subRes.value.data.data?.length > 0) {
        setSubmissions(subRes.value.data.data);
      } else {
        setSubmissions(fallbackSubmissions);
      }
    } catch (err) {
      console.warn('Using fallback assignments dataset', err);
      setAssignments(fallbackAssignments);
      setSubmissions(fallbackSubmissions);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignmentsAndSubmissions();
  }, []);

  const getSubmissionForAssignment = (assignId: string) => {
    return submissions.find((s) => s.assignmentId === assignId);
  };

  const handleOpenSubmitModal = (assignment: AssignmentItem) => {
    const existing = getSubmissionForAssignment(assignment._id);
    setSubmittingAssignment(assignment);
    setSubmissionUrl(existing ? existing.contentOrUrl : 'https://github.com/rahul-sharma/');
    setSubmissionNotes('');
  };

  const handleSubmitSolution = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submittingAssignment || !submissionUrl.trim()) {
      addToast('warning', 'Submission Required', 'Please provide a valid GitHub repo link or documentation URL.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        assignmentId: submittingAssignment._id,
        contentOrUrl: submissionUrl.trim(),
        notes: submissionNotes,
      };

      await api.post('/assignments/submit', payload);

      // Update local state
      const newSub: SubmissionItem = {
        _id: 'sub_' + Date.now(),
        assignmentId: submittingAssignment._id,
        assignmentTitle: submittingAssignment.title,
        subjectCode: submittingAssignment.subjectCode,
        studentUsn: user?.usn || '1EN21IS045',
        studentName: user?.name || 'Rahul Sharma',
        submissionDate: new Date().toISOString().split('T')[0],
        contentOrUrl: submissionUrl.trim(),
        status: 'submitted',
        feedback: 'Submission received. Awaiting faculty evaluation.',
      };

      setSubmissions((prev) => {
        const filtered = prev.filter((s) => s.assignmentId !== submittingAssignment._id);
        return [...filtered, newSub];
      });

      addToast(
        'success',
        'Assignment Submitted',
        `Successfully submitted solution for ${submittingAssignment.subjectCode}: ${submittingAssignment.title}`
      );
      setSubmittingAssignment(null);
    } catch (err) {
      // Offline fallback
      const newSub: SubmissionItem = {
        _id: 'sub_' + Date.now(),
        assignmentId: submittingAssignment._id,
        assignmentTitle: submittingAssignment.title,
        subjectCode: submittingAssignment.subjectCode,
        studentUsn: user?.usn || '1EN21IS045',
        studentName: user?.name || 'Rahul Sharma',
        submissionDate: new Date().toISOString().split('T')[0],
        contentOrUrl: submissionUrl.trim(),
        status: 'submitted',
        feedback: 'Submission received offline. Awaiting faculty evaluation.',
      };
      setSubmissions((prev) => {
        const filtered = prev.filter((s) => s.assignmentId !== submittingAssignment._id);
        return [...filtered, newSub];
      });
      addToast('success', 'Assignment Submitted', `Solution submitted for ${submittingAssignment.subjectCode}.`);
      setSubmittingAssignment(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter assignments based on tab and search
  const filteredAssignments = assignments.filter((assign) => {
    const sub = getSubmissionForAssignment(assign._id);
    const matchesSearch =
      assign.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assign.subjectCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assign.subjectName.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeTab === 'PENDING') return !sub;
    if (activeTab === 'SUBMITTED') return sub && sub.status === 'submitted';
    if (activeTab === 'EVALUATED') return sub && sub.status === 'evaluated';
    return true;
  });

  const stats = {
    total: assignments.length,
    submitted: submissions.filter((s) => s.status === 'submitted').length,
    evaluated: submissions.filter((s) => s.status === 'evaluated').length,
    pending: assignments.length - submissions.length,
  };

  return (
    <div className="w-full space-y-6">
      {/* Header Banner with Light Pink, White & Dark Black Glass Gradient */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-pink-200/35 backdrop-blur-xl">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <Badge variant="primary" className="bg-white/25 text-white border-transparent">
              ISE Department • 6th Semester
            </Badge>
            <span className="text-xs text-white/90 font-mono">Autonomous Scheme 2021/2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Continuous Internal Assignments & Projects
          </h1>
          <p className="text-xs sm:text-sm text-red-100 text-justify-clean">
            Submit coursework solutions, laboratory project milestones, and explore faculty evaluations with detailed
            rubric grading for Basaveshwar Engineering College Bagalkot.
          </p>
        </div>

        {/* Quick KPI Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto shrink-0">
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-center">
            <span className="text-2xl font-black">{stats.total}</span>
            <p className="text-[11px] text-white/80 font-medium">Total</p>
          </div>
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-center">
            <span className="text-2xl font-black text-amber-200">{stats.pending}</span>
            <p className="text-[11px] text-white/80 font-medium">Pending</p>
          </div>
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-center">
            <span className="text-2xl font-black text-sky-200">{stats.submitted}</span>
            <p className="text-[11px] text-white/80 font-medium">Under Review</p>
          </div>
          <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-center">
            <span className="text-2xl font-black text-emerald-300">{stats.evaluated}</span>
            <p className="text-[11px] text-white/80 font-medium">Graded</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl glass-panel flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => setActiveTab('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'ALL'
                ? 'bg-pink-500 text-white shadow-md shadow-pink-500/25'
                : 'bg-white/70 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300 hover:bg-pink-50 dark:hover:bg-zinc-800'
            }`}
          >
            All Courses ({assignments.length})
          </button>
          <button
            onClick={() => setActiveTab('PENDING')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'PENDING'
                ? 'bg-zinc-900 text-pink-300 border border-pink-400/50 shadow-md'
                : 'bg-white/70 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300 hover:bg-pink-50 dark:hover:bg-zinc-800'
            }`}
          >
            Pending ({stats.pending})
          </button>
          <button
            onClick={() => setActiveTab('SUBMITTED')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'SUBMITTED'
                ? 'bg-pink-400 text-white shadow-md'
                : 'bg-white/70 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300 hover:bg-pink-50 dark:hover:bg-zinc-800'
            }`}
          >
            Under Review ({stats.submitted})
          </button>
          <button
            onClick={() => setActiveTab('EVALUATED')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'EVALUATED'
                ? 'bg-pink-600 text-white shadow-md'
                : 'bg-white/70 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300 hover:bg-pink-50 dark:hover:bg-zinc-800'
            }`}
          >
            Graded ({stats.evaluated})
          </button>
        </div>

        {/* Search input + Faculty/HOD Create Button */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by code or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white focus:outline-none focus:border-pink-400"
            />
          </div>
          {canCreateAssignment && (
            <Button size="sm" onClick={() => setShowCreateModal(true)} className="shrink-0 text-xs font-bold">
              <Plus className="w-3.5 h-3.5 mr-1" />
              Give Assignment
            </Button>
          )}
        </div>
      </div>

      {/* Assignment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssignments.map((assignment) => {
          const submission = getSubmissionForAssignment(assignment._id);
          const isEvaluated = submission && submission.status === 'evaluated';
          const isSubmitted = submission && submission.status === 'submitted';
          const isPending = !submission;

          return (
            <Card3D
              key={assignment._id}
              glowColor={isEvaluated ? 'green' : isSubmitted ? 'blue' : 'red'}
              intensity={8}
            >
              <div className="p-6 bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-zinc-800 h-full flex flex-col justify-between space-y-4">
                {/* Header with Badges */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-pink-50/80 dark:bg-pink-950/40 text-pink-600 dark:text-pink-300 border border-pink-200 dark:border-pink-400/30/60">
                      {assignment.subjectCode}
                    </span>
                    {isEvaluated ? (
                      <Badge variant="success">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Graded: {submission.marksAwarded}/{assignment.totalMarks}
                      </Badge>
                    ) : isSubmitted ? (
                      <Badge variant="blue">
                        <Clock className="w-3 h-3 text-sky-600" />
                        Under Evaluation
                      </Badge>
                    ) : (
                      <Badge variant="warning">
                        <AlertCircle className="w-3 h-3 text-amber-600" />
                        Due Soon
                      </Badge>
                    )}
                  </div>

                  <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                    {assignment.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
                    {assignment.subjectName} • {assignment.facultyName}
                  </p>

                  <p className="text-xs text-slate-600 dark:text-zinc-300 text-justify-clean line-clamp-3">
                    {assignment.description}
                  </p>

                  {assignment.instructions && (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-100 dark:border-zinc-800 text-[11px] text-slate-600 dark:text-zinc-400 space-y-1">
                      <strong className="text-slate-800 dark:text-zinc-200 block">Instructions:</strong>
                      <p className="line-clamp-2">{assignment.instructions}</p>
                    </div>
                  )}
                </div>

                {/* Footer Details and Actions */}
                <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-zinc-900">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-zinc-400">
                    <span className="flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-red-500" />
                      Due: {new Date(assignment.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-zinc-200">
                      Weightage: {assignment.totalMarks} Marks
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-2 pt-1">
                    {isEvaluated ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setViewingFeedback(submission)}
                        className="w-full text-xs font-bold border-emerald-500/50 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                      >
                        <Award className="w-3.5 h-3.5 mr-1" />
                        View Scorecard & Feedback
                      </Button>
                    ) : isSubmitted ? (
                      <Button
                        size="sm"
                        variant="lightblue"
                        onClick={() => handleOpenSubmitModal(assignment)}
                        className="w-full text-xs font-bold"
                      >
                        <Upload className="w-3.5 h-3.5 mr-1" />
                        Update Submission
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleOpenSubmitModal(assignment)}
                        className="w-full text-xs font-bold shadow-md shadow-red-500/20"
                      >
                        <Upload className="w-3.5 h-3.5 mr-1" />
                        Submit Assignment
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card3D>
          );
        })}
      </div>

      {/* Submission Modal */}
      {submittingAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-black rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-pink-600 dark:text-pink-300 px-2 py-0.5 rounded-md bg-red-50 dark:bg-red-950">
                  {submittingAssignment.subjectCode}
                </span>
                <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-1">
                  Submit Coursework Solution
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  {submittingAssignment.title}
                </p>
              </div>
              <button
                onClick={() => setSubmittingAssignment(null)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-slate-500 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitSolution} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1">
                  GitHub Repository / Cloud Link <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Github className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    required
                    placeholder="https://github.com/rahul-sharma/my-project"
                    value={submissionUrl}
                    onChange={(e) => setSubmissionUrl(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white focus:outline-none focus:border-pink-400"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Provide public repository URL, Google Drive link, or direct PDF link.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 mb-1">
                  Implementation Notes & Comments (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Mention instructions for running tests, Docker commands, or architectural decisions..."
                  value={submissionNotes}
                  onChange={(e) => setSubmissionNotes(e.target.value)}
                  className="w-full p-3 text-xs rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white focus:outline-none focus:border-pink-400"
                />
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-slate-200/80 dark:border-zinc-800 text-xs text-slate-600 dark:text-zinc-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>
                  Submitted by: <strong>{user?.name || 'Rahul Sharma'}</strong> (USN: {user?.usn || '1EN21IS045'})
                </span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSubmittingAssignment(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  disabled={isSubmitting}
                  className="shadow-md shadow-red-500/20"
                >
                  {isSubmitting ? (
                    'Submitting...'
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 mr-1" />
                      Confirm & Submit
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Scorecard & Feedback Modal */}
      {viewingFeedback && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-black rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950">
                  {viewingFeedback.subjectCode}
                </span>
                <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-1">
                  Evaluation Scorecard & Feedback
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  {viewingFeedback.assignmentTitle}
                </p>
              </div>
              <button
                onClick={() => setViewingFeedback(null)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-slate-500 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Scorecard Hero */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent border border-emerald-500/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  Final Marks Awarded
                </span>
                <h3 className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                  {viewingFeedback.marksAwarded} <span className="text-base font-medium text-slate-400">/ 25</span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                  Evaluated on {viewingFeedback.evaluatedAt || '02 March 2026'}
                </p>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-300">
                <Award className="w-8 h-8" />
              </div>
            </div>

            {/* Faculty Comments */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-700 dark:text-zinc-300">
                Evaluator Feedback ({viewingFeedback.evaluatedBy || 'Course Instructor'})
              </h4>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-xs text-slate-700 dark:text-zinc-300 text-justify-clean leading-relaxed">
                "{viewingFeedback.feedback}"
              </div>
            </div>

            {/* Rubrics breakdown */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-700 dark:text-zinc-300">
                Grading Rubric Assessment
              </h4>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between p-2 rounded-lg bg-slate-50 dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800">
                  <span className="text-slate-600 dark:text-zinc-400">Architectural Modeling & C4 Diagrams</span>
                  <span className="font-bold text-emerald-600">10 / 10</span>
                </div>
                <div className="flex justify-between p-2 rounded-lg bg-slate-50 dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800">
                  <span className="text-slate-600 dark:text-zinc-400">Docker Compose & Circuit Breaker Code</span>
                  <span className="font-bold text-emerald-600">9 / 10</span>
                </div>
                <div className="flex justify-between p-2 rounded-lg bg-slate-50 dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800">
                  <span className="text-slate-600 dark:text-zinc-400">Documentation & Technical Report</span>
                  <span className="font-bold text-emerald-600">5 / 5</span>
                </div>
              </div>
            </div>

            {/* Link to submission */}
            <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-zinc-900">
              <a
                href={viewingFeedback.contentOrUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-500 dark:text-pink-300 hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Inspect Submitted Solution Repo
              </a>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setViewingFeedback(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Faculty/HOD Give Assignment Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-zinc-950 rounded-2xl border border-pink-200 dark:border-zinc-800 shadow-2xl p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Give New Course Assignment</h3>
            <form onSubmit={handleCreateAssignment} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Assignment Title *</label>
                <input
                  type="text"
                  required
                  value={newAssignForm.title}
                  onChange={(e) => setNewAssignForm({ ...newAssignForm, title: e.target.value })}
                  placeholder="e.g. Distributed Microservices Design"
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Subject Code</label>
                  <select
                    value={newAssignForm.subjectCode}
                    onChange={(e) => setNewAssignForm({ ...newAssignForm, subjectCode: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    <option value="21IS61">21IS61</option>
                    <option value="21IS62">21IS62</option>
                    <option value="21IS63">21IS63</option>
                    <option value="21IS64">21IS64</option>
                    <option value="21IS65">21IS65</option>
                    <option value="21ISMP68">21ISMP68</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Max Marks</label>
                  <input
                    type="number"
                    value={newAssignForm.totalMarks}
                    onChange={(e) => setNewAssignForm({ ...newAssignForm, totalMarks: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Due Date</label>
                <input
                  type="date"
                  value={newAssignForm.dueDate}
                  onChange={(e) => setNewAssignForm({ ...newAssignForm, dueDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={newAssignForm.description}
                  onChange={(e) => setNewAssignForm({ ...newAssignForm, description: e.target.value })}
                  placeholder="Enter deliverables and rubric instructions..."
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowCreateModal(false)}>Cancel</Button>
                <Button size="sm" type="submit" isLoading={isCreating}>Publish Assignment</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default AssignmentsPage;
