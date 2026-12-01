import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Search,
  Plus,
  ExternalLink,
  Trash2,
  FileText,
  User,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card3D } from '../components/3d/Card3D';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

interface NoteItem {
  _id: string;
  title: string;
  subjectCode: string;
  subjectName: string;
  department: string;
  semester: number;
  section: string;
  moduleNumber: string;
  content: string;
  resourceUrl: string;
  uploadedBy: string;
  uploadedAt: string;
}

export const NotesPage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();

  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState('ALL');
  const [search, setSearch] = useState('');

  // Upload Note Modal
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formState, setFormState] = useState({
    title: '',
    subjectCode: '21IS61',
    subjectName: 'Software Architecture & Design Patterns',
    department: 'ISE',
    section: 'ALL',
    moduleNumber: 'Module 1',
    content: '',
    resourceUrl: 'https://github.com/bec-ise-notes/',
  });

  const canManageNotes = user?.role === 'FACULTY' || user?.role === 'HOD' || user?.role === 'ADMIN';

  const subjects = [
    { code: '21IS61', name: 'Software Architecture & Design Patterns' },
    { code: '21IS62', name: 'Full Stack & Cloud Native Web Systems' },
    { code: '21IS63', name: 'AI & Deep Learning Applications' },
    { code: '21IS64', name: 'Cryptography & Network Security' },
    { code: '21IS65', name: 'Big Data & Distributed Analytics' },
    { code: '21ISL66', name: 'Cloud & DevOps Laboratory' },
  ];

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await api.get('/notes', {
        params: {
          subjectCode: selectedSubject !== 'ALL' ? selectedSubject : undefined,
          search: search || undefined,
        },
      });
      setNotes(res.data.data || []);
    } catch (err) {
      console.error('Failed to fetch notes', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [selectedSubject, search]);

  const handleUploadNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.title.trim()) return;
    setIsSubmitting(true);
    try {
      await api.post('/notes', formState);
      addToast('success', 'Study Notes Published', `"${formState.title}" is now available to all students.`);
      setShowUploadModal(false);
      setFormState({
        ...formState,
        title: '',
        content: '',
      });
      await fetchNotes();
    } catch (err: any) {
      addToast('error', 'Upload Failed', err.response?.data?.message || 'Could not publish study notes.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteNote = async (id: string, title: string) => {
    try {
      await api.delete(`/notes/${id}`);
      addToast('info', 'Note Removed', `Removed "${title}" from repository.`);
      await fetchNotes();
    } catch (err) {
      addToast('error', 'Delete Failed', 'Could not delete note.');
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-pink-200/35">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <Badge variant="primary" className="bg-white/25 text-white border-white/30">
              <Sparkles className="w-3 h-3 mr-1" />
              BEC Digital Course Repository
            </Badge>
            <span className="text-xs text-pink-100 font-mono">6th Sem Autonomous</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Faculty Lecture Notes & Study Materials
          </h1>
          <p className="text-xs sm:text-sm text-pink-50/90 text-justify-clean">
            Access module-wise lecture notes, lab manuals, and reference repositories published by department faculty for Divisions A, B, and C.
          </p>
        </div>

        {canManageNotes && (
          <Button
            size="sm"
            variant="pink"
            onClick={() => setShowUploadModal(true)}
            className="shrink-0 font-bold"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Upload Study Notes
          </Button>
        )}
      </div>

      {/* Filters & Search */}
      <div className="p-4 rounded-2xl glass-panel flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => setSelectedSubject('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedSubject === 'ALL'
                ? 'bg-pink-500 text-white shadow-sm'
                : 'bg-white/80 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-pink-200/60 dark:border-zinc-800'
            }`}
          >
            All Subjects
          </button>
          {subjects.map((sub) => (
            <button
              key={sub.code}
              onClick={() => setSelectedSubject(sub.code)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedSubject === sub.code
                  ? 'bg-pink-500 text-white shadow-sm'
                  : 'bg-white/80 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-pink-200/60 dark:border-zinc-800'
              }`}
            >
              {sub.code}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-pink-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search module or topic..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white/90 dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:border-pink-400"
          />
        </div>
      </div>

      {/* Notes Grid */}
      {loading ? (
        <div className="p-10 text-center text-xs text-zinc-500">Loading study notes...</div>
      ) : notes.length === 0 ? (
        <div className="p-10 text-center glass-panel rounded-2xl text-xs text-zinc-500">
          No study notes matched your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <Card3D key={note._id} glowColor="pink" intensity={8}>
              <div className="p-6 h-full flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-pink-50 dark:bg-pink-950/50 text-pink-600 dark:text-pink-300 border border-pink-200 dark:border-pink-400/30">
                      {note.subjectCode} • {note.moduleNumber}
                    </span>
                    <Badge variant="neutral" size="sm">
                      {note.department} • Div {note.section}
                    </Badge>
                  </div>

                  <h3 className="font-bold text-base text-zinc-900 dark:text-white leading-snug">
                    {note.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-pink-600 dark:text-pink-300">
                    {note.subjectName}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed text-justify-clean">
                    {note.content}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-pink-100 dark:border-zinc-800">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-pink-400" />
                      {note.uploadedBy}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                      {note.uploadedAt}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={note.resourceUrl || 'https://www.becbgk.edu/'}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1"
                    >
                      <Button size="sm" variant="primary" className="w-full text-xs font-bold">
                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                        Open / Download Notes
                      </Button>
                    </a>
                    {canManageNotes && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteNote(note._id, note.title)}
                        title="Delete Note"
                        className="px-2.5"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-pink-600" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card3D>
          ))}
        </div>
      )}

      {/* Upload Study Notes Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-pink-500" />
              <span>Upload Study Notes for Students</span>
            </h3>
            <form onSubmit={handleUploadNote} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Note Title *
                </label>
                <input
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  placeholder="e.g. Module 4: Distributed Consensus & Raft Protocol"
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Subject</label>
                  <select
                    value={formState.subjectCode}
                    onChange={(e) => {
                      const sub = subjects.find((s) => s.code === e.target.value);
                      setFormState({
                        ...formState,
                        subjectCode: e.target.value,
                        subjectName: sub?.name || e.target.value,
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    {subjects.map((sub) => (
                      <option key={sub.code} value={sub.code}>{sub.code} - {sub.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Target Division</label>
                  <select
                    value={formState.section}
                    onChange={(e) => setFormState({ ...formState, section: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    <option value="ALL">All Divisions (A, B & C)</option>
                    <option value="A">Division A</option>
                    <option value="B">Division B</option>
                    <option value="C">Division C</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Module / Unit</label>
                  <input
                    type="text"
                    value={formState.moduleNumber}
                    onChange={(e) => setFormState({ ...formState, moduleNumber: e.target.value })}
                    placeholder="e.g. Module 4"
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Resource / PDF URL</label>
                  <input
                    type="url"
                    value={formState.resourceUrl}
                    onChange={(e) => setFormState({ ...formState, resourceUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Topics Covered & Summary
                </label>
                <textarea
                  rows={3}
                  value={formState.content}
                  onChange={(e) => setFormState({ ...formState, content: e.target.value })}
                  placeholder="Summarize key concepts, formulas, or lab instructions..."
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" size="sm" onClick={() => setShowUploadModal(false)}>Cancel</Button>
                <Button type="submit" size="sm" isLoading={isSubmitting}>Publish Notes</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default NotesPage;
