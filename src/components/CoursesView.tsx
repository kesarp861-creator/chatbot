import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  Filter,
  GraduationCap,
  Clock,
  Users,
  Award,
  Download,
  ChevronRight,
  Sparkles,
  Layers,
  FileText,
  Briefcase,
  CheckCircle2,
  Cpu,
  Brain,
  Radio,
  Cog,
  Building2,
  Zap,
} from 'lucide-react';
import { COURSES, DEPARTMENTS } from '../data/mockData';
import { Course, DepartmentId, SubjectItem } from '../types';

export const CoursesView: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<DepartmentId>('all');
  const [selectedDegree, setSelectedDegree] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCourseModal, setActiveCourseModal] = useState<Course | null>(null);
  const [selectedSubjectDetail, setSelectedSubjectDetail] = useState<SubjectItem | null>(null);

  const getDeptIcon = (id: DepartmentId) => {
    switch (id) {
      case 'bca':
        return Cpu;
      case 'cse':
        return Cpu;
      case 'aids':
        return Brain;
      case 'ece':
        return Radio;
      case 'me':
        return Cog;
      case 'ce':
        return Building2;
      case 'eee':
        return Zap;
      default:
        return BookOpen;
    }
  };

  const filteredCourses = COURSES.filter((course) => {
    const matchesDept = selectedDept === 'all' || course.departmentId === selectedDept;
    const matchesDegree =
      selectedDegree === 'all' || course.degree.toLowerCase() === selectedDegree.toLowerCase();
    const matchesSearch =
      searchQuery === '' ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.departmentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.subjects.some((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesDept && matchesDegree && matchesSearch;
  });

  return (
    <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-10 space-y-10">
      {/* 1. HEADER BANNER */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
          Academic Programs & Curricula
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
          Engineering Courses & Departments
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Comprehensive AICTE-approved and NBA-accredited degree programs crafted with outcome-based
          education (OBE), interdisciplinary electives, and extensive laboratory training.
        </p>
      </div>

      {/* 2. FILTER & SEARCH TOOLBAR */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search bar */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by course name, subject, or course code..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>

          {/* Degree Filter */}
          <div className="md:col-span-6 flex items-center justify-start md:justify-end gap-2 overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs font-bold text-slate-500 shrink-0">Degree Level:</span>
            {['all', 'bca', 'b.tech', 'm.tech'].map((deg) => (
              <button
                key={deg}
                onClick={() => setSelectedDegree(deg)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors shrink-0 cursor-pointer ${
                  selectedDegree === deg
                    ? 'bg-blue-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {deg === 'all' ? 'All Degrees' : deg.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Department Tabs */}
        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedDept('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer transition-all ${
              selectedDept === 'all'
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Departments ({COURSES.length})
          </button>
          {DEPARTMENTS.map((dept) => {
            const Icon = getDeptIcon(dept.id);
            const isSelected = selectedDept === dept.id;
            return (
              <button
                key={dept.id}
                onClick={() => setSelectedDept(dept.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white font-bold shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{dept.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. COURSES CARDS GRID */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No matching courses found</h3>
          <p className="text-xs text-slate-500">Try changing your search query or department filter.</p>
          <button
            onClick={() => {
              setSelectedDept('all');
              setSelectedDegree('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-blue-700 text-white text-xs font-bold rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCourses.map((course) => {
            const DeptIcon = getDeptIcon(course.departmentId);
            return (
              <div
                key={course.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-blue-400 hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Top Metadata */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-900 border border-blue-200">
                        {course.code}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200">
                        {course.degree} • {course.durationYears} Years
                      </span>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <DeptIcon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Department */}
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {course.title}
                    </h2>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">
                      Department of {course.departmentName}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {course.description}
                  </p>

                  {/* Key Stats Bar */}
                  <div className="grid grid-cols-3 gap-2 py-3 px-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Intake Seats</span>
                      <span className="font-bold text-slate-800">{course.intakeSeats} / Year</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Accreditation</span>
                      <span className="font-bold text-emerald-700">Tier-1 NBA</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Annual Tuition</span>
                      <span className="font-bold text-blue-800">{course.feePerYear.split('/')[0]}</span>
                    </div>
                  </div>

                  {/* Featured Subjects Sample */}
                  <div>
                    <div className="text-xs font-bold text-slate-900 mb-2 flex items-center justify-between">
                      <span>Core Subjects & Labs ({course.subjects.length}):</span>
                      <span className="text-[11px] text-slate-400 font-normal">Semester 6 Snapshot</span>
                    </div>

                    <div className="space-y-2">
                      {course.subjects.slice(0, 3).map((sub) => (
                        <div
                          key={sub.code}
                          onClick={() => {
                            setActiveCourseModal(course);
                            setSelectedSubjectDetail(sub);
                          }}
                          className="p-2.5 rounded-xl bg-slate-50/80 hover:bg-blue-50/60 border border-slate-100 hover:border-blue-200 transition-colors flex items-center justify-between text-xs cursor-pointer group/sub"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-blue-700 bg-white px-1.5 py-0.5 rounded border border-slate-200 text-[10px]">
                              {sub.code}
                            </span>
                            <span className="font-semibold text-slate-800 group-hover/sub:text-blue-900">
                              {sub.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0 font-mono text-[11px] text-slate-500">
                            <span>{sub.credits} Credits</span>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover/sub:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Career Opportunities */}
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                      Career Pathways:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {course.careerProspects.map((path, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                        >
                          {path}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Bottom CTA */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => {
                      setActiveCourseModal(course);
                      setSelectedSubjectDetail(course.subjects[0] || null);
                    }}
                    className="w-full py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                  >
                    <BookOpen className="w-4 h-4 text-amber-300" />
                    <span>View Syllabus & Course Details</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. COURSE & SYLLABUS DETAIL MODAL */}
      {activeCourseModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="sticky top-0 bg-slate-900 text-white p-6 z-10 flex items-center justify-between border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold bg-blue-800 text-blue-200 px-2.5 py-0.5 rounded">
                    {activeCourseModal.code}
                  </span>
                  <span className="text-xs font-semibold text-amber-300">
                    {activeCourseModal.degree} • {activeCourseModal.durationYears} Years
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-serif text-white mt-1">
                  {activeCourseModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveCourseModal(null)}
                className="text-slate-400 hover:text-white text-lg font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="bg-blue-50/70 rounded-2xl p-4 border border-blue-100 text-xs text-slate-700 leading-relaxed">
                <span className="font-bold text-blue-950 block mb-1">Program Overview:</span>
                {activeCourseModal.description}
              </div>

              {/* Subject Browser Inside Modal */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-3">
                  Subjects, Syllabus Units & Faculty ({activeCourseModal.subjects.length})
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Subject List Selector */}
                  <div className="md:col-span-5 space-y-2">
                    {activeCourseModal.subjects.map((subj) => (
                      <button
                        key={subj.code}
                        onClick={() => setSelectedSubjectDetail(subj)}
                        className={`w-full text-left p-3 rounded-xl border text-xs transition-all cursor-pointer ${
                          selectedSubjectDetail?.code === subj.code
                            ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                            : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold">{subj.code}</span>
                          <span className="text-[10px] opacity-80">{subj.type}</span>
                        </div>
                        <p className="font-semibold mt-1 line-clamp-1">{subj.name}</p>
                        <p className="text-[11px] opacity-75 mt-0.5">Faculty: {subj.facultyName}</p>
                      </button>
                    ))}
                  </div>

                  {/* Selected Subject Syllabus Breakdown */}
                  <div className="md:col-span-7 bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
                    {selectedSubjectDetail ? (
                      <>
                        <div className="border-b border-slate-200 pb-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono font-bold text-blue-700">
                              {selectedSubjectDetail.code}
                            </span>
                            <span className="font-semibold text-slate-600">
                              {selectedSubjectDetail.credits} Credits • {selectedSubjectDetail.hoursPerWeek} hrs/week
                            </span>
                          </div>
                          <h5 className="text-base font-bold text-slate-900 mt-1">
                            {selectedSubjectDetail.name}
                          </h5>
                          <p className="text-xs text-slate-600 mt-1">
                            {selectedSubjectDetail.description}
                          </p>
                        </div>

                        <div>
                          <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block mb-2">
                            Syllabus Modules:
                          </span>
                          <div className="space-y-2">
                            {selectedSubjectDetail.syllabus.map((mod, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-2.5 text-xs text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200/80"
                              >
                                <span className="font-bold text-blue-700 font-mono text-[11px] shrink-0 mt-0.5">
                                  Unit {i + 1}:
                                </span>
                                <span>{mod}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 text-xs text-slate-500 flex items-center justify-between">
                          <span>Instructor: <strong className="text-slate-800">{selectedSubjectDetail.facultyName}</strong></span>
                          <span>Type: <strong className="text-slate-800">{selectedSubjectDetail.type}</strong></span>
                        </div>
                      </>
                    ) : (
                      <p className="text-xs text-slate-500">Select a subject to view syllabus</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-slate-500">
                Annual Tuition Fee: <strong className="text-slate-900">{activeCourseModal.feePerYear}</strong>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    alert(`Downloading Official Syllabus PDF for ${activeCourseModal.title}`);
                  }}
                  className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Curriculum PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
