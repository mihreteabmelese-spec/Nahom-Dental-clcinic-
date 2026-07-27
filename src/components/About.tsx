import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Clock, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: <Clock className="w-6 h-6 text-white" />,
      title: "Since 1992 E.C.",
      description: "Over decades of trusted dental excellence, compassionate service, and patient confidence."
    },
    {
      icon: <MapPin className="w-6 h-6 text-white" />,
      title: "6 Modern Clinics",
      description: "Conveniently located specialized branches across key locations in Addis Ababa."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-white" />,
      title: "Premium Care",
      description: "State-of-the-art dental technology in a relaxing, sterile, and luxurious atmosphere."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#F8FAFC] via-[#EEF6FF] to-[#F8FAFC] dark:from-[#0F172A] dark:via-slate-900 dark:to-[#0F172A] relative overflow-hidden transition-colors duration-300">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1D9BF0]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#60A5FA]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Trust Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "200px 0px 200px 0px" }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="card-luxury p-8 flex flex-col items-center text-center group gpu-accelerated"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1D9BF0] to-[#60A5FA] flex items-center justify-center mb-6 shadow-md shadow-sky-500/25 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="font-serif font-bold text-xl text-[#0F172A] dark:text-white mb-3">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* About Heritage Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "200px 0px 200px 0px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative"
          >
            <div className="aspect-[4/5] rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.12)] border border-white/60 dark:border-slate-800 relative group">
              <img 
                src="https://res.cloudinary.com/v84tts3j/image/upload/v1785190472/DENTAL_2_ejpi1b.png" 
                alt="Nahom Dental Clinic consultation"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 gpu-accelerated"
                loading="eager"
                decoding="async"
                width={800}
                height={1000}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent opacity-60" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/40 dark:border-slate-700/50 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1D9BF0] to-[#60A5FA] flex items-center justify-center text-white font-bold">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-[#0F172A] dark:text-white text-sm">34+ Years of Patient Care</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Serving Addis Ababa families since 1992 E.C.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing Backdrop Element */}
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gradient-to-br from-sky-400/20 to-blue-600/20 rounded-[32px] -z-10 hidden md:block blur-xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "200px 0px 200px 0px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/60 text-[#1D9BF0] dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-4 w-fit">
              <Sparkles size={14} />
              Our Heritage
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-[#0F172A] dark:text-white leading-[1.15] mb-6">
              A Legacy of <br /><span className="text-gradient-brand">Beautiful Smiles.</span>
            </h2>

            <div className="space-y-5 text-slate-600 dark:text-slate-300 font-normal leading-relaxed text-base sm:text-lg mb-8">
              <p>
                Established in 1992 E.C., Nahom Special Higher Dental Clinic has been at the forefront of providing exceptional dental care in Addis Ababa. We believe that a healthy smile is the foundation of confidence, health, and emotional well-being.
              </p>
              <p>
                Our philosophy combines advanced dental technology with a warm, patient-centered approach. Whether you're visiting for routine preventive check-ups, cosmetic enhancements, or complex restorative procedures, our team ensures your complete comfort at every step.
              </p>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-3 text-sm font-semibold text-[#0F172A] dark:text-slate-200">
                <CheckCircle2 size={18} className="text-[#1D9BF0]" />
                Full-spectrum restorative & cosmetic dental treatments
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-[#0F172A] dark:text-slate-200">
                <CheckCircle2 size={18} className="text-[#1D9BF0]" />
                Advanced painless sterilization & modern imaging
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-[#0F172A] dark:text-slate-200">
                <CheckCircle2 size={18} className="text-[#1D9BF0]" />
                Dedicated specialist team across 6 convenient branches
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

