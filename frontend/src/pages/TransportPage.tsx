import React, { useEffect, useState } from 'react';
import { Bus, MapPin, Navigation, Search, Clock } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import api from '../services/api';
import { useNotification } from '../contexts/NotificationContext';

export const TransportPage: React.FC = () => {
  const { addToast } = useNotification();
  const [buses, setBuses] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [liveTrack, setLiveTrack] = useState<any | null>(null);

  useEffect(() => {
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

  return (
    <div className="w-full space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 p-6 sm:p-8 text-white shadow-3d-pink">
        <Badge variant="primary" className="bg-white/25 text-white border-white/30 mb-2">
          BEC Transport Fleet • Bagalkote & Navanagar
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Campus Transport & Live Bus Tracking</h1>
        <p className="text-xs sm:text-sm text-pink-50/90 mt-1">
          Monitor active college bus routes, driver contacts, stop timings, and real-time GPS telemetry.
        </p>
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
              <Badge variant="success" size="sm">{b.status || 'On Route'}</Badge>
            </div>

            <div className="text-xs text-zinc-500 flex flex-wrap gap-4">
              <span>Driver: <strong className="text-zinc-800 dark:text-zinc-200">{b.driverName}</strong></span>
              <span>Contact: <strong className="text-zinc-800 dark:text-zinc-200">{b.driverPhone}</strong></span>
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
    </div>
  );
};
export default TransportPage;
