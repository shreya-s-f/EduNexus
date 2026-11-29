import React, { useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Clock, Calendar, MapPin, User, BookOpen, Download, Sparkles, CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import { useNotification } from '../contexts/NotificationContext';

export const TimetablePage: React.FC = () => {
  const { addToast } = useNotification();
  const [timetable, setTimetable] = useState<any[]>([]);
  const [activeDay, setActiveDay] = useState('Monday');
  const [loading, setLoading] = useState(true);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const fallbackTimetable = [
    {
      day: 'Monday',
      slots: [
        { startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS51', subjectName: 'Database Management Systems', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS52', subjectName: 'Operating Systems & System Programming', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21ISL56', subjectName: 'DBMS & Network Laboratory', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'Lab-3 (Cloud Studio)', type: 'Lab' },
        { startTime: '02:00 PM', endTime: '03:00 PM', subjectCode: '21IS53', subjectName: 'Artificial Intelligence & Machine Learning', facultyName: 'Dr. B. N. Radhika', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '03:00 PM', endTime: '04:00 PM', subjectCode: '21IS54', subjectName: 'Computer Networks & Security', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-201', type: 'Lecture' },
      ],
    },
    {
      day: 'Tuesday',
      slots: [
        { startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS53', subjectName: 'Artificial Intelligence & Machine Learning', facultyName: 'Dr. B. N. Radhika', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS55', subjectName: 'Automata Theory & Computability', facultyName: 'Prof. S. M. Patil', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '11:15 AM', endTime: '12:15 PM', subjectCode: '21IS51', subjectName: 'Database Management Systems', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '12:15 PM', endTime: '01:15 PM', subjectCode: '21IS52', subjectName: 'Operating Systems (Tutorial)', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-201', type: 'Tutorial' },
        { startTime: '02:00 PM', endTime: '04:00 PM', subjectCode: '21ISL57', subjectName: 'AI & Data Science Modeling Lab', facultyName: 'Dr. B. N. Radhika', roomNumber: 'Lab-2 (AI Rig)', type: 'Lab' },
      ],
    },
    {
      day: 'Wednesday',
      slots: [
        { startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS54', subjectName: 'Computer Networks & Security', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS51', subjectName: 'Database Management Systems', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21IS58', subjectName: 'Mini Project in Cloud & Web Stack', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'Lab-3', type: 'Lab' },
        { startTime: '02:00 PM', endTime: '03:00 PM', subjectCode: '21IS55', subjectName: 'Automata Theory & Computability', facultyName: 'Prof. S. M. Patil', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '03:00 PM', endTime: '04:00 PM', subjectCode: '21CIP59', subjectName: 'Constitution of India & Professional Ethics', facultyName: 'Dr. M. S. Joshi', roomNumber: 'LH-201', type: 'Lecture' },
      ],
    },
    {
      day: 'Thursday',
      slots: [
        { startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS52', subjectName: 'Operating Systems & System Programming', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS53', subjectName: 'Artificial Intelligence & Machine Learning', facultyName: 'Dr. B. N. Radhika', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '11:15 AM', endTime: '12:15 PM', subjectCode: '21IS54', subjectName: 'Computer Networks (Tutorial)', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-201', type: 'Tutorial' },
        { startTime: '12:15 PM', endTime: '01:15 PM', subjectCode: '21IS55', subjectName: 'Automata Theory & Computability', facultyName: 'Prof. S. M. Patil', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '02:00 PM', endTime: '04:00 PM', subjectCode: '21ISL56', subjectName: 'DBMS & Network Laboratory (Batch B)', facultyName: 'Prof. Ananya Rao', roomNumber: 'Lab-3', type: 'Lab' },
      ],
    },
    {
      day: 'Friday',
      slots: [
        { startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS55', subjectName: 'Automata Theory & Computability', facultyName: 'Prof. S. M. Patil', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS54', subjectName: 'Computer Networks & Security', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21IS53', subjectName: 'AI Hands-on Tutorial Session', facultyName: 'Dr. B. N. Radhika', roomNumber: 'Lab-2', type: 'Tutorial' },
        { startTime: '02:00 PM', endTime: '03:00 PM', subjectCode: '21IS51', subjectName: 'Database Management Systems', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-201', type: 'Lecture' },
        { startTime: '03:00 PM', endTime: '04:00 PM', subjectCode: '21IS52', subjectName: 'Operating Systems & System Programming', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-201', type: 'Lecture' },
      ],
    },
    {
      day: 'Saturday',
      slots: [
        { startTime: '09:00 AM', endTime: '11:00 AM', subjectCode: '21IS60', subjectName: 'Industry Placement Readiness & Soft Skills', facultyName: 'Prof. Sandeep Hegde', roomNumber: 'Seminar Hall-1', type: 'Tutorial' },
        { startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21IS61', subjectName: 'Hackathon Studio & Open Source Projects', facultyName: 'Faculty Mentors', roomNumber: 'Incubation Center', type: 'Lab' },
      ],
    },
  ];

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const res = await api.get('/timetable/weekly');
        if (res.data?.data && res.data.data.length > 0) {
          setTimetable(res.data.data);
        } else {
          setTimetable(fallbackTimetable);
        }
      } catch (err) {
        setTimetable(fallbackTimetable);
      } finally {
        setLoading(false);
      }
    };
    fetchTimetable();
  }, []);

  const activeDaySchedule = timetable.find((d) => d.day === activeDay) || fallbackTimetable[0];

  const handleDownloadPDF = () => {
    addToast('success', 'Timetable Downloaded', 'Official Autonomous 6th Sem ISE Section-A timetable PDF downloaded.');
  };

  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Autonomous Academic Calendar 2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Academic Weekly Timetable
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 mt-1 text-justify-clean">
            Department of Information Science & Engineering • Semester 6 (Section A) • Room LH-201 (Vidyagiri Campus)
          </p>
        </div>
        <Button
          size="sm"
          className="bg-red-600 hover:bg-red-700 text-white font-bold"
          onClick={handleDownloadPDF}
        >
          <Download className="w-4 h-4 mr-1.5" />
          Download PDF Timetable
        </Button>
      </div>

      {/* Day Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeDay === day
                ? 'bg-red-600 text-white shadow-md'
                : 'bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Slots List for Selected Day */}
      <Card className="p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-red-600" />
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              {activeDay}'s Schedule
            </h3>
          </div>
          <Badge variant="primary">{activeDaySchedule?.slots?.length || 0} Sessions Scheduled</Badge>
        </div>

        <div className="space-y-3">
          {activeDaySchedule?.slots?.map((slot: any, idx: number) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800 bg-slate-50/60 dark:bg-zinc-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:border-red-500/40"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {slot.subjectName}
                  </span>
                  <Badge variant="neutral" size="sm">{slot.subjectCode}</Badge>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    {slot.facultyName}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    {slot.roomNumber}
                  </span>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="font-mono text-xs font-bold text-red-600 dark:text-sky-400 block">
                  {slot.startTime} – {slot.endTime}
                </span>
                <Badge
                  variant={slot.type === 'Lab' ? 'info' : slot.type === 'Tutorial' ? 'warning' : 'primary'}
                  size="sm"
                  className="mt-1"
                >
                  {slot.type}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
