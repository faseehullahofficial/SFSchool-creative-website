import React, { useState, useEffect } from "react";
import { apiService } from "../services/api";
import { SchoolEvent } from "../types";
import { Calendar, Clock, MapPin, X, ArrowRight, Bell } from "lucide-react";

export default function Events() {
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Event details modal state
  const [selectedEvent, setSelectedEvent] = useState<SchoolEvent | null>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await apiService.getEvents();
        setEvents(data);
      } catch (e) {
        console.error("Failed to load events", e);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <section id="events" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="font-mono text-xs font-bold uppercase text-green-600 dark:text-green-400 tracking-widest">
            School Calendar
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Upcoming Events & Celebrations.
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Keep track of annual carnivals, robotic conventions, sports finals, cultural assemblies, and educational speaker seminars.
          </p>
        </div>

        {/* Events Layout */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-100 dark:bg-slate-800 h-80 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
            <p className="text-slate-400 text-sm font-sans">No events scheduled at this moment.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((e) => (
              <div
                key={e.id}
                className="group flex flex-col bg-slate-50 dark:bg-slate-950/20 rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-850 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
              >
                {/* Event Image */}
                <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={e.image}
                    alt={e.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-550 group-hover:scale-105"
                  />
                  {/* Category Pill */}
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-md bg-green-600 text-white font-mono text-[9px] uppercase tracking-wider shadow-md">
                    {e.category}
                  </span>
                </div>

                {/* Event Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors line-clamp-1">
                      {e.title}
                    </h3>
                    
                    {/* Time & Place Meta */}
                    <div className="space-y-1.5 pt-2 text-xs font-mono font-medium text-slate-500 dark:text-slate-450">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-green-500" />
                        <span>{e.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-green-500" />
                        <span>{e.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-green-500" />
                        <span className="line-clamp-1">{e.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions row */}
                  <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedEvent(e)}
                      className="text-xs font-bold text-green-600 hover:text-green-500 dark:text-green-400 dark:hover:text-green-300 inline-flex items-center gap-1 group-hover:underline cursor-pointer"
                    >
                      <span>Read Event Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    
                    <button
                      onClick={() => alert(`RSVP is set. You will be sent calendar details for "${e.title}".`)}
                      className="p-2 rounded-lg bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400 hover:bg-green-600 hover:text-white dark:hover:bg-green-500 transition-colors"
                      title="RSVP / Get notified"
                    >
                      <Bell className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Event Details Modal */}
        {selectedEvent && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 transition-all"
            onClick={() => setSelectedEvent(null)}
          >
            <div
              className="max-w-xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative border border-slate-200/40 dark:border-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/60 hover:bg-slate-950/85 text-white z-10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Event Poster */}
              <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-green-500 text-white font-mono text-[9px] uppercase tracking-wider shadow-md">
                  {selectedEvent.category}
                </span>
              </div>

              {/* Detailed details */}
              <div className="p-6 sm:p-8 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-display font-extrabold text-2xl text-slate-950 dark:text-white leading-tight">
                    {selectedEvent.title}
                  </h3>
                  <p className="text-xs text-green-600 dark:text-green-400 font-mono">Apex Academy Calendar Event</p>
                </div>

                <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 dark:border-slate-800 font-mono text-slate-500 dark:text-slate-400">
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wide text-slate-400 block font-semibold">Date</span>
                    <span className="text-slate-800 dark:text-slate-200 text-xs font-semibold">{selectedEvent.date}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wide text-slate-400 block font-semibold">Time</span>
                    <span className="text-slate-800 dark:text-slate-200 text-xs font-semibold">{selectedEvent.time}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wide text-slate-400 block font-semibold">Location</span>
                    <span className="text-slate-800 dark:text-slate-200 text-xs font-semibold line-clamp-1">{selectedEvent.location}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-white">Event Description</h4>
                  <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedEvent.description || "Join us as we explore student talents, promote athletic fitness and health, exhibit science breakthroughs, and celebrate community accomplishments together!"}
                  </p>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setSelectedEvent(null);
                      alert("Successfully RSVP'd for this event. Check your student email for instructions!");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-500 text-white text-xs font-semibold shadow-md cursor-pointer"
                  >
                    RSVP to Attend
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
