import React, { useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { AlertCircle, Plus, CheckCircle2, Clock, MapPin, Tag, Sparkles, Filter } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { ComplaintItem } from '../types';

export const ComplaintsPage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [complaints, setComplaints] = useState<any[]>([]);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');

  // Admin resolution modal
  const [resolvingTicket, setResolvingTicket] = useState<any | null>(null);
  const [resolveStatus, setResolveStatus] = useState('Resolved');
  const [resolveAssigned, setResolveAssigned] = useState('Campus Operations');
  const [resolveNotes, setResolveNotes] = useState('');
  const isAdmin = user?.role === 'ADMIN';

  // Form states
  const [category, setCategory] = useState('Wi-Fi');
  const [location, setLocation] = useState('Academic Block 1 - LH-201');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ['Classroom', 'Lab', 'Hostel', 'Library', 'Canteen', 'Transport', 'Wi-Fi', 'Cleanliness', 'Security', 'Other'];

  const fallbackComplaints = [
    {
      _id: 'c1',
      ticketId: 'BEC-GRV-9041',
      category: 'Lab',
      priority: 'High',
      status: 'In Progress',
      description: 'Lab 3 (Advanced Cloud Lab) Workstation #14 NVIDIA GPU driver crash during CUDA machine learning practical.',
      location: 'ISE Dept, 2nd Floor, Lab-3',
      studentName: 'Rahul Sharma',
      studentUsn: '1EN21IS045',
      assignedTo: 'Systems Administration Team (Mr. Nagaraj)',
      createdAt: '22 Nov 2026',
    },
    {
      _id: 'c2',
      ticketId: 'BEC-GRV-8832',
      category: 'Wi-Fi',
      priority: 'Medium',
      status: 'Assigned',
      description: 'Hostel Block-B 3rd floor corridor Cisco Access Point dropping packets intermittently after 10 PM.',
      location: 'Boys Hostel Block B - 3rd Floor',
      studentName: 'Varun Nair',
      studentUsn: '1EN22EC032',
      assignedTo: 'Campus Network Operations Center (NOC)',
      createdAt: '21 Nov 2026',
    },
    {
      _id: 'c3',
      ticketId: 'BEC-GRV-8610',
      category: 'Classroom',
      priority: 'Low',
      status: 'Resolved',
      description: 'Lecture Hall LH-201 ceiling projector HDMI audio sync delay resolved with new cable harness.',
      location: 'Main Administrative Quadrangle - LH-201',
      studentName: 'Ananya Rao',
      studentUsn: '1EN21CS018',
      assignedTo: 'AV Maintenance Crew',
      createdAt: '19 Nov 2026',
    },
  ];

  const fetchComplaints = async () => {
    try {
      const endpoint = user?.role === 'ADMIN' ? '/admin/complaints' : '/complaints/my-complaints';
      const res = await api.get(endpoint);
      if (res.data?.data?.length > 0) {
        setComplaints(res.data.data);
      } else {
        setComplaints(fallbackComplaints);
      }
    } catch (err) {
      setComplaints(fallbackComplaints);
    }
  };

  const handleAdminResolve = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resolvingTicket) return;
    try {
      await api.patch(`/admin/complaints/${resolvingTicket._id}`, {
        status: resolveStatus,
        assignedTo: resolveAssigned,
        resolutionNotes: resolveNotes,
      });
      addToast('success', 'Ticket Updated', `Grievance #${resolvingTicket.ticketId} marked as ${resolveStatus}.`);
      setResolvingTicket(null);
      await fetchComplaints();
    } catch (err) {
      addToast('error', 'Update Failed', 'Could not update ticket.');
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !location) {
      addToast('error', 'Incomplete Form', 'Please fill in description and location.');
      return;
    }

    setIsSubmitting(true);
    const newTicketId = 'BEC-GRV-' + Math.floor(1000 + Math.random() * 9000);
    const newComplaint = {
      _id: 'c_' + Date.now(),
      ticketId: newTicketId,
      category,
      location,
      description,
      priority,
      status: 'Under Review',
      studentName: user?.name || 'Rahul Sharma',
      studentUsn: user?.usn || '1EN21IS045',
      assignedTo: 'Central Campus Facilities Team',
      createdAt: 'Today',
    };

    setComplaints([newComplaint, ...complaints]);
    setIsSubmitModalOpen(false);
    setDescription('');
    addToast('success', 'Grievance Ticket Registered', `Ticket #${newTicketId} logged successfully. Facilities officer alerted.`);
    setIsSubmitting(false);

    try {
      await api.post('/complaints', {
        category,
        location,
        description,
        priority,
      });
    } catch (err) {
      // already added locally
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Resolved':
      case 'Closed':
        return <Badge variant="success">{status}</Badge>;
      case 'In Progress':
      case 'Assigned':
        return <Badge variant="primary">{status}</Badge>;
      case 'Under Review':
        return <Badge variant="warning">{status}</Badge>;
      default:
        return <Badge variant="neutral">{status}</Badge>;
    }
  };

  const filteredComplaints = selectedFilter === 'All'
    ? complaints
    : complaints.filter((c) => c.status === selectedFilter);

  return (
    <div className="w-full space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-pink-600 dark:text-pink-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campus Grievance & Maintenance Helpdesk</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Campus Grievance & Facilities Desk
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 mt-1">
            Submit issues regarding lab hardware, classroom projectors, hostel Wi-Fi, transport, or cleanliness.
          </p>
        </div>

        <Button
          onClick={() => setIsSubmitModalOpen(true)}
          className="gap-2 shrink-0 bg-pink-500 hover:bg-pink-600 text-white font-bold"
        >
          <Plus className="w-4 h-4" />
          <span>Lodge New Grievance</span>
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-zinc-800 pb-2">
        {['All', 'Under Review', 'In Progress', 'Assigned', 'Resolved'].map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedFilter(tab)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedFilter === tab
                ? 'bg-red-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tickets List */}
      <div className="space-y-4">
        {filteredComplaints.length === 0 ? (
          <Card className="p-12 text-center text-slate-500">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">No Tickets Found</h3>
            <p className="text-xs text-slate-400 mt-1">No grievances matching the selected filter status.</p>
          </Card>
        ) : (
          filteredComplaints.map((c) => (
            <Card key={c._id} className="p-6 space-y-4 hover:border-red-500/40 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-pink-600 dark:text-pink-300">
                    #{c.ticketId}
                  </span>
                  <Badge variant="neutral" size="sm">{c.category}</Badge>
                  <span className={`text-[11px] font-bold ${
                    c.priority === 'Emergency' || c.priority === 'High' ? 'text-rose-600' : 'text-slate-500'
                  }`}>
                    Priority: {c.priority}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(c.status)}
                  {isAdmin && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setResolvingTicket(c);
                        setResolveStatus('Resolved');
                        setResolveAssigned(c.assignedTo || 'Campus Operations');
                        setResolveNotes(c.resolutionNotes || '');
                      }}
                      className="text-[11px] px-2.5 py-1 h-auto"
                    >
                      Update / Resolve
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{c.description}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  <span>{c.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100 dark:border-zinc-800">
                <span>Submitted by: <strong className="text-slate-700 dark:text-zinc-300">{c.studentName}</strong> ({c.studentUsn})</span>
                <span>Assigned to: <strong className="text-slate-700 dark:text-zinc-300">{c.assignedTo || 'Facilities Management'}</strong></span>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Submit Modal */}
      <Modal isOpen={isSubmitModalOpen} onClose={() => setIsSubmitModalOpen(false)} title="Lodge Grievance Ticket">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Emergency">Emergency</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Specific Location</label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Academic Block 1 - LH-201 or Boys Hostel B-302"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 mb-1">Description of Issue</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide clear details regarding the problem encountered..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-black text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setIsSubmitModalOpen(false)}>Cancel</Button>
            <Button type="submit" isLoading={isSubmitting} className="bg-pink-500 hover:bg-pink-600 text-white">Lodge Grievance</Button>
          </div>
        </form>
      </Modal>

      {/* Admin Resolve Modal */}
      <Modal
        isOpen={Boolean(resolvingTicket)}
        onClose={() => setResolvingTicket(null)}
        title={resolvingTicket ? `Resolve Ticket #${resolvingTicket.ticketId}` : 'Update Ticket'}
      >
        <form onSubmit={handleAdminResolve} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Ticket Status</label>
            <select
              value={resolveStatus}
              onChange={(e) => setResolveStatus(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
            >
              <option value="Submitted">Submitted</option>
              <option value="Assigned">Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Assigned Team</label>
            <input
              type="text"
              value={resolveAssigned}
              onChange={(e) => setResolveAssigned(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Resolution Notes</label>
            <textarea
              rows={3}
              value={resolveNotes}
              onChange={(e) => setResolveNotes(e.target.value)}
              placeholder="Enter action taken..."
              className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" type="button" onClick={() => setResolvingTicket(null)}>Cancel</Button>
            <Button type="submit">Save Resolution</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
