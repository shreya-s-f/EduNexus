import React, { useState, useEffect } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import {
  MapPin,
  Search,
  Compass,
  Navigation,
  Clock,
  Phone,
  Building2,
  BedDouble,
  BookOpen,
  Coffee,
  HeartPulse,
  Trophy,
  Sparkles,
  ExternalLink,
  Layers,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { KarnatakaMap } from '../components/map/KarnatakaMap';
import { CampusLocationItem } from '../types';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

export const CampusMapPage: React.FC = () => {
  const [activeView, setActiveView] = useState<'campus' | 'state'>('campus');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // Comprehensive BEC Vidyagiri Campus Locations
  const campusLocations: CampusLocationItem[] = [
    {
      _id: 'loc_ise',
      name: 'Department of Information Science & Engineering (ISE)',
      category: 'Academic blocks',
      building: 'Academic Block 3 (IT & Computer Complex)',
      floor: '2nd Floor, North Wing',
      roomNumber: 'LH-201 to LH-205, Labs 1-4',
      description: 'Houses undergraduate B.E. and postgraduate M.Tech programs in Information Science, advanced cloud virtualization cluster, and AI and Data Engineering research studios.',
      timing: '08:30 AM – 05:30 PM (Mon - Sat)',
      contactNumber: '+91 8354 234204',
      facilities: ['Cloud Virtualization Lab', 'AI Research Rig', 'HOD Chamber', 'Faculty Cabins', 'Smart Lecture Halls'],
      mapCoordinates: { x: 34, y: 32 },
    },
    {
      _id: 'loc_cse',
      name: 'Department of Computer Science & Engineering (CSE)',
      category: 'Academic blocks',
      building: 'Academic Block 3 (IT & Computer Complex)',
      floor: '1st Floor & Ground Floor',
      roomNumber: 'Rooms 101 - 108',
      description: 'Premises for Computer Science & Engineering, cyber security testbeds, systems software laboratories, and IEEE student chapter terminal.',
      timing: '08:30 AM – 05:30 PM (Mon - Sat)',
      contactNumber: '+91 8354 234203',
      facilities: ['Systems Software Lab', 'High Performance Computing Rig', 'Algorithms Studio', 'Seminar Hall'],
      mapCoordinates: { x: 38, y: 38 },
    },
    {
      _id: 'loc_ece',
      name: 'Department of Electronics & Communication (ECE)',
      category: 'Academic blocks',
      building: 'Academic Block 2 (Electronics & Electricals)',
      floor: 'Ground & 1st Floor',
      roomNumber: 'EC-01 to EC-14',
      description: 'Dedicated center for embedded systems, VLSI microelectronics design, DSP modeling, and microwave communication testbeds.',
      timing: '08:30 AM – 05:30 PM (Mon - Sat)',
      contactNumber: '+91 8354 234205',
      facilities: ['VLSI Cadence Suite', 'Embedded Robotics Lab', 'Microwave Studio', 'DSP Rig'],
      mapCoordinates: { x: 52, y: 30 },
    },
    {
      _id: 'loc_me',
      name: 'Department of Mechanical Engineering & Central Workshops',
      category: 'Academic blocks',
      building: 'Academic Block 4 & Workshop Complex',
      floor: 'Ground Floor',
      roomNumber: 'ME-01 to ME-10, Workshops A-F',
      description: 'Comprehensive mechanical engineering precinct featuring CNC machining centers, thermal engineering engines, CAD/CAM suites, and foundry smithy shops.',
      timing: '08:00 AM – 05:00 PM (Mon - Sat)',
      contactNumber: '+91 8354 234206',
      facilities: ['CNC Machining Center', 'Thermal Engines Lab', 'Fluid Mechanics Lab', 'Material Testing Rig'],
      mapCoordinates: { x: 70, y: 45 },
    },
    {
      _id: 'loc_cv',
      name: 'Department of Civil Engineering & Survey Complex',
      category: 'Academic blocks',
      building: 'Academic Block 1 (Heritage Quadrangle)',
      floor: 'Ground Floor & 1st Floor',
      roomNumber: 'CV-101 to CV-112',
      description: 'Pioneering structural analysis, concrete testing, geotechnical soil mechanics, and modern total station survey equipment repository.',
      timing: '08:30 AM – 05:30 PM (Mon - Sat)',
      contactNumber: '+91 8354 234207',
      facilities: ['Concrete Technology Lab', 'Geotechnical Testing', 'CAD Structural Design Lab', 'Survey Store'],
      mapCoordinates: { x: 25, y: 55 },
    },
    {
      _id: 'loc_eee',
      name: 'Department of Electrical & Electronics Engineering (EEE)',
      category: 'Academic blocks',
      building: 'Academic Block 2 (West Wing)',
      floor: '2nd Floor',
      roomNumber: 'EE-201 to EE-210',
      description: 'Specialized in high-voltage power electronics, smart grid simulation, control systems, and renewable solar energy integration.',
      timing: '08:30 AM – 05:30 PM (Mon - Sat)',
      contactNumber: '+91 8354 234208',
      facilities: ['High Voltage Lab', 'Power Electronics Bench', 'Smart Grid Testbed', 'Machines Lab'],
      mapCoordinates: { x: 56, y: 22 },
    },
    {
      _id: 'loc_hostel_a',
      name: 'Boys Residential Hostel - Block A',
      category: 'Hostel',
      building: 'Boys Hostel Complex',
      floor: '3 Floors (Rooms 101 - 340)',
      roomNumber: 'Block A Wing',
      description: 'Residential accommodation for senior engineering students with high-speed campus Wi-Fi, dining hall, indoor games, and 24/7 security.',
      timing: '24/7 Residential (Entry curfew: 09:30 PM)',
      contactNumber: '+91 8354 234050',
      facilities: ['Wi-Fi 100 Mbps', 'Dining Hall', 'Table Tennis & Gym', 'Solar Hot Water', 'RO Drinking Water'],
      mapCoordinates: { x: 75, y: 75 },
    },
    {
      _id: 'loc_hostel_b',
      name: 'Boys Residential Hostel - Block B & C',
      category: 'Hostel',
      building: 'Boys Hostel Complex',
      floor: '4 Floors',
      roomNumber: 'Block B & C',
      description: 'Spacious double and triple occupancy rooms for junior students, warden control office, laundry points, and study reading room.',
      timing: '24/7 Residential (Entry curfew: 09:30 PM)',
      contactNumber: '+91 8354 234051',
      facilities: ['Warden Office', 'Study Pods', 'TV Recreation Hall', 'Solar Hot Water'],
      mapCoordinates: { x: 82, y: 68 },
    },
    {
      _id: 'loc_hostel_girls',
      name: 'Girls Residential Hostel - Kaveri & Netravati Blocks',
      category: 'Hostel',
      building: 'Girls Residential Enclave',
      floor: '4 Floors (Blocks 1 & 2)',
      roomNumber: 'Kaveri & Netravati Wings',
      description: 'Secure, gated residential facility for female scholars with biometric turnstile entry, in-house dedicated dining hall, badminton court, and round-the-clock female wardens.',
      timing: '24/7 Residential (Biometric curfew: 08:30 PM)',
      contactNumber: '+91 8354 234055',
      facilities: ['Biometric Access Control', 'Dedicated Mess Dining', 'Badminton Court', 'Health Pod', 'High-Speed Wi-Fi'],
      mapCoordinates: { x: 18, y: 78 },
    },
    {
      _id: 'loc_library',
      name: 'Central University Library & Knowledge Center',
      category: 'Library',
      building: 'Central Library Building',
      floor: 'Ground, 1st & 2nd Floors',
      roomNumber: 'Circulation Desk, Reference & Digital Pods',
      description: 'Repository of 60,000+ volumes, IEEE / ScienceDirect digital e-journals, 500-seat reading halls, reprographic services, and quiet study pods.',
      timing: '08:00 AM – 10:00 PM Daily',
      contactNumber: '+91 8354 234040',
      facilities: ['Digital Library with 60 PCs', 'Reference Section', 'Book Bank', 'Photocopying & Printing', 'Wi-Fi'],
      mapCoordinates: { x: 45, y: 48 },
    },
    {
      _id: 'loc_admin',
      name: 'Principal Office & Administrative Directorate',
      category: 'Administrative block',
      building: 'Main Administrative Quadrangle',
      floor: '1st Floor',
      roomNumber: 'Principal Chamber, Registrar Office',
      description: 'Executive center housing Principal Dr. S. S. Injaganeri, Academic Dean, Controller of Examinations, CET/COMEDK admissions counter, and accounts section.',
      timing: '09:00 AM – 05:30 PM (Mon - Sat)',
      contactNumber: '+91 8354 234060',
      facilities: ['Principal Chamber', 'Registrar Section', 'Exam Control Cell', 'Fee Counters', 'Board Room'],
      mapCoordinates: { x: 40, y: 60 },
    },
    {
      _id: 'loc_auditorium',
      name: 'Golden Jubilee Auditorium & Open Air Theatre',
      category: 'Sports ground',
      building: 'Convention & Cultural Complex',
      floor: 'Ground & Balcony',
      roomNumber: 'Capacity: 2,500 Audience',
      description: 'Acoustically treated auditorium and open air amphitheatre for international conferences, convocation ceremonies, tech fests, and cultural galas.',
      timing: 'Open for College Events & Bookings',
      contactNumber: '+91 8354 234045',
      facilities: ['JBL Sound Array', 'Green Rooms', 'Central Air Conditioning', 'VIP Lounge'],
      mapCoordinates: { x: 62, y: 65 },
    },
    {
      _id: 'loc_canteen',
      name: 'Central Campus Food Plaza & Cafeteria',
      category: 'Canteen',
      building: 'Student Amenities Hub',
      floor: 'Ground Floor',
      roomNumber: 'Dining Hall A & B',
      description: 'Serving hot, nutritious North and South Karnataka vegetarian cuisine, fresh juices, snacks, and bakery items in a clean, hygienic ambiance.',
      timing: '07:30 AM – 08:30 PM Daily',
      contactNumber: '+91 8354 234070',
      facilities: ['Clean Dining Area', 'Juice Bar', 'Digital Payment System', 'Packaged Snacks'],
      mapCoordinates: { x: 50, y: 68 },
    },
    {
      _id: 'loc_health',
      name: 'Campus Health & Medical Trauma Center',
      category: 'Medical center',
      building: 'Health & Wellness Enclave',
      floor: 'Ground Floor',
      roomNumber: 'Clinic & Emergency Ward',
      description: '24/7 on-campus dispensary staffed with qualified resident medical officers, triage beds, pharmacy counter, and dedicated ambulance service connected to BVV Sangha Hospital.',
      timing: '24/7 Emergency Medical Care',
      contactNumber: '+91 8354 234099',
      facilities: ['Resident Doctor', 'Emergency Ambulance', 'First-Aid Beds', 'Free Generic Medicines'],
      mapCoordinates: { x: 22, y: 40 },
    },
    {
      _id: 'loc_sports',
      name: 'Olympic Sports Arena & Indoor Gymnasium',
      category: 'Sports ground',
      building: 'Sports Complex',
      floor: 'Open Field & Indoor Courts',
      roomNumber: 'Track & Field, Gym Pavilion',
      description: '400-meter standard athletic track, full-size cricket and football pitch, basketball court, volleyball ground, and multi-station gymnasium.',
      timing: '06:00 AM – 08:30 PM Daily',
      contactNumber: '+91 8354 234080',
      facilities: ['Cricket Ground', 'Football Turf', 'Basketball Court', 'Modern Weight Training Gym'],
      mapCoordinates: { x: 80, y: 25 },
    },
  ];

  const { user } = useAuth();
  const { addToast } = useNotification();
  const isAdmin = user?.role === 'ADMIN';
  const [extraLocations, setExtraLocations] = useState<CampusLocationItem[]>([]);
  const [showAddLocationModal, setShowAddLocationModal] = useState(false);
  const [locForm, setLocForm] = useState({
    name: '',
    category: 'Academic blocks',
    building: '',
    floor: 'Ground Floor',
    roomNumber: '',
    description: '',
    timing: '08:30 AM – 05:30 PM',
  });

  useEffect(() => {
    api.get('/campus/locations').then((res) => {
      if (res.data?.data?.length) setExtraLocations(res.data.data);
    }).catch(() => {});
  }, []);

  const allLocations = [
    ...extraLocations.filter((el) => !campusLocations.some((cl) => cl._id === el._id)),
    ...campusLocations,
  ];

  const [selectedLocation, setSelectedLocation] = useState<CampusLocationItem>(campusLocations[0]);

  const handleAddLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!locForm.name.trim() || !locForm.building.trim()) return;
    try {
      const res = await api.post('/campus/locations', locForm);
      setExtraLocations((prev) => [res.data.data, ...prev]);
      setSelectedLocation(res.data.data);
      setShowAddLocationModal(false);
      setLocForm({ name: '', category: 'Academic blocks', building: '', floor: 'Ground Floor', roomNumber: '', description: '', timing: '08:30 AM – 05:30 PM' });
      addToast('success', 'Location Added', `${locForm.name} pinned to campus directory.`);
    } catch (err) {
      addToast('error', 'Failed', 'Could not add campus location.');
    }
  };

  const categories = [
    'ALL',
    'Academic blocks',
    'Hostel',
    'Library',
    'Administrative block',
    'Canteen',
    'Sports ground',
    'Medical center',
  ];

  const filtered = allLocations.filter((loc) => {
    const matchesCategory =
      selectedCategory === 'ALL' ||
      loc.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      search === '' ||
      loc.name.toLowerCase().includes(search.toLowerCase()) ||
      loc.building.toLowerCase().includes(search.toLowerCase()) ||
      loc.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-pink-600 dark:text-pink-300 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Basaveshwar Engineering College (Autonomous), Bagalkot</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Campus Geospatial Directory & Location Guide
        </h1>
        <p className="text-slate-600 dark:text-zinc-400 text-xs sm:text-sm text-justify-clean leading-relaxed">
          Explore the historic 93-acre Vidyagiri hillock campus in Bagalkot, North Karnataka.
          Switch between the state-level geographic location map and the detailed master plan
          showing every engineering department, student residential hostel, research laboratory, and campus amenity.
        </p>
      </div>

      {/* View Switcher Tabs: 93-Acre Master Campus vs Karnataka State Location */}
      <div className="flex items-center justify-center gap-2 border-b border-slate-200 dark:border-zinc-800 pb-3">
        <button
          onClick={() => setActiveView('campus')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black transition-all ${
            activeView === 'campus'
              ? 'bg-red-600 text-white shadow-md shadow-red-600/25 scale-105'
              : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>93-Acre Master Campus Plan (Vidyagiri)</span>
        </button>

        <button
          onClick={() => setActiveView('state')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black transition-all ${
            activeView === 'state'
              ? 'bg-pink-500 text-white shadow-md shadow-pink-500/25 scale-105'
              : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800'
          }`}
        >
          <Compass className="w-4 h-4 text-pink-300" />
          <span>Karnataka State Map ➔ Bagalkot Location</span>
        </button>

        {isAdmin && (
          <Button size="sm" onClick={() => setShowAddLocationModal(true)} className="font-bold">
            <Plus className="w-4 h-4 mr-1" />
            Add Campus Pin
          </Button>
        )}
      </div>

      {/* View 1: Karnataka State Geographic Map */}
      {activeView === 'state' && <KarnatakaMap />}

      {/* View 2: Detailed 93-Acre Campus Plan */}
      {activeView === 'campus' && (
        <div className="space-y-6">
          {/* Search and Category Filters */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 shadow-2xs">
            <div className="relative w-full lg:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search: ISE Dept, Boys Hostel, Library, Canteen..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-black text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-pink-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800'
                  }`}
                >
                  {cat === 'ALL' ? 'All Zones' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Master Layout: 2 Columns (Interactive Campus Grid + Location Inspector) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Campus SVG Map */}
            <Card className="lg:col-span-8 p-6 space-y-4 bg-slate-950 text-white border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-red-500 animate-spin" style={{ animationDuration: '8s' }} />
                  <h3 className="text-xs font-black tracking-wider uppercase text-slate-200">
                    Vidyagiri 93-Acre Master Campus Plan
                  </h3>
                </div>
                <Badge variant="primary" size="sm">
                  {filtered.length} Locations Mapped
                </Badge>
              </div>

              {/* Map Canvas */}
              <div className="relative w-full h-[450px] sm:h-[540px] rounded-2xl border border-slate-800 bg-slate-900/90 p-4 overflow-hidden flex items-center justify-center">
                {/* Visual Grid Lines */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:28px_28px]" />

                {/* Campus Perimeter & Ring Road Pathways */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  {/* Outer Campus Perimeter */}
                  <rect x="20" y="20" width="94%" height="92%" rx="30" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="6 6" />
                  {/* Main Boulevard */}
                  <path d="M 40 500 Q 200 300 450 250 T 850 180" stroke="#0284c7" strokeWidth="6" fill="none" opacity="0.4" />
                  <path d="M 40 500 Q 200 300 450 250 T 850 180" stroke="#ffffff" strokeWidth="2" fill="none" opacity="0.6" strokeDasharray="10 10" />
                  {/* Connecting Roads */}
                  <line x1="250" y1="50" x2="250" y2="480" stroke="#475569" strokeWidth="3" opacity="0.3" strokeDasharray="4 4" />
                  <line x1="550" y1="50" x2="550" y2="480" stroke="#475569" strokeWidth="3" opacity="0.3" strokeDasharray="4 4" />
                  {/* Campus Zones Annotations */}
                  <text x="50" y="55" fill="#64748b" fontSize="10" fontWeight="bold">ZONE 1: WEST GATE & HEALTH</text>
                  <text x="350" y="55" fill="#64748b" fontSize="10" fontWeight="bold">ZONE 2: ACADEMIC COMPLEX</text>
                  <text x="700" y="55" fill="#64748b" fontSize="10" fontWeight="bold">ZONE 3: RESIDENTIAL HOSTELS & SPORTS</text>
                </svg>

                {/* Location Markers */}
                {filtered.map((loc) => {
                  const isSelected = selectedLocation?._id === loc._id;
                  const isHostel = loc.category === 'Hostel';
                  const isDept = loc.category === 'Academic blocks';
                  const isLibrary = loc.category === 'Library';

                  return (
                    <button
                      key={loc._id}
                      onClick={() => setSelectedLocation(loc)}
                      style={{
                        left: `${loc.mapCoordinates?.x || 50}%`,
                        top: `${loc.mapCoordinates?.y || 50}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-all transform hover:scale-125 z-10 ${
                        isSelected ? 'scale-130 z-30' : ''
                      }`}
                    >
                      <div
                        className={`p-2 sm:p-2.5 rounded-full shadow-lg border flex items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-red-600 border-white text-white ring-4 ring-red-500/50 scale-110'
                            : isHostel
                            ? 'bg-emerald-600 border-emerald-300 text-white hover:bg-emerald-700'
                            : isDept
                            ? 'bg-sky-600 border-sky-300 text-white hover:bg-sky-700'
                            : isLibrary
                            ? 'bg-amber-600 border-amber-300 text-white hover:bg-amber-700'
                            : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-red-600 hover:text-white'
                        }`}
                      >
                        {isHostel ? (
                          <BedDouble className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        ) : isLibrary ? (
                          <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        ) : isDept ? (
                          <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        ) : (
                          <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        )}
                      </div>

                      {/* Tooltip on Hover/Selection */}
                      <span
                        className={`absolute left-1/2 -translate-x-1/2 mt-1 px-2.5 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap shadow-xl pointer-events-none transition-all ${
                          isSelected
                            ? 'bg-red-600 text-white opacity-100 scale-105'
                            : 'bg-slate-950/95 text-slate-200 border border-slate-700 opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        {loc.name.split(' ')[0]} {loc.name.includes('Hostel') ? 'Hostel' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Legend Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                    <span>Academic Departments</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span>Hostels & Residence</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span>Library & Knowledge</span>
                  </span>
                </div>
                <span className="text-[10px] text-slate-500">Tap pin to view turn-by-turn routing</span>
              </div>
            </Card>

            {/* Inspector: Building -> Floor -> Room with Justified Text */}
            <Card className="lg:col-span-4 p-6 space-y-5 border-l-4 border-l-red-600 flex flex-col justify-between">
              {selectedLocation ? (
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <Badge variant="primary" size="sm">
                        {selectedLocation.category}
                      </Badge>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                        Vidyagiri Campus
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white mt-2 leading-snug">
                      {selectedLocation.name}
                    </h3>
                  </div>

                  {/* Path Breadcrumbs */}
                  <div className="p-3.5 rounded-2xl bg-red-50/70 dark:bg-zinc-900 border border-red-200 dark:border-zinc-800 space-y-1.5">
                    <span className="text-[10px] font-black text-red-700 dark:text-red-400 uppercase tracking-wider block">
                      📍 Precise Campus Coordinates
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                      <span>{selectedLocation.building}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      <span>{selectedLocation.floor}</span>
                      {selectedLocation.roomNumber && (
                        <>
                          <ChevronRight className="w-3.5 h-3.5 text-red-500 shrink-0" />
                          <span className="font-mono text-pink-600 dark:text-pink-300">
                            {selectedLocation.roomNumber}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Description with Clean Justification */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-wider">
                      Location Summary & Facilities:
                    </span>
                    <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed text-justify-clean">
                      {selectedLocation.description}
                    </p>
                  </div>

                  {/* Hours and Direct Phone */}
                  <div className="space-y-2 text-xs text-slate-600 dark:text-zinc-400 pt-2 border-t border-slate-100 dark:border-zinc-800">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-red-600 shrink-0" />
                      <span>Operational Hours: {selectedLocation.timing}</span>
                    </div>
                    {selectedLocation.contactNumber && (
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Direct Desk: <strong className="text-slate-900 dark:text-white">{selectedLocation.contactNumber}</strong></span>
                      </div>
                    )}
                  </div>

                  {/* Facilities tags */}
                  {selectedLocation.facilities && selectedLocation.facilities.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-wider">
                        Key Amenities & Equipment:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedLocation.facilities.map((fac, i) => (
                          <span
                            key={i}
                            className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-zinc-800 font-semibold text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700"
                          >
                            {fac}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-slate-400 text-center py-10">Select any marker to inspect location.</p>
              )}

              <a
                href={`https://maps.google.com/?q=Basaveshwar+Engineering+College+Bagalkot+${encodeURIComponent(selectedLocation?.name || '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block pt-2"
              >
                <Button className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs" size="sm">
                  <Navigation className="w-4 h-4 mr-1.5" />
                  Start Turn-by-Turn GPS Navigation
                </Button>
              </a>
            </Card>
          </div>
        </div>
      )}

      {/* Admin Add Campus Location Modal */}
      {showAddLocationModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-pink-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Add Campus Location Pin</h3>
            <form onSubmit={handleAddLocation} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Location Name *</label>
                <input
                  type="text"
                  required
                  value={locForm.name}
                  onChange={(e) => setLocForm({ ...locForm, name: e.target.value })}
                  placeholder="e.g. BEC Robotics & Drone Center"
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Category</label>
                  <select
                    value={locForm.category}
                    onChange={(e) => setLocForm({ ...locForm, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  >
                    {categories.filter((c) => c !== 'ALL').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Building *</label>
                  <input
                    type="text"
                    required
                    value={locForm.building}
                    onChange={(e) => setLocForm({ ...locForm, building: e.target.value })}
                    placeholder="e.g. Academic Block 4"
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Floor</label>
                  <input
                    type="text"
                    value={locForm.floor}
                    onChange={(e) => setLocForm({ ...locForm, floor: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Room / Lab No</label>
                  <input
                    type="text"
                    value={locForm.roomNumber}
                    onChange={(e) => setLocForm({ ...locForm, roomNumber: e.target.value })}
                    placeholder="e.g. Lab 102"
                    className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={locForm.description}
                  onChange={(e) => setLocForm({ ...locForm, description: e.target.value })}
                  placeholder="Describe facilities & access info..."
                  className="w-full px-3 py-2 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white dark:bg-black text-xs"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" type="button" onClick={() => setShowAddLocationModal(false)}>Cancel</Button>
                <Button size="sm" type="submit">Add to Map</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
