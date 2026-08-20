import React from 'react';
import {
  GraduationCap,
  Award,
  ArrowRight,
  BookOpen,
  Calendar,
  Users,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  TrendingUp,
  Building,
  Microscope,
  Briefcase,
  Globe2,
  ChevronRight,
  Cpu,
  Brain,
  Radio,
  Cog,
  Building2,
  Zap,
  Flame,
  ShieldCheck,
  Bell,
  Calculator,
} from 'lucide-react';
import {
  COLLEGE_STATS,
  DEPARTMENTS,
  EVENTS,
  COLLEGE_NOTICES,
  CONTACT_INFO,
} from '../data/mockData';
import { StudentProfile } from '../types';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
  activeStudent: StudentProfile;
  onOpenNotifications: () => void;
  onSelectEvent: (event: any) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  activeStudent,
  onOpenNotifications,
  onSelectEvent,
}) => {
  const getDeptIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return Cpu;
      case 'Brain':
        return Brain;
      case 'Radio':
        return Radio;
      case 'Cog':
        return Cog;
      case 'Building2':
        return Building2;
      case 'Zap':
        return Zap;
      default:
        return BookOpen;
    }
  };

  const featuredEvents = EVENTS.slice(0, 3);
  const recentNotices = COLLEGE_NOTICES.slice(0, 3);

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-12 pb-24 lg:pt-16 lg:pb-32 border-b border-blue-900/50">
        {/* Subtle background grid pattern */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />

        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 relative z-10">
          {/* Urgent Notices Pill Bar */}
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900/60 border border-blue-700/60 text-xs font-semibold text-blue-200 whitespace-nowrap">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Admissions 2026-27 Phase 1 Open</span>
            </div>
            <button
              onClick={onOpenNotifications}
              className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 underline font-medium cursor-pointer transition-colors"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>View latest mid-semester exam dates & circulars</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 2xl:grid-cols-12 gap-12 lg:gap-16 2xl:gap-20 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 2xl:col-span-7 space-y-6 2xl:space-y-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wide uppercase whitespace-nowrap">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>NAAC A++ (CGPA 3.82) • NBA Tier-1 Accredited</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-black font-serif tracking-tight text-white leading-tight">
                RLS College of{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-sky-300 to-amber-200 inline-block">
                  BCA
                </span>
              </h1>

              <p className="text-base sm:text-lg 2xl:text-xl text-slate-300 max-w-2xl 2xl:max-w-3xl leading-relaxed font-light">
                Empowering the next generation of technologists, developers, and computational leaders with
                industry-aligned curricula, world-class labs, and 96.4% top-tier placements.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-3">
                <button
                  id="hero-student-portal-btn"
                  onClick={() => onNavigate('dashboard')}
                  className="px-6 py-3.5 2xl:px-8 2xl:py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm 2xl:text-base shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <GraduationCap className="w-5 h-5 text-amber-300" />
                  <span>Student Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="hero-courses-btn"
                  onClick={() => onNavigate('courses')}
                  className="px-6 py-3.5 2xl:px-8 2xl:py-4 bg-slate-800/90 hover:bg-slate-700 text-slate-100 border border-slate-700 rounded-xl font-semibold text-sm 2xl:text-base flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  <span>Explore Courses</span>
                </button>

                <button
                  id="hero-timetable-btn"
                  onClick={() => onNavigate('timetable')}
                  className="px-6 py-3.5 2xl:px-8 2xl:py-4 bg-slate-900/70 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl font-medium text-sm 2xl:text-base flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <span>Timetable</span>
                </button>
              </div>

              {/* Quick Trust Highlights */}
              <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-xs 2xl:text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-medium">AICTE & UGC Autonomous</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-medium">180+ Recruiter Partners</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-medium">45+ Innovation Labs</span>
                </div>
              </div>
            </div>

            {/* Right Card: Quick Student Portal Snapshot */}
            <div className="lg:col-span-5 2xl:col-span-5">
              <div className="relative rounded-3xl bg-slate-900/95 border border-slate-800 p-6 sm:p-7 shadow-2xl backdrop-blur-xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                      Student Active Session
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-bold bg-blue-950 text-blue-300 px-3 py-1 rounded-full border border-blue-800">
                    Semester 6
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={activeStudent.avatarUrl}
                    alt={activeStudent.name}
                    className="w-14 h-14 rounded-2xl object-cover ring-2 ring-blue-500/50 shadow-md"
                  />
                  <div>
                    <h4 className="text-base font-bold text-white tracking-tight">{activeStudent.name}</h4>
                    <p className="text-xs text-slate-300 font-medium">{activeStudent.department}</p>
                    <p className="text-[11px] font-mono text-amber-300 mt-0.5">
                      Roll: {activeStudent.rollNumber} • CGPA: {activeStudent.cgpa}
                    </p>
                  </div>
                </div>

                {/* Quick stats inside snapshot */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/90">
                    <span className="text-[11px] text-slate-400 block font-medium">
                      Overall Attendance
                    </span>
                    <span className="text-xl font-bold text-emerald-400 font-mono mt-0.5 block">
                      {activeStudent.overallAttendance}%
                    </span>
                    <span className="text-[10px] text-emerald-400 block mt-1 font-medium">
                      ✓ Above 75% Requirement
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/90">
                    <span className="text-[11px] text-slate-400 block font-medium">
                      Pending Assignments
                    </span>
                    <span className="text-xl font-bold text-amber-400 font-mono mt-0.5 block">
                      {activeStudent.assignments.filter((a) => a.status === 'Pending').length} Due
                    </span>
                    <span className="text-[10px] text-amber-300 block mt-1 font-medium">
                      Next: {activeStudent.assignments[0] ? activeStudent.assignments[0].subjectCode : 'BCA601'} in 3 days
                    </span>
                  </div>
                </div>

                {/* Upcoming class teaser */}
                <div className="p-4 rounded-2xl bg-blue-950/50 border border-blue-900/60 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-blue-300 font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      Next Lecture Today:
                    </span>
                    <span className="text-slate-300 font-mono text-[11px] bg-slate-900 px-2 py-0.5 rounded">
                      {activeStudent.upcomingClasses[0] ? activeStudent.upcomingClasses[0].time : '09:00 AM - 10:00 AM'}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-white">
                    {activeStudent.upcomingClasses[0]
                      ? `${activeStudent.upcomingClasses[0].subjectCode}: ${activeStudent.upcomingClasses[0].subjectName}`
                      : 'BCA601: Full Stack Web Development & Microservices'}
                  </p>
                  <p className="text-xs text-slate-300">
                    {activeStudent.upcomingClasses[0]
                      ? `${activeStudent.upcomingClasses[0].room} • ${activeStudent.upcomingClasses[0].facultyName}`
                      : 'BCA Lab 1, Room 302 • Prof. Sandeep Verma'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    id="hero-attendance-calc-btn"
                    onClick={() => onNavigate('attendance')}
                    className="py-3 px-3 bg-blue-950 hover:bg-blue-900 border border-blue-800 text-blue-200 hover:text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Calculator className="w-3.5 h-3.5 text-amber-400" />
                    <span>Attendance Calc</span>
                  </button>
                  <button
                    onClick={() => onNavigate('dashboard')}
                    className="py-3 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <span>Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 -mt-10 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 2xl:gap-6">
          {COLLEGE_STATS.map((stat, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 sm:p-6 2xl:p-7 border border-slate-200/90 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:border-blue-400 hover:-translate-y-0.5 transition-all text-center group"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl 2xl:text-5xl font-extrabold text-slate-900 font-serif tracking-tight group-hover:text-blue-800 transition-colors">
                {stat.value}
                <span className="text-base font-sans font-bold text-blue-700 ml-0.5">
                  {stat.suffix}
                </span>
              </div>
              <div className="text-xs 2xl:text-sm font-bold text-slate-800 mt-1.5 tracking-tight">{stat.label}</div>
              <div className="text-[11px] 2xl:text-xs text-slate-500 mt-1 font-medium">{stat.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. QUICK NAVIGATION TILES */}
      <section className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="text-center max-w-2xl 2xl:max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
            Comprehensive Campus Portals
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl 2xl:text-5xl font-black text-slate-900 font-serif tracking-tight">
            Academic & Campus Resources
          </h2>
          <p className="text-sm sm:text-base 2xl:text-lg text-slate-600 leading-relaxed">
            Access your schedules, explore degree programs, connect with faculty, and join fests.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 2xl:gap-10">
          {/* Card 1: Student Dashboard */}
          <div
            onClick={() => onNavigate('dashboard')}
            className="p-7 2xl:p-9 rounded-3xl bg-gradient-to-br from-blue-50/90 via-white to-slate-50 border border-blue-200/80 hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 2xl:w-14 2xl:h-14 rounded-2xl bg-blue-900 text-white flex items-center justify-center mb-5 shadow-md group-hover:bg-blue-700 transition-colors">
                <GraduationCap className="w-6 h-6 2xl:w-7 2xl:h-7 text-amber-300" />
              </div>
              <h3 className="text-lg 2xl:text-xl font-bold text-slate-900 group-hover:text-blue-800 transition-colors tracking-tight">
                Student Dashboard
              </h3>
              <p className="text-xs sm:text-sm 2xl:text-base text-slate-600 mt-2.5 leading-relaxed">
                Track your subject-wise attendance, upcoming classes, due assignments, GPA scorecard,
                and advisory records.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs 2xl:text-sm font-bold text-blue-800 group-hover:gap-2.5 transition-all">
              <span>Access Student Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Courses */}
          <div
            onClick={() => onNavigate('courses')}
            className="p-7 2xl:p-9 rounded-3xl bg-gradient-to-br from-slate-50 via-white to-blue-50/70 border border-blue-200/80 hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 2xl:w-14 2xl:h-14 rounded-2xl bg-blue-800 text-white flex items-center justify-center mb-5 shadow-md group-hover:bg-blue-700 transition-colors">
                <BookOpen className="w-6 h-6 2xl:w-7 2xl:h-7 text-blue-200" />
              </div>
              <h3 className="text-lg 2xl:text-xl font-bold text-slate-900 group-hover:text-blue-800 transition-colors tracking-tight">
                Courses & Curriculum
              </h3>
              <p className="text-xs sm:text-sm 2xl:text-base text-slate-600 mt-2.5 leading-relaxed">
                Explore academic departments, BCA degree syllabi, credit systems, lab courses, and
                subject learning outcomes.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs 2xl:text-sm font-bold text-blue-800 group-hover:gap-2.5 transition-all">
              <span>View Department Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Timetable */}
          <div
            onClick={() => onNavigate('timetable')}
            className="p-7 2xl:p-9 rounded-3xl bg-gradient-to-br from-blue-50/60 via-white to-sky-50/50 border border-blue-200/80 hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 2xl:w-14 2xl:h-14 rounded-2xl bg-blue-900 text-white flex items-center justify-center mb-5 shadow-md group-hover:bg-blue-700 transition-colors">
                <Calendar className="w-6 h-6 2xl:w-7 2xl:h-7 text-sky-200" />
              </div>
              <h3 className="text-lg 2xl:text-xl font-bold text-slate-900 group-hover:text-blue-800 transition-colors tracking-tight">
                Class Timetable
              </h3>
              <p className="text-xs sm:text-sm 2xl:text-base text-slate-600 mt-2.5 leading-relaxed">
                Weekly class schedules from Monday to Saturday with room allocations, faculty info,
                and live active lecture indicators.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs 2xl:text-sm font-bold text-blue-800 group-hover:gap-2.5 transition-all">
              <span>Check Weekly Schedule</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 4: Faculty */}
          <div
            onClick={() => onNavigate('faculty')}
            className="p-7 2xl:p-9 rounded-3xl bg-gradient-to-br from-sky-50/60 via-white to-slate-50 border border-blue-200/80 hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 2xl:w-14 2xl:h-14 rounded-2xl bg-blue-800 text-white flex items-center justify-center mb-5 shadow-md group-hover:bg-blue-700 transition-colors">
                <Users className="w-6 h-6 2xl:w-7 2xl:h-7 text-blue-200" />
              </div>
              <h3 className="text-lg 2xl:text-xl font-bold text-slate-900 group-hover:text-blue-800 transition-colors tracking-tight">
                Faculty Directory
              </h3>
              <p className="text-xs sm:text-sm 2xl:text-base text-slate-600 mt-2.5 leading-relaxed">
                Discover distinguished professors, Ph.D. advisors, cabin locations, office hours, and
                research publications.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs 2xl:text-sm font-bold text-blue-800 group-hover:gap-2.5 transition-all">
              <span>Find Professors & Cabins</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 5: Events */}
          <div
            onClick={() => onNavigate('events')}
            className="p-7 2xl:p-9 rounded-3xl bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/40 border border-blue-200/80 hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 2xl:w-14 2xl:h-14 rounded-2xl bg-blue-900 text-white flex items-center justify-center mb-5 shadow-md group-hover:bg-blue-700 transition-colors">
                <Sparkles className="w-6 h-6 2xl:w-7 2xl:h-7 text-blue-200" />
              </div>
              <h3 className="text-lg 2xl:text-xl font-bold text-slate-900 group-hover:text-blue-800 transition-colors tracking-tight">
                Events & Tech Fests
              </h3>
              <p className="text-xs sm:text-sm 2xl:text-base text-slate-600 mt-2.5 leading-relaxed">
                Register for national hackathons, cultural fest AURA 2026, tech seminars, and
                inter-college tournaments.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs 2xl:text-sm font-bold text-blue-800 group-hover:gap-2.5 transition-all">
              <span>Explore Upcoming Events</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 6: Contact & Campus */}
          <div
            onClick={() => onNavigate('contact')}
            className="p-7 2xl:p-9 rounded-3xl bg-gradient-to-br from-slate-50 via-white to-blue-50/70 border border-blue-200/80 hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 2xl:w-14 2xl:h-14 rounded-2xl bg-blue-800 text-white flex items-center justify-center mb-5 shadow-md group-hover:bg-blue-700 transition-colors">
                <PhoneCall className="w-6 h-6 2xl:w-7 2xl:h-7 text-blue-200" />
              </div>
              <h3 className="text-lg 2xl:text-xl font-bold text-slate-900 group-hover:text-blue-800 transition-colors tracking-tight">
                Contact & Campus Visit
              </h3>
              <p className="text-xs sm:text-sm 2xl:text-base text-slate-600 mt-2.5 leading-relaxed">
                Admissions helpline, Dean office contacts, examination cell, transit directions, and
                feedback form.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs 2xl:text-sm font-bold text-blue-800 group-hover:gap-2.5 transition-all">
              <span>Get In Touch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEPARTMENTS SHOWCASE */}
      <section className="bg-slate-50 py-16 2xl:py-20 border-y border-slate-200/80">
        <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-100/80 px-3 py-1 rounded-full">
                Centers of Academic Excellence
              </span>
              <h2 className="text-2xl sm:text-3xl 2xl:text-4xl font-black text-slate-900 font-serif mt-2 tracking-tight">
                Academic Departments
              </h2>
              <p className="text-sm 2xl:text-base text-slate-600 mt-1">
                Explore specialized engineering branches equipped with industry-sponsored labs.
              </p>
            </div>
            <button
              onClick={() => onNavigate('courses')}
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm 2xl:text-base font-bold text-blue-700 hover:text-blue-900 transition-colors cursor-pointer"
            >
              <span>View all courses & degrees</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 2xl:gap-8">
            {DEPARTMENTS.map((dept) => {
              const Icon = getDeptIcon(dept.icon);
              return (
                <div
                  key={dept.id}
                  onClick={() => onNavigate('courses')}
                  className="bg-white rounded-2xl p-6 2xl:p-8 border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 2xl:w-14 2xl:h-14 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6 2xl:w-7 2xl:h-7" />
                      </div>
                      <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                        Estd. {dept.established}
                      </span>
                    </div>

                    <h3 className="text-base 2xl:text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-xs 2xl:text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                      {dept.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs 2xl:text-sm text-slate-500">
                    <div>
                      <span className="font-semibold text-slate-700">{dept.totalStudents}</span>{' '}
                      Students
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">{dept.totalFaculty}</span>{' '}
                      Faculty
                    </div>
                    <span className="font-bold text-blue-700 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      {dept.shortName} <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED EVENTS & NOTICES SPLIT */}
      <section className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 2xl:grid-cols-12 gap-10 2xl:gap-12">
          {/* Upcoming Events Column */}
          <div className="lg:col-span-7 2xl:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  Campus Life
                </span>
                <h2 className="text-2xl 2xl:text-3xl font-black text-slate-900 font-serif tracking-tight mt-1">
                  Upcoming Events & Fests
                </h2>
              </div>
              <button
                onClick={() => onNavigate('events')}
                className="text-xs 2xl:text-sm font-bold text-blue-800 hover:text-blue-950 flex items-center gap-1 cursor-pointer"
              >
                View all ({EVENTS.length})
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-4">
              {featuredEvents.map((evt) => (
                <div
                  key={evt.id}
                  onClick={() => onSelectEvent(evt)}
                  className="p-4 2xl:p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all flex flex-col sm:flex-row gap-4 cursor-pointer group"
                >
                  <img
                    src={evt.imageUrl}
                    alt={evt.title}
                    className="w-full sm:w-36 2xl:w-44 h-28 2xl:h-32 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform duration-300 ring-1 ring-slate-100"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 border border-blue-200">
                          {evt.category}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">{evt.date}</span>
                      </div>
                      <h4 className="text-sm 2xl:text-base font-bold text-slate-900 group-hover:text-blue-800 transition-colors line-clamp-1">
                        {evt.title}
                      </h4>
                      <p className="text-xs 2xl:text-sm text-slate-600 line-clamp-2 mt-1">
                        {evt.description}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-xs 2xl:text-sm pt-2 border-t border-slate-100">
                      <span className="text-slate-500 font-medium">{evt.venue}</span>
                      <span className="font-bold text-blue-800 flex items-center gap-1">
                        Register <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Notices & Circulars Column */}
          <div className="lg:col-span-5 2xl:col-span-5 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">
                  Official Circulars
                </span>
                <h2 className="text-2xl 2xl:text-3xl font-black text-slate-900 font-serif tracking-tight">
                  Academic Notices
                </h2>
              </div>
              <button
                onClick={onOpenNotifications}
                className="text-xs 2xl:text-sm font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer"
              >
                View all
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3.5">
              {recentNotices.map((notice) => (
                <div
                  key={notice.id}
                  onClick={onOpenNotifications}
                  className={`p-4 2xl:p-5 rounded-2xl border transition-all cursor-pointer ${
                    notice.isUrgent
                      ? 'bg-amber-50/70 border-amber-200 hover:border-amber-400'
                      : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        notice.isUrgent
                          ? 'bg-amber-200 text-amber-900'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {notice.category} Notice
                    </span>
                    <span className="text-xs text-slate-400">{notice.date}</span>
                  </div>
                  <h4 className="text-xs sm:text-sm 2xl:text-base font-bold text-slate-900 hover:text-blue-700 transition-colors">
                    {notice.title}
                  </h4>
                  <p className="text-xs 2xl:text-sm text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                    {notice.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Contact Helpline Card */}
            <div className="p-4 2xl:p-5 rounded-2xl bg-gradient-to-r from-blue-900 to-slate-900 text-white flex items-center justify-between">
              <div>
                <p className="text-xs text-amber-300 font-bold uppercase tracking-wide">
                  Have an admission query?
                </p>
                <p className="text-sm 2xl:text-base font-bold text-white mt-0.5">Call {CONTACT_INFO.admissionsPhone.split('/')[0]}</p>
              </div>
              <button
                onClick={() => onNavigate('contact')}
                className="px-3.5 py-2 2xl:px-4 2xl:py-2.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs 2xl:text-sm font-bold transition-colors"
              >
                Inquire Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TOP RECRUITERS STRIP */}
      <section className="bg-slate-900 text-white py-12 2xl:py-16 border-y border-slate-800">
        <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 text-center">
          <p className="text-xs 2xl:text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">
            Industry Recruiters & Research Partners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 2xl:gap-16 opacity-80">
            <span className="text-lg sm:text-xl 2xl:text-2xl font-bold font-mono tracking-tight hover:text-blue-400 transition-colors">
              GOOGLE
            </span>
            <span className="text-lg sm:text-xl 2xl:text-2xl font-bold font-mono tracking-tight hover:text-blue-400 transition-colors">
              MICROSOFT
            </span>
            <span className="text-lg sm:text-xl 2xl:text-2xl font-bold font-mono tracking-tight hover:text-blue-400 transition-colors">
              AMAZON AWS
            </span>
            <span className="text-lg sm:text-xl 2xl:text-2xl font-bold font-mono tracking-tight hover:text-blue-400 transition-colors">
              ATLASSIAN
            </span>
            <span className="text-lg sm:text-xl 2xl:text-2xl font-bold font-mono tracking-tight hover:text-blue-400 transition-colors">
              GOLDMAN SACHS
            </span>
            <span className="text-lg sm:text-xl 2xl:text-2xl font-bold font-mono tracking-tight hover:text-blue-400 transition-colors">
              CISCO
            </span>
            <span className="text-lg sm:text-xl 2xl:text-2xl font-bold font-mono tracking-tight hover:text-blue-400 transition-colors">
              LARSEN & TOUBRO
            </span>
            <span className="text-lg sm:text-xl 2xl:text-2xl font-bold font-mono tracking-tight hover:text-blue-400 transition-colors">
              TEXAS INSTRUMENTS
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
