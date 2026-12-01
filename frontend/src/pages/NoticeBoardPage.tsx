import React, { useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Search, Pin, Sparkles, Plus, Edit3 } from 'lucide-react';
import api from '../services/api';
import { NoticeItem } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

export const NoticeBoardPage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [notices, setNotices] = useState<NoticeItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [search, setSearch] = useState('');

  // Create / Modify Notice Modal
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    title: '',
    content: '',
    category: 'Academic',
    priority: 'High',
    department: 'ALL',
    isPinned: false,
  });
  const [isSaving, setIsSaving] = useState(false);

  const canManageNotices = user?.role === 'FACULTY' || user?.role === 'HOD' || user?.role === 'ADMIN';
  const categories = ['ALL', 'Examination', 'Placement', 'Academic', 'Events', 'General'];

  const fetchNotices = async () => {
    try {
      const res = await api.get('/notices', {
        params: {
          category: selectedCategory !== 'ALL' ? selectedCategory : undefined,
          search: search || undefined,
        },
      });
      setNotices(res.data.data || []);
    } catch (err) {
      console.error('Failed to load notices', err);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, [selectedCategory, search]);

  const openCreateModal = () => {
    setEditingId(null);
    setFormState({
      title: '',
      content: '',
      category: 'Academic',
      priority: 'High',
      department: 'ALL',
      isPinned: false,
    });
    setShowModal(true);
  };

  const openEditModal = (notice: NoticeItem) => {
    setEditingId(notice._id);
    setFormState({
      title: notice.title,
      content: notice.content,
      category: notice.category || 'General',
      priority: notice.priority || 'Medium',
      department: notice.department || 'ALL',
      isPinned: Boolean(notice.isPinned),
    });
    setShowModal(true);
  };

  const handleSaveNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.title.trim() || !formState.content.trim()) return;
    setIsSaving(true);
    try {
      if (editingId) {
        await api.put(`/notices/${editingId}`, formState);
        addToast('success', 'Notice Modified', 'Circular updated and visible to all students & staff.');
      } else {
        await api.post('/notices', formState);
        addToast('success', 'Notice Published', 'New circular published to everyone on EduNexus.');
      }
      setShowModal(false);
      await fetchNotices();
    } catch (err: any) {
      addToast('error', 'Save Failed', err.response?.data?.message || 'Could not save notice.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
            Digital Campus Notice Board
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Official institutional circulars, exam notifications, placement notices, and schedules — visible to all.
          </p>
        </div>

        {canManageNotices && (
          <Button size="sm" onClick={openCreateModal} className="font-bold shrink-0">
            <Plus className="w-4 h-4 mr-1.5" />
            Publish New Notice
          </Button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl glass-panel shadow-soft">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-pink-500 text-white shadow-sm'
                  : 'bg-white/80 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border border-pink-200/50 dark:border-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-pink-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search circulars..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/90 dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 text-xs focus:ring-2 focus:ring-pink-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Notices List */}
      <div className="space-y-4">
        {notices.map((n) => (
          <Card key={n._id} className="p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {n.isPinned && (
                  <span className="p-1 rounded bg-pink-100 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 text-[10px] font-bold flex items-center gap-1">
                    <Pin className="w-3 h-3" /> Pinned
                  </span>
                )}
                <Badge variant={n.priority === 'High' ? 'danger' : 'primary'} size="sm">
                  {n.category}
                </Badge>
                <span className="text-[11px] text-zinc-400">Date: {n.date}</span>
                {n.publishedBy && (
                  <span className="text-[11px] text-pink-600 dark:text-pink-300 font-semibold">
                    • By {n.publishedBy}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-[11px] font-bold ${n.priority === 'High' ? 'text-pink-600 dark:text-pink-300' : 'text-zinc-500'}`}>
                  Priority: {n.priority}
                </span>
                {canManageNotices && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEditModal(n)}
                    className="text-[11px] px-2.5 py-1 h-auto"
                  >
                    <Edit3 className="w-3 h-3 mr-1" />
                    Modify
                  </Button>
                )}
              </div>
            </div>

            <h3 className="text-base font-bold text-zinc-900 dark:text-white">{n.title}</h3>

            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">{n.content}</p>

            {n.summary && (
              <div className="p-3 rounded-xl bg-pink-50/70 dark:bg-pink-950/30 border border-pink-200/80 dark:border-pink-400/25 text-xs text-zinc-800 dark:text-pink-100 flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-pink-500 shrink-0 mt-0.5" />
                <span><strong>Summary:</strong> {n.summary}</span>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Create / Modify Notice Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">
              {editingId ? 'Modify Campus Notice' : 'Publish New Notice (Visible to All)'}
            </h3>
            <form onSubmit={handleSaveNotice} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  placeholder="e.g. CIE-II Revised Seating Arrangement & Hall Ticket Notice"
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Category</label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    {categories.filter((c) => c !== 'ALL').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Priority</label>
                  <select
                    value={formState.priority}
                    onChange={(e) => setFormState({ ...formState, priority: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Audience</label>
                  <select
                    value={formState.department}
                    onChange={(e) => setFormState({ ...formState, department: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    <option value="ALL">All Departments</option>
                    <option value="ISE">ISE Only</option>
                    <option value="CSE">CSE Only</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Notice Content *</label>
                <textarea
                  rows={4}
                  required
                  value={formState.content}
                  onChange={(e) => setFormState({ ...formState, content: e.target.value })}
                  placeholder="Enter full circular details..."
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                <input
                  type="checkbox"
                  checked={formState.isPinned}
                  onChange={(e) => setFormState({ ...formState, isPinned: e.target.checked })}
                  className="rounded border-pink-300 text-pink-500"
                />
                <span>Pin this notice at the top of the Notice Board</span>
              </label>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" size="sm" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button type="submit" size="sm" isLoading={isSaving}>
                  {editingId ? 'Save Changes' : 'Publish Notice'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default NoticeBoardPage;
