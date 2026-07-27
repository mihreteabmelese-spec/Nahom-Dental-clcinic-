import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation as NavIcon, Phone } from 'lucide-react';
import { clinicLocations } from '../types';

export function Locations() {
  const [activeLocation, setActiveLocation] = useState(clinicLocations[0].id);

  return (
    <section id="locations" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-gradient-coral font-bold tracking-widest uppercase text-sm mb-4 block">Our Network</span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary dark:text-white leading-tight mb-6">
            Find a Clinic <span className="text-gradient-coral">Near You</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 font-light max-w-2xl mx-auto text-lg">
            With six premium branches across Addis Ababa, exceptional dental care is always within reach. Select a location below to view details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
            {/* Location Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {clinicLocations.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => setActiveLocation(loc.id)}
                className={`w-full text-left p-5 sm:p-6 rounded-[24px] transition-all duration-300 relative border ${
                  activeLocation === loc.id 
                    ? 'bg-white dark:bg-slate-900 border-[#1D9BF0] shadow-[0_15px_35px_rgba(29,155,240,0.15)] dark:shadow-[0_15px_35px_rgba(29,155,240,0.2)]' 
                    : 'bg-white/60 dark:bg-slate-900/40 border-slate-200/80 dark:border-slate-800 hover:border-[#1D9BF0]/50 hover:bg-white dark:hover:bg-slate-900/80 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className={`text-lg sm:text-xl font-serif font-bold ${activeLocation === loc.id ? 'text-[#0F172A] dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                    {loc.name} Branch
                  </h3>
                  {activeLocation === loc.id && (
                    <motion.div layoutId="activeIndicator" className="w-3 h-3 rounded-full bg-gradient-to-r from-[#1D9BF0] to-[#60A5FA] shadow-md shadow-sky-500/50" />
                  )}
                </div>
                
                <AnimatePresence>
                  {activeLocation === loc.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: 'auto', opacity: 1, marginTop: 10 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-slate-600 dark:text-slate-300 font-normal text-xs sm:text-sm mb-0.5">{loc.addressLine1}</p>
                      <p className="text-slate-500 dark:text-slate-400 font-normal text-xs">{loc.addressLine2}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>

          {/* Location Details / Interactive Card Area */}
          <div className="lg:col-span-7">
            <div className="card-luxury p-8 sm:p-10 h-full min-h-[480px] flex flex-col justify-center relative overflow-hidden border border-slate-200/80 dark:border-slate-800">
              
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#1D9BF0]/10 rounded-full blur-3xl pointer-events-none" />
              
              <AnimatePresence mode="wait">
                {clinicLocations.map((loc) => loc.id === activeLocation && (
                  <motion.div
                    key={loc.id}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="flex-1 flex flex-col items-center justify-center text-center relative z-10 gpu-accelerated"
                  >
                    <div className="w-20 h-20 bg-gradient-to-br from-[#1D9BF0] to-[#60A5FA] text-white rounded-3xl flex items-center justify-center mb-8 shadow-lg shadow-sky-500/30">
                      <MapPin size={36} />
                    </div>
                    
                    <h3 className="text-3xl font-serif font-extrabold text-[#0F172A] dark:text-white mb-3">
                      Nahom {loc.name} Branch
                    </h3>
                    
                    <div className="space-y-1 mb-8 text-slate-600 dark:text-slate-300 text-base sm:text-lg">
                      <p className="font-semibold">{loc.addressLine1}</p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">{loc.addressLine2}</p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm font-bold">Addis Ababa, Ethiopia</p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          window.dispatchEvent(new CustomEvent('open-booking-modal', {
                            detail: { location: loc.name }
                          }));
                        }}
                        className="bg-gradient-to-r from-[#1D9BF0] via-[#2563EB] to-[#3B82F6] hover:from-[#1E40AF] hover:to-[#1D9BF0] text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg shadow-sky-500/25 hover:shadow-xl hover:scale-[1.02] text-sm"
                      >
                        Book Appointment Here
                      </button>
                      <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Nahom Dental Clinic ${loc.name}, ${loc.addressLine1}, Addis Ababa, Ethiopia`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0F172A] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 font-bold px-7 py-3.5 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-sm text-sm"
                      >
                        <NavIcon size={18} className="text-[#1D9BF0]" />
                        Get Directions
                      </a>
                    </div>
                    
                    <p className="mt-8 text-xs text-slate-400 dark:text-slate-500 font-medium">
                      * Opens Google Maps for direct turn-by-turn navigation to {loc.name} clinic.
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
