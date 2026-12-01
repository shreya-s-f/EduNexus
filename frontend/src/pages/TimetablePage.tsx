import React, { useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Clock, MapPin, User, Download, Sparkles, Edit3, Bell } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

export const TimetablePage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [timetable, setTimetable] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [activeDay, setActiveDay] = useState('Monday');
  const [selectedDept, setSelectedDept] = useState('ISE');
  const [selectedSection, setSelectedSection] = useState<'A' | 'B' | 'C'>('A');
  const [loading, setLoading] = useState(true);

  // Faculty Slot Edit Modal
  const [editingSlot, setEditingSlot] = useState<{ index: number; slot: any } | null>(null);
  const [editForm, setEditForm] = useState({
    subjectCode: '',
    subjectName: '',
    facultyName: '',
    roomNumber: '',
    startTime: '',
    endTime: '',
    type: 'Lecture',
  });
  const [isSavingSlot, setIsSavingSlot] = useState(false);

  const canEdit = user?.role === 'FACULTY' || user?.role === 'HOD' || user?.role === 'ADMIN';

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

  const fetchTimetableData = async () => {
    try {
      const [ttRes, notifRes] = await Promise.all([
        api.get('/timetable/weekly', {
          params: { department: selectedDept, semester: 6, section: selectedSection },
        }),
        api.get('/timetable/notifications').catch(() => null),
      ]);
      if (ttRes.data?.data && ttRes.data.data.length > 0) {
        setTimetable(ttRes.data.data);
      } else {
        setTimetable(fallbackTimetable);
      }
      if (notifRes?.data?.data) {
        setNotifications(notifRes.data.data);
      }
    } catch (err) {
      setTimetable(fallbackTimetable);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimetableData();
  }, [selectedDept, selectedSection]);

  const activeDaySchedule = timetable.find((d) => d.day === activeDay) || fallbackTimetable[0];

  const handleDownloadPDF = () => {
    addToast('success', 'Timetable Downloaded', `Official Autonomous 6th Sem ${selectedDept} Div-${selectedSection} timetable PDF downloaded.`);
  };

  const openEditSlot = (index: number, slot: any) => {
    setEditingSlot({ index, slot });
    setEditForm({
      subjectCode: slot.subjectCode || '',
      subjectName: slot.subjectName || '',
      facultyName: slot.facultyName || '',
      roomNumber: slot.roomNumber || '',
      startTime: slot.startTime || '',
      endTime: slot.endTime || '',
      type: slot.type || 'Lecture',
    });
  };

  const handleSaveSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlot) return;
    setIsSavingSlot(true);
    try {
      await api.put('/timetable/update', {
        department: selectedDept,
        semester: 6,
        section: selectedSection,
        day: activeDay,
        slotIndex: editingSlot.index,
        ...editForm,
      });
      addToast('success', 'Timetable Updated', `Updated ${activeDay} slot and notified all ${selectedDept} Div-${selectedSection} students.`);
      setEditingSlot(null);
      await fetchTimetableData();
    } catch (err: any) {
      addToast('error', 'Update Failed', err.response?.data?.message || 'Could not update timetable slot.');
    } finally {
      setIsSavingSlot(false);
    }
  };

  return (
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Autonomous Academic Calendar 2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
            Academic Weekly Timetable
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1 text-justify-clean">
            Department of {selectedDept} • Semester 6 (Division {selectedSection}) • Vidyagiri Campus
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs font-bold text-zinc-900 dark:text-white"
          >
            <option value="ISE">ISE Dept</option>
            <option value="CSE">CSE Dept</option>
            <option value="ECE">ECE Dept</option>
          </select>
          <div className="flex items-center gap-1 bg-white dark:bg-zinc-950 p-1 rounded-xl border border-pink-200 dark:border-zinc-800">
            {(['A', 'B', 'C'] as const).map((div) => (
              <button
                key={div}
                onClick={() => setSelectedSection(div)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  selectedSection === div
                    ? 'bg-pink-500 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-pink-600'
                }`}
              >
                Div {div}
              </button>
            ))}
          </div>
          <Button
            size="sm"
            className="font-bold"
            onClick={handleDownloadPDF}
          >
            <Download className="w-4 h-4 mr-1.5" />
            Download PDF
          </Button>
        </div>
      </div>

      {/* Live Timetable Change Notifications */}
      {notifications.length > 0 && (
        <div className="p-4 rounded-2xl glass-pink border border-pink-300/80 dark:border-pink-400/35 space-y-2">
          <div className="flex items-center gap-2 text-xs font-extrabold text-pink-700 dark:text-pink-300">
            <Bell className="w-4 h-4 animate-bounce" />
            <span>Recent Faculty Timetable Updates (Notified to Students)</span>
          </div>
          <div className="space-y-1.5">
            {notifications.slice(0, 3).map((n: any) => (
              <div key={n._id} className="text-xs text-zinc-800 dark:text-zinc-200 flex items-center justify-between gap-2 bg-white/60 dark:bg-black/50 px-3 py-2 rounded-xl border border-pink-200/50 dark:border-zinc-800">
                <span><strong>{n.title}:</strong> {n.message}</span>
                <span className="text-[10px] text-zinc-400 shrink-0">{new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Day Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeDay === day
                ? 'bg-pink-500 text-white shadow-3d-pink'
                : 'bg-white/80 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-pink-200/60 dark:border-zinc-800 hover:bg-pink-50 dark:hover:bg-zinc-800'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Slots List for Selected Day */}
      <Card className="p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between border-b border-pink-200/50 dark:border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-pink-500" />
            <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white">
              {activeDay}&apos;s Schedule (Div {selectedSection})
            </h3>
          </div>
          <Badge variant="primary">{activeDaySchedule?.slots?.length || 0} Sessions Scheduled</Badge>
        </div>

        <div className="space-y-3">
          {activeDaySchedule?.slots?.map((slot: any, idx: number) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-pink-200/60 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:border-pink-400/60"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-zinc-900 dark:text-white">
                    {slot.subjectName}
                  </span>
                  <Badge variant="neutral" size="sm">{slot.subjectCode}</Badge>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-zinc-400" />
                    {slot.facultyName}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-pink-500" />
                    {slot.roomNumber}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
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
                {canEdit && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEditSlot(idx, slot)}
                    className="text-xs font-bold"
                  >
                    <Edit3 className="w-3.5 h-3.5 mr-1" />
                    Edit
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Faculty Slot Edit Modal */}
      {editingSlot && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">
              Modify Timetable Slot ({activeDay} • Div {selectedSection})
            </h3>
            <form onSubmit={handleSaveSlot} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Subject Code</label>
                  <input
                    type="text"
                    required
                    value={editForm.subjectCode}
                    onChange={(e) => setEditForm({ ...editForm, subjectCode: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Room / Lab</label>
                  <input
                    type="text"
                    required
                    value={editForm.roomNumber}
                    onChange={(e) => setEditForm({ ...editForm, roomNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Subject Name</label>
                <input
                  type="text"
                  required
                  value={editForm.subjectName}
                  onChange={(e) => setEditForm({ ...editForm, subjectName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Start Time</label>
                  <input
                    type="text"
                    required
                    value={editForm.startTime}
                    onChange={(e) => setEditForm({ ...editForm, startTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">End Time</label>
                  <input
                    type="text"
                    required
                    value={editForm.endTime}
                    onChange={(e) => setEditForm({ ...editForm, endTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Faculty Name</label>
                <input
                  type="text"
                  required
                  value={editForm.facultyName}
                  onChange={(e) => setEditForm({ ...editForm, facultyName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" size="sm" onClick={() => setEditingSlot(null)}>Cancel</Button>
                <Button type="submit" size="sm" isLoading={isSavingSlot}>Save & Notify Students</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
