import React, { useState } from 'react';
import {
  Users,
  Search,
  Mail,
  Phone,
  MapPin,
  Clock,
  BookOpen,
  Award,
  Calendar,
  Send,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { FACULTY_MEMBERS, DEPARTMENTS } from '../data/mockData';
import { DepartmentId, FacultyMember } from '../types';

export const FacultyView: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<DepartmentId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyMember | null>(null);
  
  // Book consultation / send message modal
  const [bookingFaculty, setBookingFaculty] = useState<FacultyMember | null>(null);
  const [consultationDate, setConsultationDate] = useState('2026-03-05');
  const [consultationTime, setConsultationTime] = useState('03:30 PM');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const filteredFaculty = FACULTY_MEMBERS.filter((fac) => {
    const matchesDept = selectedDept === 'all' || fac.departmentId === selectedDept;
    const matchesSearch =
      searchQuery === '' ||
      fac.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.departmentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.subjectsTaught.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setBookingFaculty(null);
      setInquiryMessage('');
    }, 2500);
  };

  return (
    <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-10 space-y-10">
      {/* 1. HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
          Distinguished Academicians & Researchers
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
          Faculty Directory & Mentors
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Learn from eminent professors, doctoral supervisors, and industry consultants with Ph.Ds
          from premier IITs, IISc, and global universities.
        </p>
      </div>

      {/* 2. SEARCH & FILTER TOOLBAR */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search faculty by name, department, research area, or subject..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
          />
        </div>

        {/* Department Filter Pills */}
        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedDept('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer transition-all ${
              selectedDept === 'all'
                ? 'bg-blue-900 text-white font-bold shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Faculty ({FACULTY_MEMBERS.length})
          </button>
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setSelectedDept(dept.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer transition-all ${
                selectedDept === dept.id
                  ? 'bg-blue-900 text-white font-bold shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {dept.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* 3. FACULTY CARDS GRID */}
      {filteredFaculty.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
          <Users className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No faculty members found</h3>
          <p className="text-xs text-slate-500">Try adjusting your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredFaculty.map((faculty) => (
            <div
              key={faculty.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-blue-400 hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Top Info Strip */}
                <div className="flex items-start gap-4">
                  <img
                    src={faculty.imageUrl}
                    alt={faculty.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-2 ring-slate-100 group-hover:ring-blue-500/50 shadow-md shrink-0 transition-all"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200">
                      {faculty.departmentName}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {faculty.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-600">
                      {faculty.designation}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium">
                      🎓 {faculty.qualification}
                    </p>
                  </div>
                </div>

                {/* Specialization & Experience */}
                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100 text-xs space-y-1.5">
                  <div className="text-slate-700">
                    <strong className="text-slate-900">Area of Expertise:</strong> {faculty.specialization}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
                    <span>Experience: <strong className="text-slate-800">{faculty.experienceYears}+ Years</strong></span>
                    <span>Publications: <strong className="text-blue-700">{faculty.publicationsCount} Papers</strong></span>
                  </div>
                </div>

                {/* Subjects Taught */}
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                    Subjects Taught:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {faculty.subjectsTaught.map((sub, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-medium bg-blue-50/80 text-blue-900 px-2.5 py-0.5 rounded-lg border border-blue-100"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Office Cabin & Office Hours */}
                <div className="text-xs text-slate-600 space-y-1.5 pt-1">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{faculty.officeLocation}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Office Hours: {faculty.officeHours}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div className="pt-5 mt-5 border-t border-slate-100 grid grid-cols-2 gap-3">
                <a
                  href={`mailto:${faculty.email}`}
                  className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-600" />
                  <span>Email Faculty</span>
                </a>

                <button
                  onClick={() => setBookingFaculty(faculty)}
                  className="py-2.5 px-3 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. BOOK OFFICE HOURS / SEND QUERY MODAL */}
      {bookingFaculty && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div>
                <span className="text-xs font-bold text-blue-700">Office Hours & Mentorship</span>
                <h3 className="text-base font-bold text-slate-900">
                  Connect with {bookingFaculty.name}
                </h3>
              </div>
              <button
                onClick={() => setBookingFaculty(null)}
                className="text-slate-400 hover:text-slate-700 text-lg font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {bookingSuccess ? (
              <div className="p-6 bg-emerald-50 rounded-2xl text-center space-y-2 border border-emerald-200">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="text-sm font-bold text-emerald-900">Consultation Slot Requested!</h4>
                <p className="text-xs text-emerald-700">
                  Confirmation sent to {bookingFaculty.email}. You will receive a calendar invite on your college email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
                  <p>
                    <strong>Location:</strong> {bookingFaculty.officeLocation}
                  </p>
                  <p className="mt-0.5">
                    <strong>Standard Office Hours:</strong> {bookingFaculty.officeHours}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={consultationDate}
                      onChange={(e) => setConsultationDate(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Time Slot
                    </label>
                    <select
                      value={consultationTime}
                      onChange={(e) => setConsultationTime(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                    >
                      <option value="03:00 PM">03:00 PM - 03:30 PM</option>
                      <option value="03:30 PM">03:30 PM - 04:00 PM</option>
                      <option value="04:00 PM">04:00 PM - 04:30 PM</option>
                      <option value="04:30 PM">04:30 PM - 05:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Discussion Topic / Academic Query
                  </label>
                  <textarea
                    rows={3}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    required
                    placeholder="Briefly state your topic (e.g., project doubt, paper review, syllabus clarification)..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setBookingFaculty(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Confirm Appointment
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
