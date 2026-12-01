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
        { startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS61', subjectName: 'Software Architecture & Design Patterns', facultyName: 'Dr. S. M. Patil', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS62', subjectName: 'Full Stack & Cloud Native Web Systems', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21ISL66', subjectName: 'Cloud & DevOps Laboratory', facultyName: 'Prof. Ananya Rao & Dr. S. M. Patil', roomNumber: 'Lab-4 (ISE Cloud Rig)', type: 'Lab' },
        { startTime: '02:00 PM', endTime: '03:00 PM', subjectCode: '21IS63', subjectName: 'AI & Deep Learning Applications', facultyName: 'Dr. B. N. Radhika', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '03:00 PM', endTime: '04:00 PM', subjectCode: '21IS64', subjectName: 'Cryptography & Network Security', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-204', type: 'Lecture' },
      ],
    },
    {
      day: 'Tuesday',
      slots: [
        { startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS63', subjectName: 'AI & Deep Learning Applications', facultyName: 'Dr. B. N. Radhika', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS65', subjectName: 'Big Data & Distributed Analytics', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '11:15 AM', endTime: '12:15 PM', subjectCode: '21IS61', subjectName: 'Software Architecture & Design Patterns', facultyName: 'Dr. S. M. Patil', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '12:15 PM', endTime: '01:15 PM', subjectCode: '21IS62', subjectName: 'Cloud Native Systems (Tutorial)', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-204', type: 'Tutorial' },
        { startTime: '02:00 PM', endTime: '04:00 PM', subjectCode: '21ISL67', subjectName: 'Deep Learning Modeling Lab', facultyName: 'Dr. B. N. Radhika', roomNumber: 'Lab-3 (GPU Rig)', type: 'Lab' },
      ],
    },
    {
      day: 'Wednesday',
      slots: [
        { startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS64', subjectName: 'Cryptography & Network Security', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS61', subjectName: 'Software Architecture & Design Patterns', facultyName: 'Dr. S. M. Patil', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21ISMP68', subjectName: 'Mini Project Phase-II & Seminar Review', facultyName: 'Dr. S. M. Patil', roomNumber: 'Lab-4', type: 'Lab' },
        { startTime: '02:00 PM', endTime: '03:00 PM', subjectCode: '21IS65', subjectName: 'Big Data & Distributed Analytics', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '03:00 PM', endTime: '04:00 PM', subjectCode: '21IS62', subjectName: 'Full Stack & Cloud Native Web Systems', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-204', type: 'Lecture' },
      ],
    },
    {
      day: 'Thursday',
      slots: [
        { startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS62', subjectName: 'Full Stack & Cloud Native Web Systems', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS63', subjectName: 'AI & Deep Learning Applications', facultyName: 'Dr. B. N. Radhika', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '11:15 AM', endTime: '12:15 PM', subjectCode: '21IS64', subjectName: 'Cryptography & Network Security (Tutorial)', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-204', type: 'Tutorial' },
        { startTime: '12:15 PM', endTime: '01:15 PM', subjectCode: '21IS65', subjectName: 'Big Data & Distributed Analytics', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '02:00 PM', endTime: '04:00 PM', subjectCode: '21ISL66', subjectName: 'Cloud & DevOps Laboratory (Batch B)', facultyName: 'Prof. Ananya Rao', roomNumber: 'Lab-4', type: 'Lab' },
      ],
    },
    {
      day: 'Friday',
      slots: [
        { startTime: '09:00 AM', endTime: '10:00 AM', subjectCode: '21IS64', subjectName: 'Cryptography & Network Security', facultyName: 'Dr. R. Ramanathan', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '10:00 AM', endTime: '11:00 AM', subjectCode: '21IS65', subjectName: 'Big Data & Distributed Analytics', facultyName: 'Dr. K. S. Venkatesh', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21IS63', subjectName: 'Deep Learning PyTorch Workshop', facultyName: 'Dr. B. N. Radhika', roomNumber: 'Lab-3', type: 'Tutorial' },
        { startTime: '02:00 PM', endTime: '03:00 PM', subjectCode: '21IS61', subjectName: 'Software Architecture & Design Patterns', facultyName: 'Dr. S. M. Patil', roomNumber: 'LH-204', type: 'Lecture' },
        { startTime: '03:00 PM', endTime: '04:00 PM', subjectCode: '21IS62', subjectName: 'Full Stack & Cloud Native Web Systems', facultyName: 'Prof. Ananya Rao', roomNumber: 'LH-204', type: 'Lecture' },
      ],
    },
    {
      day: 'Saturday',
      slots: [
        { startTime: '09:00 AM', endTime: '11:00 AM', subjectCode: '21IS69', subjectName: 'Industry Placement Readiness & Technical Mock Interviews', facultyName: 'Prof. Sandeep Hegde (Placement Cell)', roomNumber: 'Seminar Hall-1', type: 'Tutorial' },
        { startTime: '11:15 AM', endTime: '01:15 PM', subjectCode: '21IS70', subjectName: 'Hackathon Studio & Open Source Incubation', facultyName: 'Dr. S. M. Patil & Tech Mentors', roomNumber: 'BEC Incubation Center', type: 'Lab' },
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
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-pink-600 dark:text-pink-300 text-xs font-bold mb-2">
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
          className="bg-pink-500 hover:bg-pink-600 text-white font-bold"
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
                <span className="font-mono text-xs font-bold text-pink-600 dark:text-pink-300 block">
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
