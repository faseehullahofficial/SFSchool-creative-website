import React, { useState, useEffect } from "react";
import { apiService } from "../services/api";
import { Testimonial } from "../types";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const [list, setList] = useState<Testimonial[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await apiService.getTestimonials();
        setList(data);
      } catch (e) {
        console.error("Failed to load testimonials", e);
      }
    };
    fetchTestimonials();
  }, []);

  useEffect(() => {
    if (list.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % list.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [list]);

  const handlePrev = () => {
    if (list.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  const handleNext = () => {
    if (list.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % list.length);
  };

  if (list.length === 0) return null;

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        
        {/* Quote watermark icon */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-5 text-slate-900 dark:text-white">
          <Quote className="h-28 w-28" />
        </div>

        <span className="font-mono text-xs font-bold uppercase text-green-600 dark:text-green-400 tracking-widest relative z-10">
          Community Voices
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mt-2 mb-12 relative z-10">
          What Parents & Students Say About Us.
        </h2>

        {/* Carousel slide card */}
        <div className="relative bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-xl relative z-10">
          
          <Quote className="h-8 w-8 text-green-500 mx-auto mb-6" />

          {/* Text block */}
          <p className="font-sans text-base sm:text-lg lg:text-xl text-slate-700 dark:text-slate-200 italic leading-relaxed max-w-2xl mx-auto">
            "{list[activeIndex].text}"
          </p>

          {/* Rating stars */}
          <div className="flex items-center justify-center gap-1 mt-6">
            {Array.from({ length: list[activeIndex].rating }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>

          {/* User Details */}
          <div className="mt-6">
            <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
              {list[activeIndex].name}
            </h4>
            <p className="font-mono text-xs text-slate-400 mt-0.5">
              {list[activeIndex].role}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Pagination Indicators */}
            <div className="flex gap-2">
              {list.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeIndex === idx ? "w-6 bg-green-500" : "w-2 bg-slate-200 dark:bg-slate-700"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
