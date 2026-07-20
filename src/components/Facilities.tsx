import React from "react";
import { FlaskConical, BookOpen, Trophy, Tv, Laptop } from "lucide-react";

export default function Facilities() {
  const list = [
    {
      title: "State-of-the-Art Science Lab",
      description: "Equipped with advanced sensor systems, premium chemistry hoods, and high-resolution microscopes to foster analytical research skills.",
      icon: FlaskConical,
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=600",
      category: "Academic"
    },
    {
      title: "Central Library & Reading Hall",
      description: "Housing over 15,000 reference volumes, dedicated quiet study cubicles, and a premium digital database for university-level journals.",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600",
      category: "Academic"
    },
    {
      title: "Elite Computer Center",
      description: "Modern workstations with dual monitors, virtual reality setups, and full gigabit access to support Python coding and robotics bootcamps.",
      icon: Laptop,
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600",
      category: "Technology"
    },
    {
      title: "Athletics Field & Sports Arena",
      description: "A premium FIFA-sized football field, professional basketball courts, and a 400m synthetic running track to promote fitness.",
      icon: Trophy,
      image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600",
      category: "Sports"
    },
    {
      title: "Multi-Purpose Auditorium",
      description: "A 1,200-seat acoustic theater hosting model UN events, theatrical drama festivals, guest speaker seminars, and graduation galas.",
      icon: Tv,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600",
      category: "Cultural"
    }
  ];

  return (
    <section id="facilities" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="font-mono text-xs font-bold uppercase text-green-600 dark:text-green-400 tracking-widest">
            Campus Ecosystem
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Premium Infrastructure for Modern Growth.
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400">
            We provide a physical environment designed to nurture potential, stimulate inquiry, and inspire students to reach academic heights.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group flex flex-col rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Category Pill */}
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-md bg-slate-900/80 text-white font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm">
                    {item.category}
                  </span>

                  {/* Icon badge */}
                  <div className="absolute bottom-4 left-4 p-2.5 rounded-xl bg-green-500 text-white shadow-lg shadow-green-500/20">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col space-y-3 justify-between">
                  <div className="space-y-2">
                    <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white group-hover:text-green-500 dark:group-hover:text-green-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
