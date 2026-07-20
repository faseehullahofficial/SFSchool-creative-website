import React, { useState, useEffect } from "react";
import { ArrowRight, Award, Users, BookOpen, Library, ChevronDown } from "lucide-react";

export default function Hero() {
  const [stats, setStats] = useState({
    students: 0,
    faculty: 0,
    labs: 0,
    trophies: 0,
  });

  useEffect(() => {
    // Elegant counter animations on mount
    const duration = 1200; // ms
    const startTime = performance.now();
    
    const targets = {
      students: 2450,
      faculty: 45,
      labs: 12,
      trophies: 28,
    };

    let animationFrameId: number;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quad formula
      const easeProgress = progress * (2 - progress);

      setStats({
        students: Math.floor(easeProgress * targets.students),
        faculty: Math.floor(easeProgress * targets.faculty),
        labs: Math.floor(easeProgress * targets.labs),
        trophies: Math.floor(easeProgress * targets.trophies),
      });

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handleLearnMore = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleApply = () => {
    const el = document.getElementById("admission");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 pt-24 overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-green-500/10 rounded-full filter blur-3xl dark:bg-green-500/5"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl dark:bg-emerald-500/5"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Text content (Col-7) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-100/80 dark:bg-green-950/40 text-green-700 dark:text-green-300 font-mono text-xs font-semibold uppercase tracking-wider">
              <Award className="h-4 w-4" /> Academic Excellence Since 2010
            </div>
            
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Shaping Future Leaders, <span className="text-green-500 dark:text-green-400">One Mind</span> At A Time.
            </h1>
            
            <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              At Apex Academy, we combine an advanced research-backed STEM and humanities curriculum with state-of-the-art campus facilities to nurture creativity, scientific research, and global values.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={handleApply}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold rounded-xl bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-600/20 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                Enroll Online Now <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={handleLearnMore}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                Explore Campus
              </button>
            </div>

            {/* Stats section */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-slate-200/60 dark:border-slate-800/60">
              {[
                { value: `${stats.students}+`, label: "Active Students", icon: Users },
                { value: `${stats.faculty}+`, label: "Ph.D. & Expert Faculty", icon: BookOpen },
                { value: `${stats.labs}+`, label: "High-Tech Labs", icon: Library },
                { value: `${stats.trophies}+`, label: "National Awards", icon: Award },
              ].map((stat, idx) => (
                <div key={idx} className="space-y-1 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-1.5 text-slate-400">
                    <stat.icon className="h-4 w-4 text-green-500" />
                    <span className="text-[11px] font-mono tracking-wider uppercase font-semibold text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </span>
                  </div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 dark:text-white">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* Graphical/Image component (Col-5) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer frame glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl opacity-20 blur-xl dark:opacity-10"></div>
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
                  alt="Apex Academy Students"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                
                {/* Floating badge inside image */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 shadow-xl backdrop-blur-sm border border-slate-200/50 dark:border-slate-800/50 flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-green-500 text-white">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Ranked #1 Academy</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Awarded for Scientific Research Excellence</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-12 lg:mt-16">
          <button
            onClick={handleLearnMore}
            className="flex flex-col items-center gap-1.5 text-xs text-slate-400 hover:text-green-500 transition-colors"
          >
            <span className="font-mono tracking-widest uppercase">Scroll to Discover</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-green-500" />
          </button>
        </div>

      </div>
    </section>
  );
}
