import React, { useState } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building,
  Bus,
  Train,
  Car,
  HelpCircle,
  ChevronDown,
  ShieldCheck,
  Award,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CONTACT_INFO } from '../data/mockData';

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    category: 'Admissions & Eligibility',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });

      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          category: 'Admissions & Eligibility',
          subject: '',
          message: '',
        });
        setIsSuccess(false);
      }, 4000);
    }, 1000);
  };

  const faqs = [
    {
      q: 'What is the admission procedure for B.Tech programs for the 2026-27 session?',
      a: 'Admissions are conducted via State CET Entrance Counseling (45% quota) and JEE Main All India Rank (30% quota). Institutional Merit Management quota applications can be submitted online or directly at the Admission Cell (Room 102).',
    },
    {
      q: 'Are hostel facilities available for outstation engineering students?',
      a: 'Yes, RLS College has 4 dedicated AC/Non-AC student hostels with high-speed Wi-Fi, 24/7 security surveillance, gymnasiums, medical clinics, and clean multi-cuisine messes.',
    },
    {
      q: 'How do students obtain official transcripts and degree verification?',
      a: 'Students or alumni can submit an official request via email to coe@rlscollege.edu.in along with roll number and identity credentials. Digital e-transcripts are generated within 3 working days.',
    },
    {
      q: 'Does RLS College provide campus bus transport services?',
      a: 'Yes, a fleet of 42 GPS-monitored air-conditioned buses operates across 38 dedicated routes throughout Bangalore urban and suburban zones.',
    },
  ];

  return (
    <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-10 space-y-12">
      {/* 1. HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
          Connect With Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
          College Contact & Campus Directory
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          We welcome prospective students, parents, researchers, and corporate recruiters. Reach out to our dedicated cells or visit our campus.
        </p>
      </div>

      {/* 2. CONTACT DETAILS & INTERACTIVE FORM GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Comprehensive Contacts & Directory */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Campus Card */}
          <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Main Administrative Campus
              </span>
              <h2 className="text-xl font-bold font-serif text-white mt-1">
                RLS College of BCA
              </h2>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {CONTACT_INFO.affiliation}
              </p>
            </div>

            <div className="space-y-4 text-xs text-slate-300 border-t border-slate-800 pt-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{CONTACT_INFO.workingHours}</span>
              </div>

              <div className="flex items-center gap-3">
                <PhoneCall className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Emergency Campus Helpline: {CONTACT_INFO.emergencyPhone}</span>
              </div>
            </div>
          </div>

          {/* Departmental Helplines Directory */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
              Key Office Directory
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <strong className="text-slate-900 block font-semibold">Admission Cell</strong>
                  <span className="text-slate-500">{CONTACT_INFO.admissionsEmail}</span>
                </div>
                <a
                  href={`tel:${CONTACT_INFO.admissionsPhone.split('/')[0].trim()}`}
                  className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-lg font-bold text-[11px]"
                >
                  Call Desk
                </a>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <strong className="text-slate-900 block font-semibold">Controller of Examinations</strong>
                  <span className="text-slate-500">{CONTACT_INFO.examCellEmail}</span>
                </div>
                <span className="text-slate-500 font-mono text-[11px]">+91 80 2845 2222</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <strong className="text-slate-900 block font-semibold">Training & Placement Cell</strong>
                  <span className="text-slate-500">{CONTACT_INFO.placementEmail}</span>
                </div>
                <span className="text-slate-500 font-mono text-[11px]">+91 80 2845 3333</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <strong className="text-slate-900 block font-semibold">Dean Academic Office</strong>
                  <span className="text-slate-500">{CONTACT_INFO.deanOfficeEmail}</span>
                </div>
                <span className="text-slate-500 font-mono text-[11px]">+91 80 2845 4444</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Inquiry & Feedback Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                Online Inquiry & Grievance Portal
              </span>
              <h2 className="text-xl font-bold font-serif text-slate-900 mt-1">
                Send Us a Message
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Fill out the form below. Our administrative team will respond within 24 business hours.
              </p>
            </div>

            {isSuccess ? (
              <div className="p-8 bg-emerald-50 rounded-2xl text-center space-y-3 border border-emerald-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-emerald-900">Message Received!</h4>
                <p className="text-xs text-emerald-700 max-w-md mx-auto">
                  Thank you for reaching out to RLS College of BCA. Ticket #RLS-INQ-
                  {Math.floor(1000 + Math.random() * 9000)} has been created and assigned to the relevant department.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Inquiry Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                    >
                      <option>Admissions & Eligibility</option>
                      <option>Fee Structure & Scholarships</option>
                      <option>Examinations & Transcripts</option>
                      <option>Campus Placements & Hiring</option>
                      <option>Hostel & Transport Inquiries</option>
                      <option>General Feedback / Suggestion</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Subject Line *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Brief summary of your query..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Detailed Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please describe your inquiry in detail..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Transmitting Message...' : 'Submit Inquiry to Desk'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* 3. CAMPUS LOCATION & TRANSIT DETAILS */}
      <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6">
        <div>
          <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
            Visitor Transit & Directions
          </span>
          <h3 className="text-xl font-bold font-serif text-slate-900 mt-1">
            How to Reach RLS Knowledge Campus
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Train className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">By Metro</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {CONTACT_INFO.metroNearest}
            </p>
          </div>

          <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
              <Bus className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">By College Bus</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {CONTACT_INFO.busRoutes}
            </p>
          </div>

          <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
              <Car className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">By Road & Airport</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              28 km from Kempegowda International Airport (BLR) via Bellary Road Highway. Visitor parking available at Gate 1.
            </p>
          </div>
        </div>
      </div>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Common Questions
          </span>
          <h3 className="text-xl font-bold font-serif text-slate-900">
            Frequently Asked Inquiries
          </h3>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="p-4 pt-0 text-xs text-slate-600 bg-slate-50/50 border-t border-slate-100 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
