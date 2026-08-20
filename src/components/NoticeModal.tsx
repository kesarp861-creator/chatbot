import React, { useState, useEffect } from 'react';
import { Bell, Calendar, Download, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import { COLLEGE_NOTICES } from '../data/mockData';

interface NoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NoticeModal: React.FC<NoticeModalProps> = ({ isOpen, onClose }) => {
  const [downloadedNoticeId, setDownloadedNoticeId] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadNotice = (notice: typeof COLLEGE_NOTICES[0]) => {
    setDownloadedNoticeId(notice.id);
    setTimeout(() => {
      setDownloadedNoticeId(null);
    }, 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Academic Circulars & Notices</h3>
              <p className="text-xs text-slate-400">Official notifications from Registrar & Examination Cell</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-lg font-bold p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Notices Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {COLLEGE_NOTICES.map((notice) => {
            const isDownloaded = downloadedNoticeId === notice.id;
            return (
              <div
                key={notice.id}
                className={`p-4 rounded-2xl border transition-all ${
                  notice.isUrgent
                    ? 'bg-amber-50/80 border-amber-300 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                      notice.isUrgent
                        ? 'bg-amber-200 text-amber-900'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {notice.category} Notification
                  </span>
                  <span className="text-xs font-mono text-slate-400">{notice.date}</span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 mt-1">{notice.title}</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {notice.description}
                </p>

                <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-400">Ref: RLS/CIR/2026/{notice.id}</span>
                  <button
                    onClick={() => handleDownloadNotice(notice)}
                    className={`font-bold flex items-center gap-1 cursor-pointer text-xs transition-colors ${
                      isDownloaded ? 'text-emerald-600' : 'text-blue-700 hover:text-blue-900'
                    }`}
                  >
                    {isDownloaded ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Downloaded PDF</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Circular (PDF)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Official Registrar Bulletin Board</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
