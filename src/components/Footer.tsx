import React, { useState } from 'react';
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Award,
  ExternalLink,
  Heart,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { CONTACT_INFO, DEPARTMENTS } from '../data/mockData';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setNewsletterEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      {/* Top Banner with Stats / Accreditations */}
      <div className="border-b border-slate-800/80 bg-slate-900/50 py-8 px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">A++</div>
            <div className="text-xs font-semibold text-slate-200 mt-1">NAAC Grade</div>
            <div className="text-[11px] text-slate-400">CGPA 3.82 / 4.00</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-black text-blue-400 font-mono">Tier-1</div>
            <div className="text-xs font-semibold text-slate-200 mt-1">NBA Accredited</div>
            <div className="text-[11px] text-slate-400">All UG Engineering Branches</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">Top 50</div>
            <div className="text-xs font-semibold text-slate-200 mt-1">NIRF Engineering</div>
            <div className="text-[11px] text-slate-400">National Rankings 2025</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-black text-indigo-400 font-mono">44+ Yrs</div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Legacy of Excellence</div>
            <div className="text-[11px] text-slate-400">Estd. 1982 Bangalore</div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & About */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-700 flex items-center justify-center text-white shadow-md">
                <GraduationCap className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white font-serif tracking-tight">
                  RLS College of BCA
                </h3>
                <p className="text-xs text-slate-400 font-medium">Autonomous Computer & IT Institution</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Committed to holistic engineering education, groundbreaking research, industry
              collaborations, and cultivating ethical technocrats ready for global leadership.
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Admissions: {CONTACT_INFO.admissionsPhone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>General: {CONTACT_INFO.generalEmail}</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Portals & Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  Student Dashboard
                  <span className="text-[10px] bg-blue-900 text-blue-300 px-1.5 rounded">Login</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('attendance')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  Attendance Calculator
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800/60 px-1.5 rounded font-bold">New</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('courses')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Academic Courses & Syllabus
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('timetable')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Weekly Class Timetable
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('faculty')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Faculty Directory & Cabins
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('events')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Campus Events & Fests
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Contact & Campus Tour
                </button>
              </li>
            </ul>
          </div>

          {/* Engineering Departments */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Departments
            </h4>
            <ul className="space-y-2 text-xs">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <button
                    onClick={() => onNavigate('courses')}
                    className="text-slate-400 hover:text-blue-300 transition-colors text-left"
                  >
                    • {dept.name} ({dept.shortName})
                  </button>
                </li>
              ))}
              <li className="pt-2 text-[11px] text-slate-500">
                AICTE & State Technological University Approved
              </li>
            </ul>
          </div>

          {/* Newsletter / Bulletin */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Campus Bulletin
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Subscribe to official exam dates, circulars, placement notifications, and event announcements.
            </p>
            {subscribed ? (
              <div className="p-3 bg-emerald-950/80 border border-emerald-700/60 rounded-xl text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Subscribed! You will receive weekly digests.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter student / work email"
                    required
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  Subscribe to Circulars
                </button>
              </form>
            )}

            <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] text-slate-500 space-y-1">
              <div>Anti-Ragging Helpline: 1800-180-5522</div>
              <div>Women Grievance Cell: +91 80 2845 9999</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-900 bg-slate-950 py-4 px-4 sm:px-6 lg:px-8 2xl:px-12 text-xs text-slate-400">
        <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} RLS College of BCA. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="hover:text-slate-300 cursor-pointer">NIRF Data</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Mandatory Disclosure</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">IQAC</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
