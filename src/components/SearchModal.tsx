import React, { useState, useEffect } from 'react';
import {
  Search,
  BookOpen,
  Calendar,
  Users,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Bell,
} from 'lucide-react';
import { COURSES, FACULTY_MEMBERS, EVENTS, COLLEGE_NOTICES } from '../data/mockData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
  onSelectEvent: (event: any) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSelectEvent,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // toggle handled by parent or opened
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedCourses = COURSES.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.code.toLowerCase().includes(query.toLowerCase()) ||
      c.departmentName.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const matchedFaculty = FACULTY_MEMBERS.filter(
    (f) =>
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.departmentName.toLowerCase().includes(query.toLowerCase()) ||
      f.specialization.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const matchedEvents = EVENTS.filter(
    (e) =>
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const matchedNotices = COLLEGE_NOTICES.filter(
    (n) =>
      n.title.toLowerCase().includes(query.toLowerCase()) ||
      n.description.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 2);

  const totalMatches =
    matchedCourses.length + matchedFaculty.length + matchedEvents.length + matchedNotices.length;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Box */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-blue-600 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to search courses, timetable, faculty, events, circulars..."
            className="w-full text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          <kbd
            onClick={onClose}
            className="px-2 py-1 text-xs font-semibold text-slate-400 bg-slate-100 rounded-md border border-slate-200 cursor-pointer hover:bg-slate-200"
          >
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4 text-xs">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-slate-400 space-y-2">
              <p>Quick suggestions across campus:</p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  onClick={() => {
                    onNavigate('attendance');
                    onClose();
                  }}
                  className="px-2.5 py-1 bg-blue-50 text-blue-800 rounded-lg font-bold hover:bg-blue-100 border border-blue-200"
                >
                  Attendance Calculator
                </button>
                <button
                  onClick={() => setQuery('B.Tech')}
                  className="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-700 hover:bg-blue-50"
                >
                  B.Tech Courses
                </button>
                <button
                  onClick={() => setQuery('Algorithms')}
                  className="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-700 hover:bg-blue-50"
                >
                  Algorithms
                </button>
                <button
                  onClick={() => setQuery('Hackathon')}
                  className="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-700 hover:bg-purple-50"
                >
                  Hackathon
                </button>
                <button
                  onClick={() => setQuery('Examination')}
                  className="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-700 hover:bg-amber-50"
                >
                  Exam Notices
                </button>
              </div>
            </div>
          ) : totalMatches === 0 ? (
            <div className="py-8 text-center text-slate-500">
              No results found for "<span className="text-slate-800 font-bold">{query}</span>"
            </div>
          ) : (
            <>
              {/* Courses */}
              {matchedCourses.length > 0 && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                    Courses ({matchedCourses.length})
                  </span>
                  <div className="space-y-1.5">
                    {matchedCourses.map((c) => (
                      <div
                        key={c.id}
                        onClick={() => {
                          onNavigate('courses');
                          onClose();
                        }}
                        className="p-2.5 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-between cursor-pointer group"
                      >
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-blue-600" />
                          <span className="font-semibold text-slate-900 group-hover:text-blue-700">
                            {c.title}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono">{c.code}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Faculty */}
              {matchedFaculty.length > 0 && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                    Faculty & Mentors ({matchedFaculty.length})
                  </span>
                  <div className="space-y-1.5">
                    {matchedFaculty.map((f) => (
                      <div
                        key={f.id}
                        onClick={() => {
                          onNavigate('faculty');
                          onClose();
                        }}
                        className="p-2.5 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-between cursor-pointer group"
                      >
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-amber-600" />
                          <span className="font-semibold text-slate-900 group-hover:text-blue-700">
                            {f.name}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-500">{f.departmentName}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Events */}
              {matchedEvents.length > 0 && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                    Events ({matchedEvents.length})
                  </span>
                  <div className="space-y-1.5">
                    {matchedEvents.map((e) => (
                      <div
                        key={e.id}
                        onClick={() => {
                          onSelectEvent(e);
                          onClose();
                        }}
                        className="p-2.5 rounded-xl hover:bg-purple-50 transition-colors flex items-center justify-between cursor-pointer group"
                      >
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-purple-600" />
                          <span className="font-semibold text-slate-900 group-hover:text-purple-700">
                            {e.title}
                          </span>
                        </div>
                        <span className="text-[11px] text-purple-700 font-bold">{e.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notices */}
              {matchedNotices.length > 0 && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                    Circulars & Notices
                  </span>
                  <div className="space-y-1.5">
                    {matchedNotices.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          onNavigate('home');
                          onClose();
                        }}
                        className="p-2.5 rounded-xl hover:bg-amber-50 transition-colors flex items-center justify-between cursor-pointer group"
                      >
                        <div className="flex items-center gap-2">
                          <Bell className="w-4 h-4 text-amber-600" />
                          <span className="font-semibold text-slate-900 group-hover:text-amber-800">
                            {n.title}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400">{n.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 text-center text-[11px] text-slate-500">
          Press <strong>ESC</strong> to close or click any result to jump directly
        </div>
      </div>
    </div>
  );
};
