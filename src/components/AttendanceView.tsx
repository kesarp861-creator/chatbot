import React, { useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  TrendingUp,
  RotateCcw,
  Sparkles,
  BookOpen,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Calendar,
  GraduationCap,
  Plus,
  Minus,
  Check,
  X as XIcon,
} from 'lucide-react';
import { StudentProfile, AttendanceSubject } from '../types';

interface AttendanceViewProps {
  activeStudent: StudentProfile;
  onNavigate: (tab: string) => void;
}

export const AttendanceView: React.FC<AttendanceViewProps> = ({
  activeStudent,
  onNavigate,
}) => {
  // Calculator State
  const [totalClasses, setTotalClasses] = useState<number>(45);
  const [attendedClasses, setAttendedClasses] = useState<number>(38);
  const [targetPercentage, setTargetPercentage] = useState<number>(75);
  const [selectedSubjectName, setSelectedSubjectName] = useState<string>('Custom Calculation');

  // Interactive Multi-Subject Simulator State
  const [simulatedRecords, setSimulatedRecords] = useState<AttendanceSubject[]>(
    activeStudent.attendanceRecords || []
  );
  const [showAddSubjectModal, setShowAddSubjectModal] = useState<boolean>(false);
  const [newSubCode, setNewSubCode] = useState<string>('');
  const [newSubName, setNewSubName] = useState<string>('');
  const [newSubTotal, setNewSubTotal] = useState<number>(40);
  const [newSubAttended, setNewSubAttended] = useState<number>(32);

  // Safe input bounds calculations
  const safeTotal = Math.max(1, totalClasses || 0);
  const safeAttended = Math.min(safeTotal, Math.max(0, attendedClasses || 0));
  const missedClasses = Math.max(0, safeTotal - safeAttended);
  const calculatedPercentage = totalClasses > 0 ? (safeAttended / safeTotal) * 100 : 0;

  // Determine Status Tier
  const getAttendanceStatus = (pct: number) => {
    if (pct >= 85) {
      return {
        label: 'Excellent Standing',
        sublabel: 'Eligible for Full Internal Assessment & Honors',
        badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        barColor: 'bg-emerald-500',
        strokeColor: '#10b981',
        icon: CheckCircle2,
      };
    }
    if (pct >= 75) {
      return {
        label: 'Exam Eligible (≥ 75%)',
        sublabel: 'Meets Autonomous University Minimum Criteria',
        badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
        barColor: 'bg-blue-600',
        strokeColor: '#2563eb',
        icon: ShieldCheck,
      };
    }
    if (pct >= 65) {
      return {
        label: 'Condonation Zone (65% - 74.9%)',
        sublabel: 'Requires Medical Certificate & Dean Approval',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
        barColor: 'bg-amber-500',
        strokeColor: '#f59e0b',
        icon: AlertTriangle,
      };
    }
    return {
      label: 'Critical Shortage (< 65%)',
      sublabel: 'Risk of Semester Detention / Exam Bar',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
      barColor: 'bg-rose-500',
      strokeColor: '#ef4444',
      icon: AlertCircle,
    };
  };

  const currentStatus = getAttendanceStatus(calculatedPercentage);

  // Calculations for Target Advice (Safe Bunks vs. Classes to Attend)
  const targetFraction = targetPercentage / 100;
  
  // Can bunk calculation
  // (safeAttended) / (safeTotal + x) >= targetFraction => safeAttended / targetFraction >= safeTotal + x => x <= (safeAttended / targetFraction) - safeTotal
  const maxCanBunk =
    calculatedPercentage >= targetPercentage
      ? Math.floor(safeAttended / targetFraction - safeTotal)
      : 0;

  // Must attend calculation
  // (safeAttended + y) / (safeTotal + y) >= targetFraction => safeAttended + y >= targetFraction*safeTotal + targetFraction*y => y*(1 - targetFraction) >= targetFraction*safeTotal - safeAttended => y >= (targetFraction*safeTotal - safeAttended)/(1 - targetFraction)
  const mustAttendCount =
    calculatedPercentage < targetPercentage
      ? Math.ceil((targetFraction * safeTotal - safeAttended) / (1 - targetFraction))
      : 0;

  // Handlers for steppers
  const handleTotalChange = (val: number) => {
    const nextTotal = Math.max(1, val);
    setTotalClasses(nextTotal);
    if (attendedClasses > nextTotal) {
      setAttendedClasses(nextTotal);
    }
  };

  const handleAttendedChange = (val: number) => {
    const nextAttended = Math.max(0, Math.min(safeTotal, val));
    setAttendedClasses(nextAttended);
  };

  // Quick preset loading from student's actual subjects
  const handleSelectSubjectPreset = (sub: AttendanceSubject) => {
    setTotalClasses(sub.totalClasses);
    setAttendedClasses(sub.attendedClasses);
    setSelectedSubjectName(`${sub.subjectCode}: ${sub.subjectName}`);
  };

  const handleResetCalculator = () => {
    setTotalClasses(45);
    setAttendedClasses(38);
    setTargetPercentage(75);
    setSelectedSubjectName('Custom Calculation');
  };

  // Multi-subject simulator helpers
  const handleSimulateClass = (subCode: string, isAttended: boolean) => {
    setSimulatedRecords((prev) =>
      prev.map((item) => {
        if (item.subjectCode === subCode) {
          const nextTotal = item.totalClasses + 1;
          const nextAttended = isAttended ? item.attendedClasses + 1 : item.attendedClasses;
          const nextPct = (nextAttended / nextTotal) * 100;
          return {
            ...item,
            totalClasses: nextTotal,
            attendedClasses: nextAttended,
            percentage: parseFloat(nextPct.toFixed(1)),
            status: nextPct >= 85 ? 'Good' : nextPct >= 75 ? 'Warning' : 'Critical',
          };
        }
        return item;
      })
    );
  };

  const handleAddCustomSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubCode.trim() || !newSubName.trim()) return;

    const safeT = Math.max(1, newSubTotal);
    const safeA = Math.max(0, Math.min(safeT, newSubAttended));
    const pct = (safeA / safeT) * 100;

    const newSub: AttendanceSubject = {
      subjectCode: newSubCode.trim().toUpperCase(),
      subjectName: newSubName.trim(),
      totalClasses: safeT,
      attendedClasses: safeA,
      percentage: parseFloat(pct.toFixed(1)),
      faculty: 'Assigned Faculty',
      status: pct >= 85 ? 'Good' : pct >= 75 ? 'Warning' : 'Critical',
    };

    setSimulatedRecords((prev) => [...prev, newSub]);
    setNewSubCode('');
    setNewSubName('');
    setShowAddSubjectModal(false);
  };

  // Aggregate calculation across all simulated subjects
  const aggTotal = simulatedRecords.reduce((acc, curr) => acc + curr.totalClasses, 0);
  const aggAttended = simulatedRecords.reduce((acc, curr) => acc + curr.attendedClasses, 0);
  const aggPct = aggTotal > 0 ? (aggAttended / aggTotal) * 100 : 0;

  // SVG Circular Gauge Calculations
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const clampedPct = Math.min(100, Math.max(0, calculatedPercentage));
  const strokeDashoffset = circumference - (clampedPct / 100) * circumference;

  return (
    <div className="max-w-7xl 2xl:max-w-[1440px] 3xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 py-8 sm:py-10 space-y-10">
      {/* 1. TOP HEADER BANNER */}
      <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 p-6 sm:p-8 text-white shadow-xl border border-slate-800 overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/80 border border-blue-700 text-xs font-bold text-blue-200 uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              <span>Official Academic Tools</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-white tracking-tight">
              Student Attendance Calculator
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Calculate your exact attendance percentage, track classes attended vs. missed,
              and plan future lectures to ensure compliance with the 75% university eligibility requirement.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="px-4 py-3 rounded-2xl bg-slate-900/80 border border-slate-700 text-left">
              <span className="text-[11px] text-slate-400 block font-medium">Logged In Student</span>
              <span className="text-sm font-bold text-white block">{activeStudent.name}</span>
              <span className="text-xs text-amber-400 font-mono">Roll: {activeStudent.rollNumber}</span>
            </div>
            <button
              onClick={() => onNavigate('dashboard')}
              className="px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-amber-300" />
              <span>Full Dashboard</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN ATTENDANCE CALCULATOR GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col: Calculator Inputs & Controls (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-blue-900 text-white flex items-center justify-center shadow-md">
                  <Calculator className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 font-serif">
                    Attendance Percentage Calculator
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {selectedSubjectName}
                  </p>
                </div>
              </div>

              <button
                id="reset-calculator-btn"
                onClick={handleResetCalculator}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Reset values to defaults"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Quick Enrolled Subject Chips */}
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                Quick Fill from Current Enrolled Subjects:
              </label>
              <div className="flex flex-wrap gap-2">
                {activeStudent.attendanceRecords.map((sub) => {
                  const isSelected = selectedSubjectName.includes(sub.subjectCode);
                  return (
                    <button
                      key={sub.subjectCode}
                      onClick={() => handleSelectSubjectPreset(sub)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                          : 'bg-slate-50 hover:bg-blue-50 text-slate-700 border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      <BookOpen className="w-3 h-3 text-blue-400" />
                      <span>{sub.subjectCode}</span>
                      <span className="text-[10px] font-mono opacity-80">
                        ({sub.attendedClasses}/{sub.totalClasses})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Form Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {/* Field 1: Total Classes */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="total-classes-input"
                    className="text-xs font-bold text-slate-800 uppercase tracking-wider"
                  >
                    Total Classes Conducted
                  </label>
                  <span className="text-[11px] text-slate-500 font-medium">Lectures + Labs</span>
                </div>

                <div className="relative flex items-center">
                  <input
                    id="total-classes-input"
                    type="number"
                    min="1"
                    max="500"
                    value={totalClasses === 0 ? '' : totalClasses}
                    onChange={(e) => handleTotalChange(parseInt(e.target.value) || 0)}
                    className="w-full text-2xl font-black font-mono text-slate-900 bg-white border border-slate-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none shadow-xs"
                    placeholder="e.g. 45"
                  />
                  <span className="absolute right-4 text-xs font-bold text-slate-400 pointer-events-none">
                    CLASSES
                  </span>
                </div>

                {/* Stepper buttons for Total */}
                <div className="flex items-center gap-1.5 pt-1">
                  <button
                    onClick={() => handleTotalChange(totalClasses - 1)}
                    className="flex-1 py-1 px-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Minus className="w-3 h-3" /> -1
                  </button>
                  <button
                    onClick={() => handleTotalChange(totalClasses + 1)}
                    className="flex-1 py-1 px-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Plus className="w-3 h-3" /> +1
                  </button>
                  <button
                    onClick={() => handleTotalChange(totalClasses + 5)}
                    className="py-1 px-2.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 hover:bg-blue-100 text-xs font-bold cursor-pointer transition-colors"
                  >
                    +5
                  </button>
                  <button
                    onClick={() => handleTotalChange(totalClasses + 10)}
                    className="py-1 px-2.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 hover:bg-blue-100 text-xs font-bold cursor-pointer transition-colors"
                  >
                    +10
                  </button>
                </div>
              </div>

              {/* Field 2: Classes Attended */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="attended-classes-input"
                    className="text-xs font-bold text-slate-800 uppercase tracking-wider"
                  >
                    Classes Attended
                  </label>
                  <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Present
                  </span>
                </div>

                <div className="relative flex items-center">
                  <input
                    id="attended-classes-input"
                    type="number"
                    min="0"
                    max={totalClasses}
                    value={attendedClasses === 0 ? '' : attendedClasses}
                    onChange={(e) => handleAttendedChange(parseInt(e.target.value) || 0)}
                    className="w-full text-2xl font-black font-mono text-slate-900 bg-white border border-slate-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none shadow-xs"
                    placeholder="e.g. 38"
                  />
                  <span className="absolute right-4 text-xs font-bold text-slate-400 pointer-events-none">
                    ATTENDED
                  </span>
                </div>

                {/* Stepper buttons for Attended */}
                <div className="flex items-center gap-1.5 pt-1">
                  <button
                    onClick={() => handleAttendedChange(attendedClasses - 1)}
                    className="flex-1 py-1 px-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Minus className="w-3 h-3" /> -1
                  </button>
                  <button
                    onClick={() => handleAttendedChange(attendedClasses + 1)}
                    className="flex-1 py-1 px-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Plus className="w-3 h-3" /> +1
                  </button>
                  <button
                    onClick={() => handleAttendedChange(attendedClasses + 5)}
                    className="py-1 px-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 text-xs font-bold cursor-pointer transition-colors"
                  >
                    +5
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Simulate Buttons (e.g. Next Class: Attended vs. Absent) */}
            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/70 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-blue-950">Simulate Tomorrow's Upcoming Lecture:</h4>
                <p className="text-[11px] text-blue-800">
                  Quickly test how attending or missing the next lecture alters your percentage.
                </p>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  id="simulate-attend-next"
                  onClick={() => {
                    setTotalClasses((t) => t + 1);
                    setAttendedClasses((a) => a + 1);
                  }}
                  className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>+1 Attended</span>
                </button>
                <button
                  id="simulate-miss-next"
                  onClick={() => {
                    setTotalClasses((t) => t + 1);
                  }}
                  className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <XIcon className="w-3.5 h-3.5" />
                  <span>+1 Missed</span>
                </button>
              </div>
            </div>

            {/* Target Goal Selector */}
            <div className="border-t border-slate-100 pt-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Target Attendance Goal:
                </label>
                <span className="text-xs font-bold font-mono text-blue-900">
                  {targetPercentage}% Target
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[75, 80, 85, 90].map((pct) => (
                  <button
                    key={pct}
                    onClick={() => setTargetPercentage(pct)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      targetPercentage === pct
                        ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {pct}% {pct === 75 ? '(Min Req)' : pct === 90 ? '(Honors)' : ''}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Calculation Output & Visual Progress Indicator (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Calculation Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6 relative overflow-hidden">
            {/* Top Status Header */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Calculation Results
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${currentStatus.badgeClass}`}
              >
                <currentStatus.icon className="w-3.5 h-3.5" />
                <span>{currentStatus.label}</span>
              </span>
            </div>

            {/* Visual Gauge Indicator & Big Percentage Display */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
              {/* Circular Gauge */}
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 140 140">
                  {/* Track Background */}
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    className="text-slate-100"
                    strokeWidth="12"
                    stroke="currentColor"
                    fill="transparent"
                  />
                  {/* Target 75% indicator line marker */}
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
                    strokeDashoffset="0"
                    strokeWidth="12"
                    stroke="#cbd5e1"
                    strokeOpacity="0.5"
                    fill="transparent"
                  />
                  {/* Dynamic Progress Stroke */}
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    strokeWidth="12"
                    stroke={currentStatus.strokeColor}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-500 ease-out"
                  />
                </svg>

                {/* Center text in Gauge */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-black font-serif text-slate-900 tracking-tight">
                    {calculatedPercentage.toFixed(1)}%
                  </span>
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    Attendance
                  </span>
                </div>
              </div>

              {/* Numerical Metrics Summary Box */}
              <div className="space-y-3 w-full sm:w-auto flex-1">
                <div className="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-800 font-bold uppercase block">
                        Classes Attended
                      </span>
                      <span className="text-base font-black text-emerald-950 font-mono">
                        {safeAttended} Classes
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 font-mono">
                    {totalClasses > 0 ? ((safeAttended / safeTotal) * 100).toFixed(0) : 0}%
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-rose-50/80 border border-rose-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-rose-600 text-white flex items-center justify-center">
                      <AlertCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-rose-800 font-bold uppercase block">
                        Classes Missed
                      </span>
                      <span className="text-base font-black text-rose-950 font-mono">
                        {missedClasses} Classes
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-rose-700 font-mono">
                    {totalClasses > 0 ? ((missedClasses / safeTotal) * 100).toFixed(0) : 0}%
                  </span>
                </div>
              </div>
            </div>

            {/* Horizontal Multi-Segmented Progress Bar */}
            <div className="space-y-1.5 pt-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                  Attended: {safeAttended}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  Missed: {missedClasses}
                </span>
                <span className="font-mono text-slate-500">Total: {safeTotal}</span>
              </div>

              <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden flex p-0.5 border border-slate-200">
                <div
                  className="bg-blue-600 h-full rounded-l-full transition-all duration-300"
                  style={{ width: `${(safeAttended / safeTotal) * 100}%` }}
                />
                <div
                  className="bg-rose-500 h-full rounded-r-full transition-all duration-300"
                  style={{ width: `${(missedClasses / safeTotal) * 100}%` }}
                />
              </div>

              {/* 75% Mandatory threshold line caption */}
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                <span>0%</span>
                <span className="font-bold text-blue-900">75% Mandatory Cutoff</span>
                <span>100%</span>
              </div>
            </div>

            {/* Smart Target Advisor & Actionable Insights */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-blue-950 text-white space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <TrendingUp className="w-4 h-4" />
                <span>Target Planning ({targetPercentage}% Goal)</span>
              </div>

              {calculatedPercentage >= targetPercentage ? (
                <div className="space-y-1">
                  <p className="text-xs text-slate-200 leading-relaxed">
                    You are in safe standing! You can safely miss{' '}
                    <strong className="text-emerald-400 font-mono font-bold text-sm">
                      {maxCanBunk}
                    </strong>{' '}
                    more upcoming classes without dropping below your {targetPercentage}% goal.
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium">
                    (Assuming total classes will increase accordingly)
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <p className="text-xs text-slate-200 leading-relaxed">
                    You currently have an attendance shortage. You must attend the next{' '}
                    <strong className="text-amber-400 font-mono font-bold text-sm">
                      {mustAttendCount}
                    </strong>{' '}
                    consecutive classes without missing any to reach {targetPercentage}%.
                  </p>
                  <p className="text-[11px] text-amber-300/80 font-medium">
                    Tip: Submit valid medical certificates to the HOD office if applicable.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. MULTI-SUBJECT ATTENDANCE SIMULATOR & SEMESTER SHEET */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
                Semester {activeStudent.semester} Courses
              </span>
              <h3 className="text-xl font-bold font-serif text-slate-900">
                Subject-Wise Attendance Sheet & Live Simulator
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Simulate individual lecture attendance per course to see the cumulative impact on your overall semester standing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <span className="text-[11px] text-slate-500 block font-medium">Aggregate Average</span>
              <span className="text-lg font-black font-mono text-blue-900">
                {aggPct.toFixed(1)}%
              </span>
            </div>
            <button
              onClick={() => setShowAddSubjectModal(true)}
              className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Course</span>
            </button>
          </div>
        </div>

        {/* Subjects Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Subject Code & Name</th>
                <th className="py-3 px-4 text-center">Attended / Total</th>
                <th className="py-3 px-4 text-center">Missed</th>
                <th className="py-3 px-4 text-center">Percentage</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Simulate Lecture</th>
                <th className="py-3 px-4 text-right">Load into Calc</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {simulatedRecords.map((item) => {
                const missed = item.totalClasses - item.attendedClasses;
                const statusInfo = getAttendanceStatus(item.percentage);

                return (
                  <tr key={item.subjectCode} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-mono font-bold text-slate-900">{item.subjectCode}</div>
                      <div className="text-slate-600 font-medium text-[11px]">{item.subjectName}</div>
                    </td>

                    <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-800">
                      {item.attendedClasses} / {item.totalClasses}
                    </td>

                    <td className="py-3.5 px-4 text-center font-mono text-rose-700 font-semibold">
                      {missed}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`inline-block font-mono font-bold px-2 py-0.5 rounded-md text-xs ${statusInfo.badgeClass}`}
                      >
                        {item.percentage.toFixed(1)}%
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="text-[11px] font-bold text-slate-700">
                        {item.percentage >= 75 ? (
                          <span className="text-emerald-700 flex items-center justify-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Eligible
                          </span>
                        ) : (
                          <span className="text-rose-600 flex items-center justify-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" /> Warning
                          </span>
                        )}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleSimulateClass(item.subjectCode, true)}
                          className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg text-[11px] font-bold cursor-pointer transition-colors"
                          title="Simulate Attended Class (+1 Present)"
                        >
                          + Attended
                        </button>
                        <button
                          onClick={() => handleSimulateClass(item.subjectCode, false)}
                          className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 rounded-lg text-[11px] font-bold cursor-pointer transition-colors"
                          title="Simulate Missed Class (+1 Absent)"
                        >
                          + Missed
                        </button>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleSelectSubjectPreset(item)}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-900 border border-slate-200 hover:border-blue-300 rounded-lg text-xs font-semibold cursor-pointer transition-all inline-flex items-center gap-1"
                      >
                        <span>Calculate</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. INSTITUTIONAL ATTENDANCE REGULATIONS & POLICIES CARD */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-blue-50/80 border border-blue-200/80 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-900 text-white flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
          </div>
          <h4 className="text-sm font-bold text-blue-950 font-serif">75% Mandatory Rule</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            As per Autonomous University regulations, students are required to maintain a minimum of 75%
            physical and laboratory attendance to be eligible for end-semester examinations.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-amber-50/80 border border-amber-200/80 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-amber-950 font-serif">Medical Condonation</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Shortage between 65% and 74.9% may be condoned by the Principal / Dean on genuine medical
            grounds, provided hospital records and certificates are submitted within 3 days.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-800 text-white flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-sky-400" />
          </div>
          <h4 className="text-sm font-bold text-white font-serif">Need Attendance Guidance?</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Reach out to your assigned academic mentor or visit your department coordinator during office hours.
          </p>
          <div className="pt-1">
            <button
              onClick={() => onNavigate('contact')}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors"
            >
              Contact Department Office
            </button>
          </div>
        </div>
      </div>

      {/* MODAL: ADD CUSTOM SUBJECT */}
      {showAddSubjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 font-serif">
                Add Custom Course to Simulator
              </h3>
              <button
                onClick={() => setShowAddSubjectModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddCustomSubject} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Subject Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. BCA605"
                  value={newSubCode}
                  onChange={(e) => setNewSubCode(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs font-mono font-bold bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 uppercase"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Subject Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cloud Computing & DevOps"
                  value={newSubName}
                  onChange={(e) => setNewSubName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Total Classes</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newSubTotal}
                    onChange={(e) => setNewSubTotal(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Classes Attended</label>
                  <input
                    type="number"
                    min="0"
                    max={newSubTotal}
                    required
                    value={newSubAttended}
                    onChange={(e) => setNewSubAttended(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddSubjectModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-blue-900 hover:bg-blue-800 text-white shadow-md cursor-pointer transition-colors"
                >
                  Add Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
