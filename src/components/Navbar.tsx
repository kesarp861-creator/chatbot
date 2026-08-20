import React, { useState } from 'react';
import {
  GraduationCap,
  Home,
  BookOpen,
  Calendar,
  Users,
  Sparkles,
  PhoneCall,
  LayoutDashboard,
  Search,
  Bell,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Award,
  Sparkle,
  Calculator,
} from 'lucide-react';
import { StudentProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeStudent: StudentProfile;
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  unreadCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  activeStudent,
  onOpenSearch,
  onOpenNotifications,
  unreadCount = 3,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard, badge: 'Portal' },
    { id: 'attendance', label: 'Attendance', icon: Calculator, badge: 'Calc' },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'timetable', label: 'Timetable', icon: Calendar },
    { id: 'faculty', label: 'Faculty', icon: Users },
    { id: 'events', label: 'Events', icon: Sparkles, highlight: true },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Utility Bar */}
      <div className="bg-blue-950 text-blue-100 text-xs py-1.5 px-4 sm:px-6 lg:px-8 2xl:px-12 border-b border-blue-900/60">
        <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4 overflow-hidden">
            <span className="inline-flex items-center font-semibold text-amber-400">
              <Award className="w-3.5 h-3.5 mr-1" />
              NAAC A++ Accredited
            </span>
            <span className="hidden sm:inline text-blue-400/60">|</span>
            <span className="hidden sm:inline text-blue-200">
              Autonomous Institution • Estd. 1982
            </span>
            <span className="hidden md:inline text-blue-400/60">|</span>
            <span className="hidden md:inline text-sky-300 font-medium">
              Admissions Open 2026-27
            </span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <span className="hidden sm:inline text-blue-200">
              Helpline:{' '}
              <a href="tel:+918028451111" className="hover:text-white transition-colors font-medium">
                +91 80 2845 1111
              </a>
            </span>
            <span className="text-blue-400/60">|</span>
            <button
              id="header-notice-btn"
              onClick={onOpenNotifications}
              className="text-blue-200 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 font-medium"
            >
              <Bell className="w-3.5 h-3.5 text-amber-400" />
              Notices
              {unreadCount > 0 && (
                <span className="bg-blue-600 text-white font-bold px-1.5 py-0.2 rounded-full text-[10px]">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo & College Brand */}
          <div
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 flex items-center justify-center text-white shadow-md shadow-blue-950/20 group-hover:scale-105 transition-transform duration-200 ring-2 ring-blue-700/20">
              <GraduationCap className="w-7 h-7 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 font-serif">
                  RLS
                </span>
                <span className="text-base sm:text-lg font-bold text-blue-900 tracking-tight">
                  College of BCA
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 tracking-wide uppercase">
                Empowering Innovators • Shaping Tomorrow
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'text-blue-950 bg-blue-50/80 font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/70'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-blue-700' : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                  />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-blue-700 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Global Search Button */}
            <button
              id="global-search-trigger"
              onClick={onOpenSearch}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5 text-xs font-medium cursor-pointer border border-slate-200/80"
              title="Search portal (Ctrl+K)"
            >
              <Search className="w-4 h-4 text-slate-500" />
              <span className="hidden xl:inline text-slate-500">Search...</span>
              <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 bg-slate-100 rounded border border-slate-200">
                ⌘K
              </kbd>
            </button>

            {/* Notifications Button */}
            <button
              id="notifications-bell-btn"
              onClick={onOpenNotifications}
              className="relative p-2 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Academic Notices & Alerts"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-amber-500 rounded-full ring-2 ring-white animate-pulse" />
              )}
            </button>

            {/* Quick Student Badge */}
            <div
              id="student-quick-badge"
              onClick={() => handleNavClick('dashboard')}
              className="hidden sm:flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all cursor-pointer group"
            >
              <img
                src={activeStudent.avatarUrl}
                alt={activeStudent.name}
                className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-300 group-hover:ring-blue-500"
              />
              <div className="text-left leading-tight">
                <p className="text-xs font-semibold text-slate-800 group-hover:text-blue-900 transition-colors">
                  {activeStudent.name.split(' ')[0]}
                </p>
                <p className="text-[10px] text-slate-500 font-mono">
                  {activeStudent.rollNumber}
                </p>
              </div>
            </div>

            {/* Mobile Menu Hamburger */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="p-3 bg-blue-50/70 rounded-xl border border-blue-100 flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <img
                src={activeStudent.avatarUrl}
                alt={activeStudent.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-600"
              />
              <div>
                <p className="text-sm font-bold text-slate-900">{activeStudent.name}</p>
                <p className="text-xs text-slate-500">{activeStudent.department}</p>
              </div>
            </div>
            <button
              onClick={() => handleNavClick('dashboard')}
              className="px-2.5 py-1 bg-blue-700 text-white rounded-lg text-xs font-medium"
            >
              Dashboard
            </button>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-900 text-white font-semibold shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-blue-800 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Helpline: +91 80 2845 1111</span>
            <span className="text-blue-700 font-medium">info@rlscollege.edu.in</span>
          </div>
        </div>
      )}
    </header>
  );
};
