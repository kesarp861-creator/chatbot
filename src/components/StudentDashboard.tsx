import React, { useState } from 'react';
import {
  GraduationCap,
  Calendar,
  Clock,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Upload,
  FileText,
  UserCheck,
  ChevronRight,
  TrendingUp,
  Download,
  Sparkles,
  Search,
  Filter,
  Check,
  ShieldCheck,
  Mail,
  Phone,
  ArrowUpRight,
  Award,
  MapPin,
  Activity,
  ClipboardList,
  Layers,
  Calculator,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { StudentProfile, Assignment, UpcomingClass } from '../types';
import { SAMPLE_STUDENTS } from '../data/mockData';

interface StudentDashboardProps {
  student: StudentProfile;
  onSelectStudent: (student: StudentProfile) => void;
  onNavigate: (tab: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  student,
  onSelectStudent,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'attendance' | 'classes' | 'assignments'>('overview');
  const [assignmentFilter, setAssignmentFilter] = useState<'all' | 'pending' | 'submitted'>('all');
  
  // Assignment submission modal
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [submissionFile, setSubmissionFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [assignmentsList, setAssignmentsList] = useState<Assignment[]>(student.assignments);

  // Student ID card modal
  const [showIdCard, setShowIdCard] = useState(false);
  const [idCardDownloaded, setIdCardDownloaded] = useState(false);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowIdCard(false);
        setSelectedAssignment(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredAssignments = assignmentsList.filter((a) => {
    if (assignmentFilter === 'all') return true;
    if (assignmentFilter === 'pending') return a.status === 'Pending';
    if (assignmentFilter === 'submitted') return a.status === 'Submitted';
    return true;
  });

  const handleOpenSubmit = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setSubmissionFile(null);
    setSubmittedSuccess(false);
  };

  const handleSubmitAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssignment) return;
    setSubmitting(true);

    setTimeout(() => {
      setAssignmentsList((prev) =>
        prev.map((item) =>
          item.id === selectedAssignment.id
            ? { ...item, status: 'Submitted', score: 'Under Evaluation' }
            : item
        )
      );
      setSubmitting(false);
      setSubmittedSuccess(true);
      
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });

      setTimeout(() => {
        setSelectedAssignment(null);
        setSubmittedSuccess(false);
      }, 2000);
    }, 1000);
  };

  return (
    <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-8 sm:py-10 space-y-8 sm:space-y-10">
      {/* 1. TOP STUDENT HEADER BANNER */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        {/* Background glow decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6">
            <div className="relative">
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-4 ring-blue-500/40 shadow-lg"
              />
              <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full border-2 border-slate-900">
                ACTIVE
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-black text-white font-serif tracking-tight">
                  {student.name}
                </h1>
                <span className="text-xs font-mono font-bold bg-blue-900/80 text-blue-200 px-3 py-1 rounded-lg border border-blue-700/60 whitespace-nowrap">
                  {student.rollNumber}
                </span>
                <span className="text-xs font-semibold bg-emerald-950 text-emerald-300 px-3 py-1 rounded-lg border border-emerald-800/60 flex items-center gap-1.5 whitespace-nowrap">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Fee: {student.feeStatus}
                </span>
              </div>

              <p className="text-sm font-medium text-slate-300">
                {student.department} • <span className="text-amber-300 font-semibold">Semester {student.semester}</span> ({student.year})
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  {student.email}
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Advisor: {student.advisorName}
                </span>
              </div>
            </div>
          </div>

          {/* Right Action: Student Switcher & ID Card Button */}
          <div className="flex flex-wrap items-center gap-3 pt-2 lg:pt-0">
            <button
              onClick={() => setShowIdCard(true)}
              className="px-5 py-2.5 bg-slate-800/90 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold border border-slate-700 flex items-center gap-2 transition-all cursor-pointer shadow-xs whitespace-nowrap"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span>Digital ID Card</span>
            </button>

            {/* Profile Switcher Dropdown */}
            <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-1 flex items-center gap-1 text-xs">
              <span className="text-[11px] text-slate-400 px-2 font-medium whitespace-nowrap">Switch Profile:</span>
              {SAMPLE_STUDENTS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => onSelectStudent(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    s.id === student.id
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {s.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* High Level Key Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-slate-800/90">
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs text-slate-400 font-medium">Overall Attendance</div>
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono mt-0.5 tracking-tight">
              {student.overallAttendance}%
            </div>
            <div className="text-[10px] sm:text-xs text-emerald-400 font-semibold mt-1.5 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{student.overallAttendance >= 75 ? 'Compliant (≥75% req)' : 'Warning Low'}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/40 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs text-slate-400 font-medium">Cumulative CGPA</div>
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono mt-0.5 tracking-tight">
              {student.cgpa} <span className="text-xs text-slate-400 font-normal">/ 10.0</span>
            </div>
            <div className="text-[10px] sm:text-xs text-slate-300 font-semibold mt-1.5 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Latest SGPA: {student.sgpaLatest}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/40 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs text-slate-400 font-medium">Today's Classes</div>
              <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-sky-400 font-mono mt-0.5 tracking-tight">
              {student.upcomingClasses.length} Lectures
            </div>
            <div className="text-[10px] sm:text-xs text-sky-300 font-semibold mt-1.5 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span>1 Active Now</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-purple-500/40 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs text-slate-400 font-medium">Pending Tasks</div>
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
                <ClipboardList className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-purple-400 font-mono mt-0.5 tracking-tight">
              {assignmentsList.filter((a) => a.status === 'Pending').length} Due
            </div>
            <div className="text-[10px] sm:text-xs text-purple-300 font-semibold mt-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>Earliest: March 05</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SUB-SECTION NAVIGATION PILLS */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="tab-dashboard-overview"
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Overview & Schedule
          </button>
          <button
            id="tab-dashboard-attendance"
            onClick={() => setActiveTab('attendance')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'attendance'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Subject Attendance ({student.attendanceRecords.length})
          </button>
          <button
            id="tab-dashboard-assignments"
            onClick={() => setActiveTab('assignments')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'assignments'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Assignments & Submissions ({assignmentsList.length})
          </button>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Academic Year: <span className="font-bold text-slate-800">2025-2026 (Even Semester)</span>
        </div>
      </div>

      {/* 3. MAIN DASHBOARD CONTENT */}

      {/* VIEW 1: OVERVIEW (TODAY'S CLASSES + ASSIGNMENTS PREVIEW + ATTENDANCE SUMMARY) */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Today's Classes */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Today's Class Schedule</h2>
                    <p className="text-xs text-slate-500">Live timetable tracking for Monday</p>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('timetable')}
                  className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer"
                >
                  Full Timetable <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-3">
                {student.upcomingClasses.map((cls) => (
                  <div
                    key={cls.id}
                    className={`p-4 rounded-xl border transition-all ${
                      cls.isLiveNow
                        ? 'bg-blue-50/70 border-blue-300 ring-1 ring-blue-400/40 shadow-xs'
                        : 'bg-white border-slate-200/90 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                            <BookOpen className="w-3 h-3 text-blue-600" />
                            {cls.subjectCode}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              cls.type === 'Lab'
                                ? 'bg-purple-100 text-purple-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {cls.type}
                          </span>
                          {cls.isLiveNow && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 animate-pulse">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                              IN SESSION NOW
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-slate-900 mt-1.5">
                          {cls.subjectName}
                        </h4>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1.5">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {cls.room}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                            {cls.facultyName}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 font-mono bg-slate-100 px-2 py-1 rounded-lg">
                          <Clock className="w-3 h-3 text-blue-600" />
                          {cls.time}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Attendance Overview Progress Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Attendance by Subject</h2>
                    <p className="text-xs text-slate-500">Minimum 75% required for university exam eligibility</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onNavigate('attendance')}
                    className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold flex items-center gap-1.5 border border-blue-200 transition-colors cursor-pointer"
                  >
                    <Calculator className="w-3.5 h-3.5 text-blue-700" />
                    <span>Calculator</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('attendance')}
                    className="text-xs font-bold text-slate-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer"
                  >
                    Details <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {student.attendanceRecords.map((att) => (
                  <div key={att.subjectCode} className="space-y-1.5 p-2 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span className="font-bold text-slate-900 font-mono">
                          {att.subjectCode}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-700 font-medium">{att.subjectName}</span>
                      </div>
                      <div className="flex items-center gap-2 font-mono">
                        <span className="text-slate-500 text-[11px] flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-slate-400" />
                          {att.attendedClasses}/{att.totalClasses} classes
                        </span>
                        <span
                          className={`font-bold px-1.5 py-0.5 rounded ${
                            att.percentage >= 85
                              ? 'bg-emerald-50 text-emerald-600'
                              : att.percentage >= 75
                              ? 'bg-amber-50 text-amber-600'
                              : 'bg-rose-50 text-rose-600'
                          }`}
                        >
                          {att.percentage.toFixed(1)}%
                        </span>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden flex">
                      <div
                        className={`h-full rounded-full transition-all ${
                          att.percentage >= 85
                            ? 'bg-emerald-500'
                            : att.percentage >= 75
                            ? 'bg-amber-500'
                            : 'bg-rose-500'
                        }`}
                        style={{ width: `${att.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Upcoming Assignments & Quick Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Upcoming Assignments</h2>
                    <p className="text-xs text-slate-500">Track deadlines & submit coursework</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('assignments')}
                  className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer"
                >
                  All ({assignmentsList.length}) <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-3.5">
                {assignmentsList.slice(0, 3).map((asg) => (
                  <div
                    key={asg.id}
                    className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-blue-300 transition-all"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                        <FileText className="w-3 h-3 text-blue-700" />
                        {asg.subjectCode}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          asg.priority === 'High'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        <AlertCircle className="w-3 h-3" />
                        {asg.priority} Priority
                      </span>
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2">
                      {asg.title}
                    </h4>

                    <div className="mt-2.5 flex items-center justify-between text-xs pt-2 border-t border-slate-200/60">
                      <span className="text-slate-500 text-[11px] flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        Due: {asg.dueDate}
                      </span>
                      {asg.status === 'Pending' ? (
                        <button
                          onClick={() => handleOpenSubmit(asg)}
                          className="px-2.5 py-1 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Upload className="w-3 h-3" />
                          Submit
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Submitted
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Advisor & Department Notice Card */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-2xl p-6 text-white border border-slate-800 shadow-md space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-800 text-amber-300 flex items-center justify-center font-bold">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Faculty Mentor & Advisor</h3>
                  <p className="text-xs text-slate-400">{student.advisorName}</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Need guidance regarding elective selection, project proposals, or leave approvals? Book office hours or send an email.
              </p>

              <div className="pt-2 flex items-center gap-3">
                <a
                  href={`mailto:${student.advisorEmail}`}
                  className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email Advisor
                </a>
                <button
                  onClick={() => onNavigate('faculty')}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition-colors"
                >
                  Faculty Directory
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: SUBJECT-WISE DETAILED ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Comprehensive Attendance Record — Semester {student.semester}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Calculated against total working hours recorded via biometric and classroom registers.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="text-right">
                  <span className="text-xs text-slate-500 block">Overall Score</span>
                  <span className="text-xl font-bold font-mono text-emerald-600">
                    {student.overallAttendance}%
                  </span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  Status: Eligible
                </div>
                <button
                  onClick={() => onNavigate('attendance')}
                  className="px-3.5 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-amber-400" />
                  <span>Open Calculator</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Subject Code</th>
                    <th className="py-3 px-4">Subject Name</th>
                    <th className="py-3 px-4">Faculty In-Charge</th>
                    <th className="py-3 px-4 text-center">Attended / Total</th>
                    <th className="py-3 px-4 text-center">Percentage</th>
                    <th className="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {student.attendanceRecords.map((rec) => (
                    <tr key={rec.subjectCode} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                        {rec.subjectCode}
                      </td>
                      <td className="py-3.5 px-4 text-slate-800 font-semibold">
                        {rec.subjectName}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{rec.faculty}</td>
                      <td className="py-3.5 px-4 text-center font-mono text-slate-700">
                        {rec.attendedClasses} / {rec.totalClasses}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`font-mono font-bold px-2 py-0.5 rounded-md ${
                            rec.percentage >= 85
                              ? 'bg-emerald-100 text-emerald-800'
                              : rec.percentage >= 75
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {rec.percentage.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {rec.percentage >= 75 ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[11px]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Good Standing
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-rose-700 font-bold text-[11px]">
                            <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                            Shortage Alert
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: ASSIGNMENTS & SUBMISSIONS */}
      {activeTab === 'assignments' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Course Assignments & Lab Submissions</h2>
              <p className="text-xs text-slate-500">
                Submit assignments on time to avoid internal marks deduction.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setAssignmentFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  assignmentFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({assignmentsList.length})
              </button>
              <button
                onClick={() => setAssignmentFilter('pending')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  assignmentFilter === 'pending'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Pending ({assignmentsList.filter((a) => a.status === 'Pending').length})
              </button>
              <button
                onClick={() => setAssignmentFilter('submitted')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  assignmentFilter === 'submitted'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Submitted ({assignmentsList.filter((a) => a.status === 'Submitted').length})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredAssignments.map((asg) => (
              <div
                key={asg.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
                      <BookOpen className="w-3 h-3 text-blue-600" />
                      {asg.subjectCode} • {asg.subjectName}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        asg.status === 'Submitted'
                          ? 'bg-emerald-100 text-emerald-800'
                          : asg.priority === 'High'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {asg.status === 'Submitted' ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Submitted
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3 h-3" />
                          {asg.priority} Priority
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mt-1 leading-snug flex items-start gap-1.5">
                    <FileText className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                    <span>{asg.title}</span>
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {asg.instructions}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Due Date & Time</span>
                    <span className="font-semibold text-slate-700 inline-flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {asg.dueDate}
                      <span className="text-slate-400">•</span>
                      <Clock className="w-3 h-3 text-slate-400" />
                      {asg.dueTime}
                    </span>
                  </div>

                  {asg.status === 'Pending' ? (
                    <button
                      onClick={() => handleOpenSubmit(asg)}
                      className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Submit Work
                    </button>
                  ) : (
                    <div className="text-right">
                      <span className="text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Submitted
                      </span>
                      {asg.score && (
                        <span className="text-[11px] text-slate-500 font-mono">{asg.score}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ASSIGNMENT SUBMISSION MODAL */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div>
                <span className="text-xs font-mono font-bold text-blue-700">
                  {selectedAssignment.subjectCode}
                </span>
                <h3 className="text-base font-bold text-slate-900">Submit Coursework</h3>
              </div>
              <button
                onClick={() => setSelectedAssignment(null)}
                className="text-slate-400 hover:text-slate-700 text-lg font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-bold text-slate-900">{selectedAssignment.title}</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {selectedAssignment.instructions}
              </p>
              <div className="mt-2 text-xs font-medium text-amber-700 bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                Deadline: {selectedAssignment.dueDate} by {selectedAssignment.dueTime}
              </div>
            </div>

            {submittedSuccess ? (
              <div className="p-6 bg-emerald-50 rounded-2xl text-center space-y-2 border border-emerald-200">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="text-sm font-bold text-emerald-900">Submission Successful!</h4>
                <p className="text-xs text-emerald-700">
                  Your file has been timestamped and transmitted to the faculty evaluation portal.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitAssignment} className="space-y-4">
                <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-6 text-center transition-colors">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-700">
                    {submissionFile ? submissionFile.name : 'Upload PDF, ZIP or Document'}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Drag and drop or click to browse files (Max 25MB)
                  </p>
                  <input
                    type="file"
                    required
                    onChange={(e) => e.target.files && setSubmissionFile(e.target.files[0])}
                    className="mt-3 text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedAssignment(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? 'Uploading & Verifying...' : 'Confirm Submission'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* STUDENT DIGITAL ID CARD MODAL */}
      {showIdCard && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            setShowIdCard(false);
            setIdCardDownloaded(false);
          }}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ID Card Header */}
            <div className="bg-gradient-to-r from-blue-900 to-slate-900 p-5 text-white text-center relative">
              <button
                onClick={() => {
                  setShowIdCard(false);
                  setIdCardDownloaded(false);
                }}
                className="absolute top-4 right-4 text-slate-400 hover:text-white text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
              <div className="w-10 h-10 rounded-xl bg-blue-700 mx-auto flex items-center justify-center mb-2 shadow-md">
                <GraduationCap className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="text-sm font-black font-serif tracking-tight">
                RLS COLLEGE OF BCA
              </h3>
              <p className="text-[10px] text-blue-200 uppercase tracking-widest font-mono">
                Official Student Identity Card
              </p>
            </div>

            {/* ID Card Body */}
            <div className="p-6 text-center space-y-4">
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-24 h-24 rounded-2xl object-cover mx-auto ring-4 ring-blue-600/20 shadow-md"
              />

              <div>
                <h4 className="text-lg font-black text-slate-900">{student.name}</h4>
                <p className="text-xs font-semibold text-blue-800">{student.department}</p>
                <p className="text-xs font-mono text-slate-500 mt-0.5">Roll: {student.rollNumber}</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200 text-xs text-left grid grid-cols-2 gap-2 text-slate-600">
                <div>
                  <span className="text-[10px] text-slate-400 block">Registration No.</span>
                  <span className="font-mono font-bold text-slate-800">{student.registrationNumber}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Current Year</span>
                  <span className="font-bold text-slate-800">{student.year}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Blood Group</span>
                  <span className="font-bold text-slate-800">O+ Positive</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Validity</span>
                  <span className="font-bold text-emerald-700">June 2027</span>
                </div>
              </div>

              {/* Barcode Mockup */}
              <div className="pt-2">
                <div className="h-10 bg-slate-900 rounded-md flex items-center justify-around px-4">
                  <div className="w-1 h-7 bg-white"></div>
                  <div className="w-2 h-7 bg-white"></div>
                  <div className="w-0.5 h-7 bg-white"></div>
                  <div className="w-1.5 h-7 bg-white"></div>
                  <div className="w-1 h-7 bg-white"></div>
                  <div className="w-3 h-7 bg-white"></div>
                  <div className="w-0.5 h-7 bg-white"></div>
                  <div className="w-2 h-7 bg-white"></div>
                  <div className="w-1.5 h-7 bg-white"></div>
                  <div className="w-1 h-7 bg-white"></div>
                </div>
                <span className="text-[10px] font-mono text-slate-400 block mt-1">
                  BARCODE: {student.registrationNumber}
                </span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 text-center">
              {idCardDownloaded ? (
                <div className="w-full py-2.5 bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Digital ID Card PDF Downloaded!</span>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIdCardDownloaded(true);
                    setTimeout(() => {
                      setShowIdCard(false);
                      setIdCardDownloaded(false);
                    }, 2000);
                  }}
                  className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Download className="w-4 h-4" />
                  Download PDF ID Card
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
