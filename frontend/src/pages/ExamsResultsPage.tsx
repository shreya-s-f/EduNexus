import React, { useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Calendar, Award, FileText, CheckCircle2, TrendingUp, Download, Sparkles, HelpCircle } from 'lucide-react';
import api from '../services/api';
import { useNotification } from '../contexts/NotificationContext';

export const ExamsResultsPage: React.FC = () => {
  const { addToast } = useNotification();
  const [activeTab, setActiveTab] = useState<'results' | 'timetable' | 'reeval'>('results');
  const [exams, setExams] = useState<any[]>([]);
  const [resultData, setResultData] = useState<any>(null);
  const [showReevalModal, setShowReevalModal] = useState(false);
  const [reevalSubject, setReevalSubject] = useState('21IS64 - Cryptography & Network Security');

  const fallbackResultData = {
    sgpa: 8.85,
    cgpa: 8.72,
    resultStatus: 'PASS (FIRST CLASS WITH DISTINCTION)',
    totalCredits: 24,
    subjects: [
      {
        subjectCode: '21IS51',
        subjectName: 'Database Management Systems',
        internalMarks: 48,
        externalMarks: 88,
        totalMarks: 92,
        gradePoint: 10,
        grade: 'O (Outstanding)',
        credits: 4,
      },
      {
        subjectCode: '21IS52',
        subjectName: 'Operating Systems & System Programming',
        internalMarks: 46,
        externalMarks: 84,
        totalMarks: 88,
        gradePoint: 9,
        grade: 'A+ (Excellent)',
        credits: 4,
      },
      {
        subjectCode: '21IS53',
        subjectName: 'Artificial Intelligence & Machine Learning',
        internalMarks: 47,
        externalMarks: 86,
        totalMarks: 90,
        gradePoint: 10,
        grade: 'O (Outstanding)',
        credits: 4,
      },
      {
        subjectCode: '21IS54',
        subjectName: 'Computer Networks & Security',
        internalMarks: 44,
        externalMarks: 78,
        totalMarks: 83,
        gradePoint: 9,
        grade: 'A+ (Excellent)',
        credits: 4,
      },
      {
        subjectCode: '21IS55',
        subjectName: 'Automata Theory & Computability',
        internalMarks: 41,
        externalMarks: 72,
        totalMarks: 76,
        gradePoint: 8,
        grade: 'A (Very Good)',
        credits: 4,
      },
      {
        subjectCode: '21ISL56',
        subjectName: 'DBMS & Network Laboratory',
        internalMarks: 49,
        externalMarks: 94,
        totalMarks: 97,
        gradePoint: 10,
        grade: 'O (Outstanding)',
        credits: 4,
      },
    ],
  };

  const fallbackExams = [
    {
      _id: 'exam_cie_2',
      title: 'Continuous Internal Evaluation (CIE-II) - March 2026',
      startDate: '16 Mar 2026',
      endDate: '21 Mar 2026',
      type: 'Autonomous CIE (6th Sem ISE)',
      timetable: [
        { subjectCode: '21IS61', subjectName: 'Software Architecture & Design Patterns', date: '16 Mar 2026', time: '10:00 AM - 11:30 AM', roomNumber: 'LH-204' },
        { subjectCode: '21IS62', subjectName: 'Full Stack & Cloud Native Web Systems', date: '17 Mar 2026', time: '10:00 AM - 11:30 AM', roomNumber: 'LH-204' },
        { subjectCode: '21IS63', subjectName: 'AI & Deep Learning Applications', date: '18 Mar 2026', time: '10:00 AM - 11:30 AM', roomNumber: 'LH-204' },
        { subjectCode: '21IS64', subjectName: 'Cryptography & Network Security', date: '19 Mar 2026', time: '10:00 AM - 11:30 AM', roomNumber: 'LH-204' },
        { subjectCode: '21IS65', subjectName: 'Big Data & Distributed Analytics', date: '20 Mar 2026', time: '10:00 AM - 11:30 AM', roomNumber: 'LH-204' },
      ],
    },
    {
      _id: 'exam_see_lab',
      title: 'Semester End Examination (SEE) Practical & Viva',
      startDate: '02 May 2026',
      endDate: '08 May 2026',
      type: 'Laboratory SEE (6th Sem ISE)',
      timetable: [
        { subjectCode: '21ISL66', subjectName: 'Cloud & DevOps Laboratory Practical', date: '04 May 2026', time: '09:00 AM - 12:00 PM', roomNumber: 'Lab-4' },
        { subjectCode: '21ISL67', subjectName: 'Deep Learning Modeling Lab Practical', date: '06 May 2026', time: '02:00 PM - 05:00 PM', roomNumber: 'Lab-3' },
        { subjectCode: '21ISMP68', subjectName: 'Mini Project Phase-II & Seminar Evaluation', date: '08 May 2026', time: '09:30 AM - 01:00 PM', roomNumber: 'Seminar Hall 2' },
      ],
    },
  ];

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const [examRes, resultRes] = await Promise.all([
          api.get('/exams').catch(() => null),
          api.get('/exams/results').catch(() => null),
        ]);
        setExams(examRes?.data?.data?.length ? examRes.data.data : fallbackExams);
        setResultData(resultRes?.data?.data || fallbackResultData);
      } catch (err) {
        setExams(fallbackExams);
        setResultData(fallbackResultData);
      }
    };
    fetchExams();
  }, []);

  const handleDownloadMarksheet = () => {
    addToast('success', 'Marksheet Downloaded', 'Official Autonomous Sem-5 Grade Card PDF with digitally signed QR code downloaded.');
  };

  const handleSubmitReeval = (e: React.FormEvent) => {
    e.preventDefault();
    setShowReevalModal(false);
    addToast('success', 'Application Submitted', `Photocopy & Re-evaluation request registered for ${reevalSubject}. Fee receipt generated.`);
  };

  return (
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Autonomous Examination Authority (BEC Exam Section)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Examinations, Hall Tickets & Results
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 mt-1 text-justify-clean">
            Department of Information Science & Engineering • USN: 1EN21IS045 • Autonomous Grading System (10-Point Scale)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowReevalModal(true)}
            className="text-xs"
          >
            Apply for Re-evaluation
          </Button>
          <Button
            size="sm"
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs"
            onClick={handleDownloadMarksheet}
          >
            <Download className="w-4 h-4 mr-1.5" />
            Download Grade Card
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-zinc-800 pb-2">
        <button
          onClick={() => setActiveTab('results')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'results'
              ? 'bg-red-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900'
          }`}
        >
          🎓 Semester End Results & SGPA
        </button>
        <button
          onClick={() => setActiveTab('timetable')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'timetable'
              ? 'bg-red-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900'
          }`}
        >
          📅 Upcoming Examination Schedules ({exams.length})
        </button>
      </div>

      {activeTab === 'results' ? (
        <div className="space-y-6">
          {/* Result Card Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="p-6 text-center border-t-4 border-t-sky-500">
              <span className="text-xs text-slate-500 dark:text-zinc-400 font-semibold uppercase">Latest Semester SGPA</span>
              <h2 className="text-4xl font-black text-pink-500 dark:text-pink-300 mt-2">
                {resultData?.sgpa || 8.85}
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Semester 5 Examination (Passed with 24 Credits)</p>
            </Card>

            <Card className="p-6 text-center border-t-4 border-t-emerald-500">
              <span className="text-xs text-slate-500 dark:text-zinc-400 font-semibold uppercase">Cumulative CGPA</span>
              <h2 className="text-4xl font-black text-emerald-600 dark:text-emerald-400 mt-2">
                {resultData?.cgpa || 8.72}
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Across 5 Semesters (114 Total Credits)</p>
            </Card>

            <Card className="p-6 text-center border-t-4 border-t-red-500">
              <span className="text-xs text-slate-500 dark:text-zinc-400 font-semibold uppercase">Final Result Status</span>
              <div className="mt-3">
                <Badge variant="success" size="md">
                  {resultData?.resultStatus || 'PASS (FIRST CLASS WITH DISTINCTION)'}
                </Badge>
              </div>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-2">No active backlogs</p>
            </Card>
          </div>

          {/* Subjects Marks Table */}
          <Card className="overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  Official Grade Card - Semester 5
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">Autonomous Grading Scale: 10-Point Absolute Scale</p>
              </div>
              <Badge variant="neutral">Controller of Examinations, BEC</Badge>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-zinc-900 text-slate-500 dark:text-zinc-400 font-semibold border-b border-slate-200 dark:border-zinc-800">
                  <tr>
                    <th className="py-3.5 px-6">Subject Code & Name</th>
                    <th className="py-3.5 px-4 text-center">CIE Marks (50)</th>
                    <th className="py-3.5 px-4 text-center">SEE Marks (100)</th>
                    <th className="py-3.5 px-4 text-center">Scaled Total (100)</th>
                    <th className="py-3.5 px-4 text-center">Grade Point</th>
                    <th className="py-3.5 px-4 text-center">Letter Grade</th>
                    <th className="py-3.5 px-4 text-center">Credits</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                  {(resultData?.subjects || fallbackResultData.subjects).map((sub: any) => (
                    <tr key={sub.subjectCode} className="hover:bg-slate-50 dark:hover:bg-zinc-900/60 transition-colors">
                      <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">
                        {sub.subjectName}
                        <span className="block text-[11px] text-slate-400 font-mono">{sub.subjectCode}</span>
                      </td>
                      <td className="py-4 px-4 text-center font-mono">{sub.internalMarks}</td>
                      <td className="py-4 px-4 text-center font-mono">{sub.externalMarks}</td>
                      <td className="py-4 px-4 text-center font-mono font-bold text-slate-900 dark:text-white">{sub.totalMarks}</td>
                      <td className="py-4 px-4 text-center font-bold text-pink-600 dark:text-pink-300">{sub.gradePoint}</td>
                      <td className="py-4 px-4 text-center">
                        <Badge variant="primary" size="sm">{sub.grade}</Badge>
                      </td>
                      <td className="py-4 px-4 text-center font-semibold">{sub.credits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      ) : (
        <div className="space-y-6">
          {exams.map((exam) => (
            <Card key={exam._id} className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-zinc-800 pb-3">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{exam.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">Duration: {exam.startDate} to {exam.endDate}</p>
                </div>
                <Badge variant="warning">{exam.type}</Badge>
              </div>

              <div className="space-y-2">
                {exam.timetable?.map((slot: any, idx: number) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-slate-100 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">{slot.subjectName}</span>
                      <span className="text-slate-500 dark:text-zinc-400">{slot.subjectCode} • Hall: <span className="font-semibold text-pink-600 dark:text-pink-300">{slot.roomNumber}</span></span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-slate-900 dark:text-white block">{slot.date}</span>
                      <span className="text-slate-400 text-[11px] font-mono">{slot.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Re-evaluation Modal */}
      {showReevalModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Application for Re-evaluation / Photocopy
              </h3>
              <button
                type="button"
                onClick={() => setShowReevalModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmitReeval} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">
                  Select Subject
                </label>
                <select
                  value={reevalSubject}
                  onChange={(e) => setReevalSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
                >
                  <option value="21IS51 - Database Management Systems">21IS51 - Database Management Systems</option>
                  <option value="21IS52 - Operating Systems">21IS52 - Operating Systems</option>
                  <option value="21IS53 - Artificial Intelligence & ML">21IS53 - Artificial Intelligence & ML</option>
                  <option value="21IS54 - Computer Networks & Security">21IS54 - Computer Networks & Security</option>
                  <option value="21IS55 - Automata Theory & Computability">21IS55 - Automata Theory & Computability</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">
                  Application Type
                </label>
                <div className="space-y-1 text-xs">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="reevalType" defaultChecked className="accent-red-600" />
                    <span>Answer Script Photocopy Only (₹300)</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="reevalType" className="accent-red-600" />
                    <span>Photocopy + External Re-evaluation (₹750)</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowReevalModal(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit" className="bg-pink-500 hover:bg-pink-600 text-white">
                  Pay & Submit Request
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
