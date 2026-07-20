import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const list: FAQItem[] = [
    {
      question: "What is the teacher-to-student ratio at Apex Academy?",
      answer: "We maintain a highly personalized teacher-to-student ratio of 1:15. This allows our expert faculty members to focus on individual learning rates, provide tailored counseling, and coordinate custom assignments."
    },
    {
      question: "What curriculum framework does the academy follow?",
      answer: "We follow an internationally recognized STEM and Humanities curriculum, incorporating state national standards with advanced robotics, computational science, classical literature, and simulation debates."
    },
    {
      question: "Are school bus transportation facilities available?",
      answer: "Yes, we run a secure fleet of modern, air-conditioned school buses equipped with smart GPS trackers, CCTV cameras, and licensed female conductors, covering all major neighborhoods in the metropolitan area."
    },
    {
      question: "How does the admission procedure and evaluation work?",
      answer: "The process is straightforward: submit the online admission form in our portal, upload past records, and schedule a basic academic evaluation and parent interactive conversation. Decisions are conveyed within 5 business days."
    },
    {
      question: "Does the school offer athletic scholarships and financial aids?",
      answer: "Absolutely. We award competitive academic scholarships to exceptional students and need-based financial aids to deserving families. Application forms can be requested directly from our registrar's desk."
    }
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="font-mono text-xs font-bold uppercase text-green-600 dark:text-green-400 tracking-widest">
            Support Desk
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions.
          </h2>
          <p className="font-sans text-sm text-slate-500 dark:text-slate-400">
            Find immediate answers regarding academic sessions, schedules, transport fees, scholarships, and enrollment.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {list.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800 overflow-hidden shadow-sm transition-all"
              >
                {/* Header Toggle Row */}
                <button
                  id={`faq-toggle-${idx}`}
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-5 text-left gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3 text-slate-800 dark:text-slate-200">
                    <HelpCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="font-display font-semibold text-sm sm:text-base leading-snug">
                      {item.question}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-lg bg-slate-100 dark:bg-slate-850 text-slate-400 transform transition-transform duration-300 ${isOpen ? "rotate-180 text-green-500" : ""}`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Collapsible Answer block */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-60 border-t border-slate-100 dark:border-slate-850" : "max-h-0"
                  }`}
                >
                  <div className="p-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans bg-slate-50/30 dark:bg-slate-950/10">
                    {item.answer}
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
