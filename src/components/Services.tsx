import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Sparkles, 
  Shield, 
  Scissors, 
  Activity, 
  Crown, 
  Smile, 
  Layers, 
  Heart, 
  Sun, 
  ShieldCheck, 
  Anchor, 
  HeartPulse, 
  Scan, 
  Star,
  ArrowRight
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  category: 'General' | 'Cosmetic' | 'Orthodontics' | 'Restorative' | 'Surgery' | 'Pediatric';
  price: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export function Services() {
  const [activeCategory, setActiveCategory] = useState<string>('All Services');

  const categories = [
    'All Services',
    'General',
    'Cosmetic',
    'Orthodontics',
    'Restorative',
    'Surgery',
    'Pediatric'
  ];

  const services: ServiceItem[] = [
    {
      id: 'general-dentistry',
      title: 'General Dentistry',
      category: 'General',
      price: 'From 500 ETB',
      description: 'From routine checkups to advanced implants and smile design, our specialists deliver comprehensive, comfortable care for the whole family.',
      icon: Stethoscope
    },
    {
      id: 'dental-cleaning',
      title: 'Dental Cleaning (Scaling & Polishing)',
      category: 'General',
      price: 'From 800 ETB',
      description: 'Professional cleaning that removes plaque, tartar, and stains, leaving your teeth cleaner, brighter, and healthier while helping prevent gum disease.',
      icon: Sparkles
    },
    {
      id: 'tooth-filling',
      title: 'Tooth Filling',
      category: 'Restorative',
      price: 'From 600 ETB',
      description: 'Restore damaged or decayed teeth with durable, natural-looking fillings that protect your teeth and restore their function.',
      icon: Shield
    },
    {
      id: 'tooth-extraction',
      title: 'Tooth Extraction',
      category: 'Surgery',
      price: 'From 700 ETB',
      description: 'When a tooth cannot be saved, we perform safe and comfortable extractions to relieve pain and protect your oral health.',
      icon: Scissors
    },
    {
      id: 'root-canal',
      title: 'Root Canal Treatment',
      category: 'Restorative',
      price: 'From 1,500 ETB',
      description: 'We treat infected or damaged tooth pulp to eliminate pain, save your natural tooth, and restore its function.',
      icon: Activity
    },
    {
      id: 'crowns-bridges',
      title: 'Dental Crowns & Bridges',
      category: 'Restorative',
      price: 'From 2,500 ETB',
      description: 'Restore damaged or missing teeth with high-quality crowns and bridges that improve strength, function, and appearance.',
      icon: Crown
    },
    {
      id: 'dentures',
      title: 'Rigid & Flexible Dentures',
      category: 'Restorative',
      price: 'From 3,000 ETB',
      description: 'Comfortable full and partial dentures designed to restore your smile, speech, and chewing ability with a natural appearance.',
      icon: Smile
    },
    {
      id: 'orthodontics',
      title: 'Orthodontics (Braces & Aligners)',
      category: 'Orthodontics',
      price: 'Custom Quote',
      description: 'Straighten crowded, spaced, or misaligned teeth using modern braces and clear aligners for a confident smile.',
      icon: Layers
    },
    {
      id: 'pediatric',
      title: 'Pediatric Dentistry',
      category: 'Pediatric',
      price: 'From 500 ETB',
      description: 'Gentle, child-friendly dental care focused on prevention, early treatment, and creating positive experiences for children.',
      icon: Heart
    },
    {
      id: 'cosmetic-whitening',
      title: 'Cosmetic Dentistry & Whitening',
      category: 'Cosmetic',
      price: 'From 1,200 ETB',
      description: 'Enhance your smile with professional whitening, veneers, and cosmetic treatments designed to improve appearance and confidence.',
      icon: Sun
    },
    {
      id: 'gum-disease',
      title: 'Gum Disease Treatment',
      category: 'General',
      price: 'From 900 ETB',
      description: 'Advanced diagnosis and treatment of gum infections to restore healthy gums, prevent tooth loss, and improve oral health.',
      icon: ShieldCheck
    },
    {
      id: 'dental-implants',
      title: 'Dental Implants',
      category: 'Restorative',
      price: 'From 12,000 ETB',
      description: 'Replace missing teeth with durable dental implants that function and feel like natural teeth for long-lasting results.',
      icon: Anchor
    },
    {
      id: 'tmj-treatment',
      title: 'TMJ Treatment (Jaw Joint Therapy)',
      category: 'General',
      price: 'From 1,000 ETB',
      description: 'Diagnosis and treatment of jaw pain, clicking, headaches, and bite problems to improve comfort and jaw movement.',
      icon: HeartPulse
    },
    {
      id: 'oral-surgery',
      title: 'Oral Surgery & Disimpaction',
      category: 'Surgery',
      price: 'From 1,800 ETB',
      description: 'Minor oral surgical procedures including impacted tooth removal and other treatments performed with patient comfort in mind.',
      icon: Scissors
    },
    {
      id: 'panoramic-xray',
      title: 'Digital Panoramic X-Ray',
      category: 'General',
      price: 'From 600 ETB',
      description: 'Advanced digital panoramic imaging provides clear, detailed images for accurate diagnosis and treatment planning.',
      icon: Scan
    },
    {
      id: 'hollywood-smile',
      title: 'Hollywood Smile',
      category: 'Cosmetic',
      price: 'Custom Quote',
      description: 'Transform your smile with customized cosmetic treatments including veneers, crowns, whitening, and complete smile makeovers.',
      icon: Star
    }
  ];

  const filteredServices = activeCategory === 'All Services' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  const handleBookService = (serviceTitle: string) => {
    window.dispatchEvent(new CustomEvent('open-booking-modal', {
      detail: { service: serviceTitle }
    }));
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#f0f9ff]/90 dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative ambient background blur elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-sky-200/40 dark:bg-sky-950/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-[#0284c7] font-bold tracking-widest uppercase text-xs md:text-sm mb-3 block">
            OUR SERVICES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white leading-tight mb-4">
            Complete dental care under one roof
          </h2>
          <p className="text-slate-600 dark:text-slate-300 font-light text-base md:text-lg leading-relaxed">
            From routine checkups to advanced implants and smile design, our specialists deliver comprehensive, comfortable care for the whole family.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12 sm:mb-16">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#1D9BF0] via-[#2563EB] to-[#3B82F6] text-white shadow-lg shadow-sky-500/30 scale-105'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-[#1D9BF0] dark:hover:border-sky-500 hover:text-[#1D9BF0]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredServices.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.3) }}
                className="card-luxury p-7 sm:p-8 flex flex-col justify-between h-full group border border-slate-200/80 dark:border-slate-800 gpu-accelerated"
              >
                <div>
                  {/* Top Gradient Icon Badge */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1D9BF0] to-[#60A5FA] text-white flex items-center justify-center mb-6 shadow-md shadow-sky-500/25 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent size={24} />
                  </div>

                  {/* Title & Price */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-xl font-serif font-bold text-[#0F172A] dark:text-white group-hover:text-[#1D9BF0] dark:group-hover:text-sky-400 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <span className="inline-block px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/80 border border-sky-200/60 dark:border-sky-800/60 text-xs font-bold text-[#1D9BF0] dark:text-sky-300 mb-4">
                    {service.price}
                  </span>

                  {/* Description */}
                  <p className="text-slate-600 dark:text-slate-300 text-sm font-normal leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Book Action Link */}
                <button
                  type="button"
                  onClick={() => handleBookService(service.title)}
                  className="inline-flex items-center gap-2 text-[#1D9BF0] dark:text-sky-400 hover:text-[#1E40AF] font-bold text-sm transition-all group-hover:translate-x-1 pt-2 border-t border-slate-100 dark:border-slate-800/80"
                >
                  Book this service
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Prominent CTA */}
        <div className="mt-16 text-center">
          <button
            type="button"
            onClick={() => handleBookService('General Checkup')}
            className="inline-flex items-center gap-2.5 bg-[#29A9F5] hover:bg-[#0284c7] text-white font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-0.5 transition-all duration-300 text-base"
          >
            Book an appointment
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
