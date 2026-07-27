import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Stethoscope, Map, CalendarCheck, Sparkles, ArrowRight } from 'lucide-react';

export function WhyChooseUs() {
  const reasons = [
    {
      icon: <Heart size={22} />,
      title: "Patient-Centered Compassion",
      description: "Your comfort and peace of mind are our highest priorities. We listen carefully, explain options thoroughly, and care genuinely."
    },
    {
      icon: <Stethoscope size={22} />,
      title: "Clinical Excellence",
      description: "Our experienced specialists use modern European & American techniques and premium materials for long-lasting smile health."
    },
    {
      icon: <Map size={22} />,
      title: "6 Convenient Branches",
      description: "With six modern clinics strategically located across Addis Ababa, finding world-class dental care near you is effortless."
    },
    {
      icon: <CalendarCheck size={22} />,
      title: "Seamless Direct Booking",
      description: "Book appointments effortlessly online, by phone, or via WhatsApp with fast confirmation and flexible scheduling."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-gradient-to-b from-[#F8FAFC] via-[#EEF6FF] to-[#F8FAFC] dark:from-[#0F172A] dark:via-slate-900 dark:to-[#0F172A] relative overflow-hidden transition-colors duration-300">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#1D9BF0]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#60A5FA]/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800/80 text-[#1D9BF0] dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles size={14} />
            Why Choose Nahom
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-[#0F172A] dark:text-white leading-[1.15] mb-4">
            Why Nahom Dental is the <span className="text-gradient-brand">Right Choice</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 font-normal text-base sm:text-lg leading-relaxed">
            We don't just treat teeth — we care for people. Our commitment to clinical precision, warm hospitality, and continuous innovation makes us Addis Ababa's most trusted dental clinic since 1992 E.C.
          </p>
        </div>

        {/* Alternating Layout: Left Dental Image, Right Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Beautiful Dental Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "200px 0px 200px 0px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[4/5] rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.12)] border border-white dark:border-slate-800 relative group">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80"
                alt="Nahom Dental Clinic treatment room"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 gpu-accelerated"
                loading="lazy"
                decoding="async"
                width={800}
                height={1000}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/50 dark:border-slate-700/60 shadow-2xl">
                <p className="text-xs font-bold text-[#1D9BF0] dark:text-sky-400 uppercase tracking-wider mb-1">Excellence Guarantee</p>
                <p className="font-bold text-[#0F172A] dark:text-white text-base">Gentle care tailored to your comfort</p>
              </div>
            </div>

            {/* Glowing Accent Ring */}
            <div className="absolute -bottom-6 -left-6 w-64 h-64 bg-[#1D9BF0]/15 rounded-full blur-2xl -z-10" />
          </motion.div>

          {/* Right Column: Premium Feature Cards */}
          <div className="lg:col-span-7 space-y-5">
            {reasons.map((reason, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "200px 0px 200px 0px" }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                className="card-luxury p-6 sm:p-7 flex items-start gap-5 group border border-slate-200/80 dark:border-slate-800 gpu-accelerated"
              >
                {/* Gradient Icon Badge */}
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1D9BF0] to-[#60A5FA] text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-sky-500/25 group-hover:scale-110 transition-transform duration-300 mt-1">
                  {reason.icon}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-serif font-bold text-[#0F172A] dark:text-white mb-1.5 group-hover:text-[#1D9BF0] dark:group-hover:text-sky-400 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 font-normal text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}

            <div className="pt-4">
              <button 
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new CustomEvent('open-booking-modal'));
                }}
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#1D9BF0] via-[#2563EB] to-[#3B82F6] hover:from-[#1E40AF] hover:to-[#1D9BF0] text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/40 hover:scale-[1.03] text-sm"
              >
                Experience the Nahom Difference
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

