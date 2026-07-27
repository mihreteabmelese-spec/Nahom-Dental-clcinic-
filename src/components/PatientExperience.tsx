import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle, Shield } from 'lucide-react';

export function PatientExperience() {
  return (
    <section id="experience" className="py-24 bg-[#0F172A] text-white relative overflow-hidden">
      {/* Background Radial Glow Blobs */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#1D9BF0]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#60A5FA]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "200px 0px 200px 0px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/80 border border-sky-800/80 text-sky-300 text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles size={14} />
              The Experience
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif leading-[1.15] mb-8">
              Redefining <span className="text-gradient-brand">Comfort</span> <br />in Dental Care.
            </h2>

            <div className="space-y-6 text-slate-300 font-normal leading-relaxed text-base sm:text-lg mb-10">
              <p>
                We understand that visiting the dentist can cause anxiety for many. That is why we have intentionally designed our clinic suites to feel serene, welcoming, and entirely focused on your peace of mind.
              </p>
              <p>
                From the moment you arrive, you are treated as a honored guest. Our attentive staff, soothing private operatories, and gentle clinical approach ensure a painless, positive dental journey.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-start gap-3">
                <CheckCircle size={20} className="text-[#1D9BF0] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Painless Dentistry</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Gentle techniques & local anesthesia</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-start gap-3">
                <Shield size={20} className="text-[#1D9BF0] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Sterile Environment</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Hospital-grade sterilization protocols</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800/90 border border-slate-700/80 shadow-2xl">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1D9BF0] to-[#60A5FA] flex items-center justify-center text-white font-bold font-serif text-2xl shadow-md shadow-sky-500/30">
                N
              </div>
              <div>
                <p className="text-white font-serif font-bold text-lg">The Nahom Distinction</p>
                <p className="text-sky-300 text-xs font-semibold">Excellence, precision, & genuine empathy</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "200px 0px 200px 0px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 order-1 lg:order-2 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="w-full h-[340px] rounded-[28px] overflow-hidden border border-slate-700/80 shadow-2xl group">
                <img 
                  src="https://res.cloudinary.com/v84tts3j/image/upload/v1785190866/download_10_wcuc40.jpg" 
                  alt="State of the art dental treatment suite"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 gpu-accelerated"
                  loading="lazy"
                  decoding="async"
                  width={400}
                  height={500}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full h-[340px] rounded-[28px] mt-10 overflow-hidden border border-slate-700/80 shadow-2xl group">
                <img 
                  src="https://res.cloudinary.com/v84tts3j/image/upload/v1785191283/tooth_colfrj.jpg" 
                  alt="Advanced digital dentistry technology"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 gpu-accelerated"
                  loading="lazy"
                  decoding="async"
                  width={400}
                  height={500}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

