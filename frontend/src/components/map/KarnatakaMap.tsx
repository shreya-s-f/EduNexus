import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import {
  MapPin,
  Compass,
  Navigation,
  Train,
  Plane,
  Bus,
  Sparkles,
  ExternalLink,
  Info,
  CheckCircle2,
} from 'lucide-react';

export const KarnatakaMap: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('Bagalkot');

  const cityDetails: Record<string, {
    name: string;
    role: string;
    distance: string;
    travelTime: string;
    route: string;
    description: string;
    coordinates: string;
  }> = {
    Bagalkot: {
      name: 'Bagalkot (College Headquarters)',
      role: 'Campus Location: Basaveshwar Engineering College (Autonomous), Vidyagiri',
      distance: '0 km (Host Campus)',
      travelTime: 'Immediate Access',
      route: 'NH-218 / NH-52 Hubballi-Vijayapura Highway',
      description: 'Basaveshwar Engineering College (Autonomous) is situated on a sprawling 93-acre hillock campus at Vidyagiri, Bagalkot. Founded in 1963 by Shri B.V.V. Sangha, the college serves as the epicenter of premier engineering and research education in North Karnataka.',
      coordinates: '16.1853° N, 75.6968° E (Elevation: 533 m MSL)',
    },
    Hubballi: {
      name: 'Hubballi - Dharwad',
      role: 'Nearest Major Commercial Hub & Domestic Airport (HBX)',
      distance: '125 km South-West',
      travelTime: '2 hours 15 mins via 4-lane NH-218',
      route: 'NH-218 (Hubballi - Bagalkot Highway via Nargund)',
      description: 'Hubballi Airport provides daily direct flights to Bengaluru, Mumbai, Hyderabad, Delhi, and Chennai. Frequent NWKRTC express bus services connect Hubballi Central Bus Terminal to Bagalkot every 15 minutes.',
      coordinates: '15.3647° N, 75.1240° E',
    },
    Belagavi: {
      name: 'Belagavi (Belgaum)',
      role: 'VTU State University Headquarters & Sambre Airport (IXG)',
      distance: '140 km West',
      travelTime: '2 hours 45 mins via State Highway 20',
      route: 'SH-20 via Lokapur & Yaragatti',
      description: 'Belagavi is the seat of Visvesvaraya Technological University (VTU), to which BEC Bagalkot is affiliated as an autonomous institution. Belagavi Airport offers multi-city air connectivity across Western India.',
      coordinates: '15.8497° N, 74.4977° E',
    },
    Bengaluru: {
      name: 'Bengaluru (State Capital)',
      role: 'Silicon Valley of India & Global Tech Ecosystem',
      distance: '480 km South',
      travelTime: '7 hours via Vande Bharat / Express Train (Overnight)',
      route: 'NH-48 / NH-50 via Chitradurga & Hosapete',
      description: 'Direct overnight trains operate daily between Bagalkot Railway Station (BGK) and KSR Bengaluru / Yesvantpur (Gol Gumbaz Express, Basava Express). Major corporate recruiters visit BEC directly from Bengaluru.',
      coordinates: '12.9716° N, 77.5946° E',
    },
  };

  const active = cityDetails[selectedCity] || cityDetails.Bagalkot;

  return (
    <div className="w-full space-y-6">
      {/* Banner */}
      <div className="p-4 sm:p-6 rounded-3xl bg-gradient-to-r from-pink-400 via-pink-500 to-zinc-950 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 border border-white/20">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>State Geographic Positioning • North Karnataka</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            Karnataka State Map ➔ Bagalkot Campus Location
          </h2>
          <p className="text-xs sm:text-sm text-red-100 max-w-2xl text-justify-clean">
            Basaveshwar Engineering College (Autonomous) is located in the historic heritage district of
            Bagalkot in North Karnataka, close to world-renowned Chalukyan monuments at Badami, Pattadakal,
            and Aihole.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="primary" className="bg-white text-red-600 font-extrabold px-3 py-1.5 border-transparent text-xs">
            GPS: 16.1853° N, 75.6968° E
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Karnataka Interactive SVG Map */}
        <Card className="lg:col-span-7 p-6 space-y-4 bg-slate-950 text-white border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-sky-400" />
              <h3 className="text-xs font-bold tracking-wider uppercase text-slate-300">
                Official Karnataka State Map Visualization
              </h3>
            </div>
            <span className="text-[11px] text-slate-400 font-mono">Bagalkot (District Code: 02)</span>
          </div>

          <div className="relative w-full h-[420px] sm:h-[480px] bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center p-2">
            {/* Background Grid Coordinates */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px]" />

            {/* Latitude / Longitude lines */}
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3 text-[9px] font-mono text-slate-600">
              <div className="flex justify-between">
                <span>18°00' N (Bidar)</span>
                <span>77°30' E</span>
              </div>
              <div className="flex justify-between text-sky-400/80 font-bold">
                <span>16°11' N (Bagalkot Campus)</span>
                <span>75°41' E</span>
              </div>
              <div className="flex justify-between">
                <span>15°20' N (Hubballi)</span>
                <span>75°08' E</span>
              </div>
              <div className="flex justify-between">
                <span>12°58' N (Bengaluru)</span>
                <span>77°35' E</span>
              </div>
            </div>

            {/* Accurate Scaled Silhouette Vector of Karnataka */}
            <svg
              viewBox="0 0 400 520"
              className="w-full h-full max-h-[460px] drop-shadow-[0_10px_25px_rgba(2,132,199,0.35)]"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Karnataka State Boundary Path */}
              <path
                d="M 235,18 
                   L 260,35 L 255,60 L 290,95 L 305,130 L 295,155 L 315,185 
                   L 285,220 L 290,265 L 320,300 L 330,345 L 300,380 L 310,410 
                   L 270,445 L 245,490 L 210,475 L 180,485 L 155,440 L 130,425 
                   L 105,370 L 95,335 L 90,285 L 85,245 L 105,215 L 120,185 
                   L 145,150 L 165,115 L 195,75 L 205,40 Z"
                fill="#0f172a"
                stroke="#0284c7"
                strokeWidth="2.5"
                className="transition-colors hover:fill-slate-900"
              />

              {/* District Regional Zones */}
              {/* North Karnataka Region */}
              <path
                d="M 165,115 L 195,75 L 235,18 L 260,35 L 255,60 L 290,95 L 305,130 L 295,155 L 240,165 L 180,150 Z"
                fill="#38bdf8"
                fillOpacity="0.08"
                stroke="#38bdf8"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Transit Highway NH-218 line from Hubballi to Bagalkot */}
              <line x1="150" y1="210" x2="195" y2="135" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="4 4" />
              {/* Transit Highway to Bengaluru */}
              <line x1="195" y1="135" x2="255" y2="395" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Bagalkot District Area Highlight */}
              <circle cx="195" cy="135" r="28" fill="#ef4444" fillOpacity="0.18" className="animate-pulse" />
              <circle cx="195" cy="135" r="14" fill="#ef4444" fillOpacity="0.35" />

              {/* City Node: Hubballi */}
              <g
                className="cursor-pointer group"
                onClick={() => setSelectedCity('Hubballi')}
              >
                <circle cx="150" cy="210" r="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
                <text x="135" y="225" fill="#94a3b8" fontSize="10" fontWeight="bold" textAnchor="end">Hubballi (125 km)</text>
              </g>

              {/* City Node: Belagavi */}
              <g
                className="cursor-pointer group"
                onClick={() => setSelectedCity('Belagavi')}
              >
                <circle cx="120" cy="170" r="6" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                <text x="105" y="165" fill="#94a3b8" fontSize="10" fontWeight="bold" textAnchor="end">Belagavi / VTU</text>
              </g>

              {/* City Node: Bengaluru */}
              <g
                className="cursor-pointer group"
                onClick={() => setSelectedCity('Bengaluru')}
              >
                <circle cx="255" cy="395" r="7" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                <text x="268" y="400" fill="#cbd5e1" fontSize="11" fontWeight="bold">Bengaluru (480 km)</text>
              </g>

              {/* City Node: Vijayapura (Bijapur) */}
              <g>
                <circle cx="215" cy="90" r="4" fill="#64748b" />
                <text x="225" y="94" fill="#64748b" fontSize="9">Vijayapura</text>
              </g>

              {/* City Node: Kalaburagi (Gulbarga) */}
              <g>
                <circle cx="275" cy="85" r="4" fill="#64748b" />
                <text x="283" y="88" fill="#64748b" fontSize="9">Kalaburagi</text>
              </g>

              {/* PRIMARY PINPOINT: BAGALKOT COLLEGE LOCATION */}
              <g
                className="cursor-pointer group"
                onClick={() => setSelectedCity('Bagalkot')}
              >
                <circle cx="195" cy="135" r="8" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" className="animate-ping" opacity="0.6" />
                <circle cx="195" cy="135" r="8" fill="#dc2626" stroke="#ffffff" strokeWidth="2.5" />
                <circle cx="195" cy="135" r="3" fill="#ffffff" />
                {/* College Callout Flag */}
                <rect x="180" y="102" width="130" height="22" rx="6" fill="#dc2626" />
                <text x="245" y="117" fill="#ffffff" fontSize="9.5" fontWeight="900" textAnchor="middle">
                  ★ BEC BAGALKOT
                </text>
              </g>
            </svg>

            {/* Quick Switch Buttons */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800 text-xs">
              <span className="text-[11px] text-slate-400 font-semibold">Select Region / Node:</span>
              <div className="flex items-center gap-1.5">
                {['Bagalkot', 'Hubballi', 'Belagavi', 'Bengaluru'].map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      selectedCity === city
                        ? 'bg-red-600 text-white shadow-xs'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Selected City & Transit Guide */}
        <Card className="lg:col-span-5 p-6 space-y-5 border-l-4 border-l-red-600">
          <div>
            <div className="flex items-center justify-between">
              <Badge variant="primary" size="sm">Karnataka Geo-Hub</Badge>
              <span className="text-xs font-mono font-bold text-pink-600 dark:text-pink-300">{active.distance}</span>
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mt-2">
              {active.name}
            </h3>
            <p className="text-xs font-semibold text-slate-600 dark:text-zinc-300 mt-0.5">
              {active.role}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400">
              <span className="font-semibold">Transit Route:</span>
              <span className="font-bold text-slate-900 dark:text-white">{active.route}</span>
            </div>
            <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400">
              <span className="font-semibold">Approx. Travel Time:</span>
              <span className="font-bold text-slate-900 dark:text-white">{active.travelTime}</span>
            </div>
            <div className="flex items-center justify-between text-slate-500 dark:text-zinc-400">
              <span className="font-semibold">GPS Coordinates:</span>
              <span className="font-mono text-pink-600 dark:text-pink-300">{active.coordinates}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Connectivity Overview & Description:
            </h4>
            <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed text-justify-clean">
              {active.description}
            </p>
          </div>

          {/* Multimodal Transport Guide */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-zinc-800">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              How to Reach BEC Bagalkot:
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-50 dark:bg-zinc-900">
                <Plane className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-white">By Air:</strong>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">Hubballi Airport (HBX, 125 km) or Belagavi Airport (IXG, 140 km) with connecting express cabs & buses.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-50 dark:bg-zinc-900">
                <Train className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-white">By Train:</strong>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">Bagalkot Railway Station (BGK) is 3.2 km from Vidyagiri campus. Auto-rickshaws available 24/7.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-50 dark:bg-zinc-900">
                <Bus className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-white">By Road:</strong>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">NWKRTC and private sleeper coaches operate directly from Bengaluru, Pune, Hyderabad, and Hubballi to Bagalkot.</p>
                </div>
              </div>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Basaveshwar+Engineering+College+Bagalkot"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs" size="sm">
              <ExternalLink className="w-4 h-4 mr-1.5" />
              Open Live Google Maps Navigation
            </Button>
          </a>
        </Card>
      </div>
    </div>
  );
};
