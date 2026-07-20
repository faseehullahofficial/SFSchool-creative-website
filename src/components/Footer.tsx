import React, { useState } from "react";
import { School, Mail, Phone, MapPin, Send, CheckCircle2, Heart } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setNewsletterEmail("");
    }
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="footer" className="bg-slate-900 text-slate-400 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-850">
          
          {/* Col 1: Brand details (Col-4) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 group">
              <div className="p-2 rounded-xl bg-green-500 text-white shadow-md shadow-green-500/10">
                <School className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg tracking-tight text-white">
                  Apex Academy
                </span>
                <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase">
                  Excellence in Education
                </span>
              </div>
            </div>
            
            <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              We deliver world-class science, mathematical, computational, and humanities education to help cultivate critical thinking and character in every student.
            </p>
            
            <div className="space-y-1.5 font-mono text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-green-500" />
                <span>128 Knowledge Way, Boston, MA</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-green-500" />
                <span>+1 (555) 019-2834</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-green-500" />
                <span>info@apexacademy.edu</span>
              </div>
            </div>
          </div>

          {/* Col 2: Shortcuts (Col-2.5) */}
          <div className="md:col-span-2.5 space-y-4">
            <h4 className="font-display font-bold text-white text-sm tracking-wide uppercase">
              Quick Shortcuts
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {[
                { name: "About Foundation", id: "about" },
                { name: "Campus Facilities", id: "facilities" },
                { name: "Our Courses", id: "courses" },
                { name: "Faculty Members", id: "teachers" },
                { name: "Official Notices", id: "notices" },
                { name: "Help Desk FAQ", id: "faq" }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleScrollToSection(item.id)}
                    className="hover:text-green-400 cursor-pointer transition-colors"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Bulletins (Col-2.5) */}
          <div className="md:col-span-2.5 space-y-4">
            <h4 className="font-display font-bold text-white text-sm tracking-wide uppercase">
              Admissions Desk
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <span className="block font-bold text-white">Fall Term Openings</span>
                <span>Applications close September 1st</span>
              </li>
              <li>
                <span className="block font-bold text-white">Assessment Chats</span>
                <span>Organized on phased schedules</span>
              </li>
              <li>
                <span className="block font-bold text-white">Registrar Helpline</span>
                <span>admissions@apexacademy.edu</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter Box (Col-3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-white text-sm tracking-wide uppercase">
              School Newsletter
            </h4>
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              Subscribe to receive weekly notices, academic routings, sports final results, and PTA schedules direct in your inbox.
            </p>

            {newsletterSuccess ? (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-green-950/40 border border-green-900/60 text-green-400 text-xs font-semibold animate-fade-in">
                <CheckCircle2 className="h-4 w-4" />
                <span>Successfully Subscribed!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="parent@email.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-lg text-xs bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-green-500 border border-slate-700"
                />
                <button
                  type="submit"
                  className="p-2.5 rounded-lg bg-green-600 hover:bg-green-500 text-white transition-colors cursor-pointer"
                  title="Subscribe"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Lower footer copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <p>© 2026 Apex Academy. All Rights Reserved. Accredited Secondary School.</p>
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="h-3 w-3 text-red-500 fill-red-500 animate-pulse" />
            <span>in Boston, MA</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
