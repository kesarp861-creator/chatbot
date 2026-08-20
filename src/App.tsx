import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { StudentDashboard } from './components/StudentDashboard';
import { CoursesView } from './components/CoursesView';
import { TimetableView } from './components/TimetableView';
import { FacultyView } from './components/FacultyView';
import { AttendanceView } from './components/AttendanceView';
import { EventsView } from './components/EventsView';
import { ContactView } from './components/ContactView';
import { SearchModal } from './components/SearchModal';
import { NoticeModal } from './components/NoticeModal';
import { CollegeChatbot } from './components/CollegeChatbot';
import { SAMPLE_STUDENTS } from './data/mockData';
import { CollegeEvent, StudentProfile } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [activeStudent, setActiveStudent] = useState<StudentProfile>(SAMPLE_STUDENTS[0]);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isNoticesOpen, setIsNoticesOpen] = useState<boolean>(false);
  const [selectedEventForModal, setSelectedEventForModal] = useState<CollegeEvent | null>(null);

  // Global keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectEvent = (event: CollegeEvent) => {
    setSelectedEventForModal(event);
    setActiveTab('events');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col selection:bg-blue-700 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleNavigate}
        activeStudent={activeStudent}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenNotifications={() => setIsNoticesOpen(true)}
      />

      {/* Main Dynamic Content Area */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'home' && (
              <HomeView
                onNavigate={handleNavigate}
                activeStudent={activeStudent}
                onOpenNotifications={() => setIsNoticesOpen(true)}
                onSelectEvent={handleSelectEvent}
              />
            )}

            {activeTab === 'dashboard' && (
              <StudentDashboard
                student={activeStudent}
                onSelectStudent={setActiveStudent}
                onNavigate={handleNavigate}
              />
            )}

            {activeTab === 'courses' && <CoursesView />}

            {activeTab === 'timetable' && <TimetableView />}

            {activeTab === 'attendance' && (
              <AttendanceView activeStudent={activeStudent} onNavigate={handleNavigate} />
            )}

            {activeTab === 'faculty' && <FacultyView />}

            {activeTab === 'events' && (
              <EventsView
                activeStudent={activeStudent}
                selectedEventForModal={selectedEventForModal}
                onClearSelectedEvent={() => setSelectedEventForModal(null)}
              />
            )}

            {activeTab === 'contact' && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Search Dialog */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
        onSelectEvent={handleSelectEvent}
      />

      {/* Official Circulars / Notices Modal */}
      <NoticeModal isOpen={isNoticesOpen} onClose={() => setIsNoticesOpen(false)} />

      {/* Floating AI College Assistant Chatbot */}
      <CollegeChatbot activeStudent={activeStudent} onNavigate={handleNavigate} />

      {/* Comprehensive College Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
