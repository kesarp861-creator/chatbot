import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  BookOpen,
  Download,
  Printer,
  Filter,
  Layers,
  Sparkles,
  ChevronRight,
  Sun,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { TIMETABLE_SLOTS, DEPARTMENTS } from '../data/mockData';
import { DepartmentId, TimetableSlot } from '../types';

export const TimetableView: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<DepartmentId>('bca');
  const [selectedSemester, setSelectedSemester] = useState<number>(6);
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');
  const [typeFilter, setTypeFilter] = useState<'all' | 'Lecture' | 'Lab' | 'Tutorial'>('all');
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const filteredSlots = TIMETABLE_SLOTS.filter((slot) => {
    const matchesDept = slot.departmentId === selectedDept;
    const matchesSem = slot.semester === selectedSemester;
    const matchesDay = viewMode === 'week' || slot.day === selectedDay;
    const matchesType = typeFilter === 'all' || slot.type === typeFilter;
    return matchesDept && matchesSem && matchesDay && matchesType;
  });

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const deptObj = DEPARTMENTS.find((d) => d.id === selectedDept);
    const deptName = deptObj ? deptObj.shortName : selectedDept.toUpperCase();
    setDownloadToast(`Timetable PDF for ${deptName} - Semester ${selectedSemester} downloaded successfully!`);
    setTimeout(() => {
      setDownloadToast(null);
    }, 3500);
  };

  return (
    <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-10 space-y-8">
      {/* Download Success Banner Toast */}
      {downloadToast && (
        <div className="p-4 rounded-2xl bg-emerald-900 text-white flex items-center justify-between shadow-xl animate-fade-in border border-emerald-700">
          <div className="flex items-center gap-3 text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{downloadToast}</span>
          </div>
          <button
            onClick={() => setDownloadToast(null)}
            className="text-xs text-emerald-300 hover:text-white px-2 py-1 bg-emerald-950/60 rounded-lg cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Academic Schedule & Lectures
          </span>
          <h1 className="text-3xl font-black text-slate-900 font-serif mt-2 tracking-tight">
            Weekly Class Timetable
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Even Semester 2025-26 • Period Duration: 60 mins • Working Days: Monday to Saturday
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Timetable PDF</span>
          </button>
        </div>
      </div>

      {/* 2. SELECTOR TOOLBAR */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Department Selector */}
          <div className="md:col-span-6 flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 shrink-0">Department:</span>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value as DepartmentId)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-600 w-full"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.shortName})
                </option>
              ))}
            </select>
          </div>

          {/* Semester Selector */}
          <div className="md:col-span-3 flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 shrink-0">Semester:</span>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(Number(e.target.value))}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-600 w-full"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={sem}>
                  Semester {sem} (Year {Math.ceil(sem / 2)})
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle (Day vs Full Week) */}
          <div className="md:col-span-3 flex items-center justify-end gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('day')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                viewMode === 'day' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Day View
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                viewMode === 'week' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Full Week Grid
            </button>
          </div>
        </div>

        {/* Day selection tabs if in day mode */}
        {viewMode === 'day' && (
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 overflow-x-auto">
            <div className="flex items-center gap-1.5">
              {daysOfWeek.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                    selectedDay === day
                      ? 'bg-blue-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Type filter pills */}
            <div className="hidden sm:flex items-center gap-1 text-xs">
              <span className="text-slate-400 mr-1">Filter:</span>
              {(['all', 'Lecture', 'Lab', 'Tutorial'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                    typeFilter === t
                      ? 'bg-blue-100 text-blue-900 font-bold'
                      : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3. CURRENT ACTIVE LECTURE BANNER */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-700/80 flex items-center justify-center shrink-0">
            <Sun className="w-5 h-5 text-amber-400 animate-spin" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                LIVE CURRENT SLOT (09:00 AM - 10:00 AM)
              </span>
            </div>
            <p className="text-sm font-bold text-white mt-0.5">
              CS601: Design & Analysis of Algorithms • Seminar Hall B-301
            </p>
          </div>
        </div>

        <div className="text-right text-xs text-slate-300 font-mono">
          <span>Instructor: Dr. Rameshwar Sharma</span>
        </div>
      </div>

      {/* 4. TIMETABLE CONTENT */}
      {filteredSlots.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No scheduled classes found</h3>
          <p className="text-xs text-slate-500">
            Select another day or semester from the toolbar above.
          </p>
        </div>
      ) : viewMode === 'day' ? (
        /* DAY-BY-DAY TIMELINE VIEW */
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 font-bold px-2">
            <span>{selectedDay} Schedule ({filteredSlots.length} Sessions)</span>
            <span>Academic Wing A & B</span>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {filteredSlots.map((slot, index) => {
              const isFirst = index === 0;
              return (
                <div
                  key={slot.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    isFirst
                      ? 'bg-blue-50/70 border-blue-300 ring-1 ring-blue-400/40 shadow-xs'
                      : 'bg-white border-slate-200/90 hover:border-blue-300 hover:shadow-xs'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Left: Time & Subject */}
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-white">
                          {slot.timeSlot}
                        </span>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-900">
                          {slot.subjectCode}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            slot.type === 'Lab'
                              ? 'bg-purple-100 text-purple-800'
                              : slot.type === 'Tutorial'
                              ? 'bg-amber-100 text-amber-800'
                              : slot.type === 'Seminar'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {slot.type}
                        </span>
                        {isFirst && (
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
                            Current Period
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-bold text-slate-900 pt-1">
                        {slot.subjectName}
                      </h3>
                    </div>

                    {/* Right: Room & Instructor */}
                    <div className="flex sm:flex-col items-start sm:items-end justify-between sm:justify-center gap-1 text-xs border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                      <div className="flex items-center gap-1.5 text-slate-800 font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-blue-600" />
                        <span>{slot.room}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>{slot.facultyName}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* FULL WEEKLY MATRIX GRID VIEW */
        <div className="bg-white rounded-3xl p-6 border border-slate-200 overflow-x-auto shadow-xs">
          <table className="w-full text-left text-xs min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold uppercase tracking-wider">
                <th className="p-3 w-28">Day</th>
                <th className="p-3">09:00 - 10:00</th>
                <th className="p-3">10:00 - 11:00</th>
                <th className="p-3">11:15 - 12:15</th>
                <th className="p-3">12:15 - 01:15</th>
                <th className="p-3">02:00 - 04:00 (Afternoon)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {daysOfWeek.map((day) => {
                const daySlots = TIMETABLE_SLOTS.filter(
                  (s) => s.day === day && s.departmentId === selectedDept && s.semester === selectedSemester
                );
                return (
                  <tr key={day} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-3 font-bold text-blue-950 font-serif bg-slate-50/50">
                      {day}
                    </td>
                    {daySlots.length > 0 ? (
                      daySlots.slice(0, 5).map((slot) => (
                        <td key={slot.id} className="p-2.5 align-top">
                          <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-colors">
                            <span className="font-mono font-bold text-[10px] text-blue-800 block">
                              {slot.subjectCode}
                            </span>
                            <span className="font-semibold text-slate-800 text-[11px] block line-clamp-1">
                              {slot.subjectName}
                            </span>
                            <span className="text-[10px] text-slate-500 block mt-0.5">
                              {slot.room}
                            </span>
                          </div>
                        </td>
                      ))
                    ) : (
                      <td colSpan={5} className="p-3 text-slate-400 italic">
                        Self Study / Library & Project Mentorship
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
