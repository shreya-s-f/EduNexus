import React, { useEffect, useState } from 'react';
import { Bus, MapPin, Navigation, Search, Clock, Plus, Trash2 } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

export const TransportPage: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [buses, setBuses] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [liveTrack, setLiveTrack] = useState<any | null>(null);
  const isAdmin = user?.role === 'ADMIN';

  // Admin Add Bus Modal
  const [showAddBus, setShowAddBus] = useState(false);
  const [busForm, setBusForm] = useState({
    busNumber: '',
    routeNumber: 'R-05',
    routeName: '',
    driverName: 'Sri. Basavaraj Patil',
    driverPhone: '+91 98450 55443',
    capacity: '52',
  });

  const fetchBuses = async () => {
    try {
      const res = await api.get('/transport', {
        params: search ? { search } : undefined,
      });
      setBuses(res.data.data || []);
    } catch (err) {
      console.error('Failed to load transport fleet', err);
    }
  };

  useEffect(() => {
    fetchBuses();
  }, [search]);

  const handleTrackLive = async (busNumber: string) => {
    try {
      const res = await api.get(`/transport/live/${busNumber}`);
      setLiveTrack(res.data.data);
      addToast('info', 'GPS Telemetry Synced', `Live coordinates received for ${busNumber}.`);
    } catch (err) {
      addToast('error', 'Tracking Unavailable', 'Could not reach bus GPS telemetry.');
    }
  };

  const handleAddBus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!busForm.busNumber.trim() || !busForm.routeName.trim()) return;
    try {
      await api.post('/transport', busForm);
      addToast('success', 'Bus Route Added', `${busForm.busNumber.toUpperCase()} added to BEC transport fleet.`);
      setShowAddBus(false);
      setBusForm({ busNumber: '', routeNumber: 'R-05', routeName: '', driverName: 'Sri. Basavaraj Patil', driverPhone: '+91 98450 55443', capacity: '52' });
      await fetchBuses();
    } catch (err) {
      addToast('error', 'Failed', 'Could not add bus route.');
    }
  };

  const handleDeleteBus = async (id: string, busNumber: string) => {
    try {
      await api.delete(`/transport/${id}`);
      addToast('info', 'Bus Removed', `Removed ${busNumber} from fleet.`);
      await fetchBuses();
    } catch (err) {
      addToast('error', 'Failed', 'Could not remove bus.');
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <Badge variant="primary" className="bg-white/25 text-white border-white/30 mb-2">
            BEC Transport Fleet • Bagalkote & Navanagar
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Campus Transport & Live Bus Tracking</h1>
          <p className="text-xs sm:text-sm text-pink-50/90 mt-1">
            Monitor active college bus routes, driver contacts, stop timings, and real-time GPS telemetry.
          </p>
        </div>

        {isAdmin && (
          <Button size="sm" variant="pink" onClick={() => setShowAddBus(true)} className="shrink-0 font-bold">
            <Plus className="w-4 h-4 mr-1" />
            Add Bus / Route
          </Button>
        )}
      </div>

      {/* Live GPS Telemetry Banner */}
      {liveTrack && (
        <Card className="p-5 glass-pink border border-pink-300 dark:border-pink-400/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-extrabold text-pink-700 dark:text-pink-300">
              <Navigation className="w-4 h-4 animate-pulse" />
              <span>LIVE GPS TELEMETRY • {liveTrack.busNumber}</span>
            </div>
            <p className="text-xs text-zinc-800 dark:text-zinc-200">
              Speed: <strong>{liveTrack.speedKmH} km/h</strong> • Heading: {liveTrack.heading} • ETA: <strong>{liveTrack.estimatedArrivalMin} mins</strong>
            </p>
            <p className="text-[11px] font-mono text-zinc-500">
              Coords: {liveTrack.latitude}, {liveTrack.longitude}
            </p>
          </div>
          <Button size="sm" variant="outline" onClick={() => setLiveTrack(null)}>
            Dismiss
          </Button>
        </Card>
      )}

      {/* Search */}
      <div className="p-4 rounded-2xl glass-panel flex items-center justify-between gap-4">
        <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
          Active Fleet ({buses.length} Buses)
        </span>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-pink-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search route, bus no, or stop..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
          />
        </div>
      </div>

      {/* Bus Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {buses.map((b) => (
          <Card key={b._id} className="p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-100 dark:bg-pink-950/50 text-pink-600 dark:text-pink-300 flex items-center justify-center">
                  <Bus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">{b.busNumber}</h3>
                  <p className="text-xs text-pink-600 dark:text-pink-300 font-semibold">{b.routeName}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="success" size="sm">{b.status || 'On Route'}</Badge>
                {isAdmin && (
                  <button
                    onClick={() => handleDeleteBus(b._id, b.busNumber)}
                    className="p-1.5 rounded-lg text-pink-600 hover:bg-pink-50 dark:hover:bg-zinc-900"
                    title="Remove Bus"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="text-xs text-zinc-500 flex flex-wrap gap-4">
              <span>Driver: <strong className="text-zinc-800 dark:text-zinc-200">{b.driverName}</strong></span>
              <span>Contact: <strong className="text-zinc-800 dark:text-zinc-200">{b.driverPhone}</strong></span>
              <span>Seats: <strong className="text-zinc-800 dark:text-zinc-200">{b.capacity || 52}</strong></span>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-pink-100 dark:border-zinc-800">
              {b.stops?.map((s: any, idx: number) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                    <MapPin className="w-3 h-3 text-pink-500" />
                    {s.stopName}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {s.arrivalTime}
                  </span>
                </div>
              ))}
            </div>

            <Button size="sm" onClick={() => handleTrackLive(b.busNumber)} className="w-full font-bold">
              <Navigation className="w-3.5 h-3.5 mr-1.5" />
              Track Live GPS Location
            </Button>
          </Card>
        ))}
      </div>

      {/* Admin Add Bus Modal */}
      {showAddBus && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Add Campus Bus & Route</h3>
            <form onSubmit={handleAddBus} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Bus Number *</label>
                  <input
                    type="text"
                    required
                    value={busForm.busNumber}
                    onChange={(e) => setBusForm({ ...busForm, busNumber: e.target.value })}
                    placeholder="e.g. KA-29-F-1108"
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Route Code</label>
                  <input
                    type="text"
                    value={busForm.routeNumber}
                    onChange={(e) => setBusForm({ ...busForm, routeNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Route Name *</label>
                <input
                  type="text"
                  required
                  value={busForm.routeName}
                  onChange={(e) => setBusForm({ ...busForm, routeName: e.target.value })}
                  placeholder="e.g. Navanagar – Bagalkot Railway Station – BEC Vidyagiri"
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Driver Name</label>
                  <input
                    type="text"
                    value={busForm.driverName}
                    onChange={(e) => setBusForm({ ...busForm, driverName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Driver Phone</label>
                  <input
                    type="text"
                    value={busForm.driverPhone}
                    onChange={(e) => setBusForm({ ...busForm, driverPhone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowAddBus(false)}>Cancel</Button>
                <Button size="sm" type="submit">Add Bus Route</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default TransportPage;
