"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { X, Download } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button, type ButtonProps } from "@/components/ui/button";

export default function ResumeButton({
  resumeUrl,
  className,
  label = "Résumé ↗",
  buttonVariant,
  buttonSize,
}: {
  resumeUrl: string;
  className?: string;
  label?: string;
  buttonVariant?: ButtonProps["variant"];
  buttonSize?: ButtonProps["size"];
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Close on Escape, lock body scroll while open
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {buttonVariant ? (
        <Button
          type="button"
          variant={buttonVariant}
          size={buttonSize || "default"}
          onClick={() => setOpen(true)}
          className={className}
        >
          {label}
        </Button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={
            className ||
            "px-6 py-3 rounded-full text-sm font-medium border border-border text-text hover:border-text transition-colors"
          }
        >
          {label}
        </button>
      )}

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-8"
              >
                {/* Backdrop */}
                <div
                  onClick={() => setOpen(false)}
                  className="absolute inset-0 bg-[rgb(var(--bg))]/80 backdrop-blur-sm"
                />

                {/* Modal panel */}
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full max-w-3xl h-[85vh] bg-surface border border-border rounded-xl overflow-hidden flex flex-col shadow-2xl"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/60 shrink-0">
                    <span className="font-mono text-xs text-text2 uppercase tracking-wider">
                      Résumé
                    </span>
                    <div className="flex items-center gap-2">
                      <Link
                        href={resumeUrl}
                        download
                        className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-accent text-[rgb(var(--accent-text))] hover:opacity-90 transition-opacity"
                      >
                        <Download size={13} />
                        Download
                      </Link>
                      <button
                        onClick={() => setOpen(false)}
                        aria-label="Close"
                        className="p-1.5 rounded-full text-text2 hover:text-text hover:bg-surface2 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>

                  {/* PDF viewer */}
                  <div className="flex-1 bg-surface2">
                    <iframe
                      src={`${resumeUrl}#toolbar=0`}
                      title="Résumé"
                      className="w-full h-full"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}