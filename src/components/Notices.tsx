import React, { useState, useEffect } from "react";
import { apiService } from "../services/api";
import { Notice } from "../types";
import { Bell, Calendar, Tag, AlertTriangle, X, FileText } from "lucide-react";

export default function Notices() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Select notice for full details modal
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const data = await apiService.getNotices();
        setNotices(data);
      } catch (e) {
        console.error("Failed to load notices", e);
      } finally {
        setLoading(false);
      }
    };
    fetchNotices();
  }, []);

  return (
    <section id="notices" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="font-mono text-xs font-bold uppercase text-green-600 dark:text-green-400 tracking-widest">
            Bulletin Board
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Official Announcements & Notices.
          </h2>
          <p className="font-sans text-sm text-slate-500 dark:text-slate-400">
            Stay updated with structural announcements, exam schedules, terminal routines, and administrative instructions.
          </p>
        </div>

        {/* Notices listing */}
        {loading ? (
          <div className="space-y-4 max-w-4xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-950 h-28 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : notices.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl max-w-4xl mx-auto">
            <p className="text-slate-400 text-sm font-sans">No official announcements currently posted.</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-4">
            {/* Display important notices first */}
            {[...notices].sort((a, b) => (b.isImportant ? 1 : 0) - (a.isImportant ? 1 : 0)).map((n) => (
              <div
                key={n.id}
                onClick={() => setSelectedNotice(n)}
                className={`group p-5 rounded-2xl border transition-all cursor-pointer hover:shadow-md flex flex-col sm:flex-row items-start gap-4 ${
                  n.isImportant
                    ? "bg-red-50/45 dark:bg-red-950/10 border-red-200 dark:border-red-900/45 hover:border-red-300"
                    : "bg-slate-50/50 dark:bg-slate-950/20 border-slate-200/50 dark:border-slate-850 hover:border-slate-350 dark:hover:border-slate-700"
                }`}
              >
                {/* Icon Column */}
                <div className={`p-3 rounded-xl flex-shrink-0 ${
                  n.isImportant
                    ? "bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                    : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                }`}>
                  {n.isImportant ? <AlertTriangle className="h-5 w-5" /> : <Bell className="h-5 w-5" />}
                </div>

                {/* Text Content Column */}
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {n.isImportant && (
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300 animate-pulse">
                        Urgently Important
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-slate-200/60 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {n.category}
                    </span>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-mono">
                      <Calendar className="h-3 w-3 text-green-500" />
                      <span>{n.date}</span>
                    </div>
                  </div>

                  <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white group-hover:text-green-500 dark:group-hover:text-green-400 transition-colors">
                    {n.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                    {n.content}
                  </p>
                </div>

                {/* Call to action arrow */}
                <div className="hidden sm:flex self-center p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 group-hover:text-green-500 group-hover:border-green-500/30 transition-all">
                  <FileText className="h-4 w-4" />
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Notice Details Modal */}
        {selectedNotice && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 transition-all"
            onClick={() => setSelectedNotice(null)}
          >
            <div
              className="max-w-xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative border border-slate-200/40 dark:border-slate-800 p-6 sm:p-8 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedNotice(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {selectedNotice.isImportant && (
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300">
                      Important Alert
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-slate-200/60 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    Category: {selectedNotice.category}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-green-500" /> Posted on: {selectedNotice.date}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 dark:text-white leading-snug">
                  {selectedNotice.title}
                </h3>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-800/60">
                <p className="font-sans text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {selectedNotice.content}
                </p>
              </div>

              {/* Notice signatures mockups */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-[10px] sm:text-xs text-slate-400 font-mono">
                <div>
                  <span className="block font-bold text-slate-800 dark:text-slate-200">Office of Registrar</span>
                  <span>Apex Academy Administration</span>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setSelectedNotice(null);
                      window.print();
                    }}
                    className="px-3.5 py-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-600 hover:text-white dark:bg-green-950/30 dark:text-green-400 font-semibold transition-colors cursor-pointer"
                  >
                    Print Notice
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
