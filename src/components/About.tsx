import React from "react";
import { CheckCircle2, Award, Heart, BookOpen } from "lucide-react";

export default function About() {
  const values = [
    {
      title: "Academic Excellence",
      description: "Rigorous standards, STEM laboratories, and personalized counseling to prepare students for top global universities.",
      icon: BookOpen,
      color: "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300"
    },
    {
      title: "Character & Ethics",
      description: "Instilling mutual respect, community service responsibility, and social ethics in every child.",
      icon: Heart,
      color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
    },
    {
      title: "Innovation & Tech",
      description: "Early access to robotics training, professional programming bootcamps, and modern computational models.",
      icon: Award,
      color: "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
    }
  ];

  const handleApply = () => {
    const el = document.getElementById("admission");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid Container */}
        <div className="grid lg:grid-cols-12 gap-12 lg:items-center">
          
          {/* Visual Column (Col-5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-green-500/10 rounded-full filter blur-2xl dark:bg-green-500/5"></div>
              
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600"
                  alt="Students in Library"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Overlapping small image */}
              <div className="absolute -bottom-8 -right-8 w-1/2 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900 hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=350"
                  alt="Student Collaborating"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Text/Content Column (Col-7) */}
          <div className="lg:col-span-7 space-y-6 lg:pl-6">
            <div className="space-y-2">
              <span className="font-mono text-xs font-bold uppercase text-green-600 dark:text-green-400 tracking-widest">
                Our Foundation
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
                Empowering Students to Accomplish Their Absolute Best.
              </h2>
            </div>

            <p className="font-sans text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
              Established in 2010, Apex Academy has consistently delivered a premium educational experience. We believe education is not merely about memorizing facts, but about developing critical thinking, learning how to ask questions, and cultivating lifelong curiosity.
            </p>

            <div className="grid gap-4 pt-2">
              {values.map((v, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                  <div className={`p-3 rounded-lg flex-shrink-0 h-fit ${v.color}`}>
                    <v.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white">
                      {v.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {v.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <button
                onClick={handleApply}
                className="px-5 py-3 text-sm font-semibold text-white bg-green-600 hover:bg-green-500 rounded-xl cursor-pointer shadow-md transition-all"
              >
                Learn About Admission
              </button>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                  Accredited by National Board
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
