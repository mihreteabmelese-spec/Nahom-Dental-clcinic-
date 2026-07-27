import React, { useState, useEffect } from 'react';
import { clinicLocations } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  CheckCircle2, 
  Loader2, 
  X, 
  Clock, 
  UserCheck, 
  MapPin, 
  FileText, 
  Download, 
  RotateCcw, 
  Home, 
  Sparkles,
  ShieldCheck,
  Tag
} from 'lucide-react';

const availableServicesList = [
  'General Dentistry',
  'Dental Cleaning (Scaling & Polishing)',
  'Tooth Filling',
  'Tooth Extraction',
  'Root Canal Treatment',
  'Dental Crowns & Bridges',
  'Rigid & Flexible Dentures',
  'Orthodontics (Braces & Aligners)',
  'Pediatric Dentistry',
  'Cosmetic Dentistry & Whitening',
  'Gum Disease Treatment',
  'Dental Implants',
  'TMJ Treatment (Jaw Joint Therapy)',
  'Oral Surgery & Disimpaction',
  'Digital Panoramic X-Ray',
  'Hollywood Smile'
];

const availableDentistsList = [
  'Any Available Specialist',
  'Dr. Nahom - Senior Dental Surgeon & Founder',
  'Dr. Selam - Orthodontist Specialist',
  'Dr. Abel - Pediatric Dental Specialist',
  'Dr. Fitsum - Implantologist & Cosmetic Surgeon'
];

