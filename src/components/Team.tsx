import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Sparkles, Award } from 'lucide-react';

export function Team() {
  const teamMembers = [
    {
      id: 1,
      name: "Dr. Mihreteab & Specialists",
      role: "Lead Dental Surgeon & Founders",
      bio: "Decades of dedicated clinical leadership, setting national standards in restorative and general dentistry.",
      imageUrl: "" 
    },
    {
      id: 2,
      name: "Dr. Senior Orthodontist",
      role: "Orthodontics & Invisalign Specialist",
      bio: "Dedicated to crafting symmetrical, healthy, and beautiful smiles using modern aligners and braces.",
      imageUrl: ""
    },
    {
      id: 3,
      name: "Dr. Maxillofacial Surgeon",
      role: "Oral & Implant Surgeon",
      bio: "Expert in delicate surgical extractions, dental implants, and jaw reconstruction with maximum comfort.",
      imageUrl: ""
    },
    {
      id: 4,
      name: "Dr. Pediatric Dental Specialist",
      role: "Pediatric Dentistry Director",
      bio: "Fostering positive, fear-free experiences for children while instilling healthy oral hygiene habits.",
      imageUrl: ""
    }
  ];

  return (
    <section id="team" className="py-24 bg-gradient-to-b from-[#F8FAFC] via-[#EEF6FF] to-[#F8FAFC] dark:from-[#0F172A] dark:via-slate-900 dark:to-[#0F172A] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800/80 text-[#1D9BF0] dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles size={14} />
              Our Specialist Team
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-[#0F172A] dark:text-white leading-[1.15]">
              Meet the Experts Behind Your <span className="text-gradient-brand">Smile</span>
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 font-normal max-w-md text-base leading-relaxed">
            Our team of highly qualified dental surgeons and specialists deliver personal care, advanced techniques, and heartfelt compassion.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, idx) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "200px 0px 200px 0px" }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="card-luxury p-6 flex flex-col justify-between h-full group border border-slate-200/80 dark:border-slate-800 gpu-accelerated"
            >
              <div>
                {/* Avatar container */}
                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-sky-100/60 dark:from-slate-800 dark:to-sky-950/40 mb-6 relative flex items-center justify-center border border-slate-200/60 dark:border-slate-700/60 shadow-inner group-hover:scale-[1.02] transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1D9BF0] to-[#60A5FA] text-white flex items-center justify-center shadow-md shadow-sky-500/30 group-hover:rotate-6 transition-transform">
                    <UserCheck size={32} />
                  </div>
                  
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/60 dark:border-slate-700/60 text-[10px] font-bold text-[#1D9BF0] dark:text-sky-300 flex items-center gap-1 shadow-sm">
                    <Award size={12} />
                    Verified Specialist
                  </div>
                </div>
                
                <h3 className="text-lg font-serif font-bold text-[#0F172A] dark:text-white mb-1 group-hover:text-[#1D9BF0] dark:group-hover:text-sky-400 transition-colors">
                  {member.name}
                </h3>
                <p className="text-xs font-bold text-[#1D9BF0] dark:text-sky-400 uppercase tracking-wide mb-3">
                  {member.role}
                </p>
                <p className="text-slate-600 dark:text-slate-300 font-normal text-xs leading-relaxed">
                  {member.bio}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>Nahom Specialist Clinic</span>
                <span className="text-[#1D9BF0]">Available</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

