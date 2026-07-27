import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, MessageSquare, Mail, Globe, Send, ExternalLink, Sparkles, ShieldCheck, Code2 } from 'lucide-react';

interface DeveloperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DeveloperModal({ isOpen, onClose }: DeveloperModalProps) {
  // Lock background body scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="developer-panel-title"
        >
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-slate-900 border border-slate-700/60 sm:rounded-3xl rounded-t-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] sm:max-h-[88vh] flex flex-col my-auto"
          >
            {/* Ambient Background Gradients */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Sticky Header with Close Button */}
            <div className="sticky top-0 z-20 bg-slate-900/90 backdrop-blur-xl px-6 py-5 border-b border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 via-cyan-500 to-sky-500 flex items-center justify-center text-white shadow-md shadow-cyan-500/20">
                  <Code2 size={18} />
                </div>
                <div>
                  <span className="text-amber-400 text-[10px] font-bold tracking-widest uppercase flex items-center gap-1">
                    <Sparkles size={11} className="text-amber-400" /> Premium Developer Profile
                  </span>
                  <h2 id="developer-panel-title" className="text-lg font-serif text-white font-semibold leading-none mt-0.5">
                    Contact the Developer
                  </h2>
                </div>
              </div>

              {/* CRITICAL MOBILE CLOSE BUTTON FIX: Guaranteed 44x44px touch target, high contrast, top priority z-index */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close developer contact panel"
                className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-slate-800/90 hover:bg-slate-700 active:bg-slate-600 text-slate-300 hover:text-white border border-slate-700 shadow-lg flex items-center justify-center transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400/80 active:scale-95 flex-shrink-0"
              >
                <X size={20} className="stroke-[2.5]" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 custom-scrollbar text-slate-200">
              {/* Developer Hero Card */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-700/80 p-5 shadow-xl">
                {/* Subtle decorative glow line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-400 via-cyan-400 to-amber-400" />
                
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    {/* Developer Avatar Badge */}
                    <div className="relative">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 via-cyan-500 to-amber-500 p-0.5 shadow-lg shadow-cyan-500/20">
                        <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-white font-serif font-bold text-2xl">
                          M
                        </div>
                      </div>
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-teal-500 rounded-full border-2 border-slate-950 flex items-center justify-center text-slate-950">
                        <ShieldCheck size={12} className="stroke-[3]" />
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-serif text-white font-bold tracking-tight">
                        Mihreteab
                      </h3>
                      <p className="text-xs text-teal-400 font-medium">Lead Web Architect & Developer</p>
                      <div className="flex items-center gap-1.5 mt-1 text-slate-400 text-xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Available for custom projects
                      </div>
                    </div>
                  </div>
                </div>

                {/* Company Link Card */}
                <a
                  href="https://horizonweb.horizonweb.workers.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-between p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 hover:border-cyan-500/50 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all">
                      <Globe size={16} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Development Agency</p>
                      <p className="text-sm font-bold text-amber-400 group-hover:text-amber-300 flex items-center gap-1.5">
                        Horizon Web Development
                      </p>
                    </div>
                  </div>
                  <ExternalLink size={16} className="text-slate-400 group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>

              {/* Contact Options Heading */}
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3 px-1">
                  Direct Contact Methods
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Phone */}
                  <a 
                    href="tel:+251713861428" 
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-teal-500/40 transition-all group shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 group-hover:bg-teal-500 group-hover:text-slate-950 flex items-center justify-center transition-all flex-shrink-0">
                      <Phone size={18} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Phone</p>
                      <p className="text-sm text-white font-medium truncate group-hover:text-teal-300 transition-colors">
                        +251 71 386 1428
                      </p>
                    </div>
                  </a>

                  {/* WhatsApp */}
                  <a 
                    href="https://wa.me/251940214828" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/40 transition-all group shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 flex items-center justify-center transition-all flex-shrink-0">
                      <MessageSquare size={18} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">WhatsApp</p>
                      <p className="text-sm text-white font-medium truncate group-hover:text-emerald-300 transition-colors">
                        0940214828
                      </p>
                    </div>
                  </a>

                  {/* Telegram */}
                  <a 
                    href="https://t.me/Horizon_web" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-sky-500/40 transition-all group shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 group-hover:bg-sky-500 group-hover:text-slate-950 flex items-center justify-center transition-all flex-shrink-0">
                      <Send size={18} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Telegram</p>
                      <p className="text-sm text-white font-medium truncate group-hover:text-sky-300 transition-colors">
                        @Horizon_web
                      </p>
                    </div>
                  </a>

                  {/* Email */}
                  <a 
                    href="mailto:w.mihreteabmelese@gmail.com" 
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-amber-500/40 transition-all group shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 flex items-center justify-center transition-all flex-shrink-0">
                      <Mail size={18} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Email</p>
                      <p className="text-xs text-white font-medium truncate group-hover:text-amber-300 transition-colors">
                        w.mihreteabmelese@gmail.com
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Footnote / Tagline */}
              <div className="pt-2 pb-1 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>© {new Date().getFullYear()} Horizon Web Development</span>
                <a 
                  href="https://horizonweb.horizonweb.workers.dev/"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:underline font-medium"
                >
                  Visit Horizon Web
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