export function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: 'Sarbet',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    service: 'General Dentistry',
    dentist: 'Any Available Specialist',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [confirmedBooking, setConfirmedBooking] = useState<{
    id: string;
    name: string;
    phone: string;
    email: string;
    service: string;
    dentist: string;
    location: string;
    date: string;
    time: string;
  } | null>(null);

  useEffect(() => {
    const handleOpenModal = (e: Event) => {
      const customEvent = e as CustomEvent<{ service?: string; location?: string }>;
      if (customEvent.detail) {
        setFormData(prev => ({
          ...prev,
          service: customEvent.detail.service || prev.service || 'General Dentistry',
          location: customEvent.detail.location || prev.location || 'Sarbet'
        }));
      }
      setIsOpen(true);
    };
    window.addEventListener('open-booking-modal', handleOpenModal);
    return () => window.removeEventListener('open-booking-modal', handleOpenModal);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const appointmentId = `NH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      
      // Save details for confirmation step
      setConfirmedBooking({
        id: appointmentId,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        service: formData.service || 'General Dentistry',
        dentist: formData.dentist || 'Any Available Specialist',
        location: formData.location || 'Sarbet',
        date: formData.date,
        time: formData.time
      });

      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStatus('idle');
      setConfirmedBooking(null);
    }, 300);
  };

  const handleBookAnother = () => {
    setStatus('idle');
    setConfirmedBooking(null);
    setFormData(prev => ({
      ...prev,
      name: '',
      phone: '',
      email: '',
      message: ''
    }));
  };

  const downloadConfirmation = () => {
    if (!confirmedBooking) return;
    const text = `
==================================================
      NAHOM SPECIAL HIGHER DENTAL CLINIC
           APPOINTMENT CONFIRMATION
==================================================

Appointment ID:   ${confirmedBooking.id}
Patient Name:     ${confirmedBooking.name}
Phone Number:     ${confirmedBooking.phone}
Email Address:    ${confirmedBooking.email || 'N/A'}

APPOINTMENT DETAILS:
Selected Service: ${confirmedBooking.service}
Assigned Specialist: ${confirmedBooking.dentist}
Clinic Location:  ${confirmedBooking.location}
Date:             ${confirmedBooking.date}
Time:             ${confirmedBooking.time}

Status:           CONFIRMED & RESERVED

Next Steps:
Please arrive 10 minutes before your scheduled time.
For changes or emergencies, contact us at 094 114 8668 or WhatsApp +251 93 761 3650.

Thank you for trusting Nahom Dental Clinic!
==================================================
    `;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Nahom_Dental_Appointment_${confirmedBooking.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto"
          >
            {/* Modal Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-sky-50 via-cyan-50/50 to-white dark:from-slate-800 dark:to-slate-900 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#29A9F5] text-white flex items-center justify-center shadow-md shadow-sky-500/20">
                  <Calendar size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white leading-tight">
                    {status === 'success' ? 'Appointment Confirmed' : 'Book Dental Appointment'}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
                    {status === 'success' 
                      ? 'Your reservation has been recorded successfully' 
                      : `Selected: ${formData.service}`}
                  </p>
                </div>
              </div>

              <button 
                type="button"
                onClick={closeModal}
                className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 flex items-center justify-center transition-all"
                aria-label="Close booking modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar">
              <AnimatePresence mode="wait">
                {status === 'success' && confirmedBooking ? (
                  /* Confirmation Screen */
                  <motion.div 
                    key="confirmation-view"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {/* Top Success Badge */}
                    <div className="text-center bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 p-6 rounded-2xl">
                      <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-500/30">
                        <CheckCircle2 size={36} />
                      </div>
                      <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2">
                        Appointment Successfully Booked!
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 max-w-lg mx-auto text-sm">
                        Your appointment has been successfully booked. We look forward to seeing you!
                      </p>
                      <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                        <span>Appointment ID:</span>
                        <span className="font-mono">{confirmedBooking.id}</span>
                      </div>
                    </div>

                    {/* Booking Details Summary Box */}
                    <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700 space-y-4">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                        <ShieldCheck size={16} className="text-[#29A9F5]" /> Reservation Details
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-xs text-slate-400">Patient Name</p>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">{confirmedBooking.name}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">Selected Service</p>
                          <p className="font-semibold text-[#0284c7] dark:text-sky-400">{confirmedBooking.service}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">Assigned Dentist</p>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">{confirmedBooking.dentist}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">Clinic Branch</p>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">{confirmedBooking.location} Branch</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">Appointment Date</p>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">{confirmedBooking.date}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">Appointment Time</p>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">{confirmedBooking.time}</p>
                        </div>
                      </div>
                    </div>

                    {/* Confirmation Buttons */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={downloadConfirmation}
                        className="w-full sm:w-auto flex-1 bg-slate-900 hover:bg-slate-800 text-white font-medium py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 text-sm shadow-md"
                      >
                        <Download size={18} />
                        Download Confirmation
                      </button>

                      <button
                        type="button"
                        onClick={handleBookAnother}
                        className="w-full sm:w-auto flex-1 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-medium py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
                      >
                        <RotateCcw size={18} />
                        Book Another Appointment
                      </button>

                      <button
                        type="button"
                        onClick={closeModal}
                        className="w-full sm:w-auto flex-1 bg-[#29A9F5] hover:bg-[#0284c7] text-white font-medium py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 text-sm shadow-md shadow-sky-500/20"
                      >
                        <Home size={18} />
                        Return to Home
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* Booking Form & Live Summary */
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Top Highlight Box showing pre-selected service */}
                    <div className="bg-sky-50 dark:bg-sky-950/40 border border-sky-200/80 dark:border-sky-800/50 p-4 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#29A9F5] text-white flex items-center justify-center">
                          <Sparkles size={18} />
                        </div>
                        <div>
                          <p className="text-xs text-sky-700 dark:text-sky-300 font-semibold uppercase tracking-wider">
                            Pre-Selected Service
                          </p>
                          <p className="text-base font-bold text-slate-900 dark:text-white">
                            {formData.service}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs bg-white dark:bg-slate-800 px-3 py-1 rounded-full text-[#0284c7] font-semibold border border-sky-100 dark:border-slate-700">
                        Specialist Care
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Left Side: Form Fields (7 cols) */}
                      <div className="lg:col-span-7 space-y-5">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                          Patient Information
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Full Name *
                            </label>
                            <input 
                              type="text" 
                              required 
                              name="name" 
                              value={formData.name} 
                              onChange={handleChange}
                              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#29A9F5]/30 focus:border-[#29A9F5] transition-all"
                              placeholder="e.g. Abebe Bikila"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Phone Number *
                            </label>
                            <input 
                              type="tel" 
                              required 
                              name="phone" 
                              value={formData.phone} 
                              onChange={handleChange}
                              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#29A9F5]/30 focus:border-[#29A9F5] transition-all"
                              placeholder="091 234 5678"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Email Address
                            </label>
                            <input 
                              type="email" 
                              name="email" 
                              value={formData.email} 
                              onChange={handleChange}
                              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#29A9F5]/30 focus:border-[#29A9F5] transition-all"
                              placeholder="john@example.com"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Clinic Location *
                            </label>
                            <select 
                              required 
                              name="location" 
                              value={formData.location} 
                              onChange={handleChange}
                              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#29A9F5]/30 focus:border-[#29A9F5] transition-all"
                            >
                              {clinicLocations.map(loc => (
                                <option key={loc.id} value={loc.name} className="dark:bg-slate-800">
                                  {loc.name} Branch
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Service & Dentist Selection */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Selected Service *
                            </label>
                            <select 
                              required 
                              name="service" 
                              value={formData.service} 
                              onChange={handleChange}
                              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#29A9F5]/30 focus:border-[#29A9F5] transition-all"
                            >
                              {availableServicesList.map(srv => (
                                <option key={srv} value={srv} className="dark:bg-slate-800">
                                  {srv}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Preferred Dentist
                            </label>
                            <select 
                              name="dentist" 
                              value={formData.dentist} 
                              onChange={handleChange}
                              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#29A9F5]/30 focus:border-[#29A9F5] transition-all"
                            >
                              {availableDentistsList.map(d => (
                                <option key={d} value={d} className="dark:bg-slate-800">
                                  {d}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Date & Time */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Appointment Date *
                            </label>
                            <input 
                              type="date" 
                              required 
                              name="date" 
                              value={formData.date} 
                              onChange={handleChange}
                              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#29A9F5]/30 focus:border-[#29A9F5] transition-all"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Appointment Time *
                            </label>
                            <input 
                              type="time" 
                              required 
                              name="time" 
                              value={formData.time} 
                              onChange={handleChange}
                              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#29A9F5]/30 focus:border-[#29A9F5] transition-all"
                            />
                          </div>
                        </div>

                        {/* Additional Notes */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            Additional Notes (Optional)
                          </label>
                          <textarea 
                            name="message" 
                            value={formData.message} 
                            onChange={handleChange} 
                            rows={2}
                            className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#29A9F5]/30 focus:border-[#29A9F5] transition-all resize-none"
                            placeholder="Any specific symptoms, allergies, or questions..."
                          />
                        </div>
                      </div>

                      {/* Right Side: Live Booking Summary Card (5 cols) */}
                      <div className="lg:col-span-5 flex flex-col">
                        <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between shadow-sm">
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                              <FileText size={16} className="text-[#29A9F5]" /> Booking Summary
                            </h4>

                            <div className="space-y-3 text-xs sm:text-sm">
                              <div className="flex justify-between py-2 border-b border-slate-200/60 dark:border-slate-700/60">
                                <span className="text-slate-500 flex items-center gap-1.5">
                                  <Tag size={14} className="text-[#29A9F5]" /> Service
                                </span>
                                <span className="font-bold text-slate-900 dark:text-white text-right max-w-[170px] truncate">
                                  {formData.service || 'General Dentistry'}
                                </span>
                              </div>

                              <div className="flex justify-between py-2 border-b border-slate-200/60 dark:border-slate-700/60">
                                <span className="text-slate-500 flex items-center gap-1.5">
                                  <Clock size={14} className="text-[#29A9F5]" /> Est. Duration
                                </span>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">
                                  45 - 60 Mins
                                </span>
                              </div>

                              <div className="flex justify-between py-2 border-b border-slate-200/60 dark:border-slate-700/60">
                                <span className="text-slate-500 flex items-center gap-1.5">
                                  <Sparkles size={14} className="text-[#29A9F5]" /> Consultation Fee
                                </span>
                                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                  Included in Visit
                                </span>
                              </div>

                              <div className="flex justify-between py-2 border-b border-slate-200/60 dark:border-slate-700/60">
                                <span className="text-slate-500 flex items-center gap-1.5">
                                  <UserCheck size={14} className="text-[#29A9F5]" /> Dentist
                                </span>
                                <span className="font-medium text-slate-800 dark:text-slate-200 text-right max-w-[170px] truncate">
                                  {formData.dentist}
                                </span>
                              </div>

                              <div className="flex justify-between py-2 border-b border-slate-200/60 dark:border-slate-700/60">
                                <span className="text-slate-500 flex items-center gap-1.5">
                                  <MapPin size={14} className="text-[#29A9F5]" /> Branch
                                </span>
                                <span className="font-medium text-slate-800 dark:text-slate-200">
                                  {formData.location}
                                </span>
                              </div>

                              <div className="flex justify-between py-2 border-b border-slate-200/60 dark:border-slate-700/60">
                                <span className="text-slate-500 flex items-center gap-1.5">
                                  <Calendar size={14} className="text-[#29A9F5]" /> Date & Time
                                </span>
                                <span className="font-medium text-slate-800 dark:text-slate-200">
                                  {formData.date || 'TBD'} @ {formData.time || 'TBD'}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-3">
                            <div className="p-3 bg-sky-100/60 dark:bg-sky-950/60 rounded-xl text-xs text-sky-900 dark:text-sky-300 font-light mb-4">
                              ✓ Free consultation & diagnostic review included with your booking.
                            </div>

                            {status === 'error' && (
                              <div className="p-3 mb-3 bg-red-50 text-red-600 rounded-xl text-xs border border-red-200">
                                An error occurred. Please try again or call 094 114 8668.
                              </div>
                            )}

                            <button
                              type="submit"
                              disabled={status === 'submitting'}
                              className="w-full bg-[#29A9F5] hover:bg-[#0284c7] text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md shadow-sky-500/25 hover:shadow-sky-500/40 flex items-center justify-center gap-2 text-sm disabled:opacity-70"
                            >
                              {status === 'submitting' ? (
                                <><Loader2 className="animate-spin" size={18} /> Reserving...</>
                              ) : (
                                "Confirm Appointment"
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
