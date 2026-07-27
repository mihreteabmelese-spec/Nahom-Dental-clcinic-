/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { PatientExperience } from './components/PatientExperience';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Team } from './components/Team';
import { Reviews } from './components/Reviews';
import { Locations } from './components/Locations';
import { BookingModal } from './components/BookingModal';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { DeveloperModal } from './components/DeveloperModal';
import { preloadSiteAssets } from './utils/preload';

export default function App() {
  const [isDevModalOpen, setIsDevModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    // Preload background assets for smooth scrolling
    preloadSiteAssets();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-secondary/30 selection:text-primary transition-colors duration-300">
      <Navigation 
        onOpenDeveloperModal={() => setIsDevModalOpen(true)} 
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
      />
      
      <main>
        <Hero />
        <About />
        <Services />
        <PatientExperience />
        <WhyChooseUs />
        <Team />
        <Reviews />
        <Locations />
        <FAQ />
      </main>

      <Footer onOpenDeveloperModal={() => setIsDevModalOpen(true)} />
      
      <FloatingWhatsApp />
      
      <DeveloperModal 
        isOpen={isDevModalOpen} 
        onClose={() => setIsDevModalOpen(false)} 
      />
      <BookingModal />
    </div>
  );
}
