import React from 'react';
import { MapPin, Phone, Mail, MessageCircle, ArrowRight, ExternalLink, Users } from 'lucide-react';
import { clinicLocations } from '../types';

interface FooterProps {
  onOpenDeveloperModal: () => void;
}

export function Footer({ onOpenDeveloperModal }: FooterProps) {
  const handleNavScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', href);
    }
  };

  const handleBookClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  return (
    <footer id="contact" className="bg-slate-900 text-white pt-20 pb-8 border-t border-slate-800 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-950/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* Column 1: Clinic Branding (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-gradient-to-br from-[#0284c7] via-[#29A9F5] to-[#38bdf8] rounded-2xl flex items-center justify-center text-white font-serif font-bold text-2xl shadow-md shadow-sky-500/20">
                N
              </div>
              <div className="flex flex-col text-white">
                <span className="font-serif font-bold leading-tight text-xl">Nahom</span>
                <span className="text-[11px] tracking-widest uppercase text-sky-400 font-semibold">Special Higher Dental Clinic</span>
              </div>
            </div>

            <p className="text-slate-300 font-light text-sm leading-relaxed max-w-sm pt-2">
              Comprehensive, world-class dental care across six modern branches in Addis Ababa. Delivering healthy, confident smiles with compassionate specialists.
            </p>

            <div className="inline-block px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700/80 text-sky-300 font-semibold text-xs tracking-wide">
              ✨ Nahom Dental Clinics since 1992 E.C.
            </div>
          </div>

          {/* Column 2: Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white tracking-wide border-b border-slate-800 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-3 text-slate-300 text-sm font-light">
              <li>
                <a href="#about" onClick={(e) => handleNavScroll(e, '#about')} className="hover:text-sky-400 transition-colors flex items-center gap-1.5">
                  About the Clinic
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavScroll(e, '#services')} className="hover:text-sky-400 transition-colors flex items-center gap-1.5">
                  Dental Services
                </a>
              </li>
              <li>
                <a href="#team" onClick={(e) => handleNavScroll(e, '#team')} className="hover:text-sky-400 transition-colors flex items-center gap-1.5 font-medium text-sky-300">
                  <Users size={14} className="text-[#29A9F5]" /> Meet Our Team
                </a>
              </li>
              <li>
                <a href="#locations" onClick={(e) => handleNavScroll(e, '#locations')} className="hover:text-sky-400 transition-colors flex items-center gap-1.5">
                  Find a Clinic
                </a>
              </li>
              <li>
                <a href="#faq" onClick={(e) => handleNavScroll(e, '#faq')} className="hover:text-sky-400 transition-colors flex items-center gap-1.5">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <button type="button" onClick={handleBookClick} className="hover:text-sky-400 transition-colors text-left flex items-center gap-1.5 text-sky-400 font-semibold pt-1">
                  Book Appointment <ArrowRight size={14} />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Us (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white tracking-wide border-b border-slate-800 pb-2">
              Contact Us
            </h4>

            <div className="space-y-2 text-sm text-slate-300 font-light">
              <p className="font-semibold text-white">Nahom Special Higher Dental Clinic</p>
              <p className="text-xs text-slate-400 flex items-center gap-1">
                <MapPin size={14} className="text-[#29A9F5] flex-shrink-0" />
                Multiple Locations Across Addis Ababa
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2.5 text-slate-300 text-sm">
                <Phone size={16} className="text-[#29A9F5] flex-shrink-0" />
                <span>Phone: <a href="tel:0941148668" className="font-bold text-white hover:text-sky-400 transition-colors">094 114 8668</a></span>
              </div>

              <div className="flex items-center gap-2.5 text-slate-300 text-sm">
                <MessageCircle size={16} className="text-emerald-400 flex-shrink-0" />
                <span>WhatsApp: <a href="https://wa.me/251937613650" target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-300 hover:text-emerald-200 transition-colors">+251 93 761 3650</a></span>
              </div>

              <div className="flex items-center gap-2.5 text-slate-300 text-sm">
                <Mail size={16} className="text-[#29A9F5] flex-shrink-0" />
                <span>Email: <a href="mailto:info@nahomdental.com" className="font-medium text-slate-200 hover:text-sky-400 transition-colors">info@nahomdental.com</a></span>
              </div>
            </div>

            {/* Elegant Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-3">
              <a
                href="tel:0941148668"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-all hover:border-sky-400 min-h-[40px]"
              >
                <Phone size={14} className="text-[#29A9F5]" />
                Call Us
              </a>

              <a
                href="https://wa.me/251937613650"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 text-xs font-semibold border border-emerald-800/80 transition-all min-h-[40px]"
              >
                <MessageCircle size={14} className="text-emerald-400" />
                WhatsApp
              </a>

              <a
                href="mailto:info@nahomdental.com"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-all hover:border-sky-400 min-h-[40px]"
              >
                <Mail size={14} className="text-[#29A9F5]" />
                Email Us
              </a>

              <a
                href="#locations"
                onClick={(e) => handleNavScroll(e, '#locations')}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-sky-950/60 hover:bg-sky-900/80 text-sky-300 text-xs font-semibold border border-sky-800/80 transition-all min-h-[40px]"
              >
                <MapPin size={14} className="text-[#29A9F5]" />
                Find a Clinic
              </a>
            </div>
          </div>

          {/* Column 4: Visit Our Social Media (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white tracking-wide border-b border-slate-800 pb-2">
              Visit Our Social Media
            </h4>

            <p className="text-xs text-slate-400 font-light">
              Follow our official channels for oral health tips, patient transformations, and clinic updates.
            </p>

            <div className="space-y-3 pt-1">
              {/* Instagram */}
              <a 
                href="https://www.instagram.com/nahom.clinic/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/80 hover:bg-gradient-to-r hover:from-pink-600/30 hover:to-purple-600/30 border border-slate-700/70 hover:border-pink-500/50 transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-md flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white group-hover:text-pink-300 transition-colors">Instagram</span>
                    <ExternalLink size={13} className="text-slate-500 group-hover:text-pink-300 transition-colors" />
                  </div>
                  <span className="text-xs text-slate-400">@nahom.clinic</span>
                </div>
              </a>

              {/* Facebook */}
              <a 
                href="https://web.facebook.com/nahom.clinic/?_rdc=1&_rdr#" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/80 hover:bg-gradient-to-r hover:from-blue-600/30 hover:to-sky-600/30 border border-slate-700/70 hover:border-blue-500/50 transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-[#1877F2] flex items-center justify-center text-white shadow-md flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">Facebook</span>
                    <ExternalLink size={13} className="text-slate-500 group-hover:text-blue-300 transition-colors" />
                  </div>
                  <span className="text-xs text-slate-400">Nahom Dental Clinic</span>
                </div>
              </a>

              {/* Threads */}
              <a 
                href="https://www.threads.com/@nahom.clinic?xmt=AQG0nJ2p-tJhfqoCljcbjykSQ2EB6_tXe6kuj_CmoLIrblQ" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700/70 hover:border-slate-500 transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-700 flex items-center justify-center text-white font-bold text-base flex-shrink-0">
                  @
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">Threads</span>
                    <ExternalLink size={13} className="text-slate-500 group-hover:text-sky-300 transition-colors" />
                  </div>
                  <span className="text-xs text-slate-400">@nahom.clinic</span>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Branches Quick Bar */}
        <div className="py-6 border-t border-slate-800/80 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
            <span className="font-semibold text-slate-300 uppercase tracking-wider">Addis Ababa Branches:</span>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {clinicLocations.map((loc) => (
                <a
                  key={loc.id}
                  href="#locations"
                  onClick={(e) => handleNavScroll(e, '#locations')}
                  className="hover:text-sky-400 transition-colors"
                >
                  📍 {loc.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-xs font-light text-center md:text-left">
            &copy; {new Date().getFullYear()} Nahom Special Higher Dental Clinic. All rights reserved.
          </p>
          
          <div className="text-slate-400 text-xs font-light flex items-center gap-1">
            Website developed by 
            <button 
              type="button"
              onClick={onOpenDeveloperModal} 
              className="text-[#F59E0B] font-bold hover:text-amber-400 transition-colors ml-1"
            >
              Mihreteab
            </button> 
            from 
            <a 
              href="https://horizonweb.horizonweb.workers.dev/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#F59E0B] font-bold hover:text-amber-400 transition-colors ml-1"
            >
              Horizon Development
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
