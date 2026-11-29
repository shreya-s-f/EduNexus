import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { BookOpen, Bus, BedDouble, Dumbbell, Utensils, HeartPulse, Wifi, Shield, MapPin, CheckCircle } from 'lucide-react';

export const FacilitiesPage: React.FC = () => {
  const facilities = [
    {
      title: 'Central Digital Library & Resource Hub',
      desc: 'Sprawled over 2,800 sq.m across three air-conditioned floors, the central library houses over 92,000 printed volumes, IEEE Xplore, ACM, ScienceDirect, and Springer Nature digital access, 120 e-learning terminal workstations, and automated RFID self-checkout kiosks.',
      icon: BookOpen,
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800',
      badge: '92,000+ Volumes',
      mapTarget: 'Central Library',
    },
    {
      title: 'Boys Hostel Campus (Blocks A, B & C)',
      desc: 'Three modern residential halls accommodating 1,450 male engineering scholars. Equipped with 1 Gbps high-speed Wi-Fi, solar pressurized water heaters, dedicated indoor study lounges, continuous RO drinking water purification, and round-the-clock biometric security surveillance.',
      icon: BedDouble,
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800',
      badge: '1,450 Resident Capacity',
      mapTarget: 'Boys Hostel Blocks',
    },
    {
      title: 'Girls Hostel Campus (Kaveri & Netravati Blocks)',
      desc: 'Dedicated female residential towers with 950 capacity located inside the secured perimeter of Vidyagiri hillock. Features multi-tier CCTV coverage, resident female wardens, attached hygienic dining halls, recreation centers, reading rooms, and dedicated medical consultation room.',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800',
      badge: '950 Resident Capacity',
      mapTarget: 'Girls Hostel Blocks',
    },
    {
      title: 'Campus Transit & District Bus Fleet',
      desc: 'A dedicated fleet of 16 university-operated buses serving student and faculty commuters across Bagalkot city, Badami, Guledgudd, Bilagi, Ilkal, and Kerur. Each coach features live GPS telematics, speed governors, emergency first aid, and dedicated lady-attendants on rural routes.',
      icon: Bus,
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=800',
      badge: '16 Route Buses',
      mapTarget: 'Campus Transit Fleet',
    },
    {
      title: 'Olympic Sports Complex & Gymnasium',
      desc: 'Spanning 12 acres of recreational grounds featuring a 400-meter international-standard athletic running track, standard cricket and football pitch, floodlit hard-court tennis, volleyball, basketball arenas, and a high-performance fitness gymnasium with licensed trainers.',
      icon: Dumbbell,
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800',
      badge: '12-Acre Sports Turf',
      mapTarget: 'Sports Arena',
    },
    {
      title: 'North Karnataka Hygienic Mess & Food Court',
      desc: 'University central dining facility providing wholesome vegetarian meals catering to North Karnataka traditional cuisine including fresh Jolada Rotti, Ennegayi, sprouts, seasonal fruits, milk, and curd, supervised under strict FSSAI quality norms.',
      icon: Utensils,
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
      badge: 'FSSAI Certified',
      mapTarget: 'Central Canteen',
    },
    {
      title: '24/7 Health Care & Trauma Pavilion',
      desc: 'Fully equipped primary healthcare dispensary with resident medical doctor, on-call ambulance, emergency oxygen support, basic diagnostic laboratory, and direct casualty liaison with Bagalkot District Hospital and S. Nijalingappa Medical College.',
      icon: HeartPulse,
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
      badge: '24/7 Resident Doctor',
      mapTarget: 'Medical Center',
    },
    {
      title: 'Campus High-Speed Fiber Network',
      desc: 'Campus-wide gigabit backbone supported by NKN (National Knowledge Network) and BSNL optical fiber lines, delivering 1 Gbps continuous bandwidth across all academic blocks, hostels, and administrative suites with enterprise WPA3 authentication.',
      icon: Wifi,
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
      badge: '1 Gbps NKN Fiber',
      mapTarget: 'IT Core Infrastructure',
    },
  ];

  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-10 space-y-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 dark:border-zinc-800 pb-8">
        <div className="max-w-3xl space-y-3">
          <Badge variant="primary">93-Acre Vidyagiri Campus Infrastructure</Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            World-Class Facilities & Residential Life
          </h1>
          <p className="text-slate-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed text-justify-clean">
            Nestled on an expansive 93-acre elevated hillock in Vidyagiri, Bagalkot (Karnataka), Basaveshwar
            Engineering College provides a self-contained academic township. From high-throughput research laboratories
            and separate multi-block student hostels to Olympic sports arenas and a fleet of transit buses, every facility
            empowers student excellence.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link to="/campus-map">
            <Button variant="outline" className="border-red-500 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40">
              📍 View All on Campus Map
            </Button>
          </Link>
        </div>
      </div>

      {/* Facilities Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {facilities.map((fac, idx) => {
          const Icon = fac.icon;
          return (
            <Card key={idx} hover className="overflow-hidden flex flex-col justify-between border border-slate-200 dark:border-zinc-800">
              <div>
                <div className="h-44 w-full relative overflow-hidden">
                  <img src={fac.image} alt={fac.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md text-white text-[11px] font-bold">
                      {fac.badge}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 p-2 rounded-lg bg-white/90 dark:bg-black/90 text-red-600 dark:text-sky-400 shadow-md">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{fac.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed text-justify-clean">
                    {fac.desc}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <Link to="/campus-map">
                  <Button variant="ghost" size="sm" className="w-full justify-between text-xs text-red-600 dark:text-sky-400 hover:text-red-700">
                    <span>Find on Campus Plan</span>
                    <MapPin className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Residential & Hostel Quick Facts */}
      <div className="rounded-3xl bg-black text-white p-8 sm:p-12 border border-zinc-800 space-y-6 w-full">
        <div className="max-w-2xl">
          <Badge variant="blue">Student Residences & Dining Rules</Badge>
          <h2 className="text-2xl sm:text-3xl font-black mt-2">Life at BEC Vidyagiri Hostels</h2>
          <p className="text-zinc-400 text-sm mt-1 text-justify-clean">
            Our on-campus hostels provide a safe, disciplined, and nurturing environment for outstation students
            pursuing undergraduate and doctoral studies at Bagalkot.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
            <h4 className="font-bold text-sky-400 text-sm">Hostel Admission & Allotment</h4>
            <p className="text-xs text-zinc-300 leading-relaxed text-justify-clean">
              Allotment is processed through EduNexus during semester registration based on merit and distance.
              Each room includes study desks, wardrobes, and high-speed Wi-Fi access.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
            <h4 className="font-bold text-emerald-400 text-sm">Dining & Dietary Standards</h4>
            <p className="text-xs text-zinc-300 leading-relaxed text-justify-clean">
              Hygienic vegetarian dining halls operate 4 meals daily (Breakfast, Lunch, Snacks, Dinner).
              Menu is student-committee curated with special festive feasts every month.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
            <h4 className="font-bold text-red-400 text-sm">Security & Medical Care</h4>
            <p className="text-xs text-zinc-300 leading-relaxed text-justify-clean">
              Gated campus with biometric gate passes, 24/7 CCTV vigilance, resident wardens in each block,
              and an emergency ambulance stationed at the Vidyagiri dispensary.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

