import React, { useState, useEffect } from "react";
import { apiService } from "../services/api";
import { GalleryItem } from "../types";
import { X, ChevronLeft, ChevronRight, Eye } from "lucide-react";

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  
  // Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const data = await apiService.getGallery();
        setItems(data);
      } catch (e) {
        console.error("Failed to load gallery items", e);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  const categories = ["All", "Campus", "Sports", "Events", "Classrooms"];

  const filteredItems = activeFilter === "All"
    ? items
    : items.filter(item => item.category === activeFilter);

  const openLightbox = (index: number) => {
    // Find absolute index of item in filtered list
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="font-mono text-xs font-bold uppercase text-green-600 dark:text-green-400 tracking-widest">
            Visual Highlights
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Capturing Moments, Creating Memories.
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400">
            A visual overview of campus life, academic milestones, athletic triumphs, and vibrant creative community celebrations.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveFilter(cat); setLightboxIndex(null); }}
              className={`px-4 py-2 rounded-xl font-sans text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                activeFilter === cat
                  ? "bg-green-600 text-white shadow-md shadow-green-600/15"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading Indicator */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-2xl"></div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
            <p className="text-slate-400 text-sm font-sans">No images found in this category.</p>
          </div>
        ) : (
          /* Grid list */
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-slate-100 dark:bg-slate-800 border border-slate-200/40 dark:border-slate-800 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-slate-955/60 dark:bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="p-3 bg-white/10 dark:bg-slate-900/10 backdrop-blur-sm rounded-xl border border-white/20 text-white space-y-1 transform translate-y-3 group-hover:translate-y-0 transition-transform">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-green-300">
                        {item.category}
                      </span>
                      <Eye className="h-4 w-4 text-slate-200" />
                    </div>
                    <h4 className="font-display font-semibold text-xs sm:text-sm line-clamp-1">{item.title}</h4>
                    <p className="text-[10px] text-slate-300 font-mono">{item.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Fullscreen Lightbox Overlay */}
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm flex flex-col items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Lightbox Stage */}
            <div className="relative max-w-4xl w-full max-h-[75vh] flex items-center justify-center">
              {/* Previous Button */}
              <button
                onClick={prevImage}
                className="absolute left-0 md:-left-16 p-3 rounded-full bg-slate-900/60 text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <img
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />

              {/* Next Button */}
              <button
                onClick={nextImage}
                className="absolute right-0 md:-right-16 p-3 rounded-full bg-slate-900/60 text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Description Card */}
            <div
              className="mt-6 text-center text-white max-w-xl space-y-1"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-mono text-xs uppercase tracking-wider text-green-400">
                {filteredItems[lightboxIndex].category}
              </span>
              <h3 className="font-display font-bold text-lg sm:text-xl">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-xs text-slate-400 font-mono">Captured on: {filteredItems[lightboxIndex].date}</p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
