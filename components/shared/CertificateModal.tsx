"use client";

import * as Dialog from "@radix-ui/react-dialog";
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

  const downloadExt = isPdf ? "pdf" : pdfUrl.split(".").pop() || "jpg";

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[999] bg-black/65 backdrop-blur-md"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="fixed left-1/2 top-1/2 z-[1000] flex max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-border bg-bg shadow-2xl"
              >
                {/* Top Bar */}
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="hidden items-center gap-1.5 sm:flex"
                      aria-hidden="true"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-border" />
                      <span className="h-2.5 w-2.5 rounded-full bg-border" />
                      <span className="h-2.5 w-2.5 rounded-full bg-brand-surface" />
                    </div>
                    <Dialog.Title className="truncate font-mono text-xs font-medium text-text">
                      {title}
                    </Dialog.Title>
                    <span className="hidden shrink-0 rounded border border-brand/30 bg-brand-surface/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brand sm:inline-block">
                      {issuer}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={pdfUrl}
                      download={`${title.replace(/\s+/g, "_")}-certificate_Najmul_Huda.${downloadExt}`}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-brand-surface px-3.5 font-sans text-xs font-medium text-black transition-all hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>

                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close certificate preview"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-bg text-text2 transition-colors hover:border-brand/50 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>
                </div>

                {/* Viewer Area (PDF or Image) */}
                <div className="bg-surface2 p-2 sm:p-3">
                  <div className="relative aspect-[1.414/1] max-h-[75vh] w-full overflow-hidden rounded-xl border border-border bg-bg">
                    {isPdf ? (
                      <iframe
                        src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                        title={title}
                        className="h-full w-full origin-center scale-[1.04] border-0 bg-white"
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
                <div className="flex shrink-0 items-center justify-between border-t border-border bg-surface px-4 py-2 font-mono text-[10px] text-text3 sm:px-5">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-brand">● verified</span>
                    {credentialId && <span>ID: {credentialId}</span>}
                  </div>
                  <span className="hidden sm:inline">Press ESC to close</span>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
