'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, ExternalLink, FileText } from 'lucide-react';
import { contact } from './data';

export function ResumeModal() {
  const [open, setOpen] = useState(false);

  // Allow opening via custom event from other components
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('open-resume', handler);
    return () => window.removeEventListener('open-resume', handler);
  }, []);

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [open]);

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = contact.resume;
    a.download = 'Ambarish_SJ_Resume.pdf';
    a.click();
  };

  const handlePrint = () => {
    window.open(contact.resume, '_blank', 'noopener,noreferrer');
    setTimeout(() => window.print(), 500);
  };

  const handleOpenNewTab = () => {
    window.open(contact.resume, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />

          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="glass-strong relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500">
                  <FileText className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Resume Preview
                  </h3>
                  <p className="text-xs text-white/40">Ambarish SJ — AI &amp; Full Stack Developer</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Preview area */}
            <div className="flex-1 overflow-y-auto bg-[#0a0c0b] p-4 sm:p-6">
              <div className="mx-auto aspect-[1/1.414] w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={contact.resume}
                  alt="Ambarish SJ Resume"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 border-t border-white/10 px-6 py-4">
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                Download
              </button>
              <button
                onClick={handlePrint}
                className="glass glass-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white/80"
              >
                <Printer className="h-4 w-4" />
                Print
              </button>
              <button
                onClick={handleOpenNewTab}
                className="glass glass-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white/80"
              >
                <ExternalLink className="h-4 w-4" />
                Open in New Tab
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
