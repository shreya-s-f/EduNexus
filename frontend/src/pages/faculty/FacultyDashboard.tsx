import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import {
  BookOpen,
  Users,
  Clock,
  FileCheck,
  CheckCircle2,
  Plus,
  Upload,
  Calendar,
  UserCheck,
  UserX,
  Bell,
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';

const subjectCatalog: Record<string, Array<{ code: string; name: string }>> = {
  ISE: [
    { code: '21IS61', name: 'Software Architecture & Design Patterns' },
    { code: '21IS62', name: 'Full Stack & Cloud Native Web Systems' },
    { code: '21IS63', name: 'AI & Deep Learning Applications' },
    { code: '21IS64', name: 'Cryptography & Network Security' },
    { code: '21IS65', name: 'Big Data & Distributed Analytics' },
    { code: '21ISL66', name: 'Cloud & DevOps Laboratory' },
  ],
  CSE: [
    { code: '21CS61', name: 'Compiler Design & System Software' },
    { code: '21CS62', name: 'Cloud Computing & Microservices' },
    { code: '21CS63', name: 'Machine Learning & Neural Networks' },
  ],
  ECE: [
    { code: '21EC61', name: 'VLSI Design & Verification' },
    { code: '21EC62', name: 'Digital Signal Processing' },
  ],
  EEE: [
    { code: '21EE61', name: 'Power System Protection & Switchgear' },
    { code: '21EE62', name: 'Smart Grid & Renewable Energy' },
  ],
  ME: [
    { code: '21ME61', name: 'Finite Element Methods' },
    { code: '21ME62', name: 'Heat & Mass Transfer' },
  ],
  CV: [
    { code: '21CV61', name: 'Design of Steel Structural Elements' },
    { code: '21CV62', name: 'Geotechnical Engineering' },
  ],
};

export const FacultyDashboard: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const location = useLocation();
  const [data, setData] = useState<any>(null);

  // Batch attendance marking state (Department + Division A/B/C)
  const [selectedDept, setSelectedDept] = useState('ISE');
  const [selectedDivision, setSelectedDivision] = useState<'A' | 'B' | 'C'>('A');
  const [markingDate, setMarkingDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSubject, setSelectedSubject] = useState('21IS61');
  const [markedSuccess, setMarkedSuccess] = useState(false);
  const [rosterLoading, setRosterLoading] = useState(false);

  const [studentRoster, setStudentRoster] = useState([
    { usn: '1EN21IS045', name: 'Rahul Sharma', status: 'present' as 'present' | 'absent' },
    { usn: '1EN21IS046', name: 'Ananya Rao', status: 'present' as 'present' | 'absent' },
    { usn: '1EN21IS047', name: 'Varun Nair', status: 'absent' as 'present' | 'absent' },
    { usn: '1EN21IS048', name: 'Pooja Kulkarni', status: 'present' as 'present' | 'absent' },
    { usn: '1EN21IS049', name: 'Siddharth Patil', status: 'present' as 'present' | 'absent' },
    { usn: '1EN21IS050', name: 'Sneha Deshmukh', status: 'present' as 'present' | 'absent' },
  ]);

  // Assignment Creation Modal
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignTitle, setAssignTitle] = useState('');
  const [assignDesc, setAssignDesc] = useState('');
  const [assignSubject, setAssignSubject] = useState('21IS61');
  const [assignDeadline, setAssignDeadline] = useState('2026-12-10');
  const [assignMarks, setAssignMarks] = useState('25');
  const [isPublishingAssign, setIsPublishingAssign] = useState(false);

  // Study Material Upload Modal
  const [showMaterialModal, setShowMaterialModal] = useState(false);
  const [materialTitle, setMaterialTitle] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/faculty/dashboard');
        setData(res.data.data);
      } catch (err) {
        // fallback
      }
    };
    fetchDashboard();
  }, []);

  useEffect(() => {
    if (location.pathname.includes('/attendance')) {
      const el = document.getElementById('mark-attendance-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location.pathname]);

  // Fetch division-specific roster whenever Department or Division (A, B, C) changes
  useEffect(() => {
    const subjects = subjectCatalog[selectedDept] || subjectCatalog.ISE;
    if (!subjects.some((s) => s.code === selectedSubject)) {
      setSelectedSubject(subjects[0].code);
      setAssignSubject(subjects[0].code);
    }

    const fetchRoster = async () => {
      setRosterLoading(true);
      try {
        const res = await api.get('/attendance/roster', {
          params: { department: selectedDept, section: selectedDivision },
        });
        if (res.data?.data?.length) {
          setStudentRoster(
            res.data.data.map((s: any) => ({
              usn: s.usn,
              name: s.name,
              status: 'present' as const,
            }))
          );
        }
      } catch (err) {
        // fallback stays
      } finally {
        setRosterLoading(false);
      }
    };
    fetchRoster();
  }, [selectedDept, selectedDivision]);

  const toggleStudentStatus = (usn: string) => {
    setStudentRoster((prev) =>
      prev.map((s) =>
        s.usn === usn ? { ...s, status: s.status === 'present' ? 'absent' : 'present' } : s
      )
    );
  };

  const markAllPresent = () => {
    setStudentRoster((prev) => prev.map((s) => ({ ...s, status: 'present' })));
    addToast('info', 'Roster Updated', `Marked all ${selectedDept} Div-${selectedDivision} students present.`);
  };

  const handleMarkAttendance = async () => {
    const subjectObj = (subjectCatalog[selectedDept] || subjectCatalog.ISE).find(
      (s) => s.code === selectedSubject
    );
    try {
      await api.post('/attendance/mark', {
        department: selectedDept,
        semester: 6,
        section: selectedDivision,
        subjectCode: selectedSubject,
        subjectName: subjectObj?.name || selectedSubject,
        date: markingDate,
        records: studentRoster.map((s) => ({
          studentUsn: s.usn,
          studentName: s.name,
          status: s.status,
        })),
      });

      setMarkedSuccess(true);
      addToast(
        'success',
        'Attendance Saved to Database',
        `${selectedDept} Div-${selectedDivision} (${selectedSubject}) attendance for ${markingDate} recorded.`
      );
      setTimeout(() => setMarkedSuccess(false), 5000);
    } catch (err: any) {
      addToast('error', 'Save Failed', err.response?.data?.message || 'Could not record attendance.');
    }
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignTitle.trim()) return;
    setIsPublishingAssign(true);
    const subjectObj = (subjectCatalog[selectedDept] || subjectCatalog.ISE).find(
      (s) => s.code === assignSubject
    );
    try {
      await api.post('/assignments', {
        title: assignTitle.trim(),
        description:
          assignDesc.trim() ||
          `Coursework assignment for ${selectedDept} Sem 6 Division ${selectedDivision}. Submit GitHub link or PDF before deadline.`,
        department: selectedDept,
        semester: 6,
        subjectCode: assignSubject,
        subjectName: subjectObj?.name || assignSubject,
        dueDate: new Date(assignDeadline).toISOString(),
        totalMarks: Number(assignMarks) || 25,
        instructions: `Applicable to ${selectedDept} Sem 6 (Division ${selectedDivision}). Upload repository URL or PDF report.`,
      });
      setShowAssignModal(false);
      addToast(
        'success',
        'Assignment Published',
        `"${assignTitle}" saved to database for ${selectedDept} Div-${selectedDivision}. Students can now view & submit.`
      );
      setAssignTitle('');
      setAssignDesc('');
    } catch (err: any) {
      addToast('error', 'Failed to Publish', err.response?.data?.message || 'Error creating assignment.');
    } finally {
      setIsPublishingAssign(false);
    }
  };

  const handleUploadMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!materialTitle.trim()) return;
    const subjectObj = (subjectCatalog[selectedDept] || subjectCatalog.ISE).find(
      (s) => s.code === selectedSubject
    );
    try {
      await api.post('/notes', {
        title: materialTitle.trim(),
        subjectCode: selectedSubject,
        subjectName: subjectObj?.name || selectedSubject,
        department: selectedDept,
        semester: 6,
        section: selectedDivision,
        moduleNumber: 'Module Notes',
        content: `Uploaded by ${user?.name || 'Faculty'} for ${selectedDept} Division ${selectedDivision}.`,
      });
      setShowMaterialModal(false);
      addToast('success', 'Study Notes Published', `"${materialTitle}" saved to Notes repository for ${selectedDept} students.`);
      setMaterialTitle('');
    } catch (err) {
      addToast('error', 'Upload Failed', 'Could not save study notes.');
    }
  };

  const faculty = data?.faculty || {
    name: user?.name || 'Dr. K. S. Venkatesh',
    designation: 'Associate Professor',
    department: 'Information Science & Engineering',
    facultyId: 'FAC102',
  };

  const presentCount = studentRoster.filter((s) => s.status === 'present').length;
  const absentCount = studentRoster.filter((s) => s.status === 'absent').length;
  const deptSubjects = subjectCatalog[selectedDept] || subjectCatalog.ISE;

  return (
    <div className="w-full space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-pink-200/35">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="primary" className="bg-white/25 text-white border-white/30">
              Faculty ID: {faculty.facultyId}
            </Badge>
            <span className="text-xs text-pink-100 font-semibold">{faculty.designation}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{faculty.name}</h1>
          <p className="text-xs sm:text-sm text-pink-50/90">
            Department of {faculty.department} • Even Semester 2026 Academic Term
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/timetable">
            <Button
              size="sm"
              variant="secondary"
              className="bg-white/15 hover:bg-white/25 text-white border-white/30"
            >
              <Clock className="w-4 h-4 mr-1.5" />
              Edit Timetable
            </Button>
          </Link>
          <Link to="/notices">
            <Button
              size="sm"
              variant="secondary"
              className="bg-white/15 hover:bg-white/25 text-white border-white/30"
            >
              <Bell className="w-4 h-4 mr-1.5" />
              Manage Notices
            </Button>
          </Link>
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/15 hover:bg-white/25 text-white border-white/30"
            onClick={() => setShowMaterialModal(true)}
          >
            <Upload className="w-4 h-4 mr-1.5" />
            Upload Notes
          </Button>
          <Button
            size="sm"
            variant="pink"
            onClick={() => setShowAssignModal(true)}
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Give Assignment
          </Button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 text-center border-l-4 border-l-pink-400">
          <Users className="w-6 h-6 text-pink-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">3 Divisions</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Sections A, B & C</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-zinc-900 dark:border-l-pink-300">
          <BookOpen className="w-6 h-6 text-zinc-900 dark:text-pink-300 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{deptSubjects.length} Courses</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{selectedDept} Sem 6</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-emerald-500">
          <FileCheck className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">Live Sync</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Database Connected</p>
        </Card>
        <Card className="p-5 text-center border-l-4 border-l-pink-500">
          <Clock className="w-6 h-6 text-pink-500 mx-auto mb-2" />
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">3 Sessions</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Classes Scheduled Today</p>
        </Card>
      </div>

      {/* Interactive Batch Attendance Section with Department + Division A/B/C */}
      <Card id="mark-attendance-section" className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-pink-200/50 dark:border-zinc-800 pb-4">
          <div>
            <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-pink-500" />
              <span>Division-Wise Attendance Marker ({selectedDept} • Div {selectedDivision})</span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Select department, division (A, B, or C), subject, and date. Marked records sync directly to student accounts.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {presentCount} Present
            </span>
            <span className="text-xs text-zinc-400">•</span>
            <span className="text-xs font-bold text-pink-600 dark:text-pink-300">
              {absentCount} Absent
            </span>
            <Button size="sm" variant="outline" onClick={markAllPresent} className="ml-2 text-xs">
              Mark All Present
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Department
            </label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
            >
              <option value="ISE">ISE - Information Science</option>
              <option value="CSE">CSE - Computer Science</option>
              <option value="ECE">ECE - Electronics & Comm.</option>
              <option value="EEE">EEE - Electrical & Electronics</option>
              <option value="ME">ME - Mechanical Engg.</option>
              <option value="CV">CV - Civil Engineering</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Class Division
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(['A', 'B', 'C'] as const).map((div) => (
                <button
                  key={div}
                  type="button"
                  onClick={() => setSelectedDivision(div)}
                  className={`py-2 rounded-xl text-xs font-extrabold border transition-all ${
                    selectedDivision === div
                      ? 'bg-pink-500 text-white border-pink-500 shadow-3d-pink'
                      : 'bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-pink-200 dark:border-zinc-800 hover:border-pink-400'
                  }`}
                >
                  Div {div}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Teaching Subject
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
            >
              {deptSubjects.map((sub) => (
                <option key={sub.code} value={sub.code}>
                  {sub.code} - {sub.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Class Date
            </label>
            <input
              type="date"
              value={markingDate}
              onChange={(e) => setMarkingDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
            />
          </div>

          <div className="flex items-end">
            <Button
              onClick={handleMarkAttendance}
              className="w-full font-bold"
              size="sm"
            >
              Save Attendance to DB
            </Button>
          </div>
        </div>

        {/* Student Roster Table */}
        <div className="border border-pink-200/70 dark:border-zinc-800 rounded-2xl overflow-hidden">
          {rosterLoading ? (
            <div className="p-6 text-center text-xs text-zinc-500">Loading {selectedDept} Division {selectedDivision} roster...</div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-pink-50/70 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 font-semibold border-b border-pink-200/60 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">USN</th>
                  <th className="py-3 px-4">Student Name</th>
                  <th className="py-3 px-4">Class</th>
                  <th className="py-3 px-4 text-center">Current Status</th>
                  <th className="py-3 px-4 text-right">Quick Toggle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-100 dark:divide-zinc-800">
                {studentRoster.map((s) => (
                  <tr key={s.usn} className="hover:bg-pink-50/40 dark:hover:bg-zinc-900/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-zinc-900 dark:text-white">{s.usn}</td>
                    <td className="py-3 px-4 font-semibold text-zinc-800 dark:text-zinc-200">{s.name}</td>
                    <td className="py-3 px-4 text-zinc-500 font-medium">{selectedDept} • Div {selectedDivision}</td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          s.status === 'present'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-300'
                        }`}
                      >
                        {s.status === 'present' ? <UserCheck className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
                        {s.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => toggleStudentStatus(s.usn)}
                        className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                          s.status === 'present'
                            ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-pink-100 hover:text-pink-600'
                            : 'bg-emerald-600 text-white hover:bg-emerald-700'
                        }`}
                      >
                        {s.status === 'present' ? 'Mark Absent' : 'Mark Present'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {markedSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2 border border-emerald-300 dark:border-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>
              Attendance for {selectedDept} Division {selectedDivision} ({selectedSubject}) successfully recorded in database and visible to students!
            </span>
          </div>
        )}
      </Card>

      {/* Modal: Create Assignment */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Give New Course Assignment</h3>
            <form onSubmit={handleCreateAssignment} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Department & Division
                  </label>
                  <div className="text-xs font-bold px-3 py-2 rounded-xl bg-pink-50 dark:bg-zinc-900 border border-pink-200 dark:border-zinc-800 text-pink-600 dark:text-pink-300">
                    {selectedDept} • Sem 6 • Div {selectedDivision}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Subject
                  </label>
                  <select
                    value={assignSubject}
                    onChange={(e) => setAssignSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
                  >
                    {deptSubjects.map((sub) => (
                      <option key={sub.code} value={sub.code}>
                        {sub.code}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Assignment Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Microservices Saga Pattern Lab Report"
                  value={assignTitle}
                  onChange={(e) => setAssignTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Description & Deliverables
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe requirements, test cases, and submission format..."
                  value={assignDesc}
                  onChange={(e) => setAssignDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Submission Deadline
                  </label>
                  <input
                    type="date"
                    required
                    value={assignDeadline}
                    onChange={(e) => setAssignDeadline(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Maximum Marks
                  </label>
                  <input
                    type="number"
                    value={assignMarks}
                    onChange={(e) => setAssignMarks(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowAssignModal(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit" isLoading={isPublishingAssign}>
                  Publish Assignment
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Upload Notes */}
      {showMaterialModal && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Upload Course Study Material</h3>
            <form onSubmit={handleUploadMaterial} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Document Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Module 3: Distributed Systems & Consensus"
                  value={materialTitle}
                  onChange={(e) => setMaterialTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-700 bg-white dark:bg-black text-xs text-zinc-900 dark:text-white"
                />
              </div>
              <div className="border-2 border-dashed border-pink-200 dark:border-zinc-700 rounded-xl p-4 text-center text-xs text-zinc-500">
                <Upload className="w-6 h-6 mx-auto mb-1 text-pink-500" />
                <span>Drag & drop lecture notes PDF or click to browse</span>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowMaterialModal(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit">
                  Upload to Portal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
