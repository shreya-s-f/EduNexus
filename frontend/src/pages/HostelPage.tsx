import React, { useEffect, useState } from 'react';
import { BedDouble, CheckCircle2, Users, Building2 } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import api from '../services/api';
import { useNotification } from '../contexts/NotificationContext';

export const HostelPage: React.FC = () => {
  const { addToast } = useNotification();
  const [hostels, setHostels] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [selectedHostel, setSelectedHostel] = useState('ALL');

  const fetchHostelData = async () => {
    try {
      const [hRes, rRes] = await Promise.all([
        api.get('/hostel'),
        api.get('/hostel/rooms', {
          params: selectedHostel !== 'ALL' ? { hostelName: selectedHostel } : undefined,
        }),
      ]);
      setHostels(hRes.data.data || []);
      setRooms(rRes.data.data || []);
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

  return (
    <div className="w-full space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink">
        <Badge variant="primary" className="bg-white/25 text-white border-white/30 mb-2">
          BEC Residential Campus • Vidyagiri
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Hostel Blocks & Room Management</h1>
        <p className="text-xs sm:text-sm text-pink-50/90 mt-1">
          Inspect live hostel room capacity, student occupants, and warden allocations across BEC Bagalkote hostels.
        </p>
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
            <span>Room Occupancy Directory</span>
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
    </div>
  );
};
export default HostelPage;
