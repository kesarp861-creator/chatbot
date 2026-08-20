import React, { useState } from 'react';
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Users,
  Trophy,
  Tag,
  Search,
  Filter,
  CheckCircle2,
  Download,
  Share2,
  Ticket,
  ChevronRight,
  Flame,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { EVENTS } from '../data/mockData';
import { CollegeEvent, EventCategory, StudentProfile } from '../types';

interface EventsViewProps {
  activeStudent: StudentProfile;
  selectedEventForModal?: CollegeEvent | null;
  onClearSelectedEvent?: () => void;
}

export const EventsView: React.FC<EventsViewProps> = ({
  activeStudent,
  selectedEventForModal,
  onClearSelectedEvent,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [registeringEvent, setRegisteringEvent] = useState<CollegeEvent | null>(
    selectedEventForModal || null
  );
  
  // Registration form state
  const [teamName, setTeamName] = useState('');
  const [teamSize, setTeamSize] = useState('1');
  const [registeredSuccess, setRegisteredSuccess] = useState(false);
  const [generatedPassId, setGeneratedPassId] = useState('');

  const filteredEvents = EVENTS.filter((evt) => {
    const matchesCat = selectedCategory === 'all' || evt.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleOpenRegister = (evt: CollegeEvent) => {
    setRegisteringEvent(evt);
    setRegisteredSuccess(false);
    setTeamName(`${activeStudent.name.split(' ')[0]}'s Crew`);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const passCode = `RLS-EVT-${Math.floor(100000 + Math.random() * 900000)}`;
    setGeneratedPassId(passCode);
    setRegisteredSuccess(true);

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const categories = [
    { id: 'all', label: 'All Events' },
    { id: 'technical', label: 'Technical' },
    { id: 'hackathon', label: 'Hackathons' },
    { id: 'cultural', label: 'Cultural & Fests' },
    { id: 'sports', label: 'Sports & Tournaments' },
    { id: 'workshop', label: 'Workshops' },
    { id: 'placement', label: 'Placement Drives' },
  ];

  return (
    <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-10 space-y-10">
      {/* 1. HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
          Campus Life & Celebrations
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
          College Events, Fests & Competitions
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          From nationwide hackathons with ₹3.5L+ prizes to cultural fests, sports championships,
          and hands-on masterclasses.
        </p>
      </div>

      {/* 2. FLAGSHIP FEATURED BANNER */}
      {EVENTS[0] && (
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white p-6 sm:p-10 border border-blue-800/60 shadow-2xl">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-400 text-slate-950">
                  <Flame className="w-3.5 h-3.5 text-orange-600" />
                  FLAGSHIP NATIONAL EVENT
                </span>
                <span className="text-xs font-semibold text-blue-200">
                  36-Hour Non-Stop Hackathon
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black font-serif text-white tracking-tight leading-tight">
                {EVENTS[0].title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                {EVENTS[0].description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Date & Duration</span>
                  <span className="font-bold text-slate-200">{EVENTS[0].date}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Grand Prize Pool</span>
                  <span className="font-bold text-amber-300">{EVENTS[0].prizePool}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-slate-400 block">Registration Deadline</span>
                  <span className="font-bold text-sky-300">{EVENTS[0].registrationDeadline}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => handleOpenRegister(EVENTS[0])}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-950/50 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Ticket className="w-4 h-4 text-amber-300" />
                  <span>Register Free with College ID</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <img
                src={EVENTS[0].imageUrl}
                alt={EVENTS[0].title}
                className="w-full h-64 rounded-2xl object-cover ring-2 ring-blue-500/30 shadow-2xl"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. FILTER & SEARCH TOOLBAR */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events by title, organizer, prize, or tags..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
          />
        </div>

        {/* Categories Bar */}
        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as EventCategory)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-900 text-white font-bold shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4. EVENTS GRID */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
          <Sparkles className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No events found in this category</h3>
          <p className="text-xs text-slate-500">Try selecting a different filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-blue-400 hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Image & Top Badges */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={evt.imageUrl}
                    alt={evt.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-blue-950/90 text-white backdrop-blur-xs">
                      {evt.category}
                    </span>
                  </div>
                  {evt.prizePool && (
                    <div className="absolute bottom-3 left-3">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 shadow-md">
                        🏆 {evt.prizePool.split('+')[0]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-blue-800 font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{evt.date}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-800 transition-colors line-clamp-2">
                    {evt.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {evt.description}
                  </p>

                  <div className="space-y-1.5 text-xs text-slate-500 pt-1">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{evt.venue}</span>
                    </div>
                  </div>

                  {/* Registered capacity progress */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                      <span>Registrations</span>
                      <span className="font-mono font-bold text-slate-700">
                        {evt.registeredCount} / {evt.maxCapacity} spots
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-700 rounded-full"
                        style={{ width: `${(evt.registeredCount / evt.maxCapacity) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => handleOpenRegister(evt)}
                  className="w-full py-2.5 bg-blue-800 hover:bg-blue-900 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Ticket className="w-3.5 h-3.5 text-amber-300" />
                  <span>Register Now ({evt.entryFee})</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. REGISTRATION & DIGITAL PASS MODAL */}
      {registeringEvent && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div>
                <span className="text-xs font-bold text-purple-700 uppercase">Event Registration</span>
                <h3 className="text-base font-bold text-slate-900">
                  {registeringEvent.title}
                </h3>
              </div>
              <button
                onClick={() => {
                  setRegisteringEvent(null);
                  if (onClearSelectedEvent) onClearSelectedEvent();
                }}
                className="text-slate-400 hover:text-slate-700 text-lg font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {registeredSuccess ? (
              /* DIGITAL PASS / TICKET */
              <div className="space-y-4 text-center">
                <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-purple-700 text-left relative overflow-hidden">
                  <div className="flex items-center justify-between border-b border-purple-700/60 pb-3 mb-3">
                    <span className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                      ABC COLLEGE EVENT PASS
                    </span>
                    <span className="text-xs font-mono bg-purple-800 text-purple-200 px-2 py-0.5 rounded">
                      {generatedPassId}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white">{registeringEvent.title}</h4>
                  <p className="text-xs text-purple-200 mt-1">📅 {registeringEvent.date} • {registeringEvent.time}</p>
                  <p className="text-xs text-purple-300">📍 {registeringEvent.venue}</p>

                  <div className="mt-4 pt-3 border-t border-purple-800 grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-purple-300 block">Attendee</span>
                      <span className="font-bold text-white">{activeStudent.name}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-purple-300 block">Roll / Reg</span>
                      <span className="font-bold text-white">{activeStudent.rollNumber}</span>
                    </div>
                  </div>

                  {/* QR Mockup */}
                  <div className="mt-4 p-2 bg-white rounded-lg flex items-center justify-between text-slate-900 text-xs">
                    <span className="font-mono font-bold text-[11px]">{generatedPassId}</span>
                    <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                      VERIFIED ACCESS
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500">
                  A confirmation SMS & calendar invite has been dispatched to {activeStudent.email}.
                </p>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      alert(`Downloading Event Ticket PDF for ${registeringEvent.title}`);
                      setRegisteringEvent(null);
                    }}
                    className="px-5 py-2.5 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md"
                  >
                    <Download className="w-4 h-4" />
                    Save Digital Pass
                  </button>
                  <button
                    onClick={() => setRegisteringEvent(null)}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              /* REGISTRATION FORM */
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Date & Venue:</span>
                    <span className="font-bold text-slate-800">{registeringEvent.date} ({registeringEvent.venue})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Entry Fee:</span>
                    <span className="font-bold text-emerald-700">{registeringEvent.entryFee}</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Primary Registrant Name
                  </label>
                  <input
                    type="text"
                    defaultValue={activeStudent.name}
                    required
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-purple-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Roll Number
                    </label>
                    <input
                      type="text"
                      defaultValue={activeStudent.rollNumber}
                      required
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-900 focus:outline-none focus:border-purple-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Team Size
                    </label>
                    <select
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-purple-600"
                    >
                      <option value="1">Solo (1 Member)</option>
                      <option value="2">Duo (2 Members)</option>
                      <option value="3">Trio (3 Members)</option>
                      <option value="4">Quad (4 Members)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Team Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="Enter team alias..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-purple-600"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setRegisteringEvent(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Ticket className="w-3.5 h-3.5 text-amber-300" />
                    Complete Registration
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
