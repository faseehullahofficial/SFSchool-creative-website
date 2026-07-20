import React, { useState } from "react";
import { apiService } from "../services/api";
import { BookOpen, Send, CheckCircle2, UserCheck, PhoneCall, Home } from "lucide-react";

export default function Admission() {
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    grade: "Grade 9",
    dob: "",
    address: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.parentName || !formData.email || !formData.phone || !formData.grade) {
      setError("Please fill out all mandatory fields: Student Name, Parent Name, Contact Phone, and Target Grade.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await apiService.submitAdmission(formData);
      setSuccess(true);
      setFormData({
        studentName: "",
        parentName: "",
        email: "",
        phone: "",
        grade: "Grade 9",
        dob: "",
        address: ""
      });
    } catch (err: any) {
      setError(err.response?.data?.error || "Enrollment submission failed. Please verify fields and retry.");
    } finally {
      setLoading(false);
    }
  };

  const grades = [
    "Kindergarten",
    "Grade 1",
    "Grade 2",
    "Grade 3",
    "Grade 4",
    "Grade 5",
    "Grade 6",
    "Grade 7",
    "Grade 8",
    "Grade 9",
    "Grade 10",
    "Grade 11",
    "Grade 12"
  ];

  return (
    <section id="admission" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card */}
        <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 text-white p-8 sm:p-12 mb-12 shadow-xl relative">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full filter blur-2xl"></div>
          
          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-green-100">
              Session 2026 - 2027
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
              Admissions Are Now Open.
            </h2>
            <p className="font-sans text-sm sm:text-base text-green-50 leading-relaxed">
              We welcome applications from motivated students across the globe. Follow our easy 3-step digital application: submit the form, participate in our faculty conversational evaluation, and secure your registration.
            </p>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Instructions checklist (Col-4) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Enrollment Requirements
            </h3>
            
            <div className="space-y-4">
              {[
                { title: "Complete Personal Profiles", desc: "Ensure student birth details and parent contact specifics are entered correctly.", icon: UserCheck },
                { title: "Academic Report History", desc: "Keep report sheets from the previous two academic years ready to present on inquiry.", icon: BookOpen },
                { title: "Schedule Interaction Chat", desc: "On approval of details, you will receive an automated scheduling calendar invite.", icon: PhoneCall },
                { title: "Verify Address Records", desc: "Residential proof might be requested for school bus scheduling clearances.", icon: Home }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="p-2 rounded-lg bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400 h-fit flex-shrink-0">
                    <step.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200">{step.title}</h4>
                    <p className="font-sans text-[11px] text-slate-400 dark:text-slate-400 leading-normal mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Registration Form (Col-8) */}
          <div className="lg:col-span-8 bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {success ? (
              <div className="p-8 text-center space-y-4">
                <div className="p-4 bg-green-100 dark:bg-green-950/40 text-green-600 rounded-full w-fit mx-auto shadow-md">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                  Registration Received Successfully!
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                  The student registration record has been committed to our admissions registrar system. An automated receipt and informational package have been dispatched to your email address.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-500 text-white text-xs font-semibold shadow-md cursor-pointer transition-all"
                >
                  Submit Another Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {error && (
                  <p className="p-3 rounded bg-red-50 text-red-600 text-xs font-semibold">{error}</p>
                )}

                {/* Section title */}
                <span className="font-mono text-[10px] uppercase tracking-wider text-green-600 dark:text-green-400 font-bold block border-b border-slate-200/50 dark:border-slate-800 pb-2">
                  1. Profile Specifications
                </span>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Student Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Alexander Miller"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 dark:text-slate-200"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Parent / Guardian Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="David Miller"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 dark:text-slate-200"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Contact Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="parent@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 dark:text-slate-200"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Mobile Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 012-3456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 dark:text-slate-200"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Target Grade Level *</label>
                    <select
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 dark:text-slate-200"
                    >
                      {grades.map((grade) => (
                        <option key={grade} value={grade}>{grade}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Student Date of Birth</label>
                    <input
                      type="date"
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 dark:text-slate-200"
                    />
                  </div>
                </div>

                {/* Section title */}
                <span className="font-mono text-[10px] uppercase tracking-wider text-green-600 dark:text-green-400 font-bold block border-b border-slate-200/50 dark:border-slate-800 pb-2 pt-4">
                  2. Residential Logistics
                </span>

                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Home Physical Address</label>
                  <textarea
                    rows={2}
                    placeholder="Enter street, apartment, city and postal zip codes..."
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 dark:text-slate-200"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl bg-green-600 hover:bg-green-500 text-white shadow-md disabled:bg-slate-400 cursor-pointer transition-all"
                >
                  <Send className="h-4 w-4" />
                  <span>{loading ? "Registering Application..." : "Submit Registration Request"}</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
