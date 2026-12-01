import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { ArrowRight, Users, GraduationCap, FlaskConical, Plus, Trash2 } from 'lucide-react';
import api from '../services/api';
import { DepartmentItem } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

export const DepartmentsPage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [departments, setDepartments] = useState<DepartmentItem[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formState, setFormState] = useState({
    code: '',
    name: '',
    description: '',
    hodName: 'Dr. S. M. Patil',
    totalStudents: '180',
    totalFaculty: '18',
  });

  const isAdmin = user?.role === 'ADMIN';

  const fetchDepartments = async () => {
    try {
      const res = await api.get('/departments');
      setDepartments(res.data.data || []);
    } catch (err) {
      console.error('Failed to load departments', err);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleAddDepartment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.code.trim() || !formState.name.trim()) return;
    setIsSaving(true);
    try {
      await api.post('/departments', formState);
      addToast('success', 'Department Created', `${formState.name} (${formState.code.toUpperCase()}) added to BEC database.`);
      setShowAddModal(false);
      setFormState({ code: '', name: '', description: '', hodName: 'Dr. S. M. Patil', totalStudents: '180', totalFaculty: '18' });
      await fetchDepartments();
    } catch (err: any) {
      addToast('error', 'Failed', err.response?.data?.message || 'Could not create department.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteDepartment = async (code: string, name: string) => {
    try {
      await api.delete(`/departments/${code}`);
      addToast('info', 'Department Removed', `Removed ${name} (${code}).`);
      await fetchDepartments();
    } catch (err) {
      addToast('error', 'Delete Failed', 'Could not delete department.');
    }
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-pink-200/60 dark:border-zinc-800 pb-6">
        <div className="max-w-3xl space-y-3">
          <Badge variant="primary">Academic Units • BEC Bagalkote</Badge>
          <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
            Engineering & Technology Departments
          </h1>
          <p className="text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed text-justify-clean">
            Basaveshwar Engineering College houses multidisciplinary engineering departments offering undergraduate
            B.E., postgraduate M.Tech, and doctoral Ph.D. degree programs backed by state-of-the-art research laboratories,
            high-performance computing clusters, and industry centers of excellence in Vidyagiri, Bagalkot.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {isAdmin && (
            <Button size="sm" onClick={() => setShowAddModal(true)} className="font-bold">
              <Plus className="w-4 h-4 mr-1.5" />
              Add Department
            </Button>
          )}
          <Link to="/campus-map">
            <Button variant="outline" size="sm">
              📍 View on Campus Map
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {departments.map((dept) => (
          <Card key={dept.code} hover className="overflow-hidden flex flex-col justify-between">
            <div>
              <div className="h-44 w-full relative overflow-hidden">
                <img
                  src={dept.image || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800'}
                  alt={dept.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-lg bg-zinc-900/85 backdrop-blur-md text-pink-300 text-xs font-bold uppercase tracking-wider border border-pink-400/30">
                    {dept.code}
                  </span>
                </div>
                {isAdmin && (
                  <button
                    onClick={() => handleDeleteDepartment(dept.code, dept.name)}
                    className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/75 text-pink-300 hover:bg-pink-500 hover:text-white transition-colors"
                    title="Delete Department"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="p-6 space-y-3">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{dept.name}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                  {dept.description}
                </p>

                <div className="grid grid-cols-3 gap-2 py-3 border-y border-pink-100 dark:border-zinc-800 text-center">
                  <div>
                    <div className="flex items-center justify-center gap-1 text-zinc-400">
                      <Users className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Students</span>
                    </div>
                    <p className="font-bold text-sm text-zinc-900 dark:text-zinc-200 mt-0.5">{dept.totalStudents}</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-zinc-400">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Faculty</span>
                    </div>
                    <p className="font-bold text-sm text-zinc-900 dark:text-zinc-200 mt-0.5">{dept.totalFaculty}</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-zinc-400">
                      <FlaskConical className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Labs</span>
                    </div>
                    <p className="font-bold text-sm text-zinc-900 dark:text-zinc-200 mt-0.5">{dept.labs?.length || 4}</p>
                  </div>
                </div>

                <div className="text-xs text-zinc-500">
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">HOD: </span>
                  {dept.hodName}
                </div>
              </div>
            </div>

            <div className="p-6 pt-0">
              <Link to={`/departments/${dept.code}`}>
                <Button className="w-full justify-between" size="sm">
                  <span>View Department Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>

      {/* Admin Add Department Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Add Academic Department</h3>
            <form onSubmit={handleAddDepartment} className="space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Code *</label>
                  <input
                    type="text"
                    required
                    value={formState.code}
                    onChange={(e) => setFormState({ ...formState, code: e.target.value })}
                    placeholder="e.g. AIML"
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs uppercase"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold mb-1">Department Name *</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Artificial Intelligence & ML"
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Head of Department (HOD)</label>
                <input
                  type="text"
                  value={formState.hodName}
                  onChange={(e) => setFormState({ ...formState, hodName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Students Intake</label>
                  <input
                    type="number"
                    value={formState.totalStudents}
                    onChange={(e) => setFormState({ ...formState, totalStudents: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Faculty Count</label>
                  <input
                    type="number"
                    value={formState.totalFaculty}
                    onChange={(e) => setFormState({ ...formState, totalFaculty: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  placeholder="Describe curriculum, research focus & labs..."
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowAddModal(false)}>Cancel</Button>
                <Button size="sm" type="submit" isLoading={isSaving}>Create Department</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
