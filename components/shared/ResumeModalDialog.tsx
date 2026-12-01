"use client";

import { createPortal } from "react-dom";
import { X, Download } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface ResumeModalDialogProps {
  open: boolean;
  onClose: () => void;
  resumeUrl: string;
}

export default function ResumeModalDialog({
  open,
  onClose,
  resumeUrl,
}: ResumeModalDialogProps) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 md:p-8"
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-md"
          />

          {/* Modal panel — A4 width (~794px), scrollable height */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Resume Preview"
            className="relative w-full max-w-[820px] h-[88vh] bg-bg border border-border rounded-2xl overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Window Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-border bg-surface shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-border" />
                  <span className="w-2.5 h-2.5 rounded-full bg-border" />
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-surface" />
                </div>
                <span className="font-mono text-xs text-text font-medium truncate">
                  Full Stack Developer - Najmul Huda.pdf
                </span>
                <span className="hidden xs:inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-brand/30 bg-brand-surface/15 text-brand">
                  PDF
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={resumeUrl}
                  download="Full Stack Developer - Najmul Huda.pdf"
                  className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-brand-surface text-black font-sans text-xs font-medium hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-all"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-8 h-8 rounded-lg border border-border bg-bg flex items-center justify-center text-text2 hover:text-text hover:border-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* PDF Viewer (Exact 612/792 aspect ratio, thin project scrollbar, no dark border) */}
            <div className="flex-1 bg-white overflow-y-auto overflow-x-hidden">
              <div className="relative w-full aspect-[612/792] rounded-none overflow-hidden bg-white">
                <iframe
                  src={`${resumeUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                  title="Najmul Huda Resume"
                  className="w-[calc(100%+12px)] h-[calc(100%+12px)] -ml-1.5 -mt-1.5 border-0 block rounded-none"
                />
              </div>
            </div>

            {/* Status Bar Footer */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-2 border-t border-border bg-surface font-mono text-[10px] text-text3 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="text-brand font-medium">● ready</span>
                <span>Najmul Huda — Resume</span>
              </div>
              <span className="hidden sm:inline">Press ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
