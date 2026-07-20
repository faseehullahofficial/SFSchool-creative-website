import React, { useState, useEffect } from "react";
import { apiService } from "../services/api";
import { Teacher } from "../types";
import { Mail, Phone, Award, Clock, X, Info } from "lucide-react";

export default function Teachers() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Teacher modal state
  const [activeTeacher, setActiveTeacher] = useState<Teacher | null>(null);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const data = await apiService.getTeachers();
        setTeachers(data);
      } catch (e) {
        console.error("Failed to load teachers", e);
      } finally {
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  return (
    <section id="teachers" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="font-mono text-xs font-bold uppercase text-green-600 dark:text-green-400 tracking-widest">
            Expert Educators
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Meet Our Distinguished Faculty Members.
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Our team of passionate, highly qualified professors and instructors dedicated to guiding pupils in academic, social, and creative fields.
          </p>
        </div>

        {/* Teachers grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-950 h-80 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : teachers.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
            <p className="text-slate-400 text-sm font-sans">No teachers loaded yet.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teachers.map((t) => (
              <div
                key={t.id}
                onClick={() => setActiveTeacher(t)}
                className="group relative bg-slate-50/50 dark:bg-slate-950/25 rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer"
              >
                {/* Image panel */}
                <div className="relative aspect-[4/3] bg-slate-100 dark:bg-slate-800">
                  <img
                    src={t.image}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Department badge */}
                  <span className="absolute bottom-4 left-4 px-2.5 py-1 rounded-md bg-green-600/90 text-white font-mono text-[9px] uppercase tracking-wider backdrop-blur-sm shadow-md">
                    {t.department}
                  </span>
                </div>

                {/* Info block */}
                <div className="p-5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-green-500 dark:group-hover:text-green-400 transition-colors">
                      {t.name}
                    </h3>
                    <span className="p-1.5 rounded-lg bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400 flex items-center justify-center">
                      <Info className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <p className="font-sans text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.designation}
                  </p>
                  
                  <div className="pt-3 border-t border-slate-200/50 dark:border-slate-800 flex items-center gap-3 text-xs text-slate-400 font-mono">
                    <div className="flex items-center gap-1">
                      <Award className="h-3.5 w-3.5 text-green-500" />
                      <span className="line-clamp-1">{t.qualification}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Detailed Teacher Bio Modal */}
        {activeTeacher && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 transition-all"
            onClick={() => setActiveTeacher(null)}
          >
            <div
              className="max-w-2xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative border border-slate-200/40 dark:border-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveTeacher(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 z-10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid md:grid-cols-12">
                {/* Visual block */}
                <div className="md:col-span-5 relative bg-slate-100 dark:bg-slate-800 aspect-square md:aspect-auto">
                  <img
                    src={activeTeacher.image}
                    alt={activeTeacher.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {/* Department bottom tag */}
                  <span className="absolute bottom-4 left-4 px-2.5 py-1 rounded-md bg-green-600 text-white font-mono text-[10px] uppercase tracking-wider shadow-md">
                    {activeTeacher.department}
                  </span>
                </div>

                {/* Details Column */}
                <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-2xl text-slate-950 dark:text-white">
                      {activeTeacher.name}
                    </h3>
                    <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                      {activeTeacher.designation}
                    </p>
                  </div>

                  <p className="font-sans text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeTeacher.bio || `${activeTeacher.name} is a vital asset of our school ecosystem, leading student projects and helping them excel academically and personally.`}
                  </p>

                  {/* Credentials / Specs */}
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">Qualification</span>
                      <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                        <Award className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                        <span className="font-sans text-xs font-medium">{activeTeacher.qualification}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">Experience</span>
                      <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                        <Clock className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                        <span className="font-sans text-xs font-medium">{activeTeacher.experience}</span>
                      </div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-semibold">Direct Contact</span>
                    <div className="flex flex-col gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {activeTeacher.email && (
                        <a
                          href={`mailto:${activeTeacher.email}`}
                          className="flex items-center gap-2 hover:text-green-500 transition-colors"
                        >
                          <Mail className="h-3.5 w-3.5 text-green-500" />
                          <span>{activeTeacher.email}</span>
                        </a>
                      )}
                      {activeTeacher.phone && (
                        <a
                          href={`tel:${activeTeacher.phone}`}
                          className="flex items-center gap-2 hover:text-green-500 transition-colors"
                        >
                          <Phone className="h-3.5 w-3.5 text-green-500" />
                          <span>{activeTeacher.phone}</span>
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
