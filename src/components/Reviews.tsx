import React from 'react';
import { motion } from 'framer-motion';
import { Star, Sparkles, Quote, CheckCircle2 } from 'lucide-react';

export function Reviews() {
  const reviews = [
    {
      id: 1,
      author: "Hanna T.",
      branch: "Sarbet Branch Patient",
      text: "The best dental experience I've had in Addis. The staff at Sarbet made me feel exceptionally comfortable, and my root canal treatment was completely painless.",
      rating: 5
    },
    {
      id: 2,
      author: "Dawit M.",
      branch: "CMC Branch Patient",
      text: "Extremely professional and spotless, sterile environment. Visited for teeth cleaning and consultation, and the dentist explained every detail with genuine warmth.",
      rating: 5
    },
    {
      id: 3,
      author: "Selamawit B.",
      branch: "Bisrate Gabriel Patient",
      text: "I was very anxious about my wisdom tooth extraction, but the team handled it with such gentle care. Highly recommend Nahom Dental Clinic to anyone seeking gentle dentistry.",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-[#F8FAFC] via-[#EEF6FF] to-[#F8FAFC] dark:from-[#0F172A] dark:via-slate-900 dark:to-[#0F172A] relative overflow-hidden transition-colors duration-300">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1D9BF0]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800/80 text-[#1D9BF0] dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles size={14} />
            Patient Stories
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-[#0F172A] dark:text-white leading-[1.15] mb-6">
            Trusted by <span className="text-gradient-brand">Thousands</span> of Patients
          </h2>
          
          <div className="flex flex-wrap items-center justify-center gap-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 py-3 rounded-full border border-slate-200/80 dark:border-slate-800 shadow-lg">
            <div className="flex text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>
            <div className="w-px h-5 bg-slate-200 dark:bg-slate-700" />
            <span className="text-slate-700 dark:text-slate-200 text-sm font-semibold">
              <strong className="text-[#0F172A] dark:text-white font-extrabold text-base">4.7 / 5.0</strong> Google Verified Rating
            </span>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "200px 0px 200px 0px" }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="card-luxury p-8 flex flex-col justify-between h-full group border border-slate-200/80 dark:border-slate-800 relative gpu-accelerated"
            >
              <div>
                {/* Header Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex text-amber-400 gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={28} className="text-[#1D9BF0]/30 dark:text-sky-400/20 group-hover:text-[#1D9BF0]/60 transition-colors" />
                </div>

                <p className="text-slate-700 dark:text-slate-200 font-normal text-sm sm:text-base leading-relaxed mb-8 italic">
                  "{review.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#1D9BF0] to-[#60A5FA] text-white flex items-center justify-center font-bold font-serif text-lg shadow-md shadow-sky-500/20 flex-shrink-0">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-white text-sm">{review.author}</span>
                    <CheckCircle2 size={14} className="text-[#1D9BF0]" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{review.branch}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}

