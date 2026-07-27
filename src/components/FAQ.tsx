import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles, HelpCircle } from 'lucide-react';

export function FAQ() {
  const faqs = [
    {
      question: "How can I book an appointment at Nahom Dental Clinic?",
      answer: "You can book an appointment easily through our online booking modal on this website, by calling our direct helpline at 094 114 8668, or by messaging us on WhatsApp at +251 93 761 3650."
    },
    {
      question: "Can I choose which Nahom Dental branch I visit?",
      answer: "Yes, absolutely! We operate 6 premier branches across Addis Ababa (Sarbet, Jemo 1, Bisrate Gabriel, Airport Dental Clinic, CMC, and Gurd Sholla). You can choose your preferred branch during booking."
    },
    {
      question: "How does the online appointment request process work?",
      answer: "Once you submit your preferred branch, service, and contact details, our reception team immediately receives your booking. We will reach out via call or WhatsApp within a few hours to confirm your time slot."
    },
    {
      question: "What should I do in case of an urgent dental emergency?",
      answer: "For emergency dental pain or trauma, please call our direct helpline 094 114 8668 or WhatsApp us immediately. We prioritize emergency walk-ins at our nearest open branch."
    },
    {
      question: "Do you offer consultations for cosmetic dentistry & implants?",
      answer: "Yes, we offer comprehensive cosmetic and implant consultations. Our specialists inspect your oral health, perform digital imaging, and build a tailored treatment plan."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-[#F8FAFC] via-[#EEF6FF] to-[#F8FAFC] dark:from-[#0F172A] dark:via-slate-900 dark:to-[#0F172A] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800/80 text-[#1D9BF0] dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles size={14} />
            Patient Information
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-[#0F172A] dark:text-white leading-[1.15]">
            Frequently Asked <span className="text-gradient-brand">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`rounded-[24px] overflow-hidden transition-all duration-300 border ${
                openIndex === idx 
                  ? 'border-[#1D9BF0] bg-white dark:bg-slate-900 shadow-xl shadow-sky-500/10' 
                  : 'border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-[#1D9BF0]/50 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle size={20} className={openIndex === idx ? 'text-[#1D9BF0]' : 'text-slate-400'} />
                  <span className={`font-serif font-bold text-base sm:text-lg ${openIndex === idx ? 'text-[#0F172A] dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                    {faq.question}
                  </span>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${openIndex === idx ? 'bg-[#1D9BF0] text-white rotate-180 shadow-md shadow-sky-500/30' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                  <ChevronDown size={18} />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 sm:px-8 pb-6 pt-1 text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-sm sm:text-base border-t border-slate-100 dark:border-slate-800/80">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

