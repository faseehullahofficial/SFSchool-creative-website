import React, { useState } from "react";
import { apiService } from "../services/api";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Navigation, ZoomIn, ZoomOut } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  
  // Interactive Map State
  const [mapZoom, setMapZoom] = useState(15);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError("Please fill out all required fields: Name, Email, and Message.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await apiService.sendContactMessage(formData);
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "General Inquiry",
        message: ""
      });
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to deliver message. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleZoomIn = () => setMapZoom(prev => Math.min(prev + 1, 18));
  const handleZoomOut = () => setMapZoom(prev => Math.max(prev - 1, 12));

  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="font-mono text-xs font-bold uppercase text-green-600 dark:text-green-400 tracking-widest">
            Reach Out
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Connect With Our Admin Office.
          </h2>
          <p className="font-sans text-sm text-slate-500 dark:text-slate-400">
            Have questions regarding curriculum details, transport schedules, or sports events? Drop us a letter.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form & Info (Col-7) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Info Grid */}
            <div className="grid sm:grid-cols-2 gap-6 text-sm">
              <div className="flex gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-sm">
                <div className="p-3 rounded-lg bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400 h-fit">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white">Our Address</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    128 Knowledge Way, Sector 4<br />
                    Boston, MA 02108, United States
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-sm">
                <div className="p-3 rounded-lg bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400 h-fit">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white">Email & Phone</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    info@apexacademy.edu<br />
                    +1 (555) 019-2834
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-sm">
                <div className="p-3 rounded-lg bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400 h-fit">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white">Office Hours</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    Monday - Friday: 8:00 AM - 4:30 PM<br />
                    Saturday: 9:00 AM - 1:00 PM
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-sm">
                <div className="p-3 rounded-lg bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400 h-fit">
                  <Navigation className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white">Admissions Helpline</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    admissions@apexacademy.edu<br />
                    +1 (555) 019-2200
                  </p>
                </div>
              </div>
            </div>

            {/* Message Delivery Form */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-6">
                Send an Online Message
              </h3>

              {success ? (
                <div className="p-6 rounded-2xl bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/50 text-center space-y-3">
                  <CheckCircle2 className="h-10 w-10 text-green-500 mx-auto" />
                  <h4 className="font-display font-bold text-slate-950 dark:text-white">Message Delivered Successfully!</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    Thank you for contacting us. Our registrar office staff has received your message and will get back to you via email within 24 hours.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-4 py-2 bg-green-600 text-white text-xs font-semibold rounded-lg hover:bg-green-500 mt-2"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <p className="p-3 rounded bg-red-50 text-red-600 text-xs font-semibold">{error}</p>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:text-slate-200"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Your Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="johndoe@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:text-slate-200"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 012-3456"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:text-slate-200"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 dark:text-slate-200"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Admissions Inquiry">Admissions Department</option>
                        <option value="Syllabus/Curriculum">Syllabus & Faculty</option>
                        <option value="Sports & Clubs">Extracurricular Clubs</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Your Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Type your message details here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:text-slate-200"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl bg-green-600 hover:bg-green-500 text-white shadow-md disabled:bg-slate-400 cursor-pointer transition-all"
                  >
                    <Send className="h-4 w-4" />
                    <span>{loading ? "Sending..." : "Submit Message Request"}</span>
                  </button>

                </form>
              )}

            </div>

          </div>

          {/* Right Column: Google Maps (Col-5) */}
          <div className="lg:col-span-5 relative flex flex-col h-full min-h-[450px]">
            <div className="relative flex-1 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg bg-slate-100 dark:bg-slate-900 flex flex-col">
              
              {/* Map Header Indicators */}
              <div className="absolute top-4 left-4 right-4 z-10 p-3 rounded-xl bg-white/95 dark:bg-slate-900/95 shadow-md backdrop-blur-sm border border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-ping"></div>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">APEX ACADEMY LOCATION</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400">ZOOM: {mapZoom}x</span>
              </div>

              {/* Map Canvas Background (Simulated vector map grid layout) */}
              <div className="flex-1 relative bg-[#E5E9F0] dark:bg-[#1E2530] overflow-hidden flex items-center justify-center">
                
                {/* SVG vector grid representing street mapping */}
                <svg className="absolute inset-0 w-full h-full opacity-35 dark:opacity-20" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="100" x2="100%" y2="100" stroke="#888" strokeWidth="6" />
                  <line x1="0" y1="350" x2="100%" y2="350" stroke="#888" strokeWidth="8" />
                  <line x1="200" y1="0" x2="200" y2="100%" stroke="#888" strokeWidth="5" />
                  <line x1="500" y1="0" x2="500" y2="100%" stroke="#888" strokeWidth="7" />
                  <line x1="0" y1="200" x2="100%" y2="500" stroke="#999" strokeWidth="4" strokeDasharray="5,5" />
                  
                  {/* Rivers / Parks */}
                  <rect x="300" y="150" width="150" height="150" rx="20" fill="#a3e635" className="opacity-40" />
                  <rect x="10" y="420" width="180" height="120" rx="10" fill="#60a5fa" className="opacity-30" />
                </svg>

                {/* Grid Blocks representing neighborhood tags */}
                <span className="absolute top-[20%] left-[25%] text-[10px] font-mono text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Knowledge District</span>
                <span className="absolute bottom-[20%] right-[25%] text-[10px] font-mono text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Central Park</span>

                {/* Map Marker Pin */}
                <div
                  className="absolute transform -translate-y-1/2 flex flex-col items-center gap-1 group cursor-pointer transition-transform duration-300"
                  style={{ transform: `scale(${mapZoom / 15})` }}
                >
                  <div className="absolute -top-14 p-2 bg-slate-900 text-white rounded-lg text-[9px] font-mono whitespace-nowrap shadow-md opacity-100 group-hover:scale-105 transition-all">
                    128 Knowledge Way
                  </div>
                  <div className="p-2.5 rounded-full bg-green-500 text-white shadow-xl ring-4 ring-green-500/20">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div className="h-2 w-2 rounded-full bg-slate-900/60 blur-[1px]"></div>
                </div>

                {/* Map Navigation Compass Icon */}
                <div className="absolute bottom-6 left-6 p-2 rounded-xl bg-white dark:bg-slate-900 shadow-md text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-800">
                  <Navigation className="h-4 w-4 transform rotate-45 text-green-500" />
                </div>

                {/* Map Zoom Controls */}
                <div className="absolute bottom-6 right-6 flex flex-col gap-2">
                  <button
                    onClick={handleZoomIn}
                    className="p-2 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-600 dark:text-slate-300 shadow-md border border-slate-200/50 dark:border-slate-800 cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    onClick={handleZoomOut}
                    className="p-2 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-600 dark:text-slate-300 shadow-md border border-slate-200/50 dark:border-slate-800 cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                </div>

              </div>

              {/* Map Footer Route Details */}
              <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-800 dark:text-slate-200">GPS COORDINATES</span>
                  <span>42.3584° N, 71.0598° W</span>
                </div>
                <a
                  href="https://maps.google.com/?q=128+Knowledge+Way,+Boston"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="px-3.5 py-1.5 rounded-lg bg-green-50 hover:bg-green-600 dark:bg-green-950/40 text-green-600 dark:text-green-400 hover:text-white transition-all font-semibold"
                >
                  Get Directions
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
