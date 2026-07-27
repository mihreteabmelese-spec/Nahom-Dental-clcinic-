import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavigationProps {
  onOpenDeveloperModal: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export function Navigation({ onOpenDeveloperModal, darkMode = false, onToggleDarkMode }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Experience', href: '#experience' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Doctors', href: '#team' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Locations', href: '#locations' },
    { name: 'FAQ', href: '#faq' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', href);
    }
  };

  const handleBookClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-xl shadow-lg shadow-slate-900/5 border-b border-slate-200/50 dark:border-slate-800/50 py-3.5' 
            : 'bg-gradient-to-b from-slate-950/70 via-slate-950/30 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="#" className="flex items-center gap-2.5 group">
                {/* Logo Badge */}
                <div className="w-10 h-10 bg-gradient-to-br from-[#1D9BF0] via-[#2563EB] to-[#60A5FA] rounded-2xl flex items-center justify-center text-white font-serif font-bold text-xl shadow-md shadow-sky-500/25 group-hover:scale-105 transition-transform duration-300">
                  N
                </div>
                <div className={`flex flex-col ${isScrolled ? 'text-[#0F172A] dark:text-white' : 'text-white'}`}>
                  <span className="font-serif font-bold leading-none text-xl tracking-tight">Nahom</span>
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-[#1D9BF0] dark:text-sky-400">Dental Clinic</span>
                </div>
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-xs xl:text-sm font-semibold transition-colors hover:text-[#1D9BF0] dark:hover:text-sky-400 whitespace-nowrap ${
                    isScrolled ? 'text-slate-700 dark:text-slate-200' : 'text-slate-100 drop-shadow-sm'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              
              <button 
                onClick={onOpenDeveloperModal}
                className={`text-xs font-semibold tracking-wide transition-colors opacity-70 hover:opacity-100 hover:text-[#1D9BF0] dark:hover:text-sky-400 whitespace-nowrap ${
                  isScrolled ? 'text-slate-500 dark:text-slate-400' : 'text-slate-300 drop-shadow-sm'
                }`}
              >
                Developer
              </button>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Dark Mode Toggle Button */}
              {onToggleDarkMode && (
                <button
                  onClick={onToggleDarkMode}
                  aria-label="Toggle theme"
                  title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  className={`p-2.5 rounded-full transition-all duration-300 flex items-center justify-center ${
                    isScrolled 
                      ? 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-400' 
                      : 'bg-white/10 hover:bg-white/20 backdrop-blur-md text-white dark:text-amber-400 border border-white/20'
                  }`}
                >
                  {darkMode ? (
                    <Sun size={18} className="text-amber-400 fill-amber-400/20" />
                  ) : (
                    <Moon size={18} className="text-slate-700" />
                  )}
                </button>
              )}

              <button 
                onClick={handleBookClick}
                className="bg-gradient-to-r from-[#1D9BF0] via-[#2563EB] to-[#3B82F6] hover:from-[#1E40AF] hover:to-[#1D9BF0] text-white font-bold px-6 py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 text-sm shadow-md shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/40 hover:scale-[1.03]"
              >
                <Calendar size={16} />
                Book Appointment
              </button>
            </div>

            {/* Mobile Actions (Toggle + Menu Button) */}
            <div className="lg:hidden flex items-center gap-3">
              {onToggleDarkMode && (
                <button
                  onClick={onToggleDarkMode}
                  aria-label="Toggle theme"
                  className={`p-2 rounded-full transition-all ${
                    isScrolled 
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-400' 
                      : 'bg-white/10 text-white dark:text-amber-400 backdrop-blur-md border border-white/20'
                  }`}
                >
                  {darkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
                </button>
              )}

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 transition-colors ${
                  isScrolled ? 'text-primary dark:text-white' : 'text-white'
                }`}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white dark:bg-slate-900 pt-24 px-6 flex flex-col lg:hidden text-slate-900 dark:text-slate-100"
          >
            <nav className="flex flex-col gap-4 text-center my-auto py-6 overflow-y-auto">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xl sm:text-2xl font-serif text-primary dark:text-white hover:text-[#29A9F5] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-slate-100 dark:border-slate-800 my-2" />
              
              {onToggleDarkMode && (
                <button 
                  onClick={onToggleDarkMode}
                  className="flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium text-sm mx-auto"
                >
                  {darkMode ? (
                    <><Sun size={18} className="text-amber-400" /> Switch to Light Mode</>
                  ) : (
                    <><Moon size={18} /> Switch to Dark Mode</>
                  )}
                </button>
              )}

              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenDeveloperModal();
                }}
                className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1"
              >
                Contact Developer
              </button>
            </nav>
            
            <div className="mt-auto pb-12 flex flex-col gap-4">
              <button 
                onClick={handleBookClick}
                className="bg-gradient-to-r from-[#0284c7] via-[#29A9F5] to-[#38bdf8] text-white w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 text-lg shadow-md shadow-cyan-500/20"
              >
                <Calendar size={20} />
                Book Appointment
              </button>
              <a 
                href="tel:0941148668"
                className="bg-slate-100 dark:bg-slate-800 text-primary dark:text-white w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                094 114 8668
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
