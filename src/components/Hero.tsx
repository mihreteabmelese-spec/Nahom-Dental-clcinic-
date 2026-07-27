import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Award, MapPin, Users, ShieldCheck, ArrowRight } from 'lucide-react';

const dentistCareImg = "/src/assets/images/dentist_patient_care_1785145053169.jpg";
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2000&q=80";

const initialImages = [
  dentistCareImg,
  FALLBACK_IMAGE,
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=2000&q=80"
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [images, setImages] = useState(initialImages);
  
  useEffect(() => {
    const img = new Image();
    img.src = images[0];
  }, [images]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [images.length]);

  const openBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);

  const handleImageError = (index: number) => {
    setImages((prevImages) => {
      const updated = [...prevImages];
      updated[index] = FALLBACK_IMAGE;
      return updated;
    });
  };

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-start overflow-hidden bg-[#0F172A]">
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false}>
          <motion.img
            key={currentSlide}
            src={images[currentSlide]}
            alt={`Nahom Dental Clinic Slide ${currentSlide + 1}`}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            onError={() => handleImageError(currentSlide)}
            className="w-full h-full object-cover object-center gpu-accelerated"
            referrerPolicy="no-referrer"
            loading={currentSlide === 0 ? "eager" : "lazy"}
            decoding="async"
            // @ts-ignore
            fetchPriority={currentSlide === 0 ? "high" : "low"}
          />
        </AnimatePresence>
        
        {/* Dark Vignette Overlay for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-[#0F172A]/40" />
      </div>

      {/* Clean Hero Content (Matching Attached Reference Image) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-44 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <span className="text-[#1D9BF0] font-bold tracking-widest text-xs sm:text-sm mb-2 block uppercase drop-shadow-sm">
            Nahom Dental Clinic
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-white font-extrabold leading-tight mb-3 tracking-wide drop-shadow-md">
            NAHOM DENTAL CLINICS
          </h1>

          <p className="text-slate-200 tracking-widest text-xs sm:text-sm font-semibold mb-8 uppercase opacity-90 drop-shadow-sm">
            Quality Dental Care Since 1992 E.C.
          </p>

          <button 
            onClick={openBooking}
            className="w-full sm:w-auto bg-gradient-to-r from-[#1D9BF0] via-[#2563EB] to-[#3B82F6] hover:from-[#1E40AF] hover:to-[#1D9BF0] text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 flex items-center justify-center gap-3 text-sm tracking-wide shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 hover:scale-[1.02]"
          >
            <Calendar size={18} className="text-white" />
            Book an Appointment
          </button>
        </motion.div>
      </div>

      {/* Slider Arrow & Dot Navigation at Bottom */}
      <div className="absolute bottom-8 left-0 right-0 z-10 px-4 sm:px-8 flex items-center justify-between pointer-events-none">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between pointer-events-auto">
          {/* Arrow Left */}
          <button 
            onClick={prevSlide}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 hover:border-sky-400/50 text-white flex items-center justify-center transition-all hidden sm:flex hover:scale-105"
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Slide Indicator Dots */}
          <div className="flex gap-2.5 absolute left-1/2 -translate-x-1/2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all duration-500 shadow-sm ${
                  idx === currentSlide ? 'bg-gradient-to-r from-[#1D9BF0] to-[#60A5FA] w-8' : 'bg-white/40 hover:bg-white/80 w-2'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Arrow Right */}
          <button 
            onClick={nextSlide}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 hover:border-sky-400/50 text-white flex items-center justify-center transition-all hidden sm:flex hover:scale-105"
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}



