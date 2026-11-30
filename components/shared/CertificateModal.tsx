"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Download, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  issuer: string;
  pdfUrl: string;
  credentialId?: string;
}

export default function CertificateModal({
  open,
  onClose,
  title,
  issuer,
  pdfUrl,
  credentialId,
}: CertificateModalProps) {
  const isPdf = pdfUrl.toLowerCase().endsWith(".pdf");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  const downloadExt = isPdf ? "pdf" : pdfUrl.split(".").pop() || "jpg";

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Landscape Certificate / Achievement Modal */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="relative w-full max-w-4xl bg-bg border border-border rounded-2xl overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-border bg-surface shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="hidden sm:flex items-center gap-1.5"
                  aria-hidden="true"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-border" />
                  <span className="w-2.5 h-2.5 rounded-full bg-border" />
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-surface" />
                </div>
                <span className="font-mono text-xs text-text font-medium truncate">
                  {title}
                </span>
                <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-brand/30 bg-brand-surface/15 text-brand shrink-0">
                  {issuer}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={pdfUrl}
                  download={`${title.replace(/\s+/g, "_")}-certificate_Najmul_Huda.${downloadExt}`}
                  className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-brand-surface text-black font-sans text-xs font-medium hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-all"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="w-8 h-8 rounded-lg border border-border bg-bg flex items-center justify-center text-text2 hover:text-text hover:border-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Viewer Area (PDF or Image) */}
            <div className="bg-surface2 p-2 sm:p-3">
              <div className="relative w-full aspect-[1.414/1] max-h-[75vh] rounded-xl overflow-hidden border border-border bg-bg">
                {isPdf ? (
                  <iframe
                    src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                    title={title}
                    className="w-full h-full border-0 scale-[1.04] origin-center bg-white"
                  />
                ) : (
                  <Image
                    src={pdfUrl}
                    alt={title}
                    fill
                    sizes="(max-width: 1024px) 95vw, 860px"
                    className="object-contain"
                  />
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-2 border-t border-border bg-surface font-mono text-[10px] text-text3 shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-brand font-medium">● verified</span>
                {credentialId && <span>ID: {credentialId}</span>}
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
