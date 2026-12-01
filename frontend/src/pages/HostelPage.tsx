import React, { useEffect, useState } from 'react';
import { BedDouble, CheckCircle2, Users, Building2, Plus } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

export const HostelPage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [hostels, setHostels] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [selectedHostel, setSelectedHostel] = useState('ALL');
  const isAdmin = user?.role === 'ADMIN';

  // Admin Modals
  const [showAddHostel, setShowAddHostel] = useState(false);
  const [hostelForm, setHostelForm] = useState({
    name: '',
    type: 'Boys',
    totalRooms: '80',
    wardenName: 'Prof. Basavaraj Patil',
    wardenPhone: '+91 8354 234180',
    annualFee: '68000',
  });

  const [showAddRoom, setShowAddRoom] = useState(false);
  const [roomForm, setRoomForm] = useState({
    hostelName: '',
    roomNumber: '',
    floor: '1',
    capacity: '2',
  });

  const fetchHostelData = async () => {
    try {
      const [hRes, rRes] = await Promise.all([
        api.get('/hostel'),
        api.get('/hostel/rooms', {
          params: selectedHostel !== 'ALL' ? { hostelName: selectedHostel } : undefined,
        }),
      ]);
      const hList = hRes.data.data || [];
      setHostels(hList);
      setRooms(rRes.data.data || []);
      if (hList.length > 0 && !roomForm.hostelName) {
        setRoomForm((prev) => ({ ...prev, hostelName: hList[0].name }));
      }
    } catch (err) {
      console.error('Failed to load hostels', err);
    }
  };

  useEffect(() => {
    fetchHostelData();
  }, [selectedHostel]);

  const handleApplyRoom = async (room: any) => {
    try {
      await api.post('/hostel/apply', {
        hostelName: room.hostelName,
        roomNumber: room.roomNumber,
      });
      addToast('success', 'Room Allocated', `Room ${room.roomNumber} in ${room.hostelName} allocated.`);
      await fetchHostelData();
    } catch (err: any) {
      addToast('warning', 'Allocation Notice', err.response?.data?.message || 'Room could not be allocated.');
    }
  };

  const handleCreateHostel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hostelForm.name.trim()) return;
    try {
      await api.post('/hostel', hostelForm);
      addToast('success', 'Hostel Block Added', `${hostelForm.name} added to BEC Residential Campus.`);
      setShowAddHostel(false);
      setHostelForm({ name: '', type: 'Boys', totalRooms: '80', wardenName: 'Prof. Basavaraj Patil', wardenPhone: '+91 8354 234180', annualFee: '68000' });
      await fetchHostelData();
    } catch (err) {
      addToast('error', 'Failed', 'Could not create hostel block.');
    }
  };

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomForm.hostelName || !roomForm.roomNumber.trim()) return;
    try {
      await api.post('/hostel/rooms', roomForm);
      addToast('success', 'Room Added', `Room ${roomForm.roomNumber} created in ${roomForm.hostelName}.`);
      setShowAddRoom(false);
      setRoomForm((prev) => ({ ...prev, roomNumber: '' }));
      await fetchHostelData();
    } catch (err) {
      addToast('error', 'Failed', 'Could not add room.');
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <Badge variant="primary" className="bg-white/25 text-white border-white/30 mb-2">
            BEC Residential Campus • Vidyagiri
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Hostel Blocks & Room Management</h1>
          <p className="text-xs sm:text-sm text-pink-50/90 mt-1">
            Inspect live hostel room capacity, student occupants, and warden allocations across BEC Bagalkote hostels.
          </p>
        </div>

        {isAdmin && (
          <div className="flex flex-wrap gap-2 shrink-0">
            <Button size="sm" variant="secondary" className="bg-white/15 hover:bg-white/25 text-white border-white/30" onClick={() => setShowAddHostel(true)}>
              <Plus className="w-4 h-4 mr-1" />
              Add Hostel Block
            </Button>
            <Button size="sm" variant="pink" onClick={() => setShowAddRoom(true)}>
              <Plus className="w-4 h-4 mr-1" />
              Add Room
            </Button>
          </div>
        )}
      </div>

      {/* Hostels Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hostels.map((h) => (
          <Card key={h._id} className="p-5 space-y-2">
            <div className="flex items-center justify-between">
              <Building2 className="w-5 h-5 text-pink-500" />
              <Badge variant="primary" size="sm">{h.type}</Badge>
            </div>
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white">{h.name}</h3>
            <p className="text-xs text-zinc-500">Warden: {h.wardenName} • {h.wardenPhone}</p>
            <p className="text-xs font-semibold text-pink-600 dark:text-pink-300">
              Capacity: {h.totalRooms} Rooms • ₹{h.annualFee?.toLocaleString('en-IN') || '65,000'}/yr
            </p>
          </Card>
        ))}
      </div>

      {/* Filter & Room Grid */}
      <Card className="p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-extrabold text-base text-zinc-900 dark:text-white flex items-center gap-2">
            <BedDouble className="w-5 h-5 text-pink-500" />
            <span>Room Occupancy Directory ({rooms.length} Rooms)</span>
          </h3>
          <select
            value={selectedHostel}
            onChange={(e) => setSelectedHostel(e.target.value)}
            className="px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
          >
            <option value="ALL">All Hostel Blocks</option>
            {hostels.map((h) => (
              <option key={h._id} value={h.name}>{h.name}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rooms.map((r) => (
            <div key={r._id} className="p-4 rounded-2xl border border-pink-200/70 dark:border-zinc-800 bg-pink-50/40 dark:bg-zinc-950 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-zinc-900 dark:text-white">Room {r.roomNumber}</span>
                <Badge variant={r.occupiedCount < r.capacity ? 'success' : 'danger'} size="sm">
                  {r.occupiedCount}/{r.capacity} Occupied
                </Badge>
              </div>
              <p className="text-zinc-500">{r.hostelName} • Floor {r.floor}</p>
              <div className="pt-1 space-y-1">
                {r.occupants?.map((o: any, idx: number) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[11px] text-zinc-700 dark:text-zinc-300">
                    <Users className="w-3 h-3 text-pink-500" />
                    <span>{o.studentName} ({o.studentUsn})</span>
                  </div>
                ))}
              </div>
              {r.occupiedCount < r.capacity && (
                <Button size="sm" variant="outline" onClick={() => handleApplyRoom(r)} className="w-full mt-2 text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  Allocate Bed
                </Button>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Admin Add Hostel Modal */}
      {showAddHostel && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Add New Hostel Block</h3>
            <form onSubmit={handleCreateHostel} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Hostel Block Name *</label>
                <input
                  type="text"
                  required
                  value={hostelForm.name}
                  onChange={(e) => setHostelForm({ ...hostelForm, name: e.target.value })}
                  placeholder="e.g. Kalpana Chawla Girls Hostel Block-II"
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Type</label>
                  <select
                    value={hostelForm.type}
                    onChange={(e) => setHostelForm({ ...hostelForm, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    <option value="Boys">Boys Hostel</option>
                    <option value="Girls">Girls Hostel</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Total Rooms</label>
                  <input
                    type="number"
                    value={hostelForm.totalRooms}
                    onChange={(e) => setHostelForm({ ...hostelForm, totalRooms: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Warden Name</label>
                  <input
                    type="text"
                    value={hostelForm.wardenName}
                    onChange={(e) => setHostelForm({ ...hostelForm, wardenName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Annual Fee (₹)</label>
                  <input
                    type="number"
                    value={hostelForm.annualFee}
                    onChange={(e) => setHostelForm({ ...hostelForm, annualFee: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowAddHostel(false)}>Cancel</Button>
                <Button size="sm" type="submit">Add Hostel Block</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Add Room Modal */}
      {showAddRoom && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Add Hostel Room</h3>
            <form onSubmit={handleCreateRoom} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Hostel Block *</label>
                <select
                  value={roomForm.hostelName}
                  onChange={(e) => setRoomForm({ ...roomForm, hostelName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                >
                  {hostels.map((h) => (
                    <option key={h._id} value={h.name}>{h.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Room No *</label>
                  <input
                    type="text"
                    required
                    value={roomForm.roomNumber}
                    onChange={(e) => setRoomForm({ ...roomForm, roomNumber: e.target.value })}
                    placeholder="e.g. B-205"
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Floor</label>
                  <input
                    type="number"
                    value={roomForm.floor}
                    onChange={(e) => setRoomForm({ ...roomForm, floor: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Capacity</label>
                  <input
                    type="number"
                    value={roomForm.capacity}
                    onChange={(e) => setRoomForm({ ...roomForm, capacity: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowAddRoom(false)}>Cancel</Button>
                <Button size="sm" type="submit">Create Room</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default HostelPage;
